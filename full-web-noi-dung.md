# Báo cáo nội dung & kiểm chứng chuẩn N4 full web Nihon-App (16 bài)

Báo cáo này được sinh trực tiếp từ mảng `LESSONS` tĩnh tại `src/lessons/index.ts` mà ứng dụng React đang render. Không nhập tay bất kỳ số liệu hay danh sách nào.

## 1. Số DUY NHẤT toàn web & Số MỚI từng bài

| Thành phần toàn web | Số duy nhất (Unique) |
|---|---:|
| Từ vựng lõi (duy nhất) | 953 |
| Từ vựng tham khảo (duy nhất) | 481 |
| Động từ (duy nhất) | 195 |
| Kanji (duy nhất — hiển thị đúng 1 lần tại bài mới) | 345 |
| Ngữ pháp (duy nhất) | 208 |

### 1A. Bảng khối lượng kiến thức MỚI từng bài (không tính mục Ôn)

| Bài | Chủ đề | Từ mới (DT / TT / TrT / Câu) | Từ mới tổng | Động từ mới | Kanji mới | Ngữ pháp mới |
|---:|---|---|---:|---:|---:|---:|
| 1 | Trường học | 83 / 48 / 7 / 51 | 189 | 37 | 50 | 81 |
| 2 | Konbini | 50 / 5 / 8 / 16 | 79 | 20 | 20 | 11 |
| 3 | Đi lại | 47 / 4 / 5 / 15 | 71 | 18 | 20 | 8 |
| 4 | Nhà ở | 43 / 1 / 0 / 13 | 57 | 19 | 20 | 11 |
| 5 | Ăn uống | 32 / 8 / 0 / 12 | 52 | 13 | 20 | 9 |
| 6 | Mua sắm | 34 / 5 / 0 / 12 | 51 | 9 | 20 | 10 |
| 7 | Bệnh viện | 46 / 6 / 0 / 14 | 66 | 15 | 20 | 9 |
| 8 | Thủ tục hành chính & Bưu điện | 43 / 2 / 1 / 11 | 57 | 8 | 20 | 6 |
| 9 | Việc làm thêm | 40 / 1 / 0 / 12 | 53 | 6 | 20 | 4 |
| 10 | Ngân hàng & Bưu điện nâng cao | 27 / 0 / 0 / 8 | 35 | 9 | 20 | 5 |
| 11 | Du lịch | 37 / 2 / 0 / 10 | 49 | 6 | 20 | 5 |
| 12 | Thời tiết & Bốn mùa | 36 / 0 / 2 / 10 | 48 | 10 | 20 | 5 |
| 13 | Quy định & Nội quy | 30 / 1 / 1 / 10 | 42 | 9 | 20 | 5 |
| 14 | Mô tả nâng cao | 27 / 2 / 0 / 11 | 40 | 8 | 20 | 4 |
| 15 | Ý kiến, Kế hoạch & Dự định | 33 / 0 / 0 / 9 | 42 | 8 | 20 | 6 |
| 16 | Tổng ôn N4 + Cầu nối N4+ | 0 / 9 / 10 / 3 | 22 | 0 | 15 | 30 |

### 1B. Bảng tổng số hiển thị từng bài (Mới + Ôn + Tham khảo)

| Bài | Chủ đề | Danh từ | Tính từ | Trạng từ | Câu ngắn | Lõi | Tham khảo | Động từ | Kanji | Ngữ pháp | Đọc | Quiz | Flashcard lõi | Flashcard tất cả |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | Trường học | 83 | 48 | 7 | 51 | 189 | 128 | 37 | 50 | 81 | 3 | 15 | 226 | 354 |
| 2 | Konbini | 52 | 22 | 10 | 18 | 102 | 25 | 21 | 20 | 14 | 3 | 15 | 123 | 148 |
| 3 | Đi lại | 53 | 18 | 10 | 15 | 96 | 16 | 20 | 20 | 11 | 3 | 15 | 116 | 132 |
| 4 | Nhà ở | 53 | 19 | 10 | 13 | 95 | 23 | 24 | 20 | 12 | 3 | 15 | 119 | 142 |
| 5 | Ăn uống | 53 | 16 | 10 | 14 | 93 | 15 | 20 | 20 | 11 | 3 | 15 | 113 | 128 |
| 6 | Mua sắm | 49 | 19 | 10 | 14 | 92 | 27 | 20 | 20 | 11 | 3 | 15 | 112 | 139 |
| 7 | Bệnh viện | 50 | 17 | 10 | 15 | 92 | 20 | 20 | 20 | 12 | 3 | 15 | 112 | 132 |
| 8 | Thủ tục hành chính & Bưu điện | 53 | 14 | 10 | 14 | 91 | 22 | 20 | 20 | 9 | 3 | 15 | 111 | 133 |
| 9 | Việc làm thêm | 51 | 15 | 11 | 13 | 90 | 22 | 20 | 20 | 7 | 3 | 15 | 110 | 132 |
| 10 | Ngân hàng & Bưu điện nâng cao | 49 | 13 | 10 | 12 | 84 | 28 | 20 | 20 | 8 | 3 | 15 | 104 | 132 |
| 11 | Du lịch | 54 | 18 | 10 | 13 | 95 | 32 | 20 | 20 | 8 | 3 | 15 | 115 | 147 |
| 12 | Thời tiết & Bốn mùa | 55 | 16 | 10 | 10 | 91 | 21 | 20 | 20 | 8 | 3 | 15 | 111 | 132 |
| 13 | Quy định & Nội quy | 53 | 10 | 10 | 14 | 87 | 32 | 20 | 20 | 8 | 3 | 15 | 107 | 139 |
| 14 | Mô tả nâng cao | 62 | 22 | 10 | 12 | 106 | 38 | 20 | 20 | 8 | 3 | 15 | 126 | 164 |
| 15 | Ý kiến, Kế hoạch & Dự định | 56 | 14 | 10 | 13 | 93 | 29 | 20 | 20 | 9 | 3 | 15 | 113 | 142 |
| 16 | Tổng ôn N4 + Cầu nối N4+ | 58 | 16 | 12 | 10 | 96 | 45 | 20 | 15 | 31 | 3 | 15 | 116 | 161 |

## 2. Kiểm tra tính nhất quán & chuẩn N4

- Đủ 27 điểm ngữ pháp N4 cốt lõi bắt buộc (khả năng, bị động, sai khiến, ý chí, mệnh lệnh/cấm đoán, tự/tha động từ, cho nhận, kính ngữ, てほしい, たらどうですか, ばよかった, なくて/ないで/ずに, ことにする/なる, ようになる/する, かどうか/か〜か, と聞きました/と言っていました): PASS
- Bài 1: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · 50 Kanji mới PASS · Số Bài 1 giữ nguyên (189/128/37/50/81/226/354) PASS
- Bài 2: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (11) PASS
- Bài 3: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (8) PASS
- Bài 4: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (11) PASS
- Bài 5: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (9) PASS
- Bài 6: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (10) PASS
- Bài 7: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (9) PASS
- Bài 8: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (6) PASS
- Bài 9: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (4) PASS
- Bài 10: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (5) PASS
- Bài 11: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (5) PASS
- Bài 12: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (5) PASS
- Bài 13: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (5) PASS
- Bài 14: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (4) PASS
- Bài 15: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (20) PASS · Ngữ pháp mới ≤12 (6) PASS
- Bài 16: Nhãn tính từ い/な PASS · Động từ đủ trợ từ + 3 dạng + 3 trường hợp PASS · Ngữ pháp đúng 4 dòng & 2 ví dụ PASS · 3 bài đọc × 4 câu hỏi PASS · 15 câu hỏi nhanh PASS · Kanji mới ≤20 & 0 lặp (15) PASS · Bài 16 có Tính từ & Trạng từ PASS

## 3. Danh sách nguyên văn dữ liệu render — Bài 2, Bài 6, Bài 16

### Bài 2 — Konbini

Khối lượng mới: **79 từ mới · 20 động từ mới · 20 kanji mới · 11 ngữ pháp mới**.

**Từ vựng lõi (102 · 79 mới)**

#### Danh từ (52)

- [Mới] コンビニ（コンビニ） — cửa hàng tiện lợi
- [Mới] レジ（レジ） — quầy thu ngân
- [Mới] 袋（ふくろ） — túi đựng đồ
- [Mới] 弁当（べんとう） — cơm hộp
- [Mới] おにぎり（おにぎり） — cơm nắm
- [Mới] パン（パン） — bánh mì
- [Mới] 飲み物（のみもの） — Đồ uống / Đồ uống, thức uống
- [Ôn] 水（みず） — nước
- [Mới] お茶（おちゃ） — trà
- [Mới] コーヒー（コーヒー） — cà phê
- [Mới] 牛乳（ぎゅうにゅう） — sữa
- [Mới] 卵（たまご） — trứng
- [Mới] 肉（にく） — Thịt (nói chung) / Thịt
- [Mới] 魚（さかな） — Cá
- [Mới] 野菜（やさい） — Rau củ
- [Mới] 果物（くだもの） — Hoa quả, trái cây
- [Mới] 菓子（かし） — bánh kẹo
- [Mới] 電池（でんち） — pin
- [Mới] 傘（かさ） — ô / dù
- [Mới] 切手（きって） — Con tem
- [Mới] 封筒（ふうとう） — phong bì
- [Mới] コピー機（コピーき） — máy photocopy / máy in đa năng
- [Ôn] トイレ（トイレ） — Nhà vệ sinh (toa-lét)
- [Mới] 入口（いりぐち） — lối vào
- [Mới] 出口（でぐち） — lối ra
- [Mới] 値段（ねだん） — giá tiền
- [Mới] 税込（ぜいこみ） — đã bao gồm thuế
- [Mới] 割引（わりびき） — giảm giá (theo phần)
- [Mới] ポイント（ポイント） — điểm tích lũy (thẻ điểm)
- [Mới] 現金（げんきん） — tiền mặt
- [Mới] カード（カード） — thẻ (thẻ ngân hàng / thẻ thanh toán)
- [Mới] レシート（レシート） — hóa đơn / biên lai mua hàng
- [Mới] お釣り（おつり） — tiền thừa / tiền thối lại
- [Mới] 温め（あたため） — sự hâm nóng
- [Mới] 箸（はし） — đũa
- [Mới] スプーン（スプーン） — Cái thìa, cái muỗng
- [Mới] ストロー（ストロー） — ống hút
- [Mới] 氷（こおり） — đá lạnh
- [Mới] 冷蔵庫（れいぞうこ） — Tủ lạnh
- [Mới] 棚（たな） — kệ hàng
- [Mới] 商品（しょうひん） — sản phẩm / hàng hóa
- [Mới] 売り場（うりば） — quầy bán / khu bán hàng
- [Mới] 店員（てんいん） — nhân viên cửa hàng
- [Mới] 客（きゃく） — khách hàng
- [Mới] 会計（かいけい） — thanh toán / tính tiền
- [Mới] 支払い（しはらい） — việc chi trả / thanh toán
- [Mới] 注文（ちゅうもん） — việc gọi món / đơn gọi
- [Mới] 予約（よやく） — việc đặt hẹn (khám)
- [Mới] 配達（はいたつ） — giao hàng
- [Mới] 荷物（にもつ） — Hành lý, bưu phẩm
- [Mới] 宅配便（たくはいびん） — dịch vụ giao hàng tận nơi
- [Mới] ATM（ATM） — Máy rút tiền tự động

#### Tính từ (22)

- [Ôn] 安い（やすい） — rẻ [い]
- [Ôn] 高い（たかい） — đắt / cao [い]
- [Ôn] 新しい（あたらしい） — Mới [い]
- [Ôn] 古い（ふるい） — Cũ, cổ kính [い]
- [Ôn] 大きい（おおきい） — to / lớn [い]
- [Ôn] 小さい（ちいさい） — nhỏ [い]
- [Ôn] 多い（おおい） — nhiều [い]
- [Ôn] 少ない（すくない） — ít [い]
- [Ôn] 近い（ちかい） — Gần [い]
- [Ôn] 遠い（とおい） — Xa [い]
- [Ôn] 便利な（べんり） — tiện lợi [な]
- [Ôn] 不便な（ふべん） — bất tiện (ngược với 便利) [な]
- [Ôn] 簡単な（かんたんな） — đơn giản / dễ [な]
- [Ôn] 大切な（たいせつな） — quan trọng [な]
- [Ôn] 有名な（ゆうめい） — nổi tiếng [な]
- [Ôn] 静かな（しずか） — Trầm, yên lặng [な]
- [Mới] にぎやかな（にぎやか） — nhộn nhịp / đông vui [な]
- [Ôn] 暖かい（あたたかい） — Ấm áp (thời tiết, khí hậu) [い]
- [Mới] 冷たい（つめたい） — Lạnh, mát lạnh (đồ ăn, nước uống, tay chân) [い]
- [Mới] 甘い（あまい） — Ngọt [い]
- [Mới] 辛い（からい） — Cay; mặn nồng [い]
- [Mới] 美味しい（おいしい） — ngon [い]

#### Trạng từ (10)

- [Mới] すぐ（すぐ） — ngay lập tức
- [Mới] もう（もう） — Đã ~ rồi / Đã rồi / Không ~ nữa
- [Mới] まだ（まだ） — Vẫn chưa / Vẫn còn / Vẫn còn, vẫn (chưa)
- [Ôn] よく（よく） — Thường, hay (~70–80%) / Rõ（よくわかりません）
- [Mới] 時々（ときどき） — thỉnh thoảng
- [Mới] 全部（ぜんぶ） — tất cả / tổng cộng
- [Ôn] 少し（すこし） — Một chút, hơi
- [Mới] たくさん（たくさん） — Nhiều
- [Mới] 一緒に（いっしょに） — Cùng nhau, cùng
- [Mới] 別々に（べつべつに） — riêng rẽ / tách riêng

#### Câu nói ngắn hay dùng (18)

- [Mới] 袋は要りません（ふくろはいりません） — tôi không cần túi
- [Mới] 温めてください（あたためてください） — làm ơn hâm nóng giúp tôi
- [Mới] 箸をください（はしをください） — cho tôi xin đôi đũa
- [Mới] カードで払えますか（カードではらえますか） — có trả bằng thẻ được không
- [Mới] 現金だけですか（げんきんだけですか） — chỉ nhận tiền mặt thôi ạ
- [Mới] ポイントカードはありません（ポイントカードはありません） — tôi không có thẻ tích điểm
- [Mới] レシートをください（レシートをください） — cho tôi xin hóa đơn
- [Mới] トイレはどこですか（トイレはどこですか） — nhà vệ sinh ở đâu ạ
- [Mới] コピーをしたいです（コピーをしたいです） — tôi muốn photocopy
- [Mới] 荷物を送りたいです（にもつをおくりたいです） — tôi muốn gửi hàng / bưu kiện
- [Mới] これはいくらですか（これはいくらですか） — cái này bao nhiêu tiền
- [Mới] 割引がありますか（わりびきがありますか） — có giảm giá không ạ
- [Ôn] いらっしゃいませ（いらっしゃいませ） — xin chào quý khách (nhân viên nói khi khách vào)
- [Mới] 袋はご利用ですか（ふくろはごりようですか） — quý khách có dùng túi không ạ
- [Mới] 温めますか（あたためますか） — quý khách có hâm nóng không
- [Mới] ポイントカードはお持ちですか（ポイントカードはおもちですか） — quý khách có mang thẻ tích điểm không
- [Ôn] 少々お待ちください（しょうしょうおまちください） — Xin vui lòng đợi một chút
- [Mới] ありがとうございました（ありがとうございました） — xin cảm ơn quý khách

**Tham khảo (25)**

- お客さん（おきゃくさん） — khách hàng
- おいしい（おいしい） — ngon
- お弁当（おべんとう） — cơm hộp
- サンドイッチ（サンドイッチ） — bánh sandwich
- ジュース（ジュース） — nước trái cây
- お菓子（おかし） — bánh kẹo
- アイス（アイス） — kem
- 新聞（しんぶん） — báo
- 雑誌（ざっし） — tạp chí
- ティッシュ（ティッシュ） — khăn giấy
- シャンプー（シャンプー） — dầu gội
- 石鹸（せっけん） — xà phòng
- はさみ（はさみ） — cái kéo
- タオル（タオル） — khăn tắm / khăn mặt
- いくら（いくら） — bao nhiêu tiền
- 円（えん） — yên (đơn vị tiền Nhật)
- いくつ（いくつ） — mấy cái / bao nhiêu cái
- 一つ（ひとつ） — một cái
- 二つ（ふたつ） — hai cái
- 三つ（みっつ） — ba cái
- お会計（おかいけい） — thanh toán / tính tiền
- これ（これ） — cái này (gần người nói)
- それ（それ） — cái đó (gần người nghe)
- あれ（あれ） — cái kia (xa cả hai)
- どれ（どれ） — cái nào

**Động từ (21 · 20 mới)**

