import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[10]!;

export const LESSON_11: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Du lịch",
  headerBlurb: BASE.headerBlurb,
  vocabSub: BASE.vocabSub,
  verbsSub: BASE.verbsSub,
  grammarSub: BASE.grammarSub,
  numbersTitle: BASE.numbersTitle,
  numbersSub: BASE.numbersSub,
  numberTables: BASE.numberTables,
  cando: BASE.cando,
  vocabGroups: [
  {
    "id": "l11-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l11v-ryokou",
        "jp": "旅行",
        "reading": "りょこう",
        "vi": "du lịch / chuyến đi",
        "ex": "京都《きょうと》へ 旅行《りょこう》します。",
        "exVi": "Tôi đi du lịch Kyoto.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-kankouchi",
        "jp": "観光地",
        "reading": "かんこうち",
        "vi": "điểm du lịch / khu tham quan",
        "ex": "京都《きょうと》は 有名《ゆうめい》な 観光地《かんこうち》です。",
        "exVi": "Kyoto là điểm du lịch nổi tiếng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-ホテル",
        "jp": "ホテル",
        "reading": "ホテル",
        "vi": "khách sạn",
        "ex": "駅《えき》の 近《ちか》くの ホテルを 予約《よやく》しました。",
        "exVi": "Tôi đã đặt khách sạn gần ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-ryokan",
        "jp": "旅館",
        "reading": "りょかん",
        "vi": "nhà trọ kiểu Nhật",
        "ex": "旅館《りょかん》は 京都駅《きょうとえき》の 近《ちか》くです。",
        "exVi": "Nhà trọ ở gần ga Kyoto.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-yoyaku",
        "jp": "予約",
        "reading": "よやく",
        "vi": "đặt phòng / đặt vé trước",
        "ex": "人気《にんき》の 温泉《おんせん》 旅館《りょかん》は 2ヶ月前《にかげつまえ》に 予約《よやく》します。",
        "exVi": "Lữ quán suối nước nóng nổi tiếng phải đặt phòng trước hai tháng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-部屋",
        "jp": "部屋",
        "reading": "へや",
        "vi": "Căn phòng",
        "ex": "ホテルの 窓《まど》から 海《うみ》が 見《み》える 部屋《へや》を 予約《よやく》しました。",
        "exVi": "Tôi đã đặt căn phòng khách sạn nhìn ra biển từ cửa sổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-kagi",
        "jp": "鍵",
        "reading": "かぎ",
        "vi": "chìa khóa",
        "ex": "部屋《へや》の 鍵《かぎ》を なくしました。",
        "exVi": "Tôi đã làm mất chìa khóa phòng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-choushoku",
        "jp": "朝食",
        "reading": "ちょうしょく",
        "vi": "bữa sáng (lịch sự, tại khách sạn)",
        "ex": "ホテルの 朝食《ちょうしょく》 バイキングは 朝《あさ》 7時《しちじ》から 9時《くじ》までです。",
        "exVi": "Buffet sáng của khách sạn phục vụ từ 7 giờ đến 9 giờ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-夕食",
        "jp": "夕食",
        "reading": "ゆうしょく",
        "vi": "bữa tối",
        "ex": "旅館《りょかん》の 夕食《ゆうしょく》は 六時《ろくじ》からです。",
        "exVi": "Bữa tối ở lữ quán bắt đầu từ 6 giờ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-onsen",
        "jp": "温泉",
        "reading": "おんせん",
        "vi": "suối nước nóng",
        "ex": "旅館《りょかん》に 温泉《おんせん》が あります。",
        "exVi": "Nhà trọ có suối nước nóng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-jinja",
        "jp": "神社",
        "reading": "じんじゃ",
        "vi": "đền Thần đạo",
        "ex": "神社《じんじゃ》は 静《しず》かです。",
        "exVi": "Đền Thần đạo thì yên tĩnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-寺",
        "jp": "寺",
        "reading": "てら",
        "vi": "ngôi chùa",
        "ex": "京都《きょうと》で 古《ふる》い お寺《てら》を たくさん 見《み》ました。",
        "exVi": "Ở Kyoto tôi đã đi thăm nhiều ngôi chùa cổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-城",
        "jp": "城",
        "reading": "しろ",
        "vi": "lâu đài / thành cổ",
        "ex": "桜《さくら》の 季節《きせつ》の お城《しろ》は とても 美《うつく》しいです。",
        "exVi": "Lâu đài vào mùa hoa anh đào rất đẹp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-hakubutsukan",
        "jp": "博物館",
        "reading": "はくぶつかん",
        "vi": "bảo tàng",
        "ex": "博物館《はくぶつかん》は 月曜日《げつようび》が 休《やす》みです。",
        "exVi": "Bảo tàng nghỉ vào thứ Hai.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-美術館",
        "jp": "美術館",
        "reading": "びじゅつかん",
        "vi": "Bảo tàng mỹ thuật",
        "ex": "雨《あめ》の 日《ひ》は 予定《よてい》を 変《か》えて 箱根《はこね》の 美術館《びじゅつかん》へ 行《い》きました。",
        "exVi": "Trời mưa nên tôi đổi lịch trình sang tham quan bảo tàng mỹ thuật Hakone.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-公園",
        "jp": "公園",
        "reading": "こうえん",
        "vi": "Công viên",
        "ex": "奈良《なら》 公園《こうえん》では 鹿《しか》に せんべいを あげる 体験《たいけん》が できます。",
        "exVi": "Ở công viên Nara có thể trải nghiệm cho hươu ăn bánh quy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-海",
        "jp": "海",
        "reading": "うみ",
        "vi": "Biển",
        "ex": "沖縄《おきなわ》の 青《あお》い 海《うみ》を 見《み》て 思《おも》わず 感動《かんどう》しました。",
        "exVi": "Ngắm biển xanh Okinawa làm tôi xúc động thực sự.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-山",
        "jp": "山",
        "reading": "やま",
        "vi": "Ngọn núi",
        "ex": "秋《あき》に ロープウェイに 乗《の》って 山《やま》の 上《うえ》から 景色《けしき》を 眺《なが》めました。",
        "exVi": "Mùa thu tôi đi cáp treo lên đỉnh núi ngắm toàn cảnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-川",
        "jp": "川",
        "reading": "かわ",
        "vi": "Con sông",
        "ex": "京都《きょうと》の 嵐山《あらしやま》で 川《かわ》沿《ぞ》いを 散歩《さんぽ》しながら 写真《しゃしん》を 撮《と》りました。",
        "exVi": "Ở Arashiyama Kyoto tôi vừa dạo dọc bờ sông vừa chụp ảnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-湖",
        "jp": "湖",
        "reading": "みずうみ",
        "vi": "hồ nước",
        "ex": "山《やま》の 上《うえ》から 広《ひろ》い 湖《みずうみ》が 見《み》えます。",
        "exVi": "Từ trên núi có thể nhìn thấy hồ nước rộng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-島",
        "jp": "島",
        "reading": "しま",
        "vi": "hòn đảo",
        "ex": "夏休《なつやす》みに 船《ふね》で 小《ちい》さい 島《しま》へ 行《い》きます。",
        "exVi": "Kỳ nghỉ hè tôi đi thuyền ra đảo nhỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-森",
        "jp": "森",
        "reading": "もり",
        "vi": "khu rừng",
        "ex": "朝《あさ》、ホテルの 裏《うら》の 森《もり》を 散歩《さんぽ》します。",
        "exVi": "Buổi sáng tôi đi dạo trong rừng phía sau khách sạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-花",
        "jp": "花",
        "reading": "はな",
        "vi": "hoa / bông hoa",
        "ex": "北海道《ほっかいどう》の 広《ひろ》い 畑《はたけ》に カラフルな 花《はな》が 一面《いちめん》 咲《さ》いていました。",
        "exVi": "Trên cánh đồng rộng ở Hokkaido hoa sặc sỡ nở rợp trời.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-桜",
        "jp": "桜",
        "reading": "さくら",
        "vi": "Hoa anh đào",
        "ex": "春《はる》の 旅行《りょこう》では ライトアップされた 夜《よる》の 桜《さくら》を 見《み》ました。",
        "exVi": "Chuyến du lịch mùa xuân tôi được ngắm hoa anh đào lên đèn buổi tối.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-紅葉",
        "jp": "紅葉",
        "reading": "こうよう",
        "vi": "lá đỏ mùa thu",
        "ex": "11月《じゅういちがつ》の お寺《てら》は 真っ赤《まっか》な 紅葉《こうよう》が とても 美《うつく》しいです。",
        "exVi": "Tháng 11 ngôi chùa chìm trong sắc lá đỏ mùa thu tuyệt đẹp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-雪",
        "jp": "雪",
        "reading": "ゆき",
        "vi": "Tuyết",
        "ex": "冬《ふゆ》の 白川郷《しらかわごう》は 白《しろ》い 雪《ゆき》が 積《つ》もって 絵《え》の ようでした。",
        "exVi": "Làng cổ Shirakawa-go mùa đông tuyết trắng phủ dày đẹp như tranh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-keshiki",
        "jp": "景色",
        "reading": "けしき",
        "vi": "phong cảnh / cảnh vật",
        "ex": "景色《けしき》が 素晴《すば》らしいです。",
        "exVi": "Phong cảnh tuyệt đẹp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-shashin",
        "jp": "写真",
        "reading": "しゃしん",
        "vi": "ảnh / bức ảnh",
        "ex": "写真《しゃしん》を 撮《と》ります。",
        "exVi": "Tôi chụp ảnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-chizu",
        "jp": "地図",
        "reading": "ちず",
        "vi": "bản đồ (ôn Bài 3)",
        "ex": "地図《ちず》を 見《み》ながら 歩《ある》きます。",
        "exVi": "Tôi vừa xem bản đồ vừa đi bộ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-annaijo",
        "jp": "案内所",
        "reading": "あんないじょ",
        "vi": "quầy thông tin / hướng dẫn du lịch",
        "ex": "案内所《あんないじょ》で 地図《ちず》を もらいます。",
        "exVi": "Tôi nhận bản đồ ở quầy thông tin.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-土産",
        "jp": "土産",
        "reading": "みやげ",
        "vi": "quà lưu niệm",
        "ex": "家族《かぞく》に お土産《みやげ》の お菓子《かし》を 買《か》います。",
        "exVi": "Tôi mua bánh kẹo làm quà cho gia đình.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-切符",
        "jp": "切符",
        "reading": "きっぷ",
        "vi": "vé (tàu, xe)",
        "ex": "新幹線《しんかんせん》の 切符《きっぷ》は スマホの QRコードでも 改札《かいさつ》を 通《とお》れます。",
        "exVi": "Vé tàu Shinkansen có thể quét mã QR trên điện thoại để qua cửa soát vé.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-電車",
        "jp": "電車",
        "reading": "でんしゃ",
        "vi": "Tàu điện",
        "ex": "観光地《かんこうち》では 1日《いちにち》 乗り《のり》放題《ほうだい》の 電車《でんしゃ》 パスを 買《か》うと お得《とく》です。",
        "exVi": "Ở điểm du lịch mua vé tàu đi không giới hạn trong 1 ngày rất hời.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-バス",
        "jp": "バス",
        "reading": "バス",
        "vi": "Xe buýt",
        "ex": "駅前《えきまえ》から 観光《かんこう》 周遊《しゅうゆう》 バスに 乗《の》ると 名所《めいしょ》を 楽《らく》に 回《まわ》れます。",
        "exVi": "Lên xe buýt tham quan vòng quanh trước ga thì đi các điểm nổi tiếng rất nhàn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-飛行機",
        "jp": "飛行機",
        "reading": "ひこうき",
        "vi": "Máy bay",
        "ex": "九州《きゅうしゅう》へは 飛行機《ひこうき》なら 2時間《にじかん》ぐらいで 着《つ》きます。",
        "exVi": "Đi Kyushu bằng máy bay chỉ mất tầm 2 tiếng là tới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-空港",
        "jp": "空港",
        "reading": "くうこう",
        "vi": "sân bay",
        "ex": "出発《しゅっぱつ》の 2時間前《にじかんまえ》には 空港《くうこう》の チェックイン カウンターへ 行《い》きます。",
        "exVi": "Tôi ra quầy làm thủ tục sân bay trước giờ bay 2 tiếng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-nimotsu",
        "jp": "荷物",
        "reading": "にもつ",
        "vi": "hành lý / đồ đạc mang theo",
        "ex": "荷物《にもつ》は 部屋《へや》に 置《お》きます。",
        "exVi": "Tôi để hành lý ở trong phòng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-パスポート",
        "jp": "パスポート",
        "reading": "パスポート",
        "vi": "hộ chiếu",
        "ex": "ホテルの チェックインで 外国人《がいこくじん》は パスポートの 提示《ていじ》が 必要《ひつよう》です。",
        "exVi": "Khi nhận phòng khách sạn người nước ngoài cần xuất trình hộ chiếu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-保険",
        "jp": "保険",
        "reading": "ほけん",
        "vi": "bảo hiểm",
        "ex": "スキー 旅行《りょこう》に 行くときは けがに 備《そな》えて 旅行《りょこう》 保険《ほけん》に 入《はい》りました。",
        "exVi": "Đi du lịch trượt tuyết tôi mua sẵn bảo hiểm du lịch phòng chấn thương.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-天気",
        "jp": "天気",
        "reading": "てんき",
        "vi": "Thời tiết",
        "ex": "明日《あした》は 天気《てんき》が 良《よ》さそうなので 富士山《ふじさん》が はっきり 見《み》えるでしょう。",
        "exVi": "Ngày mai thời tiết có vẻ đẹp nên chắc sẽ thấy rõ núi Phú Sĩ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-季節",
        "jp": "季節",
        "reading": "きせつ",
        "vi": "Mùa / Mùa (trong 4 mùa)",
        "ex": "日本《にほん》は 春《はる》と 秋《あき》が 一番《いちばん》 旅行《りょこう》しやすい 季節《きせつ》です。",
        "exVi": "Mùa xuân và mùa thu ở Nhật là mùa dễ đi du lịch nhất.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-祭り",
        "jp": "祭り",
        "reading": "まつり",
        "vi": "lễ hội",
        "ex": "夏《なつ》の お祭《まつ》りに 浴衣《ゆかた》を 着《き》て 行《い》きます。",
        "exVi": "Tôi mặc yukata đi lễ hội mùa hè.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-イベント",
        "jp": "イベント",
        "reading": "イベント",
        "vi": "Sự kiện",
        "ex": "週末《しゅうまつ》に 駅前《えきまえ》の 公園《こうえん》で グルメ イベントが 開《ひら》かれます。",
        "exVi": "Cuối tuần có sự kiện ẩm thực tổ chức ở công viên trước ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-チケット",
        "jp": "チケット",
        "reading": "チケット",
        "vi": "Vé (xem nhạc, thể thao, sự kiện)",
        "ex": "テーマパークの チケットは 事前《じぜん》に ネットから 買《か》っておきました。",
        "exVi": "Vé công viên giải trí tôi đã mua trước trên mạng rồi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-料金",
        "jp": "料金",
        "reading": "りょうきん",
        "vi": "cước phí / giá vé",
        "ex": "博物館《はくぶつかん》の 入館《にゅうかん》 料金《りょうきん》は 学生証《がくせいしょう》を 見《み》せると 半額《はんがく》に なります。",
        "exVi": "Phí vào cửa bảo tàng được giảm một nửa khi xuất trình thẻ sinh viên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-割引",
        "jp": "割引",
        "reading": "わりびき",
        "vi": "giảm giá (theo phần)",
        "ex": "早割《はやわり》を 使《つか》えば 新幹線《しんかんせん》も 2割《にわり》 割引《わりびき》で 乗《の》れます。",
        "exVi": "Nếu đặt sớm có thể đi tàu Shinkansen với giá giảm 20%.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-ガイド",
        "jp": "ガイド",
        "reading": "ガイド",
        "vi": "hướng dẫn viên",
        "ex": "観光地《かんこうち》で ガイドの 説明《せつめい》を 聞《き》きます。",
        "exVi": "Tôi nghe hướng dẫn viên thuyết minh tại điểm tham quan.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-ツアー",
        "jp": "ツアー",
        "reading": "ツアー",
        "vi": "Chuyến du lịch trọn gói (tour)",
        "ex": "バスツアーに 参加《さんか》すれば 名所《めいしょ》を 効率《こうりつ》よく 回《まわ》れます。",
        "exVi": "Tham gia tour xe buýt thì tham quan được các danh thắng rất gọn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-自由時間",
        "jp": "自由時間",
        "reading": "じゆうじかん",
        "vi": "thời gian tự do",
        "ex": "午後《ごご》は 二時間《にじかん》 自由時間《じゆうじかん》が あります。",
        "exVi": "Buổi chiều có 2 tiếng thời gian tự do.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-集合場所",
        "jp": "集合場所",
        "reading": "しゅうごうばしょ",
        "vi": "điểm tập trung",
        "ex": "三時《さんじ》に 駅《えき》の 前《まえ》の 集合場所《しゅうごうばしょ》へ 戻《もど》ります。",
        "exVi": "3 giờ quay lại điểm tập trung trước nhà ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-出発",
        "jp": "出発",
        "reading": "しゅっぱつ",
        "vi": "khởi hành / xuất phát",
        "ex": "朝《あさ》 8時《はちじ》に ホテルを 出発《しゅっぱつ》して 清水寺《きよみずでら》へ 向《む》かいます。",
        "exVi": "Sáng 8 giờ tôi xuất phát từ khách sạn đi chùa Kiyomizu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-到着",
        "jp": "到着",
        "reading": "とうちゃく",
        "vi": "đến nơi / tới nơi",
        "ex": "予定《よてい》より 少し 遅《おく》れて 午後《ごご》 3時《さんじ》に 旅館《りょかん》に 到着《とうちゃく》しました。",
        "exVi": "Tới lữ quán vào lúc 3 giờ chiều hơi muộn hơn dự kiến chút.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-帰り",
        "jp": "帰り",
        "reading": "かえり",
        "vi": "lúc về / chiều về",
        "ex": "旅行《りょこう》の 帰《かえ》りは 新幹線《しんかんせん》に 乗《の》ります。",
        "exVi": "Chiều về của chuyến du lịch tôi đi Shinkansen.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11v-思い出",
        "jp": "思い出",
        "reading": "おもいで",
        "vi": "kỷ niệm / hồi ức",
        "ex": "友達《ともだち》と 着物《きもの》を 着《き》て 撮《と》った 写真《しゃしん》は 一生《いっしょう》の 思《おも》い出《で》です。",
        "exVi": "Những tấm ảnh mặc kimono chụp cùng bạn bè là kỷ niệm đáng nhớ cả đời.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l11-exp-front",
        "jp": "フロント",
        "reading": "フロント",
        "vi": "quầy lễ tân khách sạn",
        "ex": "チェックインの 前《まえ》に フロントで 荷物《にもつ》を 預《あず》けます。",
        "exVi": "Trước giờ nhận phòng tôi gửi hành lý ở quầy lễ tân.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l11-exp-rotenburo",
        "jp": "露天風呂",
        "reading": "ろてんぶろ",
        "vi": "suối nước nóng ngoài trời",
        "ex": "旅館《りょかん》の 露天風呂《ろてんぶろ》に 入《はい》って ゆっくり しました。",
        "exVi": "Tôi ngâm mình thư giãn ở bồn tắm ngoài trời của lữ quán.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l11-exp-panfuretto",
        "jp": "パンフレット",
        "reading": "パンフレット",
        "vi": "tờ rơi hướng dẫn du lịch",
        "ex": "観光《かんこう》 案内所《あんないじょ》で 地図《ちず》と パンフレットを もらいます。",
        "exVi": "Tôi lấy bản đồ và tờ rơi ở trung tâm hướng dẫn du lịch.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l11v-exp-1",
        "isExpanded": true,
        "jp": "チェックアウト",
        "reading": "チェックアウト",
        "vi": "làm thủ tục trả phòng",
        "ex": "翌朝《よくあさ》 10時《じゅうじ》までに 鍵《かぎ》を 返《かえ》して チェックアウトします。",
        "exVi": "Sáng hôm sau phải trả chìa khóa và trả phòng trước 10 giờ.",
        "layer": "core"
      },
      {
        "id": "l11v-exp-2",
        "isExpanded": true,
        "jp": "観光案内所",
        "reading": "かんこうあんないじょ",
        "vi": "trung tâm hướng dẫn du lịch",
        "ex": "初めて《はじめて》の 町《まち》では 駅前《えきまえ》の 観光《かんこう》 案内所《あんないじょ》で 地図《ちず》を もらいます。",
        "exVi": "Tới thành phố lạ tôi ghé trung tâm hướng dẫn du lịch trước ga xin bản đồ.",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l11-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l11v-美しい",
        "jp": "美しい",
        "reading": "うつくしい",
        "vi": "đẹp đẽ / mỹ lệ",
        "ex": "湖《みずうみ》に 映《うつ》った 逆《さか》さ 富士《ふじ》の 姿《すがた》は 本当《ほんとう》に 美《うつく》しかったです。",
        "exVi": "Hình ảnh núi Phú Sĩ soi bóng xuống mặt hồ thật sự vô cùng mỹ lệ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-きれいな",
        "jp": "きれいな",
        "reading": "きれい",
        "vi": "Đẹp, sạch",
        "ex": "老舗《しにせ》 旅館《りょかん》の 中庭《なかにわ》と 温泉《おんせん》は とても きれいでした。",
        "exVi": "Khu vườn trong và suối nước nóng của lữ quán lâu đời rất sạch đẹp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-yuumei",
        "jp": "有名な",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "ex": "金閣寺《きんかくじ》は 有名《ゆうめい》です。",
        "exVi": "Chùa Kinkaku-ji nổi tiếng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-人気な",
        "jp": "人気な",
        "reading": "にんき",
        "vi": "được ưa chuộng / hot",
        "ex": "外国《がいこく》人《じん》 観光客《かんこうきゃく》に 人気《にんき》な スポットは 朝《あさ》早《はや》く 行《い》くのが おすすめです。",
        "exVi": "Điểm du lịch hot với khách quốc tế nên đi từ sáng sớm cho vắng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-静かな",
        "jp": "静かな",
        "reading": "しずか",
        "vi": "Trầm, yên lặng",
        "ex": "朝《あさ》早《はや》くの 竹林《ちくりん》の 小道《こみち》は 観光客《かんこうきゃく》が 少なくて 静《しず》かでした。",
        "exVi": "Con đường rừng trúc sáng sớm ít khách nên yên tĩnh vô cùng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-にぎやかな",
        "jp": "にぎやかな",
        "reading": "にぎやか",
        "vi": "nhộn nhịp / đông vui",
        "ex": "大阪《おおさか》の 道頓堀《どうとんぼり》は 夜《よる》も 看板《かんばん》が 明《あか》るくて にぎやかです。",
        "exVi": "Khu Dotonbori ở Osaka ban đêm biển hiệu sáng rực và nhộn nhịp lắm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-広い",
        "jp": "広い",
        "reading": "ひろい",
        "vi": "Rộng, rộng rãi",
        "ex": "露天風呂《ろてんぶろ》が 広《ひろ》くて ゆっくり 足《あし》を 伸《の》ばせました。",
        "exVi": "Bể tắm lộ thiên rộng rãi nên duỗi chân ngâm mình rất thoải mái.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-狭い",
        "jp": "狭い",
        "reading": "せまい",
        "vi": "hẹp / chật",
        "ex": "ビジネスホテルの ユニットバスは 少《すこ》し 狭《せま》いですが 清潔《せいけつ》です。",
        "exVi": "Phòng tắm ở khách sạn công tác hơi nhỏ nhưng rất sạch sẽ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-高い",
        "jp": "高い",
        "reading": "たかい",
        "vi": "đắt / cao",
        "ex": "ゴールデンウィークは 飛行機《ひこうき》も ホテルも 普段《ふだん》より 高《たか》くなります。",
        "exVi": "Dịp Tuần lễ Vàng cả vé máy bay lẫn khách sạn đều đắt hơn bình thường.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-低い",
        "jp": "低い",
        "reading": "ひくい",
        "vi": "Thấp",
        "ex": "冬《ふゆ》の 北海道《ほっかいどう》は 気温《きおん》が 低《ひく》いので 防寒着《ぼうかんぎ》が 欠かせません。",
        "exVi": "Mùa đông Hokkaido nhiệt độ xuống thấp nên không thể thiếu áo ấm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-暑い",
        "jp": "暑い",
        "reading": "あつい",
        "vi": "Nóng (thời tiết, nhiệt độ phòng)",
        "ex": "8月《はちがつ》の 京都《きょうと》は 盆地《ぼんち》なので とても 暑《あつ》いです。",
        "exVi": "Kyoto tháng 8 nằm trong thung lũng nên trời rất nóng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-寒い",
        "jp": "寒い",
        "reading": "さむい",
        "vi": "Lạnh, rét (thời tiết)",
        "ex": "山頂《さんちょう》の ロープウェイ 駅《えき》は 風《かぜ》が 強《つよ》くて 真夏《まなつ》でも 寒《さむ》いです。",
        "exVi": "Ga cáp treo trên đỉnh núi gió thổi mạnh nên kể cả giữa hè vẫn lạnh.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-暖かい",
        "jp": "暖かい",
        "reading": "あたたかい",
        "vi": "Ấm áp (thời tiết, khí hậu)",
        "ex": "2月《にがつ》でも 沖縄《おきなわ》の 昼間《ひるま》は 春《はる》のように 暖《あたた》かいです。",
        "exVi": "Kể cả tháng Hai ban ngày ở Okinawa vẫn ấm áp như mùa xuân.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-涼しい",
        "jp": "涼しい",
        "reading": "すずしい",
        "vi": "Mát mẻ (thời tiết, gió)",
        "ex": "夏休《なつやす》みに 軽井沢《かるいざわ》へ 行《い》くと 都会《とかい》より ずっと 涼《すず》しくて 快適《かいてき》です。",
        "exVi": "Nghỉ hè lên cao nguyên Karuizawa mát mẻ dễ chịu hơn trong thành phố nhiều.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l11v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "駅前《えきまえ》の ホテルは 荷物《にもつ》を 預《あず》けて すぐ 観光《かんこう》できて 便利《べんり》です。",
        "exVi": "Khách sạn ngay trước ga gửi đồ xong là đi tham quan luôn rất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "山《やま》の 中《なか》の 温泉《おんせん》地《ち》は 車《くるま》が ないと 移動《いどう》が 不便《ふべん》です。",
        "exVi": "Khu suối nước nóng trong núi nếu không có xe riêng đi lại hơi bất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-安全な",
        "jp": "安全な",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "夜《よる》 歩《ある》いても 街《まち》が 明るくて 安全《あんぜん》なので 一人旅《ひとりたび》でも 安心《あんしん》です。",
        "exVi": "Ban đêm phố sáng sủa và an toàn nên đi du lịch một mình cũng rất yên tâm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l11v-危険な",
        "jp": "危険な",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "冬《ふゆ》の 山道《やまみち》は 路面《ろめん》が 凍《こお》って 滑り《すべり》やすいので 危険《きけん》です。",
        "exVi": "Đường núi mùa đông mặt đường đóng băng dễ trơn trượt rất nguy hiểm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      }
    ]
  },
  {
    "id": "l11-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l11v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / kỹ",
        "ex": "地図《ちず》と 乗《の》り換《か》え アプリを よく 調《しら》べてから 出発《しゅっぱつ》しました。",
        "exVi": "Tôi tra kỹ bản đồ và ứng dụng chuyển tàu rồi mới xuất phát.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "観光《かんこう》の 途中《とちゅう》で 時々《ときどき》、ご当地《とうち》グルメを 味《あじ》わいます。",
        "exVi": "Trên đường đi chơi thỉnh thoảng tôi dừng lại thưởng thức đặc sản địa phương.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "空港《くうこう》に 着《つ》いたら まず ポケットWi-Fiを すぐ 受《う》け取《と》ります。",
        "exVi": "Vừa xuống sân bay là tôi đi nhận ngay bộ phát Wi-Fi bỏ túi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "連休《れんきゅう》の 旅館《りょかん》は 人気《にんき》が あって もう 満室《まんしつ》でした。",
        "exVi": "Lữ quán dịp nghỉ lễ dài đông khách nên đã hết phòng rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "荷物《にもつ》の パッキングが まだ 半分《はんぶん》しか 終《お》わっていません。",
        "exVi": "Việc xếp hành lý mới xong được một nửa thôi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-全部",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "Toàn bộ, tất cả",
        "ex": "お土産《みやげ》を 買《か》い過《す》ぎて スーツケースに 全部《ぜんぶ》 入《はい》りきらないかも。",
        "exVi": "Mua quà nhiều quá khéo không nhét hết vừa vào va li mất.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "お寺《てら》の 参道《さんどう》は 坂《さか》が 少《すこ》し 急《きゅう》なので 歩《ある》きやすい 靴《くつ》で 行《い》きます。",
        "exVi": "Đường lên chùa dốc hơi đứng một chút nên tôi đi giày dễ đi bộ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "旅先《たびさき》で 景色《けしき》や 料理《りょうり》の 写真《しゃしん》を たくさん 撮《と》りました。",
        "exVi": "Ở nơi du lịch tôi đã chụp rất nhiều ảnh phong cảnh và món ăn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "せっかくだから 観光地《かんこうち》を 急《いそ》がずに ゆっくり 見物《けんぶつ》しましょう。",
        "exVi": "Đã mất công tới rồi thì cứ thong thả ngắm cảnh đừng vội nhé.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l11v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "混雑《こんざつ》を 避《さ》けるため 人気《にんき》の お寺《てら》には 朝《あさ》 早《はや》く 行《い》きました。",
        "exVi": "Để tránh đông đúc tôi đi chùa nổi tiếng từ sáng sớm.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l11-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l11v-予約したいです",
        "jp": "予約したいです",
        "reading": "よやくしたいです",
        "vi": "tôi muốn đặt phòng / đặt chỗ",
        "ex": "来月《らいげつ》の 金曜日《きんようび》から 2泊《にはく》、海《うみ》側《がわ》の 部屋《へや》を 予約《よやく》したいです。",
        "exVi": "Tôi muốn đặt phòng hướng biển 2 đêm từ thứ Sáu tháng sau.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-チェックインをお願いします",
        "jp": "チェックインをお願いします",
        "reading": "チェックインをおねがいします",
        "vi": "cho tôi làm thủ tục nhận phòng",
        "ex": "予約《よやく》した リンです。チェックインを お願《ねが》いします。",
        "exVi": "Tôi là Linh đã đặt trước, cho tôi nhận phòng ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-朝食は何時ですか",
        "jp": "朝食は何時ですか",
        "reading": "ちょうしょくはなんじですか",
        "vi": "bữa sáng lúc mấy giờ ạ",
        "ex": "明日《あした》の 朝食《ちょうしょく》は 何時《なんじ》から ですか。",
        "exVi": "Bữa sáng ngày mai bắt đầu lúc mấy giờ ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-観光地はどこですか",
        "jp": "観光地はどこですか",
        "reading": "かんこうちはどこですか",
        "vi": "điểm tham quan nổi tiếng ở đâu ạ",
        "ex": "この 町《まち》で おすすめの 観光地《かんこうち》は どこですか。",
        "exVi": "Ở thị trấn này có điểm tham quan nào gợi ý ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-写真を撮ってもいいですか",
        "jp": "写真を撮ってもいいですか",
        "reading": "しゃしんをとってもいいですか",
        "vi": "tôi chụp ảnh được không ạ",
        "ex": "すみません、ここで 写真《しゃしん》を 撮《と》ってもいいですか。",
        "exVi": "Xin lỗi, tôi chụp ảnh ở đây được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-荷物を預けられますか",
        "jp": "荷物を預けられますか",
        "reading": "にもつをあずけられますか",
        "vi": "có gửi hành lý được không ạ",
        "ex": "チェックインの 前《まえ》に 荷物《にもつ》を 預《あず》けられますか。",
        "exVi": "Trước giờ nhận phòng tôi gửi hành lý ở đây được không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-土産を買いたいです",
        "jp": "土産を買いたいです",
        "reading": "みやげをかいたいです",
        "vi": "tôi muốn mua quà lưu niệm",
        "ex": "駅《えき》で 日本《にほん》の お土産《みやげ》を 買《か》いたいです。",
        "exVi": "Tôi muốn mua quà Nhật Bản ở nhà ga.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-道に迷いました",
        "jp": "道に迷いました",
        "reading": "みちにまよいました",
        "vi": "tôi bị lạc đường rồi",
        "ex": "すみません、道《みち》に 迷《まよ》いました。",
        "exVi": "Xin lỗi, tôi bị lạc đường rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l11v-ようこそ",
        "jp": "ようこそ",
        "reading": "ようこそ",
        "vi": "chào mừng quý khách",
        "ex": "「京都《きょうと》へ ようこそ！」",
        "exVi": "Chào mừng quý khách đến với Kyoto!",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l11v-ご予約のお名前は",
        "jp": "ご予約のお名前は",
        "reading": "ごよやくのおなまえは",
        "vi": "quý khách đặt phòng dưới tên gì ạ",
        "ex": "「いらっしゃいませ。ご予約《よやく》の お名前《なまえ》は？」",
        "exVi": "Xin hỏi quý khách đặt phòng tên là gì ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l11v-朝食は七時からです",
        "jp": "朝食は七時からです",
        "reading": "ちょうしょくはしちじからです",
        "vi": "bữa sáng phục vụ từ 7 giờ",
        "ex": "「朝食《ちょうしょく》は 一階《いっかい》の 食堂《しょくどう》で 七時《しちじ》からです。」",
        "exVi": "Bữa sáng phục vụ từ 7 giờ tại phòng ăn tầng 1.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l11v-ごゆっくりどうぞ",
        "jp": "ごゆっくりどうぞ",
        "reading": "ごゆっくりどうぞ",
        "vi": "chúc quý khách nghỉ ngơi thoải mái",
        "ex": "「お部屋《へや》は 三階《さんがい》です。ごゆっくり どうぞ。」",
        "exVi": "Phòng ở tầng 3, chúc quý khách nghỉ ngơi thoải mái.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l11v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "チェックアウトの ときに 旅館《りょかん》の 人《ひと》へ「お世《せ》話《わ》に なりました、ありがとうございました」と 言《い》いました。",
        "exVi": "Khi trả phòng tôi cảm ơn nhân viên lữ quán ‘Cảm ơn anh chị đã đón tiếp chu đáo ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l11-exp-phr-1",
        "jp": "荷物を預かってもらえますか",
        "reading": "にもつをあずかってもらえますか",
        "vi": "Tôi gửi nhờ hành lý ở đây được không ạ?",
        "ex": "チェックアウトの 後《あと》ですが、荷物《にもつ》を 預《あず》かってもらえますか。",
        "exVi": "Sau khi trả phòng rồi tôi gửi nhờ hành lý được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l11-exp-phr-2",
        "jp": "写真を撮っていただけませんか",
        "reading": "しゃしんをとっていただけませんか",
        "vi": "Chụp giúp chúng tôi một tấm ảnh được không ạ?",
        "ex": "すみません、ここで 写真《しゃしん》を 撮《と》っていただけませんか。",
        "exVi": "Xin lỗi, chụp giúp tụi tôi tấm ảnh ở đây được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l11-exp-phr-3",
        "jp": "チェックインは何時からですか",
        "reading": "チェックインはなんじからですか",
        "vi": "Mấy giờ thì được nhận phòng ạ?",
        "ex": "今日《きょう》の チェックインは 午後《ごご》 三時《さんじ》からです。",
        "exVi": "Giờ nhận phòng hôm nay từ 3 giờ chiều.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l11v-exp-3",
        "isExpanded": true,
        "jp": "チェックイン前に荷物を預けられますか",
        "reading": "チェックインまえににもつをあずけられますか",
        "vi": "Tôi gửi hành lý trước giờ nhận phòng được không ạ?",
        "ex": "朝《あさ》 早《はや》く 着《つ》いたら フロントで「チェックイン前《まえ》に 荷物《にもつ》を 預《あず》けられますか」と 聞《き》きます。",
        "exVi": "Đến sớm tôi hỏi lễ tân ‘Tôi gửi hành lý trước giờ nhận phòng được không ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4"
      },
      {
        "id": "l11v-exp-4",
        "isExpanded": true,
        "jp": "おすすめの場所はどこですか",
        "reading": "おすすめのばしょはどこですか",
        "vi": "Chỗ nào đáng đi tham quan nhất ạ?",
        "ex": "案内所《あんないじょ》の スタッフに「この 辺《あた》りで おすすめの 場所《ばしょ》は どこですか」と 尋《たず》ねます。",
        "exVi": "Tôi hỏi nhân viên quầy thông tin ‘Ở quanh đây có chỗ nào đáng đi nhất ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l11-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l11v-keikaku",
        "jp": "計画",
        "reading": "けいかく",
        "vi": "kế hoạch",
        "ex": "旅行《りょこう》の 計画《けいかく》を 立《た》てます。",
        "exVi": "Tôi lập kế hoạch cho chuyến đi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-nittei",
        "jp": "日程",
        "reading": "にってい",
        "vi": "lịch trình (theo ngày)",
        "ex": "日程《にってい》は 二泊三日《にはくみっか》です。",
        "exVi": "Lịch trình là 3 ngày 2 đêm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-oufuku",
        "jp": "往復",
        "reading": "おうふく",
        "vi": "khứ hồi (đi và về)",
        "ex": "往復《おうふく》の 切符《きっぷ》を 買《か》います。",
        "exVi": "Tôi mua vé khứ hồi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-katamichi",
        "jp": "片道",
        "reading": "かたみち",
        "vi": "một chiều (chỉ đi hoặc chỉ về)",
        "ex": "片道《かたみち》は 一万四千円《いちまんよんせんえん》です。",
        "exVi": "Vé một chiều là 14.000 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-shinkansen",
        "jp": "新幹線",
        "reading": "しんかんせん",
        "vi": "tàu siêu tốc Shinkansen",
        "ex": "新幹線《しんかんせん》で 京都《きょうと》へ 行《い》きます。",
        "exVi": "Tôi đi Kyoto bằng tàu Shinkansen.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-tokkyuu",
        "jp": "特急",
        "reading": "とっきゅう",
        "vi": "tàu tốc hành đặc biệt",
        "ex": "特急《とっきゅう》は 早《はや》いです。",
        "exVi": "Tàu tốc hành đặc biệt thì nhanh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-jiyuuseki",
        "jp": "自由席",
        "reading": "じゆうせき",
        "vi": "ghế tự do (không đặt trước, ngồi đâu cũng được)",
        "ex": "自由席《じゆうせき》は 安《やす》いです。",
        "exVi": "Ghế tự do thì rẻ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-shiteiseki",
        "jp": "指定席",
        "reading": "していせき",
        "vi": "ghế chỉ định (đặt trước, có số ghế)",
        "ex": "指定席《していせき》を 予約《よやく》します。",
        "exVi": "Tôi đặt ghế chỉ định.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-uketsuke",
        "jp": "受付",
        "reading": "うけつけ",
        "vi": "quầy lễ tân / tiếp tân",
        "ex": "受付《うけつけ》で 鍵《かぎ》を もらいます。",
        "exVi": "Tôi nhận chìa khóa ở quầy lễ tân.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-kuushitsu",
        "jp": "空室",
        "reading": "くうしつ",
        "vi": "phòng còn trống",
        "ex": "空室《くうしつ》は ありますか。",
        "exVi": "Còn phòng trống không ạ?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-manshitsu",
        "jp": "満室",
        "reading": "まんしつ",
        "vi": "hết phòng / kín phòng",
        "ex": "今日《きょう》は 満室《まんしつ》です。",
        "exVi": "Hôm nay đã hết phòng rồi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-daiyokujou",
        "jp": "大浴場",
        "reading": "だいよくじょう",
        "vi": "nhà tắm lớn (tắm chung trong khách sạn / nhà trọ)",
        "ex": "大浴場《だいよくじょう》は 一階《いっかい》です。",
        "exVi": "Nhà tắm lớn ở tầng 1.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-ippaku",
        "jp": "一泊",
        "reading": "いっぱく",
        "vi": "một đêm (đếm số đêm ở lại)",
        "ex": "一泊《いっぱく》 八千円《はっせんえん》です。",
        "exVi": "Một đêm là 8.000 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-checkin",
        "jp": "チェックイン",
        "reading": "チェックイン",
        "vi": "việc nhận phòng (check-in)",
        "ex": "三時《さんじ》に チェックインします。",
        "exVi": "Tôi nhận phòng lúc 3 giờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-meisho",
        "jp": "名所",
        "reading": "めいしょ",
        "vi": "danh lam thắng cảnh",
        "ex": "名所《めいしょ》を 訪《おとず》れます。",
        "exVi": "Tôi ghé thăm các danh thắng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-otera",
        "jp": "お寺",
        "reading": "おてら",
        "vi": "chùa (Phật giáo)",
        "ex": "お寺《てら》で 写真《しゃしん》を 撮《と》ります。",
        "exVi": "Tôi chụp ảnh ở chùa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-oshiro",
        "jp": "お城",
        "reading": "おしろ",
        "vi": "lâu đài (Nhật)",
        "ex": "お城《しろ》は 大《おお》きいです。",
        "exVi": "Lâu đài thì to lớn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-doubutsuen",
        "jp": "動物園",
        "reading": "どうぶつえん",
        "vi": "sở thú / vườn thú",
        "ex": "動物園《どうぶつえん》で パンダを 見《み》ます。",
        "exVi": "Tôi xem gấu trúc ở sở thú.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-nyuujouryou",
        "jp": "入場料",
        "reading": "にゅうじょうりょう",
        "vi": "vé vào cổng / phí vào cửa",
        "ex": "入場料《にゅうじょうりょう》は 五百円《ごひゃくえん》です。",
        "exVi": "Vé vào cổng là 500 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-omiyage",
        "jp": "お土産",
        "reading": "おみやげ",
        "vi": "quà lưu niệm / đặc sản mua về làm quà",
        "ex": "お土産《みやげ》に 八《や》つ橋《はし》を 買《か》います。",
        "exVi": "Tôi mua bánh Yatsuhashi làm quà lưu niệm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-kinen",
        "jp": "記念",
        "reading": "きねん",
        "vi": "kỷ niệm / sự lưu niệm",
        "ex": "記念《きねん》に 写真《しゃしん》を 撮《と》ります。",
        "exVi": "Tôi chụp ảnh để làm kỷ niệm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-guidebook",
        "jp": "ガイドブック",
        "reading": "ガイドブック",
        "vi": "sách hướng dẫn du lịch",
        "ex": "ガイドブックを 読《よ》んでから 出《で》かけます。",
        "exVi": "Tôi đọc sách hướng dẫn rồi mới ra ngoài.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-noriba",
        "jp": "乗り場",
        "reading": "のりば",
        "vi": "bến lên xe / sân ga lên tàu (ôn Bài 3)",
        "ex": "バスの 乗《の》り場《ば》は 駅《えき》の 前《まえ》です。",
        "exVi": "Bến xe buýt ở trước ga.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-shuuden",
        "jp": "終電",
        "reading": "しゅうでん",
        "vi": "chuyến tàu cuối cùng trong ngày",
        "ex": "終電《しゅうでん》は 十一時《じゅういちじ》です。",
        "exVi": "Chuyến tàu cuối là 11 giờ đêm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-shihatsu",
        "jp": "始発",
        "reading": "しはつ",
        "vi": "chuyến tàu / xe đầu tiên trong ngày",
        "ex": "始発《しはつ》は 五時《ごじ》です。",
        "exVi": "Chuyến đầu tiên là 5 giờ sáng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-shuugou",
        "jp": "集合",
        "reading": "しゅうごう",
        "vi": "việc tập trung / điểm hẹn tập trung",
        "ex": "九時《くじ》に 駅《えき》に 集合《しゅうごう》します。",
        "exVi": "9 giờ chúng tôi tập trung ở ga.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-wasuremono",
        "jp": "忘れ物",
        "reading": "わすれもの",
        "vi": "đồ bỏ quên / đồ để quên",
        "ex": "忘《わす》れ物《もの》を しました。",
        "exVi": "Tôi đã để quên đồ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-tanoshii",
        "jp": "楽しい",
        "reading": "たのしい",
        "vi": "vui / thú vị",
        "ex": "旅行《りょこう》は 楽《たの》しいです。",
        "exVi": "Chuyến đi rất vui.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-subarashii",
        "jp": "素晴らしい",
        "reading": "すばらしい",
        "vi": "tuyệt vời / tráng lệ",
        "ex": "景色《けしき》が 素晴《すば》らしいです。",
        "exVi": "Phong cảnh tuyệt vời.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-zannen",
        "jp": "残念",
        "reading": "ざんねん",
        "vi": "đáng tiếc / tiếc quá",
        "ex": "雨《あめ》で 残念《ざんねん》です。",
        "exVi": "Trời mưa nên thật đáng tiếc.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-buji",
        "jp": "無事",
        "reading": "ぶじ",
        "vi": "bình an / không sao",
        "ex": "無事《ぶじ》に 帰《かえ》りました。",
        "exVi": "Tôi đã về nhà bình an.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l11v-ryokou-gaisha",
        "jp": "旅行会社",
        "reading": "りょこうがいしゃ",
        "vi": "công ty du lịch / lữ hành",
        "ex": "旅行会社《りょこうがいしゃ》で 予約《よやく》します。",
        "exVi": "Tôi đặt tour ở công ty du lịch.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l11vb-旅行する",
    "jp": "旅行する",
    "reading": "りょこうする",
    "group": "III",
    "vi": "đi du lịch",
    "masu": "旅行します",
    "te": "旅行して",
    "particle": "[Nơi] を / へ 旅行する",
    "structure": "[Nơi] へ 旅行します",
    "usage": "Đi du lịch tham quan nhiều ngày ở nơi khác.",
    "ex": "冬休《ふゆやす》みに 友達《ともだち》と 北海道《ほっかいどう》へ 旅行《りょこう》します。",
    "exVi": "Kỳ nghỉ đông tôi đi du lịch Hokkaido cùng bạn.",
    "useCases": [
      {
        "label": "Du lịch bằng tàu/máy bay",
        "phrase": "新幹線で旅行する",
        "meaning": "Lên phương tiện di chuyển đi chơi xa.",
        "ex": "春《はる》の 桜《さくら》を 見《み》に 京都《きょうと》を 旅行《りょこう》しました。",
        "exVi": "Tôi đã đi du lịch Kyoto để ngắm hoa anh đào mùa xuân."
      },
      {
        "label": "Du lịch một mình / theo nhóm",
        "phrase": "ツアーで旅行する",
        "meaning": "Chọn hình thức đi tự túc hoặc theo tour.",
        "ex": "初《はじ》めての 場所《ばしょ》なので ガイドつきで 旅行《りょこう》します。",
        "exVi": "Vì là nơi lần đầu đến nên tôi đi tour có hướng dẫn viên."
      },
      {
        "label": "Dự định du lịch sau kỳ thi",
        "phrase": "合格したら旅行する",
        "meaning": "Lập kế hoạch nghỉ ngơi sau khi thi xong.",
        "ex": "試験《しけん》が 終《お》わったら 温泉《おんせん》へ 旅行《りょこう》したいです。",
        "exVi": "Thi xong tôi muốn đi du lịch suối nước nóng."
      }
    ]
  },
  {
    "id": "l11vb-kankousuru",
    "jp": "観光する",
    "reading": "かんこうする",
    "group": "III",
    "vi": "tham quan / ngắm cảnh",
    "masu": "観光します",
    "te": "観光して",
    "particle": "[Địa danh] を 観光する",
    "structure": "[Nơi] を 観光します",
    "usage": "Tham quan các điểm nổi tiếng, di tích, bảo tàng (địa điểm dùng を).",
    "ex": "一日中《いちにちじゅう》 京都《きょうと》の お寺《てら》や 神社《じんじゃ》を 観光《かんこう》しました。",
    "exVi": "Tôi đã tham quan chùa chiền và đền thờ ở Kyoto cả ngày.",
    "useCases": [
      {
        "label": "Đi tham quan danh thắng",
        "phrase": "名所を観光する",
        "meaning": "Xem bản đồ chọn các điểm nổi bật.",
        "ex": "バスの一日券《いちにちけん》を 買《か》って 市内《しない》を 観光《かんこう》します。",
        "exVi": "Mua vé xe buýt 1 ngày đi tham quan trong thành phố."
      },
      {
        "label": "Dẫn bạn bè đi tham quan",
        "phrase": "東京を観光する",
        "meaning": "Giới thiệu địa điểm vui chơi cho người mới tới.",
        "ex": "家族《かぞく》が 日本《にほん》へ 来《き》たら 富士山《ふじさん》を 観光《かんこう》します。",
        "exVi": "Nếu gia đình sang Nhật tôi sẽ đưa đi tham quan núi Phú Sĩ."
      },
      {
        "label": "Tham quan bảo tàng / thành cổ",
        "phrase": "お城を観光する",
        "meaning": "Khám phá văn hóa địa phương.",
        "ex": "午前中《ごぜんちゅう》に お城《しろ》を 観光《かんこう》して 午後《ごご》 土産《みやげ》を 買《か》います。",
        "exVi": "Buổi sáng tham quan lâu đài, buổi chiều mua quà."
      }
    ]
  },
  {
    "id": "l11vb-tomaru",
    "jp": "泊まる",
    "reading": "とまる",
    "group": "I",
    "vi": "trọ lại / nghỉ qua đêm",
    "masu": "泊まります",
    "te": "泊まって",
    "particle": "[Khách sạn / nhà bạn] に 泊まる",
    "structure": "[Nơi] に 泊まります",
    "usage": "Nơi ở lại qua đêm dùng trợ từ に (chú ý chữ Kanji 泊, khác 止まる).",
    "ex": "温泉《おんせん》が 有名《ゆうめい》な 旅館《りょかん》に 二泊《にはく》 泊《と》まりました。",
    "exVi": "Tôi đã nghỉ lại 2 đêm ở lữ quán nổi tiếng về suối nước nóng.",
    "useCases": [
      {
        "label": "Ở khách sạn / lữ quán",
        "phrase": "ホテルに泊まる",
        "meaning": "Đặt phòng nghỉ ngơi trong chuyến đi.",
        "ex": "駅《えき》から 近《ちか》い ホテルに 泊《と》まると 移動《いどう》が 便利《べんり》です。",
        "exVi": "Ở khách sạn gần ga thì đi lại rất tiện."
      },
      {
        "label": "Ngủ lại nhà bạn (cần báo ký túc)",
        "phrase": "友達の家に泊まる",
        "meaning": "Xin phép ký túc xá nếu ở ngoài qua đêm (外泊).",
        "ex": "寮《りょう》の ルールで 外《そと》に 泊《と》まる ときは 届出《とどけで》が 要《い》ります。",
        "exVi": "Theo nội quy ký túc, ngủ ngoài qua đêm cần báo trước."
      },
      {
        "label": "Nghỉ 1 đêm hay nhiều đêm",
        "phrase": "一泊泊まる",
        "meaning": "Nói số đêm lưu trú.",
        "ex": "週末《しゅうまつ》だけ 箱根《はこね》に 一泊《いっぱく》 泊《と》まりたいです。",
        "exVi": "Tôi muốn ở lại Hakone 1 đêm vào cuối tuần."
      }
    ]
  },
  {
    "id": "l11vb-yoyakusuru",
    "jp": "予約する",
    "reading": "よやくする",
    "group": "III",
    "vi": "đặt trước",
    "masu": "予約します",
    "te": "予約して",
    "particle": "[Phòng / vé / bàn] を 予約する",
    "structure": "[Cái gì] を 予約します",
    "usage": "Đặt lịch trước ở nhà hàng, khách sạn, bệnh viện hay vé tàu.",
    "ex": "旅行《りょこう》の ために ホテルを 予約《よやく》しました。",
    "exVi": "Tôi đã đặt trước khách sạn cho chuyến du lịch.",
    "useCases": [
      {
        "label": "Đặt bàn nhà hàng",
        "phrase": "席を予約する",
        "meaning": "Gọi điện hoặc đặt online giữ chỗ trước.",
        "ex": "週末《しゅうまつ》は 混《こ》むので 六時《ろくじ》に 席《せき》を 予約《よやく》します。",
        "exVi": "Cuối tuần đông nên tôi đặt bàn lúc 6 giờ."
      },
      {
        "label": "Đặt lịch khám bệnh",
        "phrase": "病院を予約する",
        "meaning": "Đặt trước để giảm thời gian chờ.",
        "ex": "明日《あした》の 午前《ごぜん》に 診察《しんさつ》を 予約《よやく》したいです。",
        "exVi": "Tôi muốn đặt lịch khám vào sáng mai."
      },
      {
        "label": "Đặt vé tàu / máy bay",
        "phrase": "指定席を予約する",
        "meaning": "Đặt trước ghế ngồi trên tàu tốc hành.",
        "ex": "新幹線《しんかんせん》の 指定席《していせき》を ネットで 予約《よやく》しました。",
        "exVi": "Tôi đã đặt vé ghế chỉ định Shinkansen qua mạng."
      }
    ]
  },
  {
    "id": "l11vb-見る",
    "jp": "見る",
    "reading": "みる",
    "group": "II",
    "vi": "nhìn / xem / khám",
    "masu": "見ます",
    "te": "見て",
    "particle": "[Cái gì] を 見る",
    "structure": "[Cái gì] を 見ます",
    "usage": "Nhóm II: ngắm cảnh, xem thực đơn, xem dự báo thời tiết hoặc xem thử.",
    "ex": "出《で》かける 前《まえ》に 天気予報《てんきよほう》を 見《み》ます。",
    "exVi": "Trước khi ra ngoài tôi xem dự báo thời tiết.",
    "useCases": [
      {
        "label": "Ngắm cảnh / tham quan",
        "phrase": "景色を見る",
        "meaning": "Chiêm ngưỡng hoa anh đào, lá đỏ hay bảo tàng.",
        "ex": "京都《きょうと》で 美《うつく》しい 紅葉《こうよう》を 見《み》て 感動《かんどう》しました。",
        "exVi": "Ngắm lá đỏ tuyệt đẹp ở Kyoto tôi rất xúc động."
      },
      {
        "label": "Xem thực đơn / hàng hóa",
        "phrase": "メニューを見る",
        "meaning": "Đọc thông tin sản phẩm, giá cả hay kích cỡ.",
        "ex": "メニューを 見《み》ながら 何《なに》を 頼《たの》むか 決《き》めます。",
        "exVi": "Vừa xem thực đơn vừa chọn món gọi."
      },
      {
        "label": "Xem thử (〜てみる)",
        "phrase": "着てみる",
        "meaning": "Thử làm một việc xem kết quả thế nào.",
        "ex": "似合《にあ》うかどうか 鏡《かがみ》で 見《み》てみます。",
        "exVi": "Tôi soi gương thử xem có hợp không."
      }
    ]
  },
  {
    "id": "l11vb-toru",
    "jp": "撮る",
    "reading": "とる",
    "group": "I",
    "vi": "chụp (ảnh) / quay (phim)",
    "masu": "撮ります",
    "te": "撮って",
    "particle": "[Ảnh / cảnh] を 撮る",
    "structure": "[Cái gì] を 撮ります",
    "usage": "Chụp hình lưu niệm hoặc quay video bằng máy ảnh/điện thoại. Nhóm I: とって.",
    "ex": "桜《さくら》の 木《き》の 前《まえ》で 友達《ともだち》と 写真《しゃしん》を 撮《と》りました。",
    "exVi": "Tôi đã chụp ảnh cùng bạn trước cây hoa anh đào.",
    "useCases": [
      {
        "label": "Chụp ảnh phong cảnh",
        "phrase": "景色を撮る",
        "meaning": "Lưu lại kỷ niệm chuyến du lịch.",
        "ex": "湖《みずうみ》に 映《うつ》った 美《うつく》しい 紅葉《こうよう》を 撮《と》りました。",
        "exVi": "Tôi đã chụp cảnh lá đỏ tuyệt đẹp soi bóng trên hồ."
      },
      {
        "label": "Xin phép trước khi chụp",
        "phrase": "写真を撮ってもいいですか",
        "meaning": "Kiểm tra quy định nơi công cộng/bảo tàng.",
        "ex": "すみません、ここで 写真《しゃしん》を 撮《と》ってもいいですか。",
        "exVi": "Xin lỗi, tôi chụp ảnh ở đây được không ạ?"
      },
      {
        "label": "Nhờ người qua đường chụp hộ",
        "phrase": "写真を撮ってもらう",
        "meaning": "Nhờ ai đó chụp chung cả nhóm.",
        "ex": "すみません、シャッターを 押《お》して 撮《と》ってもらえませんか。",
        "exVi": "Xin lỗi, anh/chị bấm máy chụp hộ chúng tôi một tấm được không ạ?"
      }
    ]
  },
  {
    "id": "l11vb-買う",
    "jp": "買う",
    "reading": "かう",
    "group": "I",
    "vi": "mua",
    "masu": "買います",
    "te": "買って",
    "particle": "[Đồ] を [Nơi] で 買う",
    "structure": "[Nơi] で [Cái gì] を 買います",
    "usage": "Vật mua đi với を, nơi mua đi với で.",
    "ex": "コンビニで おにぎりを 買《か》います。",
    "exVi": "Tôi mua cơm nắm ở konbini.",
    "useCases": [
      {
        "label": "Mua đồ hằng ngày",
        "phrase": "パンを買う",
        "meaning": "Mua đồ ăn/đồ dùng tại cửa hàng.",
        "ex": "朝《あさ》、コンビニで パンと 牛乳《ぎゅうにゅう》を 買《か》いました。",
        "exVi": "Buổi sáng tôi đã mua bánh mì và sữa ở konbini."
      },
      {
        "label": "Mua quà cho ai",
        "phrase": "友達に土産を買う",
        "meaning": "Người nhận đi với に.",
        "ex": "京都《きょうと》で 家族《かぞく》に お土産《みやげ》を 買《か》います。",
        "exVi": "Ở Kyoto tôi mua quà cho gia đình."
      },
      {
        "label": "Xin hỏi mua ở đâu",
        "phrase": "どこで買えますか",
        "meaning": "Dùng thể khả năng hỏi chỗ mua.",
        "ex": "切符《きっぷ》は どこで 買《か》えますか。",
        "exVi": "Tôi có thể mua vé ở đâu ạ?"
      }
    ]
  },
  {
    "id": "l11vb-食べる",
    "jp": "食べる",
    "reading": "たべる",
    "group": "II",
    "vi": "ăn",
    "masu": "食べます",
    "te": "食べて",
    "particle": "[Món ăn] を 食べる",
    "structure": "[Món ăn] を 食べます",
    "usage": "Động từ nhóm II: đặt món ăn trước を, địa điểm ăn đi với で.",
    "ex": "食堂《しょくどう》で 温《あたた》かい うどんを 食《た》べます。",
    "exVi": "Tôi ăn mì udon nóng ở nhà ăn.",
    "useCases": [
      {
        "label": "Ăn thử món đặc sản",
        "phrase": "食べてみる",
        "meaning": "Dùng 〜てみる để nói ăn thử lần đầu.",
        "ex": "旅行《りょこう》先《さき》で 名物《めいぶつ》の お菓子《かし》を 食《た》べてみました。",
        "exVi": "Ở nơi du lịch tôi đã ăn thử bánh đặc sản."
      },
      {
        "label": "Kiêng ăn khi dị ứng",
        "phrase": "肉は食べられません",
        "meaning": "Nói rõ món mình không ăn được ở quán.",
        "ex": "アレルギーが あるので 卵《たまご》は 食《た》べられません。",
        "exVi": "Vì bị dị ứng nên tôi không ăn được trứng."
      },
      {
        "label": "Ăn đúng giờ giữ sức khỏe",
        "phrase": "朝ご飯を食べる",
        "meaning": "Thói quen ăn uống hằng ngày.",
        "ex": "忙《いそが》しくても 毎朝《まいあさ》 ちゃんと 朝《あさ》ご飯《はん》を 食《た》べます。",
        "exVi": "Dù bận sáng nào tôi cũng ăn sáng đầy đủ."
      }
    ]
  },
  {
    "id": "l11vb-飲む",
    "jp": "飲む",
    "reading": "のむ",
    "group": "I",
    "vi": "uống",
    "masu": "飲みます",
    "te": "飲んで",
    "particle": "[Đồ uống / thuốc] を 飲む",
    "structure": "[Thức uống / thuốc] を 飲みます",
    "usage": "Dùng cho cả đồ uống (trà, cà phê) lẫn uống thuốc (薬を飲む). Nhóm I: のんで.",
    "ex": "食後《しょくご》に 水《みず》で 薬《くすり》を 飲《の》みます。",
    "exVi": "Tôi uống thuốc với nước sau bữa ăn.",
    "useCases": [
      {
        "label": "Uống thuốc theo đơn bác sĩ",
        "phrase": "薬を飲む",
        "meaning": "Thực hiện đúng liều lượng và thời điểm uống.",
        "ex": "熱《ねつ》が 高い《たか》ので 白《しろ》い 薬《くすり》を 二錠《にじょう》 飲《の》みました。",
        "exVi": "Vì sốt cao nên tôi đã uống 2 viên thuốc trắng."
      },
      {
        "label": "Gọi đồ uống ở quán",
        "phrase": "お茶を飲む",
        "meaning": "Chọn thức uống nóng hay lạnh.",
        "ex": "レストランで 冷《つめ》たい お茶《ちゃ》を 飲《の》みました。",
        "exVi": "Tôi đã uống trà lạnh ở nhà hàng."
      },
      {
        "label": "Uống đủ nước phòng say nắng",
        "phrase": "水分を飲む",
        "meaning": "Bổ sung nước khi trời nóng hoặc bị sốt.",
        "ex": "夏《なつ》は のどが 渇《かわ》く 前《まえ》に こまめに 水《みず》を 飲《の》みます。",
        "exVi": "Mùa hè tôi uống nước đều đặn trước khi thấy khát."
      }
    ]
  },
  {
    "id": "l11vb-歩く",
    "jp": "歩く",
    "reading": "あるく",
    "group": "I",
    "vi": "đi bộ",
    "masu": "歩きます",
    "te": "歩いて",
    "particle": "[Đường] を 歩く",
    "structure": "[Đường] を 歩きます",
    "usage": "Con đường đi qua dùng trợ từ を. Thể て là あるいて.",
    "ex": "駅《えき》から 家《いえ》まで 十分《じゅっぷん》 歩《ある》きます。",
    "exVi": "Tôi đi bộ 10 phút từ ga về nhà.",
    "useCases": [
      {
        "label": "Đi bộ tới trường/ga",
        "phrase": "歩いて行く",
        "meaning": "Dùng 歩いて làm cách thức di chuyển.",
        "ex": "天気が いいので 学校《がっこう》まで 歩《ある》いて 行《い》きます。",
        "exVi": "Trời đẹp nên tôi đi bộ đến trường."
      },
      {
        "label": "Đi thẳng theo đường",
        "phrase": "この道を歩く",
        "meaning": "Chỉ đường đi qua con phố hay công viên.",
        "ex": "この 道《みち》を まっすぐ 歩《ある》くと 右《みぎ》に 銀行《ぎんこう》が あります。",
        "exVi": "Đi thẳng con đường này thì bên phải có ngân hàng."
      },
      {
        "label": "Đi bộ dạo chơi",
        "phrase": "公園を歩く",
        "meaning": "Đi tản bộ ngắm cảnh ngoài trời.",
        "ex": "桜《さくら》の 下《した》を ゆっくり 歩《ある》きました。",
        "exVi": "Tôi đi dạo chầm chậm dưới hàng hoa anh đào."
      }
    ]
  },
  {
    "id": "l11vb-登る",
    "jp": "登る",
    "reading": "のぼる",
    "group": "I",
    "vi": "leo (núi, bậc thang)",
    "masu": "登ります",
    "te": "登って",
    "particle": "[Núi / cầu thang] に / を 登る",
    "structure": "[Núi] に 登ります",
    "usage": "Leo lên đỉnh núi dùng に, leo dọc theo sườn dốc/thang dùng を.",
    "ex": "夏《なつ》に 友達《ともだち》と 富士山《ふじさん》に 登《のぼ》りました。",
    "exVi": "Mùa hè tôi đã leo núi Phú Sĩ cùng bạn.",
    "useCases": [
      {
        "label": "Leo núi ngắm cảnh",
        "phrase": "山に登る",
        "meaning": "Hoạt động dã ngoại cuối tuần hoặc mùa thu.",
        "ex": "秋《あき》に なったら 紅葉《こうよう》を 見《み》に 高尾山《たかおさん》に 登《のぼ》ります。",
        "exVi": "Đến mùa thu tôi leo núi Takao ngắm lá đỏ."
      },
      {
        "label": "Leo cầu thang bộ",
        "phrase": "階段を登る",
        "meaning": "Di chuyển từ tầng thấp lên tầng cao.",
        "ex": "エレベーターが 混《こ》んでいるので 階段《かいだん》を 登《のぼ》ります。",
        "exVi": "Thang máy đông nên tôi đi thang bộ lên."
      },
      {
        "label": "Mặt trời mọc",
        "phrase": "太陽が登る",
        "meaning": "Bình minh ló rạng trên đỉnh núi.",
        "ex": "山頂《さんちょう》で 太陽《たいよう》が 登《のぼ》る きれいな 景色《けしき》を 見《み》ました。",
        "exVi": "Tôi đã ngắm cảnh mặt trời mọc tuyệt đẹp trên đỉnh núi."
      }
    ]
  },
  {
    "id": "l11vb-泳ぐ",
    "jp": "泳ぐ",
    "reading": "およぐ",
    "group": "I",
    "vi": "bơi lội",
    "masu": "泳ぎます",
    "te": "泳いで",
    "particle": "[Biển / hồ bơi] で / を 泳ぐ",
    "structure": "[Nơi] で 泳ぎます",
    "usage": "Nhóm I đuôi ぐ đổi sang thể て thành いで: およぎます / およいで.",
    "ex": "夏休《なつやす》みに 沖縄《おきなわ》の きれいな 海《うみ》で 泳《およ》ぎました。",
    "exVi": "Kỳ nghỉ hè tôi đã bơi ở vùng biển đẹp của Okinawa.",
    "useCases": [
      {
        "label": "Bơi ở biển / bể bơi",
        "phrase": "プールで泳ぐ",
        "meaning": "Đi bơi giải nhiệt hoặc rèn luyện sức khỏe.",
        "ex": "毎週《まいしゅう》 一回《いっかい》、体育館《たいいくかん》の プールで 泳《およ》ぎます。",
        "exVi": "Mỗi tuần một lần tôi đi bơi ở bể bơi nhà thi đấu."
      },
      {
        "label": "Khả năng bơi lội",
        "phrase": "五十メートル泳げる",
        "meaning": "Dùng thể khả năng nói mình biết bơi.",
        "ex": "私《わたし》は 百《ひゃく》メートルぐらい 泳《およ》ぐことが できます。",
        "exVi": "Tôi có thể bơi được khoảng 100 mét."
      },
      {
        "label": "Nơi cấm bơi",
        "phrase": "ここで泳いではいけません",
        "meaning": "Lưu ý biển cảnh báo an toàn.",
        "ex": "波《なみ》が 高《たか》いので 今日《きょう》は 海《うみ》で 泳《およ》いではいけません。",
        "exVi": "Sóng lớn nên hôm nay không được bơi ở biển."
      }
    ]
  },
  {
    "id": "l11vb-休む",
    "jp": "休む",
    "reading": "やすむ",
    "group": "I",
    "vi": "nghỉ / nghỉ ngơi",
    "masu": "休みます",
    "te": "休んで",
    "particle": "[Trường / chỗ làm] を 休む",
    "structure": "[Nơi / việc] を 休みます",
    "usage": "Nghỉ học, nghỉ làm (dùng を) hoặc nằm nghỉ dưỡng sức.",
    "ex": "体調《たいちょう》が 悪《わる》いので 今日《きょう》は アルバイトを 休《やす》みます。",
    "exVi": "Vì sức khỏe kém nên hôm nay em xin nghỉ làm.",
    "useCases": [
      {
        "label": "Xin nghỉ ốm",
        "phrase": "学校を休む",
        "meaning": "Báo xin phép vắng buổi học hoặc ca làm.",
        "ex": "熱《ねつ》が 下《さ》がるまで 会社《かいしゃ》を 休《やす》みました。",
        "exVi": "Tôi đã nghỉ làm cho đến khi hạ sốt."
      },
      {
        "label": "Lời khuyên của bác sĩ",
        "phrase": "ゆっくり休んでください",
        "meaning": "Nghỉ ngơi tại nhà tránh vận động mạnh.",
        "ex": "薬《くすり》を 飲《の》んで 布団《ふとん》で ゆっくり 休《やす》んでください。",
        "exVi": "Uống thuốc rồi nằm nghỉ ngơi trên đệm nhé."
      },
      {
        "label": "Nghỉ giải lao giữa ca",
        "phrase": "休憩室で休む",
        "meaning": "Nghỉ ngơi ngắn lấy lại sức.",
        "ex": "昼《ひる》に 三十分《さんじゅっぷん》 休《やす》んでから 仕事《しごと》を 続《つづ》けます。",
        "exVi": "Nghỉ trưa 30 phút rồi làm việc tiếp."
      }
    ]
  },
  {
    "id": "l11vb-annaisuru",
    "jp": "案内する",
    "reading": "あんないする",
    "group": "III",
    "vi": "hướng dẫn / dẫn đường",
    "masu": "案内します",
    "te": "案内して",
    "particle": "[Ai] を [Nơi] へ / に 案内する",
    "structure": "[Ai] を 案内します",
    "usage": "Dẫn đường hoặc giới thiệu tham quan cho khách/bạn.",
    "ex": "日本《にほん》に 来《き》た 友達《ともだち》を 東京《とうきょう》へ 案内《あんない》します。",
    "exVi": "Tôi dẫn người bạn sang Nhật đi tham quan Tokyo.",
    "useCases": [
      {
        "label": "Dẫn khách tới chỗ ngồi",
        "phrase": "席に案内する",
        "meaning": "Nhân viên nhà hàng mời khách vào bàn.",
        "ex": "店員《てんいん》さんが 窓《まど》側《がわ》の 席《せき》へ 案内《あんない》してくれました。",
        "exVi": "Nhân viên dẫn chúng tôi tới bàn cạnh cửa sổ."
      },
      {
        "label": "Hướng dẫn tham quan",
        "phrase": "観光地を案内する",
        "meaning": "Làm người dẫn đường giới thiệu danh thắng.",
        "ex": "ガイドが お寺《てら》の 歴史《れきし》を 案内《あんない》します。",
        "exVi": "Hướng dẫn viên giới thiệu lịch sử ngôi chùa."
      },
      {
        "label": "Hướng dẫn người mới",
        "phrase": "新人を案内する",
        "meaning": "Chỉ cho nhân viên/học sinh mới biết các phòng.",
        "ex": "先輩《せんぱい》が 職場《しょくば》の ルールを 案内《あんない》してくれます。",
        "exVi": "Anh chị đi trước hướng dẫn nội quy chỗ làm."
      }
    ]
  },
  {
    "id": "l11vb-調べる",
    "jp": "調べる",
    "reading": "しらべる",
    "group": "II",
    "vi": "tra cứu / tìm hiểu",
    "masu": "調べます",
    "te": "調べて",
    "particle": "[Thông tin] を [Bằng gì] で 調べる",
    "structure": "[Điều gì] を 調べます",
    "usage": "Tìm hiểu thông tin trên mạng, bản đồ, từ điển hoặc kiểm tra.",
    "ex": "スマホで 電車《でんしゃ》の 時刻表《じこくひょう》を 調《しら》べます。",
    "exVi": "Tôi tra giờ tàu trên điện thoại.",
    "useCases": [
      {
        "label": "Tra đường & giờ tàu",
        "phrase": "乗り換えを調べる",
        "meaning": "Xem trước lộ trình di chuyển trên app.",
        "ex": "家《いえ》を 出《で》る 前《まえ》に 乗《の》り換《か》えを 調《しら》べておきます。",
        "exVi": "Trước khi ra khỏi nhà tôi tra trước cách chuyển tàu."
      },
      {
        "label": "Tra nghĩa từ / thời tiết",
        "phrase": "天気を調べる",
        "meaning": "Kiểm tra dự báo thời tiết hay quy định.",
        "ex": "明日《あした》の 気温《きおん》を 天気予報《てんきよほう》で 調《しら》べました。",
        "exVi": "Tôi đã xem nhiệt độ ngày mai trên dự báo thời tiết."
      },
      {
        "label": "Bác sĩ khám tìm nguyên nhân",
        "phrase": "原因を調べる",
        "meaning": "Kiểm tra kỹ để tìm gốc rễ vấn đề.",
        "ex": "血液《けつえき》 検査《けんさ》で 熱《ねつ》の 原因《げんいん》を 調《しら》べます。",
        "exVi": "Xét nghiệm máu để tìm nguyên nhân gây sốt."
      }
    ]
  },
  {
    "id": "l11vb-聞く",
    "jp": "聞く",
    "reading": "きく",
    "group": "I",
    "vi": "nghe / hỏi",
    "masu": "聞きます",
    "te": "聞いて",
    "particle": "[Ai] に 聞く · [Nhạc] を 聞く",
    "structure": "[Ai] に [Điều gì] を 聞きます",
    "usage": "Hỏi thông tin từ nhân viên ga/bác sĩ dùng に; nghe lời khuyên dùng を.",
    "ex": "駅員《えきいん》さんに 乗《の》り換《か》えを 聞《き》きました。",
    "exVi": "Tôi đã hỏi nhân viên ga cách chuyển tàu.",
    "useCases": [
      {
        "label": "Hỏi đường / hỏi thông tin",
        "phrase": "道を聞く",
        "meaning": "Hỏi khi không biết lối đi hay thủ tục.",
        "ex": "分《わ》からない ときは 案内所《あんないじょ》で 聞《き》いたほうがいいです。",
        "exVi": "Khi không biết thì nên hỏi ở quầy hướng dẫn."
      },
      {
        "label": "Lắng nghe dặn dò",
        "phrase": "医者の話を聞く",
        "meaning": "Nghe kỹ lời bác sĩ hoặc người quản lý.",
        "ex": "お医者《いしゃ》さんの 説明《せつめい》を よく 聞《き》いてください。",
        "exVi": "Hãy lắng nghe kỹ lời giải thích của bác sĩ."
      },
      {
        "label": "Hỏi ý kiến mọi người",
        "phrase": "意見を聞く",
        "meaning": "Lắng nghe nhận xét của bạn bè/đồng nghiệp.",
        "ex": "みんなに どんな 計画《けいかく》が いいか 聞《き》いてみます。",
        "exVi": "Tôi thử hỏi mọi người xem kế hoạch nào hay."
      }
    ]
  },
  {
    "id": "l11vb-送る",
    "jp": "送る",
    "reading": "おくる",
    "group": "I",
    "vi": "gửi / tiễn",
    "masu": "送ります",
    "te": "送って",
    "particle": "[Ai] に [Cái gì] を 送る",
    "structure": "[Ai] に [Vật] を 送ります",
    "usage": "Gửi bưu kiện, tiền, tin nhắn hoặc tiễn ai đó.",
    "ex": "郵便局《ゆうびんきょく》から 国《くに》へ 小包《こづつみ》を 送《おく》ります。",
    "exVi": "Tôi gửi bưu kiện về nước từ bưu điện.",
    "useCases": [
      {
        "label": "Gửi hàng / bưu phẩm",
        "phrase": "荷物を送る",
        "meaning": "Gửi hàng qua bưu điện hoặc konbini.",
        "ex": "実家《じっか》に 日本《にほん》の お菓子《かし》を 送《おく》りました。",
        "exVi": "Tôi đã gửi bánh kẹo Nhật về cho gia đình."
      },
      {
        "label": "Gửi tiền / tin nhắn",
        "phrase": "メールを送る",
        "meaning": "Gửi email, tin nhắn hay chuyển khoản.",
        "ex": "店長《てんちょう》に シフトの 連絡《れんらく》を メールで 送《おく》ります。",
        "exVi": "Tôi gửi email báo ca làm cho cửa hàng trưởng."
      },
      {
        "label": "Tiễn bạn ra ga",
        "phrase": "駅まで送る",
        "meaning": "Đi cùng để tiễn ai đó tới điểm hẹn.",
        "ex": "友達《ともだち》を 駅《えき》の 改札《かいさつ》まで 送《おく》りました。",
        "exVi": "Tôi đã tiễn bạn tới tận cổng soát vé nhà ga."
      }
    ]
  },
  {
    "id": "l11vb-帰る",
    "jp": "帰る",
    "reading": "かえる",
    "group": "I",
    "vi": "về / trở về",
    "masu": "帰ります",
    "te": "帰って",
    "particle": "[Nhà / nước] へ / に 帰る",
    "structure": "[Nơi] へ 帰ります",
    "usage": "Quay về nhà, về nước sau chuyến đi hoặc hết ca làm.",
    "ex": "旅行《りょこう》の 最終日《さいしゅうび》に 飛行機《ひこうき》で 東京《とうきょう》へ 帰《かえ》りました。",
    "exVi": "Ngày cuối chuyến du lịch tôi bay về lại Tokyo.",
    "useCases": [
      {
        "label": "Về nhà sau khi làm thêm",
        "phrase": "家に帰る",
        "meaning": "Kết thúc giờ học hoặc ca làm về phòng.",
        "ex": "夜《よる》 十時《じゅうじ》に 仕事《しごと》が 終《お》わって 自転車《じてんしゃ》で 帰《かえ》ります。",
        "exVi": "10 giờ tối xong việc tôi đạp xe về nhà."
      },
      {
        "label": "Về quê / về nước thăm nhà",
        "phrase": "国へ帰る",
        "meaning": "Về Việt Nam nghỉ phép hoặc sau khi tốt nghiệp.",
        "ex": "来年《らいねん》の 春《はる》に 一度《いちど》 ベトナムへ 帰《かえ》る 予定《よてい》です。",
        "exVi": "Mùa xuân năm sau tôi dự định về Việt Nam một chuyến."
      },
      {
        "label": "Bác sĩ dặn về nghỉ ngơi",
        "phrase": "帰って休む",
        "meaning": "Về nhà dưỡng sức sau khi khám bệnh.",
        "ex": "今日《きょう》は 早く《はや》 帰《かえ》って 暖《あたた》かくして 寝《ね》てください。",
        "exVi": "Hôm nay hãy về sớm giữ ấm rồi đi ngủ nhé."
      }
    ]
  },
  {
    "id": "l11vb-出発する",
    "jp": "出発する",
    "reading": "しゅっぱつする",
    "group": "III",
    "vi": "xuất phát / khởi hành",
    "masu": "出発します",
    "te": "出発して",
    "particle": "[Nơi] を [Giờ] に 出発する",
    "structure": "[Giờ] に 出発します",
    "usage": "Nơi rời đi dùng を hoặc から, giờ khởi hành dùng に.",
    "ex": "新幹線《しんかんせん》は 九時《くじ》に 東京駅《とうきょうえき》を 出発《しゅっぱつ》します。",
    "exVi": "Tàu Shinkansen xuất phát từ ga Tokyo lúc 9 giờ.",
    "useCases": [
      {
        "label": "Tàu / máy bay cất cánh",
        "phrase": "空港を出発する",
        "meaning": "Giờ khởi hành của chuyến đi.",
        "ex": "飛行機《ひこうき》は 予定通《よていどお》り 十時《じゅうじ》に 出発《しゅっぱつ》しました。",
        "exVi": "Máy bay đã cất cánh đúng giờ lúc 10 giờ."
      },
      {
        "label": "Lên đường đi du lịch",
        "phrase": "朝早く出発する",
        "meaning": "Cả nhóm tập trung xuất phát từ sáng.",
        "ex": "集合《しゅうごう》場所《ばしょ》から 八時《はちじ》に 出発《しゅっぱつ》します。",
        "exVi": "Chúng tôi khởi hành từ điểm tập trung lúc 8 giờ."
      },
      {
        "label": "Khởi hành sớm tránh trễ",
        "phrase": "早めに出発する",
        "meaning": "Đi sớm để trừ hao tắc đường.",
        "ex": "道《みち》が 混《こ》むかもしれないので 早《はや》めに 出発《しゅっぱつ》します。",
        "exVi": "Đường có thể đông nên tôi xuất phát sớm."
      }
    ]
  },
  {
    "id": "l11vb-到着する",
    "jp": "到着する",
    "reading": "とうちゃくする",
    "group": "III",
    "vi": "đến nơi / cập bến",
    "masu": "到着します",
    "te": "到着して",
    "particle": "[Nơi] に [Giờ] に 到着する",
    "structure": "[Nơi] に 到着します",
    "usage": "Điểm đến dùng trợ từ に (khác với 出発する dùng を).",
    "ex": "電車《でんしゃ》は 三時《さんじ》に 京都《きょうと》に 到着《とうちゃく》します。",
    "exVi": "Tàu đến Kyoto lúc 3 giờ.",
    "useCases": [
      {
        "label": "Tàu đến ga đích",
        "phrase": "駅に到着する",
        "meaning": "Thời gian dự kiến tàu vào ga.",
        "ex": "もうすぐ 新宿駅《しんじゅくえき》に 到着《とうちゃく》します。",
        "exVi": "Tàu sắp đến ga Shinjuku rồi."
      },
      {
        "label": "Đến khách sạn / sân bay",
        "phrase": "ホテルに到着する",
        "meaning": "Đến nơi nghỉ ngơi theo lịch trình.",
        "ex": "午後《ごご》 四時《よじ》ごろ ホテルに 到着《とうちゃく》しました。",
        "exVi": "Khoảng 4 giờ chiều tôi đã tới khách sạn."
      },
      {
        "label": "Hàng hóa giao tới nơi",
        "phrase": "荷物が到着する",
        "meaning": "Bưu kiện đến bưu cục hoặc nhà.",
        "ex": "空港《くうこう》に 荷物《にもつ》が 無事《ぶじ》 到着《とうちゃく》しました。",
        "exVi": "Hành lý đã đến sân bay an toàn."
      }
    ]
  },
  {
    "id": "l11-exp-vb-azukeru",
    "jp": "預ける",
    "reading": "あずける",
    "group": "II",
    "particle": "[Hành lý] を [Nơi] に 預ける",
    "structure": "フロントに 荷物を 預けます",
    "masu": "預けます",
    "te": "預けて",
    "usage": "Gửi hành lý ở lễ tân khách sạn, tủ khóa đồ ở ga (コインロッカー) hoặc gửi tiền ngân hàng.",
    "vi": "gửi giữ hộ",
    "ex": "コインロッカーに 大《おお》きい かばんを 預《あず》けて 観光《かんこう》します。",
    "exVi": "Gửi túi lớn vào tủ khóa ở ga rồi đi tham quan.",
    "useCases": [
      {
        "label": "Gửi hành lý ở khách sạn",
        "phrase": "フロントに預ける",
        "meaning": "Gửi vali trước giờ check-in.",
        "ex": "ホテルに 荷物《にもつ》を 預《あず》けてから お寺《てら》へ 行《い》きました。",
        "exVi": "Gửi hành lý ở khách sạn xong tôi mới đi thăm chùa."
      },
      {
        "label": "Gửi đồ ở tủ khóa ga",
        "phrase": "ロッカーに預ける",
        "meaning": "Đi chơi nhẹ nhàng không mang đồ nặng.",
        "ex": "駅《えき》の ロッカーに スーツケースを 預《あず》けました。",
        "exVi": "Tôi đã gửi vali ở tủ khóa nhà ga."
      },
      {
        "label": "Gửi tiền tiết kiệm",
        "phrase": "銀行に預ける",
        "meaning": "Gửi tiền vào tài khoản ngân hàng.",
        "ex": "貯金《ちょきん》は 銀行《ぎんこう》に 預《あず》けてあります。",
        "exVi": "Tiền tiết kiệm đã được gửi trong ngân hàng."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "旅",
    "on": "リョ",
    "kun": "たび",
    "vi": "LỮ",
    "compounds": [
      {
        "jp": "旅",
        "reading": "たび",
        "vi": "chuyến đi",
        "inLesson": true
      },
      {
        "jp": "旅行",
        "reading": "りょこう",
        "vi": "du lịch",
        "inLesson": true
      },
      {
        "jp": "旅館",
        "reading": "りょかん",
        "vi": "lữ quán",
        "inLesson": true
      }
    ]
  },
  {
    "char": "観",
    "on": "カン",
    "kun": "み・る",
    "vi": "ngắm / quan (trong 観光)",
    "compounds": [
      {
        "jp": "観光",
        "reading": "かんこう",
        "vi": "tham quan",
        "inLesson": true
      },
      {
        "jp": "観光地",
        "reading": "かんこうち",
        "vi": "điểm du lịch",
        "inLesson": true
      }
    ]
  },
  {
    "char": "光",
    "on": "コウ",
    "kun": "ひかり",
    "vi": "ánh sáng (trong 観光)",
    "compounds": [
      {
        "jp": "観光",
        "reading": "かんこう",
        "vi": "tham quan",
        "inLesson": true
      }
    ]
  },
  {
    "char": "地",
    "on": "チ・ジ",
    "kun": "—",
    "vi": "ĐỊA",
    "compounds": [
      {
        "jp": "土地",
        "reading": "とち",
        "vi": "đất đai",
        "inLesson": true
      },
      {
        "jp": "地下",
        "reading": "ちか",
        "vi": "ngầm, tầng hầm",
        "inLesson": true
      },
      {
        "jp": "地下鉄",
        "reading": "ちかてつ",
        "vi": "tàu điện ngầm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "予",
    "on": "ヨ",
    "kun": "—",
    "vi": "trước / dự (trong 予約・予定)",
    "compounds": [
      {
        "jp": "予約",
        "reading": "よやく",
        "vi": "đặt trước",
        "inLesson": true
      },
      {
        "jp": "予定",
        "reading": "よてい",
        "vi": "dự định (Bài 9)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "約",
    "on": "ヤク",
    "kun": "—",
    "vi": "ước / hẹn (trong 予約)",
    "compounds": [
      {
        "jp": "予約",
        "reading": "よやく",
        "vi": "đặt trước",
        "inLesson": true
      },
      {
        "jp": "約",
        "reading": "やく",
        "vi": "khoảng (Bài 10)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "夕",
    "on": "セキ",
    "kun": "ゆう",
    "vi": "buổi chiều tối",
    "compounds": [
      {
        "jp": "夕食",
        "reading": "ゆうしょく",
        "vi": "bữa tối",
        "inLesson": true
      },
      {
        "jp": "夕方",
        "reading": "ゆうがた",
        "vi": "chiều tối",
        "inLesson": true
      }
    ]
  },
  {
    "char": "温",
    "on": "オン",
    "kun": "あたた・かい",
    "vi": "ấm / nhiệt độ",
    "compounds": [
      {
        "jp": "体温",
        "reading": "たいおん",
        "vi": "thân nhiệt",
        "inLesson": true
      },
      {
        "jp": "温泉",
        "reading": "おんせん",
        "vi": "suối nước nóng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "泉",
    "on": "セン",
    "kun": "いずみ",
    "vi": "suối nguồn",
    "compounds": [
      {
        "jp": "温泉",
        "reading": "おんせん",
        "vi": "suối nước nóng",
        "inLesson": true
      },
      {
        "jp": "源泉",
        "reading": "げんせん",
        "vi": "nguồn suối",
        "inLesson": true
      }
    ]
  },
  {
    "char": "神",
    "on": "シン",
    "kun": "かみ",
    "vi": "thần (trong 神社)",
    "compounds": [
      {
        "jp": "神社",
        "reading": "じんじゃ",
        "vi": "đền Thần đạo",
        "inLesson": true
      }
    ]
  },
  {
    "char": "社",
    "on": "シャ",
    "kun": "やしろ",
    "vi": "XÃ",
    "compounds": [
      {
        "jp": "会社",
        "reading": "かいしゃ",
        "vi": "công ty",
        "inLesson": true
      },
      {
        "jp": "社員",
        "reading": "しゃいん",
        "vi": "nhân viên",
        "inLesson": true
      },
      {
        "jp": "神社",
        "reading": "じんじゃ",
        "vi": "đền Thần đạo",
        "inLesson": true
      }
    ]
  },
  {
    "char": "寺",
    "on": "ジ",
    "kun": "てら",
    "vi": "TỰ",
    "compounds": [
      {
        "jp": "寺",
        "reading": "てら",
        "vi": "ngôi chùa",
        "inLesson": true
      },
      {
        "jp": "お寺",
        "reading": "おてら",
        "vi": "ngôi chùa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "城",
    "on": "ジョウ",
    "kun": "しろ",
    "vi": "lâu đài / thành",
    "compounds": [
      {
        "jp": "お城",
        "reading": "おしろ",
        "vi": "lâu đài",
        "inLesson": true
      }
    ]
  },
  {
    "char": "博",
    "on": "ハク",
    "kun": "—",
    "vi": "rộng lớn / bác học",
    "compounds": [
      {
        "jp": "博物館",
        "reading": "はくぶつかん",
        "vi": "bảo tàng",
        "inLesson": true
      },
      {
        "jp": "博士",
        "reading": "はかせ",
        "vi": "tiến sĩ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "館",
    "on": "カン",
    "kun": "—",
    "vi": "QUÁN",
    "compounds": [
      {
        "jp": "図書館",
        "reading": "としょかん",
        "vi": "thư viện",
        "inLesson": true
      },
      {
        "jp": "旅館",
        "reading": "りょかん",
        "vi": "lữ quán",
        "inLesson": true
      },
      {
        "jp": "会館",
        "reading": "かいかん",
        "vi": "hội quán",
        "inLesson": true
      }
    ]
  },
  {
    "char": "美",
    "on": "ビ",
    "kun": "うつく・しい",
    "vi": "đẹp",
    "compounds": [
      {
        "jp": "美術館",
        "reading": "びじゅつかん",
        "vi": "bảo tàng mỹ thuật",
        "inLesson": true
      },
      {
        "jp": "美しい",
        "reading": "うつくしい",
        "vi": "đẹp đẽ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "術",
    "on": "ジュツ",
    "kun": "—",
    "vi": "kỹ thuật / thuật",
    "compounds": [
      {
        "jp": "手術",
        "reading": "しゅじゅつ",
        "vi": "phẫu thuật",
        "inLesson": true
      },
      {
        "jp": "美術館",
        "reading": "びじゅつかん",
        "vi": "bảo tàng mỹ thuật",
        "inLesson": true
      }
    ]
  },
  {
    "char": "公",
    "on": "コウ",
    "kun": "おおやけ",
    "vi": "công cộng",
    "compounds": [
      {
        "jp": "公共料金",
        "reading": "こうきょうりょうきん",
        "vi": "tiền điện nước công cộng",
        "inLesson": true
      },
      {
        "jp": "公園",
        "reading": "こうえん",
        "vi": "công viên",
        "inLesson": true
      }
    ]
  },
  {
    "char": "園",
    "on": "エン",
    "kun": "その",
    "vi": "vườn / công viên",
    "compounds": [
      {
        "jp": "公園",
        "reading": "こうえん",
        "vi": "công viên",
        "inLesson": true
      },
      {
        "jp": "動物園",
        "reading": "どうぶつえん",
        "vi": "sở thú",
        "inLesson": true
      }
    ]
  },
  {
    "char": "海",
    "on": "カイ",
    "kun": "うみ",
    "vi": "HẢI",
    "compounds": [
      {
        "jp": "海",
        "reading": "うみ",
        "vi": "biển",
        "inLesson": true
      },
      {
        "jp": "海水",
        "reading": "かいすい",
        "vi": "nước biển",
        "inLesson": true
      },
      {
        "jp": "海外",
        "reading": "かいがい",
        "vi": "nước ngoài",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l11-g-1",
    "title": "[Từ để hỏi] + か / 〜か〜か",
    "formula": "V/いA-ふつう・なA/N(bỏ だ) + か (〜か)",
    "useVi": "Dùng để nêu hai lựa chọn hoặc câu hỏi mở lồng trong câu khi lên kế hoạch hay tìm hiểu.",
    "examples": [
      {
        "jp": "新幹線《しんかんせん》に 乗《の》るか 飛行機《ひこうき》で 行《い》くか まだ 決《き》めていません。",
        "vi": "Tôi vẫn chưa quyết định đi bằng Shinkansen hay đi máy bay."
      },
      {
        "jp": "朝ご飯《あさごはん》が 何時《なんじ》からか ホテルの 人《ひと》に 聞《き》きました。",
        "vi": "Tôi đã hỏi nhân viên khách sạn xem bữa sáng bắt đầu từ mấy giờ."
      }
    ],
    "dialogueJp": "新幹線《しんかんせん》に 乗《の》るか 飛行機《ひこうき》で 行《い》くか まだ 決《き》めていません。",
    "dialogueVi": "Tôi vẫn chưa quyết định đi bằng Shinkansen hay đi máy bay.",
    "priority": 1
  },
  {
    "id": "l11-g-2",
    "title": "〜たことがある",
    "formula": "V-た + ことがあります / ありません",
    "useVi": "Dùng để nói về kinh nghiệm đã từng trải qua (hoặc chưa từng) tính đến hiện tại.",
    "examples": [
      {
        "jp": "日本《にほん》の 温泉《おんせん》に 入《はい》ったことが ありますか。",
        "vi": "Bạn đã từng tắm suối nước nóng Nhật Bản bao giờ chưa?"
      },
      {
        "jp": "富士山《ふじさん》には まだ 登《のぼ》ったことが ありません。",
        "vi": "Tôi vẫn chưa từng leo núi Phú Sĩ bao giờ."
      }
    ],
    "dialogueJp": "日本《にほん》の 温泉《おんせん》に 入《はい》ったことが ありますか。",
    "dialogueVi": "Bạn đã từng tắm suối nước nóng Nhật Bản bao giờ chưa?",
    "priority": 1
  },
  {
    "id": "l11-g-3",
    "title": "〜ようです",
    "formula": "V/いA-ふつう・なA-な・N-の + ようです",
    "useVi": "Dùng để phỏng đoán dựa trên dấu hiệu cảm nhận trực tiếp của bản thân.",
    "examples": [
      {
        "jp": "エアコンが 壊《こわ》れた ようです。",
        "vi": "Có vẻ như máy lạnh bị hỏng rồi."
      },
      {
        "jp": "外《そと》は とても 寒《さむ》い ようです。",
        "vi": "Bên ngoài có vẻ rất lạnh."
      }
    ],
    "dialogueJp": "エアコンが 壊《こわ》れた ようです。",
    "dialogueVi": "Có vẻ như máy lạnh bị hỏng rồi.",
    "priority": 1
  },
  {
    "id": "l11-g-4",
    "title": "〜みたいです",
    "formula": "V/いA/なA/N (thể thường bỏ だ) + みたいです",
    "useVi": "Dùng trong hội thoại để phỏng đoán ('có vẻ như') hoặc ví von ('giống như').",
    "examples": [
      {
        "jp": "道《みち》が 混《こ》んでいて バスが 遅《おく》れる みたいです。",
        "vi": "Đường đông nên hình như xe buýt sẽ trễ."
      },
      {
        "jp": "熱《ねつ》が あって 風邪《かぜ》 みたいです。",
        "vi": "Bị sốt thế này chắc là cảm cúm rồi."
      }
    ],
    "dialogueJp": "道《みち》が 混《こ》んでいて バスが 遅《おく》れる みたいです。",
    "dialogueVi": "Đường đông nên hình như xe buýt sẽ trễ.",
    "priority": 1
  },
  {
    "id": "l11-g-5",
    "title": "〜らしいです",
    "formula": "V/いA/なA/N (thể thường bỏ だ) + らしいです",
    "useVi": "Dùng để truyền đạt lại thông tin nghe được hoặc nhận xét đúng tính chất đặc trưng.",
    "examples": [
      {
        "jp": "あそこの 定食《ていしょく》は とても おいしい らしいです。",
        "vi": "Nghe bảo suất cơm ở quán kia ngon lắm."
      },
      {
        "jp": "駅《えき》の 前《まえ》に 新《あたら》しい 店《みせ》が できた らしいです。",
        "vi": "Nghe nói trước ga mới mở một cửa hàng."
      }
    ],
    "dialogueJp": "あそこの 定食《ていしょく》は とても おいしい らしいです。",
    "dialogueVi": "Nghe bảo suất cơm ở quán kia ngon lắm.",
    "priority": 1
  },
  {
    "id": "l11-g-6",
    "title": "〜てみます",
    "formula": "V-て + みます",
    "useVi": "Dùng để nói hành động làm thử xem kết quả hay cảm giác thế nào.",
    "examples": [
      {
        "jp": "この ジャケットを 試着室《しちゃくしつ》で 着《き》てみます。",
        "vi": "Tôi thử mặc chiếc áo khoác này ở phòng thử đồ."
      },
      {
        "jp": "辛《から》くないか 少《すこ》し 味《あじ》を 見《み》てみます。",
        "vi": "Tôi nếm thử một chút xem có cay không."
      }
    ],
    "dialogueJp": "この ジャケットを 試着室《しちゃくしつ》で 着《き》てみます。",
    "dialogueVi": "Tôi thử mặc chiếc áo khoác này ở phòng thử đồ.",
    "priority": 2
  },
  {
    "id": "l11-g-7",
    "title": "〜ておきます",
    "formula": "V-て + おきます",
    "useVi": "Dùng để diễn tả việc làm chuẩn bị sẵn cho một mục đích sắp tới.",
    "examples": [
      {
        "jp": "引《ひ》っ越《こ》しの 前《まえ》に 荷物《にもつ》を まとめ ておきます。",
        "vi": "Trước khi chuyển nhà tôi gói sẵn hành lý."
      },
      {
        "jp": "旅行《りょこう》の 前《まえ》に ホテルを 予約《よやく》しておきました。",
        "vi": "Trước chuyến đi tôi đã đặt sẵn khách sạn rồi."
      }
    ],
    "dialogueJp": "引《ひ》っ越《こ》しの 前《まえ》に 荷物《にもつ》を まとめ ておきます。",
    "dialogueVi": "Trước khi chuyển nhà tôi gói sẵn hành lý.",
    "priority": 2
  },
  {
    "id": "l11-g-8",
    "title": "〜たいです",
    "formula": "V-ます (bỏ ます) + たいです",
    "useVi": "Dùng để diễn đạt mong muốn tự mình làm một hành động.",
    "examples": [
      {
        "jp": "コンビニで コピーを したいです。",
        "vi": "Tôi muốn photo tài liệu ở konbini."
      },
      {
        "jp": "温泉《おんせん》が 有名《ゆうめい》な 旅館《りょかん》に 泊《と》まりたいです。",
        "vi": "Tôi muốn trọ ở lữ quán nổi tiếng về suối nước nóng."
      }
    ],
    "dialogueJp": "コンビニで コピーを したいです。",
    "dialogueVi": "Tôi muốn photo tài liệu ở konbini.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["conjecture-hearsay"]!,
    COMPARISON_TABLES["te-forms-aux"]!,
    COMPARISON_TABLES["tai-hoshii"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Chuyến đi Kyoto ba ngày của Linh",
  "paragraphs": [
    "先週《せんしゅう》、私《わたし》は 友達《ともだち》の ハナと 京都《きょうと》へ 旅行《りょこう》しました。二泊三日《にはくみっか》の 計画《けいかく》で、旅行会社《りょこうがいしゃ》で 旅館《りょかん》と 新幹線《しんかんせん》の 指定席《していせき》を 予約《よやく》しました。新幹線《しんかんせん》は 東京駅《とうきょうえき》を 九時《くじ》に 出発《しゅっぱつ》して、十一時半《じゅういちじはん》に 京都《きょうと》に 着《つ》きました。",
    "旅館《りょかん》は 京都駅《きょうとえき》の 近《ちか》くで、一泊《いっぱく》 八千円《はっせんえん》でした。荷物《にもつ》を 置《お》いてから、観光《かんこう》に 出《で》かけました。金閣寺《きんかくじ》を 訪《おとず》れて 写真《しゃしん》を 撮《と》ったり、神社《じんじゃ》へ 行《い》ったり しました。夜《よる》は 旅館《りょかん》の 温泉《おんせん》に 入《はい》りました。景色《けしき》が 素晴《すば》らしくて、とても 楽《たの》しかったです。",
    "三日目《みっかめ》、駅《えき》で お土産《みやげ》を 買《か》いました。出発《しゅっぱつ》する 前《まえ》に 荷物《にもつ》を 確認《かくにん》しましたから、忘《わす》れ物《もの》は ありませんでした。私《わたし》たちは 無事《ぶじ》に 家《いえ》に 帰《かえ》りました。来年《らいねん》も また 旅行《りょこう》したいです。"
  ],
  "questions": [
    {
      "q": "リンさんは 京都《きょうと》に 何泊《なんぱく》しましたか。",
      "options": [
        "一泊《いっぱく》",
        "二泊《にはく》",
        "三泊《さんぱく》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 二泊三日の計画 — kế hoạch 3 ngày 2 đêm, tức ở lại 2 đêm."
    },
    {
      "q": "旅館《りょかん》は 一泊《いっぱく》 いくらでしたか。",
      "options": [
        "五千円《ごせんえん》",
        "八千円《はっせんえん》",
        "一万六千円《いちまんろくせんえん》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 一泊八千円でした — một đêm 8.000 yên. 16.000 yên là tổng 2 đêm."
    },
    {
      "q": "三日目《みっかめ》、出発《しゅっぱつ》する 前《まえ》に 何《なに》を しましたか。",
      "options": [
        "温泉《おんせん》に 入《はい》りました",
        "お土産《みやげ》を 買《か》って、荷物《にもつ》を 確認《かくにん》しました",
        "写真《しゃしん》を 撮《と》りました"
      ],
      "answer": 1,
      "explain": "Đoạn 3: mua quà lưu niệm, và trước khi xuất phát đã kiểm tra hành lý nên không bỏ quên đồ."
    },
    {
      "q": "東京駅《とうきょうえき》から 京都《きょうと》まで 新幹線《しんかんせん》で どのくらい かかりましたか。",
      "options": [
        "二時間《にじかん》",
        "二時間半《にじかんはん》",
        "三時間《さんじかん》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 9 giờ xuất phát, 11 giờ rưỡi tới -> 2 tiếng rưỡi."
    }
  ]
},
  readings: [
  {
    "title": "Chuyến đi Kyoto ba ngày của Linh",
    "paragraphs": [
      "先週《せんしゅう》、私《わたし》は 友達《ともだち》の ハナと 京都《きょうと》へ 旅行《りょこう》しました。二泊三日《にはくみっか》の 計画《けいかく》で、旅行会社《りょこうがいしゃ》で 旅館《りょかん》と 新幹線《しんかんせん》の 指定席《していせき》を 予約《よやく》しました。新幹線《しんかんせん》は 東京駅《とうきょうえき》を 九時《くじ》に 出発《しゅっぱつ》して、十一時半《じゅういちじはん》に 京都《きょうと》に 着《つ》きました。",
      "旅館《りょかん》は 京都駅《きょうとえき》の 近《ちか》くで、一泊《いっぱく》 八千円《はっせんえん》でした。荷物《にもつ》を 置《お》いてから、観光《かんこう》に 出《で》かけました。金閣寺《きんかくじ》を 訪《おとず》れて 写真《しゃしん》を 撮《と》ったり、神社《じんじゃ》へ 行《い》ったり しました。夜《よる》は 旅館《りょかん》の 温泉《おんせん》に 入《はい》りました。景色《けしき》が 素晴《すば》らしくて、とても 楽《たの》しかったです。",
      "三日目《みっかめ》、駅《えき》で お土産《みやげ》を 買《か》いました。出発《しゅっぱつ》する 前《まえ》に 荷物《にもつ》を 確認《かくにん》しましたから、忘《わす》れ物《もの》は ありませんでした。私《わたし》たちは 無事《ぶじ》に 家《いえ》に 帰《かえ》りました。来年《らいねん》も また 旅行《りょこう》したいです。"
    ],
    "questions": [
      {
        "q": "リンさんは 京都《きょうと》に 何泊《なんぱく》しましたか。",
        "options": [
          "一泊《いっぱく》",
          "二泊《にはく》",
          "三泊《さんぱく》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 二泊三日の計画 — kế hoạch 3 ngày 2 đêm, tức ở lại 2 đêm."
      },
      {
        "q": "旅館《りょかん》は 一泊《いっぱく》 いくらでしたか。",
        "options": [
          "五千円《ごせんえん》",
          "八千円《はっせんえん》",
          "一万六千円《いちまんろくせんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 一泊八千円でした — một đêm 8.000 yên. 16.000 yên là tổng 2 đêm."
      },
      {
        "q": "三日目《みっかめ》、出発《しゅっぱつ》する 前《まえ》に 何《なに》を しましたか。",
        "options": [
          "温泉《おんせん》に 入《はい》りました",
          "お土産《みやげ》を 買《か》って、荷物《にもつ》を 確認《かくにん》しました",
          "写真《しゃしん》を 撮《と》りました"
        ],
        "answer": 1,
        "explain": "Đoạn 3: mua quà lưu niệm, và trước khi xuất phát đã kiểm tra hành lý nên không bỏ quên đồ."
      },
      {
        "q": "東京駅《とうきょうえき》から 京都《きょうと》まで 新幹線《しんかんせん》で どのくらい かかりましたか。",
        "options": [
          "二時間《にじかん》",
          "二時間半《にじかんはん》",
          "三時間《さんじかん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 9 giờ xuất phát, 11 giờ rưỡi tới -> 2 tiếng rưỡi."
      }
    ]
  },
  {
    "title": "Một ngày tham quan ở Kyoto",
    "paragraphs": [
      "私《わたし》は リンです。京都《きょうと》の 二日目《ふつかめ》です。朝食《ちょうしょく》を 食《た》べてから、観光《かんこう》に 出《で》かけました。",
      "金閣寺《きんかくじ》へ 行《い》きました。入場料《にゅうじょうりょう》は 五百円《ごひゃくえん》です。景色《けしき》は 素晴《すば》らしくて、写真《しゃしん》を たくさん 撮《と》りました。お寺《てら》は 有名《ゆうめい》で、人《ひと》が 多《おお》かったです。",
      "午後《ごご》、博物館《はくぶつかん》にも 行《い》きました。疲《つか》れましたが、楽《たの》しかったです。旅館《りょかん》に 帰《かえ》って、温泉《おんせん》に 入《はい》りました。"
    ],
    "questions": [
      {
        "q": "金閣寺《きんかくじ》の 入場料《にゅうじょうりょう》は いくらですか。",
        "options": [
          "五百円《ごひゃくえん》",
          "千円《せんえん》",
          "八千円《はっせんえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: vé vào chùa Kinkakuji 500 yên — đúng giá đã chốt của Bài 11."
      },
      {
        "q": "リンさんは 金閣寺《きんかくじ》で 何《なに》を しましたか。",
        "options": [
          "お土産《みやげ》を 買《か》いました",
          "写真《しゃしん》を 撮《と》りました",
          "温泉《おんせん》に 入《はい》りました"
        ],
        "answer": 1,
        "explain": "Đoạn 2: Linh chụp nhiều ảnh ở Kinkakuji; tắm suối nóng là việc làm sau khi về nhà trọ."
      },
      {
        "q": "旅館《りょかん》に 帰《かえ》ってから、何《なに》を しましたか。",
        "options": [
          "朝食《ちょうしょく》を 食《た》べました",
          "博物館《はくぶつかん》へ 行《い》きました",
          "温泉《おんせん》に 入《はい》りました"
        ],
        "answer": 2,
        "explain": "Đoạn 3: về đến nhà trọ, Linh đi tắm suối nóng."
      },
      {
        "q": "リンさんは お寺《てら》の 後《あと》、午後《ごご》 どこへ 行《い》きましたか。",
        "options": [
          "神社《じんじゃ》",
          "博物館《はくぶつかん》",
          "動物園《どうぶつえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 午後、博物館にも行きました."
      }
    ]
  },
  {
    "title": "Mua quà lưu niệm ở ga Kyoto",
    "paragraphs": [
      "私《わたし》は リンです。三日目《みっかめ》、駅《えき》で お土産《みやげ》を 買《か》います。家族《かぞく》と 友達《ともだち》の ためです。",
      "八《や》つ橋《はし》を 買《か》いました。千円《せんえん》です。荷物《にもつ》が 多《おお》くなりました。新幹線《しんかんせん》は 九時《くじ》に 出発《しゅっぱつ》します。指定席《していせき》を 予約《よやく》しました。",
      "出発《しゅっぱつ》する 前《まえ》に 荷物《にもつ》を 確認《かくにん》しました。忘《わす》れ物《もの》は ありませんでした。十一時三十分《じゅういちじさんじゅっぷん》に 東京《とうきょう》に 着《つ》きました。無事《ぶじ》でした。"
    ],
    "questions": [
      {
        "q": "リンさんは 何《なに》を 買《か》いましたか。",
        "options": [
          "八《や》つ橋《はし》",
          "ガイドブック",
          "鍵《かぎ》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: Linh mua bánh Yatsuhashi làm quà, giá 1.000 yên — đúng món quà đã chốt của Bài 11."
      },
      {
        "q": "新幹線《しんかんせん》は 何時《なんじ》に 出発《しゅっぱつ》しますか。",
        "options": [
          "十一時三十分《じゅういちじさんじゅっぷん》",
          "九時《くじ》",
          "八時《はちじ》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: tàu shinkansen xuất phát lúc 9 giờ; 11 giờ 30 là giờ đến Tokyo."
      },
      {
        "q": "出発《しゅっぱつ》する 前《まえ》に、何《なに》を 確認《かくにん》しましたか。",
        "options": [
          "予約《よやく》",
          "天気《てんき》",
          "荷物《にもつ》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: trước khi xuất phát, Linh kiểm tra lại hành lý nên không để quên đồ."
      },
      {
        "q": "東京《とうきょう》に 着《つ》いたのは 何時《なんじ》ですか。",
        "options": [
          "九時《くじ》",
          "十一時《じゅういちじ》",
          "十一時三十分《じゅういちじさんじゅっぷん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: 十一時三十分に東京に着きました."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「往復」の意味は？",
    "options": [
      "một chiều",
      "khứ hồi",
      "ghế tự do",
      "chuyến cuối"
    ],
    "answer": 1,
    "explain": "往復 (おうふく) = khứ hồi. 片道 mới là một chiều."
  },
  {
    "type": "Điền vào câu",
    "q": "京都《きょうと》へ 観光《かんこう》 ＿＿ 行《い》きます。(đi để tham quan)",
    "options": [
      "を",
      "に",
      "と",
      "の"
    ],
    "answer": 1,
    "explain": "Mẫu mục đích của bài: danh từ hoạt động + に + 行きます — 観光に行きます."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「りょかん」はどれですか。",
    "options": [
      "旅館",
      "旅行",
      "温泉",
      "案内所"
    ],
    "answer": 0,
    "explain": "りょかん = 旅館 = nhà trọ kiểu Nhật. 旅行 là りょこう (du lịch)."
  },
  {
    "type": "Điền vào câu",
    "q": "旅館《りょかん》 ＿＿ 二泊《にはく》 泊《と》まります。",
    "options": [
      "を",
      "へ",
      "に",
      "で"
    ],
    "answer": 2,
    "explain": "泊まる lấy nơi ở bằng に: 旅館に二泊泊まります — lỗi thường gặp của bài."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「入場料」の意味は？",
    "options": [
      "tiền phòng một đêm",
      "vé vào cổng",
      "phí gửi hành lý",
      "tiền quà lưu niệm"
    ],
    "answer": 1,
    "explain": "入場料 (にゅうじょうりょう) = vé vào cổng / phí vào cửa."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng với mẫu 〜前に？",
    "options": [
      "出発した前に確認します",
      "出発する前に確認します",
      "出発して前に確認します",
      "出発する後で前に確認します"
    ],
    "answer": 1,
    "explain": "〜前に luôn đi với thể từ điển: 出発する前に確認します."
  },
  {
    "type": "Điền vào câu",
    "q": "写真《しゃしん》を ＿＿、温泉《おんせん》に 入《はい》ったり します。",
    "options": [
      "撮ってり",
      "撮ったり",
      "撮るたり",
      "撮れたり"
    ],
    "answer": 1,
    "explain": "〜たり làm từ thể た: 撮る → 撮った → 撮ったり."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「忘れ物」の意味は？",
    "options": [
      "đồ lưu niệm",
      "đồ bỏ quên",
      "hành lý xách tay",
      "quà tặng"
    ],
    "answer": 1,
    "explain": "忘れ物 (わすれもの) = đồ bỏ quên, từ động từ 忘れる."
  },
  {
    "type": "Điền vào câu",
    "q": "明日《あした》は 晴《は》れる ＿＿。(chắc là)",
    "options": [
      "かもしれません",
      "でしょう",
      "予定です",
      "たいです"
    ],
    "answer": 1,
    "explain": "Dự đoán khá chắc chắn dùng 〜でしょう. 〜かもしれません là 'có thể' (chưa chắc)."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「しゃしん」はどれですか。",
    "options": [
      "写真",
      "地図",
      "景色",
      "記念"
    ],
    "answer": 0,
    "explain": "しゃしん = 写真 = ảnh. Chụp ảnh viết là 写真を撮る (撮る, không phải 取る)."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Đến khách sạn làm thủ tục nhận phòng nói câu nào?",
    "options": [
      "チェックインを お願《ねが》いします",
      "土産《みやげ》を 買《か》いたいです",
      "道《みち》に 迷《まよ》いました",
      "朝食《ちょうしょく》は 何時《なんじ》ですか"
    ],
    "answer": 0,
    "explain": "チェックインをお願いします = Cho tôi làm thủ tục nhận phòng."
  },
  {
    "type": "Động từ",
    "q": "Nghỉ qua đêm tại khách sạn hoặc lữ quán dùng động từ nào?",
    "options": [
      "泊《と》まる",
      "登《のぼ》る",
      "撮《と》る",
      "泳《およ》ぐ"
    ],
    "answer": 0,
    "explain": "泊まる (とまる) = nghỉ trọ qua đêm."
  },
  {
    "type": "Ngữ pháp",
    "q": "「せっかく 京都《きょうと》へ 行《い》った ＿＿＿、雨《あめ》が 降《ふ》りました。」(thế mà)",
    "options": [
      "のに",
      "から",
      "ので",
      "ため"
    ],
    "answer": 0,
    "explain": "〜のに diễn tả sự trái ngược đáng tiếc."
  },
  {
    "type": "Câu hỏi lồng",
    "q": "「バスで 行《い》く ＿＿ 電車《でんしゃ》で 行《い》く ＿＿ 相談《そうだん》します。」",
    "options": [
      "か / か",
      "かどうか / か",
      "たら / ば",
      "のに / ても"
    ],
    "answer": 0,
    "explain": "〜か〜か diễn tả sự lựa chọn hoặc câu hỏi mở."
  },
  {
    "type": "Kinh nghiệm",
    "q": "Hỏi bạn đã từng đi suối nước nóng Nhật bao giờ chưa:",
    "options": [
      "温泉《おんせん》に 入《はい》ったことが ありますか",
      "温泉《おんせん》に 入《はい》るつもりですか",
      "温泉《おんせん》に 入《はい》ろうですか",
      "温泉《おんせん》に 入《はい》りばよかったですか"
    ],
    "answer": 0,
    "explain": "V-たことがある = đã từng trải nghiệm."
  }
],
});
