# DESIGN SYSTEM & KIẾN TRÚC GIAO DIỆN 16 BÀI — NIHON-APP

- **Mã dự án:** NIHON-APP-16-LESSONS-2026
- **Giai đoạn:** Ca 2 (UI / UX & Kiến trúc Dữ liệu)
- **Ngày lập:** 15/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

---

## 1. Hệ thống Màu sắc & Theme (`src/theme.css`)

Tuân thủ tuyệt đối bảng màu đã chốt, không tự chọn màu ngoài:

### Chế độ Sáng (Light Mode — `:root`)
- `--bg`: `#eef3f7` (Nền chính)
- `--surface`: `#ffffff` (Thẻ / vùng nổi)
- `--surface2`: `#e3edf4` (Thẻ phụ / ô công thức)
- `--text`: `#16324a` (Chữ chính)
- `--dim`: `#5b7488` (Chữ phụ tối thiểu)
- `--border`: `#cfdde8` (Viền)
- `--accent`: `#123a5c` (Navy chủ đạo)
- `--peach`: `#e8930c` (Amber điểm nhấn)
- `--teal`: `#0e7c7b` (Teal bổ trợ)
- `--on-accent`: `#ffffff`
- `.lesson-header`: `linear-gradient(135deg, #0d2f4d, #14507e 60%, #0e7c7b)`

### Chế độ Tối (Dark Mode — `:root[data-theme="dark"]`)
- `--bg`: `#0b1c2c`
- `--surface`: `#12293f`
- `--surface2`: `#1a3653`
- `--text`: `#e8f1f8`
- `--dim`: `#a9c0d2`
- `--border`: `#2b5070`
- `--accent`: `#f5a623` (Amber sáng trên nền navy tối)
- `--peach`: `#f5a623`
- `--teal`: `#3ec6c2`
- `--on-accent`: `#231600`
- `.lesson-header`: `linear-gradient(135deg, #081a2b, #0e3556 60%, #0a4f4e)`

### Quy tắc Đầu trang & Nút điều khiển
- **Nút Dark mode:** Nút tròn (`h-10 w-10 rounded-full`) chỉ chứa biểu tượng `Sun` / `Moon` đặt ở góc phải thanh đầu trang.
- **Đầu trang bài học (`.lesson-header`):** Chỉ hiển thị tiêu đề chủ đề (`Bài {no} — {titleVi}`), không hiển thị dòng kicker/phụ đề mô tả thừa.
- **Nút nghe (Audio):** Chỉ là biểu tượng loa (`Volume2`), trừ nút gộp `Nghe` / `Dừng` của đoạn đọc hiểu.
- **Không phụ đề / hướng dẫn thừa:** Bỏ toàn bộ các dòng hướng dẫn sử dụng (`"Đang ẩn thì bấm vào ô ・・・・..."`, `"Bấm vào thẻ để lật..."`, phụ đề dưới `SectionTitle`, `QuickReview3Min`, `EncounterBox`, `PassiveAndShadowingFrame`).

---

## 2. Bố cục Điều hướng Thống nhất cho 16 Bài (`src/App.tsx`)

- **Thanh tab chính (Topbar):** Giữ nguyên khả năng chuyển `Học`, `Luyện nghe`, `Luyện nói` (Shadowing), `Hội thoại`, `Đọc hiểu`, `Bài tập thêm`, `Lộ trình N4+`, `Hướng dẫn lên repo`.
- **Tab `Học` (áp dụng giống nhau cho cả Bài 1–16):**
  - **Mục lục cố định bên hông (`.lesson-sidebar`):** `md:sticky md:top-16 md:w-56`, hiển thị đúng **8 mục** theo thứ tự, mỗi mục là 1 trang riêng:
    1. `Từ vựng lõi` (`tuvung`)
    2. `Tham khảo` (`thamkhao`)
    3. `Kanji` (`kanji`)
    4. `Động từ` (`dongtu`)
    5. `Ngữ pháp` (`nguphap`)
    6. `Đọc hiểu` (`doc`)
    7. `Câu hỏi nhanh` (`quiz`)
    8. `Flashcard` (`flashcard`)
  - Trên mobile (`< md`), mục lục chuyển thành dải pill cuộn/bọc gọn phía trên nội dung.