- [Ôn] 買う（かう） — mua; công thức: [Nơi] で [Cái gì] を 買います; ます: 買います; て: 買って; trợ từ: [Đồ] を [Nơi] で 買う; 3 trường hợp: Mua đồ hằng ngày: パンを買う (朝《あさ》、コンビニで パンと 牛乳《ぎゅうにゅう》を 買《か》いました。 — Buổi sáng tôi đã mua bánh mì và sữa ở konbini.) | Mua quà cho ai: 友達に土産を買う (京都《きょうと》で 家族《かぞく》に お土産《みやげ》を 買《か》います。 — Ở Kyoto tôi mua quà cho gia đình.) | Xin hỏi mua ở đâu: どこで買えますか (切符《きっぷ》は どこで 買《か》えますか。 — Tôi có thể mua vé ở đâu ạ?)
- [Mới] 売る（うる） — bán; công thức: [Cửa hàng] は [Cái gì] を 売ります; ます: 売ります; て: 売って; trợ từ: [Đồ] を 売る; 3 trường hợp: Cửa hàng bày bán: 傘を売っている (駅《えき》の コンビニでは 傘《かさ》も 売《う》っています。 — Konbini ở ga có bán cả ô nữa.) | Bán hết hàng: 売り切れました (人気《にんき》の お弁当《べんとう》は もう 売《う》り切《き》れました。 — Cơm hộp bán chạy đã bán hết rồi.) | Bán giá giảm: 半額で売る (夜《よる》 八時《はちじ》過《す》ぎに パンを 半額《はんがく》で 売《う》ります。 — Sau 8 giờ tối bánh mì được bán nửa giá.)
- [Mới] 払う（はらう） — trả tiền / thanh toán; công thức: [Số tiền] を [Tiền mặt / Thẻ] で 払います; ます: 払います; て: 払って; trợ từ: [Tiền] を [Cách] で 払う; 3 trường hợp: Trả bằng tiền mặt / thẻ: カードで払う (すみません、カードで 払《はら》えますか。 — Xin lỗi, có trả bằng thẻ được không ạ?) | Đóng hóa đơn định kỳ: 家賃を払う (毎月《まいつき》 銀行《ぎんこう》から 家賃《やちん》を 払《はら》います。 — Hằng tháng tôi trả tiền nhà qua ngân hàng.) | Thanh toán trước: 先に払う (券売機《けんばいき》で 先《さき》に 料金《りょうきん》を 払《はら》ってください。 — Vui lòng trả tiền trước ở máy bán vé.)
- [Mới] 選ぶ（えらぶ） — chọn / lựa chọn; công thức: [Cái gì] を 選びます; ます: 選びます; て: 選んで; trợ từ: [Cái gì] を [Từ đâu] から 選ぶ; 3 trường hợp: Chọn món ăn / đồ: メニューから選ぶ (今日《きょう》の 昼《ひる》ご飯《はん》は 棚《たな》から 選《えら》びます。 — Bữa trưa hôm nay tôi chọn trên kệ.) | Chọn cỡ / màu: 色とサイズを選ぶ (試着《しちゃく》してから 一番《いちばん》 いい 色《いろ》を 選《えら》びました。 — Thử xong tôi đã chọn màu ưng nhất.) | Chọn nghề / lộ trình: 将来を選ぶ (自分《じぶん》の 目標《もくひょう》に 合《あ》う 道《みち》を 選《えら》びます。 — Tôi chọn con đường phù hợp với mục tiêu.)
- [Mới] 探す（さがす） — tìm kiếm; công thức: [Cái gì] を 探しています; ます: 探します; て: 探して; trợ từ: [Người / vật] を 探す; 3 trường hợp: Tìm hàng trong tiệm: サイズを探す (今《いま》、Mサイズの シャツを 探《さが》しています。 — Tôi đang tìm áo sơ mi cỡ M.) | Tìm đồ thất lạc: 鍵を探す (さっきから 部屋《へや》の 鍵《かぎ》を 探《さが》しています。 — Nãy giờ tôi đang tìm chìa khóa phòng.) | Tìm việc làm thêm: バイトを探す (学校《がっこう》の 掲示板《けいじばん》で アルバイトを 探《さが》します。 — Tôi tìm việc làm thêm trên bảng tin trường.)
- [Mới] 見つける（みつける） — tìm thấy / phát hiện; công thức: [Cái gì] を 見つけました; ます: 見つけます; て: 見つけて; trợ từ: [Cái gì] を 見つける; 3 trường hợp: Tìm thấy hàng cần mua: 欲しい物を見つける (やっと 欲《ほ》しかった 辞書《じしょ》を 見《み》つけました。 — Cuối cùng tôi cũng tìm thấy cuốn từ điển muốn mua.) | Tìm thấy chỗ làm thêm: いい店を見つける (駅前《えきまえ》で 時給《じきゅう》が いい アルバイトを 見《み》つけました。 — Tôi tìm được chỗ làm thêm lương giờ tốt trước ga.) | Phát hiện lỗi sai: 間違いを見つける (提出《ていしゅつ》の 前《まえ》に 漢字《かんじ》の 間違《まちが》いを 見《み》つけました。 — Trước khi nộp tôi phát hiện ra lỗi Kanji.)
- [Mới] 並ぶ（ならぶ） — xếp hàng; công thức: [Nơi] に 並んでいます; ます: 並びます; て: 並んで; trợ từ: [Nơi] に 並ぶ; 3 trường hợp: Xếp hàng tính tiền: レジに並ぶ (昼《ひる》休《やす》みは レジの 前《まえ》に 長《なが》く 並《なら》びます。 — Giờ nghỉ trưa mọi người xếp hàng dài trước quầy.) | Xếp hàng chờ tàu/xe: ホームで並ぶ (電車《でんしゃ》が 来《く》るまで 二列《にれつ》に 並《なら》んで います。 — Xếp thành hai hàng chờ đến khi tàu tới.) | Hàng hóa bày trên kệ: 棚に並ぶ (棚《たな》に 新《あたら》しい 商品《しょうひん》が きれいに 並《なら》んでいます。 — Sản phẩm mới được bày ngay ngắn trên kệ.)
- [Mới] 待つ（まつ） — chờ / đợi; công thức: [Người / vật] を 待ちます; ます: 待ちます; て: 待って; trợ từ: [Ai / cái gì] を [Nơi] で 待つ; 3 trường hợp: Đợi xe / đợi bạn: 駅で友達を待つ (改札《かいさつ》の 前《まえ》で 友達《ともだち》を 待《ま》っています。 — Tôi đang đợi bạn trước cổng soát vé.) | Nhờ người khác đợi: ちょっと待ってください (すみません、少々《しょうしょう》 お待《ま》ちください。 — Xin lỗi, vui lòng đợi một chút ạ.) | Đợi gọi tên ở bệnh viện: 待合室で待つ (番号《ばんごう》を 呼《よ》ばれるまで 窓口《まどぐち》の 前《まえ》で 待《ま》ちます。 — Ngồi chờ trước quầy đến khi được gọi số.)
- [Mới] 渡す（わたす） — trao / đưa cho; công thức: [Ai] に [Cái gì] を 渡します; ます: 渡します; て: 渡して; trợ từ: [Ai] に [Vật] を 渡す; 3 trường hợp: Đưa tiền / thẻ ở quầy: カードを渡す (レジで 店員《てんいん》さんに ポイントカードを 渡《わた》しました。 — Tôi đã đưa thẻ tích điểm cho nhân viên ở quầy.) | Nộp giấy tờ tận tay: 書類を渡す (窓口《まどぐち》の 担当《たんとう》に 申請書《しんせいしょ》を 渡《わた》します。 — Tôi trao đơn xin cho nhân viên phụ trách ở quầy.) | Chuyển đồ cho bạn: ノートを渡す (お土産《みやげ》を クラスメイトに 渡《わた》しました。 — Tôi đã đưa quà lưu niệm cho bạn cùng lớp.)
- [Mới] 受け取る（うけとる） — nhận lấy; công thức: [Cái gì] を 受け取ります; ます: 受け取ります; て: 受け取って; trợ từ: [Ai] から [Vật] を 受け取る; 3 trường hợp: Nhận hóa đơn / tiền thối: レシートを受け取る (お会計《かいけい》の 後《あと》、品物《しなもの》を 受《う》け取《と》ります。 — Thanh toán xong thì nhận lấy hàng.) | Nhận bưu kiện giao tới: 小包を受け取る (家《いえ》で 宅配便《たくはいびん》の 荷物《にもつ》を 受《う》け取《と》りました。 — Tôi đã nhận bưu kiện giao tận nhà.) | Nhận tiền chuyển khoản: 銀行で受け取る (郵便局《ゆうびんきょく》の 窓口《まどぐち》で 書留《かきとめ》を 受《う》け取《と》ります。 — Tôi nhận thư bảo đảm tại quầy bưu điện.)
- [Mới] 入れる（いれる） — cho vào / bỏ vào; công thức: [Vật] を [Chỗ] に 入れます; ます: 入れます; て: 入れて; trợ từ: [Vật] を [Nơi] に 入れる; 3 trường hợp: Bỏ đồ vào túi / cặp: 袋に入れる (店員《てんいん》さんが お弁当《べんとう》を 袋《ふくろ》に 入《い》れてくれます。 — Nhân viên bỏ hộp cơm vào túi giúp.) | Nêm gia vị / pha đồ uống: 砂糖を入れる (コーヒーに 牛乳《ぎゅうにゅう》と 砂糖《さとう》を 入《い》れます。 — Cho sữa và đường vào cà phê.) | Bật công tắc / nạp tiền: カードを入れる (ATMに キャッシュカードを 入《い》れて お金《かね》を 下《お》ろします。 — Đút thẻ ATM vào máy để rút tiền.)
- [Mới] 出す（だす） — lấy ra / gửi đi / nộp; công thức: [Cái gì] を 出します; ます: 出します; て: 出して; trợ từ: [Vật] を [Nơi] から 出す / [Thư] を 出す; 3 trường hợp: Lấy thẻ / giấy tờ ra: 保険証を出す (受付《うけつけ》で 保険証《ほけんしょう》を 出《だ》してください。 — Vui lòng xuất trình thẻ bảo hiểm tại quầy tiếp nhận.) | Gửi thư / đổ rác: ゴミを出す (水曜日《すいようび》の 朝《あさ》に 燃《も》える ゴミを 出《だ》します。 — Sáng thứ Tư tôi mang rác cháy được ra đổ.) | Nộp đơn / bài tập: 書類を出す (金曜日《きんようび》までに 市役所《しやくしょ》へ 届出《とどけで》を 出《だ》します。 — Tôi nộp tờ khai cho tòa thị chính trước thứ Sáu.)
- [Mới] 温める（あたためる） — hâm nóng / làm ấm; công thức: [Đồ ăn] を 温めます; ます: 温めます; て: 温めて; trợ từ: [Đồ ăn] を 温める; 3 trường hợp: Nhờ hâm nóng ở konbini: 温めてください (すみません、この パスタを 温《あたた》めてください。 — Xin lỗi, làm ơn hâm nóng hộp mì này giúp tôi.) | Nhân viên hỏi lại: 温めますか (「お弁当《べんとう》は 温《あたた》めますか。」—「はい、お願《ねが》いします。」 — Có hâm nóng không ạ? — Vâng, nhờ anh ạ.) | Làm ấm phòng / cơ thể: 部屋を温める (暖房《だんぼう》を つけて 寒《さむ》い 部屋《へや》を 温《あたた》めます。 — Bật máy sưởi làm ấm căn phòng lạnh.)
- [Mới] 冷やす（ひやす） — làm lạnh / ướp lạnh; công thức: [Cái gì] を 冷やします; ます: 冷やします; て: 冷やして; trợ từ: [Đồ] を [Nơi] で 冷やす; 3 trường hợp: Làm mát đồ uống: ジュースを冷やす (ビールは 冷蔵庫《れいぞうこ》で よく 冷《ひ》やしてから 飲《の》みます。 — Bia ướp thật lạnh trong tủ rồi mới uống.) | Chườm lạnh khi sốt/đau: 頭を冷やす (熱《ねつ》が 高い《たか》ときは 水《みず》で 頭《あたま》を 冷《ひ》やします。 — Khi sốt cao thì chườm mát trán bằng nước.) | Bảo quản thực phẩm: 氷で冷やす (生鮮《せいせん》食品《しょくひん》を 氷《こおり》で 冷《ひ》やして 運《はこ》びます。 — Vận chuyển thực phẩm tươi bằng cách ướp đá.)
- [Mới] 送る（おくる） — gửi / tiễn; công thức: [Ai] に [Vật] を 送ります; ます: 送ります; て: 送って; trợ từ: [Ai] に [Cái gì] を 送る; 3 trường hợp: Gửi hàng / bưu phẩm: 荷物を送る (実家《じっか》に 日本《にほん》の お菓子《かし》を 送《おく》りました。 — Tôi đã gửi bánh kẹo Nhật về cho gia đình.) | Gửi tiền / tin nhắn: メールを送る (店長《てんちょう》に シフトの 連絡《れんらく》を メールで 送《おく》ります。 — Tôi gửi email báo ca làm cho cửa hàng trưởng.) | Tiễn bạn ra ga: 駅まで送る (友達《ともだち》を 駅《えき》の 改札《かいさつ》まで 送《おく》りました。 — Tôi đã tiễn bạn tới tận cổng soát vé nhà ga.)
- [Mới] 届く（とどく） — được giao tới / đến nơi; công thức: [Vật] が [Nơi] に 届きます; ます: 届きます; て: 届いて; trợ từ: [Thư / hàng] が 届く; 3 trường hợp: Hàng giao tới nhà: 荷物が届く (インターネットで 頼《たの》んだ 本《ほん》が 今日《きょう》 届《とど》きました。 — Cuốn sách đặt qua mạng hôm nay đã giao tới.) | Thư / hóa đơn gửi về: 請求書が届く (母《はは》からの 手紙《てがみ》が 三日《みっか》で 届《とど》きました。 — Thư của mẹ gửi đến sau 3 ngày.) | Tin nhắn đến kịp: 連絡が届く (学校《がっこう》から 大切《たいせつ》な メールが 届《とど》きました。 — Email quan trọng từ trường đã gửi tới.)
- [Mới] 使う（つかう） — sử dụng / dùng; công thức: [Cái gì] を 使います; ます: 使います; て: 使って; trợ từ: [Đồ vật] を 使う; 3 trường hợp: Dùng đồ vật hằng ngày: 箸を使う (日本《にほん》の 料理《りょうり》は 箸《はし》を 使《つか》って 食《た》べます。 — Món Nhật ăn bằng đũa.) | Dùng thẻ / tiền: カードを使う (現金《げんきん》が ないときは クレジットカードを 使《つか》います。 — Khi không có tiền mặt tôi dùng thẻ tín dụng.) | Dùng tiếng Nhật: 日本語を使う (アルバイト中《ちゅう》は 丁寧《ていねい》な 日本語《にほんご》を 使《つか》います。 — Khi làm thêm tôi dùng tiếng Nhật lịch sự.)
- [Mới] 要る（いる） — cần / cần thiết; công thức: [Cái gì] が 要ります; ます: 要ります; て: 要って; trợ từ: [Cái gì] が 要る; 3 trường hợp: Từ chối túi khi mua hàng: 袋は要りません (すみません、袋《ふくろ》と スプーンは 要《い》りません。 — Xin lỗi, tôi không cần túi và thìa đâu.) | Hỏi có cần giấy tờ không: 印鑑が要りますか (この 申請《しんせい》に 住民票《じゅうみんひょう》が 要《い》りますか。 — Làm đơn này có cần giấy cư trú không ạ?) | Cần thời gian / chi phí: お金が要る (引《ひ》っ越《こ》しには 敷金《しききん》と 礼金《れいきん》が 要《い》ります。 — Chuyển nhà cần có tiền cọc và tiền lễ.)
- [Mới] かかる（かかる） — tốn / mất (thời gian, tiền); công thức: [Số lượng] かかります; ます: かかります; て: かかって; trợ từ: [Thời gian / tiền] が かかる; 3 trường hợp: Mất thời gian đi lại: 三十分かかる (家《いえ》から 学校《がっこう》まで 電車《でんしゃ》で 三十分《さんじゅっぷん》 かかります。 — Từ nhà đến trường đi tàu mất 30 phút.) | Tốn chi phí / phụ phí: 手数料がかかる (夜《よる》に ATMを 使《つか》うと 手数料《てすうりょう》が かかります。 — Dùng ATM buổi tối sẽ mất phí giao dịch.) | Bị khóa / có điện thoại: 鍵がかかる (出《で》かける ときに 鍵《かぎ》が かかっているか 確認《かくにん》します。 — Khi ra ngoài kiểm tra xem cửa đã khóa chưa.)
- [Mới] 開ける（あける） — mở; công thức: [Cái gì] を 開けます; ます: 開けます; て: 開けて; trợ từ: [Cửa / hộp / miệng] を 開ける; 3 trường hợp: Mở cửa / cửa sổ: ドアを開ける (朝《あさ》 起《お》きたら すぐ カーテンと 窓《まど》を 開《あ》けます。 — Sáng dậy tôi mở rèm và cửa sổ ngay.) | Mở miệng khi khám: 口を開ける (「お口《くち》を 大《おお》きく 開《あ》けてください。」 — Xin hãy há to miệng ra ạ.) | Mở hộp / tài khoản: 荷物を開ける (届《とど》いた ばかりの 小包《こづつみ》を 開《あ》けました。 — Tôi vừa mở kiện hàng mới giao tới.)
- [Mới] 閉める（しめる） — đóng; công thức: [Cái gì] を 閉めます; ます: 閉めます; て: 閉めて; trợ từ: [Cửa / rèm] を 閉める; 3 trường hợp: Đóng cửa phòng / cửa hàng: ドアを閉める (エアコンを つけるので ドアを 閉《し》めてください。 — Bật máy lạnh nên hãy đóng cửa lại.) | Thông báo đóng cửa tàu: ドアが閉まります (ドアが 閉《し》まりますから 無理《むり》に 乗《の》らないでください。 — Cửa sắp đóng nên đừng cố chen lên.) | Kéo rèm buổi tối: カーテンを閉める (夜《よる》に なったら カーテンを しっかり 閉《し》めます。 — Tối đến thì kéo kín rèm lại.)

**Kanji mới (20)**

- [Mới] 店 — On: テン; Kun: みせ; nghĩa: cửa hàng; từ ghép: 店員（てんいん） — nhân viên cửa hàng / 店（みせ） — cửa hàng / tiệm
- [Mới] 買 — On: バイ; Kun: か(う); nghĩa: MÃI; từ ghép: 買います（かいます） — mua / 買い物（かいもの） — việc mua sắm
- [Mới] 売 — On: バイ; Kun: う・る; nghĩa: bán; từ ghép: 売る（うる） — bán / 売り場（うりば） — quầy bán hàng
- [Mới] 入 — On: ニュウ; Kun: はい・る; nghĩa: vào; từ ghép: 入る（はいる） — vào / đi vào / 入口（いりぐち） — lối vào
- [Mới] 出 — On: シュツ; Kun: で・る; nghĩa: ra; từ ghép: 出る（でる） — ra / rời khỏi / 出口（でぐち） — lối ra
- [Mới] 口 — On: コウ; Kun: くち; nghĩa: miệng; từ ghép: 口（くち） — miệng / 入口（いりぐち） — lối vào (Bài 2) / 出口（でぐち） — lối ra (Bài 2)
- [Mới] 開 — On: カイ; Kun: あ・く / ひら・く; nghĩa: mở; từ ghép: 開ける（あける） — mở ra / 開く（ひらく） — mở (tài khoản/cửa)
- [Mới] 閉 — On: ヘイ; Kun: し・める / と・じる; nghĩa: đóng; từ ghép: 閉める（しめる） — đóng lại / 閉店（へいてん） — đóng cửa tiệm
- [Mới] 持 — On: ジ; Kun: も・つ; nghĩa: cầm / mang; từ ghép: 持つ（もつ） — cầm, mang / 持ち帰り（もちかえり） — mang về
- [Mới] 使 — On: シ; Kun: つか・う; nghĩa: sử dụng; từ ghép: 使う（つかう） — sử dụng / 使用（しよう） — việc sử dụng
- [Mới] 作 — On: サク; Kun: つく・る; nghĩa: làm / chế tạo; từ ghép: 作る（つくる） — làm / nấu (động từ của bài)
- [Mới] 物 — On: ブツ・モツ; Kun: もの; nghĩa: VẬT; từ ghép: 食べ物（たべもの） — đồ ăn / 飲み物（のみもの） — đồ uống / 買い物（かいもの） — mua sắm
- [Mới] 品 — On: ヒン; Kun: しな; nghĩa: hàng hóa / phẩm; từ ghép: 商品（しょうひん） — sản phẩm / 品物（しなもの） — món hàng
- [Mới] 食 — On: ショク; Kun: た(べる); nghĩa: THỰC; từ ghép: 食べます（たべます） — ăn / 食べ物（たべもの） — đồ ăn / 食事（しょくじ） — bữa ăn
- [Mới] 飲 — On: イン; Kun: の(む); nghĩa: ẨM; từ ghép: 飲みます（のみます） — uống / 飲み物（のみもの） — đồ uống *(không đọc のみます!)*
- [Mới] 茶 — On: チャ; Kun: —; nghĩa: trà; từ ghép: お茶（おちゃ） — trà / 茶色（ちゃいろ） — màu nâu
- [Mới] 肉 — On: ニク; Kun: —; nghĩa: NHỤC; từ ghép: 肉（にく） — thịt / 牛肉（ぎゅうにく） — thịt bò / 豚肉（ぶたにく） — thịt lợn
- [Mới] 魚 — On: ギョ; Kun: さかな; nghĩa: cá; từ ghép: 魚（さかな） — cá
- [Mới] 野 — On: ヤ; Kun: の; nghĩa: DÃ; từ ghép: 野菜（やさい） — rau củ / 野球（やきゅう） — bóng chày / 上野（うえの） — Ueno (địa danh)
- [Mới] 菜 — On: サイ; Kun: な; nghĩa: rau / món rau; từ ghép: 野菜（やさい） — rau củ

**Ngữ pháp (14 · 11 mới)**

#### 1
Tên: [Mới] 〜をください
Công thức: N + をください
Dùng để: Dùng để yêu cầu mua hoặc xin đồ vật một cách lịch sự.
Ví dụ: おにぎりを 二《ふた》つ ください。 — Cho tôi 2 cái cơm nắm. / レシートと お箸《はし》を ください。 — Cho tôi xin hóa đơn và đôi đũa.

#### 2
Tên: [Mới] 〜がほしいです
Công thức: N + がほしいです
Dùng để: Dùng để bày tỏ mong muốn có được một đồ vật nào đó.
Ví dụ: 新《あたら》しい 傘《かさ》が ほしいです。 — Tôi muốn có một chiếc ô mới. / 冷《つめ》たい 水《みず》が ほしいです。 — Tôi muốn uống nước lạnh.

#### 3
Tên: [Mới] 〜たいです
Công thức: V-ます (bỏ ます) + たいです
Dùng để: Dùng để diễn đạt mong muốn tự mình làm một hành động.
Ví dụ: コンビニで コピーを したいです。 — Tôi muốn photo tài liệu ở konbini. / 温泉《おんせん》が 有名《ゆうめい》な 旅館《りょかん》に 泊《と》まりたいです。 — Tôi muốn trọ ở lữ quán nổi tiếng về suối nước nóng.

#### 4
Tên: [Mới] 〜ましょうか
Công thức: V-ます (bỏ ます) + ましょうか
Dùng để: Dùng để chủ động đề nghị giúp đỡ người khác hoặc rủ cùng làm.
Ví dụ: おにぎりを 温《あたた》めましょうか。 — Tôi hâm nóng cơm nắm giúp quý khách nhé? / 荷物《にもつ》を 持《も》ちましょうか。 — Để tôi xách giúp bạn hành lý nhé?

