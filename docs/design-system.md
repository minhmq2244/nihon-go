# TÀI LIỆU DESIGN SYSTEM & KIẾN TRÚC — NIHON-APP
## Đợt hiện tại: Lộ trình Giao tiếp Trường học → Konbini → N4 (Hạ tầng 10 Phần & Bài 1 Mẫu)

- **Mã dự án:** NIHON-APP-2026-ROADMAP-V2
- **Giai đoạn:** Ca 2 (UI / UX & Kiến trúc Hệ thống)
- **Ngày lập:** 07/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

---

## 1. Nguyên tắc Giao diện & Bảo toàn Cấu trúc Hiện có

- **Giữ nguyên Design Tokens (`src/index.css`):** Sử dụng toàn bộ hệ biến CSS hiện tại (`--c-bg`, `--c-surface`, `--c-muted`, `--c-line`, `--c-ink`, `--c-sub`, `--c-accent`, `--c-cta`, `--c-ok`, `--c-bad`, `--c-warn`, `--c-violet`) và Light/Dark mode.
- **Bảo toàn 5 Mục Sidebar / Bottom Nav (`src/components/Layout.tsx`):**
  - Giữ nguyên: `Trang chủ (/)`, `Học theo bài (/units)`, `Ôn tập (/review)`, `Nghe thụ động (/passive-listening)`, `Kiểm tra (/exams)`.
  - Không thay đổi bố cục tổng thể theo ảnh ngoài; tối ưu cho **Desktop & Tablet** (`>= 768px`) và vẫn gọn sạch ở màn hình hẹp.
- **Mặc định chữ Nhật (`Kana trước, Romaji hỗ trợ`):**
  - Mặc định khi mở app: `furigana: true`, `showRomaji: false`.
  - Bổ sung công tắc **`Romaji ON/OFF`** trên Topbar (đặt ngay cạnh `ふりがな ON/OFF`, `Che nghĩa`, `Che từ`), đồng bộ tức thì với mọi câu/từ/hội thoại trong bài học mới.

---

## 2. Kiến trúc Dữ liệu & State (`localStorage`)

### 2.1. Dữ liệu tĩnh tách khỏi React (`content/roadmap/` → `public/data/roadmap/`)
- `content/roadmap/curriculum.json` (hoặc biên dịch từ `scripts/content/roadmap.ts` trong `scripts/build-content.ts`):
  - Danh sách **11 bài (`l01..l11`)** chia 3 giai đoạn:
    - `stage: 'A'` (Trường tiếng Nhật: `l01..l03`)
    - `stage: 'B'` (Konbini & Mua sắm: `l04..l06`)
    - `stage: 'C'` (Củng cố N4 & Tình huống thực tế: `l07..l11`)
  - Mỗi entry có: `id`, `num`, `stage`, `title`, `subtitle`, `goalSentence`, `estimatedSessions`, `ready: boolean` (`l01: true`, `l02..l11: false` ở đợt 1), `grammarFocus[]`, `dekiruRefs[]` (`l01..l03` gom trọn `b01..b11`).
