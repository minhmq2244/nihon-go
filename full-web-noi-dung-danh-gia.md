# BÁO CÁO XUẤT NỘI DUNG & FORMAT TOÀN WEB (PHỤC VỤ ĐÁNH GIÁ)

> **Nguồn xuất:** Trích xuất trực tiếp bằng script từ mã nguồn TypeScript (`src/lessons/lesson01..16.ts`, `src/lessons/comparisons.ts`, `src/dialogue-film/lessons-data.ts`, `src/App.tsx`, `src/dialogue-film/DialogueFilmPlayer.tsx`, `public/assets/dialogue-audio/`) và kiểm thử trình duyệt Chrome thật. Không nhập tay số liệu; không sửa code nguồn ở bước xuất.

## 1. BẢNG TỔNG HỢP DỮ LIỆU 16 BÀI (TỪ SOURCE RUNTIME)

| Bài | Chủ đề | Từ lõi (Mới/Tổng) | Danh từ | Tính từ | Trạng từ | Câu nói | Tham khảo | Động từ (Mới/Tổng) | Kanji (Mới/Tổng) | Từ ghép KJ | Ngữ pháp (Mới/Tổng) | Ưu tiên 1/2/3 | Bảng SS | Đọc hiểu (bài/câu hỏi) | Quiz | Hội thoại (cảnh/câu/MP3) | Flashcard (Lõi/TK/KJ/Tổng) |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|
| 1 | Trường học | 219/219 | 107 | 48 | 7 | 57 | 132 | 55/55 | 50/50 | 166 | 65/65 | 23/18/24 | 9 | 3/12 | 15 | 4/40/40 | 274/132/166/572 |
| 2 | Konbini | 104/125 | 69 | 22 | 10 | 24 | 25 | 18/23 | 20/20 | 42 | 4/14 | 8/5/1 | 5 | 3/12 | 15 | 4/40/40 | 148/25/42/215 |
| 3 | Đi lại | 82/107 | 59 | 18 | 10 | 20 | 16 | 15/22 | 20/20 | 45 | 7/11 | 6/3/2 | 5 | 3/12 | 15 | 4/40/40 | 129/16/45/190 |
| 4 | Nhà ở | 73/113 | 65 | 19 | 10 | 19 | 23 | 18/26 | 20/20 | 36 | 11/12 | 7/3/2 | 3 | 3/12 | 15 | 4/40/40 | 139/23/36/198 |
| 5 | Ăn uống | 70/112 | 67 | 16 | 10 | 19 | 15 | 13/21 | 20/20 | 41 | 9/11 | 6/2/3 | 6 | 3/12 | 15 | 4/40/40 | 133/15/41/189 |
| 6 | Mua sắm | 61/103 | 56 | 19 | 10 | 18 | 27 | 9/21 | 20/20 | 40 | 8/11 | 6/3/2 | 5 | 3/12 | 15 | 4/40/40 | 124/27/40/191 |
| 7 | Bệnh viện | 79/105 | 58 | 17 | 10 | 20 | 20 | 16/21 | 20/20 | 38 | 9/12 | 8/3/1 | 5 | 3/12 | 15 | 4/40/40 | 126/20/38/184 |
| 8 | Thủ tục hành chính & Bưu điện | 67/102 | 60 | 14 | 10 | 18 | 22 | 9/21 | 20/20 | 44 | 6/9 | 6/2/1 | 5 | 3/12 | 15 | 4/40/40 | 123/22/44/189 |
| 9 | Việc làm thêm | 61/99 | 56 | 15 | 11 | 17 | 22 | 6/21 | 20/20 | 43 | 4/7 | 4/2/1 | 4 | 3/12 | 15 | 4/40/40 | 120/22/43/185 |
| 10 | Ngân hàng & Bưu điện nâng cao | 43/95 | 55 | 13 | 10 | 17 | 28 | 10/21 | 20/20 | 41 | 5/8 | 5/2/1 | 5 | 3/12 | 15 | 4/40/40 | 116/28/41/185 |
| 11 | Du lịch | 59/105 | 59 | 18 | 10 | 18 | 32 | 6/21 | 20/20 | 42 | 5/8 | 5/2/1 | 3 | 3/12 | 15 | 4/40/40 | 126/32/42/200 |
| 12 | Thời tiết & Bốn mùa | 59/102 | 61 | 16 | 10 | 15 | 21 | 10/21 | 20/20 | 35 | 5/8 | 5/2/1 | 3 | 3/12 | 15 | 4/40/40 | 123/21/35/179 |
| 13 | Quy định & Nội quy | 56/101 | 62 | 10 | 10 | 19 | 32 | 9/21 | 20/20 | 39 | 5/8 | 6/1/1 | 4 | 3/12 | 15 | 4/40/40 | 122/32/39/193 |
| 14 | Mô tả nâng cao | 51/117 | 71 | 22 | 10 | 14 | 38 | 9/21 | 20/20 | 35 | 3/8 | 4/2/2 | 4 | 3/12 | 15 | 4/40/40 | 138/38/35/211 |
| 15 | Ý kiến, Kế hoạch & Dự định | 54/105 | 65 | 14 | 10 | 16 | 29 | 9/21 | 20/20 | 40 | 6/9 | 6/2/1 | 3 | 3/12 | 15 | 4/40/40 | 126/29/40/195 |
| 16 | Tổng ôn N4 + Cầu nối N4+ | 38/112 | 71 | 16 | 12 | 13 | 45 | 1/21 | 15/15 | 26 | 30/31 | 14/10/7 | 7 | 3/12 | 15 | 4/40/40 | 133/45/26/204 |
| **Tổng 16 bài** | **N5→N4+** | **1176/1822** | **1041** | **297** | **160** | **324** | **527** | **213/378** | **345/345** | **753** | **182/232** | **119/62/51** | **76** | **48/192** | **240** | **64/640/640** | **2200/527/753/3480** |

> *Ghi chú công thức runtime từ `src/App.tsx` & `src/lessons/types.ts`:* `Từ lõi` = mục có `layer !== "reference"`; `Flashcard Tổng` = `Từ lõi + Động từ + Tham khảo + Từ ghép Kanji khử trùng theo kanjiChar:jp`; cột `Mới/Tổng` thể hiện số mục lần đầu xuất hiện (chưa lặp từ các bài trước — mục lặp gắn nhãn `Ôn`).

## 2. DANH SÁCH NGUYÊN VĂN BÀI 1, BÀI 2 VÀ BÀI 16

### Bài 1 — Trường học (学校《がっこう》)

- **Từ vựng lõi mới (chưa trùng bài trước):** 219 mục (trong tổng số 219 từ lõi, 132 từ tham khảo).
- **Ngữ pháp Ưu tiên 1:** 23 mẫu (trên tổng 65 mẫu của bài).
- **Bảng so sánh ngữ pháp dễ lẫn đã lập:** 9 bảng.

#### 2.1.1. Toàn bộ Từ vựng mở rộng mới — Bài 1 (219 mục)

