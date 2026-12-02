# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Nâng cấp Giáo trình Nghe – Phản xạ Khẩu ngữ Chuẩn Sách Giáo Khoa (Tổng ôn Bài 1–11 & Giáo trình Du học N4+)

- **Mã dự án:** NIHON-APP-2026-V2
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Đánh giá Thực trạng Kiến thức Hiện tại (Audit)
Qua đối soát trực tiếp dữ liệu biên dịch trong `public/data/` (`21` bài gồm `b01`–`b11` và `cd00`–`cd09`):
- **Quy mô hiện có:** `1.300` từ vựng, `300` Kanji, `110` hội thoại ngắn (`b01`–`b11`), `100` kịch bản Kaiwa (`cd00`–`cd09`), `312` bài nghe tách lẻ.
- **Kết luận về trình độ N4+:**
  - *Đã đạt khung ngữ pháp & Kanji lõi N4:* `cd00`–`cd09` đã phủ Thể thông thường, Kính ngữ/Khiêm nhường ngữ (`cd01`), Khả năng (`cd02`), Điều kiện (`cd03`), Tự/Tha động từ & `〜ちゃう/〜とく` (`cd04`), Suy đoán (`cd05`), Sai khiến/Bị động (`cd06`–`cd07`), Ý chí (`cd08`), Cho-nhận nâng cao (`cd09`) cùng `300` Kanji.
  - *Chưa đạt N4+ nghe-nói thực chiến trọn vẹn* do 3 thiếu hụt:
    1. Lượng từ vựng còn mỏng (`1.300` từ), thiếu lớp từ vựng nghe giảng trên lớp, từ nối và khẩu ngữ đời sống.
    2. Hội thoại ở `b01`–`b11` ngắn và nặng thể `〜ます/〜です`; ở `cd01`–`cd09` hội thoại tách sang mục Kaiwa (`cd01.generated.dialogues = 0`), chưa có kiểm soát **100% từ mới trong bài nghe/hội thoại phải nằm trong Từ vựng của chính bài đó**.
    3. Thiếu bài nghe dạng **thầy cô giảng bài, giao bài tập, nhắc quy định trên lớp hoàn toàn bằng tiếng Nhật** và thiếu trang **Tổng ôn Bài 1–11** cô đọng.

---

## 2. Mục tiêu Sản phẩm & Nguyên tắc Thiết kế
1. **Giữ văn phong & cấu trúc chuẩn sách giáo khoa:**
   - Giao diện sạch sẽ, đánh số bài học mạch lạc (không dùng từ giật tít kiểu *"Thực chiến"*, *"Chiến thần"*, *"Siêu chủ đề"*).
   - Bảo toàn **đầy đủ tất cả chức năng học tập hiện có** trong mỗi bài (`Lý thuyết`, `Từ vựng`, `Kanji`, `Ngữ pháp`, `Viết`, `Đọc`, `Nghe`, `Hội thoại`, `Kiểm tra`).
2. **Đặt Hội thoại Nghe & Phản xạ làm trục trung tâm nội dung:**
   - Hội thoại và bài nghe sử dụng tiếng Nhật tự nhiên ngoài đời (có khẩu ngữ như `そうなんだ`, `そっか`, `〜じゃん`, `〜ちゃう` và thể ngắn bên cạnh `〜ます`/Kính ngữ đúng ngữ cảnh).
   - **Quy tắc khóa 100% Từ vựng (Lexical Coverage Gate):** Mọi từ mới xuất hiện trong phần Nghe & Hội thoại của một bài **bắt buộc** phải có trong danh sách Từ vựng của bài đó (được kiểm tra tự động khi build/test) và cho phép chạm trực tiếp vào từ trên thoại để xem nghĩa/cách đọc.
3. **Ưu tiên ngầm theo nhu cầu người sắp sang Nhật học:**
   - **Phần 1 — Nền tảng (Bài 1–11):** Bổ sung trang **Tổng ôn Bài 1–11** gọn nhẹ để ôn nhanh toàn bộ kiến thức nền trước khi bước tiếp; vẫn giữ danh sách 11 bài gốc.
   - **Phần 2 — Giáo trình sau Bài 11 (chuẩn bị du học N4 → N4+):**
     - **Đợt 1 (Ưu tiên ngầm hàng đầu):**
       - **Bài 1: Trường học & Lớp học** (`cd01`): Trọng tâm nghe hiểu thầy cô giảng bài/dặn dò trên lớp bằng tiếng Nhật, hỏi bài/xin phép thầy cô (Kính ngữ/Khiêm nhường ngữ) và trò chuyện tự nhiên với bạn cùng lớp/senpai.
       - **Bài 2: Konbini & Cửa hàng tiện lợi** (`cd02` phần 1): Nghe hiểu kính ngữ nhân viên quầy thu ngân, thanh toán, hâm đồ, hỏi mặt hàng, nói chuyện cùng bạn.
       - **Bài 3: Mua sắm & Siêu thị** (`cd02` mở rộng / tách rõ): Hỏi vị trí/size, đồ giảm giá, đổi trả, giao tiếp tại quầy.
     - **Đợt 2 (Kế thừa lộ trình N4+):** Giữ đầy đủ lối vào cho các bài còn lại (Nền tảng chuyển tiếp Bài 12–15, Tàu điện, Nhà trọ, Phòng khám, Làm thêm, Bạn bè, Kế hoạch, Nhờ vả) để nâng cấp nối tiếp theo cùng chuẩn.

