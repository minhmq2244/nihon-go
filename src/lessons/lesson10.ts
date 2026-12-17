import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[9]!;

export const LESSON_10: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Ngân hàng & Bưu điện nâng cao",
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
    "id": "l10-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l10v-ginkou",
        "jp": "銀行",
        "reading": "ぎんこう",
        "vi": "ngân hàng",
        "ex": "さくら銀行《ぎんこう》は 学校《がっこう》の 近《ちか》くです。",
        "exVi": "Ngân hàng Sakura ở gần trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-yuubinkyoku",
        "jp": "郵便局",
        "reading": "ゆうびんきょく",
        "vi": "bưu điện (ôn Bài 8)",
        "ex": "郵便局《ゆうびんきょく》でも 口座《こうざ》が 開《ひら》けます。",
        "exVi": "Ở bưu điện cũng mở được tài khoản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-kouza",
        "jp": "口座",
        "reading": "こうざ",
        "vi": "tài khoản ngân hàng",
        "ex": "口座《こうざ》を 開《ひら》きたいです。",
        "exVi": "Tôi muốn mở một tài khoản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-tsuuchou",
        "jp": "通帳",
        "reading": "つうちょう",
        "vi": "sổ tài khoản / sổ ngân hàng",
        "ex": "通帳《つうちょう》を もらいました。",
        "exVi": "Tôi đã nhận được sổ tài khoản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-カード",
        "jp": "カード",
        "reading": "カード",
        "vi": "thẻ ngân hàng / thẻ ATM",
        "ex": "ATMに キャッシュカードを 入《い》れて 暗証《あんしょう》番号《ばんごう》を 押《お》します。",
        "exVi": "Đút thẻ ATM vào máy rồi bấm mã PIN.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-anshou",
        "jp": "暗証番号",
        "reading": "あんしょうばんごう",
        "vi": "mã PIN (4 chữ số của thẻ)",
        "ex": "暗証番号《あんしょうばんごう》は 四桁《よんけた》です。",
        "exVi": "Mã PIN gồm 4 chữ số.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-genkin",
        "jp": "現金",
        "reading": "げんきん",
        "vi": "tiền mặt (ôn Bài 2 & 9)",
        "ex": "現金《げんきん》を 一万円《いちまんえん》 持《も》って 来《き》ました。",
        "exVi": "Tôi đã mang theo 10.000 yên tiền mặt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-yokin",
        "jp": "預金",
        "reading": "よきん",
        "vi": "tiền gửi vào ngân hàng / việc gửi tiền",
        "ex": "預金《よきん》は 一万円《いちまんえん》です。",
        "exVi": "Khoản tiền gửi là 10.000 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-hikidashi",
        "jp": "引き出し",
        "reading": "ひきだし",
        "vi": "việc rút tiền (khỏi tài khoản)",
        "ex": "ATMで 引《ひ》き出《だ》しが できます。",
        "exVi": "Có thể rút tiền ở ATM.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-furikomi",
        "jp": "振込",
        "reading": "ふりこみ",
        "vi": "chuyển khoản (ôn Bài 9)",
        "ex": "給料《きゅうりょう》は 振込《ふりこみ》です。",
        "exVi": "Lương được chuyển khoản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-soukin",
        "jp": "送金",
        "reading": "そうきん",
        "vi": "việc gửi / chuyển tiền (thường ra nước ngoài)",
        "ex": "ベトナムへ 送金《そうきん》します。",
        "exVi": "Tôi gửi tiền về Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-tesuuryou",
        "jp": "手数料",
        "reading": "てすうりょう",
        "vi": "phí dịch vụ / phí giao dịch",
        "ex": "送金《そうきん》の 手数料《てすうりょう》は 二千円《にせんえん》です。",
        "exVi": "Phí gửi tiền là 2.000 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-zandaka",
        "jp": "残高",
        "reading": "ざんだか",
        "vi": "số dư trong tài khoản",
        "ex": "残高《ざんだか》を 確認《かくにん》します。",
        "exVi": "Tôi kiểm tra số dư.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-meisai",
        "jp": "明細",
        "reading": "めいさい",
        "vi": "giấy sao kê / biên lai giao dịch ở ATM",
        "ex": "明細《めいさい》が 出《で》ます。",
        "exVi": "Giấy sao kê sẽ ra.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-madoguchi",
        "jp": "窓口",
        "reading": "まどぐち",
        "vi": "quầy giao dịch (ôn Bài 8)",
        "ex": "窓口《まどぐち》は 九時《くじ》から 三時《さんじ》までです。",
        "exVi": "Quầy giao dịch mở từ 9 giờ đến 3 giờ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-atm",
        "jp": "ATM",
        "reading": "エーティーエム",
        "vi": "máy ATM / máy rút tiền tự động",
        "ex": "ATMは 八時《はちじ》から 九時《くじ》まで 使《つか》えます。",
        "exVi": "ATM dùng được từ 8 giờ đến 9 giờ tối.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-juusho",
        "jp": "住所",
        "reading": "じゅうしょ",
        "vi": "địa chỉ (ôn Bài 8)",
        "ex": "相手《あいて》の 住所《じゅうしょ》を 記入《きにゅう》します。",
        "exVi": "Tôi điền địa chỉ của người nhận.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-氏名",
        "jp": "氏名",
        "reading": "しめい",
        "vi": "họ tên (ghi trên form)",
        "ex": "銀行《ぎんこう》 口座《こうざ》の 開設《かいせつ》 書類《しょるい》に 氏名《しめい》と フリガナを 記入《きにゅう》します。",
        "exVi": "Tôi ghi họ tên và cách đọc katakana lên đơn mở tài khoản ngân hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-電話番号",
        "jp": "電話番号",
        "reading": "でんわばんごう",
        "vi": "Số điện thoại",
        "ex": "緊急《きんきゅう》 連絡《れんらく》先《さき》として 自分《じぶん》の 携帯《けいたい》 電話番号《でんわばんごう》を 登録《とうろく》しました。",
        "exVi": "Tôi đăng ký số điện thoại di động cá nhân làm số liên hệ khẩn cấp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-本人確認",
        "jp": "本人確認",
        "reading": "ほんにんかくにん",
        "vi": "xác minh danh tính",
        "ex": "窓口《まどぐち》で パスポートによる 本人確認《ほんにんかくにん》が あります。",
        "exVi": "Tại quầy có bước xác minh danh tính bằng hộ chiếu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-在留カード",
        "jp": "在留カード",
        "reading": "ざいりゅうカード",
        "vi": "thẻ cư trú (của người nước ngoài ở Nhật)",
        "ex": "銀行《ぎんこう》で 新規《しんき》 口座《こうざ》を 作《つく》るには 有効期限《ゆうこうきげん》内《ない》の 在留《ざいりゅう》カードが 必須《ひっす》です。",
        "exVi": "Mở tài khoản ngân hàng mới bắt buộc phải có thẻ cư trú còn hạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-パスポート",
        "jp": "パスポート",
        "reading": "パスポート",
        "vi": "hộ chiếu",
        "ex": "高額《こうがく》の 海外《かいがい》 送金《そうきん》を するとき パスポートと マイナンバーの 提示《ていじ》を 求《もと》められました。",
        "exVi": "Khi chuyển tiền ra nước ngoài số tiền lớn nhân viên yêu cầu xuất trình hộ chiếu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-inkan",
        "jp": "印鑑",
        "reading": "いんかん",
        "vi": "con dấu cá nhân (dùng thay chữ ký ở Nhật)",
        "ex": "印鑑《いんかん》が 必要《ひつよう》です。",
        "exVi": "Cần có con dấu cá nhân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-署名",
        "jp": "署名",
        "reading": "しょめい",
        "vi": "chữ ký / ký tên",
        "ex": "印鑑《いんかん》が ない 口座《こうざ》では 窓口《まどぐち》の 書類《しょるい》に 漢字《かんじ》や 英語《えいご》で 署名《しょめい》します。",
        "exVi": "Tài khoản không dùng con dấu thì ký tên trực tiếp lên giấy ở quầy giao dịch.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-書類",
        "jp": "書類",
        "reading": "しょるい",
        "vi": "giấy tờ / hồ sơ",
        "ex": "振込《ふりこみ》の 控《ひか》え 書類《しょるい》は 念《ねん》のため 1ヶ月《いっかげつ》ほど 保管《ほかん》します。",
        "exVi": "Giấy biên nhận chuyển khoản tôi giữ lại tầm 1 tháng cho chắc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-申請",
        "jp": "申請",
        "reading": "しんせい",
        "vi": "việc đăng ký / nộp đơn xin",
        "ex": "オンラインバンキングを 使《つか》うために 窓口《まどぐち》で 利用《りよう》 申請《しんせい》を 出《だ》しました。",
        "exVi": "Tôi nộp đơn đăng ký dùng ngân hàng trực tuyến tại quầy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-変更",
        "jp": "変更",
        "reading": "へんこう",
        "vi": "thay đổi",
        "ex": "携帯《けいたい》 番号《ばんごう》を 変《か》えたら すぐ 銀行《ぎんこう》 アプリで 登録《とうろく》情報を《じょうほうを》 変更《へんこう》します。",
        "exVi": "Đổi số điện thoại xong tôi cập nhật thông tin trên ứng dụng ngân hàng ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-解約",
        "jp": "解約",
        "reading": "かいやく",
        "vi": "hủy hợp đồng / đóng tài khoản",
        "ex": "帰国《きこく》する 前《まえ》に 口座《こうざ》を 解約《かいやく》します。",
        "exVi": "Trước khi về nước tôi sẽ đóng tài khoản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-紛失",
        "jp": "紛失",
        "reading": "ふんしつ",
        "vi": "thất lạc / làm mất",
        "ex": "カード 紛失《ふんしつ》の 届出《とどけで》を 出《だ》します。",
        "exVi": "Tôi nộp đơn báo mất thẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-盗難",
        "jp": "盗難",
        "reading": "とうなん",
        "vi": "bị trộm cắp",
        "ex": "盗難《とうなん》に 気《き》をつけて 財布《さいふ》を 持《も》ちます。",
        "exVi": "Cẩn thận nạn móc túi khi mang ví.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-再発行",
        "jp": "再発行",
        "reading": "さいはっこう",
        "vi": "cấp lại (thẻ/sổ)",
        "ex": "カードを なくしたので 再発行《さいはっこう》を 頼《たの》みました。",
        "exVi": "Vì làm mất thẻ nên tôi đã xin cấp lại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-期限",
        "jp": "期限",
        "reading": "きげん",
        "vi": "thời hạn / hạn chót",
        "ex": "在留《ざいりゅう》カードの 期限《きげん》が 切《き》れると 銀行《ぎんこう》 口座《こうざ》が 使《つか》えなくなることが あります。",
        "exVi": "Thẻ cư trú hết hạn có thể khiến tài khoản ngân hàng bị tạm khóa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-利息",
        "jp": "利息",
        "reading": "りそく",
        "vi": "tiền lãi",
        "ex": "毎年《まいとし》 少《すこ》しずつ 利息《りそく》が つきます。",
        "exVi": "Mỗi năm tài khoản được cộng thêm chút tiền lãi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-ローン",
        "jp": "ローン",
        "reading": "ローン",
        "vi": "khoản vay",
        "ex": "家《いえ》を 買《か》うために 銀行《ぎんこう》で ローンを 組《く》みます。",
        "exVi": "Vay vốn ngân hàng để mua nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-クレジットカード",
        "jp": "クレジットカード",
        "reading": "クレジットカード",
        "vi": "thẻ tín dụng",
        "ex": "クレジットカードで 買《か》い物《もの》を します。",
        "exVi": "Tôi mua sắm bằng thẻ tín dụng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-デビットカード",
        "jp": "デビットカード",
        "reading": "デビットカード",
        "vi": "thẻ ghi nợ",
        "ex": "デビットカードは すぐ 口座《こうざ》から 引《ひ》き落《お》とされます。",
        "exVi": "Thẻ ghi nợ trừ tiền trực tiếp từ tài khoản ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-支払い",
        "jp": "支払い",
        "reading": "しはらい",
        "vi": "việc chi trả / thanh toán",
        "ex": "お支払《しはら》いは カードでも できます。",
        "exVi": "Việc thanh toán cũng có thể dùng thẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-請求書",
        "jp": "請求書",
        "reading": "せいきゅうしょ",
        "vi": "hóa đơn yêu cầu thanh toán",
        "ex": "電気代《でんきだい》の 請求書《せいきゅうしょ》が 郵便《ゆうびん》で 届《とど》きました。",
        "exVi": "Giấy báo thu tiền điện đã được gửi tới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-領収書",
        "jp": "領収書",
        "reading": "りょうしゅうしょ",
        "vi": "biên lai thu tiền",
        "ex": "窓口《まどぐち》で 振込《ふりこみ》の 領収書《りょうしゅうしょ》を もらいます。",
        "exVi": "Tôi nhận biên lai chuyển khoản tại quầy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-税金",
        "jp": "税金",
        "reading": "ぜいきん",
        "vi": "thuế",
        "ex": "口座振替《こうざふりかえ》を 登録《とうろく》しておけば 税金《ぜいきん》も 自動《じどう》で 引き落《ひきお》とされます。",
        "exVi": "Đăng ký trích nợ tự động thì tiền thuế cũng được tự động trừ đúng hạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-年金",
        "jp": "年金",
        "reading": "ねんきん",
        "vi": "lương hưu / bảo hiểm hưu trí",
        "ex": "二十歳《はたち》を 過《す》ぎたら 年金《ねんきん》の 手続《てつづ》きが 必要《ひつよう》です。",
        "exVi": "Qua 20 tuổi cần làm thủ tục hưu trí.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-保険",
        "jp": "保険",
        "reading": "ほけん",
        "vi": "bảo hiểm",
        "ex": "国民《こくみん》健康《けんこう》 保険《ほけん》料《りょう》は 郵便局《ゆうびんきょく》の ATMから ペイジーで 払《はら》えます。",
        "exVi": "Tiền bảo hiểm y tế quốc dân có thể trả qua Pay-easy ngay tại ATM bưu điện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-給料",
        "jp": "給料",
        "reading": "きゅうりょう",
        "vi": "tiền lương (nói chung)",
        "ex": "バイトの 給料《きゅうりょう》が 毎月《まいつき》 25日《にじゅうごにち》に ゆうちょ 口座《こうざ》へ 振《ふ》り込《こ》まれます。",
        "exVi": "Lương làm thêm được chuyển vào tài khoản bưu điện Yucho vào ngày 25 hàng tháng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-家賃",
        "jp": "家賃",
        "reading": "やちん",
        "vi": "tiền thuê nhà",
        "ex": "大家《おおや》さんの 口座《こうざ》へ 毎月《まいつき》 末日《まつじつ》までに 家賃《やちん》を 振《ふ》り込《こ》みます。",
        "exVi": "Cuối mỗi tháng tôi chuyển khoản tiền nhà vào tài khoản chủ nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-公共料金",
        "jp": "公共料金",
        "reading": "こうきょうりょうきん",
        "vi": "tiền điện nước gas công cộng",
        "ex": "コンビニでも 公共料金《こうきょうりょうきん》が 払《はら》えます。",
        "exVi": "Có thể đóng tiền điện nước ở konbini.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-自動引き落とし",
        "jp": "自動引き落とし",
        "reading": "じどうひきおとし",
        "vi": "trừ tiền tự động từ tài khoản",
        "ex": "家賃《やちん》を 口座《こうざ》からの 自動《じどう》引《ひ》き落《お》としに します。",
        "exVi": "Cài đặt trừ tiền nhà tự động từ tài khoản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-振込先",
        "jp": "振込先",
        "reading": "ふりこみさき",
        "vi": "nơi/tài khoản nhận chuyển khoản",
        "ex": "用紙《ようし》に 振込先《ふりこみさき》の 口座番号《こうざばんごう》を 書《か》きます。",
        "exVi": "Viết số tài khoản người nhận vào phiếu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-支店",
        "jp": "支店",
        "reading": "してん",
        "vi": "chi nhánh",
        "ex": "渋谷《しぶや》支店《してん》の 窓口《まどぐち》で 手続《てつづ》きを します。",
        "exVi": "Làm thủ tục tại quầy chi nhánh Shibuya.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10v-kouza-bangou",
        "jp": "口座番号",
        "reading": "こうざばんごう",
        "vi": "số tài khoản",
        "ex": "口座番号《こうざばんごう》は 1234567 です。",
        "exVi": "Số tài khoản là 1234567.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l10-exp-hikiotoshi",
        "jp": "引き落とし",
        "reading": "ひきおとし",
        "vi": "trừ tiền tự động từ tài khoản",
        "ex": "電気代《でんきだい》は 毎月《まいつき》 口座《こうざ》から 引《ひ》き落《お》としに なります。",
        "exVi": "Tiền điện hằng tháng được tự động trừ từ tài khoản.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l10v-exp-1",
        "isExpanded": true,
        "jp": "通帳記帳",
        "reading": "つうちょうきちょう",
        "vi": "việc cập nhật giao dịch vào sổ ngân hàng",
        "ex": "ATMに 通帳《つうちょう》を 入《い》れて 月末《げつまつ》に 通帳《つうちょう》 記帳《きちょう》を します。",
        "exVi": "Cuối tháng tôi đút sổ vào máy ATM để in cập nhật giao dịch.",
        "layer": "n4"
      },
      {
        "id": "l10v-exp-2",
        "isExpanded": true,
        "jp": "両替",
        "reading": "りょうがえ",
        "vi": "việc đổi tiền (ngoại tệ hoặc tiền lẻ)",
        "ex": "旅行《りょこう》の 前《まえ》に 空港《くうこう》や 銀行《ぎんこう》で 日本円《にほんえん》から ドルへ 両替《りょうがえ》します。",
        "exVi": "Trước chuyến đi tôi ra sân bay hoặc ngân hàng đổi yên sang đô-la.",
        "layer": "n4"
      },
      {
        "id": "l10v-exp-3",
        "isExpanded": true,
        "jp": "お引き出し",
        "reading": "おひきだし",
        "vi": "rút tiền (trên màn hình ATM)",
        "ex": "現金《げんきん》を 下《お》ろすときは 画面《がめん》の「お引《ひ》き出《だ》し」を タッチします。",
        "exVi": "Lúc rút tiền mặt thì chạm vào nút ‘Rút tiền’ trên màn hình ATM.",
        "layer": "core"
      },
      {
        "id": "l10v-exp-4",
        "isExpanded": true,
        "jp": "お預け入れ",
        "reading": "おあずけいれ",
        "vi": "nạp tiền vào tài khoản",
        "ex": "手元《てもと》の 現金《げんきん》を 口座《こうざ》に 入《い》れるときは「お預《あず》け入《い》れ」を 押《お》します。",
        "exVi": "Khi nộp tiền mặt vào tài khoản thì bấm nút ‘Gửi tiền vào’.",
        "layer": "n4"
      },
      {
        "id": "l10v-exp-5",
        "isExpanded": true,
        "jp": "口座振替",
        "reading": "こうざふりかえ",
        "vi": "trích nợ tự động qua tài khoản",
        "ex": "電気代《でんきだい》や 水道代《すいどうだい》を 口座《こうざ》振替《ふりかえ》に すると 払《はら》い忘《わす》れが ありません。",
        "exVi": "Đăng ký trừ tự động tiền điện nước qua tài khoản sẽ không bao giờ bị quên.",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l10-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l10v-hitsuyou",
        "jp": "必要な",
        "reading": "ひつよう",
        "vi": "cần thiết / sự cần thiết",
        "ex": "在留《ざいりゅう》カードが 必要《ひつよう》です。",
        "exVi": "Cần có thẻ cư trú.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-大切な",
        "jp": "大切な",
        "reading": "たいせつな",
        "vi": "quan trọng",
        "ex": "暗証番号《あんしょうばんごう》と 通帳《つうちょう》は 他人《たにん》に 教《おし》えてはいけない 大切《たいせつ》な 情報《じょうほう》です。",
        "exVi": "Mã PIN và sổ ngân hàng là thông tin quan trọng tuyệt đối không tiết lộ cho người khác.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-安全な",
        "jp": "安全な",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "二段階《にだんかい》 認証《にんしょう》を 設定《せってい》して 安全《あんぜん》に ネットバンキングを 使《つか》っています。",
        "exVi": "Tôi bật xác thực hai bước để dùng ngân hàng trực tuyến cho an toàn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-危険な",
        "jp": "危険な",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "怪《あや》しい リンクから ログインすると 口座《こうざ》を 悪用《あくよう》されるので 危険《きけん》です。",
        "exVi": "Đăng nhập từ đường link lạ rất nguy hiểm vì dễ bị lợi dụng tài khoản.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-正確な",
        "jp": "正確な",
        "reading": "せいかくな",
        "vi": "chính xác",
        "ex": "口座番号《こうざばんごう》と 支店名《してんめい》が 正確《せいかく》でないと 送金《そうきん》エラーに なります。",
        "exVi": "Số tài khoản và tên chi nhánh không chính xác thì chuyển tiền sẽ báo lỗi.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "同じ《おなじ》 銀行《ぎんこう》の ATM 同士《どうし》なら 手順《てじゅん》も 簡単《かんたん》で 手数料《てすうりょう》も 安《やす》いです。",
        "exVi": "Chuyển giữa cùng hệ thống ngân hàng vừa đơn giản vừa ít phí.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-複雑な",
        "jp": "複雑な",
        "reading": "ふくざつな",
        "vi": "phức tạp",
        "ex": "初めて《はじめて》の 国際《こくさい》 送金《そうきん》は 記入《きにゅう》する 項目《こうもく》が 多《おお》くて 複雑《ふくざつ》に 感《かん》じました。",
        "exVi": "Lần đầu chuyển tiền quốc tế thấy nhiều mục phải điền nên hơi phức tạp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "通帳《つうちょう》が なくても スマホ アプリで 残高《ざんだか》 確認《かくにん》が できて とても 便利《べんり》です。",
        "exVi": "Không cần sổ giấy vẫn kiểm tra số dư ngay trên điện thoại rất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "土日《どにち》は ATMの 手数料《てすうりょう》が かかったり 振込《ふりこみ》が 翌営業日《よくえいぎょうび》に なったりして 不便《ふべん》です。",
        "exVi": "Cuối tuần rút tiền bị mất phí hoặc chuyển khoản chậm sang ngày làm việc nên hơi bất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l10v-早い",
        "jp": "早い",
        "reading": "はやい",
        "vi": "Sớm; nhanh",
        "ex": "平日の《へいじつの》 15時《じゅうごじ》より 早《はや》く 振《ふ》り込《こ》むと 当日《とうじつ》中《ちゅう》に 相手《あいて》に 届《とど》きます。",
        "exVi": "Chuyển trước 3 giờ chiều ngày thường thì tiền tới tay người nhận ngay trong ngày.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l10v-遅い",
        "jp": "遅い",
        "reading": "おそい",
        "vi": "Muộn; chậm",
        "ex": "15時《じゅうごじ》を 過《す》ぎて 遅《おそ》く 振込《ふりこみ》すると 入金《にゅうきん》 確認《かくにん》は 明日《あした》に なります。",
        "exVi": "Chuyển tiền muộn sau 3 giờ chiều thì phải hôm sau bên nhận mới thấy tiền vào.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l10v-高い",
        "jp": "高い",
        "reading": "たかい",
        "vi": "cao / đắt",
        "ex": "他行《たこう》宛《あ》ての 窓口《まどぐち》 振込《ふりこみ》は ATMより 手数料《てすうりょう》が 高《たか》いです。",
        "exVi": "Chuyển khoản liên ngân hàng tại quầy phí cao hơn thao tác ở máy ATM.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l10v-安い",
        "jp": "安い",
        "reading": "やすい",
        "vi": "Rẻ",
        "ex": "銀行《ぎんこう》の アプリから 送金《そうきん》すると 手数料《てすうりょう》が 一番《いちばん》 安《やす》く 済《す》みます。",
        "exVi": "Chuyển tiền qua ứng dụng ngân hàng tiết kiệm phí nhất.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      }
    ]
  },
  {
    "id": "l10-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l10v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "キャッシュカードを なくしたら 悪用《あくよう》を 防《ふせ》ぐため すぐ 銀行《ぎんこう》へ 電話《でんわ》します。",
        "exVi": "Nếu làm mất thẻ ATM thì phải gọi ngay cho ngân hàng để khóa thẻ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-必ず",
        "jp": "必ず",
        "reading": "かならず",
        "vi": "nhất định / chắc chắn",
        "ex": "ATMの 前《まえ》を 離《はな》れるとき カードと 現金《げんきん》を 取《と》り忘《わす》れていないか 必《かなら》ず 確《たし》かめます。",
        "exVi": "Rời máy ATM nhất định phải kiểm tra xem đã lấy lại thẻ và tiền mặt chưa.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "今月《こんげつ》の 電気代《でんきだい》と 携帯代《けいたいだい》は 口座《こうざ》から もう 引《ひ》き落《お》とされました。",
        "exVi": "Tiền điện và tiền điện thoại tháng này đã được trừ tự động khỏi tài khoản rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "新《あたら》しく 申《もう》し込《こ》んだ クレジットカードは まだ 届《とど》いていません。",
        "exVi": "Thẻ tín dụng mới đăng ký vẫn chưa được gửi tới.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-全部",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "Toàn bộ, tất cả",
        "ex": "月末《げつまつ》に 家賃《やちん》や 光熱費《こうねつひ》を 引《ひ》かれる 前《まえ》に お金《かね》を 全部《ぜんぶ》 おろさないようにします。",
        "exVi": "Cuối tháng trước khi bị trừ tiền nhà và điện nước tôi tránh rút sạch hết tiền.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "日本円《にほんえん》から ドルへの 両替《りょうがえ》 手数料《てすうりょう》が 少《すこ》し 上《あ》がりました。",
        "exVi": "Phí đổi ngoại tệ từ yên Nhật sang đô-la có tăng lên một chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "振込《ふりこみ》先《さき》の 番号《ばんごう》を 間違《まちが》えないように 画面《がめん》を ゆっくり 確《たし》かめて 押《お》します。",
        "exVi": "Để không nhập sai số tài khoản nhận tôi nhìn kỹ màn hình bấm từ tốn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "月末《げつまつ》の ATMは 大変《たいへん》 混《こ》むので 午前中《ごぜんちゅう》 早《はや》く 済《す》ませました。",
        "exVi": "Cây ATM cuối tháng đông nghịt nên tôi ra làm sớm từ buổi sáng.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "通帳《つうちょう》が 満欄《まんらん》に なったら 時々《ときどき》、ATMで 新《あたら》しい 通帳《つうちょう》に 繰越《くりこし》します。",
        "exVi": "Khi sổ tiết kiệm đầy trang thì thỉnh thoảng ra máy ATM in sang cuốn mới.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l10v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "家計《かけい》を 見直《みなお》すため 銀行《ぎんこう》 アプリで 残高《ざんだか》を 毎日《まいにち》 チェックしています。",
        "exVi": "Để quản lý chi tiêu mỗi ngày tôi đều kiểm tra số dư trên ứng dụng ngân hàng.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l10-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l10v-口座を作りたいです",
        "jp": "口座を作りたいです",
        "reading": "こうざをつくりたいです",
        "vi": "tôi muốn mở tài khoản",
        "ex": "すみません、新《あたら》しく 口座《こうざ》を 作《つく》りたいです。",
        "exVi": "Xin lỗi, tôi muốn mở tài khoản mới.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-カードをなくしました",
        "jp": "カードをなくしました",
        "reading": "カードをなくしました",
        "vi": "tôi làm mất thẻ rồi",
        "ex": "キャッシュカードを なくしました。止《と》めてください。",
        "exVi": "Tôi mất thẻ ATM rồi, nhờ anh/chị khóa giúp.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-暗証番号を忘れました",
        "jp": "暗証番号を忘れました",
        "reading": "あんしょうばんごうをわすれました",
        "vi": "tôi quên mã PIN rồi",
        "ex": "すみません、暗証番号《あんしょうばんごう》を 忘《わす》れました。",
        "exVi": "Xin lỗi, tôi quên mất mã PIN rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-振込をしたいです",
        "jp": "振込をしたいです",
        "reading": "ふりこみをしたいです",
        "vi": "tôi muốn chuyển khoản",
        "ex": "ATMで 家賃《やちん》の 振込《ふりこみ》を したいです。",
        "exVi": "Tôi muốn chuyển khoản tiền nhà tại cây ATM.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-手数料はいくらですか",
        "jp": "手数料はいくらですか",
        "reading": "てすうりょうはいくらですか",
        "vi": "phí giao dịch bao nhiêu ạ",
        "ex": "送金《そうきん》の 手数料《てすうりょう》は いくらですか。",
        "exVi": "Phí chuyển tiền là bao nhiêu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-残高を確認したいです",
        "jp": "残高を確認したいです",
        "reading": "ざんだかをかくにんしたいです",
        "vi": "tôi muốn kiểm tra số dư",
        "ex": "通帳《つうちょう》で 残高《ざんだか》を 確認《かくにん》したいです。",
        "exVi": "Tôi muốn kiểm tra số dư qua sổ tiết kiệm.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-住所を変更したいです",
        "jp": "住所を変更したいです",
        "reading": "じゅうしょをへんこうしたいです",
        "vi": "tôi muốn đổi địa chỉ",
        "ex": "引《ひ》っ越《こ》したので、住所《じゅうしょ》を 変更《へんこう》したいです。",
        "exVi": "Vì mới chuyển nhà nên tôi muốn đổi địa chỉ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-再発行をお願いします",
        "jp": "再発行をお願いします",
        "reading": "さいはっこうをおねがいします",
        "vi": "nhờ cấp lại giúp tôi",
        "ex": "カードを なくしたので 再発行《さいはっこう》を お願《ねが》いします。",
        "exVi": "Tôi làm mất thẻ nên nhờ cấp lại giúp ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l10v-本人確認をします",
        "jp": "本人確認をします",
        "reading": "ほんにんかくにんをします",
        "vi": "chúng tôi xác minh danh tính",
        "ex": "「すみません、在留《ざいりゅう》カードで 本人《ほんにん》確認《かくにん》を します。」",
        "exVi": "Xin phép kiểm tra thẻ cư trú để xác minh danh tính.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l10v-暗証番号を入力してください",
        "jp": "暗証番号を入力してください",
        "reading": "あんしょうばんごうをにゅうりょくしてください",
        "vi": "xin mời nhập mã PIN",
        "ex": "「画面《がめん》に 四桁《よんけた》の 暗証番号《あんしょうばんごう》を 入力《にゅうりょく》してください。」",
        "exVi": "Vui lòng nhập mã PIN 4 chữ số trên màn hình.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l10v-少々お待ちください",
        "jp": "少々お待ちください",
        "reading": "しょうしょうおまちください",
        "vi": "Xin vui lòng đợi một chút",
        "ex": "口座《こうざ》 開設《かいせつ》の 本人《ほんにん》 確認《かくにん》中《ちゅう》に「少々《しょうしょう》 お待《ま》ちください」と 案内《あんない》されました。",
        "exVi": "Trong lúc đối chiếu giấy tờ mở tài khoản nhân viên mời ‘Xin vui lòng đợi chút ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l10v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "ATMでの 操作《そうさ》が 終《お》わると 画面《がめん》に「ご利用《りよう》 ありがとうございました」と 表示《ひょうじ》されます。",
        "exVi": "Thao tác ATM xong màn hình hiện dòng ‘Xin cảm ơn quý khách đã sử dụng dịch vụ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l10-exp-phr-1",
        "jp": "口座を開設したいのですが",
        "reading": "こうざをかいせつしたいのですが",
        "vi": "Tôi muốn mở tài khoản ngân hàng ạ.",
        "ex": "すみません、新《あたら》しく 口座《こうざ》を 開設《かいせつ》したいのですが。",
        "exVi": "Xin lỗi, tôi muốn mở mới một tài khoản ngân hàng ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l10-exp-phr-2",
        "jp": "キャッシュカードをなくしました",
        "reading": "キャッシュカードをなくしました",
        "vi": "Tôi làm mất thẻ rút tiền ATM rồi.",
        "ex": "カードを なくしたので、すぐ 止《と》めていただけますか。",
        "exVi": "Vì tôi làm mất thẻ nên khóa giúp tôi ngay được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l10-exp-phr-3",
        "jp": "振込の方法を教えてください",
        "reading": "ふりこみのほうほうをおしえてください",
        "vi": "Chỉ giúp tôi cách chuyển khoản với.",
        "ex": "この ATMで 家賃《やちん》の 振込《ふりこみ》の 方法《ほうほう》を 教《おし》えてください。",
        "exVi": "Chỉ giúp tôi cách chuyển khoản tiền nhà trên cây ATM này ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l10v-exp-6",
        "isExpanded": true,
        "jp": "口座を作りたいのですが",
        "reading": "こうざをつくりたいのですが",
        "vi": "Tôi muốn mở tài khoản ngân hàng ạ",
        "ex": "窓口《まどぐち》で「新《あたら》しく 口座《こうざ》を 作《つく》りたいのですが」と 相談《そうだん》します。",
        "exVi": "Tôi ra quầy hỏi ‘Tôi muốn mở mới một tài khoản ngân hàng ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l10v-exp-7",
        "isExpanded": true,
        "jp": "振込手数料はいくらですか",
        "reading": "ふりこみてすうりょうはいくらですか",
        "vi": "Phí chuyển khoản là bao nhiêu ạ?",
        "ex": "海外《かいがい》 送金《そうきん》の 前《まえ》に「振込《ふりこみ》 手数料《てすうりょう》は いくらですか」と 確認《かくにん》します。",
        "exVi": "Trước khi chuyển tiền ra nước ngoài tôi hỏi ‘Phí chuyển khoản là bao nhiêu ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l10-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l10v-card",
        "jp": "キャッシュカード",
        "reading": "キャッシュカード",
        "vi": "thẻ ATM (thẻ rút tiền ngân hàng)",
        "ex": "キャッシュカードは 一週間《いっしゅうかん》で 家《いえ》に 届《とど》きます。",
        "exVi": "Thẻ ATM sẽ được gửi về nhà sau 1 tuần.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-moushikomisho",
        "jp": "申込書",
        "reading": "もうしこみしょ",
        "vi": "đơn đăng ký (mở tài khoản...)",
        "ex": "銀行《ぎんこう》の 窓口《まどぐち》で 新《あたら》しい 申込書《もうしこみしょ》を もらって 記入《きにゅう》します。",
        "exVi": "Tôi lấy đơn đăng ký mới ở quầy ngân hàng và điền thông tin.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-rishi",
        "jp": "利子",
        "reading": "りし",
        "vi": "tiền lãi (ngân hàng trả)",
        "ex": "利子《りし》は 少《すこ》しです。",
        "exVi": "Tiền lãi thì ít thôi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-chokin",
        "jp": "貯金",
        "reading": "ちょきん",
        "vi": "tiền tiết kiệm / việc tiết kiệm (ôn Bài 9)",
        "ex": "毎月《まいげつ》、貯金《ちょきん》します。",
        "exVi": "Mỗi tháng tôi đều tiết kiệm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kouka",
        "jp": "硬貨",
        "reading": "こうか",
        "vi": "tiền xu",
        "ex": "硬貨《こうか》も 預《あず》けられます。",
        "exVi": "Tiền xu cũng gửi vào được.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-gamen",
        "jp": "画面",
        "reading": "がめん",
        "vi": "màn hình (ATM, điện thoại...)",
        "ex": "ATMの 画面《がめん》で「お引《ひ》き出《だ》し」ボタンを 押《お》します。",
        "exVi": "Tôi bấm nút ‘Rút tiền’ trên màn hình cây ATM.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-button",
        "jp": "ボタン",
        "reading": "ボタン",
        "vi": "nút bấm",
        "ex": "「引《ひ》き出《だ》し」の ボタンを 押《お》してください。",
        "exVi": "Hãy bấm nút “Rút tiền”.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-gendogaku",
        "jp": "限度額",
        "reading": "げんどがく",
        "vi": "hạn mức (số tiền tối đa rút / chuyển trong ngày)",
        "ex": "限度額《げんどがく》は 五十万円《ごじゅうまんえん》です。",
        "exVi": "Hạn mức là 500.000 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-eigyou",
        "jp": "営業時間",
        "reading": "えいぎょうじかん",
        "vi": "giờ làm việc / giờ giao dịch",
        "ex": "営業時間《えいぎょうじかん》を 確認《かくにん》します。",
        "exVi": "Tôi kiểm tra giờ giao dịch.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-heijitsu",
        "jp": "平日",
        "reading": "へいじつ",
        "vi": "ngày thường (ôn Bài 9)",
        "ex": "窓口《まどぐち》は 平日《へいじつ》だけです。",
        "exVi": "Quầy giao dịch chỉ mở ngày thường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-donichi",
        "jp": "土日",
        "reading": "どにち",
        "vi": "thứ Bảy & Chủ nhật",
        "ex": "土日《どにち》は ATMだけ 使《つか》えます。",
        "exVi": "Thứ Bảy, Chủ nhật chỉ dùng được ATM.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-keta",
        "jp": "桁",
        "reading": "けた",
        "vi": "chữ số (đếm số chữ số của một con số)",
        "ex": "口座番号《こうざばんごう》は 七桁《ななけた》です。",
        "exVi": "Số tài khoản gồm 7 chữ số.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kazoku",
        "jp": "家族",
        "reading": "かぞく",
        "vi": "gia đình",
        "ex": "家族《かぞく》に 送金《そうきん》します。",
        "exVi": "Tôi gửi tiền cho gia đình.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-aite",
        "jp": "相手",
        "reading": "あいて",
        "vi": "phía bên kia / người nhận",
        "ex": "振込《ふりこみ》の ときは 相手《あいて》の 口座番号《こうざばんごう》と 名義人《めいぎにん》が 必要《ひつよう》です。",
        "exVi": "Khi chuyển khoản cần biết số tài khoản và tên chủ tài khoản bên nhận.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kaigai",
        "jp": "海外",
        "reading": "かいがい",
        "vi": "nước ngoài / hải ngoại",
        "ex": "海外《かいがい》送金《そうきん》は 三日《みっか》ぐらい かかります。",
        "exVi": "Gửi tiền ra nước ngoài mất khoảng 3 ngày.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kawase",
        "jp": "為替",
        "reading": "かわせ",
        "vi": "tỷ giá hối đoái",
        "ex": "今日《きょう》の 為替《かわせ》を 見《み》ます。",
        "exVi": "Tôi xem tỷ giá hôm nay.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-doru",
        "jp": "ドル",
        "reading": "ドル",
        "vi": "đô la (tiền Mỹ)",
        "ex": "五万円《ごまんえん》は 約《やく》330ドルです。",
        "exVi": "50.000 yên khoảng 330 đô la.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-nissuu",
        "jp": "日数",
        "reading": "にっすう",
        "vi": "số ngày (mất bao nhiêu ngày)",
        "ex": "日数《にっすう》は 三日《みっか》ぐらいです。",
        "exVi": "Số ngày mất khoảng 3 ngày.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-yaku",
        "jp": "約",
        "reading": "やく",
        "vi": "khoảng / xấp xỉ (đặt trước con số)",
        "ex": "約《やく》三日《みっか》で 届《とど》きます。",
        "exVi": "Khoảng 3 ngày là đến nơi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kuni",
        "jp": "国",
        "reading": "くに",
        "vi": "đất nước / quê hương",
        "ex": "国《くに》の 家族《かぞく》に 電話《でんわ》します。",
        "exVi": "Tôi gọi điện cho gia đình ở quê.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-yuucho",
        "jp": "ゆうちょ銀行",
        "reading": "ゆうちょぎんこう",
        "vi": "ngân hàng bưu điện Yuucho (ngân hàng của bưu điện Nhật)",
        "ex": "ゆうちょ銀行《ぎんこう》の ATMは 郵便局《ゆうびんきょく》に あります。",
        "exVi": "ATM của ngân hàng Yuucho có ở bưu điện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-genkin-kakitome",
        "jp": "現金書留",
        "reading": "げんきんかきとめ",
        "vi": "thư bảo đảm gửi tiền mặt (gửi tiền mặt qua bưu điện trong nước Nhật)",
        "ex": "現金書留《げんきんかきとめ》で 一万円《いちまんえん》を 送《おく》ります。",
        "exVi": "Tôi gửi 10.000 yên bằng thư bảo đảm tiền mặt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kakitome",
        "jp": "書留",
        "reading": "かきとめ",
        "vi": "thư / bưu phẩm bảo đảm (có theo dõi, ký nhận)",
        "ex": "大切《たいせつ》な 紙《かみ》は 書留《かきとめ》で 送《おく》ります。",
        "exVi": "Giấy tờ quan trọng thì gửi bằng thư bảo đảm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-fuutou",
        "jp": "封筒",
        "reading": "ふうとう",
        "vi": "phong bì (ôn Bài 8)",
        "ex": "現金書留《げんきんかきとめ》の 封筒《ふうとう》は 二十一円《にじゅういちえん》です。",
        "exVi": "Phong bì chuyên dụng cho thư bảo đảm tiền mặt là 21 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kitte",
        "jp": "切手",
        "reading": "きって",
        "vi": "tem thư (ôn Bài 8)",
        "ex": "切手《きって》を 貼《は》ります。",
        "exVi": "Tôi dán tem.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-hagaki",
        "jp": "葉書",
        "reading": "はがき",
        "vi": "bưu thiếp (ôn Bài 8)",
        "ex": "葉書《はがき》を 送《おく》ります。",
        "exVi": "Tôi gửi bưu thiếp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-kozutsumi",
        "jp": "小包",
        "reading": "こづつみ",
        "vi": "bưu kiện nhỏ (ôn Bài 8)",
        "ex": "小包《こづつみ》は 一週間《いっしゅうかん》で 届《とど》きます。",
        "exVi": "Bưu kiện nhỏ khoảng 1 tuần là đến.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l10v-soukin-bd",
        "jp": "郵便為替",
        "reading": "ゆうびんかわせ",
        "vi": "lệnh chuyển tiền qua bưu điện (gửi tiền cho người không có tài khoản)",
        "ex": "郵便為替《ゆうびんかわせ》で 送金《そうきん》できます。",
        "exVi": "Có thể gửi tiền bằng lệnh chuyển tiền bưu điện.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l10vb-作る",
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
    "id": "l10vb-hiraku",
    "jp": "開く",
    "reading": "ひらく",
    "group": "I",
    "vi": "mở (tài khoản, cửa, sách) / tổ chức",
    "masu": "開きます",
    "te": "開いて",
    "particle": "[Tài khoản / cửa hàng] を 開く",
    "structure": "[Cái gì] を 開きます",
    "usage": "Dùng với mở tài khoản ngân hàng, mở cửa hàng hoặc mở tiệc/hội nghị.",
    "ex": "日本《にほん》に 来《き》て すぐ 銀行《ぎんこう》 口座《こうざ》を 開《ひら》きました。",
    "exVi": "Sang Nhật xong tôi mở tài khoản ngân hàng ngay.",
    "useCases": [
      {
        "label": "Mở tài khoản ngân hàng",
        "phrase": "口座を開く",
        "meaning": "Làm thủ tục mở tài khoản mới ở quầy.",
        "ex": "郵便局《ゆうびんきょく》で ゆうちょ銀行《ぎんこう》の 口座《こうざ》を 開《ひら》きたいです。",
        "exVi": "Tôi muốn mở tài khoản ngân hàng Yucho tại bưu điện."
      },
      {
        "label": "Mở sách / trang web",
        "phrase": "ページを開く",
        "meaning": "Mở trang tài liệu hoặc màn hình.",
        "ex": "教科書《きょうかしょ》の 三十ページを 開《ひら》いてください。",
        "exVi": "Hãy mở sách giáo khoa trang 30."
      },
      {
        "label": "Tổ chức tiệc / họp",
        "phrase": "パーティーを開く",
        "meaning": "Mở buổi gặp mặt, liên hoan.",
        "ex": "友達《ともだち》の 合格《ごうかく》 お祝《いわ》い パーティーを 開《ひら》きます。",
        "exVi": "Tổ chức tiệc chúc mừng bạn thi đỗ."
      }
    ]
  },
  {
    "id": "l10vb-閉じる",
    "jp": "閉じる",
    "reading": "とじる",
    "group": "II",
    "vi": "đóng lại (sổ, tài khoản, mắt)",
    "masu": "閉じます",
    "te": "閉じて",
    "particle": "[Tài khoản / sách / mắt] を 閉じる",
    "structure": "[Cái gì] を 閉じます",
    "usage": "Đóng sách, khép mắt hoặc đóng tài khoản (khác 閉める dùng cho cửa).",
    "ex": "帰国《きこく》の 前《まえ》に この 銀行《ぎんこう》 口座《こうざ》を 閉《と》じます。",
    "exVi": "Trước khi về nước tôi đóng tài khoản ngân hàng này.",
    "useCases": [
      {
        "label": "Đóng sách / tài liệu",
        "phrase": "本を閉じる",
        "meaning": "Gấp sách lại sau khi đọc xong.",
        "ex": "テストを 始《はじ》めるので 教科書《きょうかしょ》を 閉《と》じてください。",
        "exVi": "Bắt đầu làm bài kiểm tra nên hãy gấp sách giáo khoa lại."
      },
      {
        "label": "Nhắm mắt nghỉ ngơi",
        "phrase": "目を閉じる",
        "meaning": "Khép mắt thư giãn khi mỏi.",
        "ex": "電車《でんしゃ》の 中《なか》で 目《め》を 閉《と》じて 少《すこ》し 休《やす》みました。",
        "exVi": "Trên tàu tôi nhắm mắt nghỉ ngơi một lát."
      },
      {
        "label": "Đóng cửa sổ màn hình/cơ sở",
        "phrase": "窓口を閉じる",
        "meaning": "Kết thúc giờ giao dịch ở quầy.",
        "ex": "この 銀行《ぎんこう》は 午後《ごご》 三時《さんじ》に 窓口《まどぐち》を 閉《と》じます。",
        "exVi": "Ngân hàng này đóng quầy giao dịch lúc 3 giờ chiều."
      }
    ]
  },
  {
    "id": "l10vb-azukeru",
    "jp": "預ける",
    "reading": "あずける",
    "group": "II",
    "vi": "gửi (tiền, hành lý)",
    "masu": "預けます",
    "te": "預けて",
    "particle": "[Tiền / đồ] を [Nơi / ai] に 預ける",
    "structure": "[Vật] を [Nơi] に 預けます",
    "usage": "Gửi tiền vào ngân hàng hoặc gửi hành lý giữ hộ tại quầy.",
    "ex": "銀行《ぎんこう》の ATMで 給料《きゅうりょう》を 口座《こうざ》に 預《あず》けます。",
    "exVi": "Tôi gửi tiền lương vào tài khoản qua cây ATM.",
    "useCases": [
      {
        "label": "Gửi tiền vào ngân hàng",
        "phrase": "お金を預ける",
        "meaning": "Nạp tiền mặt vào tài khoản tiết kiệm.",
        "ex": "毎月《まいつき》 少《すこ》しずつ 銀行《ぎんこう》に 貯金《ちょきん》を 預《あず》けています。",
        "exVi": "Mỗi tháng tôi gửi tiết kiệm một ít vào ngân hàng."
      },
      {
        "label": "Gửi hành lý ở khách sạn/tủ đồ",
        "phrase": "荷物を預ける",
        "meaning": "Gửi túi lớn để đi chơi cho nhẹ.",
        "ex": "フロントに 大《おお》きい スーツケースを 預《あず》けて 観光《かんこう》します。",
        "exVi": "Gửi vali to ở quầy lễ tân rồi đi tham quan."
      },
      {
        "label": "Gửi con / giữ đồ hộ",
        "phrase": "鍵を預ける",
        "meaning": "Nhờ người tin cậy giữ giúp đồ vật.",
        "ex": "大家《おおや》さんに スペアの 鍵《かぎ》を 預《あず》けておきます。",
        "exVi": "Tôi gửi sẵn chìa khóa dự phòng chỗ bác chủ nhà."
      }
    ]
  },
  {
    "id": "l10vb-hikidasu",
    "jp": "引き出す",
    "reading": "ひきだす",
    "group": "I",
    "vi": "rút (tiền) / kéo ra",
    "masu": "引き出します",
    "te": "引き出して",
    "particle": "[Tiền] を [Tài khoản] から 引き出す",
    "structure": "[Tiền] を 引き出します",
    "usage": "Rút tiền mặt từ tài khoản ngân hàng hoặc máy ATM.",
    "ex": "ATMで 口座《こうざ》から 二万円《にまんえん》 引《ひ》き出《だ》しました。",
    "exVi": "Tôi đã rút 2 vạn yên từ tài khoản ở ATM.",
    "useCases": [
      {
        "label": "Rút tiền mặt tại ATM",
        "phrase": "現金を引き出す",
        "meaning": "Thao tác rút tiền tiêu dùng.",
        "ex": "手数料《てすうりょう》が 無料《むりょう》の 時間《じかん》に 現金《げんきん》を 引《ひ》き出《だ》します。",
        "exVi": "Tôi rút tiền mặt vào khung giờ miễn phí giao dịch."
      },
      {
        "label": "Rút tiền ở quầy giao dịch",
        "phrase": "窓口で引き出す",
        "meaning": "Dùng sổ và con dấu để rút số tiền lớn.",
        "ex": "通帳《つうちょう》と 印鑑《いんかん》を 持《も》って 銀行《ぎんこう》から 引《ひ》き出《だ》します。",
        "exVi": "Mang sổ và con dấu ra ngân hàng rút tiền."
      },
      {
        "label": "Rút gọn thông tin / tiềm năng",
        "phrase": "引き出しを開ける",
        "meaning": "Đọc thêm nghĩa gốc kéo ngăn kéo ra.",
        "ex": "机《つくえ》の 引《ひ》き出《だ》しから 印鑑《いんかん》を 出《だ》しました。",
        "exVi": "Tôi lấy con dấu từ ngăn kéo bàn ra."
      }
    ]
  },
  {
    "id": "l10vb-furikomu",
    "jp": "振り込む",
    "reading": "ふりこむ",
    "group": "I",
    "vi": "chuyển khoản",
    "masu": "振り込みます",
    "te": "振り込んで",
    "particle": "[Tiền] を [Tài khoản] に 振り込む",
    "structure": "[Số tiền] を [Nơi] に 振り込みます",
    "usage": "Chuyển tiền vào tài khoản của người nhận (trả tiền nhà, học phí).",
    "ex": "明日《あした》までに 大家《おおや》さんの 口座《こうざ》に 家賃《やちん》を 振《ふ》り込《こ》みます。",
    "exVi": "Trước ngày mai tôi chuyển khoản tiền nhà vào tài khoản chủ nhà.",
    "useCases": [
      {
        "label": "Chuyển tiền nhà / học phí",
        "phrase": "家賃を振り込む",
        "meaning": "Chuyển khoản định kỳ hằng tháng.",
        "ex": "銀行《ぎんこう》の 窓口《まどぐち》で 学校《がっこう》の 授業料《じゅぎょうりょう》を 振《ふ》り込《こ》みました。",
        "exVi": "Tôi đã chuyển khoản học phí ở quầy ngân hàng."
      },
      {
        "label": "Chuyển khoản qua ATM",
        "phrase": "ATMで振り込む",
        "meaning": "Chọn mục 振込 trên màn hình cây ATM.",
        "ex": "振込先《ふりこみさき》の 支店名《してんめい》を 入力《にゅうりょく》して 振《ふ》り込《こ》みます。",
        "exVi": "Nhập tên chi nhánh nhận rồi thực hiện chuyển khoản."
      },
      {
        "label": "Tiền lương được chuyển vào",
        "phrase": "給料が振り込まれる",
        "meaning": "Dạng bị động khi nhận tiền chuyển khoản.",
        "ex": "毎月《まいつき》 二十五日《にじゅうごにち》に アルバイトの 給料《きゅうりょう》が 振《ふ》り込《こ》まれます。",
        "exVi": "Ngày 25 hằng tháng lương làm thêm được chuyển vào tài khoản."
      }
    ]
  },
  {
    "id": "l10vb-送る",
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
    "id": "l10vb-払う",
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
    "id": "l10vb-kakuninsuru",
    "jp": "確認する",
    "reading": "かくにんする",
    "group": "III",
    "vi": "xác nhận / kiểm tra lại",
    "masu": "確認します",
    "te": "確認して",
    "particle": "[Thông tin / giấy tờ] を 確認する",
    "structure": "[Điều gì] を 確認します",
    "usage": "Đối chiếu lại số liệu, danh tính, lịch hẹn cho chính xác.",
    "ex": "受付《うけつけ》で 在留《ざいりゅう》カードの 番号《ばんごう》を 確認《かくにん》します。",
    "exVi": "Kiểm tra lại số thẻ cư trú tại quầy tiếp nhận.",
    "useCases": [
      {
        "label": "Xác minh danh tính / số dư",
        "phrase": "本人確認をする",
        "meaning": "Kiểm tra giấy tờ gốc hoặc số tiền trong tài khoản.",
        "ex": "通帳《つうちょう》を 記帳《きちょう》して 残高《ざんだか》を 確認《かくにん》しました。",
        "exVi": "Tôi cập nhật sổ ngân hàng và kiểm tra số dư."
      },
      {
        "label": "Kiểm tra lại giấy tờ / đơn",
        "phrase": "間違いがないか確認する",
        "meaning": "Rà soát thông tin trước khi nộp hay chuyển tiền.",
        "ex": "振込《ふりこみ》ボタンを 押《お》す 前《まえ》に 振込先《ふりこみさき》を 確認《かくにん》してください。",
        "exVi": "Trước khi bấm chuyển khoản hãy kiểm tra lại tài khoản nhận."
      },
      {
        "label": "Xác nhận lịch làm / lịch hẹn",
        "phrase": "予定を確認する",
        "meaning": "Hỏi lại thời gian cho chắc chắn.",
        "ex": "来週《らいしゅう》の シフトを 店長《てんちょう》に 確認《かくにん》したいです。",
        "exVi": "Tôi muốn xác nhận lại ca làm tuần sau với quản lý."
      }
    ]
  },
  {
    "id": "l10vb-変更する",
    "jp": "変更する",
    "reading": "へんこうする",
    "group": "III",
    "vi": "thay đổi / điều chỉnh",
    "masu": "変更します",
    "te": "変更して",
    "particle": "[Cái cũ] を [Cái mới] に 変更する",
    "structure": "[Cái gì] を 変更します",
    "usage": "Thay đổi thông tin đã đăng ký, lịch hẹn, ca làm hoặc kế hoạch.",
    "ex": "引《ひ》っ越《こ》したので 銀行《ぎんこう》の 住所《じゅうしょ》を 変更《へんこう》します。",
    "exVi": "Vì chuyển nhà nên tôi làm thủ tục đổi địa chỉ ngân hàng.",
    "useCases": [
      {
        "label": "Đổi thông tin cá nhân",
        "phrase": "住所を変更する",
        "meaning": "Cập nhật địa chỉ hay số điện thoại mới.",
        "ex": "郵便局《ゆうびんきょく》と 市役所《しやくしょ》で 住所《じゅうしょ》を 変更《へんこう》しました。",
        "exVi": "Tôi đã đổi địa chỉ ở bưu điện và tòa thị chính."
      },
      {
        "label": "Đổi ca làm / lịch hẹn",
        "phrase": "シフトを変更する",
        "meaning": "Điều chỉnh lịch trực hay ngày đi.",
        "ex": "試験《しけん》と 重《かさ》なったので アルバイトの 日《ひ》を 変更《へんこう》したいです。",
        "exVi": "Trùng ngày thi nên tôi muốn đổi ngày làm thêm."
      },
      {
        "label": "Thay đổi kế hoạch / mã PIN",
        "phrase": "計画を変更する",
        "meaning": "Sửa lại dự định ban đầu khi có phát sinh.",
        "ex": "天気《てんき》が 悪《わる》いので 旅行《りょこう》の 計画《けいかく》を 変更《へんこう》しました。",
        "exVi": "Thời tiết xấu nên tôi đã thay đổi kế hoạch du lịch."
      }
    ]
  },
  {
    "id": "l10vb-解約する",
    "jp": "解約する",
    "reading": "かいやくする",
    "group": "III",
    "vi": "hủy hợp đồng / đóng tài khoản",
    "masu": "解約します",
    "te": "解約して",
    "particle": "[Hợp đồng / thẻ / mạng] を 解約する",
    "structure": "[Cái gì] を 解約します",
    "usage": "Chấm dứt hợp đồng thuê nhà, điện thoại hoặc thẻ ngân hàng.",
    "ex": "帰国《きこく》が 決《き》まったので 携帯《けいたい》と 口座《こうざ》を 解約《かいやく》します。",
    "exVi": "Đã có lịch về nước nên tôi hủy hợp đồng điện thoại và đóng tài khoản.",
    "useCases": [
      {
        "label": "Đóng tài khoản ngân hàng",
        "phrase": "口座を解約する",
        "meaning": "Mang sổ, thẻ và giấy tờ tùy thân ra quầy.",
        "ex": "使《つか》わなくなった 銀行《ぎんこう》 口座《こうざ》を 窓口《まどぐち》で 解約《かいやく》しました。",
        "exVi": "Tôi đã đóng tài khoản ngân hàng không còn dùng nữa."
      },
      {
        "label": "Hủy hợp đồng phòng ở",
        "phrase": "アパートを解約する",
        "meaning": "Báo trước cho chủ nhà theo thời hạn hợp đồng.",
        "ex": "引《ひ》っ越《こ》しの 一か月《いっかげつ》 前《まえ》に 解約《かいやく》を 連絡《れんらく》します。",
        "exVi": "Báo hủy hợp đồng trước khi chuyển nhà 1 tháng."
      },
      {
        "label": "Hủy gói cước / thẻ tín dụng",
        "phrase": "カードを解約する",
        "meaning": "Ngưng sử dụng thẻ để tránh mất phí thường niên.",
        "ex": "クレジットカードを 解約《かいやく》したいときは 電話《でんわ》で 手続《てつづ》きします。",
        "exVi": "Khi muốn hủy thẻ tín dụng thì làm thủ tục qua điện thoại."
      }
    ]
  },
  {
    "id": "l10vb-なくす",
    "jp": "なくす",
    "reading": "なくす",
    "group": "I",
    "vi": "làm mất / đánh mất",
    "masu": "なくします",
    "te": "なくして",
    "particle": "[Đồ vật] を なくす",
    "structure": "[Cái gì] を なくしました",
    "usage": "Tha động từ: vô tình làm mất chìa khóa, thẻ hoặc ví.",
    "ex": "部屋《へや》の 鍵《かぎ》を なくして しまいました。",
    "exVi": "Tôi lỡ làm mất chìa khóa phòng mất rồi.",
    "useCases": [
      {
        "label": "Báo mất thẻ ngân hàng",
        "phrase": "カードをなくす",
        "meaning": "Phải khóa thẻ và làm lại ngay.",
        "ex": "キャッシュカードを なくしたら すぐ 銀行《ぎんこう》へ 電話《でんわ》します。",
        "exVi": "Làm mất thẻ ATM thì phải gọi ngay cho ngân hàng."
      },
      {
        "label": "Làm mất chìa khóa / ví",
        "phrase": "財布をなくす",
        "meaning": "Lên đồn cảnh sát (交番) trình báo.",
        "ex": "駅《えき》の 近《ちか》くで 財布《さいふ》を なくして 警察《けいさつ》に 相談《そうだん》しました。",
        "exVi": "Làm mất ví gần ga nên tôi đã ra hỏi cảnh sát."
      },
      {
        "label": "Làm mất đồ mượn",
        "phrase": "本をなくす",
        "meaning": "Bồi thường hoặc báo cho thư viện biết.",
        "ex": "図書館《としょかん》の 本《ほん》を なくさないように 気《き》をつけます。",
        "exVi": "Chú ý đừng làm mất sách của thư viện."
      }
    ]
  },
  {
    "id": "l10vb-盗まれる",
    "jp": "盗まれる",
    "reading": "ぬすまれる",
    "group": "II",
    "vi": "bị mất trộm / bị lấy cắp",
    "masu": "盗まれます",
    "te": "盗まれて",
    "particle": "[Đồ vật] を 盗まれる",
    "structure": "[Cái gì] を 盗まれました",
    "usage": "Thể bị động của 盗む: tài sản bị kẻ gian lấy mất.",
    "ex": "電車《でんしゃ》の 中《なか》で 財布《さいふ》を 盗《ぬす》まれました。",
    "exVi": "Tôi bị móc mất ví trên tàu điện.",
    "useCases": [
      {
        "label": "Trình báo bị trộm đồ",
        "phrase": "自転車を盗まれる",
        "meaning": "Báo công an hoặc quản lý bãi xe.",
        "ex": "鍵《かぎ》を かけ忘《わす》れて 自転車《じてんしゃ》を 盗《ぬす》まれました。",
        "exVi": "Quên khóa xe nên bị trộm mất xe đạp."
      },
      {
        "label": "Khóa thẻ khi bị trộm",
        "phrase": "カードを盗まれる",
        "meaning": "Khóa tài khoản khẩn cấp tránh mất tiền.",
        "ex": "パスポートと カードを 盗《ぬす》まれたら すぐ 届出《とどけで》を 出《だ》します。",
        "exVi": "Bị mất trộm hộ chiếu và thẻ phải trình báo ngay."
      },
      {
        "label": "Đề phòng trộm cắp",
        "phrase": "盗まれないように気をつける",
        "meaning": "Biện pháp bảo vệ tài sản nơi công cộng.",
        "ex": "荷物《にもつ》を 盗《ぬす》まれないように いつも 目《め》の 前《まえ》に 置《お》きます。",
        "exVi": "Luôn đặt hành lý trước mặt để không bị lấy trộm."
      }
    ]
  },
  {
    "id": "l10vb-再発行する",
    "jp": "再発行する",
    "reading": "さいはっこうする",
    "group": "III",
    "vi": "cấp lại (thẻ / giấy tờ)",
    "masu": "再発行します",
    "te": "再発行して",
    "particle": "[Thẻ / sổ] を 再発行する",
    "structure": "[Cái gì] を 再発行します",
    "usage": "Cấp lại bản mới khi bản cũ bị mất, hỏng hoặc rách.",
    "ex": "カードが 壊《こわ》れたので 窓口《まどぐち》で 再発行《さいはっこう》を 頼《たの》みました。",
    "exVi": "Thẻ bị hỏng nên tôi đã xin cấp lại tại quầy.",
    "useCases": [
      {
        "label": "Làm lại thẻ ATM / thẻ sinh viên",
        "phrase": "カードを再発行する",
        "meaning": "Thủ tục xin cấp thẻ thay thế.",
        "ex": "学生証《がくせいしょう》を なくしたので 学校《がっこう》で 再発行《さいはっこう》してもらいます。",
        "exVi": "Làm mất thẻ học sinh nên tôi xin trường cấp lại."
      },
      {
        "label": "Làm lại sổ ngân hàng",
        "phrase": "通帳を再発行する",
        "meaning": "Cấp sổ mới khi sổ cũ bị mất hoặc hết trang.",
        "ex": "通帳《つうちょう》が いっぱいに なったので 新《あたら》しく 再発行《さいはっこう》します。",
        "exVi": "Sổ tiết kiệm hết trang nên làm cấp sổ mới."
      },
      {
        "label": "Hỏi phí và thời gian cấp lại",
        "phrase": "再発行に何日かかりますか",
        "meaning": "Xác nhận phí dịch vụ và ngày nhận thẻ.",
        "ex": "再発行《さいはっこう》には 手数料《てすうりょう》と 一週間《いっしゅうかん》ぐらい かかります。",
        "exVi": "Cấp lại thẻ mất phí và mất khoảng 1 tuần."
      }
    ]
  },
  {
    "id": "l10vb-記入する",
    "jp": "記入する",
    "reading": "きにゅうする",
    "group": "III",
    "vi": "điền vào (biểu mẫu)",
    "masu": "記入します",
    "te": "記入して",
    "particle": "[Thông tin] を [Ô/Mẫu] に 記入する",
    "structure": "[Giấy tờ] に 記入します",
    "usage": "Trang trọng hơn 書く: dùng riêng cho việc điền đầy đủ thông tin vào form giấy.",
    "ex": "黒《くろ》い ボールペンで 申込書《もうしこみしょ》に 記入《きにゅう》してください。",
    "exVi": "Vui lòng điền vào đơn đăng ký bằng bút bi đen.",
    "useCases": [
      {
        "label": "Điền thông tin cá nhân",
        "phrase": "氏名と住所を記入する",
        "meaning": "Hoàn thiện các ô trống trên giấy tờ hành chính.",
        "ex": "印鑑《いんかん》の 前《まえ》に 本人《ほんにん》の 情報《じょうほう》を すべて 記入《きにゅう》します。",
        "exVi": "Điền đầy đủ thông tin cá nhân trước khi đóng dấu."
      },
      {
        "label": "Ghi phiếu gửi bưu điện",
        "phrase": "伝票に記入する",
        "meaning": "Điền nội dung hàng hóa và số điện thoại.",
        "ex": "内容物《ないようぶつ》の 欄《らん》に 「服《ふく》・お菓子《かし》」と 記入《きにゅう》しました。",
        "exVi": "Tôi đã điền 'Quần áo, bánh kẹo' vào mục đồ bên trong."
      },
      {
        "label": "Ghi phiếu khám bệnh",
        "phrase": "問診票に記入する",
        "meaning": "Điền triệu chứng, dị ứng tại quầy bệnh viện.",
        "ex": "アレルギーの 有無《うむ》を 用紙《ようし》に 正確《せいかく》に 記入《きにゅう》します。",
        "exVi": "Điền chính xác có bị dị ứng hay không vào tờ giấy."
      }
    ]
  },
  {
    "id": "l10vb-署名する",
    "jp": "署名する",
    "reading": "しょめいする",
    "group": "III",
    "vi": "ký tên",
    "masu": "署名します",
    "te": "署名して",
    "particle": "[Giấy tờ] に 署名する",
    "structure": "こちらに 署名します",
    "usage": "Ký tên xác nhận bằng tay vào hợp đồng, đơn từ hoặc mặt sau thẻ.",
    "ex": "契約書《けいやくしょ》の 下《した》の 欄《らん》に 自分《じぶん》の 名前《なまえ》を 署名《しょめい》します。",
    "exVi": "Ký tên của mình vào ô dưới cùng của hợp đồng.",
    "useCases": [
      {
        "label": "Ký tên thay cho con dấu",
        "phrase": "印鑑の代わりに署名する",
        "meaning": "Người nước ngoài thường ký tên khi chưa có dấu.",
        "ex": "印鑑《いんかん》が ないときは こちらに 自筆《じひつ》で 署名《しょめい》してください。",
        "exVi": "Nếu không có con dấu vui lòng tự tay ký tên vào đây."
      },
      {
        "label": "Ký mặt sau thẻ ngân hàng",
        "phrase": "カードの裏に署名する",
        "meaning": "Quy định bảo mật khi nhận thẻ mới.",
        "ex": "新《あたら》しい クレジットカードの 裏《うら》に 必《かなら》ず 署名《しょめい》します。",
        "exVi": "Nhất định phải ký tên ở mặt sau thẻ tín dụng mới."
      },
      {
        "label": "Ký nhận bưu phẩm",
        "phrase": "受取票に署名する",
        "meaning": "Ký xác nhận đã nhận hàng.",
        "ex": "宅配便《たくはいびん》を 受《う》け取《と》る ときに 署名《しょめい》を お願《ねが》いします。",
        "exVi": "Khi nhận bưu kiện vui lòng ký tên giúp."
      }
    ]
  },
  {
    "id": "l10vb-相談する",
    "jp": "相談する",
    "reading": "そうだんする",
    "group": "III",
    "vi": "trao đổi / hỏi ý kiến",
    "masu": "相談します",
    "te": "相談して",
    "particle": "[Ai] に / と [Việc] を 相談する",
    "structure": "[Ai] に 相談します",
    "usage": "Bàn bạc hoặc xin lời khuyên từ nhân viên quầy, bác sĩ hay bạn bè.",
    "ex": "窓口《まどぐち》の 人《ひと》に 書類《しょるい》の ことを 相談《そうだん》しました。",
    "exVi": "Tôi đã hỏi tư vấn nhân viên quầy về giấy tờ.",
    "useCases": [
      {
        "label": "Hỏi tư vấn thủ tục / ngân hàng",
        "phrase": "窓口で相談する",
        "meaning": "Hỏi khi chưa rõ quy trình.",
        "ex": "送金《そうきん》の 方法《ほうほう》が 分《わ》からないので 銀行《ぎんこう》で 相談《そうだん》します。",
        "exVi": "Không rõ cách chuyển tiền nên tôi hỏi tư vấn ở ngân hàng."
      },
      {
        "label": "Bàn bạc đổi ca / lịch trình",
        "phrase": "店長に相談する",
        "meaning": "Trao đổi tìm phương án phù hợp hai bên.",
        "ex": "テスト期間中《きかんちゅう》の シフトについて 店長《てんちょう》に 相談《そうだん》したいです。",
        "exVi": "Em muốn trao đổi với quản lý về ca làm trong kỳ thi."
      },
      {
        "label": "Xin lời khuyên tương lai",
        "phrase": "将来について相談する",
        "meaning": "Hỏi ý kiến thầy cô hoặc gia đình.",
        "ex": "進学《しんがく》するかどうか 家族《かぞく》と よく 相談《そうだん》します。",
        "exVi": "Tôi bàn bạc kỹ với gia đình xem có học lên không."
      }
    ]
  },
  {
    "id": "l10vb-質問する",
    "jp": "質問する",
    "reading": "しつもんする",
    "group": "III",
    "vi": "đặt câu hỏi / hỏi",
    "masu": "質問します",
    "te": "質問して",
    "particle": "[Ai] に [Điều gì] を 質問する",
    "structure": "[Ai] に 質問します",
    "usage": "Hỏi rõ chi tiết khi chưa hiểu quy trình, bài học hay nội quy.",
    "ex": "説明《せつめい》が 終《お》わってから、分《わ》からない ところを 質問《しつもん》します。",
    "exVi": "Nghe giải thích xong tôi hỏi lại chỗ chưa rõ.",
    "useCases": [
      {
        "label": "Hỏi chi tiết tại quầy",
        "phrase": "担当者に質問する",
        "meaning": "Hỏi nhân viên về hạn nộp hoặc giấy tờ.",
        "ex": "質問《しつもん》が あれば いつでも 窓口《まどぐち》へ 来《き》てください。",
        "exVi": "Nếu có thắc mắc thì lúc nào cũng có thể ra quầy hỏi."
      },
      {
        "label": "Hỏi trong buổi hướng dẫn",
        "phrase": "ルールを質問する",
        "meaning": "Hỏi kỹ để tránh vi phạm quy định.",
        "ex": "ゴミの 分別《ぶんべつ》について 管理人《かんりにん》に 質問《しつもん》しました。",
        "exVi": "Tôi đã hỏi bác quản lý về việc phân loại rác."
      },
      {
        "label": "Khuyến khích đặt câu hỏi",
        "phrase": "どんどん質問する",
        "meaning": "Chủ động hỏi khi chưa nắm chắc.",
        "ex": "恥《は》ずかしがらずに わからない ことは 質問《しつもん》したほうがいいです。",
        "exVi": "Không hiểu thì đừng ngại mà nên hỏi ngay."
      }
    ]
  },
  {
    "id": "l10vb-待つ",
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
    "id": "l10vb-並ぶ",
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
    "id": "l10-exp-vb-tomeru-card",
    "jp": "止める",
    "reading": "とめる",
    "group": "II",
    "particle": "[Thẻ / dịch vụ] を 止める",
    "structure": "カードを 止めます",
    "masu": "止めます",
    "te": "止めて",
    "usage": "Khóa thẻ ngân hàng khi bị mất, hoặc tạm dừng dịch vụ/vòi nước.",
    "vi": "khóa / dừng lại",
    "ex": "カードを なくしたら、すぐ 銀行《ぎんこう》に 電話《でんわ》して 止《と》めます。",
    "exVi": "Mất thẻ là phải gọi ngân hàng khóa ngay.",
    "useCases": [
      {
        "label": "Khóa thẻ bị mất",
        "phrase": "カードを止める",
        "meaning": "Tạm khóa thẻ để tránh bị rút trộm tiền.",
        "ex": "財布《さいふ》を 落《お》としたので すぐ カードを 止《と》めてもらいました。",
        "exVi": "Vì rơi ví nên tôi đã nhờ khóa thẻ ngay."
      },
      {
        "label": "Tắt nước / ga",
        "phrase": "水を止める",
        "meaning": "Khóa van khi sửa hoặc chuyển nhà.",
        "ex": "引《ひ》っ越《こ》す 前《まえ》に 電気《でんき》と ガスを 止《と》めます。",
        "exVi": "Trước khi chuyển nhà thì cắt điện và ga."
      },
      {
        "label": "Dừng xe đạp",
        "phrase": "自転車を止める",
        "meaning": "Dựng xe đúng nơi quy định.",
        "ex": "駅《えき》の 駐輪場《ちゅうりんじょう》に 自転車《じてんしゃ》を 止《と》めました。",
        "exVi": "Tôi đã dựng xe ở bãi gửi xe nhà ga."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "銀",
    "on": "ギン",
    "kun": "—",
    "vi": "bạc / ngân",
    "compounds": [
      {
        "jp": "銀行",
        "reading": "ぎんこう",
        "vi": "ngân hàng",
        "inLesson": true
      },
      {
        "jp": "ゆうちょ銀行",
        "reading": "ゆうちょぎんこう",
        "vi": "ngân hàng bưu điện Yuucho",
        "inLesson": true
      }
    ]
  },
  {
    "char": "行",
    "on": "コウ・ギョウ",
    "kun": "い(く)・おこな(う)",
    "vi": "HÀNH",
    "compounds": [
      {
        "jp": "行きます",
        "reading": "いきます",
        "vi": "đi",
        "inLesson": true
      },
      {
        "jp": "銀行",
        "reading": "ぎんこう",
        "vi": "ngân hàng",
        "inLesson": true
      },
      {
        "jp": "旅行",
        "reading": "りょこう",
        "vi": "du lịch",
        "inLesson": true
      }
    ]
  },
  {
    "char": "座",
    "on": "ザ",
    "kun": "すわ・る",
    "vi": "ghế / chỗ ngồi (trong 口座)",
    "compounds": [
      {
        "jp": "口座",
        "reading": "こうざ",
        "vi": "tài khoản",
        "inLesson": true
      },
      {
        "jp": "口座番号",
        "reading": "こうざばんごう",
        "vi": "số tài khoản",
        "inLesson": true
      }
    ]
  },
  {
    "char": "帳",
    "on": "チョウ",
    "kun": "—",
    "vi": "sổ / rèm (trong 通帳)",
    "compounds": [
      {
        "jp": "通帳",
        "reading": "つうちょう",
        "vi": "sổ tài khoản",
        "inLesson": true
      }
    ]
  },
  {
    "char": "暗",
    "on": "アン",
    "kun": "くら・い",
    "vi": "tối / bí mật (trong 暗証番号)",
    "compounds": [
      {
        "jp": "暗証番号",
        "reading": "あんしょうばんごう",
        "vi": "mã PIN",
        "inLesson": true
      },
      {
        "jp": "暗い",
        "reading": "くらい",
        "vi": "tối (Bài 4)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "番",
    "on": "バン",
    "kun": "—",
    "vi": "số thứ tự",
    "compounds": [
      {
        "jp": "番号",
        "reading": "ばんごう",
        "vi": "số",
        "inLesson": true
      },
      {
        "jp": "順番",
        "reading": "じゅんばん",
        "vi": "thứ tự / lượt",
        "inLesson": true
      },
      {
        "jp": "電話番号",
        "reading": "でんわばんごう",
        "vi": "số điện thoại",
        "inLesson": true
      }
    ]
  },
  {
    "char": "現",
    "on": "ゲン",
    "kun": "あらわ・れる",
    "vi": "hiện tại / tiền mặt (trong 現金)",
    "compounds": [
      {
        "jp": "現金",
        "reading": "げんきん",
        "vi": "tiền mặt",
        "inLesson": true
      },
      {
        "jp": "現金書留",
        "reading": "げんきんかきとめ",
        "vi": "thư bảo đảm gửi tiền mặt",
        "inLesson": true
      }
    ]
  },
  {
    "char": "預",
    "on": "ヨ",
    "kun": "あず・ける",
    "vi": "gửi / ký gửi",
    "compounds": [
      {
        "jp": "預ける",
        "reading": "あずける",
        "vi": "gửi (tiền) vào",
        "inLesson": true
      },
      {
        "jp": "預金",
        "reading": "よきん",
        "vi": "tiền gửi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "引",
    "on": "イン",
    "kun": "ひ・く",
    "vi": "kéo / giảm",
    "compounds": [
      {
        "jp": "引っ越し",
        "reading": "ひっこし",
        "vi": "chuyển nhà",
        "inLesson": true
      },
      {
        "jp": "割引",
        "reading": "わりびき",
        "vi": "giảm giá",
        "inLesson": true
      }
    ]
  },
  {
    "char": "振",
    "on": "シン",
    "kun": "ふ・る",
    "vi": "chuyển / vẫy",
    "compounds": [
      {
        "jp": "振込",
        "reading": "ふりこみ",
        "vi": "chuyển khoản",
        "inLesson": true
      },
      {
        "jp": "振り込む",
        "reading": "ふりこむ",
        "vi": "chuyển khoản",
        "inLesson": true
      }
    ]
  },
  {
    "char": "込",
    "on": "—",
    "kun": "こ・む",
    "vi": "đông / đưa vào",
    "compounds": [
      {
        "jp": "振込",
        "reading": "ふりこみ",
        "vi": "chuyển khoản",
        "inLesson": true
      },
      {
        "jp": "税込",
        "reading": "ぜいこみ",
        "vi": "đã gồm thuế",
        "inLesson": true
      }
    ]
  },
  {
    "char": "送",
    "on": "ソウ",
    "kun": "おく・る",
    "vi": "gửi / tiễn",
    "compounds": [
      {
        "jp": "送る",
        "reading": "おくる",
        "vi": "gửi",
        "inLesson": true
      },
      {
        "jp": "送料",
        "reading": "そうりょう",
        "vi": "cước phí gửi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "数",
    "on": "スウ",
    "kun": "かず / かぞ・える",
    "vi": "số lượng / đếm",
    "compounds": [
      {
        "jp": "手数料",
        "reading": "てすうりょう",
        "vi": "phí giao dịch",
        "inLesson": true
      },
      {
        "jp": "数える",
        "reading": "かぞえる",
        "vi": "đếm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "残",
    "on": "ザン",
    "kun": "のこ・る",
    "vi": "còn lại",
    "compounds": [
      {
        "jp": "残業",
        "reading": "ざんぎょう",
        "vi": "tăng ca",
        "inLesson": true
      }
    ]
  },
  {
    "char": "高",
    "on": "コウ",
    "kun": "たか(い)",
    "vi": "CAO",
    "compounds": [
      {
        "jp": "高い",
        "reading": "たかい",
        "vi": "cao, đắt",
        "inLesson": true
      },
      {
        "jp": "高校",
        "reading": "こうこう",
        "vi": "trường cấp 3",
        "inLesson": true
      },
      {
        "jp": "高校生",
        "reading": "こうこうせい",
        "vi": "học sinh cấp 3",
        "inLesson": true
      }
    ]
  },
  {
    "char": "細",
    "on": "サイ",
    "kun": "ほそ・い / こま・かい",
    "vi": "nhỏ / chi tiết",
    "compounds": [
      {
        "jp": "明細",
        "reading": "めいさい",
        "vi": "chi tiết sao kê",
        "inLesson": true
      },
      {
        "jp": "細かい",
        "reading": "こまかい",
        "vi": "tỉ mỉ, tiền lẻ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "話",
    "on": "ワ",
    "kun": "はな(す)・はなし",
    "vi": "THOẠI",
    "compounds": [
      {
        "jp": "話します",
        "reading": "はなします",
        "vi": "nói chuyện",
        "inLesson": true
      },
      {
        "jp": "話",
        "reading": "はなし",
        "vi": "câu chuyện",
        "inLesson": true
      },
      {
        "jp": "電話",
        "reading": "でんわ",
        "vi": "điện thoại",
        "inLesson": true
      }
    ]
  },
  {
    "char": "確",
    "on": "カク",
    "kun": "たし・か",
    "vi": "xác thực / chắc",
    "compounds": [
      {
        "jp": "確認",
        "reading": "かくにん",
        "vi": "xác nhận",
        "inLesson": true
      },
      {
        "jp": "正確",
        "reading": "せいかく",
        "vi": "chính xác",
        "inLesson": true
      }
    ]
  },
  {
    "char": "認",
    "on": "ニン",
    "kun": "みと・める",
    "vi": "công nhận / nhận",
    "compounds": [
      {
        "jp": "確認",
        "reading": "かくにん",
        "vi": "xác nhận",
        "inLesson": true
      },
      {
        "jp": "本人確認",
        "reading": "ほんにんかくにん",
        "vi": "xác minh danh tính",
        "inLesson": true
      }
    ]
  },
  {
    "char": "印",
    "on": "イン",
    "kun": "しるし",
    "vi": "dấu / con dấu",
    "compounds": [
      {
        "jp": "印鑑",
        "reading": "いんかん",
        "vi": "con dấu cá nhân",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l10-g-1",
    "title": "Thể bị động: 〜られる / 〜れる",
    "formula": "Nhóm I: a+れる · Nhóm II: る→られる · する→される · 来る→こられる",
    "useVi": "Dùng để diễn tả chủ thể chịu tác động từ người khác (thường gặp khi bị mất đồ, bị mắng, bị hỏi).",
    "examples": [
      {
        "jp": "電車《でんしゃ》の 中《なか》で 銀行《ぎんこう》カードを 盗《ぬす》まれました。",
        "vi": "Tôi bị lấy cắp thẻ ngân hàng trên tàu điện."
      },
      {
        "jp": "窓口《まどぐち》の 係《かかり》に パスポートの 提示《ていじ》を 求《もと》められました。",
        "vi": "Tôi được nhân viên quầy yêu cầu xuất trình hộ chiếu."
      }
    ],
    "dialogueJp": "電車《でんしゃ》の 中《なか》で 銀行《ぎんこう》カードを 盗《ぬす》まれました。",
    "dialogueVi": "Tôi bị lấy cắp thẻ ngân hàng trên tàu điện.",
    "priority": 1
  },
  {
    "id": "l10-g-2",
    "title": "Khiêm nhường ngữ: お〜する・伺う・拝見する・いただく",
    "formula": "お + V-ます + する / いたす · 行く/聞く→伺う · 見る→拝見する",
    "useVi": "Dùng để hạ mình khi nói về hành động của bản thân hướng tới khách hàng hoặc cấp trên.",
    "examples": [
      {
        "jp": "係員《かかりいん》に 口座《こうざ》の 開設《かいせつ》に ついて お伺《うかが》いしました。",
        "vi": "Tôi đã hỏi thăm nhân viên về việc mở tài khoản."
      },
      {
        "jp": "お預《あず》かりした 書類《しょるい》を すぐ 拝見《はいけん》いたします。",
        "vi": "Tôi xin xem ngay giấy tờ quý khách đã gửi ạ."
      }
    ],
    "dialogueJp": "係員《かかりいん》に 口座《こうざ》の 開設《かいせつ》に ついて お伺《うかが》いしました。",
    "dialogueVi": "Tôi đã hỏi thăm nhân viên về việc mở tài khoản.",
    "priority": 1
  },
  {
    "id": "l10-g-3",
    "title": "〜ていただけますか",
    "formula": "V-て + いただけますか / いただけませんか",
    "useVi": "Dùng để nhờ vả một cách rất trang trọng ở ngân hàng, cơ quan hành chính hoặc công ty.",
    "examples": [
      {
        "jp": "ここに 暗証番号《あんしょうばんごう》を 入力《にゅうりょく》して いただけますか。",
        "vi": "Quý khách vui lòng nhập mã PIN vào đây giúp tôi được không ạ?"
      },
      {
        "jp": "手数料《てすうりょう》について もう 一度《いちど》 説明《せつめい》して いただけませんか。",
        "vi": "Anh/chị có thể giải thích lại giúp tôi về phí giao dịch được không ạ?"
      }
    ],
    "dialogueJp": "ここに 暗証番号《あんしょうばんごう》を 入力《にゅうりょく》して いただけますか。",
    "dialogueVi": "Quý khách vui lòng nhập mã PIN vào đây giúp tôi được không ạ?",
    "priority": 1
  },
  {
    "id": "l10-g-4",
    "title": "〜はずです",
    "formula": "V/いA-ふつう・なA-な・N-の + はずです",
    "useVi": "Dùng để suy đoán chắc chắn dựa trên căn cứ, lịch trình hoặc logic.",
    "examples": [
      {
        "jp": "もうすぐ 荷物《にもつ》が 届《とど》く はずです。",
        "vi": "Chắc chắn kiện hàng sắp được giao tới rồi."
      },
      {
        "jp": "予約《よやく》したから、席《せき》が ある はずです。",
        "vi": "Vì đã đặt trước nên chắc chắn có chỗ."
      }
    ],
    "dialogueJp": "もうすぐ 荷物《にもつ》が 届《とど》く はずです。",
    "dialogueVi": "Chắc chắn kiện hàng sắp được giao tới rồi.",
    "priority": 1
  },
  {
    "id": "l10-g-5",
    "title": "[Từ để hỏi] + か",
    "formula": "[Từ để hỏi: どこ・いつ・いくら・どう...] + (thể thường) + か",
    "useVi": "Dùng để lồng một câu hỏi có từ để hỏi làm thành phần tân ngữ hoặc chủ ngữ trong câu.",
    "examples": [
      {
        "jp": "暗証番号《あんしょうばんごう》を どこで 変更《へんこう》するか 分《わ》かりません。",
        "vi": "Tôi không biết đổi mã PIN ở đâu."
      },
      {
        "jp": "振込《ふりこみ》の 手数料《てすうりょう》が いくら かかるか 調《しら》べてみます。",
        "vi": "Tôi thử kiểm tra xem phí chuyển khoản hết bao nhiêu."
      }
    ],
    "dialogueJp": "暗証番号《あんしょうばんごう》を どこで 変更《へんこう》するか 分《わ》かりません。",
    "dialogueVi": "Tôi không biết đổi mã PIN ở đâu.",
    "priority": 1
  },
  {
    "id": "l10-g-6",
    "title": "〜てしまいます",
    "formula": "V-て + しまいます / しまいました",
    "useVi": "Dùng để diễn tả việc đã hoàn tất hết hoặc lỡ xảy ra ngoài ý muốn.",
    "examples": [
      {
        "jp": "部屋《へや》の 鍵《かぎ》を なくして しまいました。",
        "vi": "Tôi lỡ làm mất chìa khóa phòng mất rồi."
      },
      {
        "jp": "おいしいので ケーキを 全部《ぜんぶ》 食《た》べてしまいました。",
        "vi": "Ngon quá nên tôi ăn hết sạch bánh ngọt mất rồi."
      }
    ],
    "dialogueJp": "部屋《へや》の 鍵《かぎ》を なくして しまいました。",
    "dialogueVi": "Tôi lỡ làm mất chìa khóa phòng mất rồi.",
    "priority": 2
  },
  {
    "id": "l10-g-8",
    "title": "〜かどうか",
    "formula": "V/いA-ふつう・なA/N(bỏ だ) + かどうか",
    "useVi": "Dùng để lồng một câu hỏi Có/Không vào giữa câu ('có ~ hay không').",
    "examples": [
      {
        "jp": "明日《あした》 印鑑《いんかん》が 必要《ひつよう》かどうか 窓口《まどぐち》で 確認《かくにん》します。",
        "vi": "Tôi xác nhận ở quầy xem ngày mai có cần con dấu hay không."
      },
      {
        "jp": "この 荷物《にもつ》が 今日《きょう》中《じゅう》に 届《とど》くかどうか 分《わ》かりません。",
        "vi": "Tôi không rõ kiện hàng này hôm nay có giao tới hay không."
      }
    ],
    "dialogueJp": "明日《あした》 印鑑《いんかん》が 必要《ひつよう》かどうか 窓口《まどぐち》で 確認《かくにん》します。",
    "dialogueVi": "Tôi xác nhận ở quầy xem ngày mai có cần con dấu hay không.",
    "priority": 2
  },
  {
    "id": "l10-g-7",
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
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["kanou-shieki-ukemi"]!,
    COMPARISON_TABLES["keigo-sonkeigo-kenjougo"]!,
    COMPARISON_TABLES["conjecture-hearsay"]!,
    COMPARISON_TABLES["te-forms-aux"]!,
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Tài khoản ngân hàng đầu tiên của Linh",
  "paragraphs": [
    "私《わたし》は リンです。アルバイトの 給料《きゅうりょう》は 銀行《ぎんこう》に 振込《ふりこみ》ですから、口座《こうざ》が 必要《ひつよう》でした。学校《がっこう》の 近《ちか》くの さくら銀行《ぎんこう》へ 行《い》きました。在留《ざいりゅう》カードと 印鑑《いんかん》を 持《も》って 行《い》きました。申込書《もうしこみしょ》に 記入《きにゅう》して、一万円《いちまんえん》を 預《あず》けました。通帳《つうちょう》は その 日《ひ》に もらいました。",
    "一週間《いっしゅうかん》の 後《あと》、キャッシュカードが 家《いえ》に 届《とど》きました。銀行員《ぎんこういん》に ATMの 使《つか》い方《かた》を 教《おし》えてもらいました。ボタンを 押《お》せば、お金《かね》が 出《で》ます。初《はじ》めて 五千円《ごせんえん》を 引《ひ》き出《だ》しました。暗証番号《あんしょうばんごう》は 四桁《よんけた》です。三回《さんかい》 間違《まちが》えた 場合《ばあい》は、カードが 使《つか》えませんから、気《き》を 付《つ》けます。",
    "二十五日《にじゅうごにち》、給料《きゅうりょう》 五万二千八百円《ごまんにせんはっぴゃくえん》が 振《ふ》り込《こ》まれました。残高《ざんだか》は 五万七千八百円《ごまんななせんはっぴゃくえん》に なりました。その 日《ひ》、家族《かぞく》に 五万円《ごまんえん》を 送金《そうきん》しました。手数料《てすうりょう》は 二千円《にせんえん》でした。約《やく》三日《みっか》で お金《かね》が 家族《かぞく》に 届《とど》きました。残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》しか ありませんが、来月《らいげつ》から 貯金《ちょきん》も 始《はじ》めます。"
  ],
  "questions": [
    {
      "q": "リンさんは 口座《こうざ》を 開《ひら》く 時《とき》、何《なに》を 持《も》って 行《い》きましたか。",
      "options": [
        "在留《ざいりゅう》カードと 印鑑《いんかん》",
        "通帳《つうちょう》と キャッシュカード",
        "履歴書《りれきしょ》と 保険証《ほけんしょう》"
      ],
      "answer": 0,
      "explain": "Đoạn 1: 在留カードと印鑑を持って行きました — mang thẻ cư trú và con dấu (mẫu 〜が必要です)."
    },
    {
      "q": "キャッシュカードは いつ 届《とど》きましたか。",
      "options": [
        "その 日《ひ》",
        "一週間《いっしゅうかん》の 後《あと》",
        "二十五日《にじゅうごにち》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 一週間の後、キャッシュカードが家に届きました — sau 1 tuần thẻ được gửi về nhà."
    },
    {
      "q": "送金《そうきん》の 後《あと》、残高《ざんだか》は いくらに なりましたか。",
      "options": [
        "五万七千八百円《ごまんななせんはっぴゃくえん》",
        "五万円《ごまんえん》",
        "五千八百円《ごせんはっぴゃくえん》"
      ],
      "answer": 2,
      "explain": "Đoạn 3: 57.800 − 50.000 − 2.000 (phí) = 5.800円 — 残高は五千八百円しかありません (mẫu 〜しか〜ません)."
    },
    {
      "q": "リンさんは 初《はじ》めて 銀行《ぎんこう》へ 行《い》った 日《ひ》、いくら 預《あず》けましたか。",
      "options": [
        "五千円《ごせんえん》",
        "一万円《いちまんえん》",
        "五万円《ごまんえん》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 申込書に記入して、一万円を預けました."
    }
  ]
},
  readings: [
  {
    "title": "Tài khoản ngân hàng đầu tiên của Linh",
    "paragraphs": [
      "私《わたし》は リンです。アルバイトの 給料《きゅうりょう》は 銀行《ぎんこう》に 振込《ふりこみ》ですから、口座《こうざ》が 必要《ひつよう》でした。学校《がっこう》の 近《ちか》くの さくら銀行《ぎんこう》へ 行《い》きました。在留《ざいりゅう》カードと 印鑑《いんかん》を 持《も》って 行《い》きました。申込書《もうしこみしょ》に 記入《きにゅう》して、一万円《いちまんえん》を 預《あず》けました。通帳《つうちょう》は その 日《ひ》に もらいました。",
      "一週間《いっしゅうかん》の 後《あと》、キャッシュカードが 家《いえ》に 届《とど》きました。銀行員《ぎんこういん》に ATMの 使《つか》い方《かた》を 教《おし》えてもらいました。ボタンを 押《お》せば、お金《かね》が 出《で》ます。初《はじ》めて 五千円《ごせんえん》を 引《ひ》き出《だ》しました。暗証番号《あんしょうばんごう》は 四桁《よんけた》です。三回《さんかい》 間違《まちが》えた 場合《ばあい》は、カードが 使《つか》えませんから、気《き》を 付《つ》けます。",
      "二十五日《にじゅうごにち》、給料《きゅうりょう》 五万二千八百円《ごまんにせんはっぴゃくえん》が 振《ふ》り込《こ》まれました。残高《ざんだか》は 五万七千八百円《ごまんななせんはっぴゃくえん》に なりました。その 日《ひ》、家族《かぞく》に 五万円《ごまんえん》を 送金《そうきん》しました。手数料《てすうりょう》は 二千円《にせんえん》でした。約《やく》三日《みっか》で お金《かね》が 家族《かぞく》に 届《とど》きました。残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》しか ありませんが、来月《らいげつ》から 貯金《ちょきん》も 始《はじ》めます。"
    ],
    "questions": [
      {
        "q": "リンさんは 口座《こうざ》を 開《ひら》く 時《とき》、何《なに》を 持《も》って 行《い》きましたか。",
        "options": [
          "在留《ざいりゅう》カードと 印鑑《いんかん》",
          "通帳《つうちょう》と キャッシュカード",
          "履歴書《りれきしょ》と 保険証《ほけんしょう》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: 在留カードと印鑑を持って行きました — mang thẻ cư trú và con dấu (mẫu 〜が必要です)."
      },
      {
        "q": "キャッシュカードは いつ 届《とど》きましたか。",
        "options": [
          "その 日《ひ》",
          "一週間《いっしゅうかん》の 後《あと》",
          "二十五日《にじゅうごにち》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 一週間の後、キャッシュカードが家に届きました — sau 1 tuần thẻ được gửi về nhà."
      },
      {
        "q": "送金《そうきん》の 後《あと》、残高《ざんだか》は いくらに なりましたか。",
        "options": [
          "五万七千八百円《ごまんななせんはっぴゃくえん》",
          "五万円《ごまんえん》",
          "五千八百円《ごせんはっぴゃくえん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: 57.800 − 50.000 − 2.000 (phí) = 5.800円 — 残高は五千八百円しかありません (mẫu 〜しか〜ません)."
      },
      {
        "q": "リンさんは 初《はじ》めて 銀行《ぎんこう》へ 行《い》った 日《ひ》、いくら 預《あず》けましたか。",
        "options": [
          "五千円《ごせんえん》",
          "一万円《いちまんえん》",
          "五万円《ごまんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 申込書に記入して、一万円を預けました."
      }
    ]
  },
  {
    "title": "Rút tiền ở ATM",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》、さくら銀行《ぎんこう》の ATMへ 行《い》きました。現金《げんきん》を 引《ひ》き出《だ》します。",
      "キャッシュカードを 入《い》れて、暗証番号《あんしょうばんごう》を 押《お》します。暗証番号《あんしょうばんごう》は 四桁《よんけた》です。三回《さんかい》 間違《まちが》えると、カードが 使《つか》えなくなります。",
      "五千円《ごせんえん》を 引《ひ》き出《だ》しました。昼《ひる》は 手数料《てすうりょう》が かかりません。夜《よる》は 百十円《ひゃくじゅうえん》 かかります。明細《めいさい》も もらいました。"
    ],
    "questions": [
      {
        "q": "暗証番号《あんしょうばんごう》は 何桁《なんけた》ですか。",
        "options": [
          "四桁《よんけた》",
          "七桁《ななけた》",
          "三桁《さんけた》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: mã PIN có 4 chữ số — đúng quy định đã chốt của Bài 10."
      },
      {
        "q": "暗証番号《あんしょうばんごう》を 三回《さんかい》 間違《まちが》えると、どうなりますか。",
        "options": [
          "お金《かね》が 増《ふ》えます",
          "カードが 使《つか》えなくなります",
          "明細《めいさい》が 出《で》ます"
        ],
        "answer": 1,
        "explain": "Đoạn 2: nhập sai PIN 3 lần thì thẻ bị khóa, không dùng được nữa."
      },
      {
        "q": "夜《よる》 ATMを 使《つか》うと、手数料《てすうりょう》は いくら かかりますか。",
        "options": [
          "かかりません",
          "二千円《にせんえん》",
          "百十円《ひゃくじゅうえん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: ban đêm phí rút tiền là 110 yên, ban ngày miễn phí — đúng mức phí của Bài 10."
      },
      {
        "q": "昼《ひる》に ATMを 使《つか》う とき、手数料《てすうりょう》は いくらですか。",
        "options": [
          "無料《むりょう》（かかりません）",
          "百十円《ひゃくじゅうえん》",
          "二百円《にひゃくえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 3: 昼は手数料がかかりません."
      }
    ]
  },
  {
    "title": "Gửi tiền về nhà cho gia đình",
    "paragraphs": [
      "私《わたし》は リンです。二十五日《にじゅうごにち》、給料《きゅうりょう》 五万二千八百円《ごまんにせんはっぴゃくえん》が 振《ふ》り込《こ》まれました。残高《ざんだか》は 五万七千八百円《ごまんななせんはっぴゃくえん》に なりました。",
      "その 日《ひ》、ベトナムの 家族《かぞく》に 五万円《ごまんえん》を 送金《そうきん》しました。手数料《てすうりょう》は 二千円《にせんえん》です。家族《かぞく》の 口座《こうざ》に 三日《みっか》ぐらいで 届《とど》きます。",
      "送金《そうきん》の 後《あと》、残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》に なりました。明細《めいさい》を 確認《かくにん》しました。大丈夫《だいじょうぶ》でした。"
    ],
    "questions": [
      {
        "q": "リンさんは 家族《かぞく》に いくら 送金《そうきん》しましたか。",
        "options": [
          "五万円《ごまんえん》",
          "五万二千八百円《ごまんにせんはっぴゃくえん》",
          "二千円《にせんえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: Linh gửi về cho gia đình 50.000 yên; 52.800 yên là lương, 2.000 yên là phí gửi."
      },
      {
        "q": "送金《そうきん》は どのくらいで 届《とど》きますか。",
        "options": [
          "一週間《いっしゅうかん》ぐらい",
          "三日《みっか》ぐらい",
          "二日《ふつか》ぐらい"
        ],
        "answer": 1,
        "explain": "Đoạn 2: tiền gửi về Việt Nam đến nơi sau khoảng 3 ngày — đúng mốc của Bài 10."
      },
      {
        "q": "送金《そうきん》の 後《あと》、残高《ざんだか》は いくらに なりましたか。",
        "options": [
          "五万七千八百円《ごまんななせんはっぴゃくえん》",
          "五万円《ごまんえん》",
          "五千八百円《ごせんはっぴゃくえん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: 57.800 − 50.000 − 2.000 phí = còn 5.800 yên — đúng phép tính của Bài 10."
      },
      {
        "q": "ベトナムの 家族《かぞく》へ 送金《そうきん》した とき、手数料《てすうりょう》は いくらでしたか。",
        "options": [
          "百十円《ひゃくじゅうえん》",
          "千円《せんえん》",
          "二千円《にせんえん》"
        ],
        "answer": 2,
        "explain": "Đoạn 2: 手数料は二千円です."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「残高」の意味は？",
    "options": [
      "mã PIN",
      "số dư trong tài khoản",
      "phí dịch vụ",
      "hạn mức"
    ],
    "answer": 1,
    "explain": "残高 (ざんだか) = số dư. Mã PIN là 暗証番号, phí là 手数料."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「残高」の読み方は？",
    "options": [
      "ざんこう",
      "ざんだか",
      "のこりだか",
      "ざんたか"
    ],
    "answer": 1,
    "explain": "残高 đọc là ざんだか — chữ 高 đọc đục thành ダカ, phải nhớ cả cụm."
  },
  {
    "type": "Điền vào câu",
    "q": "一万円《いちまんえん》を 銀行《ぎんこう》 ＿＿ 預《あず》けます。",
    "options": [
      "を",
      "に",
      "へ",
      "と"
    ],
    "answer": 1,
    "explain": "預ける: tiền đi với を, ngân hàng nhận tiền đi với に — 銀行に預けます."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「手数料」の意味は？",
    "options": [
      "tiền lãi",
      "tỷ giá",
      "phí dịch vụ",
      "tiền xu"
    ],
    "answer": 2,
    "explain": "手数料 (てすうりょう) = phí dịch vụ. Tiền lãi là 利子, tỷ giá là 為替."
  },
  {
    "type": "Điền vào câu",
    "q": "ボタンを 押《お》 ＿＿、お金《かね》が 出《で》ます。(nếu bấm nút)",
    "options": [
      "せば",
      "して",
      "しながら",
      "のために"
    ],
    "answer": 0,
    "explain": "Điều kiện 〜ば: 押す → 押せば. “Bấm nút thì tiền ra.”"
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「こうざ」はどれですか。",
    "options": [
      "口座",
      "通帳",
      "印鑑",
      "窓口"
    ],
    "answer": 0,
    "explain": "こうざ = 口座 = tài khoản. 通帳 là sổ, 印鑑 là con dấu, 窓口 là quầy."
  },
  {
    "type": "Điền vào câu",
    "q": "残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》 ＿＿ ありません。",
    "options": [
      "だけ",
      "しか",
      "まで",
      "ごろ"
    ],
    "answer": 1,
    "explain": "〜しか〜ません = chỉ ~ thôi: 五千八百円しかありません — luôn đi với phủ định."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi nói cách dùng ATM?",
    "options": [
      "ATMの使い方を教えてください",
      "ATMを使う方を教えてください",
      "ATMの使いったを教えてください",
      "ATMの方使い方を教えてください"
    ],
    "answer": 0,
    "explain": "〜方 = thể ます bỏ ます + 方: 使う → 使い方. ATMの使い方を教えてください."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「現金書留」の意味は？",
    "options": [
      "thẻ ATM của bưu điện",
      "thư bảo đảm gửi tiền mặt",
      "lệnh chuyển tiền",
      "sổ tiết kiệm"
    ],
    "answer": 1,
    "explain": "現金書留 (げんきんかきとめ) = thư bảo đảm để gửi tiền mặt trong nước Nhật qua bưu điện."
  },
  {
    "type": "Điền vào câu",
    "q": "カードを なくした ＿＿ は、すぐ 銀行《ぎんこう》に 連絡《れんらく》してください。",
    "options": [
      "場合",
      "ため",
      "前",
      "ながら"
    ],
    "answer": 0,
    "explain": "〜場合は = trường hợp ~: なくした場合は — mẫu xử lý sự cố của bài."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Làm mất thẻ ATM cần báo khóa gấp, nói thế nào?",
    "options": [
      "カードを なくしました",
      "口座《こうざ》を 作《つく》りたいです",
      "手数料《てすうりょう》は いくらですか",
      "残高《ざんだか》を 確認《かくにん》 したいです"
    ],
    "answer": 0,
    "explain": "カードをなくしました = Tôi làm mất thẻ rồi."
  },
  {
    "type": "Động từ",
    "q": "Chuyển tiền vào tài khoản người khác ở cây ATM gọi là gì?",
    "options": [
      "振《ふ》り込《こ》む",
      "引《ひ》き出《だ》す",
      "解約《かいやく》する",
      "預《あず》ける"
    ],
    "answer": 0,
    "explain": "振り込む = chuyển khoản; 引き出す = rút tiền."
  },
  {
    "type": "Thể bị động",
    "q": "「電車《でんしゃ》で 財布《さいふ》を ＿＿＿。」(bị trộm mất - từ 「盗《ぬす》む」)",
    "options": [
      "盗《ぬす》まれました",
      "盗《ぬす》ませました",
      "盗《ぬす》めました",
      "盗《ぬす》みました"
    ],
    "answer": 0,
    "explain": "Thể bị động Nhóm I: 盗む → 盗まれる."
  },
  {
    "type": "Khiêm nhường ngữ",
    "q": "Dạng khiêm nhường của 「見《み》る」 khi xem giấy tờ của khách hàng là:",
    "options": [
      "拝見《はいけん》します",
      "ご覧《らん》になります",
      "おっしゃいます",
      "くださいます"
    ],
    "answer": 0,
    "explain": "Khiêm nhường ngữ của 見る là 拝見する."
  },
  {
    "type": "Nhờ lịch sự",
    "q": "Nhờ khách nhập mã PIN trang trọng tại ngân hàng:",
    "options": [
      "入力《にゅうりょく》して いただけますか",
      "入力《にゅうりょく》しろ",
      "入力《にゅうりょく》させられる",
      "入力《にゅうりょく》ばよかった"
    ],
    "answer": 0,
    "explain": "〜ていただけますか là lời nhờ vả lịch sự cao."
  }
],
});
