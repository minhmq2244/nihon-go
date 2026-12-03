# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Nâng cấp Hoàn thiện Toàn diện (N5 → N4+)

- **Mã dự án:** NIHON-APP-2026-FULL-UPGRADE
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 03/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Phạm vi Được Duyệt & Giới hạn Ràng buộc

### ✅ Trong phạm vi (In-Scope)
1. **Sửa lỗi & Tính năng UI/UX thông minh:**
   - **Sửa bug 404 trang Ôn Kanji (`KanjiReviewPage.tsx`):** Thay thế ID không còn tồn tại `cd00` bằng `b12, b13, b14, b15` trong `PRESETS`.
   - **Shortcut Nghe thụ động đồng bộ (`UnitPage.tsx`):** Hiện nút *"Nghe thụ động bài này"* cho cả `cd01`–`cd09` (tương tự `b08`–`b11`, kết nối thẳng `pl-cd01..pl-cd09`).
   - **Tìm kiếm nhanh Toàn cục (`Ctrl+K` / Nút Search trên Header):** Tra cứu tức thì **1.364+ từ vựng**, **297+ Kanji** và **137+ điểm ngữ pháp** xuyên suốt 24 bài học (nhập Việt / Kana / Kanji / Romaji), bấm nghe phát âm và nhảy thẳng tới bài chứa mục đó.
   - **Ôn tập Thông minh Spaced Repetition (SRS):** Tận dụng timestamp `last` sẵn có trong `src/store/progress.ts` để tính khoảng cách ôn (1 / 3 / 7 / 14 ngày), hiển thị hàng đợi *"Đến hạn ôn hôm nay"* tại `Home.tsx` và `Review.tsx`.
   - **Chế độ Lặp lại luyện Shadowing (Audio Loop):** Bổ sung chế độ *Lặp 1 câu* và *Lặp cả bài/đoạn* trong `AudioPlayer.tsx`, `DialoguePractice.tsx` và `ListeningTab.tsx`.
   - **Mở rộng Động từ & Kính ngữ N4 (`verbConjugation.ts` & `VerbTab.tsx`):** Bổ sung 7 thể N4 (*Khả năng, Ý chí, Mệnh lệnh, Cấm đoán, Điều kiện `ば`, Bị động, Sai khiến, Sai khiến bị động*) và bảng đối chiếu *Thể thường ↔ Tôn kính ngữ ↔ Khiêm nhường ngữ*.

2. **Đồng bộ & Hoàn thiện Nội dung Học (24 Units):**
   - **Vá độ phủ từ vựng (`npm run content`):** Xử lý dứt điểm 0 cảnh báo thiếu từ ở `cd01` (Đọc 31, Nghe 9) và `cd02` (Đọc 20).
   - **Nâng cấp `cd03`–`cd09` ngang chuẩn `cd01`–`cd02`:** Mỗi bài bổ sung **2 kịch bản flagship ~30 lượt đối qua đối lại (`D01`, `D02`)** và **bài nghe tình huống dài 12–16 dòng** giàu khẩu ngữ tự nhiên (`そっか`, `そうなんだ`, `〜ちゃう`, `〜とく`, `〜じゃん`, `なるほど`), đảm bảo 100% từ mới có mặt trong bài học.
   - **Mở khóa tab Phản xạ nói (`noi`) cho `b12`–`b15` & `cd01`–`cd09`:** Bổ sung `reflex` (phản xạ 4 giây) và `talks` (chủ đề nói 1 phút) cho tất cả 13 bài này.
   - **Làm dày `b12`–`b15` & Mở rộng `VocabStory` (`vocabStoryData.ts`):** Tăng bài tập/đọc/nghe cho 4 bài đệm N5+ và viết truyện ghép từ vựng cho `cd01`–`cd09`.

3. **Đầu ra Thi thử Chuẩn JLPT N4 & Vấn đáp N4:**
   - **2 Đề thi thử chuẩn JLPT N4 (`Mock JLPT N4`)** tích hợp trong `/exams`: Chia 3 phần bấm giờ thật (*Từ vựng–Kanji 25p* · *Ngữ pháp–Đọc hiểu 55p* · *Nghe hiểu 35p* dùng TTS tự nhiên), tính điểm chuẩn 180 và kiểm tra ngưỡng điểm liệt từng phần (`≥ 19/60`, tổng `≥ 90/180`).
   - **Mở rộng `SpeakingExam` (`speakingExamData.ts`):** Bổ sung bộ đề thi vấn đáp thực chiến cho bậc N4 bám sát `cd01`–`cd09`.

### ⛔ Ngoài phạm vi (Out-of-Scope theo chỉ đạo User)
- **KHÔNG** chỉnh sửa thanh điều hướng chính (`Layout.tsx`) hoặc đưa 5 trang phụ đang ẩn (`/kanji`, `/kaiwa`, `/speed-speaking`, `/speaking-exam`, `/docs`) lên menu / Trang chủ. Giữ nguyên cấu trúc 5 mục điều hướng hiện tại.

---

## 2. Tiêu chuẩn Nghiệm thu (Acceptance Criteria)
- **AC-01 (UI/UX & Core Tools):** `KanjiReviewPage` tải sạch 0 lỗi 404; `UnitPage` hiện nút Nghe thụ động ở `cd01–cd09`; Global Search tra được toàn bộ Từ vựng/Kanji/Ngữ pháp; SRS tính chuẩn số câu đến hạn hôm nay; Loop hoạt động ổn định trong `AudioPlayer` & `DialoguePractice`; `VerbTab` chia chuẩn đủ thể N4 + có bảng Kính ngữ.
- **AC-02 (Content Coverage):** `npm run content` đạt **0 cảnh báo thiếu từ (`gaps = 0`)** trên toàn bộ 24 bài; `cd03–cd09` đạt `D01/D02 >= 28 lượt` và bài nghe mở rộng `>= 12 câu`; `b12–b15` và `cd01–cd09` có đủ `reflex` + `talks`; `vocabStoryData.ts` đủ cho `cd01–cd09`.
- **AC-03 (Mock Exams):** Có 2 đề Mock JLPT N4 hoàn chỉnh trong `/exams` với đồng hồ 3 phần + chấm điểm chuẩn JLPT, và bộ đề SpeakingExam N4 hoạt động mượt.
- **AC-04 (Quality Gate):** `npx tsc -b`, `npm run lint`, `npm test`, `npm run build` đều PASS 100% ở cuối mỗi đợt.
