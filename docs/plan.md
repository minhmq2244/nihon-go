# KẾ HOẠCH TRIỂN KHAI THEO ĐỢT (PHASED IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Lộ trình Giao tiếp Trường học → Konbini → N4

- **Mã dự án:** NIHON-APP-2026-ROADMAP-V2
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 07/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## Tổng quan Quy trình & Chốt chặn

1. **Chốt 1 (Hiện tại):** Duyệt `docs/brief.md` và `docs/plan.md`.
2. **Ca 2 (`docs/design-system.md`) + Chốt 2:** Thiết kế kiến trúc dữ liệu, luồng 10 phần bài học, state 4 mức, điều khiển Audio/Shadowing, công tắc Romaji và tái sử dụng layout hiện có (không đổi phong cách UI/UX chung).
3. **Ca 3 (Dev) theo 4 Đợt cuốn chiếu:** Triển khai hạ tầng + nội dung hoàn chỉnh Bài 1 + đồng bộ Lộ trình/Lịch học/Tham chiếu cũ.
4. **Ca 4 (QA / QC):** Viết unit test kiểm chứng dữ liệu, store, logic; chạy `tsc -b`, `lint`, `test`, `build` và kiểm tra giao diện thực tế.

---

## Kế hoạch Triển khai Chi tiết (Ca 3 Dev)

### Đợt 1 — Schema Dữ liệu Lộ trình mới, Tích hợp Pipeline & Nội dung Bài 1
1. **Định nghĩa Schema Lộ trình & Bài học (`src/types.ts` hoặc `src/lib/roadmapTypes.ts`):**
   - Khai báo `RoadmapLesson`, `RoadmapStage` (`A` Trường học, `B` Konbini, `C` Củng cố N4), `LessonVocabItem`, `LessonKanjiItem`, `LessonGrammarGroup` (đóng gói trọn cụm + mục động từ kết hợp trợ từ), `LessonDialogue` (2 nhân vật `A`/`B`, ~15 lượt nói, `pauseMs`, `durationSecHint`, hỗ trợ chọn vai), `ShadowingDrill` (chế độ Học + Thử thách thay thế thông tin), `OldReferenceItem` (liên kết trực tiếp `b01..b11`).
2. **Biên soạn dữ liệu tĩnh tách khỏi React code (`content/roadmap/`):**
   - `content/roadmap/curriculum.json` (hoặc `.ts`/`.md` qua `build-content.ts`): Khung đầy đủ 11 bài học thuộc 3 giai đoạn A–B–C với ước lượng số phiên, độ phủ N4 và bản đồ gom 11 bài Dekiru cũ vào Bài 1–3.
   - `content/roadmap/l01.md` (hoặc JSON/Markdown biên dịch ra `public/data/roadmap/l01.json`): Toàn bộ nội dung **Bài 1 — Ngày đầu ở trường tiếng Nhật** (tình huống, từ vựng trường học, kanji thực tiễn, ngữ pháp & động từ trọn cụm, bài nghe, 6 hội thoại ~15 lượt/đoạn, shadowing học & thử thách, tham chiếu `b01, b02, b03, b07, b10`).
3. **Cập nhật script build (`scripts/build-content.ts` / `scripts/content/roadmap.ts`):**
   - Giữ nguyên build `b01..b11` cũ thành dữ liệu tham chiếu (`public/data/unit/b01..b11.json`), đồng thời biên dịch dữ liệu lộ trình mới ra `public/data/roadmap/`.

### Đợt 2 — Store Trạng thái 4 Mức, Công tắc Romaji & Bộ nhớ Phiên học
1. **Nâng cấp `src/store/settings.ts`:**
   - Thêm `showRomaji: boolean` (mặc định `false` — Kana/Kanji là mặc định, Romaji là lớp hỗ trợ), tách biệt với `romaji` (romaji-to-kana typing nếu drill cũ dùng) để tránh xung đột.
   - Cập nhật `src/components/Layout.tsx`: Thêm công tắc `Romaji ON/OFF` cạnh `ふりがな ON/OFF`, `Che nghĩa`, `Che từ` trên Topbar (tự ẩn/gọn hợp lý trên mobile).
