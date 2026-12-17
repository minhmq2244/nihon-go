import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { DIALOGUES as JPD_DIALOGUES } from "../jpd-data/dialogue-data";
import type { Dialogue } from "./types";

const EXTRA_DIALOGUES: Dialogue[] = JPD_DIALOGUES
  .filter((d) => [6,7].includes(d.lesson))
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

const BASE = BASE_LESSONS[2]!;

export const LESSON_03: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Đi lại",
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
    "id": "l3-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l3v-eki",
        "jp": "駅",
        "reading": "えき",
        "vi": "nhà ga",
        "ex": "駅《えき》は 学校《がっこう》の 近《ちか》くです。",
        "exVi": "Nhà ga ở gần trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-densha",
        "jp": "電車",
        "reading": "でんしゃ",
        "vi": "tàu điện",
        "ex": "電車《でんしゃ》で 行《い》きます。",
        "exVi": "Tôi đi bằng tàu điện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-地下鉄",
        "jp": "地下鉄",
        "reading": "ちかてつ",
        "vi": "Tàu điện ngầm",
        "ex": "ラッシュの 時間《じかん》でも 地下鉄《ちかてつ》なら 時間《じかん》通《どお》りに 着《つ》きます。",
        "exVi": "Kể cả giờ cao điểm đi tàu điện ngầm vẫn đến đúng giờ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-basu",
        "jp": "バス",
        "reading": "バス",
        "vi": "xe buýt",
        "ex": "バスで 学校《がっこう》へ 行《い》きます。",
        "exVi": "Tôi đi xe buýt đến trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-takushii",
        "jp": "タクシー",
        "reading": "タクシー",
        "vi": "taxi",
        "ex": "タクシーは 速《はや》いです。",
        "exVi": "Taxi thì nhanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-jitensha",
        "jp": "自転車",
        "reading": "じてんしゃ",
        "vi": "xe đạp",
        "ex": "自転車《じてんしゃ》で 駅《えき》へ 行《い》きます。",
        "exVi": "Tôi đi xe đạp đến ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-kuruma",
        "jp": "車",
        "reading": "くるま",
        "vi": "ô tô / xe hơi",
        "ex": "車《くるま》で 来《き》ます。",
        "exVi": "Tôi đến bằng ô tô.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-hikouki",
        "jp": "飛行機",
        "reading": "ひこうき",
        "vi": "máy bay",
        "ex": "飛行機《ひこうき》で 日本《にほん》へ 行《い》きます。",
        "exVi": "Tôi đi máy bay đến Nhật Bản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-fune",
        "jp": "船",
        "reading": "ふね",
        "vi": "tàu thủy / thuyền",
        "ex": "船《ふね》は ゆっくりです。",
        "exVi": "Tàu thủy thì chậm rãi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-kippu",
        "jp": "切符",
        "reading": "きっぷ",
        "vi": "vé (tàu, xe)",
        "ex": "切符《きっぷ》を 買《か》います。",
        "exVi": "Tôi mua vé.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-定期券",
        "jp": "定期券",
        "reading": "ていきけん",
        "vi": "vé tháng",
        "ex": "駅《えき》で 学校《がっこう》の 定期券《ていきけん》を 買《か》います。",
        "exVi": "Tôi mua vé tháng đi học ở nhà ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-改札",
        "jp": "改札",
        "reading": "かいさつ",
        "vi": "Cửa soát vé (ở nhà ga)",
        "ex": "ICカードを タッチして 改札《かいさつ》を スムーズに 通《とお》りました。",
        "exVi": "Tôi chạm thẻ IC và đi qua cửa soát vé trơn tru.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-hoomu",
        "jp": "ホーム",
        "reading": "ホーム",
        "vi": "sân ga (nơi đứng chờ tàu)",
        "ex": "ホームは 三番《さんばん》です。",
        "exVi": "Sân ga là số 3.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-線",
        "jp": "線",
        "reading": "せん",
        "vi": "tuyến (tàu điện)",
        "ex": "山手線《やまのてせん》の ホームは 三番《さんばん》です。",
        "exVi": "Sân ga tuyến Yamanote là số 3.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-norikae",
        "jp": "乗り換え",
        "reading": "のりかえ",
        "vi": "việc chuyển tàu / chuyển xe",
        "ex": "東京駅《とうきょうえき》で 乗《の》り換《か》えです。",
        "exVi": "Chuyển tàu ở ga Tokyo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-出口",
        "jp": "出口",
        "reading": "でぐち",
        "vi": "Cửa ra, lối ra",
        "ex": "北口《きたぐち》の 出口《でぐち》を 出《で》ると バス停《てい》が あります。",
        "exVi": "Ra khỏi cửa Bắc là thấy trạm xe buýt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-入口",
        "jp": "入口",
        "reading": "いりぐち",
        "vi": "lối vào",
        "ex": "駅《えき》の 入口《いりぐち》に 小《ちい》さい パン屋《や》さんが あります。",
        "exVi": "Ngay lối vào nhà ga có một tiệm bánh nhỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-chizu",
        "jp": "地図",
        "reading": "ちず",
        "vi": "bản đồ",
        "ex": "地図《ちず》を 見《み》てください。",
        "exVi": "Hãy xem bản đồ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-michi",
        "jp": "道",
        "reading": "みち",
        "vi": "con đường",
        "ex": "この 道《みち》は 静《しず》かです。",
        "exVi": "Con đường này yên tĩnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-橋",
        "jp": "橋",
        "reading": "はし",
        "vi": "Cây cầu",
        "ex": "あそこの 大《おお》きい 橋《はし》を 渡《わた》って 左《ひだり》へ 曲《ま》がります。",
        "exVi": "Qua cây cầu lớn đằng kia rồi rẽ trái.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-kousaten",
        "jp": "交差点",
        "reading": "こうさてん",
        "vi": "ngã tư / giao lộ",
        "ex": "交差点《こうさてん》は 大《おお》きいです。",
        "exVi": "Ngã tư thì lớn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-shingou",
        "jp": "信号",
        "reading": "しんごう",
        "vi": "đèn giao thông",
        "ex": "信号《しんごう》を 渡《わた》ります。",
        "exVi": "Tôi băng qua ở chỗ đèn giao thông.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-kado",
        "jp": "角",
        "reading": "かど",
        "vi": "góc đường / ngã rẽ",
        "ex": "角《かど》を 曲《ま》がります。",
        "exVi": "Tôi rẽ ở góc đường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-migi",
        "jp": "右",
        "reading": "みぎ",
        "vi": "bên phải",
        "ex": "右《みぎ》へ 曲《ま》がってください。",
        "exVi": "Hãy rẽ phải.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-hidari",
        "jp": "左",
        "reading": "ひだり",
        "vi": "bên trái",
        "ex": "左《ひだり》は バス停《てい》です。",
        "exVi": "Bên trái là trạm xe buýt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-mae",
        "jp": "前",
        "reading": "まえ",
        "vi": "phía trước / trước",
        "ex": "駅《えき》の 前《まえ》です。",
        "exVi": "Ở phía trước nhà ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-ushiro",
        "jp": "後ろ",
        "reading": "うしろ",
        "vi": "phía sau",
        "ex": "学校《がっこう》の 後《うし》ろです。",
        "exVi": "Ở phía sau trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-tonari",
        "jp": "隣",
        "reading": "となり",
        "vi": "bên cạnh (sát cạnh)",
        "ex": "コンビニの 隣《となり》です。",
        "exVi": "Ở ngay bên cạnh cửa hàng tiện lợi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-近く",
        "jp": "近く",
        "reading": "ちかく",
        "vi": "gần / khu lân cận",
        "ex": "駅《えき》の 近《ちか》くに 自転車《じてんしゃ》置《お》き場《ば》が あります。",
        "exVi": "Gần ga có bãi để xe đạp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-遠く",
        "jp": "遠く",
        "reading": "とおく",
        "vi": "Xa, ở xa",
        "ex": "遠《とお》くへ 行《い》くときは 新幹線《しんかんせん》や 飛行機《ひこうき》を 使《つか》います。",
        "exVi": "Khi đi xa tôi dùng tàu Shinkansen hoặc máy bay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-時間",
        "jp": "時間",
        "reading": "じかん",
        "vi": "Thời gian",
        "ex": "乗《の》り換《か》えを 入《い》れて 学校《がっこう》まで 40分《よんじゅっぷん》 時間《じかん》が かかります。",
        "exVi": "Tính cả chuyển tuyến thì đi đến trường mất 40 phút.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-jikokuhyou",
        "jp": "時刻表",
        "reading": "じこくひょう",
        "vi": "bảng giờ tàu / lịch trình",
        "ex": "時刻表《じこくひょう》を 見《み》ます。",
        "exVi": "Tôi xem bảng giờ tàu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-遅延",
        "jp": "遅延",
        "reading": "ちえん",
        "vi": "sự chậm trễ (tàu/xe)",
        "ex": "雨《あめ》のため 電車《でんしゃ》に 遅延《ちえん》が 出《で》ています。",
        "exVi": "Vì trời mưa nên tàu đang bị chậm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-事故",
        "jp": "事故",
        "reading": "じこ",
        "vi": "tai nạn / sự cố",
        "ex": "朝《あさ》、駅《えき》の 近《ちか》くで 事故《じこ》が ありました。",
        "exVi": "Sáng nay có tai nạn gần ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-運転手",
        "jp": "運転手",
        "reading": "うんてんしゅ",
        "vi": "tài xế / lái xe",
        "ex": "バスの 運転手《うんてんしゅ》に 道《みち》を 聞《き》きます。",
        "exVi": "Tôi hỏi đường bác tài xế xe buýt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-乗客",
        "jp": "乗客",
        "reading": "じょうきゃく",
        "vi": "hành khách",
        "ex": "朝《あさ》の 電車《でんしゃ》は 乗客《じょうきゃく》が 多《おお》いです。",
        "exVi": "Tàu buổi sáng rất đông hành khách.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-座席",
        "jp": "座席",
        "reading": "ざせき",
        "vi": "chỗ ngồi / ghế ngồi",
        "ex": "空《あ》いている 座席《ざせき》に 座《すわ》ります。",
        "exVi": "Tôi ngồi vào ghế còn trống.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-荷物",
        "jp": "荷物",
        "reading": "にもつ",
        "vi": "Hành lý, bưu phẩm",
        "ex": "網棚《あみだな》の 上《うえ》に 重《おも》い 荷物《にもつ》を 載《の》せました。",
        "exVi": "Tôi đặt hành lý nặng lên giá để đồ phía trên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-kuukou",
        "jp": "空港",
        "reading": "くうこう",
        "vi": "sân bay",
        "ex": "空港《くうこう》は 遠《とお》いです。",
        "exVi": "Sân bay thì xa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-港",
        "jp": "港",
        "reading": "みなと",
        "vi": "bến cảng",
        "ex": "港《みなと》から 島《しま》へ 船《ふね》が 出《で》ます。",
        "exVi": "Tàu thủy xuất phát từ cảng đi ra đảo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-ホテル",
        "jp": "ホテル",
        "reading": "ホテル",
        "vi": "khách sạn",
        "ex": "駅《えき》の 近《ちか》くの ホテルを 予約《よやく》しました。",
        "exVi": "Tôi đã đặt khách sạn gần ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-案内所",
        "jp": "案内所",
        "reading": "あんないじょ",
        "vi": "quầy thông tin / hướng dẫn du lịch",
        "ex": "道《みち》が 分《わ》からないときは 駅《えき》の 案内所《あんないじょ》で 地図《ちず》を もらいます。",
        "exVi": "Khi không rõ đường tôi xin bản đồ ở quầy hướng dẫn trong ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-住所",
        "jp": "住所",
        "reading": "じゅうしょ",
        "vi": "Địa chỉ",
        "ex": "スマホに ホテルの 住所《じゅうしょ》を 入《い》れて 道《みち》を 探《さが》します。",
        "exVi": "Tôi nhập địa chỉ khách sạn vào điện thoại để dò đường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-電話番号",
        "jp": "電話番号",
        "reading": "でんわばんごう",
        "vi": "Số điện thoại",
        "ex": "タクシーを 呼《よ》ぶため タクシー会社《がいしゃ》の 電話番号《でんわばんごう》を 登録《とうろく》しました。",
        "exVi": "Tôi lưu số điện thoại hãng taxi để khi cần thì gọi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-予約",
        "jp": "予約",
        "reading": "よやく",
        "vi": "đặt trước (vé, xe, phòng)",
        "ex": "指定席《していせき》の 切符《きっぷ》は 窓口《まどぐち》で 前《まえ》もって 予約《よやく》します。",
        "exVi": "Vé ghế đặt trước tôi đặt sớm ở quầy bán vé.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-料金",
        "jp": "料金",
        "reading": "りょうきん",
        "vi": "cước phí / giá vé",
        "ex": "ICカードだと 切符《きっぷ》より 電車《でんしゃ》の 料金《りょうきん》が 数円《すうえん》 安《やす》くなります。",
        "exVi": "Dùng thẻ IC giá vé tàu rẻ hơn mua vé giấy vài yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-距離",
        "jp": "距離",
        "reading": "きょり",
        "vi": "khoảng cách / cự ly",
        "ex": "駅《えき》から 学校《がっこう》までの 距離《きょり》は 近《ちか》いです。",
        "exVi": "Khoảng cách từ ga đến trường rất gần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-速度",
        "jp": "速度",
        "reading": "そくど",
        "vi": "tốc độ",
        "ex": "新幹線《しんかんせん》は 速度《そくど》が とても 速《はや》いです。",
        "exVi": "Tàu Shinkansen tốc độ rất nhanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-方向",
        "jp": "方向",
        "reading": "ほうこう",
        "vi": "phương hướng",
        "ex": "北《きた》の 方向《ほうこう》へ まっすぐ 行《い》きます。",
        "exVi": "Đi thẳng về hướng bắc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-kita",
        "jp": "北",
        "reading": "きた",
        "vi": "phía bắc",
        "ex": "北《きた》へ 行《い》きます。",
        "exVi": "Tôi đi về phía bắc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-minami",
        "jp": "南",
        "reading": "みなみ",
        "vi": "phía nam",
        "ex": "南《みなみ》は 駅《えき》です。",
        "exVi": "Phía nam là nhà ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-higashi",
        "jp": "東",
        "reading": "ひがし",
        "vi": "phía đông",
        "ex": "東《ひがし》へ 曲《ま》がります。",
        "exVi": "Tôi rẽ về phía đông.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3v-nishi",
        "jp": "西",
        "reading": "にし",
        "vi": "phía tây",
        "ex": "西《にし》は 学校《がっこう》です。",
        "exVi": "Phía tây là trường học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l3-exp-bansen",
        "jp": "〜番線",
        "reading": "〜ばんせん",
        "vi": "đường ray / làn tàu số ~",
        "ex": "東京《とうきょう》行《ゆ》きは 三番線《さんばんせん》から 出《で》ます。",
        "exVi": "Tàu đi Tokyo xuất phát từ làn số 3.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l3-exp-kakueki",
        "jp": "各駅停車",
        "reading": "かくえきていしゃ",
        "vi": "tàu thường (dừng mọi ga)",
        "ex": "急《いそ》がないときは 各駅停車《かくえきていしゃ》に 乗《の》ります。",
        "exVi": "Khi không vội tôi đi tàu dừng từng ga.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l3-exp-juutai",
        "jp": "渋滞",
        "reading": "じゅうたい",
        "vi": "tắc đường / kẹt xe",
        "ex": "道路《どうろ》が 渋滞《じゅうたい》しているので、電車《でんしゃ》に します。",
        "exVi": "Vì đường tắc xe nên tôi đi tàu điện.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l3-exp-hodou",
        "jp": "歩道",
        "reading": "ほどう",
        "vi": "vỉa hè / lối đi bộ",
        "ex": "自転車《じてんしゃ》は 歩道《ほどう》に 気《き》をつけて 走《はし》ります。",
        "exVi": "Đi xe đạp phải chú ý người đi bộ trên vỉa hè.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l3v-exp-1",
        "isExpanded": true,
        "jp": "満員電車",
        "reading": "まんいんでんしゃ",
        "vi": "tàu điện đông kín người",
        "ex": "朝《あさ》 8時《はちじ》ごろの 電車《でんしゃ》は いつも 満員電車《まんいんでんしゃ》です。",
        "exVi": "Tàu tầm 8 giờ sáng lúc nào cũng đông chật kín.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l3v-exp-2",
        "isExpanded": true,
        "jp": "優先席",
        "reading": "ゆうせんせき",
        "vi": "ghế ưu tiên (cho người già, bầu...)",
        "ex": "お年寄《としよ》りが 来《き》たら 優先席《ゆうせんせき》を 譲《ゆず》ります。",
        "exVi": "Khi người lớn tuổi lên tàu thì nhường ghế ưu tiên.",
        "category": "Danh từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l3-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l3v-chikai",
        "jp": "近い",
        "reading": "ちかい",
        "vi": "gần",
        "ex": "駅《えき》は 近《ちか》いです。",
        "exVi": "Nhà ga thì gần.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-tooi",
        "jp": "遠い",
        "reading": "とおい",
        "vi": "xa",
        "ex": "空港《くうこう》は 遠《とお》いです。",
        "exVi": "Sân bay thì xa.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-hayai",
        "jp": "早い",
        "reading": "はやい",
        "vi": "sớm",
        "ex": "今日《きょう》は 早《はや》いです。",
        "exVi": "Hôm nay thì sớm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-osoi",
        "jp": "遅い",
        "reading": "おそい",
        "vi": "chậm / muộn",
        "ex": "バスは 遅《おそ》いです。",
        "exVi": "Xe buýt thì chậm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-速い",
        "jp": "速い",
        "reading": "はやい",
        "vi": "nhanh (tốc độ)",
        "ex": "タクシーは バスより 速《はや》いです。",
        "exVi": "Taxi nhanh hơn xe buýt.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-benri",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "電車《でんしゃ》は 便利《べんり》です。",
        "exVi": "Tàu điện thì tiện lợi.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "バスが 一時間《いちじかん》に 一本《いっぽん》しか 来《こ》ないので 不便《ふべん》です。",
        "exVi": "Xe buýt một tiếng mới có một chuyến nên hơi bất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-anzen",
        "jp": "安全な",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "この 道《みち》は 安全《あんぜん》です。",
        "exVi": "Con đường này an toàn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-危険な",
        "jp": "危険な",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "雨《あめ》の 夜《よる》に 無灯火《むとうか》で 自転車《じてんしゃ》に 乗《の》るのは 危険《きけん》です。",
        "exVi": "Đi xe đạp buổi tối trời mưa mà không bật đèn rất nguy hiểm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "路線図《ろせんず》は 色分《いろわ》けしてあるので 簡単《かんたん》に 見《み》られます。",
        "exVi": "Bản đồ tuyến tàu được tô phân màu sẵn nên xem rất dễ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-複雑な",
        "jp": "複雑な",
        "reading": "ふくざつな",
        "vi": "phức tạp",
        "ex": "新宿駅《しんじゅくえき》の 地下道《ちかどう》は 出口《でぐち》が 多《おお》くて 複雑《ふくざつ》です。",
        "exVi": "Đường hầm ga Shinjuku có nhiều cửa ra nên khá phức tạp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-有名な",
        "jp": "有名な",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "ex": "京都駅《きょうとえき》の 前《まえ》には 有名《ゆうめい》な タワーが 立《た》っています。",
        "exVi": "Trước ga Kyoto có tháp nổi tiếng đứng sừng sững.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-静かな",
        "jp": "静かな",
        "reading": "しずか",
        "vi": "Trầm, yên lặng",
        "ex": "特急《とっきゅう》列《れっ》車《しゃ》の 中《なか》は とても 静《しず》かで よく 休《やす》めます。",
        "exVi": "Trong khoang tàu tốc hành rất yên tĩnh nên nghỉ ngơi thoải mái.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-にぎやかな",
        "jp": "にぎやかな",
        "reading": "にぎやか",
        "vi": "nhộn nhịp / đông vui",
        "ex": "週末《しゅうまつ》の 駅前《えきまえ》の 通《とお》りは 若者《わかもの》で にぎやかです。",
        "exVi": "Con phố trước ga cuối tuần rất nhộn nhịp giới trẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l3v-広い",
        "jp": "広い",
        "reading": "ひろい",
        "vi": "Rộng, rộng rãi",
        "ex": "駅前《えきまえ》の 広場《ひろば》は 広《ひろ》くて 待ち合わせ《まちあわせ》に 便利《べんり》です。",
        "exVi": "Quảng trường trước ga rộng rãi nên rất tiện hẹn gặp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-狭い",
        "jp": "狭い",
        "reading": "せまい",
        "vi": "hẹp / chật",
        "ex": "古い《ふるい》 路地《ろじ》は 道幅《みちはば》が 狭《せま》いので 車《くるま》が 通《とお》れません。",
        "exVi": "Ngõ cũ đường hẹp nên ô tô không đi vào được.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-明るい",
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "sáng sủa",
        "ex": "大通《おおどお》りは 夜《よる》でも 街灯《がいとう》が 明《あか》るいので 安心《あんしん》です。",
        "exVi": "Đường lớn ban đêm có đèn đường sáng nên đi rất yên tâm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l3v-暗い",
        "jp": "暗い",
        "reading": "くらい",
        "vi": "Tối",
        "ex": "トンネルの 中《なか》は 暗《くら》いから 自転車《じてんしゃ》の ライトを つけます。",
        "exVi": "Trong hầm tối nên tôi bật đèn xe đạp lên.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      }
    ]
  },
  {
    "id": "l3-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l3v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "橋《はし》を 渡《わた》ると すぐ 右側《みぎがわ》に バス停《てい》が あります。",
        "exVi": "Vừa qua cầu là ngay bên phải có trạm xe buýt.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-もうすぐ",
        "jp": "もうすぐ",
        "reading": "もうすぐ",
        "vi": "Sắp sửa",
        "ex": "アナウンスに よると もうすぐ 二番線《にばんせん》に 電車《でんしゃ》が 来《き》ます。",
        "exVi": "Theo loa thông báo thì sắp có tàu vào đường ray số 2.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "始発《しはつ》の 時間《じかん》まで まだ 十五分《じゅうごふん》 あります。",
        "exVi": "Vẫn còn 15 phút nữa mới đến chuyến tàu đầu tiên.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-massugu",
        "jp": "まっすぐ",
        "reading": "まっすぐ",
        "vi": "thẳng (đi thẳng)",
        "ex": "まっすぐ 行《い》ってください。",
        "exVi": "Hãy đi thẳng.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "人通《ひとどお》りが 多《おお》い 道《みち》なので 自転車《じてんしゃ》を 押《お》して ゆっくり 歩《ある》きます。",
        "exVi": "Đường đông người qua lại nên tôi dắt xe đạp đi chậm.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "渋滞《じゅうたい》を 避《さ》けるため 今朝《けさ》は いつもより 早《はや》く 家《いえ》を 出《で》ました。",
        "exVi": "Để tránh tắc đường sáng nay tôi ra khỏi nhà sớm hơn mọi khi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "天気《てんき》が いい 日《ひ》は 時々《ときどき》、電車《でんしゃ》に 乗《の》らず 歩《ある》いて 帰《かえ》ります。",
        "exVi": "Hôm nào trời đẹp thỉnh thoảng tôi đi bộ về thay vì đi tàu.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "毎日《まいにち》 同じ《おなじ》 7時《しちじ》40分《よんじゅっぷん》の 快速《かいそく》で 通学《つうがく》しています。",
        "exVi": "Mỗi ngày tôi đều đi học bằng chuyến tàu nhanh lúc 7:40.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-週に一度",
        "jp": "週に一度",
        "reading": "しゅうにいちど",
        "vi": "mỗi tuần một lần",
        "ex": "週《しゅう》に一度《いちど》、電車《でんしゃ》で 街《まち》へ 出《で》かけます。",
        "exVi": "Mỗi tuần một lần tôi đi tàu ra phố.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l3v-だいたい",
        "jp": "だいたい",
        "reading": "だいたい",
        "vi": "khoảng chừng / đại khái",
        "ex": "駅《えき》まで だいたい 十分《じゅっぷん》 かかります。",
        "exVi": "Đến ga mất khoảng chừng 10 phút.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l3-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l3v-駅はどこですか",
        "jp": "駅はどこですか",
        "reading": "えきはどこですか",
        "vi": "nhà ga ở đâu ạ",
        "ex": "すみません、駅《えき》は どこですか。",
        "exVi": "Xin lỗi, nhà ga ở đâu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-どうやって行きますか",
        "jp": "どうやって行きますか",
        "reading": "どうやっていきますか",
        "vi": "đi bằng cách nào ạ",
        "ex": "空港《くうこう》まで どうやって 行《い》きますか。",
        "exVi": "Đi đến sân bay bằng cách nào ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-何番線ですか",
        "jp": "何番線ですか",
        "reading": "なんばんせんですか",
        "vi": "sân ga / tuyến số mấy ạ",
        "ex": "新宿行《しんじゅくゆ》きは 何番線《なんばんせん》ですか。",
        "exVi": "Tàu đi Shinjuku ở sân ga số mấy ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-乗り換えはどこですか",
        "jp": "乗り換えはどこですか",
        "reading": "のりかえはどこですか",
        "vi": "đổi tàu ở đâu ạ",
        "ex": "すみません、乗《の》り換《か》えは どこですか。",
        "exVi": "Xin lỗi, đổi tàu ở ga nào ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-切符はどこで買えますか",
        "jp": "切符はどこで買えますか",
        "reading": "きっぷはどこでかえますか",
        "vi": "mua vé ở đâu được ạ",
        "ex": "すみません、切符《きっぷ》は どこで 買《か》えますか。",
        "exVi": "Xin lỗi, có thể mua vé ở đâu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-タクシーを呼んでください",
        "jp": "タクシーを呼んでください",
        "reading": "タクシーをよんでください",
        "vi": "làm ơn gọi giúp tôi taxi",
        "ex": "すみません、タクシーを 呼《よ》んでください。",
        "exVi": "Xin lỗi, hãy gọi giúp tôi một chiếc taxi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-ここで止めてください",
        "jp": "ここで止めてください",
        "reading": "ここでとめてください",
        "vi": "làm ơn dừng ở đây",
        "ex": "運転手《うんてんしゅ》さん、ここで 止《と》めてください。",
        "exVi": "Bác tài ơi, cho cháu xuống ở đây ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-遅れていますか",
        "jp": "遅れていますか",
        "reading": "おくれていますか",
        "vi": "tàu có bị trễ không ạ",
        "ex": "すみません、電車《でんしゃ》は 遅《おく》れていますか。",
        "exVi": "Xin lỗi, tàu có bị trễ không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-道に迷いました",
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
        "id": "l3v-地図を見せてください",
        "jp": "地図を見せてください",
        "reading": "ちずをみせてください",
        "vi": "làm ơn cho tôi xem bản đồ",
        "ex": "すみません、地図《ちず》を 見《み》せてください。",
        "exVi": "Xin lỗi, cho tôi xem bản đồ với.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l3v-次は〜です",
        "jp": "次は〜です",
        "reading": "つぎは〜です",
        "vi": "ga tiếp theo là ~",
        "ex": "「次《つぎ》は 新宿《しんじゅく》、新宿《しんじゅく》です。」",
        "exVi": "Thông báo: Ga tiếp theo là Shinjuku.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l3v-乗り換えの方はお降りください",
        "jp": "乗り換えの方はお降りください",
        "reading": "のりかえのかたはおおりください",
        "vi": "hành khách chuyển tuyến xin mời xuống tàu",
        "ex": "「乗《の》り換《か》えの 方《かた》は お降《お》りください。」",
        "exVi": "Hành khách chuyển tuyến vui lòng xuống tàu.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l3v-ドアが閉まります",
        "jp": "ドアが閉まります",
        "reading": "ドアがしまります",
        "vi": "cửa tàu sắp đóng",
        "ex": "「ドアが 閉《し》まります。ご注意ください。」",
        "exVi": "Cửa sắp đóng, xin quý khách chú ý.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l3v-ご注意ください",
        "jp": "ご注意ください",
        "reading": "ごちゅういください",
        "vi": "xin quý khách chú ý",
        "ex": "「黄《き》色《いろ》い 線《せん》の 内側《うちがわ》まで ご注意《ちゅうい》ください。」",
        "exVi": "Xin chú ý đứng phía sau vạch vàng.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l3v-遅れて申し訳ありません",
        "jp": "遅れて申し訳ありません",
        "reading": "おくれてもうしわけありません",
        "vi": "thành thật xin lỗi vì sự chậm trễ",
        "ex": "「電車《でんしゃ》が 遅《おく》れて 申《もう》し訳《わけ》ありません。」",
        "exVi": "Thành thật xin lỗi quý khách vì tàu bị trễ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l3-exp-phr-1",
        "jp": "この電車は新宿に止まりますか",
        "reading": "このでんしゃはしんじゅくにとまりますか",
        "vi": "Tàu này có dừng ở Shinjuku không ạ?",
        "ex": "すみません、この 電車《でんしゃ》は 新宿《しんじゅく》に 止《と》まりますか。",
        "exVi": "Xin lỗi, tàu này có dừng ở ga Shinjuku không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l3-exp-phr-2",
        "jp": "乗り過ごしちゃいました",
        "reading": "のりすごしちゃいました",
        "vi": "Tôi đi lố mất ga rồi.",
        "ex": "寝《ね》てしまって、駅《えき》を 乗《の》り過《す》ごしちゃいました。",
        "exVi": "Ngủ quên nên tôi đi quá mất ga rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l3-exp-phr-3",
        "jp": "次の駅で乗り換えます",
        "reading": "つぎのえきでのりかえます",
        "vi": "Đổi tuyến ở ga tiếp theo.",
        "ex": "急行《きゅうこう》に 乗《の》るため、次《つぎ》の 駅《えき》で 乗《の》り換《か》えます。",
        "exVi": "Để đi tàu nhanh nên tôi đổi tuyến ở ga tiếp theo.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l3-exp-phr-4",
        "jp": "終電に間に合いますか",
        "reading": "しゅうでんにまにあいますか",
        "vi": "Có kịp chuyến tàu cuối không?",
        "ex": "今《いま》から 走《はし》れば、終電《しゅうでん》に 間《ま》に合《あ》いますか。",
        "exVi": "Bây giờ chạy thì có kịp chuyến tàu cuối không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l3v-exp-3",
        "isExpanded": true,
        "jp": "乗り過ごしてしまいました",
        "reading": "のりすごしてしまいました",
        "vi": "Tôi lỡ đi quá bến mất rồi",
        "ex": "電車《でんしゃ》で 寝《ね》てしまって、駅《えき》を 乗《の》り過《す》ごしてしまいました。",
        "exVi": "Ngủ quên trên tàu nên tôi đi lố mất trạm xuống.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l3-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l3v-basutei",
        "jp": "バス停",
        "reading": "バスてい",
        "vi": "trạm xe buýt / điểm dừng xe buýt",
        "ex": "バス停《てい》は 駅《えき》の 前《まえ》です。",
        "exVi": "Trạm xe buýt ở trước nhà ga.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-ic",
        "jp": "ICカード",
        "reading": "アイシーカード",
        "vi": "thẻ IC (thẻ đi lại nạp tiền)",
        "ex": "ICカードで 払《はら》います。",
        "exVi": "Tôi trả bằng thẻ IC.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-unchin",
        "jp": "運賃",
        "reading": "うんちん",
        "vi": "giá vé / cước đi lại",
        "ex": "運賃《うんちん》は 二百円《にひゃくえん》です。",
        "exVi": "Giá vé là 200 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-katamichi",
        "jp": "片道",
        "reading": "かたみち",
        "vi": "một chiều",
        "ex": "片道《かたみち》を ください。",
        "exVi": "Cho tôi vé một chiều.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-oufuku",
        "jp": "往復",
        "reading": "おうふく",
        "vi": "khứ hồi (đi và về)",
        "ex": "往復《おうふく》は 四百円《よんひゃくえん》です。",
        "exVi": "Vé khứ hồi là 400 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-kaisatsu",
        "jp": "改札口",
        "reading": "かいさつぐち",
        "vi": "cửa soát vé (ở ga)",
        "ex": "改札口《かいさつぐち》は あそこです。",
        "exVi": "Cửa soát vé ở đằng kia.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-madoguchi",
        "jp": "窓口",
        "reading": "まどぐち",
        "vi": "quầy bán vé / quầy thông tin ở ga",
        "ex": "窓口《まどぐち》で 聞《き》きます。",
        "exVi": "Tôi hỏi ở quầy bán vé.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-kenbaiki",
        "jp": "券売機",
        "reading": "けんばいき",
        "vi": "máy bán vé tự động",
        "ex": "券売機《けんばいき》で 切符《きっぷ》を 買《か》います。",
        "exVi": "Tôi mua vé ở máy bán vé.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-shuppatsu",
        "jp": "出発",
        "reading": "しゅっぱつ",
        "vi": "khởi hành / xuất phát",
        "ex": "出発《しゅっぱつ》は 九時五分《くじごふん》です。",
        "exVi": "Giờ khởi hành là 9 giờ 5 phút.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-touchaku",
        "jp": "到着",
        "reading": "とうちゃく",
        "vi": "đến nơi / tới nơi",
        "ex": "到着《とうちゃく》は 九時三十分《くじさんじゅっぷん》です。",
        "exVi": "Giờ đến nơi là 9 giờ 30 phút.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-shihatsu",
        "jp": "始発",
        "reading": "しはつ",
        "vi": "chuyến đầu tiên trong ngày",
        "ex": "始発《しはつ》は 五時《ごじ》です。",
        "exVi": "Chuyến đầu tiên là 5 giờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-shuuden",
        "jp": "終電",
        "reading": "しゅうでん",
        "vi": "chuyến tàu cuối cùng trong ngày",
        "ex": "終電《しゅうでん》は 十二時《じゅうにじ》です。",
        "exVi": "Chuyến cuối là 12 giờ đêm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-kyuukou",
        "jp": "急行",
        "reading": "きゅうこう",
        "vi": "tàu tốc hành (ít dừng hơn tàu thường)",
        "ex": "急行《きゅうこう》は 速《はや》いです。",
        "exVi": "Tàu tốc hành thì nhanh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-kaisoku",
        "jp": "快速",
        "reading": "かいそく",
        "vi": "tàu nhanh",
        "ex": "快速《かいそく》に 乗《の》ります。",
        "exVi": "Tôi đi tàu nhanh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l3v-futsuu",
        "jp": "普通",
        "reading": "ふつう",
        "vi": "tàu thường (dừng mọi ga) / bình thường",
        "ex": "普通《ふつう》は ゆっくりです。",
        "exVi": "Tàu thường thì chậm rãi.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l3v-mukai",
        "jp": "向かい",
        "reading": "むかい",
        "vi": "đối diện",
        "ex": "駅《えき》の 向《む》かいです。",
        "exVi": "Ở đối diện nhà ga.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l3vb-noru",
    "jp": "乗る",
    "reading": "のる",
    "group": "I",
    "vi": "lên xe / đi (tàu, xe)",
    "masu": "乗ります",
    "te": "乗って",
    "particle": "[Phương tiện] に 乗る",
    "structure": "[Phương tiện] に 乗ります",
    "usage": "Phương tiện giao thông luôn đi với trợ từ に (không dùng を).",
    "ex": "八時《はちじ》の 電車《でんしゃ》に 乗《の》ります。",
    "exVi": "Tôi lên chuyến tàu lúc 8 giờ.",
    "useCases": [
      {
        "label": "Lên tàu / xe buýt",
        "phrase": "バスに乗る",
        "meaning": "Bước lên phương tiện công cộng.",
        "ex": "駅《えき》の 前《まえ》から 十五番《じゅうごばん》の バスに 乗《の》りました。",
        "exVi": "Tôi đã lên xe buýt số 15 ở trước ga."
      },
      {
        "label": "Lên thang máy / đi taxi",
        "phrase": "エレベーターに乗る",
        "meaning": "Dùng với thang máy, xe đạp, taxi.",
        "ex": "重《おも》い 荷物《にもつ》が あるので タクシーに 乗《の》りましょう。",
        "exVi": "Có hành lý nặng nên mình đi taxi nhé."
      },
      {
        "label": "Đi tàu nhầm chuyến",
        "phrase": "反対の電車に乗る",
        "meaning": "Nói về sự cố đi nhầm hướng tàu.",
        "ex": "うっかり 反対《はんたい》 方向《ほうこう》の 電車《でんしゃ》に 乗《の》ってしまいました。",
        "exVi": "Tôi lỡ lên nhầm tàu đi hướng ngược lại mất rồi."
      }
    ]
  },
  {
    "id": "l3vb-oriru",
    "jp": "降りる",
    "reading": "おりる",
    "group": "II",
    "vi": "xuống xe / xuống tàu",
    "masu": "降ります",
    "te": "降りて",
    "particle": "[Phương tiện / ga] を 降りる",
    "structure": "[Phương tiện] を 降ります",
    "usage": "Rời khỏi phương tiện dùng を (khác với 乗る dùng に). Nhóm II: おります / おりて.",
    "ex": "次《つぎ》の 駅《えき》で 電車《でんしゃ》を 降《お》ります。",
    "exVi": "Tôi xuống tàu ở ga tiếp theo.",
    "useCases": [
      {
        "label": "Xuống tại ga đích",
        "phrase": "新宿駅で降りる",
        "meaning": "Xuống tàu hoặc xe buýt tại trạm dừng.",
        "ex": "学校《がっこう》の 前《まえ》の バス停《てい》で 降《お》ります。",
        "exVi": "Tôi xuống ở bến xe buýt trước trường."
      },
      {
        "label": "Xuống để đổi tuyến",
        "phrase": "乗り換えで降りる",
        "meaning": "Nghe thông báo xuống chuyển sang tuyến khác.",
        "ex": "「乗《の》り換《か》えの 方《かた》は お降《お》りください。」",
        "exVi": "Hành khách chuyển tuyến xin mời xuống tàu."
      },
      {
        "label": "Xuống cầu thang",
        "phrase": "階段を降りる",
        "meaning": "Đi từ tầng trên xuống dưới.",
        "ex": "火事《かじ》の ときは 階段《かいだん》を 降《お》りて 避難《ひなん》します。",
        "exVi": "Khi có hỏa hoạn thì đi xuống bằng cầu thang bộ."
      }
    ]
  },
  {
    "id": "l3vb-norikaeru",
    "jp": "乗り換える",
    "reading": "のりかえる",
    "group": "II",
    "vi": "chuyển tàu / đổi tuyến",
    "masu": "乗り換えます",
    "te": "乗り換えて",
    "particle": "[Ga] で [Tuyến] に 乗り換える",
    "structure": "[Ga] で [Tuyến] に 乗り換えます",
    "usage": "Đổi từ tuyến tàu/xe này sang tuyến khác ở ga trung chuyển.",
    "ex": "東京駅《とうきょうえき》で 中央線《ちゅうおうせん》に 乗《の》り換《か》えます。",
    "exVi": "Tôi đổi sang tuyến Chuo ở ga Tokyo.",
    "useCases": [
      {
        "label": "Đổi tuyến tàu điện",
        "phrase": "地下鉄に乗り換える",
        "meaning": "Chuyển giữa JR và tàu điện ngầm.",
        "ex": "渋谷《しぶや》で 地下鉄《ちかてつ》の 銀座線《ぎんざせん》に 乗《の》り換《か》えました。",
        "exVi": "Tôi đã đổi sang tuyến Ginza ở Shibuya."
      },
      {
        "label": "Chuyển từ tàu sang buýt",
        "phrase": "バスに乗り換える",
        "meaning": "Đổi sang phương tiện khác đi tiếp.",
        "ex": "駅《えき》を 出《で》て バスに 乗《の》り換《か》えます。",
        "exVi": "Ra khỏi ga rồi chuyển sang xe buýt."
      },
      {
        "label": "Hỏi chỗ đổi tuyến",
        "phrase": "どこで乗り換えますか",
        "meaning": "Hỏi nhân viên ga nơi cần xuống chuyển tàu.",
        "ex": "すみません、空港行《くうこうゆ》きは どこで 乗《の》り換《か》えますか。",
        "exVi": "Xin lỗi, đi sân bay thì đổi tàu ở đâu ạ?"
      }
    ]
  },
  {
    "id": "l3vb-aruku",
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
    "id": "l3vb-hashiru",
    "jp": "走る",
    "reading": "はしる",
    "group": "I",
    "vi": "chạy",
    "masu": "走ります",
    "te": "走って",
    "particle": "[Nơi] を 走る",
    "structure": "[Nơi] を 走ります",
    "usage": "Nhóm I ngoại lệ (đuôi る nhưng chia nhóm I): はしります / はしって.",
    "ex": "遅刻《ちこく》しそうなので 駅《えき》まで 走《はし》ります。",
    "exVi": "Sắp muộn giờ rồi nên tôi chạy ra ga.",
    "useCases": [
      {
        "label": "Chạy cho kịp giờ",
        "phrase": "学校まで走る",
        "meaning": "Chạy nhanh để không trễ tàu hay lớp.",
        "ex": "朝《あさ》、バスに 間《ま》に合《あ》うように 走《はし》りました。",
        "exVi": "Buổi sáng tôi đã chạy để kịp chuyến xe buýt."
      },
      {
        "label": "Xe chạy trên đường",
        "phrase": "車が走る",
        "meaning": "Phương tiện di chuyển trên đường.",
        "ex": "この 道路《どうろ》は タクシーが たくさん 走《はし》っています。",
        "exVi": "Trên con đường này có nhiều taxi chạy qua."
      },
      {
        "label": "Chạy bộ rèn sức khỏe",
        "phrase": "公園を走る",
        "meaning": "Chạy thể dục hằng ngày.",
        "ex": "健康《けんこう》の ために 毎朝《まいあさ》 公園《こうえん》を 走《はし》ります。",
        "exVi": "Mỗi sáng tôi chạy bộ ở công viên để giữ sức khỏe."
      }
    ]
  },
  {
    "id": "l3vb-止まる",
    "jp": "止まる",
    "reading": "とまる",
    "group": "I",
    "vi": "dừng lại",
    "masu": "止まります",
    "te": "止まって",
    "particle": "[Nơi] に 止まる",
    "structure": "[Xe / tàu / thứ gì] が 止まります",
    "usage": "Tự động từ: tàu, xe hoặc cơn ho dừng lại.",
    "ex": "この バスは 病院《びょういん》の 前《まえ》に 止《と》まります。",
    "exVi": "Xe buýt này dừng ở trước bệnh viện.",
    "useCases": [
      {
        "label": "Tàu/xe dừng ở trạm",
        "phrase": "駅に止まる",
        "meaning": "Hỏi tàu có đỗ ở ga mình muốn xuống không.",
        "ex": "この 急行《きゅうこう》は 次《つぎ》の 駅《えき》に 止《と》まりますか。",
        "exVi": "Tàu tốc hành này có dừng ở ga tiếp theo không ạ?"
      },
      {
        "label": "Tàu ngừng chạy vì sự cố",
        "phrase": "電車が止まる",
        "meaning": "Sự cố thời tiết làm tàu ngừng hoạt động.",
        "ex": "台風《たいふう》の せいで 電車《でんしゃ》が 止《と》まってしまいました。",
        "exVi": "Vì bão nên tàu điện đã ngừng chạy."
      },
      {
        "label": "Cơn ho / chảy máu ngừng",
        "phrase": "咳が止まらない",
        "meaning": "Triệu chứng bệnh không dứt.",
        "ex": "夜《よる》に なると 咳《せき》が 止《と》まりません。",
        "exVi": "Cứ đến tối là ho không ngừng được."
      }
    ]
  },
  {
    "id": "l3vb-magaru",
    "jp": "曲がる",
    "reading": "まがる",
    "group": "I",
    "vi": "rẽ / quẹo",
    "masu": "曲がります",
    "te": "曲がって",
    "particle": "[Góc / đèn] を [Hướng] へ 曲がる",
    "structure": "[Chỗ] を 右・左へ 曲がります",
    "usage": "Điểm rẽ (góc phố, ngã tư) đi với を, hướng rẽ dùng へ hoặc に.",
    "ex": "次《つぎ》の 信号《しんごう》を 右《みぎ》へ 曲《ま》がります。",
    "exVi": "Rẽ phải ở đèn tín hiệu tiếp theo.",
    "useCases": [
      {
        "label": "Chỉ đường rẽ trái/phải",
        "phrase": "角を左へ曲がる",
        "meaning": "Hướng dẫn đường đi trong thành phố.",
        "ex": "あの コンビニの 角《かど》を 左《ひだり》へ 曲《ま》がってください。",
        "exVi": "Hãy rẽ trái ở góc cửa hàng tiện lợi kia."
      },
      {
        "label": "Quẹo ở ngã tư",
        "phrase": "交差点を曲がる",
        "meaning": "Chỉ lối cho tài xế taxi.",
        "ex": "運転手《うんてんしゅ》さん、次《つぎ》の 交差点《こうさてん》を 右《みぎ》に 曲《ま》がってください。",
        "exVi": "Bác tài ơi, rẽ phải ở ngã tư tới giúp cháu ạ."
      },
      {
        "label": "Đường cong / uốn lượn",
        "phrase": "道が曲がる",
        "meaning": "Miêu tả hình dáng con đường.",
        "ex": "この 先《さき》で 道《みち》が 右《みぎ》へ 曲《ま》がっています。",
        "exVi": "Phía trước con đường uốn cong sang phải."
      }
    ]
  },
  {
    "id": "l3vb-wataru",
    "jp": "渡る",
    "reading": "わたる",
    "group": "I",
    "vi": "băng qua / đi qua",
    "masu": "渡ります",
    "te": "渡って",
    "particle": "[Cầu / đường] を 渡る",
    "structure": "[Cầu / đường] を 渡ります",
    "usage": "Nơi băng qua (cầu, vạch kẻ đường) đi với trợ từ を.",
    "ex": "横断歩道《おうだんほどう》を 渡《わた》って ください。",
    "exVi": "Hãy băng qua đường ở vạch sang đường.",
    "useCases": [
      {
        "label": "Qua cầu / qua đường",
        "phrase": "橋を渡る",
        "meaning": "Chỉ đường đi qua sông hoặc giao lộ.",
        "ex": "大《おお》きい 橋《はし》を 渡《わた》ると すぐ 駅《えき》が 見《み》えます。",
        "exVi": "Qua cây cầu lớn là thấy ngay nhà ga."
      },
      {
        "label": "Đợi đèn xanh sang đường",
        "phrase": "信号を渡る",
        "meaning": "Tuân thủ luật giao thông khi đi bộ.",
        "ex": "青《あお》に なってから 信号《しんごう》を 渡《わた》りましょう。",
        "exVi": "Đợi đèn xanh rồi hãy qua đường nhé."
      },
      {
        "label": "Đi sang phía đối diện",
        "phrase": "向こう側へ渡る",
        "meaning": "Di chuyển từ bên này sang bên kia.",
        "ex": "危《あぶ》ないですから ここは 渡《わた》ってはいけません。",
        "exVi": "Nguy hiểm lắm nên không được băng qua chỗ này."
      }
    ]
  },
  {
    "id": "l3vb-通る",
    "jp": "通る",
    "reading": "とおる",
    "group": "I",
    "vi": "đi qua / thông qua",
    "masu": "通ります",
    "te": "通って",
    "particle": "[Đường / nơi] を 通る",
    "structure": "[Nơi] を 通ります",
    "usage": "Tuyến đường hoặc khu vực phương tiện/người đi ngang qua dùng を.",
    "ex": "この バスは 大学《だいがく》の 前《まえ》を 通《とお》ります。",
    "exVi": "Xe buýt này chạy qua trước cổng trường đại học.",
    "useCases": [
      {
        "label": "Đi ngang qua địa điểm",
        "phrase": "公園の前を通る",
        "meaning": "Mô tả lộ trình quen thuộc.",
        "ex": "毎朝《まいあさ》 コンビニの 前《まえ》を 通《とお》って 駅《えき》へ 行《い》きます。",
        "exVi": "Mỗi sáng tôi đi ngang qua konbini rồi tới ga."
      },
      {
        "label": "Đi qua cổng soát vé",
        "phrase": "改札を通る",
        "meaning": "Dùng thẻ IC quẹt qua cổng ga.",
        "ex": "ICカードを タッチして 改札《かいさつ》を 通《とお》ります。",
        "exVi": "Chạm thẻ IC để đi qua cổng soát vé."
      },
      {
        "label": "Thi đỗ / hồ sơ được duyệt",
        "phrase": "試験に通る",
        "meaning": "Vượt qua bài kiểm tra hoặc phỏng vấn.",
        "ex": "アルバイトの 面接《めんせつ》に 無事《ぶじ》 通《とお》りました。",
        "exVi": "Tôi đã đậu buổi phỏng vấn làm thêm suôn sẻ."
      }
    ]
  },
  {
    "id": "l3vb-shuppatsu",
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
    "id": "l3vb-到着する",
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
    "id": "l3vb-okureru",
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
    "id": "l3vb-間に合う",
    "jp": "間に合う",
    "reading": "まにあう",
    "group": "I",
    "vi": "kịp giờ",
    "masu": "間に合います",
    "te": "間に合って",
    "particle": "[Chuyến tàu / giờ] に 間に合う",
    "structure": "[Việc] に 間に合います",
    "usage": "Đi với trợ từ に: kịp tàu, kịp giờ học hoặc kịp hạn.",
    "ex": "走《はし》ったので 終電《しゅうでん》に 間《ま》に合《あ》いました。",
    "exVi": "Vì chạy nhanh nên tôi kịp chuyến tàu cuối.",
    "useCases": [
      {
        "label": "Kịp chuyến tàu cuối",
        "phrase": "終電に間に合う",
        "meaning": "Ra ga kịp trước giờ tàu chạy.",
        "ex": "あと 五分《ごふん》で バスに 間《ま》に合《あ》います。",
        "exVi": "Còn 5 phút nữa là kịp xe buýt."
      },
      {
        "label": "Kịp giờ mở cửa / hẹn",
        "phrase": "予約時間に間に合う",
        "meaning": "Tới đúng giờ đã đặt trước.",
        "ex": "渋滞《じゅうたい》でしたが なんとか 間《ま》に合《あ》いました。",
        "exVi": "Tuy tắc đường nhưng cuối cùng vẫn kịp."
      },
      {
        "label": "Kịp hạn nộp giấy tờ",
        "phrase": "締め切りに間に合う",
        "meaning": "Hoàn tất thủ tục trước ngày hết hạn.",
        "ex": "書類《しょるい》は 期限《きげん》までに 間《ま》に合《あ》いましたか。",
        "exVi": "Giấy tờ bạn nộp có kịp hạn không?"
      }
    ]
  },
  {
    "id": "l3vb-迷う",
    "jp": "迷う",
    "reading": "まよう",
    "group": "I",
    "vi": "lạc đường / phân vân",
    "masu": "迷います",
    "te": "迷って",
    "particle": "[Đường] に 迷う / [Chọn gì] か 迷う",
    "structure": "道に 迷いました",
    "usage": "Dùng với 道に迷う (lạc đường) hoặc phân vân giữa các lựa chọn.",
    "ex": "駅《えき》の 出口《でぐち》が 分《わ》からず 道《みち》に 迷《まよ》いました。",
    "exVi": "Không biết lối ra của ga nên tôi bị lạc.",
    "useCases": [
      {
        "label": "Lạc đường hỏi người dân",
        "phrase": "道に迷いました",
        "meaning": "Nói với người qua đường hoặc nhân viên ga.",
        "ex": "すみません、道《みち》に 迷《まよ》いました。駅《えき》は どこですか。",
        "exVi": "Xin lỗi, tôi bị lạc đường. Nhà ga ở đâu ạ?"
      },
      {
        "label": "Phân vân chọn món/đồ",
        "phrase": "どれにするか迷う",
        "meaning": "Chưa quyết định được nên chọn cái nào.",
        "ex": "メニューが 多《おお》くて 何《なに》を 頼《たの》むか 迷《まよ》います。",
        "exVi": "Thực đơn nhiều món quá nên tôi phân vân không biết gọi gì."
      },
      {
        "label": "Băn khoăn kế hoạch",
        "phrase": "進路に迷う",
        "meaning": "Suy nghĩ đắn đo về dự định tương lai.",
        "ex": "日本《にほん》に 残《のこ》るか 帰国《きこく》するか 迷《まよ》っています。",
        "exVi": "Tôi đang phân vân giữa ở lại Nhật hay về nước."
      }
    ]
  },
  {
    "id": "l3vb-案内する",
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
    "id": "l3vb-運転する",
    "jp": "運転する",
    "reading": "うんてんする",
    "group": "III",
    "vi": "lái xe",
    "masu": "運転します",
    "te": "運転して",
    "particle": "[Xe] を 運転する",
    "structure": "[Xe] を 運転します",
    "usage": "Điều khiển ô tô, xe buýt hay tàu điện.",
    "ex": "兄《あに》は 毎日《まいにち》 仕事《しごと》で 車《くるま》を 運転《うんてん》します。",
    "exVi": "Anh trai tôi ngày nào đi làm cũng lái xe.",
    "useCases": [
      {
        "label": "Lái xe cẩn thận",
        "phrase": "安全に運転する",
        "meaning": "Tuân thủ tốc độ và tín hiệu giao thông.",
        "ex": "雨《あめ》の 日《ひ》は 気《き》をつけて 運転《うんてん》してください。",
        "exVi": "Ngày mưa xin hãy lái xe cẩn thận."
      },
      {
        "label": "Cấm lái xe khi uống rượu",
        "phrase": "お酒を飲んだら運転しない",
        "meaning": "Quy định an toàn giao thông nghiêm ngặt.",
        "ex": "お酒《さけ》を 飲《の》んで 車《くるま》を 運転《うんてん》してはいけません。",
        "exVi": "Đã uống rượu bia thì không được lái xe."
      },
      {
        "label": "Có bằng lái xe",
        "phrase": "運転ができます",
        "meaning": "Nói khả năng điều khiển ô tô.",
        "ex": "私《わたし》は 日本《にほん》の 免許《めんきょ》が あるので 運転《うんてん》できます。",
        "exVi": "Tôi có bằng lái Nhật nên lái xe được."
      }
    ]
  },
  {
    "id": "l3vb-駐車する",
    "jp": "駐車する",
    "reading": "ちゅうしゃする",
    "group": "III",
    "vi": "đỗ xe ô tô",
    "masu": "駐車します",
    "te": "駐車して",
    "particle": "[Nơi] に 駐車する",
    "structure": "[Nơi] に 駐車します",
    "usage": "Đỗ ô tô tại bãi xe hoặc nơi cho phép (chú ý biển cấm 駐車禁止).",
    "ex": "スーパーの 駐車場《ちゅうしゃじょう》に 車《くるま》を 駐車《ちゅうしゃ》します。",
    "exVi": "Tôi đỗ ô tô ở bãi đỗ của siêu thị.",
    "useCases": [
      {
        "label": "Đỗ xe đúng bãi quy định",
        "phrase": "駐車場に駐車する",
        "meaning": "Chọn nơi có vạch đỗ hợp lệ.",
        "ex": "駅《えき》の 近《ちか》くの 有料《ゆうりょう》 駐車場《ちゅうしゃじょう》に 駐車《ちゅうしゃ》しました。",
        "exVi": "Tôi đã đỗ xe ở bãi thu phí gần ga."
      },
      {
        "label": "Cấm đỗ xe trên phố",
        "phrase": "ここに駐車してはいけません",
        "meaning": "Nhắc nhở quy định cấm đỗ xe.",
        "ex": "ここには 標識《ひょうしき》が あるので 駐車《ちゅうしゃ》してはいけません。",
        "exVi": "Ở đây có biển báo nên không được đỗ xe."
      },
      {
        "label": "Đỗ xe đạp (dùng 駐輪)",
        "phrase": "駐輪場に停める",
        "meaning": "Phân biệt 駐車 (ô tô) với 駐輪 (xe đạp).",
        "ex": "自転車《じてんしゃ》は 駐輪場《ちゅうりんじょう》に 停《と》めてください。",
        "exVi": "Xe đạp hãy dựng vào bãi xe đạp."
      }
    ]
  },
  {
    "id": "l3vb-予約する",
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
    "id": "l3vb-調べる",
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
    "id": "l3vb-聞く",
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
    "id": "l3-exp-vb-norisugosu",
    "jp": "乗り過ごす",
    "reading": "のりすごす",
    "group": "I",
    "particle": "[Ga] を 乗り過ごす",
    "structure": "[Tên ga] を 乗り過ごします",
    "masu": "乗り過ごします",
    "te": "乗り過ごして",
    "usage": "Ngồi quá trạm/quá ga cần xuống do ngủ quên hoặc mải xem điện thoại.",
    "vi": "đi quá ga / lố trạm",
    "ex": "本《ほん》を 読《よ》んでいて、駅《えき》を 乗《の》り過《す》ごしました。",
    "exVi": "Mải đọc sách nên tôi đi quá mất ga.",
    "useCases": [
      {
        "label": "Lố ga tàu điện",
        "phrase": "駅を乗り過ごす",
        "meaning": "Quên xuống ở ga đích.",
        "ex": "疲《つか》れて 寝《ね》たので、二駅《ふたえき》 乗《の》り過《す》ごしました。",
        "exVi": "Vì mệt ngủ quên nên tôi đi quá 2 ga."
      },
      {
        "label": "Lố trạm xe buýt",
        "phrase": "バス停を乗り過ごす",
        "meaning": "Quên bấm chuông xuống xe buýt.",
        "ex": "バス停《てい》を 乗《の》り過《す》ごしたので 歩《ある》いて 戻《もど》ります。",
        "exVi": "Vì lỡ đi quá trạm xe buýt nên tôi đi bộ ngược lại."
      },
      {
        "label": "Tránh đi lố",
        "phrase": "乗り過ごさないようにする",
        "meaning": "Cẩn thận nhìn bảng điện tử.",
        "ex": "終電《しゅうでん》だから 乗《の》り過《す》ごさないでね。",
        "exVi": "Là chuyến tàu cuối nên đừng đi quá ga nhé."
      }
    ],
    "isExpanded": true
  },
  {
    "id": "l3-exp-vb-matsu",
    "jp": "待つ",
    "reading": "まつ",
    "group": "I",
    "particle": "[Ai / tàu] を 待つ",
    "structure": "[Nơi] で [Ai / phương tiện] を 待ちます",
    "masu": "待ちます",
    "te": "待って",
    "usage": "Chờ tàu ở sân ga, chờ bạn ở cửa soát vé hoặc chờ đèn xanh.",
    "vi": "chờ đợi",
    "ex": "ホームで 十分《じゅっぷん》 電車《でんしゃ》を 待《ま》ちました。",
    "exVi": "Tôi đã đợi tàu 10 phút ở sân ga.",
    "useCases": [
      {
        "label": "Chờ bạn ở cổng soát vé",
        "phrase": "改札口で待つ",
        "meaning": "Đứng đợi bạn ra từ ga.",
        "ex": "北口《きたぐち》の 改札《かいさつ》で 待《ま》っていますね。",
        "exVi": "Tôi đợi ở cửa soát vé cổng Bắc nhé."
      },
      {
        "label": "Chờ tàu đến",
        "phrase": "電車を待つ",
        "meaning": "Xếp hàng chờ tàu ở sân ga.",
        "ex": "黄色《きいろ》い 線《せん》の 内側《うちがわ》で 電車《でんしゃ》を 待《ま》ちます。",
        "exVi": "Đứng đợi tàu phía trong vạch vàng."
      },
      {
        "label": "Chờ đèn đỏ",
        "phrase": "信号を待つ",
        "meaning": "Đứng chờ đèn giao thông chuyển xanh.",
        "ex": "交差点《こうさてん》で 青信号《あおしんごう》を 待《ま》ってから 渡《わた》ります。",
        "exVi": "Chờ đèn xanh ở ngã tư rồi mới sang đường."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "駅",
    "on": "エキ",
    "kun": "—",
    "vi": "DỊCH",
    "compounds": [
      {
        "jp": "駅",
        "reading": "えき",
        "vi": "nhà ga",
        "inLesson": true
      },
      {
        "jp": "駅長",
        "reading": "えきちょう",
        "vi": "trưởng ga",
        "inLesson": true
      },
      {
        "jp": "駅前",
        "reading": "えきまえ",
        "vi": "trước nhà ga",
        "inLesson": true
      }
    ]
  },
  {
    "char": "車",
    "on": "シャ",
    "kun": "くるま",
    "vi": "XA",
    "compounds": [
      {
        "jp": "車",
        "reading": "くるま",
        "vi": "xe ô-tô",
        "inLesson": true
      },
      {
        "jp": "電車",
        "reading": "でんしゃ",
        "vi": "tàu điện",
        "inLesson": true
      },
      {
        "jp": "自転車",
        "reading": "じてんしゃ",
        "vi": "xe đạp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "電",
    "on": "デン",
    "kun": "—",
    "vi": "điện",
    "compounds": [
      {
        "jp": "電車",
        "reading": "でんしゃ",
        "vi": "tàu điện",
        "inLesson": true
      },
      {
        "jp": "終電",
        "reading": "しゅうでん",
        "vi": "chuyến tàu cuối",
        "inLesson": true
      }
    ]
  },
  {
    "char": "線",
    "on": "セン",
    "kun": "—",
    "vi": "tuyến / đường (trong 新幹線)",
    "compounds": [
      {
        "jp": "新幹線",
        "reading": "しんかんせん",
        "vi": "tàu siêu tốc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "道",
    "on": "ドウ",
    "kun": "みち",
    "vi": "ĐẠO",
    "compounds": [
      {
        "jp": "道",
        "reading": "みち",
        "vi": "con đường",
        "inLesson": true
      },
      {
        "jp": "書道",
        "reading": "しょどう",
        "vi": "thư pháp",
        "inLesson": true
      },
      {
        "jp": "国道",
        "reading": "こくどう",
        "vi": "quốc lộ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "橋",
    "on": "キョウ",
    "kun": "はし",
    "vi": "cây cầu",
    "compounds": [
      {
        "jp": "橋",
        "reading": "はし",
        "vi": "cây cầu",
        "inLesson": true
      },
      {
        "jp": "歩道橋",
        "reading": "ほどうきょう",
        "vi": "cầu vượt đi bộ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "交",
    "on": "コウ",
    "kun": "ま・じる / か・う",
    "vi": "giao nhau / trao đổi",
    "compounds": [
      {
        "jp": "交差点",
        "reading": "こうさてん",
        "vi": "ngã tư",
        "inLesson": true
      },
      {
        "jp": "交換",
        "reading": "こうかん",
        "vi": "đổi trả",
        "inLesson": true
      }
    ]
  },
  {
    "char": "差",
    "on": "サ",
    "kun": "さ・す",
    "vi": "chênh lệch / đưa",
    "compounds": [
      {
        "jp": "差出人",
        "reading": "さしだしにん",
        "vi": "người gửi",
        "inLesson": true
      },
      {
        "jp": "交差点",
        "reading": "こうさてん",
        "vi": "ngã tư",
        "inLesson": true
      }
    ]
  },
  {
    "char": "点",
    "on": "テン",
    "kun": "つ・く",
    "vi": "điểm",
    "compounds": [
      {
        "jp": "交差点",
        "reading": "こうさてん",
        "vi": "giao lộ",
        "inLesson": true
      },
      {
        "jp": "共通点",
        "reading": "きょうつうてん",
        "vi": "điểm chung",
        "inLesson": true
      }
    ]
  },
  {
    "char": "信",
    "on": "シン",
    "kun": "—",
    "vi": "tin",
    "compounds": [
      {
        "jp": "自信",
        "reading": "じしん",
        "vi": "tự tin",
        "inLesson": true
      }
    ]
  },
  {
    "char": "号",
    "on": "ゴウ",
    "kun": "—",
    "vi": "số hiệu",
    "compounds": [
      {
        "jp": "番号",
        "reading": "ばんごう",
        "vi": "số",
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
    "char": "右",
    "on": "ウ・ユウ",
    "kun": "みぎ",
    "vi": "HỮU",
    "compounds": [
      {
        "jp": "右",
        "reading": "みぎ",
        "vi": "bên phải",
        "inLesson": true
      },
      {
        "jp": "右手",
        "reading": "みぎて",
        "vi": "tay phải",
        "inLesson": true
      },
      {
        "jp": "左右",
        "reading": "さゆう",
        "vi": "trái phải",
        "inLesson": true
      }
    ]
  },
  {
    "char": "左",
    "on": "サ",
    "kun": "ひだり",
    "vi": "TẢ",
    "compounds": [
      {
        "jp": "左",
        "reading": "ひだり",
        "vi": "bên trái",
        "inLesson": true
      },
      {
        "jp": "左手",
        "reading": "ひだりて",
        "vi": "tay trái",
        "inLesson": true
      }
    ]
  },
  {
    "char": "前",
    "on": "ゼン",
    "kun": "まえ",
    "vi": "TIỀN",
    "compounds": [
      {
        "jp": "名前",
        "reading": "なまえ",
        "vi": "tên",
        "inLesson": true
      },
      {
        "jp": "午前",
        "reading": "ごぜん",
        "vi": "buổi sáng (AM)",
        "inLesson": true
      },
      {
        "jp": "前",
        "reading": "まえ",
        "vi": "phía trước, trước đây",
        "inLesson": true
      }
    ]
  },
  {
    "char": "後",
    "on": "ゴ・コウ",
    "kun": "うし(ろ)・あと",
    "vi": "HẬU",
    "compounds": [
      {
        "jp": "午後",
        "reading": "ごご",
        "vi": "buổi chiều",
        "inLesson": true
      },
      {
        "jp": "後ろ",
        "reading": "うしろ",
        "vi": "phía sau (Bài 7)",
        "inLesson": true
      },
      {
        "jp": "後で",
        "reading": "あとで",
        "vi": "sau đó",
        "inLesson": true
      }
    ]
  },
  {
    "char": "隣",
    "on": "リン",
    "kun": "となり",
    "vi": "bên cạnh / láng giềng",
    "compounds": [
      {
        "jp": "隣",
        "reading": "となり",
        "vi": "bên cạnh",
        "inLesson": true
      },
      {
        "jp": "近隣",
        "reading": "きんりん",
        "vi": "lân cận",
        "inLesson": true
      }
    ]
  },
  {
    "char": "近",
    "on": "キン",
    "kun": "ちか・い",
    "vi": "gần",
    "compounds": [
      {
        "jp": "近い",
        "reading": "ちかい",
        "vi": "gần",
        "inLesson": true
      },
      {
        "jp": "近所",
        "reading": "きんじょ",
        "vi": "hàng xóm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "遠",
    "on": "エン",
    "kun": "とお・い",
    "vi": "xa",
    "compounds": [
      {
        "jp": "遠い",
        "reading": "とおい",
        "vi": "xa",
        "inLesson": true
      },
      {
        "jp": "遠慮",
        "reading": "えんりょ",
        "vi": "ngại ngùng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "表",
    "on": "ヒョウ",
    "kun": "おもて / あらわ・す",
    "vi": "bảng / biểu lộ",
    "compounds": [
      {
        "jp": "時刻表",
        "reading": "じこくひょう",
        "vi": "bảng giờ tàu",
        "inLesson": true
      },
      {
        "jp": "発表",
        "reading": "はっぴょう",
        "vi": "thuyết trình",
        "inLesson": true
      }
    ]
  },
  {
    "char": "遅",
    "on": "チ",
    "kun": "おく・れる / おそ・い",
    "vi": "muộn / chậm",
    "compounds": [
      {
        "jp": "遅刻",
        "reading": "ちこく",
        "vi": "đi muộn",
        "inLesson": true
      },
      {
        "jp": "遅い",
        "reading": "おそい",
        "vi": "muộn / chậm (Bài 3)",
        "inLesson": true
      },
      {
        "jp": "遅番",
        "reading": "おそばん",
        "vi": "ca muộn",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l3-g-1",
    "title": "〜へ行きます",
    "formula": "N (địa điểm) + へ 行きます",
    "useVi": "Dùng để chỉ hướng di chuyển tới một địa điểm nào đó.",
    "examples": [
      {
        "jp": "電車《でんしゃ》で 空港《くうこう》へ 行《い》きます。",
        "vi": "Tôi đi đến sân bay bằng tàu điện."
      },
      {
        "jp": "午後《ごご》、市役所《しやくしょ》へ 手続《てつづ》きに 行《い》きます。",
        "vi": "Buổi chiều tôi đi tới tòa thị chính làm thủ tục."
      }
    ],
    "dialogueJp": "電車《でんしゃ》で 空港《くうこう》へ 行《い》きます。",
    "dialogueVi": "Tôi đi đến sân bay bằng tàu điện.",
    "priority": 1
  },
  {
    "id": "l3-g-2",
    "title": "〜に行きます",
    "formula": "[Nơi] へ [V-ます bỏ ます / Danh từ] + に 行きます",
    "useVi": "Dùng để nói mục đích di chuyển đến một địa điểm để làm gì.",
    "examples": [
      {
        "jp": "駅《えき》へ 切符《きっぷ》を 買《か》いに 行《い》きます。",
        "vi": "Tôi ra ga để mua vé tàu."
      },
      {
        "jp": "デパートへ 新《あたら》しい 靴《くつ》を 探《さが》しに 行《い》きます。",
        "vi": "Tôi tới trung tâm thương mại tìm mua giày mới."
      }
    ],
    "dialogueJp": "駅《えき》へ 切符《きっぷ》を 買《か》いに 行《い》きます。",
    "dialogueVi": "Tôi ra ga để mua vé tàu.",
    "priority": 1
  },
  {
    "id": "l3-g-3",
    "title": "〜で乗り換えます",
    "formula": "[Ga / trạm] で [Tuyến] に 乗り換えます",
    "useVi": "Dùng để chỉ địa điểm đổi sang tuyến tàu hoặc xe khác.",
    "examples": [
      {
        "jp": "東京駅《とうきょうえき》で 中央線《ちゅうおうせん》に 乗《の》り換《か》えます。",
        "vi": "Tôi đổi sang tuyến Chuo tại ga Tokyo."
      },
      {
        "jp": "渋谷《しぶや》で バスに 乗《の》り換《か》えて 帰《かえ》ります。",
        "vi": "Tôi đổi sang xe buýt ở Shibuya để về nhà."
      }
    ],
    "dialogueJp": "東京駅《とうきょうえき》で 中央線《ちゅうおうせん》に 乗《の》り換《か》えます。",
    "dialogueVi": "Tôi đổi sang tuyến Chuo tại ga Tokyo.",
    "priority": 1
  },
  {
    "id": "l3-g-5",
    "title": "〜までに",
    "formula": "Mốc thời gian / V-る + までに",
    "useVi": "Dùng để chỉ hạn chót mà hành động phải hoàn thành trước lúc đó.",
    "examples": [
      {
        "jp": "五時《ごじ》までに 申請書《しんせいしょ》を 出《だ》さなければなりません。",
        "vi": "Phải nộp đơn xin trước 5 giờ."
      },
      {
        "jp": "金曜日《きんようび》までに 宿題《しゅくだい》を 提出《ていしゅつ》してください。",
        "vi": "Hãy nộp bài tập trước thứ Sáu."
      }
    ],
    "dialogueJp": "五時《ごじ》までに 申請書《しんせいしょ》を 出《だ》さなければなりません。",
    "dialogueVi": "Phải nộp đơn xin trước 5 giờ.",
    "priority": 1
  },
  {
    "id": "l3-g-6",
    "title": "〜ことができます",
    "formula": "V-る / N + ことができます",
    "useVi": "Dùng để biểu thị năng lực làm việc gì hoặc điều kiện được phép làm.",
    "examples": [
      {
        "jp": "窓口《まどぐち》で カードで 払《はら》う ことが できます。",
        "vi": "Ở quầy có thể thanh toán bằng thẻ."
      },
      {
        "jp": "この 部屋《へや》では インターネットを 使《つか》う ことが できます。",
        "vi": "Trong phòng này có thể sử dụng Internet."
      }
    ],
    "dialogueJp": "窓口《まどぐち》で カードで 払《はら》う ことが できます。",
    "dialogueVi": "Ở quầy có thể thanh toán bằng thẻ.",
    "priority": 1
  },
  {
    "id": "l3-g-11",
    "title": "〜てから",
    "formula": "V₁-て + から、V₂",
    "useVi": "Dùng để diễn tả hành động V₂ chỉ xảy ra sau khi V₁ xong hẳn.",
    "examples": [
      {
        "jp": "切符《きっぷ》を 買《か》ってから、改札《かいさつ》を 通《とお》ります。",
        "vi": "Mua vé xong rồi mới đi qua cổng soát vé."
      },
      {
        "jp": "試着《しちゃく》してから、買《か》うかどうか 決《き》めます。",
        "vi": "Mặc thử xong rồi tôi mới quyết định mua hay không."
      }
    ],
    "dialogueJp": "切符《きっぷ》を 買《か》ってから、改札《かいさつ》を 通《とお》ります。",
    "dialogueVi": "Mua vé xong rồi mới đi qua cổng soát vé.",
    "priority": 1
  },
  {
    "id": "l3-g-7",
    "title": "〜から〜まで",
    "formula": "N₁ から N₂ まで",
    "useVi": "Dùng để diễn tả điểm xuất phát – điểm đến hoặc khoảng thời gian.",
    "examples": [
      {
        "jp": "学校《がっこう》から 駅《えき》まで 歩《ある》いて 十分《じゅっぷん》です。",
        "vi": "Từ trường đến ga đi bộ mất 10 phút."
      },
      {
        "jp": "この 銀行《ぎんこう》は 九時《くじ》から 三時《さんじ》までです。",
        "vi": "Ngân hàng này mở từ 9 giờ đến 3 giờ."
      }
    ],
    "dialogueJp": "学校《がっこう》から 駅《えき》まで 歩《ある》いて 十分《じゅっぷん》です。",
    "dialogueVi": "Từ trường đến ga đi bộ mất 10 phút.",
    "priority": 2
  },
  {
    "id": "l3-g-8",
    "title": "〜より〜のほうが",
    "formula": "A より B のほうが + いA/なA",
    "useVi": "Dùng để so sánh B nổi trội hơn A về một tính chất nào đó.",
    "examples": [
      {
        "jp": "バスより 電車《でんしゃ》のほうが 速《はや》いです。",
        "vi": "Tàu điện nhanh hơn xe buýt."
      },
      {
        "jp": "現金《げんきん》より カードのほうが 便利《べんり》です。",
        "vi": "Thẻ tiện lợi hơn tiền mặt."
      }
    ],
    "dialogueJp": "バスより 電車《でんしゃ》のほうが 速《はや》いです。",
    "dialogueVi": "Tàu điện nhanh hơn xe buýt.",
    "priority": 2
  },
  {
    "id": "l3-g-9",
    "title": "〜の中で一番",
    "formula": "N₁ の中で N₂ が 一番 + Tính từ",
    "useVi": "Dùng để chọn ra đối tượng đứng đầu về một đặc điểm trong một phạm vi.",
    "examples": [
      {
        "jp": "日本《にほん》の 料理《りょうり》の 中《なか》で お寿司《すし》が 一番《いちばん》 好《す》きです。",
        "vi": "Trong các món Nhật tôi thích sushi nhất."
      },
      {
        "jp": "四季《しき》の 中《なか》で 秋《あき》が 一番《いちばん》 涼《すず》しいです。",
        "vi": "Trong bốn mùa mùa thu mát mẻ nhất."
      }
    ],
    "dialogueJp": "日本《にほん》の 料理《りょうり》の 中《なか》で お寿司《すし》が 一番《いちばん》 好《す》きです。",
    "dialogueVi": "Trong các món Nhật tôi thích sushi nhất.",
    "priority": 2
  },
  {
    "id": "l3-g-4",
    "title": "〜ごろ",
    "formula": "Mốc thời gian + ごろ",
    "useVi": "Dùng để nói ước chừng vào khoảng thời điểm cụ thể nào đó.",
    "examples": [
      {
        "jp": "毎日《まいにち》 八時《はちじ》ごろ 駅《えき》を 出発《しゅっぱつ》します。",
        "vi": "Mỗi ngày tôi xuất phát ở ga khoảng 8 giờ."
      },
      {
        "jp": "来週《らいしゅう》の 水曜日《すいようび》ごろ 荷物《にもつ》が 届《とど》きます。",
        "vi": "Khoảng thứ Tư tuần sau hàng sẽ giao tới."
      }
    ],
    "dialogueJp": "毎日《まいにち》 八時《はちじ》ごろ 駅《えき》を 出発《しゅっぱつ》します。",
    "dialogueVi": "Mỗi ngày tôi xuất phát ở ga khoảng 8 giờ.",
    "priority": 3
  },
  {
    "id": "l3-g-10",
    "title": "〜ぐらい",
    "formula": "Số lượng / Khoảng thời gian + ぐらい",
    "useVi": "Dùng tương tự くらい để ước chừng thời gian, giá cả hay số lượng.",
    "examples": [
      {
        "jp": "家《いえ》から 駅《えき》まで 二十分《にじゅっぷん》ぐらい かかります。",
        "vi": "Từ nhà đến ga mất khoảng 20 phút."
      },
      {
        "jp": "全部《ぜんぶ》で 三千円《さんぜんえん》ぐらいでした。",
        "vi": "Tổng cộng hết khoảng 3000 yên."
      }
    ],
    "dialogueJp": "家《いえ》から 駅《えき》まで 二十分《にじゅっぷん》ぐらい かかります。",
    "dialogueVi": "Từ nhà đến ga mất khoảng 20 phút.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["iku-ni-e-kaeru"]!,
    COMPARISON_TABLES["kara-made-madeni"]!,
    COMPARISON_TABLES["comparison-yori-houga"]!,
    COMPARISON_TABLES["ni-de-e"]!,
    COMPARISON_TABLES["tekara-atode-maeni"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: [...BASE.dialogues, ...EXTRA_DIALOGUES],
  listening: BASE.listening,
  reading: {
  "title": "Đi Tokyo bằng tàu điện",
  "paragraphs": [
    "私《わたし》は リンです。学校《がっこう》から 駅《えき》まで 歩《ある》いて 行《い》きます。十分《じゅっぷん》 かかります。駅《えき》は 近《ちか》いです。",
    "駅《えき》から 東京《とうきょう》まで 電車《でんしゃ》で 行《い》きます。二十五分《にじゅうごふん》 かかります。切符《きっぷ》は 片道《かたみち》 二百円《にひゃくえん》です。次《つぎ》の 電車《でんしゃ》は 九時五分《くじごふん》に 出発《しゅっぱつ》します。",
    "九時三十分《くじさんじゅっぷん》に 東京《とうきょう》に 着《つ》きます。快速《かいそく》は 速《はや》いです。晩《ばん》は タクシーで 来《き》ます。タクシーは 千五百円《せんごひゃくえん》です。便利《べんり》です。"
  ],
  "questions": [
    {
      "q": "学校《がっこう》から 駅《えき》まで どのくらい かかりますか。",
      "options": [
        "十分《じゅっぷん》",
        "二十五分《にじゅうごふん》",
        "四十分《よんじゅっぷん》"
      ],
      "answer": 0,
      "explain": "Đoạn 1: 学校から駅まで歩いて行きます。十分かかります — đi bộ mất 10 phút."
    },
    {
      "q": "次《つぎ》の 電車《でんしゃ》は 何時《なんじ》に 出発《しゅっぱつ》しますか。",
      "options": [
        "九時《くじ》",
        "九時五分《くじごふん》",
        "九時三十分《くじさんじゅっぷん》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 次の電車は九時五分に出発します — chuyến tiếp theo khởi hành 9 giờ 5 phút."
    },
    {
      "q": "晩《ばん》は 何《なに》で 来《き》ますか。",
      "options": [
        "バス",
        "電車《でんしゃ》",
        "タクシー"
      ],
      "answer": 2,
      "explain": "Đoạn 3: 晩はタクシーで来ます — buổi tối Linh đi taxi về."
    },
    {
      "q": "駅《えき》から 東京《とうきょう》まで どのくらい かかりますか。",
      "options": [
        "十分《じゅっぷん》",
        "二十五分《にじゅうごふん》",
        "三十分《さんじゅっぷん》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 電車で二十五分かかります."
    }
  ]
},
  readings: [
  {
    "title": "Đi Tokyo bằng tàu điện",
    "paragraphs": [
      "私《わたし》は リンです。学校《がっこう》から 駅《えき》まで 歩《ある》いて 行《い》きます。十分《じゅっぷん》 かかります。駅《えき》は 近《ちか》いです。",
      "駅《えき》から 東京《とうきょう》まで 電車《でんしゃ》で 行《い》きます。二十五分《にじゅうごふん》 かかります。切符《きっぷ》は 片道《かたみち》 二百円《にひゃくえん》です。次《つぎ》の 電車《でんしゃ》は 九時五分《くじごふん》に 出発《しゅっぱつ》します。",
      "九時三十分《くじさんじゅっぷん》に 東京《とうきょう》に 着《つ》きます。快速《かいそく》は 速《はや》いです。晩《ばん》は タクシーで 来《き》ます。タクシーは 千五百円《せんごひゃくえん》です。便利《べんり》です。"
    ],
    "questions": [
      {
        "q": "学校《がっこう》から 駅《えき》まで どのくらい かかりますか。",
        "options": [
          "十分《じゅっぷん》",
          "二十五分《にじゅうごふん》",
          "四十分《よんじゅっぷん》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: 学校から駅まで歩いて行きます。十分かかります — đi bộ mất 10 phút."
      },
      {
        "q": "次《つぎ》の 電車《でんしゃ》は 何時《なんじ》に 出発《しゅっぱつ》しますか。",
        "options": [
          "九時《くじ》",
          "九時五分《くじごふん》",
          "九時三十分《くじさんじゅっぷん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 次の電車は九時五分に出発します — chuyến tiếp theo khởi hành 9 giờ 5 phút."
      },
      {
        "q": "晩《ばん》は 何《なに》で 来《き》ますか。",
        "options": [
          "バス",
          "電車《でんしゃ》",
          "タクシー"
        ],
        "answer": 2,
        "explain": "Đoạn 3: 晩はタクシーで来ます — buổi tối Linh đi taxi về."
      },
      {
        "q": "駅《えき》から 東京《とうきょう》まで どのくらい かかりますか。",
        "options": [
          "十分《じゅっぷん》",
          "二十五分《にじゅうごふん》",
          "三十分《さんじゅっぷん》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 電車で二十五分かかります."
      }
    ]
  },
  {
    "title": "Đi học bằng xe buýt",
    "paragraphs": [
      "私《わたし》は リンです。今日《きょう》は バスで 学校《がっこう》へ 行《い》きます。バス停《てい》は 家《いえ》の 近《ちか》くです。",
      "バスは 四十分《よんじゅっぷん》 かかります。運賃《うんちん》は 二百十円《にひゃくじゅうえん》です。電車《でんしゃ》より 遅《おそ》いです。",
      "学校《がっこう》の 前《まえ》で バスを 降《お》ります。今日《きょう》は 歩《ある》きません。バスは 便利《べんり》です。"
    ],
    "questions": [
      {
        "q": "リンさんは 今日《きょう》、何《なに》で 学校《がっこう》へ 行《い》きますか。",
        "options": [
          "電車《でんしゃ》",
          "バス",
          "タクシー"
        ],
        "answer": 1,
        "explain": "Đoạn 1: hôm nay Linh đi học bằng xe buýt."
      },
      {
        "q": "バスは どのくらい かかりますか。",
        "options": [
          "十分《じゅっぷん》",
          "二十五分《にじゅうごふん》",
          "四十分《よんじゅっぷん》"
        ],
        "answer": 2,
        "explain": "Đoạn 2: xe buýt mất 40 phút — đúng số đã chốt của Bài 3."
      },
      {
        "q": "リンさんは どこで バスを 降《お》りますか。",
        "options": [
          "学校《がっこう》の 前《まえ》",
          "駅《えき》の 前《まえ》",
          "家《いえ》の 前《まえ》"
        ],
        "answer": 0,
        "explain": "Đoạn 3: Linh xuống xe buýt trước trường."
      },
      {
        "q": "バスは 電車《でんしゃ》と 比《くら》べて どうですか。",
        "options": [
          "電車《でんしゃ》より 速《はや》い",
          "電車《でんしゃ》より 遅《おそ》い",
          "電車《でんしゃ》と 同《おな》じ"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 電車より遅いです — xe buýt chậm hơn tàu điện."
      }
    ]
  },
  {
    "title": "Hỏi đường ở gần ga",
    "paragraphs": [
      "私《わたし》は リンです。駅《えき》の 近《ちか》くで 道《みち》を 聞《き》きます。学校《がっこう》へ 行《い》きたいです。",
      "「まっすぐ 行《い》って、角《かど》を 右《みぎ》へ 曲《ま》がってください。信号《しんごう》を 渡《わた》ると、学校《がっこう》が あります」と 教《おし》えてもらいました。",
      "駅《えき》から 学校《がっこう》まで 歩《ある》いて 十分《じゅっぷん》です。地図《ちず》も 見《み》ました。分《わ》かりました。ありがとうございました。"
    ],
    "questions": [
      {
        "q": "リンさんは 何《なに》を 聞《き》きますか。",
        "options": [
          "道《みち》",
          "運賃《うんちん》",
          "時刻表《じこくひょう》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Linh hỏi đường ở gần ga."
      },
      {
        "q": "角《かど》を どうしますか。",
        "options": [
          "左《ひだり》へ 曲《ま》がります",
          "右《みぎ》へ 曲《ま》がります",
          "まっすぐ 行《い》きます"
        ],
        "answer": 1,
        "explain": "Đoạn 2: đi thẳng rồi rẽ phải ở góc đường."
      },
      {
        "q": "駅《えき》から 学校《がっこう》まで どのくらい かかりますか。",
        "options": [
          "四十分《よんじゅっぷん》",
          "二十五分《にじゅうごふん》",
          "十分《じゅっぷん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: từ ga đến trường đi bộ 10 phút — đúng số đã chốt của Bài 3."
      },
      {
        "q": "リンさんは 道《みち》を 聞《き》いた 後《あと》、何《なに》を 見《み》ましたか。",
        "options": [
          "時刻表《じこくひょう》",
          "地図《ちず》",
          "切符《きっぷ》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 地図も見ました — Linh đã xem thêm bản đồ."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「切符」の意味は？",
    "options": [
      "vé tàu / xe",
      "bản đồ",
      "bảng giờ tàu",
      "cửa soát vé"
    ],
    "answer": 0,
    "explain": "切符 (きっぷ) = vé. Mua ở 窓口 hoặc 券売機."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「えき」はどれですか。",
    "options": [
      "駅",
      "道",
      "車",
      "図"
    ],
    "answer": 0,
    "explain": "えき = 駅 = nhà ga."
  },
  {
    "type": "Điền vào câu",
    "q": "電車《でんしゃ》 ＿＿ 乗《の》ります。",
    "options": [
      "を",
      "に",
      "へ",
      "と"
    ],
    "answer": 1,
    "explain": "乗る đi với に: 電車に乗ります. Xuống xe 降りる mới dùng を."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「往復」の意味は？",
    "options": [
      "một chiều",
      "khứ hồi (đi và về)",
      "chuyển tàu",
      "chuyến cuối"
    ],
    "answer": 1,
    "explain": "往復 (おうふく) = khứ hồi. Một chiều là 片道, chuyến cuối là 終電."
  },
  {
    "type": "Điền vào câu",
    "q": "学校《がっこう》から 駅《えき》 ＿＿ 歩《ある》きます。",
    "options": [
      "まで",
      "から",
      "でも",
      "より"
    ],
    "answer": 0,
    "explain": "Cặp から…まで: 学校から駅まで = từ trường đến ga."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「時刻表」の読み方は？",
    "options": [
      "じこくひょう",
      "じかんひょう",
      "でんしゃひょう",
      "きっぷひょう"
    ],
    "answer": 0,
    "explain": "時刻表 đọc là じこくひょう = bảng giờ tàu."
  },
  {
    "type": "Điền vào câu",
    "q": "バス ＿＿ 学校《がっこう》へ 行《い》きます。",
    "options": [
      "を",
      "に",
      "で",
      "へ"
    ],
    "answer": 2,
    "explain": "Phương tiện di chuyển đi với で: バスで行きます."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu chỉ đường nào đúng?",
    "options": [
      "まっすぐ行くてください",
      "まっすぐ行ってください",
      "まっすぐ行きますください",
      "まっすぐ行ったください"
    ],
    "answer": 1,
    "explain": "行く → thể て là 行って, nên: まっすぐ行ってください (mẫu 〜てください của Bài 1)."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「乗り換え」の意味は？",
    "options": [
      "xuống xe",
      "lên xe",
      "chuyển tàu / đổi xe",
      "khởi hành"
    ],
    "answer": 2,
    "explain": "乗り換え (のりかえ) = chuyển tàu. Động từ của nó là 乗り換える."
  },
  {
    "type": "Điền vào câu",
    "q": "駅《えき》まで ＿＿ かかりますか。(hỏi mất bao lâu)",
    "options": [
      "いくら",
      "いくつ",
      "どのくらい",
      "どれ"
    ],
    "answer": 2,
    "explain": "Hỏi thời lượng dùng どのくらい: 駅までどのくらいかかりますか. いくら là hỏi giá (Bài 2)."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Bị lạc đường muốn hỏi người đi đường thì nói thế nào?",
    "options": [
      "道《みち》に 迷《まよ》いました",
      "ドアが 閉《し》まります",
      "遅《おく》れて 申《もう》し訳《わけ》ありません",
      "ここで 止《と》めてください"
    ],
    "answer": 0,
    "explain": "道に迷いました = Tôi bị lạc đường rồi."
  },
  {
    "type": "Trợ từ",
    "q": "「渋谷駅《しぶやえき》 ＿＿ 地下鉄《ちかてつ》 ＿＿ 乗《の》り換《か》えます。」điền cặp trợ từ nào?",
    "options": [
      "で / に",
      "を / へ",
      "に / を",
      "から / で"
    ],
    "answer": 0,
    "explain": "Đổi tuyến tại ga dùng で, chuyển sang tuyến nào dùng に."
  },
  {
    "type": "Động từ",
    "q": "「電車《でんしゃ》を ＿＿＿」khi nói xuống tàu dùng động từ nào?",
    "options": [
      "乗《の》ります",
      "降《お》ります",
      "渡《わた》ります",
      "止《と》まります"
    ],
    "answer": 1,
    "explain": "降りる dùng を: 電車を降ります."
  },
  {
    "type": "Ngữ pháp",
    "q": "「バスより 電車《でんしゃ》 ＿＿ 速《はや》いです。」điền gì?",
    "options": [
      "のほうが",
      "の中で",
      "ぐらい",
      "までに"
    ],
    "answer": 0,
    "explain": "A より B のほうが 〜 = B hơn A."
  },
  {
    "type": "Nghe hiểu",
    "q": "Thông báo trên tàu「次《つぎ》は 新宿《しんじゅく》です」nghĩa là gì?",
    "options": [
      "Ga tiếp theo là Shinjuku",
      "Tàu sắp đóng cửa",
      "Tàu bị trễ 10 phút",
      "Đổi tuyến ở cửa Bắc"
    ],
    "answer": 0,
    "explain": "次は〜です = Ga tiếp theo là ~."
  }
],
});
