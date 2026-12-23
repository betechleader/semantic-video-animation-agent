"""Short Chinese display copy derived from the spoken clause, never from a proposed visual."""
import re


def short_title(speech: str) -> str | None:
    """Prefer a complete topic or action. Silence is safer than cutting a sentence mid-word."""
    text = re.sub(r"\s+", "", speech).strip("，。！？、,.!?")
    text = re.sub(r"^对于.{1,24}?来说", "", text)
    text = re.sub(r"^(?:(?:然后|就比如说|比如说|所以|因为|接下来|其实|那么|首先|最后)[，,]?)+", "", text)
    text = re.sub(r"^第[一二三四五六七八九十\d]+(?:个|点|步|种)(?:方法)?(?:就是|是)?", "", text)
    if not text:
        return None
    if re.match(r"^(不要|不能|不必|避免|拒绝|禁止|千万别|别|没有|未能|并非)", text):
        return text if 2 <= len(text) <= 10 else None
    if "而不是" in text and not text.startswith("而不是"):
        text = text.split("而不是", 1)[0]
    # Keep polarity and hypothetical language. Never turn a condition into an instruction.
    if "当时" in text and re.search(r"没(?:有|怎么)?做", text):
        return "假设当初没做"
    if re.search(r"如果你?这?么?做了会怎么样|怎么做了会怎么样", text):
        return "思考行动的结果"
    if text.startswith(("如果", "假如", "但是", "以及", "而不是", "在最终")):
        return None
    if "有什么影响" in text and "对" in text:
        return "思考影响"
    if not re.search(r"不|未能|没|别|禁止|避免|是否|可能|千万", text):
        # Extract the topic or verb-object pair without inventing facts about it.
        topic = re.fullmatch(r"(?:今天|接下来)?(?:我们|我)?(?:要|想|来)?(?:跟大家|给大家|和大家|向大家)?"
                             r"(?:聊聊|讲讲|介绍|分享|讨论|解释)(?:一下)?(?:关于)?(.{2,8}?)(?:这个话题|的问题)?", text)
        if topic and not topic[1].endswith(("的", "是", "了", "一下", "然后")):
            return topic[1]
        focus = re.fullmatch(r"(?:我们|大家)?(?:最重要的|关键|核心|重点)(?:在于|就是|是)(.{2,8})", text)
        if focus and not focus[1].endswith(("的", "是", "了")):
            return focus[1]
        purpose = re.fullmatch(r"(?:我们|我|你|大家)?(?:需要|应该|可以|一定要|首先要)(?:先|去|认真|尽快)?"
                               r"(准备|分析|确定|制定|整理|收集|检查|降低|提高|解决|选择|优化|保护|保持|调整)(.{2,6})", text)
        if purpose and not purpose[2].endswith(("的", "是", "了")):
            return purpose[1] + purpose[2]
        if "习惯" in text and "养成" in text:
            return "习惯养成"
        if re.search(r"接触(?:各种各样的|多种|不同)文化", text):
            return "接触多元文化"
        if "设想未来" in text:
            return "着眼未来"
        if "记录" in text and "过程" in text:
            return "记录" + ("实践" if "实践" in text else "") + "过程"
        if "持续" in text and "记录" in text:
            return "持续记录"
        if "书" in text and "论文" in text:
            return "书籍与论文"
        if re.search(r"(?:立刻|马上|立即).*提问题", text):
            return "现在就提问"
        if "分享" in text and "解决" in text:
            return "分享解决方法"
        if "改写" in text and "灰姑娘" in text:
            return "改写《灰姑娘》故事"
        if "实践" in text and "动身" in text:
            return "付诸实践"
        if "解决" in text and "问题" in text:
            if "一个一个" in text or "逐个" in text:
                return "逐个解决问题"
            if "怎么" in text or "如何" in text:
                return "如何解决问题"
        if "问题" in text and "怎么做" in text:
            return "处理方法"
        project = re.search(r"(?:决定|准备|打算)要?做一个(?:大的?)?([\u4e00-\u9fff]{2,6})$", text)
        if project and project[1].endswith(("项目", "计划", "研究", "实验", "活动")):
            return "计划开展" + project[1]
    text = re.sub(r"^(?:今天开始|我最近|我们|他们|我|你|大家|就会|就|决定要|准备要|将|会|动身去|去|把|再)+", "", text)
    action = re.fullmatch(r"对(?:这些|这个|该)?(.{2,5})进行(.{2,4})", text)
    if action:
        return action[2] + action[1]
    text = re.sub(r"^(收集|搜集|整理|分析|学习|介绍|分享|记录)(?:各种各样的|各种的?|大家的|这些|这个)", r"\1", text)
    text = re.sub(r"^(收集|搜集)困惑问题$", r"\1问题", text)
    text = re.sub(r"^(?:进行|开始进行)(.{2,6})$", r"\1", text)
    if re.search(r"(?:向大家|给大家|跟大家)(?:去)?(?:介绍|分享|解释|说)(?:一下)?$", text):
        return None
    if text.startswith(("在", "是", "对", "有这个", "如果", "或", "把", "让", "都会", "也有")):
        return None
    if text.endswith(("的", "了", "是", "把", "如果", "因为", "然后", "之后", "之前", "这个", "不是", "自己", "以及", "时候")):
        return None
    if 2 <= len(text) <= 10 and not re.search(r"[，。！？，,]|怎么做的|什么的", text):
        return text
    return None
