import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'system'
export type FontSize = 'sm' | 'base' | 'lg'

interface Settings {
  theme: Theme
  fontSize: FontSize
  furigana: boolean
  showRomaji: boolean
  hideMean: boolean
  hideWord: boolean
  romaji: boolean // type romaji, get kana
  sidebarCollapsed: boolean
  voiceA: string // voiceURI; '' = first Japanese voice
  voiceB: string
  rate: number
  dailyGoal: number // correct answers per day
  learnerName: string // user name or 'あなた' for speaking questions
  set: (p: Partial<Omit<Settings, 'set'>>) => void
}

export function migrateSettings(state: unknown, version: number): Settings {
  const s = (state ?? {}) as Partial<Settings>
  return {
    ...s,
    romaji: version < 1 ? true : (s.romaji ?? true),
    showRomaji: version < 3 ? false : (s.showRomaji ?? false),
    hideMean: s.hideMean ?? false,
    hideWord: s.hideWord ?? false,
  } as Settings
}

export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      theme: 'system',
      fontSize: 'base',
      furigana: true,
      showRomaji: false,
      hideMean: false,
      hideWord: false,
      romaji: true,
      sidebarCollapsed: false,
      voiceA: '',
      voiceB: '',
      rate: 0.9,
      dailyGoal: 20,
      learnerName: 'あなた',
      set: (p) => set(p),
    }),
    {
      name: 'nihon-settings',
      version: 3,
      // v1: romaji → kana typing is on by default (answers are graded by reading, so no IME is needed).
      // v2: hideMean / hideWord defaults ensure vocab masking stays synced between topbar and TheoryTab.
      // v3: showRomaji defaults to false so Kana/Kanji is the primary display and Romaji is an opt-in helper.
      migrate: migrateSettings,
    },
  ),
)
