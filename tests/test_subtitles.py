from pathlib import Path

from backend.app.mock_services import create_mock_transcript
from backend.app.mock_services import create_mock_plan
from backend.app.providers import TranscriptAnimationPlanningProvider
from backend.app.schemas import Transcript
from backend.app.subtitles import build_dynamic_subtitle_cues, generate_ass, renderer_animations, resolve_local_font, validate_subtitle_layout, write_ass


def test_ass_contains_video_resolution_and_timestamped_dialogue(tmp_path: Path) -> None:
    ass = generate_ass(create_mock_transcript(), 320, 568)
    assert "PlayResX: 320" in ass
    assert "PlayResY: 568" in ass
    assert "Dialogue: 0,0:00:01.00,0:00:04.00" in ass
    destination = write_ass(create_mock_transcript(), tmp_path / "subtitles.ass", 320, 568)
    assert destination.read_text(encoding="utf-8-sig").startswith("[Script Info]")


def test_subtitle_layout_is_bounded() -> None:
    transcript = create_mock_transcript()
    assert validate_subtitle_layout(transcript, 320, 568) == []


def test_font_resolution_is_local_only(tmp_path: Path) -> None:
    font = tmp_path / "msyh.ttf"
    font.write_bytes(b"font")
    assert resolve_local_font(font_dirs=[tmp_path]) == font


def test_noto_alias_matches_installed_style_name(tmp_path: Path) -> None:
    font = tmp_path / "NotoSansSC-VF.ttf"
    font.write_bytes(b"font")
    assert resolve_local_font("Noto Sans CJK SC", font_dirs=[tmp_path]) == font


def test_dynamic_cues_keep_transcript_words_and_mark_planner_emphasis() -> None:
    transcript = create_mock_transcript()
    cues = build_dynamic_subtitle_cues(transcript, create_mock_plan(transcript))
    assert cues[0]["start_ms"] == transcript.segments[0].words[0].start_ms
    assert "".join(word["text"] for word in cues[0]["words"]) in transcript.full_text
    assert any(word["emphasized"] for cue in cues for word in cue["words"])


def test_dynamic_cue_keeps_short_complete_phrase_in_one_caption_window() -> None:
    text = "对于自媒体博主来说"
    transcript = Transcript.model_validate({
        "language": "zh", "full_text": text, "segments": [{
            "text": text, "start_ms": 0, "end_ms": 2500,
            "words": [
                {"text": character, "start_ms": index * 250, "end_ms": 2500 if index == len(text) - 1 else (index + 1) * 250}
                for index, character in enumerate(text)
            ],
        }],
    })
    plan = TranscriptAnimationPlanningProvider().plan(Transcript.model_validate({
        "language": "zh", "full_text": "创新性很重要", "segments": [{
            "text": "创新性很重要", "start_ms": 0, "end_ms": 2500,
            "words": [{"text": "创新性很重要", "start_ms": 0, "end_ms": 2500}],
        }],
    }))

    cues = build_dynamic_subtitle_cues(transcript, plan)

    assert len(cues) == 1
    assert "".join(word["text"] for word in cues[0]["words"]) == text
    assert cues[0]["start_ms"] == 0
    assert cues[0]["end_ms"] == 2500


def _spoken(text: str) -> Transcript:
    return Transcript.model_validate({
        "language": "zh", "full_text": text, "segments": [{
            "text": text, "start_ms": 0, "end_ms": len(text) * 200,
            "words": [{"text": char, "start_ms": i * 200, "end_ms": (i + 1) * 200}
                      for i, char in enumerate(text)],
        }],
    })


def _text(words):
    return "".join(word["text"] for word in words)


def test_rebalance_tail_without_losing_words_or_splitting_inside():
    transcript = _spoken("然后我最近看了一本心理学与生活的书里面")
    cues = build_dynamic_subtitle_cues(transcript, create_mock_plan(create_mock_transcript()))
    assert len(cues) == 2
    assert _text(cues[-1]["words"]).endswith("里面")
    assert all(3 <= len(c["words"]) <= 18 for c in cues)
    assert [(w["text"], w["start_ms"], w["end_ms"]) for c in cues for w in c["words"]] == [
        (w.text, w.start_ms, w.end_ms) for w in transcript.segments[0].words
    ]


def test_line_breaks_protect_word_pairs_and_quantities():
    for text, pair in [("因为你拍的每一个视频的灵感都来自于此", "视频"), ("研究发现接触两种不同文化的人", "两种")]:
        cue, = build_dynamic_subtitle_cues(_spoken(text), create_mock_plan(create_mock_transcript()))
        index = cue["line_break"]
        assert pair in _text(cue["words"][:index]) or pair in _text(cue["words"][index:])


def test_emphasis_matches_one_complete_timed_occurrence_only():
    plan = create_mock_plan(create_mock_transcript())
    title = plan.animations[0]
    title.trigger_text = "创新"
    title.start_ms, title.end_ms = 600, 1000
    cue, = build_dynamic_subtitle_cues(_spoken("创新和创新的关系"), plan)
    assert [i for i, word in enumerate(cue["words"]) if word["emphasized"]] == [3, 4]
    title.trigger_text = "创作"
    cue, = build_dynamic_subtitle_cues(_spoken("创新和创新的关系"), plan)
    assert not any(w["emphasized"] for w in cue["words"])


def test_pause_breaks_caption_and_single_long_asr_word_is_preserved():
    transcript = create_mock_transcript()
    transcript.segments[0].words[1].start_ms += 700
    transcript.segments[0].words[1].text = "一个词的时间戳不能被强行拆分成多个不准确的时间戳"
    cues = build_dynamic_subtitle_cues(transcript, create_mock_plan(transcript))
    assert len(cues) == 2
    assert cues[1]["start_ms"] - cues[0]["end_ms"] == 700
    assert _text(cues[1]["words"]) == transcript.segments[0].words[1].text


def test_fallback_titles_keep_original_plan_and_respect_manual_edits():
    plan = create_mock_plan(create_mock_transcript())
    title = plan.animations[0]
    title.selection_reason = "fact_safe_transcript_emphasis_no_evidence"
    title.trigger_text = title.parameters.text = "第三个就是去设想这个事情是如果"
    before = plan.model_dump()
    assert renderer_animations(plan, [], create_mock_transcript())[0]["parameters"]["text"] == "第三点"
    assert plan.model_dump() == before
    title.trigger_text = title.parameters.text = "会对这个事有什么影响而不是说如"
    cues = build_dynamic_subtitle_cues(_spoken("会对这个事有什么影响"), plan)
    assert [a["type"] for a in renderer_animations(plan, cues, create_mock_transcript())] == ["media_visual"]
    title.parameters.text = "我的标题"
    assert renderer_animations(plan, cues, create_mock_transcript())[0]["parameters"]["text"] == "我的标题"
    title.trigger_text = title.parameters.text = "接下来如果"
    assert [a["type"] for a in renderer_animations(plan, [], create_mock_transcript())] == ["media_visual"]
