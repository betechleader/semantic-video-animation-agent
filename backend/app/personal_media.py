"""Task-local uploads and conservative, transcript-anchored cutaway placement."""
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import subprocess

from fastapi import HTTPException, UploadFile
from starlette.concurrency import run_in_threadpool

from .motion_selection import match_text
from .planning_rules import PlanningRuleError, validate_animation_plan
from .schemas import Animation, AnimationPlan, MediaAssetAudit, Transcript
from .video import ensure_storage_path, probe_video

MAX_COUNT = 8
MAX_FILE = 20 * 1024 * 1024
MAX_TOTAL = 50 * 1024 * 1024
MANIFEST = "personal_media.json"
PREFIX = "media_upload_"


def _normalize(source: Path, dest: Path, suffix: str) -> int:
    """Decode only the declared format. Strip metadata, audio and surplus frames."""
    with source.open("rb") as stream:
        header = stream.read(16)
    kind = {".png": "png", ".jpg": "mjpeg", ".jpeg": "mjpeg", ".mp4": "mov"}[suffix]
    valid = {
        "png": header.startswith(b"\x89PNG\r\n\x1a\n"),
        "mjpeg": header.startswith(b"\xff\xd8\xff"),
        "mov": header[4:8] == b"ftyp",
    }
    if not valid[kind]:
        raise HTTPException(400, "素材内容与文件类型不符")
    video = kind == "mov"
    options = ["-f", "mov"] if video else ["-f", "image2pipe", "-c:v", kind]
    scale = "scale=1280:1280:force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1"
    encode = (["-t", "4", "-c:v", "libx264", "-crf", "21", "-pix_fmt", "yuv420p", "-movflags", "+faststart"]
              if video else ["-frames:v", "1", "-q:v", "2"])
    try:
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-protocol_whitelist", "file",
            *options, "-threads", "2", "-i", str(source), "-map", "0:v:0", "-map_metadata", "-1",
            "-an", "-sn", "-dn", "-vf", ("fps=30," if video else "") + scale,
            *encode, "-threads", "2", str(dest),
        ], capture_output=True, check=True, timeout=40)
    except (OSError, subprocess.SubprocessError) as exc:
        raise HTTPException(400, "素材无法解码，请选择有效的 JPG、PNG 或 MP4") from exc
    if not dest.is_file() or not 0 < dest.stat().st_size <= MAX_FILE:
        raise HTTPException(400, "素材为空或转码后过大")
    duration = int(probe_video(dest).duration_seconds * 1000) if video else 3000
    if duration < 500:
        raise HTTPException(400, "视频素材至少需要 0.5 秒")
    return duration


async def save_materials(task_dir: Path, files: list[UploadFile], hints: list[str]) -> None:
    if len(files) > MAX_COUNT or hints and len(hints) != len(files):
        raise HTTPException(422, "最多添加 8 个素材，关键词须与文件一一对应")
    if not files:
        return
    directory = ensure_storage_path(task_dir / "uploads")
    directory.mkdir()
    total = 0
    records = {}
    for index, upload in enumerate(files):
        name = Path((upload.filename or "").replace("\\", "/")).name
        suffix = Path(name).suffix.lower()
        if suffix not in {".png", ".jpg", ".jpeg", ".mp4"}:
            raise HTTPException(400, "素材仅支持 JPG、PNG 或 MP4")
        hint = hints[index].strip() if hints else ""
        if len(hint) > 100:
            raise HTTPException(422, "每份素材的关键词不能超过 100 字")
        key = f"{PREFIX}{index + 1:02d}"
        source = directory / (key + ".input")
        size = 0
        with source.open("xb") as stream:
            while chunk := await upload.read(1024 * 1024):
                size += len(chunk)
                total += len(chunk)
                if size > MAX_FILE or total > MAX_TOTAL:
                    raise HTTPException(413, "素材单个上限 20 MB，合计上限 50 MB")
                stream.write(chunk)
        video = suffix == ".mp4"
        dest = directory / (key + (".mp4" if video else ".jpg"))
        duration = await run_in_threadpool(_normalize, source, dest, suffix)
        source.unlink()
        records[key] = {
            "name": name[:160], "keywords": hint or Path(name).stem[:100],
            "duration_ms": duration, "mime_type": "video/mp4" if video else "image/jpeg",
            "sha256": hashlib.sha256(dest.read_bytes()).hexdigest(),
            "acquired_at": datetime.now(timezone.utc).isoformat(),
        }
    (task_dir / MANIFEST).write_text(json.dumps(records, ensure_ascii=False), encoding="utf-8")


