// Tách chuỗi có furigana dạng "学校《がっこう》" thành các đoạn { base, reading }.
// Cụm 《...》 áp dụng cho dãy kanji ngay trước nó.

export interface FuriSeg {
  base: string;
  reading?: string;
}

const KANJI = /[一-龯々]/;

export function parseFuri(input: string): FuriSeg[] {
  const segs: FuriSeg[] = [];
  let buf = "";
  let i = 0;
  const flushPlain = () => {
    if (buf) {
      segs.push({ base: buf });
      buf = "";
    }
  };
  while (i < input.length) {
    const ch = input[i]!;
    if (ch === "《") {
      const end = input.indexOf("》", i);
      if (end === -1) {
        buf += ch;
        i += 1;
        continue;
      }
      const reading = input.slice(i + 1, end);
      // Tách dãy kanji ở cuối buf làm base cho reading này.
      let j = buf.length;
      while (j > 0 && KANJI.test(buf[j - 1]!)) j -= 1;
      const plain = buf.slice(0, j);
      const base = buf.slice(j);
      if (plain) segs.push({ base: plain });
      if (base) segs.push({ base, reading });
      else if (reading) segs.push({ base: reading });
      buf = "";
      i = end + 1;
    } else {
      buf += ch;
      i += 1;
    }
  }
  flushPlain();
  return segs;
}

export function plainText(input: string): string {
  return parseFuri(input)
    .map((s) => s.base)
    .join("");
}

export function readingText(input: string): string {
  return parseFuri(input)
    .map((s) => s.reading ?? s.base)
    .join("");
}
