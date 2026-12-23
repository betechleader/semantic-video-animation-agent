import subprocess

import pytest

from backend.app import main
from backend.app.media_assets import prepare_media_assets, renderer_media_assets
from backend.app.mock_services import create_mock_plan, create_mock_transcript
from backend.app.personal_media import _matches, place_materials, read_materials
from tests.test_upload_and_probe import client, sample_mp4


def test_matching_preserves_original_script_and_word_start():
    transcript = create_mock_transcript()
    segment = transcript.segments[0]
    segment.words[0].text = "藍"
    segment.words[1].text = "色代表冷靜"
    segment.text = transcript.full_text = "藍色代表冷靜"
    assert list(_matches(transcript, "蓝色,大海")) == [(-2, 1000, 4000, "藍色")]


def test_upload_decodes_and_places_personal_materials(client, sample_mp4, monkeypatch):
    photo = subprocess.check_output([
        "ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=blue:s=240x320",
        "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-",
    ], timeout=20)
    source = sample_mp4.read_bytes()
    response = client.post("/api/videos", files=[
        ("file", ("primary.mp4", source, "video/mp4")),
        ("materials", ("../../结构化输出.png", photo, "image/png")),
        ("materials", ("clip.mp4", source, "video/mp4")),
        ("materials", ("无关.jpg.png", photo, "image/png")),
        ("material_keywords", (None, "")),
        ("material_keywords", (None, "非常重要")),
        ("material_keywords", (None, "海边")),
    ])
    assert response.status_code == 202, response.text
    task_id = response.json()["task_id"]
    root = main.STORAGE_ROOT / task_id
    assert len(read_materials(root)) == 3
    assert not (main.STORAGE_ROOT / "结构化输出.png").exists()
    transcript = create_mock_transcript()
    plan = place_materials(root, transcript, create_mock_plan(transcript))
    assert [(a.start_ms, a.end_ms) for a in plan.animations] == [(1000, 2500), (2500, 4000)]
    prepared = prepare_media_assets(root, plan)
    assert [a.provider for a in prepared.media_assets] == ["user_upload", "user_upload"]
    assets = renderer_media_assets(root, prepared)
    assert [a["static_file"] for a in assets] == ["media_upload_01.jpg", "media_upload_02.mp4"]
    assert all("data_uri" not in a for a in assets)
    monkeypatch.setattr(main, "get_task", lambda _: {"status": "completed", "plan": prepared.model_dump()})
    report = client.get(f"/api/videos/{task_id}/media").json()
    assert [r["used"] for r in report["materials"]] == [True, True, False]
    second = client.post("/api/videos", data={"source_task_id": task_id},
                         files={"materials": ("旅行.png", photo, "image/png")})
    assert second.status_code == 202, second.text
    new_root = main.STORAGE_ROOT / second.json()["task_id"]
    assert new_root != root and (new_root / "source.mp4").read_bytes() == source
    original = create_mock_plan(transcript)
    assert place_materials(new_root, transcript, original) == original
    (root / "uploads/media_upload_01.jpg").write_bytes(b"changed")
    with pytest.raises(ValueError, match="changed"):
        prepare_media_assets(root, plan)


@pytest.mark.parametrize("name", ["not-an-image.png", "fake.mp4", "a.svg"])
def test_invalid_material_not_queued(client, sample_mp4, name):
    resp = client.post("/api/videos", files={
        "file": ("main.mp4", sample_mp4.read_bytes(), "video/mp4"),
        "materials": (name, b"not media", "application/octet-stream"),
    })
    assert resp.status_code == 400
    assert not list(main.STORAGE_ROOT.glob("*/source.mp4"))


def test_too_many_files_rejected(client, sample_mp4):
    resp = client.post("/api/videos", files=[
        ("file", ("main.mp4", sample_mp4.read_bytes(), "video/mp4")),
        *[("materials", ("pic.jpg", b"invalid", "image/jpeg")) for _ in range(9)],
    ])
    assert resp.status_code == 422
