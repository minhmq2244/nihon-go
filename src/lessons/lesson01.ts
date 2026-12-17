import { DIALOGUES as BASE_DIALOGUES, LISTENING, LESSON1, type Dialogue, type LessonContent } from "../data";
import { DIALOGUES as JPD_DIALOGUES } from "../jpd-data/dialogue-data";
import { LESSON1_READINGS } from "../lesson1-readings";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const L1_JPD_DIALOGUES: Dialogue[] = JPD_DIALOGUES
  .filter((d) => d.lesson === 1 || d.lesson === 2 || d.lesson === 3)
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

export const LESSON_01: LessonContent = makeLesson({
  id: "l1",
  no: 1,
  jpKicker: LESSON1.jpKicker,
  titleVi: "Trường học",
  headerBlurb: LESSON1.headerBlurb,
  vocabSub: LESSON1.vocabSub,
  verbsSub: LESSON1.verbsSub,
  grammarSub: LESSON1.grammarSub,
  numbersTitle: LESSON1.numbersTitle,
  numbersSub: LESSON1.numbersSub,
  numberTables: LESSON1.numberTables,
  cando: LESSON1.cando,
  vocabGroups: [
  {
    "id": "l1-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "v-gakkou",
        "jp": "学校",
        "reading": "がっこう",
        "vi": "trường học",
        "ex": "学校《がっこう》へ 行《い》きます。",
        "exVi": "Tôi đi đến trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-sensei",
        "jp": "先生",
        "reading": "せんせい",
        "vi": "thầy / cô giáo",
        "ex": "田中《たなか》先生《せんせい》は 教室《きょうしつ》です。",
        "exVi": "Cô Tanaka đang ở trong lớp học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-gakusei",
        "jp": "学生",
        "reading": "がくせい",
        "vi": "học sinh / sinh viên",
        "ex": "私《わたし》は 学生《がくせい》です。",
        "exVi": "Em là học sinh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-tomodachi",
        "jp": "友達",
        "reading": "ともだち",
        "vi": "bạn bè",
        "ex": "友達《ともだち》と 話《はな》します。",
        "exVi": "Tôi nói chuyện với bạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-kyoushitsu",
        "jp": "教室",
        "reading": "きょうしつ",
        "vi": "phòng học / lớp học",
        "ex": "教室《きょうしつ》は 静《しず》かです。",
        "exVi": "Lớp học yên tĩnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-tsukue",
        "jp": "机",
        "reading": "つくえ",
        "vi": "bàn học",
        "ex": "机《つくえ》は 教室《きょうしつ》です。",
        "exVi": "Bàn học ở trong lớp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-isu",
        "jp": "椅子",
        "reading": "いす",
        "vi": "ghế",
        "ex": "椅子《いす》は ここです。",
        "exVi": "Ghế ở đây.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-kokuban",
        "jp": "黒板",
        "reading": "こくばん",
        "vi": "bảng đen",
        "ex": "先生《せんせい》は 黒板《こくばん》に 書《か》きます。",
        "exVi": "Cô giáo viết lên bảng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-mado",
        "jp": "窓",
        "reading": "まど",
        "vi": "cửa sổ",
        "ex": "窓《まど》を 見《み》てください。",
        "exVi": "Hãy nhìn ra cửa sổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-doa",
        "jp": "ドア",
        "reading": "ドア",
        "vi": "cửa ra vào",
        "ex": "ドアは あそこです。",
        "exVi": "Cửa ở đằng kia.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-jugyou",
        "jp": "授業",
        "reading": "じゅぎょう",
        "vi": "giờ học / tiết học",
        "ex": "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。",
        "exVi": "Tiết học tiếp theo là vào ngày mai.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-shukudai",
        "jp": "宿題",
        "reading": "しゅくだい",
        "vi": "bài tập về nhà",
        "ex": "今日《きょう》の 宿題《しゅくだい》は 簡単《かんたん》です。",
        "exVi": "Bài tập về nhà hôm nay dễ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-shiken",
        "jp": "試験",
        "reading": "しけん",
        "vi": "bài kiểm tra / kỳ thi",
        "ex": "試験《しけん》は 今週《こんしゅう》です。",
        "exVi": "Bài kiểm tra là tuần này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-shitsumon",
        "jp": "質問",
        "reading": "しつもん",
        "vi": "câu hỏi",
        "ex": "質問《しつもん》、どうぞ。",
        "exVi": "Mời em hỏi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-hon",
        "jp": "本",
        "reading": "ほん",
        "vi": "sách",
        "ex": "本《ほん》を 読《よ》んでください。",
        "exVi": "Hãy đọc sách.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-note",
        "jp": "ノート",
        "reading": "ノート",
        "vi": "vở ghi",
        "ex": "ノートに 書《か》きます。",
        "exVi": "Tôi viết vào vở.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-pen",
        "jp": "ペン",
        "reading": "ペン",
        "vi": "bút",
        "ex": "ペンで 書《か》きます。",
        "exVi": "Tôi viết bằng bút.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-enpitsu",
        "jp": "鉛筆",
        "reading": "えんぴつ",
        "vi": "bút chì",
        "ex": "これは 鉛筆《えんぴつ》です。",
        "exVi": "Đây là bút chì.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-jisho",
        "jp": "辞書",
        "reading": "じしょ",
        "vi": "từ điển",
        "ex": "辞書《じしょ》を 見《み》ます。",
        "exVi": "Tôi tra từ điển.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-kyoukasho",
        "jp": "教科書",
        "reading": "きょうかしょ",
        "vi": "sách giáo khoa",
        "ex": "教科書《きょうかしょ》を 読《よ》みます。",
        "exVi": "Tôi đọc sách giáo khoa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-kyou",
        "jp": "今日",
        "reading": "きょう",
        "vi": "hôm nay",
        "ex": "今日《きょう》は 授業《じゅぎょう》です。",
        "exVi": "Hôm nay có giờ học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-ashita",
        "jp": "明日",
        "reading": "あした",
        "vi": "ngày mai",
        "ex": "明日《あした》も 学校《がっこう》へ 行《い》きます。",
        "exVi": "Ngày mai tôi cũng đi học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-kinou",
        "jp": "昨日",
        "reading": "きのう",
        "vi": "hôm qua",
        "ex": "昨日《きのう》は 宿題《しゅくだい》を しました。",
        "exVi": "Hôm qua tôi đã làm bài tập.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-konshuu",
        "jp": "今週",
        "reading": "こんしゅう",
        "vi": "tuần này",
        "ex": "今週《こんしゅう》は 試験《しけん》です。",
        "exVi": "Tuần này có bài kiểm tra.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-kongetsu",
        "jp": "今月",
        "reading": "こんげつ",
        "vi": "tháng này",
        "ex": "今月《こんげつ》は 毎日《まいにち》 勉強《べんきょう》します。",
        "exVi": "Tháng này tôi học mỗi ngày.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-kotoshi",
        "jp": "今年",
        "reading": "ことし",
        "vi": "năm nay",
        "ex": "今年《ことし》は 日本語《にほんご》を 勉強《べんきょう》します。",
        "exVi": "Năm nay tôi học tiếng Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-ima",
        "jp": "今",
        "reading": "いま",
        "vi": "bây giờ",
        "ex": "今《いま》は 授業《じゅぎょう》です。",
        "exVi": "Bây giờ đang là giờ học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-asa",
        "jp": "朝",
        "reading": "あさ",
        "vi": "buổi sáng",
        "ex": "朝《あさ》、学校《がっこう》へ 行《い》きます。",
        "exVi": "Buổi sáng tôi đi đến trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "v-ban",
        "jp": "晩",
        "reading": "ばん",
        "vi": "buổi tối",
        "ex": "晩《ばん》、宿題《しゅくだい》を します。",
        "exVi": "Buổi tối tôi làm bài tập.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w118",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "毎日《まいにち》、日本語《にほんご》を 勉強《べんきょう》します。",
        "exVi": "Mỗi ngày tôi học tiếng Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w119",
        "jp": "午前",
        "reading": "ごぜん",
        "vi": "Buổi sáng (AM — trước 12 giờ trưa)",
        "ex": "午前《ごぜん》は 授業《じゅぎょう》が あります。",
        "exVi": "Buổi sáng có tiết học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w121",
        "jp": "午後",
        "reading": "ごご",
        "vi": "Buổi chiều (PM — sau 12 giờ trưa)",
        "ex": "午後《ごご》、図書館《としょかん》へ 行《い》きます。",
        "exVi": "Buổi chiều tôi đi thư viện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w129",
        "jp": "時間",
        "reading": "じかん",
        "vi": "Thời gian",
        "ex": "授業《じゅぎょう》の 時間《じかん》です。",
        "exVi": "Đã đến giờ học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w120",
        "jp": "毎朝",
        "reading": "まいあさ",
        "vi": "Hàng sáng, mỗi sáng",
        "ex": "毎朝《まいあさ》、七時《しちじ》に 起《お》きます。",
        "exVi": "Mỗi sáng tôi dậy lúc 7 giờ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w122",
        "jp": "毎晩",
        "reading": "まいばん",
        "vi": "Hàng tối, mỗi tối",
        "ex": "毎晩《まいばん》、宿題《しゅくだい》を します。",
        "exVi": "Mỗi tối tôi làm bài tập.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w124",
        "jp": "毎週",
        "reading": "まいしゅう",
        "vi": "hàng tuần / mỗi tuần",
        "ex": "毎週《まいしゅう》 金曜日《きんようび》に 小《しょう》テストが あります。",
        "exVi": "Mỗi tuần vào thứ Sáu đều có bài kiểm tra nhỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w46",
        "jp": "私",
        "reading": "わたし",
        "vi": "Tôi",
        "ex": "私《わたし》は 学生《がくせい》です。",
        "exVi": "Tôi là học sinh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w47",
        "jp": "名前",
        "reading": "なまえ",
        "vi": "Tên",
        "ex": "ノートに 名前《なまえ》を 書《か》きます。",
        "exVi": "Tôi viết tên vào vở.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w48",
        "jp": "お名前",
        "reading": "おなまえ",
        "vi": "Tên (lịch sự)",
        "ex": "お名前《なまえ》は 何《なん》ですか。",
        "exVi": "Tên bạn là gì?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w49",
        "jp": "〜さん",
        "reading": "〜さん",
        "vi": "Anh / Chị / Ông / Bà ~",
        "ex": "田中《たなか》さんは クラスメイトです。",
        "exVi": "Anh Tanaka là bạn cùng lớp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w55",
        "jp": "何歳／何才",
        "reading": "なんさい",
        "vi": "Mấy tuổi",
        "ex": "おいくつ／何歳《なんさい》ですか。",
        "exVi": "Bạn bao nhiêu tuổi?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w56",
        "jp": "おいくつ",
        "reading": "おいくつ",
        "vi": "Bao nhiêu tuổi (lịch sự)",
        "ex": "失礼《しつれい》ですが、おいくつですか。",
        "exVi": "Xin lỗi, bạn bao nhiêu tuổi ạ?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w65",
        "jp": "国",
        "reading": "くに",
        "vi": "Đất nước, quê hương",
        "ex": "私《わたし》の 国《くに》は ベトナムです。",
        "exVi": "Quê hương tôi là Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w66",
        "jp": "お国",
        "reading": "おくに",
        "vi": "Đất nước (lịch sự)",
        "ex": "お国《くに》は どちらですか。",
        "exVi": "Bạn đến từ nước nào?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w67",
        "jp": "日本",
        "reading": "にほん",
        "vi": "Nhật Bản",
        "ex": "日本《にほん》で 勉強《べんきょう》します。",
        "exVi": "Tôi học tập ở Nhật Bản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w68",
        "jp": "アメリカ",
        "reading": "アメリカ",
        "vi": "Mỹ",
        "ex": "友達《ともだち》は アメリカから 来《き》ました。",
        "exVi": "Bạn tôi đến từ Mỹ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w71",
        "jp": "韓国",
        "reading": "かんこく",
        "vi": "Hàn Quốc",
        "ex": "クラスに 韓国《かんこく》の 学生《がくせい》が います。",
        "exVi": "Trong lớp có học sinh Hàn Quốc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w73",
        "jp": "中国",
        "reading": "ちゅうごく",
        "vi": "Trung Quốc",
        "ex": "中国《ちゅうごく》から 来《き》た 友達《ともだち》です。",
        "exVi": "Đây là bạn đến từ Trung Quốc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w76",
        "jp": "ベトナム",
        "reading": "ベトナム",
        "vi": "Việt Nam",
        "ex": "私《わたし》は ベトナムから 来《き》ました。",
        "exVi": "Tôi đến từ Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w80",
        "jp": "〜人",
        "reading": "〜じん",
        "vi": "Người nước ~",
        "ex": "私《わたし》は ベトナム人《じん》です。",
        "exVi": "Tôi là người Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w81",
        "jp": "〜語",
        "reading": "〜ご",
        "vi": "Tiếng nước ~",
        "ex": "日本語《にほんご》は 面白《おもしろ》いです。",
        "exVi": "Tiếng Nhật thú vị.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w171",
        "jp": "トイレ",
        "reading": "トイレ",
        "vi": "Nhà vệ sinh (toa-lét)",
        "ex": "トイレは 廊下《ろうか》の 突《つ》き当《あ》たりです。",
        "exVi": "Nhà vệ sinh ở cuối hành lang.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w175",
        "jp": "体育館",
        "reading": "たいいくかん",
        "vi": "Nhà thi đấu thể thao",
        "ex": "体育館《たいいくかん》で スポーツを します。",
        "exVi": "Tôi chơi thể thao ở nhà thi đấu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w177",
        "jp": "図書館",
        "reading": "としょかん",
        "vi": "Thư viện",
        "ex": "図書館《としょかん》で 本《ほん》を 借《か》ります。",
        "exVi": "Tôi mượn sách ở thư viện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w191",
        "jp": "食堂",
        "reading": "しょくどう",
        "vi": "nhà ăn / căng tin",
        "ex": "昼休《ひるやす》みに 学校《がっこう》の 食堂《しょくどう》で 食《た》べます。",
        "exVi": "Giờ nghỉ trưa tôi ăn ở căng tin trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w278",
        "jp": "料理",
        "reading": "りょうり",
        "vi": "Nấu ăn, món ăn / Món ăn; việc nấu ăn",
        "ex": "ベトナム料理《りょうり》が 好《す》きです。",
        "exVi": "Tôi thích món ăn Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w317",
        "jp": "水",
        "reading": "みず",
        "vi": "Nước (nước lọc, nước lạnh)",
        "ex": "水《みず》を 飲《の》みます。",
        "exVi": "Tôi uống nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w321",
        "jp": "（お）茶",
        "reading": "（お）ちゃ",
        "vi": "Trà, trà xanh Nhật Bản",
        "ex": "休《やす》みに お茶《ちゃ》を 飲《の》みます。",
        "exVi": "Giờ nghỉ tôi uống trà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w329",
        "jp": "昼ご飯",
        "reading": "ひるごはん",
        "vi": "Bữa trưa, cơm trưa",
        "ex": "十二時《じゅうにじ》に 昼《ひる》ご飯《はん》を 食《た》べます。",
        "exVi": "Tôi ăn trưa lúc 12 giờ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w331",
        "jp": "（お）弁当",
        "reading": "（お）べんとう",
        "vi": "Cơm hộp",
        "ex": "教室《きょうしつ》で お弁当《べんとう》を 食《た》べます。",
        "exVi": "Tôi ăn cơm hộp trong lớp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w363",
        "jp": "かばん",
        "reading": "かばん",
        "vi": "Túi xách, cặp",
        "ex": "かばんに 教科書《きょうかしょ》を 入《い》れます。",
        "exVi": "Tôi bỏ sách giáo khoa vào cặp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w365",
        "jp": "消しゴム",
        "reading": "けしゴム",
        "vi": "Cục tẩy, gôm",
        "ex": "すみません、消《け》しゴムを 貸《か》してください。",
        "exVi": "Xin lỗi, cho tôi mượn cục tẩy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w366",
        "jp": "時計",
        "reading": "とけい",
        "vi": "Đồng hồ",
        "ex": "教室《きょうしつ》の 時計《とけい》を 見《み》ます。",
        "exVi": "Tôi xem đồng hồ trong lớp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w436",
        "jp": "趣味",
        "reading": "しゅみ",
        "vi": "Sở thích",
        "ex": "趣味《しゅみ》は 音楽《おんがく》です。",
        "exVi": "Sở thích của tôi là âm nhạc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w437",
        "jp": "映画",
        "reading": "えいが",
        "vi": "Điện ảnh, phim ảnh",
        "ex": "週末《しゅうまつ》、映画《えいが》を 見《み》ます。",
        "exVi": "Cuối tuần tôi xem phim.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w438",
        "jp": "スポーツ",
        "reading": "スポーツ",
        "vi": "Thể thao",
        "ex": "どんな スポーツが 好《す》きですか。",
        "exVi": "Bạn thích môn thể thao nào?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w439",
        "jp": "音楽",
        "reading": "おんがく",
        "vi": "Âm nhạc",
        "ex": "毎日《まいにち》、音楽《おんがく》を 聞《き》きます。",
        "exVi": "Mỗi ngày tôi nghe nhạc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w443",
        "jp": "旅行",
        "reading": "りょこう",
        "vi": "Du lịch",
        "ex": "夏休《なつやす》みに 旅行《りょこう》します。",
        "exVi": "Kỳ nghỉ hè tôi đi du lịch.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l1-n4-締め切り",
        "jp": "締め切り",
        "reading": "しめきり",
        "vi": "hạn nộp",
        "ex": "レポートの 締《し》め切《き》りは 金曜日《きんようび》です。",
        "exVi": "Hạn nộp báo cáo là thứ Sáu.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-忘れ物",
        "jp": "忘れ物",
        "reading": "わすれもの",
        "vi": "đồ để quên",
        "ex": "教室《きょうしつ》に 忘《わす》れ物《もの》が あります。",
        "exVi": "Có đồ để quên trong lớp.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-落とし物",
        "jp": "落とし物",
        "reading": "おとしもの",
        "vi": "đồ đánh rơi",
        "ex": "事務室《じむしつ》に 落《お》とし物《もの》を 届《とど》けます。",
        "exVi": "Tôi nộp đồ nhặt được tới văn phòng.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-間違い",
        "jp": "間違い",
        "reading": "まちがい",
        "vi": "lỗi sai",
        "ex": "漢字《かんじ》の 間違《まちが》いを 直《なお》します。",
        "exVi": "Tôi sửa lỗi sai chữ Kanji.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-席",
        "jp": "席",
        "reading": "せき",
        "vi": "chỗ ngồi",
        "ex": "自分《じぶん》の 席《せき》に 座《すわ》ります。",
        "exVi": "Tôi ngồi vào chỗ của mình.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-隣",
        "jp": "隣",
        "reading": "となり",
        "vi": "bên cạnh",
        "ex": "隣《となり》の 席《せき》は 空《あ》いています。",
        "exVi": "Chỗ ngồi bên cạnh còn trống.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-休憩",
        "jp": "休憩",
        "reading": "きゅうけい",
        "vi": "giờ giải lao",
        "ex": "十分間《じゅっぷんかん》、休憩《きゅうけい》します。",
        "exVi": "Chúng ta nghỉ giải lao 10 phút.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-プリント",
        "jp": "プリント",
        "reading": "プリント",
        "vi": "tài liệu in phát ở lớp",
        "ex": "先生《せんせい》が プリントを 配《くば》ります。",
        "exVi": "Giáo viên phát tài liệu in.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-ホワイトボード",
        "jp": "ホワイトボード",
        "reading": "ホワイトボード",
        "vi": "bảng trắng",
        "ex": "ホワイトボードに 漢字《かんじ》を 書《か》きます。",
        "exVi": "Thầy viết Kanji lên bảng trắng.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "l1-n4-エアコン",
        "jp": "エアコン",
        "reading": "エアコン",
        "vi": "máy lạnh",
        "ex": "教室《きょうしつ》の エアコンを つけます。",
        "exVi": "Tôi bật máy lạnh lớp học.",
        "category": "Danh từ",
        "layer": "core",
        "label": "N4"
      },
      {
        "id": "jpd-vocab-w87",
        "jp": "高校",
        "reading": "こうこう",
        "vi": "Trường trung học phổ thông (cấp 3)",
        "ex": "高校《こうこう》の 時《とき》、英語《えいご》を 勉強《べんきょう》しました。",
        "exVi": "Hồi học cấp 3 tôi đã học tiếng Anh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w88",
        "jp": "大学",
        "reading": "だいがく",
        "vi": "Trường đại học",
        "ex": "来年《らいねん》、日本《にほん》の 大学《だいがく》へ 入《はい》りたいです。",
        "exVi": "Năm sau tôi muốn vào đại học ở Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w89",
        "jp": "日本語学校",
        "reading": "にほんごがっこう",
        "vi": "Trường tiếng Nhật",
        "ex": "今《いま》、日本語学校《にほんごがっこう》で 勉強《べんきょう》しています。",
        "exVi": "Hiện tại tôi đang học ở trường tiếng Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w91",
        "jp": "テスト",
        "reading": "テスト",
        "vi": "Bài kiểm tra, kỳ thi",
        "ex": "明日《あした》、漢字《かんじ》の テストが あります。",
        "exVi": "Ngày mai có bài kiểm tra Kanji.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w92",
        "jp": "留学生",
        "reading": "りゅうがくせい",
        "vi": "Lưu học sinh, du học sinh",
        "ex": "クラスには 留学生《りゅうがくせい》が 多《おお》いです。",
        "exVi": "Trong lớp có nhiều du học sinh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l1-exp-koutei",
        "jp": "校庭",
        "reading": "こうてい",
        "vi": "sân trường",
        "ex": "昼休《ひるやす》みに 校庭《こうてい》で 友達《ともだち》と 話《はな》します。",
        "exVi": "Giờ nghỉ trưa tôi nói chuyện với bạn ở sân trường.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-koumon",
        "jp": "校門",
        "reading": "こうもん",
        "vi": "cổng trường",
        "ex": "朝《あさ》、校門《こうもん》の 前《まえ》で 先生《せんせい》に 挨拶《あいさつ》します。",
        "exVi": "Buổi sáng tôi chào thầy cô trước cổng trường.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-shokuinshitsu",
        "jp": "職員室",
        "reading": "しょくいんしつ",
        "vi": "phòng giáo viên",
        "ex": "宿題《しゅくだい》を 職員室《しょくいんしつ》へ 持《も》って 行《い》きます。",
        "exVi": "Tôi mang bài tập đến phòng giáo viên.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-rouka",
        "jp": "廊下",
        "reading": "ろうか",
        "vi": "hành lang",
        "ex": "廊下《ろうか》を 走《はし》っては いけません。",
        "exVi": "Không được chạy ở hành lang.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-kaidan",
        "jp": "階段",
        "reading": "かいだん",
        "vi": "cầu thang",
        "ex": "階段《かいだん》を 上《あ》がると、教室《きょうしつ》が あります。",
        "exVi": "Lên cầu thang là thấy phòng học.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-getabako",
        "jp": "下駄箱",
        "reading": "げたばこ",
        "vi": "tủ giày ở trường",
        "ex": "下駄箱《げたばこ》に 靴《くつ》を 入《い》れます。",
        "exVi": "Tôi cất giày vào tủ giày.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-undoujou",
        "jp": "運動場",
        "reading": "うんどうじょう",
        "vi": "sân vận động / sân tập",
        "ex": "放課後《ほうかご》、運動場《うんどうじょう》で 走《はし》ります。",
        "exVi": "Sau giờ học tôi chạy bộ ở sân vận động.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-hokenshitsu",
        "jp": "保健室",
        "reading": "ほけんしつ",
        "vi": "phòng y tế trường học",
        "ex": "気分《きぶん》が 悪《わる》いので、保健室《ほけんしつ》へ 行《い》きます。",
        "exVi": "Vì thấy trong người không khỏe nên em xuống phòng y tế.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-keijiban",
        "jp": "掲示板",
        "reading": "けいじばん",
        "vi": "bảng thông báo",
        "ex": "廊下《ろうか》の 掲示板《けいじばん》で 試験《しけん》の 日《ひ》を 確認《かくにん》します。",
        "exVi": "Tôi xem ngày thi trên bảng thông báo ở hành lang.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-chuurinjou",
        "jp": "駐輪場",
        "reading": "ちゅうりんじょう",
        "vi": "bãi đỗ xe đạp",
        "ex": "自転車《じてんしゃ》を 駐輪場《ちゅうりんじょう》に 止《と》めます。",
        "exVi": "Tôi dựng xe đạp ở bãi đỗ xe đạp.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-shoukouguchi",
        "jp": "昇降口",
        "reading": "しょうこうぐち",
        "vi": "lối vào khu tủ giày",
        "ex": "昇降口《しょうこうぐち》で 上履《うわば》きに 履《は》き替《か》えます。",
        "exVi": "Tôi đổi sang dép đi trong trường ở lối vào tủ giày.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-koudou",
        "jp": "講堂",
        "reading": "こうどう",
        "vi": "hội trường",
        "ex": "今日《きょう》は 講堂《こうどう》に 全員《ぜんいん》 集《あつ》まります。",
        "exVi": "Hôm nay cả trường tập trung ở hội trường.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-uwabaki",
        "jp": "上履き",
        "reading": "うわばき",
        "vi": "dép đi trong trường",
        "ex": "学校《がっこう》では 上履《うわば》きを 履《は》きます。",
        "exVi": "Ở trường phải đi dép trong trường.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-jikanwari",
        "jp": "時間割",
        "reading": "じかんわり",
        "vi": "thời khóa biểu",
        "ex": "明日《あした》の 時間割《じかんわり》を 見《み》ておきます。",
        "exVi": "Tôi xem trước thời khóa biểu ngày mai.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-chaimu",
        "jp": "チャイム",
        "reading": "チャイム",
        "vi": "chuông báo tiết học",
        "ex": "チャイムが 鳴《な》る 前《まえ》に 席《せき》に 座《すわ》ります。",
        "exVi": "Trước khi chuông reo tôi ngồi vào chỗ.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-yasumijikan",
        "jp": "休み時間",
        "reading": "やすみじかん",
        "vi": "giờ ra chơi / giờ giải lao",
        "ex": "休《やす》み時間《じかん》に 廊下《ろうか》で 話《はな》しました。",
        "exVi": "Giờ ra chơi tôi đã nói chuyện ngoài hành lang.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-houkago",
        "jp": "放課後",
        "reading": "ほうかご",
        "vi": "sau giờ tan học",
        "ex": "放課後《ほうかご》、図書館《としょかん》で 宿題《しゅくだい》を します。",
        "exVi": "Sau giờ học tôi làm bài tập ở thư viện.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-bukatsu",
        "jp": "部活",
        "reading": "ぶかつ",
        "vi": "hoạt động câu lạc bộ",
        "ex": "私《わたし》は 放課後《ほうかご》、部活《ぶかつ》が あります。",
        "exVi": "Sau giờ học tôi có sinh hoạt câu lạc bộ.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-seifuku",
        "jp": "制服",
        "reading": "せいふく",
        "vi": "đồng phục học sinh",
        "ex": "毎日《まいにち》、制服《せいふく》を 着《き》て 学校《がっこう》へ 行《い》きます。",
        "exVi": "Mỗi ngày tôi mặc đồng phục đi học.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-kokubankeshi",
        "jp": "黒板消し",
        "reading": "こくばんけし",
        "vi": "bông lau bảng",
        "ex": "授業《じゅぎょう》の 後《あと》で 黒板消《こくばんけ》しで 消《け》します。",
        "exVi": "Sau tiết học tôi dùng bông lau bảng để xóa bảng.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-shusseki",
        "jp": "出席",
        "reading": "しゅっせき",
        "vi": "điểm danh / sự có mặt",
        "ex": "授業《じゅぎょう》の 前《まえ》に 先生《せんせい》が 出席《しゅっせき》を 取《と》ります。",
        "exVi": "Trước giờ học cô giáo điểm danh.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-soutai",
        "jp": "早退",
        "reading": "そうたい",
        "vi": "về sớm (khi đang học)",
        "ex": "熱《ねつ》が あるので、早退《そうたい》してもいいですか。",
        "exVi": "Vì em bị sốt nên em xin về sớm được không ạ?",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-seiseki",
        "jp": "成績",
        "reading": "せいせき",
        "vi": "điểm số / thành tích học tập",
        "ex": "毎日《まいにち》 復習《ふくしゅう》したから、成績《せいせき》が 上《あ》がりました。",
        "exVi": "Vì ôn bài mỗi ngày nên điểm số đã tăng lên.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-annai",
        "jp": "案内",
        "reading": "あんない",
        "vi": "hướng dẫn / chỉ dẫn",
        "ex": "先生《せんせい》が 図書館《としょかん》まで 案内《あんない》してくれました。",
        "exVi": "Cô giáo đã dẫn tôi đến thư viện.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      }
    ]
  },
  {
    "id": "l1-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "v-kantan",
        "jp": "簡単",
        "reading": "かんたん",
        "vi": "đơn giản / dễ",
        "ex": "今日《きょう》の 宿題《しゅくだい》は 簡単《かんたん》です。",
        "exVi": "Bài tập hôm nay dễ.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "v-muzukashii",
        "jp": "難しい",
        "reading": "むずかしい",
        "vi": "khó",
        "ex": "この 質問《しつもん》は 難《むずか》しいです。",
        "exVi": "Câu hỏi này khó.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "v-shizuka",
        "jp": "静か",
        "reading": "しずか",
        "vi": "yên tĩnh",
        "ex": "教室《きょうしつ》は 静《しず》かです。",
        "exVi": "Lớp học yên tĩnh.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w617",
        "jp": "おいしい",
        "reading": "おいしい",
        "vi": "ngon",
        "ex": "食堂《しょくどう》の 料理《りょうり》は おいしいです。",
        "exVi": "Món ăn ở nhà ăn rất ngon.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-n4-必要",
        "jp": "必要",
        "reading": "ひつよう",
        "vi": "cần thiết",
        "ex": "授業《じゅぎょう》に 辞書《じしょ》が 必要《ひつよう》です。",
        "exVi": "Trong giờ học cần có từ điển.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-n4-大切",
        "jp": "大切",
        "reading": "たいせつ",
        "vi": "quan trọng",
        "ex": "毎日《まいにち》の 復習《ふくしゅう》は 大切《たいせつ》です。",
        "exVi": "Việc ôn bài mỗi ngày rất quan trọng.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-01",
        "jp": "いい",
        "reading": "いい",
        "vi": "tốt / hay",
        "ex": "とても いい 質問《しつもん》ですね。",
        "exVi": "Đó là một câu hỏi rất hay.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-02",
        "jp": "悪い",
        "reading": "わるい",
        "vi": "xấu / kém",
        "ex": "今日《きょう》は 天気《てんき》が 悪《わる》いです。",
        "exVi": "Hôm nay thời tiết xấu.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-03",
        "jp": "大きい",
        "reading": "おおきい",
        "vi": "to / lớn",
        "ex": "あの 教室《きょうしつ》は 大《おお》きいです。",
        "exVi": "Phòng học kia lớn.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-04",
        "jp": "小さい",
        "reading": "ちいさい",
        "vi": "nhỏ / bé",
        "ex": "字《じ》が 少《すこ》し 小《ちい》さいです。",
        "exVi": "Chữ hơi nhỏ một chút.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-05",
        "jp": "新しい",
        "reading": "あたらしい",
        "vi": "mới",
        "ex": "新《あたら》しい 教科書《きょうかしょ》を 買《か》いました。",
        "exVi": "Tôi đã mua sách giáo khoa mới.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-06",
        "jp": "古い",
        "reading": "ふるい",
        "vi": "cũ",
        "ex": "この 辞書《じしょ》は 少《すこ》し 古《ふる》いです。",
        "exVi": "Cuốn từ điển này hơi cũ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-07",
        "jp": "高い",
        "reading": "たかい",
        "vi": "cao / đắt",
        "ex": "この 教科書《きょうかしょ》は 高《たか》いです。",
        "exVi": "Cuốn sách giáo khoa này đắt.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-08",
        "jp": "安い",
        "reading": "やすい",
        "vi": "rẻ",
        "ex": "学校《がっこう》の 食堂《しょくどう》は 安《やす》いです。",
        "exVi": "Nhà ăn của trường rất rẻ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-09",
        "jp": "多い",
        "reading": "おおい",
        "vi": "nhiều",
        "ex": "今日《きょう》は 宿題《しゅくだい》が 多《おお》いです。",
        "exVi": "Hôm nay có nhiều bài tập.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-10",
        "jp": "少ない",
        "reading": "すくない",
        "vi": "ít",
        "ex": "この クラスは 学生《がくせい》が 少《すく》ないです。",
        "exVi": "Lớp này có ít học sinh.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-11",
        "jp": "早い",
        "reading": "はやい",
        "vi": "sớm / nhanh",
        "ex": "朝《あさ》 早《はや》く 学校《がっこう》へ 行《い》きます。",
        "exVi": "Buổi sáng tôi đến trường sớm.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-12",
        "jp": "遅い",
        "reading": "おそい",
        "vi": "muộn / chậm",
        "ex": "夜《よる》 遅《おそ》くまで 勉強《べんきょう》します。",
        "exVi": "Tôi học đến khuya.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-13",
        "jp": "長い",
        "reading": "ながい",
        "vi": "dài",
        "ex": "今日《きょう》の 授業《じゅぎょう》は 長《なが》いです。",
        "exVi": "Tiết học hôm nay dài.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-14",
        "jp": "短い",
        "reading": "みじかい",
        "vi": "ngắn",
        "ex": "休《やす》み 時間《じかん》は 短《みじか》いです。",
        "exVi": "Thời gian nghỉ giải lao ngắn.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-15",
        "jp": "近い",
        "reading": "ちかい",
        "vi": "gần",
        "ex": "駅《えき》から 学校《がっこう》まで 近《ちか》いです。",
        "exVi": "Từ ga đến trường rất gần.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-16",
        "jp": "遠い",
        "reading": "とおい",
        "vi": "xa",
        "ex": "寮《りょう》から 学校《がっこう》は 遠《とお》いです。",
        "exVi": "Từ ký túc xá đến trường khá xa.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-17",
        "jp": "広い",
        "reading": "ひろい",
        "vi": "rộng",
        "ex": "図書館《としょかん》は 広《ひろ》くて 静《しず》かです。",
        "exVi": "Thư viện rộng và yên tĩnh.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-18",
        "jp": "狭い",
        "reading": "せまい",
        "vi": "hẹp / chật",
        "ex": "この 部屋《へや》は 少《すこ》し 狭《せま》いです。",
        "exVi": "Phòng này hơi chật.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-19",
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "sáng / vui vẻ",
        "ex": "窓《まど》が 大《おお》きくて 教室《きょうしつ》が 明《あか》るいです。",
        "exVi": "Cửa sổ lớn nên lớp học sáng sủa.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-20",
        "jp": "暗い",
        "reading": "くらい",
        "vi": "tối",
        "ex": "電気《でんき》を 消《け》すと 暗《くら》いです。",
        "exVi": "Tắt đèn đi thì tối.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-21",
        "jp": "楽しい",
        "reading": "たのしい",
        "vi": "vui vẻ",
        "ex": "日本語《にほんご》の 授業《じゅぎょう》は 楽《たの》しいです。",
        "exVi": "Giờ học tiếng Nhật rất vui.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-22",
        "jp": "つまらない",
        "reading": "つまらない",
        "vi": "nhàm chán",
        "ex": "この 本《ほん》は 少《すこ》し つまらないです。",
        "exVi": "Cuốn sách này hơi chán.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-23",
        "jp": "面白い",
        "reading": "おもしろい",
        "vi": "thú vị / buồn cười",
        "ex": "先生《せんせい》の 話《はなし》は 面白《おもしろ》いです。",
        "exVi": "Câu chuyện của cô giáo rất thú vị.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-24",
        "jp": "忙しい",
        "reading": "いそがしい",
        "vi": "bận rộn",
        "ex": "今週《こんしゅう》は テストで 忙《いそが》しいです。",
        "exVi": "Tuần này tôi bận vì có bài kiểm tra.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-25",
        "jp": "優しい",
        "reading": "やさしい",
        "vi": "hiền / dịu dàng / dễ",
        "ex": "田中《たなか》先生《せんせい》は とても 優《やさ》しいです。",
        "exVi": "Cô Tanaka rất hiền.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-26",
        "jp": "厳しい",
        "reading": "きびしい",
        "vi": "nghiêm khắc",
        "ex": "出席《しゅっせき》の ルールは 厳《きび》しいです。",
        "exVi": "Quy định điểm danh rất nghiêm.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-27",
        "jp": "眠い",
        "reading": "ねむい",
        "vi": "buồn ngủ",
        "ex": "午後《ごご》の 授業《じゅぎょう》は 少《すこ》し 眠《ねむ》いです。",
        "exVi": "Tiết học buổi chiều hơi buồn ngủ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-28",
        "jp": "暑い",
        "reading": "あつい",
        "vi": "nóng (thời tiết)",
        "ex": "教室《きょうしつ》が 暑《あつ》いから、窓《まど》を 開《あ》けます。",
        "exVi": "Phòng học nóng nên tôi mở cửa sổ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-29",
        "jp": "寒い",
        "reading": "さむい",
        "vi": "lạnh (thời tiết)",
        "ex": "朝《あさ》は とても 寒《さむ》いです。",
        "exVi": "Buổi sáng trời rất lạnh.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-30",
        "jp": "暖かい",
        "reading": "あたたかい",
        "vi": "ấm áp",
        "ex": "春《はる》は 暖《あたた》かくて 気持《きも》ちが いいです。",
        "exVi": "Mùa xuân ấm áp và dễ chịu.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-31",
        "jp": "涼しい",
        "reading": "すずしい",
        "vi": "mát mẻ",
        "ex": "エアコンを つけると 涼《すず》しいです。",
        "exVi": "Bật máy lạnh lên thì mát mẻ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-32",
        "jp": "素晴らしい",
        "reading": "すばらしい",
        "vi": "tuyệt vời",
        "ex": "みんなの 発表《はっぴょう》は 素晴《すば》らしかったです。",
        "exVi": "Bài thuyết trình của mọi người thật tuyệt.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l1-adj-34",
        "jp": "きれい",
        "reading": "きれい",
        "vi": "đẹp / sạch sẽ",
        "ex": "教室《きょうしつ》は いつも きれいです。",
        "exVi": "Phòng học lúc nào cũng sạch sẽ.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-35",
        "jp": "元気",
        "reading": "げんき",
        "vi": "khỏe mạnh / năng động",
        "ex": "先生《せんせい》、今日《きょう》も お元気《げんき》ですか。",
        "exVi": "Thầy ơi, hôm nay thầy vẫn khỏe chứ ạ?",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-37",
        "jp": "便利",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "電子《でんし》辞書《じしょ》は とても 便利《べんり》です。",
        "exVi": "Kim từ điển rất tiện lợi.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-38",
        "jp": "不便",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "傘《かさ》が ないと 雨《あめ》の 日《ひ》は 不便《ふべん》です。",
        "exVi": "Không có ô thì ngày mưa rất bất tiện.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-39",
        "jp": "上手",
        "reading": "じょうず",
        "vi": "giỏi / khéo",
        "ex": "ミンさんは 漢字《かんじ》を 書《か》くのが 上手《じょうず》です。",
        "exVi": "Minh viết chữ Kanji rất giỏi.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-40",
        "jp": "下手",
        "reading": "へた",
        "vi": "kém / vụng",
        "ex": "私《わたし》は まだ 発音《はつおん》が 下手《へた》です。",
        "exVi": "Tôi phát âm vẫn còn kém.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-41",
        "jp": "好き",
        "reading": "すき",
        "vi": "thích",
        "ex": "日本語《にほんご》の 勉強《べんきょう》が 好《す》きです。",
        "exVi": "Tôi thích học tiếng Nhật.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-43",
        "jp": "有名",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "ex": "この 大学《だいがく》は 日本《にほん》で 有名《ゆうめい》です。",
        "exVi": "Trường đại học này nổi tiếng ở Nhật.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-44",
        "jp": "真面目",
        "reading": "まじめ",
        "vi": "chăm chỉ / nghiêm túc",
        "ex": "リンさんは とても 真面目《まじめ》な 学生《がくせい》です。",
        "exVi": "Linh là học sinh rất chăm chỉ.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l1-adj-48",
        "jp": "暇",
        "reading": "ひま",
        "vi": "rảnh rỗi",
        "ex": "日曜日《にちようび》は 暇《ひま》ですから、復習《ふくしゅう》します。",
        "exVi": "Chủ nhật rảnh nên tôi sẽ ôn bài.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l1-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "v-yukkuri",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "ゆっくり 話《はな》してください。",
        "exVi": "Cô nói chậm giúp em.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l1-adv-itsumo",
        "jp": "いつも",
        "reading": "いつも",
        "vi": "luôn luôn",
        "ex": "いつも 八時《はちじ》に 学校《がっこう》へ 来《き》ます。",
        "exVi": "Tôi luôn đến trường lúc 8 giờ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l1-adv-yoku",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường / rõ ràng",
        "ex": "先生《せんせい》の 話《はなし》が よく 分《わ》かります。",
        "exVi": "Tôi hiểu rõ lời thầy giáo nói.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l1-adv-tokidoki",
        "jp": "ときどき",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "ときどき 図書館《としょかん》で 勉強《べんきょう》します。",
        "exVi": "Thỉnh thoảng tôi học ở thư viện.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l1-adv-sukoshi",
        "jp": "少し",
        "reading": "すこし",
        "vi": "một chút",
        "ex": "日本語《にほんご》が 少《すこ》し 分《わ》かります。",
        "exVi": "Tôi hiểu một chút tiếng Nhật.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l1-adv-totemo",
        "jp": "とても",
        "reading": "とても",
        "vi": "rất",
        "ex": "この 辞書《じしょ》は とても 便利《べんり》です。",
        "exVi": "Cuốn từ điển này rất tiện lợi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l1-adv-amari",
        "jp": "あまり",
        "reading": "あまり",
        "vi": "không ... lắm (đi với phủ định)",
        "ex": "今日《きょう》の テストは あまり 難《むずか》しくないです。",
        "exVi": "Bài kiểm tra hôm nay không khó lắm.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l1-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l1-emergency-0",
        "jp": "遅れてすみません",
        "reading": "おくれてすみません",
        "vi": "em đến muộn, xin lỗi",
        "ex": "すみません、電車《でんしゃ》が 遅《おく》れて 遅《おく》れてしまいました。",
        "exVi": "Em xin lỗi, vì tàu trễ nên em đến muộn ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-1",
        "jp": "質問があります",
        "reading": "しつもんがあります",
        "vi": "em có câu hỏi",
        "ex": "先生《せんせい》、この 問題《もんだい》について 質問《しつもん》が あります。",
        "exVi": "Thầy/cô ơi, em có câu hỏi về bài tập này ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-2",
        "jp": "トイレに行ってもいいですか",
        "reading": "トイレにいってもいいですか",
        "vi": "em đi vệ sinh được không",
        "ex": "すみません、今《いま》 トイレに 行《い》っても いいですか。",
        "exVi": "Xin phép thầy/cô, bây giờ em đi vệ sinh được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-3",
        "jp": "宿題を忘れました",
        "reading": "しゅくだいをわすれました",
        "vi": "em quên bài tập",
        "ex": "すみません、今日《きょう》 宿題《しゅくだい》を 忘《わす》れました。",
        "exVi": "Em xin lỗi, hôm nay em quên mang bài tập về nhà rồi ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-4",
        "jp": "どういう意味ですか",
        "reading": "どういういみですか",
        "vi": "nghĩa là gì",
        "ex": "この 漢字《かんじ》は どういう 意味《いみ》ですか。",
        "exVi": "Chữ Hán này có nghĩa là gì vậy ạ?",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-5",
        "jp": "日本語で何と言いますか",
        "reading": "にほんごでなんといいますか",
        "vi": "tiếng Nhật nói thế nào",
        "ex": "「Từ điển」は 日本語《にほんご》で 何《なん》と 言《い》いますか。",
        "exVi": "‘Từ điển’ trong tiếng Nhật nói thế nào ạ?",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-6",
        "jp": "ちょっと待ってください",
        "reading": "ちょっとまってください",
        "vi": "đợi em một chút",
        "ex": "ノートを 出《だ》しますから、ちょっと 待《ま》ってください。",
        "exVi": "Để em lấy vở ra, xin đợi em một chút ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-7",
        "jp": "お疲れ様でした",
        "reading": "おつかれさまでした",
        "vi": "cảm ơn thầy/cô đã vất vả",
        "ex": "先生《せんせい》、今日《きょう》も 授業《じゅぎょう》 お疲《つか》れ様《さま》でした。",
        "exVi": "Thầy/cô ơi, hôm nay dạy học cũng vất vả rồi ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-8",
        "jp": "もう一度言ってください",
        "reading": "もういちどいってください",
        "vi": "nói lại một lần nữa giúp em",
        "ex": "すみません、もう一度《いちど》 ゆっくり 言《い》ってください。",
        "exVi": "Xin lỗi, thầy/cô nói lại một lần nữa chậm hơn giúp em ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-9",
        "jp": "ゆっくり話してください",
        "reading": "ゆっくりはなしてください",
        "vi": "nói chậm giúp em",
        "ex": "早《はや》くて 分《わ》かりませんから、ゆっくり 話《はな》してください。",
        "exVi": "Nhanh quá em không hiểu kịp, xin hãy nói chậm giúp em ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-10",
        "jp": "書いてください",
        "reading": "かいてください",
        "vi": "viết ra giúp em",
        "ex": "黒板《こくばん》に 漢字《かんじ》で 書《か》いてください。",
        "exVi": "Xin hãy viết bằng chữ Hán lên bảng giúp em ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-11",
        "jp": "見せてください",
        "reading": "みせてください",
        "vi": "cho em xem với",
        "ex": "その プリントを ちょっと 見《み》せてください。",
        "exVi": "Cho mình xem qua tờ bài tập đó một chút với.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-12",
        "jp": "貸してください",
        "reading": "かしてください",
        "vi": "cho em mượn với",
        "ex": "ペンを 忘《わす》れたので、一本《いっぽん》 貸《か》してください。",
        "exVi": "Mình quên bút rồi, cho mình mượn một cây với.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-13",
        "jp": "忘れました",
        "reading": "わすれました",
        "vi": "em quên rồi",
        "ex": "あっ、教科《きょうか》書《しょ》を 家《いえ》に 忘《わす》れました。",
        "exVi": "Á, em quên sách giáo khoa ở nhà rồi.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-14",
        "jp": "分かりました",
        "reading": "わかりました",
        "vi": "em hiểu rồi",
        "ex": "はい、宿題《しゅくだい》の やり方《かた》が 分《わ》かりました。",
        "exVi": "Vâng, em hiểu cách làm bài tập rồi ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-15",
        "jp": "大丈夫です",
        "reading": "だいじょうぶです",
        "vi": "em không sao / được ạ",
        "ex": "テストの 準備《じゅんび》は もう 大丈夫《だいじょうぶ》です。",
        "exVi": "Việc chuẩn bị cho bài kiểm tra đã ổn rồi ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-16",
        "jp": "すみません、聞こえません",
        "reading": "すみません、きこえません",
        "vi": "xin lỗi, em nghe không rõ",
        "ex": "すみません、後《うし》ろの 席《せき》なので よく 聞《き》こえません。",
        "exVi": "Xin lỗi, em ngồi bàn cuối nên nghe không rõ lắm ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-17",
        "jp": "明日、休みます",
        "reading": "あした、やすみます",
        "vi": "ngày mai em nghỉ",
        "ex": "用事《ようじ》が あるので、明日《あした》 学校《がっこう》を 休《やす》みます。",
        "exVi": "Vì có việc bận nên ngày mai em xin nghỉ học ạ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "v-ohayou",
        "jp": "おはようございます",
        "reading": "おはようございます",
        "vi": "chào buổi sáng (lịch sự)",
        "ex": "先生《せんせい》、おはようございます。",
        "exVi": "Em chào cô ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-konnichiwa",
        "jp": "こんにちは",
        "reading": "こんにちは",
        "vi": "xin chào (ban ngày)",
        "ex": "こんにちは、リンです。",
        "exVi": "Xin chào, em là Linh.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-konbanwa",
        "jp": "こんばんは",
        "reading": "こんばんは",
        "vi": "chào buổi tối",
        "ex": "こんばんは、先生《せんせい》。",
        "exVi": "Em chào cô buổi tối ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-arigatou",
        "jp": "ありがとうございます",
        "reading": "ありがとうございます",
        "vi": "cảm ơn (lịch sự)",
        "ex": "ありがとうございます、先生《せんせい》。",
        "exVi": "Em cảm ơn cô ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-sumimasen",
        "jp": "すみません",
        "reading": "すみません",
        "vi": "xin lỗi / cho em hỏi",
        "ex": "すみません、もう一度《いちど》お願《ねが》いします。",
        "exVi": "Xin lỗi cô, cô nói lại một lần nữa giúp em.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-hai",
        "jp": "はい",
        "reading": "はい",
        "vi": "vâng / dạ",
        "ex": "はい、分《わ》かります。",
        "exVi": "Vâng, em hiểu ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-iie",
        "jp": "いいえ",
        "reading": "いいえ",
        "vi": "không (phủ định lịch sự)",
        "ex": "いいえ、難《むずか》しくないです。",
        "exVi": "Không, không khó đâu.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-sayounara",
        "jp": "さようなら",
        "reading": "さようなら",
        "vi": "tạm biệt",
        "ex": "先生《せんせい》、さようなら。",
        "exVi": "Em chào cô, em về ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-wakarimasu",
        "jp": "分かります",
        "reading": "わかります",
        "vi": "hiểu / biết",
        "ex": "はい、分《わ》かります。",
        "exVi": "Vâng, em hiểu.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-wakarimasen",
        "jp": "分かりません",
        "reading": "わかりません",
        "vi": "không hiểu",
        "ex": "すみません、分《わ》かりません。",
        "exVi": "Xin lỗi cô, em không hiểu.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-mouichido",
        "jp": "もう一度",
        "reading": "もういちど",
        "vi": "một lần nữa",
        "ex": "もう一度《いちど》お願《ねが》いします。",
        "exVi": "Cô nói lại một lần nữa giúp em.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-onegaishimasu",
        "jp": "お願いします",
        "reading": "おねがいします",
        "vi": "làm ơn / nhờ bạn",
        "ex": "もう一度《いちど》、お願《ねが》いします。",
        "exVi": "Làm ơn nói lại một lần nữa.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-daijoubu",
        "jp": "大丈夫",
        "reading": "だいじょうぶ",
        "vi": "ổn / không sao",
        "ex": "大丈夫《だいじょうぶ》です。簡単《かんたん》です。",
        "exVi": "Không sao đâu. Dễ mà.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-iidesu",
        "jp": "いいです",
        "reading": "いいです",
        "vi": "được / tốt",
        "ex": "はい、いいですよ。",
        "exVi": "Ừ, được chứ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "v-douzo",
        "jp": "どうぞ",
        "reading": "どうぞ",
        "vi": "xin mời",
        "ex": "質問《しつもん》、どうぞ。",
        "exVi": "Mời em đặt câu hỏi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w1",
        "jp": "はじめまして",
        "reading": "はじめまして",
        "vi": "Rất vui được gặp anh/chị",
        "ex": "はじめまして、リンです。",
        "exVi": "Rất vui được gặp bạn, mình là Linh.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w2",
        "jp": "（どうぞ）よろしくお願いします",
        "reading": "（どうぞ）よろしくおねがいします",
        "vi": "Rất mong được sự giúp đỡ của anh/chị",
        "ex": "これから どうぞ よろしく お願《ねが》いします。",
        "exVi": "Từ nay rất mong được bạn giúp đỡ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w3",
        "jp": "こちらこそ",
        "reading": "こちらこそ",
        "vi": "Chính tôi cũng thế",
        "ex": "こちらこそ、よろしく お願《ねが》いします。",
        "exVi": "Chính tôi cũng rất mong được giúp đỡ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w4",
        "jp": "あのう",
        "reading": "あのう",
        "vi": "à, ờ…",
        "ex": "あのう、少《すこ》し よろしいですか。",
        "exVi": "À, cho em hỏi một chút được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w7",
        "jp": "そうですか",
        "reading": "そうですか",
        "vi": "Thế à, vậy à",
        "ex": "そうですか。わかりました。",
        "exVi": "Thế à. Em hiểu rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w44",
        "jp": "お国はどちらですか。",
        "reading": "おくにはどちらですか。",
        "vi": "Bạn là người nước nào?",
        "ex": "すみません、お国《くに》は どちらですか。",
        "exVi": "Xin lỗi, bạn là người nước nào vậy?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w6",
        "jp": "あのう、すみません。",
        "reading": "あのう、すみません。",
        "vi": "à, xin lỗi cho em hỏi…",
        "ex": "あのう、すみません。図書館《としょかん》は どこですか。",
        "exVi": "À xin lỗi, thư viện ở đâu vậy ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w10",
        "jp": "あ（っ）",
        "reading": "あ（っ）",
        "vi": "A!",
        "ex": "あ（っ）、ペンを 忘《わす》れました。",
        "exVi": "Á, mình quên bút rồi!",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w11",
        "jp": "わあ",
        "reading": "わあ",
        "vi": "Ôi, chà!",
        "ex": "わあ、きれいですね。",
        "exVi": "Ồ, đẹp quá nhỉ!",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w12",
        "jp": "同じですね",
        "reading": "おなじですね",
        "vi": "Giống nhau nhỉ!",
        "ex": "趣味《しゅみ》が 同《おな》じですね。",
        "exVi": "Sở thích giống nhau nhỉ!",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w14",
        "jp": "（どうも）ありがとうございます",
        "reading": "（どうも）ありがとうございます",
        "vi": "(Xin) cảm ơn rất nhiều",
        "ex": "教《おし》えて くれて、どうも ありがとうございます。",
        "exVi": "Cảm ơn bạn rất nhiều vì đã chỉ giúp.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w19",
        "jp": "いいですね",
        "reading": "いいですね",
        "vi": "Thích nhỉ! / Hay quá nhỉ! / Được đấy!",
        "ex": "一緒《いっしょ》に 勉強《べんきょう》しましょうか。— いいですね。",
        "exVi": "Cùng học nhé? — Hay quá!",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w20",
        "jp": "えっ",
        "reading": "えっ",
        "vi": "Sao cơ? / Hả?",
        "ex": "えっ、明日《あした》 テストが あるんですか。",
        "exVi": "Hả, ngày mai có bài kiểm tra à?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w21",
        "jp": "へえ",
        "reading": "へえ",
        "vi": "À, thế à! / Ồ!",
        "ex": "へえ、そうなんですか。",
        "exVi": "Ồ, thế à!",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l1-exp-phr-1",
        "jp": "職員室はどこですか",
        "reading": "しょくいんしつはどこですか",
        "vi": "Phòng giáo viên ở đâu ạ?",
        "ex": "すみません、職員室《しょくいんしつ》は どこですか。",
        "exVi": "Xin lỗi, phòng giáo viên ở đâu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-2",
        "jp": "廊下を走らないでください",
        "reading": "ろうかをはしらないでください",
        "vi": "Xin đừng chạy ở hành lang.",
        "ex": "危《あぶ》ないから、廊下《ろうか》を 走《はし》らないでください。",
        "exVi": "Vì nguy hiểm nên xin đừng chạy ở hành lang.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-3",
        "jp": "下駄箱で靴を履き替えます",
        "reading": "げたばこでくつをはきかえます",
        "vi": "Đổi giày sang dép đi trong trường ở tủ giày.",
        "ex": "校門《こうもん》を 入《はい》ったら、下駄箱《げたばこ》で 靴《くつ》を 履《は》き替《か》えます。",
        "exVi": "Vào cổng trường rồi thì đổi giày ở tủ giày.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-4",
        "jp": "保健室に行ってもいいですか",
        "reading": "ほけんしつにいってもいいですか",
        "vi": "Em xuống phòng y tế được không ạ?",
        "ex": "頭《あたま》が 痛《いた》いので、保健室《ほけんしつ》へ 行《い》ってもいいですか。",
        "exVi": "Vì em đau đầu nên em xuống phòng y tế được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-5",
        "jp": "図書館で本を借りてもいいですか",
        "reading": "としょかんでほんをかりてもいいですか",
        "vi": "Mượn sách ở thư viện được không ạ?",
        "ex": "すみません、図書館《としょかん》で この 本《ほん》を 借《か》りてもいいですか。",
        "exVi": "Xin lỗi, em mượn quyển sách này ở thư viện được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-6",
        "jp": "校庭に集まってください",
        "reading": "こうていにあつまってください",
        "vi": "Mọi người hãy tập trung ở sân trường.",
        "ex": "十時《じゅうじ》までに 校庭《こうてい》に 集《あつ》まってください。",
        "exVi": "Hãy tập trung ở sân trường trước 10 giờ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-7",
        "jp": "階段で気をつけてください",
        "reading": "かいだんできをつけてください",
        "vi": "Hãy cẩn thận khi đi cầu thang nhé.",
        "ex": "雨《あめ》の 日《ひ》は 階段《かいだん》で 気《き》をつけてください。",
        "exVi": "Ngày mưa hãy cẩn thận ở cầu thang nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-8",
        "jp": "食堂で昼ご飯を食べませんか",
        "reading": "しょくどうでひるごはんをたべませんか",
        "vi": "Cùng ăn cơm trưa ở nhà ăn không?",
        "ex": "授業《じゅぎょう》の 後《あと》で、食堂《しょくどう》で 昼《ひる》ご飯《はん》を 食《た》べませんか。",
        "exVi": "Sau tiết học cùng ăn cơm trưa ở nhà ăn không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-9",
        "jp": "運動場で走りましょう",
        "reading": "うんどうじょうではしりましょう",
        "vi": "Cùng chạy ở sân vận động nhé.",
        "ex": "部活《ぶかつ》では 運動場《うんどうじょう》で 走《はし》りましょう。",
        "exVi": "Trong giờ câu lạc bộ mình cùng chạy ở sân vận động nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l1-exp-phr-10",
        "jp": "掲示板を見ておいてください",
        "reading": "けいじばんをみておいてください",
        "vi": "Hãy xem trước bảng thông báo nhé.",
        "ex": "帰《かえ》る 前《まえ》に 掲示板《けいじばん》を 見《み》ておいてください。",
        "exVi": "Trước khi về hãy xem trước bảng thông báo nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      }
    ]
  },
  {
    "id": "l1-ref-0",
    "title": "Quốc gia, ngôn ngữ",
    "items": [
      {
        "id": "jpd-vocab-w69",
        "jp": "イタリア",
        "reading": "イタリア",
        "vi": "Ý",
        "ex": "クラスメートに イタリアから 来《き》た 人《ひと》が います。",
        "exVi": "Trong lớp có một bạn đến từ Ý.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w70",
        "jp": "オーストラリア",
        "reading": "オーストラリア",
        "vi": "Úc",
        "ex": "夏休《なつやす》みに オーストラリアへ 留学《りゅうがく》したいです。",
        "exVi": "Kỳ nghỉ hè tôi muốn đi du học Úc.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w72",
        "jp": "タイ",
        "reading": "タイ",
        "vi": "Thái Lan",
        "ex": "タイの 留学生《りゅうがくせい》と 食堂《しょくどう》で 話《はな》しました。",
        "exVi": "Tôi đã nói chuyện với du học sinh Thái Lan ở căng tin.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w74",
        "jp": "ロシア",
        "reading": "ロシア",
        "vi": "Nga",
        "ex": "ロシアの 音楽《おんがく》について 発表《はっぴょう》します。",
        "exVi": "Tôi sẽ thuyết trình về âm nhạc Nga.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w75",
        "jp": "ブラジル",
        "reading": "ブラジル",
        "vi": "Brazil",
        "ex": "ブラジルは サッカーが とても 有名《ゆうめい》です。",
        "exVi": "Brazil rất nổi tiếng về bóng đá.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w77",
        "jp": "ドイツ",
        "reading": "ドイツ",
        "vi": "Đức",
        "ex": "来年《らいねん》、ドイツへ 交換《こうかん》留学《りゅうがく》に 行《い》きます。",
        "exVi": "Năm sau tôi sẽ đi trao đổi sinh viên sang Đức.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w78",
        "jp": "フランス",
        "reading": "フランス",
        "vi": "Pháp",
        "ex": "図書館《としょかん》で フランスの 本《ほん》を 借《か》りました。",
        "exVi": "Tôi đã mượn sách về nước Pháp ở thư viện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w79",
        "jp": "スイス",
        "reading": "スイス",
        "vi": "Thụy Sĩ",
        "ex": "スイスは 山《やま》が きれいで 静《しず》かな 国《くに》です。",
        "exVi": "Thụy Sĩ là đất nước có núi đẹp và yên bình.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w82",
        "jp": "英語",
        "reading": "えいご",
        "vi": "Tiếng Anh",
        "ex": "木曜日《もくようび》の 午前《ごぜん》に 英語《えいご》の 授業《じゅぎょう》が あります。",
        "exVi": "Sáng thứ Năm có tiết tiếng Anh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w83",
        "jp": "インド",
        "reading": "インド",
        "vi": "Ấn Độ",
        "ex": "インドの 友達《ともだち》と カレーを 作《つく》りました。",
        "exVi": "Tôi đã làm món cà ri cùng bạn người Ấn Độ.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-1",
    "title": "Địa danh",
    "items": [
      {
        "id": "jpd-vocab-w86",
        "jp": "北海道",
        "reading": "ほっかいどう",
        "vi": "Tỉnh/Đảo Hokkaido",
        "ex": "冬休《ふゆやす》みに 北海道《ほっかいどう》へ 旅行《りょこう》に 行《い》きます。",
        "exVi": "Kỳ nghỉ đông tôi đi du lịch Hokkaido.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-2",
    "title": "Nghề nghiệp",
    "items": [
      {
        "id": "jpd-vocab-w106",
        "jp": "仕事",
        "reading": "しごと",
        "vi": "Công việc, nghề nghiệp",
        "ex": "放課後《ほうかご》に コンビニで 仕事《しごと》を しています。",
        "exVi": "Sau giờ học tôi làm việc ở cửa hàng tiện lợi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w110",
        "jp": "教師",
        "reading": "きょうし",
        "vi": "Giáo viên",
        "ex": "将来《しょうらい》は 日本語《にほんご》の 教師《きょうし》に なりたいです。",
        "exVi": "Tương lai tôi muốn trở thành giáo viên tiếng Nhật.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w111",
        "jp": "会社員",
        "reading": "かいしゃいん",
        "vi": "Nhân viên công ty",
        "ex": "卒業《そつぎょう》したら 日本《にほん》の 会社員《かいしゃいん》に なります。",
        "exVi": "Tốt nghiệp xong tôi sẽ làm nhân viên công ty Nhật.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w113",
        "jp": "店員",
        "reading": "てんいん",
        "vi": "Nhân viên bán hàng",
        "ex": "売店《ばいてん》の 店員《てんいん》さんに ペンを 買《か》いました。",
        "exVi": "Tôi mua bút từ nhân viên quầy bán hàng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w114",
        "jp": "アルバイト",
        "reading": "アルバイト",
        "vi": "Việc làm thêm",
        "ex": "学校《がっこう》が 終《お》わってから アルバイトを します。",
        "exVi": "Tan học xong tôi đi làm thêm.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-3",
    "title": "Buổi trong ngày & thời điểm",
    "items": [
      {
        "id": "jpd-vocab-w125",
        "jp": "昼",
        "reading": "ひる",
        "vi": "Buổi trưa",
        "ex": "昼《ひる》は 校庭《こうてい》の ベンチで 弁当《べんとう》を 食《た》べます。",
        "exVi": "Buổi trưa tôi ăn cơm hộp ở ghế đá sân trường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w126",
        "jp": "週末",
        "reading": "しゅうまつ",
        "vi": "cuối tuần",
        "ex": "週末《しゅうまつ》に 図書館《としょかん》で テストの 勉強《べんきょう》をします。",
        "exVi": "Cuối tuần tôi ôn thi ở thư viện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w127",
        "jp": "夜",
        "reading": "よる",
        "vi": "Buổi tối, ban đêm",
        "ex": "夜《よる》、寝《ね》る 前《まえ》に 単語《たんご》を 覚《おぼ》えます。",
        "exVi": "Buổi tối trước khi ngủ tôi học thuộc từ vựng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w128",
        "jp": "1年",
        "reading": "いちねん",
        "vi": "1 năm; năm thứ nhất",
        "ex": "日本語学校《にほんごがっこう》で 一年《いちねん》 勉強《べんきょう》しました。",
        "exVi": "Tôi đã học ở trường tiếng Nhật được một năm.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-4",
    "title": "tháng",
    "items": [
      {
        "id": "jpd-vocab-w135",
        "jp": "誕生日",
        "reading": "たんじょうび",
        "vi": "Sinh nhật",
        "ex": "来月《らいげつ》の 十二日《じゅうににち》は 友達《ともだち》の 誕生日《たんじょうび》です。",
        "exVi": "Ngày 12 tháng sau là sinh nhật bạn tôi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w136",
        "jp": "〜月",
        "reading": "〜がつ",
        "vi": "Tháng ~",
        "ex": "四月《しがつ》から 新《あたら》しい クラスが 始《はじ》まります。",
        "exVi": "Lớp học mới bắt đầu từ tháng Tư.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w137",
        "jp": "〜日",
        "reading": "〜にち／〜か",
        "vi": "Ngày ~ / ~ ngày",
        "ex": "今月《こんげつ》の 二十日《はつか》に スピーチ大会《たいかい》が あります。",
        "exVi": "Ngày 20 tháng này có cuộc thi hùng biện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w138",
        "jp": "〜時",
        "reading": "〜じ",
        "vi": "~ giờ",
        "ex": "一時間目《いちじかんめ》は 朝《あさ》 九時《くじ》から 始《はじ》まります。",
        "exVi": "Tiết 1 bắt đầu từ 9 giờ sáng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w139",
        "jp": "〜分",
        "reading": "〜ふん／〜ぷん",
        "vi": "~ phút",
        "ex": "家《いえ》から 学校《がっこう》まで 歩《ある》いて 十五分《じゅうごふん》です。",
        "exVi": "Từ nhà đi bộ đến trường mất 15 phút.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w140",
        "jp": "〜時半",
        "reading": "〜じはん",
        "vi": "~ giờ rưỡi (30 phút)",
        "ex": "授業《じゅぎょう》は 午後《ごご》 三時半《さんじはん》に 終《お》わります。",
        "exVi": "Buổi học kết thúc lúc 3 giờ rưỡi chiều.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w141",
        "jp": "〜曜日",
        "reading": "〜ようび",
        "vi": "Thứ ~",
        "ex": "毎週《まいしゅう》 月曜日《げつようび》に 漢字《かんじ》の テストがあります。",
        "exVi": "Thứ Hai hàng tuần đều có bài kiểm tra Kanji.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-5",
    "title": "Mùa",
    "items": [
      {
        "id": "jpd-vocab-w148",
        "jp": "春",
        "reading": "はる",
        "vi": "Mùa xuân",
        "ex": "春《はる》に 校庭《こうてい》の 桜《さくら》が きれいに 咲《さ》きます。",
        "exVi": "Mùa xuân hoa anh đào ở sân trường nở rất đẹp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w149",
        "jp": "夏",
        "reading": "なつ",
        "vi": "Mùa hè (mùa hạ)",
        "ex": "夏《なつ》は 教室《きょうしつ》で エアコンを 使《つか》います。",
        "exVi": "Mùa hè trong lớp học bật điều hòa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w150",
        "jp": "秋",
        "reading": "あき",
        "vi": "Mùa thu",
        "ex": "秋《あき》に 学校《がっこう》の 運動会《うんどうかい》が あります。",
        "exVi": "Mùa thu ở trường có ngày hội thể thao.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w151",
        "jp": "冬",
        "reading": "ふゆ",
        "vi": "Mùa đông",
        "ex": "冬《ふゆ》は 朝《あさ》 寒《さむ》いので 制服《せいふく》の 上《うえ》に コートを 着《き》ます。",
        "exVi": "Mùa đông buổi sáng trời lạnh nên mặc áo khoác ngoài đồng phục.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-6",
    "title": "Đơn vị đếm",
    "items": [
      {
        "id": "jpd-vocab-w154",
        "jp": "〜階",
        "reading": "〜かい／〜がい",
        "vi": "Tầng ~",
        "ex": "私《わたし》たちの 教室《きょうしつ》は 三階《さんがい》の 右側《みぎがわ》です。",
        "exVi": "Phòng học của chúng tôi ở phía bên phải tầng 3.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w155",
        "jp": "〜円",
        "reading": "〜えん",
        "vi": "~ Yên (đơn vị tiền Nhật)",
        "ex": "食堂《しょくどう》の カレーは 四百円《よんひゃくえん》で 安《やす》いです。",
        "exVi": "Cà ri ở căng tin giá 400 yên rất rẻ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w156",
        "jp": "〜つ",
        "reading": "〜つ",
        "vi": "~ cái",
        "ex": "売店《ばいてん》で 消しゴムを 一《ひと》つ 買《か》いました。",
        "exVi": "Tôi đã mua một cục tẩy ở quầy bán đồ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w157",
        "jp": "いくつ",
        "reading": "いくつ",
        "vi": "Mấy cái",
        "ex": "かばんの 中《なか》に 教科書《きょうかしょ》が いくつ ありますか。",
        "exVi": "Trong cặp có mấy quyển sách giáo khoa?",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-7",
    "title": "Tiền & mua sắm",
    "items": [
      {
        "id": "jpd-vocab-w165",
        "jp": "いくら",
        "reading": "いくら",
        "vi": "Bao nhiêu tiền",
        "ex": "この ノートは 一冊《いっさつ》 いくらですか。",
        "exVi": "Quyển vở này giá bao nhiêu tiền một cuốn ạ?",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-8",
    "title": "Cơ sở công cộng",
    "items": [
      {
        "id": "jpd-vocab-w168",
        "jp": "インフォメーション",
        "reading": "インフォメーション",
        "vi": "Quầy thông tin",
        "ex": "迷《まよ》ったら 一階《いっかい》の インフォメーションで 聞《き》きましょう。",
        "exVi": "Nếu lạc đường thì hãy hỏi ở quầy thông tin tầng 1 nhé.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w169",
        "jp": "ATM",
        "reading": "ATM",
        "vi": "Máy rút tiền tự động",
        "ex": "駅《えき》の ATMで お金《かね》を 下《お》ろしてから 登校《とうこう》します。",
        "exVi": "Tôi rút tiền ở cây ATM ngoài ga rồi mới đến trường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w170",
        "jp": "喫煙所",
        "reading": "きつえんじょ",
        "vi": "Chỗ hút thuốc",
        "ex": "キャンパス内《ない》は 喫煙所《きつえんじょ》 以外《いがい》 禁煙《きんえん》です。",
        "exVi": "Trong khuôn viên trường cấm hút thuốc ngoài khu vực quy định.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w172",
        "jp": "レジ",
        "reading": "レジ",
        "vi": "Quầy thu ngân, chỗ tính tiền",
        "ex": "食堂《しょくどう》の レジで お金《かね》を 払《はら》います。",
        "exVi": "Trả tiền ở quầy thu ngân của căng tin.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w173",
        "jp": "地下",
        "reading": "ちか",
        "vi": "Tầng hầm, dưới lòng đất",
        "ex": "体育館《たいいくかん》の 地下《ちか》に 部室《ぶしつ》が あります。",
        "exVi": "Ở tầng hầm nhà thể chất có phòng sinh hoạt câu lạc bộ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w174",
        "jp": "銀行",
        "reading": "ぎんこう",
        "vi": "Ngân hàng",
        "ex": "授業料《じゅぎょうりょう》は 銀行《ぎんこう》から 振《ふ》り込《こ》みます。",
        "exVi": "Học phí chuyển khoản qua ngân hàng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w176",
        "jp": "公園",
        "reading": "こうえん",
        "vi": "Công viên",
        "ex": "放課後《ほうかご》、学校《がっこう》の 隣《となり》の 公園《こうえん》で 話《はな》しました。",
        "exVi": "Sau giờ học tôi nói chuyện ở công viên cạnh trường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w178",
        "jp": "病院",
        "reading": "びょういん",
        "vi": "Bệnh viện",
        "ex": "熱《ねつ》が 下《さ》がらないので、保健室《ほけんしつ》から 病院《びょういん》へ 行《い》きました。",
        "exVi": "Vì sốt không hạ nên từ phòng y tế tôi đã đi bệnh viện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w179",
        "jp": "会社",
        "reading": "かいしゃ",
        "vi": "Công ty",
        "ex": "兄《あに》は 東京《とうきょう》の IT会社《がいしゃ》で 働《はたら》いています。",
        "exVi": "Anh trai tôi làm việc ở một công ty IT tại Tokyo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w180",
        "jp": "郵便局",
        "reading": "ゆうびんきょく",
        "vi": "Bưu điện",
        "ex": "願書《がんしょ》を 郵便局《ゆうびんきょく》から 送《おく》りました。",
        "exVi": "Tôi đã gửi hồ sơ đăng ký qua bưu điện.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-9",
    "title": "Cửa hàng & quán ăn",
    "items": [
      {
        "id": "jpd-vocab-w187",
        "jp": "喫茶店",
        "reading": "きっさてん",
        "vi": "Quán trà, quán cà-phê",
        "ex": "駅前《えきまえ》の 喫茶店《きっさてん》で 友達《ともだち》と レポートを 書《か》きました。",
        "exVi": "Tôi viết báo cáo cùng bạn ở quán cà phê trước ga.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w188",
        "jp": "スーパー",
        "reading": "スーパー",
        "vi": "Siêu thị",
        "ex": "帰り《かえり》に スーパーで お茶《ちゃ》と パンを 買《か》いました。",
        "exVi": "Trên đường về tôi mua trà và bánh mì ở siêu thị.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w189",
        "jp": "100円ショップ",
        "reading": "ひゃくえんショップ",
        "vi": "Cửa hàng đồng giá 100 yên",
        "ex": "100円《ひゃくえん》ショップで ノートや ファイルを 買《か》いました。",
        "exVi": "Tôi đã mua vở và bìa hồ sơ ở cửa hàng 100 yên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w190",
        "jp": "レストラン",
        "reading": "レストラン",
        "vi": "Nhà hàng",
        "ex": "合格《ごうかく》の お祝《いわ》いに レストランで 食《た》べました。",
        "exVi": "Chúng tôi ăn ở nhà hàng để chúc mừng đỗ kỳ thi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w192",
        "jp": "居酒屋",
        "reading": "いざかや",
        "vi": "Quán nhậu kiểu Nhật",
        "ex": "二十歳《はたち》に なったので 友達《ともだち》と 居酒屋《いざかや》へ 行《い》きました。",
        "exVi": "Vì đã tròn 20 tuổi nên tôi đi quán nhậu Nhật cùng bạn bè.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w193",
        "jp": "カフェ",
        "reading": "カフェ",
        "vi": "Quán cà-phê hiện đại",
        "ex": "昼《ひる》に カフェで コーヒーを 飲《の》みながら 復習《ふくしゅう》します。",
        "exVi": "Buổi trưa tôi vừa uống cà phê ở quán vừa ôn bài.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w194",
        "jp": "ファストフード",
        "reading": "ファストフード",
        "vi": "Quán ăn nhanh / Đồ ăn nhanh",
        "ex": "時間《じかん》が ない とき、ファストフードは 便利《べんり》です。",
        "exVi": "Khi không có thời gian thì đồ ăn nhanh rất tiện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w195",
        "jp": "〜屋（例：本屋）",
        "reading": "〜や（れい：ほんや）",
        "vi": "Cửa hàng ~ (ví dụ: hiệu sách)",
        "ex": "駅《えき》の 近《ちか》くの 本屋《ほんや》で 問題集《もんだいしゅう》を 買《か》いました。",
        "exVi": "Tôi đã mua sách bài tập ở hiệu sách gần ga.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w196",
        "jp": "コンビニ",
        "reading": "コンビニ",
        "vi": "Cửa hàng tiện lợi (24/7)",
        "ex": "登校《とうこう》の 前《まえ》に コンビニで プリントを コピーしました。",
        "exVi": "Trước khi đến lớp tôi photo tài liệu ở konbini.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l1-hear-irasshaimase",
        "jp": "いらっしゃいませ",
        "reading": "いらっしゃいませ",
        "vi": "xin kính chào quý khách",
        "ex": "店《みせ》に 入《はい》ると「いらっしゃいませ」と 聞《き》こえます。",
        "exVi": "Bước vào cửa hàng sẽ nghe câu ‘Xin kính chào quý khách’.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Nghe hiểu",
        "layer": "reference"
      },
      {
        "id": "l1-hear-shoushou",
        "jp": "少々お待ちください",
        "reading": "しょうしょうおまちください",
        "vi": "xin vui lòng đợi một chút",
        "ex": "受付《うけつけ》で「少々《しょうしょう》 お待《ま》ちください」と 言《い》われました。",
        "exVi": "Ở quầy tiếp nhận tôi được dặn ‘Xin vui lòng đợi một chút’.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Nghe hiểu",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w15",
        "jp": "注文をお願いします",
        "reading": "ちゅうもんをおねがいします",
        "vi": "Cho tôi gọi món",
        "ex": "食堂《しょくどう》で 注文《ちゅうもん》を お願《ねが》いします。",
        "exVi": "Cho em gọi món ở nhà ăn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w17",
        "jp": "こちらへどうぞ",
        "reading": "こちらへどうぞ",
        "vi": "Xin mời đi lối này",
        "ex": "新《あたら》しい 学生《がくせい》は こちらへ どうぞ。",
        "exVi": "Mời học sinh mới đi lối này.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-10",
    "title": "Nơi ở & nơi tham quan",
    "items": [
      {
        "id": "jpd-vocab-w200",
        "jp": "エスカレーター",
        "reading": "エスカレーター",
        "vi": "Cầu thang cuốn",
        "ex": "混《こ》んでいる ときは エスカレーターの 左側《ひだりがわ》に 並《なら》びます。",
        "exVi": "Lúc đông người thì xếp hàng bên trái thang cuốn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w201",
        "jp": "エレベーター",
        "reading": "エレベーター",
        "vi": "Thang máy",
        "ex": "重《おも》い 荷物《にもつ》が あるので エレベーターで 四階《よんかい》へ 行《い》きます。",
        "exVi": "Vì mang đồ nặng nên tôi đi thang máy lên tầng 4.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-11",
    "title": "Phương tiện",
    "items": [
      {
        "id": "jpd-vocab-w214",
        "jp": "バス",
        "reading": "バス",
        "vi": "Xe buýt",
        "ex": "雨《あめ》の 日《ひ》は バスに 乗《の》って 学校《がっこう》へ 通《かよ》います。",
        "exVi": "Ngày mưa tôi đi xe buýt đến trường.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-12",
    "title": "Thiên nhiên & thời tiết",
    "items": [
      {
        "id": "jpd-vocab-w252",
        "jp": "海",
        "reading": "うみ",
        "vi": "Biển",
        "ex": "夏休《なつやす》みに サークルの みんなと 海《うみ》へ 行《い》きました。",
        "exVi": "Kỳ nghỉ hè tôi đi biển cùng mọi người trong câu lạc bộ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w253",
        "jp": "桜",
        "reading": "さくら",
        "vi": "Hoa anh đào",
        "ex": "入学式《にゅうがくしき》の 日《ひ》は 桜《さくら》が 満開《まんかい》でした。",
        "exVi": "Ngày lễ nhập học hoa anh đào nở rộ khắp sân.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-13",
    "title": "Món ăn & nguyên liệu",
    "items": [
      {
        "id": "jpd-vocab-w279",
        "jp": "油",
        "reading": "あぶら",
        "vi": "Dầu ăn",
        "ex": "油《あぶら》を 少《すこ》し 入《い》れて 野菜《やさい》を 炒《いた》めます。",
        "exVi": "Cho một ít dầu ăn vào rồi xào rau.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w280",
        "jp": "カレー",
        "reading": "カレー",
        "vi": "Món cà-ri",
        "ex": "今日《きょう》の 食堂《しょくどう》の 日替《ひが》わりは カレーです。",
        "exVi": "Món theo ngày hôm nay ở căng tin là cà ri.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w281",
        "jp": "ケーキ",
        "reading": "ケーキ",
        "vi": "Bánh ngọt",
        "ex": "試験《しけん》が 終《お》わった ご褒美《ほうび》に ケーキを 買《か》いました。",
        "exVi": "Tôi mua bánh ngọt tự thưởng sau khi thi xong.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w282",
        "jp": "スープ",
        "reading": "スープ",
        "vi": "Món súp, canh",
        "ex": "弁当《べんとう》と 一緒《いっしょ》に 温《あたた》かい スープを 飲《の》みます。",
        "exVi": "Tôi uống canh nóng cùng với hộp cơm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w283",
        "jp": "米",
        "reading": "こめ",
        "vi": "Gạo (chưa nấu)",
        "ex": "日本《にほん》の お米《こめ》は つやが あって 甘《あま》いです。",
        "exVi": "Gạo Nhật bóng bẩy và có vị ngọt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w284",
        "jp": "とんかつ",
        "reading": "とんかつ",
        "vi": "Món thịt lợn tẩm bột chiên xù",
        "ex": "お腹《なか》が 空《す》いた ときは ボリュームのある とんかつを 頼《たの》みます。",
        "exVi": "Lúc đói bụng tôi gọi món thịt heo chiên xù cho no.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w285",
        "jp": "卵",
        "reading": "たまご",
        "vi": "Trứng",
        "ex": "朝《あさ》は よく 卵《たまご》焼《や》きを 作《つく》って 弁当《べんとう》に 入《い》れます。",
        "exVi": "Buổi sáng tôi hay làm trứng cuộn cho vào hộp cơm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w286",
        "jp": "ハンバーグ",
        "reading": "ハンバーグ",
        "vi": "Món thịt băm viên áp chảo",
        "ex": "ハンバーグは 学生《がくせい》食堂《しょくどう》で 一番《いちばん》 人気《にんき》です。",
        "exVi": "Thịt viên áp chảo là món được ưa chuộng nhất ở căng tin.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w287",
        "jp": "パン",
        "reading": "パン",
        "vi": "Bánh mì",
        "ex": "休み時間《やすみじかん》に 売店《ばいてん》で パンを 買《か》いました。",
        "exVi": "Giờ giải lao tôi mua bánh mì ở quầy căng tin.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w288",
        "jp": "ご飯",
        "reading": "ごはん",
        "vi": "Cơm (nói chung, đặt trong bát)",
        "ex": "しっかり 朝《あさ》ご飯《はん》を 食《た》べてから 登校《とうこう》します。",
        "exVi": "Tôi ăn sáng đàng hoàng rồi mới đi học.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w290",
        "jp": "魚",
        "reading": "さかな",
        "vi": "Cá",
        "ex": "スーパーで 新鮮《しんせん》な 魚《さかな》を 買《か》いました。",
        "exVi": "Tôi mua cá tươi ở siêu thị.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w291",
        "jp": "肉",
        "reading": "にく",
        "vi": "thịt (nói chung)",
        "ex": "野菜《やさい》だけでなく お肉《にく》も バランスよく 食《た》べます。",
        "exVi": "Không chỉ rau mà thịt cũng ăn cân bằng dinh dưỡng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w292",
        "jp": "牛肉",
        "reading": "ぎゅうにく",
        "vi": "Thịt bò",
        "ex": "牛肉《ぎゅうにく》を 使《つか》って 牛丼《ぎゅうどん》を 作《つく》りました。",
        "exVi": "Tôi dùng thịt bò nấu món cơm thịt bò.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w293",
        "jp": "鶏肉",
        "reading": "とりにく",
        "vi": "Thịt gà",
        "ex": "鶏肉《とりにく》の 唐揚《からあ》げは お弁当《べんとう》の 定番《ていばん》です。",
        "exVi": "Gà chiên là món quen thuộc trong hộp cơm trưa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w294",
        "jp": "豚肉",
        "reading": "ぶたにく",
        "vi": "Thịt lợn (thịt heo)",
        "ex": "豚肉《ぶたにく》と キャベツを 一緒《いっしょ》に 炒《いた》めました。",
        "exVi": "Tôi xào thịt heo cùng bắp cải.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w295",
        "jp": "野菜",
        "reading": "やさい",
        "vi": "Rau củ",
        "ex": "健康《けんこう》のため、毎日《まいにち》 野菜《やさい》を 多《おお》めに 食《た》べます。",
        "exVi": "Vì sức khỏe nên mỗi ngày tôi ăn nhiều rau hơn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w296",
        "jp": "イチゴ",
        "reading": "イチゴ",
        "vi": "Quả dâu tây",
        "ex": "春《はる》になると スーパーに 赤《あか》い イチゴが 並《なら》びます。",
        "exVi": "Sang xuân là dâu tây đỏ bày bán đầy ở siêu thị.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w297",
        "jp": "リンゴ",
        "reading": "リンゴ",
        "vi": "Quả táo",
        "ex": "デザートに リンゴを 半分《はんぶん》 切《き》って 食《た》べました。",
        "exVi": "Tráng miệng tôi cắt nửa quả táo ra ăn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w298",
        "jp": "果物",
        "reading": "くだもの",
        "vi": "Hoa quả, trái cây",
        "ex": "季節《きせつ》の 果物《くだもの》は ビタミンが たっぷりです。",
        "exVi": "Trái cây theo mùa có rất nhiều vitamin.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w299",
        "jp": "サラダ",
        "reading": "サラダ",
        "vi": "Món sa-lát (salad)",
        "ex": "ランチセットには 小《ちい》さい サラダが ついています。",
        "exVi": "Suất ăn trưa có kèm theo một phần salad nhỏ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w300",
        "jp": "チーズ",
        "reading": "チーズ",
        "vi": "Pho-mát (phô mai)",
        "ex": "チーズを のせた トーストが 朝《あさ》の 楽《たの》しみです。",
        "exVi": "Bánh mì nướng phủ phô mai là niềm vui buổi sáng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w301",
        "jp": "（お）すし",
        "reading": "（お）すし",
        "vi": "Món sushi",
        "ex": "友達《ともだち》と 回転《かいてん》ずしで おすしを 楽《たの》しみました。",
        "exVi": "Tôi đi ăn sushi băng chuyền vui vẻ cùng bạn bè.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-14",
    "title": "Đồ uống",
    "items": [
      {
        "id": "jpd-vocab-w318",
        "jp": "ジュース",
        "reading": "ジュース",
        "vi": "Nước hoa quả, nước ngọt",
        "ex": "休憩《きゅうけい》中《ちゅう》に 自販機《じはんき》で ジュースを 買《か》いました。",
        "exVi": "Giờ nghỉ tôi mua nước ngọt ở máy bán hàng tự động.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w319",
        "jp": "コーヒー",
        "reading": "コーヒー",
        "vi": "Cà-phê",
        "ex": "朝《あさ》は コーヒーを 一杯《いっぱい》 飲《の》んで 目《め》を 覚《さ》まします。",
        "exVi": "Buổi sáng tôi uống một cốc cà phê cho tỉnh táo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w320",
        "jp": "紅茶",
        "reading": "こうちゃ",
        "vi": "Trà đen (hồng trà)",
        "ex": "午後《ごご》は 温《あたた》かい 紅茶《こうちゃ》を 飲《の》みながら 読書《どくしょ》します。",
        "exVi": "Buổi chiều tôi vừa uống hồng trà nóng vừa đọc sách.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w322",
        "jp": "ビール",
        "reading": "ビール",
        "vi": "Bia",
        "ex": "金曜日《きんようび》の 夜《よる》は みんなと ビールで 乾杯《かんぱい》しました。",
        "exVi": "Tối thứ Sáu mọi người cụng ly bia ăn mừng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w323",
        "jp": "ワイン",
        "reading": "ワイン",
        "vi": "Rượu vang",
        "ex": "お祝《いわ》いの 席《せき》に 赤《あか》ワインを 持《も》って 行《い》きました。",
        "exVi": "Tôi mang rượu vang đỏ đến bữa tiệc chúc mừng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w324",
        "jp": "牛乳",
        "reading": "ぎゅうにゅう",
        "vi": "Sữa bò",
        "ex": "毎日《まいにち》 冷蔵庫《れいぞうこ》から 冷《つめ》たい 牛乳《ぎゅうにゅう》を 飲《の》みます。",
        "exVi": "Mỗi ngày tôi lấy sữa tươi lạnh từ tủ lạnh ra uống.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w325",
        "jp": "（お）酒",
        "reading": "（お）さけ",
        "vi": "Rượu, rượu sake Nhật",
        "ex": "日本《にほん》では 二十歳《はたち》 未満《みまん》は お酒《さけ》を 飲《の》んではいけません。",
        "exVi": "Ở Nhật dưới 20 tuổi không được phép uống rượu bia.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-15",
    "title": "Bữa ăn & thực đơn",
    "items": [
      {
        "id": "jpd-vocab-w327",
        "jp": "メニュー",
        "reading": "メニュー",
        "vi": "Thực đơn",
        "ex": "食堂《しょくどう》の 入口《いりぐち》に 今日《きょう》の メニューが 出《で》ています。",
        "exVi": "Ở cửa căng tin có treo thực đơn hôm nay.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w328",
        "jp": "朝ご飯",
        "reading": "あさごはん",
        "vi": "Bữa sáng, cơm sáng",
        "ex": "朝ご飯《あさごはん》を 食《た》べないと 授業《じゅぎょう》中《ちゅう》に 集中《しゅうちゅう》できません。",
        "exVi": "Không ăn sáng thì trong giờ học không tập trung nổi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w330",
        "jp": "晩ご飯",
        "reading": "ばんごはん",
        "vi": "Bữa tối, cơm tối",
        "ex": "バイトが 終《お》わってから 家《いえ》で 晩ご飯《ばんごはん》を 食《た》べます。",
        "exVi": "Làm thêm xong tôi về nhà ăn bữa tối.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-16",
    "title": "Nhà & đồ đạc",
    "items": [
      {
        "id": "jpd-vocab-w334",
        "jp": "うち",
        "reading": "うち",
        "vi": "Nhà (nơi ấm cúng của mình / gia đình)",
        "ex": "授業《じゅぎょう》が 終《お》わったら まっすぐ うちへ 帰《かえ》ります。",
        "exVi": "Tan học xong tôi về thẳng nhà.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w335",
        "jp": "テレビ",
        "reading": "テレビ",
        "vi": "Ti-vi",
        "ex": "夜《よる》、日本語《にほんご》の 勉強《べんきょう》のため テレビの ニュースを 見《み》ます。",
        "exVi": "Buổi tối tôi xem tin tức trên tivi để luyện nghe tiếng Nhật.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-17",
    "title": "Đồ dùng & văn phòng phẩm",
    "items": [
      {
        "id": "jpd-vocab-w358",
        "jp": "カメラ",
        "reading": "カメラ",
        "vi": "Máy ảnh",
        "ex": "遠足《えんそく》に カメラを 持《も》って 行《い》って 写真《しゃしん》を 撮《と》りました。",
        "exVi": "Tôi mang máy ảnh đi dã ngoại và chụp hình.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w359",
        "jp": "トイレットペーパー",
        "reading": "トイレットペーパー",
        "vi": "Giấy vệ sinh",
        "ex": "寮《りょう》の トイレットペーパーが もうすぐ なくなります。",
        "exVi": "Giấy vệ sinh ở ký túc xá sắp hết rồi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w360",
        "jp": "携帯電話",
        "reading": "けいたいでんわ",
        "vi": "Điện thoại di động",
        "ex": "授業《じゅぎょう》の 間《あいだ》は 携帯電話《けいたいでんわ》を マナーモードに します。",
        "exVi": "Trong giờ học tôi để điện thoại ở chế độ im lặng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w362",
        "jp": "電子辞書",
        "reading": "でんしじしょ",
        "vi": "Từ điển điện tử (kim từ điển)",
        "ex": "漢字《かんじ》を 調《しら》べる とき 電子辞書《でんしじしょ》が 役《やく》に 立《た》ちます。",
        "exVi": "Khi tra chữ Hán thì kim từ điển rất hữu ích.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w364",
        "jp": "パソコン",
        "reading": "パソコン",
        "vi": "Máy tính cá nhân (laptop/PC)",
        "ex": "パソコンを 使《つか》って 日本語《にほんご》の レポートを 書《か》きました。",
        "exVi": "Tôi dùng máy tính viết bài báo cáo tiếng Nhật.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w368",
        "jp": "財布",
        "reading": "さいふ",
        "vi": "Cái ví",
        "ex": "学校《がっこう》に 来《く》るとき 学生証《がくせいしょう》を 財布《さいふ》に 入《い》れます。",
        "exVi": "Khi đi học tôi bỏ thẻ học sinh vào ví.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w369",
        "jp": "インターネット",
        "reading": "インターネット",
        "vi": "Mạng Internet",
        "ex": "図書館《としょかん》の インターネットで 資料《しりょう》を 調《しら》べます。",
        "exVi": "Tôi tra tài liệu bằng Internet ở thư viện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w370",
        "jp": "新聞",
        "reading": "しんぶん",
        "vi": "Tờ báo",
        "ex": "毎朝《まいあさ》 簡単《かんたん》な 日本語《にほんご》の 新聞《しんぶん》を 読《よ》んでいます。",
        "exVi": "Mỗi sáng tôi đọc báo tiếng Nhật dễ hiểu.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w373",
        "jp": "写真",
        "reading": "しゃしん",
        "vi": "Bức ảnh",
        "ex": "卒業式《そつぎょうしき》で クラスのみんなと 記念《きねん》写真《しゃしん》を 撮《と》りました。",
        "exVi": "Lễ tốt nghiệp tôi chụp ảnh kỷ niệm cùng cả lớp.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-18",
    "title": "Quần áo & phụ kiện",
    "items": [
      {
        "id": "jpd-vocab-w377",
        "jp": "ズボン",
        "reading": "ズボン",
        "vi": "Quần dài",
        "ex": "今日《きょう》は 運動場《うんどうじょう》の 授業《じゅぎょう》なので 動《うご》きやすい ズボンを 履《は》きます。",
        "exVi": "Hôm nay học ngoài sân vận động nên mặc quần dễ vận động.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w378",
        "jp": "靴",
        "reading": "くつ",
        "vi": "Giày",
        "ex": "昇降口《しょうこうぐち》で 外《そと》の 靴《くつ》から 上履《うわば》きに 履《は》き替《か》えます。",
        "exVi": "Ở sảnh giày tôi đổi từ giày đi ngoài sang giày đi trong nhà.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w379",
        "jp": "Tシャツ",
        "reading": "ティーシャツ",
        "vi": "Áo phông, áo thun",
        "ex": "体育《たいいく》の 時間《じかん》は 白《しろ》い Tシャツを 着《き》ます。",
        "exVi": "Giờ thể dục tôi mặc áo phông trắng.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-19",
    "title": "Sở thích & giải trí",
    "items": [
      {
        "id": "jpd-vocab-w440",
        "jp": "サッカー",
        "reading": "サッカー",
        "vi": "Bóng đá",
        "ex": "放課後《ほうかご》、運動場《うんどうじょう》で 友達《ともだち》と サッカーを します。",
        "exVi": "Sau giờ học tôi đá bóng với bạn ngoài sân thể thao.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w441",
        "jp": "読書",
        "reading": "どくしょ",
        "vi": "Đọc sách",
        "ex": "静《しず》かな 図書館《としょかん》で 読書《どくしょ》をするのが 好き《すき》です。",
        "exVi": "Tôi thích đọc sách trong thư viện yên tĩnh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w442",
        "jp": "テニス",
        "reading": "テニス",
        "vi": "Quần vợt (tennis)",
        "ex": "週末《しゅうまつ》に 部活《ぶかつ》で テニスを 練習《れんしゅう》しています。",
        "exVi": "Cuối tuần tôi luyện tập tennis trong câu lạc bộ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w444",
        "jp": "水泳",
        "reading": "すいえい",
        "vi": "Bơi, bơi lội",
        "ex": "夏《なつ》は 学校《がっこう》の プールで 水泳《すいえい》の 授業《じゅぎょう》が あります。",
        "exVi": "Mùa hè có tiết bơi lội ở bể bơi của trường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w445",
        "jp": "スキー",
        "reading": "スキー",
        "vi": "Trượt tuyết",
        "ex": "冬休《ふゆやす》みに 長野《ながの》へ 行《い》って スキーを 習《なら》いました。",
        "exVi": "Kỳ nghỉ đông tôi đi Nagano và học trượt tuyết.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-20",
    "title": "Sự kiện & kỳ nghỉ",
    "items": [
      {
        "id": "jpd-vocab-w475",
        "jp": "ゴールデンウィーク",
        "reading": "ゴールデンウィーク",
        "vi": "Tuần lễ Vàng (cuối tháng 4 – đầu tháng 5)",
        "ex": "ゴールデンウィークに 友達《ともだち》と 京都《きょうと》へ 旅行《りょこう》します。",
        "exVi": "Vào Tuần lễ Vàng tôi đi du lịch Kyoto cùng bạn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w476",
        "jp": "花火",
        "reading": "はなび",
        "vi": "Pháo hoa",
        "ex": "夏《なつ》の 夜《よる》に 川《かわ》の 近く《ちかく》で 花火《はなび》を 見《み》ました。",
        "exVi": "Đêm mùa hè tôi xem pháo hoa ở gần bờ sông.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w477",
        "jp": "（お）花見",
        "reading": "（お）はなみ",
        "vi": "Ngắm hoa anh đào",
        "ex": "四月《しがつ》に クラスのみんなで 公園《こうえん》へ お花見《はなみ》に 行《い》きました。",
        "exVi": "Tháng Tư cả lớp cùng đi ngắm hoa anh đào ở công viên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w478",
        "jp": "休み",
        "reading": "やすみ",
        "vi": "Giờ nghỉ, ngày nghỉ, kỳ nghỉ",
        "ex": "明日《あした》は 祝日《しゅくじつ》なので 学校《がっこう》は 休《やす》みです。",
        "exVi": "Ngày mai là ngày lễ nên trường nghỉ học.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w479",
        "jp": "ホームステイ",
        "reading": "ホームステイ",
        "vi": "Trọ tại nhà người bản xứ (homestay)",
        "ex": "夏休《なつやす》みの 間《あいだ》、日本《にほん》の 家庭《かてい》で ホームステイをしました。",
        "exVi": "Trong kỳ nghỉ hè tôi đã ở homestay cùng gia đình người Nhật.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w480",
        "jp": "夏休み",
        "reading": "なつやすみ",
        "vi": "Kỳ nghỉ hè",
        "ex": "夏休《なつやす》みに 国《くに》へ 帰《かえ》って 家族《かぞく》に 会《あ》います。",
        "exVi": "Kỳ nghỉ hè tôi về nước thăm gia đình.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w481",
        "jp": "（お）祭り",
        "reading": "（お）まつり",
        "vi": "Lễ hội truyền thống",
        "ex": "学校《がっこう》の 文化祭《ぶんかさい》も 地域《ちいき》の お祭《まつ》りも 楽《たの》しいです。",
        "exVi": "Cả lễ hội văn hóa trường lẫn lễ hội địa phương đều rất vui.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w482",
        "jp": "スケジュール",
        "reading": "スケジュール",
        "vi": "Lịch trình, kế hoạch",
        "ex": "スマホの アプリで 今週《こんしゅう》の スケジュールを 確認《かくにん》します。",
        "exVi": "Tôi kiểm tra lịch trình tuần này bằng ứng dụng trên điện thoại.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w483",
        "jp": "パーティー",
        "reading": "パーティー",
        "vi": "Bữa tiệc",
        "ex": "学期末《がっきまつ》に 教室《きょうしつ》で お別《わか》れ パーティーを 開《ひら》きました。",
        "exVi": "Cuối kỳ chúng tôi tổ chức tiệc chia tay tại lớp học.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w484",
        "jp": "バーベキュー",
        "reading": "バーベキュー",
        "vi": "Tiệc thịt nướng ngoài trời (BBQ)",
        "ex": "日曜日《にちようび》に クラスメートと 河原《かわら》で バーベキューを しました。",
        "exVi": "Chủ nhật tôi làm tiệc nướng BBQ ngoài bãi sông với bạn cùng lớp.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-21",
    "title": "Từ để hỏi",
    "items": [
      {
        "id": "jpd-vocab-w657",
        "jp": "いつ",
        "reading": "いつ",
        "vi": "Bao giờ, khi nào",
        "ex": "次《つぎ》の 漢字《かんじ》テストは いつ ありますか。",
        "exVi": "Bài kiểm tra Kanji tiếp theo khi nào diễn ra ạ?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w658",
        "jp": "どちら",
        "reading": "どちら",
        "vi": "bên nào / phía nào (lịch sự)",
        "ex": "田中《たなか》先生《せんせい》の 机《つくえ》は どちらですか。",
        "exVi": "Bàn làm việc của cô Tanaka là bên nào vậy ạ?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w659",
        "jp": "何",
        "reading": "なん",
        "vi": "cái gì / gì",
        "ex": "かばんの 中《なか》に 何《なに》が 入《はい》っていますか。",
        "exVi": "Trong cặp sách có để những gì vậy?",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w660",
        "jp": "誰",
        "reading": "だれ",
        "vi": "Ai",
        "ex": "教室《きょうしつ》の前《まえ》に 立《た》っている 人《ひと》は 誰《だれ》ですか。",
        "exVi": "Người đang đứng trước cửa lớp là ai thế?",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-22",
    "title": "Phó từ mức độ & tần suất",
    "items": [
      {
        "id": "jpd-vocab-w667",
        "jp": "何も",
        "reading": "なにも",
        "vi": "Không cái gì cả",
        "ex": "今朝《けさ》は 時間《じかん》が なくて 何《なに》も 食《た》べませんでした。",
        "exVi": "Sáng nay không có thời gian nên tôi chưa ăn gì cả.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w668",
        "jp": "どこ（へ）も",
        "reading": "どこ（へ）も",
        "vi": "Không đi đâu cả",
        "ex": "今週《こんしゅう》の 週末《しゅうまつ》は テストなので どこへも 行《い》きません。",
        "exVi": "Cuối tuần này có kỳ thi nên tôi không đi đâu cả.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  },
  {
    "id": "l1-ref-23",
    "title": "Liên từ & từ nối",
    "items": [
      {
        "id": "jpd-vocab-w697",
        "jp": "じゃ",
        "reading": "じゃ",
        "vi": "Thế thì, vậy thì",
        "ex": "授業《じゅぎょう》は これで 終《お》わりです。じゃ、また 明日《あした》。",
        "exVi": "Buổi học kết thúc tại đây nhé. Vậy hẹn gặp lại ngày mai.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "vb-iku",
    "jp": "行く",
    "reading": "いく",
    "group": "I",
    "particle": "[Nơi] へ / に 行く · [Phương tiện] で 行く",
    "structure": "[Nơi] へ 行きます",
    "masu": "行きます",
    "te": "行って",
    "usage": "Chỉ hướng di chuyển: đặt nơi đến trước へ hoặc に, phương tiện đi trước で. Không dùng を với 行く.",
    "vi": "đi",
    "ex": "学校《がっこう》へ 行《い》きます。",
    "exVi": "Tôi đi đến trường.",
    "useCases": [
      {
        "label": "Đi đến nơi",
        "phrase": "学校へ行く",
        "meaning": "Di chuyển tới trường, thư viện hoặc địa điểm cụ thể.",
        "ex": "毎朝《まいあさ》、学校《がっこう》へ 行《い》きます。",
        "exVi": "Mỗi sáng tôi đi đến trường."
      },
      {
        "label": "Đi bằng phương tiện",
        "phrase": "バスで行く",
        "meaning": "Chỉ phương tiện di chuyển bằng trợ từ で.",
        "ex": "駅《えき》から バスで 行《い》きます。",
        "exVi": "Từ nhà ga tôi đi bằng xe buýt."
      },
      {
        "label": "Rủ ai cùng đi",
        "phrase": "友達と行く",
        "meaning": "Đi cùng ai đó dùng trợ từ と.",
        "ex": "午後《ごご》、友達《ともだち》と 図書館《としょかん》へ 行《い》きます。",
        "exVi": "Buổi chiều tôi đi thư viện cùng bạn."
      }
    ]
  },
  {
    "id": "vb-kuru",
    "jp": "来る",
    "reading": "くる",
    "group": "III",
    "particle": "[Nơi] へ / に 来る · [Nơi] から 来る",
    "structure": "[Người] は [Nơi] へ 来ます",
    "masu": "来ます",
    "te": "来て",
    "usage": "Di chuyển hướng về phía người nói hoặc từ đâu đến. Nhóm III bất quy tắc: くる → きます / きて.",
    "vi": "đến",
    "ex": "友達《ともだち》は 学校《がっこう》へ 来《き》ます。",
    "exVi": "Bạn tôi đến trường.",
    "useCases": [
      {
        "label": "Đến từ quê hương",
        "phrase": "ベトナムから来る",
        "meaning": "Nói xuất xứ, quê hương hoặc nơi xuất phát với から.",
        "ex": "私《わたし》は ベトナムから 来《き》ました。",
        "exVi": "Tôi đến từ Việt Nam."
      },
      {
        "label": "Ai đó đến lớp",
        "phrase": "先生が教室に来る",
        "meaning": "Giáo viên hoặc bạn bè đi tới chỗ người nói.",
        "ex": "田中《たなか》先生《せんせい》が 教室《きょうしつ》に 来《き》ました。",
        "exVi": "Cô Tanaka đã đến lớp học."
      },
      {
        "label": "Rủ bạn đến chơi",
        "phrase": "うちへ来てください",
        "meaning": "Mời hoặc nhờ ai đó đến vào giờ/ngày cụ thể.",
        "ex": "明日《あした》、九時《くじ》に 来《き》てください。",
        "exVi": "Ngày mai hãy đến lúc 9 giờ nhé."
      }
    ]
  },
  {
    "id": "vb-miru",
    "jp": "見る",
    "reading": "みる",
    "group": "II",
    "particle": "[Cái gì] を 見る",
    "structure": "[Cái gì] を 見ます",
    "masu": "見ます",
    "te": "見て",
    "usage": "Nhìn, xem hoặc tra cứu vật gì đặt trước を. Nhóm II bỏ る thêm ます/て: みる → みます / みて.",
    "vi": "nhìn / xem / tra",
    "ex": "辞書《じしょ》を 見《み》ます。",
    "exVi": "Tôi tra từ điển.",
    "useCases": [
      {
        "label": "Xem bảng / tài liệu",
        "phrase": "黒板を見る",
        "meaning": "Nhìn lên bảng, sách hoặc màn hình trong giờ học.",
        "ex": "みなさん、黒板《こくばん》を 見《み》てください。",
        "exVi": "Mọi người hãy nhìn lên bảng."
      },
      {
        "label": "Tra từ điển",
        "phrase": "辞書を見る",
        "meaning": "Tra cứu nghĩa hoặc chữ Kanji trong từ điển.",
        "ex": "分《わ》からない 漢字《かんじ》は 辞書《じしょ》を 見《み》ます。",
        "exVi": "Chữ Kanji không biết thì tôi tra từ điển."
      },
      {
        "label": "Xem phim giải trí",
        "phrase": "映画を見る",
        "meaning": "Xem phim, video cùng bạn vào cuối tuần.",
        "ex": "週末《しゅうまつ》、友達《ともだち》と 映画《えいが》を 見《み》ます。",
        "exVi": "Cuối tuần tôi xem phim cùng bạn."
      }
    ]
  },
  {
    "id": "vb-kiku",
    "jp": "聞く",
    "reading": "きく",
    "group": "I",
    "particle": "[Âm thanh] を 聞く · [Ai] に 聞く",
    "structure": "[Ai] に [Điều gì] を 聞きます",
    "masu": "聞きます",
    "te": "聞いて",
    "usage": "Nghe lời nói/âm nhạc dùng を; khi hỏi ai đó điều gì thì người được hỏi đi với に.",
    "vi": "nghe / hỏi",
    "ex": "先生《せんせい》の 話《はなし》を 聞《き》きます。",
    "exVi": "Tôi nghe cô giáo nói.",
    "useCases": [
      {
        "label": "Nghe giảng / âm thanh",
        "phrase": "先生の話を聞く",
        "meaning": "Chú ý lắng nghe giáo viên giảng bài hoặc nghe audio.",
        "ex": "教室《きょうしつ》で 先生《せんせい》の 話《はなし》を 聞《き》きます。",
        "exVi": "Tôi nghe cô giáo giảng trong lớp."
      },
      {
        "label": "Hỏi thầy cô / bạn",
        "phrase": "先生に聞く",
        "meaning": "Hỏi người nào đó khi không hiểu bài (dùng に).",
        "ex": "意味《いみ》が 分《わ》からない ときは 先生《せんせい》に 聞《き》きます。",
        "exVi": "Khi không hiểu nghĩa thì tôi hỏi cô giáo."
      },
      {
        "label": "Nghe nhạc thư giãn",
        "phrase": "音楽を聞く",
        "meaning": "Nghe nhạc sau giờ học hoặc trên đường đi.",
        "ex": "毎晩《まいばん》、部屋《へや》で 音楽《おんがく》を 聞《き》きます。",
        "exVi": "Mỗi tối tôi nghe nhạc ở phòng."
      }
    ]
  },
  {
    "id": "vb-yomu",
    "jp": "読む",
    "reading": "よむ",
    "group": "I",
    "particle": "[Sách / chữ] を 読む",
    "structure": "[Sách / tài liệu] を 読みます",
    "masu": "読みます",
    "te": "読んで",
    "usage": "Đặt sách, báo, chữ viết trước を. Nhóm I đuôi む đổi sang thể て thành んで: よむ → よんで.",
    "vi": "đọc",
    "ex": "本《ほん》を 読《よ》みます。",
    "exVi": "Tôi đọc sách.",
    "useCases": [
      {
        "label": "Đọc sách giáo khoa",
        "phrase": "教科書を読む",
        "meaning": "Đọc bài khóa trong lớp hoặc chuẩn bị bài.",
        "ex": "今《いま》から 教科書《きょうかしょ》を 読《よ》みます。",
        "exVi": "Bây giờ chúng ta đọc sách giáo khoa."
      },
      {
        "label": "Đọc thành tiếng",
        "phrase": "みんなで読む",
        "meaning": "Yêu cầu cả lớp hoặc bạn đọc to câu mẫu.",
        "ex": "次《つぎ》の 文《ぶん》を 読《よ》んでください。",
        "exVi": "Hãy đọc câu tiếp theo."
      },
      {
        "label": "Đọc sách ở thư viện",
        "phrase": "図書館で本を読む",
        "meaning": "Đọc sách tham khảo tại thư viện trường.",
        "ex": "授業《じゅぎょう》の 後《あと》で 図書館《としょかん》で 本《ほん》を 読《よ》みます。",
        "exVi": "Sau giờ học tôi đọc sách ở thư viện."
      }
    ]
  },
  {
    "id": "vb-kaku",
    "jp": "書く",
    "reading": "かく",
    "group": "I",
    "particle": "[Chữ] を [Nơi] に [Bút] で 書く",
    "structure": "[Cái gì] を [Nơi] に 書きます",
    "masu": "書きます",
    "te": "書いて",
    "usage": "Nội dung viết đi với を, bề mặt viết lên đi với に, dụng cụ viết đi với で. Thể て là かいて.",
    "vi": "viết",
    "ex": "ノートに 書《か》きます。",
    "exVi": "Tôi viết vào vở.",
    "useCases": [
      {
        "label": "Ghi chép vào vở",
        "phrase": "ノートに書く",
        "meaning": "Ghi từ mới hoặc ngữ pháp vào vở học.",
        "ex": "大切《たいせつ》な 言葉《ことば》を ノートに 書《か》きます。",
        "exVi": "Tôi viết từ quan trọng vào vở."
      },
      {
        "label": "Viết bằng bút / tiếng Nhật",
        "phrase": "ペンで書く",
        "meaning": "Chỉ dụng cụ viết hoặc ngôn ngữ viết bằng で.",
        "ex": "ここに ペンで 名前《なまえ》を 書《か》いてください。",
        "exVi": "Hãy viết tên bằng bút vào đây."
      },
      {
        "label": "Viết lên bảng",
        "phrase": "黒板に書く",
        "meaning": "Giáo viên hoặc học sinh viết câu trả lời lên bảng.",
        "ex": "先生《せんせい》は 黒板《こくばん》に 漢字《かんじ》を 書《か》きました。",
        "exVi": "Cô giáo đã viết chữ Kanji lên bảng."
      }
    ]
  },
  {
    "id": "vb-hanasu",
    "jp": "話す",
    "reading": "はなす",
    "group": "I",
    "particle": "[Ai] と [Ngôn ngữ] で 話す",
    "structure": "[Ai] と [Ngôn ngữ] で 話します",
    "masu": "話します",
    "te": "話して",
    "usage": "Nói chuyện với ai dùng と, bằng ngôn ngữ nào dùng で. Nhóm I đuôi す → します / して.",
    "vi": "nói / nói chuyện",
    "ex": "友達《ともだち》と 日本語《にほんご》で 話《はな》します。",
    "exVi": "Tôi nói chuyện với bạn bằng tiếng Nhật.",
    "useCases": [
      {
        "label": "Trò chuyện với bạn",
        "phrase": "友達と話す",
        "meaning": "Nói chuyện qua lại giữa hai người dùng と.",
        "ex": "休《やす》みに 友達《ともだち》と よく 話《はな》します。",
        "exVi": "Giờ nghỉ tôi hay nói chuyện với bạn."
      },
      {
        "label": "Nói bằng ngôn ngữ",
        "phrase": "日本語で話す",
        "meaning": "Chỉ ngôn ngữ dùng khi giao tiếp bằng で.",
        "ex": "教室《きょうしつ》では 日本語《にほんご》で 話《はな》します。",
        "exVi": "Trong lớp học chúng tôi nói bằng tiếng Nhật."
      },
      {
        "label": "Xin nói chậm hơn",
        "phrase": "ゆっくり話す",
        "meaning": "Nhờ người khác điều chỉnh tốc độ nói.",
        "ex": "すみません、もう少し《すこし》 ゆっくり 話《はな》してください。",
        "exVi": "Xin lỗi, làm ơn nói chậm hơn một chút ạ."
      }
    ]
  },
  {
    "id": "vb-benkyou",
    "jp": "勉強する",
    "reading": "べんきょうする",
    "group": "III",
    "particle": "[Môn học] を [Nơi] で 勉強する",
    "structure": "[Môn] を 勉強します",
    "masu": "勉強します",
    "te": "勉強して",
    "usage": "Động từ nhóm III (N + する). Môn học đi với を, nơi học đi với で.",
    "vi": "học / học bài",
    "ex": "教室《きょうしつ》で 日本語《にほんご》を 勉強《べんきょう》します。",
    "exVi": "Tôi học tiếng Nhật trong lớp.",
    "useCases": [
      {
        "label": "Học môn cụ thể",
        "phrase": "日本語を勉強する",
        "meaning": "Chỉ môn học hoặc nội dung đang học.",
        "ex": "毎日《まいにち》、日本語《にほんご》を 勉強《べんきょう》します。",
        "exVi": "Mỗi ngày tôi học tiếng Nhật."
      },
      {
        "label": "Học tại địa điểm",
        "phrase": "図書館で勉強する",
        "meaning": "Chỉ nơi diễn ra hoạt động học dùng で.",
        "ex": "授業《じゅぎょう》の 後《あと》、図書館《としょかん》で 勉強《べんきょう》します。",
        "exVi": "Sau giờ học tôi học ở thư viện."
      },
      {
        "label": "Rủ cùng học",
        "phrase": "一緒に勉強しよう",
        "meaning": "Rủ bạn cùng học chuẩn bị cho kỳ thi.",
        "ex": "テストの 前《まえ》に 一緒《いっしょ》に 勉強《べんきょう》しましょう。",
        "exVi": "Trước kỳ thi chúng ta cùng học nhé."
      }
    ]
  },
  {
    "id": "vb-oshieru",
    "jp": "教える",
    "reading": "おしえる",
    "group": "II",
    "particle": "[Ai] に [Cái gì] を 教える",
    "structure": "[Ai] に [Cái gì] を 教えます",
    "masu": "教えます",
    "te": "教えて",
    "usage": "Ai dạy/chỉ cho ai: người nhận đi với に, nội dung được dạy đi với を. Nhóm II: おしえます / おしえて.",
    "vi": "dạy / chỉ cho",
    "ex": "先生《せんせい》は 日本語《にほんご》を 教《おし》えます。",
    "exVi": "Cô giáo dạy tiếng Nhật.",
    "useCases": [
      {
        "label": "Giáo viên giảng dạy",
        "phrase": "日本語を教える",
        "meaning": "Giáo viên dạy kiến thức hoặc ngoại ngữ cho học sinh.",
        "ex": "田中《たなか》先生《せんせい》は 漢字《かんじ》を 教《おし》えます。",
        "exVi": "Cô Tanaka dạy chữ Kanji."
      },
      {
        "label": "Nhờ chỉ giúp cách làm",
        "phrase": "教えてください",
        "meaning": "Nhờ bạn hoặc thầy cô chỉ lại chỗ chưa hiểu.",
        "ex": "すみません、この 意味《いみ》を 教《おし》えてください。",
        "exVi": "Xin lỗi, hãy chỉ cho em nghĩa của từ này ạ."
      },
      {
        "label": "Chỉ đường / thông tin",
        "phrase": "場所を教える",
        "meaning": "Cho biết thông tin, địa điểm hoặc cách làm.",
        "ex": "友達《ともだち》に 図書館《としょかん》の 場所《ばしょ》を 教《おし》えました。",
        "exVi": "Tôi đã chỉ vị trí thư viện cho bạn."
      }
    ]
  },
  {
    "id": "vb-narau",
    "jp": "習う",
    "reading": "ならう",
    "group": "I",
    "particle": "[Ai] に / から [Cái gì] を 習う",
    "structure": "[Ai] に [Cái gì] を 習います",
    "masu": "習います",
    "te": "習って",
    "usage": "Học tập điều gì từ người hướng dẫn (người dạy đi với に hoặc から). Nhóm I: ならいます / ならって.",
    "vi": "học (từ ai)",
    "ex": "先生《せんせい》に 日本語《にほんご》を 習《なら》います。",
    "exVi": "Tôi học tiếng Nhật từ thầy cô.",
    "useCases": [
      {
        "label": "Học từ giáo viên",
        "phrase": "先生に習う",
        "meaning": "Nhận sự giảng dạy từ thầy cô hoặc người có chuyên môn.",
        "ex": "日本語学校《にほんごがっこう》で 田中《たなか》先生《せんせい》に 習《なら》っています。",
        "exVi": "Tôi đang học với cô Tanaka ở trường tiếng Nhật."
      },
      {
        "label": "Học kỹ năng mới",
        "phrase": "料理を習う",
        "meaning": "Học một kỹ năng, môn nghệ thuật hoặc văn hóa.",
        "ex": "友達《ともだち》に 日本《にほん》の 料理《りょうり》を 習《なら》いました。",
        "exVi": "Tôi đã học nấu món Nhật từ bạn."
      },
      {
        "label": "Ôn lại điều đã học",
        "phrase": "昨日習った文法",
        "meaning": "Nhắc đến bài đã được thầy cô giảng trước đó.",
        "ex": "昨日《きのう》 習《なら》った 言葉《ことば》を 復習《ふくしゅう》します。",
        "exVi": "Tôi ôn lại từ vựng đã học hôm qua."
      }
    ]
  },
  {
    "id": "jpd-verb-v5",
    "jp": "帰る",
    "reading": "かえる",
    "group": "I",
    "particle": "[Nhà / nước] へ / に 帰る",
    "structure": "[Nơi] へ 帰ります",
    "masu": "帰ります",
    "te": "帰って",
    "usage": "Quay trở về nhà, ký túc xá hoặc về nước. Nhóm I ngoại lệ (đuôi る nhưng chia nhóm I): かえります / かえって.",
    "vi": "về / trở về",
    "ex": "学校《がっこう》から うちへ 帰《かえ》ります。",
    "exVi": "Tôi từ trường về nhà.",
    "useCases": [
      {
        "label": "Tan học về nhà",
        "phrase": "家へ帰る",
        "meaning": "Trở về nhà hoặc ký túc xá sau giờ học.",
        "ex": "授業《じゅぎょう》が 終《お》わってから、家《いえ》へ 帰《かえ》ります。",
        "exVi": "Sau khi hết giờ học tôi về nhà."
      },
      {
        "label": "Về nước nghỉ lễ",
        "phrase": "国へ帰る",
        "meaning": "Quay về quê hương vào kỳ nghỉ.",
        "ex": "夏休《なつやす》みに 国《くに》へ 帰《かえ》ります。",
        "exVi": "Kỳ nghỉ hè tôi sẽ về nước."
      },
      {
        "label": "Xin phép về trước",
        "phrase": "先に帰ります",
        "meaning": "Chào tạm biệt thầy cô/bạn khi ra về trước.",
        "ex": "先生《せんせい》、お先《さき》に 帰《かえ》ります。",
        "exVi": "Thầy ơi, em xin phép về trước ạ."
      }
    ]
  },
  {
    "id": "jpd-verb-v6",
    "jp": "食べる",
    "reading": "たべる",
    "group": "II",
    "particle": "[Món ăn] を 食べる",
    "structure": "[Món ăn] を 食べます",
    "masu": "食べます",
    "te": "食べて",
    "usage": "Đặt đồ ăn trước を. Nhóm II bỏ る thêm ます/て: たべる → たべます / たべて.",
    "vi": "ăn",
    "ex": "食堂《しょくどう》で 昼《ひる》ご飯《はん》を 食《た》べます。",
    "exVi": "Tôi ăn cơm trưa ở nhà ăn.",
    "useCases": [
      {
        "label": "Ăn bữa trong ngày",
        "phrase": "昼ご飯を食べる",
        "meaning": "Ăn sáng, trưa hoặc tối hằng ngày.",
        "ex": "十二時《じゅうにじ》に お弁当《べんとう》を 食《た》べます。",
        "exVi": "Tôi ăn cơm hộp lúc 12 giờ."
      },
      {
        "label": "Ăn cùng bạn ở trường",
        "phrase": "食堂で食べる",
        "meaning": "Chỉ địa điểm ăn uống dùng で.",
        "ex": "友達《ともだち》と 食堂《しょくどう》で ご飯《はん》を 食《た》べます。",
        "exVi": "Tôi ăn cơm với bạn ở nhà ăn."
      },
      {
        "label": "Rủ bạn đi ăn",
        "phrase": "一緒に食べましょう",
        "meaning": "Mời hoặc rủ bạn ăn chung giờ nghỉ trưa.",
        "ex": "一緒《いっしょ》に 昼《ひる》ご飯《はん》を 食《た》べませんか。",
        "exVi": "Cùng ăn trưa nhé?"
      }
    ]
  },
  {
    "id": "jpd-verb-v7",
    "jp": "飲む",
    "reading": "のむ",
    "group": "I",
    "particle": "[Đồ uống] を 飲む",
    "structure": "[Đồ uống] を 飲みます",
    "masu": "飲みます",
    "te": "飲んで",
    "usage": "Đặt nước, trà, cà phê hoặc thuốc trước を. Nhóm I đuôi む → んで: のみます / のんで.",
    "vi": "uống",
    "ex": "朝《あさ》、お茶《ちゃ》を 飲《の》みます。",
    "exVi": "Buổi sáng tôi uống trà.",
    "useCases": [
      {
        "label": "Uống nước / trà",
        "phrase": "水を飲む",
        "meaning": "Uống nước giải khát trong giờ nghỉ.",
        "ex": "休憩《きゅうけい》の とき、水《みず》を 飲《の》みます。",
        "exVi": "Lúc giải lao tôi uống nước."
      },
      {
        "label": "Uống cà phê buổi sáng",
        "phrase": "コーヒーを飲む",
        "meaning": "Thói quen uống trà hoặc cà phê mỗi sáng.",
        "ex": "毎朝《まいあさ》、コーヒーを 飲《の》みます。",
        "exVi": "Mỗi sáng tôi uống cà phê."
      },
      {
        "label": "Uống nước ở nhà ăn",
        "phrase": "食堂で飲む",
        "meaning": "Chỉ nơi uống đồ uống dùng で.",
        "ex": "食堂《しょくどう》で 友達《ともだち》と お茶《ちゃ》を 飲《の》みました。",
        "exVi": "Tôi đã uống trà cùng bạn ở nhà ăn."
      }
    ]
  },
  {
    "id": "jpd-verb-v9",
    "jp": "買う",
    "reading": "かう",
    "group": "I",
    "particle": "[Món đồ] を [Nơi] で 買う",
    "structure": "[Cái gì] を 買います",
    "masu": "買います",
    "te": "買って",
    "usage": "Đồ mua đi với を, nơi mua đi với で. Nhóm I đuôi う → って: かいます / かって.",
    "vi": "mua",
    "ex": "駅《えき》の 本屋《ほんや》で 辞書《じしょ》を 買《か》います。",
    "exVi": "Tôi mua từ điển ở hiệu sách gần ga.",
    "useCases": [
      {
        "label": "Mua đồ dùng học tập",
        "phrase": "ノートを買う",
        "meaning": "Mua sách, vở, bút cho việc học.",
        "ex": "新《あたら》しい ノートと ペンを 買《か》いました。",
        "exVi": "Tôi đã mua vở và bút mới."
      },
      {
        "label": "Mua ở cửa hàng",
        "phrase": "コンビニで買う",
        "meaning": "Nơi mua dùng trợ từ で.",
        "ex": "朝《あさ》、コンビニで お弁当《べんとう》を 買《か》います。",
        "exVi": "Buổi sáng tôi mua cơm hộp ở konbini."
      },
      {
        "label": "Mua cho ai đó",
        "phrase": "友達に買う",
        "meaning": "Mua đồ tặng hoặc mua hộ bạn bè.",
        "ex": "友達《ともだち》の 誕生日《たんじょうび》に 本《ほん》を 買《か》いました。",
        "exVi": "Tôi đã mua sách nhân dịp sinh nhật bạn."
      }
    ]
  },
  {
    "id": "jpd-verb-v12",
    "jp": "起きる",
    "reading": "おきる",
    "group": "II",
    "particle": "[Giờ] に 起きる",
    "structure": "[Giờ] に 起きます",
    "masu": "起きます",
    "te": "起きて",
    "usage": "Thức dậy vào giờ cụ thể (giờ đi với に). Nhóm II đặc biệt (đuôi きる): おきます / おきて.",
    "vi": "thức dậy",
    "ex": "毎朝《まいあさ》 六時《ろくじ》に 起《お》きます。",
    "exVi": "Mỗi sáng tôi dậy lúc 6 giờ.",
    "useCases": [
      {
        "label": "Dậy đúng giờ đi học",
        "phrase": "六時に起きる",
        "meaning": "Nói giờ thức dậy hằng ngày dùng に.",
        "ex": "学校《がっこう》の 日《ひ》は 六時半《ろくじはん》に 起《お》きます。",
        "exVi": "Ngày đi học tôi dậy lúc 6 giờ rưỡi."
      },
      {
        "label": "Dậy sớm / dậy muộn",
        "phrase": "早く起きる",
        "meaning": "Kết hợp trạng từ sớm/muộn để nói thói quen.",
        "ex": "明日《あした》は テストですから、早《はや》く 起《お》きます。",
        "exVi": "Ngày mai có kiểm tra nên tôi sẽ dậy sớm."
      },
      {
        "label": "Ngủ quên dậy muộn",
        "phrase": "遅く起きてしまった",
        "meaning": "Giải thích lý do suýt trễ học.",
        "ex": "今朝《けさ》は 八時《はちじ》に 起《お》きて、走《はし》りました。",
        "exVi": "Sáng nay tôi dậy lúc 8 giờ nên phải chạy."
      }
    ]
  },
  {
    "id": "jpd-verb-v13",
    "jp": "寝る",
    "reading": "ねる",
    "group": "II",
    "particle": "[Giờ] に 寝る",
    "structure": "[Giờ] に 寝ます",
    "masu": "寝ます",
    "te": "寝て",
    "usage": "Đi ngủ vào lúc mấy giờ (giờ dùng に). Nhóm II: ねます / ねて.",
    "vi": "ngủ / đi ngủ",
    "ex": "毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。",
    "exVi": "Mỗi tối tôi ngủ lúc 11 giờ.",
    "useCases": [
      {
        "label": "Giờ đi ngủ hằng ngày",
        "phrase": "十一時に寝る",
        "meaning": "Nói thời gian đi ngủ buổi tối.",
        "ex": "宿題《しゅくだい》を してから、寝《ね》ます。",
        "exVi": "Làm xong bài tập rồi tôi mới đi ngủ."
      },
      {
        "label": "Ngủ sớm giữ sức khỏe",
        "phrase": "早く寝る",
        "meaning": "Khuyên nhau hoặc nói kế hoạch ngủ sớm.",
        "ex": "疲《つか》れた ときは 早《はや》く 寝《ね》たほうがいいです。",
        "exVi": "Khi mệt thì nên đi ngủ sớm."
      },
      {
        "label": "Ngủ gật trong giờ",
        "phrase": "授業中に寝ない",
        "meaning": "Nhắc nhở không ngủ trong giờ học.",
        "ex": "教室《きょうしつ》で 寝《ね》てはいけません。",
        "exVi": "Không được ngủ trong lớp học."
      }
    ]
  },
  {
    "id": "jpd-verb-v14",
    "jp": "働く",
    "reading": "はたらく",
    "group": "I",
    "particle": "[Nơi] で 働く",
    "structure": "[Nơi] で 働きます",
    "masu": "働きます",
    "te": "働いて",
    "usage": "Làm việc tại nơi nào đó dùng で. Nhóm I đuôi く → いて: はたらきます / はたらいて.",
    "vi": "làm việc",
    "ex": "学校《がっこう》の 後《あと》、コンビニで 働《はたら》きます。",
    "exVi": "Sau giờ học tôi làm việc ở konbini.",
    "useCases": [
      {
        "label": "Làm thêm tại nơi nào đó",
        "phrase": "店で働く",
        "meaning": "Chỉ địa điểm làm việc bằng trợ từ で.",
        "ex": "週末《しゅうまつ》は スーパーで 働《はたら》いています。",
        "exVi": "Cuối tuần tôi đang làm việc ở siêu thị."
      },
      {
        "label": "Thời lượng làm việc",
        "phrase": "四時間働く",
        "meaning": "Nói số tiếng làm việc trong ngày.",
        "ex": "毎日《まいにち》、三時間《さんじかん》 アルバイトで 働《はたら》きます。",
        "exVi": "Mỗi ngày tôi làm thêm 3 tiếng."
      },
      {
        "label": "Làm việc tại Nhật",
        "phrase": "日本で働く",
        "meaning": "Nói mong muốn hoặc kế hoạch làm việc sau tốt nghiệp.",
        "ex": "卒業《そつぎょう》してから、日本《にほん》の 会社《かいしゃ》で 働《はたら》きたいです。",
        "exVi": "Sau khi tốt nghiệp tôi muốn làm việc ở công ty Nhật."
      }
    ]
  },
  {
    "id": "jpd-verb-v15",
    "jp": "する",
    "reading": "する",
    "group": "III",
    "particle": "[Việc gì] を する",
    "structure": "[Danh từ / việc] を します",
    "masu": "します",
    "te": "して",
    "usage": "Động từ đa năng nghĩa 'làm / chơi'. Nhóm III bất quy tắc: する → します / して.",
    "vi": "làm / chơi",
    "ex": "夜《よる》、宿題《しゅくだい》を します。",
    "exVi": "Buổi tối tôi làm bài tập về nhà.",
    "useCases": [
      {
        "label": "Làm bài tập",
        "phrase": "宿題をする",
        "meaning": "Thực hiện công việc học tập hằng ngày.",
        "ex": "帰《かえ》ってから、すぐ 宿題《しゅくだい》を します。",
        "exVi": "Về nhà xong tôi làm bài tập ngay."
      },
      {
        "label": "Chơi thể thao",
        "phrase": "スポーツをする",
        "meaning": "Dùng với tên môn thể thao như tennis, bóng đá.",
        "ex": "日曜日《にちようび》に 友達《ともだち》と サッカーを します。",
        "exVi": "Chủ nhật tôi chơi bóng đá với bạn."
      },
      {
        "label": "Chọn lựa món / quyết định",
        "phrase": "お茶にする",
        "meaning": "Dùng [N] にする khi chọn món hoặc quyết định.",
        "ex": "私《わたし》は お茶《ちゃ》に します。",
        "exVi": "Tôi chọn trà."
      }
    ]
  },
  {
    "id": "l1-real-verb-5",
    "jp": "忘れる",
    "reading": "わすれる",
    "group": "II",
    "particle": "[Đồ / việc] を 忘れる",
    "structure": "[Cái gì] を 忘れます",
    "masu": "忘れます",
    "te": "忘れて",
    "usage": "Quên đồ vật hoặc quên làm việc gì. Nhóm II bỏ る: わすれる → わすれます / わすれて.",
    "vi": "quên",
    "ex": "宿題《しゅくだい》を 忘《わす》れました。",
    "exVi": "Em quên bài tập mất rồi.",
    "useCases": [
      {
        "label": "Quên bài tập / đồ dùng",
        "phrase": "ペンを忘れる",
        "meaning": "Báo với thầy cô hoặc bạn khi để quên đồ.",
        "ex": "すみません、今日《きょう》 教科書《きょうかしょ》を 忘《わす》れました。",
        "exVi": "Xin lỗi, hôm nay em quên mang sách giáo khoa."
      },
      {
        "label": "Nhắc đừng quên",
        "phrase": "忘れないでください",
        "meaning": "Nhắc nhở bản thân hoặc bạn bè không được quên.",
        "ex": "明日《あした》の テストを 忘《わす》れないでください。",
        "exVi": "Đừng quên bài kiểm tra ngày mai nhé."
      },
      {
        "label": "Quên tên / từ vựng",
        "phrase": "漢字を忘れる",
        "meaning": "Nói mình bị quên cách đọc hoặc nghĩa của từ.",
        "ex": "昨日《きのう》 覚《おぼ》えた 漢字《かんじ》を もう 忘《わす》れました。",
        "exVi": "Chữ Kanji nhớ hôm qua nay tôi quên mất rồi."
      }
    ]
  },
  {
    "id": "l1-real-verb-6",
    "jp": "借りる",
    "reading": "かりる",
    "group": "II",
    "particle": "[Ai] に / から [Đồ] を 借りる",
    "structure": "[Ai] に [Cái gì] を 借ります",
    "masu": "借ります",
    "te": "借りて",
    "usage": "Mượn đồ từ ai hoặc từ thư viện (dùng に hoặc から). Nhóm II ngoại lệ (đuôi りる): かります / かりて.",
    "vi": "mượn",
    "ex": "友達《ともだち》に ペンを 借《か》ります。",
    "exVi": "Tôi mượn bút của bạn.",
    "useCases": [
      {
        "label": "Mượn đồ từ bạn",
        "phrase": "友達に消しゴムを借りる",
        "meaning": "Mượn bút, tẩy hoặc vở trong lớp học.",
        "ex": "ペンを 忘《わす》れたので、友達《ともだち》に 借《か》りました。",
        "exVi": "Vì quên bút nên tôi đã mượn bạn."
      },
      {
        "label": "Mượn sách ở thư viện",
        "phrase": "図書館で本を借りる",
        "meaning": "Mượn sách hoặc tài liệu của trường.",
        "ex": "図書館《としょかん》で 日本語《にほんご》の 本《ほん》を 二冊《にさつ》 借《か》りました。",
        "exVi": "Tôi đã mượn 2 cuốn sách tiếng Nhật ở thư viện."
      },
      {
        "label": "Xin phép mượn lịch sự",
        "phrase": "借りてもいいですか",
        "meaning": "Hỏi ý kiến trước khi lấy dùng đồ của người khác.",
        "ex": "この 辞書《じしょ》を 借《か》りてもいいですか。",
        "exVi": "Tôi mượn cuốn từ điển này được không?"
      }
    ]
  },
  {
    "id": "l1-real-verb-7",
    "jp": "貸す",
    "reading": "かす",
    "group": "I",
    "particle": "[Ai] に [Đồ] を 貸す",
    "structure": "[Ai] に [Cái gì] を 貸します",
    "masu": "貸します",
    "te": "貸して",
    "usage": "Cho ai mượn vật gì (người nhận đi với に). Ngược nghĩa với 借りる. Nhóm I: かします / かして.",
    "vi": "cho mượn",
    "ex": "友達《ともだち》に ペンを 貸《か》します。",
    "exVi": "Tôi cho bạn mượn bút.",
    "useCases": [
      {
        "label": "Nhờ cho mượn",
        "phrase": "ペンを貸してください",
        "meaning": "Câu cứu nguy rất hay dùng khi quên đồ trong lớp.",
        "ex": "すみません、鉛筆《えんぴつ》を 貸《か》してください。",
        "exVi": "Xin lỗi, cho mình mượn cây bút chì với."
      },
      {
        "label": "Cho bạn mượn vở/sách",
        "phrase": "ノートを貸す",
        "meaning": "Cho bạn xem hoặc chép lại bài vở.",
        "ex": "休《やす》んだ 友達《ともだち》に ノートを 貸《か》しました。",
        "exVi": "Tôi đã cho bạn nghỉ học mượn vở."
      },
      {
        "label": "Đề nghị cho mượn",
        "phrase": "貸しましょうか",
        "meaning": "Chủ động đề nghị giúp bạn khi thấy bạn thiếu đồ.",
        "ex": "ペンが ないんですか。貸《か》しましょうか。",
        "exVi": "Bạn không có bút à? Để mình cho mượn nhé?"
      }
    ]
  },
  {
    "id": "l1-real-verb-8",
    "jp": "返す",
    "reading": "かえす",
    "group": "I",
    "particle": "[Ai] に [Đồ] を 返す",
    "structure": "[Ai] に [Cái gì] を 返します",
    "masu": "返します",
    "te": "返して",
    "usage": "Trả lại đồ đã mượn cho người chủ (dùng に). Khác với 帰る (về nhà). Nhóm I: かえします / かえして.",
    "vi": "trả lại",
    "ex": "明日《あした》、友達《ともだち》に 本《ほん》を 返《かえ》します。",
    "exVi": "Ngày mai tôi trả lại sách cho bạn.",
    "useCases": [
      {
        "label": "Trả sách thư viện",
        "phrase": "図書館に本を返す",
        "meaning": "Mang sách đến trả đúng hạn quy định.",
        "ex": "今週《こんしゅう》の 金曜日《きんようび》までに 本《ほん》を 返《かえ》さなければなりません。",
        "exVi": "Tôi phải trả sách cho thư viện trước thứ Sáu tuần này."
      },
      {
        "label": "Trả đồ mượn bạn",
        "phrase": "友達にペンを返す",
        "meaning": "Trả lại đồ dùng học tập sau khi mượn xong.",
        "ex": "ありがとう。あとで ペンを 返《かえ》しますね。",
        "exVi": "Cảm ơn nhé. Lát nữa mình trả bút lại cho bạn."
      },
      {
        "label": "Nộp/trả bài kiểm tra",
        "phrase": "テストを返す",
        "meaning": "Giáo viên phát trả bài thi sau khi chấm.",
        "ex": "先生《せんせい》が テストを 返《かえ》しました。",
        "exVi": "Cô giáo đã trả bài kiểm tra."
      }
    ]
  },
  {
    "id": "l1-real-verb-9",
    "jp": "終わる",
    "reading": "おわる",
    "group": "I",
    "particle": "[Việc] が 終わる",
    "structure": "[Việc] が [Giờ] に 終わります",
    "masu": "終わります",
    "te": "終わって",
    "usage": "Sự việc, tiết học kết thúc (tự động từ đi với が). Nhóm I: おわります / おわって.",
    "vi": "kết thúc / xong",
    "ex": "授業《じゅぎょう》は 三時《さんじ》に 終《お》わります。",
    "exVi": "Tiết học kết thúc lúc 3 giờ.",
    "useCases": [
      {
        "label": "Giờ học kết thúc",
        "phrase": "授業が終わる",
        "meaning": "Nói thời điểm tan học mỗi ngày.",
        "ex": "今日《きょう》の 授業《じゅぎょう》は 十二時半《じゅうにじはん》に 終《お》わります。",
        "exVi": "Tiết học hôm nay kết thúc lúc 12 giờ rưỡi."
      },
      {
        "label": "Làm xong bài tập",
        "phrase": "宿題が終わる",
        "meaning": "Hoàn thành bài tập hoặc kỳ thi.",
        "ex": "やっと 宿題《しゅくだい》が 終《お》わりました。",
        "exVi": "Cuối cùng bài tập về nhà cũng làm xong rồi."
      },
      {
        "label": "Sau khi xong việc",
        "phrase": "終わってから",
        "meaning": "Nối hai hành động bằng V-てから.",
        "ex": "テストが 終《お》わってから、みんなで 食堂《しょくどう》へ 行《い》きます。",
        "exVi": "Sau khi thi xong mọi người cùng đi nhà ăn."
      }
    ]
  },
  {
    "id": "l1-real-verb-10",
    "jp": "休む",
    "reading": "やすむ",
    "group": "I",
    "particle": "[Trường / việc] を 休む",
    "structure": "[Nơi / việc] を 休みます",
    "masu": "休みます",
    "te": "休んで",
    "usage": "Nghỉ ngơi hoặc xin nghỉ buổi học/làm (buổi học bị nghỉ đi với を). Nhóm I: やすみます / やすんで.",
    "vi": "nghỉ / nghỉ ngơi",
    "ex": "明日《あした》は 学校《がっこう》を 休《やす》みます。",
    "exVi": "Ngày mai tôi nghỉ học.",
    "useCases": [
      {
        "label": "Xin nghỉ học",
        "phrase": "学校を休む",
        "meaning": "Báo vắng buổi học bằng trợ từ を.",
        "ex": "熱《ねつ》が あるので、今日《きょう》は 学校《がっこう》を 休《やす》みます。",
        "exVi": "Vì bị sốt nên hôm nay em xin nghỉ học."
      },
      {
        "label": "Nghỉ giải lao",
        "phrase": "ちょっと休む",
        "meaning": "Nghỉ ngơi giữa các tiết học.",
        "ex": "十分《じゅっぷん》 休《やす》んでから、次《つぎ》の 勉強《べんきょう》を しましょう。",
        "exVi": "Nghỉ 10 phút rồi chúng ta học tiếp nhé."
      },
      {
        "label": "Nghỉ ngơi ở nhà",
        "phrase": "家でゆっくり休む",
        "meaning": "Dành thời gian nghỉ ngơi cuối tuần.",
        "ex": "日曜日《にちようび》は 家《いえ》で ゆっくり 休《やす》みました。",
        "exVi": "Chủ nhật tôi đã nghỉ ngơi thoải mái ở nhà."
      }
    ]
  },
  {
    "id": "l1-real-verb-11",
    "jp": "遅刻する",
    "reading": "ちこくする",
    "group": "III",
    "particle": "[Trường / giờ] に 遅刻する",
    "structure": "[Nơi / việc] に 遅刻します",
    "masu": "遅刻します",
    "te": "遅刻して",
    "usage": "Đến muộn giờ học, cuộc hẹn (dùng trợ từ に, không dùng を). Nhóm III.",
    "vi": "đi muộn",
    "ex": "学校《がっこう》に 遅刻《ちこく》しません。",
    "exVi": "Tôi không đi học muộn.",
    "useCases": [
      {
        "label": "Đến lớp muộn",
        "phrase": "授業に遅刻する",
        "meaning": "Bị trễ giờ vào lớp (đi với に).",
        "ex": "電車《でんしゃ》が 遅《おく》れて、授業《じゅぎょう》に 遅刻《ちこく》しました。",
        "exVi": "Tàu trễ nên tôi đã đến lớp muộn."
      },
      {
        "label": "Nhắc đừng trễ giờ",
        "phrase": "遅刻しないでください",
        "meaning": "Nhắc nhở giờ tập trung hoặc giờ thi.",
        "ex": "明日《あした》は 試験《しけん》ですから、絶対《ぜったい》に 遅刻《ちこく》しないでください。",
        "exVi": "Ngày mai có bài thi nên tuyệt đối đừng đi muộn nhé."
      },
      {
        "label": "Báo sắp đến muộn",
        "phrase": "遅刻しそうです",
        "meaning": "Báo cho giáo viên biết mình có thể đến trễ.",
        "ex": "すみません、十分《じゅっぷん》 遅刻《ちこく》しそうです。",
        "exVi": "Xin lỗi, em có thể đến muộn 10 phút ạ."
      }
    ]
  },
  {
    "id": "l1-real-verb-12",
    "jp": "欠席する",
    "reading": "けっせきする",
    "group": "III",
    "particle": "[Giờ học / buổi họp] を / に 欠席する",
    "structure": "[Buổi học] を 欠席します",
    "masu": "欠席します",
    "te": "欠席して",
    "usage": "Vắng mặt có báo hoặc không có mặt trong buổi học/họp. Trang trọng hơn 休む. Nhóm III.",
    "vi": "vắng mặt / nghỉ",
    "ex": "今日《きょう》、授業《じゅぎょう》を 欠席《けっせき》します。",
    "exVi": "Hôm nay em vắng tiết học.",
    "useCases": [
      {
        "label": "Xin phép vắng học",
        "phrase": "授業を欠席する",
        "meaning": "Báo vắng mặt một buổi học cụ thể.",
        "ex": "病院《びょういん》へ 行《い》くため、午後《ごご》の 授業《じゅぎょう》を 欠席《けっせき》します。",
        "exVi": "Vì đi bệnh viện nên em xin vắng buổi học chiều."
      },
      {
        "label": "Không vắng buổi nào",
        "phrase": "一度も欠席しない",
        "meaning": "Nói về việc đi học chuyên cần.",
        "ex": "今月《こんげつ》は 一度《いちど》も 欠席《けっせき》しませんでした。",
        "exVi": "Tháng này tôi không vắng buổi nào."
      },
      {
        "label": "Liên lạc báo vắng",
        "phrase": "欠席の連絡をする",
        "meaning": "Nhắn tin hoặc gọi báo trường trước khi nghỉ.",
        "ex": "欠席《けっせき》する ときは 必《かなら》ず 連絡《れんらく》してください。",
        "exVi": "Khi vắng mặt nhất định phải liên lạc nhé."
      }
    ]
  },
  {
    "id": "l1-real-verb-13",
    "jp": "出席する",
    "reading": "しゅっせきする",
    "group": "III",
    "particle": "[Giờ học / buổi lễ] に 出席する",
    "structure": "[Buổi học] に 出席します",
    "masu": "出席します",
    "te": "出席して",
    "usage": "Có mặt, tham dự đầy đủ buổi học hoặc cuộc họp (đi với に). Nhóm III.",
    "vi": "có mặt / dự học",
    "ex": "毎日《まいにち》、授業《じゅぎょう》に 出席《しゅっせき》します。",
    "exVi": "Mỗi ngày tôi đều dự học.",
    "useCases": [
      {
        "label": "Tham dự đầy đủ giờ học",
        "phrase": "授業に出席する",
        "meaning": "Đi học chuyên cần hằng ngày (đi với に).",
        "ex": "留学生《りゅうがくせい》は 毎日《まいにち》 授業《じゅぎょう》に 出席《しゅっせき》しなければなりません。",
        "exVi": "Du học sinh phải đi học đầy đủ mỗi ngày."
      },
      {
        "label": "Tham dự sự kiện trường",
        "phrase": "入学式に出席する",
        "meaning": "Tham gia lễ khai giảng, tốt nghiệp hoặc họp lớp.",
        "ex": "来週《らいしゅう》の 説明会《せつめいかい》に 出席《しゅっせき》します。",
        "exVi": "Tuần sau tôi sẽ tham dự buổi hướng dẫn."
      },
      {
        "label": "Điểm danh đầu giờ",
        "phrase": "出席を取る",
        "meaning": "Giáo viên gọi tên điểm danh lớp.",
        "ex": "先生《せんせい》は 朝《あさ》 九時《くじ》に 出席《しゅっせき》を 取《と》ります。",
        "exVi": "Cô giáo điểm danh vào 9 giờ sáng."
      }
    ]
  },
  {
    "id": "l1-real-verb-14",
    "jp": "提出する",
    "reading": "ていしゅつする",
    "group": "III",
    "particle": "[Bài tập / giấy tờ] を [Ai] に 提出する",
    "structure": "[Bài / giấy] を 提出します",
    "masu": "提出します",
    "te": "提出して",
    "usage": "Nộp bài tập, báo cáo hoặc giấy tờ cho giáo viên/văn phòng. Nhóm III.",
    "vi": "nộp",
    "ex": "宿題《しゅくだい》を 提出《ていしゅつ》します。",
    "exVi": "Tôi nộp bài tập về nhà.",
    "useCases": [
      {
        "label": "Nộp bài tập về nhà",
        "phrase": "宿題を提出する",
        "meaning": "Nộp bài tập cho giáo viên đầu buổi học.",
        "ex": "朝《あさ》 教室《きょうしつ》で 宿題《しゅくだい》を 提出《ていしゅつ》しました。",
        "exVi": "Buổi sáng tôi đã nộp bài tập ở lớp."
      },
      {
        "label": "Nộp trước hạn chót",
        "phrase": "締め切りまでに提出する",
        "meaning": "Nộp bài hoặc đơn từ đúng hạn quy định.",
        "ex": "レポートは 金曜日《きんようび》までに 提出《ていしゅつ》してください。",
        "exVi": "Hãy nộp báo cáo trước thứ Sáu."
      },
      {
        "label": "Nộp đơn cho văn phòng",
        "phrase": "先生に書類を提出する",
        "meaning": "Nộp giấy xin phép hoặc hồ sơ cho người phụ trách.",
        "ex": "事務室《じむしつ》に 書類《しょるい》を 提出《ていしゅつ》します。",
        "exVi": "Tôi nộp giấy tờ cho phòng hành chính."
      }
    ]
  },
  {
    "id": "l1-real-verb-15",
    "jp": "連絡する",
    "reading": "れんらくする",
    "group": "III",
    "particle": "[Ai] に [Nội dung] を 連絡する",
    "structure": "[Ai] に 連絡します",
    "masu": "連絡します",
    "te": "連絡して",
    "usage": "Báo tin, nhắn tin hoặc gọi điện liên lạc cho ai (người nhận đi với に). Nhóm III.",
    "vi": "liên lạc",
    "ex": "先生《せんせい》に 連絡《れんらく》します。",
    "exVi": "Tôi liên lạc với giáo viên.",
    "useCases": [
      {
        "label": "Báo khi đi muộn / nghỉ",
        "phrase": "学校に連絡する",
        "meaning": "Gọi hoặc nhắn cho trường khi có việc đột xuất.",
        "ex": "遅《おく》れる ときは 学校《がっこう》に 連絡《れんらく》してください。",
        "exVi": "Khi đến muộn hãy liên lạc với nhà trường."
      },
      {
        "label": "Liên lạc với bạn bè",
        "phrase": "友達に連絡する",
        "meaning": "Nhắn tin hẹn giờ gặp hoặc hỏi bài.",
        "ex": "あとで 友達《ともだち》に メールで 連絡《れんらく》します。",
        "exVi": "Lát nữa tôi sẽ nhắn email liên lạc với bạn."
      },
      {
        "label": "Chờ thông báo kết quả",
        "phrase": "後で連絡します",
        "meaning": "Nói sẽ báo lại khi có thông tin.",
        "ex": "時間《じかん》が 決《き》まったら、すぐ 連絡《れんらく》します。",
        "exVi": "Khi chốt xong giờ tôi sẽ liên lạc ngay."
      }
    ]
  },
  {
    "id": "l1-real-verb-16",
    "jp": "確認する",
    "reading": "かくにんする",
    "group": "III",
    "particle": "[Nội dung] を 確認する",
    "structure": "[Điều gì] を 確認します",
    "masu": "確認します",
    "te": "確認して",
    "usage": "Kiểm tra, xác nhận lại lịch, bài làm hoặc thông tin cho chắc chắn. Nhóm III.",
    "vi": "xác nhận / kiểm tra",
    "ex": "時間《じかん》を 確認《かくにん》します。",
    "exVi": "Tôi kiểm tra lại thời gian.",
    "useCases": [
      {
        "label": "Kiểm tra lại lịch học",
        "phrase": "時間を確認する",
        "meaning": "Xem lại giờ thi, phòng học hoặc lịch nộp bài.",
        "ex": "テストの 時間《じかん》と 教室《きょうしつ》を 確認《かくにん》しました。",
        "exVi": "Tôi đã kiểm tra lại giờ và phòng thi."
      },
      {
        "label": "Kiểm tra lại đáp án",
        "phrase": "答えを確認する",
        "meaning": "Đối chiếu câu trả lời sau khi làm bài.",
        "ex": "提出《ていしゅつ》する 前《まえ》に もう一度《いちど》 確認《かくにん》してください。",
        "exVi": "Trước khi nộp hãy kiểm tra lại một lần nữa."
      },
      {
        "label": "Xác nhận với giáo viên",
        "phrase": "先生に確認する",
        "meaning": "Hỏi lại thầy cô để chắc chắn mình hiểu đúng.",
        "ex": "宿題《しゅくだい》の 締《し》め切《き》りを 先生《せんせい》に 確認《かくにん》します。",
        "exVi": "Tôi xác nhận lại hạn nộp bài tập với cô giáo."
      }
    ]
  },
  {
    "id": "l1-real-verb-17",
    "jp": "相談する",
    "reading": "そうだんする",
    "group": "III",
    "particle": "[Ai] に [Vấn đề] を / について 相談する",
    "structure": "[Ai] に 相談します",
    "masu": "相談します",
    "te": "相談して",
    "usage": "Hỏi ý kiến, tâm sự hoặc bàn bạc tìm hướng giải quyết với ai (dùng に hoặc と). Nhóm III.",
    "vi": "trao đổi / hỏi ý kiến",
    "ex": "先生《せんせい》に 相談《そうだん》します。",
    "exVi": "Tôi hỏi ý kiến giáo viên.",
    "useCases": [
      {
        "label": "Xin lời khuyên từ thầy cô",
        "phrase": "先生に相談する",
        "meaning": "Hỏi ý kiến giáo viên về việc học, thi cử hoặc đời sống.",
        "ex": "進学《しんがく》について 田中《たなか》先生《せんせい》に 相談《そうだん》しました。",
        "exVi": "Tôi đã hỏi ý kiến cô Tanaka về việc học lên."
      },
      {
        "label": "Bàn bạc cùng bạn",
        "phrase": "友達と相談する",
        "meaning": "Cùng bạn thảo luận chọn phương án tốt.",
        "ex": "発表《はっぴょう》の テーマを 友達《ともだち》と 相談《そうだん》します。",
        "exVi": "Tôi bàn bạc chủ đề thuyết trình với bạn."
      },
      {
        "label": "Xin tư vấn khi gặp khó",
        "phrase": "相談してもいいですか",
        "meaning": "Xin phép thầy cô dành chút thời gian trao đổi.",
        "ex": "先生《せんせい》、授業《じゅぎょう》の 後《あと》で 少《すこ》し 相談《そうだん》してもいいですか。",
        "exVi": "Cô ơi, sau giờ học em xin hỏi ý kiến cô một chút được không ạ?"
      }
    ]
  },
  {
    "id": "l1-real-verb-18",
    "jp": "準備する",
    "reading": "じゅんびする",
    "group": "III",
    "particle": "[Việc gì] を 準備する",
    "structure": "[Cái gì] を 準備します",
    "masu": "準備します",
    "te": "準備して",
    "usage": "Chuẩn bị sẵn đồ dùng, tài liệu hoặc tinh thần trước khi sự việc diễn ra. Nhóm III.",
    "vi": "chuẩn bị",
    "ex": "授業《じゅぎょう》の 準備《じゅんび》を します。",
    "exVi": "Tôi chuẩn bị cho tiết học.",
    "useCases": [
      {
        "label": "Chuẩn bị đồ đi học",
        "phrase": "教科書を準備する",
        "meaning": "Sắp sẵn sách vở, bút thước trước giờ học.",
        "ex": "夜《よる》のうちに 明日《あした》の 教科書《きょうかしょ》を 準備《じゅんび》します。",
        "exVi": "Buổi tối tôi chuẩn bị sẵn sách giáo khoa cho ngày mai."
      },
      {
        "label": "Chuẩn bị cho bài thi",
        "phrase": "試験の準備をする",
        "meaning": "Ôn tập và chuẩn bị trước kỳ kiểm tra.",
        "ex": "今週《こんしゅう》は 試験《しけん》の 準備《じゅんび》で 忙《いそが》しいです。",
        "exVi": "Tuần này tôi bận chuẩn bị cho kỳ thi."
      },
      {
        "label": "Chuẩn bị thuyết trình",
        "phrase": "発表の準備",
        "meaning": "Soạn nội dung và slide cho buổi thuyết trình.",
        "ex": "クラスで 発表《はっぴょう》する 準備《じゅんび》が できました。",
        "exVi": "Tôi đã chuẩn bị xong cho bài thuyết trình ở lớp."
      }
    ]
  },
  {
    "id": "l1-real-verb-20",
    "jp": "復習する",
    "reading": "ふくしゅうする",
    "group": "III",
    "particle": "[Bài học] を 復習する",
    "structure": "[Nội dung] を 復習します",
    "masu": "復習します",
    "te": "復習して",
    "usage": "Ôn lại kiến thức đã học sau giờ học. Ngược nghĩa với 予習する (chuẩn bị bài mới). Nhóm III.",
    "vi": "ôn bài",
    "ex": "毎晩《まいばん》、授業《じゅぎょう》を 復習《ふくしゅう》します。",
    "exVi": "Mỗi tối tôi ôn lại bài đã học.",
    "useCases": [
      {
        "label": "Ôn bài hằng ngày",
        "phrase": "今日の授業を復習する",
        "meaning": "Xem lại từ vựng và ngữ pháp đã học trong ngày.",
        "ex": "家《いえ》へ 帰《かえ》ってから、今日《きょう》の 授業《じゅぎょう》を 復習《ふくしゅう》します。",
        "exVi": "Về nhà xong tôi ôn lại bài học hôm nay."
      },
      {
        "label": "Ôn chữ Kanji trước thi",
        "phrase": "漢字を復習する",
        "meaning": "Luyện lại các chữ Hán dễ quên.",
        "ex": "テストの 前《まえ》に 漢字《かんじ》を よく 復習《ふくしゅう》したほうがいいです。",
        "exVi": "Trước kỳ thi nên ôn kỹ chữ Kanji."
      },
      {
        "label": "Ôn cùng bạn",
        "phrase": "友達と復習する",
        "meaning": "Cùng bạn hỏi qua lại để nhớ lâu hơn.",
        "ex": "図書館《としょかん》で 友達《ともだち》と 文法《ぶんぽう》を 復習《ふくしゅう》しました。",
        "exVi": "Tôi đã ôn ngữ pháp cùng bạn ở thư viện."
      }
    ]
  },
  {
    "id": "l1-real-verb-21",
    "jp": "予習する",
    "reading": "よしゅうする",
    "group": "III",
    "particle": "[Bài mới] を 予習する",
    "structure": "[Bài mới] を 予習します",
    "masu": "予習します",
    "te": "予習して",
    "usage": "Đọc trước từ mới, bài khóa trước khi lên lớp. Nhóm III.",
    "vi": "chuẩn bị bài trước",
    "ex": "明日《あした》の 授業《じゅぎょう》を 予習《よしゅう》します。",
    "exVi": "Tôi xem trước bài cho tiết học ngày mai.",
    "useCases": [
      {
        "label": "Xem trước bài mới",
        "phrase": "新しい言葉を予習する",
        "meaning": "Tra nghĩa từ mới trước buổi học.",
        "ex": "明日《あした》の 新《あたら》しい 言葉《ことば》を 予習《よしゅう》しました。",
        "exVi": "Tôi đã xem trước từ mới cho ngày mai."
      },
      {
        "label": "Thói quen chuẩn bị bài",
        "phrase": "毎日予習する",
        "meaning": "Duy trì việc xem trước bài giúp nghe hiểu tốt hơn.",
        "ex": "授業《じゅぎょう》の 前《まえ》に 少《すこ》し 予習《よしゅう》すると 分《わ》かりやすいです。",
        "exVi": "Xem trước bài một chút trước giờ học sẽ dễ hiểu hơn."
      },
      {
        "label": "Đọc trước bài đọc hiểu",
        "phrase": "本文を予習する",
        "meaning": "Đọc lướt đoạn văn trước khi vào lớp phân tích.",
        "ex": "今晩《こんばん》、次《つぎ》の 課《か》を 予習《よしゅう》しなければなりません。",
        "exVi": "Tối nay tôi phải chuẩn bị trước bài tiếp theo."
      }
    ]
  },
  {
    "id": "l1-real-verb-22",
    "jp": "発表する",
    "reading": "はっぴょうする",
    "group": "III",
    "particle": "[Chủ đề] を [Nơi] で 発表する",
    "structure": "[Nơi] で [Chủ đề] を 発表します",
    "masu": "発表します",
    "te": "発表して",
    "usage": "Trình bày bài nói trước lớp hoặc công bố kết quả (nơi trình bày dùng で). Nhóm III.",
    "vi": "thuyết trình / phát biểu",
    "ex": "教室《きょうしつ》で 発表《はっぴょう》します。",
    "exVi": "Tôi thuyết trình trong lớp.",
    "useCases": [
      {
        "label": "Thuyết trình trước lớp",
        "phrase": "みんなの前で発表する",
        "meaning": "Trình bày bài nói hoặc báo cáo tại lớp.",
        "ex": "来週《らいしゅう》、みんなの前《まえ》で 日本語《にほんご》で 発表《はっぴょう》します。",
        "exVi": "Tuần sau tôi sẽ thuyết trình bằng tiếng Nhật trước lớp."
      },
      {
        "label": "Trình bày kết quả nhóm",
        "phrase": "意見を発表する",
        "meaning": "Nêu ý kiến của bản thân hoặc nhóm.",
        "ex": "グループで 決《き》めた 意見《いけん》を 発表《はっぴょう》しました。",
        "exVi": "Tôi đã trình bày ý kiến mà nhóm đã thống nhất."
      },
      {
        "label": "Công bố lịch / kết quả",
        "phrase": "結果を発表する",
        "meaning": "Nhà trường hoặc thầy cô thông báo kết quả thi.",
        "ex": "先生《せんせい》が 試験《しけん》の 結果《けっか》を 発表《はっぴょう》します。",
        "exVi": "Giáo viên công bố kết quả bài thi."
      }
    ]
  },
  {
    "id": "l1-real-verb-23",
    "jp": "練習する",
    "reading": "れんしゅうする",
    "group": "III",
    "particle": "[Kỹ năng] を 練習する",
    "structure": "[Cái gì] を 練習します",
    "masu": "練習します",
    "te": "練習して",
    "usage": "Luyện tập đi lặp lại nhiều lần (nói, viết chữ, phát âm). Nhóm III.",
    "vi": "luyện tập",
    "ex": "毎日《まいにち》、日本語《にほんご》を 練習《れんしゅう》します。",
    "exVi": "Mỗi ngày tôi luyện tiếng Nhật.",
    "useCases": [
      {
        "label": "Luyện nói giao tiếp",
        "phrase": "会話を練習する",
        "meaning": "Luyện hội thoại theo cặp với bạn cùng lớp.",
        "ex": "友達《ともだち》と 教室《きょうしつ》で 会話《かいわ》を 練習《れんしゅう》します。",
        "exVi": "Tôi luyện hội thoại với bạn trong lớp."
      },
      {
        "label": "Luyện viết Kanji",
        "phrase": "漢字を練習する",
        "meaning": "Viết nhiều lần vào vở cho nhớ mặt chữ.",
        "ex": "ノートに 漢字《かんじ》を 十回《じゅっかい》 練習《れんしゅう》しました。",
        "exVi": "Tôi đã luyện viết chữ Kanji 10 lần vào vở."
      },
      {
        "label": "Tập dượt thuyết trình",
        "phrase": "発表の練習をする",
        "meaning": "Tập nói trước khi lên trình bày thật.",
        "ex": "家《いえ》で 鏡《かがみ》を 見《み》ながら 発表《はっぴょう》を 練習《れんしゅう》します。",
        "exVi": "Tôi vừa nhìn gương ở nhà vừa tập thuyết trình."
      }
    ]
  },
  {
    "id": "l1-real-verb-24",
    "jp": "間に合う",
    "reading": "まにあう",
    "group": "I",
    "particle": "[Giờ / buổi học / tàu] に 間に合う",
    "structure": "[Việc / giờ] に 間に合います",
    "masu": "間に合います",
    "te": "間に合って",
    "usage": "Kịp giờ cho tiết học, chuyến tàu hay hạn nộp (mốc cần kịp đi với に). Nhóm I: まにあいます / まにあって.",
    "vi": "kịp giờ",
    "ex": "授業《じゅぎょう》に 間《ま》に合《あ》います。",
    "exVi": "Tôi kịp giờ học.",
    "useCases": [
      {
        "label": "Kịp giờ vào lớp",
        "phrase": "授業に間に合う",
        "meaning": "Đến trường trước khi chuông reo vào tiết.",
        "ex": "急《いそ》いで 走《はし》ったので、授業《じゅぎょう》に 間《ま》に合《あ》いました。",
        "exVi": "Vì chạy vội nên tôi đã kịp giờ học."
      },
      {
        "label": "Kịp chuyến xe buýt/tàu",
        "phrase": "バスに間に合う",
        "meaning": "Ra bến kịp chuyến xe đi học.",
        "ex": "朝《あさ》 早《はや》く 出《で》れば、八時《はちじ》の バスに 間《ま》に合《あ》います。",
        "exVi": "Nếu ra khỏi nhà sớm thì sẽ kịp chuyến xe buýt 8 giờ."
      },
      {
        "label": "Kịp hạn nộp bài",
        "phrase": "締め切りに間に合う",
        "meaning": "Hoàn thành và nộp bài trước giờ chốt.",
        "ex": "なんとか 宿題《しゅくだい》の 締《し》め切《き》りに 間《ま》に合《あ》いました。",
        "exVi": "Tôi cũng kịp hạn nộp bài tập về nhà."
      }
    ]
  },
  {
    "id": "l1-exp-vb-hairu",
    "jp": "入る",
    "reading": "はいる",
    "group": "I",
    "particle": "[Nơi] に 入る",
    "structure": "[Nơi] に 入ります",
    "masu": "入ります",
    "te": "入って",
    "usage": "Đi vào trong một không gian (cổng trường, lớp học, phòng giáo viên). Nơi đi vào dùng に.",
    "vi": "đi vào / bước vào",
    "ex": "校門《こうもん》を 入《はい》って、教室《きょうしつ》に 入《はい》ります。",
    "exVi": "Qua cổng trường rồi tôi bước vào phòng học.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Vào phòng học",
        "phrase": "教室に入る",
        "meaning": "Bước vào lớp trước giờ học.",
        "ex": "チャイムが 鳴《な》る 前《まえ》に 教室《きょうしつ》に 入《はい》ります。",
        "exVi": "Tôi vào lớp trước khi chuông reo."
      },
      {
        "label": "Vào phòng giáo viên",
        "phrase": "職員室に入る",
        "meaning": "Xin phép rồi bước vào gặp thầy cô.",
        "ex": "「失礼《しつれい》します」と 言《い》って 職員室《しょくいんしつ》に 入《はい》ります。",
        "exVi": "Tôi nói 'Xin phép ạ' rồi bước vào phòng giáo viên."
      },
      {
        "label": "Vào câu lạc bộ",
        "phrase": "部活に入る",
        "meaning": "Tham gia một câu lạc bộ ở trường.",
        "ex": "来月《らいげつ》から サッカーの 部活《ぶかつ》に 入《はい》りたいです。",
        "exVi": "Từ tháng sau tôi muốn tham gia câu lạc bộ bóng đá."
      }
    ]
  },
  {
    "id": "l1-exp-vb-deru",
    "jp": "出る",
    "reading": "でる",
    "group": "II",
    "particle": "[Nơi] を 出る",
    "structure": "[Nơi] を 出ます",
    "masu": "出ます",
    "te": "出て",
    "usage": "Đi ra khỏi một nơi (lớp học, cổng trường, thư viện). Nơi rời khỏi đi với を.",
    "vi": "ra khỏi / đi ra",
    "ex": "授業《じゅぎょう》の 後《あと》で 教室《きょうしつ》を 出《で》ます。",
    "exVi": "Sau tiết học tôi ra khỏi phòng học.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Ra khỏi phòng học",
        "phrase": "教室を出る",
        "meaning": "Rời lớp khi hết tiết.",
        "ex": "チャイムが 鳴《な》ってから 教室《きょうしつ》を 出《で》ました。",
        "exVi": "Sau khi chuông reo tôi đã ra khỏi lớp."
      },
      {
        "label": "Ra cổng trường",
        "phrase": "校門を出る",
        "meaning": "Ra khỏi cổng trường lúc tan học.",
        "ex": "五時《ごじ》に 校門《こうもん》を 出《で》て 家《いえ》へ 帰《かえ》ります。",
        "exVi": "5 giờ tôi ra khỏi cổng trường để về nhà."
      },
      {
        "label": "Tham gia buổi tập",
        "phrase": "練習に出る",
        "meaning": "Có mặt tham gia buổi tập/tiết học.",
        "ex": "今日《きょう》は 運動場《うんどうじょう》の 練習《れんしゅう》に 出《で》ます。",
        "exVi": "Hôm nay tôi ra sân vận động tập luyện."
      }
    ]
  },
  {
    "id": "l1-exp-vb-aruku",
    "jp": "歩く",
    "reading": "あるく",
    "group": "I",
    "particle": "[Nơi] を 歩く",
    "structure": "[Nơi] を 歩きます",
    "masu": "歩きます",
    "te": "歩いて",
    "usage": "Đi bộ dọc theo một không gian (hành lang, sân trường, con đường). Đi với trợ từ を.",
    "vi": "đi bộ",
    "ex": "廊下《ろうか》は 静《しず》かに 歩《ある》きます。",
    "exVi": "Ở hành lang phải đi bộ nhẹ nhàng.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Đi trên hành lang",
        "phrase": "廊下を歩く",
        "meaning": "Đi bộ đúng quy định trong trường.",
        "ex": "廊下《ろうか》は 走《はし》らずに ゆっくり 歩《ある》きます。",
        "exVi": "Ở hành lang không chạy mà đi bộ từ từ."
      },
      {
        "label": "Đi bộ đến trường",
        "phrase": "学校まで歩く",
        "meaning": "Đi bộ từ nhà tới cổng trường.",
        "ex": "家《いえ》から 校門《こうもん》まで 十分《じゅっぷん》 歩《ある》きます。",
        "exVi": "Từ nhà đến cổng trường tôi đi bộ 10 phút."
      },
      {
        "label": "Đi dạo sân trường",
        "phrase": "校庭を歩く",
        "meaning": "Đi bộ cùng bạn ở sân trường giờ ra chơi.",
        "ex": "休《やす》み時間《じかん》に 友達《ともだち》と 校庭《こうてい》を 歩《ある》きました。",
        "exVi": "Giờ ra chơi tôi đã đi bộ ở sân trường cùng bạn."
      }
    ]
  },
  {
    "id": "l1-exp-vb-hashiru",
    "jp": "走る",
    "reading": "はしる",
    "group": "I",
    "particle": "[Nơi] を 走る",
    "structure": "[Nơi] を 走ります",
    "masu": "走ります",
    "te": "走って",
    "usage": "Chạy ở sân vận động/sân trường, hoặc chạy vội để kịp giờ. Nơi chạy đi với を.",
    "vi": "chạy",
    "ex": "運動場《うんどうじょう》を 三周《さんしゅう》 走《はし》ります。",
    "exVi": "Tôi chạy 3 vòng sân vận động.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Chạy trên sân vận động",
        "phrase": "運動場を走る",
        "meaning": "Tập chạy trong giờ thể dục hoặc câu lạc bộ.",
        "ex": "放課後《ほうかご》、運動場《うんどうじょう》を 走《はし》りました。",
        "exVi": "Sau giờ học tôi đã chạy ở sân vận động."
      },
      {
        "label": "Cấm chạy hành lang",
        "phrase": "廊下を走らない",
        "meaning": "Nhắc nhở nội quy trong trường.",
        "ex": "階段《かいだん》や 廊下《ろうか》を 走《はし》っては いけません。",
        "exVi": "Không được chạy trên cầu thang hay hành lang."
      },
      {
        "label": "Chạy cho kịp giờ",
        "phrase": "急いで走る",
        "meaning": "Chạy nhanh khi sắp trễ giờ vào lớp.",
        "ex": "遅刻《ちこく》しそうなので、校門《こうもん》から 走《はし》りました。",
        "exVi": "Vì sắp trễ giờ nên tôi đã chạy từ cổng trường."
      }
    ]
  },
  {
    "id": "l1-exp-vb-agaru",
    "jp": "上がる",
    "reading": "あがる",
    "group": "I",
    "particle": "[Cầu thang / tầng] を・に 上がる",
    "structure": "階段《かいだん》を 上がります",
    "masu": "上がります",
    "te": "上がって",
    "usage": "Đi lên cầu thang, lên tầng trên, hoặc điểm số tăng lên.",
    "vi": "lên / tăng lên",
    "ex": "階段《かいだん》を 上《あ》がって、三階《さんがい》の 教室《きょうしつ》へ 行《い》きます。",
    "exVi": "Lên cầu thang rồi đi tới phòng học tầng 3.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Lên cầu thang",
        "phrase": "階段を上がる",
        "meaning": "Đi từ tầng dưới lên tầng trên.",
        "ex": "図書館《としょかん》へ 行《い》くには、この 階段《かいだん》を 上《あ》がります。",
        "exVi": "Để lên thư viện thì đi lên cầu thang này."
      },
      {
        "label": "Lên bục phát biểu",
        "phrase": "前に上がる",
        "meaning": "Bước lên bục giảng.",
        "ex": "名前《なまえ》を 呼《よ》ばれたら、黒板《こくばん》の 前《まえ》に 上《あ》がります。",
        "exVi": "Khi được gọi tên thì bước lên trước bảng."
      },
      {
        "label": "Điểm số tăng",
        "phrase": "成績が上がる",
        "meaning": "Kết quả học tập tiến bộ.",
        "ex": "毎日《まいにち》 復習《ふくしゅう》すれば、成績《せいせき》が 上《あ》がります。",
        "exVi": "Nếu ôn bài mỗi ngày thì thành tích sẽ tăng."
      }
    ]
  },
  {
    "id": "l1-exp-vb-oriru",
    "jp": "降りる",
    "reading": "おりる",
    "group": "II",
    "particle": "[Cầu thang / xe] を 降りる",
    "structure": "階段《かいだん》を 降ります",
    "masu": "降ります",
    "te": "降りて",
    "usage": "Đi xuống cầu thang hoặc xuống xe buýt/tàu. Nơi bước xuống đi với を.",
    "vi": "đi xuống / xuống xe",
    "ex": "階段《かいだん》を 降《お》りて、食堂《しょくどう》へ 行《い》きます。",
    "exVi": "Xuống cầu thang rồi đi tới nhà ăn.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Xuống cầu thang",
        "phrase": "階段を降りる",
        "meaning": "Đi từ tầng trên xuống tầng trệt.",
        "ex": "昼休《ひるやす》みに 一階《いっかい》まで 階段《かいだん》を 降《お》りました。",
        "exVi": "Giờ nghỉ trưa tôi xuống cầu thang tới tầng 1."
      },
      {
        "label": "Xuống xe buýt",
        "phrase": "バスを降りる",
        "meaning": "Xuống xe ở trạm trước cổng trường.",
        "ex": "校門《こうもん》の 前《まえ》で バスを 降《お》ります。",
        "exVi": "Tôi xuống xe buýt ở trước cổng trường."
      },
      {
        "label": "Ra sân trường",
        "phrase": "校庭に降りる",
        "meaning": "Từ lớp học đi xuống sân trường.",
        "ex": "体育館《たいいくかん》の 後《あと》で 校庭《こうてい》に 降《お》りました。",
        "exVi": "Sau giờ ở nhà thể chất tôi xuống sân trường."
      }
    ]
  },
  {
    "id": "l1-exp-vb-suwaru",
    "jp": "座る",
    "reading": "すわる",
    "group": "I",
    "particle": "[Ghế / chỗ] に 座る",
    "structure": "[Chỗ ngồi] に 座ります",
    "masu": "座ります",
    "te": "座って",
    "usage": "Ngồi xuống ghế hoặc vào đúng chỗ ngồi của mình. Đích ngồi đi với に.",
    "vi": "ngồi xuống",
    "ex": "自分《じぶん》の 席《せき》に 座《すわ》ってください。",
    "exVi": "Hãy ngồi vào chỗ của mình.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Ngồi vào chỗ trong lớp",
        "phrase": "席に座る",
        "meaning": "Ngồi vào bàn trước khi tiết học bắt đầu.",
        "ex": "教室《きょうしつ》に 入《はい》ったら、すぐ 席《せき》に 座《すわ》ります。",
        "exVi": "Vào lớp xong là ngồi ngay vào chỗ."
      },
      {
        "label": "Ngồi ở thư viện",
        "phrase": "図書館の椅子に座る",
        "meaning": "Chọn bàn trống ngồi đọc sách.",
        "ex": "図書館《としょかん》の 静《しず》かな 席《せき》に 座《すわ》って 読《よ》みました。",
        "exVi": "Tôi ngồi ở chỗ yên tĩnh trong thư viện để đọc."
      },
      {
        "label": "Ngồi ăn ở nhà ăn",
        "phrase": "食堂のテーブルに座る",
        "meaning": "Ngồi cùng bạn trong giờ nghỉ trưa.",
        "ex": "食堂《しょくどう》で 友達《ともだち》の 隣《となり》に 座《すわ》りました。",
        "exVi": "Tôi ngồi cạnh bạn ở nhà ăn."
      }
    ]
  },
  {
    "id": "l1-exp-vb-tatsu",
    "jp": "立つ",
    "reading": "たつ",
    "group": "I",
    "particle": "[Nơi] に 立つ",
    "structure": "[Vị trí] に 立ちます",
    "masu": "立ちます",
    "te": "立って",
    "usage": "Đứng dậy từ ghế hoặc đứng chờ tại một vị trí (cổng trường, bục giảng).",
    "vi": "đứng lên / đứng",
    "ex": "先生《せんせい》が 入《はい》ったら、みんな 席《せき》から 立《た》ちます。",
    "exVi": "Khi thầy cô bước vào thì mọi người đứng dậy.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Đứng dậy chào cô",
        "phrase": "起立して挨拶する",
        "meaning": "Đứng lên đầu tiết học.",
        "ex": "授業《じゅぎょう》の 前《まえ》に 立《た》って 挨拶《あいさつ》します。",
        "exVi": "Trước giờ học cả lớp đứng dậy chào."
      },
      {
        "label": "Đứng đợi ở cổng trường",
        "phrase": "校門の前に立つ",
        "meaning": "Đứng chờ bạn đến cùng vào lớp.",
        "ex": "朝《あさ》、校門《こうもん》の 前《まえ》に 立《た》って 友達《ともだち》を 待《ま》っています。",
        "exVi": "Sáng tôi đứng ở trước cổng trường đợi bạn."
      },
      {
        "label": "Đứng trước bảng",
        "phrase": "黒板の前に立つ",
        "meaning": "Đứng trình bày bài trước lớp.",
        "ex": "発表《はっぴょう》するとき、黒板《こくばん》の 前《まえ》に 立《た》ちます。",
        "exVi": "Khi thuyết trình thì đứng trước bảng đen."
      }
    ]
  },
  {
    "id": "l1-exp-vb-akeru",
    "jp": "開ける",
    "reading": "あける",
    "group": "II",
    "particle": "[Cửa / sách] を 開ける",
    "structure": "[Đồ vật] を 開けます",
    "masu": "開けます",
    "te": "開けて",
    "usage": "Mở cửa lớp, mở cửa sổ, mở sách giáo khoa hoặc mở tủ giày. Tân ngữ đi với を.",
    "vi": "mở",
    "ex": "教室《きょうしつ》の 窓《まど》を 開《あ》けてください。",
    "exVi": "Hãy mở cửa sổ phòng học.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Mở cửa sổ thoáng khí",
        "phrase": "窓を開ける",
        "meaning": "Mở cửa sổ phòng học vào buổi sáng.",
        "ex": "暑《あつ》いので、教室《きょうしつ》の 窓《まど》を 開《あ》けてもいいですか。",
        "exVi": "Vì nóng nên em mở cửa sổ lớp học được không ạ?"
      },
      {
        "label": "Mở sách giáo khoa",
        "phrase": "教科書を開ける",
        "meaning": "Mở đúng trang bài học.",
        "ex": "教科書《きょうかしょ》の 十《じゅう》ページを 開《あ》けてください。",
        "exVi": "Hãy mở sách giáo khoa trang 10."
      },
      {
        "label": "Mở cửa phòng giáo viên",
        "phrase": "職員室のドアを開ける",
        "meaning": "Gõ cửa trước khi mở cửa phòng giáo viên.",
        "ex": "ノックしてから 職員室《しょくいんしつ》の ドアを 開《あ》けます。",
        "exVi": "Gõ cửa xong rồi mới mở cửa phòng giáo viên."
      }
    ]
  },
  {
    "id": "l1-exp-vb-shimeru",
    "jp": "閉める",
    "reading": "しめる",
    "group": "II",
    "particle": "[Cửa] を 閉める",
    "structure": "[Cửa / cửa sổ] を 閉めます",
    "masu": "閉めます",
    "te": "閉めて",
    "usage": "Đóng cửa phòng học, đóng cửa sổ khi bật điều hòa hoặc khi tan học.",
    "vi": "đóng",
    "ex": "エアコンを つけるから、ドアを 閉《し》めてください。",
    "exVi": "Vì bật điều hòa nên hãy đóng cửa lại nhé.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Đóng cửa lớp",
        "phrase": "ドアを閉める",
        "meaning": "Đóng cửa phòng học cho đỡ ồn.",
        "ex": "廊下《ろうか》が うるさいので、ドアを 閉《し》めました。",
        "exVi": "Vì hành lang ồn nên tôi đã đóng cửa lại."
      },
      {
        "label": "Đóng cửa sổ trước khi về",
        "phrase": "窓を閉める",
        "meaning": "Kiểm tra đóng kín cửa sổ cuối ngày.",
        "ex": "帰《かえ》る 前《まえ》に 教室《きょうしつ》の 窓《まど》を 閉《し》めましょう。",
        "exVi": "Trước khi về hãy đóng cửa sổ phòng học nhé."
      },
      {
        "label": "Đóng tủ giày",
        "phrase": "下駄箱を閉める",
        "meaning": "Đóng ngăn tủ giày gọn gàng.",
        "ex": "靴《くつ》を 入《い》れてから 下駄箱《げたばこ》を 閉《し》めます。",
        "exVi": "Cất giày xong rồi đóng tủ giày lại."
      }
    ]
  },
  {
    "id": "l1-exp-vb-nugu",
    "jp": "脱ぐ",
    "reading": "ぬぐ",
    "group": "I",
    "particle": "[Giày / áo] を 脱ぐ",
    "structure": "[Giày / áo khoác] を 脱ぎます",
    "masu": "脱ぎます",
    "te": "脱いで",
    "usage": "Cởi giày trước khi vào tòa nhà hoặc cởi áo khoác khi vào lớp.",
    "vi": "cởi (giày, quần áo)",
    "ex": "昇降口《しょうこうぐち》で 靴《くつ》を 脱《ぬ》ぎます。",
    "exVi": "Tôi cởi giày ở lối vào khu tủ giày.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Cởi giày ở tủ giày",
        "phrase": "靴を脱ぐ",
        "meaning": "Tháo giày ngoài trời trước khi vào hành lang.",
        "ex": "玄関《げんかん》で 靴《くつ》を 脱《ぬ》いでから 上履き《うわばき》を 履《は》きます。",
        "exVi": "Cởi giày ở cửa vào rồi mới đi dép trong trường."
      },
      {
        "label": "Cởi áo khoác",
        "phrase": "コートを脱ぐ",
        "meaning": "Cởi áo khoác khi ngồi vào bàn học.",
        "ex": "教室《きょうしつ》が 暖《あたた》かいので、コートを 脱《ぬ》ぎました。",
        "exVi": "Vì phòng học ấm nên tôi đã cởi áo khoác."
      },
      {
        "label": "Không đi giày vào phòng",
        "phrase": "靴を脱がないで入るな",
        "meaning": "Nội quy ở phòng y tế / phòng thể chất.",
        "ex": "保健室《ほけんしつ》では 靴《くつ》を 脱《ぬ》がなければなりません。",
        "exVi": "Ở phòng y tế phải cởi giày ra."
      }
    ]
  },
  {
    "id": "l1-exp-vb-haku",
    "jp": "履く",
    "reading": "はく",
    "group": "I",
    "particle": "[Giày / dép / quần] を 履く",
    "structure": "[Giày / dép] を 履きます",
    "masu": "履きます",
    "te": "履いて",
    "usage": "Xỏ giày, dép trong trường (上履き) hoặc mặc quần/váy từ eo trở xuống.",
    "vi": "đi (giày, dép), mặc (quần)",
    "ex": "下駄箱《げたばこ》で 上履《うわば》きを 履《は》きます。",
    "exVi": "Tôi đi dép trong trường ở tủ giày.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Đi dép trong trường",
        "phrase": "上履きを履く",
        "meaning": "Đổi sang dép đi bên trong tòa nhà học.",
        "ex": "学校《がっこう》の 中《なか》では いつも 上履《うわば》きを 履《は》いています。",
        "exVi": "Bên trong trường lúc nào cũng đi dép trong trường."
      },
      {
        "label": "Đi giày thể thao",
        "phrase": "運動靴を履く",
        "meaning": "Mang giày thể thao ra sân vận động.",
        "ex": "体育《たいいく》の 前《まえ》に 運動靴《うんどうぐつ》を 履《は》きました。",
        "exVi": "Trước giờ thể dục tôi đã mang giày thể thao."
      },
      {
        "label": "Đổi lại giày về nhà",
        "phrase": "靴に履き替える",
        "meaning": "Tan học ra tủ giày đổi lại giày đi đường.",
        "ex": "放課後《ほうかご》、下駄箱《げたばこ》で 外《そと》の 靴《くつ》を 履《は》きます。",
        "exVi": "Tan học tôi mang lại giày đi ngoài ở tủ giày."
      }
    ]
  },
  {
    "id": "l1-exp-vb-narabu",
    "jp": "並ぶ",
    "reading": "ならぶ",
    "group": "I",
    "particle": "[Nơi] に 並ぶ",
    "structure": "[Nơi / hàng] に 並びます",
    "masu": "並びます",
    "te": "並んで",
    "usage": "Đứng xếp hàng theo thứ tự ở nhà ăn, sân trường hoặc trước cổng.",
    "vi": "xếp hàng",
    "ex": "昼休《ひるやす》みは 食堂《しょくどう》の 前《まえ》に 並《なら》びます。",
    "exVi": "Giờ nghỉ trưa mọi người xếp hàng trước nhà ăn.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Xếp hàng ở nhà ăn",
        "phrase": "食堂に並ぶ",
        "meaning": "Xếp hàng chờ lấy cơm trưa.",
        "ex": "食堂《しょくどう》が 混《こ》んでいるので、静《しず》かに 並《なら》びましょう。",
        "exVi": "Vì nhà ăn đông nên mình xếp hàng trật tự nhé."
      },
      {
        "label": "Xếp hàng ở sân trường",
        "phrase": "校庭に並ぶ",
        "meaning": "Xếp hàng theo lớp khi chào cờ hoặc tập trung.",
        "ex": "校庭《こうてい》に クラスごとに 並《なら》んでください。",
        "exVi": "Hãy xếp hàng theo từng lớp ở sân trường."
      },
      {
        "label": "Xếp hàng nộp bài",
        "phrase": "机の前に並ぶ",
        "meaning": "Xếp hàng nộp bài kiểm tra cho cô.",
        "ex": "順番《じゅんばん》に 先生《せんせい》の 机《つくえ》の 前《まえ》に 並《なら》びます。",
        "exVi": "Lần lượt xếp hàng trước bàn giáo viên."
      }
    ]
  },
  {
    "id": "l1-exp-vb-sagasu",
    "jp": "探す",
    "reading": "さがす",
    "group": "I",
    "particle": "[Vật / người] を 探す",
    "structure": "[Cái gì] を 探します",
    "masu": "探します",
    "te": "探して",
    "usage": "Tìm sách trong thư viện, tìm đồ đánh rơi hoặc tìm phòng học.",
    "vi": "tìm kiếm",
    "ex": "図書館《としょかん》で 日本語《にほんご》の 本《ほん》を 探《さが》します。",
    "exVi": "Tôi tìm sách tiếng Nhật ở thư viện.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Tìm sách ở thư viện",
        "phrase": "図書館で本を探す",
        "meaning": "Tìm tài liệu học hoặc sách tham khảo.",
        "ex": "レポートの 本《ほん》を 図書館《としょかん》で 探《さが》しています。",
        "exVi": "Tôi đang tìm sách làm báo cáo ở thư viện."
      },
      {
        "label": "Tìm đồ để quên",
        "phrase": "忘れ物を探す",
        "meaning": "Tìm bút hoặc vở bị rơi ở lớp.",
        "ex": "教室《きょうしつ》で なくした ペンを 探《さが》しました。",
        "exVi": "Tôi đã tìm cây bút bị mất trong lớp."
      },
      {
        "label": "Tìm thầy cô",
        "phrase": "先生を探す",
        "meaning": "Qua phòng giáo viên hỏi tìm cô.",
        "ex": "職員室《しょくいんしつ》へ 田中《たなか》先生《せんせい》を 探《さが》しに 行《い》きました。",
        "exVi": "Tôi đã tới phòng giáo viên để tìm cô Tanaka."
      }
    ]
  },
  {
    "id": "l1-exp-vb-shiraberu",
    "jp": "調べる",
    "reading": "しらべる",
    "group": "II",
    "particle": "[Nội dung] を [Bằng gì] で 調べる",
    "structure": "[Từ / thông tin] を 調べます",
    "masu": "調べます",
    "te": "調べて",
    "usage": "Tra nghĩa từ trong từ điển, tra cứu tài liệu ở thư viện hoặc kiểm tra lịch học.",
    "vi": "tra cứu / tìm hiểu",
    "ex": "図書館《としょかん》の 辞書《じしょ》で 意味《いみ》を 調《しら》べます。",
    "exVi": "Tôi tra nghĩa bằng từ điển ở thư viện.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Tra từ điển",
        "phrase": "辞書で調べる",
        "meaning": "Tra nghĩa hoặc cách đọc chữ Kanji mới.",
        "ex": "分《わ》からない 漢字《かんじ》を 辞書《じしょ》で 調《しら》べます。",
        "exVi": "Tôi tra chữ Kanji chưa biết bằng từ điển."
      },
      {
        "label": "Kiểm tra thời khóa biểu",
        "phrase": "時間割を調べる",
        "meaning": "Xem ngày mai học tiết gì ở đâu.",
        "ex": "掲示板《けいじばん》で 明日《あした》の 教室《きょうしつ》を 調《しら》べました。",
        "exVi": "Tôi đã xem phòng học ngày mai trên bảng thông báo."
      },
      {
        "label": "Nghiên cứu tài liệu",
        "phrase": "図書館で調べる",
        "meaning": "Tìm thông tin cho bài thuyết trình.",
        "ex": "発表《はっぴょう》の ため、図書館《としょかん》で 日本《にほん》の 文化《ぶんか》を 調《しら》べます。",
        "exVi": "Tôi tra cứu về văn hóa Nhật ở thư viện để thuyết trình."
      }
    ]
  },
  {
    "id": "l1-exp-vb-katazukeru",
    "jp": "片付ける",
    "reading": "かたづける",
    "group": "II",
    "particle": "[Đồ đạc] を 片付ける",
    "structure": "[Đồ / khay / bàn] を 片付けます",
    "masu": "片付けます",
    "te": "片付けて",
    "usage": "Thu dọn khay sau bữa ăn ở nhà ăn, dọn bàn học, hoặc cất gọn giày dép.",
    "vi": "dọn dẹp / cất gọn",
    "ex": "食堂《しょくどう》で 食《た》べたら、お皿《さら》を 片《かた》づけます。",
    "exVi": "Ăn ở nhà ăn xong thì dọn khay đĩa gọn gàng.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Dọn khay ở nhà ăn",
        "phrase": "食堂で片付ける",
        "meaning": "Trả khay ăn vào đúng chỗ quy định.",
        "ex": "昼《ひる》ご飯《はん》の 後《あと》で、お盆《ぼん》を 片《かた》づけました。",
        "exVi": "Sau bữa trưa tôi đã dọn khay cơm."
      },
      {
        "label": "Dọn bàn học",
        "phrase": "机の上を片付ける",
        "meaning": "Cất sách vở vào cặp trước khi ra về.",
        "ex": "帰《かえ》る 前《まえ》に 机《つくえ》の 上《うえ》を 片《かた》づけます。",
        "exVi": "Trước khi về tôi dọn gọn mặt bàn."
      },
      {
        "label": "Cất giày vào tủ",
        "phrase": "靴を片付ける",
        "meaning": "Đặt giày ngay ngắn vào tủ giày.",
        "ex": "下駄箱《げたばこ》に 靴《くつ》を きちんと 片《かた》づけましょう。",
        "exVi": "Hãy cất giày ngay ngắn vào tủ giày nhé."
      }
    ]
  },
  {
    "id": "l1-exp-vb-atsumaru",
    "jp": "集まる",
    "reading": "あつまる",
    "group": "I",
    "particle": "[Nơi] に 集まる",
    "structure": "[Địa điểm] に 集まります",
    "masu": "集まります",
    "te": "集まって",
    "usage": "Tập hợp đông người tại một địa điểm (sân trường, hội trường, sân vận động).",
    "vi": "tập trung / tụ họp",
    "ex": "朝《あさ》 九時《くじ》に 校庭《こうてい》に 集《あつ》まります。",
    "exVi": "Sáng 9 giờ tập trung ở sân trường.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Tập trung ở sân trường",
        "phrase": "校庭に集まる",
        "meaning": "Cả lớp tập hợp ngoài sân.",
        "ex": "チャイムが 鳴《な》ったら、校庭《こうてい》に 集《あつ》まってください。",
        "exVi": "Khi chuông reo hãy tập trung ở sân trường."
      },
      {
        "label": "Tập trung ở hội trường",
        "phrase": "講堂に集まる",
        "meaning": "Dự lễ khai giảng hoặc thông báo chung.",
        "ex": "全校《ぜんこう》の 学生《がくせい》が 講堂《こうどう》に 集《あつ》まりました。",
        "exVi": "Học sinh toàn trường đã tập trung ở hội trường."
      },
      {
        "label": "Họp nhóm ở thư viện",
        "phrase": "図書館に集まる",
        "meaning": "Hẹn bạn cùng nhóm làm bài tập.",
        "ex": "放課後《ほうかご》、図書館《としょかん》に 集《あつ》まって 相談《そうだん》しよう。",
        "exVi": "Tan học tụi mình tập trung ở thư viện bàn bạc nhé."
      }
    ]
  },
  {
    "id": "l1-exp-vb-aisatsu",
    "jp": "挨拶する",
    "reading": "あいさつする",
    "group": "III",
    "particle": "[Ai] に 挨拶する",
    "structure": "[Người] に 挨拶します",
    "masu": "挨拶します",
    "te": "挨拶して",
    "usage": "Chào hỏi thầy cô hoặc bạn bè ở cổng trường, hành lang, phòng giáo viên.",
    "vi": "chào hỏi",
    "ex": "校門《こうもん》で 先生《せんせい》に 元気《げんき》よく 挨拶《あいさつ》します。",
    "exVi": "Tôi chào thầy cô thật tươi tỉnh ở cổng trường.",
    "isExpanded": true,
    "useCases": [
      {
        "label": "Chào ở cổng trường",
        "phrase": "校門で挨拶する",
        "meaning": "Chào buổi sáng thầy cô trực cổng.",
        "ex": "朝《あさ》、校門《こうもん》で 「おはようございます」と 挨拶《あいさつ》します。",
        "exVi": "Buổi sáng tôi chào 'Ohayou gozaimasu' ở cổng trường."
      },
      {
        "label": "Chào ở hành lang",
        "phrase": "廊下で挨拶する",
        "meaning": "Gặp giáo viên trên hành lang thì gật đầu chào.",
        "ex": "廊下《ろうか》で 先生《せんせい》に 会《あ》ったら 挨拶《あいさつ》しましょう。",
        "exVi": "Gặp thầy cô ở hành lang thì hãy chào nhé."
      },
      {
        "label": "Chào khi vào phòng giáo viên",
        "phrase": "職員室で挨拶する",
        "meaning": "Nói câu xin phép lịch sự trước khi hỏi bài.",
        "ex": "職員室《しょくいんしつ》に 入《はい》るとき、まず 挨拶《あいさつ》します。",
        "exVi": "Khi vào phòng giáo viên, trước hết phải chào hỏi."
      }
    ]
  }
],
  kanji: [
  {
    "char": "学",
    "on": "ガク",
    "kun": "まな・ぶ",
    "vi": "học",
    "compounds": [
      {
        "jp": "学校",
        "reading": "がっこう",
        "vi": "trường học",
        "inLesson": true
      },
      {
        "jp": "学生",
        "reading": "がくせい",
        "vi": "học sinh / sinh viên",
        "inLesson": true
      },
      {
        "jp": "大学",
        "reading": "だいがく",
        "vi": "đại học",
        "inLesson": false
      }
    ]
  },
  {
    "char": "校",
    "on": "コウ",
    "kun": "—",
    "vi": "trường",
    "compounds": [
      {
        "jp": "学校",
        "reading": "がっこう",
        "vi": "trường học",
        "inLesson": true
      },
      {
        "jp": "小学校",
        "reading": "しょうがっこう",
        "vi": "trường cấp 1",
        "inLesson": false
      },
      {
        "jp": "中学校",
        "reading": "ちゅうがっこう",
        "vi": "trường cấp 2",
        "inLesson": false
      },
      {
        "jp": "高校",
        "reading": "こうこう",
        "vi": "trường cấp 3",
        "inLesson": true
      },
      {
        "jp": "日本語学校",
        "reading": "にほんごがっこう",
        "vi": "trường tiếng Nhật",
        "inLesson": true
      }
    ]
  },
  {
    "char": "先",
    "on": "セン",
    "kun": "さき",
    "vi": "trước / đầu",
    "compounds": [
      {
        "jp": "先生",
        "reading": "せんせい",
        "vi": "thầy / cô giáo",
        "inLesson": true
      },
      {
        "jp": "先週",
        "reading": "せんしゅう",
        "vi": "tuần trước",
        "inLesson": false
      },
      {
        "jp": "先月",
        "reading": "せんげつ",
        "vi": "tháng trước",
        "inLesson": false
      }
    ]
  },
  {
    "char": "生",
    "on": "セイ",
    "kun": "い・きる",
    "vi": "sinh / sống",
    "compounds": [
      {
        "jp": "先生",
        "reading": "せんせい",
        "vi": "thầy / cô giáo",
        "inLesson": true
      },
      {
        "jp": "学生",
        "reading": "がくせい",
        "vi": "học sinh / sinh viên",
        "inLesson": true
      },
      {
        "jp": "誕生日",
        "reading": "たんじょうび",
        "vi": "sinh nhật",
        "inLesson": false
      }
    ]
  },
  {
    "char": "教",
    "on": "キョウ",
    "kun": "おし・える",
    "vi": "dạy",
    "compounds": [
      {
        "jp": "教室",
        "reading": "きょうしつ",
        "vi": "phòng học",
        "inLesson": true
      },
      {
        "jp": "教科書",
        "reading": "きょうかしょ",
        "vi": "sách giáo khoa",
        "inLesson": true
      },
      {
        "jp": "教える",
        "reading": "おしえる",
        "vi": "dạy / chỉ cho",
        "inLesson": true
      }
    ]
  },
  {
    "char": "室",
    "on": "シツ",
    "kun": "むろ",
    "vi": "phòng",
    "compounds": [
      {
        "jp": "教室",
        "reading": "きょうしつ",
        "vi": "phòng học",
        "inLesson": true
      },
      {
        "jp": "図書室",
        "reading": "としょしつ",
        "vi": "phòng thư viện",
        "inLesson": false
      }
    ]
  },
  {
    "char": "本",
    "on": "ホン",
    "kun": "もと",
    "vi": "sách / gốc",
    "compounds": [
      {
        "jp": "本",
        "reading": "ほん",
        "vi": "sách",
        "inLesson": true
      },
      {
        "jp": "教科書",
        "reading": "きょうかしょ",
        "vi": "sách giáo khoa",
        "inLesson": true
      },
      {
        "jp": "日本",
        "reading": "にほん",
        "vi": "Nhật Bản",
        "inLesson": false
      },
      {
        "jp": "日本語",
        "reading": "にほんご",
        "vi": "tiếng Nhật",
        "inLesson": true
      }
    ]
  },
  {
    "char": "今",
    "on": "コン",
    "kun": "いま",
    "vi": "bây giờ / hiện tại",
    "compounds": [
      {
        "jp": "今",
        "reading": "いま",
        "vi": "bây giờ",
        "inLesson": true
      },
      {
        "jp": "今日",
        "reading": "きょう",
        "vi": "hôm nay",
        "inLesson": true
      },
      {
        "jp": "今週",
        "reading": "こんしゅう",
        "vi": "tuần này",
        "inLesson": true
      },
      {
        "jp": "今月",
        "reading": "こんげつ",
        "vi": "tháng này",
        "inLesson": true
      },
      {
        "jp": "今年",
        "reading": "ことし",
        "vi": "năm nay",
        "inLesson": true
      },
      {
        "jp": "今晩",
        "reading": "こんばん",
        "vi": "tối nay",
        "inLesson": false
      }
    ]
  },
  {
    "char": "日",
    "on": "ニチ",
    "kun": "ひ",
    "vi": "ngày / mặt trời",
    "compounds": [
      {
        "jp": "今日",
        "reading": "きょう",
        "vi": "hôm nay",
        "inLesson": true
      },
      {
        "jp": "明日",
        "reading": "あした",
        "vi": "ngày mai",
        "inLesson": true
      },
      {
        "jp": "昨日",
        "reading": "きのう",
        "vi": "hôm qua",
        "inLesson": true
      },
      {
        "jp": "日本",
        "reading": "にほん",
        "vi": "Nhật Bản",
        "inLesson": true
      },
      {
        "jp": "誕生日",
        "reading": "たんじょうび",
        "vi": "sinh nhật",
        "inLesson": true
      },
      {
        "jp": "1日",
        "reading": "ついたち",
        "vi": "ngày mùng 1",
        "inLesson": true
      },
      {
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "mỗi ngày",
        "inLesson": true
      }
    ]
  },
  {
    "char": "週",
    "on": "シュウ",
    "kun": "—",
    "vi": "tuần",
    "compounds": [
      {
        "jp": "今週",
        "reading": "こんしゅう",
        "vi": "tuần này",
        "inLesson": true
      },
      {
        "jp": "先週",
        "reading": "せんしゅう",
        "vi": "tuần trước",
        "inLesson": false
      },
      {
        "jp": "来週",
        "reading": "らいしゅう",
        "vi": "tuần sau",
        "inLesson": false
      }
    ]
  },
  {
    "char": "月",
    "on": "ゲツ",
    "kun": "つき",
    "vi": "tháng / mặt trăng",
    "compounds": [
      {
        "jp": "今月",
        "reading": "こんげつ",
        "vi": "tháng này",
        "inLesson": true
      },
      {
        "jp": "先月",
        "reading": "せんげつ",
        "vi": "tháng trước",
        "inLesson": false
      },
      {
        "jp": "来月",
        "reading": "らいげつ",
        "vi": "tháng sau",
        "inLesson": false
      },
      {
        "jp": "月",
        "reading": "つき",
        "vi": "mặt trăng",
        "inLesson": true
      },
      {
        "jp": "月曜日",
        "reading": "げつようび",
        "vi": "thứ Hai",
        "inLesson": true
      },
      {
        "jp": "1月",
        "reading": "いちがつ",
        "vi": "tháng 1",
        "inLesson": true
      },
      {
        "jp": "毎月",
        "reading": "まいつき",
        "vi": "hàng tháng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "年",
    "on": "ネン",
    "kun": "とし",
    "vi": "năm / tuổi",
    "compounds": [
      {
        "jp": "今年",
        "reading": "ことし",
        "vi": "năm nay",
        "inLesson": true
      },
      {
        "jp": "去年",
        "reading": "きょねん",
        "vi": "năm ngoái",
        "inLesson": false
      },
      {
        "jp": "来年",
        "reading": "らいねん",
        "vi": "năm sau",
        "inLesson": false
      },
      {
        "jp": "1年",
        "reading": "いちねん",
        "vi": "1 năm",
        "inLesson": true
      },
      {
        "jp": "何年",
        "reading": "なんねん",
        "vi": "năm nào",
        "inLesson": true
      }
    ]
  },
  {
    "char": "勉",
    "on": "ベン",
    "kun": "—",
    "vi": "cố gắng",
    "compounds": [
      {
        "jp": "勉強する",
        "reading": "べんきょうする",
        "vi": "học",
        "inLesson": true
      }
    ]
  },
  {
    "char": "強",
    "on": "キョウ",
    "kun": "つよ・い",
    "vi": "mạnh",
    "compounds": [
      {
        "jp": "勉強する",
        "reading": "べんきょうする",
        "vi": "học",
        "inLesson": true
      },
      {
        "jp": "強い",
        "reading": "つよい",
        "vi": "mạnh / giỏi",
        "inLesson": false
      }
    ]
  },
  {
    "char": "宿",
    "on": "シュク",
    "kun": "やど",
    "vi": "trọ / ở lại",
    "compounds": [
      {
        "jp": "宿題",
        "reading": "しゅくだい",
        "vi": "bài tập về nhà",
        "inLesson": true
      }
    ]
  },
  {
    "char": "題",
    "on": "ダイ",
    "kun": "—",
    "vi": "đề / chủ đề",
    "compounds": [
      {
        "jp": "宿題",
        "reading": "しゅくだい",
        "vi": "bài tập về nhà",
        "inLesson": true
      },
      {
        "jp": "問題",
        "reading": "もんだい",
        "vi": "vấn đề / câu hỏi bài tập",
        "inLesson": false
      }
    ]
  },
  {
    "char": "友",
    "on": "ユウ",
    "kun": "とも",
    "vi": "bạn",
    "compounds": [
      {
        "jp": "友達",
        "reading": "ともだち",
        "vi": "bạn bè",
        "inLesson": true
      }
    ]
  },
  {
    "char": "質",
    "on": "シツ",
    "kun": "—",
    "vi": "chất / hỏi",
    "compounds": [
      {
        "jp": "質問",
        "reading": "しつもん",
        "vi": "câu hỏi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "問",
    "on": "モン",
    "kun": "と・う",
    "vi": "hỏi",
    "compounds": [
      {
        "jp": "質問",
        "reading": "しつもん",
        "vi": "câu hỏi",
        "inLesson": true
      },
      {
        "jp": "問題",
        "reading": "もんだい",
        "vi": "vấn đề / câu hỏi bài tập",
        "inLesson": false
      }
    ]
  },
  {
    "char": "書",
    "on": "ショ",
    "kun": "か・く",
    "vi": "viết / sách",
    "compounds": [
      {
        "jp": "書く",
        "reading": "かく",
        "vi": "viết",
        "inLesson": true
      },
      {
        "jp": "教科書",
        "reading": "きょうかしょ",
        "vi": "sách giáo khoa",
        "inLesson": true
      },
      {
        "jp": "辞書",
        "reading": "じしょ",
        "vi": "từ điển",
        "inLesson": true
      }
    ]
  },
  {
    "char": "私",
    "on": "シ",
    "kun": "わたし・わたくし",
    "vi": "TƯ",
    "compounds": [
      {
        "jp": "私",
        "reading": "わたし",
        "vi": "tôi",
        "inLesson": true
      },
      {
        "jp": "私立大学",
        "reading": "しりつだいがく",
        "vi": "đại học tư thục",
        "inLesson": true
      }
    ]
  },
  {
    "char": "人",
    "on": "ジン・ニン",
    "kun": "ひと",
    "vi": "NHÂN",
    "compounds": [
      {
        "jp": "人",
        "reading": "ひと",
        "vi": "người",
        "inLesson": true
      },
      {
        "jp": "日本人",
        "reading": "にほんじん",
        "vi": "người Nhật",
        "inLesson": true
      },
      {
        "jp": "3人",
        "reading": "さんにん",
        "vi": "3 người",
        "inLesson": true
      },
      {
        "jp": "1人",
        "reading": "ひとり",
        "vi": "1 người",
        "inLesson": true
      }
    ]
  },
  {
    "char": "才",
    "on": "サイ",
    "kun": "—",
    "vi": "TÀI",
    "compounds": [
      {
        "jp": "20才",
        "reading": "はたち",
        "vi": "20 tuổi",
        "inLesson": true
      },
      {
        "jp": "18才",
        "reading": "じゅうはっさい",
        "vi": "18 tuổi",
        "inLesson": true
      },
      {
        "jp": "何才",
        "reading": "なんさい",
        "vi": "mấy tuổi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "大",
    "on": "ダイ・タイ",
    "kun": "おお(きい)",
    "vi": "ĐẠI",
    "compounds": [
      {
        "jp": "大学",
        "reading": "だいがく",
        "vi": "đại học",
        "inLesson": true
      },
      {
        "jp": "大学生",
        "reading": "だいがくせい",
        "vi": "sinh viên đại học",
        "inLesson": true
      },
      {
        "jp": "大きい",
        "reading": "おおきい",
        "vi": "to lớn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "語",
    "on": "ゴ",
    "kun": "かた(る)",
    "vi": "NGỮ",
    "compounds": [
      {
        "jp": "日本語",
        "reading": "にほんご",
        "vi": "tiếng Nhật",
        "inLesson": true
      },
      {
        "jp": "英語",
        "reading": "えいご",
        "vi": "tiếng Anh",
        "inLesson": true
      },
      {
        "jp": "〜語",
        "reading": "〜ご",
        "vi": "tiếng nước ~",
        "inLesson": true
      }
    ]
  },
  {
    "char": "誕",
    "on": "タン",
    "kun": "—",
    "vi": "ĐẢN",
    "compounds": [
      {
        "jp": "誕生日",
        "reading": "たんじょうび",
        "vi": "ngày sinh nhật",
        "inLesson": true
      }
    ]
  },
  {
    "char": "一",
    "on": "イチ・イツ",
    "kun": "ひと(つ)",
    "vi": "NHẤT",
    "compounds": [
      {
        "jp": "一",
        "reading": "いち",
        "vi": "một",
        "inLesson": true
      },
      {
        "jp": "一つ",
        "reading": "ひとつ",
        "vi": "1 cái",
        "inLesson": true
      },
      {
        "jp": "1月",
        "reading": "いちがつ",
        "vi": "tháng 1",
        "inLesson": true
      },
      {
        "jp": "1日",
        "reading": "ついたち",
        "vi": "mùng 1",
        "inLesson": true
      },
      {
        "jp": "1人",
        "reading": "ひとり",
        "vi": "1 người",
        "inLesson": true
      }
    ]
  },
  {
    "char": "二",
    "on": "ニ",
    "kun": "ふた(つ)",
    "vi": "NHỊ",
    "compounds": [
      {
        "jp": "二",
        "reading": "に",
        "vi": "hai",
        "inLesson": true
      },
      {
        "jp": "二つ",
        "reading": "ふたつ",
        "vi": "2 cái",
        "inLesson": true
      },
      {
        "jp": "2月",
        "reading": "にがつ",
        "vi": "tháng 2",
        "inLesson": true
      },
      {
        "jp": "2日",
        "reading": "ふつか",
        "vi": "mùng 2",
        "inLesson": true
      },
      {
        "jp": "2人",
        "reading": "ふたり",
        "vi": "2 người",
        "inLesson": true
      }
    ]
  },
  {
    "char": "三",
    "on": "サン",
    "kun": "みっ(つ)・み",
    "vi": "TAM",
    "compounds": [
      {
        "jp": "三",
        "reading": "さん",
        "vi": "ba",
        "inLesson": true
      },
      {
        "jp": "三つ",
        "reading": "みっつ",
        "vi": "3 cái",
        "inLesson": true
      },
      {
        "jp": "3日",
        "reading": "みっか",
        "vi": "mùng 3",
        "inLesson": true
      }
    ]
  },
  {
    "char": "四",
    "on": "シ",
    "kun": "よん・よっ(つ)・よ",
    "vi": "TỨ",
    "compounds": [
      {
        "jp": "四",
        "reading": "よん／し",
        "vi": "bốn",
        "inLesson": true
      },
      {
        "jp": "四つ",
        "reading": "よっつ",
        "vi": "4 cái",
        "inLesson": true
      },
      {
        "jp": "4月",
        "reading": "しがつ",
        "vi": "tháng 4",
        "inLesson": true
      },
      {
        "jp": "4日",
        "reading": "よっか",
        "vi": "mùng 4",
        "inLesson": true
      },
      {
        "jp": "4人",
        "reading": "よにん",
        "vi": "4 người",
        "inLesson": true
      }
    ]
  },
  {
    "char": "五",
    "on": "ゴ",
    "kun": "いつ(つ)",
    "vi": "NGŨ",
    "compounds": [
      {
        "jp": "五",
        "reading": "ご",
        "vi": "năm",
        "inLesson": true
      },
      {
        "jp": "五つ",
        "reading": "いつつ",
        "vi": "5 cái",
        "inLesson": true
      },
      {
        "jp": "5月",
        "reading": "ごがつ",
        "vi": "tháng 5",
        "inLesson": true
      },
      {
        "jp": "5日",
        "reading": "いつか",
        "vi": "mùng 5",
        "inLesson": true
      }
    ]
  },
  {
    "char": "六",
    "on": "ロク",
    "kun": "むっ(つ)・むい",
    "vi": "LỤC",
    "compounds": [
      {
        "jp": "六",
        "reading": "ろく",
        "vi": "sáu",
        "inLesson": true
      },
      {
        "jp": "六つ",
        "reading": "むっつ",
        "vi": "6 cái",
        "inLesson": true
      },
      {
        "jp": "6日",
        "reading": "むいか",
        "vi": "mùng 6",
        "inLesson": true
      }
    ]
  },
  {
    "char": "七",
    "on": "シチ",
    "kun": "なな(つ)・なの",
    "vi": "THẤT",
    "compounds": [
      {
        "jp": "七",
        "reading": "なな／しち",
        "vi": "bảy",
        "inLesson": true
      },
      {
        "jp": "七つ",
        "reading": "ななつ",
        "vi": "7 cái",
        "inLesson": true
      },
      {
        "jp": "7月",
        "reading": "しちがつ",
        "vi": "tháng 7",
        "inLesson": true
      },
      {
        "jp": "7日",
        "reading": "なのか",
        "vi": "mùng 7",
        "inLesson": true
      }
    ]
  },
  {
    "char": "八",
    "on": "ハチ",
    "kun": "やっ(つ)・よう",
    "vi": "BÁT",
    "compounds": [
      {
        "jp": "八",
        "reading": "はち",
        "vi": "tám",
        "inLesson": true
      },
      {
        "jp": "八つ",
        "reading": "やっつ",
        "vi": "8 cái",
        "inLesson": true
      },
      {
        "jp": "8日",
        "reading": "ようか",
        "vi": "mùng 8",
        "inLesson": true
      }
    ]
  },
  {
    "char": "九",
    "on": "キュウ・ク",
    "kun": "ここの(つ)",
    "vi": "CỬU",
    "compounds": [
      {
        "jp": "九",
        "reading": "きゅう／く",
        "vi": "chín",
        "inLesson": true
      },
      {
        "jp": "九つ",
        "reading": "ここのつ",
        "vi": "9 cái",
        "inLesson": true
      },
      {
        "jp": "9月",
        "reading": "くがつ",
        "vi": "tháng 9",
        "inLesson": true
      },
      {
        "jp": "9日",
        "reading": "ここのか",
        "vi": "mùng 9",
        "inLesson": true
      }
    ]
  },
  {
    "char": "十",
    "on": "ジュウ・ジッ",
    "kun": "とお",
    "vi": "THẬP",
    "compounds": [
      {
        "jp": "十",
        "reading": "じゅう／とお",
        "vi": "mười",
        "inLesson": true
      },
      {
        "jp": "10月",
        "reading": "じゅうがつ",
        "vi": "tháng 10",
        "inLesson": true
      },
      {
        "jp": "10日",
        "reading": "とおか",
        "vi": "mùng 10",
        "inLesson": true
      },
      {
        "jp": "10才",
        "reading": "じゅっさい",
        "vi": "10 tuổi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "百",
    "on": "ヒャク・ビャク・ピャク",
    "kun": "—",
    "vi": "BÁCH",
    "compounds": [
      {
        "jp": "百",
        "reading": "ひゃく",
        "vi": "100",
        "inLesson": true
      },
      {
        "jp": "三百",
        "reading": "さんびゃく",
        "vi": "300",
        "inLesson": true
      },
      {
        "jp": "六百",
        "reading": "ろっぴゃく",
        "vi": "600",
        "inLesson": true
      },
      {
        "jp": "八百",
        "reading": "はっぴゃく",
        "vi": "800",
        "inLesson": true
      }
    ]
  },
  {
    "char": "千",
    "on": "セン・ゼン",
    "kun": "ち",
    "vi": "THIÊN",
    "compounds": [
      {
        "jp": "千",
        "reading": "せん",
        "vi": "1.000",
        "inLesson": true
      },
      {
        "jp": "三千",
        "reading": "さんぜん",
        "vi": "3.000",
        "inLesson": true
      },
      {
        "jp": "八千",
        "reading": "はっせん",
        "vi": "8.000",
        "inLesson": true
      },
      {
        "jp": "千円",
        "reading": "せんえん",
        "vi": "1.000 yên",
        "inLesson": true
      }
    ]
  },
  {
    "char": "万",
    "on": "マン・バン",
    "kun": "—",
    "vi": "VẠN",
    "compounds": [
      {
        "jp": "一万",
        "reading": "いちまん",
        "vi": "10.000",
        "inLesson": true
      },
      {
        "jp": "十万",
        "reading": "じゅうまん",
        "vi": "100.000",
        "inLesson": true
      },
      {
        "jp": "百万",
        "reading": "ひゃくまん",
        "vi": "1.000.000",
        "inLesson": true
      }
    ]
  },
  {
    "char": "円",
    "on": "エン",
    "kun": "まる(い)",
    "vi": "VIÊN",
    "compounds": [
      {
        "jp": "百円",
        "reading": "ひゃくえん",
        "vi": "100 yên",
        "inLesson": true
      },
      {
        "jp": "千円",
        "reading": "せんえん",
        "vi": "1.000 yên",
        "inLesson": true
      },
      {
        "jp": "一万円",
        "reading": "いちまんえん",
        "vi": "10.000 yên",
        "inLesson": true
      }
    ]
  },
  {
    "char": "火",
    "on": "カ",
    "kun": "ひ・び",
    "vi": "HỎA",
    "compounds": [
      {
        "jp": "火",
        "reading": "ひ",
        "vi": "lửa",
        "inLesson": true
      },
      {
        "jp": "火曜日",
        "reading": "かようび",
        "vi": "thứ Ba",
        "inLesson": true
      },
      {
        "jp": "花火",
        "reading": "はなび",
        "vi": "pháo hoa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "水",
    "on": "スイ",
    "kun": "みず",
    "vi": "THỦY",
    "compounds": [
      {
        "jp": "水",
        "reading": "みず",
        "vi": "nước",
        "inLesson": true
      },
      {
        "jp": "水曜日",
        "reading": "すいようび",
        "vi": "thứ Tư",
        "inLesson": true
      },
      {
        "jp": "水泳",
        "reading": "すいえい",
        "vi": "bơi lội",
        "inLesson": true
      }
    ]
  },
  {
    "char": "木",
    "on": "モク・ボク",
    "kun": "き・こ",
    "vi": "MỘC",
    "compounds": [
      {
        "jp": "木",
        "reading": "き",
        "vi": "cái cây",
        "inLesson": true
      },
      {
        "jp": "木曜日",
        "reading": "もくようび",
        "vi": "thứ Năm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "金",
    "on": "キン・コン",
    "kun": "かね",
    "vi": "KIM",
    "compounds": [
      {
        "jp": "金",
        "reading": "かね",
        "vi": "tiền",
        "inLesson": true
      },
      {
        "jp": "お金",
        "reading": "おかね",
        "vi": "tiền",
        "inLesson": true
      },
      {
        "jp": "金曜日",
        "reading": "きんようび",
        "vi": "thứ Sáu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "土",
    "on": "ド・ト",
    "kun": "つち",
    "vi": "THỔ",
    "compounds": [
      {
        "jp": "土",
        "reading": "つち",
        "vi": "đất",
        "inLesson": true
      },
      {
        "jp": "土曜日",
        "reading": "どようび",
        "vi": "thứ Bảy",
        "inLesson": true
      }
    ]
  },
  {
    "char": "曜",
    "on": "ヨウ",
    "kun": "—",
    "vi": "DIỆU",
    "compounds": [
      {
        "jp": "月曜日",
        "reading": "げつようび",
        "vi": "thứ Hai … 日曜日 (にちようび) — Chủ nhật",
        "inLesson": true
      },
      {
        "jp": "何曜日",
        "reading": "なんようび",
        "vi": "thứ mấy",
        "inLesson": true
      }
    ]
  },
  {
    "char": "何",
    "on": "カ",
    "kun": "なに・なん",
    "vi": "HÀ",
    "compounds": [
      {
        "jp": "何",
        "reading": "なに／なん",
        "vi": "cái gì",
        "inLesson": true
      },
      {
        "jp": "何曜日",
        "reading": "なんようび",
        "vi": "thứ mấy",
        "inLesson": true
      },
      {
        "jp": "何時",
        "reading": "なんじ",
        "vi": "mấy giờ",
        "inLesson": true
      },
      {
        "jp": "何分",
        "reading": "なんぷん",
        "vi": "mấy phút",
        "inLesson": true
      },
      {
        "jp": "何人",
        "reading": "なんにん",
        "vi": "mấy người",
        "inLesson": true
      }
    ]
  },
  {
    "char": "時",
    "on": "ジ",
    "kun": "とき",
    "vi": "THỜI",
    "compounds": [
      {
        "jp": "4時",
        "reading": "よじ",
        "vi": "4 giờ",
        "inLesson": true
      },
      {
        "jp": "何時",
        "reading": "なんじ",
        "vi": "mấy giờ",
        "inLesson": true
      },
      {
        "jp": "時間",
        "reading": "じかん",
        "vi": "thời gian",
        "inLesson": true
      },
      {
        "jp": "時計",
        "reading": "とけい",
        "vi": "đồng hồ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "間",
    "on": "カン・ケン",
    "kun": "あいだ・ま",
    "vi": "GIAN",
    "compounds": [
      {
        "jp": "時間",
        "reading": "じかん",
        "vi": "thời gian",
        "inLesson": true
      },
      {
        "jp": "1時間",
        "reading": "いちじかん",
        "vi": "1 tiếng",
        "inLesson": true
      },
      {
        "jp": "間",
        "reading": "あいだ",
        "vi": "ở giữa",
        "inLesson": true
      },
      {
        "jp": "人間",
        "reading": "にんげん",
        "vi": "con người",
        "inLesson": true
      }
    ]
  },
  {
    "char": "分",
    "on": "フン・プン・ブン",
    "kun": "わ(かる)・わ(ける)",
    "vi": "PHÂN",
    "compounds": [
      {
        "jp": "5分",
        "reading": "ごふん",
        "vi": "5 phút",
        "inLesson": true
      },
      {
        "jp": "10分",
        "reading": "じゅっぷん",
        "vi": "10 phút",
        "inLesson": true
      },
      {
        "jp": "何分",
        "reading": "なんぷん",
        "vi": "mấy phút",
        "inLesson": true
      },
      {
        "jp": "分かります",
        "reading": "わかります",
        "vi": "hiểu",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l1-p1-node",
    "title": "〜ので",
    "formula": "Thể thường (なA・N + な) + ので",
    "useVi": "Dùng để nêu nguyên nhân khách quan hoặc lý do lịch sự, nhẹ nhàng khi xin phép hay giải thích.",
    "priority": 1,
    "examples": [
      {
        "jp": "バスが 遅《おそ》れたので、遅刻《ちこく》しました。",
        "vi": "Vì xe buýt bị trễ nên em đã đến muộn."
      },
      {
        "jp": "頭《あたま》が 痛《いた》いので、保健室《ほけんしつ》へ 行《い》ってもいいですか。",
        "vi": "Vì em đau đầu nên em xuống phòng y tế được không ạ?"
      }
    ],
    "dialogueJp": "バスが 遅《おそ》れたので、遅刻《ちこく》してすみません。",
    "dialogueVi": "Vì xe buýt bị trễ nên xin lỗi em đến muộn."
  },
  {
    "id": "l1-p1-kara",
    "title": "〜から",
    "formula": "Thể thường / ます + から",
    "useVi": "Dùng để nêu lý do chủ quan của người nói, thường đứng trước lời mời, nhờ vả hoặc quyết định.",
    "priority": 1,
    "examples": [
      {
        "jp": "明日《あした》 試験《しけん》が ありますから、今日《きょう》は 図書館《としょかん》で 勉強《べんきょう》します。",
        "vi": "Vì ngày mai có bài kiểm tra nên hôm nay tôi học ở thư viện."
      },
      {
        "jp": "危《あぶ》ないから、廊下《ろうか》を 走《はし》らないでね。",
        "vi": "Vì nguy hiểm đấy, đừng chạy ở hành lang nhé."
      }
    ],
    "dialogueJp": "テストが 近いから、図書館《としょかん》で 復習《ふくしゅう》しよう。",
    "dialogueVi": "Vì sắp thi rồi nên tụi mình ôn bài ở thư viện nhé."
  },
  {
    "id": "l1-p1-kedo",
    "title": "〜けど",
    "formula": "Thể thường / ます + けど",
    "useVi": "Dùng để nối hai vế tương phản nhẹ hoặc mở đầu câu nói tự nhiên trong giao tiếp hằng ngày.",
    "priority": 1,
    "examples": [
      {
        "jp": "昨日《きのう》 宿題《しゅくだい》を したけど、少《すこ》し 難《むずか》しかったです。",
        "vi": "Hôm qua mình làm bài tập rồi nhưng hơi khó một chút."
      },
      {
        "jp": "すみません、職員室《しょくいんしつ》へ 行《い》きたいんですけど、どこですか。",
        "vi": "Xin lỗi, mình muốn đến phòng giáo viên nhưng nó ở đâu vậy?"
      }
    ],
    "dialogueJp": "宿題《しゅくだい》は 難《むずか》しかったけど、なんとか 終《お》わったよ。",
    "dialogueVi": "Bài tập khó nhưng mình cũng làm xong rồi."
  },
  {
    "id": "l1-p1-noni",
    "title": "〜のに",
    "formula": "Thể thường (なA・N + な) + のに",
    "useVi": "Dùng để diễn tả kết quả trái hẳn với dự đoán, mang cảm giác ngạc nhiên hoặc tiếc nuối.",
    "priority": 1,
    "examples": [
      {
        "jp": "早《はや》く 家《いえ》を 出《で》たのに、バスに 遅《おく》れました。",
        "vi": "Ra khỏi nhà sớm rồi vậy mà vẫn bị trễ xe buýt."
      },
      {
        "jp": "たくさん 練習《れんしゅう》したのに、テストは 難《むずか》しかったです。",
        "vi": "Luyện tập nhiều thế mà bài kiểm tra vẫn khó."
      }
    ],
    "dialogueJp": "昨日《きのう》 遅《おそ》くまで 勉強《べんきょう》したのに、まだ 覚《おぼ》えられないの。",
    "dialogueVi": "Hôm qua học đến khuya vậy mà mình vẫn chưa nhớ hết."
  },
  {
    "id": "l1-p1-tara",
    "title": "〜たら",
    "formula": "V-た / いA-かった / なA・N-だった + ら",
    "useVi": "Dùng để nói điều kiện 'nếu ... thì ...' hoặc mốc 'sau khi việc A xong thì làm B'.",
    "priority": 1,
    "examples": [
      {
        "jp": "学校《がっこう》に 着《つ》いたら、まず 下駄箱《げたばこ》で 靴《くつ》を 履《は》き替《か》えます。",
        "vi": "Khi đến trường rồi thì trước tiên đổi giày ở tủ giày."
      },
      {
        "jp": "時間《じかん》が あったら、放課後《ほうかご》 図書館《としょかん》へ 行《い》きませんか。",
        "vi": "Nếu có thời gian thì tan học cùng ra thư viện nhé?"
      }
    ],
    "dialogueJp": "授業《じゅぎょう》が 終《お》わったら、食堂《しょくどう》へ 行《い》こう。",
    "dialogueVi": "Hết tiết học rồi thì tụi mình xuống nhà ăn nhé."
  },
  {
    "id": "l1-p1-temoii",
    "title": "〜てもいい",
    "formula": "V-て + もいい（ですか）",
    "useVi": "Dùng để xin phép làm gì đó hoặc báo cho người khác biết là được phép làm.",
    "priority": 1,
    "examples": [
      {
        "jp": "すみません、教室《きょうしつ》の 窓《まど》を 開《あ》けてもいいですか。",
        "vi": "Xin lỗi, em mở cửa sổ lớp học được không ạ?"
      },
      {
        "jp": "この 辞書《じしょ》を 借《か》りてもいいですよ。",
        "vi": "Cậu mượn quyển từ điển này cũng được đấy."
      }
    ],
    "dialogueJp": "この ペン、借《か》りてもいい？",
    "dialogueVi": "Tớ mượn cây bút này được không?"
  },
  {
    "id": "l1-p1-tewaikenai",
    "title": "〜てはいけない",
    "formula": "V-て + はいけない / はいけません",
    "useVi": "Dùng để nêu điều bị cấm theo nội quy, tuyệt đối không được phép làm.",
    "priority": 1,
    "examples": [
      {
        "jp": "廊下《ろうか》や 階段《かいだん》を 走《はし》っては いけません。",
        "vi": "Không được chạy trên hành lang hay cầu thang."
      },
      {
        "jp": "図書館《としょかん》の 中《なか》で 大《おお》きい 声《こえ》で 話《はな》しては いけません。",
        "vi": "Không được nói chuyện to tiếng trong thư viện."
      }
    ],
    "dialogueJp": "図書館《としょかん》では 話《はな》してはいけないんだよ。",
    "dialogueVi": "Trong thư viện là không được nói chuyện đâu đấy."
  },
  {
    "id": "g-tekudasai",
    "title": "〜てください",
    "formula": "V-て + ください",
    "useVi": "Dùng để nhờ vả, đề nghị hoặc hướng dẫn ai đó làm việc gì một cách lịch sự.",
    "priority": 1,
    "examples": [
      {
        "jp": "ゆっくり 話《はな》してください。",
        "vi": "Cô nói chậm giúp em ạ."
      },
      {
        "jp": "十時《じゅうじ》までに 校庭《こうてい》に 集《あつ》まってください。",
        "vi": "Hãy tập trung ở sân trường trước 10 giờ."
      }
    ],
    "dialogueJp": "すみません、もう一度《いちど》 言《い》ってください。",
    "dialogueVi": "Xin lỗi, nói lại một lần nữa giúp mình."
  },
  {
    "id": "l1-p1-nakerebanaranai",
    "title": "〜なければなりません",
    "formula": "V-ない (bỏ い) + ければなりません",
    "useVi": "Dùng để diễn tả việc bắt buộc phải làm theo quy định hoặc trách nhiệm.",
    "priority": 1,
    "examples": [
      {
        "jp": "明日《あした》までに 宿題《しゅくだい》を 職員室《しょくいんしつ》へ 出《だ》さなければなりません。",
        "vi": "Phải nộp bài tập tới phòng giáo viên trước ngày mai."
      },
      {
        "jp": "昇降口《しょうこうぐち》で 上履《うわば》きに 履《は》き替《か》えなければなりません。",
        "vi": "Phải đổi sang dép đi trong trường ở lối vào tủ giày."
      }
    ],
    "dialogueJp": "今日《きょう》 帰《かえ》る 前《まえ》に 宿題《しゅくだい》を 出《だ》さなければなりません。",
    "dialogueVi": "Hôm nay trước khi về phải nộp bài tập."
  },
  {
    "id": "l1-p1-tahougaii",
    "title": "〜たほうがいい",
    "formula": "V-た / V-ない + ほうがいい（です）",
    "useVi": "Dùng để khuyên người khác nên làm hay không nên làm một việc nào đó.",
    "priority": 1,
    "examples": [
      {
        "jp": "分《わ》からないときは 職員室《しょくいんしつ》で 先生《せんせい》に 相談《そうだん》したほうがいいです。",
        "vi": "Khi không hiểu thì nên tới phòng giáo viên hỏi ý kiến thầy cô."
      },
      {
        "jp": "階段《かいだん》は 危《あぶ》ないから、走《はし》らないほうがいいよ。",
        "vi": "Cầu thang nguy hiểm đấy, đừng chạy thì hơn."
      }
    ],
    "dialogueJp": "授業《じゅぎょう》の 後《あと》で、先生《せんせい》に 相談《そうだん》したほうがいいよ。",
    "dialogueVi": "Sau tiết học cậu nên trao đổi với cô giáo đấy."
  },
  {
    "id": "l1-p1-toomou",
    "title": "〜と思う",
    "formula": "Thể thường + と 思う / 思います",
    "useVi": "Dùng để bày tỏ suy nghĩ, nhận xét hoặc phán đoán của bản thân ('tôi nghĩ là ...').",
    "priority": 1,
    "examples": [
      {
        "jp": "今日《きょう》の 試験《しけん》は 少《すこ》し 難《むずか》しいと 思《おも》います。",
        "vi": "Tôi nghĩ bài kiểm tra hôm nay hơi khó."
      },
      {
        "jp": "図書館《としょかん》の ほうが 静《しず》かだと 思《おも》うよ。",
        "vi": "Mình nghĩ ở thư viện yên tĩnh hơn đấy."
      }
    ],
    "dialogueJp": "今度《こんど》の 試験《しけん》は 難《むずか》しいと 思《おも》うよ。",
    "dialogueVi": "Mình nghĩ bài kiểm tra lần này khó đấy."
  },
  {
    "id": "l1-p1-toiimashita",
    "title": "〜と言いました",
    "formula": "「Lời nói」 / Thể thường + と 言いました",
    "useVi": "Dùng để tường thuật hoặc nhắc lại lời thầy cô, bạn bè đã nói.",
    "priority": 1,
    "examples": [
      {
        "jp": "先生《せんせい》は「明日《あした》、テストを します」と 言《い》いました。",
        "vi": "Cô giáo đã nói rằng 'Ngày mai sẽ làm bài kiểm tra'."
      },
      {
        "jp": "レンさんは 午後《ごご》 体育館《たいいくかん》に 集《あつ》まると 言《い》いました。",
        "vi": "Ren đã nói là buổi chiều tập trung ở nhà thể chất."
      }
    ],
    "dialogueJp": "先生《せんせい》は「明日《あした》、提出《ていしゅつ》してください」と 言《い》ったの。",
    "dialogueVi": "Cô giáo đã bảo là 'Ngày mai hãy nộp bài nhé'."
  },
  {
    "id": "l1-p1-tai",
    "title": "〜たい",
    "formula": "V-ます (bỏ ます) + たい（です）",
    "useVi": "Dùng để nói mong muốn của bản thân muốn làm một hành động nào đó.",
    "priority": 1,
    "examples": [
      {
        "jp": "昼休《ひるやす》みに 食堂《しょくどう》で カレーを 食《た》べたいです。",
        "vi": "Giờ nghỉ trưa tôi muốn ăn cà-ri ở nhà ăn."
      },
      {
        "jp": "放課後《ほうかご》、運動場《うんどうじょう》で サッカーを したいです。",
        "vi": "Sau giờ học tôi muốn chơi đá bóng ở sân vận động."
      }
    ],
    "dialogueJp": "昼休《ひるやす》みに 食堂《しょくどう》へ 行《い》きたいな。",
    "dialogueVi": "Giờ nghỉ trưa mình muốn xuống nhà ăn quá."
  },
  {
    "id": "l1-p1-takunai",
    "title": "〜たくない",
    "formula": "V-ます (bỏ ます) + たくない（です）",
    "useVi": "Dùng để nói bản thân không muốn làm hành động gì đó (phủ định của 〜たい).",
    "priority": 1,
    "examples": [
      {
        "jp": "学校《がっこう》に 遅刻《ちこく》したくないです。",
        "vi": "Tôi không muốn đi học muộn."
      },
      {
        "jp": "テストで 悪《わる》い 点《てん》を 取《と》りたくないから、よく 復習《ふくしゅう》します。",
        "vi": "Vì không muốn bị điểm kém nên tôi ôn bài thật kỹ."
      }
    ],
    "dialogueJp": "明日《あした》は 絶対《ぜったい》 遅刻《ちこく》したくないよ。",
    "dialogueVi": "Ngày mai nhất định mình không muốn đi muộn đâu."
  },
  {
    "id": "l1-p1-kotogadekiru",
    "title": "〜ことができる",
    "formula": "V-る + ことが できる / できます",
    "useVi": "Dùng để diễn tả khả năng làm được việc gì đó hoặc điều kiện cho phép làm.",
    "priority": 1,
    "examples": [
      {
        "jp": "図書館《としょかん》で 辞書《じしょ》を 借《か》りることが できます。",
        "vi": "Ở thư viện có thể mượn từ điển."
      },
      {
        "jp": "私《わたし》は 日本語《にほんご》で 簡単《かんたん》な 質問《しつもん》を することが できます。",
        "vi": "Tôi có thể đặt câu hỏi đơn giản bằng tiếng Nhật."
      }
    ],
    "dialogueJp": "図書館《としょかん》では パソコンで 調《しら》べることが できるよ。",
    "dialogueVi": "Ở thư viện có thể tra cứu bằng máy tính đấy."
  },
  {
    "id": "l1-p1-nagara",
    "title": "〜ながら",
    "formula": "V₁-ます (bỏ ます) + ながら、V₂",
    "useVi": "Dùng để diễn tả một người làm đồng thời hai hành động ('vừa V₁ vừa V₂').",
    "priority": 1,
    "examples": [
      {
        "jp": "先生《せんせい》の 話《はなし》を 聞《き》きながら、ノートに 書《か》きます。",
        "vi": "Tôi vừa nghe cô giảng vừa ghi vào vở."
      },
      {
        "jp": "校庭《こうてい》を 歩《ある》きながら、友達《ともだち》と 話《はな》しました。",
        "vi": "Tôi vừa đi bộ ở sân trường vừa nói chuyện với bạn."
      }
    ],
    "dialogueJp": "コーヒーを 飲《の》みながら、明日《あした》の 予習《よしゅう》を しよう。",
    "dialogueVi": "Vừa uống cà phê vừa chuẩn bị bài ngày mai nhé."
  },
  {
    "id": "l1-p1-atode",
    "title": "〜あとで",
    "formula": "V-た / N の + あとで",
    "useVi": "Dùng để nói hành động xảy ra sau khi việc trước hoặc sự kiện đó kết thúc.",
    "priority": 1,
    "examples": [
      {
        "jp": "授業《じゅぎょう》の 後《あと》で、職員室《しょくいんしつ》へ 行《い》きます。",
        "vi": "Sau giờ học tôi sẽ đến phòng giáo viên."
      },
      {
        "jp": "昼《ひる》ご飯《はん》を 食《た》べた 後《あと》で、校庭《こうてい》へ 出《で》ましょう。",
        "vi": "Sau khi ăn trưa xong mình ra sân trường nhé."
      }
    ],
    "dialogueJp": "授業《じゅぎょう》の 後《あと》で、図書館《としょかん》で 勉強《べんきょう》しようか。",
    "dialogueVi": "Sau tiết học mình học ở thư viện nhé?"
  },
  {
    "id": "l1-p1-maeni",
    "title": "〜まえに",
    "formula": "V-る / N の + まえに",
    "useVi": "Dùng để nói hành động cần làm trước khi một việc khác diễn ra.",
    "priority": 1,
    "examples": [
      {
        "jp": "教室《きょうしつ》に 入《はい》る 前《まえ》に、下駄箱《げたばこ》で 靴《くつ》を 履《は》き替《か》えます。",
        "vi": "Trước khi vào lớp, tôi đổi giày ở tủ giày."
      },
      {
        "jp": "試験《しけん》の 前《まえ》に 掲示板《けいじばん》を 確認《かくにん》してください。",
        "vi": "Trước kỳ thi hãy kiểm tra bảng thông báo nhé."
      }
    ],
    "dialogueJp": "帰《かえ》る 前《まえ》に 掲示板《けいじばん》を 見《み》ておこう。",
    "dialogueVi": "Trước khi về tụi mình xem qua bảng thông báo nhé."
  },
  {
    "id": "l1-p1-tekara",
    "title": "〜てから",
    "formula": "V₁-て + から、V₂",
    "useVi": "Dùng để nhấn mạnh làm xong hẳn V₁ rồi tiếp theo mới làm V₂.",
    "priority": 1,
    "examples": [
      {
        "jp": "宿題《しゅくだい》を 出《だ》してから、食堂《しょくどう》へ 行《い》きます。",
        "vi": "Nộp bài tập xong rồi tôi mới xuống nhà ăn."
      },
      {
        "jp": "よく 復習《ふくしゅう》してから、帰《かえ》りましょう。",
        "vi": "Ôn bài kỹ xong rồi mình hãy về."
      }
    ],
    "dialogueJp": "職員室《しょくいんしつ》に レポートを 出《だ》してから、図書館《としょかん》へ 行《い》くよ。",
    "dialogueVi": "Nộp báo cáo ở phòng giáo viên xong rồi mình sang thư viện."
  },
  {
    "id": "l1-p1-taritari",
    "title": "〜たり〜たり",
    "formula": "V₁-たり、V₂-たり する / します",
    "useVi": "Dùng để liệt kê hai hay nhiều hành động tiêu biểu diễn ra xen kẽ nhau.",
    "priority": 1,
    "examples": [
      {
        "jp": "放課後《ほうかご》は 図書館《としょかん》で 本《ほん》を 読《よ》んだり、宿題《しゅくだい》を したりします。",
        "vi": "Sau giờ học tôi lúc thì đọc sách ở thư viện, lúc thì làm bài tập."
      },
      {
        "jp": "昼休《ひるやす》みに 食堂《しょくどう》で ご飯《はん》を 食《た》べたり、校庭《こうてい》を 歩《ある》いたりします。",
        "vi": "Giờ nghỉ trưa tôi lúc ăn cơm ở nhà ăn, lúc đi dạo ở sân trường."
      }
    ],
    "dialogueJp": "休《やす》み時間《じかん》は 校庭《こうてい》で 話《はな》したり、本《ほん》を 読《よ》んだりしてるよ。",
    "dialogueVi": "Giờ ra chơi mình hay nói chuyện ở sân trường hoặc đọc sách."
  },
  {
    "id": "l1-p1-conjugation-4",
    "title": "Thể ます・て・た・ない (4 dạng động từ)",
    "formula": "V-ます (lịch sự) · V-て (nối/nhờ) · V-た (quá khứ) · V-ない (phủ định)",
    "useVi": "Dùng làm nền tảng để ghép toàn bộ 20 mẫu ngữ pháp ưu tiên trong giao tiếp.",
    "priority": 1,
    "examples": [
      {
        "jp": "書《か》きます → 書《か》いて (hãy viết) → 書《か》いた (đã viết) → 書《か》かない (không viết).",
        "vi": "Nhóm I đuôi く đổi sang い→いて / いた / かない."
      },
      {
        "jp": "見《み》ます → 見《み》て (hãy xem) → 見《み》た (đã xem) → 見《み》ない (không xem).",
        "vi": "Nhóm II bỏ る thêm thẳng ます / て / た / ない."
      }
    ],
    "dialogueJp": "ノートに 書《か》いて、見《み》てから 覚《おぼ》えよう。",
    "dialogueVi": "Viết ra vở, xem lại rồi hãy ghi nhớ nhé."
  },
  {
    "id": "l1-p1-futsuu",
    "title": "Thể thường & thân mật (ふつう形)",
    "formula": "V-る/た/ない · いA(bỏ です) · なA/N + だ/だった/じゃない",
    "useVi": "Dùng khi nói chuyện thân mật với bạn bè và khi ghép trước ので・から・と思う・と言いました.",
    "priority": 1,
    "examples": [
      {
        "jp": "宿題《しゅくだい》を した？ — うん、もう 終《お》わったよ。",
        "vi": "Làm bài tập chưa? — Ừ, làm xong rồi."
      },
      {
        "jp": "この テスト、簡単《かんたん》だと 思《おも》う？ — ううん、難《むずか》しいよ。",
        "vi": "Cậu thấy bài kiểm tra này dễ không? — Không, khó đấy."
      }
    ],
    "dialogueJp": "うん、もう 分《わ》かった。大丈夫《だいじょうぶ》だよ。",
    "dialogueVi": "Ừ, mình hiểu rồi. Không sao đâu."
  },
  {
    "id": "l1-p1-contractions",
    "title": "Rút gọn hội thoại: 〜てる・〜ちゃう・〜なきゃ",
    "formula": "〜ている → 〜てる · 〜てしまう → 〜ちゃう · 〜なければならない → 〜なきゃ",
    "useVi": "Dùng tự nhiên trong hội thoại thân mật hằng ngày thay cho dạng đầy đủ dài hơn.",
    "priority": 1,
    "examples": [
      {
        "jp": "図書館《としょかん》の 前《まえ》で 待《ま》ってるね。(＝待っている)",
        "vi": "Tớ đang đợi trước thư viện nhé."
      },
      {
        "jp": "遅《おく》れちゃった！ 早《はや》く 行《い》かなきゃ。(＝遅れてしまった / 行かなければ)",
        "vi": "Trễ mất rồi! Phải đi nhanh thôi."
      }
    ],
    "dialogueJp": "あ、遅《おく》れちゃった！ 急《いそ》いで 行《い》かなきゃ。",
    "dialogueVi": "Ôi, trễ mất rồi! Phải đi nhanh thôi."
  },
  {
    "id": "g-wadesu",
    "title": "〜は 〜です",
    "formula": "N₁ は N₂ です",
    "useVi": "Dùng để giới thiệu hoặc khẳng định một người, sự vật là gì.",
    "examples": [
      {
        "jp": "私《わたし》は 学生《がくせい》です。",
        "vi": "Em là học sinh."
      },
      {
        "jp": "これは 本《ほん》です。",
        "vi": "Đây là quyển sách."
      }
    ],
    "dialogueJp": "私《わたし》は 学生《がくせい》です。",
    "dialogueVi": "Em là học sinh.",
    "priority": 2
  },
  {
    "id": "g-tsugi",
    "title": "次の〜",
    "formula": "次《つぎ》の + Danh từ",
    "useVi": "Dùng để chỉ tiết học, câu hỏi hoặc bài tập tiếp theo.",
    "examples": [
      {
        "jp": "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。",
        "vi": "Tiết học tiếp theo là vào ngày mai."
      },
      {
        "jp": "次《つぎ》の 質問《しつもん》、どうぞ。",
        "vi": "Mời em câu hỏi tiếp theo."
      }
    ],
    "dialogueJp": "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。",
    "dialogueVi": "Tiết học tiếp theo là vào ngày mai.",
    "priority": 2
  },
  {
    "id": "g-mashou",
    "title": "〜ましょう",
    "formula": "V-ます (bỏ ます) + ましょう",
    "useVi": "Dùng để rủ hoặc đề nghị cùng làm một việc.",
    "examples": [
      {
        "jp": "本《ほん》を 読《よ》みましょう。",
        "vi": "Chúng ta cùng đọc sách nhé."
      },
      {
        "jp": "一緒《いっしょ》に 勉強《べんきょう》しましょう。",
        "vi": "Chúng ta cùng học nhé."
      }
    ],
    "dialogueJp": "本《ほん》を 読《よ》みましょう。",
    "dialogueVi": "Chúng ta cùng đọc sách nhé.",
    "priority": 2
  },
  {
    "id": "l1-g-05",
    "title": "Câu danh từ khẳng định & phủ định",
    "formula": "N は N です / じゃありません",
    "useVi": "Dùng để nói danh tính hiện tại hoặc quá khứ ở thể lịch sự.",
    "examples": [
      {
        "jp": "私《わたし》は ベトナム人《じん》です。",
        "vi": "Tôi là người Việt Nam."
      },
      {
        "jp": "田中《たなか》さんは 先生《せんせい》じゃ ありません。",
        "vi": "Anh Tanaka không phải giáo viên."
      }
    ],
    "dialogueJp": "私《わたし》は ベトナム人《じん》です。",
    "dialogueVi": "Tôi là người Việt Nam.",
    "priority": 2
  },
  {
    "id": "l1-g-07",
    "title": "Đối chiếu 4 dạng của Danh từ & Tính từ",
    "formula": "N・なA (です/じゃありません) · いA (いです/くないです)",
    "useVi": "Dùng để phân biệt cách chia hiện tại và quá khứ của ba loại từ.",
    "examples": [
      {
        "jp": "教室《きょうしつ》は 静《しず》かでした。",
        "vi": "Phòng học lúc nãy đã yên tĩnh."
      },
      {
        "jp": "今日《きょう》の テストは 難《むずか》しくなかったです。",
        "vi": "Bài kiểm tra hôm nay không khó."
      }
    ],
    "dialogueJp": "教室《きょうしつ》は 静《しず》かでした。",
    "dialogueVi": "Phòng học lúc nãy đã yên tĩnh.",
    "priority": 2
  },
  {
    "id": "l1-g-08",
    "title": "Phân biệt は và が",
    "formula": "Chủ đề は 〜 / Chủ thể mới・từ để hỏi が 〜",
    "useVi": "Dùng は nêu chủ đề đang nói và が nhấn mạnh chủ thể hoặc từ để hỏi.",
    "examples": [
      {
        "jp": "田中《たなか》さんは 図書館《としょかん》に います。",
        "vi": "Anh Tanaka đang ở thư viện."
      },
      {
        "jp": "誰《だれ》が 教室《きょうしつ》に 来《き》ましたか。",
        "vi": "Ai đã đến lớp học vậy?"
      }
    ],
    "dialogueJp": "田中《たなか》さんは 図書館《としょかん》に います。",
    "dialogueVi": "Anh Tanaka đang ở thư viện.",
    "priority": 2
  },
  {
    "id": "l1-g-09",
    "title": "Trợ từ を (đối tượng hành động)",
    "formula": "N を + Ngoại động từ",
    "useVi": "Dùng để đánh dấu đối tượng trực tiếp chịu tác động của động từ.",
    "examples": [
      {
        "jp": "毎朝《まいあさ》 ノートに 漢字《かんじ》を 書《か》きます。",
        "vi": "Sáng nào tôi cũng viết Kanji vào vở."
      },
      {
        "jp": "日本語《にほんご》の 本《ほん》を 読《よ》みます。",
        "vi": "Tôi đọc sách tiếng Nhật."
      }
    ],
    "dialogueJp": "毎朝《まいあさ》 ノートに 漢字《かんじ》を 書《か》きます。",
    "dialogueVi": "Sáng nào tôi cũng viết Kanji vào vở.",
    "priority": 2
  },
  {
    "id": "l1-g-10",
    "title": "Trợ từ に (thời điểm & đích đến)",
    "formula": "Thời gian/Đích に + V",
    "useVi": "Dùng để chỉ giờ giấc cụ thể, đích đến hoặc nơi tồn tại.",
    "examples": [
      {
        "jp": "八時《はちじ》に 教室《きょうしつ》へ 入《はい》ります。",
        "vi": "8 giờ tôi vào lớp học."
      },
      {
        "jp": "先生《せんせい》に 質問《しつもん》を 聞《き》きました。",
        "vi": "Tôi đã hỏi câu hỏi với cô giáo."
      }
    ],
    "dialogueJp": "八時《はちじ》に 教室《きょうしつ》へ 入《はい》ります。",
    "dialogueVi": "8 giờ tôi vào lớp học.",
    "priority": 2
  },
  {
    "id": "l1-g-11",
    "title": "Trợ từ で (nơi chốn & phương tiện)",
    "formula": "Nơi chốn/Phương tiện で + V",
    "useVi": "Dùng để chỉ địa điểm diễn ra hành động hoặc dụng cụ, phương tiện.",
    "examples": [
      {
        "jp": "図書館《としょかん》で 宿題《しゅくだい》を します。",
        "vi": "Tôi làm bài tập ở thư viện."
      },
      {
        "jp": "ペンで 名前《なまえ》を 書《か》きます。",
        "vi": "Tôi viết tên bằng bút."
      }
    ],
    "dialogueJp": "図書館《としょかん》で 宿題《しゅくだい》を します。",
    "dialogueVi": "Tôi làm bài tập ở thư viện.",
    "priority": 2
  },
  {
    "id": "l1-g-12",
    "title": "Trợ từ へ・から・まで",
    "formula": "N₁ から N₂ まで / N へ",
    "useVi": "Dùng để chỉ hướng di chuyển và điểm bắt đầu – kết thúc của thời gian hoặc quãng đường.",
    "examples": [
      {
        "jp": "授業《じゅぎょう》は 九時《くじ》から 三時《さんじ》までです。",
        "vi": "Giờ học từ 9 giờ đến 3 giờ."
      },
      {
        "jp": "来週《らいしゅう》、京都《きょうと》へ 行《い》きます。",
        "vi": "Tuần sau tôi đi Kyoto."
      }
    ],
    "dialogueJp": "授業《じゅぎょう》は 九時《くじ》から 三時《さんじ》までです。",
    "dialogueVi": "Giờ học từ 9 giờ đến 3 giờ.",
    "priority": 2
  },
  {
    "id": "l1-g-13",
    "title": "Trợ từ と・も・や・の",
    "formula": "N₁ と N₂ / N も / N₁ や N₂ / N₁ の N₂",
    "useVi": "Dùng để nối danh từ, liệt kê hoặc biểu thị quan hệ sở hữu.",
    "examples": [
      {
        "jp": "かばんに 本《ほん》や ノートが あります。",
        "vi": "Trong cặp có sách, vở và nhiều đồ khác."
      },
      {
        "jp": "私《わたし》も 日本語学校《にほんごがっこう》の 学生《がくせい》です。",
        "vi": "Tôi cũng là học sinh trường tiếng Nhật."
      }
    ],
    "dialogueJp": "かばんに 本《ほん》や ノートが あります。",
    "dialogueVi": "Trong cặp có sách, vở và nhiều đồ khác.",
    "priority": 2
  },
  {
    "id": "l1-g-14",
    "title": "Trợ từ cuối câu か・ね・よ",
    "formula": "Câu + か / ね / よ",
    "useVi": "Dùng để hỏi (か), tìm sự đồng tình (ね) hoặc thông báo điều mới (よ).",
    "examples": [
      {
        "jp": "リンさんは 学生《がくせい》ですか。",
        "vi": "Linh là học sinh phải không?"
      },
      {
        "jp": "この 辞書《じしょ》は 便利《べんり》ですよ。",
        "vi": "Cuốn từ điển này tiện lợi lắm đấy."
      }
    ],
    "dialogueJp": "リンさんは 学生《がくせい》ですか。",
    "dialogueVi": "Linh là học sinh phải không?",
    "priority": 2
  },
  {
    "id": "l1-g-15",
    "title": "Hệ chỉ thị こ・そ・あ・ど",
    "formula": "これ・それ・あれ・どれ / この・その・あの・どの",
    "useVi": "Dùng để chỉ vật, người hoặc vị trí theo khoảng cách gần – xa.",
    "examples": [
      {
        "jp": "これは 何《なん》の本《ほん》ですか。— 日本語《にほんご》の 辞書《じしょ》です。",
        "vi": "Đây là sách gì? — Là từ điển tiếng Nhật."
      },
      {
        "jp": "トイレは どこですか。— あそこです。",
        "vi": "Nhà vệ sinh ở đâu ạ? — Ở đằng kia."
      }
    ],
    "dialogueJp": "これは 何《なん》の本《ほん》ですか。— 日本語《にほんご》の 辞書《じしょ》です。",
    "dialogueVi": "Đây là sách gì? — Là từ điển tiếng Nhật.",
    "priority": 2
  },
  {
    "id": "l1-g-16",
    "title": "Các từ để hỏi cơ bản",
    "formula": "何《なに》・誰《だれ》・どこ・いつ・いくら",
    "useVi": "Dùng để đặt câu hỏi về vật, người, nơi chốn, thời gian và giá tiền.",
    "examples": [
      {
        "jp": "誰《だれ》と 食堂《しょくどう》へ 行《い》きますか。",
        "vi": "Bạn đi nhà ăn cùng ai?"
      },
      {
        "jp": "試験《しけん》は いつ 始《はじ》まりますか。",
        "vi": "Kỳ thi bắt đầu khi nào?"
      }
    ],
    "dialogueJp": "誰《だれ》と 食堂《しょくどう》へ 行《い》きますか。",
    "dialogueVi": "Bạn đi nhà ăn cùng ai?",
    "priority": 2
  },
  {
    "id": "l1-g-41",
    "title": "Cho và nhận: あげる・もらう・くれる",
    "formula": "N₁ に あげる / N₁ に・から もらう / (私に) くれる",
    "useVi": "Dùng để diễn tả đúng chiều cho và nhận đồ vật giữa mình và người khác.",
    "examples": [
      {
        "jp": "私《わたし》は 友達《ともだち》に ペンを あげました。",
        "vi": "Tôi đã tặng bút cho bạn."
      },
      {
        "jp": "先生《せんせい》が 私《わたし》に 辞書《じしょ》を くれました。",
        "vi": "Cô giáo đã cho tôi cuốn từ điển."
      }
    ],
    "dialogueJp": "私《わたし》は 友達《ともだち》に ペンを あげました。",
    "dialogueVi": "Tôi đã tặng bút cho bạn.",
    "priority": 2
  },
  {
    "id": "l1-g-46",
    "title": "So sánh: より・のほうが・いちばん",
    "formula": "A は B より 〜 / A のほうが 〜 / 〜で いちばん",
    "useVi": "Dùng để so sánh hơn giữa hai đối tượng hoặc chọn mức nhất trong nhóm.",
    "examples": [
      {
        "jp": "漢字《かんじ》は ひらがなより 難《むずか》しいです。",
        "vi": "Kanji khó hơn Hiragana."
      },
      {
        "jp": "クラスで 誰《だれ》が いちばん 日本語《にほんご》が 上手《じょうず》ですか。",
        "vi": "Trong lớp ai giỏi tiếng Nhật nhất?"
      }
    ],
    "dialogueJp": "漢字《かんじ》は ひらがなより 難《むずか》しいです。",
    "dialogueVi": "Kanji khó hơn Hiragana.",
    "priority": 2
  },
  {
    "id": "l1-g-53",
    "title": "Cách nối các loại từ với とき",
    "formula": "V-ふつう / いA / なA-な / N-の + とき",
    "useVi": "Dùng để nối động từ, tính từ hoặc danh từ trước とき chỉ thời điểm.",
    "examples": [
      {
        "jp": "暇《ひま》な とき、図書館《としょかん》へ 行《い》きます。",
        "vi": "Khi rảnh rỗi tôi đi thư viện."
      },
      {
        "jp": "分《わ》からない とき、先生《せんせい》に 質問《しつもん》します。",
        "vi": "Khi không hiểu tôi hỏi cô giáo."
      }
    ],
    "dialogueJp": "暇《ひま》な とき、図書館《としょかん》へ 行《い》きます。",
    "dialogueVi": "Khi rảnh rỗi tôi đi thư viện.",
    "priority": 2
  },
  {
    "id": "l1-g-80",
    "title": "Nhờ đừng làm gì: 〜ないでください",
    "formula": "V-ない + でください",
    "useVi": "Dùng để yêu cầu hoặc nhắc nhở lịch sự đừng làm một hành động nào đó.",
    "examples": [
      {
        "jp": "授業中《じゅぎょうちゅう》に 話《はな》さないでください。",
        "vi": "Xin đừng nói chuyện trong giờ học."
      },
      {
        "jp": "宿題《しゅくだい》を 忘《わす》れないでください。",
        "vi": "Xin đừng quên bài tập về nhà."
      }
    ],
    "dialogueJp": "授業中《じゅぎょうちゅう》に 話《はな》さないでください。",
    "dialogueVi": "Xin đừng nói chuyện trong giờ học.",
    "priority": 2
  },
  {
    "id": "l1-g-17",
    "title": "Số đếm giờ, phút và đơn vị đếm",
    "formula": "〜時《じ》 〜分《ふん》 / 〜つ / 〜人《にん》",
    "useVi": "Dùng để nói giờ giấc, số lượng đồ vật và số người.",
    "examples": [
      {
        "jp": "一週間《いっしゅうかん》に 二回《にかい》 テストが あります。",
        "vi": "Một tuần có 2 lần kiểm tra."
      },
      {
        "jp": "教室《きょうしつ》に 学生《がくせい》が 十人《じゅうにん》 います。",
        "vi": "Trong lớp có 10 học sinh."
      }
    ],
    "dialogueJp": "一週間《いっしゅうかん》に 二回《にかい》 テストが あります。",
    "dialogueVi": "Một tuần có 2 lần kiểm tra.",
    "priority": 3
  },
  {
    "id": "l1-g-18",
    "title": "Hỏi giá & gọi món: いくら・を ください・に します",
    "formula": "〜は いくらですか / 〜を ください / 〜に します",
    "useVi": "Dùng khi hỏi giá, yêu cầu đưa vật gì hoặc chọn món.",
    "examples": [
      {
        "jp": "この ペンは いくらですか。— 百円《ひゃくえん》です。",
        "vi": "Cây bút này bao nhiêu tiền? — 100 yên."
      },
      {
        "jp": "私《わたし》は お茶《ちゃ》に します。",
        "vi": "Tôi chọn trà."
      }
    ],
    "dialogueJp": "この ペンは いくらですか。— 百円《ひゃくえん》です。",
    "dialogueVi": "Cây bút này bao nhiêu tiền? — 100 yên.",
    "priority": 3
  },
  {
    "id": "l1-g-19",
    "title": "Chỉ tần suất: いつも → 全然・〜に 〜回",
    "formula": "[Khoảng thời gian] に [Số lần] 回《かい》",
    "useVi": "Dùng để diễn tả mức độ thường xuyên của hành động.",
    "examples": [
      {
        "jp": "一週間《いっしゅうかん》に 三回《さんかい》 図書館《としょかん》へ 行《い》きます。",
        "vi": "Một tuần tôi đến thư viện 3 lần."
      },
      {
        "jp": "一日《いちにち》に 二時間《にじかん》 日本語《にほんご》を 勉強《べんきょう》します。",
        "vi": "Mỗi ngày tôi học tiếng Nhật 2 tiếng."
      }
    ],
    "dialogueJp": "一週間《いっしゅうかん》に 三回《さんかい》 図書館《としょかん》へ 行《い》きます。",
    "dialogueVi": "Một tuần tôi đến thư viện 3 lần.",
    "priority": 3
  },
  {
    "id": "l1-g-25",
    "title": "は — nêu chủ đề câu chuyện",
    "formula": "N は + Vị ngữ",
    "useVi": "Dùng để đưa đối tượng ra làm chủ đề chính của câu nói.",
    "examples": [
      {
        "jp": "私《わたし》は 日本語学校《にほんごがっこう》の 学生《がくせい》です。",
        "vi": "Tôi là học sinh của trường tiếng Nhật."
      },
      {
        "jp": "この 教室《きょうしつ》は 広《ひろ》くて 静《しず》かです。",
        "vi": "Phòng học này rộng và yên tĩnh."
      }
    ],
    "dialogueJp": "私《わたし》は 日本語学校《にほんごがっこう》の 学生《がくせい》です。",
    "dialogueVi": "Tôi là học sinh của trường tiếng Nhật.",
    "priority": 3
  },
  {
    "id": "l1-g-26",
    "title": "が — chủ ngữ của あります / います & tính chất",
    "formula": "N が あります・います / N が 分かります",
    "useVi": "Dùng với động từ tồn tại, năng lực, sở thích và câu có từ để hỏi làm chủ ngữ.",
    "examples": [
      {
        "jp": "机《つくえ》の 上《うえ》に 辞書《じしょ》が あります。",
        "vi": "Trên bàn có quyển từ điển."
      },
      {
        "jp": "私《わたし》は 日本語《にほんご》の 意味《いみ》が 分《わ》かりました。",
        "vi": "Tôi đã hiểu nghĩa tiếng Nhật rồi."
      }
    ],
    "dialogueJp": "机《つくえ》の 上《うえ》に 辞書《じしょ》が あります。",
    "dialogueVi": "Trên bàn có quyển từ điển.",
    "priority": 3
  },
  {
    "id": "l1-g-27",
    "title": "も — cũng & phủ định hoàn toàn",
    "formula": "N も 〜 / Từ để hỏi + も + Phủ định",
    "useVi": "Dùng để diễn tả sự tương đồng ('cũng') hoặc phủ định hoàn toàn ('không gì cả').",
    "examples": [
      {
        "jp": "ミンさんも ベトナム人《じん》です。",
        "vi": "Minh cũng là người Việt Nam."
      },
      {
        "jp": "日曜日に どこへも 行《い》きませんでした。",
        "vi": "Chủ nhật tôi đã không đi đâu cả."
      }
    ],
    "dialogueJp": "ミンさんも ベトナム人《じん》です。",
    "dialogueVi": "Minh cũng là người Việt Nam.",
    "priority": 3
  },
  {
    "id": "l1-g-29",
    "title": "を — đối tượng, nơi đi qua, nơi rời khỏi",
    "formula": "N を + V (tác động / đi qua / rời khỏi)",
    "useVi": "Dùng để chỉ vật bị tác động hoặc điểm xuất phát khi rời khỏi một nơi.",
    "examples": [
      {
        "jp": "毎晩《まいばん》、ノートに 漢字《かんじ》を 書《か》きます。",
        "vi": "Mỗi tối tôi viết Kanji vào vở."
      },
      {
        "jp": "七時《しちじ》に 寮《りょう》を 出《で》ます。",
        "vi": "7 giờ tôi rời khỏi ký túc xá."
      }
    ],
    "dialogueJp": "毎晩《まいばん》、ノートに 漢字《かんじ》を 書《か》きます。",
    "dialogueVi": "Mỗi tối tôi viết Kanji vào vở.",
    "priority": 3
  },
  {
    "id": "l1-g-30",
    "title": "に — nơi tồn tại, đích đến, người nhận",
    "formula": "N に います・あります / N に 入ります",
    "useVi": "Dùng để đánh dấu điểm đích hoặc vị trí tồn tại của người và vật.",
    "examples": [
      {
        "jp": "庭《にわ》に 桜《さくら》の 木《き》が あります。",
        "vi": "Trong sân có cây hoa anh đào."
      },
      {
        "jp": "かばんに 教科書《きょうかしょ》を 入《い》れました。",
        "vi": "Tôi đã bỏ sách giáo khoa vào cặp."
      }
    ],
    "dialogueJp": "庭《にわ》に 桜《さくら》の 木《き》が あります。",
    "dialogueVi": "Trong sân có cây hoa anh đào.",
    "priority": 3
  },
  {
    "id": "l1-g-31",
    "title": "で — nơi hành động, dụng cụ, ngôn ngữ",
    "formula": "Nơi で / Dụng cụ で / Ngôn ngữ で + V",
    "useVi": "Dùng để chỉ phạm vi diễn ra hành động hoặc phương tiện thực hiện.",
    "examples": [
      {
        "jp": "鉛筆《えんぴつ》で テストを 書《か》きます。",
        "vi": "Tôi làm bài kiểm tra bằng bút chì."
      },
      {
        "jp": "クラスでは 日本語《にほんご》で 質問《しつもん》します。",
        "vi": "Trong lớp tôi hỏi bằng tiếng Nhật."
      }
    ],
    "dialogueJp": "鉛筆《えんぴつ》で テストを 書《か》きます。",
    "dialogueVi": "Tôi làm bài kiểm tra bằng bút chì.",
    "priority": 3
  },
  {
    "id": "l1-g-32",
    "title": "へ — hướng di chuyển",
    "formula": "N へ 行きます・来ます・帰ります",
    "useVi": "Dùng để chỉ phương hướng của chuyển động (đọc là 'e').",
    "examples": [
      {
        "jp": "放課後《ほうかご》、友達《ともだち》と 図書館《としょかん》へ 行《い》きます。",
        "vi": "Sau giờ học tôi đi thư viện cùng bạn."
      },
      {
        "jp": "夏休《なつやす》みに ベトナムへ 帰《かえ》ります。",
        "vi": "Kỳ nghỉ hè tôi về Việt Nam."
      }
    ],
    "dialogueJp": "放課後《ほうかご》、友達《ともだち》と 図書館《としょかん》へ 行《い》きます。",
    "dialogueVi": "Sau giờ học tôi đi thư viện cùng bạn.",
    "priority": 3
  },
  {
    "id": "l1-g-34",
    "title": "に — thời điểm cụ thể (giờ, ngày, thứ)",
    "formula": "Số giờ・Thứ・Ngày・Tháng に + V",
    "useVi": "Dùng gắn sau mốc thời gian có con số hoặc thứ cố định.",
    "examples": [
      {
        "jp": "九時《くじ》に 授業《じゅぎょう》が 始《はじ》まります。",
        "vi": "Tiết học bắt đầu lúc 9 giờ."
      },
      {
        "jp": "金曜日《きんようび》に 漢字《かんじ》の テストが あります。",
        "vi": "Thứ Sáu có bài kiểm tra Kanji."
      }
    ],
    "dialogueJp": "九時《くじ》に 授業《じゅぎょう》が 始《はじ》まります。",
    "dialogueVi": "Tiết học bắt đầu lúc 9 giờ.",
    "priority": 3
  },
  {
    "id": "l1-g-35",
    "title": "から・まで — điểm đầu và điểm cuối",
    "formula": "A から B まで",
    "useVi": "Dùng để diễn tả phạm vi thời gian hoặc khoảng cách từ A đến B.",
    "examples": [
      {
        "jp": "学校《がっこう》は 月曜日《げつようび》から 金曜日《きんようび》までです。",
        "vi": "Trường học từ thứ Hai đến thứ Sáu."
      },
      {
        "jp": "家《いえ》から 学校《がっこう》まで 十五分《じゅうごふん》 かかります。",
        "vi": "Từ nhà đến trường mất 15 phút."
      }
    ],
    "dialogueJp": "学校《がっこう》は 月曜日《げつようび》から 金曜日《きんようび》までです。",
    "dialogueVi": "Trường học từ thứ Hai đến thứ Sáu.",
    "priority": 3
  },
  {
    "id": "l1-g-36",
    "title": "〜に 〜回 — tần suất trong một đơn vị thời gian",
    "formula": "[Đơn vị thời gian] に [Số] 回《かい》",
    "useVi": "Dùng để nói số lần lặp lại trong một ngày, một tuần hoặc một tháng.",
    "examples": [
      {
        "jp": "一か月《いっかげつ》に 二回《にかい》 試験《しけん》が あります。",
        "vi": "Một tháng có 2 lần kiểm tra."
      },
      {
        "jp": "毎日《まいにち》 一時間《いちじかん》 復習《ふくしゅう》します。",
        "vi": "Mỗi ngày tôi ôn bài 1 tiếng."
      }
    ],
    "dialogueJp": "一か月《いっかげつ》に 二回《にかい》 試験《しけん》が あります。",
    "dialogueVi": "Một tháng có 2 lần kiểm tra.",
    "priority": 3
  },
  {
    "id": "l1-g-37",
    "title": "ぐらい / くらい — khoảng chừng",
    "formula": "Số lượng + ぐらい / くらい",
    "useVi": "Dùng để ước lượng khoảng thời gian, số lượng hoặc khoảng cách.",
    "examples": [
      {
        "jp": "駅《えき》まで 歩《ある》いて 十分《じゅっぷん》ぐらい かかります。",
        "vi": "Đi bộ đến ga mất khoảng 10 phút."
      },
      {
        "jp": "日本語《にほんご》を 三か月《さんかげつ》ぐらい 勉強《べんきょう》しました。",
        "vi": "Tôi đã học tiếng Nhật khoảng 3 tháng."
      }
    ],
    "dialogueJp": "駅《えき》まで 歩《ある》いて 十分《じゅっぷん》ぐらい かかります。",
    "dialogueVi": "Đi bộ đến ga mất khoảng 10 phút.",
    "priority": 3
  },
  {
    "id": "l1-g-38",
    "title": "と — cùng với, liệt kê đủ và trích dẫn",
    "formula": "N と V / N₁ と N₂ / 「Câu」と 言います",
    "useVi": "Dùng để chỉ người làm cùng, nối danh từ đủ hết hoặc trích dẫn lời nói.",
    "examples": [
      {
        "jp": "友達《ともだち》と 昼《ひる》ご飯《はん》を 食《た》べます。",
        "vi": "Tôi ăn trưa cùng bạn."
      },
      {
        "jp": "先生《せんせい》は「よく できました」と 言《い》いました。",
        "vi": "Cô giáo nói 'Làm tốt lắm'."
      }
    ],
    "dialogueJp": "友達《ともだち》と 昼《ひる》ご飯《はん》を 食《た》べます。",
    "dialogueVi": "Tôi ăn trưa cùng bạn.",
    "priority": 3
  },
  {
    "id": "l1-g-39",
    "title": "Phân biệt に và と khi gặp gỡ, trao đổi",
    "formula": "N に 会う・話す (một phía) vs N と 会う・話す (hai phía)",
    "useVi": "Dùng để chọn に khi hành động hướng về một phía và と khi hai bên cùng tương tác.",
    "examples": [
      {
        "jp": "駅《えき》で 田中《たなか》先生《せんせい》に 会《あ》いました。",
        "vi": "Tôi tình cờ gặp cô Tanaka ở ga."
      },
      {
        "jp": "放課後《ほうかご》、友達《ともだち》と 相談《そうだん》します。",
        "vi": "Sau giờ học tôi trao đổi cùng bạn."
      }
    ],
    "dialogueJp": "駅《えき》で 田中《たなか》先生《せんせい》に 会《あ》いました。",
    "dialogueVi": "Tôi tình cờ gặp cô Tanaka ở ga.",
    "priority": 3
  },
  {
    "id": "l1-g-40",
    "title": "から — nhận từ ai (nguồn gốc)",
    "formula": "Người から・に N を もらいます",
    "useVi": "Dùng để chỉ người hoặc tổ chức trao tặng vật gì cho mình.",
    "examples": [
      {
        "jp": "友達《ともだち》から 日本語《にほんご》の 本《ほん》を もらいました。",
        "vi": "Tôi đã nhận sách tiếng Nhật từ bạn."
      },
      {
        "jp": "先生《せんせい》から プリントを もらいました。",
        "vi": "Tôi đã nhận tài liệu in từ cô giáo."
      }
    ],
    "dialogueJp": "友達《ともだち》から 日本語《にほんご》の 本《ほん》を もらいました。",
    "dialogueVi": "Tôi đã nhận sách tiếng Nhật từ bạn.",
    "priority": 3
  },
  {
    "id": "l1-g-42",
    "title": "で (phương tiện) và に (lên xe)",
    "formula": "Phương tiện で 行く vs Phương tiện に 乗る",
    "useVi": "Dùng で cho phương tiện thực hiện hành động đi và に cho hành động bước lên xe.",
    "examples": [
      {
        "jp": "バスで 学校《がっこう》へ 行《い》きます。",
        "vi": "Tôi đi đến trường bằng xe buýt."
      },
      {
        "jp": "八時《はちじ》の バスに 乗《の》ります。",
        "vi": "Tôi lên chuyến xe buýt lúc 8 giờ."
      }
    ],
    "dialogueJp": "バスで 学校《がっこう》へ 行《い》きます。",
    "dialogueVi": "Tôi đi đến trường bằng xe buýt.",
    "priority": 3
  },
  {
    "id": "l1-g-44",
    "title": "Trợ từ の (sở hữu, loại, vị trí)",
    "formula": "N₁ の N₂",
    "useVi": "Dùng để bổ nghĩa cho danh từ phía sau về sở hữu, lĩnh vực hoặc vị trí.",
    "examples": [
      {
        "jp": "これは 私《わたし》の ノートです。",
        "vi": "Đây là quyển vở của tôi."
      },
      {
        "jp": "机《つくえ》の 上《うえ》に 鉛筆《えんぴつ》が あります。",
        "vi": "Trên mặt bàn có cây bút chì."
      }
    ],
    "dialogueJp": "これは 私《わたし》の ノートです。",
    "dialogueVi": "Đây là quyển vở của tôi.",
    "priority": 3
  },
  {
    "id": "l1-g-45",
    "title": "Phân biệt liệt kê と và や",
    "formula": "N₁ と N₂ (đủ hết) vs N₁ や N₂ (tiêu biểu)",
    "useVi": "Dùng と khi kể toàn bộ và dùng や khi nêu vài ví dụ tiêu biểu.",
    "examples": [
      {
        "jp": "筆箱《ふでばこ》に ペンと 消《け》しゴムが あります。",
        "vi": "Trong hộp bút có bút và tẩy (chỉ hai thứ đó)."
      },
      {
        "jp": "机《つくえ》に 本《ほん》や 辞書《じしょ》などが あります。",
        "vi": "Trên bàn có sách, từ điển và nhiều thứ khác."
      }
    ],
    "dialogueJp": "筆箱《ふでばこ》に ペンと 消《け》しゴムが あります。",
    "dialogueVi": "Trong hộp bút có bút và tẩy (chỉ hai thứ đó).",
    "priority": 3
  },
  {
    "id": "l1-g-47",
    "title": "だけ — chỉ / giới hạn",
    "formula": "N / Số lượng + だけ",
    "useVi": "Dùng để giới hạn phạm vi ở đúng mức đó (đi được với câu khẳng định).",
    "examples": [
      {
        "jp": "漢字《かんじ》だけ 少《すこ》し 難《むずか》しいです。",
        "vi": "Chỉ có phần Kanji là hơi khó một chút."
      },
      {
        "jp": "ペンだけ 貸《か》してください。",
        "vi": "Chỉ cho tôi mượn cây bút thôi."
      }
    ],
    "dialogueJp": "漢字《かんじ》だけ 少《すこ》し 難《むずか》しいです。",
    "dialogueVi": "Chỉ có phần Kanji là hơi khó một chút.",
    "priority": 3
  },
  {
    "id": "l1-g-48",
    "title": "か — câu hỏi, lựa chọn và bất định",
    "formula": "〜ですか / A か B か / どこか・何か",
    "useVi": "Dùng để đặt câu hỏi, hỏi lựa chọn A hay B hoặc tạo đại từ bất định.",
    "examples": [
      {
        "jp": "コーヒーにしますか、お茶《ちゃ》にしますか。",
        "vi": "Bạn chọn cà phê hay trà?"
      },
      {
        "jp": "週末《しゅうまつ》、どこかへ 行《い》きましたか。",
        "vi": "Cuối tuần bạn có đi đâu không?"
      }
    ],
    "dialogueJp": "コーヒーにしますか、お茶《ちゃ》にしますか。",
    "dialogueVi": "Bạn chọn cà phê hay trà?",
    "priority": 3
  },
  {
    "id": "l1-g-49",
    "title": "Trợ từ ね・よ・よね",
    "formula": "Câu + ね / よ / よね",
    "useVi": "Dùng ね để xác nhận đồng cảm, よ để nhấn thông tin mới và よね để kiểm tra lại.",
    "examples": [
      {
        "jp": "今日《きょう》の 授業《じゅぎょう》は 楽《たの》しいですね。",
        "vi": "Tiết học hôm nay vui nhỉ."
      },
      {
        "jp": "明日《あした》は テストですよね。",
        "vi": "Ngày mai có bài kiểm tra đúng không nhỉ?"
      }
    ],
    "dialogueJp": "今日《きょう》の 授業《じゅぎょう》は 楽《たの》しいですね。",
    "dialogueVi": "Tiết học hôm nay vui nhỉ.",
    "priority": 3
  },
  {
    "id": "l1-g-61",
    "title": "Mẫu đối chiếu 〜は KĐ が、〜は PĐ",
    "formula": "A は [Khẳng định] が、B は [Phủ định]",
    "useVi": "Dùng để đối chiếu hai đối tượng có tính chất hoặc hành động trái ngược nhau.",
    "examples": [
      {
        "jp": "ひらがなは 読《よ》めますが、漢字《かんじ》は まだ 難《むずか》しいです。",
        "vi": "Hiragana thì đọc được nhưng Kanji vẫn còn khó."
      },
      {
        "jp": "平日《へいじつ》は 忙《いそが》しいですが、土曜日《どようび》は 暇《ひま》です。",
        "vi": "Ngày thường thì bận nhưng thứ Bảy thì rảnh."
      }
    ],
    "dialogueJp": "ひらがなは 読《よ》めますが、漢字《かんじ》は まだ 難《むずか》しいです。",
    "dialogueVi": "Hiragana thì đọc được nhưng Kanji vẫn còn khó.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["node-kara"]!,
    COMPARISON_TABLES["kedo-noni-temo"]!,
    COMPARISON_TABLES["tara-ba-to-nara"]!,
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
    COMPARISON_TABLES["omou-iu"]!,
    COMPARISON_TABLES["tai-hoshii"]!,
    COMPARISON_TABLES["tekara-atode-maeni"]!,
    COMPARISON_TABLES["wa-ga"]!,
    COMPARISON_TABLES["ni-de-e"]!,
  ],
  mistakes: LESSON1.mistakes,
  dialogues: [...BASE_DIALOGUES, ...L1_JPD_DIALOGUES],
  listening: LISTENING,
  reading: LESSON1_READINGS[0]!,
  readings: LESSON1_READINGS,
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「今日」の意味は？",
    "options": [
      "hôm qua",
      "hôm nay",
      "ngày mai",
      "tuần này"
    ],
    "answer": 1,
    "explain": "今日 đọc là きょう, nghĩa là hôm nay."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「ことし」はどれですか。",
    "options": [
      "今年",
      "今月",
      "今週",
      "今日"
    ],
    "answer": 0,
    "explain": "ことし = 今年 = năm nay."
  },
  {
    "type": "Điền vào câu",
    "q": "次《つぎ》の ＿＿ は 明日《あした》です。(tiết học)",
    "options": [
      "宿題《しゅくだい》",
      "授業《じゅぎょう》",
      "質問《しつもん》",
      "辞書《じしょ》"
    ],
    "answer": 1,
    "explain": "授業 (じゅぎょう) = tiết học."
  },
  {
    "type": "Phân biệt chữ gần giống",
    "q": "「学生」はどれですか。",
    "options": [
      "がくせい — học sinh",
      "せんせい — thầy cô",
      "がっこう — trường học",
      "きょうしつ — phòng học"
    ],
    "answer": 0,
    "explain": "学生 = がくせい. 先生 có chữ 先 đứng trước 生."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「もう一度お願いします」の意味は？",
    "options": [
      "Cảm ơn cô",
      "Làm ơn nói lại một lần nữa",
      "Em không hiểu",
      "Hẹn gặp ngày mai"
    ],
    "answer": 1,
    "explain": "もう一度 = một lần nữa, お願いします = làm ơn."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「しゅくだい」はどれですか。",
    "options": [
      "質問",
      "試験",
      "宿題",
      "授業"
    ],
    "answer": 2,
    "explain": "しゅくだい = 宿題 = bài tập về nhà."
  },
  {
    "type": "Điền vào câu",
    "q": "学校《がっこう》 ＿＿ 行《い》きます。",
    "options": [
      "を",
      "へ",
      "と",
      "の"
    ],
    "answer": 1,
    "explain": "行く đi với trợ từ へ chỉ hướng: 学校へ行きます."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Mẫu 〜てください: câu nào đúng?",
    "options": [
      "本を読むてください",
      "本を読んでください",
      "本を読みてください",
      "本を読んだください"
    ],
    "answer": 1,
    "explain": "読む → thể て là 読んで, nên: 本を読んでください."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「今週」の意味は？",
    "options": [
      "tháng này",
      "năm nay",
      "tuần này",
      "hôm nay"
    ],
    "answer": 2,
    "explain": "今週 = こんしゅう = tuần này."
  },
  {
    "type": "Điền vào câu",
    "q": "私《わたし》は ＿＿ です。(Tôi là học sinh)",
    "options": [
      "先生《せんせい》",
      "学校《がっこう》",
      "学生《がくせい》",
      "教室《きょうしつ》"
    ],
    "answer": 2,
    "explain": "学生 (がくせい) = học sinh."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Khi vào lớp muộn, bạn nói câu nào với giáo viên?",
    "options": [
      "遅《おく》れて すみません",
      "お疲《つか》れ様《さま》でした",
      "お先《さき》に 帰《かえ》ります",
      "はじめまして"
    ],
    "answer": 0,
    "explain": "遅れてすみません = Em đến muộn, xin lỗi."
  },
  {
    "type": "Trợ từ",
    "q": "「ノート ＿＿ 名前《なまえ》を 書《か》きます。」điền trợ từ nào?",
    "options": [
      "を",
      "に",
      "へ",
      "から"
    ],
    "answer": 1,
    "explain": "Bề mặt viết lên đi với trợ từ に: ノートに書きます."
  },
  {
    "type": "Ngữ pháp",
    "q": "Xin phép ra ngoài đi vệ sinh nói thế nào?",
    "options": [
      "トイレに 行《い》きますか",
      "トイレに 行《い》ってもいいですか",
      "トイレに 行《い》ってください",
      "トイレに 行《い》きませんか"
    ],
    "answer": 1,
    "explain": "Mẫu xin phép là V-てもいいですか."
  },
  {
    "type": "Động từ",
    "q": "「貸《か》します」có nghĩa là gì?",
    "options": [
      "mượn",
      "cho mượn",
      "trả lại",
      "quên"
    ],
    "answer": 1,
    "explain": "貸す là cho mượn, còn 借りる là mượn."
  },
  {
    "type": "Tính từ",
    "q": "Trong các từ sau, từ nào là tính từ đuôi な?",
    "options": [
      "難《むずか》しい",
      "楽《たの》しい",
      "静《しず》か",
      "安《やす》い"
    ],
    "answer": 2,
    "explain": "静か là tính từ đuôi な (静かな教室)."
  }
],
});
