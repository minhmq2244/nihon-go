import type { MasteryStatus, RoadmapLesson } from '../types'

export type RoadmapSectionId =
  | 'overview'
  | 'vocab'
  | 'kanji'
  | 'grammar'
  | 'listening'
  | 'dialogue'
  | 'shadowing'
  | 'flashcard'
  | 'reference'
  | 'summary'

export interface RoadmapSectionDef {
  id: RoadmapSectionId
  num: number
  label: string
  shortLabel: string
  description: string
}

export const ROADMAP_SECTIONS: readonly RoadmapSectionDef[] = [
  { id: 'overview', num: 1, label: 'Tình huống & Đích', shortLabel: '1. Tình huống', description: 'Đích giao tiếp, ước lượng phiên học và bản đồ 6 đoạn hội thoại.' },
  { id: 'vocab', num: 2, label: 'Từ vựng tình huống', shortLabel: '2. Từ vựng', description: 'Từ vựng kèm audio, ghi chú sử dụng, liên kết vào câu và 4 trạng thái.' },
  { id: 'kanji', num: 3, label: 'Kanji thực tiễn', shortLabel: '3. Kanji', description: 'Kanji xuất hiện tự nhiên trong bài: âm On, âm Kun, từ ghép và audio.' },
  { id: 'grammar', num: 4, label: 'Ngữ pháp & Động từ', shortLabel: '4. Ngữ pháp', description: 'Ngữ pháp trọn cụm và động từ gắn trợ từ + tình huống thực tế.' },
  { id: 'listening', num: 5, label: 'Nghe đa lượt', shortLabel: '5. Nghe', description: 'Nghe từng câu hoặc cả đoạn, chỉnh tốc độ, lặp, khoảng ngắt và ẩn/hiện hỗ trợ.' },
  { id: 'dialogue', num: 6, label: 'Hội thoại tình huống', shortLabel: '6. Hội thoại', description: '6 đoạn hội thoại ngắn (~15 lượt/đoạn), hỗ trợ chọn vai nói đối đáp.' },
  { id: 'shadowing', num: 7, label: 'Shadowing', shortLabel: '7. Shadowing', description: 'Chế độ Học giảm dần hỗ trợ và Thử thách tự thay thế thông tin (không ghi âm).' },
  { id: 'flashcard', num: 8, label: 'Flashcard', shortLabel: '8. Flashcard', description: 'Bộ thẻ Từ vựng & Kanji riêng kiểu Quizlet với 4 mức đánh giá.' },
  { id: 'reference', num: 9, label: 'Tham chiếu học lại', shortLabel: '9. Tham chiếu cũ', description: 'Ôn lại kiến thức Dekiru Bài 1–11 cũ ngay trong ngữ cảnh mới và mở nhanh bài cũ.' },
  { id: 'summary', num: 10, label: 'Kết thúc phiên', shortLabel: '10. Kết thúc', description: 'Tổng hợp phần đã học, danh sách cần học lại và lưu cục bộ không chấm điểm.' },
]

const SECTION_SET = new Set<RoadmapSectionId>(ROADMAP_SECTIONS.map((s) => s.id))

export function normalizeRoadmapSection(raw?: string): RoadmapSectionId {
  if (raw && SECTION_SET.has(raw as RoadmapSectionId)) return raw as RoadmapSectionId
  if (raw === 'foundation-review') return 'reference'
  if (raw === 'final-review') return 'summary'
  if (raw === 'reading') return 'listening'
  return 'overview'
}

export function roadmapLessonPath(lessonId: string, section: RoadmapSectionId = 'overview'): string {
  return `/learning-path/${lessonId}/${section}`
}

export function masteryKey(lessonId: string, kind: 'vocab' | 'kanji' | 'grammar' | 'verb' | 'ref', itemId: string): string {
  return `${lessonId}:${kind}:${itemId}`
}

export interface NeedsReviewEntry {
  key: string
  kind: 'vocab' | 'kanji' | 'grammar' | 'verb' | 'ref'
  section: RoadmapSectionId
  title: string
  sub: string
  status: MasteryStatus
}

export interface LessonMasteryCounts {
  unlearned: number
  learning: number
  remembered: number
  usable: number
  totalTracked: number
}

export function collectLessonMastery(lesson: RoadmapLesson, mastery: Record<string, MasteryStatus> | undefined) {
  const map = mastery ?? {}
  const counts: LessonMasteryCounts = { unlearned: 0, learning: 0, remembered: 0, usable: 0, totalTracked: 0 }
  const needsReview: NeedsReviewEntry[] = []

  const track = (
    key: string,
    kind: NeedsReviewEntry['kind'],
    section: RoadmapSectionId,
    title: string,
    sub: string,
  ) => {
    const st = map[key] ?? 'unlearned'
    counts[st]++
    counts.totalTracked++
    if (st === 'unlearned' || st === 'learning') {
      needsReview.push({ key, kind, section, title, sub, status: st })
    }
  }

  for (const v of lesson.vocab) track(masteryKey(lesson.meta.id, 'vocab', v.id), 'vocab', 'vocab', v.jp, v.meaning)
  for (const k of lesson.kanji) track(masteryKey(lesson.meta.id, 'kanji', k.id), 'kanji', 'kanji', k.char, `${k.hanviet} · ${k.meaning}`)
  for (const g of lesson.grammarGroups) {
    track(masteryKey(lesson.meta.id, 'grammar', g.id), 'grammar', 'grammar', g.title, g.summary)
    for (const vb of g.verbs ?? []) {
      track(masteryKey(lesson.meta.id, 'verb', vb.id), 'verb', 'grammar', vb.masu, vb.meaning)
    }
  }
  for (const r of lesson.oldReferences) {
    track(masteryKey(lesson.meta.id, 'ref', r.id), 'ref', 'reference', r.sourceLabel, r.topic)
  }

  return { counts, needsReview }
}