#### 5
Tên: [Mới] 〜ませんか
Công thức: V-ます (bỏ ます) + ませんか
Dùng để: Dùng để mời rủ ai đó cùng làm gì một cách lịch sự.
Ví dụ: 一緒《いっしょ》に お茶《ちゃ》を 飲《の》みませんか。 — Cùng uống trà không bạn? / 週末《しゅうまつ》、一緒《いっしょ》に 買《か》い物《もの》に 行《い》きませんか。 — Cuối tuần cùng đi mua sắm không?

#### 6
Tên: [Mới] 〜ので
Công thức: V/いA-ふつう・なA/N-な + ので
Dùng để: Dùng để trình bày lý do một cách nhẹ nhàng, lịch sự khi nhờ vả hay xin phép.
Ví dụ: 荷物《にもつ》が 重《おも》いので、宅配便《たくはいびん》で 送《おく》ります。 — Vì hành lý nặng nên tôi gửi bằng chuyển phát nhanh. / 風邪《かぜ》を ひいたので、今日《きょう》は 休《やす》みたいです。 — Vì bị cảm nên hôm nay em xin nghỉ ạ.

#### 7
Tên: [Mới] 〜たり〜たり
Công thức: V₁-たり V₂-たり します
Dùng để: Dùng để liệt kê vài hành động tiêu biểu trong số nhiều việc đã làm.
Ví dụ: 週末《しゅうまつ》は 掃除《そうじ》したり 洗濯《せんたく》したり します。 — Cuối tuần tôi dọn dẹp, giặt giũ và làm nhiều việc khác. / 休《やす》みの 日《ひ》は 買《か》い物《もの》を したり 映画《えいが》を 見《み》たり します。 — Ngày nghỉ tôi đi mua sắm, xem phim này nọ.

#### 8
Tên: [Mới] 〜ながら
Công thức: V₁-ます (bỏ ます) + ながら、V₂
Dùng để: Dùng để diễn tả hai hành động xảy ra đồng thời bởi cùng một người.
Ví dụ: 音楽《おんがく》を 聞《き》きながら 歩《ある》きます。 — Tôi vừa nghe nhạc vừa đi bộ. / 地図《ちず》を 見《み》ながら 駅《えき》へ 行《い》きます。 — Tôi vừa xem bản đồ vừa đi ra ga.

#### 9
Tên: [Mới] 〜前に
Công thức: V-る / N の + 前に
Dùng để: Dùng để chỉ một việc được thực hiện trước một hành động hoặc mốc thời gian khác.
Ví dụ: 出《で》かける 前《まえ》に 天気予報《てんきよほう》を 見《み》ます。 — Trước khi ra ngoài tôi xem dự báo thời tiết. / レジに 並《なら》ぶ 前《まえ》に ポイントカードを 出《だ》しておきます。 — Trước khi xếp hàng tính tiền tôi lấy sẵn thẻ điểm.

#### 10
Tên: [Mới] 〜後で
Công thức: V-た / N の + 後で
Dùng để: Dùng để chỉ hành động xảy ra sau khi một việc khác kết thúc.
Ví dụ: 仕事《しごと》が 終《お》わった 後《あと》で コンビニへ 行《い》きます。 — Sau khi tan làm tôi ghé cửa hàng tiện lợi. / 薬《くすり》は 食事《しょくご》の 後《あと》で 飲《の》んでください。 — Hãy uống thuốc sau bữa ăn.

#### 11
Tên: [Mới] 〜てはいけません
Công thức: V-て + はいけません
Dùng để: Dùng để biểu thị điều bị cấm hoặc không được phép làm.
Ví dụ: この 部屋《へや》で タバコを 吸《す》ってはいけません。 — Không được hút thuốc trong căn phòng này. / 病院《びょういん》の 中《なか》で 大《おお》きい 声《こえ》を 出《だ》してはいけません。 — Không được nói to trong bệnh viện.

#### 12
Tên: [Ôn] 〜てください
Công thức: V-て + ください
Dùng để: Dùng để yêu cầu hoặc nhờ vả người khác làm việc gì lịch sự.
Ví dụ: この お弁当《べんとう》を 温《あたた》めてください。 — Làm ơn hâm nóng hộp cơm này giúp tôi. / 番号札《ばんごうふだ》を 取《と》って こちらに 書《か》いてください。 — Hãy lấy số thứ tự và viết vào đây.

#### 13
Tên: [Ôn] 〜てもいいですか
Công thức: V-て + もいいですか
Dùng để: Dùng để xin phép người khác xem mình làm việc gì có được không.
Ví dụ: カードで 払《はら》ってもいいですか。 — Tôi trả bằng thẻ có được không ạ? / ここで 写真《しゃしん》を 撮《と》ってもいいですか。 — Tôi chụp ảnh ở đây được không ạ?

#### 14
Tên: [Ôn] 〜から
Công thức: [Câu / mệnh đề nguyên nhân] から、[Kết quả]
Dùng để: Dùng để nối nguyên nhân khách quan hoặc chủ quan dẫn đến kết quả.
Ví dụ: 安《やす》いですから、二《ふた》つ 買《か》います。 — Vì rẻ nên tôi mua hai cái. / 雨《あめ》が 降《ふ》っているから、傘《かさ》を 持《も》って 行《い》きます。 — Vì trời đang mưa nên tôi mang theo ô.

**Đọc hiểu (3)**

#### Bài đọc 1: Buổi tối ở konbini gần trường
1. 私《わたし》は リンです。学校《がっこう》の 近《ちか》くに コンビニが あります。晩《ばん》、私《わたし》は よく コンビニへ 行《い》きます。
2. 今日《きょう》は お弁当《べんとう》と お茶《ちゃ》を 買《か》いました。お弁当《べんとう》は 五百円《ごひゃくえん》、お茶《ちゃ》は 百三十円《ひゃくさんじゅうえん》です。全部《ぜんぶ》で 六百三十円《ろっぴゃくさんじゅうえん》です。
3. 店員《てんいん》さんは いつも「いらっしゃいませ」と 言《い》います。私《わたし》は カードで 払《はら》いました。お弁当《べんとう》は おいしかったです。明日《あした》も コンビニへ 行《い》きます。

Câu hỏi (4):
1. コンビニは どこに ありますか。 | Đáp án: 学校《がっこう》の 近《ちか》く | Giải thích: Đoạn 1: 学校の近くにコンビニがあります — konbini ở gần trường.
2. 全部《ぜんぶ》で いくらですか。 | Đáp án: 六百三十円《ろっぴゃくさんじゅうえん》 | Giải thích: Đoạn 2: 全部で六百三十円です — tổng cộng 630 yên (500 + 130).
3. リンさんは 何《なに》で 払《はら》いましたか。 | Đáp án: カード | Giải thích: Đoạn 3: カードで払いました — Linh đã trả bằng thẻ.
4. リンさんは いつ また コンビニへ 行《い》きますか。 | Đáp án: 明日《あした》 | Giải thích: Đoạn 3: 明日もコンビニへ行きます — ngày mai Linh lại đến konbini.

#### Bài đọc 2: Mua bữa trưa ở konbini
1. 私《わたし》は リンです。今日《きょう》、授業《じゅぎょう》の 後《あと》、学校《がっこう》の 近《ちか》くの コンビニへ 行《い》きます。おにぎりと コーヒーを 買《か》います。
2. おにぎりは 百二十円《ひゃくにじゅうえん》です。コーヒーは 百五十円《ひゃくごじゅうえん》です。全部《ぜんぶ》で 二百七十円《にひゃくななじゅうえん》です。
3. 千円《せんえん》を 払《はら》いました。お釣《つ》りは 七百三十円《ななひゃくさんじゅうえん》です。おにぎりは おいしかったです。

Câu hỏi (4):
1. リンさんは 何《なに》を 買《か》いましたか。 | Đáp án: おにぎりと コーヒー | Giải thích: Đoạn 1: Linh mua cơm nắm và cà phê.
2. 全部《ぜんぶ》で いくらですか。 | Đáp án: 二百七十円《にひゃくななじゅうえん》 | Giải thích: Đoạn 2: 120 + 150 = 270 yên tất cả.
3. お釣《つ》りは いくらでしたか。 | Đáp án: 七百三十円《ななひゃくさんじゅうえん》 | Giải thích: Đoạn 3: trả 1.000 yên, tiền thừa là 730 yên.
4. リンさんは いつ コンビニへ 行《い》きますか。 | Đáp án: 授業《じゅぎょう》の 後《あと》 | Giải thích: Đoạn 1: 今日の授業の後、コンビニへ行きます.

#### Bài đọc 3: Mua ô và pin ở konbini
1. 私《わたし》は リンです。今日《きょう》、コンビニへ 行《い》きます。傘《かさ》と 電池《でんち》を 買《か》います。
2. 傘《かさ》は 七百円《ななひゃくえん》です。電池《でんち》は 四百円《よんひゃくえん》です。全部《ぜんぶ》で 千百円《せんひゃくえん》です。
3. 二千円《にせんえん》を 払《はら》いました。お釣《つ》りは 九百円《きゅうひゃくえん》です。店員《てんいん》さんに「袋《ふくろ》を ください」と 言《い》いました。

Câu hỏi (4):
1. リンさんは 何《なに》を 買《か》いましたか。 | Đáp án: 傘《かさ》と 電池《でんち》 | Giải thích: Đoạn 1: Linh mua ô và pin.
2. 全部《ぜんぶ》で いくらですか。 | Đáp án: 千百円《せんひゃくえん》 | Giải thích: Đoạn 2: 700 + 400 = 1.100 yên tất cả.
3. リンさんは 店員《てんいん》さんに 何《なに》と 言《い》いましたか。 | Đáp án: 「袋《ふくろ》を ください」 | Giải thích: Đoạn 3: Linh nói “Cho tôi một cái túi”.
4. リンさんは 店員《てんいん》さんに 何《なに》を 払《はら》いましたか。 | Đáp án: 二千円《にせんえん》 | Giải thích: Đoạn 3: 二千円を払いました — Linh đã trả 2000 yên.

**Câu hỏi nhanh (15)**

1. (Chọn nghĩa) 「お釣り」の意味は？ → Đáp án: tiền thừa thối lại (お釣り (おつり) = tiền thừa khi trả bằng tờ tiền lớn hơn giá.)
2. (Chọn kanji theo cách đọc) 「てんいん」はどれですか。 → Đáp án: 店員 (てんいん = 店員 = nhân viên cửa hàng.)
3. (Điền vào câu) おにぎりを 二《ふた》つ ＿＿。 → Đáp án: ください (Mẫu mua đồ: [đồ] を [số lượng] ください — cho tôi hai cái cơm nắm.)
4. (Chọn nghĩa) 「全部で」の意味は？ → Đáp án: tất cả cộng lại (全部で = tổng cộng — câu nhân viên nói khi tính tiền.)
5. (Điền vào câu) カード ＿＿ 払《はら》います。 → Đáp án: で (Phương tiện thanh toán đi với で: カードで払います.)
6. (Chọn cách đọc) 「一つ」の読み方は？ → Đáp án: ひとつ (Đếm đồ vật: 一つ đọc là ひとつ, không đọc いちつ.)
7. (Điền vào câu) この パンは ＿＿ですか。(hỏi giá) → Đáp án: いくら (Hỏi giá dùng いくら: このパンはいくらですか.)
8. (Chọn câu đúng ngữ pháp) Câu nào đúng khi mua trà? → Đáp án: お茶をください (Mẫu 〜をください: món đồ đi với を.)
9. (Chọn nghĩa) 「温めてください」の意味は？ → Đáp án: Làm ơn hâm nóng giúp (温める = hâm nóng, + てください (Bài 1) = làm ơn hâm nóng giúp.)
10. (Điền vào câu) 傘《かさ》は ＿＿か。(hỏi còn hàng không) → Đáp án: あります (Hỏi còn hàng: [đồ] はありますか — 傘はありますか.)
11. (Câu cứu nguy) Khi không cần túi nilon ở konbini, bạn nói câu nào? → Đáp án: 袋《ふくろ》は 要《い》りません (袋は要りません = Tôi không cần túi.)
12. (Nghe hiểu) Nhân viên hỏi「温《あたた》めますか」nghĩa là gì? → Đáp án: Bạn có muốn hâm nóng không? (温めますか = Quý khách có muốn hâm nóng không?)
13. (Động từ) 「並《なら》ぶ」ở quầy thu ngân nghĩa là gì? → Đáp án: Xếp hàng (並ぶ (ならぶ) = xếp hàng.)
14. (Ngữ pháp) Câu nào dùng đúng mẫu rủ rê lịch sự? → Đáp án: 一緒《いっしょ》に 買《か》いませんか (V-ませんか dùng để mời rủ lịch sự.)
15. (Tính từ) Từ nào là tính từ đuôi な? → Đáp án: 便利《べんり》 (便利 (べんり) là tính từ đuôi な.)

### Bài 6 — Mua sắm

Khối lượng mới: **51 từ mới · 9 động từ mới · 20 kanji mới · 10 ngữ pháp mới**.

**Từ vựng lõi (92 · 51 mới)**

#### Danh từ (49)

- [Mới] 店（みせ） — cửa hàng / tiệm
- [Mới] デパート（デパート） — Trung tâm thương mại, bách hóa
- [Mới] スーパー（スーパー） — Siêu thị
- [Mới] 市場（いちば） — chợ
- [Mới] 服（ふく） — quần áo (nói chung)
- [Mới] シャツ（シャツ） — áo sơ mi
- [Mới] ズボン（ズボン） — quần dài
- [Mới] スカート（スカート） — váy / chân váy
- [Mới] 靴（くつ） — giày
- [Mới] 帽子（ぼうし） — mũ / nón
- [Mới] 鞄（かばん） — túi xách / cặp
- [Ôn] 時計（とけい） — Đồng hồ
- [Mới] 眼鏡（めがね） — kính mắt
- [Mới] 化粧品（けしょうひん） — mỹ phẩm
- [Mới] 薬（くすり） — Thuốc（薬を飲みます）
- [Mới] 文房具（ぶんぼうぐ） — văn phòng phẩm
- [Ôn] 本（ほん） — Sách
- [Mới] 雑誌（ざっし） — Tạp chí
- [Mới] 新聞（しんぶん） — Tờ báo
- [Mới] 玩具（おもちゃ） — đồ chơi
- [Ôn] 家具（かぐ） — đồ nội thất
- [Mới] 電気製品（でんきせいひん） — đồ điện gia dụng
- [Mới] 携帯電話（けいたいでんわ） — Điện thoại di động
- [Mới] パソコン（パソコン） — Máy tính cá nhân (laptop/PC)
- [Ôn] 値段（ねだん） — giá tiền
- [Ôn] 割引（わりびき） — giảm giá (theo phần)
- [Mới] セール（セール） — đợt giảm giá / khuyến mãi
- [Mới] サイズ（サイズ） — cỡ / kích cỡ (S, M, L)
- [Mới] 色（いろ） — màu sắc
- [Mới] 形（かたち） — hình dáng / kiểu dáng
- [Mới] 品質（ひんしつ） — chất lượng
- [Mới] 保証（ほしょう） — bảo hành
- [Mới] 返品（へんぴん） — việc trả lại hàng
- [Mới] 交換（こうかん） — việc đổi hàng (đổi sang món / cỡ khác)
- [Ôn] レシート（レシート） — hóa đơn / biên lai mua hàng
- [Ôn] 袋（ふくろ） — túi đựng đồ
- [Mới] 試着室（しちゃくしつ） — phòng thử đồ
- [Mới] 鏡（かがみ） — gương
- [Ôn] 売り場（うりば） — quầy bán / khu bán hàng
- [Ôn] 店員（てんいん） — Nhân viên bán hàng
- [Ôn] 客（きゃく） — khách hàng
- [Ôn] 現金（げんきん） — tiền mặt
- [Ôn] カード（カード） — Thiệp / Thẻ（例：図書館のカード）
- [Ôn] ポイント（ポイント） — điểm tích lũy (thẻ điểm)
- [Ôn] 注文（ちゅうもん） — việc gọi món / đơn gọi
- [Ôn] 配達（はいたつ） — giao hàng
- [Mới] 在庫（ざいこ） — hàng tồn kho / hàng sẵn
- [Mới] 人気商品（にんきしょうひん） — sản phẩm bán chạy / được ưa chuộng
- [Mới] 新商品（しんしょうひん） — sản phẩm mới

#### Tính từ (19)

- [Ôn] 安い（やすい） — Rẻ [い]
- [Ôn] 高い（たかい） — Cao; đắt / Đắt; cao [い]
- [Ôn] 新しい（あたらしい） — mới [い]
- [Ôn] 古い（ふるい） — Cũ, cổ kính [い]
- [Ôn] 大きい（おおきい） — To, lớn [い]
- [Ôn] 小さい（ちいさい） — Nhỏ, bé [い]
- [Ôn] 長い（ながい） — dài [い]
- [Ôn] 短い（みじかい） — ngắn [い]
- [Mới] 重い（おもい） — nặng [い]
- [Mới] 軽い（かるい） — nhẹ [い]
- [Mới] 丈夫な（じょうぶな） — bền / chắc chắn [な]
- [Ôn] 便利な（べんり） — tiện lợi [な]
- [Ôn] 有名な（ゆうめい） — nổi tiếng [な]
- [Ôn] 人気な（にんき） — sự được yêu thích / nổi tiếng trong nhóm [な]
- [Ôn] きれいな（きれい） — Đẹp, sạch [な]
- [Mới] 派手な（はでな） — sặc sỡ / nổi bật [な]
- [Mới] 地味な（じみな） — giản dị / trầm [な]
- [Ôn] 明るい（あかるい） — Vui vẻ, tươi tắn [い]
- [Ôn] 暗い（くらい） — Tối [い]

#### Trạng từ (10)

- [Ôn] よく（よく） — Thường, hay (~70–80%) / Rõ（よくわかりません）
- [Ôn] 時々（ときどき） — thỉnh thoảng
- [Ôn] すぐ（すぐ） — ngay lập tức
- [Ôn] もう（もう） — Đã ~ rồi / Đã rồi / Không ~ nữa
- [Ôn] まだ（まだ） — Vẫn chưa / Vẫn còn / Vẫn còn, vẫn (chưa)
- [Ôn] 全部（ぜんぶ） — Toàn bộ, tất cả
- [Ôn] 少し（すこし） — Một chút, hơi
- [Ôn] たくさん（たくさん） — Nhiều
- [Ôn] 別々に（べつべつに） — riêng rẽ / tách riêng
- [Ôn] 一緒に（いっしょに） — Cùng nhau, cùng

#### Câu nói ngắn hay dùng (14)

- [Mới] 試着できますか（しちゃくできますか） — tôi có thể mặc thử không
- [Mới] 他のサイズはありますか（ほかのサイズはありますか） — có cỡ khác không ạ
- [Mới] 他の色はありますか（ほかのいろはありますか） — có màu khác không ạ
- [Mới] 返品できますか（へんぴんできますか） — có trả hàng được không ạ
- [Mới] 交換できますか（こうかんできますか） — có đổi hàng được không ạ
- [Mới] 在庫はありますか（ざいこはありますか） — còn hàng không ạ
- [Mới] 安くなりますか（やすくなりますか） — có giảm giá không ạ
- [Mới] 保証はありますか（ほしょうはありますか） — có bảo hành không ạ
- [Mới] 袋をください（ふくろをください） — cho tôi xin túi
- [Ôn] いらっしゃいませ（いらっしゃいませ） — Xin kính chào quý khách!
- [Mới] 何かお探しですか（なにかおさがしですか） — quý khách đang tìm gì ạ
- [Mới] 試着室はこちらです（しちゃくしつはこちらです） — phòng thử đồ ở lối này ạ
- [Mới] セール中です（セールちゅうです） — đang trong đợt giảm giá
- [Ôn] ありがとうございました（ありがとうございました） — xin cảm ơn quý khách

**Tham khảo (27)**