---

## 3. Phạm vi Chức năng Đợt 1 (Functional Scope)

### 3.1. Khu Tổng ôn Bài 1–11 (`/tong-on` + lối vào từ Trang chủ & Học theo bài)
3 tab gọn trên cùng 1 trang:
1. **Tab Ngữ pháp tổng hợp:** Sơ đồ hóa toàn bộ mẫu câu Bài 1–11 theo nhóm chức năng (Trợ từ, Chia thể động từ, Thì & Phủ định, Tính từ, Câu hỏi/Đề nghị/Rủ rê, So sánh/Mục đích).
2. **Tab Kanji (120 chữ Bài 1–11):** Bảng tra nhanh kèm chế độ lật thẻ ôn tập trực tiếp.
3. **Tab Từ vựng (765 từ Bài 1–11):** Danh sách tìm kiếm tức thì theo chữ Nhật / Romaji / Nghĩa Việt và bộ lọc theo Bài (Bài 1–11) hoặc loại từ.

### 3.2. Cấu trúc Chuẩn Giáo Trình trên `Home` & `Units`
- **Trang `Học theo bài` (`/units`):** Chia 2 phần rõ ràng:
  - *Phần 1 — Nền tảng (Bài 1–11):* Có thẻ nổi bật dẫn vào **Tổng ôn Bài 1–11** + lưới Bài 1–11 như hiện tại.
  - *Phần 2 — Giáo trình sau Bài 11 (Đời sống Du học & N4+):* Đánh số mạch lạc chuẩn sách giáo khoa (`Bài 1: Trường học & Lớp học`, `Bài 2: Konbini & Cửa hàng tiện lợi`, `Bài 3: Mua sắm & Siêu thị`, nối tiếp các bài chuyển tiếp & đời sống khác), không gắn nhãn giật tít.
- **Trang chủ (`Home`):** Giữ bố cục quen thuộc, thêm lối vào gọn cho **Tổng ôn Bài 1–11** và lối tiếp cận tự nhiên vào phần bài học sau Bài 11.

### 3.3. Nâng cấp Trải nghiệm Nghe – Hội thoại – Phản xạ trong Bài học (`UnitPage`)
Giữ đủ 9 phần của `UnitPage`, nâng cấp lõi Nghe & Hội thoại (áp dụng trước cho Bài 1 Trường học, Bài 2 Konbini, Bài 3 Mua sắm):
- **Tích hợp trực tiếp vào `Unit` (không tách rời sang mục khác):** Bài học có cả **Bài nghe giảng / Thông báo trên lớp** (1 chiều) và **Hội thoại 2 chiều** (có khẩu ngữ `そうなんだ`, `そっか`, thể ngắn vs lịch sự).
- **Trình nghe hội thoại 3 nấc & tra từ tại chỗ:**
  1. Nấc 1: Nghe mù không chữ (tốc độ `0.85x` / `1.0x` / `1.15x`, lặp câu/đoạn).
  2. Nấc 2: Nghe kèm đánh dấu **Khẩu ngữ & Từ nối đời sống** + giải thích sắc thái.
  3. Nấc 3: Hiện đầy đủ Furigana / Dịch Việt + **chạm vào từ trong câu thoại để xem nghĩa từ kho Từ vựng của bài**.
- **Bài tập Phản xạ Nghe-Đáp:** Phát câu nói bất ngờ của thầy cô / bạn học / nhân viên + đếm ngược 3–5 giây buộc người học phản xạ trước khi xem gợi ý.

---

## 4. Tiêu chuẩn Nghiệm thu (Acceptance Criteria)
1. **AC-01:** Trang `Tổng ôn Bài 1–11` tổng hợp đầy đủ Ngữ pháp, 120 Kanji và 765 Từ vựng Bài 1–11 với tìm kiếm, lọc và lật thẻ mượt mà.
2. **AC-02:** Giao diện `Home` và `Units` giữ phong cách sạch chuẩn sách giáo khoa, chia mạch lạc Phần 1 (Tổng ôn + Bài 1–11) và Phần 2 (`Bài 1: Trường học & Lớp học`, `Bài 2: Konbini`, `Bài 3: Mua sắm` + các bài N4 còn lại).
3. **AC-03:** Các bài Đợt 1 (Trường học, Konbini, Mua sắm) giữ đủ toàn bộ tab chức năng hiện có (`Lý thuyết`, `Từ vựng`, `Kanji`, `Ngữ pháp`, `Viết`, `Đọc`, `Nghe`, `Hội thoại`, `Kiểm tra`) và được nâng cấp đầy đủ bài nghe thầy cô giảng (ở Trường học) + hội thoại khẩu ngữ tự nhiên (`そっか`, `そうなんだ`, thể ngắn & lịch sự) + nghe 3 nấc + phản xạ nghe-đáp.
4. **AC-04 (Ràng buộc từ vựng 100%):** Có test/kiểm tra tự động chứng minh 100% từ vựng mới xuất hiện trong hội thoại/bài nghe của các bài Đợt 1 đều có trong danh sách Từ vựng của chính bài đó.
5. **AC-05:** `npm run lint`, `npx tsc -b`, `npm test`, `npm run build` đạt 100% không lỗi.
