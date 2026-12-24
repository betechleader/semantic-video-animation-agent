"""Deterministic projections of spoken phrases, shared by planning and review."""
import re
from pathlib import Path

from .planning_rules import PlanningRuleError, timeline_word_starts, validate_animation_plan
from .schemas import Animation, AnimationPlan, MotionStyle, Transcript


def save_initial_style(task_dir: Path, style: MotionStyle) -> None:
    # The initial job may run in a separate worker before a plan exists.
    (task_dir / "motion_style.txt").write_text(style, encoding="ascii")


def initial_style(task_dir: Path) -> MotionStyle:
    path = task_dir / "motion_style.txt"
    return "sketch" if path.is_file() and path.read_bytes() == b"sketch" else "minimal"



# Normalize for matching only. Labels and captions keep the speaker's script.
_VARIANTS = str.maketrans("個後兩週現與對還變據數統計發證導實驗險療藍綠黃紅畫圖書鏡頭機視頻學習攝場風體車貓動樂間點燈樣選擇", "个后两周现与对还变据数统计发证导实验险疗蓝绿黄红画图书镜头机视频学习摄场风体车猫动乐间点灯样选择")


def match_text(text: str) -> str:
    return text.lower().translate(_VARIANTS)


_DATES = {"现在": 0, "今天": 0, "明天": 1, "后天": 2, "下周": 7, "下个月": 30, "明年": 365}
_UNITS = {"天": 1, "周": 7, "个月": 30, "月": 30, "年": 365}
_NUMBERS = {c: i for i, c in enumerate("零一二三四五六七八九十")}
_NUMBERS["两"] = 2
_TIME = re.compile(r"(?<![0-9零一二三四五六七八九十百])([1-9][0-9]?|[一二两三四五六七八九十])(个月|天|周|月|年)之?后|今天|明天|后天|下周|下个月|明年|现在")
_LINK = re.compile(r"而不是|而是|再到|相比|还是|直到|对比|与|和|到|再看|变成|换成|而|只看|只想")
_CLAIM = re.compile(r"研究|数据|统计|排名|增长|下降|证明|导致|[％%]|实验|翻倍|风险|疗效")


def _days(match: re.Match) -> int:
    number, unit = match.groups()
    if not number:
        return _DATES[match[0]]
    return (int(number) if number.isdigit() else _NUMBERS[number]) * _UNITS[unit]


def _structure(text: str):
    """Keep the labels verbatim. Never turn a free-form summary into a trusted card."""
    normalized = match_text(text)
    if _CLAIM.search(normalized):
        return None
    times = list(_TIME.finditer(normalized))
    if len(times) == 2:
        a, b = times
        if _days(a) != _days(b) and _LINK.search(normalized[a.end():b.start()]):
            items = [text[m.start():m.end()] for m in sorted(times, key=_days)]
            if max(map(len, items)) <= 6:
                return "timeline", "时间对照", items, text[a.start():a.end()]
    if times:
        return None
    # A single short chapter must be a literal projection of the spoken text.
    # Preserve the original ordinal, including when a clip starts at method 2.
    chapter = re.fullmatch(
        r"(第(?:[一二三四五六七八九十]{1,3}|[1-9][0-9]?)(?:个方法|個方法|种方法|種方法|步|点|點|章))"
        r"[，,:：]?(?:就是|是)?([一-鿿A-Za-z0-9]{2,10})", text
    )
    if chapter and not re.search(r"第[一二三四五六七八九十0-9]", chapter[2]):
        return "number_list", chapter[1], [chapter[2]], chapter[2]
    # Explicit enumeration only. A single ordinal is not a multi-item list.
    if text.startswith("第一") and "第二" in text:
        parts = re.split(r"第([一二三四])(?:个)?(?:是|步)?[、，,:：]?", text)
        if "".join(parts[1::2]) != "一二三四"[:len(parts[1::2])]:
            return None
        items = parts[2::2]
    elif "、" in text:
        items = re.split("、", re.sub(r"^.{0,16}?[：:]", "", text))
    elif re.match(r"^不是.+而是.+$", text):
        items = text[2:].split("而是")
        if len(items) == 2 and all(2 <= len(i.strip("，,")) <= 8 for i in items):
            return "comparison", "两种选择", [i.strip("，,") for i in items], text
        return None
    else:
        return None
    items = [item.strip("，,。 ") for item in items]
    if 2 <= len(items) <= 4 and len(set(items)) == len(items) and all(1 <= len(i) <= 8 for i in items):
        return "number_list", "要点", items, items[0]
    return None


def spoken_graphics(transcript: Transcript) -> list[Animation]:
    """Read a single ASR segment or two adjoining fragments of the same thought."""
    result = []
    segments = transcript.segments
    for index, first in enumerate(segments):
        for last in segments[index:index + 2]:
            text = first.text
            if last is not first:
                if not 0 <= last.start_ms - first.end_ms <= 1200 or first.text.endswith(("。", "！", "？")):
                    continue
                if not (_TIME.search(match_text(text)) and _TIME.search(match_text(last.text)) or
                        text.startswith("第一") and last.text.startswith("第二") or text.endswith("、")):
                    continue
                text += last.text
            spec = _structure(re.sub(r"\s+", "", text).strip("，。！？,.!?"))
            if not spec:
                continue
            variant, headline, items, trigger = spec
            start = first.start_ms
            end = last.end_ms
            if variant != "timeline":
                end = min(end, start + 4500)
            if end - start < 800 or (last is not first and end <= last.start_ms):
                continue
            graphic = Animation(
                id=f"animation_spoken_{index}", type="info_graphic", template_id="knowledge_infographic_v1",
                start_ms=start, end_ms=end, trigger_text=trigger, selection_reason="transcript_structure",
                parameters={"variant": variant, "headline": headline, "items": items, "accent_color": "#FFDB66"},
            )
            if variant == "timeline":
                try:
                    # Locate both words before limiting a long ASR segment to a short scene.
                    anchors = timeline_word_starts(graphic, transcript)
                    graphic.start_ms = min(anchors)
                    graphic.end_ms = min(end, graphic.start_ms + 5000, max(anchors) + 1500)
                    if graphic.end_ms <= max(anchors):
                        continue
                    timeline_word_starts(graphic, transcript)
                except PlanningRuleError:
                    continue
            result.append(graphic)
            break
    return result


def apply_spoken_graphics(plan: AnimationPlan, transcript: Transcript) -> AnimationPlan:
    for graphic in spoken_graphics(transcript):
        conflicts = [a for a in plan.animations if a.start_ms < graphic.end_ms and graphic.start_ms < a.end_ms]
        if any(a.selection_reason == "transcript_structure" for a in conflicts):
            continue
        kept = [a for a in plan.animations if a not in conflicts]
        animations = sorted([*kept, graphic], key=lambda a: a.start_ms)
        candidate = plan.model_copy(update={"animations": animations})
        try:
            plan = validate_animation_plan(candidate, transcript)
        except PlanningRuleError:
            continue
    return plan


def is_projection(animation: Animation, graphics: list[Animation]) -> bool:
    """Recompute the permitted text and timing. Never trust a client provenance flag."""
    if animation.type != "info_graphic":
        return False
    return any(
        animation.start_ms == item.start_ms and animation.end_ms == item.end_ms
        and animation.trigger_text == item.trigger_text
        and animation.parameters.variant == item.parameters.variant
        and animation.parameters.headline == item.parameters.headline
        and animation.parameters.items == item.parameters.items
        for item in graphics
    )
