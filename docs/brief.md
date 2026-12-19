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
