"""Deterministic tests use stub embeddings, never model downloads."""
import hashlib
import json

import numpy as np
import pytest

from backend.app import main, material_vision as vision, personal_media as media
from backend.app.mock_services import create_mock_plan, create_mock_transcript
from tests.test_upload_and_probe import client, sample_mp4


def _camp():
    transcript = create_mock_transcript()
    part = transcript.segments[0]
    part.words[0].text = "搭建帐篷"
    part.text = transcript.full_text = "搭建帐篷非常重要"
    return transcript


def _record(root, *entries):
    folder = root / "uploads"
    folder.mkdir()
    manifest = {}
    for index, (name, keyword) in enumerate(entries, 1):
        key = f"media_upload_{index:02d}"
        data = key.encode()
        (folder / f"{key}.jpg").write_bytes(data)
        manifest[key] = {
            "sha256": hashlib.sha256(data).hexdigest(), "mime_type": "image/jpeg",
            "duration_ms": 3000, "name": name, "keywords": keyword or name.split(".")[0],
            "manual": bool(keyword), "vision": True,
        }
    (root / media.MANIFEST).write_text(json.dumps(manifest), encoding="utf-8")


def _run(root, transcript):
    plan = media.place_materials(root, transcript, create_mock_plan(transcript))
    return plan, media.material_report(root, plan.model_dump(), transcript.model_dump())


def test_cached_vision_is_matched_again_after_subtitle_change(tmp_path, monkeypatch):
    _record(tmp_path, ("IMG_301.jpg", ""))
    calls = []
    monkeypatch.setattr(media, "recognize", lambda path: calls.append(path) or ("visual", "帐篷 露营"))
    assert media.material_report(tmp_path, None, None)[0]["reason"] == "pending"
    assert not calls
    plan, report = _run(tmp_path, _camp())
    assert plan.animations[0].parameters.asset_id == "media_upload_01"
    assert report[0] == {
        "asset_id": "media_upload_01", "name": "IMG_301.jpg", "used": True,
        "label": "帐篷", "source": "visual", "trigger_text": "帐篷", "start_ms": 1000, "end_ms": 4000,
    }
    plan, report = _run(tmp_path, create_mock_transcript())
    assert report[0]["reason"] == "no_match" and not report[0]["used"]
    assert len(calls) == 1


def test_manual_then_filename_then_vision_and_no_override(tmp_path, monkeypatch):
    _record(tmp_path, ("IMG.jpg", ""), ("帐篷.jpg", ""), ("IMG2.jpg", "帐篷"), ("帐篷.jpg", "海洋"))
    calls = []
    monkeypatch.setattr(media, "recognize", lambda path: calls.append(path) or ("visual", "搭建帐篷"))
    plan, report = _run(tmp_path, _camp())
    assert [p.name for p in calls] == ["media_upload_01.jpg"]
    assert [item["source"] for item in report] == ["visual", "filename", "manual", "manual"]
    assert [item.get("reason") for item in report] == ["no_slot", "no_slot", None, "no_match"]
    assert plan.animations[0].parameters.asset_id == "media_upload_03"


def test_disabled_on_upload_preserves_filename_path(client, sample_mp4, monkeypatch):
    response = client.post("/api/videos", data={"material_vision": "false"}, files={
        "file": ("source.mp4", sample_mp4.read_bytes(), "video/mp4"),
        "materials": ("VID_999.mp4", sample_mp4.read_bytes(), "video/mp4"),
    })
    assert response.status_code == 202
    root = main.STORAGE_ROOT / response.json()["task_id"]
    monkeypatch.setattr(media, "recognize", lambda _: pytest.fail("vision disabled"))
    _, report = _run(root, _camp())
    assert report[0]["source"] == "filename"
    assert report[0]["reason"] == "no_match"


def test_fail_closed_on_changed_upload_and_missing_weights(tmp_path, monkeypatch):
    _record(tmp_path, ("IMG.jpg", ""))
    monkeypatch.setattr(vision, "MODEL_DIR", tmp_path / "absent")
    assert _run(tmp_path, _camp())[1][0]["reason"] == "unavailable"
    (tmp_path / "uploads" / "media_upload_01.jpg").write_bytes(b"changed")
    monkeypatch.setattr(media, "recognize", lambda _: pytest.fail("changed file was read"))
    plan, report = _run(tmp_path, _camp())
    assert plan == create_mock_plan(_camp())
    assert report[0]["reason"] == "unreadable"


def test_clip_compares_against_alternatives_and_rejects_ambiguity():
    scores = np.zeros(len(vision.CONCEPTS))
    scores[0] = .21
    assert not vision._winner(scores)
    scores[:2] = [.28, .277]
    assert not vision._winner(scores)
    scores[0] = .31
    assert "帐篷" in vision._winner(scores)
    scores[-1] = .35
    assert not vision._winner(scores)


@pytest.mark.parametrize(("votes", "expected"), [
    ([0, 1, 0], "visual"), ([0, 1, 2], "uncertain"), ([0, -1, -1], "uncertain"),
])
def test_video_needs_two_consistent_votes(tmp_path, monkeypatch, votes, expected):
    monkeypatch.setattr(vision, "MODEL_DIR", tmp_path)
    for name in ["tokenizer.json", "vision_model_quantized.onnx", "text_model_quantized.onnx"]:
        (tmp_path / name).touch()
    frame = np.arange(192, dtype=np.uint8).reshape(8, 8, 3)
    monkeypatch.setattr(vision, "_frames", lambda _: iter([frame] * 3))
    scores = iter(np.eye(len(vision.CONCEPTS))[votes])
    monkeypatch.setattr(vision, "_scores", lambda _: next(scores))
    assert vision.recognize(tmp_path / "clip.mp4")[0] == expected


def test_decoder_failure_does_not_abort_the_job(tmp_path, monkeypatch):
    monkeypatch.setattr(vision, "MODEL_DIR", tmp_path)
    for name in ["tokenizer.json", "vision_model_quantized.onnx", "text_model_quantized.onnx"]:
        (tmp_path / name).touch()
    monkeypatch.setattr(vision, "_frames", lambda _: [None])
    assert vision.recognize(tmp_path / "broken.jpg") == ("unreadable", "")


def test_manual_disable_is_not_reported_as_failed_match(tmp_path):
    _record(tmp_path, ("camp.jpg", "帐篷"))
    transcript = _camp()
    plan, _ = _run(tmp_path, transcript)
    plan.animations[0].parameters.enabled = False
    item = media.material_report(tmp_path, plan.model_dump(), transcript.model_dump())[0]
    assert item["used"] is False and item["reason"] == "disabled"


def test_replan_checks_file_even_if_labels_are_cached(tmp_path, monkeypatch):
    _record(tmp_path, ("IMG.jpg", ""))
    monkeypatch.setattr(media, "recognize", lambda _: ("visual", "帐篷"))
    assert _run(tmp_path, _camp())[1][0]["used"]
    (tmp_path / "uploads" / "media_upload_01.jpg").write_bytes(b"different")
    assert _run(tmp_path, _camp())[1][0]["reason"] == "unreadable"
