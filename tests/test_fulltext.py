from dataclasses import replace

import pytest
import requests

from backend.app import fulltext
from backend.app.agent_tools import PlanningToolInput
from backend.app.schemas import AnimationPlan, Transcript
from backend.app.workflow_services import (
    apply_fulltext, build_animation_plan, correct_asr_transcript, plan_agent_candidate,
    validate_agent_plan_evidence,
)
from tests.test_motion_selection import speech


def example():
    return correct_asr_transcript(speech(
        "周末/准备/露营", "我们/要先/搭好/帐朋", "拉好/帐篷/拉链", "嗯/检查/头灯/电量",
    ))


def test_local_highlights_are_grounded_edits_keep_original_timing_and_survive_checkpoint(monkeypatch):
    calls = []

    def reply(rows):
        calls.append(rows)
        return {
            "edits": [{"id": 1, "old": "帐朋", "new": "帐篷"}, {"id": 3, "old": "嗯", "new": ""}],
            "highlights": [
                {"id": 1, "title": "搭好帐篷", "anchor": "搭好"},
                {"id": 3, "title": "检查头灯", "anchor": "检查"},
            ],
        }

    monkeypatch.setattr(fulltext, "_request", reply)
    initial = example()
    checked = apply_fulltext(initial, "ai")
    assert calls == [[[i, s.text] for i, s in enumerate(initial.segments)]]
    assert checked.full_text == "周末准备露营我们要先搭好帐篷拉好帐篷拉链检查头灯电量"
    assert checked.raw_asr.full_text == initial.full_text
    assert [c.kind for c in checked.corrections] == ["ai", "ai"]
    assert checked.segments[3].words[0] == initial.segments[3].words[1]
    assert checked.segments[1].words[-1].start_ms == initial.segments[1].words[-1].start_ms
    restored = Transcript.model_validate_json(checked.model_dump_json())
    standard = build_animation_plan(restored, "ai")
    candidate = plan_agent_candidate(PlanningToolInput(transcript=restored, repair_attempt=0), "ai")
    agent = validate_agent_plan_evidence(AnimationPlan.model_validate(candidate.candidate), restored)
    for plan in (standard, agent):
        assert [(a.trigger_text, a.parameters.text) for a in plan.animations] == [
            ("搭好", "搭好帐篷"), ("检查", "检查头灯")]
        assert all(a.selection_reason == "script_summary" for a in plan.animations)
    assert len(calls) == 1


def test_bad_ids_numbers_different_pronunciation_polarity_and_ungrounded_copy_rejected(monkeypatch):
    source = speech("不要/逆光/拍照", "计划/周末/拍摄/三次", "检查/设备")
    edits = [(0, "不", "需"), (1, "周末", "今天"), (1, "三次", "两次"), (3, "设备", "电脑"),
             (2, "设备", ""), (2, "设备", "设备很好")]
    monkeypatch.setattr(fulltext, "_request", lambda _: {
        "edits": [{"id": i, "old": old, "new": new} for i, old, new in edits],
        "highlights": [
            {"id": 0, "title": "逆光拍照", "anchor": "拍照"},
            {"id": 1, "title": "月球登陆", "anchor": "周末"},
            {"id": 1, "title": "消费升级", "anchor": "不存在"},
            {"id": 2, "title": "检查设备", "anchor": "检查"},
            {"id": 2, "title": "检查设备", "anchor": "检查", "start_ms": -1},
        ],
    })
    checked = apply_fulltext(source, "ai")
    assert checked.full_text == source.full_text and checked.segments == source.segments
    assert checked.analysis.status == "no_suggestions"
    assert checked.analysis.rejected == len(edits) + 5


def test_script_review_never_sends_non_ai_or_long_inputs(monkeypatch):
    monkeypatch.setattr(fulltext, "_request", lambda _: pytest.fail("unexpected model call"))
    original = example()
    for profile in ("configured", "mock", "real"):
        assert apply_fulltext(original, profile) is original
    assert apply_fulltext(speech("长" * 4001), "ai").analysis.status == "too_long"
    assert apply_fulltext(speech(*["口播"] * 121), "ai").analysis.status == "too_long"


@pytest.mark.parametrize("reply,reason", [
    (requests.Timeout("secret"), "unavailable"), ({"edits": []}, "invalid"),
    ({"edits": "fake", "highlights": []}, "invalid"), ({"edits": [], "highlights": []}, "no_suggestions"),
])
def test_fallback_preserves_existing_pipeline(monkeypatch, reply, reason):
    def call(_rows):
        if isinstance(reply, Exception):
            raise reply
        return reply
    monkeypatch.setattr(fulltext, "_request", call)
    initial = example()
    result = apply_fulltext(initial, "ai")
    assert result.analysis.status == reason
    assert "secret" not in result.model_dump_json()
    assert build_animation_plan(result, "ai") == build_animation_plan(initial, "real")


