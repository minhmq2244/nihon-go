# Bài 1 Giao tiếp tích hợp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tái thiết riêng Bài 1 thành bài học giao tiếp hoàn chỉnh, có câu hỏi ứng dụng, thể thường, hội thoại dài và shadowing theo tầng, với giao diện responsive làm mẫu cho các bài sau.

**Architecture:** Giữ route `/learning-path/b01/:section?` và progress store hiện có, nhưng thay manifest Bài 1 bằng các section có nội dung riêng thay vì dùng 9 section chung cho mọi unit. Dữ liệu giáo khoa hiện tại vẫn là nguồn nền; Bài 1 sẽ có manifest nội dung giao tiếp riêng, component trình bày theo module và các helper thuần để test cấu trúc/nội dung. Các bài khác không thay đổi trong plan này.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Zustand, Vitest, Browser preview.

**Spec:** User-confirmed Bài 1 redesign in conversation 2026-12-05: start with communication, reorganize old N5 knowledge, teach common questions, provide a separate plain-form module before using plain form in later dialogue, each main dialogue approximately 10 lines per speaker, and shadowing by vocabulary → structure → verb usage only; full-dialogue listening stays in the Dialogue module, not Shadowing.

## Global Constraints

- Không bắt buộc học hết N5 Bài 1–15 trước; Bài 1 là bài giao tiếp độc lập và không khóa phần khác.
- Giữ style xanh/vàng hiện có, ưu tiên desktop sidebar và mobile layout không tràn ngang.
- Self-assessment only; không thêm speech-recognition scoring hoặc ghi âm vào Bài 1 shadowing.
- Mỗi hội thoại chính có khoảng 10 câu/người (khoảng 20 lượt), nhưng các hội thoại phụ có thể ngắn hơn nếu có mục tiêu riêng.
- Ví dụ luôn có tiếng Nhật, romaji và nghĩa tiếng Việt khi format mới yêu cầu.
- Chỉ thay đổi Bài 1 và code dùng chung cần thiết; không tái cấu trúc CD01 hoặc các bài khác trong plan này.
- Không thêm dependency mới.

## Review Focus

- Nội dung Bài 1 phải render đúng khi dữ liệu cũ thiếu trường mới: test fallback/normalization và route không crash.
- Hội thoại phải có khoảng 20 lượt cho đoạn chính, có phân bố kiến thức cũ và mới, có ít nhất một đoạn dùng thể thường sau module thể thường: test manifest counts/kinds.
- Module câu hỏi phải bao phủ tuổi, nơi ở, quốc tịch, nghề nghiệp/trường học, giờ, ngày/tháng/sinh nhật: test required question intents.
- Shadowing phải tách được 3 tầng (từ vựng, cấu trúc, động từ/trợ từ) và có biến đổi câu ngắn→dài: test mỗi tầng có items và chain length.
- UI mobile/keyboard không làm mất module hoặc tràn ngang: browser smoke test tại 375px và kiểm tra accessible names.

---

### Task 1: Define the Bài 1 communication manifest

**Files:**
- Create: `src/lib/b01Lesson.ts`
- Create: `src/lib/b01Lesson.test.ts`
- Modify: `src/lib/learningLesson.ts` (Bài 1 section typing/lookup only)

**Interfaces:**
- Produces `B01_LESSON_MANIFEST` and typed helpers `b01LessonSections()`, `b01DialogueSets()`, `b01ShadowingTracks()`.
- A `B01Dialogue` contains `id`, `title`, `goal`, `focus: 'old' | 'new' | 'mixed'`, and `lines` with `speaker`, `jp`, `romaji`, `vi`.
- A `B01ShadowingTrack` contains `id`, `kind: 'vocab' | 'structure' | 'verb'`, `title`, `items`, where each item has `jp`, `romaji`, `vi`, and optional `step`/`particle`.

- [ ] **Step 1: Write failing tests**
  - Assert section order includes `overview`, `communication-map`, `foundation-questions`, `plain-form`, `dialogues`, `shadowing`, `reading`, `review`.
  - Assert required question intents include `name`, `nationality`, `occupation`, `school`, `age`, `residence`, `time`, `birthday`.
  - Assert at least 6 dialogue records, at least 1 main dialogue has 18–22 lines, and both speakers have at least 8 lines.
  - Assert dialogue focuses include `old`, `new`, and `mixed`; at least one dialogue contains plain-form Japanese after the dedicated plain-form module.
  - Assert shadowing has exactly the three kinds `vocab`, `structure`, and `verb`; every structure/verb chain has at least 3 items; no dialogue track exists.

- [ ] **Step 2: Run focused test and verify RED**

```powershell
npx vitest run src/lib/b01Lesson.test.ts
```

Expected: FAIL because the dedicated Bài 1 manifest does not exist.

