# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Lộ trình Giao tiếp Trường học → Konbini → N4

- **Mã dự án:** NIHON-APP-2026-ROADMAP-V2
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt yêu cầu qua `/in-your-own-words` & `/grill-me`
- **Ngày lập:** 07/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Bối cảnh & Mục tiêu Nghiệp vụ

- **Hồ sơ người học:**
  - Đã học qua toàn bộ nội dung Dekiru Nihongo Bài 1–11 (`b01..b11` hiện có trong repo), nhưng phản xạ nói còn chậm và chủ yếu dùng được câu quen thuộc.
  - Dự kiến sang Nhật vào **tháng 1/2027**.
  - Quỹ thời gian học: **6 giờ tập trung mỗi ngày, 7 ngày/tuần** (`42 giờ/tuần`).
  - Thiết bị sử dụng: **Máy tính & Tablet** (dữ liệu tĩnh Markdown/JSON, `localStorage`, Web Speech API).
- **Mục tiêu kép:**
  1. Đạt kiến thức tương đương **JLPT N4** và tạo nền vững để học tiếp lên N3.
  2. Giao tiếp thực tế ngay khi sang Nhật, ưu tiên theo thứ tự: **Giai đoạn A (Trường tiếng Nhật) → Giai đoạn B (Konbini & mua sắm) → Giai đoạn C (Củng cố N4 & tình huống phát sinh)**.
- **Nguyên tắc lộ trình độc lập:**
  - Đây là **lộ trình mới độc lập**, đánh số lại từ **Bài 1**, không nối số tiếp từ Dekiru.
  - Thay thế luồng học chính hiện tại trên `/units`, `/learning-path` và `/study-plan`.
  - Dữ liệu Dekiru Bài 1–11 cũ (`b01..b11` trong `content/source/tap1..3.md` và `content/generated/`) lùi về làm **kho Tham chiếu học lại** (mở nhanh từ liên kết trong bài mới hoặc trang `/review`).

---

## 2. Phạm vi Sản phẩm (In-Scope & Out-of-Scope)

### Trong phạm vi (In-Scope)

1. **Khung Lộ trình Tổng thể (Giai đoạn A–B–C) & Timeline 6h/ngày:**
   - Thiết kế đầy đủ danh sách bài học qua 3 giai đoạn A, B, C đảm bảo độ phủ N4, kèm **ước lượng số phiên** cho mỗi bài.
   - Phân bổ trọn vẹn kiến thức **11 bài Dekiru cũ** vào khu `Tham chiếu học lại` của **3 bài mới đầu tiên (`Bài 1, Bài 2, Bài 3`)**, không dàn trải đến cuối lộ trình.
   - Cập nhật `/study-plan` theo nhịp **5 phiên/ngày = 6 giờ/ngày, 7 ngày/tuần** (Chủ nhật là ngày củng cố nhẹ hơn, không gọi là ngày nghỉ), bám mốc nước rút trước tháng 1/2027 cho Giai đoạn A & B, tiếp nối Giai đoạn C.