- `content/roadmap/l01.json` (biên dịch sang `public/data/roadmap/l01.json`):
  - `vocab[]`: `{ id, jp, kana, romaji, meaning, usageNote, formality, example: { jp, romaji, vi }, dialogueRefId?, tags[] }`
  - `kanji[]`: `{ id, char, hanviet, on, kun, meaning, compounds: { jp, romaji, meaning }[], note? }`
  - `grammarGroups[]`: `{ id, title, formality, summary, formula, usage, conjugationNotes[], basicExamples: Ex3[], realExamples: Ex3[], mistakes: { wrong, right, tip }[], similarPatterns: { pattern, diff }[], verbs?: VerbPattern[] }`
    - Trong đó `VerbPattern` chuẩn hóa theo Đặc tả: `{ id, dict, masu, group, meaning, particles: { particle, question, situation, example: Ex3 }[], fullExample: Ex3, mistakes[] }`.
  - `listeningTracks[]`: `{ id, title, category: 'word' | 'sentence' | 'dialogue', defaultGapMs, lines: { id, speaker: 'A' | 'B', speakerLabel, jp, romaji, vi, pauseAfterMs? }[] }`
  - `dialogues[]`: 6 hội thoại ngắn (`d01..d06`), mỗi đoạn **2 nhân vật (`A`, `B`)**, **~15 lượt nói**, `durationSecHint` (`30–60s`), `roleLabels: { A, B }`, `knowledgeFocus`, `lines: { id, speaker: 'A' | 'B', jp, romaji, vi, pauseAfterMs, refTags?: string[] }[]`.
  - `shadowing[]`: tách theo hội thoại/cụm câu gồm:
    - `learnSteps`: hướng dẫn 4 mức giảm hỗ trợ (Nghe → Nhìn chữ & dịch → Ẩn dịch/Furigana → Nhìn ý nói theo).
    - `challengeSubstitutions`: `{ id, title, promptVi, baseJp, baseRomaji, slots: { label, options: { jp, romaji, vi }[] }[] }` để người học tự thay thế người, giờ, phòng học, lý do bằng mẫu đã học.
  - `oldReferences[]`: `{ id, sourceUnitId: 'b01' | 'b02' | 'b03' | 'b07' | 'b10', sourceLabel, topic, whyHere, newContextLine: { jp, romaji, vi }, oldTargetTab: 'ly-thuyet' | 'ngu-phap' | 'the' }`
- **Bảo toàn nguồn tham chiếu cũ:** `public/data/unit/b01..b11.json` tiếp tục được `scripts/build-content.ts` xuất đầy đủ để mở nhanh trong Drawer/Modal Tham chiếu học lại và trên `/review`.

### 2.2. Nâng cấp `src/store/settings.ts` & `src/store/progress.ts`
- **`useSettings` (version 3):**
  - Thêm `showRomaji: boolean` (mặc định `false`).
  - Giữ nguyên `romaji` (gõ romaji → kana cho các drill cũ), không xung đột tên trường.
- **`useProgress`:**
  - Kiểu mới `MasteryStatus = 'unlearned' | 'learning' | 'remembered' | 'usable'`:
    - `unlearned` → **Chưa nhớ** (đỏ/xám nhạt)
    - `learning` → **Đang học** (vàng hổ phách)
    - `remembered` → **Đã nhớ** (xanh dương)
    - `usable` → **Có thể sử dụng** (xanh ngọc)
  - Thêm `mastery: Record<string, MasteryStatus>` (key dạng `l01:vocab:v01`, `l01:kanji:k01`, `l01:grammar:g01`, `l01:verb:vb01`, `l01:ref:r01`).
  - Thêm `lessonLastSection: Record<string, RoadmapSectionId>` (lưu phần cuối đã xem của bài).
  - Thêm action `setMastery(key, status)` và `visitRoadmapSection(lessonId, sectionId)`.
  - Helper thuần `needsReviewItems(mastery)` trả về các mục có trạng thái `'unlearned'` hoặc `'learning'` để hiển thị ở **Danh sách cần học lại** trong bài và `/review`.

---

## 3. Thiết kế Giao diện 10 Phần Chuẩn của Bài học mới (`/learning-path/:unitId/:section`)

Thanh bước học (Step Nav) đặt cố định/cuộn ngang phía trên màn hình bài học với đúng **10 phần theo thứ tự Đặc tả**:

