# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Tinh gọn Điều hướng (Ảnh 1 & 2) & Chuyển Ôn tập Bài 1–11 sang Dạng Bài học Đầy đủ Chức năng

- **Mã dự án:** NIHON-APP-2026-V3
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Vấn đề Cần Giải Quyết (Từ phản hồi & 2 ảnh chụp của User)
1. **Ảnh 1 (Menu điều hướng bên trái) bị rối và dư thừa:** Đang có 11 mục gồm các phần không liên quan tới lộ trình chuẩn bị sang Nhật (như `Thi Nói JPD133`, `Tài liệu PDF`) và các mục tách lẻ trùng lặp (`Tổng ôn 1–11`, `Ôn tập Kanji`, `Luyện nói cấp tốc`, `Kaiwa`).
2. **Ảnh 2 (Trang chủ) còn lộn xộn:** Chứa các thẻ không liên quan (`20 Đề Speaking JPD133`, `Ôn tập Kanji liên bài`, `Luyện nói cấp tốc`, `Kaiwa 0/100`), phần thống kê `Học theo bài` và dải `Lộ trình của bạn` phía dưới vẫn hiển thị lẫn 21 ô với nhãn `CĐ 0..9`.
3. **Cấu trúc Ôn tập Bài 1–11 dạng bảng tổng hợp khó học:** Trang 3 tab tra cứu (`/tong-on`) không có trải nghiệm luyện tập từng phần; User muốn **Ôn tập Bài 1–11 theo đúng dạng bài học bình thường trong mục Ôn tập**, giữ đầy đủ chức năng (`Lý thuyết`, `Từ vựng`, `Kanji`, `Ngữ pháp`, `Viết`, `Đọc`, `Nghe`, `Hội thoại`, `Nói`, `Kiểm tra`).

---

## 2. Phạm vi Điều chỉnh & Kiến trúc Mới

### 2.1. Tinh gọn Thanh Điều hướng (Ảnh 1 — `Layout.tsx`)
Chỉ giữ đúng **5 mục cốt lõi**:
1. **Trang chủ** (`/`)
2. **Học theo bài** (`/units`)
3. **Ôn tập** (`/review`)
4. **Nghe thụ động** (`/passive-listening`)
5. **Kiểm tra** (`/exams`)

Loại bỏ khỏi thanh điều hướng và giao diện chính: `Tổng ôn 1–11`, `Ôn tập Kanji`, `Luyện nói cấp tốc`, `Thi Nói JPD133`, `Kaiwa`, `Tài liệu PDF`.

### 2.2. Tách Rạch ròi `Học theo bài` vs `Ôn tập`
- **`Học theo bài` (`/units`):** Chỉ hiển thị lộ trình chính sau Bài 11 (chuẩn sách giáo khoa, ưu tiên ngầm Trường học → Konbini & Mua sắm → các bài đời sống N4 tiếp theo + bài Chuyển tiếp N5+).
- **`Ôn tập` (`/review`):**
  - Chứa **toàn bộ 11 bài nền tảng (Bài 1 – Bài 11)** được trình bày theo Tập 1–3; bấm vào từng bài sẽ mở thẳng giao diện bài học đầy đủ chức năng (`/u/b01`..`/u/b11`: Lý thuyết, Từ vựng, Kanji, Ngữ pháp, Viết, Đọc, Nghe, Hội thoại, Nói, Kiểm tra).
  - Tích hợp cùng khu **Ôn câu sai** ngay trong trang Ôn tập (chia 2 tab gọn: `Ôn tập Bài 1–11` và `Ôn câu sai`).
- Gỡ bỏ trang `/tong-on` và `TongOnPage.tsx` dạng bảng tra cứu cũ.

### 2.3. Tinh gọn Trang chủ (Ảnh 2 — `Home.tsx`)
1. **Tầng 1:** Lời chào + Hero Card (`Tiếp tục bài học` — mặc định mở `Bài 1: Trường học` nếu chưa có lịch sử) + `Mục tiêu hôm nay` (`GoalRing`).
2. **Tầng 2 (3 thẻ lối vào gọn):**
   - `Ôn tập nền tảng: Bài 1 – Bài 11` (`/review`)
   - `Bài 1: Trường học, Lớp học & Thầy cô` (`/u/cd01`)
   - `Nghe thụ động` (`/passive-listening`)
3. **Tầng 3 (Thống kê 3 ô):** `Ôn câu sai`, `Học theo bài` (chỉ đếm các bài lộ trình chính sau Bài 11), `Kiểm tra gần nhất`.
4. **Tầng 4 (`Lộ trình của bạn`):** Chỉ hiển thị dải ô vuông của các bài lộ trình chính sau Bài 11 (`Bài 1` → `Bài 9` + `N5+`), bỏ hoàn toàn nhãn `CĐ` và không trộn Bài 1–11 vào đây.

---

## 3. Tiêu chuẩn Nghiệm thu (Acceptance Criteria)
1. **AC-01:** Sidebar (Ảnh 1) hiển thị đúng 5 mục: `Trang chủ`, `Học theo bài`, `Ôn tập`, `Nghe thụ động`, `Kiểm tra`.
2. **AC-02:** Trang chủ (Ảnh 2) sạch hoàn toàn các thẻ không liên quan (`Speaking JPD133`, `Kaiwa`, `Ôn Kanji lẻ`, `Luyện nói cấp tốc`), dải `Lộ trình của bạn` và bộ đếm chỉ tính trên lộ trình chính sau Bài 11 với nhãn `Bài 1..9` + `N5+`.
3. **AC-03:** Trang `Ôn tập` (`/review`) cho phép học lại Bài 1–11 như bài học bình thường đầy đủ chức năng (Từ vựng, Nghe, Nói, Đọc, Ngữ pháp, Kanji, Viết, Kiểm tra) cùng tab `Ôn câu sai`.
4. **AC-04:** Trang `Học theo bài` (`/units`) hiển thị gọn gàng lộ trình chính sau Bài 11 (bắt đầu từ `Bài 1: Trường học, Lớp học & Giao tiếp với thầy cô`).
5. **AC-05:** Toàn bộ lint, typecheck, test suite và build đạt 100%.