def read_materials(task_dir: Path) -> dict:
    path = task_dir / MANIFEST
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}


def upload_audit(task_dir: Path, animation: Animation) -> MediaAssetAudit:
    key = animation.parameters.asset_id
    record = read_materials(task_dir).get(key)
    if not record or not re.fullmatch(r"media_upload_[0-9]{2}", key):
        raise ValueError("Unknown task-local upload")
    video = record["mime_type"] == "video/mp4"
    relative = "uploads/" + key + (".mp4" if video else ".jpg")
    path = (task_dir / relative).resolve()
    if task_dir.resolve() not in path.parents or not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest() != record["sha256"]:
        raise ValueError("Upload missing or changed")
    return MediaAssetAudit(
        asset_id=key, provider="user_upload", search_query=record["keywords"],
        author_or_provider=record["name"], license="User-provided material",
        usage_conditions="Local to this task. User is responsible for publication rights.",
        acquired_at=record["acquired_at"], local_path=relative, sha256=record["sha256"],
        asset_kind="external_video" if video else "external_image", mime_type=record["mime_type"],
        usage_start_ms=animation.start_ms, usage_end_ms=animation.end_ms,
    )


def _matches(transcript: Transcript, keywords: str):
    terms = {match_text(t) for t in re.split(r"[，,、;；/\s_-]+", keywords) if 2 <= len(t) <= 32}
    for segment in transcript.segments:
        original = "".join(word.text.strip() for word in segment.words)
        text = match_text(original)
        starts = [word.start_ms for word in segment.words for _ in word.text.strip()]
        for term in sorted(terms):
            offset = text.find(term)
            if offset >= 0 and len(text) == len(original):
                yield (-len(term), starts[offset], segment.end_ms, original[offset:offset + len(term)])


def place_materials(task_dir: Path, transcript: Transcript, plan: AnimationPlan) -> AnimationPlan:
    """Choose one explicit phrase per file, preferring longer matches and earlier speech."""
    records = read_materials(task_dir)
    matches = sorted(
        (*match, key) for key, record in records.items()
        for match in _matches(transcript, record["keywords"])
    )
    used = set()
    for _, start, segment_end, term, key in matches:
        if key in used:
            continue
        record = records[key]
        end = min(segment_end, start + 3000, start + record["duration_ms"])
        next_starts = [other for _, other, _, _, owner in matches
                       if owner != key and owner not in used and start + 500 <= other < end]
        if next_starts:
            end = min(next_starts)
        if end - start < 500:
            continue
        overlaps = [a for a in plan.animations if a.start_ms < end and start < a.end_ms]
        if any(a.id.startswith("animation_upload_") for a in overlaps):
            continue
        insert = Animation(
            id="animation_" + key.removeprefix("media_"), type="media_visual", template_id="media_visual_v1",
            trigger_text=term, start_ms=start, end_ms=end, selection_reason="user_upload_match",
            parameters={"asset_id": key, "theme": "concept", "title": "自有素材", "accent_color": "#FFDB66",
                        "search_query": "user upload", "display_mode": "full_screen",
                        "desired_asset_kind": "external_video" if record["mime_type"] == "video/mp4" else "external_image"},
        )
        kept = [a for a in plan.animations if a not in overlaps]
        if any(a.id == insert.id for a in kept):
            continue
        kept.append(insert)
        cited = {ref for a in kept for ref in a.evidence_ids}
        candidate = plan.model_copy(update={
            "animations": sorted(kept, key=lambda a: a.start_ms),
            "evidence": [e for e in plan.evidence if e.chunk_id in cited],
        })
        try:
            plan = validate_animation_plan(candidate, transcript)
        except PlanningRuleError:
            continue
        used.add(key)
    return plan
