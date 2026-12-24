"""Offline CLIP matching for task-local stills and short, muted clips."""
from collections import Counter
from functools import lru_cache
from pathlib import Path
from threading import Lock

import cv2
import numpy as np

from .config import MODEL_ROOT

MODEL_DIR = MODEL_ROOT / "clip-vit-base-patch32"
# English descriptions are CLIP prompts. Only the corresponding spoken aliases
# can place a cutaway. Empty aliases compete for the score but cannot trigger it.
CONCEPTS = {
    "a camping tent at a campsite": "帐篷 露营 野营 营地 帳篷 露營",
    "a campfire with burning wood": "篝火 营火 柴火",
    "a flashlight or headlamp": "头灯 手电筒 頭燈",
    "a backpack": "背包 书包 登山包",
    "a sandy beach by the sea": "海滩 沙滩 海边 海岸 海灘 沙灘 海邊",
    "ocean waves at sea": "大海 海洋 海浪 波浪 海边 海面 海邊",
    "a sunset or sunrise with the sun on the horizon": "日落 日出 夕阳 落日 朝阳 晚霞",
    "a crescent moon and stars in the night sky": "月亮 星空 星星 夜空 月光",
    "tall mountain peaks": "高山 山峰 山顶 雪山 山脉 爬山 登山",
    "a forest of trees": "森林 树林 林间 森林浴",
    "a grassy meadow": "草地 草原 草坪",
    "a lake or river": "湖泊 湖水 河流 河水 湖边 湖面",
    "a waterfall": "瀑布",
    "a blue sky with white clouds": "天空 蓝天 白云 云朵",
    "a snowy landscape": "下雪 雪景 雪地 积雪",
    "flowers in bloom": "鲜花 花朵 花园 花海 开花",
    "a desert with sand dunes": "沙漠 沙丘",
    "a city skyline with skyscrapers": "城市 都市 摩天大楼 高楼 城市夜景",
    "a busy urban street with traffic": "街道 街头 马路 路口 车流 堵车",
    "an automobile": "汽车 轿车 开车 車子 汽車",
    "a railway train": "火车 高铁 列车 地铁",
    "an airplane": "飞机 航班 飞行",
    "a boat or ship": "轮船 帆船 小船 游艇",
    "a bicycle": "自行车 单车 骑行",
    "a house": "房子 住宅 别墅 房屋",
    "a domestic cat": "小猫 猫咪 橘猫 宠物猫 小貓 貓咪",
    "a pet dog": "小狗 狗狗 宠物狗 幼犬",
    "a bird": "小鸟 鸟类 飞鸟",
    "a laptop computer on a desk": "电脑 笔记本电脑 笔记本 電腦",
    "a mobile phone": "手机 智能手机 手機",
    "a camera with a lens": "相机 摄影 拍照 单反",
    "software source code on a screen": "代码 编程 写程序 程序员 编码",
    "a circuit board with a computer chip": "芯片 主板 电路板 处理器",
    "a robot": "机器人 机械臂",
    "a bar chart or a line graph": "图表 柱状图 折线图 曲线图",
    "a stack of books": "书籍 图书 看书 阅读 读书",
    "a classroom with desks and a blackboard": "教室 上课 课堂",
    "an office meeting around a table": "开会 会议 讨论 会议室",
    "a cup of coffee": "咖啡 拿铁 美式咖啡",
    "a teapot and tea cups": "喝茶 茶水 茶杯 茶壶",
    "a plate of delicious food": "美食 菜肴 饭菜 午餐 晚餐 餐厅",
    "fresh fruits": "水果 果盘",
    "fresh vegetables": "蔬菜 青菜",
    "a birthday cake": "蛋糕 生日蛋糕",
    "a kitchen with a stove": "厨房 做饭 烹饪",
    "a person running outdoors": "跑步 慢跑 长跑 马拉松",
    "a gym with exercise equipment": "健身 健身房 锻炼",
    "a basketball game": "篮球 打球",
    "a soccer match": "足球 踢球",
    "a doctor in a hospital": "医生 医院 看病 大夫",
    "a close up portrait of a person": "",
    "a group of people": "",
    "a blank solid color background": "",
    "an abstract geometric pattern": "",
    "a screenshot of text or a document": "",
    "a dark blurry photograph": "",
    "an indoor room": "",
    "an unidentified object on a plain background": "",
}
_LOCK = Lock()