2. **Nâng cấp `src/store/progress.ts`:**
   - Bổ sung kiểu `MasteryStatus = 'unlearned' | 'learning' | 'remembered' | 'usable'` tương ứng `chưa nhớ / đang học / đã nhớ / có thể sử dụng`.
   - Lưu `mastery: Record<string, MasteryStatus>`, `lessonLastSection: Record<string, string>` (tab/phần đã xem của từng bài), và helper truy xuất **Danh sách nội dung cần học lại** (mục có trạng thái `unlearned` hoặc `learning`).

### Đợt 3 — Hạ tầng UI 10 Phần Bài học mới (Không thay đổi phong cách UI chung)
1. **Khung bài học chuẩn 10 phần (`src/pages/LearningLesson.tsx` & `src/features/roadmap/`):**
   - Hợp nhất điều hướng bên trong bài học mới thành đúng 10 phần:
     `1. Tình huống` · `2. Từ vựng` · `3. Kanji` · `4. Ngữ pháp & Động từ` · `5. Nghe` · `6. Hội thoại` · `7. Shadowing` · `8. Flashcard` · `9. Tham chiếu học lại` · `10. Kết thúc phiên`.
   - Tự động lưu phần đang xem và trạng thái 4 mức vào `localStorage`; phần 10 hiển thị tổng kết phiên học hiện tại (không chấm điểm) và danh sách mục cần học lại.
2. **Các thành phần học dùng chung nâng cấp:**
   - **Trình phát Nghe & Hội thoại (`AudioPlayer` / `DialoguePlayer`):** Hỗ trợ Web Speech API `voiceA`/`voiceB`, tốc độ (`0.7x–1.2x`), lặp 1 câu / toàn đoạn, thanh điều chỉnh **khoảng ngắt (`pauseMs`: 0ms–2000ms)**, công tắc ẩn/hiện riêng lẻ **Transcript · Furigana · Romaji · Bản dịch**, và chế độ **Chọn vai (Vai A / Vai B)** tự phát lời nhân vật còn lại.
   - **Shadowing không ghi âm:** Chế độ **Học** (4 bước giảm dần hỗ trợ) + Chế độ **Thử thách** (ẩn chữ theo mức + thẻ gợi ý tự thay thế thông tin bằng mẫu đã học).
   - **Flashcard kiểu Quizlet:** Tách bộ Từ vựng và Kanji, lật thẻ, bấm chọn nhanh 4 trạng thái, lọc theo trạng thái (`Cần ôn` / `Tất cả`).
   - **Tham chiếu học lại & Nút mở nhanh kiến thức cũ:** Hiển thị các câu nghe/hội thoại/ngữ cảnh mới nhúng kiến thức `b01..b11`, kèm nút/drawer mở nhanh xem nội dung gốc của Dekiru Bài 1–11 ngay tại chỗ hoặc chuyển tới kho tham chiếu.

### Đợt 4 — Thay thế Luồng Học chính (`/units`, `/learning-path`, `/study-plan`, `/review`)
1. **Cập nhật `src/pages/Units.tsx` & `src/pages/LearningPath.tsx`:**
   - Hiển thị lộ trình mới gồm **3 giai đoạn A · B · C** (`Bài 1..11`), đánh dấu rõ Bài 1 đã sẵn sàng học chi tiết và lộ trình ước lượng phiên cho từng bài; đẩy Dekiru `b01..b11` cũ khỏi danh sách bài học chính xuống khu Tham chiếu.
2. **Cập nhật `src/lib/studyPlan.ts` & `src/pages/StudyPlan.tsx`:**
   - Cập nhật `DAILY_BLOCKS` thành đúng **5 phiên/ngày = 6 giờ** (`90' Kiến thức mới` · `90' Nghe` · `90' Shadowing & Hội thoại` · `60' Flashcard & Tham chiếu học lại` · `30' Ôn nhẹ`).
   - Xây dựng timeline nước rút 4–5 tuần trước mốc **01/2027** (7 ngày/tuần, Chủ nhật củng cố nhẹ hơn), gắn ước lượng số phiên cho từng bài.
3. **Cập nhật `src/pages/Review.tsx` & `src/pages/Home.tsx`:**
   - Thêm khu **Danh sách nội dung cần học lại** (từ trạng thái 4 mức) và **Kho Tham chiếu Dekiru Bài 1–11** trên `/review`.
   - Điều chỉnh `Home.tsx` trỏ CTA tiếp tục học về bài học thuộc lộ trình mới.

