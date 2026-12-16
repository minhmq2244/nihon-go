# KẾ HOẠCH TRIỂN KHAI (PLAN)
## Dự án: Nihon-App — Bảng so sánh ngữ pháp dễ lẫn đặt ngay tại chỗ

- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1)
- **Ngày lập:** 16/12/2026

---

## 1. Lộ trình 4 Ca

1. **Ca 1 (BA / PM) — Hiện tại:**
   - Hoàn thành `docs/brief.md` và `docs/plan.md`.
   - **Chờ User gõ `DUYỆT` (Chốt chặn 1).**
2. **Ca 2 (UI / UX):**
   - Cập nhật `docs/design-system.md` quy định giao diện thẻ bảng so sánh gắn trực tiếp ngay sau mẫu/nhóm mẫu tương ứng trong `5. Ngữ pháp` (Desktop 5 cột + Mobile thẻ dọc gọn, màu sắc Light/Dark từ `src/theme.css`).
   - **Chờ User gõ `DUYỆT` (Chốt chặn 2).**
3. **Ca 3 (Dev):**
   - Cập nhật `GrammarComparisonTable` trong [src/data.ts](file:///d:/01_HocTap/Tieng_Nhat/WEB%20HOC/Nihon-App/src/data.ts) thêm danh sách từ khóa/ID mẫu gắn kết (`anchorPatterns: string[]`) để ánh xạ bảng vào đúng vị trí mẫu trong danh sách ngữ pháp.
   - Nâng cấp nội dung chi tiết (cách chia từng loại từ V/Aい/Aな/N, tình huống thực tế, điểm khác nhau & lỗi hay sai) cho tất cả bảng trong [src/lessons/comparisons.ts](file:///d:/01_HocTap/Tieng_Nhat/WEB%20HOC/Nihon-App/src/lessons/comparisons.ts) (gồm cả `〜たい / 〜たくない / 〜がほしい` và `〜と思う / 〜と言いました`).
   - Cập nhật `GrammarSection` trong [src/App.tsx](file:///d:/01_HocTap/Tieng_Nhat/WEB%20HOC/Nihon-App/src/App.tsx): bỏ khối `<details>` gom chung đầu trang; tự động chèn mỗi bảng so sánh đúng 1 lần ngay bên dưới mẫu cuối cùng đang hiển thị thuộc nhóm đó.
4. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử trên Chrome thật (Desktop `1280×800` & Mobile `390×844`) cho Bài 1, Bài 2, Bài 6, Bài 16 và chụp ảnh minh chứng.
