# TÀI LIỆU DESIGN SYSTEM & KIẾN TRÚC — NÂNG CẤP TOÀN DIỆN (N5 → N4+)
## Dự án: Nihon-App

- **Mã dự án:** NIHON-APP-2026-FULL-UPGRADE
- **Giai đoạn:** Ca 2 (UI / UX & Kiến trúc Hệ thống)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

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
