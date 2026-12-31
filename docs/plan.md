# KẾ HOẠCH TRIỂN KHAI (PLAN)
## Dự án: Nihon-App — Hoàn thiện Bài 2–16 ngang chuẩn Bài 1

- **Giai đoạn:** Chờ User DUYỆT (Chốt chặn 1 & 2) để triển khai Ca 3 (Dev) → Ca 4 (QA)
- **Ngày lập:** 16/12/2026

---

## 1. Lộ trình 4 Ca

1. **Ca 1 (BA / PM) — Đã kiểm toán xong:**
   - Phát hiện `73` ví dụ cứng dạng mẫu máy, `〜ようです` (Bài 11) + một số mẫu Ưu tiên 1 khác cần hiện nguyên dạng trong hội thoại, còn thiếu một số bảng so sánh cho nhóm dễ lẫn ở Bài 2–16, và sân khấu SVG đang thay thế cho ảnh phim ở Bài 2–16.
2. **Ca 2 (UI / UX) — Hoàn thành trong `docs/design-system.md`:**
   - Quy chuẩn hiển thị `film-mode` đồng nhất cho cả 16 bài, vùng an toàn 35% phía trên khung hình 16:9 cho bong bóng thoại trên Desktop & Mobile, và cơ chế phát `.mp3` thu sẵn ưu tiên cho `<SpeakBtn>`.
   - **Chờ User gõ `DUYỆT` để bắt đầu Ca 3 (Dev) & Ca 4 (QA).**
