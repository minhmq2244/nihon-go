# KẾ HOẠCH TRIỂN KHAI & TỰ CHẤT VẤN (`/grill`)
## Dự án: Nihon-App — Hoàn thiện Full Web 16 Bài

- **Mã dự án:** NIHON-APP-16-LESSONS-2026
- **Giai đoạn:** Đã chốt N4 Upgrade (`/in-your-own-words` + `/grill`) — Chuyển Ca 3 (Dev)
- **Ngày lập:** 15/12/2026
- **Trạng thái:** Đang triển khai nâng chuẩn N4 toàn bộ 16 bài (Chốt 1/2/3 đã duyệt)

---

## 1. Tự chất vấn kế hoạch (`/grill`) — Rủi ro & Phương án xử lý

### Câu hỏi 1: Dữ liệu lấy từ đâu cho từng bài và từng mục?
- **Bài 1 (Trường học):**
  - **50 Kanji, 37 Động từ, 81 Ngữ pháp:** Lấy từ dữ liệu đã chốt hiện có của Bài 1 (`src/data.ts` + JPD1–3 trong `src/jpd-data/review-data.ts`), chuẩn hóa tĩnh 100%, khử trùng, bỏ ghi chú PDF/`Chú ý`, bổ sung đủ 3 trường hợp dùng thật khác nhau cho cả 37 động từ.
  - **Từ vựng lõi (`189`) & Tham khảo (`128`):** Rà soát toàn bộ tập từ vựng Bài 1 + JPD1–3 (`~305` mục hiện có), loại bỏ 13 động từ `〜します` ra khỏi Từ vựng (đã ở trang Động từ), phân loại chính xác Danh từ / Tính từ (`い`/`な`) / Trạng từ / Câu nói ngắn hay dùng (18 câu cứu nguy ở trường + câu giao tiếp/nghe hiểu), bổ sung các Tính từ (`い`/`な`), Trạng từ và Câu nói ngắn đúng chủ đề Trường học để đạt đúng: `Danh từ 83 · Tính từ 48 · Trạng từ 7 · Câu nói ngắn 51 = 189 Lõi`, và `128 Tham khảo`.
  - **Đọc hiểu (`3` bài × `4` câu) & Câu hỏi nhanh (`15` câu):** Lấy từ `src/data.ts` + `src/lesson1-readings.ts` (đủ 4 câu thật mỗi bài đọc) và `15` câu quiz thật đúng chủ đề Trường học.
- **Bài 2–16:**
  - Lấy 100% danh sách mục từ trong `PHẦN LÝ THUYẾT TOÀN BỘ 16 BÀI` (Danh từ, Tính từ gắn `い`/`な`, Trạng từ, Câu cứu nguy, Nghe hiểu, Động từ, Ngữ pháp, Kanji).
  - Với mục nào lý thuyết ghi dưới dạng danh sách từ Nhật thô, bổ sung đầy đủ: `reading` (hiragana/katakana), `vi` (nghĩa tiếng Việt chính xác), `adjectiveType` (`い`/`な` với tính từ), `ex`/`exVi` có furigana `《》`, `masu`/`te`/`group`/`particle`/`structure`/`useCases` (3 trường hợp dùng thật khác nhau) cho Động từ, `formula`/`useVi` (1 câu)/`examples` (2 câu thật đúng mẫu) cho Ngữ pháp, và `on`/`kun`/`vi`/`compounds` (kèm `reading`, `vi`) cho Kanji.
  - Mục `Tham khảo` ở Bài 2–15: giữ lại các từ tra cứu/mở rộng có sẵn đúng chủ đề trong `src/data.ts` nếu không trùng tập Lõi; bài nào không có từ ngoài Lõi thì để 0 từ.
  - Đọc hiểu Bài 2–16: giữ bài đọc hay/đúng chủ đề sẵn có trong `src/data.ts` & `src/readings-extra.ts`, viết bổ sung câu hỏi thứ 4 thật cho bài đọc chỉ có 3 câu (xóa `ensureFourQuestions`), và với Bài 16 viết 3 bài đọc dài tổng hợp toàn khóa N4 + Cầu nối N4+.
  - Câu hỏi nhanh Bài 2–16: kiểm tra và viết đủ 15 câu trắc nghiệm thật bám sát đúng lý thuyết từng bài (không trộn câu tự động từ listening với đáp án giả "Thông tin khác"); Bài 16 ghi rõ mỗi câu thuộc bài nào.
