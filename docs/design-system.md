# DESIGN SYSTEM — BỔ SUNG SPRINT MỞ RỘNG & ƯU TIÊN (16/12/2026)

Giữ nguyên toàn bộ token màu Light/Dark (`src/theme.css`), cấu trúc header gradient, nút tròn Dark mode, sticky TOC và `DialogueFilmPlayer` đã chốt trước đó.

## Thành phần bổ sung trong UI (`src/App.tsx`)

1. **Nhãn `N4` ở Từ vựng (`VocabSection`)**:
   - Khi `item.layer === "n4"`, hiển thị pill `N4` (`bg-[var(--teal-soft)] text-[var(--teal)]`) ngay cạnh badge `Mới` / `Ôn`.
2. **Nhãn & Bộ lọc Ưu tiên + Bảng so sánh ở Ngữ pháp (`GrammarSection`)**:
   - Pill nhãn mức độ ưu tiên trên từng thẻ ngữ pháp:
     - `Ưu tiên 1`: nền `--accent-soft`, chữ `--accent`, viền nhẹ.
     - `Ưu tiên 2`: nền `--teal-soft`, chữ `--teal`.
     - `Ưu tiên 3`: nền `--surface2`, chữ `--dim`.
   - Bộ lọc nhanh cùng hàng với sao/Mới: `Tất cả`, `Ưu tiên 1`, `Ưu tiên 2`, `Ưu tiên 3`.
   - **Bảng so sánh mẫu dễ nhầm**: đặt ngay trong trang `5. Ngữ pháp` (không đặt ở đầu bài học), mỗi bảng gồm 5 cột rõ ràng: `Mẫu`, `Công thức`, `Dùng khi nào`, `Khác nhau chỗ nào`, `Ví dụ` (kèm nút loa `<SpeakBtn />`), tự xếp dạng thẻ gọn trên mobile (`< md`).
