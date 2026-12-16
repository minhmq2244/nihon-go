# KẾ HOẠCH TRIỂN KHAI (PLAN)
## Dự án: Nihon-App — Mở rộng Từ vựng Cảnh thật, Ngữ pháp Ưu tiên & Hội thoại (16 Bài)

1. **Cập nhật kiểu & chuẩn hóa dữ liệu (`src/data.ts`, `src/lessons/types.ts`)**:
   - Thêm `priority?: 1 | 2 | 3` cho `GrammarItem`, `isExpanded?: boolean` cho `VocabItem` / `VerbItem`, và `GrammarComparisonTable` trên `LessonContent`.
   - Bổ sung alias trong `GRAMMAR_ALIAS_MAP` để các mẫu Bài 1 khi lặp ở Bài 2–16 tự gắn nhãn `Ôn`.
   - Tự động sắp xếp ngữ pháp theo `priority` (`1 -> 2 -> 3`) trong `annotateLessonsWithNewFlags`.
2. **Mở rộng Từ vựng & Xếp hạng Ngữ pháp 16 bài (`src/lessons/lesson01.ts`..`lesson16.ts`)**:
   - Bài 1: mở rộng từ vựng cảnh thật trường học + động từ hành động theo nơi + câu cứu nguy; gộp 20 mẫu ngữ pháp ưu tiên + chia thể ngắn gọn lên `Ưu tiên 1`, lập 7 bảng so sánh; nén và phân loại toàn bộ mẫu còn lại vào `Ưu tiên 2` và `Ưu tiên 3`.
   - Bài 2–16: mở rộng từ vựng cảnh thật N5–N4 + hành động/câu cứu nguy từng bài; phân hạng `priority` 1/2/3 cho toàn bộ ngữ pháp; bổ sung bảng so sánh nhóm dễ nhầm phù hợp từng bài.
3. **Cập nhật Hội thoại, Chunks & Thu âm (`src/dialogue-film/`, `public/assets/dialogue-audio/`)**:
   - Cập nhật lời thoại Bài 1 và các câu thiếu mẫu ưu tiên/từ mở rộng ở Bài 2–16; cập nhật `LESSON1_LINE_CHUNKS`, `LESSON1_CHUNKS_DICT`, `AUTO_VOCAB_DICT`, `AUTO_PATTERNS`.
   - Dùng `edge-tts` (`ja-JP-KeitaNeural` & `ja-JP-NanamiNeural`) tạo lại `.mp3` cho mọi câu sửa đổi/thêm mới và cập nhật `dur` thực tế.
4. **Cập nhật UI (`src/App.tsx`)**:
   - Thêm badge `N4` ở `VocabSection` khi `layer === "n4"`.
   - Thêm badge `Ưu tiên 1/2/3`, bộ lọc ưu tiên và `Bảng so sánh mẫu dễ nhầm` ngay trong `GrammarSection`.
5. **Kiểm tra & Báo cáo cuối**:
   - `npm run typecheck`, `npm run build`, `git diff --check` PASS.
   - Kiểm thử Playwright trình duyệt thật Bài 1, Bài 2, Bài 16 (desktop & mobile), chụp ảnh màn hình Bài 1 Từ vựng / Ngữ pháp / Hội thoại và xuất báo cáo tổng hợp cuối cùng.
