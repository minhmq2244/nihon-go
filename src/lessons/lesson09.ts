import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[8]!;

export const LESSON_09: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Việc làm thêm",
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
    "id": "l9-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l9v-arubaito",
        "jp": "アルバイト",
        "reading": "アルバイト",
        "vi": "việc làm thêm (baito)",
        "ex": "コンビニで アルバイトを 探《さが》しています。",
        "exVi": "Tôi đang tìm việc làm thêm ở konbini.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-shigoto",
        "jp": "仕事",
        "reading": "しごと",
        "vi": "công việc",
        "ex": "仕事《しごと》は レジと 品出《しなだ》しです。",
        "exVi": "Công việc là thu ngân và bày hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-職場",
        "jp": "職場",
        "reading": "しょくば",
        "vi": "nơi làm việc",
        "ex": "新《あたら》しい 職場《しょくば》は 駅《えき》から 近《ちか》いです。",
        "exVi": "Nơi làm việc mới gần nhà ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-tenchou",
        "jp": "店長",
        "reading": "てんちょう",
        "vi": "quản lý cửa hàng / chủ tiệm",
        "ex": "店長《てんちょう》に 質問《しつもん》します。",
        "exVi": "Tôi hỏi quản lý cửa hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-先輩",
        "jp": "先輩",
        "reading": "せんぱい",
        "vi": "Đàn anh/chị khóa trên",
        "ex": "新《あたら》しく バイトを 始《はじ》めた とき、優《やさ》しい 先輩《せんぱい》が レジを 教《おし》えてくれました。",
        "exVi": "Khi mới bắt đầu làm thêm, anh/chị khóa trên hiền hậu đã chỉ cho tôi cách đứng quầy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-同僚",
        "jp": "同僚",
        "reading": "どうりょう",
        "vi": "đồng nghiệp",
        "ex": "同僚《どうりょう》の 日本人《にほんじん》が 親切《しんせつ》に 教《おし》えてくれます。",
        "exVi": "Đồng nghiệp người Nhật chỉ bảo rất tận tình.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-客",
        "jp": "客",
        "reading": "きゃく",
        "vi": "khách hàng",
        "ex": "ランチの 時間帯《じかんたい》は 急《いそ》いでいる お客《きゃく》さんが たくさん 来店《らいてん》します。",
        "exVi": "Khung giờ ăn trưa có rất nhiều khách hàng đang vội ghé quán.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-shift",
        "jp": "シフト",
        "reading": "シフト",
        "vi": "ca làm / lịch làm việc theo ca",
        "ex": "シフトは 週《しゅう》に 三回《さんかい》です。",
        "exVi": "Ca làm là 3 buổi một tuần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-時間",
        "jp": "時間",
        "reading": "じかん",
        "vi": "Thời gian",
        "ex": "電車《でんしゃ》が 遅《おく》れても 始業《しぎょう》 時間《じかん》の 10分前《じゅっぷんまえ》には 店《みせ》に 着《つ》きます。",
        "exVi": "Dù tàu trễ nhưng tôi vẫn cố tới cửa hàng trước giờ vào ca 10 phút.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-kyuuryou",
        "jp": "給料",
        "reading": "きゅうりょう",
        "vi": "tiền lương (nói chung)",
        "ex": "給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。",
        "exVi": "Khi lương về, tôi sẽ tiết kiệm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-jikyuu",
        "jp": "時給",
        "reading": "じきゅう",
        "vi": "lương theo giờ",
        "ex": "時給《じきゅう》は 千百円《せんひゃくえん》です。",
        "exVi": "Lương theo giờ là 1.100 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-koutsuuhi",
        "jp": "交通費",
        "reading": "こうつうひ",
        "vi": "phí đi lại (chỗ làm hỗ trợ)",
        "ex": "交通費《こうつうひ》は 一《いっ》か月《げつ》 五千円《ごせんえん》です。",
        "exVi": "Phí đi lại là 5.000 yên một tháng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-seifuku",
        "jp": "制服",
        "reading": "せいふく",
        "vi": "đồng phục",
        "ex": "制服《せいふく》を 着《き》て 働《はたら》きます。",
        "exVi": "Tôi mặc đồng phục để làm việc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-nafuda",
        "jp": "名札",
        "reading": "なふだ",
        "vi": "bảng tên (đeo khi làm)",
        "ex": "名札《なふだ》を 付《つ》けます。",
        "exVi": "Tôi đeo bảng tên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-kenshuu",
        "jp": "研修",
        "reading": "けんしゅう",
        "vi": "đào tạo / tập sự khi mới vào làm",
        "ex": "研修《けんしゅう》は 一週間《いっしゅうかん》です。",
        "exVi": "Tập sự là 1 tuần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-説明",
        "jp": "説明",
        "reading": "せつめい",
        "vi": "việc giải thích / thuyết minh",
        "ex": "店長《てんちょう》の 説明《せつめい》を メモに 取《と》りながら 覚《おぼ》えます。",
        "exVi": "Tôi vừa ghi chú vừa nhớ lời hướng dẫn của quản lý cửa hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-ルール",
        "jp": "ルール",
        "reading": "ルール",
        "vi": "luật / quy định (cách nói thường ngày)",
        "ex": "厨房《ちゅうぼう》に 入《はい》る 前《まえ》の 手洗《てあら》いと マスクは 職場《しょくば》の ルールです。",
        "exVi": "Rửa tay và đeo khẩu trang trước khi vào bếp là nội quy nơi làm việc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-kyuukei",
        "jp": "休憩",
        "reading": "きゅうけい",
        "vi": "nghỉ giải lao (trong ca làm)",
        "ex": "休憩《きゅうけい》は 三十分《さんじゅっぷん》です。",
        "exVi": "Nghỉ giải lao là 30 phút.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-zangyou",
        "jp": "残業",
        "reading": "ざんぎょう",
        "vi": "tăng ca / làm thêm giờ",
        "ex": "今日《きょう》は 残業《ざんぎょう》が あります。",
        "exVi": "Hôm nay có tăng ca.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-遅刻",
        "jp": "遅刻",
        "reading": "ちこく",
        "vi": "sự đi muộn",
        "ex": "アルバイトに 遅刻《ちこく》しないように 早《はや》く 出《で》ます。",
        "exVi": "Tôi ra khỏi nhà sớm để không trễ ca làm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-欠席",
        "jp": "欠席",
        "reading": "けっせき",
        "vi": "vắng mặt / nghỉ học (có khai báo)",
        "ex": "熱《ねつ》が 出《で》て どうしても 休《やす》むときは 早《はや》めに 欠席《けっせき》の 連絡《れんらく》を します。",
        "exVi": "Nếu bị sốt bắt buộc phải nghỉ thì phải báo vắng sớm cho quản lý.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-renraku",
        "jp": "連絡",
        "reading": "れんらく",
        "vi": "liên lạc / báo tin",
        "ex": "店長《てんちょう》に 電話《でんわ》で 連絡《れんらく》します。",
        "exVi": "Tôi liên lạc với quản lý bằng điện thoại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-電話",
        "jp": "電話",
        "reading": "でんわ",
        "vi": "Điện thoại",
        "ex": "急《きゅう》な 体調《たいちょう》不良《ふりょう》で シフトを 休《やす》むときは 必《かなら》ず 電話《でんわ》で 伝《つた》えます。",
        "exVi": "Khi nghỉ đột xuất do mệt nhất định phải gọi điện thoại báo trực tiếp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-メール",
        "jp": "メール",
        "reading": "メール",
        "vi": "Thư điện tử",
        "ex": "来週《らいしゅう》の シフト希望《きぼう》を 店長《てんちょう》に メールで 提出《ていしゅつ》しました。",
        "exVi": "Tôi đã gửi nguyện vọng ca làm tuần sau qua email cho quản lý.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-mensetsu",
        "jp": "面接",
        "reading": "めんせつ",
        "vi": "buổi phỏng vấn",
        "ex": "面接《めんせつ》は 金曜日《きんようび》の 三時《さんじ》です。",
        "exVi": "Buổi phỏng vấn là 3 giờ thứ Sáu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-rirekisho",
        "jp": "履歴書",
        "reading": "りれきしょ",
        "vi": "sơ yếu lý lịch (CV xin việc ở Nhật)",
        "ex": "履歴書《りれきしょ》を 書《か》きます。",
        "exVi": "Tôi viết sơ yếu lý lịch.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-keiken",
        "jp": "経験",
        "reading": "けいけん",
        "vi": "kinh nghiệm",
        "ex": "コンビニの 経験《けいけん》は ありません。",
        "exVi": "Tôi chưa có kinh nghiệm làm ở konbini.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-資格",
        "jp": "資格",
        "reading": "しかく",
        "vi": "bằng cấp / chứng chỉ (điều kiện hành nghề)",
        "ex": "調理師《ちょうりし》の 資格《しかく》が あれば 時給《じきゅう》が 上《あ》がる 職場《しょくば》も あります。",
        "exVi": "Có những nơi làm việc sẽ tăng lương giờ nếu bạn có chứng chỉ đầu bếp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-能力",
        "jp": "能力",
        "reading": "のうりょく",
        "vi": "năng lực / khả năng",
        "ex": "接客《せっきゃく》で 日本語《にほんご》の 能力《のうりょく》が 伸《の》びます。",
        "exVi": "Khả năng tiếng Nhật tiến bộ nhờ tiếp khách.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-責任",
        "jp": "責任",
        "reading": "せきにん",
        "vi": "trách nhiệm",
        "ex": "任《まか》された 掃除《そうじ》と 品出《しなだ》しは 最後《さいご》まで 責任《せきにん》を 持《も》って やりきります。",
        "exVi": "Việc dọn dẹp và bày hàng được giao tôi luôn làm trọn trách nhiệm tới cùng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-注意",
        "jp": "注意",
        "reading": "ちゅうい",
        "vi": "chú ý / sự cảnh báo",
        "ex": "熱い《あつい》 鍋《なべ》を 運《はこ》ぶときは 火傷《やけど》に 注意《ちゅうい》してください。",
        "exVi": "Khi bê nồi nóng xin hãy cẩn thận kẻo bị bỏng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-ミス",
        "jp": "ミス",
        "reading": "ミス",
        "vi": "lỗi sai / sơ suất",
        "ex": "レジで 小《ちい》さい ミスを して しまいました。",
        "exVi": "Tôi lỡ mắc một lỗi nhỏ ở quầy thu ngân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-謝罪",
        "jp": "謝罪",
        "reading": "しゃざい",
        "vi": "sự xin lỗi",
        "ex": "ミスを した ときは すぐ 店長《てんちょう》に 謝罪《しゃざい》します。",
        "exVi": "Khi mắc lỗi phải xin lỗi cửa hàng trưởng ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-挨拶",
        "jp": "挨拶",
        "reading": "あいさつ",
        "vi": "lời chào hỏi",
        "ex": "店《みせ》に 入《はい》ったら 大《おお》きい 声《こえ》で 挨拶《あいさつ》します。",
        "exVi": "Vào cửa hàng thì chào hỏi to rõ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-sekkyaku",
        "jp": "接客",
        "reading": "せっきゃく",
        "vi": "việc tiếp khách / phục vụ khách",
        "ex": "接客《せっきゃく》は 日本語《にほんご》で します。",
        "exVi": "Tiếp khách bằng tiếng Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-reji",
        "jp": "レジ",
        "reading": "レジ",
        "vi": "quầy thu ngân / máy tính tiền",
        "ex": "レジを したり、品出《しなだ》しを したり します。",
        "exVi": "Tôi vừa làm thu ngân, vừa bày hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-souji",
        "jp": "掃除",
        "reading": "そうじ",
        "vi": "việc dọn dẹp",
        "ex": "退勤《たいきん》の 前《まえ》に 掃除《そうじ》します。",
        "exVi": "Trước khi tan làm, tôi dọn dẹp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-shinadashi",
        "jp": "品出し",
        "reading": "しなだし",
        "vi": "việc bày hàng lên kệ",
        "ex": "品出《しなだ》しは 大切《たいせつ》な 仕事《しごと》です。",
        "exVi": "Bày hàng là công việc quan trọng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-在庫",
        "jp": "在庫",
        "reading": "ざいこ",
        "vi": "hàng tồn kho / hàng sẵn",
        "ex": "Lサイズの 在庫《ざいこ》は まだ ありますか。",
        "exVi": "Cỡ L vẫn còn hàng trong kho chứ ạ?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-chuumon",
        "jp": "注文",
        "reading": "ちゅうもん",
        "vi": "việc đặt hàng (hàng hóa)",
        "ex": "品物《しなもの》を 注文《ちゅうもん》します。",
        "exVi": "Tôi đặt hàng hóa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-配達",
        "jp": "配達",
        "reading": "はいたつ",
        "vi": "giao hàng",
        "ex": "自転車《じてんしゃ》の 配達《はいたつ》 バイトは 雨《あめ》の 日《ひ》の 危険《きけん》 手当《てあて》が 付《つ》きます。",
        "exVi": "Làm thêm giao đồ bằng xe đạp có thêm phụ cấp vào ngày mưa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-調理",
        "jp": "調理",
        "reading": "ちょうり",
        "vi": "nấu nướng / chế biến",
        "ex": "キッチンで 簡単《かんたん》な 調理《ちょうり》を 担当《たんとう》します。",
        "exVi": "Tôi phụ trách chế biến món đơn giản trong bếp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-洗い場",
        "jp": "洗い場",
        "reading": "あらいば",
        "vi": "khu rửa chén bát",
        "ex": "忙《いそが》しい 時間《じかん》は 洗《あら》い場《ば》を 手伝《てつだ》います。",
        "exVi": "Giờ cao điểm tôi phụ khu rửa bát.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-ホール",
        "jp": "ホール",
        "reading": "ホール",
        "vi": "khu vực bàn ăn / sảnh phục vụ",
        "ex": "ホールで お客《きゃく》さんに 料理《りょうり》を 運《はこ》びます。",
        "exVi": "Tôi bưng món ra bàn ở khu phục vụ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-キッチン",
        "jp": "キッチン",
        "reading": "キッチン",
        "vi": "nhà bếp",
        "ex": "キッチンの中《なか》は いつも 清潔《せいけつ》です。",
        "exVi": "Bên trong nhà bếp lúc nào cũng sạch sẽ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-安全",
        "jp": "安全",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "工場《こうじょう》や 倉庫《そうこ》の バイトでは 安全《あんぜん》のため ヘルメットを かぶります。",
        "exVi": "Ở chỗ làm thêm nhà máy hay kho hàng phải đội mũ bảo hiểm cho an toàn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-衛生",
        "jp": "衛生",
        "reading": "えいせい",
        "vi": "vệ sinh",
        "ex": "飲食店《いんしょくてん》では 衛生《えいせい》が とても 大切《たいせつ》です。",
        "exVi": "Ở quán ăn thì vấn đề vệ sinh rất quan trọng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-契約",
        "jp": "契約",
        "reading": "けいやく",
        "vi": "hợp đồng",
        "ex": "不動産屋《ふどうさんや》で アパートの 契約《けいやく》を します。",
        "exVi": "Tôi làm hợp đồng thuê căn hộ tại công ty bất động sản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-hoken",
        "jp": "保険",
        "reading": "ほけん",
        "vi": "bảo hiểm",
        "ex": "保険証《ほけんしょう》を 持《も》っています。",
        "exVi": "Tôi có thẻ bảo hiểm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-zeikin",
        "jp": "税金",
        "reading": "ぜいきん",
        "vi": "thuế",
        "ex": "給料《きゅうりょう》から 税金《ぜいきん》を 払《はら》います。",
        "exVi": "Thuế được trừ từ lương.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9v-銀行口座",
        "jp": "銀行口座",
        "reading": "ぎんこうこうざ",
        "vi": "tài khoản ngân hàng",
        "ex": "給料《きゅうりょう》を もらうために 銀行口座《ぎんこうこうざ》を 作《つく》ります。",
        "exVi": "Làm tài khoản ngân hàng để nhận lương.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l9-exp-makanai",
        "jp": "まかない",
        "reading": "まかない",
        "vi": "bữa ăn nhân viên (ở quán)",
        "ex": "まかないが あるので 食費《しょくひ》が 助《たす》かります。",
        "exVi": "Vì có bữa ăn nhân viên nên đỡ tiền ăn.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l9v-exp-1",
        "isExpanded": true,
        "jp": "引き継ぎ",
        "reading": "ひきつぎ",
        "vi": "việc bàn giao công việc giữa các ca",
        "ex": "早番《はやばん》から 遅番《おそばん》へ 交代《こうたい》する とき 丁寧《ていねい》に 引《ひ》き継《つ》ぎを します。",
        "exVi": "Lúc đổi từ ca sáng sang ca chiều phải bàn giao công việc cẩn thận.",
        "layer": "n4"
      },
      {
        "id": "l9v-exp-2",
        "isExpanded": true,
        "jp": "清掃",
        "reading": "せいそう",
        "vi": "việc dọn dẹp vệ sinh cửa hàng",
        "ex": "閉店《へいてん》前《まえ》の 30分《さんじゅっぷん》は みんなで 店内《てんない》の 清掃《せいそう》を します。",
        "exVi": "30 phút trước khi đóng cửa cả nhóm cùng dọn dẹp cửa hàng.",
        "layer": "n4"
      },
      {
        "id": "l9v-exp-3",
        "isExpanded": true,
        "jp": "シフト表",
        "reading": "シフトひょう",
        "vi": "bảng phân ca làm việc",
        "ex": "毎月《まいつき》 25日《にじゅうごにち》に 来月《らいげつ》の シフト表《ひょう》が 貼《は》られます。",
        "exVi": "Ngày 25 hàng tháng bảng phân ca tháng sau sẽ được dán lên.",
        "layer": "core"
      },
      {
        "id": "l9v-exp-4",
        "isExpanded": true,
        "jp": "昇給",
        "reading": "しょうきゅう",
        "vi": "việc tăng lương",
        "ex": "半年《はんとし》 続《つづ》けて 仕事《しごと》に 慣《な》れたので 昇給《しょうきゅう》しました。",
        "exVi": "Làm được nửa năm quen việc rồi nên tôi được tăng lương giờ.",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l9-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l9v-忙しい",
        "jp": "忙しい",
        "reading": "いそがしい",
        "vi": "Bận rộn",
        "ex": "土日《どにち》の 夕方《ゆうがた》は ファミレスが とても 忙《いそが》しくなります。",
        "exVi": "Chiều tối cuối tuần nhà hàng gia đình rất bận rộn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l9v-暇な",
        "jp": "暇な",
        "reading": "ひまな",
        "vi": "rảnh rỗi / vắng khách",
        "ex": "雨《あめ》の 日《ひ》は 店《みせ》が 少《すこ》し 暇《ひま》です。",
        "exVi": "Ngày mưa cửa hàng hơi vắng khách.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-大変な",
        "jp": "大変な",
        "reading": "たいへんな",
        "vi": "vất vả / khó khăn",
        "ex": "最初《さいしょ》は 覚《おぼ》えることが 多《おお》くて 大変《たいへん》です。",
        "exVi": "Lúc đầu nhiều thứ phải nhớ nên hơi vất vả.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "品出《しなだ》しや 袋詰《ふくろづ》めは 慣《な》れれば 簡単《かんたん》に できる 仕事《しごと》です。",
        "exVi": "Bày hàng lên kệ hay đóng gói túi quen rồi thì làm rất đơn giản.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-難しい",
        "jp": "難しい",
        "reading": "むずかしい",
        "vi": "Khó",
        "ex": "敬語《けいご》で お客《きゃく》さんの クレームに 対応《たいおう》するのは まだ 難《むずか》しいです。",
        "exVi": "Dùng kính ngữ giải quyết phàn nàn của khách đối với tôi vẫn còn khó.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l9v-必要な",
        "jp": "必要な",
        "reading": "ひつよう",
        "vi": "cần thiết / sự cần thiết",
        "ex": "アルバイトの 面接《めんせつ》には 顔《かお》写真《しゃしん》つき 履歴書《りれきしょ》と 筆記《ひっき》用具《ようぐ》が 必要《ひつよう》です。",
        "exVi": "Đi phỏng vấn làm thêm cần mang sơ yếu lý lịch có ảnh và bút viết.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-大切な",
        "jp": "大切な",
        "reading": "たいせつな",
        "vi": "quan trọng",
        "ex": "職場《しょくば》では「報《ほう》・連《れん》・相《そう》」と 時間《じかん》を 守《まも》ることが とても 大切《たいせつ》です。",
        "exVi": "Ở chỗ làm việc, báo-liên-thảo và đúng giờ là điều rất quan trọng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-危険な",
        "jp": "危険な",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "夜《よる》遅《おそ》くの 自転車《じてんしゃ》通勤《つうきん》は 視界《しかい》が 悪《わる》くて 危険《きけん》ですから 気《き》をつけます。",
        "exVi": "Đạp xe đi làm về khuya tầm nhìn kém khá nguy hiểm nên phải cẩn thận.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-正確な",
        "jp": "正確な",
        "reading": "せいかくな",
        "vi": "chính xác",
        "ex": "レジの お金《かね》の 計算《けいさん》は 一円《いちえん》も 間《ま》違《ちが》えないように 正確《せいかく》に 行《おこな》います。",
        "exVi": "Kiểm tiền quầy thu ngân phải chính xác từng đồng yên không được nhầm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-早い",
        "jp": "早い",
        "reading": "はやい",
        "vi": "Sớm; nhanh",
        "ex": "早番《はやばん》の シフトは 朝《あさ》 6時《ろくじ》 出勤《しゅっきん》なので 起きるのが 早《はや》いです。",
        "exVi": "Ca sáng vào làm lúc 6 giờ nên phải thức dậy rất sớm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l9v-遅い",
        "jp": "遅い",
        "reading": "おそい",
        "vi": "Muộn; chậm",
        "ex": "夜勤《やきん》や 遅番《おそばん》は 帰《かえ》りが 遅《おそ》くなるので 終電《しゅうでん》に 注意《ちゅうい》します。",
        "exVi": "Ca đêm hoặc ca muộn về trễ nên cần để ý chuyến tàu cuối.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l9v-強い",
        "jp": "強い",
        "reading": "つよい",
        "vi": "mạnh / nặng (cơn đau)",
        "ex": "この 店《みせ》の スタッフは チームワークが 強《つよ》くて 働《はたら》きやすいです。",
        "exVi": "Nhân viên tiệm này tinh thần đồng đội gắn kết rất dễ làm việc cùng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l9v-弱い",
        "jp": "弱い",
        "reading": "よわい",
        "vi": "yếu",
        "ex": "電話《でんわ》の 聞き取《ききと》りが まだ 弱《よわ》いので 先輩《せんぱい》に 確認《かくにん》してもらいます。",
        "exVi": "Nghe điện thoại tiếng Nhật tôi vẫn còn yếu nên nhờ anh/chị khóa trên kiểm tra giúp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l9v-元気な",
        "jp": "元気な",
        "reading": "げんき",
        "vi": "Khỏe, năng động",
        "ex": "朝《あさ》 出勤《しゅっきん》したら「おはようございます！」と 元気《げんき》な 声《こえ》で 挨拶《あいさつ》します。",
        "exVi": "Sáng vào ca tôi chào thật to khỏe ‘Chào buổi sáng ạ!’.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l9v-健康な",
        "jp": "健康な",
        "reading": "けんこうな",
        "vi": "khỏe mạnh / tốt cho sức khỏe",
        "ex": "飲食《いんしょく》バイトでは 健康《けんこう》な 状態《じょうたい》で 働《はたら》くことが 決《き》まりです。",
        "exVi": "Làm thêm ngành ăn uống quy định phải bảo đảm sức khỏe tốt khi đi làm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      }
    ]
  },
  {
    "id": "l9-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l9v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "お客様《きゃくさま》に 呼《よ》ばれたら「はい、すぐ 伺《うかが》います」と 返事《へんじ》します。",
        "exVi": "Khi khách gọi tôi đáp ngay ‘Vâng, tôi ra ngay ạ’.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-必ず",
        "jp": "必ず",
        "reading": "かならず",
        "vi": "nhất định / chắc chắn",
        "ex": "休《やす》んだり 遅刻《ちこく》しそうなときは 始業《しぎょう》前《まえ》に 必《かなら》ず 店長《てんちょう》へ 電話《でんわ》します。",
        "exVi": "Khi nghỉ hay sắp đi muộn nhất định phải gọi báo quản lý trước giờ vào ca.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "夏休《なつやす》み中《ちゅう》は ほぼ 毎日《まいにち》 5時間《ごじかん》ずつ シフトに 入《はい》りました。",
        "exVi": "Trong kỳ nghỉ hè hầu như ngày nào tôi cũng nhận ca làm 5 tiếng.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "まかないで 時々《ときどき》、店長《てんちょう》が 作《つく》ってくれる カレーが 楽《たの》しみです。",
        "exVi": "Thỉnh thoảng bữa cơm nhân viên có món cà ri do quản lý nấu ngon lắm.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / rõ",
        "ex": "新《あたら》しい メニューの 作り《つくり》方《かた》を よく 復習《ふくしゅう》してから 仕事《しごと》に 入《はい》ります。",
        "exVi": "Tôi xem kỹ lại cách làm món mới rồi mới bắt đầu vào ca.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "最初の《さいしょの》 1週間《いっしゅうかん》は 緊張《きんちょう》して 少《すこ》し ミスを してしまいました。",
        "exVi": "Tuần đầu tiên hơi căng thẳng nên tôi làm nhầm một chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "繁忙期《はんぼうき》は 注文《ちゅうもん》が たくさん 入《はい》るので 先輩《せんぱい》と 協力《きょうりょく》します。",
        "exVi": "Mùa cao điểm đơn đặt vào rất nhiều nên phối hợp cùng anh chị làm trước.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "聞き取《ききと》れなかったときは 焦《あせ》らず ゆっくり 復唱《ふくしょう》して 確認《かくにん》します。",
        "exVi": "Khi nghe chưa rõ thì bình tĩnh nhắc lại chậm rãi để xác nhận.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "着替《きが》えと 引き継《つ》ぎを 済《す》ませるため 早《はや》く 職場《しょくば》に 入《はい》ります。",
        "exVi": "Tôi đến chỗ làm sớm để thay đồng phục và nhận bàn giao ca.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "今月《こんげつ》の バイト代《だい》は 25日《にじゅうごにち》に もう 振《ふ》り込《こ》まれました。",
        "exVi": "Lương làm thêm tháng này đã được chuyển khoản hôm 25 rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l9v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "面接《めんせつ》の 結果《けっか》は まだ 電話《でんわ》が 来《き》ていません。",
        "exVi": "Kết quả phỏng vấn vẫn chưa thấy gọi điện báo.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l9-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l9v-シフトを変更したいです",
        "jp": "シフトを変更したいです",
        "reading": "シフトをへんこうしたいです",
        "vi": "tôi muốn đổi ca làm",
        "ex": "来週《らいしゅう》の テストのため、シフトを 変更《へんこう》したいです。",
        "exVi": "Vì tuần sau có kiểm tra nên tôi muốn đổi ca làm.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-遅れます",
        "jp": "遅れます",
        "reading": "おくれます",
        "vi": "tôi sẽ đến muộn",
        "ex": "すみません、電車《でんしゃ》が 止《と》まって 十分《じゅっぷん》 遅《おく》れます。",
        "exVi": "Xin lỗi, tàu dừng nên em sẽ đến muộn 10 phút.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-休みたいです",
        "jp": "休みたいです",
        "reading": "やすみたいです",
        "vi": "tôi muốn xin nghỉ",
        "ex": "熱《ねつ》が あるので 今日《きょう》は 休《やす》みたいです。",
        "exVi": "Em bị sốt nên hôm nay xin nghỉ ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-やり方が分かりません",
        "jp": "やり方が分かりません",
        "reading": "やりかたがわかりません",
        "vi": "tôi chưa biết cách làm",
        "ex": "すみません、この 機械《きかい》の やり方《かた》が 分《わ》かりません。",
        "exVi": "Xin lỗi, em chưa biết cách dùng máy này.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-もう一度教えてください",
        "jp": "もう一度教えてください",
        "reading": "もういちどおしえてください",
        "vi": "làm ơn chỉ lại giúp tôi một lần nữa",
        "ex": "すみません、もう一度《いちど》 教《おし》えてください。",
        "exVi": "Xin lỗi, anh/chị chỉ lại giúp em một lần nữa ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-ミスをしてすみません",
        "jp": "ミスをしてすみません",
        "reading": "ミスをしてすみません",
        "vi": "xin lỗi vì đã làm sai",
        "ex": "店長《てんちょう》、レジで ミスを して すみません。",
        "exVi": "Cửa hàng trưởng ơi, em xin lỗi vì đã làm nhầm ở quầy.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-給料日はいつですか",
        "jp": "給料日はいつですか",
        "reading": "きゅうりょうびはいつですか",
        "vi": "ngày trả lương là khi nào ạ",
        "ex": "この 店《みせ》の 給料日《きゅうりょうび》は 毎月《まいつき》 何日《なんにち》ですか。",
        "exVi": "Ngày trả lương của quán là mùng mấy hằng tháng ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-面接をお願いします",
        "jp": "面接をお願いします",
        "reading": "めんせつをおねがいします",
        "vi": "xin phép phỏng vấn / nhờ anh chị phỏng vấn",
        "ex": "本日《ほんじつ》 アルバイトの 面接《めんせつ》を お願《ねが》いします。",
        "exVi": "Hôm nay em đến xin phỏng vấn việc làm thêm ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l9v-お疲れ様です",
        "jp": "お疲れ様です",
        "reading": "おつかれさまです",
        "vi": "cảm ơn anh/chị đã vất vả (chào tại nơi làm)",
        "ex": "「店長《てんちょう》、お疲《つか》れ様《さま》です。」",
        "exVi": "Em chào cửa hàng trưởng ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l9v-よろしくお願いします",
        "jp": "よろしくお願いします",
        "reading": "よろしくおねがいします",
        "vi": "rất mong được giúp đỡ",
        "ex": "「今日《きょう》から 働《はたら》きます。よろしく お願《ねが》いします。」",
        "exVi": "Từ hôm nay em bắt đầu làm, rất mong được giúp đỡ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l9v-気をつけてください",
        "jp": "気をつけてください",
        "reading": "きをつけてください",
        "vi": "hãy cẩn thận nhé",
        "ex": "「雨《あめ》ですから 帰《かえ》りは 気《き》をつけてください。」",
        "exVi": "Trời mưa nên lúc về cẩn thận nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l9v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "シフトが 終《お》わったら「お先《さき》に 失礼《しつれい》します。今日《きょう》も ありがとうございました」と 挨拶《あいさつ》します。",
        "exVi": "Hết ca tôi chào mọi người ‘Em xin phép về trước, hôm nay cảm ơn anh chị ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l9v-また明日",
        "jp": "また明日",
        "reading": "またあした",
        "vi": "hẹn gặp lại ngày mai",
        "ex": "「お先《さき》に 失礼《しつれい》します。また 明日《あした》。」",
        "exVi": "Em xin phép về trước, hẹn gặp lại ngày mai.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l9-exp-phr-1",
        "jp": "シフトを代わってもらえますか",
        "reading": "シフトをかわってもらえますか",
        "vi": "Bạn đổi ca giúp mình được không?",
        "ex": "試験《しけん》が あるので、土曜日《どようび》の シフトを 代《か》わってもらえますか。",
        "exVi": "Vì có kỳ thi nên bạn đổi giúp mình ca thứ Bảy được không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l9-exp-phr-2",
        "jp": "お疲れ様でした、お先に失礼します",
        "reading": "おつかれさまでした、おさきにしつれいします",
        "vi": "Mọi người vất vả rồi, tôi xin phép về trước.",
        "ex": "仕事《しごと》が 終《お》わったら「お先《さき》に 失礼《しつれい》します」と 挨拶《あいさつ》します。",
        "exVi": "Xong ca thì chào 'Tôi xin phép về trước'.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l9-exp-phr-3",
        "jp": "少し遅れてしまいます",
        "reading": "すこしおくれてしまいます",
        "vi": "Tôi sẽ đến muộn một chút mất rồi.",
        "ex": "電車《でんしゃ》が 止《と》まったので、十分《じゅっぷん》ほど 遅《おく》れてしまいます。",
        "exVi": "Vì tàu dừng nên tôi sẽ đến trễ khoảng 10 phút.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l9v-exp-5",
        "isExpanded": true,
        "jp": "来週のシフトを提出します",
        "reading": "らいしゅうのシフトをていしゅつします",
        "vi": "Tôi xin nộp lịch đăng ký ca tuần sau ạ",
        "ex": "金曜日《きんようび》までに「来週《らいしゅう》の シフトを 提出《ていしゅつ》します」と 連絡《れんらく》します。",
        "exVi": "Trước thứ Sáu tôi nhắn gửi lịch đăng ký ca tuần tới.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l9-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l9v-kyuujin",
        "jp": "求人",
        "reading": "きゅうじん",
        "vi": "tin tuyển dụng / tuyển người",
        "ex": "求人《きゅうじん》の 紙《かみ》を 読《よ》みます。",
        "exVi": "Tôi đọc tờ tin tuyển dụng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-boshuu",
        "jp": "募集",
        "reading": "ぼしゅう",
        "vi": "việc tuyển dụng / đang tuyển",
        "ex": "この 店《みせ》は アルバイトを 募集《ぼしゅう》しています。",
        "exVi": "Cửa hàng này đang tuyển nhân viên làm thêm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-kibou",
        "jp": "希望",
        "reading": "きぼう",
        "vi": "nguyện vọng / mong muốn (ca làm, ngày làm)",
        "ex": "希望《きぼう》の シフトを 店長《てんちょう》に 言《い》います。",
        "exVi": "Tôi nói ca làm mong muốn với quản lý.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-hayaban",
        "jp": "早番",
        "reading": "はやばん",
        "vi": "ca sớm",
        "ex": "早番《はやばん》は 九時《くじ》から 一時《いちじ》までです。",
        "exVi": "Ca sớm từ 9 giờ đến 1 giờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-osoban",
        "jp": "遅番",
        "reading": "おそばん",
        "vi": "ca muộn / ca tối",
        "ex": "遅番《おそばん》は 五時《ごじ》から 九時《くじ》までです。",
        "exVi": "Ca muộn từ 5 giờ đến 9 giờ tối.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-koutai",
        "jp": "交代",
        "reading": "こうたい",
        "vi": "việc đổi ca / thay ca",
        "ex": "ハナさんと 交代《こうたい》します。",
        "exVi": "Tôi đổi ca với Hana.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-heijitsu",
        "jp": "平日",
        "reading": "へいじつ",
        "vi": "ngày thường (thứ 2–6)",
        "ex": "平日《へいじつ》は 学校《がっこう》へ 行《い》きます。",
        "exVi": "Ngày thường tôi đi học.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-shuumatsu",
        "jp": "週末",
        "reading": "しゅうまつ",
        "vi": "cuối tuần",
        "ex": "週末《しゅうまつ》も 働《はたら》くことが できます。",
        "exVi": "Cuối tuần tôi cũng có thể làm việc.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-gekkyuu",
        "jp": "月給",
        "reading": "げっきゅう",
        "vi": "lương theo tháng",
        "ex": "月給《げっきゅう》は 五万二千八百円《ごまんにせんはっぴゃくえん》ぐらいです。",
        "exVi": "Lương tháng khoảng 52.800 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-kyuuryoubi",
        "jp": "給料日",
        "reading": "きゅうりょうび",
        "vi": "ngày trả lương",
        "ex": "給料日《きゅうりょうび》は 二十五日《にじゅうごにち》です。",
        "exVi": "Ngày trả lương là ngày 25.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-teate",
        "jp": "手当",
        "reading": "てあて",
        "vi": "phụ cấp (tăng ca, ca đêm...)",
        "ex": "22時《にじゅうにじ》 以降《いこう》の 深夜《しんや》 シフトには 深夜《しんや》 手当《てあて》が 付《つ》きます。",
        "exVi": "Ca đêm sau 22 giờ sẽ được cộng thêm phụ cấp làm đêm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-genkin",
        "jp": "現金",
        "reading": "げんきん",
        "vi": "tiền mặt",
        "ex": "現金《げんきん》では 払《はら》いません。",
        "exVi": "Không trả bằng tiền mặt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-manual",
        "jp": "マニュアル",
        "reading": "マニュアル",
        "vi": "sổ tay hướng dẫn công việc",
        "ex": "働《はたら》く 前《まえ》に マニュアルを 読《よ》みます。",
        "exVi": "Trước khi làm, tôi đọc sổ tay hướng dẫn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-yasumi",
        "jp": "休み",
        "reading": "やすみ",
        "vi": "ngày nghỉ / việc nghỉ",
        "ex": "水曜日《すいようび》は 休《やす》みが ほしいです。",
        "exVi": "Thứ Tư tôi muốn nghỉ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-kekkin",
        "jp": "欠勤",
        "reading": "けっきん",
        "vi": "vắng làm (nghỉ làm hôm đó)",
        "ex": "欠勤《けっきん》の 前《まえ》に 連絡《れんらく》しなければなりません。",
        "exVi": "Trước khi vắng làm, phải liên lạc báo trước.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-kawari",
        "jp": "代わり",
        "reading": "かわり",
        "vi": "người thay ca / sự thay thế",
        "ex": "代《か》わりの 人《ひと》は ハナさんです。",
        "exVi": "Người thay ca là Hana.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-riyuu",
        "jp": "理由",
        "reading": "りゆう",
        "vi": "lý do",
        "ex": "休《やす》みの 理由《りゆう》は 試験《しけん》です。",
        "exVi": "Lý do xin nghỉ là kỳ thi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-yotei",
        "jp": "予定",
        "reading": "よてい",
        "vi": "dự định / lịch đã định",
        "ex": "来週《らいしゅう》から 働《はたら》く 予定《よてい》です。",
        "exVi": "Tôi dự định bắt đầu làm từ tuần sau.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-tsugou",
        "jp": "都合",
        "reading": "つごう",
        "vi": "hoàn cảnh / sự thuận tiện cá nhân",
        "ex": "都合《つごう》が 悪《わる》い 日《ひ》は 言《い》ってください。",
        "exVi": "Ngày nào không tiện, hãy nói cho tôi biết.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-muri",
        "jp": "無理",
        "reading": "むり",
        "vi": "không thể / quá sức",
        "ex": "試験《しけん》の 日《ひ》は 無理《むり》です。",
        "exVi": "Ngày thi thì tôi không làm được.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l9v-kyuu",
        "jp": "急",
        "reading": "きゅう",
        "vi": "gấp / đột xuất",
        "ex": "急《きゅう》な 休《やす》みは 電話《でんわ》で 連絡《れんらく》します。",
        "exVi": "Nghỉ đột xuất thì liên lạc bằng điện thoại.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l9v-onegai",
        "jp": "お願い",
        "reading": "おねがい",
        "vi": "lời nhờ vả",
        "ex": "交代《こうたい》の お願《ねが》いが あります。",
        "exVi": "Tôi có một lời nhờ về việc đổi ca.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l9vb-hataraku",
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
    "id": "l9vb-休む",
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
    "id": "l9vb-遅れる",
    "jp": "遅れる",
    "reading": "おくれる",
    "group": "II",
    "vi": "bị trễ / muộn",
    "masu": "遅れます",
    "te": "遅れて",
    "particle": "[Giờ / buổi] に 遅れる",
    "structure": "[Việc] に 遅れます",
    "usage": "Tự động từ nhóm II: chuyến tàu bị trễ hoặc bản thân đến muộn.",
    "ex": "電車《でんしゃ》が 十分《じゅっぷん》 遅《おく》れました。",
    "exVi": "Tàu điện đã bị trễ 10 phút.",
    "useCases": [
      {
        "label": "Xin lỗi vì đến muộn",
        "phrase": "遅れてすみません",
        "meaning": "Câu báo khi vào lớp hay đi làm trễ.",
        "ex": "すみません、道《みち》に 迷《まよ》って 遅《おく》れました。",
        "exVi": "Xin lỗi, tôi bị lạc đường nên đến muộn."
      },
      {
        "label": "Báo trễ ca làm",
        "phrase": "シフトに遅れる",
        "meaning": "Gọi báo trước cho quản lý khi trễ.",
        "ex": "アルバイトに 遅《おく》れる ときは すぐ 連絡《れんらく》します。",
        "exVi": "Khi trễ giờ làm thêm tôi liên lạc báo ngay."
      },
      {
        "label": "Tàu bị chậm chuyến",
        "phrase": "台風で遅れる",
        "meaning": "Giải thích nguyên nhân tàu chạy chậm.",
        "ex": "事故《じこ》の ため 電車《でんしゃ》が 遅《おく》れています。",
        "exVi": "Do sự cố nên tàu điện đang bị chậm."
      }
    ]
  },
  {
    "id": "l9vb-連絡する",
    "jp": "連絡する",
    "reading": "れんらくする",
    "group": "III",
    "vi": "liên lạc / báo tin",
    "masu": "連絡します",
    "te": "連絡して",
    "particle": "[Ai] に 連絡する",
    "structure": "[Ai] に 連絡します",
    "usage": "Gọi điện hoặc nhắn tin cho người nhận (đi với に).",
    "ex": "休《やす》む ときは 必《かなら》ず 店長《てんちょう》に 連絡《れんらく》します。",
    "exVi": "Khi nghỉ làm nhất định phải liên lạc cho quản lý.",
    "useCases": [
      {
        "label": "Báo nghỉ / báo trễ làm",
        "phrase": "遅れると連絡する",
        "meaning": "Báo sớm nhất có thể khi gặp sự cố.",
        "ex": "電車《でんしゃ》が 遅《おく》れているので 店《みせ》に 電話《でんわ》で 連絡《れんらく》しました。",
        "exVi": "Tàu bị trễ nên tôi đã gọi điện báo cho cửa hàng."
      },
      {
        "label": "Liên hệ khi có sự cố",
        "phrase": "管理会社に連絡する",
        "meaning": "Gọi ban quản lý, ngân hàng hay tổng đài.",
        "ex": "カードを なくしたら すぐ 銀行《ぎんこう》へ 連絡《れんらく》してください。",
        "exVi": "Nếu mất thẻ hãy liên lạc ngay với ngân hàng."
      },
      {
        "label": "Báo lịch hẹn cho bạn",
        "phrase": "友達に連絡する",
        "meaning": "Nhắn tin xác nhận thời gian địa điểm.",
        "ex": "集合《しゅうごう》 時間《じかん》が 決《き》まったら グループに 連絡《れんらく》します。",
        "exVi": "Chốt giờ tập trung xong tôi sẽ báo vào nhóm."
      }
    ]
  },
  {
    "id": "l9vb-教える",
    "jp": "教える",
    "reading": "おしえる",
    "group": "II",
    "vi": "dạy / chỉ bảo",
    "masu": "教えます",
    "te": "教えて",
    "particle": "[Ai] に [Cái gì] を 教える",
    "structure": "[Ai] に [Điều gì] を 教えます",
    "usage": "Chỉ dẫn cách làm việc, đường đi hay kiến thức cho ai.",
    "ex": "先輩《せんぱい》が 仕事《しごと》の やり方《かた》を 教《おし》えてくれます。",
    "exVi": "Anh chị đi trước chỉ cho tôi cách làm việc.",
    "useCases": [
      {
        "label": "Nhờ hướng dẫn lại",
        "phrase": "もう一度教えてください",
        "meaning": "Hỏi lịch sự khi chưa nắm rõ thao tác.",
        "ex": "すみません、レジの 操作《そうさ》を もう一度《いちど》 教《おし》えてください。",
        "exVi": "Xin lỗi, chỉ lại giúp em thao tác máy thu ngân một lần nữa ạ."
      },
      {
        "label": "Chỉ đường / thông tin",
        "phrase": "道を教える",
        "meaning": "Hướng dẫn địa điểm cho người hỏi.",
        "ex": "駅《えき》への 行き方《かた》を 親切《しんせつ》に 教《おし》えてもらいました。",
        "exVi": "Tôi được chỉ đường ra ga rất tận tình."
      },
      {
        "label": "Dạy tiếng Việt / văn hóa",
        "phrase": "文化を教える",
        "meaning": "Trao đổi văn hóa ngôn ngữ với bạn Nhật.",
        "ex": "日本《にほん》の 友達《ともだち》に ベトナム語《ご》を 教《おし》えています。",
        "exVi": "Tôi đang dạy tiếng Việt cho bạn người Nhật."
      }
    ]
  },
  {
    "id": "l9vb-習う",
    "jp": "習う",
    "reading": "ならう",
    "group": "I",
    "vi": "học (từ ai)",
    "masu": "習います",
    "te": "習って",
    "particle": "[Ai] に / から [Môn] を 習う",
    "structure": "[Ai] に [Cái gì] を 習います",
    "usage": "Tiếp thu kỹ năng hay kiến thức từ người dạy.",
    "ex": "研修《けんしゅう》で 接客《せっきゃく》の 敬語《けいご》を 習《なら》いました。",
    "exVi": "Trong buổi đào tạo tôi đã học kính ngữ tiếp khách.",
    "useCases": [
      {
        "label": "Học quy trình công việc",
        "phrase": "店長に習う",
        "meaning": "Học kỹ năng làm việc từ quản lý/đồng nghiệp.",
        "ex": "最初《さいしょ》の 一週間《いっしゅうかん》は 先輩《せんぱい》に ついて 仕事《しごと》を 習《なら》います。",
        "exVi": "Tuần đầu tiên tôi theo học việc từ anh chị đi trước."
      },
      {
        "label": "Học ngoại ngữ / kỹ năng",
        "phrase": "日本語を習う",
        "meaning": "Học kiến thức mới ở trường hoặc lớp học.",
        "ex": "日本《にほん》へ 来《く》る 前《まえ》に ベトナムで 日本語《にほんご》を 習《なら》いました。",
        "exVi": "Trước khi sang Nhật tôi đã học tiếng Nhật ở Việt Nam."
      },
      {
        "label": "Học nấu ăn / văn hóa",
        "phrase": "料理を習う",
        "meaning": "Học cách làm món ăn hay nghệ thuật.",
        "ex": "日本《にほん》の 人《ひと》に 味噌汁《みそしる》の 作《つく》り方《かた》を 習《なら》いました。",
        "exVi": "Tôi đã học cách nấu súp miso từ người Nhật."
      }
    ]
  },
  {
    "id": "l9vb-覚える",
    "jp": "覚える",
    "reading": "おぼえる",
    "group": "II",
    "vi": "nhớ / thuộc lòng",
    "masu": "覚えます",
    "te": "覚えて",
    "particle": "[Từ / việc] を 覚える",
    "structure": "[Cái gì] を 覚えます",
    "usage": "Nạp thông tin mới vào trí nhớ (khác 思い出す là nhớ lại chuyện cũ).",
    "ex": "一週間《いっしゅうかん》で メニューの 名前《なまえ》を 全部《ぜんぶ》 覚《おぼ》えました。",
    "exVi": "Trong 1 tuần tôi đã thuộc hết tên thực đơn.",
    "useCases": [
      {
        "label": "Ghi nhớ quy trình làm việc",
        "phrase": "やり方を覚える",
        "meaning": "Thuộc thao tác máy móc, chào hỏi ở chỗ làm.",
        "ex": "メモを 取《と》りながら 仕事《しごと》の ルールを 覚《おぼ》えます。",
        "exVi": "Vừa ghi chép vừa nhớ quy định công việc."
      },
      {
        "label": "Thuộc từ mới / Kanji",
        "phrase": "単語を覚える",
        "meaning": "Học thuộc mặt chữ và cách đọc.",
        "ex": "毎日《まいにち》 十個《じゅっこ》ずつ 新《あたら》しい 漢字《かんじ》を 覚《おぼ》えています。",
        "exVi": "Mỗi ngày tôi học thuộc 10 chữ Kanji mới."
      },
      {
        "label": "Nhớ số điện thoại / mật khẩu",
        "phrase": "暗証番号を覚える",
        "meaning": "Ghi nhớ mã số cá nhân thật kỹ.",
        "ex": "暗証番号《あんしょうばんごう》は 紙《かみ》に 書《か》かず 頭《あたま》で 覚《おぼ》えておきます。",
        "exVi": "Mã PIN không viết ra giấy mà ghi nhớ sẵn trong đầu."
      }
    ]
  },
  {
    "id": "l9vb-忘れる",
    "jp": "忘れる",
    "reading": "わすれる",
    "group": "II",
    "vi": "quên",
    "masu": "忘れます",
    "te": "忘れて",
    "particle": "[Đồ / mã số / việc] を 忘れる",
    "structure": "[Cái gì] を 忘れました",
    "usage": "Quên đồ, quên mã PIN hoặc quên làm việc cần làm.",
    "ex": "キャッシュカードの 暗証番号《あんしょうばんごう》を 忘《わす》れてしまいました。",
    "exVi": "Tôi lỡ quên mất mã PIN thẻ ATM rồi.",
    "useCases": [
      {
        "label": "Quên mang giấy tờ / đồ",
        "phrase": "保険証を忘れる",
        "meaning": "Báo với quầy tiếp nhận khi không mang theo.",
        "ex": "すみません、今日《きょう》 診察券《しんさつけん》を 忘《わす》れました。",
        "exVi": "Xin lỗi, hôm nay tôi quên mang thẻ khám bệnh."
      },
      {
        "label": "Nhắc không được quên",
        "phrase": "忘れないようにメモする",
        "meaning": "Viết lại hoặc dặn bản thân nhớ kỹ.",
        "ex": "ゴミの 日《ひ》を 忘《わす》れないように カレンダーに 書《か》きます。",
        "exVi": "Ghi lên lịch để không quên ngày đổ rác."
      },
      {
        "label": "Để quên đồ trên tàu",
        "phrase": "電車に荷物を忘れる",
        "meaning": "Bỏ sót đồ dùng ở nơi công cộng.",
        "ex": "傘《かさ》を 電車《でんしゃ》の 中《なか》に 忘《わす》れてしまいました。",
        "exVi": "Tôi để quên ô trên tàu mất rồi."
      }
    ]
  },
  {
    "id": "l9vb-注意する",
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
    "id": "l9vb-謝る",
    "jp": "謝る",
    "reading": "あやまる",
    "group": "I",
    "vi": "xin lỗi",
    "masu": "謝ります",
    "te": "謝って",
    "particle": "[Ai] に 謝る",
    "structure": "[Ai] に 謝ります",
    "usage": "Xin lỗi ai đó khi mắc sai sót (người nhận lời xin lỗi dùng に).",
    "ex": "ミスを したときは すぐ 店長《てんちょう》と お客《きゃく》さんに 謝《あやま》ります。",
    "exVi": "Khi mắc lỗi phải xin lỗi quản lý và khách hàng ngay.",
    "useCases": [
      {
        "label": "Xin lỗi khi làm sai ở chỗ làm",
        "phrase": "すぐ謝る",
        "meaning": "Thái độ trung thực và lịch sự khi làm dịch vụ.",
        "ex": "お釣《つ》りを 間違《まちが》えて 丁寧《ていねい》に 謝《あやま》りました。",
        "exVi": "Tính nhầm tiền thừa nên tôi đã xin lỗi lịch sự."
      },
      {
        "label": "Xin lỗi hàng xóm khi làm ồn",
        "phrase": "近所の人に謝る",
        "meaning": "Giữ hòa khí trong khu dân cư.",
        "ex": "昨夜《さくや》の 音《おと》について 隣《となり》の 人《ひと》に 謝《あやま》りました。",
        "exVi": "Tôi đã xin lỗi hàng xóm về tiếng ồn tối qua."
      },
      {
        "label": "Xin lỗi vì trễ hẹn",
        "phrase": "遅れて謝る",
        "meaning": "Nói lời xin lỗi thành khẩn khi đến muộn.",
        "ex": "約束《やくそく》に 遅《おく》れて 友達《ともだち》に 謝《あやま》りました。",
        "exVi": "Đến trễ hẹn nên tôi đã xin lỗi bạn."
      }
    ]
  },
  {
    "id": "l9vb-挨拶する",
    "jp": "挨拶する",
    "reading": "あいさつする",
    "group": "III",
    "vi": "chào hỏi",
    "masu": "挨拶します",
    "te": "挨拶して",
    "particle": "[Ai] に 挨拶する",
    "structure": "[Ai] に 挨拶します",
    "usage": "Chào đồng nghiệp, thầy cô, khách hàng hoặc chào hàng xóm khi mới chuyển tới.",
    "ex": "職場《しょくば》に 入《はい》ったら みんなに 「おはようございます」と 挨拶《あいさつ》します。",
    "exVi": "Vào nơi làm việc thì chào mọi người 'Chào buổi sáng'.",
    "useCases": [
      {
        "label": "Chào hỏi nơi làm thêm",
        "phrase": "元気よく挨拶する",
        "meaning": "Chào to rõ tạo ấn tượng tốt.",
        "ex": "「いらっしゃいませ」と 笑顔《えがお》で 挨拶《あいさつ》します。",
        "exVi": "Chào 'Xin kính chào quý khách' với nụ cười tươi."
      },
      {
        "label": "Chào hàng xóm khi chuyển nhà",
        "phrase": "近所に挨拶する",
        "meaning": "Mang chút quà nhỏ sang chào khi mới dọn đến.",
        "ex": "引《ひ》っ越《こ》した 日《ひ》に 大家《おおや》さんと 隣《となり》の 人《ひと》に 挨拶《あいさつ》しました。",
        "exVi": "Ngày chuyển nhà tôi sang chào chủ nhà và hàng xóm."
      },
      {
        "label": "Chào lúc ra về",
        "phrase": "帰る前に挨拶する",
        "meaning": "Nói lời tạm biệt lịch sự trước khi kết thúc ca.",
        "ex": "「お先《さき》に 失礼《しつれい》します」と 挨拶《あいさつ》して 帰《かえ》ります。",
        "exVi": "Chào 'Em xin phép về trước' rồi ra về."
      }
    ]
  },
  {
    "id": "l9vb-接客する",
    "jp": "接客する",
    "reading": "せっきゃくする",
    "group": "III",
    "vi": "tiếp khách / phục vụ khách",
    "masu": "接客します",
    "te": "接客して",
    "particle": "[Khách hàng] を / に 接客する",
    "structure": "笑顔で 接客します",
    "usage": "Đón tiếp, tư vấn và phục vụ khách tại cửa hàng hoặc nhà hàng.",
    "ex": "アルバイトでは いつも 丁寧《ていねい》な 言葉《ことば》で 接客《せっきゃく》します。",
    "exVi": "Khi làm thêm tôi luôn tiếp khách bằng lời lẽ lịch sự.",
    "useCases": [
      {
        "label": "Chú ý thái độ phục vụ",
        "phrase": "笑顔で接客する",
        "meaning": "Giữ thái độ niềm nở, thân thiện với khách.",
        "ex": "忙《いそが》しい ときでも 笑顔《えがお》で 接客《せっきゃく》するようにしています。",
        "exVi": "Dù bận tôi cũng cố gắng mỉm cười phục vụ khách."
      },
      {
        "label": "Tiếp khách bằng tiếng Nhật",
        "phrase": "日本語で接客する",
        "meaning": "Cơ hội thực hành giao tiếp thực tế.",
        "ex": "毎日《まいにち》 接客《せっきゃく》する うちに 日本語《にほんご》に 慣《な》れました。",
        "exVi": "Nhờ tiếp khách mỗi ngày mà tôi quen dần với tiếng Nhật."
      },
      {
        "label": "Hỗ trợ khách tìm đồ",
        "phrase": "お客様の質問に答えて接客する",
        "meaning": "Chỉ dẫn sản phẩm cho khách hàng.",
        "ex": "外国《がいこく》の お客《きゃく》さんにも 親切《しんせつ》に 接客《せっきゃく》します。",
        "exVi": "Tôi cũng nhiệt tình phục vụ cả khách nước ngoài."
      }
    ]
  },
  {
    "id": "l9vb-掃除する",
    "jp": "掃除する",
    "reading": "そうじする",
    "group": "III",
    "vi": "dọn dẹp / lau chùi",
    "masu": "掃除します",
    "te": "掃除して",
    "particle": "[Nơi] を 掃除する",
    "structure": "[Phòng / nơi] を 掃除します",
    "usage": "Làm sạch phòng, nhà cửa hoặc nơi làm thêm (đi với を).",
    "ex": "週末《しゅうまつ》に 部屋《へや》と 台所《だいどころ》を 掃除《そうじ》します。",
    "exVi": "Cuối tuần tôi dọn dẹp phòng và nhà bếp.",
    "useCases": [
      {
        "label": "Dọn dẹp phòng ở",
        "phrase": "部屋を掃除する",
        "meaning": "Quét dọn, hút bụi giữ phòng sạch sẽ.",
        "ex": "お客《きゃく》さんが 来《く》る 前《まえ》に 玄関《げんかん》を 掃除《そうじ》しておきます。",
        "exVi": "Trước khi khách tới tôi dọn sẵn tiền sảnh."
      },
      {
        "label": "Làm vệ sinh ở chỗ làm",
        "phrase": "ホールを掃除する",
        "meaning": "Công việc lau dọn sàn/bàn tại nơi làm thêm.",
        "ex": "閉店《へいてん》の 後《あと》で 店《みせ》の 床《ゆか》を 掃除《そうじ》します。",
        "exVi": "Sau khi đóng cửa quán thì lau dọn sàn nhà."
      },
      {
        "label": "Tổng vệ sinh cuối năm",
        "phrase": "大掃除をする",
        "meaning": "Dọn dẹp toàn bộ nhà cửa.",
        "ex": "年末《ねんまつ》は 家族《かぞく》みんなで 大掃除《おおそうじ》を します。",
        "exVi": "Cuối năm cả nhà cùng nhau tổng vệ sinh."
      }
    ]
  },
  {
    "id": "l9vb-並べる",
    "jp": "並べる",
    "reading": "ならべる",
    "group": "II",
    "vi": "xếp / bày ra",
    "masu": "並べます",
    "te": "並べて",
    "particle": "[Hàng hóa / đĩa] を [Nơi] に 並べる",
    "structure": "[Vật] を 並べます",
    "usage": "Tha động từ nhóm II (khác 並ぶ tự động từ): tự tay xếp hàng lên kệ hoặc dọn bát đĩa.",
    "ex": "新《あたら》しい 商品《しょうひん》を 棚《たな》の 前《まえ》に 並《なら》べます。",
    "exVi": "Tôi xếp sản phẩm mới ra phía trước kệ.",
    "useCases": [
      {
        "label": "Bày hàng lên kệ (品出し)",
        "phrase": "棚に商品を並べる",
        "meaning": "Sắp xếp ngày hạn sử dụng mới ra sau, cũ ra trước.",
        "ex": "賞味期限《しょうみきげん》が 近《ちか》い 牛乳《ぎゅうにゅう》を 前《まえ》に 並《なら》べます。",
        "exVi": "Xếp sữa gần hết hạn lên phía trước."
      },
      {
        "label": "Bày bát đũa lên bàn",
        "phrase": "皿を並べる",
        "meaning": "Chuẩn bị bàn ăn trước bữa cơm.",
        "ex": "テーブルの 上《うえ》に お箸《はし》と お皿《さら》を 並《なら》べてください。",
        "exVi": "Hãy xếp đũa và đĩa lên bàn ăn."
      },
      {
        "label": "Xếp ghế ngồi",
        "phrase": "椅子を並べる",
        "meaning": "Sắp xếp bàn ghế ngay ngắn trong lớp/hội trường.",
        "ex": "発表《はっぴょう》の ために 椅子《いす》を 二十《にじゅう》 並《なら》べました。",
        "exVi": "Tôi đã xếp 20 cái ghế cho buổi thuyết trình."
      }
    ]
  },
  {
    "id": "l9vb-数える",
    "jp": "数える",
    "reading": "かぞえる",
    "group": "II",
    "vi": "đếm",
    "masu": "数えます",
    "te": "数えて",
    "particle": "[Tiền / hàng] を 数える",
    "structure": "[Cái gì] を 数えます",
    "usage": "Đếm tiền mặt, số lượng hàng hóa hoặc số người.",
    "ex": "閉店後《へいてんご》に レジの 現金《げんきん》を もう一度《いちど》 数《かぞ》えます。",
    "exVi": "Sau khi đóng cửa tôi đếm lại tiền mặt ở quầy.",
    "useCases": [
      {
        "label": "Kiểm kê hàng hóa",
        "phrase": "在庫を数える",
        "meaning": "Đếm số lượng sản phẩm còn trên kệ.",
        "ex": "棚《たな》に 残《のこ》っている お弁当《べんとう》の 数《かず》を 数《かぞ》えました。",
        "exVi": "Tôi đã đếm số cơm hộp còn lại trên kệ."
      },
      {
        "label": "Đếm tiền trả khách",
        "phrase": "お金を数える",
        "meaning": "Kiểm đếm cẩn thận tránh thiếu thừa.",
        "ex": "お客様《きゃくさま》の 前《まえ》で お釣《つ》りを はっきり 数《かぞ》えて 渡《わた》します。",
        "exVi": "Đếm rõ tiền thừa trước mặt khách rồi đưa."
      },
      {
        "label": "Đếm số người tham dự",
        "phrase": "人数を数える",
        "meaning": "Kiểm tra sĩ số nhóm đi du lịch hay họp.",
        "ex": "バスに 乗《の》る 前《まえ》に 全員《ぜんいん》の 人数《にんずう》を 数《かぞ》えます。",
        "exVi": "Trước khi lên xe buýt thì đếm lại số người."
      }
    ]
  },
  {
    "id": "l9vb-払う",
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
    "id": "l9vb-受け取る",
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
    "id": "l9vb-作る",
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
    "id": "l9vb-洗う",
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
    "id": "l9vb-運ぶ",
    "jp": "運ぶ",
    "reading": "はこぶ",
    "group": "I",
    "vi": "mang / vận chuyển / bưng",
    "masu": "運びます",
    "te": "運んで",
    "particle": "[Vật / người] を [Nơi] へ 運ぶ",
    "structure": "[Cái gì] を 運びます",
    "usage": "Di chuyển vật nặng, bưng món ăn hoặc chở bệnh nhân. Nhóm I: はこんで.",
    "ex": "二人《ふたり》で 大《おお》きい テーブルを 部屋《へや》へ 運《はこ》びます。",
    "exVi": "Hai người cùng khiêng chiếc bàn lớn vào phòng.",
    "useCases": [
      {
        "label": "Chuyển đồ khi dọn nhà",
        "phrase": "荷物を運ぶ",
        "meaning": "Bưng bê thùng đồ tới nơi mới.",
        "ex": "引《ひ》っ越《こ》し業者《ぎょうしゃ》が 重《おも》い 冷蔵庫《れいぞうこ》を 運《はこ》んでくれました。",
        "exVi": "Nhân viên chuyển nhà đã khiêng tủ lạnh nặng giúp tôi."
      },
      {
        "label": "Bưng món cho khách",
        "phrase": "料理を運ぶ",
        "meaning": "Công việc phục vụ bàn trong nhà hàng.",
        "ex": "キッチンで できた ラーメンを テーブルへ 運《はこ》びます。",
        "exVi": "Bưng tô ramen vừa làm xong từ bếp ra bàn."
      },
      {
        "label": "Chở bệnh nhân đi cấp cứu",
        "phrase": "病院へ運ぶ",
        "meaning": "Xe cứu thương đưa người bệnh tới viện.",
        "ex": "救急車《きゅうきゅうしゃ》で 急《いそ》いで 病院《びょういん》へ 運《はこ》ばれました。",
        "exVi": "Được xe cấp cứu chở gấp tới bệnh viện."
      }
    ]
  },
  {
    "id": "l9-exp-vb-kawaru",
    "jp": "代わる",
    "reading": "かわる",
    "group": "I",
    "particle": "[Ca / người] を・に 代わる",
    "structure": "シフトを 代わります",
    "masu": "代わります",
    "te": "代わって",
    "usage": "Đổi ca làm thêm hoặc làm thay vị trí cho đồng nghiệp.",
    "vi": "đổi ca / thay thế",
    "ex": "急《きゅう》な 用事《ようじ》で 先輩《せんぱい》に シフトを 代《か》わってもらいました。",
    "exVi": "Vì có việc gấp nên tôi nhờ anh chị đổi ca giúp.",
    "useCases": [
      {
        "label": "Nhờ đổi ca làm",
        "phrase": "シフトを代わってもらう",
        "meaning": "Nhờ đồng nghiệp làm thế ca của mình.",
        "ex": "熱《ねつ》が 出《で》たので 明日《あした》の シフトを 代《か》わってもらえますか。",
        "exVi": "Vì bị sốt nên đổi giúp tôi ca ngày mai được không?"
      },
      {
        "label": "Làm thay cho bạn",
        "phrase": "友達の代わりに働く",
        "meaning": "Nhận ca giúp bạn đang bận.",
        "ex": "友達《ともだち》が 休《やす》むので 私《わたし》が 代《か》わりに 入《はい》ります。",
        "exVi": "Bạn nghỉ nên tôi vào làm thay."
      },
      {
        "label": "Đổi vị trí trực quầy",
        "phrase": "レジを代わる",
        "meaning": "Đổi người đứng quầy thu ngân.",
        "ex": "休憩《きゅうけい》の 時間《じかん》なので レジを 代《か》わりましょう。",
        "exVi": "Đến giờ nghỉ giải lao rồi, để tôi đứng quầy thay cho."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "仕",
    "on": "シ",
    "kun": "つか・える",
    "vi": "làm việc / phục vụ",
    "compounds": [
      {
        "jp": "仕事",
        "reading": "しごと",
        "vi": "công việc",
        "inLesson": true
      },
      {
        "jp": "仕方",
        "reading": "しかた",
        "vi": "cách làm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "事",
    "on": "ジ",
    "kun": "こと",
    "vi": "sự việc",
    "compounds": [
      {
        "jp": "事故",
        "reading": "じこ",
        "vi": "tai nạn",
        "inLesson": true
      },
      {
        "jp": "仕事",
        "reading": "しごと",
        "vi": "công việc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "職",
    "on": "ショク",
    "kun": "—",
    "vi": "nghề / chức vụ",
    "compounds": [
      {
        "jp": "職員",
        "reading": "しょくいん",
        "vi": "nhân viên cơ quan",
        "inLesson": true
      },
      {
        "jp": "職員室",
        "reading": "しょくいんしつ",
        "vi": "phòng giáo viên",
        "inLesson": true
      }
    ]
  },
  {
    "char": "場",
    "on": "ジョウ",
    "kun": "ば",
    "vi": "nơi chốn / bãi",
    "compounds": [
      {
        "jp": "売り場",
        "reading": "うりば",
        "vi": "quầy bán",
        "inLesson": true
      },
      {
        "jp": "職場",
        "reading": "しょくば",
        "vi": "nơi làm việc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "長",
    "on": "チョウ",
    "kun": "なが(い)",
    "vi": "TRƯỜNG, TRƯỞNG",
    "compounds": [
      {
        "jp": "長い",
        "reading": "ながい",
        "vi": "dài",
        "inLesson": true
      },
      {
        "jp": "族長",
        "reading": "ぞくちょう",
        "vi": "tộc trưởng",
        "inLesson": true
      },
      {
        "jp": "社長",
        "reading": "しゃちょう",
        "vi": "giám đốc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "輩",
    "on": "ハイ",
    "kun": "—",
    "vi": "tiền bối / cùng lứa",
    "compounds": [
      {
        "jp": "先輩",
        "reading": "せんぱい",
        "vi": "đàn anh/chị",
        "inLesson": true
      },
      {
        "jp": "後輩",
        "reading": "こうはい",
        "vi": "đàn em",
        "inLesson": true
      }
    ]
  },
  {
    "char": "同",
    "on": "ドウ",
    "kun": "おな・じ",
    "vi": "cùng / giống",
    "compounds": [
      {
        "jp": "同僚",
        "reading": "どうりょう",
        "vi": "đồng nghiệp",
        "inLesson": true
      },
      {
        "jp": "同じ",
        "reading": "おなじ",
        "vi": "giống nhau",
        "inLesson": true
      }
    ]
  },
  {
    "char": "僚",
    "on": "リョウ",
    "kun": "—",
    "vi": "đồng sự",
    "compounds": [
      {
        "jp": "同僚",
        "reading": "どうりょう",
        "vi": "đồng nghiệp",
        "inLesson": true
      },
      {
        "jp": "官僚",
        "reading": "かんりょう",
        "vi": "quan chức",
        "inLesson": true
      }
    ]
  },
  {
    "char": "客",
    "on": "キャク",
    "kun": "—",
    "vi": "khách",
    "compounds": [
      {
        "jp": "乗客",
        "reading": "じょうきゃく",
        "vi": "hành khách",
        "inLesson": true
      },
      {
        "jp": "お客さん",
        "reading": "おきゃくさん",
        "vi": "khách hàng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "給",
    "on": "キュウ",
    "kun": "—",
    "vi": "cấp / lương",
    "compounds": [
      {
        "jp": "給料",
        "reading": "きゅうりょう",
        "vi": "tiền lương",
        "inLesson": true
      },
      {
        "jp": "時給",
        "reading": "じきゅう",
        "vi": "lương theo giờ",
        "inLesson": true
      },
      {
        "jp": "月給",
        "reading": "げっきゅう",
        "vi": "lương tháng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "通",
    "on": "ツウ",
    "kun": "とお・る",
    "vi": "thông qua (trong 通帳)",
    "compounds": [
      {
        "jp": "通帳",
        "reading": "つうちょう",
        "vi": "sổ tài khoản",
        "inLesson": true
      },
      {
        "jp": "交通費",
        "reading": "こうつうひ",
        "vi": "phí đi lại (Bài 9)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "費",
    "on": "ヒ",
    "kun": "つい・やす",
    "vi": "chi phí",
    "compounds": [
      {
        "jp": "管理費",
        "reading": "かんりひ",
        "vi": "phí quản lý",
        "inLesson": true
      },
      {
        "jp": "交通費",
        "reading": "こうつうひ",
        "vi": "phí đi lại",
        "inLesson": true
      }
    ]
  },
  {
    "char": "制",
    "on": "セイ",
    "kun": "—",
    "vi": "chế độ / quy chế",
    "compounds": [
      {
        "jp": "制服",
        "reading": "せいふく",
        "vi": "đồng phục",
        "inLesson": true
      },
      {
        "jp": "制限",
        "reading": "せいげん",
        "vi": "giới hạn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "札",
    "on": "サツ",
    "kun": "ふだ",
    "vi": "thẻ / tờ tiền",
    "compounds": [
      {
        "jp": "名札",
        "reading": "なふだ",
        "vi": "bảng tên",
        "inLesson": true
      },
      {
        "jp": "番号札",
        "reading": "ばんごうふだ",
        "vi": "phiếu số thứ tự",
        "inLesson": true
      }
    ]
  },
  {
    "char": "研",
    "on": "ケン",
    "kun": "と・ぐ",
    "vi": "nghiên / mài",
    "compounds": [
      {
        "jp": "研修",
        "reading": "けんしゅう",
        "vi": "đào tạo",
        "inLesson": true
      },
      {
        "jp": "研究",
        "reading": "けんきゅう",
        "vi": "nghiên cứu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "修",
    "on": "シュウ",
    "kun": "おさ・める",
    "vi": "sửa chữa / tu sửa",
    "compounds": [
      {
        "jp": "修理",
        "reading": "しゅうり",
        "vi": "sửa chữa",
        "inLesson": true
      },
      {
        "jp": "研修",
        "reading": "けんしゅう",
        "vi": "đào tạo",
        "inLesson": true
      }
    ]
  },
  {
    "char": "説",
    "on": "セツ",
    "kun": "と・く",
    "vi": "thuyết minh / giải thích",
    "compounds": [
      {
        "jp": "説明",
        "reading": "せつめい",
        "vi": "giải thích",
        "inLesson": true
      },
      {
        "jp": "小説",
        "reading": "しょうせつ",
        "vi": "tiểu thuyết",
        "inLesson": true
      }
    ]
  },
  {
    "char": "明",
    "on": "メイ",
    "kun": "あか・るい",
    "vi": "sáng",
    "compounds": [
      {
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "sáng sủa",
        "inLesson": true
      },
      {
        "jp": "明日",
        "reading": "あした",
        "vi": "ngày mai (Bài 1)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "休",
    "on": "キュウ",
    "kun": "やす(む)",
    "vi": "HƯU",
    "compounds": [
      {
        "jp": "休みます",
        "reading": "やすみます",
        "vi": "nghỉ",
        "inLesson": true
      },
      {
        "jp": "休み",
        "reading": "やすみ",
        "vi": "ngày nghỉ",
        "inLesson": true
      },
      {
        "jp": "夏休み",
        "reading": "なつやすみ",
        "vi": "nghỉ hè",
        "inLesson": true
      }
    ]
  },
  {
    "char": "憩",
    "on": "ケイ",
    "kun": "いこ・う",
    "vi": "nghỉ ngơi",
    "compounds": [
      {
        "jp": "休憩",
        "reading": "きゅうけい",
        "vi": "nghỉ giải lao",
        "inLesson": true
      },
      {
        "jp": "休憩室",
        "reading": "きゅうけいしつ",
        "vi": "phòng nghỉ",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l9-g-1",
    "title": "Thể khả năng: 〜られる / 〜える",
    "formula": "Nhóm I: u→eru · Nhóm II: る→られる · する→できる · 来る→こられる",
    "useVi": "Dùng để nói ai đó có khả năng hoặc đủ điều kiện thực hiện một việc (trợ từ を chuyển sang が).",
    "examples": [
      {
        "jp": "私《わたし》は 日本語《にほんご》で 簡単《かんたん》な 接客《せっきゃく》が できます。",
        "vi": "Tôi có thể tiếp khách cơ bản bằng tiếng Nhật."
      },
      {
        "jp": "土曜日《どようび》と 日曜日《にちようび》なら 朝《あさ》から 働《はたら》けます。",
        "vi": "Nếu là thứ Bảy và Chủ Nhật thì tôi làm được từ sáng."
      }
    ],
    "dialogueJp": "私《わたし》は 日本語《にほんご》で 簡単《かんたん》な 接客《せっきゃく》が できます。",
    "dialogueVi": "Tôi có thể tiếp khách cơ bản bằng tiếng Nhật.",
    "priority": 1
  },
  {
    "id": "l9-g-2",
    "title": "Thể sai khiến: 〜させる / 〜せる",
    "formula": "Nhóm I: a+せる · Nhóm II: る→させる · する→させる · 来る→こさせる",
    "useVi": "Dùng để diễn tả người trên bắt buộc hoặc cho phép người dưới làm một việc gì.",
    "examples": [
      {
        "jp": "店長《てんちょう》は アルバイトに 入口《いりぐち》の 掃除《そうじ》を させました。",
        "vi": "Quản lý bảo nhân viên làm thêm dọn vệ sinh lối vào."
      },
      {
        "jp": "忙しい《いそがしい》 とき、先輩《せんぱい》は 私《わたし》に レジを 手伝《てつだ》わせます。",
        "vi": "Khi bận rộn, anh khóa trên giao cho tôi phụ quầy thu ngân."
      }
    ],
    "dialogueJp": "店長《てんちょう》は アルバイトに 入口《いりぐち》の 掃除《そうじ》を させました。",
    "dialogueVi": "Quản lý bảo nhân viên làm thêm dọn vệ sinh lối vào.",
    "priority": 1
  },
  {
    "id": "l9-g-3",
    "title": "〜させてください / 〜させてもらえますか",
    "formula": "V-さい khiến (thể て) + ください / もらえますか",
    "useVi": "Dùng để xin phép một cách lịch sự cho phép bản thân được làm việc gì đó.",
    "examples": [
      {
        "jp": "すみません、今日《きょう》は 五時《ごじ》で 帰《かえ》らせてください。",
        "vi": "Xin lỗi, hôm nay cho phép tôi về lúc 5 giờ ạ."
      },
      {
        "jp": "明日《あした》の 研修《けんしゅう》を 見学《けんがく》させてもらえますか。",
        "vi": "Cho phép tôi được dự khán buổi tập huấn ngày mai được không ạ?"
      }
    ],
    "dialogueJp": "すみません、今日《きょう》は 五時《ごじ》で 帰《かえ》らせてください。",
    "dialogueVi": "Xin lỗi, hôm nay cho phép tôi về lúc 5 giờ ạ.",
    "priority": 1
  },
  {
    "id": "l9-g-4",
    "title": "Tôn kính ngữ: お〜になる・いらっしゃる・おっしゃる",
    "formula": "お + V-ます(bỏ ます) + になる · 行く/来る/いる→いらっしゃる · 言う→おっしゃる",
    "useVi": "Dùng để nâng cao hành động của khách hàng, thầy cô hoặc cấp trên trong giao tiếp lịch sự.",
    "examples": [
      {
        "jp": "お客様《きゃくさま》は もう お帰《かえ》りに なりました。",
        "vi": "Quý khách đã ra về rồi ạ."
      },
      {
        "jp": "店長《てんちょう》が 今《いま》 事務所《じむしょ》に いらっしゃいます。",
        "vi": "Cửa hàng trưởng hiện đang có mặt ở văn phòng ạ."
      }
    ],
    "dialogueJp": "お客様《きゃくさま》は もう お帰《かえ》りに なりました。",
    "dialogueVi": "Quý khách đã ra về rồi ạ.",
    "priority": 1
  },
  {
    "id": "l9-g-5",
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
    "id": "l9-g-7",
    "title": "〜なければなりません",
    "formula": "V-ない (bỏ い) + ければなりません",
    "useVi": "Dùng để nói nghĩa vụ hoặc quy định bắt buộc phải thực hiện.",
    "examples": [
      {
        "jp": "ゴミは 決《き》まった 日《ひ》に 出《だ》さなければなりません。",
        "vi": "Phải đổ rác vào đúng ngày quy định."
      },
      {
        "jp": "病院《びょういん》へ 保険証《ほけんしょう》を 持《も》って 行《い》かなければなりません。",
        "vi": "Phải mang thẻ bảo hiểm khi đi bệnh viện."
      }
    ],
    "dialogueJp": "ゴミは 決《き》まった 日《ひ》に 出《だ》さなければなりません。",
    "dialogueVi": "Phải đổ rác vào đúng ngày quy định.",
    "priority": 2
  },
  {
    "id": "l9-g-6",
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
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["kanou-shieki-ukemi"]!,
    COMPARISON_TABLES["keigo-sonkeigo-kenjougo"]!,
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
    COMPARISON_TABLES["te-forms-aux"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Việc làm thêm của Linh ở konbini",
  "paragraphs": [
    "私《わたし》は リンです。学校《がっこう》の 近《ちか》くの コンビニで アルバイトを しています。求人《きゅうじん》を 見《み》て、電話《でんわ》で 応募《おうぼ》しました。面接《めんせつ》は 金曜日《きんようび》でした。面接《めんせつ》で「お金《かね》を 貯《た》めるために 働《はたら》きたいです」と 言《い》いました。店長《てんちょう》は 私《わたし》を 採用《さいよう》しました。来週《らいしゅう》の 月曜日《げつようび》から 働《はたら》く 予定《よてい》でした。",
    "シフトは 週《しゅう》に 三回《さんかい》、遅番《おそばん》です。五時《ごじ》から 九時《くじ》まで、四時間《よじかん》 働《はたら》きます。時給《じきゅう》は 千百円《せんひゃくえん》です。仕事《しごと》は レジを したり、品出《しなだ》しを したり します。学校《がっこう》で 勉強《べんきょう》しながら 働《はたら》きますから、大変《たいへん》ですが、日本語《にほんご》の 経験《けいけん》に なります。",
    "給料日《きゅうりょうび》は 二十五日《にじゅうごにち》です。月給《げっきゅう》は 五万二千八百円《ごまんにせんはっぴゃくえん》ぐらいです。交通費《こうつうひ》も あります。給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。水曜日《すいようび》に 試験《しけん》が ある 時《とき》は、ハナさんに 代《か》わってもらえます。仕事《しごと》は 楽《たの》しいです。"
  ],
  "questions": [
    {
      "q": "リンさんは どうやって 応募《おうぼ》しましたか。",
      "options": [
        "電話《でんわ》で 応募《おうぼ》しました",
        "手紙《てがみ》で 応募《おうぼ》しました",
        "学校《がっこう》で 応募《おうぼ》しました"
      ],
      "answer": 0,
      "explain": "Đoạn 1: 電話で応募しました — Linh ứng tuyển qua điện thoại sau khi xem tin tuyển dụng."
    },
    {
      "q": "リンさんの シフトは いつですか。",
      "options": [
        "週《しゅう》に 三回《さんかい》、早番《はやばん》",
        "週《しゅう》に 三回《さんかい》、遅番《おそばん》",
        "毎日《まいにち》、遅番《おそばん》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: シフトは週に三回、遅番です — 3 buổi một tuần, ca muộn 5 giờ đến 9 giờ tối."
    },
    {
      "q": "試験《しけん》が ある 時《とき》、リンさんは どうしますか。",
      "options": [
        "アルバイトを 辞《や》めます",
        "店長《てんちょう》に 連絡《れんらく》しません",
        "ハナさんに 代《か》わってもらいます"
      ],
      "answer": 2,
      "explain": "Đoạn 3: ハナさんに代わってもらえます — khi có kỳ thi, Linh nhờ Hana thay ca (mẫu 〜てもらえます)."
    },
    {
      "q": "リンさんの アルバイトの 時給《じきゅう》は いくらですか。",
      "options": [
        "千円《せんえん》",
        "千百円《せんひゃくえん》",
        "千二百円《せんにひゃくえん》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 時給は千百円です."
    }
  ]
},
  readings: [
  {
    "title": "Việc làm thêm của Linh ở konbini",
    "paragraphs": [
      "私《わたし》は リンです。学校《がっこう》の 近《ちか》くの コンビニで アルバイトを しています。求人《きゅうじん》を 見《み》て、電話《でんわ》で 応募《おうぼ》しました。面接《めんせつ》は 金曜日《きんようび》でした。面接《めんせつ》で「お金《かね》を 貯《た》めるために 働《はたら》きたいです」と 言《い》いました。店長《てんちょう》は 私《わたし》を 採用《さいよう》しました。来週《らいしゅう》の 月曜日《げつようび》から 働《はたら》く 予定《よてい》でした。",
      "シフトは 週《しゅう》に 三回《さんかい》、遅番《おそばん》です。五時《ごじ》から 九時《くじ》まで、四時間《よじかん》 働《はたら》きます。時給《じきゅう》は 千百円《せんひゃくえん》です。仕事《しごと》は レジを したり、品出《しなだ》しを したり します。学校《がっこう》で 勉強《べんきょう》しながら 働《はたら》きますから、大変《たいへん》ですが、日本語《にほんご》の 経験《けいけん》に なります。",
      "給料日《きゅうりょうび》は 二十五日《にじゅうごにち》です。月給《げっきゅう》は 五万二千八百円《ごまんにせんはっぴゃくえん》ぐらいです。交通費《こうつうひ》も あります。給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。水曜日《すいようび》に 試験《しけん》が ある 時《とき》は、ハナさんに 代《か》わってもらえます。仕事《しごと》は 楽《たの》しいです。"
    ],
    "questions": [
      {
        "q": "リンさんは どうやって 応募《おうぼ》しましたか。",
        "options": [
          "電話《でんわ》で 応募《おうぼ》しました",
          "手紙《てがみ》で 応募《おうぼ》しました",
          "学校《がっこう》で 応募《おうぼ》しました"
        ],
        "answer": 0,
        "explain": "Đoạn 1: 電話で応募しました — Linh ứng tuyển qua điện thoại sau khi xem tin tuyển dụng."
      },
      {
        "q": "リンさんの シフトは いつですか。",
        "options": [
          "週《しゅう》に 三回《さんかい》、早番《はやばん》",
          "週《しゅう》に 三回《さんかい》、遅番《おそばん》",
          "毎日《まいにち》、遅番《おそばん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: シフトは週に三回、遅番です — 3 buổi một tuần, ca muộn 5 giờ đến 9 giờ tối."
      },
      {
        "q": "試験《しけん》が ある 時《とき》、リンさんは どうしますか。",
        "options": [
          "アルバイトを 辞《や》めます",
          "店長《てんちょう》に 連絡《れんらく》しません",
          "ハナさんに 代《か》わってもらいます"
        ],
        "answer": 2,
        "explain": "Đoạn 3: ハナさんに代わってもらえます — khi có kỳ thi, Linh nhờ Hana thay ca (mẫu 〜てもらえます)."
      },
      {
        "q": "リンさんの アルバイトの 時給《じきゅう》は いくらですか。",
        "options": [
          "千円《せんえん》",
          "千百円《せんひゃくえん》",
          "千二百円《せんにひゃくえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 時給は千百円です."
      }
    ]
  },
  {
    "title": "Ngày đầu đi làm ở konbini",
    "paragraphs": [
      "私《わたし》は リンです。来週《らいしゅう》の 月曜日《げつようび》から コンビニで 働《はたら》きます。その 前《まえ》に 一週間《いっしゅうかん》、研修《けんしゅう》が あります。",
      "初《はじ》めての 日《ひ》、制服《せいふく》を 着《き》て、名札《なふだ》を つけました。店長《てんちょう》が レジと 品出《しなだ》しを 教《おし》えてくれました。マニュアルも 見《み》ました。",
      "仕事《しごと》は 五時《ごじ》から 九時《くじ》までです。遅番《おそばん》です。仕事《しごと》は 難《むずか》しかったですが、接客《せっきゃく》は 楽《たの》しかったです。"
    ],
    "questions": [
      {
        "q": "リンさんは いつから 働《はたら》きますか。",
        "options": [
          "来週《らいしゅう》の 月曜日《げつようび》から",
          "金曜日《きんようび》から",
          "今日《きょう》から"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Linh bắt đầu làm từ thứ Hai tuần sau, sau 1 tuần đào tạo — đúng mốc đã chốt của Bài 9."
      },
      {
        "q": "店長《てんちょう》は 何《なに》を 教《おし》えてくれましたか。",
        "options": [
          "掃除《そうじ》と 連絡《れんらく》",
          "レジと 品出《しなだ》し",
          "面接《めんせつ》の 仕方《しかた》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: quản lý dạy Linh dùng quầy thu ngân và sắp hàng lên kệ."
      },
      {
        "q": "リンさんの シフトは 何時《なんじ》から 何時《なんじ》までですか。",
        "options": [
          "九時《くじ》から 五時《ごじ》まで",
          "朝《あさ》 八時《はちじ》から",
          "五時《ごじ》から 九時《くじ》まで"
        ],
        "answer": 2,
        "explain": "Đoạn 3: ca muộn 17:00–21:00 — đúng ca đã chốt của Bài 9."
      },
      {
        "q": "アルバイトを 始《はじ》める 前《まえ》に 何《なに》が ありますか。",
        "options": [
          "試験《しけん》",
          "研修《けんしゅう》",
          "旅行《りょこう》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: その前に一週間、研修があります."
      }
    ]
  },
  {
    "title": "Ngày nhận lương đầu tiên",
    "paragraphs": [
      "私《わたし》は リンです。給料日《きゅうりょうび》は 二十五日《にじゅうごにち》です。給料《きゅうりょう》は 銀行《ぎんこう》に 振込《ふりこみ》です。",
      "今月《こんげつ》の 月給《げっきゅう》は 五万二千八百円《ごまんにせんはっぴゃくえん》ぐらいです。時給《じきゅう》は 千百円《せんひゃくえん》で、一回《いっかい》 四時間《よじかん》、週《しゅう》に 三回《さんかい》 働《はたら》きました。交通費《こうつうひ》 五千円《ごせんえん》も あります。",
      "給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。それから、試験《しけん》の 週《しゅう》は ハナさんに 代《か》わってもらいます。店長《てんちょう》に 連絡《れんらく》しました。"
    ],
    "questions": [
      {
        "q": "給料日《きゅうりょうび》は いつですか。",
        "options": [
          "二十五日《にじゅうごにち》",
          "月曜日《げつようび》",
          "金曜日《きんようび》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: ngày trả lương là ngày 25 — đúng mốc đã chốt của Bài 9."
      },
      {
        "q": "リンさんの 時給《じきゅう》は いくらですか。",
        "options": [
          "五千円《ごせんえん》",
          "千百円《せんひゃくえん》",
          "五万二千八百円《ごまんにせんはっぴゃくえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: lương giờ 1.100 yên; 52.800 yên là lương tháng, 5.000 yên là tiền đi lại."
      },
      {
        "q": "試験《しけん》の 週《しゅう》、リンさんは どうしますか。",
        "options": [
          "辞《や》めます",
          "残業《ざんぎょう》します",
          "ハナさんに 代《か》わってもらいます"
        ],
        "answer": 2,
        "explain": "Đoạn 3: tuần có kiểm tra, Hana đổi ca thay Linh — đúng sự kiện đã chốt của Bài 9."
      },
      {
        "q": "交通費《こうつうひ》は いくら もらえますか。",
        "options": [
          "千円《せんえん》",
          "五千円《ごせんえん》",
          "五万円《ごまんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 交通費五千円もあります."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「時給」の意味は？",
    "options": [
      "lương tháng",
      "lương theo giờ",
      "ngày trả lương",
      "phụ cấp"
    ],
    "answer": 1,
    "explain": "時給 (じきゅう) = lương theo giờ. Lương tháng là 月給, ngày trả lương là 給料日."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「りれきしょ」はどれですか。",
    "options": [
      "履歴書",
      "面接",
      "求人",
      "採用"
    ],
    "answer": 0,
    "explain": "りれきしょ = 履歴書 = sơ yếu lý lịch mang theo khi đi phỏng vấn."
  },
  {
    "type": "Điền vào câu",
    "q": "コンビニ ＿＿ 働《はたら》きます。",
    "options": [
      "を",
      "で",
      "へ",
      "と"
    ],
    "answer": 1,
    "explain": "Nơi diễn ra hành động làm việc đi với で: コンビニで働きます."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「代わってもらえますか」の意味は？",
    "options": [
      "Tôi sẽ thay ca cho bạn",
      "Bạn thay ca giúp tôi được không?",
      "Tôi muốn nghỉ việc",
      "Bạn đến muộn được không?"
    ],
    "answer": 1,
    "explain": "〜てもらえますか là mẫu nhờ vả lịch sự: 'bạn làm giúp tôi được không?'."
  },
  {
    "type": "Điền vào câu",
    "q": "お金《かね》を 貯《た》める ＿＿ 働《はたら》きます。(để để dành tiền)",
    "options": [
      "前に",
      "ながら",
      "ために",
      "たり"
    ],
    "answer": 2,
    "explain": "Mục đích dùng 〜ために: 貯めるために働きます."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「時給」の読み方は？",
    "options": [
      "とききゅう",
      "じきゅう",
      "じきよう",
      "とききよう"
    ],
    "answer": 1,
    "explain": "時給 đọc là じきゅう — phải nhớ cả cụm, không đọc とき."
  },
  {
    "type": "Điền vào câu",
    "q": "働《はたら》く ＿＿ マニュアルを 読《よ》みます。(trước khi làm)",
    "options": [
      "前に",
      "ために",
      "ながら",
      "から"
    ],
    "answer": 0,
    "explain": "〜前に = trước khi: động từ thể từ điển + 前に — 働く前に読みます."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi liệt kê công việc?",
    "options": [
      "レジをします、品出しをします",
      "レジをしたり、品出しをしたりします",
      "レジをしながら、品出しをしながらします",
      "レジをするために、品出しをします"
    ],
    "answer": 1,
    "explain": "Liệt kê việc làm dùng 〜たり〜たりします: レジをしたり、品出しをしたりします."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「給料日」の意味は？",
    "options": [
      "lương theo giờ",
      "phí đi lại",
      "ngày trả lương",
      "tiền mặt"
    ],
    "answer": 2,
    "explain": "給料日 (きゅうりょうび) = ngày trả lương — ở chỗ làm của Linh là ngày 25."
  },
  {
    "type": "Điền vào câu",
    "q": "週末《しゅうまつ》も 働《はたら》く ＿＿ が できます。",
    "options": [
      "予定",
      "こと",
      "ため",
      "前"
    ],
    "answer": 1,
    "explain": "〜ことができます = có thể làm: 働くことができます."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Làm nhầm ở quầy thu ngân muốn xin lỗi cửa hàng trưởng, nói thế nào?",
    "options": [
      "ミスを して すみません",
      "シフトを 変更《へんこう》 したいです",
      "給料日《きゅうりょうび》は いつですか",
      "面接《めんせつ》を お願《ねが》いします"
    ],
    "answer": 0,
    "explain": "ミスをしてすみません = Xin lỗi vì đã mắc sai sót."
  },
  {
    "type": "Thể khả năng",
    "q": "Dạng khả năng đúng của động từ Nhóm I 「働《はたら》く」 là:",
    "options": [
      "働《はたら》ける",
      "働《はたら》かれる",
      "働《はたら》かせる",
      "働《はたら》こう"
    ],
    "answer": 0,
    "explain": "Nhóm I đổi đuôi -u sang -eru: 働く → 働ける."
  },
  {
    "type": "Thể sai khiến",
    "q": "Quản lý bảo nhân viên lau dọn lối vào dùng thể nào của 「掃除《そうじ》する」?",
    "options": [
      "掃除《そうじ》させる",
      "掃除《そうじ》される",
      "掃除《そうじ》できる",
      "掃除《そうじ》しろ"
    ],
    "answer": 0,
    "explain": "Thể sai khiến của する là させる."
  },
  {
    "type": "Xin phép",
    "q": "「今日《きょう》は 五時《ごじ》で 帰《かえ》ら ＿＿＿ ください。」(xin phép được về)",
    "options": [
      "せて",
      "れて",
      "せてみ",
      "って"
    ],
    "answer": 0,
    "explain": "V-させてください = Xin hãy cho phép tôi làm gì."
  },
  {
    "type": "Tôn kính ngữ",
    "q": "Dạng tôn kính ngữ của 「お医者さん / 店長が いる・来る・行く」 là:",
    "options": [
      "いらっしゃいます",
      "伺《うかが》います",
      "拝見《はいけん》します",
      "申《もう》します"
    ],
    "answer": 0,
    "explain": "Tôn kính ngữ nâng người đối diện: いらっしゃいます."
  }
],
});
