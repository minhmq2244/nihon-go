# TÀI LIỆU DESIGN SYSTEM & KIẾN TRÚC — NIHON-APP
## Đợt hiện tại: Bộ Tài Liệu Bài Tập Lớn 500+ Câu (PDF) & Web Companion (`/exams/workbook`)

- **Mã dự án:** NIHON-APP-2026-WORKBOOK-500PLUS
- **Giai đoạn:** Ca 2 (UI / UX & Kiến trúc Hệ thống)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

> *(Các Mục 1–4 dưới đây thuộc bản nâng cấp N5→N4+ đã hoàn thành & push ở commit `4ec978e`. **Mục 5** là thiết kế chi tiết cho giai đoạn hiện tại.)*

---

## 1. Nguyên tắc Giao diện & Ràng buộc Điều hướng
- **Hệ màu & Token chuẩn (`src/index.css`):** Sử dụng thống nhất `--c-accent` (Primary Indigo), `--c-ok` (Success Emerald), `--c-warn` (Warning Amber), `--c-bad` (Critical Red), `--c-violet` (Exam Violet), `--c-surface`, `--c-ink`, `--c-sub`, hỗ trợ trọn vẹn Light/Dark mode.
- **Bảo toàn Menu 5 mục (`Layout.tsx`):** Giữ nguyên đúng 5 mục điều hướng trên Sidebar & Bottom Nav (`Trang chủ`, `Học theo bài`, `Ôn tập`, `Nghe thụ động`, `Kiểm tra`). Không thêm `/kanji`, `/kaiwa`, `/speed-speaking`, `/speaking-exam`, `/docs` lên thanh điều hướng chính.

---

## 2. Thiết kế UI/UX & Component Đợt 1

### 2.1. Global Quick Search Modal (`src/components/GlobalSearchModal.tsx`)
- **Điểm kích hoạt:** Nút biểu tượng kính lúp + badge phím tắt `Ctrl K` đặt gọn trên Header trên cùng (bên trái `Streak`, không chạm Sidebar) + lắng nghe phím tắt `Ctrl+K` / `Cmd+K`.
- **Chỉ mục tìm kiếm (`public/data/search-index.json`):** Được `scripts/build-content.ts` xuất tự động thành file JSON nén gọn gàng chứa toàn bộ `Vocab`, `Kanji`, `Grammar` của cả 24 bài học (`b01..b15`, `cd01..cd09`). Chỉ tải về 1 lần khi mở Modal.
- **Hiển thị kết quả:** Chia nhóm `Từ vựng`, `Kanji`, `Ngữ pháp`; hỗ trợ tìm tiếng Việt không dấu/có dấu, Hiragana, Katakana, Kanji; kèm nút nghe `SpeakButton`, nhãn bài học (`Bài 12`, `N4 · Bài 3`) và click điều hướng thẳng tới tab tương ứng (`/u/:id/the` hoặc `/u/:id/ngu-phap`).

### 2.2. Hệ thống Nhắc ôn Thông minh SRS (`src/lib/srs.ts`)
- **Dữ liệu đầu vào:** Tái sử dụng trực tiếp `{ ok, bad, last }` đã lưu trong `useProgress.items` (không làm mất lịch sử học cũ của người dùng).
- **Công thức tính hạn ôn:** Chu kỳ bậc thang `[1, 3, 7, 14, 30]` ngày dựa trên chỉ số thành thạo `box = Math.max(0, Math.min(4, ok - bad * 2))`. Item được xem là *Đến hạn hôm nay* khi `Date.now() - last >= intervalDays * 86400000` (hoặc `bad > ok`).
- **Điểm hiển thị:**
  - `Home.tsx`: Thẻ thống kê *"Đến hạn ôn hôm nay"* hiển thị số thẻ cần ôn + click mở thẳng hàng đợi ôn SRS.
  - `Review.tsx`: Bổ sung tab chip thứ 3 *"Đến hạn ôn (SRS)"* bên cạnh *"Ôn tập N5"* và *"Ôn câu sai"*, dùng chung `DrillRunner` để luyện ngay.

