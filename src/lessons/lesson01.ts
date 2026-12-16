import { DIALOGUES as BASE_DIALOGUES, LISTENING, LESSON1, type Dialogue, type LessonContent } from "../data";
import { DIALOGUES as JPD_DIALOGUES } from "../jpd-data/dialogue-data";
import { LESSON1_READINGS } from "../lesson1-readings";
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
        "vi": "Hàng tuần, mỗi tuần / Hàng tuần",
        "ex": "毎週《まいしゅう》、テストが あります。",
        "exVi": "Mỗi tuần đều có bài kiểm tra.",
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
        "vi": "Nhà ăn, quán ăn bình dân / Nhà ăn",
        "ex": "学校《がっこう》の 食堂《しょくどう》で 昼《ひる》ご飯《はん》を 食《た》べます。",
        "exVi": "Tôi ăn trưa ở nhà ăn của trường.",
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
        "ex": "遅れてすみません",
        "exVi": "Nói với giáo viên khi vào lớp muộn.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-1",
        "jp": "質問があります",
        "reading": "しつもんがあります",
        "vi": "em có câu hỏi",
        "ex": "質問があります",
        "exVi": "Nói với giáo viên ở lớp khi muốn hỏi.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-2",
        "jp": "トイレに行ってもいいですか",
        "reading": "トイレにいってもいいですか",
        "vi": "em đi vệ sinh được không",
        "ex": "トイレに行ってもいいですか",
        "exVi": "Xin phép giáo viên trong lớp.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-3",
        "jp": "宿題を忘れました",
        "reading": "しゅくだいをわすれました",
        "vi": "em quên bài tập",
        "ex": "宿題を忘れました",
        "exVi": "Báo với giáo viên khi quên bài.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-4",
        "jp": "どういう意味ですか",
        "reading": "どういういみですか",
        "vi": "nghĩa là gì",
        "ex": "どういう意味ですか",
        "exVi": "Hỏi giáo viên hoặc bạn về nghĩa của từ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-5",
        "jp": "日本語で何と言いますか",
        "reading": "にほんごでなんといいますか",
        "vi": "tiếng Nhật nói thế nào",
        "ex": "日本語で何と言いますか",
        "exVi": "Hỏi giáo viên cách nói một từ bằng tiếng Nhật.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-6",
        "jp": "ちょっと待ってください",
        "reading": "ちょっとまってください",
        "vi": "đợi em một chút",
        "ex": "ちょっと待ってください",
        "exVi": "Nói với giáo viên hoặc bạn khi cần thêm thời gian.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-7",
        "jp": "お疲れ様でした",
        "reading": "おつかれさまでした",
        "vi": "cảm ơn thầy/cô đã vất vả",
        "ex": "お疲れ様でした",
        "exVi": "Nói với giáo viên khi tan học.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-8",
        "jp": "もう一度言ってください",
        "reading": "もういちどいってください",
        "vi": "nói lại một lần nữa giúp em",
        "ex": "もう一度言ってください",
        "exVi": "Nhờ giáo viên nói lại ở lớp.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-9",
        "jp": "ゆっくり話してください",
        "reading": "ゆっくりはなしてください",
        "vi": "nói chậm giúp em",
        "ex": "ゆっくり話してください",
        "exVi": "Nhờ giáo viên hoặc bạn nói chậm.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-10",
        "jp": "書いてください",
        "reading": "かいてください",
        "vi": "viết ra giúp em",
        "ex": "書いてください",
        "exVi": "Nhờ giáo viên viết lên bảng hoặc giấy.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-11",
        "jp": "見せてください",
        "reading": "みせてください",
        "vi": "cho em xem với",
        "ex": "見せてください",
        "exVi": "Nhờ giáo viên hoặc bạn cho xem tài liệu.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-12",
        "jp": "貸してください",
        "reading": "かしてください",
        "vi": "cho em mượn với",
        "ex": "貸してください",
        "exVi": "Nói với bạn khi muốn mượn đồ dùng học tập.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-13",
        "jp": "忘れました",
        "reading": "わすれました",
        "vi": "em quên rồi",
        "ex": "忘れました",
        "exVi": "Báo với giáo viên hoặc bạn khi quên đồ/bài.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-14",
        "jp": "分かりました",
        "reading": "わかりました",
        "vi": "em hiểu rồi",
        "ex": "分かりました",
        "exVi": "Trả lời giáo viên sau khi đã hiểu.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-15",
        "jp": "大丈夫です",
        "reading": "だいじょうぶです",
        "vi": "em không sao / được ạ",
        "ex": "大丈夫です",
        "exVi": "Trả lời giáo viên hoặc bạn để nói mình ổn.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-16",
        "jp": "すみません、聞こえません",
        "reading": "すみません、きこえません",
        "vi": "xin lỗi, em nghe không rõ",
        "ex": "すみません、聞こえません",
        "exVi": "Nói với giáo viên khi không nghe rõ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-emergency-17",
        "jp": "明日、休みます",
        "reading": "あした、やすみます",
        "vi": "ngày mai em nghỉ",
        "ex": "明日、休みます",
        "exVi": "Báo với giáo viên về việc nghỉ học ngày mai.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Cứu nguy",
        "layer": "core"
      },
      {
        "id": "l1-hear-irasshaimase",
        "jp": "いらっしゃいませ",
        "reading": "いらっしゃいませ",
        "vi": "xin kính chào quý khách",
        "ex": "いらっしゃいませ。",
        "exVi": "Câu người khác nói với mình khi đón khách.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Nghe hiểu",
        "layer": "core"
      },
      {
        "id": "l1-hear-shoushou",
        "jp": "少々お待ちください",
        "reading": "しょうしょうおまちください",
        "vi": "xin vui lòng đợi một chút",
        "ex": "少々お待ちください。",
        "exVi": "Câu người khác nói với mình khi nhờ chờ.",
        "category": "Câu nói ngắn hay dùng",
        "label": "Nghe hiểu",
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
        "vi": "À, ờ…",
        "ex": "あのう、すみません。",
        "exVi": "À ờ, xin lỗi cho em hỏi...",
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
        "ex": "お国《くに》は どちらですか。",
        "exVi": "Bạn đến từ nước nào?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w6",
        "jp": "あのう、すみません。",
        "reading": "あのう、すみません。",
        "vi": "À, xin lỗi cho tôi hỏi…",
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
        "id": "jpd-vocab-w15",
        "jp": "注文をお願いします",
        "reading": "ちゅうもんをおねがいします",
        "vi": "Cho tôi gọi món",
        "ex": "食堂《しょくどう》で 注文《ちゅうもん》を お願《ねが》いします。",
        "exVi": "Cho em gọi món ở nhà ăn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "jpd-vocab-w17",
        "jp": "こちらへどうぞ",
        "reading": "こちらへどうぞ",
        "vi": "Xin mời đi lối này",
        "ex": "新《あたら》しい 学生《がくせい》は こちらへ どうぞ。",
        "exVi": "Mời học sinh mới đi lối này.",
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
        "ex": "イタリア。",
        "exVi": "Ý",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w70",
        "jp": "オーストラリア",
        "reading": "オーストラリア",
        "vi": "Úc",
        "ex": "オーストラリア。",
        "exVi": "Úc",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w72",
        "jp": "タイ",
        "reading": "タイ",
        "vi": "Thái Lan",
        "ex": "タイ。",
        "exVi": "Thái Lan",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w74",
        "jp": "ロシア",
        "reading": "ロシア",
        "vi": "Nga",
        "ex": "ロシア。",
        "exVi": "Nga",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w75",
        "jp": "ブラジル",
        "reading": "ブラジル",
        "vi": "Brazil",
        "ex": "ブラジル。",
        "exVi": "Brazil",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w77",
        "jp": "ドイツ",
        "reading": "ドイツ",
        "vi": "Đức",
        "ex": "ドイツ。",
        "exVi": "Đức",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w78",
        "jp": "フランス",
        "reading": "フランス",
        "vi": "Pháp",
        "ex": "フランス。",
        "exVi": "Pháp",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w79",
        "jp": "スイス",
        "reading": "スイス",
        "vi": "Thụy Sĩ",
        "ex": "スイス。",
        "exVi": "Thụy Sĩ",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w82",
        "jp": "英語",
        "reading": "えいご",
        "vi": "Tiếng Anh",
        "ex": "英語。",
        "exVi": "Tiếng Anh",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w83",
        "jp": "インド",
        "reading": "インド",
        "vi": "Ấn Độ",
        "ex": "インド。",
        "exVi": "Ấn Độ",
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
        "ex": "北海道。",
        "exVi": "Tỉnh/Đảo Hokkaido",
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
        "ex": "仕事。",
        "exVi": "Công việc, nghề nghiệp",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w110",
        "jp": "教師",
        "reading": "きょうし",
        "vi": "Giáo viên",
        "ex": "教師。",
        "exVi": "Giáo viên",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w111",
        "jp": "会社員",
        "reading": "かいしゃいん",
        "vi": "Nhân viên công ty",
        "ex": "会社員。",
        "exVi": "Nhân viên công ty",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w113",
        "jp": "店員",
        "reading": "てんいん",
        "vi": "Nhân viên bán hàng",
        "ex": "店員。",
        "exVi": "Nhân viên bán hàng",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w114",
        "jp": "アルバイト",
        "reading": "アルバイト",
        "vi": "Việc làm thêm",
        "ex": "アルバイト。",
        "exVi": "Việc làm thêm",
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
        "ex": "昼。",
        "exVi": "Buổi trưa",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w126",
        "jp": "週末",
        "reading": "しゅうまつ",
        "vi": "Cuối tuần (trong phần 話読聞書)",
        "ex": "週末。",
        "exVi": "Cuối tuần (trong phần 話読聞書)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w127",
        "jp": "夜",
        "reading": "よる",
        "vi": "Buổi tối, ban đêm",
        "ex": "夜。",
        "exVi": "Buổi tối, ban đêm",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w128",
        "jp": "1年",
        "reading": "いちねん",
        "vi": "1 năm; năm thứ nhất",
        "ex": "1年。",
        "exVi": "1 năm; năm thứ nhất",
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
        "ex": "誕生日。",
        "exVi": "Sinh nhật",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w136",
        "jp": "〜月",
        "reading": "〜がつ",
        "vi": "Tháng ~",
        "ex": "〜月。",
        "exVi": "Tháng ~",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w137",
        "jp": "〜日",
        "reading": "〜にち／〜か",
        "vi": "Ngày ~ / ~ ngày",
        "ex": "〜日。",
        "exVi": "Ngày ~ / ~ ngày",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w138",
        "jp": "〜時",
        "reading": "〜じ",
        "vi": "~ giờ",
        "ex": "〜時。",
        "exVi": "~ giờ",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w139",
        "jp": "〜分",
        "reading": "〜ふん／〜ぷん",
        "vi": "~ phút",
        "ex": "〜分。",
        "exVi": "~ phút",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w140",
        "jp": "〜時半",
        "reading": "〜じはん",
        "vi": "~ giờ rưỡi (30 phút)",
        "ex": "〜時半。",
        "exVi": "~ giờ rưỡi (30 phút)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w141",
        "jp": "〜曜日",
        "reading": "〜ようび",
        "vi": "Thứ ~",
        "ex": "〜曜日。",
        "exVi": "Thứ ~",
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
        "ex": "春。",
        "exVi": "Mùa xuân",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w149",
        "jp": "夏",
        "reading": "なつ",
        "vi": "Mùa hè (mùa hạ)",
        "ex": "夏。",
        "exVi": "Mùa hè (mùa hạ)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w150",
        "jp": "秋",
        "reading": "あき",
        "vi": "Mùa thu",
        "ex": "秋。",
        "exVi": "Mùa thu",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w151",
        "jp": "冬",
        "reading": "ふゆ",
        "vi": "Mùa đông",
        "ex": "冬。",
        "exVi": "Mùa đông",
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
        "ex": "〜階。",
        "exVi": "Tầng ~",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w155",
        "jp": "〜円",
        "reading": "〜えん",
        "vi": "~ Yên (đơn vị tiền Nhật)",
        "ex": "〜円。",
        "exVi": "~ Yên (đơn vị tiền Nhật)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w156",
        "jp": "〜つ",
        "reading": "〜つ",
        "vi": "~ cái",
        "ex": "〜つ。",
        "exVi": "~ cái",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w157",
        "jp": "いくつ",
        "reading": "いくつ",
        "vi": "Mấy cái",
        "ex": "いくつ。",
        "exVi": "Mấy cái",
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
        "ex": "いくら。",
        "exVi": "Bao nhiêu tiền",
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
        "ex": "インフォメーション。",
        "exVi": "Quầy thông tin",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w169",
        "jp": "ATM",
        "reading": "ATM",
        "vi": "Máy rút tiền tự động",
        "ex": "ATM。",
        "exVi": "Máy rút tiền tự động",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w170",
        "jp": "喫煙所",
        "reading": "きつえんじょ",
        "vi": "Chỗ hút thuốc",
        "ex": "喫煙所。",
        "exVi": "Chỗ hút thuốc",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w172",
        "jp": "レジ",
        "reading": "レジ",
        "vi": "Quầy thu ngân, chỗ tính tiền",
        "ex": "レジ。",
        "exVi": "Quầy thu ngân, chỗ tính tiền",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w173",
        "jp": "地下",
        "reading": "ちか",
        "vi": "Tầng hầm, dưới lòng đất",
        "ex": "地下。",
        "exVi": "Tầng hầm, dưới lòng đất",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w174",
        "jp": "銀行",
        "reading": "ぎんこう",
        "vi": "Ngân hàng",
        "ex": "銀行。",
        "exVi": "Ngân hàng",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w176",
        "jp": "公園",
        "reading": "こうえん",
        "vi": "Công viên",
        "ex": "公園。",
        "exVi": "Công viên",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w178",
        "jp": "病院",
        "reading": "びょういん",
        "vi": "Bệnh viện",
        "ex": "病院。",
        "exVi": "Bệnh viện",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w179",
        "jp": "会社",
        "reading": "かいしゃ",
        "vi": "Công ty",
        "ex": "会社。",
        "exVi": "Công ty",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w180",
        "jp": "郵便局",
        "reading": "ゆうびんきょく",
        "vi": "Bưu điện",
        "ex": "郵便局。",
        "exVi": "Bưu điện",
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
        "ex": "喫茶店。",
        "exVi": "Quán trà, quán cà-phê",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w188",
        "jp": "スーパー",
        "reading": "スーパー",
        "vi": "Siêu thị",
        "ex": "スーパー。",
        "exVi": "Siêu thị",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w189",
        "jp": "100円ショップ",
        "reading": "ひゃくえんショップ",
        "vi": "Cửa hàng đồng giá 100 yên",
        "ex": "100円ショップ。",
        "exVi": "Cửa hàng đồng giá 100 yên",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w190",
        "jp": "レストラン",
        "reading": "レストラン",
        "vi": "Nhà hàng",
        "ex": "レストラン。",
        "exVi": "Nhà hàng",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w192",
        "jp": "居酒屋",
        "reading": "いざかや",
        "vi": "Quán nhậu kiểu Nhật",
        "ex": "居酒屋。",
        "exVi": "Quán nhậu kiểu Nhật",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w193",
        "jp": "カフェ",
        "reading": "カフェ",
        "vi": "Quán cà-phê hiện đại",
        "ex": "カフェ。",
        "exVi": "Quán cà-phê hiện đại",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w194",
        "jp": "ファストフード",
        "reading": "ファストフード",
        "vi": "Quán ăn nhanh / Đồ ăn nhanh",
        "ex": "ファストフード。",
        "exVi": "Quán ăn nhanh / Đồ ăn nhanh",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w195",
        "jp": "〜屋（例：本屋）",
        "reading": "〜や（れい：ほんや）",
        "vi": "Cửa hàng ~ (ví dụ: hiệu sách)",
        "ex": "〜屋（例：本屋）。",
        "exVi": "Cửa hàng ~ (ví dụ: hiệu sách)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w196",
        "jp": "コンビニ",
        "reading": "コンビニ",
        "vi": "Cửa hàng tiện lợi (24/7)",
        "ex": "コンビニ。",
        "exVi": "Cửa hàng tiện lợi (24/7)",
        "category": "Danh từ",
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
        "ex": "エスカレーター。",
        "exVi": "Cầu thang cuốn",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w201",
        "jp": "エレベーター",
        "reading": "エレベーター",
        "vi": "Thang máy",
        "ex": "エレベーター。",
        "exVi": "Thang máy",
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
        "ex": "バス。",
        "exVi": "Xe buýt",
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
        "ex": "海。",
        "exVi": "Biển",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w253",
        "jp": "桜",
        "reading": "さくら",
        "vi": "Hoa anh đào",
        "ex": "桜。",
        "exVi": "Hoa anh đào",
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
        "ex": "油。",
        "exVi": "Dầu ăn",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w280",
        "jp": "カレー",
        "reading": "カレー",
        "vi": "Món cà-ri",
        "ex": "カレー。",
        "exVi": "Món cà-ri",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w281",
        "jp": "ケーキ",
        "reading": "ケーキ",
        "vi": "Bánh ngọt",
        "ex": "ケーキ。",
        "exVi": "Bánh ngọt",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w282",
        "jp": "スープ",
        "reading": "スープ",
        "vi": "Món súp, canh",
        "ex": "スープ。",
        "exVi": "Món súp, canh",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w283",
        "jp": "米",
        "reading": "こめ",
        "vi": "Gạo (chưa nấu)",
        "ex": "米。",
        "exVi": "Gạo (chưa nấu)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w284",
        "jp": "とんかつ",
        "reading": "とんかつ",
        "vi": "Món thịt lợn tẩm bột chiên xù",
        "ex": "とんかつ。",
        "exVi": "Món thịt lợn tẩm bột chiên xù",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w285",
        "jp": "卵",
        "reading": "たまご",
        "vi": "Trứng",
        "ex": "卵。",
        "exVi": "Trứng",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w286",
        "jp": "ハンバーグ",
        "reading": "ハンバーグ",
        "vi": "Món thịt băm viên áp chảo",
        "ex": "ハンバーグ。",
        "exVi": "Món thịt băm viên áp chảo",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w287",
        "jp": "パン",
        "reading": "パン",
        "vi": "Bánh mì",
        "ex": "パン。",
        "exVi": "Bánh mì",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w288",
        "jp": "ご飯",
        "reading": "ごはん",
        "vi": "Cơm (nói chung, đặt trong bát)",
        "ex": "ご飯。",
        "exVi": "Cơm (nói chung, đặt trong bát)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w290",
        "jp": "魚",
        "reading": "さかな",
        "vi": "Cá",
        "ex": "魚。",
        "exVi": "Cá",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w291",
        "jp": "肉",
        "reading": "にく",
        "vi": "Thịt (nói chung) / Thịt",
        "ex": "肉。",
        "exVi": "Thịt (nói chung) / Thịt",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w292",
        "jp": "牛肉",
        "reading": "ぎゅうにく",
        "vi": "Thịt bò",
        "ex": "牛肉。",
        "exVi": "Thịt bò",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w293",
        "jp": "鶏肉",
        "reading": "とりにく",
        "vi": "Thịt gà",
        "ex": "鶏肉。",
        "exVi": "Thịt gà",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w294",
        "jp": "豚肉",
        "reading": "ぶたにく",
        "vi": "Thịt lợn (thịt heo)",
        "ex": "豚肉。",
        "exVi": "Thịt lợn (thịt heo)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w295",
        "jp": "野菜",
        "reading": "やさい",
        "vi": "Rau củ",
        "ex": "野菜。",
        "exVi": "Rau củ",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w296",
        "jp": "イチゴ",
        "reading": "イチゴ",
        "vi": "Quả dâu tây",
        "ex": "イチゴ。",
        "exVi": "Quả dâu tây",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w297",
        "jp": "リンゴ",
        "reading": "リンゴ",
        "vi": "Quả táo",
        "ex": "リンゴ。",
        "exVi": "Quả táo",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w298",
        "jp": "果物",
        "reading": "くだもの",
        "vi": "Hoa quả, trái cây",
        "ex": "果物。",
        "exVi": "Hoa quả, trái cây",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w299",
        "jp": "サラダ",
        "reading": "サラダ",
        "vi": "Món sa-lát (salad)",
        "ex": "サラダ。",
        "exVi": "Món sa-lát (salad)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w300",
        "jp": "チーズ",
        "reading": "チーズ",
        "vi": "Pho-mát (phô mai)",
        "ex": "チーズ。",
        "exVi": "Pho-mát (phô mai)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w301",
        "jp": "（お）すし",
        "reading": "（お）すし",
        "vi": "Món sushi",
        "ex": "（お）すし。",
        "exVi": "Món sushi",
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
        "ex": "ジュース。",
        "exVi": "Nước hoa quả, nước ngọt",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w319",
        "jp": "コーヒー",
        "reading": "コーヒー",
        "vi": "Cà-phê",
        "ex": "コーヒー。",
        "exVi": "Cà-phê",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w320",
        "jp": "紅茶",
        "reading": "こうちゃ",
        "vi": "Trà đen (hồng trà)",
        "ex": "紅茶。",
        "exVi": "Trà đen (hồng trà)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w322",
        "jp": "ビール",
        "reading": "ビール",
        "vi": "Bia",
        "ex": "ビール。",
        "exVi": "Bia",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w323",
        "jp": "ワイン",
        "reading": "ワイン",
        "vi": "Rượu vang",
        "ex": "ワイン。",
        "exVi": "Rượu vang",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w324",
        "jp": "牛乳",
        "reading": "ぎゅうにゅう",
        "vi": "Sữa bò",
        "ex": "牛乳。",
        "exVi": "Sữa bò",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w325",
        "jp": "（お）酒",
        "reading": "（お）さけ",
        "vi": "Rượu, rượu sake Nhật",
        "ex": "（お）酒。",
        "exVi": "Rượu, rượu sake Nhật",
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
        "ex": "メニュー。",
        "exVi": "Thực đơn",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w328",
        "jp": "朝ご飯",
        "reading": "あさごはん",
        "vi": "Bữa sáng, cơm sáng",
        "ex": "朝ご飯。",
        "exVi": "Bữa sáng, cơm sáng",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w330",
        "jp": "晩ご飯",
        "reading": "ばんごはん",
        "vi": "Bữa tối, cơm tối",
        "ex": "晩ご飯。",
        "exVi": "Bữa tối, cơm tối",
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
        "ex": "うち。",
        "exVi": "Nhà (nơi ấm cúng của mình / gia đình)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w335",
        "jp": "テレビ",
        "reading": "テレビ",
        "vi": "Ti-vi",
        "ex": "テレビ。",
        "exVi": "Ti-vi",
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
        "ex": "カメラ。",
        "exVi": "Máy ảnh",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w359",
        "jp": "トイレットペーパー",
        "reading": "トイレットペーパー",
        "vi": "Giấy vệ sinh",
        "ex": "トイレットペーパー。",
        "exVi": "Giấy vệ sinh",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w360",
        "jp": "携帯電話",
        "reading": "けいたいでんわ",
        "vi": "Điện thoại di động",
        "ex": "携帯電話。",
        "exVi": "Điện thoại di động",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w362",
        "jp": "電子辞書",
        "reading": "でんしじしょ",
        "vi": "Từ điển điện tử (kim từ điển)",
        "ex": "電子辞書。",
        "exVi": "Từ điển điện tử (kim từ điển)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w364",
        "jp": "パソコン",
        "reading": "パソコン",
        "vi": "Máy tính cá nhân (laptop/PC)",
        "ex": "パソコン。",
        "exVi": "Máy tính cá nhân (laptop/PC)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w368",
        "jp": "財布",
        "reading": "さいふ",
        "vi": "Cái ví",
        "ex": "財布。",
        "exVi": "Cái ví",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w369",
        "jp": "インターネット",
        "reading": "インターネット",
        "vi": "Mạng Internet",
        "ex": "インターネット。",
        "exVi": "Mạng Internet",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w370",
        "jp": "新聞",
        "reading": "しんぶん",
        "vi": "Tờ báo",
        "ex": "新聞。",
        "exVi": "Tờ báo",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w373",
        "jp": "写真",
        "reading": "しゃしん",
        "vi": "Bức ảnh",
        "ex": "写真。",
        "exVi": "Bức ảnh",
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
        "ex": "ズボン。",
        "exVi": "Quần dài",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w378",
        "jp": "靴",
        "reading": "くつ",
        "vi": "Giày",
        "ex": "靴。",
        "exVi": "Giày",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w379",
        "jp": "Tシャツ",
        "reading": "ティーシャツ",
        "vi": "Áo phông, áo thun",
        "ex": "Tシャツ。",
        "exVi": "Áo phông, áo thun",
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
        "ex": "サッカー。",
        "exVi": "Bóng đá",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w441",
        "jp": "読書",
        "reading": "どくしょ",
        "vi": "Đọc sách",
        "ex": "読書。",
        "exVi": "Đọc sách",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w442",
        "jp": "テニス",
        "reading": "テニス",
        "vi": "Quần vợt (tennis)",
        "ex": "テニス。",
        "exVi": "Quần vợt (tennis)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w444",
        "jp": "水泳",
        "reading": "すいえい",
        "vi": "Bơi, bơi lội",
        "ex": "水泳。",
        "exVi": "Bơi, bơi lội",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w445",
        "jp": "スキー",
        "reading": "スキー",
        "vi": "Trượt tuyết",
        "ex": "スキー。",
        "exVi": "Trượt tuyết",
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
        "ex": "ゴールデンウィーク。",
        "exVi": "Tuần lễ Vàng (cuối tháng 4 – đầu tháng 5)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w476",
        "jp": "花火",
        "reading": "はなび",
        "vi": "Pháo hoa",
        "ex": "花火。",
        "exVi": "Pháo hoa",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w477",
        "jp": "（お）花見",
        "reading": "（お）はなみ",
        "vi": "Ngắm hoa anh đào",
        "ex": "（お）花見。",
        "exVi": "Ngắm hoa anh đào",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w478",
        "jp": "休み",
        "reading": "やすみ",
        "vi": "Giờ nghỉ, ngày nghỉ, kỳ nghỉ",
        "ex": "休み。",
        "exVi": "Giờ nghỉ, ngày nghỉ, kỳ nghỉ",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w479",
        "jp": "ホームステイ",
        "reading": "ホームステイ",
        "vi": "Trọ tại nhà người bản xứ (homestay)",
        "ex": "ホームステイ。",
        "exVi": "Trọ tại nhà người bản xứ (homestay)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w480",
        "jp": "夏休み",
        "reading": "なつやすみ",
        "vi": "Kỳ nghỉ hè",
        "ex": "夏休み。",
        "exVi": "Kỳ nghỉ hè",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w481",
        "jp": "（お）祭り",
        "reading": "（お）まつり",
        "vi": "Lễ hội truyền thống",
        "ex": "（お）祭り。",
        "exVi": "Lễ hội truyền thống",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w482",
        "jp": "スケジュール",
        "reading": "スケジュール",
        "vi": "Lịch trình, kế hoạch",
        "ex": "スケジュール。",
        "exVi": "Lịch trình, kế hoạch",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w483",
        "jp": "パーティー",
        "reading": "パーティー",
        "vi": "Bữa tiệc",
        "ex": "パーティー。",
        "exVi": "Bữa tiệc",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w484",
        "jp": "バーベキュー",
        "reading": "バーベキュー",
        "vi": "Tiệc thịt nướng ngoài trời (BBQ)",
        "ex": "バーベキュー。",
        "exVi": "Tiệc thịt nướng ngoài trời (BBQ)",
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
        "ex": "いつ。",
        "exVi": "Bao giờ, khi nào",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w658",
        "jp": "どちら",
        "reading": "どちら",
        "vi": "Nào, ở đâu (lịch sự) / Cái nào, phía nào (trong 2 thứ)",
        "ex": "どちら。",
        "exVi": "Nào, ở đâu (lịch sự) / Cái nào, phía nào (trong 2 thứ)",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w659",
        "jp": "何",
        "reading": "なん",
        "vi": "Gì, cái gì / Cái gì",
        "ex": "何。",
        "exVi": "Gì, cái gì / Cái gì",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w660",
        "jp": "誰",
        "reading": "だれ",
        "vi": "Ai",
        "ex": "誰。",
        "exVi": "Ai",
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
        "ex": "何も。",
        "exVi": "Không cái gì cả",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "jpd-vocab-w668",
        "jp": "どこ（へ）も",
        "reading": "どこ（へ）も",
        "vi": "Không đi đâu cả",
        "ex": "どこ（へ）も。",
        "exVi": "Không đi đâu cả",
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
        "ex": "じゃ。",
        "exVi": "Thế thì, vậy thì",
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
    "dialogueVi": "Em là học sinh."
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
    "dialogueVi": "Tiết học tiếp theo là vào ngày mai."
  },
  {
    "id": "g-tekudasai",
    "title": "〜てください",
    "formula": "V-て + ください",
    "useVi": "Dùng để nhờ hoặc yêu cầu người khác làm một việc lịch sự.",
    "examples": [
      {
        "jp": "本《ほん》を 読《よ》んでください。",
        "vi": "Hãy đọc sách."
      },
      {
        "jp": "ゆっくり 話《はな》してください。",
        "vi": "Cô nói chậm giúp em."
      }
    ],
    "dialogueJp": "本《ほん》を 読《よ》んでください。",
    "dialogueVi": "Hãy đọc sách."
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
    "dialogueVi": "Chúng ta cùng đọc sách nhé."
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
    "dialogueVi": "Tôi là người Việt Nam."
  },
  {
    "id": "l1-g-06",
    "title": "Động từ thể ます (4 dạng)",
    "formula": "V-ます / V-ません / V-ました / V-ませんでした",
    "useVi": "Dùng để chia động từ theo thì hiện tại–tương lai và quá khứ lịch sự.",
    "examples": [
      {
        "jp": "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。",
        "vi": "Sáng nào tôi cũng dậy lúc 7 giờ."
      },
      {
        "jp": "昨日《きのう》、図書館《としょかん》へ 行《い》きませんでした。",
        "vi": "Hôm qua tôi đã không đi thư viện."
      }
    ],
    "dialogueJp": "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。",
    "dialogueVi": "Sáng nào tôi cũng dậy lúc 7 giờ."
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
    "dialogueVi": "Phòng học lúc nãy đã yên tĩnh."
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
    "dialogueVi": "Anh Tanaka đang ở thư viện."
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
    "dialogueVi": "Sáng nào tôi cũng viết Kanji vào vở."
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
    "dialogueVi": "8 giờ tôi vào lớp học."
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
    "dialogueVi": "Tôi làm bài tập ở thư viện."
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
    "dialogueVi": "Giờ học từ 9 giờ đến 3 giờ."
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
    "dialogueVi": "Trong cặp có sách, vở và nhiều đồ khác."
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
    "dialogueVi": "Linh là học sinh phải không?"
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
    "dialogueVi": "Đây là sách gì? — Là từ điển tiếng Nhật."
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
    "dialogueVi": "Bạn đi nhà ăn cùng ai?"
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
    "dialogueVi": "Một tuần có 2 lần kiểm tra."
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
    "dialogueVi": "Cây bút này bao nhiêu tiền? — 100 yên."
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
    "dialogueVi": "Một tuần tôi đến thư viện 3 lần."
  },
  {
    "id": "l1-g-20",
    "title": "Bảng chia 5 thể động từ cơ bản",
    "formula": "V-ます / V-て / V-る / V-ない / V-た",
    "useVi": "Dùng để tổng hợp 5 dạng nền tảng khi ghép mẫu câu N5–N4.",
    "examples": [
      {
        "jp": "毎日《まいにち》 漢字《かんじ》を 書《か》いて 覚《おぼ》えます。",
        "vi": "Mỗi ngày tôi viết để nhớ Kanji."
      },
      {
        "jp": "忘《わす》れないうちに ノートに 書《か》いたほうがいいです。",
        "vi": "Nên viết vào vở trước khi quên."
      }
    ],
    "dialogueJp": "毎日《まいにち》 漢字《かんじ》を 書《か》いて 覚《おぼ》えます。",
    "dialogueVi": "Mỗi ngày tôi viết để nhớ Kanji."
  },
  {
    "id": "l1-g-21",
    "title": "Vai trò trợ từ gắn với mỗi danh từ",
    "formula": "[Chủ thể は] [Thời điểm に] [Nơi で] [Vật を] V",
    "useVi": "Dùng để sắp xếp nhiều danh từ trong một câu bằng trợ từ phù hợp.",
    "examples": [
      {
        "jp": "私《わたし》は 朝《あさ》 食堂《しょくどう》で 友達《ともだち》と パンを 食《た》べます。",
        "vi": "Buổi sáng tôi ăn bánh mì với bạn ở nhà ăn."
      },
      {
        "jp": "午後《ごご》、教室《きょうしつ》で 先生《せんせい》に 質問《しつもん》しました。",
        "vi": "Buổi chiều tôi đã hỏi cô giáo ở lớp."
      }
    ],
    "dialogueJp": "私《わたし》は 朝《あさ》 食堂《しょくどう》で 友達《ともだち》と パンを 食《た》べます。",
    "dialogueVi": "Buổi sáng tôi ăn bánh mì với bạn ở nhà ăn."
  },
  {
    "id": "l1-g-22",
    "title": "Tổng quan vai trò 20 trợ từ cơ bản",
    "formula": "Danh từ + Trợ từ (は・が・を・に・で・へ・と・から・まで)",
    "useVi": "Dùng để nhận diện nhanh chức năng của từng trợ từ trong câu.",
    "examples": [
      {
        "jp": "電車《でんしゃ》で 学校《がっこう》へ 来《き》ました。",
        "vi": "Tôi đến trường bằng tàu điện."
      },
      {
        "jp": "友達《ともだち》から 辞書《じしょ》を 借《か》りました。",
        "vi": "Tôi đã mượn từ điển từ bạn."
      }
    ],
    "dialogueJp": "電車《でんしゃ》で 学校《がっこう》へ 来《き》ました。",
    "dialogueVi": "Tôi đến trường bằng tàu điện."
  },
  {
    "id": "l1-g-23",
    "title": "Cách chọn đúng trợ từ qua câu hỏi",
    "formula": "Làm gì (を)? Ở đâu (で)? Tới đâu (へ/に)?",
    "useVi": "Dùng để xác định trợ từ đúng dựa vào ý nghĩa của danh từ trước động từ.",
    "examples": [
      {
        "jp": "図書館《としょかん》で 静《しず》かに 本《ほん》を 読《よ》みます。",
        "vi": "Tôi đọc sách yên tĩnh ở thư viện."
      },
      {
        "jp": "駅《えき》の 前《まえ》で 友達《ともだち》に 会《あ》いました。",
        "vi": "Tôi đã gặp bạn ở trước nhà ga."
      }
    ],
    "dialogueJp": "図書館《としょかん》で 静《しず》かに 本《ほん》を 読《よ》みます。",
    "dialogueVi": "Tôi đọc sách yên tĩnh ở thư viện."
  },
  {
    "id": "l1-g-24",
    "title": "Trợ từ đi theo vai trò nghĩa của danh từ",
    "formula": "Nơi tồn tại (に) vs Nơi hành động (で)",
    "useVi": "Dùng để phân biệt rõ danh từ chỉ nơi tồn tại với nơi diễn ra hành động.",
    "examples": [
      {
        "jp": "教室《きょうしつ》に 机《つくえ》と 椅子《いす》が あります。",
        "vi": "Trong lớp học có bàn và ghế."
      },
      {
        "jp": "教室《きょうしつ》で 日本語《にほんご》を 練習《れんしゅう》します。",
        "vi": "Tôi luyện tập tiếng Nhật trong lớp học."
      }
    ],
    "dialogueJp": "教室《きょうしつ》に 机《つくえ》と 椅子《いす》が あります。",
    "dialogueVi": "Trong lớp học có bàn và ghế."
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
    "dialogueVi": "Tôi là học sinh của trường tiếng Nhật."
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
    "dialogueVi": "Trên bàn có quyển từ điển."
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
    "dialogueVi": "Minh cũng là người Việt Nam."
  },
  {
    "id": "l1-g-28",
    "title": "Phân biệt は và が trong ngữ cảnh",
    "formula": "N₁ は 〜 (đã biết) / N₂ が 〜 (mới, nhấn mạnh)",
    "useVi": "Dùng để phân biệt thông tin cũ làm chủ đề (は) với thông tin mới (が).",
    "examples": [
      {
        "jp": "田中《たなか》先生《せんせい》は 優《やさ》しいです。",
        "vi": "Cô Tanaka rất hiền."
      },
      {
        "jp": "あ、田中《たなか》先生《せんせい》が 来《き》ましたよ。",
        "vi": "A, cô Tanaka đến rồi kìa."
      }
    ],
    "dialogueJp": "田中《たなか》先生《せんせい》は 優《やさ》しいです。",
    "dialogueVi": "Cô Tanaka rất hiền."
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
    "dialogueVi": "Mỗi tối tôi viết Kanji vào vở."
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
    "dialogueVi": "Trong sân có cây hoa anh đào."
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
    "dialogueVi": "Tôi làm bài kiểm tra bằng bút chì."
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
    "dialogueVi": "Sau giờ học tôi đi thư viện cùng bạn."
  },
  {
    "id": "l1-g-33",
    "title": "Đối chiếu に・で・へ chỉ nơi chốn",
    "formula": "Ở đâu (に tồn tại) · Làm gì ở đâu (で) · Đi đâu (へ)",
    "useVi": "Dùng để tránh nhầm lẫn giữa địa điểm đứng yên và địa điểm xảy ra hành động.",
    "examples": [
      {
        "jp": "駅《えき》の 前《まえ》に 銀行《ぎんこう》が あります。",
        "vi": "Trước nhà ga có ngân hàng."
      },
      {
        "jp": "食堂《しょくどう》で 昼《ひる》ご飯《はん》を 食《た》べます。",
        "vi": "Tôi ăn trưa ở nhà ăn."
      }
    ],
    "dialogueJp": "駅《えき》の 前《まえ》に 銀行《ぎんこう》が あります。",
    "dialogueVi": "Trước nhà ga có ngân hàng."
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
    "dialogueVi": "Tiết học bắt đầu lúc 9 giờ."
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
    "dialogueVi": "Trường học từ thứ Hai đến thứ Sáu."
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
    "dialogueVi": "Một tháng có 2 lần kiểm tra."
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
    "dialogueVi": "Đi bộ đến ga mất khoảng 10 phút."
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
    "dialogueVi": "Tôi ăn trưa cùng bạn."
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
    "dialogueVi": "Tôi tình cờ gặp cô Tanaka ở ga."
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
    "dialogueVi": "Tôi đã nhận sách tiếng Nhật từ bạn."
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
    "dialogueVi": "Tôi đã tặng bút cho bạn."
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
    "dialogueVi": "Tôi đi đến trường bằng xe buýt."
  },
  {
    "id": "l1-g-43",
    "title": "から và で — hai cách nêu lý do",
    "formula": "[Câu] から、〜 / [Danh từ] で、〜",
    "useVi": "Dùng から sau một mệnh đề đầy đủ và で sau một danh từ chỉ nguyên nhân.",
    "examples": [
      {
        "jp": "熱《ねつ》が ありますから、今日《きょう》は 休《やす》みます。",
        "vi": "Vì bị sốt nên hôm nay em xin nghỉ."
      },
      {
        "jp": "風邪《かぜ》で 学校《がっこう》を 休《やす》みました。",
        "vi": "Tôi đã nghỉ học vì cảm cúm."
      }
    ],
    "dialogueJp": "熱《ねつ》が ありますから、今日《きょう》は 休《やす》みます。",
    "dialogueVi": "Vì bị sốt nên hôm nay em xin nghỉ."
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
    "dialogueVi": "Đây là quyển vở của tôi."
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
    "dialogueVi": "Trong hộp bút có bút và tẩy (chỉ hai thứ đó)."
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
    "dialogueVi": "Kanji khó hơn Hiragana."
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
    "dialogueVi": "Chỉ có phần Kanji là hơi khó một chút."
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
    "dialogueVi": "Bạn chọn cà phê hay trà?"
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
    "dialogueVi": "Tiết học hôm nay vui nhỉ."
  },
  {
    "id": "l1-g-50",
    "title": "Nối vế câu bằng が và から",
    "formula": "[Vế 1] が、[Vế 2] / [Vế 1] から、[Vế 2]",
    "useVi": "Dùng が để nối hai vế tương phản ('nhưng') và から để nối nguyên nhân ('vì').",
    "examples": [
      {
        "jp": "宿題《しゅくだい》は 多《おお》いですが、簡単《かんたん》です。",
        "vi": "Bài tập nhiều nhưng mà dễ."
      },
      {
        "jp": "時間《じかん》が ありませんから、急《いそ》ぎましょう。",
        "vi": "Vì không có thời gian nên chúng ta nhanh lên nhé."
      }
    ],
    "dialogueJp": "宿題《しゅくだい》は 多《おお》いですが、簡単《かんたん》です。",
    "dialogueVi": "Bài tập nhiều nhưng mà dễ."
  },
  {
    "id": "l1-g-51",
    "title": "Sửa lỗi hay nhầm với を・に・へ",
    "formula": "会う (に) · 乗る (に) · 行く (へ/に)",
    "useVi": "Dùng để ghi nhớ đúng trợ từ cho các động từ dễ đặt nhầm thành を.",
    "examples": [
      {
        "jp": "図書館《としょかん》で 友達《ともだち》に 会《あ》いました。",
        "vi": "Tôi đã gặp bạn ở thư viện."
      },
      {
        "jp": "毎朝《まいあさ》 八時《はちじ》の バスに 乗《の》ります。",
        "vi": "Mỗi sáng tôi lên chuyến xe buýt 8 giờ."
      }
    ],
    "dialogueJp": "図書館《としょかん》で 友達《ともだち》に 会《あ》いました。",
    "dialogueVi": "Tôi đã gặp bạn ở thư viện."
  },
  {
    "id": "l1-g-52",
    "title": "Học động từ theo khung trợ từ",
    "formula": "[Ai と] [Nơi で] [Ai に] [Vật を] V",
    "useVi": "Dùng để ghép câu đúng tự nhiên dựa theo khung vai trò của từng động từ.",
    "examples": [
      {
        "jp": "友達《ともだち》と 食堂《しょくどう》で 先生《せんせい》に 会《あ》いました。",
        "vi": "Tôi cùng bạn gặp cô giáo ở nhà ăn."
      },
      {
        "jp": "先生《せんせい》に 日本語《にほんご》で メールを 書《か》きました。",
        "vi": "Tôi đã viết email cho cô giáo bằng tiếng Nhật."
      }
    ],
    "dialogueJp": "友達《ともだち》と 食堂《しょくどう》で 先生《せんせい》に 会《あ》いました。",
    "dialogueVi": "Tôi cùng bạn gặp cô giáo ở nhà ăn."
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
    "dialogueVi": "Khi rảnh rỗi tôi đi thư viện."
  },
  {
    "id": "l1-g-54",
    "title": "Thì của câu có とき",
    "formula": "[Vế phụ] とき、[Vế chính (quyết định thì)]",
    "useVi": "Dùng để xác định thì hiện tại hay quá khứ của toàn câu nằm ở động từ cuối câu.",
    "examples": [
      {
        "jp": "暇《ひま》な とき、映画《えいが》を 見《み》ます。",
        "vi": "Lúc rảnh tôi thường xem phim."
      },
      {
        "jp": "暇《ひま》な とき、映画《えいが》を 見《み》ました。",
        "vi": "Lúc rảnh vừa rồi tôi đã xem phim."
      }
    ],
    "dialogueJp": "暇《ひま》な とき、映画《えいが》を 見《み》ます。",
    "dialogueVi": "Lúc rảnh tôi thường xem phim."
  },
  {
    "id": "l1-g-55",
    "title": "Phân biệt V-る とき và V-た とき",
    "formula": "V-る とき (chưa/đang) vs V-た とき (đã xong rồi)",
    "useVi": "Dùng V-る とき trước lúc hành động xảy ra và V-た とき sau khi hành động đã hoàn tất.",
    "examples": [
      {
        "jp": "日本《にほん》へ 行《い》く とき、辞書《じしょ》を 買《か》いました。",
        "vi": "Lúc chuẩn bị đi Nhật tôi đã mua từ điển."
      },
      {
        "jp": "日本《にほん》へ 来《き》た とき、学校《がっこう》に 入《はい》りました。",
        "vi": "Khi đến Nhật xong tôi đã vào trường học."
      }
    ],
    "dialogueJp": "日本《にほん》へ 行《い》く とき、辞書《じしょ》を 買《か》いました。",
    "dialogueVi": "Lúc chuẩn bị đi Nhật tôi đã mua từ điển."
  },
  {
    "id": "l1-g-56",
    "title": "Động từ trạng thái & V-ている với とき",
    "formula": "V-た とき (trạng thái) / V-ている とき (đang làm)",
    "useVi": "Dùng V-ている とき cho lúc đang làm việc gì và V-た とき cho trạng thái đã phát sinh.",
    "examples": [
      {
        "jp": "勉強《べんきょう》して いる とき、友達《ともだち》が 来《き》ました。",
        "vi": "Lúc tôi đang học thì bạn đến."
      },
      {
        "jp": "眠《ねむ》くなった とき、冷《つめ》たい 水《みず》を 飲《の》みます。",
        "vi": "Khi buồn ngủ tôi uống nước lạnh."
      }
    ],
    "dialogueJp": "勉強《べんきょう》して いる とき、友達《ともだち》が 来《き》ました。",
    "dialogueVi": "Lúc tôi đang học thì bạn đến."
  },
  {
    "id": "l1-g-57",
    "title": "Tính từ và Danh từ kết hợp với とき",
    "formula": "いA + とき / なA な + とき / N の + とき",
    "useVi": "Dùng để miêu tả hoàn cảnh, độ tuổi hoặc thời tiết gắn với とき.",
    "examples": [
      {
        "jp": "二十歳《はたち》の とき、日本《にほん》へ 来《き》ました。",
        "vi": "Hồi 20 tuổi tôi đã sang Nhật."
      },
      {
        "jp": "雨《あめ》の とき、バスで 学校《がっこう》へ 行《い》きます。",
        "vi": "Lúc trời mưa tôi đi học bằng xe buýt."
      }
    ],
    "dialogueJp": "二十歳《はたち》の とき、日本《にほん》へ 来《き》ました。",
    "dialogueVi": "Hồi 20 tuổi tôi đã sang Nhật."
  },
  {
    "id": "l1-g-58",
    "title": "Các trợ từ đi sau とき (とき・ときに・ときは)",
    "formula": "〜とき、/ 〜ときに / 〜ときは",
    "useVi": "Dùng ときに nhấn đúng thời điểm và ときは làm chủ đề hoặc nêu điều kiện chung.",
    "examples": [
      {
        "jp": "駅《えき》に 着《つ》いた ときに、電話《でんわ》が 鳴《な》りました。",
        "vi": "Đúng lúc tới ga thì điện thoại reo."
      },
      {
        "jp": "分《わ》からない ときは ゆっくり 聞《き》いてください。",
        "vi": "Những lúc không hiểu thì cứ hỏi từ từ."
      }
    ],
    "dialogueJp": "駅《えき》に 着《つ》いた ときに、電話《でんわ》が 鳴《な》りました。",
    "dialogueVi": "Đúng lúc tới ga thì điện thoại reo."
  },
  {
    "id": "l1-g-59",
    "title": "Mẫu hỏi cách xử lý: 〜とき、どうしますか",
    "formula": "〜とき、どう しますか",
    "useVi": "Dùng để hỏi người khác xử lý thế nào trong một tình huống cụ thể.",
    "examples": [
      {
        "jp": "漢字《かんじ》が 読《よ》めない とき、どう しますか。",
        "vi": "Khi không đọc được Kanji bạn làm thế nào?"
      },
      {
        "jp": "道《みち》が 分《わ》からない とき、地図《ちず》を 見《み》ます。",
        "vi": "Khi không biết đường tôi xem bản đồ."
      }
    ],
    "dialogueJp": "漢字《かんじ》が 読《よ》めない とき、どう しますか。",
    "dialogueVi": "Khi không đọc được Kanji bạn làm thế nào?"
  },
  {
    "id": "l1-g-60",
    "title": "Lưu ý chia đúng trước とき",
    "formula": "✗ です・ます とき → ✓ 普通形・な・の とき",
    "useVi": "Dùng để tránh đưa thể lịch sự です/ます vào ngay trước danh từ とき.",
    "examples": [
      {
        "jp": "高校《こうこう》の とき、日本語《にほんご》を 習《なら》いました。",
        "vi": "Hồi cấp 3 tôi đã học tiếng Nhật."
      },
      {
        "jp": "静《しず》かな とき、よく 集中《しゅうちゅう》できます。",
        "vi": "Khi yên tĩnh thì tôi tập trung rất tốt."
      }
    ],
    "dialogueJp": "高校《こうこう》の とき、日本語《にほんご》を 習《なら》いました。",
    "dialogueVi": "Hồi cấp 3 tôi đã học tiếng Nhật."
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
    "dialogueVi": "Hiragana thì đọc được nhưng Kanji vẫn còn khó."
  },
  {
    "id": "l1-g-62",
    "title": "Cách chuyển trợ từ sang は khi đối chiếu",
    "formula": "を・が → は / へ・に・で・と → へは・には・では・とは",
    "useVi": "Dùng để giữ trợ từ cần thiết (へ/に/で/と) trước は khi đối chiếu.",
    "examples": [
      {
        "jp": "学校《がっこう》へは 行《い》きますが、図書館《としょかん》へは 行《い》きません。",
        "vi": "Đến trường thì có đi nhưng đến thư viện thì không."
      },
      {
        "jp": "友達《ともだち》とは 話《はな》しますが、先生《せんせい》とは まだ 話《はな》しません。",
        "vi": "Với bạn thì nói chuyện nhưng với thầy thì chưa."
      }
    ],
    "dialogueJp": "学校《がっこう》へは 行《い》きますが、図書館《としょかん》へは 行《い》きません。",
    "dialogueVi": "Đến trường thì có đi nhưng đến thư viện thì không."
  },
  {
    "id": "l1-g-63",
    "title": "Đối chiếu với động từ thích / năng lực (が → は)",
    "formula": "N₁ は 好きですが、N₂ は 好きじゃありません",
    "useVi": "Dùng để thay が bằng は khi đối chiếu hai sở thích hoặc khả năng.",
    "examples": [
      {
        "jp": "英語《えいご》は 話《はな》せますが、日本語《にほんご》は まだ 上手《じょうず》じゃありません。",
        "vi": "Tiếng Anh thì nói được nhưng tiếng Nhật chưa giỏi."
      },
      {
        "jp": "お茶《ちゃ》は 飲《の》みますが、コーヒーは 飲《の》みません。",
        "vi": "Trà thì tôi uống nhưng cà phê thì không."
      }
    ],
    "dialogueJp": "英語《えいご》は 話《はな》せますが、日本語《にほんご》は まだ 上手《じょうず》じゃありません。",
    "dialogueVi": "Tiếng Anh thì nói được nhưng tiếng Nhật chưa giỏi."
  },
  {
    "id": "l1-g-64",
    "title": "Đối chiếu dùng Tính từ い và Tính từ な",
    "formula": "A は いA-いですが、B は いA-くないです",
    "useVi": "Dùng để so sánh đối lập tính chất giữa hai môn học, nơi chốn hay ngày.",
    "examples": [
      {
        "jp": "昨日《きのう》は 寒《さむ》かったですが、今日《きょう》は 寒《さむ》くないです。",
        "vi": "Hôm qua thì lạnh nhưng hôm nay không lạnh."
      },
      {
        "jp": "この 部屋《へや》は 静《しず》かですが、隣《となり》の 部屋《へや》は にぎやかです。",
        "vi": "Phòng này yên tĩnh nhưng phòng bên cạnh ồn ào."
      }
    ],
    "dialogueJp": "昨日《きのう》は 寒《さむ》かったですが、今日《きょう》は 寒《さむ》くないです。",
    "dialogueVi": "Hôm qua thì lạnh nhưng hôm nay không lạnh."
  },
  {
    "id": "l1-g-65",
    "title": "Dùng đối chiếu để trả lời câu hỏi có nhiều vế",
    "formula": "A は 〜ますが、B は 〜ません",
    "useVi": "Dùng để trả lời lịch sự khi phần nào làm được và phần nào chưa.",
    "examples": [
      {
        "jp": "宿題《しゅくだい》は 全部《ぜんぶ》 しましたか。— 漢字《かんじ》は しましたが、作文《さくぶん》は まだです。",
        "vi": "Làm hết bài tập chưa? — Kanji thì làm rồi, bài viết thì chưa."
      },
      {
        "jp": "肉《にく》と 魚《さかな》を 食《た》べますか。— 肉《にく》は 食《た》べますが、魚《さかな》は 食《た》べません。",
        "vi": "Bạn ăn thịt và cá không? — Thịt thì ăn nhưng cá thì không."
      }
    ],
    "dialogueJp": "宿題《しゅくだい》は 全部《ぜんぶ》 しましたか。— 漢字《かんじ》は しましたが、作文《さくぶん》は まだです。",
    "dialogueVi": "Làm hết bài tập chưa? — Kanji thì làm rồi, bài viết thì chưa."
  },
  {
    "id": "l1-g-66",
    "title": "Đối chiếu thân mật với けど",
    "formula": "A は [Thể thường] けど、B は [Thể thường PĐ]",
    "useVi": "Dùng けど thay cho が khi nói chuyện thân mật với bạn cùng lớp.",
    "examples": [
      {
        "jp": "この 本《ほん》は 読《よ》むけど、あの 本《ほん》は 読《よ》まない。",
        "vi": "Cuốn sách này thì đọc nhưng cuốn kia thì không đọc."
      },
      {
        "jp": "日本語《にほんご》は 難《むずか》しいけど、とても 面白《おもしろ》い。",
        "vi": "Tiếng Nhật khó nhưng mà rất thú vị."
      }
    ],
    "dialogueJp": "この 本《ほん》は 読《よ》むけど、あの 本《ほん》は 読《よ》まない。",
    "dialogueVi": "Cuốn sách này thì đọc nhưng cuốn kia thì không đọc."
  },
  {
    "id": "l1-g-67",
    "title": "Kết hợp とき và mẫu đối chiếu",
    "formula": "〜ときは 〜が、〜ときは 〜ない",
    "useVi": "Dùng để đối chiếu hai thói quen tại hai thời điểm khác nhau.",
    "examples": [
      {
        "jp": "暇《ひま》な ときは 本《ほん》を 読《よ》みますが、忙《いそが》しい ときは 読《よ》みません。",
        "vi": "Lúc rảnh thì đọc sách còn lúc bận thì không."
      },
      {
        "jp": "一人の ときは 料理《りょうり》しませんが、友達《ともだち》が 来《く》る ときは 作《つく》ります。",
        "vi": "Lúc một mình không nấu nhưng khi bạn đến thì có nấu."
      }
    ],
    "dialogueJp": "暇《ひま》な ときは 本《ほん》を 読《よ》みますが、忙《いそが》しい ときは 読《よ》みません。",
    "dialogueVi": "Lúc rảnh thì đọc sách còn lúc bận thì không."
  },
  {
    "id": "l1-g-68",
    "title": "Tránh lỗi giữ nguyên を・が trước は đối chiếu",
    "formula": "✗ をは / ✗ がは → ✓ は",
    "useVi": "Dùng để sửa lỗi gắn thêm は trực tiếp sau を hoặc が.",
    "examples": [
      {
        "jp": "魚《さかな》は 食《た》べますが、肉《にく》は 食《た》べません。",
        "vi": "Cá thì ăn nhưng thịt thì không ăn."
      },
      {
        "jp": "先生《せんせい》には 聞《き》きましたが、友達《ともだち》には 聞《き》きませんでした。",
        "vi": "Đã hỏi cô giáo rồi nhưng chưa hỏi bạn."
      }
    ],
    "dialogueJp": "魚《さかな》は 食《た》べますが、肉《にく》は 食《た》べません。",
    "dialogueVi": "Cá thì ăn nhưng thịt thì không ăn."
  },
  {
    "id": "l1-g-69",
    "title": "Thể lịch sự (ていねい形) và Thể thông thường (ふつう形)",
    "formula": "ます/です ⇄ ふつう形 (る・ない・た・かった・だ)",
    "useVi": "Dùng để chuyển đổi giữa cách nói trang trọng với giáo viên và thân mật với bạn.",
    "examples": [
      {
        "jp": "先生《せんせい》、明日《あした》 学校《がっこう》へ 行《い》きますか。",
        "vi": "Thầy ơi, ngày mai thầy có đến trường không ạ?"
      },
      {
        "jp": "ねえ、明日《あした》 学校《がっこう》へ 行《い》く？",
        "vi": "Này, ngày mai cậu có đi học không?"
      }
    ],
    "dialogueJp": "先生《せんせい》、明日《あした》 学校《がっこう》へ 行《い》きますか。",
    "dialogueVi": "Thầy ơi, ngày mai thầy có đến trường không ạ?"
  },
  {
    "id": "l1-g-70",
    "title": "Động từ ở thể thông thường",
    "formula": "V-る / V-ない / V-た / V-なかった",
    "useVi": "Dùng để chia động từ sang 4 dạng ngắn khi nói chuyện với bạn bè hoặc ghép ngữ pháp.",
    "examples": [
      {
        "jp": "昨日《きのう》、図書館《としょかん》で 勉強《べんきょう》した。",
        "vi": "Hôm qua tớ đã học ở thư viện."
      },
      {
        "jp": "今日《きょう》は ノートを 持《も》って 来《こ》なかった。",
        "vi": "Hôm nay tớ không mang vở đến rồi."
      }
    ],
    "dialogueJp": "昨日《きのう》、図書館《としょかん》で 勉強《べんきょう》した。",
    "dialogueVi": "Hôm qua tớ đã học ở thư viện."
  },
  {
    "id": "l1-g-71",
    "title": "Tính từ い ở thể thông thường",
    "formula": "いA / いA-くない / いA-かった / いA-くなかった",
    "useVi": "Dùng để nói tính chất bằng tính từ đuôi い không kèm です.",
    "examples": [
      {
        "jp": "この 試験《しけん》、ぜんぜん 難《むずか》しくない。",
        "vi": "Bài kiểm tra này chẳng khó chút nào."
      },
      {
        "jp": "昨日《きのう》の 授業《じゅぎょう》は とても 楽《たの》しかった。",
        "vi": "Tiết học hôm qua vui lắm."
      }
    ],
    "dialogueJp": "この 試験《しけん》、ぜんぜん 難《むずか》しくない。",
    "dialogueVi": "Bài kiểm tra này chẳng khó chút nào."
  },
  {
    "id": "l1-g-72",
    "title": "Tính từ な và Danh từ ở thể thông thường",
    "formula": "なA・N (だ) / じゃない / だった / じゃなかった",
    "useVi": "Dùng chung quy tắc chia cho danh từ và tính từ đuôi な (bỏ です).",
    "examples": [
      {
        "jp": "今日《きょう》は テスト じゃないよ。",
        "vi": "Hôm nay không phải ngày thi đâu."
      },
      {
        "jp": "先週《せんしゅう》は とても 忙《いそが》しかったけど、今日《きょう》は 暇《ひま》だ。",
        "vi": "Tuần trước bận lắm nhưng hôm nay rảnh rồi."
      }
    ],
    "dialogueJp": "今日《きょう》は テスト じゃないよ。",
    "dialogueVi": "Hôm nay không phải ngày thi đâu."
  },
  {
    "id": "l1-g-73",
    "title": "Câu hỏi & trả lời thân mật",
    "formula": "Câu thể thường？ → うん / ううん",
    "useVi": "Dùng để hỏi bạn bè bằng cách lên giọng cuối câu (bỏ か) và đáp bằng うん/ううん.",
    "examples": [
      {
        "jp": "宿題《しゅくだい》、もう 終《お》わった？ — うん、終《お》わった。",
        "vi": "Làm xong bài tập chưa? — Ừ, xong rồi."
      },
      {
        "jp": "明日《あした》 暇《ひま》？ — ううん、ちょっと 忙《いそが》しい。",
        "vi": "Mai rảnh không? — Không, tớ hơi bận chút."
      }
    ],
    "dialogueJp": "宿題《しゅくだい》、もう 終《お》わった？ — うん、終《お》わった。",
    "dialogueVi": "Làm xong bài tập chưa? — Ừ, xong rồi."
  },
  {
    "id": "l1-g-74",
    "title": "Các dạng rút gọn trong hội thoại thông thường",
    "formula": "V-て (nhờ) · V-てる (đang) · V-てない (chưa)",
    "useVi": "Dùng trong giao tiếp thân thiết giữa bạn cùng lớp hằng ngày.",
    "examples": [
      {
        "jp": "ちょっと 待《ま》って。今《いま》 ノートを 探《さが》してる。",
        "vi": "Đợi chút nhé. Tớ đang tìm quyển vở."
      },
      {
        "jp": "まだ 昼《ひる》ご飯《はん》を 食《た》べてない。",
        "vi": "Tớ vẫn chưa ăn cơm trưa."
      }
    ],
    "dialogueJp": "ちょっと 待《ま》って。今《いま》 ノートを 探《さが》してる。",
    "dialogueVi": "Đợi chút nhé. Tớ đang tìm quyển vở."
  },
  {
    "id": "l1-g-75",
    "title": "Các câu đáp thân mật hay dùng ở lớp",
    "formula": "うん / ううん / わかった / ごめん / いいね",
    "useVi": "Dùng để phản hồi tự nhiên với bạn bè thay cho dạng lịch sự.",
    "examples": [
      {
        "jp": "一緒《いっしょ》に 図書館《としょかん》へ 行《い》かない？ — うん、いいね。",
        "vi": "Đi thư viện cùng không? — Ừ, hay đấy."
      },
      {
        "jp": "ペンを 忘《わす》れちゃった。ごめん！",
        "vi": "Tớ quên bút mất rồi. Xin lỗi nhé!"
      }
    ],
    "dialogueJp": "一緒《いっしょ》に 図書館《としょかん》へ 行《い》かない？ — うん、いいね。",
    "dialogueVi": "Đi thư viện cùng không? — Ừ, hay đấy."
  },
  {
    "id": "l1-g-76",
    "title": "Tránh lỗi thêm だ sau Tính từ い",
    "formula": "✗ おいしいだ → ✓ おいしい",
    "useVi": "Dùng để nhớ tính từ đuôi い không bao giờ thêm だ ở cuối câu.",
    "examples": [
      {
        "jp": "食堂《しょくどう》の カレー、とても おいしい。",
        "vi": "Cà ri ở nhà ăn ngon lắm."
      },
      {
        "jp": "テストは 難《むずか》しい？ — ううん、簡単《かんたん》だよ。",
        "vi": "Bài thi khó không? — Không, dễ lắm."
      }
    ],
    "dialogueJp": "食堂《しょくどう》の カレー、とても おいしい。",
    "dialogueVi": "Cà ri ở nhà ăn ngon lắm."
  },
  {
    "id": "l1-g-77",
    "title": "Xin phép làm gì: 〜てもいいですか",
    "formula": "V-て + もいいですか",
    "useVi": "Dùng để xin phép giáo viên hoặc bạn bè thực hiện một việc.",
    "examples": [
      {
        "jp": "ここで 質問《しつもん》してもいいですか。",
        "vi": "Em hỏi ở đây được không ạ?"
      },
      {
        "jp": "トイレに 行《い》ってもいいですか。",
        "vi": "Em đi vệ sinh được không ạ?"
      }
    ],
    "dialogueJp": "ここで 質問《しつもん》してもいいですか。",
    "dialogueVi": "Em hỏi ở đây được không ạ?"
  },
  {
    "id": "l1-g-78",
    "title": "Bắt buộc phải làm: 〜なければなりません",
    "formula": "V-ない (bỏ い) + ければなりません",
    "useVi": "Dùng để nói quy định hoặc việc bắt buộc phải làm ở trường.",
    "examples": [
      {
        "jp": "毎日《まいにち》、宿題《しゅくだい》を しなければなりません。",
        "vi": "Mỗi ngày đều phải làm bài tập về nhà."
      },
      {
        "jp": "明日《あした》は 八時《はちじ》に 学校《がっこう》へ 行《い》かなければなりません。",
        "vi": "Ngày mai phải đến trường lúc 8 giờ."
      }
    ],
    "dialogueJp": "毎日《まいにち》、宿題《しゅくだい》を しなければなりません。",
    "dialogueVi": "Mỗi ngày đều phải làm bài tập về nhà."
  },
  {
    "id": "l1-g-79",
    "title": "Lời khuyên nên làm: 〜たほうがいいです",
    "formula": "V-た + ほうがいいです",
    "useVi": "Dùng để khuyên bạn bè hoặc nhắc mình nên làm việc gì tốt hơn.",
    "examples": [
      {
        "jp": "毎日《まいにち》 少《すこ》しずつ 復習《ふくしゅう》したほうがいいです。",
        "vi": "Mỗi ngày nên ôn bài một chút."
      },
      {
        "jp": "分《わ》からない ときは 先生《せんせい》に 相談《そうだん》したほうがいいです。",
        "vi": "Khi không hiểu thì nên hỏi ý kiến cô giáo."
      }
    ],
    "dialogueJp": "毎日《まいにち》 少《すこ》しずつ 復習《ふくしゅう》したほうがいいです。",
    "dialogueVi": "Mỗi ngày nên ôn bài một chút."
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
    "dialogueVi": "Xin đừng nói chuyện trong giờ học."
  },
  {
    "id": "l1-g-81",
    "title": "Sau khi làm gì: 〜てから",
    "formula": "V₁-て + から、V₂",
    "useVi": "Dùng để diễn tả hành động V₂ diễn ra sau khi V₁ hoàn thành.",
    "examples": [
      {
        "jp": "宿題《しゅくだい》を してから、休《やす》みます。",
        "vi": "Làm xong bài tập rồi tôi mới nghỉ."
      },
      {
        "jp": "よく 復習《ふくしゅう》してから、寝《ね》ます。",
        "vi": "Ôn bài kỹ rồi tôi mới đi ngủ."
      }
    ],
    "dialogueJp": "宿題《しゅくだい》を してから、休《やす》みます。",
    "dialogueVi": "Làm xong bài tập rồi tôi mới nghỉ."
  }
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