2. **Hạ tầng Bài học Chuẩn 10 Phần (hợp nhất luồng học bài mới):**
   - Hợp nhất trải nghiệm học mỗi bài về đúng **10 phần theo Đặc tả**, giữ phong cách giao diện hiện có của ứng dụng:
     1. **Tình huống & đích giao tiếp:** 1 câu mô tả việc người học làm được sau bài (không ép hiển thị như mục tiêu cứng).
     2. **Từ vựng theo tình huống:** Từ Nhật, cách đọc, nghĩa, ví dụ, audio TTS, ghi chú dùng, liên kết mở nhanh trong câu.
     3. **Kanji thực tiễn:** Chọn chữ xuất hiện tự nhiên trong bài/bảng hiệu; có âm On, âm Kun, nghĩa, từ ghép, audio (không chạy theo số lượng).
     4. **Ngữ pháp theo cụm & Động từ kết hợp:** Trình bày trọn cụm theo nhóm sử dụng (công thức, ý nghĩa, cách dùng, ví dụ cơ bản & thực tế, cách chia, lỗi thường gặp, mức độ trang trọng/tự nhiên, mẫu gần giống). Động từ trình bày theo cụm `động từ + trợ từ + tình huống + câu mẫu`.
     5. **Nghe đa lượt:** Từ/câu/hội thoại; nghe từng câu hoặc toàn đoạn; chỉnh tốc độ; lặp câu; điều chỉnh khoảng ngắt; ẩn/hiện transcript, furigana, romaji, bản dịch.
     6. **Hội thoại ngắn theo tình huống:** Nhiều đoạn nhỏ theo cụm kiến thức; mỗi đoạn **2 nhân vật**, khoảng **15 lượt nói**, **30–60 giây**; dữ liệu có vai, câu và khoảng ngắt để phát tuần tự; có chế độ **chọn vai và phát lời nhân vật còn lại**.
     7. **Shadowing không ghi âm:** Hai chế độ **Học** (nghe mẫu → xem transcript → đọc theo → giảm hỗ trợ) và **Thử thách** (shadowing toàn đoạn → tự thay thế thông tin bằng mẫu đã học).
     8. **Flashcard kiểu Quizlet:** Bộ Từ vựng và bộ Kanji riêng; lật thẻ, tự đánh dấu **4 trạng thái**, lọc nội dung cần ôn.
     9. **Tham chiếu học lại:** Nhúng kiến thức Bài 1–11 cũ vào câu nghe/hội thoại/ngữ cảnh mới + **nút mở nhanh về kiến thức cũ** tương ứng (không bắt làm bài kiểm tra lý thuyết độc lập).
     10. **Kết thúc phiên:** Lưu tab/phần đã xem và trạng thái nội dung cục bộ vào `localStorage`; **không chấm điểm**.
3. **Hệ thống 4 Trạng thái & Danh sách Cần học lại:**
   - Áp dụng đồng bộ 4 trạng thái (`chưa nhớ` | `đang học` | `đã nhớ` | `có thể sử dụng`) cho: **Từ vựng**, **Kanji**, **Ngữ pháp / Động từ**, và **Tham chiếu học lại**.
   - Tự động tổng hợp các mục ở trạng thái `chưa nhớ` và `đang học` vào **Danh sách nội dung cần học lại** (xem & lọc trực tiếp trong bài lẫn trên `/review`).
4. **Kana mặc định & Công tắc Hỗ trợ (`Furigana` + `Romaji`):**
   - Hiển thị mặc định: **Kanji/Kana (`Furigana ON`, `Romaji OFF`)**.
   - Bổ sung công tắc **`Romaji ON/OFF`** đồng bộ trên Topbar (cạnh `ふりがな ON/OFF`, `Che nghĩa`, `Che từ`) và trong các màn hình Từ vựng, Ngữ pháp, Nghe, Hội thoại, Shadowing.
5. **Nội dung Chi tiết Đợt 1 — Hoàn chỉnh 100% Bài 1 (Trường học):**
   - Trong đợt triển khai này, viết hoàn chỉnh dữ liệu nội dung **Bài 1** (`l01`) đạt toàn bộ tiêu chí mục 8 của Đặc tả (6 hội thoại ngắn ~15 lượt/đoạn, từ vựng trường học, kanji thực tiễn, ngữ pháp & động từ trọn cụm, nghe, shadowing 2 chế độ, flashcard, tham chiếu trực tiếp đến `b01, b02, b03, b07, b10`) để kiểm chứng chất lượng trước khi biên soạn chi tiết Bài 2..11.

### Ngoài phạm vi phiên bản đầu (Out-of-Scope)

- Tài khoản, đồng bộ đa thiết bị, backend, cơ sở dữ liệu.
- Micro, ghi âm, lưu file ghi âm, speech-to-text, chấm điểm phát âm tự động hay phân tích hiệu suất nâng cao.
- Tích hợp bài tập workbook riêng hoặc bài kiểm tra chấm điểm vào trong luồng 10 phần của bài học mới.
- Thiết kế lại toàn bộ UI/UX theo ảnh tham chiếu ngoài.
- Hỗ trợ học offline hoàn toàn (Service Worker/PWA cache toàn bộ).

---

## 3. Thiết kế Khung Lộ trình Toàn khóa (Giai đoạn A–B–C) & Phân bổ 11 Bài cũ