- [ ] **Step 3: Implement the manifest**
  - Write concise, curated Vietnamese/JP/romaji content for Bài 1 only.
  - Include a dedicated plain-form teaching section (formation table for verbs, い-adjectives, な-adjectives, nouns; present/negative/past/past-negative; polite vs plain use).
  - Include question-pattern records with question, answer frame, context note and pronunciation/number notes for age, time, month, day and birthday.
  - Include 6–8 dialogues; make at least two long dialogue records approximately 10 lines per speaker and distribute old/new knowledge rather than stuffing all grammar into one script.
  - Include shadowing tracks for vocabulary, structure chains, and verb usage with particles/forms only; keep full-dialogue listening and per-line playback in the Dialogues module.

- [ ] **Step 4: Run focused test and verify GREEN**

```powershell
npx vitest run src/lib/b01Lesson.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/lib/b01Lesson.ts src/lib/b01Lesson.test.ts src/lib/learningLesson.ts
git commit -m "feat: define integrated Bai 1 communication manifest"
```

### Task 2: Build the redesigned Bài 1 lesson UI

**Files:**
- Create: `src/features/B01LessonSections.tsx`
- Modify: `src/pages/LearningLesson.tsx` (select Bài 1-specific content)
- Modify: `src/index.css` only for small reusable Bài 1 layout tokens if needed

**Interfaces:**
- `B01LessonSections` exports renderers for `overview`, `communication-map`, `foundation-questions`, `plain-form`, `dialogues`, `shadowing`, `reading`, and `review`.
- Each renderer consumes `B01_LESSON_MANIFEST` and existing `Unit`/progress/audio helpers.

- [ ] **Step 1: Add page-level failing integration assertions**
  - Add a focused render-level test only if existing test setup supports React DOM; otherwise add manifest-backed assertions that page routing selects Bài 1-specific section IDs.
  - Expected failure: `/learning-path/b01/plain-form` and `/learning-path/b01/foundation-questions` currently resolve to generic section content.

- [ ] **Step 2: Implement a content-first Bài 1 layout**
  - Overview: prominent “Bạn sẽ nói được” goals, learning map and “kiến thức cũ được dùng lại” badges.
  - Communication map: grouped cards for introducing self, asking others, age/residence, time/date/birthday, school context.
  - Foundation questions: accordion/table showing Japanese question, romaji, Vietnamese meaning, answer frame, and when to use.
  - Plain-form: readable comparison table and examples; clearly label that later conversations will reuse it.
  - Dialogues: selectable dialogue cards, full transcript, role labels, JP/romaji/Vietnamese toggles, per-line TTS, long-dialogue progress, and a clear old/new focus label.
  - Shadowing: three visible stages (Từ vựng → Cấu trúc → Động từ/trợ từ), one card at a time, playback, transcript toggle, self-assessment buttons; no recording/scoring. Full-dialogue playback remains in the Dialogues module.
  - Reading/review: reuse existing reading/drill primitives only where they do not erase the new Bài 1 organization.
  - Ensure all interactive controls are real buttons/links with accessible labels and keyboard focus.

- [ ] **Step 3: Run typecheck and focused tests**

```powershell
npx tsc -b
npx vitest run src/lib/b01Lesson.test.ts src/lib/learningLesson.test.ts
```

Expected: PASS.

- [ ] **Step 4: Commit**

```powershell
git add src/features/B01LessonSections.tsx src/pages/LearningLesson.tsx src/index.css
git commit -m "feat: redesign Bai 1 communication lesson interface"
```

### Task 3: Verify Bài 1 in a real browser

**Files:**
- No source changes unless verification finds a defect; fix the owning file and rerun its test.

**Interfaces:**
- Browser routes: `/learning-path/b01/overview`, `/learning-path/b01/foundation-questions`, `/learning-path/b01/plain-form`, `/learning-path/b01/dialogues`, `/learning-path/b01/shadowing`.

- [ ] **Step 1: Start/reuse preview server and inspect routes**
  - Verify every new section renders real content, not fallback/loading/empty state.
  - Verify no console errors or failed network requests.

- [ ] **Step 2: Verify interactions**
  - Toggle JP/romaji/Vietnamese visibility.
  - Select a dialogue and start playback from a line.
  - Move through all four shadowing stages and choose self-assessment.
  - Verify keyboard-accessible names in the accessibility snapshot.

- [ ] **Step 3: Verify responsive layout**
  - Check 375px, 768px and desktop; assert no horizontal overflow and no clipped dialogue/text.
  - Capture a screenshot of the redesigned overview and shadowing screens.

- [ ] **Step 4: Run full verification**

```powershell
npm test -- --reporter=dot
npx tsc -b
npm run build
npm run lint
```

Expected: tests/build/typecheck pass; lint may retain existing warnings but no errors.

- [ ] **Step 5: Commit any verified fixes**

```powershell
git add <owning-files>
git commit -m "fix: polish Bai 1 browser verification issues"
```
