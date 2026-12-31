# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Nâng cấp Bài 2–16 ngang chuẩn Bài 1 (Phim minh họa 16:9, Từ vựng mở rộng, Ngữ pháp & Hội thoại đồng bộ, Audio)

- **Mã dự án:** NIHON-APP-L2-L16-UPGRADE-2026
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Ngày lập:** 16/12/2026

---

## 1. Mục tiêu & Phạm vi

Đưa toàn bộ **Bài 2 đến Bài 16** lên ngang chuẩn **Bài 1** trên cùng một hệ thống, giữ nguyên dữ liệu học tập của người dùng (`Sổ từ`, tiến độ `nihongo16-*`, `bai1-theme`, `hoiThoaiDichViet`), không commit/push trong lượt thực hiện.

### Trong phạm vi (In-Scope)
1. **Hội thoại Bài 2–16 thay SVG bằng 60 ảnh phim minh họa thật 16:9:**
   - Sinh đủ 60 ảnh `.webp` (`public/assets/film/bai-02-canh-1.webp` .. `bai-16-canh-4.webp`) cho 4 cảnh/bài × 15 bài.
   - Giữ nhất quán tạo hình **Yui** (tóc nâu dài, đồng phục thủy thủ cổ xanh đậm thắt nơ đỏ) và **Ren** (tóc đen ngắn, blazer nâu, áo sơ mi trắng, quần kem) theo mẫu `bai-01-canh-1..4.webp`, bối cảnh chi tiết đúng chủ đề, chừa vùng thoáng 35% phía trên khung hình để bong bóng thoại không che mặt.
   - Bật `film-mode` cho toàn bộ Bài 1–16 trong `DialogueFilmPlayer.tsx`; giữ nguyên không cử động miệng, cụm bấm giải thích, `Dịch / Không dịch`, script không tự cuộn, Shadowing, Đóng vai và **100% audio `.mp3` thật** (cấm `speechSynthesis` trong hội thoại).
2. **Mở rộng từ vựng & dọn sạch lỗi văn bản (Bài 2–16 và toàn web):**
   - Mở rộng thêm nhóm từ hay gặp nhất theo tình huống thực tế của từng bài 2–16 (mỗi bài tăng độ phủ lên >= 70% tình huống đời sống N5–N4 của chủ đề; từ ít dùng đưa vào `Tham khảo`; từ trùng bài trước giữ nhãn `Ôn`, không nhân bản thành `Mới`).
   - Sửa toàn bộ câu ví dụ cứng dạng mẫu máy (73 câu như `X は ここです`, `これは X です`...) và kiểm tra loại bỏ mọi lỗi ký tự / furigana toàn web.
3. **Ngữ pháp Bài 2–16 & Bảng so sánh tại chỗ:**
   - Rà xếp toàn bộ mẫu theo `Ưu tiên 1 / 2 / 3`, đảm bảo đúng format 4 dòng gọn (`Tên mẫu`, `Công thức`, `Dùng để` 1 câu ngắn, đúng 2 ví dụ ngắn).
   - Bổ sung các bảng so sánh mẫu dễ lẫn còn thiếu cho Bài 2–16 trong `src/lessons/comparisons.ts`, neo trực tiếp tại vị trí mẫu tương ứng (`InlineComparisonCard`).
4. **Phủ 100% Ngữ pháp Ưu tiên 1 vào Hội thoại & Thu lại `.mp3`:**
   - Sửa hội thoại **Bài 11** để có nguyên dạng `〜ようです`.
   - Sửa/bổ sung các câu thoại còn thiếu nguyên dạng mẫu `Ưu tiên 1` ở Bài 2–16 (như Bài 3 `〜へ行きます`, Bài 9 `〜られる/〜える` rõ ràng, Bài 10 `[Từ để hỏi]+か`, Bài 12 nguyên dạng `〜そうです (nghe nói)`, Bài 15 `〜つもりです`), cập nhật `chunks-data.ts`, và **thu lại `.mp3` thật** bằng Edge TTS Nhật cho mọi câu thoại thay đổi.
5. **Phát âm ngoài hội thoại:**
   - Tạo gói audio `.mp3` thu sẵn (`public/assets/tts/`) cho đầu mục **Từ vựng & Động từ của cả 16 bài** (dự kiến ~1.677+ đầu mục) và nối vào `SpeakBtn` / `speech.ts` (ưu tiên phát `.mp3` thu sẵn nếu khớp trong manifest, fallback `speechSynthesis` cho câu ví dụ dài / phần chưa thu). Ghi rõ trong báo cáo phần nào phát `.mp3` thu sẵn, phần nào còn giọng máy.

### Ngoài phạm vi (Out-of-Scope)
- Không sửa đổi logic/khóa `localStorage` của Sổ từ cá nhân, tiến độ nhớ từ, cài đặt Furigana/Dark mode.
- Không làm sách bài tập; không commit hoặc push Git.

---