| Mã bài | Giai đoạn | Tên bài học | Tình huống giao tiếp chính | Trọng tâm N4 & Cụm ngữ pháp | Tham chiếu Dekiru 1–11 | Ước lượng phiên (6h/ngày = 5 phiên) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Bài 1** *(Đợt này)* | A · Trường học | Ngày đầu ở trường tiếng Nhật | Chào giáo viên, làm quen bạn cùng lớp, hỏi phòng học/vị trí, hỏi thời khóa biểu, hỏi lại khi chưa nghe rõ, xin phép ra ngoài/đến muộn/xin nghỉ | Cụm vị trí & tồn tại, hỏi/nói giờ & lịch, yêu cầu/xin phép lịch sự (`〜てもいいですか / 〜てください / 〜ていただけませんか`), lý do ngắn (`〜んです`), hỏi lại & xác nhận | **Nhóm 1/3:** `b01` (giới thiệu, `の/も`), `b02` (`ここ/これ/この`), `b03` (giờ, `ます`, `に`, `から〜まで`), `b07` (`います/あります`, `てください`), `b10` (xin phép) | **11 phiên** (~2,2 ngày) |
| **Bài 2** | A · Trường học | Trao đổi bài vở, nộp bài & sinh hoạt lớp | Hỏi bài tập & hạn nộp, xin giảng lại, mượn/trả đồ, bàn lịch học nhóm, rủ đi ăn/thư viện, đi lại đến trường | Thể thường (`普通形`) nền tảng, nêu lý do/giải thích (`〜んです / 〜ので`), làm thử (`〜てみる`), chuẩn bị trước (`〜ておく`), nhờ vả lịch sự | **Nhóm 2/3:** `b04` (phương tiện, thời lượng, tính từ), `b05` (quá khứ, lý do `から`), `b06` (rủ rê, so sánh), `b07` (`てから`) | **12 phiên** (~2,4 ngày) |
| **Bài 3** | A · Trường học | Thói quen lớp học & tư vấn giáo viên | Kể thói quen & thay đổi khi sang Nhật, hỏi năng lực/kinh nghiệm, xin tư vấn học lên/thi cử, nghe chỉ đường & nội quy trường | Thể khả năng (`可能形`), biến đổi thói quen (`〜ようになる / 〜ようにする`), lỡ/hoàn tất (`〜てしまう`), truyền đạt lời thầy (`〜と言っていました`) | **Nhóm 3/3 (Chốt hết 11 bài cũ):** `b08` (`ています`, mô tả người), `b09` (khả năng, tần suất), `b10` (`見えます/聞こえます`, chỉ đường, cấm đoán), `b11` (thói quen `たり`, `だんだん/それで`) | **12 phiên** (~2,4 ngày) |
| **Bài 4** | B · Konbini | Vào Konbini: Tìm hàng, hỏi giá & chọn món | Hỏi kệ hàng, hỏi giá/khuyến mãi/hạn dùng, so sánh cỡ/loại, xử lý khi nghe nhân viên chưa kịp | Danh từ hóa tính từ (`〜さ`), quá mức (`〜すぎる`), dễ/khó (`〜やすい / 〜にくい`), chọn lựa (`〜かどうか`), hỏi lại trong dịch vụ | *(Đã hoàn tất 11 bài cũ ở Bài 1–3; ôn tự nhiên khi gặp)* | **10 phiên** (~2 ngày) |
| **Bài 5** | B · Konbini | Quầy thu ngân: Túi, hâm nóng, đũa & thanh toán | Nghe hiểu và đáp nhanh chuỗi câu hỏi thu ngân (túi, hâm nóng, đũa/thìa, thẻ điểm, cách thanh toán, hóa đơn) | Kính ngữ dịch vụ hay nghe (`いらっしゃいませ / 〜ております / 〜でよろしいでしょうか`), giữ nguyên trạng thái (`〜まま`), `〜ようにする` | — | **10 phiên** (~2 ngày) |
| **Bài 6** | B · Konbini | Dịch vụ Konbini & Mua sắm mở rộng | Gửi/nhận bưu kiện, mua vé/in tại máy đa năng, đổi/trả hàng lỗi hoặc nhầm cỡ | Cụm câu điều kiện (`〜たら / 〜ば / 〜と / 〜なら`), cho–nhận hành động (`〜てあげる・もらう・くれる`), mục đích (`〜ために / 〜ように`) | — | **10 phiên** (~2 ngày) |
| **Bài 7** | C · Đời sống & N4 | Tàu điện, xe buýt & xử lý sự cố đi lại | Đổi tuyến, hỏi ga/cổng ra, nạp thẻ IC, báo trường khi tàu chậm | Thể bị động (`受身形`), kết quả trạng thái (`〜てある`), suy đoán (`〜かもしれない / 〜はずです`) | — | **10 phiên** (~2 ngày) |
| **Bài 8** | C · Đời sống & N4 | Nhà ở, phân loại rác & nội quy sinh hoạt | Hỏi lịch đổ rác, báo hỏng đồ trong phòng, trao đổi với quản lý/hàng xóm | Sai khiến (`使役形`) & sai khiến bị động, nghĩa vụ/không cần thiết, tương phản (`〜のに`) | — | **10 phiên** (~2 ngày) |
| **Bài 9** | C · Đời sống & N4 | Bệnh viện, hiệu thuốc & sức khỏe | Mô tả triệu chứng, nghe dặn uống thuốc, xin nghỉ ốm | Thời điểm (`〜たばかり / 〜ところ`), truyền đạt/phỏng đoán (`〜らしい / 〜ようだ / 〜みたいだ`), `〜てばかりいる` | — | **10 phiên** (~2 ngày) |
| **Bài 10** | C · Đời sống & N4 | Làm thêm (Baito) & giao tiếp nơi làm việc | Xin việc, phỏng vấn ngắn, nhận/đổi ca, nghe hướng dẫn từ quản lý | Tôn kính ngữ & Khiêm nhường ngữ trọn cụm (`尊敬語・謙譲語`), `〜てくださる / 〜ていただく` | — | **11 phiên** (~2,2 ngày) |
| **Bài 11** | C · Đời sống & N4 | Tổng hợp N4 & Phản xạ giao tiếp thực tế | Xử lý tình huống phát sinh (lạc đường, mất đồ, nhờ giúp gấp), chuyển tiếp lịch sự ↔ thân mật | Rà soát toàn bộ điểm ngữ pháp N4, liên kết câu dài, phó từ & liên từ N4 làm nền sang N3 | — | **12 phiên** (~2,4 ngày) |