### 2.3. Chế độ Lặp lại luyện Shadowing (Loop Mode)
- **Mở rộng `usePlaylist` & `FloatingPlayer` (`src/components/AudioPlayer.tsx`):**
  - Thêm trạng thái `loopMode: 'off' | 'line' | 'all'`.
  - Giao diện: Nút chuyển vòng `Lặp: Tắt` → `Lặp 1 câu (🔁1)` → `Lặp cả bài (🔁)` đặt ngay trong `PlayerControls` / `FloatingPlayer`.
  - Khi `loopMode === 'line'`: lặp lại chính câu đang phát `cur` sau `gapMs` cho đến khi chuyển câu hoặc dừng.
  - Khi `loopMode === 'all'`: phát hết câu cuối tự quay về câu `0`.
- **Áp dụng tại:** `DialoguePractice.tsx` (Bước 1 Nghe hội thoại) và `ListeningTab.tsx` (ScriptPlayer).

### 2.4. Ma trận Chia 7 Thể Động từ N4 & Bảng Kính ngữ (`verbConjugation.ts` & `VerbTab.tsx`)
- **Mở rộng `VerbFormKey` (`src/lib/verbConjugation.ts`):**
  - Giữ nguyên 12 thể N5 hiện có (`masu`..`teIru`) và bổ sung **8 thể N4**:
    - `potential` (Khả năng: `〜られる / 〜える`)
    - `volitional` (Ý chí thể ngắn: `〜よう / 〜おう`)
    - `conditionalBa` (Điều kiện: `〜ば`)
    - `imperative` (Mệnh lệnh: `〜ろ / 〜え`)
    - `prohibitive` (Cấm đoán: `〜るな`)
    - `passive` (Bị động: `〜られる`)
    - `causative` (Sai khiến: `〜させる`)
    - `causativePassive` (Sai khiến bị động: `〜させられる`)
- **UI trong `VerbTab.tsx`:**
  - Phân nhóm chip lọc rõ ràng `Nền tảng N5` vs `Chuyên sâu N4` ở phần chia thể.
  - Bổ sung nút *"Tra bảng Kính ngữ (尊敬語 / 謙譲語)"* mở bảng đối chiếu các cặp động từ hay thi JLPT N4 (`行く/来る/いる`, `食べる/飲む`, `言う`, `見る`, `する`, `知る`, `あげる/くれる/もらう`).

### 2.5. Vá lỗi `KanjiReviewPage` & Shortcut `UnitPage`
- `KanjiReviewPage.tsx`: Đổi mảng `ids` của preset Chuyên đề thành `['b12', 'b13', 'b14', 'b15', 'cd01', ..., 'cd09']` và tách thêm preset riêng `Hoàn tất N5 (Bài 12–15)`.
- `UnitPage.tsx`: Mở nút *"Nghe thụ động"* trên header cho toàn bộ `['b08', 'b09', 'b10', 'b11', 'cd01'..'cd09']`.

---

## 3. Thiết kế Dữ liệu Nội dung Đợt 2 (`content/` & `src/lib/vocabStoryData.ts`)
- **Đảm bảo `gaps = 0` khi chạy `npm run content`:** Bổ sung văn cảnh chứa đủ 31 từ ở Đọc `cd01`, 9 từ ở Nghe `cd01`, 20 từ ở Đọc `cd02`.
- **Chuẩn kịch bản `cd03`–`cd09`:** Mỗi file `content/generated/cd03..cd09.md` có thêm cặp `D01`, `D02` (`28–32` lượt, đủ `@@` đổi vai lịch sự/thân mật) + 3–4 bài nghe dài `12–16` câu; mọi từ mới đồng bộ về `content/source/tap4.md`.
- **Phản xạ & Tự do (`speaking/cd01..cd09.md`, `cd00.md`):** Mỗi bài có `### REFLEX` ($\ge 5$ tình huống) và `### TALKS` ($\ge 2$ đề bài nói 1 phút) để tab `noi` kích hoạt đồng bộ trên cả 24 bài.
- **Làm dày `b12–b15`:** Tăng thêm bài đọc, bài nghe và bài tập ngữ cảnh trong `cd00.md` + `splitN5Bridge.ts` phân phối cân bằng về `b12..b15`.
- **`VocabStory` (`vocabStoryData.ts`):** Bổ sung truyện ghép từ theo ngữ cảnh cho `cd01`–`cd09` hiển thị đồng nhất trong `VocabStorySection`.