## 2. Tiêu chí nghiệm thu (Acceptance Criteria)
1. `npm run typecheck`, `npm run build`, `git diff --check` **PASS**.
2. Kiểm tra Chrome thật ở **Bài 2, Bài 11, Bài 16** trên Desktop (`1280×800`) & Mobile (`390×844`):
   - `0` lỗi console / page error, Mobile không tràn ngang (`overflowX = false`).
   - Hội thoại Bài 2–16 dùng ảnh phim `.webp` thật (`img.complete && naturalWidth > 0`), bong bóng nằm trên đầu nhân vật không che mặt, `Dịch / Không dịch` hoạt động, script không tự cuộn, audio `.mp3` trả HTTP `200`.
3. `100%` mẫu Ngữ pháp Ưu tiên 1 ở mọi bài 1–16 xuất hiện trong hội thoại bài đó (đặc biệt Bài 11 có `〜ようです`), có bảng đối chiếu câu số mấy.
4. Xuất file `full-web-noi-dung-danh-gia.md` mới nhất phản ánh dữ liệu sau nâng cấp + ảnh chụp màn hình Hội thoại Bài 2 và Bài 16 Desktop & Mobile.

---

## 3. Đợt bổ sung (17/12/2026) — Sửa nút `Bỏ đánh dấu` & Thêm nút `Xóa hết` ở phần `Flashcard`
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. **Sửa hành vi nút `Bỏ đánh dấu` dưới thẻ Flashcard:**
     - Khi đang mở tab **`Từ đã chọn`** hoặc **`Kanji đã chọn`**: bấm gỡ thẻ đang xem khỏi danh sách đã chọn (`selectedVocabIds` / `selectedKanjiChars` lưu trong `nihongo16-selected-vocab` / `nihongo16-selected-kanji`) — và nếu thẻ đang có trạng thái `Đã nhớ / Chưa nhớ` thì hỗ trợ bỏ đánh dấu nhớ riêng khi cần.
     - Khi đang mở các tab khác (`Tất cả`, `Lõi`, `Tham khảo`, `Chưa nhớ`, `toàn web`): bấm `Bỏ đánh dấu` sẽ xóa trạng thái nhớ (`setMark(current.id, null)`). Khi thẻ đang `Chưa đánh dấu` (không có gì để bỏ), vô hiệu hóa/làm mờ nút `Bỏ đánh dấu` để tránh cảm giác bấm không phản hồi.
  2. **Thêm nút chức năng `Xóa hết` cho 3 bộ thẻ (`Từ đã chọn`, `Kanji đã chọn`, `Chưa nhớ`):**
     - Hiển thị nút `Xóa hết` trên thanh công cụ Flashcard khi đang mở 1 trong các bộ `Từ đã chọn`, `Kanji đã chọn`, `Chưa nhớ` (hoặc `Chưa nhớ toàn web` ở Bài 16) và bộ đó có tối thiểu 1 thẻ.
     - Phạm vi xóa đúng bộ đang mở trong bài hiện tại (riêng `Chưa nhớ toàn web` ở Bài 16 xóa toàn bộ nhãn `unknown` trên toàn web), không ảnh hưởng dữ liệu của các bài khác hay `Sổ từ của tôi`.
     - Có bước xác nhận nhẹ 2 lần bấm ngay trên nút (`Xóa hết` → `Xác nhận xóa (N)?` trong 3,5 giây) để tránh bấm nhầm.

---

## 4. Đợt bổ sung (19/12/2026) — Tách mục riêng `Động từ đã chọn` trong `Flashcard`
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. **Tách `Động từ đã chọn` thành mục riêng (`selectedVerb`) trong tab `8. Flashcard`:**
     - `Từ đã chọn` (`selectedVocab`) chỉ hiển thị thẻ loại `vocab` (`c.kind === "vocab"`) đã chọn.
     - `Động từ đã chọn` (`selectedVerb`) hiển thị thẻ loại `verb` (`c.kind === "verb"`) đã chọn từ mục `4. Động từ` (mỗi thẻ khi lật vẫn giữ nguyên phần `Cấu trúc · Nhóm · Thể ます/て/た/ない · Trợ từ · Ví dụ`).
     - Giữ nguyên khóa lưu `localStorage("nihongo16-selected-vocab")` để tương thích 100% các động từ người dùng đã chọn trước đó (tự động tách sang `Động từ đã chọn` không mất dữ liệu).
  2. **Đồng bộ đầy đủ chức năng `Bỏ khỏi đã chọn` & `Xóa hết` cho `Động từ đã chọn`:**
     - `Bỏ khỏi đã chọn` dưới chân thẻ gỡ đúng động từ đang xem khỏi `selectedVocabIds`.
     - `Xóa hết` (xác nhận 2 bước) khi đứng ở tab `Động từ đã chọn` chỉ xóa toàn bộ động từ đã chọn của bài hiện tại, không ảnh hưởng `Từ đã chọn` hay các bài khác.
     - Cập nhật câu hướng dẫn trống riêng cho `Từ đã chọn` và `Động từ đã chọn`.

---

