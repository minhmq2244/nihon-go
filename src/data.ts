// Nội dung Bài 1 · Trường học — làm lại theo phương án đã duyệt:
// 45 từ lõi theo 5 nhóm + 3 tính từ giữ lại + 10 động từ nằm ngay trong từ vựng.
// Mọi ví dụ, hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này.
//
// Cách viết furigana trong câu: chữ kanji theo sau là 《cách đọc》, ví dụ:
// "学校《がっこう》へ 行《い》きます" — hàm parseFuri ở furi.ts sẽ tách ra.

export type Lesson1Layer = "core" | "n4" | "reference";

export interface VocabItem {
  id: string;
  jp: string;
  reading: string;
  vi: string;
  ex: string;
  exVi: string;
  layer?: Lesson1Layer;
  pos?: "noun" | "adjective" | "adverb" | "phrase" | "verb";
  category?: "Danh từ" | "Tính từ" | "Trạng từ" | "Câu nói ngắn hay dùng";
  adjectiveType?: "い" | "な";
  isReview?: boolean;
  label?: string;
  futureLesson?: string;
  /** "verb" khi từ dùng như động từ 〜します; "noun" khi chỉ là danh từ. */
  kind?: "verb" | "noun";
  /** Dạng gốc khi mục là động từ (vd. 遅刻 → 遅刻します). */
  base?: string;
  masu?: string;
  te?: string;
  /** Ghi chú ngắn: dạng danh từ của cùng từ, hoặc cách dùng. */
  note?: string;
  /** Đánh dấu từ mở rộng mới bổ sung theo cảnh thật. */
  isExpanded?: boolean;
}

export interface VocabGroup {
  id: string;
  title: string;
  items: VocabItem[];
}

export const VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "chao-hoi",
    title: "Chào hỏi",
    items: [
      { id: "v-ohayou", jp: "おはようございます", reading: "おはようございます", vi: "chào buổi sáng (lịch sự)", ex: "先生《せんせい》、おはようございます。", exVi: "Em chào cô ạ." },
      { id: "v-konnichiwa", jp: "こんにちは", reading: "こんにちは", vi: "xin chào (ban ngày)", ex: "こんにちは、リンです。", exVi: "Xin chào, em là Linh." },
      { id: "v-konbanwa", jp: "こんばんは", reading: "こんばんは", vi: "chào buổi tối", ex: "こんばんは、先生《せんせい》。", exVi: "Em chào cô buổi tối ạ." },
      { id: "v-arigatou", jp: "ありがとうございます", reading: "ありがとうございます", vi: "cảm ơn (lịch sự)", ex: "ありがとうございます、先生《せんせい》。", exVi: "Em cảm ơn cô ạ." },
      { id: "v-sumimasen", jp: "すみません", reading: "すみません", vi: "xin lỗi / cho em hỏi", ex: "すみません、もう一度《いちど》お願《ねが》いします。", exVi: "Xin lỗi cô, cô nói lại một lần nữa giúp em." },
      { id: "v-hai", jp: "はい", reading: "はい", vi: "vâng / dạ", ex: "はい、分《わ》かります。", exVi: "Vâng, em hiểu ạ." },
      { id: "v-iie", jp: "いいえ", reading: "いいえ", vi: "không (phủ định lịch sự)", ex: "いいえ、難《むずか》しくないです。", exVi: "Không, không khó đâu." },
      { id: "v-sayounara", jp: "さようなら", reading: "さようなら", vi: "tạm biệt", ex: "先生《せんせい》、さようなら。", exVi: "Em chào cô, em về ạ." },
    ],
  },
  {
    id: "phong-hoc",
    title: "Người và nơi ở trường",
    items: [
      { id: "v-gakkou", jp: "学校", reading: "がっこう", vi: "trường học", ex: "学校《がっこう》へ 行《い》きます。", exVi: "Tôi đi đến trường." },
      { id: "v-sensei", jp: "先生", reading: "せんせい", vi: "thầy / cô giáo", ex: "田中《たなか》先生《せんせい》は 教室《きょうしつ》です。", exVi: "Cô Tanaka đang ở trong lớp học." },
      { id: "v-gakusei", jp: "学生", reading: "がくせい", vi: "học sinh / sinh viên", ex: "私《わたし》は 学生《がくせい》です。", exVi: "Em là học sinh." },
      { id: "v-tomodachi", jp: "友達", reading: "ともだち", vi: "bạn bè", ex: "友達《ともだち》と 話《はな》します。", exVi: "Tôi nói chuyện với bạn." },
      { id: "v-kyoushitsu", jp: "教室", reading: "きょうしつ", vi: "phòng học / lớp học", ex: "教室《きょうしつ》は 静《しず》かです。", exVi: "Lớp học yên tĩnh." },
      { id: "v-tsukue", jp: "机", reading: "つくえ", vi: "bàn học", ex: "机《つくえ》は 教室《きょうしつ》です。", exVi: "Bàn học ở trong lớp." },
      { id: "v-isu", jp: "椅子", reading: "いす", vi: "ghế", ex: "椅子《いす》は ここです。", exVi: "Ghế ở đây." },
      { id: "v-kokuban", jp: "黒板", reading: "こくばん", vi: "bảng đen", ex: "先生《せんせい》は 黒板《こくばん》に 書《か》きます。", exVi: "Cô giáo viết lên bảng." },
      { id: "v-mado", jp: "窓", reading: "まど", vi: "cửa sổ", ex: "窓《まど》を 見《み》てください。", exVi: "Hãy nhìn ra cửa sổ." },
      { id: "v-doa", jp: "ドア", reading: "ドア", vi: "cửa ra vào", ex: "ドアは あそこです。", exVi: "Cửa ở đằng kia." },
    ],
  },
  {
    id: "gio-hoc",
    title: "Giờ học và tài liệu",
    items: [
      { id: "v-jugyou", jp: "授業", reading: "じゅぎょう", vi: "giờ học / tiết học", ex: "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。", exVi: "Tiết học tiếp theo là vào ngày mai." },
      { id: "v-shukudai", jp: "宿題", reading: "しゅくだい", vi: "bài tập về nhà", ex: "今日《きょう》の 宿題《しゅくだい》は 簡単《かんたん》です。", exVi: "Bài tập về nhà hôm nay dễ." },
      { id: "v-shiken", jp: "試験", reading: "しけん", vi: "bài kiểm tra / kỳ thi", ex: "試験《しけん》は 今週《こんしゅう》です。", exVi: "Bài kiểm tra là tuần này." },
      { id: "v-shitsumon", jp: "質問", reading: "しつもん", vi: "câu hỏi", ex: "質問《しつもん》、どうぞ。", exVi: "Mời em hỏi." },
      { id: "v-hon", jp: "本", reading: "ほん", vi: "sách", ex: "本《ほん》を 読《よ》んでください。", exVi: "Hãy đọc sách." },
      { id: "v-note", jp: "ノート", reading: "ノート", vi: "vở ghi", ex: "ノートに 書《か》きます。", exVi: "Tôi viết vào vở." },
      { id: "v-pen", jp: "ペン", reading: "ペン", vi: "bút", ex: "ペンで 書《か》きます。", exVi: "Tôi viết bằng bút." },
      { id: "v-enpitsu", jp: "鉛筆", reading: "えんぴつ", vi: "bút chì", ex: "これは 鉛筆《えんぴつ》です。", exVi: "Đây là bút chì." },
      { id: "v-jisho", jp: "辞書", reading: "じしょ", vi: "từ điển", ex: "辞書《じしょ》を 見《み》ます。", exVi: "Tôi tra từ điển." },
      { id: "v-kyoukasho", jp: "教科書", reading: "きょうかしょ", vi: "sách giáo khoa", ex: "教科書《きょうかしょ》を 読《よ》みます。", exVi: "Tôi đọc sách giáo khoa." },
    ],
  },
  {
    id: "hoi-lai",
    title: "Hỏi lại và xin phép",
    items: [
      { id: "v-wakarimasu", jp: "分かります", reading: "わかります", vi: "hiểu / biết", ex: "はい、分《わ》かります。", exVi: "Vâng, em hiểu." },
      { id: "v-wakarimasen", jp: "分かりません", reading: "わかりません", vi: "không hiểu", ex: "すみません、分《わ》かりません。", exVi: "Xin lỗi cô, em không hiểu." },
      { id: "v-mouichido", jp: "もう一度", reading: "もういちど", vi: "một lần nữa", ex: "もう一度《いちど》お願《ねが》いします。", exVi: "Cô nói lại một lần nữa giúp em." },
      { id: "v-yukkuri", jp: "ゆっくり", reading: "ゆっくり", vi: "chậm rãi / từ từ", ex: "ゆっくり 話《はな》してください。", exVi: "Cô nói chậm giúp em." },
      { id: "v-onegaishimasu", jp: "お願いします", reading: "おねがいします", vi: "làm ơn / nhờ bạn", ex: "もう一度《いちど》、お願《ねが》いします。", exVi: "Làm ơn nói lại một lần nữa." },
      { id: "v-daijoubu", jp: "大丈夫", reading: "だいじょうぶ", vi: "ổn / không sao", ex: "大丈夫《だいじょうぶ》です。簡単《かんたん》です。", exVi: "Không sao đâu. Dễ mà." },
      { id: "v-iidesu", jp: "いいです", reading: "いいです", vi: "được / tốt", ex: "はい、いいですよ。", exVi: "Ừ, được chứ." },
      { id: "v-douzo", jp: "どうぞ", reading: "どうぞ", vi: "xin mời", ex: "質問《しつもん》、どうぞ。", exVi: "Mời em đặt câu hỏi." },
    ],
  },
  {
    id: "thoi-gian",
    title: "Thời gian cơ bản",
    items: [
      { id: "v-kyou", jp: "今日", reading: "きょう", vi: "hôm nay", ex: "今日《きょう》は 授業《じゅぎょう》です。", exVi: "Hôm nay có giờ học." },
      { id: "v-ashita", jp: "明日", reading: "あした", vi: "ngày mai", ex: "明日《あした》も 学校《がっこう》へ 行《い》きます。", exVi: "Ngày mai tôi cũng đi học." },
      { id: "v-kinou", jp: "昨日", reading: "きのう", vi: "hôm qua", ex: "昨日《きのう》は 宿題《しゅくだい》を しました。", exVi: "Hôm qua tôi đã làm bài tập." },
      { id: "v-konshuu", jp: "今週", reading: "こんしゅう", vi: "tuần này", ex: "今週《こんしゅう》は 試験《しけん》です。", exVi: "Tuần này có bài kiểm tra." },
      { id: "v-kongetsu", jp: "今月", reading: "こんげつ", vi: "tháng này", ex: "今月《こんげつ》は 毎日《まいにち》 勉強《べんきょう》します。", exVi: "Tháng này tôi học mỗi ngày." },
      { id: "v-kotoshi", jp: "今年", reading: "ことし", vi: "năm nay", ex: "今年《ことし》は 日本語《にほんご》を 勉強《べんきょう》します。", exVi: "Năm nay tôi học tiếng Nhật." },
      { id: "v-ima", jp: "今", reading: "いま", vi: "bây giờ", ex: "今《いま》は 授業《じゅぎょう》です。", exVi: "Bây giờ đang là giờ học." },
      { id: "v-asa", jp: "朝", reading: "あさ", vi: "buổi sáng", ex: "朝《あさ》、学校《がっこう》へ 行《い》きます。", exVi: "Buổi sáng tôi đi đến trường." },
      { id: "v-ban", jp: "晩", reading: "ばん", vi: "buổi tối", ex: "晩《ばん》、宿題《しゅくだい》を します。", exVi: "Buổi tối tôi làm bài tập." },
    ],
  },
  {
    id: "mo-ta",
    title: "Từ mô tả giữ lại",
    items: [
      { id: "v-kantan", jp: "簡単", reading: "かんたん", vi: "đơn giản / dễ", ex: "今日《きょう》の 宿題《しゅくだい》は 簡単《かんたん》です。", exVi: "Bài tập hôm nay dễ." },
      { id: "v-muzukashii", jp: "難しい", reading: "むずかしい", vi: "khó", ex: "この 質問《しつもん》は 難《むずか》しいです。", exVi: "Câu hỏi này khó." },
      { id: "v-shizuka", jp: "静か", reading: "しずか", vi: "yên tĩnh", ex: "教室《きょうしつ》は 静《しず》かです。", exVi: "Lớp học yên tĩnh." },
    ],
  },
];

export interface VerbUseCase {
  label: string;
  phrase: string;
  meaning: string;
  ex: string;
  exVi: string;
}

export interface VerbItem {
  id: string;
  jp: string;
  reading: string;
  group: "I" | "II" | "III";
  particle: string;
  /** Cấu trúc đầy đủ, ví dụ: [Nơi] へ 行きます */
  structure: string;
  /** Thể ます dùng trong câu lịch sự */
  masu: string;
  /** Thể て dùng với 〜てください */
  te: string;
  /** Cách dùng bằng tiếng Việt: đi với trợ từ nào, đặt cái gì ở đâu, lưu ý gì */
  usage: string;
  vi: string;
  ex: string;
  exVi: string;
  /** 3 trường hợp sử dụng thông dụng kèm ví dụ thật. */
  useCases?: VerbUseCase[];
  isReview?: boolean;
  /** Đánh dấu động từ mở rộng mới bổ sung theo cảnh thật. */
  isExpanded?: boolean;
}

export const VERBS: VerbItem[] = [
  { id: "vb-iku", jp: "行く", reading: "いく", group: "I", particle: "〜へ 行く", structure: "[Nơi] へ 行きます", masu: "行きます", te: "行って", usage: "Chỉ hướng di chuyển: đặt nơi đến trước へ. Không dùng を với 行く. Ví dụ muốn nói đi trường thì nói 学校へ, không nói 学校を行きます.", vi: "đi", ex: "学校《がっこう》へ 行《い》きます。", exVi: "Tôi đi đến trường." },
  { id: "vb-kuru", jp: "来る", reading: "くる", group: "III", particle: "〜へ 来る", structure: "[Người] は [Nơi] へ 来ます", masu: "来ます", te: "来て", usage: "Ai đó đến nơi người nói đang ở / hướng về phía người nói. Đặt người đến trước は, nơi đến trước へ. Động từ bất quy tắc nhóm III: くる → きます / きて.", vi: "đến", ex: "友達《ともだち》は 学校《がっこう》へ 来《き》ます。", exVi: "Bạn tôi đến trường." },
  { id: "vb-miru", jp: "見る", reading: "みる", group: "II", particle: "〜を 見る", structure: "[Cái gì] を 見ます", masu: "見ます", te: "見て", usage: "Đặt thứ được nhìn / xem / tra trước を. Nhóm II nên bỏ る thêm ます: みる → みます, thể て là みて. Dùng 見てください để nói 'hãy nhìn / hãy xem'.", vi: "nhìn / xem / tra", ex: "辞書《じしょ》を 見《み》ます。", exVi: "Tôi tra từ điển." },
  { id: "vb-kiku", jp: "聞く", reading: "きく", group: "I", particle: "〜を 聞く", structure: "[Âm thanh / lời nói] を 聞きます", masu: "聞きます", te: "聞いて", usage: "Đặt âm thanh hoặc lời nói được nghe trước を. Nghĩa phụ là 'hỏi': khi hỏi ai thì dùng [Người] に 聞きます. Thể て là きいて, dùng trong 聞いてください.", vi: "nghe / hỏi", ex: "先生《せんせい》の 話《はなし》を 聞《き》きます。", exVi: "Tôi nghe cô giáo nói." },
  { id: "vb-yomu", jp: "読む", reading: "よむ", group: "I", particle: "〜を 読む", structure: "[Sách / tài liệu] を 読みます", masu: "読みます", te: "読んで", usage: "Đặt sách, sách giáo khoa, câu chữ được đọc trước を. Nhóm I đuôi む → ます là みます, thể て đổi thành んで: よむ → よんで. Nên 読んでください = hãy đọc.", vi: "đọc", ex: "本《ほん》を 読《よ》みます。", exVi: "Tôi đọc sách." },
  { id: "vb-kaku", jp: "書く", reading: "かく", group: "I", particle: "〜を 書く / 〜に 書く", structure: "[Cái gì] を [Ở đâu] に / [Bằng gì] で 書きます", masu: "書きます", te: "書いて", usage: "Ba vị trí phải nhớ: cái được viết đi với を, nơi viết vào đi với に, dụng cụ viết đi với で. Ví dụ: 名前をノートにペンで書きます. Thể て là かいて.", vi: "viết", ex: "ノートに 書《か》きます。", exVi: "Tôi viết vào vở." },
  { id: "vb-hanasu", jp: "話す", reading: "はなす", group: "I", particle: "〜と 話す / 〜を 話す", structure: "[Với ai] と [Ngôn ngữ] を 話します", masu: "話します", te: "話して", usage: "Người cùng nói chuyện đi với と, ngôn ngữ / nội dung nói đi với を. Đừng nhầm với 聞く (nghe). Thể て là はなして: ゆっくり話してください = hãy nói chậm.", vi: "nói / nói chuyện", ex: "友達《ともだち》と 日本語《にほんご》を 話《はな》します。", exVi: "Tôi nói tiếng Nhật với bạn." },
  { id: "vb-benkyou", jp: "勉強する", reading: "べんきょうする", group: "III", particle: "〜を 勉強する", structure: "[Môn / ngôn ngữ] を 勉強します", masu: "勉強します", te: "勉強して", usage: "Đặt môn học hoặc ngôn ngữ trước を. Là động từ nhóm III dạng 〜する: する → します / して. Không có môn cụ thể thì nói một mình 勉強します cũng được.", vi: "học", ex: "日本語《にほんご》を 勉強《べんきょう》します。", exVi: "Tôi học tiếng Nhật." },
  { id: "vb-oshieru", jp: "教える", reading: "おしえる", group: "II", particle: "〜を 教える", structure: "[Người dạy] は [Nội dung] を [Cho ai] に 教えます", masu: "教えます", te: "教えて", usage: "Nội dung dạy đi với を, người được dạy đi với に. Nhóm II bỏ る: おしえる → おしえます / おしえて. Phân biệt với 習う: 教える là phía người dạy, 習う là phía người học.", vi: "dạy / chỉ cho", ex: "先生《せんせい》は 日本語《にほんご》を 教《おし》えます。", exVi: "Cô giáo dạy tiếng Nhật." },
  { id: "vb-narau", jp: "習う", reading: "ならう", group: "I", particle: "〜を 習う / 〜に 習う", structure: "[Môn] を [Thầy cô] に 習います", masu: "習います", te: "習って", usage: "Môn được học đi với を, người dạy mình đi với に. Đây là phía người học, ngược với 教える (phía người dạy). Thể て là ならって.", vi: "được học / học từ ai", ex: "田中《たなか》先生《せんせい》に 日本語《にほんご》を 習《なら》います。", exVi: "Tôi học tiếng Nhật từ cô Tanaka." },
];

export const ALL_WORDS: { id: string; jp: string; reading: string; vi: string }[] = [
  ...VOCAB_GROUPS.flatMap((g) => g.items),
  ...VERBS.map((v) => ({ id: v.id, jp: v.jp, reading: v.reading, vi: v.vi })),
];

export interface KanjiCompound {
  jp: string;
  reading: string;
  vi: string;
  inLesson: boolean;
}

export interface KanjiItem {
  char: string;
  on: string;
  kun: string;
  vi: string;
  compounds: KanjiCompound[];
  isReview?: boolean;
}

// Kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài này.
// Từ ghép đánh dấu inLesson là từ đã học ở phần Từ vựng / Động từ của chính bài.
export const KANJI: KanjiItem[] = [
  { char: "学", on: "ガク", kun: "まな・ぶ", vi: "học", compounds: [
    { jp: "学校", reading: "がっこう", vi: "trường học", inLesson: true },
    { jp: "学生", reading: "がくせい", vi: "học sinh / sinh viên", inLesson: true },
    { jp: "大学", reading: "だいがく", vi: "đại học", inLesson: false },
  ]},
  { char: "校", on: "コウ", kun: "—", vi: "trường", compounds: [
    { jp: "学校", reading: "がっこう", vi: "trường học", inLesson: true },
    { jp: "小学校", reading: "しょうがっこう", vi: "trường cấp 1", inLesson: false },
    { jp: "中学校", reading: "ちゅうがっこう", vi: "trường cấp 2", inLesson: false },
  ]},
  { char: "先", on: "セン", kun: "さき", vi: "trước / đầu", compounds: [
    { jp: "先生", reading: "せんせい", vi: "thầy / cô giáo", inLesson: true },
    { jp: "先週", reading: "せんしゅう", vi: "tuần trước", inLesson: false },
    { jp: "先月", reading: "せんげつ", vi: "tháng trước", inLesson: false },
  ]},
  { char: "生", on: "セイ", kun: "い・きる", vi: "sinh / sống", compounds: [
    { jp: "先生", reading: "せんせい", vi: "thầy / cô giáo", inLesson: true },
    { jp: "学生", reading: "がくせい", vi: "học sinh / sinh viên", inLesson: true },
    { jp: "誕生日", reading: "たんじょうび", vi: "sinh nhật", inLesson: false },
  ]},
  { char: "教", on: "キョウ", kun: "おし・える", vi: "dạy", compounds: [
    { jp: "教室", reading: "きょうしつ", vi: "phòng học", inLesson: true },
    { jp: "教科書", reading: "きょうかしょ", vi: "sách giáo khoa", inLesson: true },
    { jp: "教える", reading: "おしえる", vi: "dạy / chỉ cho", inLesson: true },
  ]},
  { char: "室", on: "シツ", kun: "むろ", vi: "phòng", compounds: [
    { jp: "教室", reading: "きょうしつ", vi: "phòng học", inLesson: true },
    { jp: "図書室", reading: "としょしつ", vi: "phòng thư viện", inLesson: false },
  ]},
  { char: "本", on: "ホン", kun: "もと", vi: "sách / gốc", compounds: [
    { jp: "本", reading: "ほん", vi: "sách", inLesson: true },
    { jp: "教科書", reading: "きょうかしょ", vi: "sách giáo khoa", inLesson: true },
    { jp: "日本", reading: "にほん", vi: "Nhật Bản", inLesson: false },
  ]},
  { char: "今", on: "コン", kun: "いま", vi: "bây giờ / hiện tại", compounds: [
    { jp: "今", reading: "いま", vi: "bây giờ", inLesson: true },
    { jp: "今日", reading: "きょう", vi: "hôm nay", inLesson: true },
    { jp: "今週", reading: "こんしゅう", vi: "tuần này", inLesson: true },
    { jp: "今月", reading: "こんげつ", vi: "tháng này", inLesson: true },
    { jp: "今年", reading: "ことし", vi: "năm nay", inLesson: true },
    { jp: "今晩", reading: "こんばん", vi: "tối nay", inLesson: false },
  ]},
  { char: "日", on: "ニチ", kun: "ひ", vi: "ngày / mặt trời", compounds: [
    { jp: "今日", reading: "きょう", vi: "hôm nay", inLesson: true },
    { jp: "明日", reading: "あした", vi: "ngày mai", inLesson: true },
    { jp: "昨日", reading: "きのう", vi: "hôm qua", inLesson: true },
  ]},
  { char: "週", on: "シュウ", kun: "—", vi: "tuần", compounds: [
    { jp: "今週", reading: "こんしゅう", vi: "tuần này", inLesson: true },
    { jp: "先週", reading: "せんしゅう", vi: "tuần trước", inLesson: false },
    { jp: "来週", reading: "らいしゅう", vi: "tuần sau", inLesson: false },
  ]},
  { char: "月", on: "ゲツ", kun: "つき", vi: "tháng / mặt trăng", compounds: [
    { jp: "今月", reading: "こんげつ", vi: "tháng này", inLesson: true },
    { jp: "先月", reading: "せんげつ", vi: "tháng trước", inLesson: false },
    { jp: "来月", reading: "らいげつ", vi: "tháng sau", inLesson: false },
  ]},
  { char: "年", on: "ネン", kun: "とし", vi: "năm / tuổi", compounds: [
    { jp: "今年", reading: "ことし", vi: "năm nay", inLesson: true },
    { jp: "去年", reading: "きょねん", vi: "năm ngoái", inLesson: false },
    { jp: "来年", reading: "らいねん", vi: "năm sau", inLesson: false },
  ]},
  { char: "勉", on: "ベン", kun: "—", vi: "cố gắng", compounds: [
    { jp: "勉強する", reading: "べんきょうする", vi: "học", inLesson: true },
  ]},
  { char: "強", on: "キョウ", kun: "つよ・い", vi: "mạnh", compounds: [
    { jp: "勉強する", reading: "べんきょうする", vi: "học", inLesson: true },
    { jp: "強い", reading: "つよい", vi: "mạnh / giỏi", inLesson: false },
  ]},
  { char: "宿", on: "シュク", kun: "やど", vi: "trọ / ở lại", compounds: [
    { jp: "宿題", reading: "しゅくだい", vi: "bài tập về nhà", inLesson: true },
  ]},
  { char: "題", on: "ダイ", kun: "—", vi: "đề / chủ đề", compounds: [
    { jp: "宿題", reading: "しゅくだい", vi: "bài tập về nhà", inLesson: true },
    { jp: "問題", reading: "もんだい", vi: "vấn đề / câu hỏi bài tập", inLesson: false },
  ]},
  { char: "友", on: "ユウ", kun: "とも", vi: "bạn", compounds: [
    { jp: "友達", reading: "ともだち", vi: "bạn bè", inLesson: true },
  ]},
  { char: "質", on: "シツ", kun: "—", vi: "chất / hỏi", compounds: [
    { jp: "質問", reading: "しつもん", vi: "câu hỏi", inLesson: true },
  ]},
  { char: "問", on: "モン", kun: "と・う", vi: "hỏi", compounds: [
    { jp: "質問", reading: "しつもん", vi: "câu hỏi", inLesson: true },
    { jp: "問題", reading: "もんだい", vi: "vấn đề / câu hỏi bài tập", inLesson: false },
  ]},
  { char: "書", on: "ショ", kun: "か・く", vi: "viết / sách", compounds: [
    { jp: "書く", reading: "かく", vi: "viết", inLesson: true },
    { jp: "教科書", reading: "きょうかしょ", vi: "sách giáo khoa", inLesson: true },
    { jp: "辞書", reading: "じしょ", vi: "từ điển", inLesson: true },
  ]},
];

export const NUMBERS: { n: number; jp: string; reading: string }[] = [
  { n: 1, jp: "一", reading: "いち" }, { n: 2, jp: "二", reading: "に" },
  { n: 3, jp: "三", reading: "さん" }, { n: 4, jp: "四", reading: "よん" },
  { n: 5, jp: "五", reading: "ご" }, { n: 6, jp: "六", reading: "ろく" },
  { n: 7, jp: "七", reading: "なな" }, { n: 8, jp: "八", reading: "はち" },
  { n: 9, jp: "九", reading: "きゅう" }, { n: 10, jp: "十", reading: "じゅう" },
  { n: 100, jp: "百", reading: "ひゃく" }, { n: 1000, jp: "千", reading: "せん" },
];

export const AGES: { age: string; jp: string; reading: string }[] = [
  { age: "1 tuổi", jp: "一歳", reading: "いっさい" },
  { age: "2 tuổi", jp: "二歳", reading: "にさい" },
  { age: "3 tuổi", jp: "三歳", reading: "さんさい" },
  { age: "4 tuổi", jp: "四歳", reading: "よんさい" },
  { age: "5 tuổi", jp: "五歳", reading: "ごさい" },
  { age: "6 tuổi", jp: "六歳", reading: "ろっさい" },
  { age: "7 tuổi", jp: "七歳", reading: "ななさい" },
  { age: "8 tuổi", jp: "八歳", reading: "はっさい" },
  { age: "9 tuổi", jp: "九歳", reading: "きゅうさい" },
  { age: "10 tuổi", jp: "十歳", reading: "じゅっさい" },
  { age: "20 tuổi", jp: "二十歳", reading: "はたち" },
];

export const DAYS: { day: string; jp: string; reading: string }[] = [
  { day: "ngày 1", jp: "一日", reading: "ついたち" },
  { day: "ngày 2", jp: "二日", reading: "ふつか" },
  { day: "ngày 3", jp: "三日", reading: "みっか" },
  { day: "ngày 4", jp: "四日", reading: "よっか" },
  { day: "ngày 5", jp: "五日", reading: "いつか" },
  { day: "ngày 6", jp: "六日", reading: "むいか" },
  { day: "ngày 7", jp: "七日", reading: "なのか" },
  { day: "ngày 8", jp: "八日", reading: "ようか" },
  { day: "ngày 9", jp: "九日", reading: "ここのか" },
  { day: "ngày 10", jp: "十日", reading: "とおか" },
];

export const MONTHS: { month: string; jp: string; reading: string }[] = [
  { month: "tháng 1", jp: "一月", reading: "いちがつ" },
  { month: "tháng 2", jp: "二月", reading: "にがつ" },
  { month: "tháng 3", jp: "三月", reading: "さんがつ" },
  { month: "tháng 4", jp: "四月", reading: "しがつ" },
  { month: "tháng 5", jp: "五月", reading: "ごがつ" },
  { month: "tháng 6", jp: "六月", reading: "ろくがつ" },
  { month: "tháng 7", jp: "七月", reading: "しちがつ" },
  { month: "tháng 8", jp: "八月", reading: "はちがつ" },
  { month: "tháng 9", jp: "九月", reading: "くがつ" },
  { month: "tháng 10", jp: "十月", reading: "じゅうがつ" },
  { month: "tháng 11", jp: "十一月", reading: "じゅういちがつ" },
  { month: "tháng 12", jp: "十二月", reading: "じゅうにがつ" },
];

export const CANDO: { jp: string; vi: string }[] = [
  { jp: "先生《せんせい》に 挨拶《あいさつ》が できます。", vi: "Chào hỏi được thầy cô khi vào lớp và khi ra về." },
  { jp: "「私《わたし》は 学生《がくせい》です」と 自己紹介《じこしょうかい》が できます。", vi: "Tự giới thiệu được: tên, mình là học sinh, học ở trường nào." },
  { jp: "分《わ》からない 時《とき》、もう一度《いちど》お願《ねが》いできます。", vi: "Khi không hiểu, biết nhờ cô nói lại, nói chậm lại." },
  { jp: "「本《ほん》を読《よ》んでください」と 頼《たの》むことが できます。", vi: "Nhờ / yêu cầu được bằng mẫu 〜てください." },
  { jp: "今日《きょう》・明日《あした》・今週《こんしゅう》の 予定《よてい》が 言《い》えます。", vi: "Nói được việc hôm nay, ngày mai, tuần này bằng các từ thời gian của bài." },
];

export interface GrammarExample { jp: string; vi: string }
export interface GrammarAnswer {
  label: string;
  jp: string;
  vi: string;
}

export interface GrammarPractice {
  question: string;
  questionVi: string;
  answers: GrammarAnswer[];
}

export interface GrammarItem {
  id: string;
  title: string;
  formula: string;
  useVi: string;
  examples: GrammarExample[];
  dialogueJp: string;
  dialogueVi: string;
  note?: string;
  label?: string;
  practice?: GrammarPractice;
  isReview?: boolean;
  priority?: 1 | 2 | 3;
}

export interface GrammarComparisonRow {
  pattern: string;
  formula: string;
  whenToUse: string;
  difference: string;
  exampleJp: string;
  exampleVi: string;
}

export interface GrammarComparisonTable {
  id: string;
  title: string;
  anchorPatterns?: string[];
  rows: GrammarComparisonRow[];
}

// 4 cụm ngữ pháp: mỗi cụm 1 mẫu chính, ví dụ chỉ dùng từ của bài.
// Mỗi mẫu hiển thị đúng 4 dòng: tên · công thức · dùng để · 2 ví dụ.
// Không có phần Chú ý / Lưu ý / so sánh / lỗi thường gặp.
export const GRAMMAR: GrammarItem[] = [
  {
    id: "g-wadesu",
    title: "〜は 〜です",
    formula: "N は N です",
    useVi: "Dùng để giới thiệu hoặc khẳng định một người, vật là gì.",
    examples: [
      { jp: "私《わたし》は 学生《がくせい》です。", vi: "Em là học sinh." },
      { jp: "これは 本《ほん》です。", vi: "Đây là quyển sách." },
    ],
    dialogueJp: "私《わたし》は リンです。学生《がくせい》です。",
    dialogueVi: "Em là Linh. Em là học sinh. (Hội thoại 1)",
  },
  {
    id: "g-tsugi",
    title: "次の〜",
    formula: "次の + danh từ",
    useVi: "Dùng để chỉ tiết học, câu hỏi hoặc bài tập tiếp theo trong buổi học.",
    examples: [
      { jp: "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。", vi: "Tiết học tiếp theo là vào ngày mai." },
      { jp: "次《つぎ》の 質問《しつもん》、どうぞ。", vi: "Mời em, câu hỏi tiếp theo." },
    ],
    dialogueJp: "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。",
    dialogueVi: "Tiết học tiếp theo là vào ngày mai. (Hội thoại 4)",
  },
  {
    id: "g-tekudasai",
    title: "〜てください",
    formula: "Động từ thể て + ください",
    useVi: "Dùng để nhờ người khác làm một việc, nói lịch sự.",
    examples: [
      { jp: "本《ほん》を 読《よ》んでください。", vi: "Hãy đọc sách." },
      { jp: "ゆっくり 話《はな》してください。", vi: "Cô nói chậm giúp em." },
    ],
    dialogueJp: "みなさん、静《しず》かに してください。",
    dialogueVi: "Cả lớp, hãy giữ yên lặng. (Hội thoại 2)",
  },
  {
    id: "g-mashou",
    title: "〜ましょう",
    formula: "Động từ thể ます bỏ ます + ましょう",
    useVi: "Dùng để rủ người khác cùng làm một việc.",
    examples: [
      { jp: "本《ほん》を 読《よ》みましょう。", vi: "Chúng ta cùng đọc sách nhé." },
      { jp: "一緒《いっしょ》に 勉強《べんきょう》しましょう。", vi: "Chúng ta cùng học nhé." },
    ],
    dialogueJp: "じゃあ、聞《き》きましょう。",
    dialogueVi: "Nào, chúng ta cùng nghe nhé. (Hội thoại 2)",
  },
];

export const MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "今日《きょう》は こんにち と 読《よ》みます。",
    right: "今日《きょう》は「きょう」と 読《よ》みます。",
    why: "今日・昨日・明日・今年 là cách đọc đặc biệt, không đọc theo từng chữ: きょう / きのう / あした / ことし.",
  },
  {
    wrong: "私《わたし》の 名前《なまえ》は リンさんです。",
    right: "私《わたし》は リンです。",
    why: "Không gắn 「さん」 vào tên của chính mình khi tự giới thiệu.",
  },
  {
    wrong: "学校《がっこう》を 行《い》きます。",
    right: "学校《がっこう》へ 行《い》きます。",
    why: "行く・来る đi với trợ từ へ (hướng đến), không dùng を.",
  },
  {
    wrong: "先生《せんせい》の 話《はなし》は はなします と 聞《き》きます。",
    right: "先生《せんせい》の 話《はなし》を 聞《き》きます。",
    why: "聞く lấy tân ngữ bằng を: \"nghe lời cô nói\" là 話を聞く, không ghép 話す vào.",
  },
];

export interface DialogueLine {
  who: "teacher" | "student";
  jp: string;
  vi: string;
}

export interface Dialogue {
  id: string;
  title: string;
  scene: string;
  prepWordIds: string[];
  studentName: string;
  partnerName: string;
  partnerIsStudent?: boolean;
  lines: DialogueLine[];
}

// 6 hội thoại: chỉ dùng từ vựng + động từ + ngữ pháp của chính bài này.
// prepWordIds là tối đa 3 từ của bài sẽ xuất hiện trong hội thoại, học trước khi nghe.
export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Chào cô và tự giới thiệu",
    scene: "Buổi sáng, Linh vào lớp và chào cô Tanaka.",
    prepWordIds: ["v-sensei", "v-gakusei", "v-gakkou"],
    lines: [
      { who: "student", jp: "先生《せんせい》、おはようございます。", vi: "Em chào cô ạ." },
      { who: "teacher", jp: "おはようございます。", vi: "Chào em." },
      { who: "teacher", jp: "名前《なまえ》は？", vi: "Em tên là gì?" },
      { who: "student", jp: "私《わたし》は リンです。学生《がくせい》です。", vi: "Em là Linh. Em là học sinh." },
      { who: "teacher", jp: "リンさん、学校《がっこう》は どうですか。", vi: "Linh này, trường học thế nào?" },
      { who: "student", jp: "学校《がっこう》は 静《しず》かです。いいです。", vi: "Trường yên tĩnh ạ. Tốt lắm ạ." },
      { who: "teacher", jp: "そうですか。じゃあ、今日《きょう》も 勉強《べんきょう》しましょう。", vi: "Vậy à. Nào, hôm nay chúng ta cũng cùng học nhé." },
      { who: "student", jp: "はい、お願《ねが》いします。", vi: "Vâng, em nhờ cô ạ." },
    ],
  },
  {
    id: "d2",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Bắt đầu giờ học",
    scene: "Cô Tanaka bắt đầu tiết học: cả lớp đọc sách và nghe.",
    prepWordIds: ["v-hon", "v-kyoushitsu", "vb-kiku"],
    lines: [
      { who: "teacher", jp: "みなさん、静《しず》かに してください。", vi: "Cả lớp, hãy giữ yên lặng." },
      { who: "student", jp: "はい。", vi: "Vâng ạ." },
      { who: "teacher", jp: "本《ほん》を 読《よ》んでください。", vi: "Hãy đọc sách." },
      { who: "student", jp: "先生《せんせい》、この 本《ほん》は 難《むずか》しいです。", vi: "Cô ơi, quyển sách này khó ạ." },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》です。ゆっくり 読《よ》みましょう。", vi: "Không sao đâu. Chúng ta cùng đọc chậm nhé." },
      { who: "student", jp: "はい、分《わ》かります。", vi: "Vâng, em hiểu ạ." },
      { who: "teacher", jp: "じゃあ、聞《き》きましょう。", vi: "Nào, chúng ta cùng nghe nhé." },
      { who: "student", jp: "はい、お願《ねが》いします。", vi: "Vâng, em nhờ cô ạ." },
    ],
  },
  {
    id: "d3",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Khi không hiểu bài",
    scene: "Linh không nghe rõ, nhờ cô nói lại chậm hơn.",
    prepWordIds: ["v-wakarimasen", "v-mouichido", "v-yukkuri"],
    lines: [
      { who: "teacher", jp: "今日《きょう》の 宿題《しゅくだい》は この 本《ほん》です。", vi: "Bài tập hôm nay là quyển sách này." },
      { who: "student", jp: "すみません、分《わ》かりません。", vi: "Xin lỗi cô, em không hiểu ạ." },
      { who: "teacher", jp: "いいですよ。もう一度《いちど》 言《い》います。", vi: "Được chứ. Cô nói lại một lần nữa." },
      { who: "student", jp: "ゆっくり お願《ねが》いします。", vi: "Cô nói chậm giúp em ạ." },
      { who: "teacher", jp: "宿題《しゅくだい》は 本《ほん》を 読《よ》むことです。", vi: "Bài tập là đọc sách." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Em hiểu rồi ạ. Em cảm ơn cô." },
      { who: "teacher", jp: "質問《しつもん》は？", vi: "Em còn câu hỏi gì không?" },
      { who: "student", jp: "いいえ、大丈夫《だいじょうぶ》です。", vi: "Dạ không, em ổn ạ." },
    ],
  },
  {
    id: "d4",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Bài tập và tiết học tiếp theo",
    scene: "Cuối giờ, cô dặn bài tập và hẹn tiết sau.",
    prepWordIds: ["v-shukudai", "v-jugyou", "v-ashita"],
    lines: [
      { who: "teacher", jp: "今日《きょう》の 授業《じゅぎょう》は 終《お》わりです。", vi: "Tiết học hôm nay đến đây là hết." },
      { who: "student", jp: "先生《せんせい》、宿題《しゅくだい》は ありますか。", vi: "Cô ơi, có bài tập về nhà không ạ?" },
      { who: "teacher", jp: "はい、本《ほん》を 読《よ》んでください。", vi: "Có, hãy đọc sách." },
      { who: "student", jp: "難《むずか》しいですか。", vi: "Có khó không ạ?" },
      { who: "teacher", jp: "いいえ、簡単《かんたん》です。大丈夫《だいじょうぶ》です。", vi: "Không, dễ thôi. Không sao đâu." },
      { who: "teacher", jp: "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。", vi: "Tiết học tiếp theo là vào ngày mai." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Em hiểu rồi. Em cảm ơn cô." },
      { who: "teacher", jp: "さようなら、また 明日《あした》。", vi: "Tạm biệt, hẹn gặp ngày mai." },
      { who: "student", jp: "さようなら。", vi: "Em chào cô ạ." },
    ],
  },
  {
    id: "d5",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Trước bài kiểm tra",
    scene: "Linh lo về bài kiểm tra tuần này, cô động viên.",
    prepWordIds: ["v-shiken", "v-konshuu", "vb-benkyou"],
    lines: [
      { who: "student", jp: "先生《せんせい》、試験《しけん》は いつですか。", vi: "Cô ơi, bài kiểm tra là khi nào ạ?" },
      { who: "teacher", jp: "今週《こんしゅう》です。明日《あした》です。", vi: "Tuần này. Là ngày mai." },
      { who: "student", jp: "難《むずか》しいですか。", vi: "Có khó không ạ?" },
      { who: "teacher", jp: "簡単《かんたん》です。今日《きょう》の 授業《じゅぎょう》の 質問《しつもん》です。", vi: "Dễ thôi. Là các câu hỏi của tiết học hôm nay." },
      { who: "student", jp: "晩《ばん》、勉強《べんきょう》します。", vi: "Tối nay em sẽ học bài." },
      { who: "teacher", jp: "いいです。本《ほん》と ノートを 読《よ》んでください。", vi: "Tốt. Hãy đọc sách và vở ghi." },
      { who: "student", jp: "はい、分《わ》かります。", vi: "Vâng, em hiểu ạ." },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》です。頑張《がんば》ってください。", vi: "Không sao đâu. Cố lên nhé." },
    ],
  },
  {
    id: "d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Nói chuyện với bạn sau giờ học",
    scene: "Linh và bạn Hana nói về việc học tiếng Nhật năm nay.",
    prepWordIds: ["v-tomodachi", "v-kotoshi", "vb-hanasu"],
    lines: [
      { who: "student", jp: "ハナさん、今日《きょう》の 授業《じゅぎょう》は どうでしたか。", vi: "Hana, tiết học hôm nay thế nào?" },
      { who: "teacher", jp: "簡単《かんたん》でした。リンさんは？", vi: "Dễ lắm. Còn Linh thì sao?" },
      { who: "student", jp: "私《わたし》は ちょっと 難《むずか》しかったです。", vi: "Mình thấy hơi khó." },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》。一緒《いっしょ》に 勉強《べんきょう》しましょう。", vi: "Không sao đâu. Chúng ta cùng học nhé." },
      { who: "student", jp: "ありがとう。今年《ことし》は 毎日《まいにち》 勉強《べんきょう》します。", vi: "Cảm ơn. Năm nay mình sẽ học mỗi ngày." },
      { who: "teacher", jp: "私《わたし》もです。日本語《にほんご》を 話《はな》しましょう。", vi: "Mình cũng vậy. Chúng ta cùng nói tiếng Nhật nhé." },
      { who: "student", jp: "はい、話《はな》しましょう。", vi: "Ừ, cùng nói nhé." },
      { who: "teacher", jp: "じゃあ、また 明日《あした》。", vi: "Vậy nhé, hẹn gặp ngày mai." },
    ],
  },
];

export interface ListeningItem {
  id: string;
  title: string;
  jp: string;
  vi: string;
  question: string;
  options: string[];
  answer: number;
  explain: string;
}

// Nghe 3 lượt: lượt 1 nghe không nhìn chữ rồi chọn ý chính,
// lượt 2 hiện chữ để đối chiếu, lượt 3 nghe và nói theo (shadowing).
export const LISTENING: ListeningItem[] = [
  {
    id: "l1",
    title: "Nghe 1 · Dặn bài tập",
    jp: "今日《きょう》の 宿題《しゅくだい》は 本《ほん》を 読《よ》むことです。明日《あした》、質問《しつもん》します。",
    vi: "Bài tập hôm nay là đọc sách. Ngày mai cô sẽ hỏi bài.",
    question: "Bài tập về nhà hôm nay là gì?",
    options: ["Đọc sách", "Viết vào vở", "Nói chuyện với bạn"],
    answer: 0,
    explain: "Cô nói: 宿題は本を読むことです — bài tập là đọc sách.",
  },
  {
    id: "l2",
    title: "Nghe 2 · Bài kiểm tra",
    jp: "次《つぎ》の 試験《しけん》は 今週《こんしゅう》です。簡単《かんたん》ですから、大丈夫《だいじょうぶ》です。",
    vi: "Bài kiểm tra tiếp theo là tuần này. Vì dễ nên không sao đâu.",
    question: "Bài kiểm tra tiếp theo diễn ra khi nào?",
    options: ["Tháng này", "Tuần này", "Năm nay"],
    answer: 1,
    explain: "Cô nói: 次の試験は今週です — bài kiểm tra tiếp theo là tuần này.",
  },
  {
    id: "l3",
    title: "Nghe 3 · Nhờ cô nói lại",
    jp: "すみません、分《わ》かりません。ゆっくり、もう一度《いちど》お願《ねが》いします。",
    vi: "Xin lỗi cô, em không hiểu. Cô nói chậm lại một lần nữa giúp em.",
    question: "Bạn học sinh đang nhờ cô điều gì?",
    options: ["Cho về sớm", "Nói lại chậm hơn một lần nữa", "Cho xem từ điển"],
    answer: 1,
    explain: "ゆっくり = chậm rãi, もう一度 = một lần nữa, お願いします = làm ơn.",
  },
  {
    id: "l4",
    title: "Nghe 4 · Một buổi sáng ở trường",
    jp: "朝《あさ》、学校《がっこう》へ 行《い》きます。教室《きょうしつ》は 静《しず》かです。先生《せんせい》は 日本語《にほんご》を 教《おし》えます。",
    vi: "Buổi sáng, tôi đi đến trường. Lớp học yên tĩnh. Cô giáo dạy tiếng Nhật.",
    question: "Buổi sáng, bạn học sinh làm gì?",
    options: ["Đi đến trường học", "Ở nhà làm bài tập", "Nói chuyện điện thoại"],
    answer: 0,
    explain: "Câu đầu: 朝、学校へ行きます — buổi sáng đi đến trường.",
  },
  {
    id: "l5",
    title: "Nghe 5 · Quyển sách có khó không",
    jp: "すみません、この 本《ほん》は 難《むずか》しいですか。いいえ、簡単《かんたん》です。大丈夫《だいじょうぶ》です。",
    vi: "— Xin lỗi, quyển sách này có khó không? — Không, dễ thôi. Không sao đâu.",
    question: "Quyển sách này thế nào?",
    options: ["Rất khó", "Dễ", "Là từ điển"],
    answer: 1,
    explain: "いいえ、簡単です — không, dễ thôi. 簡単 là từ mô tả đã học trong bài.",
  },
  {
    id: "l6",
    title: "Nghe 6 · Dặn dò tối nay",
    jp: "次《つぎ》の 授業《じゅぎょう》は 明日《あした》です。今晩《こんばん》、宿題《しゅくだい》を してください。",
    vi: "Tiết học tiếp theo là vào ngày mai. Tối nay hãy làm bài tập về nhà nhé.",
    question: "Tiết học tiếp theo là khi nào?",
    options: ["Hôm nay", "Ngày mai", "Tháng này"],
    answer: 1,
    explain: "次の授業は明日です — tiết học tiếp theo là vào ngày mai (mẫu 次の〜 của bài).",
  },
  {
    id: "l7",
    title: "Nghe 7 · Nói chuyện với bạn",
    jp: "私《わたし》は 友達《ともだち》と 日本語《にほんご》を 話《はな》します。今月《こんげつ》は 毎日《まいにち》 勉強《べんきょう》します。",
    vi: "Tôi nói tiếng Nhật với bạn bè. Tháng này tôi học mỗi ngày.",
    question: "Bạn ấy nói tiếng Nhật với ai?",
    options: ["Một mình", "Với bạn bè", "Với cô Tanaka"],
    answer: 1,
    explain: "友達と日本語を話します — nói tiếng Nhật với bạn bè (trợ từ と).",
  },
  {
    id: "l8",
    title: "Nghe 8 · Hôm qua và hôm nay",
    jp: "昨日《きのう》は 宿題《しゅくだい》を しました。今日《きょう》は 試験《しけん》です。簡単《かんたん》です。",
    vi: "Hôm qua tôi đã làm bài tập về nhà. Hôm nay có bài kiểm tra. Dễ thôi.",
    question: "Hôm qua bạn ấy đã làm gì?",
    options: ["Làm bài tập về nhà", "Đọc sách giáo khoa", "Viết vào vở"],
    answer: 0,
    explain: "昨日は宿題をしました — hôm qua đã làm bài tập về nhà.",
  },
];

export interface ReadingQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface ReadingData {
  title: string;
  paragraphs: string[];
  questions: ReadingQuestion[];
}

export const READING: ReadingData = {
  title: "Một ngày ở trường của Linh",
  paragraphs: [
    "私《わたし》は リンです。ベトナムの 学生《がくせい》です。今年《ことし》、日本《にほん》の 学校《がっこう》へ 来《き》ました。",
    "朝《あさ》、学校《がっこう》へ 行《い》きます。教室《きょうしつ》は 静《しず》かです。田中《たなか》先生《せんせい》は 日本語《にほんご》を 教《おし》えます。私《わたし》は 先生《せんせい》に 日本語《にほんご》を 習《なら》います。",
    "今日《きょう》の 授業《じゅぎょう》は 簡単《かんたん》でした。友達《ともだち》と 日本語《にほんご》を 話《はな》しました。晩《ばん》、宿題《しゅくだい》を します。次《つぎ》の 試験《しけん》は 今週《こんしゅう》です。",
  ],
  questions: [
    {
      q: "リンさんは どこへ 行《い》きますか。",
      options: ["学校《がっこう》", "教室《きょうしつ》の 窓《まど》", "友達《ともだち》の 学校《がっこう》"],
      answer: 0,
      explain: "Đoạn 2: 朝、学校へ行きます — buổi sáng Linh đi đến trường.",
    },
    {
      q: "田中《たなか》先生《せんせい》は 何《なに》を 教《おし》えますか。",
      options: ["宿題《しゅくだい》", "日本語《にほんご》", "質問《しつもん》"],
      answer: 1,
      explain: "Đoạn 2: 田中先生は日本語を教えます — cô Tanaka dạy tiếng Nhật.",
    },
    {
      q: "次《つぎ》の 試験《しけん》は いつですか。",
      options: ["今日《きょう》", "明日《あした》", "今週《こんしゅう》"],
      answer: 2,
      explain: "Đoạn 3: 次の試験は今週です — bài kiểm tra tiếp theo là tuần này.",
    },
  ],
};

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
  type: string;
  lessonRef?: string;
}

export const QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「今日」の意味は？", options: ["hôm qua", "hôm nay", "ngày mai", "tuần này"], answer: 1, explain: "今日 đọc là きょう, nghĩa là hôm nay." },
  { type: "Chọn kanji theo cách đọc", q: "「ことし」はどれですか。", options: ["今年", "今月", "今週", "今日"], answer: 0, explain: "ことし = 今年 = năm nay." },
  { type: "Điền vào câu", q: "次《つぎ》の ＿＿ は 明日《あした》です。(tiết học)", options: ["宿題《しゅくだい》", "授業《じゅぎょう》", "質問《しつもん》", "辞書《じしょ》"], answer: 1, explain: "授業 (じゅぎょう) = tiết học. \"Tiết học tiếp theo là vào ngày mai.\"" },
  { type: "Phân biệt chữ gần giống", q: "「学生」はどれですか。", options: ["がくせい — học sinh", "せんせい — thầy cô", "がっこう — trường học", "きょうしつ — phòng học"], answer: 0, explain: "学生 = がくせい. 先生 có chữ 先 đứng trước 生." },
  { type: "Chọn nghĩa", q: "「もう一度お願いします」の意味は？", options: ["Cảm ơn cô", "Làm ơn nói lại một lần nữa", "Em không hiểu", "Hẹn gặp ngày mai"], answer: 1, explain: "もう一度 = một lần nữa, お願いします = làm ơn." },
  { type: "Chọn kanji theo cách đọc", q: "「しゅくだい」はどれですか。", options: ["質問", "試験", "宿題", "授業"], answer: 2, explain: "しゅくだい = 宿題 = bài tập về nhà." },
  { type: "Điền vào câu", q: "学校《がっこう》 ＿＿ 行《い》きます。", options: ["を", "へ", "と", "の"], answer: 1, explain: "行く đi với trợ từ へ chỉ hướng: 学校へ行きます." },
  { type: "Chọn câu đúng ngữ pháp", q: "Mẫu 〜てください: câu nào đúng?", options: ["本を読むてください", "本を読んでください", "本を読みてください", "本を読んだください"], answer: 1, explain: "読む → thể て là 読んで, nên: 本を読んでください." },
  { type: "Chọn nghĩa", q: "「今週」の意味は？", options: ["tháng này", "năm nay", "tuần này", "hôm nay"], answer: 2, explain: "今週 = こんしゅう = tuần này. 今月 là tháng này, 今年 là năm nay." },
  { type: "Điền vào câu", q: "私《わたし》は ＿＿ です。(Tôi là học sinh)", options: ["先生《せんせい》", "学校《がっこう》", "学生《がくせい》", "教室《きょうしつ》"], answer: 2, explain: "学生 (がくせい) = học sinh. Không tự gọi mình là 先生." },
];

/* ================= LỘ TRÌNH N5 → N4 + CẦU NỐI N4+ =================
   Điểm 1 còn thiếu ở lần chốt trước được giữ đúng thứ tự đã đề xuất,
   chỉ gộp lại cho gọn thành 16 bài. Điểm 2 và 3 user đã xác nhận "đúng":
   - Điểm 2: Format Bài 1 này là mẫu chuẩn cho mọi bài còn lại.
   - Điểm 3: Giữ nguyên cấu trúc repo nihon-go (React + Vite + TypeScript),
     chỉ thay dữ liệu content + bổ sung tính năng hiển thị, không viết lại từ đầu.
   Số lượng dưới đây là SỐ MỤC TIÊU của lộ trình đầy đủ, dùng làm checklist
   kiểm chứng N4+ — không phải số đã có sẵn trong trang này.
   Cả 16 bài đã làm xong đầy đủ trong trang này (chọn ở mục Chọn bài học). */

export interface RoadmapLesson {
  no: number;
  title: string;
  jpTitle: string;
  topic: string;
  vocabTarget: number;
  kanjiTarget: number;
  grammarTarget: number;
  status: "done" | "template";
  note: string;
}

export const ROADMAP_LESSONS: RoadmapLesson[] = [
  { no: 1, title: "Trường học", jpTitle: "学校", topic: "Chào hỏi, lớp học, giờ học, hỏi lại & xin phép, thời gian cơ bản", vocabTarget: 58, kanjiTarget: 20, grammarTarget: 4, status: "done", note: "Bài mẫu đã chốt format — chính là bài bạn đang học ở các tab bên trên." },
  { no: 2, title: "Konbini", jpTitle: "コンビニ", topic: "Mua đồ ở konbini, hỏi giá, thanh toán, đồ ăn & vật dụng hằng ngày", vocabTarget: 92, kanjiTarget: 18, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Ưu tiên thứ 2 sau Trường học, đúng thứ tự đã chốt từ đầu." },
  { no: 3, title: "Đi lại", jpTitle: "交通", topic: "Tàu điện, xe buýt, hỏi đường, giờ tàu, vé & thẻ IC", vocabTarget: 94, kanjiTarget: 19, grammarTarget: 8, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ." },
  { no: 4, title: "Nhà ở", jpTitle: "家と暮らし", topic: "Phòng ở, đồ đạc, sinh hoạt hằng ngày, nói giờ giấc & thói quen", vocabTarget: 96, kanjiTarget: 20, grammarTarget: 8, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ." },
  { no: 5, title: "Ăn uống", jpTitle: "食べ物", topic: "Gọi món, vị & khẩu vị, nấu ăn cơ bản, mời & từ chối lịch sự", vocabTarget: 98, kanjiTarget: 21, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ." },
  { no: 6, title: "Mua sắm", jpTitle: "買い物", topic: "Quần áo, kích cỡ & màu sắc, thử đồ, giảm giá, đổi trả", vocabTarget: 95, kanjiTarget: 20, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ." },
  { no: 7, title: "Bệnh viện", jpTitle: "病院", topic: "Triệu chứng, bộ phận cơ thể, khám bệnh, thuốc & dặn dò của bác sĩ", vocabTarget: 92, kanjiTarget: 20, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Đã tách riêng — không còn gộp Bưu điện & Hành chính như bản cũ." },
  { no: 8, title: "Thủ tục hành chính & Bưu điện", jpTitle: "手続きと郵便局", topic: "Giấy tờ ở shiyakusho, thẻ cư trú, gửi bưu phẩm, điền form — gồm cả 職員室・事務室・掲示板・担当 được chuyển từ Bài 1 sang đây vì đúng lúc cần dùng", vocabTarget: 88, kanjiTarget: 18, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Bài mới tách ra từ Bài 9 cũ bị dồn quá tải." },
  { no: 9, title: "Việc làm thêm", jpTitle: "アルバイト", topic: "Tìm baito, phỏng vấn, ca làm, lương, xin nghỉ & đổi ca", vocabTarget: 96, kanjiTarget: 20, grammarTarget: 8, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ." },
  { no: 10, title: "Ngân hàng & Bưu điện nâng cao", jpTitle: "銀行", topic: "Mở tài khoản, chuyển tiền, rút & gửi tiền, ATM, phí & lãi", vocabTarget: 90, kanjiTarget: 19, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ." },
  { no: 11, title: "Du lịch", jpTitle: "旅行", topic: "Đặt phòng, hỏi thông tin du lịch, lịch trình, sự cố khi đi chơi", vocabTarget: 98, kanjiTarget: 21, grammarTarget: 8, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ." },
  { no: 12, title: "Thời tiết & Bốn mùa", jpTitle: "天気と四季", topic: "Dự báo thời tiết, mùa & trang phục theo mùa, nói cảm nhận về thời tiết", vocabTarget: 94, kanjiTarget: 20, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Hữu ích trực tiếp cho chuyến đi Nhật tháng 1." },
  { no: 13, title: "Quy định & Nội quy", jpTitle: "ルール", topic: "Nội quy trường / chỗ làm / nhà ở, cấm & bắt buộc, xin phép nâng cao (〜てはいけません, 〜なければなりません)", vocabTarget: 92, kanjiTarget: 18, grammarTarget: 8, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Tách riêng từ cụm bài 12–15 cũ vốn bị dồn vào 1 mục." },
  { no: 14, title: "Mô tả nâng cao", jpTitle: "描写", topic: "Tính từ nâng cao, so sánh hơn / nhất, mô tả người & vật chi tiết", vocabTarget: 96, kanjiTarget: 20, grammarTarget: 8, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Tách riêng từ cụm bài 12–15 cũ." },
  { no: 15, title: "Ý kiến, Kế hoạch & Dự định", jpTitle: "意見と予定", topic: "Nói ý kiến (〜と思います), dự định (〜つもりです), kinh nghiệm (〜たことがあります), cho / nhận (あげる・もらう・くれる)", vocabTarget: 94, kanjiTarget: 19, grammarTarget: 7, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Đây là nhóm ngữ pháp lõi của N4." },
  { no: 16, title: "Tổng ôn N4 + Cầu nối N4+", jpTitle: "総まとめとN4+", topic: "Ôn tổng hợp toàn bộ N5→N4, đề thi thử kiểu JLPT N4, cộng phần cầu nối: từ đời sống trình độ đầu N3 hay dùng nhất + ngữ pháp rút gọn 〜ちゃう, 〜なきゃ, 〜とく", vocabTarget: 147, kanjiTarget: 20, grammarTarget: 8, status: "done", note: "Đã làm xong đầy đủ trong trang này theo đúng format Bài 1 — chọn ở Trang chủ. Bài chốt lộ trình: phần 'cầu nối' là đúng phần '+' trong N4+." },
];

export const ROADMAP_TOTALS = {
  lessons: ROADMAP_LESSONS.length,
  vocab: ROADMAP_LESSONS.reduce((n, l) => n + l.vocabTarget, 0),
  kanji: ROADMAP_LESSONS.reduce((n, l) => n + l.kanjiTarget, 0),
  grammar: ROADMAP_LESSONS.reduce((n, l) => n + l.grammarTarget, 0),
};

/** Đối chiếu chuẩn JLPT N4 thường dùng với mục tiêu của lộ trình này. */
export const N4_COVERAGE: { item: string; standard: string; roadmap: string; check: string }[] = [
  { item: "Từ vựng", standard: "Khoảng 1.500 từ", roadmap: `${ROADMAP_TOTALS.vocab} mục học (từ lõi + động từ + từ mở rộng đúng ngữ cảnh)`, check: "Đếm trực tiếp từ file nội dung của từng bài, lọc trùng lặp giữa các bài — từ nào trùng chỉ tính 1 lần." },
  { item: "Kanji", standard: "Khoảng 300 chữ", roadmap: `${ROADMAP_TOTALS.kanji} chữ`, check: "Chỉ tính kanji xuất hiện thật trong từ vựng của bài đó — không học kanji rời rạc không có từ để dùng." },
  { item: "Ngữ pháp", standard: "Khoảng 110 mẫu", roadmap: `${ROADMAP_TOTALS.grammar} mẫu / cụm mẫu`, check: "Mỗi mẫu bắt buộc có: công thức + 3 ví dụ chỉ dùng từ của bài + 1 câu xuất hiện thật trong hội thoại của bài (như mẫu 次の〜 ở Bài 1)." },
  { item: "Động từ", standard: "Đủ các thể ます・て・た・ない・辞書形 để làm ngữ pháp N4", roadmap: "Mỗi bài đều có mục Động từ riêng với cấu trúc + trợ từ + thể ます / て", check: "Động từ nằm ngay trong từ vựng của bài, không tách rời — lỗi thiếu động từ cơ bản của bản cũ không lặp lại." },
  { item: "Nghe – Hội thoại – Đọc", standard: "Nghe hiểu & đọc hiểu là 2/3 bài thi N4", roadmap: "Mỗi bài đủ 6 phần: Học / Luyện nghe / Luyện nói / Hội thoại / Đọc hiểu / Bài tập thêm", check: "Hội thoại, bài nghe và bài đọc của 1 bài chỉ dùng từ đã dạy trong chính bài đó (+ tối đa 3 từ được dạy trước ở mục chuẩn bị) — không còn từ mới bất ngờ." },
  { item: "Ôn tập xoắn ốc", standard: "—", roadmap: "Từ & ngữ pháp của bài trước xuất hiện lại trong hội thoại / bài đọc của bài sau", check: "Mỗi bài mới phải dùng lại nội dung bài cũ ít nhất 1 lần, gắn với chủ đề của bài mới." },
  { item: "Đo mức đạt", standard: "Đề thi JLPT N4 thật", roadmap: "Giữ lại workbook + bài kiểm tra N4 đã có, thêm đề thi thử ở Bài 16", check: "Học xong lộ trình thì làm đề thi thử N4 ở Bài 16 để tự đo — đó là bằng chứng đạt hay chưa, không phải lời hứa." },
  { item: "Phần '+' (N4+)", standard: "Vượt N4, chạm đầu N3 đời sống", roadmap: "Bài 16: từ đời sống đầu N3 hay dùng nhất + ngữ pháp rút gọn 〜ちゃう / 〜なきゃ / 〜とく", check: "Tách riêng thành mục 'Cầu nối N4+' để phân biệt rõ với phần lõi N4 bắt buộc." },
];

/** Format Bài 1 = mẫu chuẩn áp dụng cho mọi bài (điểm 2 đã chốt "đúng"). */
export const FORMAT_CHECKLIST: string[] = [
  "Đủ 6 tab: Học / Luyện nghe / Luyện nói / Hội thoại / Đọc hiểu / Bài tập thêm",
  "Mục Học có: Mục tiêu (Can-do) – Từ vựng – Động từ – Flashcard – Kanji – Số đếm – Ngữ pháp – Lỗi thường gặp",
  "Flashcard chọn được học nhóm từ vựng nào, động từ nào; thẻ động từ có cấu trúc + cách dùng + thể ます / て",
  "Hội thoại bong bóng trái – phải, 2 nhân vật tĩnh, có Dịch Việt / Ẩn chữ / Nhập vai / Tốc độ 0.5x–1.5x / Chọn giọng / Nghỉ giữa câu",
  "Che từ / che nghĩa ở Từ vựng, Động từ và Kanji; bật / tắt Furigana toàn trang, lựa chọn được lưu lại",
  "Audio theo đúng engine của repo nihon-go: tự chọn giọng Nhật tốt nhất, 2 giọng cho hội thoại, ngắt câu & nghỉ giữa lượt thoại tự nhiên",
  "Nút bật / tắt Dark mode, bảng màu sáng / tối đúng của repo nihon-go",
  "Tiến độ (Đã nhớ / Chưa nhớ, điểm quiz cao nhất) được lưu lại giữa các lần học",
];

/** Cấu trúc repo được giữ nguyên (điểm 3 đã chốt "đúng"). */
export const REPO_KEEP: string[] = [
  "Giữ nguyên React + Vite + TypeScript của repo nihon-go — không viết lại từ đầu, không đổi framework",
  "Nội dung bài học nằm ở file dữ liệu riêng (content / roadmap) — thêm bài mới = thêm file dữ liệu, không sửa logic hiển thị",
  "Chỉ bổ sung vào src/features (hiển thị bài học) và src/lib (audio, furigana) đúng các tính năng trong format mẫu ở trên",
  "Workbook 12 bộ và bài kiểm tra N4 đã có trong web được giữ lại nguyên — đó là phần dùng để đo mức đạt N4",
];

/** Hướng dẫn cập nhật lên repo — điểm 4: làm xong xuôi mới hướng dẫn, và đây là bản hướng dẫn đó. */
export const REPO_GUIDE_STEPS: { title: string; body: string; code?: string }[] = [
  {
    title: "Bước 1 · Lấy bản mới nhất và tạo nhánh riêng",
    body: "Mở VS Code, mở thư mục repo nihon-go trên máy bạn. Mở Terminal trong VS Code (Ctrl + `) và chạy 2 lệnh dưới đây. Làm trên nhánh riêng để bản đang chạy trên web không bị ảnh hưởng trong lúc bạn kiểm tra.",
    code: "git pull origin main\ngit checkout -b feat/full-rebuild-n5-n4plus",
  },
  {
    title: "Bước 2 · Giải nén file source và copy đè đúng chỗ",
    body: "Giải nén file zip source code được gửi kèm khi bản full hoàn thành. Copy đè các file trong zip vào đúng thư mục trong repo theo danh sách file đi kèm trong zip (file nào ghi 'thêm mới' thì để nguyên vào, file nào ghi 'ghi đè' thì chép đè). Không xoá thư mục nào khác ngoài danh sách đó.",
  },
  {
    title: "Bước 3 · Cài lại thư viện và sinh lại nội dung",
    body: "Chạy lần lượt 2 lệnh này trong Terminal. Lệnh đầu cài đúng phiên bản thư viện, lệnh thứ hai sinh lại dữ liệu bài học từ các file content mới.",
    code: "npm ci\nnpm run content",
  },
  {
    title: "Bước 4 · Kiểm tra tự động và build thử",
    body: "Chạy kiểm tra và build thử. Cả hai đều phải chạy xong không báo lỗi đỏ thì mới sang bước tiếp theo. Nếu có lỗi, chụp màn hình dòng lỗi đó gửi lại để được sửa — đừng cố đẩy lên khi build đang lỗi.",
    code: "npm test\nnpm run build",
  },
  {
    title: "Bước 5 · Mở thử web trên máy bạn",
    body: "Chạy lệnh dưới đây rồi mở địa chỉ web hiện ra trong Terminal (thường là http://localhost:5173). Bấm qua đủ 16 bài ở trang chọn bài, mở thử flashcard, hội thoại và nút dark mode. Thấy ổn hết mới đẩy lên.",
    code: "npm run dev",
  },
  {
    title: "Bước 6 · Lưu lại và đẩy nhánh lên GitHub",
    body: "Khi đã kiểm tra xong, chạy 3 lệnh này để lưu toàn bộ thay đổi và đẩy nhánh mới lên GitHub của bạn.",
    code: "git add .\ngit commit -m \"feat: rebuild full web N5 to N4+ (16 bai)\"\ngit push origin feat/full-rebuild-n5-n4plus",
  },
  {
    title: "Bước 7 · Tạo Pull Request và merge vào main",
    body: "Mở repo trên GitHub, bạn sẽ thấy nút 'Compare & pull request' cho nhánh vừa đẩy — bấm vào, kiểm tra lại danh sách file thay đổi, rồi bấm 'Create pull request' và 'Merge pull request'. Sau khi merge, Vercel sẽ tự deploy lại web mới từ nhánh main, bạn không cần làm thêm gì. Nếu web không tự cập nhật sau vài phút, vào Vercel kiểm tra mục Deployments xem có báo lỗi không.",
  },
];

/* ================= GÓI BÀI HỌC (nhiều bài trong 1 web) =================
   Mỗi bài là 1 LessonContent đầy đủ theo đúng format Bài 1 đã chốt.
   Ví dụ, hội thoại, bài nghe và bài đọc của 1 bài chỉ dùng từ đã dạy
   trong chính bài đó, cộng vài từ của bài trước (ôn xoắn ốc) và tối đa
   3 từ được dạy trước ở mục chuẩn bị của từng hội thoại. */

export interface NumberTableData {
  title: string;
  rows: { label: string; jp: string; reading: string }[];
}

export interface LessonContent {
  id: string;
  no: number;
  jpKicker: string;
  titleVi: string;
  headerBlurb: string;
  vocabSub: string;
  verbsSub: string;
  grammarSub: string;
  numbersTitle: string;
  numbersSub: string;
  numberTables: NumberTableData[];
  cando: { jp: string; vi: string }[];
  vocabGroups: VocabGroup[];
  verbs: VerbItem[];
  kanji: KanjiItem[];
  grammar: GrammarItem[];
  comparisonTables?: GrammarComparisonTable[];
  mistakes: { wrong: string; right: string; why: string }[];
  dialogues: Dialogue[];
  listening: ListeningItem[];
  reading: ReadingData;
  readings?: ReadingData[];
  quiz: QuizQuestion[];
  allWords: { id: string; jp: string; reading: string; vi: string }[];
}

function buildAllWords(
  groups: VocabGroup[],
  verbs: VerbItem[],
): { id: string; jp: string; reading: string; vi: string }[] {
  return [
    ...groups.flatMap((g) => g.items),
    ...verbs.map((v) => ({ id: v.id, jp: v.jp, reading: v.reading, vi: v.vi })),
  ];
}

export const LESSON1: LessonContent = {
  id: "l1",
  no: 1,
  jpKicker: "学校《がっこう》",
  titleVi: "Trường học",
  headerBlurb:
    "Bài mẫu đã chốt format của lộ trình đầy đủ 16 bài N5 → N4+ — xem tab “Lộ trình N4+” để thấy bảng đối chiếu mục tiêu với chuẩn N4 và cách kiểm chứng, và tab “Hướng dẫn lên repo” để tự cập nhật lên GitHub.",
  vocabSub:
    "45 từ lõi theo 5 nhóm + 3 từ mô tả giữ lại. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ nằm ngay trong vốn từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ dùng ngay trong lớp học.",
  grammarSub:
    "4 cụm, mỗi cụm 1 mẫu chính. Mọi ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là nghe thấy ngay.",
  numbersTitle: "Số đếm – tuổi – ngày tháng",
  numbersSub:
    "Đọc số theo đúng cách đọc đặc biệt của tiếng Nhật, nhất là ngày 1–10 và tuổi 20 (はたち).",
  numberTables: [
    { title: "Số đếm", rows: NUMBERS.map((n) => ({ label: String(n.n), jp: n.jp, reading: n.reading })) },
    { title: "Tuổi (〜歳)", rows: AGES.map((a) => ({ label: a.age, jp: a.jp, reading: a.reading })) },
    { title: "Ngày trong tháng", rows: DAYS.map((d) => ({ label: d.day, jp: d.jp, reading: d.reading })) },
    { title: "Tháng", rows: MONTHS.map((m) => ({ label: m.month, jp: m.jp, reading: m.reading })) },
  ],
  cando: CANDO,
  vocabGroups: VOCAB_GROUPS,
  verbs: VERBS,
  kanji: KANJI,
  grammar: GRAMMAR,
  mistakes: MISTAKES,
  dialogues: DIALOGUES,
  listening: LISTENING,
  reading: READING,
  quiz: QUIZ,
  allWords: ALL_WORDS,
};

/* ================= BÀI 2 · コンビニ (KONBINI) =================
   Làm theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1
   (行く・来る・聞く・読む・見る・話す・勉強する, 〜てください, 〜ましょう,
   các từ thời gian) trong hội thoại và bài đọc. */

export const L2_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l2-vao-cua-hang",
    title: "Vào cửa hàng & chào hỏi",
    items: [
      { id: "l2v-konbini", jp: "コンビニ", reading: "コンビニ", vi: "cửa hàng tiện lợi", ex: "コンビニへ 行《い》きます。", exVi: "Tôi đi đến cửa hàng tiện lợi." },
      { id: "l2v-irasshaimase", jp: "いらっしゃいませ", reading: "いらっしゃいませ", vi: "xin chào quý khách (nhân viên nói khi khách vào)", ex: "店員《てんいん》は「いらっしゃいませ」と 言《い》います。", exVi: "Nhân viên nói: “Xin chào quý khách.”" },
      { id: "l2v-tenin", jp: "店員", reading: "てんいん", vi: "nhân viên cửa hàng", ex: "店員《てんいん》に 聞《き》きます。", exVi: "Tôi hỏi nhân viên cửa hàng." },
      { id: "l2v-okyaku", jp: "お客さん", reading: "おきゃくさん", vi: "khách hàng", ex: "お客《きゃく》さんは コンビニへ 来《き》ます。", exVi: "Khách hàng đến cửa hàng tiện lợi." },
      { id: "l2v-iriguchi", jp: "入口", reading: "いりぐち", vi: "lối vào", ex: "入口《いりぐち》は ここです。", exVi: "Lối vào ở đây." },
      { id: "l2v-deguchi", jp: "出口", reading: "でぐち", vi: "lối ra", ex: "出口《でぐち》は あそこです。", exVi: "Lối ra ở đằng kia." },
      { id: "l2v-reji", jp: "レジ", reading: "レジ", vi: "quầy thu ngân", ex: "レジは 入口《いりぐち》の 近《ちか》くです。", exVi: "Quầy thu ngân ở gần lối vào." },
      { id: "l2v-fukuro", jp: "袋", reading: "ふくろ", vi: "túi đựng đồ", ex: "袋《ふくろ》を ください。", exVi: "Cho tôi một cái túi." },
    ],
  },
  {
    id: "l2-do-an",
    title: "Đồ ăn & đồ uống",
    items: [
      { id: "l2v-onigiri", jp: "おにぎり", reading: "おにぎり", vi: "cơm nắm", ex: "おにぎりを 買《か》います。", exVi: "Tôi mua cơm nắm." },
      { id: "l2v-pan", jp: "パン", reading: "パン", vi: "bánh mì", ex: "パンを 一《ひと》つ ください。", exVi: "Cho tôi một cái bánh mì." },
      { id: "l2v-oishii", jp: "おいしい", reading: "おいしい", vi: "ngon", ex: "この アイスは おいしいです。", exVi: "Cây kem này ngon." },
      { id: "l2v-bentou", jp: "お弁当", reading: "おべんとう", vi: "cơm hộp", ex: "お弁当《べんとう》を 食《た》べます。", exVi: "Tôi ăn cơm hộp." },
      { id: "l2v-sando", jp: "サンドイッチ", reading: "サンドイッチ", vi: "bánh sandwich", ex: "サンドイッチは 三百二十円《さんびゃくにじゅうえん》です。", exVi: "Bánh sandwich giá 320 yên." },
      { id: "l2v-koohii", jp: "コーヒー", reading: "コーヒー", vi: "cà phê", ex: "朝《あさ》、コーヒーを 飲《の》みます。", exVi: "Buổi sáng, tôi uống cà phê." },
      { id: "l2v-ocha", jp: "お茶", reading: "おちゃ", vi: "trà", ex: "お茶《ちゃ》を 飲《の》みます。", exVi: "Tôi uống trà." },
      { id: "l2v-mizu", jp: "水", reading: "みず", vi: "nước", ex: "水《みず》を ください。", exVi: "Cho tôi nước." },
      { id: "l2v-juusu", jp: "ジュース", reading: "ジュース", vi: "nước trái cây", ex: "ジュースも ください。", exVi: "Cho tôi thêm nước trái cây nữa." },
      { id: "l2v-okashi", jp: "お菓子", reading: "おかし", vi: "bánh kẹo", ex: "お菓子《かし》を 買《か》います。", exVi: "Tôi mua bánh kẹo." },
      { id: "l2v-aisu", jp: "アイス", reading: "アイス", vi: "kem", ex: "アイスは 二百円《にひゃくえん》です。", exVi: "Kem giá 200 yên." },
      { id: "l2v-tamago", jp: "卵", reading: "たまご", vi: "trứng", ex: "卵《たまご》を 食《た》べます。", exVi: "Tôi ăn trứng." },
      { id: "l2v-gyuunyuu", jp: "牛乳", reading: "ぎゅうにゅう", vi: "sữa", ex: "牛乳《ぎゅうにゅう》を 飲《の》みます。", exVi: "Tôi uống sữa." },
    ],
  },
  {
    id: "l2-do-dung",
    title: "Đồ dùng hằng ngày",
    items: [
      { id: "l2v-shinbun", jp: "新聞", reading: "しんぶん", vi: "báo", ex: "新聞《しんぶん》を 読《よ》みます。", exVi: "Tôi đọc báo." },
      { id: "l2v-zasshi", jp: "雑誌", reading: "ざっし", vi: "tạp chí", ex: "雑誌《ざっし》を 見《み》ます。", exVi: "Tôi xem tạp chí." },
      { id: "l2v-denchi", jp: "電池", reading: "でんち", vi: "pin", ex: "電池《でんち》を 買《か》います。", exVi: "Tôi mua pin." },
      { id: "l2v-kasa", jp: "傘", reading: "かさ", vi: "ô / dù", ex: "傘《かさ》は ありますか。", exVi: "Có ô không ạ?" },
      { id: "l2v-teisshu", jp: "ティッシュ", reading: "ティッシュ", vi: "khăn giấy", ex: "ティッシュを ください。", exVi: "Cho tôi khăn giấy." },
      { id: "l2v-shanpuu", jp: "シャンプー", reading: "シャンプー", vi: "dầu gội", ex: "シャンプーを 買《か》います。", exVi: "Tôi mua dầu gội." },
      { id: "l2v-sekken", jp: "石鹸", reading: "せっけん", vi: "xà phòng", ex: "石鹸《せっけん》を 買《か》います。", exVi: "Tôi mua xà phòng." },
      { id: "l2v-hasami", jp: "はさみ", reading: "はさみ", vi: "cái kéo", ex: "はさみは ありますか。", exVi: "Có kéo không ạ?" },
      { id: "l2v-towel", jp: "タオル", reading: "タオル", vi: "khăn tắm / khăn mặt", ex: "タオルを 買《か》います。", exVi: "Tôi mua khăn." },
    ],
  },
  {
    id: "l2-hoi-gia",
    title: "Hỏi giá & số lượng",
    items: [
      { id: "l2v-ikura", jp: "いくら", reading: "いくら", vi: "bao nhiêu tiền", ex: "これは いくらですか。", exVi: "Cái này bao nhiêu tiền?" },
      { id: "l2v-en", jp: "円", reading: "えん", vi: "yên (đơn vị tiền Nhật)", ex: "五百円《ごひゃくえん》です。", exVi: "Là 500 yên." },
      { id: "l2v-ikutsu", jp: "いくつ", reading: "いくつ", vi: "mấy cái / bao nhiêu cái", ex: "おにぎりを いくつ 買《か》いますか。", exVi: "Bạn mua mấy cái cơm nắm?" },
      { id: "l2v-hitotsu", jp: "一つ", reading: "ひとつ", vi: "một cái", ex: "一《ひと》つ ください。", exVi: "Cho tôi một cái." },
      { id: "l2v-futatsu", jp: "二つ", reading: "ふたつ", vi: "hai cái", ex: "二《ふた》つ 買《か》います。", exVi: "Tôi mua hai cái." },
      { id: "l2v-mittsu", jp: "三つ", reading: "みっつ", vi: "ba cái", ex: "三《みっ》つ ください。", exVi: "Cho tôi ba cái." },
      { id: "l2v-zenbu", jp: "全部", reading: "ぜんぶ", vi: "tất cả / tổng cộng", ex: "全部《ぜんぶ》で いくらですか。", exVi: "Tổng cộng là bao nhiêu tiền?" },
      { id: "l2v-yasui", jp: "安い", reading: "やすい", vi: "rẻ", ex: "この パンは 安《やす》いです。", exVi: "Cái bánh mì này rẻ." },
      { id: "l2v-takai", jp: "高い", reading: "たかい", vi: "đắt / cao", ex: "この お弁当《べんとう》は 高《たか》いです。", exVi: "Hộp cơm này đắt." },
      { id: "l2v-ookii", jp: "大きい", reading: "おおきい", vi: "to / lớn", ex: "大《おお》きい パンを ください。", exVi: "Cho tôi cái bánh mì to." },
      { id: "l2v-chiisai", jp: "小さい", reading: "ちいさい", vi: "nhỏ", ex: "小《ちい》さい パンも あります。", exVi: "Cũng có bánh mì nhỏ." },
    ],
  },
  {
    id: "l2-thanh-toan",
    title: "Thanh toán",
    items: [
      { id: "l2v-okaikei", jp: "お会計", reading: "おかいけい", vi: "thanh toán / tính tiền", ex: "お会計《かいけい》、お願《ねが》いします。", exVi: "Làm ơn tính tiền giúp tôi." },
      { id: "l2v-genkin", jp: "現金", reading: "げんきん", vi: "tiền mặt", ex: "現金《げんきん》で 払《はら》います。", exVi: "Tôi trả bằng tiền mặt." },
      { id: "l2v-kaado", jp: "カード", reading: "カード", vi: "thẻ (thẻ ngân hàng / thẻ thanh toán)", ex: "カードで 払《はら》います。", exVi: "Tôi trả bằng thẻ." },
      { id: "l2v-otsuri", jp: "お釣り", reading: "おつり", vi: "tiền thừa / tiền thối lại", ex: "お釣《つ》りは 七百六十円《ななひゃくろくじゅうえん》です。", exVi: "Tiền thừa là 760 yên." },
      { id: "l2v-pointo", jp: "ポイント", reading: "ポイント", vi: "điểm tích lũy (thẻ điểm)", ex: "ポイントカードは ありますか。", exVi: "Bạn có thẻ điểm không?" },
      { id: "l2v-kore", jp: "これ", reading: "これ", vi: "cái này (gần người nói)", ex: "これを ください。", exVi: "Cho tôi cái này." },
      { id: "l2v-sore", jp: "それ", reading: "それ", vi: "cái đó (gần người nghe)", ex: "それも ください。", exVi: "Cho tôi thêm cái đó nữa." },
      { id: "l2v-are", jp: "あれ", reading: "あれ", vi: "cái kia (xa cả hai)", ex: "あれは いくらですか。", exVi: "Cái kia bao nhiêu tiền?" },
      { id: "l2v-dore", jp: "どれ", reading: "どれ", vi: "cái nào", ex: "どれが 安《やす》いですか。", exVi: "Cái nào rẻ?" },
    ],
  },
];

export const L2_VERBS: VerbItem[] = [
  { id: "l2vb-kau", jp: "買う", reading: "かう", group: "I", particle: "〜を 買う", structure: "[Cái gì] を [Số lượng] 買います", masu: "買います", te: "買って", usage: "Đặt món đồ trước を, số lượng (mấy cái) đặt ngay trước động từ: おにぎりを二つ買います. Đây là phía người mua — ngược với 売る (bán) là phía cửa hàng.", vi: "mua", ex: "おにぎりを 買《か》います。", exVi: "Tôi mua cơm nắm." },
  { id: "l2vb-taberu", jp: "食べる", reading: "たべる", group: "II", particle: "〜を 食べる", structure: "[Món ăn] を 食べます", masu: "食べます", te: "食べて", usage: "Đặt món ăn trước を. Nhóm II bỏ る: たべる → たべます / たべて. Mẫu rủ rê của Bài 1 dùng được ngay: 一緒に食べましょう.", vi: "ăn", ex: "お弁当《べんとう》を 食《た》べます。", exVi: "Tôi ăn cơm hộp." },
  { id: "l2vb-nomu", jp: "飲む", reading: "のむ", group: "I", particle: "〜を 飲む", structure: "[Đồ uống] を 飲みます", masu: "飲みます", te: "飲んで", usage: "Đặt đồ uống trước を. Nhóm I đuôi む giống 読む của Bài 1: ます là みます, thể て đổi thành んで: のむ → のんで.", vi: "uống", ex: "コーヒーを 飲《の》みます。", exVi: "Tôi uống cà phê." },
  { id: "l2vb-harau", jp: "払う", reading: "はらう", group: "I", particle: "[Tiền] を / [Cách] で 払う", structure: "[Tổng tiền] を [Tiền mặt / Thẻ] で 払います", masu: "払います", te: "払って", usage: "Hai vị trí phải nhớ: số tiền trả đi với を, cách trả (tiền mặt, thẻ) đi với で. Ví dụ: 現金で払います = trả bằng tiền mặt. Đừng dùng に cho cách trả.", vi: "trả tiền / thanh toán", ex: "現金《げんきん》で 払《はら》います。", exVi: "Tôi trả bằng tiền mặt." },
  { id: "l2vb-uru", jp: "売る", reading: "うる", group: "I", particle: "〜を 売る", structure: "[Cửa hàng] は [Đồ] を 売ります", masu: "売ります", te: "売って", usage: "Đây là phía cửa hàng bán ra, ngược với 買う (phía khách mua vào). Chủ ngữ thường là cửa hàng hoặc nhân viên: コンビニはパンを売ります.", vi: "bán", ex: "コンビニは おにぎりを 売《う》ります。", exVi: "Cửa hàng tiện lợi bán cơm nắm." },
  { id: "l2vb-hairu", jp: "入る", reading: "はいる", group: "I", particle: "〜へ / 〜に 入る", structure: "[Nơi] へ 入ります", masu: "入ります", te: "入って", usage: "Đi vào bên trong một nơi: nơi đến đi với へ hoặc に. Là cặp ngược với 出る (đi ra). Chữ 入 còn có trong 入口 (lối vào).", vi: "vào / đi vào", ex: "コンビニへ 入《はい》ります。", exVi: "Tôi đi vào cửa hàng tiện lợi." },
  { id: "l2vb-deru", jp: "出る", reading: "でる", group: "II", particle: "〜を 出る", structure: "[Nơi] を 出ます", masu: "出ます", te: "出て", usage: "Rời khỏi một nơi thì nơi đó đi với を — khác với 行く (đi đến, dùng へ). Nhóm II bỏ る: でる → でます / でて. Chữ 出 còn có trong 出口 (lối ra).", vi: "ra / đi ra, rời khỏi", ex: "コンビニを 出《で》ます。", exVi: "Tôi đi ra khỏi cửa hàng tiện lợi." },
  { id: "l2vb-atatameru", jp: "温める", reading: "あたためる", group: "II", particle: "〜を 温める", structure: "[Đồ ăn] を 温めます", masu: "温めます", te: "温めて", usage: "Hâm nóng đồ ăn bằng lò vi sóng ở konbini. Khi nhờ nhân viên: 温めてください (mẫu 〜てください của Bài 1). Nhân viên thường hỏi lại: 温めますか.", vi: "hâm nóng", ex: "お弁当《べんとう》を 温《あたた》めます。", exVi: "Tôi hâm nóng cơm hộp." },
  { id: "l2vb-motsu", jp: "持つ", reading: "もつ", group: "I", particle: "〜を 持つ", structure: "[Đồ] を 持ちます / 持っています", masu: "持ちます", te: "持って", usage: "Cầm, mang theo. Dạng 持っています nghĩa là 'đang có' (trạng thái): ポイントカードを持っていますか = bạn có thẻ điểm không — câu nhân viên konbini hỏi rất hay gặp.", vi: "cầm / mang / có", ex: "ポイントカードを 持《も》っています。", exVi: "Tôi có thẻ điểm." },
  { id: "l2vb-iu", jp: "言う", reading: "いう", group: "I", particle: "〜と 言う", structure: "[Câu nói] と 言います", masu: "言います", te: "言って", usage: "Trích lại lời ai nói thì đặt nguyên câu nói trước と: 店員は「いらっしゃいませ」と言います. Thể て là いって.", vi: "nói (trích lời)", ex: "店員《てんいん》は「いらっしゃいませ」と 言《い》います。", exVi: "Nhân viên nói: “Xin chào quý khách.”" },
];

export const L2_KANJI: KanjiItem[] = [
  { char: "店", on: "テン", kun: "みせ", vi: "cửa hàng", compounds: [
    { jp: "店員", reading: "てんいん", vi: "nhân viên cửa hàng", inLesson: true },
    { jp: "店", reading: "みせ", vi: "cửa hàng / tiệm", inLesson: false },
  ]},
  { char: "買", on: "バイ", kun: "か・う", vi: "mua", compounds: [
    { jp: "買う", reading: "かう", vi: "mua", inLesson: true },
    { jp: "買い物", reading: "かいもの", vi: "việc mua sắm", inLesson: false },
  ]},
  { char: "食", on: "ショク", kun: "た・べる", vi: "ăn", compounds: [
    { jp: "食べる", reading: "たべる", vi: "ăn", inLesson: true },
    { jp: "食べ物", reading: "たべもの", vi: "đồ ăn", inLesson: false },
    { jp: "食事", reading: "しょくじ", vi: "bữa ăn", inLesson: false },
  ]},
  { char: "飲", on: "イン", kun: "の・む", vi: "uống", compounds: [
    { jp: "飲む", reading: "のむ", vi: "uống", inLesson: true },
    { jp: "飲み物", reading: "のみもの", vi: "đồ uống", inLesson: false },
  ]},
  { char: "入", on: "ニュウ", kun: "はい・る", vi: "vào", compounds: [
    { jp: "入る", reading: "はいる", vi: "vào / đi vào", inLesson: true },
    { jp: "入口", reading: "いりぐち", vi: "lối vào", inLesson: true },
  ]},
  { char: "出", on: "シュツ", kun: "で・る", vi: "ra", compounds: [
    { jp: "出る", reading: "でる", vi: "ra / rời khỏi", inLesson: true },
    { jp: "出口", reading: "でぐち", vi: "lối ra", inLesson: true },
  ]},
  { char: "円", on: "エン", kun: "まる", vi: "yên / tròn", compounds: [
    { jp: "円", reading: "えん", vi: "yên", inLesson: true },
    { jp: "百円", reading: "ひゃくえん", vi: "100 yên", inLesson: true },
    { jp: "千円", reading: "せんえん", vi: "1.000 yên", inLesson: true },
  ]},
  { char: "安", on: "アン", kun: "やす・い", vi: "rẻ / yên", compounds: [
    { jp: "安い", reading: "やすい", vi: "rẻ", inLesson: true },
    { jp: "安全", reading: "あんぜん", vi: "an toàn", inLesson: false },
  ]},
  { char: "高", on: "コウ", kun: "たか・い", vi: "cao / đắt", compounds: [
    { jp: "高い", reading: "たかい", vi: "đắt / cao", inLesson: true },
    { jp: "高校", reading: "こうこう", vi: "trường cấp 3", inLesson: false },
  ]},
  { char: "大", on: "ダイ", kun: "おお・きい", vi: "to / lớn", compounds: [
    { jp: "大きい", reading: "おおきい", vi: "to / lớn", inLesson: true },
    { jp: "大学", reading: "だいがく", vi: "đại học", inLesson: false },
  ]},
  { char: "小", on: "ショウ", kun: "ちい・さい", vi: "nhỏ", compounds: [
    { jp: "小さい", reading: "ちいさい", vi: "nhỏ", inLesson: true },
    { jp: "小学校", reading: "しょうがっこう", vi: "trường cấp 1", inLesson: false },
  ]},
  { char: "新", on: "シン", kun: "あたら・しい", vi: "mới", compounds: [
    { jp: "新聞", reading: "しんぶん", vi: "báo", inLesson: true },
    { jp: "新しい", reading: "あたらしい", vi: "mới", inLesson: false },
  ]},
  { char: "聞", on: "ブン", kun: "き・く", vi: "nghe / hỏi", compounds: [
    { jp: "新聞", reading: "しんぶん", vi: "báo", inLesson: true },
    { jp: "聞く", reading: "きく", vi: "nghe / hỏi (động từ Bài 1)", inLesson: false },
  ]},
  { char: "水", on: "スイ", kun: "みず", vi: "nước", compounds: [
    { jp: "水", reading: "みず", vi: "nước", inLesson: true },
    { jp: "水曜日", reading: "すいようび", vi: "thứ Tư", inLesson: false },
  ]},
  { char: "茶", on: "チャ", kun: "—", vi: "trà", compounds: [
    { jp: "お茶", reading: "おちゃ", vi: "trà", inLesson: true },
    { jp: "茶色", reading: "ちゃいろ", vi: "màu nâu", inLesson: false },
  ]},
  { char: "牛", on: "ギュウ", kun: "うし", vi: "bò", compounds: [
    { jp: "牛乳", reading: "ぎゅうにゅう", vi: "sữa", inLesson: true },
    { jp: "牛肉", reading: "ぎゅうにく", vi: "thịt bò", inLesson: false },
  ]},
  { char: "卵", on: "ラン", kun: "たまご", vi: "trứng", compounds: [
    { jp: "卵", reading: "たまご", vi: "trứng", inLesson: true },
    { jp: "卵焼き", reading: "たまごやき", vi: "trứng chiên cuộn", inLesson: false },
  ]},
  { char: "金", on: "キン", kun: "かね", vi: "tiền / vàng", compounds: [
    { jp: "現金", reading: "げんきん", vi: "tiền mặt", inLesson: true },
    { jp: "お金", reading: "おかね", vi: "tiền", inLesson: false },
    { jp: "金曜日", reading: "きんようび", vi: "thứ Sáu", inLesson: false },
  ]},
];

export const L2_CANDO: { jp: string; vi: string }[] = [
  { jp: "コンビニで 店員《てんいん》に 話《はな》すことが できます。", vi: "Vào konbini, nói chuyện được với nhân viên để mua đồ." },
  { jp: "「これは いくらですか」と 値段《ねだん》を 聞《き》くことが できます。", vi: "Hỏi được giá và nghe hiểu giá tiền tính bằng yên." },
  { jp: "「二《ふた》つ ください」と 数《かず》を 言《い》って 買《か》うことが できます。", vi: "Nói được số lượng bằng 〜つ để gọi / mua đúng số món mình cần." },
  { jp: "「温《あたた》めてください」と 頼《たの》むことが できます。", vi: "Nhờ nhân viên hâm nóng đồ ăn được bằng mẫu 〜てください." },
  { jp: "現金《げんきん》や カードで 払《はら》って、お釣《つ》りを もらうことが できます。", vi: "Thanh toán bằng tiền mặt hoặc thẻ và nhận lại tiền thừa được." },
];

export const L2_GRAMMAR: GrammarItem[] = [
  {
    id: "l2g-kore",
    title: "これ・それ・あれ・どれ",
    formula: "これ / それ / あれ は 〜です ・ どれ が 〜ですか",
    useVi: "これ = cái này (gần mình), それ = cái đó (gần người nghe), あれ = cái kia (xa cả hai), どれ = cái nào (để hỏi). Khi đứng trước danh từ thì đổi thành この・その・あの: このパンは…",
    examples: [
      { jp: "これは おにぎりです。", vi: "Đây là cơm nắm." },
      { jp: "それは 何《なに》ですか。", vi: "Cái đó là cái gì?" },
      { jp: "あれは 雑誌《ざっし》です。", vi: "Cái kia là tạp chí." },
    ],
    dialogueJp: "この サンドイッチは いくらですか。",
    dialogueVi: "Cái sandwich này bao nhiêu tiền? (Hội thoại 2)",
  },
  {
    id: "l2g-kudasai",
    title: "〜を ください",
    formula: "[Đồ vật] を ください ・ [Số lượng 〜つ] ください",
    useVi: "Mẫu gọi món / mua đồ cơ bản nhất ở cửa hàng: nêu món + をください. Thêm số lượng 〜つ ngay trước ください để nói số cái.",
    examples: [
      { jp: "おにぎりを ください。", vi: "Cho tôi cơm nắm." },
      { jp: "二《ふた》つ ください。", vi: "Cho tôi hai cái." },
      { jp: "袋《ふくろ》も ください。", vi: "Cho tôi thêm cái túi nữa." },
    ],
    dialogueJp: "二《ふた》つ ください。",
    dialogueVi: "Cho tôi hai cái. (Hội thoại 1)",
  },
  {
    id: "l2g-ikura",
    title: "〜は いくらですか",
    formula: "[Đồ vật] は いくらですか → [số tiền] 円《えん》です",
    useVi: "Hỏi giá: nêu món bằng は rồi いくらですか. Trả lời bằng số tiền + 円です. Giá tiền đọc theo bảng Số đếm – giá tiền của bài này.",
    examples: [
      { jp: "この パンは いくらですか。", vi: "Cái bánh mì này bao nhiêu tiền?" },
      { jp: "百八十円《ひゃくはちじゅうえん》です。", vi: "Là 180 yên." },
      { jp: "全部《ぜんぶ》で いくらですか。", vi: "Tổng cộng là bao nhiêu tiền?" },
    ],
    dialogueJp: "あの 雑誌《ざっし》は いくらですか。",
    dialogueVi: "Cuốn tạp chí kia bao nhiêu tiền? (Hội thoại 2)",
  },
  {
    id: "l2g-arimasu",
    title: "〜が あります",
    formula: "[Đồ vật] は / が ありますか → あります / ありません",
    useVi: "Hỏi cửa hàng còn món đó không và trả lời có / không có. Đây cũng là mẫu Bài 1 đã gặp trong câu 宿題はありますか.",
    examples: [
      { jp: "傘《かさ》は ありますか。", vi: "Có ô không ạ?" },
      { jp: "はい、あります。", vi: "Vâng, có ạ." },
      { jp: "電池《でんち》は ありません。", vi: "Pin thì không có." },
    ],
    dialogueJp: "すみません、おにぎりは ありますか。",
    dialogueVi: "Xin lỗi, có cơm nắm không ạ? (Hội thoại 1)",
  },
  {
    id: "l2g-mo",
    title: "〜も",
    formula: "[Đồ vật] も ください / [Người] も 〜ます",
    useVi: "「も」 nghĩa là 'cũng / thêm nữa': mua thêm món khác, hoặc người khác cũng làm cùng việc. Đặt も ngay sau món đồ / người đó, thay cho を・は.",
    examples: [
      { jp: "それも ください。", vi: "Cho tôi thêm cái đó nữa." },
      { jp: "電池《でんち》も ありますか。", vi: "Pin cũng có không ạ?" },
      { jp: "私《わたし》も 買《か》います。", vi: "Tôi cũng mua." },
    ],
    dialogueJp: "電池《でんち》も ありますか。",
    dialogueVi: "Pin cũng có không ạ? (Hội thoại 5)",
  },
  {
    id: "l2g-zenbu",
    title: "全部で 〜円です",
    formula: "全部《ぜんぶ》で [tổng tiền] 円《えん》です",
    useVi: "Câu nhân viên luôn nói khi tính tiền: 'tổng cộng là … yên'. Nghe được câu này là biết mình phải trả bao nhiêu.",
    examples: [
      { jp: "全部《ぜんぶ》で 二百四十円《にひゃくよんじゅうえん》です。", vi: "Tổng cộng là 240 yên." },
      { jp: "全部《ぜんぶ》で 千百円《せんひゃくえん》です。", vi: "Tổng cộng là 1.100 yên." },
      { jp: "全部《ぜんぶ》で 五百円《ごひゃくえん》です。", vi: "Tổng cộng là 500 yên." },
    ],
    dialogueJp: "全部《ぜんぶ》で 二百四十円《にひゃくよんじゅうえん》です。",
    dialogueVi: "Tổng cộng là 240 yên. (Hội thoại 1)",
  },
  {
    id: "l2g-de",
    title: "〜で 払います",
    formula: "[現金《げんきん》 / カード] で 払《はら》います",
    useVi: "Nói cách thanh toán: phương tiện (tiền mặt, thẻ) đi với trợ từ で. Khi đưa tờ tiền lớn, người Nhật hay nói luôn mệnh giá: 千円でお願いします.",
    examples: [
      { jp: "現金《げんきん》で 払《はら》います。", vi: "Tôi trả bằng tiền mặt." },
      { jp: "カードで 払《はら》います。", vi: "Tôi trả bằng thẻ." },
      { jp: "千円《せんえん》で お願《ねが》いします。", vi: "Cho tôi trả bằng tờ 1.000 yên." },
    ],
    dialogueJp: "現金《げんきん》で 払《はら》います。",
    dialogueVi: "Tôi trả bằng tiền mặt. (Hội thoại 5)",
  },
];

export const L2_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "これを いくらですか。",
    right: "これは いくらですか。",
    why: "Hỏi giá thì món đồ là chủ đề của câu nên đi với は, không dùng を. を chỉ dùng khi 'mua / lấy' món đó: これをください.",
  },
  {
    wrong: "おにぎりを 一《いち》つ ください。",
    right: "おにぎりを 一《ひと》つ ください。",
    why: "Đếm đồ vật bằng 〜つ có cách đọc riêng, không đọc theo số đếm thường: ひとつ・ふたつ・みっつ・よっつ…",
  },
  {
    wrong: "現金《げんきん》に 払《はら》います。",
    right: "現金《げんきん》で 払《はら》います。",
    why: "Cách thức / phương tiện thanh toán đi với で, giống 'bằng bút' ペンで書きます ở Bài 1. に là chỉ nơi đến / người nhận.",
  },
  {
    wrong: "おにぎりを 買《か》いますください。",
    right: "おにぎりを ください。 / おにぎりを 買《か》ってください。",
    why: "ください không đi sau thể ます. Muốn xin món đồ thì nói をください; muốn nhờ làm hành động thì dùng thể て + ください.",
  },
];

export const L2_DIALOGUES: Dialogue[] = [
  {
    id: "l2d1",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Mua cơm nắm, trả tiền mặt",
    scene: "Linh vào konbini mua 2 cái cơm nắm, trả bằng tờ 1.000 yên và nhận tiền thừa.",
    prepWordIds: ["l2v-onigiri", "l2v-futatsu", "l2v-otsuri"],
    lines: [
      { who: "teacher", jp: "いらっしゃいませ。", vi: "Xin chào quý khách." },
      { who: "student", jp: "すみません、おにぎりは ありますか。", vi: "Xin lỗi, có cơm nắm không ạ?" },
      { who: "teacher", jp: "ありますよ。ここです。", vi: "Có chứ. Ở đây này." },
      { who: "student", jp: "二《ふた》つ ください。", vi: "Cho tôi hai cái." },
      { who: "teacher", jp: "全部《ぜんぶ》で 二百四十円《にひゃくよんじゅうえん》です。", vi: "Tổng cộng là 240 yên." },
      { who: "student", jp: "千円《せんえん》で お願《ねが》いします。", vi: "Cho tôi trả bằng tờ 1.000 yên." },
      { who: "teacher", jp: "お釣《つ》りは 七百六十円《ななひゃくろくじゅうえん》です。", vi: "Tiền thừa của bạn là 760 yên." },
      { who: "student", jp: "ありがとうございます。", vi: "Cảm ơn bạn." },
    ],
  },
  {
    id: "l2d2",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Hỏi giá trước khi mua",
    scene: "Linh hỏi giá sandwich và tạp chí, rồi chỉ mua sandwich.",
    prepWordIds: ["l2v-sando", "l2v-zasshi", "l2v-ikura"],
    lines: [
      { who: "student", jp: "すみません、この サンドイッチは いくらですか。", vi: "Xin lỗi, cái sandwich này bao nhiêu tiền?" },
      { who: "teacher", jp: "三百二十円《さんびゃくにじゅうえん》です。", vi: "Là 320 yên." },
      { who: "student", jp: "あの 雑誌《ざっし》は いくらですか。", vi: "Cuốn tạp chí kia bao nhiêu tiền?" },
      { who: "teacher", jp: "五百五十円《ごひゃくごじゅうえん》です。", vi: "Là 550 yên." },
      { who: "student", jp: "じゃあ、サンドイッチを ください。雑誌《ざっし》は いいです。", vi: "Vậy cho tôi sandwich. Tạp chí thì thôi ạ." },
      { who: "teacher", jp: "ありがとうございます。三百二十円《さんびゃくにじゅうえん》です。", vi: "Cảm ơn bạn. Là 320 yên." },
    ],
  },
  {
    id: "l2d3",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Mua cơm hộp, nhờ hâm nóng",
    scene: "Linh mua cơm hộp, nhờ nhân viên hâm nóng và xin thêm túi.",
    prepWordIds: ["l2v-bentou", "l2vb-atatameru", "l2v-fukuro"],
    lines: [
      { who: "teacher", jp: "いらっしゃいませ。", vi: "Xin chào quý khách." },
      { who: "student", jp: "この お弁当《べんとう》を ください。", vi: "Cho tôi hộp cơm này." },
      { who: "teacher", jp: "温《あたた》めますか。", vi: "Bạn có muốn hâm nóng không?" },
      { who: "student", jp: "はい、お願《ねが》いします。あと、袋《ふくろ》も ください。", vi: "Vâng, nhờ bạn. À, cho tôi thêm cái túi nữa." },
      { who: "teacher", jp: "全部《ぜんぶ》で 五百円《ごひゃくえん》です。", vi: "Tổng cộng là 500 yên." },
      { who: "student", jp: "カードで 払《はら》います。", vi: "Tôi trả bằng thẻ." },
      { who: "teacher", jp: "ありがとうございます。", vi: "Cảm ơn bạn." },
    ],
  },
  {
    id: "l2d4",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Thẻ điểm và trả bằng thẻ",
    scene: "Linh mua cà phê, nhân viên hỏi thẻ điểm trước khi thanh toán.",
    prepWordIds: ["l2v-koohii", "l2v-pointo", "l2v-kaado"],
    lines: [
      { who: "student", jp: "コーヒーを 一《ひと》つ ください。", vi: "Cho tôi một ly cà phê." },
      { who: "teacher", jp: "百五十円《ひゃくごじゅうえん》です。ポイントカードは ありますか。", vi: "Là 150 yên. Bạn có thẻ điểm không?" },
      { who: "student", jp: "はい、持《も》っています。", vi: "Có, tôi có mang theo." },
      { who: "teacher", jp: "お会計《かいけい》は 百五十円《ひゃくごじゅうえん》です。", vi: "Tổng thanh toán là 150 yên." },
      { who: "student", jp: "カードで 払《はら》います。", vi: "Tôi trả bằng thẻ." },
      { who: "teacher", jp: "ありがとうございます。", vi: "Cảm ơn bạn." },
    ],
  },
  {
    id: "l2d5",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Mua ô và pin",
    scene: "Linh hỏi mua ô và pin, trả bằng tiền mặt.",
    prepWordIds: ["l2v-kasa", "l2v-denchi", "l2v-zenbu"],
    lines: [
      { who: "student", jp: "すみません、傘《かさ》は ありますか。", vi: "Xin lỗi, có ô không ạ?" },
      { who: "teacher", jp: "あります。七百円《ななひゃくえん》です。", vi: "Có. Là 700 yên." },
      { who: "student", jp: "電池《でんち》も ありますか。", vi: "Pin cũng có không ạ?" },
      { who: "teacher", jp: "あります。四百円《よんひゃくえん》です。", vi: "Có. Là 400 yên." },
      { who: "student", jp: "じゃあ、傘《かさ》と 電池《でんち》を ください。", vi: "Vậy cho tôi ô và pin." },
      { who: "teacher", jp: "全部《ぜんぶ》で 千百円《せんひゃくえん》です。", vi: "Tổng cộng là 1.100 yên." },
      { who: "student", jp: "現金《げんきん》で 払《はら》います。", vi: "Tôi trả bằng tiền mặt." },
      { who: "teacher", jp: "ありがとうございます。", vi: "Cảm ơn bạn." },
    ],
  },
  {
    id: "l2d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Kể cho bạn nghe chuyện đi konbini",
    scene: "Linh và Hana vừa đi konbini về, rủ nhau ăn và ôn lại chuyện ngày mai — có cả từ của Bài 1.",
    prepWordIds: ["l2v-aisu", "l2v-pan", "l2vb-taberu"],
    lines: [
      { who: "student", jp: "ハナさん、今日《きょう》は 何《なに》を 買《か》いましたか。", vi: "Hana, hôm nay bạn mua gì thế?" },
      { who: "teacher", jp: "パンと アイスを 買《か》いました。リンさんは？", vi: "Mình mua bánh mì và kem. Còn Linh?" },
      { who: "student", jp: "私《わたし》は お茶《ちゃ》と お菓子《かし》を 買《か》いました。", vi: "Mình mua trà và bánh kẹo." },
      { who: "teacher", jp: "一緒《いっしょ》に 食《た》べましょう。", vi: "Chúng ta cùng ăn nhé." },
      { who: "student", jp: "はい、食《た》べましょう。明日《あした》も 学校《がっこう》へ 行《い》きますか。", vi: "Ừ, cùng ăn nhé. Ngày mai bạn cũng đi học chứ?" },
      { who: "teacher", jp: "はい、行《い》きます。明日《あした》は 試験《しけん》です。", vi: "Ừ, mình đi. Ngày mai có bài kiểm tra." },
      { who: "student", jp: "私《わたし》は 晩《ばん》、勉強《べんきょう》します。", vi: "Tối nay mình sẽ học bài." },
      { who: "teacher", jp: "一緒《いっしょ》に 頑張《がんば》りましょう。", vi: "Chúng ta cùng cố gắng nhé." },
    ],
  },
];

export const L2_LISTENING: ListeningItem[] = [
  {
    id: "l2l1",
    title: "Nghe 1 · Giá của cơm nắm",
    jp: "おにぎりは 百二十円《ひゃくにじゅうえん》です。二《ふた》つで 二百四十円《にひゃくよんじゅうえん》です。",
    vi: "Cơm nắm giá 120 yên một cái. Hai cái là 240 yên.",
    question: "Hai cái cơm nắm hết bao nhiêu tiền?",
    options: ["120 yên", "240 yên", "300 yên"],
    answer: 1,
    explain: "二つで二百四十円です — hai cái là 240 yên.",
  },
  {
    id: "l2l2",
    title: "Nghe 2 · Trả bằng thẻ",
    jp: "お客《きゃく》さんは カードで 払《はら》いました。現金《げんきん》じゃありません。",
    vi: "Khách hàng đã trả bằng thẻ. Không phải bằng tiền mặt.",
    question: "Khách hàng trả tiền bằng gì?",
    options: ["Tiền mặt", "Thẻ", "Thẻ điểm"],
    answer: 1,
    explain: "カードで払いました — đã trả bằng thẻ (mẫu 〜で払います của bài).",
  },
  {
    id: "l2l3",
    title: "Nghe 3 · Hâm nóng cơm hộp",
    jp: "店員《てんいん》は お弁当《べんとう》を 温《あたた》めました。お客《きゃく》さんは 袋《ふくろ》も 買《か》いました。",
    vi: "Nhân viên đã hâm nóng cơm hộp. Khách hàng còn mua thêm túi.",
    question: "Nhân viên đã làm gì với hộp cơm?",
    options: ["Đã bán", "Đã hâm nóng", "Đã ăn"],
    answer: 1,
    explain: "お弁当を温めました — đã hâm nóng cơm hộp.",
  },
  {
    id: "l2l4",
    title: "Nghe 4 · Mua nước và trà",
    jp: "私《わたし》は 水《みず》と お茶《ちゃ》を 買《か》いました。全部《ぜんぶ》で 二百八十円《にひゃくはちじゅうえん》です。",
    vi: "Tôi đã mua nước và trà. Tổng cộng là 280 yên.",
    question: "Tổng cộng hết bao nhiêu tiền?",
    options: ["250 yên", "280 yên", "300 yên"],
    answer: 1,
    explain: "全部で二百八十円です — tổng cộng là 280 yên.",
  },
  {
    id: "l2l5",
    title: "Nghe 5 · Hỏi mua ô",
    jp: "すみません、傘《かさ》は ありますか。ありますよ。七百円《ななひゃくえん》です。",
    vi: "— Xin lỗi, có ô không ạ? — Có chứ. Là 700 yên.",
    question: "Cái ô giá bao nhiêu tiền?",
    options: ["500 yên", "700 yên", "900 yên"],
    answer: 1,
    explain: "七百円です — là 700 yên.",
  },
  {
    id: "l2l6",
    title: "Nghe 6 · Tiền thừa",
    jp: "お客《きゃく》さんは 千円《せんえん》で 払《はら》いました。お釣《つ》りは 七百六十円《ななひゃくろくじゅうえん》です。",
    vi: "Khách hàng đã trả bằng tờ 1.000 yên. Tiền thừa là 760 yên.",
    question: "Tiền thừa là bao nhiêu?",
    options: ["240 yên", "700 yên", "760 yên"],
    answer: 2,
    explain: "お釣りは七百六十円です — tiền thừa là 760 yên.",
  },
  {
    id: "l2l7",
    title: "Nghe 7 · Bánh mì rẻ và ngon",
    jp: "この パンは 安《やす》いです。そして、とても おいしいです。",
    vi: "Cái bánh mì này rẻ. Và rất ngon.",
    question: "Cái bánh mì này thế nào?",
    options: ["Đắt và ngon", "Rẻ và ngon", "Rẻ và nhỏ"],
    answer: 1,
    explain: "安い = rẻ, おいしい = ngon — cả hai đều là từ của bài này.",
  },
  {
    id: "l2l8",
    title: "Nghe 8 · Buổi sáng ở konbini",
    jp: "朝《あさ》、コンビニへ 行《い》きました。牛乳《ぎゅうにゅう》と 卵《たまご》を 買《か》いました。",
    vi: "Buổi sáng, tôi đã đi đến cửa hàng tiện lợi. Tôi đã mua sữa và trứng.",
    question: "Buổi sáng bạn ấy đã mua gì?",
    options: ["Sữa và trứng", "Cà phê và bánh mì", "Báo và tạp chí"],
    answer: 0,
    explain: "牛乳と卵を買いました — đã mua sữa và trứng.",
  },
];

export const L2_READING: ReadingData = {
  title: "Buổi tối ở konbini gần trường",
  paragraphs: [
    "私《わたし》は リンです。学校《がっこう》の 近《ちか》くに コンビニが あります。晩《ばん》、私《わたし》は よく コンビニへ 行《い》きます。",
    "今日《きょう》は お弁当《べんとう》と お茶《ちゃ》を 買《か》いました。お弁当《べんとう》は 五百円《ごひゃくえん》、お茶《ちゃ》は 百三十円《ひゃくさんじゅうえん》です。全部《ぜんぶ》で 六百三十円《ろっぴゃくさんじゅうえん》です。",
    "店員《てんいん》さんは いつも「いらっしゃいませ」と 言《い》います。私《わたし》は カードで 払《はら》いました。お弁当《べんとう》は おいしかったです。明日《あした》も コンビニへ 行《い》きます。",
  ],
  questions: [
    {
      q: "コンビニは どこに ありますか。",
      options: ["学校《がっこう》の 近《ちか》く", "教室《きょうしつ》", "友達《ともだち》の 近《ちか》く"],
      answer: 0,
      explain: "Đoạn 1: 学校の近くにコンビニがあります — konbini ở gần trường.",
    },
    {
      q: "全部《ぜんぶ》で いくらですか。",
      options: ["六百三十円《ろっぴゃくさんじゅうえん》", "五百円《ごひゃくえん》", "百三十円《ひゃくさんじゅうえん》"],
      answer: 0,
      explain: "Đoạn 2: 全部で六百三十円です — tổng cộng 630 yên (500 + 130).",
    },
    {
      q: "リンさんは 何《なに》で 払《はら》いましたか。",
      options: ["現金《げんきん》", "カード", "ポイント"],
      answer: 1,
      explain: "Đoạn 3: カードで払いました — Linh đã trả bằng thẻ.",
    },
  ],
};

export const L2_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「お釣り」の意味は？", options: ["tiền thừa thối lại", "hóa đơn", "túi đựng đồ", "thẻ điểm"], answer: 0, explain: "お釣り (おつり) = tiền thừa khi trả bằng tờ tiền lớn hơn giá." },
  { type: "Chọn kanji theo cách đọc", q: "「てんいん」はどれですか。", options: ["店員", "会計", "現金", "全部"], answer: 0, explain: "てんいん = 店員 = nhân viên cửa hàng." },
  { type: "Điền vào câu", q: "おにぎりを 二《ふた》つ ＿＿。", options: ["ください", "あります", "いくら", "でした"], answer: 0, explain: "Mẫu mua đồ: [đồ] を [số lượng] ください — cho tôi hai cái cơm nắm." },
  { type: "Chọn nghĩa", q: "「全部で」の意味は？", options: ["tất cả cộng lại", "một cái", "tiền mặt", "ở đây"], answer: 0, explain: "全部で = tổng cộng — câu nhân viên nói khi tính tiền." },
  { type: "Điền vào câu", q: "カード ＿＿ 払《はら》います。", options: ["を", "で", "へ", "と"], answer: 1, explain: "Phương tiện thanh toán đi với で: カードで払います." },
  { type: "Chọn cách đọc", q: "「一つ」の読み方は？", options: ["いちつ", "ひとつ", "ひとつう", "いっつ"], answer: 1, explain: "Đếm đồ vật: 一つ đọc là ひとつ, không đọc いちつ." },
  { type: "Điền vào câu", q: "この パンは ＿＿ですか。(hỏi giá)", options: ["いくつ", "いくら", "どれ", "います"], answer: 1, explain: "Hỏi giá dùng いくら: このパンはいくらですか." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi mua trà?", options: ["お茶をください", "お茶はください", "お茶にください", "お茶とください"], answer: 0, explain: "Mẫu 〜をください: món đồ đi với を." },
  { type: "Chọn nghĩa", q: "「温めてください」の意味は？", options: ["Làm ơn hâm nóng giúp", "Làm ơn để lạnh giúp", "Làm ơn mở ra giúp", "Làm ơn gói lại giúp"], answer: 0, explain: "温める = hâm nóng, + てください (Bài 1) = làm ơn hâm nóng giúp." },
  { type: "Điền vào câu", q: "傘《かさ》は ＿＿か。(hỏi còn hàng không)", options: ["あります", "いきます", "たべます", "よみます"], answer: 0, explain: "Hỏi còn hàng: [đồ] はありますか — 傘はありますか." },
];

export const LESSON2: LessonContent = {
  id: "l2",
  no: 2,
  jpKicker: "コンビニ",
  titleVi: "Konbini",
  headerBlurb:
    "Bài 2 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng vài từ của Bài 1 để ôn lại (ôn xoắn ốc).",
  vocabSub:
    "50 từ lõi theo 5 nhóm của một lần đi konbini: vào cửa hàng, đồ ăn & đồ uống, đồ dùng, hỏi giá, thanh toán. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay trong cửa hàng.",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là dùng ngay ở quầy thu ngân.",
  numbersTitle: "Số đếm – giá tiền – đếm đồ vật",
  numbersSub:
    "Đếm đồ vật bằng 〜つ có cách đọc riêng, và đọc giá tiền bằng 〜円 cho đúng các số tròn trăm, tròn nghìn hay gặp ở konbini.",
  numberTables: [
    {
      title: "Đếm đồ vật (〜つ)",
      rows: [
        { label: "1 cái", jp: "一つ", reading: "ひとつ" },
        { label: "2 cái", jp: "二つ", reading: "ふたつ" },
        { label: "3 cái", jp: "三つ", reading: "みっつ" },
        { label: "4 cái", jp: "四つ", reading: "よっつ" },
        { label: "5 cái", jp: "五つ", reading: "いつつ" },
        { label: "6 cái", jp: "六つ", reading: "むっつ" },
        { label: "7 cái", jp: "七つ", reading: "ななつ" },
        { label: "8 cái", jp: "八つ", reading: "やっつ" },
        { label: "9 cái", jp: "九つ", reading: "ここのつ" },
        { label: "10 cái", jp: "十", reading: "とお" },
        { label: "mấy cái", jp: "いくつ", reading: "いくつ" },
      ],
    },
    {
      title: "Giá tiền (〜円)",
      rows: [
        { label: "10 yên", jp: "十円", reading: "じゅうえん" },
        { label: "50 yên", jp: "五十円", reading: "ごじゅうえん" },
        { label: "100 yên", jp: "百円", reading: "ひゃくえん" },
        { label: "300 yên", jp: "三百円", reading: "さんびゃくえん" },
        { label: "500 yên", jp: "五百円", reading: "ごひゃくえん" },
        { label: "1.000 yên", jp: "千円", reading: "せんえん" },
        { label: "3.000 yên", jp: "三千円", reading: "さんぜんえん" },
        { label: "5.000 yên", jp: "五千円", reading: "ごせんえん" },
        { label: "10.000 yên", jp: "一万円", reading: "いちまんえん" },
      ],
    },
    {
      title: "Giá hay gặp ở konbini",
      rows: [
        { label: "120 yên", jp: "百二十円", reading: "ひゃくにじゅうえん" },
        { label: "150 yên", jp: "百五十円", reading: "ひゃくごじゅうえん" },
        { label: "240 yên", jp: "二百四十円", reading: "にひゃくよんじゅうえん" },
        { label: "320 yên", jp: "三百二十円", reading: "さんびゃくにじゅうえん" },
        { label: "550 yên", jp: "五百五十円", reading: "ごひゃくごじゅうえん" },
        { label: "760 yên", jp: "七百六十円", reading: "ななひゃくろくじゅうえん" },
      ],
    },
  ],
  cando: L2_CANDO,
  vocabGroups: L2_VOCAB_GROUPS,
  verbs: L2_VERBS,
  kanji: L2_KANJI,
  grammar: L2_GRAMMAR,
  mistakes: L2_MISTAKES,
  dialogues: L2_DIALOGUES,
  listening: L2_LISTENING,
  reading: L2_READING,
  quiz: L2_QUIZ,
  allWords: buildAllWords(L2_VOCAB_GROUPS, L2_VERBS),
};

/* ================= BÀI 3 · 交通 (ĐI LẠI) =================
   Làm theo đúng format Bài 1 và Bài 2: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, mẫu ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1 (thời gian,
   〜てください, 〜ましょう, 次の〜) và Bài 2 (hỏi giá 〜はいくらですか,
   〜をください, 〜で払います).
   Số liệu nhất quán xuyên suốt cả bài: trường → ga đi bộ 10 phút;
   tàu điện ga → Tokyo 25 phút, vé một chiều 200 yên / khứ hồi 400 yên;
   xe buýt 40 phút, 210 yên; taxi 15 phút, 1.500 yên;
   chuyến tàu tiếp theo khởi hành 9 giờ 5 phút, đến nơi 9 giờ 30 phút. */

export const L3_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l3-phuong-tien",
    title: "Phương tiện & nơi chốn đi lại",
    items: [
      { id: "l3v-densha", jp: "電車", reading: "でんしゃ", vi: "tàu điện", ex: "電車《でんしゃ》で 行《い》きます。", exVi: "Tôi đi bằng tàu điện." },
      { id: "l3v-basu", jp: "バス", reading: "バス", vi: "xe buýt", ex: "バスで 学校《がっこう》へ 行《い》きます。", exVi: "Tôi đi xe buýt đến trường." },
      { id: "l3v-takushii", jp: "タクシー", reading: "タクシー", vi: "taxi", ex: "タクシーは 速《はや》いです。", exVi: "Taxi thì nhanh." },
      { id: "l3v-jitensha", jp: "自転車", reading: "じてんしゃ", vi: "xe đạp", ex: "自転車《じてんしゃ》で 駅《えき》へ 行《い》きます。", exVi: "Tôi đi xe đạp đến ga." },
      { id: "l3v-kuruma", jp: "車", reading: "くるま", vi: "ô tô / xe hơi", ex: "車《くるま》で 来《き》ます。", exVi: "Tôi đến bằng ô tô." },
      { id: "l3v-hikouki", jp: "飛行機", reading: "ひこうき", vi: "máy bay", ex: "飛行機《ひこうき》で 日本《にほん》へ 行《い》きます。", exVi: "Tôi đi máy bay đến Nhật Bản." },
      { id: "l3v-fune", jp: "船", reading: "ふね", vi: "tàu thủy / thuyền", ex: "船《ふね》は ゆっくりです。", exVi: "Tàu thủy thì chậm rãi." },
      { id: "l3v-eki", jp: "駅", reading: "えき", vi: "nhà ga", ex: "駅《えき》は 学校《がっこう》の 近《ちか》くです。", exVi: "Nhà ga ở gần trường." },
      { id: "l3v-basutei", jp: "バス停", reading: "バスてい", vi: "trạm xe buýt / điểm dừng xe buýt", ex: "バス停《てい》は 駅《えき》の 前《まえ》です。", exVi: "Trạm xe buýt ở trước nhà ga." },
      { id: "l3v-kuukou", jp: "空港", reading: "くうこう", vi: "sân bay", ex: "空港《くうこう》は 遠《とお》いです。", exVi: "Sân bay thì xa." },
    ],
  },
  {
    id: "l3-ve-ga",
    title: "Vé, ga & lên xuống tàu",
    items: [
      { id: "l3v-kippu", jp: "切符", reading: "きっぷ", vi: "vé (tàu, xe)", ex: "切符《きっぷ》を 買《か》います。", exVi: "Tôi mua vé." },
      { id: "l3v-ic", jp: "ICカード", reading: "アイシーカード", vi: "thẻ IC (thẻ đi lại nạp tiền)", ex: "ICカードで 払《はら》います。", exVi: "Tôi trả bằng thẻ IC." },
      { id: "l3v-unchin", jp: "運賃", reading: "うんちん", vi: "giá vé / cước đi lại", ex: "運賃《うんちん》は 二百円《にひゃくえん》です。", exVi: "Giá vé là 200 yên." },
      { id: "l3v-katamichi", jp: "片道", reading: "かたみち", vi: "một chiều", ex: "片道《かたみち》を ください。", exVi: "Cho tôi vé một chiều." },
      { id: "l3v-oufuku", jp: "往復", reading: "おうふく", vi: "khứ hồi (đi và về)", ex: "往復《おうふく》は 四百円《よんひゃくえん》です。", exVi: "Vé khứ hồi là 400 yên." },
      { id: "l3v-kaisatsu", jp: "改札口", reading: "かいさつぐち", vi: "cửa soát vé (ở ga)", ex: "改札口《かいさつぐち》は あそこです。", exVi: "Cửa soát vé ở đằng kia." },
      { id: "l3v-hoomu", jp: "ホーム", reading: "ホーム", vi: "sân ga (nơi đứng chờ tàu)", ex: "ホームは 三番《さんばん》です。", exVi: "Sân ga là số 3." },
      { id: "l3v-norikae", jp: "乗り換え", reading: "のりかえ", vi: "việc chuyển tàu / chuyển xe", ex: "東京駅《とうきょうえき》で 乗《の》り換《か》えです。", exVi: "Chuyển tàu ở ga Tokyo." },
      { id: "l3v-madoguchi", jp: "窓口", reading: "まどぐち", vi: "quầy bán vé / quầy thông tin ở ga", ex: "窓口《まどぐち》で 聞《き》きます。", exVi: "Tôi hỏi ở quầy bán vé." },
      { id: "l3v-kenbaiki", jp: "券売機", reading: "けんばいき", vi: "máy bán vé tự động", ex: "券売機《けんばいき》で 切符《きっぷ》を 買《か》います。", exVi: "Tôi mua vé ở máy bán vé." },
    ],
  },
  {
    id: "l3-duong",
    title: "Đường sá & hỏi đường",
    items: [
      { id: "l3v-michi", jp: "道", reading: "みち", vi: "con đường", ex: "この 道《みち》は 静《しず》かです。", exVi: "Con đường này yên tĩnh." },
      { id: "l3v-chizu", jp: "地図", reading: "ちず", vi: "bản đồ", ex: "地図《ちず》を 見《み》てください。", exVi: "Hãy xem bản đồ." },
      { id: "l3v-chikai", jp: "近い", reading: "ちかい", vi: "gần", ex: "駅《えき》は 近《ちか》いです。", exVi: "Nhà ga thì gần." },
      { id: "l3v-tooi", jp: "遠い", reading: "とおい", vi: "xa", ex: "空港《くうこう》は 遠《とお》いです。", exVi: "Sân bay thì xa." },
      { id: "l3v-migi", jp: "右", reading: "みぎ", vi: "bên phải", ex: "右《みぎ》へ 曲《ま》がってください。", exVi: "Hãy rẽ phải." },
      { id: "l3v-hidari", jp: "左", reading: "ひだり", vi: "bên trái", ex: "左《ひだり》は バス停《てい》です。", exVi: "Bên trái là trạm xe buýt." },
      { id: "l3v-massugu", jp: "まっすぐ", reading: "まっすぐ", vi: "thẳng (đi thẳng)", ex: "まっすぐ 行《い》ってください。", exVi: "Hãy đi thẳng." },
      { id: "l3v-kado", jp: "角", reading: "かど", vi: "góc đường / ngã rẽ", ex: "角《かど》を 曲《ま》がります。", exVi: "Tôi rẽ ở góc đường." },
      { id: "l3v-shingou", jp: "信号", reading: "しんごう", vi: "đèn giao thông", ex: "信号《しんごう》を 渡《わた》ります。", exVi: "Tôi băng qua ở chỗ đèn giao thông." },
      { id: "l3v-kousaten", jp: "交差点", reading: "こうさてん", vi: "ngã tư / giao lộ", ex: "交差点《こうさてん》は 大《おお》きいです。", exVi: "Ngã tư thì lớn." },
    ],
  },
  {
    id: "l3-lich-trinh",
    title: "Giờ giấc & lịch tàu",
    items: [
      { id: "l3v-jikokuhyou", jp: "時刻表", reading: "じこくひょう", vi: "bảng giờ tàu / lịch trình", ex: "時刻表《じこくひょう》を 見《み》ます。", exVi: "Tôi xem bảng giờ tàu." },
      { id: "l3v-shuppatsu", jp: "出発", reading: "しゅっぱつ", vi: "khởi hành / xuất phát", ex: "出発《しゅっぱつ》は 九時五分《くじごふん》です。", exVi: "Giờ khởi hành là 9 giờ 5 phút." },
      { id: "l3v-touchaku", jp: "到着", reading: "とうちゃく", vi: "đến nơi / tới nơi", ex: "到着《とうちゃく》は 九時三十分《くじさんじゅっぷん》です。", exVi: "Giờ đến nơi là 9 giờ 30 phút." },
      { id: "l3v-shihatsu", jp: "始発", reading: "しはつ", vi: "chuyến đầu tiên trong ngày", ex: "始発《しはつ》は 五時《ごじ》です。", exVi: "Chuyến đầu tiên là 5 giờ." },
      { id: "l3v-shuuden", jp: "終電", reading: "しゅうでん", vi: "chuyến tàu cuối cùng trong ngày", ex: "終電《しゅうでん》は 十二時《じゅうにじ》です。", exVi: "Chuyến cuối là 12 giờ đêm." },
      { id: "l3v-kyuukou", jp: "急行", reading: "きゅうこう", vi: "tàu tốc hành (ít dừng hơn tàu thường)", ex: "急行《きゅうこう》は 速《はや》いです。", exVi: "Tàu tốc hành thì nhanh." },
      { id: "l3v-kaisoku", jp: "快速", reading: "かいそく", vi: "tàu nhanh", ex: "快速《かいそく》に 乗《の》ります。", exVi: "Tôi đi tàu nhanh." },
      { id: "l3v-futsuu", jp: "普通", reading: "ふつう", vi: "tàu thường (dừng mọi ga) / bình thường", ex: "普通《ふつう》は ゆっくりです。", exVi: "Tàu thường thì chậm rãi." },
      { id: "l3v-osoi", jp: "遅い", reading: "おそい", vi: "chậm / muộn", ex: "バスは 遅《おそ》いです。", exVi: "Xe buýt thì chậm." },
      { id: "l3v-hayai", jp: "早い", reading: "はやい", vi: "sớm", ex: "今日《きょう》は 早《はや》いです。", exVi: "Hôm nay thì sớm." },
    ],
  },
  {
    id: "l3-vi-tri",
    title: "Phương hướng & vị trí",
    items: [
      { id: "l3v-mae", jp: "前", reading: "まえ", vi: "phía trước / trước", ex: "駅《えき》の 前《まえ》です。", exVi: "Ở phía trước nhà ga." },
      { id: "l3v-ushiro", jp: "後ろ", reading: "うしろ", vi: "phía sau", ex: "学校《がっこう》の 後《うし》ろです。", exVi: "Ở phía sau trường." },
      { id: "l3v-tonari", jp: "隣", reading: "となり", vi: "bên cạnh (sát cạnh)", ex: "コンビニの 隣《となり》です。", exVi: "Ở ngay bên cạnh cửa hàng tiện lợi." },
      { id: "l3v-mukai", jp: "向かい", reading: "むかい", vi: "đối diện", ex: "駅《えき》の 向《む》かいです。", exVi: "Ở đối diện nhà ga." },
      { id: "l3v-kita", jp: "北", reading: "きた", vi: "phía bắc", ex: "北《きた》へ 行《い》きます。", exVi: "Tôi đi về phía bắc." },
      { id: "l3v-minami", jp: "南", reading: "みなみ", vi: "phía nam", ex: "南《みなみ》は 駅《えき》です。", exVi: "Phía nam là nhà ga." },
      { id: "l3v-higashi", jp: "東", reading: "ひがし", vi: "phía đông", ex: "東《ひがし》へ 曲《ま》がります。", exVi: "Tôi rẽ về phía đông." },
      { id: "l3v-nishi", jp: "西", reading: "にし", vi: "phía tây", ex: "西《にし》は 学校《がっこう》です。", exVi: "Phía tây là trường học." },
      { id: "l3v-benri", jp: "便利", reading: "べんり", vi: "tiện lợi", ex: "電車《でんしゃ》は 便利《べんり》です。", exVi: "Tàu điện thì tiện lợi." },
      { id: "l3v-anzen", jp: "安全", reading: "あんぜん", vi: "an toàn", ex: "この 道《みち》は 安全《あんぜん》です。", exVi: "Con đường này an toàn." },
    ],
  },
];

export const L3_VERBS: VerbItem[] = [
  { id: "l3vb-noru", jp: "乗る", reading: "のる", group: "I", particle: "〜に 乗る", structure: "[Phương tiện] に 乗ります", masu: "乗ります", te: "乗って", usage: "Phương tiện mình lên đi với に, không dùng を: 電車に乗ります. Đây là phía 'lên xe' — cặp ngược với 降りる (xuống xe). Thể て là のって: 乗ってください = hãy lên xe.", vi: "lên (tàu, xe) / đi bằng", ex: "電車《でんしゃ》に 乗《の》ります。", exVi: "Tôi lên tàu điện." },
  { id: "l3vb-oriru", jp: "降りる", reading: "おりる", group: "II", particle: "〜を 降りる", structure: "[Phương tiện / ga] を 降ります", masu: "降ります", te: "降りて", usage: "Nơi / phương tiện mình rời khỏi đi với を — ngược hẳn với 乗る (dùng に). Nhóm II bỏ る: おりる → おります / おりて. Câu hay dùng ở ga: 次の駅で降ります = tôi xuống ở ga tiếp theo.", vi: "xuống (tàu, xe)", ex: "次《つぎ》の 駅《えき》で 降《お》ります。", exVi: "Tôi xuống ở ga tiếp theo." },
  { id: "l3vb-aruku", jp: "歩く", reading: "あるく", group: "I", particle: "〜を 歩く / 歩いて 行く", structure: "[Đoạn đường] を 歩きます ・ 歩いて [Nơi] へ 行きます", masu: "歩きます", te: "歩いて", usage: "Đi bộ trên một đoạn đường thì đoạn đường đi với を. Dạng 歩いて + 行く / 来る nghĩa là 'đi bộ đến': 歩いて学校へ行きます. Thời lượng đặt trước: 10分歩きます = đi bộ 10 phút.", vi: "đi bộ", ex: "駅《えき》まで 歩《ある》いて 行《い》きます。", exVi: "Tôi đi bộ đến ga." },
  { id: "l3vb-hashiru", jp: "走る", reading: "はしる", group: "I", particle: "〜を 走る", structure: "[Đoạn đường] を 走ります", masu: "走ります", te: "走って", usage: "Chạy trên một quãng đường thì quãng đường đi với を, giống 歩く. Khi sắp trễ tàu người Nhật hay nói 駅まで走ります. Thể て là はしって.", vi: "chạy", ex: "駅《えき》まで 走《はし》ります。", exVi: "Tôi chạy đến ga." },
  { id: "l3vb-magaru", jp: "曲がる", reading: "まがる", group: "I", particle: "〜を 曲がる / 〜へ 曲がる", structure: "[Góc đường] を [Phải / Trái] へ 曲がります", masu: "曲がります", te: "曲がって", usage: "Hai vị trí: góc đường / ngã tư mình rẽ đi với を, hướng rẽ (phải, trái) đi với へ. Ví dụ: 角を右へ曲がります. Đây là động từ cốt lõi khi chỉ đường và hỏi đường.", vi: "rẽ / quẹo", ex: "角《かど》を 右《みぎ》へ 曲《ま》がります。", exVi: "Tôi rẽ phải ở góc đường." },
  { id: "l3vb-wataru", jp: "渡る", reading: "わたる", group: "I", particle: "〜を 渡る", structure: "[Cầu / đường / đèn giao thông] を 渡ります", masu: "渡ります", te: "渡って", usage: "Băng qua cầu, qua đường, qua chỗ đèn giao thông: nơi băng qua đi với を. Câu chỉ đường kinh điển: 信号を渡ってください = hãy băng qua ở đèn giao thông.", vi: "băng qua / qua (cầu, đường)", ex: "信号《しんごう》を 渡《わた》ります。", exVi: "Tôi băng qua ở đèn giao thông." },
  { id: "l3vb-tsuku", jp: "着く", reading: "つく", group: "I", particle: "〜に 着く", structure: "[Nơi đến] に [Giờ] 着きます", masu: "着きます", te: "着いて", usage: "Nơi đến đi với に, không dùng へ trong câu 'đến nơi lúc mấy giờ': 東京に9時30分に着きます. Phân biệt với 行く (đang đi về hướng đó) — 着く là đã tới nơi. Danh từ của nó là 到着.", vi: "đến nơi / tới nơi", ex: "東京《とうきょう》に 着《つ》きます。", exVi: "Tôi đến Tokyo." },
  { id: "l3vb-shuppatsu", jp: "出発する", reading: "しゅっぱつする", group: "III", particle: "〜を / 〜から 出発する", structure: "[Nơi] を [Giờ] 出発します", masu: "出発します", te: "出発して", usage: "Nhóm III dạng 〜する giống 勉強する ở Bài 1: する → します / して. Nơi khởi hành đi với を hoặc から. Cặp với 着く: 出発 là rời đi, 着く là đến nơi.", vi: "khởi hành / xuất phát", ex: "九時五分《くじごふん》に 出発《しゅっぱつ》します。", exVi: "Tàu khởi hành lúc 9 giờ 5 phút." },
  { id: "l3vb-norikaeru", jp: "乗り換える", reading: "のりかえる", group: "II", particle: "〜に 乗り換える / 〜で 乗り換える", structure: "[Ở ga] で [Tàu khác] に 乗り換えます", masu: "乗り換えます", te: "乗り換えて", usage: "Hai vị trí: ga chuyển tàu đi với で (nơi diễn ra việc chuyển), tàu mới lên đi với に (giống 乗る). Nhóm II bỏ る. Danh từ của nó là 乗り換え đã học ở phần Từ vựng.", vi: "chuyển tàu / đổi xe", ex: "東京駅《とうきょうえき》で 電車《でんしゃ》に 乗《の》り換《か》えます。", exVi: "Tôi chuyển tàu ở ga Tokyo." },
  { id: "l3vb-okureru", jp: "遅れる", reading: "おくれる", group: "II", particle: "〜に 遅れる", structure: "[Tàu / giờ hẹn] に 遅れます", masu: "遅れます", te: "遅れて", usage: "Thứ mình bị trễ (chuyến tàu, giờ hẹn) đi với に: 電車に遅れます = trễ tàu. Nhóm II bỏ る: おくれる → おくれます / おくれて. Đừng nhầm với tính từ 遅い (chậm) đã học ở phần Từ vựng.", vi: "bị trễ / đến muộn", ex: "電車《でんしゃ》に 遅《おく》れます。", exVi: "Tôi bị trễ tàu." },
];

export const L3_KANJI: KanjiItem[] = [
  { char: "駅", on: "エキ", kun: "—", vi: "ga", compounds: [
    { jp: "駅", reading: "えき", vi: "nhà ga", inLesson: true },
    { jp: "東京駅", reading: "とうきょうえき", vi: "ga Tokyo", inLesson: true },
  ]},
  { char: "電", on: "デン", kun: "—", vi: "điện", compounds: [
    { jp: "電車", reading: "でんしゃ", vi: "tàu điện", inLesson: true },
    { jp: "終電", reading: "しゅうでん", vi: "chuyến tàu cuối", inLesson: true },
  ]},
  { char: "車", on: "シャ", kun: "くるま", vi: "xe", compounds: [
    { jp: "電車", reading: "でんしゃ", vi: "tàu điện", inLesson: true },
    { jp: "自転車", reading: "じてんしゃ", vi: "xe đạp", inLesson: true },
    { jp: "車", reading: "くるま", vi: "ô tô", inLesson: true },
  ]},
  { char: "空", on: "クウ", kun: "そら", vi: "bầu trời / không", compounds: [
    { jp: "空港", reading: "くうこう", vi: "sân bay", inLesson: true },
    { jp: "飛行機", reading: "ひこうき", vi: "máy bay", inLesson: false },
  ]},
  { char: "港", on: "コウ", kun: "みなと", vi: "cảng / bến", compounds: [
    { jp: "空港", reading: "くうこう", vi: "sân bay", inLesson: true },
  ]},
  { char: "切", on: "セツ", kun: "き・る", vi: "cắt", compounds: [
    { jp: "切符", reading: "きっぷ", vi: "vé", inLesson: true },
    { jp: "大切", reading: "たいせつ", vi: "quan trọng / quý giá", inLesson: false },
  ]},
  { char: "道", on: "ドウ", kun: "みち", vi: "đường / đạo", compounds: [
    { jp: "道", reading: "みち", vi: "con đường", inLesson: true },
    { jp: "片道", reading: "かたみち", vi: "một chiều", inLesson: true },
  ]},
  { char: "地", on: "チ", kun: "—", vi: "đất / mặt đất", compounds: [
    { jp: "地図", reading: "ちず", vi: "bản đồ", inLesson: true },
    { jp: "地下鉄", reading: "ちかてつ", vi: "tàu điện ngầm", inLesson: false },
  ]},
  { char: "図", on: "ズ", kun: "—", vi: "hình / sơ đồ", compounds: [
    { jp: "地図", reading: "ちず", vi: "bản đồ", inLesson: true },
    { jp: "図書室", reading: "としょしつ", vi: "phòng thư viện", inLesson: false },
  ]},
  { char: "右", on: "ウ", kun: "みぎ", vi: "phải", compounds: [
    { jp: "右", reading: "みぎ", vi: "bên phải", inLesson: true },
  ]},
  { char: "左", on: "サ", kun: "ひだり", vi: "trái", compounds: [
    { jp: "左", reading: "ひだり", vi: "bên trái", inLesson: true },
  ]},
  { char: "時", on: "ジ", kun: "とき", vi: "giờ / thời gian", compounds: [
    { jp: "時刻表", reading: "じこくひょう", vi: "bảng giờ tàu", inLesson: true },
    { jp: "時間", reading: "じかん", vi: "thời gian / tiếng (đồng hồ)", inLesson: false },
  ]},
  { char: "出", on: "シュツ", kun: "で・る", vi: "ra", compounds: [
    { jp: "出発", reading: "しゅっぱつ", vi: "khởi hành", inLesson: true },
    { jp: "出口", reading: "でぐち", vi: "lối ra (Bài 2)", inLesson: false },
  ]},
  { char: "到", on: "トウ", kun: "—", vi: "đến / tới", compounds: [
    { jp: "到着", reading: "とうちゃく", vi: "đến nơi", inLesson: true },
  ]},
  { char: "着", on: "チャク", kun: "つ・く", vi: "đến / mặc", compounds: [
    { jp: "到着", reading: "とうちゃく", vi: "đến nơi", inLesson: true },
    { jp: "着く", reading: "つく", vi: "đến nơi", inLesson: true },
  ]},
  { char: "乗", on: "ジョウ", kun: "の・る", vi: "lên / cưỡi", compounds: [
    { jp: "乗る", reading: "のる", vi: "lên tàu / xe", inLesson: true },
    { jp: "乗り換え", reading: "のりかえ", vi: "chuyển tàu", inLesson: true },
  ]},
  { char: "降", on: "コウ", kun: "お・りる", vi: "xuống", compounds: [
    { jp: "降りる", reading: "おりる", vi: "xuống tàu / xe", inLesson: true },
  ]},
  { char: "歩", on: "ホ", kun: "ある・く", vi: "đi bộ", compounds: [
    { jp: "歩く", reading: "あるく", vi: "đi bộ", inLesson: true },
    { jp: "散歩", reading: "さんぽ", vi: "đi dạo", inLesson: false },
  ]},
  { char: "速", on: "ソク", kun: "はや・い", vi: "nhanh / tốc độ", compounds: [
    { jp: "快速", reading: "かいそく", vi: "tàu nhanh", inLesson: true },
    { jp: "速い", reading: "はやい", vi: "nhanh", inLesson: false },
  ]},
];

export const L3_CANDO: { jp: string; vi: string }[] = [
  { jp: "駅《えき》への 道《みち》を 聞《き》くことが できます。", vi: "Hỏi được đường đến ga và nghe hiểu chỉ dẫn đi thẳng, rẽ phải, rẽ trái." },
  { jp: "切符《きっぷ》を 買《か》って、運賃《うんちん》を 聞《き》くことが できます。", vi: "Mua được vé một chiều / khứ hồi và hỏi hiểu giá vé." },
  { jp: "「どのくらい かかりますか」と 時間《じかん》を 聞《き》くことが できます。", vi: "Hỏi được một chuyến đi mất bao lâu và chọn phương tiện theo thời gian." },
  { jp: "電車《でんしゃ》に 乗《の》って、乗《の》り換《か》えを することが できます。", vi: "Lên tàu, chuyển tàu và xuống đúng ga được." },
  { jp: "時刻表《じこくひょう》を 見《み》て、出発《しゅっぱつ》と 到着《とうちゃく》が 言《い》えます。", vi: "Xem được bảng giờ tàu và nói được giờ khởi hành, giờ đến nơi." },
];

export const L3_GRAMMAR: GrammarItem[] = [
  {
    id: "l3g-de",
    title: "Phương tiện + で 行きます",
    formula: "[Phương tiện] で 行きます / 来ます ・ 歩いて 行きます",
    useVi: "Phương tiện di chuyển đi với で, giống 'bằng bút' ở Bài 1 và 'bằng thẻ' ở Bài 2. Đi bộ là trường hợp đặc biệt: không nói 歩くで, mà dùng thể て 歩いて + 行く / 来る.",
    examples: [
      { jp: "電車《でんしゃ》で 行《い》きます。", vi: "Tôi đi bằng tàu điện." },
      { jp: "バスで 学校《がっこう》へ 行《い》きます。", vi: "Tôi đi xe buýt đến trường." },
      { jp: "歩《ある》いて 駅《えき》へ 行《い》きます。", vi: "Tôi đi bộ đến ga." },
    ],
    dialogueJp: "私《わたし》は 電車《でんしゃ》で 行《い》きます。",
    dialogueVi: "Tôi đi bằng tàu điện. (Hội thoại 5)",
  },
  {
    id: "l3g-kara-made",
    title: "〜から 〜まで",
    formula: "[Nơi / giờ bắt đầu] から [Nơi / giờ kết thúc] まで",
    useVi: "「から」 là điểm bắt đầu, 「まで」 là điểm kết thúc — dùng được cho cả nơi chốn (từ ga này đến ga kia) và thời gian (từ 9 giờ đến 10 giờ).",
    examples: [
      { jp: "学校《がっこう》から 駅《えき》まで 歩《ある》きます。", vi: "Tôi đi bộ từ trường đến ga." },
      { jp: "駅《えき》から 東京《とうきょう》まで 電車《でんしゃ》で 行《い》きます。", vi: "Tôi đi tàu điện từ ga đến Tokyo." },
      { jp: "九時《くじ》から 十時《じゅうじ》まで 勉強《べんきょう》します。", vi: "Tôi học từ 9 giờ đến 10 giờ." },
    ],
    dialogueJp: "学校《がっこう》から 駅《えき》まで どのくらい かかりますか。",
    dialogueVi: "Từ trường đến ga mất bao lâu? (Hội thoại 1)",
  },
  {
    id: "l3g-noru-oriru",
    title: "〜に 乗ります / 〜を 降ります",
    formula: "[Phương tiện] に 乗ります ・ [Phương tiện / ga] を 降ります",
    useVi: "Cặp trợ từ bắt buộc phải thuộc cùng nhau: lên xe dùng に, xuống xe dùng を. Đảo ngược là sai — đây là lỗi hay gặp nhất của bài này.",
    examples: [
      { jp: "電車《でんしゃ》に 乗《の》ります。", vi: "Tôi lên tàu điện." },
      { jp: "次《つぎ》の 駅《えき》で 降《お》ります。", vi: "Tôi xuống ở ga tiếp theo." },
      { jp: "バスに 乗《の》ってください。", vi: "Hãy lên xe buýt." },
    ],
    dialogueJp: "三番《さんばん》ホームの 電車《でんしゃ》に 乗《の》ってください。",
    dialogueVi: "Hãy lên chuyến tàu ở sân ga số 3. (Hội thoại 3)",
  },
  {
    id: "l3g-donokurai",
    title: "どのくらい かかりますか",
    formula: "どのくらい かかりますか → [số phút / giờ] かかります",
    useVi: "Hỏi một chuyến đi mất bao lâu. Trả lời bằng thời lượng + かかります: 25分かかります. Thời lượng đọc theo bảng Số đếm – giờ giấc của bài này.",
    examples: [
      { jp: "駅《えき》まで どのくらい かかりますか。", vi: "Đến ga mất bao lâu?" },
      { jp: "電車《でんしゃ》で 二十五分《にじゅうごふん》 かかります。", vi: "Đi tàu điện mất 25 phút." },
      { jp: "歩《ある》いて 十分《じゅっぷん》 かかります。", vi: "Đi bộ mất 10 phút." },
    ],
    dialogueJp: "歩《ある》いて 十分《じゅっぷん》 かかります。",
    dialogueVi: "Đi bộ mất 10 phút. (Hội thoại 1)",
  },
  {
    id: "l3g-tekara",
    title: "〜てから",
    formula: "Động từ thể て + から、[việc tiếp theo] ます",
    useVi: "\"Sau khi làm xong việc 1 thì làm việc 2\" — nhấn mạnh thứ tự: việc 1 xong hẳn mới tới việc 2. Thể て của các động từ Bài 1–3 đều dùng được với mẫu này.",
    examples: [
      { jp: "切符《きっぷ》を 買《か》ってから、電車《でんしゃ》に 乗《の》ります。", vi: "Sau khi mua vé, tôi lên tàu." },
      { jp: "駅《えき》に 着《つ》いてから、友達《ともだち》と 話《はな》します。", vi: "Sau khi đến ga, tôi nói chuyện với bạn." },
      { jp: "電車《でんしゃ》を 降《お》りてから、歩《ある》いて 行《い》きます。", vi: "Sau khi xuống tàu, tôi đi bộ." },
    ],
    dialogueJp: "切符《きっぷ》を 買《か》ってから、ホームへ 行《い》ってください。",
    dialogueVi: "Sau khi mua vé, hãy ra sân ga. (Hội thoại 2)",
  },
  {
    id: "l3g-temoii",
    title: "〜ても いいですか",
    formula: "Động từ thể て + も いいですか → いいですよ / すみません、〜",
    useVi: "Xin phép lịch sự: \"làm ~ có được không?\". Đây là bước nâng cấp của いいです ở Bài 1 — dùng khi muốn ngồi, muốn xuống ở đây, muốn hỏi thêm.",
    examples: [
      { jp: "ここで 降《お》りても いいですか。", vi: "Tôi xuống ở đây có được không?" },
      { jp: "ICカードで 払《はら》っても いいですか。", vi: "Tôi trả bằng thẻ IC có được không?" },
      { jp: "もう一度《いちど》 聞《き》いても いいですか。", vi: "Tôi hỏi lại một lần nữa có được không?" },
    ],
    dialogueJp: "ICカードで 払《はら》っても いいですか。",
    dialogueVi: "Tôi trả bằng thẻ IC có được không? (Hội thoại 2)",
  },
  {
    id: "l3g-shidou",
    title: "Chỉ đường bằng thể て nối tiếp",
    formula: "まっすぐ 行って、[Nơi] を 渡って、[Phải / Trái] へ 曲がってください",
    useVi: "Khi chỉ đường, người Nhật nối nhiều động từ thể て liên tiếp rồi kết thúc bằng 〜てください (Bài 1): mỗi thể て là một bước đi, theo đúng thứ tự.",
    examples: [
      { jp: "まっすぐ 行《い》ってください。", vi: "Hãy đi thẳng." },
      { jp: "信号《しんごう》を 渡《わた》って、右《みぎ》へ 曲《ま》がってください。", vi: "Hãy băng qua đèn giao thông rồi rẽ phải." },
      { jp: "角《かど》を 左《ひだり》へ 曲《ま》がってください。", vi: "Hãy rẽ trái ở góc đường." },
    ],
    dialogueJp: "まっすぐ 行《い》って、信号《しんごう》を 渡《わた》ってください。",
    dialogueVi: "Hãy đi thẳng rồi băng qua ở đèn giao thông. (Hội thoại 1)",
  },
  {
    id: "l3g-dochira",
    title: "〜と 〜と、どちらが 〜ですか",
    formula: "[A] と [B] と、どちらが [tính từ] ですか → [A] のほうが [tính từ] です",
    useVi: "Hỏi so sánh giữa 2 lựa chọn: \"A và B, cái nào ~ hơn?\". Trả lời bằng 〜のほうが: 電車のほうが速いです = tàu điện nhanh hơn. Mẫu so sánh đầu tiên của lộ trình, dùng ngay để chọn phương tiện.",
    examples: [
      { jp: "電車《でんしゃ》と バスと、どちらが 速《はや》いですか。", vi: "Tàu điện và xe buýt, cái nào nhanh hơn?" },
      { jp: "電車《でんしゃ》のほうが 速《はや》いです。", vi: "Tàu điện nhanh hơn." },
      { jp: "タクシーと 電車《でんしゃ》と、どちらが 便利《べんり》ですか。", vi: "Taxi và tàu điện, cái nào tiện hơn?" },
    ],
    dialogueJp: "電車《でんしゃ》と バスと、どちらが 速《はや》いですか。",
    dialogueVi: "Tàu điện và xe buýt, cái nào nhanh hơn? (Hội thoại 5)",
  },
];

export const L3_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "電車《でんしゃ》を 乗《の》ります。",
    right: "電車《でんしゃ》に 乗《の》ります。",
    why: "乗る đi với に (lên vào phương tiện), không dùng を. Ngược lại 降りる mới dùng を: 電車を降ります.",
  },
  {
    wrong: "歩《ある》くで 駅《えき》へ 行《い》きます。",
    right: "歩《ある》いて 駅《えき》へ 行《い》きます。",
    why: "Đi bộ không phải 'phương tiện' nên không dùng で. Phải dùng thể て: 歩いて行きます.",
  },
  {
    wrong: "駅《えき》から 東京《とうきょう》から 行《い》きます。",
    right: "駅《えき》から 東京《とうきょう》まで 行《い》きます。",
    why: "Cặp から…まで là một đôi: から chỉ điểm bắt đầu, まで chỉ điểm kết thúc. Dùng から hai lần là sai.",
  },
  {
    wrong: "電車《でんしゃ》は 九時《くじ》に 着《つ》きます駅《えき》。",
    right: "電車《でんしゃ》は 駅《えき》に 九時《くじ》に 着《つ》きます。",
    why: "着く cần nơi đến đi với に đặt trước động từ: 駅に着きます. Không đặt nơi đến sau động từ như tiếng Việt.",
  },
];

export const L3_DIALOGUES: Dialogue[] = [
  {
    id: "l3d1",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Hỏi đường đến ga",
    scene: "Linh hỏi cô Tanaka đường từ trường đến ga và mất bao lâu đi bộ.",
    prepWordIds: ["l3v-eki", "l3v-massugu", "l3v-shingou"],
    lines: [
      { who: "student", jp: "すみません、駅《えき》は どこですか。", vi: "Xin lỗi cô, nhà ga ở đâu ạ?" },
      { who: "teacher", jp: "まっすぐ 行《い》って、信号《しんごう》を 渡《わた》ってください。", vi: "Em đi thẳng rồi băng qua ở đèn giao thông nhé." },
      { who: "student", jp: "右《みぎ》ですか、左《ひだり》ですか。", vi: "Là bên phải hay bên trái ạ?" },
      { who: "teacher", jp: "右《みぎ》へ 曲《ま》がってください。駅《えき》は 近《ちか》いです。", vi: "Em rẽ phải nhé. Nhà ga gần thôi." },
      { who: "student", jp: "学校《がっこう》から 駅《えき》まで どのくらい かかりますか。", vi: "Từ trường đến ga mất bao lâu ạ?" },
      { who: "teacher", jp: "歩《ある》いて 十分《じゅっぷん》 かかります。", vi: "Đi bộ mất 10 phút." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Em hiểu rồi. Em cảm ơn cô." },
      { who: "teacher", jp: "じゃあ、また 明日《あした》。", vi: "Vậy nhé, hẹn gặp ngày mai." },
    ],
  },
  {
    id: "l3d2",
    studentName: "リン",
    partnerName: "駅員さん",
    title: "Mua vé ở ga",
    scene: "Linh mua vé một chiều đi Tokyo ở quầy vé và hỏi sân ga.",
    prepWordIds: ["l3v-kippu", "l3v-katamichi", "l3v-ic"],
    lines: [
      { who: "student", jp: "すみません、東京《とうきょう》まで 片道《かたみち》を ください。", vi: "Xin lỗi, cho tôi vé một chiều đi Tokyo." },
      { who: "teacher", jp: "二百円《にひゃくえん》です。", vi: "Là 200 yên." },
      { who: "student", jp: "ICカードで 払《はら》っても いいですか。", vi: "Tôi trả bằng thẻ IC có được không?" },
      { who: "teacher", jp: "はい、いいですよ。", vi: "Được chứ." },
      { who: "student", jp: "ホームは どこですか。", vi: "Sân ga ở đâu ạ?" },
      { who: "teacher", jp: "ホームは 三番《さんばん》です。", vi: "Sân ga là số 3." },
      { who: "teacher", jp: "切符《きっぷ》を 買《か》ってから、ホームへ 行《い》ってください。", vi: "Sau khi mua vé, hãy ra sân ga nhé." },
      { who: "student", jp: "ありがとうございます。", vi: "Cảm ơn bạn." },
    ],
  },
  {
    id: "l3d3",
    studentName: "リン",
    partnerName: "駅員さん",
    title: "Hỏi giờ tàu và lên tàu",
    scene: "Linh hỏi nhân viên ga về chuyến tàu tiếp theo đi Tokyo.",
    prepWordIds: ["l3v-shuppatsu", "l3v-touchaku", "l3vb-noru"],
    lines: [
      { who: "student", jp: "すみません、次《つぎ》の 電車《でんしゃ》は 何時《なんじ》ですか。", vi: "Xin lỗi, chuyến tàu tiếp theo là mấy giờ?" },
      { who: "teacher", jp: "九時五分《くじごふん》に 出発《しゅっぱつ》します。", vi: "Tàu khởi hành lúc 9 giờ 5 phút." },
      { who: "student", jp: "東京《とうきょう》に 何時《なんじ》に 着《つ》きますか。", vi: "Mấy giờ thì đến Tokyo ạ?" },
      { who: "teacher", jp: "九時三十分《くじさんじゅっぷん》に 着《つ》きます。", vi: "Tàu đến nơi lúc 9 giờ 30 phút." },
      { who: "teacher", jp: "三番《さんばん》ホームの 電車《でんしゃ》に 乗《の》ってください。", vi: "Hãy lên chuyến tàu ở sân ga số 3." },
      { who: "student", jp: "乗《の》り換《か》えは ありますか。", vi: "Có phải chuyển tàu không ạ?" },
      { who: "teacher", jp: "いいえ、ありません。まっすぐ 行《い》きます。", vi: "Không, không có. Tàu đi thẳng." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Tôi hiểu rồi. Cảm ơn bạn." },
    ],
  },
  {
    id: "l3d4",
    studentName: "リン",
    partnerName: "タクシー運転手さん",
    title: "Đi taxi đến ga",
    scene: "Linh đi taxi đến ga, hỏi thời gian và giá tiền.",
    prepWordIds: ["l3v-takushii", "l3v-unchin", "l3vb-oriru"],
    lines: [
      { who: "student", jp: "すみません、駅《えき》まで お願《ねが》いします。", vi: "Xin lỗi, cho tôi đến nhà ga." },
      { who: "teacher", jp: "はい、分《わ》かります。", vi: "Vâng, tôi hiểu rồi." },
      { who: "student", jp: "どのくらい かかりますか。", vi: "Mất bao lâu ạ?" },
      { who: "teacher", jp: "十五分《じゅうごふん》 かかります。", vi: "Mất 15 phút." },
      { who: "student", jp: "いくらですか。", vi: "Bao nhiêu tiền ạ?" },
      { who: "teacher", jp: "千五百円《せんごひゃくえん》です。", vi: "Là 1.500 yên." },
      { who: "student", jp: "ここで 降《お》りても いいですか。", vi: "Tôi xuống ở đây có được không?" },
      { who: "teacher", jp: "はい、いいですよ。ありがとうございます。", vi: "Được chứ. Cảm ơn bạn." },
    ],
  },
  {
    id: "l3d5",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Tàu điện hay xe buýt?",
    scene: "Linh và Hana so sánh tàu điện và xe buýt để chọn cách đi học ngày mai.",
    prepWordIds: ["l3v-densha", "l3v-basu", "l3v-benri"],
    lines: [
      { who: "student", jp: "ハナさん、明日《あした》は 何《なに》で 学校《がっこう》へ 行《い》きますか。", vi: "Hana, ngày mai bạn đi học bằng gì?" },
      { who: "teacher", jp: "バスで 行《い》きます。リンさんは？", vi: "Mình đi xe buýt. Còn Linh?" },
      { who: "student", jp: "電車《でんしゃ》と バスと、どちらが 速《はや》いですか。", vi: "Tàu điện và xe buýt, cái nào nhanh hơn?" },
      { who: "teacher", jp: "電車《でんしゃ》のほうが 速《はや》いです。", vi: "Tàu điện nhanh hơn." },
      { who: "student", jp: "私《わたし》は 電車《でんしゃ》で 行《い》きます。", vi: "Mình sẽ đi bằng tàu điện." },
      { who: "teacher", jp: "バスは 四十分《よんじゅっぷん》 かかります。遅《おそ》いです。", vi: "Xe buýt mất 40 phút. Chậm lắm." },
      { who: "student", jp: "じゃあ、一緒《いっしょ》に 電車《でんしゃ》に 乗《の》りましょう。", vi: "Vậy chúng ta cùng đi tàu điện nhé." },
      { who: "teacher", jp: "はい、乗《の》りましょう。", vi: "Ừ, cùng đi nhé." },
    ],
  },
  {
    id: "l3d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Kể lại chuyến đi hôm qua",
    scene: "Linh kể cho Hana nghe chuyến đi Tokyo hôm qua — ôn lại thì quá khứ và từ của Bài 1–2.",
    prepWordIds: ["l3vb-aruku", "l3v-kaisoku", "l3vb-tsuku"],
    lines: [
      { who: "teacher", jp: "リンさん、昨日《きのう》は どうでしたか。", vi: "Linh, hôm qua thế nào?" },
      { who: "student", jp: "駅《えき》まで 歩《ある》いて 行《い》きました。", vi: "Mình đi bộ đến ga." },
      { who: "teacher", jp: "電車《でんしゃ》は どうでしたか。", vi: "Tàu điện thế nào?" },
      { who: "student", jp: "快速《かいそく》に 乗《の》りました。速《はや》かったです。", vi: "Mình đi tàu nhanh. Nhanh lắm." },
      { who: "teacher", jp: "東京《とうきょう》に 何時《なんじ》に 着《つ》きましたか。", vi: "Bạn đến Tokyo lúc mấy giờ?" },
      { who: "student", jp: "九時三十分《くじさんじゅっぷん》に 着《つ》きました。", vi: "Mình đến lúc 9 giờ 30 phút." },
      { who: "teacher", jp: "晩《ばん》は 何《なに》で 来《き》ましたか。", vi: "Buổi tối bạn về bằng gì?" },
      { who: "student", jp: "晩《ばん》は タクシーで 来《き》ました。便利《べんり》でした。", vi: "Buổi tối mình đi taxi về. Tiện lắm." },
    ],
  },
];

export const L3_LISTENING: ListeningItem[] = [
  {
    id: "l3l1",
    title: "Nghe 1 · Giá vé khứ hồi",
    jp: "片道《かたみち》は 二百円《にひゃくえん》です。往復《おうふく》は 四百円《よんひゃくえん》です。",
    vi: "Vé một chiều là 200 yên. Vé khứ hồi là 400 yên.",
    question: "Vé khứ hồi giá bao nhiêu?",
    options: ["200 yên", "400 yên", "600 yên"],
    answer: 1,
    explain: "往復は四百円です — vé khứ hồi là 400 yên, đúng gấp đôi vé một chiều của bài.",
  },
  {
    id: "l3l2",
    title: "Nghe 2 · Tàu đi mất bao lâu",
    jp: "駅《えき》から 東京《とうきょう》まで、電車《でんしゃ》で 二十五分《にじゅうごふん》 かかります。",
    vi: "Từ ga đến Tokyo, đi tàu điện mất 25 phút.",
    question: "Đi tàu điện từ ga đến Tokyo mất bao lâu?",
    options: ["15 phút", "25 phút", "40 phút"],
    answer: 1,
    explain: "電車で二十五分かかります — đi tàu điện mất 25 phút.",
  },
  {
    id: "l3l3",
    title: "Nghe 3 · Đi bộ đến ga",
    jp: "私《わたし》は 毎日《まいにち》、学校《がっこう》から 駅《えき》まで 歩《ある》いて 行《い》きます。十分《じゅっぷん》 かかります。",
    vi: "Mỗi ngày tôi đi bộ từ trường đến ga. Mất 10 phút.",
    question: "Bạn ấy đến ga bằng cách nào?",
    options: ["Đi bộ", "Đi xe buýt", "Đi taxi"],
    answer: 0,
    explain: "歩いて行きます — đi bộ đến (mẫu phương tiện đặc biệt của bài).",
  },
  {
    id: "l3l4",
    title: "Nghe 4 · Chuyển tàu ở Tokyo",
    jp: "東京駅《とうきょうえき》で 電車《でんしゃ》に 乗《の》り換《か》えます。ホームは 二番《にばん》です。",
    vi: "Tôi chuyển tàu ở ga Tokyo. Sân ga là số 2.",
    question: "Bạn ấy chuyển tàu ở đâu?",
    options: ["Ở ga Tokyo", "Ở trường", "Ở sân bay"],
    answer: 0,
    explain: "東京駅で乗り換えます — chuyển tàu ở ga Tokyo (〜で乗り換える).",
  },
  {
    id: "l3l5",
    title: "Nghe 5 · Tàu nhanh và tàu thường",
    jp: "快速《かいそく》は 速《はや》いです。普通《ふつう》は ゆっくりです。",
    vi: "Tàu nhanh thì nhanh. Tàu thường thì chậm rãi.",
    question: "Tàu nào nhanh?",
    options: ["Tàu thường", "Tàu nhanh", "Xe buýt"],
    answer: 1,
    explain: "快速は速いです — tàu nhanh thì nhanh. 快速 có chữ 速 (nhanh).",
  },
  {
    id: "l3l6",
    title: "Nghe 6 · Trễ tàu",
    jp: "すみません、電車《でんしゃ》に 遅《おく》れました。学校《がっこう》に 遅《おそ》く 着《つ》きました。",
    vi: "Xin lỗi, tôi đã bị trễ tàu. Tôi đến trường muộn.",
    question: "Vì sao bạn ấy đến trường muộn?",
    options: ["Vì đi bộ", "Vì bị trễ tàu", "Vì đi taxi"],
    answer: 1,
    explain: "電車に遅れました — đã bị trễ tàu (〜に遅れる của bài).",
  },
  {
    id: "l3l7",
    title: "Nghe 7 · Chỉ đường ra ga",
    jp: "まっすぐ 行《い》ってください。角《かど》を 左《ひだり》へ 曲《ま》がってください。駅《えき》は そこです。",
    vi: "Hãy đi thẳng. Hãy rẽ trái ở góc đường. Nhà ga ở ngay đó.",
    question: "Ở góc đường thì rẽ hướng nào?",
    options: ["Rẽ phải", "Rẽ trái", "Đi thẳng tiếp"],
    answer: 1,
    explain: "角を左へ曲がってください — hãy rẽ trái ở góc đường.",
  },
  {
    id: "l3l8",
    title: "Nghe 8 · Chuyến tàu cuối",
    jp: "終電《しゅうでん》は 十二時《じゅうにじ》です。晩《ばん》は 早《はや》く 駅《えき》へ 行《い》きましょう。",
    vi: "Chuyến tàu cuối là 12 giờ đêm. Buổi tối chúng ta ra ga sớm nhé.",
    question: "Chuyến tàu cuối là mấy giờ?",
    options: ["10 giờ", "11 giờ", "12 giờ đêm"],
    answer: 2,
    explain: "終電は十二時です — chuyến cuối là 12 giờ. 行きましょう (đi nhé) là mẫu 〜ましょう của Bài 1.",
  },
];

export const L3_READING: ReadingData = {
  title: "Đi Tokyo bằng tàu điện",
  paragraphs: [
    "私《わたし》は リンです。学校《がっこう》から 駅《えき》まで 歩《ある》いて 行《い》きます。十分《じゅっぷん》 かかります。駅《えき》は 近《ちか》いです。",
    "駅《えき》から 東京《とうきょう》まで 電車《でんしゃ》で 行《い》きます。二十五分《にじゅうごふん》 かかります。切符《きっぷ》は 片道《かたみち》 二百円《にひゃくえん》です。次《つぎ》の 電車《でんしゃ》は 九時五分《くじごふん》に 出発《しゅっぱつ》します。",
    "九時三十分《くじさんじゅっぷん》に 東京《とうきょう》に 着《つ》きます。快速《かいそく》は 速《はや》いです。晩《ばん》は タクシーで 来《き》ます。タクシーは 千五百円《せんごひゃくえん》です。便利《べんり》です。",
  ],
  questions: [
    {
      q: "学校《がっこう》から 駅《えき》まで どのくらい かかりますか。",
      options: ["十分《じゅっぷん》", "二十五分《にじゅうごふん》", "四十分《よんじゅっぷん》"],
      answer: 0,
      explain: "Đoạn 1: 学校から駅まで歩いて行きます。十分かかります — đi bộ mất 10 phút.",
    },
    {
      q: "次《つぎ》の 電車《でんしゃ》は 何時《なんじ》に 出発《しゅっぱつ》しますか。",
      options: ["九時《くじ》", "九時五分《くじごふん》", "九時三十分《くじさんじゅっぷん》"],
      answer: 1,
      explain: "Đoạn 2: 次の電車は九時五分に出発します — chuyến tiếp theo khởi hành 9 giờ 5 phút.",
    },
    {
      q: "晩《ばん》は 何《なに》で 来《き》ますか。",
      options: ["バス", "電車《でんしゃ》", "タクシー"],
      answer: 2,
      explain: "Đoạn 3: 晩はタクシーで来ます — buổi tối Linh đi taxi về.",
    },
  ],
};

export const L3_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「切符」の意味は？", options: ["vé tàu / xe", "bản đồ", "bảng giờ tàu", "cửa soát vé"], answer: 0, explain: "切符 (きっぷ) = vé. Mua ở 窓口 hoặc 券売機." },
  { type: "Chọn kanji theo cách đọc", q: "「えき」はどれですか。", options: ["駅", "道", "車", "図"], answer: 0, explain: "えき = 駅 = nhà ga." },
  { type: "Điền vào câu", q: "電車《でんしゃ》 ＿＿ 乗《の》ります。", options: ["を", "に", "へ", "と"], answer: 1, explain: "乗る đi với に: 電車に乗ります. Xuống xe 降りる mới dùng を." },
  { type: "Chọn nghĩa", q: "「往復」の意味は？", options: ["một chiều", "khứ hồi (đi và về)", "chuyển tàu", "chuyến cuối"], answer: 1, explain: "往復 (おうふく) = khứ hồi. Một chiều là 片道, chuyến cuối là 終電." },
  { type: "Điền vào câu", q: "学校《がっこう》から 駅《えき》 ＿＿ 歩《ある》きます。", options: ["まで", "から", "でも", "より"], answer: 0, explain: "Cặp から…まで: 学校から駅まで = từ trường đến ga." },
  { type: "Chọn cách đọc", q: "「時刻表」の読み方は？", options: ["じこくひょう", "じかんひょう", "でんしゃひょう", "きっぷひょう"], answer: 0, explain: "時刻表 đọc là じこくひょう = bảng giờ tàu." },
  { type: "Điền vào câu", q: "バス ＿＿ 学校《がっこう》へ 行《い》きます。", options: ["を", "に", "で", "へ"], answer: 2, explain: "Phương tiện di chuyển đi với で: バスで行きます." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu chỉ đường nào đúng?", options: ["まっすぐ行くてください", "まっすぐ行ってください", "まっすぐ行きますください", "まっすぐ行ったください"], answer: 1, explain: "行く → thể て là 行って, nên: まっすぐ行ってください (mẫu 〜てください của Bài 1)." },
  { type: "Chọn nghĩa", q: "「乗り換え」の意味は？", options: ["xuống xe", "lên xe", "chuyển tàu / đổi xe", "khởi hành"], answer: 2, explain: "乗り換え (のりかえ) = chuyển tàu. Động từ của nó là 乗り換える." },
  { type: "Điền vào câu", q: "駅《えき》まで ＿＿ かかりますか。(hỏi mất bao lâu)", options: ["いくら", "いくつ", "どのくらい", "どれ"], answer: 2, explain: "Hỏi thời lượng dùng どのくらい: 駅までどのくらいかかりますか. いくら là hỏi giá (Bài 2)." },
];

export const LESSON3: LessonContent = {
  id: "l3",
  no: 3,
  jpKicker: "交通《こうつう》",
  titleVi: "Đi lại",
  headerBlurb:
    "Bài 3 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–2 để ôn lại (ôn xoắn ốc) — hỏi giá, 〜で払います, 次の〜, 〜てください đều quay lại trong bối cảnh đi lại.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của một chuyến đi: phương tiện & nơi chốn, vé & ga, đường sá & hỏi đường, giờ giấc & lịch tàu, phương hướng & vị trí. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay trên đường đi. Cặp trợ từ 乗る (に) / 降りる (を) là trọng tâm của bài.",
  grammarSub:
    "8 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là hỏi đường, mua vé và lên tàu được ngay.",
  numbersTitle: "Giờ giấc – thời lượng – giá vé",
  numbersSub:
    "Đọc giờ tàu theo 〜時〜分, nói thời lượng chuyến đi bằng 〜分 / 〜時間, và đọc giá vé của đúng tuyến đường trong bài này.",
  numberTables: [
    {
      title: "Giờ tàu hay gặp (〜時〜分)",
      rows: [
        { label: "5 giờ", jp: "五時", reading: "ごじ" },
        { label: "9 giờ", jp: "九時", reading: "くじ" },
        { label: "9 giờ 5 phút", jp: "九時五分", reading: "くじごふん" },
        { label: "9 giờ 30 phút", jp: "九時三十分", reading: "くじさんじゅっぷん" },
        { label: "10 giờ", jp: "十時", reading: "じゅうじ" },
        { label: "12 giờ đêm", jp: "十二時", reading: "じゅうにじ" },
      ],
    },
    {
      title: "Thời lượng chuyến đi",
      rows: [
        { label: "10 phút (đi bộ trường → ga)", jp: "十分", reading: "じゅっぷん" },
        { label: "15 phút (taxi)", jp: "十五分", reading: "じゅうごふん" },
        { label: "25 phút (tàu điện)", jp: "二十五分", reading: "にじゅうごふん" },
        { label: "30 phút", jp: "三十分", reading: "さんじゅっぷん" },
        { label: "40 phút (xe buýt)", jp: "四十分", reading: "よんじゅっぷん" },
        { label: "1 tiếng", jp: "一時間", reading: "いちじかん" },
      ],
    },
    {
      title: "Giá vé của bài này (〜円)",
      rows: [
        { label: "200 yên (tàu, một chiều)", jp: "二百円", reading: "にひゃくえん" },
        { label: "210 yên (xe buýt)", jp: "二百十円", reading: "にひゃくじゅうえん" },
        { label: "400 yên (tàu, khứ hồi)", jp: "四百円", reading: "よんひゃくえん" },
        { label: "1.500 yên (taxi)", jp: "千五百円", reading: "せんごひゃくえん" },
      ],
    },
  ],
  cando: L3_CANDO,
  vocabGroups: L3_VOCAB_GROUPS,
  verbs: L3_VERBS,
  kanji: L3_KANJI,
  grammar: L3_GRAMMAR,
  mistakes: L3_MISTAKES,
  dialogues: L3_DIALOGUES,
  listening: L3_LISTENING,
  reading: L3_READING,
  quiz: L3_QUIZ,
  allWords: buildAllWords(L3_VOCAB_GROUPS, L3_VERBS),
};

/* ================= BÀI 4 · 家と暮らし (NHÀ Ở) =================
   Làm theo đúng format Bài 1–3: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, mẫu ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1 (thời gian,
   〜てください, 窓・机・椅子), Bài 2 (〜をください, 石鹸) và Bài 3
   (〜から〜まで, 〜てもいいですか, 近い).
   Số liệu nhất quán xuyên suốt cả bài: căn hộ của Linh ở cách ga đi bộ
   5 phút; tiền nhà 50.000 yên / tháng (五万円); phòng rộng và sáng;
   giờ giấc sinh hoạt — dậy 7 giờ sáng, ăn sáng 7 giờ 30, đi học 8 giờ,
   về nhà 6 giờ chiều, ăn tối 7 giờ tối, ngủ 11 giờ đêm. */

export const L4_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l4-phong",
    title: "Phòng & khu vực trong nhà",
    items: [
      { id: "l4v-ie", jp: "家", reading: "いえ", vi: "nhà", ex: "家《いえ》へ 帰《かえ》ります。", exVi: "Tôi về nhà." },
      { id: "l4v-heya", jp: "部屋", reading: "へや", vi: "phòng / căn phòng", ex: "部屋《へや》は 広《ひろ》いです。", exVi: "Phòng thì rộng." },
      { id: "l4v-genkan", jp: "玄関", reading: "げんかん", vi: "lối vào nhà / sảnh trước cửa", ex: "玄関《げんかん》に 鍵《かぎ》が あります。", exVi: "Chìa khóa ở lối vào." },
      { id: "l4v-daidokoro", jp: "台所", reading: "だいどころ", vi: "nhà bếp", ex: "台所《だいどころ》で 料理《りょうり》します。", exVi: "Tôi nấu ăn ở bếp." },
      { id: "l4v-toire", jp: "トイレ", reading: "トイレ", vi: "nhà vệ sinh", ex: "トイレは 玄関《げんかん》の 隣《となり》です。", exVi: "Nhà vệ sinh ở bên cạnh lối vào." },
      { id: "l4v-ofuro", jp: "お風呂", reading: "おふろ", vi: "phòng tắm / bồn tắm", ex: "お風呂《ふろ》は 広《ひろ》いです。", exVi: "Phòng tắm thì rộng." },
      { id: "l4v-ima", jp: "居間", reading: "いま", vi: "phòng khách", ex: "居間《いま》に テレビが あります。", exVi: "Ở phòng khách có TV." },
      { id: "l4v-shinshitsu", jp: "寝室", reading: "しんしつ", vi: "phòng ngủ", ex: "寝室《しんしつ》に ベッドが あります。", exVi: "Ở phòng ngủ có giường." },
      { id: "l4v-beranda", jp: "ベランダ", reading: "ベランダ", vi: "ban công", ex: "ベランダで 洗濯《せんたく》を します。", exVi: "Tôi giặt đồ ở ban công." },
      { id: "l4v-niwa", jp: "庭", reading: "にわ", vi: "sân / vườn", ex: "庭《にわ》は 小《ちい》さいです。", exVi: "Sân thì nhỏ." },
    ],
  },
  {
    id: "l4-dodac",
    title: "Đồ đạc & thiết bị trong nhà",
    items: [
      { id: "l4v-beddo", jp: "ベッド", reading: "ベッド", vi: "giường", ex: "寝室《しんしつ》に ベッドが あります。", exVi: "Ở phòng ngủ có giường." },
      { id: "l4v-futon", jp: "布団", reading: "ふとん", vi: "nệm futon (chăn nệm kiểu Nhật)", ex: "布団《ふとん》で 寝《ね》ます。", exVi: "Tôi ngủ trên nệm futon." },
      { id: "l4v-teeburu", jp: "テーブル", reading: "テーブル", vi: "bàn (kiểu Tây)", ex: "居間《いま》に テーブルが あります。", exVi: "Ở phòng khách có bàn." },
      { id: "l4v-sofa", jp: "ソファ", reading: "ソファ", vi: "ghế sofa", ex: "ソファは 大《おお》きいです。", exVi: "Ghế sofa thì to." },
      { id: "l4v-reizouko", jp: "冷蔵庫", reading: "れいぞうこ", vi: "tủ lạnh", ex: "冷蔵庫《れいぞうこ》は 台所《だいどころ》に あります。", exVi: "Tủ lạnh ở trong bếp." },
      { id: "l4v-sentakuki", jp: "洗濯機", reading: "せんたくき", vi: "máy giặt", ex: "洗濯機《せんたくき》は ベランダに あります。", exVi: "Máy giặt ở ban công." },
      { id: "l4v-terebi", jp: "テレビ", reading: "テレビ", vi: "TV / tivi", ex: "晩《ばん》、テレビを 見《み》ます。", exVi: "Buổi tối, tôi xem TV." },
      { id: "l4v-eakon", jp: "エアコン", reading: "エアコン", vi: "điều hòa", ex: "エアコンを つけてください。", exVi: "Hãy bật điều hòa." },
      { id: "l4v-kagi", jp: "鍵", reading: "かぎ", vi: "chìa khóa", ex: "鍵《かぎ》は 玄関《げんかん》に あります。", exVi: "Chìa khóa ở lối vào." },
      { id: "l4v-kaaten", jp: "カーテン", reading: "カーテン", vi: "rèm cửa", ex: "窓《まど》に カーテンが あります。", exVi: "Ở cửa sổ có rèm." },
    ],
  },
  {
    id: "l4-viecnha",
    title: "Việc nhà & sinh hoạt",
    items: [
      { id: "l4v-souji", jp: "掃除", reading: "そうじ", vi: "việc dọn dẹp", ex: "週末《しゅうまつ》、掃除《そうじ》します。", exVi: "Cuối tuần, tôi dọn dẹp." },
      { id: "l4v-sentaku", jp: "洗濯", reading: "せんたく", vi: "việc giặt giũ", ex: "朝《あさ》、洗濯《せんたく》します。", exVi: "Buổi sáng, tôi giặt đồ." },
      { id: "l4v-ryouri", jp: "料理", reading: "りょうり", vi: "việc nấu ăn / món ăn", ex: "台所《だいどころ》で 料理《りょうり》します。", exVi: "Tôi nấu ăn ở bếp." },
      { id: "l4v-gomi", jp: "ごみ", reading: "ごみ", vi: "rác", ex: "ごみは 玄関《げんかん》に あります。", exVi: "Rác ở lối vào." },
      { id: "l4v-shawaa", jp: "シャワー", reading: "シャワー", vi: "vòi hoa sen / tắm vòi sen", ex: "シャワーを 使《つか》います。", exVi: "Tôi dùng vòi hoa sen." },
      { id: "l4v-asagohan", jp: "朝ご飯", reading: "あさごはん", vi: "bữa sáng", ex: "七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べます。", exVi: "Tôi ăn sáng lúc 7 giờ 30." },
      { id: "l4v-bangohan", jp: "晩ご飯", reading: "ばんごはん", vi: "bữa tối", ex: "晩《ばん》ご飯《はん》は 七時《しちじ》です。", exVi: "Bữa tối là lúc 7 giờ tối." },
      { id: "l4v-denki", jp: "電気", reading: "でんき", vi: "điện / đèn điện", ex: "電気《でんき》を 消《け》してください。", exVi: "Hãy tắt đèn điện." },
      { id: "l4v-oyu", jp: "お湯", reading: "おゆ", vi: "nước nóng", ex: "お湯《ゆ》は お風呂《ふろ》に あります。", exVi: "Nước nóng có ở phòng tắm." },
      { id: "l4v-internet", jp: "インターネット", reading: "インターネット", vi: "internet", ex: "部屋《へや》に インターネットが あります。", exVi: "Phòng có internet." },
    ],
  },
  {
    id: "l4-thuenha",
    title: "Thuê nhà & hỏi về nhà",
    items: [
      { id: "l4v-yachin", jp: "家賃", reading: "やちん", vi: "tiền thuê nhà", ex: "家賃《やちん》は 五万円《ごまんえん》です。", exVi: "Tiền thuê nhà là 50.000 yên." },
      { id: "l4v-apaato", jp: "アパート", reading: "アパート", vi: "căn hộ (tòa nhà căn hộ nhỏ)", ex: "アパートは 駅《えき》の 近《ちか》くです。", exVi: "Căn hộ ở gần ga." },
      { id: "l4v-manshon", jp: "マンション", reading: "マンション", vi: "chung cư (tòa nhà lớn hơn)", ex: "マンションは 高《たか》いです。", exVi: "Chung cư thì đắt." },
      { id: "l4v-ooyasan", jp: "大家さん", reading: "おおやさん", vi: "chủ nhà", ex: "大家《おおや》さんは 優《やさ》しいです。", exVi: "Chủ nhà thì tốt bụng." },
      { id: "l4v-fudousan", jp: "不動産屋", reading: "ふどうさんや", vi: "cửa hàng / môi giới bất động sản", ex: "不動産屋《ふどうさんや》に 聞《き》きます。", exVi: "Tôi hỏi ở cửa hàng bất động sản." },
      { id: "l4v-hiroi", jp: "広い", reading: "ひろい", vi: "rộng", ex: "部屋《へや》は 広《ひろ》いです。", exVi: "Phòng thì rộng." },
      { id: "l4v-semai", jp: "狭い", reading: "せまい", vi: "hẹp / chật", ex: "台所《だいどころ》は 狭《せま》いです。", exVi: "Bếp thì hẹp." },
      { id: "l4v-atarashii", jp: "新しい", reading: "あたらしい", vi: "mới", ex: "この アパートは 新《あたら》しいです。", exVi: "Căn hộ này mới." },
      { id: "l4v-furui", jp: "古い", reading: "ふるい", vi: "cũ", ex: "あの 家《いえ》は 古《ふる》いです。", exVi: "Ngôi nhà kia cũ." },
      { id: "l4v-akarui", jp: "明るい", reading: "あかるい", vi: "sáng sủa", ex: "部屋《へや》は 明《あか》るいです。", exVi: "Phòng thì sáng sủa." },
    ],
  },
  {
    id: "l4-thoiquen",
    title: "Thời gian & thói quen ở nhà",
    items: [
      { id: "l4v-maiasa", jp: "毎朝", reading: "まいあさ", vi: "mỗi sáng", ex: "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。", exVi: "Mỗi sáng tôi dậy lúc 7 giờ." },
      { id: "l4v-maiban", jp: "毎晩", reading: "まいばん", vi: "mỗi tối", ex: "毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。", exVi: "Mỗi tối tôi ngủ lúc 11 giờ." },
      { id: "l4v-shuumatsu", jp: "週末", reading: "しゅうまつ", vi: "cuối tuần", ex: "週末《しゅうまつ》は 掃除《そうじ》します。", exVi: "Cuối tuần tôi dọn dẹp." },
      { id: "l4v-heijitsu", jp: "平日", reading: "へいじつ", vi: "ngày thường (ngày đi học / đi làm)", ex: "平日《へいじつ》は 学校《がっこう》へ 行《い》きます。", exVi: "Ngày thường tôi đi học." },
      { id: "l4v-kyuujitsu", jp: "休日", reading: "きゅうじつ", vi: "ngày nghỉ", ex: "休日《きゅうじつ》は 家《いえ》です。", exVi: "Ngày nghỉ tôi ở nhà." },
      { id: "l4v-gozen", jp: "午前", reading: "ごぜん", vi: "buổi sáng (trước 12 giờ trưa)", ex: "午前《ごぜん》 七時《しちじ》に 起《お》きます。", exVi: "Tôi dậy lúc 7 giờ sáng." },
      { id: "l4v-gogo", jp: "午後", reading: "ごご", vi: "buổi chiều / tối (sau 12 giờ trưa)", ex: "午後《ごご》 六時《ろくじ》に 帰《かえ》ります。", exVi: "Tôi về nhà lúc 6 giờ chiều." },
      { id: "l4v-hayaku", jp: "早く", reading: "はやく", vi: "sớm / nhanh", ex: "今日《きょう》は 早《はや》く 起《お》きます。", exVi: "Hôm nay tôi dậy sớm." },
      { id: "l4v-osoku", jp: "遅く", reading: "おそく", vi: "muộn", ex: "晩《ばん》 遅《おそ》く 帰《かえ》ります。", exVi: "Buổi tối tôi về muộn." },
      { id: "l4v-hitorigurashi", jp: "一人暮らし", reading: "ひとりぐらし", vi: "sống một mình", ex: "私《わたし》は 一人暮《ひとりぐ》らしです。", exVi: "Tôi sống một mình." },
    ],
  },
];

export const L4_VERBS: VerbItem[] = [
  { id: "l4vb-sumu", jp: "住む", reading: "すむ", group: "I", particle: "〜に 住む", structure: "[Nơi / căn hộ] に 住みます", masu: "住みます", te: "住んで", usage: "Nơi mình sống đi với に, không dùng へ: アパートに住みます. Dạng 〜たい là 住みたいです (muốn sống ở...). Thể て là すんで.", vi: "sống / ở", ex: "アパートに 住《す》みます。", exVi: "Tôi sống ở căn hộ." },
  { id: "l4vb-okiru", jp: "起きる", reading: "おきる", group: "II", particle: "[Giờ] に 起きる", structure: "[Giờ] に 起きます", masu: "起きます", te: "起きて", usage: "Giờ thức dậy đi với に: 七時に起きます. Nhóm II bỏ る: おきる → おきます / おきて. Cặp ngược với 寝る (đi ngủ).", vi: "thức dậy", ex: "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。", exVi: "Mỗi sáng tôi dậy lúc 7 giờ." },
  { id: "l4vb-neru", jp: "寝る", reading: "ねる", group: "II", particle: "[Giờ] に 寝る", structure: "[Giờ] に 寝ます", masu: "寝ます", te: "寝て", usage: "Giờ đi ngủ đi với に, giống 起きる: 十一時に寝ます. Nhóm II bỏ る: ねる → ねます / ねて. Lời chúc ngủ ngon là おやすみなさい.", vi: "ngủ / đi ngủ", ex: "毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。", exVi: "Mỗi tối tôi ngủ lúc 11 giờ." },
  { id: "l4vb-kaeru", jp: "帰る", reading: "かえる", group: "I", particle: "〜へ / 〜に 帰る", structure: "[Nhà] へ [Giờ] に 帰ります", masu: "帰ります", te: "帰って", usage: "Nơi trở về đi với へ hoặc に, không dùng を — giống 行く ở Bài 1. Thể て là かえって (dù đuôi る nhưng là nhóm I, không phải nhóm II).", vi: "về (nhà, quê)", ex: "午後《ごご》 六時《ろくじ》に 家《いえ》へ 帰《かえ》ります。", exVi: "Tôi về nhà lúc 6 giờ chiều." },
  { id: "l4vb-akeru", jp: "開ける", reading: "あける", group: "II", particle: "〜を 開ける", structure: "[Cửa / cửa sổ] を 開けます", masu: "開けます", te: "開けて", usage: "Đồ mình mở đi với を. Nhóm II bỏ る: あける → あけます / あけて. Dạng xin phép: 開けてもいいですか; dạng nhờ: 開けてください (Bài 1).", vi: "mở (cửa, cửa sổ)", ex: "窓《まど》を 開《あ》けます。", exVi: "Tôi mở cửa sổ." },
  { id: "l4vb-shimeru", jp: "閉める", reading: "しめる", group: "II", particle: "〜を 閉める", structure: "[Cửa / cửa sổ] を 閉めます", masu: "閉めます", te: "閉めて", usage: "Đồ mình đóng đi với を, cặp ngược với 開ける. Nhóm II bỏ る: しめる → しめます / しめて. Đừng nhầm với 閉まる (tự đóng, không có người đóng).", vi: "đóng (cửa, cửa sổ)", ex: "ドアを 閉《し》めます。", exVi: "Tôi đóng cửa." },
  { id: "l4vb-tsukeru", jp: "つける", reading: "つける", group: "II", particle: "〜を つける", structure: "[Điện / điều hòa / TV] を つけます", masu: "つけます", te: "つけて", usage: "Bật điện, điều hòa, TV: đồ được bật đi với を. Nhóm II bỏ る. Đây là cặp ngược với 消す (tắt). Câu ở nhà hay dùng nhất: エアコンをつけてください.", vi: "bật (điện, điều hòa)", ex: "エアコンを つけます。", exVi: "Tôi bật điều hòa." },
  { id: "l4vb-kesu", jp: "消す", reading: "けす", group: "I", particle: "〜を 消す", structure: "[Điện / điều hòa / TV] を 消します", masu: "消します", te: "消して", usage: "Tắt điện, điều hòa, TV: đồ được tắt đi với を. Nhóm I: けす → けします / けして. Cặp ngược với つける (bật). Dạng đừng làm: 消さないでください không đúng — 消す là tắt, muốn nói đừng tắt thì vẫn dùng 消さないでください.", vi: "tắt (điện, điều hòa)", ex: "電気《でんき》を 消《け》します。", exVi: "Tôi tắt đèn điện." },
  { id: "l4vb-arau", jp: "洗う", reading: "あらう", group: "I", particle: "〜を 洗う", structure: "[Đồ / tay / rau] を 洗います", masu: "洗います", te: "洗って", usage: "Đồ được rửa / giặt đi với を. Nhóm I đuôi う → います, thể て là って: あらう → あらって. Chữ 洗 còn có trong 洗濯 (giặt giũ) và 洗濯機 (máy giặt) của bài này.", vi: "rửa / giặt (bằng tay)", ex: "手《て》を 洗《あら》います。", exVi: "Tôi rửa tay." },
  { id: "l4vb-soujisuru", jp: "掃除する", reading: "そうじする", group: "III", particle: "〜を 掃除する", structure: "[Phòng / nhà] を 掃除します", masu: "掃除します", te: "掃除して", usage: "Nơi được dọn đi với を. Nhóm III dạng 〜する giống 勉強する (Bài 1) và 出発する (Bài 3): する → します / して. Danh từ 掃除 đứng một mình cũng dùng được: 掃除は週末です.", vi: "dọn dẹp", ex: "部屋《へや》を 掃除《そうじ》します。", exVi: "Tôi dọn phòng." },
];

export const L4_KANJI: KanjiItem[] = [
  { char: "家", on: "カ", kun: "いえ", vi: "nhà", compounds: [
    { jp: "家", reading: "いえ", vi: "nhà", inLesson: true },
    { jp: "家賃", reading: "やちん", vi: "tiền thuê nhà", inLesson: true },
    { jp: "大家さん", reading: "おおやさん", vi: "chủ nhà", inLesson: true },
  ]},
  { char: "部", on: "ブ", kun: "—", vi: "phần / bộ phận", compounds: [
    { jp: "部屋", reading: "へや", vi: "phòng", inLesson: true },
  ]},
  { char: "屋", on: "オク", kun: "や", vi: "mái nhà / cửa hàng", compounds: [
    { jp: "部屋", reading: "へや", vi: "phòng", inLesson: true },
    { jp: "不動産屋", reading: "ふどうさんや", vi: "môi giới bất động sản", inLesson: true },
  ]},
  { char: "玄", on: "ゲン", kun: "—", vi: "huyền / tối sâu", compounds: [
    { jp: "玄関", reading: "げんかん", vi: "lối vào nhà", inLesson: true },
  ]},
  { char: "関", on: "カン", kun: "せき", vi: "cửa ải / liên quan", compounds: [
    { jp: "玄関", reading: "げんかん", vi: "lối vào nhà", inLesson: true },
  ]},
  { char: "台", on: "ダイ", kun: "—", vi: "bệ / đài", compounds: [
    { jp: "台所", reading: "だいどころ", vi: "nhà bếp", inLesson: true },
  ]},
  { char: "所", on: "ショ", kun: "ところ", vi: "nơi / chỗ", compounds: [
    { jp: "台所", reading: "だいどころ", vi: "nhà bếp", inLesson: true },
    { jp: "住所", reading: "じゅうしょ", vi: "địa chỉ", inLesson: false },
  ]},
  { char: "風", on: "フウ", kun: "かぜ", vi: "gió", compounds: [
    { jp: "お風呂", reading: "おふろ", vi: "phòng tắm / bồn tắm", inLesson: true },
    { jp: "風", reading: "かぜ", vi: "gió", inLesson: false },
  ]},
  { char: "居", on: "キョ", kun: "い・る", vi: "ở / cư trú", compounds: [
    { jp: "居間", reading: "いま", vi: "phòng khách", inLesson: true },
    { jp: "住む", reading: "すむ", vi: "sống / ở (động từ của bài)", inLesson: false },
  ]},
  { char: "寝", on: "シン", kun: "ね・る", vi: "ngủ", compounds: [
    { jp: "寝室", reading: "しんしつ", vi: "phòng ngủ", inLesson: true },
    { jp: "寝る", reading: "ねる", vi: "ngủ (động từ của bài)", inLesson: true },
  ]},
  { char: "室", on: "シツ", kun: "むろ", vi: "phòng", compounds: [
    { jp: "寝室", reading: "しんしつ", vi: "phòng ngủ", inLesson: true },
    { jp: "教室", reading: "きょうしつ", vi: "phòng học (Bài 1)", inLesson: false },
  ]},
  { char: "冷", on: "レイ", kun: "つめ・たい", vi: "lạnh", compounds: [
    { jp: "冷蔵庫", reading: "れいぞうこ", vi: "tủ lạnh", inLesson: true },
    { jp: "冷たい", reading: "つめたい", vi: "lạnh (khi chạm vào)", inLesson: false },
  ]},
  { char: "洗", on: "セン", kun: "あら・う", vi: "rửa / giặt", compounds: [
    { jp: "洗濯", reading: "せんたく", vi: "việc giặt giũ", inLesson: true },
    { jp: "洗濯機", reading: "せんたくき", vi: "máy giặt", inLesson: true },
    { jp: "洗う", reading: "あらう", vi: "rửa / giặt (động từ của bài)", inLesson: true },
  ]},
  { char: "機", on: "キ", kun: "—", vi: "máy / cơ", compounds: [
    { jp: "洗濯機", reading: "せんたくき", vi: "máy giặt", inLesson: true },
    { jp: "飛行機", reading: "ひこうき", vi: "máy bay (Bài 3)", inLesson: false },
  ]},
  { char: "鍵", on: "ケン", kun: "かぎ", vi: "chìa khóa", compounds: [
    { jp: "鍵", reading: "かぎ", vi: "chìa khóa", inLesson: true },
  ]},
  { char: "掃", on: "ソウ", kun: "は・く", vi: "quét / dọn", compounds: [
    { jp: "掃除", reading: "そうじ", vi: "việc dọn dẹp", inLesson: true },
    { jp: "掃除する", reading: "そうじする", vi: "dọn dẹp (động từ của bài)", inLesson: true },
  ]},
  { char: "料", on: "リョウ", kun: "—", vi: "liệu / phí", compounds: [
    { jp: "料理", reading: "りょうり", vi: "việc nấu ăn / món ăn", inLesson: true },
    { jp: "料金", reading: "りょうきん", vi: "phí / cước", inLesson: false },
  ]},
  { char: "理", on: "リ", kun: "—", vi: "lý / lẽ", compounds: [
    { jp: "料理", reading: "りょうり", vi: "việc nấu ăn / món ăn", inLesson: true },
    { jp: "便利", reading: "べんり", vi: "tiện lợi (Bài 3)", inLesson: false },
  ]},
  { char: "広", on: "コウ", kun: "ひろ・い", vi: "rộng", compounds: [
    { jp: "広い", reading: "ひろい", vi: "rộng", inLesson: true },
  ]},
  { char: "明", on: "メイ", kun: "あか・るい", vi: "sáng", compounds: [
    { jp: "明るい", reading: "あかるい", vi: "sáng sủa", inLesson: true },
    { jp: "明日", reading: "あした", vi: "ngày mai (Bài 1)", inLesson: false },
  ]},
];

export const L4_CANDO: { jp: string; vi: string }[] = [
  { jp: "不動産屋《ふどうさんや》で 家賃《やちん》を 聞《き》くことが できます。", vi: "Hỏi được tiền nhà, vị trí và tình trạng phòng ở cửa hàng bất động sản." },
  { jp: "「寝室《しんしつ》に ベッドが あります」と 部屋《へや》を 紹介《しょうかい》できます。", vi: "Giới thiệu được phòng của mình: đồ gì ở phòng nào." },
  { jp: "毎朝《まいあさ》の 習慣《しゅうかん》を 時間《じかん》と 一緒《いっしょ》に 言《い》えます。", vi: "Nói được thói quen hằng ngày kèm giờ giấc: dậy mấy giờ, ăn sáng mấy giờ, ngủ mấy giờ." },
  { jp: "「窓《まど》を 開《あ》けても いいですか」と 大家《おおや》さんに 聞《き》けます。", vi: "Xin phép chủ nhà được khi muốn mở cửa sổ, bật điều hòa ở nhà thuê." },
  { jp: "週末《しゅうまつ》の 掃除《そうじ》と 洗濯《せんたく》の 予定《よてい》が 言《い》えます。", vi: "Nói được kế hoạch việc nhà cuối tuần theo thứ tự bằng thể て." },
];

export const L4_GRAMMAR: GrammarItem[] = [
  {
    id: "l4g-arimasu",
    title: "〜に あります",
    formula: "[Đồ vật] は [Nơi] に あります ・ [Nơi] に [Đồ vật] が あります",
    useVi: "Nói đồ đạc ở đâu trong nhà: đồ vật là chủ đề thì dùng は…にあります; muốn nhấn mạnh 'ở nơi đó có cái gì' thì dùng に…があります. Chỉ dùng cho đồ vật — người và động vật dùng います, sẽ gặp ở các bài sau.",
    examples: [
      { jp: "ベッドは 寝室《しんしつ》に あります。", vi: "Giường ở trong phòng ngủ." },
      { jp: "寝室《しんしつ》に ベッドが あります。", vi: "Ở phòng ngủ có giường." },
      { jp: "冷蔵庫《れいぞうこ》は 台所《だいどころ》に あります。", vi: "Tủ lạnh ở trong bếp." },
    ],
    dialogueJp: "寝室《しんしつ》に ベッドと 布団《ふとん》が あります。",
    dialogueVi: "Ở phòng ngủ có giường và nệm futon. (Hội thoại 2)",
  },
  {
    id: "l4g-jikan-ni",
    title: "[Giờ] に 〜ます · 毎朝 / 毎晩",
    formula: "[Giờ] に [động từ] ます ・ 毎朝《まいあさ》 / 毎晩《まいばん》 + [Giờ] に 〜ます",
    useVi: "Nói giờ giấc sinh hoạt: giờ cụ thể đi với trợ từ に trước động từ (7時に起きます). Thêm 毎朝 / 毎晩 ở đầu câu để nói thói quen lặp lại mỗi ngày.",
    examples: [
      { jp: "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。", vi: "Mỗi sáng tôi dậy lúc 7 giờ." },
      { jp: "八時《はちじ》に 学校《がっこう》へ 行《い》きます。", vi: "Tôi đi học lúc 8 giờ." },
      { jp: "毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。", vi: "Mỗi tối tôi ngủ lúc 11 giờ." },
    ],
    dialogueJp: "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。",
    dialogueVi: "Mỗi sáng tôi dậy lúc 7 giờ. (Hội thoại 3)",
  },
  {
    id: "l4g-te-sequence",
    title: "〜て、〜て、〜ます (thứ tự việc nhà)",
    formula: "Động từ thể て、Động từ thể て、Động từ thể ます",
    useVi: "Liệt kê các việc làm theo thứ tự trong một buổi: nối các động từ bằng thể て rồi kết thúc bằng thể ます. Đây là cách kể một buổi sáng / một buổi dọn nhà gọn nhất, mở rộng từ mẫu chỉ đường của Bài 3.",
    examples: [
      { jp: "起《お》きて、シャワーを 使《つか》って、朝《あさ》ご飯《はん》を 食《た》べます。", vi: "Tôi dậy, tắm vòi sen rồi ăn sáng." },
      { jp: "部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》して、料理《りょうり》します。", vi: "Tôi dọn phòng, giặt đồ rồi nấu ăn." },
      { jp: "家《いえ》へ 帰《かえ》って、手《て》を 洗《あら》って、晩《ばん》ご飯《はん》を 食《た》べます。", vi: "Tôi về nhà, rửa tay rồi ăn tối." },
    ],
    dialogueJp: "部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》して、ごみを 出《だ》します。",
    dialogueVi: "Tôi dọn phòng, giặt đồ rồi mang rác ra. (Hội thoại 4)",
  },
  {
    id: "l4g-tai",
    title: "〜たいです",
    formula: "Động từ thể ます bỏ ます + たいです",
    useVi: "\"Muốn làm ~\": nói mong muốn của chính mình — muốn sống ở căn hộ mới, muốn về nhà sớm. Tân ngữ trước động từ 〜たい đổi を thành が cũng được: 新しい部屋がほしい khác mẫu này, ở đây chỉ dùng 〜たい cho hành động.",
    examples: [
      { jp: "新《あたら》しい アパートに 住《す》みたいです。", vi: "Tôi muốn sống ở căn hộ mới." },
      { jp: "今日《きょう》は 早《はや》く 家《いえ》へ 帰《かえ》りたいです。", vi: "Hôm nay tôi muốn về nhà sớm." },
      { jp: "週末《しゅうまつ》は 家《いえ》で ゆっくり 寝《ね》たいです。", vi: "Cuối tuần tôi muốn ngủ thong thả ở nhà." },
    ],
    dialogueJp: "この アパートに 住《す》みたいです。",
    dialogueVi: "Tôi muốn sống ở căn hộ này. (Hội thoại 1)",
  },
  {
    id: "l4g-kute",
    title: "Nối tính từ: 〜くて / 〜で",
    formula: "Tính từ い bỏ い + くて ・ Tính từ な + で",
    useVi: "Nối 2 tính từ để mô tả phòng trong một câu: phòng rộng và sáng, bếp hẹp nhưng... Tính từ い dùng 〜くて (広くて), tính từ な dùng 〜で (静かで — từ Bài 1).",
    examples: [
      { jp: "部屋《へや》は 広《ひろ》くて 明《あか》るいです。", vi: "Phòng rộng và sáng sủa." },
      { jp: "台所《だいどころ》は 狭《せま》くて 古《ふる》いです。", vi: "Bếp hẹp và cũ." },
      { jp: "この 家《いえ》は 静《しず》かで 便利《べんり》です。", vi: "Ngôi nhà này yên tĩnh và tiện lợi." },
    ],
    dialogueJp: "はい、広《ひろ》くて 明《あか》るいです。",
    dialogueVi: "Có, rộng và sáng sủa. (Hội thoại 1)",
  },
  {
    id: "l4g-temoii",
    title: "〜ても いいですか (ở nhà thuê)",
    formula: "Động từ thể て + も いいですか → いいですよ / すみません、〜",
    useVi: "Mẫu xin phép đã học ở Bài 3, dùng lại đúng lúc ở nhà thuê: hỏi chủ nhà trước khi mở cửa sổ, bật điều hòa, dùng máy giặt muộn. Đây là ôn xoắn ốc có chủ đích, không phải mẫu mới.",
    examples: [
      { jp: "窓《まど》を 開《あ》けても いいですか。", vi: "Tôi mở cửa sổ có được không?" },
      { jp: "エアコンを つけても いいですか。", vi: "Tôi bật điều hòa có được không?" },
      { jp: "ベランダで 洗濯《せんたく》しても いいですか。", vi: "Tôi giặt đồ ở ban công có được không?" },
    ],
    dialogueJp: "エアコンを つけても いいですか。",
    dialogueVi: "Tôi bật điều hòa có được không? (Hội thoại 5)",
  },
  {
    id: "l4g-naide",
    title: "〜ないでください",
    formula: "Động từ thể ない + でください",
    useVi: "\"Xin đừng làm ~\": dạng phủ định của 〜てください (Bài 1). Chủ nhà và nội quy nhà thuê dùng mẫu này rất nhiều: đừng giặt đồ khuya, đừng để rác ở lối vào. Thể ない: 帰る→帰らない, 開ける→開けない, 掃除する→掃除しない.",
    examples: [
      { jp: "夜《よる》 遅《おそ》く 洗濯《せんたく》しないでください。", vi: "Xin đừng giặt đồ vào khuya." },
      { jp: "ごみを 玄関《げんかん》に 置《お》かないでください。", vi: "Xin đừng để rác ở lối vào." },
      { jp: "電気《でんき》を 消《け》さないでください。", vi: "Xin đừng tắt đèn điện." },
    ],
    dialogueJp: "夜《よる》 遅《おそ》く 洗濯《せんたく》しないでください。",
    dialogueVi: "Xin đừng giặt đồ vào khuya. (Hội thoại 5)",
  },
  {
    id: "l4g-kara",
    title: "〜から (lý do)",
    formula: "[Câu lý do] から、[Câu kết quả] です / ます",
    useVi: "\"Vì ~ nên ~\": đặt lý do trước から rồi mới nói kết quả. Khi chọn nhà mẫu này dùng liên tục: vì gần ga nên tiện, vì tiền nhà rẻ nên muốn sống ở đó. Khác với から (từ đâu) của Bài 3 — ở đây から nối 2 câu.",
    examples: [
      { jp: "駅《えき》から 近《ちか》いから、便利《べんり》です。", vi: "Vì gần ga nên tiện lợi." },
      { jp: "家賃《やちん》が 安《やす》いから、住《す》みたいです。", vi: "Vì tiền nhà rẻ nên tôi muốn sống ở đó." },
      { jp: "部屋《へや》が 広《ひろ》いから、友達《ともだち》と 勉強《べんきょう》できます。", vi: "Vì phòng rộng nên học cùng bạn được." },
    ],
    dialogueJp: "駅《えき》から 近《ちか》いから、便利《べんり》です。",
    dialogueVi: "Vì gần ga nên tiện lợi. (Hội thoại 1)",
  },
];

export const L4_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "部屋《へや》は ベッドが に あります。",
    right: "ベッドは 部屋《へや》に あります。 / 部屋《へや》に ベッドが あります。",
    why: "に chỉ nơi có đồ vật, đặt ngay sau nơi đó: 部屋に. Không đặt に sau đồ vật, và không dùng は cho cả hai vế trong cùng một câu.",
  },
  {
    wrong: "家《いえ》を 帰《かえ》ります。",
    right: "家《いえ》へ 帰《かえ》ります。",
    why: "帰る là động từ di chuyển về một nơi, giống 行く ở Bài 1: nơi đến đi với へ / に, không dùng を.",
  },
  {
    wrong: "七時《しちじ》を 起《お》きます。",
    right: "七時《しちじ》に 起《お》きます。",
    why: "Giờ cụ thể làm việc gì đi với に. を chỉ dùng cho tân ngữ bị tác động (cửa sổ を開ける), không dùng cho thời gian.",
  },
  {
    wrong: "窓《まど》を 開《あ》きます。",
    right: "窓《まど》を 開《あ》けます。",
    why: "開ける (あける, nhóm II) là 'ai đó mở cái gì' — có を. 開く (あく) là 'cửa tự mở / đang mở', không đi với を theo cách này. Ở nhà thuê, người mở cửa là mình nên dùng 開ける.",
  },
];

export const L4_DIALOGUES: Dialogue[] = [
  {
    id: "l4d1",
    studentName: "リン",
    partnerName: "不動産屋さん",
    title: "Xem căn hộ ở cửa hàng bất động sản",
    scene: "Linh hỏi thuê căn hộ gần ga: giá tiền, độ rộng và lý do muốn sống ở đó.",
    prepWordIds: ["l4v-yachin", "l4v-apaato", "l4v-hiroi"],
    lines: [
      { who: "student", jp: "すみません、駅《えき》の 近《ちか》くの アパートは ありますか。", vi: "Xin lỗi, có căn hộ nào gần ga không ạ?" },
      { who: "teacher", jp: "ありますよ。家賃《やちん》は 五万円《ごまんえん》です。", vi: "Có chứ. Tiền nhà là 50.000 yên." },
      { who: "student", jp: "部屋《へや》は 広《ひろ》いですか。", vi: "Phòng có rộng không ạ?" },
      { who: "teacher", jp: "はい、広《ひろ》くて 明《あか》るいです。", vi: "Có, rộng và sáng sủa." },
      { who: "student", jp: "駅《えき》から 近《ちか》いから、便利《べんり》です。", vi: "Vì gần ga nên tiện lợi." },
      { who: "teacher", jp: "アパートから 駅《えき》まで 歩《ある》いて 五分《ごふん》です。", vi: "Từ căn hộ đến ga đi bộ 5 phút." },
      { who: "student", jp: "この アパートに 住《す》みたいです。", vi: "Tôi muốn sống ở căn hộ này." },
      { who: "teacher", jp: "ありがとうございます。鍵《かぎ》は 玄関《げんかん》に あります。", vi: "Cảm ơn bạn. Chìa khóa ở lối vào." },
    ],
  },
  {
    id: "l4d2",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Giới thiệu phòng cho bạn",
    scene: "Hana đến chơi, Linh giới thiệu từng phòng và đồ đạc trong nhà.",
    prepWordIds: ["l4v-shinshitsu", "l4v-reizouko", "l4v-ima"],
    lines: [
      { who: "teacher", jp: "リンさん、部屋《へや》は 広《ひろ》いですね。", vi: "Linh này, phòng rộng nhỉ." },
      { who: "student", jp: "ありがとう。寝室《しんしつ》に ベッドと 布団《ふとん》が あります。", vi: "Cảm ơn. Ở phòng ngủ có giường và nệm futon." },
      { who: "teacher", jp: "テレビは どこに ありますか。", vi: "TV ở đâu thế?" },
      { who: "student", jp: "居間《いま》に あります。テーブルと ソファも あります。", vi: "Ở phòng khách. Có cả bàn và sofa nữa." },
      { who: "teacher", jp: "冷蔵庫《れいぞうこ》は？", vi: "Còn tủ lạnh?" },
      { who: "student", jp: "台所《だいどころ》に あります。台所《だいどころ》は 狭《せま》いです。", vi: "Ở trong bếp. Bếp thì hẹp." },
      { who: "teacher", jp: "洗濯機《せんたくき》も ありますか。", vi: "Có máy giặt nữa không?" },
      { who: "student", jp: "はい、ベランダに あります。", vi: "Có, ở ban công." },
    ],
  },
  {
    id: "l4d3",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Một buổi sáng của Linh",
    scene: "Linh kể cho Hana nghe buổi sáng ở nhà của mình, theo đúng thứ tự giờ giấc.",
    prepWordIds: ["l4vb-okiru", "l4v-asagohan", "l4v-maiasa"],
    lines: [
      { who: "teacher", jp: "リンさんは 毎朝《まいあさ》 何時《なんじ》に 起《お》きますか。", vi: "Linh này, mỗi sáng bạn dậy lúc mấy giờ?" },
      { who: "student", jp: "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。", vi: "Mỗi sáng mình dậy lúc 7 giờ." },
      { who: "teacher", jp: "起《お》きてから、何《なに》を しますか。", vi: "Dậy xong thì bạn làm gì?" },
      { who: "student", jp: "シャワーを 使《つか》って、朝《あさ》ご飯《はん》を 食《た》べます。", vi: "Mình tắm vòi sen rồi ăn sáng." },
      { who: "teacher", jp: "朝《あさ》ご飯《はん》は 何時《なんじ》ですか。", vi: "Ăn sáng lúc mấy giờ?" },
      { who: "student", jp: "七時三十分《しちじさんじゅっぷん》です。八時《はちじ》に 学校《がっこう》へ 行《い》きます。", vi: "Lúc 7 giờ 30. Mình đi học lúc 8 giờ." },
      { who: "teacher", jp: "私《わたし》は 六時《ろくじ》に 起《お》きます。早《はや》いです。", vi: "Mình dậy lúc 6 giờ. Sớm lắm." },
      { who: "student", jp: "すごいです。私《わたし》は 今日《きょう》も 早《はや》く 起《お》きたいです。", vi: "Giỏi thật. Hôm nay mình cũng muốn dậy sớm." },
    ],
  },
  {
    id: "l4d4",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Việc nhà ngày cuối tuần",
    scene: "Cuối tuần, Linh và Hana nói về việc dọn dẹp, giặt giũ và nấu ăn ở nhà.",
    prepWordIds: ["l4v-souji", "l4v-sentaku", "l4v-shuumatsu"],
    lines: [
      { who: "student", jp: "ハナさん、週末《しゅうまつ》は 何《なに》を しますか。", vi: "Hana, cuối tuần bạn làm gì?" },
      { who: "teacher", jp: "部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》します。", vi: "Mình dọn phòng rồi giặt đồ." },
      { who: "student", jp: "私《わたし》もです。部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》して、ごみを 出《だ》します。", vi: "Mình cũng vậy. Mình dọn phòng, giặt đồ rồi mang rác ra." },
      { who: "teacher", jp: "料理《りょうり》も しますか。", vi: "Bạn có nấu ăn nữa không?" },
      { who: "student", jp: "はい、台所《だいどころ》で 料理《りょうり》します。", vi: "Có, mình nấu ăn ở bếp." },
      { who: "teacher", jp: "平日《へいじつ》は 掃除《そうじ》しますか。", vi: "Ngày thường bạn có dọn dẹp không?" },
      { who: "student", jp: "いいえ、平日《へいじつ》は 学校《がっこう》です。週末《しゅうまつ》だけです。", vi: "Không, ngày thường mình đi học. Chỉ cuối tuần thôi." },
      { who: "teacher", jp: "じゃあ、週末《しゅうまつ》に 一緒《いっしょ》に 頑張《がんば》りましょう。", vi: "Vậy cuối tuần chúng ta cùng cố gắng nhé." },
    ],
  },
  {
    id: "l4d5",
    studentName: "リン",
    partnerName: "大家さん",
    title: "Hỏi chủ nhà về quy định ở nhà",
    scene: "Linh hỏi chủ nhà về việc mở cửa sổ, bật điều hòa và giặt đồ ban đêm.",
    prepWordIds: ["l4vb-akeru", "l4vb-tsukeru", "l4v-ooyasan"],
    lines: [
      { who: "student", jp: "すみません、窓《まど》を 開《あ》けても いいですか。", vi: "Xin lỗi, tôi mở cửa sổ có được không ạ?" },
      { who: "teacher", jp: "はい、いいですよ。", vi: "Được chứ." },
      { who: "student", jp: "エアコンを つけても いいですか。", vi: "Tôi bật điều hòa có được không ạ?" },
      { who: "teacher", jp: "いいですよ。でも、夜《よる》 遅《おそ》く 洗濯《せんたく》しないでください。", vi: "Được chứ. Nhưng xin đừng giặt đồ vào khuya." },
      { who: "student", jp: "分《わ》かります。ごみは どこですか。", vi: "Tôi hiểu rồi. Rác thì để ở đâu ạ?" },
      { who: "teacher", jp: "ごみを 玄関《げんかん》に 置《お》かないでください。庭《にわ》に 置《お》いてください。", vi: "Xin đừng để rác ở lối vào. Hãy để ở sân." },
      { who: "student", jp: "はい、分《わ》かります。ありがとうございます。", vi: "Vâng, tôi hiểu rồi. Cảm ơn bác." },
      { who: "teacher", jp: "鍵《かぎ》を 閉《し》めてくださいね。", vi: "Nhớ khóa cửa nhé." },
    ],
  },
  {
    id: "l4d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Buổi tối ở nhà và chuyện sống một mình",
    scene: "Buổi tối, Linh kể giờ về nhà, giờ ăn tối, giờ ngủ và chuyện sống một mình.",
    prepWordIds: ["l4vb-kaeru", "l4vb-neru", "l4v-hitorigurashi"],
    lines: [
      { who: "teacher", jp: "リンさんは 何時《なんじ》に 家《いえ》へ 帰《かえ》りますか。", vi: "Linh này, bạn về nhà lúc mấy giờ?" },
      { who: "student", jp: "午後《ごご》 六時《ろくじ》に 帰《かえ》ります。", vi: "Mình về lúc 6 giờ chiều." },
      { who: "teacher", jp: "晩《ばん》ご飯《はん》は 何時《なんじ》ですか。", vi: "Ăn tối lúc mấy giờ?" },
      { who: "student", jp: "七時《しちじ》です。帰《かえ》って、手《て》を 洗《あら》って、晩《ばん》ご飯《はん》を 食《た》べます。", vi: "Lúc 7 giờ. Mình về nhà, rửa tay rồi ăn tối." },
      { who: "teacher", jp: "毎晩《まいばん》 何時《なんじ》に 寝《ね》ますか。", vi: "Mỗi tối bạn ngủ lúc mấy giờ?" },
      { who: "student", jp: "十一時《じゅういちじ》に 寝《ね》ます。一人暮《ひとりぐ》らしは 静《しず》かです。", vi: "Mình ngủ lúc 11 giờ. Sống một mình thì yên tĩnh." },
      { who: "teacher", jp: "私《わたし》も 一人暮《ひとりぐ》らしが したいです。", vi: "Mình cũng muốn sống một mình." },
      { who: "student", jp: "家《いえ》が 近《ちか》いから、便利《べんり》ですよ。", vi: "Vì nhà gần nên tiện lắm đấy." },
    ],
  },
];

export const L4_LISTENING: ListeningItem[] = [
  {
    id: "l4l1",
    title: "Nghe 1 · Tiền nhà",
    jp: "この アパートの 家賃《やちん》は 五万円《ごまんえん》です。駅《えき》から 近《ちか》いです。",
    vi: "Tiền nhà của căn hộ này là 50.000 yên. Gần ga.",
    question: "Tiền nhà là bao nhiêu?",
    options: ["40.000 yên", "50.000 yên", "60.000 yên"],
    answer: 1,
    explain: "家賃は五万円です — tiền nhà là 50.000 yên, đúng con số nhất quán của cả bài.",
  },
  {
    id: "l4l2",
    title: "Nghe 2 · Giường ở đâu",
    jp: "寝室《しんしつ》に ベッドと 布団《ふとん》が あります。居間《いま》に テレビが あります。",
    vi: "Ở phòng ngủ có giường và nệm futon. Ở phòng khách có TV.",
    question: "TV ở phòng nào?",
    options: ["Phòng ngủ", "Phòng khách", "Nhà bếp"],
    answer: 1,
    explain: "居間にテレビがあります — TV ở phòng khách (mẫu 〜にあります của bài).",
  },
  {
    id: "l4l3",
    title: "Nghe 3 · Giờ thức dậy",
    jp: "私《わたし》は 毎朝《まいあさ》 七時《しちじ》に 起《お》きます。七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べます。",
    vi: "Mỗi sáng tôi dậy lúc 7 giờ. Tôi ăn sáng lúc 7 giờ 30.",
    question: "Bạn ấy ăn sáng lúc mấy giờ?",
    options: ["7 giờ", "7 giờ 30", "8 giờ"],
    answer: 1,
    explain: "七時三十分に朝ご飯を食べます — ăn sáng lúc 7 giờ 30.",
  },
  {
    id: "l4l4",
    title: "Nghe 4 · Phòng rộng và sáng",
    jp: "この 部屋《へや》は 広《ひろ》くて 明《あか》るいです。窓《まど》も 大《おお》きいです。",
    vi: "Phòng này rộng và sáng sủa. Cửa sổ cũng to.",
    question: "Phòng này thế nào?",
    options: ["Hẹp và cũ", "Rộng và sáng sủa", "Nhỏ và tối"],
    answer: 1,
    explain: "広くて明るいです — rộng và sáng sủa (mẫu nối tính từ của bài).",
  },
  {
    id: "l4l5",
    title: "Nghe 5 · Việc nhà cuối tuần",
    jp: "週末《しゅうまつ》は 部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》します。平日《へいじつ》は しません。",
    vi: "Cuối tuần tôi dọn phòng rồi giặt đồ. Ngày thường thì không làm.",
    question: "Bạn ấy dọn dẹp và giặt đồ vào khi nào?",
    options: ["Mỗi sáng", "Cuối tuần", "Mỗi tối"],
    answer: 1,
    explain: "週末は掃除して、洗濯します — cuối tuần dọn dẹp và giặt đồ (thể て nối tiếp).",
  },
  {
    id: "l4l6",
    title: "Nghe 6 · Đừng giặt đồ khuya",
    jp: "すみません、夜《よる》 遅《おそ》く 洗濯《せんたく》しないでください。朝《あさ》に してください。",
    vi: "Xin lỗi, xin đừng giặt đồ vào khuya. Hãy giặt vào buổi sáng.",
    question: "Chủ nhà dặn điều gì?",
    options: ["Đừng mở cửa sổ", "Đừng giặt đồ vào khuya", "Đừng tắt điện"],
    answer: 1,
    explain: "夜遅く洗濯しないでください — xin đừng giặt đồ vào khuya (mẫu 〜ないでください).",
  },
  {
    id: "l4l7",
    title: "Nghe 7 · Giờ về nhà và giờ ngủ",
    jp: "午後《ごご》 六時《ろくじ》に 家《いえ》へ 帰《かえ》ります。毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。",
    vi: "Tôi về nhà lúc 6 giờ chiều. Mỗi tối tôi ngủ lúc 11 giờ.",
    question: "Bạn ấy ngủ lúc mấy giờ?",
    options: ["6 giờ tối", "7 giờ tối", "11 giờ đêm"],
    answer: 2,
    explain: "毎晩十一時に寝ます — mỗi tối ngủ lúc 11 giờ.",
  },
  {
    id: "l4l8",
    title: "Nghe 8 · Muốn sống gần ga",
    jp: "駅《えき》の 近《ちか》くの アパートに 住《す》みたいです。駅《えき》から 近《ちか》いから、便利《べんり》です。",
    vi: "Tôi muốn sống ở căn hộ gần ga. Vì gần ga nên tiện lợi.",
    question: "Vì sao bạn ấy muốn sống ở căn hộ đó?",
    options: ["Vì tiền nhà rẻ nhất", "Vì gần ga nên tiện", "Vì phòng rất cũ"],
    answer: 1,
    explain: "駅から近いから、便利です — vì gần ga nên tiện (〜から lý do + 〜たい của bài).",
  },
];

export const L4_READING: ReadingData = {
  title: "Căn hộ của Linh",
  paragraphs: [
    "私《わたし》は リンです。駅《えき》の 近《ちか》くの アパートに 住《す》んでいます。一人暮《ひとりぐ》らしです。アパートから 駅《えき》まで 歩《ある》いて 五分《ごふん》です。家賃《やちん》は 五万円《ごまんえん》です。",
    "部屋《へや》は 広《ひろ》くて 明《あか》るいです。寝室《しんしつ》に ベッドが あります。居間《いま》に テーブルと テレビが あります。台所《だいどころ》は 狭《せま》いですが、冷蔵庫《れいぞうこ》が あります。",
    "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べて、八時《はちじ》に 学校《がっこう》へ 行《い》きます。午後《ごご》 六時《ろくじ》に 家《いえ》へ 帰《かえ》ります。週末《しゅうまつ》は 部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》します。毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。",
  ],
  questions: [
    {
      q: "アパートから 駅《えき》まで どのくらい かかりますか。",
      options: ["五分《ごふん》", "十分《じゅっぷん》", "五万円《ごまんえん》"],
      answer: 0,
      explain: "Đoạn 1: アパートから駅まで歩いて五分です — đi bộ 5 phút. 五万円 là tiền nhà, không phải thời gian.",
    },
    {
      q: "冷蔵庫《れいぞうこ》は どこに ありますか。",
      options: ["寝室《しんしつ》", "居間《いま》", "台所《だいどころ》"],
      answer: 2,
      explain: "Đoạn 2: 台所は狭いですが、冷蔵庫があります — bếp hẹp nhưng có tủ lạnh, tức tủ lạnh ở bếp.",
    },
    {
      q: "リンさんは 毎朝《まいあさ》 何時《なんじ》に 起《お》きますか。",
      options: ["六時《ろくじ》", "七時《しちじ》", "八時《はちじ》"],
      answer: 1,
      explain: "Đoạn 3: 毎朝七時に起きます — mỗi sáng dậy lúc 7 giờ. 8 giờ là giờ đi học.",
    },
  ],
};

export const L4_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「家賃」の意味は？", options: ["tiền thuê nhà", "chìa khóa", "tiền điện", "chủ nhà"], answer: 0, explain: "家賃 (やちん) = tiền thuê nhà. Của bài này là 五万円 (50.000 yên)." },
  { type: "Chọn kanji theo cách đọc", q: "「へや」はどれですか。", options: ["部屋", "家賃", "玄関", "寝室"], answer: 0, explain: "へや = 部屋 = phòng." },
  { type: "Điền vào câu", q: "寝室《しんしつ》 ＿＿ ベッドが あります。", options: ["を", "に", "へ", "と"], answer: 1, explain: "Nơi có đồ vật đi với に: 寝室にベッドがあります." },
  { type: "Chọn nghĩa", q: "「一人暮らし」の意味は？", options: ["sống một mình", "sống cùng gia đình", "ở ký túc xá", "thuê nhà chung"], answer: 0, explain: "一人暮らし (ひとりぐらし) = sống một mình." },
  { type: "Điền vào câu", q: "毎朝《まいあさ》 七時《しちじ》 ＿＿ 起《お》きます。", options: ["を", "が", "に", "で"], answer: 2, explain: "Giờ cụ thể đi với に: 七時に起きます." },
  { type: "Chọn cách đọc", q: "「洗濯機」の読み方は？", options: ["せんたくき", "せんたくきかい", "あらいき", "そうじき"], answer: 0, explain: "洗濯機 đọc là せんたくき = máy giặt." },
  { type: "Điền vào câu", q: "家《いえ》 ＿＿ 帰《かえ》ります。", options: ["を", "へ", "が", "も"], answer: 1, explain: "帰る đi với へ (hoặc に) chỉ nơi trở về: 家へ帰ります." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi xin phép bật điều hòa?", options: ["エアコンをつけるてもいいですか", "エアコンをつけてもいいですか", "エアコンをつけますいいですか", "エアコンをつけたもいいですか"], answer: 1, explain: "Thể て của つける là つけて, nên: つけてもいいですか." },
  { type: "Chọn nghĩa", q: "「夜遅く洗濯しないでください」の意味は？", options: ["Hãy giặt đồ vào khuya", "Xin đừng giặt đồ vào khuya", "Tôi sẽ giặt đồ vào khuya", "Giặt đồ vào khuya có được không"], answer: 1, explain: "〜ないでください = xin đừng làm ~. Đây là lời dặn của chủ nhà trong Hội thoại 5." },
  { type: "Điền vào câu", q: "部屋《へや》は 広《ひろ》 ＿＿ 明《あか》るいです。", options: ["くて", "でて", "ても", "ないで"], answer: 0, explain: "Nối tính từ い: 広い → 広くて. Phòng rộng và sáng: 広くて明るいです." },
];

export const LESSON4: LessonContent = {
  id: "l4",
  no: 4,
  jpKicker: "家《いえ》と暮《く》らし",
  titleVi: "Nhà ở",
  headerBlurb:
    "Bài 4 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–3 để ôn lại (ôn xoắn ốc) — 〜てもいいですか, 〜から〜まで, 〜てください đều quay lại trong bối cảnh nhà ở.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của đời sống ở nhà: phòng & khu vực, đồ đạc & thiết bị, việc nhà & sinh hoạt, thuê nhà & hỏi về nhà, thời gian & thói quen. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay trong nhà. Cặp つける (bật) / 消す (tắt) và 開ける / 閉める là trọng tâm của bài.",
  grammarSub:
    "8 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là xem nhà, giới thiệu phòng và kể thói quen hằng ngày được ngay.",
  numbersTitle: "Giờ giấc sinh hoạt – tiền nhà – tầng nhà",
  numbersSub:
    "Đọc giờ sinh hoạt theo 〜時〜分 kèm 午前 / 午後, đọc tiền nhà bằng 〜万円, và đọc số tầng bằng 〜階 cho đúng cách đọc đặc biệt (1 tầng là いっかい, 3 tầng là さんがい).",
  numberTables: [
    {
      title: "Giờ sinh hoạt của Linh (〜時)",
      rows: [
        { label: "6 giờ sáng", jp: "午前六時", reading: "ごぜんろくじ" },
        { label: "7 giờ sáng (dậy)", jp: "午前七時", reading: "ごぜんしちじ" },
        { label: "7 giờ 30 (ăn sáng)", jp: "七時三十分", reading: "しちじさんじゅっぷん" },
        { label: "8 giờ (đi học)", jp: "八時", reading: "はちじ" },
        { label: "6 giờ chiều (về nhà)", jp: "午後六時", reading: "ごごろくじ" },
        { label: "7 giờ tối (ăn tối)", jp: "午後七時", reading: "ごごしちじ" },
        { label: "11 giờ đêm (ngủ)", jp: "午後十一時", reading: "ごごじゅういちじ" },
      ],
    },
    {
      title: "Tiền nhà (〜万円)",
      rows: [
        { label: "30.000 yên", jp: "三万円", reading: "さんまんえん" },
        { label: "40.000 yên", jp: "四万円", reading: "よんまんえん" },
        { label: "50.000 yên (nhà của Linh)", jp: "五万円", reading: "ごまんえん" },
        { label: "60.000 yên", jp: "六万円", reading: "ろくまんえん" },
        { label: "80.000 yên", jp: "八万円", reading: "はちまんえん" },
        { label: "100.000 yên", jp: "十万円", reading: "じゅうまんえん" },
      ],
    },
    {
      title: "Số tầng (〜階)",
      rows: [
        { label: "tầng 1", jp: "一階", reading: "いっかい" },
        { label: "tầng 2", jp: "二階", reading: "にかい" },
        { label: "tầng 3", jp: "三階", reading: "さんがい" },
        { label: "tầng 4", jp: "四階", reading: "よんかい" },
        { label: "tầng 5", jp: "五階", reading: "ごかい" },
        { label: "tầng mấy", jp: "何階", reading: "なんがい" },
      ],
    },
  ],
  cando: L4_CANDO,
  vocabGroups: L4_VOCAB_GROUPS,
  verbs: L4_VERBS,
  kanji: L4_KANJI,
  grammar: L4_GRAMMAR,
  mistakes: L4_MISTAKES,
  dialogues: L4_DIALOGUES,
  listening: L4_LISTENING,
  reading: L4_READING,
  quiz: L4_QUIZ,
  allWords: buildAllWords(L4_VOCAB_GROUPS, L4_VERBS),
};

/* ================= BÀI 5 · 食べ物 (ĂN UỐNG) =================
   Làm theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1–4
   (〜をください・全部で〜円です・お釣り của Bài 2, 〜てから của Bài 3,
   〜たいです・〜ないでください・〜から lý do của Bài 4, 食べる・飲む
   của Bài 2) trong hội thoại, bài nghe và bài đọc.
   Số liệu nhất quán của cả bài: quán さくら食堂 gần trường —
   ラーメン 800円, サラダ 300円, カレー 700円, 定食 900円,
   ケーキ 400円, 寿司 1.200円. Bữa trưa của Linh: ramen + salad
   = 1.100円, trả 2.000円, thối lại 900円. */

export const L5_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l5-mon-an",
    title: "Món ăn chính",
    items: [
      { id: "l5v-gohan", jp: "ご飯", reading: "ごはん", vi: "cơm / bữa ăn", ex: "ご飯《はん》を 食《た》べます。", exVi: "Tôi ăn cơm." },
      { id: "l5v-pan", jp: "パン", reading: "パン", vi: "bánh mì", ex: "朝《あさ》、パンと 牛乳《ぎゅうにゅう》を 食《た》べます。", exVi: "Buổi sáng, tôi ăn bánh mì với sữa." },
      { id: "l5v-raamen", jp: "ラーメン", reading: "ラーメン", vi: "mì ramen", ex: "ラーメンは 八百円《はっぴゃくえん》です。", exVi: "Mì ramen là 800 yên." },
      { id: "l5v-udon", jp: "うどん", reading: "うどん", vi: "mì udon", ex: "うどんは 安《やす》いです。", exVi: "Mì udon thì rẻ." },
      { id: "l5v-sushi", jp: "寿司", reading: "すし", vi: "sushi", ex: "寿司《すし》は 千二百円《せんにひゃくえん》です。", exVi: "Sushi là 1.200 yên." },
      { id: "l5v-karee", jp: "カレー", reading: "カレー", vi: "cà ri", ex: "カレーは 辛《から》いです。", exVi: "Cà ri thì cay." },
      { id: "l5v-teishoku", jp: "定食", reading: "ていしょく", vi: "suất ăn định sẵn (cơm suất)", ex: "今日《きょう》の 定食《ていしょく》は 魚《さかな》です。", exVi: "Suất ăn hôm nay là cá." },
      { id: "l5v-misoshiru", jp: "味噌汁", reading: "みそしる", vi: "súp miso", ex: "味噌汁《みそしる》は 熱《あつ》いです。", exVi: "Súp miso thì nóng." },
      { id: "l5v-sarada", jp: "サラダ", reading: "サラダ", vi: "salad", ex: "サラダは 三百円《さんびゃくえん》です。", exVi: "Salad là 300 yên." },
      { id: "l5v-keeki", jp: "ケーキ", reading: "ケーキ", vi: "bánh ngọt / bánh kem", ex: "ケーキは 甘《あま》いです。", exVi: "Bánh ngọt thì ngọt." },
    ],
  },
  {
    id: "l5-nguyen-lieu",
    title: "Nguyên liệu & thực phẩm",
    items: [
      { id: "l5v-sakana", jp: "魚", reading: "さかな", vi: "cá", ex: "魚《さかな》は 新鮮《しんせん》です。", exVi: "Cá thì tươi." },
      { id: "l5v-niku", jp: "肉", reading: "にく", vi: "thịt", ex: "肉《にく》を 焼《や》きます。", exVi: "Tôi nướng thịt." },
      { id: "l5v-tamago", jp: "卵", reading: "たまご", vi: "trứng", ex: "卵《たまご》を 食《た》べます。", exVi: "Tôi ăn trứng." },
      { id: "l5v-yasai", jp: "野菜", reading: "やさい", vi: "rau củ", ex: "野菜《やさい》を 切《き》ります。", exVi: "Tôi cắt rau." },
      { id: "l5v-kudamono", jp: "果物", reading: "くだもの", vi: "trái cây", ex: "果物《くだもの》は 甘《あま》いです。", exVi: "Trái cây thì ngọt." },
      { id: "l5v-jagaimo", jp: "じゃがいも", reading: "じゃがいも", vi: "khoai tây", ex: "じゃがいもを 煮《に》ます。", exVi: "Tôi ninh khoai tây." },
      { id: "l5v-ninjin", jp: "にんじん", reading: "にんじん", vi: "cà rốt", ex: "にんじんを 切《き》ります。", exVi: "Tôi cắt cà rốt." },
      { id: "l5v-tamanegi", jp: "たまねぎ", reading: "たまねぎ", vi: "hành tây", ex: "たまねぎを カレーに 入《い》れます。", exVi: "Tôi cho hành tây vào cà ri." },
      { id: "l5v-shio", jp: "塩", reading: "しお", vi: "muối", ex: "塩《しお》を 入《い》れます。", exVi: "Tôi cho muối vào." },
      { id: "l5v-satou", jp: "砂糖", reading: "さとう", vi: "đường", ex: "砂糖《さとう》を コーヒーに 入《い》れます。", exVi: "Tôi cho đường vào cà phê." },
    ],
  },
  {
    id: "l5-do-uong",
    title: "Đồ uống",
    items: [
      { id: "l5v-nomimono", jp: "飲み物", reading: "のみもの", vi: "đồ uống (nói chung)", ex: "飲《の》み物《もの》を 注文《ちゅうもん》します。", exVi: "Tôi gọi đồ uống." },
      { id: "l5v-mizu", jp: "水", reading: "みず", vi: "nước (lạnh)", ex: "水《みず》を 飲《の》みます。", exVi: "Tôi uống nước." },
      { id: "l5v-ocha", jp: "お茶", reading: "おちゃ", vi: "trà (trà xanh Nhật)", ex: "毎朝《まいあさ》 お茶《ちゃ》を 飲《の》みます。", exVi: "Mỗi sáng tôi uống trà." },
      { id: "l5v-koucha", jp: "紅茶", reading: "こうちゃ", vi: "trà đen / hồng trà", ex: "紅茶《こうちゃ》は 熱《あつ》いです。", exVi: "Hồng trà thì nóng." },
      { id: "l5v-koohii", jp: "コーヒー", reading: "コーヒー", vi: "cà phê", ex: "コーヒーは 苦《にが》いです。", exVi: "Cà phê thì đắng." },
      { id: "l5v-gyuunyuu", jp: "牛乳", reading: "ぎゅうにゅう", vi: "sữa bò", ex: "牛乳《ぎゅうにゅう》を 飲《の》みます。", exVi: "Tôi uống sữa." },
      { id: "l5v-juusu", jp: "ジュース", reading: "ジュース", vi: "nước ép / nước trái cây", ex: "ジュースは 冷《つめ》たいです。", exVi: "Nước ép thì lạnh." },
      { id: "l5v-suupu", jp: "スープ", reading: "スープ", vi: "súp (kiểu Tây)", ex: "スープは 熱《あつ》いです。", exVi: "Súp thì nóng." },
      { id: "l5v-biiru", jp: "ビール", reading: "ビール", vi: "bia", ex: "ビールは あまり 飲《の》みません。", exVi: "Tôi không uống bia mấy." },
      { id: "l5v-osake", jp: "お酒", reading: "おさけ", vi: "rượu (nói chung)", ex: "お酒《さけ》は ぜんぜん 飲《の》みません。", exVi: "Tôi hoàn toàn không uống rượu." },
    ],
  },
  {
    id: "l5-vi",
    title: "Vị & cảm nhận về món ăn",
    items: [
      { id: "l5v-oishii", jp: "美味しい", reading: "おいしい", vi: "ngon", ex: "この 寿司《すし》は 美味《おい》しいです。", exVi: "Sushi này ngon." },
      { id: "l5v-amai", jp: "甘い", reading: "あまい", vi: "ngọt", ex: "ケーキは 甘《あま》いです。", exVi: "Bánh ngọt thì ngọt." },
      { id: "l5v-karai", jp: "辛い", reading: "からい", vi: "cay", ex: "カレーは 辛《から》いです。", exVi: "Cà ri thì cay." },
      { id: "l5v-suppai", jp: "酸っぱい", reading: "すっぱい", vi: "chua", ex: "この 果物《くだもの》は 酸《す》っぱいです。", exVi: "Trái cây này chua." },
      { id: "l5v-nigai", jp: "苦い", reading: "にがい", vi: "đắng", ex: "コーヒーは 苦《にが》いです。", exVi: "Cà phê thì đắng." },
      { id: "l5v-shoppai", jp: "しょっぱい", reading: "しょっぱい", vi: "mặn", ex: "味噌汁《みそしる》は しょっぱいです。", exVi: "Súp miso thì mặn." },
      { id: "l5v-atsui", jp: "熱い", reading: "あつい", vi: "nóng (khi chạm / ăn uống)", ex: "スープは 熱《あつ》いです。", exVi: "Súp thì nóng." },
      { id: "l5v-tsumetai", jp: "冷たい", reading: "つめたい", vi: "lạnh (khi chạm / ăn uống)", ex: "ジュースは 冷《つめ》たいです。", exVi: "Nước ép thì lạnh." },
      { id: "l5v-shinsen", jp: "新鮮", reading: "しんせん", vi: "tươi (mới, còn tươi)", ex: "魚《さかな》は 新鮮《しんせん》です。", exVi: "Cá thì tươi." },
      { id: "l5v-suki", jp: "好き", reading: "すき", vi: "thích", ex: "私《わたし》は 寿司《すし》が 好《す》きです。", exVi: "Tôi thích sushi." },
    ],
  },
  {
    id: "l5-quan-an",
    title: "Ở quán ăn & dụng cụ ăn",
    items: [
      { id: "l5v-shokudou", jp: "食堂", reading: "しょくどう", vi: "quán ăn / nhà ăn", ex: "食堂《しょくどう》は 学校《がっこう》の 近《ちか》くです。", exVi: "Quán ăn ở gần trường." },
      { id: "l5v-resutoran", jp: "レストラン", reading: "レストラン", vi: "nhà hàng", ex: "レストランで 寿司《すし》を 食《た》べます。", exVi: "Tôi ăn sushi ở nhà hàng." },
      { id: "l5v-menyuu", jp: "メニュー", reading: "メニュー", vi: "thực đơn", ex: "メニューを 見《み》てください。", exVi: "Hãy xem thực đơn." },
      { id: "l5v-chuumon", jp: "注文", reading: "ちゅうもん", vi: "việc gọi món / đơn gọi", ex: "ラーメンを 注文《ちゅうもん》します。", exVi: "Tôi gọi mì ramen." },
      { id: "l5v-seki", jp: "席", reading: "せき", vi: "chỗ ngồi / ghế ngồi", ex: "席《せき》は 窓《まど》の 近《ちか》くです。", exVi: "Chỗ ngồi ở gần cửa sổ." },
      { id: "l5v-hashi", jp: "箸", reading: "はし", vi: "đũa", ex: "箸《はし》で 食《た》べます。", exVi: "Tôi ăn bằng đũa." },
      { id: "l5v-supuun", jp: "スプーン", reading: "スプーン", vi: "thìa / muỗng", ex: "スプーンで スープを 飲《の》みます。", exVi: "Tôi ăn súp bằng thìa." },
      { id: "l5v-fooku", jp: "フォーク", reading: "フォーク", vi: "nĩa / dĩa ăn", ex: "フォークで ケーキを 食《た》べます。", exVi: "Tôi ăn bánh bằng nĩa." },
      { id: "l5v-osara", jp: "お皿", reading: "おさら", vi: "đĩa (đựng thức ăn)", ex: "お皿《さら》に サラダが あります。", exVi: "Trên đĩa có salad." },
      { id: "l5v-koppu", jp: "コップ", reading: "コップ", vi: "cốc / ly", ex: "コップに 水《みず》が あります。", exVi: "Trong cốc có nước." },
    ],
  },
];

export const L5_VERBS: VerbItem[] = [
  { id: "l5vb-tsukuru", jp: "作る", reading: "つくる", group: "I", particle: "〜を 作る", structure: "[Món ăn] を [Nơi] で 作ります", masu: "作ります", te: "作って", usage: "Món được nấu đi với を, nơi nấu đi với で (台所で作ります — Bài 4). Nhóm I đuôi る: つくる → つくります, thể て là つくって. Cặp với 注文する: ở nhà thì 作る, ở quán thì 注文する.", vi: "làm / nấu (món ăn)", ex: "台所《だいどころ》で カレーを 作《つく》ります。", exVi: "Tôi nấu cà ri ở bếp." },
  { id: "l5vb-kiru", jp: "切る", reading: "きる", group: "I", particle: "〜を 切る", structure: "[Rau / thịt] を 切ります", masu: "切ります", te: "切って", usage: "Đồ được cắt đi với を. Nhóm I: きる → きります / きって (đừng nhầm với 着る mặc quần áo — khác kanji, cùng cách đọc). Bước đầu tiên khi nấu cà ri của bài này.", vi: "cắt / thái", ex: "野菜《やさい》を 切《き》ります。", exVi: "Tôi cắt rau." },
  { id: "l5vb-yaku", jp: "焼く", reading: "やく", group: "I", particle: "〜を 焼く", structure: "[Cá / thịt] を 焼きます", masu: "焼きます", te: "焼いて", usage: "Đồ được nướng đi với を. Nhóm I đuôi く: やく → やきます / やいて. Dùng cho cá nướng, thịt nướng — khác 煮る (ninh bằng nước) và 揚げる (chiên ngập dầu).", vi: "nướng", ex: "魚《さかな》を 焼《や》きます。", exVi: "Tôi nướng cá." },
  { id: "l5vb-niru", jp: "煮る", reading: "にる", group: "II", particle: "〜を 煮る", structure: "[Rau củ] を 煮ます", masu: "煮ます", te: "煮て", usage: "Đồ được ninh / hầm trong nước đi với を. Nhóm II bỏ る: にる → にます / にて. Trong món cà ri: cắt rau xong thì 煮る, nên hay đi cùng 〜てから (Bài 3).", vi: "ninh / hầm / luộc trong nước sốt", ex: "じゃがいもを 煮《に》ます。", exVi: "Tôi ninh khoai tây." },
  { id: "l5vb-ageru", jp: "揚げる", reading: "あげる", group: "II", particle: "〜を 揚げる", structure: "[Đồ ăn] を 揚げます", masu: "揚げます", te: "揚げて", usage: "Chiên ngập dầu (tempura, đồ chiên giòn). Nhóm II bỏ る: あげる → あげます / あげて. Đừng nhầm với あげる viết bằng kana mang nghĩa 'cho / tặng' — ở đây có kanji 揚 là chiên.", vi: "chiên (ngập dầu)", ex: "野菜《やさい》を 揚《あ》げます。", exVi: "Tôi chiên rau." },
  { id: "l5vb-mazeru", jp: "混ぜる", reading: "まぜる", group: "II", particle: "〜を 混ぜる", structure: "[Món / salad] を 混ぜます", masu: "混ぜます", te: "混ぜて", usage: "Đồ được trộn đi với を. Nhóm II bỏ る: まぜる → まぜます / まぜて. Hay dùng ở bước cuối: サラダを混ぜる, カレーを混ぜる trước khi ăn.", vi: "trộn / khuấy đều", ex: "サラダを 混《ま》ぜます。", exVi: "Tôi trộn salad." },
  { id: "l5vb-ireru", jp: "入れる", reading: "いれる", group: "II", particle: "〜を 〜に 入れる", structure: "[Thứ bỏ vào] を [Món / đồ uống] に 入れます", masu: "入れます", te: "入れて", usage: "Động từ 2 tân ngữ của bài: thứ bỏ vào đi với を, nơi bỏ vào đi với に — 砂糖をコーヒーに入れます. Nhóm II bỏ る. Dạng đừng cho vào: 砂糖を入れないでください (Bài 4).", vi: "cho vào / bỏ vào", ex: "砂糖《さとう》を コーヒーに 入《い》れます。", exVi: "Tôi cho đường vào cà phê." },
  { id: "l5vb-chuumonsuru", jp: "注文する", reading: "ちゅうもんする", group: "III", particle: "〜を 注文する", structure: "[Món] を 注文します", masu: "注文します", te: "注文して", usage: "Món gọi đi với を. Nhóm III dạng 〜する giống 勉強する (Bài 1): する → します / して. Chỉ dùng ở quán — ở nhà nấu thì dùng 作る. Danh từ 注文 đứng một mình cũng được.", vi: "gọi món / đặt món", ex: "ラーメンを 注文《ちゅうもん》します。", exVi: "Tôi gọi mì ramen." },
  { id: "l5vb-ajimisuru", jp: "味見する", reading: "あじみする", group: "III", particle: "〜を 味見する", structure: "[Món đang nấu] を 味見します", masu: "味見します", te: "味見して", usage: "Nếm thử món đang nấu trước khi ăn thật, để kiểm tra vị (thiếu muối thì cho thêm 塩）. Ghép từ 味 (vị) + 見る (xem). Nhóm III: する → します / して.", vi: "nếm thử", ex: "カレーを 味見《あじみ》します。", exVi: "Tôi nếm thử cà ri." },
  { id: "l5vb-arau", jp: "洗う", reading: "あらう", group: "I", particle: "〜を 洗う", structure: "[Rau / trái cây] を 洗います", masu: "洗います", te: "洗って", usage: "Ôn lại từ Bài 4 (ở đó là rửa tay) — bài này dùng để rửa nguyên liệu trước khi nấu: 野菜を洗ってから、切ります. Nhóm I đuôi う → います, thể て là って.", vi: "rửa (nguyên liệu)", ex: "野菜《やさい》を 洗《あら》います。", exVi: "Tôi rửa rau." },
];

export const L5_KANJI: KanjiItem[] = [
  { char: "食", on: "ショク", kun: "た・べる", vi: "ăn", compounds: [
    { jp: "食堂", reading: "しょくどう", vi: "quán ăn / nhà ăn", inLesson: true },
    { jp: "定食", reading: "ていしょく", vi: "suất ăn định sẵn", inLesson: true },
    { jp: "食べる", reading: "たべる", vi: "ăn (động từ Bài 2)", inLesson: true },
  ]},
  { char: "飲", on: "イン", kun: "の・む", vi: "uống", compounds: [
    { jp: "飲み物", reading: "のみもの", vi: "đồ uống", inLesson: true },
    { jp: "飲む", reading: "のむ", vi: "uống (động từ Bài 2)", inLesson: true },
  ]},
  { char: "魚", on: "ギョ", kun: "さかな", vi: "cá", compounds: [
    { jp: "魚", reading: "さかな", vi: "cá", inLesson: true },
  ]},
  { char: "肉", on: "ニク", kun: "—", vi: "thịt", compounds: [
    { jp: "肉", reading: "にく", vi: "thịt", inLesson: true },
  ]},
  { char: "卵", on: "ラン", kun: "たまご", vi: "trứng", compounds: [
    { jp: "卵", reading: "たまご", vi: "trứng", inLesson: true },
  ]},
  { char: "野", on: "ヤ", kun: "の", vi: "đồng / dã", compounds: [
    { jp: "野菜", reading: "やさい", vi: "rau củ", inLesson: true },
  ]},
  { char: "菜", on: "サイ", kun: "な", vi: "rau / món rau", compounds: [
    { jp: "野菜", reading: "やさい", vi: "rau củ", inLesson: true },
  ]},
  { char: "果", on: "カ", kun: "は・てる", vi: "quả / kết quả", compounds: [
    { jp: "果物", reading: "くだもの", vi: "trái cây", inLesson: true },
  ]},
  { char: "牛", on: "ギュウ", kun: "うし", vi: "bò", compounds: [
    { jp: "牛乳", reading: "ぎゅうにゅう", vi: "sữa bò", inLesson: true },
    { jp: "牛肉", reading: "ぎゅうにく", vi: "thịt bò", inLesson: false },
  ]},
  { char: "乳", on: "ニュウ", kun: "ちち", vi: "sữa", compounds: [
    { jp: "牛乳", reading: "ぎゅうにゅう", vi: "sữa bò", inLesson: true },
  ]},
  { char: "茶", on: "チャ", kun: "—", vi: "trà", compounds: [
    { jp: "お茶", reading: "おちゃ", vi: "trà xanh Nhật", inLesson: true },
    { jp: "紅茶", reading: "こうちゃ", vi: "hồng trà", inLesson: true },
  ]},
  { char: "紅", on: "コウ", kun: "べに", vi: "đỏ thẫm", compounds: [
    { jp: "紅茶", reading: "こうちゃ", vi: "hồng trà", inLesson: true },
  ]},
  { char: "水", on: "スイ", kun: "みず", vi: "nước", compounds: [
    { jp: "水", reading: "みず", vi: "nước lạnh", inLesson: true },
    { jp: "水曜日", reading: "すいようび", vi: "thứ Tư", inLesson: false },
  ]},
  { char: "塩", on: "エン", kun: "しお", vi: "muối", compounds: [
    { jp: "塩", reading: "しお", vi: "muối", inLesson: true },
  ]},
  { char: "糖", on: "トウ", kun: "—", vi: "đường", compounds: [
    { jp: "砂糖", reading: "さとう", vi: "đường", inLesson: true },
  ]},
  { char: "作", on: "サク", kun: "つく・る", vi: "làm / chế tạo", compounds: [
    { jp: "作る", reading: "つくる", vi: "làm / nấu (động từ của bài)", inLesson: true },
  ]},
  { char: "切", on: "セツ", kun: "き・る", vi: "cắt", compounds: [
    { jp: "切る", reading: "きる", vi: "cắt / thái (động từ của bài)", inLesson: true },
    { jp: "大切", reading: "たいせつ", vi: "quan trọng", inLesson: false },
  ]},
  { char: "焼", on: "ショウ", kun: "や・く", vi: "nướng / đốt", compounds: [
    { jp: "焼く", reading: "やく", vi: "nướng (động từ của bài)", inLesson: true },
  ]},
  { char: "煮", on: "シャ", kun: "に・る", vi: "ninh / nấu trong nước", compounds: [
    { jp: "煮る", reading: "にる", vi: "ninh / hầm (động từ của bài)", inLesson: true },
  ]},
  { char: "注", on: "チュウ", kun: "そそ・ぐ", vi: "chú / rót vào", compounds: [
    { jp: "注文", reading: "ちゅうもん", vi: "việc gọi món", inLesson: true },
    { jp: "注意", reading: "ちゅうい", vi: "chú ý", inLesson: false },
  ]},
  { char: "文", on: "ブン", kun: "ふみ", vi: "văn / chữ", compounds: [
    { jp: "注文", reading: "ちゅうもん", vi: "việc gọi món", inLesson: true },
    { jp: "文化", reading: "ぶんか", vi: "văn hóa", inLesson: false },
  ]},
];

export const L5_CANDO: { jp: string; vi: string }[] = [
  { jp: "メニューを 見《み》て、「ラーメンに します」と 注文《ちゅうもん》できます。", vi: "Xem thực đơn và gọi món được bằng mẫu 〜にします." },
  { jp: "「私《わたし》は 寿司《すし》が 好《す》きです」と 好《す》きな 食《た》べ物《もの》が 言《い》えます。", vi: "Nói được món mình thích / không thích bằng 〜が好きです." },
  { jp: "味《あじ》を 甘《あま》い・辛《から》い・熱《あつ》い・冷《つめ》たいで 言《い》えます。", vi: "Mô tả được vị và nhiệt độ của món ăn: ngọt, cay, nóng, lạnh." },
  { jp: "まず・次《つぎ》に・それからで 料理《りょうり》の 順番《じゅんばん》が 言《い》えます。", vi: "Nói được thứ tự nấu một món: đầu tiên…, tiếp theo…, sau đó…" },
  { jp: "「全部《ぜんぶ》で いくらですか」と 店員《てんいん》に 聞《き》けます。", vi: "Hỏi được tổng tiền của bữa ăn và nhận tiền thối (ôn Bài 2)." },
];

export const L5_GRAMMAR: GrammarItem[] = [
  {
    id: "l5g-suki",
    title: "〜が 好きです / 嫌いです",
    formula: "[Món ăn / đồ uống] が 好きです ・ あまり 好きじゃありません",
    useVi: "\"Thích / không thích món ~\": thứ được thích đi với が, không dùng を — đây là điểm khác hẳn 食べる (を). Nói giảm nhẹ 'không thích lắm' bằng あまり好きじゃありません, lịch sự hơn 嫌いです nói thẳng.",
    examples: [
      { jp: "私《わたし》は 寿司《すし》が 好《す》きです。", vi: "Tôi thích sushi." },
      { jp: "辛《から》い カレーは あまり 好《す》きじゃありません。", vi: "Tôi không thích cà ri cay lắm." },
      { jp: "ハナさんは 肉《にく》が 好《す》きです。", vi: "Hana thích thịt." },
    ],
    dialogueJp: "寿司《すし》が 好《す》きです。新鮮《しんせん》な 魚《さかな》は 美味《おい》しいです。",
    dialogueVi: "Tôi thích sushi. Cá tươi thì ngon. (Hội thoại 2)",
  },
  {
    id: "l5g-hindo",
    title: "Tần suất: よく / ときどき / あまり〜ません / ぜんぜん〜ません",
    formula: "よく / ときどき + 〜ます ・ あまり / ぜんぜん + 〜ません",
    useVi: "Nói mức độ thường xuyên ăn / uống / nấu một món: よく = thường xuyên, ときどき = thỉnh thoảng — đi với câu khẳng định. あまり = không ~ lắm, ぜんぜん = hoàn toàn không — bắt buộc đi với câu phủ định 〜ません.",
    examples: [
      { jp: "ハナさんは よく カレーを 作《つく》ります。", vi: "Hana thường xuyên nấu cà ri." },
      { jp: "ときどき 牛乳《ぎゅうにゅう》を 飲《の》みます。", vi: "Thỉnh thoảng tôi uống sữa." },
      { jp: "お酒《さけ》は ぜんぜん 飲《の》みません。", vi: "Tôi hoàn toàn không uống rượu." },
    ],
    dialogueJp: "お茶《ちゃ》を 飲《の》みます。ときどき 牛乳《ぎゅうにゅう》も 飲《の》みます。",
    dialogueVi: "Tôi uống trà. Thỉnh thoảng cũng uống sữa. (Hội thoại 6)",
  },
  {
    id: "l5g-masenka",
    title: "〜ませんか (mời cùng làm)",
    formula: "Động từ thể ます bỏ ます + ませんか",
    useVi: "\"Bạn có muốn cùng ~ không?\": lời mời lịch sự — mời đi ăn, mời cùng nấu. Khác 〜ましょう (Bài 1, rủ rê khi đã chắc chắn) ở chỗ 〜ませんか để người nghe được quyền từ chối nhẹ nhàng. Trả lời đồng ý: いいですね / はい、〜ましょう.",
    examples: [
      { jp: "一緒《いっしょ》に 食堂《しょくどう》で 食《た》べませんか。", vi: "Bạn cùng ăn ở quán ăn với tôi không?" },
      { jp: "週末《しゅうまつ》、カレーを 作《つく》りませんか。", vi: "Cuối tuần bạn cùng nấu cà ri không?" },
      { jp: "お茶《ちゃ》を 飲《の》みませんか。", vi: "Bạn uống trà cùng tôi không?" },
    ],
    dialogueJp: "ハナさん、今日《きょう》、一緒《いっしょ》に 食堂《しょくどう》で 食《た》べませんか。",
    dialogueVi: "Hana, hôm nay bạn cùng ăn ở quán ăn với mình không? (Hội thoại 3)",
  },
  {
    id: "l5g-nishimasu",
    title: "〜に します (chọn món)",
    formula: "[Món đã chọn] に します",
    useVi: "\"Tôi lấy / chọn món ~\": câu cửa miệng khi gọi món ở quán Nhật sau khi xem menu. Món được chọn đi với に, không dùng を — vì đây là quyết định chọn, không phải hành động tác động lên món.",
    examples: [
      { jp: "ラーメンに します。", vi: "Tôi lấy mì ramen." },
      { jp: "飲《の》み物《もの》は お茶《ちゃ》に します。", vi: "Đồ uống thì tôi lấy trà." },
      { jp: "今日《きょう》は 定食《ていしょく》に します。", vi: "Hôm nay tôi lấy suất ăn định sẵn." },
    ],
    dialogueJp: "じゃあ、ラーメンに します。サラダも 一《ひと》つ ください。",
    dialogueVi: "Vậy tôi lấy mì ramen. Cho tôi thêm một salad nữa. (Hội thoại 1)",
  },
  {
    id: "l5g-sugimasu",
    title: "〜すぎます (quá ~)",
    formula: "Tính từ い bỏ い + すぎます ・ Động từ thể ます bỏ ます + すぎます",
    useVi: "\"Quá ~\": vị quá mức (甘すぎます = quá ngọt, 辛すぎます = quá cay) hoặc làm quá mức (食べすぎます = ăn quá nhiều, 入れすぎます = cho vào quá nhiều). Dạng quá khứ: 〜すぎました.",
    examples: [
      { jp: "この カレーは 辛《から》すぎます。", vi: "Cà ri này quá cay." },
      { jp: "砂糖《さとう》を 入《い》れすぎました。", vi: "Tôi đã cho quá nhiều đường." },
      { jp: "ケーキを 食《た》べすぎました。", vi: "Tôi đã ăn quá nhiều bánh ngọt." },
    ],
    dialogueJp: "美味《おい》しかったです。ケーキを 食《た》べすぎました。",
    dialogueVi: "Ngon lắm. Nhưng tôi ăn quá nhiều bánh ngọt rồi. (Hội thoại 5)",
  },
  {
    id: "l5g-junban",
    title: "Thứ tự nấu ăn: まず / 次に / それから + 〜てから",
    formula: "まず [Việc 1] て、次《つぎ》に [Việc 2] て、それから [Việc 3] ます ・ [Việc 1] てから、[Việc 2]",
    useVi: "Kể thứ tự các bước nấu ăn: まず = đầu tiên, 次に = tiếp theo (mẫu 次の của Bài 1 dùng trong bếp), それから = sau đó. Kết hợp 〜てから của Bài 3 (làm xong việc này mới làm việc kia): 洗ってから切ります = rửa xong rồi mới cắt.",
    examples: [
      { jp: "まず 野菜《やさい》を 洗《あら》います。", vi: "Đầu tiên, rửa rau." },
      { jp: "野菜《やさい》を 洗《あら》ってから、切《き》ります。", vi: "Rửa rau xong rồi cắt." },
      { jp: "次《つぎ》に 肉《にく》を 焼《や》いて、それから 野菜《やさい》を 煮《に》ます。", vi: "Tiếp theo nướng thịt, sau đó ninh rau." },
    ],
    dialogueJp: "切《き》ってから、肉《にく》を 焼《や》いてください。",
    dialogueVi: "Cắt xong thì nướng thịt giúp mình. (Hội thoại 4)",
  },
  {
    id: "l5g-kudasai-tsu",
    title: "〜を ください + số lượng 〜つ (gọi món, ôn Bài 2)",
    formula: "[Món] を [Số] つ ください ・ [Món] も ください",
    useVi: "Mẫu gọi món đã học ở Bài 2, dùng lại đúng việc ở quán ăn: nói rõ số lượng bằng 〜つ (một = 一つ ひとつ, hai = 二つ ふたつ). Thêm món nữa thì dùng も: サラダも一つください. Đây là ôn xoắn ốc có chủ đích, không phải mẫu mới.",
    examples: [
      { jp: "ラーメンを 一《ひと》つ ください。", vi: "Cho tôi một mì ramen." },
      { jp: "サラダも 一《ひと》つ ください。", vi: "Cho tôi thêm một salad nữa." },
      { jp: "お茶《ちゃ》を 二《ふた》つ ください。", vi: "Cho tôi hai trà." },
    ],
    dialogueJp: "お茶《ちゃ》を ください。",
    dialogueVi: "Cho tôi trà. (Hội thoại 1)",
  },
];

export const L5_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "私《わたし》は 寿司《すし》を 好《す》きです。",
    right: "私《わたし》は 寿司《すし》が 好《す》きです。",
    why: "好き là tính từ chỉ cảm xúc, thứ được thích đi với が. を chỉ dùng cho hành động tác động thật như 寿司を食べます.",
  },
  {
    wrong: "お酒《さけ》は あまり 飲《の》みます。",
    right: "お酒《さけ》は あまり 飲《の》みません。",
    why: "あまり (không ~ lắm) và ぜんぜん (hoàn toàn không) luôn đi với câu phủ định 〜ません. Nói あまり飲みます là sai cặp.",
  },
  {
    wrong: "味噌汁《みそしる》は 暑《あつ》いです。",
    right: "味噌汁《みそしる》は 熱《あつ》いです。",
    why: "Cùng đọc あつい nhưng khác chữ: 熱い = nóng khi chạm vào / ăn uống (súp, trà), 暑い = nóng thời tiết. Món ăn, đồ uống luôn dùng 熱い.",
  },
  {
    wrong: "カレーを にします。",
    right: "カレーに します。",
    why: "〜にします (chọn món) chỉ cần に trước します — を là của hành động như カレーを食べます / 作ります, không chen vào mẫu chọn món.",
  },
];

export const L5_DIALOGUES: Dialogue[] = [
  {
    id: "l5d1",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Gọi món ở quán さくら食堂",
    scene: "Giờ trưa, Linh xem thực đơn và gọi mì ramen với salad ở quán ăn gần trường.",
    prepWordIds: ["l5v-menyuu", "l5v-raamen", "l5v-sarada"],
    lines: [
      { who: "student", jp: "すみません、メニューを 見《み》たいです。", vi: "Xin lỗi, cho tôi xem thực đơn." },
      { who: "teacher", jp: "はい、どうぞ。今日《きょう》の 定食《ていしょく》は 魚《さかな》です。", vi: "Vâng, mời bạn. Suất ăn hôm nay là cá." },
      { who: "student", jp: "ラーメンは いくらですか。", vi: "Mì ramen bao nhiêu tiền ạ?" },
      { who: "teacher", jp: "八百円《はっぴゃくえん》です。サラダは 三百円《さんびゃくえん》です。", vi: "800 yên. Salad là 300 yên." },
      { who: "student", jp: "じゃあ、ラーメンに します。サラダも 一《ひと》つ ください。", vi: "Vậy tôi lấy mì ramen. Cho tôi thêm một salad nữa." },
      { who: "teacher", jp: "飲《の》み物《もの》は？", vi: "Đồ uống thì sao ạ?" },
      { who: "student", jp: "お茶《ちゃ》を ください。", vi: "Cho tôi trà." },
      { who: "teacher", jp: "全部《ぜんぶ》で 千百円《せんひゃくえん》です。ありがとうございます。", vi: "Tất cả là 1.100 yên. Cảm ơn bạn." },
    ],
  },
  {
    id: "l5d2",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Món ăn yêu thích",
    scene: "Linh và Hana nói về món mình thích và không thích.",
    prepWordIds: ["l5v-suki", "l5v-sushi", "l5v-shinsen"],
    lines: [
      { who: "teacher", jp: "リンさんは 何《なに》が 好《す》きですか。", vi: "Linh này, bạn thích món gì?" },
      { who: "student", jp: "寿司《すし》が 好《す》きです。新鮮《しんせん》な 魚《さかな》は 美味《おい》しいです。", vi: "Mình thích sushi. Cá tươi thì ngon." },
      { who: "teacher", jp: "辛《から》い カレーは？", vi: "Còn cà ri cay?" },
      { who: "student", jp: "辛《から》い カレーは あまり 好《す》きじゃありません。", vi: "Cà ri cay thì mình không thích lắm." },
      { who: "teacher", jp: "私《わたし》は カレーが 好《す》きです。よく 作《つく》ります。", vi: "Mình thích cà ri. Mình thường xuyên nấu." },
      { who: "student", jp: "ハナさんは 肉《にく》も 好《す》きですか。", vi: "Hana cũng thích thịt à?" },
      { who: "teacher", jp: "はい、肉《にく》も 好《す》きです。魚《さかな》も 好《す》きです。", vi: "Ừ, mình cũng thích thịt. Cá cũng thích." },
      { who: "student", jp: "私《わたし》も 魚《さかな》が 好《す》きです。", vi: "Mình cũng thích cá." },
    ],
  },
  {
    id: "l5d3",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Mời bạn cùng đi ăn",
    scene: "Linh mời Hana trưa nay cùng ăn ở quán và hẹn cuối tuần cùng nấu cà ri.",
    prepWordIds: ["l5v-shokudou", "l5v-teishoku", "l5vb-tsukuru"],
    lines: [
      { who: "student", jp: "ハナさん、今日《きょう》、一緒《いっしょ》に 食堂《しょくどう》で 食《た》べませんか。", vi: "Hana, hôm nay bạn cùng ăn ở quán ăn với mình không?" },
      { who: "teacher", jp: "いいですね。何時《なんじ》ですか。", vi: "Hay đấy. Mấy giờ?" },
      { who: "student", jp: "十二時《じゅうにじ》です。食堂《しょくどう》は 学校《がっこう》の 近《ちか》くです。", vi: "12 giờ. Quán ăn ở gần trường." },
      { who: "teacher", jp: "何《なに》を 食《た》べますか。", vi: "Bạn ăn gì?" },
      { who: "student", jp: "私《わたし》は 定食《ていしょく》に します。魚《さかな》の 定食《ていしょく》です。", vi: "Mình lấy suất ăn định sẵn. Suất cá." },
      { who: "teacher", jp: "じゃあ、私《わたし》も 定食《ていしょく》に します。", vi: "Vậy mình cũng lấy suất ăn định sẵn." },
      { who: "student", jp: "週末《しゅうまつ》は 一緒《いっしょ》に カレーを 作《つく》りましょう。", vi: "Cuối tuần chúng ta cùng nấu cà ri nhé." },
      { who: "teacher", jp: "はい、作《つく》りましょう。いいですね。", vi: "Ừ, cùng nấu nhé. Hay đấy." },
    ],
  },
  {
    id: "l5d4",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Cùng nấu cà ri ở nhà",
    scene: "Cuối tuần ở bếp nhà Linh, hai bạn nấu cà ri theo đúng thứ tự từng bước.",
    prepWordIds: ["l5vb-kiru", "l5vb-niru", "l5vb-ajimisuru"],
    lines: [
      { who: "teacher", jp: "まず、野菜《やさい》を 洗《あら》ってください。", vi: "Đầu tiên, rửa rau giúp mình." },
      { who: "student", jp: "はい。じゃがいもと にんじんと たまねぎを 切《き》ります。", vi: "Ừ. Mình cắt khoai tây, cà rốt và hành tây." },
      { who: "teacher", jp: "切《き》ってから、肉《にく》を 焼《や》いてください。", vi: "Cắt xong thì nướng thịt giúp mình." },
      { who: "student", jp: "それから、野菜《やさい》を 煮《に》ますね。", vi: "Sau đó ninh rau nhé." },
      { who: "teacher", jp: "はい。塩《しお》を 入《い》れて、混《ま》ぜてください。", vi: "Ừ. Cho muối vào rồi trộn đều giúp mình." },
      { who: "student", jp: "味見《あじみ》します。…辛《から》すぎます。", vi: "Mình nếm thử. …Quá cay." },
      { who: "teacher", jp: "じゃあ、水《みず》を 少《すこ》し 入《い》れましょう。牛乳《ぎゅうにゅう》も 飲《の》んでください。", vi: "Vậy cho thêm một ít nước vào nhé. Bạn uống sữa nữa đi." },
      { who: "student", jp: "ありがとうございます。今《いま》は 美味《おい》しいです。", vi: "Cảm ơn bạn. Bây giờ thì ngon rồi." },
    ],
  },
  {
    id: "l5d5",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Sushi và bánh ngọt tráng miệng",
    scene: "Một ngày khác ở quán, Linh hỏi món sushi, gọi thêm bánh ngọt và ăn hơi quá nhiều.",
    prepWordIds: ["l5v-sushi", "l5v-keeki", "l5v-satou"],
    lines: [
      { who: "student", jp: "すみません、寿司《すし》は ありますか。", vi: "Xin lỗi, quán có sushi không ạ?" },
      { who: "teacher", jp: "はい、あります。新鮮《しんせん》ですよ。", vi: "Có chứ. Tươi lắm đấy." },
      { who: "student", jp: "じゃあ、寿司《すし》に します。ケーキも 一《ひと》つ ください。", vi: "Vậy tôi lấy sushi. Cho tôi thêm một bánh ngọt nữa." },
      { who: "teacher", jp: "ケーキは 甘《あま》いですよ。", vi: "Bánh ngọt thì ngọt lắm đấy." },
      { who: "student", jp: "大丈夫《だいじょうぶ》です。甘《あま》いものが 好《す》きです。", vi: "Không sao đâu. Tôi thích đồ ngọt." },
      { who: "teacher", jp: "飲《の》み物《もの》は コーヒーですか。", vi: "Đồ uống là cà phê phải không ạ?" },
      { who: "student", jp: "はい、コーヒーを ください。砂糖《さとう》は 入《い》れないでください。", vi: "Vâng, cho tôi cà phê. Đừng cho đường vào nhé." },
      { who: "teacher", jp: "全部《ぜんぶ》で 千六百円《せんろっぴゃくえん》です。", vi: "Tất cả là 1.600 yên." },
      { who: "student", jp: "美味《おい》しかったです。ケーキを 食《た》べすぎました。", vi: "Ngon lắm. Nhưng tôi ăn quá nhiều bánh ngọt rồi." },
    ],
  },
  {
    id: "l5d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Đồ uống buổi sáng",
    scene: "Buổi sáng, Linh và Hana nói về đồ uống mỗi ngày: trà, cà phê và rượu bia.",
    prepWordIds: ["l5v-ocha", "l5v-koohii", "l5v-osake"],
    lines: [
      { who: "teacher", jp: "リンさんは 毎朝《まいあさ》 何《なに》を 飲《の》みますか。", vi: "Linh này, mỗi sáng bạn uống gì?" },
      { who: "student", jp: "お茶《ちゃ》を 飲《の》みます。ときどき 牛乳《ぎゅうにゅう》も 飲《の》みます。", vi: "Mình uống trà. Thỉnh thoảng cũng uống sữa." },
      { who: "teacher", jp: "コーヒーは？", vi: "Còn cà phê?" },
      { who: "student", jp: "コーヒーは 苦《にが》いから、あまり 飲《の》みません。", vi: "Vì cà phê đắng nên mình không uống mấy." },
      { who: "teacher", jp: "私《わたし》は コーヒーが 好《す》きです。砂糖《さとう》を 入《い》れます。", vi: "Mình thích cà phê. Mình cho đường vào." },
      { who: "student", jp: "お酒《さけ》は 飲《の》みますか。", vi: "Bạn có uống rượu không?" },
      { who: "teacher", jp: "いいえ、ぜんぜん 飲《の》みません。ビールも 飲《の》みません。", vi: "Không, mình hoàn toàn không uống. Bia cũng không uống." },
      { who: "student", jp: "私《わたし》もです。朝《あさ》ご飯《はん》は ご飯《はん》と 味噌汁《みそしる》です。", vi: "Mình cũng vậy. Bữa sáng của mình là cơm với súp miso." },
    ],
  },
];

export const L5_LISTENING: ListeningItem[] = [
  {
    id: "l5l1",
    title: "Nghe 1 · Tổng tiền và tiền thối",
    jp: "リンさんは ラーメンと サラダを 注文《ちゅうもん》しました。全部《ぜんぶ》で 千百円《せんひゃくえん》です。二千円《にせんえん》 払《はら》って、お釣《つ》りは 九百円《きゅうひゃくえん》でした。",
    vi: "Linh đã gọi mì ramen và salad. Tất cả là 1.100 yên. Trả 2.000 yên, tiền thối là 900 yên.",
    question: "Tiền thối là bao nhiêu?",
    options: ["800 yên", "900 yên", "1.100 yên"],
    answer: 1,
    explain: "お釣りは九百円でした — tiền thối 900 yên (2.000 − 1.100, ôn Bài 2).",
  },
  {
    id: "l5l2",
    title: "Nghe 2 · Món không thích lắm",
    jp: "リンさんは 寿司《すし》が 好《す》きです。辛《から》い カレーは あまり 好《す》きじゃありません。",
    vi: "Linh thích sushi. Cà ri cay thì không thích lắm.",
    question: "Linh không thích lắm món gì?",
    options: ["Sushi", "Cà ri cay", "Suất cá"],
    answer: 1,
    explain: "辛いカレーはあまり好きじゃありません — không thích cà ri cay lắm (mẫu 〜が好きです).",
  },
  {
    id: "l5l3",
    title: "Nghe 3 · Ai hay nấu cà ri",
    jp: "ハナさんは よく カレーを 作《つく》ります。リンさんは ときどき 作《つく》ります。",
    vi: "Hana thường xuyên nấu cà ri. Linh thỉnh thoảng mới nấu.",
    question: "Ai thường xuyên nấu cà ri?",
    options: ["Hana", "Linh", "Nhân viên quán"],
    answer: 0,
    explain: "ハナさんはよく作ります — Hana thường xuyên nấu (よく = thường xuyên, ときどき = thỉnh thoảng).",
  },
  {
    id: "l5l4",
    title: "Nghe 4 · Thứ tự nấu ăn",
    jp: "まず 野菜《やさい》を 洗《あら》います。次《つぎ》に 野菜《やさい》を 切《き》ります。それから 肉《にく》を 焼《や》きます。",
    vi: "Đầu tiên rửa rau. Tiếp theo cắt rau. Sau đó nướng thịt.",
    question: "Rửa rau xong thì làm gì tiếp theo?",
    options: ["Ninh rau", "Nướng thịt", "Cắt rau"],
    answer: 2,
    explain: "次に野菜を切ります — tiếp theo cắt rau (まず / 次に / それから của bài).",
  },
  {
    id: "l5l5",
    title: "Nghe 5 · Bánh quá ngọt",
    jp: "この ケーキは 甘《あま》すぎます。砂糖《さとう》を 入《い》れすぎました。",
    vi: "Bánh này quá ngọt. Đã cho quá nhiều đường.",
    question: "Vì sao bánh quá ngọt?",
    options: ["Vì cho quá nhiều muối", "Vì cho quá nhiều đường", "Vì bánh còn nóng"],
    answer: 1,
    explain: "砂糖を入れすぎました — đã cho quá nhiều đường (mẫu 〜すぎます).",
  },
  {
    id: "l5l6",
    title: "Nghe 6 · Đồ uống mỗi sáng",
    jp: "リンさんは 毎朝《まいあさ》 お茶《ちゃ》を 飲《の》みます。お酒《さけ》は ぜんぜん 飲《の》みません。",
    vi: "Mỗi sáng Linh uống trà. Rượu thì hoàn toàn không uống.",
    question: "Mỗi sáng Linh uống gì?",
    options: ["Cà phê", "Trà", "Bia"],
    answer: 1,
    explain: "毎朝お茶を飲みます — mỗi sáng uống trà. ぜんぜん〜ません là 'hoàn toàn không'.",
  },
  {
    id: "l5l7",
    title: "Nghe 7 · Chọn suất cá",
    jp: "店員《てんいん》：「今日《きょう》の 定食《ていしょく》は 魚《さかな》です。」リンさん：「じゃあ、定食《ていしょく》に します。」",
    vi: "Nhân viên: “Suất ăn hôm nay là cá.” Linh: “Vậy tôi lấy suất ăn định sẵn.”",
    question: "Linh chọn món gì?",
    options: ["Mì ramen", "Cà ri", "Suất cá"],
    answer: 2,
    explain: "定食にします — chọn suất ăn định sẵn, hôm nay là suất cá (mẫu 〜にします).",
  },
  {
    id: "l5l8",
    title: "Nghe 8 · Lời mời cuối tuần",
    jp: "ハナさんは 言《い》いました。「週末《しゅうまつ》、一緒《いっしょ》に カレーを 作《つく》りませんか。」",
    vi: "Hana nói: “Cuối tuần, bạn cùng nấu cà ri với mình không?”",
    question: "Cuối tuần hai bạn sẽ làm gì?",
    options: ["Đi konbini", "Cùng nấu cà ri", "Học ở trường"],
    answer: 1,
    explain: "一緒にカレーを作りませんか — lời mời cùng nấu cà ri (mẫu 〜ませんか).",
  },
];

export const L5_READING: ReadingData = {
  title: "Một ngày ăn uống của Linh",
  paragraphs: [
    "私《わたし》は リンです。毎朝《まいあさ》 七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べます。ご飯《はん》と 味噌汁《みそしる》と 卵《たまご》です。お茶《ちゃ》を 飲《の》みます。コーヒーは 苦《にが》いから、あまり 飲《の》みません。",
    "昼《ひる》は 学校《がっこう》の 近《ちか》くの さくら食堂《しょくどう》で 食《た》べます。ラーメンは 八百円《はっぴゃくえん》、サラダは 三百円《さんびゃくえん》です。今日《きょう》は ラーメンと サラダを 注文《ちゅうもん》しました。全部《ぜんぶ》で 千百円《せんひゃくえん》でした。ラーメンは 熱《あつ》くて、美味《おい》しかったです。",
    "週末《しゅうまつ》は 家《いえ》で ハナさんと カレーを 作《つく》ります。まず 野菜《やさい》を 洗《あら》って、切《き》ります。それから 肉《にく》を 焼《や》いて、野菜《やさい》を 煮《に》ます。ハナさんは 辛《から》い カレーが 好《す》きですが、私《わたし》は あまり 好《す》きじゃありません。でも、一緒《いっしょ》に 作《つく》る カレーは 美味《おい》しいです。",
  ],
  questions: [
    {
      q: "リンさんは 毎朝《まいあさ》 何時《なんじ》に 朝《あさ》ご飯《はん》を 食《た》べますか。",
      options: ["七時《しちじ》", "七時三十分《しちじさんじゅっぷん》", "八時《はちじ》"],
      answer: 1,
      explain: "Đoạn 1: 毎朝七時三十分に朝ご飯を食べます — mỗi sáng ăn sáng lúc 7 giờ 30 (giờ ăn sáng nhất quán từ Bài 4).",
    },
    {
      q: "今日《きょう》の 昼《ひる》ご飯《はん》は 全部《ぜんぶ》で いくらでしたか。",
      options: ["三百円《さんびゃくえん》", "八百円《はっぴゃくえん》", "千百円《せんひゃくえん》"],
      answer: 2,
      explain: "Đoạn 2: ラーメン 800円 + サラダ 300円, 全部で千百円でした — tổng 1.100 yên.",
    },
    {
      q: "野菜《やさい》を 切《き》ってから、何《なに》を しますか。",
      options: ["野菜《やさい》を 洗《あら》います", "肉《にく》を 焼《や》きます", "カレーを 食《た》べます"],
      answer: 1,
      explain: "Đoạn 3: それから肉を焼いて、野菜を煮ます — cắt rau xong thì nướng thịt, rồi mới ninh rau.",
    },
  ],
};

export const L5_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「味噌汁」の意味は？", options: ["súp miso", "trà xanh", "cơm trắng", "salad"], answer: 0, explain: "味噌汁 (みそしる) = súp miso, món trong bữa sáng của Linh." },
  { type: "Chọn kanji theo cách đọc", q: "「さかな」はどれですか。", options: ["肉", "魚", "卵", "菜"], answer: 1, explain: "さかな = 魚 = cá. 肉 là thịt, 卵 là trứng." },
  { type: "Điền vào câu", q: "寿司《すし》 ＿＿ 好《す》きです。", options: ["を", "が", "に", "へ"], answer: 1, explain: "Thứ được thích đi với が: 寿司が好きです. Không dùng を với 好き." },
  { type: "Chọn nghĩa", q: "「しょっぱい」の意味は？", options: ["ngọt", "cay", "mặn", "đắng"], answer: 2, explain: "しょっぱい = mặn. Ngọt là 甘い, cay là 辛い, đắng là 苦い." },
  { type: "Điền vào câu", q: "私《わたし》は ラーメン ＿＿ します。(Tôi lấy mì ramen)", options: ["を", "に", "が", "へ"], answer: 1, explain: "Chọn món dùng 〜にします: ラーメンにします." },
  { type: "Chọn cách đọc", q: "「牛乳」の読み方は？", options: ["ぎゅうにゅう", "うしにゅう", "ぎゅうにく", "ぎゅうちゃ"], answer: 0, explain: "牛乳 đọc là ぎゅうにゅう = sữa bò." },
  { type: "Điền vào câu", q: "お酒《さけ》は ＿＿ 飲《の》みません。(hoàn toàn không uống)", options: ["よく", "ときどき", "ぜんぜん", "まず"], answer: 2, explain: "ぜんぜん + phủ định = hoàn toàn không: ぜんぜん飲みません." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi chọn món cà ri?", options: ["カレーをにします", "カレーにします", "カレーがします", "カレーへします"], answer: 1, explain: "〜にします: món được chọn + に + します, không chen を vào." },
  { type: "Chọn nghĩa", q: "「辛すぎます」の意味は？", options: ["hơi cay", "quá cay", "không cay", "cay vừa miệng"], answer: 1, explain: "辛い bỏ い + すぎます = quá cay. 〜すぎます nghĩa là 'quá ~'." },
  { type: "Điền vào câu", q: "＿＿ 野菜《やさい》を 洗《あら》います。次《つぎ》に 切《き》ります。(Đầu tiên…)", options: ["それから", "まず", "全部《ぜんぶ》で", "一緒《いっしょ》に"], answer: 1, explain: "まず = đầu tiên, mở đầu chuỗi thứ tự まず → 次に → それから." },
];

export const LESSON5: LessonContent = {
  id: "l5",
  no: 5,
  jpKicker: "食《た》べ物《もの》",
  titleVi: "Ăn uống",
  headerBlurb:
    "Bài 5 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–4 để ôn lại (ôn xoắn ốc) — 〜をください và tính tiền của Bài 2, 〜てから của Bài 3, 〜たいです và 〜から lý do của Bài 4 đều quay lại trong quán ăn và nhà bếp.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của chuyện ăn uống: món ăn chính, nguyên liệu & thực phẩm, đồ uống, vị & cảm nhận, quán ăn & dụng cụ ăn. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay trong bếp hoặc quán ăn. Trọng tâm là chuỗi nấu ăn 洗う → 切る → 焼く → 煮る → 混ぜる và động từ 2 tân ngữ 入れる （〜を 〜に).",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là gọi món, nói món mình thích và kể cách nấu ăn được ngay.",
  numbersTitle: "Giá món ăn – gọi món theo 〜つ – đồ uống theo 〜杯",
  numbersSub:
    "Đọc giá món ở quán bằng 〜円 (ba trăm là さんびゃく, tám trăm là はっぴゃく), gọi món theo số lượng 〜つ, và gọi đồ uống theo 〜杯 (một cốc là いっぱい, ba cốc là さんばい).",
  numberTables: [
    {
      title: "Giá món ở さくら食堂 (〜円)",
      rows: [
        { label: "Salad · 300 yên", jp: "三百円", reading: "さんびゃくえん" },
        { label: "Bánh ngọt · 400 yên", jp: "四百円", reading: "よんひゃくえん" },
        { label: "Cà ri · 700 yên", jp: "七百円", reading: "ななひゃくえん" },
        { label: "Mì ramen · 800 yên", jp: "八百円", reading: "はっぴゃくえん" },
        { label: "Suất ăn · 900 yên", jp: "九百円", reading: "きゅうひゃくえん" },
        { label: "Sushi · 1.200 yên", jp: "千二百円", reading: "せんにひゃくえん" },
        { label: "Ramen + salad · 1.100 yên", jp: "千百円", reading: "せんひゃくえん" },
      ],
    },
    {
      title: "Gọi món theo số lượng (〜つ)",
      rows: [
        { label: "1 cái / phần", jp: "一つ", reading: "ひとつ" },
        { label: "2 cái / phần", jp: "二つ", reading: "ふたつ" },
        { label: "3 cái / phần", jp: "三つ", reading: "みっつ" },
        { label: "4 cái / phần", jp: "四つ", reading: "よっつ" },
        { label: "5 cái / phần", jp: "五つ", reading: "いつつ" },
      ],
    },
    {
      title: "Đồ uống theo cốc (〜杯)",
      rows: [
        { label: "1 cốc", jp: "一杯", reading: "いっぱい" },
        { label: "2 cốc", jp: "二杯", reading: "にはい" },
        { label: "3 cốc", jp: "三杯", reading: "さんばい" },
        { label: "mấy cốc", jp: "何杯", reading: "なんばい" },
      ],
    },
  ],
  cando: L5_CANDO,
  vocabGroups: L5_VOCAB_GROUPS,
  verbs: L5_VERBS,
  kanji: L5_KANJI,
  grammar: L5_GRAMMAR,
  mistakes: L5_MISTAKES,
  dialogues: L5_DIALOGUES,
  listening: L5_LISTENING,
  reading: L5_READING,
  quiz: L5_QUIZ,
  allWords: buildAllWords(L5_VOCAB_GROUPS, L5_VERBS),
};

/* ================= BÀI 6 · 買い物 (MUA SẮM) =================
   Làm theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1–5
   (〜をください・全部で〜円です・お釣り・〜で払います của Bài 2,
   〜てもいいですか của Bài 3, nối tính từ 〜くて của Bài 4,
   〜にします・〜すぎます của Bài 5) trong hội thoại, bài nghe và bài đọc.
   Số liệu nhất quán của cả bài: cửa hàng quần áo gần ga —
   Tシャツ đỏ 1.500円, Tシャツ xanh 2.000円, シャツ 3.000円,
   ジャケット 6.000円 đang sale nửa giá còn 3.000円, ズボン 4.000円,
   靴 5.000円, 帽子 2.000円, 鞄 4.500円. Linh mua Tシャツ đỏ + 帽子
   = 3.500円, trả 5.000円, thối lại 1.500円. Giày cỡ M chật, đổi sang cỡ L. */

export const L6_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l6-quan-ao",
    title: "Quần áo",
    items: [
      { id: "l6v-fuku", jp: "服", reading: "ふく", vi: "quần áo (nói chung)", ex: "服《ふく》を 買《か》います。", exVi: "Tôi mua quần áo." },
      { id: "l6v-youfuku", jp: "洋服", reading: "ようふく", vi: "quần áo kiểu Tây", ex: "洋服《ようふく》の 店《みせ》は 駅《えき》の 近《ちか》くです。", exVi: "Cửa hàng quần áo ở gần ga." },
      { id: "l6v-tshatsu", jp: "Tシャツ", reading: "ティーシャツ", vi: "áo phông", ex: "赤《あか》い Tシャツは 千五百円《せんごひゃくえん》です。", exVi: "Áo phông đỏ là 1.500 yên." },
      { id: "l6v-shatsu", jp: "シャツ", reading: "シャツ", vi: "áo sơ mi", ex: "白《しろ》い シャツは 三千円《さんぜんえん》です。", exVi: "Áo sơ mi trắng là 3.000 yên." },
      { id: "l6v-jaketto", jp: "ジャケット", reading: "ジャケット", vi: "áo khoác (vest khoác)", ex: "ジャケットは 六千円《ろくせんえん》です。", exVi: "Áo khoác là 6.000 yên." },
      { id: "l6v-zubon", jp: "ズボン", reading: "ズボン", vi: "quần dài", ex: "ズボンは 四千円《よんせんえん》です。", exVi: "Quần dài là 4.000 yên." },
      { id: "l6v-sukaato", jp: "スカート", reading: "スカート", vi: "váy / chân váy", ex: "スカートは 長《なが》いです。", exVi: "Váy thì dài." },
      { id: "l6v-wanpiisu", jp: "ワンピース", reading: "ワンピース", vi: "váy liền thân", ex: "ワンピースは ピンクです。", exVi: "Váy liền thân màu hồng." },
      { id: "l6v-kooto", jp: "コート", reading: "コート", vi: "áo măng tô / áo khoác dài", ex: "コートは 重《おも》いです。", exVi: "Áo măng tô thì nặng." },
      { id: "l6v-seetaa", jp: "セーター", reading: "セーター", vi: "áo len", ex: "セーターは 新《あたら》しいです。", exVi: "Áo len thì mới." },
    ],
  },
  {
    id: "l6-phu-kien",
    title: "Giày dép & phụ kiện",
    items: [
      { id: "l6v-kutsu", jp: "靴", reading: "くつ", vi: "giày", ex: "靴《くつ》は 五千円《ごせんえん》です。", exVi: "Đôi giày là 5.000 yên." },
      { id: "l6v-kutsushita", jp: "靴下", reading: "くつした", vi: "tất / vớ", ex: "靴下《くつした》を はきます。", exVi: "Tôi đi tất." },
      { id: "l6v-boushi", jp: "帽子", reading: "ぼうし", vi: "mũ / nón", ex: "帽子《ぼうし》は 二千円《にせんえん》です。", exVi: "Cái mũ là 2.000 yên." },
      { id: "l6v-megane", jp: "眼鏡", reading: "めがね", vi: "kính mắt", ex: "眼鏡《めがね》を かけます。", exVi: "Tôi đeo kính." },
      { id: "l6v-udedokei", jp: "腕時計", reading: "うでどけい", vi: "đồng hồ đeo tay", ex: "腕時計《うでどけい》は 高《たか》いです。", exVi: "Đồng hồ đeo tay thì đắt." },
      { id: "l6v-kaban", jp: "鞄", reading: "かばん", vi: "túi xách / cặp", ex: "鞄《かばん》は 四千五百円《よんせんごひゃくえん》です。", exVi: "Cái túi là 4.500 yên." },
      { id: "l6v-saifu", jp: "財布", reading: "さいふ", vi: "ví tiền", ex: "財布《さいふ》は 鞄《かばん》の 中《なか》です。", exVi: "Ví ở trong túi." },
      { id: "l6v-nekutai", jp: "ネクタイ", reading: "ネクタイ", vi: "cà vạt", ex: "ネクタイは 青《あお》いです。", exVi: "Cà vạt màu xanh dương." },
      { id: "l6v-sukaafu", jp: "スカーフ", reading: "スカーフ", vi: "khăn quàng cổ", ex: "スカーフは 軽《かる》いです。", exVi: "Khăn quàng thì nhẹ." },
      { id: "l6v-beruto", jp: "ベルト", reading: "ベルト", vi: "thắt lưng", ex: "ベルトは 茶色《ちゃいろ》です。", exVi: "Thắt lưng màu nâu." },
    ],
  },
  {
    id: "l6-mau-sac",
    title: "Màu sắc",
    items: [
      { id: "l6v-iro", jp: "色", reading: "いろ", vi: "màu sắc", ex: "この 色《いろ》が 好《す》きです。", exVi: "Tôi thích màu này." },
      { id: "l6v-akai", jp: "赤い", reading: "あかい", vi: "màu đỏ", ex: "赤《あか》い Tシャツを ください。", exVi: "Cho tôi áo phông đỏ." },
      { id: "l6v-aoi", jp: "青い", reading: "あおい", vi: "màu xanh dương", ex: "青《あお》い Tシャツは 二千円《にせんえん》です。", exVi: "Áo phông xanh là 2.000 yên." },
      { id: "l6v-shiroi", jp: "白い", reading: "しろい", vi: "màu trắng", ex: "白《しろ》い シャツが 欲《ほ》しいです。", exVi: "Tôi muốn áo sơ mi trắng." },
      { id: "l6v-kuroi", jp: "黒い", reading: "くろい", vi: "màu đen", ex: "黒《くろ》い 靴《くつ》が 欲《ほ》しいです。", exVi: "Tôi muốn đôi giày đen." },
      { id: "l6v-midori", jp: "緑", reading: "みどり", vi: "màu xanh lá", ex: "緑《みどり》の セーターも あります。", exVi: "Cũng có áo len xanh lá." },
      { id: "l6v-kiiroi", jp: "黄色い", reading: "きいろい", vi: "màu vàng", ex: "黄色《きいろ》い 帽子《ぼうし》です。", exVi: "Là cái mũ vàng." },
      { id: "l6v-chairo", jp: "茶色", reading: "ちゃいろ", vi: "màu nâu", ex: "茶色《ちゃいろ》の 鞄《かばん》です。", exVi: "Là cái túi nâu." },
      { id: "l6v-pinku", jp: "ピンク", reading: "ピンク", vi: "màu hồng", ex: "ピンクの ワンピースです。", exVi: "Là váy liền màu hồng." },
      { id: "l6v-atarashii", jp: "新しい", reading: "あたらしい", vi: "mới", ex: "新《あたら》しい 靴《くつ》です。", exVi: "Là đôi giày mới." },
    ],
  },
  {
    id: "l6-kich-co",
    title: "Kích cỡ & cảm nhận khi mặc",
    items: [
      { id: "l6v-saizu", jp: "サイズ", reading: "サイズ", vi: "cỡ / kích cỡ (S, M, L)", ex: "サイズは Mです。", exVi: "Cỡ là M." },
      { id: "l6v-pittari", jp: "ぴったり", reading: "ぴったり", vi: "vừa vặn / vừa khít", ex: "この 靴《くつ》は ぴったりです。", exVi: "Đôi giày này vừa vặn." },
      { id: "l6v-kitsui", jp: "きつい", reading: "きつい", vi: "chật / bó", ex: "この 靴《くつ》は きついです。", exVi: "Đôi giày này chật." },
      { id: "l6v-yurui", jp: "ゆるい", reading: "ゆるい", vi: "rộng / lỏng", ex: "この ズボンは ゆるいです。", exVi: "Cái quần này rộng." },
      { id: "l6v-nagai", jp: "長い", reading: "ながい", vi: "dài", ex: "スカートは 長《なが》いです。", exVi: "Váy thì dài." },
      { id: "l6v-mijikai", jp: "短い", reading: "みじかい", vi: "ngắn", ex: "この スカートは 短《みじか》いです。", exVi: "Váy này ngắn." },
      { id: "l6v-karui", jp: "軽い", reading: "かるい", vi: "nhẹ", ex: "この 鞄《かばん》は 軽《かる》いです。", exVi: "Cái túi này nhẹ." },
      { id: "l6v-omoi", jp: "重い", reading: "おもい", vi: "nặng", ex: "コートは 重《おも》いです。", exVi: "Áo măng tô thì nặng." },
      { id: "l6v-shichakushitsu", jp: "試着室", reading: "しちゃくしつ", vi: "phòng thử đồ", ex: "試着室《しちゃくしつ》は あそこです。", exVi: "Phòng thử đồ ở đằng kia." },
      { id: "l6v-kagami", jp: "鏡", reading: "かがみ", vi: "gương", ex: "鏡《かがみ》を 見《み》てください。", exVi: "Hãy nhìn vào gương." },
    ],
  },
  {
    id: "l6-gia-ca",
    title: "Giá cả, giảm giá & đổi trả",
    items: [
      { id: "l6v-nedan", jp: "値段", reading: "ねだん", vi: "giá tiền", ex: "値段《ねだん》は いくらですか。", exVi: "Giá là bao nhiêu tiền?" },
      { id: "l6v-seeru", jp: "セール", reading: "セール", vi: "đợt giảm giá / khuyến mãi", ex: "今日《きょう》は セールです。", exVi: "Hôm nay đang giảm giá." },
      { id: "l6v-waribiki", jp: "割引", reading: "わりびき", vi: "giảm giá (theo phần)", ex: "二割引《にわりびき》です。", exVi: "Giảm 20%." },
      { id: "l6v-hangaku", jp: "半額", reading: "はんがく", vi: "nửa giá / giảm một nửa", ex: "ジャケットは 半額《はんがく》です。", exVi: "Áo khoác đang nửa giá." },
      { id: "l6v-zeikomi", jp: "税込み", reading: "ぜいこみ", vi: "đã bao gồm thuế", ex: "値段《ねだん》は 税込《ぜいこ》みです。", exVi: "Giá đã gồm thuế." },
      { id: "l6v-goukei", jp: "合計", reading: "ごうけい", vi: "tổng cộng (tiền)", ex: "合計《ごうけい》は 三千五百円《さんぜんごひゃくえん》です。", exVi: "Tổng cộng là 3.500 yên." },
      { id: "l6v-resiito", jp: "レシート", reading: "レシート", vi: "hóa đơn / biên lai mua hàng", ex: "レシートを ください。", exVi: "Cho tôi hóa đơn." },
      { id: "l6v-koukan", jp: "交換", reading: "こうかん", vi: "việc đổi hàng (đổi sang món / cỡ khác)", ex: "サイズの 交換《こうかん》を お願《ねが》いします。", exVi: "Tôi muốn đổi cỡ." },
      { id: "l6v-henpin", jp: "返品", reading: "へんぴん", vi: "việc trả lại hàng", ex: "返品《へんぴん》は 一週間《いっしゅうかん》です。", exVi: "Thời hạn trả hàng là một tuần." },
      { id: "l6v-purezento", jp: "プレゼント", reading: "プレゼント", vi: "quà tặng", ex: "友達《ともだち》の プレゼントです。", exVi: "Là quà cho bạn." },
    ],
  },
];

export const L6_VERBS: VerbItem[] = [
  { id: "l6vb-kiru", jp: "着る", reading: "きる", group: "II", particle: "〜を 着る", structure: "[Áo / quần áo phần trên] を 着ます", masu: "着ます", te: "着て", usage: "Mặc đồ phần trên và đồ liền thân: Tシャツ, シャツ, ジャケット, ワンピース. Nhóm II bỏ る: きる → きます / きて. Đừng dùng cho quần và giày — phần dưới dùng はく.", vi: "mặc (áo, đồ phần trên)", ex: "赤《あか》い Tシャツを 着《き》ます。", exVi: "Tôi mặc áo phông đỏ." },
  { id: "l6vb-haku", jp: "はく", reading: "はく", group: "I", particle: "〜を はく", structure: "[Quần / giày / tất] を はきます", masu: "はきます", te: "はいて", usage: "Mặc / đi đồ phần dưới: ズボン, スカート, 靴, 靴下. Nhóm I: はく → はきます / はいて. Đây là cặp phải phân biệt với 着る (phần trên) — lỗi hay gặp nhất khi nói về quần áo.", vi: "mặc / đi (quần, váy, giày, tất)", ex: "新《あたら》しい 靴《くつ》を はきます。", exVi: "Tôi đi đôi giày mới." },
  { id: "l6vb-kaburu", jp: "かぶる", reading: "かぶる", group: "I", particle: "〜を かぶる", structure: "[Mũ] を かぶります", masu: "かぶります", te: "かぶって", usage: "Đội lên đầu: chỉ dùng cho 帽子 (mũ). Nhóm I đuôi る: かぶる → かぶります, thể て là かぶって. Không dùng かぶる cho kính hay cà vạt.", vi: "đội (mũ)", ex: "帽子《ぼうし》を かぶります。", exVi: "Tôi đội mũ." },
  { id: "l6vb-kakeru", jp: "かける", reading: "かける", group: "II", particle: "〜を かける", structure: "[Kính] を かけます", masu: "かけます", te: "かけて", usage: "Đeo kính lên mặt: 眼鏡をかけます. Nhóm II bỏ る: かける → かけます / かけて. Nghĩa gốc là 'treo / đặt lên' — kính 'treo' trên tai và mũi.", vi: "đeo (kính)", ex: "眼鏡《めがね》を かけます。", exVi: "Tôi đeo kính." },
  { id: "l6vb-shichakusuru", jp: "試着する", reading: "しちゃくする", group: "III", particle: "〜を 試着する", structure: "[Đồ] を 試着します / 試着してもいいですか", masu: "試着します", te: "試着して", usage: "Mặc thử đồ ở cửa hàng trước khi mua, trong 試着室. Nhóm III dạng 〜する: する → します / して. Xin phép thử đồ: 試着してもいいですか (mẫu Bài 3).", vi: "mặc thử / thử đồ", ex: "この ジャケットを 試着《しちゃく》します。", exVi: "Tôi mặc thử áo khoác này." },
  { id: "l6vb-nugu", jp: "脱ぐ", reading: "ぬぐ", group: "I", particle: "〜を 脱ぐ", structure: "[Đồ đang mặc] を 脱ぎます", masu: "脱ぎます", te: "脱いで", usage: "Cởi đồ đang mặc ra — dùng chung cho cả 着る, はく và かぶる (cởi áo, cởi giày, cởi mũ đều là 脱ぐ). Nhóm I đuôi ぐ: ぬぐ → ぬぎます, thể て đổi ぐ thành いで: ぬぐ → ぬいで.", vi: "cởi ra (áo, giày, mũ)", ex: "靴《くつ》を 脱《ぬ》ぎます。", exVi: "Tôi cởi giày ra." },
  { id: "l6vb-erabu", jp: "選ぶ", reading: "えらぶ", group: "I", particle: "〜を 選ぶ", structure: "[Món đồ / màu / cỡ] を 選びます", masu: "選びます", te: "選んで", usage: "Lựa chọn giữa nhiều món: màu nào, cỡ nào, món nào. Nhóm I đuôi ぶ: えらぶ → えらびます, thể て đổi thành んで: えらんで. Khác 〜にします của Bài 5 (đã quyết định xong) — 選ぶ là lúc đang cân nhắc chọn.", vi: "lựa chọn / chọn", ex: "赤《あか》い Tシャツを 選《えら》びます。", exVi: "Tôi chọn áo phông đỏ." },
  { id: "l6vb-sagasu", jp: "探す", reading: "さがす", group: "I", particle: "〜を 探す", structure: "[Món đồ / cỡ] を 探します", masu: "探します", te: "探して", usage: "Tìm món đồ mình cần trong cửa hàng (tìm cỡ L, tìm áo màu xanh). Nhóm I đuôi す: さがす → さがします / さがして. Nhờ nhân viên tìm giúp: 探してください.", vi: "tìm kiếm", ex: "Lサイズを 探《さが》します。", exVi: "Tôi tìm cỡ L." },
  { id: "l6vb-tsutsumu", jp: "包む", reading: "つつむ", group: "I", particle: "〜を 包む", structure: "[Quà / món đồ] を 包みます", masu: "包みます", te: "包んで", usage: "Gói đồ lại, nhất là gói quà: プレゼントを包みます. Nhóm I đuôi む giống 読む・飲む: つつむ → つつみます, thể て là つつんで. Nhờ gói quà: 包んでください.", vi: "gói (quà, đồ)", ex: "プレゼントを 包《つつ》みます。", exVi: "Tôi gói món quà." },
  { id: "l6vb-koukansuru", jp: "交換する", reading: "こうかんする", group: "III", particle: "〜を 〜と / 〜に 交換する", structure: "[Đồ đã mua] を [Cỡ / màu khác] に 交換します", masu: "交換します", te: "交換して", usage: "Đổi món đã mua sang cỡ / màu khác — đồ cũ đi với を, đồ mới đổi sang đi với に: 靴をLサイズに交換します. Nhóm III: する → します / して. Khi đổi hàng phải mang レシート (hóa đơn) theo.", vi: "đổi hàng", ex: "靴《くつ》を Lサイズに 交換《こうかん》します。", exVi: "Tôi đổi giày sang cỡ L." },
];

export const L6_KANJI: KanjiItem[] = [
  { char: "色", on: "ショク", kun: "いろ", vi: "màu sắc", compounds: [
    { jp: "色", reading: "いろ", vi: "màu sắc", inLesson: true },
    { jp: "茶色", reading: "ちゃいろ", vi: "màu nâu", inLesson: true },
    { jp: "黄色い", reading: "きいろい", vi: "màu vàng", inLesson: true },
  ]},
  { char: "赤", on: "セキ", kun: "あか・い", vi: "đỏ", compounds: [
    { jp: "赤い", reading: "あかい", vi: "màu đỏ", inLesson: true },
  ]},
  { char: "青", on: "セイ", kun: "あお・い", vi: "xanh dương", compounds: [
    { jp: "青い", reading: "あおい", vi: "màu xanh dương", inLesson: true },
  ]},
  { char: "白", on: "ハク", kun: "しろ・い", vi: "trắng", compounds: [
    { jp: "白い", reading: "しろい", vi: "màu trắng", inLesson: true },
  ]},
  { char: "黒", on: "コク", kun: "くろ・い", vi: "đen", compounds: [
    { jp: "黒い", reading: "くろい", vi: "màu đen", inLesson: true },
  ]},
  { char: "緑", on: "リョク", kun: "みどり", vi: "xanh lá", compounds: [
    { jp: "緑", reading: "みどり", vi: "màu xanh lá", inLesson: true },
  ]},
  { char: "黄", on: "オウ", kun: "き", vi: "vàng", compounds: [
    { jp: "黄色い", reading: "きいろい", vi: "màu vàng", inLesson: true },
  ]},
  { char: "茶", on: "チャ", kun: "—", vi: "trà / nâu", compounds: [
    { jp: "茶色", reading: "ちゃいろ", vi: "màu nâu", inLesson: true },
    { jp: "お茶", reading: "おちゃ", vi: "trà (Bài 2, 5)", inLesson: true },
  ]},
  { char: "新", on: "シン", kun: "あたら・しい", vi: "mới", compounds: [
    { jp: "新しい", reading: "あたらしい", vi: "mới", inLesson: true },
    { jp: "新聞", reading: "しんぶん", vi: "báo (Bài 2)", inLesson: true },
  ]},
  { char: "長", on: "チョウ", kun: "なが・い", vi: "dài", compounds: [
    { jp: "長い", reading: "ながい", vi: "dài", inLesson: true },
  ]},
  { char: "短", on: "タン", kun: "みじか・い", vi: "ngắn", compounds: [
    { jp: "短い", reading: "みじかい", vi: "ngắn", inLesson: true },
  ]},
  { char: "軽", on: "ケイ", kun: "かる・い", vi: "nhẹ", compounds: [
    { jp: "軽い", reading: "かるい", vi: "nhẹ", inLesson: true },
  ]},
  { char: "重", on: "ジュウ", kun: "おも・い", vi: "nặng", compounds: [
    { jp: "重い", reading: "おもい", vi: "nặng", inLesson: true },
  ]},
  { char: "安", on: "アン", kun: "やす・い", vi: "rẻ / yên", compounds: [
    { jp: "安い", reading: "やすい", vi: "rẻ (Bài 2)", inLesson: true },
    { jp: "安全", reading: "あんぜん", vi: "an toàn", inLesson: false },
  ]},
  { char: "高", on: "コウ", kun: "たか・い", vi: "cao / đắt", compounds: [
    { jp: "高い", reading: "たかい", vi: "đắt / cao (Bài 2)", inLesson: true },
    { jp: "高校", reading: "こうこう", vi: "trường cấp 3", inLesson: false },
  ]},
  { char: "値", on: "チ", kun: "ね", vi: "giá trị / giá", compounds: [
    { jp: "値段", reading: "ねだん", vi: "giá tiền", inLesson: true },
  ]},
  { char: "半", on: "ハン", kun: "なか・ば", vi: "một nửa", compounds: [
    { jp: "半額", reading: "はんがく", vi: "nửa giá", inLesson: true },
    { jp: "半分", reading: "はんぶん", vi: "một nửa (phần)", inLesson: false },
  ]},
  { char: "税", on: "ゼイ", kun: "—", vi: "thuế", compounds: [
    { jp: "税込み", reading: "ぜいこみ", vi: "đã gồm thuế", inLesson: true },
    { jp: "消費税", reading: "しょうひぜい", vi: "thuế tiêu dùng", inLesson: false },
  ]},
  { char: "買", on: "バイ", kun: "か・う", vi: "mua", compounds: [
    { jp: "買う", reading: "かう", vi: "mua (Bài 2)", inLesson: true },
    { jp: "買い物", reading: "かいもの", vi: "việc mua sắm", inLesson: true },
  ]},
  { char: "着", on: "チャク", kun: "き・る", vi: "mặc / đến nơi", compounds: [
    { jp: "着る", reading: "きる", vi: "mặc (động từ của bài)", inLesson: true },
    { jp: "試着する", reading: "しちゃくする", vi: "mặc thử (động từ của bài)", inLesson: true },
    { jp: "着く", reading: "つく", vi: "đến nơi (Bài 3)", inLesson: true },
  ]},
];

export const L6_CANDO: { jp: string; vi: string }[] = [
  { jp: "「赤《あか》い Tシャツが 欲《ほ》しいです」と 欲《ほ》しいものが 言《い》えます。", vi: "Nói được món đồ mình muốn mua bằng mẫu 〜が欲しいです." },
  { jp: "「赤《あか》い 方《ほう》が 青《あお》い 方《ほう》より 安《やす》いです」と 比《くら》べられます。", vi: "So sánh được hai món đồ: món nào rẻ hơn, đẹp hơn, nhẹ hơn." },
  { jp: "「試着《しちゃく》してもいいですか」と 聞《き》いて、服《ふく》を 試《ため》せます。", vi: "Xin phép và mặc thử đồ được trong phòng thử đồ." },
  { jp: "セールや 半額《はんがく》の 値段《ねだん》を 聞《き》き取《と》れます。", vi: "Nghe hiểu được giá sale, nửa giá và tổng tiền khi thanh toán (ôn Bài 2)." },
  { jp: "レシートを 見《み》せて、サイズを 交換《こうかん》できます。", vi: "Đổi được hàng sang cỡ / màu khác khi mang theo hóa đơn." },
];

export const L6_GRAMMAR: GrammarItem[] = [
  {
    id: "l6g-hoshii",
    title: "〜が 欲しいです",
    formula: "[Món đồ] が 欲《ほ》しいです ・ 欲《ほ》しくないです",
    useVi: "\"Muốn có món ~\": thứ muốn mua đi với が, giống mẫu 〜が好きです của Bài 5 — không dùng を. Phủ định lịch sự: 欲しくないです. Thêm màu / cỡ trước món đồ để nói cụ thể: 赤いTシャツが欲しいです.",
    examples: [
      { jp: "白《しろ》い シャツが 欲《ほ》しいです。", vi: "Tôi muốn áo sơ mi trắng." },
      { jp: "新《あたら》しい 靴《くつ》が 欲《ほ》しいです。", vi: "Tôi muốn đôi giày mới." },
      { jp: "高《たか》い 腕時計《うでどけい》は 欲《ほ》しくないです。", vi: "Đồng hồ đắt thì tôi không muốn." },
    ],
    dialogueJp: "赤《あか》い Tシャツが 欲《ほ》しいです。",
    dialogueVi: "Tôi muốn áo phông đỏ. (Hội thoại 1)",
  },
  {
    id: "l6g-yori",
    title: "So sánh hơn: A より B の方が 〜",
    formula: "[A] より [B] の 方《ほう》が [tính từ] です",
    useVi: "\"B thì ~ hơn A\": món làm mốc so sánh đi với より, món 'thắng' đi với の方が. Trả lời câu hỏi どちらが〜ですか (Bài 3) bằng đúng mẫu này. Đảo ngược thứ tự là đảo ngược ý nghĩa, nên phải nghe kỹ より đứng sau món nào.",
    examples: [
      { jp: "青《あお》い Tシャツより、赤《あか》い Tシャツの 方《ほう》が 安《やす》いです。", vi: "Áo phông đỏ rẻ hơn áo phông xanh." },
      { jp: "コートより、ジャケットの 方《ほう》が 軽《かる》いです。", vi: "Áo khoác nhẹ hơn áo măng tô." },
      { jp: "鞄《かばん》より、財布《さいふ》の 方《ほう》が 小《ちい》さいです。", vi: "Ví nhỏ hơn túi xách." },
    ],
    dialogueJp: "青《あお》い 方《ほう》より、赤《あか》い 方《ほう》が 安《やす》いですね。",
    dialogueVi: "Cái đỏ rẻ hơn cái xanh nhỉ. (Hội thoại 1)",
  },
  {
    id: "l6g-ichiban",
    title: "Nhất: 〜が 一番 〜です",
    formula: "[Món đồ] が 一番《いちばん》 [tính từ] です ・ どれが 一番《いちばん》 〜ですか",
    useVi: "\"~ nhất\": khi so từ 3 món trở lên, món đứng đầu đi với が + 一番 + tính từ. Hỏi 'cái nào ~ nhất?' bằng どれが一番〜ですか — どれ đã học ở Bài 2, bài này dùng vào việc chọn đồ.",
    examples: [
      { jp: "この ジャケットが 一番《いちばん》 安《やす》いです。", vi: "Áo khoác này rẻ nhất." },
      { jp: "どれが 一番《いちばん》 軽《かる》いですか。", vi: "Cái nào nhẹ nhất?" },
      { jp: "赤《あか》い Tシャツが 一番《いちばん》 好《す》きです。", vi: "Tôi thích áo phông đỏ nhất." },
    ],
    dialogueJp: "この ジャケットが 一番《いちばん》 安《やす》いです。",
    dialogueVi: "Áo khoác này rẻ nhất. (Hội thoại 3)",
  },
  {
    id: "l6g-temiru",
    title: "〜て みます / 〜て みたいです",
    formula: "Động từ thể て + みます ・ thể て + みたいです",
    useVi: "\"Thử làm ~\": mặc thử, đi thử, đội thử trước khi quyết định mua. みます = sẽ thử (quyết định chắc chắn), みたいです = muốn thử (ý muốn, đi cùng 〜たいです của Bài 4). Ở cửa hàng quần áo, đây là mẫu dùng nhiều nhất: 着てみます.",
    examples: [
      { jp: "この Tシャツを 着《き》て みます。", vi: "Tôi mặc thử áo phông này." },
      { jp: "靴《くつ》を はいて みたいです。", vi: "Tôi muốn đi thử giày." },
      { jp: "帽子《ぼうし》を かぶって みてください。", vi: "Bạn đội thử mũ xem." },
    ],
    dialogueJp: "じゃあ、着《き》て みます。",
    dialogueVi: "Vậy tôi mặc thử xem. (Hội thoại 2)",
  },
  {
    id: "l6g-temoii",
    title: "〜てもいいですか (xin phép thử đồ, ôn Bài 3)",
    formula: "Động từ thể て + もいいですか → いいですよ / どうぞ",
    useVi: "Mẫu xin phép đã học ở Bài 3 (hỏi đường, chụp ảnh), dùng lại đúng việc ở cửa hàng: xin mặc thử đồ trước khi vào 試着室. Đây là ôn xoắn ốc có chủ đích — cùng một mẫu, bối cảnh mới là mua sắm.",
    examples: [
      { jp: "試着《しちゃく》してもいいですか。", vi: "Tôi mặc thử có được không?" },
      { jp: "この 靴《くつ》を はいてもいいですか。", vi: "Tôi đi thử đôi giày này có được không?" },
      { jp: "写真《しゃしん》を 撮《と》ってもいいですか。", vi: "Tôi chụp ảnh có được không? (ôn Bài 3)" },
    ],
    dialogueJp: "すみません、試着《しちゃく》してもいいですか。",
    dialogueVi: "Xin lỗi, tôi mặc thử có được không? (Hội thoại 2)",
  },
  {
    id: "l6g-kute",
    title: "Nối tính từ: 〜くて / 〜で (ôn Bài 4)",
    formula: "Tính từ い bỏ い + くて ・ Tính từ な / danh từ + で",
    useVi: "Nối 2 nhận xét về cùng một món đồ trong 1 câu: 'rẻ mà đẹp', 'nhẹ mà bền' — mẫu đã học ở Bài 4 （部屋は広くて、明るいです), bài này dùng để nhận xét quần áo khi chọn mua. Tính từ い: 安い → 安くて; tính từ な: きれい → きれいで.",
    examples: [
      { jp: "この Tシャツは 安《やす》くて、色《いろ》が いいです。", vi: "Áo phông này rẻ mà màu đẹp." },
      { jp: "この 鞄《かばん》は 軽《かる》くて、大《おお》きいです。", vi: "Cái túi này nhẹ mà to." },
      { jp: "ジャケットは 半額《はんがく》で、安《やす》いです。", vi: "Áo khoác đang nửa giá nên rẻ." },
    ],
    dialogueJp: "安《やす》くて、いいですね。",
    dialogueVi: "Rẻ mà tốt nhỉ. (Hội thoại 1)",
  },
  {
    id: "l6g-motto",
    title: "もっと 〜のは ありますか (hỏi mẫu khác)",
    formula: "もっと [tính từ] のは ありますか ・ [Màu / cỡ khác] のは ありますか",
    useVi: "\"Có cái ~ hơn / cái khác không?\": khi món đang xem chưa vừa ý (chật, đắt, không thích màu), hỏi nhân viên mẫu khác bằng のは — の thay cho món đồ đã nói. もっと = 'hơn nữa': もっと大きいのは = cái to hơn.",
    examples: [
      { jp: "もっと 大《おお》きいのは ありますか。", vi: "Có cái to hơn không ạ?" },
      { jp: "青《あお》いのは ありますか。", vi: "Có cái màu xanh không ạ?" },
      { jp: "もっと 安《やす》いのは ありますか。", vi: "Có cái rẻ hơn không ạ?" },
    ],
    dialogueJp: "もっと 大《おお》きいのは ありますか。",
    dialogueVi: "Có cái to hơn không ạ? (Hội thoại 4)",
  },
];

export const L6_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "Tシャツを 欲《ほ》しいです。",
    right: "Tシャツが 欲《ほ》しいです。",
    why: "欲しい là tính từ chỉ mong muốn giống 好き (Bài 5): thứ muốn có đi với が. を chỉ dùng khi đã mua thật: Tシャツを買います.",
  },
  {
    wrong: "ズボンを 着《き》ます。靴《くつ》を 着《き》ます。",
    right: "ズボンを はきます。靴《くつ》を はきます。",
    why: "着る chỉ cho đồ phần trên (áo). Đồ phần dưới — quần, váy, giày, tất — luôn dùng はく, dù tiếng Việt đều dịch là 'mặc / đi'.",
  },
  {
    wrong: "赤《あか》い 方《ほう》が 青《あお》い 方《ほう》が 安《やす》いです。",
    right: "青《あお》い 方《ほう》より、赤《あか》い 方《ほう》が 安《やす》いです。",
    why: "So sánh hơn cần đủ 2 vế khác nhau: mốc so sánh đi với より, phía 'hơn' đi với の方が. Hai vế cùng が là câu không thành so sánh.",
  },
  {
    wrong: "試着《しちゃく》します もいいですか。",
    right: "試着《しちゃく》してもいいですか。",
    why: "〜てもいいですか phải dùng thể て của động từ trước も: する → して. Thể ます (します) không đi trực tiếp với もいいですか.",
  },
];

export const L6_DIALOGUES: Dialogue[] = [
  {
    id: "l6d1",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Tìm áo phông đỏ, so sánh giá",
    scene: "Linh vào cửa hàng quần áo gần ga, tìm áo phông đỏ và so sánh với áo xanh.",
    prepWordIds: ["l6v-tshatsu", "l6v-akai", "l6v-aoi"],
    lines: [
      { who: "teacher", jp: "いらっしゃいませ。", vi: "Xin chào quý khách." },
      { who: "student", jp: "すみません、赤《あか》い Tシャツが 欲《ほ》しいです。ありますか。", vi: "Xin lỗi, tôi muốn áo phông đỏ. Cửa hàng có không ạ?" },
      { who: "teacher", jp: "ありますよ。赤《あか》いのは 千五百円《せんごひゃくえん》、青《あお》いのは 二千円《にせんえん》です。", vi: "Có chứ. Cái đỏ 1.500 yên, cái xanh 2.000 yên." },
      { who: "student", jp: "青《あお》い 方《ほう》より、赤《あか》い 方《ほう》が 安《やす》いですね。", vi: "Cái đỏ rẻ hơn cái xanh nhỉ." },
      { who: "teacher", jp: "はい、赤《あか》い 方《ほう》が 安《やす》いです。", vi: "Vâng, cái đỏ rẻ hơn." },
      { who: "student", jp: "安《やす》くて、いいですね。赤《あか》いのを ください。", vi: "Rẻ mà tốt nhỉ. Cho tôi cái đỏ." },
      { who: "teacher", jp: "ありがとうございます。サイズは？", vi: "Cảm ơn bạn. Cỡ nào ạ?" },
      { who: "student", jp: "Mサイズを ください。", vi: "Cho tôi cỡ M." },
    ],
  },
  {
    id: "l6d2",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Xin phép mặc thử áo",
    scene: "Linh xin phép mặc thử áo phông trong phòng thử đồ, nhưng cỡ M hơi chật.",
    prepWordIds: ["l6vb-shichakusuru", "l6v-shichakushitsu", "l6v-kitsui"],
    lines: [
      { who: "student", jp: "すみません、試着《しちゃく》してもいいですか。", vi: "Xin lỗi, tôi mặc thử có được không?" },
      { who: "teacher", jp: "はい、どうぞ。試着室《しちゃくしつ》は あそこです。", vi: "Vâng, mời bạn. Phòng thử đồ ở đằng kia." },
      { who: "student", jp: "じゃあ、着《き》て みます。", vi: "Vậy tôi mặc thử xem." },
      { who: "teacher", jp: "どうですか。", vi: "Thế nào ạ?" },
      { who: "student", jp: "ちょっと きついです。もっと 大《おお》きいのは ありますか。", vi: "Hơi chật ạ. Có cái to hơn không?" },
      { who: "teacher", jp: "Lサイズが あります。どうぞ。", vi: "Có cỡ L. Mời bạn." },
      { who: "student", jp: "Lサイズは ぴったりです。これに します。", vi: "Cỡ L vừa vặn. Tôi lấy cái này." },
    ],
  },
  {
    id: "l6d3",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Áo khoác giảm nửa giá",
    scene: "Đang có đợt sale, Linh hỏi áo khoác đang giảm nửa giá và quyết định mua.",
    prepWordIds: ["l6v-jaketto", "l6v-hangaku", "l6v-seeru"],
    lines: [
      { who: "student", jp: "すみません、この ジャケットは いくらですか。", vi: "Xin lỗi, áo khoác này bao nhiêu tiền?" },
      { who: "teacher", jp: "六千円《ろくせんえん》ですが、今日《きょう》は セールで 半額《はんがく》です。三千円《さんぜんえん》です。", vi: "Là 6.000 yên, nhưng hôm nay sale nửa giá. Còn 3.000 yên." },
      { who: "student", jp: "この 店《みせ》で 一番《いちばん》 安《やす》いですか。", vi: "Đây là cái rẻ nhất cửa hàng ạ?" },
      { who: "teacher", jp: "はい、この ジャケットが 一番《いちばん》 安《やす》いです。", vi: "Vâng, áo khoác này rẻ nhất." },
      { who: "student", jp: "試着《しちゃく》してもいいですか。", vi: "Tôi mặc thử có được không?" },
      { who: "teacher", jp: "どうぞ。鏡《かがみ》も あります。", vi: "Mời bạn. Cũng có gương đấy." },
      { who: "student", jp: "軽《かる》くて、いいです。これに します。", vi: "Nhẹ mà tốt. Tôi lấy cái này." },
      { who: "teacher", jp: "ありがとうございます。三千円《さんぜんえん》、税込《ぜいこ》みです。", vi: "Cảm ơn bạn. 3.000 yên, đã gồm thuế." },
    ],
  },
  {
    id: "l6d4",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Thử giày và đổi cỡ lớn hơn",
    scene: "Linh đi thử giày cỡ M, thấy chật nên xin đổi sang cỡ L.",
    prepWordIds: ["l6v-kutsu", "l6vb-haku", "l6v-saizu"],
    lines: [
      { who: "student", jp: "すみません、黒《くろ》い 靴《くつ》が 欲《ほ》しいです。", vi: "Xin lỗi, tôi muốn đôi giày đen." },
      { who: "teacher", jp: "五千円《ごせんえん》です。サイズは？", vi: "Là 5.000 yên. Cỡ nào ạ?" },
      { who: "student", jp: "Mサイズを はいて みたいです。", vi: "Tôi muốn đi thử cỡ M." },
      { who: "teacher", jp: "どうぞ、はいて みてください。", vi: "Mời bạn, đi thử xem." },
      { who: "student", jp: "ちょっと きついです。もっと 大《おお》きいのは ありますか。", vi: "Hơi chật ạ. Có cái to hơn không?" },
      { who: "teacher", jp: "Lサイズが あります。これを はいて みてください。", vi: "Có cỡ L. Bạn đi thử cái này xem." },
      { who: "student", jp: "Lサイズは ぴったりです。これに します。", vi: "Cỡ L vừa vặn. Tôi lấy đôi này." },
      { who: "teacher", jp: "ありがとうございます。五千円《ごせんえん》です。", vi: "Cảm ơn bạn. Là 5.000 yên." },
    ],
  },
  {
    id: "l6d5",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Chọn quà cho bạn cùng Hana",
    scene: "Linh và Hana chọn túi xách làm quà, so sánh túi nâu và đen, nhờ gói quà.",
    prepWordIds: ["l6v-kaban", "l6v-purezento", "l6vb-tsutsumu"],
    lines: [
      { who: "student", jp: "ハナさん、友達《ともだち》の プレゼントに 鞄《かばん》が 欲《ほ》しいです。", vi: "Hana, mình muốn mua túi xách làm quà cho bạn." },
      { who: "teacher", jp: "茶色《ちゃいろ》と 黒《くろ》いのが あります。どちらが いいですか。", vi: "Có màu nâu và đen. Cái nào tốt hơn?" },
      { who: "student", jp: "黒《くろ》いのより、茶色《ちゃいろ》の 方《ほう》が 軽《かる》いです。茶色《ちゃいろ》のが いいです。", vi: "Cái nâu nhẹ hơn cái đen. Cái nâu tốt hơn." },
      { who: "teacher", jp: "値段《ねだん》は 四千五百円《よんせんごひゃくえん》です。", vi: "Giá là 4.500 yên." },
      { who: "student", jp: "じゃあ、茶色《ちゃいろ》のに します。", vi: "Vậy mình lấy cái nâu." },
      { who: "teacher", jp: "プレゼントですから、包《つつ》んでくださいと 言《い》いましょう。", vi: "Vì là quà nên hãy nhờ gói lại nhé." },
      { who: "student", jp: "店員《てんいん》さん、包《つつ》んでください。お願《ねが》いします。", vi: "Bạn nhân viên ơi, gói giúp tôi với." },
      { who: "teacher", jp: "いいですね。きっと 好《す》きですよ。", vi: "Hay đấy. Chắc chắn bạn ấy sẽ thích." },
    ],
  },
  {
    id: "l6d6",
    studentName: "リン",
    partnerName: "店員さん",
    title: "Đổi giày chật, thanh toán áo và mũ",
    scene: "Hôm sau Linh mang hóa đơn quay lại đổi giày chật sang cỡ L, tiện mua áo phông đỏ và mũ.",
    prepWordIds: ["l6v-resiito", "l6vb-koukansuru", "l6v-boushi"],
    lines: [
      { who: "student", jp: "すみません、昨日《きのう》 買《か》った 靴《くつ》が きついです。交換《こうかん》してもいいですか。", vi: "Xin lỗi, đôi giày mua hôm qua chật ạ. Tôi đổi có được không?" },
      { who: "teacher", jp: "レシートは ありますか。", vi: "Bạn có hóa đơn không?" },
      { who: "student", jp: "はい、あります。Lサイズに 交換《こうかん》してください。", vi: "Có ạ. Đổi sang cỡ L giúp tôi." },
      { who: "teacher", jp: "はい、Lサイズに 交換《こうかん》します。", vi: "Vâng, tôi đổi sang cỡ L." },
      { who: "student", jp: "ありがとうございます。あと、赤《あか》い Tシャツと 帽子《ぼうし》も ください。", vi: "Cảm ơn bạn. À, cho tôi thêm áo phông đỏ và mũ nữa." },
      { who: "teacher", jp: "全部《ぜんぶ》で 三千五百円《さんぜんごひゃくえん》です。", vi: "Tất cả là 3.500 yên." },
      { who: "student", jp: "五千円《ごせんえん》で お願《ねが》いします。", vi: "Cho tôi trả bằng tờ 5.000 yên." },
      { who: "teacher", jp: "お釣《つ》りは 千五百円《せんごひゃくえん》です。ありがとうございます。", vi: "Tiền thừa là 1.500 yên. Cảm ơn bạn." },
    ],
  },
];

export const L6_LISTENING: ListeningItem[] = [
  {
    id: "l6l1",
    title: "Nghe 1 · Áo nào rẻ hơn",
    jp: "赤《あか》い Tシャツは 千五百円《せんごひゃくえん》です。青《あお》い Tシャツは 二千円《にせんえん》です。赤《あか》い 方《ほう》が 安《やす》いです。",
    vi: "Áo phông đỏ 1.500 yên. Áo phông xanh 2.000 yên. Cái đỏ rẻ hơn.",
    question: "Áo phông nào rẻ hơn?",
    options: ["Áo xanh", "Áo đỏ", "Bằng giá nhau"],
    answer: 1,
    explain: "赤い方が安いです — cái đỏ rẻ hơn (1.500 < 2.000, mẫu so sánh 〜より〜の方が).",
  },
  {
    id: "l6l2",
    title: "Nghe 2 · Áo khoác nửa giá",
    jp: "ジャケットは 六千円《ろくせんえん》です。今日《きょう》は セールで 半額《はんがく》ですから、三千円《さんぜんえん》です。",
    vi: "Áo khoác là 6.000 yên. Hôm nay sale nửa giá nên còn 3.000 yên.",
    question: "Hôm nay áo khoác giá bao nhiêu?",
    options: ["6.000 yên", "4.000 yên", "3.000 yên"],
    answer: 2,
    explain: "半額ですから三千円です — vì nửa giá nên còn 3.000 yên (6.000 ÷ 2).",
  },
  {
    id: "l6l3",
    title: "Nghe 3 · Giày chật",
    jp: "リンさんは Mサイズの 靴《くつ》を はいて みました。ちょっと きついです。Lサイズに しました。",
    vi: "Linh đã đi thử giày cỡ M. Hơi chật. Đã lấy cỡ L.",
    question: "Cuối cùng Linh lấy giày cỡ nào?",
    options: ["Cỡ M", "Cỡ L", "Không mua giày"],
    answer: 1,
    explain: "Mサイズはきついですから、Lサイズにしました — cỡ M chật nên lấy cỡ L.",
  },
  {
    id: "l6l4",
    title: "Nghe 4 · Tổng tiền và tiền thối",
    jp: "リンさんは 赤《あか》い Tシャツと 帽子《ぼうし》を 買《か》いました。全部《ぜんぶ》で 三千五百円《さんぜんごひゃくえん》です。五千円《ごせんえん》 払《はら》って、お釣《つ》りは 千五百円《せんごひゃくえん》でした。",
    vi: "Linh đã mua áo phông đỏ và mũ. Tất cả 3.500 yên. Trả 5.000 yên, tiền thối 1.500 yên.",
    question: "Tiền thối là bao nhiêu?",
    options: ["1.500 yên", "2.000 yên", "3.500 yên"],
    answer: 0,
    explain: "お釣りは千五百円でした — tiền thối 1.500 yên (5.000 − 3.500, ôn Bài 2).",
  },
  {
    id: "l6l5",
    title: "Nghe 5 · Món muốn mua",
    jp: "リンさんは 白《しろ》い シャツが 欲《ほ》しいです。高《たか》い 腕時計《うでどけい》は 欲《ほ》しくないです。",
    vi: "Linh muốn áo sơ mi trắng. Đồng hồ đắt thì không muốn.",
    question: "Linh muốn món gì?",
    options: ["Đồng hồ đắt", "Áo sơ mi trắng", "Áo khoác"],
    answer: 1,
    explain: "白いシャツが欲しいです — muốn áo sơ mi trắng (mẫu 〜が欲しいです).",
  },
  {
    id: "l6l6",
    title: "Nghe 6 · Túi nào nhẹ nhất",
    jp: "この 店《みせ》の 鞄《かばん》は 三《みっ》つ あります。茶色《ちゃいろ》の 鞄《かばん》が 一番《いちばん》 軽《かる》いです。",
    vi: "Túi của cửa hàng này có 3 cái. Túi nâu nhẹ nhất.",
    question: "Túi màu nào nhẹ nhất?",
    options: ["Màu đen", "Màu nâu", "Màu xanh"],
    answer: 1,
    explain: "茶色の鞄が一番軽いです — túi nâu nhẹ nhất (mẫu 〜が一番〜です).",
  },
  {
    id: "l6l7",
    title: "Nghe 7 · Xin phép thử đồ",
    jp: "お客《きゃく》さんは 店員《てんいん》に 聞《き》きました。「試着《しちゃく》してもいいですか。」店員《てんいん》は「どうぞ」と 言《い》いました。",
    vi: "Khách hỏi nhân viên: “Tôi mặc thử có được không?” Nhân viên nói: “Mời bạn.”",
    question: "Khách muốn làm gì?",
    options: ["Đổi hàng", "Mặc thử đồ", "Trả hàng"],
    answer: 1,
    explain: "試着してもいいですか — xin phép mặc thử đồ (mẫu 〜てもいいですか của Bài 3).",
  },
  {
    id: "l6l8",
    title: "Nghe 8 · Đổi hàng cần hóa đơn",
    jp: "靴《くつ》を 交換《こうかん》したいです。レシートが ありますから、店員《てんいん》は Lサイズに 交換《こうかん》しました。",
    vi: "Muốn đổi giày. Vì có hóa đơn nên nhân viên đã đổi sang cỡ L.",
    question: "Vì sao đổi được giày?",
    options: ["Vì đang sale", "Vì có hóa đơn", "Vì giày đắt"],
    answer: 1,
    explain: "レシートがありますから — vì có hóa đơn (lý do 〜から của Bài 4). Đổi hàng luôn cần hóa đơn.",
  },
];

export const L6_READING: ReadingData = {
  title: "Một buổi mua sắm của Linh",
  paragraphs: [
    "私《わたし》は リンです。今日《きょう》、駅《えき》の 近《ちか》くの 洋服《ようふく》の 店《みせ》へ 行《い》きました。今日《きょう》は セールです。赤《あか》い Tシャツが 欲《ほ》しいです。赤《あか》い Tシャツは 千五百円《せんごひゃくえん》、青《あお》い Tシャツは 二千円《にせんえん》です。赤《あか》い 方《ほう》が 安《やす》いです。",
    "試着室《しちゃくしつ》で Tシャツを 着《き》て みました。Mサイズは ちょっと きついです。Lサイズは ぴったりでした。ジャケットも 見《み》ました。六千円《ろくせんえん》ですが、半額《はんがく》で 三千円《さんぜんえん》です。この 店《みせ》で 一番《いちばん》 安《やす》いです。",
    "私《わたし》は 赤《あか》い Tシャツと 帽子《ぼうし》を 買《か》いました。全部《ぜんぶ》で 三千五百円《さんぜんごひゃくえん》でした。五千円《ごせんえん》を 払《はら》って、お釣《つ》りは 千五百円《せんごひゃくえん》でした。安《やす》くて、いい 買《か》い物《もの》でした。",
  ],
  questions: [
    {
      q: "赤《あか》い Tシャツと 青《あお》い Tシャツ、どちらが 安《やす》いですか。",
      options: ["青《あお》い Tシャツ", "赤《あか》い Tシャツ", "同《おな》じ 値段《ねだん》"],
      answer: 1,
      explain: "Đoạn 1: 赤いTシャツは千五百円、青いTシャツは二千円、赤い方が安いです — áo đỏ 1.500 rẻ hơn áo xanh 2.000.",
    },
    {
      q: "リンさんは Tシャツの どの サイズに しましたか。",
      options: ["Mサイズ", "Lサイズ", "Sサイズ"],
      answer: 1,
      explain: "Đoạn 2: Mサイズはきついです。Lサイズはぴったりでした — cỡ M chật, cỡ L vừa vặn.",
    },
    {
      q: "お釣《つ》りは いくらでしたか。",
      options: ["千五百円《せんごひゃくえん》", "三千五百円《さんぜんごひゃくえん》", "五千円《ごせんえん》"],
      answer: 0,
      explain: "Đoạn 3: 全部で三千五百円、五千円を払って、お釣りは千五百円でした — tổng 3.500, trả 5.000, thối lại 1.500.",
    },
  ],
};

export const L6_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「値段」の意味は？", options: ["kích cỡ", "giá tiền", "màu sắc", "hóa đơn"], answer: 1, explain: "値段 (ねだん) = giá tiền. Kích cỡ là サイズ, hóa đơn là レシート." },
  { type: "Chọn kanji theo cách đọc", q: "「ちゃいろ」はどれですか。", options: ["黄色", "茶色", "緑色", "白色"], answer: 1, explain: "ちゃいろ = 茶色 = màu nâu. 黄色 là vàng, 白色 là trắng." },
  { type: "Điền vào câu", q: "白《しろ》い シャツ ＿＿ 欲《ほ》しいです。", options: ["を", "が", "に", "へ"], answer: 1, explain: "Thứ muốn có đi với が: シャツが欲しいです. Giống 〜が好きです ở Bài 5." },
  { type: "Chọn nghĩa", q: "「きつい」の意味は？", options: ["rộng", "vừa vặn", "chật", "nhẹ"], answer: 2, explain: "きつい = chật / bó. Rộng là ゆるい, vừa vặn là ぴったり." },
  { type: "Điền vào câu", q: "ズボンと 靴《くつ》は ＿＿ を使います。(động từ mặc / đi đồ phần dưới)", options: ["着る", "はく", "かぶる", "かける"], answer: 1, explain: "Đồ phần dưới (quần, giày) dùng はく. 着る chỉ cho áo phần trên, かぶる cho mũ, かける cho kính." },
  { type: "Chọn cách đọc", q: "「半額」の読み方は？", options: ["はんかく", "はんがく", "なかねだん", "わりびき"], answer: 1, explain: "半額 đọc là はんがく = nửa giá. 6.000 yên nửa giá còn 3.000 yên." },
  { type: "Điền vào câu", q: "青《あお》い 方《ほう》 ＿＿、赤《あか》い 方《ほう》が 安《やす》いです。", options: ["が", "より", "に", "を"], answer: 1, explain: "So sánh hơn: mốc so sánh đi với より — 青い方より、赤い方が安いです." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi xin mặc thử?", options: ["試着しますもいいですか", "試着してもいいですか", "試着するもいいですか", "試着してはいいですか"], answer: 1, explain: "〜てもいいですか dùng thể て: する → して → 試着してもいいですか." },
  { type: "Chọn nghĩa", q: "「一番安い」の意味は？", options: ["hơi rẻ", "rẻ hơn", "rẻ nhất", "không rẻ"], answer: 2, explain: "一番 + tính từ = '~ nhất': 一番安い = rẻ nhất." },
  { type: "Điền vào câu", q: "この 靴《くつ》は きついです。もっと ＿＿ のは ありますか。", options: ["高い", "大きい", "新しい", "重い"], answer: 1, explain: "Giày chật thì hỏi cỡ to hơn: もっと大きいのはありますか." },
];

export const LESSON6: LessonContent = {
  id: "l6",
  no: 6,
  jpKicker: "買《か》い物《もの》",
  titleVi: "Mua sắm",
  headerBlurb:
    "Bài 6 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–5 để ôn lại (ôn xoắn ốc) — hỏi giá và thanh toán của Bài 2, 〜てもいいですか của Bài 3, nối tính từ của Bài 4, 〜にします của Bài 5 đều quay lại trong cửa hàng quần áo.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của chuyện mua sắm: quần áo, giày dép & phụ kiện, màu sắc, kích cỡ & cảm nhận khi mặc, giá cả & đổi trả. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay trong cửa hàng. Trọng tâm là phân biệt 着る (mặc phần trên) với はく (mặc / đi phần dưới) và chuỗi thử đồ 試着する → 脱ぐ → 交換する.",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là nói được món mình muốn, so sánh giá, xin mặc thử và đổi hàng.",
  numbersTitle: "Giá quần áo – kích cỡ S / M / L – mức giảm giá",
  numbersSub:
    "Đọc giá quần áo bằng 〜円 (1.500 yên là せんごひゃくえん), nói kích cỡ S / M / L, và hiểu mức giảm giá: 半額 là nửa giá, 二割引 là giảm 20%.",
  numberTables: [
    {
      title: "Giá đồ ở cửa hàng (〜円)",
      rows: [
        { label: "Áo phông đỏ · 1.500 yên", jp: "千五百円", reading: "せんごひゃくえん" },
        { label: "Mũ · 2.000 yên", jp: "二千円", reading: "にせんえん" },
        { label: "Áo phông xanh · 2.000 yên", jp: "二千円", reading: "にせんえん" },
        { label: "Áo sơ mi · 3.000 yên", jp: "三千円", reading: "さんぜんえん" },
        { label: "Quần dài · 4.000 yên", jp: "四千円", reading: "よんせんえん" },
        { label: "Túi xách · 4.500 yên", jp: "四千五百円", reading: "よんせんごひゃくえん" },
        { label: "Giày · 5.000 yên", jp: "五千円", reading: "ごせんえん" },
        { label: "Áo khoác · 6.000 yên", jp: "六千円", reading: "ろくせんえん" },
      ],
    },
    {
      title: "Kích cỡ (サイズ)",
      rows: [
        { label: "cỡ S (nhỏ)", jp: "Sサイズ", reading: "エスサイズ" },
        { label: "cỡ M (vừa)", jp: "Mサイズ", reading: "エムサイズ" },
        { label: "cỡ L (lớn)", jp: "Lサイズ", reading: "エルサイズ" },
        { label: "cỡ nào?", jp: "どのサイズ", reading: "どのサイズ" },
      ],
    },
    {
      title: "Mức giảm giá (割引)",
      rows: [
        { label: "giảm 10%", jp: "一割引", reading: "いちわりびき" },
        { label: "giảm 20%", jp: "二割引", reading: "にわりびき" },
        { label: "giảm 30%", jp: "三割引", reading: "さんわりびき" },
        { label: "nửa giá (giảm 50%)", jp: "半額", reading: "はんがく" },
        { label: "đã gồm thuế", jp: "税込み", reading: "ぜいこみ" },
      ],
    },
  ],
  cando: L6_CANDO,
  vocabGroups: L6_VOCAB_GROUPS,
  verbs: L6_VERBS,
  kanji: L6_KANJI,
  grammar: L6_GRAMMAR,
  mistakes: L6_MISTAKES,
  dialogues: L6_DIALOGUES,
  listening: L6_LISTENING,
  reading: L6_READING,
  quiz: L6_QUIZ,
  allWords: buildAllWords(L6_VOCAB_GROUPS, L6_VERBS),
};

/* ================= BÀI 7 · 病院 (BỆNH VIỆN) =================
   Làm theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1–6
   (〜てください, 〜ないでください Bài 4, 〜てもいいですか Bài 3,
   〜から〜まで Bài 3, số đếm giờ giấc) trong hội thoại và bài đọc.
   Số liệu nhất quán cả bài: Linh sốt 38,5 độ từ hôm qua, đau họng,
   ho và đau đầu; bác sĩ Sato ở bệnh viện Sakura chẩn đoán có thể là
   cảm lạnh; thuốc uống 3 ngày, ngày 3 lần sau bữa ăn; sau 3 ngày
   không đỡ thì quay lại khám. */

export const L7_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l7-co-the",
    title: "Bộ phận cơ thể",
    items: [
      { id: "l7v-karada", jp: "体", reading: "からだ", vi: "cơ thể", ex: "体《からだ》が 痛《いた》いです。", exVi: "Cơ thể đau nhức." },
      { id: "l7v-atama", jp: "頭", reading: "あたま", vi: "đầu", ex: "頭《あたま》が 痛《いた》いです。", exVi: "Tôi đau đầu." },
      { id: "l7v-me", jp: "目", reading: "め", vi: "mắt", ex: "目《め》が 赤《あか》いです。", exVi: "Mắt đỏ." },
      { id: "l7v-mimi", jp: "耳", reading: "みみ", vi: "tai", ex: "耳《みみ》が 痛《いた》いです。", exVi: "Tôi đau tai." },
      { id: "l7v-hana", jp: "鼻", reading: "はな", vi: "mũi", ex: "鼻《はな》が かゆいです。", exVi: "Mũi ngứa." },
      { id: "l7v-kuchi", jp: "口", reading: "くち", vi: "miệng", ex: "口《くち》を 開《あ》けてください。", exVi: "Hãy há miệng ra." },
      { id: "l7v-ha", jp: "歯", reading: "は", vi: "răng", ex: "歯《は》が 痛《いた》いです。", exVi: "Tôi đau răng." },
      { id: "l7v-nodo", jp: "喉", reading: "のど", vi: "họng / cổ họng", ex: "喉《のど》が 痛《いた》いです。", exVi: "Tôi đau họng." },
      { id: "l7v-onaka", jp: "お腹", reading: "おなか", vi: "bụng", ex: "お腹《なか》が 痛《いた》いです。", exVi: "Tôi đau bụng." },
      { id: "l7v-ashi", jp: "足", reading: "あし", vi: "chân / bàn chân", ex: "足《あし》に 怪我《けが》を しました。", exVi: "Tôi bị thương ở chân." },
    ],
  },
  {
    id: "l7-trieu-chung",
    title: "Triệu chứng & bệnh",
    items: [
      { id: "l7v-netsu", jp: "熱", reading: "ねつ", vi: "sốt / nhiệt (cơ thể)", ex: "熱《ねつ》が あります。", exVi: "Tôi bị sốt." },
      { id: "l7v-seki", jp: "咳", reading: "せき", vi: "ho / cơn ho", ex: "咳《せき》が 出《で》ます。", exVi: "Tôi bị ho." },
      { id: "l7v-kaze", jp: "風邪", reading: "かぜ", vi: "cảm lạnh / cảm cúm nhẹ", ex: "風邪《かぜ》かもしれません。", exVi: "Có thể là cảm lạnh." },
      { id: "l7v-itai", jp: "痛い", reading: "いたい", vi: "đau", ex: "喉《のど》が 痛《いた》いです。", exVi: "Họng đau." },
      { id: "l7v-kayui", jp: "かゆい", reading: "かゆい", vi: "ngứa", ex: "目《め》が かゆいです。", exVi: "Mắt ngứa." },
      { id: "l7v-byouki", jp: "病気", reading: "びょうき", vi: "bệnh / ốm", ex: "病気《びょうき》ですから、休《やす》みます。", exVi: "Vì bị ốm nên tôi nghỉ." },
      { id: "l7v-kega", jp: "怪我", reading: "けが", vi: "vết thương / chấn thương", ex: "足《あし》に 怪我《けが》を しました。", exVi: "Tôi bị thương ở chân." },
      { id: "l7v-zutsuu", jp: "頭痛", reading: "ずつう", vi: "đau đầu (danh từ)", ex: "頭痛《ずつう》が あります。", exVi: "Tôi bị đau đầu." },
      { id: "l7v-hakike", jp: "吐き気", reading: "はきけ", vi: "buồn nôn", ex: "吐《は》き気《け》が あります。", exVi: "Tôi thấy buồn nôn." },
      { id: "l7v-memai", jp: "めまい", reading: "めまい", vi: "chóng mặt", ex: "めまいが します。", exVi: "Tôi bị chóng mặt." },
    ],
  },
  {
    id: "l7-benh-vien",
    title: "Ở bệnh viện & khám bệnh",
    items: [
      { id: "l7v-byouin", jp: "病院", reading: "びょういん", vi: "bệnh viện", ex: "さくら病院《びょういん》へ 行《い》きます。", exVi: "Tôi đi đến bệnh viện Sakura." },
      { id: "l7v-isha", jp: "医者", reading: "いしゃ", vi: "bác sĩ", ex: "医者《いしゃ》は 喉《のど》を 診《み》ます。", exVi: "Bác sĩ khám họng." },
      { id: "l7v-kangoshi", jp: "看護師", reading: "かんごし", vi: "y tá / điều dưỡng", ex: "看護師《かんごし》が 熱《ねつ》を 測《はか》ります。", exVi: "Y tá đo nhiệt độ." },
      { id: "l7v-uketsuke", jp: "受付", reading: "うけつけ", vi: "quầy tiếp nhận / lễ tân bệnh viện", ex: "受付《うけつけ》は 入口《いりぐち》の 近《ちか》くです。", exVi: "Quầy tiếp nhận ở gần lối vào." },
      { id: "l7v-shinsatsushitsu", jp: "診察室", reading: "しんさつしつ", vi: "phòng khám", ex: "診察室《しんさつしつ》は あそこです。", exVi: "Phòng khám ở đằng kia." },
      { id: "l7v-machiaishitsu", jp: "待合室", reading: "まちあいしつ", vi: "phòng chờ", ex: "待合室《まちあいしつ》で 待《ま》ちます。", exVi: "Tôi chờ ở phòng chờ." },
      { id: "l7v-yoyaku", jp: "予約", reading: "よやく", vi: "việc đặt hẹn (khám)", ex: "予約《よやく》を しました。", exVi: "Tôi đã đặt hẹn." },
      { id: "l7v-hokenshou", jp: "保険証", reading: "ほけんしょう", vi: "thẻ bảo hiểm y tế", ex: "保険証《ほけんしょう》を ください。", exVi: "Cho tôi xem thẻ bảo hiểm." },
      { id: "l7v-shinsatsuken", jp: "診察券", reading: "しんさつけん", vi: "thẻ khám bệnh", ex: "診察券《しんさつけん》を 出《だ》してください。", exVi: "Hãy xuất trình thẻ khám bệnh." },
      { id: "l7v-yakkyoku", jp: "薬局", reading: "やっきょく", vi: "nhà thuốc", ex: "薬局《やっきょく》で 薬《くすり》を もらいます。", exVi: "Tôi nhận thuốc ở nhà thuốc." },
    ],
  },
  {
    id: "l7-thuoc",
    title: "Thuốc & điều trị",
    items: [
      { id: "l7v-kusuri", jp: "薬", reading: "くすり", vi: "thuốc", ex: "薬《くすり》を 飲《の》みます。", exVi: "Tôi uống thuốc." },
      { id: "l7v-chuusha", jp: "注射", reading: "ちゅうしゃ", vi: "tiêm / mũi tiêm", ex: "注射《ちゅうしゃ》を します。", exVi: "Tôi tiêm." },
      { id: "l7v-shohousen", jp: "処方箋", reading: "しょほうせん", vi: "đơn thuốc", ex: "処方箋《しょほうせん》を 薬局《やっきょく》へ 持《も》って 行《い》きます。", exVi: "Tôi mang đơn thuốc đến nhà thuốc." },
      { id: "l7v-taionkei", jp: "体温計", reading: "たいおんけい", vi: "nhiệt kế", ex: "体温計《たいおんけい》で 熱《ねつ》を 測《はか》ります。", exVi: "Tôi đo nhiệt độ bằng nhiệt kế." },
      { id: "l7v-masuku", jp: "マスク", reading: "マスク", vi: "khẩu trang", ex: "病院《びょういん》で マスクを してください。", exVi: "Hãy đeo khẩu trang ở bệnh viện." },
      { id: "l7v-houtai", jp: "包帯", reading: "ほうたい", vi: "băng gạc", ex: "怪我《けが》に 包帯《ほうたい》を します。", exVi: "Tôi băng gạc vào vết thương." },
      { id: "l7v-bansoukou", jp: "絆創膏", reading: "ばんそうこう", vi: "băng cá nhân", ex: "絆創膏《ばんそうこう》を ください。", exVi: "Cho tôi băng cá nhân." },
      { id: "l7v-kensa", jp: "検査", reading: "けんさ", vi: "xét nghiệm / kiểm tra y tế", ex: "検査《けんさ》を します。", exVi: "Tôi làm xét nghiệm." },
      { id: "l7v-shujutsu", jp: "手術", reading: "しゅじゅつ", vi: "phẫu thuật", ex: "手術《しゅじゅつ》は しません。", exVi: "Không cần phẫu thuật." },
      { id: "l7v-nyuuin", jp: "入院", reading: "にゅういん", vi: "nhập viện / nằm viện", ex: "入院《にゅういん》は しません。", exVi: "Không cần nhập viện." },
    ],
  },
  {
    id: "l7-dan-do",
    title: "Dặn dò & sinh hoạt khi ốm",
    items: [
      { id: "l7v-ansei", jp: "安静", reading: "あんせい", vi: "nghỉ ngơi tĩnh dưỡng (nằm yên, không gắng sức)", ex: "安静《あんせい》に してください。", exVi: "Hãy nghỉ ngơi tĩnh dưỡng." },
      { id: "l7v-muri", jp: "無理", reading: "むり", vi: "quá sức / cố quá", ex: "無理《むり》を しないでください。", exVi: "Đừng cố quá sức." },
      { id: "l7v-suibun", jp: "水分", reading: "すいぶん", vi: "nước / chất lỏng (cho cơ thể)", ex: "水分《すいぶん》を 飲《の》んでください。", exVi: "Hãy uống nước (bổ sung chất lỏng)." },
      { id: "l7v-shokuyoku", jp: "食欲", reading: "しょくよく", vi: "cảm giác thèm ăn", ex: "食欲《しょくよく》が ありません。", exVi: "Tôi không thấy thèm ăn." },
      { id: "l7v-suimin", jp: "睡眠", reading: "すいみん", vi: "giấc ngủ", ex: "睡眠《すいみん》は 大切《たいせつ》です。", exVi: "Giấc ngủ rất quan trọng." },
      { id: "l7v-ofuro", jp: "お風呂", reading: "おふろ", vi: "bồn tắm / việc tắm bồn", ex: "お風呂《ふろ》に 入《はい》ってもいいですか。", exVi: "Tôi tắm bồn có được không?" },
      { id: "l7v-shawaa", jp: "シャワー", reading: "シャワー", vi: "vòi sen / tắm sen", ex: "シャワーは いいですよ。", exVi: "Tắm sen thì được." },
      { id: "l7v-undou", jp: "運動", reading: "うんどう", vi: "vận động / tập thể dục", ex: "運動《うんどう》を しないでください。", exVi: "Đừng vận động (tập thể dục)." },
      { id: "l7v-gaishutsu", jp: "外出", reading: "がいしゅつ", vi: "việc ra ngoài", ex: "外出《がいしゅつ》は しない 方《ほう》が いいです。", exVi: "Không nên ra ngoài." },
      { id: "l7v-odaijini", jp: "お大事に", reading: "おだいじに", vi: "chúc mau khỏe (câu nói khi chia tay người ốm)", ex: "お大事《だいじ》に。", exVi: "Chúc bạn mau khỏe nhé." },
    ],
  },
];

export const L7_VERBS: VerbItem[] = [
  { id: "l7vb-kakaru", jp: "かかる", reading: "かかる", group: "I", particle: "[Bệnh] に かかる / 医者 に かかる", structure: "[Bệnh] に かかります ・ [Bác sĩ] に かかります", masu: "かかります", te: "かかって", usage: "Hai cách dùng phải nhớ: mắc bệnh thì bệnh đi với に (風邪にかかる = bị cảm lạnh), đi khám thì bác sĩ đi với に (医者にかかる = được bác sĩ khám). Không dùng を với かかる. Thể て là かかって.", vi: "mắc (bệnh) / được (bác sĩ) khám", ex: "風邪《かぜ》に かかりました。", exVi: "Tôi đã bị cảm lạnh." },
  { id: "l7vb-miru", jp: "診る", reading: "みる", group: "II", particle: "〜を 診る", structure: "[Bác sĩ] は [Bệnh nhân / bộ phận] を 診ます", masu: "診ます", te: "診て", usage: "Đọc giống 見る (nhìn / xem) của Bài 1 nhưng chữ khác và nghĩa chuyên môn: bác sĩ khám cho bệnh nhân. Bệnh nhân / bộ phận được khám đi với を: 喉を診ます. Nhóm II bỏ る: みる → みます / みて. Nhờ khám: 診てください.", vi: "khám bệnh (bác sĩ khám)", ex: "医者《いしゃ》は 喉《のど》を 診《み》ます。", exVi: "Bác sĩ khám họng." },
  { id: "l7vb-hakaru", jp: "測る", reading: "はかる", group: "I", particle: "〜を 測る", structure: "[Nhiệt độ] を [Nhiệt kế] で 測ります", masu: "測ります", te: "測って", usage: "Đo nhiệt độ, cân nặng: thứ được đo đi với を, dụng cụ đo đi với で (giống ペンで書く của Bài 1). Nhóm I đuôi る: はかる → はかります, thể て là はかって.", vi: "đo (nhiệt độ, cân nặng)", ex: "体温計《たいおんけい》で 熱《ねつ》を 測《はか》ります。", exVi: "Tôi đo nhiệt độ bằng nhiệt kế." },
  { id: "l7vb-naoru", jp: "治る", reading: "なおる", group: "I", particle: "[Bệnh / vết thương] が 治る", structure: "[Bệnh] が 治ります", masu: "治ります", te: "治って", usage: "Bệnh tự khỏi — bệnh / vết thương là chủ ngữ đi với が, không có người 'chữa' trong câu: 風邪が治ります. Đây là tự động từ; đừng nói 私を治ります. Nhóm I đuôi る: なおる → なおります / なおって.", vi: "khỏi (bệnh tự khỏi)", ex: "風邪《かぜ》は 三日《みっか》で 治《なお》ります。", exVi: "Cảm lạnh sẽ khỏi trong 3 ngày." },
  { id: "l7vb-yasumu", jp: "休む", reading: "やすむ", group: "I", particle: "[Trường / việc] を 休む", structure: "[Trường / công việc] を 休みます", masu: "休みます", te: "休んで", usage: "Nghỉ học / nghỉ làm vì ốm: nơi nghỉ đi với を (学校を休みます). Cũng dùng một mình: 今日は休みます = hôm nay tôi nghỉ. Nhóm I đuôi む giống 読む・飲む: やすむ → やすみます, thể て là やすんで.", vi: "nghỉ (học, làm) / nghỉ ngơi", ex: "今日《きょう》は 学校《がっこう》を 休《やす》みます。", exVi: "Hôm nay tôi nghỉ học." },
  { id: "l7vb-kiku", jp: "効く", reading: "きく", group: "I", particle: "[Thuốc] が [Triệu chứng] に 効く", structure: "[Thuốc] が [Đau / ho] に 効きます", masu: "効きます", te: "効いて", usage: "Thuốc có tác dụng với triệu chứng nào: thuốc đi với が, triệu chứng đi với に — この薬は咳に効きます. Chữ Hán 効 khác 聞く (nghe / hỏi) của Bài 1 dù cùng đọc きく; nghe ngữ cảnh và chữ Hán để phân biệt. Thể て là きいて.", vi: "có tác dụng (thuốc)", ex: "この 薬《くすり》は 咳《せき》に 効《き》きます。", exVi: "Thuốc này có tác dụng với cơn ho." },
  { id: "l7vb-chuushasuru", jp: "注射する", reading: "ちゅうしゃする", group: "III", particle: "〜を / 〜に 注射する", structure: "[Bệnh nhân] に 注射します", masu: "注射します", te: "注射して", usage: "Tiêm cho ai thì người đó đi với に. Nhóm III dạng 〜する: する → します / して. Câu ở bệnh viện hay gặp: 注射をしましょう (chúng ta tiêm nhé — mẫu 〜ましょう của Bài 1).", vi: "tiêm", ex: "看護師《かんごし》は 注射《ちゅうしゃ》を します。", exVi: "Y tá tiêm." },
  { id: "l7vb-kensasuru", jp: "検査する", reading: "けんさする", group: "III", particle: "〜を 検査する", structure: "[Máu / cơ thể] を 検査します", masu: "検査します", te: "検査して", usage: "Xét nghiệm, kiểm tra chuyên sâu hơn khám thường （診る): xét nghiệm máu, chụp kiểm tra. Thứ được xét nghiệm đi với を. Nhóm III: する → します / して.", vi: "xét nghiệm / kiểm tra y tế", ex: "検査《けんさ》を します。結果《けっか》は 明日《あした》です。", exVi: "Tôi làm xét nghiệm. Kết quả là ngày mai." },
  { id: "l7vb-nyuuinsuru", jp: "入院する", reading: "にゅういんする", group: "III", particle: "[Bệnh viện] に / へ 入院する", structure: "[Bệnh viện] に 入院します", masu: "入院します", te: "入院して", usage: "Nằm viện để điều trị: bệnh viện đến đi với に / へ (giống 入る của Bài 2 + 院 của 病院）. Nhóm III: する → します / して. Phủ định 入院しません = không cần nằm viện — câu bệnh nhân nào cũng mừng khi nghe.", vi: "nhập viện / nằm viện", ex: "入院《にゅういん》は しません。", exVi: "Không cần nhập viện." },
  { id: "l7vb-yoyakusuru", jp: "予約する", reading: "よやくする", group: "III", particle: "〜を 予約する", structure: "[Giờ khám] を [Bệnh viện] に 予約します", masu: "予約します", te: "予約して", usage: "Đặt hẹn khám trước: giờ / buổi khám đi với を, bệnh viện đặt hẹn đi với に — 病院に予約します. Nhóm III: する → します / して. Có 予約 thì không phải chờ lâu ở 待合室.", vi: "đặt hẹn (khám)", ex: "明日《あした》の 朝《あさ》、病院《びょういん》を 予約《よやく》します。", exVi: "Tôi đặt hẹn bệnh viện vào sáng mai." },
];

export const L7_KANJI: KanjiItem[] = [
  { char: "体", on: "タイ", kun: "からだ", vi: "cơ thể", compounds: [
    { jp: "体", reading: "からだ", vi: "cơ thể", inLesson: true },
    { jp: "体温計", reading: "たいおんけい", vi: "nhiệt kế", inLesson: true },
  ]},
  { char: "頭", on: "トウ", kun: "あたま", vi: "đầu", compounds: [
    { jp: "頭", reading: "あたま", vi: "đầu", inLesson: true },
    { jp: "頭痛", reading: "ずつう", vi: "đau đầu", inLesson: true },
  ]},
  { char: "目", on: "モク", kun: "め", vi: "mắt", compounds: [
    { jp: "目", reading: "め", vi: "mắt", inLesson: true },
  ]},
  { char: "耳", on: "ジ", kun: "みみ", vi: "tai", compounds: [
    { jp: "耳", reading: "みみ", vi: "tai", inLesson: true },
  ]},
  { char: "鼻", on: "ビ", kun: "はな", vi: "mũi", compounds: [
    { jp: "鼻", reading: "はな", vi: "mũi", inLesson: true },
  ]},
  { char: "口", on: "コウ", kun: "くち", vi: "miệng", compounds: [
    { jp: "口", reading: "くち", vi: "miệng", inLesson: true },
    { jp: "入口", reading: "いりぐち", vi: "lối vào (Bài 2)", inLesson: true },
    { jp: "出口", reading: "でぐち", vi: "lối ra (Bài 2)", inLesson: true },
  ]},
  { char: "歯", on: "シ", kun: "は", vi: "răng", compounds: [
    { jp: "歯", reading: "は", vi: "răng", inLesson: true },
  ]},
  { char: "痛", on: "ツウ", kun: "いた・い", vi: "đau", compounds: [
    { jp: "痛い", reading: "いたい", vi: "đau", inLesson: true },
    { jp: "頭痛", reading: "ずつう", vi: "đau đầu", inLesson: true },
  ]},
  { char: "熱", on: "ネツ", kun: "あつ・い", vi: "nhiệt / sốt", compounds: [
    { jp: "熱", reading: "ねつ", vi: "sốt", inLesson: true },
    { jp: "熱い", reading: "あつい", vi: "nóng (vật nóng)", inLesson: false },
  ]},
  { char: "病", on: "ビョウ", kun: "やま・い", vi: "bệnh", compounds: [
    { jp: "病院", reading: "びょういん", vi: "bệnh viện", inLesson: true },
    { jp: "病気", reading: "びょうき", vi: "bệnh / ốm", inLesson: true },
  ]},
  { char: "院", on: "イン", kun: "—", vi: "viện (cơ sở)", compounds: [
    { jp: "病院", reading: "びょういん", vi: "bệnh viện", inLesson: true },
    { jp: "入院", reading: "にゅういん", vi: "nhập viện", inLesson: true },
  ]},
  { char: "医", on: "イ", kun: "—", vi: "y / chữa bệnh", compounds: [
    { jp: "医者", reading: "いしゃ", vi: "bác sĩ", inLesson: true },
  ]},
  { char: "薬", on: "ヤク", kun: "くすり", vi: "thuốc", compounds: [
    { jp: "薬", reading: "くすり", vi: "thuốc", inLesson: true },
    { jp: "薬局", reading: "やっきょく", vi: "nhà thuốc", inLesson: true },
  ]},
  { char: "風", on: "フウ", kun: "かぜ", vi: "gió", compounds: [
    { jp: "風邪", reading: "かぜ", vi: "cảm lạnh", inLesson: true },
    { jp: "お風呂", reading: "おふろ", vi: "bồn tắm", inLesson: true },
  ]},
  { char: "検", on: "ケン", kun: "—", vi: "kiểm tra", compounds: [
    { jp: "検査", reading: "けんさ", vi: "xét nghiệm", inLesson: true },
  ]},
  { char: "査", on: "サ", kun: "—", vi: "điều tra / kiểm", compounds: [
    { jp: "検査", reading: "けんさ", vi: "xét nghiệm", inLesson: true },
  ]},
  { char: "注", on: "チュウ", kun: "そそ・ぐ", vi: "rót / chú ý", compounds: [
    { jp: "注射", reading: "ちゅうしゃ", vi: "tiêm", inLesson: true },
    { jp: "注文する", reading: "ちゅうもんする", vi: "gọi món (Bài 5)", inLesson: true },
  ]},
  { char: "射", on: "シャ", kun: "—", vi: "bắn / chiếu", compounds: [
    { jp: "注射", reading: "ちゅうしゃ", vi: "tiêm", inLesson: true },
  ]},
  { char: "入", on: "ニュウ", kun: "はい・る", vi: "vào", compounds: [
    { jp: "入院", reading: "にゅういん", vi: "nhập viện", inLesson: true },
    { jp: "入る", reading: "はいる", vi: "vào (Bài 2)", inLesson: true },
    { jp: "入れる", reading: "いれる", vi: "cho vào (Bài 5)", inLesson: true },
  ]},
  { char: "休", on: "キュウ", kun: "やす・む", vi: "nghỉ", compounds: [
    { jp: "休む", reading: "やすむ", vi: "nghỉ", inLesson: true },
    { jp: "休み", reading: "やすみ", vi: "ngày nghỉ / kỳ nghỉ", inLesson: false },
  ]},
];

export const L7_CANDO: { jp: string; vi: string }[] = [
  { jp: "「喉《のど》が 痛《いた》いです。熱《ねつ》が あります」と 症状《しょうじょう》が 言《い》えます。", vi: "Nói được triệu chứng của mình: đau ở đâu, sốt, ho, từ khi nào." },
  { jp: "受付《うけつけ》で 保険証《ほけんしょう》を 出《だ》して、予約《よやく》が できます。", vi: "Làm được thủ tục ở quầy tiếp nhận: xuất trình thẻ bảo hiểm, đặt hẹn khám." },
  { jp: "医者《いしゃ》の「薬《くすり》を 飲《の》んだ 方《ほう》が いいです」が 聞《き》き取《と》れます。", vi: "Nghe hiểu được lời khuyên và dặn dò của bác sĩ (nên làm gì, không nên làm gì)." },
  { jp: "薬《くすり》を 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》めます。", vi: "Đọc / nghe hiểu được cách uống thuốc: ngày mấy lần, trước hay sau bữa ăn, mấy ngày." },
  { jp: "「医者《いしゃ》は 休《やす》んだ 方《ほう》が いいと 言《い》いました」と 伝《つた》えられます。", vi: "Thuật lại được lời bác sĩ cho cô giáo / bạn bè để xin nghỉ học." },
];

export const L7_GRAMMAR: GrammarItem[] = [
  {
    id: "l7g-shoujou",
    title: "Nói triệu chứng: 〜が 痛いです ・ 〜が あります ・ 〜が 出ます",
    formula: "[Bộ phận] が 痛《いた》いです ・ 熱《ねつ》が あります ・ 咳《せき》が 出《で》ます",
    useVi: "Ba cách nói triệu chứng ở bệnh viện: đau ở đâu thì bộ phận đi với が + 痛いです; 'bị sốt' nói là 熱があります (có sốt) — không nói 熱いです; ho / chảy nước mũi dùng 出ます: 咳が出ます. Kèm 〜から để nói từ khi nào: 昨日から喉が痛いです.",
    examples: [
      { jp: "喉《のど》が 痛《いた》いです。", vi: "Tôi đau họng." },
      { jp: "熱《ねつ》が あります。三十八度五分《さんじゅうはちどごぶ》です。", vi: "Tôi bị sốt. 38,5 độ." },
      { jp: "咳《せき》が 出《で》ます。頭《あたま》も 痛《いた》いです。", vi: "Tôi bị ho. Đầu cũng đau." },
    ],
    dialogueJp: "昨日《きのう》から 喉《のど》が 痛《いた》いです。熱《ねつ》も あります。",
    dialogueVi: "Từ hôm qua em đã đau họng ạ. Cũng bị sốt nữa. (Hội thoại 3)",
  },
  {
    id: "l7g-hougaii",
    title: "Lời khuyên: 〜た方がいいです / 〜ない方がいいです",
    formula: "Động từ thể た + 方《ほう》が いいです ・ Động từ thể ない + 方《ほう》が いいです",
    useVi: "\"Nên / không nên làm ~\": đây là mẫu bác sĩ dùng nhiều nhất khi dặn dò. Thể た: 飲む → 飲んだ方がいいです (nên uống). Thể ない: 運動する → 運動しない方がいいです (không nên vận động). Mạnh và rõ hơn 〜てください — là lời khuyên vì lợi ích của người nghe.",
    examples: [
      { jp: "薬《くすり》を 飲《の》んだ 方《ほう》が いいです。", vi: "Bạn nên uống thuốc." },
      { jp: "今日《きょう》は 休《やす》んだ 方《ほう》が いいです。", vi: "Hôm nay bạn nên nghỉ." },
      { jp: "運動《うんどう》を しない 方《ほう》が いいです。", vi: "Bạn không nên vận động." },
    ],
    dialogueJp: "薬《くすり》を 飲《の》んだ 方《ほう》が いいです。運動《うんどう》は しない 方《ほう》が いいです。",
    dialogueVi: "Bạn nên uống thuốc. Vận động thì không nên. (Hội thoại 4)",
  },
  {
    id: "l7g-kamoshiremasen",
    title: "Phỏng đoán: 〜かもしれません",
    formula: "[Câu thường] + かもしれません ・ [Danh từ] かもしれません",
    useVi: "\"Có thể là ~ / có lẽ ~\": bác sĩ chưa chắc chắn 100% khi chẩn đoán ban đầu nên nói 風邪かもしれません (có thể là cảm lạnh). Trước かもしれません là thể thường ngắn: danh từ / tính từ な bỏ です — 病気かもしれません, không nói 病気ですかもしれません.",
    examples: [
      { jp: "風邪《かぜ》かもしれません。", vi: "Có thể là cảm lạnh." },
      { jp: "熱《ねつ》は 明日《あした》 下《さ》がるかもしれません。", vi: "Sốt có thể sẽ hạ vào ngày mai." },
      { jp: "検査《けんさ》が 必要《ひつよう》かもしれません。", vi: "Có thể cần xét nghiệm." },
    ],
    dialogueJp: "風邪《かぜ》かもしれません。入院《にゅういん》は しません。",
    dialogueVi: "Có thể là cảm lạnh. Không cần nhập viện đâu. (Hội thoại 3)",
  },
  {
    id: "l7g-to-iimashita",
    title: "Thuật lại lời nói: 〜と 言いました",
    formula: "「[Nguyên văn]」と 言《い》いました ・ [Thể thường] と 言《い》いました",
    useVi: "Thuật lại lời người khác — ở bài này là thuật lại lời bác sĩ cho cô giáo để xin nghỉ: 医者は休んだ方がいいと言いました. Động từ 言う đã học ở Bài 2 với trích nguyên văn 「…」と; bài này nâng lên trích gián tiếp bằng thể thường + と言いました.",
    examples: [
      { jp: "医者《いしゃ》は「休《やす》んでください」と 言《い》いました。", vi: "Bác sĩ nói: “Hãy nghỉ ngơi.”" },
      { jp: "医者《いしゃ》は 薬《くすり》を 飲《の》んだ 方《ほう》が いいと 言《い》いました。", vi: "Bác sĩ nói là nên uống thuốc." },
      { jp: "看護師《かんごし》は 熱《ねつ》は 三十八度五分《さんじゅうはちどごぶ》だと 言《い》いました。", vi: "Y tá nói nhiệt độ là 38,5 độ." },
    ],
    dialogueJp: "医者《いしゃ》は 三日《みっか》 休《やす》んだ 方《ほう》が いいと 言《い》いました。",
    dialogueVi: "Bác sĩ nói là em nên nghỉ 3 ngày ạ. (Hội thoại 6)",
  },
  {
    id: "l7g-kusuri",
    title: "Cách uống thuốc: 1日〜回、食後に",
    formula: "一日《いちにち》 [số] 回《かい》 ・ 食後《しょくご》 / 食前《しょくぜん》 ・ [số] 日分《にちぶん》",
    useVi: "Đọc hướng dẫn dùng thuốc: 1日3回 = ngày 3 lần, 食後 = sau bữa ăn, 食前 = trước bữa ăn, 三日分 = phần thuốc cho 3 ngày. Câu đầy đủ: 薬を1日3回、食後に飲みます. Đây là mẫu sẽ nghe ở mọi nhà thuốc ở Nhật.",
    examples: [
      { jp: "この 薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます。", vi: "Thuốc này uống ngày 3 lần, sau bữa ăn." },
      { jp: "三日分《さんにちぶん》の 薬《くすり》です。", vi: "Đây là thuốc cho 3 ngày." },
      { jp: "この 薬《くすり》は 咳《せき》に 効《き》きます。", vi: "Thuốc này có tác dụng với cơn ho." },
    ],
    dialogueJp: "この 薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》んでください。三日分《さんにちぶん》です。",
    dialogueVi: "Thuốc này uống ngày 3 lần, sau bữa ăn nhé. Là phần thuốc 3 ngày. (Hội thoại 5)",
  },
  {
    id: "l7g-naidekudasai",
    title: "〜ないでください (dặn đừng làm — ôn Bài 4)",
    formula: "Động từ thể ない + でください",
    useVi: "Mẫu cấm / dặn đừng làm đã học ở Bài 4 (nhà ở: 触らないでください), dùng lại đúng việc ở bệnh viện: bác sĩ dặn đừng cố, đừng vận động. Đây là ôn xoắn ốc có chủ đích — cùng một mẫu, bối cảnh mới là dặn dò y tế. Thể ない: する → しない, 飲む → 飲まない.",
    examples: [
      { jp: "無理《むり》を しないでください。", vi: "Đừng cố quá sức." },
      { jp: "運動《うんどう》を しないでください。", vi: "Đừng vận động." },
      { jp: "お酒《さけ》を 飲《の》まないでください。", vi: "Đừng uống rượu." },
    ],
    dialogueJp: "無理《むり》を しないでください。安静《あんせい》に してください。",
    dialogueVi: "Đừng cố quá sức. Hãy nghỉ ngơi tĩnh dưỡng. (Hội thoại 4)",
  },
  {
    id: "l7g-temoii",
    title: "〜てもいいですか (hỏi bác sĩ có được làm không — ôn Bài 3)",
    formula: "Động từ thể て + もいいですか → いいですよ / まだ 駄目《だめ》です",
    useVi: "Mẫu xin phép đã học ở Bài 3 (hỏi đường) và Bài 6 (thử đồ), dùng lại để hỏi bác sĩ: tắm bồn được không, ra ngoài được không. Trả lời đồng ý: いいですよ; chưa được: まだ駄目です / しない方がいいです. Ôn xoắn ốc: cùng một mẫu, bối cảnh mới là khám bệnh.",
    examples: [
      { jp: "お風呂《ふろ》に 入《はい》ってもいいですか。", vi: "Tôi tắm bồn có được không?" },
      { jp: "シャワーは いいですよ。", vi: "Tắm sen thì được." },
      { jp: "学校《がっこう》へ 行《い》ってもいいですか。", vi: "Tôi đi học có được không?" },
    ],
    dialogueJp: "お風呂《ふろ》に 入《はい》ってもいいですか。",
    dialogueVi: "Tôi tắm bồn có được không ạ? (Hội thoại 4)",
  },
];

export const L7_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "私《わたし》は 熱《ねつ》いです。",
    right: "私《わたし》は 熱《ねつ》が あります。",
    why: "「Bị sốt」 nói là 熱があります (có sốt). 熱い (あつい) chỉ dùng cho vật nóng như trà nóng, nước nóng — không dùng cho cơn sốt của người.",
  },
  {
    wrong: "喉《のど》を 痛《いた》いです。",
    right: "喉《のど》が 痛《いた》いです。",
    why: "痛い là tính từ chỉ cảm giác của chính mình: bộ phận đau là chủ ngữ đi với が. を chỉ dùng khi có hành động tác động lên bộ phận đó （喉を診る — bác sĩ khám họng).",
  },
  {
    wrong: "風邪《かぜ》ですかもしれません。",
    right: "風邪《かぜ》かもしれません。",
    why: "Trước かもしれません phải là thể thường ngắn: danh từ và tính từ な bỏ です. です + かもしれません là ghép hai đuôi lịch sự vào nhau, sai.",
  },
  {
    wrong: "薬《くすり》を 飲《の》みた 方《ほう》が いいです。",
    right: "薬《くすり》を 飲《の》んだ 方《ほう》が いいです。",
    why: "〜た方がいいです dùng thể た của động từ (quá khứ ngắn): 飲む → 飲んだ. 飲みた là đuôi của thể ます, không đứng trước 方がいいです được.",
  },
];

export const L7_DIALOGUES: Dialogue[] = [
  {
    id: "l7d1",
    studentName: "リン",
    partnerName: "受付の人",
    title: "Gọi điện đặt hẹn khám",
    scene: "Buổi sáng, Linh thấy sốt và đau họng nên gọi điện đến bệnh viện Sakura để đặt hẹn.",
    prepWordIds: ["l7v-yoyaku", "l7vb-yoyakusuru", "l7v-netsu"],
    lines: [
      { who: "teacher", jp: "はい、さくら病院《びょういん》です。", vi: "Vâng, bệnh viện Sakura đây ạ." },
      { who: "student", jp: "すみません、今日《きょう》 予約《よやく》を したいです。", vi: "Xin lỗi, hôm nay tôi muốn đặt hẹn khám." },
      { who: "teacher", jp: "どう しましたか。", vi: "Bạn bị làm sao vậy?" },
      { who: "student", jp: "熱《ねつ》が あります。喉《のど》も 痛《いた》いです。", vi: "Tôi bị sốt. Họng cũng đau." },
      { who: "teacher", jp: "そうですか。十時《じゅうじ》は どうですか。", vi: "Vậy à. 10 giờ có được không?" },
      { who: "student", jp: "はい、十時《じゅうじ》に お願《ねが》いします。", vi: "Vâng, cho tôi hẹn 10 giờ." },
      { who: "teacher", jp: "保険証《ほけんしょう》を 持《も》って 来《き》てください。", vi: "Hãy mang theo thẻ bảo hiểm nhé." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Tôi hiểu rồi. Cảm ơn bạn." },
    ],
  },
  {
    id: "l7d2",
    studentName: "リン",
    partnerName: "受付の人",
    title: "Ở quầy tiếp nhận",
    scene: "Linh đến bệnh viện, xuất trình thẻ bảo hiểm ở quầy tiếp nhận rồi ngồi chờ ở phòng chờ.",
    prepWordIds: ["l7v-uketsuke", "l7v-hokenshou", "l7v-machiaishitsu"],
    lines: [
      { who: "student", jp: "すみません、十時《じゅうじ》に 予約《よやく》を しました。リンです。", vi: "Xin lỗi, tôi đã đặt hẹn lúc 10 giờ. Tôi là Linh." },
      { who: "teacher", jp: "保険証《ほけんしょう》を ください。", vi: "Cho tôi xem thẻ bảo hiểm." },
      { who: "student", jp: "はい、どうぞ。", vi: "Vâng, đây ạ." },
      { who: "teacher", jp: "ありがとうございます。診察券《しんさつけん》です。", vi: "Cảm ơn bạn. Đây là thẻ khám bệnh." },
      { who: "teacher", jp: "待合室《まちあいしつ》で 待《ま》ってください。", vi: "Hãy chờ ở phòng chờ." },
      { who: "student", jp: "待合室《まちあいしつ》は どこですか。", vi: "Phòng chờ ở đâu ạ?" },
      { who: "teacher", jp: "あそこです。名前《なまえ》を 呼《よ》びます。", vi: "Ở đằng kia. Tôi sẽ gọi tên bạn." },
      { who: "student", jp: "分《わ》かります。お願《ねが》いします。", vi: "Tôi hiểu rồi. Nhờ bạn ạ." },
    ],
  },
  {
    id: "l7d3",
    studentName: "リン",
    partnerName: "佐藤先生",
    title: "Khám bệnh với bác sĩ Sato",
    scene: "Trong phòng khám, bác sĩ Sato hỏi triệu chứng, đo nhiệt độ và khám họng cho Linh.",
    prepWordIds: ["l7v-nodo", "l7vb-hakaru", "l7v-kaze"],
    lines: [
      { who: "teacher", jp: "どう しましたか。", vi: "Bạn bị làm sao vậy?" },
      { who: "student", jp: "昨日《きのう》から 喉《のど》が 痛《いた》いです。熱《ねつ》も あります。", vi: "Từ hôm qua em đã đau họng ạ. Cũng bị sốt nữa." },
      { who: "teacher", jp: "咳《せき》は？頭《あたま》は 痛《いた》いですか。", vi: "Ho thì sao? Đầu có đau không?" },
      { who: "student", jp: "咳《せき》が 出《で》ます。頭《あたま》も ちょっと 痛《いた》いです。", vi: "Em bị ho ạ. Đầu cũng hơi đau." },
      { who: "teacher", jp: "熱《ねつ》を 測《はか》りましょう。……三十八度五分《さんじゅうはちどごぶ》です。", vi: "Đo nhiệt độ nào. …38,5 độ." },
      { who: "teacher", jp: "口《くち》を 開《あ》けてください。喉《のど》を 診《み》ます。", vi: "Há miệng ra. Tôi khám họng." },
      { who: "student", jp: "はい。", vi: "Vâng ạ." },
      { who: "teacher", jp: "風邪《かぜ》かもしれません。入院《にゅういん》は しません。", vi: "Có thể là cảm lạnh. Không cần nhập viện đâu." },
      { who: "student", jp: "よかったです。ありがとうございます。", vi: "May quá. Em cảm ơn bác sĩ." },
    ],
  },
  {
    id: "l7d4",
    studentName: "リン",
    partnerName: "佐藤先生",
    title: "Bác sĩ dặn dò",
    scene: "Bác sĩ Sato dặn Linh cách nghỉ ngơi, những việc nên làm và không nên làm khi bị cảm.",
    prepWordIds: ["l7vb-yasumu", "l7v-ansei", "l7v-ofuro"],
    lines: [
      { who: "teacher", jp: "薬《くすり》を 飲《の》んだ 方《ほう》が いいです。運動《うんどう》は しない 方《ほう》が いいです。", vi: "Bạn nên uống thuốc. Vận động thì không nên." },
      { who: "teacher", jp: "無理《むり》を しないでください。安静《あんせい》に してください。", vi: "Đừng cố quá sức. Hãy nghỉ ngơi tĩnh dưỡng." },
      { who: "student", jp: "お風呂《ふろ》に 入《はい》ってもいいですか。", vi: "Tôi tắm bồn có được không ạ?" },
      { who: "teacher", jp: "お風呂《ふろ》は まだ 駄目《だめ》です。シャワーは いいですよ。", vi: "Tắm bồn thì chưa được. Tắm sen thì được." },
      { who: "teacher", jp: "水分《すいぶん》を たくさん 飲《の》んでください。よく 寝《ね》てください。", vi: "Hãy uống nhiều nước. Ngủ cho tốt nhé." },
      { who: "student", jp: "学校《がっこう》は 休《やす》んだ 方《ほう》が いいですか。", vi: "Em có nên nghỉ học không ạ?" },
      { who: "teacher", jp: "はい、三日《みっか》 休《やす》んだ 方《ほう》が いいです。", vi: "Ừ, nên nghỉ 3 ngày." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Em hiểu rồi. Em cảm ơn bác sĩ." },
    ],
  },
  {
    id: "l7d5",
    studentName: "リン",
    partnerName: "薬剤師さん",
    title: "Nhận thuốc ở nhà thuốc",
    scene: "Linh mang đơn thuốc đến nhà thuốc, dược sĩ giải thích cách uống thuốc.",
    prepWordIds: ["l7v-shohousen", "l7v-kusuri", "l7vb-kiku"],
    lines: [
      { who: "student", jp: "すみません、処方箋《しょほうせん》です。お願《ねが》いします。", vi: "Xin lỗi, đây là đơn thuốc ạ. Nhờ bạn." },
      { who: "teacher", jp: "はい、少々《しょうしょう》 お待《ま》ちください。", vi: "Vâng, xin chờ một chút." },
      { who: "teacher", jp: "お薬《くすり》です。この 薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》んでください。三日分《さんにちぶん》です。", vi: "Thuốc của bạn đây. Thuốc này uống ngày 3 lần, sau bữa ăn nhé. Là phần thuốc 3 ngày." },
      { who: "student", jp: "この 薬《くすり》は 何《なに》に 効《き》きますか。", vi: "Thuốc này có tác dụng với gì ạ?" },
      { who: "teacher", jp: "咳《せき》と 熱《ねつ》に 効《き》きます。水《みず》で 飲《の》んでください。", vi: "Có tác dụng với ho và sốt. Hãy uống với nước." },
      { who: "student", jp: "食前《しょくぜん》ですか、食後《しょくご》ですか。", vi: "Trước bữa ăn hay sau bữa ăn ạ?" },
      { who: "teacher", jp: "食後《しょくご》です。忘《わす》れないでください。", vi: "Sau bữa ăn. Đừng quên nhé." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Tôi hiểu rồi. Cảm ơn bạn." },
      { who: "teacher", jp: "お大事《だいじ》に。", vi: "Chúc bạn mau khỏe." },
    ],
  },
  {
    id: "l7d6",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Gọi điện xin cô nghỉ học",
    scene: "Về đến nhà, Linh gọi điện cho cô Tanaka, thuật lại lời bác sĩ để xin nghỉ học 3 ngày.",
    prepWordIds: ["l7vb-yasumu", "l7v-byouki", "l7vb-naoru"],
    lines: [
      { who: "student", jp: "先生《せんせい》、すみません。今日《きょう》、病院《びょういん》へ 行《い》きました。", vi: "Cô ơi, em xin lỗi. Hôm nay em đã đi bệnh viện." },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》ですか。どう しましたか。", vi: "Em có sao không? Em bị làm sao?" },
      { who: "student", jp: "熱《ねつ》が あります。医者《いしゃ》は 風邪《かぜ》かもしれませんと 言《い》いました。", vi: "Em bị sốt ạ. Bác sĩ nói có thể là cảm lạnh." },
      { who: "student", jp: "医者《いしゃ》は 三日《みっか》 休《やす》んだ 方《ほう》が いいと 言《い》いました。", vi: "Bác sĩ nói là em nên nghỉ 3 ngày ạ." },
      { who: "teacher", jp: "そうですか。学校《がっこう》を 休《やす》んでください。", vi: "Vậy à. Em cứ nghỉ học đi." },
      { who: "student", jp: "宿題《しゅくだい》は どう しますか。", vi: "Bài tập về nhà thì sao ạ?" },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》です。治《なお》ってから してください。", vi: "Không sao đâu. Khỏi rồi hãy làm." },
      { who: "student", jp: "ありがとうございます。お大事《だいじ》に……じゃなくて、失礼《しつれい》します。", vi: "Em cảm ơn cô. Chúc mau khỏe… à không, em xin phép ạ." },
      { who: "teacher", jp: "お大事《だいじ》に。ゆっくり 休《やす》んでください。", vi: "Chúc em mau khỏe. Nghỉ ngơi cho tốt nhé." },
    ],
  },
];

export const L7_LISTENING: ListeningItem[] = [
  {
    id: "l7l1",
    title: "Nghe 1 · Triệu chứng của Linh",
    jp: "リンさんは 昨日《きのう》から 喉《のど》が 痛《いた》いです。咳《せき》も 出《で》ます。熱《ねつ》は 三十八度五分《さんじゅうはちどごぶ》です。",
    vi: "Từ hôm qua Linh đã đau họng. Cũng bị ho nữa. Sốt 38,5 độ.",
    question: "Nhiệt độ của Linh là bao nhiêu?",
    options: ["37,5 độ", "38,5 độ", "39,5 độ"],
    answer: 1,
    explain: "熱は三十八度五分です — sốt 38,5 độ, đúng số liệu xuyên suốt bài.",
  },
  {
    id: "l7l2",
    title: "Nghe 2 · Bác sĩ chẩn đoán",
    jp: "医者《いしゃ》は 言《い》いました。「風邪《かぜ》かもしれません。入院《にゅういん》は しません。」",
    vi: "Bác sĩ nói: “Có thể là cảm lạnh. Không cần nhập viện.”",
    question: "Linh có phải nhập viện không?",
    options: ["Có, nhập viện 3 ngày", "Không cần nhập viện", "Phải phẫu thuật"],
    answer: 1,
    explain: "入院はしません — không cần nhập viện (mẫu phỏng đoán 〜かもしれません).",
  },
  {
    id: "l7l3",
    title: "Nghe 3 · Cách uống thuốc",
    jp: "この 薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます。三日分《さんにちぶん》です。",
    vi: "Thuốc này uống ngày 3 lần, sau bữa ăn. Là phần thuốc 3 ngày.",
    question: "Thuốc uống khi nào?",
    options: ["Trước bữa ăn, ngày 2 lần", "Sau bữa ăn, ngày 3 lần", "Trước khi ngủ, ngày 1 lần"],
    answer: 1,
    explain: "一日三回、食後に飲みます — ngày 3 lần, sau bữa ăn.",
  },
  {
    id: "l7l4",
    title: "Nghe 4 · Lời khuyên của bác sĩ",
    jp: "医者《いしゃ》は「運動《うんどう》を しない 方《ほう》が いいです。水分《すいぶん》を 飲《の》んでください」と 言《い》いました。",
    vi: "Bác sĩ nói: “Không nên vận động. Hãy uống nước.”",
    question: "Bác sĩ khuyên Linh không nên làm gì?",
    options: ["Uống nước", "Vận động", "Uống thuốc"],
    answer: 1,
    explain: "運動をしない方がいいです — không nên vận động (mẫu 〜ない方がいいです).",
  },
  {
    id: "l7l5",
    title: "Nghe 5 · Ở quầy tiếp nhận",
    jp: "受付《うけつけ》の 人《ひと》は「保険証《ほけんしょう》を ください。待合室《まちあいしつ》で 待《ま》ってください」と 言《い》いました。",
    vi: "Người ở quầy tiếp nhận nói: “Cho tôi xem thẻ bảo hiểm. Hãy chờ ở phòng chờ.”",
    question: "Linh phải xuất trình gì ở quầy tiếp nhận?",
    options: ["Đơn thuốc", "Thẻ khám bệnh", "Thẻ bảo hiểm y tế"],
    answer: 2,
    explain: "保険証をください — cho tôi xem thẻ bảo hiểm y tế.",
  },
  {
    id: "l7l6",
    title: "Nghe 6 · Tắm bồn được không",
    jp: "リンさんは 聞《き》きました。「お風呂《ふろ》に 入《はい》ってもいいですか。」医者《いしゃ》は「まだ 駄目《だめ》です。シャワーは いいですよ」と 言《い》いました。",
    vi: "Linh hỏi: “Tôi tắm bồn có được không?” Bác sĩ nói: “Chưa được. Tắm sen thì được.”",
    question: "Linh được làm gì?",
    options: ["Tắm bồn", "Tắm sen", "Đi bơi"],
    answer: 1,
    explain: "シャワーはいいですよ — tắm sen thì được (mẫu 〜てもいいですか, ôn Bài 3).",
  },
  {
    id: "l7l7",
    title: "Nghe 7 · Thuốc có tác dụng gì",
    jp: "この 薬《くすり》は 咳《せき》と 熱《ねつ》に 効《き》きます。喉《のど》の 痛《いた》みにも いいです。",
    vi: "Thuốc này có tác dụng với ho và sốt. Cũng tốt cho cơn đau họng.",
    question: "Thuốc này có tác dụng với triệu chứng nào?",
    options: ["Ho và sốt", "Đau răng", "Đau bụng"],
    answer: 0,
    explain: "咳と熱に効きます — có tác dụng với ho và sốt (động từ 効く của bài).",
  },
  {
    id: "l7l8",
    title: "Nghe 8 · Xin nghỉ học",
    jp: "リンさんは 先生《せんせい》に 電話《でんわ》しました。医者《いしゃ》は 三日《みっか》 休《やす》んだ 方《ほう》が いいと 言《い》いました。",
    vi: "Linh đã gọi điện cho cô giáo. Bác sĩ nói là nên nghỉ 3 ngày.",
    question: "Bác sĩ nói Linh nên nghỉ mấy ngày?",
    options: ["1 ngày", "2 ngày", "3 ngày"],
    answer: 2,
    explain: "三日休んだ方がいいと言いました — bác sĩ nói nên nghỉ 3 ngày (mẫu thuật lại 〜と言いました).",
  },
];

export const L7_READING: ReadingData = {
  title: "Một ngày đi bệnh viện của Linh",
  paragraphs: [
    "私《わたし》は リンです。昨日《きのう》から 喉《のど》が 痛《いた》いです。咳《せき》も 出《で》ます。今朝《けさ》、熱《ねつ》を 測《はか》りました。三十八度五分《さんじゅうはちどごぶ》でした。食欲《しょくよく》も ありません。私《わたし》は 病院《びょういん》を 予約《よやく》して、十時《じゅうじ》に さくら病院《びょういん》へ 行《い》きました。",
    "受付《うけつけ》で 保険証《ほけんしょう》を 出《だ》しました。待合室《まちあいしつ》で 十分《じゅっぷん》 待《ま》ちました。佐藤《さとう》先生《せんせい》は 喉《のど》を 診《み》ました。先生《せんせい》は「風邪《かぜ》かもしれません。入院《にゅういん》は しません。薬《くすり》を 飲《の》んだ 方《ほう》が いいです」と 言《い》いました。",
    "薬局《やっきょく》で 薬《くすり》を もらいました。薬《くすり》は 一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます。三日分《さんにちぶん》です。家《いえ》で 安静《あんせい》に します。運動《うんどう》を しないで、水分《すいぶん》を たくさん 飲《の》みます。三日《みっか》 学校《がっこう》を 休《やす》みます。",
  ],
  questions: [
    {
      q: "リンさんの 熱《ねつ》は 何度《なんど》でしたか。",
      options: ["三十七度五分《さんじゅうななどごぶ》", "三十八度五分《さんじゅうはちどごぶ》", "三十九度《さんじゅうきゅうど》"],
      answer: 1,
      explain: "Đoạn 1: 熱を測りました。三十八度五分でした — đo nhiệt độ, là 38,5 độ.",
    },
    {
      q: "佐藤《さとう》先生《せんせい》は 何《なに》と 言《い》いましたか。",
      options: ["入院《にゅういん》した 方《ほう》が いい", "手術《しゅじゅつ》を します", "薬《くすり》を 飲《の》んだ 方《ほう》が いい"],
      answer: 2,
      explain: "Đoạn 2: 先生は「薬を飲んだ方がいいです」と言いました — bác sĩ nói nên uống thuốc, không cần nhập viện.",
    },
    {
      q: "薬《くすり》は どう 飲《の》みますか。",
      options: ["一日《いちにち》 三回《さんかい》、食後《しょくご》に 飲《の》みます", "一日《いちにち》 一回《いっかい》、食前《しょくぜん》に 飲《の》みます", "一週間《いっしゅうかん》 飲《の》みます"],
      answer: 0,
      explain: "Đoạn 3: 薬は一日三回、食後に飲みます。三日分です — ngày 3 lần, sau bữa ăn, phần thuốc 3 ngày.",
    },
  ],
};

export const L7_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「喉」の意味は？", options: ["mũi", "họng", "tai", "răng"], answer: 1, explain: "喉 (のど) = họng / cổ họng. Mũi là 鼻, tai là 耳, răng là 歯." },
  { type: "Chọn kanji theo cách đọc", q: "「びょういん」はどれですか。", options: ["病院", "病気", "薬局", "医院"], answer: 0, explain: "びょういん = 病院 = bệnh viện. 病気 là bệnh, 薬局 là nhà thuốc." },
  { type: "Điền vào câu", q: "頭《あたま》 ＿＿ 痛《いた》いです。", options: ["を", "が", "に", "へ"], answer: 1, explain: "Bộ phận đau là chủ ngữ đi với が: 頭が痛いです." },
  { type: "Chọn nghĩa", q: "「食後」の意味は？", options: ["trước bữa ăn", "trong bữa ăn", "sau bữa ăn", "không ăn"], answer: 2, explain: "食後 (しょくご) = sau bữa ăn. Trước bữa ăn là 食前 (しょくぜん)." },
  { type: "Điền vào câu", q: "風邪《かぜ》 ＿＿ 。(có thể là cảm lạnh)", options: ["かもしれません", "ですからもしれません", "かもしれませんでした", "だと言いました"], answer: 0, explain: "Trước かもしれません, danh từ bỏ です: 風邪かもしれません." },
  { type: "Chọn cách đọc", q: "「体温計」の読み方は？", options: ["たいおんけい", "からだあつい", "たいぬくけい", "ねつけい"], answer: 0, explain: "体温計 đọc là たいおんけい = nhiệt kế." },
  { type: "Điền vào câu", q: "薬《くすり》を 飲《の》ん ＿＿ 方《ほう》が いいです。(nên uống thuốc)", options: ["た", "だ", "な", "ま"], answer: 1, explain: "Thể た của 飲む là 飲んだ: 飲んだ方がいいです." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi bác sĩ dặn đừng vận động?", options: ["運動をしないでください", "運動をするないでください", "運動をしなくてください", "運動をしないてください"], answer: 0, explain: "Thể ない của する là しない: 運動をしないでください." },
  { type: "Chọn nghĩa", q: "「お大事に」の意味は？", options: ["Cảm ơn bạn", "Chúc mau khỏe", "Xin lỗi", "Hẹn gặp lại"], answer: 1, explain: "お大事に = chúc mau khỏe — câu nói với người ốm khi chia tay ở bệnh viện / nhà thuốc." },
  { type: "Điền vào câu", q: "この 薬《くすり》は 一日《いちにち》 ＿＿ 、食後《しょくご》に 飲《の》みます。(ngày 3 lần)", options: ["三回《さんかい》", "三日《みっか》", "三度《さんど》", "三本《さんぼん》"], answer: 0, explain: "Số lần dùng 〜回: 一日三回 = ngày 3 lần. 三日 là 3 ngày (thời lượng)." },
];

export const LESSON7: LessonContent = {
  id: "l7",
  no: 7,
  jpKicker: "病院《びょういん》",
  titleVi: "Bệnh viện",
  headerBlurb:
    "Bài 7 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–6 để ôn lại (ôn xoắn ốc) — 〜ないでください của Bài 4 thành lời dặn của bác sĩ, 〜てもいいですか của Bài 3 thành câu hỏi xin phép bác sĩ, 〜と言います của Bài 2 nâng lên thuật lại lời bác sĩ.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của chuyện đi khám: bộ phận cơ thể, triệu chứng & bệnh, ở bệnh viện, thuốc & điều trị, dặn dò & sinh hoạt khi ốm. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay trong bệnh viện. Trọng tâm là 診る (bác sĩ khám) khác 見る (nhìn), 治る (bệnh tự khỏi, chủ ngữ là bệnh), và cặp かかる hai nghĩa: mắc bệnh / được bác sĩ khám.",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là nói được triệu chứng, hiểu lời khuyên của bác sĩ và thuật lại được cho cô giáo.",
  numbersTitle: "Nhiệt độ cơ thể – liều thuốc – giờ khám",
  numbersSub:
    "Đọc nhiệt độ bằng 〜度 (38,5 độ là さんじゅうはちどごぶ), nói liều thuốc bằng 1日〜回 và 〜日分, và nói giờ khám / giờ chờ ở bệnh viện.",
  numberTables: [
    {
      title: "Nhiệt độ cơ thể (〜度)",
      rows: [
        { label: "36,5 độ (thường)", jp: "三十六度五分", reading: "さんじゅうろくどごぶ" },
        { label: "37 độ", jp: "三十七度", reading: "さんじゅうななど" },
        { label: "37,5 độ (sốt nhẹ)", jp: "三十七度五分", reading: "さんじゅうななどごぶ" },
        { label: "38 độ (sốt)", jp: "三十八度", reading: "さんじゅうはちど" },
        { label: "38,5 độ (của Linh)", jp: "三十八度五分", reading: "さんじゅうはちどごぶ" },
        { label: "39 độ (sốt cao)", jp: "三十九度", reading: "さんじゅうきゅうど" },
      ],
    },
    {
      title: "Liều thuốc (1日〜回 ・ 〜日分)",
      rows: [
        { label: "ngày 1 lần", jp: "一日一回", reading: "いちにちいっかい" },
        { label: "ngày 2 lần", jp: "一日二回", reading: "いちにちにかい" },
        { label: "ngày 3 lần (của Linh)", jp: "一日三回", reading: "いちにちさんかい" },
        { label: "sau bữa ăn", jp: "食後", reading: "しょくご" },
        { label: "trước bữa ăn", jp: "食前", reading: "しょくぜん" },
        { label: "thuốc 2 ngày", jp: "二日分", reading: "ふつかぶん" },
        { label: "thuốc 3 ngày (của Linh)", jp: "三日分", reading: "さんにちぶん" },
        { label: "thuốc 1 tuần", jp: "一週間分", reading: "いっしゅうかんぶん" },
      ],
    },
    {
      title: "Giờ khám & thời gian chờ",
      rows: [
        { label: "mở cửa 9:00", jp: "九時", reading: "くじ" },
        { label: "hẹn khám 10:00", jp: "十時", reading: "じゅうじ" },
        { label: "chờ 10 phút", jp: "十分", reading: "じゅっぷん" },
        { label: "chờ 30 phút", jp: "三十分", reading: "さんじゅっぷん" },
        { label: "nghỉ khám 3 ngày", jp: "三日", reading: "みっか" },
        { label: "khám lại sau 3 ngày", jp: "三日後", reading: "みっかご" },
      ],
    },
  ],
  cando: L7_CANDO,
  vocabGroups: L7_VOCAB_GROUPS,
  verbs: L7_VERBS,
  kanji: L7_KANJI,
  grammar: L7_GRAMMAR,
  mistakes: L7_MISTAKES,
  dialogues: L7_DIALOGUES,
  listening: L7_LISTENING,
  reading: L7_READING,
  quiz: L7_QUIZ,
  allWords: buildAllWords(L7_VOCAB_GROUPS, L7_VERBS),
};

/* ================= BÀI 8 · 手続きと郵便局 (THỦ TỤC HÀNH CHÍNH & BƯU ĐIỆN) =================
   Làm theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1–7
   (〜てください Bài 1, hỏi giá 〜はいくらですか Bài 2, 〜てもいいですか
   Bài 3, 〜たいです Bài 4, 〜日分・〜回 Bài 7) trong hội thoại và bài đọc.
   Nhóm "Thủ tục ở trường" gồm 職員室・事務室・掲示板・担当 — các từ bị
   bỏ khỏi Bài 1 vì chưa đúng lúc dùng, nay chuyển sang đúng bài cần dùng.
   Số liệu nhất quán cả bài: Linh vừa chuyển nhà, đến 市役所 nộp届出 đổi
   địa chỉ trong hạn 2 tuần; số thứ tự 25, quầy số 3; 住民票 phí 300円,
   trả 500円 thối lại 200円; 在学証明書 ở 事務室 phí 200円, 3 ngày sau
   (thứ Năm) nhận được, phải có trước thứ Sáu; gửi 小包 2kg về Việt Nam:
   航空便 2.800円 khoảng 1 tuần, 船便 1.200円 khoảng 1 tháng — Linh chọn
   航空便; thư đi Tokyo dán tem 110円, khoảng 2 ngày thì đến. */

export const L8_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l8-shiyakusho",
    title: "Ở tòa thị chính (shiyakusho)",
    items: [
      { id: "l8v-shiyakusho", jp: "市役所", reading: "しやくしょ", vi: "tòa thị chính / ủy ban thành phố", ex: "市役所《しやくしょ》へ 行《い》きます。", exVi: "Tôi đi đến tòa thị chính." },
      { id: "l8v-madoguchi", jp: "窓口", reading: "まどぐち", vi: "quầy giao dịch / quầy tiếp nhận", ex: "窓口《まどぐち》は 三番《さんばん》です。", exVi: "Quầy giao dịch là quầy số 3." },
      { id: "l8v-bangou", jp: "番号", reading: "ばんごう", vi: "số (số thứ tự, số hiệu)", ex: "番号《ばんごう》は 二十五番《にじゅうごばん》です。", exVi: "Số thứ tự là số 25." },
      { id: "l8v-junban", jp: "順番", reading: "じゅんばん", vi: "thứ tự / lượt", ex: "順番《じゅんばん》まで 待《ま》ちます。", exVi: "Tôi chờ đến lượt." },
      { id: "l8v-tantou", jp: "担当", reading: "たんとう", vi: "người phụ trách / phụ trách", ex: "担当《たんとう》の 人《ひと》に 聞《き》きます。", exVi: "Tôi hỏi người phụ trách." },
      { id: "l8v-shokuin", jp: "職員", reading: "しょくいん", vi: "nhân viên cơ quan / cán bộ", ex: "職員《しょくいん》は 書類《しょるい》を 見《み》ます。", exVi: "Nhân viên xem giấy tờ." },
      { id: "l8v-annai", jp: "案内", reading: "あんない", vi: "hướng dẫn / chỉ dẫn", ex: "案内《あんない》で 聞《き》きます。", exVi: "Tôi hỏi ở quầy hướng dẫn." },
      { id: "l8v-juusho", jp: "住所", reading: "じゅうしょ", vi: "địa chỉ", ex: "新《あたら》しい 住所《じゅうしょ》を 書《か》きます。", exVi: "Tôi viết địa chỉ mới." },
      { id: "l8v-zairyuu", jp: "在留カード", reading: "ざいりゅうカード", vi: "thẻ cư trú (của người nước ngoài ở Nhật)", ex: "在留《ざいりゅう》カードを 見《み》せてください。", exVi: "Cho tôi xem thẻ cư trú." },
      { id: "l8v-passport", jp: "パスポート", reading: "パスポート", vi: "hộ chiếu", ex: "パスポートを 持《も》って 来《き》ます。", exVi: "Tôi mang theo hộ chiếu." },
    ],
  },
  {
    id: "l8-giyoushi",
    title: "Giấy tờ & điền form",
    items: [
      { id: "l8v-shorui", jp: "書類", reading: "しょるい", vi: "giấy tờ / hồ sơ", ex: "書類《しょるい》を 出《だ》します。", exVi: "Tôi nộp giấy tờ." },
      { id: "l8v-shinseisho", jp: "申請書", reading: "しんせいしょ", vi: "đơn xin / tờ đơn", ex: "申請書《しんせいしょ》に 記入《きにゅう》します。", exVi: "Tôi điền vào tờ đơn." },
      { id: "l8v-youshi", jp: "用紙", reading: "ようし", vi: "tờ form / giấy mẫu để điền", ex: "用紙《ようし》を ください。", exVi: "Cho tôi tờ form." },
      { id: "l8v-shimei", jp: "氏名", reading: "しめい", vi: "họ tên (ghi trên form)", ex: "氏名《しめい》を 書《か》いてください。", exVi: "Hãy viết họ tên." },
      { id: "l8v-seinengappi", jp: "生年月日", reading: "せいねんがっぴ", vi: "ngày tháng năm sinh", ex: "生年月日《せいねんがっぴ》を 書《か》きます。", exVi: "Tôi viết ngày tháng năm sinh." },
      { id: "l8v-kokuseki", jp: "国籍", reading: "こくせき", vi: "quốc tịch", ex: "国籍《こくせき》は ベトナムです。", exVi: "Quốc tịch của tôi là Việt Nam." },
      { id: "l8v-denwabangou", jp: "電話番号", reading: "でんわばんごう", vi: "số điện thoại", ex: "電話番号《でんわばんごう》を 書《か》きます。", exVi: "Tôi viết số điện thoại." },
      { id: "l8v-shomei", jp: "署名", reading: "しょめい", vi: "chữ ký / ký tên", ex: "ここに 署名《しょめい》を してください。", exVi: "Hãy ký tên vào đây." },
      { id: "l8v-inkan", jp: "印鑑", reading: "いんかん", vi: "con dấu cá nhân", ex: "印鑑《いんかん》を 持《も》って 来《き》てください。", exVi: "Hãy mang theo con dấu." },
      { id: "l8v-juuminhyou", jp: "住民票", reading: "じゅうみんひょう", vi: "phiếu đăng ký cư dân (giấy xác nhận địa chỉ)", ex: "住民票《じゅうみんひょう》を お願《ねが》いします。", exVi: "Cho tôi xin phiếu đăng ký cư dân." },
    ],
  },
  {
    id: "l8-gakkou-gyousei",
    title: "Thủ tục ở trường",
    items: [
      { id: "l8v-shokuinshitsu", jp: "職員室", reading: "しょくいんしつ", vi: "phòng giáo viên", ex: "職員室《しょくいんしつ》で 先生《せんせい》に 聞《き》きます。", exVi: "Tôi hỏi cô ở phòng giáo viên." },
      { id: "l8v-jimushitsu", jp: "事務室", reading: "じむしつ", vi: "văn phòng trường / phòng hành chính", ex: "事務室《じむしつ》で 証明書《しょうめいしょ》を 申請《しんせい》します。", exVi: "Tôi xin giấy chứng nhận ở văn phòng trường." },
      { id: "l8v-keijiban", jp: "掲示板", reading: "けいじばん", vi: "bảng thông báo", ex: "掲示板《けいじばん》の 紙《かみ》を 読《よ》みます。", exVi: "Tôi đọc tờ giấy trên bảng thông báo." },
      { id: "l8v-todokede", jp: "届出", reading: "とどけで", vi: "tờ khai báo / việc nộp khai báo", ex: "住所《じゅうしょ》の 届出《とどけで》を 出《だ》します。", exVi: "Tôi nộp tờ khai báo địa chỉ." },
      { id: "l8v-shoumeisho", jp: "証明書", reading: "しょうめいしょ", vi: "giấy chứng nhận", ex: "証明書《しょうめいしょ》は 二百円《にひゃくえん》です。", exVi: "Giấy chứng nhận là 200 yên." },
      { id: "l8v-zaigaku", jp: "在学証明書", reading: "ざいがくしょうめいしょ", vi: "giấy chứng nhận đang theo học", ex: "在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》します。", exVi: "Tôi xin giấy chứng nhận đang theo học." },
      { id: "l8v-seiseki", jp: "成績", reading: "せいせき", vi: "thành tích / kết quả học tập", ex: "成績《せいせき》は 掲示板《けいじばん》です。", exVi: "Kết quả học tập có ở bảng thông báo." },
      { id: "l8v-kesseki", jp: "欠席", reading: "けっせき", vi: "vắng mặt / nghỉ học (có khai báo)", ex: "欠席《けっせき》の 届出《とどけで》を 出《だ》します。", exVi: "Tôi nộp tờ khai báo vắng mặt." },
      { id: "l8v-renraku", jp: "連絡", reading: "れんらく", vi: "liên lạc / thông báo", ex: "できたら、連絡《れんらく》します。", exVi: "Khi xong, tôi sẽ liên lạc." },
      { id: "l8v-kyoka", jp: "許可", reading: "きょか", vi: "sự cho phép / giấy phép", ex: "先生《せんせい》の 許可《きょか》が 要《い》ります。", exVi: "Cần có sự cho phép của cô giáo." },
    ],
  },
  {
    id: "l8-yuubinkyoku",
    title: "Ở bưu điện",
    items: [
      { id: "l8v-yuubinkyoku", jp: "郵便局", reading: "ゆうびんきょく", vi: "bưu điện", ex: "郵便局《ゆうびんきょく》へ 行《い》きます。", exVi: "Tôi đi đến bưu điện." },
      { id: "l8v-tegami", jp: "手紙", reading: "てがみ", vi: "thư (thư tay)", ex: "手紙《てがみ》を 送《おく》ります。", exVi: "Tôi gửi thư." },
      { id: "l8v-hagaki", jp: "はがき", reading: "はがき", vi: "bưu thiếp", ex: "はがきを 買《か》います。", exVi: "Tôi mua bưu thiếp." },
      { id: "l8v-kitte", jp: "切手", reading: "きって", vi: "tem thư", ex: "切手《きって》を 貼《は》ります。", exVi: "Tôi dán tem." },
      { id: "l8v-fuutou", jp: "封筒", reading: "ふうとう", vi: "phong bì", ex: "封筒《ふうとう》に 宛名《あてな》を 書《か》きます。", exVi: "Tôi viết tên người nhận lên phong bì." },
      { id: "l8v-kozutsumi", jp: "小包", reading: "こづつみ", vi: "bưu kiện nhỏ / gói đồ gửi", ex: "小包《こづつみ》を ベトナムへ 送《おく》ります。", exVi: "Tôi gửi bưu kiện về Việt Nam." },
      { id: "l8v-nimotsu", jp: "荷物", reading: "にもつ", vi: "hành lý / đồ đạc gửi", ex: "荷物《にもつ》が 届《とど》きます。", exVi: "Đồ gửi sẽ đến nơi." },
      { id: "l8v-yuubinbangou", jp: "郵便番号", reading: "ゆうびんばんごう", vi: "mã bưu chính", ex: "郵便番号《ゆうびんばんごう》を 書《か》いてください。", exVi: "Hãy viết mã bưu chính." },
      { id: "l8v-atena", jp: "宛名", reading: "あてな", vi: "tên & địa chỉ người nhận (trên bì thư)", ex: "宛名《あてな》は ここに 書《か》きます。", exVi: "Tên người nhận viết ở đây." },
      { id: "l8v-posuto", jp: "ポスト", reading: "ポスト", vi: "hộp thư (để bỏ thư vào)", ex: "ポストは 入口《いりぐち》の 近《ちか》くです。", exVi: "Hộp thư ở gần lối vào." },
    ],
  },
  {
    id: "l8-sofu",
    title: "Gửi đồ & cước phí",
    items: [
      { id: "l8v-koukuubin", jp: "航空便", reading: "こうくうびん", vi: "gửi đường hàng không", ex: "航空便《こうくうびん》は 一週間《いっしゅうかん》ぐらいです。", exVi: "Đường hàng không mất khoảng 1 tuần." },
      { id: "l8v-funabin", jp: "船便", reading: "ふなびん", vi: "gửi đường biển", ex: "船便《ふなびん》は 安《やす》いです。", exVi: "Đường biển thì rẻ." },
      { id: "l8v-sokutatsu", jp: "速達", reading: "そくたつ", vi: "chuyển phát hỏa tốc", ex: "速達《そくたつ》で 送《おく》ります。", exVi: "Tôi gửi hỏa tốc." },
      { id: "l8v-kakitome", jp: "書留", reading: "かきとめ", vi: "thư bảo đảm (có ký nhận)", ex: "大切《たいせつ》な 書類《しょるい》は 書留《かきとめ》で 送《おく》ります。", exVi: "Giấy tờ quan trọng thì gửi bảo đảm." },
      { id: "l8v-souryou", jp: "送料", reading: "そうりょう", vi: "cước phí gửi", ex: "送料《そうりょう》は いくらですか。", exVi: "Cước phí gửi là bao nhiêu?" },
      { id: "l8v-omosa", jp: "重さ", reading: "おもさ", vi: "trọng lượng / cân nặng", ex: "重《おも》さは 二《に》キロです。", exVi: "Trọng lượng là 2 kg." },
      { id: "l8v-ookisa", jp: "大きさ", reading: "おおきさ", vi: "kích thước / độ lớn", ex: "大《おお》きさは 大丈夫《だいじょうぶ》です。", exVi: "Kích thước thì ổn." },
      { id: "l8v-nakami", jp: "中身", reading: "なかみ", vi: "nội dung bên trong (bưu kiện)", ex: "中身《なかみ》は 本《ほん》です。", exVi: "Bên trong là sách." },
      { id: "l8v-nissuu", jp: "日数", reading: "にっすう", vi: "số ngày (cần để đến nơi)", ex: "日数《にっすう》は 一週間《いっしゅうかん》ぐらいです。", exVi: "Số ngày cần là khoảng 1 tuần." },
      { id: "l8v-kokusai", jp: "国際", reading: "こくさい", vi: "quốc tế", ex: "国際《こくさい》の 小包《こづつみ》です。", exVi: "Đây là bưu kiện quốc tế." },
    ],
  },
];

export const L8_VERBS: VerbItem[] = [
  { id: "l8vb-dasu", jp: "出す", reading: "だす", group: "I", particle: "〜を 出す", structure: "[Giấy tờ / thư] を [Quầy / nơi nộp] に / へ 出します", masu: "出します", te: "出して", usage: "Hai việc ở quầy đều dùng 出す: nộp giấy tờ （書類を出す) và gửi thư đi （手紙を出す). Thứ nộp / gửi đi với を, nơi nộp đi với に. Nhóm I đuôi す: だす → だします, thể て là だして. Đã gặp ở Bài 7 （診察券を出してください) — bài này học hẳn thành động từ chính.", vi: "nộp (giấy tờ) / gửi đi (thư)", ex: "届出《とどけで》を 市役所《しやくしょ》に 出《だ》します。", exVi: "Tôi nộp tờ khai báo ở tòa thị chính." },
  { id: "l8vb-todokeru", jp: "届ける", reading: "とどける", group: "II", particle: "〜を 届ける", structure: "[Giấy tờ] を [Nơi / người nhận] に 届けます", masu: "届けます", te: "届けて", usage: "Mang tận nơi và giao: giấy tờ đi với を, nơi giao đến đi với に — 住所を市役所に届けます. Nhóm II bỏ る: とどける → とどけます / とどけて. Cặp với 届く (tự đến nơi): 届ける là mình mang đi giao, 届く là đồ tự đến.", vi: "mang nộp / giao đến tận nơi", ex: "住所《じゅうしょ》を 市役所《しやくしょ》に 届《とど》けます。", exVi: "Tôi mang nộp (khai báo) địa chỉ ở tòa thị chính." },
  { id: "l8vb-okuru", jp: "送る", reading: "おくる", group: "I", particle: "〜を 送る", structure: "[Thư / bưu kiện] を [Nơi đến] へ 送ります", masu: "送ります", te: "送って", usage: "Gửi thư / đồ qua bưu điện: thứ gửi đi với を, nơi đến đi với へ (giống 行く của Bài 1) — 小包をベトナムへ送ります. Nhóm I đuôi る: おくる → おくります, thể て là おくって.", vi: "gửi (thư, bưu kiện)", ex: "小包《こづつみ》を ベトナムへ 送《おく》ります。", exVi: "Tôi gửi bưu kiện về Việt Nam." },
  { id: "l8vb-todoku", jp: "届く", reading: "とどく", group: "I", particle: "[Đồ] が 届く", structure: "[Thư / bưu kiện] が [Nơi đến] に / へ 届きます", masu: "届きます", te: "届いて", usage: "Đồ tự đến nơi — thư / bưu kiện là chủ ngữ đi với が, không có người gửi trong câu: 手紙が届きます. Đây là tự động từ, cặp với 送る （送る là người gửi đi, 届く là đồ đến nơi). Thể quá khứ 届きました = đã đến nơi. Nhóm I đuôi く: とどく → とどきます / とどいて.", vi: "đến nơi (thư, bưu kiện đến)", ex: "手紙《てがみ》は 二日《ふつか》ぐらいで 届《とど》きます。", exVi: "Thư sẽ đến nơi trong khoảng 2 ngày." },
  { id: "l8vb-uketoru", jp: "受け取る", reading: "うけとる", group: "I", particle: "〜を 受け取る", structure: "[Giấy tờ / bưu kiện] を [Ở quầy] で 受け取ります", masu: "受け取ります", te: "受け取って", usage: "Nhận lấy tận tay ở quầy: thứ nhận đi với を — 証明書を受け取ります. Khác もらう (nhận nói chung): 受け取る nhấn vào việc nhận tận tay, ký nhận, hay dùng khi nhận giấy tờ / bưu kiện bảo đảm. Nhóm I đuôi る: うけとる → うけとります, thể て là うけとって.", vi: "nhận (tận tay, ở quầy)", ex: "木曜日《もくようび》に 証明書《しょうめいしょ》を 事務室《じむしつ》で 受《う》け取《と》ります。", exVi: "Thứ Năm tôi nhận giấy chứng nhận ở văn phòng trường." },
  { id: "l8vb-haru", jp: "貼る", reading: "はる", group: "I", particle: "〜を 貼る", structure: "[Tem] を [Phong bì] に 貼ります", masu: "貼ります", te: "貼って", usage: "Dán tem / dán giấy: thứ dán đi với を, bề mặt dán lên đi với に (giống 書く: ノートに書く của Bài 1) — 切手を封筒に貼ります. Nhóm I đuôi る: はる → はります, thể て là はって.", vi: "dán (tem, giấy)", ex: "切手《きって》を 封筒《ふうとう》に 貼《は》ります。", exVi: "Tôi dán tem lên phong bì." },
  { id: "l8vb-kinyuusuru", jp: "記入する", reading: "きにゅうする", group: "III", particle: "〜を / 〜に 記入する", structure: "[Địa chỉ / họ tên] を [Tờ form] に 記入します", masu: "記入します", te: "記入して", usage: "Điền thông tin vào form: nội dung điền đi với を, tờ form điền vào đi với に — 住所を用紙に記入します. Khác 書く (viết nói chung): 記入する là điền vào mẫu có sẵn, nhân viên ở quầy luôn dùng từ này. Nhóm III: する → します / して.", vi: "điền (vào form)", ex: "申請書《しんせいしょ》に 住所《じゅうしょ》を 記入《きにゅう》します。", exVi: "Tôi điền địa chỉ vào tờ đơn." },
  { id: "l8vb-shinseisuru", jp: "申請する", reading: "しんせいする", group: "III", particle: "〜を 申請する", structure: "[Giấy chứng nhận] を [Văn phòng] で / に 申請します", masu: "申請します", te: "申請して", usage: "Nộp đơn xin cấp / xin phép một cách chính thức: thứ xin đi với を — 在学証明書を申請します. Khác お願いします (nhờ vả nói chung): 申請する là làm đơn theo thủ tục, có 申請書 đi kèm. Nhóm III: する → します / して.", vi: "nộp đơn xin (cấp giấy, xin phép)", ex: "在学証明書《ざいがくしょうめいしょ》を 事務室《じむしつ》で 申請《しんせい》します。", exVi: "Tôi nộp đơn xin giấy chứng nhận đang theo học ở văn phòng trường." },
  { id: "l8vb-henkousuru", jp: "変更する", reading: "へんこうする", group: "III", particle: "〜を 変更する", structure: "[Địa chỉ] を [Địa chỉ mới] に 変更します", masu: "変更します", te: "変更して", usage: "Thay đổi thông tin đã đăng ký: thứ thay đổi đi với を, giá trị mới đi với に — 住所を新しい住所に変更します. Đây là động từ của mọi thủ tục đổi địa chỉ, đổi số điện thoại ở Nhật. Nhóm III: する → します / して.", vi: "thay đổi (địa chỉ, thông tin đăng ký)", ex: "住所《じゅうしょ》を 変更《へんこう》します。", exVi: "Tôi thay đổi địa chỉ (đăng ký địa chỉ mới)." },
  { id: "l8vb-hikkosu", jp: "引っ越す", reading: "ひっこす", group: "I", particle: "[Nhà mới] へ 引っ越す", structure: "[Nơi ở mới] へ 引っ越します", masu: "引っ越します", te: "引っ越して", usage: "Chuyển nhà: nhà mới đến đi với へ (giống 行く) — 新しい家へ引っ越します. Chuyển nhà xong là phải làm 届出 đổi địa chỉ ở 市役所 trong 2 tuần — đó là lý do động từ này mở đầu cả bài. Nhóm I đuôi す: ひっこす → ひっこします, thể て là ひっこして.", vi: "chuyển nhà", ex: "新《あたら》しい 家《いえ》へ 引《ひ》っ越《こ》しました。", exVi: "Tôi đã chuyển đến nhà mới." },
];

export const L8_KANJI: KanjiItem[] = [
  { char: "市", on: "シ", kun: "いち", vi: "thành phố / chợ", compounds: [
    { jp: "市役所", reading: "しやくしょ", vi: "tòa thị chính", inLesson: true },
  ]},
  { char: "役", on: "ヤク", kun: "—", vi: "công vụ / vai trò", compounds: [
    { jp: "市役所", reading: "しやくしょ", vi: "tòa thị chính", inLesson: true },
  ]},
  { char: "所", on: "ショ", kun: "ところ", vi: "nơi / chỗ", compounds: [
    { jp: "市役所", reading: "しやくしょ", vi: "tòa thị chính", inLesson: true },
    { jp: "住所", reading: "じゅうしょ", vi: "địa chỉ", inLesson: true },
  ]},
  { char: "住", on: "ジュウ", kun: "す・む", vi: "sống / ở", compounds: [
    { jp: "住所", reading: "じゅうしょ", vi: "địa chỉ", inLesson: true },
    { jp: "住民票", reading: "じゅうみんひょう", vi: "phiếu đăng ký cư dân", inLesson: true },
    { jp: "住む", reading: "すむ", vi: "sống / ở (Bài 4)", inLesson: true },
  ]},
  { char: "民", on: "ミン", kun: "たみ", vi: "dân / người dân", compounds: [
    { jp: "住民票", reading: "じゅうみんひょう", vi: "phiếu đăng ký cư dân", inLesson: true },
  ]},
  { char: "票", on: "ヒョウ", kun: "—", vi: "phiếu / lá phiếu", compounds: [
    { jp: "住民票", reading: "じゅうみんひょう", vi: "phiếu đăng ký cư dân", inLesson: true },
  ]},
  { char: "留", on: "リュウ", kun: "と・める", vi: "lưu / ở lại", compounds: [
    { jp: "在留カード", reading: "ざいりゅうカード", vi: "thẻ cư trú", inLesson: true },
  ]},
  { char: "証", on: "ショウ", kun: "—", vi: "chứng / bằng chứng", compounds: [
    { jp: "証明書", reading: "しょうめいしょ", vi: "giấy chứng nhận", inLesson: true },
    { jp: "在学証明書", reading: "ざいがくしょうめいしょ", vi: "giấy chứng nhận đang theo học", inLesson: true },
    { jp: "保険証", reading: "ほけんしょう", vi: "thẻ bảo hiểm (Bài 7)", inLesson: true },
  ]},
  { char: "書", on: "ショ", kun: "か・く", vi: "viết / sách", compounds: [
    { jp: "書類", reading: "しょるい", vi: "giấy tờ", inLesson: true },
    { jp: "申請書", reading: "しんせいしょ", vi: "đơn xin", inLesson: true },
    { jp: "証明書", reading: "しょうめいしょ", vi: "giấy chứng nhận", inLesson: true },
    { jp: "書く", reading: "かく", vi: "viết (Bài 1)", inLesson: true },
  ]},
  { char: "類", on: "ルイ", kun: "—", vi: "loại", compounds: [
    { jp: "書類", reading: "しょるい", vi: "giấy tờ", inLesson: true },
  ]},
  { char: "郵", on: "ユウ", kun: "—", vi: "bưu chính", compounds: [
    { jp: "郵便局", reading: "ゆうびんきょく", vi: "bưu điện", inLesson: true },
    { jp: "郵便番号", reading: "ゆうびんばんごう", vi: "mã bưu chính", inLesson: true },
  ]},
  { char: "便", on: "ビン / ベン", kun: "たよ・り", vi: "chuyến / tiện", compounds: [
    { jp: "郵便局", reading: "ゆうびんきょく", vi: "bưu điện", inLesson: true },
    { jp: "航空便", reading: "こうくうびん", vi: "đường hàng không", inLesson: true },
    { jp: "船便", reading: "ふなびん", vi: "đường biển", inLesson: true },
    { jp: "便利", reading: "べんり", vi: "tiện lợi (Bài 3)", inLesson: true },
  ]},
  { char: "局", on: "キョク", kun: "—", vi: "cục / cơ quan", compounds: [
    { jp: "郵便局", reading: "ゆうびんきょく", vi: "bưu điện", inLesson: true },
    { jp: "薬局", reading: "やっきょく", vi: "nhà thuốc (Bài 7)", inLesson: true },
  ]},
  { char: "番", on: "バン", kun: "—", vi: "số thứ tự", compounds: [
    { jp: "番号", reading: "ばんごう", vi: "số", inLesson: true },
    { jp: "順番", reading: "じゅんばん", vi: "thứ tự / lượt", inLesson: true },
    { jp: "電話番号", reading: "でんわばんごう", vi: "số điện thoại", inLesson: true },
  ]},
  { char: "号", on: "ゴウ", kun: "—", vi: "số hiệu", compounds: [
    { jp: "番号", reading: "ばんごう", vi: "số", inLesson: true },
    { jp: "郵便番号", reading: "ゆうびんばんごう", vi: "mã bưu chính", inLesson: true },
  ]},
  { char: "送", on: "ソウ", kun: "おく・る", vi: "gửi / tiễn", compounds: [
    { jp: "送る", reading: "おくる", vi: "gửi", inLesson: true },
    { jp: "送料", reading: "そうりょう", vi: "cước phí gửi", inLesson: true },
  ]},
  { char: "届", on: "トド", kun: "とど・く", vi: "đến nơi / khai báo", compounds: [
    { jp: "届ける", reading: "とどける", vi: "mang nộp / giao đến", inLesson: true },
    { jp: "届く", reading: "とどく", vi: "đến nơi", inLesson: true },
    { jp: "届出", reading: "とどけで", vi: "tờ khai báo", inLesson: true },
  ]},
  { char: "職", on: "ショク", kun: "—", vi: "nghề / chức vụ", compounds: [
    { jp: "職員", reading: "しょくいん", vi: "nhân viên cơ quan", inLesson: true },
    { jp: "職員室", reading: "しょくいんしつ", vi: "phòng giáo viên", inLesson: true },
  ]},
];

export const L8_CANDO: { jp: string; vi: string }[] = [
  { jp: "市役所《しやくしょ》で 住所《じゅうしょ》の 届出《とどけで》が できます。", vi: "Làm được thủ tục khai báo đổi địa chỉ ở tòa thị chính sau khi chuyển nhà." },
  { jp: "申請書《しんせいしょ》に 住所《じゅうしょ》と 氏名《しめい》が 記入《きにゅう》できます。", vi: "Điền được form thủ tục: địa chỉ, họ tên, ngày sinh, quốc tịch, số điện thoại." },
  { jp: "事務室《じむしつ》で 在学証明書《ざいがくしょうめいしょ》が 申請《しんせい》できます。", vi: "Xin được giấy chứng nhận đang theo học ở văn phòng trường và biết ngày đến nhận." },
  { jp: "郵便局《ゆうびんきょく》で 送料《そうりょう》と 日数《にっすう》を 聞《き》いて、小包《こづつみ》が 送《おく》れます。", vi: "Hỏi được cước phí và số ngày rồi gửi được bưu kiện ra nước ngoài, chọn đường hàng không hay đường biển." },
  { jp: "「二週間《にしゅうかん》までに 届《とど》けなければなりません」が 分《わ》かります。", vi: "Hiểu được các câu về hạn chót và nghĩa vụ trong thủ tục: phải nộp trước khi nào, không được làm gì." },
];

export const L8_GRAMMAR: GrammarItem[] = [
  {
    id: "l8g-nakereba",
    title: "Bắt buộc phải làm: 〜なければなりません",
    formula: "Động từ thể ない (bỏ い) + ければなりません",
    useVi: "\"Phải làm ~\": đây là mẫu của mọi thủ tục ở Nhật. Cách chia: 届ける → 届けない → 届けなければなりません; 出す → 出さない → 出さなければなりません. Nói tắt trong hội thoại thân mật là 〜なきゃ, nhưng ở quầy thủ tục luôn dùng dạng đầy đủ này.",
    examples: [
      { jp: "住所《じゅうしょ》を 市役所《しやくしょ》に 届《とど》けなければなりません。", vi: "Phải nộp khai báo địa chỉ ở tòa thị chính." },
      { jp: "書類《しょるい》を 出《だ》さなければなりません。", vi: "Phải nộp giấy tờ." },
      { jp: "印鑑《いんかん》を 持《も》って 来《き》なければなりません。", vi: "Phải mang theo con dấu." },
    ],
    dialogueJp: "引《ひ》っ越《こ》したら、二週間《にしゅうかん》までに 住所《じゅうしょ》を 届《とど》けなければなりません。",
    dialogueVi: "Sau khi chuyển nhà, phải nộp khai báo địa chỉ trong vòng 2 tuần. (Hội thoại 1)",
  },
  {
    id: "l8g-tehaikemasen",
    title: "Cấm / không được làm: 〜てはいけません",
    formula: "Động từ thể て + はいけません",
    useVi: "\"Không được làm ~\": cặp đối của 〜なければなりません （なければ = phải làm, ては = không được làm). Ở trường và cơ quan, mẫu này xuất hiện trên mọi bảng nội quy: 申請書に鉛筆で書いてはいけません — form phải viết bằng bút bi.",
    examples: [
      { jp: "申請書《しんせいしょ》に 鉛筆《えんぴつ》で 書《か》いてはいけません。", vi: "Không được viết lên tờ đơn bằng bút chì." },
      { jp: "掲示板《けいじばん》に 書《か》いてはいけません。", vi: "Không được viết lên bảng thông báo." },
      { jp: "ここで 写真《しゃしん》を 撮《と》ってはいけません。", vi: "Không được chụp ảnh ở đây." },
    ],
    dialogueJp: "鉛筆《えんぴつ》で 書《か》いてはいけません。ペンで 書《か》いてください。",
    dialogueVi: "Không được viết bằng bút chì. Hãy viết bằng bút bi. (Hội thoại 4)",
  },
  {
    id: "l8g-madeni",
    title: "Hạn chót: 〜までに",
    formula: "[Thời điểm] までに + động từ",
    useVi: "\"Trước / chậm nhất vào ~ thì phải xong\": 金曜日までに = trước thứ Sáu (thứ Sáu là hạn cuối). Phân biệt với 〜まで (đến tận lúc đó, liên tục): 三時まで待ちます = chờ đến 3 giờ; 三時までに出します = nộp trước 3 giờ. Thủ tục hành chính luôn dùng までに.",
    examples: [
      { jp: "金曜日《きんようび》までに 証明書《しょうめいしょ》が 要《い》ります。", vi: "Tôi cần giấy chứng nhận trước thứ Sáu." },
      { jp: "二週間《にしゅうかん》までに 届出《とどけで》を 出《だ》します。", vi: "Tôi nộp tờ khai báo trong vòng 2 tuần." },
      { jp: "三時《さんじ》までに 市役所《しやくしょ》へ 行《い》きます。", vi: "Tôi đến tòa thị chính trước 3 giờ." },
    ],
    dialogueJp: "金曜日《きんようび》までに 要《い》ります。大丈夫《だいじょうぶ》ですか。",
    dialogueVi: "Em cần trước thứ Sáu ạ. Có được không ạ? (Hội thoại 3)",
  },
  {
    id: "l8g-tara",
    title: "Khi / sau khi: 〜たら",
    formula: "Động từ thể た + ら ・ Danh từ / tính từ thể thường quá khứ + ら",
    useVi: "\"Khi ~ xong thì… / nếu ~ thì…\": 引っ越したら = sau khi chuyển nhà; できたら = khi nào làm xong. Nhân viên ở quầy rất hay dùng: 書類ができたら、連絡します (khi giấy tờ xong, tôi sẽ liên lạc). Cách chia giống thể た: 行く → 行ったら, 出す → 出したら.",
    examples: [
      { jp: "引《ひ》っ越《こ》したら、住所《じゅうしょ》を 届《とど》けます。", vi: "Sau khi chuyển nhà, tôi nộp khai báo địa chỉ." },
      { jp: "証明書《しょうめいしょ》が できたら、電話《でんわ》で 連絡《れんらく》します。", vi: "Khi giấy chứng nhận xong, tôi sẽ liên lạc bằng điện thoại." },
      { jp: "分《わ》からないことが あったら、職員《しょくいん》に 聞《き》いてください。", vi: "Nếu có gì không hiểu, hãy hỏi nhân viên." },
    ],
    dialogueJp: "三日後《みっかご》に できます。できたら、電話《でんわ》で 連絡《れんらく》します。",
    dialogueVi: "Ba ngày sau sẽ xong. Khi xong, tôi sẽ liên lạc bằng điện thoại. (Hội thoại 3)",
  },
  {
    id: "l8g-form",
    title: "Hỏi & điền thông tin cá nhân trên form",
    formula: "郵便番号《ゆうびんばんごう》は 何番《なんばん》ですか ・ 生年月日《せいねんがっぴ》は いつですか ・ ここに [thông tin] を 書《か》いてください",
    useVi: "Bộ câu hỏi luôn gặp khi làm thủ tục: hỏi số thì dùng 何番ですか, hỏi ngày sinh dùng いつですか. Phía nhân viên hướng dẫn điền bằng 〜てください (ôn Bài 1): ここに住所と氏名を記入してください. Nhớ: họ tên trên form viết ở mục 氏名, ngày sinh ở mục 生年月日.",
    examples: [
      { jp: "郵便番号《ゆうびんばんごう》は 何番《なんばん》ですか。", vi: "Mã bưu chính là số mấy?" },
      { jp: "生年月日《せいねんがっぴ》は いつですか。", vi: "Ngày tháng năm sinh là khi nào?" },
      { jp: "ここに 住所《じゅうしょ》と 電話番号《でんわばんごう》を 記入《きにゅう》してください。", vi: "Hãy điền địa chỉ và số điện thoại vào đây." },
    ],
    dialogueJp: "ここに 住所《じゅうしょ》と 氏名《しめい》を 記入《きにゅう》してください。",
    dialogueVi: "Hãy điền địa chỉ và họ tên vào đây. (Hội thoại 1)",
  },
  {
    id: "l8g-souryou",
    title: "Hỏi cước phí & số ngày gửi (ôn Bài 2 + Bài 3)",
    formula: "送料《そうりょう》は いくらですか ・ 何日《なんにち》ぐらい かかりますか → [số ngày] ぐらい かかります",
    useVi: "Hai mẫu cũ ghép lại ở bưu điện: hỏi giá bằng 〜はいくらですか (Bài 2), hỏi thời gian bằng どのくらい／何日ぐらいかかりますか (Bài 3). Trả lời dùng 〜ぐらい (khoảng): 一週間ぐらいかかります. Đây là ôn xoắn ốc có chủ đích — cùng mẫu, bối cảnh mới là gửi đồ quốc tế.",
    examples: [
      { jp: "送料《そうりょう》は いくらですか。", vi: "Cước phí gửi là bao nhiêu?" },
      { jp: "ベトナムまで 何日《なんにち》ぐらい かかりますか。", vi: "Đến Việt Nam mất khoảng mấy ngày?" },
      { jp: "航空便《こうくうびん》は 一週間《いっしゅうかん》ぐらい かかります。", vi: "Đường hàng không mất khoảng 1 tuần." },
    ],
    dialogueJp: "何日《なんにち》ぐらい かかりますか。",
    dialogueVi: "Mất khoảng mấy ngày ạ? (Hội thoại 5)",
  },
  {
    id: "l8g-temoii",
    title: "〜てもいいですか ở quầy thủ tục (ôn Bài 3)",
    formula: "Động từ thể て + もいいですか → いいですよ",
    useVi: "Mẫu xin phép đã học ở Bài 3 (hỏi đường), Bài 6 (thử đồ) và Bài 7 (hỏi bác sĩ), dùng lại ở cơ quan: xin photocopy giấy tờ, xin điền form tại chỗ. Ôn xoắn ốc: cùng một mẫu, bối cảnh mới là quầy thủ tục.",
    examples: [
      { jp: "コピーを してもいいですか。", vi: "Tôi photocopy có được không?" },
      { jp: "ここで 記入《きにゅう》してもいいですか。", vi: "Tôi điền form ngay tại đây có được không?" },
      { jp: "この 用紙《ようし》を もらってもいいですか。", vi: "Tôi lấy tờ form này có được không?" },
    ],
    dialogueJp: "コピーを してもいいですか。",
    dialogueVi: "Tôi photocopy có được không ạ? (Hội thoại 2)",
  },
];

export const L8_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "住所《じゅうしょ》を 出《だ》しなければなりません。",
    right: "住所《じゅうしょ》を 出《だ》さなければなりません。",
    why: "〜なければなりません bắt đầu từ thể ない: 出す → 出さない → 出さなければなりません. 出し là đuôi của thể ます, không đứng trước なければ được.",
  },
  {
    wrong: "小包《こづつみ》が ベトナムへ 送《おく》りました。",
    right: "小包《こづつみ》を ベトナムへ 送《おく》りました。/ 小包《こづつみ》が ベトナムに 届《とど》きました。",
    why: "送る là việc người làm: bưu kiện đi với を. Khi nói đồ tự đến nơi thì đổi động từ thành 届く và bưu kiện đi với が. Ghép が + 送る là lẫn hai động từ này.",
  },
  {
    wrong: "市役所《いちやくしょ》へ 行《い》きます。",
    right: "市役所《しやくしょ》へ 行《い》きます。",
    why: "市役所 đọc là しやくしょ — chữ 市 ở đây đọc シ, không đọc いち. Đây là cách đọc đặc biệt phải nhớ cả cụm.",
  },
  {
    wrong: "金曜日《きんようび》まで 証明書《しょうめいしょ》を 事務室《じむしつ》で 待《ま》ちます。",
    right: "金曜日《きんようび》までに 証明書《しょうめいしょ》が 要《い》ります。",
    why: "Nói về hạn chót (cần xong trước thứ Sáu) phải dùng までに. 〜まで là \"đến tận lúc đó\" — 金曜日まで待つ nghĩa là chờ liên tục đến thứ Sáu, sai ý hoàn toàn.",
  },
];

export const L8_DIALOGUES: Dialogue[] = [
  {
    id: "l8d1",
    studentName: "リン",
    partnerName: "市役所の職員",
    title: "Khai báo địa chỉ ở tòa thị chính",
    scene: "Linh vừa chuyển nhà, đến tòa thị chính (shiyakusho) để nộp tờ khai báo đổi địa chỉ.",
    prepWordIds: ["l8v-shiyakusho", "l8vb-hikkosu", "l8v-juusho"],
    lines: [
      { who: "student", jp: "すみません、新《あたら》しい 家《いえ》へ 引《ひ》っ越《こ》しました。住所《じゅうしょ》の 届出《とどけで》を 出《だ》したいです。", vi: "Xin lỗi, tôi vừa chuyển đến nhà mới. Tôi muốn nộp tờ khai báo địa chỉ." },
      { who: "teacher", jp: "引《ひ》っ越《こ》したら、二週間《にしゅうかん》までに 住所《じゅうしょ》を 届《とど》けなければなりません。", vi: "Sau khi chuyển nhà, bạn phải nộp khai báo địa chỉ trong vòng 2 tuần." },
      { who: "teacher", jp: "在留《ざいりゅう》カードと パスポートを 見《み》せてください。", vi: "Cho tôi xem thẻ cư trú và hộ chiếu." },
      { who: "student", jp: "はい、どうぞ。印鑑《いんかん》も 要《い》りますか。", vi: "Vâng, đây ạ. Có cần con dấu không ạ?" },
      { who: "teacher", jp: "印鑑《いんかん》は 要《い》りません。ここに 住所《じゅうしょ》と 氏名《しめい》を 記入《きにゅう》してください。", vi: "Không cần con dấu. Hãy điền địa chỉ và họ tên vào đây." },
      { who: "student", jp: "分《わ》かります。この 用紙《ようし》ですね。", vi: "Tôi hiểu rồi. Là tờ form này đúng không ạ?" },
      { who: "teacher", jp: "はい。番号《ばんごう》は 二十五番《にじゅうごばん》です。順番《じゅんばん》まで 待《ま》ってください。", vi: "Đúng vậy. Số thứ tự của bạn là 25. Hãy chờ đến lượt." },
      { who: "student", jp: "ありがとうございます。", vi: "Cảm ơn bạn." },
    ],
  },
  {
    id: "l8d2",
    studentName: "リン",
    partnerName: "市役所の職員",
    title: "Nhận phiếu cư dân ở quầy số 3",
    scene: "Đến lượt số 25, Linh đến quầy số 3 để xin cấp phiếu đăng ký cư dân (住民票).",
    prepWordIds: ["l8v-juuminhyou", "l8v-madoguchi", "l8v-bangou"],
    lines: [
      { who: "teacher", jp: "二十五番《にじゅうごばん》の 方《かた》、三番《さんばん》の 窓口《まどぐち》へ どうぞ。", vi: "Mời vị khách số 25 đến quầy số 3." },
      { who: "student", jp: "すみません、住民票《じゅうみんひょう》を お願《ねが》いします。", vi: "Xin lỗi, cho tôi xin phiếu đăng ký cư dân." },
      { who: "teacher", jp: "はい、三百円《さんびゃくえん》です。", vi: "Vâng, phí là 300 yên." },
      { who: "student", jp: "五百円《ごひゃくえん》を 出《だ》します。", vi: "Tôi đưa 500 yên." },
      { who: "teacher", jp: "二百円《にひゃくえん》の お釣《つ》りです。", vi: "Đây là 200 yên tiền thối lại." },
      { who: "student", jp: "コピーを してもいいですか。", vi: "Tôi photocopy có được không?" },
      { who: "teacher", jp: "いいですよ。コピーは 十円《じゅうえん》です。", vi: "Được chứ. Photocopy là 10 yên." },
      { who: "teacher", jp: "住民票《じゅうみんひょう》です。住所《じゅうしょ》を 見《み》てください。", vi: "Phiếu cư dân của bạn đây. Hãy kiểm tra địa chỉ nhé." },
      { who: "student", jp: "大丈夫《だいじょうぶ》です。ありがとうございます。", vi: "Đúng rồi ạ. Cảm ơn bạn." },
    ],
  },
  {
    id: "l8d3",
    studentName: "リン",
    partnerName: "事務室の職員",
    title: "Xin giấy chứng nhận ở văn phòng trường",
    scene: "Linh đến văn phòng trường (事務室) xin giấy chứng nhận đang theo học — cần có trước thứ Sáu.",
    prepWordIds: ["l8v-zaigaku", "l8v-jimushitsu", "l8vb-shinseisuru"],
    lines: [
      { who: "student", jp: "すみません、在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》したいです。", vi: "Xin lỗi, em muốn nộp đơn xin giấy chứng nhận đang theo học." },
      { who: "teacher", jp: "申請書《しんせいしょ》に 記入《きにゅう》してください。二百円《にひゃくえん》です。", vi: "Hãy điền vào tờ đơn. Phí là 200 yên." },
      { who: "student", jp: "いつ できますか。", vi: "Khi nào thì xong ạ?" },
      { who: "teacher", jp: "三日後《みっかご》に できます。できたら、電話《でんわ》で 連絡《れんらく》します。", vi: "Ba ngày sau sẽ xong. Khi xong, tôi sẽ liên lạc bằng điện thoại." },
      { who: "student", jp: "金曜日《きんようび》までに 要《い》ります。大丈夫《だいじょうぶ》ですか。", vi: "Em cần trước thứ Sáu ạ. Có được không ạ?" },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》です。木曜日《もくようび》に 事務室《じむしつ》へ 来《き》てください。", vi: "Được. Thứ Năm hãy đến văn phòng trường." },
      { who: "student", jp: "分《わ》かります。木曜日《もくようび》に 受《う》け取《と》ります。ありがとうございます。", vi: "Em hiểu rồi. Thứ Năm em sẽ đến nhận. Em cảm ơn ạ." },
    ],
  },
  {
    id: "l8d4",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Hỏi cách điền đơn ở phòng giáo viên",
    scene: "Ở phòng giáo viên, Linh hỏi cô Tanaka cách điền tờ đơn và các quy định khi viết form.",
    prepWordIds: ["l8v-shinseisho", "l8v-seinengappi", "l8v-keijiban"],
    lines: [
      { who: "student", jp: "先生《せんせい》、この 申請書《しんせいしょ》の 書《か》き方《かた》を 教《おし》えてください。", vi: "Cô ơi, cô chỉ em cách viết tờ đơn này với ạ." },
      { who: "teacher", jp: "ここに 生年月日《せいねんがっぴ》を 書《か》きます。鉛筆《えんぴつ》で 書《か》いてはいけません。ペンで 書《か》いてください。", vi: "Viết ngày tháng năm sinh vào đây. Không được viết bằng bút chì. Hãy viết bằng bút bi." },
      { who: "student", jp: "署名《しょめい》も しますか。", vi: "Có ký tên nữa không ạ?" },
      { who: "teacher", jp: "はい、署名《しょめい》を してください。印鑑《いんかん》は 要《い》りません。", vi: "Có, hãy ký tên. Con dấu thì không cần." },
      { who: "student", jp: "掲示板《けいじばん》の 紙《かみ》を コピーしてもいいですか。", vi: "Em photocopy tờ giấy trên bảng thông báo có được không ạ?" },
      { who: "teacher", jp: "いいですよ。でも、掲示板《けいじばん》に 書《か》いてはいけません。", vi: "Được chứ. Nhưng không được viết lên bảng thông báo đâu nhé." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Em hiểu rồi. Em cảm ơn cô." },
    ],
  },
  {
    id: "l8d5",
    studentName: "リン",
    partnerName: "郵便局の職員",
    title: "Gửi bưu kiện về Việt Nam",
    scene: "Ở bưu điện, Linh gửi một bưu kiện 2kg về Việt Nam và so cước đường hàng không với đường biển.",
    prepWordIds: ["l8v-kozutsumi", "l8v-koukuubin", "l8v-souryou"],
    lines: [
      { who: "student", jp: "すみません、この 小包《こづつみ》を ベトナムへ 送《おく》りたいです。", vi: "Xin lỗi, tôi muốn gửi bưu kiện này về Việt Nam." },
      { who: "teacher", jp: "重《おも》さは 二《に》キロです。送料《そうりょう》は、航空便《こうくうびん》は 二千八百円《にせんはっぴゃくえん》、船便《ふなびん》は 千二百円《せんにひゃくえん》です。", vi: "Trọng lượng là 2 kg. Cước phí: đường hàng không 2.800 yên, đường biển 1.200 yên." },
      { who: "student", jp: "何日《なんにち》ぐらい かかりますか。", vi: "Mất khoảng mấy ngày ạ?" },
      { who: "teacher", jp: "航空便《こうくうびん》は 一週間《いっしゅうかん》ぐらい、船便《ふなびん》は 一《いっ》か月《げつ》ぐらい かかります。", vi: "Đường hàng không khoảng 1 tuần, đường biển khoảng 1 tháng." },
      { who: "student", jp: "航空便《こうくうびん》で お願《ねが》いします。中身《なかみ》は 本《ほん》です。", vi: "Cho tôi gửi đường hàng không. Bên trong là sách." },
      { who: "teacher", jp: "じゃあ、この 紙《かみ》に 宛名《あてな》を 書《か》いてください。", vi: "Vậy hãy viết tên người nhận vào tờ giấy này." },
      { who: "teacher", jp: "一週間《いっしゅうかん》ぐらいで 届《とど》きます。", vi: "Khoảng 1 tuần sẽ đến nơi." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Tôi hiểu rồi. Cảm ơn bạn." },
    ],
  },
  {
    id: "l8d6",
    studentName: "リン",
    partnerName: "郵便局の職員",
    title: "Gửi thư đi Tokyo",
    scene: "Linh gửi một lá thư đi Tokyo: mua tem, viết mã bưu chính và hỏi hộp thư ở đâu.",
    prepWordIds: ["l8v-tegami", "l8v-kitte", "l8v-yuubinbangou"],
    lines: [
      { who: "student", jp: "すみません、この 手紙《てがみ》を 東京《とうきょう》へ 送《おく》りたいです。", vi: "Xin lỗi, tôi muốn gửi lá thư này đi Tokyo." },
      { who: "teacher", jp: "切手《きって》は 百十円《ひゃくじゅうえん》です。封筒《ふうとう》に 貼《は》ってください。", vi: "Tem là 110 yên. Hãy dán lên phong bì." },
      { who: "student", jp: "郵便番号《ゆうびんばんごう》も 書《か》きますか。", vi: "Có viết cả mã bưu chính không ạ?" },
      { who: "teacher", jp: "はい、封筒《ふうとう》に 郵便番号《ゆうびんばんごう》と 宛名《あてな》を 書《か》いてください。", vi: "Có, hãy viết mã bưu chính và tên người nhận lên phong bì." },
      { who: "student", jp: "ポストは どこですか。", vi: "Hộp thư ở đâu ạ?" },
      { who: "teacher", jp: "ポストは 入口《いりぐち》の 近《ちか》くです。手紙《てがみ》は 二日《ふつか》ぐらいで 届《とど》きます。", vi: "Hộp thư ở gần lối vào. Thư sẽ đến nơi trong khoảng 2 ngày." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Tôi hiểu rồi. Cảm ơn bạn." },
    ],
  },
];

export const L8_LISTENING: ListeningItem[] = [
  {
    id: "l8l1",
    title: "Nghe 1 · Hạn nộp khai báo địa chỉ",
    jp: "職員《しょくいん》は 言《い》いました。「引《ひ》っ越《こ》したら、二週間《にしゅうかん》までに 住所《じゅうしょ》を 届《とど》けなければなりません。」",
    vi: "Nhân viên nói: “Sau khi chuyển nhà, phải nộp khai báo địa chỉ trong vòng 2 tuần.”",
    question: "Sau khi chuyển nhà, Linh phải nộp khai báo địa chỉ trong thời hạn bao lâu?",
    options: ["1 tuần", "2 tuần", "1 tháng"],
    answer: 1,
    explain: "二週間までに届けなければなりません — phải nộp trong vòng 2 tuần (mẫu 〜なければなりません + 〜までに).",
  },
  {
    id: "l8l2",
    title: "Nghe 2 · Số thứ tự của Linh",
    jp: "番号《ばんごう》は 二十五番《にじゅうごばん》です。三番《さんばん》の 窓口《まどぐち》で 待《ま》ってください。",
    vi: "Số thứ tự là 25. Hãy chờ ở quầy số 3.",
    question: "Linh có số thứ tự mấy và chờ ở quầy nào?",
    options: ["Số 25, quầy 3", "Số 23, quầy 5", "Số 35, quầy 2"],
    answer: 0,
    explain: "番号は二十五番、三番の窓口 — số 25, quầy số 3, đúng số liệu xuyên suốt bài.",
  },
  {
    id: "l8l3",
    title: "Nghe 3 · Phí phiếu cư dân",
    jp: "住民票《じゅうみんひょう》は 三百円《さんびゃくえん》です。リンさんは 五百円《ごひゃくえん》を 出《だ》しました。お釣《つ》りは 二百円《にひゃくえん》です。",
    vi: "Phiếu cư dân là 300 yên. Linh đưa 500 yên. Tiền thối lại là 200 yên.",
    question: "Tiền thối lại là bao nhiêu?",
    options: ["100 yên", "200 yên", "300 yên"],
    answer: 1,
    explain: "500 − 300 = 200: お釣りは二百円です (ôn お釣り của Bài 2).",
  },
  {
    id: "l8l4",
    title: "Nghe 4 · Ngày nhận giấy chứng nhận",
    jp: "証明書《しょうめいしょ》は 三日後《みっかご》に できます。できたら、電話《でんわ》で 連絡《れんらく》します。",
    vi: "Giấy chứng nhận sẽ xong sau 3 ngày. Khi xong, tôi sẽ liên lạc bằng điện thoại.",
    question: "Khi giấy chứng nhận xong, văn phòng sẽ làm gì?",
    options: ["Gửi thư về nhà", "Liên lạc bằng điện thoại", "Dán lên bảng thông báo"],
    answer: 1,
    explain: "できたら、電話で連絡します — khi xong sẽ liên lạc bằng điện thoại (mẫu 〜たら).",
  },
  {
    id: "l8l5",
    title: "Nghe 5 · Quy định khi viết form",
    jp: "先生《せんせい》は 言《い》いました。「申請書《しんせいしょ》に 鉛筆《えんぴつ》で 書《か》いてはいけません。ペンで 書《か》いてください。」",
    vi: "Cô giáo nói: “Không được viết lên tờ đơn bằng bút chì. Hãy viết bằng bút bi.”",
    question: "Phải viết tờ đơn bằng gì?",
    options: ["Bút chì", "Bút bi", "Không cần viết"],
    answer: 1,
    explain: "鉛筆で書いてはいけません。ペンで書いてください — không được dùng bút chì, hãy dùng bút bi (mẫu 〜てはいけません).",
  },
  {
    id: "l8l6",
    title: "Nghe 6 · Chọn đường gửi bưu kiện",
    jp: "航空便《こうくうびん》は 二千八百円《にせんはっぴゃくえん》で、一週間《いっしゅうかん》ぐらい かかります。船便《ふなびん》は 千二百円《せんにひゃくえん》で、一《いっ》か月《げつ》ぐらい かかります。",
    vi: "Đường hàng không là 2.800 yên, mất khoảng 1 tuần. Đường biển là 1.200 yên, mất khoảng 1 tháng.",
    question: "Đường biển mất khoảng bao lâu?",
    options: ["1 tuần", "2 tuần", "1 tháng"],
    answer: 2,
    explain: "船便は一か月ぐらいかかります — đường biển mất khoảng 1 tháng.",
  },
  {
    id: "l8l7",
    title: "Nghe 7 · Tem thư đi Tokyo",
    jp: "切手《きって》は 百十円《ひゃくじゅうえん》です。手紙《てがみ》は 二日《ふつか》ぐらいで 届《とど》きます。",
    vi: "Tem là 110 yên. Thư sẽ đến nơi trong khoảng 2 ngày.",
    question: "Thư đi Tokyo mất khoảng mấy ngày thì đến?",
    options: ["2 ngày", "3 ngày", "1 tuần"],
    answer: 0,
    explain: "手紙は二日ぐらいで届きます — thư đến nơi trong khoảng 2 ngày (động từ 届く).",
  },
  {
    id: "l8l8",
    title: "Nghe 8 · Xin photocopy ở tòa thị chính",
    jp: "リンさんは 聞《き》きました。「コピーを してもいいですか。」職員《しょくいん》は「いいですよ。十円《じゅうえん》です」と 言《い》いました。",
    vi: "Linh hỏi: “Tôi photocopy có được không?” Nhân viên nói: “Được chứ. 10 yên.”",
    question: "Photocopy một tờ hết bao nhiêu?",
    options: ["10 yên", "100 yên", "300 yên"],
    answer: 0,
    explain: "コピーは十円です — photocopy 10 yên (mẫu 〜てもいいですか, ôn Bài 3).",
  },
];

export const L8_READING: ReadingData = {
  title: "Một ngày làm thủ tục của Linh",
  paragraphs: [
    "私《わたし》は リンです。先月《せんげつ》、新《あたら》しい 家《いえ》へ 引《ひ》っ越《こ》しました。今日《きょう》、市役所《しやくしょ》へ 行《い》きました。引《ひ》っ越《こ》したら、二週間《にしゅうかん》までに 住所《じゅうしょ》を 届《とど》けなければなりません。私《わたし》は 在留《ざいりゅう》カードと パスポートを 持《も》って 行《い》きました。番号《ばんごう》は 二十五番《にじゅうごばん》でした。三番《さんばん》の 窓口《まどぐち》で 住民票《じゅうみんひょう》を もらいました。三百円《さんびゃくえん》でした。",
    "午後《ごご》、学校《がっこう》の 事務室《じむしつ》へ 行《い》きました。在学証明書《ざいがくしょうめいしょ》を 申請《しんせい》しました。二百円《にひゃくえん》でした。証明書《しょうめいしょ》は 三日後《みっかご》、木曜日《もくようび》に できます。私《わたし》は 金曜日《きんようび》までに 証明書《しょうめいしょ》が 要《い》りますから、木曜日《もくようび》に 事務室《じむしつ》で 受《う》け取《と》ります。",
    "それから、郵便局《ゆうびんきょく》へ 行《い》きました。小包《こづつみ》を ベトナムへ 送《おく》りました。重《おも》さは 二《に》キロでした。航空便《こうくうびん》は 二千八百円《にせんはっぴゃくえん》で、一週間《いっしゅうかん》ぐらいで 届《とど》きます。船便《ふなびん》は 千二百円《せんにひゃくえん》ですが、一《いっ》か月《げつ》ぐらい かかります。私《わたし》は 航空便《こうくうびん》で 送《おく》りました。",
  ],
  questions: [
    {
      q: "リンさんは 市役所《しやくしょ》で 何《なに》を もらいましたか。",
      options: ["住民票《じゅうみんひょう》", "在学証明書《ざいがくしょうめいしょ》", "保険証《ほけんしょう》"],
      answer: 0,
      explain: "Đoạn 1: 三番の窓口で住民票をもらいました — ở quầy số 3, Linh nhận phiếu đăng ký cư dân.",
    },
    {
      q: "証明書《しょうめいしょ》は いつ できますか。",
      options: ["金曜日《きんようび》", "木曜日《もくようび》", "今日《きょう》"],
      answer: 1,
      explain: "Đoạn 2: 証明書は三日後、木曜日にできます — giấy chứng nhận xong vào thứ Năm (3 ngày sau), kịp hạn trước thứ Sáu.",
    },
    {
      q: "リンさんは 小包《こづつみ》を どう 送《おく》りましたか。",
      options: ["船便《ふなびん》で 送《おく》りました", "速達《そくたつ》で 送《おく》りました", "航空便《こうくうびん》で 送《おく》りました"],
      answer: 2,
      explain: "Đoạn 3: 私は航空便で送りました — Linh gửi đường hàng không: 2.800 yên, khoảng 1 tuần thì đến.",
    },
  ],
};

export const L8_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「市役所」の意味は？", options: ["bưu điện", "tòa thị chính", "bệnh viện", "văn phòng trường"], answer: 1, explain: "市役所 (しやくしょ) = tòa thị chính. Bưu điện là 郵便局, bệnh viện là 病院." },
  { type: "Chọn kanji theo cách đọc", q: "「しやくしょ」はどれですか。", options: ["市役所", "事務室", "職員室", "郵便局"], answer: 0, explain: "しやくしょ = 市役所. 事務室 là じむしつ, 職員室 là しょくいんしつ." },
  { type: "Điền vào câu", q: "住所《じゅうしょ》を 届《とど》け ＿＿ なりません。(phải nộp khai báo địa chỉ)", options: ["なければ", "ては", "までに", "たら"], answer: 0, explain: "Thể ない của 届ける là 届けない → 届けなければなりません = phải nộp." },
  { type: "Chọn nghĩa", q: "「送料」の意味は？", options: ["trọng lượng", "cước phí gửi", "số ngày", "kích thước"], answer: 1, explain: "送料 (そうりょう) = cước phí gửi. Trọng lượng là 重さ, số ngày là 日数." },
  { type: "Điền vào câu", q: "申請書《しんせいしょ》に 鉛筆《えんぴつ》で 書《か》い ＿＿ いけません。(không được viết)", options: ["なければ", "ては", "ても", "たら"], answer: 1, explain: "〜てはいけません = không được làm: 書いてはいけません." },
  { type: "Chọn cách đọc", q: "「郵便番号」の読み方は？", options: ["ゆうびんばんごう", "ゆうびんばんこう", "ようびんばんごう", "ゆうべんばんごう"], answer: 0, explain: "郵便番号 đọc là ゆうびんばんごう = mã bưu chính." },
  { type: "Điền vào câu", q: "金曜日《きんようび》 ＿＿ 証明書《しょうめいしょ》が 要《い》ります。(cần trước thứ Sáu)", options: ["まで", "までに", "から", "ぐらい"], answer: 1, explain: "Hạn chót dùng までに: 金曜日までに = trước thứ Sáu." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi nói bưu kiện sẽ đến nơi?", options: ["小包が送ります", "小包を届きます", "小包が届きます", "小包へ届けます"], answer: 2, explain: "届く là tự động từ: đồ đến nơi đi với が — 小包が届きます. 送る cần người gửi và を." },
  { type: "Chọn nghĩa", q: "「在学証明書」の意味は？", options: ["phiếu đăng ký cư dân", "giấy chứng nhận đang theo học", "thẻ cư trú", "đơn xin"], answer: 1, explain: "在学証明書 (ざいがくしょうめいしょ) = giấy chứng nhận đang theo học, xin ở 事務室." },
  { type: "Điền vào câu", q: "切手《きって》を 封筒《ふうとう》 ＿＿ 貼《は》ります。", options: ["を", "が", "に", "と"], answer: 2, explain: "Bề mặt dán lên đi với に: 封筒に切手を貼ります (giống ノートに書く)." },
];

export const L9_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l9-tim-viec",
    title: "Tìm việc & hồ sơ",
    items: [
      { id: "l9v-arubaito", jp: "アルバイト", reading: "アルバイト", vi: "việc làm thêm (baito)", ex: "コンビニで アルバイトを 探《さが》しています。", exVi: "Tôi đang tìm việc làm thêm ở konbini." },
      { id: "l9v-kyuujin", jp: "求人", reading: "きゅうじん", vi: "tin tuyển dụng / tuyển người", ex: "求人《きゅうじん》の 紙《かみ》を 読《よ》みます。", exVi: "Tôi đọc tờ tin tuyển dụng." },
      { id: "l9v-boshuu", jp: "募集", reading: "ぼしゅう", vi: "việc tuyển dụng / đang tuyển", ex: "この 店《みせ》は アルバイトを 募集《ぼしゅう》しています。", exVi: "Cửa hàng này đang tuyển nhân viên làm thêm." },
      { id: "l9v-oubo", jp: "応募", reading: "おうぼ", vi: "việc ứng tuyển / nộp hồ sơ xin việc", ex: "電話《でんわ》で 応募《おうぼ》します。", exVi: "Tôi ứng tuyển qua điện thoại." },
      { id: "l9v-rirekisho", jp: "履歴書", reading: "りれきしょ", vi: "sơ yếu lý lịch (CV xin việc ở Nhật)", ex: "履歴書《りれきしょ》を 書《か》きます。", exVi: "Tôi viết sơ yếu lý lịch." },
      { id: "l9v-mensetsu", jp: "面接", reading: "めんせつ", vi: "buổi phỏng vấn", ex: "面接《めんせつ》は 金曜日《きんようび》の 三時《さんじ》です。", exVi: "Buổi phỏng vấn là 3 giờ thứ Sáu." },
      { id: "l9v-saiyou", jp: "採用", reading: "さいよう", vi: "việc được nhận vào làm", ex: "採用《さいよう》の 連絡《れんらく》が 来《き》ました。", exVi: "Đã có thông báo được nhận vào làm." },
      { id: "l9v-keiken", jp: "経験", reading: "けいけん", vi: "kinh nghiệm", ex: "コンビニの 経験《けいけん》は ありません。", exVi: "Tôi chưa có kinh nghiệm làm ở konbini." },
      { id: "l9v-kibou", jp: "希望", reading: "きぼう", vi: "nguyện vọng / mong muốn (ca làm, ngày làm)", ex: "希望《きぼう》の シフトを 店長《てんちょう》に 言《い》います。", exVi: "Tôi nói ca làm mong muốn với quản lý." },
      { id: "l9v-tenchou", jp: "店長", reading: "てんちょう", vi: "quản lý cửa hàng / chủ tiệm", ex: "店長《てんちょう》に 質問《しつもん》します。", exVi: "Tôi hỏi quản lý cửa hàng." },
    ],
  },
  {
    id: "l9-ca-lam",
    title: "Ca làm & thời gian làm việc",
    items: [
      { id: "l9v-shift", jp: "シフト", reading: "シフト", vi: "ca làm / lịch làm việc theo ca", ex: "シフトは 週《しゅう》に 三回《さんかい》です。", exVi: "Ca làm là 3 buổi một tuần." },
      { id: "l9v-hayaban", jp: "早番", reading: "はやばん", vi: "ca sớm", ex: "早番《はやばん》は 九時《くじ》から 一時《いちじ》までです。", exVi: "Ca sớm từ 9 giờ đến 1 giờ." },
      { id: "l9v-osoban", jp: "遅番", reading: "おそばん", vi: "ca muộn / ca tối", ex: "遅番《おそばん》は 五時《ごじ》から 九時《くじ》までです。", exVi: "Ca muộn từ 5 giờ đến 9 giờ tối." },
      { id: "l9v-koutai", jp: "交代", reading: "こうたい", vi: "việc đổi ca / thay ca", ex: "ハナさんと 交代《こうたい》します。", exVi: "Tôi đổi ca với Hana." },
      { id: "l9v-heijitsu", jp: "平日", reading: "へいじつ", vi: "ngày thường (thứ 2–6)", ex: "平日《へいじつ》は 学校《がっこう》へ 行《い》きます。", exVi: "Ngày thường tôi đi học." },
      { id: "l9v-shuumatsu", jp: "週末", reading: "しゅうまつ", vi: "cuối tuần", ex: "週末《しゅうまつ》も 働《はたら》くことが できます。", exVi: "Cuối tuần tôi cũng có thể làm việc." },
      { id: "l9v-kyuukei", jp: "休憩", reading: "きゅうけい", vi: "nghỉ giải lao (trong ca làm)", ex: "休憩《きゅうけい》は 三十分《さんじゅっぷん》です。", exVi: "Nghỉ giải lao là 30 phút." },
      { id: "l9v-zangyou", jp: "残業", reading: "ざんぎょう", vi: "tăng ca / làm thêm giờ", ex: "今日《きょう》は 残業《ざんぎょう》が あります。", exVi: "Hôm nay có tăng ca." },
      { id: "l9v-shukkin", jp: "出勤", reading: "しゅっきん", vi: "việc đi làm (đến chỗ làm)", ex: "月曜日《げつようび》から 出勤《しゅっきん》します。", exVi: "Tôi bắt đầu đi làm từ thứ Hai." },
      { id: "l9v-taikin", jp: "退勤", reading: "たいきん", vi: "việc tan làm (rời chỗ làm)", ex: "九時《くじ》に 退勤《たいきん》します。", exVi: "9 giờ tối tôi tan làm." },
    ],
  },
  {
    id: "l9-luong",
    title: "Lương & phúc lợi",
    items: [
      { id: "l9v-jikyuu", jp: "時給", reading: "じきゅう", vi: "lương theo giờ", ex: "時給《じきゅう》は 千百円《せんひゃくえん》です。", exVi: "Lương theo giờ là 1.100 yên." },
      { id: "l9v-kyuuryou", jp: "給料", reading: "きゅうりょう", vi: "tiền lương (nói chung)", ex: "給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。", exVi: "Khi lương về, tôi sẽ tiết kiệm." },
      { id: "l9v-gekkyuu", jp: "月給", reading: "げっきゅう", vi: "lương theo tháng", ex: "月給《げっきゅう》は 五万二千八百円《ごまんにせんはっぴゃくえん》ぐらいです。", exVi: "Lương tháng khoảng 52.800 yên." },
      { id: "l9v-kyuuryoubi", jp: "給料日", reading: "きゅうりょうび", vi: "ngày trả lương", ex: "給料日《きゅうりょうび》は 二十五日《にじゅうごにち》です。", exVi: "Ngày trả lương là ngày 25." },
      { id: "l9v-koutsuuhi", jp: "交通費", reading: "こうつうひ", vi: "phí đi lại (chỗ làm hỗ trợ)", ex: "交通費《こうつうひ》は 一《いっ》か月《げつ》 五千円《ごせんえん》です。", exVi: "Phí đi lại là 5.000 yên một tháng." },
      { id: "l9v-teate", jp: "手当", reading: "てあて", vi: "phụ cấp (tăng ca, ca đêm…)", ex: "残業《ざんぎょう》の 手当《てあて》が あります。", exVi: "Có phụ cấp tăng ca." },
      { id: "l9v-furikomi", jp: "振込", reading: "ふりこみ", vi: "chuyển khoản (lương vào tài khoản)", ex: "給料《きゅうりょう》は 銀行《ぎんこう》に 振込《ふりこみ》です。", exVi: "Lương được chuyển khoản vào ngân hàng." },
      { id: "l9v-genkin", jp: "現金", reading: "げんきん", vi: "tiền mặt", ex: "現金《げんきん》では 払《はら》いません。", exVi: "Không trả bằng tiền mặt." },
      { id: "l9v-hoken", jp: "保険", reading: "ほけん", vi: "bảo hiểm", ex: "保険証《ほけんしょう》を 持《も》っています。", exVi: "Tôi có thẻ bảo hiểm." },
      { id: "l9v-zeikin", jp: "税金", reading: "ぜいきん", vi: "thuế", ex: "給料《きゅうりょう》から 税金《ぜいきん》を 払《はら》います。", exVi: "Thuế được trừ từ lương." },
    ],
  },
  {
    id: "l9-viec-o-cho-lam",
    title: "Công việc ở chỗ làm",
    items: [
      { id: "l9v-shigoto", jp: "仕事", reading: "しごと", vi: "công việc", ex: "仕事《しごと》は レジと 品出《しなだ》しです。", exVi: "Công việc là thu ngân và bày hàng." },
      { id: "l9v-reji", jp: "レジ", reading: "レジ", vi: "quầy thu ngân / máy tính tiền", ex: "レジを したり、品出《しなだ》しを したり します。", exVi: "Tôi vừa làm thu ngân, vừa bày hàng." },
      { id: "l9v-shinadashi", jp: "品出し", reading: "しなだし", vi: "việc bày hàng lên kệ", ex: "品出《しなだ》しは 大切《たいせつ》な 仕事《しごと》です。", exVi: "Bày hàng là công việc quan trọng." },
      { id: "l9v-souji", jp: "掃除", reading: "そうじ", vi: "việc dọn dẹp", ex: "退勤《たいきん》の 前《まえ》に 掃除《そうじ》します。", exVi: "Trước khi tan làm, tôi dọn dẹp." },
      { id: "l9v-sekkyaku", jp: "接客", reading: "せっきゃく", vi: "việc tiếp khách / phục vụ khách", ex: "接客《せっきゃく》は 日本語《にほんご》で します。", exVi: "Tiếp khách bằng tiếng Nhật." },
      { id: "l9v-chuumon", jp: "注文", reading: "ちゅうもん", vi: "việc đặt hàng (hàng hóa)", ex: "品物《しなもの》を 注文《ちゅうもん》します。", exVi: "Tôi đặt hàng hóa." },
      { id: "l9v-seifuku", jp: "制服", reading: "せいふく", vi: "đồng phục", ex: "制服《せいふく》を 着《き》て 働《はたら》きます。", exVi: "Tôi mặc đồng phục để làm việc." },
      { id: "l9v-nafuda", jp: "名札", reading: "なふだ", vi: "bảng tên (đeo khi làm)", ex: "名札《なふだ》を 付《つ》けます。", exVi: "Tôi đeo bảng tên." },
      { id: "l9v-manual", jp: "マニュアル", reading: "マニュアル", vi: "sổ tay hướng dẫn công việc", ex: "働《はたら》く 前《まえ》に マニュアルを 読《よ》みます。", exVi: "Trước khi làm, tôi đọc sổ tay hướng dẫn." },
      { id: "l9v-kenshuu", jp: "研修", reading: "けんしゅう", vi: "đào tạo / tập sự khi mới vào làm", ex: "研修《けんしゅう》は 一週間《いっしゅうかん》です。", exVi: "Tập sự là 1 tuần." },
    ],
  },
  {
    id: "l9-xin-nghi",
    title: "Xin nghỉ & đổi ca",
    items: [
      { id: "l9v-yasumi", jp: "休み", reading: "やすみ", vi: "ngày nghỉ / việc nghỉ", ex: "水曜日《すいようび》は 休《やす》みが ほしいです。", exVi: "Thứ Tư tôi muốn nghỉ." },
      { id: "l9v-kekkin", jp: "欠勤", reading: "けっきん", vi: "vắng làm (nghỉ làm hôm đó)", ex: "欠勤《けっきん》の 前《まえ》に 連絡《れんらく》しなければなりません。", exVi: "Trước khi vắng làm, phải liên lạc báo trước." },
      { id: "l9v-renraku", jp: "連絡", reading: "れんらく", vi: "liên lạc / báo tin", ex: "店長《てんちょう》に 電話《でんわ》で 連絡《れんらく》します。", exVi: "Tôi liên lạc với quản lý bằng điện thoại." },
      { id: "l9v-kawari", jp: "代わり", reading: "かわり", vi: "người thay ca / sự thay thế", ex: "代《か》わりの 人《ひと》は ハナさんです。", exVi: "Người thay ca là Hana." },
      { id: "l9v-riyuu", jp: "理由", reading: "りゆう", vi: "lý do", ex: "休《やす》みの 理由《りゆう》は 試験《しけん》です。", exVi: "Lý do xin nghỉ là kỳ thi." },
      { id: "l9v-yotei", jp: "予定", reading: "よてい", vi: "dự định / lịch đã định", ex: "来週《らいしゅう》から 働《はたら》く 予定《よてい》です。", exVi: "Tôi dự định bắt đầu làm từ tuần sau." },
      { id: "l9v-tsugou", jp: "都合", reading: "つごう", vi: "hoàn cảnh / sự thuận tiện cá nhân", ex: "都合《つごう》が 悪《わる》い 日《ひ》は 言《い》ってください。", exVi: "Ngày nào không tiện, hãy nói cho tôi biết." },
      { id: "l9v-muri", jp: "無理", reading: "むり", vi: "không thể / quá sức", ex: "試験《しけん》の 日《ひ》は 無理《むり》です。", exVi: "Ngày thi thì tôi không làm được." },
      { id: "l9v-kyuu", jp: "急", reading: "きゅう", vi: "gấp / đột xuất", ex: "急《きゅう》な 休《やす》みは 電話《でんわ》で 連絡《れんらく》します。", exVi: "Nghỉ đột xuất thì liên lạc bằng điện thoại." },
      { id: "l9v-onegai", jp: "お願い", reading: "おねがい", vi: "lời nhờ vả", ex: "交代《こうたい》の お願《ねが》いが あります。", exVi: "Tôi có một lời nhờ về việc đổi ca." },
    ],
  },
];

export const L9_VERBS: VerbItem[] = [
  { id: "l9vb-hataraku", jp: "働く", reading: "はたらく", group: "I", particle: "[Nơi] で 働く", structure: "[Chỗ làm] で [Thời gian] 働きます", masu: "働きます", te: "働いて", usage: "Nơi làm việc đi với で (nơi diễn ra hành động), KHÔNG dùng を: コンビニで働きます. アルバイト là danh từ — không nói アルバイトを働きます; muốn nhắc đến baito thì nói アルバイトをします hoặc アルバイトで働きます. Nhóm I đuôi く: はたらく → はたらきます / はたらいて.", vi: "làm việc", ex: "コンビニで 週《しゅう》に 三回《さんかい》 働《はたら》きます。", exVi: "Tôi làm việc ở konbini 3 buổi một tuần." },
  { id: "l9vb-kasegu", jp: "稼ぐ", reading: "かせぐ", group: "I", particle: "〜を 稼ぐ", structure: "[Số tiền] を 稼ぎます", masu: "稼ぎます", te: "稼いで", usage: "Kiếm tiền bằng sức lao động: số tiền kiếm được đi với を — 月に五万円を稼ぎます. Khác 給料をもらう (nhận lương): 稼ぐ nhấn vào việc tự làm ra tiền. Nhóm I đuôi ぐ: かせぐ → かせぎます, thể て là かせいで.", vi: "kiếm (tiền)", ex: "一《いっ》か月《げつ》に 五万円《ごまんえん》ぐらい 稼《かせ》ぎます。", exVi: "Một tháng tôi kiếm khoảng 50.000 yên." },
  { id: "l9vb-yatou", jp: "雇う", reading: "やとう", group: "I", particle: "〜を 雇う", structure: "[Chủ / cửa hàng] は [Người] を 雇います", masu: "雇います", te: "雇って", usage: "Đây là phía người thuê: chủ ngữ là cửa hàng / quản lý, người được thuê đi với を — 店は学生を雇います. Phía người đi làm không tự nói 雇う về mình; được nhận vào làm thì nói 採用されます hoặc 店長に雇ってもらいます. Nhóm I đuôi う: やとう → やとって.", vi: "thuê (người làm)", ex: "店長《てんちょう》は 学生《がくせい》を 雇《やと》います。", exVi: "Quản lý thuê sinh viên làm việc." },
  { id: "l9vb-kawaru", jp: "代わる", reading: "かわる", group: "I", particle: "〜と 代わる / 〜に 代わる", structure: "[Người thay] が [Người nghỉ] に 代わります", masu: "代わります", te: "代わって", usage: "Thay ca cho ai: người thay là chủ ngữ đi với が, người được thay đi với に — ハナさんが私に代わります. Khi NHỜ người khác thay cho mình thì dùng 代わってもらえますか (ngữ pháp bài này). Khác 交代する (hai bên đổi qua lại). Nhóm I đuôi る: かわる → かわって.", vi: "thay (ca) cho", ex: "ハナさんが 私《わたし》に 代《か》わります。", exVi: "Hana thay ca cho tôi." },
  { id: "l9vb-yameru", jp: "辞める", reading: "やめる", group: "II", particle: "〜を 辞める", structure: "[Việc làm] を 辞めます", masu: "辞めます", te: "辞めて", usage: "Nghỉ việc hẳn (không phải nghỉ 1 ngày): việc bỏ đi với を — アルバイトを辞めます. Phân biệt: 休む = nghỉ 1 buổi / 1 ngày, 辞める = thôi việc luôn. Nhóm II bỏ る: やめる → やめます / やめて.", vi: "nghỉ việc / thôi việc", ex: "試験《しけん》が 近《ちか》いですから、アルバイトを 辞《や》めます。", exVi: "Vì kỳ thi gần đến nên tôi sẽ nghỉ việc làm thêm." },
  { id: "l9vb-tameru", jp: "貯める", reading: "ためる", group: "II", particle: "〜を 貯める", structure: "[Tiền] を [Mục đích] のために 貯めます", masu: "貯めます", te: "貯めて", usage: "Tích lũy dần: tiền tích đi với を — お金を貯めます. Cặp với 貯金する (gửi tiết kiệm): 貯める là gom lại nói chung, 貯金する là gửi vào ngân hàng / để dành thành khoản. Nhóm II: ためる → ためます / ためて.", vi: "để dành / tích lũy (tiền)", ex: "お金《かね》を 貯《た》めます。", exVi: "Tôi để dành tiền." },
  { id: "l9vb-oubosuru", jp: "応募する", reading: "おうぼする", group: "III", particle: "〜に 応募する", structure: "[Tin tuyển dụng / chỗ làm] に 応募します", masu: "応募します", te: "応募して", usage: "Ứng tuyển vào đâu: chỗ ứng tuyển đi với に — この求人に応募します. Sau 応募 là 面接 (phỏng vấn), rồi mới đến 採用 (được nhận). Nhóm III: する → します / して.", vi: "ứng tuyển / nộp hồ sơ", ex: "コンビニの 求人《きゅうじん》に 応募《おうぼ》します。", exVi: "Tôi ứng tuyển vào tin tuyển dụng của konbini." },
  { id: "l9vb-mensetsusuru", jp: "面接する", reading: "めんせつする", group: "III", particle: "[Người phỏng vấn] と 面接する", structure: "[Quản lý] と 面接します", masu: "面接します", te: "面接して", usage: "Phỏng vấn: người cùng phỏng vấn đi với と. Phía ứng viên hay nói lịch sự là 面接を受けます (nhận buổi phỏng vấn). Đi phỏng vấn phải mang 履歴書 và 在留カード (ôn Bài 8). Nhóm III: する → します / して.", vi: "phỏng vấn", ex: "金曜日《きんようび》に 店長《てんちょう》と 面接《めんせつ》します。", exVi: "Thứ Sáu tôi phỏng vấn với quản lý." },
  { id: "l9vb-chikokusuru", jp: "遅刻する", reading: "ちこくする", group: "III", particle: "[Buổi làm / trường] に 遅刻する", structure: "[Ca làm] に 遅刻します", masu: "遅刻します", te: "遅刻して", usage: "Đi muộn: việc đến muộn đi với に — アルバイトに遅刻します. Ở Nhật, đi muộn mà không báo là lỗi nặng nhất của baito: 遅刻しそうな時は、前に電話で連絡しなければなりません (ôn Bài 8). Cặp đối là 早退する (về sớm). Nhóm III.", vi: "đi muộn", ex: "電車《でんしゃ》が 遅《おく》れて、アルバイトに 遅刻《ちこく》しました。", exVi: "Tàu bị trễ nên tôi đi làm muộn." },
  { id: "l9vb-zangyousuru", jp: "残業する", reading: "ざんぎょうする", group: "III", particle: "残業する", structure: "[Số giờ] 残業します", masu: "残業します", te: "残業して", usage: "Làm quá giờ của ca: số giờ tăng ca đặt trước 残業します — 一時間残業します. Tăng ca có 手当 (phụ cấp). Sinh viên làm thêm không nên nhận 残業 nhiều vào tuần có 試験 — nói trước với 店長. Nhóm III: する → します / して.", vi: "tăng ca / làm thêm giờ", ex: "今日《きょう》は 一時間《いちじかん》 残業《ざんぎょう》します。", exVi: "Hôm nay tôi tăng ca 1 giờ." },
];

export const L9_KANJI: KanjiItem[] = [
  { char: "働", on: "ドウ", kun: "はたら・く", vi: "làm việc", compounds: [
    { jp: "働く", reading: "はたらく", vi: "làm việc", inLesson: true },
  ]},
  { char: "給", on: "キュウ", kun: "—", vi: "cấp / lương", compounds: [
    { jp: "給料", reading: "きゅうりょう", vi: "tiền lương", inLesson: true },
    { jp: "時給", reading: "じきゅう", vi: "lương theo giờ", inLesson: true },
    { jp: "月給", reading: "げっきゅう", vi: "lương tháng", inLesson: true },
  ]},
  { char: "料", on: "リョウ", kun: "—", vi: "phí / nguyên liệu", compounds: [
    { jp: "給料", reading: "きゅうりょう", vi: "tiền lương", inLesson: true },
    { jp: "送料", reading: "そうりょう", vi: "cước phí gửi (Bài 8)", inLesson: true },
    { jp: "料理", reading: "りょうり", vi: "món ăn / nấu ăn (Bài 5)", inLesson: true },
  ]},
  { char: "求", on: "キュウ", kun: "もと・める", vi: "tìm kiếm / yêu cầu", compounds: [
    { jp: "求人", reading: "きゅうじん", vi: "tin tuyển dụng", inLesson: true },
  ]},
  { char: "募", on: "ボ", kun: "つの・る", vi: "tuyển / chiêu mộ", compounds: [
    { jp: "募集", reading: "ぼしゅう", vi: "tuyển dụng", inLesson: true },
    { jp: "応募", reading: "おうぼ", vi: "ứng tuyển", inLesson: true },
  ]},
  { char: "履", on: "リ", kun: "は・く", vi: "mang (giày) / lý lịch", compounds: [
    { jp: "履歴書", reading: "りれきしょ", vi: "sơ yếu lý lịch", inLesson: true },
  ]},
  { char: "歴", on: "レキ", kun: "—", vi: "trải qua / lịch sử cá nhân", compounds: [
    { jp: "履歴書", reading: "りれきしょ", vi: "sơ yếu lý lịch", inLesson: true },
  ]},
  { char: "面", on: "メン", kun: "おもて", vi: "mặt / diện", compounds: [
    { jp: "面接", reading: "めんせつ", vi: "phỏng vấn", inLesson: true },
  ]},
  { char: "接", on: "セツ", kun: "つ・ぐ", vi: "tiếp xúc / tiếp đón", compounds: [
    { jp: "面接", reading: "めんせつ", vi: "phỏng vấn", inLesson: true },
    { jp: "接客", reading: "せっきゃく", vi: "tiếp khách", inLesson: true },
  ]},
  { char: "採", on: "サイ", kun: "と・る", vi: "nhận / lấy vào", compounds: [
    { jp: "採用", reading: "さいよう", vi: "được nhận vào làm", inLesson: true },
  ]},
  { char: "経", on: "ケイ", kun: "へ・る", vi: "trải qua", compounds: [
    { jp: "経験", reading: "けいけん", vi: "kinh nghiệm", inLesson: true },
  ]},
  { char: "験", on: "ケン", kun: "—", vi: "thử / kiểm chứng", compounds: [
    { jp: "経験", reading: "けいけん", vi: "kinh nghiệm", inLesson: true },
    { jp: "試験", reading: "しけん", vi: "kỳ thi (Bài 1)", inLesson: true },
  ]},
  { char: "店", on: "テン", kun: "みせ", vi: "cửa hàng", compounds: [
    { jp: "店長", reading: "てんちょう", vi: "quản lý cửa hàng", inLesson: true },
    { jp: "店", reading: "みせ", vi: "cửa hàng (Bài 2)", inLesson: true },
  ]},
  { char: "長", on: "チョウ", kun: "なが・い", vi: "dài / người đứng đầu", compounds: [
    { jp: "店長", reading: "てんちょう", vi: "quản lý cửa hàng", inLesson: true },
  ]},
  { char: "残", on: "ザン", kun: "のこ・る", vi: "còn lại", compounds: [
    { jp: "残業", reading: "ざんぎょう", vi: "tăng ca", inLesson: true },
  ]},
  { char: "業", on: "ギョウ", kun: "わざ", vi: "nghiệp / công việc", compounds: [
    { jp: "残業", reading: "ざんぎょう", vi: "tăng ca", inLesson: true },
    { jp: "授業", reading: "じゅぎょう", vi: "tiết học (Bài 1)", inLesson: true },
  ]},
  { char: "遅", on: "チ", kun: "おく・れる / おそ・い", vi: "muộn / chậm", compounds: [
    { jp: "遅刻", reading: "ちこく", vi: "đi muộn", inLesson: true },
    { jp: "遅い", reading: "おそい", vi: "muộn / chậm (Bài 3)", inLesson: true },
    { jp: "遅番", reading: "おそばん", vi: "ca muộn", inLesson: true },
  ]},
  { char: "貯", on: "チョ", kun: "た・める", vi: "để dành / trữ", compounds: [
    { jp: "貯金", reading: "ちょきん", vi: "tiết kiệm / tiền gửi", inLesson: true },
    { jp: "貯める", reading: "ためる", vi: "để dành (tiền)", inLesson: true },
  ]},
  { char: "希", on: "キ", kun: "—", vi: "mong / hiếm", compounds: [
    { jp: "希望", reading: "きぼう", vi: "nguyện vọng", inLesson: true },
  ]},
  { char: "望", on: "ボウ", kun: "のぞ・む", vi: "mong muốn", compounds: [
    { jp: "希望", reading: "きぼう", vi: "nguyện vọng", inLesson: true },
  ]},
];

export const L9_CANDO: { jp: string; vi: string }[] = [
  { jp: "求人《きゅうじん》を 見《み》て、電話《でんわ》で 応募《おうぼ》できます。", vi: "Đọc được tin tuyển dụng và ứng tuyển qua điện thoại." },
  { jp: "面接《めんせつ》で 希望《きぼう》の シフトと 時給《じきゅう》が 聞《き》けます。", vi: "Trong buổi phỏng vấn, nói được ca làm mong muốn và hỏi được lương theo giờ." },
  { jp: "レジと 品出《しなだ》しと 掃除《そうじ》の 仕事《しごと》が 分《わ》かります。", vi: "Hiểu và làm được các công việc ở chỗ làm: thu ngân, bày hàng, dọn dẹp, tiếp khách." },
  { jp: "「水曜日《すいようび》、代《か》わってもらえますか」と 頼《たの》めます。", vi: "Nhờ được đồng nghiệp đổi ca một cách lịch sự." },
  { jp: "休《やす》む 前《まえ》に、店長《てんちょう》に 電話《でんわ》で 連絡《れんらく》できます。", vi: "Biết liên lạc báo nghỉ / báo muộn cho quản lý trước giờ làm." },
];

export const L9_GRAMMAR: GrammarItem[] = [
  {
    id: "l9g-kotoga",
    title: "Có thể làm: 〜ことができます",
    formula: "Động từ thể từ điển + ことができます",
    useVi: "\"Có thể làm ~\": dùng khi nói khả năng và lịch làm được trong phỏng vấn — 週末も働くことができます (cuối tuần em cũng làm được). Dạng phủ định: 働くことができません. Đây là mẫu lịch sự, trang trọng hơn thể khả năng ngắn.",
    examples: [
      { jp: "週末《しゅうまつ》も 働《はたら》くことが できます。", vi: "Cuối tuần tôi cũng có thể làm việc." },
      { jp: "平日《へいじつ》は 学校《がっこう》ですから、働《はたら》くことが できません。", vi: "Ngày thường tôi phải đi học nên không thể làm việc." },
      { jp: "日本語《にほんご》で 接客《せっきゃく》することが できます。", vi: "Tôi có thể tiếp khách bằng tiếng Nhật." },
    ],
    dialogueJp: "週末《しゅうまつ》も 働《はたら》くことが できます。",
    dialogueVi: "Cuối tuần em cũng có thể làm việc ạ. (Hội thoại 2)",
  },
  {
    id: "l9g-tameni",
    title: "Để (mục đích): 〜ために",
    formula: "Động từ thể từ điển + ために ・ Danh từ + のために",
    useVi: "\"Để làm ~ / vì ~\": câu hỏi kinh điển của mọi buổi phỏng vấn baito là 何のために働きたいですか (em muốn làm việc để làm gì). Trả lời bằng 〜ために + động từ chính: お金を貯めるために働きます.",
    examples: [
      { jp: "お金《かね》を 貯《た》めるために 働《はたら》きます。", vi: "Tôi làm việc để để dành tiền." },
      { jp: "日本語《にほんご》の 経験《けいけん》のために、コンビニで 働《はたら》きます。", vi: "Để có kinh nghiệm (dùng) tiếng Nhật, tôi làm việc ở konbini." },
      { jp: "試験《しけん》のために、今週《こんしゅう》は 休《やす》みます。", vi: "Vì kỳ thi, tuần này tôi xin nghỉ." },
    ],
    dialogueJp: "お金《かね》を 貯《た》めるために 働《はたら》きたいです。",
    dialogueVi: "Em muốn làm việc để để dành tiền ạ. (Hội thoại 2)",
  },
  {
    id: "l9g-yotei",
    title: "Dự định / lịch đã định: 〜予定です",
    formula: "Động từ thể từ điển + 予定です ・ Danh từ + の予定です",
    useVi: "\"Dự định / theo lịch là ~\": khác 〜たいです (muốn) và 〜つもりです (ý định cá nhân) — 予定です là việc đã được sắp vào lịch, hay dùng cho lịch làm: 来週から働く予定です (theo lịch, tuần sau bắt đầu làm).",
    examples: [
      { jp: "来週《らいしゅう》の 月曜日《げつようび》から 働《はたら》く 予定《よてい》です。", vi: "Tôi dự định bắt đầu làm từ thứ Hai tuần sau." },
      { jp: "面接《めんせつ》は 金曜日《きんようび》の 予定《よてい》です。", vi: "Buổi phỏng vấn dự định vào thứ Sáu." },
      { jp: "今日《きょう》は 残業《ざんぎょう》の 予定《よてい》は ありません。", vi: "Hôm nay không có lịch tăng ca." },
    ],
    dialogueJp: "来週《らいしゅう》の 月曜日《げつようび》から 働《はたら》く 予定《よてい》です。",
    dialogueVi: "Theo lịch, em bắt đầu làm từ thứ Hai tuần sau ạ. (Hội thoại 2)",
  },
  {
    id: "l9g-tari",
    title: "Liệt kê việc làm: 〜たり〜たりします",
    formula: "Động từ thể た (bỏ た) + り、〜たり します",
    useVi: "\"Nào là ~, nào là ~\": liệt kê một vài việc tiêu biểu trong ca làm, không cần kể hết — レジをしたり、品出しをしたりします. Cách chia giống thể た: する → したり, 読む → 読んだり.",
    examples: [
      { jp: "レジを したり、品出《しなだ》しを したり します。", vi: "Tôi vừa làm thu ngân, vừa bày hàng." },
      { jp: "掃除《そうじ》したり、注文《ちゅうもん》したり します。", vi: "Tôi vừa dọn dẹp, vừa đặt hàng." },
      { jp: "休《やす》みの 日《ひ》は 勉強《べんきょう》したり、本《ほん》を 読《よ》んだり します。", vi: "Ngày nghỉ tôi khi thì học, khi thì đọc sách." },
    ],
    dialogueJp: "レジを したり、品出《しなだ》しを したり します。",
    dialogueVi: "Công việc là vừa làm thu ngân, vừa bày hàng ạ. (Hội thoại 3)",
  },
  {
    id: "l9g-maeni",
    title: "Trước khi: 〜前に",
    formula: "Động từ thể từ điển + 前に ・ Danh từ + の前に",
    useVi: "\"Trước khi ~\": động từ luôn ở thể từ điển dù việc chính đã xảy ra — 働く前にマニュアルを読みます (trước khi làm, đọc sổ tay). Ở chỗ làm, mẫu này đi với mọi quy tắc báo trước: 休む前に連絡します.",
    examples: [
      { jp: "働《はたら》く 前《まえ》に、マニュアルを 読《よ》みます。", vi: "Trước khi làm việc, tôi đọc sổ tay hướng dẫn." },
      { jp: "退勤《たいきん》の 前《まえ》に 掃除《そうじ》します。", vi: "Trước khi tan làm, tôi dọn dẹp." },
      { jp: "休《やす》む 前《まえ》に、店長《てんちょう》に 連絡《れんらく》します。", vi: "Trước khi nghỉ, tôi liên lạc với quản lý." },
    ],
    dialogueJp: "働《はたら》く 前《まえ》に、マニュアルを 読《よ》んでください。",
    dialogueVi: "Trước khi làm việc, hãy đọc sổ tay hướng dẫn nhé. (Hội thoại 3)",
  },
  {
    id: "l9g-nagara",
    title: "Vừa ~ vừa ~: 〜ながら",
    formula: "Động từ thể ます (bỏ ます) + ながら",
    useVi: "\"Vừa làm A vừa làm B\" — cùng một người làm hai việc cùng lúc: 勉強しながら働きます (vừa học vừa làm thêm) là câu chuyện của mọi sinh viên baito. Việc chính đặt ở cuối câu.",
    examples: [
      { jp: "学校《がっこう》で 勉強《べんきょう》しながら、コンビニで 働《はたら》きます。", vi: "Tôi vừa học ở trường, vừa làm việc ở konbini." },
      { jp: "日本語《にほんご》を 習《なら》いながら 働《はたら》きます。", vi: "Tôi vừa học tiếng Nhật, vừa làm việc." },
      { jp: "音楽《おんがく》を 聞《き》きながら 掃除《そうじ》します。", vi: "Tôi vừa nghe nhạc, vừa dọn dẹp." },
    ],
    dialogueJp: "リンさんは 学校《がっこう》で 勉強《べんきょう》しながら、ここで 働《はたら》きますね。",
    dialogueVi: "Linh vừa học ở trường, vừa làm việc ở đây nhỉ. (Hội thoại 6)",
  },
  {
    id: "l9g-temoraemasu",
    title: "Nhờ ai làm cho (lịch sự): 〜てもらえますか",
    formula: "Động từ thể て + もらえますか",
    useVi: "\"Bạn làm ~ giúp tôi được không?\": nhờ vả lịch sự hơn 〜てください, là mẫu chuẩn khi nhờ đổi ca — 代わってもらえますか (bạn thay ca giúp tôi được không). Đồng ý: いいですよ; từ chối khéo: すみません、その日は都合が悪いです.",
    examples: [
      { jp: "水曜日《すいようび》、代《か》わってもらえますか。", vi: "Thứ Tư, bạn thay ca giúp tôi được không?" },
      { jp: "この 仕事《しごと》を 教《おし》えてもらえますか。", vi: "Bạn chỉ cho tôi công việc này được không?" },
      { jp: "シフトを 見《み》せてもらえますか。", vi: "Cho tôi xem lịch ca được không?" },
    ],
    dialogueJp: "水曜日《すいようび》、代《か》わってもらえますか。",
    dialogueVi: "Thứ Tư, bạn thay ca giúp tôi được không? (Hội thoại 4)",
  },
  {
    id: "l9g-tara-l9",
    title: "Khi ~ thì: 〜たら ở chỗ làm (ôn Bài 8)",
    formula: "Động từ thể た + ら",
    useVi: "Mẫu 〜たら đã học ở Bài 8 (thủ tục), dùng lại ở chỗ làm: nói về việc sẽ làm khi lương về, khi ca xong — 給料が入ったら、貯金します. Ôn xoắn ốc: cùng một mẫu, bối cảnh mới là tiền lương.",
    examples: [
      { jp: "給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。", vi: "Khi lương về, tôi sẽ tiết kiệm." },
      { jp: "仕事《しごと》が 終《お》わったら、退勤《たいきん》します。", vi: "Khi công việc xong, tôi tan làm." },
      { jp: "分《わ》からないことが あったら、店長《てんちょう》に 聞《き》いてください。", vi: "Nếu có gì không hiểu, hãy hỏi quản lý." },
    ],
    dialogueJp: "給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。",
    dialogueVi: "Khi lương về, em sẽ tiết kiệm ạ. (Hội thoại 6)",
  },
];

export const L9_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "コンビニを 働《はたら》きます。",
    right: "コンビニで 働《はたら》きます。",
    why: "働く là hành động diễn ra tại nơi làm việc nên nơi chốn đi với で, không dùng を. を chỉ dùng khi có tân ngữ thật như お金を稼ぐ.",
  },
  {
    wrong: "アルバイトを 働《はたら》きます。",
    right: "アルバイトを します。/ コンビニで 働《はたら》きます。",
    why: "アルバイト là danh từ chỉ việc làm thêm, không phải tân ngữ của 働く. Muốn nói 'đi làm thêm' thì dùng アルバイトをする, còn nói nơi làm thì dùng 働く.",
  },
  {
    wrong: "時給《とききゅう》は 千百円《せんひゃくえん》です。",
    right: "時給《じきゅう》は 千百円《せんひゃくえん》です。",
    why: "時給 đọc là じきゅう — chữ 時 ở đây đọc ジ, không đọc とき. Đây là cách đọc phải nhớ cả cụm, giống 市役所 (しやくしょ) ở Bài 8.",
  },
  {
    wrong: "水曜日《すいようび》は 私《わたし》が 代《か》わります。(khi nhờ Hana thay ca cho mình)",
    right: "水曜日《すいようび》、代《か》わってもらえますか。",
    why: "私が代わります nghĩa là 'tôi sẽ thay ca (cho bạn)' — ngược hẳn ý nhờ vả. Khi nhờ người khác thay cho mình, phải dùng 〜てもらえますか.",
  },
];

export const L9_DIALOGUES: Dialogue[] = [
  {
    id: "l9d1",
    studentName: "リン",
    partnerName: "店長",
    title: "Hỏi về tin tuyển dụng ở konbini",
    scene: "Linh thấy tờ tuyển dụng ở konbini gần trường (ôn Bài 2), vào hỏi quản lý và ứng tuyển qua điện thoại hôm trước đã được hẹn đến gặp.",
    prepWordIds: ["l9v-kyuujin", "l9v-boshuu", "l9vb-oubosuru"],
    lines: [
      { who: "student", jp: "すみません、求人《きゅうじん》の 紙《かみ》を 見《み》ました。アルバイトを 募集《ぼしゅう》していますか。", vi: "Xin lỗi, tôi đã xem tờ tin tuyển dụng. Cửa hàng có đang tuyển nhân viên làm thêm không ạ?" },
      { who: "teacher", jp: "はい、募集《ぼしゅう》しています。電話《でんわ》で 応募《おうぼ》しましたか。", vi: "Có, đang tuyển. Bạn đã ứng tuyển qua điện thoại chưa?" },
      { who: "student", jp: "はい、昨日《きのう》 応募《おうぼ》しました。リンです。", vi: "Rồi ạ, tôi ứng tuyển hôm qua. Tôi là Linh." },
      { who: "teacher", jp: "リンさんですね。面接《めんせつ》は 金曜日《きんようび》の 三時《さんじ》です。履歴書《りれきしょ》を 持《も》って 来《き》てください。", vi: "Bạn Linh đúng không. Buổi phỏng vấn là 3 giờ thứ Sáu. Hãy mang theo sơ yếu lý lịch." },
      { who: "student", jp: "在留《ざいりゅう》カードも 要《い》りますか。", vi: "Có cần thẻ cư trú nữa không ạ?" },
      { who: "teacher", jp: "はい、在留《ざいりゅう》カードも 持《も》って 来《き》てください。", vi: "Có, hãy mang theo cả thẻ cư trú." },
      { who: "student", jp: "分《わ》かります。金曜日《きんようび》に 来《き》ます。ありがとうございます。", vi: "Tôi hiểu rồi. Thứ Sáu tôi sẽ đến. Cảm ơn bạn." },
    ],
  },
  {
    id: "l9d2",
    studentName: "リン",
    partnerName: "店長",
    title: "Phỏng vấn với quản lý",
    scene: "Chiều thứ Sáu, Linh phỏng vấn với quản lý: nói ca làm mong muốn, hỏi lương theo giờ — các con số của bài bắt đầu từ đây.",
    prepWordIds: ["l9v-mensetsu", "l9v-jikyuu", "l9v-kibou"],
    lines: [
      { who: "teacher", jp: "リンさん、コンビニの 経験《けいけん》は ありますか。", vi: "Linh này, bạn có kinh nghiệm làm ở konbini không?" },
      { who: "student", jp: "いいえ、経験《けいけん》は ありません。でも、日本語《にほんご》を 勉強《べんきょう》しています。", vi: "Dạ không, tôi chưa có kinh nghiệm. Nhưng tôi đang học tiếng Nhật ạ." },
      { who: "teacher", jp: "何《なん》のために 働《はたら》きたいですか。", vi: "Bạn muốn làm việc để làm gì?" },
      { who: "student", jp: "お金《かね》を 貯《た》めるために 働《はたら》きたいです。", vi: "Tôi muốn làm việc để để dành tiền ạ." },
      { who: "teacher", jp: "希望《きぼう》の シフトは？", vi: "Ca làm mong muốn của bạn là gì?" },
      { who: "student", jp: "週《しゅう》に 三回《さんかい》、遅番《おそばん》が いいです。週末《しゅうまつ》も 働《はたら》くことが できます。", vi: "Tôi muốn làm ca muộn, 3 buổi một tuần. Cuối tuần tôi cũng có thể làm việc ạ." },
      { who: "teacher", jp: "時給《じきゅう》は 千百円《せんひゃくえん》です。交通費《こうつうひ》も あります。来週《らいしゅう》の 月曜日《げつようび》から 働《はたら》く 予定《よてい》です。いいですか。", vi: "Lương theo giờ là 1.100 yên. Cũng có phí đi lại. Theo lịch, bạn bắt đầu làm từ thứ Hai tuần sau. Được không?" },
      { who: "student", jp: "はい、お願《ねが》いします。ありがとうございます。", vi: "Vâng, tôi xin nhờ ạ. Cảm ơn bạn." },
    ],
  },
  {
    id: "l9d3",
    studentName: "リン",
    partnerName: "先輩のハナ",
    partnerIsStudent: true,
    title: "Ngày đầu đi làm — buổi tập sự",
    scene: "Thứ Hai, Linh bắt đầu đi làm. Hana, đàn chị ở chỗ làm, hướng dẫn công việc trong tuần tập sự (研修).",
    prepWordIds: ["l9v-kenshuu", "l9v-manual", "l9v-seifuku"],
    lines: [
      { who: "teacher", jp: "リンさん、今日《きょう》から 研修《けんしゅう》です。一週間《いっしゅうかん》です。", vi: "Linh này, từ hôm nay là tập sự nhé. Tập sự trong 1 tuần." },
      { who: "student", jp: "はい、お願《ねが》いします。仕事《しごと》は 何《なに》ですか。", vi: "Vâng, em nhờ chị ạ. Công việc gồm những gì ạ?" },
      { who: "teacher", jp: "レジを したり、品出《しなだ》しを したり します。掃除《そうじ》も します。", vi: "Vừa làm thu ngân, vừa bày hàng. Cũng dọn dẹp nữa." },
      { who: "teacher", jp: "働《はたら》く 前《まえ》に、マニュアルを 読《よ》んでください。", vi: "Trước khi làm việc, hãy đọc sổ tay hướng dẫn nhé." },
      { who: "student", jp: "制服《せいふく》は どこですか。", vi: "Đồng phục ở đâu ạ?" },
      { who: "teacher", jp: "制服《せいふく》は あそこです。名札《なふだ》も 付《つ》けてください。", vi: "Đồng phục ở đằng kia. Hãy đeo cả bảng tên nhé." },
      { who: "student", jp: "分《わ》かります。頑張《がんば》ります。", vi: "Em hiểu rồi. Em sẽ cố gắng ạ." },
    ],
  },
  {
    id: "l9d4",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Nhờ đổi ca vì có kỳ thi",
    scene: "Thứ Tư tuần sau Linh có kỳ thi ở trường (ôn Bài 1), nên nhờ Hana thay ca giúp.",
    prepWordIds: ["l9v-koutai", "l9v-kawari", "l9v-riyuu"],
    lines: [
      { who: "student", jp: "ハナさん、すみません、お願《ねが》いが あります。", vi: "Hana ơi, xin lỗi, tôi có một việc muốn nhờ." },
      { who: "teacher", jp: "何《なに》ですか。", vi: "Việc gì thế?" },
      { who: "student", jp: "来週《らいしゅう》の 水曜日《すいようび》は 学校《がっこう》の 試験《しけん》です。水曜日《すいようび》、代《か》わってもらえますか。", vi: "Thứ Tư tuần sau tôi có kỳ thi ở trường. Thứ Tư, bạn thay ca giúp tôi được không?" },
      { who: "teacher", jp: "いいですよ。水曜日《すいようび》は 私《わたし》が 代《か》わります。", vi: "Được chứ. Thứ Tư tôi sẽ thay ca cho bạn." },
      { who: "student", jp: "ありがとうございます。土曜日《どようび》は 私《わたし》が 代《か》わります。", vi: "Cảm ơn bạn nhiều. Thứ Bảy tôi sẽ thay ca lại cho bạn." },
      { who: "teacher", jp: "助《たす》かります。試験《しけん》、頑張《がんば》ってください。", vi: "Vậy thì tốt quá. Kỳ thi cố gắng lên nhé." },
      { who: "student", jp: "はい、ありがとうございます。店長《てんちょう》にも 連絡《れんらく》します。", vi: "Vâng, cảm ơn bạn. Tôi cũng sẽ báo cho quản lý." },
    ],
  },
  {
    id: "l9d5",
    studentName: "リン",
    partnerName: "店長",
    title: "Gọi điện xin nghỉ vì bị sốt",
    scene: "Sáng nay Linh bị sốt 38 độ (ôn Bài 7). Trước giờ làm, Linh gọi điện cho quản lý để xin nghỉ đúng quy định (ôn Bài 8).",
    prepWordIds: ["l9v-kekkin", "l9v-renraku", "l9v-kyuu"],
    lines: [
      { who: "student", jp: "もしもし、店長《てんちょう》ですか。リンです。", vi: "Alo, có phải quản lý không ạ? Tôi là Linh." },
      { who: "teacher", jp: "はい、リンさん。どうしましたか。", vi: "Vâng, Linh à. Có chuyện gì vậy?" },
      { who: "student", jp: "今日《きょう》、熱《ねつ》が あります。三十八度《さんじゅうはちど》です。病院《びょういん》へ 行《い》きます。", vi: "Hôm nay tôi bị sốt, 38 độ. Tôi sẽ đi bệnh viện ạ." },
      { who: "teacher", jp: "そうですか。今日《きょう》の シフトは 休《やす》んでください。", vi: "Vậy à. Ca hôm nay bạn hãy nghỉ đi." },
      { who: "student", jp: "すみません。急《きゅう》な 休《やす》みで すみません。", vi: "Tôi xin lỗi. Xin lỗi vì nghỉ đột xuất ạ." },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》です。代《か》わりの 人《ひと》は ハナさんに 頼《たの》みます。", vi: "Không sao đâu. Người thay ca tôi sẽ nhờ Hana." },
      { who: "student", jp: "ありがとうございます。明日《あした》、また 連絡《れんらく》します。", vi: "Cảm ơn quản lý. Ngày mai tôi sẽ liên lạc lại ạ." },
    ],
  },
  {
    id: "l9d6",
    studentName: "リン",
    partnerName: "店長",
    title: "Ngày trả lương đầu tiên",
    scene: "Ngày 25, ngày trả lương đầu tiên. Quản lý giải thích về lương tháng, chuyển khoản và kế hoạch của Linh.",
    prepWordIds: ["l9v-kyuuryoubi", "l9v-gekkyuu", "l9v-furikomi"],
    lines: [
      { who: "teacher", jp: "リンさん、今日《きょう》は 給料日《きゅうりょうび》です。給料《きゅうりょう》は 銀行《ぎんこう》に 振込《ふりこみ》です。", vi: "Linh này, hôm nay là ngày trả lương. Lương được chuyển khoản vào ngân hàng nhé." },
      { who: "student", jp: "月給《げっきゅう》は いくらですか。", vi: "Lương tháng là bao nhiêu ạ?" },
      { who: "teacher", jp: "五万二千八百円《ごまんにせんはっぴゃくえん》です。交通費《こうつうひ》は 五千円《ごせんえん》です。", vi: "Là 52.800 yên. Phí đi lại là 5.000 yên." },
      { who: "student", jp: "分《わ》かります。給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。", vi: "Tôi hiểu rồi. Khi lương về, tôi sẽ tiết kiệm." },
      { who: "teacher", jp: "リンさんは 学校《がっこう》で 勉強《べんきょう》しながら、ここで 働《はたら》きますね。", vi: "Linh vừa học ở trường, vừa làm việc ở đây nhỉ." },
      { who: "student", jp: "はい。仕事《しごと》も 日本語《にほんご》の 勉強《べんきょう》に なります。", vi: "Vâng ạ. Công việc cũng giúp em học tiếng Nhật." },
      { who: "teacher", jp: "これからも 頑張《がんば》ってください。", vi: "Từ giờ cũng cố gắng nhé." },
      { who: "student", jp: "はい、ありがとうございます。", vi: "Vâng, em cảm ơn ạ." },
    ],
  },
];

export const L9_LISTENING: ListeningItem[] = [
  {
    id: "l9l1",
    title: "Nghe 1 · Ca làm của Linh",
    jp: "リンさんは コンビニで 働《はたら》きます。シフトは 週《しゅう》に 三回《さんかい》、遅番《おそばん》です。五時《ごじ》から 九時《くじ》までです。",
    vi: "Linh làm việc ở konbini. Ca làm là 3 buổi một tuần, ca muộn, từ 5 giờ đến 9 giờ tối.",
    question: "Ca làm của Linh là ca nào, từ mấy giờ đến mấy giờ?",
    options: ["Ca sớm, 9 giờ – 1 giờ", "Ca muộn, 5 giờ – 9 giờ tối", "Ca muộn, 3 giờ – 7 giờ tối"],
    answer: 1,
    explain: "遅番で、五時から九時まで — ca muộn, từ 5 giờ đến 9 giờ tối, đúng số liệu xuyên suốt bài.",
  },
  {
    id: "l9l2",
    title: "Nghe 2 · Lương theo giờ",
    jp: "店長《てんちょう》は 言《い》いました。「時給《じきゅう》は 千百円《せんひゃくえん》です。交通費《こうつうひ》も あります。」",
    vi: "Quản lý nói: “Lương theo giờ là 1.100 yên. Cũng có phí đi lại.”",
    question: "Lương theo giờ là bao nhiêu?",
    options: ["1.000 yên", "1.100 yên", "1.500 yên"],
    answer: 1,
    explain: "時給は千百円です — lương theo giờ là 1.100 yên (chữ số nhất quán của bài).",
  },
  {
    id: "l9l3",
    title: "Nghe 3 · Ngày phỏng vấn",
    jp: "面接《めんせつ》は 金曜日《きんようび》の 三時《さんじ》です。履歴書《りれきしょ》と 在留《ざいりゅう》カードを 持《も》って 来《き》てください。",
    vi: "Buổi phỏng vấn là 3 giờ thứ Sáu. Hãy mang theo sơ yếu lý lịch và thẻ cư trú.",
    question: "Đi phỏng vấn phải mang theo những gì?",
    options: ["Sơ yếu lý lịch và thẻ cư trú", "Đồng phục và bảng tên", "Sổ tay hướng dẫn"],
    answer: 0,
    explain: "履歴書と在留カードを持って来てください — mang sơ yếu lý lịch và thẻ cư trú (ôn Bài 8).",
  },
  {
    id: "l9l4",
    title: "Nghe 4 · Công việc trong ca làm",
    jp: "仕事《しごと》は レジを したり、品出《しなだ》しを したり します。退勤《たいきん》の 前《まえ》に 掃除《そうじ》も します。",
    vi: "Công việc là vừa làm thu ngân, vừa bày hàng. Trước khi tan làm còn dọn dẹp nữa.",
    question: "Trước khi tan làm, Linh làm gì?",
    options: ["Đặt hàng", "Dọn dẹp", "Tăng ca"],
    answer: 1,
    explain: "退勤の前に掃除もします — trước khi tan làm thì dọn dẹp (mẫu 〜前に và 〜たり〜たり).",
  },
  {
    id: "l9l5",
    title: "Nghe 5 · Nhờ đổi ca",
    jp: "リンさんは ハナさんに 聞《き》きました。「水曜日《すいようび》は 試験《しけん》です。代《か》わってもらえますか。」ハナさんは「いいですよ」と 言《い》いました。",
    vi: "Linh hỏi Hana: “Thứ Tư tôi có kỳ thi. Bạn thay ca giúp tôi được không?” Hana nói: “Được chứ.”",
    question: "Vì sao Linh nhờ Hana thay ca?",
    options: ["Vì bị sốt", "Vì có kỳ thi ở trường", "Vì muốn đi du lịch"],
    answer: 1,
    explain: "水曜日は試験です — vì thứ Tư có kỳ thi (mẫu nhờ vả 〜てもらえますか).",
  },
  {
    id: "l9l6",
    title: "Nghe 6 · Xin nghỉ vì sốt",
    jp: "リンさんは 店長《てんちょう》に 電話《でんわ》で 連絡《れんらく》しました。「熱《ねつ》が あります。今日《きょう》は 休《やす》みます。」",
    vi: "Linh liên lạc với quản lý bằng điện thoại: “Tôi bị sốt. Hôm nay tôi xin nghỉ.”",
    question: "Linh báo nghỉ bằng cách nào?",
    options: ["Đến cửa hàng nói trực tiếp", "Gọi điện thoại", "Viết thư"],
    answer: 1,
    explain: "電話で連絡しました — liên lạc bằng điện thoại trước giờ làm (ôn mẫu 〜なければなりません của Bài 8: nghỉ phải báo trước).",
  },
  {
    id: "l9l7",
    title: "Nghe 7 · Lương tháng đầu tiên",
    jp: "給料日《きゅうりょうび》は 二十五日《にじゅうごにち》です。リンさんの 月給《げっきゅう》は 五万二千八百円《ごまんにせんはっぴゃくえん》です。",
    vi: "Ngày trả lương là ngày 25. Lương tháng của Linh là 52.800 yên.",
    question: "Lương tháng của Linh là bao nhiêu?",
    options: ["50.000 yên", "52.800 yên", "58.200 yên"],
    answer: 1,
    explain: "月給は五万二千八百円です — 52.800 yên = 1.100 yên × 4 giờ × 12 buổi, khớp phép tính của bài.",
  },
  {
    id: "l9l8",
    title: "Nghe 8 · Tuần tập sự",
    jp: "研修《けんしゅう》は 一週間《いっしゅうかん》です。働《はたら》く 前《まえ》に マニュアルを 読《よ》みます。制服《せいふく》を 着《き》て、名札《なふだ》を 付《つ》けます。",
    vi: "Tập sự là 1 tuần. Trước khi làm việc, đọc sổ tay hướng dẫn. Mặc đồng phục và đeo bảng tên.",
    question: "Trước khi làm việc, Linh phải làm gì?",
    options: ["Đọc sổ tay hướng dẫn", "Tăng ca 1 giờ", "Đi bệnh viện"],
    answer: 0,
    explain: "働く前にマニュアルを読みます — trước khi làm, đọc sổ tay hướng dẫn (mẫu 〜前に).",
  },
];

export const L9_READING: ReadingData = {
  title: "Việc làm thêm của Linh ở konbini",
  paragraphs: [
    "私《わたし》は リンです。学校《がっこう》の 近《ちか》くの コンビニで アルバイトを しています。求人《きゅうじん》を 見《み》て、電話《でんわ》で 応募《おうぼ》しました。面接《めんせつ》は 金曜日《きんようび》でした。面接《めんせつ》で「お金《かね》を 貯《た》めるために 働《はたら》きたいです」と 言《い》いました。店長《てんちょう》は 私《わたし》を 採用《さいよう》しました。来週《らいしゅう》の 月曜日《げつようび》から 働《はたら》く 予定《よてい》でした。",
    "シフトは 週《しゅう》に 三回《さんかい》、遅番《おそばん》です。五時《ごじ》から 九時《くじ》まで、四時間《よじかん》 働《はたら》きます。時給《じきゅう》は 千百円《せんひゃくえん》です。仕事《しごと》は レジを したり、品出《しなだ》しを したり します。学校《がっこう》で 勉強《べんきょう》しながら 働《はたら》きますから、大変《たいへん》ですが、日本語《にほんご》の 経験《けいけん》に なります。",
    "給料日《きゅうりょうび》は 二十五日《にじゅうごにち》です。月給《げっきゅう》は 五万二千八百円《ごまんにせんはっぴゃくえん》ぐらいです。交通費《こうつうひ》も あります。給料《きゅうりょう》が 入《はい》ったら、貯金《ちょきん》します。水曜日《すいようび》に 試験《しけん》が ある 時《とき》は、ハナさんに 代《か》わってもらえます。仕事《しごと》は 楽《たの》しいです。",
  ],
  questions: [
    {
      q: "リンさんは どうやって 応募《おうぼ》しましたか。",
      options: ["電話《でんわ》で 応募《おうぼ》しました", "手紙《てがみ》で 応募《おうぼ》しました", "学校《がっこう》で 応募《おうぼ》しました"],
      answer: 0,
      explain: "Đoạn 1: 電話で応募しました — Linh ứng tuyển qua điện thoại sau khi xem tin tuyển dụng.",
    },
    {
      q: "リンさんの シフトは いつですか。",
      options: ["週《しゅう》に 三回《さんかい》、早番《はやばん》", "週《しゅう》に 三回《さんかい》、遅番《おそばん》", "毎日《まいにち》、遅番《おそばん》"],
      answer: 1,
      explain: "Đoạn 2: シフトは週に三回、遅番です — 3 buổi một tuần, ca muộn 5 giờ đến 9 giờ tối.",
    },
    {
      q: "試験《しけん》が ある 時《とき》、リンさんは どうしますか。",
      options: ["アルバイトを 辞《や》めます", "店長《てんちょう》に 連絡《れんらく》しません", "ハナさんに 代《か》わってもらいます"],
      answer: 2,
      explain: "Đoạn 3: ハナさんに代わってもらえます — khi có kỳ thi, Linh nhờ Hana thay ca (mẫu 〜てもらえます).",
    },
  ],
};

export const L9_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「時給」の意味は？", options: ["lương tháng", "lương theo giờ", "ngày trả lương", "phụ cấp"], answer: 1, explain: "時給 (じきゅう) = lương theo giờ. Lương tháng là 月給, ngày trả lương là 給料日." },
  { type: "Chọn kanji theo cách đọc", q: "「りれきしょ」はどれですか。", options: ["履歴書", "面接", "求人", "採用"], answer: 0, explain: "りれきしょ = 履歴書 = sơ yếu lý lịch mang theo khi đi phỏng vấn." },
  { type: "Điền vào câu", q: "コンビニ ＿＿ 働《はたら》きます。", options: ["を", "で", "へ", "と"], answer: 1, explain: "Nơi diễn ra hành động làm việc đi với で: コンビニで働きます." },
  { type: "Chọn nghĩa", q: "「代わってもらえますか」の意味は？", options: ["Tôi sẽ thay ca cho bạn", "Bạn thay ca giúp tôi được không?", "Tôi muốn nghỉ việc", "Bạn đến muộn được không?"], answer: 1, explain: "〜てもらえますか là mẫu nhờ vả lịch sự: 'bạn làm giúp tôi được không?'." },
  { type: "Điền vào câu", q: "お金《かね》を 貯《た》める ＿＿ 働《はたら》きます。(để để dành tiền)", options: ["前に", "ながら", "ために", "たり"], answer: 2, explain: "Mục đích dùng 〜ために: 貯めるために働きます." },
  { type: "Chọn cách đọc", q: "「時給」の読み方は？", options: ["とききゅう", "じきゅう", "じきよう", "とききよう"], answer: 1, explain: "時給 đọc là じきゅう — phải nhớ cả cụm, không đọc とき." },
  { type: "Điền vào câu", q: "働《はたら》く ＿＿ マニュアルを 読《よ》みます。(trước khi làm)", options: ["前に", "ために", "ながら", "から"], answer: 0, explain: "〜前に = trước khi: động từ thể từ điển + 前に — 働く前に読みます." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi liệt kê công việc?", options: ["レジをします、品出しをします", "レジをしたり、品出しをしたりします", "レジをしながら、品出しをしながらします", "レジをするために、品出しをします"], answer: 1, explain: "Liệt kê việc làm dùng 〜たり〜たりします: レジをしたり、品出しをしたりします." },
  { type: "Chọn nghĩa", q: "「給料日」の意味は？", options: ["lương theo giờ", "phí đi lại", "ngày trả lương", "tiền mặt"], answer: 2, explain: "給料日 (きゅうりょうび) = ngày trả lương — ở chỗ làm của Linh là ngày 25." },
  { type: "Điền vào câu", q: "週末《しゅうまつ》も 働《はたら》く ＿＿ が できます。", options: ["予定", "こと", "ため", "前"], answer: 1, explain: "〜ことができます = có thể làm: 働くことができます." },
];

/* ================= BÀI 10 · 銀行 (NGÂN HÀNG & BƯU ĐIỆN NÂNG CAO) =================
   Làm theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ,
   kanji chỉ lấy từ chữ xuất hiện trong từ vựng của bài, ngữ pháp nào
   cũng xuất hiện thật trong hội thoại, và có ôn xoắn ốc từ Bài 1–9
   (振込・給料 của Bài 9, 在留カード・届く・記入する của Bài 8,
   保険証 của Bài 7) trong hội thoại và bài đọc.
   Số liệu nhất quán của bài: Linh mở tài khoản ở さくら銀行 gần trường,
   gửi lần đầu 10.000円; thẻ ATM được gửi về nhà sau 1 tuần; rút thử
   5.000円 ở ATM (ban ngày không mất phí, buổi tối phí 110円); mã PIN
   4 chữ số, nhập sai 3 lần thì thẻ không dùng được; ngày 25 lương
   52.800円 của Bài 9 chuyển khoản vào — số dư 5.000 + 52.800 = 57.800円;
   chuyển về Việt Nam cho gia đình 50.000円, phí 2.000円, khoảng 3 ngày
   thì đến, số dư còn 5.800円; ở bưu điện gửi 現金書留 10.000円 cho bạn
   ở Kyoto: phong bì chuyên dụng 21円 + phí bảo đảm 480円 = 501円. */

export const L10_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l10-mo-tai-khoan",
    title: "Ở ngân hàng & mở tài khoản",
    items: [
      { id: "l10v-ginkou", jp: "銀行", reading: "ぎんこう", vi: "ngân hàng", ex: "さくら銀行《ぎんこう》は 学校《がっこう》の 近《ちか》くです。", exVi: "Ngân hàng Sakura ở gần trường." },
      { id: "l10v-kouza", jp: "口座", reading: "こうざ", vi: "tài khoản ngân hàng", ex: "口座《こうざ》を 開《ひら》きたいです。", exVi: "Tôi muốn mở một tài khoản." },
      { id: "l10v-tsuuchou", jp: "通帳", reading: "つうちょう", vi: "sổ tài khoản / sổ ngân hàng", ex: "通帳《つうちょう》を もらいました。", exVi: "Tôi đã nhận được sổ tài khoản." },
      { id: "l10v-card", jp: "キャッシュカード", reading: "キャッシュカード", vi: "thẻ ATM (thẻ rút tiền ngân hàng)", ex: "キャッシュカードは 一週間《いっしゅうかん》で 家《いえ》に 届《とど》きます。", exVi: "Thẻ ATM sẽ được gửi về nhà sau 1 tuần." },
      { id: "l10v-inkan", jp: "印鑑", reading: "いんかん", vi: "con dấu cá nhân (dùng thay chữ ký ở Nhật)", ex: "印鑑《いんかん》が 必要《ひつよう》です。", exVi: "Cần có con dấu cá nhân." },
      { id: "l10v-moushikomisho", jp: "申込書", reading: "もうしこみしょ", vi: "đơn đăng ký (mở tài khoản…)", ex: "申込書《もうしこみしょ》に 記入《きにゅう》します。", exVi: "Tôi điền vào đơn đăng ký." },
      { id: "l10v-kouza-bangou", jp: "口座番号", reading: "こうざばんごう", vi: "số tài khoản", ex: "口座番号《こうざばんごう》は 1234567 です。", exVi: "Số tài khoản là 1234567." },
      { id: "l10v-zandaka", jp: "残高", reading: "ざんだか", vi: "số dư trong tài khoản", ex: "残高《ざんだか》を 確認《かくにん》します。", exVi: "Tôi kiểm tra số dư." },
      { id: "l10v-madoguchi", jp: "窓口", reading: "まどぐち", vi: "quầy giao dịch (ôn Bài 8)", ex: "窓口《まどぐち》は 九時《くじ》から 三時《さんじ》までです。", exVi: "Quầy giao dịch mở từ 9 giờ đến 3 giờ." },
      { id: "l10v-hitsuyou", jp: "必要", reading: "ひつよう", vi: "cần thiết / sự cần thiết", ex: "在留《ざいりゅう》カードが 必要《ひつよう》です。", exVi: "Cần có thẻ cư trú." },
    ],
  },
  {
    id: "l10-giao-dich",
    title: "Giao dịch tiền",
    items: [
      { id: "l10v-yokin", jp: "預金", reading: "よきん", vi: "tiền gửi vào ngân hàng / việc gửi tiền", ex: "預金《よきん》は 一万円《いちまんえん》です。", exVi: "Khoản tiền gửi là 10.000 yên." },
      { id: "l10v-hikidashi", jp: "引き出し", reading: "ひきだし", vi: "việc rút tiền (khỏi tài khoản)", ex: "ATMで 引《ひ》き出《だ》しが できます。", exVi: "Có thể rút tiền ở ATM." },
      { id: "l10v-furikomi", jp: "振込", reading: "ふりこみ", vi: "chuyển khoản (ôn Bài 9)", ex: "給料《きゅうりょう》は 振込《ふりこみ》です。", exVi: "Lương được chuyển khoản." },
      { id: "l10v-soukin", jp: "送金", reading: "そうきん", vi: "việc gửi / chuyển tiền (thường ra nước ngoài)", ex: "ベトナムへ 送金《そうきん》します。", exVi: "Tôi gửi tiền về Việt Nam." },
      { id: "l10v-ryougae", jp: "両替", reading: "りょうがえ", vi: "việc đổi tiền / đổi ngoại tệ", ex: "円《えん》を ドルに 両替《りょうがえ》します。", exVi: "Tôi đổi yên sang đô la." },
      { id: "l10v-tesuuryou", jp: "手数料", reading: "てすうりょう", vi: "phí dịch vụ / phí giao dịch", ex: "送金《そうきん》の 手数料《てすうりょう》は 二千円《にせんえん》です。", exVi: "Phí gửi tiền là 2.000 yên." },
      { id: "l10v-rishi", jp: "利子", reading: "りし", vi: "tiền lãi (ngân hàng trả)", ex: "利子《りし》は 少《すこ》しです。", exVi: "Tiền lãi thì ít thôi." },
      { id: "l10v-chokin", jp: "貯金", reading: "ちょきん", vi: "tiền tiết kiệm / việc tiết kiệm (ôn Bài 9)", ex: "毎月《まいげつ》、貯金《ちょきん》します。", exVi: "Mỗi tháng tôi đều tiết kiệm." },
      { id: "l10v-genkin", jp: "現金", reading: "げんきん", vi: "tiền mặt (ôn Bài 2 & 9)", ex: "現金《げんきん》を 一万円《いちまんえん》 持《も》って 来《き》ました。", exVi: "Tôi đã mang theo 10.000 yên tiền mặt." },
      { id: "l10v-kouka", jp: "硬貨", reading: "こうか", vi: "tiền xu", ex: "硬貨《こうか》も 預《あず》けられます。", exVi: "Tiền xu cũng gửi vào được." },
    ],
  },
  {
    id: "l10-atm",
    title: "ATM & thẻ",
    items: [
      { id: "l10v-atm", jp: "ATM", reading: "エーティーエム", vi: "máy ATM / máy rút tiền tự động", ex: "ATMは 八時《はちじ》から 九時《くじ》まで 使《つか》えます。", exVi: "ATM dùng được từ 8 giờ đến 9 giờ tối." },
      { id: "l10v-anshou", jp: "暗証番号", reading: "あんしょうばんごう", vi: "mã PIN (4 chữ số của thẻ)", ex: "暗証番号《あんしょうばんごう》は 四桁《よんけた》です。", exVi: "Mã PIN gồm 4 chữ số." },
      { id: "l10v-gamen", jp: "画面", reading: "がめん", vi: "màn hình (ATM, điện thoại…)", ex: "画面《がめん》の ボタンを 押《お》します。", exVi: "Tôi bấm nút trên màn hình." },
      { id: "l10v-button", jp: "ボタン", reading: "ボタン", vi: "nút bấm", ex: "「引《ひ》き出《だ》し」の ボタンを 押《お》してください。", exVi: "Hãy bấm nút “Rút tiền”." },
      { id: "l10v-meisai", jp: "明細", reading: "めいさい", vi: "giấy sao kê / biên lai giao dịch ở ATM", ex: "明細《めいさい》が 出《で》ます。", exVi: "Giấy sao kê sẽ ra." },
      { id: "l10v-gendogaku", jp: "限度額", reading: "げんどがく", vi: "hạn mức (số tiền tối đa rút / chuyển trong ngày)", ex: "限度額《げんどがく》は 五十万円《ごじゅうまんえん》です。", exVi: "Hạn mức là 500.000 yên." },
      { id: "l10v-eigyou", jp: "営業時間", reading: "えいぎょうじかん", vi: "giờ làm việc / giờ giao dịch", ex: "営業時間《えいぎょうじかん》を 確認《かくにん》します。", exVi: "Tôi kiểm tra giờ giao dịch." },
      { id: "l10v-heijitsu", jp: "平日", reading: "へいじつ", vi: "ngày thường (ôn Bài 9)", ex: "窓口《まどぐち》は 平日《へいじつ》だけです。", exVi: "Quầy giao dịch chỉ mở ngày thường." },
      { id: "l10v-donichi", jp: "土日", reading: "どにち", vi: "thứ Bảy & Chủ nhật", ex: "土日《どにち》は ATMだけ 使《つか》えます。", exVi: "Thứ Bảy, Chủ nhật chỉ dùng được ATM." },
      { id: "l10v-keta", jp: "桁", reading: "けた", vi: "chữ số (đếm số chữ số của một con số)", ex: "口座番号《こうざばんごう》は 七桁《ななけた》です。", exVi: "Số tài khoản gồm 7 chữ số." },
    ],
  },
  {
    id: "l10-gui-tien-ve-nha",
    title: "Gửi tiền về nhà & đổi tiền",
    items: [
      { id: "l10v-kazoku", jp: "家族", reading: "かぞく", vi: "gia đình", ex: "家族《かぞく》に 送金《そうきん》します。", exVi: "Tôi gửi tiền cho gia đình." },
      { id: "l10v-aite", jp: "相手", reading: "あいて", vi: "phía bên kia / người nhận (tiền, thư…)", ex: "相手《あいて》の 口座番号《こうざばんごう》が 必要《ひつよう》です。", exVi: "Cần số tài khoản của người nhận." },
      { id: "l10v-kaigai", jp: "海外", reading: "かいがい", vi: "nước ngoài / hải ngoại", ex: "海外《かいがい》送金《そうきん》は 三日《みっか》ぐらい かかります。", exVi: "Gửi tiền ra nước ngoài mất khoảng 3 ngày." },
      { id: "l10v-kawase", jp: "為替", reading: "かわせ", vi: "tỷ giá hối đoái", ex: "今日《きょう》の 為替《かわせ》を 見《み》ます。", exVi: "Tôi xem tỷ giá hôm nay." },
      { id: "l10v-doru", jp: "ドル", reading: "ドル", vi: "đô la (tiền Mỹ)", ex: "五万円《ごまんえん》は 約《やく》330ドルです。", exVi: "50.000 yên khoảng 330 đô la." },
      { id: "l10v-uketori", jp: "受け取り", reading: "うけとり", vi: "việc nhận (tiền, đồ) — phía người nhận", ex: "受《う》け取《と》りは 家族《かぞく》です。", exVi: "Người nhận là gia đình tôi." },
      { id: "l10v-juusho", jp: "住所", reading: "じゅうしょ", vi: "địa chỉ (ôn Bài 8)", ex: "相手《あいて》の 住所《じゅうしょ》を 記入《きにゅう》します。", exVi: "Tôi điền địa chỉ của người nhận." },
      { id: "l10v-nissuu", jp: "日数", reading: "にっすう", vi: "số ngày (mất bao nhiêu ngày)", ex: "日数《にっすう》は 三日《みっか》ぐらいです。", exVi: "Số ngày mất khoảng 3 ngày." },
      { id: "l10v-yaku", jp: "約", reading: "やく", vi: "khoảng / xấp xỉ (đặt trước con số)", ex: "約《やく》三日《みっか》で 届《とど》きます。", exVi: "Khoảng 3 ngày là đến nơi." },
      { id: "l10v-kuni", jp: "国", reading: "くに", vi: "đất nước / quê hương", ex: "国《くに》の 家族《かぞく》に 電話《でんわ》します。", exVi: "Tôi gọi điện cho gia đình ở quê." },
    ],
  },
  {
    id: "l10-buu-dien",
    title: "Ở bưu điện (nâng cao)",
    items: [
      { id: "l10v-yuubinkyoku", jp: "郵便局", reading: "ゆうびんきょく", vi: "bưu điện (ôn Bài 8)", ex: "郵便局《ゆうびんきょく》でも 口座《こうざ》が 開《ひら》けます。", exVi: "Ở bưu điện cũng mở được tài khoản." },
      { id: "l10v-yuucho", jp: "ゆうちょ銀行", reading: "ゆうちょぎんこう", vi: "ngân hàng bưu điện Yuucho (ngân hàng của bưu điện Nhật)", ex: "ゆうちょ銀行《ぎんこう》の ATMは 郵便局《ゆうびんきょく》に あります。", exVi: "ATM của ngân hàng Yuucho có ở bưu điện." },
      { id: "l10v-genkin-kakitome", jp: "現金書留", reading: "げんきんかきとめ", vi: "thư bảo đảm gửi tiền mặt (gửi tiền mặt qua bưu điện trong nước Nhật)", ex: "現金書留《げんきんかきとめ》で 一万円《いちまんえん》を 送《おく》ります。", exVi: "Tôi gửi 10.000 yên bằng thư bảo đảm tiền mặt." },
      { id: "l10v-kakitome", jp: "書留", reading: "かきとめ", vi: "thư / bưu phẩm bảo đảm (có theo dõi, ký nhận)", ex: "大切《たいせつ》な 紙《かみ》は 書留《かきとめ》で 送《おく》ります。", exVi: "Giấy tờ quan trọng thì gửi bằng thư bảo đảm." },
      { id: "l10v-fuutou", jp: "封筒", reading: "ふうとう", vi: "phong bì (ôn Bài 8)", ex: "現金書留《げんきんかきとめ》の 封筒《ふうとう》は 二十一円《にじゅういちえん》です。", exVi: "Phong bì chuyên dụng cho thư bảo đảm tiền mặt là 21 yên." },
      { id: "l10v-kitte", jp: "切手", reading: "きって", vi: "tem thư (ôn Bài 8)", ex: "切手《きって》を 貼《は》ります。", exVi: "Tôi dán tem." },
      { id: "l10v-hagaki", jp: "葉書", reading: "はがき", vi: "bưu thiếp (ôn Bài 8)", ex: "葉書《はがき》を 送《おく》ります。", exVi: "Tôi gửi bưu thiếp." },
      { id: "l10v-kozutsumi", jp: "小包", reading: "こづつみ", vi: "bưu kiện nhỏ (ôn Bài 8)", ex: "小包《こづつみ》は 一週間《いっしゅうかん》で 届《とど》きます。", exVi: "Bưu kiện nhỏ khoảng 1 tuần là đến." },
      { id: "l10v-soukin-bd", jp: "郵便為替", reading: "ゆうびんかわせ", vi: "lệnh chuyển tiền qua bưu điện (gửi tiền cho người không có tài khoản)", ex: "郵便為替《ゆうびんかわせ》で 送金《そうきん》できます。", exVi: "Có thể gửi tiền bằng lệnh chuyển tiền bưu điện." },
      { id: "l10v-todoku", jp: "届く", reading: "とどく", vi: "(đồ, tiền) tự đến nơi (ôn động từ Bài 8)", ex: "送金《そうきん》は 三日《みっか》で 家族《かぞく》に 届《とど》きます。", exVi: "Tiền gửi khoảng 3 ngày là đến tay gia đình." },
    ],
  },
];

export const L10_VERBS: VerbItem[] = [
  { id: "l10vb-azukeru", jp: "預ける", reading: "あずける", group: "II", particle: "[Tiền] を [Ngân hàng] に 預ける", structure: "[Số tiền] を 銀行《ぎんこう》に 預けます", masu: "預けます", te: "預けて", usage: "Gửi tiền VÀO tài khoản: tiền đi với を, ngân hàng / tài khoản nhận tiền đi với に — 一万円を銀行に預けます. Tân ngữ của 預ける là TIỀN, không phải 口座: không nói 口座を預けます. Cặp trạng thái là 預金 (tiền đang gửi). Nhóm II bỏ る: あずける → あずけます / あずけて.", vi: "gửi (tiền) vào ngân hàng", ex: "一万円《いちまんえん》を 銀行《ぎんこう》に 預《あず》けます。", exVi: "Tôi gửi 10.000 yên vào ngân hàng." },
  { id: "l10vb-hikidasu", jp: "引き出す", reading: "ひきだす", group: "I", particle: "[Tiền] を [Tài khoản] から 引き出す", structure: "[Số tiền] を 口座《こうざ》から 引き出します", masu: "引き出します", te: "引き出して", usage: "Rút tiền RA khỏi tài khoản: tiền đi với を, tài khoản nguồn đi với から. Đây là động từ trang trọng ghi trên nút ATM (引き出し). Ngược với 預ける (gửi vào). Nhóm I đuôi す: ひきだす → ひきだします / ひきだして.", vi: "rút (tiền) ra", ex: "ATMで 五千円《ごせんえん》を 引《ひ》き出《だ》します。", exVi: "Tôi rút 5.000 yên ở ATM." },
  { id: "l10vb-orosu", jp: "下ろす", reading: "おろす", group: "I", particle: "[Tiền] を 下ろす", structure: "[Số tiền] を 下ろします", masu: "下ろします", te: "下ろして", usage: "Cũng là 'rút tiền' nhưng là cách nói đời thường, hay dùng khi nói chuyện: お金を下ろす. 引き出す là chữ viết trên máy ATM và giấy tờ. Nhóm I đuôi す: おろす → おろします / おろして. Nghĩa gốc là 'hạ xuống / lấy xuống'.", vi: "rút (tiền) — cách nói thường ngày", ex: "給料日《きゅうりょうび》に お金《かね》を 下《お》ろします。", exVi: "Vào ngày lương, tôi rút tiền." },
  { id: "l10vb-furikomu", jp: "振り込む", reading: "ふりこむ", group: "I", particle: "[Tiền] を [Tài khoản người nhận] に 振り込む", structure: "[Số tiền] を [相手《あいて》の口座《こうざ》] に 振り込みます", masu: "振り込みます", te: "振り込んで", usage: "Chuyển khoản: tiền đi với を, tài khoản ĐÍCH đi với に — 相手の口座に振り込みます, không dùng へ hay を cho đích. Danh từ là 振込 (Bài 9: lương chuyển khoản). Nhóm I đuôi む: ふりこむ → ふりこんで.", vi: "chuyển khoản", ex: "家賃《やちん》を 大家《おおや》さんの 口座《こうざ》に 振《ふ》り込《こ》みます。", exVi: "Tôi chuyển khoản tiền nhà vào tài khoản của chủ nhà." },
  { id: "l10vb-soukinsuru", jp: "送金する", reading: "そうきんする", group: "III", particle: "[Tiền] を [Người / nơi] に・へ 送金する", structure: "[Số tiền] を [家族《かぞく》] に 送金します", masu: "送金します", te: "送金して", usage: "Gửi tiền cho người ở xa, nhất là ra nước ngoài: tiền đi với を, người nhận đi với に, nước đến đi với へ — 五万円を家族に送金します. Khác 振り込む (chuyển giữa các tài khoản trong nước): 送金する nhấn vào việc tiền ĐI tới người nhận ở xa và có 手数料. Nhóm III: する → します / して.", vi: "gửi / chuyển tiền (cho người ở xa)", ex: "五万円《ごまんえん》を 家族《かぞく》に 送金《そうきん》します。", exVi: "Tôi gửi 50.000 yên cho gia đình." },
  { id: "l10vb-ryougaesuru", jp: "両替する", reading: "りょうがえする", group: "III", particle: "[Tiền A] を [Tiền B] に 両替する", structure: "[円《えん》] を [ドル] に 両替します", masu: "両替します", te: "両替して", usage: "Đổi tiền: tiền gốc đi với を, tiền đích đi với に — 円をドルに両替します. Đổi được ở ngân hàng và bưu điện lớn; khi đổi phải xem 為替 (tỷ giá) hôm đó. Cũng dùng để đổi tờ tiền lớn thành tiền lẻ. Nhóm III: する → します / して.", vi: "đổi tiền / đổi ngoại tệ", ex: "円《えん》を ドルに 両替《りょうがえ》します。", exVi: "Tôi đổi yên sang đô la." },
  { id: "l10vb-kakuninsuru", jp: "確認する", reading: "かくにんする", group: "III", particle: "[Việc / số liệu] を 確認する", structure: "[残高《ざんだか》] を 確認します", masu: "確認します", te: "確認して", usage: "Kiểm tra lại cho chắc: thứ cần kiểm tra đi với を — 残高を確認します (kiểm tra số dư), 暗証番号を確認してください (hãy kiểm tra lại mã PIN). Ở ngân hàng, nhân viên hay nói ご確認ください. Nhóm III: する → します / して.", vi: "kiểm tra / xác nhận", ex: "残高《ざんだか》を 確認《かくにん》します。", exVi: "Tôi kiểm tra số dư." },
  { id: "l10vb-osu", jp: "押す", reading: "おす", group: "I", particle: "[Nút] を 押す", structure: "[ボタン] を 押します", masu: "押します", te: "押して", usage: "Bấm / ấn: nút bấm đi với を — ボタンを押します. Ở ATM: 引き出しのボタンを押せば、次に金額の画面が出ます (mẫu 〜ば của bài này). Nghĩa khác là 'đẩy' và 'đóng dấu' (印鑑を押す). Nhóm I đuôi す: おす → おして.", vi: "bấm / ấn (nút)", ex: "画面《がめん》の ボタンを 押《お》します。", exVi: "Tôi bấm nút trên màn hình." },
  { id: "l10vb-machigaeru", jp: "間違える", reading: "まちがえる", group: "II", particle: "[Thứ nhập / chọn] を 間違える", structure: "[暗証番号《あんしょうばんごう》] を 間違えます", masu: "間違えます", te: "間違えて", usage: "Nhầm / làm sai: thứ bị nhầm đi với を — 暗証番号を間違えます (nhập sai mã PIN). Ở ATM, 間違える 3 lần liên tiếp thì thẻ không dùng được nữa. Phân biệt: 間違う (tự nó sai) và 間違える (mình làm sai). Nhóm II bỏ る: まちがえる → まちがえます / まちがえて.", vi: "nhầm / nhập sai", ex: "暗証番号《あんしょうばんごう》を 間違《まちが》えました。", exVi: "Tôi đã nhập sai mã PIN." },
  { id: "l10vb-hiraku", jp: "開く", reading: "ひらく", group: "I", particle: "[Tài khoản] を 開く", structure: "[口座《こうざ》] を 開きます", masu: "開きます", te: "開いて", usage: "Mở tài khoản: 口座を開く là cụm cố định của ngân hàng. Phân biệt với 開ける của Bài 4 (mở cửa / cửa sổ — vật cụ thể): 開く ở đây dùng cho tài khoản, và cũng là thể tự động 'cửa tự mở'. Muốn lịch sự, ở quầy nói 口座を開きたいです. Nhóm I đuôi く: ひらく → ひらいて.", vi: "mở (tài khoản)", ex: "銀行《ぎんこう》で 口座《こうざ》を 開《ひら》きます。", exVi: "Tôi mở tài khoản ở ngân hàng." },
];

export const L10_KANJI: KanjiItem[] = [
  { char: "銀", on: "ギン", kun: "—", vi: "bạc / ngân", compounds: [
    { jp: "銀行", reading: "ぎんこう", vi: "ngân hàng", inLesson: true },
    { jp: "ゆうちょ銀行", reading: "ゆうちょぎんこう", vi: "ngân hàng bưu điện Yuucho", inLesson: true },
  ]},
  { char: "行", on: "ギョウ / コウ", kun: "い・く", vi: "đi / ngân hàng (trong 銀行)", compounds: [
    { jp: "銀行", reading: "ぎんこう", vi: "ngân hàng", inLesson: true },
    { jp: "行く", reading: "いく", vi: "đi (Bài 1)", inLesson: true },
  ]},
  { char: "口", on: "コウ", kun: "くち", vi: "miệng / cửa (trong 口座・窓口)", compounds: [
    { jp: "口座", reading: "こうざ", vi: "tài khoản", inLesson: true },
    { jp: "窓口", reading: "まどぐち", vi: "quầy giao dịch (Bài 8)", inLesson: true },
    { jp: "入口", reading: "いりぐち", vi: "lối vào (Bài 2)", inLesson: true },
  ]},
  { char: "座", on: "ザ", kun: "すわ・る", vi: "ghế / chỗ ngồi (trong 口座)", compounds: [
    { jp: "口座", reading: "こうざ", vi: "tài khoản", inLesson: true },
    { jp: "口座番号", reading: "こうざばんごう", vi: "số tài khoản", inLesson: true },
  ]},
  { char: "通", on: "ツウ", kun: "とお・る", vi: "thông qua (trong 通帳)", compounds: [
    { jp: "通帳", reading: "つうちょう", vi: "sổ tài khoản", inLesson: true },
    { jp: "交通費", reading: "こうつうひ", vi: "phí đi lại (Bài 9)", inLesson: true },
  ]},
  { char: "帳", on: "チョウ", kun: "—", vi: "sổ / rèm (trong 通帳)", compounds: [
    { jp: "通帳", reading: "つうちょう", vi: "sổ tài khoản", inLesson: true },
  ]},
  { char: "印", on: "イン", kun: "しるし", vi: "dấu / con dấu", compounds: [
    { jp: "印鑑", reading: "いんかん", vi: "con dấu cá nhân", inLesson: true },
  ]},
  { char: "暗", on: "アン", kun: "くら・い", vi: "tối / bí mật (trong 暗証番号)", compounds: [
    { jp: "暗証番号", reading: "あんしょうばんごう", vi: "mã PIN", inLesson: true },
    { jp: "暗い", reading: "くらい", vi: "tối (Bài 4)", inLesson: true },
  ]},
  { char: "証", on: "ショウ", kun: "—", vi: "chứng / bằng chứng", compounds: [
    { jp: "暗証番号", reading: "あんしょうばんごう", vi: "mã PIN", inLesson: true },
    { jp: "保険証", reading: "ほけんしょう", vi: "thẻ bảo hiểm (Bài 7)", inLesson: true },
    { jp: "証明書", reading: "しょうめいしょ", vi: "giấy chứng nhận (Bài 8)", inLesson: true },
  ]},
  { char: "番", on: "バン", kun: "—", vi: "số thứ tự", compounds: [
    { jp: "暗証番号", reading: "あんしょうばんごう", vi: "mã PIN", inLesson: true },
    { jp: "口座番号", reading: "こうざばんごう", vi: "số tài khoản", inLesson: true },
    { jp: "番号", reading: "ばんごう", vi: "số (Bài 8)", inLesson: true },
  ]},
  { char: "号", on: "ゴウ", kun: "—", vi: "số hiệu", compounds: [
    { jp: "番号", reading: "ばんごう", vi: "số", inLesson: true },
    { jp: "暗証番号", reading: "あんしょうばんごう", vi: "mã PIN", inLesson: true },
  ]},
  { char: "残", on: "ザン", kun: "のこ・る", vi: "còn lại", compounds: [
    { jp: "残高", reading: "ざんだか", vi: "số dư", inLesson: true },
    { jp: "残業", reading: "ざんぎょう", vi: "tăng ca (Bài 9)", inLesson: true },
  ]},
  { char: "高", on: "コウ", kun: "たか・い", vi: "cao (trong 残高 đọc ダカ)", compounds: [
    { jp: "残高", reading: "ざんだか", vi: "số dư — 高 đọc là ダカ", inLesson: true },
    { jp: "高い", reading: "たかい", vi: "đắt / cao (Bài 2)", inLesson: true },
  ]},
  { char: "預", on: "ヨ", kun: "あず・ける", vi: "gửi / ký gửi", compounds: [
    { jp: "預ける", reading: "あずける", vi: "gửi (tiền) vào", inLesson: true },
    { jp: "預金", reading: "よきん", vi: "tiền gửi", inLesson: true },
  ]},
  { char: "送", on: "ソウ", kun: "おく・る", vi: "gửi đi", compounds: [
    { jp: "送金", reading: "そうきん", vi: "gửi / chuyển tiền", inLesson: true },
    { jp: "送る", reading: "おくる", vi: "gửi đi (Bài 8)", inLesson: true },
  ]},
  { char: "替", on: "タイ", kun: "か・わる", vi: "đổi / thay", compounds: [
    { jp: "両替", reading: "りょうがえ", vi: "đổi tiền", inLesson: true },
    { jp: "為替", reading: "かわせ", vi: "tỷ giá hối đoái", inLesson: true },
  ]},
  { char: "貯", on: "チョ", kun: "た・める", vi: "để dành / trữ", compounds: [
    { jp: "貯金", reading: "ちょきん", vi: "tiết kiệm (Bài 9)", inLesson: true },
    { jp: "貯める", reading: "ためる", vi: "để dành (Bài 9)", inLesson: true },
  ]},
  { char: "現", on: "ゲン", kun: "あらわ・れる", vi: "hiện tại / tiền mặt (trong 現金)", compounds: [
    { jp: "現金", reading: "げんきん", vi: "tiền mặt", inLesson: true },
    { jp: "現金書留", reading: "げんきんかきとめ", vi: "thư bảo đảm gửi tiền mặt", inLesson: true },
  ]},
  { char: "郵", on: "ユウ", kun: "—", vi: "bưu (trong 郵便局)", compounds: [
    { jp: "郵便局", reading: "ゆうびんきょく", vi: "bưu điện (Bài 8)", inLesson: true },
    { jp: "郵便為替", reading: "ゆうびんかわせ", vi: "lệnh chuyển tiền bưu điện", inLesson: true },
  ]},
];

export const L10_CANDO: { jp: string; vi: string }[] = [
  { jp: "銀行《ぎんこう》で 口座《こうざ》を 開《ひら》くことが できます。", vi: "Mở được tài khoản ở ngân hàng: điền đơn, mang thẻ cư trú và con dấu." },
  { jp: "ATMで お金《かね》を 引《ひ》き出《だ》したり、残高《ざんだか》を 確認《かくにん》したり できます。", vi: "Dùng được ATM: rút tiền, kiểm tra số dư, lấy giấy sao kê." },
  { jp: "家族《かぞく》に 海外《かいがい》送金《そうきん》が できます。", vi: "Gửi được tiền về cho gia đình ở nước ngoài và nói được phí, số ngày." },
  { jp: "暗証番号《あんしょうばんごう》を 間違《まちが》えた 場合《ばあい》の 対処《たいしょ》が 分《わ》かります。", vi: "Biết cách xử lý khi nhập sai mã PIN hoặc làm mất thẻ." },
  { jp: "郵便局《ゆうびんきょく》で 現金書留《げんきんかきとめ》が 送《おく》れます。", vi: "Gửi được tiền mặt trong nước Nhật bằng thư bảo đảm ở bưu điện." },
];

export const L10_GRAMMAR: GrammarItem[] = [
  {
    id: "l10g-kata",
    title: "Cách làm: 〜方",
    formula: "Động từ thể ます (bỏ ます) + 方《かた》",
    useVi: "\"Cách ~\": 使う → 使い方 (cách dùng), 書く → 書き方 (cách viết), 送る → 送り方 (cách gửi). Ở ngân hàng và ATM, đây là mẫu để hỏi cách làm mọi thủ tục: ATMの使い方を教えてください.",
    examples: [
      { jp: "ATMの 使《つか》い方《かた》を 教《おし》えてください。", vi: "Xin hãy chỉ cho tôi cách dùng ATM." },
      { jp: "申込書《もうしこみしょ》の 書《か》き方《かた》が 分《わ》かりません。", vi: "Tôi không biết cách viết đơn đăng ký." },
      { jp: "送金《そうきん》の 仕方《しかた》を 聞《き》きます。", vi: "Tôi hỏi cách gửi tiền." },
    ],
    dialogueJp: "すみません、ATMの 使《つか》い方《かた》を 教《おし》えてください。",
    dialogueVi: "Xin lỗi, hãy chỉ cho tôi cách dùng ATM. (Hội thoại 2)",
  },
  {
    id: "l10g-hitsuyou",
    title: "Cần thiết: 〜が必要です",
    formula: "Danh từ + が 必要《ひつよう》です",
    useVi: "\"Cần có ~\": mẫu chuẩn để hỏi và trả lời về giấy tờ cần mang khi làm thủ tục — 口座を開く時、在留カードと印鑑が必要です. Phủ định: 必要じゃありません / 要りません.",
    examples: [
      { jp: "口座《こうざ》を 開《ひら》く 時《とき》、在留《ざいりゅう》カードが 必要《ひつよう》です。", vi: "Khi mở tài khoản, cần có thẻ cư trú." },
      { jp: "印鑑《いんかん》も 必要《ひつよう》ですか。", vi: "Có cần cả con dấu nữa không?" },
      { jp: "相手《あいて》の 口座番号《こうざばんごう》が 必要《ひつよう》です。", vi: "Cần số tài khoản của người nhận." },
    ],
    dialogueJp: "在留《ざいりゅう》カードと 印鑑《いんかん》が 必要《ひつよう》です。",
    dialogueVi: "Cần có thẻ cư trú và con dấu ạ. (Hội thoại 1)",
  },
  {
    id: "l10g-kanou",
    title: "Thể khả năng: 〜えます / 〜られます",
    formula: "Nhóm I: đuôi う段 → え段 + ます ・ Nhóm II: る → られます ・ する → できます",
    useVi: "\"Có thể / làm được ~\" dạng ngắn của 〜ことができます (Bài 9): 下ろす → 下ろせます, 預ける → 預けられます, 使う → 使えます. Ở ngân hàng hay nghe: 土日はATMだけ使えます (cuối tuần chỉ dùng được ATM).",
    examples: [
      { jp: "ATMで お金《かね》が 下《お》ろせます。", vi: "Có thể rút tiền ở ATM." },
      { jp: "硬貨《こうか》も 預《あず》けられます。", vi: "Tiền xu cũng gửi vào được." },
      { jp: "この カードは 日本《にほん》の ATMで 使《つか》えます。", vi: "Thẻ này dùng được ở ATM tại Nhật." },
    ],
    dialogueJp: "土日《どにち》は ATMだけ 使《つか》えます。",
    dialogueVi: "Thứ Bảy, Chủ nhật chỉ dùng được ATM thôi ạ. (Hội thoại 1)",
  },
  {
    id: "l10g-ba",
    title: "Điều kiện: 〜ば",
    formula: "Nhóm I: đuôi う段 → え段 + ば ・ Nhóm II: る → れば ・ する → すれば",
    useVi: "\"Nếu ~ thì ~\": dùng cho cơ chế máy móc và quy tắc — ボタンを押せば、お金が出ます (bấm nút thì tiền ra). Câu sau ば là kết quả tự nhiên xảy ra, không phải ý chí của người nói.",
    examples: [
      { jp: "「引《ひ》き出《だ》し」の ボタンを 押《お》せば、金額《きんがく》の 画面《がめん》が 出《で》ます。", vi: "Nếu bấm nút “Rút tiền” thì màn hình nhập số tiền sẽ hiện ra." },
      { jp: "暗証番号《あんしょうばんごう》を 入《い》れれば、お金《かね》が 下《お》ろせます。", vi: "Nếu nhập mã PIN thì rút được tiền." },
      { jp: "平日《へいじつ》に 来《く》れば、窓口《まどぐち》で 手続《てつづ》きが できます。", vi: "Nếu đến vào ngày thường thì làm thủ tục được ở quầy." },
    ],
    dialogueJp: "この ボタンを 押《お》せば、お金《かね》が 出《で》ます。",
    dialogueVi: "Nếu bấm nút này thì tiền sẽ ra. (Hội thoại 2)",
  },
  {
    id: "l10g-teoku",
    title: "Làm sẵn trước: 〜ておきます",
    formula: "Động từ thể て + おきます",
    useVi: "\"Làm sẵn / làm trước để đó\": chuẩn bị trước cho việc sắp tới — 給料が入る前に、送金の手続きをしておきます (làm sẵn thủ tục gửi tiền trước khi lương về). Nói rút gọn thành 〜ときます / 〜どきます là phần cầu nối N4+ ở Bài 16.",
    examples: [
      { jp: "送金《そうきん》の 紙《かみ》を 書《か》いておきます。", vi: "Tôi viết sẵn giấy gửi tiền." },
      { jp: "給料《きゅうりょう》が 入《はい》ったら、家族《かぞく》に 送金《そうきん》しておきます。", vi: "Khi lương về, tôi sẽ gửi tiền sẵn cho gia đình." },
      { jp: "暗証番号《あんしょうばんごう》を 覚《おぼ》えておきます。", vi: "Tôi ghi nhớ sẵn mã PIN." },
    ],
    dialogueJp: "今日《きょう》、送金《そうきん》の 紙《かみ》を 書《か》いておきます。",
    dialogueVi: "Hôm nay tôi sẽ viết sẵn giấy gửi tiền. (Hội thoại 3)",
  },
  {
    id: "l10g-baai",
    title: "Trường hợp: 〜場合は",
    formula: "Động từ thể た / Danh từ の + 場合《ばあい》は",
    useVi: "\"Trong trường hợp ~ thì\": mẫu trang trọng ghi trong mọi hướng dẫn ngân hàng — カードをなくした場合は、すぐ銀行に連絡してください. Dùng khi nói về sự cố: mất thẻ, nhập sai PIN, quên sổ.",
    examples: [
      { jp: "カードを なくした 場合《ばあい》は、すぐ 銀行《ぎんこう》に 連絡《れんらく》してください。", vi: "Trường hợp làm mất thẻ, hãy liên lạc ngay với ngân hàng." },
      { jp: "暗証番号《あんしょうばんごう》を 間違《まちが》えた 場合《ばあい》は、窓口《まどぐち》へ 来《き》てください。", vi: "Trường hợp nhập sai mã PIN, hãy đến quầy giao dịch." },
      { jp: "通帳《つうちょう》を 忘《わす》れた 場合《ばあい》は、カードで 下《お》ろせます。", vi: "Trường hợp quên sổ, có thể rút bằng thẻ." },
    ],
    dialogueJp: "三回《さんかい》 間違《まちが》えた 場合《ばあい》は、カードが 使《つか》えません。",
    dialogueVi: "Trường hợp nhập sai 3 lần thì thẻ sẽ không dùng được. (Hội thoại 4)",
  },
  {
    id: "l10g-shika",
    title: "Chỉ ~ thôi: 〜しか〜ません",
    formula: "Danh từ / Số lượng + しか + động từ phủ định",
    useVi: "\"Chỉ ~ thôi (không hơn)\": luôn đi cặp với động từ PHỦ ĐỊNH — 残高が五千円しかありません (số dư chỉ còn 5.000 yên thôi), 窓口は平日しか開いていません. Nhấn mạnh sự ít ỏi / giới hạn, khác 〜だけ (nêu sự thật trung tính).",
    examples: [
      { jp: "残高《ざんだか》は 五千円《ごせんえん》しか ありません。", vi: "Số dư chỉ còn 5.000 yên thôi." },
      { jp: "窓口《まどぐち》は 平日《へいじつ》しか 開《あ》いていません。", vi: "Quầy giao dịch chỉ mở ngày thường thôi." },
      { jp: "この ATMは 現金《げんきん》しか 出《で》ません。", vi: "ATM này chỉ nhả tiền mặt thôi." },
    ],
    dialogueJp: "残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》しか ないんだ。",
    dialogueVi: "Số dư chỉ còn 5.800 yên thôi. (Hội thoại 6)",
  },
];

export const L10_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "口座《こうざ》を 預《あず》けます。",
    right: "お金《かね》を 口座《こうざ》に 預《あず》けます。",
    why: "預ける lấy tân ngữ là TIỀN gửi vào, còn tài khoản là nơi nhận (đi với に). Mở tài khoản thì dùng cụm khác hẳn: 口座を開きます.",
  },
  {
    wrong: "残高《ざんこう》を 確認《かくにん》します。",
    right: "残高《ざんだか》を 確認《かくにん》します。",
    why: "残高 đọc là ざんだか — chữ 高 ở đây đọc ダカ (âm đục), không đọc コウ. Đây là cách đọc phải nhớ cả cụm, giống 時給 (じきゅう) ở Bài 9.",
  },
  {
    wrong: "相手《あいて》の 口座《こうざ》を 振《ふ》り込《こ》みます。",
    right: "相手《あいて》の 口座《こうざ》に お金《かね》を 振《ふ》り込《こ》みます。",
    why: "振り込む có hai vị trí: tiền chuyển đi với を, tài khoản đích đi với に. Nói 口座を振り込む nghe như 'chuyển khoản cái tài khoản đi' — sai hẳn ý.",
  },
  {
    wrong: "暗証番号《あんしょうばんごう》は 四《よん》つです。",
    right: "暗証番号《あんしょうばんごう》は 四桁《よんけた》です。",
    why: "Đếm số CHỮ SỐ của một con số thì dùng 桁 (けた), không dùng 〜つ. Mã PIN 4 chữ số là 四桁, số tài khoản 7 chữ số là 七桁.",
  },
];

export const L10_DIALOGUES: Dialogue[] = [
  {
    id: "l10d1",
    studentName: "リン",
    partnerName: "銀行員",
    title: "Mở tài khoản ở ngân hàng",
    scene: "Linh đến ngân hàng Sakura gần trường (ôn Bài 9: lương được chuyển khoản nên cần tài khoản) để mở tài khoản lần đầu.",
    prepWordIds: ["l10v-kouza", "l10v-inkan", "l10vb-hiraku"],
    lines: [
      { who: "student", jp: "すみません、口座《こうざ》を 開《ひら》きたいです。", vi: "Xin lỗi, tôi muốn mở một tài khoản ạ." },
      { who: "teacher", jp: "はい。在留《ざいりゅう》カードと 印鑑《いんかん》が 必要《ひつよう》です。お持《も》ちですか。", vi: "Vâng. Cần có thẻ cư trú và con dấu. Bạn có mang theo không?" },
      { who: "student", jp: "はい、持《も》って 来《き》ました。現金《げんきん》も 一万円《いちまんえん》あります。", vi: "Có ạ, tôi đã mang theo. Tôi cũng có 10.000 yên tiền mặt." },
      { who: "teacher", jp: "では、申込書《もうしこみしょ》に 記入《きにゅう》してください。住所《じゅうしょ》と 名前《なまえ》を 書《か》いてください。", vi: "Vậy hãy điền vào đơn đăng ký. Hãy viết địa chỉ và họ tên." },
      { who: "student", jp: "分《わ》かります。一万円《いちまんえん》を 預《あず》けます。", vi: "Tôi hiểu rồi. Tôi gửi vào 10.000 yên ạ." },
      { who: "teacher", jp: "通帳《つうちょう》は 今日《きょう》 お渡《わた》しします。キャッシュカードは 一週間《いっしゅうかん》で 家《いえ》に 届《とど》きます。", vi: "Sổ tài khoản tôi sẽ trao hôm nay. Thẻ ATM khoảng 1 tuần sẽ được gửi về nhà." },
      { who: "student", jp: "土日《どにち》は 銀行《ぎんこう》へ 来《こ》られますか。", vi: "Thứ Bảy, Chủ nhật có đến ngân hàng được không ạ?" },
      { who: "teacher", jp: "窓口《まどぐち》は 平日《へいじつ》だけです。土日《どにち》は ATMだけ 使《つか》えます。", vi: "Quầy giao dịch chỉ mở ngày thường. Thứ Bảy, Chủ nhật chỉ dùng được ATM thôi." },
      { who: "student", jp: "分《わ》かります。ありがとうございます。", vi: "Tôi hiểu rồi. Cảm ơn bạn." },
    ],
  },
  {
    id: "l10d2",
    studentName: "リン",
    partnerName: "銀行員",
    title: "Học cách dùng ATM",
    scene: "Thẻ ATM đã về đến nhà (ôn Bài 8: 届く). Linh quay lại ngân hàng, nhờ nhân viên chỉ cách rút tiền lần đầu.",
    prepWordIds: ["l10v-anshou", "l10v-button", "l10vb-hikidasu"],
    lines: [
      { who: "student", jp: "すみません、ATMの 使《つか》い方《かた》を 教《おし》えてください。", vi: "Xin lỗi, hãy chỉ cho tôi cách dùng ATM ạ." },
      { who: "teacher", jp: "いいですよ。まず、カードを 入《い》れてください。", vi: "Được chứ. Trước tiên, hãy cho thẻ vào." },
      { who: "teacher", jp: "「引《ひ》き出《だ》し」の ボタンを 押《お》せば、金額《きんがく》の 画面《がめん》が 出《で》ます。", vi: "Nếu bấm nút “Rút tiền” thì màn hình nhập số tiền sẽ hiện ra." },
      { who: "student", jp: "暗証番号《あんしょうばんごう》は いつ 入《い》れますか。", vi: "Mã PIN thì nhập lúc nào ạ?" },
      { who: "teacher", jp: "ボタンの 後《あと》です。四桁《よんけた》の 暗証番号《あんしょうばんごう》を 入《い》れてください。", vi: "Sau khi bấm nút. Hãy nhập mã PIN 4 chữ số." },
      { who: "student", jp: "五千円《ごせんえん》を 引《ひ》き出《だ》したいです。", vi: "Tôi muốn rút 5.000 yên." },
      { who: "teacher", jp: "この ボタンを 押《お》せば、お金《かね》が 出《で》ます。明細《めいさい》も 出《で》ますよ。", vi: "Nếu bấm nút này thì tiền sẽ ra. Giấy sao kê cũng ra nữa đấy." },
      { who: "student", jp: "手数料《てすうりょう》は かかりますか。", vi: "Có mất phí không ạ?" },
      { who: "teacher", jp: "昼《ひる》は かかりません。夜《よる》は 百十円《ひゃくじゅうえん》 かかります。", vi: "Ban ngày thì không. Buổi tối thì mất 110 yên." },
    ],
  },
  {
    id: "l10d3",
    studentName: "リン",
    partnerName: "銀行員",
    title: "Hỏi thủ tục gửi tiền về Việt Nam",
    scene: "Linh hỏi trước thủ tục gửi tiền về cho gia đình (ôn Bài 9: 〜ために) để ngày lương về là gửi được ngay.",
    prepWordIds: ["l10v-soukin", "l10v-tesuuryou", "l10v-aite"],
    lines: [
      { who: "student", jp: "すみません、ベトナムの 家族《かぞく》に 送金《そうきん》したいです。仕方《しかた》を 教《おし》えてください。", vi: "Xin lỗi, tôi muốn gửi tiền cho gia đình ở Việt Nam. Hãy chỉ cho tôi cách gửi ạ." },
      { who: "teacher", jp: "海外《かいがい》送金《そうきん》ですね。相手《あいて》の 口座番号《こうざばんごう》と 住所《じゅうしょ》が 必要《ひつよう》です。", vi: "Gửi tiền ra nước ngoài nhỉ. Cần số tài khoản và địa chỉ của người nhận." },
      { who: "student", jp: "五万円《ごまんえん》を 送《おく》りたいです。手数料《てすうりょう》は いくらですか。", vi: "Tôi muốn gửi 50.000 yên. Phí là bao nhiêu ạ?" },
      { who: "teacher", jp: "手数料《てすうりょう》は 二千円《にせんえん》です。全部《ぜんぶ》で 五万二千円《ごまんにせんえん》 かかります。", vi: "Phí là 2.000 yên. Tổng cộng mất 52.000 yên." },
      { who: "student", jp: "日数《にっすう》は どのくらいですか。", vi: "Mất khoảng bao nhiêu ngày ạ?" },
      { who: "teacher", jp: "約《やく》三日《みっか》で 家族《かぞく》に 届《とど》きます。", vi: "Khoảng 3 ngày là đến tay gia đình bạn." },
      { who: "student", jp: "分《わ》かります。今日《きょう》、送金《そうきん》の 紙《かみ》を 書《か》いておきます。給料《きゅうりょう》が 入《はい》ったら、すぐ 送金《そうきん》します。", vi: "Tôi hiểu rồi. Hôm nay tôi sẽ viết sẵn giấy gửi tiền. Khi lương về, tôi gửi ngay." },
      { who: "teacher", jp: "はい、その 紙《かみ》を 持《も》って 来《き》てください。", vi: "Vâng, hãy mang theo tờ giấy đó đến." },
    ],
  },
  {
    id: "l10d4",
    studentName: "リン",
    partnerName: "銀行員",
    title: "Nhập sai mã PIN",
    scene: "Linh nhập sai mã PIN 2 lần ở ATM, lo thẻ bị khóa nên vào quầy hỏi nhân viên (ôn Bài 9: 連絡).",
    prepWordIds: ["l10vb-machigaeru", "l10v-anshou", "l10v-madoguchi"],
    lines: [
      { who: "student", jp: "すみません、暗証番号《あんしょうばんごう》を 間違《まちが》えました。二回《にかい》 間違《まちが》えました。", vi: "Xin lỗi, tôi đã nhập sai mã PIN. Tôi sai 2 lần rồi ạ." },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》ですよ。二回《にかい》は まだ 使《つか》えます。", vi: "Không sao đâu. Sai 2 lần thì vẫn dùng được." },
      { who: "student", jp: "三回《さんかい》 間違《まちが》えたら、どうなりますか。", vi: "Nếu sai 3 lần thì sẽ thế nào ạ?" },
      { who: "teacher", jp: "三回《さんかい》 間違《まちが》えた 場合《ばあい》は、カードが 使《つか》えません。窓口《まどぐち》へ 来《き》てください。", vi: "Trường hợp nhập sai 3 lần thì thẻ sẽ không dùng được. Hãy đến quầy giao dịch." },
      { who: "student", jp: "カードを なくした 場合《ばあい》は？", vi: "Trường hợp làm mất thẻ thì sao ạ?" },
      { who: "teacher", jp: "すぐ 銀行《ぎんこう》に 電話《でんわ》で 連絡《れんらく》してください。", vi: "Hãy liên lạc ngay với ngân hàng bằng điện thoại." },
      { who: "student", jp: "分《わ》かります。暗証番号《あんしょうばんごう》を よく 確認《かくにん》してから 入《い》れます。", vi: "Tôi hiểu rồi. Tôi sẽ kiểm tra kỹ mã PIN rồi mới nhập." },
    ],
  },
  {
    id: "l10d5",
    studentName: "リン",
    partnerName: "郵便局員",
    title: "Gửi tiền mặt ở bưu điện",
    scene: "Ở bưu điện (ôn Bài 8), Linh gửi 現金書留 10.000 yên cho người bạn ở Kyoto và hỏi về tài khoản ゆうちょ.",
    prepWordIds: ["l10v-genkin-kakitome", "l10v-yuucho", "l10v-fuutou"],
    lines: [
      { who: "student", jp: "すみません、現金書留《げんきんかきとめ》で 一万円《いちまんえん》を 送《おく》りたいです。", vi: "Xin lỗi, tôi muốn gửi 10.000 yên bằng thư bảo đảm tiền mặt ạ." },
      { who: "teacher", jp: "はい。専用《せんよう》の 封筒《ふうとう》が 必要《ひつよう》です。二十一円《にじゅういちえん》です。", vi: "Vâng. Cần phong bì chuyên dụng, giá 21 yên." },
      { who: "student", jp: "手数料《てすうりょう》は いくらですか。", vi: "Phí là bao nhiêu ạ?" },
      { who: "teacher", jp: "書留《かきとめ》の 手数料《てすうりょう》は 四百八十円《よんひゃくはちじゅうえん》です。全部《ぜんぶ》で 五百一円《ごひゃくいちえん》です。", vi: "Phí bảo đảm là 480 yên. Tổng cộng là 501 yên." },
      { who: "student", jp: "分《わ》かります。封筒《ふうとう》に 住所《じゅうしょ》を 記入《きにゅう》します。", vi: "Tôi hiểu rồi. Tôi sẽ điền địa chỉ vào phong bì." },
      { who: "teacher", jp: "はい、お願《ねが》いします。京都《きょうと》へは 二日《ふつか》ぐらいで 届《とど》きます。", vi: "Vâng, nhờ bạn. Gửi đi Kyoto khoảng 2 ngày là đến." },
      { who: "student", jp: "あの、ゆうちょ銀行《ぎんこう》の 口座《こうざ》も ここで 開《ひら》けますか。", vi: "À, tài khoản ngân hàng Yuucho cũng mở ở đây được không ạ?" },
      { who: "teacher", jp: "はい、開《ひら》けます。ゆうちょの カードは 全国《ぜんこく》の 郵便局《ゆうびんきょく》の ATMで 使《つか》えますよ。", vi: "Được chứ. Thẻ Yuucho dùng được ở ATM của bưu điện trên toàn quốc đấy." },
    ],
  },
  {
    id: "l10d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Ngày lương về — gửi tiền về nhà",
    scene: "Ngày 25, lương baito của Bài 9 được chuyển khoản vào tài khoản mới. Linh và Hana xem số dư và nói về lần gửi tiền đầu tiên về Việt Nam.",
    prepWordIds: ["l10v-zandaka", "l10vb-soukinsuru", "l10v-chokin"],
    lines: [
      { who: "teacher", jp: "リンさん、今日《きょう》は 給料日《きゅうりょうび》だね。残高《ざんだか》を 確認《かくにん》した？", vi: "Linh này, hôm nay là ngày lương đấy. Bạn kiểm tra số dư chưa?" },
      { who: "student", jp: "うん、確認《かくにん》したよ。給料《きゅうりょう》 五万二千八百円《ごまんにせんはっぴゃくえん》が 振《ふ》り込《こ》まれた。", vi: "Rồi, mình kiểm tra rồi. Lương 52.800 yên đã được chuyển khoản vào." },
      { who: "teacher", jp: "前《まえ》の 五千円《ごせんえん》と 合《あ》わせて、五万七千八百円《ごまんななせんはっぴゃくえん》だね。", vi: "Cộng với 5.000 yên trước đó là 57.800 yên nhỉ." },
      { who: "student", jp: "うん。今日《きょう》、家族《かぞく》に 五万円《ごまんえん》を 送金《そうきん》するよ。紙《かみ》は 前《まえ》に 書《か》いておいた。", vi: "Ừ. Hôm nay mình gửi 50.000 yên cho gia đình. Giấy tờ mình đã viết sẵn từ trước rồi." },
      { who: "teacher", jp: "手数料《てすうりょう》 二千円《にせんえん》を 引《ひ》くと、残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》だけだね。", vi: "Trừ phí 2.000 yên thì số dư chỉ còn 5.800 yên thôi nhỉ." },
      { who: "student", jp: "そう。残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》しか ないんだ。でも、来月《らいげつ》から 貯金《ちょきん》も 始《はじ》めるよ。", vi: "Đúng vậy. Số dư chỉ còn 5.800 yên thôi. Nhưng từ tháng sau mình cũng bắt đầu tiết kiệm." },
      { who: "teacher", jp: "家族《かぞく》は 喜《よろこ》ぶね。三日《みっか》で 届《とど》くよ。", vi: "Gia đình bạn sẽ vui lắm. Khoảng 3 ngày là đến nơi đấy." },
      { who: "student", jp: "うん、今晩《こんばん》、国《くに》の 家族《かぞく》に 電話《でんわ》するよ。", vi: "Ừ, tối nay mình sẽ gọi điện cho gia đình ở quê." },
    ],
  },
];

export const L10_LISTENING: ListeningItem[] = [
  {
    id: "l10l1",
    title: "Nghe 1 · Mở tài khoản cần gì",
    jp: "口座《こうざ》を 開《ひら》く 時《とき》、在留《ざいりゅう》カードと 印鑑《いんかん》が 必要《ひつよう》です。現金《げんきん》も 持《も》って 来《き》てください。",
    vi: "Khi mở tài khoản, cần thẻ cư trú và con dấu. Hãy mang theo cả tiền mặt.",
    question: "Mở tài khoản cần mang theo những gì?",
    options: ["Thẻ cư trú, con dấu và tiền mặt", "Sổ tài khoản và thẻ ATM", "Chỉ cần điện thoại"],
    answer: 0,
    explain: "在留カードと印鑑が必要です — cần thẻ cư trú và con dấu (mẫu 〜が必要です của bài).",
  },
  {
    id: "l10l2",
    title: "Nghe 2 · Thẻ ATM bao giờ về",
    jp: "通帳《つうちょう》は 今日《きょう》 もらえます。キャッシュカードは 一週間《いっしゅうかん》で 家《いえ》に 届《とど》きます。",
    vi: "Sổ tài khoản nhận được ngay hôm nay. Thẻ ATM khoảng 1 tuần sẽ được gửi về nhà.",
    question: "Thẻ ATM bao giờ đến nhà?",
    options: ["Ngay hôm nay", "Sau 1 tuần", "Sau 1 tháng"],
    answer: 1,
    explain: "キャッシュカードは一週間で家に届きます — thẻ khoảng 1 tuần là đến (ôn 届く của Bài 8).",
  },
  {
    id: "l10l3",
    title: "Nghe 3 · Phí rút tiền buổi tối",
    jp: "ATMで お金《かね》を 下《お》ろせます。昼《ひる》は 手数料《てすうりょう》が かかりません。夜《よる》は 百十円《ひゃくじゅうえん》 かかります。",
    vi: "Có thể rút tiền ở ATM. Ban ngày không mất phí. Buổi tối mất 110 yên.",
    question: "Rút tiền buổi tối mất phí bao nhiêu?",
    options: ["Không mất phí", "110 yên", "210 yên"],
    answer: 1,
    explain: "夜は百十円かかります — buổi tối mất 110 yên, đúng số liệu xuyên suốt bài.",
  },
  {
    id: "l10l4",
    title: "Nghe 4 · Nhập sai mã PIN",
    jp: "暗証番号《あんしょうばんごう》を 三回《さんかい》 間違《まちが》えた 場合《ばあい》は、カードが 使《つか》えません。窓口《まどぐち》へ 来《き》てください。",
    vi: "Trường hợp nhập sai mã PIN 3 lần thì thẻ sẽ không dùng được. Hãy đến quầy giao dịch.",
    question: "Nhập sai mã PIN mấy lần thì thẻ không dùng được?",
    options: ["1 lần", "2 lần", "3 lần"],
    answer: 2,
    explain: "三回間違えた場合は — trường hợp sai 3 lần (mẫu 〜場合は của bài).",
  },
  {
    id: "l10l5",
    title: "Nghe 5 · Gửi tiền về Việt Nam",
    jp: "五万円《ごまんえん》を ベトナムへ 送金《そうきん》します。手数料《てすうりょう》は 二千円《にせんえん》です。約《やく》三日《みっか》で 家族《かぞく》に 届《とど》きます。",
    vi: "Tôi gửi 50.000 yên về Việt Nam. Phí là 2.000 yên. Khoảng 3 ngày là đến tay gia đình.",
    question: "Tiền gửi về Việt Nam mất khoảng bao nhiêu ngày?",
    options: ["Khoảng 1 ngày", "Khoảng 3 ngày", "Khoảng 1 tuần"],
    answer: 1,
    explain: "約三日で家族に届きます — khoảng 3 ngày là đến, khớp hội thoại 3 và 6.",
  },
  {
    id: "l10l6",
    title: "Nghe 6 · Giờ làm việc của ngân hàng",
    jp: "窓口《まどぐち》は 平日《へいじつ》の 九時《くじ》から 三時《さんじ》までです。土日《どにち》は 窓口《まどぐち》が 開《あ》いていません。ATMだけ 使《つか》えます。",
    vi: "Quầy giao dịch mở ngày thường từ 9 giờ đến 3 giờ. Thứ Bảy, Chủ nhật quầy không mở, chỉ dùng được ATM.",
    question: "Thứ Bảy, Chủ nhật dùng được gì ở ngân hàng?",
    options: ["Cả quầy và ATM", "Chỉ ATM", "Không dùng được gì"],
    answer: 1,
    explain: "土日はATMだけ使えます — cuối tuần chỉ dùng được ATM (thể khả năng của bài).",
  },
  {
    id: "l10l7",
    title: "Nghe 7 · Gửi tiền mặt ở bưu điện",
    jp: "郵便局《ゆうびんきょく》で 現金書留《げんきんかきとめ》を 送《おく》ります。封筒《ふうとう》は 二十一円《にじゅういちえん》、手数料《てすうりょう》は 四百八十円《よんひゃくはちじゅうえん》です。",
    vi: "Tôi gửi thư bảo đảm tiền mặt ở bưu điện. Phong bì 21 yên, phí 480 yên.",
    question: "Tổng chi phí gửi thư bảo đảm tiền mặt là bao nhiêu?",
    options: ["480 yên", "501 yên", "521 yên"],
    answer: 1,
    explain: "21 + 480 = 501円 — phong bì 21 yên cộng phí bảo đảm 480 yên (hội thoại 5).",
  },
  {
    id: "l10l8",
    title: "Nghe 8 · Số dư sau ngày lương",
    jp: "給料《きゅうりょう》 五万二千八百円《ごまんにせんはっぴゃくえん》が 振《ふ》り込《こ》まれました。残高《ざんだか》は 五千円《ごせんえん》と 合《あ》わせて 五万七千八百円《ごまんななせんはっぴゃくえん》です。",
    vi: "Lương 52.800 yên đã được chuyển khoản vào. Số dư cộng với 5.000 yên trước đó là 57.800 yên.",
    question: "Số dư sau khi lương về là bao nhiêu?",
    options: ["52.800 yên", "57.800 yên", "5.800 yên"],
    answer: 1,
    explain: "5.000 + 52.800 = 57.800円 — trước khi trừ khoản gửi về nhà 52.000 yên (hội thoại 6).",
  },
];

export const L10_READING: ReadingData = {
  title: "Tài khoản ngân hàng đầu tiên của Linh",
  paragraphs: [
    "私《わたし》は リンです。アルバイトの 給料《きゅうりょう》は 銀行《ぎんこう》に 振込《ふりこみ》ですから、口座《こうざ》が 必要《ひつよう》でした。学校《がっこう》の 近《ちか》くの さくら銀行《ぎんこう》へ 行《い》きました。在留《ざいりゅう》カードと 印鑑《いんかん》を 持《も》って 行《い》きました。申込書《もうしこみしょ》に 記入《きにゅう》して、一万円《いちまんえん》を 預《あず》けました。通帳《つうちょう》は その 日《ひ》に もらいました。",
    "一週間《いっしゅうかん》の 後《あと》、キャッシュカードが 家《いえ》に 届《とど》きました。銀行員《ぎんこういん》に ATMの 使《つか》い方《かた》を 教《おし》えてもらいました。ボタンを 押《お》せば、お金《かね》が 出《で》ます。初《はじ》めて 五千円《ごせんえん》を 引《ひ》き出《だ》しました。暗証番号《あんしょうばんごう》は 四桁《よんけた》です。三回《さんかい》 間違《まちが》えた 場合《ばあい》は、カードが 使《つか》えませんから、気《き》を 付《つ》けます。",
    "二十五日《にじゅうごにち》、給料《きゅうりょう》 五万二千八百円《ごまんにせんはっぴゃくえん》が 振《ふ》り込《こ》まれました。残高《ざんだか》は 五万七千八百円《ごまんななせんはっぴゃくえん》に なりました。その 日《ひ》、家族《かぞく》に 五万円《ごまんえん》を 送金《そうきん》しました。手数料《てすうりょう》は 二千円《にせんえん》でした。約《やく》三日《みっか》で お金《かね》が 家族《かぞく》に 届《とど》きました。残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》しか ありませんが、来月《らいげつ》から 貯金《ちょきん》も 始《はじ》めます。",
  ],
  questions: [
    {
      q: "リンさんは 口座《こうざ》を 開《ひら》く 時《とき》、何《なに》を 持《も》って 行《い》きましたか。",
      options: ["在留《ざいりゅう》カードと 印鑑《いんかん》", "通帳《つうちょう》と キャッシュカード", "履歴書《りれきしょ》と 保険証《ほけんしょう》"],
      answer: 0,
      explain: "Đoạn 1: 在留カードと印鑑を持って行きました — mang thẻ cư trú và con dấu (mẫu 〜が必要です).",
    },
    {
      q: "キャッシュカードは いつ 届《とど》きましたか。",
      options: ["その 日《ひ》", "一週間《いっしゅうかん》の 後《あと》", "二十五日《にじゅうごにち》"],
      answer: 1,
      explain: "Đoạn 2: 一週間の後、キャッシュカードが家に届きました — sau 1 tuần thẻ được gửi về nhà.",
    },
    {
      q: "送金《そうきん》の 後《あと》、残高《ざんだか》は いくらに なりましたか。",
      options: ["五万七千八百円《ごまんななせんはっぴゃくえん》", "五万円《ごまんえん》", "五千八百円《ごせんはっぴゃくえん》"],
      answer: 2,
      explain: "Đoạn 3: 57.800 − 50.000 − 2.000 (phí) = 5.800円 — 残高は五千八百円しかありません (mẫu 〜しか〜ません).",
    },
  ],
};

export const L10_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「残高」の意味は？", options: ["mã PIN", "số dư trong tài khoản", "phí dịch vụ", "hạn mức"], answer: 1, explain: "残高 (ざんだか) = số dư. Mã PIN là 暗証番号, phí là 手数料." },
  { type: "Chọn cách đọc", q: "「残高」の読み方は？", options: ["ざんこう", "ざんだか", "のこりだか", "ざんたか"], answer: 1, explain: "残高 đọc là ざんだか — chữ 高 đọc đục thành ダカ, phải nhớ cả cụm." },
  { type: "Điền vào câu", q: "一万円《いちまんえん》を 銀行《ぎんこう》 ＿＿ 預《あず》けます。", options: ["を", "に", "へ", "と"], answer: 1, explain: "預ける: tiền đi với を, ngân hàng nhận tiền đi với に — 銀行に預けます." },
  { type: "Chọn nghĩa", q: "「手数料」の意味は？", options: ["tiền lãi", "tỷ giá", "phí dịch vụ", "tiền xu"], answer: 2, explain: "手数料 (てすうりょう) = phí dịch vụ. Tiền lãi là 利子, tỷ giá là 為替." },
  { type: "Điền vào câu", q: "ボタンを 押《お》 ＿＿、お金《かね》が 出《で》ます。(nếu bấm nút)", options: ["せば", "して", "しながら", "のために"], answer: 0, explain: "Điều kiện 〜ば: 押す → 押せば. “Bấm nút thì tiền ra.”" },
  { type: "Chọn kanji theo cách đọc", q: "「こうざ」はどれですか。", options: ["口座", "通帳", "印鑑", "窓口"], answer: 0, explain: "こうざ = 口座 = tài khoản. 通帳 là sổ, 印鑑 là con dấu, 窓口 là quầy." },
  { type: "Điền vào câu", q: "残高《ざんだか》は 五千八百円《ごせんはっぴゃくえん》 ＿＿ ありません。", options: ["だけ", "しか", "まで", "ごろ"], answer: 1, explain: "〜しか〜ません = chỉ ~ thôi: 五千八百円しかありません — luôn đi với phủ định." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng khi nói cách dùng ATM?", options: ["ATMの使い方を教えてください", "ATMを使う方を教えてください", "ATMの使いったを教えてください", "ATMの方使い方を教えてください"], answer: 0, explain: "〜方 = thể ます bỏ ます + 方: 使う → 使い方. ATMの使い方を教えてください." },
  { type: "Chọn nghĩa", q: "「現金書留」の意味は？", options: ["thẻ ATM của bưu điện", "thư bảo đảm gửi tiền mặt", "lệnh chuyển tiền", "sổ tiết kiệm"], answer: 1, explain: "現金書留 (げんきんかきとめ) = thư bảo đảm để gửi tiền mặt trong nước Nhật qua bưu điện." },
  { type: "Điền vào câu", q: "カードを なくした ＿＿ は、すぐ 銀行《ぎんこう》に 連絡《れんらく》してください。", options: ["場合", "ため", "前", "ながら"], answer: 0, explain: "〜場合は = trường hợp ~: なくした場合は — mẫu xử lý sự cố của bài." },
];

export const LESSON8: LessonContent = {
  id: "l8",
  no: 8,
  jpKicker: "手続《てつづ》きと郵便局《ゆうびんきょく》",
  titleVi: "Thủ tục hành chính & Bưu điện",
  headerBlurb:
    "Bài 8 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–7 để ôn lại (ôn xoắn ốc) — 〜てはいけません và 〜なければなりません là cặp mẫu bắt buộc / cấm đoán của mọi thủ tục, 〜までに là hạn chót, và các từ 職員室・事務室・掲示板・担当 bị bỏ khỏi Bài 1 ngày trước nay trở lại đúng bài cần dùng đến chúng.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của chuyện làm giấy tờ: ở tòa thị chính, giấy tờ & điền form, thủ tục ở trường, ở bưu điện, gửi đồ & cước phí. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay ở quầy thủ tục. Trọng tâm là cặp 送る (người gửi đi) / 届く (đồ tự đến nơi), và 記入する (điền form) khác 書く (viết nói chung).",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là làm được thủ tục đổi địa chỉ, xin giấy chứng nhận và gửi bưu kiện ra nước ngoài.",
  numbersTitle: "Số thứ tự – hạn chót – cước phí gửi",
  numbersSub:
    "Đọc số thứ tự và số quầy bằng 〜番, nói hạn chót bằng 〜までに và khoảng ngày bằng 〜ぐらい, và đọc cước phí gửi đồ bằng 〜円 kèm trọng lượng 〜キロ.",
  numberTables: [
    {
      title: "Số thứ tự & quầy (〜番)",
      rows: [
        { label: "số 1", jp: "一番", reading: "いちばん" },
        { label: "số 3", jp: "三番", reading: "さんばん" },
        { label: "quầy số 3", jp: "三番の窓口", reading: "さんばんのまどぐち" },
        { label: "số 10", jp: "十番", reading: "じゅうばん" },
        { label: "số 25 (của Linh)", jp: "二十五番", reading: "にじゅうごばん" },
        { label: "mã bưu chính", jp: "郵便番号", reading: "ゆうびんばんごう" },
      ],
    },
    {
      title: "Hạn chót & khoảng ngày",
      rows: [
        { label: "3 ngày sau", jp: "三日後", reading: "みっかご" },
        { label: "khoảng 2 ngày", jp: "二日ぐらい", reading: "ふつかぐらい" },
        { label: "1 tuần", jp: "一週間", reading: "いっしゅうかん" },
        { label: "trong vòng 2 tuần", jp: "二週間までに", reading: "にしゅうかんまでに" },
        { label: "trước thứ Sáu", jp: "金曜日までに", reading: "きんようびまでに" },
        { label: "khoảng 1 tháng", jp: "一か月ぐらい", reading: "いっかげつぐらい" },
      ],
    },
    {
      title: "Cước phí & trọng lượng",
      rows: [
        { label: "photocopy 10 yên", jp: "十円", reading: "じゅうえん" },
        { label: "tem thư 110 yên", jp: "百十円", reading: "ひゃくじゅうえん" },
        { label: "giấy chứng nhận 200 yên", jp: "二百円", reading: "にひゃくえん" },
        { label: "phiếu cư dân 300 yên", jp: "三百円", reading: "さんびゃくえん" },
        { label: "đường biển 1.200 yên", jp: "千二百円", reading: "せんにひゃくえん" },
        { label: "đường hàng không 2.800 yên", jp: "二千八百円", reading: "にせんはっぴゃくえん" },
        { label: "500 gram", jp: "五百グラム", reading: "ごひゃくグラム" },
        { label: "2 kg (bưu kiện của Linh)", jp: "二キロ", reading: "にキロ" },
      ],
    },
  ],
  cando: L8_CANDO,
  vocabGroups: L8_VOCAB_GROUPS,
  verbs: L8_VERBS,
  kanji: L8_KANJI,
  grammar: L8_GRAMMAR,
  mistakes: L8_MISTAKES,
  dialogues: L8_DIALOGUES,
  listening: L8_LISTENING,
  reading: L8_READING,
  quiz: L8_QUIZ,
  allWords: buildAllWords(L8_VOCAB_GROUPS, L8_VERBS),
};

export const LESSON9: LessonContent = {
  id: "l9",
  no: 9,
  jpKicker: "アルバイト",
  titleVi: "Việc làm thêm",
  headerBlurb:
    "Bài 9 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–8 để ôn lại (ôn xoắn ốc) — Linh tìm baito ở chính konbini của Bài 2, mang theo 在留カード như Bài 8, dùng lại mẫu 〜なければなりません / 〜たら của Bài 8 cho quy định báo nghỉ, và sốt 38 độ của Bài 7 cho buổi xin nghỉ. Trọng tâm ngữ pháp là 〜ことができます, 〜ために, 〜てもらえますか — ba mẫu quyết định việc xin được việc và đổi được ca.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của chuyện đi làm thêm: tìm việc & hồ sơ, ca làm & thời gian, lương & phúc lợi, công việc ở chỗ làm, xin nghỉ & đổi ca. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay ở chỗ làm. Trọng tâm là 働く đi với で (không phải を), cặp 休む (nghỉ 1 buổi) / 辞める (thôi việc hẳn), và 代わる khi nói về thay ca.",
  grammarSub:
    "8 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là ứng tuyển được, phỏng vấn được, nhờ đổi ca và xin nghỉ đúng quy định.",
  numbersTitle: "Lương – ca làm – ngày trả lương",
  numbersSub:
    "Đọc lương theo giờ bằng 時給〜円, tính lương ca và lương tháng, đọc giờ của ca sớm / ca muộn và các mốc của baito: ngày phỏng vấn, ngày trả lương 25日, tuần tập sự.",
  numberTables: [
    {
      title: "Lương theo giờ & theo tháng",
      rows: [
        { label: "lương giờ 1.100 yên", jp: "時給千百円", reading: "じきゅうせんひゃくえん" },
        { label: "1 ca 4 giờ = 4.400 yên", jp: "四千四百円", reading: "よんせんよんひゃくえん" },
        { label: "phí đi lại 1 tháng 5.000 yên", jp: "五千円", reading: "ごせんえん" },
        { label: "lương tháng 52.800 yên", jp: "五万二千八百円", reading: "ごまんにせんはっぴゃくえん" },
        { label: "tiền để dành mục tiêu 50.000 yên", jp: "五万円", reading: "ごまんえん" },
      ],
    },
    {
      title: "Ca làm & thời lượng",
      rows: [
        { label: "ca sớm 9:00 – 13:00", jp: "早番九時から一時まで", reading: "はやばんくじからいちじまで" },
        { label: "ca muộn của Linh 17:00 – 21:00", jp: "遅番五時から九時まで", reading: "おそばんごじからくじまで" },
        { label: "1 ca 4 giờ", jp: "四時間", reading: "よじかん" },
        { label: "nghỉ giải lao 30 phút", jp: "休憩三十分", reading: "きゅうけいさんじゅっぷん" },
        { label: "tăng ca 1 giờ", jp: "残業一時間", reading: "ざんぎょういちじかん" },
        { label: "3 buổi / tuần, 12 buổi / tháng", jp: "週に三回、月に十二回", reading: "しゅうにさんかい、つきにじゅうにかい" },
      ],
    },
    {
      title: "Các mốc ngày của baito",
      rows: [
        { label: "phỏng vấn: thứ Sáu 15:00", jp: "金曜日三時", reading: "きんようびさんじ" },
        { label: "bắt đầu làm: thứ Hai tuần sau", jp: "来週の月曜日", reading: "らいしゅうのげつようび" },
        { label: "tập sự 1 tuần", jp: "研修一週間", reading: "けんしゅういっしゅうかん" },
        { label: "ngày trả lương: ngày 25", jp: "給料日二十五日", reading: "きゅうりょうびにじゅうごにち" },
      ],
    },
  ],
  cando: L9_CANDO,
  vocabGroups: L9_VOCAB_GROUPS,
  verbs: L9_VERBS,
  kanji: L9_KANJI,
  grammar: L9_GRAMMAR,
  mistakes: L9_MISTAKES,
  dialogues: L9_DIALOGUES,
  listening: L9_LISTENING,
  reading: L9_READING,
  quiz: L9_QUIZ,
  allWords: buildAllWords(L9_VOCAB_GROUPS, L9_VERBS),
};

export const LESSON10: LessonContent = {
  id: "l10",
  no: 10,
  jpKicker: "銀行《ぎんこう》",
  titleVi: "Ngân hàng & Bưu điện nâng cao",
  headerBlurb:
    "Bài 10 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–9 để ôn lại (ôn xoắn ốc) — chính tài khoản mở ở bài này là nơi nhận khoản lương chuyển khoản （振込） của Bài 9, giấy tờ mang theo là 在留カード của Bài 8, và mẫu 〜しか〜ません / 〜場合は biến chuyện tiền bạc thành ngữ pháp dùng được mỗi ngày. Trọng tâm là mở được tài khoản, dùng được ATM và gửi được tiền về nhà.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của chuyện tiền bạc ở Nhật: ở ngân hàng & mở tài khoản, giao dịch tiền, ATM & thẻ, gửi tiền về nhà & đổi tiền, ở bưu điện nâng cao. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay ở ngân hàng. Trọng tâm là cặp 預ける (gửi vào) / 引き出す (rút ra) và đích đến của 振り込む đi với に.",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là mở được tài khoản, rút được tiền, xử lý được sự cố thẻ và gửi được tiền về Việt Nam.",
  numbersTitle: "Số tiền lớn – giờ giao dịch – số ngày gửi tiền",
  numbersSub:
    "Đọc số tiền lớn bằng 〜万円, nói giờ mở quầy và giờ ATM, đếm chữ số bằng 〜桁, và nói số ngày tiền đi bằng 〜日ぐらい.",
  numberTables: [
    {
      title: "Số tiền của bài (〜円 / 〜万円)",
      rows: [
        { label: "phong bì gửi tiền mặt 21 yên", jp: "二十一円", reading: "にじゅういちえん" },
        { label: "phí ATM buổi tối 110 yên", jp: "百十円", reading: "ひゃくじゅうえん" },
        { label: "phí bảo đảm bưu điện 480 yên", jp: "四百八十円", reading: "よんひゃくはちじゅうえん" },
        { label: "tổng gửi ở bưu điện 501 yên", jp: "五百一円", reading: "ごひゃくいちえん" },
        { label: "phí gửi tiền về VN 2.000 yên", jp: "二千円", reading: "にせんえん" },
        { label: "rút thử ở ATM 5.000 yên", jp: "五千円", reading: "ごせんえん" },
        { label: "số dư cuối 5.800 yên", jp: "五千八百円", reading: "ごせんはっぴゃくえん" },
        { label: "gửi lần đầu / gửi ở bưu điện 10.000 yên", jp: "一万円", reading: "いちまんえん" },
        { label: "gửi về gia đình 50.000 yên", jp: "五万円", reading: "ごまんえん" },
        { label: "tổng trừ khi gửi 52.000 yên", jp: "五万二千円", reading: "ごまんにせんえん" },
        { label: "lương Bài 9: 52.800 yên", jp: "五万二千八百円", reading: "ごまんにせんはっぴゃくえん" },
        { label: "số dư sau ngày lương 57.800 yên", jp: "五万七千八百円", reading: "ごまんななせんはっぴゃくえん" },
      ],
    },
    {
      title: "Giờ giao dịch",
      rows: [
        { label: "quầy giao dịch: ngày thường 9:00 – 15:00", jp: "平日九時から三時まで", reading: "へいじつくじからさんじまで" },
        { label: "ATM: 8:00 – 21:00", jp: "八時から九時まで", reading: "はちじからくじまで" },
        { label: "thứ Bảy & Chủ nhật: chỉ ATM", jp: "土日はATMだけ", reading: "どにちはエーティーエムだけ" },
      ],
    },
    {
      title: "Chữ số & số ngày",
      rows: [
        { label: "mã PIN 4 chữ số", jp: "四桁", reading: "よんけた" },
        { label: "số tài khoản 7 chữ số: 1234567", jp: "七桁・1234567", reading: "ななけた" },
        { label: "nhập sai tối đa 3 lần", jp: "三回まで", reading: "さんかいまで" },
        { label: "tiền về VN: khoảng 3 ngày", jp: "約三日", reading: "やくみっか" },
        { label: "thẻ ATM về nhà: 1 tuần", jp: "一週間", reading: "いっしゅうかん" },
        { label: "thư bảo đảm đi Kyoto: khoảng 2 ngày", jp: "二日ぐらい", reading: "ふつかぐらい" },
      ],
    },
  ],
  cando: L10_CANDO,
  vocabGroups: L10_VOCAB_GROUPS,
  verbs: L10_VERBS,
  kanji: L10_KANJI,
  grammar: L10_GRAMMAR,
  mistakes: L10_MISTAKES,
  dialogues: L10_DIALOGUES,
  listening: L10_LISTENING,
  reading: L10_READING,
  quiz: L10_QUIZ,
  allWords: buildAllWords(L10_VOCAB_GROUPS, L10_VERBS),
};

/** Các bài đã làm xong đầy đủ trong web này, theo thứ tự lộ trình. */

/* ================= BÀI 11 · 旅行 (DU LỊCH) =================
   Theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ, kanji chỉ lấy
   từ chữ xuất hiện trong từ vựng của bài, ngữ pháp nào cũng xuất hiện thật
   trong hội thoại, ôn xoắn ốc Bài 1–10 (Bài 3 đi lại, Bài 9 予定・たりたり,
   Bài 7 かもしれません, Bài 6 買い物). Số liệu nhất quán cả bài: Linh và Hana
   đi Kyoto 二泊三日 — 新幹線 東京 9:00 → 京都 11:30 (2時間30分), 片道 14,000円 /
   往復 28,000円, 旅館 1泊 8,000円 × 2 = 16,000円, 金閣寺 入場料 500円,
   お土産 八つ橋 1,000円. */

export const L11_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l11-ke-hoach",
    title: "Lên kế hoạch & đặt chỗ",
    items: [
      { id: "l11v-ryokou", jp: "旅行", reading: "りょこう", vi: "du lịch / chuyến đi", ex: "京都《きょうと》へ 旅行《りょこう》します。", exVi: "Tôi đi du lịch Kyoto." },
      { id: "l11v-keikaku", jp: "計画", reading: "けいかく", vi: "kế hoạch", ex: "旅行《りょこう》の 計画《けいかく》を 立《た》てます。", exVi: "Tôi lập kế hoạch cho chuyến đi." },
      { id: "l11v-nittei", jp: "日程", reading: "にってい", vi: "lịch trình (theo ngày)", ex: "日程《にってい》は 二泊三日《にはくみっか》です。", exVi: "Lịch trình là 3 ngày 2 đêm." },
      { id: "l11v-yoyaku", jp: "予約", reading: "よやく", vi: "việc đặt trước (phòng, vé, bàn…)", ex: "旅館《りょかん》の 予約《よやく》を します。", exVi: "Tôi đặt phòng nhà trọ." },
      { id: "l11v-oufuku", jp: "往復", reading: "おうふく", vi: "khứ hồi (đi và về)", ex: "往復《おうふく》の 切符《きっぷ》を 買《か》います。", exVi: "Tôi mua vé khứ hồi." },
      { id: "l11v-katamichi", jp: "片道", reading: "かたみち", vi: "một chiều (chỉ đi hoặc chỉ về)", ex: "片道《かたみち》は 一万四千円《いちまんよんせんえん》です。", exVi: "Vé một chiều là 14.000 yên." },
      { id: "l11v-shinkansen", jp: "新幹線", reading: "しんかんせん", vi: "tàu siêu tốc Shinkansen", ex: "新幹線《しんかんせん》で 京都《きょうと》へ 行《い》きます。", exVi: "Tôi đi Kyoto bằng tàu Shinkansen." },
      { id: "l11v-tokkyuu", jp: "特急", reading: "とっきゅう", vi: "tàu tốc hành đặc biệt", ex: "特急《とっきゅう》は 早《はや》いです。", exVi: "Tàu tốc hành đặc biệt thì nhanh." },
      { id: "l11v-jiyuuseki", jp: "自由席", reading: "じゆうせき", vi: "ghế tự do (không đặt trước, ngồi đâu cũng được)", ex: "自由席《じゆうせき》は 安《やす》いです。", exVi: "Ghế tự do thì rẻ." },
      { id: "l11v-shiteiseki", jp: "指定席", reading: "していせき", vi: "ghế chỉ định (đặt trước, có số ghế)", ex: "指定席《していせき》を 予約《よやく》します。", exVi: "Tôi đặt ghế chỉ định." },
    ],
  },
  {
    id: "l11-khach-san",
    title: "Ở khách sạn & nhà trọ",
    items: [
      { id: "l11v-ryokan", jp: "旅館", reading: "りょかん", vi: "nhà trọ kiểu Nhật", ex: "旅館《りょかん》は 京都駅《きょうとえき》の 近《ちか》くです。", exVi: "Nhà trọ ở gần ga Kyoto." },
      { id: "l11v-uketsuke", jp: "受付", reading: "うけつけ", vi: "quầy lễ tân / tiếp tân", ex: "受付《うけつけ》で 鍵《かぎ》を もらいます。", exVi: "Tôi nhận chìa khóa ở quầy lễ tân." },
      { id: "l11v-kagi", jp: "鍵", reading: "かぎ", vi: "chìa khóa", ex: "部屋《へや》の 鍵《かぎ》を なくしました。", exVi: "Tôi đã làm mất chìa khóa phòng." },
      { id: "l11v-kuushitsu", jp: "空室", reading: "くうしつ", vi: "phòng còn trống", ex: "空室《くうしつ》は ありますか。", exVi: "Còn phòng trống không ạ?" },
      { id: "l11v-manshitsu", jp: "満室", reading: "まんしつ", vi: "hết phòng / kín phòng", ex: "今日《きょう》は 満室《まんしつ》です。", exVi: "Hôm nay đã hết phòng rồi." },
      { id: "l11v-onsen", jp: "温泉", reading: "おんせん", vi: "suối nước nóng", ex: "旅館《りょかん》に 温泉《おんせん》が あります。", exVi: "Nhà trọ có suối nước nóng." },
      { id: "l11v-daiyokujou", jp: "大浴場", reading: "だいよくじょう", vi: "nhà tắm lớn (tắm chung trong khách sạn / nhà trọ)", ex: "大浴場《だいよくじょう》は 一階《いっかい》です。", exVi: "Nhà tắm lớn ở tầng 1." },
      { id: "l11v-choushoku", jp: "朝食", reading: "ちょうしょく", vi: "bữa sáng (cách nói trang trọng của 朝ご飯)", ex: "朝食《ちょうしょく》は 七時《しちじ》からです。", exVi: "Bữa sáng từ 7 giờ." },
      { id: "l11v-ippaku", jp: "一泊", reading: "いっぱく", vi: "một đêm (đếm số đêm ở lại)", ex: "一泊《いっぱく》 八千円《はっせんえん》です。", exVi: "Một đêm là 8.000 yên." },
      { id: "l11v-checkin", jp: "チェックイン", reading: "チェックイン", vi: "việc nhận phòng (check-in)", ex: "三時《さんじ》に チェックインします。", exVi: "Tôi nhận phòng lúc 3 giờ." },
    ],
  },
  {
    id: "l11-tham-quan",
    title: "Tham quan & điểm đến",
    items: [
      { id: "l11v-kankouchi", jp: "観光地", reading: "かんこうち", vi: "điểm du lịch / khu tham quan", ex: "京都《きょうと》は 有名《ゆうめい》な 観光地《かんこうち》です。", exVi: "Kyoto là điểm du lịch nổi tiếng." },
      { id: "l11v-meisho", jp: "名所", reading: "めいしょ", vi: "danh lam thắng cảnh", ex: "名所《めいしょ》を 訪《おとず》れます。", exVi: "Tôi ghé thăm các danh thắng." },
      { id: "l11v-otera", jp: "お寺", reading: "おてら", vi: "chùa (Phật giáo)", ex: "お寺《てら》で 写真《しゃしん》を 撮《と》ります。", exVi: "Tôi chụp ảnh ở chùa." },
      { id: "l11v-jinja", jp: "神社", reading: "じんじゃ", vi: "đền Thần đạo", ex: "神社《じんじゃ》は 静《しず》かです。", exVi: "Đền Thần đạo thì yên tĩnh." },
      { id: "l11v-oshiro", jp: "お城", reading: "おしろ", vi: "lâu đài (Nhật)", ex: "お城《しろ》は 大《おお》きいです。", exVi: "Lâu đài thì to lớn." },
      { id: "l11v-hakubutsukan", jp: "博物館", reading: "はくぶつかん", vi: "bảo tàng", ex: "博物館《はくぶつかん》は 月曜日《げつようび》が 休《やす》みです。", exVi: "Bảo tàng nghỉ vào thứ Hai." },
      { id: "l11v-doubutsuen", jp: "動物園", reading: "どうぶつえん", vi: "sở thú / vườn thú", ex: "動物園《どうぶつえん》で パンダを 見《み》ます。", exVi: "Tôi xem gấu trúc ở sở thú." },
      { id: "l11v-keshiki", jp: "景色", reading: "けしき", vi: "phong cảnh / cảnh vật", ex: "景色《けしき》が 素晴《すば》らしいです。", exVi: "Phong cảnh tuyệt đẹp." },
      { id: "l11v-nyuujouryou", jp: "入場料", reading: "にゅうじょうりょう", vi: "vé vào cổng / phí vào cửa", ex: "入場料《にゅうじょうりょう》は 五百円《ごひゃくえん》です。", exVi: "Vé vào cổng là 500 yên." },
      { id: "l11v-annaijo", jp: "案内所", reading: "あんないじょ", vi: "quầy thông tin / hướng dẫn du lịch", ex: "案内所《あんないじょ》で 地図《ちず》を もらいます。", exVi: "Tôi nhận bản đồ ở quầy thông tin." },
    ],
  },
  {
    id: "l11-hanh-ly",
    title: "Hành lý & di chuyển khi đi chơi",
    items: [
      { id: "l11v-nimotsu", jp: "荷物", reading: "にもつ", vi: "hành lý / đồ đạc mang theo", ex: "荷物《にもつ》は 部屋《へや》に 置《お》きます。", exVi: "Tôi để hành lý ở trong phòng." },
      { id: "l11v-chizu", jp: "地図", reading: "ちず", vi: "bản đồ (ôn Bài 3)", ex: "地図《ちず》を 見《み》ながら 歩《ある》きます。", exVi: "Tôi vừa xem bản đồ vừa đi bộ." },
      { id: "l11v-shashin", jp: "写真", reading: "しゃしん", vi: "ảnh / bức ảnh", ex: "写真《しゃしん》を 撮《と》ります。", exVi: "Tôi chụp ảnh." },
      { id: "l11v-omiyage", jp: "お土産", reading: "おみやげ", vi: "quà lưu niệm / đặc sản mua về làm quà", ex: "お土産《みやげ》に 八《や》つ橋《はし》を 買《か》います。", exVi: "Tôi mua bánh Yatsuhashi làm quà lưu niệm." },
      { id: "l11v-kinen", jp: "記念", reading: "きねん", vi: "kỷ niệm / sự lưu niệm", ex: "記念《きねん》に 写真《しゃしん》を 撮《と》ります。", exVi: "Tôi chụp ảnh để làm kỷ niệm." },
      { id: "l11v-guidebook", jp: "ガイドブック", reading: "ガイドブック", vi: "sách hướng dẫn du lịch", ex: "ガイドブックを 読《よ》んでから 出《で》かけます。", exVi: "Tôi đọc sách hướng dẫn rồi mới ra ngoài." },
      { id: "l11v-noriba", jp: "乗り場", reading: "のりば", vi: "bến lên xe / sân ga lên tàu (ôn Bài 3)", ex: "バスの 乗《の》り場《ば》は 駅《えき》の 前《まえ》です。", exVi: "Bến xe buýt ở trước ga." },
      { id: "l11v-shuuden", jp: "終電", reading: "しゅうでん", vi: "chuyến tàu cuối cùng trong ngày", ex: "終電《しゅうでん》は 十一時《じゅういちじ》です。", exVi: "Chuyến tàu cuối là 11 giờ đêm." },
      { id: "l11v-shihatsu", jp: "始発", reading: "しはつ", vi: "chuyến tàu / xe đầu tiên trong ngày", ex: "始発《しはつ》は 五時《ごじ》です。", exVi: "Chuyến đầu tiên là 5 giờ sáng." },
      { id: "l11v-shuugou", jp: "集合", reading: "しゅうごう", vi: "việc tập trung / điểm hẹn tập trung", ex: "九時《くじ》に 駅《えき》に 集合《しゅうごう》します。", exVi: "9 giờ chúng tôi tập trung ở ga." },
    ],
  },
  {
    id: "l11-su-co",
    title: "Sự cố & cảm nhận chuyến đi",
    items: [
      { id: "l11v-wasuremono", jp: "忘れ物", reading: "わすれもの", vi: "đồ bỏ quên / đồ để quên", ex: "忘《わす》れ物《もの》を しました。", exVi: "Tôi đã để quên đồ." },
      { id: "l11v-komu", jp: "混む", reading: "こむ", vi: "đông đúc / chật người (động từ kiêm từ vựng)", ex: "駅《えき》は とても 混《こ》んでいます。", exVi: "Nhà ga rất đông." },
      { id: "l11v-suku", jp: "空く", reading: "すく", vi: "vắng / trống người", ex: "朝《あさ》は 空《す》いています。", exVi: "Buổi sáng thì vắng." },
      { id: "l11v-tsukareru", jp: "疲れる", reading: "つかれる", vi: "mệt (động từ kiêm từ vựng)", ex: "たくさん 歩《ある》いて 疲《つか》れました。", exVi: "Đi bộ nhiều nên tôi mệt." },
      { id: "l11v-tanoshii", jp: "楽しい", reading: "たのしい", vi: "vui / thú vị", ex: "旅行《りょこう》は 楽《たの》しいです。", exVi: "Chuyến đi rất vui." },
      { id: "l11v-subarashii", jp: "素晴らしい", reading: "すばらしい", vi: "tuyệt vời / tráng lệ", ex: "景色《けしき》が 素晴《すば》らしいです。", exVi: "Phong cảnh tuyệt vời." },
      { id: "l11v-yuumei", jp: "有名", reading: "ゆうめい", vi: "nổi tiếng", ex: "金閣寺《きんかくじ》は 有名《ゆうめい》です。", exVi: "Chùa Kinkaku-ji nổi tiếng." },
      { id: "l11v-zannen", jp: "残念", reading: "ざんねん", vi: "đáng tiếc / tiếc quá", ex: "雨《あめ》で 残念《ざんねん》です。", exVi: "Trời mưa nên thật đáng tiếc." },
      { id: "l11v-buji", jp: "無事", reading: "ぶじ", vi: "bình an / không sao", ex: "無事《ぶじ》に 帰《かえ》りました。", exVi: "Tôi đã về nhà bình an." },
      { id: "l11v-ryokou-gaisha", jp: "旅行会社", reading: "りょこうがいしゃ", vi: "công ty du lịch / lữ hành", ex: "旅行会社《りょこうがいしゃ》で 予約《よやく》します。", exVi: "Tôi đặt tour ở công ty du lịch." },
    ],
  },
];

export const L11_VERBS: VerbItem[] = [
  { id: "l11vb-yoyakusuru", jp: "予約する", reading: "よやくする", group: "III", particle: "[Phòng / vé] を 予約する", structure: "[旅館《りょかん》・席《せき》] を 予約します", masu: "予約します", te: "予約して", usage: "Đặt trước phòng, vé, bàn ăn: thứ được đặt đi với を — 旅館を予約します, 指定席を予約します. Muốn nói 'đặt cho ngày nào' thì thêm [Ngày] に: 金曜日に予約します. Nhóm III: する → します / して.", vi: "đặt trước / đặt chỗ", ex: "旅館《りょかん》を 予約《よやく》します。", exVi: "Tôi đặt nhà trọ trước." },
  { id: "l11vb-tomaru", jp: "泊まる", reading: "とまる", group: "I", particle: "[Nơi] に 泊まる", structure: "[旅館《りょかん》] に [〜泊《はく》] 泊まります", masu: "泊まります", te: "泊まって", usage: "Ở lại qua đêm: nơi ở đi với に, số đêm đặt TRƯỚC động từ — 旅館に二泊泊まります. Không dùng を cho nơi ở. Phân biệt với 住む (Bài 4: sống lâu dài) — 泊まる chỉ là ở tạm vài đêm khi đi chơi. Nhóm I đuôi る: とまる → とまって.", vi: "ở lại qua đêm / trọ lại", ex: "京都《きょうと》の 旅館《りょかん》に 二泊《にはく》 泊《と》まります。", exVi: "Tôi ở lại 2 đêm tại nhà trọ ở Kyoto." },
  { id: "l11vb-otozureru", jp: "訪れる", reading: "おとずれる", group: "II", particle: "[Nơi] を 訪れる", structure: "[名所《めいしょ》] を 訪れます", masu: "訪れます", te: "訪れて", usage: "Ghé thăm một nơi (trang trọng hơn 行く): nơi được thăm đi với を — 金閣寺を訪れます. Hay dùng trong văn viết và lời giới thiệu du lịch. Nhóm II bỏ る: おとずれる → おとずれます / おとずれて.", vi: "ghé thăm / viếng thăm", ex: "金閣寺《きんかくじ》を 訪《おとず》れます。", exVi: "Tôi ghé thăm chùa Kinkaku-ji." },
  { id: "l11vb-kankousuru", jp: "観光する", reading: "かんこうする", group: "III", particle: "[Nơi] を 観光する", structure: "[京都《きょうと》] を 観光します", masu: "観光します", te: "観光して", usage: "Đi tham quan ngắm cảnh: thành phố / khu vực được tham quan đi với を — 京都を観光します. Ghép với mẫu mục đích của bài: 観光に行きます (đi để tham quan). Nhóm III: する → します / して.", vi: "tham quan / ngắm cảnh", ex: "明日《あした》、京都《きょうと》を 観光《かんこう》します。", exVi: "Ngày mai tôi tham quan Kyoto." },
  { id: "l11vb-annaisuru", jp: "案内する", reading: "あんないする", group: "III", particle: "[Người] に [Nơi] を 案内する / [Người] を [Nơi] に 案内する", structure: "[友達《ともだち》] に [名所《めいしょ》] を 案内します", masu: "案内します", te: "案内して", usage: "Hướng dẫn / dẫn ai đi xem nơi nào: người được dẫn đi với に (hoặc を), nơi chốn là tân ngữ còn lại. Ở 案内所, nhân viên 案内します cho khách. Nhóm III: する → します / して.", vi: "hướng dẫn / dẫn đi tham quan", ex: "友達《ともだち》に 京都《きょうと》を 案内《あんない》します。", exVi: "Tôi dẫn bạn đi tham quan Kyoto." },
  { id: "l11vb-mayou", jp: "迷う", reading: "まよう", group: "I", particle: "[Đường / nơi] に 迷う", structure: "[道《みち》] に 迷います", masu: "迷います", te: "迷って", usage: "Bị lạc / phân vân không biết đường: hay nói cả cụm 道に迷います (lạc đường). Khi lạc thì dùng 地図を見ます và 案内所で聞きます. Nhóm I đuôi う: まよう → まよって.", vi: "lạc đường / bị lạc", ex: "駅《えき》の 近《ちか》くで 道《みち》に 迷《まよ》いました。", exVi: "Tôi bị lạc đường gần nhà ga." },
  { id: "l11vb-toru", jp: "撮る", reading: "とる", group: "I", particle: "[Cảnh / người] を 撮る", structure: "[写真《しゃしん》] を 撮ります", masu: "撮ります", te: "撮って", usage: "Chụp (ảnh): thứ được chụp đi với を — 写真を撮ります, 景色を撮ります. Cụm cố định là 写真を撮る. Ở vài お寺・博物館 có biển 写真を撮ってはいけません (Bài 13 sẽ học sâu mẫu cấm này). Nhóm I đuôi る: とる → とって.", vi: "chụp (ảnh)", ex: "お寺《てら》で 写真《しゃしん》を 撮《と》ります。", exVi: "Tôi chụp ảnh ở chùa." },
  { id: "l11vb-tanoshimu", jp: "楽しむ", reading: "たのしむ", group: "I", particle: "[Việc / nơi] を 楽しむ", structure: "[旅行《りょこう》] を 楽しみます", masu: "楽しみます", te: "楽しんで", usage: "Tận hưởng / vui với việc gì: thứ được tận hưởng đi với を — 旅行を楽しみます, 温泉を楽しみます. Tính từ anh em là 楽しい (vui). Nhóm I đuôi む: たのしむ → たのしんで.", vi: "tận hưởng / thưởng thức", ex: "温泉《おんせん》を 楽《たの》しみます。", exVi: "Tôi tận hưởng suối nước nóng." },
  { id: "l11vb-wasureru", jp: "忘れる", reading: "わすれる", group: "II", particle: "[Đồ / việc] を 忘れる", structure: "[鍵《かぎ》] を [電車《でんしゃ》に] 忘れます", masu: "忘れます", te: "忘れて", usage: "Quên / bỏ quên: thứ bị quên đi với を — 鍵を忘れました. Danh từ là 忘れ物 (đồ bỏ quên). Câu cứu nguy ở ga: 電車に忘れ物をしました. Nhóm II bỏ る: わすれる → わすれます / わすれて.", vi: "quên / bỏ quên", ex: "電車《でんしゃ》に 荷物《にもつ》を 忘《わす》れました。", exVi: "Tôi đã bỏ quên hành lý trên tàu." },
  { id: "l11vb-dekakeru", jp: "出かける", reading: "でかける", group: "II", particle: "[Nơi] へ 出かける", structure: "[観光《かんこう》] に 出かけます", masu: "出かけます", te: "出かけて", usage: "Ra ngoài đi đâu đó (đi chơi, đi tham quan): đích đến đi với へ, mục đích đi với に — 観光に出かけます. Khác 出る (Bài 2: ra khỏi một nơi cụ thể): 出かける nhấn vào việc rời nhà để đi làm việc gì đó bên ngoài. Nhóm II bỏ る: でかける → でかけて.", vi: "ra ngoài / đi ra ngoài có việc", ex: "朝《あさ》、観光《かんこう》に 出《で》かけます。", exVi: "Buổi sáng, tôi ra ngoài đi tham quan." },
];

export const L11_KANJI: KanjiItem[] = [
  { char: "旅", on: "リョ", kun: "たび", vi: "du hành / chuyến đi", compounds: [
    { jp: "旅行", reading: "りょこう", vi: "du lịch", inLesson: true },
    { jp: "旅館", reading: "りょかん", vi: "nhà trọ kiểu Nhật", inLesson: true },
  ]},
  { char: "行", on: "コウ", kun: "い・く", vi: "đi (trong 旅行 đọc コウ)", compounds: [
    { jp: "旅行", reading: "りょこう", vi: "du lịch", inLesson: true },
    { jp: "銀行", reading: "ぎんこう", vi: "ngân hàng (Bài 10)", inLesson: true },
  ]},
  { char: "計", on: "ケイ", kun: "はか・る", vi: "kế / đo (trong 計画)", compounds: [
    { jp: "計画", reading: "けいかく", vi: "kế hoạch", inLesson: true },
    { jp: "時計", reading: "とけい", vi: "đồng hồ (Bài 3)", inLesson: true },
  ]},
  { char: "画", on: "ガ", kun: "—", vi: "vẽ / hoạch (trong 計画)", compounds: [
    { jp: "計画", reading: "けいかく", vi: "kế hoạch", inLesson: true },
    { jp: "映画", reading: "えいが", vi: "phim điện ảnh", inLesson: false },
  ]},
  { char: "予", on: "ヨ", kun: "—", vi: "trước / dự (trong 予約・予定)", compounds: [
    { jp: "予約", reading: "よやく", vi: "đặt trước", inLesson: true },
    { jp: "予定", reading: "よてい", vi: "dự định (Bài 9)", inLesson: true },
  ]},
  { char: "約", on: "ヤク", kun: "—", vi: "ước / hẹn (trong 予約)", compounds: [
    { jp: "予約", reading: "よやく", vi: "đặt trước", inLesson: true },
    { jp: "約", reading: "やく", vi: "khoảng (Bài 10)", inLesson: true },
  ]},
  { char: "新", on: "シン", kun: "あたら・しい", vi: "mới (trong 新幹線)", compounds: [
    { jp: "新幹線", reading: "しんかんせん", vi: "tàu siêu tốc", inLesson: true },
    { jp: "新しい", reading: "あたらしい", vi: "mới (Bài 6)", inLesson: true },
  ]},
  { char: "幹", on: "カン", kun: "みき", vi: "thân cây / tuyến chính (trong 新幹線)", compounds: [
    { jp: "新幹線", reading: "しんかんせん", vi: "tàu siêu tốc", inLesson: true },
  ]},
  { char: "線", on: "セン", kun: "—", vi: "tuyến / đường (trong 新幹線)", compounds: [
    { jp: "新幹線", reading: "しんかんせん", vi: "tàu siêu tốc", inLesson: true },
  ]},
  { char: "宿", on: "シュク", kun: "やど", vi: "trọ (trong 宿泊)", compounds: [
    { jp: "宿泊", reading: "しゅくはく", vi: "việc ở trọ lại", inLesson: true },
    { jp: "宿題", reading: "しゅくだい", vi: "bài tập về nhà (Bài 1)", inLesson: true },
  ]},
  { char: "泊", on: "ハク", kun: "と・まる", vi: "ở lại qua đêm", compounds: [
    { jp: "泊まる", reading: "とまる", vi: "ở lại qua đêm", inLesson: true },
    { jp: "二泊", reading: "にはく", vi: "hai đêm", inLesson: true },
    { jp: "宿泊", reading: "しゅくはく", vi: "việc ở trọ lại", inLesson: true },
  ]},
  { char: "観", on: "カン", kun: "み・る", vi: "ngắm / quan (trong 観光)", compounds: [
    { jp: "観光", reading: "かんこう", vi: "tham quan", inLesson: true },
    { jp: "観光地", reading: "かんこうち", vi: "điểm du lịch", inLesson: true },
  ]},
  { char: "光", on: "コウ", kun: "ひかり", vi: "ánh sáng (trong 観光)", compounds: [
    { jp: "観光", reading: "かんこう", vi: "tham quan", inLesson: true },
  ]},
  { char: "寺", on: "ジ", kun: "てら", vi: "chùa", compounds: [
    { jp: "お寺", reading: "おてら", vi: "chùa", inLesson: true },
    { jp: "金閣寺", reading: "きんかくじ", vi: "chùa Kinkaku-ji", inLesson: true },
  ]},
  { char: "神", on: "シン", kun: "かみ", vi: "thần (trong 神社)", compounds: [
    { jp: "神社", reading: "じんじゃ", vi: "đền Thần đạo", inLesson: true },
  ]},
  { char: "社", on: "シャ", kun: "やしろ", vi: "đền / công ty (trong 神社・会社)", compounds: [
    { jp: "神社", reading: "じんじゃ", vi: "đền Thần đạo", inLesson: true },
    { jp: "会社", reading: "かいしゃ", vi: "công ty (Bài 9)", inLesson: true },
  ]},
  { char: "城", on: "ジョウ", kun: "しろ", vi: "lâu đài / thành", compounds: [
    { jp: "お城", reading: "おしろ", vi: "lâu đài", inLesson: true },
  ]},
  { char: "写", on: "シャ", kun: "うつ・す", vi: "chụp / sao chép (trong 写真)", compounds: [
    { jp: "写真", reading: "しゃしん", vi: "ảnh", inLesson: true },
  ]},
  { char: "真", on: "シン", kun: "ま", vi: "thật (trong 写真)", compounds: [
    { jp: "写真", reading: "しゃしん", vi: "ảnh", inLesson: true },
  ]},
  { char: "荷", on: "カ", kun: "に", vi: "hàng / gánh (trong 荷物)", compounds: [
    { jp: "荷物", reading: "にもつ", vi: "hành lý", inLesson: true },
  ]},
  { char: "物", on: "ブツ", kun: "もの", vi: "vật / đồ (trong 荷物・忘れ物)", compounds: [
    { jp: "荷物", reading: "にもつ", vi: "hành lý", inLesson: true },
    { jp: "忘れ物", reading: "わすれもの", vi: "đồ bỏ quên", inLesson: true },
    { jp: "買い物", reading: "かいもの", vi: "mua sắm (Bài 6)", inLesson: true },
  ]},
];

export const L11_CANDO: { jp: string; vi: string }[] = [
  { jp: "旅館《りょかん》や 新幹線《しんかんせん》の 席《せき》を 予約《よやく》することが できます。", vi: "Đặt trước được nhà trọ và ghế tàu Shinkansen, nói được số đêm và loại ghế." },
  { jp: "受付《うけつけ》で チェックインが できます。", vi: "Làm thủ tục nhận phòng được ở lễ tân: hỏi phòng trống, giá một đêm, giờ ăn sáng." },
  { jp: "名所《めいしょ》を 訪《おとず》れて、写真《しゃしん》を 撮《と》ることが できます。", vi: "Đi tham quan danh thắng, chụp ảnh và hỏi vé vào cổng, giờ mở cửa." },
  { jp: "道《みち》に 迷《まよ》った 時《とき》、案内所《あんないじょ》で 聞《き》くことが できます。", vi: "Khi lạc đường hoặc bỏ quên đồ, biết hỏi ở quầy thông tin và trình báo ở ga." },
  { jp: "旅行《りょこう》の 計画《けいかく》と 感想《かんそう》が 言《い》えます。", vi: "Nói được kế hoạch chuyến đi (〜予定です) và cảm nhận sau chuyến đi bằng thể quá khứ." },
];

export const L11_GRAMMAR: GrammarItem[] = [
  {
    id: "l11g-mokuteki",
    title: "Mục đích di chuyển: 〜に行く / 〜に来る",
    formula: "Động từ thể ます (bỏ ます) + に + 行きます / 来ます",
    useVi: "\"Đi / đến để làm ~\": 観光に行きます (đi để tham quan), 買い物に行きます (đi để mua sắm — ôn Bài 6), 写真を撮りに行きます (đi để chụp ảnh). Đây là mẫu xương sống của mọi chuyến đi.",
    examples: [
      { jp: "京都《きょうと》へ 観光《かんこう》に 行《い》きます。", vi: "Tôi đi Kyoto để tham quan." },
      { jp: "お土産《みやげ》を 買《か》いに 行《い》きます。", vi: "Tôi đi mua quà lưu niệm." },
      { jp: "温泉《おんせん》に 入《はい》りに 旅館《りょかん》へ 来《き》ました。", vi: "Tôi đến nhà trọ để tắm suối nước nóng." },
    ],
    dialogueJp: "明日《あした》は 金閣寺《きんかくじ》へ 写真《しゃしん》を 撮《と》りに 行《い》きましょう。",
    dialogueVi: "Ngày mai chúng ta đi chùa Kinkaku-ji để chụp ảnh nhé. (Hội thoại 3)",
  },
  {
    id: "l11g-tekara",
    title: "Làm xong rồi mới: 〜てから (nâng cao)",
    formula: "Động từ thể て + から",
    useVi: "Ôn từ Bài 3 và Bài 5, nay dùng cho trình tự chuyến đi: チェックインしてから、観光に出かけます (nhận phòng xong rồi mới đi tham quan). Nhấn mạnh thứ tự: việc trước てから phải xong trước.",
    examples: [
      { jp: "旅館《りょかん》に 荷物《にもつ》を 置《お》いてから、出《で》かけます。", vi: "Để hành lý ở nhà trọ xong rồi mới ra ngoài." },
      { jp: "朝食《ちょうしょく》を 食《た》べてから、観光《かんこう》します。", vi: "Ăn sáng xong rồi mới đi tham quan." },
      { jp: "地図《ちず》を 見《み》てから、歩《ある》きます。", vi: "Xem bản đồ xong rồi mới đi bộ." },
    ],
    dialogueJp: "荷物《にもつ》を 置《お》いてから、観光《かんこう》に 出《で》かけましょう。",
    dialogueVi: "Để hành lý xong rồi chúng ta ra ngoài tham quan nhé. (Hội thoại 2)",
  },
  {
    id: "l11g-taritari",
    title: "Lúc thì ~ lúc thì ~: 〜たり〜たりします (du lịch)",
    formula: "Động từ thể た + り、… + り します",
    useVi: "Ôn từ Bài 9, nay liệt kê hoạt động trong chuyến đi: 写真を撮ったり、温泉に入ったりします. Chỉ nêu ví dụ tiêu biểu, không cần liệt kê hết mọi việc.",
    examples: [
      { jp: "お寺《てら》を 訪《おとず》れたり、写真《しゃしん》を 撮《と》ったり します。", vi: "Tôi ghé thăm chùa, chụp ảnh…" },
      { jp: "温泉《おんせん》に 入《はい》ったり、お土産《みやげ》を 買《か》ったり したいです。", vi: "Tôi muốn tắm suối nước nóng, mua quà lưu niệm…" },
      { jp: "休《やす》みの 日《ひ》は 旅行《りょこう》したり、本《ほん》を 読《よ》んだり します。", vi: "Ngày nghỉ tôi đi du lịch, đọc sách…" },
    ],
    dialogueJp: "写真《しゃしん》を 撮《と》ったり、温泉《おんせん》に 入《はい》ったり したいです。",
    dialogueVi: "Em muốn chụp ảnh, tắm suối nước nóng… (Hội thoại 1)",
  },
  {
    id: "l11g-yotei",
    title: "Dự định chắc chắn: 〜予定です (du lịch)",
    formula: "Động từ thể từ điển / Danh từ の + 予定《よてい》です",
    useVi: "Ôn từ Bài 9: lịch đã chốt, đã đặt trước thì dùng 予定です — 新幹線は9時に出発する予定です. Khác 〜たいです (chỉ là mong muốn): 予定 là việc đã lên lịch thật.",
    examples: [
      { jp: "新幹線《しんかんせん》は 九時《くじ》に 出発《しゅっぱつ》する 予定《よてい》です。", vi: "Tàu Shinkansen dự định xuất phát lúc 9 giờ." },
      { jp: "旅館《りょかん》に 二泊《にはく》する 予定《よてい》です。", vi: "Dự định ở lại nhà trọ 2 đêm." },
      { jp: "三日目《みっかめ》は お土産《みやげ》を 買《か》う 予定《よてい》です。", vi: "Ngày thứ ba dự định mua quà lưu niệm." },
    ],
    dialogueJp: "新幹線《しんかんせん》は 九時《くじ》 出発《しゅっぱつ》の 予定《よてい》です。",
    dialogueVi: "Tàu Shinkansen dự định xuất phát lúc 9 giờ. (Hội thoại 1)",
  },
  {
    id: "l11g-deshou",
    title: "Dự đoán: 〜でしょう",
    formula: "Thể thường (動詞・い形・な形・名詞) + でしょう",
    useVi: "\"Chắc là ~ / có lẽ ~\": dự đoán về thời tiết, độ đông, giá cả khi đi chơi — 明日は晴れるでしょう, 駅は混んでいるでしょう. Dạng lịch sự của だろう, dùng được trong hội thoại thường ngày.",
    examples: [
      { jp: "明日《あした》は 晴《は》れるでしょう。", vi: "Ngày mai chắc trời sẽ nắng." },
      { jp: "金閣寺《きんかくじ》は 混《こ》んでいるでしょう。", vi: "Chùa Kinkaku-ji chắc đang đông." },
      { jp: "この 旅館《りょかん》は 静《しず》かでしょう。", vi: "Nhà trọ này chắc yên tĩnh." },
    ],
    dialogueJp: "明日《あした》は 晴《は》れるでしょう。観光《かんこう》に いい 日《ひ》ですね。",
    dialogueVi: "Ngày mai chắc trời nắng. Là ngày đẹp để tham quan nhỉ. (Hội thoại 3)",
  },
  {
    id: "l11g-mae-ato",
    title: "Trước / sau khi: 〜前に ・ 〜た後で",
    formula: "Động từ thể từ điển + 前《まえ》に ・ Động từ thể た + 後《あと》で",
    useVi: "Hai phía của một mốc: 出発する前に、切符を確認します (trước khi xuất phát thì kiểm tra vé) / 着いた後で、旅館に電話します (sau khi đến nơi thì gọi cho nhà trọ). Lưu ý: 前に luôn đi với thể từ điển dù việc xảy ra trong quá khứ.",
    examples: [
      { jp: "出発《しゅっぱつ》する 前《まえ》に、荷物《にもつ》を 確認《かくにん》します。", vi: "Trước khi xuất phát, tôi kiểm tra hành lý." },
      { jp: "京都《きょうと》に 着《つ》いた 後《あと》で、旅館《りょかん》へ 行《い》きます。", vi: "Sau khi đến Kyoto, tôi đi đến nhà trọ." },
      { jp: "寝《ね》る 前《まえ》に、明日《あした》の 日程《にってい》を 見《み》ます。", vi: "Trước khi ngủ, tôi xem lịch trình ngày mai." },
    ],
    dialogueJp: "出発《しゅっぱつ》する 前《まえ》に、忘《わす》れ物《もの》が ないか 確認《かくにん》しましょう。",
    dialogueVi: "Trước khi xuất phát, chúng ta kiểm tra xem có bỏ quên đồ không nhé. (Hội thoại 6)",
  },
  {
    id: "l11g-tai",
    title: "Mong muốn: 〜たいです / 〜たくないです (nâng cao)",
    formula: "Động từ thể ます (bỏ ます) + たいです / たくないです",
    useVi: "Ôn từ Bài 4, nay mở rộng: phủ định 〜たくないです (không muốn), quá khứ 〜たかったです (đã muốn), và hỏi người nghe bằng 〜たいですか. Trong chuyến đi: 温泉に入りたいです / 歩きたくないです.",
    examples: [
      { jp: "温泉《おんせん》に 入《はい》りたいです。", vi: "Tôi muốn tắm suối nước nóng." },
      { jp: "今日《きょう》は 疲《つか》れたから、もう 歩《ある》きたくないです。", vi: "Hôm nay mệt rồi nên tôi không muốn đi bộ nữa." },
      { jp: "来年《らいねん》も 京都《きょうと》へ 来《き》たかったです。", vi: "Năm sau tôi cũng đã muốn đến Kyoto nữa." },
    ],
    dialogueJp: "私《わたし》は 温泉《おんせん》に 入《はい》りたいです。",
    dialogueVi: "Em muốn tắm suối nước nóng ạ. (Hội thoại 2)",
  },
  {
    id: "l11g-kamoshirenai",
    title: "Phòng khi sự cố: 〜かもしれません (du lịch)",
    formula: "Thể thường + かもしれません",
    useVi: "Ôn từ Bài 7: phỏng đoán không chắc chắn khi đi chơi — 終電に遅れるかもしれません (có thể lỡ chuyến tàu cuối), 忘れ物があるかもしれません. Luôn chuẩn bị phương án B sau câu này.",
    examples: [
      { jp: "終電《しゅうでん》に 遅《おく》れるかもしれません。", vi: "Có thể sẽ lỡ chuyến tàu cuối." },
      { jp: "旅館《りょかん》は 満室《まんしつ》かもしれません。", vi: "Nhà trọ có thể đã hết phòng." },
      { jp: "明日《あした》は 雨《あめ》かもしれません。", vi: "Ngày mai có thể trời mưa." },
    ],
    dialogueJp: "遅《おく》れるかもしれませんから、早《はや》く 出《で》かけましょう。",
    dialogueVi: "Vì có thể sẽ muộn nên chúng ta ra ngoài sớm nhé. (Hội thoại 4)",
  },
];

export const L11_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "旅館《りょかん》を 二泊《にはく》 泊《と》まります。",
    right: "旅館《りょかん》に 二泊《にはく》 泊《と》まります。",
    why: "泊まる lấy nơi ở bằng に, không dùng を. Số đêm (〜泊) đặt ngay trước động từ: 旅館に二泊泊まります.",
  },
  {
    wrong: "出発《しゅっぱつ》した 前《まえ》に、切符《きっぷ》を 確認《かくにん》します。",
    right: "出発《しゅっぱつ》する 前《まえ》に、切符《きっぷ》を 確認《かくにん》します。",
    why: "〜前に luôn đi với động từ thể TỪ ĐIỂN (出発する前に), kể cả khi nói về việc trong quá khứ. Chỉ 〜た後で mới dùng thể た.",
  },
  {
    wrong: "観光《かんこう》を 行《い》きます。",
    right: "観光《かんこう》に 行《い》きます。",
    why: "Nói mục đích di chuyển thì danh từ chỉ hoạt động đi với に: 観光に行きます, 買い物に行きます. 観光をします mới dùng を (khi không có động từ di chuyển).",
  },
  {
    wrong: "写真《しゃしん》を 取《と》ります。",
    right: "写真《しゃしん》を 撮《と》ります。",
    why: "Cả hai đều đọc とる nhưng khác kanji: 取る là 'lấy / cầm', còn chụp ảnh phải viết 撮る. Cụm cố định: 写真を撮る.",
  },
];

export const L11_DIALOGUES: Dialogue[] = [
  {
    id: "l11d1",
    studentName: "リン",
    partnerName: "旅行会社の人",
    title: "Đặt tour và vé tàu ở công ty du lịch",
    scene: "Linh đến công ty du lịch để đặt chuyến đi Kyoto 3 ngày 2 đêm cùng Hana.",
    prepWordIds: ["l11v-yoyaku", "l11v-shinkansen", "l11vb-tomaru"],
    lines: [
      { who: "student", jp: "すみません、京都《きょうと》へ 旅行《りょこう》したいです。二泊三日《にはくみっか》の 計画《けいかく》です。", vi: "Xin lỗi, tôi muốn đi du lịch Kyoto. Kế hoạch là 3 ngày 2 đêm ạ." },
      { who: "teacher", jp: "はい。新幹線《しんかんせん》は 九時《くじ》 出発《しゅっぱつ》の 予定《よてい》です。京都《きょうと》に 十一時半《じゅういちじはん》に 着《つ》きます。", vi: "Vâng. Tàu Shinkansen dự định xuất phát lúc 9 giờ, đến Kyoto lúc 11 giờ 30." },
      { who: "student", jp: "往復《おうふく》は いくらですか。", vi: "Vé khứ hồi bao nhiêu ạ?" },
      { who: "teacher", jp: "片道《かたみち》 一万四千円《いちまんよんせんえん》、往復《おうふく》で 二万八千円《にまんはっせんえん》です。指定席《していせき》を 予約《よやく》しますか。", vi: "Một chiều 14.000 yên, khứ hồi là 28.000 yên. Bạn có đặt ghế chỉ định không?" },
      { who: "student", jp: "はい、指定席《していせき》を お願《ねが》いします。旅館《りょかん》も 予約《よやく》できますか。", vi: "Vâng, cho tôi ghế chỉ định ạ. Nhà trọ cũng đặt được không ạ?" },
      { who: "teacher", jp: "できます。京都駅《きょうとえき》の 近《ちか》くの 旅館《りょかん》に 二泊《にはく》 泊《と》まる 予定《よてい》で 予約《よやく》しますね。", vi: "Được chứ. Tôi sẽ đặt nhà trọ gần ga Kyoto, dự định ở 2 đêm nhé." },
      { who: "student", jp: "写真《しゃしん》を 撮《と》ったり、温泉《おんせん》に 入《はい》ったり したいです。", vi: "Tôi muốn chụp ảnh, tắm suối nước nóng nữa ạ." },
      { who: "teacher", jp: "その 旅館《りょかん》には 温泉《おんせん》が ありますよ。楽《たの》しい 旅行《りょこう》でしょう。", vi: "Nhà trọ đó có suối nước nóng đấy. Chắc sẽ là chuyến đi vui." },
    ],
  },
  {
    id: "l11d2",
    studentName: "リン",
    partnerName: "旅館の人",
    title: "Nhận phòng ở nhà trọ",
    scene: "Linh và Hana đến nhà trọ ở Kyoto lúc 3 giờ chiều, làm thủ tục nhận phòng.",
    prepWordIds: ["l11v-uketsuke", "l11v-kagi", "l11v-choushoku"],
    lines: [
      { who: "student", jp: "こんにちは、予約《よやく》した リンです。チェックインを お願《ねが》いします。", vi: "Xin chào, tôi là Linh, đã đặt phòng trước. Cho tôi nhận phòng ạ." },
      { who: "teacher", jp: "いらっしゃいませ。お部屋《へや》は 二階《にかい》です。これが 鍵《かぎ》です。", vi: "Xin chào quý khách. Phòng của bạn ở tầng 2. Đây là chìa khóa." },
      { who: "student", jp: "荷物《にもつ》を 置《お》いてから、観光《かんこう》に 出《で》かけましょう。あ、すみません、朝食《ちょうしょく》は 何時《なんじ》ですか。", vi: "Để hành lý xong rồi ra ngoài tham quan nhé. À xin lỗi, bữa sáng lúc mấy giờ ạ?" },
      { who: "teacher", jp: "朝食《ちょうしょく》は 七時《しちじ》から 八時半《はちじはん》までです。大浴場《だいよくじょう》は 夜《よる》 十一時《じゅういちじ》まで 使《つか》えます。", vi: "Bữa sáng từ 7 giờ đến 8 giờ 30. Nhà tắm lớn dùng được đến 11 giờ đêm." },
      { who: "student", jp: "私《わたし》は 温泉《おんせん》に 入《はい》りたいです。一泊《いっぱく》 八千円《はっせんえん》で、二泊《にはく》で 一万六千円《いちまんろくせんえん》ですね。", vi: "Tôi muốn tắm suối nước nóng. Một đêm 8.000 yên, hai đêm là 16.000 yên phải không ạ?" },
      { who: "teacher", jp: "はい、その 通《とお》りです。どうぞ 楽《たの》しんでください。", vi: "Vâng, đúng như vậy. Chúc bạn tận hưởng chuyến đi." },
    ],
  },
  {
    id: "l11d3",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Lên lịch ngày mai ở chùa Kinkaku-ji",
    scene: "Tối ở nhà trọ, Linh và Hana bàn lịch trình ngày thứ hai.",
    prepWordIds: ["l11v-otera", "l11v-nyuujouryou", "l11vb-otozureru"],
    lines: [
      { who: "student", jp: "明日《あした》は 金閣寺《きんかくじ》へ 写真《しゃしん》を 撮《と》りに 行《い》きましょう。", vi: "Ngày mai chúng ta đi chùa Kinkaku-ji để chụp ảnh nhé." },
      { who: "teacher", jp: "いいね。明日《あした》は 晴《は》れるでしょう。観光《かんこう》に いい 日《ひ》ですね。", vi: "Hay đấy. Ngày mai chắc trời nắng. Là ngày đẹp để tham quan nhỉ." },
      { who: "student", jp: "入場料《にゅうじょうりょう》は 五百円《ごひゃくえん》だよ。九時《くじ》に 集合《しゅうごう》して、出発《しゅっぱつ》する 前《まえ》に ガイドブックを 読《よ》もう。", vi: "Vé vào cổng là 500 yên đấy. 9 giờ tập trung, trước khi xuất phát hãy đọc sách hướng dẫn nhé." },
      { who: "teacher", jp: "金閣寺《きんかくじ》を 訪《おとず》れた 後《あと》で、近《ちか》くの 神社《じんじゃ》にも 行《い》きたいな。", vi: "Sau khi thăm chùa Kinkaku-ji, mình cũng muốn đi đền Thần đạo gần đó." },
      { who: "student", jp: "いいよ。でも、駅《えき》は 混《こ》んでいるでしょう。早《はや》く 出《で》かけましょう。", vi: "Được thôi. Nhưng nhà ga chắc đang đông. Chúng ta ra ngoài sớm nhé." },
    ],
  },
  {
    id: "l11d4",
    studentName: "リン",
    partnerName: "案内所の人",
    title: "Lạc đường, hỏi ở quầy thông tin",
    scene: "Linh bị lạc gần ga Kyoto, vào quầy thông tin du lịch để hỏi đường đến nhà trọ.",
    prepWordIds: ["l11v-annaijo", "l11v-chizu", "l11vb-mayou"],
    lines: [
      { who: "student", jp: "すみません、道《みち》に 迷《まよ》いました。旅館《りょかん》への 行《い》き方《かた》を 教《おし》えてください。", vi: "Xin lỗi, tôi bị lạc đường. Hãy chỉ cho tôi cách đi đến nhà trọ." },
      { who: "teacher", jp: "はい、この 地図《ちず》を 見《み》てください。旅館《りょかん》は ここです。", vi: "Vâng, hãy xem bản đồ này. Nhà trọ ở đây." },
      { who: "student", jp: "歩《ある》いて どのくらい かかりますか。", vi: "Đi bộ mất khoảng bao lâu ạ?" },
      { who: "teacher", jp: "十分《じゅっぷん》ぐらいです。遅《おく》れるかもしれませんから、早《はや》く 出《で》かけましょう。あ、タクシーでも 行《い》けますよ。", vi: "Khoảng 10 phút. Vì có thể sẽ muộn nên hãy đi sớm. À, đi taxi cũng được đấy." },
      { who: "student", jp: "分《わ》かります。地図《ちず》を もらえますか。", vi: "Tôi hiểu rồi. Tôi nhận bản đồ được không ạ?" },
      { who: "teacher", jp: "どうぞ。無事《ぶじ》に 着《つ》くでしょう。気《き》を つけてください。", vi: "Xin mời. Chắc bạn sẽ đến nơi bình an. Hãy cẩn thận nhé." },
    ],
  },
  {
    id: "l11d5",
    studentName: "リン",
    partnerName: "駅員",
    title: "Báo bỏ quên đồ trên tàu",
    scene: "Linh phát hiện bỏ quên hành lý trên tàu Shinkansen, đến quầy ở ga để trình báo.",
    prepWordIds: ["l11v-wasuremono", "l11v-nimotsu", "l11vb-wasureru"],
    lines: [
      { who: "student", jp: "すみません、新幹線《しんかんせん》に 荷物《にもつ》を 忘《わす》れました。忘《わす》れ物《もの》の 届《とど》けは どこですか。", vi: "Xin lỗi, tôi đã bỏ quên hành lý trên tàu Shinkansen. Chỗ trình báo đồ bỏ quên ở đâu ạ?" },
      { who: "teacher", jp: "忘《わす》れ物《もの》の 窓口《まどぐち》は あちらです。何《なに》を 忘《わす》れましたか。", vi: "Quầy đồ bỏ quên ở đằng kia. Bạn đã quên cái gì?" },
      { who: "student", jp: "小《ちい》さい スーツケースです。九時《くじ》の 新幹線《しんかんせん》です。", vi: "Một vali nhỏ ạ. Trên chuyến Shinkansen lúc 9 giờ." },
      { who: "teacher", jp: "分《わ》かりました。今日《きょう》の 夕方《ゆうがた》に 届《とど》くかもしれません。電話番号《でんわばんごう》を 教《おし》えてください。", vi: "Tôi hiểu rồi. Có thể chiều nay nó sẽ được chuyển đến. Hãy cho tôi số điện thoại." },
      { who: "student", jp: "お願《ねが》いします。出発《しゅっぱつ》する 前《まえ》に 確認《かくにん》すれば よかったです。", vi: "Nhờ bạn ạ. Giá như trước khi xuất phát tôi kiểm tra thì tốt rồi." },
    ],
  },
  {
    id: "l11d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Ngày cuối — mua quà và về nhà",
    scene: "Ngày thứ ba, Linh và Hana mua quà lưu niệm ở ga Kyoto rồi lên tàu về.",
    prepWordIds: ["l11v-omiyage", "l11v-shuuden", "l11vb-tanoshimu"],
    lines: [
      { who: "student", jp: "三日目《みっかめ》だね。今日《きょう》は お土産《みやげ》を 買《か》う 予定《よてい》だよ。", vi: "Ngày thứ ba rồi nhỉ. Hôm nay dự định mua quà lưu niệm đấy." },
      { who: "teacher", jp: "八《や》つ橋《はし》を 買《か》いたいな。一《ひと》つ 千円《せんえん》だって。家族《かぞく》と 学校《がっこう》の 友達《ともだち》に あげたい。", vi: "Mình muốn mua bánh Yatsuhashi. Một hộp 1.000 yên đấy. Muốn tặng gia đình và bạn ở trường." },
      { who: "student", jp: "出発《しゅっぱつ》する 前《まえ》に、忘《わす》れ物《もの》が ないか 確認《かくにん》しましょう。", vi: "Trước khi xuất phát, chúng ta kiểm tra xem có bỏ quên đồ không nhé." },
      { who: "teacher", jp: "大丈夫《だいじょうぶ》、全部《ぜんぶ》あるよ。旅行《りょこう》、楽《たの》しかったね。温泉《おんせん》も 景色《けしき》も 素晴《すば》らしかった。", vi: "Không sao, đủ hết rồi. Chuyến đi vui thật nhỉ. Suối nước nóng và phong cảnh đều tuyệt vời." },
      { who: "student", jp: "うん、私《わたし》も 楽《たの》しんだよ。疲《つか》れたけど、無事《ぶじ》に 帰《かえ》りましょう。終電《しゅうでん》じゃなくて よかったね。", vi: "Ừ, mình cũng rất vui. Tuy mệt nhưng về nhà bình an nhé. May mà không phải chuyến tàu cuối." },
    ],
  },
];

export const L11_LISTENING: ListeningItem[] = [
  { id: "l11l1", title: "Nghe 1 · Thông báo trên tàu Shinkansen", jp: "新幹線《しんかんせん》は 九時《くじ》に 出発《しゅっぱつ》します。京都《きょうと》に 十一時半《じゅういちじはん》に 着《つ》く 予定《よてい》です。", vi: "Tàu Shinkansen xuất phát lúc 9 giờ. Dự định đến Kyoto lúc 11 giờ 30.", question: "Tàu đến Kyoto lúc mấy giờ?", options: ["9 giờ", "11 giờ 30", "2 giờ 30"], answer: 1, explain: "京都に十一時半に着く予定です — dự định đến Kyoto lúc 11 giờ 30. Chuyến đi mất 2 giờ 30 phút." },
  { id: "l11l2", title: "Nghe 2 · Hỏi giá ở nhà trọ", jp: "一泊《いっぱく》は 八千円《はっせんえん》です。二泊《にはく》で 一万六千円《いちまんろくせんえん》です。朝食《ちょうしょく》は 七時《しちじ》からです。", vi: "Một đêm là 8.000 yên. Hai đêm là 16.000 yên. Bữa sáng từ 7 giờ.", question: "Ở lại 2 đêm hết bao nhiêu tiền?", options: ["8.000 yên", "16.000 yên", "24.000 yên"], answer: 1, explain: "二泊で一万六千円です — 2 đêm là 16.000 yên (8.000 × 2)." },
  { id: "l11l3", title: "Nghe 3 · Ở quầy thông tin", jp: "案内所《あんないじょ》で 地図《ちず》を もらいました。お寺《てら》まで 歩《ある》いて 十分《じゅっぷん》ぐらいです。", vi: "Tôi nhận bản đồ ở quầy thông tin. Đi bộ đến chùa mất khoảng 10 phút.", question: "Đi bộ đến chùa mất bao lâu?", options: ["Khoảng 5 phút", "Khoảng 10 phút", "Khoảng 30 phút"], answer: 1, explain: "歩いて十分ぐらいです — đi bộ khoảng 10 phút." },
  { id: "l11l4", title: "Nghe 4 · Kế hoạch ngày mai", jp: "明日《あした》は 金閣寺《きんかくじ》を 訪《おとず》れる 予定《よてい》です。写真《しゃしん》を 撮《と》ったり、近《ちか》くの 神社《じんじゃ》へ 行《い》ったり します。", vi: "Ngày mai dự định ghé thăm chùa Kinkaku-ji. Sẽ chụp ảnh, đi đền Thần đạo gần đó…", question: "Ngày mai dự định đi đâu?", options: ["Chùa Kinkaku-ji", "Sở thú", "Bảo tàng"], answer: 0, explain: "金閣寺を訪れる予定です — dự định ghé thăm chùa Kinkaku-ji (mẫu 〜予定です của bài)." },
  { id: "l11l5", title: "Nghe 5 · Dự đoán thời tiết chuyến đi", jp: "明日《あした》は 晴《は》れるでしょう。でも、夕方《ゆうがた》は 雨《あめ》かもしれません。傘《かさ》を 持《も》って 行《い》きましょう。", vi: "Ngày mai chắc trời nắng. Nhưng chiều tối có thể mưa. Hãy mang theo ô nhé.", question: "Chiều tối mai thời tiết thế nào?", options: ["Chắc chắn nắng", "Có thể mưa", "Có tuyết"], answer: 1, explain: "夕方は雨かもしれません — chiều tối có thể mưa (mẫu 〜かもしれません)." },
  { id: "l11l6", title: "Nghe 6 · Bỏ quên đồ", jp: "電車《でんしゃ》に スーツケースを 忘《わす》れました。駅《えき》の 窓口《まどぐち》で 聞《き》きました。夕方《ゆうがた》に 届《とど》くかもしれません。", vi: "Tôi bỏ quên vali trên tàu. Đã hỏi ở quầy của ga. Có thể chiều sẽ được chuyển đến.", question: "Bạn ấy đã quên cái gì trên tàu?", options: ["Chìa khóa phòng", "Vali", "Bản đồ"], answer: 1, explain: "電車にスーツケースを忘れました — bỏ quên vali trên tàu." },
  { id: "l11l7", title: "Nghe 7 · Mua quà lưu niệm", jp: "お土産《みやげ》に 八《や》つ橋《はし》を 三《みっ》つ 買《か》いました。一《ひと》つ 千円《せんえん》で、全部《ぜんぶ》で 三千円《さんぜんえん》でした。", vi: "Tôi mua 3 hộp bánh Yatsuhashi làm quà. Một hộp 1.000 yên, tổng cộng 3.000 yên.", question: "Bạn ấy mua mấy hộp quà?", options: ["1 hộp", "2 hộp", "3 hộp"], answer: 2, explain: "八つ橋を三つ買いました — mua 3 hộp (đếm bằng 〜つ, ôn Bài 2)." },
  { id: "l11l8", title: "Nghe 8 · Cảm nhận sau chuyến đi", jp: "旅行《りょこう》は とても 楽《たの》しかったです。温泉《おんせん》に 入《はい》ったり、景色《けしき》を 見《み》たり しました。少《すこ》し 疲《つか》れましたが、無事《ぶじ》に 帰《かえ》りました。", vi: "Chuyến đi rất vui. Tôi đã tắm suối nước nóng, ngắm phong cảnh… Hơi mệt một chút nhưng đã về nhà bình an.", question: "Bạn ấy cảm thấy thế nào sau chuyến đi?", options: ["Rất tiếc nuối", "Rất vui, hơi mệt nhưng về bình an", "Chán và muốn về sớm"], answer: 1, explain: "楽しかったです…少し疲れましたが、無事に帰りました — vui, hơi mệt nhưng về bình an." },
];

export const L11_READING: ReadingData = {
  title: "Chuyến đi Kyoto ba ngày của Linh",
  paragraphs: [
    "先週《せんしゅう》、私《わたし》は 友達《ともだち》の ハナと 京都《きょうと》へ 旅行《りょこう》しました。二泊三日《にはくみっか》の 計画《けいかく》で、旅行会社《りょこうがいしゃ》で 旅館《りょかん》と 新幹線《しんかんせん》の 指定席《していせき》を 予約《よやく》しました。新幹線《しんかんせん》は 東京駅《とうきょうえき》を 九時《くじ》に 出発《しゅっぱつ》して、十一時半《じゅういちじはん》に 京都《きょうと》に 着《つ》きました。",
    "旅館《りょかん》は 京都駅《きょうとえき》の 近《ちか》くで、一泊《いっぱく》 八千円《はっせんえん》でした。荷物《にもつ》を 置《お》いてから、観光《かんこう》に 出《で》かけました。金閣寺《きんかくじ》を 訪《おとず》れて 写真《しゃしん》を 撮《と》ったり、神社《じんじゃ》へ 行《い》ったり しました。夜《よる》は 旅館《りょかん》の 温泉《おんせん》に 入《はい》りました。景色《けしき》が 素晴《すば》らしくて、とても 楽《たの》しかったです。",
    "三日目《みっかめ》、駅《えき》で お土産《みやげ》を 買《か》いました。出発《しゅっぱつ》する 前《まえ》に 荷物《にもつ》を 確認《かくにん》しましたから、忘《わす》れ物《もの》は ありませんでした。私《わたし》たちは 無事《ぶじ》に 家《いえ》に 帰《かえ》りました。来年《らいねん》も また 旅行《りょこう》したいです。",
  ],
  questions: [
    { q: "リンさんは 京都《きょうと》に 何泊《なんぱく》しましたか。", options: ["一泊《いっぱく》", "二泊《にはく》", "三泊《さんぱく》"], answer: 1, explain: "Đoạn 1: 二泊三日の計画 — kế hoạch 3 ngày 2 đêm, tức ở lại 2 đêm." },
    { q: "旅館《りょかん》は 一泊《いっぱく》 いくらでしたか。", options: ["五千円《ごせんえん》", "八千円《はっせんえん》", "一万六千円《いちまんろくせんえん》"], answer: 1, explain: "Đoạn 2: 一泊八千円でした — một đêm 8.000 yên. 16.000 yên là tổng 2 đêm." },
    { q: "三日目《みっかめ》、出発《しゅっぱつ》する 前《まえ》に 何《なに》を しましたか。", options: ["温泉《おんせん》に 入《はい》りました", "お土産《みやげ》を 買《か》って、荷物《にもつ》を 確認《かくにん》しました", "写真《しゃしん》を 撮《と》りました"], answer: 1, explain: "Đoạn 3: mua quà lưu niệm, và trước khi xuất phát đã kiểm tra hành lý nên không bỏ quên đồ." },
  ],
};

export const L11_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「往復」の意味は？", options: ["một chiều", "khứ hồi", "ghế tự do", "chuyến cuối"], answer: 1, explain: "往復 (おうふく) = khứ hồi. 片道 mới là một chiều." },
  { type: "Điền vào câu", q: "京都《きょうと》へ 観光《かんこう》 ＿＿ 行《い》きます。(đi để tham quan)", options: ["を", "に", "と", "の"], answer: 1, explain: "Mẫu mục đích của bài: danh từ hoạt động + に + 行きます — 観光に行きます." },
  { type: "Chọn kanji theo cách đọc", q: "「りょかん」はどれですか。", options: ["旅館", "旅行", "温泉", "案内所"], answer: 0, explain: "りょかん = 旅館 = nhà trọ kiểu Nhật. 旅行 là りょこう (du lịch)." },
  { type: "Điền vào câu", q: "旅館《りょかん》 ＿＿ 二泊《にはく》 泊《と》まります。", options: ["を", "へ", "に", "で"], answer: 2, explain: "泊まる lấy nơi ở bằng に: 旅館に二泊泊まります — lỗi thường gặp của bài." },
  { type: "Chọn nghĩa", q: "「入場料」の意味は？", options: ["tiền phòng một đêm", "vé vào cổng", "phí gửi hành lý", "tiền quà lưu niệm"], answer: 1, explain: "入場料 (にゅうじょうりょう) = vé vào cổng / phí vào cửa." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng với mẫu 〜前に？", options: ["出発した前に確認します", "出発する前に確認します", "出発して前に確認します", "出発する後で前に確認します"], answer: 1, explain: "〜前に luôn đi với thể từ điển: 出発する前に確認します." },
  { type: "Điền vào câu", q: "写真《しゃしん》を ＿＿、温泉《おんせん》に 入《はい》ったり します。", options: ["撮ってり", "撮ったり", "撮るたり", "撮れたり"], answer: 1, explain: "〜たり làm từ thể た: 撮る → 撮った → 撮ったり." },
  { type: "Chọn nghĩa", q: "「忘れ物」の意味は？", options: ["đồ lưu niệm", "đồ bỏ quên", "hành lý xách tay", "quà tặng"], answer: 1, explain: "忘れ物 (わすれもの) = đồ bỏ quên, từ động từ 忘れる." },
  { type: "Điền vào câu", q: "明日《あした》は 晴《は》れる ＿＿。(chắc là)", options: ["かもしれません", "でしょう", "予定です", "たいです"], answer: 1, explain: "Dự đoán khá chắc chắn dùng 〜でしょう. 〜かもしれません là 'có thể' (chưa chắc)." },
  { type: "Chọn kanji theo cách đọc", q: "「しゃしん」はどれですか。", options: ["写真", "地図", "景色", "記念"], answer: 0, explain: "しゃしん = 写真 = ảnh. Chụp ảnh viết là 写真を撮る (撮る, không phải 取る)." },
];

export const LESSON11: LessonContent = {
  id: "l11",
  no: 11,
  jpKicker: "旅行《りょこう》",
  titleVi: "Du lịch",
  headerBlurb:
    "Bài 11 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–10 để ôn lại (ôn xoắn ốc) — Bài 3 cho tàu xe và hỏi đường, Bài 9 cho 〜予定です và 〜たり〜たり, Bài 7 cho 〜かもしれません khi gặp sự cố. Chuyến đi xuyên suốt bài là Kyoto 二泊三日 cùng Hana: đặt tour, nhận phòng, tham quan, lạc đường, bỏ quên đồ và mua quà về nhà.",
  vocabSub:
    "50 từ lõi theo 5 nhóm của một chuyến đi: lên kế hoạch & đặt chỗ, ở khách sạn & nhà trọ, tham quan & điểm đến, hành lý & di chuyển khi đi chơi, sự cố & cảm nhận chuyến đi. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ ngay trong chuyến đi. Trọng tâm là 泊まる đi với に (không phải を) và 撮る viết khác 取る.",
  grammarSub:
    "8 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là lên được kế hoạch, đặt được chỗ, nói được dự định và xử lý được sự cố lạc đường / bỏ quên đồ.",
  numbersTitle: "Tiền vé & phòng – số đêm – giờ tàu",
  numbersSub:
    "Đọc giá vé và tiền phòng bằng 〜円 / 〜万円, đếm số đêm ở lại bằng 〜泊, và đọc giờ xuất phát / đến nơi của chuyến đi Kyoto.",
  numberTables: [
    {
      title: "Giá vé & tiền phòng của bài (〜円)",
      rows: [
        { label: "vé vào cổng chùa 500 yên", jp: "五百円", reading: "ごひゃくえん" },
        { label: "quà Yatsuhashi 1 hộp 1.000 yên", jp: "千円", reading: "せんえん" },
        { label: "quà 3 hộp 3.000 yên", jp: "三千円", reading: "さんぜんえん" },
        { label: "phòng 1 đêm 8.000 yên", jp: "八千円", reading: "はっせんえん" },
        { label: "tàu 1 chiều 14.000 yên", jp: "一万四千円", reading: "いちまんよんせんえん" },
        { label: "phòng 2 đêm 16.000 yên", jp: "一万六千円", reading: "いちまんろくせんえん" },
        { label: "tàu khứ hồi 28.000 yên", jp: "二万八千円", reading: "にまんはっせんえん" },
      ],
    },
    {
      title: "Số đêm ở lại (〜泊) & lịch trình",
      rows: [
        { label: "1 đêm", jp: "一泊", reading: "いっぱく" },
        { label: "2 đêm (chuyến này)", jp: "二泊", reading: "にはく" },
        { label: "3 đêm", jp: "三泊", reading: "さんぱく" },
        { label: "3 ngày 2 đêm", jp: "二泊三日", reading: "にはくみっか" },
        { label: "ngày thứ ba", jp: "三日目", reading: "みっかめ" },
      ],
    },
    {
      title: "Giờ tàu của chuyến đi",
      rows: [
        { label: "xuất phát Tokyo 9:00", jp: "九時出発", reading: "くじしゅっぱつ" },
        { label: "đến Kyoto 11:30", jp: "十一時半到着", reading: "じゅういちじはんとうちゃく" },
        { label: "thời gian đi 2 giờ 30 phút", jp: "二時間半", reading: "にじかんはん" },
        { label: "nhận phòng 15:00", jp: "三時チェックイン", reading: "さんじチェックイン" },
        { label: "chuyến tàu cuối 23:00", jp: "終電十一時", reading: "しゅうでんじゅういちじ" },
      ],
    },
  ],
  cando: L11_CANDO,
  vocabGroups: L11_VOCAB_GROUPS,
  verbs: L11_VERBS,
  kanji: L11_KANJI,
  grammar: L11_GRAMMAR,
  mistakes: L11_MISTAKES,
  dialogues: L11_DIALOGUES,
  listening: L11_LISTENING,
  reading: L11_READING,
  quiz: L11_QUIZ,
  allWords: buildAllWords(L11_VOCAB_GROUPS, L11_VERBS),
};

/* ================= BÀI 12 · 天気と四季 (THỜI TIẾT & BỐN MÙA) =================
   Theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ, kanji chỉ lấy từ
   từ vựng của bài, ngữ pháp nào cũng xuất hiện thật trong hội thoại, ôn xoắn ốc
   Bài 1–11 (Bài 11 でしょう・かもしれません cho dự báo, Bài 6 so sánh & mua đồ
   mùa đông, Bài 8 〜たら, Bài 5 〜すぎます). Số liệu nhất quán cả bài: dự báo tuần
   này ở Tokyo — hôm nay mưa 8°C, ngày mai nắng 12°C; chuyến đi tháng 1: Kyoto
   tuyết, -1°C (氷点下); mùa yêu thích của Linh là mùa xuân (桜), của Hana là mùa thu (紅葉). */

export const L12_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l12-hien-tuong",
    title: "Hiện tượng thời tiết",
    items: [
      { id: "l12v-tenki", jp: "天気", reading: "てんき", vi: "thời tiết", ex: "今日《きょう》の 天気《てんき》は どうですか。", exVi: "Thời tiết hôm nay thế nào?" },
      { id: "l12v-hare", jp: "晴れ", reading: "はれ", vi: "trời nắng / quang đãng", ex: "明日《あした》は 晴《は》れでしょう。", exVi: "Ngày mai chắc trời nắng." },
      { id: "l12v-ame", jp: "雨", reading: "あめ", vi: "mưa", ex: "雨《あめ》が 降《ふ》っています。", exVi: "Trời đang mưa." },
      { id: "l12v-yuki", jp: "雪", reading: "ゆき", vi: "tuyết", ex: "京都《きょうと》で 雪《ゆき》が 積《つ》もりました。", exVi: "Ở Kyoto tuyết đã đọng lại." },
      { id: "l12v-kumori", jp: "曇り", reading: "くもり", vi: "trời nhiều mây / u ám", ex: "今日《きょう》は 曇《くも》りです。", exVi: "Hôm nay trời nhiều mây." },
      { id: "l12v-kaze", jp: "風", reading: "かぜ", vi: "gió (khác 風邪 = cảm lạnh, Bài 7)", ex: "風《かぜ》が 強《つよ》いです。", exVi: "Gió mạnh." },
      { id: "l12v-kaminari", jp: "雷", reading: "かみなり", vi: "sấm sét", ex: "雷《かみなり》が 鳴《な》っています。", exVi: "Sấm đang kêu." },
      { id: "l12v-taifuu", jp: "台風", reading: "たいふう", vi: "bão", ex: "台風《たいふう》が 来《き》ます。", exVi: "Bão đang đến." },
      { id: "l12v-kiri", jp: "霧", reading: "きり", vi: "sương mù", ex: "朝《あさ》は 霧《きり》が 出《で》ます。", exVi: "Buổi sáng có sương mù." },
      { id: "l12v-niji", jp: "虹", reading: "にじ", vi: "cầu vồng", ex: "雨《あめ》の 後《あと》で 虹《にじ》が 出《で》ました。", exVi: "Sau cơn mưa, cầu vồng đã xuất hiện." },
    ],
  },
  {
    id: "l12-mua",
    title: "Bốn mùa & thời điểm trong năm",
    items: [
      { id: "l12v-haru", jp: "春", reading: "はる", vi: "mùa xuân", ex: "春《はる》は 桜《さくら》の 季節《きせつ》です。", exVi: "Mùa xuân là mùa hoa anh đào." },
      { id: "l12v-natsu", jp: "夏", reading: "なつ", vi: "mùa hè", ex: "夏《なつ》は 海《うみ》へ 行《い》きます。", exVi: "Mùa hè tôi đi biển." },
      { id: "l12v-aki", jp: "秋", reading: "あき", vi: "mùa thu", ex: "秋《あき》は 紅葉《こうよう》が きれいです。", exVi: "Mùa thu lá đỏ rất đẹp." },
      { id: "l12v-fuyu", jp: "冬", reading: "ふゆ", vi: "mùa đông", ex: "冬《ふゆ》は 雪《ゆき》が 降《ふ》ります。", exVi: "Mùa đông tuyết rơi." },
      { id: "l12v-kisetsu", jp: "季節", reading: "きせつ", vi: "mùa / mùa trong năm", ex: "日本《にほん》には 四《よっ》つの 季節《きせつ》が あります。", exVi: "Nhật Bản có bốn mùa." },
      { id: "l12v-tsuyu", jp: "梅雨", reading: "つゆ", vi: "mùa mưa (tháng 6–7 ở Nhật)", ex: "梅雨《つゆ》は 雨《あめ》が 多《おお》いです。", exVi: "Mùa mưa thì mưa nhiều." },
      { id: "l12v-sakura", jp: "桜", reading: "さくら", vi: "hoa anh đào", ex: "桜《さくら》が 咲《さ》きました。", exVi: "Hoa anh đào đã nở." },
      { id: "l12v-kouyou", jp: "紅葉", reading: "こうよう", vi: "lá đỏ mùa thu", ex: "紅葉《こうよう》を 見《み》に 行《い》きます。", exVi: "Tôi đi ngắm lá đỏ." },
      { id: "l12v-hanami", jp: "花見", reading: "はなみ", vi: "việc ngắm hoa anh đào", ex: "公園《こうえん》で 花見《はなみ》を します。", exVi: "Tôi ngắm hoa ở công viên." },
      { id: "l12v-oshougatsu", jp: "お正月", reading: "おしょうがつ", vi: "Tết dương lịch / đầu năm mới (tháng 1)", ex: "お正月《しょうがつ》は 一月《いちがつ》です。", exVi: "Tết đầu năm là vào tháng 1." },
    ],
  },
  {
    id: "l12-nhiet-do",
    title: "Nhiệt độ & cảm nhận thời tiết",
    items: [
      { id: "l12v-atsui", jp: "暑い", reading: "あつい", vi: "nóng (thời tiết)", ex: "今日《きょう》は 暑《あつ》いです。", exVi: "Hôm nay nóng." },
      { id: "l12v-samui", jp: "寒い", reading: "さむい", vi: "lạnh / rét (thời tiết)", ex: "一月《いちがつ》は 寒《さむ》いです。", exVi: "Tháng 1 thì rét." },
      { id: "l12v-atatakai", jp: "暖かい", reading: "あたたかい", vi: "ấm áp", ex: "春《はる》は 暖《あたた》かいです。", exVi: "Mùa xuân ấm áp." },
      { id: "l12v-suzushii", jp: "涼しい", reading: "すずしい", vi: "mát mẻ", ex: "秋《あき》の 夜《よる》は 涼《すず》しいです。", exVi: "Đêm mùa thu mát mẻ." },
      { id: "l12v-mushiatsui", jp: "蒸し暑い", reading: "むしあつい", vi: "nóng ẩm / oi bức", ex: "梅雨《つゆ》は 蒸《む》し暑《あつ》いです。", exVi: "Mùa mưa thì oi bức." },
      { id: "l12v-ondo", jp: "温度", reading: "おんど", vi: "nhiệt độ", ex: "温度《おんど》は 八度《はちど》です。", exVi: "Nhiệt độ là 8 độ." },
      { id: "l12v-do", jp: "度", reading: "ど", vi: "độ (đơn vị nhiệt độ, ôn Bài 7: sốt 〜度)", ex: "今日《きょう》は 十二度《じゅうにど》です。", exVi: "Hôm nay là 12 độ." },
      { id: "l12v-hyoutenka", jp: "氷点下", reading: "ひょうてんか", vi: "dưới 0 độ (âm độ)", ex: "京都《きょうと》は 氷点下《ひょうてんか》 一度《いちど》です。", exVi: "Kyoto là âm 1 độ." },
      { id: "l12v-kansou", jp: "乾燥", reading: "かんそう", vi: "sự khô hanh / khô", ex: "冬《ふゆ》は 乾燥《かんそう》します。", exVi: "Mùa đông trời khô hanh." },
      { id: "l12v-kaisei", jp: "快晴", reading: "かいせい", vi: "trời quang đãng không một gợn mây", ex: "明日《あした》は 快晴《かいせい》でしょう。", exVi: "Ngày mai chắc trời quang đãng." },
    ],
  },
  {
    id: "l12-trang-phuc",
    title: "Trang phục & đồ dùng theo mùa",
    items: [
      { id: "l12v-coat", jp: "コート", reading: "コート", vi: "áo khoác dài / áo măng tô mùa đông", ex: "寒《さむ》いから コートを 着《き》ます。", exVi: "Vì lạnh nên tôi mặc áo khoác dài." },
      { id: "l12v-muffler", jp: "マフラー", reading: "マフラー", vi: "khăn quàng cổ", ex: "マフラーを します。", exVi: "Tôi quàng khăn." },
      { id: "l12v-tebukuro", jp: "手袋", reading: "てぶくろ", vi: "găng tay", ex: "手袋《てぶくろ》を はめます。", exVi: "Tôi đeo găng tay." },
      { id: "l12v-sweater", jp: "セーター", reading: "セーター", vi: "áo len", ex: "セーターは 暖《あたた》かいです。", exVi: "Áo len thì ấm." },
      { id: "l12v-yukata", jp: "浴衣", reading: "ゆかた", vi: "yukata (kimono mỏng mùa hè)", ex: "夏祭《なつまつ》りで 浴衣《ゆかた》を 着《き》ます。", exVi: "Tôi mặc yukata ở lễ hội mùa hè." },
      { id: "l12v-mizugi", jp: "水着", reading: "みずぎ", vi: "đồ bơi", ex: "水着《みずぎ》を 持《も》って 海《うみ》へ 行《い》きます。", exVi: "Tôi mang đồ bơi đi biển." },
      { id: "l12v-sunglasses", jp: "サングラス", reading: "サングラス", vi: "kính râm", ex: "サングラスを かけます。", exVi: "Tôi đeo kính râm." },
      { id: "l12v-nagagutsu", jp: "長靴", reading: "ながぐつ", vi: "ủng đi mưa / đi tuyết", ex: "雪《ゆき》の 日《ひ》は 長靴《ながぐつ》を はきます。", exVi: "Ngày tuyết tôi đi ủng." },
      { id: "l12v-kasa", jp: "傘", reading: "かさ", vi: "ô / dù (ôn Bài 2)", ex: "雨《あめ》ですから 傘《かさ》を 持《も》ちます。", exVi: "Vì trời mưa nên tôi mang ô." },
      { id: "l12v-sentakumono", jp: "洗濯物", reading: "せんたくもの", vi: "đồ giặt / quần áo giặt", ex: "洗濯物《せんたくもの》が 乾《かわ》きました。", exVi: "Đồ giặt đã khô." },
    ],
  },
  {
    id: "l12-hoat-dong",
    title: "Hoạt động theo mùa & dự báo",
    items: [
      { id: "l12v-yohou", jp: "予報", reading: "よほう", vi: "dự báo (thời tiết)", ex: "天気《てんき》予報《よほう》を 見《み》ます。", exVi: "Tôi xem dự báo thời tiết." },
      { id: "l12v-hanabi", jp: "花火", reading: "はなび", vi: "pháo hoa", ex: "夏《なつ》は 花火《はなび》を 見《み》ます。", exVi: "Mùa hè tôi xem pháo hoa." },
      { id: "l12v-omatsuri", jp: "お祭り", reading: "おまつり", vi: "lễ hội", ex: "お祭《まつ》りは 楽《たの》しいです。", exVi: "Lễ hội rất vui." },
      { id: "l12v-ski", jp: "スキー", reading: "スキー", vi: "trượt tuyết / môn trượt tuyết", ex: "冬《ふゆ》は スキーを します。", exVi: "Mùa đông tôi trượt tuyết." },
      { id: "l12v-umi", jp: "海", reading: "うみ", vi: "biển", ex: "海《うみ》で 泳《およ》ぎます。", exVi: "Tôi bơi ở biển." },
      { id: "l12v-yama", jp: "山", reading: "やま", vi: "núi", ex: "山《やま》に 雪《ゆき》が 積《つ》もりました。", exVi: "Trên núi tuyết đã đọng." },
      { id: "l12v-kawa", jp: "川", reading: "かわ", vi: "sông", ex: "川《かわ》の 近《ちか》くは 涼《すず》しいです。", exVi: "Gần sông thì mát." },
      { id: "l12v-kousuiritsu", jp: "降水確率", reading: "こうすいかくりつ", vi: "xác suất có mưa (trong dự báo)", ex: "降水確率《こうすいかくりつ》は 八十《はちじゅう》パーセントです。", exVi: "Xác suất mưa là 80%." },
      { id: "l12v-saikoukion", jp: "最高気温", reading: "さいこうきおん", vi: "nhiệt độ cao nhất trong ngày", ex: "最高気温《さいこうきおん》は 十二度《じゅうにど》です。", exVi: "Nhiệt độ cao nhất là 12 độ." },
      { id: "l12v-saiteikion", jp: "最低気温", reading: "さいていきおん", vi: "nhiệt độ thấp nhất trong ngày", ex: "最低気温《さいていきおん》は 氷点下《ひょうてんか》 一度《いちど》です。", exVi: "Nhiệt độ thấp nhất là âm 1 độ." },
    ],
  },
];

export const L12_VERBS: VerbItem[] = [
  { id: "l12vb-furu", jp: "降る", reading: "ふる", group: "I", particle: "[雨 / 雪] が 降る", structure: "[雨《あめ》・雪《ゆき》] が 降ります", masu: "降ります", te: "降って", usage: "Mưa / tuyết rơi: chủ ngữ là 雨 hoặc 雪 đi với が — 雨が降ります, 雪が降っています (đang rơi). Không dùng を. Phân biệt với 降りる của Bài 3 (xuống tàu — trợ từ を). Nhóm I đuôi る: ふる → ふって.", vi: "(mưa / tuyết) rơi", ex: "雪《ゆき》が 降《ふ》っています。", exVi: "Tuyết đang rơi." },
  { id: "l12vb-hareru", jp: "晴れる", reading: "はれる", group: "II", particle: "[空] が 晴れる", structure: "明日《あした》は 晴れます", masu: "晴れます", te: "晴れて", usage: "Trời nắng lên / quang đãng: hay dùng một mình 晴れます hoặc 空が晴れます. Trong dự báo: 明日は晴れるでしょう. Nhóm II bỏ る: はれる → はれます / はれて.", vi: "trời nắng lên / quang", ex: "明日《あした》は 晴《は》れるでしょう。", exVi: "Ngày mai chắc trời sẽ nắng." },
  { id: "l12vb-kumoru", jp: "曇る", reading: "くもる", group: "I", particle: "[空] が 曇る", structure: "空《そら》が 曇ります", masu: "曇ります", te: "曇って", usage: "Trời trở nhiều mây: 空が曇ります, 曇ってきました (trời bắt đầu nhiều mây — mẫu 〜てきます ở Bài 16). Ngược với 晴れる. Nhóm I đuôi る: くもる → くもって.", vi: "trời trở nhiều mây", ex: "空《そら》が 曇《くも》ってきました。", exVi: "Trời bắt đầu nhiều mây rồi." },
  { id: "l12vb-fuku", jp: "吹く", reading: "ふく", group: "I", particle: "[風] が 吹く", structure: "[風《かぜ》] が 吹きます", masu: "吹きます", te: "吹いて", usage: "Gió thổi: chủ ngữ 風 đi với が — 風が吹きます, 強い風が吹いています. Không nhầm với 吹く = thổi sáo / kèn (nhạc cụ đi với を). Nhóm I đuôi く: ふく → ふいて.", vi: "(gió) thổi", ex: "強《つよ》い 風《かぜ》が 吹《ふ》いています。", exVi: "Gió mạnh đang thổi." },
  { id: "l12vb-saku", jp: "咲く", reading: "さく", group: "I", particle: "[花] が 咲く", structure: "[桜《さくら》] が 咲きます", masu: "咲きます", te: "咲いて", usage: "Hoa nở: chủ ngữ là hoa đi với が — 桜が咲きます, 桜が咲いています (đang nở rộ). Tin hoa nở là phần mở đầu mọi bản tin mùa xuân ở Nhật. Nhóm I đuôi く: さく → さいて.", vi: "(hoa) nở", ex: "桜《さくら》が 咲《さ》いています。", exVi: "Hoa anh đào đang nở." },
  { id: "l12vb-kawaku", jp: "乾く", reading: "かわく", group: "I", particle: "[洗濯物] が 乾く", structure: "[洗濯物《せんたくもの》] が 乾きます", masu: "乾きます", te: "乾いて", usage: "Khô (tự khô): đồ vật đi với が — 洗濯物が乾きました. Dạng tha động là 乾かす (làm khô) ít dùng ở trình độ này. Ngày mưa thì 乾きません nên phải phơi trong nhà. Nhóm I đuôi く: かわく → かわいて.", vi: "khô (tự khô)", ex: "洗濯物《せんたくもの》が 乾《かわ》きました。", exVi: "Đồ giặt đã khô." },
  { id: "l12vb-nureru", jp: "濡れる", reading: "ぬれる", group: "II", particle: "[Đồ / người] が 濡れる", structure: "[服《ふく》] が [雨《あめ》で] 濡れます", masu: "濡れます", te: "濡れて", usage: "Bị ướt: thứ bị ướt đi với が, nguyên nhân (mưa) đi với で — 雨で服が濡れました. Ngược với 乾く (khô). Nhóm II bỏ る: ぬれる → ぬれます / ぬれて.", vi: "bị ướt", ex: "雨《あめ》で 服《ふく》が 濡《ぬ》れました。", exVi: "Quần áo bị ướt vì mưa." },
  { id: "l12vb-tsumoru", jp: "積もる", reading: "つもる", group: "I", particle: "[雪] が [Nơi] に 積もる", structure: "[雪《ゆき》] が [山《やま》に] 積もります", masu: "積もります", te: "積もって", usage: "Tuyết đọng lại thành lớp: tuyết đi với が, nơi đọng đi với に — 山に雪が積もりました. Chỉ dùng cho tuyết (và bụi / việc chất đống), không dùng cho mưa. Nhóm I đuôi る: つもる → つもって.", vi: "(tuyết) đọng lại / chất lại", ex: "山《やま》に 雪《ゆき》が 積《つ》もりました。", exVi: "Tuyết đã đọng trên núi." },
  { id: "l12vb-oyogu", jp: "泳ぐ", reading: "およぐ", group: "I", particle: "[Biển / sông] で・を 泳ぐ", structure: "[海《うみ》] で 泳ぎます", masu: "泳ぎます", te: "泳いで", usage: "Bơi: nơi bơi đi với で (hoạt động) — 海で泳ぎます; quãng đường bơi đi với を — 100メートルを泳ぎます. Nhóm I đuôi ぐ đặc biệt: およぐ → およいで (không phải およいて).", vi: "bơi", ex: "夏《なつ》は 海《うみ》で 泳《およ》ぎます。", exVi: "Mùa hè tôi bơi ở biển." },
  { id: "l12vb-suberu", jp: "滑る", reading: "すべる", group: "I", particle: "[Nơi / mặt] を・で 滑る", structure: "[雪《ゆき》] の 上《うえ》を 滑ります", masu: "滑ります", te: "滑って", usage: "Trượt: dùng cho スキーで滑る (trượt tuyết) và cả nghĩa xấu 雪道で滑る (trượt chân trên đường tuyết — cẩn thận tháng 1!). Nhóm I đuôi る: すべる → すべって.", vi: "trượt (tuyết / chân)", ex: "雪道《ゆきみち》で 滑《すべ》らないでください。", exVi: "Đừng để trượt chân trên đường tuyết nhé." },
];

export const L12_KANJI: KanjiItem[] = [
  { char: "天", on: "テン", kun: "あめ", vi: "trời / thiên", compounds: [ { jp: "天気", reading: "てんき", vi: "thời tiết", inLesson: true }, { jp: "天気予報", reading: "てんきよほう", vi: "dự báo thời tiết", inLesson: true } ]},
  { char: "気", on: "キ", kun: "—", vi: "khí / tinh thần", compounds: [ { jp: "天気", reading: "てんき", vi: "thời tiết", inLesson: true }, { jp: "気温", reading: "きおん", vi: "nhiệt độ không khí", inLesson: true } ]},
  { char: "晴", on: "セイ", kun: "は・れる", vi: "nắng / quang", compounds: [ { jp: "晴れ", reading: "はれ", vi: "trời nắng", inLesson: true }, { jp: "快晴", reading: "かいせい", vi: "trời quang đãng", inLesson: true } ]},
  { char: "雨", on: "ウ", kun: "あめ", vi: "mưa", compounds: [ { jp: "雨", reading: "あめ", vi: "mưa", inLesson: true }, { jp: "梅雨", reading: "つゆ", vi: "mùa mưa", inLesson: true } ]},
  { char: "雪", on: "セツ", kun: "ゆき", vi: "tuyết", compounds: [ { jp: "雪", reading: "ゆき", vi: "tuyết", inLesson: true }, { jp: "大雪", reading: "おおゆき", vi: "tuyết lớn", inLesson: false } ]},
  { char: "曇", on: "ドン", kun: "くも・る", vi: "mây / u ám", compounds: [ { jp: "曇り", reading: "くもり", vi: "trời nhiều mây", inLesson: true }, { jp: "曇る", reading: "くもる", vi: "trời trở mây", inLesson: true } ]},
  { char: "風", on: "フウ", kun: "かぜ", vi: "gió", compounds: [ { jp: "風", reading: "かぜ", vi: "gió", inLesson: true }, { jp: "台風", reading: "たいふう", vi: "bão", inLesson: true } ]},
  { char: "春", on: "シュン", kun: "はる", vi: "mùa xuân", compounds: [ { jp: "春", reading: "はる", vi: "mùa xuân", inLesson: true }, { jp: "春休み", reading: "はるやすみ", vi: "nghỉ xuân", inLesson: false } ]},
  { char: "夏", on: "カ", kun: "なつ", vi: "mùa hè", compounds: [ { jp: "夏", reading: "なつ", vi: "mùa hè", inLesson: true }, { jp: "夏祭り", reading: "なつまつり", vi: "lễ hội mùa hè", inLesson: true } ]},
  { char: "秋", on: "シュウ", kun: "あき", vi: "mùa thu", compounds: [ { jp: "秋", reading: "あき", vi: "mùa thu", inLesson: true } ]},
  { char: "冬", on: "トウ", kun: "ふゆ", vi: "mùa đông", compounds: [ { jp: "冬", reading: "ふゆ", vi: "mùa đông", inLesson: true }, { jp: "冬休み", reading: "ふゆやすみ", vi: "nghỉ đông", inLesson: false } ]},
  { char: "桜", on: "オウ", kun: "さくら", vi: "hoa anh đào", compounds: [ { jp: "桜", reading: "さくら", vi: "hoa anh đào", inLesson: true } ]},
  { char: "花", on: "カ", kun: "はな", vi: "hoa", compounds: [ { jp: "花見", reading: "はなみ", vi: "ngắm hoa", inLesson: true }, { jp: "花火", reading: "はなび", vi: "pháo hoa", inLesson: true } ]},
  { char: "葉", on: "ヨウ", kun: "は", vi: "lá", compounds: [ { jp: "紅葉", reading: "こうよう", vi: "lá đỏ mùa thu", inLesson: true }, { jp: "言葉", reading: "ことば", vi: "từ ngữ (Bài 1)", inLesson: true } ]},
  { char: "暑", on: "ショ", kun: "あつ・い", vi: "nóng (thời tiết)", compounds: [ { jp: "暑い", reading: "あつい", vi: "nóng", inLesson: true }, { jp: "蒸し暑い", reading: "むしあつい", vi: "oi bức", inLesson: true } ]},
  { char: "寒", on: "カン", kun: "さむ・い", vi: "lạnh / rét", compounds: [ { jp: "寒い", reading: "さむい", vi: "rét", inLesson: true } ]},
  { char: "暖", on: "ダン", kun: "あたた・かい", vi: "ấm", compounds: [ { jp: "暖かい", reading: "あたたかい", vi: "ấm áp", inLesson: true } ]},
  { char: "涼", on: "リョウ", kun: "すず・しい", vi: "mát", compounds: [ { jp: "涼しい", reading: "すずしい", vi: "mát mẻ", inLesson: true } ]},
  { char: "海", on: "カイ", kun: "うみ", vi: "biển", compounds: [ { jp: "海", reading: "うみ", vi: "biển", inLesson: true }, { jp: "海外", reading: "かいがい", vi: "nước ngoài (Bài 10)", inLesson: true } ]},
  { char: "山", on: "サン", kun: "やま", vi: "núi", compounds: [ { jp: "山", reading: "やま", vi: "núi", inLesson: true }, { jp: "富士山", reading: "ふじさん", vi: "núi Phú Sĩ", inLesson: false } ]},
];

export const L12_CANDO: { jp: string; vi: string }[] = [
  { jp: "天気予報《てんきよほう》を 見《み》て、明日《あした》の 天気《てんき》が 言《い》えます。", vi: "Xem được dự báo thời tiết và nói được thời tiết ngày mai: nắng / mưa, nhiệt độ cao nhất / thấp nhất, xác suất mưa." },
  { jp: "四季《しき》の 特徴《とくちょう》と 好《す》きな 季節《きせつ》が 言《い》えます。", vi: "Nói được đặc điểm bốn mùa và mùa mình thích kèm lý do, dùng so sánh hơn / nhất." },
  { jp: "季節《きせつ》に 合《あ》った 服《ふく》が 選《えら》べます。", vi: "Chọn được trang phục theo mùa và thời tiết: áo khoác, khăn quàng, găng tay khi trời rét và có tuyết." },
  { jp: "雨《あめ》の 日《ひ》の 洗濯《せんたく》や 外出《がいしゅつ》の 相談《そうだん》が できます。", vi: "Trao đổi được việc giặt giũ, ra ngoài vào ngày mưa / ngày tuyết bằng mẫu 〜たら và 〜そうです." },
  { jp: "一月《いちがつ》の 日本《にほん》の 寒《さむ》さに 備《そな》えることが できます。", vi: "Chuẩn bị được cho cái rét tháng 1 ở Nhật: nhiệt độ âm, tuyết đọng, đường trơn." },
];

export const L12_GRAMMAR: GrammarItem[] = [
  {
    id: "l12g-sou",
    title: "Trông có vẻ / sắp xảy ra: 〜そうです",
    formula: "Động từ thể ます (bỏ ます) + そうです ・ Tính từ い (bỏ い) + そうです",
    useVi: "\"Trông có vẻ ~, sắp ~\": nhìn trời mà đoán — 雨が降りそうです (trông như sắp mưa), 雪が積もりそうです. Đây là そう dự đoán bằng mắt thấy, khác そう truyền đạt (〜だそうです) sẽ gặp ở Bài 15.",
    examples: [
      { jp: "雨《あめ》が 降《ふ》りそうです。", vi: "Trông như sắp mưa." },
      { jp: "明日《あした》は 寒《さむ》くなりそうです。", vi: "Ngày mai có vẻ sẽ trở rét." },
      { jp: "この コートは 暖《あたた》かそうです。", vi: "Cái áo khoác này trông có vẻ ấm." },
    ],
    dialogueJp: "空《そら》が 曇《くも》ってきました。雨《あめ》が 降《ふ》りそうです。",
    dialogueVi: "Trời bắt đầu nhiều mây rồi. Trông như sắp mưa. (Hội thoại 1)",
  },
  {
    id: "l12g-deshou",
    title: "Dự báo: 〜でしょう (thời tiết)",
    formula: "Thể thường + でしょう",
    useVi: "Ôn từ Bài 11, nay là ngôn ngữ của mọi bản tin dự báo: 明日は晴れるでしょう, 週末は雪でしょう. Nói về thời tiết tương lai gần như luôn dùng でしょう, không dùng ます thẳng.",
    examples: [
      { jp: "明日《あした》は 快晴《かいせい》でしょう。", vi: "Ngày mai chắc trời quang đãng." },
      { jp: "週末《しゅうまつ》は 雪《ゆき》でしょう。", vi: "Cuối tuần chắc có tuyết." },
      { jp: "一月《いちがつ》は もっと 寒《さむ》くなるでしょう。", vi: "Tháng 1 chắc sẽ còn rét hơn." },
    ],
    dialogueJp: "明日《あした》は 晴《は》れるでしょう。",
    dialogueVi: "Theo dự báo thời tiết, ngày mai chắc trời nắng. (Hội thoại 1)",
  },
  {
    id: "l12g-hikaku",
    title: "So sánh mùa: 〜より ・ 〜が一番",
    formula: "A より B の方が + tính từ ・ [Phạm vi] で [Mùa] が 一番 + tính từ",
    useVi: "Ôn từ Bài 6, nay so sánh các mùa: 夏より冬の方が寒いです, 一年で春が一番好きです. Hỏi: どの季節が一番好きですか.",
    examples: [
      { jp: "秋《あき》より 春《はる》の 方《ほう》が 暖《あたた》かいです。", vi: "Mùa xuân ấm hơn mùa thu." },
      { jp: "一年《いちねん》で 春《はる》が 一番《いちばん》 好《す》きです。", vi: "Trong một năm, tôi thích mùa xuân nhất." },
      { jp: "東京《とうきょう》より 京都《きょうと》の 方《ほう》が 寒《さむ》いです。", vi: "Kyoto rét hơn Tokyo." },
    ],
    dialogueJp: "私《わたし》は 一年《いちねん》で 春《はる》が 一番《いちばん》 好《す》きです。",
    dialogueVi: "Em thích mùa xuân nhất trong năm ạ. (Hội thoại 2)",
  },
  {
    id: "l12g-tara",
    title: "Nếu ~ thì ~: 〜たら (thời tiết)",
    formula: "Động từ thể た + ら",
    useVi: "Ôn từ Bài 8, nay đặt kế hoạch theo thời tiết: 晴れたら、花見に行きます (nếu trời nắng thì đi ngắm hoa), 雪が積もったら、スキーをします. Câu sau たら có thể là mệnh lệnh / mời mọc — điểm khác với 〜ば của Bài 10.",
    examples: [
      { jp: "晴《は》れたら、花見《はなみ》に 行《い》きましょう。", vi: "Nếu trời nắng, chúng ta đi ngắm hoa nhé." },
      { jp: "雨《あめ》が 止《や》んだら、出《で》かけます。", vi: "Nếu mưa tạnh, tôi sẽ ra ngoài." },
      { jp: "寒《さむ》かったら、コートを 着《き》てください。", vi: "Nếu rét, hãy mặc áo khoác nhé." },
    ],
    dialogueJp: "晴《は》れたら、公園《こうえん》で 花見《はなみ》を しましょう。",
    dialogueVi: "Nếu trời nắng, chúng ta ngắm hoa ở công viên nhé. (Hội thoại 5)",
  },
  {
    id: "l12g-kute",
    title: "Nối cảm nhận thời tiết: 〜くて / 〜で",
    formula: "Tính từ い → 〜くて ・ Tính từ な / Danh từ → 〜で",
    useVi: "Ôn từ Bài 4 và 6, nay nối hai cảm nhận về thời tiết trong một câu: 今日は暖かくて、気持ちがいいです / 冬は寒くて、乾燥しています. Đây là cách người Nhật tả thời tiết tự nhiên nhất.",
    examples: [
      { jp: "今日《きょう》は 暖《あたた》かくて、いい 天気《てんき》です。", vi: "Hôm nay ấm áp, thời tiết đẹp." },
      { jp: "梅雨《つゆ》は 蒸《む》し暑《あつ》くて、大変《たいへん》です。", vi: "Mùa mưa oi bức, vất vả lắm." },
      { jp: "秋《あき》は 涼《すず》しくて、紅葉《こうよう》が きれいです。", vi: "Mùa thu mát mẻ, lá đỏ đẹp." },
    ],
    dialogueJp: "昨日《きのう》は 暖《あたた》かくて、洗濯物《せんたくもの》も よく 乾《かわ》くでしょうと 思《おも》ったけど、夕方《ゆうがた》 雨《あめ》で 濡《ぬ》れちゃった。",
    dialogueVi: "Hôm nay ấm áp, đồ giặt chắc cũng mau khô. (Hội thoại 4)",
  },
  {
    id: "l12g-sugiru",
    title: "Quá mức: 〜すぎます (thời tiết)",
    formula: "Động từ / tính từ bỏ đuôi + すぎます",
    useVi: "Ôn từ Bài 5: 暑すぎます (nóng quá), 寒すぎます (rét quá), 雨が降りすぎます (mưa nhiều quá). Kèm hệ quả ở câu sau: 暑すぎますから、海へ行きたいです.",
    examples: [
      { jp: "今日《きょう》は 暑《あつ》すぎます。", vi: "Hôm nay nóng quá." },
      { jp: "風《かぜ》が 強《つよ》すぎます。", vi: "Gió mạnh quá." },
      { jp: "一月《いちがつ》は 寒《さむ》すぎますから、気《き》を つけます。", vi: "Tháng 1 rét quá nên tôi sẽ cẩn thận." },
    ],
    dialogueJp: "一月《いちがつ》は 寒《さむ》すぎますから、暖《あたた》かい コートを 見《み》せてください。",
    dialogueVi: "Hôm nay rét quá. Cần áo khoác và khăn quàng. (Hội thoại 3)",
  },
  {
    id: "l12g-naru",
    title: "Trở nên: 〜くなります / 〜になります",
    formula: "Tính từ い (bỏ い) + くなります ・ Tính từ な / Danh từ + になります",
    useVi: "\"Trở nên ~\": mẫu tả sự thay đổi của thời tiết và mùa — 暖かくなります (trời ấm lên), 寒くなってきました (trời đã bắt đầu rét — kèm 〜てきました). Ngược nghĩa với trạng thái tĩnh của tính từ thường.",
    examples: [
      { jp: "春《はる》に なると、暖《あたた》かく なります。", vi: "Khi sang xuân, trời trở nên ấm áp." },
      { jp: "夕方《ゆうがた》から 寒《さむ》く なります。", vi: "Từ chiều tối trời sẽ trở rét." },
      { jp: "桜《さくら》の 季節《きせつ》に なりました。", vi: "Đã đến mùa hoa anh đào rồi." },
    ],
    dialogueJp: "三月《さんがつ》に なると、少《すこ》しずつ 暖《あたた》かく なります。",
    dialogueVi: "Sang tháng 3, trời sẽ ấm dần lên ạ. (Hội thoại 2)",
  },
];

export const L12_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "明日《あした》は 雨《あめ》が 降《お》ります。",
    right: "明日《あした》は 雨《あめ》が 降《ふ》ります。",
    why: "Mưa / tuyết rơi đọc là ふる (降る), còn おりる (降りる) là 'xuống (tàu / xe)' của Bài 3. Cùng một chữ 降 nhưng hai cách đọc, hai nghĩa khác hẳn.",
  },
  {
    wrong: "今日《きょう》は 風邪《かぜ》が 強《つよ》いです。",
    right: "今日《きょう》は 風《かぜ》が 強《つよ》いです。",
    why: "Gió là 風 (かぜ) một mình; 風邪 (cũng đọc かぜ) là 'cảm lạnh' của Bài 7. Viết thêm chữ 邪 là biến cơn gió thành cơn cảm.",
  },
  {
    wrong: "冬《ふゆ》は 暑《あつ》くて、寒《さむ》いです。",
    right: "冬《ふゆ》は 寒《さむ》くて、乾燥《かんそう》しています。",
    why: "暑い chỉ dùng cho thời tiết NÓNG (và đồ ăn / nước nóng khi sờ vào là 熱い). Mùa đông phải dùng 寒い. Hai chữ cùng đọc あつい khi viết kanji: 暑い = nóng trời, 熱い = nóng khi chạm vào.",
  },
  {
    wrong: "雨《あめ》が 積《つ》もりました。",
    right: "雪《ゆき》が 積《つ》もりました。",
    why: "積もる (đọng thành lớp) chỉ dùng cho tuyết / bụi / đồ chất đống. Mưa chỉ 降る, không bao giờ 積もる.",
  },
];

export const L12_DIALOGUES: Dialogue[] = [
  {
    id: "l12d1",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Xem dự báo thời tiết buổi sáng",
    scene: "Buổi sáng, Linh và Hana xem dự báo trước khi đến trường.",
    prepWordIds: ["l12v-yohou", "l12v-kousuiritsu", "l12vb-furu"],
    lines: [
      { who: "student", jp: "今日《きょう》の 天気予報《てんきよほう》を 見《み》た？最高気温《さいこうきおん》は 十二度《じゅうにど》だって。", vi: "Bạn xem dự báo thời tiết hôm nay chưa? Nhiệt độ cao nhất là 12 độ đấy." },
      { who: "teacher", jp: "うん。でも、空《そら》が 曇《くも》ってきました。雨《あめ》が 降《ふ》りそうです。", vi: "Rồi. Nhưng trời bắt đầu nhiều mây rồi. Trông như sắp mưa." },
      { who: "student", jp: "降水確率《こうすいかくりつ》は 八十《はちじゅう》パーセントだよ。傘《かさ》を 持《も》って 行《い》こう。", vi: "Xác suất mưa là 80% đấy. Mang ô đi thôi." },
      { who: "teacher", jp: "明日《あした》は 晴《は》れるでしょう。天気予報《てんきよほう》では 快晴《かいせい》だよ。", vi: "Ngày mai chắc trời nắng. Dự báo nói trời quang đãng đấy." },
      { who: "student", jp: "よかった。明日《あした》は 暖《あたた》かく なりそうだね。", vi: "Tốt quá. Ngày mai có vẻ trời sẽ ấm lên nhỉ." },
    ],
  },
  {
    id: "l12d2",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Hỏi cô về bốn mùa ở Nhật",
    scene: "Trong giờ học, Linh hỏi cô Tanaka về bốn mùa và nói mùa mình thích.",
    prepWordIds: ["l12v-kisetsu", "l12v-sakura", "l12v-kouyou"],
    lines: [
      { who: "student", jp: "先生《せんせい》、日本《にほん》の 季節《きせつ》について 教《おし》えてください。", vi: "Cô ơi, hãy dạy em về các mùa ở Nhật ạ." },
      { who: "teacher", jp: "日本《にほん》には 春《はる》・夏《なつ》・秋《あき》・冬《ふゆ》の 四《よっ》つの 季節《きせつ》が あります。三月《さんがつ》に なると、少《すこ》しずつ 暖《あたた》かく なります。", vi: "Nhật có bốn mùa: xuân, hạ, thu, đông. Sang tháng 3, trời ấm dần lên." },
      { who: "student", jp: "私《わたし》は 一年《いちねん》で 春《はる》が 一番《いちばん》 好《す》きです。桜《さくら》が 咲《さ》いて、きれいですから。", vi: "Em thích mùa xuân nhất trong năm ạ. Vì hoa anh đào nở, rất đẹp." },
      { who: "teacher", jp: "秋《あき》より 春《はる》の 方《ほう》が 好《す》きですか。", vi: "Em thích mùa xuân hơn mùa thu à?" },
      { who: "student", jp: "はい。でも、秋《あき》の 紅葉《こうよう》も 見《み》たいです。", vi: "Vâng ạ. Nhưng em cũng muốn ngắm lá đỏ mùa thu." },
      { who: "teacher", jp: "六月《ろくがつ》は 梅雨《つゆ》で、雨《あめ》が 多《おお》いです。蒸《む》し暑《あつ》くて 大変《たいへん》ですよ。", vi: "Tháng 6 là mùa mưa, mưa nhiều. Oi bức và vất vả lắm đấy." },
    ],
  },
  {
    id: "l12d3",
    studentName: "リン",
    partnerName: "店員",
    title: "Mua đồ mùa đông cho chuyến đi tháng 1",
    scene: "Linh mua áo khoác, khăn quàng và găng tay để chuẩn bị cho cái rét tháng 1 (ôn Bài 6: thử đồ, kích cỡ).",
    prepWordIds: ["l12v-coat", "l12v-muffler", "l12v-tebukuro"],
    lines: [
      { who: "student", jp: "すみません、一月《いちがつ》は 寒《さむ》すぎますから、暖《あたた》かい コートを 見《み》せてください。", vi: "Xin lỗi, vì tháng 1 rét quá nên hãy cho tôi xem áo khoác ấm." },
      { who: "teacher", jp: "この コートは 暖《あたた》かそうですよ。着《き》てみますか。", vi: "Áo khoác này trông có vẻ ấm đấy. Bạn mặc thử không?" },
      { who: "student", jp: "はい、着《き》てみます。…暖《あたた》かいです。マフラーと 手袋《てぶくろ》も 欲《ほ》しいです。", vi: "Vâng, tôi mặc thử. …Ấm thật. Tôi cũng muốn khăn quàng và găng tay." },
      { who: "teacher", jp: "京都《きょうと》は 氷点下《ひょうてんか》に なるでしょう。手袋《てぶくろ》は 必要《ひつよう》ですね。", vi: "Kyoto chắc sẽ xuống dưới 0 độ. Găng tay là cần thiết đấy." },
      { who: "student", jp: "全部《ぜんぶ》で いくらですか。", vi: "Tất cả hết bao nhiêu ạ?" },
      { who: "teacher", jp: "一万二千円《いちまんにせんえん》です。雪《ゆき》の 日《ひ》は 長靴《ながぐつ》も いいですよ。", vi: "Tất cả là 12.000 yên. Ngày tuyết thì ủng cũng tốt đấy." },
    ],
  },
  {
    id: "l12d4",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Giặt đồ vào ngày mưa",
    scene: "Ngày mưa, Linh và Hana trao đổi chuyện phơi đồ giặt.",
    prepWordIds: ["l12v-sentakumono", "l12vb-kawaku", "l12vb-nureru"],
    lines: [
      { who: "student", jp: "今日《きょう》は 雨《あめ》だね。洗濯物《せんたくもの》が 乾《かわ》かないよ。", vi: "Hôm nay mưa nhỉ. Đồ giặt không khô được." },
      { who: "teacher", jp: "部屋《へや》の 中《なか》に 干《ほ》したら、乾《かわ》くでしょう。", vi: "Nếu phơi trong phòng thì chắc sẽ khô." },
      { who: "student", jp: "昨日《きのう》は 暖《あたた》かくて、洗濯物《せんたくもの》も よく 乾《かわ》くでしょうと 思《おも》ったけど、夕方《ゆうがた》 雨《あめ》で 濡《ぬ》れちゃった。", vi: "Hôm qua ấm áp, mình tưởng đồ giặt sẽ khô tốt, ai ngờ chiều lại bị ướt vì mưa." },
      { who: "teacher", jp: "残念《ざんねん》だね。明日《あした》 晴《は》れたら、もう一度《いちど》 洗濯《せんたく》しよう。", vi: "Tiếc nhỉ. Nếu ngày mai trời nắng, giặt lại lần nữa nhé." },
      { who: "student", jp: "うん。天気予報《てんきよほう》を よく 見《み》てから 洗濯《せんたく》するよ。", vi: "Ừ. Mình sẽ xem kỹ dự báo rồi mới giặt." },
    ],
  },
  {
    id: "l12d5",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Hẹn đi ngắm hoa anh đào",
    scene: "Mùa xuân sắp đến, hai bạn hẹn nhau đi ngắm hoa ở công viên.",
    prepWordIds: ["l12v-hanami", "l12vb-saku", "l12v-haru"],
    lines: [
      { who: "student", jp: "桜《さくら》が 咲《さ》き始《はじ》めたね。週末《しゅうまつ》、花見《はなみ》に 行《い》かない？", vi: "Hoa anh đào bắt đầu nở rồi nhỉ. Cuối tuần đi ngắm hoa không?" },
      { who: "teacher", jp: "行《い》きたい！天気予報《てんきよほう》では 土曜日《どようび》は 晴《は》れでしょう。", vi: "Muốn đi lắm! Dự báo nói thứ Bảy chắc trời nắng." },
      { who: "student", jp: "晴《は》れたら、公園《こうえん》で 花見《はなみ》を しましょう。お弁当《べんとう》も 持《も》って 行《い》こう。", vi: "Nếu trời nắng, chúng ta ngắm hoa ở công viên nhé. Mang cả cơm hộp đi nữa." },
      { who: "teacher", jp: "春《はる》は 暖《あたた》かくて、気持ち《きもち》が いいね。私《わたし》も 春《はる》が 一番《いちばん》 好《す》き。", vi: "Mùa xuân ấm áp, dễ chịu nhỉ. Mình cũng thích mùa xuân nhất." },
      { who: "student", jp: "でも、夕方《ゆうがた》は 少《すこ》し 寒《さむ》く なりそうです。上着《うわぎ》を 持《も》って 行《い》こうね。", vi: "Nhưng chiều tối có vẻ sẽ hơi rét đấy. Mang theo áo khoác ngoài nhé." },
    ],
  },
  {
    id: "l12d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Chuẩn bị cho tuyết ở Kyoto tháng 1",
    scene: "Hai bạn xem tin tuyết ở Kyoto và chuẩn bị cho chuyến đi tháng 1.",
    prepWordIds: ["l12v-yuki", "l12v-hyoutenka", "l12vb-tsumoru"],
    lines: [
      { who: "student", jp: "ニュースで 見《み》たよ。京都《きょうと》は 雪《ゆき》が 積《つ》もっているって。最低気温《さいていきおん》は 氷点下《ひょうてんか》 一度《いちど》だよ。", vi: "Mình xem tin tức rồi. Ở Kyoto tuyết đang đọng đấy. Nhiệt độ thấp nhất là âm 1 độ." },
      { who: "teacher", jp: "寒《さむ》そうだね。でも、雪《ゆき》の 京都《きょうと》は きれいでしょう。", vi: "Nghe rét nhỉ. Nhưng Kyoto có tuyết chắc đẹp lắm." },
      { who: "student", jp: "雪道《ゆきみち》で 滑《すべ》るかもしれません。長靴《ながぐつ》を はいて 行《い》こう。", vi: "Có thể trượt chân trên đường tuyết. Đi ủng vào nhé." },
      { who: "teacher", jp: "コートと マフラーと 手袋《てぶくろ》も 忘《わす》れないでね。風《かぜ》も 強《つよ》いでしょう。", vi: "Đừng quên áo khoác, khăn quàng và găng tay nhé. Gió chắc cũng mạnh." },
      { who: "student", jp: "うん、全部《ぜんぶ》 荷物《にもつ》に 入《い》れたよ。冬《ふゆ》の 旅行《りょこう》も 楽《たの》しみだね。", vi: "Ừ, mình cho hết vào hành lý rồi. Chuyến đi mùa đông cũng đáng mong chờ nhỉ." },
    ],
  },
];

export const L12_LISTENING: ListeningItem[] = [
  { id: "l12l1", title: "Nghe 1 · Bản tin dự báo buổi sáng", jp: "今日《きょう》の 最高気温《さいこうきおん》は 十二度《じゅうにど》です。午後《ごご》から 雨《あめ》が 降《ふ》るでしょう。降水確率《こうすいかくりつ》は 八十《はちじゅう》パーセントです。", vi: "Nhiệt độ cao nhất hôm nay là 12 độ. Từ buổi chiều chắc trời sẽ mưa. Xác suất mưa là 80%.", question: "Buổi chiều hôm nay thời tiết thế nào?", options: ["Trời quang đãng", "Chắc sẽ mưa", "Có tuyết"], answer: 1, explain: "午後から雨が降るでしょう — từ chiều chắc sẽ mưa, xác suất 80%." },
  { id: "l12l2", title: "Nghe 2 · Trời bắt đầu nhiều mây", jp: "空《そら》が 曇《くも》ってきました。風《かぜ》も 強《つよ》く なってきました。雨《あめ》が 降《ふ》りそうです。", vi: "Trời bắt đầu nhiều mây. Gió cũng bắt đầu mạnh. Trông như sắp mưa.", question: "Người nói đoán điều gì sắp xảy ra?", options: ["Sắp nắng lên", "Sắp mưa", "Sắp có tuyết"], answer: 1, explain: "雨が降りそうです — trông như sắp mưa (mẫu 〜そうです của bài)." },
  { id: "l12l3", title: "Nghe 3 · Mùa yêu thích", jp: "私《わたし》は 一年《いちねん》で 秋《あき》が 一番《いちばん》 好《す》きです。涼《すず》しくて、紅葉《こうよう》が きれいですから。", vi: "Tôi thích mùa thu nhất trong năm. Vì mát mẻ và lá đỏ đẹp.", question: "Người nói thích mùa nào nhất?", options: ["Mùa xuân", "Mùa thu", "Mùa đông"], answer: 1, explain: "一年で秋が一番好きです — thích mùa thu nhất." },
  { id: "l12l4", title: "Nghe 4 · Tin tuyết ở Kyoto", jp: "京都《きょうと》では 雪《ゆき》が 積《つ》もりました。最低気温《さいていきおん》は 氷点下《ひょうてんか》 一度《いちど》です。道《みち》で 滑《すべ》らないでください。", vi: "Ở Kyoto tuyết đã đọng. Nhiệt độ thấp nhất là âm 1 độ. Đừng để trượt chân trên đường.", question: "Nhiệt độ thấp nhất ở Kyoto là bao nhiêu?", options: ["1 độ", "Âm 1 độ", "12 độ"], answer: 1, explain: "最低気温は氷点下一度です — nhiệt độ thấp nhất là âm 1 độ." },
  { id: "l12l5", title: "Nghe 5 · Mùa mưa", jp: "六月《ろくがつ》は 梅雨《つゆ》です。雨《あめ》が 多《おお》くて、蒸《む》し暑《あつ》いです。洗濯物《せんたくもの》が 乾《かわ》きません。", vi: "Tháng 6 là mùa mưa. Mưa nhiều và oi bức. Đồ giặt không khô.", question: "Vào mùa mưa, đồ giặt thế nào?", options: ["Khô rất nhanh", "Không khô", "Bị tuyết phủ"], answer: 1, explain: "洗濯物が乾きません — đồ giặt không khô." },
  { id: "l12l6", title: "Nghe 6 · Hẹn ngắm hoa", jp: "桜《さくら》が 咲《さ》きました。晴《は》れたら、土曜日《どようび》に 花見《はなみ》に 行《い》きます。", vi: "Hoa anh đào đã nở. Nếu trời nắng, thứ Bảy sẽ đi ngắm hoa.", question: "Kế hoạch ngắm hoa phụ thuộc vào điều gì?", options: ["Nếu trời nắng", "Nếu có tuyết", "Nếu hết mưa bão"], answer: 0, explain: "晴れたら — nếu trời nắng (mẫu 〜たら của bài)." },
  { id: "l12l7", title: "Nghe 7 · So sánh hai thành phố", jp: "東京《とうきょう》より 京都《きょうと》の 方《ほう》が 寒《さむ》いです。一月《いちがつ》は 京都《きょうと》の 方《ほう》が 雪《ゆき》も 多《おお》いです。", vi: "Kyoto rét hơn Tokyo. Tháng 1 Kyoto cũng nhiều tuyết hơn.", question: "Tháng 1, nơi nào rét hơn?", options: ["Tokyo", "Kyoto", "Như nhau"], answer: 1, explain: "東京より京都の方が寒いです — Kyoto rét hơn Tokyo (mẫu 〜より〜の方が)." },
  { id: "l12l8", title: "Nghe 8 · Mùa hè ở biển", jp: "夏《なつ》は 暑《あつ》すぎますが、海《うみ》で 泳《およ》げます。花火《はなび》も 見《み》られます。私《わたし》は 夏祭《なつまつ》りで 浴衣《ゆかた》を 着《き》ます。", vi: "Mùa hè nóng quá nhưng bơi được ở biển. Cũng xem được pháo hoa. Tôi mặc yukata ở lễ hội mùa hè.", question: "Vào mùa hè, người nói làm gì ở lễ hội?", options: ["Trượt tuyết", "Mặc yukata", "Ngắm lá đỏ"], answer: 1, explain: "夏祭りで浴衣を着ます — mặc yukata ở lễ hội mùa hè." },
];

export const L12_READING: ReadingData = {
  title: "Bốn mùa ở Nhật và chuyến đi tháng 1 của Linh",
  paragraphs: [
    "日本《にほん》には 春《はる》・夏《なつ》・秋《あき》・冬《ふゆ》の 四《よっ》つの 季節《きせつ》が あります。春《はる》は 暖《あたた》かくて、桜《さくら》が 咲《さ》きます。多《おお》くの 人《ひと》が 公園《こうえん》で 花見《はなみ》を します。夏《なつ》は 暑《あつ》くて、六月《ろくがつ》は 梅雨《つゆ》で 雨《あめ》が 多《おお》いです。でも、海《うみ》で 泳《およ》いだり、花火《はなび》を 見《み》たり できます。",
    "秋《あき》は 涼《すず》しくて、紅葉《こうよう》が きれいです。冬《ふゆ》は 寒《さむ》くて、北《きた》の 方《ほう》では 雪《ゆき》が たくさん 積《つ》もります。私《わたし》は 一年《いちねん》で 春《はる》が 一番《いちばん》 好《す》きですが、冬《ふゆ》の 雪景色《ゆきげしき》も 見《み》たいです。",
    "来月《らいげつ》 一月《いちがつ》、私《わたし》は 京都《きょうと》へ 行《い》きます。天気予報《てんきよほう》では、京都《きょうと》の 最低気温《さいていきおん》は 氷点下《ひょうてんか》 一度《いちど》でしょう。寒《さむ》すぎますから、コートと マフラーと 手袋《てぶくろ》を 買《か》いました。雪《ゆき》が 積《つ》もったら、長靴《ながぐつ》を はいて 出《で》かけます。",
  ],
  questions: [
    { q: "春《はる》は どんな 季節《きせつ》ですか。", options: ["寒《さむ》くて、雪《ゆき》が 積《つ》もります", "暖《あたた》かくて、桜《さくら》が 咲《さ》きます", "蒸《む》し暑《あつ》くて、雨《あめ》が 多《おお》いです"], answer: 1, explain: "Đoạn 1: 春は暖かくて、桜が咲きます — mùa xuân ấm áp, hoa anh đào nở." },
    { q: "リンさんが 一番《いちばん》 好《す》きな 季節《きせつ》は 何《なん》ですか。", options: ["夏《なつ》", "秋《あき》", "春《はる》"], answer: 2, explain: "Đoạn 2: 一年で春が一番好きです — thích mùa xuân nhất." },
    { q: "一月《いちがつ》の 京都《きょうと》の 最低気温《さいていきおん》は 何度《なんど》でしょう。", options: ["十二度《じゅうにど》", "氷点下《ひょうてんか》 一度《いちど》", "八度《はちど》"], answer: 1, explain: "Đoạn 3: 最低気温は氷点下一度でしょう — nhiệt độ thấp nhất chắc là âm 1 độ." },
  ],
};

export const L12_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「梅雨」の意味は？", options: ["mùa tuyết", "mùa mưa", "mùa hoa nở", "mùa lễ hội"], answer: 1, explain: "梅雨 (つゆ) = mùa mưa ở Nhật, khoảng tháng 6–7." },
  { type: "Điền vào câu", q: "空《そら》が 曇《くも》ってきました。雨《あめ》が 降《ふ》り ＿＿。", options: ["でしょう", "そうです", "たいです", "すぎます"], answer: 1, explain: "Nhìn trời đoán sắp mưa: 雨が降りそうです (mẫu 〜そうです của bài)." },
  { type: "Chọn kanji theo cách đọc", q: "「ゆき」はどれですか。", options: ["雨", "雪", "曇", "風"], answer: 1, explain: "ゆき = 雪 = tuyết. 雨 là あめ (mưa)." },
  { type: "Điền vào câu", q: "東京《とうきょう》 ＿＿ 京都《きょうと》の 方《ほう》が 寒《さむ》いです。", options: ["より", "から", "まで", "しか"], answer: 0, explain: "So sánh: AよりBの方が〜 — Kyoto rét hơn Tokyo." },
  { type: "Chọn nghĩa", q: "「氷点下」の意味は？", options: ["trên 0 độ", "đúng 0 độ", "dưới 0 độ", "nhiệt độ cao nhất"], answer: 2, explain: "氷点下 (ひょうてんか) = dưới điểm đóng băng, tức âm độ." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng với mẫu 〜たら？", options: ["晴れるたら花見に行きます", "晴れたら花見に行きます", "晴れてたら花見に行きます", "晴れたらら花見に行きます"], answer: 1, explain: "〜たら = thể た + ら: 晴れる → 晴れた → 晴れたら." },
  { type: "Điền vào câu", q: "三月《さんがつ》に なると、暖《あたた》かく ＿＿。", options: ["なります", "そうです", "たいです", "でしょう"], answer: 0, explain: "Trở nên ấm: 暖かくなります (mẫu 〜くなります của bài)." },
  { type: "Chọn nghĩa", q: "「紅葉」の意味は？", options: ["hoa anh đào", "lá đỏ mùa thu", "pháo hoa", "tuyết đầu mùa"], answer: 1, explain: "紅葉 (こうよう) = lá đỏ mùa thu." },
  { type: "Điền vào câu", q: "今日《きょう》は 暑《あつ》 ＿＿ から、エアコンを つけます。", options: ["すぎます", "そうです", "なります", "たら"], answer: 0, explain: "Nóng quá: 暑すぎます (mẫu 〜すぎます, ôn Bài 5)." },
  { type: "Chọn kanji theo cách đọc", q: "「かぜ」が「gió」の意味になるのはどれですか。", options: ["風邪", "風", "雪", "曇"], answer: 1, explain: "Gió viết là 風 một mình. 風邪 là 'cảm lạnh' (Bài 7) — lỗi thường gặp của bài." },
];

export const LESSON12: LessonContent = {
  id: "l12",
  no: 12,
  jpKicker: "天気《てんき》と四季《しき》",
  titleVi: "Thời tiết & Bốn mùa",
  headerBlurb:
    "Bài 12 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–11 để ôn lại (ôn xoắn ốc) — Bài 11 cho 〜でしょう và 〜かもしれません của dự báo, Bài 6 cho so sánh và mua đồ mùa đông, Bài 8 cho 〜たら đặt kế hoạch theo thời tiết. Bài này gắn trực tiếp với chuyến đi Nhật tháng 1: rét âm độ, tuyết đọng và đường trơn ở Kyoto.",
  vocabSub:
    "50 từ lõi theo 5 nhóm: hiện tượng thời tiết, bốn mùa & thời điểm trong năm, nhiệt độ & cảm nhận, trang phục & đồ dùng theo mùa, hoạt động theo mùa & dự báo. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ. Trọng tâm là cặp 降る (mưa / tuyết rơi, đọc ふる) khác 降りる (xuống tàu) của Bài 3, và 積もる chỉ dùng cho tuyết.",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là xem được dự báo, so sánh được các mùa, đặt được kế hoạch theo thời tiết và chuẩn bị được cho cái rét tháng 1.",
  numbersTitle: "Nhiệt độ – xác suất mưa – các tháng trong năm",
  numbersSub:
    "Đọc nhiệt độ bằng 〜度 và 氷点下 cho độ âm, đọc xác suất mưa bằng 〜パーセント, và nối các tháng với mùa tương ứng.",
  numberTables: [
    {
      title: "Nhiệt độ của bài (〜度)",
      rows: [
        { label: "âm 1 độ (Kyoto tháng 1)", jp: "氷点下一度", reading: "ひょうてんかいちど" },
        { label: "0 độ", jp: "零度", reading: "れいど" },
        { label: "5 độ", jp: "五度", reading: "ごど" },
        { label: "8 độ (hôm nay, có mưa)", jp: "八度", reading: "はちど" },
        { label: "12 độ (cao nhất ngày mai)", jp: "十二度", reading: "じゅうにど" },
        { label: "20 độ (mùa xuân)", jp: "二十度", reading: "にじゅうど" },
        { label: "30 độ (mùa hè)", jp: "三十度", reading: "さんじゅうど" },
        { label: "sốt 38,5 độ (ôn Bài 7)", jp: "三十八度五分", reading: "さんじゅうはちどごぶ" },
      ],
    },
    {
      title: "Xác suất mưa (降水確率)",
      rows: [
        { label: "0% — chắc chắn nắng", jp: "零パーセント", reading: "れいパーセント" },
        { label: "30%", jp: "三十パーセント", reading: "さんじゅうパーセント" },
        { label: "50%", jp: "五十パーセント", reading: "ごじゅうパーセント" },
        { label: "80% (hôm nay)", jp: "八十パーセント", reading: "はちじゅうパーセント" },
        { label: "100% — chắc chắn mưa", jp: "百パーセント", reading: "ひゃくパーセント" },
      ],
    },
    {
      title: "Tháng & mùa",
      rows: [
        { label: "tháng 1 — mùa đông, お正月", jp: "一月・冬", reading: "いちがつ・ふゆ" },
        { label: "tháng 4 — mùa xuân, 桜", jp: "四月・春", reading: "しがつ・はる" },
        { label: "tháng 6 — 梅雨", jp: "六月・梅雨", reading: "ろくがつ・つゆ" },
        { label: "tháng 8 — mùa hè, 花火", jp: "八月・夏", reading: "はちがつ・なつ" },
        { label: "tháng 11 — mùa thu, 紅葉", jp: "十一月・秋", reading: "じゅういちがつ・あき" },
      ],
    },
  ],
  cando: L12_CANDO,
  vocabGroups: L12_VOCAB_GROUPS,
  verbs: L12_VERBS,
  kanji: L12_KANJI,
  grammar: L12_GRAMMAR,
  mistakes: L12_MISTAKES,
  dialogues: L12_DIALOGUES,
  listening: L12_LISTENING,
  reading: L12_READING,
  quiz: L12_QUIZ,
  allWords: buildAllWords(L12_VOCAB_GROUPS, L12_VERBS),
};

/* ================= BÀI 13 · ルール (QUY ĐỊNH & NỘI QUY) =================
   Theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ, kanji chỉ lấy từ
   từ vựng của bài, ngữ pháp nào cũng xuất hiện thật trong hội thoại, ôn xoắn ốc
   Bài 1–12 (Bài 8 なければなりません・てはいけません・までに được học sâu lại ở
   đúng bài chuyên đề, Bài 3 てもいいですか xin phép, Bài 10 〜場合は xử lý vi phạm).
   Số liệu nhất quán cả bài: ký túc xá — 門限 23:00, 消灯 24:00; thư viện trường —
   mượn sách tối đa 2 tuần, quá hạn phải báo; trường — nộp bài tập trước thứ Sáu,
   thi muộn không được vào phòng sau 10 phút. */

export const L13_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l13-chung",
    title: "Nội quy & quy tắc chung",
    items: [
      { id: "l13v-kisoku", jp: "規則", reading: "きそく", vi: "quy tắc / nội quy (văn bản)", ex: "規則《きそく》を 守《まも》ります。", exVi: "Tôi tuân thủ nội quy." },
      { id: "l13v-rule", jp: "ルール", reading: "ルール", vi: "luật / quy định (cách nói thường ngày)", ex: "ルールを 破《やぶ》ってはいけません。", exVi: "Không được phá vỡ quy định." },
      { id: "l13v-kinshi", jp: "禁止", reading: "きんし", vi: "việc cấm / bị cấm", ex: "ここは 撮影《さつえい》禁止《きんし》です。", exVi: "Ở đây cấm chụp ảnh." },
      { id: "l13v-chuui", jp: "注意", reading: "ちゅうい", vi: "chú ý / sự cảnh báo", ex: "先生《せんせい》に 注意《ちゅうい》されました。", exVi: "Tôi bị cô giáo nhắc nhở." },
      { id: "l13v-kiken", jp: "危険", reading: "きけん", vi: "nguy hiểm", ex: "危険《きけん》ですから、入《はい》ってはいけません。", exVi: "Vì nguy hiểm nên không được vào." },
      { id: "l13v-manner", jp: "マナー", reading: "マナー", vi: "phép lịch sự / cách cư xử nơi công cộng", ex: "マナーを 守《まも》りましょう。", exVi: "Chúng ta hãy giữ phép lịch sự." },
      { id: "l13v-yakusoku", jp: "約束", reading: "やくそく", vi: "lời hứa / điều đã hẹn, đã cam kết", ex: "約束《やくそく》を 守《まも》ります。", exVi: "Tôi giữ lời hứa." },
      { id: "l13v-bakkin", jp: "罰金", reading: "ばっきん", vi: "tiền phạt", ex: "罰金《ばっきん》を 払《はら》わなければなりません。", exVi: "Phải nộp tiền phạt." },
      { id: "l13v-kibishii", jp: "厳しい", reading: "きびしい", vi: "nghiêm khắc / khắt khe", ex: "この 学校《がっこう》の 規則《きそく》は 厳《きび》しいです。", exVi: "Nội quy của trường này nghiêm khắc." },
      { id: "l13v-anzen", jp: "安全", reading: "あんぜん", vi: "an toàn", ex: "安全《あんぜん》の ために ルールを 守《まも》ります。", exVi: "Vì an toàn, tôi tuân thủ quy định." },
    ],
  },
  {
    id: "l13-truong",
    title: "Nội quy ở trường",
    items: [
      { id: "l13v-kousoku", jp: "校則", reading: "こうそく", vi: "nội quy trường học", ex: "校則《こうそく》を 読《よ》みました。", exVi: "Tôi đã đọc nội quy trường." },
      { id: "l13v-kesseki", jp: "欠席", reading: "けっせき", vi: "việc vắng mặt / nghỉ học", ex: "欠席《けっせき》の 届《とど》けを 出《だ》します。", exVi: "Tôi nộp đơn xin nghỉ học." },
      { id: "l13v-teishutsu", jp: "提出", reading: "ていしゅつ", vi: "việc nộp (bài, giấy tờ)", ex: "宿題《しゅくだい》の 提出《ていしゅつ》は 金曜日《きんようび》までです。", exVi: "Hạn nộp bài tập là trước thứ Sáu." },
      { id: "l13v-kigen", jp: "期限", reading: "きげん", vi: "thời hạn / hạn chót", ex: "期限《きげん》を 守《まも》らなければなりません。", exVi: "Phải giữ đúng thời hạn." },
      { id: "l13v-keitai", jp: "携帯電話", reading: "けいたいでんわ", vi: "điện thoại di động", ex: "授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。", exVi: "Trong giờ học không được dùng điện thoại." },
      { id: "l13v-shigo", jp: "私語", reading: "しご", vi: "nói chuyện riêng (trong giờ)", ex: "試験中《しけんちゅう》は 私語《しご》を してはいけません。", exVi: "Trong giờ thi không được nói chuyện riêng." },
      { id: "l13v-rouka", jp: "廊下", reading: "ろうか", vi: "hành lang", ex: "廊下《ろうか》を 走《はし》ってはいけません。", exVi: "Không được chạy ở hành lang." },
      { id: "l13v-toshoshitsu", jp: "図書室", reading: "としょしつ", vi: "phòng thư viện", ex: "図書室《としょしつ》では 静《しず》かに しなければなりません。", exVi: "Ở thư viện phải giữ yên tĩnh." },
      { id: "l13v-henkyaku", jp: "返却", reading: "へんきゃく", vi: "việc trả lại (sách mượn, đồ mượn)", ex: "本《ほん》の 返却《へんきゃく》は 二週間《にしゅうかん》までです。", exVi: "Hạn trả sách là trong 2 tuần." },
      { id: "l13v-satsuei", jp: "撮影", reading: "さつえい", vi: "việc quay phim / chụp ảnh (trang trọng)", ex: "博物館《はくぶつかん》は 撮影《さつえい》禁止《きんし》です。", exVi: "Bảo tàng cấm chụp ảnh." },
    ],
  },
  {
    id: "l13-ky-tuc",
    title: "Nội quy ký túc xá & nhà ở",
    items: [
      { id: "l13v-ryou", jp: "寮", reading: "りょう", vi: "ký túc xá", ex: "寮《りょう》の 規則《きそく》を 聞《き》きました。", exVi: "Tôi đã nghe nội quy ký túc xá." },
      { id: "l13v-mongen", jp: "門限", reading: "もんげん", vi: "giờ giới nghiêm (giờ phải về)", ex: "門限《もんげん》は 夜《よる》 十一時《じゅういちじ》です。", exVi: "Giờ giới nghiêm là 11 giờ đêm." },
      { id: "l13v-gaihaku", jp: "外泊", reading: "がいはく", vi: "việc ngủ ở ngoài qua đêm", ex: "外泊《がいはく》の 時《とき》は 届《とど》けを 出《だ》します。", exVi: "Khi ngủ ở ngoài, tôi nộp đơn báo." },
      { id: "l13v-shoutou", jp: "消灯", reading: "しょうとう", vi: "việc tắt đèn (giờ tắt đèn chung)", ex: "消灯《しょうとう》は 十二時《じゅうにじ》です。", exVi: "Giờ tắt đèn là 12 giờ đêm." },
      { id: "l13v-touban", jp: "当番", reading: "とうばん", vi: "phiên trực / người trực nhật", ex: "今日《きょう》は ゴミ出《だ》しの 当番《とうばん》です。", exVi: "Hôm nay tôi trực đổ rác." },
      { id: "l13v-bunbetsu", jp: "分別", reading: "ぶんべつ", vi: "việc phân loại (rác)", ex: "ゴミは 分別《ぶんべつ》しなければなりません。", exVi: "Rác phải được phân loại." },
      { id: "l13v-souon", jp: "騒音", reading: "そうおん", vi: "tiếng ồn", ex: "夜《よる》の 騒音《そうおん》に 注意《ちゅうい》します。", exVi: "Tôi chú ý tiếng ồn ban đêm." },
      { id: "l13v-kinjo", jp: "近所", reading: "きんじょ", vi: "hàng xóm / khu vực lân cận", ex: "近所《きんじょ》の 人《ひと》に 迷惑《めいわく》を かけてはいけません。", exVi: "Không được làm phiền hàng xóm." },
      { id: "l13v-meiwaku", jp: "迷惑", reading: "めいわく", vi: "sự phiền toái / làm phiền người khác", ex: "迷惑《めいわく》に なりますから、静《しず》かに します。", exVi: "Vì sẽ làm phiền nên tôi giữ yên tĩnh." },
      { id: "l13v-kyoudou", jp: "共同", reading: "きょうどう", vi: "chung / dùng chung", ex: "共同《きょうどう》の 台所《だいどころ》を 掃除《そうじ》します。", exVi: "Tôi dọn bếp dùng chung." },
    ],
  },
  {
    id: "l13-cong-cong",
    title: "Quy định nơi công cộng & giao thông",
    items: [
      { id: "l13v-kinen", jp: "禁煙", reading: "きんえん", vi: "cấm hút thuốc", ex: "駅《えき》は 禁煙《きんえん》です。", exVi: "Nhà ga cấm hút thuốc." },
      { id: "l13v-kitsuenjo", jp: "喫煙所", reading: "きつえんじょ", vi: "khu vực được hút thuốc", ex: "喫煙所《きつえんじょ》は 外《そと》に あります。", exVi: "Khu hút thuốc ở bên ngoài." },
      { id: "l13v-chuusha", jp: "駐車禁止", reading: "ちゅうしゃきんし", vi: "cấm đỗ xe", ex: "ここは 駐車禁止《ちゅうしゃきんし》です。", exVi: "Ở đây cấm đỗ xe." },
      { id: "l13v-yuusenseki", jp: "優先席", reading: "ゆうせんせき", vi: "ghế ưu tiên (cho người già, người khuyết tật…)", ex: "優先席《ゆうせんせき》では 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。", exVi: "Ở ghế ưu tiên không được dùng điện thoại." },
      { id: "l13v-mannermode", jp: "マナーモード", reading: "マナーモード", vi: "chế độ im lặng (điện thoại)", ex: "電車《でんしゃ》では マナーモードに します。", exVi: "Trên tàu tôi để điện thoại ở chế độ im lặng." },
      { id: "l13v-oudanhodou", jp: "横断歩道", reading: "おうだんほどう", vi: "vạch sang đường cho người đi bộ", ex: "横断歩道《おうだんほどう》を 渡《わた》ります。", exVi: "Tôi sang đường ở vạch dành cho người đi bộ." },
      { id: "l13v-warikomi", jp: "割り込み", reading: "わりこみ", vi: "việc chen ngang hàng", ex: "割《わ》り込《こ》みを してはいけません。", exVi: "Không được chen ngang hàng." },
      { id: "l13v-retsu", jp: "列", reading: "れつ", vi: "hàng (người xếp hàng)", ex: "列《れつ》に 並《なら》びます。", exVi: "Tôi xếp vào hàng." },
      { id: "l13v-tachiiri", jp: "立入禁止", reading: "たちいりきんし", vi: "cấm vào / khu vực cấm", ex: "あそこは 立入禁止《たちいりきんし》です。", exVi: "Đằng kia là khu vực cấm vào." },
      { id: "l13v-hyoujiki", jp: "標識", reading: "ひょうしき", vi: "biển báo / ký hiệu hướng dẫn", ex: "標識《ひょうしき》を 見《み》てください。", exVi: "Hãy xem biển báo." },
    ],
  },
  {
    id: "l13-xin-phep",
    title: "Xin phép & khi vi phạm",
    items: [
      { id: "l13v-kyoka", jp: "許可", reading: "きょか", vi: "sự cho phép / giấy phép", ex: "許可《きょか》を もらってから 入《はい》ります。", exVi: "Nhận được sự cho phép rồi mới vào." },
      { id: "l13v-todoke", jp: "届け", reading: "とどけ", vi: "đơn báo / tờ trình (nộp cho trường, cơ quan)", ex: "欠席《けっせき》の 届《とど》けを 出《だ》します。", exVi: "Tôi nộp đơn báo nghỉ học." },
      { id: "l13v-riyuu", jp: "理由", reading: "りゆう", vi: "lý do", ex: "理由《りゆう》を 説明《せつめい》します。", exVi: "Tôi giải thích lý do." },
      { id: "l13v-setsumei", jp: "説明", reading: "せつめい", vi: "việc giải thích / thuyết minh", ex: "規則《きそく》の 説明《せつめい》を 聞《き》きました。", exVi: "Tôi đã nghe giải thích về nội quy." },
      { id: "l13v-tokubetsu", jp: "特別", reading: "とくべつ", vi: "đặc biệt", ex: "特別《とくべつ》な 理由《りゆう》が あります。", exVi: "Có lý do đặc biệt." },
      { id: "l13v-reigai", jp: "例外", reading: "れいがい", vi: "ngoại lệ", ex: "例外《れいがい》は ありません。", exVi: "Không có ngoại lệ." },
      { id: "l13v-ihan", jp: "違反", reading: "いはん", vi: "việc vi phạm", ex: "規則《きそく》違反《いはん》です。", exVi: "Đó là vi phạm nội quy." },
      { id: "l13v-shuuryou", jp: "終了", reading: "しゅうりょう", vi: "việc kết thúc (trang trọng)", ex: "受付《うけつけ》は 五時《ごじ》で 終了《しゅうりょう》します。", exVi: "Quầy tiếp nhận kết thúc lúc 5 giờ." },
      { id: "l13v-jiyuu", jp: "自由", reading: "じゆう", vi: "tự do", ex: "自由《じゆう》ですが、マナーは 守《まも》ります。", exVi: "Được tự do nhưng vẫn giữ phép lịch sự." },
      { id: "l13v-sekinin", jp: "責任", reading: "せきにん", vi: "trách nhiệm", ex: "自分《じぶん》の 行動《こうどう》に 責任《せきにん》が あります。", exVi: "Tôi có trách nhiệm với hành động của mình." },
    ],
  },
];

export const L13_VERBS: VerbItem[] = [
  { id: "l13vb-mamoru", jp: "守る", reading: "まもる", group: "I", particle: "[Quy định / lời hứa] を 守る", structure: "[規則《きそく》・約束《やくそく》] を 守ります", masu: "守ります", te: "守って", usage: "Tuân thủ / giữ đúng: thứ được giữ đi với を — 規則を守ります, 約束を守ります, 期限を守ります. Đây là động từ trung tâm của mọi nội quy. Đối nghĩa là 破る (phá vỡ). Nhóm I đuôi る: まもる → まもって.", vi: "tuân thủ / giữ đúng", ex: "規則《きそく》を 守《まも》ります。", exVi: "Tôi tuân thủ nội quy." },
  { id: "l13vb-yaburu", jp: "破る", reading: "やぶる", group: "I", particle: "[Quy định / lời hứa] を 破る", structure: "[ルール] を 破ります", masu: "破ります", te: "破って", usage: "Phá vỡ quy định / lời hứa: ルールを破る, 約束を破る. Nghĩa gốc là 'xé rách' (紙を破る) — cùng một động từ, hai ngữ cảnh. Nhóm I đuôi る: やぶる → やぶって.", vi: "phá vỡ / vi phạm (quy định)", ex: "ルールを 破《やぶ》ってはいけません。", exVi: "Không được phá vỡ quy định." },
  { id: "l13vb-suteru", jp: "捨てる", reading: "すてる", group: "II", particle: "[Rác] を [Nơi] に・へ 捨てる", structure: "[ゴミ] を [ゴミ箱《ばこ》に] 捨てます", masu: "捨てます", te: "捨てて", usage: "Vứt / bỏ: thứ vứt đi với を, thùng / nơi vứt đi với に — ゴミをゴミ箱に捨てます. Vứt sai chỗ là ポイ捨て (vứt rác bừa bãi) — bị cấm ở khắp Nhật. Nhóm II bỏ る: すてる → すてて.", vi: "vứt / bỏ (rác)", ex: "ゴミは 分別《ぶんべつ》して 捨《す》てます。", exVi: "Rác thì phân loại rồi mới vứt." },
  { id: "l13vb-narabu", jp: "並ぶ", reading: "ならぶ", group: "I", particle: "[Hàng] に 並ぶ", structure: "[列《れつ》] に 並びます", masu: "並びます", te: "並んで", usage: "Xếp hàng: hàng / vị trí xếp đi với に — 列に並びます. Người Nhật xếp hàng ở ga, ở quầy tính tiền, ở thang máy; chen hàng (割り込み) bị xem là vi phạm マナー nặng. Nhóm I đuôi ぶ: ならぶ → ならんで.", vi: "xếp hàng", ex: "列《れつ》に 並《なら》んでください。", exVi: "Hãy xếp vào hàng." },
  { id: "l13vb-sawaru", jp: "触る", reading: "さわる", group: "I", particle: "[Vật] に・を 触る", structure: "[展示品《てんじひん》] に 触ります", masu: "触ります", te: "触って", usage: "Sờ / chạm vào vật: vật được chạm đi với に (thường gặp) — 触らないでください (đừng chạm vào) là câu biển báo kinh điển ở bảo tàng. Nhóm I đuôi る: さわる → さわって.", vi: "sờ / chạm vào", ex: "展示品《てんじひん》に 触《さわ》ってはいけません。", exVi: "Không được chạm vào hiện vật trưng bày." },
  { id: "l13vb-sawagu", jp: "騒ぐ", reading: "さわぐ", group: "I", particle: "[Nơi] で 騒ぐ", structure: "[寮《りょう》] で 騒ぎます", masu: "騒ぎます", te: "騒いで", usage: "Làm ồn / huyên náo: nơi làm ồn đi với で — 夜、寮で騒いではいけません. Danh từ anh em là 騒音 (tiếng ồn). Nhóm I đuôi ぐ: さわぐ → さわいで.", vi: "làm ồn / huyên náo", ex: "夜《よる》は 騒《さわ》がないでください。", exVi: "Ban đêm đừng làm ồn nhé." },
  { id: "l13vb-suu", jp: "吸う", reading: "すう", group: "I", particle: "[Thuốc lá] を 吸う", structure: "[たばこ] を [喫煙所《きつえんじょ》で] 吸います", masu: "吸います", te: "吸って", usage: "Hút (thuốc lá): thuốc đi với を — たばこを吸います. Chỉ được hút ở 喫煙所; ngoài ra là 禁煙. Nghĩa gốc rộng hơn là 'hít vào' (空気を吸う). Nhóm I đuôi う: すう → すって.", vi: "hút (thuốc lá)", ex: "たばこは 喫煙所《きつえんじょ》で 吸《す》います。", exVi: "Thuốc lá thì hút ở khu vực hút thuốc." },
  { id: "l13vb-tomeru", jp: "止める", reading: "とめる", group: "II", particle: "[Xe] を [Nơi] に 止める", structure: "[自転車《じてんしゃ》] を [駐輪場《ちゅうりんじょう》に] 止めます", masu: "止めます", te: "止めて", usage: "Đỗ / dừng (xe): xe đi với を, nơi đỗ đi với に — 自転車を駐輪場に止めます. Đỗ sai chỗ là 駐車禁止違反. Phân biệt với 止まる (tự dừng — Bài 3). Nhóm II bỏ る: とめる → とめて.", vi: "đỗ / dừng (xe)", ex: "自転車《じてんしゃ》は 駐輪場《ちゅうりんじょう》に 止《と》めます。", exVi: "Xe đạp thì đỗ ở bãi để xe đạp." },
  { id: "l13vb-ayamaru", jp: "謝る", reading: "あやまる", group: "I", particle: "[Người] に 謝る", structure: "[先生《せんせい》] に 謝ります", masu: "謝ります", te: "謝って", usage: "Xin lỗi (trang trọng, khi vi phạm / gây phiền): người được xin lỗi đi với に — 先生に謝ります, 近所の人に謝ります. Khác すみません (Bài 1: câu cửa miệng) — 謝る là hành động xin lỗi thật sự sau khi làm sai. Nhóm I đuôi る: あやまる → あやまって.", vi: "xin lỗi (khi làm sai)", ex: "遅刻《ちこく》して、先生《せんせい》に 謝《あやま》りました。", exVi: "Vì đi muộn, tôi đã xin lỗi cô giáo." },
  { id: "l13vb-yurusu", jp: "許す", reading: "ゆるす", group: "I", particle: "[Người / việc] を 許す", structure: "[遅刻《ちこく》] を 許します", masu: "許します", te: "許して", usage: "Cho phép / tha thứ: 許可 (sự cho phép) là danh từ anh em. Câu cửa miệng khi được đặc cách: 今回だけ許します (chỉ lần này thôi đấy). Nhóm I đuôi す: ゆるす → ゆるして.", vi: "cho phép / tha thứ", ex: "今回《こんかい》だけ 許《ゆる》します。", exVi: "Chỉ lần này thôi, tôi cho qua." },
];

export const L13_KANJI: KanjiItem[] = [
  { char: "規", on: "キ", kun: "—", vi: "quy / thước", compounds: [ { jp: "規則", reading: "きそく", vi: "quy tắc", inLesson: true } ]},
  { char: "則", on: "ソク", kun: "—", vi: "tắc / luật", compounds: [ { jp: "規則", reading: "きそく", vi: "quy tắc", inLesson: true }, { jp: "校則", reading: "こうそく", vi: "nội quy trường", inLesson: true } ]},
  { char: "禁", on: "キン", kun: "—", vi: "cấm", compounds: [ { jp: "禁止", reading: "きんし", vi: "cấm", inLesson: true }, { jp: "禁煙", reading: "きんえん", vi: "cấm hút thuốc", inLesson: true } ]},
  { char: "止", on: "シ", kun: "と・まる", vi: "dừng", compounds: [ { jp: "禁止", reading: "きんし", vi: "cấm", inLesson: true }, { jp: "止める", reading: "とめる", vi: "đỗ / dừng xe", inLesson: true } ]},
  { char: "注", on: "チュウ", kun: "そそ・ぐ", vi: "chú / rót", compounds: [ { jp: "注意", reading: "ちゅうい", vi: "chú ý / cảnh báo", inLesson: true }, { jp: "注文", reading: "ちゅうもん", vi: "gọi món (Bài 5)", inLesson: true } ]},
  { char: "意", on: "イ", kun: "—", vi: "ý", compounds: [ { jp: "注意", reading: "ちゅうい", vi: "chú ý", inLesson: true }, { jp: "意見", reading: "いけん", vi: "ý kiến (Bài 15)", inLesson: false } ]},
  { char: "危", on: "キ", kun: "あぶ・ない", vi: "nguy", compounds: [ { jp: "危険", reading: "きけん", vi: "nguy hiểm", inLesson: true } ]},
  { char: "険", on: "ケン", kun: "けわ・しい", vi: "hiểm / dốc", compounds: [ { jp: "危険", reading: "きけん", vi: "nguy hiểm", inLesson: true }, { jp: "保険", reading: "ほけん", vi: "bảo hiểm (Bài 7)", inLesson: true } ]},
  { char: "守", on: "シュ", kun: "まも・る", vi: "giữ / tuân thủ", compounds: [ { jp: "守る", reading: "まもる", vi: "tuân thủ", inLesson: true } ]},
  { char: "破", on: "ハ", kun: "やぶ・る", vi: "phá", compounds: [ { jp: "破る", reading: "やぶる", vi: "phá vỡ", inLesson: true } ]},
  { char: "欠", on: "ケツ", kun: "か・ける", vi: "thiếu / vắng", compounds: [ { jp: "欠席", reading: "けっせき", vi: "vắng mặt", inLesson: true } ]},
  { char: "席", on: "セキ", kun: "—", vi: "ghế / chỗ ngồi", compounds: [ { jp: "欠席", reading: "けっせき", vi: "vắng mặt", inLesson: true }, { jp: "優先席", reading: "ゆうせんせき", vi: "ghế ưu tiên", inLesson: true } ]},
  { char: "提", on: "テイ", kun: "—", vi: "đề / nộp (trong 提出)", compounds: [ { jp: "提出", reading: "ていしゅつ", vi: "việc nộp", inLesson: true } ]},
  { char: "限", on: "ゲン", kun: "かぎ・る", vi: "hạn / giới hạn", compounds: [ { jp: "期限", reading: "きげん", vi: "thời hạn", inLesson: true }, { jp: "門限", reading: "もんげん", vi: "giờ giới nghiêm", inLesson: true }, { jp: "限度額", reading: "げんどがく", vi: "hạn mức (Bài 10)", inLesson: true } ]},
  { char: "寮", on: "リョウ", kun: "—", vi: "ký túc xá", compounds: [ { jp: "寮", reading: "りょう", vi: "ký túc xá", inLesson: true } ]},
  { char: "騒", on: "ソウ", kun: "さわ・ぐ", vi: "ồn ào", compounds: [ { jp: "騒音", reading: "そうおん", vi: "tiếng ồn", inLesson: true }, { jp: "騒ぐ", reading: "さわぐ", vi: "làm ồn", inLesson: true } ]},
  { char: "音", on: "オン", kun: "おと", vi: "âm thanh", compounds: [ { jp: "騒音", reading: "そうおん", vi: "tiếng ồn", inLesson: true } ]},
  { char: "許", on: "キョ", kun: "ゆる・す", vi: "cho phép", compounds: [ { jp: "許可", reading: "きょか", vi: "sự cho phép", inLesson: true }, { jp: "許す", reading: "ゆるす", vi: "cho phép / tha thứ", inLesson: true } ]},
];

export const L13_CANDO: { jp: string; vi: string }[] = [
  { jp: "標識《ひょうしき》を 見《み》て、禁止《きんし》が 分《わ》かります。", vi: "Đọc được biển báo cấm: 禁煙, 駐車禁止, 立入禁止, 撮影禁止 và biết phải làm gì." },
  { jp: "校則《こうそく》と 寮《りょう》の 規則《きそく》が 説明《せつめい》できます。", vi: "Nói lại được nội quy trường và ký túc xá: hạn nộp bài, giờ giới nghiêm, giờ tắt đèn, phân loại rác." },
  { jp: "許可《きょか》を もらったり、届《とど》けを 出《だ》したり できます。", vi: "Xin phép và nộp đơn báo được: nghỉ học, ngủ ngoài, vào khu vực hạn chế." },
  { jp: "注意《ちゅうい》された 時《とき》、謝《あやま》って 理由《りゆう》が 言《い》えます。", vi: "Khi bị nhắc nhở, biết xin lỗi đúng cách và trình bày lý do." },
  { jp: "〜てはいけません と 〜なければなりません で ルールが 言《い》えます。", vi: "Diễn đạt được điều cấm và điều bắt buộc bằng hai mẫu lõi của bài, phân biệt được với 〜ないでください." },
];

export const L13_GRAMMAR: GrammarItem[] = [
  {
    id: "l13g-teha",
    title: "Cấm: 〜てはいけません (học sâu)",
    formula: "Động từ thể て + は いけません",
    useVi: "Ôn từ Bài 8, nay là mẫu trung tâm: đây là CẤM theo quy định, mạnh và khách quan — 授業中は携帯を使ってはいけません. Trên biển báo thường rút gọn thành 〜禁止 / 〜てはいけない. Hỏi lại để xác nhận: 〜てはいけませんか (có phải là không được ~ không ạ?).",
    examples: [
      { jp: "図書室《としょしつ》で 話《はな》してはいけません。", vi: "Ở thư viện không được nói chuyện." },
      { jp: "廊下《ろうか》を 走《はし》ってはいけません。", vi: "Không được chạy ở hành lang." },
      { jp: "ここに 自転車《じてんしゃ》を 止《と》めてはいけません。", vi: "Không được đỗ xe đạp ở đây." },
    ],
    dialogueJp: "試験中《しけんちゅう》は 辞書《じしょ》を 見《み》てはいけません。",
    dialogueVi: "Trong giờ thi không được xem từ điển. (Hội thoại 2)",
  },
  {
    id: "l13g-nakereba",
    title: "Bắt buộc: 〜なければなりません (học sâu)",
    formula: "Động từ thể ない (bỏ い) + なければなりません",
    useVi: "Ôn từ Bài 8: BẮT BUỘC theo quy định — 期限を守らなければなりません, 届けを出さなければなりません. Nói thường ngày rút gọn thành 〜なきゃ (Bài 16 học dạng rút gọn này). Phủ định của bắt buộc là 〜なくてもいいです (không cần phải ~).",
    examples: [
      { jp: "ゴミは 分別《ぶんべつ》しなければなりません。", vi: "Rác phải được phân loại." },
      { jp: "外泊《がいはく》の 時《とき》は 届《とど》けを 出《だ》さなければなりません。", vi: "Khi ngủ ở ngoài phải nộp đơn báo." },
      { jp: "門限《もんげん》までに 帰《かえ》らなければなりません。", vi: "Phải về trước giờ giới nghiêm." },
    ],
    dialogueJp: "外泊《がいはく》する 時《とき》は、前《まえ》の日《ひ》までに 届《とど》けを 出《だ》さなければなりません。",
    dialogueVi: "Khi ngủ ở ngoài, phải nộp đơn báo trước ngày hôm trước. (Hội thoại 3)",
  },
  {
    id: "l13g-naide-vs-teha",
    title: "Phân biệt: 〜ないでください ≠ 〜てはいけません",
    formula: "Động từ thể ない + でください (nhờ đừng làm) ・ Thể て + はいけません (quy định cấm)",
    useVi: "Ôn từ Bài 4: 〜ないでください là lời NHỜ / dặn nhẹ của người nói (騒がないでください = làm ơn đừng ồn). 〜てはいけません là QUY ĐỊNH khách quan, không phụ thuộc người nói. Cùng một hành vi, chọn mẫu nào tùy bạn đang 'nhờ' hay đang 'nêu luật'.",
    examples: [
      { jp: "夜《よる》は 騒《さわ》がないでください。", vi: "Ban đêm làm ơn đừng làm ồn. (lời nhờ)" },
      { jp: "寮《りょう》では 夜《よる》 十二時《じゅうにじ》の 後《あと》、騒《さわ》いではいけません。", vi: "Ở ký túc xá, sau 12 giờ đêm không được làm ồn. (quy định)" },
      { jp: "写真《しゃしん》を 撮《と》らないでください。ここは 撮影《さつえい》禁止《きんし》です。", vi: "Xin đừng chụp ảnh. Ở đây cấm chụp ảnh." },
    ],
    dialogueJp: "ここでは 撮《と》らないでください。撮影《さつえい》禁止《きんし》の 場所《ばしょ》です。",
    dialogueVi: "Ở đây xin đừng chụp. Đây là nơi cấm chụp ảnh. (Hội thoại 5)",
  },
  {
    id: "l13g-koto",
    title: "Nội quy dạng văn bản: 〜こと",
    formula: "Động từ thể từ điển / ない + こと",
    useVi: "\"Phải ~ / không được ~\" viết trên bảng nội quy: 静かにすること, 携帯を使わないこと. Không có です / ます — đây là văn phong văn bản, đọc bảng nội quy nào ở Nhật cũng gặp mẫu này.",
    examples: [
      { jp: "図書室《としょしつ》では 静《しず》かに すること。", vi: "Ở thư viện phải giữ yên tĩnh. (nội quy viết)" },
      { jp: "期限《きげん》を 守《まも》ること。", vi: "Phải giữ đúng thời hạn." },
      { jp: "廊下《ろうか》を 走《はし》らないこと。", vi: "Không được chạy ở hành lang." },
    ],
    dialogueJp: "この 紙《かみ》に「門限《もんげん》を 守《まも》ること」と 書《か》いてあります。",
    dialogueVi: "Trên tờ giấy này có viết: “Phải giữ đúng giờ giới nghiêm.” (Hội thoại 3)",
  },
  {
    id: "l13g-youni",
    title: "Được nhắc phải: 〜ように言われました / 〜ようにしてください",
    formula: "Động từ thể từ điển / ない + ように + 言われました / してください",
    useVi: "Thuật lại lời nhắc của người có thẩm quyền: 先生に静かにするように言われました (tôi bị / được cô nhắc là phải yên tĩnh). Nhẹ hơn mệnh lệnh trực tiếp nên người Nhật dùng rất nhiều trong nội quy nói miệng.",
    examples: [
      { jp: "先生《せんせい》に 期限《きげん》を 守《まも》るように 言《い》われました。", vi: "Tôi được cô nhắc phải giữ đúng thời hạn." },
      { jp: "電車《でんしゃ》では マナーモードに するように してください。", vi: "Trên tàu, hãy để điện thoại ở chế độ im lặng." },
      { jp: "近所《きんじょ》の 人《ひと》に 騒《さわ》がないように 言《い》われました。", vi: "Tôi bị hàng xóm nhắc là đừng làm ồn." },
    ],
    dialogueJp: "管理人《かんりにん》さんに、夜《よる》は 静《しず》かに するように 言《い》われました。",
    dialogueVi: "Tôi được bác quản lý nhắc là ban đêm phải giữ yên tĩnh. (Hội thoại 4)",
  },
  {
    id: "l13g-baai-ihan",
    title: "Nếu vi phạm thì: 〜場合は (xử lý)",
    formula: "Động từ thể た / Danh từ の + 場合《ばあい》は、…",
    useVi: "Ôn từ Bài 10, nay dùng cho điều khoản xử lý: 門限に遅れた場合は、連絡しなければなりません / 罰金を払う場合もあります. Đây là cách mọi văn bản nội quy viết phần 'nếu vi phạm'.",
    examples: [
      { jp: "門限《もんげん》に 遅《おく》れた 場合《ばあい》は、寮《りょう》に 連絡《れんらく》してください。", vi: "Trường hợp về muộn quá giờ giới nghiêm, hãy liên lạc với ký túc xá." },
      { jp: "本《ほん》を なくした 場合《ばあい》は、図書室《としょしつ》に 言《い》ってください。", vi: "Trường hợp làm mất sách, hãy báo cho thư viện." },
      { jp: "規則《きそく》を 破《やぶ》った 場合《ばあい》は、罰金《ばっきん》の 場合《ばあい》も あります。", vi: "Trường hợp phá vỡ quy định, có khi phải nộp tiền phạt." },
    ],
    dialogueJp: "門限《もんげん》に 遅《おく》れた 場合《ばあい》は、必《かなら》ず 電話《でんわ》してください。",
    dialogueVi: "Trường hợp về muộn quá giờ giới nghiêm, nhất định hãy gọi điện. (Hội thoại 3)",
  },
  {
    id: "l13g-temokamaimasen",
    title: "Không sao nếu: 〜てもかまいません",
    formula: "Động từ thể て + も かまいません",
    useVi: "\"Làm ~ cũng không sao / không vấn đề gì\": câu trả lời trang trọng khi ai đó xin phép — ここに座ってもかまいません. Mạnh và trang trọng hơn 〜てもいいです (Bài 3), hay dùng ở quầy tiếp nhận và nơi công cộng.",
    examples: [
      { jp: "ここに 自転車《じてんしゃ》を 止《と》めてもかまいません。", vi: "Đỗ xe đạp ở đây cũng không sao." },
      { jp: "写真《しゃしん》を 撮《と》ってもかまいませんが、フラッシュは 駄目《だめ》です。", vi: "Chụp ảnh thì không sao, nhưng đèn flash thì không được." },
      { jp: "明日《あした》 提出《ていしゅつ》してもかまいません。", vi: "Ngày mai nộp cũng không sao." },
    ],
    dialogueJp: "はい、ここに 止《と》めてもかまいません。駐輪場《ちゅうりんじょう》は あちらです。",
    dialogueVi: "Vâng, đỗ ở đây cũng không sao. Bãi để xe đạp ở đằng kia. (Hội thoại 5)",
  },
  {
    id: "l13g-tame-ni-rule",
    title: "Vì an toàn / trật tự: 〜のために (quy định)",
    formula: "Danh từ の / Động từ thể từ điển + ために",
    useVi: "Ôn từ Bài 9: lý do tồn tại của quy định luôn viết bằng mẫu này — 安全のために規則があります, みんなのためにマナーを守ります. Dùng khi giải thích 'vì sao lại có luật này' thay vì chỉ đọc luật.",
    examples: [
      { jp: "安全《あんぜん》の ために、この 規則《きそく》が あります。", vi: "Quy định này có là vì an toàn." },
      { jp: "近所《きんじょ》の 人《ひと》の ために、夜《よる》は 静《しず》かに します。", vi: "Vì hàng xóm, ban đêm tôi giữ yên tĩnh." },
      { jp: "試験《しけん》の ため、今日《きょう》は 図書室《としょしつ》が 使《つか》えません。", vi: "Vì kỳ thi nên hôm nay không dùng được thư viện." },
    ],
    dialogueJp: "安全《あんぜん》の ために、立入禁止《たちいりきんし》に なっています。",
    dialogueVi: "Vì an toàn nên nơi này bị cấm vào. (Hội thoại 5)",
  },
];

export const L13_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "授業中《じゅぎょうちゅう》は 携帯《けいたい》を 使《つか》わなければいけません。",
    right: "授業中《じゅぎょうちゅう》は 携帯《けいたい》を 使《つか》ってはいけません。",
    why: "Trộn hai mẫu ngược nhau: 〜なければなりません là 'phải làm', cấm phải dùng thể て + はいけません. 使わなければいけません nghe thành 'phải không dùng' — sai cấu trúc.",
  },
  {
    wrong: "ゴミを 守《まも》ります。",
    right: "ゴミは 分別《ぶんべつ》して 捨《す》てます。規則《きそく》を 守《まも》ります。",
    why: "守る chỉ đi với quy định, lời hứa, thời hạn (規則・約束・期限を守る). Rác thì 分別して捨てる, không 'tuân thủ rác' được.",
  },
  {
    wrong: "ここは 禁煙《きんえん》ですから、たばこを 吸《す》います。",
    right: "ここは 禁煙《きんえん》ですから、たばこを 吸《す》ってはいけません。喫煙所《きつえんじょ》で 吸《す》います。",
    why: "禁煙 nghĩa là CẤM hút thuốc — nhiều người mới học đọc nhầm thành 'khu hút thuốc'. Nơi được hút là 喫煙所.",
  },
  {
    wrong: "先生《せんせい》、すみません を 謝《あやま》ります。",
    right: "先生《せんせい》に 謝《あやま》ります。すみませんでした。",
    why: "謝る là động từ tự thân 'xin lỗi', người được xin lỗi đi với に, không có tân ngữ すみません. Muốn nói câu xin lỗi thì dùng すみませんでした / 申し訳ありません.",
  },
];

export const L13_DIALOGUES: Dialogue[] = [
  {
    id: "l13d1",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Cô phổ biến nội quy lớp học",
    scene: "Buổi học đầu khóa, cô Tanaka phổ biến các quy định trong lớp và kỳ thi.",
    prepWordIds: ["l13v-kousoku", "l13v-keitai", "l13v-kigen"],
    lines: [
      { who: "teacher", jp: "みなさん、校則《こうそく》を 説明《せつめい》します。授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。", vi: "Các em, cô giải thích nội quy trường. Trong giờ học không được dùng điện thoại di động." },
      { who: "student", jp: "辞書《じしょ》の アプリは いいですか。", vi: "Ứng dụng từ điển thì có được không ạ?" },
      { who: "teacher", jp: "授業《じゅぎょう》は いいですが、試験中《しけんちゅう》は 辞書《じしょ》を 見《み》てはいけません。私語《しご》も 駄目《だめ》です。", vi: "Trong giờ học thì được, nhưng trong giờ thi không được xem từ điển. Nói chuyện riêng cũng không được." },
      { who: "student", jp: "宿題《しゅくだい》の 提出《ていしゅつ》は いつまでですか。", vi: "Hạn nộp bài tập là đến khi nào ạ?" },
      { who: "teacher", jp: "金曜日《きんようび》までに 提出《ていしゅつ》しなければなりません。期限《きげん》を 守《まも》るように してください。", vi: "Phải nộp trước thứ Sáu. Hãy giữ đúng thời hạn." },
      { who: "student", jp: "分《わ》かります。廊下《ろうか》を 走《はし》ってもいいですか。", vi: "Em hiểu rồi. Có được chạy ở hành lang không ạ?" },
      { who: "teacher", jp: "いいえ、廊下《ろうか》を 走《はし》ってはいけません。安全《あんぜん》の ためです。", vi: "Không, không được chạy ở hành lang. Vì an toàn đấy." },
    ],
  },
  {
    id: "l13d2",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Xin lỗi vì nộp bài muộn",
    scene: "Linh nộp bài tập muộn một ngày, đến gặp cô để xin lỗi và trình bày lý do.",
    prepWordIds: ["l13v-riyuu", "l13vb-ayamaru", "l13v-reigai"],
    lines: [
      { who: "student", jp: "先生《せんせい》、申《もう》し訳《わけ》ありません。宿題《しゅくだい》が 遅《おく》れました。謝《あやま》りに 来《き》ました。", vi: "Cô ơi, em thật sự xin lỗi. Bài tập của em bị muộn. Em đến để xin lỗi ạ." },
      { who: "teacher", jp: "理由《りゆう》を 聞《き》かせてください。", vi: "Hãy cho cô nghe lý do." },
      { who: "student", jp: "昨日《きのう》、熱《ねつ》が ありました。病院《びょういん》へ 行《い》きました。", vi: "Hôm qua em bị sốt. Em đã đi bệnh viện ạ." },
      { who: "teacher", jp: "そうですか。特別《とくべつ》な 理由《りゆう》ですね。今回《こんかい》だけ 許《ゆる》します。でも、次《つぎ》は 遅《おく》れる 場合《ばあい》は 先《さき》に 連絡《れんらく》しなければなりません。", vi: "Vậy à. Đó là lý do đặc biệt. Chỉ lần này cô cho qua. Nhưng lần sau, trường hợp sẽ muộn thì phải liên lạc trước." },
      { who: "student", jp: "はい、分《わ》かります。ありがとうございます。", vi: "Vâng, em hiểu rồi ạ. Em cảm ơn cô." },
    ],
  },
  {
    id: "l13d3",
    studentName: "リン",
    partnerName: "管理人",
    title: "Nghe phổ biến nội quy ký túc xá",
    scene: "Ngày vào ký túc xá, bác quản lý phổ biến giờ giới nghiêm, giờ tắt đèn và đơn báo ngủ ngoài.",
    prepWordIds: ["l13v-mongen", "l13v-gaihaku", "l13v-shoutou"],
    lines: [
      { who: "teacher", jp: "寮《りょう》の 規則《きそく》を 説明《せつめい》します。門限《もんげん》は 夜《よる》 十一時《じゅういちじ》です。門限《もんげん》までに 帰《かえ》らなければなりません。", vi: "Tôi giải thích nội quy ký túc xá. Giờ giới nghiêm là 11 giờ đêm. Phải về trước giờ giới nghiêm." },
      { who: "student", jp: "門限《もんげん》に 遅《おく》れた 場合《ばあい》は、どうしますか。", vi: "Trường hợp về muộn quá giờ giới nghiêm thì làm thế nào ạ?" },
      { who: "teacher", jp: "門限《もんげん》に 遅《おく》れた 場合《ばあい》は、必《かなら》ず 電話《でんわ》してください。外泊《がいはく》する 時《とき》は、前《まえ》の日《ひ》までに 届《とど》けを 出《だ》さなければなりません。", vi: "Trường hợp về muộn, nhất định hãy gọi điện. Khi ngủ ở ngoài, phải nộp đơn báo trước ngày hôm trước." },
      { who: "student", jp: "消灯《しょうとう》は 何時《なんじ》ですか。", vi: "Giờ tắt đèn là mấy giờ ạ?" },
      { who: "teacher", jp: "十二時《じゅうにじ》です。この 紙《かみ》に「門限《もんげん》を 守《まも》ること」と 書《か》いてあります。夜《よる》は 静《しず》かに するように してください。", vi: "12 giờ đêm. Trên tờ giấy này có viết: “Phải giữ đúng giờ giới nghiêm.” Ban đêm hãy giữ yên tĩnh." },
      { who: "student", jp: "分《わ》かります。規則《きそく》を 守《まも》ります。", vi: "Tôi hiểu rồi. Tôi sẽ tuân thủ nội quy." },
    ],
  },
  {
    id: "l13d4",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Bị hàng xóm nhắc vì tiếng ồn",
    scene: "Tối hôm trước hai bạn nói chuyện hơi to ở ký túc xá, sáng nay bàn cách xin lỗi hàng xóm.",
    prepWordIds: ["l13v-souon", "l13v-kinjo", "l13v-meiwaku"],
    lines: [
      { who: "student", jp: "昨日《きのう》の 夜《よる》、管理人《かんりにん》さんに、夜《よる》は 静《しず》かに するように 言《い》われました。近所《きんじょ》の 人《ひと》から 騒音《そうおん》の 苦情《くじょう》が あったそうです。", vi: "Tối qua, mình bị bác quản lý nhắc là ban đêm phải giữ yên tĩnh. Nghe nói hàng xóm phàn nàn về tiếng ồn." },
      { who: "teacher", jp: "私《わたし》たち、騒《さわ》ぎすぎたね。謝《あやま》りに 行《い》こう。", vi: "Chúng ta ồn quá rồi nhỉ. Đi xin lỗi thôi." },
      { who: "student", jp: "うん。迷惑《めいわく》を かけてはいけないよね。今日《きょう》から 十時《じゅうじ》の 後《あと》は 小《ちい》さい 声《こえ》で 話《はな》そう。", vi: "Ừ. Không được làm phiền người khác nhỉ. Từ hôm nay, sau 10 giờ nói chuyện nhỏ tiếng thôi." },
      { who: "teacher", jp: "当番《とうばん》の ゴミ出《だ》しも 忘《わす》れたよ。分別《ぶんべつ》しなければなりません。", vi: "Mình cũng quên phiên đổ rác nữa. Rác phải phân loại mới được." },
      { who: "student", jp: "じゃあ、まず 謝《あやま》って、それから ゴミを 分別《ぶんべつ》しよう。", vi: "Vậy trước hết đi xin lỗi, sau đó phân loại rác nhé." },
    ],
  },
  {
    id: "l13d5",
    studentName: "リン",
    partnerName: "駅員",
    title: "Hỏi quy định ở ga: đỗ xe và chụp ảnh",
    scene: "Ở ga, Linh hỏi nhân viên về chỗ đỗ xe đạp và khu vực cấm chụp ảnh.",
    prepWordIds: ["l13v-chuusha", "l13v-tachiiri", "l13v-satsuei"],
    lines: [
      { who: "student", jp: "すみません、自転車《じてんしゃ》は ここに 止《と》めてもいいですか。", vi: "Xin lỗi, đỗ xe đạp ở đây có được không ạ?" },
      { who: "teacher", jp: "はい、ここに 止《と》めてもかまいません。駐輪場《ちゅうりんじょう》は あちらです。でも、駅《えき》の 前《まえ》は 駐車禁止《ちゅうしゃきんし》です。", vi: "Vâng, đỗ ở đây cũng không sao. Bãi để xe đạp ở đằng kia. Nhưng phía trước ga thì cấm đỗ xe." },
      { who: "student", jp: "あの 場所《ばしょ》で 写真《しゃしん》を 撮《と》ってもいいですか。", vi: "Chụp ảnh ở chỗ kia có được không ạ?" },
      { who: "teacher", jp: "ここでは 撮《と》らないでください。撮影《さつえい》禁止《きんし》の 場所《ばしょ》です。安全《あんぜん》の ために、立入禁止《たちいりきんし》に なっています。", vi: "Ở đây xin đừng chụp. Đây là nơi cấm chụp ảnh. Vì an toàn nên bị cấm vào." },
      { who: "student", jp: "分《わ》かります。標識《ひょうしき》を よく 見《み》ます。ありがとうございます。", vi: "Tôi hiểu rồi. Tôi sẽ xem kỹ biển báo. Cảm ơn bạn." },
    ],
  },
  {
    id: "l13d6",
    studentName: "リン",
    partnerName: "図書室の人",
    title: "Mượn sách ở thư viện và hạn trả",
    scene: "Linh mượn sách ở thư viện trường và hỏi về hạn trả, việc làm mất sách.",
    prepWordIds: ["l13v-toshoshitsu", "l13v-henkyaku", "l13v-kigen"],
    lines: [
      { who: "student", jp: "すみません、この 本《ほん》を 借《か》りたいです。返却《へんきゃく》の 期限《きげん》は いつまでですか。", vi: "Xin lỗi, tôi muốn mượn quyển sách này. Hạn trả là đến khi nào ạ?" },
      { who: "teacher", jp: "二週間《にしゅうかん》までです。期限《きげん》を 守《まも》らなければなりません。図書室《としょしつ》では 静《しず》かに すること、食《た》べ物《もの》は 駄目《だめ》です。", vi: "Trong vòng 2 tuần. Phải giữ đúng hạn. Ở thư viện phải giữ yên tĩnh, đồ ăn thì không được." },
      { who: "student", jp: "本《ほん》を なくした 場合《ばあい》は、どうしますか。", vi: "Trường hợp làm mất sách thì làm thế nào ạ?" },
      { who: "teacher", jp: "すぐ 図書室《としょしつ》に 言《い》ってください。場合《ばあい》によっては、お金《かね》を 払《はら》わなければなりません。", vi: "Hãy báo ngay cho thư viện. Tùy trường hợp, có khi phải trả tiền." },
      { who: "student", jp: "分《わ》かります。大切《たいせつ》に 読《よ》みます。", vi: "Tôi hiểu rồi. Tôi sẽ đọc cẩn thận." },
    ],
  },
];

export const L13_LISTENING: ListeningItem[] = [
  { id: "l13l1", title: "Nghe 1 · Thông báo trong thư viện", jp: "図書室《としょしつ》では 静《しず》かに してください。携帯電話《けいたいでんわ》を 使《つか》ってはいけません。食《た》べ物《もの》も 駄目《だめ》です。", vi: "Ở thư viện hãy giữ yên tĩnh. Không được dùng điện thoại di động. Đồ ăn cũng không được.", question: "Ở thư viện, điều nào bị cấm?", options: ["Đọc sách", "Dùng điện thoại và ăn uống", "Mượn sách 2 tuần"], answer: 1, explain: "携帯電話を使ってはいけません、食べ物も駄目です — cấm dùng điện thoại và ăn uống." },
  { id: "l13l2", title: "Nghe 2 · Nội quy ký túc xá", jp: "寮《りょう》の 門限《もんげん》は 夜《よる》 十一時《じゅういちじ》です。遅《おく》れる 場合《ばあい》は、必《かなら》ず 連絡《れんらく》しなければなりません。", vi: "Giờ giới nghiêm của ký túc xá là 11 giờ đêm. Trường hợp về muộn, nhất định phải liên lạc.", question: "Giờ giới nghiêm là mấy giờ?", options: ["10 giờ đêm", "11 giờ đêm", "12 giờ đêm"], answer: 1, explain: "門限は夜十一時です — giờ giới nghiêm là 11 giờ đêm." },
  { id: "l13l3", title: "Nghe 3 · Biển báo ở ga", jp: "ここは 禁煙《きんえん》です。たばこは 喫煙所《きつえんじょ》で 吸《す》ってください。駅《えき》の 前《まえ》は 駐車禁止《ちゅうしゃきんし》です。", vi: "Ở đây cấm hút thuốc. Thuốc lá hãy hút ở khu vực hút thuốc. Phía trước ga cấm đỗ xe.", question: "Hút thuốc phải hút ở đâu?", options: ["Ở bất cứ đâu ngoài ga", "Ở khu vực hút thuốc", "Trên tàu"], answer: 1, explain: "たばこは喫煙所で吸ってください — hút ở khu vực hút thuốc. 禁煙 là cấm, không phải khu hút." },
  { id: "l13l4", title: "Nghe 4 · Cô nhắc về bài tập", jp: "宿題《しゅくだい》は 金曜日《きんようび》までに 提出《ていしゅつ》しなければなりません。期限《きげん》を 守《まも》るように してください。", vi: "Bài tập phải nộp trước thứ Sáu. Hãy giữ đúng thời hạn.", question: "Hạn nộp bài tập là khi nào?", options: ["Trước thứ Sáu", "Thứ Hai tuần sau", "Không có hạn"], answer: 0, explain: "金曜日までに提出しなければなりません — phải nộp trước thứ Sáu." },
  { id: "l13l5", title: "Nghe 5 · Bị nhắc vì tiếng ồn", jp: "夜《よる》、寮《りょう》で 騒《さわ》いではいけません。近所《きんじょ》の 人《ひと》に 迷惑《めいわく》が かかります。静《しず》かに するように 言《い》われました。", vi: "Ban đêm không được làm ồn ở ký túc xá. Sẽ làm phiền hàng xóm. Tôi bị nhắc là phải giữ yên tĩnh.", question: "Vì sao không được làm ồn ban đêm?", options: ["Vì tốn điện", "Vì làm phiền hàng xóm", "Vì sắp có thi"], answer: 1, explain: "近所の人に迷惑がかかります — sẽ làm phiền hàng xóm." },
  { id: "l13l6", title: "Nghe 6 · Quy định ở bảo tàng", jp: "博物館《はくぶつかん》では 撮影《さつえい》禁止《きんし》です。展示品《てんじひん》に 触《さわ》ってもいけません。写真《しゃしん》は 外《そと》で 撮《と》ってください。", vi: "Ở bảo tàng cấm chụp ảnh. Cũng không được chạm vào hiện vật. Ảnh hãy chụp ở bên ngoài.", question: "Ở bảo tàng, điều nào đúng?", options: ["Chụp ảnh tự do", "Cấm chụp ảnh và cấm chạm vào hiện vật", "Chỉ cấm đèn flash"], answer: 1, explain: "撮影禁止、触ってもいけません — cấm chụp ảnh và cấm chạm vào hiện vật." },
  { id: "l13l7", title: "Nghe 7 · Phân loại rác", jp: "ゴミは 分別《ぶんべつ》しなければなりません。燃《も》える ゴミは 火曜日《かようび》と 金曜日《きんようび》に 出《だ》します。", vi: "Rác phải được phân loại. Rác cháy được thì đổ vào thứ Ba và thứ Sáu.", question: "Rác cháy được đổ vào những ngày nào?", options: ["Thứ Hai và thứ Năm", "Thứ Ba và thứ Sáu", "Chủ nhật"], answer: 1, explain: "燃えるゴミは火曜日と金曜日に出します — thứ Ba và thứ Sáu." },
  { id: "l13l8", title: "Nghe 8 · Xin lỗi vì đi muộn", jp: "電車《でんしゃ》が 遅《おく》れて、授業《じゅぎょう》に 遅刻《ちこく》しました。先生《せんせい》に 謝《あやま》って、理由《りゆう》を 説明《せつめい》しました。", vi: "Vì tàu bị muộn nên tôi đi học muộn. Tôi đã xin lỗi cô và giải thích lý do.", question: "Bạn ấy đã làm gì sau khi đi muộn?", options: ["Về nhà ngay", "Xin lỗi cô và giải thích lý do", "Nộp tiền phạt"], answer: 1, explain: "先生に謝って、理由を説明しました — xin lỗi cô và giải thích lý do." },
];

export const L13_READING: ReadingData = {
  title: "Một ngày tuân thủ nội quy của Linh",
  paragraphs: [
    "私《わたし》は 学校《がっこう》の 寮《りょう》に 住《す》んでいます。寮《りょう》には 規則《きそく》が あります。門限《もんげん》は 夜《よる》 十一時《じゅういちじ》で、消灯《しょうとう》は 十二時《じゅうにじ》です。外泊《がいはく》する 時《とき》は、前《まえ》の日《ひ》までに 届《とど》けを 出《だ》さなければなりません。ゴミは 分別《ぶんべつ》して、決《き》まった 日《ひ》に 出《だ》します。",
    "学校《がっこう》でも 規則《きそく》が あります。授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。宿題《しゅくだい》は 金曜日《きんようび》までに 提出《ていしゅつ》しなければなりません。図書室《としょしつ》では 静《しず》かに すること、本《ほん》は 二週間《にしゅうかん》までに 返却《へんきゃく》すること、と 書《か》いてあります。",
    "最初《さいしょ》は 規則《きそく》が 厳《きび》しいと 思《おも》いました。でも、規則《きそく》は 安全《あんぜん》の ため、みんなが 気持《きも》ちよく 生活《せいかつ》する ためです。今《いま》は 規則《きそく》を 守《まも》ることが 当《あ》たり前《まえ》に なりました。",
  ],
  questions: [
    { q: "寮《りょう》の 門限《もんげん》と 消灯《しょうとう》は 何時《なんじ》ですか。", options: ["門限《もんげん》 十時《じゅうじ》・消灯《しょうとう》 十一時《じゅういちじ》", "門限《もんげん》 十一時《じゅういちじ》・消灯《しょうとう》 十二時《じゅうにじ》", "門限《もんげん》 十二時《じゅうにじ》・消灯《しょうとう》 一時《いちじ》"], answer: 1, explain: "Đoạn 1: 門限は夜十一時、消灯は十二時 — giới nghiêm 11 giờ, tắt đèn 12 giờ." },
    { q: "図書室《としょしつ》の 規則《きそく》は 何《なん》ですか。", options: ["大《おお》きい 声《こえ》で 話《はな》すこと", "静《しず》かに することと、本《ほん》を 二週間《にしゅうかん》までに 返却《へんきゃく》すること", "本《ほん》を 好《す》きなだけ 借《か》りること"], answer: 1, explain: "Đoạn 2: phải giữ yên tĩnh và trả sách trong 2 tuần (mẫu 〜こと của bài)." },
    { q: "リンさんは 規則《きそく》について どう 思《おも》うように なりましたか。", options: ["厳《きび》しすぎて、守《まも》りたくない", "安全《あんぜん》と 生活《せいかつ》の ためで、守《まも》るのが 当《あ》たり前《まえ》", "規則《きそく》は 必要《ひつよう》ない"], answer: 1, explain: "Đoạn 3: quy định là vì an toàn và cuộc sống chung; giờ tuân thủ đã thành điều đương nhiên." },
  ],
};

export const L13_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「門限」の意味は？", options: ["giờ tắt đèn", "giờ giới nghiêm", "hạn nộp bài", "giờ mở cửa"], answer: 1, explain: "門限 (もんげん) = giờ giới nghiêm, giờ phải về. 消灯 mới là giờ tắt đèn." },
  { type: "Điền vào câu", q: "授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》 ＿＿。", options: ["なければなりません", "てはいけません", "てもかまいません", "たいです"], answer: 1, explain: "Cấm theo quy định: 使ってはいけません." },
  { type: "Chọn kanji theo cách đọc", q: "「きんえん」はどれですか。", options: ["喫煙所", "禁煙", "禁止", "危険"], answer: 1, explain: "きんえん = 禁煙 = cấm hút thuốc. 喫煙所 là nơi ĐƯỢC hút." },
  { type: "Điền vào câu", q: "届《とど》けを 出《だ》さ ＿＿。(phải nộp đơn)", options: ["てはいけません", "なければなりません", "ないでください", "てもいいです"], answer: 1, explain: "Bắt buộc: 出さなければなりません." },
  { type: "Chọn nghĩa", q: "「分別」の意味は？", options: ["vứt rác bừa bãi", "phân loại (rác)", "trực nhật", "phiền toái"], answer: 1, explain: "分別 (ぶんべつ) = phân loại, dùng nhiều nhất cho rác ở Nhật." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào là nội quy dạng văn bản (〜こと)？", options: ["廊下を走らないこと", "廊下を走らないでください", "廊下を走ってはいけませんか", "廊下を走りたいこと"], answer: 0, explain: "Nội quy viết: động từ thể từ điển / ない + こと — 走らないこと." },
  { type: "Điền vào câu", q: "ここに 自転車《じてんしゃ》を 止《と》めても ＿＿。(không sao)", options: ["いけません", "かまいません", "なりません", "だめです"], answer: 1, explain: "Cho phép trang trọng: 止めてもかまいません." },
  { type: "Chọn nghĩa", q: "「割り込み」の意味は？", options: ["xếp hàng", "chen ngang hàng", "đỗ xe", "sang đường"], answer: 1, explain: "割り込み (わりこみ) = chen ngang hàng — hành vi bị cấm về マナー." },
  { type: "Điền vào câu", q: "先生《せんせい》に 静《しず》かに する ＿＿ 言《い》われました。", options: ["ように", "ことに", "ために", "ばかり"], answer: 0, explain: "Thuật lại lời nhắc: 〜ように言われました." },
  { type: "Chọn kanji theo cách đọc", q: "「けっせき」はどれですか。", options: ["提出", "欠席", "期限", "返却"], answer: 1, explain: "けっせき = 欠席 = vắng mặt. 提出 là ていしゅつ (nộp)." },
];

export const LESSON13: LessonContent = {
  id: "l13",
  no: 13,
  jpKicker: "ルール",
  titleVi: "Quy định & Nội quy",
  headerBlurb:
    "Bài 13 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–12 để ôn lại (ôn xoắn ốc) — đây là bài chuyên đề đào sâu hai mẫu đã gặp ở Bài 8 (〜てはいけません / 〜なければなりません), phân biệt chúng với 〜ないでください của Bài 4, và dùng 〜場合は của Bài 10 cho điều khoản xử lý vi phạm. Học xong bài này là đọc hiểu mọi biển báo và bảng nội quy ở Nhật.",
  vocabSub:
    "50 từ lõi theo 5 nhóm: nội quy & quy tắc chung, nội quy ở trường, nội quy ký túc xá & nhà ở, quy định nơi công cộng & giao thông, xin phép & khi vi phạm. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ. Trọng tâm là cặp 守る (tuân thủ) / 破る (phá vỡ) và 謝る đi với に khi xin lỗi người có thẩm quyền.",
  grammarSub:
    "8 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là đọc được biển báo, hiểu được nội quy trường và ký túc xá, xin phép và xin lỗi đúng mực khi vi phạm.",
  numbersTitle: "Giờ giấc nội quy – thời hạn – số lần",
  numbersSub:
    "Đọc các mốc giờ của nội quy (門限・消灯), các thời hạn bằng 〜までに và số tuần mượn sách, và đếm số lần vi phạm.",
  numberTables: [
    {
      title: "Giờ giấc của ký túc xá",
      rows: [
        { label: "giờ giới nghiêm 23:00", jp: "門限十一時", reading: "もんげんじゅういちじ" },
        { label: "giờ tắt đèn 24:00", jp: "消灯十二時", reading: "しょうとうじゅうにじ" },
        { label: "sau 22:00 nói nhỏ tiếng", jp: "十時以降は静かに", reading: "じゅうじいこうはしずかに" },
        { label: "quầy tiếp nhận đến 17:00", jp: "受付五時まで", reading: "うけつけごじまで" },
      ],
    },
    {
      title: "Thời hạn phải giữ (〜までに)",
      rows: [
        { label: "nộp bài trước thứ Sáu", jp: "金曜日までに提出", reading: "きんようびまでにていしゅつ" },
        { label: "trả sách trong 2 tuần", jp: "二週間までに返却", reading: "にしゅうかんまでにへんきゃく" },
        { label: "nộp đơn ngủ ngoài trước 1 ngày", jp: "前日までに届け", reading: "ぜんじつまでにとどけ" },
        { label: "về trước giờ giới nghiêm", jp: "門限までに帰る", reading: "もんげんまでにかえる" },
      ],
    },
    {
      title: "Đếm lần & mức xử lý",
      rows: [
        { label: "lần đầu: nhắc nhở", jp: "一回目は注意", reading: "いっかいめはちゅうい" },
        { label: "lần thứ hai: viết bản kiểm điểm", jp: "二回目は反省文", reading: "にかいめははんせいぶん" },
        { label: "lần thứ ba: có thể bị phạt", jp: "三回目は罰金の場合も", reading: "さんかいめはばっきんのばあいも" },
      ],
    },
  ],
  cando: L13_CANDO,
  vocabGroups: L13_VOCAB_GROUPS,
  verbs: L13_VERBS,
  kanji: L13_KANJI,
  grammar: L13_GRAMMAR,
  mistakes: L13_MISTAKES,
  dialogues: L13_DIALOGUES,
  listening: L13_LISTENING,
  reading: L13_READING,
  quiz: L13_QUIZ,
  allWords: buildAllWords(L13_VOCAB_GROUPS, L13_VERBS),
};

/* ================= BÀI 14 · 描写 (MÔ TẢ NÂNG CAO) =================
   Theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ, kanji chỉ lấy từ
   từ vựng của bài, ngữ pháp nào cũng xuất hiện thật trong hội thoại, ôn xoắn ốc
   Bài 1–13 (Bài 6 & 12 so sánh hơn / nhất và 〜すぎます được học sâu, Bài 12
   〜そうです vẻ ngoài, Bài 4 & 6 nối tính từ). Số liệu nhất quán cả bài: bạn cùng
   lớp mới 山田健 — cao 175cm, nặng 65kg, tóc ngắn, không đeo kính, 真面目で優しい;
   Hana — tóc dài, đeo kính, 明るい; phòng của Linh rộng 6畳, phòng mới xem 8畳. */

export const L14_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l14-ngoai-hinh",
    title: "Mô tả ngoại hình người",
    items: [
      { id: "l14v-kao", jp: "顔", reading: "かお", vi: "khuôn mặt", ex: "顔《かお》が 丸《まる》いです。", exVi: "Khuôn mặt tròn." },
      { id: "l14v-kami", jp: "髪", reading: "かみ", vi: "tóc", ex: "髪《かみ》が 長《なが》いです。", exVi: "Tóc dài." },
      { id: "l14v-me", jp: "目", reading: "め", vi: "mắt", ex: "目《め》が 大《おお》きいです。", exVi: "Mắt to." },
      { id: "l14v-shinchou", jp: "身長", reading: "しんちょう", vi: "chiều cao (của người)", ex: "身長《しんちょう》は 百七十五《ひゃくななじゅうご》センチです。", exVi: "Chiều cao là 175 cm." },
      { id: "l14v-se-ga-takai", jp: "背が高い", reading: "せがたかい", vi: "cao (người cao)", ex: "山田《やまだ》さんは 背《せ》が 高《たか》いです。", exVi: "Bạn Yamada cao." },
      { id: "l14v-se-ga-hikui", jp: "背が低い", reading: "せがひくい", vi: "thấp (người thấp)", ex: "私《わたし》は 背《せ》が 低《ひく》いです。", exVi: "Tôi thấp." },
      { id: "l14v-kamigata", jp: "髪型", reading: "かみがた", vi: "kiểu tóc", ex: "髪型《かみがた》が 変《か》わりました。", exVi: "Kiểu tóc đã thay đổi." },
      { id: "l14v-wakai", jp: "若い", reading: "わかい", vi: "trẻ", ex: "先生《せんせい》は 若《わか》いです。", exVi: "Cô giáo trẻ." },
      { id: "l14v-genki", jp: "元気", reading: "げんき", vi: "khỏe mạnh / tràn đầy sức sống (ôn Bài 7)", ex: "元気《げんき》な 子供《こども》です。", exVi: "Là đứa trẻ khỏe mạnh." },
      { id: "l14v-megane", jp: "眼鏡", reading: "めがね", vi: "kính mắt (ôn Bài 6: かける)", ex: "眼鏡《めがね》を かけています。", exVi: "Đang đeo kính." },
    ],
  },
  {
    id: "l14-tinh-cach",
    title: "Mô tả tính cách",
    items: [
      { id: "l14v-yasashii", jp: "優しい", reading: "やさしい", vi: "dịu dàng / tử tế (khác 易しい = dễ)", ex: "優《やさ》しい 人《ひと》です。", exVi: "Là người dịu dàng." },
      { id: "l14v-majime", jp: "真面目", reading: "まじめ", vi: "nghiêm túc / chăm chỉ, đứng đắn", ex: "真面目《まじめ》に 勉強《べんきょう》します。", exVi: "Tôi học hành nghiêm túc." },
      { id: "l14v-shinsetsu", jp: "親切", reading: "しんせつ", vi: "tốt bụng / nhiệt tình giúp người", ex: "親切《しんせつ》に 教《おし》えてくれました。", exVi: "Đã chỉ cho tôi một cách nhiệt tình." },
      { id: "l14v-akarui", jp: "明るい", reading: "あかるい", vi: "vui vẻ, hoạt bát (tính cách) / sáng (phòng)", ex: "明《あか》るい 性格《せいかく》です。", exVi: "Tính cách vui vẻ." },
      { id: "l14v-sunao", jp: "素直", reading: "すなお", vi: "ngoan / thật thà, dễ bảo", ex: "素直《すなお》な 学生《がくせい》です。", exVi: "Là học sinh ngoan." },
      { id: "l14v-ganko", jp: "頑固", reading: "がんこ", vi: "cứng đầu / bướng", ex: "少《すこ》し 頑固《がんこ》です。", exVi: "Hơi cứng đầu một chút." },
      { id: "l14v-youki", jp: "陽気", reading: "ようき", vi: "vui tươi / hoạt bát cởi mở", ex: "陽気《ようき》な 友達《ともだち》です。", exVi: "Là người bạn vui tươi." },
      { id: "l14v-ninki", jp: "人気", reading: "にんき", vi: "sự được yêu thích / nổi tiếng trong nhóm", ex: "人気《にんき》が あります。", exVi: "Được mọi người yêu thích." },
      { id: "l14v-seikaku", jp: "性格", reading: "せいかく", vi: "tính cách", ex: "性格《せいかく》が 明《あか》るいです。", exVi: "Tính cách vui vẻ." },
      { id: "l14v-hazukashii", jp: "恥ずかしい", reading: "はずかしい", vi: "xấu hổ / ngại ngùng", ex: "人《ひと》の 前《まえ》で 話《はな》すと 恥《は》ずかしいです。", exVi: "Nói trước mọi người thì tôi xấu hổ." },
    ],
  },
  {
    id: "l14-mo-ta-vat",
    title: "Mô tả vật & đồ dùng",
    items: [
      { id: "l14v-karui", jp: "軽い", reading: "かるい", vi: "nhẹ (trọng lượng)", ex: "この 鞄《かばん》は 軽《かる》いです。", exVi: "Cái cặp này nhẹ." },
      { id: "l14v-omoi", jp: "重い", reading: "おもい", vi: "nặng", ex: "荷物《にもつ》が 重《おも》いです。", exVi: "Hành lý nặng." },
      { id: "l14v-atsui-mono", jp: "厚い", reading: "あつい", vi: "dày (sách, áo, tường…)", ex: "厚《あつ》い 本《ほん》です。", exVi: "Là quyển sách dày." },
      { id: "l14v-usui", jp: "薄い", reading: "うすい", vi: "mỏng / nhạt (màu, vị)", ex: "薄《うす》い セーターです。", exVi: "Là áo len mỏng." },
      { id: "l14v-katai", jp: "硬い", reading: "かたい", vi: "cứng", ex: "硬《かた》い パンです。", exVi: "Là bánh mì cứng." },
      { id: "l14v-yawarakai", jp: "柔らかい", reading: "やわらかい", vi: "mềm", ex: "柔《やわ》らかい ベッドです。", exVi: "Là chiếc giường mềm." },
      { id: "l14v-marui", jp: "丸い", reading: "まるい", vi: "tròn", ex: "丸《まる》い テーブルです。", exVi: "Là cái bàn tròn." },
      { id: "l14v-shikakui", jp: "四角い", reading: "しかくい", vi: "vuông", ex: "四角《しかく》い 箱《はこ》です。", exVi: "Là cái hộp vuông." },
      { id: "l14v-nagai", jp: "長い", reading: "ながい", vi: "dài", ex: "長《なが》い 髪《かみ》です。", exVi: "Là mái tóc dài." },
      { id: "l14v-fuben", jp: "不便", reading: "ふべん", vi: "bất tiện (ngược với 便利)", ex: "駅《えき》から 遠《とお》くて 不便《ふべん》です。", exVi: "Xa ga nên bất tiện." },
    ],
  },
  {
    id: "l14-noi-chon",
    title: "Mô tả nơi chốn & cảnh vật",
    items: [
      { id: "l14v-semai", jp: "狭い", reading: "せまい", vi: "hẹp / chật (ngược với 広い)", ex: "狭《せま》い 部屋《へや》です。", exVi: "Là căn phòng hẹp." },
      { id: "l14v-nigiyaka", jp: "にぎやか", reading: "にぎやか", vi: "nhộn nhịp / đông vui", ex: "にぎやかな 町《まち》です。", exVi: "Là khu phố nhộn nhịp." },
      { id: "l14v-natsukashii", jp: "懐かしい", reading: "なつかしい", vi: "hoài niệm / gợi nhớ kỷ niệm xưa", ex: "懐《なつ》かしい 景色《けしき》です。", exVi: "Là phong cảnh gợi nhớ kỷ niệm." },
      { id: "l14v-mezurashii", jp: "珍しい", reading: "めずらしい", vi: "hiếm / lạ, ít thấy", ex: "珍《めずら》しい 花《はな》です。", exVi: "Là bông hoa hiếm lạ." },
      { id: "l14v-shinsen", jp: "新鮮", reading: "しんせん", vi: "tươi mới (đồ ăn, không khí)", ex: "新鮮《しんせん》な 魚《さかな》です。", exVi: "Là cá tươi." },
      { id: "l14v-futsuu", jp: "普通", reading: "ふつう", vi: "bình thường / phổ thông", ex: "普通《ふつう》の 大《おお》きさです。", exVi: "Kích cỡ bình thường." },
      { id: "l14v-shizen", jp: "自然", reading: "しぜん", vi: "thiên nhiên / tự nhiên", ex: "自然《しぜん》が 多《おお》い 場所《ばしょ》です。", exVi: "Là nơi nhiều thiên nhiên." },
      { id: "l14v-inaka", jp: "田舎", reading: "いなか", vi: "nông thôn / quê", ex: "田舎《いなか》は 静《しず》かです。", exVi: "Quê thì yên tĩnh." },
      { id: "l14v-tokai", jp: "都会", reading: "とかい", vi: "thành thị / đô thị", ex: "都会《とかい》は 便利《べんり》です。", exVi: "Thành thị thì tiện lợi." },
      { id: "l14v-hiroi", jp: "広い", reading: "ひろい", vi: "rộng (ôn Bài 4)", ex: "広《ひろ》い 公園《こうえん》です。", exVi: "Là công viên rộng." },
    ],
  },
  {
    id: "l14-cam-xuc",
    title: "Cảm xúc & đánh giá",
    items: [
      { id: "l14v-ureshii", jp: "嬉しい", reading: "うれしい", vi: "vui mừng (vì việc tốt xảy ra với mình)", ex: "合格《ごうかく》して 嬉《うれ》しいです。", exVi: "Đỗ rồi nên tôi vui mừng." },
      { id: "l14v-kanashii", jp: "悲しい", reading: "かなしい", vi: "buồn (vì chuyện đau lòng)", ex: "悲《かな》しい 映画《えいが》でした。", exVi: "Là bộ phim buồn." },
      { id: "l14v-sabishii", jp: "寂しい", reading: "さびしい", vi: "cô đơn / vắng vẻ buồn", ex: "一人《ひとり》で 寂《さび》しいです。", exVi: "Một mình thì cô đơn." },
      { id: "l14v-shinpai", jp: "心配", reading: "しんぱい", vi: "lo lắng / sự lo lắng", ex: "試験《しけん》が 心配《しんぱい》です。", exVi: "Tôi lo về kỳ thi." },
      { id: "l14v-anshin", jp: "安心", reading: "あんしん", vi: "yên tâm / sự yên tâm", ex: "無事《ぶじ》で 安心《あんしん》しました。", exVi: "Bình an nên tôi yên tâm." },
      { id: "l14v-bikkuri", jp: "びっくり", reading: "びっくり", vi: "giật mình / ngạc nhiên (thường đi với する)", ex: "大《おお》きさに びっくりしました。", exVi: "Tôi ngạc nhiên vì độ lớn của nó." },
      { id: "l14v-gakkari", jp: "がっかり", reading: "がっかり", vi: "thất vọng (khi kỳ vọng bị hụt)", ex: "満室《まんしつ》で がっかりしました。", exVi: "Hết phòng nên tôi thất vọng." },
      { id: "l14v-manzoku", jp: "満足", reading: "まんぞく", vi: "hài lòng / thỏa mãn", ex: "結果《けっか》に 満足《まんぞく》です。", exVi: "Tôi hài lòng với kết quả." },
      { id: "l14v-kandou", jp: "感動", reading: "かんどう", vi: "cảm động / xúc động sâu sắc", ex: "映画《えいが》に 感動《かんどう》しました。", exVi: "Tôi cảm động vì bộ phim." },
      { id: "l14v-tanoshii-on", jp: "楽しい", reading: "たのしい", vi: "vui / thú vị (ôn Bài 11)", ex: "楽《たの》しい 一日《いちにち》でした。", exVi: "Là một ngày vui." },
    ],
  },
];

export const L14_VERBS: VerbItem[] = [
  { id: "l14vb-niru", jp: "似る", reading: "にる", group: "II", particle: "[Người / vật] に 似る", structure: "[母《はは》] に 似ます", masu: "似ます", te: "似て", usage: "Giống ai / cái gì: người / vật được so giống đi với に — 母に似ています (giống mẹ). Luôn dùng ở dạng 〜ています khi nói ngoại hình giống nhau. Nhóm II bỏ る: にる → にます / にて.", vi: "giống (ngoại hình / tính cách)", ex: "ハナさんは お母《かあ》さんに 似《に》ています。", exVi: "Hana giống mẹ." },
  { id: "l14vb-futoru", jp: "太る", reading: "ふとる", group: "I", particle: "[Người] が 太る", structure: "[人《ひと》] が 太ります", masu: "太ります", te: "太って", usage: "Béo lên / tăng cân: chủ ngữ đi với が hoặc は — 最近太りました. Đối nghĩa là 痩せる. Nói về người khác nên cẩn thận: ふっくらしました là cách nói mềm hơn. Nhóm I đuôi る: ふとる → ふとって.", vi: "béo lên / tăng cân", ex: "最近《さいきん》、少《すこ》し 太《ふと》りました。", exVi: "Dạo này tôi hơi tăng cân." },
  { id: "l14vb-yaseru", jp: "痩せる", reading: "やせる", group: "II", particle: "[Người] が 痩せる", structure: "[人《ひと》] が 痩せます", masu: "痩せます", te: "痩せて", usage: "Gầy đi / giảm cân: 痩せました là lời khen ở Nhật (trông gọn hơn), nhưng đừng dùng khi người kia ốm — lúc đó dùng 元気そうじゃありません. Nhóm II bỏ る: やせる → やせて.", vi: "gầy đi / giảm cân", ex: "運動《うんどう》して 痩《や》せました。", exVi: "Tôi vận động nên đã gầy đi." },
  { id: "l14vb-kanjiru", jp: "感じる", reading: "かんじる", group: "II", particle: "[Cảm giác] を 感じる", structure: "[寒《さむ》さ] を 感じます", masu: "感じます", te: "感じて", usage: "Cảm thấy / cảm nhận: cảm giác đi với を — 寒さを感じます, 優しさを感じました. Danh từ hóa bằng 〜さ (寒さ = cái rét) là cách mô tả nâng cao rất hay dùng. Nhóm II: かんじる → かんじます / かんじて.", vi: "cảm thấy / cảm nhận", ex: "先生《せんせい》の 優《やさ》しさを 感《かん》じました。", exVi: "Tôi cảm nhận được sự dịu dàng của cô." },
  { id: "l14vb-warau", jp: "笑う", reading: "わらう", group: "I", particle: "[Người] が 笑う", structure: "大《おお》きい 声《こえ》で 笑います", masu: "笑います", te: "笑って", usage: "Cười: 笑っています (đang cười) tả trạng thái trong ảnh rất hay. Kanji 笑 cũng là chữ của 笑顔 (えがお = khuôn mặt cười). Nhóm I đuôi う: わらう → わらって.", vi: "cười", ex: "写真《しゃしん》の 中《なか》で 笑《わら》っています。", exVi: "Trong ảnh, bạn ấy đang cười." },
  { id: "l14vb-naku", jp: "泣く", reading: "なく", group: "I", particle: "[Người] が 泣く", structure: "[悲《かな》しくて] 泣きます", masu: "泣きます", te: "泣いて", usage: "Khóc: hay đi với lý do nối tính từ — 悲しくて泣きました, 嬉しくて泣きました (khóc vì vui cũng dùng 泣く). Nhóm I đuôi く: なく → ないて.", vi: "khóc", ex: "感動《かんどう》して 泣《な》きました。", exVi: "Tôi cảm động nên đã khóc." },
  { id: "l14vb-odoroku", jp: "驚く", reading: "おどろく", group: "I", particle: "[Việc] に 驚く", structure: "[大《おお》きさ] に 驚きます", masu: "驚きます", te: "驚いて", usage: "Ngạc nhiên vì điều gì: điều gây ngạc nhiên đi với に — 大きさに驚きました. Gần nghĩa với びっくりする (Bài này ở phần từ vựng), 驚く trang trọng hơn một chút. Nhóm I đuôi く: おどろく → おどろいて.", vi: "ngạc nhiên / kinh ngạc", ex: "お城《しろ》の 大《おお》きさに 驚《おどろ》きました。", exVi: "Tôi ngạc nhiên trước độ lớn của lâu đài." },
  { id: "l14vb-kuraberu", jp: "比べる", reading: "くらべる", group: "II", particle: "[A] と [B] を 比べる / [A] を [B] と 比べる", structure: "[東京《とうきょう》] と [京都《きょうと》] を 比べます", masu: "比べます", te: "比べて", usage: "So sánh hai thứ: hai đối tượng nối bằng と — 東京と京都を比べます. Đây là động từ đứng sau mọi mẫu so sánh của bài: 比べてみると… (so thử thì…). Nhóm II bỏ る: くらべる → くらべて.", vi: "so sánh", ex: "二《ふた》つの 部屋《へや》を 比《くら》べます。", exVi: "Tôi so sánh hai căn phòng." },
  { id: "l14vb-chigau", jp: "違う", reading: "ちがう", group: "I", particle: "[A] は [B] と 違う", structure: "[日本《にほん》] は [ベトナム] と 違います", masu: "違います", te: "違って", usage: "Khác nhau: A は B と違います (A khác B). Cũng là câu cửa miệng phủ nhận lịch sự: 違います (không phải đâu) khi ai đoán sai về mình. Nhóm I đuôi う: ちがう → ちがって.", vi: "khác / khác nhau", ex: "日本《にほん》の 夏《なつ》は ベトナムと 違《ちが》います。", exVi: "Mùa hè Nhật khác với Việt Nam." },
  { id: "l14vb-medatsu", jp: "目立つ", reading: "めだつ", group: "I", particle: "[Người / vật] が 目立つ", structure: "[赤《あか》い コート] が 目立ちます", masu: "目立ちます", te: "目立って", usage: "Nổi bật / dễ thấy: thứ nổi bật đi với が — 赤いコートが目立ちます. Dùng khi mô tả người / vật dễ nhận ra trong đám đông, rất tiện khi hẹn gặp nhau. Nhóm I đuôi つ: めだつ → めだって.", vi: "nổi bật / dễ nhận ra", ex: "赤《あか》い マフラーが 目立《めだ》ちます。", exVi: "Chiếc khăn quàng đỏ rất nổi bật." },
];

export const L14_KANJI: KanjiItem[] = [
  { char: "顔", on: "ガン", kun: "かお", vi: "khuôn mặt", compounds: [ { jp: "顔", reading: "かお", vi: "khuôn mặt", inLesson: true }, { jp: "笑顔", reading: "えがお", vi: "khuôn mặt cười", inLesson: false } ]},
  { char: "髪", on: "ハツ", kun: "かみ", vi: "tóc", compounds: [ { jp: "髪", reading: "かみ", vi: "tóc", inLesson: true }, { jp: "髪型", reading: "かみがた", vi: "kiểu tóc", inLesson: true } ]},
  { char: "目", on: "モク", kun: "め", vi: "mắt", compounds: [ { jp: "目", reading: "め", vi: "mắt", inLesson: true }, { jp: "目立つ", reading: "めだつ", vi: "nổi bật", inLesson: true } ]},
  { char: "若", on: "ジャク", kun: "わか・い", vi: "trẻ", compounds: [ { jp: "若い", reading: "わかい", vi: "trẻ", inLesson: true } ]},
  { char: "優", on: "ユウ", kun: "やさ・しい", vi: "dịu dàng / ưu tú", compounds: [ { jp: "優しい", reading: "やさしい", vi: "dịu dàng", inLesson: true }, { jp: "優先席", reading: "ゆうせんせき", vi: "ghế ưu tiên (Bài 13)", inLesson: true } ]},
  { char: "明", on: "メイ", kun: "あか・るい", vi: "sáng / vui vẻ", compounds: [ { jp: "明るい", reading: "あかるい", vi: "vui vẻ / sáng", inLesson: true }, { jp: "明日", reading: "あした", vi: "ngày mai (Bài 1)", inLesson: true } ]},
  { char: "親", on: "シン", kun: "おや", vi: "cha mẹ / thân", compounds: [ { jp: "親切", reading: "しんせつ", vi: "tốt bụng", inLesson: true } ]},
  { char: "切", on: "セツ", kun: "き・る", vi: "cắt / thiết", compounds: [ { jp: "親切", reading: "しんせつ", vi: "tốt bụng", inLesson: true }, { jp: "切手", reading: "きって", vi: "tem thư (Bài 8)", inLesson: true } ]},
  { char: "真", on: "シン", kun: "ま", vi: "thật (trong 真面目)", compounds: [ { jp: "真面目", reading: "まじめ", vi: "nghiêm túc", inLesson: true }, { jp: "写真", reading: "しゃしん", vi: "ảnh (Bài 11)", inLesson: true } ]},
  { char: "面", on: "メン", kun: "おもて", vi: "mặt / bề mặt", compounds: [ { jp: "真面目", reading: "まじめ", vi: "nghiêm túc", inLesson: true }, { jp: "面接", reading: "めんせつ", vi: "phỏng vấn (Bài 9)", inLesson: true } ]},
  { char: "軽", on: "ケイ", kun: "かる・い", vi: "nhẹ", compounds: [ { jp: "軽い", reading: "かるい", vi: "nhẹ", inLesson: true } ]},
  { char: "重", on: "ジュウ", kun: "おも・い", vi: "nặng", compounds: [ { jp: "重い", reading: "おもい", vi: "nặng", inLesson: true }, { jp: "大切", reading: "たいせつ", vi: "quan trọng (Bài 10)", inLesson: false } ]},
  { char: "厚", on: "コウ", kun: "あつ・い", vi: "dày", compounds: [ { jp: "厚い", reading: "あつい", vi: "dày", inLesson: true } ]},
  { char: "薄", on: "ハク", kun: "うす・い", vi: "mỏng", compounds: [ { jp: "薄い", reading: "うすい", vi: "mỏng", inLesson: true } ]},
  { char: "丸", on: "ガン", kun: "まる・い", vi: "tròn", compounds: [ { jp: "丸い", reading: "まるい", vi: "tròn", inLesson: true } ]},
  { char: "広", on: "コウ", kun: "ひろ・い", vi: "rộng", compounds: [ { jp: "広い", reading: "ひろい", vi: "rộng", inLesson: true } ]},
  { char: "狭", on: "キョウ", kun: "せま・い", vi: "hẹp", compounds: [ { jp: "狭い", reading: "せまい", vi: "hẹp", inLesson: true } ]},
  { char: "嬉", on: "キ", kun: "うれ・しい", vi: "vui mừng", compounds: [ { jp: "嬉しい", reading: "うれしい", vi: "vui mừng", inLesson: true } ]},
  { char: "悲", on: "ヒ", kun: "かな・しい", vi: "buồn", compounds: [ { jp: "悲しい", reading: "かなしい", vi: "buồn", inLesson: true } ]},
  { char: "笑", on: "ショウ", kun: "わら・う", vi: "cười", compounds: [ { jp: "笑う", reading: "わらう", vi: "cười", inLesson: true }, { jp: "笑顔", reading: "えがお", vi: "khuôn mặt cười", inLesson: false } ]},
];

export const L14_CANDO: { jp: string; vi: string }[] = [
  { jp: "人《ひと》の 外見《がいけん》と 性格《せいかく》が 詳《くわ》しく 言《い》えます。", vi: "Mô tả chi tiết được ngoại hình và tính cách của một người: chiều cao, tóc, kính, tính cách." },
  { jp: "物《もの》や 部屋《へや》を 比《くら》べて、感想《かんそう》が 言《い》えます。", vi: "So sánh được đồ vật, phòng ở và nói cảm nhận bằng 〜より, 〜ほど〜ない, 〜すぎます." },
  { jp: "初《はじ》めての 人《ひと》を 友達《ともだち》に 紹介《しょうかい》できます。", vi: "Giới thiệu được một người mới cho bạn bè bằng mô tả: ai, trông thế nào, đang mặc / đeo gì (〜ています)." },
  { jp: "気持《きも》ちを 詳《くわ》しく 表現《ひょうげん》できます。", vi: "Diễn đạt được cảm xúc chi tiết: 嬉しい, 悲しい, 心配, 安心, びっくり, がっかり, 満足, 感動." },
  { jp: "見《み》た 目《め》の 印象《いんしょう》が 〜そうです・〜みたいです で 言《い》えます。", vi: "Nói được ấn tượng bằng mắt thấy bằng 〜そうです (vẻ ngoài) và 〜みたいです (như là)." },
];

export const L14_GRAMMAR: GrammarItem[] = [
  {
    id: "l14g-hodo",
    title: "Không bằng: A は B ほど 〜ない",
    formula: "A は B ほど + tính từ / động từ phủ định",
    useVi: "Cách nói 'A không ~ bằng B' mềm hơn phủ định thẳng: 京都は東京ほどにぎやかじゃありません (Kyoto không nhộn nhịp bằng Tokyo). Đây là mẫu so sánh bắt buộc của N4 mà các bài trước chưa có.",
    examples: [
      { jp: "今年《ことし》は 去年《きょねん》ほど 寒《さむ》くありません。", vi: "Năm nay không rét bằng năm ngoái." },
      { jp: "この 部屋《へや》は 前《まえ》の 部屋《へや》ほど 広《ひろ》くありません。", vi: "Phòng này không rộng bằng phòng trước." },
      { jp: "私《わたし》は ハナさんほど 真面目《まじめ》じゃありません。", vi: "Tôi không nghiêm túc bằng Hana." },
    ],
    dialogueJp: "この アパートは 駅前《えきまえ》の アパートほど 高《たか》くありませんね。",
    dialogueVi: "Căn hộ này không đắt bằng căn hộ trước ga. (Hội thoại 4)",
  },
  {
    id: "l14g-sugiru-deep",
    title: "Quá mức học sâu: 〜すぎます (người & vật)",
    formula: "Động từ / tính từ (bỏ đuôi) + すぎます → すぎて / すぎる",
    useVi: "Ôn từ Bài 5 và 12, nay dùng cho mô tả người và vật kèm hệ quả: この鞄は重すぎます (cặp này nặng quá), 心配しすぎます (lo quá). Dạng nối câu là 〜すぎて: 嬉しすぎて泣きました.",
    examples: [
      { jp: "この 本《ほん》は 厚《あつ》すぎます。", vi: "Quyển sách này dày quá." },
      { jp: "山田《やまだ》さんは 真面目《まじめ》すぎて、少《すこ》し 疲《つか》れるでしょう。", vi: "Yamada nghiêm túc quá nên chắc hơi mệt." },
      { jp: "嬉《うれ》しすぎて、泣《な》きました。", vi: "Vui quá nên tôi đã khóc." },
    ],
    dialogueJp: "荷物《にもつ》が 重《おも》すぎます。軽《かる》い スーツケースが 欲《ほ》しいです。",
    dialogueVi: "Hành lý nặng quá. Tôi muốn một vali nhẹ. (Hội thoại 5)",
  },
  {
    id: "l14g-yasui-nikui",
    title: "Dễ / khó làm: 〜やすい ・ 〜にくい",
    formula: "Động từ thể ます (bỏ ます) + やすい / にくい",
    useVi: "\"Dễ ~ / khó ~\": この部屋は住みやすいです (phòng này dễ ở), この本は読みにくいです (sách này khó đọc), 先生は話しかけやすいです (cô dễ bắt chuyện). Bản thân 〜やすい・〜にくい biến đổi như tính từ い.",
    examples: [
      { jp: "この 町《まち》は 住《す》みやすいです。", vi: "Khu phố này dễ sống." },
      { jp: "厚《あつ》い 本《ほん》は 読《よ》みにくいです。", vi: "Sách dày thì khó đọc." },
      { jp: "田中《たなか》先生《せんせい》は 話《はな》しかけやすいです。", vi: "Cô Tanaka dễ bắt chuyện." },
    ],
    dialogueJp: "この アパートは 駅《えき》に 近《ちか》くて、住《す》みやすいです。",
    dialogueVi: "Căn hộ này gần ga, dễ ở. (Hội thoại 4)",
  },
  {
    id: "l14g-sou-deep",
    title: "Vẻ ngoài học sâu: 〜そうです (tính từ)",
    formula: "Tính từ い (bỏ い) + そうです ・ Tính từ な + そうです",
    useVi: "Ôn từ Bài 12, nay áp vào mô tả người và vật: 優しそうです (trông dịu dàng), 元気そうです (trông khỏe). Hai ngoại lệ bắt buộc nhớ: いい → よさそうです, ない → なさそうです.",
    examples: [
      { jp: "山田《やまだ》さんは 優《やさ》しそうです。", vi: "Yamada trông có vẻ dịu dàng." },
      { jp: "この ケーキは 美味《おい》しそうです。", vi: "Cái bánh này trông có vẻ ngon." },
      { jp: "ハナさんは 元気《げんき》そうです。", vi: "Hana trông có vẻ khỏe." },
    ],
    dialogueJp: "新《あたら》しい 先生《せんせい》は 優《やさ》しそうです、と 山田《やまだ》さんが 言《い》っていたよ。",
    dialogueVi: "Cô giáo mới trông có vẻ dịu dàng. (Hội thoại 1)",
  },
  {
    id: "l14g-mitai",
    title: "Như là: 〜みたいです",
    formula: "Danh từ / Thể thường + みたいです",
    useVi: "\"Giống như / như là ~\": ví von khi mô tả — 彼女は女優みたいです (cô ấy như diễn viên), この部屋はホテルみたいです. Nói thường ngày dùng rất nhiều; văn viết trang trọng dùng 〜ようです (Bài 15).",
    examples: [
      { jp: "この 部屋《へや》は ホテルみたいです。", vi: "Căn phòng này như khách sạn." },
      { jp: "山田《やまだ》さんは スポーツ選手《せんしゅ》みたいです。", vi: "Yamada trông như vận động viên." },
      { jp: "今日《きょう》は 春《はる》みたいに 暖《あたた》かいです。", vi: "Hôm nay ấm như mùa xuân." },
    ],
    dialogueJp: "髪《かみ》が 長《なが》くて、モデルみたいですね。",
    dialogueVi: "Tóc dài, trông như người mẫu nhỉ. (Hội thoại 2)",
  },
  {
    id: "l14g-kute-chain",
    title: "Nối nhiều tính từ: 〜くて / 〜で (chuỗi mô tả)",
    formula: "Tính từ い → 〜くて、… ・ Tính từ な → 〜で、… (nối 2–3 lớp)",
    useVi: "Ôn từ Bài 4, 6, 12 — nay nối 3 lớp mô tả trong một câu, đúng cách người Nhật giới thiệu người: 山田さんは背が高くて、真面目で、優しいです. Tính từ cuối cùng mới mang です / ます.",
    examples: [
      { jp: "山田《やまだ》さんは 背《せ》が 高《たか》くて、真面目《まじめ》で、優《やさ》しいです。", vi: "Yamada cao, nghiêm túc và dịu dàng." },
      { jp: "この 町《まち》は 静《しず》かで、自然《しぜん》が 多《おお》くて、住《す》みやすいです。", vi: "Khu phố này yên tĩnh, nhiều thiên nhiên, dễ sống." },
      { jp: "ハナさんは 明《あか》るくて、親切《しんせつ》で、人気《にんき》が あります。", vi: "Hana vui vẻ, tốt bụng và được yêu thích." },
    ],
    dialogueJp: "山田《やまだ》さんは 背《せ》が 高《たか》くて、真面目《まじめ》で、優《やさ》しい 人《ひと》です。",
    dialogueVi: "Yamada là người cao, nghiêm túc và dịu dàng. (Hội thoại 1)",
  },
  {
    id: "l14g-ba-hodo",
    title: "Càng ~ càng ~: 〜ば〜ほど",
    formula: "Thể ば + (lặp lại từ) + ほど + tính từ",
    useVi: "\"Càng ~ càng ~\": 日本語は勉強すればするほど面白いです (tiếng Nhật càng học càng thú vị), 練習すればするほど上手になります. Mẫu mô tả mức độ kinh điển của N4.",
    examples: [
      { jp: "日本語《にほんご》は 勉強《べんきょう》すれば するほど 面白《おもしろ》いです。", vi: "Tiếng Nhật càng học càng thú vị." },
      { jp: "この 本《ほん》は 読《よ》めば 読《よ》むほど 感動《かんどう》します。", vi: "Quyển sách này càng đọc càng cảm động." },
      { jp: "町《まち》は 駅《えき》に 近《ちか》ければ 近《ちか》いほど 便利《べんり》です。", vi: "Khu phố càng gần ga càng tiện." },
    ],
    dialogueJp: "日本語《にほんご》は 練習《れんしゅう》すれば するほど 上手《じょうず》に なりますよ。",
    dialogueVi: "Tiếng Nhật càng luyện càng giỏi đấy. (Hội thoại 6)",
  },
  {
    id: "l14g-teiru-desc",
    title: "Mô tả người bằng trạng thái: 〜ています + は〜が",
    formula: "[Người] は [Đồ đang mặc / đeo] を 〜ています ・ [Người] は [Bộ phận] が [Tính từ] です",
    useVi: "Hai khung mô tả người bắt buộc thuộc: (1) 眼鏡をかけています / 赤い服を着ています (đang đeo kính / đang mặc áo đỏ — trạng thái hiện tại); (2) 彼は背が高いです / 髪が長いです (chủ đề là người, bộ phận đi với が). Thiếu hai khung này thì không mô tả người được.",
    examples: [
      { jp: "ハナさんは 眼鏡《めがね》を かけています。", vi: "Hana đang đeo kính." },
      { jp: "山田《やまだ》さんは 背《せ》が 高《たか》くて、髪《かみ》が 短《みじか》いです。", vi: "Yamada cao và tóc ngắn." },
      { jp: "あの 人《ひと》は 青《あお》い コートを 着《き》ています。", vi: "Người kia đang mặc áo khoác xanh." },
    ],
    dialogueJp: "ハナさんは 髪《かみ》が 長《なが》くて、眼鏡《めがね》を かけています。",
    dialogueVi: "Hana tóc dài và đang đeo kính. (Hội thoại 2)",
  },
];

export const L14_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "優《やさ》しいは「易《やさ》しい」と 同《おな》じです。",
    right: "優《やさ》しい (dịu dàng) と 易《やさ》しい (dễ) は 違《ちが》います。",
    why: "Cùng đọc やさしい nhưng khác kanji và khác nghĩa hẳn: 優しい = dịu dàng (tính cách người), 易しい = dễ (mức độ bài tập). Nhầm hai chữ này là lỗi kanji kinh điển của N4.",
  },
  {
    wrong: "山田《やまだ》さんは 背《せ》は 高《たか》いです。",
    right: "山田《やまだ》さんは 背《せ》が 高《たか》いです。",
    why: "Khung mô tả bộ phận: chủ đề lớn đi với は, bộ phận đi với が — 彼は背が高い, 髪が長い, 目が大きい. Không dùng hai は liên tiếp trong khung này.",
  },
  {
    wrong: "京都《きょうと》は 東京《とうきょう》より にぎやかじゃありません。",
    right: "京都《きょうと》は 東京《とうきょう》ほど にぎやかじゃありません。",
    why: "Nói 'không ~ bằng' phải dùng 〜ほど + phủ định. 〜より + phủ định nghe rất gượng và sai mẫu so sánh chuẩn của N4.",
  },
  {
    wrong: "この ケーキは 美味《おい》しいそうです。",
    right: "この ケーキは 美味《おい》しそうです。",
    why: "〜そうです (vẻ ngoài) gắn vào tính từ đã BỎ đuôi い: 美味しい → 美味しそうです. Giữ nguyên しい rồi thêm そうです là sai cấu trúc (dạng đó là 〜だそうです truyền đạt, Bài 15).",
  },
];

export const L14_DIALOGUES: Dialogue[] = [
  {
    id: "l14d1",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Mô tả bạn cùng lớp mới",
    scene: "Linh mô tả bạn cùng lớp mới chuyển đến — Yamada Ken — cho Hana nghe.",
    prepWordIds: ["l14v-se-ga-takai", "l14v-majime", "l14v-yasashii"],
    lines: [
      { who: "student", jp: "新《あたら》しい クラスメートの 山田《やまだ》さん、知《し》っている？", vi: "Bạn biết Yamada, bạn cùng lớp mới không?" },
      { who: "teacher", jp: "知《し》らない。どんな 人《ひと》？", vi: "Chưa biết. Là người thế nào?" },
      { who: "student", jp: "山田《やまだ》さんは 背《せ》が 高《たか》くて、真面目《まじめ》で、優《やさ》しい 人《ひと》です。身長《しんちょう》は 百七十五《ひゃくななじゅうご》センチで、髪《かみ》が 短《みじか》いです。", vi: "Yamada cao, nghiêm túc và dịu dàng. Chiều cao 175 cm, tóc ngắn." },
      { who: "teacher", jp: "眼鏡《めがね》を かけている？", vi: "Có đeo kính không?" },
      { who: "student", jp: "ううん、かけていないよ。新《あたら》しい 先生《せんせい》は 優《やさ》しそうです、と 山田《やまだ》さんが 言《い》っていたよ。", vi: "Không, không đeo. Yamada nói là cô giáo mới trông có vẻ dịu dàng đấy." },
      { who: "teacher", jp: "スポーツ選手《せんしゅ》みたいだね。人気《にんき》が ありそう。", vi: "Trông như vận động viên nhỉ. Chắc sẽ được yêu thích." },
    ],
  },
  {
    id: "l14d2",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Tìm người trong ảnh",
    scene: "Hai bạn xem ảnh lớp, Linh phải chỉ ra Hana đang ở đâu trong ảnh bằng mô tả.",
    prepWordIds: ["l14v-kami", "l14v-megane", "l14vb-warau"],
    lines: [
      { who: "student", jp: "この 写真《しゃしん》の ハナさんは どれ？", vi: "Hana trong ảnh này là người nào?" },
      { who: "teacher", jp: "ハナさんは 髪《かみ》が 長《なが》くて、眼鏡《めがね》を かけています。赤《あか》い セーターを 着《き》ている 人《ひと》だよ。", vi: "Hana tóc dài và đang đeo kính. Là người đang mặc áo len đỏ đấy." },
      { who: "student", jp: "ああ、この 笑《わら》っている 人《ひと》だね。髪《かみ》が 長《なが》くて、モデルみたいですね。", vi: "À, là người đang cười này nhỉ. Tóc dài, trông như người mẫu." },
      { who: "teacher", jp: "そうそう。隣《となり》の 人《ひと》は お母《かあ》さんに 似《に》ていると よく 言《い》われるよ。", vi: "Đúng đúng. Người bên cạnh hay được nói là giống mẹ đấy." },
      { who: "student", jp: "みんな 嬉《うれ》しそうだね。楽《たの》しい 一日《いちにち》だったね。", vi: "Mọi người trông vui nhỉ. Là một ngày vui thật." },
    ],
  },
  {
    id: "l14d3",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Mô tả quê hương cho cô nghe",
    scene: "Linh mô tả quê của mình ở Việt Nam và so sánh với Tokyo.",
    prepWordIds: ["l14v-inaka", "l14v-shizen", "l14vb-chigau"],
    lines: [
      { who: "student", jp: "先生《せんせい》、私《わたし》の 田舎《いなか》は 東京《とうきょう》と 全然《ぜんぜん》 違《ちが》います。", vi: "Cô ơi, quê em hoàn toàn khác Tokyo ạ." },
      { who: "teacher", jp: "どんな 所《ところ》ですか。", vi: "Là nơi như thế nào?" },
      { who: "student", jp: "静《しず》かで、自然《しぜん》が 多《おお》くて、住《す》みやすいです。でも、東京《とうきょう》ほど にぎやかじゃありません。", vi: "Yên tĩnh, nhiều thiên nhiên, dễ sống ạ. Nhưng không nhộn nhịp bằng Tokyo." },
      { who: "teacher", jp: "懐《なつ》かしいでしょう。", vi: "Chắc em nhớ quê lắm nhỉ." },
      { who: "student", jp: "はい。時々《ときどき》 寂《さび》しく なりますが、写真《しゃしん》を 見《み》ると 安心《あんしん》します。", vi: "Vâng ạ. Thỉnh thoảng em thấy cô đơn, nhưng xem ảnh thì yên tâm hơn." },
    ],
  },
  {
    id: "l14d4",
    studentName: "リン",
    partnerName: "不動産屋",
    title: "So sánh hai căn phòng đi xem nhà",
    scene: "Linh xem hai căn hộ với môi giới và so sánh để chọn (ôn Bài 4: nhà ở).",
    prepWordIds: ["l14v-semai", "l14v-hiroi", "l14vb-kuraberu"],
    lines: [
      { who: "student", jp: "二《ふた》つの 部屋《へや》を 比《くら》べたいです。一《ひと》つ目《め》は 何畳《なんじょう》ですか。", vi: "Tôi muốn so sánh hai căn phòng. Căn thứ nhất mấy chiếu tatami ạ?" },
      { who: "teacher", jp: "一《ひと》つ目《め》は 六畳《ろくじょう》で、駅《えき》に 近《ちか》いです。二《ふた》つ目《め》は 八畳《はちじょう》で、少《すこ》し 遠《とお》いです。", vi: "Căn thứ nhất 6 chiếu, gần ga. Căn thứ hai 8 chiếu, hơi xa." },
      { who: "student", jp: "この アパートは 駅前《えきまえ》の アパートほど 高《たか》くありませんね。でも、六畳《ろくじょう》は 少《すこ》し 狭《せま》そうです。", vi: "Căn hộ này không đắt bằng căn trước ga nhỉ. Nhưng 6 chiếu trông hơi hẹp." },
      { who: "teacher", jp: "八畳《はちじょう》の 部屋《へや》は 広《ひろ》くて、明《あか》るくて、静《しず》かですよ。", vi: "Phòng 8 chiếu rộng, sáng và yên tĩnh đấy." },
      { who: "student", jp: "この アパートは 駅《えき》に 近《ちか》くて、住《す》みやすいです。八畳《はちじょう》の 部屋《へや》に します。", vi: "Căn hộ này gần ga, dễ ở. Tôi chọn phòng 8 chiếu." },
    ],
  },
  {
    id: "l14d5",
    studentName: "リン",
    partnerName: "店員",
    title: "Mô tả đồ muốn mua: cặp nhẹ và mỏng",
    scene: "Linh vào cửa hàng mô tả chiếc cặp và quyển sách mình cần (ôn Bài 6: mua sắm).",
    prepWordIds: ["l14v-karui", "l14v-omoi", "l14v-usui"],
    lines: [
      { who: "student", jp: "すみません、軽《かる》い 鞄《かばん》を 探《さが》しています。今《いま》の 鞄《かばん》は 荷物《にもつ》が 重《おも》すぎます。軽《かる》い スーツケースが 欲《ほ》しいです。", vi: "Xin lỗi, tôi đang tìm cặp nhẹ. Cặp hiện tại hành lý nặng quá. Tôi muốn một vali nhẹ." },
      { who: "teacher", jp: "この 鞄《かばん》は 軽《かる》くて、四角《しかく》くて、使《つか》いやすいですよ。", vi: "Cái cặp này nhẹ, vuông và dễ dùng đấy." },
      { who: "student", jp: "薄《うす》い 本《ほん》が 入《はい》りますか。厚《あつ》い 辞書《じしょ》も 入《い》れたいです。", vi: "Có để vừa sách mỏng không? Tôi cũng muốn cho từ điển dày vào." },
      { who: "teacher", jp: "入《はい》ります。柔《やわ》らかいですが、丈夫《じょうぶ》です。", vi: "Vừa đấy. Tuy mềm nhưng bền." },
      { who: "student", jp: "じゃあ、これに します。色《いろ》は 地味《じみ》すぎず、目立《めだ》ちすぎないのが いいです。", vi: "Vậy tôi lấy cái này. Màu đừng quá trầm, cũng đừng nổi bật quá là được." },
    ],
  },
  {
    id: "l14d6",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Nhận xét sau khi đọc xong một quyển sách",
    scene: "Linh kể cho cô nghe cảm nhận về quyển tiểu thuyết vừa đọc xong.",
    prepWordIds: ["l14v-kandou", "l14v-kanashii", "l14vb-naku"],
    lines: [
      { who: "student", jp: "先生《せんせい》、昨日《きのう》 読《よ》んだ 小説《しょうせつ》に 感動《かんどう》しました。", vi: "Cô ơi, em cảm động vì quyển tiểu thuyết đọc hôm qua ạ." },
      { who: "teacher", jp: "どんな 話《はなし》ですか。", vi: "Là câu chuyện như thế nào?" },
      { who: "student", jp: "悲《かな》しいですが、とても いい 話《はなし》です。この 本《ほん》は 読《よ》めば 読《よ》むほど 感動《かんどう》します。最後《さいご》は 嬉《うれ》しくて 泣《な》きました。", vi: "Buồn nhưng là câu chuyện rất hay ạ. Quyển sách này càng đọc càng cảm động. Cuối truyện em vui quá nên đã khóc." },
      { who: "teacher", jp: "いいですね。日本語《にほんご》は 練習《れんしゅう》すれば するほど 上手《じょうず》に なりますよ。リンさんは 真面目《まじめ》ですから、心配《しんぱい》いりません。", vi: "Hay nhỉ. Tiếng Nhật càng luyện càng giỏi đấy. Linh nghiêm túc nên không cần lo đâu." },
      { who: "student", jp: "ありがとうございます。満足《まんぞく》できるまで 頑張《がんば》ります。", vi: "Em cảm ơn cô ạ. Em sẽ cố gắng đến khi hài lòng." },
    ],
  },
];

export const L14_LISTENING: ListeningItem[] = [
  { id: "l14l1", title: "Nghe 1 · Mô tả bạn mới", jp: "山田《やまだ》さんは 背《せ》が 高《たか》くて、髪《かみ》が 短《みじか》いです。真面目《まじめ》で、優《やさ》しい 人《ひと》です。", vi: "Yamada cao, tóc ngắn. Là người nghiêm túc và dịu dàng.", question: "Yamada là người thế nào?", options: ["Thấp, tóc dài, cứng đầu", "Cao, tóc ngắn, nghiêm túc và dịu dàng", "Trẻ, đeo kính, vui tươi"], answer: 1, explain: "背が高くて、髪が短い、真面目で優しい — cao, tóc ngắn, nghiêm túc, dịu dàng." },
  { id: "l14l2", title: "Nghe 2 · Tìm người ở ga", jp: "駅《えき》で 待《ま》っています。赤《あか》い コートを 着《き》ていて、眼鏡《めがね》を かけています。鞄《かばん》は 大《おお》きくて 四角《しかく》いです。", vi: "Tôi đang đợi ở ga. Đang mặc áo khoác đỏ và đeo kính. Cặp to và vuông.", question: "Người cần tìm đang mặc / đeo gì?", options: ["Áo len đỏ, không đeo kính", "Áo khoác đỏ và đeo kính", "Yukata và kính râm"], answer: 1, explain: "赤いコートを着ていて、眼鏡をかけています — mặc áo khoác đỏ, đeo kính (mẫu 〜ています của bài)." },
  { id: "l14l3", title: "Nghe 3 · So sánh hai thành phố", jp: "京都《きょうと》は 東京《とうきょう》ほど にぎやかじゃありません。でも、静《しず》かで、自然《しぜん》が 多《おお》くて、住《す》みやすいです。", vi: "Kyoto không nhộn nhịp bằng Tokyo. Nhưng yên tĩnh, nhiều thiên nhiên, dễ sống.", question: "Kyoto khác Tokyo thế nào?", options: ["Nhộn nhịp hơn Tokyo", "Không nhộn nhịp bằng nhưng yên tĩnh, dễ sống", "Đắt hơn và bất tiện"], answer: 1, explain: "東京ほどにぎやかじゃありません — không nhộn nhịp bằng Tokyo (mẫu 〜ほど〜ない)." },
  { id: "l14l4", title: "Nghe 4 · Cảm xúc khi đỗ kỳ thi", jp: "試験《しけん》に 合格《ごうかく》しました。とても 嬉《うれ》しかったです。心配《しんぱい》でしたが、今《いま》は 安心《あんしん》しました。", vi: "Tôi đã đỗ kỳ thi. Rất vui mừng. Đã lo lắng nhưng giờ yên tâm rồi.", question: "Người nói cảm thấy thế nào sau khi đỗ?", options: ["Thất vọng", "Vui mừng và yên tâm", "Cô đơn"], answer: 1, explain: "嬉しかった、安心しました — vui mừng và yên tâm." },
  { id: "l14l5", title: "Nghe 5 · Mô tả một căn phòng", jp: "この 部屋《へや》は 八畳《はちじょう》で、広《ひろ》くて 明《あか》るいです。前《まえ》の 部屋《へや》より 静《しず》かで、住《す》みやすいです。", vi: "Phòng này 8 chiếu, rộng và sáng. Yên tĩnh hơn phòng trước, dễ ở.", question: "Phòng này mấy chiếu và thế nào?", options: ["6 chiếu, hẹp và tối", "8 chiếu, rộng, sáng, yên tĩnh", "10 chiếu, ồn ào"], answer: 1, explain: "八畳で、広くて明るい、前の部屋より静か — 8 chiếu, rộng, sáng, yên tĩnh hơn phòng trước." },
  { id: "l14l6", title: "Nghe 6 · Trông có vẻ ngon", jp: "この ケーキは 美味《おい》しそうです。クリームが 柔《やわ》らかそうで、甘《あま》すぎないでしょう。", vi: "Cái bánh này trông có vẻ ngon. Kem trông mềm và chắc không ngọt quá.", question: "Người nói nhận xét bánh thế nào?", options: ["Trông ngon, kem mềm, chắc không ngọt quá", "Trông cứng và nhạt", "Đã ăn và rất thất vọng"], answer: 0, explain: "美味しそうです、柔らかそうです — trông ngon, trông mềm (mẫu 〜そうです bỏ đuôi い)." },
  { id: "l14l7", title: "Nghe 7 · Càng học càng thú vị", jp: "日本語《にほんご》は 勉強《べんきょう》すれば するほど 面白《おもしろ》いです。難《むずか》しいですが、読《よ》めば 読《よ》むほど 分《わ》かります。", vi: "Tiếng Nhật càng học càng thú vị. Tuy khó nhưng càng đọc càng hiểu.", question: "Người nói thấy tiếng Nhật thế nào?", options: ["Càng học càng chán", "Càng học càng thú vị", "Học mãi không hiểu"], answer: 1, explain: "勉強すればするほど面白いです — càng học càng thú vị (mẫu 〜ば〜ほど)." },
  { id: "l14l8", title: "Nghe 8 · Giống mẹ", jp: "ハナさんは お母《かあ》さんに 似《に》ています。髪《かみ》が 長《なが》くて、笑顔《えがお》が 優《やさ》しいです。性格《せいかく》も 明《あか》るいです。", vi: "Hana giống mẹ. Tóc dài, nụ cười dịu dàng. Tính cách cũng vui vẻ.", question: "Hana giống ai và giống ở điểm nào?", options: ["Giống bố, ở chiều cao", "Giống mẹ, tóc dài, nụ cười dịu dàng, tính vui vẻ", "Giống chị, ở kiểu tóc"], answer: 1, explain: "お母さんに似ています — giống mẹ (động từ 似る của bài)." },
];

export const L14_READING: ReadingData = {
  title: "Người bạn mới và hai thành phố",
  paragraphs: [
    "今年《ことし》、新《あたら》しい クラスメートが 来《き》ました。山田健《やまだけん》さんです。山田《やまだ》さんは 背《せ》が 高《たか》くて、身長《しんちょう》は 百七十五《ひゃくななじゅうご》センチです。髪《かみ》は 短《みじか》くて、眼鏡《めがね》は かけていません。真面目《まじめ》で、優《やさ》しくて、クラスで 人気《にんき》が あります。スポーツ選手《せんしゅ》みたいに 元気《げんき》です。",
    "山田《やまだ》さんは 京都《きょうと》から 来《き》ました。京都《きょうと》は 東京《とうきょう》ほど にぎやかじゃありませんが、静《しず》かで、自然《しぜん》が 多《おお》くて、とても 住《す》みやすい 町《まち》です。東京《とうきょう》は 便利《べんり》ですが、部屋《へや》が 狭《せま》くて、家賃《やちん》が 高《たか》いです。",
    "私《わたし》は 二《ふた》つの 町《まち》を 比《くら》べて、どちらも 好《す》きに なりました。日本語《にほんご》は 勉強《べんきょう》すれば するほど 面白《おもしろ》いです。これからも 山田《やまだ》さんと 一緒《いっしょ》に 頑張《がんば》ります。",
  ],
  questions: [
    { q: "山田《やまだ》さんは どんな 人《ひと》ですか。", options: ["背《せ》が 低《ひく》くて、眼鏡《めがね》を かけています", "背《せ》が 高《たか》くて、真面目《まじめ》で 優《やさ》しいです", "頑固《がんこ》で、静《しず》かです"], answer: 1, explain: "Đoạn 1: 背が高くて、真面目で優しい — cao, nghiêm túc, dịu dàng." },
    { q: "京都《きょうと》は 東京《とうきょう》と 比《くら》べて どうですか。", options: ["東京《とうきょう》より にぎやかです", "東京《とうきょう》ほど にぎやかじゃありませんが、住《す》みやすいです", "東京《とうきょう》と 同《おな》じです"], answer: 1, explain: "Đoạn 2: 東京ほどにぎやかじゃありませんが、住みやすい — không nhộn nhịp bằng nhưng dễ sống." },
    { q: "リンさんは 日本語《にほんご》について どう 言《い》っていますか。", options: ["勉強《べんきょう》すれば するほど 面白《おもしろ》いです", "難《むずか》しすぎて、やめたいです", "ベトナム語《ご》と 同《おな》じです"], answer: 0, explain: "Đoạn 3: 勉強すればするほど面白いです — càng học càng thú vị." },
  ],
};

export const L14_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「真面目」の意味は？", options: ["cứng đầu", "nghiêm túc / chăm chỉ", "vui tươi", "xấu hổ"], answer: 1, explain: "真面目 (まじめ) = nghiêm túc, chăm chỉ, đứng đắn." },
  { type: "Điền vào câu", q: "京都《きょうと》は 東京《とうきょう》 ＿＿ にぎやかじゃありません。", options: ["より", "ほど", "まで", "しか"], answer: 1, explain: "Không ~ bằng: Bほど〜ない — 東京ほどにぎやかじゃありません." },
  { type: "Chọn kanji theo cách đọc", q: "「やさしい」が「dịu dàng」の意味になるのはどれですか。", options: ["易しい", "優しい", "難しい", "嬉しい"], answer: 1, explain: "優しい = dịu dàng. 易しい = dễ — lỗi kanji kinh điển của bài." },
  { type: "Điền vào câu", q: "山田《やまだ》さんは 背《せ》 ＿＿ 高《たか》いです。", options: ["は", "が", "を", "に"], answer: 1, explain: "Khung mô tả bộ phận: chủ đề は, bộ phận が — 背が高い." },
  { type: "Chọn nghĩa", q: "「住みやすい」の意味は？", options: ["khó ở", "dễ ở / dễ sống", "phòng rộng", "gần ga"], answer: 1, explain: "住みやすい = thể ます bỏ ます + やすい = dễ ở." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng với 〜そうです (vẻ ngoài)？", options: ["美味しいそうです", "美味しそうです", "美味しそうだそうです", "美味しいそうでした"], answer: 1, explain: "Tính từ い bỏ い + そうです: 美味しそうです." },
  { type: "Điền vào câu", q: "勉強《べんきょう》すれば する ＿＿ 面白《おもしろ》いです。", options: ["ほど", "より", "だけ", "まで"], answer: 0, explain: "Càng ~ càng ~: 〜ば〜ほど — すればするほど." },
  { type: "Chọn nghĩa", q: "「懐かしい」の意味は？", options: ["hiếm lạ", "hoài niệm / gợi nhớ xưa", "tươi mới", "bình thường"], answer: 1, explain: "懐かしい (なつかしい) = hoài niệm, gợi nhớ kỷ niệm." },
  { type: "Điền vào câu", q: "ハナさんは 眼鏡《めがね》を かけて ＿＿。", options: ["います", "あります", "なります", "そうです"], answer: 0, explain: "Trạng thái đang đeo: かけています." },
  { type: "Chọn kanji theo cách đọc", q: "「せまい」はどれですか。", options: ["広い", "狭い", "薄い", "丸い"], answer: 1, explain: "せまい = 狭い = hẹp, ngược với 広い (rộng)." },
];

export const LESSON14: LessonContent = {
  id: "l14",
  no: 14,
  jpKicker: "描写《びょうしゃ》",
  titleVi: "Mô tả nâng cao",
  headerBlurb:
    "Bài 14 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–13 để ôn lại (ôn xoắn ốc) — Bài 6 và 12 cho so sánh, Bài 12 cho 〜そうです vẻ ngoài, Bài 4 cho việc xem nhà. Đây là bài biến vốn tính từ rải rác ở các bài trước thành khả năng mô tả hoàn chỉnh: người, vật, nơi chốn và cảm xúc.",
  vocabSub:
    "50 từ lõi theo 5 nhóm: mô tả ngoại hình người, mô tả tính cách, mô tả vật & đồ dùng, mô tả nơi chốn & cảnh vật, cảm xúc & đánh giá. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ. Trọng tâm là 似る đi với に (giống ai) và 比べる khi đặt hai thứ lên bàn cân.",
  grammarSub:
    "8 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là mô tả được một người từ ngoại hình đến tính cách, so sánh được hai nơi chốn và nói được cảm xúc chi tiết.",
  numbersTitle: "Số đo mô tả người & phòng",
  numbersSub:
    "Đọc chiều cao bằng 〜センチ, cân nặng bằng 〜キロ, diện tích phòng bằng 〜畳 và các số đo của bạn cùng lớp mới trong bài.",
  numberTables: [
    {
      title: "Số đo của người trong bài",
      rows: [
        { label: "chiều cao Yamada 175 cm", jp: "百七十五センチ", reading: "ひゃくななじゅうごセンチ" },
        { label: "chiều cao trung bình 160 cm", jp: "百六十センチ", reading: "ひゃくろくじゅうセンチ" },
        { label: "cân nặng 65 kg", jp: "六十五キロ", reading: "ろくじゅうごキロ" },
        { label: "cân nặng 50 kg", jp: "五十キロ", reading: "ごじゅうキロ" },
      ],
    },
    {
      title: "Diện tích phòng (〜畳)",
      rows: [
        { label: "phòng 6 chiếu (phòng cũ)", jp: "六畳", reading: "ろくじょう" },
        { label: "phòng 8 chiếu (phòng mới chọn)", jp: "八畳", reading: "はちじょう" },
        { label: "phòng 10 chiếu", jp: "十畳", reading: "じゅうじょう" },
      ],
    },
    {
      title: "Mức độ khi mô tả",
      rows: [
        { label: "rất / vô cùng", jp: "とても", reading: "とても" },
        { label: "khá là", jp: "かなり", reading: "かなり" },
        { label: "một chút", jp: "少し", reading: "すこし" },
        { label: "hoàn toàn không (phủ định)", jp: "全然", reading: "ぜんぜん" },
      ],
    },
  ],
  cando: L14_CANDO,
  vocabGroups: L14_VOCAB_GROUPS,
  verbs: L14_VERBS,
  kanji: L14_KANJI,
  grammar: L14_GRAMMAR,
  mistakes: L14_MISTAKES,
  dialogues: L14_DIALOGUES,
  listening: L14_LISTENING,
  reading: L14_READING,
  quiz: L14_QUIZ,
  allWords: buildAllWords(L14_VOCAB_GROUPS, L14_VERBS),
};

/* ================= BÀI 15 · 意見と予定 (Ý KIẾN, KẾ HOẠCH & DỰ ĐỊNH) =================
   Theo đúng format Bài 1: 50 từ lõi theo 5 nhóm + 10 động từ, kanji chỉ lấy từ
   từ vựng của bài, ngữ pháp nào cũng xuất hiện thật trong hội thoại, ôn xoắn ốc
   Bài 1–14 (Bài 9 〜ために・予定, Bài 11 〜たい, Bài 7/11 〜かもしれません).
   Đây là nhóm ngữ pháp lõi cuối của N4: nói ý kiến, dự định, kinh nghiệm và
   cho / nhận. Số liệu nhất quán cả bài: Linh dự định tốt nghiệp tháng 3 năm sau,
   thi JLPT N4 tháng 7 (mục tiêu 120 điểm), sau tốt nghiệp làm việc ở Nhật 3 năm
   rồi về Việt Nam; đã có kinh nghiệm đi Kyoto (Bài 11) và tắm 温泉. */

export const L15_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l15-y-kien",
    title: "Ý kiến & suy nghĩ",
    items: [
      { id: "l15v-iken", jp: "意見", reading: "いけん", vi: "ý kiến", ex: "意見《いけん》を 言《い》います。", exVi: "Tôi nói ý kiến." },
      { id: "l15v-kangae", jp: "考え", reading: "かんがえ", vi: "ý tưởng / suy nghĩ", ex: "私《わたし》の 考え《かんがえ》です。", exVi: "Đó là suy nghĩ của tôi." },
      { id: "l15v-sansei", jp: "賛成", reading: "さんせい", vi: "tán thành / đồng ý", ex: "その 意見《いけん》に 賛成《さんせい》です。", exVi: "Tôi tán thành ý kiến đó." },
      { id: "l15v-hantai", jp: "反対", reading: "はんたい", vi: "phản đối / ngược lại", ex: "反対《はんたい》の 意見《いけん》も あります。", exVi: "Cũng có ý kiến phản đối." },
      { id: "l15v-kekka", jp: "結果", reading: "けっか", vi: "kết quả", ex: "結果《けっか》に 満足《まんぞく》です。", exVi: "Tôi hài lòng với kết quả." },
      { id: "l15v-shourai", jp: "将来", reading: "しょうらい", vi: "tương lai (của một người)", ex: "将来《しょうらい》の 夢《ゆめ》が あります。", exVi: "Tôi có ước mơ cho tương lai." },
      { id: "l15v-yume", jp: "夢", reading: "ゆめ", vi: "ước mơ / giấc mơ", ex: "夢《ゆめ》は 日本《にほん》で 働《はたら》くことです。", exVi: "Ước mơ của tôi là làm việc ở Nhật." },
      { id: "l15v-mokuhyou", jp: "目標", reading: "もくひょう", vi: "mục tiêu", ex: "目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。", exVi: "Mục tiêu là 120 điểm." },
      { id: "l15v-jishin", jp: "自信", reading: "じしん", vi: "sự tự tin", ex: "自信《じしん》が あります。", exVi: "Tôi có tự tin." },
      { id: "l15v-jibun", jp: "自分", reading: "じぶん", vi: "bản thân mình", ex: "自分《じぶん》で 決《き》めます。", exVi: "Tôi tự mình quyết định." },
    ],
  },
  {
    id: "l15-ke-hoach",
    title: "Kế hoạch & dự định",
    items: [
      { id: "l15v-junbi", jp: "準備", reading: "じゅんび", vi: "sự chuẩn bị", ex: "試験《しけん》の 準備《じゅんび》を します。", exVi: "Tôi chuẩn bị cho kỳ thi." },
      { id: "l15v-sotsugyou", jp: "卒業", reading: "そつぎょう", vi: "việc tốt nghiệp", ex: "来年《らいねん》の 三月《さんがつ》に 卒業《そつぎょう》します。", exVi: "Tôi tốt nghiệp vào tháng 3 năm sau." },
      { id: "l15v-shingaku", jp: "進学", reading: "しんがく", vi: "việc học lên cao hơn", ex: "大学《だいがく》に 進学《しんがく》します。", exVi: "Tôi học lên đại học." },
      { id: "l15v-shuushoku", jp: "就職", reading: "しゅうしょく", vi: "việc xin được việc làm / vào công ty", ex: "日本《にほん》で 就職《しゅうしょく》したいです。", exVi: "Tôi muốn xin việc ở Nhật." },
      { id: "l15v-kekkon", jp: "結婚", reading: "けっこん", vi: "việc kết hôn", ex: "将来《しょうらい》 結婚《けっこん》したいです。", exVi: "Trong tương lai tôi muốn kết hôn." },
      { id: "l15v-ryuugaku", jp: "留学", reading: "りゅうがく", vi: "việc du học", ex: "留学《りゅうがく》して よかったです。", exVi: "Đi du học thật tốt." },
      { id: "l15v-kikoku", jp: "帰国", reading: "きこく", vi: "việc về nước", ex: "三年《さんねん》 後《ご》に 帰国《きこく》する つもりです。", exVi: "Tôi dự định 3 năm nữa về nước." },
      { id: "l15v-senmon", jp: "専門", reading: "せんもん", vi: "chuyên ngành / chuyên môn", ex: "専門《せんもん》は 日本語《にほんご》です。", exVi: "Chuyên ngành của tôi là tiếng Nhật." },
      { id: "l15v-shikaku", jp: "資格", reading: "しかく", vi: "bằng cấp / chứng chỉ (điều kiện資格 nghề)", ex: "資格《しかく》を 取《と》る つもりです。", exVi: "Tôi dự định lấy chứng chỉ." },
      { id: "l15v-doryoku", jp: "努力", reading: "どりょく", vi: "sự nỗ lực", ex: "努力《どりょく》は 大切《たいせつ》です。", exVi: "Nỗ lực là điều quan trọng." },
    ],
  },
  {
    id: "l15-kinh-nghiem",
    title: "Kinh nghiệm & trải nghiệm",
    items: [
      { id: "l15v-keiken", jp: "経験", reading: "けいけん", vi: "kinh nghiệm / trải nghiệm", ex: "いい 経験《けいけん》に なりました。", exVi: "Đã trở thành trải nghiệm tốt." },
      { id: "l15v-hajimete", jp: "初めて", reading: "はじめて", vi: "lần đầu tiên", ex: "初《はじ》めて 雪《ゆき》を 見《み》ました。", exVi: "Tôi lần đầu tiên thấy tuyết." },
      { id: "l15v-omoide", jp: "思い出", reading: "おもいで", vi: "kỷ niệm / hồi ức", ex: "旅行《りょこう》は いい 思《おも》い出《で》です。", exVi: "Chuyến đi là kỷ niệm đẹp." },
      { id: "l15v-shippai", jp: "失敗", reading: "しっぱい", vi: "thất bại / việc làm hỏng", ex: "失敗《しっぱい》しても 大丈夫《だいじょうぶ》です。", exVi: "Thất bại cũng không sao." },
      { id: "l15v-seikou", jp: "成功", reading: "せいこう", vi: "thành công", ex: "成功《せいこう》を 信《しん》じます。", exVi: "Tôi tin vào thành công." },
      { id: "l15v-happyou", jp: "発表", reading: "はっぴょう", vi: "việc thuyết trình / công bố", ex: "発表《はっぴょう》の 練習《れんしゅう》を します。", exVi: "Tôi luyện thuyết trình." },
      { id: "l15v-taikai", jp: "大会", reading: "たいかい", vi: "đại hội / cuộc thi lớn", ex: "スピーチ大会《たいかい》に 出《で》ます。", exVi: "Tôi tham gia cuộc thi hùng biện." },
      { id: "l15v-goukaku", jp: "合格", reading: "ごうかく", vi: "việc đỗ (kỳ thi)", ex: "合格《ごうかく》するように 頑張《がんば》ります。", exVi: "Tôi cố gắng để đỗ." },
      { id: "l15v-noriba-on", jp: "一度", reading: "いちど", vi: "một lần (đếm số lần trải nghiệm)", ex: "一度《いちど》だけ 行《い》きました。", exVi: "Tôi chỉ đi một lần." },
      { id: "l15v-ijou", jp: "以上", reading: "いじょう", vi: "trở lên / hơn mức đó", ex: "三回《さんかい》以上《いじょう》 練習《れんしゅう》しました。", exVi: "Tôi đã luyện từ 3 lần trở lên." },
    ],
  },
  {
    id: "l15-cho-nhan",
    title: "Cho, nhận & lời mời",
    items: [
      { id: "l15v-oiwai", jp: "お祝い", reading: "おいわい", vi: "việc chúc mừng / quà mừng", ex: "合格《ごうかく》の お祝《いわ》いを もらいました。", exVi: "Tôi nhận được quà mừng đỗ đạt." },
      { id: "l15v-shoutai", jp: "招待", reading: "しょうたい", vi: "lời mời / việc mời ai đến", ex: "パーティーに 招待《しょうたい》されました。", exVi: "Tôi được mời đến bữa tiệc." },
      { id: "l15v-tetsudai", jp: "手伝い", reading: "てつだい", vi: "sự giúp đỡ (việc tay chân)", ex: "手伝《てつだ》い、ありがとう。", exVi: "Cảm ơn vì đã giúp đỡ." },
      { id: "l15v-orei", jp: "お礼", reading: "おれい", vi: "lời cảm ơn / quà cảm ơn", ex: "お礼《れい》の 手紙《てがみ》を 書《か》きます。", exVi: "Tôi viết thư cảm ơn." },
      { id: "l15v-henji", jp: "返事", reading: "へんじ", vi: "hồi âm / câu trả lời (thư, tin nhắn)", ex: "返事《へんじ》を 待《ま》っています。", exVi: "Tôi đang đợi hồi âm." },
      { id: "l15v-present", jp: "プレゼント", reading: "プレゼント", vi: "quà tặng", ex: "プレゼントを あげます。", exVi: "Tôi tặng quà." },
      { id: "l15v-tanjoubi", jp: "誕生日", reading: "たんじょうび", vi: "sinh nhật", ex: "誕生日《たんじょうび》に 花束《はなたば》を もらいました。", exVi: "Vào sinh nhật tôi nhận được bó hoa." },
      { id: "l15v-hanataba", jp: "花束", reading: "はなたば", vi: "bó hoa", ex: "花束《はなたば》を くれました。", exVi: "Đã tặng tôi một bó hoa." },
      { id: "l15v-tegami", jp: "手紙", reading: "てがみ", vi: "thư tay", ex: "手紙《てがみ》を 送《おく》ります。", exVi: "Tôi gửi thư." },
      { id: "l15v-kinenbi", jp: "記念日", reading: "きねんび", vi: "ngày kỷ niệm", ex: "記念日《きねんび》を 忘《わす》れません。", exVi: "Tôi không quên ngày kỷ niệm." },
    ],
  },
  {
    id: "l15-muc-tieu",
    title: "Mục tiêu học tập & nghề nghiệp",
    items: [
      { id: "l15v-shuunyu", jp: "収入", reading: "しゅうにゅう", vi: "thu nhập", ex: "収入《しゅうにゅう》が 増《ふ》えました。", exVi: "Thu nhập đã tăng." },
      { id: "l15v-kaishain", jp: "会社員", reading: "かいしゃいん", vi: "nhân viên công ty", ex: "会社員《かいしゃいん》に なる つもりです。", exVi: "Tôi dự định trở thành nhân viên công ty." },
      { id: "l15v-koumuin", jp: "公務員", reading: "こうむいん", vi: "công chức", ex: "公務員《こうむいん》の 試験《しけん》は 難《むずか》しいです。", exVi: "Kỳ thi công chức khó." },
      { id: "l15v-kyoushi", jp: "教師", reading: "きょうし", vi: "giáo viên (cách gọi nghề, trang trọng hơn 先生)", ex: "将来《しょうらい》、教師《きょうし》に なりたいです。", exVi: "Tương lai tôi muốn làm giáo viên." },
      { id: "l15v-engineer", jp: "エンジニア", reading: "エンジニア", vi: "kỹ sư", ex: "エンジニアとして 働《はたら》きます。", exVi: "Tôi làm việc với tư cách kỹ sư." },
      { id: "l15v-jinsei", jp: "人生", reading: "じんせい", vi: "cuộc đời / đời người", ex: "人生《じんせい》の 目標《もくひょう》です。", exVi: "Đó là mục tiêu cuộc đời." },
      { id: "l15v-tsuuyaku", jp: "通訳", reading: "つうやく", vi: "phiên dịch (nói) / người phiên dịch", ex: "通訳《つうやく》に なるのが 夢《ゆめ》です。", exVi: "Ước mơ của tôi là trở thành phiên dịch viên." },
      { id: "l15v-honyaku", jp: "翻訳", reading: "ほんやく", vi: "biên dịch (văn bản)", ex: "翻訳《ほんやく》の 仕事《しごと》です。", exVi: "Đó là công việc biên dịch." },
      { id: "l15v-benkyou-on", jp: "勉強", reading: "べんきょう", vi: "việc học (ôn Bài 1)", ex: "勉強《べんきょう》を 続《つづ》けます。", exVi: "Tôi tiếp tục việc học." },
      { id: "l15v-yotei-on", jp: "予定", reading: "よてい", vi: "dự định / lịch trình (ôn Bài 9)", ex: "予定《よてい》を 立《た》てます。", exVi: "Tôi lập dự định." },
    ],
  },
];

export const L15_VERBS: VerbItem[] = [
  { id: "l15vb-omou", jp: "思う", reading: "おもう", group: "I", particle: "[Ý kiến] と 思う", structure: "〜と 思います", masu: "思います", te: "思って", usage: "Nghĩ rằng / cho rằng: luôn đi với と trích dẫn ý kiến — 明日は晴れると思います. Đây là động từ đứng sau mẫu ý kiến của bài, không bao giờ dùng một mình để nói 'tôi nghĩ là'. Nhóm I đuôi う: おもう → おもって.", vi: "nghĩ rằng / cho rằng", ex: "合格《ごうかく》できると 思《おも》います。", exVi: "Tôi nghĩ là sẽ đỗ." },
  { id: "l15vb-kangaeru", jp: "考える", reading: "かんがえる", group: "II", particle: "[Việc] を・について 考える", structure: "[将来《しょうらい》] について 考えます", masu: "考えます", te: "考えて", usage: "Suy nghĩ kỹ về một vấn đề: chủ đề đi với について (将来について考える) hoặc を. Khác 思う (cảm thấy / cho rằng ngay lúc đó) — 考える là quá trình cân nhắc có chủ đích. Nhóm II bỏ る: かんがえる → かんがえて.", vi: "suy nghĩ / cân nhắc", ex: "将来《しょうらい》について 考《かんが》えます。", exVi: "Tôi suy nghĩ về tương lai." },
  { id: "l15vb-kimeru", jp: "決める", reading: "きめる", group: "II", particle: "[Việc] を 決める", structure: "[進路《しんろ》] を 決めます", masu: "決めます", te: "決めて", usage: "Quyết định: thứ được quyết đi với を — 予定を決めます, 自分で決めます (tự mình quyết). Thể bị động / tự động là 決まる (đã được quyết định sẵn): 日程が決まりました. Nhóm II bỏ る: きめる → きめて.", vi: "quyết định", ex: "自分《じぶん》で 将来《しょうらい》を 決《き》めます。", exVi: "Tôi tự quyết định tương lai của mình." },
  { id: "l15vb-ageru", jp: "あげる", reading: "あげる", group: "II", particle: "[Người nhận] に [Đồ] を あげる", structure: "[友達《ともだち》] に [プレゼント] を あげます", masu: "あげます", te: "あげて", usage: "Tặng / cho (mình hoặc người ngoài → người khác): người nhận đi với に. KHÔNG dùng あげる khi người khác tặng cho MÌNH — lúc đó là くれる. Đây là một trong ba động từ cho / nhận bắt buộc phân biệt theo hướng. Nhóm II bỏ る.", vi: "tặng / cho (đi ra ngoài)", ex: "友達《ともだち》に プレゼントを あげます。", exVi: "Tôi tặng quà cho bạn." },
  { id: "l15vb-morau", jp: "もらう", reading: "もらう", group: "I", particle: "[Người cho] に・から [Đồ] を もらう", structure: "[先生《せんせい》] に [本《ほん》] を もらいます", masu: "もらいます", te: "もらって", usage: "Nhận (chủ ngữ là người NHẬN): người cho đi với に hoặc から — 先生に本をもらいました. Ghép 〜てもらう = nhờ / được ai làm cho việc gì (Bài 9 đã gặp 〜てもらえますか). Nhóm I đuôi う: もらう → もらって.", vi: "nhận (từ ai đó)", ex: "先生《せんせい》に 本《ほん》を もらいました。", exVi: "Tôi nhận sách từ cô giáo." },
  { id: "l15vb-kureru", jp: "くれる", reading: "くれる", group: "II", particle: "[Người cho] が [Mình / người nhà] に くれる", structure: "[友達《ともだち》] が [私《わたし》に] くれます", masu: "くれます", te: "くれて", usage: "Tặng cho MÌNH (hoặc người phe mình): chủ ngữ là người CHO, mình là người nhận đi với に — 友達が私に花束をくれました. Ghép 〜てくれる = ai đó làm việc gì cho mình (親切に教えてくれました). Nhóm II đặc biệt: くれる → くれます / くれて.", vi: "tặng cho mình", ex: "ハナさんが 花束《はなたば》を くれました。", exVi: "Hana đã tặng tôi một bó hoa." },
  { id: "l15vb-tetsudau", jp: "手伝う", reading: "てつだう", group: "I", particle: "[Người] を / [Việc] を 手伝う", structure: "[引《ひ》っ越《こ》し] を 手伝います", masu: "手伝います", te: "手伝って", usage: "Giúp đỡ việc tay chân: người được giúp đi với を (母を手伝う) hoặc việc được giúp đi với を (引っ越しを手伝う) — cả hai đều を nên phải nghe ngữ cảnh. Nhóm I đuôi う: てつだう → てつだって.", vi: "giúp đỡ", ex: "友達《ともだち》の 引《ひ》っ越《こ》しを 手伝《てつだ》います。", exVi: "Tôi giúp bạn chuyển nhà." },
  { id: "l15vb-sotsugyousuru", jp: "卒業する", reading: "そつぎょうする", group: "III", particle: "[Trường] を 卒業する", structure: "[学校《がっこう》] を 卒業します", masu: "卒業します", te: "卒業して", usage: "Tốt nghiệp: trường tốt nghiệp đi với を (KHÔNG dùng から trong văn chuẩn của bài này): 学校を卒業します. Cụm hay đi kèm: 卒業したら… (sau khi tốt nghiệp thì…) — mẫu 〜たら của Bài 8/12. Nhóm III: する → します / して.", vi: "tốt nghiệp", ex: "来年《らいねん》、学校《がっこう》を 卒業《そつぎょう》します。", exVi: "Năm sau tôi tốt nghiệp trường." },
  { id: "l15vb-junbisuru", jp: "準備する", reading: "じゅんびする", group: "III", particle: "[Việc] の・を 準備する", structure: "[試験《しけん》] の 準備《じゅんび》を します", masu: "準備します", te: "準備して", usage: "Chuẩn bị: việc chuẩn bị đi với の + 準備をする (試験の準備をする) là cách nói tự nhiên nhất. Đi với mẫu 〜ために: 試験のために準備します. Nhóm III: する → します / して.", vi: "chuẩn bị", ex: "発表《はっぴょう》の 準備《じゅんび》を します。", exVi: "Tôi chuẩn bị cho bài thuyết trình." },
  { id: "l15vb-ganbaru", jp: "頑張る", reading: "がんばる", group: "I", particle: "[Việc] を 頑張る", structure: "[勉強《べんきょう》] を 頑張ります", masu: "頑張ります", te: "頑張って", usage: "Cố gắng hết sức: việc cố gắng đi với を hoặc đứng một mình 頑張ります. Câu động viên kinh điển: 頑張ってください (Bài 1). Thể ý chí là 頑張ろう (Bài này, mẫu 〜ようと思います). Nhóm I đuôi る: がんばる → がんばって.", vi: "cố gắng", ex: "合格《ごうかく》するように 頑張《がんば》ります。", exVi: "Tôi cố gắng để đỗ." },
];

export const L15_KANJI: KanjiItem[] = [
  { char: "意", on: "イ", kun: "—", vi: "ý", compounds: [ { jp: "意見", reading: "いけん", vi: "ý kiến", inLesson: true }, { jp: "注意", reading: "ちゅうい", vi: "chú ý (Bài 13)", inLesson: true } ]},
  { char: "見", on: "ケン", kun: "み・る", vi: "thấy / kiến", compounds: [ { jp: "意見", reading: "いけん", vi: "ý kiến", inLesson: true }, { jp: "花見", reading: "はなみ", vi: "ngắm hoa (Bài 12)", inLesson: true } ]},
  { char: "考", on: "コウ", kun: "かんが・える", vi: "suy nghĩ", compounds: [ { jp: "考える", reading: "かんがえる", vi: "suy nghĩ", inLesson: true } ]},
  { char: "賛", on: "サン", kun: "—", vi: "tán / giúp", compounds: [ { jp: "賛成", reading: "さんせい", vi: "tán thành", inLesson: true } ]},
  { char: "成", on: "セイ", kun: "な・る", vi: "thành", compounds: [ { jp: "賛成", reading: "さんせい", vi: "tán thành", inLesson: true }, { jp: "成功", reading: "せいこう", vi: "thành công", inLesson: true } ]},
  { char: "反", on: "ハン", kun: "そ・る", vi: "phản / ngược", compounds: [ { jp: "反対", reading: "はんたい", vi: "phản đối", inLesson: true } ]},
  { char: "対", on: "タイ", kun: "—", vi: "đối", compounds: [ { jp: "反対", reading: "はんたい", vi: "phản đối", inLesson: true } ]},
  { char: "将", on: "ショウ", kun: "—", vi: "tướng / sắp tới", compounds: [ { jp: "将来", reading: "しょうらい", vi: "tương lai", inLesson: true } ]},
  { char: "来", on: "ライ", kun: "く・る", vi: "đến / lai", compounds: [ { jp: "将来", reading: "しょうらい", vi: "tương lai", inLesson: true }, { jp: "来年", reading: "らいねん", vi: "năm sau (Bài 1)", inLesson: true } ]},
  { char: "夢", on: "ム", kun: "ゆめ", vi: "mơ / ước mơ", compounds: [ { jp: "夢", reading: "ゆめ", vi: "ước mơ", inLesson: true } ]},
  { char: "経", on: "ケイ", kun: "へ・る", vi: "kinh / trải qua", compounds: [ { jp: "経験", reading: "けいけん", vi: "kinh nghiệm", inLesson: true } ]},
  { char: "験", on: "ケン", kun: "—", vi: "nghiệm / thử", compounds: [ { jp: "経験", reading: "けいけん", vi: "kinh nghiệm", inLesson: true }, { jp: "試験", reading: "しけん", vi: "kỳ thi (Bài 1)", inLesson: true } ]},
  { char: "卒", on: "ソツ", kun: "—", vi: "tốt / kết thúc học", compounds: [ { jp: "卒業", reading: "そつぎょう", vi: "tốt nghiệp", inLesson: true } ]},
  { char: "業", on: "ギョウ", kun: "わざ", vi: "nghiệp / nghề", compounds: [ { jp: "卒業", reading: "そつぎょう", vi: "tốt nghiệp", inLesson: true }, { jp: "授業", reading: "じゅぎょう", vi: "giờ học (Bài 1)", inLesson: true } ]},
  { char: "準", on: "ジュン", kun: "—", vi: "chuẩn", compounds: [ { jp: "準備", reading: "じゅんび", vi: "chuẩn bị", inLesson: true } ]},
  { char: "備", on: "ビ", kun: "そな・える", vi: "bị / trang bị", compounds: [ { jp: "準備", reading: "じゅんび", vi: "chuẩn bị", inLesson: true } ]},
  { char: "決", on: "ケツ", kun: "き・める", vi: "quyết", compounds: [ { jp: "決める", reading: "きめる", vi: "quyết định", inLesson: true } ]},
  { char: "自", on: "ジ", kun: "みずか・ら", vi: "tự / bản thân", compounds: [ { jp: "自分", reading: "じぶん", vi: "bản thân", inLesson: true }, { jp: "自信", reading: "じしん", vi: "tự tin", inLesson: true } ]},
  { char: "信", on: "シン", kun: "—", vi: "tin", compounds: [ { jp: "自信", reading: "じしん", vi: "tự tin", inLesson: true } ]},
];

export const L15_CANDO: { jp: string; vi: string }[] = [
  { jp: "意見《いけん》を 言《い》って、賛成《さんせい》・反対《はんたい》が 表現《ひょうげん》できます。", vi: "Nói được ý kiến của mình và bày tỏ tán thành / phản đối kèm lý do bằng 〜と思います." },
  { jp: "将来《しょうらい》の 計画《けいかく》と 夢《ゆめ》が 話《はな》せます。", vi: "Kể được kế hoạch và ước mơ tương lai bằng 〜つもりです và thể ý chí + と思います." },
  { jp: "経験《けいけん》が あること・ないことが 言《い》えます。", vi: "Nói được mình đã từng / chưa từng làm việc gì bằng 〜たことがあります." },
  { jp: "あげる・もらう・くれるを 使《つか》い分《わ》けて、贈《おく》り物《もの》の 話《はなし》が できます。", vi: "Phân biệt và dùng đúng ba động từ cho / nhận theo hướng tặng, kể được chuyện tặng quà." },
  { jp: "友達《ともだち》の 計画《けいかく》を 聞《き》いて、伝《つた》えることが できます。", vi: "Nghe kế hoạch của bạn và truyền đạt lại bằng 〜と言っていました / 〜だそうです." },
];

export const L15_GRAMMAR: GrammarItem[] = [
  {
    id: "l15g-to-omou",
    title: "Nói ý kiến: 〜と思います",
    formula: "Thể thường + と 思います",
    useVi: "\"Tôi nghĩ rằng ~\": mẫu ý kiến số một của N4 — 明日は晴れると思います (ý kiến về thời tiết), 試験は難しくないと思います. Phủ định ý kiến có hai cách: ないと思います và と思いません — nghĩa gần như nhau, ないと思います tự nhiên hơn.",
    examples: [
      { jp: "明日《あした》は 晴《は》れると 思《おも》います。", vi: "Tôi nghĩ ngày mai trời sẽ nắng." },
      { jp: "この 計画《けいかく》は いいと 思《おも》います。", vi: "Tôi nghĩ kế hoạch này tốt." },
      { jp: "試験《しけん》は 難《むずか》しくないと 思《おも》います。", vi: "Tôi nghĩ kỳ thi không khó đâu." },
    ],
    dialogueJp: "私《わたし》は、来年《らいねん》の 試験《しけん》は 大丈夫《だいじょうぶ》だと 思《おも》います。",
    dialogueVi: "Em nghĩ kỳ thi năm sau sẽ ổn ạ. (Hội thoại 1)",
  },
  {
    id: "l15g-tsumori",
    title: "Dự định của mình: 〜つもりです",
    formula: "Động từ thể từ điển / ない + つもりです",
    useVi: "\"Tôi dự định ~\": quyết tâm đã có trong đầu của NGƯỜI NÓI — 卒業したら日本で働くつもりです. Phủ định 〜ないつもりです = dự định sẽ không làm. Khác 予定 (Bài 9/11: lịch đã chốt với bên ngoài) — つもり là ý định chủ quan.",
    examples: [
      { jp: "卒業《そつぎょう》したら、日本《にほん》で 働《はたら》く つもりです。", vi: "Sau khi tốt nghiệp, tôi dự định làm việc ở Nhật." },
      { jp: "今年《ことし》、資格《しかく》を 取《と》る つもりです。", vi: "Năm nay tôi dự định lấy chứng chỉ." },
      { jp: "来年《らいねん》は 国《くに》へ 帰《かえ》らない つもりです。", vi: "Năm sau tôi dự định sẽ không về nước." },
    ],
    dialogueJp: "卒業《そつぎょう》したら、日本《にほん》の 会社《かいしゃ》で 三年《さんねん》 働《はたら》く つもりです。",
    dialogueVi: "Sau khi tốt nghiệp, em dự định làm việc 3 năm ở công ty Nhật ạ. (Hội thoại 1)",
  },
  {
    id: "l15g-takoto",
    title: "Kinh nghiệm: 〜たことがあります",
    formula: "Động từ thể た + ことがあります / ことがありません",
    useVi: "\"Đã từng ~ / chưa từng ~\": 京都へ行ったことがあります, 温泉に入ったことがあります. Hỏi: 〜たことがありますか. Đây là mẫu kinh nghiệm kinh điển của N4 — khác quá khứ thường ở chỗ nó nói về TRẢI NGHIỆM tích lũy, không phải một sự kiện cụ thể hôm qua.",
    examples: [
      { jp: "京都《きょうと》へ 行《い》ったことが あります。", vi: "Tôi đã từng đi Kyoto." },
      { jp: "雪《ゆき》を 見《み》たことが ありません。", vi: "Tôi chưa từng thấy tuyết." },
      { jp: "日本《にほん》の 映画《えいが》を 見《み》たことが ありますか。", vi: "Bạn đã từng xem phim Nhật chưa?" },
    ],
    dialogueJp: "温泉《おんせん》に 入《はい》ったことが あります。とても よかったです。",
    dialogueVi: "Em đã từng tắm suối nước nóng ạ. Rất tuyệt. (Hội thoại 2)",
  },
  {
    id: "l15g-agemorau",
    title: "Cho & nhận: あげる ・ もらう ・ くれる",
    formula: "A は B に 〜を あげる (cho đi) ・ B は A に 〜を もらう (nhận) ・ A が 私に 〜を くれる (cho mình)",
    useVi: "Ba động từ theo HƯỚNG của món quà: あげる = tặng ra ngoài (mình → người khác), もらう = nhận (chủ ngữ là người nhận), くれる = ai đó tặng cho MÌNH (chủ ngữ là người cho). Sai hướng là lỗi giao tiếp lớn nhất ở mảng này — người Nhật nghe là biết ngay ai tặng ai.",
    examples: [
      { jp: "私《わたし》は 友達《ともだち》に プレゼントを あげました。", vi: "Tôi đã tặng quà cho bạn." },
      { jp: "私《わたし》は 先生《せんせい》に 本《ほん》を もらいました。", vi: "Tôi đã nhận sách từ cô giáo." },
      { jp: "ハナさんが 私《わたし》に 花束《はなたば》を くれました。", vi: "Hana đã tặng tôi một bó hoa." },
    ],
    dialogueJp: "誕生日《たんじょうび》に、ハナさんが 花束《はなたば》を くれました。",
    dialogueVi: "Vào sinh nhật, Hana đã tặng em một bó hoa. (Hội thoại 4)",
  },
  {
    id: "l15g-volitional",
    title: "Ý định vừa nảy: Thể ý chí + と思います",
    formula: "Thể ý chí (行こう・食べよう・しよう) + と 思います / 思っています",
    useVi: "\"Tôi đang tính sẽ ~\": ý định nhẹ hơn つもりです, vừa quyết trong đầu — 来年、日本へ行こうと思います. Thể ý chí: nhóm I đuôi う → おう (行く→行こう), nhóm II る → よう (食べる→食べよう), する→しよう, 来る→来よう.",
    examples: [
      { jp: "来年《らいねん》、N3を 受《う》けようと 思《おも》います。", vi: "Năm sau tôi đang tính sẽ thi N3." },
      { jp: "将来《しょうらい》は 教師《きょうし》に なろうと 思《おも》っています。", vi: "Tương lai tôi đang tính sẽ làm giáo viên." },
      { jp: "今年《ことし》から 貯金《ちょきん》しようと 思《おも》います。", vi: "Từ năm nay tôi đang tính sẽ tiết kiệm." },
    ],
    dialogueJp: "私《わたし》は 将来《しょうらい》、通訳《つうやく》に なろうと 思《おも》っています。",
    dialogueVi: "Tương lai em đang tính sẽ trở thành phiên dịch viên ạ. (Hội thoại 1)",
  },
  {
    id: "l15g-densou",
    title: "Truyền đạt: 〜と言っていました ・ 〜だそうです",
    formula: "Thể thường + と 言っていました (ai đó đã nói) ・ Thể thường + だそうです (nghe nói là)",
    useVi: "Kể lại lời / tin của người khác: ハナさんは来年帰国すると言っていました (Hana nói là năm sau sẽ về nước), 明日は雪だそうです (nghe nói mai có tuyết — khác 〜そうです vẻ ngoài của Bài 12/14: dạng truyền đạt giữ nguyên tính từ い, ví dụ 寒いそうです).",
    examples: [
      { jp: "ハナさんは 三年《さんねん》 日本《にほん》で 働《はたら》くと 言《い》っていました。", vi: "Hana đã nói là sẽ làm việc ở Nhật 3 năm." },
      { jp: "明日《あした》は 雪《ゆき》だそうです。", vi: "Nghe nói ngày mai có tuyết." },
      { jp: "先生《せんせい》は 試験《しけん》は 七月《しちがつ》だと 言《い》っていました。", vi: "Cô đã nói kỳ thi là vào tháng 7." },
    ],
    dialogueJp: "ハナさんは、卒業《そつぎょう》したら すぐ 帰国《きこく》すると 言《い》っていました。",
    dialogueVi: "Hana đã nói là tốt nghiệp xong sẽ về nước ngay. (Hội thoại 5)",
  },
  {
    id: "l15g-youninaru",
    title: "Trở nên làm được: 〜ようになりました",
    formula: "Động từ thể từ điển / ない + ようになりました",
    useVi: "\"Giờ đã ~ được rồi (trước đây chưa)\": thay đổi khả năng theo thời gian — 日本語が話せるようになりました (giờ đã nói được tiếng Nhật), 早く起きられるようになりました. Đây là mẫu đo tiến bộ học tập chuẩn của N4, cặp với 〜ように頑張ります (cố gắng để ~ được).",
    examples: [
      { jp: "日本語《にほんご》で 発表《はっぴょう》できるように なりました。", vi: "Giờ tôi đã thuyết trình được bằng tiếng Nhật." },
      { jp: "漢字《かんじ》が 読《よ》めるように なりました。", vi: "Giờ tôi đã đọc được kanji." },
      { jp: "合格《ごうかく》できるように、毎日《まいにち》 練習《れんしゅう》します。", vi: "Để đỗ được, tôi luyện tập mỗi ngày." },
    ],
    dialogueJp: "前《まえ》は 漢字《かんじ》が 読《よ》めませんでしたが、今《いま》は 読《よ》めるように なりました。",
    dialogueVi: "Trước đây em không đọc được kanji, nhưng giờ đã đọc được rồi ạ. (Hội thoại 6)",
  },
];

export const L15_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "先生《せんせい》が 私《わたし》に 本《ほん》を あげました。(ý: cô tặng tôi)",
    right: "先生《せんせい》が 私《わたし》に 本《ほん》を くれました。",
    why: "Khi người khác tặng cho MÌNH thì phải dùng くれる, không dùng あげる. あげる chỉ dùng khi hướng tặng đi RA NGOÀI (mình → người khác, hoặc người khác → người thứ ba).",
  },
  {
    wrong: "昨日《きのう》、京都《きょうと》へ 行《い》ったことが あります。(kể chuyện hôm qua)",
    right: "昨日《きのう》、京都《きょうと》へ 行《い》きました。京都《きょうと》へは 行《い》ったことが あります。",
    why: "〜たことがあります nói về KINH NGHIỆM tích lũy, không gắn với một thời điểm cụ thể như 昨日. Kể sự kiện hôm qua thì dùng quá khứ thường 行きました.",
  },
  {
    wrong: "明日《あした》は 晴《は》れますと 思《おも》います。",
    right: "明日《あした》は 晴《は》れると 思《おも》います。",
    why: "Trước と思います phải là THỂ THƯỜNG (晴れる), không phải thể ます. Mọi trích dẫn ý kiến / lời nói đều hạ về thể thường: 〜だと思います, 〜すると言っていました.",
  },
  {
    wrong: "私《わたし》は 友達《ともだち》を プレゼントを もらいました。",
    right: "私《わたし》は 友達《ともだち》に プレゼントを もらいました。",
    why: "もらう: người CHO đi với に (hoặc から), món quà mới đi với を. Hai を trong một câu là sai — 友達にもらいます.",
  },
];

export const L15_DIALOGUES: Dialogue[] = [
  {
    id: "l15d1",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Nói về dự định sau tốt nghiệp với cô",
    scene: "Giờ tư vấn hướng nghiệp, Linh trình bày kế hoạch tương lai cho cô Tanaka.",
    prepWordIds: ["l15v-shourai", "l15v-yume", "l15vb-kimeru"],
    lines: [
      { who: "teacher", jp: "リンさん、将来《しょうらい》の 計画《けいかく》を 聞《き》かせてください。", vi: "Linh, hãy cho cô nghe kế hoạch tương lai của em." },
      { who: "student", jp: "はい。卒業《そつぎょう》したら、日本《にほん》の 会社《かいしゃ》で 三年《さんねん》 働《はたら》く つもりです。その 後《あと》、帰国《きこく》して 通訳《つうやく》に なりたいです。", vi: "Vâng ạ. Sau khi tốt nghiệp, em dự định làm việc 3 năm ở công ty Nhật. Sau đó, em muốn về nước và trở thành phiên dịch viên." },
      { who: "teacher", jp: "いい 計画《けいかく》だと 思《おも》います。試験《しけん》は 大丈夫《だいじょうぶ》ですか。", vi: "Cô nghĩ đó là kế hoạch tốt. Kỳ thi thì có ổn không?" },
      { who: "student", jp: "私《わたし》は、来年《らいねん》の 試験《しけん》は 大丈夫《だいじょうぶ》だと 思《おも》います。資格《しかく》を 取《と》るために、毎日《まいにち》 勉強《べんきょう》しています。私《わたし》は 将来《しょうらい》、通訳《つうやく》に なろうと 思《おも》っています。", vi: "Em nghĩ kỳ thi năm sau sẽ ổn ạ. Để lấy chứng chỉ, em học mỗi ngày. Tương lai em đang tính sẽ trở thành phiên dịch viên." },
      { who: "teacher", jp: "努力《どりょく》は 大切《たいせつ》です。自信《じしん》を 持《も》ってください。", vi: "Nỗ lực là điều quan trọng. Hãy tự tin lên." },
    ],
  },
  {
    id: "l15d2",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Kể cho nhau nghe kinh nghiệm đã có",
    scene: "Hai bạn kể cho nhau những trải nghiệm từ khi sang Nhật.",
    prepWordIds: ["l15v-keiken", "l15v-hajimete", "l15v-omoide"],
    lines: [
      { who: "student", jp: "ハナさん、日本《にほん》で 一番《いちばん》 いい 経験《けいけん》は 何《なん》ですか。", vi: "Hana, trải nghiệm tốt nhất ở Nhật của bạn là gì?" },
      { who: "teacher", jp: "温泉《おんせん》に 入《はい》ったことです。リンさんは？", vi: "Là việc tắm suối nước nóng. Còn Linh?" },
      { who: "student", jp: "私《わたし》も 温泉《おんせん》に 入《はい》ったことが あります。とても よかったです。でも、雪《ゆき》を 見《み》たことが ありません。", vi: "Mình cũng đã từng tắm suối nước nóng. Rất tuyệt. Nhưng mình chưa từng thấy tuyết." },
      { who: "teacher", jp: "私《わたし》は 初《はじ》めて 雪《ゆき》を 見《み》た 時《とき》、びっくりしました。一月《いちがつ》に 京都《きょうと》で 見《み》られるでしょう。", vi: "Lần đầu thấy tuyết mình đã ngạc nhiên lắm. Tháng 1 ở Kyoto chắc sẽ thấy được đấy." },
      { who: "student", jp: "旅行《りょこう》は いい 思《おも》い出《で》に なりそうだね。失敗《しっぱい》した 経験《けいけん》は ある？", vi: "Chuyến đi chắc sẽ thành kỷ niệm đẹp nhỉ. Bạn có trải nghiệm thất bại nào không?" },
      { who: "teacher", jp: "発表《はっぴょう》で 失敗《しっぱい》したことが あるよ。でも、いい 経験《けいけん》に なった。", vi: "Mình từng thất bại khi thuyết trình đấy. Nhưng nó đã thành trải nghiệm tốt." },
    ],
  },
  {
    id: "l15d3",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Bàn ý kiến về kế hoạch học lên",
    scene: "Hai bạn trao đổi ý kiến: học lên đại học hay đi làm ngay sau tốt nghiệp.",
    prepWordIds: ["l15v-iken", "l15v-sansei", "l15v-hantai"],
    lines: [
      { who: "student", jp: "卒業《そつぎょう》の 後《あと》、進学《しんがく》した 方《ほう》が いいと 思《おも》う？", vi: "Sau tốt nghiệp, bạn có nghĩ học lên thì tốt hơn không?" },
      { who: "teacher", jp: "私《わたし》は 賛成《さんせい》。資格《しかく》が 多《おお》い 方《ほう》が 収入《しゅうにゅう》も いいと 思《おも》うから。", vi: "Mình tán thành. Vì mình nghĩ nhiều chứng chỉ thì thu nhập cũng tốt hơn." },
      { who: "student", jp: "私《わたし》は 反対《はんたい》じゃないけど、まず 働《はたら》いて 経験《けいけん》を 作《つく》りたい。三年《さんねん》 働《はたら》く つもりだよ。", vi: "Mình không phản đối, nhưng muốn đi làm trước để tạo kinh nghiệm. Mình dự định làm 3 năm." },
      { who: "teacher", jp: "それも いい 考え《かんがえ》だと 思《おも》う。自分《じぶん》で 決《き》めるのが 一番《いちばん》だね。", vi: "Mình cũng nghĩ đó là ý hay. Tự mình quyết định là nhất nhỉ." },
    ],
  },
  {
    id: "l15d4",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Sinh nhật và chuyện tặng quà",
    scene: "Linh kể về sinh nhật vừa qua và món quà hai chiều với bạn bè.",
    prepWordIds: ["l15v-tanjoubi", "l15v-hanataba", "l15v-present"],
    lines: [
      { who: "student", jp: "先週《せんしゅう》は 私《わたし》の 誕生日《たんじょうび》でした。誕生日《たんじょうび》に、ハナさんが 花束《はなたば》を くれました。とても 嬉《うれ》しかったです。", vi: "Tuần trước là sinh nhật mình. Vào sinh nhật, Hana đã tặng mình một bó hoa. Mình rất vui." },
      { who: "teacher", jp: "どういたしまして。リンさんは 先生《せんせい》に 何《なに》を あげたの？", vi: "Không có chi. Linh đã tặng cô cái gì?" },
      { who: "student", jp: "卒業《そつぎょう》の お祝《いわ》いに、ベトナムの 本《ほん》を あげました。先生《せんせい》は 喜《よろこ》んでくれました。", vi: "Mừng tốt nghiệp, mình tặng cô quyển sách Việt Nam. Cô đã vui vẻ nhận." },
      { who: "teacher", jp: "お礼《れい》の 手紙《てがみ》は もらった？", vi: "Bạn nhận được thư cảm ơn chưa?" },
      { who: "student", jp: "うん、もらったよ。返事《へんじ》を 書《か》こうと 思《おも》っているよ。", vi: "Rồi, mình nhận rồi. Mình đang tính viết hồi âm." },
    ],
  },
  {
    id: "l15d5",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Truyền đạt lại kế hoạch của người khác",
    scene: "Linh kể lại cho Hana nghe kế hoạch của một bạn khác và tin nghe được từ cô.",
    prepWordIds: ["l15v-kikoku", "l15v-shuushoku", "l15vb-omou"],
    lines: [
      { who: "student", jp: "健《けん》さんの 計画《けいかく》、聞《き》いた？ハナさんは、卒業《そつぎょう》したら すぐ 帰国《きこく》すると 言《い》っていました。あ、健《けん》さんの 話《はなし》だよ。", vi: "Bạn nghe kế hoạch của Ken chưa? Hana đã nói là tốt nghiệp xong sẽ về nước ngay. À, đó là chuyện của Ken đấy." },
      { who: "teacher", jp: "そうなんだ。先生《せんせい》は 試験《しけん》は 七月《しちがつ》だと 言《い》っていましたよ。", vi: "Vậy à. Cô đã nói kỳ thi là vào tháng 7 đấy." },
      { who: "student", jp: "ニュースでは、来月《らいげつ》から 新《あたら》しい 制度《せいど》が 始《はじ》まるそうです。留学生《りゅうがくせい》にも 関係《かんけい》があるそうです。", vi: "Trên tin tức nói là từ tháng sau chế độ mới sẽ bắt đầu. Nghe nói cũng liên quan đến du học sinh." },
      { who: "teacher", jp: "じゃあ、早《はや》めに 準備《じゅんび》した 方《ほう》が いいね。", vi: "Vậy chuẩn bị sớm thì tốt hơn nhỉ." },
    ],
  },
  {
    id: "l15d6",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Báo cáo tiến bộ và mục tiêu kỳ thi",
    scene: "Cuối khóa, Linh báo cáo với cô về tiến bộ của mình và mục tiêu điểm thi.",
    prepWordIds: ["l15v-mokuhyou", "l15v-jishin", "l15v-goukaku"],
    lines: [
      { who: "student", jp: "先生《せんせい》、前《まえ》は 漢字《かんじ》が 読《よ》めませんでしたが、今《いま》は 読《よ》めるように なりました。発表《はっぴょう》も 日本語《にほんご》で できるように なりました。", vi: "Cô ơi, trước đây em không đọc được kanji, nhưng giờ đã đọc được rồi ạ. Thuyết trình cũng làm được bằng tiếng Nhật rồi." },
      { who: "teacher", jp: "すごいですね。試験《しけん》の 目標《もくひょう》は 何《なん》ですか。", vi: "Giỏi quá nhỉ. Mục tiêu kỳ thi của em là gì?" },
      { who: "student", jp: "目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。合格《ごうかく》できるように、毎日《まいにち》 練習《れんしゅう》しています。自信《じしん》が 少《すこ》しずつ 出《で》てきました。", vi: "Mục tiêu là 120 điểm ạ. Để đỗ được, em luyện tập mỗi ngày. Sự tự tin cũng dần đến rồi ạ." },
      { who: "teacher", jp: "その 調子《ちょうし》です。努力《どりょく》すれば、夢《ゆめ》に 近《ちか》づきますよ。", vi: "Cứ đà này nhé. Cứ nỗ lực thì sẽ đến gần ước mơ đấy." },
      { who: "student", jp: "はい、頑張《がんば》ります。ありがとうございます。", vi: "Vâng, em sẽ cố gắng ạ. Em cảm ơn cô." },
    ],
  },
];

export const L15_LISTENING: ListeningItem[] = [
  { id: "l15l1", title: "Nghe 1 · Dự định sau tốt nghiệp", jp: "卒業《そつぎょう》したら、日本《にほん》で 三年《さんねん》 働《はたら》く つもりです。その 後《あと》、国《くに》へ 帰《かえ》って、通訳《つうやく》に なりたいです。", vi: "Sau khi tốt nghiệp, tôi dự định làm việc ở Nhật 3 năm. Sau đó, về nước và muốn trở thành phiên dịch viên.", question: "Dự định sau tốt nghiệp là gì?", options: ["Học lên ngay", "Làm việc ở Nhật 3 năm rồi về nước làm phiên dịch", "Về nước ngay khi tốt nghiệp"], answer: 1, explain: "日本で三年働くつもりです、その後帰国 — làm 3 năm ở Nhật rồi về nước." },
  { id: "l15l2", title: "Nghe 2 · Kinh nghiệm du lịch", jp: "京都《きょうと》へ 行《い》ったことが あります。温泉《おんせん》にも 入《はい》りました。でも、スキーを したことが ありません。", vi: "Tôi đã từng đi Kyoto. Cũng đã tắm suối nước nóng. Nhưng chưa từng trượt tuyết.", question: "Bạn ấy chưa từng làm việc gì?", options: ["Đi Kyoto", "Tắm suối nước nóng", "Trượt tuyết"], answer: 2, explain: "スキーをしたことがありません — chưa từng trượt tuyết." },
  { id: "l15l3", title: "Nghe 3 · Ý kiến về kế hoạch", jp: "私《わたし》は この 計画《けいかく》は いいと 思《おも》います。少《すこ》し 難《むずか》しいですが、成功《せいこう》すると 思《おも》います。", vi: "Tôi nghĩ kế hoạch này tốt. Hơi khó một chút nhưng tôi nghĩ sẽ thành công.", question: "Người nói nghĩ gì về kế hoạch?", options: ["Phản đối vì quá khó", "Nghĩ là tốt và sẽ thành công", "Chưa có ý kiến"], answer: 1, explain: "いいと思います、成功すると思います — nghĩ là tốt và sẽ thành công." },
  { id: "l15l4", title: "Nghe 4 · Chuyện tặng quà", jp: "誕生日《たんじょうび》に、友達《ともだち》が 花束《はなたば》を くれました。私《わたし》は お礼《れい》に 本《ほん》を あげました。", vi: "Vào sinh nhật, bạn đã tặng tôi một bó hoa. Tôi tặng lại một quyển sách để cảm ơn.", question: "Ai tặng hoa cho ai?", options: ["Người nói tặng bạn", "Bạn tặng người nói", "Cô giáo tặng cả hai"], answer: 1, explain: "友達が花束をくれました — bạn tặng cho MÌNH nên dùng くれました." },
  { id: "l15l5", title: "Nghe 5 · Truyền đạt lời của cô", jp: "先生《せんせい》は、試験《しけん》は 七月《しちがつ》だと 言《い》っていました。準備《じゅんび》は 六月《ろくがつ》から 始《はじ》めた 方《ほう》が いいそうです。", vi: "Cô đã nói kỳ thi là vào tháng 7. Nghe nói chuẩn bị từ tháng 6 thì tốt hơn.", question: "Kỳ thi diễn ra vào tháng mấy?", options: ["Tháng 6", "Tháng 7", "Tháng 3"], answer: 1, explain: "試験は七月だと言っていました — cô nói kỳ thi vào tháng 7." },
  { id: "l15l6", title: "Nghe 6 · Tiến bộ học tập", jp: "前《まえ》は 日本語《にほんご》で 発表《はっぴょう》できませんでした。今《いま》は できるように なりました。毎日《まいにち》 練習《れんしゅう》したからです。", vi: "Trước đây tôi không thuyết trình được bằng tiếng Nhật. Giờ đã làm được rồi. Vì tôi luyện tập mỗi ngày.", question: "Vì sao người nói tiến bộ?", options: ["Vì đề thi dễ", "Vì luyện tập mỗi ngày", "Vì được bạn giúp làm hộ"], answer: 1, explain: "毎日練習したからです — vì luyện tập mỗi ngày (mẫu 〜ようになりました)." },
  { id: "l15l7", title: "Nghe 7 · Ý định năm sau", jp: "来年《らいねん》、N3を 受《う》けようと 思《おも》います。将来《しょうらい》は 教師《きょうし》に なろうと 思《おも》っています。", vi: "Năm sau tôi đang tính thi N3. Tương lai đang tính trở thành giáo viên.", question: "Ý định năm sau là gì?", options: ["Thi N3", "Về nước", "Kết hôn"], answer: 0, explain: "来年、N3を受けようと思います — đang tính thi N3 (thể ý chí + と思います)." },
  { id: "l15l8", title: "Nghe 8 · Được bạn giúp đỡ", jp: "引《ひ》っ越《こ》しの 時《とき》、友達《ともだち》が 手伝《てつだ》ってくれました。重《おも》い 荷物《にもつ》も 運《はこ》んでくれて、とても 助《たす》かりました。", vi: "Khi chuyển nhà, bạn đã giúp tôi. Đã khuân cả hành lý nặng giúp, thật sự đỡ lắm.", question: "Bạn của người nói đã làm gì?", options: ["Tặng tiền", "Giúp chuyển nhà và khuân đồ nặng", "Cho mượn xe"], answer: 1, explain: "手伝ってくれました、運んでくれました — giúp và khuân đồ cho mình (〜てくれる)." },
];

export const L15_READING: ReadingData = {
  title: "Kế hoạch tương lai của Linh",
  paragraphs: [
    "私《わたし》は 来年《らいねん》の 三月《さんがつ》に 学校《がっこう》を 卒業《そつぎょう》します。卒業《そつぎょう》したら、日本《にほん》の 会社《かいしゃ》で 三年《さんねん》 働《はたら》く つもりです。その 後《あと》、ベトナムへ 帰国《きこく》して、通訳《つうやく》に なりたいです。それが 私《わたし》の 夢《ゆめ》です。",
    "日本《にほん》では 多《おお》くの 経験《けいけん》が ありました。京都《きょうと》へ 旅行《りょこう》したことが あります。温泉《おんせん》にも 入《はい》りました。発表《はっぴょう》で 失敗《しっぱい》したことも ありますが、いい 経験《けいけん》に なりました。前《まえ》は 漢字《かんじ》が 読《よ》めませんでしたが、今《いま》は 読《よ》めるように なりました。",
    "七月《しちがつ》の 試験《しけん》の 目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。合格《ごうかく》できるように、毎日《まいにち》 練習《れんしゅう》しています。先生《せんせい》は「努力《どりょく》すれば 大丈夫《だいじょうぶ》だ」と 言《い》っていました。私《わたし》も そう 思《おも》います。",
  ],
  questions: [
    { q: "リンさんの 夢《ゆめ》は 何《なん》ですか。", options: ["日本《にほん》の 教師《きょうし》に なること", "帰国《きこく》して 通訳《つうやく》に なること", "会社《かいしゃ》を 作《つく》ること"], answer: 1, explain: "Đoạn 1: về nước và trở thành phiên dịch viên — それが私の夢です." },
    { q: "リンさんが 日本《にほん》で したことが ないのは どれですか。", options: ["京都《きょうと》への 旅行《りょこう》", "発表《はっぴょう》での 失敗《しっぱい》", "スキー (bài đọc không nhắc đến)"], answer: 2, explain: "Bài đọc chỉ nhắc: đi Kyoto, tắm 温泉, thất bại khi 発表. Không hề nhắc スキー nên đó là việc chưa được kể là đã làm." },
    { q: "試験《しけん》の 目標《もくひょう》は 何点《なんてん》ですか。", options: ["百分《ひゃくてん》", "百二十点《ひゃくにじゅってん》", "七十点《ななじゅってん》"], answer: 1, explain: "Đoạn 3: 目標は百二十点です — mục tiêu 120 điểm." },
  ],
};

export const L15_QUIZ: QuizQuestion[] = [
  { type: "Chọn nghĩa", q: "「つもりです」の意味は？", options: ["đã từng làm", "dự định sẽ làm", "nghe nói là", "trông có vẻ"], answer: 1, explain: "〜つもりです = dự định (của người nói). Đã từng là 〜たことがあります." },
  { type: "Điền vào câu", q: "京都《きょうと》へ 行《い》った ＿＿ あります。", options: ["ことが", "つもりが", "ように", "とが"], answer: 0, explain: "Kinh nghiệm: thể た + ことがあります." },
  { type: "Chọn kanji theo cách đọc", q: "「いけん」はどれですか。", options: ["意見", "経験", "賛成", "自信"], answer: 0, explain: "いけん = 意見 = ý kiến. 経験 là けいけん (kinh nghiệm)." },
  { type: "Điền vào câu", q: "友達《ともだち》が 私《わたし》に 花束《はなたば》を ＿＿。", options: ["あげました", "くれました", "もらいました", "しました"], answer: 1, explain: "Người khác tặng cho MÌNH: くれました. Chủ ngữ là 友達 (người cho)." },
  { type: "Chọn nghĩa", q: "「帰国」の意味は？", options: ["tốt nghiệp", "về nước", "du học", "xin việc"], answer: 1, explain: "帰国 (きこく) = về nước. 卒業 là tốt nghiệp, 留学 là du học." },
  { type: "Chọn câu đúng ngữ pháp", q: "Câu nào đúng với 〜と思います？", options: ["明日は晴れますと思います", "明日は晴れると思います", "明日は晴れるを思います", "明日は晴れたいと思います"], answer: 1, explain: "Trước と思います phải là thể thường: 晴れると思います." },
  { type: "Điền vào câu", q: "日本語《にほんご》が 話《はな》せる ＿＿ なりました。", options: ["ように", "ことに", "つもりに", "そうに"], answer: 0, explain: "Trở nên làm được: 〜ようになりました." },
  { type: "Chọn nghĩa", q: "「賛成」の反対は？", options: ["反対", "成功", "自信", "反対 (đáp án đúng là はんたい)"], answer: 0, explain: "賛成 (tán thành) ↔ 反対 (phản đối) — cặp từ đối nghĩa của bài." },
  { type: "Điền vào câu", q: "来年《らいねん》、N3を 受《う》け ＿＿ と 思《おも》います。", options: ["よう", "たい", "た", "ない"], answer: 0, explain: "Thể ý chí của 受ける là 受けよう: 受けようと思います (đang tính sẽ thi)." },
  { type: "Chọn kanji theo cách đọc", q: "「そつぎょう」はどれですか。", options: ["卒業", "就職", "進学", "留学"], answer: 0, explain: "そつぎょう = 卒業 = tốt nghiệp. しゅうしょく là 就職 (xin việc)." },
];

export const LESSON15: LessonContent = {
  id: "l15",
  no: 15,
  jpKicker: "意見《いけん》と予定《よてい》",
  titleVi: "Ý kiến, Kế hoạch & Dự định",
  headerBlurb:
    "Bài 15 của lộ trình 16 bài N5 → N4+, làm theo đúng format Bài 1: hội thoại, bài nghe và bài đọc chỉ dùng từ đã dạy trong bài này, cộng từ của Bài 1–14 để ôn lại (ôn xoắn ốc) — Bài 11 cho chuyến đi Kyoto làm vốn kinh nghiệm để kể bằng 〜たことがあります, Bài 9 cho 〜ために và 予定 để phân biệt với つもり. Đây là bài gom nhóm ngữ pháp lõi cuối cùng của N4 trước bài tổng ôn: ý kiến, dự định, kinh nghiệm và cho / nhận.",
  vocabSub:
    "50 từ lõi theo 5 nhóm: ý kiến & suy nghĩ, kế hoạch & dự định, kinh nghiệm & trải nghiệm, cho / nhận & lời mời, mục tiêu học tập & nghề nghiệp. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ. Trọng tâm tuyệt đối là bộ ba cho / nhận あげる・もらう・くれる — phân biệt theo hướng của món quà.",
  grammarSub:
    "7 mẫu, mỗi mẫu 1 công thức + 3 ví dụ chỉ dùng từ của bài, và mỗi mẫu đều xuất hiện thật trong hội thoại của bài — học xong là trình bày được ý kiến, kể được kế hoạch tương lai và kinh nghiệm đã có như một bài nói N4 hoàn chỉnh.",
  numbersTitle: "Năm – lần – điểm số mục tiêu",
  numbersSub:
    "Đọc số năm trong kế hoạch bằng 〜年後, đếm lần trải nghiệm bằng 〜回・〜度, và đọc điểm số mục tiêu của kỳ thi.",
  numberTables: [
    {
      title: "Mốc thời gian của kế hoạch",
      rows: [
        { label: "tháng 3 năm sau: tốt nghiệp", jp: "来年三月卒業", reading: "らいねんさんがつそつぎょう" },
        { label: "tháng 7: kỳ thi JLPT", jp: "七月試験", reading: "しちがつしけん" },
        { label: "làm việc 3 năm ở Nhật", jp: "三年働く", reading: "さんねんはたらく" },
        { label: "3 năm sau: về nước", jp: "三年後に帰国", reading: "さんねんごにきこく" },
        { label: "5 năm sau: mục tiêu cuộc đời", jp: "五年後", reading: "ごねんご" },
      ],
    },
    {
      title: "Đếm lần trải nghiệm (〜回 / 〜度)",
      rows: [
        { label: "một lần", jp: "一度・一回", reading: "いちど・いっかい" },
        { label: "hai lần", jp: "二度・二回", reading: "にど・にかい" },
        { label: "từ ba lần trở lên", jp: "三回以上", reading: "さんかいいじょう" },
        { label: "chưa lần nào (phủ định)", jp: "一度も〜ない", reading: "いちども〜ない" },
      ],
    },
    {
      title: "Điểm số & kết quả",
      rows: [
        { label: "điểm tối đa 180", jp: "百八十点", reading: "ひゃくはちじゅってん" },
        { label: "mục tiêu 120 điểm", jp: "百二十点", reading: "ひゃくにじゅってん" },
        { label: "100 điểm", jp: "百点", reading: "ひゃくてん" },
        { label: "điểm đỗ (ví dụ) 90 điểm", jp: "九十点", reading: "きゅうじゅってん" },
      ],
    },
  ],
  cando: L15_CANDO,
  vocabGroups: L15_VOCAB_GROUPS,
  verbs: L15_VERBS,
  kanji: L15_KANJI,
  grammar: L15_GRAMMAR,
  mistakes: L15_MISTAKES,
  dialogues: L15_DIALOGUES,
  listening: L15_LISTENING,
  reading: L15_READING,
  quiz: L15_QUIZ,
  allWords: buildAllWords(L15_VOCAB_GROUPS, L15_VERBS),
};

/* ================= BÀI 16 · 総まとめとN4+ (TỔNG ÔN N4 + CẦU NỐI N4+) =================
   Bài chốt lộ trình 16 bài: nửa đầu ôn tổng hợp toàn bộ N5→N4 (nhóm từ khóa của
   15 bài trước, đề thi thử kiểu JLPT N4), nửa sau là phần CẦU NỐI N4+ — từ đời
   sống đầu N3 hay dùng nhất và ngữ pháp rút gọn của văn nói (〜ちゃう, 〜なきゃ,
   〜とく, thể ý chí thân mật, 〜んです). Số liệu nhất quán cả bài: Linh thi thử
   N4 ở trường — lần 1 được 95/180 điểm, mục tiêu thi thật tháng 7 là 120/180;
   buổi thi thử vào thứ Bảy, bắt đầu 9:30, phần từ vựng 30 phút. */

export const L16_VOCAB_GROUPS: VocabGroup[] = [
  {
    id: "l16-do-dung-nha",
    title: "Cầu nối N4+: đồ dùng trong nhà hay gặp",
    items: [
      { id: "l16v-genkan", jp: "玄関", reading: "げんかん", vi: "lối vào nhà / tiền sảnh (nơi để giày)", ex: "玄関《げんかん》に 傘《かさ》が あります。", exVi: "Ở lối vào nhà có ô." },
      { id: "l16v-reizouko", jp: "冷蔵庫", reading: "れいぞうこ", vi: "tủ lạnh", ex: "冷蔵庫《れいぞうこ》に 卵《たまご》が あります。", exVi: "Trong tủ lạnh có trứng." },
      { id: "l16v-sentakuki", jp: "洗濯機", reading: "せんたくき", vi: "máy giặt", ex: "洗濯機《せんたくき》が 壊《こわ》れちゃった。", exVi: "Máy giặt bị hỏng mất rồi." },
      { id: "l16v-soujiki", jp: "掃除機", reading: "そうじき", vi: "máy hút bụi", ex: "掃除機《そうじき》を かけます。", exVi: "Tôi hút bụi (bằng máy)." },
      { id: "l16v-renji", jp: "電子レンジ", reading: "でんしレンジ", vi: "lò vi sóng", ex: "電子《でんし》レンジで 温《あたた》めます。", exVi: "Tôi hâm nóng bằng lò vi sóng." },
      { id: "l16v-suihanki", jp: "炊飯器", reading: "すいはんき", vi: "nồi cơm điện", ex: "炊飯器《すいはんき》で ご飯《はん》を 炊《た》きます。", exVi: "Tôi nấu cơm bằng nồi cơm điện." },
      { id: "l16v-futon", jp: "布団", reading: "ふとん", vi: "bộ chăn nệm kiểu Nhật", ex: "布団《ふとん》を 干《ほ》します。", exVi: "Tôi phơi chăn nệm." },
      { id: "l16v-kagami", jp: "鏡", reading: "かがみ", vi: "gương", ex: "鏡《かがみ》を 見《み》ます。", exVi: "Tôi soi gương." },
      { id: "l16v-gomibako", jp: "ゴミ箱", reading: "ゴミばこ", vi: "thùng rác", ex: "ゴミ箱《ばこ》は 台所《だいどころ》に あります。", exVi: "Thùng rác ở trong bếp." },
      { id: "l16v-yuubinuke", jp: "郵便受け", reading: "ゆうびんうけ", vi: "hộp thư (ở cửa nhà)", ex: "郵便受《ゆうびんう》けに 手紙《てがみ》が 入《はい》っています。", exVi: "Trong hộp thư có thư." },
    ],
  },
  {
    id: "l16-van-noi",
    title: "Cầu nối N4+: từ văn nói hay dùng hằng ngày",
    items: [
      { id: "l16v-jitsuwa", jp: "実は", reading: "じつは", vi: "thật ra là… (mở đầu khi thú nhận / tiết lộ)", ex: "実《じつ》は、まだ 終《お》わってないんだ。", exVi: "Thật ra là tớ vẫn chưa làm xong." },
      { id: "l16v-yappari", jp: "やっぱり", reading: "やっぱり", vi: "quả nhiên / đúng như dự đoán; rốt cuộc vẫn", ex: "やっぱり 雨《あめ》だね。", exVi: "Quả nhiên trời mưa nhỉ." },
      { id: "l16v-chanto", jp: "ちゃんと", reading: "ちゃんと", vi: "đàng hoàng / tử tế, đúng cách", ex: "ちゃんと 準備《じゅんび》しなきゃ。", exVi: "Phải chuẩn bị đàng hoàng mới được." },
      { id: "l16v-shikkari", jp: "しっかり", reading: "しっかり", vi: "chắc chắn / vững vàng, nghiêm túc", ex: "しっかり 勉強《べんきょう》しよう。", exVi: "Học hành nghiêm túc nào." },
      { id: "l16v-tsuideni", jp: "ついでに", reading: "ついでに", vi: "nhân tiện (làm luôn việc khác)", ex: "買《か》い物《もの》の ついでに、郵便局《ゆうびんきょく》へ 行《い》く。", exVi: "Nhân tiện đi mua đồ, tớ ghé bưu điện luôn." },
      { id: "l16v-wazawaza", jp: "わざわざ", reading: "わざわざ", vi: "cất công / cố tình làm riêng việc đó", ex: "わざわざ 来《き》てくれて ありがとう。", exVi: "Cảm ơn vì đã cất công đến." },
      { id: "l16v-narubeku", jp: "なるべく", reading: "なるべく", vi: "càng ~ càng tốt / cố gắng tối đa", ex: "なるべく 早《はや》く 起《お》きる。", exVi: "Tớ cố dậy càng sớm càng tốt." },
      { id: "l16v-kekkyoku", jp: "結局", reading: "けっきょく", vi: "rốt cuộc / kết cục là", ex: "結局《けっきょく》、行《い》かなかった。", exVi: "Rốt cuộc tớ đã không đi." },
      { id: "l16v-tochuu", jp: "途中", reading: "とちゅう", vi: "giữa đường / giữa chừng", ex: "途中《とちゅう》で 雨《あめ》が 降《ふ》ってきた。", exVi: "Giữa đường thì trời đổ mưa." },
      { id: "l16v-saikin", jp: "最近", reading: "さいきん", vi: "dạo này / gần đây", ex: "最近《さいきん》、忙《いそが》しいんだ。", exVi: "Dạo này tớ bận." },
    ],
  },
  {
    id: "l16-tu-noi",
    title: "Cầu nối N4+: từ nối & diễn đạt nâng cao",
    items: [
      { id: "l16v-tatoeba", jp: "例えば", reading: "たとえば", vi: "ví dụ như / chẳng hạn", ex: "例《たと》えば、京都《きょうと》や 奈良《なら》です。", exVi: "Ví dụ như Kyoto hay Nara." },
      { id: "l16v-tsumari", jp: "つまり", reading: "つまり", vi: "tóm lại / nghĩa là", ex: "つまり、明日《あした》は 休《やす》みだ。", exVi: "Tóm lại, ngày mai được nghỉ." },
      { id: "l16v-shikashi", jp: "しかし", reading: "しかし", vi: "tuy nhiên (trang trọng hơn でも)", ex: "難《むずか》しい。しかし、面白《おもしろ》い。", exVi: "Khó. Tuy nhiên, thú vị." },
      { id: "l16v-soreni", jp: "それに", reading: "それに", vi: "hơn nữa / thêm vào đó", ex: "安《やす》い。それに、駅《えき》に 近《ちか》い。", exVi: "Rẻ. Hơn nữa, gần ga." },
      { id: "l16v-okagede", jp: "おかげで", reading: "おかげで", vi: "nhờ có… (kết quả tốt)", ex: "先生《せんせい》の おかげで 合格《ごうかく》できた。", exVi: "Nhờ cô mà tớ đỗ được." },
      { id: "l16v-seide", jp: "せいで", reading: "せいで", vi: "tại vì… (kết quả xấu)", ex: "雨《あめ》の せいで 濡《ぬ》れちゃった。", exVi: "Tại mưa mà tớ bị ướt mất." },
      { id: "l16v-kawarini", jp: "代わりに", reading: "かわりに", vi: "thay vì / thay cho", ex: "バスの 代《か》わりに 電車《でんしゃ》で 行《い》く。", exVi: "Thay vì xe buýt, tớ đi tàu." },
      { id: "l16v-aikawarazu", jp: "相変わらず", reading: "あいかわらず", vi: "vẫn như mọi khi / vẫn như xưa", ex: "相変《あいか》わらず 忙《いそが》しいね。", exVi: "Cậu vẫn bận như mọi khi nhỉ." },
      { id: "l16v-sonotame", jp: "そのため", reading: "そのため", vi: "vì vậy / vì lý do đó (văn viết)", ex: "雪《ゆき》が 降《ふ》った。そのため、電車《でんしゃ》が 遅《おく》れた。", exVi: "Tuyết đã rơi. Vì vậy, tàu bị muộn." },
      { id: "l16v-tokorode", jp: "ところで", reading: "ところで", vi: "mà này / nhân tiện chuyển chủ đề", ex: "ところで、試験《しけん》は いつ？", exVi: "Mà này, kỳ thi là khi nào?" },
    ],
  },
  {
    id: "l16-cong-viec",
    title: "Cầu nối N4+: công việc & giao tiếp xã hội",
    items: [
      { id: "l16v-kaigi", jp: "会議", reading: "かいぎ", vi: "cuộc họp", ex: "会議《かいぎ》は 三時《さんじ》からです。", exVi: "Cuộc họp từ 3 giờ." },
      { id: "l16v-shucchou", jp: "出張", reading: "しゅっちょう", vi: "chuyến công tác", ex: "来週《らいしゅう》、大阪《おおさか》へ 出張《しゅっちょう》します。", exVi: "Tuần sau tôi đi công tác Osaka." },
      { id: "l16v-uchiawase", jp: "打ち合わせ", reading: "うちあわせ", vi: "buổi họp bàn / thống nhất trước", ex: "打《う》ち合《あ》わせは 明日《あした》です。", exVi: "Buổi họp bàn là ngày mai." },
      { id: "l16v-shorui", jp: "書類", reading: "しょるい", vi: "tài liệu / giấy tờ công việc", ex: "書類《しょるい》を 準備《じゅんび》しなきゃ。", exVi: "Phải chuẩn bị tài liệu mới được." },
      { id: "l16v-mail", jp: "メール", reading: "メール", vi: "thư điện tử / email", ex: "メールを 送《おく》っておきます。", exVi: "Tôi sẽ gửi email sẵn." },
      { id: "l16v-pc", jp: "パソコン", reading: "パソコン", vi: "máy tính cá nhân", ex: "パソコンが 壊《こわ》れちゃった。", exVi: "Máy tính bị hỏng mất rồi." },
      { id: "l16v-juuden", jp: "充電", reading: "じゅうでん", vi: "việc sạc pin", ex: "携帯《けいたい》を 充電《じゅうでん》しなきゃ。", exVi: "Phải sạc điện thoại mới được." },
      { id: "l16v-moshi", jp: "模試", reading: "もし", vi: "kỳ thi thử", ex: "模試《もし》は 土曜日《どようび》です。", exVi: "Kỳ thi thử vào thứ Bảy." },
      { id: "l16v-tensuu", jp: "点数", reading: "てんすう", vi: "điểm số", ex: "点数《てんすう》は 九十五点《きゅうじゅうごてん》でした。", exVi: "Điểm số là 95 điểm." },
      { id: "l16v-goukaku-on", jp: "合格", reading: "ごうかく", vi: "việc đỗ (ôn Bài 15)", ex: "合格《ごうかく》できるように 頑張《がんば》ろう。", exVi: "Cố gắng để đỗ nào." },
    ],
  },
  {
    id: "l16-on-khoa",
    title: "Ôn nhanh: 10 từ khóa của cả lộ trình",
    items: [
      { id: "l16v-gakkou", jp: "学校", reading: "がっこう", vi: "trường học (Bài 1)", ex: "学校《がっこう》で 模試《もし》を 受《う》けます。", exVi: "Tôi thi thử ở trường." },
      { id: "l16v-densha", jp: "電車", reading: "でんしゃ", vi: "tàu điện (Bài 3)", ex: "電車《でんしゃ》が 遅《おく》れちゃった。", exVi: "Tàu bị muộn mất rồi." },
      { id: "l16v-byouin", jp: "病院", reading: "びょういん", vi: "bệnh viện (Bài 7)", ex: "病院《びょういん》の 予約《よやく》を しなきゃ。", exVi: "Phải đặt lịch bệnh viện mới được." },
      { id: "l16v-ginkou", jp: "銀行", reading: "ぎんこう", vi: "ngân hàng (Bài 10)", ex: "銀行《ぎんこう》で お金《かね》を 下《お》ろしとく。", exVi: "Tớ rút tiền sẵn ở ngân hàng." },
      { id: "l16v-ryokou", jp: "旅行", reading: "りょこう", vi: "du lịch (Bài 11)", ex: "旅行《りょこう》の 写真《しゃしん》を 見《み》せて。", exVi: "Cho tớ xem ảnh chuyến đi đi." },
      { id: "l16v-tenki", jp: "天気", reading: "てんき", vi: "thời tiết (Bài 12)", ex: "天気《てんき》が よくなってきた。", exVi: "Thời tiết đã đẹp lên rồi." },
      { id: "l16v-kisoku", jp: "規則", reading: "きそく", vi: "quy tắc (Bài 13)", ex: "規則《きそく》は 守《まも》らなきゃ。", exVi: "Quy tắc thì phải tuân thủ mới được." },
      { id: "l16v-iken", jp: "意見", reading: "いけん", vi: "ý kiến (Bài 15)", ex: "意見《いけん》を 聞《き》かせて。", exVi: "Cho tớ nghe ý kiến của cậu." },
      { id: "l16v-shourai", jp: "将来", reading: "しょうらい", vi: "tương lai (Bài 15)", ex: "将来《しょうらい》の こと、考《かんが》えた？", exVi: "Chuyện tương lai, cậu nghĩ chưa?" },
      { id: "l16v-yume", jp: "夢", reading: "ゆめ", vi: "ước mơ (Bài 15)", ex: "夢《ゆめ》に 近《ちか》づいてきた。", exVi: "Tớ đã đến gần ước mơ hơn rồi." },
    ],
  },
];

export const L16_VERBS: VerbItem[] = [
  { id: "l16vb-maniau", jp: "間に合う", reading: "まにあう", group: "I", particle: "[Việc / giờ] に 間に合う", structure: "[終電《しゅうでん》] に 間に合います", masu: "間に合います", te: "間に合って", usage: "Kịp (giờ / hạn): đích kịp đi với に — 電車に間に合います, 期限に間に合いました. Phủ định 間に合わない là câu cứu nguy kinh điển. Văn nói rút gọn hay đi với 〜なきゃ: 急がなきゃ、間に合わない. Nhóm I đuôi う: まにあう → まにあって.", vi: "kịp (giờ / hạn chót)", ex: "急《いそ》がなきゃ、終電《しゅうでん》に 間《ま》に合《あ》わないよ。", exVi: "Không nhanh lên là không kịp chuyến tàu cuối đâu." },
  { id: "l16vb-atsumaru", jp: "集まる", reading: "あつまる", group: "I", particle: "[Người] が [Nơi] に 集まる", structure: "[駅前《えきまえ》] に 集まります", masu: "集まります", te: "集まって", usage: "Tụ tập / tập trung (tự động — người tự đến): nơi tập trung đi với に. Cặp tha động là 集める (mình thu thập / gom lại). Phân biệt: 人が集まる (người tụ lại) vs 切手を集める (sưu tầm tem). Nhóm I đuôi る: あつまる → あつまって.", vi: "tụ tập / tập trung lại", ex: "九時《くじ》に 駅前《えきまえ》に 集《あつ》まろう。", exVi: "9 giờ tập trung ở trước ga nhé." },
  { id: "l16vb-atsumeru", jp: "集める", reading: "あつめる", group: "II", particle: "[Đồ / thông tin] を 集める", structure: "[資料《しりょう》] を 集めます", masu: "集めます", te: "集めて", usage: "Thu thập / gom lại (tha động — mình chủ động gom): thứ gom đi với を — 資料を集めます, お金を集めます. Cặp tự động là 集まる. Nhóm II bỏ る: あつめる → あつめて.", vi: "thu thập / gom lại", ex: "試験《しけん》の 資料《しりょう》を 集《あつ》めとく。", exVi: "Tớ gom sẵn tài liệu thi." },
  { id: "l16vb-todokeru", jp: "届ける", reading: "とどける", group: "II", particle: "[Đồ] を [Người / nơi] に 届ける", structure: "[荷物《にもつ》] を [友達《ともだち》に] 届けます", masu: "届けます", te: "届けて", usage: "Mang / giao đồ đến tận nơi: đồ đi với を, người nhận đi với に. Cặp tự động là 届く của Bài 8 (đồ tự đến). 届ける là phía người chủ động mang đi. Nhóm II bỏ る: とどける → とどけて.", vi: "mang giao đến / chuyển đến tận tay", ex: "忘《わす》れ物《もの》を 友達《ともだち》に 届《とど》けます。", exVi: "Tôi mang đồ bỏ quên đến cho bạn." },
  { id: "l16vb-ukeru", jp: "受ける", reading: "うける", group: "II", particle: "[Thi / phỏng vấn] を 受ける", structure: "[試験《しけん》] を 受けます", masu: "受けます", te: "受けて", usage: "Dự (thi / phỏng vấn) / nhận (dịch vụ): kỳ thi đi với を — JLPTを受けます, 面接を受けます. Đây là động từ chuẩn khi nói về việc đi thi, khác 受験する trang trọng hơn. Nhóm II bỏ る: うける → うけて.", vi: "dự thi / nhận (dịch vụ, phỏng vấn)", ex: "七月《しちがつ》に N4を 受《う》けます。", exVi: "Tháng 7 tôi dự thi N4." },
  { id: "l16vb-tsuzukeru", jp: "続ける", reading: "つづける", group: "II", particle: "[Việc] を 続ける", structure: "[勉強《べんきょう》] を 続けます", masu: "続けます", te: "続けて", usage: "Tiếp tục làm (tha động — mình duy trì): việc làm đi với を — 勉強を続けます. Ghép sau thể て: 勉強し続ける (tiếp tục học mãi). Cặp tự động là 続く (sự việc tự tiếp diễn: 雨が続く). Nhóm II bỏ る.", vi: "tiếp tục (làm việc gì)", ex: "毎日《まいにち》 練習《れんしゅう》を 続《つづ》けます。", exVi: "Tôi tiếp tục luyện tập mỗi ngày." },
  { id: "l16vb-tsuzuku", jp: "続く", reading: "つづく", group: "I", particle: "[Sự việc] が 続く", structure: "[雨《あめ》] が 続きます", masu: "続きます", te: "続いて", usage: "Tiếp diễn (tự động): sự việc đi với が — 雨が続きます, 忙しい日が続いています. Không có tân ngữ. Nhóm I đuôi く: つづく → つづいて.", vi: "tiếp diễn / kéo dài", ex: "忙《いそが》しい 日《ひ》が 続《つづ》いています。", exVi: "Những ngày bận rộn đang tiếp diễn." },
  { id: "l16vb-hajimeru", jp: "始める", reading: "はじめる", group: "II", particle: "[Việc] を 始める", structure: "[勉強《べんきょう》] を 始めます", masu: "始めます", te: "始めて", usage: "Bắt đầu làm (tha động): việc bắt đầu đi với を — 勉強を始めます. Ghép sau thể ます bỏ ます: 咲き始める (bắt đầu nở — Bài 12 đã gặp). Cặp tự động là 始まる (việc tự bắt đầu: 授業が始まる). Nhóm II bỏ る.", vi: "bắt đầu (làm việc gì)", ex: "今日《きょう》から 復習《ふくしゅう》を 始《はじ》めます。", exVi: "Từ hôm nay tôi bắt đầu ôn tập." },
  { id: "l16vb-hajimaru", jp: "始まる", reading: "はじまる", group: "I", particle: "[Sự kiện] が 始まる", structure: "[模試《もし》] が 始まります", masu: "始まります", te: "始まって", usage: "Bắt đầu (tự động — sự kiện tự diễn ra): sự kiện đi với が — 試験が始まります, 映画が始まった. Không dùng cho hành động của mình. Nhóm I đuôi る: はじまる → はじまって.", vi: "(sự kiện) bắt đầu", ex: "模試《もし》が 九時半《くじはん》に 始《はじ》まります。", exVi: "Kỳ thi thử bắt đầu lúc 9 giờ 30." },
  { id: "l16vb-owaru", jp: "終わる", reading: "おわる", group: "I", particle: "[Sự kiện / việc] が 終わる", structure: "[授業《じゅぎょう》] が 終わります", masu: "終わります", te: "終わって", usage: "Kết thúc: sự kiện đi với が — 授業が終わりました. Dạng rút gọn văn nói: 終わっちゃった (xong mất rồi / đã kết thúc mất). Ghép sau thể て: 食べて終わる ít dùng — thường là 〜終わる sau thể ます bỏ ます: 読み終わる (đọc xong). Nhóm I đuôi る: おわる → おわって.", vi: "kết thúc / xong", ex: "模試《もし》が 終《お》わったら、答《こた》えを 確認《かくにん》しよう。", exVi: "Thi thử xong thì kiểm tra đáp án nhé." },
];

export const L16_KANJI: KanjiItem[] = [
  { char: "玄", on: "ゲン", kun: "—", vi: "huyền / tối sâu (trong 玄関)", compounds: [ { jp: "玄関", reading: "げんかん", vi: "lối vào nhà", inLesson: true } ]},
  { char: "関", on: "カン", kun: "せき", vi: "quan / cửa ải (trong 玄関)", compounds: [ { jp: "玄関", reading: "げんかん", vi: "lối vào nhà", inLesson: true }, { jp: "関係", reading: "かんけい", vi: "quan hệ", inLesson: false } ]},
  { char: "冷", on: "レイ", kun: "つめ・たい", vi: "lạnh (đồ vật)", compounds: [ { jp: "冷蔵庫", reading: "れいぞうこ", vi: "tủ lạnh", inLesson: true }, { jp: "冷たい", reading: "つめたい", vi: "lạnh (khi chạm)", inLesson: false } ]},
  { char: "蔵", on: "ゾウ", kun: "くら", vi: "kho / cất giữ", compounds: [ { jp: "冷蔵庫", reading: "れいぞうこ", vi: "tủ lạnh", inLesson: true } ]},
  { char: "庫", on: "コ", kun: "くら", vi: "kho", compounds: [ { jp: "冷蔵庫", reading: "れいぞうこ", vi: "tủ lạnh", inLesson: true }, { jp: "車庫", reading: "しゃこ", vi: "nhà để xe", inLesson: false } ]},
  { char: "洗", on: "セン", kun: "あら・う", vi: "giặt / rửa", compounds: [ { jp: "洗濯機", reading: "せんたくき", vi: "máy giặt", inLesson: true }, { jp: "洗う", reading: "あらう", vi: "rửa (Bài 4)", inLesson: true } ]},
  { char: "濯", on: "タク", kun: "—", vi: "giặt giũ (trong 洗濯)", compounds: [ { jp: "洗濯", reading: "せんたく", vi: "việc giặt", inLesson: true } ]},
  { char: "掃", on: "ソウ", kun: "は・く", vi: "quét / dọn", compounds: [ { jp: "掃除機", reading: "そうじき", vi: "máy hút bụi", inLesson: true }, { jp: "掃除", reading: "そうじ", vi: "dọn dẹp (Bài 4)", inLesson: true } ]},
  { char: "除", on: "ジョ", kun: "のぞ・く", vi: "trừ / loại bỏ", compounds: [ { jp: "掃除", reading: "そうじ", vi: "dọn dẹp", inLesson: true } ]},
  { char: "鏡", on: "キョウ", kun: "かがみ", vi: "gương", compounds: [ { jp: "鏡", reading: "かがみ", vi: "gương", inLesson: true }, { jp: "眼鏡", reading: "めがね", vi: "kính mắt (Bài 14)", inLesson: true } ]},
  { char: "会", on: "カイ", kun: "あ・う", vi: "hội / gặp", compounds: [ { jp: "会議", reading: "かいぎ", vi: "cuộc họp", inLesson: true }, { jp: "大会", reading: "たいかい", vi: "đại hội (Bài 15)", inLesson: true } ]},
  { char: "議", on: "ギ", kun: "—", vi: "nghị / bàn bạc", compounds: [ { jp: "会議", reading: "かいぎ", vi: "cuộc họp", inLesson: true } ]},
  { char: "出", on: "シュツ", kun: "で・る", vi: "xuất / ra", compounds: [ { jp: "出張", reading: "しゅっちょう", vi: "công tác", inLesson: true }, { jp: "思い出", reading: "おもいで", vi: "kỷ niệm (Bài 15)", inLesson: true } ]},
  { char: "張", on: "チョウ", kun: "は・る", vi: "trương / căng", compounds: [ { jp: "出張", reading: "しゅっちょう", vi: "công tác", inLesson: true }, { jp: "頑張る", reading: "がんばる", vi: "cố gắng (Bài 15)", inLesson: true } ]},
  { char: "書", on: "ショ", kun: "か・く", vi: "viết / thư", compounds: [ { jp: "書類", reading: "しょるい", vi: "tài liệu", inLesson: true }, { jp: "図書室", reading: "としょしつ", vi: "thư viện (Bài 13)", inLesson: true } ]},
  { char: "類", on: "ルイ", kun: "—", vi: "loại", compounds: [ { jp: "書類", reading: "しょるい", vi: "tài liệu", inLesson: true }, { jp: "種類", reading: "しゅるい", vi: "chủng loại", inLesson: false } ]},
  { char: "集", on: "シュウ", kun: "あつ・まる", vi: "tập / gom", compounds: [ { jp: "集まる", reading: "あつまる", vi: "tụ tập", inLesson: true }, { jp: "集合", reading: "しゅうごう", vi: "tập trung (Bài 11)", inLesson: true } ]},
  { char: "続", on: "ゾク", kun: "つづ・く", vi: "tục / tiếp", compounds: [ { jp: "続ける", reading: "つづける", vi: "tiếp tục làm", inLesson: true }, { jp: "続く", reading: "つづく", vi: "tiếp diễn", inLesson: true } ]},
  { char: "終", on: "シュウ", kun: "お・わる", vi: "chung / kết thúc", compounds: [ { jp: "終わる", reading: "おわる", vi: "kết thúc", inLesson: true }, { jp: "終電", reading: "しゅうでん", vi: "tàu cuối (Bài 11)", inLesson: true } ]},
  { char: "決", on: "ケツ", kun: "き・まる", vi: "quyết", compounds: [ { jp: "決まる", reading: "きまる", vi: "được quyết định", inLesson: true }, { jp: "決める", reading: "きめる", vi: "quyết định (Bài 15)", inLesson: true } ]},
];

export const L16_CANDO: { jp: string; vi: string }[] = [
  { jp: "模試《もし》を 受《う》けて、点数《てんすう》と 弱《よわ》い 所《ところ》が 分《わ》かります。", vi: "Làm được đề thi thử kiểu JLPT N4, đọc được điểm số và biết phần mình còn yếu để ôn lại." },
  { jp: "友達《ともだち》と 普通体《ふつうたい》で 話《はな》すことが できます。", vi: "Nói chuyện được với bạn bè bằng thể thường và các dạng rút gọn 〜ちゃう, 〜なきゃ, 〜とく." },
  { jp: "家《いえ》の 電化製品《でんかせいひん》の 名前《なまえ》が 言《い》えます。", vi: "Gọi tên được các đồ điện trong nhà kiểu Nhật: tủ lạnh, máy giặt, máy hút bụi, lò vi sóng, nồi cơm." },
  { jp: "全《ぜん》16課《か》の 言葉《ことば》を 使《つか》って 自己紹介《じこしょうかい》と 将来《しょうらい》の 話《はなし》が できます。", vi: "Dùng vốn từ của cả 16 bài để tự giới thiệu và nói về tương lai trong một bài nói hoàn chỉnh." },
  { jp: "次《つぎ》の 目標《もくひょう》 (N3) への 計画《けいかく》が 立《た》てられます。", vi: "Lập được kế hoạch bước tiếp theo lên N3 từ nền N4+ này." },
];

export const L16_GRAMMAR: GrammarItem[] = [
  {
    id: "l16g-plain",
    title: "Tổng ôn thể thường (普通体) — nền của mọi rút gọn",
    formula: "ます形 → 辞書形 / た形 / ない形 / だ (danh từ・な形)",
    useVi: "Toàn bộ ngữ pháp rút gọn của bài này đứng trên thể thường: 行く・行った・行かない, 食べる・食べた・食べない, する・した・しない, 高い・高かった・高くない, 静かだ・学生だ. Nói với bạn bè, viết nhật ký, và mọi mẫu 〜と思います / 〜たことがあります đều dùng thể thường.",
    examples: [
      { jp: "明日《あした》、試験《しけん》を 受《う》ける。", vi: "Mai tớ thi. (thể thường)" },
      { jp: "昨日《きのう》は 忙《いそが》しかった。", vi: "Hôm qua tớ bận." },
      { jp: "今日《きょう》は 行《い》かない。家《いえ》で 勉強《べんきょう》する。", vi: "Hôm nay tớ không đi. Tớ học ở nhà." },
    ],
    dialogueJp: "明日《あした》、模試《もし》を 受《う》けるんだ。今日《きょう》は 早《はや》く 寝《ね》る。",
    dialogueVi: "Mai tớ thi thử đấy. Hôm nay tớ ngủ sớm. (Hội thoại 1)",
  },
  {
    id: "l16g-chau",
    title: "Cầu nối N4+: 〜てしまう → 〜ちゃう / 〜じゃう",
    formula: "Động từ thể て + しまう → ちゃう (て) / じゃう (で)",
    useVi: "\"Làm mất / lỡ làm / xong mất rồi\": 食べてしまう → 食べちゃう, 忘れてしまう → 忘れちゃう, 読んでしまう → 読んじゃう. Nuance: tiếc nuối / lỡ tay (壊れちゃった = hỏng mất rồi) hoặc hoàn tất hẳn (終わっちゃった = xong hết rồi). Đây là dạng rút gọn nghe nhiều nhất trong hội thoại đời thường Nhật.",
    examples: [
      { jp: "洗濯機《せんたくき》が 壊《こわ》れちゃった。", vi: "Máy giặt hỏng mất rồi." },
      { jp: "宿題《しゅくだい》、忘《わす》れちゃった。", vi: "Tớ quên mất bài tập rồi." },
      { jp: "ケーキ、全部《ぜんぶ》 食《た》べちゃった。", vi: "Tớ ăn hết sạch bánh rồi." },
    ],
    dialogueJp: "電車《でんしゃ》が 遅《おく》れちゃって、遅刻《ちこく》しちゃった。",
    dialogueVi: "Tàu bị muộn mất, tớ đi trễ mất rồi. (Hội thoại 2)",
  },
  {
    id: "l16g-nakya",
    title: "Cầu nối N4+: 〜なければならない → 〜なきゃ",
    formula: "Động từ thể ない (bỏ い) + なきゃ (+ いけない / ならない)",
    useVi: "Dạng nói tắt của bắt buộc ở Bài 8/13: 行かなければならない → 行かなきゃ. Thường lược luôn phần sau: 勉強しなきゃ (phải học mới được). Trang trọng hơn một chút là 〜なくちゃ. Chỉ dùng với bạn bè / tự nói với mình — với thầy cô và cấp trên vẫn dùng đầy đủ 〜なければなりません.",
    examples: [
      { jp: "ちゃんと 準備《じゅんび》しなきゃ。", vi: "Phải chuẩn bị đàng hoàng mới được." },
      { jp: "携帯《けいたい》を 充電《じゅうでん》しなきゃ。", vi: "Phải sạc điện thoại mới được." },
      { jp: "急《いそ》がなきゃ、間《ま》に合《あ》わないよ。", vi: "Không nhanh lên là không kịp đâu." },
    ],
    dialogueJp: "明日《あした》の 模試《もし》、しっかり 準備《じゅんび》しなきゃね。",
    dialogueVi: "Kỳ thi thử ngày mai, phải chuẩn bị nghiêm túc đấy. (Hội thoại 1)",
  },
  {
    id: "l16g-toku",
    title: "Cầu nối N4+: 〜ておく → 〜とく",
    formula: "Động từ thể て + おく → とく (て) / どく (で)",
    useVi: "Dạng nói tắt của 〜ておきます ở Bài 10 (làm sẵn trước): 買っておく → 買っとく, 読んでおく → 読んどく, 調べておく → 調べとく. Nghe trong mọi hội thoại chuẩn bị: 切符を買っとくね (tớ mua sẵn vé nhé).",
    examples: [
      { jp: "資料《しりょう》を 集《あつ》めとく。", vi: "Tớ gom sẵn tài liệu." },
      { jp: "お金《かね》を 下《お》ろしとく。", vi: "Tớ rút sẵn tiền." },
      { jp: "答《こた》えを 確認《かくにん》しとく。", vi: "Tớ kiểm tra sẵn đáp án." },
    ],
    dialogueJp: "切符《きっぷ》は 買《か》っとくから、心配《しんぱい》しないで。",
    dialogueVi: "Vé tớ mua sẵn rồi nên đừng lo. (Hội thoại 3)",
  },
  {
    id: "l16g-chaikenai",
    title: "Cầu nối N4+: 〜てはいけない → 〜ちゃいけない / 〜ちゃだめ",
    formula: "Động từ thể て + はいけない → ちゃ いけない / じゃ いけない",
    useVi: "Dạng nói tắt của mẫu cấm ở Bài 8/13: 食べてはいけない → 食べちゃいけない, 飲んではいけない → 飲んじゃいけない. Với bạn bè còn hay nói 〜ちゃだめ (không được đâu). Văn viết và nơi công cộng vẫn dùng đầy đủ 〜てはいけません / 禁止.",
    examples: [
      { jp: "ここで 写真《しゃしん》 撮《と》っちゃいけないよ。", vi: "Ở đây không được chụp ảnh đâu." },
      { jp: "試験中《しけんちゅう》、話《はな》しちゃだめ。", vi: "Đang thi thì không được nói chuyện." },
      { jp: "遅刻《ちこく》しちゃいけない。", vi: "Không được đi trễ." },
    ],
    dialogueJp: "模試《もし》の 前《まえ》の日《ひ》は、夜更《よふ》かししちゃだめだよ。",
    dialogueVi: "Đêm trước kỳ thi thử thì không được thức khuya đâu. (Hội thoại 1)",
  },
  {
    id: "l16g-volitional-casual",
    title: "Cầu nối N4+: Thể ý chí thân mật 〜よう (rủ rê bạn bè)",
    formula: "Thể ý chí (行こう・食べよう・しよう) đứng một mình / + か",
    useVi: "Dạng thân mật của 〜ましょう: 行こう (đi thôi), 頑張ろう (cố lên nào), 集まろう (tập trung nào). Hỏi rủ rê: 行こうか. Đây chính là thể đã học ở Bài 15 (〜ようと思います) nay dùng trực tiếp trong văn nói.",
    examples: [
      { jp: "九時《くじ》に 集《あつ》まろう。", vi: "9 giờ tập trung nhé." },
      { jp: "合格《ごうかく》できるように 頑張《がんば》ろう。", vi: "Cố gắng để đỗ nào." },
      { jp: "終《お》わったら、答《こた》えを 確認《かくにん》しよう。", vi: "Xong thì kiểm tra đáp án nhé." },
    ],
    dialogueJp: "明日《あした》、九時《くじ》に 駅前《えきまえ》に 集《あつ》まろう。",
    dialogueVi: "Mai 9 giờ tập trung ở trước ga nhé. (Hội thoại 3)",
  },
  {
    id: "l16g-ndesu",
    title: "Cầu nối N4+: 〜んです / 〜んだ (giải thích & nhấn mạnh)",
    formula: "Thể thường + んです (lịch sự) / んだ (thân mật) ・ Danh từ・な形 + なんです",
    useVi: "\"Là vì… / thật ra là…\": giải thích lý do, tiết lộ thông tin mới, hỏi sâu thêm — 遅れたんです (tại tớ bị muộn), 明日試験なんです (thật ra mai tớ có thi). Ghép với 実は ở phần từ vựng: 実は、まだ終わってないんだ. Hỏi: どうしたんですか (có chuyện gì thế?).",
    examples: [
      { jp: "実《じつ》は、明日《あした》 模試《もし》なんです。", vi: "Thật ra là mai tớ có kỳ thi thử." },
      { jp: "電車《でんしゃ》が 遅《おく》れたんです。", vi: "Là vì tàu bị muộn ạ." },
      { jp: "どうしたんですか。元気《げんき》じゃなさそうです。", vi: "Có chuyện gì thế ạ? Trông bạn không khỏe." },
    ],
    dialogueJp: "実《じつ》は、まだ 復習《ふくしゅう》が 終《お》わってないんだ。",
    dialogueVi: "Thật ra là tớ vẫn chưa ôn xong. (Hội thoại 2)",
  },
  {
    id: "l16g-tekuru-teiku",
    title: "Cầu nối N4+: 〜てきます / 〜ていきます (thay đổi tiếp diễn)",
    formula: "Động từ thể て + きます (đến hiện tại) / いきます (từ nay về sau)",
    useVi: "Diễn tả thay đổi kéo dài: 暖かくなってきました (trời đã ấm dần lên — từ trước đến nay), 日本語が上手になっていきます (tiếng Nhật sẽ giỏi dần lên — từ nay về sau). Bài 12 đã gặp 曇ってきました; đây là lúc học nó thành mẫu hoàn chỉnh để kết lại hành trình N4.",
    examples: [
      { jp: "天気《てんき》が よくなってきました。", vi: "Thời tiết đã đẹp dần lên." },
      { jp: "夢《ゆめ》に 近《ちか》づいてきました。", vi: "Tớ đã đến gần ước mơ hơn." },
      { jp: "これからも 勉強《べんきょう》を 続《つづ》けていきます。", vi: "Từ nay tớ vẫn sẽ tiếp tục học." },
    ],
    dialogueJp: "日本語《にほんご》、前《まえ》より 上手《じょうず》に なってきたね。",
    dialogueVi: "Tiếng Nhật của cậu đã giỏi hơn trước rồi đấy. (Hội thoại 6)",
  },
];

export const L16_MISTAKES: { wrong: string; right: string; why: string }[] = [
  {
    wrong: "先生《せんせい》、明日《あした》は 行《い》かなきゃいけません。",
    right: "先生《せんせい》、明日《あした》は 行《い》かなければなりません。",
    why: "〜なきゃ là văn NÓI rút gọn, chỉ dùng với bạn bè / người thân. Với thầy cô, cấp trên, trong văn viết và kỳ thi phải dùng đầy đủ 〜なければなりません. Dùng nhầm mức lịch sự là lỗi giao tiếp, không phải lỗi ngữ pháp thuần túy.",
  },
  {
    wrong: "ケーキを 食《た》べちゃったは いけません。",
    right: "ケーキを 食《た》べちゃいました。/ ここでは 食《た》べちゃいけません。",
    why: "〜ちゃう (lỡ làm mất rồi) và 〜ちゃいけない (không được làm) là hai mẫu khác nhau bị rút gọn giống nhau ở đầu. 食べちゃった = đã ăn mất rồi (sự đã rồi); cấm là 食べちゃいけない.",
  },
  {
    wrong: "友達《ともだち》に「行《い》きます」と 話《はな》します。(nói chuyện thân mật)",
    right: "友達《ともだち》と 普通体《ふつうたい》で 話《はな》します。「明日《あした》 行《い》くよ」。",
    why: "Nói chuyện hằng ngày với bạn bè bằng thể ます từ đầu đến cuối nghe xa cách và cứng. Thể thường là mặc định của văn nói thân mật; thể ます để dành cho người trên, người lạ và nơi trang trọng.",
  },
  {
    wrong: "雨《あめ》の おかげで 濡《ぬ》れました。",
    right: "雨《あめ》の せいで 濡《ぬ》れました。",
    why: "おかげで chỉ dùng cho kết quả TỐT (nhờ có…), せいで dùng cho kết quả XẤU (tại vì…). Bị ướt vì mưa là kết quả xấu nên phải là せいで.",
  },
];

export const L16_DIALOGUES: Dialogue[] = [
  {
    id: "l16d1",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Đêm trước kỳ thi thử (văn nói thân mật)",
    scene: "Tối thứ Sáu, hai bạn nói chuyện bằng thể thường về kỳ thi thử ngày mai.",
    prepWordIds: ["l16v-moshi", "l16v-chanto", "l16vb-hajimaru"],
    lines: [
      { who: "student", jp: "明日《あした》、模試《もし》を 受《う》けるんだ。今日《きょう》は 早《はや》く 寝《ね》る。", vi: "Mai tớ thi thử đấy. Hôm nay tớ ngủ sớm." },
      { who: "teacher", jp: "明日《あした》の 模試《もし》、しっかり 準備《じゅんび》しなきゃね。何時《なんじ》から？", vi: "Kỳ thi thử ngày mai, phải chuẩn bị nghiêm túc đấy. Mấy giờ bắt đầu?" },
      { who: "student", jp: "九時半《くじはん》に 始《はじ》まるよ。実《じつ》は、まだ 復習《ふくしゅう》が 終《お》わってないんだ。", vi: "9 giờ 30 bắt đầu. Thật ra là tớ vẫn chưa ôn xong." },
      { who: "teacher", jp: "模試《もし》の 前《まえ》の日《ひ》は、夜更《よふ》かししちゃだめだよ。なるべく 早《はや》く 寝《ね》なきゃ。", vi: "Đêm trước kỳ thi thử thì không được thức khuya đâu. Phải cố ngủ càng sớm càng tốt." },
      { who: "student", jp: "うん、資料《しりょう》は 集《あつ》めといたし、答《こた》えの 確認《かくにん》もしとく。頑張《がんば》ろうね。", vi: "Ừ, tài liệu tớ gom sẵn rồi, đáp án cũng kiểm tra sẵn. Cố lên nhé." },
    ],
  },
  {
    id: "l16d2",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Một ngày toàn sự cố (〜ちゃう)",
    scene: "Linh kể cho Hana nghe ngày hôm nay toàn chuyện lỡ tay, hỏng việc.",
    prepWordIds: ["l16v-sentakuki", "l16v-seide", "l16v-yappari"],
    lines: [
      { who: "student", jp: "今日《きょう》は 大変《たいへん》だった。電車《でんしゃ》が 遅《おく》れちゃって、遅刻《ちこく》しちゃった。", vi: "Hôm nay vất vả quá. Tàu bị muộn mất, tớ đi trễ mất rồi." },
      { who: "teacher", jp: "それは 大変《たいへん》だったね。どうしたの？", vi: "Vất vả thật nhỉ. Có chuyện gì thế?" },
      { who: "student", jp: "雨《あめ》の せいで 服《ふく》も 濡《ぬ》れちゃったし、家《いえ》では 洗濯機《せんたくき》が 壊《こわ》れちゃった。", vi: "Tại mưa mà quần áo cũng ướt mất, ở nhà thì máy giặt hỏng mất rồi." },
      { who: "teacher", jp: "やっぱり 今日《きょう》は ついてないね。でも、宿題《しゅくだい》は 終《お》わった？", vi: "Quả nhiên hôm nay cậu không may nhỉ. Nhưng bài tập xong chưa?" },
      { who: "student", jp: "それも 忘《わす》れちゃった…。明日《あした》は ちゃんと しよう。", vi: "Cái đó tớ cũng quên mất… Mai tớ sẽ làm đàng hoàng." },
    ],
  },
  {
    id: "l16d3",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Chuẩn bị cho buổi đi chơi cuối tuần (〜とく)",
    scene: "Hai bạn phân công chuẩn bị đồ cho buổi dã ngoại cuối tuần.",
    prepWordIds: ["l16v-tsuideni", "l16vb-atsumaru", "l16vb-owaru"],
    lines: [
      { who: "student", jp: "週末《しゅうまつ》の 計画《けいかく》、決《き》まった？明日《あした》、九時《くじ》に 駅前《えきまえ》に 集《あつ》まろう。", vi: "Kế hoạch cuối tuần quyết định chưa? Mai 9 giờ tập trung ở trước ga nhé." },
      { who: "teacher", jp: "うん。切符《きっぷ》は 買《か》っとくから、心配《しんぱい》しないで。", vi: "Ừ. Vé tớ mua sẵn rồi nên đừng lo." },
      { who: "student", jp: "ありがとう。私《わたし》は お弁当《べんとう》を 作《つく》っとく。買《か》い物《もの》の ついでに、飲《の》み物《もの》も 買《か》っとくね。", vi: "Cảm ơn. Tớ làm sẵn cơm hộp. Nhân tiện đi mua đồ, tớ mua sẵn đồ uống luôn." },
      { who: "teacher", jp: "模試《もし》が 終《お》わったら、答《こた》えを 確認《かくにん》しよう。それから 準備《じゅんび》しよう。", vi: "Thi thử xong thì kiểm tra đáp án nhé. Sau đó chuẩn bị đồ." },
      { who: "student", jp: "いいね。天気《てんき》も よくなってきたし、楽《たの》しみだね。", vi: "Hay đấy. Thời tiết cũng đẹp lên rồi, đáng mong chờ nhỉ." },
    ],
  },
  {
    id: "l16d4",
    studentName: "リン",
    partnerName: "田中先生",
    title: "Nhận kết quả thi thử và nghe nhận xét (thể lịch sự)",
    scene: "Linh nhận kết quả thi thử lần 1 (95/180) và nghe cô nhận xét — đoạn này giữ thể lịch sự để đối chiếu với các đoạn thân mật.",
    prepWordIds: ["l16v-tensuu", "l16v-goukaku-on", "l16vb-ukeru"],
    lines: [
      { who: "teacher", jp: "模試《もし》の 結果《けっか》です。点数《てんすう》は 九十五点《きゅうじゅうごてん》でした。目標《もくひょう》の 百二十点《ひゃくにじゅってん》まで、あと 二十五点《にじゅうごてん》です。", vi: "Đây là kết quả thi thử. Điểm là 95 điểm. Còn 25 điểm nữa mới đến mục tiêu 120 điểm." },
      { who: "student", jp: "漢字《かんじ》が 弱《よわ》かったです。これから どう 勉強《べんきょう》すれば いいですか。", vi: "Phần kanji của em yếu ạ. Từ nay em nên học thế nào ạ?" },
      { who: "teacher", jp: "毎日《まいにち》 練習《れんしゅう》を 続《つづ》けてください。先生《せんせい》の おかげで、ではなくて、リンさんの 努力《どりょく》の おかげで 上手《じょうず》に なってきましたよ。", vi: "Hãy tiếp tục luyện tập mỗi ngày. Không phải nhờ cô đâu, nhờ nỗ lực của Linh mà em đã giỏi lên đấy." },
      { who: "student", jp: "ありがとうございます。七月《しちがつ》の 試験《しけん》を 受《う》けるまでに、しっかり 準備《じゅんび》します。", vi: "Em cảm ơn cô ạ. Trước kỳ thi tháng 7, em sẽ chuẩn bị nghiêm túc." },
    ],
  },
  {
    id: "l16d5",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Nói về đồ đạc trong căn hộ mới",
    scene: "Hana đến chơi căn hộ mới của Linh, hai bạn nói về đồ điện trong nhà.",
    prepWordIds: ["l16v-reizouko", "l16v-soujiki", "l16v-genkan"],
    lines: [
      { who: "teacher", jp: "新《あたら》しい 部屋《へや》、広《ひろ》いね。玄関《げんかん》も 大《おお》きい。", vi: "Phòng mới rộng nhỉ. Lối vào cũng to." },
      { who: "student", jp: "うん。冷蔵庫《れいぞうこ》と 洗濯機《せんたくき》は 前《まえ》の 人《ひと》の 物《もの》なんだ。掃除機《そうじき》は 自分《じぶん》で 買《か》ったよ。", vi: "Ừ. Tủ lạnh và máy giặt là của người ở trước. Máy hút bụi tớ tự mua đấy." },
      { who: "teacher", jp: "炊飯器《すいはんき》は？ご飯《はん》、どうしてるの？", vi: "Nồi cơm điện thì sao? Cơm cậu nấu thế nào?" },
      { who: "student", jp: "電子《でんし》レンジで 温《あたた》めることが 多《おお》いよ。今度《こんど》 炊飯器《すいはんき》を 買《か》わなきゃ。", vi: "Tớ hay hâm bằng lò vi sóng. Lần tới phải mua nồi cơm điện mới được." },
      { who: "teacher", jp: "布団《ふとん》は 干《ほ》した？今日《きょう》は 天気《てんき》が いいから、干《ほ》しといた 方《ほう》が いいよ。", vi: "Chăn nệm phơi chưa? Hôm nay trời đẹp nên phơi sẵn thì tốt đấy." },
    ],
  },
  {
    id: "l16d6",
    studentName: "リン",
    partnerName: "ハナ",
    partnerIsStudent: true,
    title: "Tổng kết hành trình và mục tiêu tiếp theo",
    scene: "Buổi cuối lộ trình, hai bạn nhìn lại chặng đường từ Bài 1 đến nay và nói mục tiêu N3.",
    prepWordIds: ["l16v-yume", "l16v-shourai", "l16vb-tsuzukeru"],
    lines: [
      { who: "student", jp: "日本語《にほんご》、前《まえ》より 上手《じょうず》に なってきたね。最初《さいしょ》は 挨拶《あいさつ》だけだったのに。", vi: "Tiếng Nhật của cậu đã giỏi hơn trước rồi đấy. Hồi đầu chỉ biết chào hỏi thôi mà." },
      { who: "teacher", jp: "本当《ほんとう》だね。将来《しょうらい》の こと、考《かんが》えた？", vi: "Đúng thật nhỉ. Chuyện tương lai, cậu nghĩ chưa?" },
      { who: "student", jp: "うん。夢《ゆめ》に 近《ちか》づいてきたと 思《おも》う。これからも 勉強《べんきょう》を 続《つづ》けていくよ。次《つぎ》は N3だね。", vi: "Rồi. Tớ nghĩ mình đã đến gần ước mơ hơn. Từ nay tớ vẫn tiếp tục học. Tiếp theo là N3 nhỉ." },
      { who: "teacher", jp: "相変《あいか》わらず 真面目《まじめ》だね。一緒《いっしょ》に 頑張《がんば》ろう。", vi: "Cậu vẫn nghiêm túc như mọi khi nhỉ. Cùng cố gắng nào." },
      { who: "student", jp: "うん、お互《たが》いに 頑張《がんば》ろう。今日《きょう》まで ありがとう。", vi: "Ừ, cùng cố gắng nhé. Cảm ơn cậu vì tất cả đến hôm nay." },
    ],
  },
];

export const L16_LISTENING: ListeningItem[] = [
  { id: "l16l1", title: "Nghe 1 · Thông báo kỳ thi thử", jp: "模試《もし》は 土曜日《どようび》、九時半《くじはん》に 始《はじ》まります。言葉《ことば》の 試験《しけん》は 三十分《さんじゅっぷん》です。遅刻《ちこく》しないでください。", vi: "Kỳ thi thử vào thứ Bảy, bắt đầu lúc 9 giờ 30. Phần thi từ vựng là 30 phút. Đừng đi trễ.", question: "Kỳ thi thử bắt đầu lúc mấy giờ?", options: ["9 giờ", "9 giờ 30", "10 giờ"], answer: 1, explain: "九時半に始まります — bắt đầu lúc 9 giờ 30." },
  { id: "l16l2", title: "Nghe 2 · Lỡ tay (〜ちゃう)", jp: "洗濯機《せんたくき》が 壊《こわ》れちゃいました。それに、携帯《けいたい》の 充電《じゅうでん》も 忘《わす》れちゃいました。", vi: "Máy giặt hỏng mất rồi. Hơn nữa, tớ cũng quên mất sạc điện thoại.", question: "Người nói gặp chuyện gì?", options: ["Máy giặt hỏng và quên sạc điện thoại", "Đỗ kỳ thi thử", "Mua được máy giặt mới"], answer: 0, explain: "壊れちゃいました、忘れちゃいました — hai sự cố lỡ tay (mẫu 〜ちゃう)." },
  { id: "l16l3", title: "Nghe 3 · Phân công chuẩn bị (〜とく)", jp: "切符《きっぷ》は 私《わたし》が 買《か》っときます。資料《しりょう》は 集《あつ》めといてください。", vi: "Vé thì tôi mua sẵn. Tài liệu thì hãy gom sẵn giúp.", question: "Ai mua vé?", options: ["Người nghe", "Người nói", "Cô giáo"], answer: 1, explain: "切符は私が買っときます — người nói mua sẵn vé (mẫu 〜とく)." },
  { id: "l16l4", title: "Nghe 4 · Nhờ có / tại vì", jp: "先生《せんせい》の おかげで、発表《はっぴょう》が 上手《じょうず》に なりました。でも、雨《あめ》の せいで、服《ふく》が 濡《ぬ》れてしまいました。", vi: "Nhờ cô mà bài thuyết trình của tôi đã tốt hơn. Nhưng tại mưa mà quần áo bị ướt mất.", question: "Vì sao quần áo bị ướt?", options: ["Nhờ cô giáo", "Tại mưa", "Tại máy giặt"], answer: 1, explain: "雨のせいで — tại mưa (kết quả xấu dùng せいで, kết quả tốt dùng おかげで)." },
  { id: "l16l5", title: "Nghe 5 · Kết quả thi thử", jp: "模試《もし》の 点数《てんすう》は 九十五点《きゅうじゅうごてん》でした。目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。漢字《かんじ》を もっと 練習《れんしゅう》しなきゃ。", vi: "Điểm thi thử là 95 điểm. Mục tiêu là 120 điểm. Phải luyện kanji nhiều hơn mới được.", question: "Điểm thi thử và mục tiêu là bao nhiêu?", options: ["95 điểm / mục tiêu 120 điểm", "120 điểm / mục tiêu 95 điểm", "95 điểm / mục tiêu 180 điểm"], answer: 0, explain: "点数は九十五点、目標は百二十点 — 95 điểm, mục tiêu 120 điểm." },
  { id: "l16l6", title: "Nghe 6 · Rủ rê thân mật", jp: "試験《しけん》が 終《お》わったら、みんなで 集《あつ》まろう。駅前《えきまえ》で 写真《しゃしん》を 撮《と》ろう。", vi: "Thi xong thì mọi người tập trung nào. Chụp ảnh ở trước ga nhé.", question: "Sau kỳ thi, mọi người định làm gì?", options: ["Về nhà ngủ ngay", "Tập trung và chụp ảnh ở trước ga", "Đi thi tiếp phần hai"], answer: 1, explain: "集まろう、撮ろう — rủ rê bằng thể ý chí thân mật." },
  { id: "l16l7", title: "Nghe 7 · Đồ điện trong nhà", jp: "新《あたら》しい 部屋《へや》には 冷蔵庫《れいぞうこ》と 洗濯機《せんたくき》が あります。炊飯器《すいはんき》は まだ ありません。来週《らいしゅう》 買《か》わなきゃ。", vi: "Phòng mới có tủ lạnh và máy giặt. Nồi cơm điện thì chưa có. Tuần sau phải mua mới được.", question: "Phòng mới chưa có đồ gì?", options: ["Tủ lạnh", "Máy giặt", "Nồi cơm điện"], answer: 2, explain: "炊飯器はまだありません — chưa có nồi cơm điện." },
  { id: "l16l8", title: "Nghe 8 · Thay đổi tiếp diễn", jp: "日本語《にほんご》が 前《まえ》より 上手《じょうず》に なってきました。夢《ゆめ》にも 近《ちか》づいてきました。これからも 続《つづ》けていきます。", vi: "Tiếng Nhật đã giỏi hơn trước. Cũng đã đến gần ước mơ hơn. Từ nay vẫn sẽ tiếp tục.", question: "Người nói mô tả tiến bộ của mình thế nào?", options: ["Đang kém đi", "Đã giỏi dần lên và đến gần ước mơ", "Không thay đổi gì"], answer: 1, explain: "上手になってきました、近づいてきました — mẫu 〜てきます cho thay đổi đến hiện tại." },
];

export const L16_READING: ReadingData = {
  title: "Từ Bài 1 đến kỳ thi N4 — hành trình của Linh",
  paragraphs: [
    "私《わたし》は 一年前《いちねんまえ》、日本《にほん》へ 来《き》ました。最初《さいしょ》は 挨拶《あいさつ》と 簡単《かんたん》な 言葉《ことば》だけでした。学校《がっこう》の 授業《じゅぎょう》、コンビニでの 買《か》い物《もの》、電車《でんしゃ》の 乗《の》り方《かた》、全部《ぜんぶ》が 初《はじ》めてでした。",
    "それから、家《いえ》の こと、食事《しょくじ》、病院《びょういん》、銀行《ぎんこう》、旅行《りょこう》、色々《いろいろ》な 場面《ばめん》で 日本語《にほんご》を 使《つか》ってきました。失敗《しっぱい》しちゃったことも ありますが、その 度《たび》に 少《すこ》しずつ 上手《じょうず》に なってきました。友達《ともだち》も 増《ふ》えて、将来《しょうらい》の 夢《ゆめ》も はっきりしてきました。",
    "先週《せんしゅう》、模試《もし》を 受《う》けました。点数《てんすう》は 百八十点《ひゃくはちじゅってん》中《ちゅう》 九十五点《きゅうじゅうごてん》でした。目標《もくひょう》の 百二十点《ひゃくにじゅってん》まで あと 少《すこ》しです。七月《しちがつ》の 本番《ほんばん》まで、毎日《まいにち》 練習《れんしゅう》を 続《つづ》けていきます。合格《ごうかく》できるように、頑張《がんば》ります。",
  ],
  questions: [
    { q: "一年前《いちねんまえ》の リンさんは どうでしたか。", options: ["日本語《にほんご》が ペラペラでした", "挨拶《あいさつ》と 簡単《かんたん》な 言葉《ことば》だけでした", "夢《ゆめ》が はっきりしていました"], answer: 1, explain: "Đoạn 1: 最初は挨拶と簡単な言葉だけでした — hồi đầu chỉ biết chào hỏi và từ đơn giản." },
    { q: "模試《もし》の 点数《てんすう》と 目標《もくひょう》は 何点《なんてん》ですか。", options: ["点数《てんすう》 百二十点《ひゃくにじゅってん》・目標《もくひょう》 九十五点《きゅうじゅうごてん》", "点数《てんすう》 九十五点《きゅうじゅうごてん》・目標《もくひょう》 百二十点《ひゃくにじゅってん》", "点数《てんすう》 百八十点《ひゃくはちじゅってん》・目標《もくひょう》 百二十点《ひゃくにじゅってん》"], answer: 1, explain: "Đoạn 3: điểm thi thử 95/180, mục tiêu 120 điểm." },
    { q: "リンさんは 本番《ほんばん》まで どうする つもりですか。", options: ["勉強《べんきょう》を やめます", "毎日《まいにち》 練習《れんしゅう》を 続《つづ》けていきます", "国《くに》へ 帰《かえ》ります"], answer: 1, explain: "Đoạn 3: 毎日練習を続けていきます — sẽ tiếp tục luyện tập mỗi ngày (mẫu 〜ていきます)." },
  ],
};

export const L16_QUIZ: QuizQuestion[] = [
  { type: "Dạng đề N4 · Từ vựng", q: "「玄関」の意味は？", options: ["phòng khách", "lối vào nhà", "nhà bếp", "phòng tắm"], answer: 1, explain: "玄関 (げんかん) = lối vào nhà, nơi để giày — từ cầu nối N4+ của bài." },
  { type: "Dạng đề N4 · Ngữ pháp rút gọn", q: "「勉強しなきゃ」の đầy đủ là？", options: ["勉強してはいけません", "勉強しなければなりません", "勉強したいです", "勉強したことがあります"], answer: 1, explain: "〜なきゃ là dạng nói tắt của 〜なければなりません (phải học)." },
  { type: "Dạng đề N4 · Kanji", q: "「れいぞうこ」はどれですか。", options: ["洗濯機", "掃除機", "冷蔵庫", "炊飯器"], answer: 2, explain: "れいぞうこ = 冷蔵庫 = tủ lạnh. 洗濯機 là máy giặt, 掃除機 là máy hút bụi." },
  { type: "Dạng đề N4 · Ngữ pháp rút gọn", q: "「忘れてしまう」を rút gọnすると？", options: ["忘れちゃう", "忘れとく", "忘れなきゃ", "忘れよう"], answer: 0, explain: "〜てしまう → 〜ちゃう: 忘れてしまう → 忘れちゃう." },
  { type: "Dạng đề N4 · Tổng ôn Bài 3", q: "電車《でんしゃ》 ＿＿ 乗《の》ります。", options: ["を", "に", "へ", "と"], answer: 1, explain: "Ôn Bài 3: 乗る đi với に — 電車に乗ります." },
  { type: "Dạng đề N4 · Tổng ôn Bài 15", q: "友達《ともだち》が 私《わたし》に 本《ほん》を ＿＿。", options: ["あげました", "くれました", "もらいました", "やりました"], answer: 1, explain: "Ôn Bài 15: người khác tặng cho MÌNH dùng くれました." },
  { type: "Dạng đề N4 · Ngữ pháp", q: "「資料を集めておく」の văn nói là？", options: ["資料を集めちゃう", "資料を集めとく", "資料を集めなきゃ", "資料を集めるんだ"], answer: 1, explain: "〜ておく → 〜とく: 集めておく → 集めとく." },
  { type: "Dạng đề N4 · Tổng ôn Bài 7", q: "熱《ねつ》が 38.5度《ど》あります。病院《びょういん》へ ＿＿ 方《ほう》が いいです。", options: ["行った", "行く", "行って", "行き"], answer: 0, explain: "Ôn Bài 7: lời khuyên 〜た方がいいです — 行った方がいいです." },
  { type: "Dạng đề N4 · Từ nối", q: "雨《あめ》の ＿＿、服《ふく》が 濡《ぬ》れました。(kết quả xấu)", options: ["おかげで", "せいで", "ために", "ついでに"], answer: 1, explain: "Kết quả xấu dùng せいで. おかげで chỉ cho kết quả tốt." },
  { type: "Dạng đề N4 · Tổng ôn Bài 11", q: "旅館《りょかん》 ＿＿ 二泊《にはく》 泊《と》まります。", options: ["を", "に", "で", "へ"], answer: 1, explain: "Ôn Bài 11: 泊まる lấy nơi ở bằng に — 旅館に二泊泊まります." },
];

export const LESSON16: LessonContent = {
  id: "l16",
  no: 16,
  jpKicker: "総《そう》まとめとN4+",
  titleVi: "Tổng ôn N4 + Cầu nối N4+",
  headerBlurb:
    "Bài 16 — bài chốt của lộ trình 16 bài N5 → N4+: nửa đầu tổng ôn toàn bộ những gì đã học qua đề thi thử kiểu JLPT N4 (điểm thi thử lần 1 của Linh là 95/180, mục tiêu thi thật tháng 7 là 120/180), nửa sau là phần CẦU NỐI N4+ đúng nghĩa: từ đời sống đầu N3 hay dùng nhất (đồ điện trong nhà, từ văn nói, từ nối nâng cao) và ngữ pháp rút gọn của văn nói thường ngày (〜ちゃう, 〜なきゃ, 〜とく, 〜んだ). Học xong bài này là khép lại N4 và có nền để bước lên N3.",
  vocabSub:
    "50 mục theo 5 nhóm: đồ dùng trong nhà hay gặp (cầu nối), từ văn nói hằng ngày (cầu nối), từ nối & diễn đạt nâng cao (cầu nối), công việc & giao tiếp xã hội (cầu nối), và 10 từ khóa ôn nhanh của cả lộ trình. Bấm ✓ khi đã nhớ, ✗ khi chưa nhớ — từ chưa nhớ sẽ gom vào bộ flashcard ôn riêng.",
  verbsSub:
    "10 động từ của bài — mỗi động từ đều có cấu trúc đầy đủ: nhóm, thể ます / thể て, trợ từ đi kèm, cách dùng cụ thể và 1 ví dụ. Trọng tâm là các cặp tự động / tha động khép lại hệ thống động từ của lộ trình: 集まる・集める, 始める・始まる, 続ける・続く.",
  grammarSub:
    "8 mẫu: 1 mẫu tổng ôn thể thường làm nền, và 7 mẫu cầu nối N4+ (các dạng rút gọn 〜ちゃう, 〜なきゃ, 〜とく, 〜ちゃいけない, thể ý chí thân mật, 〜んです, 〜てきます/〜ていきます). Mỗi mẫu đều xuất hiện thật trong hội thoại của bài — và lưu ý phân biệt mức lịch sự: rút gọn chỉ dùng với bạn bè, văn trang trọng vẫn dùng dạng đầy đủ đã học.",
  numbersTitle: "Điểm thi thử – thời gian thi – mốc tổng ôn",
  numbersSub:
    "Đọc điểm thi theo thang 180 của JLPT, thời lượng từng phần thi, và các mốc số của cả hành trình 16 bài.",
  numberTables: [
    {
      title: "Điểm thi thử & mục tiêu (thang 180)",
      rows: [
        { label: "điểm thi thử lần 1: 95 điểm", jp: "九十五点", reading: "きゅうじゅうごてん" },
        { label: "mục tiêu thi thật: 120 điểm", jp: "百二十点", reading: "ひゃくにじゅってん" },
        { label: "còn thiếu: 25 điểm", jp: "二十五点", reading: "にじゅうごてん" },
        { label: "điểm tối đa: 180 điểm", jp: "百八十点", reading: "ひゃくはちじゅってん" },
      ],
    },
    {
      title: "Thời gian của kỳ thi thử",
      rows: [
        { label: "bắt đầu 9:30", jp: "九時半開始", reading: "くじはんかいし" },
        { label: "phần từ vựng 30 phút", jp: "言葉三十分", reading: "ことばさんじゅっぷん" },
        { label: "phần ngữ pháp & đọc 60 phút", jp: "文法・読解六十分", reading: "ぶんぽう・どっかい ろくじゅっぷん" },
        { label: "phần nghe 40 phút", jp: "聴解四十分", reading: "ちょうかいよんじゅっぷん" },
      ],
    },
    {
      title: "Hành trình 16 bài bằng số",
      rows: [
        { label: "16 bài học", jp: "十六課", reading: "じゅうろっか" },
        { label: "mục tiêu từ vựng ~1.520 mục", jp: "約千五百二十語", reading: "やくせんごひゃくにじゅうご" },
        { label: "mục tiêu kanji ~312 chữ", jp: "約三百十二字", reading: "やくさんびゃくじゅうにじ" },
        { label: "mục tiêu ngữ pháp ~116 mẫu", jp: "約百十六文型", reading: "やくひゃくじゅうろくぶんけい" },
      ],
    },
  ],
  cando: L16_CANDO,
  vocabGroups: L16_VOCAB_GROUPS,
  verbs: L16_VERBS,
  kanji: L16_KANJI,
  grammar: L16_GRAMMAR,
  mistakes: L16_MISTAKES,
  dialogues: L16_DIALOGUES,
  listening: L16_LISTENING,
  reading: L16_READING,
  quiz: L16_QUIZ,
  allWords: buildAllWords(L16_VOCAB_GROUPS, L16_VERBS),
};

/** Các bài đã làm xong đầy đủ trong web này, theo thứ tự lộ trình. */
export const LESSONS: LessonContent[] = [LESSON1, LESSON2, LESSON3, LESSON4, LESSON5, LESSON6, LESSON7, LESSON8, LESSON9, LESSON10, LESSON11, LESSON12, LESSON13, LESSON14, LESSON15, LESSON16];