def test_private_local_request_excludes_credentials_and_raw_transcript(monkeypatch):
    class Session:
        def __enter__(self):
            return self

        def __exit__(self, *args):
            pass

        def post(self, endpoint, **kwargs):
            assert endpoint == "http://127.0.0.1:18082/v1/chat/completions"
            assert self.trust_env is False and kwargs["allow_redirects"] is False
            assert kwargs["timeout"][0] > 0
            assert "headers" not in kwargs and "raw_asr" not in str(kwargs["json"])
            assert "习问" not in str(kwargs["json"]) and "习惯" in str(kwargs["json"])
            raise requests.Timeout()

    monkeypatch.setattr(fulltext, "SETTINGS", replace(fulltext.SETTINGS, fulltext_base_url="http://127.0.0.1:18082/v1"))
    monkeypatch.setattr(fulltext.requests, "Session", Session)
    assert apply_fulltext(correct_asr_transcript(speech("习问/的养成")), "ai").analysis.status == "unavailable"


@pytest.mark.parametrize("url", ["https://example.com/v1", "http://127.0.0.1@bad.local", "http://localhost.example/v1"])
def test_fulltext_rejects_remote_endpoints(monkeypatch, url):
    monkeypatch.setattr(fulltext, "SETTINGS", replace(fulltext.SETTINGS, fulltext_base_url=url))
    with pytest.raises(ValueError):
        fulltext._endpoint()


def test_condensed_model_anchor_must_resolve_to_a_unique_phrase(monkeypatch):
    source = speech("搭建帐篷时需要把帐篷固定好", "请检查头灯电量", "先检查手机电量再检查相机电量")
    monkeypatch.setattr(fulltext, "_request", lambda _: {
        "edits": [], "highlights": [
            {"id": 0, "anchor": "帐篷", "title": "固定帐篷"},
            {"id": 1, "anchor": "检查电量", "title": "检查电量"},
            {"id": 2, "anchor": "检查电量", "title": "检查电量"},
        ],
    })
    checked = apply_fulltext(source, "ai")
    assert [h.anchor for h in checked.analysis.highlights] == ["固定", "检查头灯电量"]
    assert checked.analysis.rejected == 1


def test_model_cannot_displace_timeline(monkeypatch):
    source = speech("计划/今天/动身/再看/明年/目标")
    monkeypatch.setattr(fulltext, "_request", lambda _: {
        "edits": [], "highlights": [{"id": 0, "anchor": "今天", "title": "今天动身"}],
    })
    plan = build_animation_plan(apply_fulltext(source, "ai"), "ai")
    assert plan.animations[0].parameters.variant == "timeline"


def test_agent_schedules_ai_after_unsubstantiated_graphics_are_removed(monkeypatch):
    src = speech("先/固定/帐篷/再/出发", "固定/好/门窗/以后", "出发/记得/清洁/镜头", "最后,请大家检查装备,整理背包")
    for segment, start in zip(src.segments, [0, 5500, 11000, 13000]):
        delta = start - segment.start_ms
        segment.start_ms += delta
        segment.end_ms += delta
        for word in segment.words:
            word.start_ms += delta
            word.end_ms += delta
    monkeypatch.setattr(fulltext, "_request", lambda _: {
        "edits": [], "highlights": [
            {"id": 0, "anchor": "固定", "title": "固定帐篷"},
            {"id": 1, "anchor": "门窗", "title": "固定门窗"},
            {"id": 2, "anchor": "清洁", "title": "清洁镜头"},
        ],
    })
    transcript = apply_fulltext(src, "ai")
    response = plan_agent_candidate(PlanningToolInput(transcript=transcript, repair_attempt=0), "ai")
    plan = validate_agent_plan_evidence(AnimationPlan.model_validate(response.candidate), transcript)
    assert [a.parameters.text for a in plan.animations] == ["固定帐篷", "固定门窗", "清洁镜头"]


def test_realistic_model_shape_keeps_only_homophones_and_safe_deletions(monkeypatch):
    monkeypatch.setattr(fulltext, "_request", lambda _: {
        "edits": [
            {"id": 0, "old": "今天要带上雨伞", "new": "明天要带上雨伞"},
            {"id": 1, "old": "要搭好帐朋", "new": "要搭好帐篷"},
            {"id": 2, "old": "嗯清洁镜头", "new": "清洁镜头"},
            {"id": 3, "old": "收拾收拾", "new": "收拾"},
        ], "highlights": [],
    })
    source = speech("今天/要带上雨伞", "要搭好/帐朋", "嗯/清洁镜头", "收拾/收拾/工具")
    result = apply_fulltext(source, "ai")
    assert result.full_text == "今天要带上雨伞要搭好帐篷清洁镜头收拾工具"
    assert result.analysis.rejected == 1
    assert len(result.corrections) == 3
    assert (result.corrections[0].source, result.corrections[0].target) == ("朋", "篷")
