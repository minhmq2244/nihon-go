# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Chuyển phần Từ vựng sang Dạng Bảng (giữ nguyên 100% chức năng)

- **Mã dự án:** NIHON-APP-VOCAB-TABLE-2026
- **Giai đoạn:** Ca 1 (BA / PM) — Chờ User DUYỆT (Chốt chặn 1)
- **Ngày lập:** 16/12/2026

---

## 1. Mục tiêu & Phạm vi

Chuyển phần **Từ vựng** (`1. Từ vựng lõi` và `2. Tham khảo`) trong [src/App.tsx](file:///d:/01_HocTap/Tieng_Nhat/WEB%20HOC/Nihon-App/src/App.tsx) sang giao diện **học theo dạng bảng**, giúp người học lướt nhanh nhiều từ trên một màn hình trong khi giữ nguyên toàn bộ chức năng và dữ liệu đang có.

### Trong phạm vi (In-Scope)
1. **Áp dụng thống nhất cho `1. Từ vựng lõi` và `2. Tham khảo`:**
   - Mặc định hiển thị **Dạng bảng** (`table`).
   - Có nút chuyển nhanh **`Dạng bảng` / `Dạng thẻ`** ngay trên thanh công cụ để người học đổi qua lại bất kỳ lúc nào.
2. **Cấu trúc bảng 4 cột chuẩn trên Desktop (`>= 768px`):**
   - **Cột 1 — Từ vựng:** Chữ Nhật + Furigana (`WordJp`), hỗ trợ `Ẩn từ` (bấm `・・・・` để mở từng từ), kèm nhãn `Mới`/`Ôn`, `N4`, `い`/`な`, `Câu cứu nguy`/`Nghe hiểu`.
   - **Cột 2 — Nghĩa:** Nghĩa tiếng Việt, hỗ trợ `Ẩn nghĩa` (bấm `・・・・・・` để mở từng nghĩa).
   - **Cột 3 — Ví dụ:** Câu ví dụ tiếng Nhật (`Furi`) + nghĩa tiếng Việt + nút loa nghe ví dụ (`SpeakBtn`).
   - **Cột 4 — Thao tác:** Nút gắn sao (`★/☆`), nút nghe từ (`SpeakBtn`), nút đánh dấu `Đã nhớ ✓ / Chưa nhớ ✗` (`MarkBtns`), nút `＋ Flashcard` / `Đã thêm`.
3. **Hiển thị trên Điện thoại (`< 768px`):**
   - Bảng tự xếp gọn theo từng hàng responsive (không tràn ngang ở màn hình `390px`), vẫn giữ đầy đủ `Từ`, `Nghĩa`, `Ví dụ` và cụm nút `Thao tác`.
4. **Giữ nguyên 100% chức năng hiện tại + Tìm kiếm nhanh:**
   - Giữ nguyên bộ lọc loại từ (`Tất cả`, `Danh từ`, `Tính từ`, `Trạng từ`, `Câu nói ngắn hay dùng`), nút `Ẩn từ`, `Ẩn nghĩa`, `Chỉ học đã gắn sao`, `Chỉ mục Mới`, Dark/Light mode và toàn bộ key `localStorage` cũ.
   - Bổ sung ô **Tìm từ nhanh** (lọc trực tiếp theo chữ Nhật, furigana hoặc nghĩa Việt).

### Ngoài phạm vi (Out-of-Scope)
- Không thay đổi dữ liệu bài học (`src/lessons/*`), Ngữ pháp, Động từ, Kanji, Hội thoại, Flashcard hay `Sổ từ của tôi`.
- Không sửa hoặc xóa các key `localStorage` cũ của người dùng.

---

## 2. Tiêu chí nghiệm thu (Acceptance Criteria)
1. `npm run typecheck` và `npm run build` PASS.
2. Mở Bài 1, Bài 2, Bài 16 trên trình duyệt thật (Desktop `1280×800` & Mobile `390×844`):
   - `1. Từ vựng lõi` và `2. Tham khảo` hiển thị dạng bảng rõ nét, không vỡ/tràn ngang trên mobile.
   - Đầy đủ chức năng `Ẩn từ`, `Ẩn nghĩa`, `Gắn sao / Lọc sao`, `Chỉ mục Mới`, `Lọc loại từ`, `Tìm kiếm nhanh`, `Loa nghe từ & ví dụ`, `✓/✗`, `＋ Flashcard`, và nút chuyển `Dạng bảng / Dạng thẻ`.
   - Giữ nguyên màu Light/Dark (`src/theme.css`).