| STT | Nhóm chủ đề | Tiếng Nhật | Cách đọc | Nghĩa Việt | Loại | Nhãn | Ví dụ |
|---:|---|---|---|---|---|---|---|
| 1 | Danh từ | 学校 | がっこう | trường học | Danh từ | Mới | 学校《がっこう》へ 行《い》きます。 — Tôi đi đến trường. |
| 2 | Danh từ | 先生 | せんせい | thầy / cô giáo | Danh từ | Mới | 田中《たなか》先生《せんせい》は 教室《きょうしつ》です。 — Cô Tanaka đang ở trong lớp học. |
| 3 | Danh từ | 学生 | がくせい | học sinh / sinh viên | Danh từ | Mới | 私《わたし》は 学生《がくせい》です。 — Em là học sinh. |
| 4 | Danh từ | 友達 | ともだち | bạn bè | Danh từ | Mới | 友達《ともだち》と 話《はな》します。 — Tôi nói chuyện với bạn. |
| 5 | Danh từ | 教室 | きょうしつ | phòng học / lớp học | Danh từ | Mới | 教室《きょうしつ》は 静《しず》かです。 — Lớp học yên tĩnh. |
| 6 | Danh từ | 机 | つくえ | bàn học | Danh từ | Mới | 机《つくえ》は 教室《きょうしつ》です。 — Bàn học ở trong lớp. |
| 7 | Danh từ | 椅子 | いす | ghế | Danh từ | Mới | 椅子《いす》は ここです。 — Ghế ở đây. |
| 8 | Danh từ | 黒板 | こくばん | bảng đen | Danh từ | Mới | 先生《せんせい》は 黒板《こくばん》に 書《か》きます。 — Cô giáo viết lên bảng. |
| 9 | Danh từ | 窓 | まど | cửa sổ | Danh từ | Mới | 窓《まど》を 見《み》てください。 — Hãy nhìn ra cửa sổ. |
| 10 | Danh từ | ドア | ドア | cửa ra vào | Danh từ | Mới | ドアは あそこです。 — Cửa ở đằng kia. |
| 11 | Danh từ | 授業 | じゅぎょう | giờ học / tiết học | Danh từ | Mới | 次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。 — Tiết học tiếp theo là vào ngày mai. |
| 12 | Danh từ | 宿題 | しゅくだい | bài tập về nhà | Danh từ | Mới | 今日《きょう》の 宿題《しゅくだい》は 簡単《かんたん》です。 — Bài tập về nhà hôm nay dễ. |
| 13 | Danh từ | 試験 | しけん | bài kiểm tra / kỳ thi | Danh từ | Mới | 試験《しけん》は 今週《こんしゅう》です。 — Bài kiểm tra là tuần này. |
| 14 | Danh từ | 質問 | しつもん | câu hỏi | Danh từ | Mới | 質問《しつもん》、どうぞ。 — Mời em hỏi. |
| 15 | Danh từ | 本 | ほん | sách | Danh từ | Mới | 本《ほん》を 読《よ》んでください。 — Hãy đọc sách. |
| 16 | Danh từ | ノート | ノート | vở ghi | Danh từ | Mới | ノートに 書《か》きます。 — Tôi viết vào vở. |
| 17 | Danh từ | ペン | ペン | bút | Danh từ | Mới | ペンで 書《か》きます。 — Tôi viết bằng bút. |
| 18 | Danh từ | 鉛筆 | えんぴつ | bút chì | Danh từ | Mới | これは 鉛筆《えんぴつ》です。 — Đây là bút chì. |
| 19 | Danh từ | 辞書 | じしょ | từ điển | Danh từ | Mới | 辞書《じしょ》を 見《み》ます。 — Tôi tra từ điển. |
| 20 | Danh từ | 教科書 | きょうかしょ | sách giáo khoa | Danh từ | Mới | 教科書《きょうかしょ》を 読《よ》みます。 — Tôi đọc sách giáo khoa. |
| 21 | Danh từ | 今日 | きょう | hôm nay | Danh từ | Mới | 今日《きょう》は 授業《じゅぎょう》です。 — Hôm nay có giờ học. |
| 22 | Danh từ | 明日 | あした | ngày mai | Danh từ | Mới | 明日《あした》も 学校《がっこう》へ 行《い》きます。 — Ngày mai tôi cũng đi học. |
| 23 | Danh từ | 昨日 | きのう | hôm qua | Danh từ | Mới | 昨日《きのう》は 宿題《しゅくだい》を しました。 — Hôm qua tôi đã làm bài tập. |
| 24 | Danh từ | 今週 | こんしゅう | tuần này | Danh từ | Mới | 今週《こんしゅう》は 試験《しけん》です。 — Tuần này có bài kiểm tra. |
| 25 | Danh từ | 今月 | こんげつ | tháng này | Danh từ | Mới | 今月《こんげつ》は 毎日《まいにち》 勉強《べんきょう》します。 — Tháng này tôi học mỗi ngày. |
| 26 | Danh từ | 今年 | ことし | năm nay | Danh từ | Mới | 今年《ことし》は 日本語《にほんご》を 勉強《べんきょう》します。 — Năm nay tôi học tiếng Nhật. |
| 27 | Danh từ | 今 | いま | bây giờ | Danh từ | Mới | 今《いま》は 授業《じゅぎょう》です。 — Bây giờ đang là giờ học. |
| 28 | Danh từ | 朝 | あさ | buổi sáng | Danh từ | Mới | 朝《あさ》、学校《がっこう》へ 行《い》きます。 — Buổi sáng tôi đi đến trường. |
| 29 | Danh từ | 晩 | ばん | buổi tối | Danh từ | Mới | 晩《ばん》、宿題《しゅくだい》を します。 — Buổi tối tôi làm bài tập. |
| 30 | Danh từ | 毎日 | まいにち | Hàng ngày, mỗi ngày | Danh từ | Mới | 毎日《まいにち》、日本語《にほんご》を 勉強《べんきょう》します。 — Mỗi ngày tôi học tiếng Nhật. |
| 31 | Danh từ | 午前 | ごぜん | Buổi sáng (AM — trước 12 giờ trưa) | Danh từ | Mới | 午前《ごぜん》は 授業《じゅぎょう》が あります。 — Buổi sáng có tiết học. |
| 32 | Danh từ | 午後 | ごご | Buổi chiều (PM — sau 12 giờ trưa) | Danh từ | Mới | 午後《ごご》、図書館《としょかん》へ 行《い》きます。 — Buổi chiều tôi đi thư viện. |
| 33 | Danh từ | 時間 | じかん | Thời gian | Danh từ | Mới | 授業《じゅぎょう》の 時間《じかん》です。 — Đã đến giờ học. |
| 34 | Danh từ | 毎朝 | まいあさ | Hàng sáng, mỗi sáng | Danh từ | Mới | 毎朝《まいあさ》、七時《しちじ》に 起《お》きます。 — Mỗi sáng tôi dậy lúc 7 giờ. |
| 35 | Danh từ | 毎晩 | まいばん | Hàng tối, mỗi tối | Danh từ | Mới | 毎晩《まいばん》、宿題《しゅくだい》を します。 — Mỗi tối tôi làm bài tập. |
| 36 | Danh từ | 毎週 | まいしゅう | hàng tuần / mỗi tuần | Danh từ | Mới | 毎週《まいしゅう》 金曜日《きんようび》に 小《しょう》テストが あります。 — Mỗi tuần vào thứ Sáu đều có bài kiểm tra nhỏ. |
| 37 | Danh từ | 私 | わたし | Tôi | Danh từ | Mới | 私《わたし》は 学生《がくせい》です。 — Tôi là học sinh. |
| 38 | Danh từ | 名前 | なまえ | Tên | Danh từ | Mới | ノートに 名前《なまえ》を 書《か》きます。 — Tôi viết tên vào vở. |
| 39 | Danh từ | お名前 | おなまえ | Tên (lịch sự) | Danh từ | Mới | お名前《なまえ》は 何《なん》ですか。 — Tên bạn là gì? |
| 40 | Danh từ | 〜さん | 〜さん | Anh / Chị / Ông / Bà ~ | Danh từ | Mới | 田中《たなか》さんは クラスメイトです。 — Anh Tanaka là bạn cùng lớp. |
| 41 | Danh từ | 何歳／何才 | なんさい | Mấy tuổi | Danh từ | Mới | おいくつ／何歳《なんさい》ですか。 — Bạn bao nhiêu tuổi? |
| 42 | Danh từ | おいくつ | おいくつ | Bao nhiêu tuổi (lịch sự) | Danh từ | Mới | 失礼《しつれい》ですが、おいくつですか。 — Xin lỗi, bạn bao nhiêu tuổi ạ? |
| 43 | Danh từ | 国 | くに | Đất nước, quê hương | Danh từ | Mới | 私《わたし》の 国《くに》は ベトナムです。 — Quê hương tôi là Việt Nam. |
| 44 | Danh từ | お国 | おくに | Đất nước (lịch sự) | Danh từ | Mới | お国《くに》は どちらですか。 — Bạn đến từ nước nào? |
| 45 | Danh từ | 日本 | にほん | Nhật Bản | Danh từ | Mới | 日本《にほん》で 勉強《べんきょう》します。 — Tôi học tập ở Nhật Bản. |
| 46 | Danh từ | アメリカ | アメリカ | Mỹ | Danh từ | Mới | 友達《ともだち》は アメリカから 来《き》ました。 — Bạn tôi đến từ Mỹ. |
| 47 | Danh từ | 韓国 | かんこく | Hàn Quốc | Danh từ | Mới | クラスに 韓国《かんこく》の 学生《がくせい》が います。 — Trong lớp có học sinh Hàn Quốc. |
| 48 | Danh từ | 中国 | ちゅうごく | Trung Quốc | Danh từ | Mới | 中国《ちゅうごく》から 来《き》た 友達《ともだち》です。 — Đây là bạn đến từ Trung Quốc. |
| 49 | Danh từ | ベトナム | ベトナム | Việt Nam | Danh từ | Mới | 私《わたし》は ベトナムから 来《き》ました。 — Tôi đến từ Việt Nam. |
| 50 | Danh từ | 〜人 | 〜じん | Người nước ~ | Danh từ | Mới | 私《わたし》は ベトナム人《じん》です。 — Tôi là người Việt Nam. |
| 51 | Danh từ | 〜語 | 〜ご | Tiếng nước ~ | Danh từ | Mới | 日本語《にほんご》は 面白《おもしろ》いです。 — Tiếng Nhật thú vị. |
| 52 | Danh từ | トイレ | トイレ | Nhà vệ sinh (toa-lét) | Danh từ | Mới | トイレは 廊下《ろうか》の 突《つ》き当《あ》たりです。 — Nhà vệ sinh ở cuối hành lang. |
| 53 | Danh từ | 体育館 | たいいくかん | Nhà thi đấu thể thao | Danh từ | Mới | 体育館《たいいくかん》で スポーツを します。 — Tôi chơi thể thao ở nhà thi đấu. |
| 54 | Danh từ | 図書館 | としょかん | Thư viện | Danh từ | Mới | 図書館《としょかん》で 本《ほん》を 借《か》ります。 — Tôi mượn sách ở thư viện. |
| 55 | Danh từ | 食堂 | しょくどう | nhà ăn / căng tin | Danh từ | Mới | 昼休《ひるやす》みに 学校《がっこう》の 食堂《しょくどう》で 食《た》べます。 — Giờ nghỉ trưa tôi ăn ở căng tin trường. |
| 56 | Danh từ | 料理 | りょうり | Nấu ăn, món ăn / Món ăn; việc nấu ăn | Danh từ | Mới | ベトナム料理《りょうり》が 好《す》きです。 — Tôi thích món ăn Việt Nam. |
| 57 | Danh từ | 水 | みず | Nước (nước lọc, nước lạnh) | Danh từ | Mới | 水《みず》を 飲《の》みます。 — Tôi uống nước. |
| 58 | Danh từ | （お）茶 | （お）ちゃ | Trà, trà xanh Nhật Bản | Danh từ | Mới | 休《やす》みに お茶《ちゃ》を 飲《の》みます。 — Giờ nghỉ tôi uống trà. |
| 59 | Danh từ | 昼ご飯 | ひるごはん | Bữa trưa, cơm trưa | Danh từ | Mới | 十二時《じゅうにじ》に 昼《ひる》ご飯《はん》を 食《た》べます。 — Tôi ăn trưa lúc 12 giờ. |
| 60 | Danh từ | （お）弁当 | （お）べんとう | Cơm hộp | Danh từ | Mới | 教室《きょうしつ》で お弁当《べんとう》を 食《た》べます。 — Tôi ăn cơm hộp trong lớp. |
| 61 | Danh từ | かばん | かばん | Túi xách, cặp | Danh từ | Mới | かばんに 教科書《きょうかしょ》を 入《い》れます。 — Tôi bỏ sách giáo khoa vào cặp. |
| 62 | Danh từ | 消しゴム | けしゴム | Cục tẩy, gôm | Danh từ | Mới | すみません、消《け》しゴムを 貸《か》してください。 — Xin lỗi, cho tôi mượn cục tẩy. |
| 63 | Danh từ | 時計 | とけい | Đồng hồ | Danh từ | Mới | 教室《きょうしつ》の 時計《とけい》を 見《み》ます。 — Tôi xem đồng hồ trong lớp. |
| 64 | Danh từ | 趣味 | しゅみ | Sở thích | Danh từ | Mới | 趣味《しゅみ》は 音楽《おんがく》です。 — Sở thích của tôi là âm nhạc. |
| 65 | Danh từ | 映画 | えいが | Điện ảnh, phim ảnh | Danh từ | Mới | 週末《しゅうまつ》、映画《えいが》を 見《み》ます。 — Cuối tuần tôi xem phim. |
| 66 | Danh từ | スポーツ | スポーツ | Thể thao | Danh từ | Mới | どんな スポーツが 好《す》きですか。 — Bạn thích môn thể thao nào? |
| 67 | Danh từ | 音楽 | おんがく | Âm nhạc | Danh từ | Mới | 毎日《まいにち》、音楽《おんがく》を 聞《き》きます。 — Mỗi ngày tôi nghe nhạc. |
| 68 | Danh từ | 旅行 | りょこう | Du lịch | Danh từ | Mới | 夏休《なつやす》みに 旅行《りょこう》します。 — Kỳ nghỉ hè tôi đi du lịch. |
| 69 | Danh từ | 締め切り | しめきり | hạn nộp | Danh từ | Mới · N4 | レポートの 締《し》め切《き》りは 金曜日《きんようび》です。 — Hạn nộp báo cáo là thứ Sáu. |
| 70 | Danh từ | 忘れ物 | わすれもの | đồ để quên | Danh từ | Mới · N4 | 教室《きょうしつ》に 忘《わす》れ物《もの》が あります。 — Có đồ để quên trong lớp. |
| 71 | Danh từ | 落とし物 | おとしもの | đồ đánh rơi | Danh từ | Mới · N4 | 事務室《じむしつ》に 落《お》とし物《もの》を 届《とど》けます。 — Tôi nộp đồ nhặt được tới văn phòng. |
| 72 | Danh từ | 間違い | まちがい | lỗi sai | Danh từ | Mới · N4 | 漢字《かんじ》の 間違《まちが》いを 直《なお》します。 — Tôi sửa lỗi sai chữ Kanji. |
| 73 | Danh từ | 席 | せき | chỗ ngồi | Danh từ | Mới · N4 | 自分《じぶん》の 席《せき》に 座《すわ》ります。 — Tôi ngồi vào chỗ của mình. |
| 74 | Danh từ | 隣 | となり | bên cạnh | Danh từ | Mới · N4 | 隣《となり》の 席《せき》は 空《あ》いています。 — Chỗ ngồi bên cạnh còn trống. |
| 75 | Danh từ | 休憩 | きゅうけい | giờ giải lao | Danh từ | Mới · N4 | 十分間《じゅっぷんかん》、休憩《きゅうけい》します。 — Chúng ta nghỉ giải lao 10 phút. |
| 76 | Danh từ | プリント | プリント | tài liệu in phát ở lớp | Danh từ | Mới · N4 | 先生《せんせい》が プリントを 配《くば》ります。 — Giáo viên phát tài liệu in. |
| 77 | Danh từ | ホワイトボード | ホワイトボード | bảng trắng | Danh từ | Mới · N4 | ホワイトボードに 漢字《かんじ》を 書《か》きます。 — Thầy viết Kanji lên bảng trắng. |
| 78 | Danh từ | エアコン | エアコン | máy lạnh | Danh từ | Mới · N4 | 教室《きょうしつ》の エアコンを つけます。 — Tôi bật máy lạnh lớp học. |
| 79 | Danh từ | 高校 | こうこう | Trường trung học phổ thông (cấp 3) | Danh từ | Mới | 高校《こうこう》の 時《とき》、英語《えいご》を 勉強《べんきょう》しました。 — Hồi học cấp 3 tôi đã học tiếng Anh. |
| 80 | Danh từ | 大学 | だいがく | Trường đại học | Danh từ | Mới | 来年《らいねん》、日本《にほん》の 大学《だいがく》へ 入《はい》りたいです。 — Năm sau tôi muốn vào đại học ở Nhật. |
| 81 | Danh từ | 日本語学校 | にほんごがっこう | Trường tiếng Nhật | Danh từ | Mới | 今《いま》、日本語学校《にほんごがっこう》で 勉強《べんきょう》しています。 — Hiện tại tôi đang học ở trường tiếng Nhật. |
| 82 | Danh từ | テスト | テスト | Bài kiểm tra, kỳ thi | Danh từ | Mới | 明日《あした》、漢字《かんじ》の テストが あります。 — Ngày mai có bài kiểm tra Kanji. |
| 83 | Danh từ | 留学生 | りゅうがくせい | Lưu học sinh, du học sinh | Danh từ | Mới | クラスには 留学生《りゅうがくせい》が 多《おお》いです。 — Trong lớp có nhiều du học sinh. |
| 84 | Danh từ | 校庭 | こうてい | sân trường | Danh từ | Mới | 昼休《ひるやす》みに 校庭《こうてい》で 友達《ともだち》と 話《はな》します。 — Giờ nghỉ trưa tôi nói chuyện với bạn ở sân trường. |
| 85 | Danh từ | 校門 | こうもん | cổng trường | Danh từ | Mới · N4 | 朝《あさ》、校門《こうもん》の 前《まえ》で 先生《せんせい》に 挨拶《あいさつ》します。 — Buổi sáng tôi chào thầy cô trước cổng trường. |
| 86 | Danh từ | 職員室 | しょくいんしつ | phòng giáo viên | Danh từ | Mới · N4 | 宿題《しゅくだい》を 職員室《しょくいんしつ》へ 持《も》って 行《い》きます。 — Tôi mang bài tập đến phòng giáo viên. |
| 87 | Danh từ | 廊下 | ろうか | hành lang | Danh từ | Mới · N4 | 廊下《ろうか》を 走《はし》っては いけません。 — Không được chạy ở hành lang. |
| 88 | Danh từ | 階段 | かいだん | cầu thang | Danh từ | Mới | 階段《かいだん》を 上《あ》がると、教室《きょうしつ》が あります。 — Lên cầu thang là thấy phòng học. |
| 89 | Danh từ | 下駄箱 | げたばこ | tủ giày ở trường | Danh từ | Mới · N4 | 下駄箱《げたばこ》に 靴《くつ》を 入《い》れます。 — Tôi cất giày vào tủ giày. |
| 90 | Danh từ | 運動場 | うんどうじょう | sân vận động / sân tập | Danh từ | Mới · N4 | 放課後《ほうかご》、運動場《うんどうじょう》で 走《はし》ります。 — Sau giờ học tôi chạy bộ ở sân vận động. |
| 91 | Danh từ | 保健室 | ほけんしつ | phòng y tế trường học | Danh từ | Mới · N4 | 気分《きぶん》が 悪《わる》いので、保健室《ほけんしつ》へ 行《い》きます。 — Vì thấy trong người không khỏe nên em xuống phòng y tế. |
| 92 | Danh từ | 掲示板 | けいじばん | bảng thông báo | Danh từ | Mới · N4 | 廊下《ろうか》の 掲示板《けいじばん》で 試験《しけん》の 日《ひ》を 確認《かくにん》します。 — Tôi xem ngày thi trên bảng thông báo ở hành lang. |
| 93 | Danh từ | 駐輪場 | ちゅうりんじょう | bãi đỗ xe đạp | Danh từ | Mới · N4 | 自転車《じてんしゃ》を 駐輪場《ちゅうりんじょう》に 止《と》めます。 — Tôi dựng xe đạp ở bãi đỗ xe đạp. |
| 94 | Danh từ | 昇降口 | しょうこうぐち | lối vào khu tủ giày | Danh từ | Mới · N4 | 昇降口《しょうこうぐち》で 上履《うわば》きに 履《は》き替《か》えます。 — Tôi đổi sang dép đi trong trường ở lối vào tủ giày. |
| 95 | Danh từ | 講堂 | こうどう | hội trường | Danh từ | Mới · N4 | 今日《きょう》は 講堂《こうどう》に 全員《ぜんいん》 集《あつ》まります。 — Hôm nay cả trường tập trung ở hội trường. |
| 96 | Danh từ | 上履き | うわばき | dép đi trong trường | Danh từ | Mới · N4 | 学校《がっこう》では 上履《うわば》きを 履《は》きます。 — Ở trường phải đi dép trong trường. |
| 97 | Danh từ | 時間割 | じかんわり | thời khóa biểu | Danh từ | Mới · N4 | 明日《あした》の 時間割《じかんわり》を 見《み》ておきます。 — Tôi xem trước thời khóa biểu ngày mai. |
| 98 | Danh từ | チャイム | チャイム | chuông báo tiết học | Danh từ | Mới | チャイムが 鳴《な》る 前《まえ》に 席《せき》に 座《すわ》ります。 — Trước khi chuông reo tôi ngồi vào chỗ. |
| 99 | Danh từ | 休み時間 | やすみじかん | giờ ra chơi / giờ giải lao | Danh từ | Mới | 休《やす》み時間《じかん》に 廊下《ろうか》で 話《はな》しました。 — Giờ ra chơi tôi đã nói chuyện ngoài hành lang. |
| 100 | Danh từ | 放課後 | ほうかご | sau giờ tan học | Danh từ | Mới · N4 | 放課後《ほうかご》、図書館《としょかん》で 宿題《しゅくだい》を します。 — Sau giờ học tôi làm bài tập ở thư viện. |
| 101 | Danh từ | 部活 | ぶかつ | hoạt động câu lạc bộ | Danh từ | Mới · N4 | 私《わたし》は 放課後《ほうかご》、部活《ぶかつ》が あります。 — Sau giờ học tôi có sinh hoạt câu lạc bộ. |
| 102 | Danh từ | 制服 | せいふく | đồng phục học sinh | Danh từ | Mới · N4 | 毎日《まいにち》、制服《せいふく》を 着《き》て 学校《がっこう》へ 行《い》きます。 — Mỗi ngày tôi mặc đồng phục đi học. |
| 103 | Danh từ | 黒板消し | こくばんけし | bông lau bảng | Danh từ | Mới | 授業《じゅぎょう》の 後《あと》で 黒板消《こくばんけ》しで 消《け》します。 — Sau tiết học tôi dùng bông lau bảng để xóa bảng. |
| 104 | Danh từ | 出席 | しゅっせき | điểm danh / sự có mặt | Danh từ | Mới · N4 | 授業《じゅぎょう》の 前《まえ》に 先生《せんせい》が 出席《しゅっせき》を 取《と》ります。 — Trước giờ học cô giáo điểm danh. |
| 105 | Danh từ | 早退 | そうたい | về sớm (khi đang học) | Danh từ | Mới · N4 | 熱《ねつ》が あるので、早退《そうたい》してもいいですか。 — Vì em bị sốt nên em xin về sớm được không ạ? |
| 106 | Danh từ | 成績 | せいせき | điểm số / thành tích học tập | Danh từ | Mới · N4 | 毎日《まいにち》 復習《ふくしゅう》したから、成績《せいせき》が 上《あ》がりました。 — Vì ôn bài mỗi ngày nên điểm số đã tăng lên. |
| 107 | Danh từ | 案内 | あんない | hướng dẫn / chỉ dẫn | Danh từ | Mới · N4 | 先生《せんせい》が 図書館《としょかん》まで 案内《あんない》してくれました。 — Cô giáo đã dẫn tôi đến thư viện. |
| 108 | Tính từ | 簡単 | かんたん | đơn giản / dễ | Tính từ | Mới | 今日《きょう》の 宿題《しゅくだい》は 簡単《かんたん》です。 — Bài tập hôm nay dễ. |
| 109 | Tính từ | 難しい | むずかしい | khó | Tính từ | Mới | この 質問《しつもん》は 難《むずか》しいです。 — Câu hỏi này khó. |
| 110 | Tính từ | 静か | しずか | yên tĩnh | Tính từ | Mới | 教室《きょうしつ》は 静《しず》かです。 — Lớp học yên tĩnh. |
| 111 | Tính từ | おいしい | おいしい | ngon | Tính từ | Mới | 食堂《しょくどう》の 料理《りょうり》は おいしいです。 — Món ăn ở nhà ăn rất ngon. |
| 112 | Tính từ | 必要 | ひつよう | cần thiết | Tính từ | Mới | 授業《じゅぎょう》に 辞書《じしょ》が 必要《ひつよう》です。 — Trong giờ học cần có từ điển. |
| 113 | Tính từ | 大切 | たいせつ | quan trọng | Tính từ | Mới | 毎日《まいにち》の 復習《ふくしゅう》は 大切《たいせつ》です。 — Việc ôn bài mỗi ngày rất quan trọng. |
| 114 | Tính từ | いい | いい | tốt / hay | Tính từ | Mới | とても いい 質問《しつもん》ですね。 — Đó là một câu hỏi rất hay. |
| 115 | Tính từ | 悪い | わるい | xấu / kém | Tính từ | Mới | 今日《きょう》は 天気《てんき》が 悪《わる》いです。 — Hôm nay thời tiết xấu. |
| 116 | Tính từ | 大きい | おおきい | to / lớn | Tính từ | Mới | あの 教室《きょうしつ》は 大《おお》きいです。 — Phòng học kia lớn. |
| 117 | Tính từ | 小さい | ちいさい | nhỏ / bé | Tính từ | Mới | 字《じ》が 少《すこ》し 小《ちい》さいです。 — Chữ hơi nhỏ một chút. |
| 118 | Tính từ | 新しい | あたらしい | mới | Tính từ | Mới | 新《あたら》しい 教科書《きょうかしょ》を 買《か》いました。 — Tôi đã mua sách giáo khoa mới. |
| 119 | Tính từ | 古い | ふるい | cũ | Tính từ | Mới | この 辞書《じしょ》は 少《すこ》し 古《ふる》いです。 — Cuốn từ điển này hơi cũ. |
| 120 | Tính từ | 高い | たかい | cao / đắt | Tính từ | Mới | この 教科書《きょうかしょ》は 高《たか》いです。 — Cuốn sách giáo khoa này đắt. |
| 121 | Tính từ | 安い | やすい | rẻ | Tính từ | Mới | 学校《がっこう》の 食堂《しょくどう》は 安《やす》いです。 — Nhà ăn của trường rất rẻ. |
| 122 | Tính từ | 多い | おおい | nhiều | Tính từ | Mới | 今日《きょう》は 宿題《しゅくだい》が 多《おお》いです。 — Hôm nay có nhiều bài tập. |
| 123 | Tính từ | 少ない | すくない | ít | Tính từ | Mới | この クラスは 学生《がくせい》が 少《すく》ないです。 — Lớp này có ít học sinh. |
| 124 | Tính từ | 早い | はやい | sớm / nhanh | Tính từ | Mới | 朝《あさ》 早《はや》く 学校《がっこう》へ 行《い》きます。 — Buổi sáng tôi đến trường sớm. |
| 125 | Tính từ | 遅い | おそい | muộn / chậm | Tính từ | Mới | 夜《よる》 遅《おそ》くまで 勉強《べんきょう》します。 — Tôi học đến khuya. |
| 126 | Tính từ | 長い | ながい | dài | Tính từ | Mới | 今日《きょう》の 授業《じゅぎょう》は 長《なが》いです。 — Tiết học hôm nay dài. |
| 127 | Tính từ | 短い | みじかい | ngắn | Tính từ | Mới | 休《やす》み 時間《じかん》は 短《みじか》いです。 — Thời gian nghỉ giải lao ngắn. |
| 128 | Tính từ | 近い | ちかい | gần | Tính từ | Mới | 駅《えき》から 学校《がっこう》まで 近《ちか》いです。 — Từ ga đến trường rất gần. |
| 129 | Tính từ | 遠い | とおい | xa | Tính từ | Mới | 寮《りょう》から 学校《がっこう》は 遠《とお》いです。 — Từ ký túc xá đến trường khá xa. |
| 130 | Tính từ | 広い | ひろい | rộng | Tính từ | Mới | 図書館《としょかん》は 広《ひろ》くて 静《しず》かです。 — Thư viện rộng và yên tĩnh. |
| 131 | Tính từ | 狭い | せまい | hẹp / chật | Tính từ | Mới | この 部屋《へや》は 少《すこ》し 狭《せま》いです。 — Phòng này hơi chật. |
| 132 | Tính từ | 明るい | あかるい | sáng / vui vẻ | Tính từ | Mới | 窓《まど》が 大《おお》きくて 教室《きょうしつ》が 明《あか》るいです。 — Cửa sổ lớn nên lớp học sáng sủa. |
| 133 | Tính từ | 暗い | くらい | tối | Tính từ | Mới | 電気《でんき》を 消《け》すと 暗《くら》いです。 — Tắt đèn đi thì tối. |
| 134 | Tính từ | 楽しい | たのしい | vui vẻ | Tính từ | Mới | 日本語《にほんご》の 授業《じゅぎょう》は 楽《たの》しいです。 — Giờ học tiếng Nhật rất vui. |
| 135 | Tính từ | つまらない | つまらない | nhàm chán | Tính từ | Mới | この 本《ほん》は 少《すこ》し つまらないです。 — Cuốn sách này hơi chán. |
| 136 | Tính từ | 面白い | おもしろい | thú vị / buồn cười | Tính từ | Mới | 先生《せんせい》の 話《はなし》は 面白《おもしろ》いです。 — Câu chuyện của cô giáo rất thú vị. |
| 137 | Tính từ | 忙しい | いそがしい | bận rộn | Tính từ | Mới | 今週《こんしゅう》は テストで 忙《いそが》しいです。 — Tuần này tôi bận vì có bài kiểm tra. |
| 138 | Tính từ | 優しい | やさしい | hiền / dịu dàng / dễ | Tính từ | Mới | 田中《たなか》先生《せんせい》は とても 優《やさ》しいです。 — Cô Tanaka rất hiền. |
| 139 | Tính từ | 厳しい | きびしい | nghiêm khắc | Tính từ | Mới | 出席《しゅっせき》の ルールは 厳《きび》しいです。 — Quy định điểm danh rất nghiêm. |
| 140 | Tính từ | 眠い | ねむい | buồn ngủ | Tính từ | Mới | 午後《ごご》の 授業《じゅぎょう》は 少《すこ》し 眠《ねむ》いです。 — Tiết học buổi chiều hơi buồn ngủ. |
| 141 | Tính từ | 暑い | あつい | nóng (thời tiết) | Tính từ | Mới | 教室《きょうしつ》が 暑《あつ》いから、窓《まど》を 開《あ》けます。 — Phòng học nóng nên tôi mở cửa sổ. |
| 142 | Tính từ | 寒い | さむい | lạnh (thời tiết) | Tính từ | Mới | 朝《あさ》は とても 寒《さむ》いです。 — Buổi sáng trời rất lạnh. |
| 143 | Tính từ | 暖かい | あたたかい | ấm áp | Tính từ | Mới | 春《はる》は 暖《あたた》かくて 気持《きも》ちが いいです。 — Mùa xuân ấm áp và dễ chịu. |
| 144 | Tính từ | 涼しい | すずしい | mát mẻ | Tính từ | Mới | エアコンを つけると 涼《すず》しいです。 — Bật máy lạnh lên thì mát mẻ. |
| 145 | Tính từ | 素晴らしい | すばらしい | tuyệt vời | Tính từ | Mới | みんなの 発表《はっぴょう》は 素晴《すば》らしかったです。 — Bài thuyết trình của mọi người thật tuyệt. |
| 146 | Tính từ | きれい | きれい | đẹp / sạch sẽ | Tính từ | Mới | 教室《きょうしつ》は いつも きれいです。 — Phòng học lúc nào cũng sạch sẽ. |
| 147 | Tính từ | 元気 | げんき | khỏe mạnh / năng động | Tính từ | Mới | 先生《せんせい》、今日《きょう》も お元気《げんき》ですか。 — Thầy ơi, hôm nay thầy vẫn khỏe chứ ạ? |
| 148 | Tính từ | 便利 | べんり | tiện lợi | Tính từ | Mới | 電子《でんし》辞書《じしょ》は とても 便利《べんり》です。 — Kim từ điển rất tiện lợi. |
| 149 | Tính từ | 不便 | ふべん | bất tiện | Tính từ | Mới | 傘《かさ》が ないと 雨《あめ》の 日《ひ》は 不便《ふべん》です。 — Không có ô thì ngày mưa rất bất tiện. |
| 150 | Tính từ | 上手 | じょうず | giỏi / khéo | Tính từ | Mới | ミンさんは 漢字《かんじ》を 書《か》くのが 上手《じょうず》です。 — Minh viết chữ Kanji rất giỏi. |
| 151 | Tính từ | 下手 | へた | kém / vụng | Tính từ | Mới | 私《わたし》は まだ 発音《はつおん》が 下手《へた》です。 — Tôi phát âm vẫn còn kém. |
| 152 | Tính từ | 好き | すき | thích | Tính từ | Mới | 日本語《にほんご》の 勉強《べんきょう》が 好《す》きです。 — Tôi thích học tiếng Nhật. |
| 153 | Tính từ | 有名 | ゆうめい | nổi tiếng | Tính từ | Mới | この 大学《だいがく》は 日本《にほん》で 有名《ゆうめい》です。 — Trường đại học này nổi tiếng ở Nhật. |
| 154 | Tính từ | 真面目 | まじめ | chăm chỉ / nghiêm túc | Tính từ | Mới | リンさんは とても 真面目《まじめ》な 学生《がくせい》です。 — Linh là học sinh rất chăm chỉ. |
| 155 | Tính từ | 暇 | ひま | rảnh rỗi | Tính từ | Mới | 日曜日《にちようび》は 暇《ひま》ですから、復習《ふくしゅう》します。 — Chủ nhật rảnh nên tôi sẽ ôn bài. |
| 156 | Trạng từ | ゆっくり | ゆっくり | chậm rãi / từ từ | Trạng từ | Mới | ゆっくり 話《はな》してください。 — Cô nói chậm giúp em. |
| 157 | Trạng từ | いつも | いつも | luôn luôn | Trạng từ | Mới | いつも 八時《はちじ》に 学校《がっこう》へ 来《き》ます。 — Tôi luôn đến trường lúc 8 giờ. |
| 158 | Trạng từ | よく | よく | thường / rõ ràng | Trạng từ | Mới | 先生《せんせい》の 話《はなし》が よく 分《わ》かります。 — Tôi hiểu rõ lời thầy giáo nói. |
| 159 | Trạng từ | ときどき | ときどき | thỉnh thoảng | Trạng từ | Mới | ときどき 図書館《としょかん》で 勉強《べんきょう》します。 — Thỉnh thoảng tôi học ở thư viện. |
| 160 | Trạng từ | 少し | すこし | một chút | Trạng từ | Mới | 日本語《にほんご》が 少《すこ》し 分《わ》かります。 — Tôi hiểu một chút tiếng Nhật. |
| 161 | Trạng từ | とても | とても | rất | Trạng từ | Mới | この 辞書《じしょ》は とても 便利《べんり》です。 — Cuốn từ điển này rất tiện lợi. |
| 162 | Trạng từ | あまり | あまり | không ... lắm (đi với phủ định) | Trạng từ | Mới | 今日《きょう》の テストは あまり 難《むずか》しくないです。 — Bài kiểm tra hôm nay không khó lắm. |
| 163 | Câu nói ngắn hay dùng | 遅れてすみません | おくれてすみません | em đến muộn, xin lỗi | Câu nói | Mới | すみません、電車《でんしゃ》が 遅《おく》れて 遅《おく》れてしまいました。 — Em xin lỗi, vì tàu trễ nên em đến muộn ạ. |
| 164 | Câu nói ngắn hay dùng | 質問があります | しつもんがあります | em có câu hỏi | Câu nói | Mới | 先生《せんせい》、この 問題《もんだい》について 質問《しつもん》が あります。 — Thầy/cô ơi, em có câu hỏi về bài tập này ạ. |
| 165 | Câu nói ngắn hay dùng | トイレに行ってもいいですか | トイレにいってもいいですか | em đi vệ sinh được không | Câu nói | Mới | すみません、今《いま》 トイレに 行《い》っても いいですか。 — Xin phép thầy/cô, bây giờ em đi vệ sinh được không ạ? |
| 166 | Câu nói ngắn hay dùng | 宿題を忘れました | しゅくだいをわすれました | em quên bài tập | Câu nói | Mới | すみません、今日《きょう》 宿題《しゅくだい》を 忘《わす》れました。 — Em xin lỗi, hôm nay em quên mang bài tập về nhà rồi ạ. |
| 167 | Câu nói ngắn hay dùng | どういう意味ですか | どういういみですか | nghĩa là gì | Câu nói | Mới | この 漢字《かんじ》は どういう 意味《いみ》ですか。 — Chữ Hán này có nghĩa là gì vậy ạ? |
| 168 | Câu nói ngắn hay dùng | 日本語で何と言いますか | にほんごでなんといいますか | tiếng Nhật nói thế nào | Câu nói | Mới | 「Từ điển」は 日本語《にほんご》で 何《なん》と 言《い》いますか。 — ‘Từ điển’ trong tiếng Nhật nói thế nào ạ? |
| 169 | Câu nói ngắn hay dùng | ちょっと待ってください | ちょっとまってください | đợi em một chút | Câu nói | Mới | ノートを 出《だ》しますから、ちょっと 待《ま》ってください。 — Để em lấy vở ra, xin đợi em một chút ạ. |
| 170 | Câu nói ngắn hay dùng | お疲れ様でした | おつかれさまでした | cảm ơn thầy/cô đã vất vả | Câu nói | Mới | 先生《せんせい》、今日《きょう》も 授業《じゅぎょう》 お疲《つか》れ様《さま》でした。 — Thầy/cô ơi, hôm nay dạy học cũng vất vả rồi ạ. |
| 171 | Câu nói ngắn hay dùng | もう一度言ってください | もういちどいってください | nói lại một lần nữa giúp em | Câu nói | Mới | すみません、もう一度《いちど》 ゆっくり 言《い》ってください。 — Xin lỗi, thầy/cô nói lại một lần nữa chậm hơn giúp em ạ. |
| 172 | Câu nói ngắn hay dùng | ゆっくり話してください | ゆっくりはなしてください | nói chậm giúp em | Câu nói | Mới | 早《はや》くて 分《わ》かりませんから、ゆっくり 話《はな》してください。 — Nhanh quá em không hiểu kịp, xin hãy nói chậm giúp em ạ. |
| 173 | Câu nói ngắn hay dùng | 書いてください | かいてください | viết ra giúp em | Câu nói | Mới | 黒板《こくばん》に 漢字《かんじ》で 書《か》いてください。 — Xin hãy viết bằng chữ Hán lên bảng giúp em ạ. |
| 174 | Câu nói ngắn hay dùng | 見せてください | みせてください | cho em xem với | Câu nói | Mới | その プリントを ちょっと 見《み》せてください。 — Cho mình xem qua tờ bài tập đó một chút với. |
| 175 | Câu nói ngắn hay dùng | 貸してください | かしてください | cho em mượn với | Câu nói | Mới | ペンを 忘《わす》れたので、一本《いっぽん》 貸《か》してください。 — Mình quên bút rồi, cho mình mượn một cây với. |
| 176 | Câu nói ngắn hay dùng | 忘れました | わすれました | em quên rồi | Câu nói | Mới | あっ、教科《きょうか》書《しょ》を 家《いえ》に 忘《わす》れました。 — Á, em quên sách giáo khoa ở nhà rồi. |
| 177 | Câu nói ngắn hay dùng | 分かりました | わかりました | em hiểu rồi | Câu nói | Mới | はい、宿題《しゅくだい》の やり方《かた》が 分《わ》かりました。 — Vâng, em hiểu cách làm bài tập rồi ạ. |
| 178 | Câu nói ngắn hay dùng | 大丈夫です | だいじょうぶです | em không sao / được ạ | Câu nói | Mới | テストの 準備《じゅんび》は もう 大丈夫《だいじょうぶ》です。 — Việc chuẩn bị cho bài kiểm tra đã ổn rồi ạ. |
| 179 | Câu nói ngắn hay dùng | すみません、聞こえません | すみません、きこえません | xin lỗi, em nghe không rõ | Câu nói | Mới | すみません、後《うし》ろの 席《せき》なので よく 聞《き》こえません。 — Xin lỗi, em ngồi bàn cuối nên nghe không rõ lắm ạ. |
| 180 | Câu nói ngắn hay dùng | 明日、休みます | あした、やすみます | ngày mai em nghỉ | Câu nói | Mới | 用事《ようじ》が あるので、明日《あした》 学校《がっこう》を 休《やす》みます。 — Vì có việc bận nên ngày mai em xin nghỉ học ạ. |
| 181 | Câu nói ngắn hay dùng | おはようございます | おはようございます | chào buổi sáng (lịch sự) | Câu nói | Mới | 先生《せんせい》、おはようございます。 — Em chào cô ạ. |
| 182 | Câu nói ngắn hay dùng | こんにちは | こんにちは | xin chào (ban ngày) | Câu nói | Mới | こんにちは、リンです。 — Xin chào, em là Linh. |
| 183 | Câu nói ngắn hay dùng | こんばんは | こんばんは | chào buổi tối | Câu nói | Mới | こんばんは、先生《せんせい》。 — Em chào cô buổi tối ạ. |
| 184 | Câu nói ngắn hay dùng | ありがとうございます | ありがとうございます | cảm ơn (lịch sự) | Câu nói | Mới | ありがとうございます、先生《せんせい》。 — Em cảm ơn cô ạ. |
| 185 | Câu nói ngắn hay dùng | すみません | すみません | xin lỗi / cho em hỏi | Câu nói | Mới | すみません、もう一度《いちど》お願《ねが》いします。 — Xin lỗi cô, cô nói lại một lần nữa giúp em. |
| 186 | Câu nói ngắn hay dùng | はい | はい | vâng / dạ | Câu nói | Mới | はい、分《わ》かります。 — Vâng, em hiểu ạ. |
| 187 | Câu nói ngắn hay dùng | いいえ | いいえ | không (phủ định lịch sự) | Câu nói | Mới | いいえ、難《むずか》しくないです。 — Không, không khó đâu. |
| 188 | Câu nói ngắn hay dùng | さようなら | さようなら | tạm biệt | Câu nói | Mới | 先生《せんせい》、さようなら。 — Em chào cô, em về ạ. |
| 189 | Câu nói ngắn hay dùng | 分かります | わかります | hiểu / biết | Câu nói | Mới | はい、分《わ》かります。 — Vâng, em hiểu. |
| 190 | Câu nói ngắn hay dùng | 分かりません | わかりません | không hiểu | Câu nói | Mới | すみません、分《わ》かりません。 — Xin lỗi cô, em không hiểu. |
| 191 | Câu nói ngắn hay dùng | もう一度 | もういちど | một lần nữa | Câu nói | Mới | もう一度《いちど》お願《ねが》いします。 — Cô nói lại một lần nữa giúp em. |
| 192 | Câu nói ngắn hay dùng | お願いします | おねがいします | làm ơn / nhờ bạn | Câu nói | Mới | もう一度《いちど》、お願《ねが》いします。 — Làm ơn nói lại một lần nữa. |
| 193 | Câu nói ngắn hay dùng | 大丈夫 | だいじょうぶ | ổn / không sao | Câu nói | Mới | 大丈夫《だいじょうぶ》です。簡単《かんたん》です。 — Không sao đâu. Dễ mà. |
| 194 | Câu nói ngắn hay dùng | いいです | いいです | được / tốt | Câu nói | Mới | はい、いいですよ。 — Ừ, được chứ. |
| 195 | Câu nói ngắn hay dùng | どうぞ | どうぞ | xin mời | Câu nói | Mới | 質問《しつもん》、どうぞ。 — Mời em đặt câu hỏi. |
| 196 | Câu nói ngắn hay dùng | はじめまして | はじめまして | Rất vui được gặp anh/chị | Câu nói | Mới | はじめまして、リンです。 — Rất vui được gặp bạn, mình là Linh. |
| 197 | Câu nói ngắn hay dùng | （どうぞ）よろしくお願いします | （どうぞ）よろしくおねがいします | Rất mong được sự giúp đỡ của anh/chị | Câu nói | Mới | これから どうぞ よろしく お願《ねが》いします。 — Từ nay rất mong được bạn giúp đỡ. |
| 198 | Câu nói ngắn hay dùng | こちらこそ | こちらこそ | Chính tôi cũng thế | Câu nói | Mới | こちらこそ、よろしく お願《ねが》いします。 — Chính tôi cũng rất mong được giúp đỡ. |
| 199 | Câu nói ngắn hay dùng | あのう | あのう | à, ờ… | Câu nói | Mới | あのう、少《すこ》し よろしいですか。 — À, cho em hỏi một chút được không ạ? |
| 200 | Câu nói ngắn hay dùng | そうですか | そうですか | Thế à, vậy à | Câu nói | Mới | そうですか。わかりました。 — Thế à. Em hiểu rồi. |
| 201 | Câu nói ngắn hay dùng | お国はどちらですか。 | おくにはどちらですか。 | Bạn là người nước nào? | Câu nói | Mới | すみません、お国《くに》は どちらですか。 — Xin lỗi, bạn là người nước nào vậy? |
| 202 | Câu nói ngắn hay dùng | あのう、すみません。 | あのう、すみません。 | à, xin lỗi cho em hỏi… | Câu nói | Mới | あのう、すみません。図書館《としょかん》は どこですか。 — À xin lỗi, thư viện ở đâu vậy ạ? |
| 203 | Câu nói ngắn hay dùng | あ（っ） | あ（っ） | A! | Câu nói | Mới | あ（っ）、ペンを 忘《わす》れました。 — Á, mình quên bút rồi! |
| 204 | Câu nói ngắn hay dùng | わあ | わあ | Ôi, chà! | Câu nói | Mới | わあ、きれいですね。 — Ồ, đẹp quá nhỉ! |
| 205 | Câu nói ngắn hay dùng | 同じですね | おなじですね | Giống nhau nhỉ! | Câu nói | Mới | 趣味《しゅみ》が 同《おな》じですね。 — Sở thích giống nhau nhỉ! |
| 206 | Câu nói ngắn hay dùng | （どうも）ありがとうございます | （どうも）ありがとうございます | (Xin) cảm ơn rất nhiều | Câu nói | Mới | 教《おし》えて くれて、どうも ありがとうございます。 — Cảm ơn bạn rất nhiều vì đã chỉ giúp. |
| 207 | Câu nói ngắn hay dùng | いいですね | いいですね | Thích nhỉ! / Hay quá nhỉ! / Được đấy! | Câu nói | Mới | 一緒《いっしょ》に 勉強《べんきょう》しましょうか。— いいですね。 — Cùng học nhé? — Hay quá! |
| 208 | Câu nói ngắn hay dùng | えっ | えっ | Sao cơ? / Hả? | Câu nói | Mới | えっ、明日《あした》 テストが あるんですか。 — Hả, ngày mai có bài kiểm tra à? |
| 209 | Câu nói ngắn hay dùng | へえ | へえ | À, thế à! / Ồ! | Câu nói | Mới | へえ、そうなんですか。 — Ồ, thế à! |
| 210 | Câu nói ngắn hay dùng | 職員室はどこですか | しょくいんしつはどこですか | Phòng giáo viên ở đâu ạ? | Câu nói | Mới · N4 | すみません、職員室《しょくいんしつ》は どこですか。 — Xin lỗi, phòng giáo viên ở đâu ạ? |
| 211 | Câu nói ngắn hay dùng | 廊下を走らないでください | ろうかをはしらないでください | Xin đừng chạy ở hành lang. | Câu nói | Mới · N4 | 危《あぶ》ないから、廊下《ろうか》を 走《はし》らないでください。 — Vì nguy hiểm nên xin đừng chạy ở hành lang. |
| 212 | Câu nói ngắn hay dùng | 下駄箱で靴を履き替えます | げたばこでくつをはきかえます | Đổi giày sang dép đi trong trường ở tủ giày. | Câu nói | Mới · N4 | 校門《こうもん》を 入《はい》ったら、下駄箱《げたばこ》で 靴《くつ》を 履《は》き替《か》えます。 — Vào cổng trường rồi thì đổi giày ở tủ giày. |
| 213 | Câu nói ngắn hay dùng | 保健室に行ってもいいですか | ほけんしつにいってもいいですか | Em xuống phòng y tế được không ạ? | Câu nói | Mới · N4 | 頭《あたま》が 痛《いた》いので、保健室《ほけんしつ》へ 行《い》ってもいいですか。 — Vì em đau đầu nên em xuống phòng y tế được không ạ? |
| 214 | Câu nói ngắn hay dùng | 図書館で本を借りてもいいですか | としょかんでほんをかりてもいいですか | Mượn sách ở thư viện được không ạ? | Câu nói | Mới | すみません、図書館《としょかん》で この 本《ほん》を 借《か》りてもいいですか。 — Xin lỗi, em mượn quyển sách này ở thư viện được không ạ? |
| 215 | Câu nói ngắn hay dùng | 校庭に集まってください | こうていにあつまってください | Mọi người hãy tập trung ở sân trường. | Câu nói | Mới | 十時《じゅうじ》までに 校庭《こうてい》に 集《あつ》まってください。 — Hãy tập trung ở sân trường trước 10 giờ. |
| 216 | Câu nói ngắn hay dùng | 階段で気をつけてください | かいだんできをつけてください | Hãy cẩn thận khi đi cầu thang nhé. | Câu nói | Mới | 雨《あめ》の 日《ひ》は 階段《かいだん》で 気《き》をつけてください。 — Ngày mưa hãy cẩn thận ở cầu thang nhé. |
| 217 | Câu nói ngắn hay dùng | 食堂で昼ご飯を食べませんか | しょくどうでひるごはんをたべませんか | Cùng ăn cơm trưa ở nhà ăn không? | Câu nói | Mới | 授業《じゅぎょう》の 後《あと》で、食堂《しょくどう》で 昼《ひる》ご飯《はん》を 食《た》べませんか。 — Sau tiết học cùng ăn cơm trưa ở nhà ăn không? |
| 218 | Câu nói ngắn hay dùng | 運動場で走りましょう | うんどうじょうではしりましょう | Cùng chạy ở sân vận động nhé. | Câu nói | Mới · N4 | 部活《ぶかつ》では 運動場《うんどうじょう》で 走《はし》りましょう。 — Trong giờ câu lạc bộ mình cùng chạy ở sân vận động nhé. |
| 219 | Câu nói ngắn hay dùng | 掲示板を見ておいてください | けいじばんをみておいてください | Hãy xem trước bảng thông báo nhé. | Câu nói | Mới · N4 | 帰《かえ》る 前《まえ》に 掲示板《けいじばん》を 見《み》ておいてください。 — Trước khi về hãy xem trước bảng thông báo nhé. |

