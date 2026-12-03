# TÀI LIỆU DESIGN SYSTEM & KIẾN TRÚC — GIỌNG ĐỌC & NHỊP NGẮT NGHỈ TỰ NHIÊN
## Dự án: Nihon-App

- **Mã dự án:** NIHON-APP-2026-TTS-PROSODY
- **Giai đoạn:** Ca 2 (UI / UX & Kiến trúc Hệ thống)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 2)

---

## 1. Kiến trúc Tiền xử lý Văn bản Phát âm (`furigana.ts` & `speech.ts`)

### 1.1. Nguyên tắc Lai thông minh (Hybrid Kanji + Kana)
Thay vì đổi 100% Kanji thành Hiragana (`toReading`) khiến bộ đọc TTS mất ngữ điệu trọng âm (Pitch Accent), `speechText(text)` áp dụng quy tắc:
1. **Xử lý Số đếm & Lượng từ (khắc phục tuyệt đối lỗi rơi số):**
   - Số có dấu phẩy hàng nghìn đi kèm cách đọc (VD: `5,240円（ごせんにひゃくよんじゅうえん）`, `12,000円（いちまんにせんえん）`): bỏ dấu `,` trong cụm hoặc đọc trực tiếp số + đơn vị chuẩn (`5240円` / reading đầy đủ) để không đọc thừa chữ `"5,"`.
   - Cụm `Số + Lượng từ（cách đọc lượng từ）` (VD: `6時（じ）`, `30分（ぷん）`, `1匹（ぴき）`, `8月（がつ）`, `15日（にち）`, `2階（かい）`, `20才（さい）`): chỉ giữ **Số + Lượng từ gốc** (`6時`, `30分`, `1匹`) khi furigana chỉ chú thích phần đơn vị. Nếu furigana là cách đọc đặc biệt bao hàm cả số (`1人（ひとり）`, `2人（ふたり）`, `20才（はたち）`, `1日（ついたち）`, `1つ（ひとつ）`, `2つ（ふたつ）`) thì dùng dạng kana tương ứng.
2. **Giữ Kanji chuẩn + Từ điển ưu tiên Kana cho từ dễ đọc nhầm:**
   - Mặc định giữ nguyên phần **Kanji + Okurigana** (`t`) để TTS giữ cao độ tự nhiên của người Nhật.
   - Chỉ thay thế bằng phần đọc (`r`) khi từ thuộc nhóm đa âm đọc theo ngữ cảnh hoặc hay bị TTS đọc nhầm: `何（なに/なん）`, `明日（あした）`, `今日（きょう）`, `昨日（きのう）`, `今年（ことし）`, `方（かた/ほう）`, `日本（にほん/にっぽん）`, `一日（ついたち/いちにち）`, `大人（おとな）`, `上手（じょうず）`, `下手（へた）`, `十分（じゅうぶん）`, `人気（にんき）`, `大家（おおや）`, tên riêng có cách đọc đặc biệt, hoặc cụm ngoại lai/ký hiệu như `25%（にじゅうごパーセント）` $\rightarrow$ `25パーセント`, `Tシャツ（ティーシャツ）` $\rightarrow$ `ティーシャツ`.

### 1.2. Chuẩn hóa Khoảng trắng & Ký tự Trực quan
- **Xóa khoảng trắng tách từ (`wakachigaki`):** Loại bỏ khoảng trắng `' '` / `'　'` nằm giữa các ký tự tiếng Nhật (Hiragana, Katakana, Kanji, số, dấu câu Nhật), chỉ giữ khoảng trắng giữa các từ Latin (nếu có).
- **Làm sạch ký tự chú thích không đọc được:**
  - `【山田先生）】` $\rightarrow$ `山田先生。` (ngắt đoạn)
  - `あ（っ）` $\rightarrow$ `あっ` ; `（お）茶` $\rightarrow$ `お茶` ; `くに（国）` $\rightarrow$ `くに`
  - Loại bỏ `［`, `］`, `〔`, `〕`, `**`, thẻ HTML `<...>`.
  - Xử lý gợi ý trong ngoặc ở câu hỏi đề thi (VD: `何をしてはいけませんか。（何をしないでくださいと言われますか）`) bằng cách ngắt hơi nhẹ hoặc tách thành câu sau rõ ràng thay vì dính liền.