- **Hội thoại & Shadowing:** Giữ nguyên dữ liệu `dialogues` hiện có trên web cho cả 16 bài.

### Câu hỏi 2: Chỗ nào dễ mắc lỗi nhân bản / template?
1. `verbUseCases(v)` trong `src/App.tsx`: trước đây lặp lại 1 ví dụ `v.ex` cho cả 3 ô -> **Sửa:** Bắt buộc mỗi `VerbItem` lưu mảng `useCases` gồm 3 tình huống thật khác nhau (nhãn tình huống, cụm mẫu, giải thích, ví dụ có furigana `《》`, nghĩa Việt).
2. `ensureFourQuestions` trong `src/reading-utils.ts`: trước đây tự đẻ câu hỏi thứ 4 giống hệt nhau -> **Sửa:** Xóa bỏ hàm fallback này; kiểm tra cứng mọi bài đọc đều có đúng 4 câu hỏi thật.
3. `mergeJpdLessons` (`src/jpd-merge.ts`) & `normalizeLessons` (`src/normalize.ts`): trước đây chèn 80 mẫu ngữ pháp JPD133 vào Bài 2–5, chứa các mảng `fillerNouns`/`fillerAdjectives` -> **Sửa:** Ngắt hẳn khỏi `App.tsx` và `generate-full-report.ts`; đọc trực tiếp từ mảng dữ liệu tĩnh chuẩn hóa.
4. `reviewEntryToGrammar` fallback `"学校へ行きます"` hoặc câu trắc nghiệm `"Thông tin khác"` / `"Không có trong đoạn"` -> **Sửa:** Quét sạch không cho phép xuất hiện trong dữ liệu tĩnh mới.

### Câu hỏi 3: Số đếm kiểm chứng bằng cách nào?
- Viết/cập nhật script `scripts/generate-full-report.ts` (và script kiểm định `scripts/verify-lessons.mjs` / `.ts`) chạy trực tiếp trên đúng mảng `LESSONS` mà `App.tsx` render:
  1. Kiểm tra Bài 1 đạt đúng từng số: `189` lõi (`83/48/7/51`), `128` tham khảo, `50` kanji, `37` động từ, `81` ngữ pháp, `3` bài đọc (`4` câu/bài), `15` câu hỏi nhanh, Flashcard lõi `226`, Flashcard tất cả `354`.
  2. Kiểm tra Bài 2–16: không bài nào có động từ lẫn trong danh từ; mọi tính từ có `い`/`な`; mọi động từ có đủ `masu`, `te`, `particle`, `structure`, 3 `useCases` với 3 ví dụ khác nhau; mọi ngữ pháp đúng 4 trường (tên, công thức, 1 câu dùng để, đúng 2 ví dụ, không `note`); mỗi bài đúng 3 bài đọc × 4 câu, 15 quiz thật; không bị lặp/ép số giống nhau.
  3. Sinh tự động `full-web-noi-dung.md` từ dữ liệu render thật.

