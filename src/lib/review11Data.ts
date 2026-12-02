export interface GrammarSummaryItem {
  id: string
  unitId: string
  unitLabel: string
  pattern: string
  meaning: string
  note?: string
  exampleJp: string
  exampleVn: string
}

export interface GrammarSummaryGroup {
  id: string
  title: string
  subtitle: string
  items: GrammarSummaryItem[]
}

export const B1_11_IDS = ['b01', 'b02', 'b03', 'b04', 'b05', 'b06', 'b07', 'b08', 'b09', 'b10', 'b11'] as const

export const GRAMMAR_GROUPS_1_11: GrammarSummaryGroup[] = [
  {
    id: 'noun-particle',
    title: '1. Câu danh từ, Chỉ từ & Trợ từ nền',
    subtitle: 'Giới thiệu, chỉ đồ vật/vị trí, sở hữu và nối danh từ (Bài 1–3)',
    items: [
      {
        id: 'g-1-1',
        unitId: 'b01',
        unitLabel: 'Bài 1',
        pattern: 'N1 は N2 です ／ じゃありません',
        meaning: 'N1 là / không phải là N2',
        exampleJp: '私（わたし）は 留学生（りゅうがくせい）です。',
        exampleVn: 'Tôi là du học sinh.',
      },
      {
        id: 'g-1-2',
        unitId: 'b01',
        unitLabel: 'Bài 1',
        pattern: 'N1 の N2 · も · と',
        meaning: 'của (sở hữu/định danh) · cũng · và (nối N)',
        exampleJp: 'ミンさんも さくら日本語学校（にほんごがっこう）の 学生（がくせい）です。',
        exampleVn: 'Bạn Minh cũng là học sinh của trường tiếng Nhật Sakura.',
      },
      {
        id: 'g-1-3',
        unitId: 'b02',
        unitLabel: 'Bài 2',
        pattern: 'これ／それ／あれ · この／その／あの + N',
        meaning: 'cái này/đó/kia · N này/đó/kia',
        exampleJp: 'この 辞書（じしょ）は いくらですか。',
        exampleVn: 'Quyển từ điển này giá bao nhiêu ạ?',
      },
      {
        id: 'g-1-4',
        unitId: 'b02',
        unitLabel: 'Bài 2',
        pattern: 'ここ／そこ／あそこ · N を ください · N に します',
        meaning: 'chỗ này/đó/kia · Cho tôi N · Tôi chọn N',
        exampleJp: 'コーヒーを 一（ひと）つ ください。じゃ、これに します。',
        exampleVn: 'Cho tôi 1 ly cà phê. Vậy tôi chọn món này.',
      },
      {
        id: 'g-1-5',
        unitId: 'b03',
        unitLabel: 'Bài 3',
        pattern: 'N1 や N2（など）· 何（なに）も／どこ（へ）も 〜ません',
        meaning: 'N1, N2 (v.v.) · không gì cả / không đi đâu cả',
        exampleJp: '休（やす）みの 日（ひ）は どこへも 行（い）きません。',
        exampleVn: 'Ngày nghỉ tôi không đi đâu cả.',
      },
    ],
  },
  {
    id: 'time-place-exist',
    title: '2. Thời gian, Địa điểm, Phương tiện & Tồn tại',
    subtitle: 'Trợ từ に・で・へ・から・まで và います／あります (Bài 3–7)',
    items: [
      {
        id: 'g-2-1',
        unitId: 'b03',
        unitLabel: 'Bài 3',
        pattern: '［Thời gian］に V · ［Địa điểm］へ 行（い）きます · ［Nơi］で V',
        meaning: 'Làm V vào lúc… · Đi đến… · Làm V tại…',
        exampleJp: '毎日（まいにち） 9時（くじ）に 学校（がっこう）へ 行（い）って、図書館（としょかん）で 勉強（べんきょう）します。',
        exampleVn: 'Hàng ngày lúc 9 giờ tôi đến trường và học ở thư viện.',
      },
      {
        id: 'g-2-2',
        unitId: 'b04',
        unitLabel: 'Bài 4',
        pattern: '［Phương tiện］で 行（い）きます · A から B まで',
        meaning: 'Đi bằng phương tiện gì · Từ A đến B',
        exampleJp: '寮（りょう）から 学校（がっこう）まで 電車（でんしゃ）で 20分（にじゅっぷん）くらいです。',
        exampleVn: 'Từ ký túc xá đến trường đi tàu hết khoảng 20 phút.',
      },
      {
        id: 'g-2-3',
        unitId: 'b07',
        unitLabel: 'Bài 7',
        pattern: '［Vị trí］に N が あります（vật）／ います（người/động vật）',
        meaning: 'Ở [vị trí] có N',
        exampleJp: '教室（きょうしつ）の 中（なか）に 先生（せんせい）と 学生（がくせい）が います。',
        exampleVn: 'Trong phòng học có thầy giáo và học sinh.',
      },
      {
        id: 'g-2-4',
        unitId: 'b06',
        unitLabel: 'Bài 6',
        pattern: '［Địa điểm］で ［Sự kiện］が あります',
        meaning: 'Tại [địa điểm] có tổ chức [sự kiện]',
        exampleJp: '今週（こんしゅう）の 土曜日（どようび）、体育館（たいいくかん）で テストが あります。',
        exampleVn: 'Thứ Bảy tuần này có bài kiểm tra ở nhà thi đấu.',
      },
    ],
  },
  {
    id: 'adj-tense-connect',
    title: '3. Tính từ い/な, Quá khứ & Liên kết câu',
    subtitle: 'Chia thì quá khứ, bổ nghĩa danh từ, lý do và tương phản (Bài 4–8)',
    items: [
      {
        id: 'g-3-1',
        unitId: 'b04',
        unitLabel: 'Bài 4',
        pattern: 'い-Adj ＋ N ／ な-Adj ＋ な ＋ N',
        meaning: 'Tính từ bổ nghĩa trực tiếp cho danh từ',
        exampleJp: 'にぎやかで 便利（べんり）な 町（まち）に 住（す）みたいですね。',
        exampleVn: 'Muốn sống ở một thành phố nhộn nhịp và tiện lợi nhỉ.',
      },
      {
        id: 'g-3-2',
        unitId: 'b05',
        unitLabel: 'Bài 5',
        pattern: 'V-ました · い-Adj-かったです · な-Adj／N でした',
        meaning: 'Thì quá khứ (đã làm / đã từng)',
        exampleJp: '昨日（きのう）の テストは あまり 難（むずか）しく なかったです。',
        exampleVn: 'Bài kiểm tra hôm qua không khó lắm.',
      },
      {
        id: 'g-3-3',
        unitId: 'b05',
        unitLabel: 'Bài 5',
        pattern: 'S1 から、S2 · 〜が、〜 · そして',
        meaning: 'Vì S1 nên S2 · ~ nhưng ~ · Và sau đó',
        exampleJp: '時間（じかん）が ありませんから、バスで 行（い）きます。',
        exampleVn: 'Vì không có thời gian nên tôi đi bằng xe buýt.',
      },
      {
        id: 'g-3-4',
        unitId: 'b08',
        unitLabel: 'Bài 8',
        pattern: 'A1くて ／ A1で、A2 です · N1 は N2 が Adj です',
        meaning: 'Nối nhiều tính từ · N1 có đặc điểm N2 là Adj',
        exampleJp: '田中（たなか）先生（せんせい）は 親切（しんせつ）で、説明（せつめい）が わかりやすいです。',
        exampleVn: 'Thầy Tanaka thân thiện và giải thích rất dễ hiểu.',
      },
      {
        id: 'g-3-5',
        unitId: 'b10',
        unitLabel: 'Bài 10',
        pattern: 'い-Adj-く ／ な-Adj・N に なります',
        meaning: 'Trở nên / trở thành (sự thay đổi trạng thái)',
        exampleJp: '日本語（にほんご）が だんだん 上手（じょうず）に なりました。',
        exampleVn: 'Tiếng Nhật dần dần đã giỏi lên.',
      },
    ],
  },
  {
    id: 'verbs-forms',
    title: '4. Động từ & Các thể chia cốt lõi',
    subtitle: 'Thể ます, Thể て, Thể ない, Thể Từ điển và Thể Thông thường (Bài 5–11)',
    items: [
      {
        id: 'g-4-1',
        unitId: 'b05',
        unitLabel: 'Bài 5',
        pattern: 'V(bỏ ます)たいです · ［Nơi］へ V(bỏ ます)に 行（い）きます',
        meaning: 'Muốn làm V · Đi đâu để làm V',
        exampleJp: '東京（とうきょう）へ 日本語（にほんご）を 勉強（べんきょう）しに 来（き）ました。',
        exampleVn: 'Tôi đến Tokyo để học tiếng Nhật.',
      },
      {
        id: 'g-4-2',
        unitId: 'b07',
        unitLabel: 'Bài 7',
        pattern: 'V-て ください · V-ても いいですか · V-て います',
        meaning: 'Hãy làm V · Làm V có được không · Đang làm V',
        exampleJp: 'すみません、ここに 名前（なまえ）を 書（か）いて ください。',
        exampleVn: 'Xin lỗi, hãy viết tên vào đây.',
      },
      {
        id: 'g-4-3',
        unitId: 'b07',
        unitLabel: 'Bài 7',
        pattern: 'V1-てから、V2 · V1-て、V2-て、V3',
        meaning: 'Sau khi V1 rồi làm V2 · Liệt kê chuỗi hành động',
        exampleJp: 'うちへ 帰（かえ）ってから、宿題（しゅくだい）を します。',
        exampleVn: 'Sau khi về nhà rồi tôi mới làm bài tập.',
      },
      {
        id: 'g-4-4',
        unitId: 'b10',
        unitLabel: 'Bài 10',
        pattern: 'V-ないで ください · まだ V-て いません · V-て 来（き）ます',
        meaning: 'Xin đừng V · Vẫn chưa V · Đi V rồi quay lại',
        exampleJp: '試験（しけん）の とき、辞書（じしょ）を 使（つか）わないで ください。',
        exampleVn: 'Khi thi xin đừng dùng từ điển.',
      },
      {
        id: 'g-4-5',
        unitId: 'b11',
        unitLabel: 'Bài 11',
        pattern: '普通形（ふつうけい）／ 友達言葉（ともだちことば）',
        meaning: 'Thể thông thường (Thể ngắn) giao tiếp với bạn bè',
        note: 'V-ます → V-る / V-ない / V-た / V-なかった',
        exampleJp: '明日（あした） 学校（がっこう）へ 行（い）く？ — うん、行（い）くよ。',
        exampleVn: 'Mai đi học không? — Ừ, có đi chứ.',
      },
    ],
  },
  {
    id: 'social-compare',
    title: '5. Giao tiếp, Rủ rê, Nhờ vả & So sánh',
    subtitle: 'Rủ rê, đề nghị giúp đỡ, hoàn thành công việc và so sánh (Bài 5–7)',
    items: [
      {
        id: 'g-5-1',
        unitId: 'b06',
        unitLabel: 'Bài 6',
        pattern: 'V-ませんか · V-ましょう · V-ましょうか',
        meaning: 'Cùng làm V nhé? · Cùng làm V thôi! · Để tôi làm V giúp nhé?',
        exampleJp: '午後（ごご） 一緒（いっしょ）に 復習（ふくしゅう）しませんか。',
        exampleVn: 'Chiều nay cùng nhau ôn bài nhé?',
      },
      {
        id: 'g-5-2',
        unitId: 'b06',
        unitLabel: 'Bài 6',
        pattern: 'N1 と N2 と どちらが Adj ですか · 〜で N が いちばん Adj です',
        meaning: 'Giữa N1 và N2 cái nào hơn? · Trong phạm vi…, N là nhất',
        exampleJp: '日本語（にほんご）で 漢字（かんじ）が いちばん 難（むずか）しいです。',
        exampleVn: 'Trong tiếng Nhật thì Kanji là khó nhất.',
      },
      {
        id: 'g-5-3',
        unitId: 'b06',
        unitLabel: 'Bài 6',
        pattern: 'もう V-ましたか → はい、もう V-ました ／ いいえ、まだです',
        meaning: 'Đã làm V chưa? → Rồi / Chưa',
        exampleJp: '宿題（しゅくだい）は もう 出（だ）しましたか。 — いいえ、まだです。',
        exampleVn: 'Em đã nộp bài tập chưa? — Dạ chưa ạ.',
      },
    ],
  },
  {
    id: 'ability-give-habit',
    title: '6. Sở thích, Khả năng, Cho–Nhận & Thói quen',
    subtitle: 'Năng lực bản thân, tặng/nhận, chỉ đường và kể thói quen (Bài 8–11)',
    items: [
      {
        id: 'g-6-1',
        unitId: 'b08',
        unitLabel: 'Bài 8',
        pattern: 'あげます · もらいます · くれます',
        meaning: 'Tôi tặng · Tôi nhận được · Ai đó tặng cho tôi',
        exampleJp: '先生（せんせい）が 私（わたし）に 辞書（じしょ）を くれました。',
        exampleVn: 'Thầy giáo đã tặng từ điển cho tôi.',
      },
      {
        id: 'g-6-2',
        unitId: 'b09',
        unitLabel: 'Bài 9',
        pattern: '趣味（しゅみ）は V-る ことです · V-る ことが できます',
        meaning: 'Sở thích là việc V · Có thể làm V',
        exampleJp: 'ひらがなと カタカナを 読（よ）む ことが できます。',
        exampleVn: 'Tôi có thể đọc được Hiragana và Katakana.',
      },
      {
        id: 'g-6-3',
        unitId: 'b09',
        unitLabel: 'Bài 9',
        pattern: '［Khoảng thời gian］に［Số lần］· だけ · でも',
        meaning: 'Tần suất trong khoảng thời gian · Chỉ ~ · Nhưng ~',
        exampleJp: '1週間（いっしゅうかん）に 3回（さんかい） 日本語（にほんご）の 授業（じゅぎょう）が あります。',
        exampleVn: 'Một tuần có 3 buổi học tiếng Nhật.',
      },
      {
        id: 'g-6-4',
        unitId: 'b11',
        unitLabel: 'Bài 11',
        pattern: 'V1-たり、V2-たり します · V-る とき',
        meaning: 'Làm lúc thì V1, lúc thì V2 · Khi làm V',
        exampleJp: '週末（しゅうまつ）は 映画（えいが）を 見（み）たり、買（か）い物（もの）したり します。',
        exampleVn: 'Cuối tuần tôi xem phim, mua sắm, v.v.',
      },
    ],
  },
]