#### 2.1.2. Toàn bộ Ngữ pháp Ưu tiên 1 — Bài 1 (23 mẫu)

1. **〜ので** `[Mới]`
   - **Công thức:** `Thể thường (なA・N + な) + ので`
   - **Dùng để:** Dùng để nêu nguyên nhân khách quan hoặc lý do lịch sự, nhẹ nhàng khi xin phép hay giải thích.
   - **Ví dụ 1:** バスが 遅《おそ》れたので、遅刻《ちこく》しました。 — Vì xe buýt bị trễ nên em đã đến muộn.
   - **Ví dụ 2:** 頭《あたま》が 痛《いた》いので、保健室《ほけんしつ》へ 行《い》ってもいいですか。 — Vì em đau đầu nên em xuống phòng y tế được không ạ?
2. **〜から** `[Mới]`
   - **Công thức:** `Thể thường / ます + から`
   - **Dùng để:** Dùng để nêu lý do chủ quan của người nói, thường đứng trước lời mời, nhờ vả hoặc quyết định.
   - **Ví dụ 1:** 明日《あした》 試験《しけん》が ありますから、今日《きょう》は 図書館《としょかん》で 勉強《べんきょう》します。 — Vì ngày mai có bài kiểm tra nên hôm nay tôi học ở thư viện.
   - **Ví dụ 2:** 危《あぶ》ないから、廊下《ろうか》を 走《はし》らないでね。 — Vì nguy hiểm đấy, đừng chạy ở hành lang nhé.
3. **〜けど** `[Mới]`
   - **Công thức:** `Thể thường / ます + けど`
   - **Dùng để:** Dùng để nối hai vế tương phản nhẹ hoặc mở đầu câu nói tự nhiên trong giao tiếp hằng ngày.
   - **Ví dụ 1:** 昨日《きのう》 宿題《しゅくだい》を したけど、少《すこ》し 難《むずか》しかったです。 — Hôm qua mình làm bài tập rồi nhưng hơi khó một chút.
   - **Ví dụ 2:** すみません、職員室《しょくいんしつ》へ 行《い》きたいんですけど、どこですか。 — Xin lỗi, mình muốn đến phòng giáo viên nhưng nó ở đâu vậy?
4. **〜のに** `[Mới]`
   - **Công thức:** `Thể thường (なA・N + な) + のに`
   - **Dùng để:** Dùng để diễn tả kết quả trái hẳn với dự đoán, mang cảm giác ngạc nhiên hoặc tiếc nuối.
   - **Ví dụ 1:** 早《はや》く 家《いえ》を 出《で》たのに、バスに 遅《おく》れました。 — Ra khỏi nhà sớm rồi vậy mà vẫn bị trễ xe buýt.
   - **Ví dụ 2:** たくさん 練習《れんしゅう》したのに、テストは 難《むずか》しかったです。 — Luyện tập nhiều thế mà bài kiểm tra vẫn khó.
5. **〜たら** `[Mới]`
   - **Công thức:** `V-た / いA-かった / なA・N-だった + ら`
   - **Dùng để:** Dùng để nói điều kiện 'nếu ... thì ...' hoặc mốc 'sau khi việc A xong thì làm B'.
   - **Ví dụ 1:** 学校《がっこう》に 着《つ》いたら、まず 下駄箱《げたばこ》で 靴《くつ》を 履《は》き替《か》えます。 — Khi đến trường rồi thì trước tiên đổi giày ở tủ giày.
   - **Ví dụ 2:** 時間《じかん》が あったら、放課後《ほうかご》 図書館《としょかん》へ 行《い》きませんか。 — Nếu có thời gian thì tan học cùng ra thư viện nhé?
6. **〜てもいい** `[Mới]`
   - **Công thức:** `V-て + もいい（ですか）`
   - **Dùng để:** Dùng để xin phép làm gì đó hoặc báo cho người khác biết là được phép làm.
   - **Ví dụ 1:** すみません、教室《きょうしつ》の 窓《まど》を 開《あ》けてもいいですか。 — Xin lỗi, em mở cửa sổ lớp học được không ạ?
   - **Ví dụ 2:** この 辞書《じしょ》を 借《か》りてもいいですよ。 — Cậu mượn quyển từ điển này cũng được đấy.
7. **〜てはいけない** `[Mới]`
   - **Công thức:** `V-て + はいけない / はいけません`
   - **Dùng để:** Dùng để nêu điều bị cấm theo nội quy, tuyệt đối không được phép làm.
   - **Ví dụ 1:** 廊下《ろうか》や 階段《かいだん》を 走《はし》っては いけません。 — Không được chạy trên hành lang hay cầu thang.
   - **Ví dụ 2:** 図書館《としょかん》の 中《なか》で 大《おお》きい 声《こえ》で 話《はな》しては いけません。 — Không được nói chuyện to tiếng trong thư viện.
8. **〜てください** `[Mới]`
   - **Công thức:** `V-て + ください`
   - **Dùng để:** Dùng để nhờ vả, đề nghị hoặc hướng dẫn ai đó làm việc gì một cách lịch sự.
   - **Ví dụ 1:** ゆっくり 話《はな》してください。 — Cô nói chậm giúp em ạ.
   - **Ví dụ 2:** 十時《じゅうじ》までに 校庭《こうてい》に 集《あつ》まってください。 — Hãy tập trung ở sân trường trước 10 giờ.
9. **〜なければなりません** `[Mới]`
   - **Công thức:** `V-ない (bỏ い) + ければなりません`
   - **Dùng để:** Dùng để diễn tả việc bắt buộc phải làm theo quy định hoặc trách nhiệm.
   - **Ví dụ 1:** 明日《あした》までに 宿題《しゅくだい》を 職員室《しょくいんしつ》へ 出《だ》さなければなりません。 — Phải nộp bài tập tới phòng giáo viên trước ngày mai.
   - **Ví dụ 2:** 昇降口《しょうこうぐち》で 上履《うわば》きに 履《は》き替《か》えなければなりません。 — Phải đổi sang dép đi trong trường ở lối vào tủ giày.
10. **〜たほうがいい** `[Mới]`
   - **Công thức:** `V-た / V-ない + ほうがいい（です）`
   - **Dùng để:** Dùng để khuyên người khác nên làm hay không nên làm một việc nào đó.
   - **Ví dụ 1:** 分《わ》からないときは 職員室《しょくいんしつ》で 先生《せんせい》に 相談《そうだん》したほうがいいです。 — Khi không hiểu thì nên tới phòng giáo viên hỏi ý kiến thầy cô.
   - **Ví dụ 2:** 階段《かいだん》は 危《あぶ》ないから、走《はし》らないほうがいいよ。 — Cầu thang nguy hiểm đấy, đừng chạy thì hơn.
11. **〜と思う** `[Mới]`
   - **Công thức:** `Thể thường + と 思う / 思います`
   - **Dùng để:** Dùng để bày tỏ suy nghĩ, nhận xét hoặc phán đoán của bản thân ('tôi nghĩ là ...').
   - **Ví dụ 1:** 今日《きょう》の 試験《しけん》は 少《すこ》し 難《むずか》しいと 思《おも》います。 — Tôi nghĩ bài kiểm tra hôm nay hơi khó.
   - **Ví dụ 2:** 図書館《としょかん》の ほうが 静《しず》かだと 思《おも》うよ。 — Mình nghĩ ở thư viện yên tĩnh hơn đấy.
12. **〜と言いました** `[Mới]`
   - **Công thức:** `「Lời nói」 / Thể thường + と 言いました`
   - **Dùng để:** Dùng để tường thuật hoặc nhắc lại lời thầy cô, bạn bè đã nói.
   - **Ví dụ 1:** 先生《せんせい》は「明日《あした》、テストを します」と 言《い》いました。 — Cô giáo đã nói rằng 'Ngày mai sẽ làm bài kiểm tra'.
   - **Ví dụ 2:** レンさんは 午後《ごご》 体育館《たいいくかん》に 集《あつ》まると 言《い》いました。 — Ren đã nói là buổi chiều tập trung ở nhà thể chất.
13. **〜たい** `[Mới]`
   - **Công thức:** `V-ます (bỏ ます) + たい（です）`
   - **Dùng để:** Dùng để nói mong muốn của bản thân muốn làm một hành động nào đó.
   - **Ví dụ 1:** 昼休《ひるやす》みに 食堂《しょくどう》で カレーを 食《た》べたいです。 — Giờ nghỉ trưa tôi muốn ăn cà-ri ở nhà ăn.
   - **Ví dụ 2:** 放課後《ほうかご》、運動場《うんどうじょう》で サッカーを したいです。 — Sau giờ học tôi muốn chơi đá bóng ở sân vận động.
14. **〜たくない** `[Mới]`
   - **Công thức:** `V-ます (bỏ ます) + たくない（です）`
   - **Dùng để:** Dùng để nói bản thân không muốn làm hành động gì đó (phủ định của 〜たい).
   - **Ví dụ 1:** 学校《がっこう》に 遅刻《ちこく》したくないです。 — Tôi không muốn đi học muộn.
   - **Ví dụ 2:** テストで 悪《わる》い 点《てん》を 取《と》りたくないから、よく 復習《ふくしゅう》します。 — Vì không muốn bị điểm kém nên tôi ôn bài thật kỹ.
15. **〜ことができる** `[Mới]`
   - **Công thức:** `V-る + ことが できる / できます`
   - **Dùng để:** Dùng để diễn tả khả năng làm được việc gì đó hoặc điều kiện cho phép làm.
   - **Ví dụ 1:** 図書館《としょかん》で 辞書《じしょ》を 借《か》りることが できます。 — Ở thư viện có thể mượn từ điển.
   - **Ví dụ 2:** 私《わたし》は 日本語《にほんご》で 簡単《かんたん》な 質問《しつもん》を することが できます。 — Tôi có thể đặt câu hỏi đơn giản bằng tiếng Nhật.
16. **〜ながら** `[Mới]`
   - **Công thức:** `V₁-ます (bỏ ます) + ながら、V₂`
   - **Dùng để:** Dùng để diễn tả một người làm đồng thời hai hành động ('vừa V₁ vừa V₂').
   - **Ví dụ 1:** 先生《せんせい》の 話《はなし》を 聞《き》きながら、ノートに 書《か》きます。 — Tôi vừa nghe cô giảng vừa ghi vào vở.
   - **Ví dụ 2:** 校庭《こうてい》を 歩《ある》きながら、友達《ともだち》と 話《はな》しました。 — Tôi vừa đi bộ ở sân trường vừa nói chuyện với bạn.
17. **〜あとで** `[Mới]`
   - **Công thức:** `V-た / N の + あとで`
   - **Dùng để:** Dùng để nói hành động xảy ra sau khi việc trước hoặc sự kiện đó kết thúc.
   - **Ví dụ 1:** 授業《じゅぎょう》の 後《あと》で、職員室《しょくいんしつ》へ 行《い》きます。 — Sau giờ học tôi sẽ đến phòng giáo viên.
   - **Ví dụ 2:** 昼《ひる》ご飯《はん》を 食《た》べた 後《あと》で、校庭《こうてい》へ 出《で》ましょう。 — Sau khi ăn trưa xong mình ra sân trường nhé.
18. **〜まえに** `[Mới]`
   - **Công thức:** `V-る / N の + まえに`
   - **Dùng để:** Dùng để nói hành động cần làm trước khi một việc khác diễn ra.
   - **Ví dụ 1:** 教室《きょうしつ》に 入《はい》る 前《まえ》に、下駄箱《げたばこ》で 靴《くつ》を 履《は》き替《か》えます。 — Trước khi vào lớp, tôi đổi giày ở tủ giày.
   - **Ví dụ 2:** 試験《しけん》の 前《まえ》に 掲示板《けいじばん》を 確認《かくにん》してください。 — Trước kỳ thi hãy kiểm tra bảng thông báo nhé.
19. **〜てから** `[Mới]`
   - **Công thức:** `V₁-て + から、V₂`
   - **Dùng để:** Dùng để nhấn mạnh làm xong hẳn V₁ rồi tiếp theo mới làm V₂.
   - **Ví dụ 1:** 宿題《しゅくだい》を 出《だ》してから、食堂《しょくどう》へ 行《い》きます。 — Nộp bài tập xong rồi tôi mới xuống nhà ăn.
   - **Ví dụ 2:** よく 復習《ふくしゅう》してから、帰《かえ》りましょう。 — Ôn bài kỹ xong rồi mình hãy về.
20. **〜たり〜たり** `[Mới]`
   - **Công thức:** `V₁-たり、V₂-たり する / します`
   - **Dùng để:** Dùng để liệt kê hai hay nhiều hành động tiêu biểu diễn ra xen kẽ nhau.
   - **Ví dụ 1:** 放課後《ほうかご》は 図書館《としょかん》で 本《ほん》を 読《よ》んだり、宿題《しゅくだい》を したりします。 — Sau giờ học tôi lúc thì đọc sách ở thư viện, lúc thì làm bài tập.
   - **Ví dụ 2:** 昼休《ひるやす》みに 食堂《しょくどう》で ご飯《はん》を 食《た》べたり、校庭《こうてい》を 歩《ある》いたりします。 — Giờ nghỉ trưa tôi lúc ăn cơm ở nhà ăn, lúc đi dạo ở sân trường.
21. **Thể ます・て・た・ない (4 dạng động từ)** `[Mới]`
   - **Công thức:** `V-ます (lịch sự) · V-て (nối/nhờ) · V-た (quá khứ) · V-ない (phủ định)`
   - **Dùng để:** Dùng làm nền tảng để ghép toàn bộ 20 mẫu ngữ pháp ưu tiên trong giao tiếp.
   - **Ví dụ 1:** 書《か》きます → 書《か》いて (hãy viết) → 書《か》いた (đã viết) → 書《か》かない (không viết). — Nhóm I đuôi く đổi sang い→いて / いた / かない.
   - **Ví dụ 2:** 見《み》ます → 見《み》て (hãy xem) → 見《み》た (đã xem) → 見《み》ない (không xem). — Nhóm II bỏ る thêm thẳng ます / て / た / ない.
22. **Thể thường & thân mật (ふつう形)** `[Mới]`
   - **Công thức:** `V-る/た/ない · いA(bỏ です) · なA/N + だ/だった/じゃない`
   - **Dùng để:** Dùng khi nói chuyện thân mật với bạn bè và khi ghép trước ので・から・と思う・と言いました.
   - **Ví dụ 1:** 宿題《しゅくだい》を した？ — うん、もう 終《お》わったよ。 — Làm bài tập chưa? — Ừ, làm xong rồi.
   - **Ví dụ 2:** この テスト、簡単《かんたん》だと 思《おも》う？ — ううん、難《むずか》しいよ。 — Cậu thấy bài kiểm tra này dễ không? — Không, khó đấy.
23. **Rút gọn hội thoại: 〜てる・〜ちゃう・〜なきゃ** `[Mới]`
   - **Công thức:** `〜ている → 〜てる · 〜てしまう → 〜ちゃう · 〜なければならない → 〜なきゃ`
   - **Dùng để:** Dùng tự nhiên trong hội thoại thân mật hằng ngày thay cho dạng đầy đủ dài hơn.
   - **Ví dụ 1:** 図書館《としょかん》の 前《まえ》で 待《ま》ってるね。(＝待っている) — Tớ đang đợi trước thư viện nhé.
   - **Ví dụ 2:** 遅《おく》れちゃった！ 早《はや》く 行《い》かなきゃ。(＝遅れてしまった / 行かなければ) — Trễ mất rồi! Phải đi nhanh thôi.

#### 2.1.3. Bảng so sánh ngữ pháp dễ lẫn đã lập — Bài 1 (9 bảng)

##### ので / から — Phân biệt hai cách nêu lý do *(Neo dưới nhóm: 〜ので, 〜から)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜ので | V thường · いA + ので / なA・N + な + ので (cũng dùng ます/です + ので) | Giải thích nguyên nhân khách quan, xin phép lịch sự, xin lỗi thầy cô hoặc ở quầy dịch vụ. | Nghe mềm, nhẹ và khách quan hơn から. Lỗi hay sai: quên thêm な sau Danh từ/Tính từ な (✗ 雨ので → ✓ 雨なので). Không dùng để ra lệnh cứng. | バスが 遅《おそ》れたので、遅刻《ちこく》しました。 — Vì xe buýt bị trễ nên em đã đến muộn. |
| 〜から | V thường / ます + から · いA + から · なA/N + だ/です + から | Nêu lý do chủ quan của người nói, hoặc đặt trước lời mời (〜ましょう), nhờ vả (〜てください), lời khuyên (〜たほうがいい). | Nhấn mạnh chủ ý người nói, dùng tự nhiên khi trò chuyện bạn bè. Trước から dùng だ (✗ 暇なから → ✓ 暇だから). | テストが ありますから、図書館《としょかん》で 勉強《べんきょう》しましょう。 — Vì có bài kiểm tra nên mình cùng học ở thư viện nhé. |

##### けど / のに / ても — Đối chiếu, trái ngược và nhượng bộ *(Neo dưới nhóm: 〜けど, 〜のに, 〜ても)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜けど | V thường / ます + けど · いA + けど · なA/N + だ/です + けど | Nối hai vế tương phản nhẹ, hoặc mở lời mềm mại trước khi hỏi đường/nhờ giúp đỡ. | Thân mật, trung tính, không mang ý trách móc. Có thể đứng cuối câu bỏ lửng để lịch sự (職員室へ行きたいんですけど…). | 宿題《しゅくだい》を したけど、少《すこ》し 難《むずか》しかったです。 — Mình làm bài tập rồi nhưng hơi khó. |
| 〜のに | V thường · いA + のに / なA・N + な + のに | Kết quả xảy ra trái hẳn với điều đáng lẽ phải có ('vậy mà / thế mà...'). | Mang sắc thái tiếc nuối, ngạc nhiên hoặc bực nhẹ. Lỗi hay sai: quên な sau なA/N (✗ テストなのに → ✓ テストなのに), và không dùng vế sau để rủ rê/mệnh lệnh. | 早《はや》く 起《お》きたのに、電車《でんしゃ》に 遅《おく》れました。 — Vậy mà dậy sớm rồi vẫn bị trễ tàu. |
| 〜ても | V-て + も · いA (bỏ い) + くても · なA/N + でも | Giả định tình huống khó khăn ('dù cho ... đi nữa thì vẫn ...'). | Nói về giả định chưa xảy ra hoặc điều kiện bất chấp, khác hẳn のに (chuyện đã xảy ra ngoài ý muốn). | 雨《あめ》が 降《ふ》っても、校庭《こうてい》で 練習《れんしゅう》します。 — Dù trời có mưa thì vẫn tập ở sân trường. |

