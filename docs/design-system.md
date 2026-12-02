# TÀI LIỆU DESIGN SYSTEM & KIẾN TRÚC GIAO DIỆN (UI/UX)
## Dự án: Nihon-App — Tổng ôn Bài 1–11 & Giáo trình Nghe – Phản xạ Chuẩn Sách Giáo Khoa

- **Giai đoạn:** Ca 2 (UI / UX)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

---

## 1. Design Tokens & Phong cách Thị giác (Giữ nguyên nền `src/index.css`)
Giữ hoàn toàn hệ thống màu Light/Dark và tỷ lệ chữ thân thiện mắt hiện có:
- **Font:** `'Be Vietnam Pro', 'Noto Sans JP', 'Yu Gothic UI', Meiryo, system-ui, sans-serif` (`17px` mobile / `18px` desktop).
- **Light Mode:** `--c-bg: #f4f6fb`, `--c-surface: #ffffff`, `--c-muted: #eef1f7`, `--c-line: #e3e8f2`, `--c-ink: #1d2433`, `--c-sub: #5b6475`, `--c-accent: #3b5bdb`, `--c-cta: #ffd43b`, `--c-ok: #0b7a5c`, `--c-bad: #c92a2a`, `--c-warn: #a8590c`, `--c-violet: #5f3dc4`.
- **Dark Mode:** `--c-bg: #11141b`, `--c-surface: #1a1e28`, `--c-muted: #232835`, `--c-line: #2e3444`, `--c-ink: #e8ebf2`, `--c-sub: #9aa3b5`, `--c-accent: #7c9cff`, `--c-ok: #4fd1a5`.
- **Component chuẩn (`src/components/ui.tsx`):** `Card` (`rounded-2xl border border-line bg-surface`), `Chip` (`rounded-full`), `Button` (`primary | cta | default | ghost | ok | bad`), `SpeakButton`, `ProgressBar`.
- **Nguyên tắc ngôn từ UI:** Chuẩn mực sách giáo khoa, súc tích, rõ ràng; **không** dùng nhãn quảng cáo giật tít (*Thực chiến*, *Chiến thần*, *Siêu chủ đề*, *Ưu tiên số 1*).

---

## 2. Điều hướng & Cấu trúc Trang (`Layout`, `Home`, `Units`)

### 2.1. Thanh điều hướng (`Layout.tsx`) & Routes (`App.tsx`)
- Giữ bộ mục điều hướng quen thuộc, thêm duy nhất lối vào **`Tổng ôn Bài 1–11`** (`/tong-on`) ngay cạnh `Học theo bài` (`/units`):
  - `Trang chủ` (`/`)
  - `Học theo bài` (`/units`)
  - `Tổng ôn 1–11` (`/tong-on`)
  - `Ôn tập Kanji`, `Nghe thụ động`, `Luyện nói cấp tốc`, `Thi Nói JPD133`, `Kaiwa`, `Ôn tập`, `Kiểm tra`, `Tài liệu PDF`.

### 2.2. Trang `Học theo bài` (`/units` — `src/pages/Units.tsx`)
Chia 2 phần mạch lạc theo chuẩn giáo trình:
1. **Phần 1 — Nền tảng (Bài 1 – Bài 11):**
   - Đặt 1 banner/card gọn ở đầu Phần 1: **`Tổng ôn toàn bộ Bài 1 – Bài 11`** (tóm tắt số lượng: Ngữ pháp hệ thống · 120 Kanji · 765 Từ vựng) với nút `Mở bảng tổng ôn →` (`/tong-on`).
   - Dưới đó giữ nguyên lưới `UnitCard` cho Tập 1 (Bài 1–3), Tập 2 (Bài 4–7), Tập 3 (Bài 8–11) và các nút `Đề tổng hợp`.
