import {
  AUTO_PARTICLES,
  AUTO_PATTERNS,
  AUTO_VOCAB_DICT,
  LESSON1_CHUNKS_DICT,
  LESSON1_LINE_CHUNKS,
  type ChunkExplain,
} from "./chunks-data";
import type { FilmLine } from "./lessons-data";

export interface ClickableChunk {
  key: string;
  html: string;
  plain: string;
  hot: boolean;
  explain: ChunkExplain;
}

interface LineUnit {
  html: string;
  plain: string;
  read: string;
}

interface AutoSegment {
  html: string;
  plain: string;
  read: string;
  vi: string;
}

const VOCAB_KEYS = Object.keys(AUTO_VOCAB_DICT).sort((a, b) => b.length - a.length);

function stripRubyToPlain(html: string): string {
  return html
    .replace(/<rt>.*?<\/rt>/g, "")
    .replace(/<[^>]+>/g, "");
}

function lineUnits(h: string): LineUnit[] {
  const units: LineUnit[] = [];
  const re = /<ruby>(.*?)<rt>(.*?)<\/rt><\/ruby>|([^<])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(h)) !== null) {
    if (m[3] !== undefined) {
      units.push({ html: m[3], plain: m[3], read: m[3] });
    } else {
      units.push({ html: m[0], plain: m[1], read: m[2] });
    }
  }
  return units;
}

function segmentLine(line: FilmLine): AutoSegment[] {
  const units = lineUnits(line.h);
  const offsets: number[] = [];
  let pos = 0;
  units.forEach((u) => {
    offsets.push(pos);
    pos += u.plain.length;
  });
  const plain = units.map((u) => u.plain).join("");

  const unitAt = (charIdx: number): number => {
    for (let i = 0; i < units.length; i++) {
      if (offsets[i] + units[i].plain.length > charIdx) return i;
    }
    return units.length;
  };

  let cuts: number[] = [];
  for (let i = 0; i < plain.length; i++) {
    const ch = plain[i];
    if ("、。？！…」".indexOf(ch) >= 0) cuts.push(i + 1);
    if (ch === "「" && i > 0) cuts.push(i);
  }
  if (!cuts.length || cuts[cuts.length - 1] !== plain.length) cuts.push(plain.length);
  cuts = cuts.filter((c, ci) => c > 0 && cuts.indexOf(c) === ci).sort((a, b) => a - b);

  const segs: [number, number][] = [];
  let start = 0;
  cuts.forEach((c) => {
    if (c > start) segs.push([start, c]);
    start = c;
  });

  const merged: [number, number][] = [];
  segs.forEach((sg) => {
    if (merged.length && sg[1] - sg[0] < 4) {
      merged[merged.length - 1][1] = sg[1];
    } else {
      merged.push([sg[0], sg[1]]);
    }
  });
  if (merged.length > 1 && merged[0][1] - merged[0][0] < 4) {
    merged[1][0] = merged[0][0];
    merged.shift();
  }

  const connectors = [
    "ながら",
    "けれど",
    "けど",
    "から",
    "たら",
    "ので",
    "前に",
    "後で",
    "とき",
    "て",
    "で",
    "は",
    "が",
    "を",
    "に",
    "へ",
    "と",
    "も",
  ];
  const out: [number, number][] = [];
  merged.forEach((sg) => {
    let a = sg[0];
    const b = sg[1];
    while (b - a > 13) {
      const mid = a + Math.floor((b - a) / 2);
      let best = -1;
      let bestD = 1e9;
      connectors.forEach((cn) => {
        let from = a + 4;
        while (true) {
          const at = plain.indexOf(cn, from);
          if (at < 0 || at + cn.length > b - 4) break;
          const cut = at + cn.length;
          const d = Math.abs(cut - mid);
          if (d < bestD) {
            bestD = d;
            best = cut;
          }
          from = at + 1;
        }
      });
      if (best < 0) break;
      out.push([a, best]);
      a = best;
    }
    out.push([a, b]);
  });

  let viSegs = line.vi.split(/(?<=[.!?])\s+/).filter((x) => x.trim());
  if (viSegs.length !== out.length) {
    const viFine = line.vi.split(/(?<=[.!?])\s+|(?<=,)\s+/).filter((x) => x.trim());
    if (viFine.length >= out.length) viSegs = viFine;
  }
  if (viSegs.length > out.length) {
    const grouped: string[] = [];
    const per = viSegs.length / out.length;
    for (let gi = 0; gi < out.length; gi++) {
      grouped.push(viSegs.slice(Math.floor(gi * per), Math.floor((gi + 1) * per)).join(" "));
    }
    viSegs = grouped;
  }

  return out.map((sg, si) => {
    const us = units.slice(unitAt(sg[0]), unitAt(sg[1] - 1) + 1);
    return {
      html: us.map((u) => u.html).join(""),
      plain: us.map((u) => u.plain).join(""),
      read: us.map((u) => u.read).join(""),
      vi: viSegs[Math.min(viSegs.length - 1, Math.floor((si / out.length) * viSegs.length))] ?? line.vi,
    };
  });
}

