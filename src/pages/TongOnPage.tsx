import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Layers, Search, Sparkles } from 'lucide-react'
import { toHiragana } from 'wanakana'
import { load } from '../lib/data'
import { B1_11_IDS, GRAMMAR_GROUPS_1_11 } from '../lib/review11Data'
import { kanjiCompoundCards } from '../lib/questions'
import type { KanjiItem, Unit, VocabItem } from '../types'
import { Jp } from '../components/Jp'
import { Flashcards } from '../components/Study'
import { Card, Chip, Empty, Loading, SpeakButton, cx } from '../components/ui'

type TabId = 'grammar' | 'kanji' | 'vocab'

interface TaggedVocab extends VocabItem {
  unitId: string
  unitNum: number
}

interface TaggedKanji extends KanjiItem {
  unitId: string
  unitNum: number
}

const stripFuri = (s: string) => s.replace(/（[^（）]*）/g, '')
const onlyReading = (s: string) =>
  s.replace(/[\u4e00-\u9fff々〆]+（([^（）]+)）/g, '$1').replace(/（[^（）]*）/g, '')

export function TongOnPage() {
  const [tab, setTab] = useState<TabId>('grammar')
  const [units, setUnits] = useState<Unit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Grammar filters
  const [grammarGroup, setGrammarGroup] = useState<string>('all')
  const [grammarQuery, setGrammarQuery] = useState('')

  // Kanji filters
  const [kanjiVol, setKanjiVol] = useState<'all' | 1 | 2 | 3>('all')
  const [kanjiMode, setKanjiMode] = useState<'table' | 'cards'>('table')
  const [kanjiQuery, setKanjiQuery] = useState('')

  // Vocab filters
  const [vocabUnit, setVocabUnit] = useState<string>('all')
  const [vocabQuery, setVocabQuery] = useState('')

  useEffect(() => {
    let alive = true
    Promise.all(B1_11_IDS.map((id) => load<Unit>(`unit/${id}.json`)))
      .then((list) => {
        if (!alive) return
        setUnits(list)
        setLoading(false)
      })
      .catch((e: Error) => {
        if (!alive) return
        setError(e.message)
        setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  const allVocab = useMemo<TaggedVocab[]>(
    () => units.flatMap((u) => u.vocab.map((v) => ({ ...v, unitId: u.meta.id, unitNum: u.meta.num }))),
    [units],
  )

  const allKanji = useMemo<TaggedKanji[]>(
    () => units.flatMap((u) => u.kanji.map((k) => ({ ...k, unitId: u.meta.id, unitNum: u.meta.num }))),
    [units],
  )

  const filteredGrammar = useMemo(() => {
    const q = grammarQuery.trim().toLowerCase()
    return GRAMMAR_GROUPS_1_11.filter((g) => grammarGroup === 'all' || g.id === grammarGroup)
      .map((g) => ({
        ...g,
        items: q
          ? g.items.filter(
              (it) =>
                it.pattern.toLowerCase().includes(q) ||
                it.meaning.toLowerCase().includes(q) ||
                it.exampleVn.toLowerCase().includes(q) ||
                stripFuri(it.exampleJp).toLowerCase().includes(q),
            )
          : g.items,
      }))
      .filter((g) => g.items.length > 0)
  }, [grammarGroup, grammarQuery])

  const filteredKanji = useMemo(() => {
    const q = kanjiQuery.trim().toLowerCase()
    return allKanji.filter((k) => {
      if (kanjiVol === 1 && k.unitNum > 3) return false
      if (kanjiVol === 2 && (k.unitNum < 4 || k.unitNum > 7)) return false
      if (kanjiVol === 3 && k.unitNum < 8) return false
      if (!q) return true
      return (
        k.char.includes(q) ||
        k.hanviet.toLowerCase().includes(q) ||
        k.onkun.toLowerCase().includes(q) ||
        k.compounds.some((c) => stripFuri(c.jp).toLowerCase().includes(q) || c.meaning.toLowerCase().includes(q))
      )
    })
  }, [allKanji, kanjiVol, kanjiQuery])

  const kanjiCards = useMemo(() => kanjiCompoundCards(filteredKanji), [filteredKanji])

  const filteredVocab = useMemo(() => {
    const raw = vocabQuery.trim().toLowerCase()
    const hira = raw ? toHiragana(raw, { passRomaji: true }) : ''
    return allVocab.filter((v) => {
      if (vocabUnit !== 'all' && v.unitId !== vocabUnit) return false
      if (!raw) return true
      const plain = stripFuri(v.jp).toLowerCase()
      const read = onlyReading(v.jp).toLowerCase()
      return (
        plain.includes(raw) ||
        read.includes(raw) ||
        (hira && read.includes(hira)) ||
        v.meaning.toLowerCase().includes(raw) ||
        (v.group ?? '').toLowerCase().includes(raw)
      )
    })
  }, [allVocab, vocabUnit, vocabQuery])

  if (loading) return <Loading />
  if (error) return <p className="text-bad">{error}</p>

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link to="/units" className="inline-flex items-center gap-1 text-sm font-semibold text-sub hover:text-accent">
            ← Học theo bài
          </Link>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
            Tổng ôn Bài 1 – Bài 11
          </h1>
          <p className="mt-1.5 text-base text-sub">
            Hệ thống hóa toàn bộ nền tảng Tập 1–3 ({GRAMMAR_GROUPS_1_11.reduce((s, g) => s + g.items.length, 0)} mẫu ngữ pháp cốt lõi · {allKanji.length} chữ Kanji · {allVocab.length} từ vựng) để tra nhanh và ôn luyện.
          </p>
        </div>
      </div>

      {/* 3 main tabs */}
      <div className="flex flex-wrap gap-2">
        <Chip active={tab === 'grammar'} onClick={() => setTab('grammar')}>
          <span className="inline-flex items-center gap-1.5">
            <Layers size={15} /> Sơ đồ Ngữ pháp
          </span>
        </Chip>
        <Chip active={tab === 'kanji'} onClick={() => setTab('kanji')}>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles size={15} /> Kanji ({allKanji.length})
          </span>
        </Chip>
        <Chip active={tab === 'vocab'} onClick={() => setTab('vocab')}>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={15} /> Từ vựng ({allVocab.length})
          </span>
        </Chip>
      </div>

      {/* TAB 1: Grammar summary */}
      {tab === 'grammar' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[220px]">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sub" />
              <input
                type="text"
                value={grammarQuery}
                onChange={(e) => setGrammarQuery(e.target.value)}
                placeholder="Tìm mẫu câu, trợ từ, nghĩa tiếng Việt..."
                className="w-full rounded-xl border border-line bg-surface pl-10 pr-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip active={grammarGroup === 'all'} onClick={() => setGrammarGroup('all')}>
              Tất cả nhóm
            </Chip>
            {GRAMMAR_GROUPS_1_11.map((g) => (
              <Chip key={g.id} active={grammarGroup === g.id} onClick={() => setGrammarGroup(g.id)}>
                {g.title.replace(/^\d+\.\s*/, '')}
              </Chip>
            ))}
          </div>

          {filteredGrammar.length === 0 ? (
            <Empty title="Không tìm thấy mẫu ngữ pháp phù hợp." />
          ) : (
            <div className="space-y-6">
              {filteredGrammar.map((g) => (
                <section key={g.id} className="space-y-3">
                  <div>
                    <h2 className="text-xl font-bold text-ink">{g.title}</h2>
                    <p className="text-sm text-sub">{g.subtitle}</p>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {g.items.map((it) => (
                      <Card key={it.id} className="flex flex-col justify-between space-y-3 p-4 sm:p-5">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <p lang="ja" className="text-base sm:text-lg font-bold text-accent leading-snug">
                              {it.pattern}
                            </p>
                            <Link
                              to={`/u/${it.unitId}/ngu-phap`}
                              className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent hover:underline"
                            >
                              {it.unitLabel}
                            </Link>
                          </div>
                          <p className="text-sm font-semibold text-ink">{it.meaning}</p>
                          {it.note && <p className="text-xs text-sub">{it.note}</p>}
                        </div>
                        <div className="rounded-xl bg-muted/70 px-3.5 py-2.5 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <Jp text={it.exampleJp} className="text-base font-medium leading-relaxed" />
                            <SpeakButton text={stripFuri(it.exampleJp)} />
                          </div>
                          <p className="text-xs sm:text-sm text-sub">{it.exampleVn}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Kanji summary + quick flip */}
      {tab === 'kanji' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sub" />
              <input
                type="text"
                value={kanjiQuery}
                onChange={(e) => setKanjiQuery(e.target.value)}
                placeholder="Tìm chữ Kanji, âm Hán Việt hoặc nghĩa..."
                className="w-full rounded-xl border border-line bg-surface pl-10 pr-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
              />
            </div>
            <div className="flex gap-2">
              <Chip active={kanjiMode === 'table'} onClick={() => setKanjiMode('table')}>
                Bảng tra ({filteredKanji.length})
              </Chip>
              <Chip active={kanjiMode === 'cards'} onClick={() => setKanjiMode('cards')}>
                Lật thẻ ({kanjiCards.length})
              </Chip>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip active={kanjiVol === 'all'} onClick={() => setKanjiVol('all')}>
              Tất cả (B1–11)
            </Chip>
            <Chip active={kanjiVol === 1} onClick={() => setKanjiVol(1)}>
              Tập 1 (B1–3)
            </Chip>
            <Chip active={kanjiVol === 2} onClick={() => setKanjiVol(2)}>
              Tập 2 (B4–7)
            </Chip>
            <Chip active={kanjiVol === 3} onClick={() => setKanjiVol(3)}>
              Tập 3 (B8–11)
            </Chip>
          </div>

          {filteredKanji.length === 0 ? (
            <Empty title="Không tìm thấy chữ Kanji phù hợp." />
          ) : kanjiMode === 'cards' ? (
            <Card>
              <Flashcards key={`${kanjiVol}-${kanjiQuery}`} cards={kanjiCards} />
            </Card>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredKanji.map((k) => (
                <Card key={k.id} className="space-y-2.5 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span lang="ja" className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-2xl font-extrabold text-accent">
                        {k.char}
                      </span>
                      <div>
                        <p className="text-base font-bold text-ink">{k.hanviet}</p>
                        <p className="text-xs text-sub" lang="ja">
                          {k.onkun}
                        </p>
                      </div>
                    </div>
                    <Link to={`/u/${k.unitId}/tu-vung`} className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-sub hover:text-accent">
                      Bài {k.unitNum}
                    </Link>
                  </div>
                  {k.compounds.length > 0 && (
                    <div className="space-y-1 border-t border-line pt-2">
                      {k.compounds.slice(0, 3).map((c, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-2 text-sm">
                          <div className="min-w-0">
                            <Jp text={c.jp} className="font-semibold" />{' '}
                            <span className="text-xs text-sub">· {c.meaning}</span>
                          </div>
                          <SpeakButton text={stripFuri(c.jp)} className="h-7 w-7" />
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Vocab 765 words */}
      {tab === 'vocab' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sub" />
              <input
                type="text"
                value={vocabQuery}
                onChange={(e) => setVocabQuery(e.target.value)}
                placeholder="Tìm từ vựng (tiếng Nhật, Romaji hoặc nghĩa Việt)..."
                className="w-full rounded-xl border border-line bg-surface pl-10 pr-3.5 py-2 text-sm text-ink outline-none focus:border-accent"
              />
            </div>
            <span className="text-sm font-semibold text-sub">{filteredVocab.length} từ</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Chip active={vocabUnit === 'all'} onClick={() => setVocabUnit('all')}>
              Tất cả
            </Chip>
            {B1_11_IDS.map((id, idx) => (
              <Chip key={id} active={vocabUnit === id} onClick={() => setVocabUnit(id)}>
                Bài {idx + 1}
              </Chip>
            ))}
          </div>

          {filteredVocab.length === 0 ? (
            <Empty title="Không tìm thấy từ vựng phù hợp." />
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVocab.map((v) => (
                <Card key={v.id} className={cx('flex items-start justify-between gap-2 p-3.5 sm:p-4')}>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Jp text={v.jp} className="text-base sm:text-lg font-bold text-ink" />
                    </div>
                    <p className="text-sm font-medium text-ink/90">{v.meaning}</p>
                    {v.note && <p className="text-xs text-sub line-clamp-2">{v.note}</p>}
                    <p className="text-[11px] font-semibold text-accent">
                      Bài {v.unitNum} {v.group ? `· ${v.group}` : ''}
                    </p>
                  </div>
                  <SpeakButton text={onlyReading(v.jp)} />
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