- **Hội thoại & Shadowing:** Giữ nguyên toàn bộ dữ liệu hội thoại, giao diện `DialogueSection` và `SpeakingSection` (Shadowing) đã có trên web; không tự viết hội thoại mới.

---

## 3. Đặc tả Chi tiết 8 Trang Học

### 3.1. Trang 1 — `Từ vựng lõi`
- **Thanh ngang cố định (`.word-type-bar`):** Gồm `Tất cả` và 4 loại: `Danh từ`, `Tính từ`, `Trạng từ`, `Câu nói ngắn hay dùng` (hiển thị kèm số đếm).
- **Thanh công cụ:** Nút `Ẩn từ`, nút `Ẩn nghĩa`, nút lọc `☆/★ Chỉ học đã gắn sao`, bộ đếm `Đã gắn sao`.
- **Thẻ từ vựng:**
  - Hiển thị chữ Nhật + Furigana (`WordJp`), nghĩa tiếng Việt.
  - Tính từ bắt buộc gắn nhãn `い` hoặc `な` rõ ràng (`badge`).
  - Câu nói ngắn phân biệt được câu cứu nguy / nghe hiểu khi cần nhưng không chèn ghi chú PDF thừa.
  - Nút hành động: `☆`/`★` (gắn sao), biểu tượng loa (`SpeakBtn`), nút `＋ Flashcard` (`Đã thêm` khi được chọn).
  - Khi bật `Ẩn từ` hoặc `Ẩn nghĩa`, hiển thị `・・・・` và bấm trực tiếp để mở tạm từng mục.

### 3.2. Trang 2 — `Tham khảo`
- Chỉ chứa các từ thuộc lớp `reference` (`Bài 1: 128 từ`; `Bài 2–15`: từ tra cứu bổ sung không trùng Lõi nếu có, hoặc 0 từ nếu không có).
- Trình bày bằng các `<details>` **thu gọn theo nhóm**, không xóa từ nào.
- Hỗ trợ `Ẩn từ` / `Ẩn nghĩa`, `☆`/`★`, biểu tượng loa và `＋ Flashcard`.

### 3.3. Trang 3 — `Kanji`
- Hiển thị **1 danh sách khử trùng** (grid 2 cột trên `sm:` trở lên).
- Thanh công cụ: nút `Ẩn từ` (ẩn **chữ Kanji chính** cỡ lớn — bấm vào `・・・・` để xem lại từng chữ), nút `Ẩn nghĩa` (ẩn nghĩa Hán Việt + nghĩa từ ghép).
- Mỗi thẻ Kanji: chữ lớn (giữ hiệu ứng `.kanji-write` khi bấm nếu không ẩn), `On ・ Kun`, nghĩa chữ, nút `＋ Flashcard`, và danh sách từ ghép (`jp`, `reading`, `vi` + loa).

### 3.4. Trang 4 — `Động từ`
- Toàn bộ động từ của bài chỉ học ở trang này (không nằm lẫn trong Danh từ).
- Thanh công cụ: `Ẩn từ`, `Ẩn nghĩa`, `☆/★ Chỉ học đã gắn sao`.
- Mỗi thẻ Động từ gồm:
  - Dòng đầu: Chữ Nhật + Furigana, nhóm động từ (`I`/`II`/`III`), nghĩa tiếng Việt, nút `☆`/`★`, biểu tượng loa, `＋ Flashcard`.
  - Khung **Công thức & dạng**: công thức trợ từ rõ ràng + 3 dạng `Từ điển` · `ます` · `て`.
  - **3 trường hợp sử dụng thông dụng trải ngang** (`grid gap-2.5 md:grid-cols-3`): mỗi ô có tên trường hợp, cụm/cấu trúc, giải thích ngắn, câu ví dụ thật khác tình huống (có Furigana + nghĩa Việt) và nút loa nghe riêng từng ví dụ.

### 3.5. Trang 5 — `Ngữ pháp`
- Thanh công cụ: `☆/★ Chỉ học đã gắn sao`, bộ đếm số mẫu đã gắn sao.
- Mỗi mẫu ngữ pháp hiển thị **đúng 4 dòng**:
  1. Tên mẫu (`title`)
  2. Công thức (`formula`)
  3. Dùng để (`useVi` — 1 câu súc tích)
  4. Đúng 2 ví dụ thật đúng mẫu đó (`examples[0]`, `examples[1]`, mỗi ví dụ kèm nút loa).