##### たら / ば / と / なら — Bốn mẫu điều kiện 'Nếu / Khi' *(Neo dưới nhóm: 〜たら, 〜ば, 〜と, 〜なら)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜たら | V-た / いA-かった / なA・N-だった + ら | Điều kiện phổ biến nhất trong hội thoại, hoặc chỉ trình tự 'sau khi X xong thì làm Y'. | Đa năng nhất: vế sau thoải mái dùng nhờ vả (〜てください), rủ rê (〜ましょう), mong muốn (〜たい). Không đặt ý chí trước たら. | 学校《がっこう》に 着《つ》いたら、職員室《しょくいんしつ》へ 行《い》ってください。 — Khi đến trường rồi thì hãy vào phòng giáo viên nhé. |
| 〜ば | V cột え + ば (行く→行けば / 食べる→食べれば) · いA→ければ · Nなら | Nêu điều kiện lý thuyết, quy luật chung, hoặc cụm khuyên tiếc nuối 〜ばよかった. | Nếu vế trước là động từ hành động thì vế sau hạn chế dùng câu nhờ vả/rủ rê trực tiếp (ưu tiên 〜たら khi nói chuyện). | 毎日《まいにち》 練習《れんしゅう》すれば、上手《じょうず》に なります。 — Nếu luyện tập mỗi ngày thì sẽ giỏi lên. |
| 〜と | V-る / V-ない + と · いA + と · なA/N + だと | Kết quả tất yếu, tự nhiên, chỉ đường (rẽ là thấy...) hoặc thao tác máy móc. | CẤM dùng mệnh lệnh, nhờ vả, ý muốn hay rủ rê ở vế sau (✗ まっすぐ行くと行ってください → ✓ 行ったら〜). | この 廊下《ろうか》を まっすぐ 行《い》くと、図書館《としょかん》が あります。 — Cứ đi thẳng hành lang này là thấy thư viện. |
| 〜なら | N / V thường / いA / なA + なら | Bắt lấy chủ đề người đối diện vừa nhắc để gợi ý, khuyên nhủ ('nếu nói về việc đó thì...'). | Thứ tự thời gian ngược với たら: ở なら, việc ở vế sau xảy ra TRƯỚC hoặc song song với vế trước (cần chuẩn bị trước khi đi). | 辞書《じしょ》を 借《か》りたいなら、図書館《としょかん》が いいですよ。 — Nếu cậu muốn mượn từ điển thì thư viện là ổn đấy. |

##### てもいい / てはいけない / なければなりません / たほうがいい — Xin phép, Cấm, Bắt buộc, Khuyên *(Neo dưới nhóm: 〜てもいい, 〜てはいけない, 〜なければなりません, 〜たほうがいい, 〜なくてもいいです, 〜ないほうがいいです, 〜なきゃ)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜てもいい | V-て + もいい(ですか) · いA→くてもいい · なA/N + でもいい | Xin phép thầy cô/người quản lý hoặc cho phép ai đó làm gì. | Hỏi ý kiến cho phép (khác 〜てください là nhờ người khác làm cho mình). Trả lời từ chối lịch sự tránh nói thẳng てはいけません mà nói すみません、ちょっと… | 保健室《ほけんしつ》で 休《やす》んでもいいですか。 — Em nghỉ ở phòng y tế một lát được không ạ? |
| 〜てはいけない | V-て + はいけない / はいけません (thân mật: 〜ちゃだめ / 〜ちゃいけない) | Nêu quy định cấm đoán của trường học, bệnh viện, ký túc xá, tàu điện. | Mạnh và dứt khoát (cấm hẳn). Không dùng để từ chối bạn bè thân thiết vì nghe nặng nề. | 廊下《ろうか》を 走《はし》っては いけません。 — Không được chạy ở hành lang. |
| 〜なければなりません | V-ない (bỏ い) + ければなりません (thân mật: 〜なきゃ) | Nêu việc bắt buộc phải làm theo nội quy, hạn chót hoặc nghĩa vụ. | Phủ định của bắt buộc là 〜なくてもいい (không cần phải làm), KHÔNG phải てはいけない (cấm làm). | 明日《あした》までに 宿題《しゅくだい》を 出《だ》さなければなりません。 — Phải nộp bài tập về nhà trước ngày mai. |
| 〜たほうがいい | V-た + ほうがいい (nên làm) · V-ない + ほうがいい (không nên làm) | Khuyên bạn bè hoặc người nghe chọn phương án tốt hơn. | Lỗi hay sai nhất: dùng V-る trước ほうがいい (✗ 行くほうがいい → ✓ 行ったほうがいい). Khi phủ định giữ nguyên V-ない (行かないほうがいい). | 分《わ》からないときは 先生《せんせい》に 聞《き》いたほうがいいですよ。 — Khi không hiểu thì nên hỏi thầy/cô đấy. |

##### 〜と思う / 〜と言いました / 〜と聞きました — Ý kiến và Tường thuật *(Neo dưới nhóm: 〜と思います, 〜と言いました, 〜と言っていました, 〜と言います, 〜って, 〜と聞きました, 〜と言われました)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜と思う | V thường / いA + と思う · なA/N + だと + 思う (đang nghĩ: 思っています) | Nêu nhận xét, dự đoán hoặc quan điểm cá nhân của chính mình. | Lỗi hay sai: quên だ sau なA/N (✗ 簡単と思う → ✓ 簡単だと思う). Nếu nói về suy nghĩ của người khác thì dùng 思っています. | 今度《こんど》の テストは 難《むずか》しいと 思《おも》います。 — Tôi nghĩ bài kiểm tra lần này khó. |
| 〜と言いました | 「Trích dẫn nguyên văn」 / Thể thường (なA・N + だ) + と 言いました | Thuật lại chính xác lời thầy cô, bác sĩ hoặc bạn bè đã dặn. | Khi trích dẫn trực tiếp trong ngoặc 「…」 giữ nguyên thể lịch sự (「提出してください」と言いました); khi thuật gián tiếp đổi sang thể thường. | 先生《せんせい》は「明日《あした》、提出《ていしゅつ》してください」と 言《い》いました。 — Cô giáo đã nói là 'Ngày mai hãy nộp nhé'. |

##### 〜たい / 〜たくない / 〜がほしい — Mong muốn làm gì vs Muốn có vật gì *(Neo dưới nhóm: 〜たい, 〜たくない, 〜がほしいです)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜たい / 〜たくない | V-ます (bỏ ます) + たい / たくない (chia như Tính từ い) | Diễn tả hành động bản thân muốn làm hoặc không muốn làm. | Chỉ dùng cho ngôi thứ nhất ('tôi') và câu hỏi trực tiếp ('bạn có muốn không?'). Tân ngữ dùng を hoặc が đều được (カレーを食べたい / カレーが食べたい). | 食堂《しょくどう》で カレーを 食《た》べたいけど、遅刻《ちこく》したくないです。 — Mình muốn ăn cà-ri ở nhà ăn nhưng không muốn đi muộn. |
| 〜がほしい | Danh từ (đồ vật) + が ほしい(です) · phủ định: ほしくない | Muốn sở hữu, muốn có một đồ vật hoặc người/thời gian nào đó. | Không gắn động từ trước ほしい để nói mình muốn làm (muốn làm dùng 〜たい; chỉ gắn V-てほしい khi mong NGƯỜI KHÁC làm cho mình). | 新《あたら》しい 辞書《じしょ》が ほしいです。 — Tôi muốn có một quyển từ điển mới. |

##### てから / あとで / まえに — Phân biệt trình tự thời gian Trước – Sau *(Neo dưới nhóm: 〜てから, 〜あとで, 〜まえに, 〜前, 〜後)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜てから | V₁-て + から、V₂ | Làm xong dứt điểm bước 1 rồi ngay tiếp theo mới làm bước 2. | Nhấn mạnh thứ tự bắt buộc liền mạch (chỉ nối 2 động từ, không dùng trực tiếp với danh từ như Nのてから). | 靴《くつ》を 履《は》き替《か》えてから、教室《きょうしつ》へ 入《はい》ります。 — Đổi dép trong trường xong rồi mới vào phòng học. |
| 〜あとで | V-た + あとで / Danh từ + の + あとで | Nêu mốc thời gian sau khi sự việc/tiết học kết thúc thì làm việc tiếp theo. | Linh hoạt hơn てから vì đi được trực tiếp với Danh từ (授業の後で) và động từ chia quá khứ V-た (không dùng V-るあとで). | 授業《じゅぎょう》の 後《あと》で、職員室《しょくいんしつ》へ 行《い》きます。 — Sau giờ học tôi sẽ đến phòng giáo viên. |
| 〜まえに | V-る + まえに / Danh từ + の + まえに / Khoảng thời gian + まえに | Làm việc này TRƯỚC khi sự việc kia diễn ra. | Lỗi hay sai nhất: chia quá khứ trước まえに. Dù cả câu ở quá khứ, động từ trước まえに LUÔN là nguyên mẫu V-る (寝る前に寝ました ✗ → 寝る前に飲みました ✓). | 授業《じゅぎょう》が 始《はじ》まる 前《まえ》に、掲示板《けいじばん》を 見《み》ます。 — Trước khi tiết học bắt đầu, tôi xem bảng thông báo. |

##### は / が — Phân biệt Chủ đề câu và Chủ ngữ nhấn mạnh *(Neo dưới nhóm: Phân biệt は và が, は — nêu chủ đề, が — chủ ngữ)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜は | Chủ đề đã biết + は + Thông tin mới / nhận xét / đối chiếu | Giới thiệu chủ đề câu chuyện, nói về bản thân, hoặc đối chiếu A thế này còn B thế kia. | Trọng tâm người nghe chú ý nằm Ở SAU は. Từ để hỏi (誰・何・どこ) KHÔNG đứng trước は (✗ 誰は来ますか). | 図書館《としょかん》は 二階《にかい》に あります。 — Thư viện (cái đang hỏi) thì ở tầng 2. |
| 〜が | Chủ thể mới / Từ để hỏi + が + Vị ngữ (あります・います・できます・好き・痛い) | Báo tin mới vừa thấy, hỏi bằng từ để hỏi (誰が…), hoặc đứng trước tính từ/năng lực/tồn tại. | Trọng tâm nằm Ở TRƯỚC が (chỉ đích danh ai/cái gì). Bắt buộc dùng が với あります・います・わかります・できます・ほしい・好き. | あそこに 先生《せんせい》が いますよ。 — Ở đằng kia có thầy/cô giáo kìa. |

##### に / で / へ — Phân biệt ba trợ từ chỉ nơi chốn và hướng *(Neo dưới nhóm: Trợ từ に, Trợ từ で, Trợ từ へ, に — nơi tồn tại, で — nơi hành động, へ — hướng di chuyển)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜に | Nơi + に (います / あります / 住む / 入る / 座る / 並ぶ / 着く) | Chỉ vị trí tồn tại của người/vật, điểm dừng lại (ngồi vào, cất vào) hoặc mốc thời gian cụ thể. | Không dùng に cho nơi diễn ra hành động học, ăn, chạy, nói chuyện (✗ 教室に勉強します → ✓ 教室で勉強します). | 靴《くつ》を 下駄箱《げたばこ》に 入《い》れます。 — Tôi cất giày vào tủ giày. |
| 〜で | Nơi + で + V hành động · Phương tiện/Dụng cụ/Ngôn ngữ + で | Chỉ không gian diễn ra hành động (học ở thư viện, ăn ở nhà ăn) hoặc phương tiện/dụng cụ. | Đi với động từ hành động tích cực; đồng thời dùng để chỉ phương tiện (バスで行く) hoặc dụng cụ (ペンで書く). | 食堂《しょくどう》で 昼《ひる》ご飯《はん》を 食《た》べます。 — Tôi ăn cơm trưa ở nhà ăn. |
| 〜へ | Địa điểm + へ (行きます / 来ます / 帰ります) | Chỉ phương hướng di chuyển hướng về một địa điểm. | Đọc là 'e' (không đọc 'he'). Chỉ dùng được với các động từ di chuyển có hướng; điểm tồn tại thì bắt buộc dùng に. | 朝《あさ》、校門《こうもん》へ 行《い》きます。 — Buổi sáng tôi đi về phía cổng trường. |

### Bài 2 — Konbini (コンビニ)

- **Từ vựng lõi mới (chưa trùng bài trước):** 104 mục (trong tổng số 125 từ lõi, 25 từ tham khảo).
- **Ngữ pháp Ưu tiên 1:** 8 mẫu (trên tổng 14 mẫu của bài).
- **Bảng so sánh ngữ pháp dễ lẫn đã lập:** 5 bảng.

#### 2.2.1. Toàn bộ Từ vựng mở rộng mới — Bài 2 (104 mục)