- 洋服（ようふく） — quần áo kiểu Tây
- Tシャツ（ティーシャツ） — áo phông
- ジャケット（ジャケット） — áo khoác (vest khoác)
- ワンピース（ワンピース） — váy liền thân
- コート（コート） — áo măng tô / áo khoác dài
- セーター（セーター） — áo len
- 靴下（くつした） — tất / vớ
- 腕時計（うでどけい） — đồng hồ đeo tay
- 財布（さいふ） — ví tiền
- ネクタイ（ネクタイ） — cà vạt
- スカーフ（スカーフ） — khăn quàng cổ
- ベルト（ベルト） — thắt lưng
- 赤い（あかい） — màu đỏ
- 青い（あおい） — màu xanh dương
- 白い（しろい） — màu trắng
- 黒い（くろい） — màu đen
- 緑（みどり） — màu xanh lá
- 黄色い（きいろい） — màu vàng
- 茶色（ちゃいろ） — màu nâu
- ピンク（ピンク） — màu hồng
- ぴったり（ぴったり） — vừa vặn / vừa khít [な]
- きつい（きつい） — chật / bó [い]
- ゆるい（ゆるい） — rộng / lỏng [い]
- 半額（はんがく） — nửa giá / giảm một nửa
- 税込み（ぜいこみ） — đã bao gồm thuế
- 合計（ごうけい） — tổng cộng (tiền)
- プレゼント（プレゼント） — quà tặng

**Động từ (20 · 9 mới)**

- [Ôn] 買う（かう） — mua; công thức: [Nơi] で [Cái gì] を 買います; ます: 買います; て: 買って; trợ từ: [Đồ] を [Nơi] で 買う; 3 trường hợp: Mua đồ hằng ngày: パンを買う (朝《あさ》、コンビニで パンと 牛乳《ぎゅうにゅう》を 買《か》いました。 — Buổi sáng tôi đã mua bánh mì và sữa ở konbini.) | Mua quà cho ai: 友達に土産を買う (京都《きょうと》で 家族《かぞく》に お土産《みやげ》を 買《か》います。 — Ở Kyoto tôi mua quà cho gia đình.) | Xin hỏi mua ở đâu: どこで買えますか (切符《きっぷ》は どこで 買《か》えますか。 — Tôi có thể mua vé ở đâu ạ?)
- [Ôn] 売る（うる） — bán; công thức: [Cửa hàng] は [Cái gì] を 売ります; ます: 売ります; て: 売って; trợ từ: [Đồ] を 売る; 3 trường hợp: Cửa hàng bày bán: 傘を売っている (駅《えき》の コンビニでは 傘《かさ》も 売《う》っています。 — Konbini ở ga có bán cả ô nữa.) | Bán hết hàng: 売り切れました (人気《にんき》の お弁当《べんとう》は もう 売《う》り切《き》れました。 — Cơm hộp bán chạy đã bán hết rồi.) | Bán giá giảm: 半額で売る (夜《よる》 八時《はちじ》過《す》ぎに パンを 半額《はんがく》で 売《う》ります。 — Sau 8 giờ tối bánh mì được bán nửa giá.)
- [Ôn] 選ぶ（えらぶ） — chọn / lựa chọn; công thức: [Cái gì] を 選びます; ます: 選びます; て: 選んで; trợ từ: [Cái gì] を [Từ đâu] から 選ぶ; 3 trường hợp: Chọn món ăn / đồ: メニューから選ぶ (今日《きょう》の 昼《ひる》ご飯《はん》は 棚《たな》から 選《えら》びます。 — Bữa trưa hôm nay tôi chọn trên kệ.) | Chọn cỡ / màu: 色とサイズを選ぶ (試着《しちゃく》してから 一番《いちばん》 いい 色《いろ》を 選《えら》びました。 — Thử xong tôi đã chọn màu ưng nhất.) | Chọn nghề / lộ trình: 将来を選ぶ (自分《じぶん》の 目標《もくひょう》に 合《あ》う 道《みち》を 選《えら》びます。 — Tôi chọn con đường phù hợp với mục tiêu.)
- [Ôn] 探す（さがす） — tìm kiếm; công thức: [Cái gì] を 探しています; ます: 探します; て: 探して; trợ từ: [Người / vật] を 探す; 3 trường hợp: Tìm hàng trong tiệm: サイズを探す (今《いま》、Mサイズの シャツを 探《さが》しています。 — Tôi đang tìm áo sơ mi cỡ M.) | Tìm đồ thất lạc: 鍵を探す (さっきから 部屋《へや》の 鍵《かぎ》を 探《さが》しています。 — Nãy giờ tôi đang tìm chìa khóa phòng.) | Tìm việc làm thêm: バイトを探す (学校《がっこう》の 掲示板《けいじばん》で アルバイトを 探《さが》します。 — Tôi tìm việc làm thêm trên bảng tin trường.)
- [Ôn] 見つける（みつける） — tìm thấy / phát hiện; công thức: [Cái gì] を 見つけました; ます: 見つけます; て: 見つけて; trợ từ: [Cái gì] を 見つける; 3 trường hợp: Tìm thấy hàng cần mua: 欲しい物を見つける (やっと 欲《ほ》しかった 辞書《じしょ》を 見《み》つけました。 — Cuối cùng tôi cũng tìm thấy cuốn từ điển muốn mua.) | Tìm thấy chỗ làm thêm: いい店を見つける (駅前《えきまえ》で 時給《じきゅう》が いい アルバイトを 見《み》つけました。 — Tôi tìm được chỗ làm thêm lương giờ tốt trước ga.) | Phát hiện lỗi sai: 間違いを見つける (提出《ていしゅつ》の 前《まえ》に 漢字《かんじ》の 間違《まちが》いを 見《み》つけました。 — Trước khi nộp tôi phát hiện ra lỗi Kanji.)
- [Mới] 試す（ためす） — thử / thử nghiệm; công thức: [Cái gì] を 試します; ます: 試します; て: 試して; trợ từ: [Quần áo / món / cách] を 試す; 3 trường hợp: Thử đồ trước khi mua: サイズを試す (Lサイズと Mサイズを 両方《りょうほう》 試《ため》してもいいですか。 — Tôi thử cả cỡ L và cỡ M được không ạ?) | Thử món mới / cách mới: 新しい方法を試す (友達《ともだち》に 教《おし》えてもらった 勉強法《べんきょうほう》を 試《ため》してみます。 — Tôi thử áp dụng cách học được bạn chỉ cho.) | Kiểm tra khả năng bản thân: 実力を試す (N4の 模試《もし》を 受《う》けて 自分《じぶん》の 力《ちから》を 試《ため》します。 — Tôi làm đề thi thử N4 để kiểm tra trình độ bản thân.)
- [Mới] 着る（きる） — mặc (áo, váy, áo khoác); công thức: [Áo] を 着ます; ます: 着ます; て: 着て; trợ từ: [Áo / đồ] を 着る; 3 trường hợp: Mặc áo khoác / đồng phục: 制服を着る (アルバイトの 前《まえ》に 更衣室《こういしつ》で 制服《せいふく》を 着《き》ます。 — Trước ca làm tôi mặc đồng phục ở phòng thay đồ.) | Mặc thử ở phòng thử đồ: 試着室で着てみる (この ワンピースを 試着室《しちゃくしつ》で 着《き》てみてもいいですか。 — Tôi mặc thử chiếc váy liền này ở phòng thử đồ được không?) | Mặc ấm vào mùa đông: セーターを着る (冬《ふゆ》は シャツの 上《うえ》に セーターを 着《き》て 出《で》かけます。 — Mùa đông tôi mặc thêm áo len bên ngoài áo sơ mi rồi ra ngoài.)
- [Mới] 履く（はく） — mặc (quần, váy) / đi (giày, tất); công thức: [Đồ dưới thắt lưng] を 履きます; ます: 履きます; て: 履いて; trợ từ: [Quần / giày / tất] を 履く; 3 trường hợp: Đi giày / dép / tất: 靴下を履く (体育館《たいいくかん》では 運動靴《うんどうぐつ》に 履《は》き替《か》えます。 — Trong nhà thi đấu thì thay sang giày thể thao.) | Mặc quần / chân váy: ズボンを履く (動き《うご》きやすい 黒《くろ》い ズボンを 履《は》いて 働《はたら》きます。 — Tôi mặc quần dài màu đen dễ vận động khi đi làm.) | Thử cỡ giày ở cửa hàng: 靴を履いてみる (二十六《にじゅうろく》センチの 靴《くつ》を 履《は》いてみてもいいですか。 — Tôi đi thử đôi giày cỡ 26 cm được không ạ?)
- [Mới] かぶる（かぶる） — đội (mũ, nón); công thức: [Mũ] を かぶります; ます: かぶります; て: かぶって; trợ từ: [Mũ] を かぶる; 3 trường hợp: Đội mũ khi đi nắng: 帽子をかぶる (日差《ひざ》しが 強《つよ》いので 白《しろ》い 帽子《ぼうし》を かぶりました。 — Nắng gắt nên tôi đã đội mũ trắng.) | Đội thử mũ ở cửa hàng: 鏡の前でかぶってみる (この 帽子《ぼうし》を かぶってみてもいいですか。 — Tôi đội thử chiếc mũ này được không ạ?) | Tránh nhầm với 着る/履く: 頭にかぶる (コートは 着《き》て、靴《くつ》は 履《は》いて、帽子《ぼうし》は かぶります。 — Áo khoác thì mặc, giày thì đi, còn mũ thì đội.)
- [Mới] 持つ（もつ） — cầm / mang / sở hữu; công thức: [Cái gì] を 持っています; ます: 持ちます; て: 持って; trợ từ: [Vật] を 持つ; 3 trường hợp: Mang theo đồ khi ra ngoài: 傘を持って行く (雨《あめ》が 降《ふ》りそうだから 傘《かさ》を 持《も》って 行《い》きます。 — Trời sắp mưa nên tôi mang theo ô.) | Cầm hộ đồ nặng: 荷物を持つ (重《おも》そうですね。半分《はんぶん》 持《も》ちましょうか。 — Trông nặng nhỉ, để tôi xách đỡ một nửa nhé?) | Có thẻ / tiền mặt: 現金を持っている (すみません、今《いま》 現金《げんきん》を 持《も》っていません。 — Xin lỗi, hiện tại tôi không mang theo tiền mặt.)
- [Ôn] 払う（はらう） — trả tiền / thanh toán; công thức: [Số tiền] を [Tiền mặt / Thẻ] で 払います; ます: 払います; て: 払って; trợ từ: [Tiền] を [Cách] で 払う; 3 trường hợp: Trả bằng tiền mặt / thẻ: カードで払う (すみません、カードで 払《はら》えますか。 — Xin lỗi, có trả bằng thẻ được không ạ?) | Đóng hóa đơn định kỳ: 家賃を払う (毎月《まいつき》 銀行《ぎんこう》から 家賃《やちん》を 払《はら》います。 — Hằng tháng tôi trả tiền nhà qua ngân hàng.) | Thanh toán trước: 先に払う (券売機《けんばいき》で 先《さき》に 料金《りょうきん》を 払《はら》ってください。 — Vui lòng trả tiền trước ở máy bán vé.)
- [Ôn] 返す（かえす） — trả lại; công thức: [Ai] に [Cái gì] を 返します; ます: 返します; て: 返して; trợ từ: [Ai] に [Vật] を 返す; 3 trường hợp: Trả hàng / đổi trả: 商品を返す (サイズを 間違《まちが》えたので レシートと 一緒《いっしょ》に 返《かえ》したいです。 — Vì nhầm cỡ nên tôi muốn mang hóa đơn ra trả lại.) | Trả sách đúng hạn: 図書室に本を返す (返却《へんきゃく》 期限《きげん》までに 本《ほん》を 返《かえ》さなければなりません。 — Phải trả sách cho thư viện trước hạn trả.) | Trả lại tiền thừa: お釣りを返す (お預《あず》かりした 千円《せんえん》の お釣《つ》りを お返《かえ》しします。 — Xin gửi lại quý khách tiền thừa của tờ 1000 yên.)
- [Mới] 交換する（こうかんする） — đổi / trao đổi; công thức: [Cái gì] を 交換します; ます: 交換します; て: 交換して; trợ từ: [Cái cũ] を [Cái mới] と 交換する; 3 trường hợp: Đổi cỡ / màu tại quầy: サイズを交換する (きつかったので、もう一《ひと》つ 大《おお》きい サイズと 交換《こうかん》しました。 — Vì bị chật nên tôi đã đổi sang cỡ lớn hơn một số.) | Đổi hàng bị hỏng/lỗi: 新しい物と交換する (ボタンが 取《と》れていたので 新《あたら》しい 商品《しょうひん》と 交換《こうかん》してもらいました。 — Vì bị rụng cúc nên tôi được đổi sang cái mới.) | Đổi ca làm với đồng nghiệp: シフトを交換する (急《きゅう》な 用事《ようじ》が できて 友達《ともだち》と シフトを 交換《こうかん》しました。 — Có việc đột xuất nên tôi đã đổi ca làm với bạn.)
- [Ôn] 注文する（ちゅうもんする） — gọi món / đặt hàng; công thức: [Cái gì] を 注文します; ます: 注文します; て: 注文して; trợ từ: [Món / hàng] を 注文する; 3 trường hợp: Gọi món ở nhà hàng: 料理を注文する (店員《てんいん》さんを 呼《よ》んで お寿司《すし》を 注文《ちゅうもん》しました。 — Tôi gọi nhân viên để đặt món sushi.) | Đặt hàng online: ネットで注文する (在庫《ざいこ》が なかったので 店《みせ》で 注文《ちゅうもん》しました。 — Vì hết hàng sẵn nên tôi đặt hàng tại cửa hàng.) | Chọn thêm đồ uống: 飲み物を注文する (食後《しょくご》に ホットコーヒーを 注文《ちゅうもん》しましょうか。 — Sau bữa ăn mình gọi thêm cà phê nóng nhé.)
- [Ôn] 配達する（はいたつする） — giao hàng / phát thư; công thức: [Cái gì] を 配達します; ます: 配達します; て: 配達して; trợ từ: [Bưu phẩm / đồ ăn] を [Nơi] へ 配達する; 3 trường hợp: Giao đồ ăn tận nơi: 料理を配達する (夜《よる》 九時《くじ》まで ピザを 配達《はいたつ》してくれます。 — Quán giao pizza đến tận 9 giờ tối.) | Bưu điện phát bưu kiện: 小包を配達する (郵便局《ゆうびんきょく》の 人《ひと》が 午前中《ごぜんちゅう》に 荷物《にもつ》を 配達《はいたつ》しました。 — Nhân viên bưu điện đã giao hàng vào buổi sáng.) | Chọn khung giờ giao hàng: 夕方に配達してもらう (留守《るす》に ならないように 夕方《ゆうがた》に 配達《はいたつ》を 頼《たの》みます。 — Tôi hẹn giao buổi chiều để khỏi lỡ hàng.)
- [Mới] 比べる（くらべる） — so sánh; công thức: [A] と [B] を 比べます; ます: 比べます; て: 比べて; trợ từ: [A] と [B] を 比べる; 3 trường hợp: So sánh giá và chất lượng: 品質を比べる (ネットの 値段《ねだん》と デパートの 値段《ねだん》を 比《くら》べました。 — Tôi đã so sánh giá trên mạng với giá ở trung tâm thương mại.) | So sánh hai đối tượng (〜に比べて): 去年と比べる (去年《きょねん》に 比《くら》べて、日本語《にほんご》が 上手《じょうず》に なりましたね。 — So với năm ngoái tiếng Nhật của bạn giỏi lên nhiều rồi nhỉ.) | So sánh điểm giống và khác: 違いを比べる (Aと Bの 便利《べんり》な ところを 比《くら》べてみましょう。 — Chúng ta thử so sánh điểm tiện lợi của A và B nhé.)
- [Mới] 決める（きめる） — quyết định; công thức: [Cái gì] を 決めます; ます: 決めます; て: 決めて; trợ từ: [Việc gì] を 決める; 3 trường hợp: Chọn món / chọn đồ mua: どれにするか決める (「ご注文《ちゅうもん》は お決《き》まりですか。」—「はい、これに 決《き》めました。」 — Quý khách chọn món chưa? — Rồi, tôi chọn món này.) | Chốt kế hoạch tương lai: 目標を決める (今年《ことし》中《じゅう》に N4に 合格《ごうかく》すると 決《き》めました。 — Tôi quyết tâm sẽ thi đỗ N4 trong năm nay.) | Thống nhất nội quy / lịch: ルールを決める (みんなと 掃除《そうじ》の 当番《とうばん》を 決《き》めました。 — Tôi đã cùng mọi người phân công lịch trực nhật dọn dẹp.)
- [Ôn] 勧める（すすめる） — gợi ý / khuyên / mời; công thức: [Ai] に [Cái gì] を 勧めます; ます: 勧めます; て: 勧めて; trợ từ: [Ai] に [Món / việc] を 勧める; 3 trường hợp: Gợi ý món ăn ngon: 人気メニューを勧める (友達《ともだち》に 辛《から》くない 定食《ていしょく》を 勧《すす》めました。 — Tôi gợi ý suất cơm không cay cho bạn.) | Giới thiệu sản phẩm phù hợp: サイズを勧める (店員《てんいん》に 軽《かる》い コートを 勧《すす》められました。 — Tôi được nhân viên gợi ý chiếc áo khoác nhẹ.) | Khuyên nên đi khám/học: 病院を勧める (咳《せき》が 続《つづ》くので 友達《ともだち》に 病院《びょういん》を 勧《すす》めました。 — Thấy bạn ho mãi nên tôi khuyên đi bệnh viện.)
- [Mới] 包む（つつむ） — gói / bọc lại; công thức: [Cái gì] を 包みます; ます: 包みます; て: 包んで; trợ từ: [Món quà] を [Giấy] で 包む; 3 trường hợp: Nhờ gói quà ở cửa hàng: プレゼント用に包む (すみません、プレゼントなので きれいに 包《つつ》んでください。 — Xin lỗi, đây là quà tặng nên nhờ gói đẹp giúp tôi.) | Bọc đồ dễ vỡ / đóng gói: 新聞紙で包む (お皿《さら》が 割《わ》れないように 紙《かみ》で 包《つつ》んで 箱《はこ》に 入《い》れます。 — Bọc bát đĩa bằng giấy rồi bỏ vào thùng để khỏi vỡ.) | Gói cơm nắm / hành lý: おにぎりを包む (アルミホイルで おにぎりを 一《ひと》つずつ 包《つつ》みました。 — Tôi bọc từng nắm cơm bằng giấy bạc.)
- [Ôn] 渡す（わたす） — trao / đưa cho; công thức: [Ai] に [Cái gì] を 渡します; ます: 渡します; て: 渡して; trợ từ: [Ai] に [Vật] を 渡す; 3 trường hợp: Đưa tiền / thẻ ở quầy: カードを渡す (レジで 店員《てんいん》さんに ポイントカードを 渡《わた》しました。 — Tôi đã đưa thẻ tích điểm cho nhân viên ở quầy.) | Nộp giấy tờ tận tay: 書類を渡す (窓口《まどぐち》の 担当《たんとう》に 申請書《しんせいしょ》を 渡《わた》します。 — Tôi trao đơn xin cho nhân viên phụ trách ở quầy.) | Chuyển đồ cho bạn: ノートを渡す (お土産《みやげ》を クラスメイトに 渡《わた》しました。 — Tôi đã đưa quà lưu niệm cho bạn cùng lớp.)

**Kanji mới (20)**