## 5. Đợt bổ sung (19/12/2026 - lần 2) — Bỏ mục `Chưa nhớ` chung, đưa từ chưa nhớ về ôn ngay trong từng mục đã chọn
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. **Xóa mục `Chưa nhớ` chung trong `8. Flashcard`:**
     - Gỡ pill `Chưa nhớ (N)` (và `Chưa nhớ toàn web (N)` ở Bài 16) khỏi `sourceButtons` để không còn gom lẫn Từ vựng, Động từ, Kanji vào một chỗ chung.
     - Giữ nguyên bộ đếm tiến độ tổng `Đã nhớ X / Chưa nhớ Y` ở đầu bài học (`localStorage("nihongo16-marks")`).
  2. **Tự động đưa thẻ `Chưa nhớ` về ôn ngay trong đúng mục tương ứng:**
     - **`Từ đã chọn` (`selectedVocab`):** hiển thị mọi thẻ `vocab` (cả `Từ vựng lõi` lẫn `Tham khảo`) có `selectedVocabIds.has(id)` **hoặc** `marks[id] === "unknown"`.
     - **`Động từ đã chọn` (`selectedVerb`):** hiển thị mọi thẻ `verb` có `selectedVocabIds.has(id)` **hoặc** `marks[id] === "unknown"`.
     - **`Kanji đã chọn` (`selectedKanji`):** hiển thị mọi thẻ `kanji` có `selectedKanjiChars.has(kanjiCompoundKey(...))` **hoặc** `marks[id] === "unknown"`. Gắn thêm nút đánh dấu `✓ Đã nhớ / ✕ Chưa nhớ` (`MarkBtns`) ở từng dòng từ ghép trong `3. Kanji` (`KanjiCard`) để người học bấm `✕ Chưa nhớ` bên Kanji cũng tự vào `Kanji đã chọn`.
  3. **Hành vi ôn, lọc & gỡ trong từng mục (`Từ đã chọn` / `Động từ đã chọn` / `Kanji đã chọn`):**
     - Thêm nút lọc nhanh **`Chỉ chưa nhớ (K)`** trên thanh công cụ khi đang ở một trong 3 tab trên (cho phép ôn toàn bộ tab hoặc lọc riêng các thẻ đang `Chưa nhớ` của đúng mục đó).
     - Khi bấm `✓ Đã nhớ` trên một thẻ trong 3 tab này: nếu thẻ đó vào tab qua `Chưa nhớ` (không bấm `＋ Flashcard` trước đó) thì tự động rời danh sách khi chuyển sang `Đã nhớ`; nếu được chọn qua `＋ Flashcard` thì vẫn giữ lại với trạng thái `Đã nhớ`.
     - Khi bấm **`Bỏ khỏi đã chọn`** hoặc **`Xóa hết`** (2 bước xác nhận): xóa cả trạng thái chọn (`selectedVocabIds`/`selectedKanjiChars`) lẫn nhãn `"unknown"` của các thẻ trong bộ đang mở để bảo đảm thẻ luôn biến mất ngay lập tức và sạch hoàn toàn khỏi danh sách ôn.

---

## 6. Đợt bổ sung (21/12/2026) — Phím tắt ngầm `R` phát lại từ đầu câu thoại đang nói (16 bài)
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. Trong trình phát hội thoại dùng chung cho toàn bộ **16 bài** (`DialogueFilmPlayer.tsx`), khi nhấn phím **`R`** (`e.code === "KeyR"`, không kèm `Ctrl`/`Meta`/`Alt` để giữ nguyên `Ctrl+R` tải lại trang, và bỏ qua khi đang gõ trong `INPUT`/`TEXTAREA`/`SELECT`/vùng nhập liệu):
     - Hủy âm thanh hoặc khoảng nghỉ hiện tại của câu đang nói (`stateRef.current.idx`) và **phát lại câu đó từ đầu (`0.0s`)**.
     - Nếu đang phát/tạm dừng theo mạch hội thoại liên tục (`playFrom`), phát lại xong câu hiện tại sẽ tiếp tục sang câu kế tiếp như bình thường; nếu đang nghe lẻ 1 câu (`playSingle`), chỉ phát lại câu đó.
     - Không xử lý sự kiện giữ phím lặp (`!e.repeat`).
  2. **Làm ngầm 100%:** không thêm nút bấm, biểu tượng hay dòng chữ mô tả phím tắt `R` lên màn hình.
  3. Hoàn thiện & kiểm thử xong tự động commit và push thẳng lên nhánh `main` theo yêu cầu.

---