| STT | Nhóm chủ đề | Tiếng Nhật | Cách đọc | Nghĩa Việt | Loại | Nhãn | Ví dụ |
|---:|---|---|---|---|---|---|---|
| 1 | Danh từ | コンビニ | コンビニ | cửa hàng tiện lợi | Danh từ | Mới | コンビニへ 行《い》きます。 — Tôi đi đến cửa hàng tiện lợi. |
| 2 | Danh từ | レジ | レジ | quầy thu ngân | Danh từ | Mới | レジは 入口《いりぐち》の 近《ちか》くです。 — Quầy thu ngân ở gần lối vào. |
| 3 | Danh từ | 袋 | ふくろ | túi đựng đồ | Danh từ | Mới | 袋《ふくろ》を ください。 — Cho tôi một cái túi. |
| 4 | Danh từ | 弁当 | べんとう | cơm hộp | Danh từ | Mới | コンビニで 弁当《べんとう》を 買《か》います。 — Tôi mua cơm hộp ở konbini. |
| 5 | Danh từ | おにぎり | おにぎり | cơm nắm | Danh từ | Mới | おにぎりを 買《か》います。 — Tôi mua cơm nắm. |
| 6 | Danh từ | パン | パン | bánh mì | Danh từ | Mới | パンを 一《ひと》つ ください。 — Cho tôi một cái bánh mì. |
| 7 | Danh từ | 飲み物 | のみもの | đồ uống / thức uống | Danh từ | Mới | 冷蔵庫《れいぞうこ》の 中《なか》から 冷《つめ》たい 飲《の》み物《もの》を 選《えら》びます。 — Tôi chọn đồ uống lạnh từ trong tủ lạnh. |
| 8 | Danh từ | お茶 | おちゃ | trà | Danh từ | Mới | お茶《ちゃ》を 飲《の》みます。 — Tôi uống trà. |
| 9 | Danh từ | コーヒー | コーヒー | cà phê | Danh từ | Mới | 朝《あさ》、コーヒーを 飲《の》みます。 — Buổi sáng, tôi uống cà phê. |
| 10 | Danh từ | 牛乳 | ぎゅうにゅう | sữa | Danh từ | Mới | 牛乳《ぎゅうにゅう》を 飲《の》みます。 — Tôi uống sữa. |
| 11 | Danh từ | 卵 | たまご | trứng | Danh từ | Mới | 卵《たまご》を 食《た》べます。 — Tôi ăn trứng. |
| 12 | Danh từ | 肉 | にく | thịt (nói chung) | Danh từ | Mới | 晩ご飯《ばんごはん》のために 豚肉《ぶたにく》と 鶏肉《とりにく》を 買《か》います。 — Tôi mua thịt heo và thịt gà cho bữa tối. |
| 13 | Danh từ | 魚 | さかな | Cá | Danh từ | Mới | 今日《きょう》の 夕食《ゆうしょく》に 焼《や》き魚《ざかな》の 弁当《べんとう》を 買《か》いました。 — Tôi đã mua hộp cơm cá nướng cho bữa tối hôm nay. |
| 14 | Danh từ | 野菜 | やさい | Rau củ | Danh từ | Mới | コンビニの 野菜《やさい》サラダは 手軽《てがる》で 便利《べんり》です。 — Salad rau ở konbini rất tiện lợi và nhanh gọn. |
| 15 | Danh từ | 果物 | くだもの | Hoa quả, trái cây | Danh từ | Mới | デザートに カットされた 果物《くだもの》を 一《ひと》つ 買《か》います。 — Tôi mua một hộp trái cây cắt sẵn để tráng miệng. |
| 16 | Danh từ | 菓子 | かし | bánh kẹo | Danh từ | Mới | 棚《たな》に お菓子《かし》が 並《なら》んでいます。 — Bánh kẹo được bày trên kệ. |
| 17 | Danh từ | 電池 | でんち | pin | Danh từ | Mới | 電池《でんち》を 買《か》います。 — Tôi mua pin. |
| 18 | Danh từ | 傘 | かさ | ô / dù | Danh từ | Mới | 傘《かさ》は ありますか。 — Có ô không ạ? |
| 19 | Danh từ | 切手 | きって | Con tem | Danh từ | Mới | はがきを 出《だ》したいので、レジで 切手《きって》を 一枚《いちまい》 買《か》いました。 — Vì muốn gửi bưu thiếp nên tôi mua một con tem ở quầy thu ngân. |
| 20 | Danh từ | 封筒 | ふうとう | phong bì | Danh từ | Mới | 文房具《ぶんぼうぐ》の 棚《たな》で 白《しろ》い 封筒《ふうとう》を 見《み》つけました。 — Tôi tìm thấy phong bì trắng trên kệ văn phòng phẩm. |
| 21 | Danh từ | コピー機 | コピーき | máy photocopy / máy in đa năng | Danh từ | Mới | 入口《いりぐち》の そばに コピー機《き》が あります。 — Gần lối vào có máy photocopy. |
| 22 | Danh từ | 入口 | いりぐち | lối vào | Danh từ | Mới | 入口《いりぐち》は ここです。 — Lối vào ở đây. |
| 23 | Danh từ | 出口 | でぐち | lối ra | Danh từ | Mới | 出口《でぐち》は あそこです。 — Lối ra ở đằng kia. |
| 24 | Danh từ | 値段 | ねだん | giá tiền | Danh từ | Mới | 値札《ねふだ》を 見《み》て 税込《ぜいこみ》の 値段《ねだん》を 確認《かくにん》します。 — Tôi nhìn nhãn giá để kiểm tra giá đã bao gồm thuế. |
| 25 | Danh từ | 税込 | ぜいこみ | đã bao gồm thuế | Danh từ | Mới | この 弁当《べんとう》は 税込《ぜいこみ》 五百円《ごひゃくえん》です。 — Hộp cơm này giá 500 yên đã gồm thuế. |
| 26 | Danh từ | 割引 | わりびき | giảm giá (theo phần) | Danh từ | Mới | 夕方《ゆうがた》に なると パンや 弁当《べんとう》の 割引《わりびき》シールが 貼《は》られます。 — Đến chiều tối là bánh mì và cơm hộp được dán tem giảm giá. |
| 27 | Danh từ | ポイント | ポイント | điểm tích lũy (thẻ điểm) | Danh từ | Mới | ポイントカードは ありますか。 — Bạn có thẻ điểm không? |
| 28 | Danh từ | 現金 | げんきん | tiền mặt | Danh từ | Mới | 現金《げんきん》で 払《はら》います。 — Tôi trả bằng tiền mặt. |
| 29 | Danh từ | カード | カード | thẻ (thẻ ngân hàng / thẻ thanh toán) | Danh từ | Mới | カードで 払《はら》います。 — Tôi trả bằng thẻ. |
| 30 | Danh từ | レシート | レシート | hóa đơn / biên lai mua hàng | Danh từ | Mới | 家計簿《かけいぼ》を つけるので レシートを ください。 — Vì tôi ghi sổ chi tiêu nên cho tôi xin hóa đơn ạ. |
| 31 | Danh từ | お釣り | おつり | tiền thừa / tiền thối lại | Danh từ | Mới | お釣《つ》りは 七百六十円《ななひゃくろくじゅうえん》です。 — Tiền thừa là 760 yên. |
| 32 | Danh từ | 温め | あたため | sự hâm nóng | Danh từ | Mới | お会計《かいけい》の 時《とき》に 温《あたた》めを お願《ねが》いします。 — Lúc thanh toán nhờ nhân viên hâm nóng giúp. |
| 33 | Danh từ | 箸 | はし | đũa | Danh từ | Mới | 弁当《べんとう》を 二《ふた》つ 買《か》ったので、お箸《はし》を 二膳《にぜん》 お願《ねが》いします。 — Tôi mua hai hộp cơm nên cho tôi hai đôi đũa nhé. |
| 34 | Danh từ | スプーン | スプーン | Cái thìa, cái muỗng | Danh từ | Mới | プリンと カレーを 買《か》うとき スプーンを つけてもらいます。 — Khi mua bánh flan và cà ri tôi được bỏ kèm thìa. |
| 35 | Danh từ | ストロー | ストロー | ống hút | Danh từ | Mới | コーヒーに ストローを つけますか。 — Bạn có lấy ống hút cho cà phê không? |
| 36 | Danh từ | 氷 | こおり | đá lạnh | Danh từ | Mới | 氷《こおり》入《い》りの カップを 買《か》いました。 — Tôi đã mua cốc có đá lạnh. |
| 37 | Danh từ | 冷蔵庫 | れいぞうこ | Tủ lạnh | Danh từ | Mới | コンビニの 冷蔵庫《れいぞうこ》には お茶《ちゃ》や 牛乳《ぎゅうにゅう》が ぎっしり 並《なら》んでいます。 — Trong tủ lạnh của konbini xếp đầy trà và sữa tươi. |
| 38 | Danh từ | 棚 | たな | kệ hàng | Danh từ | Mới | パンは 一番《いちばん》 上《うえ》の 棚《たな》に あります。 — Bánh mì nằm ở kệ trên cùng. |
| 39 | Danh từ | 商品 | しょうひん | sản phẩm / hàng hóa | Danh từ | Mới | 新《あたら》しい 商品《しょうひん》が 多《おお》いです。 — Có nhiều sản phẩm mới. |
| 40 | Danh từ | 売り場 | うりば | quầy bán / khu bán hàng | Danh từ | Mới | 飲《の》み物《もの》の 売《う》り場《ば》は 奥《おく》です。 — Quầy đồ uống ở phía trong. |
| 41 | Danh từ | 店員 | てんいん | nhân viên cửa hàng | Danh từ | Mới | 店員《てんいん》に 聞《き》きます。 — Tôi hỏi nhân viên cửa hàng. |
| 42 | Danh từ | 客 | きゃく | khách hàng | Danh từ | Mới | 昼休《ひるやす》みの コンビニは 会社員《かいしゃいん》の お客《きゃく》さんで 混《こ》みます。 — Giờ nghỉ trưa ở konbini rất đông khách là nhân viên văn phòng. |
| 43 | Danh từ | 会計 | かいけい | thanh toán / tính tiền | Danh từ | Mới | 電子《でんし》マネーで ピッと 会計《かいけい》を 済《す》ませました。 — Tôi thanh toán xong cái tít bằng tiền điện tử. |
| 44 | Danh từ | 支払い | しはらい | việc chi trả / thanh toán | Danh từ | Mới | お支払《しはら》いは カードでも できます。 — Việc thanh toán cũng có thể dùng thẻ. |
| 45 | Danh từ | 注文 | ちゅうもん | việc gọi món / đơn gọi | Danh từ | Mới | レジの 横《よこ》で ホットの カフェラテを 一杯《いっぱい》 注文《ちゅうもん》しました。 — Tôi gọi một ly cà phê sữa nóng ngay cạnh quầy thu ngân. |
| 46 | Danh từ | 予約 | よやく | đặt trước (bento, vé, hàng) | Danh từ | Mới | クリスマスケーキを コンビニで 予約《よやく》しました。 — Tôi đã đặt trước bánh Giáng sinh ở cửa hàng tiện lợi. |
| 47 | Danh từ | 配達 | はいたつ | giao hàng | Danh từ | Mới | ネットショッピングの 荷物《にもつ》を 近所《きんじょ》の コンビニで 受《う》け取《と》れます。 — Đồ đặt online có thể nhận gửi tại konbini gần nhà. |
| 48 | Danh từ | 荷物 | にもつ | Hành lý, bưu phẩm | Danh từ | Mới | コンビニから 実家《じっか》へ 小《ちい》さい 荷物《にもつ》を 送《おく》りました。 — Tôi gửi một kiện hàng nhỏ về quê từ cửa hàng tiện lợi. |
| 49 | Danh từ | 宅配便 | たくはいびん | dịch vụ giao hàng tận nơi | Danh từ | Mới | コンビニから 宅配便《たくはいびん》を 送《おく》ります。 — Tôi gửi chuyển phát nhanh từ konbini. |
| 50 | Danh từ | ATM | ATM | Máy rút tiền tự động | Danh từ | Mới | 現金《げんきん》が 足《た》りないときは 店《みせ》の ATMで 引《ひ》き出《だ》せます。 — Khi thiếu tiền mặt có thể rút ngay tại máy ATM trong cửa hàng. |
| 51 | Danh từ | おでん | おでん | món hầm oden (bán cạnh quầy) | Danh từ | Mới | 寒《さむ》い 日《ひ》は レジ横《よこ》の おでんを 買《か》います。 — Ngày lạnh tôi mua oden ở cạnh quầy thu ngân. |
| 52 | Danh từ | 肉まん | にくまん | bánh bao nhân thịt (tủ hấp) | Danh từ | Mới | コンビニの 肉《にく》まんを 一《ひと》つ ください。 — Cho tôi một cái bánh bao nhân thịt. |
| 53 | Danh từ | ポイントカード | ポイントカード | thẻ tích điểm | Danh từ | Mới | ポイントカードを お持《も》ちですか。 — Quý khách có mang thẻ tích điểm không ạ? |
| 54 | Danh từ | レジ袋 | レジぶくろ | túi ni-lông tính tiền | Danh từ | Mới | レジ袋《ぶくろ》は いりません。 — Tôi không cần túi ni-lông đâu. |
| 55 | Danh từ | 割り箸 | わりばし | đũa dùng một lần | Danh từ | Mới | お弁当《べんとう》に 割《わ》り箸《ばし》を 一《いっ》本《ぽん》 つけてください。 — Cho tôi xin thêm một đôi đũa kèm cơm hộp. |
| 56 | Danh từ | おしぼり | おしぼり | khăn ướt lau tay | Danh từ | Mới | 店員《てんいん》が おしぼりを 渡《わた》してくれました。 — Nhân viên đã đưa cho tôi khăn ướt. |
| 57 | Danh từ | 賞味期限 | しょうみきげん | hạn sử dụng (ngon nhất) | Danh từ | Mới · N4 | 買《か》う 前《まえ》に 賞味期限《しょうみきげん》を 見《み》ます。 — Trước khi mua tôi xem hạn sử dụng. |
| 58 | Danh từ | 電子マネー | でんしマネー | tiền điện tử / thanh toán thẻ IC | Danh từ | Mới · N4 | 電子《でんし》マネーで 払《はら》ってもいいですか。 — Tôi trả bằng tiền điện tử được không ạ? |
| 59 | Danh từ | 公共料金 | こうきょうりょうきん | tiền điện nước ga (hóa đơn dịch vụ công) | Danh từ | Mới · N4 | コンビニの レジで 公共料金《こうきょうりょうきん》を 払《はら》います。 — Tôi đóng tiền điện nước ở quầy thu ngân cửa hàng tiện lợi. |
| 60 | Danh từ | 電子レンジ | でんしレンジ | lò vi sóng | Danh từ | Mới | 店員《てんいん》さんが 電子《でんし》レンジで お弁当《べんとう》を 温《あたた》めてくれます。 — Nhân viên hâm nóng hộp cơm giúp tôi bằng lò vi sóng. |
| 61 | Danh từ | セルフレジ | セルフレジ | quầy tự thanh toán | Danh từ | Mới | 混《こ》んでいるときは セルフレジを 使《つか》うと 早《はや》いです。 — Lúc đông khách dùng quầy tự thanh toán rất nhanh. |
| 62 | Danh từ | カップ麺 | カップめん | mì ly / mì cốc ăn liền | Danh từ | Mới | 時間《じかん》が ない 夜《よる》は カップ麺《めん》と おにぎりを 買《か》います。 — Tối nào không có thời gian tôi mua mì ly và cơm nắm. |
| 63 | Danh từ | からあげ | からあげ | gà rán (quầy đồ nóng konbini) | Danh từ | Mới | レジの 横《よこ》にある あつあつの からあげを 一《ひと》つ ください。 — Cho tôi một phần gà rán nóng cạnh quầy thu ngân ạ. |
| 64 | Danh từ | 新発売 | しんはつばい | sản phẩm mới mở bán | Danh từ | Mới · N4 | 毎週《まいしゅう》 火曜日《かようび》に 新発売《しんはつばい》の スイーツが 並《なら》びます。 — Thứ Ba hàng tuần có bánh ngọt mới mở bán xếp trên kệ. |
| 65 | Danh từ | 消費期限 | しょうひきげん | hạn sử dụng (đồ tươi ăn ngay) | Danh từ | Mới · N4 | 弁当《べんとう》を 買《か》う 前《まえ》に 消費期限《しょうひきげん》を チェックします。 — Trước khi mua cơm hộp tôi kiểm tra kỹ hạn sử dụng. |
| 66 | Danh từ | マイバッグ | マイバッグ | túi cá nhân đi mua đồ | Danh từ | Mới | エコのため 毎日《まいにち》 マイバッグを カバンに 入《い》れています。 — Để bảo vệ môi trường ngày nào tôi cũng để sẵn túi cá nhân trong cặp. |
| 67 | Danh từ | ホットスナック | ホットスナック | đồ ăn nhẹ chiên nóng tại quầy | Danh từ | Mới | 夕方《ゆうがた》は レジ前《まえ》の ホットスナックが とても おいしそうです。 — Chiều tối quầy đồ chiên nóng trước thu ngân trông ngon ghê. |
| 68 | Tính từ | にぎやかな | にぎやか | nhộn nhịp / đông vui | Tính từ | Mới | 朝《あさ》の 駅《えき》ナカ コンビニは 通勤客《つうきんきゃく》で とても にぎやかです。 — Cửa hàng tiện lợi trong ga buổi sáng rất nhộn nhịp khách đi làm. |
| 69 | Tính từ | 冷たい | つめたい | Lạnh, mát lạnh (đồ ăn, nước uống, tay chân) | Tính từ | Mới | 夏《なつ》は 氷《こおり》カップを 買《か》って 冷《つめ》たい アイスコーヒーを 作《つく》ります。 — Mùa hè tôi mua cốc đá để pha cà phê đá mát lạnh. |
| 70 | Tính từ | 甘い | あまい | Ngọt | Tính từ | Mới | 疲《つか》れた ときは 甘《あま》い チョコレートと プリンを 買《か》って 帰《かえ》ります。 — Lúc mệt tôi hay mua sô-cô-la ngọt và bánh flan mang về. |
| 71 | Tính từ | 辛い | からい | Cay; mặn nồng | Tính từ | Mới | レジ横《よこ》の ピリ辛《から》 チキンは おやつに ぴったりです。 — Gà rán hơi cay ở quầy thu ngân rất hợp ăn vặt. |
| 72 | Tính từ | 美味しい | おいしい | ngon | Tính từ | Mới | 温《あたた》めてもらった おでんは 大根《だいこん》まで 美味《おい》しいです。 — Món oden được hâm nóng ngon đến tận miếng củ cải. |
| 73 | Trạng từ | すぐ | すぐ | ngay lập tức | Trạng từ | Mới | 寮《りょう》の すぐ 近《ちか》くの コンビニで 毎日《まいにち》 パンを 買《か》います。 — Tôi mua bánh mì mỗi ngày ở konbini ngay gần ký túc xá. |
| 74 | Trạng từ | もう | もう | đã ... rồi / nữa | Trạng từ | Mới | 夜《よる》 遅《おそ》いので、限定《げんてい》の 弁当《べんとう》は もう 売《う》り切《き》れました。 — Vì khuya rồi nên cơm hộp giới hạn đã bán hết rồi. |
| 75 | Trạng từ | まだ | まだ | vẫn còn / vẫn chưa | Trạng từ | Mới | 午前《ごぜん》中《ちゅう》なので パンの 種類《しゅるい》が まだ たくさん あります。 — Đang buổi sáng nên vẫn còn nhiều loại bánh mì. |
| 76 | Trạng từ | 時々 | ときどき | thỉnh thoảng | Trạng từ | Mới | 時々《ときどき》、レジの前《まえ》で 新作《しんさく》の アイスを 買《か》います。 — Thỉnh thoảng tôi mua kem vị mới ngay trước quầy thu ngân. |
| 77 | Trạng từ | 全部 | ぜんぶ | tất cả / tổng cộng | Trạng từ | Mới | 全部《ぜんぶ》で いくらですか。 — Tổng cộng là bao nhiêu tiền? |
| 78 | Trạng từ | たくさん | たくさん | Nhiều | Trạng từ | Mới | 棚《たな》に お菓子《かし》や カップ麺《めん》が たくさん 並《なら》んでいます。 — Trên kệ bày rất nhiều bánh kẹo và mì ly. |
| 79 | Trạng từ | 一緒に | いっしょに | Cùng nhau, cùng | Trạng từ | Mới | 弁当《べんとう》と 飲《の》み物《もの》を 一緒《いっしょ》の 袋《ふくろ》に 入《い》れてください。 — Cho cơm hộp và nước uống vào cùng một túi giúp tôi nhé. |
| 80 | Trạng từ | 別々に | べつべつに | riêng rẽ / tách riêng | Trạng từ | Mới | 袋《ふくろ》は 別々《べつべつ》に 入《い》れてください。 — Xin hãy bỏ vào túi riêng. |
| 81 | Câu nói ngắn hay dùng | 袋は要りません | ふくろはいりません | tôi không cần túi | Câu nói | Mới | 袋《ふくろ》は 要《い》りません。そのまま 持《も》ちます。 — Tôi không cần túi, tôi cầm luôn. |
| 82 | Câu nói ngắn hay dùng | 温めてください | あたためてください | làm ơn hâm nóng giúp tôi | Câu nói | Mới | この お弁当《べんとう》を 温《あたた》めてください。 — Làm ơn hâm nóng hộp cơm này giúp tôi. |
| 83 | Câu nói ngắn hay dùng | 箸をください | はしをください | cho tôi xin đôi đũa | Câu nói | Mới | すみません、お箸《はし》を 一膳《いちぜん》 ください。 — Xin lỗi, cho tôi một đôi đũa. |
| 84 | Câu nói ngắn hay dùng | カードで払えますか | カードではらえますか | có trả bằng thẻ được không | Câu nói | Mới | すみません、カードで 払《はら》えますか。 — Xin lỗi, tôi có thể trả bằng thẻ không? |
| 85 | Câu nói ngắn hay dùng | 現金だけですか | げんきんだけですか | chỉ nhận tiền mặt thôi ạ | Câu nói | Mới | ここは 現金《げんきん》だけですか。 — Ở đây chỉ nhận tiền mặt thôi ạ? |
| 86 | Câu nói ngắn hay dùng | ポイントカードはありません | ポイントカードはありません | tôi không có thẻ tích điểm | Câu nói | Mới | すみません、ポイントカードは ありません。 — Xin lỗi, tôi không có thẻ tích điểm. |
| 87 | Câu nói ngắn hay dùng | レシートをください | レシートをください | cho tôi xin hóa đơn | Câu nói | Mới | すみません、レシートを ください。 — Xin lỗi, cho tôi xin hóa đơn. |
| 88 | Câu nói ngắn hay dùng | トイレはどこですか | トイレはどこですか | nhà vệ sinh ở đâu ạ | Câu nói | Mới | すみません、トイレは どこですか。 — Xin lỗi, nhà vệ sinh ở đâu ạ? |
| 89 | Câu nói ngắn hay dùng | コピーをしたいです | コピーをしたいです | tôi muốn photocopy | Câu nói | Mới | すみません、コピーを したいです。 — Xin lỗi, tôi muốn photo tài liệu. |
| 90 | Câu nói ngắn hay dùng | 荷物を送りたいです | にもつをおくりたいです | tôi muốn gửi hàng / bưu kiện | Câu nói | Mới | ここから 荷物《にもつ》を 送《おく》りたいです。 — Tôi muốn gửi hành lý từ đây. |
| 91 | Câu nói ngắn hay dùng | これはいくらですか | これはいくらですか | cái này bao nhiêu tiền | Câu nói | Mới | すみません、これは いくらですか。 — Xin lỗi, cái này bao nhiêu tiền ạ? |
| 92 | Câu nói ngắn hay dùng | 割引がありますか | わりびきがありますか | có giảm giá không ạ | Câu nói | Mới | この パンは 割引《わりびき》が ありますか。 — Bánh mì này có giảm giá không ạ? |
| 93 | Câu nói ngắn hay dùng | いらっしゃいませ | いらっしゃいませ | xin chào quý khách (nhân viên nói khi khách vào) | Câu nói | Mới | 店員《てんいん》は「いらっしゃいませ」と 言《い》います。 — Nhân viên nói: “Xin chào quý khách.” |
| 94 | Câu nói ngắn hay dùng | 袋はご利用ですか | ふくろはごりようですか | quý khách có dùng túi không ạ | Câu nói | Mới | 「袋《ふくろ》は ご利用《りよう》ですか。」 — Nhân viên hỏi: Quý khách có dùng túi không ạ? |
| 95 | Câu nói ngắn hay dùng | 温めますか | あたためますか | quý khách có hâm nóng không | Câu nói | Mới | 「お弁当《べんとう》は 温《あたた》めますか。」 — Nhân viên hỏi: Có hâm nóng cơm hộp không ạ? |
| 96 | Câu nói ngắn hay dùng | ポイントカードはお持ちですか | ポイントカードはおもちですか | quý khách có mang thẻ tích điểm không | Câu nói | Mới | 「ポイントカードは お持《も》ちですか。」 — Nhân viên hỏi: Quý khách có mang thẻ điểm không ạ? |
| 97 | Câu nói ngắn hay dùng | 少々お待ちください | しょうしょうおまちください | Xin vui lòng đợi một chút | Câu nói | Mới | 店員《てんいん》が 弁当《べんとう》を 温《あたた》めながら「少々《しょうしょう》 お待《ま》ちください」と 言《い》いました。 — Nhân viên vừa hâm cơm vừa nói ‘Xin quý khách vui lòng đợi chút ạ’. |
| 98 | Câu nói ngắn hay dùng | ありがとうございました | ありがとうございました | xin cảm ơn quý khách | Câu nói | Mới | レジを 終《お》えると「ありがとうございました」と 笑顔《えがお》で 言《い》われます。 — Thanh toán xong nhân viên tươi cười nói ‘Xin cảm ơn quý khách’. |
| 99 | Câu nói ngắn hay dùng | 袋はいりません | ふくろはいりません | Tôi không cần túi đựng đâu. | Câu nói | Mới | エコバッグが あるので、袋《ふくろ》は いりません。 — Vì tôi có túi vải rồi nên không cần túi ni-lông. |
| 100 | Câu nói ngắn hay dùng | ここで食べます | ここでたべます | Tôi ăn tại chỗ (thuế 10%). | Câu nói | Mới | 店内《てんない》の 席《せき》が あるので、ここで 食《た》べます。 — Vì có chỗ ngồi trong cửa hàng nên tôi ăn tại chỗ. |
| 101 | Câu nói ngắn hay dùng | コピー機の使い方を教えてください | コピーきのつかいかたをおしえてください | Chỉ giúp tôi cách dùng máy photo với. | Câu nói | Mới · N4 | すみません、コピー機《き》の 使《つか》い方《かた》を 教《おし》えてください。 — Xin lỗi, chỉ giúp tôi cách dùng máy photo với ạ. |
| 102 | Câu nói ngắn hay dùng | 袋はお付けしますか | ふくろはおつけしますか | (Nhân viên) Quý khách có lấy túi không ạ? | Câu nói | Mới · N4 | 店員《てんいん》さんが「袋《ふくろ》は お付《つ》けしますか」と 聞《き》きます。 — Nhân viên thu ngân hỏi ‘Quý khách có lấy túi không ạ?’. |
| 103 | Câu nói ngắn hay dùng | ICカードでお願いします | アイシーカードでおねがいします | Thanh toán bằng thẻ IC giúp tôi ạ | Câu nói | Mới | 支払《しはら》いの ときに「ICカードで お願《ねが》いします」と 伝《つた》えます。 — Khi trả tiền tôi nói ‘Thanh toán bằng thẻ IC giúp tôi ạ’. |
| 104 | Câu nói ngắn hay dùng | ストローをください | ストローをください | Cho tôi xin ống hút ạ | Câu nói | Mới | パックの 飲《の》み物《もの》を 買《か》ったら「ストローを ください」と 言《い》います。 — Mua nước hộp xong tôi xin thêm ‘Cho tôi ống hút với ạ’. |

#### 2.2.2. Toàn bộ Ngữ pháp Ưu tiên 1 — Bài 2 (8 mẫu)

1. **〜をください** `[Mới]`
   - **Công thức:** `N + をください`
   - **Dùng để:** Dùng để yêu cầu mua hoặc xin đồ vật một cách lịch sự.
   - **Ví dụ 1:** おにぎりを 二《ふた》つ ください。 — Cho tôi 2 cái cơm nắm.
   - **Ví dụ 2:** レシートと お箸《はし》を ください。 — Cho tôi xin hóa đơn và đôi đũa.
2. **〜たいです** `[Ôn]`
   - **Công thức:** `V-ます (bỏ ます) + たいです`
   - **Dùng để:** Dùng để diễn đạt mong muốn tự mình làm một hành động.
   - **Ví dụ 1:** コンビニで コピーを したいです。 — Tôi muốn photo tài liệu ở konbini.
   - **Ví dụ 2:** 温泉《おんせん》が 有名《ゆうめい》な 旅館《りょかん》に 泊《と》まりたいです。 — Tôi muốn trọ ở lữ quán nổi tiếng về suối nước nóng.
3. **〜ましょうか** `[Mới]`
   - **Công thức:** `V-ます (bỏ ます) + ましょうか`
   - **Dùng để:** Dùng để chủ động đề nghị giúp đỡ người khác hoặc rủ cùng làm.
   - **Ví dụ 1:** おにぎりを 温《あたた》めましょうか。 — Tôi hâm nóng cơm nắm giúp quý khách nhé?
   - **Ví dụ 2:** 荷物《にもつ》を 持《も》ちましょうか。 — Để tôi xách giúp bạn hành lý nhé?
4. **〜ませんか** `[Mới]`
   - **Công thức:** `V-ます (bỏ ます) + ませんか`
   - **Dùng để:** Dùng để mời rủ ai đó cùng làm gì một cách lịch sự.
   - **Ví dụ 1:** 一緒《いっしょ》に お茶《ちゃ》を 飲《の》みませんか。 — Cùng uống trà không bạn?
   - **Ví dụ 2:** 週末《しゅうまつ》、一緒《いっしょ》に 買《か》い物《もの》に 行《い》きませんか。 — Cuối tuần cùng đi mua sắm không?
5. **〜ので** `[Ôn]`
   - **Công thức:** `V/いA-ふつう・なA/N-な + ので`
   - **Dùng để:** Dùng để trình bày lý do một cách nhẹ nhàng, lịch sự khi nhờ vả hay xin phép.
   - **Ví dụ 1:** 荷物《にもつ》が 重《おも》いので、宅配便《たくはいびん》で 送《おく》ります。 — Vì hành lý nặng nên tôi gửi bằng chuyển phát nhanh.
   - **Ví dụ 2:** 風邪《かぜ》を ひいたので、今日《きょう》は 休《やす》みたいです。 — Vì bị cảm nên hôm nay em xin nghỉ ạ.
6. **〜てください** `[Ôn]`
   - **Công thức:** `V-て + ください`
   - **Dùng để:** Dùng để yêu cầu hoặc nhờ vả người khác làm việc gì lịch sự.
   - **Ví dụ 1:** この お弁当《べんとう》を 温《あたた》めてください。 — Làm ơn hâm nóng hộp cơm này giúp tôi.
   - **Ví dụ 2:** 番号札《ばんごうふだ》を 取《と》って こちらに 書《か》いてください。 — Hãy lấy số thứ tự và viết vào đây.
7. **〜てもいいですか** `[Ôn]`
   - **Công thức:** `V-て + もいいですか`
   - **Dùng để:** Dùng để xin phép người khác xem mình làm việc gì có được không.
   - **Ví dụ 1:** カードで 払《はら》ってもいいですか。 — Tôi trả bằng thẻ có được không ạ?
   - **Ví dụ 2:** ここで 写真《しゃしん》を 撮《と》ってもいいですか。 — Tôi chụp ảnh ở đây được không ạ?
8. **〜から** `[Ôn]`
   - **Công thức:** `[Câu / mệnh đề nguyên nhân] から、[Kết quả]`
   - **Dùng để:** Dùng để nối nguyên nhân khách quan hoặc chủ quan dẫn đến kết quả.
   - **Ví dụ 1:** 安《やす》いですから、二《ふた》つ 買《か》います。 — Vì rẻ nên tôi mua hai cái.
   - **Ví dụ 2:** 雨《あめ》が 降《ふ》っているから、傘《かさ》を 持《も》って 行《い》きます。 — Vì trời đang mưa nên tôi mang theo ô.

#### 2.2.3. Bảng so sánh ngữ pháp dễ lẫn đã lập — Bài 2 (5 bảng)

##### 〜ましょうか / 〜ませんか / 〜をください / 〜にします — Đề nghị, Rủ rê và Gọi món *(Neo dưới nhóm: 〜ましょうか, 〜ませんか, 〜をください, 〜にします)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜ましょうか | V-ます (bỏ ます) + ましょうか | Đề nghị làm giúp cho người đối diện ('để tôi làm giúp nhé?') hoặc hỏi xem cả hai cùng làm không. | Khác với 〜ませんか (rủ người khác tham gia cùng mình), 〜ましょうか thường là mình chủ động đứng ra giúp (nhân viên hỏi 温めましょうか = hâm nóng giúp nhé?). | お弁当《べんとう》を 温《あたた》めましょうか。 — Tôi hâm nóng hộp cơm giúp quý khách nhé? |
| 〜ませんか | V-ます (bỏ ます) + ませんか | Rủ rê lịch sự một ai đó cùng đi hoặc cùng làm việc gì với mình. | Lịch sự và tôn trọng ý người nghe (để họ dễ từ chối khéo) hơn 〜ましょう. | 一緒《いっしょ》に 弁当《べんとう》を 見《み》に行《い》きませんか。 — Cậu cùng đi xem cơm hộp với mình không? |
| 〜をください / 〜にします | Danh từ + を ください (xin lấy vật) · Danh từ + に します (chốt chọn) | をください khi chỉ định món/đồ muốn mua ở quầy; にします khi vừa cân nhắc nhiều lựa chọn rồi chốt. | Lỗi hay sai: dùng 〜をにします hoặc bỏ を trước ください khi gọi ở cửa hàng. | 日替《ひが》わり 定食《ていしょく》に します。冷《つめ》たい お茶《ちゃ》を ください。 — Tôi chọn suất ăn theo ngày. Cho tôi thêm trà lạnh nữa ạ. |

##### ので / から — Phân biệt hai cách nêu lý do *(Neo dưới nhóm: 〜ので, 〜から)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜ので | V thường · いA + ので / なA・N + な + ので (cũng dùng ます/です + ので) | Giải thích nguyên nhân khách quan, xin phép lịch sự, xin lỗi thầy cô hoặc ở quầy dịch vụ. | Nghe mềm, nhẹ và khách quan hơn から. Lỗi hay sai: quên thêm な sau Danh từ/Tính từ な (✗ 雨ので → ✓ 雨なので). Không dùng để ra lệnh cứng. | バスが 遅《おそ》れたので、遅刻《ちこく》しました。 — Vì xe buýt bị trễ nên em đã đến muộn. |
| 〜から | V thường / ます + から · いA + から · なA/N + だ/です + から | Nêu lý do chủ quan của người nói, hoặc đặt trước lời mời (〜ましょう), nhờ vả (〜てください), lời khuyên (〜たほうがいい). | Nhấn mạnh chủ ý người nói, dùng tự nhiên khi trò chuyện bạn bè. Trước から dùng だ (✗ 暇なから → ✓ 暇だから). | テストが ありますから、図書館《としょかん》で 勉強《べんきょう》しましょう。 — Vì có bài kiểm tra nên mình cùng học ở thư viện nhé. |

##### 〜たい / 〜たくない / 〜がほしい — Mong muốn làm gì vs Muốn có vật gì *(Neo dưới nhóm: 〜たい, 〜たくない, 〜がほしいです)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜たい / 〜たくない | V-ます (bỏ ます) + たい / たくない (chia như Tính từ い) | Diễn tả hành động bản thân muốn làm hoặc không muốn làm. | Chỉ dùng cho ngôi thứ nhất ('tôi') và câu hỏi trực tiếp ('bạn có muốn không?'). Tân ngữ dùng を hoặc が đều được (カレーを食べたい / カレーが食べたい). | 食堂《しょくどう》で カレーを 食《た》べたいけど、遅刻《ちこく》したくないです。 — Mình muốn ăn cà-ri ở nhà ăn nhưng không muốn đi muộn. |
| 〜がほしい | Danh từ (đồ vật) + が ほしい(です) · phủ định: ほしくない | Muốn sở hữu, muốn có một đồ vật hoặc người/thời gian nào đó. | Không gắn động từ trước ほしい để nói mình muốn làm (muốn làm dùng 〜たい; chỉ gắn V-てほしい khi mong NGƯỜI KHÁC làm cho mình). | 新《あたら》しい 辞書《じしょ》が ほしいです。 — Tôi muốn có một quyển từ điển mới. |

##### てから / あとで / まえに — Phân biệt trình tự thời gian Trước – Sau *(Neo dưới nhóm: 〜てから, 〜あとで, 〜まえに, 〜前, 〜後)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜てから | V₁-て + から、V₂ | Làm xong dứt điểm bước 1 rồi ngay tiếp theo mới làm bước 2. | Nhấn mạnh thứ tự bắt buộc liền mạch (chỉ nối 2 động từ, không dùng trực tiếp với danh từ như Nのてから). | 靴《くつ》を 履《は》き替《か》えてから、教室《きょうしつ》へ 入《はい》ります。 — Đổi dép trong trường xong rồi mới vào phòng học. |
| 〜あとで | V-た + あとで / Danh từ + の + あとで | Nêu mốc thời gian sau khi sự việc/tiết học kết thúc thì làm việc tiếp theo. | Linh hoạt hơn てから vì đi được trực tiếp với Danh từ (授業の後で) và động từ chia quá khứ V-た (không dùng V-るあとで). | 授業《じゅぎょう》の 後《あと》で、職員室《しょくいんしつ》へ 行《い》きます。 — Sau giờ học tôi sẽ đến phòng giáo viên. |
| 〜まえに | V-る + まえに / Danh từ + の + まえに / Khoảng thời gian + まえに | Làm việc này TRƯỚC khi sự việc kia diễn ra. | Lỗi hay sai nhất: chia quá khứ trước まえに. Dù cả câu ở quá khứ, động từ trước まえに LUÔN là nguyên mẫu V-る (寝る前に寝ました ✗ → 寝る前に飲みました ✓). | 授業《じゅぎょう》が 始《はじ》まる 前《まえ》に、掲示板《けいじばん》を 見《み》ます。 — Trước khi tiết học bắt đầu, tôi xem bảng thông báo. |