---

## 4. Chi tiết Nội dung & Tiêu chí Nghiệm thu Bài 1 (Trường học)

1. **6 đoạn hội thoại ngắn (2 vai, ~15 lượt nói/đoạn, ~30–60 giây/đoạn):**
   - **D1:** Gặp giáo viên lần đầu (chào buổi sáng, giới thiệu tên/quốc tịch, hỏi cách xưng hô, phản hồi lịch sự).
   - **D2:** Làm quen bạn cùng lớp (tên, nước, lý do học tiếng Nhật, nơi ở/ký túc xá, tìm điểm chung với `も`).
   - **D3:** Hỏi phòng học và vị trí trong trường (tìm phòng học, văn phòng, thư viện, nhà vệ sinh bằng `ここ・そこ・どこ`, `あります/います`, tầng/hướng).
   - **D4:** Hỏi thời khóa biểu & giờ học (tiết 1 mấy giờ bắt đầu, giờ nghỉ trưa, lớp chiều kết thúc lúc nào, `から〜まで`, `何曜日`).
   - **D5:** Hỏi lại khi chưa nghe rõ hoặc chưa hiểu (xin nói chậm lại, hỏi nghĩa từ/cách đọc kanji trên bảng, xác nhận lại thông tin).
   - **D6:** Xin phép ra ngoài, đến muộn hoặc xin nghỉ (gõ cửa xin vào muộn, xin phép ra ngoài nghe điện thoại/đi vệ sinh, xin nghỉ buổi sau vì việc/ốm).
2. **Động từ & Ngữ pháp trọn cụm:**
   - Mọi động từ đều có cấu trúc `động từ + trợ từ + câu hỏi trả lời + tình huống + câu mẫu` (VD: `行きます`, `来ます`, `勉強します`, `質問します`, `聞きます`, `書きます`, `見ます`, `休みます`, `遅れます`, `出ます`, `入ります`...).
   - Ngữ pháp đóng gói theo cụm sử dụng hoàn chỉnh: (1) Định vị & tồn tại trong trường, (2) Hỏi & báo giờ/lịch trình, (3) Hỏi lại & xác nhận, (4) Xin phép & nêu lý do ngắn gọn. Có nhãn lịch sự (với giáo viên) vs thân mật (với bạn cùng lớp) và lỗi hay gặp.