| # | Mã Section | Nhãn hiển thị | Thành phần UI & Tương tác chính |
| :--- | :--- | :--- | :--- |
| **1** | `overview` | `1. Tình huống` | Thẻ tình huống & 1 câu đích giao tiếp, ước lượng **11 phiên** (theo nhịp 5 phiên/ngày), bản đồ 6 đoạn hội thoại sẽ chinh phục, nút bắt đầu vào Phần 2. |
| **2** | `vocab` | `2. Từ vựng` | Lọc theo tình huống + lọc trạng thái 4 mức; mỗi mục có Từ Nhật (`Jp` tôn trọng `Furigana`), Romaji (khi `showRomaji ON`), Nghĩa, Ghi chú dùng & nhãn lịch sự, Ví dụ nghe được, nút **4 trạng thái** và nút **"Xem trong hội thoại"** nhảy thẳng tới lượt thoại chứa từ đó. |
| **3** | `kanji` | `3. Kanji` | Thẻ Kanji thực tiễn gọn đẹp: Chữ Hán lớn, Âm Hán Việt, **Âm On / Âm Kun**, Nghĩa, Từ ghép kèm nút nghe audio, và nút chọn **4 trạng thái**. |
| **4** | `grammar` | `4. Ngữ pháp & Động từ` | Hai vùng rõ ràng: **(A) Cụm ngữ pháp trọn gói** (accordion/card mở đủ 7 lớp: Công thức · Ý nghĩa · Cách dùng · Ví dụ cơ bản & thực tế · Cách chia · Lỗi thường gặp · Mức độ trang trọng & Mẫu gần giống); **(B) Bảng/Card Động từ kết hợp** (`Động từ + Trợ từ + Trả lời câu hỏi + Tình huống + Câu mẫu`), kèm chọn **4 trạng thái**. |
| **5** | `listening` | `5. Nghe` | **Trình phát Nghe đa lượt (`RoadmapAudioPlayer`):** Chọn bài nghe (từ/câu/hội thoại); phát **từng câu** hoặc **toàn đoạn**; nút tốc độ (`0.7x / 0.85x / 1.0x / 1.15x`); **Lặp (`Tắt / 1 câu / Cả đoạn`)**; thanh kéo **Khoảng ngắt (`0ms – 2000ms`)**; 4 công tắc độc lập **Transcript · Furigana · Romaji · Bản dịch**. |
| **6** | `dialogue` | `6. Hội thoại` | Danh sách **6 tình huống hội thoại (~15 lượt/đoạn, 30–60s)**; chọn vai đóng vai: **Nghe cả 2 vai / Tôi đóng Vai A / Tôi đóng Vai B** (khi đóng vai, app tự đọc lời nhân vật kia và chờ đúng khoảng ngắt để người học nói); bấm từng câu nghe lại + hiện/ẩn dịch & furigana/romaji. |
| **7** | `shadowing` | `7. Shadowing` | Hai tab chế độ (không ghi âm): **(1) Chế độ Học:** stepper 4 bước giảm hỗ trợ (Nghe mẫu → Đọc theo có transcript + dịch → Ẩn dịch/Furigana → Nhìn gợi ý đọc đuổi); **(2) Chế độ Thử thách:** phát toàn đoạn nhịp chuẩn + **Bảng Tự thay thế thông tin** (chọn nhanh biến thể tên/nơi/giờ/phòng/lý do để nói lại câu mới). |
| **8** | `flashcard` | `8. Flashcard` | Chuyển nhanh **Bộ Từ vựng** / **Bộ Kanji**; thẻ lật kiểu Quizlet (mặt trước Kanji/Kana + nút nghe, mặt sau Nghĩa + Ví dụ/Từ ghép + Romaji nếu bật); 4 nút đánh giá trạng thái ở đáy thẻ; bộ lọc **"Chỉ ôn mục chưa vững (`chưa nhớ / đang học`)"**. |
| **9** | `reference` | `9. Tham chiếu học lại` | Nhúng kiến thức **Dekiru `b01, b02, b03, b07, b10`** vào các câu nghe & hội thoại mới; mỗi thẻ có nút **"Mở nhanh bài cũ"** mở **Drawer/Modal Tham chiếu** đọc trực tiếp nội dung gốc từ `unit/b0X.json` mà không rời Bài 1, kèm nút đánh dấu **4 trạng thái**. |
| **10** | `summary` | `10. Kết thúc phiên` | Tóm tắt phiên học lưu cục bộ (`localStorage`, **không chấm điểm**): các phần đã chạm qua, thống kê số mục theo **4 trạng thái**, **Danh sách nội dung cần học lại** (bấm để nhảy thẳng lại mục đó hoặc chuyển sang Flashcard lọc ôn), và nút chuyển bài kế tiếp. |

---

## 4. Điều hướng & Các trang Hệ thống Liên quan

