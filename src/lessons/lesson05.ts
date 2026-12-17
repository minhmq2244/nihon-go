import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { DIALOGUES as JPD_DIALOGUES } from "../jpd-data/dialogue-data";
import type { Dialogue } from "./types";

const EXTRA_DIALOGUES: Dialogue[] = JPD_DIALOGUES
  .filter((d) => [10,11].includes(d.lesson))
  .map((d) => ({
    id: `jpd-dialogue-${d.id}`,
    title: d.titleVi,
    scene: d.scene,
    prepWordIds: [],
    studentName: d.speakers.a,
    partnerName: d.speakers.b,
    partnerIsStudent: true,
    lines: d.lines.map((line) => ({
      who: line.speaker === "a" ? "student" : "teacher",
      jp: line.jp,
      vi: line.vi,
    })),
  }));
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[4]!;

export const LESSON_05: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Ăn uống",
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
    "id": "l5-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l5v-resutoran",
        "jp": "レストラン",
        "reading": "レストラン",
        "vi": "nhà hàng",
        "ex": "レストランで 寿司《すし》を 食《た》べます。",
        "exVi": "Tôi ăn sushi ở nhà hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-shokudou",
        "jp": "食堂",
        "reading": "しょくどう",
        "vi": "quán ăn / nhà ăn",
        "ex": "食堂《しょくどう》は 学校《がっこう》の 近《ちか》くです。",
        "exVi": "Quán ăn ở gần trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-カフェ",
        "jp": "カフェ",
        "reading": "カフェ",
        "vi": "Quán cà-phê hiện đại",
        "ex": "ランチの 後《あと》で 近所《きんじょ》の カフェに 寄《よ》って ケーキを 食べます。",
        "exVi": "Sau bữa trưa tôi ghé quán cà phê gần đó ăn bánh ngọt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-menyuu",
        "jp": "メニュー",
        "reading": "メニュー",
        "vi": "thực đơn",
        "ex": "メニューを 見《み》てください。",
        "exVi": "Hãy xem thực đơn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-chuumon",
        "jp": "注文",
        "reading": "ちゅうもん",
        "vi": "việc gọi món / đơn gọi",
        "ex": "ラーメンを 注文《ちゅうもん》します。",
        "exVi": "Tôi gọi mì ramen.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-料理",
        "jp": "料理",
        "reading": "りょうり",
        "vi": "món ăn / việc nấu ăn",
        "ex": "日本《にほん》の 家庭《かてい》料理《りょうり》の 中《なか》で 肉じゃがが 好き《すき》です。",
        "exVi": "Trong các món cơm nhà Nhật tôi thích món thịt kho khoai tây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-朝ご飯",
        "jp": "朝ご飯",
        "reading": "あさごはん",
        "vi": "Bữa sáng, cơm sáng",
        "ex": "朝ご飯《あさごはん》は 納豆《なっとう》ご飯《はん》と 味噌汁《みそしる》が 定番《ていばん》です。",
        "exVi": "Bữa sáng quen thuộc của tôi là cơm natto và súp miso.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-昼ご飯",
        "jp": "昼ご飯",
        "reading": "ひるごはん",
        "vi": "Bữa trưa, cơm trưa",
        "ex": "同僚《どうりょう》と 一緒《いっしょ》に 駅《えき》の そば屋《や》で 昼ご飯《ひるごはん》を 食《た》べます。",
        "exVi": "Tôi ăn trưa cùng đồng nghiệp ở tiệm mì soba tại ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-晩ご飯",
        "jp": "晩ご飯",
        "reading": "ばんごはん",
        "vi": "Bữa tối, cơm tối",
        "ex": "晩ご飯《ばんごはん》は 自炊《じすい》して 栄養《えいよう》のある ものを 作《つく》ります。",
        "exVi": "Bữa tối tôi tự nấu để ăn đủ chất dinh dưỡng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-米",
        "jp": "米",
        "reading": "こめ",
        "vi": "Gạo (chưa nấu)",
        "ex": "日本《にほん》の お米《こめ》は 炊飯器《すいはんき》で 炊《た》くと ふっくらします。",
        "exVi": "Gạo Nhật nấu bằng nồi cơm điện lên hạt dẻo căng tròn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-pan",
        "jp": "パン",
        "reading": "パン",
        "vi": "bánh mì",
        "ex": "朝《あさ》、パンと 牛乳《ぎゅうにゅう》を 食《た》べます。",
        "exVi": "Buổi sáng, tôi ăn bánh mì với sữa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-麺",
        "jp": "麺",
        "reading": "めん",
        "vi": "mì / sợi mì",
        "ex": "太《ふと》い 麺《めん》の うどんが 好《す》きです。",
        "exVi": "Tôi thích món udon sợi to.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-udon",
        "jp": "うどん",
        "reading": "うどん",
        "vi": "mì udon",
        "ex": "うどんは 安《やす》いです。",
        "exVi": "Mì udon thì rẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-そば",
        "jp": "そば",
        "reading": "そば",
        "vi": "mì kiều mạch soba",
        "ex": "お昼《ひる》に 冷《つめ》たい そばを 食《た》べます。",
        "exVi": "Buổi trưa tôi ăn mì soba lạnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-raamen",
        "jp": "ラーメン",
        "reading": "ラーメン",
        "vi": "mì ramen",
        "ex": "ラーメンは 八百円《はっぴゃくえん》です。",
        "exVi": "Mì ramen là 800 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-sushi",
        "jp": "寿司",
        "reading": "すし",
        "vi": "sushi",
        "ex": "寿司《すし》は 千二百円《せんにひゃくえん》です。",
        "exVi": "Sushi là 1.200 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-刺身",
        "jp": "刺身",
        "reading": "さしみ",
        "vi": "cá sống sashimi",
        "ex": "新鮮《しんせん》な 魚《さかな》の 刺身《さしみ》が おいしいです。",
        "exVi": "Sashimi cá tươi rất ngon.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-天ぷら",
        "jp": "天ぷら",
        "reading": "てんぷら",
        "vi": "món chiên giòn tempura",
        "ex": "えびの 天《てん》ぷらを 注文《ちゅうもん》しました。",
        "exVi": "Tôi đã gọi món tôm chiên tempura.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-misoshiru",
        "jp": "味噌汁",
        "reading": "みそしる",
        "vi": "súp miso",
        "ex": "味噌汁《みそしる》は 熱《あつ》いです。",
        "exVi": "Súp miso thì nóng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-sarada",
        "jp": "サラダ",
        "reading": "サラダ",
        "vi": "salad",
        "ex": "サラダは 三百円《さんびゃくえん》です。",
        "exVi": "Salad là 300 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-niku",
        "jp": "肉",
        "reading": "にく",
        "vi": "thịt",
        "ex": "肉《にく》を 焼《や》きます。",
        "exVi": "Tôi nướng thịt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-sakana",
        "jp": "魚",
        "reading": "さかな",
        "vi": "cá",
        "ex": "魚《さかな》は 新鮮《しんせん》です。",
        "exVi": "Cá thì tươi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-yasai",
        "jp": "野菜",
        "reading": "やさい",
        "vi": "rau củ",
        "ex": "野菜《やさい》を 切《き》ります。",
        "exVi": "Tôi cắt rau.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-kudamono",
        "jp": "果物",
        "reading": "くだもの",
        "vi": "trái cây",
        "ex": "果物《くだもの》は 甘《あま》いです。",
        "exVi": "Trái cây thì ngọt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-tamago",
        "jp": "卵",
        "reading": "たまご",
        "vi": "trứng",
        "ex": "卵《たまご》を 食《た》べます。",
        "exVi": "Tôi ăn trứng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-gyuunyuu",
        "jp": "牛乳",
        "reading": "ぎゅうにゅう",
        "vi": "sữa bò",
        "ex": "牛乳《ぎゅうにゅう》を 飲《の》みます。",
        "exVi": "Tôi uống sữa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-チーズ",
        "jp": "チーズ",
        "reading": "チーズ",
        "vi": "Pho-mát (phô mai)",
        "ex": "ハンバーグの 上《うえ》に チーズを のせて 焼《や》きました。",
        "exVi": "Tôi đặt phô mai lên trên miếng thịt viên rồi áp chảo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-shio",
        "jp": "塩",
        "reading": "しお",
        "vi": "muối",
        "ex": "塩《しお》を 入《い》れます。",
        "exVi": "Tôi cho muối vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-satou",
        "jp": "砂糖",
        "reading": "さとう",
        "vi": "đường",
        "ex": "砂糖《さとう》を コーヒーに 入《い》れます。",
        "exVi": "Tôi cho đường vào cà phê.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-醤油",
        "jp": "醤油",
        "reading": "しょうゆ",
        "vi": "nước tương / xì dầu",
        "ex": "お刺身《さしみ》に 醤油《しょうゆ》を つけます。",
        "exVi": "Tôi chấm sashimi với nước tương.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-油",
        "jp": "油",
        "reading": "あぶら",
        "vi": "Dầu ăn",
        "ex": "フライパンに ごま油《あぶら》を 少《すこ》し 引《ひ》いて 炒《いた》めます。",
        "exVi": "Cho một chút dầu mè vào chảo rồi xào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-味",
        "jp": "味",
        "reading": "あじ",
        "vi": "hương vị",
        "ex": "この 味噌汁《みそしる》は ちょうど いい 味《あじ》です。",
        "exVi": "Món súp miso này vị rất vừa miệng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-辛さ",
        "jp": "辛さ",
        "reading": "からさ",
        "vi": "độ cay",
        "ex": "カレーの 辛《から》さを 選《えら》べます。",
        "exVi": "Bạn có thể chọn độ cay của cà ri.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-甘さ",
        "jp": "甘さ",
        "reading": "あまさ",
        "vi": "độ ngọt",
        "ex": "この コーヒーは 甘《あま》さが 控《ひか》えめです。",
        "exVi": "Cà phê này ít ngọt vừa phải.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-nomimono",
        "jp": "飲み物",
        "reading": "のみもの",
        "vi": "đồ uống (nói chung)",
        "ex": "飲《の》み物《もの》を 注文《ちゅうもん》します。",
        "exVi": "Tôi gọi đồ uống.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-mizu",
        "jp": "水",
        "reading": "みず",
        "vi": "nước (lạnh)",
        "ex": "水《みず》を 飲《の》みます。",
        "exVi": "Tôi uống nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-ocha",
        "jp": "お茶",
        "reading": "おちゃ",
        "vi": "trà (trà xanh Nhật)",
        "ex": "毎朝《まいあさ》 お茶《ちゃ》を 飲《の》みます。",
        "exVi": "Mỗi sáng tôi uống trà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-koohii",
        "jp": "コーヒー",
        "reading": "コーヒー",
        "vi": "cà phê",
        "ex": "コーヒーは 苦《にが》いです。",
        "exVi": "Cà phê thì đắng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-biiru",
        "jp": "ビール",
        "reading": "ビール",
        "vi": "bia",
        "ex": "ビールは あまり 飲《の》みません。",
        "exVi": "Tôi không uống bia mấy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-ワイン",
        "jp": "ワイン",
        "reading": "ワイン",
        "vi": "Rượu vang",
        "ex": "コース料理《りょうり》に 合《あ》わせて 赤《あか》ワインを 一杯《いっぱい》 頼《たの》みました。",
        "exVi": "Tôi gọi một ly rượu vang đỏ cho hợp với thực đơn món Tây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-hashi",
        "jp": "箸",
        "reading": "はし",
        "vi": "đũa",
        "ex": "箸《はし》で 食《た》べます。",
        "exVi": "Tôi ăn bằng đũa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-皿",
        "jp": "皿",
        "reading": "さら",
        "vi": "cái đĩa",
        "ex": "食《た》べ 終《お》わったら お皿《さら》を 洗《あら》います。",
        "exVi": "Ăn xong tôi rửa đĩa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-茶碗",
        "jp": "茶碗",
        "reading": "ちゃわん",
        "vi": "bát ăn cơm",
        "ex": "茶碗《ちゃわん》に 温《あたた》かい ご飯《はん》を よそいます。",
        "exVi": "Tôi xới cơm nóng vào bát.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-koppu",
        "jp": "コップ",
        "reading": "コップ",
        "vi": "cốc / ly",
        "ex": "コップに 水《みず》が あります。",
        "exVi": "Trong cốc có nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-seki",
        "jp": "席",
        "reading": "せき",
        "vi": "chỗ ngồi / ghế ngồi",
        "ex": "席《せき》は 窓《まど》の 近《ちか》くです。",
        "exVi": "Chỗ ngồi ở gần cửa sổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-予約",
        "jp": "予約",
        "reading": "よやく",
        "vi": "đặt bàn / đặt chỗ trước",
        "ex": "人気《にんき》の 居酒屋《いざかや》なので 金曜日《きんようび》は 予約《よやく》が 必要《ひつよう》です。",
        "exVi": "Là quán nhậu nổi tiếng nên tối thứ Sáu phải đặt bàn trước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-会計",
        "jp": "会計",
        "reading": "かいけい",
        "vi": "thanh toán / tính tiền",
        "ex": "食《た》べ終《お》わったら 伝票《でんぴょう》を 持《も》って レジで 会計《かいけい》します。",
        "exVi": "Ăn xong thì cầm hóa đơn bàn ra quầy thu ngân tính tiền.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-レシート",
        "jp": "レシート",
        "reading": "レシート",
        "vi": "hóa đơn / biên lai mua hàng",
        "ex": "みんなと 割《わ》り勘《かん》するために レシートを もらいました。",
        "exVi": "Tôi lấy hóa đơn để lát chia tiền đều với mọi người.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-持ち帰り",
        "jp": "持ち帰り",
        "reading": "もちかえり",
        "vi": "mua mang về",
        "ex": "この 料理《りょうり》は 持《も》ち帰《かえ》りが できますか。",
        "exVi": "Món này có mang về được không?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-配達",
        "jp": "配達",
        "reading": "はいたつ",
        "vi": "giao hàng",
        "ex": "雨《あめ》で 出《で》たくない 日《ひ》は 料理《りょうり》を 配達《はいたつ》してもらいます。",
        "exVi": "Ngày mưa ngại ra ngoài tôi đặt giao đồ ăn tận nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-アレルギー",
        "jp": "アレルギー",
        "reading": "アレルギー",
        "vi": "dị ứng",
        "ex": "卵《たまご》の アレルギーが あります。",
        "exVi": "Tôi bị dị ứng với trứng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-材料",
        "jp": "材料",
        "reading": "ざいりょう",
        "vi": "nguyên liệu",
        "ex": "スーパーで 料理《りょうり》の 材料《ざいりょう》を 買《か》います。",
        "exVi": "Tôi mua nguyên liệu nấu ăn ở siêu thị.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-作り方",
        "jp": "作り方",
        "reading": "つくりかた",
        "vi": "cách làm / công thức nấu",
        "ex": "母《はは》に カレーの 作《つく》り方《かた》を 習《なら》いました。",
        "exVi": "Tôi đã học cách nấu cà ri từ mẹ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5-exp-oomori",
        "jp": "大盛り",
        "reading": "おおもり",
        "vi": "phần cỡ lớn (thêm cơm/mì)",
        "ex": "お腹《なか》が 空《す》いているので 大盛《おおも》りに します。",
        "exVi": "Vì đói nên tôi chọn phần cỡ lớn.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l5-exp-okawari",
        "jp": "おかわり",
        "reading": "おかわり",
        "vi": "gọi thêm / xin thêm (cơm, nước)",
        "ex": "ご飯《はん》の おかわりは 無料《むりょう》ですか。",
        "exVi": "Xin thêm cơm có miễn phí không ạ?",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l5-exp-manseki",
        "jp": "満席",
        "reading": "まんせき",
        "vi": "hết chỗ / kín bàn",
        "ex": "今《いま》 満席《まんせき》なので、十分《じゅっぷん》 待《ま》ちます。",
        "exVi": "Hiện tại kín bàn rồi nên đợi 10 phút.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l5-exp-counter",
        "jp": "カウンター席",
        "reading": "カウンターせき",
        "vi": "ghế ngồi quầy bar/bếp",
        "ex": "一人《ひとり》なので カウンター席《せき》に 座《すわ》ります。",
        "exVi": "Vì đi một mình nên tôi ngồi ghế quầy.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l5-exp-warikan",
        "jp": "割り勘",
        "reading": "わりかん",
        "vi": "chia đều tiền ăn",
        "ex": "みんなで 食《た》べたから 割《わ》り勘《かん》に しよう。",
        "exVi": "Cùng ăn nên tụi mình chia đều tiền nhé.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l5-exp-okaikei",
        "jp": "お会計",
        "reading": "おかいけい",
        "vi": "tính tiền / thanh toán ở quán",
        "ex": "すみません、お会計《かいけい》を お願《ねが》いします。",
        "exVi": "Xin lỗi, cho tôi thanh toán ạ.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l5-exp-mochikaeri",
        "jp": "お持ち帰り",
        "reading": "おもちかえり",
        "vi": "mang về (take-out)",
        "ex": "残《のこ》った 料理《りょうり》は お持《も》ち帰《かえ》り できますか。",
        "exVi": "Món còn dư có gói mang về được không ạ?",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l5-exp-koushoku",
        "jp": "胡椒",
        "reading": "こしょう",
        "vi": "hạt tiêu",
        "ex": "少《すこ》し 胡椒《こしょう》を かけると おいしいです。",
        "exVi": "Rắc thêm chút tiêu sẽ ngon hơn.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l5v-exp-1",
        "isExpanded": true,
        "jp": "お冷",
        "reading": "おひや",
        "vi": "nước lọc lạnh miễn phí (ở quán ăn)",
        "ex": "席《せき》に 座《すわ》ると 店員《てんいん》さんが お冷《ひや》を 持《も》って 来《き》ます。",
        "exVi": "Vừa ngồi vào bàn là nhân viên mang ngay ly nước lạnh miễn phí tới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-exp-2",
        "isExpanded": true,
        "jp": "おしぼり",
        "reading": "おしぼり",
        "vi": "khăn ướt lau tay",
        "ex": "食《た》べる 前《まえ》に 温《あたた》かい おしぼりで 手《て》を 拭《ふ》きます。",
        "exVi": "Trước khi ăn tôi lau tay bằng chiếc khăn ướt ấm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-exp-3",
        "isExpanded": true,
        "jp": "取り皿",
        "reading": "とりざら",
        "vi": "đĩa nhỏ chia đồ ăn",
        "ex": "みんなで 分《わ》けて 食《た》べるので 取《と》り皿《ざら》を 4枚《よんまい》 お願《ねが》いします。",
        "exVi": "Mọi người chia nhau ăn nên cho xin 4 chiếc đĩa nhỏ ạ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-exp-4",
        "isExpanded": true,
        "jp": "テイクアウト",
        "reading": "テイクアウト",
        "vi": "mua mang về",
        "ex": "店内《てんない》が 満席《まんせき》なので テイクアウトして 公園《こうえん》で 食《た》べます。",
        "exVi": "Trong quán hết bàn nên tôi mua mang về ăn ở công viên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l5v-exp-5",
        "isExpanded": true,
        "jp": "食券",
        "reading": "しょっけん",
        "vi": "phiếu mua suất ăn ở máy bán tự động",
        "ex": "ラーメン屋《や》に 入《はい》ったら まず 券売機《けんばいき》で 食券《しょっけん》を 買《か》います。",
        "exVi": "Vào quán ramen là mua phiếu ăn ở máy bán tự động trước.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l5v-exp-6",
        "isExpanded": true,
        "jp": "食べ放題",
        "reading": "たべほうだい",
        "vi": "ăn buffet thoải mái (không giới hạn)",
        "ex": "焼肉《やきにく》の 食べ放題《たべほうだい》は 90分《きゅうじゅっぷん》 3000円《さんぜんえん》です。",
        "exVi": "Buffet thịt nướng giá 3000 yên trong 90 phút.",
        "category": "Danh từ",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l5-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l5v-oishii",
        "jp": "美味しい",
        "reading": "おいしい",
        "vi": "ngon",
        "ex": "この 寿司《すし》は 美味《おい》しいです。",
        "exVi": "Sushi này ngon.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-まずい",
        "jp": "まずい",
        "reading": "まずい",
        "vi": "Dở, không ngon",
        "ex": "塩《しお》と 砂糖《さとう》を 間《ま》違《ちが》えて まずい スープに なりました。",
        "exVi": "Nhầm muối với đường nên nồi canh bị dở tệ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-amai",
        "jp": "甘い",
        "reading": "あまい",
        "vi": "ngọt",
        "ex": "ケーキは 甘《あま》いです。",
        "exVi": "Bánh ngọt thì ngọt.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-karai",
        "jp": "辛い",
        "reading": "からい",
        "vi": "cay",
        "ex": "カレーは 辛《から》いです。",
        "exVi": "Cà ri thì cay.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-nigai",
        "jp": "苦い",
        "reading": "にがい",
        "vi": "đắng",
        "ex": "コーヒーは 苦《にが》いです。",
        "exVi": "Cà phê thì đắng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-suppai",
        "jp": "酸っぱい",
        "reading": "すっぱい",
        "vi": "chua",
        "ex": "この 果物《くだもの》は 酸《す》っぱいです。",
        "exVi": "Trái cây này chua.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-shoppai",
        "jp": "しょっぱい",
        "reading": "しょっぱい",
        "vi": "mặn",
        "ex": "味噌汁《みそしる》は しょっぱいです。",
        "exVi": "Súp miso thì mặn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-atsui",
        "jp": "熱い",
        "reading": "あつい",
        "vi": "nóng (khi chạm / ăn uống)",
        "ex": "スープは 熱《あつ》いです。",
        "exVi": "Súp thì nóng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-tsumetai",
        "jp": "冷たい",
        "reading": "つめたい",
        "vi": "lạnh (khi chạm / ăn uống)",
        "ex": "ジュースは 冷《つめ》たいです。",
        "exVi": "Nước ép thì lạnh.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-暖かい",
        "jp": "暖かい",
        "reading": "あたたかい",
        "vi": "Ấm áp (thời tiết, khí hậu)",
        "ex": "冬《ふゆ》に 熱々《あつあつ》で 温《あたた》かい うどんを 食べると ほっとします。",
        "exVi": "Mùa đông ăn tô mì udon nóng hổi thấy ấm lòng hẳn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l5v-shinsen",
        "jp": "新鮮な",
        "reading": "しんせん",
        "vi": "tươi (mới, còn tươi)",
        "ex": "魚《さかな》は 新鮮《しんせん》です。",
        "exVi": "Cá thì tươi.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l5v-健康な",
        "jp": "健康な",
        "reading": "けんこうな",
        "vi": "khỏe mạnh / tốt cho sức khỏe",
        "ex": "外食《がいしょく》が 多《おお》いので サラダを 頼《たの》んで 健康《けんこう》に 気《き》をつけます。",
        "exVi": "Vì hay ăn ngoài nên tôi gọi thêm salad để giữ gìn sức khỏe.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l5v-有名な",
        "jp": "有名な",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "ex": "この ラーメン屋《や》は スープが 濃厚《のうこう》で とても 有名《ゆうめい》です。",
        "exVi": "Quán ramen này nổi tiếng vì nước dùng đậm đà.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l5v-人気な",
        "jp": "人気な",
        "reading": "にんき",
        "vi": "được yêu thích / nổi tiếng",
        "ex": "週末《しゅうまつ》は 学生《がくせい》に 人気《にんき》な カフェが すぐ 満席《まんせき》に なります。",
        "exVi": "Cuối tuần quán cà phê được sinh viên ưa thích nhanh hết chỗ lắm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l5v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "忙しい《いそがしい》 朝《あさ》は 10分《じゅっぷん》で 作《つく》れる 簡単《かんたん》な 料理《りょうり》に します。",
        "exVi": "Buổi sáng bận rộn tôi chọn nấu món đơn giản làm trong 10 phút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l5v-難しい",
        "jp": "難しい",
        "reading": "むずかしい",
        "vi": "Khó",
        "ex": "だしを 取《と》って 本格的《ほんかくてき》な 和食《わしょく》を 作《つく》るのは 少《すこ》し 難《むずか》しいです。",
        "exVi": "Ninh nước dùng dashi nấu món Nhật chuẩn vị thì hơi khó.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      }
    ]
  },
  {
    "id": "l5-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l5v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / rõ",
        "ex": "この 定食屋《ていしょくや》は 安《やす》くて 量《りょう》が 多《おお》いので よく 来《き》ます。",
        "exVi": "Quán cơm phần này vừa rẻ vừa nhiều nên tôi hay ghé.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "時々《ときどき》、友達《ともだち》と 駅前《えきまえ》の 居酒屋《いざかや》で 夕食《ゆうしょく》を 食《た》べます。",
        "exVi": "Thỉnh thoảng tôi ăn tối cùng bạn ở quán nhậu trước ga.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "健康《けんこう》のため 毎日《まいにち》 お弁当《べんとう》を 作《つく》って 持《も》って 行《い》きます。",
        "exVi": "Vì sức khỏe mỗi ngày tôi tự làm cơm hộp mang theo.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "辛《から》さが 苦手《にがて》なので、カレーを 少《すこ》し 甘め《あやめ》に 作《つく》ります。",
        "exVi": "Tôi ăn cay kém nên nấu cà ri hơi ngọt nhẹ một chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "大盛《おおも》りに したら ご飯《はん》が たくさん 入《はい》っていました。",
        "exVi": "Gọi suất lớn nên cơm nhiều đầy ắp.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-全部",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "Toàn bộ, tất cả",
        "ex": "美味《おい》しかったので 注文《ちゅうもん》した 料理《りょうり》を 全部《ぜんぶ》 食《た》べました。",
        "exVi": "Ngon quá nên tôi ăn sạch hết các món đã gọi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "食券《しょっけん》を 渡《わた》したら 5分《ごふん》で すぐ ラーメンが 出《で》てきました。",
        "exVi": "Vừa đưa phiếu ăn là chỉ 5 phút sau có mì ramen bưng ra ngay.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "休日《きゅうじつ》の カフェで コーヒーを 飲《の》みながら ゆっくり 話《はな》しました。",
        "exVi": "Ngày nghỉ chúng tôi vừa uống cà phê vừa trò chuyện thong thả.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "ランチタイムは 混《こ》むので 11時半《じゅういちじはん》ごろ 早《はや》く 店《みせ》に 入《はい》ります。",
        "exVi": "Giờ ăn trưa đông nên tầm 11 rưỡi tôi vào quán sớm.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l5v-一緒に",
        "jp": "一緒に",
        "reading": "いっしょに",
        "vi": "Cùng nhau, cùng",
        "ex": "よかったら 今夜《こんや》 みんなと 一緒《いっしょ》に 鍋《なべ》を 食《た》べませんか。",
        "exVi": "Nếu tiện tối nay cùng ăn lẩu với mọi người nhé?",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l5-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l5v-おすすめは何ですか",
        "jp": "おすすめは何ですか",
        "reading": "おすすめはなんですか",
        "vi": "món gợi ý / đặc sản là gì ạ",
        "ex": "すみません、今日《きょう》の おすすめは 何《なん》ですか。",
        "exVi": "Xin lỗi, hôm nay quán có món gì gợi ý ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-辛くしないでください",
        "jp": "辛くしないでください",
        "reading": "からくしないでください",
        "vi": "làm ơn đừng làm cay",
        "ex": "すみません、あまり 辛《から》くしないでください。",
        "exVi": "Xin lỗi, làm ơn đừng làm cay quá ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-アレルギーがあります",
        "jp": "アレルギーがあります",
        "reading": "アレルギーがあります",
        "vi": "tôi bị dị ứng",
        "ex": "えびの アレルギーが あります。",
        "exVi": "Tôi bị dị ứng với tôm.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-肉は食べられません",
        "jp": "肉は食べられません",
        "reading": "にくはたべられません",
        "vi": "tôi không ăn được thịt",
        "ex": "すみません、私《わたし》は 肉《にく》は 食《た》べられません。",
        "exVi": "Xin lỗi, tôi không ăn được thịt.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-持ち帰りできますか",
        "jp": "持ち帰りできますか",
        "reading": "もちかえりできますか",
        "vi": "có mang về được không",
        "ex": "すみません、この 弁当《べんとう》は 持《も》ち帰《かえ》りできますか。",
        "exVi": "Xin lỗi, món này có mang về được không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-予約したいです",
        "jp": "予約したいです",
        "reading": "よやくしたいです",
        "vi": "tôi muốn đặt bàn",
        "ex": "今晩《こんばん》、七時《しちじ》に 二人《ふたり》で 予約《よやく》したいです。",
        "exVi": "Tối nay 7 giờ tôi muốn đặt bàn cho 2 người.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-席はありますか",
        "jp": "席はありますか",
        "reading": "せきはありますか",
        "vi": "còn bàn trống không ạ",
        "ex": "すみません、今《いま》 席《せき》は ありますか。",
        "exVi": "Xin lỗi, bây giờ có bàn trống không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-お会計をお願いします",
        "jp": "お会計をお願いします",
        "reading": "おかいけいをおねがいします",
        "vi": "làm ơn tính tiền giúp tôi",
        "ex": "すみません、お会計《かいけい》を お願《ねが》いします。",
        "exVi": "Xin lỗi, cho tôi thanh toán ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-水をください",
        "jp": "水をください",
        "reading": "みずをください",
        "vi": "cho tôi xin nước lọc",
        "ex": "すみません、お水《みず》を ください。",
        "exVi": "Xin lỗi, cho tôi xin ly nước lọc.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l5v-何名様ですか",
        "jp": "何名様ですか",
        "reading": "なんめいさまですか",
        "vi": "quý khách đi mấy người ạ",
        "ex": "「いらっしゃいませ。何名様《なんめいさま》ですか。」",
        "exVi": "Xin chào, quý khách đi mấy người ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l5v-ご注文はお決まりですか",
        "jp": "ご注文はお決まりですか",
        "reading": "ごちゅうもんはおきまりですか",
        "vi": "quý khách đã chọn món xong chưa ạ",
        "ex": "「お待《ま》たせしました。ご注文《ちゅうもん》は お決《き》まりですか。」",
        "exVi": "Quý khách đã chọn món chưa ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l5v-少々お待ちください",
        "jp": "少々お待ちください",
        "reading": "しょうしょうおまちください",
        "vi": "Xin vui lòng đợi một chút",
        "ex": "注文《ちゅうもん》の 後《あと》、「お水《みず》を お持《も》ちします。少々《しょうしょう》 お待《ま》ちください」と 言《い》われました。",
        "exVi": "Gọi món xong nhân viên nói ‘Tôi mang nước ra ngay, xin vui lòng đợi chút’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l5v-お待たせしました",
        "jp": "お待たせしました",
        "reading": "おまたせしました",
        "vi": "xin lỗi đã để quý khách chờ lâu",
        "ex": "「お待《ま》たせしました。ラーメンです。」",
        "exVi": "Xin lỗi đã để quý khách chờ, mì ramen của quý khách đây ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l5v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "店《みせ》を 出《で》るとき 店主《てんしゅ》が 元気《げんき》に「ありがとうございました」と 見送《みおく》ってくれました。",
        "exVi": "Lúc bước ra khỏi quán chủ quán chào tiễn niềm nở ‘Xin cảm ơn quý khách’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l5-exp-phr-3",
        "jp": "別々に払ってもいいですか",
        "reading": "べつべつにはらってもいいですか",
        "vi": "Bọn tôi trả tiền riêng từng người được không?",
        "ex": "すみません、お会計《かいけい》は 別々《べつべつ》に 払《はら》ってもいいですか。",
        "exVi": "Xin lỗi, thanh toán tách riêng từng phần được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l5-exp-phr-4",
        "jp": "パクチー抜きでお願いします",
        "reading": "パクチーぬきでおねがいします",
        "vi": "Làm ơn bỏ rau mùi ra giúp tôi.",
        "ex": "すみません、これ パクチー抜《ぬ》きで お願《ねが》いします。",
        "exVi": "Xin lỗi, món này cho tôi không bỏ rau mùi ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l5v-exp-7",
        "isExpanded": true,
        "jp": "注文をお願いします",
        "reading": "ちゅうもんをおねがいします",
        "vi": "Cho tôi gọi món ạ",
        "ex": "メニューを 決《き》めたら「すみません、注文《ちゅうもん》を お願《ねが》いします」と 呼《よ》びます。",
        "exVi": "Chọn xong món thì giơ tay gọi ‘Xin lỗi, cho tôi gọi món ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l5v-exp-8",
        "isExpanded": true,
        "jp": "ごちそうさまでした",
        "reading": "ごちそうさまでした",
        "vi": "Cảm ơn vì bữa ăn ngon",
        "ex": "食事《しょくじ》が 終《お》わったら「ごちそうさまでした」と 言《い》って 出《で》ます。",
        "exVi": "Ăn xong tôi nói ‘Cảm ơn vì bữa ăn ngon ạ’ rồi rời quán.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l5v-exp-9",
        "isExpanded": true,
        "jp": "別々でお願いします",
        "reading": "べつべつでおねがいします",
        "vi": "Tính tiền riêng từng người giúp tôi ạ",
        "ex": "友達《ともだち》と 払《はら》うときは レジで「別々《べつべつ》で お願《ねが》いします」と 言《い》います。",
        "exVi": "Đi ăn cùng bạn lúc trả tiền tôi nói ‘Tính riêng giúp chúng tôi ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l5-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l5v-gohan",
        "jp": "ご飯",
        "reading": "ごはん",
        "vi": "cơm / bữa ăn",
        "ex": "ご飯《はん》を 食《た》べます。",
        "exVi": "Tôi ăn cơm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-karee",
        "jp": "カレー",
        "reading": "カレー",
        "vi": "cà ri",
        "ex": "カレーは 辛《から》いです。",
        "exVi": "Cà ri thì cay.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-teishoku",
        "jp": "定食",
        "reading": "ていしょく",
        "vi": "suất ăn định sẵn (cơm suất)",
        "ex": "今日《きょう》の 定食《ていしょく》は 魚《さかな》です。",
        "exVi": "Suất ăn hôm nay là cá.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-keeki",
        "jp": "ケーキ",
        "reading": "ケーキ",
        "vi": "bánh ngọt / bánh kem",
        "ex": "ケーキは 甘《あま》いです。",
        "exVi": "Bánh ngọt thì ngọt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-jagaimo",
        "jp": "じゃがいも",
        "reading": "じゃがいも",
        "vi": "khoai tây",
        "ex": "じゃがいもを 煮《に》ます。",
        "exVi": "Tôi ninh khoai tây.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-ninjin",
        "jp": "にんじん",
        "reading": "にんじん",
        "vi": "cà rốt",
        "ex": "にんじんを 切《き》ります。",
        "exVi": "Tôi cắt cà rốt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-tamanegi",
        "jp": "たまねぎ",
        "reading": "たまねぎ",
        "vi": "hành tây",
        "ex": "たまねぎを カレーに 入《い》れます。",
        "exVi": "Tôi cho hành tây vào cà ri.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-koucha",
        "jp": "紅茶",
        "reading": "こうちゃ",
        "vi": "trà đen / hồng trà",
        "ex": "紅茶《こうちゃ》は 熱《あつ》いです。",
        "exVi": "Hồng trà thì nóng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-juusu",
        "jp": "ジュース",
        "reading": "ジュース",
        "vi": "nước ép / nước trái cây",
        "ex": "ジュースは 冷《つめ》たいです。",
        "exVi": "Nước ép thì lạnh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-suupu",
        "jp": "スープ",
        "reading": "スープ",
        "vi": "súp (kiểu Tây)",
        "ex": "スープは 熱《あつ》いです。",
        "exVi": "Súp thì nóng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-osake",
        "jp": "お酒",
        "reading": "おさけ",
        "vi": "rượu (nói chung)",
        "ex": "お酒《さけ》は ぜんぜん 飲《の》みません。",
        "exVi": "Tôi hoàn toàn không uống rượu.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-suki",
        "jp": "好き",
        "reading": "すき",
        "vi": "thích",
        "ex": "私《わたし》は 寿司《すし》が 好《す》きです。",
        "exVi": "Tôi thích sushi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-supuun",
        "jp": "スプーン",
        "reading": "スプーン",
        "vi": "thìa / muỗng",
        "ex": "スプーンで スープを 飲《の》みます。",
        "exVi": "Tôi ăn súp bằng thìa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-fooku",
        "jp": "フォーク",
        "reading": "フォーク",
        "vi": "nĩa / dĩa ăn",
        "ex": "フォークで ケーキを 食《た》べます。",
        "exVi": "Tôi ăn bánh bằng nĩa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l5v-osara",
        "jp": "お皿",
        "reading": "おさら",
        "vi": "đĩa (đựng thức ăn)",
        "ex": "お皿《さら》に サラダが あります。",
        "exVi": "Trên đĩa có salad.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l5vb-食べる",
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
    "id": "l5vb-飲む",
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
    "id": "l5vb-tsukuru",
    "jp": "作る",
    "reading": "つくる",
    "group": "I",
    "vi": "làm / nấu / tạo ra",
    "masu": "作ります",
    "te": "作って",
    "particle": "[Món / tài khoản] を 作る",
    "structure": "[Cái gì] を 作ります",
    "usage": "Nấu món ăn, mở tài khoản ngân hàng hoặc làm tài liệu.",
    "ex": "日曜日《にちようび》は 家《いえ》で カレーを 作《つく》ります。",
    "exVi": "Chủ nhật tôi tự nấu cà ri ở nhà.",
    "useCases": [
      {
        "label": "Nấu món ăn",
        "phrase": "朝ご飯を作る",
        "meaning": "Chế biến bữa ăn từ nguyên liệu.",
        "ex": "今日《きょう》の お弁当《べんとう》は 自分《じぶん》で 作《つく》りました。",
        "exVi": "Hộp cơm hôm nay tôi tự nấu đấy."
      },
      {
        "label": "Mở tài khoản / làm thẻ",
        "phrase": "銀行口座を作る",
        "meaning": "Tạo tài khoản hoặc thẻ mới.",
        "ex": "アルバイトの ために 銀行《ぎんこう》 口座《こうざ》を 作《つく》りたいです。",
        "exVi": "Tôi muốn mở tài khoản ngân hàng để nhận lương làm thêm."
      },
      {
        "label": "Lên kế hoạch / tạo quy định",
        "phrase": "予定を作る",
        "meaning": "Lập danh sách công việc hay lịch trình.",
        "ex": "旅行《りょこう》の 前《まえ》に 細《こま》かい スケジュールを 作《つく》りました。",
        "exVi": "Trước chuyến đi tôi đã lập lịch trình chi tiết."
      }
    ]
  },
  {
    "id": "l5vb-kiru",
    "jp": "切る",
    "reading": "きる",
    "group": "I",
    "vi": "cắt / thái",
    "masu": "切ります",
    "te": "切って",
    "particle": "[Nguyên liệu] を [Dụng cụ] で 切る",
    "structure": "[Cái gì] を 切ります",
    "usage": "Nhóm I ngoại lệ (đuôi る nhưng chia nhóm I): きります / きって.",
    "ex": "包丁《ほうちょう》で 野菜《やさい》を 小《ちい》さく 切《き》ります。",
    "exVi": "Tôi thái nhỏ rau củ bằng dao bếp.",
    "useCases": [
      {
        "label": "Thái nguyên liệu nấu ăn",
        "phrase": "肉を切る",
        "meaning": "Cắt thịt, cá, rau củ khi nấu bếp.",
        "ex": "たまねぎと にんじんを ちょうど いい 大《おお》きさに 切《き》ります。",
        "exVi": "Thái hành tây và cà rốt thành miếng vừa ăn."
      },
      {
        "label": "Cắt giấy / mở gói",
        "phrase": "はさみで切る",
        "meaning": "Dùng kéo cắt dây buộc hay mở bao bì.",
        "ex": "はさみで 小包《こづつみ》の テープを 切《き》りました。",
        "exVi": "Tôi dùng kéo cắt băng dính gói hàng."
      },
      {
        "label": "Tắt / ngắt kết nối",
        "phrase": "電話を切る",
        "meaning": "Cúp máy điện thoại hoặc tắt công tắc.",
        "ex": "話《はな》しが 終《お》わったら 「失礼《しつれい》します」と 言《い》って 電話《でんわ》を 切《き》ります。",
        "exVi": "Nói xong thì chào lịch sự rồi cúp máy."
      }
    ]
  },
  {
    "id": "l5vb-yaku",
    "jp": "焼く",
    "reading": "やく",
    "group": "I",
    "vi": "nướng / rán / chiên áp chảo",
    "masu": "焼きます",
    "te": "焼いて",
    "particle": "[Thịt / cá / bánh] を 焼く",
    "structure": "[Đồ ăn] を 焼きます",
    "usage": "Nướng bánh, nướng thịt hoặc áp chảo cá/trứng. Nhóm I: やいて.",
    "ex": "朝《あさ》 フライパンで 卵《たまご》と パンを 焼《や》きます。",
    "exVi": "Buổi sáng tôi chiên trứng và nướng bánh mì bằng chảo.",
    "useCases": [
      {
        "label": "Nướng cá / thịt",
        "phrase": "魚を焼く",
        "meaning": "Làm chín món ăn trên bếp lửa hoặc lò.",
        "ex": "塩《しお》を 少《すこ》し ふってから 魚《さかな》を 焼《や》きます。",
        "exVi": "Rắc chút muối rồi nướng cá."
      },
      {
        "label": "Nướng bánh mì",
        "phrase": "パンを焼く",
        "meaning": "Nướng giòn bánh mì vào bữa sáng.",
        "ex": "トースターで パンを こんがり 焼《や》きました。",
        "exVi": "Tôi đã nướng bánh mì vàng giòn bằng lò nướng."
      },
      {
        "label": "Không làm cháy",
        "phrase": "焦がさないように焼く",
        "meaning": "Chú ý độ lửa vừa phải.",
        "ex": "弱《よわ》い 火《ひ》で ゆっくり 肉《にく》を 焼《や》いてください。",
        "exVi": "Hãy nướng thịt từ từ bằng lửa nhỏ."
      }
    ]
  },
  {
    "id": "l5vb-niru",
    "jp": "煮る",
    "reading": "にる",
    "group": "II",
    "vi": "ninh / kho / luộc",
    "masu": "煮ます",
    "te": "煮て",
    "particle": "[Nguyên liệu] を 煮る",
    "structure": "[Cái gì] を 煮ます",
    "usage": "Nhóm II đặc biệt (đuôi にる): にます / にて. Nấu chín với nhiều nước/nước dùng.",
    "ex": "野菜《やさい》が 柔《やわ》らかくなるまで よく 煮《に》ます。",
    "exVi": "Ninh kỹ cho đến khi rau củ mềm ra.",
    "useCases": [
      {
        "label": "Nấu canh / kho thịt",
        "phrase": "肉じゃがを煮る",
        "meaning": "Kho hoặc nấu các món súp, hầm.",
        "ex": "醤油《しょうゆ》と 砂糖《さとう》を 入《い》れて 魚《さかな》を 煮《に》ました。",
        "exVi": "Cho nước tương và đường vào kho cá."
      },
      {
        "label": "Nấu cà ri / súp",
        "phrase": "カレーを煮る",
        "meaning": "Đun sôi nhẹ cho ngấm gia vị.",
        "ex": "弱火《よわび》で 二十分《にじゅっぷん》ぐらい ゆっくり 煮《に》ます。",
        "exVi": "Đun nhỏ lửa hầm khoảng 20 phút."
      },
      {
        "label": "Luộc sôi nước dùng",
        "phrase": "お湯で煮る",
        "meaning": "Làm chín thực phẩm trong nước sôi.",
        "ex": "じゃがいもを 鍋《なべ》で 煮《に》て 潰《つぶ》します。",
        "exVi": "Luộc khoai tây trong nồi rồi nghiền ra."
      }
    ]
  },
  {
    "id": "l5vb-炒める",
    "jp": "炒める",
    "reading": "いためる",
    "group": "II",
    "vi": "xào",
    "masu": "炒めます",
    "te": "炒めて",
    "particle": "[Rau / thịt] を 油で 炒める",
    "structure": "[Nguyên liệu] を 炒めます",
    "usage": "Nấu chín nhanh bằng chảo với ít dầu ăn.",
    "ex": "フライパンに 油《あぶら》を ひいて 野菜《やさい》を 炒《いた》めます。",
    "exVi": "Cho dầu vào chảo rồi xào rau củ.",
    "useCases": [
      {
        "label": "Xào rau củ / thịt",
        "phrase": "肉と野菜を炒める",
        "meaning": "Đảo đều trên lửa lớn cho chín.",
        "ex": "先《さき》に にんにくを 炒《いた》めて いい 香《かお》りを 出《だ》します。",
        "exVi": "Phi thơm tỏi trước cho dậy mùi."
      },
      {
        "label": "Xào cơm / mì",
        "phrase": "焼きそばを炒める",
        "meaning": "Chế biến các món mì xào, cơm chiên.",
        "ex": "麺《めん》と キャベツを 一緒《いっしょ》に 炒《いた》めます。",
        "exVi": "Xào mì cùng với bắp cải."
      },
      {
        "label": "Xào trước khi hầm",
        "phrase": "炒めてから煮る",
        "meaning": "Bước nấu ăn phổ biến khi nấu cà ri.",
        "ex": "たまねぎを よく 炒《いた》めてから 水《みず》を 入《い》れます。",
        "exVi": "Xào kỹ hành tây rồi mới đổ nước vào."
      }
    ]
  },
  {
    "id": "l5vb-mazeru",
    "jp": "混ぜる",
    "reading": "まぜる",
    "group": "II",
    "vi": "trộn / khuấy đều",
    "masu": "混ぜます",
    "te": "混ぜて",
    "particle": "[A] と [B] を 混ぜる",
    "structure": "[Cái gì] を 混ぜます",
    "usage": "Trộn nhiều nguyên liệu hoặc gia vị lại với nhau.",
    "ex": "塩《しお》と 砂糖《さとう》を よく 混《ま》ぜます。",
    "exVi": "Trộn đều muối và đường với nhau.",
    "useCases": [
      {
        "label": "Trộn salad / gia vị",
        "phrase": "サラダを混ぜる",
        "meaning": "Đảo đều nguyên liệu với nước sốt.",
        "ex": "ドレッシングを かけて 野菜《やさい》を 軽《かる》く 混《ま》ぜます。",
        "exVi": "Rưới nước sốt rồi trộn nhẹ rau salad."
      },
      {
        "label": "Khuấy cà phê / súp",
        "phrase": "スプーンで混ぜる",
        "meaning": "Khuấy tan đường hoặc sữa.",
        "ex": "砂糖《さとう》が 溶《と》けるまで スプーンで 混《ま》ぜてください。",
        "exVi": "Hãy khuấy bằng thìa cho đến khi tan đường."
      },
      {
        "label": "Không trộn lẫn rác",
        "phrase": "ゴミを混ぜない",
        "meaning": "Nhắc nhở phân loại riêng từng loại rác.",
        "ex": "プラスチックと 紙《かみ》を 混《ま》ぜて 捨《す》ててはいけません。",
        "exVi": "Không được trộn lẫn nhựa và giấy khi vứt."
      }
    ]
  },
  {
    "id": "l5vb-ireru",
    "jp": "入れる",
    "reading": "いれる",
    "group": "II",
    "vi": "cho vào / bỏ vào",
    "masu": "入れます",
    "te": "入れて",
    "particle": "[Vật] を [Nơi] に 入れる",
    "structure": "[Vật] を [Chỗ] に 入れます",
    "usage": "Tha động từ nhóm II: đặt hoặc bỏ thứ gì vào bên trong.",
    "ex": "買《か》った パンを 袋《ふくろ》に 入《い》れます。",
    "exVi": "Tôi bỏ bánh mì đã mua vào túi.",
    "useCases": [
      {
        "label": "Bỏ đồ vào túi / cặp",
        "phrase": "袋に入れる",
        "meaning": "Đặt hàng hóa vào túi đựng hoặc ba lô.",
        "ex": "店員《てんいん》さんが お弁当《べんとう》を 袋《ふくろ》に 入《い》れてくれます。",
        "exVi": "Nhân viên bỏ hộp cơm vào túi giúp."
      },
      {
        "label": "Nêm gia vị / pha đồ uống",
        "phrase": "砂糖を入れる",
        "meaning": "Cho nguyên liệu hoặc gia vị vào món ăn/đồ uống.",
        "ex": "コーヒーに 牛乳《ぎゅうにゅう》と 砂糖《さとう》を 入《い》れます。",
        "exVi": "Cho sữa và đường vào cà phê."
      },
      {
        "label": "Bật công tắc / nạp tiền",
        "phrase": "カードを入れる",
        "meaning": "Đút thẻ vào máy ATM hay cắm điện.",
        "ex": "ATMに キャッシュカードを 入《い》れて お金《かね》を 下《お》ろします。",
        "exVi": "Đút thẻ ATM vào máy để rút tiền."
      }
    ]
  },
  {
    "id": "l5vb-chuumonsuru",
    "jp": "注文する",
    "reading": "ちゅうもんする",
    "group": "III",
    "vi": "gọi món / đặt hàng",
    "masu": "注文します",
    "te": "注文して",
    "particle": "[Món / hàng] を 注文する",
    "structure": "[Cái gì] を 注文します",
    "usage": "Gọi đồ ăn tại quán hoặc đặt mua hàng qua mạng.",
    "ex": "メニューを 見《み》て ラーメンを 一《ひと》つ 注文《ちゅうもん》します。",
    "exVi": "Xem thực đơn và gọi một tô ramen.",
    "useCases": [
      {
        "label": "Gọi món ở nhà hàng",
        "phrase": "料理を注文する",
        "meaning": "Nói với nhân viên món muốn ăn.",
        "ex": "店員《てんいん》さんを 呼《よ》んで お寿司《すし》を 注文《ちゅうもん》しました。",
        "exVi": "Tôi gọi nhân viên để đặt món sushi."
      },
      {
        "label": "Đặt hàng online",
        "phrase": "ネットで注文する",
        "meaning": "Mua đồ trực tuyến giao về nhà.",
        "ex": "在庫《ざいこ》が なかったので 店《みせ》で 注文《ちゅうもん》しました。",
        "exVi": "Vì hết hàng sẵn nên tôi đặt hàng tại cửa hàng."
      },
      {
        "label": "Chọn thêm đồ uống",
        "phrase": "飲み物を注文する",
        "meaning": "Gọi thêm món trong bữa ăn.",
        "ex": "食後《しょくご》に ホットコーヒーを 注文《ちゅうもん》しましょうか。",
        "exVi": "Sau bữa ăn mình gọi thêm cà phê nóng nhé."
      }
    ]
  },
  {
    "id": "l5vb-予約する",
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
    "id": "l5vb-払う",
    "jp": "払う",
    "reading": "はらう",
    "group": "I",
    "vi": "trả tiền / thanh toán",
    "masu": "払います",
    "te": "払って",
    "particle": "[Tiền] を [Cách] で 払う",
    "structure": "[Số tiền] を [Tiền mặt / Thẻ] で 払います",
    "usage": "Số tiền đi với を, phương thức trả đi với で.",
    "ex": "レジで 現金《げんきん》で 払《はら》います。",
    "exVi": "Tôi trả bằng tiền mặt tại quầy.",
    "useCases": [
      {
        "label": "Trả bằng tiền mặt / thẻ",
        "phrase": "カードで払う",
        "meaning": "Chọn hình thức thanh toán.",
        "ex": "すみません、カードで 払《はら》えますか。",
        "exVi": "Xin lỗi, có trả bằng thẻ được không ạ?"
      },
      {
        "label": "Đóng hóa đơn định kỳ",
        "phrase": "家賃を払う",
        "meaning": "Thanh toán tiền nhà, điện nước hằng tháng.",
        "ex": "毎月《まいつき》 銀行《ぎんこう》から 家賃《やちん》を 払《はら》います。",
        "exVi": "Hằng tháng tôi trả tiền nhà qua ngân hàng."
      },
      {
        "label": "Thanh toán trước",
        "phrase": "先に払う",
        "meaning": "Trả tiền trước khi nhận hàng/dịch vụ.",
        "ex": "券売機《けんばいき》で 先《さき》に 料金《りょうきん》を 払《はら》ってください。",
        "exVi": "Vui lòng trả tiền trước ở máy bán vé."
      }
    ]
  },
  {
    "id": "l5vb-選ぶ",
    "jp": "選ぶ",
    "reading": "えらぶ",
    "group": "I",
    "vi": "chọn / lựa chọn",
    "masu": "選びます",
    "te": "選んで",
    "particle": "[Cái gì] を [Từ đâu] から 選ぶ",
    "structure": "[Cái gì] を 選びます",
    "usage": "Nhóm I đuôi ぶ đổi thành んで ở thể て.",
    "ex": "棚《たな》から 好《す》きな パンを 選《えら》びます。",
    "exVi": "Tôi chọn bánh mì yêu thích từ kệ hàng.",
    "useCases": [
      {
        "label": "Chọn món ăn / đồ",
        "phrase": "メニューから選ぶ",
        "meaning": "Lựa món trong thực đơn hay kệ hàng.",
        "ex": "今日《きょう》の 昼《ひる》ご飯《はん》は 棚《たな》から 選《えら》びます。",
        "exVi": "Bữa trưa hôm nay tôi chọn trên kệ."
      },
      {
        "label": "Chọn cỡ / màu",
        "phrase": "色とサイズを選ぶ",
        "meaning": "Chọn kích thước hay màu sắc phù hợp.",
        "ex": "試着《しちゃく》してから 一番《いちばん》 いい 色《いろ》を 選《えら》びました。",
        "exVi": "Thử xong tôi đã chọn màu ưng nhất."
      },
      {
        "label": "Chọn nghề / lộ trình",
        "phrase": "将来を選ぶ",
        "meaning": "Lựa chọn kế hoạch hoặc công việc tương lai.",
        "ex": "自分《じぶん》の 目標《もくひょう》に 合《あ》う 道《みち》を 選《えら》びます。",
        "exVi": "Tôi chọn con đường phù hợp với mục tiêu."
      }
    ]
  },
  {
    "id": "l5vb-勧める",
    "jp": "勧める",
    "reading": "すすめる",
    "group": "II",
    "vi": "gợi ý / khuyên / mời",
    "masu": "勧めます",
    "te": "勧めて",
    "particle": "[Ai] に [Món / việc] を 勧める",
    "structure": "[Ai] に [Cái gì] を 勧めます",
    "usage": "Giới thiệu món ngon hoặc khuyên ai đó làm việc tốt.",
    "ex": "店員《てんいん》さんが 今日《きょう》の おすすめを 勧《すす》めてくれました。",
    "exVi": "Nhân viên đã gợi ý cho tôi món đặc sản hôm nay.",
    "useCases": [
      {
        "label": "Gợi ý món ăn ngon",
        "phrase": "人気メニューを勧める",
        "meaning": "Giới thiệu món ăn nổi tiếng cho bạn.",
        "ex": "友達《ともだち》に 辛《から》くない 定食《ていしょく》を 勧《すす》めました。",
        "exVi": "Tôi gợi ý suất cơm không cay cho bạn."
      },
      {
        "label": "Giới thiệu sản phẩm phù hợp",
        "phrase": "サイズを勧める",
        "meaning": "Nhân viên tư vấn chọn đồ cho khách.",
        "ex": "店員《てんいん》に 軽《かる》い コートを 勧《すす》められました。",
        "exVi": "Tôi được nhân viên gợi ý chiếc áo khoác nhẹ."
      },
      {
        "label": "Khuyên nên đi khám/học",
        "phrase": "病院を勧める",
        "meaning": "Khuyên bạn làm điều có ích.",
        "ex": "咳《せき》が 続《つづ》くので 友達《ともだち》に 病院《びょういん》を 勧《すす》めました。",
        "exVi": "Thấy bạn ho mãi nên tôi khuyên đi bệnh viện."
      }
    ]
  },
  {
    "id": "l5vb-味わう",
    "jp": "味わう",
    "reading": "あじわう",
    "group": "I",
    "vi": "thưởng thức / nếm trải",
    "masu": "味わいます",
    "te": "味わって",
    "particle": "[Món / hương vị] を 味わう",
    "structure": "[Cái gì] を 味わいます",
    "usage": "Thưởng thức kỹ hương vị món ăn hoặc cảm nhận trải nghiệm.",
    "ex": "日本《にほん》の 伝統《でんとう》 料理《りょうり》を ゆっくり 味《あじ》わいます。",
    "exVi": "Tôi thong thả thưởng thức món ăn truyền thống Nhật Bản.",
    "useCases": [
      {
        "label": "Thưởng thức vị ngon",
        "phrase": "味を味わう",
        "meaning": "Ăn chậm để cảm nhận vị ngọt, thơm.",
        "ex": "季節《きせつ》の 果物《くだもの》の 甘《あま》さを 味《あじ》わいました。",
        "exVi": "Tôi đã thưởng thức vị ngọt của trái cây theo mùa."
      },
      {
        "label": "Trải nghiệm không khí",
        "phrase": "雰囲気を味わう",
        "meaning": "Cảm nhận nét văn hóa, lễ hội.",
        "ex": "温泉《おんせん》 旅館《りょかん》で 日本《にほん》の 良《よ》さを 味《あじ》わいます。",
        "exVi": "Cảm nhận nét đẹp Nhật Bản tại lữ quán suối nước nóng."
      },
      {
        "label": "Nếm thử món mới",
        "phrase": "初めて味わう",
        "meaning": "Lần đầu được thưởng thức đặc sản.",
        "ex": "旅行《りょこう》先《さき》で 新鮮《しんせん》な 海《うみ》の 幸《さち》を 味《あじ》わいました。",
        "exVi": "Tại nơi du lịch tôi được thưởng thức hải sản tươi ngon."
      }
    ]
  },
  {
    "id": "l5vb-残す",
    "jp": "残す",
    "reading": "のこす",
    "group": "I",
    "vi": "để thừa / để lại",
    "masu": "残します",
    "te": "残して",
    "particle": "[Đồ ăn / tiền] を 残す",
    "structure": "[Cái gì] を 残します",
    "usage": "Ăn không hết để lại đồ thừa, hoặc để lại lời nhắn/kỷ niệm.",
    "ex": "苦手《にがて》な 野菜《やさい》を 少《すこ》し 残《のこ》してしまいました。",
    "exVi": "Tôi lỡ để thừa một ít rau không thích ăn.",
    "useCases": [
      {
        "label": "Ăn thừa đồ ăn",
        "phrase": "ご飯を残す",
        "meaning": "Cố gắng ăn hết tránh lãng phí.",
        "ex": "お腹《なか》が いっぱいで パンを 半分《はんぶん》 残《のこ》しました。",
        "exVi": "No quá nên tôi để lại nửa cái bánh mì."
      },
      {
        "label": "Để lại lời nhắn / ghi chú",
        "phrase": "メモを残す",
        "meaning": "Viết lại tin nhắn cho người sau đọc.",
        "ex": "机《つくえ》の 上《うえ》に 連絡《れんらく》の メモを 残《のこ》しました。",
        "exVi": "Tôi để lại mẩu giấy nhắn trên bàn."
      },
      {
        "label": "Để dành tiền tiết kiệm",
        "phrase": "お金を残す",
        "meaning": "Giữ lại một phần tiền cho kế hoạch sau.",
        "ex": "毎月《まいつき》 給料《きゅうりょう》から 三万円《さんまんえん》 残《のこ》しています。",
        "exVi": "Mỗi tháng tôi để dành lại 3 vạn yên từ tiền lương."
      }
    ]
  },
  {
    "id": "l5vb-持ち帰る",
    "jp": "持ち帰る",
    "reading": "もちかえる",
    "group": "I",
    "vi": "mang về",
    "masu": "持ち帰ります",
    "te": "持ち帰って",
    "particle": "[Đồ ăn / vật] を 持ち帰る",
    "structure": "[Cái gì] を 持ち帰ります",
    "usage": "Mua đồ ăn mang về nhà (take-out) hoặc mang đồ thừa về.",
    "ex": "レストランで 注文《ちゅうもん》した ピザを 持《も》ち帰《かえ》ります。",
    "exVi": "Tôi mua mang về chiếc pizza đặt ở nhà hàng.",
    "useCases": [
      {
        "label": "Mua đồ ăn mang về",
        "phrase": "弁当を持ち帰る",
        "meaning": "Chọn hình thức mang đi thay vì ăn tại quán.",
        "ex": "時間《じかん》が ないので お店《みせ》で 食《た》べずに 持《も》ち帰《かえ》ります。",
        "exVi": "Vì không có thời gian nên tôi không ăn tại quán mà mang về."
      },
      {
        "label": "Mang rác của mình về",
        "phrase": "ゴミを持ち帰る",
        "meaning": "Quy tắc lịch sự khi đi dã ngoại/du lịch.",
        "ex": "公園《こうえん》で 出《で》た ゴミは 自分《じぶん》で 持《も》ち帰《かえ》りましょう。",
        "exVi": "Rác thải ở công viên hãy tự mang về."
      },
      {
        "label": "Mang tài liệu về xem",
        "phrase": "資料を持ち帰る",
        "meaning": "Đem tài liệu hướng dẫn về nhà đọc thêm.",
        "ex": "説明会《せつめいかい》の パンフレットを 家《いえ》へ 持《も》ち帰《かえ》りました。",
        "exVi": "Tôi mang tờ rơi của buổi hướng dẫn về nhà."
      }
    ]
  },
  {
    "id": "l5vb-配達する",
    "jp": "配達する",
    "reading": "はいたつする",
    "group": "III",
    "vi": "giao hàng / phát thư",
    "masu": "配達します",
    "te": "配達して",
    "particle": "[Bưu phẩm / đồ ăn] を [Nơi] へ 配達する",
    "structure": "[Cái gì] を 配達します",
    "usage": "Đưa hàng hóa, thức ăn hay thư từ đến tận nhà người nhận.",
    "ex": "雨《あめ》の 日《ひ》は お弁当《べんとう》を 家《いえ》まで 配達《はいたつ》してもらいます。",
    "exVi": "Ngày mưa tôi nhờ giao cơm hộp đến tận nhà.",
    "useCases": [
      {
        "label": "Giao đồ ăn tận nơi",
        "phrase": "料理を配達する",
        "meaning": "Dịch vụ giao hàng của quán ăn/konbini.",
        "ex": "夜《よる》 九時《くじ》まで ピザを 配達《はいたつ》してくれます。",
        "exVi": "Quán giao pizza đến tận 9 giờ tối."
      },
      {
        "label": "Bưu điện phát bưu kiện",
        "phrase": "小包を配達する",
        "meaning": "Nhân viên giao nhận chuyển kiện hàng.",
        "ex": "郵便局《ゆうびんきょく》の 人《ひと》が 午前中《ごぜんちゅう》に 荷物《にもつ》を 配達《はいたつ》しました。",
        "exVi": "Nhân viên bưu điện đã giao hàng vào buổi sáng."
      },
      {
        "label": "Chọn khung giờ giao hàng",
        "phrase": "夕方に配達してもらう",
        "meaning": "Đặt lịch giao hàng vào lúc có mặt ở nhà.",
        "ex": "留守《るす》に ならないように 夕方《ゆうがた》に 配達《はいたつ》を 頼《たの》みます。",
        "exVi": "Tôi hẹn giao buổi chiều để khỏi lỡ hàng."
      }
    ]
  },
  {
    "id": "l5vb-arau",
    "jp": "洗う",
    "reading": "あらう",
    "group": "I",
    "vi": "rửa / giặt",
    "masu": "洗います",
    "te": "洗って",
    "particle": "[Tay / bát / rau] を 洗う",
    "structure": "[Cái gì] を 洗います",
    "usage": "Rửa tay, rửa bát đĩa, rửa rau củ. Nhóm I đuôi う → って: あらって.",
    "ex": "料理《りょうり》の 前《まえ》に 石鹸《せっけん》で 手《て》を 洗《あら》います。",
    "exVi": "Trước khi nấu ăn tôi rửa tay bằng xà phòng.",
    "useCases": [
      {
        "label": "Rửa tay giữ vệ sinh",
        "phrase": "手を洗う",
        "meaning": "Thói quen trước khi ăn hoặc khi từ ngoài về.",
        "ex": "外《そと》から 帰《かえ》ったら すぐ 手《て》を 洗《あら》います。",
        "exVi": "Từ ngoài về là tôi rửa tay ngay."
      },
      {
        "label": "Rửa bát ở chỗ làm thêm",
        "phrase": "お皿を洗う",
        "meaning": "Công việc ở khu rửa chén của quán ăn.",
        "ex": "アルバイトで 汚《よご》れた お皿《さら》や コップを 洗《あら》います。",
        "exVi": "Ở chỗ làm thêm tôi rửa đĩa và cốc bẩn."
      },
      {
        "label": "Rửa sạch rau quả",
        "phrase": "水で野菜を洗う",
        "meaning": "Sơ chế nguyên liệu nấu ăn.",
        "ex": "りんごを 水《みず》で きれいに 洗《あら》ってから 食《た》べます。",
        "exVi": "Rửa sạch táo bằng nước rồi mới ăn."
      }
    ]
  },
  {
    "id": "l5vb-片付ける",
    "jp": "片付ける",
    "reading": "かたづける",
    "group": "II",
    "vi": "dọn dẹp / cất gọn",
    "masu": "片付けます",
    "te": "片付けて",
    "particle": "[Đồ bừa / phòng] を 片付ける",
    "structure": "[Cái gì] を 片付けます",
    "usage": "Thu dọn, sắp xếp đồ đạc gọn gàng ngăn nắp.",
    "ex": "食《た》べ 終《お》わったら テーブルを 片付《かたづ》けます。",
    "exVi": "Ăn xong tôi dọn gọn bàn ăn.",
    "useCases": [
      {
        "label": "Dọn bàn / thu bát đĩa",
        "phrase": "皿を片付ける",
        "meaning": "Thu dọn sau khi ăn uống hoặc nấu nướng.",
        "ex": "食事《しょくじ》の あと みんなでお皿《さら》を 片付《かたづ》けました。",
        "exVi": "Sau bữa ăn mọi người cùng dọn bát đĩa."
      },
      {
        "label": "Sắp xếp đồ đạc gọn gàng",
        "phrase": "部屋を片付ける",
        "meaning": "Thu xếp phòng ốc, hành lý sau khi chuyển nhà.",
        "ex": "引《ひ》っ越《こ》しの 荷物《にもつ》を 一日《いちにち》で 片付《かたづ》けました。",
        "exVi": "Tôi đã dọn gọn đồ chuyển nhà trong một ngày."
      },
      {
        "label": "Giải quyết xong việc",
        "phrase": "仕事を片付ける",
        "meaning": "Xử lý cho xong công việc còn tồn.",
        "ex": "夕方《ゆうがた》までに 書類《しょるい》を 全部《ぜんぶ》 片付《かたづ》けます。",
        "exVi": "Tôi xử lý xong hết giấy tờ trước chiều tối."
      }
    ]
  },
  {
    "id": "l5-exp-vb-warikan",
    "jp": "分ける",
    "reading": "わける",
    "group": "II",
    "particle": "[Cái gì] を 分ける",
    "structure": "[Món / hóa đơn] を 分けます",
    "masu": "分けます",
    "te": "分けて",
    "usage": "Chia phần đồ ăn cho mọi người hoặc chia hóa đơn trả riêng.",
    "vi": "chia phần / tách ra",
    "ex": "大《おお》きい ピザを みんなで 分《わ》けて 食《た》べます。",
    "exVi": "Cả nhóm chia nhau ăn chiếc pizza lớn.",
    "useCases": [
      {
        "label": "Chia đồ ăn",
        "phrase": "みんなで分ける",
        "meaning": "Chia món ăn thành nhiều phần nhỏ.",
        "ex": "この 唐揚《からあ》げを 三人《さんにん》で 分《わ》けましょう。",
        "exVi": "Mình chia đĩa gà rán này cho 3 người nhé."
      },
      {
        "label": "Tách tiền thanh toán",
        "phrase": "お会計を分ける",
        "meaning": "Trả tiền riêng từng người ở quầy.",
        "ex": "レジで お会計《かいけい》を 別々《べつべつ》に 分《わ》けられますか。",
        "exVi": "Ở quầy có tách hóa đơn riêng được không ạ?"
      },
      {
        "label": "Chia đũa / đĩa",
        "phrase": "お皿に分ける",
        "meaning": "Gắp thức ăn ra đĩa nhỏ cá nhân.",
        "ex": "取《と》り皿《ざら》に 料理《りょうり》を 分《わ》けてあげました。",
        "exVi": "Tôi đã chia thức ăn ra đĩa nhỏ cho mọi người."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "料",
    "on": "リョウ",
    "kun": "—",
    "vi": "LIỆU",
    "compounds": [
      {
        "jp": "料理",
        "reading": "りょうり",
        "vi": "món ăn, nấu ăn",
        "inLesson": true
      },
      {
        "jp": "無料",
        "reading": "むりょう",
        "vi": "miễn phí",
        "inLesson": true
      },
      {
        "jp": "給料",
        "reading": "きゅうりょう",
        "vi": "tiền lương",
        "inLesson": true
      }
    ]
  },
  {
    "char": "理",
    "on": "リ",
    "kun": "—",
    "vi": "LÝ",
    "compounds": [
      {
        "jp": "料理",
        "reading": "りょうり",
        "vi": "nấu ăn",
        "inLesson": true
      },
      {
        "jp": "地理",
        "reading": "ちり",
        "vi": "địa lý",
        "inLesson": true
      },
      {
        "jp": "理由",
        "reading": "りゆう",
        "vi": "lý do",
        "inLesson": true
      }
    ]
  },
  {
    "char": "朝",
    "on": "チョウ",
    "kun": "あさ",
    "vi": "TRIỀU",
    "compounds": [
      {
        "jp": "朝",
        "reading": "あさ",
        "vi": "buổi sáng",
        "inLesson": true
      },
      {
        "jp": "朝食",
        "reading": "ちょうしょく",
        "vi": "bữa sáng",
        "inLesson": true
      },
      {
        "jp": "今朝",
        "reading": "けさ",
        "vi": "sáng nay",
        "inLesson": true
      }
    ]
  },
  {
    "char": "昼",
    "on": "チュウ",
    "kun": "ひる",
    "vi": "TRÚ",
    "compounds": [
      {
        "jp": "昼",
        "reading": "ひる",
        "vi": "buổi trưa",
        "inLesson": true
      },
      {
        "jp": "昼食",
        "reading": "ちゅうしょく",
        "vi": "bữa trưa",
        "inLesson": true
      },
      {
        "jp": "昼間",
        "reading": "ひるま",
        "vi": "ban ngày",
        "inLesson": true
      }
    ]
  },
  {
    "char": "晩",
    "on": "バン",
    "kun": "—",
    "vi": "buổi tối",
    "compounds": [
      {
        "jp": "晩ご飯",
        "reading": "ばんごはん",
        "vi": "cơm tối",
        "inLesson": true
      },
      {
        "jp": "今晩",
        "reading": "こんばん",
        "vi": "tối nay",
        "inLesson": true
      }
    ]
  },
  {
    "char": "飯",
    "on": "ハン",
    "kun": "めし",
    "vi": "cơm / bữa ăn",
    "compounds": [
      {
        "jp": "朝ご飯",
        "reading": "あさごはん",
        "vi": "cơm sáng",
        "inLesson": true
      },
      {
        "jp": "昼ご飯",
        "reading": "ひるごはん",
        "vi": "cơm trưa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "米",
    "on": "ベイ / マイ",
    "kun": "こめ",
    "vi": "gạo / Mỹ",
    "compounds": [
      {
        "jp": "お米",
        "reading": "おこめ",
        "vi": "gạo",
        "inLesson": true
      },
      {
        "jp": "米国",
        "reading": "べいこく",
        "vi": "nước Mỹ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "麺",
    "on": "メン",
    "kun": "—",
    "vi": "mì / sợi mì",
    "compounds": [
      {
        "jp": "麺",
        "reading": "めん",
        "vi": "mì",
        "inLesson": true
      },
      {
        "jp": "ラーメン",
        "reading": "ラーメン",
        "vi": "mì ramen",
        "inLesson": true
      }
    ]
  },
  {
    "char": "寿",
    "on": "ジュ",
    "kun": "ことぶき",
    "vi": "thọ (ghép sushi)",
    "compounds": [
      {
        "jp": "寿司",
        "reading": "すし",
        "vi": "sushi",
        "inLesson": true
      },
      {
        "jp": "長寿",
        "reading": "ちょうじゅ",
        "vi": "trường thọ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "司",
    "on": "シ",
    "kun": "—",
    "vi": "cai quản (ghép sushi)",
    "compounds": [
      {
        "jp": "寿司",
        "reading": "すし",
        "vi": "món sushi",
        "inLesson": true
      },
      {
        "jp": "上司",
        "reading": "じょうし",
        "vi": "cấp trên",
        "inLesson": true
      }
    ]
  },
  {
    "char": "刺",
    "on": "シ",
    "kun": "さ・す",
    "vi": "cắt lát / đâm",
    "compounds": [
      {
        "jp": "刺身",
        "reading": "さしみ",
        "vi": "cá sống sashimi",
        "inLesson": true
      },
      {
        "jp": "名刺",
        "reading": "めいし",
        "vi": "danh thiếp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "身",
    "on": "シン",
    "kun": "み",
    "vi": "thân / phần thịt",
    "compounds": [
      {
        "jp": "刺身",
        "reading": "さしみ",
        "vi": "sashimi",
        "inLesson": true
      },
      {
        "jp": "出身",
        "reading": "しゅっしん",
        "vi": "xuất thân",
        "inLesson": true
      }
    ]
  },
  {
    "char": "味",
    "on": "ミ",
    "kun": "あじ",
    "vi": "hương vị",
    "compounds": [
      {
        "jp": "味",
        "reading": "あじ",
        "vi": "vị",
        "inLesson": true
      },
      {
        "jp": "味噌汁",
        "reading": "みそしる",
        "vi": "canh miso",
        "inLesson": true
      }
    ]
  },
  {
    "char": "噌",
    "on": "ソ",
    "kun": "—",
    "vi": "tương đậu (ghép)",
    "compounds": [
      {
        "jp": "味噌",
        "reading": "みそ",
        "vi": "tương miso",
        "inLesson": true
      },
      {
        "jp": "味噌汁",
        "reading": "みそしる",
        "vi": "súp miso",
        "inLesson": true
      }
    ]
  },
  {
    "char": "汁",
    "on": "ジュウ",
    "kun": "しる",
    "vi": "nước canh / nước ép",
    "compounds": [
      {
        "jp": "味噌汁",
        "reading": "みそしる",
        "vi": "canh miso",
        "inLesson": true
      },
      {
        "jp": "果汁",
        "reading": "かじゅう",
        "vi": "nước ép quả",
        "inLesson": true
      }
    ]
  },
  {
    "char": "果",
    "on": "カ",
    "kun": "は・てる",
    "vi": "quả / kết quả",
    "compounds": [
      {
        "jp": "果物",
        "reading": "くだもの",
        "vi": "trái cây",
        "inLesson": true
      }
    ]
  },
  {
    "char": "卵",
    "on": "ラン",
    "kun": "たまご",
    "vi": "trứng",
    "compounds": [
      {
        "jp": "卵",
        "reading": "たまご",
        "vi": "trứng",
        "inLesson": true
      },
      {
        "jp": "卵焼き",
        "reading": "たまごやき",
        "vi": "trứng chiên cuộn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "牛",
    "on": "ギュウ",
    "kun": "うし",
    "vi": "bò",
    "compounds": [
      {
        "jp": "牛乳",
        "reading": "ぎゅうにゅう",
        "vi": "sữa",
        "inLesson": true
      },
      {
        "jp": "牛肉",
        "reading": "ぎゅうにく",
        "vi": "thịt bò",
        "inLesson": true
      }
    ]
  },
  {
    "char": "乳",
    "on": "ニュウ",
    "kun": "ちち",
    "vi": "sữa",
    "compounds": [
      {
        "jp": "牛乳",
        "reading": "ぎゅうにゅう",
        "vi": "sữa bò",
        "inLesson": true
      }
    ]
  },
  {
    "char": "塩",
    "on": "エン",
    "kun": "しお",
    "vi": "muối",
    "compounds": [
      {
        "jp": "塩",
        "reading": "しお",
        "vi": "muối",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l5-g-1",
    "title": "〜ないで",
    "formula": "V-ない + で、V₂",
    "useVi": "Dùng để nói làm hành động V₂ trong trạng thái không làm hành động V₁.",
    "examples": [
      {
        "jp": "コーヒーに 砂糖《さとう》を 入《い》れないで 飲《の》みます。",
        "vi": "Tôi uống cà phê mà không cho đường."
      },
      {
        "jp": "今日《きょう》は 朝《あさ》ご飯《はん》を 食《た》べないで 出《で》かけました。",
        "vi": "Hôm nay tôi ra ngoài mà chưa ăn sáng."
      }
    ],
    "dialogueJp": "コーヒーに 砂糖《さとう》を 入《い》れないで 飲《の》みます。",
    "dialogueVi": "Tôi uống cà phê mà không cho đường.",
    "priority": 1
  },
  {
    "id": "l5-g-2",
    "title": "〜てあげる",
    "formula": "[Người nhận] に + V-て + あげる / さしあげる",
    "useVi": "Dùng để diễn tả mình (hoặc ai đó) làm giúp một việc tốt cho người khác.",
    "examples": [
      {
        "jp": "妹《いもうと》に 昼《ひる》ご飯《はん》を 作《つく》ってあげました。",
        "vi": "Tôi đã nấu bữa trưa cho em gái."
      },
      {
        "jp": "重《おも》い 荷物《にもつ》を 持《も》ってあげましょうか。",
        "vi": "Để tôi xách giúp bạn hành lý nặng nhé?"
      }
    ],
    "dialogueJp": "妹《いもうと》に 昼《ひる》ご飯《はん》を 作《つく》ってあげました。",
    "dialogueVi": "Tôi đã nấu bữa trưa cho em gái.",
    "priority": 1
  },
  {
    "id": "l5-g-3",
    "title": "〜が好きです",
    "formula": "N + が好きです",
    "useVi": "Dùng để nói sở thích đối với món ăn, hoạt động hay sự vật nào đó.",
    "examples": [
      {
        "jp": "私《わたし》は 甘《あま》い お菓子《かし》が 好《す》きです。",
        "vi": "Tôi thích bánh kẹo ngọt."
      },
      {
        "jp": "日本《にほん》の 温泉《おんせん》が 大好《だいす》きです。",
        "vi": "Tôi rất thích suối nước nóng Nhật Bản."
      }
    ],
    "dialogueJp": "私《わたし》は 甘《あま》い お菓子《かし》が 好《す》きです。",
    "dialogueVi": "Tôi thích bánh kẹo ngọt.",
    "priority": 1
  },
  {
    "id": "l5-g-7",
    "title": "〜すぎます",
    "formula": "V-ます / いA(bỏ い) / なA + すぎます",
    "useVi": "Dùng để phàn nàn hoặc nhận xét mức độ quá mức bình thường.",
    "examples": [
      {
        "jp": "この カレーは 辛《から》すぎます。",
        "vi": "Món cà ri này cay quá mức rồi."
      },
      {
        "jp": "部屋《へや》の 家賃《やちん》が 高《たか》すぎます。",
        "vi": "Tiền thuê phòng này đắt quá."
      }
    ],
    "dialogueJp": "この カレーは 辛《から》すぎます。",
    "dialogueVi": "Món cà ri này cay quá mức rồi.",
    "priority": 1
  },
  {
    "id": "l5-g-8",
    "title": "〜てみたいです",
    "formula": "V-て + みたいです",
    "useVi": "Dùng để bày tỏ mong muốn thử làm một việc mới mẻ xem sao.",
    "examples": [
      {
        "jp": "本場《ほんば》の お寿司《すし》を 食《た》べてみたいです。",
        "vi": "Tôi muốn ăn thử món sushi chính gốc."
      },
      {
        "jp": "一度《いちど》 富士山《ふじさん》に 登《のぼ》ってみたいです。",
        "vi": "Tôi muốn leo thử núi Phú Sĩ một lần."
      }
    ],
    "dialogueJp": "本場《ほんば》の お寿司《すし》を 食《た》べてみたいです。",
    "dialogueVi": "Tôi muốn ăn thử món sushi chính gốc.",
    "priority": 1
  },
  {
    "id": "l5-g-9",
    "title": "〜にします",
    "formula": "N + にします",
    "useVi": "Dùng để biểu thị sự chọn lựa hoặc quyết định chọn món/phương án nào đó.",
    "examples": [
      {
        "jp": "私《わたし》は 天《てん》ぷら 定食《ていしょく》に します。",
        "vi": "Tôi chọn suất cơm tempura."
      },
      {
        "jp": "支払《しはら》いは カードに します。",
        "vi": "Tôi chọn thanh toán bằng thẻ."
      }
    ],
    "dialogueJp": "私《わたし》は 天《てん》ぷら 定食《ていしょく》に します。",
    "dialogueVi": "Tôi chọn suất cơm tempura.",
    "priority": 1
  },
  {
    "id": "l5-g-10",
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
    "priority": 2
  },
  {
    "id": "l5-g-11",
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
    "id": "l5-g-4",
    "title": "〜が嫌いです",
    "formula": "N + が嫌いです",
    "useVi": "Dùng để nói thứ mình không thích hoặc ghét.",
    "examples": [
      {
        "jp": "辛《から》い 料理《りょうり》は 少《すこ》し 嫌《きら》いです。",
        "vi": "Tôi hơi không thích món ăn cay."
      },
      {
        "jp": "混《こ》んで いる 電車《でんしゃ》が 嫌《きら》いです。",
        "vi": "Tôi ghét đi tàu điện đông đúc."
      }
    ],
    "dialogueJp": "辛《から》い 料理《りょうり》は 少《すこ》し 嫌《きら》いです。",
    "dialogueVi": "Tôi hơi không thích món ăn cay.",
    "priority": 3
  },
  {
    "id": "l5-g-5",
    "title": "〜が上手です",
    "formula": "N / V-ること + が上手です",
    "useVi": "Dùng để khen ai đó giỏi hoặc khéo léo một kỹ năng nào đó.",
    "examples": [
      {
        "jp": "姉《あね》は 日本《にほん》 料理《りょうり》を 作《つく》るのが 上手《じょうず》です。",
        "vi": "Chị gái tôi nấu món Nhật rất khéo."
      },
      {
        "jp": "田中《たなか》さんは 絵《え》を 描《か》くのが 上手《じょうず》です。",
        "vi": "Anh Tanaka vẽ tranh rất giỏi."
      }
    ],
    "dialogueJp": "姉《あね》は 日本《にほん》 料理《りょうり》を 作《つく》るのが 上手《じょうず》です。",
    "dialogueVi": "Chị gái tôi nấu món Nhật rất khéo.",
    "priority": 3
  },
  {
    "id": "l5-g-6",
    "title": "〜が下手です",
    "formula": "N / V-ること + が下手です",
    "useVi": "Dùng để nói khiêm tốn mình còn kém ở một kỹ năng (tránh chê trực tiếp người khác).",
    "examples": [
      {
        "jp": "私《わたし》は まだ 料理《りょうり》が 下手《へた》です。",
        "vi": "Tôi nấu ăn vẫn còn kém lắm."
      },
      {
        "jp": "説明《せつめい》が 下手《へた》で すみません。",
        "vi": "Xin lỗi vì tôi giải thích hơi vụng về."
      }
    ],
    "dialogueJp": "私《わたし》は まだ 料理《りょうり》が 下手《へた》です。",
    "dialogueVi": "Tôi nấu ăn vẫn còn kém lắm.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["naide-nakute-zuni"]!,
    COMPARISON_TABLES["ageru-kureru-morau"]!,
    COMPARISON_TABLES["suki-kirai-jouzu-heta"]!,
    COMPARISON_TABLES["te-forms-aux"]!,
    COMPARISON_TABLES["mashouka-masenka"]!,
    COMPARISON_TABLES["tai-hoshii"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: [...BASE.dialogues, ...EXTRA_DIALOGUES],
  listening: BASE.listening,
  reading: {
  "title": "Một ngày ăn uống của Linh",
  "paragraphs": [
    "私《わたし》は リンです。毎朝《まいあさ》 七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べます。ご飯《はん》と 味噌汁《みそしる》と 卵《たまご》です。お茶《ちゃ》を 飲《の》みます。コーヒーは 苦《にが》いから、あまり 飲《の》みません。",
    "昼《ひる》は 学校《がっこう》の 近《ちか》くの さくら食堂《しょくどう》で 食《た》べます。ラーメンは 八百円《はっぴゃくえん》、サラダは 三百円《さんびゃくえん》です。今日《きょう》は ラーメンと サラダを 注文《ちゅうもん》しました。全部《ぜんぶ》で 千百円《せんひゃくえん》でした。ラーメンは 熱《あつ》くて、美味《おい》しかったです。",
    "週末《しゅうまつ》は 家《いえ》で ハナさんと カレーを 作《つく》ります。まず 野菜《やさい》を 洗《あら》って、切《き》ります。それから 肉《にく》を 焼《や》いて、野菜《やさい》を 煮《に》ます。ハナさんは 辛《から》い カレーが 好《す》きですが、私《わたし》は あまり 好《す》きじゃありません。でも、一緒《いっしょ》に 作《つく》る カレーは 美味《おい》しいです。"
  ],
  "questions": [
    {
      "q": "リンさんは 毎朝《まいあさ》 何時《なんじ》に 朝《あさ》ご飯《はん》を 食《た》べますか。",
      "options": [
        "七時《しちじ》",
        "七時三十分《しちじさんじゅっぷん》",
        "八時《はちじ》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 毎朝七時三十分に朝ご飯を食べます — mỗi sáng ăn sáng lúc 7 giờ 30 (giờ ăn sáng nhất quán từ Bài 4)."
    },
    {
      "q": "今日《きょう》の 昼《ひる》ご飯《はん》は 全部《ぜんぶ》で いくらでしたか。",
      "options": [
        "三百円《さんびゃくえん》",
        "八百円《はっぴゃくえん》",
        "千百円《せんひゃくえん》"
      ],
      "answer": 2,
      "explain": "Đoạn 2: ラーメン 800円 + サラダ 300円, 全部で千百円でした — tổng 1.100 yên."
    },
    {
      "q": "野菜《やさい》を 切《き》ってから、何《なに》を しますか。",
      "options": [
        "野菜《やさい》を 洗《あら》います",
        "肉《にく》を 焼《や》きます",
        "カレーを 食《た》べます"
      ],
      "answer": 1,
      "explain": "Đoạn 3: それから肉を焼いて、野菜を煮ます — cắt rau xong thì nướng thịt, rồi mới ninh rau."
    },
    {
      "q": "リンさんは コーヒーを よく 飲《の》みますか。",
      "options": [
        "はい、毎朝《まいあさ》 飲《の》みます",
        "いいえ、苦《にが》いから あまり 飲《の》みません",
        "いいえ、辛《から》いから 飲《の》みません"
      ],
      "answer": 1,
      "explain": "Đoạn 1: コーヒーは苦いから、あまり飲みません."
    }
  ]
},
  readings: [
  {
    "title": "Một ngày ăn uống của Linh",
    "paragraphs": [
      "私《わたし》は リンです。毎朝《まいあさ》 七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べます。ご飯《はん》と 味噌汁《みそしる》と 卵《たまご》です。お茶《ちゃ》を 飲《の》みます。コーヒーは 苦《にが》いから、あまり 飲《の》みません。",
      "昼《ひる》は 学校《がっこう》の 近《ちか》くの さくら食堂《しょくどう》で 食《た》べます。ラーメンは 八百円《はっぴゃくえん》、サラダは 三百円《さんびゃくえん》です。今日《きょう》は ラーメンと サラダを 注文《ちゅうもん》しました。全部《ぜんぶ》で 千百円《せんひゃくえん》でした。ラーメンは 熱《あつ》くて、美味《おい》しかったです。",
      "週末《しゅうまつ》は 家《いえ》で ハナさんと カレーを 作《つく》ります。まず 野菜《やさい》を 洗《あら》って、切《き》ります。それから 肉《にく》を 焼《や》いて、野菜《やさい》を 煮《に》ます。ハナさんは 辛《から》い カレーが 好《す》きですが、私《わたし》は あまり 好《す》きじゃありません。でも、一緒《いっしょ》に 作《つく》る カレーは 美味《おい》しいです。"
    ],
    "questions": [
      {
        "q": "リンさんは 毎朝《まいあさ》 何時《なんじ》に 朝《あさ》ご飯《はん》を 食《た》べますか。",
        "options": [
          "七時《しちじ》",
          "七時三十分《しちじさんじゅっぷん》",
          "八時《はちじ》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 毎朝七時三十分に朝ご飯を食べます — mỗi sáng ăn sáng lúc 7 giờ 30 (giờ ăn sáng nhất quán từ Bài 4)."
      },
      {
        "q": "今日《きょう》の 昼《ひる》ご飯《はん》は 全部《ぜんぶ》で いくらでしたか。",
        "options": [
          "三百円《さんびゃくえん》",
          "八百円《はっぴゃくえん》",
          "千百円《せんひゃくえん》"
        ],
        "answer": 2,
        "explain": "Đoạn 2: ラーメン 800円 + サラダ 300円, 全部で千百円でした — tổng 1.100 yên."
      },
      {
        "q": "野菜《やさい》を 切《き》ってから、何《なに》を しますか。",
        "options": [
          "野菜《やさい》を 洗《あら》います",
          "肉《にく》を 焼《や》きます",
          "カレーを 食《た》べます"
        ],
        "answer": 1,
        "explain": "Đoạn 3: それから肉を焼いて、野菜を煮ます — cắt rau xong thì nướng thịt, rồi mới ninh rau."
      },
      {
        "q": "リンさんは コーヒーを よく 飲《の》みますか。",
        "options": [
          "はい、毎朝《まいあさ》 飲《の》みます",
          "いいえ、苦《にが》いから あまり 飲《の》みません",
          "いいえ、辛《から》いから 飲《の》みません"
        ],
        "answer": 1,
        "explain": "Đoạn 1: コーヒーは苦いから、あまり飲みません."
      }
    ]
  },
  {
    "title": "Đi mua nguyên liệu nấu cà ri",
    "paragraphs": [
      "私《わたし》は リンです。週末《しゅうまつ》、ハナさんと カレーを 作《つく》ります。まず、野菜《やさい》と 肉《にく》を 買《か》います。",
      "じゃがいもと にんじんと たまねぎを 買《か》いました。魚《さかな》は 新鮮《しんせん》ですが、今日《きょう》は 買《か》いません。塩《しお》と 砂糖《さとう》も 買《か》いました。",
      "家《いえ》へ 帰《かえ》って、野菜《やさい》を 洗《あら》います。それから、野菜《やさい》を 切《き》って、肉《にく》を 焼《や》きます。次《つぎ》に 野菜《やさい》を 煮《に》ます。"
    ],
    "questions": [
      {
        "q": "リンさんは 週末《しゅうまつ》、何《なに》を 作《つく》りますか。",
        "options": [
          "カレー",
          "ラーメン",
          "寿司《すし》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: cuối tuần Linh nấu cà ri với Hana — đúng món đã chốt của Bài 5."
      },
      {
        "q": "リンさんは 魚《さかな》を 買《か》いましたか。",
        "options": [
          "はい、買《か》いました",
          "いいえ、買《か》いませんでした",
          "少《すこ》し 買《か》いました"
        ],
        "answer": 1,
        "explain": "Đoạn 2: cá tươi nhưng hôm nay Linh không mua cá."
      },
      {
        "q": "野菜《やさい》を 切《き》ってから、何《なに》を しますか。",
        "options": [
          "野菜《やさい》を 洗《あら》います",
          "肉《にく》を 焼《や》きます",
          "野菜《やさい》を 煮《に》ます"
        ],
        "answer": 1,
        "explain": "Đoạn 3: rửa → cắt rau, rồi nướng thịt, cuối cùng mới hầm rau."
      },
      {
        "q": "野菜《やさい》を 切《き》る 前《まえ》に 何《なに》を しますか。",
        "options": [
          "肉《にく》を 焼《や》く",
          "野菜《やさい》を 洗《あら》う",
          "塩《しお》を 入《い》れる"
        ],
        "answer": 1,
        "explain": "Đoạn 3: まず野菜を洗います，rồi mới cắt."
      }
    ]
  },
  {
    "title": "Chọn món ở quán ăn",
    "paragraphs": [
      "私《わたし》は リンです。昼《ひる》、友達《ともだち》と さくら食堂《しょくどう》へ 行《い》きます。メニューを 見《み》ます。",
      "友達《ともだち》は 定食《ていしょく》に しました。定食《ていしょく》は 九百円《きゅうひゃくえん》です。私《わたし》は ケーキも 食《た》べたいです。ケーキは 四百円《よんひゃくえん》です。",
      "全部《ぜんぶ》で 千三百円《せんさんびゃくえん》です。二千円《にせんえん》を 払《はら》って、お釣《つ》りは 七百円《ななひゃくえん》でした。定食《ていしょく》は おいしかったです。"
    ],
    "questions": [
      {
        "q": "友達《ともだち》は 何《なに》に しましたか。",
        "options": [
          "ラーメン",
          "カレー",
          "定食《ていしょく》"
        ],
        "answer": 2,
        "explain": "Đoạn 2: bạn của Linh chọn suất ăn định thực (định thực)."
      },
      {
        "q": "ケーキは いくらですか。",
        "options": [
          "四百円《よんひゃくえん》",
          "九百円《きゅうひゃくえん》",
          "七百円《ななひゃくえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: bánh kem 400 yên — đúng bảng giá đã chốt của Bài 5."
      },
      {
        "q": "お釣《つ》りは いくらでしたか。",
        "options": [
          "千三百円《せんさんびゃくえん》",
          "七百円《ななひゃくえん》",
          "二千円《にせんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: tổng 1.300 yên, trả 2.000 yên, tiền thừa 700 yên."
      },
      {
        "q": "リンさんは 二千円《にせんえん》を 払《はら》う 前《まえ》に、ケーキの 他《ほか》に 何《なに》を 頼《たの》みましたか。",
        "options": [
          "定食《ていしょく》",
          "ラーメン",
          "お茶《ちゃ》"
        ],
        "answer": 0,
        "explain": "Tổng là 1300 yên (定食 900 + ケーキ 400)."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「味噌汁」の意味は？",
    "options": [
      "súp miso",
      "trà xanh",
      "cơm trắng",
      "salad"
    ],
    "answer": 0,
    "explain": "味噌汁 (みそしる) = súp miso, món trong bữa sáng của Linh."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「さかな」はどれですか。",
    "options": [
      "肉",
      "魚",
      "卵",
      "菜"
    ],
    "answer": 1,
    "explain": "さかな = 魚 = cá. 肉 là thịt, 卵 là trứng."
  },
  {
    "type": "Điền vào câu",
    "q": "寿司《すし》 ＿＿ 好《す》きです。",
    "options": [
      "を",
      "が",
      "に",
      "へ"
    ],
    "answer": 1,
    "explain": "Thứ được thích đi với が: 寿司が好きです. Không dùng を với 好き."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「しょっぱい」の意味は？",
    "options": [
      "ngọt",
      "cay",
      "mặn",
      "đắng"
    ],
    "answer": 2,
    "explain": "しょっぱい = mặn. Ngọt là 甘い, cay là 辛い, đắng là 苦い."
  },
  {
    "type": "Điền vào câu",
    "q": "私《わたし》は ラーメン ＿＿ します。(Tôi lấy mì ramen)",
    "options": [
      "を",
      "に",
      "が",
      "へ"
    ],
    "answer": 1,
    "explain": "Chọn món dùng 〜にします: ラーメンにします."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「牛乳」の読み方は？",
    "options": [
      "ぎゅうにゅう",
      "うしにゅう",
      "ぎゅうにく",
      "ぎゅうちゃ"
    ],
    "answer": 0,
    "explain": "牛乳 đọc là ぎゅうにゅう = sữa bò."
  },
  {
    "type": "Điền vào câu",
    "q": "お酒《さけ》は ＿＿ 飲《の》みません。(hoàn toàn không uống)",
    "options": [
      "よく",
      "ときどき",
      "ぜんぜん",
      "まず"
    ],
    "answer": 2,
    "explain": "ぜんぜん + phủ định = hoàn toàn không: ぜんぜん飲みません."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi chọn món cà ri?",
    "options": [
      "カレーをにします",
      "カレーにします",
      "カレーがします",
      "カレーへします"
    ],
    "answer": 1,
    "explain": "〜にします: món được chọn + に + します, không chen を vào."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「辛すぎます」の意味は？",
    "options": [
      "hơi cay",
      "quá cay",
      "không cay",
      "cay vừa miệng"
    ],
    "answer": 1,
    "explain": "辛い bỏ い + すぎます = quá cay. 〜すぎます nghĩa là 'quá ~'."
  },
  {
    "type": "Điền vào câu",
    "q": "＿＿ 野菜《やさい》を 洗《あら》います。次《つぎ》に 切《き》ります。(Đầu tiên…)",
    "options": [
      "それから",
      "まず",
      "全部《ぜんぶ》で",
      "一緒《いっしょ》に"
    ],
    "answer": 1,
    "explain": "まず = đầu tiên, mở đầu chuỗi thứ tự まず → 次に → それから."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Bạn bị dị ứng tôm nên muốn báo với nhân viên quán, nói câu nào?",
    "options": [
      "エビの アレルギーが あります",
      "おすすめは 何《なん》ですか",
      "辛《から》く してください",
      "お会計《かいけい》を お願《ねが》いします"
    ],
    "answer": 0,
    "explain": "〜のアレルギーがあります = Tôi bị dị ứng với ~."
  },
  {
    "type": "Ngữ pháp",
    "q": "Chọn món khi gọi đồ ăn:「私《わたし》は うどん ＿＿＿。」",
    "options": [
      "に します",
      "が あります",
      "を くださいます",
      "に います"
    ],
    "answer": 0,
    "explain": "[Danh từ] にします = Tôi chọn món ~."
  },
  {
    "type": "Tính từ",
    "q": "Vị mặn của muối trong tiếng Nhật là gì?",
    "options": [
      "甘《あま》い",
      "苦《にが》い",
      "酸《す》っぱい",
      "しょっぱい"
    ],
    "answer": 3,
    "explain": "しょっぱい = mặn; 甘い ngọt, 苦い đắng, 酸っぱい chua."
  },
  {
    "type": "Ngữ pháp",
    "q": "「コーヒーに 砂糖《さとう》を 入《い》れ ＿＿＿ 飲《の》みます。」(không cho mà uống)",
    "options": [
      "ないで",
      "なくて",
      "ないでください",
      "ながら"
    ],
    "answer": 0,
    "explain": "V-ないで + V₂: không làm V₁ mà làm V₂."
  },
  {
    "type": "Ngữ pháp",
    "q": "「妹《いもうと》に 昼《ひる》ご飯《はん》を 作《つく》って ＿＿＿。」(tôi làm cho em)",
    "options": [
      "あげました",
      "くれました",
      "もらいました",
      "みました"
    ],
    "answer": 0,
    "explain": "〜てあげる: mình làm giúp cho người khác."
  }
],
});