- Tuyệt đối không render dòng `Chú ý` / `Lưu ý`.

### 3.6. Trang 6 — `Đọc hiểu`
- Mỗi bài có đúng **3 bài đọc**, chuyển nhanh bằng tab `Bài đọc 1` / `2` / `3` và nút `Bài đọc trước` / `Bài đọc sau`.
- Thanh điều khiển audio: 1 nút gộp `Nghe` / `Dừng` cho cả đoạn + bộ chọn tốc độ (`0.7x / 1.0x / 1.5x`).
- Mỗi câu trong bài đọc có nút loa riêng để nghe từng câu.
- Dưới bài đọc có đúng **4 câu hỏi thật**; bấm chọn đáp án hiện ngay kết quả đúng/sai và giải thích tiếng Việt.

### 3.7. Trang 7 — `Câu hỏi nhanh`
- Mỗi bài có đúng **15 câu hỏi thật** bám sát lý thuyết của bài đó (Bài 16 ghi rõ mỗi câu thuộc bài nào).
- Chọn đáp án là hiển thị ngay đúng/sai và giải thích tiếng Việt; lưu điểm cao nhất vào `nihongo16-best-quiz`.

### 3.8. Trang 8 — `Flashcard`
- **Bộ thẻ trong mỗi bài:** `Tất cả`, `Lõi`, `Tham khảo`, `Từ đã chọn`, `Kanji đã chọn`, `Chưa nhớ` (Bài 1: `Lõi` = `226` thẻ gồm `189 Từ vựng lõi + 37 Động từ`; `Tất cả` = `354` thẻ gồm `226 Lõi + 128 Tham khảo`).
- **Riêng Bài 16:** Bổ sung thêm 3 bộ toàn web: `Hỗn hợp toàn web`, `Chưa nhớ toàn web`, `Đã gắn sao toàn web`.
- **Điều khiển thẻ:**
  - Đổi mặt thẻ: `Nhật → Việt` / `Việt → Nhật`.
  - `Trộn thẻ`.
  - Phím `Space` lật thẻ, mũi tên `←` / `→` chuyển thẻ (và `↑`/`2` = Đã nhớ, `↓`/`1` = Chưa nhớ).
  - Nút `Đã nhớ` / `Chưa nhớ` tự động chuyển sang thẻ tiếp theo kèm hiệu ứng chuyển thẻ mượt (`card-slide` / `flip-inner` 3D).
  - Các thẻ đánh dấu `Chưa nhớ` tự động gom vào bộ `Chưa nhớ` để ôn riêng.

---

## 4. Kiến trúc Dữ liệu & Bảo toàn `localStorage`

### Cấu trúc Dữ liệu Tĩnh (`src/lessons/`)
- Tách khỏi `mergeJpdLessons` / `normalizeLessons` / `ensureFourQuestions` (không gọi trong app và script báo cáo):
  - `src/lessons/types.ts`: Khai báo type chuẩn (`VocabItem`, `VerbUseCase`, `VerbItem`, `KanjiItem`, `GrammarItem`, `ReadingData`, `QuizQuestion`, `Dialogue`, `LessonContent`).
  - `src/lessons/lesson01.ts` .. `src/lessons/lesson16.ts`: Dữ liệu tĩnh chuẩn hóa từng bài.
  - `src/lessons/index.ts`: Xuất `LESSONS` (16 bài) + metadata lộ trình.

### Hợp đồng `localStorage` (Giữ nguyên 100% key cũ)
- `nihongo16-marks`
- `nihongo16-furigana`
- `nihongo16-best-quiz`
- `nihongo16-personal-words` (`Sổ từ của tôi`)
- `nihongo16-selected-vocab`
- `nihongo16-selected-kanji`
- `nihongo16-starred-verbs-${lesson.id}`
- `nihongo16-starred-grammar-${lesson.id}`
- `bai1-theme`
- Bổ sung mới (không xung đột): `nihongo16-starred-vocab-${lesson.id}` (lưu sao của Từ vựng lõi & Tham khảo để lọc sao và hỗ trợ bộ `Đã gắn sao toàn web` ở Bài 16).