##### てもいい / てはいけない / なければなりません / たほうがいい — Xin phép, Cấm, Bắt buộc, Khuyên *(Neo dưới nhóm: 〜てもいい, 〜てはいけない, 〜なければなりません, 〜たほうがいい, 〜なくてもいいです, 〜ないほうがいいです, 〜なきゃ)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜てもいい | V-て + もいい(ですか) · いA→くてもいい · なA/N + でもいい | Xin phép thầy cô/người quản lý hoặc cho phép ai đó làm gì. | Hỏi ý kiến cho phép (khác 〜てください là nhờ người khác làm cho mình). Trả lời từ chối lịch sự tránh nói thẳng てはいけません mà nói すみません、ちょっと… | 保健室《ほけんしつ》で 休《やす》んでもいいですか。 — Em nghỉ ở phòng y tế một lát được không ạ? |
| 〜てはいけない | V-て + はいけない / はいけません (thân mật: 〜ちゃだめ / 〜ちゃいけない) | Nêu quy định cấm đoán của trường học, bệnh viện, ký túc xá, tàu điện. | Mạnh và dứt khoát (cấm hẳn). Không dùng để từ chối bạn bè thân thiết vì nghe nặng nề. | 廊下《ろうか》を 走《はし》っては いけません。 — Không được chạy ở hành lang. |
| 〜なければなりません | V-ない (bỏ い) + ければなりません (thân mật: 〜なきゃ) | Nêu việc bắt buộc phải làm theo nội quy, hạn chót hoặc nghĩa vụ. | Phủ định của bắt buộc là 〜なくてもいい (không cần phải làm), KHÔNG phải てはいけない (cấm làm). | 明日《あした》までに 宿題《しゅくだい》を 出《だ》さなければなりません。 — Phải nộp bài tập về nhà trước ngày mai. |
| 〜たほうがいい | V-た + ほうがいい (nên làm) · V-ない + ほうがいい (không nên làm) | Khuyên bạn bè hoặc người nghe chọn phương án tốt hơn. | Lỗi hay sai nhất: dùng V-る trước ほうがいい (✗ 行くほうがいい → ✓ 行ったほうがいい). Khi phủ định giữ nguyên V-ない (行かないほうがいい). | 分《わ》からないときは 先生《せんせい》に 聞《き》いたほうがいいですよ。 — Khi không hiểu thì nên hỏi thầy/cô đấy. |

### Bài 16 — Tổng ôn N4 + Cầu nối N4+ (総《そう》まとめとN4+)

- **Từ vựng lõi mới (chưa trùng bài trước):** 38 mục (trong tổng số 112 từ lõi, 45 từ tham khảo).
- **Ngữ pháp Ưu tiên 1:** 14 mẫu (trên tổng 31 mẫu của bài).
- **Bảng so sánh ngữ pháp dễ lẫn đã lập:** 7 bảng.

#### 2.16.1. Toàn bộ Từ vựng mở rộng mới — Bài 16 (38 mục)

| STT | Nhóm chủ đề | Tiếng Nhật | Cách đọc | Nghĩa Việt | Loại | Nhãn | Ví dụ |
|---:|---|---|---|---|---|---|---|
| 1 | Danh từ | 連絡ミス | れんらくミス | nhầm lẫn do trao đổi thiếu thông tin | Danh từ | Mới · N4 | 連絡《れんらく》ミスを 防《ふせ》ぐため、メモを 送《おく》っておきます。 — Để tránh nhầm lẫn thông tin, tôi gửi sẵn tin nhắn ghi chú. |
| 2 | Danh từ | 予定変更 | よていへんこう | thay đổi lịch trình / kế hoạch | Danh từ | Mới · N4 | 雨《あめ》で 予定変更《よていへんこう》に なったらしいですよ。 — Nghe nói vì trời mưa nên đổi lịch trình rồi đấy. |
| 3 | Danh từ | 体調管理 | たいちょうかんり | chăm sóc và giữ gìn sức khỏe | Danh từ | Mới · N4 | 冬《ふゆ》は 体調管理《たいちょうかんり》に 気《き》をつけなきゃいけません。 — Mùa đông phải chú ý giữ gìn sức khỏe đấy. |
| 4 | Danh từ | 確認漏れ | かくにんもれ | sót kiểm tra / quên đối chiếu | Danh từ | Mới · N4 | 提出《ていしゅつ》する 前《まえ》に 確認漏《かくにんも》れが ないか 見直《みなお》します。 — Trước khi nộp tôi rà lại xem có sót gì không. |
| 5 | Danh từ | 生活費 | せいかつひ | chi phí sinh hoạt hằng tháng | Danh từ | Mới · N4 | アルバイト代《だい》だけで 生活費《せいかつひ》を まかなっています。 — Tôi tự trang trải sinh hoạt phí bằng tiền làm thêm. |
| 6 | Danh từ | 信頼 | しんらい | sự tin tưởng / tín nhiệm | Danh từ | Mới · N4 | 約束《やくそく》を 守《まも》ると 周《まわ》りから 信頼《しんらい》されます。 — Giữ đúng lời hứa sẽ được mọi người tin tưởng. |
| 7 | Danh từ | 応用 | おうよう | việc ứng dụng thực tế kiến thức đã học | Danh từ | Mới · N4 | N5の 基礎《きそ》を 土台《どだい》にして 日常《にちじょう》の 場面《ばめん》で 応用《おうよう》してみます。 — Lấy nền tảng N5 làm gốc rồi thử ứng dụng vào các tình huống đời sống. |
| 8 | Danh từ | 実践 | じっせん | việc thực hành trong đời thực | Danh từ | Mới · N4 | 覚《おぼ》えた 会話《かいわ》 フレーズは 駅前《えきまえ》の 店《みせ》で すぐ 実践《じっせん》します。 — Cụm hội thoại vừa thuộc xong tôi thực hành ngay ở cửa hàng trước ga. |
| 9 | Danh từ | 振り返り | ふりかえり | sự nhìn lại, tự đánh giá quá trình | Danh từ | Mới · N4 | 16課《じゅうろっか》を 終《お》えたら 苦手《にがて》な 文法《ぶんぽう》の 振《ふ》り返《かえ》りを しましょう。 — Học xong Bài 16 hãy cùng ôn lại những điểm ngữ pháp còn yếu nhé. |
| 10 | Danh từ | 報連相 | ほうれんそう | quy tắc Báo cáo – Liên lạc – Thảo luận | Danh từ | Mới · N4 | 日本の《にほんの》 職場《しょくば》では 小《ちい》さな 変化《へんか》でも 報連相《ほうれんそう》が 大事《だいじ》に されます。 — Trong môi trường làm việc ở Nhật ngay cả thay đổi nhỏ cũng rất coi trọng việc báo-liên-thảo. |
| 11 | Danh từ | 丁寧語 | ていねいご | thể lịch sự (〜です / 〜ます) | Danh từ | Mới · N4 | 初対面《しょたいめん》の 人《ひと》には まず 丁寧語《ていねいご》で 話《はな》すのが 基本《きほん》です。 — Với người mới gặp lần đầu nguyên tắc cơ bản là nói bằng thể lịch sự. |
| 12 | Danh từ | 尊敬語 | そんけいご | tôn kính ngữ (nâng hành động của đối phương) | Danh từ | Mới · N4 | 先生《せんせい》や お客《きゃく》さんの 行動《こうどう》には 尊敬語《そんけいご》を 使《つか》います。 — Với hành động của thầy cô hay khách hàng thì dùng tôn kính ngữ. |
| 13 | Danh từ | 謙譲語 | けんじょうご | khiêm nhường ngữ (hạ hành động của bản thân) | Danh từ | Mới · N4 | 「伺《うかが》います」や「拝見《はいけん》します」は 丁寧《ていねい》な 謙譲語《けんじょうご》です。 — ‘Ukagaimasu’ hay ‘Haiken shimasu’ là những từ khiêm nhường ngữ lịch sự. |
| 14 | Tính từ | 丁寧な | ていねいな | lịch sự, cẩn thận | Tính từ | Mới | お客様《きゃくさま》には 丁寧《ていねい》な 言葉《ことば》を 使《つか》います。 — Với khách hàng phải dùng lời lẽ lịch sự. |
| 15 | Tính từ | 失礼な | しつれいな | thất lễ, bất lịch sự | Tính từ | Mới | 名前《なまえ》を 間違《まちが》えるのは 失礼《しつれい》な ことです。 — Nhầm tên người khác là việc thất lễ. |
| 16 | Tính từ | 親切な | しんせつな | tốt bụng, tận tình | Tính từ | Mới | 駅《えき》の 人《ひと》が 親切《しんせつ》に 道《みち》を 教《おし》えてくれました。 — Nhân viên nhà ga tận tình chỉ đường giúp tôi. |
| 17 | Tính từ | 恥ずかしい | はずかしい | xấu hổ, ngượng ngùng | Tính từ | Mới | 人《ひと》の 前《まえ》で 間違《まちが》えて 少《すこ》し 恥《は》ずかしかったです。 — Nói nhầm trước mặt mọi người nên tôi hơi ngượng. |
| 18 | Tính từ | 寂しい | さびしい | cô đơn, buồn vắng | Tính từ | Mới | 一人暮《ひとりぐ》らしを 始《はじ》めた ばかりで 少《すこ》し 寂《さび》しいです。 — Vừa mới bắt đầu sống một mình nên hơi cô đơn chút. |
| 19 | Tính từ | 柔らかい | やわらかい | mềm mại | Tính từ | Mới | この パンは 焼《や》きたてで とても 柔《やわ》らかいです。 — Bánh mì này mới nướng nên rất mềm. |
| 20 | Tính từ | 硬い | かたい | cứng, cứng nhắc | Tính từ | Mới | 肉《にく》が 少《すこ》し 硬《かた》くて 切《き》りにくいです。 — Thịt hơi dai cứng nên khó cắt. |
| 21 | Tính từ | 細かい | こまかい | nhỏ lẻ, chi tiết | Tính từ | Mới | 細《こま》かい お金《かね》が なくて すみません。 — Xin lỗi, tôi không có tiền lẻ. |
| 22 | Tính từ | 珍しい | めずらしい | hiếm có, lạ lùng | Tính từ | Mới | 四月《しがつ》に 雪《ゆき》が 降《ふ》るのは 珍《めずら》しいです。 — Tháng Tư mà tuyết rơi thì thật hiếm thấy. |
| 23 | Trạng từ | ますます | ますます | ngày càng (tăng thêm) | Trạng từ | Mới | 台風《たいふう》が 近《ちか》づいて 風《かぜ》が ますます 強《つよ》くなりました。 — Bão tới gần nên gió ngày càng mạnh hơn. |
| 24 | Trạng từ | いよいよ | いよいよ | cuối cùng thì, rốt cuộc cũng (sắp sửa) | Trạng từ | Mới | いよいよ 来週《らいしゅう》 N4の 試験《しけん》が 始《はじ》まります。 — Cuối cùng thì tuần sau kỳ thi N4 cũng bắt đầu rồi. |
| 25 | Trạng từ | やっと | やっと | cuối cùng cũng (sau nỗ lực) | Trạng từ | Mới | 長《なが》い 手続《てつづ》きが やっと 終《お》わりました。 — Thủ tục dài dòng cuối cùng cũng xong. |
| 26 | Trạng từ | きっと | きっと | chắc chắn, nhất định | Trạng từ | Mới | 毎日《まいにち》 復習《ふくしゅう》すれば きっと 上手《じょうず》に なります。 — Nếu ôn tập mỗi ngày thì chắc chắn sẽ giỏi lên. |
| 27 | Trạng từ | ぜひ | ぜひ | nhất định, rất mong | Trạng từ | Mới | 機会《きかい》が あれば ぜひ 京都《きょうと》へ 行《い》ってみてください。 — Nếu có cơ hội nhất định hãy thử đi Kyoto nhé. |
| 28 | Trạng từ | ほとんど | ほとんど | hầu hết, gần như không (+ phủ định) | Trạng từ | Mới | 毎日《まいにち》 忙《いそが》しくて ほとんど 休《やす》めません。 — Ngày nào cũng bận nên hầu như không nghỉ được. |
| 29 | Trạng từ | めったに | めったに | hiếm khi (+ phủ định) | Trạng từ | Mới | 忙《いそが》しくて 外食《がいしょく》は めったに しません。 — Bận nên tôi hiếm khi đi ăn ngoài. |
| 30 | Trạng từ | さっき | さっき | vừa nãy | Trạng từ | Mới | さっき 店長《てんちょう》から 電話《でんわ》が ありました。 — Vừa nãy có điện thoại từ quản lý đấy. |
| 31 | Trạng từ | しばらく | しばらく | một lúc, một thời gian | Trạng từ | Mới | 電車《でんしゃ》が 止《と》まって しばらく 待《ま》たされました。 — Tàu dừng nên tôi bị bắt đợi một lúc. |
| 32 | Trạng từ | 念のため | ねんのため | để chắc ăn, phòng hờ | Trạng từ | Mới | 念《ねん》のため 明日《あした》の 予定《よてい》を もう一度《いちど》 確認《かくにん》しよう。 — Để chắc ăn, kiểm tra lại lịch ngày mai một lần nữa thôi. |
| 33 | Câu nói ngắn hay dùng | 確認したいです | かくにんしたいです | tôi muốn xác nhận lại | Câu nói | Mới | 予約《よやく》の 時間《じかん》を 確認《かくにん》したいです。 — Tôi muốn xác nhận lại giờ hẹn. |
| 34 | Câu nói ngắn hay dùng | 変更したいです | へんこうしたいです | tôi muốn thay đổi | Câu nói | Mới | アルバイトの シフトを 変更《へんこう》したいです。 — Tôi muốn đổi ca làm thêm. |
| 35 | Câu nói ngắn hay dùng | 助けてください | たすけてください | xin hãy giúp tôi | Câu nói | Mới | 道《みち》が 分《わ》かりません、助《たす》けてください。 — Tôi không biết đường, xin hãy giúp tôi với. |
| 36 | Câu nói ngắn hay dùng | 確認しておきますね | かくにんしておきますね | Để tôi kiểm tra sẵn trước nhé. | Câu nói | Mới · N4 | 明日《あした》の 予定《よてい》は 今日《きょう》中《じゅう》に 確認《かくにん》しておきますね。 — Lịch ngày mai tôi sẽ kiểm tra sẵn trong hôm nay nhé. |
| 37 | Câu nói ngắn hay dùng | 予定が変わったらすぐ連絡します | よていがかわったらすぐれんらくします | Nếu lịch thay đổi tôi sẽ báo ngay. | Câu nói | Mới | 先生《せんせい》に「もし 予定《よてい》が 変《か》わったら すぐ 連絡《れんらく》します」と メールで 伝《つた》えました。 — Tôi nhắn qua email cho thầy ‘Nếu lịch trình có thay đổi em sẽ liên lạc ngay ạ’. |
| 38 | Câu nói ngắn hay dùng | 念のためもう一度確認していただけますか | ねんのためもういちどかくにんしていただけますか | Để chắc chắn, anh/chị kiểm tra lại giúp tôi lần nữa được không ạ? | Câu nói | Mới · N4 | 大切な《たいせつな》 書類《しょるい》を 出《だ》すとき「念《ねん》のため もう 一度《いちど》 確認《かくにん》して いただけますか」と お願《ねが》いします。 — Lúc nộp giấy tờ quan trọng tôi nhờ ‘Để chắc chắn, anh/chị kiểm tra lại giúp tôi một lần nữa được không ạ?’. |

#### 2.16.2. Toàn bộ Ngữ pháp Ưu tiên 1 — Bài 16 (14 mẫu)

1. **〜ちゃう** `[Mới]`
   - **Công thức:** `V-てしまう → V-ちゃう / V-じゃう`
   - **Dùng để:** Dùng trong văn nói thân mật để chỉ việc lỡ làm mất hoặc đã làm xong hết.
   - **Ví dụ 1:** あ、宿題《しゅくだい》を 忘《わす》れちゃった！ — Á, tớ quên mất bài tập rồi!
   - **Ví dụ 2:** ケーキを 全部《ぜんぶ》 食《た》べちゃいました。 — Tôi lỡ ăn hết sạch bánh ngọt mất rồi.
2. **〜なきゃ** `[Mới]`
   - **Công thức:** `V-なければなりません → V-なきゃ`
   - **Dùng để:** Dùng trong giao tiếp hằng ngày rút gọn cho 'phải làm gì đó'.
   - **Ví dụ 1:** もう 八時《はちじ》だ。早《はや》く 学校《がっこう》へ 行《い》かなきゃ。 — 8 giờ rồi. Phải mau đi học thôi.
   - **Ví dụ 2:** 今日《きょう》中に 返事《へんじ》を 送《おく》らなきゃ。 — Phải gửi trả lời trong hôm nay.
3. **〜とく** `[Mới]`
   - **Công thức:** `V-ておく → V-とく`
   - **Dùng để:** Dùng trong văn nói rút gọn của 〜ておく ('làm sẵn trước').
   - **Ví dụ 1:** テストの 前《まえ》に 単語《たんご》を 覚《おぼ》えとくね。 — Trước khi thi tớ học thuộc sẵn từ mới nhé.
   - **Ví dụ 2:** 冷蔵庫《れいぞうこ》に 水《みず》を 冷《ひ》やしときました。 — Tôi đã ướp lạnh sẵn nước trong tủ lạnh rồi.
4. **〜てる** `[Mới]`
   - **Công thức:** `V-ている → V-てる`
   - **Dùng để:** Dùng trong hội thoại thân mật thay cho 〜ている ('đang / đang có trạng thái').
   - **Ví dụ 1:** 今《いま》、駅《えき》の 前《まえ》で 待《ま》ってるよ。 — Bây giờ tớ đang đợi trước nhà ga đây.
   - **Ví dụ 2:** あ、エアコンが つけっぱなしに なってる。 — Á, máy lạnh vẫn đang bật kìa.
5. **〜じゃん** `[Mới]`
   - **Công thức:** `Thể thường + じゃん`
   - **Dùng để:** Dùng khi nói chuyện thân thiết để nhấn mạnh sự việc hiển nhiên ('đấy thôi / chả phải sao').
   - **Ví dụ 1:** これ、すごく 安《やす》いじゃん！ — Cái này rẻ quá trời đấy thôi!
   - **Ví dụ 2:** ちゃんと 準備《じゅんび》できたじゃん。 — Cậu chuẩn bị xong xuôi hết rồi còn gì.
6. **〜かな** `[Mới]`
   - **Công thức:** `Thể thường + かな`
   - **Dùng để:** Dùng khi tự hỏi bản thân hoặc hỏi nhẹ nhàng người thân thiết ('không biết có ~ không nhỉ').
   - **Ví dụ 1:** 今日《きょう》の テスト、難《むずか》しいかな。 — Không biết bài kiểm tra hôm nay có khó không nhỉ.
   - **Ví dụ 2:** 午後《ごご》から 雨《あめ》が 降《ふ》るかな。 — Không biết chiều nay trời có mưa không nhỉ.
7. **〜かも** `[Mới]`
   - **Công thức:** `Thể thường (bỏ だ) + かも`
   - **Dùng để:** Dùng rút gọn cho 〜かもしれません ('có lẽ / biết đâu').
   - **Ví dụ 1:** 電車《でんしゃ》が 遅《おく》れて 少《すこ》し 遅刻《ちこく》するかも。 — Tàu trễ nên có lẽ tớ sẽ đến muộn một chút.
   - **Ví dụ 2:** 明日《あした》は もっと 寒《さむ》くなるかもね。 — Ngày mai có lẽ trời sẽ lạnh hơn đấy.
8. **〜って** `[Mới]`
   - **Công thức:** `Câu/Danh từ + って`
   - **Dùng để:** Dùng trong văn nói thay cho と ('nghe nói / tên là / bảo là').
   - **Ví dụ 1:** 田中《たなか》さん、明日《あした》 休《やす》むって。 — Nghe bảo anh Tanaka ngày mai nghỉ đấy.
   - **Ví dụ 2:** 「キャンセル」って どういう 意味《いみ》ですか。 — Từ 'cancel' nghĩa là gì vậy ạ?
9. **〜うちに** `[Mới]`
   - **Công thức:** `V-る / V-ない / いA / なA-な / N-の + うちに`
   - **Dùng để:** Dùng để nhắc tranh thủ làm việc gì trước khi trạng thái hiện tại thay đổi.
   - **Ví dụ 1:** 温《あたた》かい うちに お弁当《べんとう》を 食《た》べましょう。 — Tranh thủ lúc cơm hộp còn nóng hãy ăn đi nhé.
   - **Ví dụ 2:** 忘《わす》れない うちに メモを 取《と》っておきます。 — Tranh thủ lúc chưa quên tôi ghi chú lại sẵn.
10. **〜間に** `[Mới]`
   - **Công thức:** `V-ている / N の + 間《あいだ》に`
   - **Dùng để:** Dùng để chỉ một sự việc xảy ra vào một thời điểm bên trong khoảng thời gian khác.
   - **Ví dụ 1:** 寝《ね》て いる 間《あいだ》に 荷物《にもつ》が 届《とど》きました。 — Trong lúc tôi đang ngủ thì bưu kiện được giao tới.
   - **Ví dụ 2:** 日本《にほん》に いる 間《あいだ》に いろいろな 所《ところ》へ 旅行《りょこう》したいです。 — Trong thời gian ở Nhật tôi muốn đi du lịch nhiều nơi.
11. **〜ところ** `[Mới]`
   - **Công thức:** `V-る / V-ている / V-た + ところ`
   - **Dùng để:** Dùng để nhấn mạnh đúng thời điểm sắp sửa, đang giữa chừng hoặc vừa mới xong.
   - **Ví dụ 1:** 今《いま》から 昼《ひる》ご飯《はん》を 食《た》べる ところです。 — Tôi chuẩn bị ăn cơm trưa ngay bây giờ đây.
   - **Ví dụ 2:** さっき 駅《えき》に 着《つ》いた ところです。 — Tôi vừa mới đặt chân tới nhà ga lúc nãy.
12. **〜ばかり** `[Mới]`
   - **Công thức:** `V-た + ばかり / N + ばかり`
   - **Dùng để:** Dùng để nói hành động vừa mới diễn ra hoặc chỉ toàn làm một việc gì.
   - **Ví dụ 1:** 先月《せんげつ》 日本《にほん》へ 来《き》た ばかりです。 — Tôi chỉ mới sang Nhật hồi tháng trước thôi.
   - **Ví dụ 2:** 毎日《まいにち》 ラーメンばかり 食《た》べています。 — Ngày nào tôi cũng toàn ăn mì ramen.
13. **〜だけ** `[Mới]`
   - **Công thức:** `N / V-る + だけ`
   - **Dùng để:** Dùng để giới hạn phạm vi ở đúng một đối tượng hoặc mức độ ('chỉ').
   - **Ví dụ 1:** 現金《げんきん》が 五百円《ごひゃくえん》だけ 残《のこ》っています。 — Tiền mặt chỉ còn lại 500 yên thôi.
   - **Ví dụ 2:** 名前《なまえ》を 書《か》く だけで 申請《しんせい》できます。 — Chỉ cần viết tên thôi là có thể nộp đơn.
14. **〜しか** `[Mới]`
   - **Công thức:** `N / Số lượng + しか + Phủ định`
   - **Dùng để:** Dùng để nhấn mạnh số lượng quá ít ỏi ('chỉ có ~ thôi', luôn đi với phủ định).
   - **Ví dụ 1:** 財布《さいふ》に 千円《せんえん》しか ありません。 — Trong ví chỉ còn vỏn vẹn 1000 yên thôi.
   - **Ví dụ 2:** まだ ひらがなしか 読《よ》めません。 — Tôi mới chỉ đọc được chữ Hiragana thôi.

#### 2.16.3. Bảng so sánh ngữ pháp dễ lẫn đã lập — Bài 16 (7 bảng)

##### てみる / ておく / てしまう — Ba động từ bổ trợ hay nhầm *(Neo dưới nhóm: 〜てみます, 〜ておきます, 〜てしまいます, 〜とく, 〜ちゃう)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜てみる | V-て + みる / みます | Thử làm một việc xem kết quả/cảm giác thế nào. | Chú ý đừng nhầm với 見る (nhìn); khi chia bổ trợ viết hiragana みる. Phản hồi hay đi với 〜たら / 〜てみた. | 新《あたら》しい ペンで 書《か》いてみます。 — Tôi viết thử bằng cây bút mới xem sao. |
| 〜ておく | V-て + おく / おきます (rút gọn hội thoại: 〜とく) | Chuẩn bị sẵn trước một việc để lát dùng, hoặc giữ nguyên trạng thái. | Khác với もう〜た (chỉ kể đã xong): ておく mang ý đồ chuẩn bị sẵn cho bước sau. | 試験《しけん》の 前《まえ》に 掲示板《けいじばん》を 見《み》ておきます。 — Trước kỳ thi tôi xem sẵn trước bảng thông báo. |
| 〜てしまう | V-て + しまう / しまいました (rút gọn: 〜ちゃう / 〜じゃう) | Hoàn tất sạch sẽ một việc, hoặc lỡ làm điều đáng tiếc ngoài ý muốn. | Nhóm đục âm (〜で) rút gọn thành 〜じゃう (飲んじゃった), nhóm không đục âm thành 〜ちゃう (忘れちゃった). | ノートを 教室《きょうしつ》に 忘《わす》れてしまいました。 — Tôi lỡ để quên vở ở phòng học mất rồi. |

##### てもいい / てはいけない / なければなりません / たほうがいい — Xin phép, Cấm, Bắt buộc, Khuyên *(Neo dưới nhóm: 〜てもいい, 〜てはいけない, 〜なければなりません, 〜たほうがいい, 〜なくてもいいです, 〜ないほうがいいです, 〜なきゃ)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜てもいい | V-て + もいい(ですか) · いA→くてもいい · なA/N + でもいい | Xin phép thầy cô/người quản lý hoặc cho phép ai đó làm gì. | Hỏi ý kiến cho phép (khác 〜てください là nhờ người khác làm cho mình). Trả lời từ chối lịch sự tránh nói thẳng てはいけません mà nói すみません、ちょっと… | 保健室《ほけんしつ》で 休《やす》んでもいいですか。 — Em nghỉ ở phòng y tế một lát được không ạ? |
| 〜てはいけない | V-て + はいけない / はいけません (thân mật: 〜ちゃだめ / 〜ちゃいけない) | Nêu quy định cấm đoán của trường học, bệnh viện, ký túc xá, tàu điện. | Mạnh và dứt khoát (cấm hẳn). Không dùng để từ chối bạn bè thân thiết vì nghe nặng nề. | 廊下《ろうか》を 走《はし》っては いけません。 — Không được chạy ở hành lang. |
| 〜なければなりません | V-ない (bỏ い) + ければなりません (thân mật: 〜なきゃ) | Nêu việc bắt buộc phải làm theo nội quy, hạn chót hoặc nghĩa vụ. | Phủ định của bắt buộc là 〜なくてもいい (không cần phải làm), KHÔNG phải てはいけない (cấm làm). | 明日《あした》までに 宿題《しゅくだい》を 出《だ》さなければなりません。 — Phải nộp bài tập về nhà trước ngày mai. |
| 〜たほうがいい | V-た + ほうがいい (nên làm) · V-ない + ほうがいい (không nên làm) | Khuyên bạn bè hoặc người nghe chọn phương án tốt hơn. | Lỗi hay sai nhất: dùng V-る trước ほうがいい (✗ 行くほうがいい → ✓ 行ったほうがいい). Khi phủ định giữ nguyên V-ない (行かないほうがいい). | 分《わ》からないときは 先生《せんせい》に 聞《き》いたほうがいいですよ。 — Khi không hiểu thì nên hỏi thầy/cô đấy. |