1. **`/units` (`src/pages/Units.tsx`) & `/learning-path` (`src/pages/LearningPath.tsx`):**
   - Hiển thị **Lộ trình mới 3 giai đoạn (A · B · C — `Bài 1..11`)** với tiến độ phiên ước lượng và thẻ tham chiếu Dekiru 1–11 gắn trên Bài 1–3.
   - **Bài 1** hiển thị nút CTA **"Vào học Bài 1 (10 phần)"** (`/learning-path/l01/overview`).
   - **Bài 2..11** hiển thị trạng thái *"Khung lộ trình · Sẵn sàng sau khi chốt Bài 1 mẫu"* kèm xem trước tình huống, trọng tâm N4 và ước lượng số phiên.
   - Có liên kết phụ nhẹ ở cuối trang dẫn sang **Kho Tham chiếu Dekiru Bài 1–11** (`/review?tab=reference`).
2. **`/study-plan` (`src/pages/StudyPlan.tsx` & `src/lib/studyPlan.ts`):**
   - Cập nhật `DAILY_BLOCKS` thành **5 phiên cố định = 6 giờ/ngày**:
     1. `90 phút` — Kiến thức mới (Từ vựng, Kanji, Ngữ pháp & Động từ theo cụm)
     2. `90 phút` — Luyện nghe đa lượt (Có transcript → Ẩn transcript → Kiểm tra hiểu)
     3. `90 phút` — Shadowing & Hội thoại theo vai
     4. `60 phút` — Flashcard & Tham chiếu học lại
     5. `30 phút` — Ôn nhẹ, xem danh sách cần học lại & chuẩn bị bài kế tiếp
   - Timeline nước rút **12/2026 → 01/2027** (7 ngày/tuần, Chủ nhật là *"Ngày củng cố nhẹ"*, không gọi là ngày nghỉ) cho Giai đoạn A & B, nối tiếp Giai đoạn C.
3. **`/review` (`src/pages/Review.tsx`):**
   - Thêm tab đầu tiên: **"Cần học lại (4 mức)"** gom toàn bộ mục `chưa nhớ` / `đang học` từ lộ trình mới.
   - Đổi nhãn tab bài cũ thành **"Kho Tham chiếu Dekiru (Bài 1–11)"** (giữ nguyên đường dẫn `/u/b01..b11/ly-thuyet` để mở tra cứu nhanh khi cần).
4. **`/home` (`src/pages/Home.tsx`):**
   - Thẻ CTA chính *"Tiếp tục học"* ưu tiên trỏ về `l01` (hoặc phần học cuối được lưu trong `lessonLastSection['l01']`).
   - Thẻ thống kê hiển thị số mục đang ở trạng thái `chưa nhớ / đang học` và tiến độ lộ trình A–B–C.
5. **Tương thích đường dẫn `/u/:id`:**
   - Nếu `id` là `l01..l11` → chuyển hướng về `/learning-path/:id/overview`.
   - Nếu `id` là `b01..b11` → giữ nguyên trang `UnitPage` làm trang xem chi tiết cho **Kho Tham chiếu Dekiru cũ**.

---

## 5. Tiêu chuẩn Kiểm thử & Nghiệm thu (Ca 4)

- **Unit Test (`vitest`):**
  - Kiểm tra dữ liệu `l01`: đủ 10 phần, đủ 6 đoạn hội thoại (~15 lượt/đoạn, 2 vai `A/B`, có `pauseAfterMs`), động từ có trợ từ + tình huống + ví dụ, tham chiếu cụ thể tới `b01, b02, b03, b07, b10`, không có câu hội thoại trống hoặc thiếu Romaji/nghĩa.
  - Kiểm tra `useSettings.showRomaji` (mặc định `false`), `useProgress` 4 trạng thái & `needsReviewItems`, `DAILY_BLOCKS` tổng đúng `360 phút` (`6 giờ`).
- **Build & Static Gate:** `npm run build` (`build-content.ts && tsc -b && vite build`), `npm run lint`, `npm test` PASS 100%.
- **Browser Check:** Kiểm tra thực tế luồng 10 phần của Bài 1, Topbar `Romaji ON/OFF`, trình phát Nghe/Hội thoại có khoảng ngắt + chọn vai, Shadowing Học/Thử thách, Flashcard 4 trạng thái, Drawer Tham chiếu `b01..b10`, trên cả Desktop và Tablet.


