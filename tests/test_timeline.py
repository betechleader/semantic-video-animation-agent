"""Word-aligned timeline graphics in the standard review/render path."""

import pytest
from pydantic import ValidationError

from backend.app.planning_rules import PlanningRuleError, validate_animation_plan
from backend.app.rag_tools import animation_requires_evidence, ground_candidate_with_evidence
from backend.app.schemas import AnimationPlan, Transcript
from backend.app.subtitles import build_dynamic_subtitle_cues, renderer_animations


def _plan(items=("明天", "一年之后"), **parameters):
    return AnimationPlan.model_validate({"animations": [{
        "id": "animation_horizon", "type": "info_graphic", "template_id": "knowledge_infographic_v1",
        "start_ms": 500, "end_ms": 3500, "trigger_text": "一年之后",
        "parameters": {
            "variant": "timeline", "headline": "明天与一年后", "accent_color": "#FFDB66",
            "items": list(items), **parameters,
        },
    }]})


def _spoken(first, second, second_start=2500):
    def segment(words, start, end):
        return {
            "text": "".join(words), "start_ms": start, "end_ms": end,
            "words": [{"text": text, "start_ms": start + i * 100, "end_ms": start + (i + 1) * 100}
                      for i, text in enumerate(words)],
        }

    return Transcript.model_validate({
        "language": "zh", "full_text": "".join(first + second),
        "segments": [segment(first, 500, 2000), segment(second, second_start, 3500)],
    })


@pytest.mark.parametrize(("first", "second", "expected"), [
    (["一", "年", "之后，"], ["明", "天"], [2500, 500]),
    (["明天"], ["一年之后"], [500, 2500]),
])
def test_timing_is_derived_in_display_order_without_changing_plan(first, second, expected):
    transcript = _spoken(first, second)
    plan = validate_animation_plan(_plan(), transcript)
    before = plan.model_dump()
    cues = build_dynamic_subtitle_cues(transcript, plan)
    rendered, = renderer_animations(plan, cues, transcript)
    assert rendered["parameters"]["item_start_ms"] == expected
    assert rendered["parameters"]["items"] == ["明天", "一年之后"]
    assert plan.model_dump() == before


@pytest.mark.parametrize("items", [
    ["明天"], ["明天", "明天"], ["明天", " "], ["明天", "一年之后的某一天"], ["今天", "明天", "后天"],
])
def test_two_short_distinct_labels_required(items):
    with pytest.raises(ValidationError):
        _plan(items)


def test_user_supplied_render_timestamps_are_rejected():
    with pytest.raises(ValidationError):
        _plan(item_start_ms=[500, 2500])


@pytest.mark.parametrize(("first", "second", "start"), [
    (["一年之后"], ["下周"], 2500),
    (["一年之后"], ["明天", "明天"], 2500),
    (["一年之后"], ["明天"], 3100),
    (["一年之"], ["后", "明天"], 2500),
])
def test_reject_missing_ambiguous_rushed_and_cross_pause_labels(first, second, start):
    with pytest.raises(PlanningRuleError, match="timeline"):
        validate_animation_plan(_plan(), _spoken(first, second, start))


def test_timeline_preserves_agent_evidence_requirement():
    plan = _plan()
    assert animation_requires_evidence(plan.animations[0])
    safe = ground_candidate_with_evidence(plan.model_dump(), [])
    assert safe["animations"][0]["type"] == "keyword_pop"
