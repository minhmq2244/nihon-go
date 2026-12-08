import { useMemo, useState } from 'react'
import { Hash, HelpCircle, Search } from 'lucide-react'
import {
  COUNTER_CATEGORIES,
  COUNTER_TABLES,
  QUESTION_ITEMS,
  type CounterCategoryId,
  type QuestionGuideItem,
} from '../data/countersGuide'
import { useSettings } from '../store/settings'
import { Jp } from '../components/Jp'
import { Card, Chip, SpeakButton, cx } from '../components/ui'

type ModeTab = 'counters' | 'questions'

export function CountersPage() {
  const showRomaji = useSettings((s) => s.showRomaji)
  const [mode, setMode] = useState<ModeTab>('counters')
  const [category, setCategory] = useState<'all' | CounterCategoryId>('all')
  const [selectedTableId, setSelectedTableId] = useState<string>('all')
  const [query, setQuery] = useState('')

  const visibleTables = useMemo(() => {
    const q = query.trim().toLowerCase()
    return COUNTER_TABLES.filter((t) => {
      if (category !== 'all' && t.category !== category) return false
      if (selectedTableId !== 'all' && t.id !== selectedTableId) return false
      if (!q) return true
      return (
        t.title.toLowerCase().includes(q) ||
        t.suffix.toLowerCase().includes(q) ||
        t.question.jp.toLowerCase().includes(q) ||
        t.question.vi.toLowerCase().includes(q) ||
        t.items.some(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.jp.toLowerCase().includes(q) ||
            item.romaji.toLowerCase().includes(q),
        )
      )
    })
  }, [category, selectedTableId, query])

  const quickJumpTables = useMemo(() => {
    if (category === 'all') return COUNTER_TABLES
    return COUNTER_TABLES.filter((t) => t.category === category)
  }, [category])

  const filteredQuestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return QUESTION_ITEMS
    return QUESTION_ITEMS.filter(
      (item) =>
        item.wordJp.toLowerCase().includes(q) ||
        item.romaji.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.example.jp.toLowerCase().includes(q) ||
        item.example.vi.toLowerCase().includes(q),
    )
  }, [query])

  const questionGroups = useMemo(() => {
    const map = new Map<QuestionGuideItem['group'], QuestionGuideItem[]>()
    for (const item of filteredQuestions) {
      const list = map.get(item.group) ?? []
      list.push(item)
      map.set(item.group, list)
    }
    return Array.from(map.entries())
  }, [filteredQuestions])

  const changeCategory = (next: 'all' | CounterCategoryId) => {
    setCategory(next)
    setSelectedTableId('all')
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-bold uppercase tracking-wider text-accent">Sổ tay tra cứu nhanh</p>
        <h1 className="text-2xl font-black text-ink sm:text-3xl">Số đếm &amp; Từ để hỏi</h1>
        <p className="max-w-3xl text-sm text-sub">
          Mỗi bảng ghi thẳng loại số đếm (TẦNG, GIỜ, PHÚT, THỨ, NGÀY, THÁNG, lượng từ, tiền) kèm nút nghe từng số và các mốc biến âm màu cam nổi bật.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-line pb-3">
        <button
          type="button"
          onClick={() => setMode('counters')}
          className={cx(
            'inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-extrabold transition cursor-pointer',
            mode === 'counters' ? 'border-accent bg-accent text-white shadow-xs' : 'border-line bg-surface text-ink hover:border-accent/50',
          )}
        >
          <Hash size={14} /> Bảng Số đếm &amp; Lượng từ ({COUNTER_TABLES.length})
        </button>
        <button
          type="button"
          onClick={() => setMode('questions')}
          className={cx(
            'inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-extrabold transition cursor-pointer',
            mode === 'questions' ? 'border-accent bg-accent text-white shadow-xs' : 'border-line bg-surface text-ink hover:border-accent/50',
          )}
        >
          <HelpCircle size={14} /> Trọn bộ Từ để hỏi ({QUESTION_ITEMS.length})
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-60 flex-1">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sub" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === 'counters'
                  ? 'Tìm loại số đếm (THÁNG, NGÀY, TẦNG...) hoặc cách đọc...'
                  : 'Tìm từ hỏi (どこの, だれの, 何の, いつ...)'
              }
              className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-accent"
            />
          </div>
          {mode === 'counters' && (
            <div className="flex flex-wrap gap-1.5">
              <Chip active={category === 'all'} onClick={() => changeCategory('all')} className="px-3 py-1 text-xs">
                Tất cả ({COUNTER_TABLES.length})
              </Chip>
              {COUNTER_CATEGORIES.map((c) => (
                <Chip key={c.id} active={category === c.id} onClick={() => changeCategory(c.id)} className="px-3 py-1 text-xs">
                  {c.label}
                </Chip>
              ))}
            </div>
          )}
        </div>

        {mode === 'counters' && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-line bg-muted/35 p-2.5">
            <span className="px-1.5 text-[11px] font-bold uppercase tracking-wider text-sub">Chọn nhanh:</span>
            <button
              type="button"
              onClick={() => setSelectedTableId('all')}
              className={cx(
                'rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer',
                selectedTableId === 'all' ? 'bg-accent text-white' : 'bg-surface text-sub hover:text-ink',
              )}
            >
              Xem hết
            </button>
            {quickJumpTables.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTableId(selectedTableId === t.id ? 'all' : t.id)}
                className={cx(
                  'rounded-lg border px-2.5 py-1 text-xs font-extrabold transition cursor-pointer',
                  selectedTableId === t.id
                    ? 'border-accent bg-accent text-white'
                    : 'border-line bg-surface text-ink hover:border-accent/50 hover:text-accent',
                )}
              >
                {t.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {mode === 'counters' ? (
        <div className="space-y-5">
          {visibleTables.length === 0 ? (
            <Card className="p-8 text-center text-sm text-sub">Không tìm thấy bảng số đếm khớp với từ khóa.</Card>
          ) : (
            visibleTables.map((table) => (
              <Card key={table.id} className="space-y-4 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="rounded-lg bg-accent px-2.5 py-1 text-sm font-black tracking-wide text-white">
                        {table.title}
                      </h2>
                      <span className="text-base font-extrabold text-ink">
                        <Jp text={table.suffix} />
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-sub">{table.ruleTip}</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-accent/25 bg-accent-soft/35 px-3 py-2">
                    <SpeakButton text={table.question.jp} className="shrink-0" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-accent">Câu hỏi</p>
                      <p className="text-sm font-extrabold text-ink">
                        <Jp text={table.question.jp} />
                      </p>
                      {showRomaji && <p className="font-mono text-[11px] text-sub">{table.question.romaji}</p>}
                      <p className="text-xs text-sub">{table.question.vi}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {table.items.map((cell) => (
                    <div
                      key={`${table.id}-${cell.label}`}
                      className={cx(
                        'flex items-start justify-between gap-2 rounded-xl border px-3 py-2.5 transition',
                        cell.irregular
                          ? 'border-warn/45 bg-warn-soft/35'
                          : 'border-line bg-surface hover:border-accent/40',
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold text-sub">{cell.label}</span>
                          {cell.irregular && (
                            <span className="rounded bg-warn/20 px-1 py-0.2 text-[9px] font-extrabold uppercase text-warn">
                              Đặc biệt
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm font-extrabold text-ink leading-snug">
                          <Jp text={cell.jp} />
                        </p>
                        {showRomaji && <p className="font-mono text-[11px] text-sub">{cell.romaji}</p>}
                      </div>
                      <SpeakButton text={cell.jp} className="mt-0.5 shrink-0" />
                    </div>
                  ))}
                </div>
              </Card>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {questionGroups.length === 0 ? (
            <Card className="p-8 text-center text-sm text-sub">Không tìm thấy từ để hỏi khớp với từ khóa.</Card>
          ) : (
            questionGroups.map(([groupName, items]) => (
              <Card key={groupName} className="space-y-3 p-4 sm:p-5">
                <h2 className="text-sm font-black uppercase tracking-wider text-accent">{groupName}</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex flex-col justify-between gap-2.5 rounded-2xl border border-line bg-surface p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-base font-black text-ink">
                              <Jp text={item.wordJp} />
                            </p>
                            {showRomaji && <p className="font-mono text-xs text-sub">{item.romaji}</p>}
                          </div>
                          <span className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
                            {item.meaning}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-sub">{item.tip}</p>
                      </div>
                      <div className="flex items-start gap-2 rounded-xl bg-muted/45 px-3 py-2">
                        <SpeakButton text={item.example.jp} className="mt-0.5 shrink-0" />
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-sm font-semibold text-ink">
                            <Jp text={item.example.jp} />
                          </p>
                          {showRomaji && <p className="font-mono text-[11px] text-sub">{item.example.romaji}</p>}
                          <p className="text-xs text-sub">{item.example.vi}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  )
}
