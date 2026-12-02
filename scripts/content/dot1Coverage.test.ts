import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Unit } from '../../src/types'
import { findVocabInLine, indexUnitVocab } from '../../src/lib/vocabLookup'
import { B1_11_IDS, GRAMMAR_GROUPS_1_11 } from '../../src/lib/review11Data'

const ROOT = process.cwd()

function loadBuiltUnit(id: string): Unit {
  return JSON.parse(readFileSync(join(ROOT, 'public', 'data', 'unit', `${id}.json`), 'utf8')) as Unit
}

describe('Đợt 1 content & 100% vocabulary coverage', () => {
  it('covers all Bài 1–11 units in GRAMMAR_GROUPS_1_11', () => {
    const covered = new Set(GRAMMAR_GROUPS_1_11.flatMap((g) => g.items.map((it) => it.unitId)))
    for (const id of B1_11_IDS) {
      expect(covered.has(id)).toBe(true)
    }
  })

  it('ensures cd01 has classroom lectures, natural dialogues, reflex prompts, and synced vocab', () => {
    const cd01 = loadBuiltUnit('cd01')
    expect(cd01.generated.listenings.filter((l) => l.type === 'lecture').length).toBeGreaterThanOrEqual(3)
    expect(cd01.generated.dialogues.length).toBeGreaterThanOrEqual(2)

    const entries = indexUnitVocab(cd01.vocab)
    const requiredWords = [
      '教科書（きょうかしょ）',
      '開（ひら）いて',
      '閉（と）じて',
      '黒板（こくばん）',
      'テスト範囲（はんい）',
      '課題（かだい）',
      '提出期限（ていしゅつきげん）',
      'そっか',
      'そうなんだ',
      'まじで',
      '説明（せつめい）',
      '文法（ぶんぽう）',
      '意味（いみ）',
      '発音（はつおん）',
    ]
    const allMatched = findVocabInLine(requiredWords.join(' '), entries)
    expect(allMatched.length).toBeGreaterThanOrEqual(10)

    for (const d of cd01.generated.dialogues) {
      expect(d.reflexPrompts?.length ?? 0).toBeGreaterThanOrEqual(1)
      for (const v of d.vocab ?? []) {
        const plain = v.jp.replace(/（[^（）]*）/g, '').replace(/[〜~]/g, '')
        if (plain.length < 2) continue
        const hits = findVocabInLine(v.jp, entries)
        expect(hits.length, `cd01 dialogue vocab "${v.jp}" missing from unit.vocab`).toBeGreaterThan(0)
      }
    }
  })

  it('ensures cd02 has konbini/shopping dialogues, reflex prompts, and synced vocab', () => {
    const cd02 = loadBuiltUnit('cd02')
    expect(cd02.generated.dialogues.length).toBeGreaterThanOrEqual(2)
    const entries = indexUnitVocab(cd02.vocab)

    for (const d of cd02.generated.dialogues) {
      expect(d.reflexPrompts?.length ?? 0).toBeGreaterThanOrEqual(1)
      for (const v of d.vocab ?? []) {
        const plain = v.jp.replace(/（[^（）]*）/g, '').replace(/[〜~]/g, '')
        if (plain.length < 2) continue
        const hits = findVocabInLine(v.jp, entries)
        expect(hits.length, `cd02 dialogue vocab "${v.jp}" missing from unit.vocab`).toBeGreaterThan(0)
      }
    }
  })
})