##### 〜と思う / 〜と言いました / 〜と聞きました — Ý kiến và Tường thuật *(Neo dưới nhóm: 〜と思います, 〜と言いました, 〜と言っていました, 〜と言います, 〜って, 〜と聞きました, 〜と言われました)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜と思う | V thường / いA + と思う · なA/N + だと + 思う (đang nghĩ: 思っています) | Nêu nhận xét, dự đoán hoặc quan điểm cá nhân của chính mình. | Lỗi hay sai: quên だ sau なA/N (✗ 簡単と思う → ✓ 簡単だと思う). Nếu nói về suy nghĩ của người khác thì dùng 思っています. | 今度《こんど》の テストは 難《むずか》しいと 思《おも》います。 — Tôi nghĩ bài kiểm tra lần này khó. |
| 〜と言いました | 「Trích dẫn nguyên văn」 / Thể thường (なA・N + だ) + と 言いました | Thuật lại chính xác lời thầy cô, bác sĩ hoặc bạn bè đã dặn. | Khi trích dẫn trực tiếp trong ngoặc 「…」 giữ nguyên thể lịch sự (「提出してください」と言いました); khi thuật gián tiếp đổi sang thể thường. | 先生《せんせい》は「明日《あした》、提出《ていしゅつ》してください」と 言《い》いました。 — Cô giáo đã nói là 'Ngày mai hãy nộp nhé'. |

##### そう / よう / みたい / らしい / かも — Phán đoán và Nghe nói *(Neo dưới nhóm: 〜そうです, 〜ようです, 〜みたいです, 〜らしいです, 〜みたいな, 〜かもしれません, 〜でしょう, 〜はずです)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜そう（trông có vẻ） | V-ます (bỏ ます) · いA (bỏ い) · なA (bỏ な) + そう(だ/です) | Nhìn bề ngoài thấy có vẻ như vậy / sắp xảy ra. | Chú ý bất quy tắc: いい → よさそう, ない → なさそう. Không dùng với Danh từ trực tiếp (✗ 雨そう). | この 問題《もんだい》は 難《むずか》しそうですね。 — Bài tập này trông có vẻ khó nhỉ. |
| 〜よう / 〜みたい | V thường · いA + よう/みたい · なA+な+よう (みたい bỏ な) · N+の+よう (N+みたい) | Suy đoán dựa trên dấu hiệu mắt thấy/tai nghe tại chỗ ('hình như là...'). | よう trang trọng/văn viết (cần の sau N, な sau なA); みたい thân mật văn nói (gắn thẳng sau N/なA). | 廊下《ろうか》が 静《しず》かだから、授業《じゅぎょう》が 始《はじ》まったみたいです。 — Hành lang yên ắng nên hình như tiết học bắt đầu rồi. |
| 〜らしい / 〜そう（nghe nói） | Thể thường (なA/N + だ trước そう; なA/N gắn thẳng trước らしい) + そう/らしい | Truyền đạt lại thông tin nghe từ người khác, dự báo thời tiết, bảng tin. | そうだ là thuật lại nguyên thông tin nghe được; らしい mang thêm suy đoán có căn cứ từ nguồn tin đó. | 明日《あした》の 集会《しゅうかい》は 体育館《たいいくかん》らしいですよ。 — Nghe bảo buổi họp ngày mai ở nhà thể chất đấy. |

##### 〜だけ / 〜しか / 〜ばかり / 〜ところ / 〜うちに / 〜間に — Giới hạn & Thời điểm *(Neo dưới nhóm: 〜だけ, 〜しか, 〜ばかり, 〜ところ, 〜うちに, 〜間に)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜だけ vs 〜しか〜ない | N / V-る + だけ (khẳng định hoặc phủ định) · N + しか + Phủ định | Cả hai nghĩa 'chỉ ~', nhưng だけ mang sắc thái trung tính, còn しか luôn đi với câu phủ định để than 'chỉ có vỏn vẹn chừng này, không đủ'. | TUYỆT ĐỐI cấm dùng しか với câu khẳng định (✗ 千円しかあります → ✓ 千円しかありません). | 定期券《ていきけん》だけで 乗《の》れます。財布《さいふ》に 千円《せんえん》しか ありません。 — Chỉ cần vé tháng thôi là lên tàu được. Trong ví chỉ còn vỏn vẹn 1000 yên thôi. |
| 〜ばかり vs 〜ところ | V-た + ばかり (vừa mới theo cảm giác) · V-る / V-ている / V-た + ところ (đúng ngay thời khắc) | V-たばかり nhấn cảm giác vừa mới xảy ra (dù đã vài ngày/vài tuần); ところ chỉ khoảnh khắc sắp sửa / đang / vừa dứt tức thì. | ところ dùng được cả 3 thì (今食べる・食べている・食べたところ); V-たばかり chỉ nhấn mức độ 'còn mới tinh'. | 先月《せんげつ》 日本《にほん》へ 来《き》たばかりです。今《いま》、駅《えき》に 着《つ》いたところです。 — Tôi mới sang Nhật hồi tháng trước thôi. Bây giờ tôi vừa mới tới ga đây. |
| 〜うちに vs 〜間に | V-る/V-ない + うちに (tranh thủ trước khi trạng thái đổi) · V-ている/V-た + 間に (trong khoảng thời gian) | うちに = 'nhân lúc còn / trước khi kịp quên hay nguội thì làm ngay'; 間に = sự việc B xảy ra lọt vào trong khoảng thời gian A. | Nhân lúc quên -> 忘れないうちに (phải dùng うちに); trong lúc ngủ/nghỉ -> 寝ている間に. | 忘《わす》れないうちに メモを 送《おく》っておきます。授業《じゅぎょう》の 間《あいだ》に 見直《みなお》しました。 — Tranh thủ lúc chưa quên mình gửi ghi chú trước nhé. Mình đã xem lại trong lúc giữa tiết học. |

##### てから / あとで / まえに — Phân biệt trình tự thời gian Trước – Sau *(Neo dưới nhóm: 〜てから, 〜あとで, 〜まえに, 〜前, 〜後)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜てから | V₁-て + から、V₂ | Làm xong dứt điểm bước 1 rồi ngay tiếp theo mới làm bước 2. | Nhấn mạnh thứ tự bắt buộc liền mạch (chỉ nối 2 động từ, không dùng trực tiếp với danh từ như Nのてから). | 靴《くつ》を 履《は》き替《か》えてから、教室《きょうしつ》へ 入《はい》ります。 — Đổi dép trong trường xong rồi mới vào phòng học. |
| 〜あとで | V-た + あとで / Danh từ + の + あとで | Nêu mốc thời gian sau khi sự việc/tiết học kết thúc thì làm việc tiếp theo. | Linh hoạt hơn てから vì đi được trực tiếp với Danh từ (授業の後で) và động từ chia quá khứ V-た (không dùng V-るあとで). | 授業《じゅぎょう》の 後《あと》で、職員室《しょくいんしつ》へ 行《い》きます。 — Sau giờ học tôi sẽ đến phòng giáo viên. |
| 〜まえに | V-る + まえに / Danh từ + の + まえに / Khoảng thời gian + まえに | Làm việc này TRƯỚC khi sự việc kia diễn ra. | Lỗi hay sai nhất: chia quá khứ trước まえに. Dù cả câu ở quá khứ, động từ trước まえに LUÔN là nguyên mẫu V-る (寝る前に寝ました ✗ → 寝る前に飲みました ✓). | 授業《じゅぎょう》が 始《はじ》まる 前《まえ》に、掲示板《けいじばん》を 見《み》ます。 — Trước khi tiết học bắt đầu, tôi xem bảng thông báo. |

##### 〜から〜まで / 〜までに / 〜ごろ / 〜ぐらい — Thời hạn và Khoảng lượng *(Neo dưới nhóm: 〜から〜まで, 〜までに, 〜ごろ, 〜ぐらい)*

| Mẫu | Cách chia chi tiết | Dùng khi nào | Khác nhau & lỗi hay sai | Ví dụ |
|---|---|---|---|---|
| 〜まで vs 〜までに | Mốc thời gian + まで (liên tục tới) · + までに (hạn chót trước khi) | まで dùng cho hành động kéo dài liên tục đến giờ X; までに dùng cho việc làm xong 1 lần trước hạn chót X. | Lỗi hay nhầm nhất: ✗ 5時までレポートを出します → ✓ 5時までにレポートを出します (nộp 1 lần trước 5 giờ). | 五時《ごじ》までに 駅《えき》へ 着《つ》きます。公園《こうえん》は 六時《ろくじ》まで 開《あ》いています。 — Tôi đến ga trước 5 giờ. Công viên mở cửa liên tục tới 6 giờ. |
| 〜ごろ vs 〜ぐらい | Mốc thời điểm (9時・明日) + ごろ · Độ dài/Số lượng (10分・1000円) + ぐらい | ごろ nói 'khoảng mấy giờ / tầm lúc nào'; ぐらい nói 'khoảng bao lâu / bao nhiêu cái / bao nhiêu tiền'. | Không bao giờ nói ✗ 10分ごろ để chỉ thời lượng, và không nói ✗ 3時ぐらい（nên dùng 3時ごろ cho mốc giờ）. | 三時《さんじ》ごろ 駅《えき》から 歩《ある》いて 十分《じゅっぷん》ぐらい かかります。 — Tầm 3 giờ xuất phát, đi bộ từ ga mất khoảng 10 phút. |

## 3. BẢNG ĐỐI CHIẾU NGỮ PHÁP ƯU TIÊN TRONG HỘI THOẠI (BÀI 1 → BÀI 16)

### 3.1. Kiểm chứng 12 mẫu trọng tâm & toàn bộ 23 mẫu Ưu tiên 1 của Bài 1 trong Hội thoại

| STT | Mẫu ngữ pháp Ưu tiên 1 | Nhóm bắt buộc | Xuất hiện ở câu thoại | Trích đoạn thực tế trong hội thoại |
|---:|---|---|---|---|
| 1 | 〜ので | 12 mẫu bắt buộc | Câu 3 | C3: "バスが遅れたので" |
| 2 | 〜から | 12 mẫu bắt buộc | Câu 9, Câu 11 | C9: "怒られたくないから" ; C11: "自分のペンが見つけられないから" |
| 3 | 〜けど | 12 mẫu bắt buộc | Câu 6, Câu 26 | C6: "宿題は今日までだったけど" ; C26: "ちょっと頭が痛いけど" |
| 4 | 〜のに | 12 mẫu bắt buộc | Câu 7 | C7: "えっと…昨日遅くまで勉強したのに" |
| 5 | 〜たら | 12 mẫu bắt buộc | Câu 23, Câu 26, Câu 29, Câu 36 | C23: "もし席が空いていたら" ; C26: "昼ご飯を食べたら" |
| 6 | 〜てもいい | 12 mẫu bắt buộc | Câu 12, Câu 27, Câu 29 | C12: "このペンでもいい" ; C27: "一つ食べてもいい" |
| 7 | 〜てはいけない | 12 mẫu bắt buộc | Câu 5 | C5: "廊下や階段を走ってはいけない" |
| 8 | 〜てください | 12 mẫu bắt buộc | Câu 11, Câu 19, Câu 33 | C11: "ペンを貸してください" ; C19: "もう一度言ってください" |
| 9 | 〜なければなりません | 12 mẫu bắt buộc | Câu 8, Câu 34, Câu 35 | C8: "今日はどうしても提出しなければなりません" ; C34: "すぐ宿題をしなきゃ" |
| 10 | 〜たほうがいい | 12 mẫu bắt buộc | Câu 10, Câu 14 | C10: "職員室で先生に相談したほうがいい" ; C14: "掲示板を見ておいたほうがいい" |
| 11 | 〜と思う | 12 mẫu bắt buộc | Câu 10, Câu 26, Câu 37 | C10: "職員室で先生に相談したほうがいいと思う" ; C26: "昼ご飯を食べたら元気になると思う" |
| 12 | 〜と言いました | 12 mẫu bắt buộc | Câu 33 | C33: "と言いました" |
| 13 | 〜たい | Ưu tiên 1 bổ sung | Câu 15, Câu 19, Câu 21, Câu 28 | C15: "ちょっと見に行きたいな" ; C19: "ノートに書きたいの" |
| 14 | 〜たくない | Ưu tiên 1 bổ sung | Câu 9 | C9: "怒られたくない" |
| 15 | 〜ことができる | Ưu tiên 1 bổ sung | Câu 16 | C16: "図書館でパソコンを使って調べることができ" |
| 16 | 〜ながら | Ưu tiên 1 bổ sung | Câu 18 | C18: "先生の説明を聞きながら" |
| 17 | 〜あとで | Ưu tiên 1 bổ sung | Câu 10, Câu 38 | C10: "授業の後で" ; C38: "その後で" |
| 18 | 〜まえに | Ưu tiên 1 bổ sung | Câu 14, Câu 22 | C14: "授業が始まる前に" ; C22: "混む前に" |
| 19 | 〜てから | Ưu tiên 1 bổ sung | Câu 4, Câu 24, Câu 34 | C4: "下駄箱で上履きを履いてから" ; C24: "食べ終わってから" |
| 20 | 〜たり〜たり | Ưu tiên 1 bổ sung | Câu 17 | C17: "じゃあ、図書館で本を探したり、メモを取ったり" |
| 21 | Thể ます・て・た・ない (4 dạng động từ) | Ưu tiên 1 bổ sung | Câu 2, Câu 3, Câu 4, Câu 5 (+23 câu) | C2: "あ、ユイ！おはよう。校門の前で待ってたよ。遅刻だよ。" ; C3: "レン、おはよう。バスが遅れたので、遅刻しちゃったの。" |
| 22 | Thể thường & thân mật (ふつう形) | Ưu tiên 1 bổ sung | Câu 1, Câu 2, Câu 3, Câu 6 (+10 câu) | C1: "あ、もう九時五分だ。遅れちゃった…。" ; C2: "あ、ユイ！おはよう。校門の前で待ってたよ。遅刻だよ。" |
| 23 | Rút gọn hội thoại: 〜てる・〜ちゃう・〜なきゃ | Ưu tiên 1 bổ sung | Câu 1, Câu 2, Câu 3, Câu 34 (+1 câu) | C1: "遅れちゃった" ; C2: "校門の前で待ってた" |

### 3.2. Đối chiếu toàn bộ mẫu ngữ pháp theo từng bài (Bài 1 → Bài 16)