---

## 6. Tinh gọn Giao diện Bài học mới & Bỏ Trạng thái Rườm rà (`NIHON-APP-2026-ROADMAP-UI-COMPACT`)

### 6.1. Gỡ bỏ UI Trạng thái khỏi Từ vựng, Kanji, Ngữ pháp, Động từ & Tham chiếu cũ
- Bỏ `MasteryPicker` và `MasteryBadge` khỏi `PartVocab`, `PartKanji`, `PartGrammar`, `PartReference`.
- `PartFlashcard`: Giữ trải nghiệm lật thẻ Quizlet tối giản (Chuyển bộ Từ vựng / Kanji, Trước / Sau, Lật thẻ, Nghe phát âm, Trộn thẻ), bỏ 4 nút đánh giá trạng thái dưới đáy thẻ.
- `PartSummary`, `LearningLesson` header, `Home`, `Review`: Bỏ bộ đếm trạng thái & tab `Cần học lại` 4 mức; `PartSummary` chỉ hiển thị tiến độ các phần đã mở (`localStorage`, không chấm điểm) + link nhanh sang Flashcard và Tham chiếu Dekiru 1–11.

### 6.2. Bảng Kanji 4 cột (`PartKanji`)
- Chuyển từ lưới Card sang bảng 4 cột chuẩn (`overflow-x-auto` trên màn nhỏ):
  - `Chữ & Hán Việt` (chữ Kanji lớn `text-2xl` + nhãn Hán Việt)
  - `Âm On / Kun`
  - `Nghĩa`
  - `Từ ghép tiêu biểu` (mỗi từ ghép có nút nghe 🔊 + chữ Nhật + Romaji khi bật + nghĩa Việt gọn 1 dòng)

### 6.3. Bảng Từ vựng 4 cột gọn (`PartVocab`)
- Chuyển từ 32 Card dài sang bảng 4 cột:
  - `Từ vựng` (nút nghe 🔊 + chữ Nhật + Romaji nếu bật + badge nhỏ `Ghi chú` bấm bung ngay dưới từ nếu muốn đọc)
  - `Nghĩa` (tôn trọng `Che nghĩa`)
  - `Ví dụ` (câu Nhật + nút nghe 🔊 + dịch Việt gọn)
  - `Hội thoại` (nút nhỏ nhảy thẳng tới đoạn & câu hội thoại tương ứng)

### 6.4. Ngữ pháp theo Tab từng cụm + Bảng Động từ + Modal (`PartGrammar`)
- Thanh chọn **1 cụm ngữ pháp tại một thời điểm** (`Cụm 1..4`).
- Mặc định chỉ hiển thị: **Công thức** + **2 ví dụ cốt lõi** + **Bảng gọn Động từ đi kèm** (`Động từ 🔊 | Trợ từ | Câu mẫu 🔊 | Chi tiết`).
- Nút **`Xem giải thích chi tiết`** mở/đóng khối phụ (`Cách dùng · Lưu ý chia · Lỗi thường gặp · Mẫu gần giống`).
- Nút **`Chi tiết`** trên từng động từ mở **Modal gọn** chứa đầy đủ tất cả trợ từ, câu ghép hoàn chỉnh và lỗi hay gặp.

### 6.5. Rút gọn chữ mô tả toàn trang
- Rút ngắn các đoạn giới thiệu nhiều dòng ở `LearningLesson`, `PartOverview`, `PartDialogue`, `PartShadowing`, `PartReference`, `Units`, `LearningPath` về **1 dòng ngắn gọn**.


---

## 7. Giao diện Hội thoại Bong bóng Chat Trái–Phải (`NIHON-APP-2026-DIALOGUE-CHAT-UI`)

