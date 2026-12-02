# TÀI LIỆU DESIGN SYSTEM & KIẾN TRÚC GIAO DIỆN (UI/UX)
## Dự án: Nihon-App — Tinh gọn Điều hướng (Ảnh 1 & 2) & Ôn tập Bài 1–11 Dạng Bài học

- **Giai đoạn:** Ca 2 (UI / UX)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

---

## 1. Design Tokens & Thành phần Chuẩn (`src/index.css`, `src/components/ui.tsx`)
Giữ nguyên hệ màu Light/Dark, typography (`Be Vietnam Pro` + `Noto Sans JP`), và các primitive (`Card`, `Chip`, `Button`, `ProgressBar`, `SpeakButton`). Giữ trọn vẹn giao diện Nghe 3 nấc, Khẩu ngữ, Chạm từ tra nghĩa và Phản xạ 4 giây bên trong `UnitPage`.

---

## 2. Ảnh 1 — Thanh Điều hướng (`Layout.tsx`)
Rút gọn danh sách `NAV` xuống còn đúng **5 mục cốt lõi**:
1. **Trang chủ** (`/`, icon `Home`)
2. **Học theo bài** (`/units`, icon `BookOpen`)
3. **Ôn tập** (`/review`, icon `Repeat`)
4. **Nghe thụ động** (`/passive-listening`, icon `Headphones`)
5. **Kiểm tra** (`/exams`, icon `ClipboardCheck`)

*(Trên mobile bottom bar hiển thị trọn vẹn cả 5 mục mà không bị tràn.)*

---

## 3. Ảnh 2 — Trang chủ (`Home.tsx`)
Bố cục 4 tầng cân đối, loại bỏ toàn bộ thẻ dư thừa (`Speaking JPD133`, `Ôn Kanji liên bài`, `Luyện nói cấp tốc`, `Kaiwa`):

1. **Tầng 1 (`grid md:grid-cols-3`):**
   - **Hero Card (2 cột):** Nếu chưa có lịch sử học (`lastPlace`), mặc định trỏ tới `Bài 1: Trường học, Lớp học & Giao tiếp với thầy cô` (`/u/cd01/ly-thuyet`) thay vì `b01`. Nếu đang học dở bài nào thì tiếp tục bài đó.
   - **Mục tiêu hôm nay (1 cột):** Vòng tròn tiến độ `GoalRing`.
2. **Tầng 2 — 3 Thẻ Lối vào Chính (`grid gap-4 sm:grid-cols-3`):**
   - Card 1: **Ôn tập nền tảng: Bài 1 – Bài 11** (`/review` — Học lại đầy đủ Từ vựng, Nghe, Nói, Đọc, Ngữ pháp, Kiểm tra).
   - Card 2: **Bài 1: Trường học, Lớp học & Thầy cô** (`/u/cd01/nghe` — Nghe thầy cô giảng bài, hội thoại khẩu ngữ và phản xạ).
   - Card 3: **Nghe thụ động** (`/passive-listening` — Trình phát nghe liên tục).
3. **Tầng 3 — Hàng Thống kê 3 Ô (`grid gap-4 sm:grid-cols-3`):**
   - `Ôn câu sai` (`/review?tab=weak` hoặc chuyển tab trong `/review`)
   - `Học theo bài` (`/units` — đếm tiến độ trên **10 bài lộ trình chính** `vol === 4`, không tính lẫn Bài 1–11)
   - `Kiểm tra gần nhất` (`/exams`)
4. **Tầng 4 — Dải `Lộ trình của bạn`:**
   - Chỉ hiển thị **10 ô vuông của lộ trình chính** (`Bài 1` → `Bài 9` và `N5+`), sắp xếp theo thứ tự mới (`cd01..cd09`, `cd00`).
   - Nhãn trên ô hiển thị chuẩn **`Bài` + số** (`Bài 1`, `Bài 2`, ..., `Bài 9`, riêng `cd00` là `N5+`), loại bỏ hoàn toàn chữ **`CĐ`**.

---

## 4. Trang `Ôn tập` (`/review` — `Review.tsx`) & `Học theo bài` (`/units` — `Units.tsx`)

### 4.1. Trang `Ôn tập` (`/review`)
Header *Ôn tập & Củng cố nền tảng* kèm 2 tab `Chip`:
- **Tab 1 — `Ôn tập Bài 1–11` (Mặc định):**
  - Hiển thị 3 nhóm theo Tập 1 (`Bài 1–3`), Tập 2 (`Bài 4–7`), Tập 3 (`Bài 8–11`), mỗi nhóm có nút `Đề tổng hợp` dẫn tới `/exams/t1..t3`.
  - Mỗi bài hiển thị dạng `UnitCard` quen thuộc (trạng thái Hoàn thành / Đang học / Chưa học + thanh tiến độ). Bấm vào sẽ mở thẳng `UnitPage` (`/u/b01`..`/u/b11`) với **đầy đủ chức năng như bài học bình thường** (`Lý thuyết`, `Từ vựng`, `Kanji`, `Ngữ pháp`, `Viết`, `Đọc`, `Nghe`, `Hội thoại`, `Nói`, `Kiểm tra`).
- **Tab 2 — `Ôn câu sai (N)`:**
  - Giữ nguyên bộ lọc theo bài và `DrillRunner` ôn lại các câu từng làm sai.

### 4.2. Trang `Học theo bài` (`/units`)
- Chỉ hiển thị **lộ trình chính sau Bài 11** (`Bài 1: Trường học, Lớp học & Giao tiếp với thầy cô` → `Bài 9: Nhờ vả, Giúp đỡ & Tri ân`, cuối dải là `Chuyển tiếp N5+`), kèm nút `Xem bảng phủ kiến thức` và `Đề tổng hợp`.
- Đầu trang có một dòng ghi chú gọn: *"Cần ôn lại kiến thức nền? Mở mục Ôn tập Bài 1–11 →"* (`/review`).

### 4.3. Điều hướng Quay lại trong `UnitPage.tsx`
- Khi đang xem `b01..b11`: link đầu trang hiển thị `← Ôn tập Bài 1–11` (`/review`).
- Khi đang xem các bài sau Bài 11 (`cd00..cd09`): link đầu trang hiển thị `← Học theo bài` (`/units`).
