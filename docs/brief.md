# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Bộ Tài Liệu Bài Tập Lớn 500+ Câu (PDF) & Web Nghe Mã Bài · Đối Chiếu Đáp Án

- **Mã dự án:** NIHON-APP-2026-WORKBOOK-500PLUS
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Bối cảnh & Mục tiêu Nghiệp vụ
- **Bối cảnh người học:**
  - `N5 Bài 1–7`: Đã học qua nhưng chưa chắc đã nắm vững những gì → cần **ôn nhanh rà lỗ hổng**, không học rề rà lại từ đầu.
  - `N5 Bài 8–11`: Nhớ sơ sơ; `Bài 12–15`: Phần đệm chuyển tiếp.
  - **Mục tiêu thực tế từ ngày mai:** Học thẳng vào **giáo trình chính (`Chủ đề 1–9`, `cd01–cd09`)** để sớm ứng dụng giao tiếp đời sống khi sang Nhật (*Trường học `cd01`, Konbini `cd02`, Tàu điện `cd03`, Nhà ở & Thủ tục `cd04`, Bệnh viện `cd05`, Làm thêm `cd06`...*).
- **Nhu cầu cốt lõi:**
  - Sở hữu **1 tài liệu bài tập PDF khổ lớn (500+ câu)** chuẩn in ấn để luyện thực tế bằng giấy + bút, tránh cảm giác "chỉ bấm qua loa trên web".
  - Bao phủ **100% toàn bộ 24 bài** nhưng **tập trung mạnh vào Luyện Nghe & Bài tập Viết**.
  - **Web Companion đi kèm trên Nihon-App:** Chỉ cần nhập/bấm theo **Mã bài nghe** in trên PDF để nghe băng chuẩn xác, sau khi làm xong thì mở đúng Bộ đề trên web để đối chiếu **Đáp án, Giải thích chi tiết và Script Nhật–Việt** trực quan.

---

## 2. Phạm vi Sản phẩm (In-Scope & Out-of-Scope)

### ✅ Trong phạm vi (In-Scope)
1. **Kho Dữ liệu Bài Tập Lớn (`>= 540–580 câu`, chia 12 Bộ đề):**
   - **Phần 1 · Tổng ôn nhanh N5 (3 Bộ đề · ~150 câu):**
     - `WB-01`: N5 Bài 1–3 (48–50 câu) — Nền tảng danh từ, chỉ thị, thời gian, trợ từ & nghe viết cơ bản.
     - `WB-02`: N5 Bài 4–7 (48–50 câu) — Động từ nền, tính từ `い/な`, thể `て・ない・た`, so sánh & nghe điền.
     - `WB-03`: N5 Bài 8–15 (54–60 câu) — `〜たり`, `〜てみます`, `〜と思います`, định ngữ, quy tắc/nghĩa vụ & viết câu.
   - **Phần 2 · Thực chiến Đời sống & N4 (`cd01–cd09` — 9 Bộ đề · ~405 câu, 45 câu/bộ đề):**
     - `WB-CD01` đến `WB-CD09` (mỗi chủ đề 1 bộ đề chuyên sâu).
     - **Tỷ trọng & Cấu trúc 2 Khu tách biệt trong từng bộ đề:**
       - **Khu A — Thực chiến Nghe & Viết tay (~55%):**
         - Nghe điền từ hội thoại (`Cloze`), Nghe chép chính tả (`Dictation` có dòng kẻ trống trên PDF). Mỗi bài nghe có **Mã bài duy nhất** (`WB-CD01-L01`, ...).
         - Bài tập Viết: Chia thể động từ/Kính ngữ vào bảng, Dịch giao tiếp Việt → Nhật có dòng kẻ viết tay, Lưới ô vuông luyện viết Kanji trọng tâm.
       - **Khu B — Chuẩn Đầy Đủ 100% Mọi Dạng JLPT Thật N5/N4 (~45%):** Đảm bảo không thiếu bất kỳ Mondai chính thức nào của kỳ thi JLPT:
         - **文字・語彙 (Từ vựng – Kanji):** Đủ 5 Mondai (`問題1 漢字読み`, `問題2 表記`, `問題3 文脈規定`, `問題4 言い換え類義`, `問題5 用法`).
         - **文法・読解 (Ngữ pháp – Đọc hiểu):** Đủ 6 phần (`問題1 文の文法1`, `問題2 文の文法2 (★)`, `問題3 文章の文法` điền đoạn văn liền mạch, `問題4 Đọc ngắn`, `問題5 Đọc trung bình`, `問題6 情報検索` tra bảng/tờ rơi/thông báo).
         - **聴解 (Nghe hiểu):** Đủ cả **5 Mondai chuẩn JLPT N5/N4** (`問題1 課題理解`, `問題2 ポイント理解`, `問題3 概要理解`, `問題4 発話表現` nói câu mở lời theo tình huống mũi tên, `問題5 即時応答` phản xạ đáp lại).
     - **Nguồn Audio:** Phát trực tiếp theo Mã bài trên Web Companion (`/exams/workbook`) thông qua Web Speech API 2 vai Nam/Nữ (`playLines`), hỗ trợ chỉnh tốc độ & lặp `Loop` (không phình repo bằng `.mp3` nặng).