## 7. Đợt bổ sung (22/12/2026) — Flashcard Ngữ pháp 2 chiều trong mục `8. Flashcard` (16 bài)
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. **Tích hợp bộ thẻ Ngữ pháp vào `8. Flashcard` (`Flashcards` trong `src/App.tsx`):**
     - Thêm nguồn thẻ **`Ngữ pháp (N)`** (`grammar`) và **`Ngữ pháp đã chọn (N)`** (`selectedGrammar`) ngay trong hàng nút chọn bộ thẻ của `8. Flashcard` (áp dụng cho cả **16 bài**).
     - Tại **Bài 16**, bổ sung thêm nguồn **`Ngữ pháp toàn web (N)`** (`webGrammar`) gộp các mẫu ngữ pháp không trùng lặp của cả 16 bài (theo `grammarCanonicalKey`), hiển thị kèm nhãn bài nguồn.
     - **Bộ lọc `Ưu tiên` ngay trong Flashcard:** Khi đang chọn một nguồn Ngữ pháp (`grammar`, `selectedGrammar`, hoặc `webGrammar`), hiển thị thêm hàng nút lọc **`Tất cả / Ưu tiên 1 / Ưu tiên 2 / Ưu tiên 3`** (chỉ hiện các mức có ít nhất 1 thẻ trong bộ hiện tại).
  2. **Đồng bộ chọn & đánh dấu ở `5. Ngữ pháp` (`GrammarSection`):**
     - Trên header mỗi thẻ mẫu trong `5. Ngữ pháp`, bổ sung nút **`✓ Đã nhớ / ✕ Chưa nhớ`** (`MarkBtns`) và nút **`＋ Flashcard` / `Đã thêm`** (`toggleSelectedVocab(g.id)`, tái sử dụng cùng cơ chế lưu an toàn trên `nihongo16-selected-vocab` và `nihongo16-marks` — đã xác nhận 232 `g.id` không trùng bất kỳ ID từ vựng/động từ nào và không ảnh hưởng bộ đếm `knownCount/unknownCount` của `lesson.allWords`).
     - Tab **`Ngữ pháp đã chọn`** tự động gom các mẫu ngữ pháp trong bài có `＋ Flashcard` **hoặc** đang đánh dấu `✕ Chưa nhớ` (`marks[g.id] === "unknown"`), giữ đồng nhất toàn bộ trải nghiệm: nút lọc **`Chỉ chưa nhớ (K)`**, **`Bỏ khỏi đã chọn`** (gỡ cả chọn lẫn nhãn `unknown`), **`Xóa hết`** (2 bước xác nhận), và tự động rời tab khi chuyển từ `Chưa nhớ` sang `Đã nhớ` nếu không ghim `＋ Flashcard`.
  3. **Nội dung 2 chiều `Nhật → Việt` và `Việt → Nhật` trên thẻ Ngữ pháp (`grammar`):**
     - **Chiều `Nhật → Việt`:**
       - *Mặt trước:* Nhãn `Ưu tiên 1/2/3` (nếu có) + tên cấu trúc tiếng Nhật (`g.title`, hỗ trợ bật/tắt Furigana) + **công thức nối** (`g.formula`).
       - *Mặt sau:* Ý nghĩa/cách dùng tiếng Việt (`g.useVi`), khối tên mẫu + công thức nhắc lại + nút nghe câu ví dụ 1, tối đa 2 ví dụ (`jp` có `<Furi>` + `vi` + `<SpeakBtn>`), và khối **Phân biệt nhanh** (nếu mẫu khớp với bảng trong `lesson.comparisonTables`, trích ngắn `whenToUse` / `difference` của mẫu đó và liệt kê các mẫu dễ nhầm cùng nhóm).
     - **Chiều `Việt → Nhật`:**
       - *Mặt trước:* Nhãn `Ưu tiên 1/2/3` + **mô tả cách dùng tiếng Việt sạch không lộ tiếng Nhật** (chuẩn hóa bỏ/diễn giải sạch mọi ký tự Nhật trong 22 mục `useVi` chứa kana/kanji, ví dụ *"Cách nói không muốn làm hành động gì đó (dạng phủ định mong muốn)"*) + **nghĩa tiếng Việt của 1 ví dụ gợi ý** (`examples[0].vi`, ẩn phần tiếng Nhật để tự suy luận ra cấu trúc).
       - *Mặt sau:* Đáp án tiếng Nhật (**tên cấu trúc + công thức nối**) + giải nghĩa đầy đủ + tối đa 2 ví dụ có Furigana & `<SpeakBtn>` + khối **Phân biệt nhanh** (nếu có).
     - *Âm thanh:* Nút `<SpeakBtn>` trên thẻ ngữ pháp đọc **câu ví dụ mẫu** của cấu trúc đó (tên cấu trúc dùng `<Furi>` rõ nét, tránh máy đọc sai dấu `〜`).
     - *Phím tắt:* Giữ nguyên toàn bộ phím tắt Flashcard hiện có (`Space` lật thẻ, `←`/`→` chuyển thẻ, `↑`/`2` Đã nhớ, `↓`/`1` Chưa nhớ).

---