function findPattern(text: string) {
  for (let i = 0; i < AUTO_PATTERNS.length; i++) {
    if (new RegExp(AUTO_PATTERNS[i][0]).test(text)) return AUTO_PATTERNS[i];
  }
  return null;
}

function findVocab(text: string): [string, string][] {
  const found: [string, string][] = [];
  for (let i = 0; i < VOCAB_KEYS.length && found.length < 3; i++) {
    const k = VOCAB_KEYS[i];
    if (
      k.length >= 2 &&
      text.indexOf(k) >= 0 &&
      !found.some((f) => f[0].indexOf(k) >= 0 || k.indexOf(f[0]) >= 0)
    ) {
      found.push([k, AUTO_VOCAB_DICT[k]]);
    }
  }
  return found;
}

function explainFor(seg: AutoSegment, line: FilmLine): ChunkExplain {
  const pat = findPattern(seg.plain);
  const voc = findVocab(seg.plain);
  let part = null;
  if (!pat) {
    for (let i = 0; i < AUTO_PARTICLES.length; i++) {
      if (seg.plain.indexOf(AUTO_PARTICLES[i][0]) >= 0) {
        part = AUTO_PARTICLES[i];
        break;
      }
    }
  }
  const src = pat || part;
  let gram = src ? `${src[1]}: ${src[2]}` : "Cụm cố định trong hội thoại hằng ngày.";
  if (voc.length) {
    gram += ` Từ khóa: ${voc.map((v) => `${v[0]} = ${v[1]}`).join("; ")}.`;
  }
  return {
    d: seg.html,
    r: seg.read,
    v: seg.vi,
    g: gram,
    t: src
      ? src[3]
      : voc.length
        ? `Nhớ theo cụm: ${voc[0][0]} = ${voc[0][1]}, đọc cả cụm liền mạch.`
        : "Đọc cả cụm liền mạch, đừng dịch từng chữ.",
    u: src ? src[4] : "Dùng nguyên cụm khi nói chuyện hằng ngày.",
    e: src ? src[5] : `${line.jp} — ${line.vi}`,
  };
}

export function getLineChunks(lessonNo: number, lineIdx: number, line: FilmLine): ClickableChunk[] {
  if (lessonNo === 1 && LESSON1_LINE_CHUNKS[lineIdx]) {
    const out: ClickableChunk[] = [];
    for (const item of LESSON1_LINE_CHUNKS[lineIdx]) {
      const id = Array.isArray(item) ? item[0] : item;
      const c = LESSON1_CHUNKS_DICT[id];
      if (!c) continue;
      const html = Array.isArray(item) ? item[1] : c.d;
      out.push({
        key: `${id}@${lineIdx}`,
        html,
        plain: stripRubyToPlain(html),
        hot: Boolean(c.hot),
        explain: c,
      });
    }
    return out;
  }

  const segs = segmentLine(line);
  let hotIdx = -1;
  for (let i = 0; i < segs.length; i++) {
    if (findPattern(segs[i].plain)) {
      hotIdx = i;
      break;
    }
  }
  if (hotIdx < 0) {
    let bestLen = -1;
    segs.forEach((s, si) => {
      if (s.plain.length > bestLen) {
        bestLen = s.plain.length;
        hotIdx = si;
      }
    });
  }

  return segs.map((seg, si) => ({
    key: `auto${lessonNo}-${lineIdx}-${si}`,
    html: seg.html,
    plain: seg.plain,
    hot: si === hotIdx,
    explain: explainFor(seg, line),
  }));
}
