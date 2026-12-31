"""
Normalize reading text and regenerate all 640 dialogue MP3 files cleanly
with 1 fixed Edge-TTS voice per character across all 16 lessons.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
LESSONS_DATA_PATH = ROOT / "src" / "dialogue-film" / "lessons-data.ts"
AUDIO_DIR = ROOT / "public" / "assets" / "dialogue-audio"
LOG_PATH = Path(
    r"C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/scratch/reading_normalization_log.json"
)

# Fixed 1-to-1 character -> neural voice mapping across all 16 lessons
VOICE_MAP: dict[str, dict[str, str]] = {
    "y": {"voice": "ja-JP-NanamiNeural", "slug": "yui", "label": "Yui"},
    "r": {"voice": "ja-JP-KeitaNeural", "slug": "ren", "label": "Ren"},
}

TTS_RATE = "-4%"
TTS_PITCH = "+0Hz"
TTS_VOLUME = "+0%"

RUBY_RE = re.compile(r"<ruby>(.*?)<rt>(.*?)</rt></ruby>")
KANJI_NUM_RE = re.compile(r"[一二三四五六七八九十百千万何]")
UNIT_OR_AMBIG_RE = re.compile(
    r"[時分日月年円階番枚本冊匹杯泊名度週間中上下前後方行来出着入降開空分別熱遅箸傘飯金品日大人]"
)

# Exact ruby overrides for context-broken annotations in source `line.h`
# Applied cleanly before selective ruby substitution.
PHRASE_FIXES: list[tuple[str, str]] = [
    # L04#10: 一=いち + か + 月分=がつぶん -> いっかげつぶん
    (r"<ruby>一<rt>いち</rt></ruby>か<ruby>月分<rt>がつぶん</rt></ruby>", "いっかげつぶん"),
    # L05#01: 晩ご + 飯=めし -> ばんごはん
    (r"<ruby>晩<rt>ばん</rt></ruby>ご<ruby>飯<rt>めし</rt></ruby>", "ばんごはん"),
    # L06#02: セール + 中=なか -> セールちゅう
    (r"セール<ruby>中<rt>なか</rt></ruby>", "セールちゅう"),
    # L07#22: 口を開く(ひら)けて -> くちをあけて
    (r"<ruby>口<rt>くち</rt></ruby>を<ruby>開<rt>ひら</rt></ruby>けて", "くちをあけて"),
    # L08#19: 二=ふた + キロ -> にキロ
    (r"<ruby>二<rt>ふた</rt></ruby>キロ", "にキロ"),
    # L08#31: 何=なに + の -> なんの
    (r"<ruby>何<rt>なに</rt></ruby>の", "なんの"),
    # L09#14: 品=ひん + 出=だ + し -> しなだし
    (r"<ruby>品<rt>ひん</rt></ruby><ruby>出<rt>だ</rt></ruby>し", "しなだし"),
    # L11#16: missing ruby on 温泉
    (r"温泉も", "おんせんも"),
    # L12#01: 八十％ -> はちじゅっパーセント
    (r"<ruby>八十<rt>はちじゅっ</rt></ruby>％", "はちじゅっパーセント"),
    # L13#02 & L13#03: 十一=じゅういち + 時=とき -> じゅういちじ
    (r"<ruby>十一<rt>じゅういち</rt></ruby><ruby>時<rt>とき</rt></ruby>", "じゅういちじ"),
    # L13#11: 分別=ふんべつ -> ぶんべつ
    (r"<ruby>分別<rt>ふんべつ</rt></ruby>", "ぶんべつ"),
    # L14#15: 一=ひと + キロ -> いちキロ
    (r"<ruby>一<rt>ひと</rt></ruby>キロ", "いちキロ"),
    # L15#22: お金=きん -> おかね
    (r"お<ruby>金<rt>きん</rt></ruby>", "おかね"),
    # L16#03: 遅=おく + く -> おそく
    (r"<ruby>遅<rt>おく</rt></ruby>く", "おそく"),
    # L14#38,39 / L15#14,15 / L16#36: 日本=にっぽん -> にほん
    (r"<ruby>日本<rt>にっぽん</rt></ruby>", "にほん"),
    # Abbreviations & full-width Latin
    (r"ATM", "エーティーエム"),
    (r"ICカード", "アイシーカード"),
    (r"N4", "エヌよん"),
    (r"Ｍ", "エム"),
    (r"Ｓ", "エス"),
    (r"\bS(?=なら)", "エス"),
]

# Explicit compound/kanji tokens to always spell in kana for unambiguous TTS reading
FORCE_KANA_TOKENS: set[str] = {
    "今日",
    "明日",
    "昨日",
    "今夜",
    "今週",
    "来週",
    "来月",
    "毎日",
    "毎月",
    "毎朝",
    "今年",
    "午前中",
    "午後",
    "大人",
    "一人",
    "二人",
    "上手",
    "下駄箱",
    "上履き",
    "上履",
    "割り箸",
    "割",
    "箸",
    "傘",
    "折りたたみ傘",
    "日替",
    "日替わり",
    "生年月日",
    "確認漏",
    "確認漏れ",
    "問診票",
    "処方箋",
    "紅葉",
    "書留",
    "宛名",
    "葉書",
    "不在票",
    "露天風呂",
    "給湯器",
    "敷金",
    "家賃",
    "大家",
    "門限",
    "消火器",
    "非常口",
    "防犯",
    "防災",
    "土足厳禁",
    "土足禁止",
    "飲食禁止",
    "立入禁止",
    "暗証番号",
    "本人確認",
    "口座番号",
    "振込",
    "振込先",
    "再発行",
    "再配達",
    "住民票",
    "内容物",
    "在留",
    "乗り換",
    "乗り換え",
    "終電",
    "時刻表",
    "改札口",
    "三番線",
    "何番線",
    "何名様",
    "何日",
    "何時",
    "何",
    "温泉",
    "着物",
    "髪型",
    "特技",
    "特徴",
    "体調管理",
    "予定変更",
    "優先順位",
    "日本語",
    "日本",
    "ご飯",
    "晩ご飯",
    "昼",
    "晩",
    "朝",
    "夕方",
    "醤油",
    "塩",
    "刺身",
    "天",
    "卵",
    "咳",
    "喉",
    "腹",
    "頭",
    "足",
    "目",
    "背",
    "髪",
    "笑顔",
    "顔色",
    "匂",
    "味",
    "分別",
    "品",
    "物",
    "方",
    "様",
    "風邪",
    "風",
    "雲",
    "雪",
    "雨",
    "空",
    "山",
    "川",
    "海",
    "花",
    "花火",
    "桜",
    "季節",
    "梅雨",
    "気温",
    "降水確率",
    "熱中症",
    "天気予報",
    "試着",
    "試着室",
    "半額",
    "税込",
    "領収書",
    "明細",
    "残高",
    "手数料",
    "通帳",
    "印鑑",
    "署名",
    "罰金",
    "駐輪場",
    "騒音",
    "衛生",
    "接客",
    "名札",
    "制服",
    "時給",
    "交通費",
    "休憩",
    "休養",
    "看護師",
    "医者",
    "診察",
    "券",
    "待ち時間",
    "副作用",
    "薬局",
    "血圧",
    "検査",
    "荷造",
    "封筒",
    "切手",
    "切符",
    "往復",
    "旅館",
    "城",
    "神社",
    "寺",
    "博物館",
    "土産",
    "夕食",
    "朝食",
    "食堂",
    "校庭",
    "校門",
    "廊下",
    "階段",
    "教室",
    "保健室",
    "職員室",
    "掲示板",
    "放課後",
    "部活",
    "運動場",
    "皿",
    "棚",
    "居間",
    "玄関",
    "台所",
    "庭",
    "窓",
    "机",
    "風呂",
    "水道",
    "湯",
    "氷",
    "別々",
    "時々",
    "遅刻",
    "真面目",
    "嫌い",
    "好き",
    "苦手",
    "得意",
    "親切",
    "大変",
    "大切",
    "大丈夫",
    "大事",
    "丈夫",
    "新鮮",
    "安全",
    "危険",
    "簡単",
    "複雑",
    "有名",
    "人気",
    "不安",
    "必要",
    "無理",
    "反対",
    "賛成",
    "将来",
    "就職",
    "進学",
    "資格",
    "努力",
    "成功",
    "失敗",
    "提案",
    "計画",
    "目標",
    "意見",
    "選択",
    "延長",
    "延期",
    "取消",
    "締め切り",
    "復習",
    "相談",
    "練習",
    "説明",
    "確認",
    "連絡",
    "連絡先",
    "申請",
    "挨拶",
    "紹介",
    "案内",
    "準備",
    "予約",
    "予定",
    "契約",
    "引っ越",
    "到着",
    "運転手",
    "窓口",
    "交差点",
    "角",
    "橋",
    "道",
    "隣",
    "席",
    "座席",
    "売り場",
    "在庫",
    "保証",
    "保証書",
    "交換",
    "返品",
    "店員",
    "店長",
    "客",
    "友達",
    "家族",
    "先輩",
    "寮長",
    "先生",
    "私",
    "僕",
    "自分",
    "誰",
    "人",
    "他",
    "英語",
    "電話",
    "電話番号",
    "自転車",
    "地下鉄",
    "電車",
    "新幹線",
    "写真",
    "写真撮影",
    "絵",
    "音楽",
    "祭",
    "町",
    "市役所",
    "郵便",
    "郵便局",
    "郵便番号",
    "銀行",
    "銀行口座",
    "会社",
    "管理会社",
    "現金",
    "自動",
    "自由",
    "自由時間",
    "両方",
    "全部",
    "経験",
    "給料",
    "給料日",
    "履歴書",
    "財布",
    "鞄",
    "靴",
    "服",
    "帽子",
    "手袋",
    "色",
    "形",
    "値段",
    "料金",
    "割り勘",
    "勘",
    "会計",
    "注文",
    "料理",
    "定食",
    "飲み物",
    "菓子",
    "茶",
    "水",
    "肉",
    "魚",
    "野菜",
    "米",
    "弁当",
    "おにぎり",
    "薬",
    "電気",
    "電子",
    "電池",
    "機",
    "冷蔵庫",
    "洗濯",
    "洗濯機",
    "修理",
    "換気",
    "片付",
    "掃除",
    "利用",
    "記載",
    "規則",
    "説明",
    "理由",
    "感",
    "気持ち",
    "印象",
    "記憶",
    "記録",
    "違い",
    "間違い",
    "情報",
    "生活",
    "夢",
    "健康",
    "体",
    "地震",
    "火事",
    "注意",
    "心配",
    "安心",
    "本当",
    "最高",
    "最初",
    "最後",
    "最近",
}


def should_convert_ruby(kanji: str) -> bool:
    if kanji in FORCE_KANA_TOKENS:
        return True
    if len(kanji) == 1:
        # Always convert single kanji (almost all verb/adj stems & counters/nouns with multiple readings)
        return True
    if KANJI_NUM_RE.search(kanji) or UNIT_OR_AMBIG_RE.search(kanji):
        return True
    return False


def build_reading_text(jp: str, h: str) -> tuple[str, list[dict[str, str]]]:
    """
    Build normalized TTS reading text from `h` (context ruby) + fix overrides.
    Returns (reading_text, list_of_fixes_applied).
    """
    fixed_h = h
    fixes_applied: list[dict[str, str]] = []

    for pat, repl in PHRASE_FIXES:
        if re.search(pat, fixed_h):
            plain_pat = RUBY_RE.sub(lambda m: m.group(1), pat)
            plain_pat = re.sub(r"\\b|\(\?=.*?\)", "", plain_pat)
            fixes_applied.append({"from": plain_pat, "to": repl})
            fixed_h = re.sub(pat, repl, fixed_h)

    def repl_ruby(m: re.Match[str]) -> str:
        k, r = m.group(1), m.group(2)
        if should_convert_ruby(k):
            return r
        return k

    text = RUBY_RE.sub(repl_ruby, fixed_h)
    # Strip any stray HTML tags if present
    text = re.sub(r"<[^>]+>", "", text)

    # Punctuation normalization for crisp TTS phrasing without awkward artifacts
    # "…。" -> "。" ; mid-sentence "…" -> "、" ; trailing "…" -> "。"
    text = text.replace("…。", "。")
    text = re.sub(r"…([！？!?])", r"\1", text)
    text = re.sub(r"…$", "。", text)
    text = text.replace("…", "、")

    # Small clean pause before quoted speech helps voice distinguish narrator/quote cleanly
    text = text.replace("「", "「").replace("」", "」")
    return text, fixes_applied


def mp3_duration_seconds(mp3_bytes: bytes) -> float:
    """
    Pure-Python MPEG Audio frame parser to compute exact MP3 duration in seconds.
    """
    idx = 0
    n = len(mp3_bytes)
    if n >= 10 and mp3_bytes[:3] == b"ID3":
        tag_size = (
            ((mp3_bytes[6] & 0x7F) << 21)
            | ((mp3_bytes[7] & 0x7F) << 14)
            | ((mp3_bytes[8] & 0x7F) << 7)
            | (mp3_bytes[9] & 0x7F)
        )
        idx = 10 + tag_size

    bitrates_v1_l3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
    bitrates_v2_l3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
    sr_v1 = [44100, 48000, 32000, 0]
    sr_v2 = [22050, 24000, 16000, 0]
    sr_v25 = [11025, 12000, 8000, 0]

    total_samples = 0
    sample_rate_ref = 0

    while idx + 4 <= n:
        if mp3_bytes[idx] != 0xFF or (mp3_bytes[idx + 1] & 0xE0) != 0xE0:
            idx += 1
            continue
        b1, b2, b3 = mp3_bytes[idx + 1], mp3_bytes[idx + 2], mp3_bytes[idx + 3]
        ver = (b1 >> 3) & 0x03
        layer = (b1 >> 1) & 0x03
        br_idx = (b2 >> 4) & 0x0F
        sr_idx = (b2 >> 2) & 0x03
        pad = (b2 >> 1) & 0x01

        if ver == 1 or layer != 1 or br_idx in (0, 15) or sr_idx == 3:
            idx += 1
            continue

        if ver == 3:  # MPEG 1 Layer III
            sr = sr_v1[sr_idx]
            br = bitrates_v1_l3[br_idx] * 1000
            samples_per_frame = 1152
            frame_len = (144 * br) // sr + pad
        else:  # MPEG 2 / 2.5 Layer III
            sr = sr_v2[sr_idx] if ver == 2 else sr_v25[sr_idx]
            br = bitrates_v2_l3[br_idx] * 1000
            samples_per_frame = 576
            frame_len = (72 * br) // sr + pad

        if sr == 0 or frame_len <= 0 or idx + frame_len > n:
            break

        sample_rate_ref = sr
        total_samples += samples_per_frame
        idx += frame_len

    if sample_rate_ref == 0:
        return 0.0
    return round(total_samples / sample_rate_ref, 2)


def parse_lessons_data_ts() -> tuple[str, list[dict]]:
    raw = LESSONS_DATA_PATH.read_text(encoding="utf-8")
    marker = "export const FILM_LESSONS: FilmLessonData[] = "
    pos = raw.find(marker)
    if pos < 0:
        raise RuntimeError("Could not locate FILM_LESSONS marker in lessons-data.ts")
    header = raw[: pos + len(marker)]
    json_part = raw[pos + len(marker) :].strip()
    if json_part.endswith(";"):
        json_part = json_part[:-1]
    lessons = json.loads(json_part)
    return header, lessons


def line_target_filename(lesson_no: int, scene_idx_0: int, cau_in_scene_1: int, speaker: str) -> str:
    slug = VOICE_MAP[speaker]["slug"]
    return f"bai{lesson_no:02d}-canh{scene_idx_0 + 1}-cau{cau_in_scene_1:02d}-{slug}.mp3"


async def synth_one(
    sem: asyncio.Semaphore,
    text: str,
    voice: str,
    out_path: Path,
    skip_existing: bool = False,
) -> tuple[int, float]:
    if skip_existing and out_path.exists() and out_path.stat().st_size > 3000:
        data = out_path.read_bytes()
        dur = mp3_duration_seconds(data)
        if dur > 0.2:
            return len(data), dur

    last_err: Exception | None = None
    for attempt in range(4):
        try:
            async with sem:
                comm = edge_tts.Communicate(
                    text,
                    voice,
                    rate=TTS_RATE,
                    pitch=TTS_PITCH,
                    volume=TTS_VOLUME,
                )
                chunks: list[bytes] = []
                async for msg in comm.stream():
                    if msg["type"] == "audio":
                        chunks.append(msg["data"])
                audio_bytes = b"".join(chunks)
                if len(audio_bytes) < 2500:
                    raise RuntimeError(f"Generated MP3 too small ({len(audio_bytes)} bytes)")
                dur = mp3_duration_seconds(audio_bytes)
                if dur <= 0.15:
                    raise RuntimeError(f"Invalid MP3 duration ({dur}s)")
                out_path.parent.mkdir(parents=True, exist_ok=True)
                out_path.write_bytes(audio_bytes)
                return len(audio_bytes), dur
        except Exception as exc:
            last_err = exc
            await asyncio.sleep(0.8 * (attempt + 1))

    raise RuntimeError(f"Failed TTS for {out_path.name}: {last_err}")


async def main_async(dry_run: bool, skip_existing: bool) -> None:
    header, lessons = parse_lessons_data_ts()
    tasks = []
    norm_log: list[dict] = []

    for lesson in lessons:
        lno = int(lesson["no"])
        scene_counts: dict[int, int] = {}
        for idx, line in enumerate(lesson["lines"]):
            s0 = int(line["s"])
            scene_counts[s0] = scene_counts.get(s0, 0) + 1
            cau1 = scene_counts[s0]
            w = line["w"]
            fname = line_target_filename(lno, s0, cau1, w)
            rel_audio = f"assets/dialogue-audio/{fname}"
            reading_text, fixes = build_reading_text(line["jp"], line["h"])

            entry = {
                "lesson": lno,
                "scene": s0 + 1,
                "cau_in_scene": cau1,
                "line_no": idx + 1,
                "speaker": w,
                "voice": VOICE_MAP[w]["voice"],
                "file": rel_audio,
                "jp": line["jp"],
                "reading_text": reading_text,
                "fixes": fixes,
            }
            norm_log.append(entry)
            tasks.append((lesson, idx, line, AUDIO_DIR / fname, rel_audio, reading_text, VOICE_MAP[w]["voice"]))

    LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    LOG_PATH.write_text(json.dumps(norm_log, ensure_ascii=False, indent=2), encoding="utf-8")

    fixed_entries = [e for e in norm_log if e["fixes"]]
    print(f"Total lines: {len(norm_log)} | Lines with explicit error-fix overrides: {len(fixed_entries)}")
    for e in fixed_entries:
        print(f"  L{e['lesson']:02d} C{e['scene']}#{e['cau_in_scene']:02d} ({e['speaker']}): {e['fixes']} -> {e['reading_text']}")

    # Check if any kanji remain in reading_text vs converted
    rem_kanji_re = re.compile(r"[\u4e00-\u9faf\u3005]")
    rem_samples = set()
    for e in norm_log:
        for ch in rem_kanji_re.findall(e["reading_text"]):
            rem_samples.add(ch)
    print(f"Remaining unambiguous kanji chars left in reading_text: {len(rem_samples)}")

    if dry_run:
        print("Dry-run complete. No MP3s or lessons-data.ts modified.")
        return

    sem = asyncio.Semaphore(8)
    coros = [
        synth_one(sem, reading_text, voice, out_path, skip_existing=skip_existing)
        for (_, _, _, out_path, _, reading_text, voice) in tasks
    ]

    print(f"Generating {len(coros)} MP3 files using edge-tts...")
    results = await asyncio.gather(*coros)

    for (lesson, idx, line, out_path, rel_audio, _, _), (size_b, dur) in zip(tasks, results):
        line["audio"] = rel_audio
        line["dur"] = dur

    new_ts = f"{header}{json.dumps(lessons, ensure_ascii=False, indent=2)};\n"
    LESSONS_DATA_PATH.write_text(new_ts, encoding="utf-8")
    print(f"Updated {LESSONS_DATA_PATH} and wrote {len(results)} MP3s!")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--skip-existing", action="store_true")
    args = parser.parse_args()
    asyncio.run(main_async(dry_run=args.dry_run, skip_existing=args.skip_existing))


if __name__ == "__main__":
    main()
