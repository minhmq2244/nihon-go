# KẾ HOẠCH TRIỂN KHAI (IMPLEMENTATION PLAN)
## Dự án: Nihon-App — Nâng cấp Hệ thống Giọng đọc & Nhịp Ngắt Nghỉ Tiếng Nhật Tự nhiên

- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## Các Bước Thực hiện Dự kiến (Sau khi duyệt Chốt 1 & Chốt 2)

1. **Sửa lõi phân tách Furigana & Chuẩn hóa Speech (`src/lib/furigana.ts`, `src/lib/speech.ts`):**
   - Sửa logic `align` / `parseFurigana` hoặc hàm `toSpeechText`: tách riêng chữ số (kể cả số có dấu phẩy như `5,240`) khỏi `KANJI` khi reading chỉ chứa phần đọc của lượng từ (ví dụ `6時（じ）` $\rightarrow$ giữ `6時`, `30分（ぷん）` $\rightarrow$ giữ `30分`, `1匹（ぴき）` $\rightarrow$ giữ `1匹`; nhưng vẫn xử lý chuẩn các cụm đọc đặc biệt bao gồm cả số như `1人（ひとり）`, `20才（はたち）`, `8月（がつ）` giữ `8月`).
   - Áp dụng **Hybrid Kanji/Kana**: giữ Kanji gốc cho từ thông dụng để TTS giữ nguyên Pitch Accent tự nhiên, chỉ thay thế kana cho từ đa âm/dễ nhầm (từ điển ngoại lệ + quy tắc kiểm tra reading đặc biệt như `明日`, `今日`, `何`, `方`, `一日`, `二十歳/20才`, `一人`, `二人`, katakana trong ngoặc như `25%（にじゅうごパーセント）` $\rightarrow$ `25パーセント`, `Tシャツ（ティーシャツ）`).
   - Chuẩn hóa ký tự đưa vào TTS: xóa khoảng trắng tách từ giữa các ký tự tiếng Nhật (chỉ giữ space giữa các từ Latin nếu có), chuyển `……` / `...` thành điểm ngắt nghỉ hợp lý, loại bỏ ngoặc chú thích thừa (`【...】`, `（国）`, `［］`).

2. **Bộ tách câu thông minh & Nhịp nghỉ động (`src/lib/speech.ts`, `AudioPlayer.tsx`, `DialoguePractice.tsx`, `passiveEngine.ts`, `SpeakingExam.tsx`):**
   - Tách văn bản dài nhiều câu theo dấu ngắt (`。`, `！`, `？`, `……`) thành chuỗi phát tuần tự kèm thời gian nghỉ tự nhiên (câu ngắn/cảm thán, kết câu `。`/`？`, ngập ngừng `……`), tránh lỗi cắt tiếng trên Chrome và giúp người nghe dễ theo dõi.
   - Bổ sung hàm tính `computeTurnGapMs(prevLine, nextLine, baseGapMs)` cho `DialoguePractice` / `AudioPlayer` để tạo nhịp đối đáp tự nhiên (aizuchi ngắn nghỉ nhanh ~180ms, đổi vai thường ~320ms, câu có `……` nghỉ ~550ms).
   - Loại bỏ hardcode `rate: 0.9` ở `SpeakingExam.tsx`, đồng bộ theo `useSettings.getState().rate`.

3. **Làm sạch dữ liệu nguồn & Bổ sung dấu phẩy tự nhiên (`content/`, `src/lib/*Data.ts`):**
   - Sửa lỗi typo `【山田先生）】` trong `speedSpeakingData.ts`.
   - Chuẩn hóa ngoặc chú thích trong `vocabStoryData.ts` (`あ（っ）`, `くに（国）`, `（お）茶（ちゃ）`), `speakingExamData.ts`, và `passiveListeningData.ts`.
   - Bổ sung dấu phẩy ngắt vế Nhật (`、`) vào các câu dài >=25 ký tự đang thiếu dấu ngắt ở `content/generated/` và `passiveListeningData.ts` / `speedSpeakingData.ts` / `vocabStoryData.ts`.

4. **Ca 4 (QA / QC):**
   - Viết unit test bao phủ các edge case số đếm (`6時（じ）`, `30分（ぷん）`, `5,240円（...）`), Hybrid Kanji/Kana, xóa khoảng trắng, tách câu và nhịp nghỉ động trong `furigana.test.ts` & `speech.test.ts`.
   - Chạy kiểm tra toàn bộ: `npm run content`, `npm run lint`, `npx tsc -b`, `npm test`, `npm run build`.
