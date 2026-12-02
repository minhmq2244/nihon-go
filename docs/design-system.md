# TÀI LIỆU DESIGN SYSTEM — TÁCH BÀI 12, 13, 14, 15 TRONG ÔN TẬP
## Dự án: Nihon-App

- **Giai đoạn:** Ca 2 (UI / UX)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

---

## 1. Mục `Ôn tập` (`/review` — `Review.tsx`)
Thay thế phần `Bước đệm lên N4 · Hoàn tất N5 (Bài 12–15)` đang chỉ có 1 card gộp thành một section chuẩn với lưới 4 cột (`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`):

- **Tiêu đề section:** `Hoàn tất N5 · Bài 12–15`
- **4 thẻ `UnitCard` độc lập:**
  1. `BÀI 12`: *Thời tiết, Bốn mùa & Dự đoán* (`普通形・知っています・でしょう`)
  2. `BÀI 13`: *Nghĩa vụ, Quy định & Trình tự* (`〜なければならない・〜なくてもいい・〜前に／後で`)
  3. `BÀI 14`: *Mệnh đề Định ngữ, Trang phục & So sánh* (`［普通形］＋ N・V1-るのと V2-るのと`)
  4. `BÀI 15`: *Bày tỏ Ý kiến & Trích dẫn* (`〜と思います・〜と言います・〜と書いてあります`)

## 2. Giao diện Chi tiết từng Bài (`UnitPage.tsx`)
- Bấm vào từng thẻ `Bài 12`..`Bài 15` mở thẳng `/u/b12`..`/u/b15` với đầy đủ các tab như mọi bài học bình thường (`Lý thuyết`, `Từ vựng`, `Kanji`, `Ngữ pháp`, `Động từ`, `Viết`, `Đọc`, `Nghe`, `Hội thoại`, `Nói`, `Kiểm tra`).
- Thanh điều hướng quay lại ở đầu trang hiển thị `← Ôn tập N5 (Bài 1–15)` (`/review`).
- Nút `Bài trước / Bài tiếp` tự động chuyển tuần tự `Bài 11 → Bài 12 → Bài 13 → Bài 14 → Bài 15`.

## 3. Trang chủ (`Home.tsx`) & `Học theo bài` (`/units`)
- Không thay đổi bố cục gọn hiện có: Trang chủ và `Học theo bài` giữ nguyên sạch sẽ **Bài 1 → Bài 9** (`cd01..cd09`).
