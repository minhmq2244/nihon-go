# KẾ HOẠCH TRIỂN KHAI THEO ĐỢT (PHASED IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Bộ Tài Liệu Bài Tập Lớn 500+ Câu (PDF) & Web Nghe Mã Bài · Đối Chiếu Đáp Án

- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## Lộ trình Thực hiện 3 Đợt (Chờ Duyệt xong mới sang Ca 2 UI/UX & Ca 3 Dev)

### Đợt 1 — Kiến trúc Kho Dữ liệu 550+ Câu & Bộ Sinh Bài Tập Chuẩn
1. **Thiết kế Schema & Nguồn dữ liệu (`src/lib/workbookData.ts` hoặc chia module gọn `src/lib/workbook/`):**
   - Định nghĩa chuẩn `WorkbookSet` (`WB-01..WB-03`, `WB-CD01..WB-CD09`), `WorkbookListeningTrack` (`code: 'WB-CD01-L01'`, `lines`, `speedHint`), `WorkbookQuestion` bao trùm cả **Khu Thực chiến Nghe–Viết** (`listen-cloze`, `listen-dictation`, `write-conjugate`, `write-translate`, `write-kanji`) lẫn **100% Mondai chuẩn JLPT N5/N4** (`jlpt-kanji-read`, `jlpt-kanji-write`, `jlpt-vocab-context`, `jlpt-synonym`, `jlpt-usage`, `jlpt-grammar-sent`, `jlpt-grammar-star`, `jlpt-grammar-passage`, `jlpt-read-short`, `jlpt-read-mid`, `jlpt-read-info`, `jlpt-listen-task`, `jlpt-listen-point`, `jlpt-listen-summary`, `jlpt-listen-utterance`, `jlpt-listen-response`).
   - Bảo đảm mỗi câu đều có: `answer`, `altAnswers?`, `explainVi`, và với bài nghe có `scriptJp + scriptVi`.
2. **Biên soạn đầy đủ 12 Bộ đề (~560+ câu):**
   - **Phần N5 Ôn nhanh (3 bộ đề · ~150 câu):** Tổng ôn rà lỗ hổng Bài 1–3 (`WB-01`), Bài 4–7 (`WB-02`), Bài 8–15 (`WB-03`), mỗi bộ ~50 câu đủ cả Khu Thực chiến Nghe–Viết và các Mondai JLPT N5.
   - **Phần N4 Thực chiến (`cd01–cd09` · 9 bộ đề · ~414 câu):** Mỗi chủ đề **46 câu** gồm **Khu A Thực chiến Nghe & Viết tay** (Nghe điền từ, Chép chính tả, Chia thể/Kính ngữ, Dịch Việt–Nhật, Lưới Kanji) + **Khu B Chuẩn JLPT N4** (phủ đủ Mondai từ vựng `用法`, ngữ pháp `★` & `文章の文法`, đọc hiểu + tìm thông tin `情報検索`, nghe đủ 5 Mondai kể cả `発話表現` & `即時応答`).

### Đợt 2 — Hệ thống Sinh PDF A4 Sắc Nét (`public/downloads/nihon-app-workbook-500.pdf`)
1. **Script xuất PDF tự động (`scripts/build-workbook-pdf.ts`):**
   - Kiểm tra công cụ render HTML → PDF trên máy (Edge/Chrome headless hoặc Playwright đã cài) với font tiếng Nhật sắc nét (`Yu Gothic` / `Meiryo` / `Noto Sans JP`), kích thước chuẩn A4 (`@page { size: A4; margin: 16mm }`), ngắt trang sạch (`break-inside: avoid`).
   - Layout PDF gồm: Trang bìa + Lộ trình sử dụng (kết hợp Web mã bài nghe) + Mục lục 12 Bộ đề + Nội dung từng Bộ đề với **Huy hiệu Mã bài nghe (`🔊 WB-xxx`)**, **dòng kẻ viết tay**, **ô vuông luyện viết Kanji**.
   - Xuất trực tiếp ra `public/downloads/nihon-app-workbook-500.pdf` để vừa có sẵn file mở ngay trên máy, vừa tải được trên Web.

### Đợt 3 — Web Companion: Phát Nghe Theo Mã Bài & Đối Chiếu Đáp Án (`/exams/workbook`)
1. **Tích hợp điều hướng (giữ nguyên 5 mục Sidebar):**
   - Gắn banner nổi bật *"Kho Bài Tập Lớn 500+ Câu (PDF + Audio Mã Bài & Đáp Án)"* vào trang `/exams` (`src/pages/Exams.tsx`) và đường dẫn phụ từ `/review`.
   - Thêm route `/exams/workbook` trong `src/App.tsx`.
2. **Giao diện Trang Web Companion (`src/pages/WorkbookPage.tsx`):**
   - **Khu vực Tải PDF & Bộ chọn 12 Bộ đề** (`Phần 1: Ôn nhanh N5` | `Phần 2: N4 Đời sống & Thực chiến`).
   - **Tab 1 · Bấm Nghe Theo Mã Bài:** Ô tìm nhanh theo mã (VD: `WB-CD02-L01`) + danh sách các track nghe của bộ đề đang chọn, dùng `playLines` (giọng A/B), thanh chỉnh tốc độ (`0.75x / 0.9x / 1.0x / 1.15x`), lặp lại câu/bài (`Loop`), mặc định **ẩn Script** khi đang làm trên giấy, có nút nhỏ *"Mở nhanh Script nếu cần"*.
   - **Tab 2 · Đáp án, Giải thích & Script:** Hiển thị trực quan theo từng câu trong Bộ đề, nút *"Hiện/Ẩn tất cả đáp án"* hoặc mở lẻ từng phần (`Nghe`, `Viết`, `Trắc nghiệm`), hiển thị Script Nhật (tương thích nút Furigana ON/OFF & bấm đọc lại từng dòng) + bản dịch Tiếng Việt + giải thích lỗi hay sai.

### Ca 4 — Kiểm thử & Nghiệm thu Toàn diện
- Viết `src/lib/workbookData.test.ts` kiểm chứng: tổng số câu ≥ 540, mọi Bộ đề đều có đủ 3 nhóm Nghe/Viết/Trắc nghiệm, không trùng ID/mã bài nghe, mọi bài nghe đều có `scriptJp`, `scriptVi` và `lines.length > 0`.
- Kiểm tra file PDF sinh ra (`file size`, số trang, hiển thị chữ Nhật) + chạy `npx tsc -b`, `npm run lint`, `npm test`, `npm run build`.