---

## 4. Thiết kế Thi thử JLPT N4 & SpeakingExam N4 (Đợt 3)
- **Trang Đề kiểm tra (`src/pages/Exams.tsx` & `src/lib/jlptMockData.ts`):**
  - Ngoài 4 đề cuối Tập `t1..t4`, bổ sung khu vực **"Đề thi thử chuẩn JLPT N4 (Mock Test)"** với **2 đề hoàn chỉnh (`jlpt-n4-01`, `jlpt-n4-02`)**.
  - Giao diện phòng thi 3 chặng có đồng hồ đếm ngược độc lập từng phần:
    1. *Kiến thức ngôn ngữ — Từ vựng / Kanji* (25 phút)
    2. *Kiến thức ngôn ngữ — Ngữ pháp & Đọc hiểu* (55 phút, gồm ghép sao `★` & đoạn văn đọc hiểu)
    3. *Nghe hiểu — Mondai 1–4* (35 phút, nút phát audio TTS từng câu hỏi + hiện giải thích script sau khi nộp)
  - Màn hình kết quả hiển thị điểm từng phần theo thang 60 (Tổng 180), đánh dấu **Đạt (合格)** nếu $\ge 90/180$ và không phần nào dưới `19/60`, kèm nút xem lại đáp án sai.
- **SpeakingExam N4 (`src/lib/speakingExamData.ts` & `SpeakingExam.tsx`):**
  - Mở rộng `SpeakingExam` thêm trường `level?: 'N5' | 'N4'`, bổ sung 9 đề vấn đáp thực chiến tương ứng `cd01`–`cd09`, kèm bộ lọc `Tất cả / N5 / N4` ngay trên đầu danh sách đề trong `SpeakingExam`.

---

## 5. Design System & Kiến trúc — Bộ Tài Liệu 560+ Câu (PDF) & Web Companion

### 5.1. Bảo toàn Điều hướng 5 Mục & Điểm truy cập
- **Sidebar / Bottom Nav (`src/components/Layout.tsx`):** Giữ nguyên đúng 5 mục (`Trang chủ`, `Học theo bài`, `Ôn tập`, `Nghe thụ động`, `Kiểm tra`).
- **Điểm truy cập Web Companion (`/exams/workbook`):**
  - Đặt thẻ Banner nổi bật ngay đầu trang **`Kiểm tra` (`/exams`)** (*"Kho Bài Tập Lớn 560+ Câu · Tải PDF & Nghe Mã Bài · Đối Chiếu Đáp Án"*) kèm 2 nút CTA: `Mở Web Nghe & Đáp án` + `Tải PDF A4`.
  - Gắn thêm thẻ gợi ý nhỏ ở cuối trang **`Ôn tập` (`/review`)** trỏ về `/exams/workbook` cho người muốn ôn tập tổng hợp trên giấy.

### 5.2. Kiến trúc Module Dữ liệu (`src/lib/workbook/`)
Tách module theo từng cấp độ để đảm bảo clean code, dễ mở rộng và tối ưu kiểm thử:
- `src/lib/workbook/types.ts`: Khai báo `WorkbookSet`, `WorkbookTrack` (`code`, `title`, `kind`, `lines: { role: 'A' | 'B'; name: string; jp: string; vi: string }[]`), `WorkbookQuestion` (`num`, `section: 'practical' | 'jlpt'`, `mondai`, `prompt`, `passage?`, `situation?`, `blanks?`, `kanjiChars?`, `trackCode?`, `options?`, `answer`, `altAnswers?`, `explainVi`).
- `src/lib/workbook/n5Sets.ts`: **3 Bộ đề Tổng ôn nhanh N5 (`WB-01..WB-03`, ~150 câu):**
  - `WB-01`: N5 Bài 1–3 (`50 câu`)
  - `WB-02`: N5 Bài 4–7 (`50 câu`)
  - `WB-03`: N5 Bài 8–15 (`50 câu`)