2. **Phần 2 — Giáo trình sau Bài 11 (N4 & Đời sống):**
   - Hiển thị theo thứ tự ưu tiên ngầm nhưng đặt tên chuẩn sách giáo khoa:
     - **Bài 1: Trường học & Lớp học** (`cd01` — Nghe thầy cô giảng bài, hỏi bài & giao tiếp bạn cùng lớp)
     - **Bài 2: Konbini & Cửa hàng tiện lợi** (`cd02` phần Konbini — Giao tiếp quầy thu ngân, thanh toán, hỏi đồ)
     - **Bài 3: Mua sắm & Siêu thị** (`cd02` phần Mua sắm / tách thành mục rõ hoặc nhóm bài tiếp nối)
     - Tiếp nối: Bài nền tảng chuyển tiếp (`Bài 12–15`), Tàu điện & Đường đi, Nhà trọ & Quy định sinh hoạt, Bệnh viện & Hiệu thuốc, Làm thêm & Phỏng vấn, Bạn bè & Cảm xúc, Kế hoạch & Du lịch, Nhờ vả & Tri ân.

### 2.3. Trang chủ (`src/pages/Home.tsx`)
- Giữ nguyên cấu trúc 3 tầng quen thuộc:
  1. Chào mừng + Hero Card (`Tiếp tục bài học`) + `GoalRing`.
  2. Hàng thẻ truy cập nhanh (giữ Thi Nói JPD133, Ôn tập Kanji, Nghe thụ động, Luyện nói cấp tốc) + thêm 1 thẻ gọn dẫn thẳng tới **`Tổng ôn Bài 1–11`** và lối vào nhanh bài tiếp theo sau Bài 11 (`Bài 1: Trường học & Lớp học`).
  3. Hàng thống kê 4 ô & dải ô vuông `Lộ trình của bạn`.

---

## 3. Thiết kế Chi tiết Trang `Tổng ôn Bài 1–11` (`/tong-on`)

Layout 1 cột max-width chuẩn `Layout`, gồm header gọn + 3 tab dạng `Chip` / segmented tabs:
1. **Tab 1 — Sơ đồ Ngữ pháp (Bài 1–11):**
   - Gom toàn bộ mẫu câu Bài 1–11 vào các nhóm chức năng rõ ràng (có badge ghi chú xuất xứ `Bài X` để bấm nhảy về bài gốc khi cần):
     - *Nhóm 1: Câu danh từ & Trợ từ nền (`は・も・の・と・か・ね・よ`)*
     - *Nhóm 2: Thời gian, Địa điểm & Phương tiện (`に・で・へ・から・まで`)*
     - *Nhóm 3: Tính từ `い / な` & Hiện tại / Quá khứ / Phủ định*
     - *Nhóm 4: Động từ — Thể `ます`, Thể `て`, Thể `ない`, Thể Từ điển (`V-る`), Thể `た`*
     - *Nhóm 5: Mẫu câu giao tiếp cốt lõi (Mời/Rủ rê, Xin phép, Cấm đoán, Sở thích/Khả năng, Dự định/Thói quen `V-ています`, `V-たり`)*
   - Mỗi mẫu câu hiển thị: Công thức nổi bật + Nghĩa ngắn + 1–2 ví dụ kèm `SpeakButton` (bật/tắt Furigana đồng bộ `useSettings`).
2. **Tab 2 — Bảng 120 Kanji (Bài 1–11):**
   - Bộ lọc nhanh theo Tập / Bài (`Tất cả 120` · `Tập 1 (B1–3)` · `Tập 2 (B4–7)` · `Tập 3 (B8–11)`) + ô tìm kiếm (Kanji / Hán Việt / Nghĩa).
   - Nút chuyển đổi chế độ xem: **Bảng tra nhanh** (grid thẻ gọn bấm mở âm On/Kun + từ ghép + `SpeakButton`) ↔ **Chế độ Lật thẻ nhanh** (dùng lại component `FlashcardDeck` / thẻ lật hiện có).
3. **Tab 3 — Kho 765 Từ vựng (Bài 1–11):**
   - Ô tìm kiếm tức thì (tiếng Nhật / Hiragana / Romaji / tiếng Việt) + Chip lọc theo Bài (`B1`..`B11`) + lọc theo loại từ (Động từ / Tính từ / Danh từ / Phó từ & Khẩu ngữ).
   - Danh sách bảng/card gọn gồm: Từ Nhật (`Jp` theo setting Furigana), Cách đọc, Nghĩa Việt, nhãn `Bài X`, và `SpeakButton` phát âm ngay.