### Câu hỏi 4: Chỗ nào dễ làm sai đặc tả UI/UX & localStorage?
- **Sidebar & Tabs:** Phải thống nhất 1 cấu trúc cho cả 16 bài (không tách riêng `lesson.no === 1` thành layout/logic khác ở `VocabSection` hay `VerbsSection`), bỏ các khung thừa (`QuickReview3Min`, `EncounterBox`, `Lesson1QuickQuiz`, `PassiveAndShadowingFrame`), bỏ các dòng phụ đề/hướng dẫn thừa.
- **Màu sắc & Header:** Giữ đúng hex `#123a5c`, `#0e7c7b`, `#e8930c`, `#eef3f7`, gradient đầu trang; nút tròn Dark mode ở góc phải đầu trang; đầu trang bài học chỉ ghi tên bài & chủ đề; nút nghe là icon loa.
- **Ẩn chữ chính ở Kanji:** Phải ẩn chính chữ Kanji to (kèm bấm để mở lại từng chữ) khi bật nút `Ẩn từ`, bên cạnh `＋ Flashcard`.
- **Flashcard & Starred:** Bảo toàn mọi key `localStorage` cũ (`nihongo16-marks`, `nihongo16-furigana`, `nihongo16-best-quiz`, `nihongo16-personal-words`, `nihongo16-selected-vocab`, `nihongo16-selected-kanji`, `nihongo16-starred-verbs-*`, `nihongo16-starred-grammar-*`, `bai1-theme`), bổ sung `nihongo16-starred-vocab-*` cho sao Từ vựng lõi để Bài 16 lọc được `Đã gắn sao toàn web`.

---

## 2. Lộ trình thực hiện theo 4 Ca

1. **Ca 1 (BA / PM) — Hiện tại:** Hoàn thiện `docs/brief.md` và `docs/plan.md` → **Chờ User DUYỆT (Chốt 1)**.
2. **Ca 2 (UI / UX):** Lập `docs/design-system.md` chi tiết cho 8 trang thành phần, token màu sáng/tối, cấu trúc dữ liệu tĩnh tách module theo bài (`src/lessons/`), hợp đồng `localStorage` và luồng Flashcard/Đọc hiểu/Động từ/Từ vựng → **Chờ User DUYỆT (Chốt 2)**.
3. **Ca 3 (Dev):**
   - **Đợt 1 — Kiến trúc dữ liệu tĩnh (`src/lessons/`):** Tách và chuẩn hóa sạch dữ liệu 16 bài (`lesson01.ts`..`lesson16.ts` + `index.ts`), giữ nguyên kiểu & dữ liệu `dialogues` đã có, bỏ `jpd-merge.ts` / `normalize.ts` / `ensureFourQuestions` khỏi luồng render. *(Xin xác nhận Chốt 3 trước khi refactor cấu trúc file dữ liệu lớn nếu cần).*
   - **Đợt 2 — Giao diện thống nhất 16 bài (`src/App.tsx`, `src/theme.css`):** Cập nhật Header, Dark mode nút tròn góc phải, Sidebar 8 mục thống nhất, `Từ vựng lõi` (thanh ngang 4 loại, nhãn `い`/`な`, sao + lọc sao, ẩn từ/nghĩa, ＋ Flashcard), `Tham khảo` (thu gọn theo nhóm), `Kanji` (ẩn chữ chính, ＋ Flashcard), `Động từ` (trải ngang 3 trường hợp có ví dụ + loa, sao + lọc sao), `Ngữ pháp` (4 dòng, không Chú ý, sao + lọc sao), `Đọc hiểu` (3 bài × 4 câu, Nghe/Dừng gộp + loa từng câu), `Câu hỏi nhanh` (15 câu hiện đáp án + giải thích ngay), `Flashcard` (6 bộ + 3 bộ toàn web ở Bài 16, đổi mặt, trộn, Space/Arrow/Đã nhớ/Chưa nhớ có animation).
   - **Đợt 3 — Sinh báo cáo & Script kiểm chứng (`scripts/generate-full-report.ts`):** Chạy xuất `full-web-noi-dung.md` trực tiếp từ dữ liệu render.
4. **Ca 4 (QA / QC):**
   - Chạy `npm run typecheck`, `npm run build`, `npm run lint`.
   - Kiểm tra tự động toàn bộ ràng buộc dữ liệu & số đếm 16 bài.
   - Kiểm thử trình duyệt thật (Playwright / browser) qua cả 16 bài với đầy đủ tương tác: sao/lọc/ẩn, Flashcard `Space`/mũi tên/`Chưa nhớ`/đổi mặt, nút loa, Dark mode, bảo toàn `Sổ từ` & `localStorage`.
   - Báo cáo hoàn tất một lần cuối cùng kết quả kiểm chứng.