## 8. Đợt bổ sung (24/12/2026) — Mục “Ôn ngữ pháp” lý thuyết trong cả 16 bài
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Mục tiêu & Phạm vi (100% lý thuyết, 0% bài tập):**
  1. **Vị trí trên thanh mục lục bên trái (`HOC_SECTIONS` trong `src/App.tsx`):**
     - Bổ sung mục **`Ôn ngữ pháp`** (`id: "onnguphap"`) vào mỗi bài học (`1–16`), đặt ngay sau **`Ngữ pháp`** và trước **`Đọc hiểu`** (tịnh tiến số hiển thị `6. Ôn ngữ pháp`, `7. Đọc hiểu`, `8. Câu hỏi nhanh`, `9. Flashcard`, `10. Hội thoại`; giữ nguyên hoàn toàn `id`, tên, dữ liệu và tiến độ mọi mục cũ).
  2. **Nguồn dữ liệu & Thứ tự ưu tiên:**
     - Lấy trọn vẹn **232 mục ngữ pháp** hiện có trên cả **16 bài** (`lesson.grammar`), **không tự thêm mẫu ngoài bài**, **không bỏ sót mẫu nào**, **không sửa nội dung ngữ pháp gốc** trong `src/lessons/lesson01..16.ts` và `src/data.ts`.
     - Mặc định sắp theo **`Ưu tiên 1` → `Ưu tiên 2` → `Ưu tiên 3`** (giữ thứ tự tương đối trong từng mức ưu tiên); riêng các câu đang gắn nhãn **`Chưa nhớ`** sẽ tự động được **đưa lên đầu danh sách** ở lần mở trang sau.
  3. **Cấu trúc câu hỏi lý thuyết cho mỗi mẫu (đánh số `Câu 1, Câu 2, Câu 3...`):**
     - **Câu hỏi cách dùng:** `“[Tên mẫu] dùng để làm gì?”` → 1 câu tiếng Việt ngắn nêu rõ chức năng & sắc thái (từ `useVi`).
     - **Câu hỏi thể đi kèm & cách chia:** `“[Tên mẫu] đi với thể nào? Cách chia ra sao?”` → trình bày đủ 4 loại từ (**Động từ**, **Tính từ い**, **Tính từ な**, **Danh từ**), có dạng khẳng định / phủ định / hiện tại / quá khứ khi mẫu áp dụng; loại từ không áp dụng ghi rõ **`không dùng`**, không để trống. Với các mẫu gốc chỉ ghi công thức tóm tắt, bổ sung đầy đủ kiến thức chia chuẩn N5–N4 ở lớp hiển thị ôn tập (`src/grammar-theory-review.ts`) và kê danh sách rõ ràng trong báo cáo cuối.
     - **Câu hỏi ví dụ:** `“Cho ví dụ dùng [Tên mẫu].”` → đúng **2 câu ví dụ ngắn** đời sống từ dữ liệu mẫu (`examples.slice(0, 2)`), hiển thị Furigana (theo công tắc chung của web) và dịch tiếng Việt ngay dưới. *(Trong trường hợp hiếm mẫu gốc chỉ có 1 ví dụ, giữ/bổ sung đủ 2 câu ngắn tự nhiên cùng mức.)*
     - **Câu hỏi dễ nhầm (chỉ tạo khi mẫu có mẫu dễ nhầm thật sự):** `“[Tên mẫu] khác [mẫu dễ nhầm] ở điểm nào?”` → 1–2 câu ngắn nêu điểm khác cốt lõi (trích từ `lesson.comparisonTables` / `COMPARISON_TABLES` hoặc cặp đối chiếu thực sự).
  4. **Tương tác, Trạng thái & Ràng buộc cứng:**
     - **Tuyệt đối không bài tập** dưới mọi hình thức (không điền chỗ trống, không trắc nghiệm, không dịch câu, không chấm điểm).
     - **Không dùng `window.speechSynthesis` (giọng đọc máy) trong phần này:** chỉ hiển thị nút nghe ví dụ ở câu nào có file MP3 thu sẵn thật trong `src/tts-manifest.json` (bản kiểm tra trước cho thấy 1/464 ví dụ có MP3 thu sẵn — 463 câu còn lại ẩn nút nghe theo đúng ràng buộc).
     - Mỗi câu hỏi là 1 thẻ đóng/mở riêng (mặc định chỉ hiện câu hỏi, bấm vào thẻ hoặc nút `Hiện đáp án` để mở/đóng).
     - Thanh đầu trang gồm: bộ đếm + thanh tiến độ **`Đã nhớ X/Y câu`**, ô tìm kiếm theo tên mẫu ngữ pháp trong bài, nút **`Tráo câu hỏi`** (xáo trộn toàn bộ câu hỏi trong bài, tự ẩn toàn bộ đáp án đang mở, đánh số lại `Câu 1, Câu 2...`; bấm nhiều lần phải đổi mới mỗi lần), nút **`Hiện tất cả đáp án / Ẩn tất cả đáp án`**.
     - Nút **`Đã nhớ`** và **`Chưa nhớ`** lưu riêng theo `localStorage("nihongo16-grammar-review-marks")` (theo từng `lesson.id` + `question.id`), không đụng `nihongo16-marks` / `Sổ từ` / `Flashcard`; câu `Chưa nhớ` có viền amber và lên đầu khi mở lại trang, câu `Đã nhớ` mờ đi (`opacity-60`) nhưng không xóa.
     - Phím tắt: `Space` hiện/ẩn đáp án thẻ đang chọn, `ArrowUp` / `ArrowDown` chuyển thẻ đang chọn, `S` tráo câu hỏi.
     - Tối giản chữ hướng dẫn; dùng màu sắc chuẩn web (`#123a5c`, `#0e7c7b`, `#e8930c`, `#eef3f7`) + Dark mode, responsive không tràn ngang mobile.