3. **Nghe · Shadowing · Flashcard · Tham chiếu học lại:**
   - Nghe từ/câu/hội thoại với điều khiển từng câu hoặc toàn đoạn, tốc độ (`0.7x–1.2x`), lặp 1 câu/toàn đoạn, chỉnh khoảng ngắt (`0ms–2000ms`), ẩn/hiện transcript, furigana, romaji, bản dịch.
   - Shadowing tách rõ 2 chế độ: **Học** (từng bước giảm hỗ trợ) và **Thử thách** (shadowing toàn đoạn + bài tập tự thay thế thông tin người/giờ/phòng/lý do).
   - Flashcard tách riêng bộ Từ vựng và bộ Kanji với 4 trạng thái đánh dấu.
   - Tham chiếu học lại trỏ trực tiếp về `b01`, `b02`, `b03`, `b07`, `b10` kèm nút mở nhanh modal/trang chi tiết bài cũ.
4. **Kiểm tra chất lượng (Quality Gate):**
   - Tiếng Nhật tự nhiên, chính xác ngữ pháp, phù hợp trình độ N4 (mọi cách nói tự nhiên/nối âm đều có giải thích ngắn kèm nhãn lịch sự/thân mật).
   - `npx tsc -b`, `npm run lint`, `npm test`, `npm run build` PASS 100%, kèm unit test kiểm chứng cấu trúc dữ liệu Bài 1 (6 hội thoại ~15 lượt, đủ tham chiếu cũ, đủ trạng thái 4 mức).


---

# PHẦN BỔ SUNG — TINH GỌN GIAO DIỆN KANJI (BẢNG), NGỮ PHÁP & BỎ TRẠNG THÁI RƯỜM RÀ

- **Mã tác vụ:** NIHON-APP-2026-ROADMAP-UI-COMPACT
- **Giai đoạn:** Ca 1 (BA / PM) — Đã cập nhật theo góp ý bỏ trạng thái của User
- **Ngày lập:** 07/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

## Mục tiêu Tinh gọn
1. **Bỏ hoàn toàn các nút/pill trạng thái ở Từ vựng, Kanji, Ngữ pháp, Động từ & Tham chiếu học lại:**
   - Không hiển thị 4 trạng thái (`Chưa nhớ / Đang học / Đã nhớ / Có thể sử dụng`) hay bộ lọc trạng thái trong các màn hình học nội dung, giúp bảng biểu và thẻ học thoáng, sạch tối đa.
   - **Flashcard (Phần 8)** tối giản về dạng lật thẻ Quizlet thuần (Trước / Sau / Lật / Nghe / Trộn thẻ, giữ 2 nút lọc phiên đơn giản hoặc chỉ lật thẻ học liên tục).
   - **Kết thúc phiên (Phần 10)** & **`/review`**: lưu các phần đã mở cục bộ (`localStorage`), tập trung vào Kho Tham chiếu Dekiru 1–11 + ôn tập SRS/câu sai hiện có, bỏ danh sách 4 trạng thái.
2. **Kanji chuyển sang dạng bảng 4 cột sạch:** `Chữ & Hán Việt | Âm On / Kun | Nghĩa | Từ ghép tiêu biểu (🔊)`.
3. **Ngữ pháp & Động từ tinh gọn theo tab 1 cụm/lần:**
   - Chọn từng cụm ngữ pháp qua thanh tab trên cùng (không bung cùng lúc cả 4 cụm và 12 khung động từ).
   - Bên trong cụm mặc định chỉ hiển thị: **Công thức ngắn + 2 ví dụ cốt lõi (cơ bản & thực tế) + Bảng gọn Động từ đi kèm** (`Động từ 🔊 | Trợ từ trọng tâm | Câu mẫu 🔊 | Chi tiết`).
   - Toàn bộ phần **Cách dùng sâu, Lưu ý chia thể, Lỗi hay gặp, Mẫu gần giống** thu gọn vào nút toggle **`Xem giải thích chi tiết`**.
   - Chi tiết đầy đủ từng động từ (tất cả trợ từ, câu ghép, lỗi sai) mở qua **Modal gọn** khi bấm nút `Chi tiết` trên dòng động từ.
