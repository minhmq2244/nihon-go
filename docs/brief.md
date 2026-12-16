# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Hoàn thiện Full Web 16 Bài theo Nguồn Lý Thuyết Chuẩn

- **Mã dự án:** NIHON-APP-16-LESSONS-2026
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt yêu cầu qua `/grill-me` & `/in-your-own-words`
- **Ngày lập:** 15/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Mục tiêu & Phạm vi

### Mục tiêu cốt lõi
Chuẩn hóa toàn bộ **16 bài học** trên ứng dụng web học tiếng Nhật `Nihon-App` (chạy local, không backend, lưu trạng thái bằng `localStorage`) dựa trên **nguồn nội dung duy nhất** là bộ lý thuyết 16 bài (`PHẦN LÝ THUYẾT TOÀN BỘ 16 BÀI`), loại bỏ hoàn toàn cơ chế gộp/chuẩn hóa sinh nội dung giả (`mergeJpdLessons`, `normalizeLessons`, `ensureFourQuestions`), thống nhất giao diện học 8 mục bên hông cho cả 16 bài và kiểm chứng bằng dữ liệu render thật + trình duyệt thật.

### Trong phạm vi (In-Scope)
1. **Loại bỏ lớp merge/normalize cũ:**
   - Dữ liệu hiển thị của cả 16 bài là dữ liệu tĩnh thuần chuẩn hóa theo đúng file lý thuyết, không dùng `mergeJpdLessons`, `normalizeLessons` hay `ensureFourQuestions`.
   - Xóa mọi ghi chú trích xuất PDF, tên phần thừa (`JPD133 · ...`), ví dụ lặp không liên quan, filler word, hay câu hỏi giả.
2. **Số liệu bắt buộc của Bài 1 (Trường học):**
   - **Từ vựng lõi:** `189` (Danh từ `83`, Tính từ `48` có nhãn `い`/`な`, Trạng từ `7`, Câu nói ngắn hay dùng `51` — trong đó có `18` câu cứu nguy ở trường).
   - **Tham khảo:** `128` (thu gọn theo nhóm, không xóa từ nào).
   - **Kanji:** `50` (1 danh sách khử trùng, từ ghép kèm cách đọc và nghĩa).
   - **Động từ:** `37` (chỉ ở trang Động từ, đủ từ điển / `ます` / `て`, công thức trợ từ rõ ràng, 3 trường hợp sử dụng thật khác nhau kèm ví dụ + nút loa).
   - **Ngữ pháp:** `81` (đúng 4 dòng mỗi mẫu: tên mẫu, công thức thật, `Dùng để`, 2 ví dụ thật đúng mẫu; không `Chú ý`).
   - **Đọc hiểu:** `3` bài (mỗi bài đủ `4` câu hỏi thật).
   - **Câu hỏi nhanh:** `15` câu thật.
   - **Flashcard:** Lõi `226` (`189 + 37`), Tất cả `354` (`226 + 128`).
3. **Nội dung thật Bài 2–16:**
   - Mỗi bài bám sát 100% danh sách và chủ đề trong `PHẦN LÝ THUYẾT TOÀN BỘ 16 BÀI`:
     - Bài 2: Konbini · Bài 3: Đi lại · Bài 4: Nhà ở · Bài 5: Ăn uống · Bài 6: Mua sắm · Bài 7: Bệnh viện · Bài 8: Thủ tục hành chính & Bưu điện · Bài 9: Việc làm thêm · Bài 10: Ngân hàng & Bưu điện nâng cao · Bài 11: Du lịch · Bài 12: Thời tiết & Bốn mùa · Bài 13: Quy định & Nội quy · Bài 14: Mô tả nâng cao · Bài 15: Ý kiến, Kế hoạch, Dự định · Bài 16: Tổng ôn N4 + Cầu nối N4+.
   - Từ vựng chia đúng 4 loại (`Danh từ`, `Tính từ` gắn nhãn `い`/`な`, `Trạng từ`, `Câu nói ngắn hay dùng` gồm câu cứu nguy riêng chủ đề và nhóm Nghe hiểu). Động từ không nằm trong Danh từ.
   - Mục `Tham khảo` của Bài 2–15 giữ các từ tra cứu bổ sung có sẵn đúng chủ đề trong `src/data.ts` (nằm ngoài tập Lõi và không trùng Lõi), thu gọn theo nhóm; nếu bài nào không có từ dư ngoài Lõi thì hiển thị gọn 0 từ, không tự bịa từ đệm.
   - Không ép số lượng giữa các bài giống nhau.
   - Bài 16 (Tổng ôn N4 + Cầu nối N4+): cầu nối N4+ và từ vựng/động từ/câu cứu nguy cầu nối, 3 bài đọc dài tổng hợp (mỗi bài 4 câu hỏi thật), 15 câu hỏi nhanh hỗn hợp N4 ghi rõ thuộc bài nào, và Flashcard có thêm 3 bộ toàn web (`Hỗn hợp toàn web`, `Chưa nhớ toàn web`, `Đã gắn sao toàn web`).
4. **Thống nhất UI/UX cả 16 bài & Bảo toàn phần đang có:**
   - Màu sắc bắt buộc từ bảng màu chốt: navy `#123a5c`, teal `#0e7c7b`, amber `#e8930c`, nền `#eef3f7`, gradient đầu trang, cả sáng và tối (theo tokens của `src/theme.css`).
   - Nút tròn Dark mode ở góc phải đầu trang; đầu trang bài học chỉ ghi chủ đề; nút nghe là biểu tượng loa; bỏ toàn bộ phụ đề chú thích và dòng hướng dẫn thừa.
   - Mục lục cố định bên hông với 8 trang riêng: `Từ vựng lõi`, `Tham khảo`, `Kanji`, `Động từ`, `Ngữ pháp`, `Đọc hiểu`, `Câu hỏi nhanh`, `Flashcard`.
   - Giữ nguyên **Hội thoại**, **Shadowing (Luyện nói)** đã có trên web (không tự viết hội thoại mới), **Sổ từ của tôi**, tiến độ học và toàn bộ key `localStorage` hiện có.

### Ngoài phạm vi (Out-of-Scope)
- Không commit, không push git (chỉ chỉnh sửa local).
- Không tự viết hội thoại mới hoặc sửa đổi phần Hội thoại/Shadowing đã có.
- Không thêm backend, tài khoản hay đổi các key `localStorage` hiện có.

---

## 2. Tiêu chí nghiệm thu (Acceptance Criteria)
1. `npm run typecheck` PASS, `npm run build` PASS.
2. Báo cáo `full-web-noi-dung.md` sinh trực tiếp từ chính dữ liệu render (không nhập tay), gồm bảng số đếm đủ 16 bài và danh sách nguyên văn Bài 2, Bài 6, Bài 16.
3. Số liệu Bài 1 khớp chính xác từng con số (`189` = `83/48/7/51`, `128`, `50`, `37`, `81`, `3`, `15`, `226`, `354`).
4. Kiểm thử trình duyệt thật trên cả 16 bài: mở đủ 16 bài, bấm sao/lọc sao/ẩn từ-ẩn nghĩa, Flashcard `Space`/mũi tên/chuyển thẻ khi bấm `Đã nhớ`/`Chưa nhớ`/đổi mặt thẻ/bộ `Chưa nhớ`, nút loa, Dark mode.