---

## 9. Đợt bổ sung (24/12/2026 - lần 2) — Nhấn đúp / chạm hai lần vào khoảng trắng bong bóng hội thoại để đọc lại câu đó (16 bài)
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. Trong `DialogueFilmPlayer.tsx` (dùng chung cho cả **16 bài** ở mục `10. Hội thoại` và tab `Hội thoại`), khi người dùng **nhấn đúp chuột (`dblclick`)** trên máy tính hoặc **chạm hai lần liên tiếp (`double-tap` trong `<= 320ms`, khoảng cách `<= 30px`)** trên màn hình cảm ứng vào **vùng khoảng trắng của bong bóng hội thoại (`.dlg-bubble`)** — không bấm trúng các nút cụm từ bấm giải thích (`button.chunk`):
     - Gọi lại hàm phát lại câu hiện tại (`replayCurrentLine()`): hủy đoạn audio/khoảng nghỉ hiện tại của câu đó và **phát lại đúng câu đang hiển thị từ đầu (`0.0s`)** bằng file MP3 thật.
     - Nếu đang phát/tạm dừng theo mạch hội thoại liên tục, phát xong câu đó tiếp tục sang câu sau như bình thường; nếu đang dừng hoặc xem tĩnh câu đó, đọc lại 1 câu đó.
  2. Chặn bôi đen chữ ngoài ý muốn khi nhấp đúp và chặn zoom trang khi double-tap vào `.dlg-bubble`, vẫn giữ nguyên chức năng bấm 1 lần vào từng cụm `button.chunk` để xem giải thích, phím tắt `R` và không thêm chữ/nút thừa trên giao diện.

---

## 10. Đợt bổ sung (27/12/2026) — Tách tab `Lõi` trong `9. Flashcard` theo từng từ loại (16 bài)
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. Bỏ nút/nguồn tổng hợp **`Lõi (N)`** (`core`) trong `9. Flashcard` (`Flashcards` ở `src/App.tsx`) trên cả **16 bài**.
  2. Thay thế bằng **5 nút theo đúng từng từ loại**:
     - **`Danh từ (N)`** (`noun`) — chỉ lấy các từ trong `Từ vựng lõi` (`layer !== "reference"`) phân loại là `noun` bởi `classifyVocabPos(item, groupTitle)`.
     - **`Tính từ (N)`** (`adjective`) — chỉ lấy các từ trong `Từ vựng lõi` phân loại là `adjective`.
     - **`Trạng từ (N)`** (`adverb`) — chỉ lấy các từ trong `Từ vựng lõi` phân loại là `adverb`.
     - **`Câu nói ngắn hay dùng (N)`** (`phrase`) — chỉ lấy các từ trong `Từ vựng lõi` phân loại là `phrase`.
     - **`Động từ (N)`** (`verb`) — lấy toàn bộ động từ của bài (`c.kind === "verb"`, khớp mục `4. Động từ`).
  3. **Tab mặc định:** Khi vừa mở `9. Flashcard`, mặc định chọn **`Danh từ`** (`"noun"`).
  4. **Giữ nguyên toàn bộ phần còn lại:** Không thay đổi **`Tất cả (N)`**, **`Tham khảo (N)`**, **`Ngữ pháp (N)`**, **`Từ đã chọn (N)`**, **`Động từ đã chọn (N)`**, **`Kanji đã chọn (N)`**, **`Ngữ pháp đã chọn (N)`**, các tab toàn web ở Bài 16 (`Hỗn hợp toàn web`, `Kanji toàn web`, `Ngữ pháp toàn web`, `Đã gắn sao toàn web`), khóa `localStorage`, hay thao tác thẻ/phím tắt.

---

