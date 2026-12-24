"""Only rebuildable artifacts in terminal, database-backed task directories."""
import shutil
import stat
from pathlib import Path
from uuid import UUID

from sqlalchemy import select

from .database import get_engine, initialize_database
from .models import TaskStatus, VideoTask
from .schemas import VideoMetadata

OVERLAY = "animation.mov"


class DiskSpaceError(RuntimeError):
    pass


def required_bytes(metadata: VideoMetadata) -> int:
    # Temporary PNG sequence, alpha movie and headroom for the output. Content-dependent.
    pixels = metadata.width * metadata.height * metadata.frame_rate * metadata.duration_seconds
    return 384 * 1024**2 + int(pixels * 1.5)


def check_space(directory: Path, metadata: VideoMetadata) -> None:
    free = shutil.disk_usage(directory).free
    needed = required_bytes(metadata)
    if free < needed:
        raise DiskSpaceError(
            f"渲染磁盘空间不足，预计需要 {needed/1e9:.2f} GB，当前可用 {free/1e9:.2f} GB。"
            "请在设置中清理临时文件，或释放磁盘空间后重试。"
        )


def _ordinary(path: Path, *, folder: bool = False) -> bool:
    try:
        info = path.lstat()
        if getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT:
            return False
        return stat.S_ISDIR(info.st_mode) if folder else stat.S_ISREG(info.st_mode)
    except OSError:
        return False


def has_local_source(directory: Path) -> bool:
    return _ordinary(directory, folder=True) and _ordinary(directory / "source.mp4")


def discard_overlay(directory: Path) -> None:
    # A locked file can be reclaimed from Settings later. Never fail an export for it.
    path = directory / OVERLAY
    if _ordinary(directory, folder=True) and _ordinary(path):
        try:
            path.unlink()
        except OSError:
            pass


def storage_report(root: Path, *, clean: bool = False) -> dict:
    initialize_database()
    root = root.resolve()
    removed = released = candidates = reclaimable = skipped = 0
    # Serialize status changes with the short deletion pass, including other workers.
    with get_engine().connect() as connection:
        if clean:
            connection.exec_driver_sql("BEGIN IMMEDIATE")
        rows = connection.execute(select(VideoTask.task_id, VideoTask.status).where(
            VideoTask.status.in_([TaskStatus.COMPLETED, TaskStatus.FAILED, TaskStatus.CANCELLED])
        )).all()
        for key, status in rows:
            try:
                if str(UUID(key)) != key:
                    continue
            except ValueError:
                continue
            directory = root / key
            if not has_local_source(directory):
                continue
            names = [OVERLAY]
            if status == TaskStatus.COMPLETED:
                if not _ordinary(directory / "result.mp4"):
                    continue
                names += ["audio.wav", "remotion_props.json"]
            for name in names:
                path = directory / name
                if not _ordinary(path):
                    continue
                try:
                    size = path.stat().st_size
                except OSError:
                    skipped += 1
                    continue
                if clean:
                    try:
                        path.unlink()
                    except OSError:
                        skipped += 1
                    else:
                        removed += 1
                        released += size
                        continue
                reclaimable += size
                candidates += 1
        if clean:
            connection.commit()
    usage = shutil.disk_usage(root)
    return {"free_bytes": usage.free, "total_bytes": usage.total, "reclaimable_bytes": reclaimable,
            "file_count": candidates, "removed_files": removed, "released_bytes": released, "skipped": skipped}


def render_failure_hint(error: str | None) -> str:
    detail = (error or "").lower()
    if "渲染磁盘空间不足" in detail:
        return "渲染磁盘空间不足。请在设置中清理临时文件后重试。"
    if any(word in detail for word in ("no space left", "disk full", "not enough space", "磁盘空间不足", "winerror 112", "errno 28")):
        return "渲染时磁盘空间不足。请到设置清理临时文件，检查剩余空间后再试。"
    if ("element-" in detail and ".png" in detail) or "could find no file with path" in detail:
        return "渲染时找不到临时画面帧。请检查磁盘空间和临时目录权限后重试。"
    if "timed out" in detail or "timeout" in detail:
        return "处理超时。请关闭占用资源的程序后再试，长视频可能需要提高超时设置。"
    if "ffmpeg" in detail or "remotion" in detail:
        return "视频合成失败。请检查可用空间、素材文件和渲染环境。"
    return ""