3. **Ca 3 (Dev — làm một mạch sau khi User duyệt):**
   - **Bước 3.1 — Sinh 60 ảnh phim 16:9 (`.webp`) Bài 2–16:** Dùng `image-generator` theo tạo hình Yui & Ren mẫu Bài 1 để tạo đủ `public/assets/film/bai-02-canh-1.webp` .. `bai-16-canh-4.webp`; bật `film-mode` cho tất cả 16 bài trong [DialogueFilmPlayer.tsx](file:///d:/01_HocTap/Tieng_Nhat/WEB%20HOC/Nihon-App/src/dialogue-film/DialogueFilmPlayer.tsx).
   - **Bước 3.2 — Mở rộng từ vựng & sửa ví dụ/lỗi ký tự (Bài 1–16):** Mở rộng từ thực tế cảnh đời sống từng bài 2–16 (mỗi bài thêm nhóm từ cảnh thật N5–N4), viết lại toàn bộ ví dụ cứng/chưa tự nhiên, giữ cơ chế `Mới / Ôn / N4`.
   - **Bước 3.3 — Chuẩn hóa Ngữ pháp & Bảng so sánh tại chỗ (`comparisons.ts` + `lesson02..16.ts`):** Bổ sung các bảng so sánh dễ lẫn còn thiếu cho Bài 2–16 và gắn `anchorPatterns` đúng chỗ.
   - **Bước 3.4 — Đồng bộ Hội thoại Bài 2–16 & thu lại `.mp3`:** Sửa các câu thoại cần thiết (gồm `〜ようです` Bài 11 và mọi mẫu Ưu tiên 1 còn thiếu ở Bài 2–16), cập nhật `chunks-data.ts`, và chạy Edge TTS (`NanamiNeural` / `KeitaNeural`) ghi đè `.mp3` cho các câu thoại mới/sửa.
   - **Bước 3.5 — Thu sẵn audio `.mp3` ngoài hội thoại:** Sinh bộ MP3 thu sẵn (`public/assets/tts/` + `src/tts-manifest.json`) cho đầu mục Từ vựng & Động từ của cả 16 bài và nối vào `src/speech.ts` (ưu tiên MP3 thu sẵn trước khi fallback `speechSynthesis`).
4. **Ca 4 (QA / QC — tự kiểm tra & tự sửa đến khi đạt):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật **Bài 2, Bài 11, Bài 16** (Desktop `1280×800` & Mobile `390×844`): xác nhận ảnh phim, bong bóng không che mặt, audio MP3 `200`, `Dịch/Không dịch`, script không tự cuộn, `0` lỗi console/page.
   - Chụp ảnh màn hình hội thoại Bài 2 & Bài 16 (Desktop & Mobile) và xuất lại [full-web-noi-dung-danh-gia.md](file:///d:/01_HocTap/Tieng_Nhat/WEB%20HOC/Nihon-App/full-web-noi-dung-danh-gia.md) + báo cáo một lần cuối (không commit, không push).

---

## 2. Kế hoạch Đợt bổ sung (17/12/2026) — Fix `Bỏ đánh dấu` & Nút `Xóa hết` trong `Flashcard`
- **Giai đoạn:** Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa `src/App.tsx`
1. **Ca 1 (BA) & Ca 2 (UI/UX):** Hoàn thành đặc tả & thiết kế UI nút `Bỏ khỏi đã chọn` / `Bỏ đánh dấu` và nút `Xóa hết` (xác nhận 2 bước ngay trên nút).
2. **Ca 3 (Dev):**
   - Bổ sung hàm batch clear trong `App` (`clearSelectedVocabIds(ids)`, `clearSelectedKanjiKeys(keys)`, `clearUnknownMarks(ids)`) vào `LessonContext` giữ nguyên chuẩn khóa `localStorage` (`nihongo16-selected-vocab`, `nihongo16-selected-kanji`, `nihongo16-marks`).
   - Cập nhật component `Flashcards` trong `src/App.tsx`: sửa nút bỏ đánh dấu/bỏ khỏi danh sách dưới chân thẻ và thêm nút `Xóa hết` trên hàng công cụ (`Trộn thẻ`, `Nhật → Việt`).
3. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`.
   - Kiểm thử trên Chrome thật (Playwright + `vite preview`): tạo dữ liệu test ở `Từ đã chọn`, `Kanji đã chọn`, `Chưa nhớ`, bấm thử `Bỏ khỏi đã chọn` / `Bỏ đánh dấu` và quy trình 2 bước nút `Xóa hết`, kiểm tra trạng thái disable khi `Chưa đánh dấu`, `0` lỗi console/page, và push lên GitHub nếu được yêu cầu.

---

## 3. Kế hoạch Đợt bổ sung (19/12/2026) — Tách `Động từ đã chọn` trong `Flashcard`
- **Giai đoạn:** Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa `src/App.tsx`
1. **Ca 1 (BA) & Ca 2 (UI/UX):** Hoàn thành đặc tả & bố cục pill `Động từ đã chọn` trong `docs/brief.md` và `docs/design-system.md`.
2. **Ca 3 (Dev):**
   - Thêm `"selectedVerb"` vào `FlashSource` trong `src/App.tsx`.
   - Tách bộ lọc `selectedVocab` (`c.kind === "vocab"`) và `selectedVerb` (`c.kind === "verb"`) trong `deckBase` và bộ đếm `selectedVocabCount` / `selectedVerbCount`.
   - Thêm pill `Động từ đã chọn (N)` vào `sourceButtons`, bổ sung trạng thái trống riêng, đồng bộ `Xóa hết` và `Bỏ khỏi đã chọn`.
3. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật trên `vite preview`: thêm từ ở `Từ vựng lõi` + động từ ở `Động từ`, kiểm tra `Từ đã chọn` và `Động từ đã chọn` đếm tách biệt, `Bỏ khỏi đã chọn` & `Xóa hết` ở `Động từ đã chọn` không làm mất `Từ đã chọn`, `0` lỗi console/page.

---

## 4. Kế hoạch Đợt bổ sung (19/12/2026 - lần 2) — Đưa `Chưa nhớ` về từng mục đã chọn
- **Giai đoạn:** Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa `src/App.tsx`
1. **Ca 1 (BA) & Ca 2 (UI/UX):** Hoàn thành đặc tả & thiết kế UI trong `docs/brief.md` và `docs/design-system.md`.
2. **Ca 3 (Dev) — `src/App.tsx`:**
   - Gỡ `"unknown"` và `"webUnknown"` khỏi `FlashSource` / `sourceButtons` / `deckBase`.
   - Cập nhật `deckBase` và bộ đếm cho `selectedVocab`, `selectedVerb`, `selectedKanji` bao gồm cả `marks[c.id] === "unknown"`.
   - Bổ sung bộ lọc cục bộ `onlyUnknownInSelected` (`Chỉ chưa nhớ (K)`) cho 3 tab đã chọn.
   - Cập nhật `Bỏ khỏi đã chọn` và `Xóa hết` để dọn cả selection lẫn nhãn `"unknown"` của đúng các thẻ trong deck đó.
   - Thêm `<MarkBtns>` theo ID chuẩn (`${lesson.id}-kj-${idx}`) vào từng dòng từ ghép trong `KanjiSection` / `KanjiCard`.
3. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật trên `vite preview`: ấn `✕ Chưa nhớ` ở `Từ vựng lõi`, `Động từ` và `Kanji` → xác minh nhảy vào đúng từng tab (`Từ đã chọn`, `Động từ đã chọn`, `Kanji đã chọn`), không còn tab `Chưa nhớ` chung, thử lọc `Chỉ chưa nhớ`, thử `✓ Đã nhớ`, `Bỏ khỏi đã chọn`, `Xóa hết`, `0` lỗi console/page.

---

## 5. Kế hoạch Đợt bổ sung (21/12/2026) — Phím tắt ngầm `R` phát lại câu thoại đang nói
- **Giai đoạn:** Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa `src/dialogue-film/DialogueFilmPlayer.tsx`
1. **Ca 1 (BA) & Ca 2 (UI/UX):** Hoàn thành đặc tả & xác nhận không thay đổi giao diện hiển thị trong `docs/brief.md` và `docs/design-system.md`.
2. **Ca 3 (Dev) — `src/dialogue-film/DialogueFilmPlayer.tsx`:**
   - Thêm `seqPlaybackRef` phân biệt đang phát mạch liên tục (`playFrom`) hay phát đơn (`playSingle`).
   - Bổ sung xử lý `e.code === "KeyR"` (không giữ phím, không `Ctrl/Meta/Alt`, ngoài ô nhập liệu) trong `onKeyDown` để gọi `playFrom(stateRef.current.idx)` (nếu đang chạy mạch/tạm dừng) hoặc `playSingle(stateRef.current.idx)` (nếu đang dừng/nghe đơn), áp dụng tự động cho cả **16 bài** ở cả tab `9. Hội thoại` lẫn tab `Hội thoại`.
3. **Ca 4 (QA / QC) + Push:**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật (Playwright + `vite preview`) ở Bài 1, Bài 2, Bài 16: đang phát hội thoại ấn `R` xác minh audio reset về `currentTime = 0` và phát lại đúng câu đang nói, `Ctrl+R` không bị chặn, UI không hiện thêm nút hay chữ mô tả mới, `0` lỗi console/page, rồi commit và push thẳng lên `main`.

---

## 6. Kế hoạch Đợt bổ sung (22/12/2026) — Flashcard Ngữ pháp 2 chiều trong mục `8. Flashcard`
- **Giai đoạn:** Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa mã nguồn
1. **Ca 1 (BA / PM) & Ca 2 (UI / UX):** Hoàn thành đặc tả & thiết kế UI trong `docs/brief.md` và `docs/design-system.md`.
2. **Ca 3 (Dev) — Tách module nhỏ gọn & nối vào `src/App.tsx`:**
   - **Bước 3.1 — Helper dữ liệu & làm sạch gợi ý tiếng Việt (`src/grammar-flashcard.ts`):**
     - Viết helper chuẩn hóa `getGrammarViPrompt(g: GrammarItem): string` bảo đảm mặt trước chiều `Việt → Nhật` **không bị lộ chữ tiếng Nhật** (xử lý toàn bộ 22 mục `useVi` đang chứa kana/kanji + câu mô tả chung) và trích xuất gợi ý phân biệt từ `lesson.comparisonTables` (`getGrammarComparisonHint(g, comparisonTables)`).
     - Kiểm tra bằng script node/tsx rằng 100% trong 232 mục ngữ pháp có `getGrammarViPrompt` sạch ký tự tiếng Nhật (`〜`, hiragana, katakana, kanji).
   - **Bước 3.2 — Nâng cấp `GrammarSection` trong `src/App.tsx`:**
     - Kết nối `selectedVocabIds`, `toggleSelectedVocab` từ `useLesson()` và thêm `<MarkBtns wordId={g.id} />` + nút `＋ Flashcard` / `Đã thêm` vào từng thẻ mẫu trong `5. Ngữ pháp`.
   - **Bước 3.3 — Nâng cấp `Flashcards` trong `src/App.tsx`:**
     - Mở rộng `FlashCardItem` thêm `kind: "grammar"` và metadata ngữ pháp (`grammar`, `grammarPromptVi`, `comparisonHint`, `lessonNo`); thêm nguồn `"grammar"`, `"selectedGrammar"`, `"webGrammar"` vào `FlashSource` và `buildLessonFlashCards` (hoặc builder riêng đi kèm).
     - Bổ sung thanh lọc `Ưu tiên 1 / 2 / 3` khi đang đứng ở nguồn Ngữ pháp, cập nhật `isSelectedTab` gồm cả `"selectedGrammar"`, đồng bộ `Chỉ chưa nhớ (K)`, `Bỏ khỏi đã chọn`, `Xóa hết`.
     - Dựng mặt trước & mặt sau chuẩn 2 chiều (`Nhật → Việt` & `Việt → Nhật`) với Furigana, `<SpeakBtn>` đọc ví dụ, và thẻ phân biệt nhanh.
3. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Chạy script kiểm tra 232/232 prompt `Việt → Nhật` không chứa ký tự tiếng Nhật lộ đáp án.
   - Kiểm thử Chrome thật trên Desktop (`1280×800`) và Mobile (`390×844`) tại Bài 1, Bài 2, Bài 16: chọn `＋ Flashcard` & `✕ Chưa nhớ` bên `5. Ngữ pháp`, chuyển sang `8. Flashcard` kiểm tra các tab `Ngữ pháp`, `Ngữ pháp đã chọn`, `Ngữ pháp toàn web`, lọc `Ưu tiên 1/2/3`, lọc `Chỉ chưa nhớ`, đổi chiều `Nhật → Việt` ↔ `Việt → Nhật`, phím `Space` / mũi tên, `Bỏ khỏi đã chọn`, `Xóa hết`, `0` lỗi console/page, không tràn ngang.

---

## 7. Kế hoạch Đợt bổ sung (24/12/2026) — Mục “Ôn ngữ pháp” lý thuyết (16 bài)
- **Giai đoạn:** Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa mã nguồn
1. **Ca 1 (BA / PM) & Ca 2 (UI / UX):** Hoàn thành đặc tả & thiết kế UI trong `docs/brief.md` và `docs/design-system.md`.
2. **Ca 3 (Dev) — Xây dựng module lý thuyết chuẩn N5–N4 & UI:**
   - **Bước 3.1 — Kiểm toán 232 mẫu ngữ pháp (`lesson01..16.ts`):**
     - Rà tất cả 232 mẫu ở cả 16 bài về: (a) thông tin chia 4 loại từ (Động từ / Tính từ い / Tính từ な / Danh từ, khẳng định/phủ định, hiện tại/quá khứ, `"không dùng"` cho loại không dùng); (b) đủ 2 câu ví dụ ngắn; (c) mẫu dễ nhầm thực sự từ bảng so sánh.
   - **Bước 3.2 — Module dữ liệu câu hỏi `src/grammar-theory-review.ts`:**
     - Viết `buildLessonTheoryQuestions(lesson)` sắp theo `Ưu tiên 1 → 2 → 3`, tạo đủ Câu 1 (Cách dùng), Câu 2 (Thể đi kèm & chia 4 loại từ đầy đủ), Câu 3 (2 Ví dụ ngắn có Furigana + nghĩa Việt), Câu 4 (So sánh khác biệt — chỉ khi có mẫu dễ nhầm thật sự).
     - Cung cấp hàm phát audio an toàn **chỉ phát MP3 thu sẵn** (`playRecordedExampleMp3(jp)`) dựa vào `src/tts-manifest.json`, tuyệt đối không gọi `window.speechSynthesis`.
   - **Bước 3.3 — Component `GrammarTheoryReviewSection` & gắn vào `src/App.tsx`:**
     - Cập nhật `HOC_SECTIONS` thêm `{ id: "onnguphap", no: "6", label: "Ôn ngữ pháp" }` ngay sau `Ngữ pháp` và trước `Đọc hiểu` (cập nhật số hiển thị `7..10` cho `Đọc hiểu`, `Câu hỏi nhanh`, `Flashcard`, `Hội thoại`; giữ nguyên hoàn toàn `id`, dữ liệu, `localStorage`).
     - Hoàn thiện state `localStorage("nihongo16-grammar-review-marks")`, sắp câu `Chưa nhớ` lên đầu lúc mở trang, `Tráo câu hỏi` (đổi thứ tự + ẩn mọi đáp án + đánh số lại `Câu 1..Y`), `Hiện tất cả / Ẩn tất cả`, thanh tiến độ `Đã nhớ X/Y câu`, ô tìm kiếm theo tên mẫu, nút `Đã nhớ`/`Chưa nhớ`, phím tắt `Space` / `ArrowUp` / `ArrowDown` / `S`, hỗ trợ Furigana + Dark mode.
3. **Ca 4 (QA / QC):**
   - Kiểm tra dữ liệu tất cả 16 bài (`npm run typecheck`, `npm run build`, `git diff --check`, script thống kê 16 bài: số mẫu gốc = số mẫu phần ôn, tổng số câu hỏi, danh sách mẫu bổ sung cách chia).
   - Kiểm thử Chrome thật (Playwright + `vite preview`) trên tất cả **16 bài**, bấm `Tráo câu hỏi` 3 lần liên tiếp ở Bài 1, test `Hiện/Ẩn` từng thẻ & tất cả, đánh dấu `Đã nhớ/Chưa nhớ` + reload xác minh thứ tự `Chưa nhớ` lên đầu & tiến độ `Đã nhớ X/Y`, Dark mode + Mobile `390×844` không tràn ngang, `0` lỗi console/page.

---

## 8. Kế hoạch Đợt bổ sung (24/12/2026 - lần 2) — Nhấn đúp / chạm 2 lần vào khoảng trắng bong bóng hội thoại đọc lại câu
- **Giai đoạn:** Ca 1 & Ca 2 xong — Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa mã nguồn
1. **Ca 3 (Dev) — `src/dialogue-film/DialogueFilmPlayer.tsx` & `src/dialogue-film/dialogue-film.css`:**
   - Thêm xử lý `onDoubleClick` (chuột/desktop) và double-tap thông minh qua `onTouchEnd` (`<= 320ms`, khoảng cách `<= 30px`, khử trùng để không kích hoạt kép với `onDoubleClick`) lên `.dlg-bubble`, bỏ qua khi mục tiêu là `button.chunk`, gọi `replayCurrentLine()`.
   - Bổ sung `user-select: none; touch-action: manipulation;` nhẹ cho `.dlg-bubble` (hoặc chặn selection khi double-click) để không bị bôi đen văn bản hay zoom trang khi chạm đúp trên điện thoại.
2. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật (Playwright) ở Desktop (`dblclick` khoảng trắng `.dlg-bubble` + `dblclick` mobile tap simulation trên Bài 1, Bài 2, Bài 16): xác nhận reset `currentTime = 0` đọc lại đúng câu hiện tại, bấm 1 lần vào cụm `button.chunk` vẫn mở giải thích bình thường và không phát lại nhầm, `0` lỗi console/page.

---

## 9. Kế hoạch Đợt bổ sung (27/12/2026) — Tách tab `Lõi` trong `9. Flashcard` theo từng từ loại
- **Giai đoạn:** Ca 1 & Ca 2 xong — Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa mã nguồn
1. **Ca 3 (Dev) — `src/App.tsx`:**
   - Thêm trường `pos?: VocabPos` vào `FlashCardItem` và gán qua `classifyVocabPos(item, g.title)` ngay trong `buildLessonFlashCards`.
   - Cập nhật `FlashSource`: bỏ `"core"`, thêm `"noun" | "adjective" | "adverb" | "phrase" | "verb"`; đặt state mặc định `useState<FlashSource>("noun")`.
   - Cập nhật `deckBeforeFilter`, bộ đếm số lượng từng loại, và `sourceButtons` để hiển thị đủ `Danh từ (N)`, `Tính từ (N)`, `Trạng từ (N)`, `Câu nói ngắn hay dùng (N)`, `Động từ (N)` thay cho `Lõi (N)`, giữ nguyên tất cả các tab khác và Bài 16 toàn web.
2. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật (Playwright + `vite preview`) trên Bài 1, Bài 2, Bài 16 (Desktop `1280×800` & Mobile `390×844`): xác nhận không còn nút `Lõi`, tab mặc định là `Danh từ`, số thẻ của `Danh từ / Tính từ / Trạng từ / Câu nói ngắn hay dùng / Động từ` khớp chính xác với mục `1. Từ vựng lõi` + `4. Động từ`, lật/trộn/đánh dấu thẻ hoạt động bình thường, không tràn ngang, `0` lỗi console/page.

---

## 10. Kế hoạch Đợt bổ sung (27/12/2026 - lần 2) — Tham chiếu chéo 2 chiều (16 bài) & Phủ 100% Bài 1 trong Đọc hiểu
- **Giai đoạn:** Ca 1 & Ca 2 xong — Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa mã nguồn
1. **Ca 3 (Dev):**
   - **Bước 3.1 — Engine lập chỉ mục & nhận diện từ trong câu (`src/vocab-crossref.ts`):**
     - Xây dựng `buildLessonVocabIndex(lesson)` và `tokenizeTextWithVocab(plainJp, lesson)` dùng chung cho cả 16 bài: tạo từ điển khớp dài nhất trước (*longest-match first*) cho tất cả mục trong `lesson.vocabGroups` + `lesson.verbs` (gồm dạng từ điển, `masu`, `te`, gốc chia động từ/tính từ).
     - Xây dựng `findVocabAppearances(itemIdOrWord, lesson, filmLesson)`: tìm chính xác các câu trong `FILM_LESSONS` và `lesson.readings` chứa từ/động từ đó (lọc theo ranh giới kanji/kana hợp lý để tránh khớp nhầm).
   - **Bước 3.2 — Nâng cấp `ReadingSection`, `VocabSection`, `VerbsSection` trong `src/App.tsx`:**
     - Gỡ `.slice(0, 3)` trong `ReadingSection`; tách đoạn văn `<Furi>` thành các span/button bấm được cho những từ khớp từ vựng/động từ của bài, hiển thị thẻ tra cứu nhanh (`nghĩa + nhóm + SpeakBtn + MarkBtns + ＋ Flashcard`) ngay dưới câu/đoạn đang chọn.
     - Trong `VocabSection` và `VerbsSection`: hiển thị chip `Hội thoại #X` / `Bài đọc #Y` cho các từ có xuất hiện; bấm chip mở popover/card xem ngay câu ngữ cảnh + dịch Việt + nghe âm thanh (ưu tiên MP3 hội thoại thật) hoặc chuyển tab tới mục đó.
   - **Bước 3.3 — Nâng cấp `DialogueFilmPlayer.tsx`:**
     - Trong `.dlg-explain`, đối chiếu `chunk.plain` với `buildLessonVocabIndex` của bài học hiện tại để hiện thêm thẻ liên kết `Từ vựng / Động từ của bài` kèm `＋ Flashcard`.
   - **Bước 3.4 — Mở rộng `LESSON1_READINGS` (`src/lesson1-readings.ts`) đạt mốc 100% phủ Bài 1:**
     - Kiểm kê chính xác `147` từ vựng lõi và `23` động từ còn thiếu ở Bài 1 (Hội thoại + Đọc hiểu 1–3).
     - Viết bổ sung các bài đọc mới (`Bài đọc 4..N`) theo các tình huống trường học tự nhiên (tủ giày – bãi xe – hành lang, thư viện – tìm hiểu – mượn/trả sách, phòng giáo viên – xin phép – nộp bài, hoạt động ngoại khóa/kết bạn) để đưa tổng độ phủ Bài 1 lên **219/219 từ lõi (100%)** và **55/55 động từ (100%)**, kèm bộ câu hỏi hiểu bài & furigana chuẩn.
2. **Ca 4 (QA / QC):**
   - Chạy script kiểm toán độ phủ **Bài 1**: xác minh `219/219` từ vựng lõi và `55/55` động từ xuất hiện trong `Hội thoại + Đọc hiểu`, `0` lỗi furigana.
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật trên Desktop (`1280×800`) & Mobile (`390×844`) cho Bài 1, Bài 2, Bài 16: bấm tra từ trong `7. Đọc hiểu`, bấm chip `Hội thoại / Bài đọc` trong `1. Từ vựng` và `4. Động từ`, bấm cụm `.chunk` trong `10. Hội thoại` thấy liên kết từ bài, `0` lỗi console/page, không tràn ngang.
   - **Bản vá triệt để (28/12/2026):** Bổ sung `htmlRubyToFuri` vào `src/vocab-crossref.ts` (khôi phục chỉ mục cho mọi từ ghép có thẻ `<ruby>` ở cả 16 bài và hiển thị sạch Furigana ở hộp xem nhanh câu hội thoại), kiểm chứng trực tiếp từ `割り箸` Bài 2 (`Hội thoại #25`) trên Chrome, rồi commit và push lên `main`.

---

## 11. Kế hoạch Đợt bổ sung (29/12/2026) — Bộ lọc `Chưa nhớ (K)` cho mọi nhóm thẻ `9. Flashcard`
- **Giai đoạn:** Ca 1 & Ca 2 xong — Chờ User DUYỆT (Chốt chặn 1 & 2) trước khi sửa `src/App.tsx`
1. **Ca 3 (Dev) — `src/App.tsx`:**
   - Mở rộng `unknownInDeckCount` tính trên `deckBeforeFilter` cho **mọi** `FlashSource` (thay vì giới hạn `isSelectedTab`).
   - Mở rộng `deckBase` lọc theo `onlyUnknown` khi `onlyUnknown && unknownInDeckCount > 0` cho mọi nhóm thẻ.
   - Mở rộng `advanceAfterMark`: khi đang bật `onlyUnknown` và bấm `Đã nhớ` ở bất kỳ nhóm nào, giữ nguyên `index` (trượt sang thẻ chưa nhớ tiếp theo không bỏ sót thẻ).
   - Hiển thị nút pill **`Chưa nhớ (K)`** ngay trên thanh công cụ cho **tất cả các nhóm thẻ** (disable nhẹ khi `K === 0`, bật đỏ/amber rõ nét khi đang lọc `onlyUnknown`).
2. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử Chrome thật (Playwright + `vite preview`) trên Bài 1, Bài 2 (`Danh từ`, `Tính từ`, `Trạng từ`, `Câu nói ngắn hay dùng`, `Động từ`, `Ngữ pháp`), Bài 16: xác nhận thấy nút `Chưa nhớ (0)` trên mọi nhóm thẻ; bấm `✕ Chưa nhớ` ở `Trạng từ` → thấy `Chưa nhớ (1)` ngay tại `Trạng từ` → bấm lọc còn `1 thẻ` → bấm `✓ Đã nhớ` → tự thoát về `10 thẻ` (`Chưa nhớ (0)`); kiểm tra `Từ đã chọn`, `0` lỗi console/page, không tràn ngang mobile.

---

## 12. Kế hoạch Đợt bổ sung (31/12/2026) — Sửa triệt để giọng nói, 640 MP3 & bộ phát Hội thoại (16 bài)
- **Giai đoạn:** Ca 1 & Ca 2 xong — Chờ User DUYỆT (Chốt chặn 1, 2 & 3 — tái cấu trúc luồng audio `DialogueFilmPlayer.tsx` + thu lại toàn bộ 640 MP3)
1. **Ca 3 (Dev) — Chuẩn hoá Reading Text & Thu lại toàn bộ 640 MP3 (`scripts/` + `public/assets/dialogue-audio/` + `src/dialogue-film/lessons-data.ts`):**
   - Viết script Python xuất `readingText` cho toàn bộ 640 câu (`16 bài × 4 cảnh × 10 câu`) bằng cách kết hợp `line.h` (furigana theo ngữ cảnh từng chữ kanji) + bộ quy tắc chuẩn hoá số đếm, lượng từ, giờ giấc, ngày tháng, giá tiền, tên ga/địa danh, từ katakana dài, từ nhiều cách đọc (`遅/入/空/飯/一/傘/箸/出/来/着/降/開/分別/熱/間/今日/明日/大人/一人/二人/何/...`), trợ từ `は/へ/を` và ngắt nhịp tự nhiên; xuất log đối chiếu từng câu đã chuẩn hoá.
   - Thu mới 100% cả 640 file MP3 bằng `edge-tts` với tham số đồng nhất:
     - `y` (Yui) → `ja-JP-NanamiNeural` (`rate="-4%"`, `pitch="+0Hz"`, `volume="+0%"`)
     - `r` (Ren) → `ja-JP-KeitaNeural` (`rate="-4%"`, `pitch="+0Hz"`, `volume="+0%"`)
   - Lưu theo đúng quy ước `public/assets/dialogue-audio/bai{NN}-canh{C}-cau{NN}-{yui|ren}.mp3`, kiểm tra từng file hợp lệ (kích thước > 3KB, đọc chính xác thời lượng thật `dur` từ MPEG frames).
   - Cập nhật `audio` và `dur` chính xác cho toàn bộ 640 câu trong `src/dialogue-film/lessons-data.ts` (giữ nguyên `jp`, `h`, `vi`, `emo`, `w`, `s`), sau khi xác minh đủ 640 file mới trên ổ đĩa thì dọn các thư mục tên cũ `bai-01..bai-16/`.
2. **Ca 3 (Dev) — Tái cấu trúc Bộ phát duy nhất trong `src/dialogue-film/DialogueFilmPlayer.tsx` (Chốt 3):**
   - Xoá `fallbackWebAudio` và `AudioBufferSourceNode` gây méo cao độ khi chỉnh tốc độ.
   - Sử dụng duy nhất `HTMLAudioElement` với `preservesPitch = true` (`mozPreservesPitch`, `webkitPreservesPitch`), token huỷ race-condition (`tokenRef`) chặt chẽ khi bấm câu liên tiếp / đổi cảnh / đổi bài.
   - Bỏ `safetyTimer` ngắt câu giữa chừng khi audio đang phát; thay bằng trạng thái tải (`loading` khi `loadstart`/`waiting` vượt >200ms) và retry tự động (tối đa 2 lần, cách nhau ngắn) khi lỗi `error`/stall; nếu retry vẫn thất bại mới dừng và hiện thông báo lỗi kèm nút **Nghe lại**.
   - Đảm bảo Space tạm dừng/tiếp tục đúng vị trí giữa câu (`audio.pause()` / `audio.play()` giữ nguyên `currentTime`), `Shadowing` nghỉ đúng ~2 giây (chỉnh `0–5s`), `Đóng vai` tắt tiếng đúng vai đã chọn. Không dùng `speechSynthesis` ở bất kỳ nhánh nào.
3. **Ca 4 (QA / QC) — Kiểm tra toàn diện 16 bài & Báo cáo duy nhất:**
   - Rà soát script kiểm toán `lessons-data.ts` vs `public/assets/dialogue-audio/*.mp3`: đúng `640/640` file chuẩn tên, `0` file thừa/thiếu, 1 profile MPEG thống nhất toàn cục.
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`, `grep speechSynthesis` trong hội thoại (`0` kết quả).
   - Chạy Playwright trên `vite preview` kiểm chứng tất cả 7 hạng mục: phát liên tục trọn vẹn 1 cảnh mỗi bài (cả 16 bài), spot-check ≥5 câu/bài, bấm đầu/giữa/cuối & 10 lần click nhanh liên tiếp không dính câu cũ, pause/resume giữa câu, đổi tốc độ `0.5x/1x/1.5x` (`preservesPitch = true`), shadowing + role-play + Space, tải lại & chuyển bài giữ nguyên tiến độ, và kiểm thử kịch bản lỗi mạng hiện đúng loading + retry + báo lỗi + nút Nghe lại.