- [Mới] 服 — On: フク; Kun: —; nghĩa: quần áo / phục; từ ghép: 服（ふく） — quần áo / 制服（せいふく） — đồng phục
- [Mới] 靴 — On: カ; Kun: くつ; nghĩa: giày; từ ghép: 靴（くつ） — giày / 靴下（くつした） — tất / vớ
- [Mới] 帽 — On: ボウ; Kun: —; nghĩa: cái mũ; từ ghép: 帽子（ぼうし） — mũ, nón / 脱帽（だつぼう） — cởi mũ
- [Mới] 子 — On: シ / ス; Kun: こ; nghĩa: con cái / đồ nhỏ; từ ghép: 椅子（いす） — cái ghế / 帽子（ぼうし） — cái mũ
- [Mới] 鞄 — On: ホウ; Kun: かばん; nghĩa: cặp sách / túi xách; từ ghép: 鞄（かばん） — cặp, túi xách / 手鞄（てかばん） — túi xách tay
- [Mới] 計 — On: ケイ; Kun: はか・る; nghĩa: kế / đo (trong 計画); từ ghép: 計画（けいかく） — kế hoạch / 時計（とけい） — đồng hồ (Bài 3)
- [Mới] 眼 — On: ガン; Kun: め; nghĩa: con mắt; từ ghép: 眼鏡（めがね） — kính mắt / 眼科（がんか） — khoa mắt
- [Mới] 鏡 — On: キョウ; Kun: かがみ; nghĩa: gương; từ ghép: 鏡（かがみ） — gương / 眼鏡（めがね） — kính mắt (Bài 14)
- [Mới] 化 — On: カ; Kun: ば・ける; nghĩa: hóa / biến đổi; từ ghép: 化粧品（けしょうひん） — mỹ phẩm / 文化（ぶんか） — văn hóa
- [Mới] 粧 — On: ショウ; Kun: —; nghĩa: trang điểm; từ ghép: 化粧品（けしょうひん） — mỹ phẩm / 化粧室（けしょうしつ） — phòng vệ sinh
- [Mới] 薬 — On: ヤク; Kun: くすり; nghĩa: thuốc; từ ghép: 薬（くすり） — thuốc / 薬局（やっきょく） — nhà thuốc
- [Mới] 文 — On: ブン; Kun: ふみ; nghĩa: văn / chữ; từ ghép: 注文（ちゅうもん） — việc gọi món / 文化（ぶんか） — văn hóa
- [Mới] 房 — On: ボウ; Kun: ふさ; nghĩa: căn phòng; từ ghép: 文房具（ぶんぼうぐ） — văn phòng phẩm / 暖房（だんぼう） — máy sưởi
- [Mới] 具 — On: グ; Kun: —; nghĩa: dụng cụ; từ ghép: 家具（かぐ） — đồ nội thất / 文房具（ぶんぼうぐ） — văn phòng phẩm
- [Mới] 雑 — On: ザツ; Kun: —; nghĩa: tạp / lẫn lộn; từ ghép: 雑誌（ざっし） — tạp chí / 複雑（ふくざつ） — phức tạp
- [Mới] 誌 — On: シ; Kun: —; nghĩa: tạp chí / ghi chép; từ ghép: 雑誌（ざっし） — tạp chí / 日誌（にっし） — nhật ký
- [Mới] 新 — On: シン; Kun: あたら・しい; nghĩa: mới; từ ghép: 新聞（しんぶん） — báo / 新しい（あたらしい） — mới
- [Mới] 聞 — On: ブン・モン; Kun: き(く); nghĩa: VĂN; từ ghép: 聞きます（ききます） — nghe, hỏi / 新聞（しんぶん） — tờ báo
- [Mới] 玩 — On: ガン; Kun: もてあそ・ぶ; nghĩa: chơi / đồ chơi; từ ghép: 玩具（おもちゃ） — đồ chơi / 玩具店（がんぐてん） — tiệm đồ chơi
- [Mới] 気 — On: キ; Kun: —; nghĩa: khí / tinh thần; từ ghép: 天気（てんき） — thời tiết / 気温（きおん） — nhiệt độ không khí

**Ngữ pháp (11 · 10 mới)**

#### 1
Tên: [Mới] 〜たら
Công thức: V-た / いA-かった / なA・N-だった + ら
Dùng để: Dùng để diễn tả điều kiện giả định 'nếu ~' hoặc mốc 'sau khi ~ thì'.
Ví dụ: 駅《えき》に 着《つ》いたら、電話《でんわ》してください。 — Khi tới ga thì hãy gọi điện cho tôi nhé. / 安《やす》かったら、二《ふた》つ 買《か》います。 — Nếu rẻ thì tôi mua 2 cái.

#### 2
Tên: [Mới] 〜ば
Công thức: V-え段+ば / いA-ければ / なA・N-なら
Dùng để: Dùng để nêu điều kiện cần có để dẫn tới kết quả mong muốn.
Ví dụ: この 道《みち》を まっすぐ 行《い》けば、駅《えき》が 見《み》えます。 — Nếu đi thẳng con đường này thì sẽ thấy nhà ga. / 薬《くすり》を 飲《の》めば、すぐ 治《なお》りますよ。 — Nếu uống thuốc thì sẽ nhanh khỏi thôi.

#### 3
Tên: [Mới] 〜なら
Công thức: N / V-ふつう + なら
Dùng để: Dùng để đưa lời khuyên hoặc thông tin bám theo chủ đề người đối diện vừa nhắc.
Ví dụ: おにぎりなら、あちらの 棚《たな》に ありますよ。 — Nếu là cơm nắm thì ở kệ đằng kia ạ. / 新宿《しんじゅく》へ 行《い》くなら、山手線《やまのてせん》が 便利《べんり》です。 — Nếu đi Shinjuku thì đi tuyến Yamanote rất tiện.

#### 4
Tên: [Mới] 〜ても
Công thức: V-て / いA-くて / なA・N-で + も
Dùng để: Dùng để diễn tả ý nhượng bộ 'dù ~ nhưng vẫn ~'.
Ví dụ: セールで 安《やす》くても、使《つか》わない 物《もの》は 買《か》いません。 — Dù giảm giá rẻ nhưng đồ không dùng thì tôi không mua. / 雨《あめ》が 降《ふ》っても、お祭《まつ》りは 予定通《よていどお》り あります。 — Dù trời mưa nhưng lễ hội vẫn diễn ra đúng dự kiến.

#### 5
Tên: [Mới] 〜のに
Công thức: V/いA-ふつう・なA/N-な + のに
Dùng để: Dùng để diễn tả sự trái ngược gây ngạc nhiên, tiếc nuối ('thế mà / vậy mà').
Ví dụ: 高《たか》い 靴《くつ》を 買《か》ったのに、すぐ 壊《こわ》れました。 — Mua đôi giày đắt tiền thế mà lại hỏng ngay. / 天気予報《てんきよほう》を 見《み》たのに、傘《かさ》を 忘《わす》れました。 — Đã xem dự báo thời tiết rồi vậy mà vẫn quên ô.

#### 6
Tên: [Mới] 〜と同じ
Công thức: N₁ は N₂ と同じです
Dùng để: Dùng để nói hai đối tượng giống nhau về màu sắc, kích cỡ hay tính chất.
Ví dụ: この カバンは 友達《ともだち》のと 同《おな》じ 色《いろ》です。 — Chiếc cặp này cùng màu với cái của bạn tôi. / サイズも 値段《ねだん》も 昨日《きのう》のと 同《おな》じです。 — Cả kích cỡ lẫn giá tiền đều giống hệt cái hôm qua.

#### 7
Tên: [Mới] 〜と違います
Công thức: N₁ は N₂ と違います
Dùng để: Dùng để chỉ điểm khác biệt giữa hai vật, hai nơi hoặc hai ý kiến.
Ví dụ: 写真《しゃしん》と 実物《じつぶつ》の 色《いろ》が 少《すこ》し 違《ちが》います。 — Màu thật hơi khác một chút so với trong ảnh. / 日本《にほん》の ルールは ベトナムと 違《ちが》います。 — Quy định ở Nhật khác với ở Việt Nam.

#### 8
Tên: [Mới] 〜そうです（trông có vẻ）
Công thức: V-ます(bỏ ます) / いA(bỏ い) / なA + そうです
Dùng để: Dùng để suy đoán trực giác qua những gì nhìn thấy ngay trước mắt.
Ví dụ: この ケーキは とても おいしそうですね。 — Cái bánh ngọt này trông có vẻ ngon quá nhỉ. / 雨《あめ》が 降《ふ》りそうだから、傘《かさ》を 持《も》って 行《い》きます。 — Trời trông sắp mưa nên tôi mang theo ô.

#### 9
Tên: [Ôn] あげる・くれる・もらう
Công thức: A は B に N を あげる / B は 私に N を くれる / A は B に(から) N を もらう
Dùng để: Dùng để nói chính xác hướng tặng và nhận đồ vật giữa người nói với người khác.
Ví dụ: 友達《ともだち》の 誕生日《たんじょうび》に 時計《とけい》を あげました。 — Tôi đã tặng đồng hồ vào sinh nhật bạn. / 母《はは》から 日本語《にほんご》の 辞書《じしょ》を もらいました。 — Tôi nhận được cuốn từ điển tiếng Nhật từ mẹ.

#### 10
Tên: [Mới] 〜より
Công thức: A は B より + Tính từ
Dùng để: Dùng để so sánh A có mức độ cao hơn so với mốc B.
Ví dụ: 昨日《きのう》の 店《みせ》は この 店《みせ》より 安《やす》いです。 — Cửa hàng hôm qua rẻ hơn cửa hàng này. / 電車《でんしゃ》は タクシーより 時間《じかん》が 正確《せいかく》です。 — Tàu điện đúng giờ hơn taxi.

#### 11
Tên: [Mới] 〜のほうが
Công thức: A のほうが + Tính từ
Dùng để: Dùng để nhấn mạnh phía A hơn phía còn lại khi trả lời câu hỏi lựa chọn.
Ví dụ: 黒《くろ》より 白《しろ》のほうが 似合《にあ》いますよ。 — Màu trắng hợp với bạn hơn màu đen đấy. / バスより 地下鉄《ちかてつ》のほうが 早《はや》いです。 — Tàu điện ngầm nhanh hơn xe buýt.

**Đọc hiểu (3)**

#### Bài đọc 1: Một buổi mua sắm của Linh
1. 私《わたし》は リンです。今日《きょう》、駅《えき》の 近《ちか》くの 洋服《ようふく》の 店《みせ》へ 行《い》きました。今日《きょう》は セールです。赤《あか》い Tシャツが 欲《ほ》しいです。赤《あか》い Tシャツは 千五百円《せんごひゃくえん》、青《あお》い Tシャツは 二千円《にせんえん》です。赤《あか》い 方《ほう》が 安《やす》いです。
2. 試着室《しちゃくしつ》で Tシャツを 着《き》て みました。Mサイズは ちょっと きついです。Lサイズは ぴったりでした。ジャケットも 見《み》ました。六千円《ろくせんえん》ですが、半額《はんがく》で 三千円《さんぜんえん》です。この 店《みせ》で 一番《いちばん》 安《やす》いです。
3. 私《わたし》は 赤《あか》い Tシャツと 帽子《ぼうし》を 買《か》いました。全部《ぜんぶ》で 三千五百円《さんぜんごひゃくえん》でした。五千円《ごせんえん》を 払《はら》って、お釣《つ》りは 千五百円《せんごひゃくえん》でした。安《やす》くて、いい 買《か》い物《もの》でした。

Câu hỏi (4):
1. 赤《あか》い Tシャツと 青《あお》い Tシャツ、どちらが 安《やす》いですか。 | Đáp án: 赤《あか》い Tシャツ | Giải thích: Đoạn 1: 赤いTシャツは千五百円、青いTシャツは二千円、赤い方が安いです — áo đỏ 1.500 rẻ hơn áo xanh 2.000.
2. リンさんは Tシャツの どの サイズに しましたか。 | Đáp án: Lサイズ | Giải thích: Đoạn 2: Mサイズはきついです。Lサイズはぴったりでした — cỡ M chật, cỡ L vừa vặn.
3. お釣《つ》りは いくらでしたか。 | Đáp án: 千五百円《せんごひゃくえん》 | Giải thích: Đoạn 3: 全部で三千五百円、五千円を払って、お釣りは千五百円でした — tổng 3.500, trả 5.000, thối lại 1.500.
4. 半額《はんがく》になった ジャケットは いくらですか。 | Đáp án: 三千円《さんぜんえん》 | Giải thích: Đoạn 2: 六千円ですが、半額で三千円です.

#### Bài đọc 2: Mua giày mới ở cửa hàng
1. 私《わたし》は リンです。今日《きょう》、駅《えき》の 近《ちか》くの 店《みせ》へ 行《い》きました。新《あたら》しい 靴《くつ》が 欲《ほ》しいです。靴《くつ》は 五千円《ごせんえん》です。
2. 店《みせ》の 人《ひと》に「試着《しちゃく》しても いいですか」と 聞《き》きました。「どうぞ」と 言《い》いました。靴《くつ》は ぴったりでした。軽《かる》くて、歩《ある》きやすいです。
3. 私《わたし》は 靴《くつ》と 靴下《くつした》を 買《か》いました。レシートを もらいました。いい 買《か》い物《もの》でした。

Câu hỏi (4):
1. リンさんは 何《なに》が 欲《ほ》しいですか。 | Đáp án: 新《あたら》しい 靴《くつ》 | Giải thích: Đoạn 1: Linh muốn đôi giày mới, giá 5.000 yên — đúng giá đã chốt của Bài 6.
2. リンさんは 店《みせ》の 人《ひと》に 何《なに》と 聞《き》きましたか。 | Đáp án: 「試着《しちゃく》しても いいですか」 | Giải thích: Đoạn 2: Linh xin phép thử đồ trước khi mua.
3. 靴《くつ》は どうでしたか。 | Đáp án: ぴったりでした | Giải thích: Đoạn 2: đôi giày vừa khít, nhẹ và dễ đi.
4. リンさんは 靴《くつ》の 他《ほか》に 何《なに》を 買《か》いましたか。 | Đáp án: 靴下《くつした》 | Giải thích: Đoạn 3: 靴と靴下を買いました.

#### Bài đọc 3: Đổi áo sơ mi ở cửa hàng
1. 私《わたし》は リンです。昨日《きのう》、シャツを 買《か》いました。シャツは 三千円《さんぜんえん》でした。家《いえ》で 着《き》て みると、Mサイズは ちょっと きついです。
2. 今日《きょう》、店《みせ》へ 行《い》きました。レシートを 見《み》せて、「Lサイズに 交換《こうかん》してください」と 言《い》いました。
3. Lサイズは ぴったりでした。色《いろ》は 白《しろ》い シャツです。私《わたし》は この シャツが 好《す》きです。

Câu hỏi (4):
1. シャツは いくらでしたか。 | Đáp án: 三千円《さんぜんえん》 | Giải thích: Đoạn 1: áo sơ mi 3.000 yên — đúng bảng giá đã chốt của Bài 6.
2. リンさんは どうして 交換《こうかん》しますか。 | Đáp án: Mサイズは きついから | Giải thích: Đoạn 1: cỡ M hơi chật nên Linh đổi sang cỡ L.
3. リンさんは 店《みせ》で 何《なに》を 見《み》せましたか。 | Đáp án: レシート | Giải thích: Đoạn 2: Linh đưa hóa đơn (レシート) để đổi hàng.
4. 交換《こうかん》した Lサイズの シャツは 何色《なにいろ》ですか。 | Đáp án: 白《しろ》い | Giải thích: Đoạn 3: 色は白いシャツです.

**Câu hỏi nhanh (15)**

1. (Chọn nghĩa) 「値段」の意味は？ → Đáp án: giá tiền (値段 (ねだん) = giá tiền. Kích cỡ là サイズ, hóa đơn là レシート.)
2. (Chọn kanji theo cách đọc) 「ちゃいろ」はどれですか。 → Đáp án: 茶色 (ちゃいろ = 茶色 = màu nâu. 黄色 là vàng, 白色 là trắng.)
3. (Điền vào câu) 白《しろ》い シャツ ＿＿ 欲《ほ》しいです。 → Đáp án: が (Thứ muốn có đi với が: シャツが欲しいです. Giống 〜が好きです ở Bài 5.)
4. (Chọn nghĩa) 「きつい」の意味は？ → Đáp án: chật (きつい = chật / bó. Rộng là ゆるい, vừa vặn là ぴったり.)
5. (Điền vào câu) ズボンと 靴《くつ》は ＿＿ を使います。(động từ mặc / đi đồ phần dưới) → Đáp án: はく (Đồ phần dưới (quần, giày) dùng はく. 着る chỉ cho áo phần trên, かぶる cho mũ, かける cho kính.)
6. (Chọn cách đọc) 「半額」の読み方は？ → Đáp án: はんがく (半額 đọc là はんがく = nửa giá. 6.000 yên nửa giá còn 3.000 yên.)
7. (Điền vào câu) 青《あお》い 方《ほう》 ＿＿、赤《あか》い 方《ほう》が 安《やす》いです。 → Đáp án: より (So sánh hơn: mốc so sánh đi với より — 青い方より、赤い方が安いです.)
8. (Chọn câu đúng ngữ pháp) Câu nào đúng khi xin mặc thử? → Đáp án: 試着してもいいですか (〜てもいいですか dùng thể て: する → して → 試着してもいいですか.)
9. (Chọn nghĩa) 「一番安い」の意味は？ → Đáp án: rẻ nhất (一番 + tính từ = '~ nhất': 一番安い = rẻ nhất.)
10. (Điền vào câu) この 靴《くつ》は きついです。もっと ＿＿ のは ありますか。 → Đáp án: 大きい (Giày chật thì hỏi cỡ to hơn: もっと大きいのはありますか.)
11. (Câu cứu nguy) Muốn hỏi còn kích cỡ khác không ở tiệm quần áo, nói thế nào? → Đáp án: 他《ほか》の サイズは ありますか (他のサイズはありますか = Có cỡ khác không ạ?)
12. (Động từ) Khi mang giày dép hoặc mặc quần dài, dùng động từ nào? → Đáp án: 履《は》く (履く dùng cho giày, tất, quần dài, chân váy.)
13. (Ngữ pháp) 「この カバンは 軽《かる》くて 持《も》ち ＿＿＿ です。」(dễ cầm) → Đáp án: やすい (V-ます + やすい = dễ làm gì.)
14. (Cho & nhận) 「母《はは》 ＿＿ 誕生《たんじょう》プレゼントを もらいました。」 → Đáp án: に / から (Nhận từ ai dùng 〜に / 〜から もらいます.)
15. (Ngữ pháp) 「高《たか》い 靴《くつ》を 買《か》った ＿＿＿、すぐ 壊《こわ》れました。」 → Đáp án: のに (〜のに diễn tả kết quả trái kỳ vọng.)

### Bài 16 — Tổng ôn N4 + Cầu nối N4+

Khối lượng mới: **22 từ mới · 0 động từ mới · 15 kanji mới · 30 ngữ pháp mới**.

**Từ vựng lõi (96 · 22 mới)**

#### Danh từ (58)

- [Ôn] 予定（よてい） — dự định / lịch đã định
- [Ôn] 計画（けいかく） — kế hoạch
- [Ôn] 準備（じゅんび） — sự chuẩn bị
- [Ôn] 確認（かくにん） — xác nhận / kiểm tra
- [Ôn] 連絡（れんらく） — liên lạc / thông báo
- [Ôn] 相談（そうだん） — trao đổi / tư vấn
- [Ôn] 説明（せつめい） — việc giải thích / thuyết minh
- [Ôn] 質問（しつもん） — câu hỏi
- [Ôn] 答え（こたえ） — câu trả lời / đáp án
- [Ôn] 問題（もんだい） — vấn đề / câu hỏi bài thi
- [Ôn] 解決（かいけつ） — sự giải quyết
- [Ôn] 方法（ほうほう） — phương pháp / cách thức
- [Ôn] 理由（りゆう） — lý do
- [Ôn] 例（れい） — ví dụ
- [Ôn] 意見（いけん） — ý kiến (Bài 15)
- [Ôn] 考え（かんがえ） — ý tưởng / suy nghĩ
- [Ôn] 気持ち（きもち） — tâm trạng / cảm xúc
- [Ôn] 経験（けいけん） — kinh nghiệm
- [Ôn] 習慣（しゅうかん） — thói quen
- [Ôn] 生活（せいかつ） — Cuộc sống, sinh hoạt
- [Ôn] 仕事（しごと） — Công việc, nghề nghiệp
- [Ôn] 勉強（べんきょう） — việc học (ôn Bài 1)
- [Ôn] 旅行（りょこう） — du lịch (Bài 11)
- [Ôn] 健康（けんこう） — sức khỏe
- [Ôn] 家族（かぞく） — Gia đình
- [Ôn] 友達（ともだち） — Bạn, bạn bè
- [Ôn] 時間（じかん） — Thời gian
- [Ôn] お金（おかね） — tiền bạc
- [Ôn] 安全（あんぜん） — an toàn
- [Ôn] 危険（きけん） — nguy hiểm
- [Ôn] 必要（ひつよう） — cần thiết / sự cần thiết
- [Ôn] 大切（たいせつ） — sự quan trọng / điều trân trọng
- [Ôn] 便利（べんり） — tiện lợi
- [Ôn] 不便（ふべん） — bất tiện (ngược với 便利)
- [Ôn] 成功（せいこう） — thành công
- [Ôn] 失敗（しっぱい） — thất bại / việc làm hỏng
- [Ôn] 努力（どりょく） — sự nỗ lực
- [Ôn] 目標（もくひょう） — mục tiêu
- [Ôn] 将来（しょうらい） — tương lai (Bài 15)
- [Ôn] 夢（ゆめ） — ước mơ (Bài 15)
- [Ôn] 選択（せんたく） — sự lựa chọn
- [Ôn] 決定（けってい） — sự quyết định
- [Ôn] 提案（ていあん） — sự đề xuất
- [Ôn] 賛成（さんせい） — tán thành / đồng ý
- [Ôn] 反対（はんたい） — phản đối / ngược lại
- [Ôn] 締め切り（しめきり） — hạn chót
- [Ôn] 期限（きげん） — thời hạn / hạn chót
- [Ôn] 変更（へんこう） — thay đổi
- [Ôn] 取消（とりけし） — việc hủy bỏ
- [Ôn] 延期（えんき） — hoãn lại / dời lịch
- [Ôn] 予約（よやく） — việc đặt hẹn (khám)
- [Ôn] 申請（しんせい） — việc đăng ký / nộp đơn xin
- [Ôn] 許可（きょか） — sự cho phép / giấy phép
- [Ôn] 禁止（きんし） — việc cấm / bị cấm
- [Ôn] 注意（ちゅうい） — chú ý / sự cảnh báo
- [Ôn] 責任（せきにん） — trách nhiệm
- [Ôn] 義務（ぎむ） — nghĩa vụ
- [Ôn] 権利（けんり） — quyền lợi