- `src/lib/workbook/n4Sets1.ts`, `n4Sets2.ts`, `n4Sets3.ts`: **9 Bộ đề Thực chiến Đời sống & N4 (`WB-CD01..WB-CD09`, mỗi bộ 46 câu = 414 câu · Tổng toàn bộ sách = 564 câu):**
  - `n4Sets1.ts`: `WB-CD01` (Trường học & Kính ngữ), `WB-CD02` (Konbini & Mua sắm), `WB-CD03` (Tàu điện & Chỉ đường)
  - `n4Sets2.ts`: `WB-CD04` (Nhà ở & Shiyakusho), `WB-CD05` (Bệnh viện & Hiệu thuốc), `WB-CD06` (Phỏng vấn & Làm thêm)
  - `n4Sets3.ts`: `WB-CD07` (Bạn bè & Cảm xúc), `WB-CD08` (Du lịch & Tương lai), `WB-CD09` (Cho–nhận & Lễ nghi)
- `src/lib/workbook/index.ts`: Tổng hợp `WORKBOOK_SETS`, hàm `findTrackByCode(code)` và `getWorkbookSummary()`.

### 5.3. Thiết kế Cấu trúc 1 Bộ đề chuẩn (Đủ 16 Mondai JLPT + Thực chiến Nghe & Viết)
Mỗi bộ đề N4 (`46 câu`, N5 `50 câu`) tổ chức nhất quán thành **2 Khu**:
1. **KHU A · THỰC CHIẾN NGHE & VIẾT TAY (22 câu):**
   - **A1 · Nghe điền từ vào hội thoại (`Cloze`, 5 câu):** `🔊 Mã WB-xxx-L01`. Đoạn hội thoại có 5 ô đánh số `[ 1 ] .. [ 5 ]` để viết từ/trợ từ nghe được.
   - **A2 · Nghe chép chính tả (`Dictation`, 5 câu):** `🔊 Mã WB-xxx-L02`. Chừa dòng kẻ viết tay cho từng câu.
   - **A3 · Chia thể Động từ / Kính ngữ (4 câu):** Bảng trống điền nhanh thể N5/N4 hoặc 尊敬語 / 謙譲語.
   - **A4 · Dịch câu giao tiếp Việt → Nhật (4 câu):** Nêu tình huống đời sống + 2 dòng kẻ viết chữ Nhật.
   - **A5 · Luyện viết Kanji trọng tâm (4 câu):** Lưới ô vuông chuẩn `11mm × 11mm` kèm đường chéo/chữ thập mờ ở tâm + ghi chú âm Hán-Việt & cách đọc.
2. **KHU B · ĐỀ THI CHUẨN JLPT ĐỦ 16 MONDAI (24 câu):**
   - **文字・語彙 (Từ vựng – Chữ Hán · 5 câu đủ 5 Mondai):** `問題1 漢字読み`, `問題2 表記`, `問題3 文脈規定`, `問題4 言い換え類義`, `問題5 用法`.
   - **文法・読解 (Ngữ pháp – Đọc hiểu · 9 câu đủ 6 Mondai):** `問題1 文の文法1` (2 câu), `問題2 文の文法2 (★)` (2 câu), `問題3 文章の文法` (2 ô trong 1 đoạn văn), `問題4 内容理解（短文）` (1 câu), `問題5 内容理解（中文）` (1 câu), `問題6 情報検索` (1 câu đọc bảng/tờ rơi).
   - **聴解 (Nghe hiểu chuẩn JLPT · 10 câu đủ 5 Mondai):**
     - `問題1 課題理解` (2 câu · `🔊 WB-xxx-L03`): Câu hỏi + 4 lựa chọn A/B/C/D.
     - `問題2 ポイント理解` (2 câu · `🔊 WB-xxx-L04`): Câu hỏi + 4 lựa chọn A/B/C/D.
     - `問題3 概要理解` (2 câu · `🔊 WB-xxx-L05`): Khung ghi chú tóm tắt ý + 4 ô `1 / 2 / 3 / 4` (không in câu hỏi trước trên PDF đúng chuẩn thi thật).
     - `問題4 発話表現` (2 câu · `🔊 WB-xxx-L06`): Khung tình huống có chỉ định người nói **`➔ Bạn`** + 3 ô `1 / 2 / 3`.
     - `問題5 即時応答` (2 câu · `🔊 WB-xxx-L07`): Ô đánh dấu trống `1 / 2 / 3` (nghe trực tiếp câu hỏi & 3 đáp án trên băng).

