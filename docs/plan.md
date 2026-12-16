# KẾ HOẠCH TRIỂN KHAI (PLAN)
## Dự án: Nihon-App — Chuyển phần Từ vựng sang Dạng Bảng

- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1)
- **Ngày lập:** 16/12/2026

---

## 1. Kiến trúc triển khai theo 4 Ca

1. **Ca 1 (BA / PM) — Hiện tại:**
   - Hoàn thiện `docs/brief.md` và `docs/plan.md`.
   - **Chờ User gõ `DUYỆT` (Chốt chặn 1).**
2. **Ca 2 (UI / UX):**
   - Cập nhật `docs/design-system.md` mô tả đặc tả giao diện `VocabTable` (4 cột desktop, responsive mobile không tràn ngang, thanh công cụ `Dạng bảng / Dạng thẻ` + `Tìm nhanh`, màu sắc Light/Dark từ `src/theme.css`).
   - **Chờ User gõ `DUYỆT` (Chốt chặn 2).**
3. **Ca 3 (Dev):**
   - Cập nhật `VocabSection` trong [src/App.tsx](file:///d:/01_HocTap/Tieng_Nhat/WEB%20HOC/Nihon-App/src/App.tsx): tách helper render hàng bảng (`renderVocabTableRow`) và bảng (`renderVocabTable`) dùng chung cho cả `1. Từ vựng lõi` và từng nhóm thu gọn trong `2. Tham khảo`.
   - Giữ nguyên toàn bộ state `hideJp`, `hideVi`, `revealed`, `starredOnly`, `newOnly`, `selectedCategory`, `starredVocab`, `selectedVocabIds`, `MarkBtns`, `SpeakBtn`, bổ sung `viewMode: "table" | "card"` (mặc định `"table"`) và `searchQuery`.
4. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `git diff --check`.
   - Kiểm thử trình duyệt thật trên Desktop (`1280×800`) và Mobile (`390×844`) cho Bài 1, Bài 2, Bài 16 (Light & Dark mode, bấm `Ẩn từ`/`Ẩn nghĩa`, `★`, `✓/✗`, `＋ Flashcard`, `Tìm nhanh`, chuyển `Dạng bảng / Dạng thẻ`).
