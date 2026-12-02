import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, ClipboardCheck, Repeat } from 'lucide-react'
import type { Unit } from '../types'
import { VOL_NAMES, load, unitLabel, useIndex } from '../lib/data'
import { shuffle } from '../lib/data'
import { allQuestions, unitOfItem } from '../lib/questions'
import { useProgress } from '../store/progress'
import { DrillRunner, type Question } from '../components/Drill'
import { UnitCard } from '../components/UnitCard'
import { Button, Card, Chip, Empty, Loading } from '../components/ui'

const isWeak = (s: { ok: number; bad: number }) => s.bad > 0 && s.bad >= s.ok

/** Review hub: (1) full lesson-style review for Bài 1–11, and (2) wrong-answer drill runner. */
export function Review() {
  const { data: index } = useIndex()
  const [searchParams, setSearchParams] = useSearchParams()
  const tab: 'lessons' | 'weak' = searchParams.get('tab') === 'weak' ? 'weak' : 'lessons'
  const lastId = useProgress((s) => s.lastPlace?.unitId)
  const items = useProgress((s) => s.items)
  const [weakIds] = useState(() => Object.entries(items).filter(([, s]) => isWeak(s)).map(([id]) => id))
  const unitIds = useMemo(() => [...new Set(weakIds.map(unitOfItem).filter((x): x is string => !!x))], [weakIds])
  const [units, setUnits] = useState<Unit[] | null>(null)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    if (!unitIds.length) return
    let alive = true
    Promise.all(unitIds.map((id) => load<Unit>(`unit/${id}.json`))).then((u) => alive && setUnits(u))
    return () => {
      alive = false
    }
  }, [unitIds])

  const byUnit = useMemo(() => {
    const set = new Set(weakIds)
    return (units ?? []).map((u) => ({ unit: u, questions: allQuestions(u).filter((q) => set.has(q.id)) })).filter((x) => x.questions.length)
  }, [units, weakIds])

  const questions = useMemo<Question[]>(
    () => shuffle(byUnit.filter((x) => filter === 'all' || x.unit.meta.id === filter).flatMap((x) => x.questions)).slice(0, 40),
    [byUnit, filter],
  )

  if (!index || (tab === 'weak' && unitIds.length > 0 && !units)) return <Loading />

  const setTab = (next: 'lessons' | 'weak') => {
    setSearchParams(next === 'weak' ? { tab: 'weak' } : {}, { replace: true })
  }

  const b12To15 = index.units.filter((u) => u.vol === 3 && u.num >= 12)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          <Repeat size={30} className="text-accent" /> Ôn tập
        </h1>
        <p className="mt-2 text-base sm:text-lg text-sub font-medium">
          Ôn dứt điểm toàn bộ nền tảng N5 (Bài 1–15) theo từng bài học riêng biệt đầy đủ chức năng trước khi bước sang Bài 1–9 N4, hoặc luyện lại các câu từng làm sai.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip active={tab === 'lessons'} onClick={() => setTab('lessons')}>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={15} /> Ôn tập N5 (Bài 1–15)
          </span>
        </Chip>
        <Chip active={tab === 'weak'} onClick={() => setTab('weak')}>
          <span className="inline-flex items-center gap-1.5">
            <Repeat size={15} /> Ôn câu sai ({weakIds.length})
          </span>
        </Chip>
      </div>

      {tab === 'lessons' ? (
        <div className="space-y-10">
          {([1, 2, 3] as const).map((vol) => {
            const exam = index.exams.find((e) => e.vol === vol)
            const volUnits = index.units.filter((u) => u.vol === vol && u.num <= 11)
            return (
              <section key={vol}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold text-ink">{VOL_NAMES[vol]}</h2>
                  {exam && (
                    <Link to={`/exams/${exam.id}`}>
                      <Button size="sm" variant="primary">
                        <ClipboardCheck size={16} /> Đề tổng hợp · {exam.questionCount} câu
                      </Button>
                    </Link>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {volUnits.map((u) => (
                    <UnitCard key={u.id} u={u} current={u.id === lastId} />
                  ))}
                </div>
              </section>
            )
          })}

          {b12To15.length > 0 && (
            <section>
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-ink">Hoàn tất N5 · Bài 12–15</h2>
                <p className="mt-1 text-sm text-sub">
                  Tách riêng 4 bài chuyển tiếp từ Bài 11 lên N4: Thể thông thường (普通形), Nghĩa vụ, Định ngữ và Ý kiến/Trích dẫn.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {b12To15.map((u) => (
                  <UnitCard key={u.id} u={u} current={u.id === lastId} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : !byUnit.length ? (
        <Empty title="Chưa có câu sai nào cần ôn 🎉">
          Hãy luyện ở các bài —{' '}
          <Link className="text-accent underline" to="/units">
            vào Học theo bài
          </Link>
          .
        </Empty>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Chip active={filter === 'all'} onClick={() => setFilter('all')}>
              Tất cả ({byUnit.reduce((s, x) => s + x.questions.length, 0)})
            </Chip>
            {byUnit.map((x) => (
              <Chip key={x.unit.meta.id} active={filter === x.unit.meta.id} onClick={() => setFilter(x.unit.meta.id)}>
                {unitLabel(x.unit.meta)} ({x.questions.length})
              </Chip>
            ))}
          </div>
          <Card>
            <DrillRunner key={filter} setId={`review:${filter}`} questions={questions} title="Ôn tập câu sai" />
          </Card>
        </div>
      )}
    </div>
  )
}