### 5.4. Hệ thống Xuất Bản PDF In Ấn (`scripts/build-workbook-pdf.ts`)
- **Công cụ xuất bản:** Render HTML + CSS `@media print` qua **Microsoft Edge / Google Chrome Headless** (`--headless --print-to-pdf` đã xác minh sẵn có trên hệ thống), tạo tệp tĩnh tại `public/downloads/nihon-app-workbook-500.pdf` (không cần cài thêm gói nặng vào `node_modules`).
- **Thông số trang PDF chuẩn A4:**
  - `@page { size: A4; margin: 16mm 15mm; }`, đánh số trang `Page X / Y` ở footer và tên Bộ đề ở header.
  - Font: `'Yu Gothic UI', 'Meiryo', 'Segoe UI', sans-serif` đảm bảo Kanji, Hiragana, dấu gạch chân `<u>` và tiếng Việt có dấu hiển thị sắc nét 100%.
  - Thành phần in đặc thù: `.audio-badge` (`🔊 WB-CD01-L01`), `.write-line` (`border-bottom: 1px dashed #94a3b8; height: 8.5mm`), `.kanji-box` (`11mm × 11mm` nét chữ thập mờ `#cbd5e1`), `.star-slot` (`＿＿ ＿＿ ★ ＿＿`), `.jlpt-passage` (khung viền mảnh đánh số đoạn).
  - **Không in đáp án hay script trong file PDF** để bảo đảm tính thực chiến khi làm bài trên giấy.

### 5.5. Giao diện Web Companion (`src/pages/WorkbookPage.tsx` · `/exams/workbook`)
- **Header Trang:**
  - Nút `← Về Kiểm tra`, tiêu đề `Kho Bài Tập Lớn 564 Câu (PDF & Audio Mã Bài)`.
  - Nút **`Tải Tài Liệu PDF (A4 · 564 câu)`** (`<a href=... download>`) + ô **Tìm nhanh Mã bài Nghe** (VD: gõ `CD02-L03` nhảy thẳng tới track cần nghe).
- **Thanh Chọn Bộ Đề (12 Pill/Card gọn):** Nhóm 1 (`Ôn nhanh N5: WB-01..03`) và Nhóm 2 (`N4 Thực chiến: WB-CD01..09`).
- **2 Tab Chức năng Chính bên trong mỗi Bộ Đề:**
  1. **Tab `🎧 Nghe theo Mã bài` (`Audio Code Player`):**
     - Liệt kê các Track `L01..L07` kèm nhãn dạng bài (*Cloze, Dictation, JLPT Mondai 1..5*), số câu tương ứng trên PDF.
     - Bộ điều khiển tốc độ (`0.75x`, `0.9x`, `1.0x`, `1.15x`), nút **Lặp (`🔁 Tắt / 1 câu / Cả bài`)**, chỉ báo tiến độ lượt nói hiện tại, dùng chung engine `playLines` & `computeTurnGapMs` của `src/lib/speech.ts`.
     - **Mặc định ẨN Script** để người học làm trên giấy; có nút nhỏ *"Hiện tạm Script"* nếu bí.
  2. **Tab `📋 Đối chiếu Đáp án, Giải thích & Script`:**
     - Bộ lọc theo phần (`Tất cả | Khu A: Nghe & Viết | Khu B: Chuẩn JLPT`) + công tắc **`Hiện tất cả / Ẩn tất cả`**.
     - Mỗi câu giữ nguyên **số thứ tự & mã câu trên PDF** để tra cứu 1-1:
       - Thẻ câu hiển thị câu hỏi tóm tắt, đáp án chuẩn tô màu `--c-ok`, nút nghe phát âm `<Jp speakable />` ngay trên đáp án phần Viết, **Script Nhật–Việt** (tự động ăn theo công tắc `ふりがな ON/OFF` trên Header + click từng dòng nghe lại) và **Giải thích chi tiết Tiếng Việt**.
