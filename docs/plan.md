# KẾ HOẠCH TRIỂN KHAI (IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Sắp xếp Lại Thứ tự Lộ trình N5 (Ôn tập) → N4 (Bài 1–9)

- **Giai đoạn:** Ca 1 & Ca 2
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt

---

## Các Bước Thực hiện (Ca 3 Dev & Ca 4 QA/QC)
1. **`src/lib/data.ts`:**
   - Cập nhật `VOL_NAMES[4]` thành `'Giáo trình N4 & Đời sống · Bài 1–9'`.
   - Cập nhật `unitLabel` để `cd00` hiển thị rõ `'Hoàn tất N5 (12–15)'`.
   - Thêm helper `getMainCurriculumUnits(units)` (lọc `u.vol === 4 && u.num > 0`, sort `1..9`) để dùng chung cho `Home.tsx` và `Units.tsx`.
2. **`src/pages/Review.tsx`:**
   - Tab `Ôn tập N5 (Bài 1–15)`: hiển thị Tập 1 (`B1–3`), Tập 2 (`B4–7`), Tập 3 (`B8–11`) và ngay phía dưới là mục **`Bước đệm lên N4 · Hoàn tất N5 (Bài 12–15)`** chứa `cd00`.
3. **`src/pages/Units.tsx` & `src/pages/Home.tsx`:**
   - Dùng `getMainCurriculumUnits(index.units)` nên `Học theo bài`, thống kê `X/9` và dải `Lộ trình của bạn` hiển thị tròn trịa đúng **`Bài 1` → `Bài 9`**.
4. **`src/pages/UnitPage.tsx`:**
   - Cập nhật điều kiện back-link: `unit.meta.kind === 'bai' || unit.meta.id === 'cd00'` → `← Ôn tập nền tảng N5` (`/review`).
5. **QA/QC & Push:** Chạy `lint`, `tsc`, `vitest`, `build`, commit và push lên `origin/main`.
