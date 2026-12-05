import type { ProgressData } from '../store/progress'

export type B01LessonSectionId =
  | 'overview'
  | 'vocab'
  | 'kanji'
  | 'grammar'
  | 'dialogue'
  | 'shadowing'
  | 'reading'
  | 'foundation-review'
  | 'final-review'

export type B01LessonSectionKind = B01LessonSectionId

export interface B01LessonSection {
  id: B01LessonSectionId
  label: string
  shortLabel: string
  description: string
  kind: B01LessonSectionKind
  href: string
  progressKey: string
  total: number
  contentIds?: readonly string[]
  priorUnitId?: string
  honestFallback?: boolean
}

const section = (
  id: B01LessonSectionId,
  label: string,
  shortLabel: string,
  description: string,
  options: Omit<Partial<B01LessonSection>, 'id' | 'label' | 'shortLabel' | 'description' | 'kind' | 'href' | 'progressKey'> = {},
): B01LessonSection => ({
  id,
  label,
  shortLabel,
  description,
  kind: id,
  href: `/learning-path/b01/${id}`,
  progressKey: `b01:learning-path:${id}`,
  total: 1,
  ...options,
})

export const B01_LESSON_SECTIONS: readonly B01LessonSection[] = [
  section('overview', 'Tổng quan', 'Bắt đầu', 'Mục tiêu và bản đồ học Bài 1.'),
  section('vocab', 'Từ vựng mới', 'Từ vựng', 'Học từ về bản thân, quê quán, công việc, tuổi và sở thích.', { total: 36 }),
  section('kanji', 'Kanji mới', 'Kanji', 'Nhận diện và đọc 12 chữ Hán cốt lõi của Bài 1.', { total: 12, contentIds: ['私', '人', '才', '学', '生', '先', '校', '大', '日', '本', '語', '誕'] }),
  section('grammar', 'Ngữ pháp mới', 'Ngữ pháp', 'Nắm 6 mẫu câu và thực hành trong ngữ cảnh tự giới thiệu.', { total: 6, contentIds: ['5.1', '5.2', '5.3', '5.4', '5.5', '5.6'] }),
  section('dialogue', 'Hội thoại thực tế', 'Hội thoại', 'Nghe và hiểu những cuộc gặp gỡ, hỏi thông tin và tìm điểm chung.', { total: 3, contentIds: ['b01-dialogue-d01', 'b01-dialogue-d02', 'b01-dialogue-d06'] }),
  section('shadowing', 'Shadowing', 'Shadowing', 'Nghe mẫu rồi nói đuổi theo từng câu hoặc cả đoạn hội thoại.', { total: 1, contentIds: ['b01-dialogue-d01'] }),
  section('reading', 'Đọc hiểu', 'Đọc hiểu', 'Đọc một bài tự giới thiệu và kiểm tra khả năng hiểu thông tin.', { total: 1, contentIds: ['b01-reading-r01'] }),
  section('foundation-review', 'Ôn nền trước Bài 1', 'Ôn nền', 'Kiểm tra nhanh nền tảng cần có trước khi vào Bài 1.', { honestFallback: true }),
  section('final-review', 'Tổng ôn Bài 1', 'Tổng ôn', 'Ôn chọn lọc từ vựng, Kanji, ngữ pháp và đọc hiểu của Bài 1.', { total: 1 }),
]

const sectionMap = new Map(B01_LESSON_SECTIONS.map((item) => [item.id, item]))

export function b01LessonPath(id: B01LessonSectionId = 'overview'): string {
  return sectionMap.get(id)?.href ?? sectionMap.get('overview')!.href
}

export function b01ProgressKey(id: B01LessonSectionId): string {
  return sectionMap.get(id)?.progressKey ?? `b01:learning-path:${id}`
}

export interface LessonSectionProgress {
  done: number
  total: number
  ratio: number
}

export function lessonSectionProgress(id: B01LessonSectionId, progress: Pick<ProgressData, 'marks' | 'sets'>): LessonSectionProgress {
  const item = sectionMap.get(id)!
  const saved = progress.sets[b01ProgressKey(id)]
  const marked = Object.keys(progress.marks ?? {}).some((key) => key.startsWith(`${b01ProgressKey(id)}:`))
  const done = saved || marked ? 1 : 0
  return { done, total: item.total, ratio: done / Math.max(1, item.total) }
}

export function b01Section(id: B01LessonSectionId): B01LessonSection {
  return sectionMap.get(id)!
}