4. **Từ vựng chuyển sang bảng 4 cột gọn & giảm mật độ chữ toàn giao diện:**
   - Từ vựng chuyển từ 32 thẻ Card lớn sang **bảng 4 cột gọn**: `Từ & Cách đọc (🔊) | Nghĩa | Ví dụ (🔊) | Hội thoại` (ghi chú dùng `usageNote` thu gọn vào nút/popover nhỏ xem khi cần).
   - Rút gọn toàn bộ mô tả dài ở Header bài học, `PartOverview`, `PartShadowing`, `PartReference`, `PartSummary`, `/units`, `/learning-path` xuống còn **1 dòng súc tích**.


---

# PHẦN BỔ SUNG #2 — NÂNG CẤP GIAO DIỆN HỘI THOẠI DẠNG CHAT TRÁI–PHẢI

- **Mã tác vụ:** NIHON-APP-2026-DIALOGUE-CHAT-UI
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt qua `/in-your-own-words` & `/grill-me`
- **Ngày lập:** 07/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

## Yêu cầu Nâng cấp Phần 6 (`PartDialogue`)
1. **Bố cục bong bóng chat trái–phải tự nhiên:**
   - Tự động đặt vai bạn chọn đóng vai (mặc định Học viên / Vai `A`) nằm bên **PHẢI** (nền nhấn dịu, bo góc kiểu tin nhắn `rounded-br-sm`), đối phương nằm bên **TRÁI** (nền trắng/surface viền mảnh, `rounded-bl-sm`), kèm avatar chữ cái đầu và màu phân biệt rõ ràng.
2. **Tương tác luyện phản xạ ngay trên bóng chat:**
   - Bấm trực tiếp vào bất kỳ bóng chat nào để nghe lại câu đó.
   - Bổ sung công tắc **`Ẩn chữ Nhật lượt của tôi`** (khi bật, các bóng bên phải tạm ẩn chữ Nhật & Romaji, giữ gợi ý tiếng Việt để người học tự nói; bấm vào bóng chat để hé xem/nghe khi bí).
3. **Khung chat, thanh điều khiển dính (`sticky`) & auto-scroll:**
   - Thanh điều khiển phát (`RoadmapPlayerBar` + chọn vai + ẩn dịch/chữ của tôi) cố định dính (`sticky`) phía trên khung chat để bấm Tạm dừng / Lặp / Xong lượt bất kỳ lúc nào.
   - Khi phát tuần tự hoặc chuyển đoạn từ từ vựng (`?line=...`), tự động cuộn mượt (`scrollIntoView`) đưa bóng chat đang đọc vào tầm nhìn.


---

# PHẦN BỔ SUNG #3 — ĐỊNH DANH TÊN WEB "NIHONGO" & HIỆU ỨNG NÚT ANIMATION

- **Mã tác vụ:** NIHON-APP-2026-BRAND-AND-BUTTON-MOTION
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt qua `/in-your-own-words` & `/grill-me`
- **Ngày lập:** 10/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1 & 2)

## Yêu cầu Nghiệp vụ
1. **Định danh thống nhất tên web là `Nihongo`:**
   - Đổi tiêu đề tab trình duyệt (`index.html` `<title>`) gọn thành **`Nihongo`**.
   - Bổ sung cụm thương hiệu **`Nihongo`** cố định ở góc trái `<header>` trên **cả Trang chủ lẫn Trang bài học**:
     - Badge monogram **`日`** trên nền `--accent` (`rounded-xl`), kèm chữ đậm **`Nihongo`** và nhãn phụ nhỏ **`N5 → N4+`**.
     - Khi đang ở trong trang Bài học (`view === "lesson"`), bấm vào logo `Nihongo` sẽ đưa người học về Trang chủ (`Trang chủ · Lộ trình`).
   - Giữ nguyên toàn bộ khóa `localStorage` (`nihongo16-marks`, `nihongo16-furigana`, `nihongo16-best-quiz`, `bai1-theme`) để bảo toàn dữ liệu đang học của người dùng.