#### Tính từ (16)

- [Mới] 丁寧な（ていねいな） — lịch sự, cẩn thận [な]
- [Mới] 失礼な（しつれいな） — thất lễ, bất lịch sự [な]
- [Mới] 親切な（しんせつな） — tốt bụng, tận tình [な]
- [Ôn] 真面目な（まじめな） — chăm chỉ, nghiêm túc [な]
- [Ôn] 複雑な（ふくざつな） — phức tạp [な]
- [Ôn] 正確な（せいかくな） — chính xác [な]
- [Ôn] 安全な（あんぜんな） — an toàn [な]
- [Ôn] 危険な（きけんな） — nguy hiểm [な]
- [Mới] 恥ずかしい（はずかしい） — xấu hổ, ngượng ngùng [い]
- [Mới] 寂しい（さびしい） — cô đơn, buồn vắng [い]
- [Ôn] 厳しい（きびしい） — nghiêm khắc, khắc nghiệt [い]
- [Mới] 柔らかい（やわらかい） — mềm mại [い]
- [Mới] 硬い（かたい） — cứng, cứng nhắc [い]
- [Mới] 細かい（こまかい） — nhỏ lẻ, chi tiết [い]
- [Mới] 珍しい（めずらしい） — hiếm có, lạ lùng [い]
- [Ôn] 忙しい（いそがしい） — bận rộn [い]

#### Trạng từ (12)

- [Ôn] だんだん（だんだん） — dần dần
- [Mới] ますます（ますます） — ngày càng (tăng thêm)
- [Mới] いよいよ（いよいよ） — cuối cùng thì, rốt cuộc cũng (sắp sửa)
- [Mới] やっと（やっと） — cuối cùng cũng (sau nỗ lực)
- [Mới] きっと（きっと） — chắc chắn, nhất định
- [Mới] ぜひ（ぜひ） — nhất định, rất mong
- [Mới] ほとんど（ほとんど） — hầu hết, gần như không (+ phủ định)
- [Mới] めったに（めったに） — hiếm khi (+ phủ định)
- [Ôn] なかなか（なかなか） — mãi mà không (+ phủ định) / khá là
- [Mới] さっき（さっき） — vừa nãy
- [Mới] しばらく（しばらく） — một lúc, một thời gian
- [Mới] 念のため（ねんのため） — để chắc ăn, phòng hờ

#### Câu nói ngắn hay dùng (10)

- [Ôn] もう一度言ってください（もういちどいってください） — làm ơn nói lại một lần nữa
- [Ôn] ゆっくり話してください（ゆっくりはなしてください） — làm ơn nói chậm lại
- [Ôn] 書いてください（かいてください） — làm ơn viết ra giúp tôi
- [Ôn] どういう意味ですか（どういういみですか） — có nghĩa là gì vậy ạ
- [Ôn] 日本語で何と言いますか（にほんごでなんといいますか） — tiếng Nhật nói là gì ạ
- [Ôn] 相談したいです（そうだんしたいです） — tôi muốn trao đổi / xin ý kiến
- [Mới] 確認したいです（かくにんしたいです） — tôi muốn xác nhận lại
- [Mới] 変更したいです（へんこうしたいです） — tôi muốn thay đổi
- [Ôn] 延期できますか（えんきできますか） — có dời lịch / gia hạn được không
- [Mới] 助けてください（たすけてください） — xin hãy giúp tôi

**Tham khảo (45)**

- 玄関（げんかん） — lối vào nhà / tiền sảnh (nơi để giày)
- 冷蔵庫（れいぞうこ） — tủ lạnh
- 洗濯機（せんたくき） — máy giặt
- 掃除機（そうじき） — máy hút bụi
- 電子レンジ（でんしレンジ） — lò vi sóng
- 炊飯器（すいはんき） — nồi cơm điện
- 布団（ふとん） — bộ chăn nệm kiểu Nhật
- 鏡（かがみ） — gương
- ゴミ箱（ゴミばこ） — thùng rác
- 郵便受け（ゆうびんうけ） — hộp thư (ở cửa nhà)
- 実は（じつは） — thật ra là… (mở đầu khi thú nhận / tiết lộ)
- やっぱり（やっぱり） — quả nhiên / đúng như dự đoán; rốt cuộc vẫn
- ちゃんと（ちゃんと） — đàng hoàng / tử tế, đúng cách
- しっかり（しっかり） — chắc chắn / vững vàng, nghiêm túc
- ついでに（ついでに） — nhân tiện (làm luôn việc khác)
- わざわざ（わざわざ） — cất công / cố tình làm riêng việc đó
- なるべく（なるべく） — càng ~ càng tốt / cố gắng tối đa
- 結局（けっきょく） — rốt cuộc / kết cục là
- 途中（とちゅう） — giữa đường / giữa chừng
- 最近（さいきん） — dạo này / gần đây
- 例えば（たとえば） — ví dụ như / chẳng hạn
- つまり（つまり） — tóm lại / nghĩa là
- しかし（しかし） — tuy nhiên (trang trọng hơn でも)
- それに（それに） — hơn nữa / thêm vào đó
- おかげで（おかげで） — nhờ có… (kết quả tốt)
- せいで（せいで） — tại vì… (kết quả xấu)
- 代わりに（かわりに） — thay vì / thay cho
- 相変わらず（あいかわらず） — vẫn như mọi khi / vẫn như xưa
- そのため（そのため） — vì vậy / vì lý do đó (văn viết)
- ところで（ところで） — mà này / nhân tiện chuyển chủ đề
- 会議（かいぎ） — cuộc họp
- 出張（しゅっちょう） — chuyến công tác
- 打ち合わせ（うちあわせ） — buổi họp bàn / thống nhất trước
- 書類（しょるい） — tài liệu / giấy tờ công việc
- メール（メール） — thư điện tử / email
- パソコン（パソコン） — máy tính cá nhân
- 模試（もし） — kỳ thi thử
- 点数（てんすう） — điểm số
- 合格（ごうかく） — việc đỗ (ôn Bài 15)
- 学校（がっこう） — trường học (Bài 1)
- 電車（でんしゃ） — tàu điện (Bài 3)
- 病院（びょういん） — bệnh viện (Bài 7)
- 銀行（ぎんこう） — ngân hàng (Bài 10)
- 天気（てんき） — thời tiết (Bài 12)
- 規則（きそく） — quy tắc (Bài 13)

**Động từ (20 · 0 mới)**

- [Ôn] 思う（おもう） — nghĩ / cho rằng; công thức: [Câu] と 思います; ます: 思います; て: 思って; trợ từ: [Thể thường] と 思う; 3 trường hợp: Nêu ý kiến cá nhân: 〜と思います (毎日《まいにち》 練習《れんしゅう》すれば 話《はな》せるように なると 思《おも》います。 — Tôi nghĩ nếu luyện mỗi ngày thì sẽ nói được.) | Hỏi cảm nhận người khác: どう思いますか (この 新《あたら》しい 計画《けいかく》について どう 思《おも》いますか。 — Bạn nghĩ sao về kế hoạch mới này?) | Dự định (〜ようと思います): 明日行こうと思う (来年《らいねん》 日本《にほん》の 大学《だいがく》へ 進学《しんがく》しようと 思《おも》っています。 — Tôi đang dự định sang năm thi lên đại học ở Nhật.)
- [Ôn] 考える（かんがえる） — suy nghĩ / cân nhắc; công thức: [Điều gì] を 考えます; ます: 考えます; て: 考えて; trợ từ: [Vấn đề / phương án] を 考える; 3 trường hợp: Suy nghĩ kỹ trước khi quyết: よく考える (高《たか》い 買《か》い物《もの》なので 少《すこ》し 考《かんが》えてみます。 — Vì là món đắt tiền nên tôi sẽ suy nghĩ thêm chút.) | Nghĩ cách giải quyết: 解決方法を考える (ミスを 減《へ》らす ための方《ほう》法《ほう》を 一緒《いっしょ》に 考《かんが》えましょう。 — Hãy cùng nghĩ cách giảm thiểu sai sót nhé.) | Suy nghĩ về tương lai: 将来のことを考える (卒業後《そつぎょうご》の 進路《しんろ》を 真面目《まじめ》に 考《かんが》えています。 — Tôi đang nghiêm túc suy nghĩ về hướng đi sau tốt nghiệp.)
- [Ôn] 決める（きめる） — quyết định; công thức: [Cái gì] を 決めます; ます: 決めます; て: 決めて; trợ từ: [Việc gì] を 決める; 3 trường hợp: Chọn món / chọn đồ mua: どれにするか決める (「ご注文《ちゅうもん》は お決《き》まりですか。」—「はい、これに 決《き》めました。」 — Quý khách chọn món chưa? — Rồi, tôi chọn món này.) | Chốt kế hoạch tương lai: 目標を決める (今年《ことし》中《じゅう》に N4に 合格《ごうかく》すると 決《き》めました。 — Tôi quyết tâm sẽ thi đỗ N4 trong năm nay.) | Thống nhất nội quy / lịch: ルールを決める (みんなと 掃除《そうじ》の 当番《とうばん》を 決《き》めました。 — Tôi đã cùng mọi người phân công lịch trực nhật dọn dẹp.)
- [Ôn] 選ぶ（えらぶ） — chọn / lựa chọn; công thức: [Cái gì] を 選びます; ます: 選びます; て: 選んで; trợ từ: [Cái gì] を [Từ đâu] から 選ぶ; 3 trường hợp: Chọn món ăn / đồ: メニューから選ぶ (今日《きょう》の 昼《ひる》ご飯《はん》は 棚《たな》から 選《えら》びます。 — Bữa trưa hôm nay tôi chọn trên kệ.) | Chọn cỡ / màu: 色とサイズを選ぶ (試着《しちゃく》してから 一番《いちばん》 いい 色《いろ》を 選《えら》びました。 — Thử xong tôi đã chọn màu ưng nhất.) | Chọn nghề / lộ trình: 将来を選ぶ (自分《じぶん》の 目標《もくひょう》に 合《あ》う 道《みち》を 選《えら》びます。 — Tôi chọn con đường phù hợp với mục tiêu.)
- [Ôn] 比べる（くらべる） — so sánh; công thức: [A] と [B] を 比べます; ます: 比べます; て: 比べて; trợ từ: [A] と [B] を 比べる; 3 trường hợp: So sánh giá và chất lượng: 品質を比べる (ネットの 値段《ねだん》と デパートの 値段《ねだん》を 比《くら》べました。 — Tôi đã so sánh giá trên mạng với giá ở trung tâm thương mại.) | So sánh hai đối tượng (〜に比べて): 去年と比べる (去年《きょねん》に 比《くら》べて、日本語《にほんご》が 上手《じょうず》に なりましたね。 — So với năm ngoái tiếng Nhật của bạn giỏi lên nhiều rồi nhỉ.) | So sánh điểm giống và khác: 違いを比べる (Aと Bの 便利《べんり》な ところを 比《くら》べてみましょう。 — Chúng ta thử so sánh điểm tiện lợi của A và B nhé.)
- [Ôn] 説明する（せつめいする） — giải thích / thuyết minh; công thức: [Cái gì] を 説明します; ます: 説明します; て: 説明して; trợ từ: [Ai] に [Nội dung] を 説明する; 3 trường hợp: Mô tả triệu chứng / lý do: 理由を説明する (遅刻《ちこく》した 理由《りゆう》を 店長《てんちょう》に しっかり 説明《せつめい》しました。 — Tôi đã giải thích rõ lý do đến muộn với cửa hàng trưởng.) | Nghe hướng dẫn công việc: やり方を説明する (先輩《せんぱい》が レジの 使《つか》い方《かた》を わかりやすく 説明《せつめい》します。 — Anh chị đi trước giải thích dễ hiểu cách dùng máy thu ngân.) | Yêu cầu giải thích kỹ hơn: 説明してください (すみません、この 手続《てつづ》きについて 説明《せつめい》してください。 — Xin lỗi, hãy giải thích giúp tôi về thủ tục này.)
- [Ôn] 提案する（ていあんする） — đề xuất / gợi ý; công thức: [Ý kiến] を 提案します; ます: 提案します; て: 提案して; trợ từ: [Phương án] を 提案する; 3 trường hợp: Đề xuất kế hoạch mới: 新しい案を提案する (文化祭《ぶんかさい》で ベトナム料理《りょうり》の 店《みせ》を 出《だ》そうと 提案《ていあん》しました。 — Tôi đề xuất mở gian hàng món Việt ở lễ hội văn hóa.) | Gợi ý cải thiện công việc: やり方を提案する (店長《てんちょう》に 在庫《ざいこ》 チェックの ルールを 提案《ていあん》しました。 — Tôi đã đề xuất quy trình kiểm kho với cửa hàng trưởng.) | Đề nghị thời gian gặp: 日程を提案する (土曜日《どようび》の 午後《ごご》に 集《あつ》まる ことを 提案《ていあん》します。 — Tôi đề xuất cả nhóm gặp mặt vào chiều thứ Bảy.)
- [Ôn] 賛成する（さんせいする） — tán thành / đồng ý; công thức: [Ý kiến] に 賛成します; ます: 賛成します; て: 賛成して; trợ từ: [Ý kiến / kế hoạch] に 賛成する; 3 trường hợp: Bày tỏ sự đồng tình: 意見に賛成する (私《わたし》も 田中《たなか》さんの 提案《ていあん》に 賛成《さんせい》です。 — Tôi cũng đồng ý với đề xuất của anh Tanaka.) | Hỏi xem có ai đồng ý không: 賛成ですか (この ルールに 賛成《さんせい》の 人《ひと》は 手《て》を 挙《あ》げてください。 — Ai đồng ý với quy định này xin giơ tay.) | Nhận được sự ủng hộ của gia đình: 家族が賛成してくれる (日本《にほん》へ 留学《りゅうがく》する ことを 両親《りょうしん》も 賛成《さんせい》してくれました。 — Bố mẹ tôi cũng ủng hộ việc tôi sang Nhật du học.)
- [Ôn] 反対する（はんたいする） — phản đối / không đồng ý; công thức: [Ý kiến] に 反対します; ます: 反対します; て: 反対して; trợ từ: [Ý kiến / kế hoạch] に 反対する; 3 trường hợp: Nêu lý do không đồng tình: 計画に反対する (深夜《しんや》の アルバイトには 家族《かぞく》が 反対《はんたい》しています。 — Gia đình phản đối việc tôi đi làm thêm ca đêm.) | Tôn trọng ý kiến trái chiều: 反対の意見も聞く (賛成《さんせい》の 人《ひと》と 反対《はんたい》の 人《ひと》の 両方《りょうほう》の 理由《りゆう》を 聞《き》きます。 — Lắng nghe lý do của cả hai phía đồng ý và phản đối.) | Không ai phản đối: 反対はありません (特《とく》に 反対《はんたい》が なければ この 予定《よてい》で 進《すす》めます。 — Nếu không có ai phản đối thì chúng ta tiến hành theo lịch này.)
- [Ôn] 準備する（じゅんびする） — chuẩn bị; công thức: [Cái gì] を 準備します; ます: 準備します; て: 準備して; trợ từ: [Đồ / tài liệu] を 準備する; 3 trường hợp: Chuẩn bị hồ sơ thủ tục: 書類を準備する (銀行《ぎんこう》へ 行《い》く 前《まえ》に 印鑑《いんかん》と パスポートを 準備《じゅんび》しておきます。 — Trước khi ra ngân hàng chuẩn bị sẵn con dấu và hộ chiếu.) | Chuẩn bị cho kỳ thi / phỏng vấn: 面接の準備をする (アルバイトの 面接《めんせつ》の ため 履歴書《りれきしょ》を 準備《じゅんび》しました。 — Tôi đã chuẩn bị sơ yếu lý lịch cho buổi phỏng vấn.) | Chuẩn bị đồ phòng thiên tai: 防災袋を準備する (地震《じしん》に 備《そな》えて 非常用《ひじょうよう》の 水《みず》を 準備《じゅんび》します。 — Chuẩn bị sẵn nước uống dự phòng khi có động đất.)
- [Ôn] 確認する（かくにんする） — xác nhận / kiểm tra lại; công thức: [Điều gì] を 確認します; ます: 確認します; て: 確認して; trợ từ: [Thông tin / giấy tờ] を 確認する; 3 trường hợp: Xác minh danh tính / số dư: 本人確認をする (通帳《つうちょう》を 記帳《きちょう》して 残高《ざんだか》を 確認《かくにん》しました。 — Tôi cập nhật sổ ngân hàng và kiểm tra số dư.) | Kiểm tra lại giấy tờ / đơn: 間違いがないか確認する (振込《ふりこみ》ボタンを 押《お》す 前《まえ》に 振込先《ふりこみさき》を 確認《かくにん》してください。 — Trước khi bấm chuyển khoản hãy kiểm tra lại tài khoản nhận.) | Xác nhận lịch làm / lịch hẹn: 予定を確認する (来週《らいしゅう》の シフトを 店長《てんちょう》に 確認《かくにん》したいです。 — Tôi muốn xác nhận lại ca làm tuần sau với quản lý.)
- [Ôn] 連絡する（れんらくする） — liên lạc / báo tin; công thức: [Ai] に 連絡します; ます: 連絡します; て: 連絡して; trợ từ: [Ai] に 連絡する; 3 trường hợp: Báo nghỉ / báo trễ làm: 遅れると連絡する (電車《でんしゃ》が 遅《おく》れているので 店《みせ》に 電話《でんわ》で 連絡《れんらく》しました。 — Tàu bị trễ nên tôi đã gọi điện báo cho cửa hàng.) | Liên hệ khi có sự cố: 管理会社に連絡する (カードを なくしたら すぐ 銀行《ぎんこう》へ 連絡《れんらく》してください。 — Nếu mất thẻ hãy liên lạc ngay với ngân hàng.) | Báo lịch hẹn cho bạn: 友達に連絡する (集合《しゅうごう》 時間《じかん》が 決《き》まったら グループに 連絡《れんらく》します。 — Chốt giờ tập trung xong tôi sẽ báo vào nhóm.)
- [Ôn] 相談する（そうだんする） — trao đổi / hỏi ý kiến; công thức: [Ai] に 相談します; ます: 相談します; て: 相談して; trợ từ: [Ai] に / と [Việc] を 相談する; 3 trường hợp: Hỏi tư vấn thủ tục / ngân hàng: 窓口で相談する (送金《そうきん》の 方法《ほうほう》が 分《わ》からないので 銀行《ぎんこう》で 相談《そうだん》します。 — Không rõ cách chuyển tiền nên tôi hỏi tư vấn ở ngân hàng.) | Bàn bạc đổi ca / lịch trình: 店長に相談する (テスト期間中《きかんちゅう》の シフトについて 店長《てんちょう》に 相談《そうだん》したいです。 — Em muốn trao đổi với quản lý về ca làm trong kỳ thi.) | Xin lời khuyên tương lai: 将来について相談する (進学《しんがく》するかどうか 家族《かぞく》と よく 相談《そうだん》します。 — Tôi bàn bạc kỹ với gia đình xem có học lên không.)
- [Ôn] 変更する（へんこうする） — thay đổi / điều chỉnh; công thức: [Cái gì] を 変更します; ます: 変更します; て: 変更して; trợ từ: [Cái cũ] を [Cái mới] に 変更する; 3 trường hợp: Đổi thông tin cá nhân: 住所を変更する (郵便局《ゆうびんきょく》と 市役所《しやくしょ》で 住所《じゅうしょ》を 変更《へんこう》しました。 — Tôi đã đổi địa chỉ ở bưu điện và tòa thị chính.) | Đổi ca làm / lịch hẹn: シフトを変更する (試験《しけん》と 重《かさ》なったので アルバイトの 日《ひ》を 変更《へんこう》したいです。 — Trùng ngày thi nên tôi muốn đổi ngày làm thêm.) | Thay đổi kế hoạch / mã PIN: 計画を変更する (天気《てんき》が 悪《わる》いので 旅行《りょこう》の 計画《けいかく》を 変更《へんこう》しました。 — Thời tiết xấu nên tôi đã thay đổi kế hoạch du lịch.)
- [Ôn] 延期する（えんきする） — hoãn lại / dời lịch; công thức: [Việc] を 延期します; ます: 延期します; て: 延期して; trợ từ: [Lịch / sự kiện] を [Ngày] に 延期する; 3 trường hợp: Dời ngày hẹn / lịch thi: 試験を延期する (台風《たいふう》で 交通《こうつう》が 止《と》まり 授業《じゅぎょう》が 延期《えんき》に なりました。 — Vì bão làm ngưng giao thông nên tiết học bị hoãn.) | Xin gia hạn hạn nộp: 締め切りを延期する (すみません、提出《ていしゅつ》を 明日《あした》まで 延期《えんき》できますか。 — Xin lỗi, có thể lùi hạn nộp sang ngày mai được không ạ?) | Dời kế hoạch chuyến đi: 出発を延期する (体調《たいちょう》が よくないので 旅行《りょこう》を 来月《らいげつ》に 延期《えんき》しました。 — Sức khỏe chưa tốt nên tôi hoãn chuyến đi sang tháng sau.)
- [Ôn] 取消す（とりけす） — hủy bỏ; công thức: [Cái gì] を 取消します; ます: 取消します; て: 取消して; trợ từ: [Đặt chỗ / đơn / lệnh] を 取消す; 3 trường hợp: Hủy vé / đặt phòng: 予約を取り消す (台風《たいふう》が 来《く》るので 飛行機《ひこうき》の 予約《よやく》を 取消《とりけ》しました。 — Vì bão tới nên tôi đã hủy vé máy bay.) | Rút lại đơn đăng ký: 申請を取り消す (入力《にゅうりょく》を 間違《まちが》えたので 一度《いちど》 申込《もうしこみ》を 取消《とりけ》します。 — Vì nhập nhầm thông tin nên tôi hủy đơn đăng ký làm lại.) | Hủy buổi họp / lịch hẹn: 会議を取り消す (みんな 忙《いそが》しいので 今週《こんしゅう》の 会議《かいぎ》は 取消《とりけ》しました。 — Mọi người đều bận nên đã hủy cuộc họp tuần này.)
- [Ôn] 申請する（しんせいする） — nộp đơn xin / đăng ký; công thức: [Cái gì] を 申請します; ます: 申請します; て: 申請して; trợ từ: [Giấy tờ / chế độ] を [Nơi] に 申請する; 3 trường hợp: Nộp đơn xin cấp giấy: 証明書を申請する (学校《がっこう》の 事務室《じむしつ》で 在学《ざいがく》 証明書《しょうめいしょ》を 申請《しんせい》しました。 — Tôi đã xin giấy chứng nhận học sinh ở phòng hành chính.) | Xin gia hạn thẻ cư trú: 更新を申請する (期限《きげん》の 一か月《いっかげつ》 前《まえ》に ビザの 更新《こうしん》を 申請《しんせい》します。 — Nộp đơn gia hạn visa trước ngày hết hạn 1 tháng.) | Đăng ký sử dụng dịch vụ: 許可を申請する (学校《がっこう》の 駐輪場《ちゅうりんじょう》を 申請《しんせい》して 許可証《きょかしょう》を もらいました。 — Tôi đăng ký bãi xe đạp của trường và nhận thẻ phép.)
- [Ôn] 許可する（きょかする） — cho phép / cấp phép; công thức: [Điều gì] を 許可します; ます: 許可します; て: 許可して; trợ từ: [Việc gì] を 許可する; 3 trường hợp: Xin phép và được chấp thuận: 外泊を許可する (特別《とくべつ》な 理由《りゆう》が あれば 遅《おそ》い 帰宅《きたく》も 許可《きょか》されます。 — Nếu có lý do đặc biệt thì cũng được phép về muộn.) | Được phép chụp ảnh/quay phim: 撮影を許可する (許可《きょか》された 場所《ばしょ》だけで 煙草《たばこ》を 吸《す》ってください。 — Chỉ hút thuốc tại những khu vực được cho phép.) | Xin giấy phép sử dụng: 許可証をもらう (駐輪場《ちゅうりんじょう》の 使用《しよう》が 許可《きょか》されました。 — Đã được cấp phép sử dụng bãi để xe đạp.)
- [Ôn] 禁止する（きんしする） — cấm / nghiêm cấm; công thức: [Điều gì] を 禁止する / 禁止されています; ます: 禁止します; て: 禁止して; trợ từ: [Hành động] を 禁止する; 3 trường hợp: Nơi công cộng cấm việc gì: 撮影を禁止する (美術館《びじゅつかん》では フラッシュを 使《つか》った 写真撮影《しゃしんさつえい》が 禁止《きんし》されています。 — Ở bảo tàng cấm chụp ảnh dùng đèn flash.) | Cấm đỗ xe / vào khu vực: 駐車を禁止する (病院《びょういん》の 入口《いりぐち》の 前《まえ》は 駐車《ちゅうしゃ》 禁止《きんし》です。 — Trước cổng bệnh viện cấm đỗ xe.) | Nội quy trường học cấm gì: 授業中のスマホを禁止する (テスト中《ちゅう》に 携帯電話《けいたいでんわ》を 見《み》る ことは 禁止《きんし》です。 — Nghiêm cấm xem điện thoại trong giờ kiểm tra.)
- [Ôn] 注意する（ちゅういする） — chú ý / nhắc nhở; công thức: [Điều gì] に 注意します; ます: 注意します; て: 注意して; trợ từ: [Điều gì] に 注意する; 3 trường hợp: Cảnh báo an toàn: 車に注意する (交差点《こうさてん》を 渡《わた》る ときは 左右《さゆう》に 注意《ちゅうい》します。 — Khi qua ngã tư cần chú ý hai bên trái phải.) | Nhắc nhở nội quy: 規則違反を注意する (図書室《としょしつ》で 騒《さわ》いでいた 学生《がくせい》を 先生《せんせい》が 注意《ちゅうい》しました。 — Thầy giáo nhắc nhở học sinh làm ồn trong thư viện.) | Lưu ý khi làm việc: ミスに注意する (お釣《つ》りの 計算《けいさん》を 間違《まちが》えないように 注意《ちゅうい》します。 — Chú ý không tính nhầm tiền thừa cho khách.)