## 11. Đợt bổ sung (27/12/2026 - lần 2) — Hệ thống Tham chiếu chéo 2 chiều (16 bài) & Phủ 100% Từ vựng/Động từ vào Đọc hiểu (Mốc chuẩn Bài 1)
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Mục tiêu & Phạm vi:**
  1. **Mảng A — Tham chiếu chéo 2 chiều trên giao diện (chạy tự động cho toàn bộ 16 bài):**
     - **Từ `7. Đọc hiểu` (`ReadingSection`) → tra ngược về `Từ vựng / Động từ`:** Tự động phân tích từng câu trong đoạn đọc hiểu (`paragraphs`) dựa trên bộ từ vựng (`Từ vựng lõi`, `Tham khảo`) và động từ của bài học hiện tại (khớp cả nguyên dạng, furigana, thể `ます/て/た/ない`, gốc kanji). Các từ nhận diện được sẽ bấm trực tiếp ngay trên văn bản để mở **Thẻ tra cứu ngữ cảnh** ngay dưới đoạn văn gồm: chữ Nhật + Furigana, nghĩa tiếng Việt, nhãn nguồn (`Từ vựng lõi` / `Tham khảo` / `Động từ` + nhóm/thể chia), nút nghe `<SpeakBtn>`, nút `＋ Flashcard` (`toggleSelectedVocab`) và `✓ Đã nhớ / ✕ Chưa nhớ` (`MarkBtns`).
     - **Từ `1. Từ vựng lõi`, `2. Tham khảo`, `4. Động từ` → tham chiếu sang `Hội thoại` & `Đọc hiểu`:** Tự động lập chỉ mục cho mỗi từ/động từ xem xuất hiện ở câu nào trong `10. Hội thoại` (`FILM_LESSONS`) và `7. Đọc hiểu` (`lesson.readings`), hiển thị các chip nhỏ gọn ngay trên từng mục từ (vd `Hội thoại #5`, `Bài đọc 2`). Bấm vào chip mở khung xem nhanh câu ngữ cảnh có `<Furi>`, dịch tiếng Việt, nút nghe (phát MP3 thật nếu là câu hội thoại; `SpeakBtn` nếu là bài đọc) và nút nhảy thẳng tới tab `Đọc hiểu` / `Hội thoại` tương ứng.
     - **Từ `10. Hội thoại` (`DialogueFilmPlayer.tsx`) → liên kết về `Từ vựng / Động từ` của bài:** Trong bảng giải thích `.dlg-explain` khi bấm cụm từ, tự động hiện các thẻ từ vựng/động từ của bài khớp trong cụm kèm nút `＋ Flashcard` đồng bộ trực tiếp.
  2. **Mảng B — Phủ 100% Từ vựng lõi & Động từ trong ngữ cảnh cho Bài 1 làm mốc chuẩn (`src/lesson1-readings.ts` & bỏ giới hạn 3 bài đọc trong `ReadingSection`):**
     - Giữ nguyên toàn bộ **40 câu Hội thoại & MP3** đã thu âm ổn định và **3 bài đọc gốc** của Bài 1.
     - Bỏ `.slice(0, 3)` trong `ReadingSection` (`src/App.tsx`) để hiển thị toàn bộ bài đọc của từng bài.
     - Bổ sung các bài đọc mở rộng tự nhiên theo chủ đề Trường học ngay trong `LESSON1_READINGS` (`Bài đọc 4, 5, 6...`, kèm đủ câu hỏi hiểu bài & furigana chuẩn) để đưa độ phủ thực tế tại **Bài 1** từ **33% từ lõi / 58% động từ** lên **100% (219/219 từ vựng lõi và 55/55 động từ)** xuất hiện trong Hội thoại hoặc Đọc hiểu.
     - Giữ nguyên toàn bộ dữ liệu tiến độ, `Sổ từ`, `Flashcard`, `Ôn ngữ pháp`, `localStorage`.
     - **Bản vá triệt để (28/12/2026):** Chuyển đổi `<ruby>...<rt>...</rt></ruby>` trong `line.h` của Hội thoại 16 bài về định dạng `《...》` (`htmlRubyToFuri`) để nhận diện đầy đủ mọi từ ghép nhiều chữ (như `割り箸` tại Bài 2 Câu 25) và hiển thị sạch Furigana trên khung xem nhanh.

---

## 12. Đợt bổ sung (29/12/2026) — Mục lọc `Chưa nhớ (K)` ngay trong mọi nhóm thẻ `9. Flashcard` (16 bài)
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1 & 2)
- **Yêu cầu nghiệp vụ:**
  1. Mở rộng bộ lọc **`Chưa nhớ (K)`** (đến nay mới chỉ có ở 4 tab `* đã chọn`) cho **tất cả mọi nhóm thẻ** trong `9. Flashcard` trên cả 16 bài: `Tất cả`, `Danh từ`, `Tính từ`, `Trạng từ`, `Câu nói ngắn hay dùng`, `Động từ`, `Tham khảo`, `Ngữ pháp`, `Từ đã chọn`, `Động từ đã chọn`, `Kanji đã chọn`, `Ngữ pháp đã chọn`, và các tab toàn web ở Bài 16 (`Hỗn hợp toàn web`, `Kanji toàn web`, `Ngữ pháp toàn web`, `Đã gắn sao toàn web`).
  2. Khi người học bấm **`✕ Chưa nhớ`** (hoặc phím `↓`/`1`) ở bất kỳ nhóm thẻ nào (ví dụ `Trạng từ (10)`):
     - Số đếm trên nút **`Chưa nhớ (K)`** ngay tại thanh công cụ của đúng nhóm thẻ đó tăng lên tức thì theo số thẻ trong nhóm đang mang nhãn `marks[id] === "unknown"`.
     - Bấm vào nút **`Chưa nhớ (K)`** để lọc chỉ ôn các thẻ chưa nhớ của chính nhóm thẻ đó (bấm lại để quay về toàn bộ nhóm).
     - Khi đang bật lọc `Chưa nhớ (K)` và bấm **`✓ Đã nhớ`**, thẻ vừa nhớ tự động rời khỏi danh sách `Chưa nhớ` mà không nhảy cóc thẻ tiếp theo; khi hết thẻ chưa nhớ (`K === 0`), bộ lọc tự tắt trả về danh sách bình thường của nhóm.
  3. Giữ nguyên hành vi nút `Xóa hết` và `Bỏ khỏi đã chọn` chỉ dành cho 4 tab `* đã chọn`, và giữ nguyên toàn bộ `localStorage` cũ (`nihongo16-marks`, `nihongo16-selected-vocab`, `nihongo16-selected-kanji`).

