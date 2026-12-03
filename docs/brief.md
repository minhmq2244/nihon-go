# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Nâng cấp Hệ thống Giọng đọc & Nhịp Ngắt Nghỉ Tiếng Nhật Tự nhiên

- **Mã dự án:** NIHON-APP-2026-TTS-PROSODY
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Bối cảnh & Đánh giá Hiện trạng (Audit Findings)
Qua kiểm tra toàn bộ luồng TTS ([src/lib/speech.ts](file:///d:/02_Code/personalProject/Nihon-App/src/lib/speech.ts), [src/lib/furigana.ts](file:///d:/02_Code/personalProject/Nihon-App/src/lib/furigana.ts), [src/lib/passiveEngine.ts](file:///d:/02_Code/personalProject/Nihon-App/src/lib/passiveEngine.ts), `DialoguePractice.tsx`, `SpeedSpeaking.tsx`, `SpeakingExam.tsx`) và 100% kho dữ liệu tiếng Nhật trên nhánh `main`:
1. **Lỗi nuốt chữ số đếm (`6時（じ）` $\rightarrow$ `じ`, `30分（ぷん）` $\rightarrow$ `ぷん`, `1匹（ぴき）` $\rightarrow$ `ぴき`):** Do `KANJI` regex gộp cả `0-9` vào cùng khối Kanji, `toReading()` thay cả số + lượng từ bằng mỗi phần đọc của lượng từ. Gây sai lệch nghiêm trọng ở 65 chỗ (`speakingExamData.ts`), 31 chỗ (`unit/*.json`), 27 chỗ (`passiveListeningData.ts`), 23 chỗ (`vocabStoryData.ts`).
2. **Lỗi số tiền có dấu phẩy (`5,240円（ごせんにひゃくよんじゅうえん）` $\rightarrow$ `5,ごせんにひゃくよんじゅうえん`):** 32 chỗ trong `passiveListeningData.ts` bị đọc thừa chữ số đầu trước dãy đọc đầy đủ.
3. **Suy giảm Pitch Accent (Cao độ/Trọng âm Nhật):** Việc chuyển 100% Kanji thành chuỗi pure Hiragana dài khiến bộ đọc TTS mất ngữ cảnh phân biệt từ đồng âm (`橋/箸`, `雨/飴`) và gãy ranh giới cụm từ, giọng đọc bị phẳng/đều.
4. **Khoảng trắng tách từ (`wakachigaki`) làm giật cục (`92%` dữ liệu `passiveListeningData`, `99%` `vocabStoryData`, `88%` `unit/*.json`, `64%` `speedSpeakingData`):** `speechText()` giữ nguyên khoảng trắng ASCII `' '`, khiến TTS ngắt vụn từng chữ/trợ từ thay vì đọc trôi chảy theo vế câu tự nhiên.
5. **Nhịp thở trong đoạn văn & đối thoại chưa tự nhiên:**
   - Đoạn văn dài (`SpeedSpeaking`, `SpeakingExam`) gộp 15–30 câu vào 1 lần gọi `speak()`, thiếu nhịp thở giữa câu (`。！？……`) và dễ bị trình duyệt cắt giữa chừng.
   - `DialoguePractice` dùng `gapMs` cố định `350ms–400ms` cho mọi lượt thoại; `SpeakingExam` hardcode `rate: 0.9` đè lên thiết lập người dùng.
   - Tồn tại một số lỗi text/ngoặc chưa chuẩn trong dữ liệu nguồn (`【山田先生）】`, `くに（国）`, `25%（にじゅうごパーセント）`, `Tシャツ（ティーシャツ）`, câu dài 30+ chữ thiếu dấu phẩy `、`).

## 2. Yêu cầu Chốt sau `/grill-me`
1. **Kiến trúc:** Tối ưu trực tiếp Web Speech API trên trình duyệt (100% realtime, không tốn chi phí server/MP3).
2. **Chiến lược chữ (Hybrid Kanji + Kana):** Giữ Kanji (`toBase`) làm nền để TTS phát âm chuẩn trọng âm (Pitch Accent), chỉ ưu tiên đọc theo kana ở những từ dễ đọc sai / đa âm đọc (`何`, `今日`, `明日`, `1日`, `20才（はたち）`, tên riêng/katakana chú thích), đồng thời sửa triệt để lỗi rơi số đếm & dấu phẩy hàng nghìn.
3. **Nhịp ngắt nghỉ TRONG câu & đoạn dài:** Xóa khoảng trắng tách từ (` `) khi đưa vào TTS, dọn ký tự thừa (`……`, ngoặc chú thích), tự động tách đoạn nhiều câu / vế theo dấu câu (`。！？……`) và chèn nhịp thở tự nhiên (`~180–450ms`).
4. **Nhịp đối đáp GIỮA các lượt thoại (Dynamic Turn Pause):** Tự động điều chỉnh khoảng nghỉ theo ngữ cảnh (aizuchi/thán từ ngắn `~180ms`, đổi vai bình thường `~320ms`, ngập ngừng `……` `~550ms`), và bỏ hardcode `rate: 0.9` ở `SpeakingExam`.
5. **Xử lý cả hai tầng:** Nâng cấp runtime (`furigana.ts`, `speech.ts`, `AudioPlayer.tsx`, `DialoguePractice.tsx`, `passiveEngine.ts`, `SpeakingExam.tsx`) VÀ sửa các lỗi text nguồn + bổ sung dấu phẩy `、` cho câu dài.

## 3. Tiêu chuẩn Nghiệm thu
- **AC-01:** 0 lỗi nuốt số đếm (`6時（じ）`, `30分（ぷん）`, `1匹（ぴき）`) và 0 lỗi số hàng nghìn (`5,240円`) trên toàn bộ dataset.
- **AC-02:** `speechText()` xóa 100% khoảng trắng tách từ thừa, loại bỏ ký tự không đọc được (`【...】`, chú thích ngoặc đơn không phải furigana), giữ Kanji chuẩn kết hợp từ điển/quy tắc ưu tiên kana cho từ dễ nhầm.
- **AC-03:** Các đoạn văn dài tự động ngắt thành từng câu có nhịp nghỉ giữa câu; đối thoại có nhịp nghỉ động theo ngữ cảnh (`Dynamic Turn Pause`); `SpeakingExam` dùng tốc độ theo Setting người dùng.
- **AC-04:** Đầy đủ unit tests mới cho `furigana.ts` và `speech.ts`, chạy `npm run content`, `npm run lint`, `npx tsc -b`, `npm test`, `npm run build` pass 100%.
