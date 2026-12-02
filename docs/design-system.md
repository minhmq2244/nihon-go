# TÀI LIỆU DESIGN SYSTEM (CẬP NHẬT SẮP XẾP LỘ TRÌNH)
## Dự án: Nihon-App

- **Giai đoạn:** Ca 2 (UI / UX)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt

---

## Thay đổi Bố cục So với Bản Trước
1. **Trang `Ôn tập` (`/review`):**
   - Đổi tên tab 1 thành **`Ôn tập N5 (Bài 1–15)`**.
   - Bổ sung section thứ 4 ngay sau Tập 3 (`Bài 8–11`): **`Bước đệm lên N4 · Hoàn tất N5 (Bài 12–15)`** hiển thị `UnitCard` của `cd00` (nhãn `Hoàn tất N5 (12–15)`).
2. **Trang chủ (`Home.tsx`):**
   - Dải `Lộ trình của bạn` hiển thị đúng **9 ô vuông đồng nhất** (`Bài 1` → `Bài 9`), loại bỏ ô `N5+ 12–15` bị lạc ở cuối.
   - Thẻ thống kê `Học theo bài` đếm `X/9`.
   - Thẻ lối vào Ôn tập ghi rõ: `Ôn tập N5: Bài 1 – 15`.
3. **Trang `Học theo bài` (`/units`):**
   - Tiêu đề phần hiển thị `Giáo trình N4 & Đời sống · Bài 1–9` với lưới 9 bài chuẩn chỉnh (`Bài 1: Trường học` → `Bài 9: Nhờ vả`).