2. **Hiệu ứng Animation cho nút bấm (`Tactile Spring & Lift`):**
   - Áp dụng đồng bộ cho **tất cả `<button>` trong toàn web**:
     - Hover nâng nhẹ (`translateY(-1px)`) và bóng đổ dịu (`box-shadow`), chuyển mượt bằng easing spring/expo (`cubic-bezier(0.22, 1, 0.36, 1)`).
     - Active / Nhấn xuống lún nhẹ (`scale(0.96)`), cho cảm giác bấm rõ ràng trên cả chuột và chạm.
     - Nút chính CTA (`bg-[var(--accent)]`) có hiệu ứng ánh sáng lướt (`sheen`) chạy chéo khi hover.
     - Nút nghe âm thanh (`SpeakBtn`) và nút đánh dấu (`MarkBtns`) có nhịp phản hồi nhẹ (nhịp sóng/nảy nhẹ khi kích hoạt).
     - Không làm ảnh hưởng thẻ lật Flashcard (`[role="button"].flip-inner`) và tự động tắt toàn bộ hiệu ứng động khi hệ điều hành bật `prefers-reduced-motion: reduce`.


---

# PHẦN BỔ SUNG #4 — CỐ ĐỊNH THANH ẨN TỪ / ẨN NGHĨA & ẨN CÂU VÍ DỤ KHI BẬT ẨN TỪ

- **Mã tác vụ:** NIHON-APP-2026-STICKY-MASK-CONTROLS
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt qua `/in-your-own-words` & `/grill-me`
- **Ngày lập:** 10/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1 & 2)

## Yêu cầu Nghiệp vụ
1. **Thanh công cụ `Ẩn từ` / `Ẩn nghĩa` bám dính cố định khi cuộn trang:**
   - Khi người dùng kéo xuống dọc danh sách trong **Từ vựng (`VocabSection`)**, **Động từ (`VerbsSection`)**, và **Kanji (`KanjiSection` — nút `Ẩn nghĩa từ ghép`)**, thanh chứa các nút bật/tắt vẫn bám dính ngay bên dưới thanh tab điều hướng bài học để thao tác nhanh bất cứ lúc nào.
   - Tự động căn vị trí `top` theo chiều cao thực tế của `<nav>` bài học (kể cả khi thanh tab xuống nhiều dòng trên mobile) để không bị che khuất.
2. **Ẩn từ thì che luôn phần tiếng Nhật của câu ví dụ (và dạng chia động từ):**
   - Trong **Từ vựng**:
     - Bật **`Ẩn từ`**: che từ chính (`item.jp`) và câu ví dụ tiếng Nhật (`item.ex`) bằng chuỗi `・・・・` có thể bấm hé lại từng phần; giữ nguyên nghĩa Việt (`item.vi`, `item.exVi`) và nút loa nghe âm thanh.
     - Bật **`Ẩn nghĩa`**: che nghĩa Việt của từ (`item.vi`) và nghĩa Việt của câu ví dụ (`item.exVi`) bằng `・・・・・・` có thể bấm hé lại.
   - Trong **Động từ**:
     - Bật **`Ẩn từ`**: che động từ (`v.jp`), các dạng tiếng Nhật trong khối **Cấu trúc sử dụng** (`v.structure`, `v.masu`, `v.te`), và câu ví dụ tiếng Nhật (`v.ex`) bằng `・・・・` có thể bấm hé; chỉ giữ **Nhóm**, **Trợ từ**, **Cách dùng** và nghĩa Việt.
     - Bật **`Ẩn nghĩa`**: che nghĩa Việt của động từ (`v.vi`) và nghĩa Việt của câu ví dụ (`v.exVi`) bằng `・・・・・・` có thể bấm hé.
   - Khi người dùng bật lại `Ẩn từ` / `Ẩn nghĩa` (hoặc chuyển trạng thái bật), các ô đã từng hé thuộc loại đó được đặt lại về trạng thái ẩn sạch.


---

# PHẦN BỔ SUNG #5 — BỔ SUNG CHẾ ĐỘ CHE TỪ GHÉP KANJI TRONG PHẦN KANJI

- **Mã tác vụ:** NIHON-APP-2026-KANJI-COMPOUND-MASK
- **Giai đoạn:** Ca 1 (BA / PM) — Đã chốt qua `/in-your-own-words` & `/grill-me`
- **Ngày lập:** 10/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1 & 2)