### Ca 4 — Kiểm thử & Nghiệm thu Toàn diện
- Viết unit test cho:
  - Dữ liệu Bài 1 (đủ 10 phần, 6 hội thoại ~15 lượt, 2 vai, khoảng ngắt, shadowing học & thử thách, động từ có trợ từ & ví dụ, tham chiếu cụ thể tới `b01, b02, b03, b07, b10`).
  - Store trạng thái 4 mức, danh sách cần học lại, `showRomaji`, lịch học 5 phiên = 360 phút.
- Chạy đầy đủ: `npx tsc -b`, `npm run lint`, `npm test`, `npm run build` và kiểm tra trực tiếp giao diện Desktop + Tablet trên trình duyệt.


---

# PHẦN BỔ SUNG — KẾ HOẠCH TINH GỌN GIAO DIỆN KANJI, NGỮ PHÁP & BỎ TRẠNG THÁI

1. **Đợt 1 — Gỡ bỏ UI trạng thái rườm rà (`RoadmapLessonParts.tsx`, `RoadmapPracticeParts.tsx`, `LearningLesson.tsx`, `Review.tsx`, `Home.tsx`):**
   - Gỡ bỏ `MasteryPicker` và `MasteryBadge` khỏi `PartVocab`, `PartKanji`, `PartGrammar`, `PartReference`, cũng như bộ đếm trạng thái ở Header bài học, `PartSummary`, `Home` và tab `Cần học lại` ở `Review`.
   - Đưa `PartFlashcard` về trải nghiệm lật thẻ Quizlet gọn sạch (trước/sau, lật, nghe audio, trộn thẻ, chỉ giữ 1 nút đánh dấu ôn lại nhẹ nếu cần hoặc lật liên tiếp không áp lực).
2. **Đợt 2 — Thiết kế lại `PartKanji` (Bảng 4 cột), `PartVocab` (Bảng 4 cột) & `PartGrammar` (Tab từng cụm + Bảng động từ + Modal):**
   - `PartKanji`: Bảng 4 cột (`Chữ & Hán Việt | On / Kun | Nghĩa | Từ ghép 🔊`).
   - `PartVocab`: Bảng 4 cột (`Từ vựng 🔊 | Nghĩa | Ví dụ 🔊 | Hội thoại`), ẩn `usageNote` sau nút nhỏ `Ghi chú`, giữ tương thích `Che từ` / `Che nghĩa` / `Romaji` / `Furigana`.
   - `PartGrammar`: Thanh chọn 1 cụm ngữ pháp tại một thời điểm; hiển thị Công thức + 2 ví dụ cốt lõi + bảng gọn Động từ đi kèm + nút mở rộng `Xem giải thích chi tiết` và Modal chi tiết Động từ.
3. **Đợt 3 — Rút gọn chữ mô tả tổng thể (`LearningLesson.tsx`, `RoadmapPracticeParts.tsx`, `Units.tsx`, `LearningPath.tsx`):**
   - Cắt ngắn mọi đoạn dẫn dài nhiều câu xuống 1 dòng súc tích, giữ nguyên toàn bộ dữ liệu Bài 1 (`l01.json`) và chức năng.
4. **Ca 4 — Kiểm thử & Nghiệm thu:**
   - Cập nhật test liên quan và chạy `npx tsc -b`, `npm run lint`, `npm test`, `npm run build` + kiểm tra trực tiếp trên Playwright (Desktop & Tablet 768px).


---

# PHẦN BỔ SUNG #2 — KẾ HOẠCH NÂNG CẤP HỘI THOẠI DẠNG CHAT TRÁI–PHẢI

1. **Đợt 1 — Thiết kế lại `PartDialogue` (`src/features/roadmap/RoadmapPracticeParts.tsx`):**
   - Tách component `ChatBubble` trái/phải tự đảo phía theo `roleMode` (`mine = line.speaker === (roleMode === 'B' ? 'B' : 'A')`).
   - Thêm avatar tròn 2 màu, hiệu ứng nổi bật lượt đang phát (`ring-2 ring-accent`), trạng thái *"Lượt của bạn — hãy nói to!"* (`ring-ok`), công tắc `Ẩn chữ Nhật lượt của tôi` + bấm bóng chat để hé/nghe.
   - Đặt thanh phát sticky phía trên luồng chat nền dịu (`bg-muted/30 rounded-3xl`) và `useEffect` cuộn mượt tới dòng `player.cur` hoặc `?line=...`.
