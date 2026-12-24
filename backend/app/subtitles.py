"""ASS subtitle generation and deterministic layout checks."""

from dataclasses import dataclass
import base64
import os
from pathlib import Path
import re

from .planning_rules import timeline_word_starts
from .schemas import AnimationPlan, InformationGraphicParameters, Transcript, TranscriptSegment


@dataclass(frozen=True)
class SubtitleLayout:
    max_chars_per_line: int
    max_lines: int = 2
    margin_v: int = 96


def _ass_time(milliseconds: int) -> str:
    milliseconds = max(0, milliseconds)
    hours, remainder = divmod(milliseconds, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    seconds, milliseconds = divmod(remainder, 1_000)
    return f"{hours}:{minutes:02d}:{seconds:02d}.{milliseconds // 10:02d}"


def _escape_ass(text: str) -> str:
    return text.replace("\\", r"\\").replace("{", r"\{").replace("}", r"\}").replace("\r", "").replace("\n", r"\N")


def _font_dirs() -> list[Path]:
    windows_root = os.environ.get("WINDIR") or os.environ.get("SystemRoot") or r"C:\Windows"
    candidates = [Path(windows_root) / "Fonts", Path(r"C:\Windows\Fonts")]
    candidates += [Path("/usr/share/fonts"), Path("/usr/local/share/fonts"), Path(__file__).resolve().parents[2] / "assets" / "fonts"]
    return [path for path in candidates if path.is_dir()]


def resolve_local_font(font_name: str = "Microsoft YaHei", font_dirs: list[Path] | None = None) -> Path | None:
    """Return an installed local font file; never downloads or contacts a network."""
    aliases = {"Microsoft YaHei": ("msyh", "msyh.ttc", "msyhbd"), "Noto Sans CJK SC": ("NotoSansCJK", "NotoSansSC")}
    needles = aliases.get(font_name, (font_name,))
    for directory in font_dirs or _font_dirs():
        for path in sorted(directory.rglob("*")):
            if path.is_file() and path.suffix.lower() in {".ttf", ".otf", ".ttc"} and any(needle.lower() in path.name.lower() for needle in needles):
                return path
    return None


def renderer_font_data_uri(font_name: str = "Noto Sans CJK SC") -> str | None:
    """Embed an installed font in render props so headless Chromium has CJK glyphs.

    This avoids a browser-side network font request and keeps the font out of
    the Windows command line. It is intentionally task-local render input, not
    copied into the output or any metrics artifact.
    """
    path = resolve_local_font(font_name) or resolve_local_font("Microsoft YaHei")
    if path is None:
        return None
    mime_type = "font/ttf" if path.suffix.lower() == ".ttf" else "font/collection"
    return f"data:{mime_type};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def _layout_for(width: int, height: int) -> SubtitleLayout:
    # Chinese glyphs are approximately one em wide. Keep captions readable and
    # inside the central 84% safe width of both vertical and landscape videos.
    usable_width = max(240, round(width * 0.84))
    font_size = max(28, min(64, round(width / 18)))
    return SubtitleLayout(max_chars_per_line=max(8, usable_width // font_size))


def _wrap_text(text: str, layout: SubtitleLayout) -> str:
    text = re.sub(r"\s+", " ", text.strip())
    chunks = [text[index:index + layout.max_chars_per_line] for index in range(0, len(text), layout.max_chars_per_line)]
    if len(chunks) <= layout.max_lines:
        return r"\N".join(chunks)
    # Do not emit a third line: distribute the remaining text to the second
    # line, which is preferable to overflowing the safe area.
    first = text[:layout.max_chars_per_line]
    return first + r"\N" + text[layout.max_chars_per_line:layout.max_chars_per_line * layout.max_lines]


def validate_subtitle_layout(transcript: Transcript, width: int, height: int) -> list[str]:
    """Return layout violations instead of silently producing clipped captions."""
    layout = _layout_for(width, height)
    violations: list[str] = []
    for index, segment in enumerate(transcript.segments):
        lines = _wrap_text(segment.text, layout).split(r"\N")
        if len(lines) > layout.max_lines:
            violations.append(f"segment {index} exceeds {layout.max_lines} lines")
        if any(not line.strip() for line in lines):
            violations.append(f"segment {index} contains an empty line")
        if segment.start_ms < 0 or segment.end_ms <= segment.start_ms:
            violations.append(f"segment {index} has an invalid time range")
    return violations


def generate_ass(transcript: Transcript, width: int, height: int, *, font_name: str = "Microsoft YaHei") -> str:
    layout = _layout_for(width, height)
    violations = validate_subtitle_layout(transcript, width, height)
    if violations:
        raise ValueError("Subtitle layout check failed: " + "; ".join(violations))
    font_size = max(28, min(64, round(width / 18)))
    lines = ["[Script Info]", "ScriptType: v4.00+", f"PlayResX: {width}", f"PlayResY: {height}", "WrapStyle: 2", "ScaledBorderAndShadow: yes", "", "[V4+ Styles]", "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding", f"Style: Default,{font_name},{font_size},&H00FFFFFF,&H00FFFFFF,&H00000000,&H99000000,0,0,0,0,100,100,0,0,1,3,1,2,80,80,{layout.margin_v},1", "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
    for segment in transcript.segments:
        lines.append(f"Dialogue: 0,{_ass_time(segment.start_ms)},{_ass_time(segment.end_ms)},Default,,0,0,0,,{_escape_ass(_wrap_text(segment.text, layout))}")
    return "\n".join(lines) + "\n"


def write_ass(transcript: Transcript, destination: Path, width: int, height: int, *, font_name: str = "Microsoft YaHei") -> Path:
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(generate_ass(transcript, width, height, font_name=font_name), encoding="utf-8-sig", newline="\n")
    return destination


def _subtitle_normalize(text: str) -> str:
    return re.sub(r"[^\w\u4e00-\u9fff]+", "", text).lower()


_CUE_LIMIT = 18
_LINE_LIMIT = 10
# These are soft boundaries. Keep each ASR word and its original timing intact.
_JOINED = (
    "里面", "视频", "文化", "创新", "创新性", "博主", "自媒体", "方法", "未来", "事情",
    "明天", "之后", "影响", "已经", "发生", "什么", "各种各样", "接触", "一个",
)
_PROTECTED_CUTS = [(term[:i], term[i:]) for term in _JOINED for i in range(1, len(term))]


def _phrase_break(words: list[dict], limit: int, total: int) -> int:
    """Score whole-word cuts by balance, pauses and Chinese phrase boundaries."""
    target = total / ((total + limit - 1) // limit)
    candidates = []
    left = ""
    for i, word in enumerate(words[:-1], 1):
        left += word["text"]
        if len(left) > limit:
            break
        right = "".join(w["text"] for w in words[i:i + 5])
        score = abs(len(left) - target)
        if min(len(left), total - len(left)) < 3:
            score += 20
        if total <= 2 * limit and total - len(left) > limit:
            score += 8
        if left.endswith(tuple("，。？！；：、,.?!")) or right.startswith(("而不是", "但是", "然后", "和接触", "可以", "如果")):
            score -= 3
        if right.startswith(tuple("，。？！；：、,.?!的了着过吗呢")):
            score += 5
        if any(left.endswith(a) and right.startswith(b) for a, b in _PROTECTED_CUTS):
            score += 10
        if re.search(r"[0-9一二两三四五六七八九十]$", left) and right.startswith(tuple("0123456789种个年月天次点件")):
            score += 10
        if right.startswith(("视频", "已经", "和接触")) or left.endswith(("方法是", "个是")):
            score -= 2
        pause = words[i]["start_ms"] - word["end_ms"]
        score -= min(3, max(0, pause) / 100)
        candidates.append((score, i))
    return min(candidates)[1] if candidates else 1


def _caption_windows(words: list[dict]) -> list[dict]:
    cues = []
    remaining = sum(len(w["text"]) for w in words)
    while words:
        count = len(words) if remaining <= _CUE_LIMIT else _phrase_break(words, _CUE_LIMIT, remaining)
        group, words = words[:count], words[count:]
        size = sum(len(w["text"]) for w in group)
        remaining -= size
        cue = {"start_ms": group[0]["start_ms"], "end_ms": group[-1]["end_ms"], "words": group}
        if size > _LINE_LIMIT and len(group) > 1:
            cue["line_break"] = _phrase_break(group, _LINE_LIMIT, size)
        cues.append(cue)
    return cues


def build_dynamic_subtitle_cues(transcript: Transcript, plan: AnimationPlan) -> list[dict]:
    """Highlight a complete short trigger only at its actual spoken occurrence."""
    triggers = [
        (a.start_ms, a.end_ms, _subtitle_normalize(a.trigger_text))
        for a in plan.animations if a.type in {"keyword_pop", "quote_card", "info_graphic"}
    ]
    cues = []
    for segment in transcript.segments:
        words = [
            {"text": w.text.strip(), "start_ms": w.start_ms, "end_ms": w.end_ms, "emphasized": False}
            for w in segment.words if w.text.strip()
        ]
        for start, end, trigger in triggers:
            if not 2 <= len(trigger) <= 8 or start >= segment.end_ms or end <= segment.start_ms:
                continue
            active = [w for w in words if w["start_ms"] < end and w["end_ms"] > start]
            tokens = [_subtitle_normalize(w["text"]) for w in active]
            # Only match whole tokens. A single ASR token can contain a full sentence.
            for i, token in enumerate(tokens):
                if not token or not trigger.startswith(token):
                    continue
                phrase = ""
                for j in range(i, len(tokens)):
                    phrase += tokens[j]
                    if not trigger.startswith(phrase):
                        break
                    if phrase == trigger:
                        for k in range(i, j + 1):
                            active[k]["emphasized"] = bool(tokens[k])
                        break
                if phrase == trigger:
                    break
        # A long silence should not leave a previous phrase frozen on screen.
        first = 0
        for i in range(1, len(words)):
            if words[i]["start_ms"] - words[i - 1]["end_ms"] >= 600:
                cues.extend(_caption_windows(words[first:i]))
                first = i
        cues.extend(_caption_windows(words[first:]))
    return cues


def _fallback_title(trigger: str) -> str | None:
    """Use an ordinal or a complete clause, never a fragment of a rejected factual card."""
    ordinal = re.match(r"^第([一二三四五六七八九十0-9]+)(?:个|点|步|种)", trigger)
    if ordinal:
        return ordinal.group(0) if not ordinal.group(0).endswith("个") else f"第{ordinal[1]}点"
    clause = re.split(r"而不是|[，。！？]", trigger, maxsplit=1)[0]
    if not 2 <= len(clause) <= 10 or clause.endswith(("如果", "而是", "因为", "但是", "所以", "的", "是", "如")):
        return None
    return clause


def renderer_animations(plan: AnimationPlan, cues: list[dict], transcript: Transcript) -> list[dict]:
    """Adapt automatic titles for display without modifying the approved plan."""
    rendered = []
    for animation in plan.animations:
        payload = animation.model_dump()
        if isinstance(animation.parameters, InformationGraphicParameters) and animation.parameters.variant == "timeline":
            payload["parameters"]["item_start_ms"] = timeline_word_starts(animation, transcript)
        if animation.type == "keyword_pop" and not animation.text_page:
            trigger = re.sub(r"\s+", "", animation.trigger_text)
            title = animation.parameters.text
            if animation.selection_reason == "subtitle_only" and title == "仅字幕":
                continue
            # Only replace the verbatim fallback. Preserve custom copy and evidence.
            fallback = animation.selection_reason == "fact_safe_transcript_emphasis_no_evidence" and title == trigger[:80]
            if fallback:
                title = _fallback_title(trigger)
                if not title:
                    continue
                payload["parameters"]["text"] = title
            if fallback or (animation.selection_reason == "transcript_emphasis" and title == trigger):
                if any(cue["start_ms"] < animation.end_ms and cue["end_ms"] > animation.start_ms
                       and _subtitle_normalize("".join(w["text"] for w in cue["words"])) == _subtitle_normalize(title)
                       for cue in cues):
                    continue
        rendered.append(payload)
    return rendered


def ffmpeg_filter_path(path: Path) -> str:
    """Escape a validated Windows/Unix path for libass's subtitles filter."""
    return str(path.resolve()).replace("\\", "/").replace(":", r"\:").replace("'", r"\'")