2. **Tài liệu PDF chuẩn in A4 (`public/downloads/nihon-app-workbook-500.pdf`):**
   - Thiết kế chuẩn trang A4, mục lục rõ ràng, phân tách từng Bộ đề & lộ trình gợi ý, đánh số câu chuẩn (`1..560+`), có **dòng kẻ viết tay + lưới ô chữ Nhật** cho phần Nghe chép & Viết, **gắn huy hiệu Mã bài Nghe (`🔊 WB-...`)** ở đầu mỗi bài nghe.
   - **Không in đáp án trực tiếp trong file đề** để người học tự làm trung thực trên giấy.
3. **Web Companion (`/exams/workbook`, giữ nguyên 5 mục Sidebar):**
   - Thẻ truy cập nổi bật đặt trong trang **`Kiểm tra (/exams)`** và liên kết gợi ý từ **`Ôn tập (/review)`**.
   - **Bộ phát Nghe theo Mã bài (`Audio Player`):** Chọn Bộ đề hoặc gõ/bấm nhanh Mã bài (`WB-CD02-L01`), phát hội thoại/câu đơn nhiều vai A/B qua `playLines`, chỉnh tốc độ (`0.75x / 0.9x / 1.0x / 1.15x`), nút lặp 1 câu/cả bài, **mặc định ẩn Script** khi đang nghe.
   - **Trình đối chiếu Đáp án – Giải thích – Script:** Chọn Bộ đề → xem toàn bộ đáp án theo từng phần (Nghe / Viết / Trắc nghiệm), bật/tắt **Script Nhật (kèm Furigana ON/OFF + bấm đọc từng dòng) + Dịch Tiếng Việt** và giải thích ngữ pháp chi tiết.
   - Nút **Tải PDF Bộ Bài Tập 500+ Câu** trực tiếp trên trang.

### ⛔ Ngoài phạm vi (Out-of-Scope)
- **KHÔNG** thay đổi 5 mục Sidebar chính trong `src/components/Layout.tsx` hoặc đưa 5 trang đang ẩn ra menu.
- **KHÔNG** khôi phục hay thực hiện setup Anki trong đợt này (đã tạm dừng theo yêu cầu User).

---

## 3. Tiêu chuẩn Nghiệm thu (Acceptance Criteria)
- **AC-01 (Quy mô & Độ phủ):** Tổng số câu hỏi đạt **≥ 540 câu**, bao phủ đủ N5 Bài 1–15 (`WB-01..WB-03`) và N4 Chủ đề 1–9 (`WB-CD01..WB-CD09`), trong đó **Nghe + Viết chiếm ≥ 75%** tổng số câu.
- **AC-02 (PDF Thực chiến):** Sinh thành công file PDF sắc nét tại `public/downloads/nihon-app-workbook-500.pdf`, đúng layout A4, hiển thị chuẩn tiếng Nhật (Kanji/Kana không lỗi font `□□`), có dòng kẻ viết & ô Kanji, có Mã bài nghe khớp 100% với Web.
- **AC-03 (Web Companion):** Truy cập mượt tại `/exams/workbook` (qua `/exams`), phát được TTS theo từng Mã bài nghe với nút tốc độ & lặp, có chế độ Ẩn/Hiện đáp án, Script Nhật–Việt (tôn trọng công tắc Furigana) và giải thích chi tiết từng câu.
- **AC-04 (Quality Gate):** `npx tsc -b`, `npm run lint`, `npm test` (bổ sung unit test kiểm tra cấu trúc ≥ 500 câu, mã bài nghe duy nhất và khớp giữa dữ liệu & bộ phát), `npm run build` đều PASS 100%.
