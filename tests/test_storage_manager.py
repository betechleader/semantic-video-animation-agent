from types import SimpleNamespace
from uuid import uuid4

from fastapi.testclient import TestClient

from backend.app import database, main, storage_manager
from backend.app.models import TaskStatus
from tests.test_review_api import completed_task


def failed_render(tmp_path, monkeypatch, **options):
    prior, transcript, plan = completed_task(tmp_path, monkeypatch)
    key = str(uuid4())
    directory = tmp_path / "storage" / key
    directory.mkdir()
    (directory / "source.mp4").write_bytes(b"original")
    database.create_task(key, database.get_task(prior)["metadata"], **options)
    database.transition_task(key, TaskStatus.RENDERING, "Rendering", transcript=transcript, plan=plan)
    database.transition_task(key, TaskStatus.FAILED, "Failed", error="No space left on device")
    return key, directory


def test_storage_only_deletes_known_terminal_artifacts(tmp_path, monkeypatch):
    completed, _, _ = completed_task(tmp_path, monkeypatch)
    root = tmp_path / "storage"
    metadata = database.get_task(completed)["metadata"]
    active, failed, unknown, incomplete = (str(uuid4()) for _ in range(4))
    for key, status in ((active, TaskStatus.RENDERING), (failed, TaskStatus.FAILED), (incomplete, TaskStatus.COMPLETED)):
        database.create_task(key, metadata)
        database.transition_task(key, status, status.value)
    for key in (completed, active, failed, unknown, incomplete):
        folder = root / key
        (folder / "uploads").mkdir(parents=True)
        for name in ("source.mp4", "result.mp4", "subtitles.ass", "audio.wav", "remotion_props.json",
                     "animation.mov", "uploads/animation.mov", "other.mov"):
            if key != incomplete or name != "result.mp4":
                (folder / name).write_bytes(b"abc")
    before = set(root.rglob("*"))
    client = TestClient(main.app)
    report = client.get("/api/storage").json()
    assert report["reclaimable_bytes"] == 12 and report["file_count"] == 4
    assert client.post("/api/storage/cleanup").status_code == 400
    assert before == set(root.rglob("*"))
    headers = {"X-Storage-Action": "cleanup"}
    cleaned = client.post("/api/storage/cleanup", headers=headers).json()
    assert cleaned["released_bytes"] == 12 and cleaned["removed_files"] == 4
    assert before - set(root.rglob("*")) == {
        root / completed / name for name in ("animation.mov", "remotion_props.json", "audio.wav")
    } | {root / failed / "animation.mov"}
    assert client.post("/api/storage/cleanup", headers=headers).json()["removed_files"] == 0
    assert database.get_task(completed)["plan"]


def test_retry_uses_saved_data_only_once(tmp_path, monkeypatch):
    key, directory = failed_render(tmp_path, monkeypatch)
    calls = []
    monkeypatch.setattr(main, "start_review_task", lambda *args: calls.append(args))
    client = TestClient(main.app)
    url = f"/api/videos/{key}"
    task = client.get(url).json()
    assert task["retryable"] and "磁盘空间不足" in task["failure_hint"]
    assert client.post(url + "/retry").status_code == 400
    headers = {"X-Storage-Action": "retry"}
    result = client.post(url + "/retry", headers=headers)
    assert result.status_code == 202, result.text
    assert client.get(url).json()["after_event_id"] == result.json()["after_event_id"]
    assert client.post(url + "/retry", headers=headers).status_code == 409
    assert len(calls) == 1 and calls[0][1] == directory.resolve()
    assert calls[0][3].model_dump() == task["transcript"]
    assert calls[0][4].model_dump(mode="json") == task["plan"]


def test_retry_refuses_missing_approval(tmp_path, monkeypatch):
    key, _ = failed_render(tmp_path, monkeypatch, workflow_mode="agent", approval_policy="always")
    client = TestClient(main.app)
    url = f"/api/videos/{key}"
    assert not client.get(url).json()["retryable"]
    assert client.post(url + "/retry", headers={"X-Storage-Action": "retry"}).status_code == 409


def test_low_space_keeps_failure_recoverable(tmp_path, monkeypatch):
    key, directory = failed_render(tmp_path, monkeypatch)
    monkeypatch.setattr(storage_manager.shutil, "disk_usage", lambda path: SimpleNamespace(free=1))
    client = TestClient(main.app)
    url = f"/api/videos/{key}"
    result = client.post(url + "/retry", headers={"X-Storage-Action": "retry"})
    assert result.status_code == 507 and "预计需要" in result.json()["detail"]
    assert database.get_task(key)["status"] == "failed"
    (directory / "source.mp4").unlink()
    assert not client.get(url).json()["retryable"]


def test_busy_overlay_does_not_fail_export_or_inflate_cleanup(tmp_path, monkeypatch):
    _, directory = failed_render(tmp_path, monkeypatch)
    overlay = directory / "animation.mov"
    overlay.write_bytes(b"abc")
    unlink = type(overlay).unlink

    def busy(path, *args, **kwargs):
        if path == overlay:
            raise PermissionError("busy")
        return unlink(path, *args, **kwargs)

    monkeypatch.setattr(type(overlay), "unlink", busy)
    storage_manager.discard_overlay(directory)
    report = storage_manager.storage_report(directory.parent, clean=True)
    assert report["skipped"] == 1 and report["reclaimable_bytes"] == 3
    assert report["released_bytes"] == 0 and overlay.exists()