| Bài | Mẫu ngữ pháp | Mức độ | Trạng thái | Câu thoại xuất hiện | Trích đoạn đối chiếu |
|---:|---|---|---|---|---|
| 1 | 〜ので | Ưu tiên 1 | Mới | Câu 3 | C3: "バスが遅れたので" |
| 1 | 〜から | Ưu tiên 1 | Mới | Câu 9, Câu 11 | C9: "怒られたくないから" |
| 1 | 〜けど | Ưu tiên 1 | Mới | Câu 6, Câu 26 | C6: "宿題は今日までだったけど" |
| 1 | 〜のに | Ưu tiên 1 | Mới | Câu 7 | C7: "えっと…昨日遅くまで勉強したのに" |
| 1 | 〜たら | Ưu tiên 1 | Mới | Câu 23, Câu 26, Câu 29, Câu 36 | C23: "もし席が空いていたら" |
| 1 | 〜てもいい | Ưu tiên 1 | Mới | Câu 12, Câu 27, Câu 29 | C12: "このペンでもいい" |
| 1 | 〜てはいけない | Ưu tiên 1 | Mới | Câu 5 | C5: "廊下や階段を走ってはいけない" |
| 1 | 〜てください | Ưu tiên 1 | Mới | Câu 11, Câu 19, Câu 33 | C11: "ペンを貸してください" |
| 1 | 〜なければなりません | Ưu tiên 1 | Mới | Câu 8, Câu 34, Câu 35 | C8: "今日はどうしても提出しなければなりません" |
| 1 | 〜たほうがいい | Ưu tiên 1 | Mới | Câu 10, Câu 14 | C10: "職員室で先生に相談したほうがいい" |
| 1 | 〜と思う | Ưu tiên 1 | Mới | Câu 10, Câu 26, Câu 37 | C10: "職員室で先生に相談したほうがいいと思う" |
| 1 | 〜と言いました | Ưu tiên 1 | Mới | Câu 33 | C33: "と言いました" |
| 1 | 〜たい | Ưu tiên 1 | Mới | Câu 15, Câu 19, Câu 21, Câu 28 | C15: "ちょっと見に行きたいな" |
| 1 | 〜たくない | Ưu tiên 1 | Mới | Câu 9 | C9: "怒られたくない" |
| 1 | 〜ことができる | Ưu tiên 1 | Mới | Câu 16 | C16: "図書館でパソコンを使って調べることができ" |
| 1 | 〜ながら | Ưu tiên 1 | Mới | Câu 18 | C18: "先生の説明を聞きながら" |
| 1 | 〜あとで | Ưu tiên 1 | Mới | Câu 10, Câu 38 | C10: "授業の後で" |
| 1 | 〜まえに | Ưu tiên 1 | Mới | Câu 14, Câu 22 | C14: "授業が始まる前に" |
| 1 | 〜てから | Ưu tiên 1 | Mới | Câu 4, Câu 24, Câu 34 | C4: "下駄箱で上履きを履いてから" |
| 1 | 〜たり〜たり | Ưu tiên 1 | Mới | Câu 17 | C17: "じゃあ、図書館で本を探したり、メモを取ったり" |
| 1 | Thể ます・て・た・ない (4 dạng động từ) | Ưu tiên 1 | Mới | Câu 2, Câu 3, Câu 4, Câu 5 (+23) | C2: "あ、ユイ！おはよう。校門の前で待ってたよ。遅刻だよ。" |
| 1 | Thể thường & thân mật (ふつう形) | Ưu tiên 1 | Mới | Câu 1, Câu 2, Câu 3, Câu 6 (+10) | C1: "あ、もう九時五分だ。遅れちゃった…。" |
| 1 | Rút gọn hội thoại: 〜てる・〜ちゃう・〜なきゃ | Ưu tiên 1 | Mới | Câu 1, Câu 2, Câu 3, Câu 34 (+1) | C1: "遅れちゃった" |
| 2 | 〜をください | Ưu tiên 1 | Mới | Câu 17, Câu 25, Câu 29 | C17: "お茶をください" |
| 2 | 〜たいです | Ưu tiên 1 | Ôn | Câu 1, Câu 5, Câu 31, Câu 35 (+1) | C1: "晩ご飯を食べたい。" |
| 2 | 〜ましょうか | Ưu tiên 1 | Mới | Câu 24 | C24: "温めましょうか" |
| 2 | 〜ませんか | Ưu tiên 1 | Mới | Câu 4 | C4: "一緒に見に行きませんか" |
| 2 | 〜ので | Ưu tiên 1 | Ôn | Câu 4 | C4: "夜は割引があるので" |
| 2 | 〜てください | Ưu tiên 1 | Ôn | Câu 25 | C25: "温めてください" |
| 2 | 〜てもいいですか | Ưu tiên 1 | Ôn | Câu 25 | C25: "電子マネーで払ってもいい" |
| 2 | 〜から | Ưu tiên 1 | Ôn | Câu 16, Câu 28 | C16: "今日は勉強したから" |
| 2 | 〜がほしいです | Ưu tiên 2 | Mới | Câu 7, Câu 13 | C7: "傘がほしい" |
| 2 | 〜たり〜たり | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 2 | 〜前に | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 2 | 〜後で | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 2 | 〜てはいけません | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 2 | 〜ながら | Ưu tiên 3 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 3 | 〜へ行きます | Ưu tiên 1 | Mới | Câu 1, Câu 22, Câu 28 | C1: "今日は公園に行" |
| 3 | 〜に行きます | Ưu tiên 1 | Mới | Câu 1, Câu 22, Câu 28 | C1: "今日は公園に行" |
| 3 | 〜で乗り換えます | Ưu tiên 1 | Mới | Câu 16, Câu 17, Câu 18 | C16: "次は乗り換" |
| 3 | 〜までに | Ưu tiên 1 | Mới | Câu 11 | C11: "五時までに" |
| 3 | 〜ことができます | Ưu tiên 1 | Ôn | Câu 11 | C11: "五時までに着くことができ" |
| 3 | 〜てから | Ưu tiên 1 | Ôn | Câu 9 | C9: "これにチャージしてから" |
| 3 | 〜から〜まで | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 3 | 〜より〜のほうが | Ưu tiên 2 | Mới | Câu 5 | C5: "バスのほうが" |
| 3 | 〜の中で一番 | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 3 | 〜ごろ | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 3 | 〜ぐらい | Ưu tiên 3 | Ôn | Câu 28, Câu 36 | C28: "歩いて十分ぐらい" |
| 4 | Tự động từ & Tha động từ: 自動詞・他動詞 | Ưu tiên 1 | Mới | Câu 8, Câu 14, Câu 15, Câu 16 (+6) | C8: "洗濯機も置" |
| 4 | 〜に住んでいます | Ưu tiên 1 | Mới | Câu 2 | C2: "今は古い部屋に住んで" |
| 4 | 〜ています | Ưu tiên 1 | Mới | Câu 2, Câu 4 | C2: "今は古い部屋に住んでいる" |
| 4 | 〜てあります | Ưu tiên 1 | Mới | Câu 15 | C15: "食器はもう棚に入れてある" |
| 4 | 〜ておきます | Ưu tiên 1 | Mới | Câu 20 | C20: "大家さんに聞いておこ" |
| 4 | 〜てしまいます | Ưu tiên 1 | Mới | Câu 25 | C25: "給湯器も壊れてしまい" |
| 4 | 〜てみます | Ưu tiên 1 | Mới | Câu 4 | C4: "見てみよ" |
| 4 | 〜やすい | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 4 | 〜にくい | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 4 | 〜とき | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 4 | 〜てきます | Ưu tiên 3 | Mới | Câu 35, Câu 38 | C35: "引っ越してき" |
| 4 | 〜ていきます | Ưu tiên 3 | Mới | Câu 34 | C34: "お菓子を買って行" |
| 5 | 〜ないで | Ưu tiên 1 | Mới | Câu 17 | C17: "卵は入れないで" |
| 5 | 〜てあげる | Ưu tiên 1 | Mới | Câu 34 | C34: "今日は僕が払ってあげる" |
| 5 | 〜が好きです | Ưu tiên 1 | Mới | Câu 8, Câu 9 | C8: "ユイは魚が好き" |
| 5 | 〜すぎます | Ưu tiên 1 | Mới | Câu 25 | C25: "ちょっと食べすぎ" |
| 5 | 〜てみたいです | Ưu tiên 1 | Mới | Câu 24, Câu 27 | C24: "一つ食べてみる" |
| 5 | 〜にします | Ưu tiên 1 | Mới | Câu 15, Câu 16 | C15: "日替わり定食の大盛りにします" |
| 5 | 〜たいです | Ưu tiên 2 | Ôn | Câu 4, Câu 5, Câu 20, Câu 27 (+1) | C4: "七時に二名で予約したいです" |
| 5 | 〜てみます | Ưu tiên 2 | Ôn | Câu 24, Câu 26, Câu 27 | C24: "一つ食べてみる" |
| 5 | 〜が嫌いです | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 5 | 〜が上手です | Ưu tiên 3 | Mới | Câu 26 | C26: "ユイは料理が上手" |
| 5 | 〜が下手です | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 6 | 〜たら | Ưu tiên 1 | Ôn | Câu 20 | C20: "今日買ったら" |
| 6 | 〜ば | Ưu tiên 1 | Mới | Câu 12 | C12: "他のサイズがあれば" |
| 6 | 〜なら | Ưu tiên 1 | Mới | Câu 12 | C12: "Sなら" |
| 6 | 〜ても | Ưu tiên 1 | Mới | Câu 20 | C20: "税込でも" |
| 6 | 〜のに | Ưu tiên 1 | Ôn | Câu 32 | C32: "新しい服なのに" |
| 6 | 〜そうです（trông có vẻ） | Ưu tiên 1 | Mới | Câu 7, Câu 23 | C7: "暗い色のほうが丈夫そう" |
| 6 | あげる・くれる・もらう | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 6 | 〜より | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 6 | 〜のほうが | Ưu tiên 2 | Mới | Câu 7, Câu 14, Câu 17 | C7: "暗い色のほうが" |
| 6 | 〜と同じ | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 6 | 〜と違います | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 7 | 〜たらどうですか | Ưu tiên 1 | Mới | Câu 28 | C28: "二日休んだらどうですか" |
| 7 | 〜ようにする | Ưu tiên 1 | Mới | Câu 37 | C37: "これからは早く寝るようにする" |
| 7 | 〜が痛いです | Ưu tiên 1 | Mới | Câu 1, Câu 5, Câu 15, Câu 21 (+1) | C1: "喉が痛い" |
| 7 | 〜があります | Ưu tiên 1 | Mới | Câu 2, Câu 9, Câu 21, Câu 25 | C2: "熱がある" |
| 7 | 〜ために | Ưu tiên 1 | Mới | Câu 4 | C4: "早く治すために" |
| 7 | 〜かもしれません | Ưu tiên 1 | Mới | Câu 6 | C6: "風邪かもしれ" |
| 7 | 〜と言われました | Ưu tiên 1 | Mới | Câu 28 | C28: "と言われ" |
| 7 | 〜ないほうがいいです | Ưu tiên 1 | Mới | Câu 4 | C4: "無理をしないほうがいい" |
| 7 | 〜たほうがいいです | Ưu tiên 2 | Ôn | Câu 4 | C4: "病院へ行ったほうがいい" |
| 7 | 〜なければなりません | Ưu tiên 2 | Ôn | Câu 3 | C3: "問診票も書かなきゃ" |
| 7 | 〜ないでください | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 7 | 〜なくて | Ưu tiên 3 | Mới | Câu 23, Câu 25 | C23: "咳が止まらなくて" |
| 8 | 〜てくれる | Ưu tiên 1 | Mới | Câu 6 | C6: "親切に教えてくれる" |
| 8 | 〜てもらう | Ưu tiên 1 | Mới | Câu 6 | C6: "窓口で書いてもらお" |
| 8 | 〜かどうか | Ưu tiên 1 | Mới | Câu 20 | C20: "間に合うかどうか" |
| 8 | 〜ように | Ưu tiên 1 | Mới | Câu 10 | C10: "間違いがないように" |
| 8 | 〜と言います | Ưu tiên 1 | Mới | Câu 10 | C10: "と言いま" |
| 8 | 〜なくてもいいです | Ưu tiên 1 | Mới | Câu 14 | C14: "今日はコピーしなくてもいい" |
| 8 | 〜てもいいですか | Ưu tiên 2 | Ôn | Câu 14 | C14: "今日はコピーしなくてもいい" |
| 8 | 〜ておきます | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 8 | 〜ために | Ưu tiên 3 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 9 | Thể khả năng: 〜られる / 〜える | Ưu tiên 1 | Mới | Câu 33 | C33: "来週のシフトを代わらせてもらえます" |
| 9 | Thể sai khiến: 〜させる / 〜せる | Ưu tiên 1 | Mới | Câu 13, Câu 33 | C13: "まず棚を並べる練習をさせて" |
| 9 | 〜させてください / 〜させてもらえますか | Ưu tiên 1 | Mới | Câu 13 | C13: "まず棚を並べる練習をさせてください" |
| 9 | Tôn kính ngữ: お〜になる・いらっしゃる・おっしゃる | Ưu tiên 1 | Mới | Câu 18, Câu 19, Câu 21, Câu 34 | C18: "いらっしゃいませ" |
| 9 | 〜てはいけません | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 9 | 〜なければなりません | Ưu tiên 2 | Ôn | Câu 17, Câu 25 | C17: "レジも覚えなきゃ" |
| 9 | 〜てみます | Ưu tiên 3 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 10 | Thể bị động: 〜られる / 〜れる | Ưu tiên 1 | Mới | Câu 14 | C14: "家賃は自動で引き落とされる" |
| 10 | Khiêm nhường ngữ: お〜する・伺う・拝見する・いただく | Ưu tiên 1 | Mới | Câu 5 | C5: "窓口に伺" |
| 10 | 〜ていただけますか | Ưu tiên 1 | Mới | Câu 5 | C5: "新しい口座の作り方を教えていただけ" |
| 10 | 〜はずです | Ưu tiên 1 | Mới | Câu 10 | C10: "通帳とカードは一週間で届くはず" |
| 10 | [Từ để hỏi] + か | Ưu tiên 1 | Mới | Câu 20, Câu 33 | C20: "手数料がいくらか" |
| 10 | 〜てしまいます | Ưu tiên 2 | Ôn | Câu 29 | C29: "キャッシュカードをなくしてしまい" |
| 10 | 〜かどうか | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 10 | 〜なければなりません | Ưu tiên 3 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 11 | [Từ để hỏi] + か / 〜か〜か | Ưu tiên 1 | Mới | Câu 15, Câu 34 | C15: "朝食は何時ですか" |
| 11 | 〜たことがある | Ưu tiên 1 | Mới | Câu 2 | C2: "僕は前に行ったことがある" |
| 11 | 〜ようです | Ưu tiên 1 | Mới | Câu 10 | C10: "明日は晴れるようです" |
| 11 | 〜みたいです | Ưu tiên 1 | Mới | Câu 6, Câu 16, Câu 33 | C6: "割引もあるみたい" |
| 11 | 〜らしいです | Ưu tiên 1 | Mới | Câu 2 | C2: "京都は神社とお寺が有名らしい" |
| 11 | 〜てみます | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 11 | 〜ておきます | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 11 | 〜たいです | Ưu tiên 3 | Ôn | Câu 1, Câu 3, Câu 5, Câu 6 (+4) | C1: "週末に旅行に行きたいな" |
| 12 | 〜ばよかった | Ưu tiên 1 | Mới | Câu 2 | C2: "昨日折りたたみ傘を買っておけばよかった" |
| 12 | 〜と聞きました | Ưu tiên 1 | Mới | Câu 1 | C1: "降水確率が八十％だから午後は雨だと聞きました" |
| 12 | 〜でしょう | Ưu tiên 1 | Mới | Câu 38 | C38: "明日は晴れるでしょう" |
| 12 | 〜そうです（nghe nói） | Ưu tiên 1 | Mới | Câu 15 | C15: "夜は大きな花火もあるそうです" |
| 12 | 〜なります / 〜くします | Ưu tiên 1 | Mới | Câu 10, Câu 21, Câu 26 | C10: "エアコンを使って部屋を涼しくする" |
| 12 | 〜かもしれません | Ưu tiên 2 | Ôn | Câu 4, Câu 5 | C4: "台風が来るかもしれ" |
| 12 | 〜そうです（trông có vẻ） | Ưu tiên 2 | Ôn | Câu 3 | C3: "雨が降りそう" |
| 12 | 〜のに | Ưu tiên 3 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 13 | Mệnh lệnh thân mật: 〜ろ / 〜え | Ưu tiên 1 | Mới | Câu 10 | C10: "規則をちゃんと守れ" |
| 13 | Cấm đoán thân mật: V-る + な | Ưu tiên 1 | Mới | Câu 22 | C22: "走るな" |
| 13 | 〜ことになる | Ưu tiên 1 | Mới | Câu 10 | C10: "来月から予約が必要になることになった" |
| 13 | 〜ずに | Ưu tiên 1 | Mới | Câu 13 | C13: "袋は洗わずに" |
| 13 | 〜てはいけません | Ưu tiên 1 | Ôn | Câu 13, Câu 27 | C13: "袋は洗わずに捨ててはいけない" |
| 13 | 〜なければなりません | Ưu tiên 1 | Ôn | Câu 3, Câu 14, Câu 15 | C3: "十一時までに帰らなきゃいけない" |
| 13 | 〜なくてもいいです | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 13 | Bị động sai khiến: 〜させられる | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 14 | 〜と言っていました | Ưu tiên 1 | Mới | Câu 5 | C5: "と言っていました" |
| 14 | 〜ようになる | Ưu tiên 1 | Mới | Câu 17 | C17: "日本語も前よりずっと話せるようになり" |
| 14 | 〜ように見えます | Ưu tiên 1 | Mới | Câu 17 | C17: "大人のように見えます" |
| 14 | 〜と思います | Ưu tiên 1 | Ôn | Câu 30 | C30: "右の店のほうがユイに似合うと思い" |
| 14 | 〜と同じ | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 14 | 〜と違います | Ưu tiên 2 | Ôn | Câu 24, Câu 38 | C24: "味はどう違" |
| 14 | 〜やすい | Ưu tiên 3 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 14 | 〜にくい | Ưu tiên 3 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 15 | Thể ý chí: 〜よう / 〜おう | Ưu tiên 1 | Mới | Câu 5, Câu 6, Câu 25, Câu 26 (+6) | C5: "N4の資格を取ろう" |
| 15 | 〜ようと思っています | Ưu tiên 1 | Mới | Câu 5 | C5: "N4の資格を取ろうと思ってい" |
| 15 | 〜ことにする | Ưu tiên 1 | Mới | Câu 19 | C19: "毎日三十分復習することにしました" |
| 15 | 〜ことにしている | Ưu tiên 1 | Mới | Câu 34 | C34: "僕も毎朝ノートを見直すことにしている" |
| 15 | 〜てほしい | Ưu tiên 1 | Mới | Câu 34 | C34: "ユイにも続けてほしい" |
| 15 | 〜つもりです / 〜予定です | Ưu tiên 1 | Mới | Câu 9, Câu 15, Câu 31 | C9: "申請する予定" |
| 15 | 〜と思います | Ưu tiên 2 | Ôn | Câu 13, Câu 17, Câu 23 | C13: "いいと思う" |
| 15 | 〜ことになる | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 15 | 〜ために | Ưu tiên 3 | Ôn | Câu 16, Câu 39 | C16: "そのために" |
| 16 | 〜ちゃう | Ưu tiên 1 | Mới | Câu 1, Câu 3 | C1: "遅れちゃう" |
| 16 | 〜なきゃ | Ưu tiên 1 | Mới | Câu 11 | C11: "午後は市役所に行かなきゃ" |
| 16 | 〜とく | Ưu tiên 1 | Mới | Câu 4 | C4: "忘れないうちに連絡メモを送っとく" |
| 16 | 〜てる | Ưu tiên 1 | Mới | Câu 6, Câu 9, Câu 30 | C6: "って店員さんが聞いてる" |
| 16 | 〜じゃん | Ưu tiên 1 | Mới | Câu 8 | C8: "日本語が上手になったじゃん" |
| 16 | 〜かな | Ưu tiên 1 | Mới | Câu 8, Câu 9, Câu 11 | C8: "毎日練習したばかりだからかな" |
| 16 | 〜かも | Ưu tiên 1 | Mới | Câu 1 | C1: "遅れちゃうかも" |
| 16 | 〜って | Ưu tiên 1 | Mới | Câu 18, Câu 20, Câu 29, Câu 32 | C18: "って言" |
| 16 | 〜うちに | Ưu tiên 1 | Mới | Câu 4 | C4: "忘れないうちに" |
| 16 | 〜間に | Ưu tiên 1 | Mới | Câu 15, Câu 20 | C15: "授業が終わった間に" |
| 16 | 〜ところ | Ưu tiên 1 | Mới | Câu 10, Câu 28 | C10: "先生ももうすぐ着くところ" |
| 16 | 〜ばかり | Ưu tiên 1 | Mới | Câu 8 | C8: "毎日練習したばかり" |
| 16 | 〜だけ | Ưu tiên 1 | Mới | Câu 15 | C15: "定期券だけ" |
| 16 | 〜しか | Ưu tiên 1 | Mới | Câu 24 | C24: "体調管理は自分しか" |
| 16 | 〜みたいな | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜っぽい | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜向け | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜用 | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜中 | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜前 | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜後 | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜間 | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜くらい | Ưu tiên 2 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜ぐらい | Ưu tiên 2 | Ôn | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜がち | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜気味 | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜内 | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜外 | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜ほど | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜など | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |
| 16 | 〜なんか | Ưu tiên 3 | Mới | Chưa xuất hiện trực tiếp trong 40 câu thoại | — |

> *Ghi chú bảng 3.2:* Riêng Bài 1 liệt kê 23 mẫu `Ưu tiên 1` (42 mẫu `Ưu tiên 2/3` là kiến thức nền/tham khảo đã phân tầng ở mục Ngữ pháp); các Bài 2–16 liệt kê đầy đủ 100% mẫu của từng bài.

## 4. FORMAT TỪNG TRANG & ẢNH CHỤP MÀN HÌNH BÀI 1, BÀI 2

### 4.1. Đặc tả Format từng trang (đọc trực tiếp từ `src/App.tsx` và `src/dialogue-film/DialogueFilmPlayer.tsx`)

- **Từ vựng (`1. Từ vựng lõi` & `2. Tham khảo` — `VocabSection`):**
  - Thanh bộ lọc trên cùng: phân loại `Tất cả`, `Danh từ`, `Tính từ`, `Trạng từ`, `Câu nói ngắn hay dùng`; chuyển chế độ `Dạng bảng` (mặc định, lưu `nihongo16-vocab-view`) / `Dạng thẻ`; nút `Ẩn từ`, `Ẩn nghĩa`, `☆ Chỉ học đã gắn sao`, `Chỉ mục Mới`, ô tìm kiếm `Tìm từ, cách đọc, nghĩa...`.
  - Bảng từ vựng: 4 cột trên Desktop (`Từ vựng` kèm nhãn `Mới/Ôn`, `N4`, loại tính từ | `Nghĩa` | `Ví dụ` kèm nút loa | `Thao tác`: gắn sao `☆/★`, loa đọc từ, đánh dấu `✓ Đã nhớ / ✕ Chưa nhớ`, nút `＋ Flashcard`). Trên Mobile tự xếp dọc gọn không tràn ngang.
- **Động từ (`4. Động từ` — `VerbsSection`):**
  - Thanh công cụ: `Ẩn từ`, `Ẩn nghĩa`, `☆ Chỉ học đã gắn sao`, `Chỉ mục Mới`.
  - Mỗi thẻ động từ: dạng từ điển + furigana, nhãn `Mới/Ôn`, chia **4 thể** (`Thể ます`, `Thể て`, `Thể た`, `Thể ない`), khung trợ từ & cấu trúc đi kèm, ví dụ + nút nghe, `☆` và `＋ Flashcard`.
- **Kanji (`3. Kanji` — `KanjiSection` & `KanjiCard`):**
  - Lưới 2 cột trên Desktop: mỗi thẻ gồm chữ Kanji lớn, âm On, âm Kun, nghĩa Việt, bảng từ ghép (`Từ ghép`, `Cách đọc`, `Nghĩa`, nhãn `Có trong bài / Từ mở rộng`), mỗi dòng từ ghép có nút loa và nút `＋ Flashcard` riêng.
- **Ngữ pháp (`5. Ngữ pháp` — `GrammarSection` & `InlineComparisonCard`):**
  - Bộ lọc: `Tất cả`, `Ưu tiên 1 / 2 / 3`, `☆ Chỉ học đã gắn sao`, `Chỉ mục Mới`.
  - Thẻ mẫu ngữ pháp đúng **4 phần gọn**: Tên mẫu (kèm badge `Ưu tiên 1/2/3` + `Mới/Ôn`), `Công thức`, `Dùng để` (1 câu ngắn), `Ví dụ` (2 câu ngắn kèm nút loa). Không còn dòng `Chú ý / Lưu ý` dài.
  - **Bảng so sánh mẫu dễ lẫn đặt ngay tại chỗ (`InlineComparisonCard`):** tự động gắn ngay dưới thẻ cuối của mỗi nhóm mẫu dễ lẫn (`anchorPatterns`). Desktop 5 cột (`Mẫu`, `Cách chia chi tiết`, `Dùng khi nào`, `Khác nhau & lỗi hay sai`, `Ví dụ` + loa); Mobile xếp thành các thẻ con. Lọc mẫu nào ẩn thì bảng tương ứng tự ẩn.
- **Hội thoại (`9. Hội thoại` / tab `Hội thoại` — `DialogueFilmPlayer`):**
  - Khung hình phim 16:9 cố định phía trên: đã có **30/64 cảnh ảnh phim anime `.webp` (`1280×720`)** (`Bài 1–5` & `Bài 7`: đủ 4/4 cảnh; `Bài 6`: cảnh 1, 2, 4; `Bài 8`: cảnh 1–3). Các cảnh còn lại (`Bài 6 cảnh 3`, `Bài 8 cảnh 4`, `Bài 9–16`: 34/64 cảnh) tự động hiển thị sân khấu SVG (`SceneSvgStage`) chờ đợt reset quota sinh ảnh kế tiếp; nhân vật không cử động miệng; bong bóng thoại gọn phía trên (`~29%–41.6%` chiều cao khung), không che mặt nhân vật.
  - Trong khung hình có chip cảnh/số câu, nút `Dịch / Không dịch` (lưu `hoiThoaiDichViet`), các **cụm bấm được** trong câu thoại để mở thẻ giải thích (`Nghĩa`, `Ngữ pháp`, `Mẹo nhớ`, `Người Nhật dùng khi`, `Ví dụ khác`, nút nghe lại).
  - Phía dưới: thanh điều khiển (`Câu trước`, `Phát/Tạm dừng`, `Câu tiếp`, `Nghe lại`), danh sách kịch bản toàn bài (`dlg-script` **không tự cuộn** khi chạy audio), thanh chọn `Cảnh 1..4`, chế độ `Nghe cả bài / Shadowing / Đóng vai (Cả 2 / Yui / Ren)`, tốc độ & khoảng nghỉ.
- **Flashcard (`8. Flashcard` — `Flashcards`):**
  - Bộ lọc nguồn thẻ: `Tất cả`, `Lõi`, `Tham khảo`, `Từ đã chọn`, `Kanji đã chọn`, `Chưa nhớ`, cùng `Trộn thẻ` và đổi chiều `Nhật → Việt` / `Việt → Nhật`.
  - Hỗ trợ phím tắt `Space` lật thẻ và mũi tên chuyển thẻ; mặt sau hiển thị nghĩa, loa nghe, chia thể động từ hoặc âm Hán/từ ghép (nếu là động từ/kanji), ví dụ và 2 nút `Đã nhớ / Chưa nhớ`.

### 4.2. Ảnh chụp màn hình thực tế Bài 1, Bài 2, Bài 11 & Bài 16 (Desktop `1280×800` & Điện thoại `390×844`)

| Bài | Màn hình | Desktop (`1280×800`) | Điện thoại (`390×844`) |
|---|---|---|---|
| Bài 1 | Từ vựng (Dạng bảng) | [eval-b1-tuvung-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b1-tuvung-desktop.png) | [eval-b1-tuvung-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b1-tuvung-mobile.png) |
| Bài 1 | Ngữ pháp + Bảng so sánh tại chỗ | [bai1-nguphap-inline-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/bai1-nguphap-inline-desktop.png) | [bai1-nguphap-inline-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/bai1-nguphap-inline-mobile.png) |
| Bài 1 | Hội thoại phim | [eval-b1-hoithoai-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b1-hoithoai-desktop.png) | [eval-b1-hoithoai-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b1-hoithoai-mobile.png) |
| Bài 1 | Flashcard | [eval-b1-flashcard-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b1-flashcard-desktop.png) | [eval-b1-flashcard-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b1-flashcard-mobile.png) |
| Bài 2 | Từ vựng (Dạng bảng) | [eval-b2-tuvung-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b2-tuvung-desktop.png) | [eval-b2-tuvung-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b2-tuvung-mobile.png) |
| Bài 2 | Ngữ pháp | [eval-b2-nguphap-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b2-nguphap-desktop.png) | [eval-b2-nguphap-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b2-nguphap-mobile.png) |
| Bài 2 | Hội thoại phim (.webp) | [eval-b2-hoithoai-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b2-hoithoai-desktop.png) | [eval-b2-hoithoai-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b2-hoithoai-mobile.png) |
| Bài 11 | Hội thoại (đủ 〜ようです) | [eval-b11-hoithoai-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b11-hoithoai-desktop.png) | [eval-b11-hoithoai-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b11-hoithoai-mobile.png) |
| Bài 16 | Từ vựng | [eval-b16-tuvung-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b16-tuvung-desktop.png) | [eval-b16-tuvung-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b16-tuvung-mobile.png) |
| Bài 16 | Hội thoại | [eval-b16-hoithoai-desktop.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b16-hoithoai-desktop.png) | [eval-b16-hoithoai-mobile.png](file:///C:/Users/hiend/.gemini/antigravity/brain/35689a90-61b2-4b3f-9b09-8689a732538b/eval-b16-hoithoai-mobile.png) |

## 5. KẾT QUẢ KIỂM TRA ĐÃ CHẠY

| Hạng mục kiểm tra | Lệnh / Cách kiểm chứng | Kết quả thực tế |
|---|---|---|
| TypeScript typecheck | `npm run typecheck` (`tsc -b`) | **PASS** (exit 0) |
| Production build | `npm run build` (`vite build`, `1966 modules transformed`, `3.62s`) | **PASS** (exit 0) |
| Trình duyệt thật Chrome (`Desktop 1280×800` & `Mobile 390×844`) | Playwright + Google Chrome chạy trên `vite preview` cho Bài 2, Bài 11, Bài 16 | **PASS** — `0` console error, `0` page error, `overflowX = false` trên Mobile |
| Audio hội thoại (.mp3 thật, không `speechSynthesis`) | Kiểm tra `DialogueFilmPlayer.tsx` + quét tồn tại trên đĩa + fetch HTTP trên browser | **PASS** — 640/640 file `.mp3` của 16 bài tồn tại dưới `public/assets/dialogue-audio/`; mẫu fetch Bài 2/11/16 trả HTTP `200` (`audio/mpeg`) |
| Audio ngoài hội thoại (.mp3 thu sẵn) | Quét `public/assets/tts/` + click `SpeakBtn` Bài 2 trên Chrome | **PASS** — `5.881/5.881` file `.mp3` (`ja-JP-NanamiNeural`) cho Từ vựng, Ví dụ, Động từ, Kanji, Ngữ pháp, Bảng so sánh, Số đếm, Flashcard; click nút loa Bài 2 gọi `/assets/tts/6dc0f603699b.mp3` trả HTTP `206` |
| Nút `Dịch / Không dịch` trong Hội thoại | Click `.dlg-vi-switch button[data-vi='off']` rồi `['on']` ở Bài 2, Bài 11 & Bài 16 | **PASS** — `.dlg-bubble .vi` chuyển đúng trạng thái `true → false → true` |
| Kịch bản không tự cuộn (`dlg-script`) | Ghi nhận `scrollTop` trước và sau khi bấm `Câu tiếp` 6 lần liên tiếp ở Bài 2, 11, 16 | **PASS** — `scrollBefore = 0`, `scrollAfter = 0` (không tự cuộn) |
| Bong bóng không che mặt nhân vật | Đo tọa độ `.dlg-bubble` trên `.dlg-stage` + đối chiếu ảnh chụp Bài 2, 11, 16 | **PASS** — Bài 2: đáy bong bóng `29.0%` Desktop / `39.4%` Mobile (nằm hoàn toàn trên ảnh phim `.webp` phía trên đầu Yui & Ren); Bài 11/16: `35.9%` Desktop / `34%–41.6%` Mobile |

## 6. PHÂN ĐỊNH RÕ: PHẦN CHẠY THẬT VS PHẦN KHUNG CHỜ / TĨNH

| Thành phần / Tính năng | Trạng thái | Chi tiết kỹ thuật từ mã nguồn |
|---|---|---|
| Dữ liệu 16 bài (`Từ vựng`, `Tham khảo`, `Kanji`, `Động từ`, `Ngữ pháp` + `Bảng so sánh`, `Đọc hiểu`, `Câu hỏi nhanh`, `Luyện nghe`, `Flashcard`) | **Chạy thật 100%** | Toàn bộ dữ liệu biên soạn đầy đủ cho 16 bài trong `src/lessons/lesson01..16.ts`, `comparisons.ts`; toàn bộ ví dụ 1 từ/câu lặp chéo bài và lỗi chính tả đã được viết lại đúng chủ đề. |
| **Hội thoại phim + Audio MP3** (`DialogueFilmPlayer`) | **Chạy thật** | Đầy đủ 64 cảnh / 640 câu thoại cho cả 16 bài kèm 640 file `.mp3` thật, bấm cụm giải thích, Shadowing, Đóng vai (Yui/Ren/Cả 2), `Dịch/Không dịch`, đủ 100% mẫu `Ưu tiên 1` (kể cả `〜ようです` ở Bài 11 Câu 10). |
| **Sân khấu hình ảnh Hội thoại** | **30/64 ảnh phim `.webp` thật + 34/64 sân khấu SVG dự phòng** | Đã sinh và tích hợp 30 ảnh phim anime 16:9 `.webp` (`Bài 1–5` & `Bài 7`: 4/4 cảnh; `Bài 6`: 3/4 cảnh; `Bài 8`: 3/4 cảnh). Còn lại 34 cảnh (`Bài 6-3`, `Bài 8-4`, `Bài 9–16`) tạm giữ sân khấu SVG (`SceneSvgStage`) do chạm giới hạn quota `RESOURCE_EXHAUSTED` (429) của mô hình sinh ảnh. |
| **Phát âm ngoài Hội thoại** (`SpeakBtn`) | **95%+ chạy `.mp3` thu sẵn; phần còn lại dùng giọng máy trình duyệt** | **Chạy `.mp3` thu sẵn (`public/assets/tts/` + `src/tts-manifest.json`, 5.881 file):** Toàn bộ Từ vựng + Ví dụ từ vựng, Động từ (5 thể + ví dụ), Kanji + Từ ghép, Ví dụ Ngữ pháp, Ví dụ Bảng so sánh, Bảng Số đếm, Flashcard. **Còn dùng `window.speechSynthesis` (giọng máy):** Các đoạn văn dài mục `Đọc hiểu`, câu `Luyện nghe` (nhiều lượt cũ), và từ người dùng tự thêm trong `Sổ từ cá nhân`. |
| **Lưu tiến độ, Sổ từ, Cài đặt** | **Chạy thật cục bộ (`localStorage`), không server** | Giữ nguyên 100% các khóa cũ (`nihongo16-marks`, `nihongo16-personal-words`, `nihongo16-starred-*`, `nihongo16-selected-*`, `nihongo16-best-quiz`, `nihongo16-vocab-view`, `nihongo16-furigana`, `bai1-theme`, `hoiThoaiDichViet`). |
| **Tab `Lộ trình N4+` & `Hướng dẫn lên repo`** | **Nội dung tĩnh tham khảo** | Hiển thị `ROADMAP_LESSONS`, `N4_COVERAGE` và `REPO_GUIDE_STEPS` từ `src/data.ts`. |
| **Sách bài tập / Backend tài khoản / Chấm phát âm AI bằng micro** | **Chưa làm (ngoài phạm vi hiện tại)** | Hiện chưa có module thu âm chấm phát âm AI, chưa có backend đồng bộ đa thiết bị và chưa xuất sách bài tập. |