2. **Ca 4 — Kiểm thử & Nghiệm thu:**
   - Chạy `npx tsc -b`, `npm run lint`, `npm test`, `npm run build` và kiểm tra trực tiếp trên Playwright (`1280×800` & `768×1024`) xác minh bóng trái/phải, đảo vai, ẩn chữ Nhật lượt của tôi, không lỗi console & không tràn ngang.


---

# PHẦN BỔ SUNG #3 — KẾ HOẠCH TRIỂN KHAI TÊN WEB "NIHONGO" & ANIMATION NÚT

1. **Đợt 1 — Cập nhật nhận diện `Nihongo` (`index.html`, `src/App.tsx`):**
   - Đổi `<title>` trong `index.html` thành `Nihongo`.
   - Tạo component `BrandMark` (monogram `日` + chữ `Nihongo` + tag `N5 → N4+`) hiển thị ở góc trái `<header>` trên cả `view === "home"` (cùng hàng với nút Dark mode & Furigana) và `view === "lesson"` (bấm để về Trang chủ).
2. **Đợt 2 — Hệ thống animation nút bấm toàn web (`src/theme.css`, `src/App.tsx`):**
   - Bổ sung CSS motion tokens & rule `@layer base` cho `button:not(:disabled)` (easing `cubic-bezier(0.22, 1, 0.36, 1)`, hover `-1px` + shadow, active `scale(0.96)`, focus-visible outline).
   - Bổ sung lớp ánh sáng lướt (`sheen`) cho các nút chính nền `bg-[var(--accent)]` và micro-animation cho `SpeakBtn` (gợn sóng vòng ngoài khi bấm/hover) & `MarkBtns` (nảy nhẹ `btn-pop` khi đánh dấu).
   - Bảo đảm `@media (prefers-reduced-motion: reduce)` vô hiệu hóa transition/keyframes và không đụng `[role="button"].flip-inner`.
3. **Ca 4 — Kiểm thử & Nghiệm thu:**
   - Kiểm tra TypeScript/build (`npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`).
   - Xác minh trực quan qua Playwright (Desktop `1280×800` & Mobile `390×844`, Light & Dark mode): hiển thị `<title>Nihongo</title>`, logo góc trái Header cả Trang chủ & Bài học, phản hồi hover/active animation nút không lỗi console & không tràn ngang.


---

# PHẦN BỔ SUNG #4 — KẾ HOẠCH CỐ ĐỊNH THANH ẨN TỪ / ẨN NGHĨA & ẨN VÍ DỤ

1. **Đợt 1 — Đo chiều cao `<nav>` & tạo thanh bám dính `StickyMaskBar` (`src/App.tsx`):**
   - Dùng `ref` + `ResizeObserver` trên `<nav aria-label="Các phần của bài học">` để đồng bộ biến CSS `--lesson-nav-h` (tự thích ứng Desktop 1 dòng và Mobile nhiều dòng).
   - Đặt thanh điều khiển của `VocabSection`, `VerbsSection`, `KanjiSection` vào vỏ sticky `sticky top-[var(--lesson-nav-h,56px)] z-10 -mx-1 px-1 py-2 bg-[var(--bg)]/95 backdrop-blur border-b border-[var(--border)]` (hoặc thẻ nổi gọn tương thích cả Light/Dark mode).
2. **Đợt 2 — Mở rộng cơ chế che tiếng Nhật & nghĩa cho Ví dụ + Động từ (`src/App.tsx`):**
   - `VocabSection`: bổ sung mask độc lập `:exJp` cho `<Furi text={item.ex} />` khi `hideJp` bật, và `:exVi` cho `item.exVi` khi `hideVi` bật; khi bật/tắt `hideJp` hoặc `hideVi` thì reset các key tương ứng trong `revealed`.
   - `VerbsSection`: bổ sung mask `:forms` cho khối `v.structure`, `v.masu`, `v.te`, `:exJp` cho `v.ex` khi `hideJp` bật, và `:exVi` cho `v.exVi` khi `hideVi` bật; reset tương ứng khi toggle.