**Kanji mới (15)**

- [Mới] 議 — On: ギ; Kun: —; nghĩa: nghị / bàn bạc; từ ghép: 会議（かいぎ） — cuộc họp
- [Mới] 張 — On: チョウ; Kun: は・る; nghĩa: trương / căng; từ ghép: 出張（しゅっちょう） — công tác / 頑張る（がんばる） — cố gắng (Bài 15)
- [Mới] 集 — On: シュウ; Kun: あつ・まる; nghĩa: tập / gom; từ ghép: 集まる（あつまる） — tụ tập / 集合（しゅうごう） — tập trung (Bài 11)
- [Mới] 終 — On: シュウ; Kun: お(わる)・お(える); nghĩa: CHUNG; từ ghép: 終わる（おわる） — kết thúc (tự động từ) / 終える（おえる） — kết thúc (tha động từ) / 始終（しじゅう） — bắt đầu và kết thúc
- [Mới] 決 — On: ケツ; Kun: き・める; nghĩa: quyết; từ ghép: 決める（きめる） — quyết định
- [Mới] 慣 — On: カン; Kun: な・れる; nghĩa: quen thuộc; từ ghép: 習慣（しゅうかん） — thói quen / 慣れる（なれる） — làm quen
- [Mới] 努 — On: ド; Kun: つと・める; nghĩa: nỗ lực; từ ghép: 努力（どりょく） — nỗ lực / 努める（つとめる） — cố gắng
- [Mới] 敗 — On: ハイ; Kun: やぶ・れる; nghĩa: thất bại; từ ghép: 失敗（しっぱい） — thất bại / 敗戦（はいせん） — thua trận
- [Mới] 賛 — On: サン; Kun: —; nghĩa: tán / giúp; từ ghép: 賛成（さんせい） — tán thành
- [Mới] 反 — On: ハン; Kun: そ・る; nghĩa: phản / ngược; từ ghép: 反対（はんたい） — phản đối
- [Mới] 対 — On: タイ; Kun: —; nghĩa: đối; từ ghép: 反対（はんたい） — phản đối
- [Mới] 責 — On: セキ; Kun: せ・める; nghĩa: trách nhiệm; từ ghép: 責任（せきにん） — trách nhiệm / 責任者（せきにんしゃ） — người chịu trách nhiệm
- [Mới] 義 — On: ギ; Kun: —; nghĩa: nghĩa vụ; từ ghép: 義務（ぎむ） — nghĩa vụ / 講義（こうぎ） — bài giảng
- [Mới] 務 — On: ム; Kun: つと・める; nghĩa: nhiệm vụ; từ ghép: 義務（ぎむ） — nghĩa vụ / 事務室（じむしつ） — phòng hành chính
- [Mới] 権 — On: ケン; Kun: —; nghĩa: quyền hạn; từ ghép: 権利（けんり） — quyền lợi / 人権（じんけん） — nhân quyền

**Ngữ pháp (31 · 30 mới)**

#### 1
Tên: [Mới] 〜ちゃう
Công thức: V-てしまう → V-ちゃう / V-じゃう
Dùng để: Dùng trong văn nói thân mật để chỉ việc lỡ làm mất hoặc đã làm xong hết.
Ví dụ: あ、宿題《しゅくだい》を 忘《わす》れちゃった！ — Á, tớ quên mất bài tập rồi! / ケーキを 全部《ぜんぶ》 食《た》べちゃいました。 — Tôi lỡ ăn hết sạch bánh ngọt mất rồi.

#### 2
Tên: [Mới] 〜なきゃ
Công thức: V-なければなりません → V-なきゃ
Dùng để: Dùng trong giao tiếp hằng ngày rút gọn cho 'phải làm gì đó'.
Ví dụ: もう 八時《はちじ》だ。早《はや》く 学校《がっこう》へ 行《い》かなきゃ。 — 8 giờ rồi. Phải mau đi học thôi. / 今日《きょう》中に 返事《へんじ》を 送《おく》らなきゃ。 — Phải gửi trả lời trong hôm nay.

#### 3
Tên: [Mới] 〜とく
Công thức: V-ておく → V-とく
Dùng để: Dùng trong văn nói rút gọn của 〜ておく ('làm sẵn trước').
Ví dụ: テストの 前《まえ》に 単語《たんご》を 覚《おぼ》えとくね。 — Trước khi thi tớ học thuộc sẵn từ mới nhé. / 冷蔵庫《れいぞうこ》に 水《みず》を 冷《ひ》やしときました。 — Tôi đã ướp lạnh sẵn nước trong tủ lạnh rồi.

#### 4
Tên: [Mới] 〜てる
Công thức: V-ている → V-てる
Dùng để: Dùng trong hội thoại thân mật thay cho 〜ている ('đang / đang có trạng thái').
Ví dụ: 今《いま》、駅《えき》の 前《まえ》で 待《ま》ってるよ。 — Bây giờ tớ đang đợi trước nhà ga đây. / あ、エアコンが つけっぱなしに なってる。 — Á, máy lạnh vẫn đang bật kìa.

#### 5
Tên: [Mới] 〜じゃん
Công thức: Thể thường + じゃん
Dùng để: Dùng khi nói chuyện thân thiết để nhấn mạnh sự việc hiển nhiên ('đấy thôi / chả phải sao').
Ví dụ: これ、すごく 安《やす》いじゃん！ — Cái này rẻ quá trời đấy thôi! / ちゃんと 準備《じゅんび》できたじゃん。 — Cậu chuẩn bị xong xuôi hết rồi còn gì.

#### 6
Tên: [Mới] 〜かな
Công thức: Thể thường + かな
Dùng để: Dùng khi tự hỏi bản thân hoặc hỏi nhẹ nhàng người thân thiết ('không biết có ~ không nhỉ').
Ví dụ: 今日《きょう》の テスト、難《むずか》しいかな。 — Không biết bài kiểm tra hôm nay có khó không nhỉ. / 午後《ごご》から 雨《あめ》が 降《ふ》るかな。 — Không biết chiều nay trời có mưa không nhỉ.

#### 7
Tên: [Mới] 〜かも
Công thức: Thể thường (bỏ だ) + かも
Dùng để: Dùng rút gọn cho 〜かもしれません ('có lẽ / biết đâu').
Ví dụ: 電車《でんしゃ》が 遅《おく》れて 少《すこ》し 遅刻《ちこく》するかも。 — Tàu trễ nên có lẽ tớ sẽ đến muộn một chút. / 明日《あした》は もっと 寒《さむ》くなるかもね。 — Ngày mai có lẽ trời sẽ lạnh hơn đấy.

#### 8
Tên: [Mới] 〜って
Công thức: Câu/Danh từ + って
Dùng để: Dùng trong văn nói thay cho と ('nghe nói / tên là / bảo là').
Ví dụ: 田中《たなか》さん、明日《あした》 休《やす》むって。 — Nghe bảo anh Tanaka ngày mai nghỉ đấy. / 「キャンセル」って どういう 意味《いみ》ですか。 — Từ 'cancel' nghĩa là gì vậy ạ?

#### 9
Tên: [Mới] 〜みたいな
Công thức: N + みたいな + N / みたいだ
Dùng để: Dùng trong giao tiếp thay cho ような để ví von ('giống như là').
Ví dụ: あの 店員《てんいん》さんは 先生《せんせい》みたいに 優《やさ》しいです。 — Anh nhân viên kia hiền như thầy giáo vậy. / 春《はる》みたいに 暖《あたた》かい 日《ひ》ですね。 — Hôm nay ấm như mùa xuân nhỉ.

#### 10
Tên: [Mới] 〜っぽい
Công thức: N / V-ます(bỏ ます) / いA(bỏ い) + っぽい
Dùng để: Dùng để nhận xét có nét giống, mang hơi hướng hoặc dễ có xu hướng gì.
Ví dụ: この スープは 少《すこ》し 水《みず》っぽいですね。 — Món súp này hơi nhạt giống nước lã nhỉ. / 最近《さいきん》、よく 忘《わす》れっぽくなりました。 — Gần đây tôi hay trở nên đãng trí.

#### 11
Tên: [Mới] 〜がち
Công thức: N / V-ます (bỏ ます) + がち
Dùng để: Dùng để diễn tả khuynh hướng xấu hay lặp đi lặp lại ('hay bị ~').
Ví dụ: 冬《ふゆ》は 風邪《かぜ》を ひきがちですから 気《き》をつけましょう。 — Mùa đông hay dễ bị cảm nên hãy cẩn thận nhé. / 忙《いそが》しいと 朝《あさ》ご飯《はん》を 抜《ぬ》きがちです。 — Hễ bận là tôi hay bỏ bữa sáng.

#### 12
Tên: [Mới] 〜気味
Công thức: N / V-ます (bỏ ます) + 気味《ぎみ》
Dùng để: Dùng để diễn tả cảm giác hơi có triệu chứng nhẹ nào đó ('hơi có vẻ ~').
Ví dụ: 昨日《きのう》から 少《すこ》し 風邪《かぜ》気味《ぎみ》です。 — Từ hôm qua tôi hơi có triệu chứng cảm nhẹ. / 最近《さいきん》、電車《でんしゃ》が 遅《おく》れ気味《ぎみ》ですね。 — Gần đây tàu hơi hay có xu hướng trễ nhỉ.

#### 13
Tên: [Mới] 〜向け
Công thức: N + 向け《むけ》
Dùng để: Dùng để chỉ đối tượng mà sản phẩm hay tài liệu được thiết kế nhắm tới ('dành cho').
Ví dụ: これは 留学生《りゅうがくせい》向《む》けの 案内《あんない》パンフレットです。 — Đây là tờ rơi hướng dẫn dành cho du học sinh. / 一人暮《ひとりぐ》らし向《む》けの 便利《べんり》な 冷蔵庫《れいぞうこ》を 買《か》いました。 — Tôi đã mua chiếc tủ lạnh tiện cho người sống một mình.

#### 14
Tên: [Mới] 〜用
Công thức: N + 用《よう》
Dùng để: Dùng để chỉ mục đích sử dụng chuyên biệt của đồ vật ('dùng cho ~').
Ví dụ: これは 仕事《しごと》用《よう》の カバンです。 — Đây là chiếc cặp dùng để đi làm. / 海外《かいがい》旅行《りょこう》用《よう》の 保険《ほけん》に 入《はい》りました。 — Tôi đã mua bảo hiểm dùng cho du lịch nước ngoài.

#### 15
Tên: [Mới] 〜中
Công thức: N + 中《ちゅう》 / じゅう
Dùng để: Dùng để chỉ đang trong quá trình diễn ra việc gì (~ちゅう) hoặc khắp/suốt (~じゅう).
Ví dụ: ただいま セール中《ちゅう》ですから 安《やす》いですよ。 — Hiện đang trong đợt giảm giá nên rẻ lắm đấy. / 一日中《いちにちじゅう》 家《いえ》で 試験《しけん》の 準備《じゅんび》を しました。 — Tôi đã ôn thi ở nhà suốt cả ngày.

#### 16
Tên: [Mới] 〜内
Công thức: N / Khoảng thời gian + 内《ない》
Dùng để: Dùng để chỉ phạm vi bên trong không gian hoặc thời hạn cho phép.
Ví dụ: 二日《ふつか》以内《いない》に 連絡《れんらく》します。 — Tôi sẽ liên lạc lại trong vòng 2 ngày. / 病院《びょういん》の 構内《こうない》は 全面《ぜんめん》 禁煙《きんえん》です。 — Trong khuôn viên bệnh viện cấm hút thuốc toàn bộ.

#### 17
Tên: [Mới] 〜外
Công thức: N + 外《がい》
Dùng để: Dùng để chỉ phạm vi bên ngoài không gian hoặc ngoại lệ.
Ví dụ: 営業時間《えいぎょうじかん》外《がい》は 窓口《まどぐち》が 閉《し》まっています。 — Ngoài giờ làm việc thì quầy giao dịch đóng cửa. / 予定《よてい》外《がい》の 出費《しゅっぴ》が 増《ふ》えました。 — Chi tiêu ngoài dự kiến tăng lên.

#### 18
Tên: [Mới] 〜前
Công thức: V-る / N の + 前《まえ》に
Dùng để: Dùng để chỉ thứ tự thời gian hoặc vị trí phía trước.
Ví dụ: 手続き《てつづき》の 前《まえ》に 必要《ひつよう》 書類《しょるい》を 確認《かくにん》します。 — Trước khi làm thủ tục tôi kiểm tra giấy tờ cần thiết. / 出《で》かける 前《まえ》に 鍵《かぎ》を 確認《かくにん》してください。 — Trước khi ra ngoài hãy kiểm tra chìa khóa.

#### 19
Tên: [Mới] 〜後
Công thức: V-た / N の + 後《あと》で / N + 後《ご》
Dùng để: Dùng để chỉ thời điểm sau khi sự việc kết thúc.
Ví dụ: 試験《しけん》の 後《あと》で みんなと 食事《しょくじ》します。 — Sau kỳ thi mọi người cùng đi ăn. / 一週間《いっしゅうかん》後《ご》に 新《あたら》しい カードが 届《とど》きます。 — Sau một tuần thẻ mới sẽ được gửi tới.