def _unit(rows: np.ndarray) -> np.ndarray:
    return rows / np.maximum(np.linalg.norm(rows, axis=-1, keepdims=True), 1e-8)


@lru_cache(maxsize=1)
def _load():
    # Optional model. No network clients, model downloads or remote code.
    import onnxruntime as ort
    from tokenizers import Tokenizer

    options = ort.SessionOptions()
    options.intra_op_num_threads = 3
    options.inter_op_num_threads = 1

    def session(name):
        return ort.InferenceSession(
            str(MODEL_DIR / f"{name}_model_quantized.onnx"),
            sess_options=options, providers=["CPUExecutionProvider"],
        )

    encoder = session("text")
    tokenizer = Tokenizer.from_file(str(MODEL_DIR / "tokenizer.json"))
    tokenizer.enable_padding(pad_id=49407, pad_token="<|endoftext|>")
    prompts = tokenizer.encode_batch([f"a photo of {label}" for label in CONCEPTS])
    tokens = np.array([p.ids for p in prompts], dtype=np.int64)
    vectors = np.vstack([encoder.run(["text_embeds"], {"input_ids": batch})[0]
                         for batch in np.array_split(tokens, 4)])
    return session("vision"), _unit(vectors)


def _pixels(frame):
    # CLIP ViT-B/32 preprocess: resize shorter side, center crop, RGB, CHW.
    h, w = frame.shape[:2]
    scale = 224 / min(h, w)
    # Crop the center square before scaling to bound memory for panoramas.
    side = min(h, w)
    top, left = (h - side) // 2, (w - side) // 2
    square = frame[top:top + side, left:left + side]
    rgb = cv2.resize(square, (224, 224), interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC)
    values = rgb[:, :, ::-1].astype(np.float32) / 255
    values -= (0.48145466, 0.4578275, 0.40821073)
    values /= (0.26862954, 0.26130258, 0.27577711)
    return values.transpose(2, 0, 1)[None]


def _frames(path: Path):
    if path.suffix == ".jpg":
        yield cv2.imdecode(np.fromfile(path, dtype=np.uint8), cv2.IMREAD_COLOR)
        return
    clip = cv2.VideoCapture(str(path), cv2.CAP_FFMPEG)
    try:
        # Only the first three seconds can appear in the render (normalized 30 fps).
        count = min(int(clip.get(cv2.CAP_PROP_FRAME_COUNT)), 90)
        for fraction in (0.15, 0.5, 0.85):
            clip.set(cv2.CAP_PROP_POS_FRAMES, int(count * fraction))
            ok, frame = clip.read()
            yield frame if ok else None
    finally:
        clip.release()


def _scores(frame):
    model, text = _load()
    feature = model.run(["image_embeds"], {"pixel_values": _pixels(frame)})[0]
    return text @ _unit(feature)[0]


def _winner(scores) -> str:
    # Similarities, not probabilities. Avoid forced choices on unrelated images.
    best, other = np.argsort(scores)[-2:][::-1]
    if not np.isfinite(scores).all() or scores[best] < 0.235 or scores[best] - scores[other] < 0.012:
        return ""
    return tuple(CONCEPTS.values())[best]


def recognize(path: Path) -> tuple[str, str]:
    """Return a safe status and trusted Chinese aliases. Never return model text."""
    if not all((MODEL_DIR / f).is_file() for f in (
        "vision_model_quantized.onnx", "text_model_quantized.onnx", "tokenizer.json"
    )):
        return "unavailable", ""
    try:
        with _LOCK:
            votes = Counter()
            for frame in _frames(path):
                if frame is None:
                    return "unreadable", ""
                if np.max(np.std(frame, axis=(0, 1))) < 5:
                    continue
                aliases = _winner(_scores(frame))
                if aliases:
                    votes[aliases] += 1
            if votes:
                aliases, count = votes.most_common(1)[0]
                if count >= (1 if path.suffix == ".jpg" else 2):
                    return "visual", aliases
            return "uncertain", ""
    except Exception:
        # ONNX Runtime, tokenizer and decoder errors must not fail the video job.
        return "unavailable", ""
