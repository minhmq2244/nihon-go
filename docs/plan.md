# KẾ HOẠCH TRIỂN KHAI THEO ĐỢT (PHASED IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Nâng cấp Hoàn thiện Toàn diện (N5 → N4+)

- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## Lộ trình Thực hiện 3 Đợt (Tuân thủ 4 Ca phòng ban, giữ nguyên Sidebar 5 mục)

### Đợt 1 — Công cụ Học thông minh, Vá lỗi & Động từ/Kính ngữ N4
1. **Sửa bug & Shortcut:**
   - Cập nhật `PRESETS` trong `src/pages/KanjiReviewPage.tsx`: bỏ `cd00`, thêm `b12..b15`.
   - Mở nút `"Nghe thụ động bài này"` trong `src/pages/UnitPage.tsx` cho toàn bộ `b08..b11` và `cd01..cd09`.
2. **Global Search (`Ctrl+K`):**
   - Tạo index tìm kiếm nhẹ trên `public/data/index.json` + lazy load dữ liệu từ vựng/Kanji/ngữ pháp, gắn nút Search gọn trên Header (cạnh Streak/Furigana, không thêm vào Sidebar).
3. **Spaced Repetition (SRS):**
   - Bổ sung `src/lib/srs.ts` tính khoảng cách ôn tập (`1d → 3d → 7d → 14d → 30d`) dựa trên `ok/bad/last` trong `src/store/progress.ts`.
   - Hiển thị huy hiệu & tab *"Đến hạn ôn (SRS)"* trong `Home.tsx` và `Review.tsx`.
4. **Shadowing Loop & Verb/Keigo N4 Matrix:**
   - Thêm tùy chọn `loopMode: 'off' | 'line' | 'all'` vào `AudioPlayer.tsx`, `DialoguePractice.tsx`, `ListeningTab.tsx`.
   - Mở rộng `src/lib/verbConjugation.ts` thêm 7 thể N4 + cập nhật `src/features/VerbTab.tsx` với bộ lọc thể N4 và tab/drawer tra cứu Kính ngữ.

### Đợt 2 — Đồng bộ Chiều sâu Nội dung (`cd01–cd09` & `b12–b15`)
1. **Khắc phục cảnh báo phủ từ:** Cập nhật bài Đọc & Nghe trong `content/generated/cd01.md` và `cd02.md` để `npm run content` về **0 cảnh báo (`gaps = 0`)**.
2. **Nâng cấp `cd03`–`cd09` (chia 2 tiểu đợt: `cd03–cd06` rồi `cd07–cd09`):**
   - Mỗi bài bổ sung 2 hội thoại dài ~30 lượt (`D01`, `D02`) + 3–4 bài nghe dài 12–16 câu vào `content/generated/cd0X.md`, đồng bộ 100% từ vựng vào `content/source/tap4.md`.
   - Bổ sung bài nghe thụ động mới vào `src/lib/passiveListeningData.ts` nếu cần đồng bộ track.
3. **Mở tab Phản xạ (`noi`) & `VocabStory` & Làm dày `b12–b15`:**
   - Bổ sung `### REFLEX` và `### TALKS` trong `content/generated/speaking/cd01..cd09.md` & `cd00.md` (phân phối sang `b12..b15` qua `splitN5Bridge.ts`).
   - Mở rộng `content/generated/cd00.md` + `splitN5Bridge.ts` để `b12–b15` giàu bài đọc, nghe và bài tập hơn.
   - Thêm truyện ghép từ vựng cho `cd01–cd09` trong `src/lib/vocabStoryData.ts`.

### Đợt 3 — Thi thử Chuẩn JLPT N4 & SpeakingExam N4
1. **2 Đề thi thử Mock JLPT N4 (`jlpt-n4-01`, `jlpt-n4-02`):**
   - Mở rộng `scripts/content/source.ts` / dữ liệu `exam` hỗ trợ cấu trúc bài thi 3 phần có `timeLimitMinutes` độc lập + phần Nghe hiểu Mondai 1–4 phát bằng `speech.ts`.
   - Cập nhật `src/pages/Exams.tsx` (không đụng Sidebar) hiển thị thêm khu vực *Thi thử chuẩn JLPT N4* với đồng hồ đếm ngược từng phần & bảng đánh giá đỗ/trượt chi tiết theo quy chuẩn JLPT (điểm tổng ≥ 90/180, mỗi phần ≥ 19/60).
2. **Bộ đề SpeakingExam N4:**
   - Bổ sung thêm các đề thi vấn đáp N4 vào `src/lib/speakingExamData.ts` (bộ lọc N5 / N4 ngay trong trang `SpeakingExam`).

### Đảm bảo Chất lượng (Ca 4: QA / QC sau mỗi Đợt)
- Bổ sung unit test cho `srs.ts`, `verbConjugation.ts` (các thể N4), Global Search, Loop logic, độ phủ 24 units (`gaps = 0`), và kiểm tra toàn diện `npm run content`, `npx tsc -b`, `npm run lint`, `npm test`, `npm run build`.
