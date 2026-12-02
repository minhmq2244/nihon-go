# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Sắp xếp Lộ trình Học Hợp lý Nhất (Nền tảng N5 1–15 trong Ôn tập → N4 Đời sống Bài 1–9)

- **Mã dự án:** NIHON-APP-2026-V4
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Vấn đề Cần Khắc phục
Bài `cd00` (`Hoàn tất N5 · Bài 12–15`: Thể thông thường `普通形`, `〜と思う`, `〜と言う`, `〜なければならない`, `〜前に／〜後で`) là cầu nối kiến thức bắt buộc giữa **Bài 11** và **Bài 1: Trường học (`cd01`)**, nhưng hiện đang bị đẩy xuống vị trí số 10 cuối dải `Lộ trình của bạn` (`Bài 1 → Bài 9 → N5+ 12–15`), gây ngược trình tự tiếp thu kiến thức.

## 2. Phương án Sắp xếp Hợp lý Nhất
1. **Chuyển `cd00` (`Hoàn tất N5 · Bài 12–15`) vào mục `Ôn tập` (`/review`), đặt ngay sau Tập 3 (`Bài 8–11`):**
   - Người học hoàn thành/ôn dứt điểm toàn bộ nền tảng N5 (`Bài 1–11` + `Bài 12–15`) tại cùng một nơi trước khi bước sang giáo trình N4.
   - Ở `UnitPage`, nút quay lại của `b01..b11` và `cd00` đều dẫn về `/review` (`← Ôn tập nền tảng N5`).
2. **Mục `Học theo bài` (`/units`) & Dải `Lộ trình của bạn` (`Home.tsx`) chỉ còn đúng `Bài 1 → Bài 9`:**
   - Sạch sẽ, đúng thứ tự `Bài 1` (Trường học) → `Bài 2` (Konbini & Mua sắm) → `Bài 3` (Tàu điện) → ... → `Bài 9` (Nhờ vả & Tri ân).
   - Bộ đếm `Học theo bài` trên Trang chủ tính chính xác trên **9 bài N4** (`X/9`).

## 3. Tiêu chuẩn Nghiệm thu
- **AC-01:** Mục `Ôn tập` (`/review`) gồm Tập 1 (`B1–3`), Tập 2 (`B4–7`), Tập 3 (`B8–11`), và mục nối tiếp `Hoàn tất N5 (Bài 12–15)` (`cd00`).
- **AC-02:** Trang `Học theo bài` (`/units`) và dải `Lộ trình của bạn` (`Home.tsx`) hiển thị đúng **9 bài** `Bài 1 → Bài 9` (không còn ô `N5+ 12–15` ở cuối).
- **AC-03:** `lint`, `tsc`, `vitest`, `build` pass 100%.
