import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[7]!;

export const LESSON_08: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Thủ tục hành chính & Bưu điện",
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
    "id": "l8-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l8v-shiyakusho",
        "jp": "市役所",
        "reading": "しやくしょ",
        "vi": "tòa thị chính / ủy ban thành phố",
        "ex": "市役所《しやくしょ》へ 行《い》きます。",
        "exVi": "Tôi đi đến tòa thị chính.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-区役所",
        "jp": "区役所",
        "reading": "くやくしょ",
        "vi": "ủy ban quận",
        "ex": "住所《じゅうしょ》 変更《へんこう》のために 区役所《くやくしょ》へ 行《い》きます。",
        "exVi": "Tôi đến ủy ban quận để đổi địa chỉ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-yuubinkyoku",
        "jp": "郵便局",
        "reading": "ゆうびんきょく",
        "vi": "bưu điện",
        "ex": "郵便局《ゆうびんきょく》へ 行《い》きます。",
        "exVi": "Tôi đi đến bưu điện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-madoguchi",
        "jp": "窓口",
        "reading": "まどぐち",
        "vi": "quầy giao dịch / quầy tiếp nhận",
        "ex": "窓口《まどぐち》は 三番《さんばん》です。",
        "exVi": "Quầy giao dịch là quầy số 3.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-手続き",
        "jp": "手続き",
        "reading": "てつづき",
        "vi": "thủ tục",
        "ex": "市役所《しやくしょ》で 住所《じゅうしょ》の 手続《てつづ》きを します。",
        "exVi": "Tôi làm thủ tục địa chỉ ở tòa thị chính.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-shorui",
        "jp": "書類",
        "reading": "しょるい",
        "vi": "giấy tờ / hồ sơ",
        "ex": "書類《しょるい》を 出《だ》します。",
        "exVi": "Tôi nộp giấy tờ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-申請",
        "jp": "申請",
        "reading": "しんせい",
        "vi": "việc đăng ký / nộp đơn xin",
        "ex": "区役所《くやくしょ》の 窓口《まどぐち》で 新《あたら》しい 在留《ざいりゅう》カードの 申請《しんせい》を しました。",
        "exVi": "Tôi đã nộp đơn xin cấp thẻ cư trú mới tại quầy của ủy ban quận.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-todokede",
        "jp": "届出",
        "reading": "とどけで",
        "vi": "tờ khai báo / việc nộp khai báo",
        "ex": "住所《じゅうしょ》の 届出《とどけで》を 出《だ》します。",
        "exVi": "Tôi nộp tờ khai báo địa chỉ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-juusho",
        "jp": "住所",
        "reading": "じゅうしょ",
        "vi": "địa chỉ",
        "ex": "新《あたら》しい 住所《じゅうしょ》を 書《か》きます。",
        "exVi": "Tôi viết địa chỉ mới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-shimei",
        "jp": "氏名",
        "reading": "しめい",
        "vi": "họ tên (ghi trên form)",
        "ex": "氏名《しめい》を 書《か》いてください。",
        "exVi": "Hãy viết họ tên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-seinengappi",
        "jp": "生年月日",
        "reading": "せいねんがっぴ",
        "vi": "ngày tháng năm sinh",
        "ex": "生年月日《せいねんがっぴ》を 書《か》きます。",
        "exVi": "Tôi viết ngày tháng năm sinh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-kokuseki",
        "jp": "国籍",
        "reading": "こくせき",
        "vi": "quốc tịch",
        "ex": "国籍《こくせき》は ベトナムです。",
        "exVi": "Quốc tịch của tôi là Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-zairyuu",
        "jp": "在留カード",
        "reading": "ざいりゅうカード",
        "vi": "thẻ cư trú (của người nước ngoài ở Nhật)",
        "ex": "在留《ざいりゅう》カードを 見《み》せてください。",
        "exVi": "Cho tôi xem thẻ cư trú.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-passport",
        "jp": "パスポート",
        "reading": "パスポート",
        "vi": "hộ chiếu",
        "ex": "パスポートを 持《も》って 来《き》ます。",
        "exVi": "Tôi mang theo hộ chiếu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-保険証",
        "jp": "保険証",
        "reading": "ほけんしょう",
        "vi": "thẻ bảo hiểm y tế",
        "ex": "住所《じゅうしょ》を 変《か》えたら 国民《こくみん》健康《けんこう》保険証《ほけんしょう》の 記載《きさい》も 更新《こうしん》します。",
        "exVi": "Đổi chỗ ở xong phải cập nhật luôn địa chỉ trên thẻ bảo hiểm y tế quốc dân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-年金",
        "jp": "年金",
        "reading": "ねんきん",
        "vi": "lương hưu / bảo hiểm hưu trí",
        "ex": "二十歳《はたち》を 過《す》ぎたら 年金《ねんきん》の 手続《てつづ》きが 必要《ひつよう》です。",
        "exVi": "Qua 20 tuổi cần làm thủ tục hưu trí.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-税金",
        "jp": "税金",
        "reading": "ぜいきん",
        "vi": "thuế",
        "ex": "住民税《じゅうみんぜい》などの 税金《ぜいきん》は 期限《きげん》までに コンビニで 払《はら》えます。",
        "exVi": "Tiền thuế cư trú có thể đóng tại cửa hàng tiện lợi trước hạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-juuminhyou",
        "jp": "住民票",
        "reading": "じゅうみんひょう",
        "vi": "phiếu đăng ký cư dân (giấy xác nhận địa chỉ)",
        "ex": "住民票《じゅうみんひょう》を お願《ねが》いします。",
        "exVi": "Cho tôi xin phiếu đăng ký cư dân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-inkan",
        "jp": "印鑑",
        "reading": "いんかん",
        "vi": "con dấu cá nhân",
        "ex": "印鑑《いんかん》を 持《も》って 来《き》てください。",
        "exVi": "Hãy mang theo con dấu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-shomei",
        "jp": "署名",
        "reading": "しょめい",
        "vi": "chữ ký / ký tên",
        "ex": "ここに 署名《しょめい》を してください。",
        "exVi": "Hãy ký tên vào đây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-コピー",
        "jp": "コピー",
        "reading": "コピー",
        "vi": "bản photo / sao y",
        "ex": "パスポートの コピーを 一枚《いちまい》 出《だ》してください。",
        "exVi": "Hãy nộp 1 bản photo hộ chiếu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-原本",
        "jp": "原本",
        "reading": "げんぽん",
        "vi": "bản gốc",
        "ex": "確認《かくにん》のため 原本《げんぽん》を 持《も》って 来《き》てください。",
        "exVi": "Hãy mang bản gốc đến để đối chiếu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-期限",
        "jp": "期限",
        "reading": "きげん",
        "vi": "thời hạn / hạn chót",
        "ex": "転入届《てんにゅうとどけ》は 引《ひ》っ越《こ》しから 14日以内《じゅうよっかいない》と 期限《きげん》が 決《き》まっています。",
        "exVi": "Giấy khai báo chuyển đến có thời hạn quy định trong vòng 14 ngày kể từ khi dọn nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-料金",
        "jp": "料金",
        "reading": "りょうきん",
        "vi": "cước phí / giá vé",
        "ex": "郵便局《ゆうびんきょく》で 重《おも》さを 量《はか》って 小包《こづつみ》の 郵送《ゆうそう》料金《りょうきん》を 払《はら》います。",
        "exVi": "Ở bưu điện tôi cân kiện hàng rồi trả phí gửi bưu phẩm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-kitte",
        "jp": "切手",
        "reading": "きって",
        "vi": "tem thư",
        "ex": "切手《きって》を 貼《は》ります。",
        "exVi": "Tôi dán tem.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-fuutou",
        "jp": "封筒",
        "reading": "ふうとう",
        "vi": "phong bì",
        "ex": "封筒《ふうとう》に 宛名《あてな》を 書《か》きます。",
        "exVi": "Tôi viết tên người nhận lên phong bì.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-葉書",
        "jp": "葉書",
        "reading": "はがき",
        "vi": "bưu thiếp",
        "ex": "年賀状《ねんがじょう》の 葉書《はがき》を 20枚《にじゅうまい》 買《か》って 友達《ともだち》に 出《だ》します。",
        "exVi": "Tôi mua 20 tấm bưu thiếp chúc Tết gửi cho bạn bè.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-kozutsumi",
        "jp": "小包",
        "reading": "こづつみ",
        "vi": "bưu kiện nhỏ / gói đồ gửi",
        "ex": "小包《こづつみ》を ベトナムへ 送《おく》ります。",
        "exVi": "Tôi gửi bưu kiện về Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-nimotsu",
        "jp": "荷物",
        "reading": "にもつ",
        "vi": "hành lý / đồ đạc gửi",
        "ex": "荷物《にもつ》が 届《とど》きます。",
        "exVi": "Đồ gửi sẽ đến nơi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-配達",
        "jp": "配達",
        "reading": "はいたつ",
        "vi": "giao hàng",
        "ex": "書留《かきとめ》の 荷物《にもつ》が 不在《ふざい》だったので 再配達《さいはいたつ》を 頼《たの》みました。",
        "exVi": "Bưu phẩm bảo đảm tới lúc vắng nhà nên tôi đăng ký giao lại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-再配達",
        "jp": "再配達",
        "reading": "さいはいたつ",
        "vi": "giao hàng lại",
        "ex": "不在票《ふざいひょう》を 見《み》て 再配達《さいはいたつ》を お願《ねが》いします。",
        "exVi": "Xem phiếu báo vắng và hẹn giao lại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-不在票",
        "jp": "不在票",
        "reading": "ふざいひょう",
        "vi": "phiếu báo giao hàng thất bại",
        "ex": "郵便受《ゆうびんう》けに 不在票《ふざいひょう》が 入《はい》っていました。",
        "exVi": "Trong hòm thư có phiếu báo vắng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-yuubinbangou",
        "jp": "郵便番号",
        "reading": "ゆうびんばんごう",
        "vi": "mã bưu chính",
        "ex": "郵便番号《ゆうびんばんごう》を 書《か》いてください。",
        "exVi": "Hãy viết mã bưu chính.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-atena",
        "jp": "宛名",
        "reading": "あてな",
        "vi": "tên & địa chỉ người nhận (trên bì thư)",
        "ex": "宛名《あてな》は ここに 書《か》きます。",
        "exVi": "Tên người nhận viết ở đây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-差出人",
        "jp": "差出人",
        "reading": "さしだしにん",
        "vi": "người gửi",
        "ex": "封筒《ふうとう》の 裏《うら》に 差出人《さしだしにん》の 名前《なまえ》を 書《か》きます。",
        "exVi": "Viết tên người gửi ở mặt sau phong bì.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-受取人",
        "jp": "受取人",
        "reading": "うけとりにん",
        "vi": "người nhận",
        "ex": "小包《こづつみ》の 受取人《うけとりにん》の 住所《じゅうしょ》を 確認《かくにん》します。",
        "exVi": "Kiểm tra lại địa chỉ người nhận bưu kiện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-sokutatsu",
        "jp": "速達",
        "reading": "そくたつ",
        "vi": "chuyển phát hỏa tốc",
        "ex": "速達《そくたつ》で 送《おく》ります。",
        "exVi": "Tôi gửi hỏa tốc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-kakitome",
        "jp": "書留",
        "reading": "かきとめ",
        "vi": "thư bảo đảm (có ký nhận)",
        "ex": "大切《たいせつ》な 書類《しょるい》は 書留《かきとめ》で 送《おく》ります。",
        "exVi": "Giấy tờ quan trọng thì gửi bảo đảm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-国際郵便",
        "jp": "国際郵便",
        "reading": "こくさいゆうびん",
        "vi": "bưu phẩm quốc tế",
        "ex": "郵便局《ゆうびんきょく》から 国際郵便《こくさいゆうびん》で 本《ほん》を 送《おく》ります。",
        "exVi": "Gửi sách từ bưu điện bằng bưu phẩm quốc tế.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-荷造り",
        "jp": "荷造り",
        "reading": "にづくり",
        "vi": "việc đóng gói hàng",
        "ex": "送《おく》る 前《まえ》に 箱《はこ》の 荷造《にづく》りを します。",
        "exVi": "Đóng gói thùng hàng trước khi gửi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-omosa",
        "jp": "重さ",
        "reading": "おもさ",
        "vi": "trọng lượng / cân nặng",
        "ex": "重《おも》さは 二《に》キロです。",
        "exVi": "Trọng lượng là 2 kg.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-ookisa",
        "jp": "大きさ",
        "reading": "おおきさ",
        "vi": "kích thước / độ lớn",
        "ex": "大《おお》きさは 大丈夫《だいじょうぶ》です。",
        "exVi": "Kích thước thì ổn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-内容物",
        "jp": "内容物",
        "reading": "ないようぶつ",
        "vi": "đồ bên trong kiện hàng",
        "ex": "伝票《でんぴょう》に 内容物《ないようぶつ》を 英語《えいご》で 書《か》きます。",
        "exVi": "Ghi rõ món đồ bên trong bằng tiếng Anh vào phiếu gửi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-窓口番号",
        "jp": "窓口番号",
        "reading": "まどぐちばんごう",
        "vi": "số quầy giao dịch",
        "ex": "三番《さんばん》の 窓口番号《まどぐちばんごう》へ 行《い》ってください。",
        "exVi": "Xin mời đến quầy số 3.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-待ち時間",
        "jp": "待ち時間",
        "reading": "まちじかん",
        "vi": "thời gian chờ đợi",
        "ex": "予約《よやく》を すると 待《ま》ち時間《じかん》が 短《みじか》いです。",
        "exVi": "Đặt hẹn trước thì thời gian chờ ngắn hơn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-annai",
        "jp": "案内",
        "reading": "あんない",
        "vi": "hướng dẫn / chỉ dẫn",
        "ex": "案内《あんない》で 聞《き》きます。",
        "exVi": "Tôi hỏi ở quầy hướng dẫn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-相談",
        "jp": "相談",
        "reading": "そうだん",
        "vi": "trao đổi / tư vấn",
        "ex": "外国人《がいこくじん》相談《そうだん》コーナーで 保険《ほけん》の手続き《てつづき》を 相談《そうだん》しました。",
        "exVi": "Tôi đã hỏi tư vấn thủ tục bảo hiểm ở quầy hỗ trợ người nước ngoài.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-質問",
        "jp": "質問",
        "reading": "しつもん",
        "vi": "câu hỏi",
        "ex": "書類《しょるい》に 分《わ》からない 漢字《かんじ》が あって 係《かかり》の 人《ひと》に 質問《しつもん》しました。",
        "exVi": "Trong giấy tờ có chữ Hán không hiểu nên tôi hỏi nhân viên phụ trách.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-確認",
        "jp": "確認",
        "reading": "かくにん",
        "vi": "xác nhận / kiểm tra",
        "ex": "提出《ていしゅつ》する 前《まえ》に フリガナと 印鑑《いんかん》が 正《ただ》しいか 確認《かくにん》します。",
        "exVi": "Trước khi nộp tôi kiểm tra xem phần furigana và con dấu đã đúng chưa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-変更",
        "jp": "変更",
        "reading": "へんこう",
        "vi": "thay đổi",
        "ex": "引《ひ》っ越《こ》したら 14日以内《じゅうよっかいない》に 住所《じゅうしょ》変更《へんこう》の 届出《とどけで》が 要《い》ります。",
        "exVi": "Chuyển nhà xong trong vòng 14 ngày phải làm thủ tục đổi địa chỉ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-更新",
        "jp": "更新",
        "reading": "こうしん",
        "vi": "gia hạn / cập nhật",
        "ex": "二年《にねん》ごとに 部屋《へや》の 契約《けいやく》を 更新《こうしん》します。",
        "exVi": "Cứ 2 năm tôi gia hạn hợp đồng phòng một lần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-登録",
        "jp": "登録",
        "reading": "とうろく",
        "vi": "đăng ký",
        "ex": "市役所《しやくしょ》に 新《あたら》しい 住所《じゅうしょ》を 登録《とうろく》します。",
        "exVi": "Tôi đăng ký địa chỉ mới ở tòa thị chính.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-shoumeisho",
        "jp": "証明書",
        "reading": "しょうめいしょ",
        "vi": "giấy chứng nhận",
        "ex": "証明書《しょうめいしょ》は 二百円《にひゃくえん》です。",
        "exVi": "Giấy chứng nhận là 200 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8-exp-bangoufuda",
        "jp": "番号札",
        "reading": "ばんごうふだ",
        "vi": "phiếu lấy số thứ tự",
        "ex": "機械《きかい》から 番号札《ばんごうふだ》を 取《と》って 待《ま》ちます。",
        "exVi": "Lấy phiếu số thứ tự từ máy rồi ngồi chờ.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l8-exp-fuzaihyou",
        "jp": "不在連絡票",
        "reading": "ふざいれんらくひょう",
        "vi": "giấy báo giao hàng khi vắng nhà",
        "ex": "ポストに 不在連絡票《ふざいれんらくひょう》が 入《はい》っていました。",
        "exVi": "Trong hòm thư có giấy báo giao hàng lúc vắng nhà.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l8v-exp-1",
        "isExpanded": true,
        "jp": "マイナンバーカード",
        "reading": "マイナンバーカード",
        "vi": "thẻ căn cước mã số cá nhân Nhật Bản",
        "ex": "転入届《てんにゅうとどけ》と 一緒《いっしょ》に マイナンバーカードの 住所《じゅうしょ》も 変《か》えます。",
        "exVi": "Khi khai chuyển đến tôi đổi luôn địa chỉ trên thẻ My Number.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l8v-exp-2",
        "isExpanded": true,
        "jp": "転入届",
        "reading": "てんにゅうとどけ",
        "vi": "giấy khai báo chuyển đến nơi ở mới",
        "ex": "新しい《あたらしい》 町《まち》に 引《ひ》っ越《こ》したら 14日以内《じゅうよっかいない》に 転入届《てんにゅうとどけ》を 出《だ》します。",
        "exVi": "Chuyển tới khu mới ở trong 14 ngày phải nộp giấy khai báo chuyển đến.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l8v-exp-3",
        "isExpanded": true,
        "jp": "転出届",
        "reading": "てんしゅつとどけ",
        "vi": "giấy khai báo chuyển đi khỏi nơi ở cũ",
        "ex": "引っ越す《ひっこす》 前《まえ》に 今《いま》の 区役所《くやくしょ》で 転出届《てんしゅつとどけ》を 済《す》ませます。",
        "exVi": "Trước khi dọn đi tôi làm xong giấy khai chuyển đi ở ủy ban quận cũ.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l8v-exp-4",
        "isExpanded": true,
        "jp": "記入見本",
        "reading": "きにゅうみほん",
        "vi": "bản mẫu hướng dẫn cách điền giấy tờ",
        "ex": "書き方《かきかた》に 迷《まよ》ったら 机《つくえ》の 上《うえ》にある 記入見本《きにゅうみほん》を 見《み》ます。",
        "exVi": "Lúng túng không biết điền thì xem bản mẫu hướng dẫn đặt sẵn trên bàn.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l8v-exp-5",
        "isExpanded": true,
        "jp": "手数料",
        "reading": "てすうりょう",
        "vi": "lệ phí làm giấy tờ",
        "ex": "住民票《じゅうみんひょう》を 1通《いっつう》 発行《はっこう》する 手数料《てすうりょう》は 300円《さんびゃくえん》です。",
        "exVi": "Lệ phí cấp 1 bản giấy xác nhận cư trú là 300 yên.",
        "category": "Danh từ",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l8-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l8v-必要な",
        "jp": "必要な",
        "reading": "ひつよう",
        "vi": "cần thiết / sự cần thiết",
        "ex": "住民票《じゅうみんひょう》を 取《と》るのに 在留《ざいりゅう》カードと 300円《さんびゃくえん》が 必要《ひつよう》です。",
        "exVi": "Để lấy giấy xác nhận cư trú cần thẻ lưu trú và lệ phí 300 yên.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-大切な",
        "jp": "大切な",
        "reading": "たいせつな",
        "vi": "quan trọng",
        "ex": "在留《ざいりゅう》カードと パスポートは 大切《たいせつ》な 身分《みぶん》証明書《しょうめいしょ》です。",
        "exVi": "Thẻ cư trú và hộ chiếu là giấy tờ tùy thân quan trọng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "番号札《ばんごうふだ》を 取《と》って 名前《なまえ》を 書《か》くだけなので 手続《てつづ》きは 簡単《かんたん》です。",
        "exVi": "Chỉ cần lấy số thứ tự rồi viết tên nên thủ tục rất đơn giản.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-複雑な",
        "jp": "複雑な",
        "reading": "ふくざつな",
        "vi": "phức tạp",
        "ex": "税金《ぜいきん》と 年金《ねんきん》の 免除《めんじょ》申請《しんせい》は 書類《しょるい》が 多《おお》くて 少《すこ》し 複雑《ふくざつ》です。",
        "exVi": "Thủ tục xin miễn giảm thuế và lương hưu nhiều giấy tờ nên hơi phức tạp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-正確な",
        "jp": "正確な",
        "reading": "せいかくな",
        "vi": "chính xác",
        "ex": "申請書《しんせいしょ》には 在留《ざいりゅう》カードの 通《とお》りに 正確《せいかく》な ローマ字《じ》を 書《か》きます。",
        "exVi": "Trên đơn đăng ký tôi viết chữ La-tinh chính xác như trên thẻ cư trú.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-正式な",
        "jp": "正式な",
        "reading": "せいしきな",
        "vi": "chính thức",
        "ex": "学校《がっこう》に 出《だ》す 書類《しょるい》は 市役所《しやくしょ》の 正式《せいしき》な 住民票《じゅうみんひょう》です。",
        "exVi": "Giấy tờ nộp cho trường là giấy cư trú bản chính thức của ủy ban thành phố.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "マイナンバーカードが あれば コンビニでも 住民票《じゅうみんひょう》が 取《と》れて 便利《べんり》です。",
        "exVi": "Có thẻ My Number thì lấy được giấy cư trú ngay ở konbini rất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "平日《へいじつ》の 夕方《ゆうがた》 5時《ごじ》で 窓口《まどぐち》が 閉《し》まるのは 少《すこ》し 不便《ふべん》です。",
        "exVi": "Quầy làm việc đóng cửa lúc 5 giờ chiều ngày thường hơi bất tiện chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l8v-早い",
        "jp": "早い",
        "reading": "はやい",
        "vi": "Sớm; nhanh",
        "ex": "普通《ふつう》郵便《ゆうびん》より 速達《そくたつ》の ほうが 相手《あいて》に 早《はや》く 届《とど》きます。",
        "exVi": "Thư chuyển phát nhanh đến tay người nhận sớm hơn thư thường.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l8v-遅い",
        "jp": "遅い",
        "reading": "おそい",
        "vi": "Muộn; chậm",
        "ex": "午後《ごご》は 窓口《まどぐち》が 混《こ》んでいて 順番《じゅんばん》が 回《まわ》るのが 遅《おそ》いです。",
        "exVi": "Buổi chiều quầy đông nên đến lượt khá chậm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l8v-重い",
        "jp": "重い",
        "reading": "おもい",
        "vi": "nặng",
        "ex": "本《ほん》を たくさん 詰《つ》めた ゆうパックの 箱《はこ》は かなり 重《おも》いです。",
        "exVi": "Thùng bưu phẩm YouPack nhét đầy sách nặng ra phết.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l8v-軽い",
        "jp": "軽い",
        "reading": "かるい",
        "vi": "nhẹ",
        "ex": "衣類《いるい》だけの 小包《こづつみ》は 軽《かる》くて 送料《そうりょう》も 安《やす》かったです。",
        "exVi": "Kiện hàng chỉ đựng quần áo nhẹ nên cước gửi cũng rẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l8v-大きい",
        "jp": "大きい",
        "reading": "おおきい",
        "vi": "To, lớn",
        "ex": "国《くに》へ お菓子《かし》を 送《おく》るため 大《おお》きい 段ボール箱《ばこ》を 買《か》いました。",
        "exVi": "Để gửi bánh kẹo về nước tôi mua một thùng các-tông cỡ lớn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l8v-小さい",
        "jp": "小さい",
        "reading": "ちいさい",
        "vi": "Nhỏ, bé",
        "ex": "印鑑《いんかん》は 小《ちい》さいので なくさないように ケースに 入《い》れます。",
        "exVi": "Con dấu cá nhân nhỏ nên tôi bỏ vào hộp đựng cho khỏi mất.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      }
    ]
  },
  {
    "id": "l8-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l8v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "午前《ごぜん》9時《くじ》に 行《い》ったら 空《す》いていて すぐ 番号《ばんごう》を 呼《よ》ばれました。",
        "exVi": "Đi lúc 9 giờ sáng thấy vắng nên được gọi số ngay lập tức.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "郵便《ゆうびん》の 窓口《まどぐち》は 5時《ごじ》に もう 閉《し》まってしまいました。",
        "exVi": "Quầy giao dịch bưu điện đã đóng cửa lúc 5 giờ rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "新《あたら》しい 保険証《ほけんしょう》は まだ 自宅《じたく》に 届《とど》いていません。",
        "exVi": "Thẻ bảo hiểm mới vẫn chưa gửi tới nhà tôi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-必ず",
        "jp": "必ず",
        "reading": "かならず",
        "vi": "nhất định / chắc chắn",
        "ex": "市役所《しやくしょ》へ 行《い》くときは 在留《ざいりゅう》カードと パスポートを 必《かなら》ず 持《も》って 行《い》きます。",
        "exVi": "Khi đi ủy ban thành phố nhất định phải mang thẻ cư trú và hộ chiếu.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-全部",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "Toàn bộ, tất cả",
        "ex": "見本《みほん》を 見《み》ながら 申請書《しんせいしょ》の 欄《らん》を 全部《ぜんぶ》 埋《う》めました。",
        "exVi": "Vừa xem mẫu điền tôi vừa điền kín toàn bộ các ô trên đơn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "年度《ねんど》初《はじ》めは 手続《てつづ》きの 人《ひと》が 多《おお》くて 少《すこ》し 待《ま》ち時間《じかん》が 長《なが》いです。",
        "exVi": "Đầu năm tài chính đông người làm thủ tục nên thời gian chờ hơi lâu chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "案内《あんない》の 日本語《にほんご》が 難《むずか》しいときは ゆっくり 読《よ》み直《なお》します。",
        "exVi": "Gặp phần hướng dẫn tiếng Nhật khó tôi đọc lại chậm rãi từng chữ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "期限《きげん》ギリギリに ならないように 早《はや》く 郵送《ゆうそう》しました。",
        "exVi": "Để không bị sát hạn tôi đã gửi bưu điện từ sớm.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "時々《ときどき》、不在票《ふざいひょう》を 郵便受《ゆうびんう》けから 忘《わす》れずに 出《だ》します。",
        "exVi": "Thỉnh thoảng nhớ kiểm tra giấy báo phát vắng nhà trong hòm thư.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l8v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "郵便局員《ゆうびんきょくいん》は 雨《あめ》の 日《ひ》も 毎日《まいにち》 バイクで 手紙《てがみ》を 配《くば》ります。",
        "exVi": "Nhân viên bưu điện dù trời mưa vẫn đi xe máy phát thư hàng ngày.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l8-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l8v-手続きをしたいです",
        "jp": "手続きをしたいです",
        "reading": "てつづきをしたいです",
        "vi": "tôi muốn làm thủ tục",
        "ex": "転入《てんにゅう》の 手続《てつづ》きを したいです。",
        "exVi": "Tôi muốn làm thủ tục chuyển đến ở.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l8v-書き方が分かりません",
        "jp": "書き方が分かりません",
        "reading": "かきかたがわかりません",
        "vi": "tôi không biết cách viết",
        "ex": "すみません、この 書類《しょるい》の 書《か》き方《かた》が 分《わ》かりません。",
        "exVi": "Xin lỗi, tôi không biết cách điền tờ giấy này.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l8v-住所を変更したいです",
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
        "id": "l8v-在留カードを更新したいです",
        "jp": "在留カードを更新したいです",
        "reading": "ざいりゅうカードをこうしんしたいです",
        "vi": "tôi muốn gia hạn thẻ cư trú",
        "ex": "来月《らいげつ》、在留《ざいりゅう》カードを 更新《こうしん》したいです。",
        "exVi": "Tháng sau tôi muốn gia hạn thẻ cư trú.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l8v-荷物を送りたいです",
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
        "id": "l8v-再配達をお願いします",
        "jp": "再配達をお願いします",
        "reading": "さいはいたつをおねがいします",
        "vi": "nhờ giao lại hàng giúp tôi",
        "ex": "明日《あした》の 午前中《ごぜんちゅう》に 再配達《さいはいたつ》を お願《ねが》いします。",
        "exVi": "Nhờ giao lại hàng vào sáng mai giúp tôi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l8v-期限はいつですか",
        "jp": "期限はいつですか",
        "reading": "きげんはいつですか",
        "vi": "hạn chót là khi nào ạ",
        "ex": "この 申請《しんせい》の 期限《きげん》は いつですか。",
        "exVi": "Hạn nộp đơn này là khi nào ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l8v-コピーは必要ですか",
        "jp": "コピーは必要ですか",
        "reading": "コピーはひつようですか",
        "vi": "có cần bản photo không ạ",
        "ex": "パスポートの コピーは 必要《ひつよう》ですか。",
        "exVi": "Có cần bản photo hộ chiếu không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l8v-印鑑は必要ですか",
        "jp": "印鑑は必要ですか",
        "reading": "いんかんはひつようですか",
        "vi": "có cần con dấu không ạ",
        "ex": "この 届出《とどけで》に 印鑑《いんかん》は 必要《ひつよう》ですか。",
        "exVi": "Tờ khai này có cần đóng dấu không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l8v-番号札をお取りください",
        "jp": "番号札をお取りください",
        "reading": "ばんごうふだをおとりください",
        "vi": "xin vui lòng lấy số thứ tự",
        "ex": "「まず 機械《きかい》から 番号札《ばんごうふだ》を お取《と》りください。」",
        "exVi": "Trước tiên vui lòng rút phiếu số thứ tự từ máy.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l8v-こちらに書いてください",
        "jp": "こちらに書いてください",
        "reading": "こちらにかいてください",
        "vi": "xin mời viết vào chỗ này",
        "ex": "「お名前《なまえ》を こちらに 書《か》いてください。」",
        "exVi": "Xin vui lòng viết tên vào phần này.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l8v-本人確認をします",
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
        "id": "l8v-少々お待ちください",
        "jp": "少々お待ちください",
        "reading": "しょうしょうおまちください",
        "vi": "Xin vui lòng đợi một chút",
        "ex": "証明書《しょうめいしょ》を 発行《はっこう》する 間《あいだ》、「少々《しょうしょう》 お待《ま》ちください」と 案内《あんない》されました。",
        "exVi": "Trong lúc in giấy xác nhận nhân viên hướng dẫn ‘Xin vui lòng đợi một chút ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l8v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "書類《しょるい》を 受《う》け取《と》って 窓口《まどぐち》の人《ひと》に「ありがとうございました」と お礼《れい》を 言《い》いました。",
        "exVi": "Nhận xong giấy tờ tôi cảm ơn nhân viên quầy giao dịch.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l8-exp-phr-1",
        "jp": "住民票を一通ください",
        "reading": "じゅうみんひょうをいっつうください",
        "vi": "Cho tôi xin 1 bản giấy xác nhận cư trú.",
        "ex": "すみません、マイナンバー入《い》りの 住民票《じゅうみんひょう》を 一通《いっつう》 ください。",
        "exVi": "Xin lỗi, cho tôi 1 bản giấy cư trú có ghi mã MyNumber ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l8-exp-phr-3",
        "jp": "ここに住所を書いてください",
        "reading": "ここにじゅうしょをかいてください",
        "vi": "Hãy viết địa chỉ vào đây.",
        "ex": "申請書《しんせいしょ》の この 欄《らん》に 住所《じゅうしょ》を 書《か》いてください。",
        "exVi": "Hãy điền địa chỉ vào ô này trên tờ đơn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l8v-exp-6",
        "isExpanded": true,
        "jp": "住民票を取りたいのですが",
        "reading": "じゅうみんひょうをとりたいのですが",
        "vi": "Tôi muốn xin cấp giấy xác nhận cư trú ạ",
        "ex": "窓口《まどぐち》の 人《ひと》に「住民票《じゅうみんひょう》を 取《と》りたいのですが」と 伝《つた》えます。",
        "exVi": "Tôi nói với nhân viên quầy ‘Tôi muốn xin cấp giấy xác nhận cư trú ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l8v-exp-7",
        "isExpanded": true,
        "jp": "この書類を速達でお願いします",
        "reading": "このしょるいをそくたつでおねがいします",
        "vi": "Gửi giúp tôi hồ sơ này bằng chuyển phát nhanh ạ",
        "ex": "郵便局《ゆうびんきょく》の カウンターで「これを 速達《そくたつ》で お願《ねが》いします」と 頼《たの》みます。",
        "exVi": "Ở quầy bưu điện tôi nhờ ‘Gửi giúp tôi tập hồ sơ này dạng chuyển phát nhanh ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l8-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l8v-bangou",
        "jp": "番号",
        "reading": "ばんごう",
        "vi": "số (số thứ tự, số hiệu)",
        "ex": "番号《ばんごう》は 二十五番《にじゅうごばん》です。",
        "exVi": "Số thứ tự là số 25.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-junban",
        "jp": "順番",
        "reading": "じゅんばん",
        "vi": "thứ tự / lượt",
        "ex": "順番《じゅんばん》まで 待《ま》ちます。",
        "exVi": "Tôi chờ đến lượt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-tantou",
        "jp": "担当",
        "reading": "たんとう",
        "vi": "người phụ trách / phụ trách",
        "ex": "担当《たんとう》の 人《ひと》に 聞《き》きます。",
        "exVi": "Tôi hỏi người phụ trách.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-shokuin",
        "jp": "職員",
        "reading": "しょくいん",
        "vi": "nhân viên cơ quan / cán bộ",
        "ex": "職員《しょくいん》は 書類《しょるい》を 見《み》ます。",
        "exVi": "Nhân viên xem giấy tờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-shinseisho",
        "jp": "申請書",
        "reading": "しんせいしょ",
        "vi": "đơn xin / tờ đơn",
        "ex": "申請書《しんせいしょ》に 記入《きにゅう》します。",
        "exVi": "Tôi điền vào tờ đơn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-youshi",
        "jp": "用紙",
        "reading": "ようし",
        "vi": "tờ form / giấy mẫu để điền",
        "ex": "用紙《ようし》を ください。",
        "exVi": "Cho tôi tờ form.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-denwabangou",
        "jp": "電話番号",
        "reading": "でんわばんごう",
        "vi": "số điện thoại",
        "ex": "電話番号《でんわばんごう》を 書《か》きます。",
        "exVi": "Tôi viết số điện thoại.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-shokuinshitsu",
        "jp": "職員室",
        "reading": "しょくいんしつ",
        "vi": "phòng giáo viên",
        "ex": "職員室《しょくいんしつ》で 先生《せんせい》に 聞《き》きます。",
        "exVi": "Tôi hỏi cô ở phòng giáo viên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-jimushitsu",
        "jp": "事務室",
        "reading": "じむしつ",
        "vi": "văn phòng trường / phòng hành chính",
        "ex": "事務室《じむしつ》で 証明書《しょうめいしょ》を 申請《しんせい》します。",
        "exVi": "Tôi xin giấy chứng nhận ở văn phòng trường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-keijiban",
        "jp": "掲示板",
        "reading": "けいじばん",
        "vi": "bảng thông báo",
        "ex": "掲示板《けいじばん》の 紙《かみ》を 読《よ》みます。",
        "exVi": "Tôi đọc tờ giấy trên bảng thông báo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-zaigaku",
        "jp": "在学証明書",
        "reading": "ざいがくしょうめいしょ",
        "vi": "giấy chứng nhận đang theo học",
        "ex": "在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》します。",
        "exVi": "Tôi xin giấy chứng nhận đang theo học.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-seiseki",
        "jp": "成績",
        "reading": "せいせき",
        "vi": "thành tích / kết quả học tập",
        "ex": "成績《せいせき》は 掲示板《けいじばん》です。",
        "exVi": "Kết quả học tập có ở bảng thông báo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-kyoka",
        "jp": "許可",
        "reading": "きょか",
        "vi": "sự cho phép / giấy phép",
        "ex": "先生《せんせい》の 許可《きょか》が 要《い》ります。",
        "exVi": "Cần có sự cho phép của cô giáo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-tegami",
        "jp": "手紙",
        "reading": "てがみ",
        "vi": "thư (thư tay)",
        "ex": "手紙《てがみ》を 送《おく》ります。",
        "exVi": "Tôi gửi thư.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-hagaki",
        "jp": "はがき",
        "reading": "はがき",
        "vi": "bưu thiếp",
        "ex": "はがきを 買《か》います。",
        "exVi": "Tôi mua bưu thiếp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-posuto",
        "jp": "ポスト",
        "reading": "ポスト",
        "vi": "hộp thư (để bỏ thư vào)",
        "ex": "ポストは 入口《いりぐち》の 近《ちか》くです。",
        "exVi": "Hộp thư ở gần lối vào.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-koukuubin",
        "jp": "航空便",
        "reading": "こうくうびん",
        "vi": "gửi đường hàng không",
        "ex": "航空便《こうくうびん》は 一週間《いっしゅうかん》ぐらいです。",
        "exVi": "Đường hàng không mất khoảng 1 tuần.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-funabin",
        "jp": "船便",
        "reading": "ふなびん",
        "vi": "gửi đường biển",
        "ex": "船便《ふなびん》は 安《やす》いです。",
        "exVi": "Đường biển thì rẻ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-souryou",
        "jp": "送料",
        "reading": "そうりょう",
        "vi": "cước phí gửi",
        "ex": "送料《そうりょう》は いくらですか。",
        "exVi": "Cước phí gửi là bao nhiêu?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-nakami",
        "jp": "中身",
        "reading": "なかみ",
        "vi": "nội dung bên trong (bưu kiện)",
        "ex": "中身《なかみ》は 本《ほん》です。",
        "exVi": "Bên trong là sách.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-nissuu",
        "jp": "日数",
        "reading": "にっすう",
        "vi": "số ngày (cần để đến nơi)",
        "ex": "日数《にっすう》は 一週間《いっしゅうかん》ぐらいです。",
        "exVi": "Số ngày cần là khoảng 1 tuần.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l8v-kokusai",
        "jp": "国際",
        "reading": "こくさい",
        "vi": "quốc tế",
        "ex": "国際《こくさい》の 小包《こづつみ》です。",
        "exVi": "Đây là bưu kiện quốc tế.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l8vb-shinseisuru",
    "jp": "申請する",
    "reading": "しんせいする",
    "group": "III",
    "vi": "nộp đơn xin / đăng ký",
    "masu": "申請します",
    "te": "申請して",
    "particle": "[Giấy tờ / chế độ] を [Nơi] に 申請する",
    "structure": "[Cái gì] を 申請します",
    "usage": "Làm thủ tục hành chính xin cấp giấy, gia hạn visa hoặc trợ cấp.",
    "ex": "市役所《しやくしょ》で 住民票《じゅうみんひょう》の 発行《はっこう》を 申請《しんせい》します。",
    "exVi": "Tôi làm đơn xin cấp giấy cư trú ở tòa thị chính.",
    "useCases": [
      {
        "label": "Nộp đơn xin cấp giấy",
        "phrase": "証明書を申請する",
        "meaning": "Xin trường hoặc cơ quan cấp giấy xác nhận.",
        "ex": "学校《がっこう》の 事務室《じむしつ》で 在学《ざいがく》 証明書《しょうめいしょ》を 申請《しんせい》しました。",
        "exVi": "Tôi đã xin giấy chứng nhận học sinh ở phòng hành chính."
      },
      {
        "label": "Xin gia hạn thẻ cư trú",
        "phrase": "更新を申請する",
        "meaning": "Nộp hồ sơ gia hạn đúng quy định.",
        "ex": "期限《きげん》の 一か月《いっかげつ》 前《まえ》に ビザの 更新《こうしん》を 申請《しんせい》します。",
        "exVi": "Nộp đơn gia hạn visa trước ngày hết hạn 1 tháng."
      },
      {
        "label": "Đăng ký sử dụng dịch vụ",
        "phrase": "許可を申請する",
        "meaning": "Xin cấp phép sử dụng bãi xe hay phòng học.",
        "ex": "学校《がっこう》の 駐輪場《ちゅうりんじょう》を 申請《しんせい》して 許可証《きょかしょう》を もらいました。",
        "exVi": "Tôi đăng ký bãi xe đạp của trường và nhận thẻ phép."
      }
    ]
  },
  {
    "id": "l8vb-todokeru",
    "jp": "届ける",
    "reading": "とどける",
    "group": "II",
    "vi": "khai báo / giao tới",
    "masu": "届けます",
    "te": "届けて",
    "particle": "[Nơi] に [Nội dung] を 届ける",
    "structure": "[Cái gì] を 届けます",
    "usage": "Tha động từ nhóm II: mang đồ tới tận nơi hoặc trình báo cơ quan.",
    "ex": "住所《じゅうしょ》が 変《か》わったら 市役所《しやくしょ》に 届《とど》けます。",
    "exVi": "Khi đổi địa chỉ thì lên tòa thị chính khai báo.",
    "useCases": [
      {
        "label": "Nộp giấy khai báo hành chính",
        "phrase": "転出届を届ける",
        "meaning": "Khai báo thay đổi thông tin cư trú.",
        "ex": "アルバイト先《さき》に 銀行口座《ぎんこうこうざ》の 番号《ばんごう》を 届《とど》けました。",
        "exVi": "Tôi đã báo số tài khoản ngân hàng cho nơi làm thêm."
      },
      {
        "label": "Giao hàng tới tận tay",
        "phrase": "家に荷物を届ける",
        "meaning": "Chuyển bưu phẩm từ nơi gửi đến tay người nhận.",
        "ex": "二日《ふつか》以内《いない》に 友達《ともだち》の 家《いえ》へ 小包《こづつみ》を 届《とど》けます。",
        "exVi": "Giao bưu kiện đến nhà bạn trong vòng 2 ngày."
      },
      {
        "label": "Nộp đồ nhặt được",
        "phrase": "落とし物を届ける",
        "meaning": "Đem đồ ai đó đánh rơi nộp cho trạm bảo vệ/ga.",
        "ex": "駅《えき》で 拾《ひろ》った 財布《さいふ》を 駅員《えきいん》さんに 届《とど》けました。",
        "exVi": "Tôi đã giao chiếc ví nhặt được ở ga cho nhân viên nhà ga."
      }
    ]
  },
  {
    "id": "l8vb-書く",
    "jp": "書く",
    "reading": "かく",
    "group": "I",
    "vi": "viết / điền",
    "masu": "書きます",
    "te": "書いて",
    "particle": "[Nội dung] を [Giấy] に 書く",
    "structure": "[Cái gì] を [Giấy] に 書きます",
    "usage": "Viết thông tin cá nhân, địa chỉ hoặc ký tên vào biểu mẫu.",
    "ex": "申込書《もうしこみしょ》に 住所《じゅうしょ》と 氏名《しみい》を 書《か》きます。",
    "exVi": "Tôi viết địa chỉ và họ tên vào đơn đăng ký.",
    "useCases": [
      {
        "label": "Điền phiếu đăng ký / hành chính",
        "phrase": "申請書に書く",
        "meaning": "Viết đúng chữ theo mẫu quy định.",
        "ex": "生年月日《せいねんがっぴ》は 西暦《せいれき》で こちらに 書《か》いてください。",
        "exVi": "Ngày tháng năm sinh xin ghi theo dương lịch vào đây."
      },
      {
        "label": "Ghi địa chỉ lên bưu phẩm",
        "phrase": "宛名を書く",
        "meaning": "Viết tên, mã bưu điện người nhận và người gửi.",
        "ex": "封筒《ふうとう》の 表《おもて》に 郵便番号《ゆうびんばんごう》と 宛名《あてな》を 書《か》きます。",
        "exVi": "Viết mã bưu điện và tên người nhận ở mặt trước phong bì."
      },
      {
        "label": "Viết sơ yếu lý lịch",
        "phrase": "履歴書を書く",
        "meaning": "Điền kinh nghiệm và nguyện vọng xin việc.",
        "ex": "丁寧《ていねい》な 字《じ》で アルバイトの 履歴書《りれきしょ》を 書《か》きました。",
        "exVi": "Tôi viết sơ yếu lý lịch xin làm thêm bằng chữ nắn nót."
      }
    ]
  },
  {
    "id": "l8vb-kinyuusuru",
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
    "id": "l8vb-確認する",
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
    "id": "l8vb-henkousuru",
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
    "id": "l8vb-更新する",
    "jp": "更新する",
    "reading": "こうしんする",
    "group": "III",
    "vi": "gia hạn / cập nhật",
    "masu": "更新します",
    "te": "更新して",
    "particle": "[Thẻ / hợp đồng] を 更新する",
    "structure": "[Cái gì] を 更新します",
    "usage": "Gia hạn giấy tờ hết hạn (visa, thẻ cư trú, hợp đồng nhà).",
    "ex": "来月《らいげつ》、在留《ざいりゅう》カードを 更新《こうしん》しなければなりません。",
    "exVi": "Tháng sau tôi phải gia hạn thẻ cư trú.",
    "useCases": [
      {
        "label": "Gia hạn hợp đồng nhà",
        "phrase": "契約を更新する",
        "meaning": "Tiếp tục ở thêm kỳ hạn mới.",
        "ex": "今の 部屋《へや》が 気《き》に入《い》っているので 契約《けいやく》を 更新《こうしん》します。",
        "exVi": "Vì thích phòng hiện tại nên tôi gia hạn hợp đồng."
      },
      {
        "label": "Gia hạn thẻ cư trú / hộ chiếu",
        "phrase": "在留カードを更新する",
        "meaning": "Làm thủ tục trước khi hết hạn.",
        "ex": "期限《きげん》が 切《き》れる 前《まえ》に カードを 更新《こうしん》します。",
        "exVi": "Làm gia hạn thẻ trước khi hết hạn."
      },
      {
        "label": "Cập nhật thông tin mới",
        "phrase": "予定を更新する",
        "meaning": "Cập nhật dữ liệu hay lịch trình mới nhất.",
        "ex": "変更《へんこう》が あったら カレンダーの 予定《よてい》を 更新《こうしん》します。",
        "exVi": "Nếu có thay đổi thì cập nhật lại lịch trên lịch."
      }
    ]
  },
  {
    "id": "l8vb-登録する",
    "jp": "登録する",
    "reading": "とうろくする",
    "group": "III",
    "vi": "đăng ký (lưu thông tin)",
    "masu": "登録します",
    "te": "登録して",
    "particle": "[Thông tin] を [Hệ thống / nơi] に 登録する",
    "structure": "[Cái gì] を 登録します",
    "usage": "Đăng ký thông tin chính thức vào sổ sách, hệ thống hay ứng dụng.",
    "ex": "市役所《しやくしょ》に 新《あたら》しい 住所《じゅうしょ》を 登録《とうろく》しました。",
    "exVi": "Tôi đã đăng ký địa chỉ mới ở tòa thị chính.",
    "useCases": [
      {
        "label": "Đăng ký cư trú / tài khoản",
        "phrase": "住民登録をする",
        "meaning": "Ghi tên vào danh sách cư dân địa phương.",
        "ex": "日本《にほん》に 着《つ》いたら すぐ 住所《じゅうしょ》を 登録《とうろく》しなければなりません。",
        "exVi": "Sang Nhật xong phải đăng ký địa chỉ ngay."
      },
      {
        "label": "Đăng ký số điện thoại / thẻ",
        "phrase": "口座を登録する",
        "meaning": "Lưu số tài khoản nhận lương hay trừ tiền tự động.",
        "ex": "自動《じどう》 引《ひ》き落《お》としのために 銀行《ぎんこう》 口座《こうざ》を 登録《とうろく》します。",
        "exVi": "Đăng ký tài khoản ngân hàng để trừ tiền tự động."
      },
      {
        "label": "Lưu thông tin nhận tin báo",
        "phrase": "連絡先を登録する",
        "meaning": "Đăng ký email/app nhận thông báo khẩn cấp.",
        "ex": "防災《ぼうさい》アプリに 自分《じぶん》の 地域《ちいき》を 登録《とうろく》しておきます。",
        "exVi": "Đăng ký sẵn khu vực sống trên ứng dụng phòng chống thiên tai."
      }
    ]
  },
  {
    "id": "l8vb-okuru",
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
    "id": "l8vb-uketoru",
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
    "id": "l8vb-配達する",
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
    "id": "l8vb-再配達する",
    "jp": "再配達する",
    "reading": "さいはいたつする",
    "group": "III",
    "vi": "giao hàng lại",
    "masu": "再配達します",
    "te": "再配達して",
    "particle": "[Bưu kiện] を [Giờ] に 再配達する",
    "structure": "再配達を お願いします",
    "usage": "Giao lại kiện hàng sau khi lần giao đầu khách vắng nhà.",
    "ex": "不在票《ふざいひょう》の 番号《ばんごう》で 再配達《さいはいたつ》を 頼《たの》みました。",
    "exVi": "Tôi đã đặt giao hàng lại theo mã trên phiếu báo vắng.",
    "useCases": [
      {
        "label": "Yêu cầu giao lại qua mạng",
        "phrase": "再配達を申し込む",
        "meaning": "Chọn khung giờ chắc chắn có mặt ở nhà.",
        "ex": "今日《きょう》の 夜《よる》 七時《しちじ》から 九時《くじ》の間に 再配達《さいはいたつ》を お願《ねが》いします。",
        "exVi": "Nhờ giao lại hàng vào khoảng 7 đến 9 giờ tối nay."
      },
      {
        "label": "Bưu điện giao lại lần hai",
        "phrase": "指定時間に再配達する",
        "meaning": "Nhân viên giao hàng mang tới đúng giờ hẹn.",
        "ex": "頼《たの》んだ 時間《じかん》どおりに 郵便局《ゆうびんきょく》が 再配達《さいはいたつ》してくれました。",
        "exVi": "Bưu điện đã giao lại đúng giờ tôi hẹn."
      },
      {
        "label": "Tránh để lỡ giao hàng lại",
        "phrase": "家にいる時間を選ぶ",
        "meaning": "Kiểm tra giờ trống trước khi đặt giao lại.",
        "ex": "再配達《さいはいたつ》の ときは 必《かなら》ず 家《いえ》に いる ようにします。",
        "exVi": "Lúc hẹn giao lại nhất định phải có mặt ở nhà."
      }
    ]
  },
  {
    "id": "l8vb-測る",
    "jp": "測る",
    "reading": "はかる",
    "group": "I",
    "vi": "đo / cân (nhiệt độ, cân nặng)",
    "masu": "測ります",
    "te": "測って",
    "particle": "[Nhiệt độ / huyết áp / kích thước] を 測る",
    "structure": "[Cái gì] を 測ります",
    "usage": "Đo thân nhiệt, huyết áp, trọng lượng bưu kiện hoặc kích thước.",
    "ex": "受付《うけつけ》で 体温計《たいおんけい》を 借《か》りて 体温《たいおん》を 測《はか》ります。",
    "exVi": "Mượn nhiệt kế ở quầy tiếp nhận để đo thân nhiệt.",
    "useCases": [
      {
        "label": "Đo nhiệt độ / huyết áp",
        "phrase": "血圧を測る",
        "meaning": "Kiểm tra chỉ số cơ thể trước khi gặp bác sĩ.",
        "ex": "まず 機械《きかい》に 腕《うで》を 入《い》れて 血圧《けつあつ》を 測《はか》ってください。",
        "exVi": "Trước tiên hãy đưa tay vào máy đo huyết áp."
      },
      {
        "label": "Cân đo kiện hàng ở bưu điện",
        "phrase": "重さを測る",
        "meaning": "Cân nặng và đo kích thước để tính cước gửi.",
        "ex": "郵便局《ゆうびんきょく》の 窓口《まどぐち》で 小包《こづつみ》の 重《おも》さを 測《はか》ってもらいます。",
        "exVi": "Nhờ nhân viên quầy bưu điện cân nặng bưu kiện."
      },
      {
        "label": "Đo kích cỡ phòng / quần áo",
        "phrase": "長さを測る",
        "meaning": "Đo chiều dài đồ đạc trước khi mua.",
        "ex": "カーテンを 買《か》う 前《まえ》に 窓《まど》の 高《たか》さを 測《はか》ります。",
        "exVi": "Trước khi mua rèm phải đo chiều cao cửa sổ."
      }
    ]
  },
  {
    "id": "l8vb-払う",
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
    "id": "l8vb-相談する",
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
    "id": "l8vb-質問する",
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
    "id": "l8vb-案内する",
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
    "id": "l8vb-待つ",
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
    "id": "l8vb-並ぶ",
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
    "id": "l8vb-持って行く",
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
    "id": "l8-exp-vb-toru",
    "jp": "取る",
    "reading": "とる",
    "group": "I",
    "particle": "[Giấy tờ / số] を 取る",
    "structure": "窓口《まどぐち》で [Giấy tờ] を 取ります",
    "masu": "取ります",
    "te": "取って",
    "usage": "Lấy phiếu số thứ tự, xin cấp giấy xác nhận cư trú hoặc chụp bản sao.",
    "vi": "lấy / xin cấp",
    "ex": "市役所《しやくしょ》で 住民票《じゅうみんひょう》を 取《と》ってきました。",
    "exVi": "Tôi đã đi lấy giấy xác nhận cư trú ở tòa thị chính.",
    "useCases": [
      {
        "label": "Lấy số thứ tự",
        "phrase": "番号札を取る",
        "meaning": "Bấm lấy số trước khi chờ gọi tên.",
        "ex": "まず 入口《いりぐち》で 番号札《ばんごうふだ》を 取《と》ってください。",
        "exVi": "Trước tiên hãy lấy số thứ tự ở lối vào."
      },
      {
        "label": "Xin cấp giấy cư trú",
        "phrase": "住民票を取る",
        "meaning": "Xin cấp giấy xác nhận địa chỉ.",
        "ex": "口座《こうざ》を 作《つく》るために 住民票《じゅうみんひょう》を 取《と》ります。",
        "exVi": "Tôi xin cấp giấy cư trú để đi mở tài khoản."
      },
      {
        "label": "Lấy dấu xác nhận",
        "phrase": "ハンコをもらう・取る",
        "meaning": "Hoàn tất thủ tục đóng dấu.",
        "ex": "窓口《まどぐち》で 確認《かくにん》の スタンプを 取《と》ります。",
        "exVi": "Xin dấu xác nhận ở quầy giao dịch."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "市",
    "on": "シ",
    "kun": "いち",
    "vi": "THỊ",
    "compounds": [
      {
        "jp": "〜市",
        "reading": "〜し",
        "vi": "thành phố ~",
        "inLesson": true
      },
      {
        "jp": "ホーチミン市 — TP. Hồ Chí Minh",
        "reading": "",
        "vi": "",
        "inLesson": true
      },
      {
        "jp": "ハノイ市 — TP. Hà Nội",
        "reading": "",
        "vi": "",
        "inLesson": true
      }
    ]
  },
  {
    "char": "役",
    "on": "ヤク",
    "kun": "—",
    "vi": "công vụ / vai trò",
    "compounds": [
      {
        "jp": "市役所",
        "reading": "しやくしょ",
        "vi": "tòa thị chính",
        "inLesson": true
      }
    ]
  },
  {
    "char": "区",
    "on": "ク",
    "kun": "—",
    "vi": "KHU",
    "compounds": [
      {
        "jp": "〜区",
        "reading": "〜く",
        "vi": "quận ~",
        "inLesson": true
      },
      {
        "jp": "新宿区",
        "reading": "しんじゅくく",
        "vi": "quận Shinjuku",
        "inLesson": true
      },
      {
        "jp": "1区",
        "reading": "いっく",
        "vi": "Quận 1",
        "inLesson": true
      }
    ]
  },
  {
    "char": "郵",
    "on": "ユウ",
    "kun": "—",
    "vi": "bưu chính",
    "compounds": [
      {
        "jp": "郵便局",
        "reading": "ゆうびんきょく",
        "vi": "bưu điện",
        "inLesson": true
      },
      {
        "jp": "郵便番号",
        "reading": "ゆうびんばんごう",
        "vi": "mã bưu chính",
        "inLesson": true
      }
    ]
  },
  {
    "char": "便",
    "on": "ビン / ベン",
    "kun": "たよ・り",
    "vi": "chuyến / tiện",
    "compounds": [
      {
        "jp": "郵便局",
        "reading": "ゆうびんきょく",
        "vi": "bưu điện",
        "inLesson": true
      },
      {
        "jp": "航空便",
        "reading": "こうくうびん",
        "vi": "đường hàng không",
        "inLesson": true
      },
      {
        "jp": "船便",
        "reading": "ふなびん",
        "vi": "đường biển",
        "inLesson": true
      }
    ]
  },
  {
    "char": "局",
    "on": "キョク",
    "kun": "—",
    "vi": "cục / cơ quan",
    "compounds": [
      {
        "jp": "郵便局",
        "reading": "ゆうびんきょく",
        "vi": "bưu điện",
        "inLesson": true
      },
      {
        "jp": "薬局",
        "reading": "やっきょく",
        "vi": "nhà thuốc (Bài 7)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "手",
    "on": "シュ",
    "kun": "て",
    "vi": "tay / người làm",
    "compounds": [
      {
        "jp": "運転手",
        "reading": "うんてんしゅ",
        "vi": "tài xế",
        "inLesson": true
      },
      {
        "jp": "切手",
        "reading": "きって",
        "vi": "tem thư",
        "inLesson": true
      }
    ]
  },
  {
    "char": "続",
    "on": "ゾク",
    "kun": "つづ・く",
    "vi": "tục / tiếp",
    "compounds": [
      {
        "jp": "続ける",
        "reading": "つづける",
        "vi": "tiếp tục làm",
        "inLesson": true
      },
      {
        "jp": "続く",
        "reading": "つづく",
        "vi": "tiếp diễn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "類",
    "on": "ルイ",
    "kun": "—",
    "vi": "loại",
    "compounds": [
      {
        "jp": "書類",
        "reading": "しょるい",
        "vi": "giấy tờ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "申",
    "on": "シン",
    "kun": "もう・す",
    "vi": "xin / trình bày",
    "compounds": [
      {
        "jp": "申請",
        "reading": "しんせい",
        "vi": "nộp đơn xin",
        "inLesson": true
      },
      {
        "jp": "申込書",
        "reading": "もうしこみしょ",
        "vi": "đơn đăng ký",
        "inLesson": true
      }
    ]
  },
  {
    "char": "請",
    "on": "セイ / シン",
    "kun": "こ・う / う・ける",
    "vi": "yêu cầu / thỉnh",
    "compounds": [
      {
        "jp": "申請",
        "reading": "しんせい",
        "vi": "đơn xin",
        "inLesson": true
      },
      {
        "jp": "請求書",
        "reading": "せいきゅうしょ",
        "vi": "hóa đơn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "届",
    "on": "トド",
    "kun": "とど・く",
    "vi": "đến nơi / khai báo",
    "compounds": [
      {
        "jp": "届ける",
        "reading": "とどける",
        "vi": "mang nộp / giao đến",
        "inLesson": true
      },
      {
        "jp": "届く",
        "reading": "とどく",
        "vi": "đến nơi",
        "inLesson": true
      },
      {
        "jp": "届出",
        "reading": "とどけで",
        "vi": "tờ khai báo",
        "inLesson": true
      }
    ]
  },
  {
    "char": "住",
    "on": "ジュウ",
    "kun": "す・む",
    "vi": "sống / ở",
    "compounds": [
      {
        "jp": "住所",
        "reading": "じゅうしょ",
        "vi": "địa chỉ",
        "inLesson": true
      },
      {
        "jp": "住民票",
        "reading": "じゅうみんひょう",
        "vi": "phiếu đăng ký cư dân",
        "inLesson": true
      },
      {
        "jp": "住む",
        "reading": "すむ",
        "vi": "sống / ở (Bài 4)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "氏",
    "on": "シ",
    "kun": "うじ",
    "vi": "họ tên",
    "compounds": [
      {
        "jp": "氏名",
        "reading": "しめい",
        "vi": "họ và tên",
        "inLesson": true
      },
      {
        "jp": "氏",
        "reading": "し",
        "vi": "ông / bà",
        "inLesson": true
      }
    ]
  },
  {
    "char": "名",
    "on": "メイ・ミョウ",
    "kun": "な",
    "vi": "DANH",
    "compounds": [
      {
        "jp": "名前",
        "reading": "なまえ",
        "vi": "tên",
        "inLesson": true
      },
      {
        "jp": "有名",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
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
    "char": "国",
    "on": "コク・ゴク",
    "kun": "くに",
    "vi": "QUỐC",
    "compounds": [
      {
        "jp": "国",
        "reading": "くに",
        "vi": "đất nước",
        "inLesson": true
      },
      {
        "jp": "お国",
        "reading": "おくに",
        "vi": "nước (lịch sự)",
        "inLesson": true
      },
      {
        "jp": "外国",
        "reading": "がいこく",
        "vi": "nước ngoài",
        "inLesson": true
      }
    ]
  },
  {
    "char": "籍",
    "on": "セキ",
    "kun": "—",
    "vi": "hộ tịch / quốc tịch",
    "compounds": [
      {
        "jp": "国籍",
        "reading": "こくせき",
        "vi": "quốc tịch",
        "inLesson": true
      },
      {
        "jp": "本籍",
        "reading": "ほんせき",
        "vi": "nguyên quán",
        "inLesson": true
      }
    ]
  },
  {
    "char": "在",
    "on": "ザイ",
    "kun": "あ・る",
    "vi": "tồn tại / có mặt",
    "compounds": [
      {
        "jp": "在庫",
        "reading": "ざいこ",
        "vi": "hàng tồn kho",
        "inLesson": true
      },
      {
        "jp": "在留カード",
        "reading": "ざいりゅうカード",
        "vi": "thẻ cư trú",
        "inLesson": true
      }
    ]
  },
  {
    "char": "留",
    "on": "リュウ",
    "kun": "と・める",
    "vi": "lưu / ở lại",
    "compounds": [
      {
        "jp": "在留カード",
        "reading": "ざいりゅうカード",
        "vi": "thẻ cư trú",
        "inLesson": true
      }
    ]
  },
  {
    "char": "税",
    "on": "ゼイ",
    "kun": "—",
    "vi": "thuế",
    "compounds": [
      {
        "jp": "税込み",
        "reading": "ぜいこみ",
        "vi": "đã gồm thuế",
        "inLesson": true
      },
      {
        "jp": "消費税",
        "reading": "しょうひぜい",
        "vi": "thuế tiêu dùng",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l8-g-1",
    "title": "〜てくれる",
    "formula": "[Người làm] が (私に) + V-て + くれる / くださる",
    "useVi": "Dùng để bày tỏ sự cảm kích khi người khác chủ động làm giúp mình việc gì đó.",
    "examples": [
      {
        "jp": "窓口《まどぐち》の 人《ひと》が 申請書《しんせいしょ》の 書《か》き方《かた》を 教《おし》えてくれました。",
        "vi": "Nhân viên ở quầy đã chỉ giúp tôi cách điền đơn."
      },
      {
        "jp": "兄《あに》が 郵便局《ゆうびんきょく》まで 車《くるま》で 送《おく》ってくれました。",
        "vi": "Anh trai đã chở giúp tôi ra bưu điện."
      }
    ],
    "dialogueJp": "窓口《まどぐち》の 人《ひと》が 申請書《しんせいしょ》の 書《か》き方《かた》を 教《おし》えてくれました。",
    "dialogueVi": "Nhân viên ở quầy đã chỉ giúp tôi cách điền đơn.",
    "priority": 1
  },
  {
    "id": "l8-g-2",
    "title": "〜てもらう",
    "formula": "[Người nhờ] に + V-て + もらう / いただく",
    "useVi": "Dùng để nói mình nhờ hoặc nhận được sự giúp đỡ hành động từ người khác.",
    "examples": [
      {
        "jp": "先輩《せんぱい》に 在留《ざいりゅう》カードの コピーを 取《と》ってもらいました。",
        "vi": "Tôi đã nhờ anh khóa trên photo giúp thẻ lưu trú."
      },
      {
        "jp": "駅員《えきいん》さんに 乗《の》り換《か》えの 道《みち》を 案内《あんない》してもらいました。",
        "vi": "Tôi được nhân viên nhà ga hướng dẫn đường chuyển tuyến."
      }
    ],
    "dialogueJp": "先輩《せんぱい》に 在留《ざいりゅう》カードの コピーを 取《と》ってもらいました。",
    "dialogueVi": "Tôi đã nhờ anh khóa trên photo giúp thẻ lưu trú.",
    "priority": 1
  },
  {
    "id": "l8-g-3",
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
    "priority": 1
  },
  {
    "id": "l8-g-4",
    "title": "〜ように",
    "formula": "V-る / V-ない + ように",
    "useVi": "Dùng để chỉ mục đích hướng tới trạng thái mong muốn ('để sao cho ~').",
    "examples": [
      {
        "jp": "遅刻《ちこく》しない ように 早《はや》く 家《いえ》を 出《で》ます。",
        "vi": "Tôi ra khỏi nhà sớm để không bị muộn."
      },
      {
        "jp": "すぐ 治《なお》る ように 毎日《まいにち》 薬《くすり》を 飲《の》みます。",
        "vi": "Tôi uống thuốc hằng ngày để mau khỏi bệnh."
      }
    ],
    "dialogueJp": "遅刻《ちこく》しない ように 早《はや》く 家《いえ》を 出《で》ます。",
    "dialogueVi": "Tôi ra khỏi nhà sớm để không bị muộn.",
    "priority": 1
  },
  {
    "id": "l8-g-5",
    "title": "〜と言います",
    "formula": "「Câu nói」/ Thể thường + と言います",
    "useVi": "Dùng để thuật lại lời nói hoặc đọc tên gọi của sự vật.",
    "examples": [
      {
        "jp": "大家《おおや》さんは「夜《よる》は 静《しず》かに」と 言《い》いました。",
        "vi": "Chủ nhà bảo: 'Ban đêm hãy giữ yên tĩnh'."
      },
      {
        "jp": "これは 日本語《にほんご》で 「定期券《ていきけん》」と 言《い》います。",
        "vi": "Cái này tiếng Nhật gọi là 'vé tháng'."
      }
    ],
    "dialogueJp": "大家《おおや》さんは「夜《よる》は 静《しず》かに」と 言《い》いました。",
    "dialogueVi": "Chủ nhà bảo: 'Ban đêm hãy giữ yên tĩnh'.",
    "priority": 1
  },
  {
    "id": "l8-g-6",
    "title": "〜なくてもいいです",
    "formula": "V-ない (bỏ い) + くてもいいです",
    "useVi": "Dùng để nói một việc không bắt buộc, không cần làm cũng được.",
    "examples": [
      {
        "jp": "明日《あした》は 病院《びょういん》へ 来《こ》なくてもいいです。",
        "vi": "Ngày mai bạn không cần đến bệnh viện nữa đâu."
      },
      {
        "jp": "袋《ふくろ》が 要《い》らなければ、払《はら》わなくてもいいです。",
        "vi": "Nếu không cần túi thì không phải trả tiền túi đâu."
      }
    ],
    "dialogueJp": "明日《あした》は 病院《びょういん》へ 来《こ》なくてもいいです。",
    "dialogueVi": "Ngày mai bạn không cần đến bệnh viện nữa đâu.",
    "priority": 1
  },
  {
    "id": "l8-g-7",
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
    "priority": 2
  },
  {
    "id": "l8-g-8",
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
    "id": "l8-g-9",
    "title": "〜ために",
    "formula": "V-る / N の + ために",
    "useVi": "Dùng để biểu thị mục đích ('để làm ~') hoặc nguyên nhân ('vì ~').",
    "examples": [
      {
        "jp": "日本《にほん》へ 留学《りゅうがく》する ために お金《かね》を 貯《た》めています。",
        "vi": "Tôi đang tiết kiệm tiền để đi du học Nhật."
      },
      {
        "jp": "台風《たいふう》の ために 飛行機《ひこうき》が 遅《おく》れました。",
        "vi": "Vì bão nên chuyến bay bị trễ."
      }
    ],
    "dialogueJp": "日本《にほん》へ 留学《りゅうがく》する ために お金《かね》を 貯《た》めています。",
    "dialogueVi": "Tôi đang tiết kiệm tiền để đi du học Nhật.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["ageru-kureru-morau"]!,
    COMPARISON_TABLES["youninaru-younisuru-youni"]!,
    COMPARISON_TABLES["omou-iu"]!,
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
    COMPARISON_TABLES["te-forms-aux"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Một ngày làm thủ tục của Linh",
  "paragraphs": [
    "私《わたし》は リンです。先月《せんげつ》、新《あたら》しい 家《いえ》へ 引《ひ》っ越《こ》しました。今日《きょう》、市役所《しやくしょ》へ 行《い》きました。引《ひ》っ越《こ》したら、二週間《にしゅうかん》までに 住所《じゅうしょ》を 届《とど》けなければなりません。私《わたし》は 在留《ざいりゅう》カードと パスポートを 持《も》って 行《い》きました。番号《ばんごう》は 二十五番《にじゅうごばん》でした。三番《さんばん》の 窓口《まどぐち》で 住民票《じゅうみんひょう》を もらいました。三百円《さんびゃくえん》でした。",
    "午後《ごご》、学校《がっこう》の 事務室《じむしつ》へ 行《い》きました。在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》しました。二百円《にひゃくえん》でした。証明書《しょうめいしょ》は 三日後《みっかご》、木曜日《もくようび》に できます。私《わたし》は 金曜日《きんようび》までに 証明書《しょうめいしょ》が 要《い》りますから、木曜日《もくようび》に 事務室《じむしつ》で 受《う》け取《と》ります。",
    "それから、郵便局《ゆうびんきょく》へ 行《い》きました。小包《こづつみ》を ベトナムへ 送《おく》りました。重《おも》さは 二《に》キロでした。航空便《こうくうびん》は 二千八百円《にせんはっぴゃくえん》で、一週間《いっしゅうかん》ぐらいで 届《とど》きます。船便《ふなびん》は 千二百円《せんにひゃくえん》ですが、一《いっ》か月《げつ》ぐらい かかります。私《わたし》は 航空便《こうくうびん》で 送《おく》りました。"
  ],
  "questions": [
    {
      "q": "リンさんは 市役所《しやくしょ》で 何《なに》を もらいましたか。",
      "options": [
        "住民票《じゅうみんひょう》",
        "在学証明書《ざいがくしょうめいしょ》",
        "保険証《ほけんしょう》"
      ],
      "answer": 0,
      "explain": "Đoạn 1: 三番の窓口で住民票をもらいました — ở quầy số 3, Linh nhận phiếu đăng ký cư dân."
    },
    {
      "q": "証明書《しょうめいしょ》は いつ できますか。",
      "options": [
        "金曜日《きんようび》",
        "木曜日《もくようび》",
        "今日《きょう》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 証明書は三日後、木曜日にできます — giấy chứng nhận xong vào thứ Năm (3 ngày sau), kịp hạn trước thứ Sáu."
    },
    {
      "q": "リンさんは 小包《こづつみ》を どう 送《おく》りましたか。",
      "options": [
        "船便《ふなびん》で 送《おく》りました",
        "速達《そくたつ》で 送《おく》りました",
        "航空便《こうくうびん》で 送《おく》りました"
      ],
      "answer": 2,
      "explain": "Đoạn 3: 私は航空便で送りました — Linh gửi đường hàng không: 2.800 yên, khoảng 1 tuần thì đến."
    },
    {
      "q": "在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》するのに いくら かかりましたか。",
      "options": [
        "二百円《にひゃくえん》",
        "三百円《さんびゃくえん》",
        "千二百円《せんにひゃくえん》"
      ],
      "answer": 0,
      "explain": "Đoạn 2: 在学証明書は二百円でした."
    }
  ]
},
  readings: [
  {
    "title": "Một ngày làm thủ tục của Linh",
    "paragraphs": [
      "私《わたし》は リンです。先月《せんげつ》、新《あたら》しい 家《いえ》へ 引《ひ》っ越《こ》しました。今日《きょう》、市役所《しやくしょ》へ 行《い》きました。引《ひ》っ越《こ》したら、二週間《にしゅうかん》までに 住所《じゅうしょ》を 届《とど》けなければなりません。私《わたし》は 在留《ざいりゅう》カードと パスポートを 持《も》って 行《い》きました。番号《ばんごう》は 二十五番《にじゅうごばん》でした。三番《さんばん》の 窓口《まどぐち》で 住民票《じゅうみんひょう》を もらいました。三百円《さんびゃくえん》でした。",
      "午後《ごご》、学校《がっこう》の 事務室《じむしつ》へ 行《い》きました。在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》しました。二百円《にひゃくえん》でした。証明書《しょうめいしょ》は 三日後《みっかご》、木曜日《もくようび》に できます。私《わたし》は 金曜日《きんようび》までに 証明書《しょうめいしょ》が 要《い》りますから、木曜日《もくようび》に 事務室《じむしつ》で 受《う》け取《と》ります。",
      "それから、郵便局《ゆうびんきょく》へ 行《い》きました。小包《こづつみ》を ベトナムへ 送《おく》りました。重《おも》さは 二《に》キロでした。航空便《こうくうびん》は 二千八百円《にせんはっぴゃくえん》で、一週間《いっしゅうかん》ぐらいで 届《とど》きます。船便《ふなびん》は 千二百円《せんにひゃくえん》ですが、一《いっ》か月《げつ》ぐらい かかります。私《わたし》は 航空便《こうくうびん》で 送《おく》りました。"
    ],
    "questions": [
      {
        "q": "リンさんは 市役所《しやくしょ》で 何《なに》を もらいましたか。",
        "options": [
          "住民票《じゅうみんひょう》",
          "在学証明書《ざいがくしょうめいしょ》",
          "保険証《ほけんしょう》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: 三番の窓口で住民票をもらいました — ở quầy số 3, Linh nhận phiếu đăng ký cư dân."
      },
      {
        "q": "証明書《しょうめいしょ》は いつ できますか。",
        "options": [
          "金曜日《きんようび》",
          "木曜日《もくようび》",
          "今日《きょう》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 証明書は三日後、木曜日にできます — giấy chứng nhận xong vào thứ Năm (3 ngày sau), kịp hạn trước thứ Sáu."
      },
      {
        "q": "リンさんは 小包《こづつみ》を どう 送《おく》りましたか。",
        "options": [
          "船便《ふなびん》で 送《おく》りました",
          "速達《そくたつ》で 送《おく》りました",
          "航空便《こうくうびん》で 送《おく》りました"
        ],
        "answer": 2,
        "explain": "Đoạn 3: 私は航空便で送りました — Linh gửi đường hàng không: 2.800 yên, khoảng 1 tuần thì đến."
      },
      {
        "q": "在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》するのに いくら かかりましたか。",
        "options": [
          "二百円《にひゃくえん》",
          "三百円《さんびゃくえん》",
          "千二百円《せんにひゃくえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: 在学証明書は二百円でした."
      }
    ]
  },
  {
    "title": "Gửi thư đi Tokyo",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》、郵便局《ゆうびんきょく》へ 行《い》きました。東京《とうきょう》の 友達《ともだち》に 手紙《てがみ》を 送《おく》ります。",
      "封筒《ふうとう》に 宛名《あてな》と 住所《じゅうしょ》を 書《か》きました。切手《きって》は 百十円《ひゃくじゅうえん》です。ポストに 入《い》れました。",
      "手紙《てがみ》は 二日《ふつか》ぐらいで 届《とど》きます。友達《ともだち》は 東京《とうきょう》に 住《す》んでいます。"
    ],
    "questions": [
      {
        "q": "リンさんは 手紙《てがみ》を 誰《だれ》に 送《おく》りますか。",
        "options": [
          "東京《とうきょう》の 友達《ともだち》",
          "ベトナムの 家族《かぞく》",
          "学校《がっこう》の 先生《せんせい》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Linh gửi thư cho bạn ở Tokyo."
      },
      {
        "q": "切手《きって》は いくらですか。",
        "options": [
          "二百円《にひゃくえん》",
          "百十円《ひゃくじゅうえん》",
          "三百円《さんびゃくえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: tem thư đi Tokyo 110 yên — đúng cước đã chốt của Bài 8."
      },
      {
        "q": "手紙《てがみ》は どのくらいで 届《とど》きますか。",
        "options": [
          "一週間《いっしゅうかん》ぐらい",
          "一か月《いっかげつ》ぐらい",
          "二日《ふつか》ぐらい"
        ],
        "answer": 2,
        "explain": "Đoạn 3: thư đến nơi sau khoảng 2 ngày."
      },
      {
        "q": "リンさんは 手紙《てがみ》を どこに 入《い》れましたか。",
        "options": [
          "コンビニ",
          "ポスト",
          "鞄《かばん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: ポストに入れました."
      }
    ]
  },
  {
    "title": "Điền đơn đổi địa chỉ",
    "paragraphs": [
      "私《わたし》は リンです。引《ひ》っ越《こ》しましたから、市役所《しやくしょ》で 住所《じゅうしょ》の 届出《とどけで》を 出《だ》します。二週間《にしゅうかん》までに しなければなりません。",
      "用紙《ようし》に 氏名《しめい》と 生年月日《せいねんがっぴ》と 新《あたら》しい 住所《じゅうしょ》を 記入《きにゅう》します。在留《ざいりゅう》カードも 見《み》せます。",
      "窓口《まどぐち》の 担当《たんとう》の 人《ひと》が 確認《かくにん》しました。「これで いいです」と 言《い》いました。番号《ばんごう》は 二十五番《にじゅうごばん》でした。"
    ],
    "questions": [
      {
        "q": "リンさんは いつまでに 届出《とどけで》を 出《だ》さなければなりませんか。",
        "options": [
          "二週間《にしゅうかん》まで",
          "金曜日《きんようび》まで",
          "三日《みっか》まで"
        ],
        "answer": 0,
        "explain": "Đoạn 1: phải nộp đơn đổi địa chỉ trong vòng 2 tuần sau khi chuyển nhà — đúng hạn đã chốt của Bài 8."
      },
      {
        "q": "リンさんは 用紙《ようし》に 何《なに》を 記入《きにゅう》しますか。",
        "options": [
          "成績《せいせき》と 欠席《けっせき》の 理由《りゆう》",
          "氏名《しめい》と 生年月日《せいねんがっぴ》と 新《あたら》しい 住所《じゅうしょ》",
          "電話番号《でんわばんごう》だけ"
        ],
        "answer": 1,
        "explain": "Đoạn 2: điền họ tên, ngày sinh và địa chỉ mới vào tờ đơn."
      },
      {
        "q": "リンさんの 番号《ばんごう》は 何番《なんばん》でしたか。",
        "options": [
          "三番《さんばん》",
          "十番《じゅうばん》",
          "二十五番《にじゅうごばん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: số thứ tự của Linh là 25 — đúng số đã chốt của Bài 8."
      },
      {
        "q": "リンさんは 窓口《まどぐち》で 用紙《ようし》の ほかに 何《なに》を 見《み》せましたか。",
        "options": [
          "保険証《ほけんしょう》",
          "在留《ざいりゅう》カード",
          "パスポート"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 在留カードも見せます."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「市役所」の意味は？",
    "options": [
      "bưu điện",
      "tòa thị chính",
      "bệnh viện",
      "văn phòng trường"
    ],
    "answer": 1,
    "explain": "市役所 (しやくしょ) = tòa thị chính. Bưu điện là 郵便局, bệnh viện là 病院."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「しやくしょ」はどれですか。",
    "options": [
      "市役所",
      "事務室",
      "職員室",
      "郵便局"
    ],
    "answer": 0,
    "explain": "しやくしょ = 市役所. 事務室 là じむしつ, 職員室 là しょくいんしつ."
  },
  {
    "type": "Điền vào câu",
    "q": "住所《じゅうしょ》を 届《とど》け ＿＿ なりません。(phải nộp khai báo địa chỉ)",
    "options": [
      "なければ",
      "ては",
      "までに",
      "たら"
    ],
    "answer": 0,
    "explain": "Thể ない của 届ける là 届けない → 届けなければなりません = phải nộp."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「送料」の意味は？",
    "options": [
      "trọng lượng",
      "cước phí gửi",
      "số ngày",
      "kích thước"
    ],
    "answer": 1,
    "explain": "送料 (そうりょう) = cước phí gửi. Trọng lượng là 重さ, số ngày là 日数."
  },
  {
    "type": "Điền vào câu",
    "q": "申請書《しんせいしょ》に 鉛筆《えんぴつ》で 書《か》い ＿＿ いけません。(không được viết)",
    "options": [
      "なければ",
      "ては",
      "ても",
      "たら"
    ],
    "answer": 1,
    "explain": "〜てはいけません = không được làm: 書いてはいけません."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「郵便番号」の読み方は？",
    "options": [
      "ゆうびんばんごう",
      "ゆうびんばんこう",
      "ようびんばんごう",
      "ゆうべんばんごう"
    ],
    "answer": 0,
    "explain": "郵便番号 đọc là ゆうびんばんごう = mã bưu chính."
  },
  {
    "type": "Điền vào câu",
    "q": "金曜日《きんようび》 ＿＿ 証明書《しょうめいしょ》が 要《い》ります。(cần trước thứ Sáu)",
    "options": [
      "まで",
      "までに",
      "から",
      "ぐらい"
    ],
    "answer": 1,
    "explain": "Hạn chót dùng までに: 金曜日までに = trước thứ Sáu."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi nói bưu kiện sẽ đến nơi?",
    "options": [
      "小包が送ります",
      "小包を届きます",
      "小包が届きます",
      "小包へ届けます"
    ],
    "answer": 2,
    "explain": "届く là tự động từ: đồ đến nơi đi với が — 小包が届きます. 送る cần người gửi và を."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「在学証明書」の意味は？",
    "options": [
      "phiếu đăng ký cư dân",
      "giấy chứng nhận đang theo học",
      "thẻ cư trú",
      "đơn xin"
    ],
    "answer": 1,
    "explain": "在学証明書 (ざいがくしょうめいしょ) = giấy chứng nhận đang theo học, xin ở 事務室."
  },
  {
    "type": "Điền vào câu",
    "q": "切手《きって》を 封筒《ふうとう》 ＿＿ 貼《は》ります。",
    "options": [
      "を",
      "が",
      "に",
      "と"
    ],
    "answer": 2,
    "explain": "Bề mặt dán lên đi với に: 封筒に切手を貼ります (giống ノートに書く)."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Muốn đăng ký giao lại bưu kiện sau khi nhận phiếu báo vắng?",
    "options": [
      "再配達《さいはいたつ》を お願《ねが》いします",
      "印鑑《いんかん》は 必要《ひつよう》ですか",
      "コピーは 必要《ひつよう》ですか",
      "期限《きげん》は いつですか"
    ],
    "answer": 0,
    "explain": "再配達をお願いします = Nhờ giao lại hàng giúp tôi."
  },
  {
    "type": "Từ vựng",
    "q": "Giấy báo phát hàng thất bại nhét trong hòm thư gọi là gì?",
    "options": [
      "不在票《ふざいひょう》",
      "住民票《じゅうみんひょう》",
      "領収書《りょうしゅうしょ》",
      "保険証《ほけんしょう》"
    ],
    "answer": 0,
    "explain": "不在票 = phiếu báo vắng khi giao hàng."
  },
  {
    "type": "Cho & nhận",
    "q": "「窓口《まどぐち》の 人《ひと》が 書《か》き方《かた》を 教《おし》えて ＿＿＿。」(nhân viên giúp mình)",
    "options": [
      "くれました",
      "あげました",
      "もらいました",
      "おきました"
    ],
    "answer": 0,
    "explain": "Người khác làm giúp mình dùng 〜てくれる."
  },
  {
    "type": "Cho & nhận",
    "q": "「先輩《せんぱい》 ＿＿ コピーを 取《と》ってもらいました。」",
    "options": [
      "に",
      "が",
      "を",
      "から"
    ],
    "answer": 0,
    "explain": "Nhờ ai làm giúp mình dùng [Người] に V-てもらう."
  },
  {
    "type": "Câu hỏi lồng",
    "q": "「印鑑《いんかん》が 必要《ひつよう》 ＿＿＿ 確認《かくにん》します。」(có cần hay không)",
    "options": [
      "かどうか",
      "か〜か",
      "ために",
      "ように"
    ],
    "answer": 0,
    "explain": "〜かどうか = có ~ hay không."
  }
],
});