### 7.1. Bố cục & Đảo vai Tự động (`PartDialogue`)
- **Quy ước hướng:**
  - `myRole = roleMode === 'B' ? 'B' : 'A'`.
  - Lượt có `line.speaker === myRole` (`mine = true`) căn **PHẢI** (`justify-end`), dùng nền `bg-accent-soft/85` viền `border-accent/25`, bo góc nhắn tin `rounded-2xl rounded-br-xs`.
  - Lượt đối phương (`mine = false`) căn **TRÁI** (`justify-start`), dùng nền `bg-surface` viền `border-line`, bo góc `rounded-2xl rounded-bl-xs`.
  - Bề rộng tối đa bóng chat `max-w-[85%] sm:max-w-[78%]`, kèm **avatar tròn 32px** (`A` / `B` lấy chữ cái đầu tên nhân vật) đặt bên rìa tương ứng.

### 7.2. Tương tác & Hỗ trợ Luyện phản xạ
- **Click bóng chat:** Phát lại âm thanh của đúng lượt đó (`player.playFrom(i, true)`).
- **Công tắc `Ẩn chữ Nhật lượt của tôi`:** Khi bật, các bóng bên PHẢI tạm ẩn chữ Nhật & Romaji (chỉ giữ gợi ý dịch tiếng Việt + nhãn *"Bấm vào bóng để hé chữ Nhật"*). Người học bấm vào bóng chat cụ thể để tạm mở/lật xem `peekedLines[line.id]` khi bí.
- **Sticky Control Bar & Auto-scroll:** Thanh chọn vai + điều khiển phát (`RoadmapPlayerBar`) đặt `sticky top-28 z-10` phía trên luồng chat nền `bg-muted/30 rounded-3xl p-4`; tự động cuộn mượt (`scrollIntoView({ behavior: 'smooth', block: 'nearest' })`) tới `cur` khi đang phát hoặc tới `highlightLine` khi mở từ bảng Từ vựng.


---

## 8. Nhận diện Thương hiệu `Nihongo` & Motion System cho Nút (`NIHON-APP-2026-BRAND-AND-BUTTON-MOTION`)

### 8.1. Component `BrandMark` trên Header (`src/App.tsx`)
- **Cấu trúc hiển thị:**
  - Icon hộp vuông `h-9 w-9 rounded-xl bg-[var(--accent)] text-[var(--on-accent)]` chứa chữ **`日`** đậm (`font-extrabold`), kèm bóng nhẹ `shadow-sm`.
  - Nhãn chữ chính: **`Nihongo`** (`text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text)]`).
  - Tag phụ kế bên: **`N5 → N4+`** (`rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]`).
- **Hành vi & Responsive:**
  - Trên **Trang chủ** (`view === "home"`): nằm góc trái thanh Header (`flex flex-wrap items-center justify-between gap-3`), bên phải là 2 nút `Sáng/Tối` và `Furigana`.
  - Trên **Trang bài học** (`view === "lesson"`): nằm góc trái hàng đầu cùng nút `Trang chủ · Lộ trình` (hoặc chính `BrandMark` đóng vai trò `<button>` quay về Trang chủ để tiết kiệm diện tích và nhất quán điều hướng).
  - Tiêu đề trình duyệt (`index.html`): `<title>Nihongo</title>`.

### 8.2. Motion Spec — Tactile Spring & Lift cho mọi `<button>` (`src/theme.css`)
- **Base interactive transition (`@layer base`):**
  - Áp dụng cho `button:not(:disabled)`:
    - `cursor: pointer;`
    - `transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease, color 180ms ease, border-color 180ms ease, opacity 180ms ease;`
  - Trạng thái `:hover` (khi thiết bị hỗ trợ hover `@media (hover: hover)`):
    - `transform: translateY(-1px);`
    - `box-shadow: 0 6px 16px -6px color-mix(in srgb, var(--accent) 26%, transparent), 0 2px 6px -2px rgb(15 23 42 / 0.08);`
  - Trạng thái `:active`:
    - `transform: translateY(0) scale(0.96);`
    - `transition-duration: 90ms;`
  - Trạng thái `:focus-visible`:
    - `outline: 2px solid var(--accent); outline-offset: 2px;`
  - Tuyệt đối **không áp dụng `translateY` / `scale` chung lên `[role="button"]`** để bảo toàn hiệu ứng xoay 3D `rotateY(180deg)` của `.flip-inner`.
