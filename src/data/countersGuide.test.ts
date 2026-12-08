import { describe, expect, it } from 'vitest'
import { COUNTER_TABLES, QUESTION_ITEMS } from './countersGuide'

describe('countersGuide dataset', () => {
  it('provides all 18 explicit counter tables including TẦNG, GIỜ, PHÚT, THỨ, NGÀY, THÁNG, TUỔI, SỐ LỚN & TIỀN TỆ', () => {
    expect(COUNTER_TABLES).toHaveLength(18)
    const titles = COUNTER_TABLES.map((t) => t.title)
    for (const req of ['TẦNG', 'GIỜ', 'PHÚT', 'THỨ', 'NGÀY', 'THÁNG', 'TUỔI', 'SỐ LỚN & TIỀN TỆ']) {
      expect(titles).toContain(req)
    }
    for (const table of COUNTER_TABLES) {
      expect(table.items.length).toBeGreaterThanOrEqual(7)
      expect(table.question.jp.length).toBeGreaterThan(0)
      for (const cell of table.items) {
        expect(cell.label.length).toBeGreaterThan(0)
        expect(cell.jp.length).toBeGreaterThan(0)
        expect(cell.romaji.length).toBeGreaterThan(0)
      }
    }
  })

  it('includes どこの, だれの, 何の and full question word examples', () => {
    expect(QUESTION_ITEMS.length).toBeGreaterThanOrEqual(15)
    const words = QUESTION_ITEMS.map((q) => q.wordJp).join(' | ')
    expect(words).toContain('どこの')
    expect(words).toContain('だれの')
    expect(words).toContain('何（なん）の')
    expect(words).toContain('いつ')
    for (const q of QUESTION_ITEMS) {
      expect(q.example.jp.length).toBeGreaterThan(0)
      expect(q.example.vi.length).toBeGreaterThan(0)
    }
  })
})