## Yêu cầu Nghiệp vụ
1. **Nút `Ẩn từ ghép` cạnh `Ẩn nghĩa từ ghép` trong `KanjiSection`:**
   - Thêm nút **`Ẩn từ ghép`** vào `StickyMaskBar` của mục `5. Kanji` (đặt trước `Ẩn nghĩa từ ghép`, giữ hiệu ứng bám dính khi cuộn trang).
   - Khi bật **`Ẩn từ ghép`**: che toàn bộ phần tiếng Nhật & cách đọc furigana của các từ ghép (`c.jp` + `c.reading`) thành nút **`・・・・`** để người học bấm hé lại từng từ ghép; giữ nguyên chữ Kanji chính trên đầu thẻ (`k.char`, `On/Kun`, `k.vi`), nghĩa Việt của từ ghép (`c.vi`), nhãn `Từ của bài / Mở rộng` và nút loa `SpeakBtn`.
   - Hỗ trợ bật độc lập hoặc đồng thời cả **`Ẩn từ ghép`** và **`Ẩn nghĩa từ ghép`**, với trạng thái hé riêng cho từng ô và tự động đặt lại khi bật/tắt công tắc tương ứng.


---

# PHẦN BỔ SUNG #6 — THÊM BỘ THẺ TỪ GHÉP KANJI VÀO PHẦN FLASHCARD (BỎ BỘ THỦ ĐƠN)

- **Mã tác vụ:** NIHON-APP-2026-FLASHCARD-KANJI-COMPOUNDS
- **Giai đoạn:** Ca 1 (BA / PM) & Ca 2 (UI / UX)
- **Ngày lập:** 10/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1 & 2)

## Yêu cầu Nghiệp vụ
1. **Nguồn dữ liệu Flashcard Kanji là các từ ghép Kanji (không dùng chữ Hán / bộ thủ đơn lẻ):**
   - Bỏ hoàn toàn các thẻ chữ Hán đơn lẻ (`学`, `校`, `先`...) khỏi `Flashcards`.
   - Tổng hợp toàn bộ **`từ ghép` (`lesson.kanji[].compounds`)**, **lọc trùng theo `c.jp`** (ví dụ Bài 1 gồm **35 từ ghép Kanji duy nhất**: `学校`, `学生`, `大学`, `小学校`, `先週`...), gắn khóa định danh `${lesson.id}:kc:${c.jp}` để lưu `Đã nhớ / Chưa nhớ` độc lập trong `localStorage`.
   - Thanh **`1 · Học cái gì?`** gồm 4 nguồn: **`Tất cả`** (Từ vựng + Động từ + Từ ghép Kanji), **`Chỉ từ vựng`**, **`Chỉ động từ`**, **`Chỉ từ ghép Kanji`** (`kanjiTotal` từ ghép), kèm lọc **`Chỉ ôn chưa nhớ trong bộ đã chọn`**.
2. **Bộ chọn trực tiếp từng từ ghép Kanji:**
   - Khi chọn nguồn **`Tất cả`** hoặc **`Chỉ từ ghép Kanji`**, hiển thị khối **`Chọn từ ghép Kanji`** gồm các nút chọn nhanh (**`Chọn tất cả`**, **`Bỏ hết`**, **`Chỉ từ trong bài`**, **`Chỉ từ mở rộng`**) và danh sách chip từng từ ghép (`✓ 学校 · trường học`) — không hiển thị danh sách bộ thủ/chữ đơn.
3. **Thiết kế mặt trước & mặt sau thẻ Từ ghép Kanji:**
   - **Chiều `Nhật → Việt`:** Mặt trước là từ ghép + furigana (`<WordJp />`) cỡ lớn + nút loa `SpeakBtn`; mặt sau là nghĩa tiếng Việt (`c.vi`), phiên âm `学校（がっこう）`, và hộp **`Chữ Kanji cấu thành`** hiển thị thông tin On/Kun & nghĩa của các chữ Hán trong bài tạo nên từ ghép đó.
   - **Chiều `Việt → Nhật`:** Mặt trước là nghĩa tiếng Việt (`c.vi`); mặt sau là từ ghép tiếng Nhật + furigana + nút loa + hộp `Chữ Kanji cấu thành`.
