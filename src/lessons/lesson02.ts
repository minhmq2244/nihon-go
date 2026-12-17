import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { DIALOGUES as JPD_DIALOGUES } from "../jpd-data/dialogue-data";
import type { Dialogue } from "./types";

const EXTRA_DIALOGUES: Dialogue[] = JPD_DIALOGUES
  .filter((d) => [4,5].includes(d.lesson))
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

const BASE = BASE_LESSONS[1]!;

export const LESSON_02: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Konbini",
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
    "id": "l2-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l2v-konbini",
        "jp": "コンビニ",
        "reading": "コンビニ",
        "vi": "cửa hàng tiện lợi",
        "ex": "コンビニへ 行《い》きます。",
        "exVi": "Tôi đi đến cửa hàng tiện lợi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-reji",
        "jp": "レジ",
        "reading": "レジ",
        "vi": "quầy thu ngân",
        "ex": "レジは 入口《いりぐち》の 近《ちか》くです。",
        "exVi": "Quầy thu ngân ở gần lối vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-fukuro",
        "jp": "袋",
        "reading": "ふくろ",
        "vi": "túi đựng đồ",
        "ex": "袋《ふくろ》を ください。",
        "exVi": "Cho tôi một cái túi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-弁当",
        "jp": "弁当",
        "reading": "べんとう",
        "vi": "cơm hộp",
        "ex": "コンビニで 弁当《べんとう》を 買《か》います。",
        "exVi": "Tôi mua cơm hộp ở konbini.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-onigiri",
        "jp": "おにぎり",
        "reading": "おにぎり",
        "vi": "cơm nắm",
        "ex": "おにぎりを 買《か》います。",
        "exVi": "Tôi mua cơm nắm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-pan",
        "jp": "パン",
        "reading": "パン",
        "vi": "bánh mì",
        "ex": "パンを 一《ひと》つ ください。",
        "exVi": "Cho tôi một cái bánh mì.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-飲み物",
        "jp": "飲み物",
        "reading": "のみもの",
        "vi": "đồ uống / thức uống",
        "ex": "冷蔵庫《れいぞうこ》の 中《なか》から 冷《つめ》たい 飲《の》み物《もの》を 選《えら》びます。",
        "exVi": "Tôi chọn đồ uống lạnh từ trong tủ lạnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-mizu",
        "jp": "水",
        "reading": "みず",
        "vi": "nước",
        "ex": "水《みず》を ください。",
        "exVi": "Cho tôi nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-ocha",
        "jp": "お茶",
        "reading": "おちゃ",
        "vi": "trà",
        "ex": "お茶《ちゃ》を 飲《の》みます。",
        "exVi": "Tôi uống trà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-koohii",
        "jp": "コーヒー",
        "reading": "コーヒー",
        "vi": "cà phê",
        "ex": "朝《あさ》、コーヒーを 飲《の》みます。",
        "exVi": "Buổi sáng, tôi uống cà phê.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-gyuunyuu",
        "jp": "牛乳",
        "reading": "ぎゅうにゅう",
        "vi": "sữa",
        "ex": "牛乳《ぎゅうにゅう》を 飲《の》みます。",
        "exVi": "Tôi uống sữa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-tamago",
        "jp": "卵",
        "reading": "たまご",
        "vi": "trứng",
        "ex": "卵《たまご》を 食《た》べます。",
        "exVi": "Tôi ăn trứng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-肉",
        "jp": "肉",
        "reading": "にく",
        "vi": "thịt (nói chung)",
        "ex": "晩ご飯《ばんごはん》のために 豚肉《ぶたにく》と 鶏肉《とりにく》を 買《か》います。",
        "exVi": "Tôi mua thịt heo và thịt gà cho bữa tối.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-魚",
        "jp": "魚",
        "reading": "さかな",
        "vi": "Cá",
        "ex": "今日《きょう》の 夕食《ゆうしょく》に 焼《や》き魚《ざかな》の 弁当《べんとう》を 買《か》いました。",
        "exVi": "Tôi đã mua hộp cơm cá nướng cho bữa tối hôm nay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-野菜",
        "jp": "野菜",
        "reading": "やさい",
        "vi": "Rau củ",
        "ex": "コンビニの 野菜《やさい》サラダは 手軽《てがる》で 便利《べんり》です。",
        "exVi": "Salad rau ở konbini rất tiện lợi và nhanh gọn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-果物",
        "jp": "果物",
        "reading": "くだもの",
        "vi": "Hoa quả, trái cây",
        "ex": "デザートに カットされた 果物《くだもの》を 一《ひと》つ 買《か》います。",
        "exVi": "Tôi mua một hộp trái cây cắt sẵn để tráng miệng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-菓子",
        "jp": "菓子",
        "reading": "かし",
        "vi": "bánh kẹo",
        "ex": "棚《たな》に お菓子《かし》が 並《なら》んでいます。",
        "exVi": "Bánh kẹo được bày trên kệ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-denchi",
        "jp": "電池",
        "reading": "でんち",
        "vi": "pin",
        "ex": "電池《でんち》を 買《か》います。",
        "exVi": "Tôi mua pin.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-kasa",
        "jp": "傘",
        "reading": "かさ",
        "vi": "ô / dù",
        "ex": "傘《かさ》は ありますか。",
        "exVi": "Có ô không ạ?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-切手",
        "jp": "切手",
        "reading": "きって",
        "vi": "Con tem",
        "ex": "はがきを 出《だ》したいので、レジで 切手《きって》を 一枚《いちまい》 買《か》いました。",
        "exVi": "Vì muốn gửi bưu thiếp nên tôi mua một con tem ở quầy thu ngân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-封筒",
        "jp": "封筒",
        "reading": "ふうとう",
        "vi": "phong bì",
        "ex": "文房具《ぶんぼうぐ》の 棚《たな》で 白《しろ》い 封筒《ふうとう》を 見《み》つけました。",
        "exVi": "Tôi tìm thấy phong bì trắng trên kệ văn phòng phẩm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-コピー機",
        "jp": "コピー機",
        "reading": "コピーき",
        "vi": "máy photocopy / máy in đa năng",
        "ex": "入口《いりぐち》の そばに コピー機《き》が あります。",
        "exVi": "Gần lối vào có máy photocopy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-トイレ",
        "jp": "トイレ",
        "reading": "トイレ",
        "vi": "Nhà vệ sinh (toa-lét)",
        "ex": "すみません、この コンビニの トイレを 借《か》りても いいですか。",
        "exVi": "Xin lỗi, tôi dùng nhờ nhà vệ sinh của cửa hàng tiện lợi này được không ạ?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-iriguchi",
        "jp": "入口",
        "reading": "いりぐち",
        "vi": "lối vào",
        "ex": "入口《いりぐち》は ここです。",
        "exVi": "Lối vào ở đây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-deguchi",
        "jp": "出口",
        "reading": "でぐち",
        "vi": "lối ra",
        "ex": "出口《でぐち》は あそこです。",
        "exVi": "Lối ra ở đằng kia.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-値段",
        "jp": "値段",
        "reading": "ねだん",
        "vi": "giá tiền",
        "ex": "値札《ねふだ》を 見《み》て 税込《ぜいこみ》の 値段《ねだん》を 確認《かくにん》します。",
        "exVi": "Tôi nhìn nhãn giá để kiểm tra giá đã bao gồm thuế.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-税込",
        "jp": "税込",
        "reading": "ぜいこみ",
        "vi": "đã bao gồm thuế",
        "ex": "この 弁当《べんとう》は 税込《ぜいこみ》 五百円《ごひゃくえん》です。",
        "exVi": "Hộp cơm này giá 500 yên đã gồm thuế.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-割引",
        "jp": "割引",
        "reading": "わりびき",
        "vi": "giảm giá (theo phần)",
        "ex": "夕方《ゆうがた》に なると パンや 弁当《べんとう》の 割引《わりびき》シールが 貼《は》られます。",
        "exVi": "Đến chiều tối là bánh mì và cơm hộp được dán tem giảm giá.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-pointo",
        "jp": "ポイント",
        "reading": "ポイント",
        "vi": "điểm tích lũy (thẻ điểm)",
        "ex": "ポイントカードは ありますか。",
        "exVi": "Bạn có thẻ điểm không?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-genkin",
        "jp": "現金",
        "reading": "げんきん",
        "vi": "tiền mặt",
        "ex": "現金《げんきん》で 払《はら》います。",
        "exVi": "Tôi trả bằng tiền mặt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-kaado",
        "jp": "カード",
        "reading": "カード",
        "vi": "thẻ (thẻ ngân hàng / thẻ thanh toán)",
        "ex": "カードで 払《はら》います。",
        "exVi": "Tôi trả bằng thẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-レシート",
        "jp": "レシート",
        "reading": "レシート",
        "vi": "hóa đơn / biên lai mua hàng",
        "ex": "家計簿《かけいぼ》を つけるので レシートを ください。",
        "exVi": "Vì tôi ghi sổ chi tiêu nên cho tôi xin hóa đơn ạ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-otsuri",
        "jp": "お釣り",
        "reading": "おつり",
        "vi": "tiền thừa / tiền thối lại",
        "ex": "お釣《つ》りは 七百六十円《ななひゃくろくじゅうえん》です。",
        "exVi": "Tiền thừa là 760 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-温め",
        "jp": "温め",
        "reading": "あたため",
        "vi": "sự hâm nóng",
        "ex": "お会計《かいけい》の 時《とき》に 温《あたた》めを お願《ねが》いします。",
        "exVi": "Lúc thanh toán nhờ nhân viên hâm nóng giúp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-箸",
        "jp": "箸",
        "reading": "はし",
        "vi": "đũa",
        "ex": "弁当《べんとう》を 二《ふた》つ 買《か》ったので、お箸《はし》を 二膳《にぜん》 お願《ねが》いします。",
        "exVi": "Tôi mua hai hộp cơm nên cho tôi hai đôi đũa nhé.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-スプーン",
        "jp": "スプーン",
        "reading": "スプーン",
        "vi": "Cái thìa, cái muỗng",
        "ex": "プリンと カレーを 買《か》うとき スプーンを つけてもらいます。",
        "exVi": "Khi mua bánh flan và cà ri tôi được bỏ kèm thìa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-ストロー",
        "jp": "ストロー",
        "reading": "ストロー",
        "vi": "ống hút",
        "ex": "コーヒーに ストローを つけますか。",
        "exVi": "Bạn có lấy ống hút cho cà phê không?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-氷",
        "jp": "氷",
        "reading": "こおり",
        "vi": "đá lạnh",
        "ex": "氷《こおり》入《い》りの カップを 買《か》いました。",
        "exVi": "Tôi đã mua cốc có đá lạnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-冷蔵庫",
        "jp": "冷蔵庫",
        "reading": "れいぞうこ",
        "vi": "Tủ lạnh",
        "ex": "コンビニの 冷蔵庫《れいぞうこ》には お茶《ちゃ》や 牛乳《ぎゅうにゅう》が ぎっしり 並《なら》んでいます。",
        "exVi": "Trong tủ lạnh của konbini xếp đầy trà và sữa tươi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-棚",
        "jp": "棚",
        "reading": "たな",
        "vi": "kệ hàng",
        "ex": "パンは 一番《いちばん》 上《うえ》の 棚《たな》に あります。",
        "exVi": "Bánh mì nằm ở kệ trên cùng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-商品",
        "jp": "商品",
        "reading": "しょうひん",
        "vi": "sản phẩm / hàng hóa",
        "ex": "新《あたら》しい 商品《しょうひん》が 多《おお》いです。",
        "exVi": "Có nhiều sản phẩm mới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-売り場",
        "jp": "売り場",
        "reading": "うりば",
        "vi": "quầy bán / khu bán hàng",
        "ex": "飲《の》み物《もの》の 売《う》り場《ば》は 奥《おく》です。",
        "exVi": "Quầy đồ uống ở phía trong.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-tenin",
        "jp": "店員",
        "reading": "てんいん",
        "vi": "nhân viên cửa hàng",
        "ex": "店員《てんいん》に 聞《き》きます。",
        "exVi": "Tôi hỏi nhân viên cửa hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-客",
        "jp": "客",
        "reading": "きゃく",
        "vi": "khách hàng",
        "ex": "昼休《ひるやす》みの コンビニは 会社員《かいしゃいん》の お客《きゃく》さんで 混《こ》みます。",
        "exVi": "Giờ nghỉ trưa ở konbini rất đông khách là nhân viên văn phòng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-会計",
        "jp": "会計",
        "reading": "かいけい",
        "vi": "thanh toán / tính tiền",
        "ex": "電子《でんし》マネーで ピッと 会計《かいけい》を 済《す》ませました。",
        "exVi": "Tôi thanh toán xong cái tít bằng tiền điện tử.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-支払い",
        "jp": "支払い",
        "reading": "しはらい",
        "vi": "việc chi trả / thanh toán",
        "ex": "お支払《しはら》いは カードでも できます。",
        "exVi": "Việc thanh toán cũng có thể dùng thẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-注文",
        "jp": "注文",
        "reading": "ちゅうもん",
        "vi": "việc gọi món / đơn gọi",
        "ex": "レジの 横《よこ》で ホットの カフェラテを 一杯《いっぱい》 注文《ちゅうもん》しました。",
        "exVi": "Tôi gọi một ly cà phê sữa nóng ngay cạnh quầy thu ngân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-予約",
        "jp": "予約",
        "reading": "よやく",
        "vi": "đặt trước (bento, vé, hàng)",
        "ex": "クリスマスケーキを コンビニで 予約《よやく》しました。",
        "exVi": "Tôi đã đặt trước bánh Giáng sinh ở cửa hàng tiện lợi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-配達",
        "jp": "配達",
        "reading": "はいたつ",
        "vi": "giao hàng",
        "ex": "ネットショッピングの 荷物《にもつ》を 近所《きんじょ》の コンビニで 受《う》け取《と》れます。",
        "exVi": "Đồ đặt online có thể nhận gửi tại konbini gần nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-荷物",
        "jp": "荷物",
        "reading": "にもつ",
        "vi": "Hành lý, bưu phẩm",
        "ex": "コンビニから 実家《じっか》へ 小《ちい》さい 荷物《にもつ》を 送《おく》りました。",
        "exVi": "Tôi gửi một kiện hàng nhỏ về quê từ cửa hàng tiện lợi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-宅配便",
        "jp": "宅配便",
        "reading": "たくはいびん",
        "vi": "dịch vụ giao hàng tận nơi",
        "ex": "コンビニから 宅配便《たくはいびん》を 送《おく》ります。",
        "exVi": "Tôi gửi chuyển phát nhanh từ konbini.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-ATM",
        "jp": "ATM",
        "reading": "ATM",
        "vi": "Máy rút tiền tự động",
        "ex": "現金《げんきん》が 足《た》りないときは 店《みせ》の ATMで 引《ひ》き出《だ》せます。",
        "exVi": "Khi thiếu tiền mặt có thể rút ngay tại máy ATM trong cửa hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2-exp-oden",
        "jp": "おでん",
        "reading": "おでん",
        "vi": "món hầm oden (bán cạnh quầy)",
        "ex": "寒《さむ》い 日《ひ》は レジ横《よこ》の おでんを 買《か》います。",
        "exVi": "Ngày lạnh tôi mua oden ở cạnh quầy thu ngân.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-nikuman",
        "jp": "肉まん",
        "reading": "にくまん",
        "vi": "bánh bao nhân thịt (tủ hấp)",
        "ex": "コンビニの 肉《にく》まんを 一《ひと》つ ください。",
        "exVi": "Cho tôi một cái bánh bao nhân thịt.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-pointcard",
        "jp": "ポイントカード",
        "reading": "ポイントカード",
        "vi": "thẻ tích điểm",
        "ex": "ポイントカードを お持《も》ちですか。",
        "exVi": "Quý khách có mang thẻ tích điểm không ạ?",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-rejibukuro",
        "jp": "レジ袋",
        "reading": "レジぶくろ",
        "vi": "túi ni-lông tính tiền",
        "ex": "レジ袋《ぶくろ》は いりません。",
        "exVi": "Tôi không cần túi ni-lông đâu.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-hashi",
        "jp": "割り箸",
        "reading": "わりばし",
        "vi": "đũa dùng một lần",
        "ex": "お弁当《べんとう》に 割《わ》り箸《ばし》を 一《いっ》本《ぽん》 つけてください。",
        "exVi": "Cho tôi xin thêm một đôi đũa kèm cơm hộp.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-oshibori",
        "jp": "おしぼり",
        "reading": "おしぼり",
        "vi": "khăn ướt lau tay",
        "ex": "店員《てんいん》が おしぼりを 渡《わた》してくれました。",
        "exVi": "Nhân viên đã đưa cho tôi khăn ướt.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-shoumikigen",
        "jp": "賞味期限",
        "reading": "しょうみきげん",
        "vi": "hạn sử dụng (ngon nhất)",
        "ex": "買《か》う 前《まえ》に 賞味期限《しょうみきげん》を 見《み》ます。",
        "exVi": "Trước khi mua tôi xem hạn sử dụng.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l2-exp-cashless",
        "jp": "電子マネー",
        "reading": "でんしマネー",
        "vi": "tiền điện tử / thanh toán thẻ IC",
        "ex": "電子《でんし》マネーで 払《はら》ってもいいですか。",
        "exVi": "Tôi trả bằng tiền điện tử được không ạ?",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l2v-exp-1",
        "isExpanded": true,
        "jp": "公共料金",
        "reading": "こうきょうりょうきん",
        "vi": "tiền điện nước ga (hóa đơn dịch vụ công)",
        "ex": "コンビニの レジで 公共料金《こうきょうりょうきん》を 払《はら》います。",
        "exVi": "Tôi đóng tiền điện nước ở quầy thu ngân cửa hàng tiện lợi.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l2v-exp-2",
        "isExpanded": true,
        "jp": "電子レンジ",
        "reading": "でんしレンジ",
        "vi": "lò vi sóng",
        "ex": "店員《てんいん》さんが 電子《でんし》レンジで お弁当《べんとう》を 温《あたた》めてくれます。",
        "exVi": "Nhân viên hâm nóng hộp cơm giúp tôi bằng lò vi sóng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-exp-3",
        "isExpanded": true,
        "jp": "セルフレジ",
        "reading": "セルフレジ",
        "vi": "quầy tự thanh toán",
        "ex": "混《こ》んでいるときは セルフレジを 使《つか》うと 早《はや》いです。",
        "exVi": "Lúc đông khách dùng quầy tự thanh toán rất nhanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-exp-4",
        "isExpanded": true,
        "jp": "カップ麺",
        "reading": "カップめん",
        "vi": "mì ly / mì cốc ăn liền",
        "ex": "時間《じかん》が ない 夜《よる》は カップ麺《めん》と おにぎりを 買《か》います。",
        "exVi": "Tối nào không có thời gian tôi mua mì ly và cơm nắm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-exp-5",
        "isExpanded": true,
        "jp": "からあげ",
        "reading": "からあげ",
        "vi": "gà rán (quầy đồ nóng konbini)",
        "ex": "レジの 横《よこ》にある あつあつの からあげを 一《ひと》つ ください。",
        "exVi": "Cho tôi một phần gà rán nóng cạnh quầy thu ngân ạ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-exp-6",
        "isExpanded": true,
        "jp": "新発売",
        "reading": "しんはつばい",
        "vi": "sản phẩm mới mở bán",
        "ex": "毎週《まいしゅう》 火曜日《かようび》に 新発売《しんはつばい》の スイーツが 並《なら》びます。",
        "exVi": "Thứ Ba hàng tuần có bánh ngọt mới mở bán xếp trên kệ.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l2v-exp-7",
        "isExpanded": true,
        "jp": "消費期限",
        "reading": "しょうひきげん",
        "vi": "hạn sử dụng (đồ tươi ăn ngay)",
        "ex": "弁当《べんとう》を 買《か》う 前《まえ》に 消費期限《しょうひきげん》を チェックします。",
        "exVi": "Trước khi mua cơm hộp tôi kiểm tra kỹ hạn sử dụng.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l2v-exp-8",
        "isExpanded": true,
        "jp": "マイバッグ",
        "reading": "マイバッグ",
        "vi": "túi cá nhân đi mua đồ",
        "ex": "エコのため 毎日《まいにち》 マイバッグを カバンに 入《い》れています。",
        "exVi": "Để bảo vệ môi trường ngày nào tôi cũng để sẵn túi cá nhân trong cặp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l2v-exp-9",
        "isExpanded": true,
        "jp": "ホットスナック",
        "reading": "ホットスナック",
        "vi": "đồ ăn nhẹ chiên nóng tại quầy",
        "ex": "夕方《ゆうがた》は レジ前《まえ》の ホットスナックが とても おいしそうです。",
        "exVi": "Chiều tối quầy đồ chiên nóng trước thu ngân trông ngon ghê.",
        "category": "Danh từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l2-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l2v-yasui",
        "jp": "安い",
        "reading": "やすい",
        "vi": "rẻ",
        "ex": "この パンは 安《やす》いです。",
        "exVi": "Cái bánh mì này rẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-takai",
        "jp": "高い",
        "reading": "たかい",
        "vi": "đắt / cao",
        "ex": "この お弁当《べんとう》は 高《たか》いです。",
        "exVi": "Hộp cơm này đắt.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-新しい",
        "jp": "新しい",
        "reading": "あたらしい",
        "vi": "Mới",
        "ex": "今週《こんしゅう》 出《で》た 新《あたら》しい おにぎりを 試《ため》してみました。",
        "exVi": "Tôi đã ăn thử loại cơm nắm mới ra tuần này.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-古い",
        "jp": "古い",
        "reading": "ふるい",
        "vi": "Cũ, cổ kính",
        "ex": "古い《ふるい》 コインは 自動《じどう》レジに 入《はい》らないことが あります。",
        "exVi": "Tiền xu quá cũ đôi khi máy thanh toán tự động không nhận.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-ookii",
        "jp": "大きい",
        "reading": "おおきい",
        "vi": "to / lớn",
        "ex": "大《おお》きい パンを ください。",
        "exVi": "Cho tôi cái bánh mì to.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-chiisai",
        "jp": "小さい",
        "reading": "ちいさい",
        "vi": "nhỏ",
        "ex": "小《ちい》さい パンも あります。",
        "exVi": "Cũng có bánh mì nhỏ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-多い",
        "jp": "多い",
        "reading": "おおい",
        "vi": "nhiều",
        "ex": "この 店《みせ》は お弁当《べんとう》の 種類《しゅるい》が 多《おお》いです。",
        "exVi": "Cửa hàng này có nhiều loại cơm hộp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-少ない",
        "jp": "少ない",
        "reading": "すくない",
        "vi": "ít",
        "ex": "夜《よる》は お客《きゃく》さんが 少《すく》ないです。",
        "exVi": "Buổi tối có ít khách hàng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-近い",
        "jp": "近い",
        "reading": "ちかい",
        "vi": "Gần",
        "ex": "駅《えき》から 一番《いちばん》 近《ちか》い コンビニで 傘《かさ》を 買《か》いました。",
        "exVi": "Tôi mua ô ở cửa hàng tiện lợi gần ga nhất.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-遠い",
        "jp": "遠い",
        "reading": "とおい",
        "vi": "Xa",
        "ex": "スーパーが 遠《とお》いときは 夜《よる》でも 開《あ》いている コンビニが 助《たす》かります。",
        "exVi": "Lúc siêu thị ở xa thì konbini mở cả ban đêm rất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "24時間《にじゅうよじかん》 使《つか》えるので コンビニは 本当《ほんとう》に 便利《べんり》です。",
        "exVi": "Mở 24 giờ nên cửa hàng tiện lợi thật sự rất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l2v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "近《ちか》くに ATMが ないと 現金《げんきん》を おろすのに 不便《ふべん》です。",
        "exVi": "Không có ATM gần nhà thì rút tiền mặt hơi bất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l2v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "コピー機《き》の 画面《がめん》は 案内《あんない》が あって 簡単《かんたん》に 使《つか》えます。",
        "exVi": "Màn hình máy photo có hướng dẫn sẵn nên dùng rất đơn giản.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l2v-大切な",
        "jp": "大切な",
        "reading": "たいせつな",
        "vi": "quan trọng",
        "ex": "公共料金《こうきょうりょうきん》を 払《はら》った 領収書《りょうしゅうしょ》は 大切《たいせつ》に しまっておきます。",
        "exVi": "Biên lai đóng tiền điện nước tôi giữ cẩn thận.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l2v-有名な",
        "jp": "有名な",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "ex": "この 店《みせ》の シュークリームは ネットでも 有名《ゆうめい》です。",
        "exVi": "Bánh su kem của cửa hàng này trên mạng cũng rất nổi tiếng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l2v-静かな",
        "jp": "静かな",
        "reading": "しずか",
        "vi": "Trầm, yên lặng",
        "ex": "深夜《しんや》の コンビニは お客《きゃく》さんが 少《すく》なくて 静《しず》かです。",
        "exVi": "Konbini lúc khuya ít khách nên khá yên tĩnh.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l2v-にぎやかな",
        "jp": "にぎやかな",
        "reading": "にぎやか",
        "vi": "nhộn nhịp / đông vui",
        "ex": "朝《あさ》の 駅《えき》ナカ コンビニは 通勤客《つうきんきゃく》で とても にぎやかです。",
        "exVi": "Cửa hàng tiện lợi trong ga buổi sáng rất nhộn nhịp khách đi làm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l2v-暖かい",
        "jp": "暖かい",
        "reading": "あたたかい",
        "vi": "Ấm áp (thời tiết, khí hậu)",
        "ex": "寒《さむ》い 夜《よる》は ホットケースの 暖《あたた》かい お茶《ちゃ》を 買《か》います。",
        "exVi": "Đêm lạnh tôi mua chai trà ấm trong tủ giữ nhiệt.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-冷たい",
        "jp": "冷たい",
        "reading": "つめたい",
        "vi": "Lạnh, mát lạnh (đồ ăn, nước uống, tay chân)",
        "ex": "夏《なつ》は 氷《こおり》カップを 買《か》って 冷《つめ》たい アイスコーヒーを 作《つく》ります。",
        "exVi": "Mùa hè tôi mua cốc đá để pha cà phê đá mát lạnh.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-甘い",
        "jp": "甘い",
        "reading": "あまい",
        "vi": "Ngọt",
        "ex": "疲《つか》れた ときは 甘《あま》い チョコレートと プリンを 買《か》って 帰《かえ》ります。",
        "exVi": "Lúc mệt tôi hay mua sô-cô-la ngọt và bánh flan mang về.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-辛い",
        "jp": "辛い",
        "reading": "からい",
        "vi": "Cay; mặn nồng",
        "ex": "レジ横《よこ》の ピリ辛《から》 チキンは おやつに ぴったりです。",
        "exVi": "Gà rán hơi cay ở quầy thu ngân rất hợp ăn vặt.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l2v-美味しい",
        "jp": "美味しい",
        "reading": "おいしい",
        "vi": "ngon",
        "ex": "温《あたた》めてもらった おでんは 大根《だいこん》まで 美味《おい》しいです。",
        "exVi": "Món oden được hâm nóng ngon đến tận miếng củ cải.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      }
    ]
  },
  {
    "id": "l2-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l2v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "寮《りょう》の すぐ 近《ちか》くの コンビニで 毎日《まいにち》 パンを 買《か》います。",
        "exVi": "Tôi mua bánh mì mỗi ngày ở konbini ngay gần ký túc xá.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "夜《よる》 遅《おそ》いので、限定《げんてい》の 弁当《べんとう》は もう 売《う》り切《き》れました。",
        "exVi": "Vì khuya rồi nên cơm hộp giới hạn đã bán hết rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "午前《ごぜん》中《ちゅう》なので パンの 種類《しゅるい》が まだ たくさん あります。",
        "exVi": "Đang buổi sáng nên vẫn còn nhiều loại bánh mì.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / rõ",
        "ex": "バイトの 帰《かえ》りに よく 肉《にく》まんを 買《か》います。",
        "exVi": "Tan làm thêm tôi hay mua bánh bao thịt.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "時々《ときどき》、レジの前《まえ》で 新作《しんさく》の アイスを 買《か》います。",
        "exVi": "Thỉnh thoảng tôi mua kem vị mới ngay trước quầy thu ngân.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-zenbu",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "tất cả / tổng cộng",
        "ex": "全部《ぜんぶ》で いくらですか。",
        "exVi": "Tổng cộng là bao nhiêu tiền?",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "お釣り《つり》が 小銭《こぜに》ばかりで 少《すこ》し 重《おも》くなりました。",
        "exVi": "Tiền thối toàn tiền xu nên ví hơi nặng một chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "棚《たな》に お菓子《かし》や カップ麺《めん》が たくさん 並《なら》んでいます。",
        "exVi": "Trên kệ bày rất nhiều bánh kẹo và mì ly.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-一緒に",
        "jp": "一緒に",
        "reading": "いっしょに",
        "vi": "Cùng nhau, cùng",
        "ex": "弁当《べんとう》と 飲《の》み物《もの》を 一緒《いっしょ》の 袋《ふくろ》に 入《い》れてください。",
        "exVi": "Cho cơm hộp và nước uống vào cùng một túi giúp tôi nhé.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l2v-別々に",
        "jp": "別々に",
        "reading": "べつべつに",
        "vi": "riêng rẽ / tách riêng",
        "ex": "袋《ふくろ》は 別々《べつべつ》に 入《い》れてください。",
        "exVi": "Xin hãy bỏ vào túi riêng.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l2-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l2v-袋は要りません",
        "jp": "袋は要りません",
        "reading": "ふくろはいりません",
        "vi": "tôi không cần túi",
        "ex": "袋《ふくろ》は 要《い》りません。そのまま 持《も》ちます。",
        "exVi": "Tôi không cần túi, tôi cầm luôn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-温めてください",
        "jp": "温めてください",
        "reading": "あたためてください",
        "vi": "làm ơn hâm nóng giúp tôi",
        "ex": "この お弁当《べんとう》を 温《あたた》めてください。",
        "exVi": "Làm ơn hâm nóng hộp cơm này giúp tôi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-箸をください",
        "jp": "箸をください",
        "reading": "はしをください",
        "vi": "cho tôi xin đôi đũa",
        "ex": "すみません、お箸《はし》を 一膳《いちぜん》 ください。",
        "exVi": "Xin lỗi, cho tôi một đôi đũa.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-カードで払えますか",
        "jp": "カードで払えますか",
        "reading": "カードではらえますか",
        "vi": "có trả bằng thẻ được không",
        "ex": "すみません、カードで 払《はら》えますか。",
        "exVi": "Xin lỗi, tôi có thể trả bằng thẻ không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-現金だけですか",
        "jp": "現金だけですか",
        "reading": "げんきんだけですか",
        "vi": "chỉ nhận tiền mặt thôi ạ",
        "ex": "ここは 現金《げんきん》だけですか。",
        "exVi": "Ở đây chỉ nhận tiền mặt thôi ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-ポイントカードはありません",
        "jp": "ポイントカードはありません",
        "reading": "ポイントカードはありません",
        "vi": "tôi không có thẻ tích điểm",
        "ex": "すみません、ポイントカードは ありません。",
        "exVi": "Xin lỗi, tôi không có thẻ tích điểm.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-レシートをください",
        "jp": "レシートをください",
        "reading": "レシートをください",
        "vi": "cho tôi xin hóa đơn",
        "ex": "すみません、レシートを ください。",
        "exVi": "Xin lỗi, cho tôi xin hóa đơn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-トイレはどこですか",
        "jp": "トイレはどこですか",
        "reading": "トイレはどこですか",
        "vi": "nhà vệ sinh ở đâu ạ",
        "ex": "すみません、トイレは どこですか。",
        "exVi": "Xin lỗi, nhà vệ sinh ở đâu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-コピーをしたいです",
        "jp": "コピーをしたいです",
        "reading": "コピーをしたいです",
        "vi": "tôi muốn photocopy",
        "ex": "すみません、コピーを したいです。",
        "exVi": "Xin lỗi, tôi muốn photo tài liệu.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-荷物を送りたいです",
        "jp": "荷物を送りたいです",
        "reading": "にもつをおくりたいです",
        "vi": "tôi muốn gửi hàng / bưu kiện",
        "ex": "ここから 荷物《にもつ》を 送《おく》りたいです。",
        "exVi": "Tôi muốn gửi hành lý từ đây.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-これはいくらですか",
        "jp": "これはいくらですか",
        "reading": "これはいくらですか",
        "vi": "cái này bao nhiêu tiền",
        "ex": "すみません、これは いくらですか。",
        "exVi": "Xin lỗi, cái này bao nhiêu tiền ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-割引がありますか",
        "jp": "割引がありますか",
        "reading": "わりびきがありますか",
        "vi": "có giảm giá không ạ",
        "ex": "この パンは 割引《わりびき》が ありますか。",
        "exVi": "Bánh mì này có giảm giá không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l2v-irasshaimase",
        "jp": "いらっしゃいませ",
        "reading": "いらっしゃいませ",
        "vi": "xin chào quý khách (nhân viên nói khi khách vào)",
        "ex": "店員《てんいん》は「いらっしゃいませ」と 言《い》います。",
        "exVi": "Nhân viên nói: “Xin chào quý khách.”",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l2v-袋はご利用ですか",
        "jp": "袋はご利用ですか",
        "reading": "ふくろはごりようですか",
        "vi": "quý khách có dùng túi không ạ",
        "ex": "「袋《ふくろ》は ご利用《りよう》ですか。」",
        "exVi": "Nhân viên hỏi: Quý khách có dùng túi không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l2v-温めますか",
        "jp": "温めますか",
        "reading": "あたためますか",
        "vi": "quý khách có hâm nóng không",
        "ex": "「お弁当《べんとう》は 温《あたた》めますか。」",
        "exVi": "Nhân viên hỏi: Có hâm nóng cơm hộp không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l2v-ポイントカードはお持ちですか",
        "jp": "ポイントカードはお持ちですか",
        "reading": "ポイントカードはおもちですか",
        "vi": "quý khách có mang thẻ tích điểm không",
        "ex": "「ポイントカードは お持《も》ちですか。」",
        "exVi": "Nhân viên hỏi: Quý khách có mang thẻ điểm không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l2v-少々お待ちください",
        "jp": "少々お待ちください",
        "reading": "しょうしょうおまちください",
        "vi": "Xin vui lòng đợi một chút",
        "ex": "店員《てんいん》が 弁当《べんとう》を 温《あたた》めながら「少々《しょうしょう》 お待《ま》ちください」と 言《い》いました。",
        "exVi": "Nhân viên vừa hâm cơm vừa nói ‘Xin quý khách vui lòng đợi chút ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l2v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "レジを 終《お》えると「ありがとうございました」と 笑顔《えがお》で 言《い》われます。",
        "exVi": "Thanh toán xong nhân viên tươi cười nói ‘Xin cảm ơn quý khách’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l2-exp-phr-2",
        "jp": "袋はいりません",
        "reading": "ふくろはいりません",
        "vi": "Tôi không cần túi đựng đâu.",
        "ex": "エコバッグが あるので、袋《ふくろ》は いりません。",
        "exVi": "Vì tôi có túi vải rồi nên không cần túi ni-lông.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-phr-4",
        "jp": "ここで食べます",
        "reading": "ここでたべます",
        "vi": "Tôi ăn tại chỗ (thuế 10%).",
        "ex": "店内《てんない》の 席《せき》が あるので、ここで 食《た》べます。",
        "exVi": "Vì có chỗ ngồi trong cửa hàng nên tôi ăn tại chỗ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l2-exp-phr-5",
        "jp": "コピー機の使い方を教えてください",
        "reading": "コピーきのつかいかたをおしえてください",
        "vi": "Chỉ giúp tôi cách dùng máy photo với.",
        "ex": "すみません、コピー機《き》の 使《つか》い方《かた》を 教《おし》えてください。",
        "exVi": "Xin lỗi, chỉ giúp tôi cách dùng máy photo với ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l2v-exp-10",
        "isExpanded": true,
        "jp": "袋はお付けしますか",
        "reading": "ふくろはおつけしますか",
        "vi": "(Nhân viên) Quý khách có lấy túi không ạ?",
        "ex": "店員《てんいん》さんが「袋《ふくろ》は お付《つ》けしますか」と 聞《き》きます。",
        "exVi": "Nhân viên thu ngân hỏi ‘Quý khách có lấy túi không ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4"
      },
      {
        "id": "l2v-exp-11",
        "isExpanded": true,
        "jp": "ICカードでお願いします",
        "reading": "アイシーカードでおねがいします",
        "vi": "Thanh toán bằng thẻ IC giúp tôi ạ",
        "ex": "支払《しはら》いの ときに「ICカードで お願《ねが》いします」と 伝《つた》えます。",
        "exVi": "Khi trả tiền tôi nói ‘Thanh toán bằng thẻ IC giúp tôi ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l2v-exp-12",
        "isExpanded": true,
        "jp": "ストローをください",
        "reading": "ストローをください",
        "vi": "Cho tôi xin ống hút ạ",
        "ex": "パックの 飲《の》み物《もの》を 買《か》ったら「ストローを ください」と 言《い》います。",
        "exVi": "Mua nước hộp xong tôi xin thêm ‘Cho tôi ống hút với ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l2-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l2v-okyaku",
        "jp": "お客さん",
        "reading": "おきゃくさん",
        "vi": "khách hàng",
        "ex": "お客《きゃく》さんは コンビニへ 来《き》ます。",
        "exVi": "Khách hàng đến cửa hàng tiện lợi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-oishii",
        "jp": "おいしい",
        "reading": "おいしい",
        "vi": "ngon",
        "ex": "この アイスは おいしいです。",
        "exVi": "Cây kem này ngon.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-bentou",
        "jp": "お弁当",
        "reading": "おべんとう",
        "vi": "cơm hộp",
        "ex": "お弁当《べんとう》を 食《た》べます。",
        "exVi": "Tôi ăn cơm hộp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-sando",
        "jp": "サンドイッチ",
        "reading": "サンドイッチ",
        "vi": "bánh sandwich",
        "ex": "サンドイッチは 三百二十円《さんびゃくにじゅうえん》です。",
        "exVi": "Bánh sandwich giá 320 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-juusu",
        "jp": "ジュース",
        "reading": "ジュース",
        "vi": "nước trái cây",
        "ex": "ジュースも ください。",
        "exVi": "Cho tôi thêm nước trái cây nữa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-okashi",
        "jp": "お菓子",
        "reading": "おかし",
        "vi": "bánh kẹo",
        "ex": "お菓子《かし》を 買《か》います。",
        "exVi": "Tôi mua bánh kẹo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-aisu",
        "jp": "アイス",
        "reading": "アイス",
        "vi": "kem",
        "ex": "アイスは 二百円《にひゃくえん》です。",
        "exVi": "Kem giá 200 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-shinbun",
        "jp": "新聞",
        "reading": "しんぶん",
        "vi": "báo",
        "ex": "新聞《しんぶん》を 読《よ》みます。",
        "exVi": "Tôi đọc báo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-zasshi",
        "jp": "雑誌",
        "reading": "ざっし",
        "vi": "tạp chí",
        "ex": "雑誌《ざっし》を 見《み》ます。",
        "exVi": "Tôi xem tạp chí.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-teisshu",
        "jp": "ティッシュ",
        "reading": "ティッシュ",
        "vi": "khăn giấy",
        "ex": "ティッシュを ください。",
        "exVi": "Cho tôi khăn giấy.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-shanpuu",
        "jp": "シャンプー",
        "reading": "シャンプー",
        "vi": "dầu gội",
        "ex": "シャンプーを 買《か》います。",
        "exVi": "Tôi mua dầu gội.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-sekken",
        "jp": "石鹸",
        "reading": "せっけん",
        "vi": "xà phòng",
        "ex": "石鹸《せっけん》を 買《か》います。",
        "exVi": "Tôi mua xà phòng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-hasami",
        "jp": "はさみ",
        "reading": "はさみ",
        "vi": "cái kéo",
        "ex": "はさみは ありますか。",
        "exVi": "Có kéo không ạ?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-towel",
        "jp": "タオル",
        "reading": "タオル",
        "vi": "khăn tắm / khăn mặt",
        "ex": "タオルを 買《か》います。",
        "exVi": "Tôi mua khăn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-ikura",
        "jp": "いくら",
        "reading": "いくら",
        "vi": "bao nhiêu tiền",
        "ex": "これは いくらですか。",
        "exVi": "Cái này bao nhiêu tiền?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-en",
        "jp": "円",
        "reading": "えん",
        "vi": "yên (đơn vị tiền Nhật)",
        "ex": "五百円《ごひゃくえん》です。",
        "exVi": "Là 500 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-ikutsu",
        "jp": "いくつ",
        "reading": "いくつ",
        "vi": "mấy cái / bao nhiêu cái",
        "ex": "おにぎりを いくつ 買《か》いますか。",
        "exVi": "Bạn mua mấy cái cơm nắm?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-hitotsu",
        "jp": "一つ",
        "reading": "ひとつ",
        "vi": "một cái",
        "ex": "一《ひと》つ ください。",
        "exVi": "Cho tôi một cái.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-futatsu",
        "jp": "二つ",
        "reading": "ふたつ",
        "vi": "hai cái",
        "ex": "二《ふた》つ 買《か》います。",
        "exVi": "Tôi mua hai cái.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-mittsu",
        "jp": "三つ",
        "reading": "みっつ",
        "vi": "ba cái",
        "ex": "三《みっ》つ ください。",
        "exVi": "Cho tôi ba cái.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-okaikei",
        "jp": "お会計",
        "reading": "おかいけい",
        "vi": "thanh toán / tính tiền",
        "ex": "お会計《かいけい》、お願《ねが》いします。",
        "exVi": "Làm ơn tính tiền giúp tôi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-kore",
        "jp": "これ",
        "reading": "これ",
        "vi": "cái này (gần người nói)",
        "ex": "これを ください。",
        "exVi": "Cho tôi cái này.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-sore",
        "jp": "それ",
        "reading": "それ",
        "vi": "cái đó (gần người nghe)",
        "ex": "それも ください。",
        "exVi": "Cho tôi thêm cái đó nữa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-are",
        "jp": "あれ",
        "reading": "あれ",
        "vi": "cái kia (xa cả hai)",
        "ex": "あれは いくらですか。",
        "exVi": "Cái kia bao nhiêu tiền?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l2v-dore",
        "jp": "どれ",
        "reading": "どれ",
        "vi": "cái nào",
        "ex": "どれが 安《やす》いですか。",
        "exVi": "Cái nào rẻ?",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l2vb-kau",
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
    "id": "l2vb-uru",
    "jp": "売る",
    "reading": "うる",
    "group": "I",
    "vi": "bán",
    "masu": "売ります",
    "te": "売って",
    "particle": "[Đồ] を 売る",
    "structure": "[Cửa hàng] は [Cái gì] を 売ります",
    "usage": "Diễn tả phía cửa hàng bán hàng ra (ngược với 買う).",
    "ex": "この 店《みせ》は 弁当《べんとう》を 売《う》っています。",
    "exVi": "Cửa hàng này đang bán cơm hộp.",
    "useCases": [
      {
        "label": "Cửa hàng bày bán",
        "phrase": "傘を売っている",
        "meaning": "Dùng 〜ている cho mặt hàng bán thường xuyên.",
        "ex": "駅《えき》の コンビニでは 傘《かさ》も 売《う》っています。",
        "exVi": "Konbini ở ga có bán cả ô nữa."
      },
      {
        "label": "Bán hết hàng",
        "phrase": "売り切れました",
        "meaning": "Hàng đã bán hết sạch.",
        "ex": "人気《にんき》の お弁当《べんとう》は もう 売《う》り切《き》れました。",
        "exVi": "Cơm hộp bán chạy đã bán hết rồi."
      },
      {
        "label": "Bán giá giảm",
        "phrase": "半額で売る",
        "meaning": "Nói mức giá bán ra dùng で.",
        "ex": "夜《よる》 八時《はちじ》過《す》ぎに パンを 半額《はんがく》で 売《う》ります。",
        "exVi": "Sau 8 giờ tối bánh mì được bán nửa giá."
      }
    ]
  },
  {
    "id": "l2vb-harau",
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
    "id": "l2vb-選ぶ",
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
    "id": "l2vb-探す",
    "jp": "探す",
    "reading": "さがす",
    "group": "I",
    "vi": "tìm kiếm",
    "masu": "探します",
    "te": "探して",
    "particle": "[Người / vật] を 探す",
    "structure": "[Cái gì] を 探しています",
    "usage": "Tìm kiếm thứ bị mất hoặc món hàng muốn mua.",
    "ex": "駅《えき》の 近《ちか》くで アパートを 探《さが》しています。",
    "exVi": "Tôi đang tìm căn hộ gần nhà ga.",
    "useCases": [
      {
        "label": "Tìm hàng trong tiệm",
        "phrase": "サイズを探す",
        "meaning": "Tìm sản phẩm hoặc kích cỡ cần mua.",
        "ex": "今《いま》、Mサイズの シャツを 探《さが》しています。",
        "exVi": "Tôi đang tìm áo sơ mi cỡ M."
      },
      {
        "label": "Tìm đồ thất lạc",
        "phrase": "鍵を探す",
        "meaning": "Tìm lại đồ đạc bị để quên hay rơi.",
        "ex": "さっきから 部屋《へや》の 鍵《かぎ》を 探《さが》しています。",
        "exVi": "Nãy giờ tôi đang tìm chìa khóa phòng."
      },
      {
        "label": "Tìm việc làm thêm",
        "phrase": "バイトを探す",
        "meaning": "Tìm thông tin tuyển dụng việc làm.",
        "ex": "学校《がっこう》の 掲示板《けいじばん》で アルバイトを 探《さが》します。",
        "exVi": "Tôi tìm việc làm thêm trên bảng tin trường."
      }
    ]
  },
  {
    "id": "l2vb-見つける",
    "jp": "見つける",
    "reading": "みつける",
    "group": "II",
    "vi": "tìm thấy / phát hiện",
    "masu": "見つけます",
    "te": "見つけて",
    "particle": "[Cái gì] を 見つける",
    "structure": "[Cái gì] を 見つけました",
    "usage": "Chỉ kết quả đã tìm ra (khác với 探す là đang tìm).",
    "ex": "安《やす》くて 便利《べんり》な 部屋《へや》を 見《み》つけました。",
    "exVi": "Tôi đã tìm thấy phòng rẻ và tiện lợi.",
    "useCases": [
      {
        "label": "Tìm thấy hàng cần mua",
        "phrase": "欲しい物を見つける",
        "meaning": "Nhìn thấy món đồ mình tìm bấy lâu.",
        "ex": "やっと 欲《ほ》しかった 辞書《じしょ》を 見《み》つけました。",
        "exVi": "Cuối cùng tôi cũng tìm thấy cuốn từ điển muốn mua."
      },
      {
        "label": "Tìm thấy chỗ làm thêm",
        "phrase": "いい店を見つける",
        "meaning": "Tìm được nơi làm hoặc quán ăn ngon.",
        "ex": "駅前《えきまえ》で 時給《じきゅう》が いい アルバイトを 見《み》つけました。",
        "exVi": "Tôi tìm được chỗ làm thêm lương giờ tốt trước ga."
      },
      {
        "label": "Phát hiện lỗi sai",
        "phrase": "間違いを見つける",
        "meaning": "Nhận ra lỗi cần sửa.",
        "ex": "提出《ていしゅつ》の 前《まえ》に 漢字《かんじ》の 間違《まちが》いを 見《み》つけました。",
        "exVi": "Trước khi nộp tôi phát hiện ra lỗi Kanji."
      }
    ]
  },
  {
    "id": "l2vb-並ぶ",
    "jp": "並ぶ",
    "reading": "ならぶ",
    "group": "I",
    "vi": "xếp hàng",
    "masu": "並びます",
    "te": "並んで",
    "particle": "[Nơi] に 並ぶ",
    "structure": "[Nơi] に 並んでいます",
    "usage": "Đứng xếp hàng theo thứ tự (tự động từ).",
    "ex": "レジの 前《まえ》に 並《なら》んで 待《ま》ちます。",
    "exVi": "Tôi xếp hàng chờ trước quầy thu ngân.",
    "useCases": [
      {
        "label": "Xếp hàng tính tiền",
        "phrase": "レジに並ぶ",
        "meaning": "Xếp hàng chờ thanh toán ở konbini.",
        "ex": "昼《ひる》休《やす》みは レジの 前《まえ》に 長《なが》く 並《なら》びます。",
        "exVi": "Giờ nghỉ trưa mọi người xếp hàng dài trước quầy."
      },
      {
        "label": "Xếp hàng chờ tàu/xe",
        "phrase": "ホームで並ぶ",
        "meaning": "Đứng đúng vạch quy định trên sân ga.",
        "ex": "電車《でんしゃ》が 来《く》るまで 二列《にれつ》に 並《なら》んで います。",
        "exVi": "Xếp thành hai hàng chờ đến khi tàu tới."
      },
      {
        "label": "Hàng hóa bày trên kệ",
        "phrase": "棚に並ぶ",
        "meaning": "Vật phẩm được bày thành hàng trên giá.",
        "ex": "棚《たな》に 新《あたら》しい 商品《しょうひん》が きれいに 並《なら》んでいます。",
        "exVi": "Sản phẩm mới được bày ngay ngắn trên kệ."
      }
    ]
  },
  {
    "id": "l2vb-待つ",
    "jp": "待つ",
    "reading": "まつ",
    "group": "I",
    "vi": "chờ / đợi",
    "masu": "待ちます",
    "te": "待って",
    "particle": "[Ai / cái gì] を [Nơi] で 待つ",
    "structure": "[Người / vật] を 待ちます",
    "usage": "Chờ đợi ai hoặc thứ gì (dùng を). Nhóm I: まって.",
    "ex": "バス停《てい》で 十五分《じゅうごふん》 バスを 待《ま》ちました。",
    "exVi": "Tôi đã đợi xe buýt 15 phút ở trạm.",
    "useCases": [
      {
        "label": "Đợi xe / đợi bạn",
        "phrase": "駅で友達を待つ",
        "meaning": "Chờ người hoặc phương tiện tại điểm hẹn.",
        "ex": "改札《かいさつ》の 前《まえ》で 友達《ともだち》を 待《ま》っています。",
        "exVi": "Tôi đang đợi bạn trước cổng soát vé."
      },
      {
        "label": "Nhờ người khác đợi",
        "phrase": "ちょっと待ってください",
        "meaning": "Xin ai đó chờ một chút.",
        "ex": "すみません、少々《しょうしょう》 お待《ま》ちください。",
        "exVi": "Xin lỗi, vui lòng đợi một chút ạ."
      },
      {
        "label": "Đợi gọi tên ở bệnh viện",
        "phrase": "待合室で待つ",
        "meaning": "Ngồi chờ tới lượt khám hay giao dịch.",
        "ex": "番号《ばんごう》を 呼《よ》ばれるまで 窓口《まどぐち》の 前《まえ》で 待《ま》ちます。",
        "exVi": "Ngồi chờ trước quầy đến khi được gọi số."
      }
    ]
  },
  {
    "id": "l2vb-渡す",
    "jp": "渡す",
    "reading": "わたす",
    "group": "I",
    "vi": "trao / đưa cho",
    "masu": "渡します",
    "te": "渡して",
    "particle": "[Ai] に [Vật] を 渡す",
    "structure": "[Ai] に [Cái gì] を 渡します",
    "usage": "Đưa tận tay cho ai (người nhận đi với に).",
    "ex": "店員《てんいん》に 現金《げんきん》を 渡《わた》します。",
    "exVi": "Tôi đưa tiền mặt cho nhân viên.",
    "useCases": [
      {
        "label": "Đưa tiền / thẻ ở quầy",
        "phrase": "カードを渡す",
        "meaning": "Trao tiền, thẻ tích điểm hoặc hàng hóa.",
        "ex": "レジで 店員《てんいん》さんに ポイントカードを 渡《わた》しました。",
        "exVi": "Tôi đã đưa thẻ tích điểm cho nhân viên ở quầy."
      },
      {
        "label": "Nộp giấy tờ tận tay",
        "phrase": "書類を渡す",
        "meaning": "Đưa đơn từ hay giấy xác nhận cho người phụ trách.",
        "ex": "窓口《まどぐち》の 担当《たんとう》に 申請書《しんせいしょ》を 渡《わた》します。",
        "exVi": "Tôi trao đơn xin cho nhân viên phụ trách ở quầy."
      },
      {
        "label": "Chuyển đồ cho bạn",
        "phrase": "ノートを渡す",
        "meaning": "Trao tận tay đồ mượn hoặc quà tặng.",
        "ex": "お土産《みやげ》を クラスメイトに 渡《わた》しました。",
        "exVi": "Tôi đã đưa quà lưu niệm cho bạn cùng lớp."
      }
    ]
  },
  {
    "id": "l2vb-受け取る",
    "jp": "受け取る",
    "reading": "うけとる",
    "group": "I",
    "vi": "nhận lấy",
    "masu": "受け取ります",
    "te": "受け取って",
    "particle": "[Ai] から [Vật] を 受け取る",
    "structure": "[Cái gì] を 受け取ります",
    "usage": "Nhận hàng, biên lai, tiền thừa hay bưu kiện.",
    "ex": "レジで お釣《つ》りと レシートを 受《う》け取《と》ります。",
    "exVi": "Tôi nhận tiền thừa và hóa đơn ở quầy.",
    "useCases": [
      {
        "label": "Nhận hóa đơn / tiền thối",
        "phrase": "レシートを受け取る",
        "meaning": "Nhận lại hóa đơn hoặc hàng sau khi trả tiền.",
        "ex": "お会計《かいけい》の 後《あと》、品物《しなもの》を 受《う》け取《と》ります。",
        "exVi": "Thanh toán xong thì nhận lấy hàng."
      },
      {
        "label": "Nhận bưu kiện giao tới",
        "phrase": "小包を受け取る",
        "meaning": "Ký nhận hàng từ nhân viên giao hàng.",
        "ex": "家《いえ》で 宅配便《たくはいびん》の 荷物《にもつ》を 受《う》け取《と》りました。",
        "exVi": "Tôi đã nhận bưu kiện giao tận nhà."
      },
      {
        "label": "Nhận tiền chuyển khoản",
        "phrase": "銀行で受け取る",
        "meaning": "Nhận tiền hoặc giấy tờ tại quầy giao dịch.",
        "ex": "郵便局《ゆうびんきょく》の 窓口《まどぐち》で 書留《かきとめ》を 受《う》け取《と》ります。",
        "exVi": "Tôi nhận thư bảo đảm tại quầy bưu điện."
      }
    ]
  },
  {
    "id": "l2vb-入れる",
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
    "id": "l2vb-出す",
    "jp": "出す",
    "reading": "だす",
    "group": "I",
    "vi": "lấy ra / gửi đi / nộp",
    "masu": "出します",
    "te": "出して",
    "particle": "[Vật] を [Nơi] から 出す / [Thư] を 出す",
    "structure": "[Cái gì] を 出します",
    "usage": "Tha động từ nhóm I: đưa từ trong ra ngoài hoặc gửi thư/nộp đơn.",
    "ex": "ポストに 手紙《てがみ》を 出《だ》します。",
    "exVi": "Tôi bỏ thư vào thùng thư để gửi.",
    "useCases": [
      {
        "label": "Lấy thẻ / giấy tờ ra",
        "phrase": "保険証を出す",
        "meaning": "Rút từ trong ví/cặp đưa ra.",
        "ex": "受付《うけつけ》で 保険証《ほけんしょう》を 出《だ》してください。",
        "exVi": "Vui lòng xuất trình thẻ bảo hiểm tại quầy tiếp nhận."
      },
      {
        "label": "Gửi thư / đổ rác",
        "phrase": "ゴミを出す",
        "meaning": "Mang rác ra điểm tập kết hoặc gửi bưu phẩm.",
        "ex": "水曜日《すいようび》の 朝《あさ》に 燃《も》える ゴミを 出《だ》します。",
        "exVi": "Sáng thứ Tư tôi mang rác cháy được ra đổ."
      },
      {
        "label": "Nộp đơn / bài tập",
        "phrase": "書類を出す",
        "meaning": "Nộp hồ sơ hành chính đúng hạn.",
        "ex": "金曜日《きんようび》までに 市役所《しやくしょ》へ 届出《とどけで》を 出《だ》します。",
        "exVi": "Tôi nộp tờ khai cho tòa thị chính trước thứ Sáu."
      }
    ]
  },
  {
    "id": "l2vb-atatameru",
    "jp": "温める",
    "reading": "あたためる",
    "group": "II",
    "vi": "hâm nóng / làm ấm",
    "masu": "温めます",
    "te": "温めて",
    "particle": "[Đồ ăn] を 温める",
    "structure": "[Đồ ăn] を 温めます",
    "usage": "Tha động từ nhóm II: làm nóng đồ ăn, thức uống.",
    "ex": "電子《でんし》レンジで お弁当《べんとう》を 温《あたた》めます。",
    "exVi": "Tôi hâm nóng cơm hộp bằng lò vi sóng.",
    "useCases": [
      {
        "label": "Nhờ hâm nóng ở konbini",
        "phrase": "温めてください",
        "meaning": "Câu nói phổ biến tại quầy thu ngân.",
        "ex": "すみません、この パスタを 温《あたた》めてください。",
        "exVi": "Xin lỗi, làm ơn hâm nóng hộp mì này giúp tôi."
      },
      {
        "label": "Nhân viên hỏi lại",
        "phrase": "温めますか",
        "meaning": "Câu hỏi quen thuộc khi mua cơm hộp.",
        "ex": "「お弁当《べんとう》は 温《あたた》めますか。」—「はい、お願《ねが》いします。」",
        "exVi": "Có hâm nóng không ạ? — Vâng, nhờ anh ạ."
      },
      {
        "label": "Làm ấm phòng / cơ thể",
        "phrase": "部屋を温める",
        "meaning": "Bật sưởi làm ấm không gian.",
        "ex": "暖房《だんぼう》を つけて 寒《さむ》い 部屋《へや》を 温《あたた》めます。",
        "exVi": "Bật máy sưởi làm ấm căn phòng lạnh."
      }
    ]
  },
  {
    "id": "l2vb-冷やす",
    "jp": "冷やす",
    "reading": "ひやす",
    "group": "I",
    "vi": "làm lạnh / ướp lạnh",
    "masu": "冷やします",
    "te": "冷やして",
    "particle": "[Đồ] を [Nơi] で 冷やす",
    "structure": "[Cái gì] を 冷やします",
    "usage": "Làm mát đồ uống hoặc chườm lạnh chỗ sưng đau.",
    "ex": "冷蔵庫《れいぞうこ》で お茶《ちゃ》を 冷《ひ》やします。",
    "exVi": "Tôi làm lạnh trà trong tủ lạnh.",
    "useCases": [
      {
        "label": "Làm mát đồ uống",
        "phrase": "ジュースを冷やす",
        "meaning": "Để nước giải khát vào tủ lạnh cho mát.",
        "ex": "ビールは 冷蔵庫《れいぞうこ》で よく 冷《ひ》やしてから 飲《の》みます。",
        "exVi": "Bia ướp thật lạnh trong tủ rồi mới uống."
      },
      {
        "label": "Chườm lạnh khi sốt/đau",
        "phrase": "頭を冷やす",
        "meaning": "Chườm khăn lạnh khi bị sốt hay sưng.",
        "ex": "熱《ねつ》が 高い《たか》ときは 水《みず》で 頭《あたま》を 冷《ひ》やします。",
        "exVi": "Khi sốt cao thì chườm mát trán bằng nước."
      },
      {
        "label": "Bảo quản thực phẩm",
        "phrase": "氷で冷やす",
        "meaning": "Giữ tươi đồ ăn bằng đá lạnh.",
        "ex": "生鮮《せいせん》食品《しょくひん》を 氷《こおり》で 冷《ひ》やして 運《はこ》びます。",
        "exVi": "Vận chuyển thực phẩm tươi bằng cách ướp đá."
      }
    ]
  },
  {
    "id": "l2vb-送る",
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
    "id": "l2vb-届く",
    "jp": "届く",
    "reading": "とどく",
    "group": "I",
    "vi": "được giao tới / đến nơi",
    "masu": "届きます",
    "te": "届いて",
    "particle": "[Thư / hàng] が 届く",
    "structure": "[Vật] が [Nơi] に 届きます",
    "usage": "Tự động từ: bưu phẩm, thư hay tin nhắn đã đến tay người nhận.",
    "ex": "明日《あした》、注文《ちゅうもん》した 商品《しょうひん》が 届《とど》きます。",
    "exVi": "Ngày mai món hàng tôi đặt sẽ được giao tới.",
    "useCases": [
      {
        "label": "Hàng giao tới nhà",
        "phrase": "荷物が届く",
        "meaning": "Bưu kiện được chuyển đến tận địa chỉ.",
        "ex": "インターネットで 頼《たの》んだ 本《ほん》が 今日《きょう》 届《とど》きました。",
        "exVi": "Cuốn sách đặt qua mạng hôm nay đã giao tới."
      },
      {
        "label": "Thư / hóa đơn gửi về",
        "phrase": "請求書が届く",
        "meaning": "Giấy tờ hoặc bưu thiếp về hòm thư.",
        "ex": "母《はは》からの 手紙《てがみ》が 三日《みっか》で 届《とど》きました。",
        "exVi": "Thư của mẹ gửi đến sau 3 ngày."
      },
      {
        "label": "Tin nhắn đến kịp",
        "phrase": "連絡が届く",
        "meaning": "Thông báo từ trường hay chỗ làm đã tới.",
        "ex": "学校《がっこう》から 大切《たいせつ》な メールが 届《とど》きました。",
        "exVi": "Email quan trọng từ trường đã gửi tới."
      }
    ]
  },
  {
    "id": "l2vb-使う",
    "jp": "使う",
    "reading": "つかう",
    "group": "I",
    "vi": "sử dụng / dùng",
    "masu": "使います",
    "te": "使って",
    "particle": "[Đồ vật] を 使う",
    "structure": "[Cái gì] を 使います",
    "usage": "Dùng dụng cụ, tiền, thẻ hoặc ngôn ngữ. Nhóm I: つかって.",
    "ex": "レジで ポイントカードを 使《つか》います。",
    "exVi": "Tôi dùng thẻ tích điểm ở quầy thu ngân.",
    "useCases": [
      {
        "label": "Dùng đồ vật hằng ngày",
        "phrase": "箸を使う",
        "meaning": "Sử dụng đũa, kéo hay thiết bị.",
        "ex": "日本《にほん》の 料理《りょうり》は 箸《はし》を 使《つか》って 食《た》べます。",
        "exVi": "Món Nhật ăn bằng đũa."
      },
      {
        "label": "Dùng thẻ / tiền",
        "phrase": "カードを使う",
        "meaning": "Thanh toán hoặc rút tiền bằng thẻ.",
        "ex": "現金《げんきん》が ないときは クレジットカードを 使《つか》います。",
        "exVi": "Khi không có tiền mặt tôi dùng thẻ tín dụng."
      },
      {
        "label": "Dùng tiếng Nhật",
        "phrase": "日本語を使う",
        "meaning": "Vận dụng từ vựng/mẫu câu trong thực tế.",
        "ex": "アルバイト中《ちゅう》は 丁寧《ていねい》な 日本語《にほんご》を 使《つか》います。",
        "exVi": "Khi làm thêm tôi dùng tiếng Nhật lịch sự."
      }
    ]
  },
  {
    "id": "l2vb-要る",
    "jp": "要る",
    "reading": "いる",
    "group": "I",
    "vi": "cần / cần thiết",
    "masu": "要ります",
    "te": "要って",
    "particle": "[Cái gì] が 要る",
    "structure": "[Cái gì] が 要ります",
    "usage": "Nhóm I đặc biệt (đuôi る nhưng chia nhóm I): いります / いって.",
    "ex": "レジ袋《ぶくろ》は 要《い》りません。",
    "exVi": "Tôi không cần túi nilon đâu ạ.",
    "useCases": [
      {
        "label": "Từ chối túi khi mua hàng",
        "phrase": "袋は要りません",
        "meaning": "Cách đáp tự nhiên ở konbini.",
        "ex": "すみません、袋《ふくろ》と スプーンは 要《い》りません。",
        "exVi": "Xin lỗi, tôi không cần túi và thìa đâu."
      },
      {
        "label": "Hỏi có cần giấy tờ không",
        "phrase": "印鑑が要りますか",
        "meaning": "Hỏi điều kiện cần khi làm thủ tục.",
        "ex": "この 申請《しんせい》に 住民票《じゅうみんひょう》が 要《い》りますか。",
        "exVi": "Làm đơn này có cần giấy cư trú không ạ?"
      },
      {
        "label": "Cần thời gian / chi phí",
        "phrase": "お金が要る",
        "meaning": "Nói sự việc đòi hỏi bao nhiêu tiền hoặc thời gian.",
        "ex": "引《ひ》っ越《こ》しには 敷金《しききん》と 礼金《れいきん》が 要《い》ります。",
        "exVi": "Chuyển nhà cần có tiền cọc và tiền lễ."
      }
    ]
  },
  {
    "id": "l2vb-かかる",
    "jp": "かかる",
    "reading": "かかる",
    "group": "I",
    "vi": "tốn / mất (thời gian, tiền)",
    "masu": "かかります",
    "te": "かかって",
    "particle": "[Thời gian / tiền] が かかる",
    "structure": "[Số lượng] かかります",
    "usage": "Diễn tả thời gian di chuyển hoặc chi phí tốn bao nhiêu.",
    "ex": "駅《えき》まで 歩《ある》いて 十分《じゅっぷん》 かかります。",
    "exVi": "Đi bộ tới ga mất 10 phút.",
    "useCases": [
      {
        "label": "Mất thời gian đi lại",
        "phrase": "三十分かかる",
        "meaning": "Hỏi/nói thời gian di chuyển từ A đến B.",
        "ex": "家《いえ》から 学校《がっこう》まで 電車《でんしゃ》で 三十分《さんじゅっぷん》 かかります。",
        "exVi": "Từ nhà đến trường đi tàu mất 30 phút."
      },
      {
        "label": "Tốn chi phí / phụ phí",
        "phrase": "手数料がかかる",
        "meaning": "Chi phí phát sinh khi chuyển tiền hay gửi hàng.",
        "ex": "夜《よる》に ATMを 使《つか》うと 手数料《てすうりょう》が かかります。",
        "exVi": "Dùng ATM buổi tối sẽ mất phí giao dịch."
      },
      {
        "label": "Bị khóa / có điện thoại",
        "phrase": "鍵がかかる",
        "meaning": "Trạng thái cửa khóa hoặc có cuộc gọi tới.",
        "ex": "出《で》かける ときに 鍵《かぎ》が かかっているか 確認《かくにん》します。",
        "exVi": "Khi ra ngoài kiểm tra xem cửa đã khóa chưa."
      }
    ]
  },
  {
    "id": "l2vb-開ける",
    "jp": "開ける",
    "reading": "あける",
    "group": "II",
    "vi": "mở",
    "masu": "開けます",
    "te": "開けて",
    "particle": "[Cửa / hộp / miệng] を 開ける",
    "structure": "[Cái gì] を 開けます",
    "usage": "Tha động từ nhóm II: chủ động mở cửa, nắp, miệng.",
    "ex": "暑《あつ》いですから 窓《まど》を 開《あ》けます。",
    "exVi": "Vì nóng nên tôi mở cửa sổ.",
    "useCases": [
      {
        "label": "Mở cửa / cửa sổ",
        "phrase": "ドアを開ける",
        "meaning": "Mở thông thoáng phòng hoặc mở cửa vào.",
        "ex": "朝《あさ》 起《お》きたら すぐ カーテンと 窓《まど》を 開《あ》けます。",
        "exVi": "Sáng dậy tôi mở rèm và cửa sổ ngay."
      },
      {
        "label": "Mở miệng khi khám",
        "phrase": "口を開ける",
        "meaning": "Làm theo hướng dẫn bác sĩ khám họng.",
        "ex": "「お口《くち》を 大《おお》きく 開《あ》けてください。」",
        "exVi": "Xin hãy há to miệng ra ạ."
      },
      {
        "label": "Mở hộp / tài khoản",
        "phrase": "荷物を開ける",
        "meaning": "Mở gói hàng vừa nhận.",
        "ex": "届《とど》いた ばかりの 小包《こづつみ》を 開《あ》けました。",
        "exVi": "Tôi vừa mở kiện hàng mới giao tới."
      }
    ]
  },
  {
    "id": "l2vb-閉める",
    "jp": "閉める",
    "reading": "しめる",
    "group": "II",
    "vi": "đóng",
    "masu": "閉めます",
    "te": "閉めて",
    "particle": "[Cửa / rèm] を 閉める",
    "structure": "[Cái gì] を 閉めます",
    "usage": "Tha động từ nhóm II (ngược với 開ける): đóng cửa, kéo rèm.",
    "ex": "出《で》かける 前《まえ》に 窓《まど》を 閉《し》めます。",
    "exVi": "Trước khi ra ngoài tôi đóng cửa sổ.",
    "useCases": [
      {
        "label": "Đóng cửa phòng / cửa hàng",
        "phrase": "ドアを閉める",
        "meaning": "Đóng cửa giữ ấm hoặc bảo mật.",
        "ex": "エアコンを つけるので ドアを 閉《し》めてください。",
        "exVi": "Bật máy lạnh nên hãy đóng cửa lại."
      },
      {
        "label": "Thông báo đóng cửa tàu",
        "phrase": "ドアが閉まります",
        "meaning": "Lưu ý hành khách trên sân ga.",
        "ex": "ドアが 閉《し》まりますから 無理《むり》に 乗《の》らないでください。",
        "exVi": "Cửa sắp đóng nên đừng cố chen lên."
      },
      {
        "label": "Kéo rèm buổi tối",
        "phrase": "カーテンを閉める",
        "meaning": "Đóng rèm khi trời tối để nghỉ ngơi.",
        "ex": "夜《よる》に なったら カーテンを しっかり 閉《し》めます。",
        "exVi": "Tối đến thì kéo kín rèm lại."
      }
    ]
  },
  {
    "id": "l2-exp-vb-insatsu",
    "jp": "印刷する",
    "reading": "いんさつする",
    "group": "III",
    "particle": "[Tài liệu] を 印刷する",
    "structure": "コピー機《き》で [Tài liệu] を 印刷します",
    "masu": "印刷します",
    "te": "印刷して",
    "usage": "In tài liệu hoặc ảnh từ điện thoại/USB tại máy đa năng ở konbini.",
    "vi": "in ấn",
    "ex": "コンビニで レポートを 印刷《いんさつ》します。",
    "exVi": "Tôi in báo cáo ở konbini.",
    "useCases": [
      {
        "label": "In bài tập / giấy tờ",
        "phrase": "書類を印刷する",
        "meaning": "In tài liệu PDF ở máy photo konbini.",
        "ex": "USBを 持《も》って コピー機《き》で 印刷《いんさつ》しました。",
        "exVi": "Tôi mang USB ra máy photo để in."
      },
      {
        "label": "In ảnh",
        "phrase": "写真を印刷する",
        "meaning": "In ảnh thẻ hoặc ảnh kỷ niệm.",
        "ex": "スマホから 写真《しゃしん》を 印刷《いんさつ》できます。",
        "exVi": "Có thể in ảnh từ điện thoại."
      },
      {
        "label": "In vé",
        "phrase": "チケットを印刷する",
        "meaning": "Lấy vé đã đặt online tại quầy.",
        "ex": "レジで 予約《よやく》した チケットを 印刷《いんさつ》しました。",
        "exVi": "Tôi đã in vé đặt trước tại quầy."
      }
    ],
    "isExpanded": true
  },
  {
    "id": "l2-exp-vb-charge",
    "jp": "チャージする",
    "reading": "チャージする",
    "group": "III",
    "particle": "[Thẻ] に [Tiền] を チャージする",
    "structure": "レジで [Thẻ] に チャージします",
    "masu": "チャージします",
    "te": "チャージして",
    "usage": "Nạp thêm tiền vào thẻ IC (Suica/PASMO) hoặc ví điện tử tại quầy thu ngân/ATM.",
    "vi": "nạp tiền (vào thẻ)",
    "ex": "レジで Suicaに 千円《せんえん》 チャージします。",
    "exVi": "Tôi nạp 1.000 yên vào thẻ Suica ở quầy thu ngân.",
    "useCases": [
      {
        "label": "Nạp tại quầy thu ngân",
        "phrase": "レジでチャージする",
        "meaning": "Nhờ nhân viên konbini nạp tiền mặt vào thẻ.",
        "ex": "すみません、千円《せんえん》 チャージを お願《ねが》いします。",
        "exVi": "Xin lỗi, nạp giúp tôi 1.000 yên vào thẻ."
      },
      {
        "label": "Nạp tại máy ATM",
        "phrase": "ATMでチャージする",
        "meaning": "Tự thao tác nạp tiền trên cây ATM ở konbini.",
        "ex": "残高《ざんだか》が 少《すく》ないので ATMで チャージします。",
        "exVi": "Vì số dư ít nên tôi nạp thêm ở cây ATM."
      },
      {
        "label": "Kiểm tra số dư sau nạp",
        "phrase": "チャージしてから払う",
        "meaning": "Nạp đủ tiền rồi mới quẹt thanh toán.",
        "ex": "カードに チャージしてから 弁当《べんとう》を 買《か》います。",
        "exVi": "Nạp tiền vào thẻ xong rồi mới mua cơm hộp."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "店",
    "on": "テン",
    "kun": "みせ",
    "vi": "cửa hàng",
    "compounds": [
      {
        "jp": "店員",
        "reading": "てんいん",
        "vi": "nhân viên cửa hàng",
        "inLesson": true
      },
      {
        "jp": "店",
        "reading": "みせ",
        "vi": "cửa hàng / tiệm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "買",
    "on": "バイ",
    "kun": "か(う)",
    "vi": "MÃI",
    "compounds": [
      {
        "jp": "買います",
        "reading": "かいます",
        "vi": "mua",
        "inLesson": true
      },
      {
        "jp": "買い物",
        "reading": "かいもの",
        "vi": "việc mua sắm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "売",
    "on": "バイ",
    "kun": "う・る",
    "vi": "bán",
    "compounds": [
      {
        "jp": "売る",
        "reading": "うる",
        "vi": "bán",
        "inLesson": true
      },
      {
        "jp": "売り場",
        "reading": "うりば",
        "vi": "quầy bán hàng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "入",
    "on": "ニュウ",
    "kun": "はい・る",
    "vi": "vào",
    "compounds": [
      {
        "jp": "入る",
        "reading": "はいる",
        "vi": "vào / đi vào",
        "inLesson": true
      },
      {
        "jp": "入口",
        "reading": "いりぐち",
        "vi": "lối vào",
        "inLesson": true
      }
    ]
  },
  {
    "char": "出",
    "on": "シュツ",
    "kun": "で・る",
    "vi": "ra",
    "compounds": [
      {
        "jp": "出る",
        "reading": "でる",
        "vi": "ra / rời khỏi",
        "inLesson": true
      },
      {
        "jp": "出口",
        "reading": "でぐち",
        "vi": "lối ra",
        "inLesson": true
      }
    ]
  },
  {
    "char": "口",
    "on": "コウ",
    "kun": "くち",
    "vi": "miệng",
    "compounds": [
      {
        "jp": "口",
        "reading": "くち",
        "vi": "miệng",
        "inLesson": true
      },
      {
        "jp": "入口",
        "reading": "いりぐち",
        "vi": "lối vào (Bài 2)",
        "inLesson": true
      },
      {
        "jp": "出口",
        "reading": "でぐち",
        "vi": "lối ra (Bài 2)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "開",
    "on": "カイ",
    "kun": "あ・く / ひら・く",
    "vi": "mở",
    "compounds": [
      {
        "jp": "開ける",
        "reading": "あける",
        "vi": "mở ra",
        "inLesson": true
      },
      {
        "jp": "開く",
        "reading": "ひらく",
        "vi": "mở (tài khoản/cửa)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "閉",
    "on": "ヘイ",
    "kun": "し・める / と・じる",
    "vi": "đóng",
    "compounds": [
      {
        "jp": "閉める",
        "reading": "しめる",
        "vi": "đóng lại",
        "inLesson": true
      },
      {
        "jp": "閉店",
        "reading": "へいてん",
        "vi": "đóng cửa tiệm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "持",
    "on": "ジ",
    "kun": "も・つ",
    "vi": "cầm / mang",
    "compounds": [
      {
        "jp": "持つ",
        "reading": "もつ",
        "vi": "cầm, mang",
        "inLesson": true
      },
      {
        "jp": "持ち帰り",
        "reading": "もちかえり",
        "vi": "mang về",
        "inLesson": true
      }
    ]
  },
  {
    "char": "使",
    "on": "シ",
    "kun": "つか・う",
    "vi": "sử dụng",
    "compounds": [
      {
        "jp": "使う",
        "reading": "つかう",
        "vi": "sử dụng",
        "inLesson": true
      },
      {
        "jp": "使用",
        "reading": "しよう",
        "vi": "việc sử dụng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "作",
    "on": "サク",
    "kun": "つく・る",
    "vi": "làm / chế tạo",
    "compounds": [
      {
        "jp": "作る",
        "reading": "つくる",
        "vi": "làm / nấu (động từ của bài)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "物",
    "on": "ブツ・モツ",
    "kun": "もの",
    "vi": "VẬT",
    "compounds": [
      {
        "jp": "食べ物",
        "reading": "たべもの",
        "vi": "đồ ăn",
        "inLesson": true
      },
      {
        "jp": "飲み物",
        "reading": "のみもの",
        "vi": "đồ uống",
        "inLesson": true
      },
      {
        "jp": "買い物",
        "reading": "かいもの",
        "vi": "mua sắm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "品",
    "on": "ヒン",
    "kun": "しな",
    "vi": "hàng hóa / phẩm",
    "compounds": [
      {
        "jp": "商品",
        "reading": "しょうひん",
        "vi": "sản phẩm",
        "inLesson": true
      },
      {
        "jp": "品物",
        "reading": "しなもの",
        "vi": "món hàng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "食",
    "on": "ショク",
    "kun": "た(べる)",
    "vi": "THỰC",
    "compounds": [
      {
        "jp": "食べます",
        "reading": "たべます",
        "vi": "ăn",
        "inLesson": true
      },
      {
        "jp": "食べ物",
        "reading": "たべもの",
        "vi": "đồ ăn",
        "inLesson": true
      },
      {
        "jp": "食事",
        "reading": "しょくじ",
        "vi": "bữa ăn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "飲",
    "on": "イン",
    "kun": "の(む)",
    "vi": "ẨM",
    "compounds": [
      {
        "jp": "飲みます",
        "reading": "のみます",
        "vi": "uống",
        "inLesson": true
      },
      {
        "jp": "飲み物",
        "reading": "のみもの",
        "vi": "đồ uống *(không đọc のみます!)*",
        "inLesson": true
      }
    ]
  },
  {
    "char": "茶",
    "on": "チャ",
    "kun": "—",
    "vi": "trà",
    "compounds": [
      {
        "jp": "お茶",
        "reading": "おちゃ",
        "vi": "trà",
        "inLesson": true
      },
      {
        "jp": "茶色",
        "reading": "ちゃいろ",
        "vi": "màu nâu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "肉",
    "on": "ニク",
    "kun": "—",
    "vi": "NHỤC",
    "compounds": [
      {
        "jp": "肉",
        "reading": "にく",
        "vi": "thịt",
        "inLesson": true
      },
      {
        "jp": "牛肉",
        "reading": "ぎゅうにく",
        "vi": "thịt bò",
        "inLesson": true
      },
      {
        "jp": "豚肉",
        "reading": "ぶたにく",
        "vi": "thịt lợn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "魚",
    "on": "ギョ",
    "kun": "さかな",
    "vi": "cá",
    "compounds": [
      {
        "jp": "魚",
        "reading": "さかな",
        "vi": "cá",
        "inLesson": true
      }
    ]
  },
  {
    "char": "野",
    "on": "ヤ",
    "kun": "の",
    "vi": "DÃ",
    "compounds": [
      {
        "jp": "野菜",
        "reading": "やさい",
        "vi": "rau củ",
        "inLesson": true
      },
      {
        "jp": "野球",
        "reading": "やきゅう",
        "vi": "bóng chày",
        "inLesson": true
      },
      {
        "jp": "上野",
        "reading": "うえの",
        "vi": "Ueno (địa danh)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "菜",
    "on": "サイ",
    "kun": "な",
    "vi": "rau / món rau",
    "compounds": [
      {
        "jp": "野菜",
        "reading": "やさい",
        "vi": "rau củ",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l2-g-1",
    "title": "〜をください",
    "formula": "N + をください",
    "useVi": "Dùng để yêu cầu mua hoặc xin đồ vật một cách lịch sự.",
    "examples": [
      {
        "jp": "おにぎりを 二《ふた》つ ください。",
        "vi": "Cho tôi 2 cái cơm nắm."
      },
      {
        "jp": "レシートと お箸《はし》を ください。",
        "vi": "Cho tôi xin hóa đơn và đôi đũa."
      }
    ],
    "dialogueJp": "おにぎりを 二《ふた》つ ください。",
    "dialogueVi": "Cho tôi 2 cái cơm nắm.",
    "priority": 1
  },
  {
    "id": "l2-g-3",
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
    "priority": 1
  },
  {
    "id": "l2-g-4",
    "title": "〜ましょうか",
    "formula": "V-ます (bỏ ます) + ましょうか",
    "useVi": "Dùng để chủ động đề nghị giúp đỡ người khác hoặc rủ cùng làm.",
    "examples": [
      {
        "jp": "おにぎりを 温《あたた》めましょうか。",
        "vi": "Tôi hâm nóng cơm nắm giúp quý khách nhé?"
      },
      {
        "jp": "荷物《にもつ》を 持《も》ちましょうか。",
        "vi": "Để tôi xách giúp bạn hành lý nhé?"
      }
    ],
    "dialogueJp": "おにぎりを 温《あたた》めましょうか。",
    "dialogueVi": "Tôi hâm nóng cơm nắm giúp quý khách nhé?",
    "priority": 1
  },
  {
    "id": "l2-g-5",
    "title": "〜ませんか",
    "formula": "V-ます (bỏ ます) + ませんか",
    "useVi": "Dùng để mời rủ ai đó cùng làm gì một cách lịch sự.",
    "examples": [
      {
        "jp": "一緒《いっしょ》に お茶《ちゃ》を 飲《の》みませんか。",
        "vi": "Cùng uống trà không bạn?"
      },
      {
        "jp": "週末《しゅうまつ》、一緒《いっしょ》に 買《か》い物《もの》に 行《い》きませんか。",
        "vi": "Cuối tuần cùng đi mua sắm không?"
      }
    ],
    "dialogueJp": "一緒《いっしょ》に お茶《ちゃ》を 飲《の》みませんか。",
    "dialogueVi": "Cùng uống trà không bạn?",
    "priority": 1
  },
  {
    "id": "l2-g-6",
    "title": "〜ので",
    "formula": "V/いA-ふつう・なA/N-な + ので",
    "useVi": "Dùng để trình bày lý do một cách nhẹ nhàng, lịch sự khi nhờ vả hay xin phép.",
    "examples": [
      {
        "jp": "荷物《にもつ》が 重《おも》いので、宅配便《たくはいびん》で 送《おく》ります。",
        "vi": "Vì hành lý nặng nên tôi gửi bằng chuyển phát nhanh."
      },
      {
        "jp": "風邪《かぜ》を ひいたので、今日《きょう》は 休《やす》みたいです。",
        "vi": "Vì bị cảm nên hôm nay em xin nghỉ ạ."
      }
    ],
    "dialogueJp": "荷物《にもつ》が 重《おも》いので、宅配便《たくはいびん》で 送《おく》ります。",
    "dialogueVi": "Vì hành lý nặng nên tôi gửi bằng chuyển phát nhanh.",
    "priority": 1
  },
  {
    "id": "l2-g-12",
    "title": "〜てください",
    "formula": "V-て + ください",
    "useVi": "Dùng để yêu cầu hoặc nhờ vả người khác làm việc gì lịch sự.",
    "examples": [
      {
        "jp": "この お弁当《べんとう》を 温《あたた》めてください。",
        "vi": "Làm ơn hâm nóng hộp cơm này giúp tôi."
      },
      {
        "jp": "番号札《ばんごうふだ》を 取《と》って こちらに 書《か》いてください。",
        "vi": "Hãy lấy số thứ tự và viết vào đây."
      }
    ],
    "dialogueJp": "この お弁当《べんとう》を 温《あたた》めてください。",
    "dialogueVi": "Làm ơn hâm nóng hộp cơm này giúp tôi.",
    "priority": 1
  },
  {
    "id": "l2-g-13",
    "title": "〜てもいいですか",
    "formula": "V-て + もいいですか",
    "useVi": "Dùng để xin phép người khác xem mình làm việc gì có được không.",
    "examples": [
      {
        "jp": "カードで 払《はら》ってもいいですか。",
        "vi": "Tôi trả bằng thẻ có được không ạ?"
      },
      {
        "jp": "ここで 写真《しゃしん》を 撮《と》ってもいいですか。",
        "vi": "Tôi chụp ảnh ở đây được không ạ?"
      }
    ],
    "dialogueJp": "カードで 払《はら》ってもいいですか。",
    "dialogueVi": "Tôi trả bằng thẻ có được không ạ?",
    "priority": 1
  },
  {
    "id": "l2-g-14",
    "title": "〜から",
    "formula": "[Câu / mệnh đề nguyên nhân] から、[Kết quả]",
    "useVi": "Dùng để nối nguyên nhân khách quan hoặc chủ quan dẫn đến kết quả.",
    "examples": [
      {
        "jp": "安《やす》いですから、二《ふた》つ 買《か》います。",
        "vi": "Vì rẻ nên tôi mua hai cái."
      },
      {
        "jp": "雨《あめ》が 降《ふ》っているから、傘《かさ》を 持《も》って 行《い》きます。",
        "vi": "Vì trời đang mưa nên tôi mang theo ô."
      }
    ],
    "dialogueJp": "安《やす》いですから、二《ふた》つ 買《か》います。",
    "dialogueVi": "Vì rẻ nên tôi mua hai cái.",
    "priority": 1
  },
  {
    "id": "l2-g-2",
    "title": "〜がほしいです",
    "formula": "N + がほしいです",
    "useVi": "Dùng để bày tỏ mong muốn có được một đồ vật nào đó.",
    "examples": [
      {
        "jp": "新《あたら》しい 傘《かさ》が ほしいです。",
        "vi": "Tôi muốn có một chiếc ô mới."
      },
      {
        "jp": "冷《つめ》たい 水《みず》が ほしいです。",
        "vi": "Tôi muốn uống nước lạnh."
      }
    ],
    "dialogueJp": "新《あたら》しい 傘《かさ》が ほしいです。",
    "dialogueVi": "Tôi muốn có một chiếc ô mới.",
    "priority": 2
  },
  {
    "id": "l2-g-7",
    "title": "〜たり〜たり",
    "formula": "V₁-たり V₂-たり します",
    "useVi": "Dùng để liệt kê vài hành động tiêu biểu trong số nhiều việc đã làm.",
    "examples": [
      {
        "jp": "週末《しゅうまつ》は 掃除《そうじ》したり 洗濯《せんたく》したり します。",
        "vi": "Cuối tuần tôi dọn dẹp, giặt giũ và làm nhiều việc khác."
      },
      {
        "jp": "休《やす》みの 日《ひ》は 買《か》い物《もの》を したり 映画《えいが》を 見《み》たり します。",
        "vi": "Ngày nghỉ tôi đi mua sắm, xem phim này nọ."
      }
    ],
    "dialogueJp": "週末《しゅうまつ》は 掃除《そうじ》したり 洗濯《せんたく》したり します。",
    "dialogueVi": "Cuối tuần tôi dọn dẹp, giặt giũ và làm nhiều việc khác.",
    "priority": 2
  },
  {
    "id": "l2-g-9",
    "title": "〜前に",
    "formula": "V-る / N の + 前に",
    "useVi": "Dùng để chỉ một việc được thực hiện trước một hành động hoặc mốc thời gian khác.",
    "examples": [
      {
        "jp": "出《で》かける 前《まえ》に 天気予報《てんきよほう》を 見《み》ます。",
        "vi": "Trước khi ra ngoài tôi xem dự báo thời tiết."
      },
      {
        "jp": "レジに 並《なら》ぶ 前《まえ》に ポイントカードを 出《だ》しておきます。",
        "vi": "Trước khi xếp hàng tính tiền tôi lấy sẵn thẻ điểm."
      }
    ],
    "dialogueJp": "出《で》かける 前《まえ》に 天気予報《てんきよほう》を 見《み》ます。",
    "dialogueVi": "Trước khi ra ngoài tôi xem dự báo thời tiết.",
    "priority": 2
  },
  {
    "id": "l2-g-10",
    "title": "〜後で",
    "formula": "V-た / N の + 後で",
    "useVi": "Dùng để chỉ hành động xảy ra sau khi một việc khác kết thúc.",
    "examples": [
      {
        "jp": "仕事《しごと》が 終《お》わった 後《あと》で コンビニへ 行《い》きます。",
        "vi": "Sau khi tan làm tôi ghé cửa hàng tiện lợi."
      },
      {
        "jp": "薬《くすり》は 食事《しょくじ》の 後《あと》で 飲《の》んでください。",
        "vi": "Hãy uống thuốc sau bữa ăn."
      }
    ],
    "dialogueJp": "仕事《しごと》が 終《お》わった 後《あと》で コンビニへ 行《い》きます。",
    "dialogueVi": "Sau khi tan làm tôi ghé cửa hàng tiện lợi.",
    "priority": 2
  },
  {
    "id": "l2-g-11",
    "title": "〜てはいけません",
    "formula": "V-て + はいけません",
    "useVi": "Dùng để biểu thị điều bị cấm hoặc không được phép làm.",
    "examples": [
      {
        "jp": "この 部屋《へや》で タバコを 吸《す》ってはいけません。",
        "vi": "Không được hút thuốc trong căn phòng này."
      },
      {
        "jp": "病院《びょういん》の 中《なか》で 大《おお》きい 声《こえ》を 出《だ》してはいけません。",
        "vi": "Không được nói to trong bệnh viện."
      }
    ],
    "dialogueJp": "この 部屋《へや》で タバコを 吸《す》ってはいけません。",
    "dialogueVi": "Không được hút thuốc trong căn phòng này.",
    "priority": 2
  },
  {
    "id": "l2-g-8",
    "title": "〜ながら",
    "formula": "V₁-ます (bỏ ます) + ながら、V₂",
    "useVi": "Dùng để diễn tả hai hành động xảy ra đồng thời bởi cùng một người.",
    "examples": [
      {
        "jp": "音楽《おんがく》を 聞《き》きながら 歩《ある》きます。",
        "vi": "Tôi vừa nghe nhạc vừa đi bộ."
      },
      {
        "jp": "地図《ちず》を 見《み》ながら 駅《えき》へ 行《い》きます。",
        "vi": "Tôi vừa xem bản đồ vừa đi ra ga."
      }
    ],
    "dialogueJp": "音楽《おんがく》を 聞《き》きながら 歩《ある》きます。",
    "dialogueVi": "Tôi vừa nghe nhạc vừa đi bộ.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["mashouka-masenka"]!,
    COMPARISON_TABLES["node-kara"]!,
    COMPARISON_TABLES["tai-hoshii"]!,
    COMPARISON_TABLES["tekara-atode-maeni"]!,
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: [...BASE.dialogues, ...EXTRA_DIALOGUES],
  listening: BASE.listening,
  reading: {
  "title": "Buổi tối ở konbini gần trường",
  "paragraphs": [
    "私《わたし》は リンです。学校《がっこう》の 近《ちか》くに コンビニが あります。晩《ばん》、私《わたし》は よく コンビニへ 行《い》きます。",
    "今日《きょう》は お弁当《べんとう》と お茶《ちゃ》を 買《か》いました。お弁当《べんとう》は 五百円《ごひゃくえん》、お茶《ちゃ》は 百三十円《ひゃくさんじゅうえん》です。全部《ぜんぶ》で 六百三十円《ろっぴゃくさんじゅうえん》です。",
    "店員《てんいん》さんは いつも「いらっしゃいませ」と 言《い》います。私《わたし》は カードで 払《はら》いました。お弁当《べんとう》は おいしかったです。明日《あした》も コンビニへ 行《い》きます。"
  ],
  "questions": [
    {
      "q": "コンビニは どこに ありますか。",
      "options": [
        "学校《がっこう》の 近《ちか》く",
        "教室《きょうしつ》",
        "友達《ともだち》の 近《ちか》く"
      ],
      "answer": 0,
      "explain": "Đoạn 1: 学校の近くにコンビニがあります — konbini ở gần trường."
    },
    {
      "q": "全部《ぜんぶ》で いくらですか。",
      "options": [
        "六百三十円《ろっぴゃくさんじゅうえん》",
        "五百円《ごひゃくえん》",
        "百三十円《ひゃくさんじゅうえん》"
      ],
      "answer": 0,
      "explain": "Đoạn 2: 全部で六百三十円です — tổng cộng 630 yên (500 + 130)."
    },
    {
      "q": "リンさんは 何《なに》で 払《はら》いましたか。",
      "options": [
        "現金《げんきん》",
        "カード",
        "ポイント"
      ],
      "answer": 1,
      "explain": "Đoạn 3: カードで払いました — Linh đã trả bằng thẻ."
    },
    {
      "q": "リンさんは いつ また コンビニへ 行《い》きますか。",
      "options": [
        "今日《きょう》の 朝《あさ》",
        "明日《あした》",
        "来週《らいしゅう》"
      ],
      "answer": 1,
      "explain": "Đoạn 3: 明日もコンビニへ行きます — ngày mai Linh lại đến konbini."
    }
  ]
},
  readings: [
  {
    "title": "Buổi tối ở konbini gần trường",
    "paragraphs": [
      "私《わたし》は リンです。学校《がっこう》の 近《ちか》くに コンビニが あります。晩《ばん》、私《わたし》は よく コンビニへ 行《い》きます。",
      "今日《きょう》は お弁当《べんとう》と お茶《ちゃ》を 買《か》いました。お弁当《べんとう》は 五百円《ごひゃくえん》、お茶《ちゃ》は 百三十円《ひゃくさんじゅうえん》です。全部《ぜんぶ》で 六百三十円《ろっぴゃくさんじゅうえん》です。",
      "店員《てんいん》さんは いつも「いらっしゃいませ」と 言《い》います。私《わたし》は カードで 払《はら》いました。お弁当《べんとう》は おいしかったです。明日《あした》も コンビニへ 行《い》きます。"
    ],
    "questions": [
      {
        "q": "コンビニは どこに ありますか。",
        "options": [
          "学校《がっこう》の 近《ちか》く",
          "教室《きょうしつ》",
          "友達《ともだち》の 近《ちか》く"
        ],
        "answer": 0,
        "explain": "Đoạn 1: 学校の近くにコンビニがあります — konbini ở gần trường."
      },
      {
        "q": "全部《ぜんぶ》で いくらですか。",
        "options": [
          "六百三十円《ろっぴゃくさんじゅうえん》",
          "五百円《ごひゃくえん》",
          "百三十円《ひゃくさんじゅうえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: 全部で六百三十円です — tổng cộng 630 yên (500 + 130)."
      },
      {
        "q": "リンさんは 何《なに》で 払《はら》いましたか。",
        "options": [
          "現金《げんきん》",
          "カード",
          "ポイント"
        ],
        "answer": 1,
        "explain": "Đoạn 3: カードで払いました — Linh đã trả bằng thẻ."
      },
      {
        "q": "リンさんは いつ また コンビニへ 行《い》きますか。",
        "options": [
          "今日《きょう》の 朝《あさ》",
          "明日《あした》",
          "来週《らいしゅう》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 明日もコンビニへ行きます — ngày mai Linh lại đến konbini."
      }
    ]
  },
  {
    "title": "Mua bữa trưa ở konbini",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》、授業《じゅぎょう》の 後《あと》、学校《がっこう》の 近《ちか》くの コンビニへ 行《い》きます。おにぎりと コーヒーを 買《か》います。",
      "おにぎりは 百二十円《ひゃくにじゅうえん》です。コーヒーは 百五十円《ひゃくごじゅうえん》です。全部《ぜんぶ》で 二百七十円《にひゃくななじゅうえん》です。",
      "千円《せんえん》を 払《はら》いました。お釣《つ》りは 七百三十円《ななひゃくさんじゅうえん》です。おにぎりは おいしかったです。"
    ],
    "questions": [
      {
        "q": "リンさんは 何《なに》を 買《か》いましたか。",
        "options": [
          "お弁当《べんとう》と お茶《ちゃ》",
          "おにぎりと コーヒー",
          "サンドイッチと ジュース"
        ],
        "answer": 1,
        "explain": "Đoạn 1: Linh mua cơm nắm và cà phê."
      },
      {
        "q": "全部《ぜんぶ》で いくらですか。",
        "options": [
          "二百七十円《にひゃくななじゅうえん》",
          "百五十円《ひゃくごじゅうえん》",
          "千円《せんえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: 120 + 150 = 270 yên tất cả."
      },
      {
        "q": "お釣《つ》りは いくらでしたか。",
        "options": [
          "百二十円《ひゃくにじゅうえん》",
          "七百円《ななひゃくえん》",
          "七百三十円《ななひゃくさんじゅうえん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: trả 1.000 yên, tiền thừa là 730 yên."
      },
      {
        "q": "リンさんは いつ コンビニへ 行《い》きますか。",
        "options": [
          "授業《じゅぎょう》の 前《まえ》",
          "授業《じゅぎょう》の 後《あと》",
          "夜中《よなか》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 今日の授業の後、コンビニへ行きます."
      }
    ]
  },
  {
    "title": "Mua ô và pin ở konbini",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》、コンビニへ 行《い》きます。傘《かさ》と 電池《でんち》を 買《か》います。",
      "傘《かさ》は 七百円《ななひゃくえん》です。電池《でんち》は 四百円《よんひゃくえん》です。全部《ぜんぶ》で 千百円《せんひゃくえん》です。",
      "二千円《にせんえん》を 払《はら》いました。お釣《つ》りは 九百円《きゅうひゃくえん》です。店員《てんいん》さんに「袋《ふくろ》を ください」と 言《い》いました。"
    ],
    "questions": [
      {
        "q": "リンさんは 何《なに》を 買《か》いましたか。",
        "options": [
          "傘《かさ》と 電池《でんち》",
          "傘《かさ》と 新聞《しんぶん》",
          "電池《でんち》と 雑誌《ざっし》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Linh mua ô và pin."
      },
      {
        "q": "全部《ぜんぶ》で いくらですか。",
        "options": [
          "七百円《ななひゃくえん》",
          "千百円《せんひゃくえん》",
          "二千円《にせんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 700 + 400 = 1.100 yên tất cả."
      },
      {
        "q": "リンさんは 店員《てんいん》さんに 何《なに》と 言《い》いましたか。",
        "options": [
          "「温《あたた》めてください」",
          "「カードで 払《はら》います」",
          "「袋《ふくろ》を ください」"
        ],
        "answer": 2,
        "explain": "Đoạn 3: Linh nói “Cho tôi một cái túi”."
      },
      {
        "q": "リンさんは 店員《てんいん》さんに 何《なに》を 払《はら》いましたか。",
        "options": [
          "千円《せんえん》",
          "二千円《にせんえん》",
          "千百円《せんひゃくえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 二千円を払いました — Linh đã trả 2000 yên."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「お釣り」の意味は？",
    "options": [
      "tiền thừa thối lại",
      "hóa đơn",
      "túi đựng đồ",
      "thẻ điểm"
    ],
    "answer": 0,
    "explain": "お釣り (おつり) = tiền thừa khi trả bằng tờ tiền lớn hơn giá."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「てんいん」はどれですか。",
    "options": [
      "店員",
      "会計",
      "現金",
      "全部"
    ],
    "answer": 0,
    "explain": "てんいん = 店員 = nhân viên cửa hàng."
  },
  {
    "type": "Điền vào câu",
    "q": "おにぎりを 二《ふた》つ ＿＿。",
    "options": [
      "ください",
      "あります",
      "いくら",
      "でした"
    ],
    "answer": 0,
    "explain": "Mẫu mua đồ: [đồ] を [số lượng] ください — cho tôi hai cái cơm nắm."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「全部で」の意味は？",
    "options": [
      "tất cả cộng lại",
      "một cái",
      "tiền mặt",
      "ở đây"
    ],
    "answer": 0,
    "explain": "全部で = tổng cộng — câu nhân viên nói khi tính tiền."
  },
  {
    "type": "Điền vào câu",
    "q": "カード ＿＿ 払《はら》います。",
    "options": [
      "を",
      "で",
      "へ",
      "と"
    ],
    "answer": 1,
    "explain": "Phương tiện thanh toán đi với で: カードで払います."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「一つ」の読み方は？",
    "options": [
      "いちつ",
      "ひとつ",
      "ひとつう",
      "いっつ"
    ],
    "answer": 1,
    "explain": "Đếm đồ vật: 一つ đọc là ひとつ, không đọc いちつ."
  },
  {
    "type": "Điền vào câu",
    "q": "この パンは ＿＿ですか。(hỏi giá)",
    "options": [
      "いくつ",
      "いくら",
      "どれ",
      "います"
    ],
    "answer": 1,
    "explain": "Hỏi giá dùng いくら: このパンはいくらですか."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi mua trà?",
    "options": [
      "お茶をください",
      "お茶はください",
      "お茶にください",
      "お茶とください"
    ],
    "answer": 0,
    "explain": "Mẫu 〜をください: món đồ đi với を."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「温めてください」の意味は？",
    "options": [
      "Làm ơn hâm nóng giúp",
      "Làm ơn để lạnh giúp",
      "Làm ơn mở ra giúp",
      "Làm ơn gói lại giúp"
    ],
    "answer": 0,
    "explain": "温める = hâm nóng, + てください (Bài 1) = làm ơn hâm nóng giúp."
  },
  {
    "type": "Điền vào câu",
    "q": "傘《かさ》は ＿＿か。(hỏi còn hàng không)",
    "options": [
      "あります",
      "いきます",
      "たべます",
      "よみます"
    ],
    "answer": 0,
    "explain": "Hỏi còn hàng: [đồ] はありますか — 傘はありますか."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Khi không cần túi nilon ở konbini, bạn nói câu nào?",
    "options": [
      "袋《ふくろ》は 要《い》りません",
      "温《あたた》めてください",
      "箸《はし》を ください",
      "現金《げんきん》だけです"
    ],
    "answer": 0,
    "explain": "袋は要りません = Tôi không cần túi."
  },
  {
    "type": "Nghe hiểu",
    "q": "Nhân viên hỏi「温《あたた》めますか」nghĩa là gì?",
    "options": [
      "Bạn có mang thẻ điểm không?",
      "Bạn có muốn hâm nóng không?",
      "Bạn có dùng túi không?",
      "Bạn trả bằng thẻ à?"
    ],
    "answer": 1,
    "explain": "温めますか = Quý khách có muốn hâm nóng không?"
  },
  {
    "type": "Động từ",
    "q": "「並《なら》ぶ」ở quầy thu ngân nghĩa là gì?",
    "options": [
      "Thanh toán",
      "Xếp hàng",
      "Đóng gói",
      "Trả lại"
    ],
    "answer": 1,
    "explain": "並ぶ (ならぶ) = xếp hàng."
  },
  {
    "type": "Ngữ pháp",
    "q": "Câu nào dùng đúng mẫu rủ rê lịch sự?",
    "options": [
      "一緒《いっしょ》に 買《か》いませんか",
      "一緒《いっしょ》に 買《か》うてください",
      "一緒《いっしょ》に 買《か》いますか",
      "一緒《いっしょ》に 買《か》ってはいけません"
    ],
    "answer": 0,
    "explain": "V-ませんか dùng để mời rủ lịch sự."
  },
  {
    "type": "Tính từ",
    "q": "Từ nào là tính từ đuôi な?",
    "options": [
      "安《やす》い",
      "冷《つめ》たい",
      "便利《べんり》",
      "辛《から》い"
    ],
    "answer": 2,
    "explain": "便利 (べんり) là tính từ đuôi な."
  }
],
});