---

## 4. Thiết kế Nâng cấp Nghe – Hội thoại – Phản xạ trong `UnitPage`

Giữ nguyên toàn bộ **9 phần** của `UnitPage` (`Lý thuyết`, `Từ vựng`, `Kanji`, `Ngữ pháp`, `Viết`, `Đọc`, `Nghe`, `Hội thoại`, `Kiểm tra`). Nâng cấp UX ở 2 tab trọng tâm:

### 4.1. Tab `Nghe` (`ListeningTab.tsx`) — Hỗ trợ Nghe giảng trên lớp & Luyện Nghe 3 nấc
- Bổ sung phân loại rõ ràng (nhất là ở **Bài 1: Trường học & Lớp học**):
  - `Bài giảng & Thông báo trên lớp` (Thầy cô giảng bài, giao bài tập, nhắc lịch thi, giải thích quy định hoàn toàn bằng tiếng Nhật).
  - Các bài nghe tình huống, phản hồi nhanh, điểm chính.
- Trong trình phát bài nghe (`Player`):
  - **3 chế độ hiển thị chữ (3 Nấc Nghe):**
    1. *Nấc 1 — Nghe mù:* Ẩn toàn bộ chữ Nhật và nghĩa Việt (chỉ hiện thanh phát + chọn tốc độ `0.85x` / `1.0x` / `1.15x` + lặp câu).
    2. *Nấc 2 — Nghe hiểu khẩu ngữ:* Hiện câu Nhật kèm badge đánh dấu cụm khẩu ngữ / cụm thầy cô hay nói trên lớp (`そうなんだ`, `そっか`, `〜ておいてね`, `〜ページを開いてください`...) + giải thích sắc thái ngắn ngay dưới câu.
    3. *Nấc 3 — Đầy đủ & Chạm tra từ:* Hiện cả Furigana + dịch Việt; **bấm vào từ mới trong câu sẽ mở popover/thẻ nổi hiển thị ngay nghĩa & cách đọc lấy trực tiếp từ mục Từ vựng của bài đó**.

### 4.2. Tab `Hội thoại` (`DialogueTab.tsx` & `DialoguePractice.tsx`)
- Giữ nguyên quy trình 4 bước hiện tại của `DialoguePractice` (Chuẩn bị → Đóng vai có gợi ý → Đóng vai không gợi ý → Tự nói) và bổ sung:
  - **Hiển thị sắc thái Tự nhiên vs Lịch sự:** Với các câu có khẩu ngữ bạn bè (`そっか`, `そうなんだ`, `〜じゃん`, `〜ちゃう`, thể ngắn), hiển thị thêm ghi chú ngắn *"Cách nói lịch sự với thầy cô / người lạ"* để nắm vững cả 2 chiều.
  - **Chạm từ xem nghĩa (100% đồng bộ Từ vựng bài):** Cho phép bấm vào các từ khóa được gắn kết từ danh sách Từ vựng của bài ngay trong lời thoại để nghe & xem nghĩa không cần chuyển tab.
  - **Chế độ Phản xạ Nghe-Đáp (Audio Reflex Card):** Ở cuối/trong hội thoại, bổ sung lượt luyện phản xạ nghe câu hỏi bằng tiếng Nhật (không hiện chữ trước) với bộ đếm ngược **3–5 giây** để người học tự bật miệng đáp lại trước khi hiện đáp án gợi ý.

### 4.3. Đồng bộ Tab `Từ vựng` (`FlashcardTab.tsx`)
- Đảm bảo **100% từ mới xuất hiện trong Nghe & Hội thoại của bài đều có mặt trong danh sách Từ vựng**, có gắn tag/bộ lọc phụ nếu là từ dùng trong bài nghe giảng/khẩu ngữ để học trước khi vào nghe.
