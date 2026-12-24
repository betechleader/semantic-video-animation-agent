import pytest
from backend.app.agent_tools import PlanningToolInput
from backend.app.mock_services import create_mock_transcript
from backend.app.rag_tools import EvidenceValidationError, ground_candidate_with_evidence
from backend.app.schemas import AnimationPlan, Transcript
from backend.app.workflow_services import build_animation_plan, plan_agent_candidate, validate_agent_plan_evidence


def speech(*phrases):
    segments = []
    t = 0
    for phrase in phrases:
        tokens = phrase.split("/")
        words = []
        start = t
        for token in tokens:
            words.append({"text": token, "start_ms": t, "end_ms": t + 500})
            t += 500
        segments.append({"text": "".join(tokens), "start_ms": start, "end_ms": t, "words": words})
    return Transcript(language="zh", segments=segments, full_text="".join(s["text"] for s in segments))


@pytest.mark.parametrize("phrases,kind,items", [
    (("先看/明天/再看/三个/月后/的计划",), "timeline", ["明天", "三个月后"]),
    (("讨论/两周后/的目标", "而不是/只想/今天/的任务"), "timeline", ["今天", "两周后"]),
    (("我們/先看/今天的/計畫,/再看/三個月後/的/目標,/選好/方向,/再來/決定/配色",),
     "timeline", ["今天", "三個月後"]),
    (("清单：/相机、/镜头、/三脚架",), "number_list", ["相机", "镜头", "三脚架"]),
    (("第一/准备材料，/第二/开始拍摄",), "number_list", ["准备材料", "开始拍摄"]),
    (("第二个方法/是/明确主题",), "number_list", ["明确主题"]),
    (("第3步/检查字幕",), "number_list", ["检查字幕"]),
    (("第三個方法/是/精簡標題",), "number_list", ["精簡標題"]),
    (("不是/速度，/而是/质量",), "comparison", ["速度", "质量"]),
])
def test_automatic_selection_matches_both_workflows_without_external_evidence(phrases, kind, items):
    transcript = speech(*phrases)
    standard = build_animation_plan(transcript, "real")
    response = plan_agent_candidate(PlanningToolInput(transcript=transcript, repair_attempt=0), "real")
    agent = validate_agent_plan_evidence(AnimationPlan.model_validate(response.candidate), transcript)
    for plan in (standard, agent):
        graphic, = plan.animations
        assert graphic.type == "info_graphic"
        assert graphic.parameters.variant == kind
        assert graphic.parameters.items == items
        assert graphic.evidence_ids == []


def test_provenance_flag_does_not_bypass_factual_checks():
    transcript = speech("今天/和/明年/的目标")
    plan = build_animation_plan(transcript, "real")
    plan.animations[0].parameters.headline = "收入增长了50%"
    plan.animations[0].selection_reason = "transcript_structure"
    with pytest.raises(EvidenceValidationError):
        validate_agent_plan_evidence(plan, transcript)
    downgraded = ground_candidate_with_evidence(plan.model_dump(), [], transcript)
    assert downgraded["animations"][0]["type"] == "keyword_pop"


def test_no_false_timeline_or_claim_exemption():
    assert build_animation_plan(create_mock_transcript(), "real").animations[0].type == "keyword_pop"
    for transcript in [speech("今天/出发"), speech("今天和明年/要做的事情"),
                       speech("研究发现/今天/和/明年/的增长"), speech("明天/和/明天")]:
        plan = build_animation_plan(transcript, "real")
        assert not any(a.selection_reason == "transcript_structure" for a in plan.animations)


@pytest.mark.parametrize("spoken,expected", [
    ("我们对这些问题进行分析", "分析问题"),
    ("今天我们来聊聊家庭预算", "家庭预算"),
    ("我们需要认真检查拍摄设备", "检查拍摄设备"),
    ("最重要的是保持耐心", "保持耐心"),
    ("我们会对这个方案进行评估", "评估方案"),
    ("学生动身参加田野实践", "付诸实践"),
    ("第一种是接触多种文化", "接触多元文化"),
    ("养成早读习惯需要自律", "习惯养成"),
    ("持续记录天气变化", "持续记录"),
])
def test_short_copy_uses_spoken_clause_not_rejected_headline(spoken, expected):
    transcript = speech(spoken)
    plan = build_animation_plan(transcript, "real")
    data = ground_candidate_with_evidence(plan.model_dump(), [], transcript)
    animation = data["animations"][0]
    assert animation["parameters"]["text"] == expected
    assert animation["trigger_text"] in spoken
    assert expected != spoken


def test_skip_incomplete_clauses_and_keep_negation():
    from backend.app.title_copy import short_title
    assert short_title("如果这个例子") is None
    assert short_title("不要立即行动") == "不要立即行动"
    assert short_title("千万别把待办项一个一个的解决") is None


def test_caption_fixes_update_words_without_changing_source():
    from backend.app.workflow_services import correct_asr_transcript
    from backend.app.asr_corrections import normalize_review_transcript
    raw = speech("习/问/的养成", "五个星期/左右/左右", "这是一道习问题")
    corrected = correct_asr_transcript(raw)
    assert corrected.full_text == "习惯的养成五个星期左右这是一道习问题"
    assert corrected.raw_asr.full_text == raw.full_text
    assert "".join(w.text for s in corrected.segments for w in s.words) == corrected.full_text
    submitted = corrected.model_copy(deep=True)
    submitted.segments[1].text = "两个星期左右"
    revised, changed = normalize_review_transcript(submitted, corrected)
    assert changed and revised.segments[1].words[-1] == corrected.segments[1].words[-1]