3. **Ca 4 — Kiểm thử & Nghiệm thu:**
   - Chạy `npx tsc --noEmit`, `npm run lint`, `npm run build`.
   - Kiểm tra qua Playwright ở Desktop (`1280×800`) và Mobile (`390×844`): kéo cuộn sâu xuống giữa danh sách Từ vựng / Động từ / Kanji vẫn thấy và bấm được thanh `Ẩn từ` / `Ẩn nghĩa` (không bị thanh nav đè, `top >= navBottom`); bật `Ẩn từ` kiểm tra câu ví dụ tiếng Nhật (`ex`) và cấu trúc động từ (`structure`, `masu`, `te`) đều biến thành `・・・・`, bấm vào hé lại từng phần bình thường.


---

# PHẦN BỔ SUNG #5 — KẾ HOẠCH BỔ SUNG CHE TỪ GHÉP KANJI

1. **Đợt 1 — Cập nhật `KanjiSection` (`src/App.tsx`):**
   - Dùng đủ cặp `{ hideJp, hideVi, revealed, toggleReveal, toggleHideJp, toggleHideVi }` từ `useMaskState()`.
   - Thêm `<MaskButton active={hideJp} onClick={toggleHideJp} label="Ẩn từ ghép" />` vào `StickyMaskBar` trước nút `Ẩn nghĩa từ ghép`.
   - Trong danh sách `k.compounds`: che `<WordJp jp={c.jp} reading={c.reading} />` bằng nút `・・・・` (`aria-label="Hiện từ ghép: ..."`, key `${k.char}:${c.jp}:jp`) khi `hideJp && !revealed.has(jpKey)`, và giữ nút `SpeakBtn`, nhãn bài, nghĩa Việt (`c.vi`) độc lập hoàn toàn.
2. **Ca 4 — Kiểm thử & Nghiệm thu:**
   - Chạy `npx tsc --noEmit`, `npm run lint`, `npm run build`.
   - Xác minh trên Playwright: bật `Ẩn từ ghép` che toàn bộ từ ghép Kanji + cách đọc, bấm từng ô hé riêng được, bật cùng `Ẩn nghĩa từ ghép` không xung đột, tắt -> bật lại đặt lại đúng, `0` lỗi console.


---

# PHẦN BỔ SUNG #6 — KẾ HOẠCH THÊM KANJI VÀO FLASHCARD

1. **Đợt 1 — Mở rộng kiểu dữ liệu & pool thẻ trong `Flashcards` (`src/App.tsx`):**
   - Cập nhật `FlashCardItem` (`kind: "vocab" | "verb" | "kanji"`, thêm trường `kanji?: KanjiItem`).
   - Nạp thêm `lesson.kanji` vào `allCards` với `id: `${lesson.id}:k:${k.char}``, giữ `ex` / `exVi` rỗng hoặc tách helper `renderKanjiDetail(card)` chuyên biệt cho mặt sau thẻ Kanji.
   - Mở rộng `source: "all" | "vocab" | "verb" | "kanji"` và thêm state `selectedKanji` + `toggleKanji` (có nút `Chọn tất cả` / `Bỏ hết`), cập nhật `pool` filter và thông báo khi bộ chọn rỗng.
2. **Đợt 2 — Thiết kế mặt trước & mặt sau thẻ Kanji + phím tắt & trộn thẻ (`src/App.tsx`):**
   - Bổ sung nhánh hiển thị mặt trước/sau cho `current.kind === "kanji"` ở cả 2 chiều `Nhật → Việt` và `Việt → Nhật`, dùng `renderKanjiDetail(current)` hiển thị On/Kun + danh sách `compounds` có `SpeakBtn` & badge `Từ của bài / Mở rộng`.
3. **Ca 4 — Kiểm thử & Nghiệm thu:**
   - Chạy `npx tsc --noEmit`, `npm run lint`, `npm run build`.
   - Xác minh trên Playwright (`1280×800`): chọn `Chỉ Kanji`, bỏ/chọn chữ Kanji, lật thẻ bằng click & `Space`, chuyển thẻ bằng `←` / `→`, đảo chiều `Việt → Nhật`, đánh dấu `Chưa nhớ` & bật lọc `Chỉ ôn chưa nhớ`, `0` lỗi console và không tràn ngang.
