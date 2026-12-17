import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[11]!;

export const LESSON_12: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Thời tiết & Bốn mùa",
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
    "id": "l12-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l12v-tenki",
        "jp": "天気",
        "reading": "てんき",
        "vi": "thời tiết",
        "ex": "今日《きょう》の 天気《てんき》は どうですか。",
        "exVi": "Thời tiết hôm nay thế nào?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-hare",
        "jp": "晴れ",
        "reading": "はれ",
        "vi": "trời nắng / quang đãng",
        "ex": "明日《あした》は 晴《は》れでしょう。",
        "exVi": "Ngày mai chắc trời nắng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-kumori",
        "jp": "曇り",
        "reading": "くもり",
        "vi": "trời nhiều mây / u ám",
        "ex": "今日《きょう》は 曇《くも》りです。",
        "exVi": "Hôm nay trời nhiều mây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-ame",
        "jp": "雨",
        "reading": "あめ",
        "vi": "mưa",
        "ex": "雨《あめ》が 降《ふ》っています。",
        "exVi": "Trời đang mưa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-yuki",
        "jp": "雪",
        "reading": "ゆき",
        "vi": "tuyết",
        "ex": "京都《きょうと》で 雪《ゆき》が 積《つ》もりました。",
        "exVi": "Ở Kyoto tuyết đã đọng lại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-kaze",
        "jp": "風",
        "reading": "かぜ",
        "vi": "gió (khác với cảm cúm)",
        "ex": "夕方《ゆうがた》から 海風《うみかぜ》が 強《つよ》く なってきました。",
        "exVi": "Từ chiều tối gió biển bắt đầu thổi mạnh lên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-taifuu",
        "jp": "台風",
        "reading": "たいふう",
        "vi": "bão",
        "ex": "台風《たいふう》が 来《き》ます。",
        "exVi": "Bão đang đến.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-kaminari",
        "jp": "雷",
        "reading": "かみなり",
        "vi": "sấm sét",
        "ex": "雷《かみなり》が 鳴《な》っています。",
        "exVi": "Sấm đang kêu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-気温",
        "jp": "気温",
        "reading": "きおん",
        "vi": "nhiệt độ không khí",
        "ex": "今日《きょう》の 最高《さいこう》気温《きおん》は 二十度《にじゅうど》です。",
        "exVi": "Nhiệt độ cao nhất hôm nay là 20 độ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-湿度",
        "jp": "湿度",
        "reading": "しつど",
        "vi": "độ ẩm",
        "ex": "梅雨《つゆ》は 湿度《しつど》が 高《たか》くて じめじめします。",
        "exVi": "Mùa mưa độ ẩm cao và oi bức.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-kisetsu",
        "jp": "季節",
        "reading": "きせつ",
        "vi": "mùa / mùa trong năm",
        "ex": "日本《にほん》には 四《よっ》つの 季節《きせつ》が あります。",
        "exVi": "Nhật Bản có bốn mùa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-haru",
        "jp": "春",
        "reading": "はる",
        "vi": "mùa xuân",
        "ex": "春《はる》は 桜《さくら》の 季節《きせつ》です。",
        "exVi": "Mùa xuân là mùa hoa anh đào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-natsu",
        "jp": "夏",
        "reading": "なつ",
        "vi": "mùa hè",
        "ex": "夏《なつ》は 海《うみ》へ 行《い》きます。",
        "exVi": "Mùa hè tôi đi biển.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-aki",
        "jp": "秋",
        "reading": "あき",
        "vi": "mùa thu",
        "ex": "秋《あき》は 紅葉《こうよう》が きれいです。",
        "exVi": "Mùa thu lá đỏ rất đẹp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-fuyu",
        "jp": "冬",
        "reading": "ふゆ",
        "vi": "mùa đông",
        "ex": "冬《ふゆ》は 雪《ゆき》が 降《ふ》ります。",
        "exVi": "Mùa đông tuyết rơi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-sakura",
        "jp": "桜",
        "reading": "さくら",
        "vi": "hoa anh đào",
        "ex": "桜《さくら》が 咲《さ》きました。",
        "exVi": "Hoa anh đào đã nở.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-tsuyu",
        "jp": "梅雨",
        "reading": "つゆ",
        "vi": "mùa mưa (tháng 6–7 ở Nhật)",
        "ex": "梅雨《つゆ》は 雨《あめ》が 多《おお》いです。",
        "exVi": "Mùa mưa thì mưa nhiều.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-暑さ",
        "jp": "暑さ",
        "reading": "あつさ",
        "vi": "cái nóng",
        "ex": "日本《にほん》の 夏《なつ》の 暑《あつ》さに びっくりしました。",
        "exVi": "Tôi ngạc nhiên với cái nóng mùa hè ở Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-寒さ",
        "jp": "寒さ",
        "reading": "さむさ",
        "vi": "cái lạnh",
        "ex": "一月《いちがつ》の 寒《さむ》さに 備《そな》えて コートを 買《か》いました。",
        "exVi": "Tôi đã mua áo khoác để chuẩn bị cho cái lạnh tháng 1.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-暖かさ",
        "jp": "暖かさ",
        "reading": "あたたかさ",
        "vi": "sự ấm áp",
        "ex": "春《はる》の 暖《あたた》かさを 感《かん》じます。",
        "exVi": "Tôi cảm nhận được sự ấm áp của mùa xuân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-涼しさ",
        "jp": "涼しさ",
        "reading": "すずしさ",
        "vi": "sự mát mẻ",
        "ex": "秋《あき》の 涼《すず》しさが 気持《きも》ちいいです。",
        "exVi": "Sự mát mẻ của mùa thu thật dễ chịu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-天気予報",
        "jp": "天気予報",
        "reading": "てんきよほう",
        "vi": "dự báo thời tiết",
        "ex": "毎朝《まいあさ》、出《で》かける 前《まえ》に 天気予報《てんきよほう》を 見《み》ます。",
        "exVi": "Mỗi sáng trước khi đi tôi xem dự báo thời tiết.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-kasa",
        "jp": "傘",
        "reading": "かさ",
        "vi": "ô / dù (ôn Bài 2)",
        "ex": "雨《あめ》ですから 傘《かさ》を 持《も》ちます。",
        "exVi": "Vì trời mưa nên tôi mang ô.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-coat",
        "jp": "コート",
        "reading": "コート",
        "vi": "áo khoác dài / áo măng tô mùa đông",
        "ex": "寒《さむ》いから コートを 着《き》ます。",
        "exVi": "Vì lạnh nên tôi mặc áo khoác dài.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-帽子",
        "jp": "帽子",
        "reading": "ぼうし",
        "vi": "mũ / nón",
        "ex": "日差《ひざ》しが 強《つよ》い 夏《なつ》の 外出《がいしゅつ》には 帽子《ぼうし》と 日焼《ひや》け止《ど》めが 欠かせません。",
        "exVi": "Ra ngoài mùa hè nắng gắt không thể thiếu mũ và kem chống nắng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-tebukuro",
        "jp": "手袋",
        "reading": "てぶくろ",
        "vi": "găng tay",
        "ex": "手袋《てぶくろ》を はめます。",
        "exVi": "Tôi đeo găng tay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-muffler",
        "jp": "マフラー",
        "reading": "マフラー",
        "vi": "khăn quàng cổ",
        "ex": "マフラーを します。",
        "exVi": "Tôi quàng khăn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-エアコン",
        "jp": "エアコン",
        "reading": "エアコン",
        "vi": "Điều hòa",
        "ex": "寝《ね》るときは タイマーを かけて エアコンを つけます。",
        "exVi": "Lúc đi ngủ tôi hẹn giờ bật điều hòa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-暖房",
        "jp": "暖房",
        "reading": "だんぼう",
        "vi": "máy sưởi / chế độ sưởi",
        "ex": "寒《さむ》いですから 部屋《へや》の 暖房《だんぼう》を つけます。",
        "exVi": "Trời lạnh nên tôi bật sưởi trong phòng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-冷房",
        "jp": "冷房",
        "reading": "れいぼう",
        "vi": "máy lạnh / chế độ làm mát",
        "ex": "夏《なつ》は 冷房《れいぼう》を 弱《よわ》めに して 寝《ね》ます。",
        "exVi": "Mùa hè tôi bật điều hòa nhẹ rồi ngủ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-窓",
        "jp": "窓",
        "reading": "まど",
        "vi": "Cửa sổ",
        "ex": "台風《たいふう》が 近《ちか》づいているので 早《はや》めに 窓《まど》と 雨戸《あまど》を 閉《し》めました。",
        "exVi": "Bão sắp áp sát nên tôi đóng sớm cửa sổ và cửa chớp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-空",
        "jp": "空",
        "reading": "そら",
        "vi": "bầu trời",
        "ex": "秋《あき》の 空《そら》は 高《たか》くて 青《あお》いです。",
        "exVi": "Bầu trời mùa thu cao và trong xanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-雲",
        "jp": "雲",
        "reading": "くも",
        "vi": "đám mây",
        "ex": "黒《くろ》い 雲《くも》が 出《で》てきました。雨《あめ》が 降《ふ》りそうです。",
        "exVi": "Mây đen kéo đến rồi, trời sắp mưa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-太陽",
        "jp": "太陽",
        "reading": "たいよう",
        "vi": "mặt trời",
        "ex": "雲《くも》の 間《あいだ》から 太陽《たいよう》が 顔《かお》を 出《だ》しました。",
        "exVi": "Mặt trời ló ra giữa những đám mây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-月",
        "jp": "月",
        "reading": "つき",
        "vi": "mặt trăng",
        "ex": "今夜《こんや》は きれいな 満月《まんげつ》の 月《つき》が 見《み》えます。",
        "exVi": "Tối nay nhìn thấy trăng tròn rất đẹp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-星",
        "jp": "星",
        "reading": "ほし",
        "vi": "ngôi sao",
        "ex": "田舎《いなか》の 夜《よる》は 星《ほし》が たくさん 見《み》えます。",
        "exVi": "Ban đêm ở vùng quê thấy được rất nhiều sao.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-umi",
        "jp": "海",
        "reading": "うみ",
        "vi": "biển",
        "ex": "海《うみ》で 泳《およ》ぎます。",
        "exVi": "Tôi bơi ở biển.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-yama",
        "jp": "山",
        "reading": "やま",
        "vi": "núi",
        "ex": "山《やま》に 雪《ゆき》が 積《つ》もりました。",
        "exVi": "Trên núi tuyết đã đọng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-kawa",
        "jp": "川",
        "reading": "かわ",
        "vi": "sông",
        "ex": "川《かわ》の 近《ちか》くは 涼《すず》しいです。",
        "exVi": "Gần sông thì mát.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-花",
        "jp": "花",
        "reading": "はな",
        "vi": "hoa / bông hoa",
        "ex": "梅雨《つゆ》の 季節《きせつ》には 公園《こうえん》で 青《あお》や 紫《むらさき》の あじさいの 花《はな》が きれいに 咲《さ》きます。",
        "exVi": "Mùa mưa hoa cẩm tú cầu xanh tím nở rực rỡ ngoài công viên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-木",
        "jp": "木",
        "reading": "き",
        "vi": "Cái cây",
        "ex": "秋《あき》が 深《ふか》まると 街路樹《がいろじゅ》の 木《き》の 葉《は》が 黄色《きいろ》や 赤《あか》に 変《か》わります。",
        "exVi": "Cuối thu lá cây hai bên đường chuyển sang sắc vàng sắc đỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-葉",
        "jp": "葉",
        "reading": "は",
        "vi": "lá cây",
        "ex": "秋《あき》になると 木《き》の 葉《は》が 赤《あか》く なります。",
        "exVi": "Đến mùa thu lá cây chuyển sang màu đỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-kouyou",
        "jp": "紅葉",
        "reading": "こうよう",
        "vi": "lá đỏ mùa thu",
        "ex": "紅葉《こうよう》を 見《み》に 行《い》きます。",
        "exVi": "Tôi đi ngắm lá đỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-雪景色",
        "jp": "雪景色",
        "reading": "ゆきげしき",
        "vi": "phong cảnh tuyết rơi",
        "ex": "北海道《ほっかいどう》の 雪景色《ゆきげしき》を 撮《と》りました。",
        "exVi": "Tôi đã chụp phong cảnh tuyết ở Hokkaido.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-祭り",
        "jp": "祭り",
        "reading": "まつり",
        "vi": "lễ hội",
        "ex": "夏《なつ》の お祭《まつ》りに 浴衣《ゆかた》を 着《き》て 行《い》きます。",
        "exVi": "Tôi mặc yukata đi lễ hội mùa hè.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-hanabi",
        "jp": "花火",
        "reading": "はなび",
        "vi": "pháo hoa",
        "ex": "夏《なつ》は 花火《はなび》を 見《み》ます。",
        "exVi": "Mùa hè tôi xem pháo hoa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-泳ぎ",
        "jp": "泳ぎ",
        "reading": "およぎ",
        "vi": "việc bơi lội",
        "ex": "夏《なつ》は 海《うみ》で 泳《およ》ぎを 楽《たの》しみます。",
        "exVi": "Mùa hè tôi thích đi bơi ở biển.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-ski",
        "jp": "スキー",
        "reading": "スキー",
        "vi": "trượt tuyết / môn trượt tuyết",
        "ex": "冬《ふゆ》は スキーを します。",
        "exVi": "Mùa đông tôi trượt tuyết.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-旅行",
        "jp": "旅行",
        "reading": "りょこう",
        "vi": "Du lịch",
        "ex": "天気予報《てんきよほう》を 見《み》ながら 連休《れんきゅう》の 旅行《りょこう》 日程《にってい》を 決《き》めました。",
        "exVi": "Tôi vừa xem dự báo thời tiết vừa chốt lịch trình du lịch kỳ nghỉ dài.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-写真",
        "jp": "写真",
        "reading": "しゃしん",
        "vi": "Bức ảnh",
        "ex": "嵐《あらし》が 過《す》ぎた 後《あと》の 虹《にじ》を 急《いそ》いで 写真《しゃしん》に 撮《と》りました。",
        "exVi": "Tôi vội chụp tấm ảnh cầu vồng hiện ra sau cơn bão.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-服",
        "jp": "服",
        "reading": "ふく",
        "vi": "Quần áo, trang phục",
        "ex": "朝晩《あさばん》と 昼《ひる》の 寒暖差《かんだんさ》が 大《おお》きいので 脱《ぬ》ぎ着《ぎ》しやすい 服《ふく》に します。",
        "exVi": "Sáng tối với trưa chênh nhiệt lớn nên tôi mặc đồ dễ cởi ra khoác vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-靴",
        "jp": "靴",
        "reading": "くつ",
        "vi": "Giày",
        "ex": "大雨《おおあめ》の 予報《よほう》なので 濡《ぬ》れても 大丈夫《だいじょうぶ》な 長靴《ながぐつ》や 防水《ぼうすい》の 靴《くつ》を 履《は》きます。",
        "exVi": "Dự báo mưa lớn nên tôi đi ủng hoặc giày chống thấm nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-体調",
        "jp": "体調",
        "reading": "たいちょう",
        "vi": "tình trạng sức khỏe",
        "ex": "季節《きせつ》の 変《か》わり目《め》は 体調《たいちょう》に 気《き》をつけます。",
        "exVi": "Lúc giao mùa cần chú ý giữ gìn sức khỏe.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-風邪",
        "jp": "風邪",
        "reading": "かぜ",
        "vi": "Cảm cúm",
        "ex": "気温《きおん》が 急《きゅう》に 下《さ》がったので 暖《あたた》かく して 風邪《かぜ》を ひかないようにします。",
        "exVi": "Nhiệt độ giảm đột ngột nên tôi giữ ấm để khỏi bị cảm lạnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12v-熱中症",
        "jp": "熱中症",
        "reading": "ねっちゅうしょう",
        "vi": "say nắng / sốc nhiệt",
        "ex": "夏《なつ》は 熱中症《ねっちゅうしょう》に ならないように 水《みず》を 飲《の》みます。",
        "exVi": "Mùa hè uống nước đầy đủ để tránh bị say nắng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l12-exp-kafunshou",
        "jp": "花粉症",
        "reading": "かふんしょう",
        "vi": "dị ứng phấn hoa mùa xuân",
        "ex": "春《はる》に なると 花粉症《かふんしょう》で くしゃみが 出《で》ます。",
        "exVi": "Sang xuân bị dị ứng phấn hoa nên hay hắt hơi.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l12-exp-oritatami",
        "jp": "折りたたみ傘",
        "reading": "おりたたみがさ",
        "vi": "ô / dù gấp gọn",
        "ex": "かばんに いつも 折《お》りたたみ傘《がさ》を 入《い》れておきます。",
        "exVi": "Tôi luôn bỏ sẵn ô gấp gọn trong cặp.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l12-exp-kairo",
        "jp": "カイロ",
        "reading": "カイロ",
        "vi": "miếng dán sưởi ấm mùa đông",
        "ex": "冬《ふゆ》は 外《そと》が 寒《さむ》いので カイロを 貼《は》ります。",
        "exVi": "Mùa đông ngoài trời lạnh nên tôi dán miếng sưởi.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l12-exp-mousho",
        "jp": "猛暑",
        "reading": "もうしょ",
        "vi": "nắng nóng gay gắt",
        "ex": "夏《なつ》の 猛暑《もうしょ》の ときは こまめに 水分《すいぶん》を 取《と》ります。",
        "exVi": "Những ngày nắng nóng gay gắt phải uống nước thường xuyên.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l12v-exp-1",
        "isExpanded": true,
        "jp": "花粉",
        "reading": "かふん",
        "vi": "phấn hoa (gây dị ứng mùa xuân)",
        "ex": "3月《さんがつ》ごろから 花粉《かふん》が 飛《と》ぶので マスクと 目薬《めぐすり》が 必要《ひつよう》です。",
        "exVi": "Khoảng tháng 3 phấn hoa bay nhiều nên phải đeo khẩu trang và nhỏ thuốc mắt.",
        "layer": "core"
      },
      {
        "id": "l12v-exp-2",
        "isExpanded": true,
        "jp": "湿気",
        "reading": "しっけ",
        "vi": "độ ẩm / sự ẩm ướt",
        "ex": "押入《おしい》れの 湿気《しっけ》を 防《ふせ》ぐために 除湿機《じょしつき》や 乾燥剤《かんそうざい》を 使《つか》います。",
        "exVi": "Để chống ẩm mốc trong tủ tường tôi dùng máy hút ẩm hoặc gói hút ẩm.",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l12-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l12v-atsui",
        "jp": "暑い",
        "reading": "あつい",
        "vi": "nóng (thời tiết)",
        "ex": "今日《きょう》は 暑《あつ》いです。",
        "exVi": "Hôm nay nóng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-samui",
        "jp": "寒い",
        "reading": "さむい",
        "vi": "lạnh / rét (thời tiết)",
        "ex": "一月《いちがつ》は 寒《さむ》いです。",
        "exVi": "Tháng 1 thì rét.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-atatakai",
        "jp": "暖かい",
        "reading": "あたたかい",
        "vi": "ấm áp",
        "ex": "春《はる》は 暖《あたた》かいです。",
        "exVi": "Mùa xuân ấm áp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-suzushii",
        "jp": "涼しい",
        "reading": "すずしい",
        "vi": "mát mẻ",
        "ex": "秋《あき》の 夜《よる》は 涼《すず》しいです。",
        "exVi": "Đêm mùa thu mát mẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-冷たい",
        "jp": "冷たい",
        "reading": "つめたい",
        "vi": "Lạnh, mát lạnh (đồ ăn, nước uống, tay chân)",
        "ex": "真冬《まふゆ》の 冷《つめ》たい 北風《きたかぜ》が 吹《ふ》くと 手《て》が かじかみます。",
        "exVi": "Gió bắc giữa đông thổi buốt cóng cả hai bàn tay.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-熱い",
        "jp": "熱い",
        "reading": "あつい",
        "vi": "Nóng bỏng (đồ ăn, nước sôi, vật chạm vào)",
        "ex": "35度《さんじゅうごど》を 超《こ》える 猛暑日《もうしょび》は アスファルトも 熱《あつ》くなります。",
        "exVi": "Ngày nắng nóng gay gắt trên 35 độ mặt đường nhựa cũng nóng bỏng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-明るい",
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "trời sáng / quang đãng",
        "ex": "夏《なつ》は 朝《あさ》 4時《よじ》半《はん》ごろには もう 外《そと》が 明《あか》るくなります。",
        "exVi": "Mùa hè mới tầm 4 rưỡi sáng ngoài trời đã sáng rõ rồi.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-暗い",
        "jp": "暗い",
        "reading": "くらい",
        "vi": "Tối",
        "ex": "冬《ふゆ》は 夕方《ゆうがた》 4時半《よじはん》には もう 外《そと》が 暗《くら》くなります。",
        "exVi": "Mùa đông mới 4 rưỡi chiều trời bên ngoài đã tối sầm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-強い",
        "jp": "強い",
        "reading": "つよい",
        "vi": "mạnh / dữ dội (gió, mưa, nắng)",
        "ex": "台風《たいふう》の 影響《えいきょう》で 今日《きょう》は 午後《ごご》から かなり 風《かぜ》が 強《つよ》いです。",
        "exVi": "Do ảnh hưởng bão chiều nay gió thổi khá mạnh.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-弱い",
        "jp": "弱い",
        "reading": "よわい",
        "vi": "yếu / nhẹ (mưa nhỏ, nắng nhẹ)",
        "ex": "夕立《ゆうだち》が 収《おさ》まって 雨《あめ》が 弱《よわ》く なってきました。",
        "exVi": "Cơn mưa rào chiều ngớt dần và mưa bắt đầu nhỏ lại.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-美しい",
        "jp": "美しい",
        "reading": "うつくしい",
        "vi": "đẹp đẽ / mỹ lệ",
        "ex": "台風《たいふう》一過《いっか》の 朝《あさ》は 空《そら》が 澄《す》んで 本当《ほんとう》に 美《うつく》しいです。",
        "exVi": "Buổi sáng sau khi bão tan bầu trời trong xanh đẹp tuyệt vời.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l12v-きれいな",
        "jp": "きれいな",
        "reading": "きれい",
        "vi": "Đẹp, sạch",
        "ex": "雨上《あめあ》がりの 夕方《ゆうがた》、西《にし》の 空《そら》に きれいな 夕焼《ゆうや》けが 広《ひろ》がりました。",
        "exVi": "Chiều tạnh mưa phía chân trời tây trải dài ánh hoàng hôn tuyệt đẹp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l12v-静かな",
        "jp": "静かな",
        "reading": "しずか",
        "vi": "Trầm, yên lặng",
        "ex": "雪《ゆき》が 降《ふ》る 夜《よる》は 音《おと》を 吸《す》い取《と》るように 辺《あた》りが 静《しず》かになります。",
        "exVi": "Đêm tuyết rơi không gian xung quanh lắng dịu yên tĩnh lạ thường.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l12v-にぎやかな",
        "jp": "にぎやかな",
        "reading": "にぎやか",
        "vi": "nhộn nhịp / đông vui",
        "ex": "梅雨《つゆ》が 明《あ》けると セミの 声《こえ》で 公園《こうえん》が 一気《いっき》に にぎやかになります。",
        "exVi": "Hết mùa mưa là công viên rộn ràng tiếng ve sầu kêu.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l12v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "晴雨《せいう》 兼用《けんよう》の 折り《おり》畳《たた》み 傘《かさ》が 一本《いっぽん》 あると 急《きゅう》な 雨《あめ》にも 便利《べんり》です。",
        "exVi": "Có chiếc ô gấp che cả nắng lẫn mưa thì gặp mưa bất chợt rất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l12v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "大雪《おおゆき》で 電車《でんしゃ》も バスも 止《と》まってしまうと 通勤《つうきん》が 不便《ふべん》です。",
        "exVi": "Tuyết rơi dày làm tàu và xe buýt ngừng chạy hết thì đi làm bất tiện lắm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      }
    ]
  },
  {
    "id": "l12-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l12v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / kỹ",
        "ex": "出《で》かける 前《まえ》に 天気《てんき》 アプリで 降水《こうすい》 確率《かくりつ》を よく 確《たし》かめます。",
        "exVi": "Trước khi ra khỏi nhà tôi thường xem kỹ xác suất mưa trên ứng dụng thời tiết.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "今日《きょう》の 天気《てんき》は「曇《くも》り 時々《ときどき》 雨《あめ》」の 予報《よほう》です。",
        "exVi": "Dự báo thời tiết hôm nay là ‘Nhiều mây, thỉnh thoảng có mưa’.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "夏《なつ》の 朝《あさ》は 毎日《まいにち》 セミの 鳴《な》き声《ごえ》で 目《め》が 覚《さ》めます。",
        "exVi": "Sáng mùa hè ngày nào tôi cũng thức giấc bởi tiếng ve kêu.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "黒《くろ》い 雲《くも》が 出《で》てきたので すぐ 洗濯物《せんたくもの》を 部屋《へや》に 取《と》り込《こ》みました。",
        "exVi": "Thấy mây đen kéo tới tôi vội thu ngay quần áo phơi vào nhà.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "桜《さくら》が 散《ち》って もう 暖《あたた》かい 春《はる》から 夏《なつ》へ 近づ《ちかづ》いてきました。",
        "exVi": "Hoa anh đào rụng hết rồi và thời tiết đang chuyển dần từ xuân ấm sang hè.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "四月《しがつ》ですが 朝晩《あさばん》は まだ 肌寒《はだざむ》い 日《ひ》が あります。",
        "exVi": "Tháng Tư rồi nhưng sáng sớm và tối vẫn có những hôm se lạnh.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "昨日《きのう》より 最高《さいこう》 気温《きおん》が 3度《さんど》 低《ひく》く、少《すこ》し 涼《すず》しく 感《かん》じます。",
        "exVi": "Nhiệt độ cao nhất hôm nay thấp hơn hôm qua 3 độ nên thấy hơi mát mẻ hơn chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "冬《ふゆ》は スキー場《じょう》に 雪《ゆき》が たくさん 積《つ》もってほしいです。",
        "exVi": "Mùa đông mong tuyết rơi dày thật nhiều ở các khu trượt tuyết.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-だんだん",
        "jp": "だんだん",
        "reading": "だんだん",
        "vi": "Dần dần",
        "ex": "3月《さんがつ》の 半《なか》ばに なると だんだん 昼《ひる》の 時間《じかん》が 長《なが》くなります。",
        "exVi": "Tới giữa tháng Ba thì ban ngày dần dần dài ra hơn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l12v-なかなか",
        "jp": "なかなか",
        "reading": "なかなか",
        "vi": "mãi mà không / khá là",
        "ex": "梅雨《つゆ》の 間《あいだ》は 湿気《しっけ》が 高《たか》くて 洗濯物《せんたくもの》が なかなか 乾《かわ》きません。",
        "exVi": "Trong mùa mưa độ ẩm cao nên quần áo phơi mãi không chịu khô.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l12-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l12v-天気予報を見ましたか",
        "jp": "天気予報を見ましたか",
        "reading": "てんきよほうをみましたか",
        "vi": "bạn xem dự báo thời tiết chưa",
        "ex": "今朝《けさ》の 天気予報《てんきよほう》を 見《み》ましたか。",
        "exVi": "Sáng nay bạn đã xem dự báo thời tiết chưa?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l12v-雨が降りそうです",
        "jp": "雨が降りそうです",
        "reading": "あめがふりそうです",
        "vi": "trời có vẻ sắp mưa",
        "ex": "空《そら》が 暗《くら》いから、雨《あめ》が 降《ふ》りそうです。",
        "exVi": "Trời tối sầm lại rồi, có vẻ sắp mưa.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l12v-傘を持って行きます",
        "jp": "傘を持って行きます",
        "reading": "かさをもっていきます",
        "vi": "tôi mang theo ô đi",
        "ex": "夕方《ゆうがた》 降《ふ》りそうなので 傘《かさ》を 持《も》って 行《い》きます。",
        "exVi": "Chiều có vẻ mưa nên tôi mang theo ô.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l12v-暑くて大変です",
        "jp": "暑くて大変です",
        "reading": "あつくてたいへんです",
        "vi": "nóng quá thật vất vả",
        "ex": "今週《こんしゅう》は 毎日《まいにち》 暑《あつ》くて 大変《たいへん》です。",
        "exVi": "Tuần này ngày nào cũng nóng quá trời.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l12v-寒くて眠れません",
        "jp": "寒くて眠れません",
        "reading": "さむくてねむれません",
        "vi": "lạnh quá không ngủ được",
        "ex": "暖房《だんぼう》が なくて 寒《さむ》くて 眠《ねむ》れません。",
        "exVi": "Không có máy sưởi nên lạnh quá không ngủ được.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l12v-台風が来ますか",
        "jp": "台風が来ますか",
        "reading": "たいふうがきますか",
        "vi": "bão có đến không ạ",
        "ex": "明日《あした》は 東京《とうきょう》に 台風《たいふう》が 来《き》ますか。",
        "exVi": "Ngày mai bão có vào Tokyo không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l12v-桜はいつ咲きますか",
        "jp": "桜はいつ咲きますか",
        "reading": "さくらはいつさきますか",
        "vi": "hoa anh đào khi nào nở ạ",
        "ex": "今年《ことし》の 桜《さくら》は いつ 咲《さ》きますか。",
        "exVi": "Năm nay hoa anh đào khi nào nở ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l12v-明日は晴れるでしょう",
        "jp": "明日は晴れるでしょう",
        "reading": "あしたははれるでしょう",
        "vi": "ngày mai có lẽ trời sẽ nắng",
        "ex": "「明日《あした》は 気持《きも》ちよく 晴《は》れるでしょう。」",
        "exVi": "Dự báo: Ngày mai trời có lẽ sẽ nắng đẹp.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l12v-雨にご注意ください",
        "jp": "雨にご注意ください",
        "reading": "あめにごちゅういください",
        "vi": "xin lưu ý trời mưa",
        "ex": "「午後《ごご》から 強《つよ》い 雨《あめ》に ご注意《ちゅうい》ください。」",
        "exVi": "Từ chiều xin chú ý đề phòng mưa lớn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l12v-暑さに気をつけてください",
        "jp": "暑さに気をつけてください",
        "reading": "あつさにきをつけてください",
        "vi": "hãy cẩn thận nắng nóng",
        "ex": "「今日《きょう》も 暑《あつ》さに 気《き》をつけてください。」",
        "exVi": "Hôm nay cũng hãy cẩn thận giữ sức khỏe trời nắng nóng.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l12-exp-phr-1",
        "jp": "天気予報によると午後は雨だそうです",
        "reading": "てんきよほうによるとごごはあめだそうです",
        "vi": "Theo dự báo thời tiết thì nghe nói chiều nay mưa.",
        "ex": "傘《かさ》を 持《も》つべきか 迷《まよ》う 朝《あさ》、「天気予報《てんきよほう》によると 午後《ごご》から 雨《あめ》だそうです」と 聞《き》きました。",
        "exVi": "Sáng phân vân có nên mang ô không thì nghe bảo ‘Theo dự báo thời tiết chiều nay có mưa đấy’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l12-exp-phr-2",
        "jp": "折りたたみ傘を持っていけばよかった",
        "reading": "おりたたみがさをもっていけばよかった",
        "vi": "Giá mà mang theo ô gấp thì tốt rồi.",
        "ex": "急《きゅう》に 雨《あめ》が 降《ふ》ってきた。傘《かさ》を 持《も》っていけばよかった。",
        "exVi": "Trời bất chợt đổ mưa. Biết thế mang theo ô rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l12-exp-phr-3",
        "jp": "熱中症に気をつけてください",
        "reading": "ねっちゅうしょうにきをつけてください",
        "vi": "Hãy cẩn thận bị sốc nhiệt nhé.",
        "ex": "今日《きょう》は 三十五度《さんじゅうごど》あるので 熱中症《ねっちゅうしょう》に 気《き》をつけてください。",
        "exVi": "Hôm nay 35 độ nên cẩn thận kẻo say nắng nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l12v-exp-3",
        "isExpanded": true,
        "jp": "雨が降りそうですね",
        "reading": "あめがふりそうですね",
        "vi": "Trông trời có vẻ sắp mưa rồi nhỉ",
        "ex": "雲《くも》が 厚《あつ》くなってきたので「午後《ごご》から 雨《あめ》が 降《ふ》りそうですね」と 話《はな》します。",
        "exVi": "Thấy mây kéo dày đặc lên tôi nói với bạn ‘Chiều nay trông trời sắp mưa rồi nhỉ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l12v-exp-4",
        "isExpanded": true,
        "jp": "熱中症に気をつけてくださいね",
        "reading": "ねっちゅうしょうにきをつけてくださいね",
        "vi": "Nhớ cẩn thận kẻo say nắng nhé",
        "ex": "とても 暑《あつ》い 日《ひ》に 外《そと》へ 出《で》る 友達《ともだち》へ「熱中症《ねっちゅうしょう》に 気《き》をつけてね」と 声《こえ》を かけます。",
        "exVi": "Ngày nắng gắt tôi dặn bạn trước khi ra ngoài ‘Nhớ cẩn thận kẻo say nắng nhé’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l12-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l12v-kiri",
        "jp": "霧",
        "reading": "きり",
        "vi": "sương mù",
        "ex": "朝《あさ》は 霧《きり》が 出《で》ます。",
        "exVi": "Buổi sáng có sương mù.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-niji",
        "jp": "虹",
        "reading": "にじ",
        "vi": "cầu vồng",
        "ex": "雨《あめ》の 後《あと》で 虹《にじ》が 出《で》ました。",
        "exVi": "Sau cơn mưa, cầu vồng đã xuất hiện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-hanami",
        "jp": "花見",
        "reading": "はなみ",
        "vi": "việc ngắm hoa anh đào",
        "ex": "公園《こうえん》で 花見《はなみ》を します。",
        "exVi": "Tôi ngắm hoa ở công viên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-oshougatsu",
        "jp": "お正月",
        "reading": "おしょうがつ",
        "vi": "Tết dương lịch / đầu năm mới (tháng 1)",
        "ex": "お正月《しょうがつ》は 一月《いちがつ》です。",
        "exVi": "Tết đầu năm là vào tháng 1.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-mushiatsui",
        "jp": "蒸し暑い",
        "reading": "むしあつい",
        "vi": "nóng ẩm / oi bức",
        "ex": "梅雨《つゆ》は 蒸《む》し暑《あつ》いです。",
        "exVi": "Mùa mưa thì oi bức.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l12v-ondo",
        "jp": "温度",
        "reading": "おんど",
        "vi": "nhiệt độ",
        "ex": "温度《おんど》は 八度《はちど》です。",
        "exVi": "Nhiệt độ là 8 độ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-do",
        "jp": "度",
        "reading": "ど",
        "vi": "độ (nhiệt độ, sốt...)",
        "ex": "今日《きょう》の 最高《さいこう》気温《きおん》は 二十八度《にじゅうはちど》まで 上《あ》がります。",
        "exVi": "Nhiệt độ cao nhất hôm nay lên tới 28 độ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-hyoutenka",
        "jp": "氷点下",
        "reading": "ひょうてんか",
        "vi": "dưới 0 độ (âm độ)",
        "ex": "京都《きょうと》は 氷点下《ひょうてんか》 一度《いちど》です。",
        "exVi": "Kyoto là âm 1 độ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-kansou",
        "jp": "乾燥",
        "reading": "かんそう",
        "vi": "sự khô hanh / khô",
        "ex": "冬《ふゆ》は 乾燥《かんそう》します。",
        "exVi": "Mùa đông trời khô hanh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-kaisei",
        "jp": "快晴",
        "reading": "かいせい",
        "vi": "trời quang đãng không một gợn mây",
        "ex": "明日《あした》は 快晴《かいせい》でしょう。",
        "exVi": "Ngày mai chắc trời quang đãng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-sweater",
        "jp": "セーター",
        "reading": "セーター",
        "vi": "áo len",
        "ex": "セーターは 暖《あたた》かいです。",
        "exVi": "Áo len thì ấm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-yukata",
        "jp": "浴衣",
        "reading": "ゆかた",
        "vi": "yukata (kimono mỏng mùa hè)",
        "ex": "夏祭《なつまつ》りで 浴衣《ゆかた》を 着《き》ます。",
        "exVi": "Tôi mặc yukata ở lễ hội mùa hè.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-mizugi",
        "jp": "水着",
        "reading": "みずぎ",
        "vi": "đồ bơi",
        "ex": "水着《みずぎ》を 持《も》って 海《うみ》へ 行《い》きます。",
        "exVi": "Tôi mang đồ bơi đi biển.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-sunglasses",
        "jp": "サングラス",
        "reading": "サングラス",
        "vi": "kính râm",
        "ex": "サングラスを かけます。",
        "exVi": "Tôi đeo kính râm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-nagagutsu",
        "jp": "長靴",
        "reading": "ながぐつ",
        "vi": "ủng đi mưa / đi tuyết",
        "ex": "雪《ゆき》の 日《ひ》は 長靴《ながぐつ》を はきます。",
        "exVi": "Ngày tuyết tôi đi ủng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-sentakumono",
        "jp": "洗濯物",
        "reading": "せんたくもの",
        "vi": "đồ giặt / quần áo giặt",
        "ex": "洗濯物《せんたくもの》が 乾《かわ》きました。",
        "exVi": "Đồ giặt đã khô.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-yohou",
        "jp": "予報",
        "reading": "よほう",
        "vi": "dự báo (thời tiết)",
        "ex": "天気《てんき》予報《よほう》を 見《み》ます。",
        "exVi": "Tôi xem dự báo thời tiết.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-omatsuri",
        "jp": "お祭り",
        "reading": "おまつり",
        "vi": "lễ hội",
        "ex": "お祭《まつ》りは 楽《たの》しいです。",
        "exVi": "Lễ hội rất vui.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-kousuiritsu",
        "jp": "降水確率",
        "reading": "こうすいかくりつ",
        "vi": "xác suất có mưa (trong dự báo)",
        "ex": "降水確率《こうすいかくりつ》は 八十《はちじゅう》パーセントです。",
        "exVi": "Xác suất mưa là 80%.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-saikoukion",
        "jp": "最高気温",
        "reading": "さいこうきおん",
        "vi": "nhiệt độ cao nhất trong ngày",
        "ex": "最高気温《さいこうきおん》は 十二度《じゅうにど》です。",
        "exVi": "Nhiệt độ cao nhất là 12 độ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l12v-saiteikion",
        "jp": "最低気温",
        "reading": "さいていきおん",
        "vi": "nhiệt độ thấp nhất trong ngày",
        "ex": "最低気温《さいていきおん》は 氷点下《ひょうてんか》 一度《いちど》です。",
        "exVi": "Nhiệt độ thấp nhất là âm 1 độ.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l12vb-hareru",
    "jp": "晴れる",
    "reading": "はれる",
    "group": "II",
    "vi": "trời nắng / quang đãng",
    "masu": "晴れます",
    "te": "晴れて",
    "particle": "空・天気が 晴れる",
    "structure": "明日 は 晴れます",
    "usage": "Tự động từ nhóm II: mây tan, trời trong xanh có nắng.",
    "ex": "梅雨《つゆ》が 明《あ》けて 毎日《まいにち》 よく 晴《は》れています。",
    "exVi": "Hết mùa mưa rồi nên ngày nào trời cũng nắng đẹp.",
    "useCases": [
      {
        "label": "Dự báo thời tiết nắng",
        "phrase": "明日は晴れるでしょう",
        "meaning": "Dự đoán thời tiết ngày mai.",
        "ex": "天気予報《てんきよほう》によると 週末《しゅうまつ》は 晴《は》れるそうです。",
        "exVi": "Theo dự báo thời tiết thì cuối tuần trời sẽ nắng."
      },
      {
        "label": "Sau cơn mưa trời lại nắng",
        "phrase": "雨が止んで晴れる",
        "meaning": "Thời tiết thay đổi quang đãng hơn.",
        "ex": "午前中《ごぜんちゅう》は 曇《くも》りでしたが、午後《ごご》から 晴《は》れました。",
        "exVi": "Buổi sáng trời nhiều mây nhưng từ chiều đã hửng nắng."
      },
      {
        "label": "Tâm trạng nhẹ nhõm",
        "phrase": "気持ちが晴れる",
        "meaning": "Cảm thấy thoải mái, hết lo âu.",
        "ex": "試験《しけん》が 終《お》わって 気持《きも》ちが すっきり 晴《は》れました。",
        "exVi": "Thi xong rồi nên tâm trạng nhẹ nhõm hẳn."
      }
    ]
  },
  {
    "id": "l12vb-kumoru",
    "jp": "曇る",
    "reading": "くもる",
    "group": "I",
    "vi": "trời nhiều mây / âm u",
    "masu": "曇ります",
    "te": "曇って",
    "particle": "空が 曇る",
    "structure": "今日は 曇っています",
    "usage": "Trời phủ nhiều mây, không có nắng (hoặc kính bị mờ hơi nước).",
    "ex": "朝から《あさから》 空《そら》が 曇《くも》っていて 今《いま》にも 雨《あめ》が 降《ふ》りそうです。",
    "exVi": "Từ sáng trời âm u mây mù, trông như sắp mưa tới nơi.",
    "useCases": [
      {
        "label": "Mô tả thời tiết nhiều mây",
        "phrase": "午後から曇る",
        "meaning": "Dự báo trời chuyển nhiều mây.",
        "ex": "夕方《ゆうがた》から 少《すこ》し 曇《くも》るかもしれません。",
        "exVi": "Từ chiều tối có lẽ trời sẽ hơi âm u."
      },
      {
        "label": "Núi bị mây che khuất",
        "phrase": "曇って見えない",
        "meaning": "Trời mây làm khó ngắm cảnh.",
        "ex": "今日《きょう》は 曇《くも》っていて 富士山《ふじさん》が 見《み》えません。",
        "exVi": "Hôm nay trời nhiều mây nên không thấy núi Phú Sĩ."
      },
      {
        "label": "Mắt kính bị mờ hơi",
        "phrase": "眼鏡が曇る",
        "meaning": "Hơi ấm làm mờ tròng kính khi đeo khẩu trang.",
        "ex": "マスクを して 暖《あたた》かい 店《みせ》に 入《はい》ると 眼鏡《めがね》が 曇《くも》ります。",
        "exVi": "Đeo khẩu trang bước vào quán ấm là kính bị mờ hơi."
      }
    ]
  },
  {
    "id": "l12vb-furu",
    "jp": "降る",
    "reading": "ふる",
    "group": "I",
    "vi": "rơi (mưa, tuyết)",
    "masu": "降ります",
    "te": "降って",
    "particle": "雨 / 雪 が 降る",
    "structure": "雨が 降っています",
    "usage": "Dùng cố định với 雨 (mưa) hoặc 雪 (tuyết), đi với trợ từ が.",
    "ex": "梅雨《つゆ》の 季節《きせつ》は 毎日《まいにち》の ように 雨《あめ》が 降《ふ》ります。",
    "exVi": "Mùa mưa hầu như ngày nào trời cũng mưa.",
    "useCases": [
      {
        "label": "Đang mưa / đang có tuyết",
        "phrase": "雪が降っている",
        "meaning": "Miêu tả thời tiết ngay lúc nói.",
        "ex": "外《そと》を 見《み》てください、雪《ゆき》が 降《ふ》っていますよ。",
        "exVi": "Nhìn ra ngoài đi, tuyết đang rơi kìa."
      },
      {
        "label": "Trông có vẻ sắp mưa",
        "phrase": "雨が降りそうです",
        "meaning": "Phỏng đoán dựa vào bầu trời mây đen.",
        "ex": "黒《くろ》い 雲《くも》が 出《で》たので 雨《あめ》が 降《ふ》りそうです。",
        "exVi": "Mây đen kéo đến nên trời có vẻ sắp mưa."
      },
      {
        "label": "Mưa ngớt / ngừng rơi",
        "phrase": "雨が降り止む",
        "meaning": "Trường hợp mưa lớn hoặc mưa rào.",
        "ex": "強《つよ》い 雨《あめ》が 降《ふ》ったら 傘《かさ》を 差《さ》しても 濡《ぬ》れます。",
        "exVi": "Mưa to thì dù che ô cũng vẫn bị ướt."
      }
    ]
  },
  {
    "id": "l12vb-fuku",
    "jp": "吹く",
    "reading": "ふく",
    "group": "I",
    "vi": "thổi (gió)",
    "masu": "吹きます",
    "te": "吹いて",
    "particle": "風 が 吹く",
    "structure": "涼しい 風が 吹いています",
    "usage": "Gió thổi mạnh hay nhẹ (đi với trợ từ が). Nhóm I: ふいて.",
    "ex": "秋《あき》に なって 涼《すず》しい 風《かぜ》が 吹《ふ》くように なりました。",
    "exVi": "Sang thu rồi nên có gió mát thổi.",
    "useCases": [
      {
        "label": "Gió mùa thổi mát",
        "phrase": "いい風が吹く",
        "meaning": "Miêu tả không khí dễ chịu ngoài trời.",
        "ex": "海《うみ》の 近く《ちかく》は いつも 気持《きも》ちのいい 風《かぜ》が 吹《ふ》いています。",
        "exVi": "Gần biển lúc nào cũng có gió mát dễ chịu."
      },
      {
        "label": "Gió bão thổi mạnh",
        "phrase": "強い風が吹く",
        "meaning": "Cảnh báo gió giật khi có bão tới.",
        "ex": "台風《たいふう》で 強《つよ》い 風《かぜ》が 吹《ふ》いていますから 外《そと》へ 出《で》ないで。",
        "exVi": "Bão đang thổi gió rất mạnh nên đừng ra ngoài."
      },
      {
        "label": "Gió lạnh mùa đông",
        "phrase": "冷たい風が吹く",
        "meaning": "Nhắc mặc ấm khi gió mùa về.",
        "ex": "冬《ふゆ》の 冷《つめ》たい 風《かぜ》が 吹《ふ》くので マフラーを 巻《ま》きます。",
        "exVi": "Gió đông thổi lạnh buốt nên tôi quàng khăn."
      }
    ]
  },
  {
    "id": "l12vb-saku",
    "jp": "咲く",
    "reading": "さく",
    "group": "I",
    "vi": "nở (hoa)",
    "masu": "咲きます",
    "te": "咲いて",
    "particle": "花 / 桜 が 咲く",
    "structure": "桜が 咲きました",
    "usage": "Hoa nở rộ (đi với が). Nhóm I đuôi く → いて: さいて.",
    "ex": "毎年《まいとし》 三月《さんがつ》の 終《お》わりに 桜《さくら》が 咲《さ》きます。",
    "exVi": "Mỗi năm vào cuối tháng 3 hoa anh đào nở.",
    "useCases": [
      {
        "label": "Hỏi mùa hoa anh đào nở",
        "phrase": "桜はいつ咲きますか",
        "meaning": "Hỏi lịch hoa nở để đi ngắm hoa (花見).",
        "ex": "今年《ことし》は 暖《あたた》かいので 桜《さくら》が 早《はや》く 咲《さ》きそうです。",
        "exVi": "Năm nay ấm nên hoa anh đào có vẻ sẽ nở sớm."
      },
      {
        "label": "Hoa đang nở rộ",
        "phrase": "きれいに咲いている",
        "meaning": "Miêu tả hoa tươi thắm trong công viên.",
        "ex": "公園《こうえん》に 白《しろ》や ピンクの 花《はな》が たくさん 咲《さ》いています。",
        "exVi": "Trong công viên có nhiều hoa trắng và hồng đang nở."
      },
      {
        "label": "Chờ hoa nở",
        "phrase": "花が咲くのを待つ",
        "meaning": "Mong đợi mùa xuân về.",
        "ex": "庭《にわ》の 木《き》に きれい な 花《はな》が 咲《さ》くのを 楽《たの》しみにしています。",
        "exVi": "Tôi đang mong chờ hoa nở đẹp trên cây trong sân."
      }
    ]
  },
  {
    "id": "l12vb-散る",
    "jp": "散る",
    "reading": "ちる",
    "group": "I",
    "vi": "rụng (cánh hoa, lá)",
    "masu": "散ります",
    "te": "散って",
    "particle": "花 / 葉 が 散る",
    "structure": "桜が 散っています",
    "usage": "Cánh hoa anh đào hay lá cây rơi rụng theo gió. Nhóm I: ちって.",
    "ex": "強《つよ》い 風《かぜ》と 雨《あめ》で 桜《さくら》の 花《はな》が 散《ち》ってしまいました。",
    "exVi": "Vì mưa gió mạnh nên hoa anh đào rụng mất rồi.",
    "useCases": [
      {
        "label": "Cánh hoa rơi trong gió",
        "phrase": "桜が散る",
        "meaning": "Cảnh đẹp cuối mùa xuân ở Nhật.",
        "ex": "花《はな》びらが 風《かぜ》に 乗《の》って 散《ち》る 様子《ようす》も 美《うつく》しいです。",
        "exVi": "Cảnh cánh hoa bay theo gió rụng xuống cũng thật đẹp."
      },
      {
        "label": "Đi ngắm trước khi hoa tàn",
        "phrase": "散る前に花見に行く",
        "meaning": "Tranh thủ thời điểm hoa còn đẹp.",
        "ex": "桜《さくら》が 散《ち》らないうちに みんなと 公園《こうえん》へ 行《い》きましょう。",
        "exVi": "Tranh thủ trước khi hoa tàn chúng ta ra công viên đi."
      },
      {
        "label": "Lá mùa thu rụng",
        "phrase": "紅葉が散る",
        "meaning": "Cuối thu lá phong chuyển đỏ rồi rụng xuống đất.",
        "ex": "十一月《じゅういちがつ》の 終《お》わりに なると 木《き》の 葉《は》が 全部《ぜんぶ》 散《ち》ります。",
        "exVi": "Cuối tháng 11 lá cây rụng hết."
      }
    ]
  },
  {
    "id": "l12vb-oyogu",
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
    "id": "l12vb-suberu",
    "jp": "滑る",
    "reading": "すべる",
    "group": "I",
    "vi": "trượt (tuyết, ngã trượt)",
    "masu": "滑ります",
    "te": "滑って",
    "particle": "[Nơi / tuyết] で 滑る",
    "structure": "スキーで 滑ります",
    "usage": "Trượt tuyết vui chơi hoặc bị trượt chân trên đường đóng băng/ướt.",
    "ex": "冬《ふゆ》に 北海道《ほっかいどう》へ 行《い》って 友達《ともだち》と スキーを 滑《すべ》りました。",
    "exVi": "Mùa đông tôi đi Hokkaido trượt tuyết cùng bạn.",
    "useCases": [
      {
        "label": "Trượt tuyết mùa đông",
        "phrase": "雪の上を滑る",
        "meaning": "Môn thể thao phổ biến mùa đông ở Nhật.",
        "ex": "山《やま》の 上《うえ》から スキーで 気持《きも》ちよく 滑《すべ》ります。",
        "exVi": "Trượt tuyết từ trên núi xuống thật sảng khoái."
      },
      {
        "label": "Cẩn thận trơn trượt",
        "phrase": "道が滑る",
        "meaning": "Đường ướt mưa hay đóng băng dễ trượt ngã.",
        "ex": "雪《ゆき》の 日《ひ》は 道《みち》が 滑《すべ》りやすいですから 気《き》をつけてください。",
        "exVi": "Ngày có tuyết đường rất dễ trơn trượt nên hãy cẩn thận."
      },
      {
        "label": "Trượt tay làm rơi",
        "phrase": "手が滑る",
        "meaning": "Lỡ tay đánh rơi cốc, đĩa.",
        "ex": "石鹸《せっけん》で 手《て》が 滑《すべ》って お皿《さら》を 落《お》としてしまいました。",
        "exVi": "Tay dính xà phòng bị trơn nên tôi lỡ làm rơi đĩa."
      }
    ]
  },
  {
    "id": "l12vb-着る",
    "jp": "着る",
    "reading": "きる",
    "group": "II",
    "vi": "mặc (áo, váy, áo khoác)",
    "masu": "着ます",
    "te": "着て",
    "particle": "[Áo / đồ] を 着る",
    "structure": "[Áo] を 着ます",
    "usage": "Nhóm II đặc biệt (đuôi きる): きます / きて. Dùng cho phần thân trên hoặc bộ đồ.",
    "ex": "寒《さむ》いので 厚《あつ》い コートを 着《き》ます。",
    "exVi": "Vì trời lạnh nên tôi mặc áo khoác dày.",
    "useCases": [
      {
        "label": "Mặc áo khoác / đồng phục",
        "phrase": "制服を着る",
        "meaning": "Mặc trang phục đi làm hoặc đi học.",
        "ex": "アルバイトの 前《まえ》に 更衣室《こういしつ》で 制服《せいふく》を 着《き》ます。",
        "exVi": "Trước ca làm tôi mặc đồng phục ở phòng thay đồ."
      },
      {
        "label": "Mặc thử ở phòng thử đồ",
        "phrase": "試着室で着てみる",
        "meaning": "Mặc thử xem có vừa vặn không.",
        "ex": "この ワンピースを 試着室《しちゃくしつ》で 着《き》てみてもいいですか。",
        "exVi": "Tôi mặc thử chiếc váy liền này ở phòng thử đồ được không?"
      },
      {
        "label": "Mặc ấm vào mùa đông",
        "phrase": "セーターを着る",
        "meaning": "Chọn trang phục theo thời tiết.",
        "ex": "冬《ふゆ》は シャツの 上《うえ》に セーターを 着《き》て 出《で》かけます。",
        "exVi": "Mùa đông tôi mặc thêm áo len bên ngoài áo sơ mi rồi ra ngoài."
      }
    ]
  },
  {
    "id": "l12vb-脱ぐ",
    "jp": "脱ぐ",
    "reading": "ぬぐ",
    "group": "I",
    "vi": "cởi (áo, giày, mũ)",
    "masu": "脱ぎます",
    "te": "脱いで",
    "particle": "[Quần áo / giày] を 脱ぐ",
    "structure": "[Đồ] を 脱ぎます",
    "usage": "Ngược nghĩa với 着る / 履く / かぶる. Nhóm I đuôi ぐ → いで: ぬいで.",
    "ex": "日本《にほん》の 家《いえ》では 玄関《げんかん》で 靴《くつ》を 脱《ぬ》ぎます。",
    "exVi": "Ở nhà Nhật Bản phải cởi giày tại tiền sảnh.",
    "useCases": [
      {
        "label": "Cởi giày khi vào nhà",
        "phrase": "玄関で靴を脱ぐ",
        "meaning": "Quy tắc văn hóa ở nhà riêng, lữ quán, phòng thử đồ.",
        "ex": "試着室《しちゃくしつ》に 入《はい》る ときは 靴《くつ》を 脱《ぬ》いでください。",
        "exVi": "Khi bước vào phòng thử đồ vui lòng cởi giày."
      },
      {
        "label": "Cởi áo khoác khi vào phòng ấm",
        "phrase": "コートを脱ぐ",
        "meaning": "Tháo bớt áo dày trong phòng có máy sưởi.",
        "ex": "部屋《へや》が 暖《あたた》かいので コートを 脱《ぬ》ぎました。",
        "exVi": "Trong phòng ấm rồi nên tôi cởi áo khoác ra."
      },
      {
        "label": "Tuân thủ biển cấm giày ngoài",
        "phrase": "土足禁止なので脱ぐ",
        "meaning": "Cởi giày thay dép trong nhà ở trường/bệnh viện.",
        "ex": "ここは 土足《どそく》禁止《きんし》ですから スリッパに 履《は》き替《か》えるために 脱《ぬ》ぎます。",
        "exVi": "Chỗ này cấm đi giày ngoài nên cởi ra để đổi sang dép trong nhà."
      }
    ]
  },
  {
    "id": "l12vb-持って行く",
    "jp": "持って行く",
    "reading": "もっていく",
    "group": "I",
    "vi": "mang đi / đem theo",
    "masu": "持って行きます",
    "te": "持って行って",
    "particle": "[Vật] を [Nơi] へ 持って行く",
    "structure": "[Vật] を 持って行きます",
    "usage": "Cầm vật từ chỗ mình hướng ra nơi khác (chia theo động từ 行く: もっていって).",
    "ex": "市役所《しやくしょ》へ 在留《ざいりゅう》カードと 印鑑《いんかん》を 持《も》って 行《い》きます。",
    "exVi": "Tôi mang theo thẻ cư trú và con dấu tới tòa thị chính.",
    "useCases": [
      {
        "label": "Mang giấy tờ đi làm thủ tục",
        "phrase": "パスポートを持って行く",
        "meaning": "Kiểm tra đủ hồ sơ trước khi ra khỏi nhà.",
        "ex": "銀行《ぎんこう》へ 行《い》く ときは 本人確認《ほんにんかくにん》 書類《しょるい》を 持《も》って 行《い》きます。",
        "exVi": "Khi ra ngân hàng phải mang theo giấy tờ tùy thân."
      },
      {
        "label": "Mang ô theo dự phòng",
        "phrase": "傘を持って行く",
        "meaning": "Đề phòng trời mưa bất chợt.",
        "ex": "午後《ごご》 雨《あめ》が 降《ふ》りそうなので 傘《かさ》を 持《も》って 行《い》きます。",
        "exVi": "Chiều có vẻ mưa nên tôi mang ô theo."
      },
      {
        "label": "Mang đồ ăn đi dã ngoại/trường",
        "phrase": "弁当を持って行く",
        "meaning": "Đem cơm hộp hoặc quà tặng theo bên mình.",
        "ex": "友達《ともだち》の 家《いえ》へ ケーキを お土産《みやげ》に 持《も》って 行《い》きました。",
        "exVi": "Tôi mang bánh ngọt làm quà sang nhà bạn."
      }
    ]
  },
  {
    "id": "l12vb-調べる",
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
    "id": "l12vb-見る",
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
    "id": "l12vb-撮る",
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
    "id": "l12vb-休む",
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
    "id": "l12vb-働く",
    "jp": "働く",
    "reading": "はたらく",
    "group": "I",
    "vi": "làm việc",
    "masu": "働きます",
    "te": "働いて",
    "particle": "[Nơi] で 働く",
    "structure": "[Nơi] で 働きます",
    "usage": "Làm việc tại cửa hàng, công ty hay văn phòng (nơi làm đi với で).",
    "ex": "コンビニで 週《しゅう》に 三日《みっか》 働《はたら》いています。",
    "exVi": "Tôi làm thêm ở konbini 3 ngày một tuần.",
    "useCases": [
      {
        "label": "Làm thêm đúng giờ quy định",
        "phrase": "アルバイトで働く",
        "meaning": "Nói số ngày hoặc khung giờ đi làm thêm.",
        "ex": "夕方《ゆうがた》 五時《ごじ》から 九時《くじ》まで ホールで 働《はたら》きます。",
        "exVi": "Tôi làm phục vụ bàn từ 5 giờ đến 9 giờ tối."
      },
      {
        "label": "Làm việc trong môi trường tốt",
        "phrase": "楽しい職場で働く",
        "meaning": "Mô tả đồng nghiệp và không khí nơi làm.",
        "ex": "優《やさ》しい 店長《てんちょう》の 下《もと》で 働《はたら》けて うれしいです。",
        "exVi": "Tôi rất vui vì được làm việc dưới sự quản lý của cửa hàng trưởng hiền lành."
      },
      {
        "label": "Dự định làm việc lâu dài",
        "phrase": "日本で働く",
        "meaning": "Nêu mục tiêu nghề nghiệp sau tốt nghiệp.",
        "ex": "大学《だいがく》を 卒業《そつぎょう》したら 日本《にほん》の 会社《かいしゃ》で 働《はたら》きたいです。",
        "exVi": "Tốt nghiệp đại học xong tôi muốn làm việc ở công ty Nhật."
      }
    ]
  },
  {
    "id": "l12vb-旅行する",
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
    "id": "l12vb-散歩する",
    "jp": "散歩する",
    "reading": "さんぽする",
    "group": "III",
    "vi": "đi dạo",
    "masu": "散歩します",
    "te": "散歩して",
    "particle": "[Công viên / đường] を 散歩する",
    "structure": "[Nơi] を 散歩します",
    "usage": "Đi bộ thư giãn ngắm cảnh (nơi đi dạo dùng trợ từ を).",
    "ex": "天気が いい 朝《あさ》は 公園《こうえん》の 中《なか》を 散歩《さんぽ》します。",
    "exVi": "Buổi sáng đẹp trời tôi đi dạo trong công viên.",
    "useCases": [
      {
        "label": "Đi dạo hít thở không khí",
        "phrase": "近所を散歩する",
        "meaning": "Thói quen tốt cho sức khỏe tinh thần.",
        "ex": "晩《ばん》ご飯《はん》の 後《あと》で 川《かわ》の そばを 散歩《さんぽ》しました。",
        "exVi": "Sau bữa tối tôi đã đi dạo bên bờ sông."
      },
      {
        "label": "Đi dạo ngắm hoa / lá đỏ",
        "phrase": "桜を見ながら散歩する",
        "meaning": "Kết hợp ngắm cảnh theo mùa.",
        "ex": "京都《きょうと》の 静《しず》かな 道《みち》を ゆっくり 散歩《さんぽ》したいです。",
        "exVi": "Tôi muốn tản bộ thư thả trên con đường yên tĩnh ở Kyoto."
      },
      {
        "label": "Dắt thú cưng đi dạo",
        "phrase": "犬と散歩する",
        "meaning": "Đi dạo ngoài trời hằng ngày.",
        "ex": "毎朝《まいあさ》 六時《ろくじ》に 犬《いぬ》を 連《つ》れて 散歩《さんぽ》に 行《い》きます。",
        "exVi": "Mỗi sáng 6 giờ tôi dắt chó đi dạo."
      }
    ]
  },
  {
    "id": "l12vb-注意する",
    "jp": "注意する",
    "reading": "ちゅういする",
    "group": "III",
    "vi": "chú ý / nhắc nhở",
    "masu": "注意します",
    "te": "注意して",
    "particle": "[Điều gì] に 注意する",
    "structure": "[Điều gì] に 注意します",
    "usage": "Để ý phòng tránh rủi ro (dùng に) hoặc nhắc nhở người vi phạm.",
    "ex": "台風《たいふう》の 日《ひ》は 強《つよ》い 風《かぜ》に 注意《ちゅうい》してください。",
    "exVi": "Ngày có bão xin hãy chú ý gió mạnh.",
    "useCases": [
      {
        "label": "Cảnh báo an toàn",
        "phrase": "車に注意する",
        "meaning": "Để ý xe cộ hoặc biển cảnh báo.",
        "ex": "交差点《こうさてん》を 渡《わた》る ときは 左右《さゆう》に 注意《ちゅうい》します。",
        "exVi": "Khi qua ngã tư cần chú ý hai bên trái phải."
      },
      {
        "label": "Nhắc nhở nội quy",
        "phrase": "規則違反を注意する",
        "meaning": "Nhắc ai đó khi làm sai quy định.",
        "ex": "図書室《としょしつ》で 騒《さわ》いでいた 学生《がくせい》を 先生《せんせい》が 注意《ちゅうい》しました。",
        "exVi": "Thầy giáo nhắc nhở học sinh làm ồn trong thư viện."
      },
      {
        "label": "Lưu ý khi làm việc",
        "phrase": "ミスに注意する",
        "meaning": "Cẩn thận không để xảy ra sai sót.",
        "ex": "お釣《つ》りの 計算《けいさん》を 間違《まちが》えないように 注意《ちゅうい》します。",
        "exVi": "Chú ý không tính nhầm tiền thừa cho khách."
      }
    ]
  },
  {
    "id": "l12vb-気をつける",
    "jp": "気をつける",
    "reading": "きをつける",
    "group": "II",
    "vi": "cẩn thận / chú ý / giữ gìn",
    "masu": "気をつけます",
    "te": "気をつけて",
    "particle": "[Điều gì] に 気をつける",
    "structure": "[Điều gì] に 気をつけます",
    "usage": "Cảnh giác, giữ gìn sức khỏe hoặc cẩn thận khi đi đường (dùng với に).",
    "ex": "夜《よる》 遅《おそ》く 帰《かえ》るときは 自転車《じてんしゃ》や 車《くるま》に 気《き》をつけてください。",
    "exVi": "Tối về muộn hãy cẩn thận xe đạp và ô tô nhé.",
    "useCases": [
      {
        "label": "Giữ gìn sức khỏe",
        "phrase": "体に気をつける",
        "meaning": "Nhắc nhau giữ ấm hay phòng cảm cúm.",
        "ex": "寒《さむ》く なってきたので 風邪《かぜ》に 気《き》をつけてください。",
        "exVi": "Trời trở lạnh rồi nên hãy cẩn thận kẻo cảm nhé."
      },
      {
        "label": "Cẩn thận tránh sai sót",
        "phrase": "言葉遣いに気をつける",
        "meaning": "Chú ý lời ăn tiếng nói ở chỗ làm.",
        "ex": "アルバイト中《ちゅう》は お客様《きゃくさま》への 敬語《けいご》に 気《き》をつけます。",
        "exVi": "Lúc làm thêm chú ý dùng kính ngữ với khách."
      },
      {
        "label": "Hứa rút kinh nghiệm",
        "phrase": "これから気をつけます",
        "meaning": "Đáp lại khi được nhắc nhở nội quy.",
        "ex": "すみません、これからは 音《おと》を 出《だ》さないように 気《き》をつけます。",
        "exVi": "Xin lỗi, từ nay tôi sẽ chú ý không gây tiếng ồn."
      }
    ]
  },
  {
    "id": "l12-exp-vb-kawaku",
    "jp": "乾く",
    "reading": "かわく",
    "group": "I",
    "particle": "[Quần áo / họng] が 乾く",
    "structure": "[Đồ giặt] が 乾きます",
    "masu": "乾きます",
    "te": "乾いて",
    "usage": "Quần áo khô sau khi phơi hoặc trời khô ráo/khát họng.",
    "vi": "khô ráo",
    "ex": "今日《きょう》は よく 晴《は》れたので 洗濯物《せんたくもの》が すぐ 乾《かわ》きます。",
    "exVi": "Hôm nay trời nắng đẹp nên đồ giặt mau khô.",
    "useCases": [
      {
        "label": "Đồ giặt khô",
        "phrase": "洗濯物が乾く",
        "meaning": "Phơi quần áo khô ngoài nắng.",
        "ex": "風《かぜ》が 強《つよ》くて 洗濯物《せんたくもの》が よく 乾《かわ》きました。",
        "exVi": "Có gió nên đồ giặt đã khô ráo."
      },
      {
        "label": "Trời mùa mưa lâu khô",
        "phrase": "なかなか乾かない",
        "meaning": "Quần áo ẩm lâu khô vào mùa mưa.",
        "ex": "梅雨《つゆ》なので 部屋《へや》干《ぼ》しだと なかなか 乾《かわ》きません。",
        "exVi": "Vì mùa mưa nên phơi trong phòng lâu khô lắm."
      },
      {
        "label": "Khô cổ họng",
        "phrase": "喉が渇く",
        "meaning": "Khát nước vào mùa hè (dùng chữ 渇).",
        "ex": "暑《あつ》くて 喉《のど》が 渇《かわ》いたので 水《みず》を 買《か》います。",
        "exVi": "Nóng quá khát nước nên tôi mua nước uống."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "晴",
    "on": "セイ",
    "kun": "は・れる",
    "vi": "nắng / quang",
    "compounds": [
      {
        "jp": "晴れ",
        "reading": "はれ",
        "vi": "trời nắng",
        "inLesson": true
      },
      {
        "jp": "快晴",
        "reading": "かいせい",
        "vi": "trời quang đãng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "曇",
    "on": "ドン",
    "kun": "くも・る",
    "vi": "mây / u ám",
    "compounds": [
      {
        "jp": "曇り",
        "reading": "くもり",
        "vi": "trời nhiều mây",
        "inLesson": true
      },
      {
        "jp": "曇る",
        "reading": "くもる",
        "vi": "trời trở mây",
        "inLesson": true
      }
    ]
  },
  {
    "char": "雨",
    "on": "ウ",
    "kun": "あめ",
    "vi": "mưa",
    "compounds": [
      {
        "jp": "雨",
        "reading": "あめ",
        "vi": "mưa",
        "inLesson": true
      },
      {
        "jp": "梅雨",
        "reading": "つゆ",
        "vi": "mùa mưa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "雪",
    "on": "セツ",
    "kun": "ゆき",
    "vi": "tuyết",
    "compounds": [
      {
        "jp": "雪",
        "reading": "ゆき",
        "vi": "tuyết",
        "inLesson": true
      },
      {
        "jp": "大雪",
        "reading": "おおゆき",
        "vi": "tuyết lớn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "雷",
    "on": "ライ",
    "kun": "かみなり",
    "vi": "sấm sét",
    "compounds": [
      {
        "jp": "雷",
        "reading": "かみなり",
        "vi": "sấm chớp",
        "inLesson": true
      },
      {
        "jp": "落雷",
        "reading": "らくらい",
        "vi": "sét đánh",
        "inLesson": true
      }
    ]
  },
  {
    "char": "湿",
    "on": "シツ",
    "kun": "しめ・る",
    "vi": "ẩm ướt",
    "compounds": [
      {
        "jp": "湿度",
        "reading": "しつど",
        "vi": "độ ẩm",
        "inLesson": true
      },
      {
        "jp": "湿気",
        "reading": "しっけ",
        "vi": "hơi ẩm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "度",
    "on": "ド",
    "kun": "たび",
    "vi": "độ / lần",
    "compounds": [
      {
        "jp": "速度",
        "reading": "そくど",
        "vi": "tốc độ",
        "inLesson": true
      },
      {
        "jp": "湿度",
        "reading": "しつど",
        "vi": "độ ẩm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "季",
    "on": "キ",
    "kun": "—",
    "vi": "mùa",
    "compounds": [
      {
        "jp": "季節",
        "reading": "きせつ",
        "vi": "mùa",
        "inLesson": true
      },
      {
        "jp": "四季",
        "reading": "しき",
        "vi": "bốn mùa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "節",
    "on": "セツ",
    "kun": "ふし",
    "vi": "tiết / mùa",
    "compounds": [
      {
        "jp": "季節",
        "reading": "きせつ",
        "vi": "mùa",
        "inLesson": true
      },
      {
        "jp": "節約",
        "reading": "せつやく",
        "vi": "tiết kiệm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "春",
    "on": "シュン",
    "kun": "はる",
    "vi": "mùa xuân",
    "compounds": [
      {
        "jp": "春",
        "reading": "はる",
        "vi": "mùa xuân",
        "inLesson": true
      },
      {
        "jp": "春休み",
        "reading": "はるやすみ",
        "vi": "nghỉ xuân",
        "inLesson": true
      }
    ]
  },
  {
    "char": "夏",
    "on": "カ",
    "kun": "なつ",
    "vi": "mùa hè",
    "compounds": [
      {
        "jp": "夏",
        "reading": "なつ",
        "vi": "mùa hè",
        "inLesson": true
      },
      {
        "jp": "夏祭り",
        "reading": "なつまつり",
        "vi": "lễ hội mùa hè",
        "inLesson": true
      }
    ]
  },
  {
    "char": "秋",
    "on": "シュウ",
    "kun": "あき",
    "vi": "mùa thu",
    "compounds": [
      {
        "jp": "秋",
        "reading": "あき",
        "vi": "mùa thu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "冬",
    "on": "トウ",
    "kun": "ふゆ",
    "vi": "mùa đông",
    "compounds": [
      {
        "jp": "冬",
        "reading": "ふゆ",
        "vi": "mùa đông",
        "inLesson": true
      },
      {
        "jp": "冬休み",
        "reading": "ふゆやすみ",
        "vi": "nghỉ đông",
        "inLesson": true
      }
    ]
  },
  {
    "char": "桜",
    "on": "オウ",
    "kun": "さくら",
    "vi": "hoa anh đào",
    "compounds": [
      {
        "jp": "桜",
        "reading": "さくら",
        "vi": "hoa anh đào",
        "inLesson": true
      }
    ]
  },
  {
    "char": "梅",
    "on": "バイ",
    "kun": "うめ",
    "vi": "hoa mơ / mùa mưa",
    "compounds": [
      {
        "jp": "梅雨",
        "reading": "つゆ",
        "vi": "mùa mưa",
        "inLesson": true
      },
      {
        "jp": "梅",
        "reading": "うめ",
        "vi": "quả mơ, hoa mai",
        "inLesson": true
      }
    ]
  },
  {
    "char": "暑",
    "on": "ショ",
    "kun": "あつ・い",
    "vi": "nóng (thời tiết)",
    "compounds": [
      {
        "jp": "暑い",
        "reading": "あつい",
        "vi": "nóng",
        "inLesson": true
      },
      {
        "jp": "蒸し暑い",
        "reading": "むしあつい",
        "vi": "oi bức",
        "inLesson": true
      }
    ]
  },
  {
    "char": "寒",
    "on": "カン",
    "kun": "さむ・い",
    "vi": "lạnh / rét",
    "compounds": [
      {
        "jp": "寒い",
        "reading": "さむい",
        "vi": "rét",
        "inLesson": true
      }
    ]
  },
  {
    "char": "暖",
    "on": "ダン",
    "kun": "あたた・かい",
    "vi": "ấm",
    "compounds": [
      {
        "jp": "暖かい",
        "reading": "あたたかい",
        "vi": "ấm áp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "涼",
    "on": "リョウ",
    "kun": "すず・しい",
    "vi": "mát",
    "compounds": [
      {
        "jp": "涼しい",
        "reading": "すずしい",
        "vi": "mát mẻ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "報",
    "on": "ホウ",
    "kun": "しら・せる",
    "vi": "thông báo",
    "compounds": [
      {
        "jp": "天気予報",
        "reading": "てんきよほう",
        "vi": "dự báo thời tiết",
        "inLesson": true
      },
      {
        "jp": "警報",
        "reading": "けいほう",
        "vi": "cảnh báo",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l12-g-1",
    "title": "〜ばよかった",
    "formula": "V-ば / V-なければ + よかった（のに）",
    "useVi": "Dùng để bày tỏ sự tiếc nuối về việc lẽ ra đã nên làm (hoặc không nên làm) trong quá khứ.",
    "examples": [
      {
        "jp": "雨《あめ》が 降《ふ》ってきたので、傘《かさ》を 持《も》って 来《く》ればよかったです。",
        "vi": "Trời đổ mưa rồi, giá mà tôi mang theo ô thì tốt biết mấy."
      },
      {
        "jp": "こんなに 寒《さむ》いなら、もっと 厚《あつ》い コートを 着《き》ればよかった。",
        "vi": "Lạnh thế này giá mà mặc áo khoác dày hơn thì hay."
      }
    ],
    "dialogueJp": "雨《あめ》が 降《ふ》ってきたので、傘《かさ》を 持《も》って 来《く》ればよかったです。",
    "dialogueVi": "Trời đổ mưa rồi, giá mà tôi mang theo ô thì tốt biết mấy.",
    "priority": 1
  },
  {
    "id": "l12-g-2",
    "title": "〜と聞きました",
    "formula": "V/いA/なA/N (thể thường) + と 聞きました",
    "useVi": "Dùng để kể lại thông tin chính xác mà mình đã trực tiếp nghe từ người khác hay bản tin.",
    "examples": [
      {
        "jp": "天気予報《てんきよほう》で 明後日《あさって》 台風《たいふう》が 来《く》ると 聞《き》きました。",
        "vi": "Tôi nghe dự báo thời tiết nói ngày kia bão sẽ tới."
      },
      {
        "jp": "今年《ことし》の 桜《さくら》は 例年《れいねん》より 早《はや》く 咲《さ》くと 聞《き》きました。",
        "vi": "Tôi nghe nói hoa anh đào năm nay nở sớm hơn mọi năm."
      }
    ],
    "dialogueJp": "天気予報《てんきよほう》で 明後日《あさって》 台風《たいふう》が 来《く》ると 聞《き》きました。",
    "dialogueVi": "Tôi nghe dự báo thời tiết nói ngày kia bão sẽ tới.",
    "priority": 1
  },
  {
    "id": "l12-g-3",
    "title": "〜でしょう",
    "formula": "V/いA/なA/N (thể thường bỏ だ) + でしょう",
    "useVi": "Dùng để dự đoán hoặc thông báo nhẹ nhàng (như dự báo thời tiết).",
    "examples": [
      {
        "jp": "明日《あした》の 午後《ごご》は 晴《は》れるでしょう。",
        "vi": "Chiều mai trời có lẽ sẽ nắng."
      },
      {
        "jp": "台風《たいふう》の 影響《えいきょう》で 電車《でんしゃ》が 遅《おく》れるでしょう。",
        "vi": "Do ảnh hưởng của bão nên tàu có thể sẽ trễ."
      }
    ],
    "dialogueJp": "明日《あした》の 午後《ごご》は 晴《は》れるでしょう。",
    "dialogueVi": "Chiều mai trời có lẽ sẽ nắng.",
    "priority": 1
  },
  {
    "id": "l12-g-4",
    "title": "〜そうです（nghe nói）",
    "formula": "V/いA/なA/N (thể thường) + そうです",
    "useVi": "Dùng để truyền đạt lại thông tin nghe được từ bản tin, sách báo hay người khác.",
    "examples": [
      {
        "jp": "ニュースによると、明日《あした》から 気温《きおん》が 下《さ》がるそうです。",
        "vi": "Theo bản tin thời sự, nghe nói từ ngày mai nhiệt độ sẽ giảm."
      },
      {
        "jp": "沖縄《おきなわ》は 冬《ふゆ》でも とても 暖《あたた》かいそうです。",
        "vi": "Nghe nói ở Okinawa ngay cả mùa đông trời vẫn rất ấm."
      }
    ],
    "dialogueJp": "ニュースによると、明日《あした》から 気温《きおん》が 下《さ》がるそうです。",
    "dialogueVi": "Theo bản tin thời sự, nghe nói từ ngày mai nhiệt độ sẽ giảm.",
    "priority": 1
  },
  {
    "id": "l12-g-5",
    "title": "〜なります / 〜くします",
    "formula": "いA-く / なA・N-に + なります (tự biến đổi) · します (làm cho biến đổi)",
    "useVi": "Dùng để diễn tả sự biến đổi tự nhiên của trạng thái hay thời tiết hoặc tác động thay đổi nó.",
    "examples": [
      {
        "jp": "四月《しがつ》に なると、だんだん 暖《あたた》かくなります。",
        "vi": "Sang tháng Tư trời dần trở nên ấm áp hơn."
      },
      {
        "jp": "暑《あつ》いので エアコンの 温度《おんど》を 低《ひく》く しました。",
        "vi": "Vì nóng nên tôi đã hạ nhiệt độ máy lạnh xuống."
      }
    ],
    "dialogueJp": "四月《しがつ》に なると、だんだん 暖《あたた》かくなります。",
    "dialogueVi": "Sang tháng Tư trời dần trở nên ấm áp hơn.",
    "priority": 1
  },
  {
    "id": "l12-g-6",
    "title": "〜かもしれません",
    "formula": "V/いA/なA/N (thể thường bỏ だ) + かもしれません",
    "useVi": "Dùng để dự đoán một khả năng có thể xảy ra nhưng chưa chắc chắn.",
    "examples": [
      {
        "jp": "午後《ごご》から 雨《あめ》が 降《ふ》る かもしれません。",
        "vi": "Từ chiều có lẽ trời sẽ mưa."
      },
      {
        "jp": "サイズが少し 小《ちい》さい かもしれません。",
        "vi": "Cỡ này có thể hơi nhỏ một chút."
      }
    ],
    "dialogueJp": "午後《ごご》から 雨《あめ》が 降《ふ》る かもしれません。",
    "dialogueVi": "Từ chiều có lẽ trời sẽ mưa.",
    "priority": 2
  },
  {
    "id": "l12-g-8",
    "title": "〜そうです（trông có vẻ）",
    "formula": "V-ます(bỏ ます) / いA(bỏ い) / なA + そうです",
    "useVi": "Dùng để suy đoán trực giác qua những gì nhìn thấy ngay trước mắt.",
    "examples": [
      {
        "jp": "この ケーキは とても おいしそうですね。",
        "vi": "Cái bánh ngọt này trông có vẻ ngon quá nhỉ."
      },
      {
        "jp": "雨《あめ》が 降《ふ》りそうだから、傘《かさ》を 持《も》って 行《い》きます。",
        "vi": "Trời trông sắp mưa nên tôi mang theo ô."
      }
    ],
    "dialogueJp": "この ケーキは とても おいしそうですね。",
    "dialogueVi": "Cái bánh ngọt này trông có vẻ ngon quá nhỉ.",
    "priority": 2
  },
  {
    "id": "l12-g-7",
    "title": "〜のに",
    "formula": "V/いA-ふつう・なA/N-な + のに",
    "useVi": "Dùng để diễn tả sự trái ngược gây ngạc nhiên, tiếc nuối ('thế mà / vậy mà').",
    "examples": [
      {
        "jp": "高《たか》い 靴《くつ》を 買《か》ったのに、すぐ 壊《こわ》れました。",
        "vi": "Mua đôi giày đắt tiền thế mà lại hỏng ngay."
      },
      {
        "jp": "天気予報《てんきよほう》を 見《み》たのに、傘《かさ》を 忘《わす》れました。",
        "vi": "Đã xem dự báo thời tiết rồi vậy mà vẫn quên ô."
      }
    ],
    "dialogueJp": "高《たか》い 靴《くつ》を 買《か》ったのに、すぐ 壊《こわ》れました。",
    "dialogueVi": "Mua đôi giày đắt tiền thế mà lại hỏng ngay.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["conjecture-hearsay"]!,
    COMPARISON_TABLES["omou-iu"]!,
    COMPARISON_TABLES["kedo-noni-temo"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Bốn mùa ở Nhật và chuyến đi tháng 1 của Linh",
  "paragraphs": [
    "日本《にほん》には 春《はる》・夏《なつ》・秋《あき》・冬《ふゆ》の 四《よっ》つの 季節《きせつ》が あります。春《はる》は 暖《あたた》かくて、桜《さくら》が 咲《さ》きます。多《おお》くの 人《ひと》が 公園《こうえん》で 花見《はなみ》を します。夏《なつ》は 暑《あつ》くて、六月《ろくがつ》は 梅雨《つゆ》で 雨《あめ》が 多《おお》いです。でも、海《うみ》で 泳《およ》いだり、花火《はなび》を 見《み》たり できます。",
    "秋《あき》は 涼《すず》しくて、紅葉《こうよう》が きれいです。冬《ふゆ》は 寒《さむ》くて、北《きた》の 方《ほう》では 雪《ゆき》が たくさん 積《つ》もります。私《わたし》は 一年《いちねん》で 春《はる》が 一番《いちばん》 好《す》きですが、冬《ふゆ》の 雪景色《ゆきげしき》も 見《み》たいです。",
    "来月《らいげつ》 一月《いちがつ》、私《わたし》は 京都《きょうと》へ 行《い》きます。天気予報《てんきよほう》では、京都《きょうと》の 最低気温《さいていきおん》は 氷点下《ひょうてんか》 一度《いちど》でしょう。寒《さむ》すぎますから、コートと マフラーと 手袋《てぶくろ》を 買《か》いました。雪《ゆき》が 積《つ》もったら、長靴《ながぐつ》を はいて 出《で》かけます。"
  ],
  "questions": [
    {
      "q": "春《はる》は どんな 季節《きせつ》ですか。",
      "options": [
        "寒《さむ》くて、雪《ゆき》が 積《つ》もります",
        "暖《あたた》かくて、桜《さくら》が 咲《さ》きます",
        "蒸《む》し暑《あつ》くて、雨《あめ》が 多《おお》いです"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 春は暖かくて、桜が咲きます — mùa xuân ấm áp, hoa anh đào nở."
    },
    {
      "q": "リンさんが 一番《いちばん》 好《す》きな 季節《きせつ》は 何《なん》ですか。",
      "options": [
        "夏《なつ》",
        "秋《あき》",
        "春《はる》"
      ],
      "answer": 2,
      "explain": "Đoạn 2: 一年で春が一番好きです — thích mùa xuân nhất."
    },
    {
      "q": "一月《いちがつ》の 京都《きょうと》の 最低気温《さいていきおん》は 何度《なんど》でしょう。",
      "options": [
        "十二度《じゅうにど》",
        "氷点下《ひょうてんか》 一度《いちど》",
        "八度《はちど》"
      ],
      "answer": 1,
      "explain": "Đoạn 3: 最低気温は氷点下一度でしょう — nhiệt độ thấp nhất chắc là âm 1 độ."
    },
    {
      "q": "六月《ろくがつ》の 梅雨《つゆ》は どんな 天気《てんき》ですか。",
      "options": [
        "雪《ゆき》が 多《おお》い",
        "雨《あめ》が 多《おお》い",
        "涼《すず》しくて 晴《は》れる"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 六月は梅雨で雨が多いです."
    }
  ]
},
  readings: [
  {
    "title": "Bốn mùa ở Nhật và chuyến đi tháng 1 của Linh",
    "paragraphs": [
      "日本《にほん》には 春《はる》・夏《なつ》・秋《あき》・冬《ふゆ》の 四《よっ》つの 季節《きせつ》が あります。春《はる》は 暖《あたた》かくて、桜《さくら》が 咲《さ》きます。多《おお》くの 人《ひと》が 公園《こうえん》で 花見《はなみ》を します。夏《なつ》は 暑《あつ》くて、六月《ろくがつ》は 梅雨《つゆ》で 雨《あめ》が 多《おお》いです。でも、海《うみ》で 泳《およ》いだり、花火《はなび》を 見《み》たり できます。",
      "秋《あき》は 涼《すず》しくて、紅葉《こうよう》が きれいです。冬《ふゆ》は 寒《さむ》くて、北《きた》の 方《ほう》では 雪《ゆき》が たくさん 積《つ》もります。私《わたし》は 一年《いちねん》で 春《はる》が 一番《いちばん》 好《す》きですが、冬《ふゆ》の 雪景色《ゆきげしき》も 見《み》たいです。",
      "来月《らいげつ》 一月《いちがつ》、私《わたし》は 京都《きょうと》へ 行《い》きます。天気予報《てんきよほう》では、京都《きょうと》の 最低気温《さいていきおん》は 氷点下《ひょうてんか》 一度《いちど》でしょう。寒《さむ》すぎますから、コートと マフラーと 手袋《てぶくろ》を 買《か》いました。雪《ゆき》が 積《つ》もったら、長靴《ながぐつ》を はいて 出《で》かけます。"
    ],
    "questions": [
      {
        "q": "春《はる》は どんな 季節《きせつ》ですか。",
        "options": [
          "寒《さむ》くて、雪《ゆき》が 積《つ》もります",
          "暖《あたた》かくて、桜《さくら》が 咲《さ》きます",
          "蒸《む》し暑《あつ》くて、雨《あめ》が 多《おお》いです"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 春は暖かくて、桜が咲きます — mùa xuân ấm áp, hoa anh đào nở."
      },
      {
        "q": "リンさんが 一番《いちばん》 好《す》きな 季節《きせつ》は 何《なん》ですか。",
        "options": [
          "夏《なつ》",
          "秋《あき》",
          "春《はる》"
        ],
        "answer": 2,
        "explain": "Đoạn 2: 一年で春が一番好きです — thích mùa xuân nhất."
      },
      {
        "q": "一月《いちがつ》の 京都《きょうと》の 最低気温《さいていきおん》は 何度《なんど》でしょう。",
        "options": [
          "十二度《じゅうにど》",
          "氷点下《ひょうてんか》 一度《いちど》",
          "八度《はちど》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 最低気温は氷点下一度でしょう — nhiệt độ thấp nhất chắc là âm 1 độ."
      },
      {
        "q": "六月《ろくがつ》の 梅雨《つゆ》は どんな 天気《てんき》ですか。",
        "options": [
          "雪《ゆき》が 多《おお》い",
          "雨《あめ》が 多《おお》い",
          "涼《すず》しくて 晴《は》れる"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 六月は梅雨で雨が多いです."
      }
    ]
  },
  {
    "title": "Một ngày mưa ở Tokyo",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》の 東京《とうきょう》は 雨《あめ》です。天気予報《てんきよほう》では、降水確率《こうすいかくりつ》は 八十《はちじゅう》パーセントです。最高気温《さいこうきおん》は 八度《はちど》です。",
      "朝《あさ》、傘《かさ》と 長靴《ながぐつ》を 準備《じゅんび》しました。コートも 着《き》ました。風《かぜ》も あります。洗濯物《せんたくもの》は 家《いえ》の 中《なか》に あります。",
      "明日《あした》は 晴《は》れるでしょう。最高気温《さいこうきおん》は 十二度《じゅうにど》でしょう。明日《あした》は 洗濯《せんたく》を たくさん します。"
    ],
    "questions": [
      {
        "q": "今日《きょう》の 降水確率《こうすいかくりつ》は どのくらいですか。",
        "options": [
          "八十《はちじゅう》パーセント",
          "十二《じゅうに》パーセント",
          "八《はち》パーセント"
        ],
        "answer": 0,
        "explain": "Đoạn 1: xác suất mưa hôm nay là 80% — đúng dự báo đã chốt của Bài 12."
      },
      {
        "q": "リンさんは 朝《あさ》、何《なに》を 準備《じゅんび》しましたか。",
        "options": [
          "水着《みずぎ》と サングラス",
          "傘《かさ》と 長靴《ながぐつ》",
          "浴衣《ゆかた》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: ngày mưa nên Linh chuẩn bị ô và ủng cao su, mặc thêm áo khoác."
      },
      {
        "q": "明日《あした》の 天気《てんき》は どうでしょう。",
        "options": [
          "雪《ゆき》でしょう",
          "台風《たいふう》でしょう",
          "晴《は》れるでしょう"
        ],
        "answer": 2,
        "explain": "Đoạn 3: ngày mai trời sẽ nắng, nhiệt độ cao nhất 12 độ."
      },
      {
        "q": "今日《きょう》 洗濯物《せんたくもの》は どこに ありますか。",
        "options": [
          "ベランダ",
          "家《いえ》の 中《なか》",
          "クリーニング店《てん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 洗濯物は家の中にあります."
      }
    ]
  },
  {
    "title": "Quần áo cho bốn mùa",
    "paragraphs": [
      "私《わたし》は リンです。春《はる》は 暖《あたた》かいです。セーターを 着《き》て、花見《はなみ》に 行《い》きます。桜《さくら》が きれいです。",
      "夏《なつ》は 暑《あつ》くて、蒸《む》し暑《あつ》い 日《ひ》も あります。浴衣《ゆかた》を 着《き》て、花火《はなび》を 見《み》ます。秋《あき》は 涼《すず》しいです。紅葉《こうよう》が きれいです。",
      "冬《ふゆ》は 寒《さむ》いです。コートと マフラーと 手袋《てぶくろ》が 必要《ひつよう》です。一月《いちがつ》の 京都《きょうと》は 氷点下《ひょうてんか》 一度《いちど》でしょう。スキーも したいです。"
    ],
    "questions": [
      {
        "q": "春《はる》、リンさんは 何《なに》を 着《き》て 花見《はなみ》に 行《い》きますか。",
        "options": [
          "セーター",
          "水着《みずぎ》",
          "コートと 手袋《てぶくろ》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: mùa xuân ấm áp, Linh mặc áo len đi ngắm hoa anh đào."
      },
      {
        "q": "夏《なつ》は どんな 季節《きせつ》ですか。",
        "options": [
          "寒《さむ》くて、雪《ゆき》が 降《ふ》ります",
          "暑《あつ》くて、蒸《む》し暑《あつ》い 日《ひ》も あります",
          "涼《すず》しくて、紅葉《こうよう》が きれいです"
        ],
        "answer": 1,
        "explain": "Đoạn 2: mùa hè nóng, có ngày nóng ẩm; mát mẻ và lá đỏ là mùa thu."
      },
      {
        "q": "一月《いちがつ》の 京都《きょうと》の 最低気温《さいていきおん》は 何度《なんど》でしょう。",
        "options": [
          "八度《はちど》",
          "十二度《じゅうにど》",
          "氷点下《ひょうてんか》 一度《いちど》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: Kyoto tháng 1 xuống −1 độ — đúng dự báo cho chuyến đi tháng 1 đã chốt của Bài 12."
      },
      {
        "q": "冬《ふゆ》、リンさんは 何《なに》を したいと 言《い》っていますか。",
        "options": [
          "花見《はなみ》",
          "海《うみ》で 泳《およ》ぐ",
          "スキー"
        ],
        "answer": 2,
        "explain": "Đoạn 3: スキーもしたいです."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「梅雨」の意味は？",
    "options": [
      "mùa tuyết",
      "mùa mưa",
      "mùa hoa nở",
      "mùa lễ hội"
    ],
    "answer": 1,
    "explain": "梅雨 (つゆ) = mùa mưa ở Nhật, khoảng tháng 6–7."
  },
  {
    "type": "Điền vào câu",
    "q": "空《そら》が 曇《くも》ってきました。雨《あめ》が 降《ふ》り ＿＿。",
    "options": [
      "でしょう",
      "そうです",
      "たいです",
      "すぎます"
    ],
    "answer": 1,
    "explain": "Nhìn trời đoán sắp mưa: 雨が降りそうです (mẫu 〜そうです của bài)."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「ゆき」はどれですか。",
    "options": [
      "雨",
      "雪",
      "曇",
      "風"
    ],
    "answer": 1,
    "explain": "ゆき = 雪 = tuyết. 雨 là あめ (mưa)."
  },
  {
    "type": "Điền vào câu",
    "q": "東京《とうきょう》 ＿＿ 京都《きょうと》の 方《ほう》が 寒《さむ》いです。",
    "options": [
      "より",
      "から",
      "まで",
      "しか"
    ],
    "answer": 0,
    "explain": "So sánh: AよりBの方が〜 — Kyoto rét hơn Tokyo."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「氷点下」の意味は？",
    "options": [
      "trên 0 độ",
      "đúng 0 độ",
      "dưới 0 độ",
      "nhiệt độ cao nhất"
    ],
    "answer": 2,
    "explain": "氷点下 (ひょうてんか) = dưới điểm đóng băng, tức âm độ."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng với mẫu 〜たら？",
    "options": [
      "晴れるたら花見に行きます",
      "晴れたら花見に行きます",
      "晴れてたら花見に行きます",
      "晴れたらら花見に行きます"
    ],
    "answer": 1,
    "explain": "〜たら = thể た + ら: 晴れる → 晴れた → 晴れたら."
  },
  {
    "type": "Điền vào câu",
    "q": "三月《さんがつ》に なると、暖《あたた》かく ＿＿。",
    "options": [
      "なります",
      "そうです",
      "たいです",
      "でしょう"
    ],
    "answer": 0,
    "explain": "Trở nên ấm: 暖かくなります (mẫu 〜くなります của bài)."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「紅葉」の意味は？",
    "options": [
      "hoa anh đào",
      "lá đỏ mùa thu",
      "pháo hoa",
      "tuyết đầu mùa"
    ],
    "answer": 1,
    "explain": "紅葉 (こうよう) = lá đỏ mùa thu."
  },
  {
    "type": "Điền vào câu",
    "q": "今日《きょう》は 暑《あつ》 ＿＿ から、エアコンを つけます。",
    "options": [
      "すぎます",
      "そうです",
      "なります",
      "たら"
    ],
    "answer": 0,
    "explain": "Nóng quá: 暑すぎます (mẫu 〜すぎます, ôn Bài 5)."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「かぜ」が「gió」の意味になるのはどれですか。",
    "options": [
      "風邪",
      "風",
      "雪",
      "曇"
    ],
    "answer": 1,
    "explain": "Gió viết là 風 một mình. 風邪 là 'cảm lạnh' (Bài 7) — lỗi thường gặp của bài."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Thấy mây đen kéo đến muốn nói trời sắp mưa?",
    "options": [
      "雨《あめ》が 降《ふ》りそうです",
      "桜《さくら》は いつ 咲《さ》きますか",
      "暑《あつ》くて 大変《たいへん》です",
      "寒《さむ》くて 眠《ねむ》れません"
    ],
    "answer": 0,
    "explain": "V-ます + そうです = trông có vẻ sắp xảy ra."
  },
  {
    "type": "Động từ",
    "q": "Cánh hoa anh đào rụng xuống dùng động từ nào?",
    "options": [
      "散《ち》る",
      "咲《さ》く",
      "吹《ふ》く",
      "曇《くも》る"
    ],
    "answer": 0,
    "explain": "散る (ちる) = rụng; 咲く = nở."
  },
  {
    "type": "Ngữ pháp",
    "q": "Dự báo thời tiết:「明日《あした》は 気持《きも》ちよく 晴《は》れる ＿＿＿。」",
    "options": [
      "でしょう",
      "ながら",
      "たり",
      "たい"
    ],
    "answer": 0,
    "explain": "〜でしょう dùng để dự đoán thời tiết khá chắc chắn."
  },
  {
    "type": "Tiếc nuối",
    "q": "Trời mưa bất ngờ, tiếc vì đã không mang ô:",
    "options": [
      "傘《かさ》を 持《も》って 来《く》ればよかったです",
      "傘《かさ》を 持《も》って 来《き》てください",
      "傘《かさ》を 持《も》って 来《こ》よう",
      "傘《かさ》を 持《も》って 来《き》てみます"
    ],
    "answer": 0,
    "explain": "〜ばよかった = Giá mà đã làm gì thì tốt."
  },
  {
    "type": "Nghe tin",
    "q": "「天気予報《てんきよほう》で 明日《あした》 台風《たいふう》が 来《く》る ＿＿ 聞《き》きました。」",
    "options": [
      "と",
      "を",
      "が",
      "に"
    ],
    "answer": 0,
    "explain": "[Thể thường] + と聞きました = nghe nói rằng."
  }
],
});