---

## 2. Thiết kế Nhịp Ngắt Nghỉ (Prosody & Timing Tokens)

### 2.1. Tách Đoạn dài & Nhịp thở Nội tại (`splitSpeechChunks`)
Mọi văn bản dài hoặc chứa nhiều câu đưa vào `speak()` đều được tách tự động theo ranh giới dấu câu (`。`, `！`, `？`, `……`, `...`) thành các chunk tuần tự (bỏ qua chia nhỏ nếu chỉ có 1 câu đơn ngắn).
- **Khoảng nghỉ sau dấu kết câu `。`:** `240ms` *(tỷ lệ nghịch nhẹ theo tốc độ phát để không bị trễ khi nghe nhanh)*.
- **Khoảng nghỉ sau dấu hỏi/cảm thán `？` / `！`:** `300ms`.
- **Khoảng nghỉ sau dấu ngập ngừng `……` / `...`:** `480ms` *(tái hiện nhịp ngập ngừng, suy nghĩ đặc trưng của người Nhật)*.
- Nếu user gọi `stopSpeaking()` hoặc chuyển câu mới, token `seq` tăng ngay lập tức để ngắt sạch toàn bộ chuỗi chunk còn lại.

### 2.2. Nhịp Đối Thoại Động (`computeTurnGapMs`)
Áp dụng cho `DialoguePractice.tsx` (Bước 1 & Roleplay) và `AudioPlayer.tsx`:
- **Thán từ / Aizuchi đáp nhanh** (`うん`, `はい`, `ええ`, `そう`, `そっか`, `そうなんだ`, `なるほど`, `まじで`, `へえ`, `あ、...`, độ dài $\le 14$ ký tự): **`180ms`** (tạo phản hồi tự nhiên sát nhịp thật).
- **Cùng người nói nối tiếp ý** (`prev.speaker === next.speaker`): **`200ms`**.
- **Câu trước kết thúc bằng `……` hoặc câu sau mở bằng từ ngập ngừng (`あのう`, `えっと`, `うーん`)**: **`520ms`**.
- **Đổi vai sau câu hỏi `？`**: **`340ms`**.
- **Đổi vai bình thường**: **`300ms`**.

---

## 3. Đồng bộ UI / UX & Dữ liệu Nguồn

- **Đồng bộ Tốc độ Đọc (`Settings.tsx` & `SpeakingExam.tsx`):**
  - Loại bỏ giá trị `rate: 0.9` gán cứng trong `SpeakingExam.tsx`, sử dụng trực tiếp tốc độ từ `useSettings` để nút chỉnh tốc độ luôn nhất quán trên toàn hệ thống.
  - Cập nhật câu đọc thử trong [Settings.tsx](file:///d:/02_Code/personalProject/Nihon-App/src/pages/Settings.tsx) thành mẫu câu đa dạng (gồm Kanji, số đếm, dấu phẩy `、`, câu hỏi/ngập ngừng) để người dùng kiểm tra ngay chất lượng giọng và nhịp ngắt nghỉ sau nâng cấp.
- **Giữ nguyên bố cục giao diện hiện có:** Không làm thay đổi layout 4 bước hội thoại, Passive Listening Player hay Speaking Exam; mọi nâng cấp nằm ở chất lượng âm thanh, nhịp phát và độ sạch của dữ liệu nguồn.
- **Chuẩn hóa dữ liệu nguồn (`Data Hygiene`):**
  - Sửa lỗi typo `【山田先生）】` (`speedSpeakingData.ts`), dấu ngoặc chưa chuẩn (`vocabStoryData.ts`, `passiveListeningData.ts`), và bổ sung dấu phẩy Nhật `、` đúng vị trí ngắt cụm từ ở các câu dài $\ge 25$ chữ chưa có dấu ngắt nghỉ.
