import { useEffect, useMemo } from 'react'
import { ArrowLeft, ArrowRight, Check, Circle, Home, Map, Sparkles } from 'lucide-react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { useRoadmapCurriculum, useRoadmapLesson, useUnit } from '../lib/data'
import { topicOfUnit } from '../lib/curriculum'
import { lessonPath, lessonProgressKey, lessonSection, lessonSections, type LessonSectionId } from '../lib/learningLesson'
import {
  ROADMAP_SECTIONS,
  collectLessonMastery,
  normalizeRoadmapSection,
  roadmapLessonPath,
  type RoadmapSectionId,
} from '../lib/roadmapLesson'
import { useProgress } from '../store/progress'
import { Card, Loading, ProgressBar, cx } from '../components/ui'
import {
  LessonDialogue,
  LessonFinalReview,
  LessonFoundationReview,
  LessonGrammar,
  LessonKanji,
  LessonOverview,
  LessonReading,
  LessonShadowing,
  LessonVocab,
} from '../features/LearningLessonSections'
import {
  PartGrammar,
  PartKanji,
  PartListening,
  PartOverview,
  PartVocab,
} from '../features/roadmap/RoadmapLessonParts'
import {
  PartDialogue,
  PartFlashcard,
  PartReference,
  PartShadowing,
  PartSummary,
} from '../features/roadmap/RoadmapPracticeParts'
import { VoicePicker } from '../components/VoicePicker'
import type { RoadmapLesson, Unit } from '../types'

const validSections = new Set<LessonSectionId>(lessonSections('b01').map((section) => section.id))
function normalizeSection(raw?: string): LessonSectionId {
  return raw && validSections.has(raw as LessonSectionId) ? (raw as LessonSectionId) : 'overview'
}
function countDone(unitId: string, section: LessonSectionId, marks: Record<string, number>, sets: Record<string, unknown>) {
  const key = lessonProgressKey(unitId, section)
  const item = lessonSection(unitId, section)
  const marked = Object.keys(marks).filter((candidate) => candidate.startsWith(`${key}:`)).length
  return { done: Math.min(item.total, Math.max(marked > 0 ? 1 : 0, sets[key] ? 1 : 0)), total: item.total }
}
function LegacyContent({ section, unit }: { section: LessonSectionId; unit: Unit }) {
  switch (section) {
    case 'overview': return <LessonOverview unit={unit} />
    case 'vocab': return <LessonVocab unit={unit} />
    case 'kanji': return <LessonKanji unit={unit} />
    case 'grammar': return <LessonGrammar unit={unit} />
    case 'dialogue': return <LessonDialogue unit={unit} />
    case 'shadowing': return <LessonShadowing unit={unit} />
    case 'reading': return <LessonReading unit={unit} />
    case 'foundation-review': return <LessonFoundationReview unit={unit} />
    case 'final-review': return <LessonFinalReview unit={unit} />
  }
}
function LegacyStatus({ unitId, section, marks, sets }: { unitId: string; section: LessonSectionId; marks: Record<string, number>; sets: Record<string, unknown> }) {
  const { done, total } = countDone(unitId, section, marks, sets)
  if (!done) return <span className="text-sub"><Circle size={14} /></span>
  if (done >= total) return <span className="text-ok"><Check size={16} /></span>
  return <span className="text-accent text-xs font-bold">{done}/{total}</span>
}

function RoadmapContent({ section, lesson }: { section: RoadmapSectionId; lesson: RoadmapLesson }) {
  switch (section) {
    case 'overview': return <PartOverview lesson={lesson} />
    case 'vocab': return <PartVocab lesson={lesson} />
    case 'kanji': return <PartKanji lesson={lesson} />
    case 'grammar': return <PartGrammar lesson={lesson} />
    case 'listening': return <PartListening lesson={lesson} />
    case 'dialogue': return <PartDialogue lesson={lesson} />
    case 'shadowing': return <PartShadowing lesson={lesson} />
    case 'flashcard': return <PartFlashcard lesson={lesson} />
    case 'reference': return <PartReference lesson={lesson} />
    case 'summary': return <PartSummary lesson={lesson} />
  }
}