---

## 13. Đợt bổ sung (31/12/2026) — Chuẩn hoá giọng nói, file MP3 và bộ phát Hội thoại (16 bài)
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1, 2 & 3)
- **Vấn đề hiện tại được kiểm kê từ source thật:**
  1. **640 file MP3 hiện có không đồng nhất:** Dù `16 bài × 4 cảnh × 10 câu = 640 câu` đều có file tương ứng, kiểm tra MPEG frame cho thấy lẫn tới **4 profile mã hoá/tốc độ khác nhau** (`302`, `91`, `243`, `4` file), tạo cảm giác cùng một nhân vật bị đổi giọng giữa các câu/bài, và toàn bộ dùng tên cũ `bai-XX/canh-Y-cau-ZZ.mp3`.
  2. **Lỗi bộ phát (`src/dialogue-film/DialogueFilmPlayer.tsx`):**
     - `safetyTimer` ngắt cứng câu ở `(line.dur || 4) / speed + 2.5s`, gây cắt dở câu nếu tải mạng chậm hoặc ước lượng `dur` ngắn hơn thực tế.
     - `fallbackWebAudio` dùng Web Audio `AudioBufferSourceNode.playbackRate`, làm **méo cao độ** khi đổi tốc độ `0.5x–1.5x`.
     - `el.onerror` không có trạng thái `"Đang tải âm thanh..."`, không tự thử lại khi lỗi mạng và bỏ qua thẳng sang câu kế tiếp, gây cảm giác bấm nghe bị im hoặc nhảy cóc câu.
  3. **Cách đọc chữ Kanji/số đếm khi thu TTS:** Các câu hội thoại có chữ nhiều cách đọc (`遅/入/空/飯/一/傘/箸/出/来/着/降/開/分別/熱/間`, số giờ, ngày tháng, lượng từ, giá tiền, tên ga, katakana dài, trợ từ `は`/`へ`/`を`) cần bản text đọc chuẩn hoá theo ngữ cảnh `line.h` trước khi thu âm.
- **Yêu cầu nghiệp vụ bắt buộc:**
  1. **Bảng nhân vật → giọng cố định toàn web (16 bài):**
     - Chỉ có 2 nhân vật trong `FILM_LESSONS` (không có nhân vật phụ):
       - **Yui (`w: "y"`):** `ja-JP-NanamiNeural` (Nữ trẻ, nhẹ nhàng, thân thiện — 1 giọng duy nhất).
       - **Ren (`w: "r"`):** `ja-JP-KeitaNeural` (Nam trẻ, rõ ràng, thân thiện — 1 giọng duy nhất).
     - Thu bằng cùng dịch vụ (`edge-tts`), cùng tham số cố định (`rate: -4%`, `pitch: +0Hz`, `volume: +0%`).
  2. **Chuẩn hoá Reading Text trước khi thu & đặt tên file chuẩn:**
     - Tạo bản **Reading Text** riêng cho từng câu từ dữ liệu `line.jp` + ngữ cảnh furigana `line.h` (bộ chuẩn hoá từ điển + ruby + trợ từ/số đếm/lượng từ/giờ/tiền/ga tàu/katakana/dấu ngắt ý), **giữ nguyên 100%** script hiển thị (`jp`, `h`, `vi`), khung cảnh và bong bóng.
     - Quy ước tên file cố định cho toàn bộ 640 câu: `public/assets/dialogue-audio/bai{NN}-canh{C}-cau{NN}-{nhanvat}.mp3` (ví dụ `bai01-canh1-cau01-yui.mp3`), cập nhật khớp `line.audio` và `line.dur` thật (đọc trực tiếp từ MPEG frames) trong `src/dialogue-film/lessons-data.ts`.
  3. **Một bộ phát duy nhất, cấm `speechSynthesis` trong Hội thoại:**
     - Dùng thuần `HTMLAudioElement` (`preservesPitch = true`), xoá bỏ `fallbackWebAudio` (tránh méo tiếng) và bỏ timeout cắt ngang câu đang phát.
     - Tự động thử lại khi lỗi tải (tối đa 2 lần thử lại), hiển thị trạng thái tải rõ ràng khi tải chậm và khung báo lỗi + nút **Nghe lại** nếu vẫn lỗi (tuyệt đối không fallback `speechSynthesis` hay im lặng nhảy câu).
     - Đảm bảo bấm câu lẻ, bấm nhanh liên tục 10 lần, đổi cảnh/bài, tạm dừng/nghe tiếp giữa câu, tốc độ `0.5x–1.5x`, Spacebar, Shadowing (~2s chỉnh được), Đóng vai tắt đúng vai.
  4. **Giữ nguyên toàn bộ dữ liệu học & `localStorage` cũ.**
