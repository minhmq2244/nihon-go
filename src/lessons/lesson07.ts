import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[6]!;

export const LESSON_07: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Bệnh viện",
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
    "id": "l7-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l7v-byouin",
        "jp": "病院",
        "reading": "びょういん",
        "vi": "bệnh viện",
        "ex": "さくら病院《びょういん》へ 行《い》きます。",
        "exVi": "Tôi đi đến bệnh viện Sakura.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-isha",
        "jp": "医者",
        "reading": "いしゃ",
        "vi": "bác sĩ",
        "ex": "医者《いしゃ》は 喉《のど》を 診《み》ます。",
        "exVi": "Bác sĩ khám họng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-kangoshi",
        "jp": "看護師",
        "reading": "かんごし",
        "vi": "y tá / điều dưỡng",
        "ex": "看護師《かんごし》が 熱《ねつ》を 測《はか》ります。",
        "exVi": "Y tá đo nhiệt độ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-患者",
        "jp": "患者",
        "reading": "かんじゃ",
        "vi": "bệnh nhân",
        "ex": "待合室《まちあいしつ》に 患者《かんじゃ》が 十人《じゅうにん》 います。",
        "exVi": "Trong phòng chờ có 10 bệnh nhân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-uketsuke",
        "jp": "受付",
        "reading": "うけつけ",
        "vi": "quầy tiếp nhận / lễ tân bệnh viện",
        "ex": "受付《うけつけ》は 入口《いりぐち》の 近《ちか》くです。",
        "exVi": "Quầy tiếp nhận ở gần lối vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-診察",
        "jp": "診察",
        "reading": "しんさつ",
        "vi": "khám bệnh",
        "ex": "名前《なまえ》を 呼《よ》ばれたら 診察《しんさつ》を 受《う》けます。",
        "exVi": "Khi được gọi tên thì vào khám bệnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-kensa",
        "jp": "検査",
        "reading": "けんさ",
        "vi": "xét nghiệm / kiểm tra y tế",
        "ex": "検査《けんさ》を します。",
        "exVi": "Tôi làm xét nghiệm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-kusuri",
        "jp": "薬",
        "reading": "くすり",
        "vi": "thuốc",
        "ex": "薬《くすり》を 飲《の》みます。",
        "exVi": "Tôi uống thuốc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-shohousen",
        "jp": "処方箋",
        "reading": "しょほうせん",
        "vi": "đơn thuốc",
        "ex": "処方箋《しょほうせん》を 薬局《やっきょく》へ 持《も》って 行《い》きます。",
        "exVi": "Tôi mang đơn thuốc đến nhà thuốc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-hokenshou",
        "jp": "保険証",
        "reading": "ほけんしょう",
        "vi": "thẻ bảo hiểm y tế",
        "ex": "保険証《ほけんしょう》を ください。",
        "exVi": "Cho tôi xem thẻ bảo hiểm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-netsu",
        "jp": "熱",
        "reading": "ねつ",
        "vi": "sốt / nhiệt (cơ thể)",
        "ex": "熱《ねつ》が あります。",
        "exVi": "Tôi bị sốt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-seki",
        "jp": "咳",
        "reading": "せき",
        "vi": "ho / cơn ho",
        "ex": "咳《せき》が 出《で》ます。",
        "exVi": "Tôi bị ho.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-鼻水",
        "jp": "鼻水",
        "reading": "はなみず",
        "vi": "nước mũi / sổ mũi",
        "ex": "風邪《かぜ》を ひいて 鼻水《はなみず》が 出《で》ます。",
        "exVi": "Tôi bị cảm và chảy nước mũi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-zutsuu",
        "jp": "頭痛",
        "reading": "ずつう",
        "vi": "đau đầu (danh từ)",
        "ex": "頭痛《ずつう》が あります。",
        "exVi": "Tôi bị đau đầu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-腹痛",
        "jp": "腹痛",
        "reading": "ふくつう",
        "vi": "đau bụng",
        "ex": "昨日《きのう》の 夜《よる》から 腹痛《ふくつう》が 続《つづ》いています。",
        "exVi": "Từ tối qua đến giờ tôi vẫn bị đau bụng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-歯痛",
        "jp": "歯痛",
        "reading": "しつう",
        "vi": "đau răng",
        "ex": "歯痛《しつう》が ひどいので 歯医者《はいしゃ》へ 行《い》きます。",
        "exVi": "Đau răng nặng quá nên tôi đi nha sĩ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-nodo",
        "jp": "喉",
        "reading": "のど",
        "vi": "họng / cổ họng",
        "ex": "喉《のど》が 痛《いた》いです。",
        "exVi": "Tôi đau họng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-me",
        "jp": "目",
        "reading": "め",
        "vi": "mắt",
        "ex": "目《め》が 赤《あか》いです。",
        "exVi": "Mắt đỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-mimi",
        "jp": "耳",
        "reading": "みみ",
        "vi": "tai",
        "ex": "耳《みみ》が 痛《いた》いです。",
        "exVi": "Tôi đau tai.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-hana",
        "jp": "鼻",
        "reading": "はな",
        "vi": "mũi",
        "ex": "鼻《はな》が かゆいです。",
        "exVi": "Mũi ngứa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-kuchi",
        "jp": "口",
        "reading": "くち",
        "vi": "miệng",
        "ex": "口《くち》を 開《あ》けてください。",
        "exVi": "Hãy há miệng ra.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-手",
        "jp": "手",
        "reading": "て",
        "vi": "Tay",
        "ex": "風邪《かぜ》を 予防《よぼう》するために、帰《かえ》ったら すぐ 石《せっ》けんで 手《て》を 洗《あら》います。",
        "exVi": "Để phòng cảm cúm, về nhà là tôi rửa tay bằng xà phòng ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-ashi",
        "jp": "足",
        "reading": "あし",
        "vi": "chân / bàn chân",
        "ex": "足《あし》に 怪我《けが》を しました。",
        "exVi": "Tôi bị thương ở chân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-背中",
        "jp": "背中",
        "reading": "せなか",
        "vi": "lưng",
        "ex": "運動《うんどう》の しすぎで 背中《せなか》が 痛《いた》いです。",
        "exVi": "Tập thể dục quá sức nên tôi bị đau lưng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-onaka",
        "jp": "お腹",
        "reading": "おなか",
        "vi": "bụng",
        "ex": "お腹《なか》が 痛《いた》いです。",
        "exVi": "Tôi đau bụng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-胸",
        "jp": "胸",
        "reading": "むね",
        "vi": "ngực",
        "ex": "咳《せき》を すると 胸《むね》が 苦《くる》しいです。",
        "exVi": "Mỗi khi ho thì ngực thấy khó chịu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-心臓",
        "jp": "心臓",
        "reading": "しんぞう",
        "vi": "tim",
        "ex": "走《はし》ると 心臓《しんぞう》が どきどきします。",
        "exVi": "Chạy xong là tim đập thình thịch.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-血圧",
        "jp": "血圧",
        "reading": "けつあつ",
        "vi": "huyết áp",
        "ex": "診察《しんさつ》の 前《まえ》に 血圧《けつあつ》を 測《はか》ります。",
        "exVi": "Trước khi khám bệnh thì đo huyết áp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-体温",
        "jp": "体温",
        "reading": "たいおん",
        "vi": "nhiệt độ cơ thể / thân nhiệt",
        "ex": "体温計《たいおんけい》で 体温《たいおん》を 測《はか》りました。",
        "exVi": "Tôi đã đo thân nhiệt bằng nhiệt kế.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-kaze",
        "jp": "風邪",
        "reading": "かぜ",
        "vi": "cảm lạnh / cảm cúm nhẹ",
        "ex": "風邪《かぜ》かもしれません。",
        "exVi": "Có thể là cảm lạnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-byouki",
        "jp": "病気",
        "reading": "びょうき",
        "vi": "bệnh / ốm",
        "ex": "病気《びょうき》ですから、休《やす》みます。",
        "exVi": "Vì bị ốm nên tôi nghỉ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-kega",
        "jp": "怪我",
        "reading": "けが",
        "vi": "vết thương / chấn thương",
        "ex": "足《あし》に 怪我《けが》を しました。",
        "exVi": "Tôi bị thương ở chân.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-shujutsu",
        "jp": "手術",
        "reading": "しゅじゅつ",
        "vi": "phẫu thuật",
        "ex": "手術《しゅじゅつ》は しません。",
        "exVi": "Không cần phẫu thuật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-nyuuin",
        "jp": "入院",
        "reading": "にゅういん",
        "vi": "nhập viện / nằm viện",
        "ex": "入院《にゅういん》は しません。",
        "exVi": "Không cần nhập viện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-退院",
        "jp": "退院",
        "reading": "たいいん",
        "vi": "xuất viện",
        "ex": "来週《らいしゅう》の 月曜日《げつようび》に 退院《たいいん》します。",
        "exVi": "Thứ Hai tuần sau tôi được xuất viện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-yoyaku",
        "jp": "予約",
        "reading": "よやく",
        "vi": "việc đặt hẹn (khám)",
        "ex": "予約《よやく》を しました。",
        "exVi": "Tôi đã đặt hẹn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-待ち時間",
        "jp": "待ち時間",
        "reading": "まちじかん",
        "vi": "thời gian chờ đợi",
        "ex": "予約《よやく》を すると 待《ま》ち時間《じかん》が 短《みじか》いです。",
        "exVi": "Đặt hẹn trước thì thời gian chờ ngắn hơn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-shinsatsuken",
        "jp": "診察券",
        "reading": "しんさつけん",
        "vi": "thẻ khám bệnh",
        "ex": "診察券《しんさつけん》を 出《だ》してください。",
        "exVi": "Hãy xuất trình thẻ khám bệnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-会計",
        "jp": "会計",
        "reading": "かいけい",
        "vi": "thanh toán / tính tiền",
        "ex": "診察《しんさつ》と 検査《けんさ》が 終《お》わってから、一階《いっかい》の 受付《うけつけ》で 会計《かいけい》を します。",
        "exVi": "Khám và xét nghiệm xong thì thanh toán viện phí ở quầy tầng 1.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-yakkyoku",
        "jp": "薬局",
        "reading": "やっきょく",
        "vi": "nhà thuốc",
        "ex": "薬局《やっきょく》で 薬《くすり》を もらいます。",
        "exVi": "Tôi nhận thuốc ở nhà thuốc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-症状",
        "jp": "症状",
        "reading": "しょうじょう",
        "vi": "triệu chứng",
        "ex": "お医者《いしゃ》さんに 症状《しょうじょう》を 説明《せつめい》します。",
        "exVi": "Tôi giải thích triệu chứng cho bác sĩ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-原因",
        "jp": "原因",
        "reading": "げんいん",
        "vi": "nguyên nhân",
        "ex": "検査《けんさ》を して 病気《びょうき》の 原因《げんいん》を 調《しら》べます。",
        "exVi": "Làm xét nghiệm để tìm nguyên nhân bệnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-治療",
        "jp": "治療",
        "reading": "ちりょう",
        "vi": "điều trị / chữa trị",
        "ex": "二週間《にしゅうかん》 病院《びょういん》で 治療《ちりょう》を 受《う》けます。",
        "exVi": "Tôi điều trị ở bệnh viện 2 tuần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-休養",
        "jp": "休養",
        "reading": "きゅうよう",
        "vi": "nghỉ ngơi dưỡng sức",
        "ex": "風邪《かぜ》の ときは しっかり 休養《きゅうよう》します。",
        "exVi": "Khi bị cảm thì nghỉ ngơi dưỡng sức cho kỹ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-食事",
        "jp": "食事",
        "reading": "しょくじ",
        "vi": "bữa ăn / ăn uống",
        "ex": "薬《くすり》は 食事《しょくじ》の 後《あと》で 飲《の》んでください。",
        "exVi": "Hãy uống thuốc sau bữa ăn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-suimin",
        "jp": "睡眠",
        "reading": "すいみん",
        "vi": "giấc ngủ",
        "ex": "睡眠《すいみん》は 大切《たいせつ》です。",
        "exVi": "Giấc ngủ rất quan trọng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-undou",
        "jp": "運動",
        "reading": "うんどう",
        "vi": "vận động / tập thể dục",
        "ex": "運動《うんどう》を しないでください。",
        "exVi": "Đừng vận động (tập thể dục).",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-アレルギー",
        "jp": "アレルギー",
        "reading": "アレルギー",
        "vi": "dị ứng",
        "ex": "卵《たまご》の アレルギーが あります。",
        "exVi": "Tôi bị dị ứng với trứng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-ワクチン",
        "jp": "ワクチン",
        "reading": "ワクチン",
        "vi": "vắc-xin",
        "ex": "冬《ふゆ》の 前《まえ》に インフルエンザの ワクチンを 打《う》ちます。",
        "exVi": "Trước mùa đông tôi đi tiêm vắc-xin cúm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7v-救急車",
        "jp": "救急車",
        "reading": "きゅうきゅうしゃ",
        "vi": "xe cấp cứu",
        "ex": "急《きゅう》に 倒《たお》れたので 救急車《きゅうきゅうしゃ》を 呼《よ》びました。",
        "exVi": "Bị ngất đột ngột nên đã gọi xe cấp cứu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l7-exp-monshinhyou",
        "jp": "問診票",
        "reading": "もんしんひょう",
        "vi": "phiếu khai triệu chứng bệnh",
        "ex": "待合室《まちあいしつ》で 問診票《もんしんひょう》に 症状《しょうじょう》を 書《か》きます。",
        "exVi": "Điền triệu chứng vào phiếu khám ở phòng chờ.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l7-exp-kayumi",
        "jp": "かゆみ",
        "reading": "かゆみ",
        "vi": "cơn ngứa",
        "ex": "腕《うで》に 赤《あか》い ぶつぶつと かゆみが あります。",
        "exVi": "Trên tay bị nổi mẩn đỏ và ngứa.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l7-exp-fukusayou",
        "jp": "副作用",
        "reading": "ふくさよう",
        "vi": "tác dụng phụ của thuốc",
        "ex": "この 薬《くすり》は 眠《ねむ》くなる 副作用《ふくさよう》が あります。",
        "exVi": "Thuốc này có tác dụng phụ gây buồn ngủ.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l7v-exp-1",
        "isExpanded": true,
        "jp": "お薬手帳",
        "reading": "おくすりてちょう",
        "vi": "sổ theo dõi đơn thuốc cá nhân",
        "ex": "薬局《やっきょく》では 保険証《ほけんしょう》と 一緒《いっしょ》に お薬手帳《おくすりてちょう》を 出《だ》します。",
        "exVi": "Ở hiệu thuốc tôi nộp sổ theo dõi thuốc cùng thẻ bảo hiểm.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l7v-exp-2",
        "isExpanded": true,
        "jp": "初診",
        "reading": "しょしん",
        "vi": "khám lần đầu tại cơ sở y tế",
        "ex": "初めて《はじめて》 来《き》た 病院《びょういん》なので 初診《しょしん》の 窓口《まどぐち》へ 行《い》きます。",
        "exVi": "Là lần đầu đến bệnh viện này nên tôi tới quầy tiếp nhận khám mới.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l7v-exp-3",
        "isExpanded": true,
        "jp": "検温",
        "reading": "けんおん",
        "vi": "việc đo thân nhiệt",
        "ex": "受付《うけつけ》で 体温計《たいおんけい》を 借《か》りて 検温《けんおん》しました。",
        "exVi": "Tôi mượn nhiệt kế ở quầy tiếp nhận để đo thân nhiệt.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l7v-exp-4",
        "isExpanded": true,
        "jp": "点滴",
        "reading": "てんてき",
        "vi": "truyền nước / truyền dịch",
        "ex": "水分《すいぶん》が 摂《と》れないので ベッドで 点滴《てんてき》を してもらいました。",
        "exVi": "Không uống nổi nước nên tôi được nằm truyền dịch.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l7v-exp-5",
        "isExpanded": true,
        "jp": "食後",
        "reading": "しょくご",
        "vi": "sau bữa ăn (hướng dẫn uống thuốc)",
        "ex": "この 抗生《こうせい》物質《ぶっしつ》は 1日《いちにち》 3回《さんかい》、毎食後《まいしょくご》に 飲《の》んでください。",
        "exVi": "Kháng sinh này uống ngày 3 lần, mỗi lần sau bữa ăn ạ.",
        "category": "Danh từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l7-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l7v-itai",
        "jp": "痛い",
        "reading": "いたい",
        "vi": "đau",
        "ex": "喉《のど》が 痛《いた》いです。",
        "exVi": "Họng đau.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-痒い",
        "jp": "痒い",
        "reading": "かゆい",
        "vi": "ngứa",
        "ex": "手《て》の 皮膚《ひふ》が 赤《あか》くて 痒《かゆ》いです。",
        "exVi": "Da tay bị đỏ và ngứa.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-熱い",
        "jp": "熱い",
        "reading": "あつい",
        "vi": "nóng rát / sốt cao",
        "ex": "おでこに 手《て》を 当《あ》てると かなり 熱《あつ》いので すぐ 体温《たいおん》を 測《はか》ります。",
        "exVi": "Đặt tay lên trán thấy nóng ran nên tôi đo nhiệt độ ngay.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-寒い",
        "jp": "寒い",
        "reading": "さむい",
        "vi": "Lạnh, rét (thời tiết)",
        "ex": "部屋《へや》は 暖《あたた》かいのに 悪寒《おかん》が して 体《からだ》が 寒《さむ》いです。",
        "exVi": "Phòng ấm nhưng người cứ ớn lạnh rùng mình.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-だるい",
        "jp": "だるい",
        "reading": "だるい",
        "vi": "uể oải / mệt mỏi",
        "ex": "熱《ねつ》が あって 体《からだ》が だるいです。",
        "exVi": "Sốt nên người thấy uể oải.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-苦しい",
        "jp": "苦しい",
        "reading": "くるしい",
        "vi": "khó chịu / khó thở / đau đớn",
        "ex": "息《いき》が 少《すこ》し 苦《くる》しいです。",
        "exVi": "Hơi thở thấy hơi khó chịu.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-眠い",
        "jp": "眠い",
        "reading": "ねむい",
        "vi": "Buồn ngủ",
        "ex": "花粉症《かふんしょう》の 薬《くすり》を 飲《の》むと 昼間《ひるま》でも とても 眠《ねむ》くなります。",
        "exVi": "Uống thuốc dị ứng phấn hoa xong ban ngày cũng buồn ngủ rũ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-元気な",
        "jp": "元気な",
        "reading": "げんき",
        "vi": "Khỏe, năng động",
        "ex": "三日《みっか》 薬《くすり》を 飲《の》んで 休《やす》んだら 元気《げんき》に なりました。",
        "exVi": "Uống thuốc nghỉ ngơi ba ngày thì tôi đã khỏe lại hẳn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l7v-健康な",
        "jp": "健康な",
        "reading": "けんこうな",
        "vi": "khỏe mạnh / tốt cho sức khỏe",
        "ex": "毎年《まいとし》 会社《かいしゃ》で 健康診断《けんこうしんだん》を 受《う》けて 健康《けんこう》を 確《たし》かめます。",
        "exVi": "Mỗi năm tôi đều khám sức khỏe định kỳ để kiểm tra tình trạng cơ thể.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l7v-重い",
        "jp": "重い",
        "reading": "おもい",
        "vi": "nặng",
        "ex": "頭《あたま》が 重《おも》くて ふらふらするので 今日《きょう》は 早退《そうたい》します。",
        "exVi": "Đầu nặng trĩu và chóng mặt nên hôm nay tôi xin về sớm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-軽い",
        "jp": "軽い",
        "reading": "かるい",
        "vi": "nhẹ",
        "ex": "早《はや》めに 病院《びょういん》へ 行《い》ったので 軽《かる》い 風邪《かぜ》だけで 済《す》みました。",
        "exVi": "Nhờ đi khám sớm nên chỉ bị cảm nhẹ thôi.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-強い",
        "jp": "強い",
        "reading": "つよい",
        "vi": "mạnh / dữ dội (cơn đau, thuốc)",
        "ex": "朝《あさ》から お腹《なか》に 強《つよ》い 痛《いた》みが あるので 内科《ないか》を 受診《じゅしん》します。",
        "exVi": "Từ sáng bụng đau quặn dữ dội nên tôi đi khám nội khoa.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-弱い",
        "jp": "弱い",
        "reading": "よわい",
        "vi": "yếu",
        "ex": "胃《い》が 弱《よわ》い 人《ひと》には 胃薬《いぐすり》を 一緒《いっしょ》に 出《だ》してくれます。",
        "exVi": "Với người dạ dày yếu bác sĩ sẽ kê thêm thuốc bảo vệ dạ dày.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l7v-大切な",
        "jp": "大切な",
        "reading": "たいせつな",
        "vi": "quan trọng",
        "ex": "健康《けんこう》保険証《ほけんしょう》と お薬手帳《くすりてちょう》は 大切《たいせつ》なので 必《かなら》ず 持《も》ちます。",
        "exVi": "Thẻ bảo hiểm y tế và sổ thuốc rất quan trọng nên tôi luôn mang theo.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l7v-必要な",
        "jp": "必要な",
        "reading": "ひつよう",
        "vi": "cần thiết / sự cần thiết",
        "ex": "手術《しゅじゅつ》や 入院《にゅういん》には 家族《かぞく》の 同意書《どういしょ》が 必要《ひつよう》です。",
        "exVi": "Phẫu thuật hoặc nhập viện thì cần có giấy đồng ý của gia đình.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l7v-安全な",
        "jp": "安全な",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "副作用《ふくさよう》が 少《すく》なくて 安全《あんぜん》な 薬《くすり》を 薬剤師《やくざいし》さんに 選《えら》んでもらいました。",
        "exVi": "Dược sĩ chọn giúp tôi loại thuốc an toàn, ít tác dụng phụ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l7v-危険な",
        "jp": "危険な",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "高熱《こうねつ》が 何日《なんにち》も 続《つづ》くのは 危険《きけん》ですから すぐ 病院《びょういん》へ 行《い》きましょう。",
        "exVi": "Sốt cao kéo dài nhiều ngày rất nguy hiểm nên hãy đi bệnh viện ngay.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      }
    ]
  },
  {
    "id": "l7-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l7v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "熱《ねつ》と 咳《せき》が 出《で》たら 我慢《がまん》せず すぐ クリニックに 電話《でんわ》します。",
        "exVi": "Nếu bị sốt và ho thì đừng cố chịu mà hãy gọi phòng khám ngay.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "喉《のど》の 痛《いた》みは もう だいぶ 良《よ》くなりました。",
        "exVi": "Cơn đau họng giờ đã đỡ hơn nhiều rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "熱《ねつ》は 下《さ》がりましたが、咳《せき》が まだ 止《と》まりません。",
        "exVi": "Hết sốt rồi nhưng ho vẫn chưa dứt.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "季節《きせつ》の 変《か》わり目《め》には 時々《ときどき》、偏頭痛《へんずつう》が 起《お》きます。",
        "exVi": "Vào lúc giao mùa thỉnh thoảng tôi bị đau nửa đầu.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "もらった 薬《くすり》は 毎日《まいにち》 朝《あさ》・昼《ひる》・晩《ばん》の 食後《しょくご》に 飲《の》みます。",
        "exVi": "Thuốc được kê tôi uống hàng ngày sau bữa sáng, trưa, tối.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / kỹ",
        "ex": "診察室《しんさつしつ》で 先生《せんせい》の 説明《せつめい》を よく 聞《き》いて 質問《しつもん》します。",
        "exVi": "Trong phòng khám tôi nghe kỹ giải thích của bác sĩ rồi hỏi lại.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "注射《ちゅうしゃ》の ときに 少《すこ》し チクッと しますが すぐ 終《お》わります。",
        "exVi": "Lúc tiêm hơi nhói một chút nhưng xong ngay thôi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "発熱《はつねつ》の ときは 脱水《だっすい》しないように 水分《すいぶん》を たくさん 摂《と》ります。",
        "exVi": "Khi bị sốt thì uống thật nhiều nước để tránh mất nước.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "点滴《てんてき》が 終《お》わった 後《あと》は 待合室《まちあいしつ》で ゆっくり 休《やす》んでください。",
        "exVi": "Truyền dịch xong xin hãy nghỉ ngơi từ từ ở phòng chờ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l7v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "今夜《こんや》は 無理《むり》を せず 早《はや》く 布団《ふとん》に 入《はい》って 寝《ね》ます。",
        "exVi": "Tối nay đừng cố quá mà hãy vào chăn đi ngủ sớm.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l7-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l7v-熱があります",
        "jp": "熱があります",
        "reading": "ねつがあります",
        "vi": "tôi bị sốt",
        "ex": "昨日《きのう》から 三十八度《さんじゅうはちど》の 熱《ねつ》が あります。",
        "exVi": "Từ hôm qua tôi bị sốt 38 độ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-頭が痛いです",
        "jp": "頭が痛いです",
        "reading": "あたまがいたいです",
        "vi": "tôi bị đau đầu",
        "ex": "朝《あさ》 起《お》きたら 頭《あたま》が 痛《いた》いです。",
        "exVi": "Sáng dậy thấy đầu đau nhức.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-お腹が痛いです",
        "jp": "お腹が痛いです",
        "reading": "おなかがいたいです",
        "vi": "tôi bị đau bụng",
        "ex": "お医者《いしゃ》さん、お腹《なか》が 痛《いた》いです。",
        "exVi": "Bác sĩ ơi, tôi bị đau bụng.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-咳が止まりません",
        "jp": "咳が止まりません",
        "reading": "せきがとまりません",
        "vi": "tôi ho không ngừng",
        "ex": "夜《よる》になると 咳《せき》が 止《と》まりません。",
        "exVi": "Cứ đến tối là ho không dứt.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-薬をください",
        "jp": "薬をください",
        "reading": "くすりをください",
        "vi": "làm ơn bán/cho tôi thuốc",
        "ex": "熱《ねつ》と 咳《せき》の 薬《くすり》を ください。",
        "exVi": "Cho tôi thuốc hạ sốt và trị ho.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-保険証を忘れました",
        "jp": "保険証を忘れました",
        "reading": "ほけんしょうをわすれました",
        "vi": "tôi quên mang thẻ bảo hiểm rồi",
        "ex": "すみません、今日《きょう》 保険証《ほけんしょう》を 忘《わす》れました。",
        "exVi": "Xin lỗi, hôm nay tôi quên thẻ bảo hiểm rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-予約したいです",
        "jp": "予約したいです",
        "reading": "よやくしたいです",
        "vi": "tôi muốn đặt lịch khám",
        "ex": "明日《あした》の 午前十時《ごぜんじゅうじ》に 内科《ないか》を 予約《よやく》したいです。",
        "exVi": "Tôi muốn đặt lịch khám khoa nội vào 10 giờ sáng mai.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-救急車を呼んでください",
        "jp": "救急車を呼んでください",
        "reading": "きゅうきゅうしゃをよんでください",
        "vi": "làm ơn gọi xe cấp cứu giúp",
        "ex": "大変《たいへん》です、救急車《きゅうきゅうしゃ》を 呼《よ》んでください。",
        "exVi": "Nguy rồi, làm ơn gọi xe cấp cứu giúp!",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-痛くて眠れません",
        "jp": "痛くて眠れません",
        "reading": "いたくてねむれません",
        "vi": "đau quá không ngủ được",
        "ex": "歯《は》が 痛《いた》くて 眠《ねむ》れません。",
        "exVi": "Đau răng quá nên không ngủ được.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l7v-どうしましたか",
        "jp": "どうしましたか",
        "reading": "どうしましたか",
        "vi": "bạn bị làm sao thế",
        "ex": "「今日《きょう》は どうしましたか。」",
        "exVi": "Bác sĩ hỏi: Hôm nay anh/chị bị sao thế?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l7v-いつからですか",
        "jp": "いつからですか",
        "reading": "いつからですか",
        "vi": "bị từ bao giờ vậy",
        "ex": "「その 症状《しょうじょう》は いつからですか。」",
        "exVi": "Triệu chứng đó bị từ bao giờ vậy?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l7v-口を開けてください",
        "jp": "口を開けてください",
        "reading": "くちをあけてください",
        "vi": "xin hãy há miệng ra",
        "ex": "「喉《のど》を 見《み》ますから、口《くち》を 開《あ》けてください。」",
        "exVi": "Tôi xem họng nhé, xin há miệng ra.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l7v-薬を飲んでください",
        "jp": "薬を飲んでください",
        "reading": "くすりをのんでください",
        "vi": "hãy uống thuốc đầy đủ",
        "ex": "「食後《しょくご》に この 薬《くすり》を 飲《の》んでください。」",
        "exVi": "Hãy uống thuốc này sau khi ăn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l7v-ゆっくり休んでください",
        "jp": "ゆっくり休んでください",
        "reading": "ゆっくりやすんでください",
        "vi": "hãy nghỉ ngơi cho khỏe",
        "ex": "「今日《きょう》は うちへ 帰《かえ》って ゆっくり 休《やす》んでください。」",
        "exVi": "Hôm nay về nhà nghỉ ngơi cho thoải mái nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l7v-odaijini",
        "jp": "お大事に",
        "reading": "おだいじに",
        "vi": "chúc mau khỏe (câu nói khi chia tay người ốm)",
        "ex": "薬局《やっきょく》の 薬剤師《やくざいし》さんが 帰《かえ》り際《ぎわ》に「お大事《だいじ》に」と 言《い》ってくれました。",
        "exVi": "Dược sĩ ở hiệu thuốc lúc ra về dặn ‘Chúc bạn mau khỏe nhé’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l7-exp-phr-1",
        "jp": "保険証をお持ちですか",
        "reading": "ほけんしょうをおもちですか",
        "vi": "Quý khách có mang thẻ bảo hiểm không ạ?",
        "ex": "初診《しょしん》ですね。保険証《ほけんしょう》を お持《も》ちですか。",
        "exVi": "Bạn khám lần đầu nhỉ. Bạn có mang thẻ bảo hiểm không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l7-exp-phr-2",
        "jp": "食後に飲んでください",
        "reading": "しょくごにのんでください",
        "vi": "Hãy uống sau bữa ăn.",
        "ex": "この 薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》んでください。",
        "exVi": "Thuốc này ngày 3 lần, hãy uống sau bữa ăn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l7-exp-phr-3",
        "jp": "昨日から喉が痛くて熱があります",
        "reading": "きのうからのどがいたくてねつがあります",
        "vi": "Từ hôm qua tôi bị đau họng và sốt.",
        "ex": "先生《せんせい》、昨日《きのう》から 喉《のど》が 痛《いた》くて 熱《ねつ》が あります。",
        "exVi": "Bác sĩ ơi, từ hôm qua tôi đau họng và bị sốt.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l7v-exp-6",
        "isExpanded": true,
        "jp": "昨日から熱があります",
        "reading": "きのうからねつがあります",
        "vi": "Tôi bị sốt từ hôm qua ạ",
        "ex": "先生《せんせい》に「昨日《きのう》から 38度《さんじゅうはちど》の 熱《ねつ》が あります」と 伝《つた》えます。",
        "exVi": "Tôi báo với bác sĩ ‘Từ hôm qua cháu bị sốt 38 độ ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l7v-exp-7",
        "isExpanded": true,
        "jp": "薬のアレルギーはありません",
        "reading": "くすりのアレルギーはありません",
        "vi": "Tôi không bị dị ứng thuốc ạ",
        "ex": "問診《もんしん》で「今《いま》まで 薬《くすり》の アレルギーは ありません」と 答え《こたえ》ます。",
        "exVi": "Khi bác sĩ hỏi bệnh tôi đáp ‘Từ trước tới nay cháu không dị ứng thuốc ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l7-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l7v-karada",
        "jp": "体",
        "reading": "からだ",
        "vi": "cơ thể",
        "ex": "体《からだ》が 痛《いた》いです。",
        "exVi": "Cơ thể đau nhức.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-atama",
        "jp": "頭",
        "reading": "あたま",
        "vi": "đầu",
        "ex": "頭《あたま》が 痛《いた》いです。",
        "exVi": "Tôi đau đầu.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-ha",
        "jp": "歯",
        "reading": "は",
        "vi": "răng",
        "ex": "歯《は》が 痛《いた》いです。",
        "exVi": "Tôi đau răng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-kayui",
        "jp": "かゆい",
        "reading": "かゆい",
        "vi": "ngứa",
        "ex": "目《め》が かゆいです。",
        "exVi": "Mắt ngứa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-hakike",
        "jp": "吐き気",
        "reading": "はきけ",
        "vi": "buồn nôn",
        "ex": "吐《は》き気《け》が あります。",
        "exVi": "Tôi thấy buồn nôn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-memai",
        "jp": "めまい",
        "reading": "めまい",
        "vi": "chóng mặt",
        "ex": "めまいが します。",
        "exVi": "Tôi bị chóng mặt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-shinsatsushitsu",
        "jp": "診察室",
        "reading": "しんさつしつ",
        "vi": "phòng khám",
        "ex": "診察室《しんさつしつ》は あそこです。",
        "exVi": "Phòng khám ở đằng kia.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-machiaishitsu",
        "jp": "待合室",
        "reading": "まちあいしつ",
        "vi": "phòng chờ",
        "ex": "待合室《まちあいしつ》で 待《ま》ちます。",
        "exVi": "Tôi chờ ở phòng chờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-chuusha",
        "jp": "注射",
        "reading": "ちゅうしゃ",
        "vi": "tiêm / mũi tiêm",
        "ex": "注射《ちゅうしゃ》を します。",
        "exVi": "Tôi tiêm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-taionkei",
        "jp": "体温計",
        "reading": "たいおんけい",
        "vi": "nhiệt kế",
        "ex": "体温計《たいおんけい》で 熱《ねつ》を 測《はか》ります。",
        "exVi": "Tôi đo nhiệt độ bằng nhiệt kế.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-masuku",
        "jp": "マスク",
        "reading": "マスク",
        "vi": "khẩu trang",
        "ex": "病院《びょういん》で マスクを してください。",
        "exVi": "Hãy đeo khẩu trang ở bệnh viện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-houtai",
        "jp": "包帯",
        "reading": "ほうたい",
        "vi": "băng gạc",
        "ex": "怪我《けが》に 包帯《ほうたい》を します。",
        "exVi": "Tôi băng gạc vào vết thương.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-bansoukou",
        "jp": "絆創膏",
        "reading": "ばんそうこう",
        "vi": "băng cá nhân",
        "ex": "絆創膏《ばんそうこう》を ください。",
        "exVi": "Cho tôi băng cá nhân.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-ansei",
        "jp": "安静",
        "reading": "あんせい",
        "vi": "nghỉ ngơi tĩnh dưỡng (nằm yên, không gắng sức)",
        "ex": "安静《あんせい》に してください。",
        "exVi": "Hãy nghỉ ngơi tĩnh dưỡng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-muri",
        "jp": "無理",
        "reading": "むり",
        "vi": "quá sức / cố quá",
        "ex": "無理《むり》を しないでください。",
        "exVi": "Đừng cố quá sức.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-suibun",
        "jp": "水分",
        "reading": "すいぶん",
        "vi": "nước / chất lỏng (cho cơ thể)",
        "ex": "水分《すいぶん》を 飲《の》んでください。",
        "exVi": "Hãy uống nước (bổ sung chất lỏng).",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-shokuyoku",
        "jp": "食欲",
        "reading": "しょくよく",
        "vi": "cảm giác thèm ăn",
        "ex": "食欲《しょくよく》が ありません。",
        "exVi": "Tôi không thấy thèm ăn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-ofuro",
        "jp": "お風呂",
        "reading": "おふろ",
        "vi": "bồn tắm / việc tắm bồn",
        "ex": "お風呂《ふろ》に 入《はい》ってもいいですか。",
        "exVi": "Tôi tắm bồn có được không?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-shawaa",
        "jp": "シャワー",
        "reading": "シャワー",
        "vi": "vòi sen / tắm sen",
        "ex": "シャワーは いいですよ。",
        "exVi": "Tắm sen thì được.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l7v-gaishutsu",
        "jp": "外出",
        "reading": "がいしゅつ",
        "vi": "việc ra ngoài",
        "ex": "外出《がいしゅつ》は しない 方《ほう》が いいです。",
        "exVi": "Không nên ra ngoài.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l7vb-痛む",
    "jp": "痛む",
    "reading": "いたむ",
    "group": "I",
    "vi": "đau / nhức",
    "masu": "痛みます",
    "te": "痛んで",
    "particle": "[Bộ phận] が 痛む",
    "structure": "[Chỗ nào] が 痛みます",
    "usage": "Dùng để mô tả bộ phận cơ thể bị đau âm ỉ hay nhức (trang trọng hơn 痛い).",
    "ex": "昨日《きのう》から 喉《のど》と 頭《あたま》が 痛《いた》みます。",
    "exVi": "Từ hôm qua họng và đầu tôi bị đau nhức.",
    "useCases": [
      {
        "label": "Kể triệu chứng với bác sĩ",
        "phrase": "胸が痛む",
        "meaning": "Mô tả vị trí đang bị đau.",
        "ex": "深《ふか》く 息《いき》を 吸《す》うと 胸《むね》の あたりが 痛《いた》みます。",
        "exVi": "Hít sâu thì vùng ngực bị đau."
      },
      {
        "label": "Đau răng / đau bụng",
        "phrase": "歯が痛む",
        "meaning": "Đau nhức kéo dài cần đi khám.",
        "ex": "冷《つめ》たい 水《みず》を 飲《の》むと 奥歯《おくば》が 痛《いた》みます。",
        "exVi": "Uống nước lạnh là răng hàm bị nhức."
      },
      {
        "label": "Đau khi vận động",
        "phrase": "足が痛む",
        "meaning": "Đau khớp hoặc bắp chân do đi nhiều.",
        "ex": "たくさん 歩《ある》いたせいで 足《あし》が 痛《いた》みます。",
        "exVi": "Do đi bộ nhiều nên chân bị đau."
      }
    ]
  },
  {
    "id": "l7vb-咳をする",
    "jp": "咳をする",
    "reading": "せきをする",
    "group": "III",
    "vi": "ho",
    "masu": "咳をします",
    "te": "咳をして",
    "particle": "咳《せき》を する / 咳《せき》が 出《で》る",
    "structure": "よく 咳をします",
    "usage": "Hành động ho (có thể nói 咳が出る cho phản xạ tự nhiên).",
    "ex": "風邪《かぜ》を ひいて 昨日《きのう》から ずっと 咳《せき》を しています。",
    "exVi": "Tôi bị cảm nên từ hôm qua cứ ho suốt.",
    "useCases": [
      {
        "label": "Kể triệu chứng ho",
        "phrase": "夜中に咳をする",
        "meaning": "Nói với bác sĩ tần suất ho.",
        "ex": "夜《よる》 寝《ね》る とき よく 咳《せき》を して 眠《ねむ》れません。",
        "exVi": "Ban đêm lúc ngủ hay ho nên không ngủ được."
      },
      {
        "label": "Đeo khẩu trang khi ho",
        "phrase": "マスクをして咳をする",
        "meaning": "Phép lịch sự tránh lây bệnh nơi công cộng.",
        "ex": "咳《せき》を する ときは マスクを 着《つ》けたほうがいいです。",
        "exVi": "Khi bị ho thì nên đeo khẩu trang."
      },
      {
        "label": "Hỏi tình trạng ho của bệnh nhân",
        "phrase": "いつから咳をしていますか",
        "meaning": "Bác sĩ hỏi mốc thời gian phát bệnh.",
        "ex": "「三日《みっか》 前《まえ》から ひどい 咳《せき》を しています。」",
        "exVi": "Tôi bị ho nặng từ 3 ngày trước ạ."
      }
    ]
  },
  {
    "id": "l7vb-熱が出る",
    "jp": "熱が出る",
    "reading": "ねつがでる",
    "group": "II",
    "vi": "lên cơn sốt / bị sốt",
    "masu": "熱が出ます",
    "te": "熱が出て",
    "particle": "[Số độ] の 熱が出る",
    "structure": "高い 熱が出ます",
    "usage": "Cụm động từ tự nhiên chỉ thân nhiệt tăng cao.",
    "ex": "今朝《けさ》、三十八度《さんじゅうはちど》の 熱《ねつ》が 出《で》ました。",
    "exVi": "Sáng nay tôi bị sốt 38 độ.",
    "useCases": [
      {
        "label": "Báo xin nghỉ vì sốt",
        "phrase": "急に熱が出た",
        "meaning": "Nhắn thầy cô hoặc quản lý khi đổ bệnh.",
        "ex": "すみません、夜中《よなか》に 熱《ねつ》が 出《で》たので 今日《きょう》は 休《やす》みます。",
        "exVi": "Xin lỗi, nửa đêm tôi bị sốt nên hôm nay xin nghỉ."
      },
      {
        "label": "Khai triệu chứng ở bệnh viện",
        "phrase": "高い熱が出ている",
        "meaning": "Nói với y tá ở quầy tiếp nhận.",
        "ex": "昨日《きのう》の 夕方《ゆうがた》から 高《たか》い 熱《ねつ》が 出《で》ています。",
        "exVi": "Từ chiều hôm qua tôi bị sốt cao."
      },
      {
        "label": "Uống thuốc hạ sốt",
        "phrase": "熱が出たら薬を飲む",
        "meaning": "Làm theo hướng dẫn điều trị.",
        "ex": "熱《ねつ》が 出《で》たら この 薬《くすり》を 飲《の》んで 休《やす》んでください。",
        "exVi": "Nếu bị sốt hãy uống thuốc này rồi nghỉ ngơi."
      }
    ]
  },
  {
    "id": "l7vb-診察する",
    "jp": "診察する",
    "reading": "しんさつする",
    "group": "III",
    "vi": "khám bệnh (bác sĩ)",
    "masu": "診察します",
    "te": "診察して",
    "particle": "[Bệnh nhân] を 診察する",
    "structure": "先生が [Bệnh nhân] を 診察します",
    "usage": "Bác sĩ kiểm tra sức khỏe, nghe tim phổi cho bệnh nhân.",
    "ex": "お医者《いしゃ》さんが 患者《かんじゃ》の 喉《のど》と 胸《むね》を 診察《しんさつ》します。",
    "exVi": "Bác sĩ khám họng và ngực cho bệnh nhân.",
    "useCases": [
      {
        "label": "Vào phòng khám gặp bác sĩ",
        "phrase": "診察室で診察する",
        "meaning": "Bác sĩ thực hiện quy trình khám.",
        "ex": "番号《ばんごう》を 呼《よ》ばれて、やっと 診察《しんさつ》してもらいました。",
        "exVi": "Được gọi số và cuối cùng tôi cũng được bác sĩ khám."
      },
      {
        "label": "Hỏi giờ khám của bệnh viện",
        "phrase": "何時から診察しますか",
        "meaning": "Kiểm tra khung giờ làm việc phòng khám.",
        "ex": "この 病院《びょういん》は 午前《ごぜん》 九時《くじ》から 診察《しんさつ》します。",
        "exVi": "Bệnh viện này bắt đầu khám từ 9 giờ sáng."
      },
      {
        "label": "Khám kỹ sau xét nghiệm",
        "phrase": "検査の後で診察する",
        "meaning": "Bác sĩ đọc kết quả rồi khám kết luận.",
        "ex": "レントゲンの 結果《けっか》を 見《み》てから もう一度《いちど》 診察《しんさつ》します。",
        "exVi": "Xem kết quả X-quang xong bác sĩ sẽ khám lại."
      }
    ]
  },
  {
    "id": "l7vb-kensasuru",
    "jp": "検査する",
    "reading": "けんさする",
    "group": "III",
    "vi": "xét nghiệm / kiểm tra y tế",
    "masu": "検査します",
    "te": "検査して",
    "particle": "[Máu / phổi / máy] を 検査する",
    "structure": "[Cái gì] を 検査します",
    "usage": "Làm xét nghiệm máu, nước tiểu hoặc kiểm tra kỹ thuật.",
    "ex": "熱《ねつ》が 続《つづ》くので 病院《びょういん》で 血液《けつえき》を 検査《けんさ》しました。",
    "exVi": "Vì sốt kéo dài nên tôi đã xét nghiệm máu ở bệnh viện.",
    "useCases": [
      {
        "label": "Xét nghiệm tìm nguyên nhân",
        "phrase": "インフルエンザを検査する",
        "meaning": "Kiểm tra xem có mắc bệnh truyền nhiễm không.",
        "ex": "鼻《はな》の 奥《おく》を 検査《けんさ》して インフルエンザかどうか 調《しら》べます。",
        "exVi": "Kiểm tra mũi để xem có bị cúm không."
      },
      {
        "label": "Khám sức khỏe định kỳ",
        "phrase": "体を検査する",
        "meaning": "Kiểm tra tổng quát hằng năm ở trường/công ty.",
        "ex": "四月《しがつ》に 学校《がっこう》で 健康《けんこう》の 検査《けんさ》が あります。",
        "exVi": "Tháng 4 ở trường có buổi khám sức khỏe."
      },
      {
        "label": "Kiểm tra hành lý / thiết bị",
        "phrase": "荷物を検査する",
        "meaning": "Kiểm tra an ninh ở sân bay hoặc nơi làm.",
        "ex": "空港《くうこう》の 入口《いりぐち》で 手荷物《てにもつ》を 検査《けんさ》します。",
        "exVi": "Kiểm tra hành lý xách tay ở cổng sân bay."
      }
    ]
  },
  {
    "id": "l7vb-naoru",
    "jp": "治る",
    "reading": "なおる",
    "group": "I",
    "vi": "khỏi bệnh / lành",
    "masu": "治ります",
    "te": "治って",
    "particle": "[Bệnh / vết thương] が 治る",
    "structure": "[Bệnh] が 治りました",
    "usage": "Tự động từ (đi với が): bệnh tình hoặc vết thương tự khỏi/lành.",
    "ex": "薬《くすり》を 飲《の》んで ゆっくり 休《やす》んだら 風邪《かぜ》が 治《なお》りました。",
    "exVi": "Uống thuốc và nghỉ ngơi kỹ nên tôi đã khỏi cảm.",
    "useCases": [
      {
        "label": "Hỏi bao lâu thì khỏi",
        "phrase": "いつ治りますか",
        "meaning": "Hỏi bác sĩ về thời gian hồi phục.",
        "ex": "この 怪我《けが》は 一週間《いっしゅうかん》ぐらいで 治《なお》りますか。",
        "exVi": "Vết thương này khoảng 1 tuần có lành không ạ?"
      },
      {
        "label": "Khỏi bệnh đi học lại",
        "phrase": "病気が治る",
        "meaning": "Báo tin đã khỏe hẳn để đi học/đi làm.",
        "ex": "もう 熱《ねつ》も 下《さ》がって すっかり 治《なお》りました。",
        "exVi": "Hết sốt và khỏi hẳn rồi ạ."
      },
      {
        "label": "Đồ hỏng được sửa xong (直る)",
        "phrase": "故障が治る",
        "meaning": "Lưu ý chữ Kanji 治る dùng cho bệnh, 直る dùng cho đồ vật.",
        "ex": "歯《は》の 痛《いた》みが やっと 治《なお》りました。",
        "exVi": "Cơn đau răng cuối cùng cũng đã hết."
      }
    ]
  },
  {
    "id": "l7vb-治す",
    "jp": "治す",
    "reading": "なおす",
    "group": "I",
    "vi": "chữa khỏi / điều trị",
    "masu": "治します",
    "te": "治して",
    "particle": "[Bệnh] を 治す",
    "structure": "[Bệnh] を 治します",
    "usage": "Tha động từ (đi với を): bác sĩ chữa bệnh hoặc bản thân tự điều trị cho khỏi.",
    "ex": "早《はや》く 風邪《かぜ》を 治《なお》すために よく 寝《ね》ます。",
    "exVi": "Tôi ngủ nhiều để mau khỏi cảm.",
    "useCases": [
      {
        "label": "Bác sĩ chữa bệnh",
        "phrase": "患者を治す",
        "meaning": "Chỉ hành động điều trị của thầy thuốc.",
        "ex": "優《やさ》しい お医者《いしゃ》さんが 病気《びょういん》でなく 病気《びょうき》を 治《なお》してくれます。",
        "exVi": "Bác sĩ tận tình chữa khỏi bệnh."
      },
      {
        "label": "Nghỉ ngơi để tự khỏi",
        "phrase": "しっかり治す",
        "meaning": "Tập trung hồi phục sức khỏe trước khi đi làm.",
        "ex": "アルバイトに 戻《もど》る 前《まえ》に 体調《たいちょう》を 治《なお》してください。",
        "exVi": "Hãy chữa khỏi hẳn rồi mới quay lại làm thêm."
      },
      {
        "label": "Chữa khỏi thói quen/bệnh mãn tính",
        "phrase": "虫歯を治す",
        "meaning": "Đi nha sĩ hoặc phòng khám điều trị dứt điểm.",
        "ex": "痛《いた》くならないうちに 虫歯《むしば》を 治《なお》したほうがいいです。",
        "exVi": "Nên chữa sâu răng trước khi nó đau nhức."
      }
    ]
  },
  {
    "id": "l7vb-飲む",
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
    "id": "l7vb-yasumu",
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
    "id": "l7vb-nyuuinsuru",
    "jp": "入院する",
    "reading": "にゅういんする",
    "group": "III",
    "vi": "nhập viện",
    "masu": "入院します",
    "te": "入院して",
    "particle": "[Bệnh viện] に 入院する",
    "structure": "[Bệnh viện] に 入院します",
    "usage": "Ở lại bệnh viện để điều trị hoặc phẫu thuật.",
    "ex": "手術《しゅじゅつ》の ため 明日《あした》から 一週間《いっしゅうかん》 入院《にゅういん》します。",
    "exVi": "Để phẫu thuật nên từ mai tôi phải nhập viện 1 tuần.",
    "useCases": [
      {
        "label": "Nhập viện điều trị",
        "phrase": "病院に入院する",
        "meaning": "Bắt đầu thời gian nằm viện.",
        "ex": "交通事故《こうつうじこ》で 怪我《けが》をして 病院《びょういん》に 入院《にゅういん》しました。",
        "exVi": "Bị thương do tai nạn giao thông nên phải nhập viện."
      },
      {
        "label": "Đi thăm người nằm viện",
        "phrase": "お見舞いに行く",
        "meaning": "Bạn bè nằm viện nên đến hỏi thăm.",
        "ex": "入院《にゅういん》して いる 友達《ともだち》に 果物《くだもの》を 持《も》って 行《い》きました。",
        "exVi": "Tôi mang trái cây đến thăm bạn đang nằm viện."
      },
      {
        "label": "Làm thủ tục nhập viện",
        "phrase": "入院の手続きをする",
        "meaning": "Ký giấy tờ và nộp thẻ bảo hiểm.",
        "ex": "受付《うけつけ》で 入院《にゅういん》に 必要《ひつよう》な 書類《しょるい》を 書《か》きます。",
        "exVi": "Điền giấy tờ cần thiết để nhập viện ở quầy tiếp nhận."
      }
    ]
  },
  {
    "id": "l7vb-退院する",
    "jp": "退院する",
    "reading": "たいいんする",
    "group": "III",
    "vi": "xuất viện",
    "masu": "退院します",
    "te": "退院して",
    "particle": "[Bệnh viện] を 退院する",
    "structure": "[Bệnh viện] を 退院します",
    "usage": "Khỏi bệnh và rời bệnh viện trở về nhà (ngược với 入院する).",
    "ex": "体調《たいちょう》が 良《よ》くなったので 明日《あした》 病院《びょういん》を 退院《たいいん》します。",
    "exVi": "Sức khỏe đã tốt lên nên ngày mai tôi được xuất viện.",
    "useCases": [
      {
        "label": "Được bác sĩ cho ra viện",
        "phrase": "無事退院する",
        "meaning": "Hoàn thành đợt điều trị nội trú.",
        "ex": "手術《しゅじゅつ》が 成功《せいこう》して 先週《せんしゅう》 無事《ぶじ》に 退院《たいいん》しました。",
        "exVi": "Ca phẫu thuật thành công nên tuần trước tôi đã xuất viện an toàn."
      },
      {
        "label": "Thanh toán viện phí khi ra viện",
        "phrase": "退院の会計をする",
        "meaning": "Đóng tiền viện phí ở quầy kế toán.",
        "ex": "退院《たいいん》する 日《ひ》に 一階《いっかい》の 会計《かいけい》で 料金《りょうきん》を 払《はら》います。",
        "exVi": "Ngày xuất viện trả tiền tại quầy kế toán tầng 1."
      },
      {
        "label": "Chú ý sau khi xuất viện",
        "phrase": "退院後の生活",
        "meaning": "Giữ gìn sức khỏe theo lời dặn bác sĩ.",
        "ex": "退院《たいいん》して からも しばらく 無理《むり》を しないでください。",
        "exVi": "Sau khi xuất viện cũng đừng làm việc quá sức trong thời gian đầu."
      }
    ]
  },
  {
    "id": "l7vb-yoyakusuru",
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
    "id": "l7vb-待つ",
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
    "id": "l7vb-呼ぶ",
    "jp": "呼ぶ",
    "reading": "よぶ",
    "group": "I",
    "vi": "gọi",
    "masu": "呼びます",
    "te": "呼んで",
    "particle": "[Xe / người] を 呼ぶ",
    "structure": "[Cái gì / ai] を 呼びます",
    "usage": "Gọi tên, gọi taxi/xe cấp cứu hoặc mời ai đến. Nhóm I đuôi ぶ → んで: よんで.",
    "ex": "急病《きゅうびょう》の ため すぐ 救急車《きゅうきゅうしゃ》を 呼《よ》びました。",
    "exVi": "Vì bệnh đột ngột nên đã gọi xe cấp cứu ngay.",
    "useCases": [
      {
        "label": "Gọi xe cấp cứu / taxi",
        "phrase": "タクシーを呼ぶ",
        "meaning": "Gọi xe đến đón khi cần gấp.",
        "ex": "荷物《にもつ》が 多《おお》いので アプリで タクシーを 呼《よ》びます。",
        "exVi": "Vì hành lý nhiều nên tôi gọi taxi qua ứng dụng."
      },
      {
        "label": "Chờ gọi tên ở bệnh viện",
        "phrase": "名前を呼ばれる",
        "meaning": "Dạng bị động khi được y tá/nhân viên gọi.",
        "ex": "待合室《まちあいしつ》で 名前《なまえ》を 呼《よ》ばれるまで 座《すわ》って 待《ま》ちます。",
        "exVi": "Ngồi chờ ở phòng đợi đến khi được gọi tên."
      },
      {
        "label": "Mời bạn đến nhà chơi",
        "phrase": "友達を呼ぶ",
        "meaning": "Rủ bạn bè tới nhà ăn cơm hoặc dự tiệc.",
        "ex": "週末《しゅうまつ》に 新《あたら》しい アパートへ 友達《ともだち》を 呼《よ》びます。",
        "exVi": "Cuối tuần tôi mời bạn tới căn hộ mới chơi."
      }
    ]
  },
  {
    "id": "l7vb-運ぶ",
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
    "id": "l7vb-hakaru",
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
    "id": "l7vb-聞く",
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
    "id": "l7vb-答える",
    "jp": "答える",
    "reading": "こたえる",
    "group": "II",
    "vi": "trả lời / đáp lại",
    "masu": "答えます",
    "te": "答えて",
    "particle": "[Câu hỏi] に 答える",
    "structure": "[Câu hỏi] に 答えます",
    "usage": "Câu hỏi hoặc người hỏi đi với trợ từ に (không dùng を).",
    "ex": "先生《せんせい》の 質問《しつもん》に 日本語《にほんご》で 答《こた》えます。",
    "exVi": "Tôi trả lời câu hỏi của cô giáo bằng tiếng Nhật.",
    "useCases": [
      {
        "label": "Trả lời câu hỏi bác sĩ/khảo sát",
        "phrase": "質問に答える",
        "meaning": "Trả lời bảng hỏi hoặc phỏng vấn.",
        "ex": "問診票《もんしんひょう》の 項目《こうもく》に 順番《じゅんばん》に 答《こた》えて 書《か》きます。",
        "exVi": "Trả lời lần lượt các mục trong phiếu khai bệnh."
      },
      {
        "label": "Trả lời phỏng vấn làm thêm",
        "phrase": "面接で答える",
        "meaning": "Nói rõ ràng nguyện vọng và lịch làm.",
        "ex": "面接《めんせつ》では 笑顔《えがお》で はっきり 答《こた》えたほうがいいです。",
        "exVi": "Khi phỏng vấn nên mỉm cười và trả lời rõ ràng."
      },
      {
        "label": "Trả lời tin nhắn / email",
        "phrase": "メールに答える",
        "meaning": "Phản hồi thông tin nhận được.",
        "ex": "友達《ともだち》からの 相談《そうだん》に 丁寧《ていねい》に 答《こた》えました。",
        "exVi": "Tôi đã trả lời cẩn thận lời nhờ tư vấn của bạn."
      }
    ]
  },
  {
    "id": "l7vb-説明する",
    "jp": "説明する",
    "reading": "せつめいする",
    "group": "III",
    "vi": "giải thích / thuyết minh",
    "masu": "説明します",
    "te": "説明して",
    "particle": "[Ai] に [Nội dung] を 説明する",
    "structure": "[Cái gì] を 説明します",
    "usage": "Giải thích rõ ràng lý do, triệu chứng hoặc cách làm cho người khác.",
    "ex": "お医者《いしゃ》さんに 昨日《きのう》からの 症状《しょうじょう》を 説明《せつめい》します。",
    "exVi": "Tôi giải thích cho bác sĩ các triệu chứng từ hôm qua.",
    "useCases": [
      {
        "label": "Mô tả triệu chứng / lý do",
        "phrase": "理由を説明する",
        "meaning": "Trình bày rõ nguyên nhân tình huống.",
        "ex": "遅刻《ちこく》した 理由《りゆう》を 店長《てんちょう》に しっかり 説明《せつめい》しました。",
        "exVi": "Tôi đã giải thích rõ lý do đến muộn với cửa hàng trưởng."
      },
      {
        "label": "Nghe hướng dẫn công việc",
        "phrase": "やり方を説明する",
        "meaning": "Người hướng dẫn chỉ từng bước thực hiện.",
        "ex": "先輩《せんぱい》が レジの 使《つか》い方《かた》を わかりやすく 説明《せつめい》します。",
        "exVi": "Anh chị đi trước giải thích dễ hiểu cách dùng máy thu ngân."
      },
      {
        "label": "Yêu cầu giải thích kỹ hơn",
        "phrase": "説明してください",
        "meaning": "Đề nghị người nói diễn giải chi tiết hơn.",
        "ex": "すみません、この 手続《てつづ》きについて 説明《せつめい》してください。",
        "exVi": "Xin lỗi, hãy giải thích giúp tôi về thủ tục này."
      }
    ]
  },
  {
    "id": "l7vb-注意する",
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
    "id": "l7-exp-vb-kega",
    "jp": "怪我をする",
    "reading": "けがをする",
    "group": "III",
    "particle": "[Bộ phận] を 怪我する",
    "structure": "[Tay / chân] を 怪我します",
    "masu": "怪我します",
    "te": "怪我して",
    "usage": "Bị thương, trầy xước hoặc chấn thương khi chơi thể thao/sinh hoạt.",
    "vi": "bị thương",
    "ex": "階段《かいだん》で 転《ころ》んで 足《あし》を 怪我《けが》しました。",
    "exVi": "Ngã ở cầu thang nên tôi bị thương ở chân.",
    "useCases": [
      {
        "label": "Bị thương ở chân",
        "phrase": "足を怪我する",
        "meaning": "Trật chân hoặc trầy da khi vận động.",
        "ex": "運動場《うんどうじょう》で 走《はし》っていて 足《あし》を 怪我《けが》しました。",
        "exVi": "Đang chạy ở sân vận động thì bị thương ở chân."
      },
      {
        "label": "Bị đứt tay",
        "phrase": "指を怪我する",
        "meaning": "Chấn thương nhẹ khi nấu ăn hoặc dùng dao.",
        "ex": "包丁《ほうちょう》で 指《ゆび》を 怪我《けが》しないように 気《き》をつけます。",
        "exVi": "Chú ý kẻo bị dao cắt vào ngón tay."
      },
      {
        "label": "Đi khám vì chấn thương",
        "phrase": "怪我で病院へ行く",
        "meaning": "Tới phòng khám chỉnh hình kiểm tra.",
        "ex": "大《おお》きい 怪我《けが》なら すぐ 病院《びょういん》へ 行《い》ったほうがいいです。",
        "exVi": "Nếu bị thương nặng thì nên đi bệnh viện ngay."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "病",
    "on": "ビョウ",
    "kun": "やま・い",
    "vi": "bệnh",
    "compounds": [
      {
        "jp": "病院",
        "reading": "びょういん",
        "vi": "bệnh viện",
        "inLesson": true
      },
      {
        "jp": "病気",
        "reading": "びょうき",
        "vi": "bệnh / ốm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "院",
    "on": "イン",
    "kun": "—",
    "vi": "viện (cơ sở)",
    "compounds": [
      {
        "jp": "病院",
        "reading": "びょういん",
        "vi": "bệnh viện",
        "inLesson": true
      },
      {
        "jp": "入院",
        "reading": "にゅういん",
        "vi": "nhập viện",
        "inLesson": true
      }
    ]
  },
  {
    "char": "医",
    "on": "イ",
    "kun": "—",
    "vi": "y / chữa bệnh",
    "compounds": [
      {
        "jp": "医者",
        "reading": "いしゃ",
        "vi": "bác sĩ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "者",
    "on": "シャ",
    "kun": "もの",
    "vi": "người (nghề nghiệp)",
    "compounds": [
      {
        "jp": "医者",
        "reading": "いしゃ",
        "vi": "bác sĩ",
        "inLesson": true
      },
      {
        "jp": "患者",
        "reading": "かんじゃ",
        "vi": "bệnh nhân",
        "inLesson": true
      }
    ]
  },
  {
    "char": "看",
    "on": "カン",
    "kun": "み・る",
    "vi": "trông nom / chăm sóc",
    "compounds": [
      {
        "jp": "看護師",
        "reading": "かんごし",
        "vi": "y tá",
        "inLesson": true
      },
      {
        "jp": "看板",
        "reading": "かんばん",
        "vi": "biển hiệu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "護",
    "on": "ゴ",
    "kun": "まも・る",
    "vi": "bảo vệ / hộ",
    "compounds": [
      {
        "jp": "看護師",
        "reading": "かんごし",
        "vi": "điều dưỡng",
        "inLesson": true
      },
      {
        "jp": "保護",
        "reading": "ほご",
        "vi": "bảo hộ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "師",
    "on": "シ",
    "kun": "—",
    "vi": "thầy / chuyên gia",
    "compounds": [
      {
        "jp": "看護師",
        "reading": "かんごし",
        "vi": "y tá",
        "inLesson": true
      },
      {
        "jp": "教師",
        "reading": "きょうし",
        "vi": "giáo viên",
        "inLesson": true
      }
    ]
  },
  {
    "char": "患",
    "on": "カン",
    "kun": "わずら・う",
    "vi": "mắc bệnh",
    "compounds": [
      {
        "jp": "患者",
        "reading": "かんじゃ",
        "vi": "bệnh nhân",
        "inLesson": true
      },
      {
        "jp": "急患",
        "reading": "きゅうかん",
        "vi": "ca cấp cứu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "受",
    "on": "ジュ",
    "kun": "う・ける",
    "vi": "nhận / tiếp nhận",
    "compounds": [
      {
        "jp": "受付",
        "reading": "うけつけ",
        "vi": "quầy tiếp nhận",
        "inLesson": true
      },
      {
        "jp": "受け取る",
        "reading": "うけとる",
        "vi": "nhận lấy",
        "inLesson": true
      }
    ]
  },
  {
    "char": "付",
    "on": "フ",
    "kun": "つ・ける",
    "vi": "gắn / tiếp nhận",
    "compounds": [
      {
        "jp": "受付",
        "reading": "うけつけ",
        "vi": "quầy lễ tân",
        "inLesson": true
      },
      {
        "jp": "片付ける",
        "reading": "かたづける",
        "vi": "dọn dẹp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "診",
    "on": "シン",
    "kun": "み・る",
    "vi": "khám bệnh",
    "compounds": [
      {
        "jp": "診察",
        "reading": "しんさつ",
        "vi": "khám bệnh",
        "inLesson": true
      },
      {
        "jp": "診察券",
        "reading": "しんさつけん",
        "vi": "thẻ khám bệnh",
        "inLesson": true
      }
    ]
  },
  {
    "char": "察",
    "on": "サツ",
    "kun": "—",
    "vi": "quan sát / xét",
    "compounds": [
      {
        "jp": "診察",
        "reading": "しんさつ",
        "vi": "khám",
        "inLesson": true
      },
      {
        "jp": "警察",
        "reading": "けいさつ",
        "vi": "cảnh sát",
        "inLesson": true
      }
    ]
  },
  {
    "char": "検",
    "on": "ケン",
    "kun": "—",
    "vi": "kiểm tra",
    "compounds": [
      {
        "jp": "検査",
        "reading": "けんさ",
        "vi": "xét nghiệm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "査",
    "on": "サ",
    "kun": "—",
    "vi": "điều tra / kiểm",
    "compounds": [
      {
        "jp": "検査",
        "reading": "けんさ",
        "vi": "xét nghiệm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "処",
    "on": "ショ",
    "kun": "—",
    "vi": "xử lý / kê đơn",
    "compounds": [
      {
        "jp": "処方箋",
        "reading": "しょほうせん",
        "vi": "đơn thuốc",
        "inLesson": true
      },
      {
        "jp": "対処",
        "reading": "たいしょ",
        "vi": "đối phó",
        "inLesson": true
      }
    ]
  },
  {
    "char": "方",
    "on": "ホウ",
    "kun": "かた",
    "vi": "phương hướng / cách",
    "compounds": [
      {
        "jp": "方向",
        "reading": "ほうこう",
        "vi": "phương hướng",
        "inLesson": true
      },
      {
        "jp": "作り方",
        "reading": "つくりかた",
        "vi": "cách làm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "箋",
    "on": "セン",
    "kun": "—",
    "vi": "giấy / đơn (ghép)",
    "compounds": [
      {
        "jp": "処方箋",
        "reading": "しょほうせん",
        "vi": "đơn thuốc",
        "inLesson": true
      },
      {
        "jp": "便箋",
        "reading": "びんせん",
        "vi": "giấy viết thư",
        "inLesson": true
      }
    ]
  },
  {
    "char": "保",
    "on": "ホ",
    "kun": "たも・つ",
    "vi": "bảo đảm / giữ",
    "compounds": [
      {
        "jp": "保証",
        "reading": "ほしょう",
        "vi": "bảo hành",
        "inLesson": true
      },
      {
        "jp": "保険",
        "reading": "ほけん",
        "vi": "bảo hiểm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "険",
    "on": "ケン",
    "kun": "けわ・しい",
    "vi": "hiểm / dốc",
    "compounds": [
      {
        "jp": "危険",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "inLesson": true
      },
      {
        "jp": "保険",
        "reading": "ほけん",
        "vi": "bảo hiểm (Bài 7)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "証",
    "on": "ショウ",
    "kun": "—",
    "vi": "chứng / bằng chứng",
    "compounds": [
      {
        "jp": "証明書",
        "reading": "しょうめいしょ",
        "vi": "giấy chứng nhận",
        "inLesson": true
      },
      {
        "jp": "在学証明書",
        "reading": "ざいがくしょうめいしょ",
        "vi": "giấy chứng nhận đang theo học",
        "inLesson": true
      },
      {
        "jp": "保険証",
        "reading": "ほけんしょう",
        "vi": "thẻ bảo hiểm (Bài 7)",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l7-g-1",
    "title": "〜たらどうですか",
    "formula": "V-た + ら どうですか",
    "useVi": "Dùng để gợi ý hoặc khuyên người khác nhẹ nhàng thử làm một phương án nào đó.",
    "examples": [
      {
        "jp": "熱《ねつ》が あるなら、早《はや》く 病院《びょういん》へ 行《い》ったらどうですか。",
        "vi": "Nếu bị sốt thì bạn thử đi bệnh viện sớm xem sao?"
      },
      {
        "jp": "薬《くすり》を 飲《の》んで 少《すこ》し 休《やす》んだらどうですか。",
        "vi": "Bạn uống thuốc rồi nghỉ một lát xem sao?"
      }
    ],
    "dialogueJp": "熱《ねつ》が あるなら、早《はや》く 病院《びょういん》へ 行《い》ったらどうですか。",
    "dialogueVi": "Nếu bị sốt thì bạn thử đi bệnh viện sớm xem sao?",
    "priority": 1
  },
  {
    "id": "l7-g-3",
    "title": "〜ようにする",
    "formula": "V-る / V-ない + ようにする",
    "useVi": "Dùng để diễn tả sự cố gắng duy trì một thói quen hoặc hành vi có ý thức.",
    "examples": [
      {
        "jp": "健康《けんこう》の ために 毎日《まいにち》 野菜《やさい》を 食《た》べるようにしています。",
        "vi": "Vì sức khỏe, tôi cố gắng ăn rau mỗi ngày."
      },
      {
        "jp": "夜《よる》 遅《おそ》く コーヒーを 飲《の》まないようにしてください。",
        "vi": "Hãy cố gắng đừng uống cà phê vào đêm muộn nhé."
      }
    ],
    "dialogueJp": "健康《けんこう》の ために 毎日《まいにち》 野菜《やさい》を 食《た》べるようにしています。",
    "dialogueVi": "Vì sức khỏe, tôi cố gắng ăn rau mỗi ngày.",
    "priority": 1
  },
  {
    "id": "l7-g-4",
    "title": "〜が痛いです",
    "formula": "[Bộ phận cơ thể] が 痛いです",
    "useVi": "Dùng để nói rõ bộ phận nào trên cơ thể đang bị đau.",
    "examples": [
      {
        "jp": "昨日《きのう》から お腹《なか》が 痛《いた》いです。",
        "vi": "Từ hôm qua tôi bị đau bụng."
      },
      {
        "jp": "喉《のど》と 頭《あたま》が 痛《いた》いです。",
        "vi": "Tôi bị đau họng và đau đầu."
      }
    ],
    "dialogueJp": "昨日《きのう》から お腹《なか》が 痛《いた》いです。",
    "dialogueVi": "Từ hôm qua tôi bị đau bụng.",
    "priority": 1
  },
  {
    "id": "l7-g-5",
    "title": "〜があります",
    "formula": "[Triệu chứng / đồ vật] が あります",
    "useVi": "Dùng để thông báo mình có triệu chứng bệnh, dị ứng hoặc có đồ gì đó.",
    "examples": [
      {
        "jp": "三十八度《さんじゅうはちど》の 熱《ねつ》が あります。",
        "vi": "Tôi bị sốt 38 độ."
      },
      {
        "jp": "卵《たまご》の アレルギーが あります。",
        "vi": "Tôi bị dị ứng trứng."
      }
    ],
    "dialogueJp": "三十八度《さんじゅうはちど》の 熱《ねつ》が あります。",
    "dialogueVi": "Tôi bị sốt 38 độ.",
    "priority": 1
  },
  {
    "id": "l7-g-6",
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
    "priority": 1
  },
  {
    "id": "l7-g-7",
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
    "priority": 1
  },
  {
    "id": "l7-g-8",
    "title": "〜と言われました",
    "formula": "「Lời nói」/ Thể thường + と言われました",
    "useVi": "Dùng để kể lại lời bác sĩ, giáo viên hoặc người trên dặn dò mình.",
    "examples": [
      {
        "jp": "お医者《いしゃ》さんに 「二日《ふつか》 休《やす》んで」と 言《い》われました。",
        "vi": "Tôi được bác sĩ dặn là hãy nghỉ ngơi 2 ngày."
      },
      {
        "jp": "店長《てんちょう》に 「遅刻《ちこく》しないで」と 言《い》われました。",
        "vi": "Cửa hàng trưởng nhắc tôi đừng đi muộn."
      }
    ],
    "dialogueJp": "お医者《いしゃ》さんに 「二日《ふつか》 休《やす》んで」と 言《い》われました。",
    "dialogueVi": "Tôi được bác sĩ dặn là hãy nghỉ ngơi 2 ngày.",
    "priority": 1
  },
  {
    "id": "l7-g-10",
    "title": "〜ないほうがいいです",
    "formula": "V-ない + ほうがいいです",
    "useVi": "Dùng để khuyên nhủ không nên làm một việc nào đó.",
    "examples": [
      {
        "jp": "今日《きょう》は お風呂《ふろ》に 入《はい》らないほうがいいです。",
        "vi": "Hôm nay bạn không nên tắm bồn đâu."
      },
      {
        "jp": "夜《よる》 遅《おそ》くに 辛《から》い 物《もの》を 食《た》べないほうがいいです。",
        "vi": "Đêm khuya không nên ăn đồ cay."
      }
    ],
    "dialogueJp": "今日《きょう》は お風呂《ふろ》に 入《はい》らないほうがいいです。",
    "dialogueVi": "Hôm nay bạn không nên tắm bồn đâu.",
    "priority": 1
  },
  {
    "id": "l7-g-9",
    "title": "〜たほうがいいです",
    "formula": "V-た + ほうがいいです",
    "useVi": "Dùng để khuyên nhủ nên làm một việc nào đó cho tốt hơn.",
    "examples": [
      {
        "jp": "熱《ねつ》が あるので 早《はや》く 病院《びょういん》へ 行《い》ったほうがいいです。",
        "vi": "Vì bị sốt nên bạn nên đi bệnh viện sớm."
      },
      {
        "jp": "傘《かさ》を 持《も》って 行《い》ったほうがいいですよ。",
        "vi": "Bạn nên mang theo ô đấy."
      }
    ],
    "dialogueJp": "熱《ねつ》が あるので 早《はや》く 病院《びょういん》へ 行《い》ったほうがいいです。",
    "dialogueVi": "Vì bị sốt nên bạn nên đi bệnh viện sớm.",
    "priority": 2
  },
  {
    "id": "l7-g-11",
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
    "id": "l7-g-12",
    "title": "〜ないでください",
    "formula": "V-ない + でください",
    "useVi": "Dùng để dặn dò hoặc yêu cầu lịch sự đừng làm hành động nào đó.",
    "examples": [
      {
        "jp": "薬《くすり》が 終《お》わるまで 無理《むり》を しないでください。",
        "vi": "Đừng làm việc quá sức cho đến khi uống hết thuốc."
      },
      {
        "jp": "ここでは 写真《しゃしん》を 撮《と》らないでください。",
        "vi": "Xin đừng chụp ảnh ở đây."
      }
    ],
    "dialogueJp": "薬《くすり》が 終《お》わるまで 無理《むり》を しないでください。",
    "dialogueVi": "Đừng làm việc quá sức cho đến khi uống hết thuốc.",
    "priority": 2
  },
  {
    "id": "l7-g-2",
    "title": "〜なくて",
    "formula": "V-なく + て / いA-くなく + て / なA・N-じゃなく + て",
    "useVi": "Dùng để nêu nguyên nhân mang nghĩa phủ định dẫn đến kết quả phía sau.",
    "examples": [
      {
        "jp": "頭痛《ずつう》で 眠《ねむ》れなくて、今朝《けさ》は とても だるいです。",
        "vi": "Vì đau đầu không ngủ được nên sáng nay tôi rất uể oải."
      },
      {
        "jp": "薬《くすり》が 効《き》かなくて、まだ 咳《せき》が 止《と》まりません。",
        "vi": "Vì thuốc không hiệu nghiệm nên tôi vẫn chưa hết ho."
      }
    ],
    "dialogueJp": "頭痛《ずつう》で 眠《ねむ》れなくて、今朝《けさ》は とても だるいです。",
    "dialogueVi": "Vì đau đầu không ngủ được nên sáng nay tôi rất uể oải.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
    COMPARISON_TABLES["youninaru-younisuru-youni"]!,
    COMPARISON_TABLES["conjecture-hearsay"]!,
    COMPARISON_TABLES["omou-iu"]!,
    COMPARISON_TABLES["naide-nakute-zuni"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Một ngày đi bệnh viện của Linh",
  "paragraphs": [
    "私《わたし》は リンです。昨日《きのう》から 喉《のど》が 痛《いた》いです。咳《せき》も 出《で》ます。今朝《けさ》、熱《ねつ》を 測《はか》りました。三十八度五分《さんじゅうはちどごぶ》でした。食欲《しょくよく》も ありません。私《わたし》は 病院《びょういん》を 予約《よやく》して、十時《じゅうじ》に さくら病院《びょういん》へ 行《い》きました。",
    "受付《うけつけ》で 保険証《ほけんしょう》を 出《だ》しました。待合室《まちあいしつ》で 十分《じゅっぷん》 待《ま》ちました。佐藤《さとう》先生《せんせい》は 喉《のど》を 診《み》ました。先生《せんせい》は「風邪《かぜ》かもしれません。入院《にゅういん》は しません。薬《くすり》を 飲《の》んだ 方《ほう》が いいです」と 言《い》いました。",
    "薬局《やっきょく》で 薬《くすり》を もらいました。薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます。三日分《さんにちぶん》です。家《いえ》で 安静《あんせい》に します。運動《うんどう》を しないで、水分《すいぶん》を たくさん 飲《の》みます。三日《みっか》 学校《がっこう》を 休《やす》みます。"
  ],
  "questions": [
    {
      "q": "リンさんの 熱《ねつ》は 何度《なんど》でしたか。",
      "options": [
        "三十七度五分《さんじゅうななどごぶ》",
        "三十八度五分《さんじゅうはちどごぶ》",
        "三十九度《さんじゅうきゅうど》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 熱を測りました。三十八度五分でした — đo nhiệt độ, là 38,5 độ."
    },
    {
      "q": "佐藤《さとう》先生《せんせい》は 何《なに》と 言《い》いましたか。",
      "options": [
        "入院《にゅういん》した 方《ほう》が いい",
        "手術《しゅじゅつ》を します",
        "薬《くすり》を 飲《の》んだ 方《ほう》が いい"
      ],
      "answer": 2,
      "explain": "Đoạn 2: 先生は「薬を飲んだ方がいいです」と言いました — bác sĩ nói nên uống thuốc, không cần nhập viện."
    },
    {
      "q": "薬《くすり》は どう 飲《の》みますか。",
      "options": [
        "一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます",
        "一日《いちにち》 一回《いっかい》、食前《しょくぜん》に 飲《の》みます",
        "一週間《いっしゅうかん》 飲《の》みます"
      ],
      "answer": 0,
      "explain": "Đoạn 3: 薬は一日三回、食後に飲みます。三日分です — ngày 3 lần, sau bữa ăn, phần thuốc 3 ngày."
    },
    {
      "q": "リンさんは 何日《なんにち》 学校《がっこう》を 休《やす》みますか。",
      "options": [
        "一日《いちにち》",
        "二日《ふつか》",
        "三日《みっか》"
      ],
      "answer": 2,
      "explain": "Đoạn 3: 三日学校を休みます."
    }
  ]
},
  readings: [
  {
    "title": "Một ngày đi bệnh viện của Linh",
    "paragraphs": [
      "私《わたし》は リンです。昨日《きのう》から 喉《のど》が 痛《いた》いです。咳《せき》も 出《で》ます。今朝《けさ》、熱《ねつ》を 測《はか》りました。三十八度五分《さんじゅうはちどごぶ》でした。食欲《しょくよく》も ありません。私《わたし》は 病院《びょういん》を 予約《よやく》して、十時《じゅうじ》に さくら病院《びょういん》へ 行《い》きました。",
      "受付《うけつけ》で 保険証《ほけんしょう》を 出《だ》しました。待合室《まちあいしつ》で 十分《じゅっぷん》 待《ま》ちました。佐藤《さとう》先生《せんせい》は 喉《のど》を 診《み》ました。先生《せんせい》は「風邪《かぜ》かもしれません。入院《にゅういん》は しません。薬《くすり》を 飲《の》んだ 方《ほう》が いいです」と 言《い》いました。",
      "薬局《やっきょく》で 薬《くすり》を もらいました。薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます。三日分《さんにちぶん》です。家《いえ》で 安静《あんせい》に します。運動《うんどう》を しないで、水分《すいぶん》を たくさん 飲《の》みます。三日《みっか》 学校《がっこう》を 休《やす》みます。"
    ],
    "questions": [
      {
        "q": "リンさんの 熱《ねつ》は 何度《なんど》でしたか。",
        "options": [
          "三十七度五分《さんじゅうななどごぶ》",
          "三十八度五分《さんじゅうはちどごぶ》",
          "三十九度《さんじゅうきゅうど》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 熱を測りました。三十八度五分でした — đo nhiệt độ, là 38,5 độ."
      },
      {
        "q": "佐藤《さとう》先生《せんせい》は 何《なに》と 言《い》いましたか。",
        "options": [
          "入院《にゅういん》した 方《ほう》が いい",
          "手術《しゅじゅつ》を します",
          "薬《くすり》を 飲《の》んだ 方《ほう》が いい"
        ],
        "answer": 2,
        "explain": "Đoạn 2: 先生は「薬を飲んだ方がいいです」と言いました — bác sĩ nói nên uống thuốc, không cần nhập viện."
      },
      {
        "q": "薬《くすり》は どう 飲《の》みますか。",
        "options": [
          "一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます",
          "一日《いちにち》 一回《いっかい》、食前《しょくぜん》に 飲《の》みます",
          "一週間《いっしゅうかん》 飲《の》みます"
        ],
        "answer": 0,
        "explain": "Đoạn 3: 薬は一日三回、食後に飲みます。三日分です — ngày 3 lần, sau bữa ăn, phần thuốc 3 ngày."
      },
      {
        "q": "リンさんは 何日《なんにち》 学校《がっこう》を 休《やす》みますか。",
        "options": [
          "一日《いちにち》",
          "二日《ふつか》",
          "三日《みっか》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: 三日学校を休みます."
      }
    ]
  },
  {
    "title": "Uống thuốc ở nhà",
    "paragraphs": [
      "私《わたし》は リンです。病院《びょういん》の 後《あと》、家《いえ》へ 帰《かえ》りました。薬局《やっきょく》で もらった 薬《くすり》が あります。",
      "薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます。三日分《さんにちぶん》です。咳《せき》と 熱《ねつ》に 効《き》きます。水《みず》を たくさん 飲《の》みます。",
      "運動《うんどう》を しないで、安静《あんせい》に します。お風呂《ふろ》は だめですが、シャワーは いいです。三日《みっか》、学校《がっこう》を 休《やす》みます。"
    ],
    "questions": [
      {
        "q": "薬《くすり》は どう 飲《の》みますか。",
        "options": [
          "一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます",
          "一日《いちにち》 一回《いっかい》、食前《しょくぜん》に 飲《の》みます",
          "熱《ねつ》の 時《とき》だけ 飲《の》みます"
        ],
        "answer": 0,
        "explain": "Đoạn 2: thuốc uống ngày 3 lần sau bữa ăn, đủ 3 ngày — đúng dặn dò của Bài 7."
      },
      {
        "q": "薬《くすり》は 何《なに》に 効《き》きますか。",
        "options": [
          "頭痛《ずつう》と 歯《は》の 痛《いた》み",
          "咳《せき》と 熱《ねつ》",
          "怪我《けが》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: thuốc có tác dụng với ho và sốt."
      },
      {
        "q": "リンさんは 何日《なんにち》 学校《がっこう》を 休《やす》みますか。",
        "options": [
          "一日《いちにち》",
          "一週間《いっしゅうかん》",
          "三日《みっか》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: Linh nghỉ học 3 ngày để nghỉ ngơi — đúng số ngày đã chốt của Bài 7."
      },
      {
        "q": "家《いえ》に 帰《かえ》ってから、入浴《にゅうよく》について どう しますか。",
        "options": [
          "お風呂《ふろ》に 長《なが》く 入《はい》る",
          "お風呂《ふろ》は だめだが シャワーは いい",
          "シャワーも してはいけない"
        ],
        "answer": 1,
        "explain": "Đoạn 3: お風呂はだめですが、シャワーはいいです."
      }
    ]
  },
  {
    "title": "Ba ngày sau ở bệnh viện",
    "paragraphs": [
      "三日《みっか》の 後《あと》、私《わたし》は もう一度《いちど》 病院《びょういん》へ 行《い》きました。熱《ねつ》を 測《はか》りました。三十六度《さんじゅうろくど》でした。",
      "佐藤《さとう》先生《せんせい》は 喉《のど》を 診《み》ました。「よくなりました。もう 大丈夫《だいじょうぶ》です」と 言《い》いました。咳《せき》も 出《で》ません。",
      "明日から 学校《がっこう》へ 行《い》きます。でも、無理《むり》を しないでくださいと 先生《せんせい》は 言《い》いました。早《はや》く 寝《ね》ます。"
    ],
    "questions": [
      {
        "q": "三日《みっか》の 後《あと》、熱《ねつ》は 何度《なんど》でしたか。",
        "options": [
          "三十八度五分《さんじゅうはちどごぶ》",
          "三十六度《さんじゅうろくど》",
          "三十九度《さんじゅうくど》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: sau 3 ngày, nhiệt độ đã về 36 độ (lúc ốm là 38,5 độ)."
      },
      {
        "q": "佐藤《さとう》先生《せんせい》は 何《なに》と 言《い》いましたか。",
        "options": [
          "「入院《にゅういん》しなければなりません」",
          "「手術《しゅじゅつ》が 必要《ひつよう》です」",
          "「よくなりました。もう 大丈夫《だいじょうぶ》です」"
        ],
        "answer": 2,
        "explain": "Đoạn 2: bác sĩ Sato nói Linh đã đỡ, không sao nữa — không nhập viện, không phẫu thuật, đúng chẩn đoán của Bài 7."
      },
      {
        "q": "リンさんは 明日《あした》から どうしますか。",
        "options": [
          "学校《がっこう》へ 行《い》きます",
          "病院《びょういん》に 入院《にゅういん》します",
          "運動《うんどう》を たくさん します"
        ],
        "answer": 0,
        "explain": "Đoạn 3: từ ngày mai Linh đi học lại, nhưng vẫn không được gắng sức."
      },
      {
        "q": "病院《びょういん》へ 行《い》った 結果《けっか》、リンさんの 咳《せき》は どうなりましたか。",
        "options": [
          "まだ 出《で》ている",
          "もう 出《で》ない",
          "もっと ひどくなった"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 咳も出ません."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「喉」の意味は？",
    "options": [
      "mũi",
      "họng",
      "tai",
      "răng"
    ],
    "answer": 1,
    "explain": "喉 (のど) = họng / cổ họng. Mũi là 鼻, tai là 耳, răng là 歯."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「びょういん」はどれですか。",
    "options": [
      "病院",
      "病気",
      "薬局",
      "医院"
    ],
    "answer": 0,
    "explain": "びょういん = 病院 = bệnh viện. 病気 là bệnh, 薬局 là nhà thuốc."
  },
  {
    "type": "Điền vào câu",
    "q": "頭《あたま》 ＿＿ 痛《いた》いです。",
    "options": [
      "を",
      "が",
      "に",
      "へ"
    ],
    "answer": 1,
    "explain": "Bộ phận đau là chủ ngữ đi với が: 頭が痛いです."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「食後」の意味は？",
    "options": [
      "trước bữa ăn",
      "trong bữa ăn",
      "sau bữa ăn",
      "không ăn"
    ],
    "answer": 2,
    "explain": "食後 (しょくご) = sau bữa ăn. Trước bữa ăn là 食前 (しょくぜん)."
  },
  {
    "type": "Điền vào câu",
    "q": "風邪《かぜ》 ＿＿ 。(có thể là cảm lạnh)",
    "options": [
      "かもしれません",
      "ですからもしれません",
      "かもしれませんでした",
      "だと言いました"
    ],
    "answer": 0,
    "explain": "Trước かもしれません, danh từ bỏ です: 風邪かもしれません."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「体温計」の読み方は？",
    "options": [
      "たいおんけい",
      "からだあつい",
      "たいぬくけい",
      "ねつけい"
    ],
    "answer": 0,
    "explain": "体温計 đọc là たいおんけい = nhiệt kế."
  },
  {
    "type": "Điền vào câu",
    "q": "薬《くすり》を 飲《の》ん ＿＿ 方《ほう》が いいです。(nên uống thuốc)",
    "options": [
      "た",
      "だ",
      "な",
      "ま"
    ],
    "answer": 1,
    "explain": "Thể た của 飲む là 飲んだ: 飲んだ方がいいです."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi bác sĩ dặn đừng vận động?",
    "options": [
      "運動をしないでください",
      "運動をするないでください",
      "運動をしなくてください",
      "運動をしないてください"
    ],
    "answer": 0,
    "explain": "Thể ない của する là しない: 運動をしないでください."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「お大事に」の意味は？",
    "options": [
      "Cảm ơn bạn",
      "Chúc mau khỏe",
      "Xin lỗi",
      "Hẹn gặp lại"
    ],
    "answer": 1,
    "explain": "お大事に = chúc mau khỏe — câu nói với người ốm khi chia tay ở bệnh viện / nhà thuốc."
  },
  {
    "type": "Điền vào câu",
    "q": "この 薬《くすり》は 一日《いちにち》 ＿＿ 、食後《しょくご》に 飲《の》みます。(ngày 3 lần)",
    "options": [
      "三回《さんかい》",
      "三日《みっか》",
      "三度《さんど》",
      "三本《さんぼん》"
    ],
    "answer": 0,
    "explain": "Số lần dùng 〜回: 一日三回 = ngày 3 lần. 三日 là 3 ngày (thời lượng)."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Ho mãi không ngớt khi gặp bác sĩ, nói thế nào?",
    "options": [
      "咳《せき》が 止《と》まりません",
      "保険証《ほけんしょう》を 忘《わす》れました",
      "予約《よやく》 したいです",
      "お腹《なか》が 痛《いた》いです"
    ],
    "answer": 0,
    "explain": "咳が止まりません = Tôi ho không ngừng được."
  },
  {
    "type": "Ngữ pháp",
    "q": "Lời khuyên bác sĩ:「今日《きょう》は お風呂《ふろ》に 入《はい》ら ＿＿＿ いいです。」(không nên)",
    "options": [
      "ないほうが",
      "たほうが",
      "なければ",
      "なくても"
    ],
    "answer": 0,
    "explain": "V-ないほうがいいです = Không nên làm gì."
  },
  {
    "type": "Lời khuyên",
    "q": "Bạn bị sốt, muốn khuyên nhẹ 'thử đi bệnh viện sớm xem sao':",
    "options": [
      "病院《びょういん》へ 行《い》ったらどうですか",
      "病院《びょういん》へ 行《い》かなくてもいいです",
      "病院《びょういん》へ 行《い》ってはいけません",
      "病院《びょういん》へ 行《い》くそうです"
    ],
    "answer": 0,
    "explain": "V-たらどうですか = Gợi ý nhẹ thử làm gì xem sao."
  },
  {
    "type": "Ngữ pháp",
    "q": "「熱《ねつ》が 下《さ》がら ＿＿＿、会社《かいしゃ》を 休《やす》みました。」(lý do tiêu cực)",
    "options": [
      "なくて",
      "ないで",
      "ために",
      "ながら"
    ],
    "answer": 0,
    "explain": "V-なくて diễn tả nguyên nhân tiêu cực dẫn đến kết quả sau."
  },
  {
    "type": "Thói quen tốt",
    "q": "「健康《けんこう》の ために 毎日《まいにち》 野菜《やさい》を 食《た》べる ＿＿＿ しています。」",
    "options": [
      "ように",
      "ことに",
      "ために",
      "そうに"
    ],
    "answer": 0,
    "explain": "V-るようにしている = cố gắng duy trì thói quen tốt."
  }
],
});
