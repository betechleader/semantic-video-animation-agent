"""Choose occasional type-only cutaways after all footage has been placed."""
from pathlib import Path

from .schemas import Animation, AnimationPlan, Transcript


def page_available(scene: Animation, scenes: list[Animation]) -> bool:
    if scene.type == "media_visual" or scene.selection_reason == "subtitle_only":
        return False
    params = scene.parameters
    if getattr(params, "variant", None) == "timeline" or scene.end_ms - scene.start_ms < 900:
        return False
    if scene.type == "keyword_pop" and not 1 <= len(params.text.strip()) <= 16:
        return False
    if scene.type == "quote_card" and not 1 <= len(params.body.strip()) <= 48:
        return False
    # Also reserve disabled footage slots, which can be re-enabled in review.
    return not any(other.id != scene.id and scene.start_ms < other.end_ms
                   and other.start_ms < scene.end_ms for other in scenes)


def _priority(scene: Animation) -> int:
    params = scene.parameters
    duration = scene.end_ms - scene.start_ms
    if not 1200 <= duration <= 4500:
        return 0
    if scene.type == "info_graphic":
        count = sum(len(item) for item in params.items)
        if count > min(40, duration // 90) or len(params.headline) > 16:
            return 0
        if params.variant == "comparison":
            return 6
        return 5 if len(params.items) == 1 else 4
    if scene.type == "quote_card":
        return 3 if len(params.body) <= duration // 100 and len(params.headline) <= 12 else 0
    title = params.text.strip()
    if not 2 <= len(title) <= min(12, duration // 110) or title in {"内容重点", "相关画面", "仅字幕"}:
        return 0
    return 3 if scene.selection_reason == "script_summary" else 2


def schedule_text_pages(task_dir: Path, transcript: Transcript, plan: AnimationPlan) -> AnimationPlan:
    """Only initial planning / explicit replanning may choose pages. Keep manual edits on render."""
    scenes = plan.animations
    selected: list[Animation] = []
    if (task_dir / "auto_text_pages").is_file():
        end = max(segment.end_ms for segment in transcript.segments)
        budget = end // 4
        media = [a for a in scenes if a.type == "media_visual" and a.parameters.enabled]
        candidates = [a for a in scenes if a.start_ms >= 1600 and a.end_ms <= end - 600
                      and page_available(a, scenes)]
        ranked = [(a, _priority(a)) for a in candidates]
        for scene, priority in sorted(ranked, key=lambda pair: (-pair[1], pair[0].start_ms)):
            length = scene.end_ms - scene.start_ms
            if not priority or length > budget:
                continue
            # Leave a presenter beat on either side of footage and between pages.
            if any(scene.start_ms < a.end_ms + 1200 and a.start_ms < scene.end_ms + 1200 for a in media):
                continue
            if any(scene.start_ms < a.end_ms + 8000 and a.start_ms < scene.end_ms + 8000 for a in selected):
                continue
            selected.append(scene)
            budget -= length
    ids = {scene.id for scene in selected}
    return plan.model_copy(update={
        "animations": [a.model_copy(update={"text_page": a.id in ids}) for a in scenes],
    })