- **Ánh sáng lướt cho nút chính (`Sheen` trên nút CTA / Accent):**
  - Selector `button[class*="bg-[var(--accent)]"]:not(:disabled)` (hoặc lớp `.btn-sheen`): `position: relative; overflow: hidden;` với pseudo-element `::after` dải sáng nghiêng chạy ngang (`transform: translateX(-140%) → translateX(140%)` trong `550ms`) khi hover.
- **Micro-interaction cho `SpeakBtn` & `MarkBtns`:**
  - `SpeakBtn`: khi hover icon `<Volume2 />` phóng nhẹ `scale(1.08)`, khi click nháy vòng sóng ngắn (`animate-pulse` hoặc keyframes `speak-ring` `420ms`).
  - `MarkBtns`: khi trạng thái chuyển sang `known` / `unknown`, chạy keyframes `mark-pop` (`0% scale(0.9) → 55% scale(1.08) → 100% scale(1)`).
- **Accessibility (`prefers-reduced-motion: reduce`):**
  - Vô hiệu hóa toàn bộ `transition` và `animation` trên `button` và pseudo-element `::after`.


---

## 9. Thanh Ẩn từ / Ẩn nghĩa Bám dính & Ẩn Câu Ví dụ (`NIHON-APP-2026-STICKY-MASK-CONTROLS`)

### 9.1. Vị trí Sticky Tự thích ứng (`StickyMaskBar`)
- **Đo chiều cao thanh Tab bài học (`<nav>`):**
  - Gắn `navRef` lên `<nav aria-label="Các phần của bài học">` và lắng nghe `ResizeObserver` để cập nhật `style={{ "--lesson-nav-h": `${navH}px` }}` trên vùng bao bài học.
- **Khối bám dính trong `VocabSection`, `VerbsSection`, `KanjiSection`:**
  - `className="sticky z-10 mb-4 -mx-1 border-b border-[var(--border)]/80 bg-[var(--bg)]/95 px-1 py-2.5 backdrop-blur flex flex-wrap items-center gap-2"` kèm `style={{ top: "var(--lesson-nav-h, 56px)" }}`.
  - Khi thanh tab ở đầu trang chuyển chiều cao (1 dòng trên Desktop ~53px, nhiều dòng trên Mobile), thanh `Ẩn từ / Ẩn nghĩa` luôn bám sát mép dưới `<nav>` mà không bị chồng chéo hoặc trôi mất khi cuộn danh sách dài.
  - Ở `md:sticky` của mục lục bên trái (`nav[aria-label="Mục lục bài học"]`), giữ `top-16` hoặc dùng chung offset tương thích.

### 9.2. Quy tắc Che & Hé Độc lập cho Ví dụ và Cấu trúc Động từ
- **Từ vựng (`VocabSection`):**
  - Key trong `revealed`: `${item.id}:jp`, `${item.id}:vi`, `${item.id}:exJp`, `${item.id}:exVi`.
  - Khi `hideJp` bật: `item.jp` và `item.ex` ẩn thành nút `・・・・` (bấm từng nút để hé riêng). Nghĩa `item.vi`, `item.exVi` và nút loa `SpeakBtn` vẫn dùng bình thường (người học có thể nghe ví dụ rồi đoán chữ Nhật).
  - Khi `hideVi` bật: `item.vi` và `item.exVi` ẩn thành nút `・・・・・・` (bấm để hé riêng).
- **Động từ (`VerbsSection`):**
  - Key trong `revealed`: `${v.id}:jp`, `${v.id}:vi`, `${v.id}:forms`, `${v.id}:exJp`, `${v.id}:exVi`.
  - Khi `hideJp` bật:
    - Tiêu đề động từ `v.jp` → `・・・・` (bấm để hé `:jp`).
    - Khối `Cấu trúc sử dụng`: các dạng tiếng Nhật (`v.structure`, `v.masu`, `v.te`) → `・・・・` (bấm để hé `:forms`), vẫn giữ `Nhóm {v.group}`, `Trợ từ: {v.particle}`, `Cách dùng: {v.usage}`.
    - Câu ví dụ tiếng Nhật (`v.ex`) → `・・・・` (bấm để hé `:exJp`), vẫn giữ dịch Việt `v.exVi` và nút loa `SpeakBtn`.
  - Khi `hideVi` bật: `v.vi` và `v.exVi` → `・・・・・・` (bấm để hé độc lập).
