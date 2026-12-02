# KẾ HOẠCH TRIỂN KHAI (IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Tinh gọn Sidebar & Trang chủ, Tích hợp Ôn tập Bài 1–11 dạng Bài học

- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Quy trình 4 Ca
- **Ca 1 (BA / PM — Hiện tại):** Hoàn thiện `docs/brief.md` & `docs/plan.md` → **Chờ User gõ "DUYỆT" (Chốt chặn 1)**.
- **Ca 2 (UI / UX):** Cập nhật `docs/design-system.md` quy định layout chi tiết cho Sidebar 5 mục, Trang chủ 4 tầng gọn, trang `Ôn tập` (`/review` 2 tab: `Ôn tập Bài 1–11` & `Ôn câu sai`), và trang `Học theo bài` (`/units`) → **Chờ User gõ "DUYỆT" (Chốt chặn 2)**.
- **Ca 3 (Dev):**
  1. Cập nhật `src/components/Layout.tsx`: rút gọn `NAV` còn đúng 5 mục (`Trang chủ`, `Học theo bài`, `Ôn tập`, `Nghe thụ động`, `Kiểm tra`).
  2. Cập nhật `src/App.tsx`: gỡ route `/tong-on` (xóa `src/pages/TongOnPage.tsx` và `src/lib/review11Data.ts` hoặc kiểm tra test liên quan). Route `/u/:id/:tab` giữ nguyên cho cả Bài 1–11 (vào từ Ôn tập) và Bài sau Bài 11 (vào từ Học theo bài); cập nhật breadcrumb/back-link ở `UnitPage.tsx` để nếu đang học `b01..b11` thì nút quay lại dẫn về `Ôn tập` (`/review`), còn `cd*` dẫn về `Học theo bài` (`/units`).
  3. Cập nhật `src/pages/Review.tsx`: tích hợp 2 tab gọn (`Ôn tập Bài 1–11` hiển thị 11 bài theo Tập 1–3 mở vào `UnitPage` đầy đủ chức năng + đề tổng hợp Tập 1–3; `Ôn câu sai` giữ nguyên logic luyện tập câu sai).
  4. Cập nhật `src/pages/Units.tsx`: chỉ hiển thị Phần 2 (lộ trình chính từ `Bài 1: Trường học` → `Bài 9` + `Chuyển tiếp N5+`), kèm 1 dòng dẫn nhẹ tới `/review` nếu cần ôn nền tảng Bài 1–11.
  5. Cập nhật `src/pages/Home.tsx`: gỡ 4 thẻ không liên quan (`Speaking JPD133`, `Ôn Kanji liên bài`, `Luyện nói cấp tốc`, `Kaiwa`), giữ 3 thẻ lối vào sạch (`Ôn tập Bài 1–11`, `Bài 1: Trường học`, `Nghe thụ động`), bộ đếm 3 ô, và dải `Lộ trình của bạn` chỉ hiển thị các bài lộ trình chính (`Bài 1..9` + `N5+`).
- **Ca 4 (QA / QC):**
  - Cập nhật unit test (gỡ tham chiếu `review11Data` nếu xóa file, thêm test kiểm định điều hướng/nhãn mới).
  - Chạy `npm run lint`, `npx tsc -b`, `npm test`, `npm run build`.
  - Commit và push lên `origin/main`.
