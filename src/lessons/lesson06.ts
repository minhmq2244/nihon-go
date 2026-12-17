import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[5]!;

export const LESSON_06: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Mua sắm",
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
    "id": "l6-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l6v-店",
        "jp": "店",
        "reading": "みせ",
        "vi": "cửa hàng / tiệm",
        "ex": "この 店《みせ》は 洋服《ようふく》が 安《やす》いです。",
        "exVi": "Cửa hàng này quần áo rất rẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-デパート",
        "jp": "デパート",
        "reading": "デパート",
        "vi": "Trung tâm thương mại, bách hóa",
        "ex": "デパートの 上《うえ》の 階《かい》で プレゼント用《よう》の カバンを 探《さが》します。",
        "exVi": "Tôi tìm mua túi làm quà tặng ở tầng trên trung tâm thương mại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-スーパー",
        "jp": "スーパー",
        "reading": "スーパー",
        "vi": "Siêu thị",
        "ex": "仕事《しごと》帰《がえ》りに 駅前《えきまえ》の スーパーで 食材《しょくざい》を まとめ買《が》いします。",
        "exVi": "Tan làm về tôi ghé siêu thị trước ga mua đồ nấu ăn cả thể.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-市場",
        "jp": "市場",
        "reading": "いちば",
        "vi": "chợ",
        "ex": "朝《あさ》 早《はや》く 市場《いちば》へ 魚《さかな》を 買《か》いに 行《い》きます。",
        "exVi": "Sáng sớm tôi đi chợ mua cá.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-fuku",
        "jp": "服",
        "reading": "ふく",
        "vi": "quần áo (nói chung)",
        "ex": "服《ふく》を 買《か》います。",
        "exVi": "Tôi mua quần áo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-shatsu",
        "jp": "シャツ",
        "reading": "シャツ",
        "vi": "áo sơ mi",
        "ex": "白《しろ》い シャツは 三千円《さんぜんえん》です。",
        "exVi": "Áo sơ mi trắng là 3.000 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-zubon",
        "jp": "ズボン",
        "reading": "ズボン",
        "vi": "quần dài",
        "ex": "ズボンは 四千円《よんせんえん》です。",
        "exVi": "Quần dài là 4.000 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-sukaato",
        "jp": "スカート",
        "reading": "スカート",
        "vi": "váy / chân váy",
        "ex": "スカートは 長《なが》いです。",
        "exVi": "Váy thì dài.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-kutsu",
        "jp": "靴",
        "reading": "くつ",
        "vi": "giày",
        "ex": "靴《くつ》は 五千円《ごせんえん》です。",
        "exVi": "Đôi giày là 5.000 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-boushi",
        "jp": "帽子",
        "reading": "ぼうし",
        "vi": "mũ / nón",
        "ex": "帽子《ぼうし》は 二千円《にせんえん》です。",
        "exVi": "Cái mũ là 2.000 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-kaban",
        "jp": "鞄",
        "reading": "かばん",
        "vi": "túi xách / cặp",
        "ex": "鞄《かばん》は 四千五百円《よんせんごひゃくえん》です。",
        "exVi": "Cái túi là 4.500 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-時計",
        "jp": "時計",
        "reading": "とけい",
        "vi": "Đồng hồ",
        "ex": "試験《しけん》の ときに 便利《べんり》な シンプルな 腕時計《うでどけい》を 買《か》いました。",
        "exVi": "Tôi mua một chiếc đồng hồ đeo tay đơn giản tiện khi đi thi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-megane",
        "jp": "眼鏡",
        "reading": "めがね",
        "vi": "kính mắt",
        "ex": "眼鏡《めがね》を かけます。",
        "exVi": "Tôi đeo kính.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-化粧品",
        "jp": "化粧品",
        "reading": "けしょうひん",
        "vi": "mỹ phẩm",
        "ex": "一階《いっかい》は 化粧品《けしょうひん》の 売《う》り場《ば》です。",
        "exVi": "Tầng 1 là quầy mỹ phẩm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-薬",
        "jp": "薬",
        "reading": "くすり",
        "vi": "thuốc",
        "ex": "ドラッグストアで 常備薬《じょうびやく》と 絆創膏《ばんそうこう》を 買《か》いました。",
        "exVi": "Tôi mua thuốc dự phòng và băng cá nhân ở hiệu thuốc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-文房具",
        "jp": "文房具",
        "reading": "ぶんぼうぐ",
        "vi": "văn phòng phẩm",
        "ex": "ノートや ペンなどの 文房具《ぶんぼうぐ》を 買《か》います。",
        "exVi": "Tôi mua văn phòng phẩm như vở và bút.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-本",
        "jp": "本",
        "reading": "ほん",
        "vi": "Sách",
        "ex": "大《おお》きい 本屋《ほんや》で 日本語《にほんご》の 小説《しょうせつ》を 一冊《いっさつ》 買《か》いました。",
        "exVi": "Tôi mua một cuốn tiểu thuyết tiếng Nhật ở hiệu sách lớn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-雑誌",
        "jp": "雑誌",
        "reading": "ざっし",
        "vi": "Tạp chí",
        "ex": "ファッション雑誌《ざっし》を 見《み》ながら 今季《こんき》の コートを 選《えら》びます。",
        "exVi": "Tôi vừa xem tạp chí thời trang vừa chọn áo khoác mùa này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-新聞",
        "jp": "新聞",
        "reading": "しんぶん",
        "vi": "Tờ báo",
        "ex": "毎朝《まいあさ》 コンビニの ラックで スポーツ新聞《しんぶん》を 見《み》ます。",
        "exVi": "Mỗi sáng tôi xem báo thể thao ở kệ báo trong konbini.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-玩具",
        "jp": "玩具",
        "reading": "おもちゃ",
        "vi": "đồ chơi",
        "ex": "弟《おとうと》に 玩具《おもちゃ》を 買《か》って 帰《かえ》ります。",
        "exVi": "Tôi mua đồ chơi về cho em trai.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-家具",
        "jp": "家具",
        "reading": "かぐ",
        "vi": "đồ nội thất",
        "ex": "引《ひ》っ越《こ》してから、家具《かぐ》を 買《か》います。",
        "exVi": "Chuyển nhà xong tôi sẽ mua đồ nội thất.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-電気製品",
        "jp": "電気製品",
        "reading": "でんきせいひん",
        "vi": "đồ điện gia dụng",
        "ex": "駅《えき》の 前《まえ》の 店《みせ》で 電気製品《でんきせいひん》を 探《さが》します。",
        "exVi": "Tôi tìm đồ điện tử ở cửa hàng trước ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-携帯電話",
        "jp": "携帯電話",
        "reading": "けいたいでんわ",
        "vi": "Điện thoại di động",
        "ex": "家電量販店《かでんりょうはんてん》で 携帯電話《けいたいでんわ》の 料金《りょうきん》プランを 変《か》えました。",
        "exVi": "Tôi đổi gói cước điện thoại ở siêu thị điện máy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-パソコン",
        "jp": "パソコン",
        "reading": "パソコン",
        "vi": "Máy tính cá nhân (laptop/PC)",
        "ex": "レポートや 就活《しゅうかつ》の ために 軽《かる》い ノートパソコンを 買《か》いたいです。",
        "exVi": "Tôi muốn mua chiếc laptop nhẹ để viết báo cáo và xin việc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-nedan",
        "jp": "値段",
        "reading": "ねだん",
        "vi": "giá tiền",
        "ex": "値段《ねだん》は いくらですか。",
        "exVi": "Giá là bao nhiêu tiền?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-waribiki",
        "jp": "割引",
        "reading": "わりびき",
        "vi": "giảm giá (theo phần)",
        "ex": "二割引《にわりびき》です。",
        "exVi": "Giảm 20%.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-seeru",
        "jp": "セール",
        "reading": "セール",
        "vi": "đợt giảm giá / khuyến mãi",
        "ex": "今日《きょう》は セールです。",
        "exVi": "Hôm nay đang giảm giá.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-saizu",
        "jp": "サイズ",
        "reading": "サイズ",
        "vi": "cỡ / kích cỡ (S, M, L)",
        "ex": "サイズは Mです。",
        "exVi": "Cỡ là M.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-iro",
        "jp": "色",
        "reading": "いろ",
        "vi": "màu sắc",
        "ex": "この 色《いろ》が 好《す》きです。",
        "exVi": "Tôi thích màu này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-形",
        "jp": "形",
        "reading": "かたち",
        "vi": "hình dáng / kiểu dáng",
        "ex": "この 鞄《かばん》は 形《かたち》が きれいですね。",
        "exVi": "Chiếc cặp này kiểu dáng đẹp quá nhỉ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-品質",
        "jp": "品質",
        "reading": "ひんしつ",
        "vi": "chất lượng",
        "ex": "日本製《にほんせい》の 靴《くつ》は 品質《ひんしつ》が いいです。",
        "exVi": "Giày sản xuất tại Nhật chất lượng rất tốt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-保証",
        "jp": "保証",
        "reading": "ほしょう",
        "vi": "bảo hành",
        "ex": "この 時計《とけい》は 一年《いちねん》の 保証《ほしょう》が あります。",
        "exVi": "Chiếc đồng hồ này có bảo hành 1 năm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-henpin",
        "jp": "返品",
        "reading": "へんぴん",
        "vi": "việc trả lại hàng",
        "ex": "返品《へんぴん》は 一週間《いっしゅうかん》です。",
        "exVi": "Thời hạn trả hàng là một tuần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-koukan",
        "jp": "交換",
        "reading": "こうかん",
        "vi": "việc đổi hàng (đổi sang món / cỡ khác)",
        "ex": "サイズの 交換《こうかん》を お願《ねが》いします。",
        "exVi": "Tôi muốn đổi cỡ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-resiito",
        "jp": "レシート",
        "reading": "レシート",
        "vi": "hóa đơn / biên lai mua hàng",
        "ex": "レシートを ください。",
        "exVi": "Cho tôi hóa đơn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-袋",
        "jp": "袋",
        "reading": "ふくろ",
        "vi": "túi đựng đồ",
        "ex": "マイバッグを 持《も》ってきたので レジ袋《ぶくろ》は 要《い》りません。",
        "exVi": "Tôi mang túi cá nhân rồi nên không cần túi ni-lông đâu ạ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-shichakushitsu",
        "jp": "試着室",
        "reading": "しちゃくしつ",
        "vi": "phòng thử đồ",
        "ex": "試着室《しちゃくしつ》は あそこです。",
        "exVi": "Phòng thử đồ ở đằng kia.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-kagami",
        "jp": "鏡",
        "reading": "かがみ",
        "vi": "gương",
        "ex": "鏡《かがみ》を 見《み》てください。",
        "exVi": "Hãy nhìn vào gương.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-売り場",
        "jp": "売り場",
        "reading": "うりば",
        "vi": "quầy bán / khu bán hàng",
        "ex": "飲《の》み物《もの》の 売《う》り場《ば》は 奥《おく》です。",
        "exVi": "Quầy đồ uống ở phía trong.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-店員",
        "jp": "店員",
        "reading": "てんいん",
        "vi": "Nhân viên bán hàng",
        "ex": "サイズがないとき 店員《てんいん》さんに 在庫《ざいこ》を 聞《き》いてみます。",
        "exVi": "Không thấy cỡ vừa thì tôi hỏi thử nhân viên xem còn hàng trong kho không.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-客",
        "jp": "客",
        "reading": "きゃく",
        "vi": "khách hàng",
        "ex": "セール 初日《しょにち》は 朝《あさ》から お客《きゃく》さんが たくさん 並《なら》びます。",
        "exVi": "Ngày đầu đợt giảm giá khách xếp hàng rất đông từ sáng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-現金",
        "jp": "現金",
        "reading": "げんきん",
        "vi": "tiền mặt",
        "ex": "小さな《ちいさな》 古着屋《ふるぎや》さんなので 現金《げんきん》で しか 払《はら》えません。",
        "exVi": "Vì là tiệm đồ cũ nhỏ nên chỉ thanh toán được bằng tiền mặt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-カード",
        "jp": "カード",
        "reading": "カード",
        "vi": "thẻ / thiệp (vd: thẻ tín dụng)",
        "ex": "高額《こうがく》な 買《か》い物《もの》は クレジットカードで 一括《いっかつ》払《ばら》いに します。",
        "exVi": "Mua món đồ đắt tiền tôi trả một lần bằng thẻ tín dụng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-ポイント",
        "jp": "ポイント",
        "reading": "ポイント",
        "vi": "điểm tích lũy (thẻ điểm)",
        "ex": "よく 来《く》る スーパーなので 会計《かいけい》の たびに ポイントが たまります。",
        "exVi": "Vì là siêu thị hay đi nên mỗi lần thanh toán đều tích thêm điểm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-注文",
        "jp": "注文",
        "reading": "ちゅうもん",
        "vi": "việc gọi món / đơn gọi",
        "ex": "店《みせ》に 欲《ほ》しい 色《いろ》が なかったので、お取《と》り寄《よ》せを 注文《ちゅうもん》しました。",
        "exVi": "Cửa hàng hết màu tôi thích nên tôi đặt hàng gửi về.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-配達",
        "jp": "配達",
        "reading": "はいたつ",
        "vi": "giao hàng",
        "ex": "重《おも》い 洗濯機《せんたくき》は 無料《むりょう》で 家《いえ》まで 配達《はいたつ》してもらえます。",
        "exVi": "Máy giặt nặng được giao miễn phí tận nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-在庫",
        "jp": "在庫",
        "reading": "ざいこ",
        "vi": "hàng tồn kho / hàng sẵn",
        "ex": "Lサイズの 在庫《ざいこ》は まだ ありますか。",
        "exVi": "Cỡ L vẫn còn hàng trong kho chứ ạ?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-人気商品",
        "jp": "人気商品",
        "reading": "にんきしょうひん",
        "vi": "sản phẩm bán chạy / được ưa chuộng",
        "ex": "これが 今月《こんげつ》の 人気商品《にんきしょうひん》です。",
        "exVi": "Đây là sản phẩm bán chạy nhất tháng này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6v-新商品",
        "jp": "新商品",
        "reading": "しんしょうひん",
        "vi": "sản phẩm mới",
        "ex": "秋《あき》の 新商品《しんしょうひん》が 出《で》ました。",
        "exVi": "Sản phẩm mới mùa thu đã ra mắt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l6-exp-zeikomi",
        "jp": "税込",
        "reading": "ぜいこみ",
        "vi": "đã bao gồm thuế",
        "ex": "この 値段《ねだん》は 税込《ぜいこみ》 三千円《さんぜんえん》です。",
        "exVi": "Giá này đã bao gồm thuế là 3.000 yên.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l6-exp-menzei",
        "jp": "免税",
        "reading": "めんぜい",
        "vi": "miễn thuế (tax-free)",
        "ex": "パスポートを 見《み》せると 免税《めんぜい》に なります。",
        "exVi": "Xuất trình hộ chiếu sẽ được miễn thuế.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l6-exp-hoshousho",
        "jp": "保証書",
        "reading": "ほしょうしょ",
        "vi": "phiếu bảo hành",
        "ex": "故障《こしょう》に 備《そな》えて 保証書《ほしょうしょ》を 残《のこ》しておきます。",
        "exVi": "Tôi giữ lại phiếu bảo hành phòng khi hỏng.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l6-exp-chuuou",
        "jp": "生地",
        "reading": "きじ",
        "vi": "chất liệu vải",
        "ex": "この シャツは 綿《めん》の 生地《きじ》なので 涼《すず》しいです。",
        "exVi": "Chiếc áo này vải cotton nên mặc mát.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l6v-exp-1",
        "isExpanded": true,
        "jp": "試着",
        "reading": "しちゃく",
        "vi": "việc mặc thử quần áo",
        "ex": "サイズを 確《たし》かめたいので 購入《こうにゅう》の 前《まえ》に 試着《しちゃく》してみます。",
        "exVi": "Để xem vừa cỡ không tôi mặc thử trước khi mua.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l6v-exp-2",
        "isExpanded": true,
        "jp": "領収書",
        "reading": "りょうしゅうしょ",
        "vi": "hóa đơn đỏ / biên nhận công ty",
        "ex": "会社《かいしゃ》の 経費《けいひ》で 買《か》ったので レジで 領収書《りょうしゅうしょ》を もらいます。",
        "exVi": "Mua bằng chi phí công ty nên tôi xin hóa đơn đỏ ở quầy.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l6v-exp-3",
        "isExpanded": true,
        "jp": "包装",
        "reading": "ほうそう",
        "vi": "việc gói quà / đóng gói",
        "ex": "誕生日《たんじょうび》の プレゼントなので きれいめに 包装《ほうそう》してもらいました。",
        "exVi": "Vì là quà sinh nhật nên tôi nhờ nhân viên gói quà thật đẹp.",
        "category": "Danh từ",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l6-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l6v-安い",
        "jp": "安い",
        "reading": "やすい",
        "vi": "Rẻ",
        "ex": "週末《しゅうまつ》 セールでは 冬物《ふゆもの》の セーターが 半額《はんがく》で 安《やす》いです。",
        "exVi": "Đợt giảm giá cuối tuần áo len mùa đông giảm một nửa rất rẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-高い",
        "jp": "高い",
        "reading": "たかい",
        "vi": "đắt / cao",
        "ex": "革《かわ》の ブーツは 質《しつ》が いいですが、値段《ねだん》は 少《すこ》し 高《たか》いです。",
        "exVi": "Giày bốt da chất tốt nhưng giá hơi cao một chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-atarashii",
        "jp": "新しい",
        "reading": "あたらしい",
        "vi": "mới",
        "ex": "新《あたら》しい 靴《くつ》です。",
        "exVi": "Là đôi giày mới.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-古い",
        "jp": "古い",
        "reading": "ふるい",
        "vi": "Cũ, cổ kính",
        "ex": "下北沢《しもきたざわ》の 古着屋《ふるぎや》で 味《あじ》の ある 古《ふる》い ジャケットを 見《み》つけました。",
        "exVi": "Ở tiệm đồ cũ Shimokitazawa tôi tìm được chiếc áo khoác cũ rất chất.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-大きい",
        "jp": "大きい",
        "reading": "おおきい",
        "vi": "To, lớn",
        "ex": "旅行用《りょこうよう》に 荷物《にもつ》が たくさん 入《はい》る 大《おお》きい カバンを 選《えら》びました。",
        "exVi": "Tôi chọn chiếc túi lớn đựng được nhiều đồ để đi du lịch.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-小さい",
        "jp": "小さい",
        "reading": "ちいさい",
        "vi": "Nhỏ, bé",
        "ex": "小銭入《こぜにい》れにも なる 小《ちい》さい 財布《さいふ》が 欲《ほ》しいです。",
        "exVi": "Tôi muốn một chiếc ví nhỏ kiêm đựng tiền xu.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-nagai",
        "jp": "長い",
        "reading": "ながい",
        "vi": "dài",
        "ex": "スカートは 長《なが》いです。",
        "exVi": "Váy thì dài.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-mijikai",
        "jp": "短い",
        "reading": "みじかい",
        "vi": "ngắn",
        "ex": "この スカートは 短《みじか》いです。",
        "exVi": "Váy này ngắn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-omoi",
        "jp": "重い",
        "reading": "おもい",
        "vi": "nặng",
        "ex": "コートは 重《おも》いです。",
        "exVi": "Áo măng tô thì nặng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-karui",
        "jp": "軽い",
        "reading": "かるい",
        "vi": "nhẹ",
        "ex": "この 鞄《かばん》は 軽《かる》いです。",
        "exVi": "Cái túi này nhẹ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-丈夫な",
        "jp": "丈夫な",
        "reading": "じょうぶな",
        "vi": "bền / chắc chắn",
        "ex": "この 鞄《かばん》は 軽《かる》くて 丈夫《じょうぶ》です。",
        "exVi": "Chiếc cặp này nhẹ và bền.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l6v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "駅《えき》の 中《なか》に ショッピングモールが あると 買《か》い物《もの》に 便利《べんり》です。",
        "exVi": "Có khu mua sắm ngay trong ga thì đi mua đồ tiện lắm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l6v-有名な",
        "jp": "有名な",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "ex": "渋谷《しぶや》には 若者《わかもの》に 有名《ゆうめい》な セレクトショップが 集《あつ》まっています。",
        "exVi": "Ở Shibuya tập trung nhiều cửa hàng thời trang nổi tiếng với giới trẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l6v-人気な",
        "jp": "人気な",
        "reading": "にんき",
        "vi": "sự được yêu thích / nổi tiếng trong nhóm",
        "ex": "SNSで 人気《にんき》な スニーカーは 発売《はつばい》と 同時《どうじ》に 売《う》り切《き》れます。",
        "exVi": "Mẫu giày sneaker hot trên mạng xã hội vừa mở bán là hết ngay.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l6v-きれいな",
        "jp": "きれいな",
        "reading": "きれい",
        "vi": "Đẹp, sạch",
        "ex": "春らしい《はるらしい》 きれいな ピンク色《いろ》の ブラウスを 試着《しちゃく》しました。",
        "exVi": "Tôi mặc thử chiếc áo sơ mi màu hồng tươi xinh đúng chất mùa xuân.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l6v-派手な",
        "jp": "派手な",
        "reading": "はでな",
        "vi": "sặc sỡ / nổi bật",
        "ex": "赤《あか》い ジャケットは 少《すこ》し 派手《はで》です。",
        "exVi": "Áo khoác đỏ hơi sặc sỡ một chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l6v-地味な",
        "jp": "地味な",
        "reading": "じみな",
        "vi": "giản dị / trầm",
        "ex": "仕事《しごと》用《よう》に 地味《じみ》な 色《いろ》の シャツを 選《えら》びます。",
        "exVi": "Tôi chọn áo sơ mi màu trầm để đi làm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l6v-明るい",
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "tươi sáng",
        "ex": "春《はる》は 白《しろ》や 黄緑《きみどり》など 明《あか》るい 色《いろ》の 服《ふく》が 着《き》たくなります。",
        "exVi": "Mùa xuân người ta hay thích mặc quần áo màu sáng như trắng hay xanh cốm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l6v-暗い",
        "jp": "暗い",
        "reading": "くらい",
        "vi": "Tối",
        "ex": "試着室《しちゃくしつ》は 少《すこ》し 暗《くら》かったので、鏡《かがみ》の 前《まえ》で 色《いろ》を 確《たし》かめました。",
        "exVi": "Phòng thử đồ hơi tối nên tôi ra trước gương ngoài xem lại màu.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      }
    ]
  },
  {
    "id": "l6-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l6v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / kỹ",
        "ex": "値札《ねふだ》と 素材《そざい》の タグを よく 見《み》てから 買《か》います。",
        "exVi": "Tôi xem kỹ tem giá và nhãn chất liệu rồi mới mua.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "時々《ときどき》、百貨店《ひゃっかてん》の 地下《ちか》で おいしそうな お土産《みやげ》を 買《か》います。",
        "exVi": "Thỉnh thoảng tôi mua quà bánh ngon ở tầng hầm trung tâm bách hóa.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "限定品《げんていひん》は すぐ 売《う》り切《き》れるので 午前中《ごぜんちゅう》に 買《か》いに 行《い》きました。",
        "exVi": "Hàng giới hạn hết rất nhanh nên tôi đi mua ngay trong buổi sáng.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "冬《ふゆ》の バーゲンは 昨日《きのう》で もう 終《お》わってしまいました。",
        "exVi": "Đợt giảm giá mùa đông hôm qua là đã kết thúc rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "Sサイズは まだ 棚《たな》に 二枚《にまい》 残《のこ》っています。",
        "exVi": "Cỡ S vẫn còn hai chiếc trên kệ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-全部",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "Toàn bộ, tất cả",
        "ex": "レジで クーポンと ポイントを 全部《ぜんぶ》 使《つか》って 支払《しはら》いました。",
        "exVi": "Ở quầy thu ngân tôi dùng hết cả phiếu giảm giá lẫn điểm tích lũy để thanh toán.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "この スカートは 丈《たけ》が 少《すこ》し 長《なが》いので お直《なお》しを 頼《たの》みます。",
        "exVi": "Chân váy này hơi dài một chút nên tôi nhờ tiệm lên gấu.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "引《ひ》っ越《こ》し祝《いわ》いに 家具《かぐ》屋《や》で 可愛い《かわいい》 食器《しょっき》を たくさん 買《か》いました。",
        "exVi": "Mừng chuyển nhà tôi mua rất nhiều bát đĩa xinh ở cửa hàng nội thất.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-別々に",
        "jp": "別々に",
        "reading": "べつべつに",
        "vi": "riêng rẽ / tách riêng",
        "ex": "袋《ふくろ》は 別々《べつべつ》に 入《い》れてください。",
        "exVi": "Xin hãy bỏ vào túi riêng.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l6v-一緒に",
        "jp": "一緒に",
        "reading": "いっしょに",
        "vi": "Cùng nhau, cùng",
        "ex": "友達《ともだち》と 一緒《いっしょ》に ショッピングしながら 互《たが》いの 服《ふく》を 選《えら》びます。",
        "exVi": "Tôi đi mua sắm cùng bạn rồi chọn giúp nhau trang phục.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l6-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l6v-試着できますか",
        "jp": "試着できますか",
        "reading": "しちゃくできますか",
        "vi": "tôi có thể mặc thử không",
        "ex": "すみません、この コートを 試着《しちゃく》できますか。",
        "exVi": "Xin lỗi, tôi mặc thử chiếc áo khoác này được không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-他のサイズはありますか",
        "jp": "他のサイズはありますか",
        "reading": "ほかのサイズはありますか",
        "vi": "có cỡ khác không ạ",
        "ex": "これの 他《ほか》の サイズは ありますか。",
        "exVi": "Cái này có cỡ khác không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-他の色はありますか",
        "jp": "他の色はありますか",
        "reading": "ほかのいろはありますか",
        "vi": "có màu khác không ạ",
        "ex": "白《しろ》の 他《ほか》の 色《いろ》は ありますか。",
        "exVi": "Ngoài màu trắng ra có màu khác không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-返品できますか",
        "jp": "返品できますか",
        "reading": "へんぴんできますか",
        "vi": "có trả hàng được không ạ",
        "ex": "サイズが 合《あ》わない ときは 返品《へんぴん》できますか。",
        "exVi": "Nếu không vừa cỡ thì có trả lại được không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-交換できますか",
        "jp": "交換できますか",
        "reading": "こうかんできますか",
        "vi": "có đổi hàng được không ạ",
        "ex": "Mサイズに 交換《こうかん》できますか。",
        "exVi": "Tôi có thể đổi sang cỡ M được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-在庫はありますか",
        "jp": "在庫はありますか",
        "reading": "ざいこはありますか",
        "vi": "còn hàng không ạ",
        "ex": "黒《くろ》い 靴《くつ》の 在庫《ざいこ》は ありますか。",
        "exVi": "Giày màu đen còn hàng không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-安くなりますか",
        "jp": "安くなりますか",
        "reading": "やすくなりますか",
        "vi": "có giảm giá không ạ",
        "ex": "二枚《にまい》 買《か》うと 安《やす》くなりますか。",
        "exVi": "Mua 2 cái có được giảm giá không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-保証はありますか",
        "jp": "保証はありますか",
        "reading": "ほしょうはありますか",
        "vi": "có bảo hành không ạ",
        "ex": "この パソコンに 保証《ほしょう》は ありますか。",
        "exVi": "Máy tính này có bảo hành không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-袋をください",
        "jp": "袋をください",
        "reading": "ふくろをください",
        "vi": "cho tôi xin túi",
        "ex": "すみません、大《おお》きい 袋《ふくろ》を ください。",
        "exVi": "Xin lỗi, cho tôi xin một chiếc túi lớn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l6v-いらっしゃいませ",
        "jp": "いらっしゃいませ",
        "reading": "いらっしゃいませ",
        "vi": "Xin kính chào quý khách!",
        "ex": "店《みせ》に 入《はい》ると 店員《てんいん》さんが「いらっしゃいませ」と 声《こえ》を かけてくれます。",
        "exVi": "Vừa bước vào tiệm nhân viên niềm nở chào ‘Xin kính chào quý khách’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l6v-何かお探しですか",
        "jp": "何かお探しですか",
        "reading": "なにかおさがしですか",
        "vi": "quý khách đang tìm gì ạ",
        "ex": "「いらっしゃいませ。何《なに》か お探《さが》しですか。」",
        "exVi": "Xin chào, quý khách đang tìm đồ gì ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l6v-試着室はこちらです",
        "jp": "試着室はこちらです",
        "reading": "しちゃくしつはこちらです",
        "vi": "phòng thử đồ ở lối này ạ",
        "ex": "「試着室《しちゃくしつ》は こちらです。どうぞ。」",
        "exVi": "Phòng thử đồ ở bên này, xin mời quý khách.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l6v-セール中です",
        "jp": "セール中です",
        "reading": "セールちゅうです",
        "vi": "đang trong đợt giảm giá",
        "ex": "「ただいま 冬物《ふゆもの》 セール中《ちゅう》です。」",
        "exVi": "Hiện tại đang giảm giá đồ mùa đông ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l6v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "包《つつ》み終《お》わった 袋《ふくろ》を 両手《りょうて》で 渡《わた》しながら「ありがとうございました」と 言《い》いました。",
        "exVi": "Nhân viên đưa túi đồ đã gói bằng hai tay và nói ‘Xin cảm ơn quý khách’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l6-exp-phr-1",
        "jp": "試着してもいいですか",
        "reading": "しちゃくしてもいいですか",
        "vi": "Tôi mặc thử cái này được không ạ?",
        "ex": "すみません、この コートを 試着《しちゃく》してもいいですか。",
        "exVi": "Xin lỗi, tôi mặc thử chiếc áo khoác này được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l6-exp-phr-2",
        "jp": "もう少し大きいサイズはありますか",
        "reading": "もうすこしおおきいサイズはありますか",
        "vi": "Có cỡ lớn hơn một chút không ạ?",
        "ex": "きついので、もう少《すこ》し 大《おお》きい サイズは ありますか。",
        "exVi": "Hơi chật nên có cỡ lớn hơn chút nữa không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l6-exp-phr-3",
        "jp": "プレゼント用に包んでください",
        "reading": "プレゼントようにつつんでください",
        "vi": "Gói giúp tôi làm quà tặng nhé.",
        "ex": "友達《ともだち》への 誕生日《たんじょうび》なので プレゼント用《よう》に 包《つつ》んでください。",
        "exVi": "Vì là quà sinh nhật cho bạn nên gói quà giúp tôi nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l6v-exp-4",
        "isExpanded": true,
        "jp": "別の色はありますか",
        "reading": "べつのいろはありますか",
        "vi": "Có màu khác không ạ?",
        "ex": "白《しろ》は ちょっと 汚れ《よご》れやすそうなので「別《べつ》の 色《いろ》は ありますか」と 聞《き》きます。",
        "exVi": "Màu trắng trông dễ bẩn nên tôi hỏi ‘Mẫu này có màu khác không ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l6-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l6v-youfuku",
        "jp": "洋服",
        "reading": "ようふく",
        "vi": "quần áo kiểu Tây",
        "ex": "洋服《ようふく》の 店《みせ》は 駅《えき》の 近《ちか》くです。",
        "exVi": "Cửa hàng quần áo ở gần ga.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-tshatsu",
        "jp": "Tシャツ",
        "reading": "ティーシャツ",
        "vi": "áo phông",
        "ex": "赤《あか》い Tシャツは 千五百円《せんごひゃくえん》です。",
        "exVi": "Áo phông đỏ là 1.500 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-jaketto",
        "jp": "ジャケット",
        "reading": "ジャケット",
        "vi": "áo khoác (vest khoác)",
        "ex": "ジャケットは 六千円《ろくせんえん》です。",
        "exVi": "Áo khoác là 6.000 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-wanpiisu",
        "jp": "ワンピース",
        "reading": "ワンピース",
        "vi": "váy liền thân",
        "ex": "ワンピースは ピンクです。",
        "exVi": "Váy liền thân màu hồng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-kooto",
        "jp": "コート",
        "reading": "コート",
        "vi": "áo măng tô / áo khoác dài",
        "ex": "コートは 重《おも》いです。",
        "exVi": "Áo măng tô thì nặng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-seetaa",
        "jp": "セーター",
        "reading": "セーター",
        "vi": "áo len",
        "ex": "セーターは 新《あたら》しいです。",
        "exVi": "Áo len thì mới.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-kutsushita",
        "jp": "靴下",
        "reading": "くつした",
        "vi": "tất / vớ",
        "ex": "靴下《くつした》を はきます。",
        "exVi": "Tôi đi tất.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-udedokei",
        "jp": "腕時計",
        "reading": "うでどけい",
        "vi": "đồng hồ đeo tay",
        "ex": "腕時計《うでどけい》は 高《たか》いです。",
        "exVi": "Đồng hồ đeo tay thì đắt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-saifu",
        "jp": "財布",
        "reading": "さいふ",
        "vi": "ví tiền",
        "ex": "財布《さいふ》は 鞄《かばん》の 中《なか》です。",
        "exVi": "Ví ở trong túi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-nekutai",
        "jp": "ネクタイ",
        "reading": "ネクタイ",
        "vi": "cà vạt",
        "ex": "ネクタイは 青《あお》いです。",
        "exVi": "Cà vạt màu xanh dương.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-sukaafu",
        "jp": "スカーフ",
        "reading": "スカーフ",
        "vi": "khăn quàng cổ",
        "ex": "スカーフは 軽《かる》いです。",
        "exVi": "Khăn quàng thì nhẹ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-beruto",
        "jp": "ベルト",
        "reading": "ベルト",
        "vi": "thắt lưng",
        "ex": "ベルトは 茶色《ちゃいろ》です。",
        "exVi": "Thắt lưng màu nâu.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-akai",
        "jp": "赤い",
        "reading": "あかい",
        "vi": "màu đỏ",
        "ex": "赤《あか》い Tシャツを ください。",
        "exVi": "Cho tôi áo phông đỏ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-aoi",
        "jp": "青い",
        "reading": "あおい",
        "vi": "màu xanh dương",
        "ex": "青《あお》い Tシャツは 二千円《にせんえん》です。",
        "exVi": "Áo phông xanh là 2.000 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-shiroi",
        "jp": "白い",
        "reading": "しろい",
        "vi": "màu trắng",
        "ex": "白《しろ》い シャツが 欲《ほ》しいです。",
        "exVi": "Tôi muốn áo sơ mi trắng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-kuroi",
        "jp": "黒い",
        "reading": "くろい",
        "vi": "màu đen",
        "ex": "黒《くろ》い 靴《くつ》が 欲《ほ》しいです。",
        "exVi": "Tôi muốn đôi giày đen.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-midori",
        "jp": "緑",
        "reading": "みどり",
        "vi": "màu xanh lá",
        "ex": "緑《みどり》の セーターも あります。",
        "exVi": "Cũng có áo len xanh lá.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-kiiroi",
        "jp": "黄色い",
        "reading": "きいろい",
        "vi": "màu vàng",
        "ex": "黄色《きいろ》い 帽子《ぼうし》です。",
        "exVi": "Là cái mũ vàng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-chairo",
        "jp": "茶色",
        "reading": "ちゃいろ",
        "vi": "màu nâu",
        "ex": "茶色《ちゃいろ》の 鞄《かばん》です。",
        "exVi": "Là cái túi nâu.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-pinku",
        "jp": "ピンク",
        "reading": "ピンク",
        "vi": "màu hồng",
        "ex": "ピンクの ワンピースです。",
        "exVi": "Là váy liền màu hồng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-pittari",
        "jp": "ぴったり",
        "reading": "ぴったり",
        "vi": "vừa vặn / vừa khít",
        "ex": "この 靴《くつ》は ぴったりです。",
        "exVi": "Đôi giày này vừa vặn.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l6v-kitsui",
        "jp": "きつい",
        "reading": "きつい",
        "vi": "chật / bó",
        "ex": "この 靴《くつ》は きついです。",
        "exVi": "Đôi giày này chật.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l6v-yurui",
        "jp": "ゆるい",
        "reading": "ゆるい",
        "vi": "rộng / lỏng",
        "ex": "この ズボンは ゆるいです。",
        "exVi": "Cái quần này rộng.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l6v-hangaku",
        "jp": "半額",
        "reading": "はんがく",
        "vi": "nửa giá / giảm một nửa",
        "ex": "ジャケットは 半額《はんがく》です。",
        "exVi": "Áo khoác đang nửa giá.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-zeikomi",
        "jp": "税込み",
        "reading": "ぜいこみ",
        "vi": "đã bao gồm thuế",
        "ex": "値段《ねだん》は 税込《ぜいこ》みです。",
        "exVi": "Giá đã gồm thuế.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-goukei",
        "jp": "合計",
        "reading": "ごうけい",
        "vi": "tổng cộng (tiền)",
        "ex": "合計《ごうけい》は 三千五百円《さんぜんごひゃくえん》です。",
        "exVi": "Tổng cộng là 3.500 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l6v-purezento",
        "jp": "プレゼント",
        "reading": "プレゼント",
        "vi": "quà tặng",
        "ex": "友達《ともだち》の プレゼントです。",
        "exVi": "Là quà cho bạn.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l6vb-買う",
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
    "id": "l6vb-売る",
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
    "id": "l6vb-erabu",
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
    "id": "l6vb-sagasu",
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
    "id": "l6vb-見つける",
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
    "id": "l6vb-試す",
    "jp": "試す",
    "reading": "ためす",
    "group": "I",
    "vi": "thử / thử nghiệm",
    "masu": "試します",
    "te": "試して",
    "particle": "[Quần áo / món / cách] を 試す",
    "structure": "[Cái gì] を 試します",
    "usage": "Mặc thử, nếm thử hoặc thử áp dụng một phương pháp mới.",
    "ex": "鏡《かがみ》の 前《まえ》で 新《あたら》しい ジャケットを 試《ため》します。",
    "exVi": "Tôi thử chiếc áo khoác mới trước gương.",
    "useCases": [
      {
        "label": "Thử đồ trước khi mua",
        "phrase": "サイズを試す",
        "meaning": "Thử kích cỡ giày, mũ hay áo quần.",
        "ex": "Lサイズと Mサイズを 両方《りょうほう》 試《ため》してもいいですか。",
        "exVi": "Tôi thử cả cỡ L và cỡ M được không ạ?"
      },
      {
        "label": "Thử món mới / cách mới",
        "phrase": "新しい方法を試す",
        "meaning": "Thử áp dụng cách học hay nấu món mới.",
        "ex": "友達《ともだち》に 教《おし》えてもらった 勉強法《べんきょうほう》を 試《ため》してみます。",
        "exVi": "Tôi thử áp dụng cách học được bạn chỉ cho."
      },
      {
        "label": "Kiểm tra khả năng bản thân",
        "phrase": "実力を試す",
        "meaning": "Làm bài thi thử đánh giá năng lực.",
        "ex": "N4の 模試《もし》を 受《う》けて 自分《じぶん》の 力《ちから》を 試《ため》します。",
        "exVi": "Tôi làm đề thi thử N4 để kiểm tra trình độ bản thân."
      }
    ]
  },
  {
    "id": "l6vb-kiru",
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
    "id": "l6vb-履く",
    "jp": "履く",
    "reading": "はく",
    "group": "I",
    "vi": "mặc (quần, váy) / đi (giày, tất)",
    "masu": "履きます",
    "te": "履いて",
    "particle": "[Quần / giày / tất] を 履く",
    "structure": "[Đồ dưới thắt lưng] を 履きます",
    "usage": "Dùng riêng cho đồ từ thắt lưng trở xuống (quần, chân váy, tất, giày).",
    "ex": "玄関《げんかん》で 新《あたら》しい 靴《くつ》を 履《は》きます。",
    "exVi": "Tôi đi đôi giày mới ở tiền sảnh.",
    "useCases": [
      {
        "label": "Đi giày / dép / tất",
        "phrase": "靴下を履く",
        "meaning": "Mang giày dép phù hợp khi ra ngoài hoặc vào nhà.",
        "ex": "体育館《たいいくかん》では 運動靴《うんどうぐつ》に 履《は》き替《か》えます。",
        "exVi": "Trong nhà thi đấu thì thay sang giày thể thao."
      },
      {
        "label": "Mặc quần / chân váy",
        "phrase": "ズボンを履く",
        "meaning": "Phân biệt với 着る (áo).",
        "ex": "動き《うご》きやすい 黒《くろ》い ズボンを 履《は》いて 働《はたら》きます。",
        "exVi": "Tôi mặc quần dài màu đen dễ vận động khi đi làm."
      },
      {
        "label": "Thử cỡ giày ở cửa hàng",
        "phrase": "靴を履いてみる",
        "meaning": "Xỏ thử giày xem có chật hay rộng không.",
        "ex": "二十六《にじゅうろく》センチの 靴《くつ》を 履《は》いてみてもいいですか。",
        "exVi": "Tôi đi thử đôi giày cỡ 26 cm được không ạ?"
      }
    ]
  },
  {
    "id": "l6vb-kaburu",
    "jp": "かぶる",
    "reading": "かぶる",
    "group": "I",
    "vi": "đội (mũ, nón)",
    "masu": "かぶります",
    "te": "かぶって",
    "particle": "[Mũ] を かぶる",
    "structure": "[Mũ] を かぶります",
    "usage": "Dùng cho các vật đội lên đầu (mũ, mũ bảo hiểm). Nhóm I: かぶって.",
    "ex": "夏《なつ》は 熱中症《ねっちゅうしょう》 予防《よぼう》の ために 帽子《ぼうし》を かぶります。",
    "exVi": "Mùa hè tôi đội mũ để phòng chống say nắng.",
    "useCases": [
      {
        "label": "Đội mũ khi đi nắng",
        "phrase": "帽子をかぶる",
        "meaning": "Đội mũ lưỡi trai hoặc mũ len theo mùa.",
        "ex": "日差《ひざ》しが 強《つよ》いので 白《しろ》い 帽子《ぼうし》を かぶりました。",
        "exVi": "Nắng gắt nên tôi đã đội mũ trắng."
      },
      {
        "label": "Đội thử mũ ở cửa hàng",
        "phrase": "鏡の前でかぶってみる",
        "meaning": "Đội thử xem có hợp khuôn mặt không.",
        "ex": "この 帽子《ぼうし》を かぶってみてもいいですか。",
        "exVi": "Tôi đội thử chiếc mũ này được không ạ?"
      },
      {
        "label": "Tránh nhầm với 着る/履く",
        "phrase": "頭にかぶる",
        "meaning": "Nhắc quy tắc phân biệt động từ trang phục.",
        "ex": "コートは 着《き》て、靴《くつ》は 履《は》いて、帽子《ぼうし》は かぶります。",
        "exVi": "Áo khoác thì mặc, giày thì đi, còn mũ thì đội."
      }
    ]
  },
  {
    "id": "l6vb-持つ",
    "jp": "持つ",
    "reading": "もつ",
    "group": "I",
    "vi": "cầm / mang / sở hữu",
    "masu": "持ちます",
    "te": "持って",
    "particle": "[Vật] を 持つ",
    "structure": "[Cái gì] を 持っています",
    "usage": "Cầm trên tay hoặc chia 持っています mang nghĩa 'đang có'.",
    "ex": "ポイントカードを 持《も》っていますか。",
    "exVi": "Bạn có thẻ tích điểm không?",
    "useCases": [
      {
        "label": "Mang theo đồ khi ra ngoài",
        "phrase": "傘を持って行く",
        "meaning": "Ghép 持って行く (mang đi) hoặc 持って来る (mang đến).",
        "ex": "雨《あめ》が 降《ふ》りそうだから 傘《かさ》を 持《も》って 行《い》きます。",
        "exVi": "Trời sắp mưa nên tôi mang theo ô."
      },
      {
        "label": "Cầm hộ đồ nặng",
        "phrase": "荷物を持つ",
        "meaning": "Giúp ai đó mang vác đồ.",
        "ex": "重《おも》そうですね。半分《はんぶん》 持《も》ちましょうか。",
        "exVi": "Trông nặng nhỉ, để tôi xách đỡ một nửa nhé?"
      },
      {
        "label": "Có thẻ / tiền mặt",
        "phrase": "現金を持っている",
        "meaning": "Dùng 〜ている chỉ trạng thái đang sở hữu.",
        "ex": "すみません、今《いま》 現金《げんきん》を 持《も》っていません。",
        "exVi": "Xin lỗi, hiện tại tôi không mang theo tiền mặt."
      }
    ]
  },
  {
    "id": "l6vb-払う",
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
    "id": "l6vb-返す",
    "jp": "返す",
    "reading": "かえす",
    "group": "I",
    "vi": "trả lại",
    "masu": "返します",
    "te": "返して",
    "particle": "[Ai] に [Vật] を 返す",
    "structure": "[Ai] に [Cái gì] を 返します",
    "usage": "Trả đồ đã mượn hoặc trả hàng hoàn tiền. Khác 帰る (về).",
    "ex": "昨日《きのう》 買《か》った 服《ふく》を 店《みせ》に 返《かえ》しました。",
    "exVi": "Tôi đã trả lại bộ đồ mua hôm qua cho cửa hàng.",
    "useCases": [
      {
        "label": "Trả hàng / đổi trả",
        "phrase": "商品を返す",
        "meaning": "Mang hàng lỗi hoặc nhầm cỡ tới trả.",
        "ex": "サイズを 間違《まちが》えたので レシートと 一緒《いっしょ》に 返《かえ》したいです。",
        "exVi": "Vì nhầm cỡ nên tôi muốn mang hóa đơn ra trả lại."
      },
      {
        "label": "Trả sách đúng hạn",
        "phrase": "図書室に本を返す",
        "meaning": "Trả tài liệu cho thư viện trường.",
        "ex": "返却《へんきゃく》 期限《きげん》までに 本《ほん》を 返《かえ》さなければなりません。",
        "exVi": "Phải trả sách cho thư viện trước hạn trả."
      },
      {
        "label": "Trả lại tiền thừa",
        "phrase": "お釣りを返す",
        "meaning": "Nhân viên kiểm tra và trả đúng tiền thừa.",
        "ex": "お預《あず》かりした 千円《せんえん》の お釣《つ》りを お返《かえ》しします。",
        "exVi": "Xin gửi lại quý khách tiền thừa của tờ 1000 yên."
      }
    ]
  },
  {
    "id": "l6vb-koukansuru",
    "jp": "交換する",
    "reading": "こうかんする",
    "group": "III",
    "vi": "đổi / trao đổi",
    "masu": "交換します",
    "te": "交換して",
    "particle": "[Cái cũ] を [Cái mới] と 交換する",
    "structure": "[Cái gì] を 交換します",
    "usage": "Đổi sang màu khác, cỡ khác hoặc đổi lấy món mới không bị lỗi.",
    "ex": "Mサイズを Lサイズに 交換《こうかん》してもいいですか。",
    "exVi": "Tôi đổi cỡ M sang cỡ L được không ạ?",
    "useCases": [
      {
        "label": "Đổi cỡ / màu tại quầy",
        "phrase": "サイズを交換する",
        "meaning": "Mang kèm hóa đơn ra cửa hàng xin đổi.",
        "ex": "きつかったので、もう一《ひと》つ 大《おお》きい サイズと 交換《こうかん》しました。",
        "exVi": "Vì bị chật nên tôi đã đổi sang cỡ lớn hơn một số."
      },
      {
        "label": "Đổi hàng bị hỏng/lỗi",
        "phrase": "新しい物と交換する",
        "meaning": "Đổi sản phẩm mới khi sản phẩm có vết xước.",
        "ex": "ボタンが 取《と》れていたので 新《あたら》しい 商品《しょうひん》と 交換《こうかん》してもらいました。",
        "exVi": "Vì bị rụng cúc nên tôi được đổi sang cái mới."
      },
      {
        "label": "Đổi ca làm với đồng nghiệp",
        "phrase": "シフトを交換する",
        "meaning": "Thỏa thuận đổi buổi làm thêm.",
        "ex": "急《きゅう》な 用事《ようじ》が できて 友達《ともだち》と シフトを 交換《こうかん》しました。",
        "exVi": "Có việc đột xuất nên tôi đã đổi ca làm với bạn."
      }
    ]
  },
  {
    "id": "l6vb-注文する",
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
    "id": "l6vb-配達する",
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
    "id": "l6vb-比べる",
    "jp": "比べる",
    "reading": "くらべる",
    "group": "II",
    "vi": "so sánh",
    "masu": "比べます",
    "te": "比べて",
    "particle": "[A] と [B] を 比べる",
    "structure": "[A] と [B] を 比べます",
    "usage": "Đặt hai hoặc nhiều thứ cạnh nhau để xem điểm hơn kém, khác biệt.",
    "ex": "二つの 店《みせ》の 値段《ねだん》を 比《くら》べてから 買《か》います。",
    "exVi": "Tôi so sánh giá ở hai cửa hàng rồi mới mua.",
    "useCases": [
      {
        "label": "So sánh giá và chất lượng",
        "phrase": "品質を比べる",
        "meaning": "Cân nhắc lựa chọn trước khi mua hàng.",
        "ex": "ネットの 値段《ねだん》と デパートの 値段《ねだん》を 比《くら》べました。",
        "exVi": "Tôi đã so sánh giá trên mạng với giá ở trung tâm thương mại."
      },
      {
        "label": "So sánh hai đối tượng (〜に比べて)",
        "phrase": "去年と比べる",
        "meaning": "Đối chiếu sự thay đổi theo thời gian.",
        "ex": "去年《きょねん》に 比《くら》べて、日本語《にほんご》が 上手《じょうず》に なりましたね。",
        "exVi": "So với năm ngoái tiếng Nhật của bạn giỏi lên nhiều rồi nhỉ."
      },
      {
        "label": "So sánh điểm giống và khác",
        "phrase": "違いを比べる",
        "meaning": "Tìm đặc trưng riêng của từng phương án.",
        "ex": "Aと Bの 便利《べんり》な ところを 比《くら》べてみましょう。",
        "exVi": "Chúng ta thử so sánh điểm tiện lợi của A và B nhé."
      }
    ]
  },
  {
    "id": "l6vb-決める",
    "jp": "決める",
    "reading": "きめる",
    "group": "II",
    "vi": "quyết định",
    "masu": "決めます",
    "te": "決めて",
    "particle": "[Việc gì] を 決める",
    "structure": "[Cái gì] を 決めます",
    "usage": "Tha động từ nhóm II: chủ động chọn lựa và chốt phương án (khác 決まる).",
    "ex": "相談《そうだん》してから 旅行《りょこう》の 日程《にってい》を 決《き》めます。",
    "exVi": "Trao đổi xong rồi tôi mới quyết định lịch trình du lịch.",
    "useCases": [
      {
        "label": "Chọn món / chọn đồ mua",
        "phrase": "どれにするか決める",
        "meaning": "Chốt món muốn mua sau khi xem xét.",
        "ex": "「ご注文《ちゅうもん》は お決《き》まりですか。」—「はい、これに 決《き》めました。」",
        "exVi": "Quý khách chọn món chưa? — Rồi, tôi chọn món này."
      },
      {
        "label": "Chốt kế hoạch tương lai",
        "phrase": "目標を決める",
        "meaning": "Đặt ra mục tiêu học tập hoặc nghề nghiệp.",
        "ex": "今年《ことし》中《じゅう》に N4に 合格《ごうかく》すると 決《き》めました。",
        "exVi": "Tôi quyết tâm sẽ thi đỗ N4 trong năm nay."
      },
      {
        "label": "Thống nhất nội quy / lịch",
        "phrase": "ルールを決める",
        "meaning": "Đặt ra quy tắc chung của lớp hay ký túc.",
        "ex": "みんなと 掃除《そうじ》の 当番《とうばん》を 決《き》めました。",
        "exVi": "Tôi đã cùng mọi người phân công lịch trực nhật dọn dẹp."
      }
    ]
  },
  {
    "id": "l6vb-勧める",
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
    "id": "l6vb-tsutsumu",
    "jp": "包む",
    "reading": "つつむ",
    "group": "I",
    "vi": "gói / bọc lại",
    "masu": "包みます",
    "te": "包んで",
    "particle": "[Món quà] を [Giấy] で 包む",
    "structure": "[Cái gì] を 包みます",
    "usage": "Gói quà tặng hoặc bọc đồ dễ vỡ bằng giấy. Nhóm I: つつんで.",
    "ex": "プレゼント用《よう》に きれいな 紙《かみ》で 包《つつ》みます。",
    "exVi": "Tôi gói món đồ bằng giấy đẹp để làm quà.",
    "useCases": [
      {
        "label": "Nhờ gói quà ở cửa hàng",
        "phrase": "プレゼント用に包む",
        "meaning": "Yêu cầu nhân viên gói giúp khi mua tặng.",
        "ex": "すみません、プレゼントなので きれいに 包《つつ》んでください。",
        "exVi": "Xin lỗi, đây là quà tặng nên nhờ gói đẹp giúp tôi."
      },
      {
        "label": "Bọc đồ dễ vỡ / đóng gói",
        "phrase": "新聞紙で包む",
        "meaning": "Bảo vệ đồ trước khi bỏ vào thùng gửi đi.",
        "ex": "お皿《さら》が 割《わ》れないように 紙《かみ》で 包《つつ》んで 箱《はこ》に 入《い》れます。",
        "exVi": "Bọc bát đĩa bằng giấy rồi bỏ vào thùng để khỏi vỡ."
      },
      {
        "label": "Gói cơm nắm / hành lý",
        "phrase": "おにぎりを包む",
        "meaning": "Bọc đồ ăn mang theo.",
        "ex": "アルミホイルで おにぎりを 一《ひと》つずつ 包《つつ》みました。",
        "exVi": "Tôi bọc từng nắm cơm bằng giấy bạc."
      }
    ]
  },
  {
    "id": "l6vb-渡す",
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
    "id": "l6-exp-vb-shichaku",
    "jp": "試着する",
    "reading": "しちゃくする",
    "group": "III",
    "particle": "[Quần áo] を 試着する",
    "structure": "試着室《しちゃくしつ》で [Quần áo] を 試着します",
    "masu": "試着します",
    "te": "試着して",
    "usage": "Mặc thử quần áo, váy hoặc áo khoác tại cửa hàng trước khi mua.",
    "vi": "mặc thử đồ",
    "ex": "サイズを 確《たし》かめるため、試着《しちゃく》してみます。",
    "exVi": "Tôi mặc thử để kiểm tra kích cỡ.",
    "useCases": [
      {
        "label": "Xin mặc thử",
        "phrase": "試着してもいいですか",
        "meaning": "Hỏi nhân viên trước khi vào phòng thử.",
        "ex": "この ジャケットを 試着《しちゃく》してもいいですか。",
        "exVi": "Tôi mặc thử chiếc áo khoác này được không?"
      },
      {
        "label": "Thử hai cỡ để so",
        "phrase": "SとMを試着する",
        "meaning": "So sánh độ vừa của hai cỡ.",
        "ex": "Sと Mを 両方《りょうほう》 試着《しちゃく》してから 決《き》めます。",
        "exVi": "Tôi mặc thử cả cỡ S và M rồi mới quyết định."
      },
      {
        "label": "Cảm nhận sau khi thử",
        "phrase": "試着したらぴったり",
        "meaning": "Thấy vừa vặn sau khi thử.",
        "ex": "試着《しちゃく》してみたら、ちょうど ぴったりでした。",
        "exVi": "Mặc thử xong thấy vừa khít luôn."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "服",
    "on": "フク",
    "kun": "—",
    "vi": "quần áo / phục",
    "compounds": [
      {
        "jp": "服",
        "reading": "ふく",
        "vi": "quần áo",
        "inLesson": true
      },
      {
        "jp": "制服",
        "reading": "せいふく",
        "vi": "đồng phục",
        "inLesson": true
      }
    ]
  },
  {
    "char": "靴",
    "on": "カ",
    "kun": "くつ",
    "vi": "giày",
    "compounds": [
      {
        "jp": "靴",
        "reading": "くつ",
        "vi": "giày",
        "inLesson": true
      },
      {
        "jp": "靴下",
        "reading": "くつした",
        "vi": "tất / vớ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "帽",
    "on": "ボウ",
    "kun": "—",
    "vi": "cái mũ",
    "compounds": [
      {
        "jp": "帽子",
        "reading": "ぼうし",
        "vi": "mũ, nón",
        "inLesson": true
      },
      {
        "jp": "脱帽",
        "reading": "だつぼう",
        "vi": "cởi mũ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "子",
    "on": "シ / ス",
    "kun": "こ",
    "vi": "con cái / đồ nhỏ",
    "compounds": [
      {
        "jp": "椅子",
        "reading": "いす",
        "vi": "cái ghế",
        "inLesson": true
      },
      {
        "jp": "帽子",
        "reading": "ぼうし",
        "vi": "cái mũ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "鞄",
    "on": "ホウ",
    "kun": "かばん",
    "vi": "cặp sách / túi xách",
    "compounds": [
      {
        "jp": "鞄",
        "reading": "かばん",
        "vi": "cặp, túi xách",
        "inLesson": true
      },
      {
        "jp": "手鞄",
        "reading": "てかばん",
        "vi": "túi xách tay",
        "inLesson": true
      }
    ]
  },
  {
    "char": "計",
    "on": "ケイ",
    "kun": "はか・る",
    "vi": "kế / đo (trong 計画)",
    "compounds": [
      {
        "jp": "計画",
        "reading": "けいかく",
        "vi": "kế hoạch",
        "inLesson": true
      },
      {
        "jp": "時計",
        "reading": "とけい",
        "vi": "đồng hồ (Bài 3)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "眼",
    "on": "ガン",
    "kun": "め",
    "vi": "con mắt",
    "compounds": [
      {
        "jp": "眼鏡",
        "reading": "めがね",
        "vi": "kính mắt",
        "inLesson": true
      },
      {
        "jp": "眼科",
        "reading": "がんか",
        "vi": "khoa mắt",
        "inLesson": true
      }
    ]
  },
  {
    "char": "鏡",
    "on": "キョウ",
    "kun": "かがみ",
    "vi": "gương",
    "compounds": [
      {
        "jp": "鏡",
        "reading": "かがみ",
        "vi": "gương",
        "inLesson": true
      },
      {
        "jp": "眼鏡",
        "reading": "めがね",
        "vi": "kính mắt (Bài 14)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "化",
    "on": "カ",
    "kun": "ば・ける",
    "vi": "hóa / biến đổi",
    "compounds": [
      {
        "jp": "化粧品",
        "reading": "けしょうひん",
        "vi": "mỹ phẩm",
        "inLesson": true
      },
      {
        "jp": "文化",
        "reading": "ぶんか",
        "vi": "văn hóa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "粧",
    "on": "ショウ",
    "kun": "—",
    "vi": "trang điểm",
    "compounds": [
      {
        "jp": "化粧品",
        "reading": "けしょうひん",
        "vi": "mỹ phẩm",
        "inLesson": true
      },
      {
        "jp": "化粧室",
        "reading": "けしょうしつ",
        "vi": "phòng vệ sinh",
        "inLesson": true
      }
    ]
  },
  {
    "char": "薬",
    "on": "ヤク",
    "kun": "くすり",
    "vi": "thuốc",
    "compounds": [
      {
        "jp": "薬",
        "reading": "くすり",
        "vi": "thuốc",
        "inLesson": true
      },
      {
        "jp": "薬局",
        "reading": "やっきょく",
        "vi": "nhà thuốc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "文",
    "on": "ブン",
    "kun": "ふみ",
    "vi": "văn / chữ",
    "compounds": [
      {
        "jp": "注文",
        "reading": "ちゅうもん",
        "vi": "việc gọi món",
        "inLesson": true
      },
      {
        "jp": "文化",
        "reading": "ぶんか",
        "vi": "văn hóa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "房",
    "on": "ボウ",
    "kun": "ふさ",
    "vi": "căn phòng",
    "compounds": [
      {
        "jp": "文房具",
        "reading": "ぶんぼうぐ",
        "vi": "văn phòng phẩm",
        "inLesson": true
      },
      {
        "jp": "暖房",
        "reading": "だんぼう",
        "vi": "máy sưởi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "具",
    "on": "グ",
    "kun": "—",
    "vi": "dụng cụ",
    "compounds": [
      {
        "jp": "家具",
        "reading": "かぐ",
        "vi": "đồ nội thất",
        "inLesson": true
      },
      {
        "jp": "文房具",
        "reading": "ぶんぼうぐ",
        "vi": "văn phòng phẩm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "雑",
    "on": "ザツ",
    "kun": "—",
    "vi": "tạp / lẫn lộn",
    "compounds": [
      {
        "jp": "雑誌",
        "reading": "ざっし",
        "vi": "tạp chí",
        "inLesson": true
      },
      {
        "jp": "複雑",
        "reading": "ふくざつ",
        "vi": "phức tạp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "誌",
    "on": "シ",
    "kun": "—",
    "vi": "tạp chí / ghi chép",
    "compounds": [
      {
        "jp": "雑誌",
        "reading": "ざっし",
        "vi": "tạp chí",
        "inLesson": true
      },
      {
        "jp": "日誌",
        "reading": "にっし",
        "vi": "nhật ký",
        "inLesson": true
      }
    ]
  },
  {
    "char": "新",
    "on": "シン",
    "kun": "あたら・しい",
    "vi": "mới",
    "compounds": [
      {
        "jp": "新聞",
        "reading": "しんぶん",
        "vi": "báo",
        "inLesson": true
      },
      {
        "jp": "新しい",
        "reading": "あたらしい",
        "vi": "mới",
        "inLesson": true
      }
    ]
  },
  {
    "char": "聞",
    "on": "ブン・モン",
    "kun": "き(く)",
    "vi": "VĂN",
    "compounds": [
      {
        "jp": "聞きます",
        "reading": "ききます",
        "vi": "nghe, hỏi",
        "inLesson": true
      },
      {
        "jp": "新聞",
        "reading": "しんぶん",
        "vi": "tờ báo",
        "inLesson": true
      }
    ]
  },
  {
    "char": "玩",
    "on": "ガン",
    "kun": "もてあそ・ぶ",
    "vi": "chơi / đồ chơi",
    "compounds": [
      {
        "jp": "玩具",
        "reading": "おもちゃ",
        "vi": "đồ chơi",
        "inLesson": true
      },
      {
        "jp": "玩具店",
        "reading": "がんぐてん",
        "vi": "tiệm đồ chơi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "気",
    "on": "キ",
    "kun": "—",
    "vi": "khí / tinh thần",
    "compounds": [
      {
        "jp": "天気",
        "reading": "てんき",
        "vi": "thời tiết",
        "inLesson": true
      },
      {
        "jp": "気温",
        "reading": "きおん",
        "vi": "nhiệt độ không khí",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l6-g-1",
    "title": "〜たら",
    "formula": "V-た / いA-かった / なA・N-だった + ら",
    "useVi": "Dùng để diễn tả điều kiện giả định 'nếu ~' hoặc mốc 'sau khi ~ thì'.",
    "examples": [
      {
        "jp": "駅《えき》に 着《つ》いたら、電話《でんわ》してください。",
        "vi": "Khi tới ga thì hãy gọi điện cho tôi nhé."
      },
      {
        "jp": "安《やす》かったら、二《ふた》つ 買《か》います。",
        "vi": "Nếu rẻ thì tôi mua 2 cái."
      }
    ],
    "dialogueJp": "駅《えき》に 着《つ》いたら、電話《でんわ》してください。",
    "dialogueVi": "Khi tới ga thì hãy gọi điện cho tôi nhé.",
    "priority": 1
  },
  {
    "id": "l6-g-2",
    "title": "〜ば",
    "formula": "V-え段+ば / いA-ければ / なA・N-なら",
    "useVi": "Dùng để nêu điều kiện cần có để dẫn tới kết quả mong muốn.",
    "examples": [
      {
        "jp": "この 道《みち》を まっすぐ 行《い》けば、駅《えき》が 見《み》えます。",
        "vi": "Nếu đi thẳng con đường này thì sẽ thấy nhà ga."
      },
      {
        "jp": "薬《くすり》を 飲《の》めば、すぐ 治《なお》りますよ。",
        "vi": "Nếu uống thuốc thì sẽ nhanh khỏi thôi."
      }
    ],
    "dialogueJp": "この 道《みち》を まっすぐ 行《い》けば、駅《えき》が 見《み》えます。",
    "dialogueVi": "Nếu đi thẳng con đường này thì sẽ thấy nhà ga.",
    "priority": 1
  },
  {
    "id": "l6-g-3",
    "title": "〜なら",
    "formula": "N / V-ふつう + なら",
    "useVi": "Dùng để đưa lời khuyên hoặc thông tin bám theo chủ đề người đối diện vừa nhắc.",
    "examples": [
      {
        "jp": "おにぎりなら、あちらの 棚《たな》に ありますよ。",
        "vi": "Nếu là cơm nắm thì ở kệ đằng kia ạ."
      },
      {
        "jp": "新宿《しんじゅく》へ 行《い》くなら、山手線《やまのてせん》が 便利《べんり》です。",
        "vi": "Nếu đi Shinjuku thì đi tuyến Yamanote rất tiện."
      }
    ],
    "dialogueJp": "おにぎりなら、あちらの 棚《たな》に ありますよ。",
    "dialogueVi": "Nếu là cơm nắm thì ở kệ đằng kia ạ.",
    "priority": 1
  },
  {
    "id": "l6-g-4",
    "title": "〜ても",
    "formula": "V-て / いA-くて / なA・N-で + も",
    "useVi": "Dùng để diễn tả ý nhượng bộ 'dù ~ nhưng vẫn ~'.",
    "examples": [
      {
        "jp": "セールで 安《やす》くても、使《つか》わない 物《もの》は 買《か》いません。",
        "vi": "Dù giảm giá rẻ nhưng đồ không dùng thì tôi không mua."
      },
      {
        "jp": "雨《あめ》が 降《ふ》っても、お祭《まつ》りは 予定通《よていどお》り あります。",
        "vi": "Dù trời mưa nhưng lễ hội vẫn diễn ra đúng dự kiến."
      }
    ],
    "dialogueJp": "セールで 安《やす》くても、使《つか》わない 物《もの》は 買《か》いません。",
    "dialogueVi": "Dù giảm giá rẻ nhưng đồ không dùng thì tôi không mua.",
    "priority": 1
  },
  {
    "id": "l6-g-5",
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
    "priority": 1
  },
  {
    "id": "l6-g-8",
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
    "priority": 1
  },
  {
    "id": "l6-g-9",
    "title": "あげる・くれる・もらう",
    "formula": "A は B に N を あげる / B は 私に N を くれる / A は B に(から) N を もらう",
    "useVi": "Dùng để nói chính xác hướng tặng và nhận đồ vật giữa người nói với người khác.",
    "examples": [
      {
        "jp": "友達《ともだち》の 誕生日《たんじょうび》に 時計《とけい》を あげました。",
        "vi": "Tôi đã tặng đồng hồ vào sinh nhật bạn."
      },
      {
        "jp": "母《はは》から 日本語《にほんご》の 辞書《じしょ》を もらいました。",
        "vi": "Tôi nhận được cuốn từ điển tiếng Nhật từ mẹ."
      }
    ],
    "dialogueJp": "友達《ともだち》の 誕生日《たんじょうび》に 時計《とけい》を あげました。",
    "dialogueVi": "Tôi đã tặng đồng hồ vào sinh nhật bạn.",
    "priority": 2
  },
  {
    "id": "l6-g-10",
    "title": "〜より",
    "formula": "A は B より + Tính từ",
    "useVi": "Dùng để so sánh A có mức độ cao hơn so với mốc B.",
    "examples": [
      {
        "jp": "昨日《きのう》の 店《みせ》は この 店《みせ》より 安《やす》いです。",
        "vi": "Cửa hàng hôm qua rẻ hơn cửa hàng này."
      },
      {
        "jp": "電車《でんしゃ》は タクシーより 時間《じかん》が 正確《せいかく》です。",
        "vi": "Tàu điện đúng giờ hơn taxi."
      }
    ],
    "dialogueJp": "昨日《きのう》の 店《みせ》は この 店《みせ》より 安《やす》いです。",
    "dialogueVi": "Cửa hàng hôm qua rẻ hơn cửa hàng này.",
    "priority": 2
  },
  {
    "id": "l6-g-11",
    "title": "〜のほうが",
    "formula": "A のほうが + Tính từ",
    "useVi": "Dùng để nhấn mạnh phía A hơn phía còn lại khi trả lời câu hỏi lựa chọn.",
    "examples": [
      {
        "jp": "黒《くろ》より 白《しろ》のほうが 似合《にあ》いますよ。",
        "vi": "Màu trắng hợp với bạn hơn màu đen đấy."
      },
      {
        "jp": "バスより 地下鉄《ちかてつ》のほうが 早《はや》いです。",
        "vi": "Tàu điện ngầm nhanh hơn xe buýt."
      }
    ],
    "dialogueJp": "黒《くろ》より 白《しろ》のほうが 似合《にあ》いますよ。",
    "dialogueVi": "Màu trắng hợp với bạn hơn màu đen đấy.",
    "priority": 2
  },
  {
    "id": "l6-g-6",
    "title": "〜と同じ",
    "formula": "N₁ は N₂ と同じです",
    "useVi": "Dùng để nói hai đối tượng giống nhau về màu sắc, kích cỡ hay tính chất.",
    "examples": [
      {
        "jp": "この カバンは 友達《ともだち》のと 同《おな》じ 色《いろ》です。",
        "vi": "Chiếc cặp này cùng màu với cái của bạn tôi."
      },
      {
        "jp": "サイズも 値段《ねだん》も 昨日《きのう》のと 同《おな》じです。",
        "vi": "Cả kích cỡ lẫn giá tiền đều giống hệt cái hôm qua."
      }
    ],
    "dialogueJp": "この カバンは 友達《ともだち》のと 同《おな》じ 色《いろ》です。",
    "dialogueVi": "Chiếc cặp này cùng màu với cái của bạn tôi.",
    "priority": 3
  },
  {
    "id": "l6-g-7",
    "title": "〜と違います",
    "formula": "N₁ は N₂ と違います",
    "useVi": "Dùng để chỉ điểm khác biệt giữa hai vật, hai nơi hoặc hai ý kiến.",
    "examples": [
      {
        "jp": "写真《しゃしん》と 実物《じつぶつ》の 色《いろ》が 少《すこ》し 違《ちが》います。",
        "vi": "Màu thật hơi khác một chút so với trong ảnh."
      },
      {
        "jp": "日本《にほん》の ルールは ベトナムと 違《ちが》います。",
        "vi": "Quy định ở Nhật khác với ở Việt Nam."
      }
    ],
    "dialogueJp": "写真《しゃしん》と 実物《じつぶつ》の 色《いろ》が 少《すこ》し 違《ちが》います。",
    "dialogueVi": "Màu thật hơi khác một chút so với trong ảnh.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["tara-ba-to-nara"]!,
    COMPARISON_TABLES["kedo-noni-temo"]!,
    COMPARISON_TABLES["conjecture-hearsay"]!,
    COMPARISON_TABLES["ageru-kureru-morau"]!,
    COMPARISON_TABLES["comparison-yori-houga"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Một buổi mua sắm của Linh",
  "paragraphs": [
    "私《わたし》は リンです。今日《きょう》、駅《えき》の 近《ちか》くの 洋服《ようふく》の 店《みせ》へ 行《い》きました。今日《きょう》は セールです。赤《あか》い Tシャツが 欲《ほ》しいです。赤《あか》い Tシャツは 千五百円《せんごひゃくえん》、青《あお》い Tシャツは 二千円《にせんえん》です。赤《あか》い 方《ほう》が 安《やす》いです。",
    "試着室《しちゃくしつ》で Tシャツを 着《き》て みました。Mサイズは ちょっと きついです。Lサイズは ぴったりでした。ジャケットも 見《み》ました。六千円《ろくせんえん》ですが、半額《はんがく》で 三千円《さんぜんえん》です。この 店《みせ》で 一番《いちばん》 安《やす》いです。",
    "私《わたし》は 赤《あか》い Tシャツと 帽子《ぼうし》を 買《か》いました。全部《ぜんぶ》で 三千五百円《さんぜんごひゃくえん》でした。五千円《ごせんえん》を 払《はら》って、お釣《つ》りは 千五百円《せんごひゃくえん》でした。安《やす》くて、いい 買《か》い物《もの》でした。"
  ],
  "questions": [
    {
      "q": "赤《あか》い Tシャツと 青《あお》い Tシャツ、どちらが 安《やす》いですか。",
      "options": [
        "青《あお》い Tシャツ",
        "赤《あか》い Tシャツ",
        "同《おな》じ 値段《ねだん》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 赤いTシャツは千五百円、青いTシャツは二千円、赤い方が安いです — áo đỏ 1.500 rẻ hơn áo xanh 2.000."
    },
    {
      "q": "リンさんは Tシャツの どの サイズに しましたか。",
      "options": [
        "Mサイズ",
        "Lサイズ",
        "Sサイズ"
      ],
      "answer": 1,
      "explain": "Đoạn 2: Mサイズはきついです。Lサイズはぴったりでした — cỡ M chật, cỡ L vừa vặn."
    },
    {
      "q": "お釣《つ》りは いくらでしたか。",
      "options": [
        "千五百円《せんごひゃくえん》",
        "三千五百円《さんぜんごひゃくえん》",
        "五千円《ごせんえん》"
      ],
      "answer": 0,
      "explain": "Đoạn 3: 全部で三千五百円、五千円を払って、お釣りは千五百円でした — tổng 3.500, trả 5.000, thối lại 1.500."
    },
    {
      "q": "半額《はんがく》になった ジャケットは いくらですか。",
      "options": [
        "六千円《ろくせんえん》",
        "三千円《さんぜんえん》",
        "千五百円《せんごひゃくえん》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 六千円ですが、半額で三千円です."
    }
  ]
},
  readings: [
  {
    "title": "Một buổi mua sắm của Linh",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》、駅《えき》の 近《ちか》くの 洋服《ようふく》の 店《みせ》へ 行《い》きました。今日《きょう》は セールです。赤《あか》い Tシャツが 欲《ほ》しいです。赤《あか》い Tシャツは 千五百円《せんごひゃくえん》、青《あお》い Tシャツは 二千円《にせんえん》です。赤《あか》い 方《ほう》が 安《やす》いです。",
      "試着室《しちゃくしつ》で Tシャツを 着《き》て みました。Mサイズは ちょっと きついです。Lサイズは ぴったりでした。ジャケットも 見《み》ました。六千円《ろくせんえん》ですが、半額《はんがく》で 三千円《さんぜんえん》です。この 店《みせ》で 一番《いちばん》 安《やす》いです。",
      "私《わたし》は 赤《あか》い Tシャツと 帽子《ぼうし》を 買《か》いました。全部《ぜんぶ》で 三千五百円《さんぜんごひゃくえん》でした。五千円《ごせんえん》を 払《はら》って、お釣《つ》りは 千五百円《せんごひゃくえん》でした。安《やす》くて、いい 買《か》い物《もの》でした。"
    ],
    "questions": [
      {
        "q": "赤《あか》い Tシャツと 青《あお》い Tシャツ、どちらが 安《やす》いですか。",
        "options": [
          "青《あお》い Tシャツ",
          "赤《あか》い Tシャツ",
          "同《おな》じ 値段《ねだん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 赤いTシャツは千五百円、青いTシャツは二千円、赤い方が安いです — áo đỏ 1.500 rẻ hơn áo xanh 2.000."
      },
      {
        "q": "リンさんは Tシャツの どの サイズに しましたか。",
        "options": [
          "Mサイズ",
          "Lサイズ",
          "Sサイズ"
        ],
        "answer": 1,
        "explain": "Đoạn 2: Mサイズはきついです。Lサイズはぴったりでした — cỡ M chật, cỡ L vừa vặn."
      },
      {
        "q": "お釣《つ》りは いくらでしたか。",
        "options": [
          "千五百円《せんごひゃくえん》",
          "三千五百円《さんぜんごひゃくえん》",
          "五千円《ごせんえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 3: 全部で三千五百円、五千円を払って、お釣りは千五百円でした — tổng 3.500, trả 5.000, thối lại 1.500."
      },
      {
        "q": "半額《はんがく》になった ジャケットは いくらですか。",
        "options": [
          "六千円《ろくせんえん》",
          "三千円《さんぜんえん》",
          "千五百円《せんごひゃくえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 六千円ですが、半額で三千円です."
      }
    ]
  },
  {
    "title": "Mua giày mới ở cửa hàng",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》、駅《えき》の 近《ちか》くの 店《みせ》へ 行《い》きました。新《あたら》しい 靴《くつ》が 欲《ほ》しいです。靴《くつ》は 五千円《ごせんえん》です。",
      "店《みせ》の 人《ひと》に「試着《しちゃく》しても いいですか」と 聞《き》きました。「どうぞ」と 言《い》いました。靴《くつ》は ぴったりでした。軽《かる》くて、歩《ある》きやすいです。",
      "私《わたし》は 靴《くつ》と 靴下《くつした》を 買《か》いました。レシートを もらいました。いい 買《か》い物《もの》でした。"
    ],
    "questions": [
      {
        "q": "リンさんは 何《なに》が 欲《ほ》しいですか。",
        "options": [
          "新《あたら》しい 靴《くつ》",
          "赤《あか》い Tシャツ",
          "帽子《ぼうし》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Linh muốn đôi giày mới, giá 5.000 yên — đúng giá đã chốt của Bài 6."
      },
      {
        "q": "リンさんは 店《みせ》の 人《ひと》に 何《なに》と 聞《き》きましたか。",
        "options": [
          "「交換《こうかん》できますか」",
          "「試着《しちゃく》しても いいですか」",
          "「安《やす》いですか」"
        ],
        "answer": 1,
        "explain": "Đoạn 2: Linh xin phép thử đồ trước khi mua."
      },
      {
        "q": "靴《くつ》は どうでしたか。",
        "options": [
          "きつかったです",
          "重《おも》かったです",
          "ぴったりでした"
        ],
        "answer": 2,
        "explain": "Đoạn 2: đôi giày vừa khít, nhẹ và dễ đi."
      },
      {
        "q": "リンさんは 靴《くつ》の 他《ほか》に 何《なに》を 買《か》いましたか。",
        "options": [
          "帽子《ぼうし》",
          "靴下《くつした》",
          "シャツ"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 靴と靴下を買いました."
      }
    ]
  },
  {
    "title": "Đổi áo sơ mi ở cửa hàng",
    "paragraphs": [
      "私《わたし》は リンです。昨日《きのう》、シャツを 買《か》いました。シャツは 三千円《さんぜんえん》でした。家《いえ》で 着《き》て みると、Mサイズは ちょっと きついです。",
      "今日《きょう》、店《みせ》へ 行《い》きました。レシートを 見《み》せて、「Lサイズに 交換《こうかん》してください」と 言《い》いました。",
      "Lサイズは ぴったりでした。色《いろ》は 白《しろ》い シャツです。私《わたし》は この シャツが 好《す》きです。"
    ],
    "questions": [
      {
        "q": "シャツは いくらでしたか。",
        "options": [
          "千五百円《せんごひゃくえん》",
          "三千円《さんぜんえん》",
          "五千円《ごせんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: áo sơ mi 3.000 yên — đúng bảng giá đã chốt của Bài 6."
      },
      {
        "q": "リンさんは どうして 交換《こうかん》しますか。",
        "options": [
          "色《いろ》が 好《す》きじゃないから",
          "値段《ねだん》が 高《たか》いから",
          "Mサイズは きついから"
        ],
        "answer": 2,
        "explain": "Đoạn 1: cỡ M hơi chật nên Linh đổi sang cỡ L."
      },
      {
        "q": "リンさんは 店《みせ》で 何《なに》を 見《み》せましたか。",
        "options": [
          "レシート",
          "財布《さいふ》",
          "鏡《かがみ》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: Linh đưa hóa đơn (レシート) để đổi hàng."
      },
      {
        "q": "交換《こうかん》した Lサイズの シャツは 何色《なにいろ》ですか。",
        "options": [
          "青《あお》い",
          "赤《あか》い",
          "白《しろ》い"
        ],
        "answer": 2,
        "explain": "Đoạn 3: 色は白いシャツです."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「値段」の意味は？",
    "options": [
      "kích cỡ",
      "giá tiền",
      "màu sắc",
      "hóa đơn"
    ],
    "answer": 1,
    "explain": "値段 (ねだん) = giá tiền. Kích cỡ là サイズ, hóa đơn là レシート."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「ちゃいろ」はどれですか。",
    "options": [
      "黄色",
      "茶色",
      "緑色",
      "白色"
    ],
    "answer": 1,
    "explain": "ちゃいろ = 茶色 = màu nâu. 黄色 là vàng, 白色 là trắng."
  },
  {
    "type": "Điền vào câu",
    "q": "白《しろ》い シャツ ＿＿ 欲《ほ》しいです。",
    "options": [
      "を",
      "が",
      "に",
      "へ"
    ],
    "answer": 1,
    "explain": "Thứ muốn có đi với が: シャツが欲しいです. Giống 〜が好きです ở Bài 5."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「きつい」の意味は？",
    "options": [
      "rộng",
      "vừa vặn",
      "chật",
      "nhẹ"
    ],
    "answer": 2,
    "explain": "きつい = chật / bó. Rộng là ゆるい, vừa vặn là ぴったり."
  },
  {
    "type": "Điền vào câu",
    "q": "ズボンと 靴《くつ》は ＿＿ を使います。(động từ mặc / đi đồ phần dưới)",
    "options": [
      "着る",
      "はく",
      "かぶる",
      "かける"
    ],
    "answer": 1,
    "explain": "Đồ phần dưới (quần, giày) dùng はく. 着る chỉ cho áo phần trên, かぶる cho mũ, かける cho kính."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「半額」の読み方は？",
    "options": [
      "はんかく",
      "はんがく",
      "なかねだん",
      "わりびき"
    ],
    "answer": 1,
    "explain": "半額 đọc là はんがく = nửa giá. 6.000 yên nửa giá còn 3.000 yên."
  },
  {
    "type": "Điền vào câu",
    "q": "青《あお》い 方《ほう》 ＿＿、赤《あか》い 方《ほう》が 安《やす》いです。",
    "options": [
      "が",
      "より",
      "に",
      "を"
    ],
    "answer": 1,
    "explain": "So sánh hơn: mốc so sánh đi với より — 青い方より、赤い方が安いです."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi xin mặc thử?",
    "options": [
      "試着しますもいいですか",
      "試着してもいいですか",
      "試着するもいいですか",
      "試着してはいいですか"
    ],
    "answer": 1,
    "explain": "〜てもいいですか dùng thể て: する → して → 試着してもいいですか."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「一番安い」の意味は？",
    "options": [
      "hơi rẻ",
      "rẻ hơn",
      "rẻ nhất",
      "không rẻ"
    ],
    "answer": 2,
    "explain": "一番 + tính từ = '~ nhất': 一番安い = rẻ nhất."
  },
  {
    "type": "Điền vào câu",
    "q": "この 靴《くつ》は きついです。もっと ＿＿ のは ありますか。",
    "options": [
      "高い",
      "大きい",
      "新しい",
      "重い"
    ],
    "answer": 1,
    "explain": "Giày chật thì hỏi cỡ to hơn: もっと大きいのはありますか."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Muốn hỏi còn kích cỡ khác không ở tiệm quần áo, nói thế nào?",
    "options": [
      "他《ほか》の サイズは ありますか",
      "返品《へんぴん》 できますか",
      "袋《ふくろ》を ください",
      "安《やす》く なりますか"
    ],
    "answer": 0,
    "explain": "他のサイズはありますか = Có cỡ khác không ạ?"
  },
  {
    "type": "Động từ",
    "q": "Khi mang giày dép hoặc mặc quần dài, dùng động từ nào?",
    "options": [
      "着《き》る",
      "履《は》く",
      "かぶる",
      "持《も》つ"
    ],
    "answer": 1,
    "explain": "履く dùng cho giày, tất, quần dài, chân váy."
  },
  {
    "type": "Ngữ pháp",
    "q": "「この カバンは 軽《かる》くて 持《も》ち ＿＿＿ です。」(dễ cầm)",
    "options": [
      "やすい",
      "にくい",
      "すぎる",
      "そう"
    ],
    "answer": 0,
    "explain": "V-ます + やすい = dễ làm gì."
  },
  {
    "type": "Cho & nhận",
    "q": "「母《はは》 ＿＿ 誕生《たんじょう》プレゼントを もらいました。」",
    "options": [
      "に / から",
      "へ",
      "を",
      "で"
    ],
    "answer": 0,
    "explain": "Nhận từ ai dùng 〜に / 〜から もらいます."
  },
  {
    "type": "Ngữ pháp",
    "q": "「高《たか》い 靴《くつ》を 買《か》った ＿＿＿、すぐ 壊《こわ》れました。」",
    "options": [
      "のに",
      "から",
      "ので",
      "たら"
    ],
    "answer": 0,
    "explain": "〜のに diễn tả kết quả trái kỳ vọng."
  }
],
});