- **Reset reveal khi đổi toggle:**
  - Khi bật/tắt `Ẩn từ`, xóa các key `:jp`, `:forms`, `:exJp` khỏi `revealed`.
  - Khi bật/tắt `Ẩn nghĩa`, xóa các key `:vi`, `:exVi` khỏi `revealed`.


---

## 10. Che Từ ghép Kanji trong `KanjiSection` (`NIHON-APP-2026-KANJI-COMPOUND-MASK`)

- **Thanh điều khiển `StickyMaskBar`:**
  - Nút 1: `<MaskButton active={hideJp} onClick={toggleHideJp} label="Ẩn từ ghép" />`
  - Nút 2: `<MaskButton active={hideVi} onClick={toggleHideVi} label="Ẩn nghĩa từ ghép" />`
- **Tương tác từng dòng từ ghép (`k.compounds`):**
  - Container nội dung dùng `min-w-0 flex-1 inline-flex flex-wrap items-baseline gap-x-2` để nút `・・・・` của từ ghép và `・・・・` của nghĩa (khi bật cả 2 chế độ) tách rạch ròi, dễ bấm riêng lẻ trên cả chuột và màn hình chạm.
  - Key riêng biệt: `${k.char}:${c.jp}:jp` (cho từ ghép + furigana) và `${k.char}:${c.jp}:vi` (cho nghĩa Việt).
  - Đầu thẻ Kanji (`k.char`, `On/Kun`, `k.vi`), huy hiệu `Từ của bài / Mở rộng` và nút nghe `SpeakBtn` luôn hiển thị bình thường để làm điểm tựa nhớ lại từ ghép.


---

## 11. Bộ Thẻ Từ ghép Kanji trong `Flashcards` (`NIHON-APP-2026-FLASHCARD-KANJI-COMPOUNDS`)

- **Thanh nguồn học (`1 · Học cái gì?`):**
  - 4 chip nguồn: `Tất cả ({total})`, `Chỉ từ vựng ({vocabTotal})`, `Chỉ động từ ({verbTotal})`, `Chỉ từ ghép Kanji ({kanjiTotal})`, kèm chip `Chỉ ôn chưa nhớ trong bộ đã chọn ({unknownInPool})`.
- **Khối `Chọn từ ghép Kanji` (ẩn khi `source === "vocab" || source === "verb"`):**
  - Số thứ tự tự động (`2 · Chọn từ ghép Kanji` khi `source === "kanji"`, `4 · Chọn từ ghép Kanji` khi `source === "all"`).
  - Hàng nút lọc nhanh: `Chọn tất cả`, `Bỏ hết`, `Chỉ từ trong bài`, `Chỉ từ mở rộng`.
  - Danh sách chip từng từ ghép duy nhất: `{on ? "✓ " : ""}{c.jp} · {c.vi}`.
- **Bố cục Thẻ Từ ghép Kanji (`.flip-scene`):**
  - **Badge đầu thẻ:** `Từ ghép Kanji · Trong bài` hoặc `Từ ghép Kanji · Mở rộng`.
  - **Mặt trước (`Nhật → Việt`):** `<WordJp jp={card.jp} reading={card.reading} className="text-4xl font-bold" />` + `<SpeakBtn text={card.jp} />` + gợi ý *"Bấm thẻ để lật — mặt sau có nghĩa & chữ Kanji cấu thành"*.
  - **Mặt trước (`Việt → Nhật`):** Nghĩa tiếng Việt (`text-3xl font-bold`) + gợi ý lật thẻ.
  - **Mặt sau:**
    - Đầu mặt sau: nghĩa `card.vi` + dòng `card.jp（card.reading）` (hoặc `<WordJp />` + `<SpeakBtn />` ở chiều `Việt → Nhật`).
    - Hộp **Chữ Kanji cấu thành (`renderKanjiDetail`):** liệt kê các `KanjiItem` có trong từ ghép đó (`k.char`, `k.vi`, `On: {k.on} · Kun: {k.kun}`), giúp hiểu gốc chữ Hán của từ ghép ngay khi lật thẻ.
