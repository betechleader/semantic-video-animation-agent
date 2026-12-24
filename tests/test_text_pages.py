from pathlib import Path

import pytest

from backend.app.mock_services import create_mock_plan, create_mock_transcript
from backend.app.planning_rules import PlanningRuleError, validate_animation_plan
from backend.app.schemas import Animation, AnimationPlan
from backend.app.subtitles import build_dynamic_subtitle_cues, renderer_animations
from backend.app.text_pages import page_available, schedule_text_pages
from tests.test_motion_selection import speech


def cue(start, length=1600, kind="keyword"):
    data = dict(id=f"animation_{start}", start_ms=start, end_ms=start + length, trigger_text="确定目标")
    if kind == "graphic":
        return Animation(**data, type="info_graphic", template_id="knowledge_infographic_v1",
                         parameters={"headline": "两种选择", "variant": "comparison",
                                     "items": ["堆字", "提炼"], "accent_color": "#FFEE22"})
    return Animation(**data, type="keyword_pop", template_id="keyword_pop_v1",
                     selection_reason="script_summary", parameters={
                         "text": "确定目标", "color": "#FFDD22", "position": "top-left"})


def choose(root: Path, scenes, seconds=32):
    (root / "auto_text_pages").touch()
    transcript = speech("/".join(["口播"] * (2 * seconds)))
    plan = AnimationPlan(animations=scenes, motion_style="sketch")
    before = plan.model_dump()
    result = schedule_text_pages(root, transcript, plan)
    assert before == plan.model_dump()
    assert result.motion_style == "sketch"
    for original, updated in zip(scenes, result.animations):
        assert original.model_dump(exclude={"text_page"}) == updated.model_dump(exclude={"text_page"})
    return [a.start_ms for a in result.animations if a.text_page]


def test_prioritize_graphic_preserve_intro_outro_spacing_and_budget(tmp_path):
    assert choose(tmp_path, [cue(0), cue(2200), cue(6000, kind="graphic"), cue(12500),
                             cue(16500), cue(24000), cue(30000)]) == [6000, 16500]
    assert choose(tmp_path, [cue(1800, 2200)], seconds=8) == []
    assert choose(tmp_path, [cue(1800, 1900)], seconds=8) == [1800]
    assert choose(tmp_path, [cue(2000, 1000), cue(13000, 4600)]) == []


def test_disabled_or_legacy_plans_keep_overlays(tmp_path):
    plan = AnimationPlan(animations=[cue(3000)])
    script = speech("/".join(["内容"] * 24))
    assert schedule_text_pages(tmp_path, script, plan) == plan
    assert not Animation.model_validate(plan.animations[0].model_dump(exclude={"text_page"})).text_page


def test_footage_and_subtitle_only_are_protected(tmp_path):
    transcript = create_mock_transcript()
    plan = create_mock_plan(transcript)
    media = plan.animations[1]
    assert choose(tmp_path, [media, cue(4300), cue(18000)]) == [18000]
    media.text_page = True
    with pytest.raises(PlanningRuleError, match="全屏文字页"):
        validate_animation_plan(plan, transcript)
    hidden = cue(5000)
    hidden.selection_reason = "subtitle_only"
    assert not page_available(hidden, [hidden])
    assert not page_available(cue(4000, 800), [])
    assert not page_available(cue(4000), [cue(4900)])


def test_manual_page_keeps_approved_copy_captions_and_timing():
    script = speech("明确/剪辑/目标")
    scene = cue(0, 1500)
    scene.parameters.text = scene.trigger_text = script.full_text
    scene.selection_reason = "transcript_emphasis"
    plan = AnimationPlan(animations=[scene])
    cues = build_dynamic_subtitle_cues(script, plan)
    assert not renderer_animations(plan, cues, script)
    scene.text_page = True
    validate_animation_plan(plan, script)
    assert build_dynamic_subtitle_cues(script, plan) == cues
    [rendered] = renderer_animations(plan, cues, script)
    assert rendered["text_page"] is True
    assert rendered["parameters"]["text"] == script.full_text
    assert (rendered["start_ms"], rendered["end_ms"]) == (0, 1500)


def test_rejects_long_title_and_preserves_word_timeline():
    scene = cue(3000)
    scene.parameters.text = "标题" * 10
    assert not page_available(scene, [scene])
    timeline = cue(3000, kind="graphic")
    timeline.parameters.variant = "timeline"
    assert not page_available(timeline, [timeline])