function RoadmapLessonView({ unitId, rawSection }: { unitId: string; rawSection?: string }) {
  const section = normalizeRoadmapSection(rawSection)
  const { data: curriculum, error: currError } = useRoadmapCurriculum()
  const meta = curriculum?.lessons.find((l) => l.id === unitId)
  const { data: lesson, error: lessonError } = useRoadmapLesson(meta?.ready ? unitId : undefined)
  const sets = useProgress((s) => s.sets)
  const mastery = useProgress((s) => s.mastery)
  const saveSet = useProgress((s) => s.saveSet)
  const visitRoadmapSection = useProgress((s) => s.visitRoadmapSection)

  useEffect(() => {
    if (meta?.ready && lesson) {
      visitRoadmapSection(unitId, section)
      saveSet(`${unitId}:roadmap:${section}`, 1, 1)
    }
  }, [meta?.ready, lesson, unitId, section, visitRoadmapSection, saveSet])

  if (currError) return <p className="text-bad">{currError}</p>
  if (!curriculum) return <Loading />
  if (!meta) {
    return (
      <Card className="p-6">
        <p className="font-bold text-bad">Không tìm thấy bài học {unitId}.</p>
        <Link to="/units" className="mt-3 inline-block text-sm font-bold text-accent hover:underline">
          ← Quay lại danh sách bài học
        </Link>
      </Card>
    )
  }

  if (!meta.ready) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <Link to="/units" className="inline-flex items-center gap-1.5 text-sm font-bold text-sub hover:text-accent">
          <ArrowLeft size={16} /> Quay lại lộ trình
        </Link>
        <Card className="space-y-4 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">{meta.stageLabel}</span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-sub">
              Khung lộ trình · ~{meta.estimatedSessions} phiên
            </span>
          </div>
          <h1 className="text-2xl font-black text-ink sm:text-3xl">
            Bài {meta.num}: {meta.title}
          </h1>
          <p className="text-base text-sub">{meta.subtitle}</p>
          <div className="rounded-2xl border border-accent/25 bg-accent-soft/35 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">Đích giao tiếp dự kiến</p>
            <p className="mt-1 font-semibold text-ink">{meta.goalSentence}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sub">Trọng tâm N4 & Cụm ngữ pháp</p>
            <ul className="mt-2 space-y-1.5 text-sm text-ink">
              {meta.grammarFocus.map((g) => (
                <li key={g}>• {g}</li>
              ))}
            </ul>
          </div>
          {meta.dekiruRefs.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-warn">Kiến thức Dekiru cũ sẽ được gom vào bài này</p>
              <ul className="mt-2 space-y-1.5 text-sm text-sub">
                {meta.dekiruRefs.map((r) => (
                  <li key={r.unitId}>
                    <strong className="text-ink">{r.label}:</strong> {r.summary}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-xl border border-warn/30 bg-warn-soft/35 p-4 text-sm text-ink">
            Bài {meta.num} đang ở giai đoạn khung lộ trình — nội dung chi tiết 10 phần sẽ được biên soạn theo đúng chuẩn sau khi bạn duyệt mẫu <strong>Bài 1</strong>.
          </div>
          <Link to={roadmapLessonPath('l01', 'overview')} className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white">
            Mở Bài 1 mẫu <ArrowRight size={15} />
          </Link>
        </Card>
      </div>
    )
  }

  if (lessonError) return <p className="text-bad">{lessonError}</p>
  if (!lesson) return <Loading />

  const currentIndex = ROADMAP_SECTIONS.findIndex((s) => s.id === section)
  const current = ROADMAP_SECTIONS[currentIndex] ?? ROADMAP_SECTIONS[0]!
  const previous = ROADMAP_SECTIONS[currentIndex - 1]
  const next = ROADMAP_SECTIONS[currentIndex + 1]
  const visitedCount = ROADMAP_SECTIONS.filter((s) => sets[`${unitId}:roadmap:${s.id}`]).length
  const overall = visitedCount / ROADMAP_SECTIONS.length
  const { needsReview } = collectLessonMastery(lesson, mastery)

  return (
    <div className="mx-auto max-w-[1260px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/units" className="inline-flex items-center gap-1.5 text-sm font-bold text-sub transition hover:text-accent">
          <ArrowLeft size={16} /> Quay lại lộ trình bài học
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <VoicePicker />
          <Link
            to="/study-plan"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-semibold text-sub transition hover:border-accent hover:text-accent"
          >
            Lịch 6h/ngày
          </Link>
        </div>
      </div>

      <header className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-surface p-5 shadow-[0_18px_50px_-36px_rgba(49,87,199,0.8)] sm:p-7">
        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                <Sparkles size={13} /> {lesson.meta.stageLabel}
              </span>
              <span className="rounded-lg bg-muted px-3 py-1 text-xs font-bold text-sub">
                10 phần chuẩn · ~{lesson.meta.estimatedSessions} phiên
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-black tracking-tight text-ink sm:text-4xl">
              <span className="mr-2 text-accent">Bài {lesson.meta.num}</span>
              {lesson.meta.title}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-sub sm:text-base">{lesson.meta.subtitle}</p>
          </div>
          <div className="min-w-52 rounded-2xl border border-accent/20 bg-accent-soft/55 p-4">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-accent">
              <span>Đã chạm qua</span>
              <span>{visitedCount}/10 phần</span>
            </div>
            <ProgressBar value={overall} className="mt-2.5 h-2.5" />
            <p className="mt-2 text-xs text-sub">Còn {needsReview.length} mục ở mức Chưa nhớ / Đang học</p>
          </div>
        </div>
      </header>

      <nav aria-label={`10 phần của Bài ${lesson.meta.num}`} className="no-print sticky top-16 z-10 -mx-2 overflow-hidden rounded-2xl border border-line bg-bg/95 p-2 backdrop-blur-md sm:-mx-1">
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]">
          {ROADMAP_SECTIONS.map((item) => {
            const done = !!sets[`${unitId}:roadmap:${item.id}`]
            const active = item.id === section
            return (
              <NavLink
                key={item.id}
                to={roadmapLessonPath(unitId, item.id)}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex min-w-[116px] shrink-0 items-center gap-2 rounded-xl px-2.5 py-2 text-left transition sm:min-w-0 sm:flex-1',
                  active ? 'bg-accent text-white shadow-sm' : 'bg-surface text-sub hover:bg-accent-soft hover:text-accent',
                )}
              >
                <span className={cx('flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black', active ? 'bg-white/20 text-white' : 'bg-muted text-sub')}>
                  {item.num}
                </span>
                <span className="min-w-0">
                  <span className={cx('block truncate text-xs font-bold', active ? 'text-white' : 'text-ink')}>
                    {item.shortLabel.replace(/^\d+\.\s*/, '')}
                  </span>
                  <span className={cx('mt-0.5 block text-[10px]', active ? 'text-white/80' : done ? 'text-ok' : 'text-sub')}>
                    {done ? 'Đã xem ✓' : 'Chưa mở'}
                  </span>
                </span>
              </NavLink>
            )
          })}
        </div>
      </nav>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_235px]">
        <main className="min-w-0">
          <RoadmapContent section={section} lesson={lesson} />
        </main>
        <aside className="no-print hidden lg:block">
          <div className="sticky top-36 space-y-3">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                <Map size={14} /> Phần {current.num}/10
              </p>
              <p className="mt-2 font-bold text-ink">{current.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-sub">{current.description}</p>
            </div>
          </div>
        </aside>
      </div>

      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div>
          {previous && (
            <Link
              to={roadmapLessonPath(unitId, previous.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-sub transition hover:border-accent hover:text-accent"
            >
              <ArrowLeft size={15} /> {previous.shortLabel}
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link
              to={roadmapLessonPath(unitId, next.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-bold text-white transition hover:brightness-110"
            >
              {next.shortLabel} <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

function LegacyLessonView({ unitId, rawSection }: { unitId: string; rawSection?: string }) {
  const section = normalizeSection(rawSection)
  const { data: unit, error } = useUnit(unitId)
  const marks = useProgress((state) => state.marks ?? {})
  const sets = useProgress((state) => state.sets)
  const visit = useProgress((state) => state.visit)
  const sections = lessonSections(unitId)
  const currentIndex = sections.findIndex((item) => item.id === section)
  const current = lessonSection(unitId, section)
  const topic = topicOfUnit(unitId)
  const overall = useMemo(() => {
    const total = sections.reduce((sum, item) => sum + item.total, 0)
    const done = sections.reduce((sum, item) => sum + countDone(unitId, item.id, marks, sets).done, 0)
    return total ? done / total : 0
  }, [unitId, marks, sets, sections])
  useEffect(() => {
    if (unit) visit(unitId)
  }, [unit, unitId, visit])
  if (error) return <p className="text-bad">{error}</p>
  if (!unit) return <Loading />
  const previous = sections[currentIndex - 1]
  const next = sections[currentIndex + 1]
  return (
    <div className="mx-auto max-w-[1180px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/review" className="inline-flex items-center gap-1.5 text-sm font-bold text-sub transition hover:text-accent">
          <ArrowLeft size={16} /> Quay lại kho tham chiếu
        </Link>
        <div className="flex items-center gap-2">
          <VoicePicker />
          <Link
            to={`/u/${unitId}/ly-thuyet`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-semibold text-sub transition hover:border-accent hover:text-accent"
          >
            <Home size={15} /> Bài đầy đủ
          </Link>
        </div>
      </div>
      <header className="relative overflow-hidden rounded-[1.75rem] border border-accent/25 bg-surface p-5 shadow-[0_18px_50px_-36px_rgba(49,87,199,0.8)] sm:p-8">
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-5xl">
              <span className="mr-2 text-accent">Bài {unit.meta.num} (Tham chiếu cũ)</span>
              <span lang="ja">{unit.meta.title}</span>
            </h1>
            <p className="mt-2 text-base font-semibold text-sub sm:text-lg">{topic?.situation ?? unit.meta.subtitle}</p>
          </div>
          <div className="min-w-48 rounded-2xl border border-accent/20 bg-accent-soft/55 p-4">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-accent">
              <span>Tiến độ bài</span>
              <span>{Math.round(overall * 100)}%</span>
            </div>
            <ProgressBar value={overall} className="mt-3 h-2.5" />
          </div>
        </div>
      </header>
      <nav aria-label={`Các phần của ${unit.meta.title}`} className="no-print sticky top-16 z-10 -mx-2 overflow-hidden rounded-2xl border border-line bg-bg/95 p-2 backdrop-blur-md sm:-mx-1">
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]">
          {sections.map((item, index) => (
            <NavLink
              key={item.id}
              to={lessonPath(unitId, item.id)}
              aria-current={item.id === section ? 'page' : undefined}
              className={cx(
                'flex min-w-[108px] shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left transition sm:min-w-0 sm:flex-1',
                item.id === section ? 'bg-accent text-white shadow-sm' : 'bg-surface text-sub hover:bg-accent-soft hover:text-accent',
              )}
            >
              <span className={cx('flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black', item.id === section ? 'bg-white/20 text-white' : 'bg-muted text-sub')}>
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className={cx('block truncate text-xs font-bold', item.id === section ? 'text-white' : 'text-ink')}>{item.shortLabel}</span>
                <span className={cx('mt-0.5 block truncate text-[10px]', item.id === section ? 'text-white/75' : 'text-sub')}>
                  <LegacyStatus unitId={unitId} section={item.id} marks={marks} sets={sets} />
                </span>
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px]">
        <main className="min-w-0">
          <LegacyContent section={section} unit={unit} />
        </main>
        <aside className="no-print hidden lg:block">
          <div className="sticky top-36 space-y-3">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                <Map size={14} /> Bạn đang ở
              </p>
              <p className="mt-2 font-bold text-ink">{current.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-sub">{current.description}</p>
            </div>
          </div>
        </aside>
      </div>
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div>
          {previous && (
            <Link
              to={lessonPath(unitId, previous.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-sub transition hover:border-accent hover:text-accent"
            >
              <ArrowLeft size={15} /> {previous.shortLabel}
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link
              to={lessonPath(unitId, next.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-bold text-white transition hover:brightness-110"
            >
              {next.shortLabel} <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export function LearningLesson() {
  const { unitId = 'l01', section } = useParams()
  if (/^l\d+$/i.test(unitId)) {
    return <RoadmapLessonView unitId={unitId.toLowerCase()} rawSection={section} />
  }
  return <LegacyLessonView unitId={unitId} rawSection={section} />
}
