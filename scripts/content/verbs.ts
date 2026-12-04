// Parses content/generated/verbs.md (detailed verb notes) and inserts them into the theory
// vocabulary tables: under each verb row, an expandable row with particles, usage and 3 examples.
import type { VerbDetail } from '../../src/types'
import { toBase, toReading } from '../../src/lib/furigana'
import { renderInline, splitHeadings } from './markdown'

const list = (v: string | undefined) => (v ?? '').split(/\s*;\s*/).filter(Boolean)
const attr = (body: string, name: string) => new RegExp(`^@${name}:\s*(.+)$`, 'm').exec(body)?.[1]?.trim()

const clean = (s: string) => s.replace(/\s+/g, '').replace(/^\*?\([^)]*\)\*?/, '').replace(/[［(（\[].*$/, '')
/** Plain lookup key: kanji form without readings, spaces or trailing notes like ［返す］(I). */
export const verbKey = (jp: string) => clean(toBase(jp))

/**
 * Lookup by written form + reading, so 降（お）ります (get off) and 降（ふ）ります (rain falls) stay apart.
 * Falls back to the written form alone when only one verb has it (cells written without readings).
 */
export class VerbBook {
  private full = new Map<string, VerbDetail>()
  private base = new Map<string, Set<VerbDetail>>()
  private reading = new Map<string, Set<VerbDetail>>()

  add(base: string, reading: string, d: VerbDetail) {
    if (!base) return
    this.full.set(`${base}|${reading}`, d)
    this.base.set(base, (this.base.get(base) ?? new Set()).add(d))
    if (reading) {
      this.full.set(`${reading}|${reading}`, d)
      this.reading.set(reading, (this.reading.get(reading) ?? new Set()).add(d))
    }
  }

  get(base: string, reading: string): VerbDetail | undefined {
    const hit = this.full.get(`${base}|${reading}`)
    if (hit) return hit
    const cands = this.base.get(base)
    if (cands && cands.size === 1) return [...cands][0]
    const rCands = this.reading.get(reading) || this.reading.get(base)
    if (rCands && rCands.size === 1) return [...rCands][0]
    return undefined
  }

  get size() {
    return new Set(this.full.values()).size
  }

  values() {
    return new Set(this.full.values()).values()
  }
}

function parseStory(body: string): { jp: string; vn: string } | undefined {
  const m = /^@story:\s*([\s\S]*?)(?=(?:^@[a-z]+:|^-\s|\r?\n\r?\n|$))/im.exec(body)
  if (!m) return undefined
  const content = m[1]!.trim()
  if (content.includes('||')) {
    const [jp = '', vn = ''] = content.split(/\s*\|\|\s*/)
    if (jp && vn) {
      return {
        jp: jp.trim().replace(/\s*\r?\n\s*/g, ' '),
        vn: vn.trim().replace(/\s*\r?\n\s*/g, ' '),
      }
    }
  }
  return undefined
}

export function parseVerbList(md: string): { detail: VerbDetail; forms: string[] }[] {
  const result: { detail: VerbDetail; forms: string[] }[] = []
  for (const sec of splitHeadings(md, 2).blocks) {
    const [dict = '', masu = ''] = sec.title.split(/\s*·\s*/)
    if (!attr(sec.body, 'meaning')) continue
    const story = parseStory(sec.body)
    const d: VerbDetail = {
      dict,
      masu,
      type: attr(sec.body, 'type') ?? '',
      particles: list(attr(sec.body, 'particle')),
      meaning: attr(sec.body, 'meaning')!,
      patterns: list(attr(sec.body, 'pattern')),
      nuance: attr(sec.body, 'nuance'),
      compare: list(attr(sec.body, 'compare')),
      mistakes: list(attr(sec.body, 'mistake')),
      examples: sec.body
        .split(/\r?\n/)
        .filter((l) => /^-\s+/.test(l))
        .map((l) => {
          const [jp = '', vn = ''] = l.replace(/^-\s+/, '').split(/\s\|\|\s/)
          return { jp: jp.trim(), vn: vn.trim() }
        }),
      ...(story ? { story } : {}),
    }
    const forms = [dict, masu, ...(attr(sec.body, 'alias') ?? '').split(/\s*[;,、]\s*/)].filter(Boolean)
    // する-verbs are often listed as just the noun: 結婚（けっこん）（します）
    if (/する$/.test(clean(toBase(dict)))) {
      forms.push(dict.replace(/する\s*$/, ''))
      forms.push(masu.replace(/します\s*$/, ''))
    }
    result.push({ detail: d, forms })
  }
  return result
}

export function parseUnitVerbs(md: string): VerbDetail[] {
  return parseVerbList(md).map((x) => x.detail)
}

export function parseVerbs(md: string): VerbBook {
  const book = new VerbBook()
  for (const { detail: d, forms } of parseVerbList(md)) {
    for (const f of forms) {
      const b = clean(toBase(f))
      const r = clean(toReading(f))
      book.add(b, r, d)
      if (r && r !== b) {
        book.add(r, r, d)
      }
    }
  }
  return book
}


const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const hasJpChar = (s: string) => /[\u3040-\u30ff\u4e00-\u9fff々]/.test(s)
const plainHtmlText = (html: string) => html.replace(/<rt>[\s\S]*?<\/rt>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim()
const speakNotationFromHtml = (html: string) =>
  html
    .replace(/<ruby>([\s\S]*?)<rt>([\s\S]*?)<\/rt><\/ruby>/g, '$1（$2）')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .trim()

const PARTICLE_LIST = new Set(['を', 'に', 'で', 'が', 'へ', 'と', 'から', 'まで', 'より'])

function extractParticleChips(particles: string[]): string {
  const seen = new Set<string>()
  const chips: string[] = []
  for (const raw of particles) {
    const [head = ''] = raw.split(/\s*—\s*/)
    if (/^KHÔNG dùng/i.test(head)) continue
    for (const part of head.split(/[／/]/)) {
      const p = part.trim()
      if (p && PARTICLE_LIST.has(p) && !seen.has(p)) {
        seen.add(p)
        chips.push(`<span class="vp-chip" data-p="${esc(p)}">${esc(p)}</span>`)
      }
    }
  }
  return chips.join('')
}

/** Pull trailing Japanese `<code>...</code>` examples out of meaning cells so Nghĩa stays clean. */
function splitMeanAndTrailingCode(meanHtml: string): {
  meanHtml: string
  extraFormulaHtml: string
  extraExHtml: string
  extraExSpeak: string
} {
  const trimmed = meanHtml.trim()
  // Match trailing parenthetical that contains a <code>...</code> Japanese snippet
  const m = /^([\s\S]*?)\s*\(([^()]*<code>[\s\S]*?<\/code>[^()]*)\)\s*$/.exec(trimmed)
  if (!m) return { meanHtml: trimmed, extraFormulaHtml: '', extraExHtml: '', extraExSpeak: '' }

  const cleanMean = m[1]!.trim()
  const parenContent = m[2]!.trim()
  const codeMatch = /<code>([\s\S]*?)<\/code>/.exec(parenContent)
  if (!codeMatch) return { meanHtml: trimmed, extraFormulaHtml: '', extraExHtml: '', extraExSpeak: '' }

  const codeInner = codeMatch[1]!.trim()
  const codeText = plainHtmlText(codeInner)
  if (!hasJpChar(codeText)) return { meanHtml: trimmed, extraFormulaHtml: '', extraExHtml: '', extraExSpeak: '' }

  const afterCode = parenContent.slice(codeMatch.index + codeMatch[0].length).replace(/^[\s—–-]+/, '').trim()
  const beforeCode = parenContent.slice(0, codeMatch.index).replace(/[\s:：—–-]+$/, '').trim()
  const noteParts = [beforeCode, afterCode].filter(Boolean)

  return {
    meanHtml: cleanMean || trimmed,
    extraFormulaHtml: noteParts.length ? noteParts.join(' · ') : '',
    extraExHtml: codeInner,
    extraExSpeak: speakNotationFromHtml(codeInner),
  }
}

export function summaryStoriesHtml(verbs: VerbDetail[]): string {
  const withStory = verbs.filter((v) => v.story)
  if (!withStory.length) return ''
  return [
    `<div class="vd-summary-section">`,
    `<div class="vd-summary-header">`,
    `<span class="vd-summary-badge">Ôn tập & Ghi nhớ</span>`,
    `<h3 class="vd-summary-title">📖 Câu chuyện ngữ cảnh các động từ trong bài</h3>`,
    `<p class="vd-summary-desc">Đọc các đoạn văn ngắn kết hợp đầy đủ trợ từ（が, を, に, で, と, へ…）để ghi nhớ tự nhiên và làm quen với từng động từ trong ngữ cảnh thực tế. Bấm vào câu tiếng Nhật để nghe phát âm 🔊.</p>`,
    `</div>`,
    `<div class="vd-summary-grid">`,
    withStory
      .map(
        (d) => `
      <div class="vd-summary-card">
        <div class="vd-summary-card-head">
          <span class="vd-summary-card-verb">${renderInline(d.dict)} · ${renderInline(d.masu)}</span>
          <span class="vd-summary-card-type">${renderInline(d.type.split('·')[0]?.trim() || d.type)}</span>
        </div>
        <div class="vd-summary-card-meaning">${renderInline(d.meaning.split('.')[0] || d.meaning)}</div>
        ${
          d.particles.length
            ? `<div class="vd-summary-card-particles"><span class="vd-particle-tag">Trợ từ:</span> ${d.particles
                .map((p) => renderInline(p.split('—')[0]?.trim() || p))
                .join(' · ')}</div>`
            : ''
        }
        <div class="vd-summary-card-jp" data-speak="${esc(d.story!.jp)}">
          ${renderInline(d.story!.jp)} <span class="vd-audio-btn" title="Bấm để nghe đọc">🔊</span>
        </div>
        <div class="vd-summary-card-vn">${esc(d.story!.vn)}</div>
      </div>
    `,
      )
      .join(''),
    `</div>`,
    `</div>`,
  ].join('')
}

/** A cell may hold several verbs: 行きます・来ます, 集めます / 貯めます, 太ります ↔ 痩せます. Returns [written, reading] pairs. */
const cellKeys = (cell: string): [string, string][] => {
  const written = cell.replace(/<rt>[\s\S]*?<\/rt>/g, '').replace(/<[^>]+>/g, '')
  const reading = cell.replace(/<ruby>([\s\S]*?)<rt>([\s\S]*?)<\/rt><\/ruby>/g, '$2').replace(/<[^>]+>/g, '')
  const w = written.split(/[・／/↔、,]|─+▶/)
  const r = reading.split(/[・／/↔、,]|─+▶/)
  return w.map((x, i) => [clean(x), clean(r[i] ?? x)] as [string, string]).filter(([x]) => x)
}

interface VocabRowEntry {
  wordHtml: string
  meanHtml: string
  formulaHtml: string
  conjTags: string[]
  typeBadge?: string
}

function buildFourColRow(entry: VocabRowEntry, verbs: VerbBook, used: Set<VerbDetail>): string {
  const matchedVerbs: VerbDetail[] = []
  for (const [w, r] of cellKeys(entry.wordHtml)) {
    const d = verbs.get(w, r)
    if (d && !matchedVerbs.includes(d)) matchedVerbs.push(d)
  }
  matchedVerbs.forEach((d) => used.add(d))

  const primaryVerb = matchedVerbs[0]
  const splitMean = splitMeanAndTrailingCode(entry.meanHtml)

  // Column 1: Từ đó
  let col1Html = ''
  let speakWord = speakNotationFromHtml(entry.wordHtml)
  if (primaryVerb) {
    const dictRendered = renderInline(primaryVerb.dict)
    const masuRendered = renderInline(primaryVerb.masu)
    const hasDifferentMasu = primaryVerb.masu && toBase(primaryVerb.masu) !== toBase(primaryVerb.dict)
    const groupShort = entry.typeBadge || primaryVerb.type.split('·')[0]?.trim() || primaryVerb.type
    const buttons = matchedVerbs
      .map(
        (d) =>
          `<button type="button" class="vd-open-btn" data-verb-detail="${esc(d.dict)}">📖 ${matchedVerbs.length > 1 ? renderInline(d.dict) : 'Sắc thái &amp; Lỗi sai'}</button>`,
      )
      .join(' ')
    speakWord = primaryVerb.dict
    col1Html = [
      `<div class="vw-main" data-speak="${esc(speakWord)}">${dictRendered} <span class="vex-spk" aria-hidden="true">🔊</span></div>`,
      hasDifferentMasu ? `<div class="vw-sub" data-speak="${esc(primaryVerb.masu)}">${masuRendered}</div>` : '',
      `<div class="vw-meta">${groupShort ? `<span class="vw-tag">${esc(plainHtmlText(groupShort))}</span>` : ''}${buttons}</div>`,
    ].join('')
  } else {
    const cleanWordHtml = entry.wordHtml.replace(/（(します|あります|います)）/g, '<span class="nowrap">（$1）</span>')
    col1Html = [
      `<div class="vw-main" data-speak="${esc(speakWord)}">${cleanWordHtml} <span class="vex-spk" aria-hidden="true">🔊</span></div>`,
      entry.typeBadge ? `<div class="vw-meta"><span class="vw-tag">${esc(plainHtmlText(entry.typeBadge))}</span></div>` : '',
    ].join('')
  }

  // Column 2: Nghĩa
  const col2Html = splitMean.meanHtml || entry.meanHtml

  // Column 3: Công thức sử dụng
  const formulaParts: string[] = []
  if (primaryVerb) {
    const chips = extractParticleChips(primaryVerb.particles)
    const patternRaw = primaryVerb.patterns[0] || primaryVerb.particles[0] || ''
    const patternClean = patternRaw
      .replace(/^[^\s—]+\s*—\s*/, '')
      .replace(/\s*\(ít dùng\)\s*$/i, '')
      .trim()
    if (chips) formulaParts.push(`<div class="vf-chips">${chips}</div>`)
    if (patternClean) {
      formulaParts.push(`<div class="vf-pattern" data-speak="${esc(patternClean)}">${renderInline(patternClean)}</div>`)
    }
    if (entry.conjTags.length) {
      formulaParts.push(`<div class="vf-conjs">${entry.conjTags.map((t) => `<span class="vf-conj">${t}</span>`).join('')}</div>`)
    }
  } else {
    if (entry.conjTags.length) {
      formulaParts.push(`<div class="vf-conjs">${entry.conjTags.map((t) => `<span class="vf-conj">${t}</span>`).join('')}</div>`)
    }
    const rawNote = [entry.formulaHtml, splitMean.extraFormulaHtml]
      .filter((x) => x && !/^\s*\(bổ sung[^)]*\)\s*$/i.test(plainHtmlText(x)))
      .join(' · ')
      .replace(/\s*<em>\(bổ sung[^)]*\)<\/em>\s*/gi, '')
      .trim()
    if (rawNote) {
      const notePlain = speakNotationFromHtml(rawNote)
      formulaParts.push(
        hasJpChar(notePlain)
          ? `<div class="vf-note" data-speak="${esc(notePlain)}">${rawNote}</div>`
          : `<div class="vf-note">${rawNote}</div>`,
      )
    }
  }
  const col3Html = formulaParts.length ? formulaParts.join('') : '<span class="v-empty">—</span>'

  // Column 4: Ví dụ cụ thể
  let col4Html = '<span class="v-empty">—</span>'
  if (primaryVerb && primaryVerb.examples.length > 0) {
    const ex = primaryVerb.examples[0]!
    col4Html = `<div class="vex-jp" data-speak="${esc(ex.jp)}">${renderInline(ex.jp)} <span class="vex-spk" aria-hidden="true">🔊</span></div><div class="vex-vn">${esc(ex.vn)}</div>`
  } else if (splitMean.extraExHtml) {
    col4Html = `<div class="vex-jp" data-speak="${esc(splitMean.extraExSpeak)}">${splitMean.extraExHtml} <span class="vex-spk" aria-hidden="true">🔊</span></div>${splitMean.extraFormulaHtml ? `<div class="vex-vn">${splitMean.extraFormulaHtml}</div>` : ''}`
  }

  return [
    `<tr>`,
    `<td class="vw" data-label="Từ đó" data-speak="${esc(speakWord)}">${col1Html}</td>`,
    `<td class="vm" data-label="Nghĩa">${col2Html}</td>`,
    `<td class="vf" data-label="Công thức sử dụng">${col3Html}</td>`,
    `<td class="vex" data-label="Ví dụ cụ thể">${col4Html}</td>`,
    `</tr>`,
  ].join('')
}

function findMatchingVerbButtons(cellHtml: string, verbs: VerbBook, used: Set<VerbDetail>): string {
  const found: VerbDetail[] = []
  for (const [w, r] of cellKeys(cellHtml)) {
    const d = verbs.get(w, r)
    if (d && !found.includes(d)) found.push(d)
  }
  found.forEach((d) => used.add(d))
  return found
    .map((d) => `<button type="button" class="vd-open-btn" data-verb-detail="${esc(d.dict)}">📖 ${found.length > 1 ? renderInline(d.dict) : 'Sắc thái &amp; Lỗi sai'}</button>`)
    .join(' ')
}

function parseRowEntries(headers: string[], rawCells: string[]): VocabRowEntry[] {
  const meanCols = headers.map((h, i) => (/nghĩa/i.test(h) ? i : -1)).filter((i) => i >= 0)

  // Paired 4-column tables like: Từ | Nghĩa | Từ | Nghĩa
  if (meanCols.length === 2 && rawCells.length >= 4) {
    const entries: VocabRowEntry[] = []
    if (plainHtmlText(rawCells[0]!) || plainHtmlText(rawCells[1]!)) {
      entries.push({ wordHtml: rawCells[0]!, meanHtml: rawCells[1]!, formulaHtml: '', conjTags: [] })
    }
    if (plainHtmlText(rawCells[2]!) || plainHtmlText(rawCells[3]!)) {
      entries.push({ wordHtml: rawCells[2]!, meanHtml: rawCells[3]!, formulaHtml: '', conjTags: [] })
    }
    return entries
  }

  const meanIdx = meanCols[0] ?? (rawCells.length >= 2 ? 1 : 0)
  const typeIdx = headers.findIndex((h) => /^nhóm/i.test(h.trim()))
  const wordHtml = rawCells[0] ?? ''
  const meanHtml = rawCells[meanIdx] ?? ''
  const typeBadge = typeIdx >= 0 && typeIdx < meanIdx ? plainHtmlText(rawCells[typeIdx] ?? '') : undefined

  const conjTags: string[] = []
  for (let c = 1; c < meanIdx; c++) {
    if (c === typeIdx) continue
    const txt = rawCells[c]?.trim()
    if (!txt || !plainHtmlText(txt)) continue
    conjTags.push(`${plainHtmlText(headers[c] ?? '')}: <span data-speak="${esc(speakNotationFromHtml(txt))}">${txt}</span>`)
  }

  const trailingNotes: string[] = []
  for (let c = meanIdx + 1; c < rawCells.length; c++) {
    const txt = rawCells[c]?.trim()
    if (txt && plainHtmlText(txt)) trailingNotes.push(txt)
  }

  if (!plainHtmlText(wordHtml) && !plainHtmlText(meanHtml)) return []
  return [
    {
      wordHtml,
      meanHtml,
      formulaHtml: trailingNotes.join(' · '),
      conjTags,
      typeBadge,
    },
  ]
}

/**
 * Normalize Section 2 vocabulary tables into unified 4-column tables
 * (Từ đó | Nghĩa | Công thức sử dụng | Ví dụ cụ thể), while keeping special comparison
 * matrices (自動詞↔他動詞, 尊敬語↔謙譲語) side-by-side with inline modal triggers.
 */
export function injectVerbDetails(html: string, verbs: VerbBook, used: Set<VerbDetail>): string {
  const transformed = html.replace(
    /<table class="vocab"><thead><tr>([\s\S]*?)<\/tr><\/thead><tbody>([\s\S]*?)<\/tbody><\/table>/g,
    (_tbl, headInner: string, bodyInner: string) => {
      const headers = [...headInner.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => plainHtmlText(m[1]!))
      const headerJoined = headers.join(' | ')
      const isComparisonMatrix = /自動詞|他動詞|尊敬語|謙譲語/.test(headerJoined)

      const rows = [...bodyInner.matchAll(/<tr(?:\s[^>]*)?>([\s\S]*?)<\/tr>/g)]

      if (isComparisonMatrix) {
        const updatedRows = rows
          .map((rowMatch) => {
            const cellMatches = [...rowMatch[1]!.matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)]
            if (!cellMatches.length) return rowMatch[0]
            const updatedCells = cellMatches.map((cm) => {
              const attrs = cm[1]!
              const content = cm[2]!
              const btns = attrs.includes('class="vw"') || hasJpChar(plainHtmlText(content)) ? findMatchingVerbButtons(content, verbs, used) : ''
              return `<td${attrs}>${content}${btns ? `<div class="vw-meta">${btns}</div>` : ''}</td>`
            })
            return `<tr>${updatedCells.join('')}</tr>`
          })
          .join('')
        return `<table class="vocab vocab-matrix"><thead><tr>${headInner}</tr></thead><tbody>${updatedRows}</tbody></table>`
      }

      const newRows: string[] = []
      for (const rowMatch of rows) {
        const rawCells = [...rowMatch[1]!.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1]!)
        if (!rawCells.length) continue
        const entries = parseRowEntries(headers, rawCells)
        for (const entry of entries) {
          newRows.push(buildFourColRow(entry, verbs, used))
        }
      }

      return [
        `<table class="vocab vocab-4col">`,
        `<thead><tr><th class="col-word">Từ đó</th><th class="col-mean">Nghĩa</th><th class="col-form">Công thức sử dụng</th><th class="col-ex">Ví dụ cụ thể</th></tr></thead>`,
        `<tbody>${newRows.join('')}</tbody>`,
        `</table>`,
      ].join('')
    },
  )

  const storyVerbs = Array.from(used).filter((d) => d.story)
  if (storyVerbs.length > 0) {
    return transformed + summaryStoriesHtml(storyVerbs)
  }
  return transformed
}