#### 20
Tên: [Mới] 〜間
Công thức: V-ている / N の + 間《あいだ》
Dùng để: Dùng để chỉ suốt khoảng thời gian liên tục một việc gì diễn ra.
Ví dụ: 夏休《なつやす》みの 間《あいだ》、コンビニで アルバイトを します。 — Trong suốt kỳ nghỉ hè tôi làm thêm ở konbini. / 留守《るす》の 間《あいだ》、大家《おおや》さんに 鍵《かぎ》を 預《あず》けました。 — Trong suốt lúc vắng nhà tôi đã gửi chìa khóa cho chủ nhà.

#### 21
Tên: [Mới] 〜うちに
Công thức: V-る / V-ない / いA / なA-な / N-の + うちに
Dùng để: Dùng để nhắc tranh thủ làm việc gì trước khi trạng thái hiện tại thay đổi.
Ví dụ: 温《あたた》かい うちに お弁当《べんとう》を 食《た》べましょう。 — Tranh thủ lúc cơm hộp còn nóng hãy ăn đi nhé. / 忘《わす》れない うちに メモを 取《と》っておきます。 — Tranh thủ lúc chưa quên tôi ghi chú lại sẵn.

#### 22
Tên: [Mới] 〜間に
Công thức: V-ている / N の + 間《あいだ》に
Dùng để: Dùng để chỉ một sự việc xảy ra vào một thời điểm bên trong khoảng thời gian khác.
Ví dụ: 寝《ね》て いる 間《あいだ》に 荷物《にもつ》が 届《とど》きました。 — Trong lúc tôi đang ngủ thì bưu kiện được giao tới. / 日本《にほん》に いる 間《あいだ》に いろいろな 所《ところ》へ 旅行《りょこう》したいです。 — Trong thời gian ở Nhật tôi muốn đi du lịch nhiều nơi.

#### 23
Tên: [Mới] 〜ところ
Công thức: V-る / V-ている / V-た + ところ
Dùng để: Dùng để nhấn mạnh đúng thời điểm sắp sửa, đang giữa chừng hoặc vừa mới xong.
Ví dụ: 今《いま》から 昼《ひる》ご飯《はん》を 食《た》べる ところです。 — Tôi chuẩn bị ăn cơm trưa ngay bây giờ đây. / さっき 駅《えき》に 着《つ》いた ところです。 — Tôi vừa mới đặt chân tới nhà ga lúc nãy.

#### 24
Tên: [Mới] 〜ばかり
Công thức: V-た + ばかり / N + ばかり
Dùng để: Dùng để nói hành động vừa mới diễn ra hoặc chỉ toàn làm một việc gì.
Ví dụ: 先月《せんげつ》 日本《にほん》へ 来《き》た ばかりです。 — Tôi chỉ mới sang Nhật hồi tháng trước thôi. / 毎日《まいにち》 ラーメンばかり 食《た》べています。 — Ngày nào tôi cũng toàn ăn mì ramen.

#### 25
Tên: [Mới] 〜だけ
Công thức: N / V-る + だけ
Dùng để: Dùng để giới hạn phạm vi ở đúng một đối tượng hoặc mức độ ('chỉ').
Ví dụ: 現金《げんきん》が 五百円《ごひゃくえん》だけ 残《のこ》っています。 — Tiền mặt chỉ còn lại 500 yên thôi. / 名前《なまえ》を 書《か》く だけで 申請《しんせい》できます。 — Chỉ cần viết tên thôi là có thể nộp đơn.

#### 26
Tên: [Mới] 〜しか
Công thức: N / Số lượng + しか + Phủ định
Dùng để: Dùng để nhấn mạnh số lượng quá ít ỏi ('chỉ có ~ thôi', luôn đi với phủ định).
Ví dụ: 財布《さいふ》に 千円《せんえん》しか ありません。 — Trong ví chỉ còn vỏn vẹn 1000 yên thôi. / まだ ひらがなしか 読《よ》めません。 — Tôi mới chỉ đọc được chữ Hiragana thôi.

#### 27
Tên: [Mới] 〜ほど
Công thức: N / V-る + ほど
Dùng để: Dùng để diễn tả mức độ cao tương đương ('đến mức ~') hoặc so sánh kém hơn.
Ví dụ: 歩《ある》けない ほど 足《あし》が 痛《いた》いです。 — Chân đau đến mức không đi bộ nổi. / 今年《ことし》は 去年《きょねん》ほど 寒《さむ》くないです。 — Năm nay không lạnh bằng năm ngoái.

#### 28
Tên: [Mới] 〜くらい
Công thức: Số lượng / Mức độ + くらい・ぐらい
Dùng để: Dùng để ước lượng khoảng chừng hoặc mức độ tối thiểu của sự việc.
Ví dụ: 毎日《まいにち》 一時間《いちじかん》くらい 日本語《にほんご》を 復習《ふくしゅう》します。 — Mỗi ngày tôi ôn tiếng Nhật khoảng 1 tiếng. / 自分《じぶん》の 名前《なまえ》くらい 漢字《かんじ》で 書《か》けます。 — Ít nhất cỡ tên của mình thì tôi viết được bằng Kanji.

#### 29
Tên: [Ôn] 〜ぐらい
Công thức: Số lượng / Khoảng thời gian + ぐらい
Dùng để: Dùng tương tự くらい để ước chừng thời gian, giá cả hay số lượng.
Ví dụ: 家《いえ》から 駅《えき》まで 二十分《にじゅっぷん》ぐらい かかります。 — Từ nhà đến ga mất khoảng 20 phút. / 全部《ぜんぶ》で 三千円《さんぜんえん》ぐらいでした。 — Tổng cộng hết khoảng 3000 yên.

#### 30
Tên: [Mới] 〜など
Công thức: N₁ や N₂ など
Dùng để: Dùng để kết thúc một chuỗi liệt kê mang tính ví dụ ('v.v. / chẳng hạn như').
Ví dụ: かばんに 保険証《ほけんしょう》や 印鑑《いんかん》などを 入《い》れます。 — Cho thẻ bảo hiểm, con dấu v.v. vào trong cặp. / 料理《りょうり》や 掃除《そうじ》など 覚《おぼ》えることが 多《おお》いです。 — Nào là nấu ăn, dọn dẹp... có nhiều thứ phải nhớ.

#### 31
Tên: [Mới] 〜なんか
Công thức: N + なんか
Dùng để: Dùng trong hội thoại thân mật tương tự など hoặc tỏ ý coi nhẹ/ví dụ.
Ví dụ: テストの 後《あと》で 映画《えいが》なんか 見《み》に行《い》かない？ — Thi xong đi xem phim hay gì đó không? / 急《いそ》いでいる ときは おにぎりなんかが 便利《べんり》です。 — Lúc vội thì mấy món như cơm nắm rất tiện.

**Đọc hiểu (3)**

#### Bài đọc 1: Tổng hợp đời sống hằng ngày: Trường học · Konbini · Đi lại · Nhà ở · Ăn uống
1. 私《わたし》は 日本語学校《にほんごがっこう》の 留学生《りゅうがくせい》です。駅《えき》の 近《ちか》くの アパートに 住《す》んでいて、家賃《やちん》は 管理費《かんりひ》 込《こ》みで 五万五千円《ごまんごせんえん》です。朝《あさ》 起《お》きたら、部屋《へや》を 掃除《そうじ》したり ゴミを 分別《ぶんべつ》したり してから 出《で》かけます。
2. 学校《がっこう》までは 電車《でんしゃ》で 二十分《にじゅっぷん》ぐらい かかりますが、途中《とちゅう》で 一回《いっかい》 乗《の》り換《か》えなきゃ いけません。遅刻《ちこく》しない ように、いつも 十分《じゅっぷん》 早《はや》く 家《いえ》を 出《で》ます。授業《じゅぎょう》の 前《まえ》に コンビニに 寄《よ》って、おにぎりと 温かい《あたたかい》 お茶《ちゃ》を 買《か》っておきます。レジで「袋《ふくろ》は 要《い》りません、カードで 払《はら》います」と 言《い》う のにも 慣《な》れました。
3. 昼《ひる》休《やす》みは 友達《ともだち》と 学校《がっこう》の 食堂《しょくどう》で 食事《しょくじ》を します。昨日《きのう》は 辛《から》すぎない カレーを 注文《ちゅうもん》しました。放課後《ほうかご》は 図書館《としょかん》で その 日《ひ》の 文法《ぶんぽう》を 復習《ふくしゅう》しといてから 帰《かえ》ります。忙《いそが》しい 毎日《まいにち》ですが、もう 日本《にほん》の 生活《せいかつ》に すっかり 慣《な》れちゃいました。

Câu hỏi (4):
1. リンさんの 家賃《やちん》は 管理費《かんりひ》 込《こ》みで いくらですか。 | Đáp án: 五万五千円《ごまんごせんえん》 | Giải thích: Đoạn 1: 家賃は管理費込みで五万五千円です.
2. リンさんは 遅刻《ちこく》しない ように 何《なに》を していますか。 | Đáp án: いつも 十分《じゅっぷん》 早《はや》く 家《いえ》を 出《で》る | Giải thích: Đoạn 2: いつも十分早く家を出ます.
3. コンビニの レジで リンさんは どうやって 払《はら》いますか。 | Đáp án: カードで 払《はら》って 袋《ふくろ》は もらわない | Giải thích: Đoạn 2: 袋は要りません、カードで払います.
4. 「復習《ふくしゅう》しといてから」の 「〜とく」は どんな 意味《いみ》ですか。 | Đáp án: 前《まえ》もって 復習《ふくしゅう》して おく | Giải thích: 〜とく là dạng rút gọn của 〜ておく (làm sẵn trước).

#### Bài đọc 2: Tổng hợp dịch vụ & công việc: Mua sắm · Bệnh viện · Thủ tục · Làm thêm · Ngân hàng
1. 先月《せんげつ》、アルバイト先《さき》の 店長《てんちょう》に 「銀行《ぎんこう》 口座《こうざ》を 作《つく》って ください」と 言《い》われました。さっそく 在留《ざいりゅう》カードと 印鑑《いんかん》を 持《も》って 銀行《ぎんこう》へ 行《い》き、申込書《もうしこみしょ》に 記入《きにゅう》して 通帳《つうちょう》を もらいました。ついでに 市役所《しやくしょ》へ 寄《よ》って 住所《じゅうしょ》の 確認《かくにん》も 済《す》ませました。
2. 初《はじ》めての 給料日《きゅうりょうび》に 振込《ふりこみ》を 確認《かくにん》して、デパートへ 冬《ふゆ》用《よう》の コートを 買《か》いに 行《い》きました。軽《かる》くて 丈夫《じょうぶ》な コートを 試着《しちゃく》してみたら ぴったりだった ので すぐ 決《き》めました。店員《てんいん》さんに 「一週間《いっしゅうかん》 以内《いない》なら レシートを 見《み》せて 交換《こうかん》できますよ」と 教《おし》えてもらいました。
3. ところが、先週《せんしゅう》の 寒《さむ》い 日《ひ》に 喉《のど》が 痛《いた》くなって 少《すこ》し 風邪《かぜ》気味《ぎみ》に なってしまいました。すぐ 病院《びょういん》を 予約《よやく》して 保険証《ほけんしょう》を 出《だ》し、お医者《いしゃ》さんに 症状《しょうじょう》を 説明《せつめい》しました。バイト先《さき》にも 「熱《ねつ》が 出《で》て 休《やす》みたいんです」と 早《はや》めに 連絡《れんらく》したので、安心《あんしん》して 休養《きゅうよう》できました。

Câu hỏi (4):
1. リンさんは 銀行《ぎんこう》へ 行《い》った ついでに どこへ 寄《よ》りましたか。 | Đáp án: 市役所《しやくしょ》 | Giải thích: Đoạn 1: ついでに市役所へ寄って住所の確認も済ませました.
2. コートを 買《か》った とき、交換《こうかん》できる 期限《きげん》は いつまでですか。 | Đáp án: 一週間《いっしゅうかん》 以内《いない》 | Giải thích: Đoạn 2: 一週間以内ならレシートを見せて交換できます.
3. 「風邪《かぜ》気味《ぎみ》」とは どんな 状態《じょうたい》ですか。 | Đáp án: 少《すこ》し 風邪《かぜ》の ような 症状《しょうじょう》が ある | Giải thích: 〜気味 diễn tả cảm giác hơi có triệu chứng nhẹ của điều gì.
4. アルバイトを 休《やす》む とき、リンさんは どう しましたか。 | Đáp án: 店長《てんちょう》に 早《はや》めに 連絡《れんらく》した | Giải thích: Đoạn 3: バイト先にも早めに連絡しました.

#### Bài đọc 3: Tổng hợp trải nghiệm & tương lai: Du lịch · Thời tiết · Quy định · Mô tả · Kế hoạch
1. この 前《まえ》、よく 晴《は》れた 週末《しゅうまつ》に クラスメイトの 山田《やまだ》さんと 京都《きょうと》へ 旅行《りょこう》に 行《い》きました。山田《やまだ》さんは 背《せ》が 高《たか》くて 真面目《まじめ》で、話《はな》し方《かた》が 先生《せんせい》みたいに 丁寧《ていねい》な 人《ひと》です。天気予報《てんきよほう》の とおり 暖《あたた》かくて、お寺《てら》の 桜《さくら》が ちょうど 見《み》ごろでした。
2. 美術館《びじゅつかん》の 中《なか》は 写真撮影《しゃしんさつえい》 禁止《きんし》でしたから、ルールを 守《まも》って カメラは カバンに しまっておきました。夕方《ゆうがた》になって 風《かぜ》が 強《つよ》くなり、雨《あめ》が 降《ふ》りそうに なったので 予定《よてい》を 少《すこ》し 変更《へんこう》して 早《はや》めに 旅館《りょかん》へ 戻《もど》りました。その かいあって 濡《ぬ》れずに 済《す》みました。
3. 来年《らいねん》の 三月《さんがつ》に 学校《がっこう》を 卒業《そつぎょう》したら、私《わたし》は 日本《にほん》の 会社《かいしゃ》で 働《はたら》いて いろいろ 経験《けいけん》を 積《つ》む つもりです。日本《にほん》に いる 間《あいだ》に もっと 会話《かいわ》を 練習《れんしゅう》しなきゃ と 思《おも》います。努力《どりょく》すれば、きっと 将来《しょうらい》の 夢《ゆめ》が かなう はずです。

Câu hỏi (4):
1. 山田《やまだ》さんは どんな 人《ひと》ですか。 | Đáp án: 背《せ》が 高《たか》くて 真面目《まじめ》で 丁寧《ていねい》 | Giải thích: Đoạn 1: 背が高くて真面目で、話し方が丁寧な人です.
2. 美術館《びじゅつかん》の 中《なか》で リンさんは どう しましたか。 | Đáp án: 規則《きそく》を 守《まも》って カメラを しまった | Giải thích: Đoạn 2: 写真撮影禁止ですから、ルールを守ってカメラはカバンにしまっておきました.
3. どうして 早《はや》めに 旅館《りょかん》へ 戻《もど》りましたか。 | Đáp án: 雨《あめ》が 降《ふ》りそうに なったから | Giải thích: Đoạn 2: 風が強くなり、雨が降りそうになったので予定を変更しました.
4. 卒業後《そつぎょうご》の リンさんの 計画《けいかく》は どれですか。 | Đáp án: 日本《にほん》の 会社《かいしゃ》で 働《はたら》いて 経験《けいけん》を 積《つ》む | Giải thích: Đoạn 3: 日本の会社で働いて経験を積むつもりです.

**Câu hỏi nhanh (15)**

1. [Bài 1 · Trường học] (Tổng ôn · Bài 1) 「質問《しつもん》が ある とき、先生《せんせい》 ＿＿ 聞《き》きます。」điền trợ từ nào? → Đáp án: に (Hỏi ai đó dùng trợ từ に: 先生に聞きます.)
2. [Bài 2 · Konbini] (Tổng ôn · Bài 2) Nhân viên konbini hỏi「袋《ふくろ》は ご利用《りよう》ですか」là hỏi gì? → Đáp án: Có dùng túi không? (袋はご利用ですか = Quý khách có dùng túi không ạ?)
3. [Bài 3 · Đi lại] (Tổng ôn · Bài 3) 「渋谷駅《しぶやえき》 ＿＿ 山手線《やまのてせん》 ＿＿ 乗《の》り換《か》えます。」điền cặp nào? → Đáp án: で / に (Chuyển tuyến ở ga dùng で, lên tuyến mới dùng に.)
4. [Bài 4 · Nhà ở] (Tổng ôn · Bài 4) Muốn nói phòng này rất dễ sống, chọn dạng đúng: → Đáp án: 住《す》みやすいです (V-ます (bỏ ます) + やすい = dễ làm gì.)
5. [Bài 5 · Ăn uống] (Tổng ôn · Bài 5) 「私《わたし》は 天《てん》ぷら 定食《ていしょく》 ＿＿＿。」khi chọn món tại quán: → Đáp án: に します ([Danh từ] にします dùng khi chọn món.)
6. [Bài 6 · Mua sắm] (Tổng ôn · Bài 6) 「この 靴《くつ》は 軽《かる》くて 歩《ある》き ＿＿＿ です。」(dễ đi) → Đáp án: やすい (歩きやすい = dễ đi lại.)
7. [Bài 7 · Bệnh viện] (Tổng ôn · Bài 7) Bị sốt không nên tắm bồn, câu nào khuyên đúng? → Đáp án: お風呂《ふろ》に 入《はい》らないほうがいいです (V-ないほうがいいです = khuyên không nên làm.)
8. [Bài 8 · Thủ tục & Bưu điện] (Tổng ôn · Bài 8) Phiếu báo phát hàng thất bại khi vắng nhà ở Nhật gọi là gì? → Đáp án: 不在票《ふざいひょう》 (不在票 (ふざいひょう) = phiếu báo vắng.)
9. [Bài 9 · Việc làm thêm] (Tổng ôn · Bài 9) 「遅刻《ちこく》しない ＿＿＿ 早《はや》く 家《いえ》を 出《で》ます。」điền từ nối nào? → Đáp án: ように (V-ない + ように = để tránh không xảy ra điều gì.)
10. [Bài 10 · Ngân hàng] (Tổng ôn · Bài 10) Động từ「振《ふ》り込《こ》む」tại cây ATM có nghĩa là gì? → Đáp án: Chuyển khoản (振り込む = chuyển khoản; 引き出す = rút tiền.)
11. [Bài 11 · Du lịch] (Tổng ôn · Bài 11) 「新幹線《しんかんせん》の チケットを 買《か》って ＿＿＿。」(mua sẵn trước chuyến đi) → Đáp án: おきます (V-ておきます = làm chuẩn bị sẵn từ trước.)
12. [Bài 12 · Thời tiết] (Tổng ôn · Bài 12) Nhìn mây đen nói trời sắp mưa dùng mẫu nào? → Đáp án: 雨《あめ》が 降《ふ》りそうです (V-ます + そうです = trông có vẻ sắp xảy ra.)
13. [Bài 13 · Quy định] (Tổng ôn · Bài 13) Biển báo「立入禁止《たちいりきんし》」có nghĩa là gì? → Đáp án: Không được bước vào (立入禁止 = Cấm vào khu vực.)
14. [Bài 14 · Mô tả nâng cao] (Tổng ôn · Bài 14) 「京都《きょうと》は 東京《とうきょう》 ＿＿ にぎやかじゃありません。」(không bằng) → Đáp án: ほど (A は B ほど 〜ない = A không ~ bằng B.)
15. [Bài 16 · Cầu nối N4+] (Tổng ôn · Bài 16) Trong văn nói thân mật,「忘《わす》れてしまいました」rút gọn thành gì? → Đáp án: 忘《わす》れちゃった (〜てしまう → 〜ちゃう (quá khứ: 〜ちゃった).)

## 4. Kiểm chứng kỹ thuật & trình duyệt

- Nguồn dữ liệu: `src/lessons/lesson01.ts` .. `src/lessons/lesson16.ts` qua `annotateLessonsWithNewFlags` tại `src/lessons/index.ts`.
- `npm run typecheck`: PASS
- `npm run build`: PASS
- Kiểm thử trình duyệt thật (Playwright / Chromium): kiểm tra đủ 16 bài, badge Mới/Ôn, khối lượng học mới từng bài, Kanji mới ≤ 20, dark mode nút tròn, gắn sao / lọc sao / lọc Chỉ mục Mới, Flashcard (Space lật, mũi tên chuyển, Chưa nhớ, đổi mặt, Bài 16 bộ toàn web gồm Kanji toàn web), nút loa.
- Chỉ sửa local, không commit, không push.
