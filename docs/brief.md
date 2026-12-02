# TÀI LIỆU ĐẶC TẢ NGHIỆP VỤ (PROJECT BRIEF)
## Dự án: Nihon-App — Tách Bài gộp `Hoàn tất N5 (12–15)` thành 4 Bài Riêng Biệt (Bài 12, 13, 14, 15)

- **Mã dự án:** NIHON-APP-2026-V5
- **Giai đoạn:** Ca 1 (BA / PM)
- **Ngày lập:** 02/12/2026
- **Trạng thái:** Chờ User duyệt (Chốt chặn 1)

---

## 1. Vấn đề Cần Giải Quyết
Ở mục `Ôn tập`, phần `Hoàn tất N5 (Bài 12–15)` (`cd00`) đang bị gộp chung thành **1 thẻ duy nhất**, khiến người học phải học dồn 75 từ vựng, 18 Kanji, 8 mẫu ngữ pháp, 11 bài đọc và 16 bài nghe trong một màn hình quá nặng.

## 2. Phương án Tách Thành 4 Bài Riêng Biệt
Tách `cd00` thành **4 bài độc lập (`b12`, `b13`, `b14`, `b15`)** ngay trong mục **Ôn tập** (nhóm `Tập 4 · N5 Nâng cao (Bài 12–15)` ngay sau `Bài 8–11`), mỗi bài có **đầy đủ chức năng như một bài học bình thường** (`Lý thuyết`, `Từ vựng`, `Kanji`, `Ngữ pháp`, `Động từ`, `Viết`, `Đọc`, `Nghe`, `Hội thoại`, `Nói`, `Kiểm tra`):

1. **Bài 12 (`b12`): Thời tiết, Bốn mùa & Dự đoán**
   - Trọng tâm: Thể thông thường (`普通形`), `知っています／知りません`, Phỏng đoán `［普通形］＋ でしょう`.
   - Từ vựng thời tiết/bốn mùa · 6 Kanji (`天・気・雨・雪・風・空`) · Đọc (`R01`, `R04`) · Nghe (`L01`, `L03`, `L08`, `L13`, `L14`) · Hội thoại (`K01`, `K03`, `K07`).
2. **Bài 13 (`b13`): Nghĩa vụ, Quy định & Trình tự Thời gian**
   - Trọng tâm: `V-なければなりません`, `V-なくてもいいです`, `V-る／Nの 前に`, `V-た／Nの 後で`.
   - Từ vựng quy định/thủ tục · 4 Kanji (`春・夏・秋・冬`) · Đọc (`R02`, `R08`, `R09`, `R11`) · Nghe (`L02`, `L07`, `L15`, `L16`) · Hội thoại (`K02`, `K05`, `K09`).
3. **Bài 14 (`b14`): Mệnh đề Định ngữ, Trang phục & So sánh**
   - Trọng tâm: `［Mệnh đề 普通形］＋ N`, So sánh `V1-るのと V2-るのと`.
   - Từ vựng trang phục/đặc điểm · 4 Kanji (`北・南・西・山`) · Đọc (`R07`, `R10`) · Nghe (`L09`, `L11`) · Hội thoại (`K04`, `K08`).
4. **Bài 15 (`b15`): Bày tỏ Ý kiến & Trích dẫn**
   - Trọng tâm: `［普通形］＋ と思います`, `〜と言います`, `〜と書いてあります`.
   - Từ vựng giao tiếp/biển báo · 4 Kanji (`思・知・考・川`) · Đọc (`R03`, `R05`, `R06`) · Nghe (`L04`, `L05`, `L06`, `L10`, `L12`) · Hội thoại (`K06`, `K10`).

*(Lưu ý: Bên `Học theo bài` `/units` và dải `Lộ trình của bạn` trên Trang chủ vẫn giữ nguyên sạch sẽ `Bài 1 → Bài 9` N4 đời sống.)*

## 3. Tiêu chuẩn Nghiệm thu
- **AC-01:** Mục `Ôn tập` hiển thị 4 thẻ bài riêng biệt `Bài 12`, `Bài 13`, `Bài 14`, `Bài 15` (không còn thẻ gộp `HOÀN TẤT N5 (12–15)`).
- **AC-02:** Bấm vào từng bài `b12..b15` mở `UnitPage` với đầy đủ nội dung & bài tập độc lập cho riêng bài đó (Từ vựng, Kanji, Ngữ pháp, Đọc, Nghe, Hội thoại, Nói, Viết, Kiểm tra).
- **AC-03:** Không làm vỡ bất kỳ test nào hiện có (`speaking-ladder.test.ts` vẫn giữ nguyên kiểm tra nguồn, kèm test kiểm định cho `b12..b15`); `lint`, `tsc`, `vitest`, `build` đạt 100%.
