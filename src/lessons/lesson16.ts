import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[15]!;

export const LESSON_16: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Tổng ôn N4 + Cầu nối N4+",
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
    "id": "l16-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l16v-予定",
        "jp": "予定",
        "reading": "よてい",
        "vi": "dự định / lịch đã định",
        "ex": "今週《こんしゅう》の 予定《よてい》を 手帳《てちょう》に 書《か》き留《と》めておいたので 大丈夫《だいじょうぶ》です。",
        "exVi": "Tôi đã ghi sẵn lịch trình tuần này vào sổ tay rồi nên yên tâm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-計画",
        "jp": "計画",
        "reading": "けいかく",
        "vi": "kế hoạch",
        "ex": "卒業《そつぎょう》 旅行《りょこう》の 計画《けいかく》は みんなと 相談《そうだん》して 決《き》めることに しました。",
        "exVi": "Kế hoạch du lịch tốt nghiệp chúng tôi quyết định bàn cùng mọi người rồi chốt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-準備",
        "jp": "準備",
        "reading": "じゅんび",
        "vi": "sự chuẩn bị",
        "ex": "試験《しけん》の 前日《ぜんじつ》までに 必要《ひつよう》な 持《も》ち物《もの》を 全部《ぜんぶ》 準備《じゅんび》しておきます。",
        "exVi": "Trước hôm thi tôi chuẩn bị sẵn hết toàn bộ đồ mang theo cần thiết.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-確認",
        "jp": "確認",
        "reading": "かくにん",
        "vi": "xác nhận / kiểm tra",
        "ex": "メールを 送信《そうしん》する 前《まえ》に 添付《てんぷ》 ファイルと 宛先《あてさき》を もう一度《いちど》 確認《かくにん》しました。",
        "exVi": "Trước khi bấm gửi email tôi kiểm tra lại một lần nữa file đính kèm và địa chỉ nhận.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-連絡",
        "jp": "連絡",
        "reading": "れんらく",
        "vi": "liên lạc / thông báo",
        "ex": "電車《でんしゃ》の 遅延《ちえん》で 遅《おく》れそうなときは まず 先方《せんぽう》へ 一本《いっぽん》 連絡《れんらく》を 入《い》れます。",
        "exVi": "Khi có nguy cơ đến muộn vì tàu trễ phải báo trước một tiếng cho đối phương ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-相談",
        "jp": "相談",
        "reading": "そうだん",
        "vi": "trao đổi / tư vấn",
        "ex": "自分《じぶん》だけで 悩《なや》まずに 早《はや》めに 担当《たんとう》の 先生《せんせい》や 先輩《せんぱい》に 相談《そうだん》してみます。",
        "exVi": "Thay vì tự loay hoay một mình tôi thử trao đổi sớm với thầy phụ trách hoặc anh chị khóa trên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-説明",
        "jp": "説明",
        "reading": "せつめい",
        "vi": "việc giải thích / thuyết minh",
        "ex": "初めて《はじめて》の インターンシップなので、担当《たんとう》の 方《かた》が 手順《てじゅん》を 丁寧《ていねい》に 説明《せつめい》してくださいました。",
        "exVi": "Vì là lần đầu thực tập nên anh/chị phụ trách đã giải thích quy trình rất tận tình.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-質問",
        "jp": "質問",
        "reading": "しつもん",
        "vi": "câu hỏi",
        "ex": "会議《かいぎ》の 後《あと》で 分《わ》からなかった 点《てん》について いくつか 質問《しつもん》させて いただきました。",
        "exVi": "Sau cuộc họp tôi xin phép hỏi thêm vài điểm còn chưa rõ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-答え",
        "jp": "答え",
        "reading": "こたえ",
        "vi": "câu trả lời / đáp án",
        "ex": "この 問題《もんだい》の 答《こた》えが 分《わ》かりません。",
        "exVi": "Tôi không biết đáp án của câu hỏi này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-問題",
        "jp": "問題",
        "reading": "もんだい",
        "vi": "vấn đề / câu hỏi bài thi",
        "ex": "チームで 新《あたら》しい 問題《もんだい》を 解決《かいけつ》します。",
        "exVi": "Cả nhóm cùng giải quyết vấn đề mới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-解決",
        "jp": "解決",
        "reading": "かいけつ",
        "vi": "sự giải quyết",
        "ex": "話《はな》し合《あ》って 問題《もんだい》の 解決《かいけつ》 方法《ほうほう》を 見《み》つけます。",
        "exVi": "Trao đổi để tìm ra cách giải quyết vấn đề.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-方法",
        "jp": "方法",
        "reading": "ほうほう",
        "vi": "phương pháp / cách thức",
        "ex": "漢字《かんじ》を 早《はや》く 覚《おぼ》える 方法《ほうほう》を 教《おし》えてください。",
        "exVi": "Hãy chỉ cho tôi cách nhớ Kanji nhanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-理由",
        "jp": "理由",
        "reading": "りゆう",
        "vi": "lý do",
        "ex": "どうして そう 考《かんが》えたのか、具体《ぐたい》的《てき》な 理由《りゆう》を 添《そ》えて 話《はな》すと 伝《つた》わりやすいです。",
        "exVi": "Nêu kèm lý do cụ thể vì sao mình nghĩ vậy sẽ giúp người nghe dễ hiểu hơn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-例",
        "jp": "例",
        "reading": "れい",
        "vi": "ví dụ",
        "ex": "日常《にちじょう》 生活《せいかつ》の 身近《みぢか》な 例《れい》を 出《だ》して 話《はな》すと 相手《あいて》も 納得《なっとく》しやすいです。",
        "exVi": "Lấy ví dụ gần gũi trong đời sống hàng ngày để nói thì đối phương cũng dễ đồng tình.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-iken",
        "jp": "意見",
        "reading": "いけん",
        "vi": "ý kiến (Bài 15)",
        "ex": "意見《いけん》を 聞《き》かせて。",
        "exVi": "Cho tớ nghe ý kiến của cậu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-考え",
        "jp": "考え",
        "reading": "かんがえ",
        "vi": "ý tưởng / suy nghĩ",
        "ex": "文化《ぶんか》が 違《ちが》う 人《ひと》と 話《はな》すと、自分《じぶん》の 考《かんが》えも 少《すこ》しずつ 広《ひろ》がってきます。",
        "exVi": "Trò chuyện với người khác văn hóa giúp suy nghĩ của bản thân dần mở rộng hơn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-気持ち",
        "jp": "気持ち",
        "reading": "きもち",
        "vi": "tâm trạng / cảm xúc",
        "ex": "友達《ともだち》の 優《やさ》しい 言葉《ことば》で 気持《きも》ちが 楽《らく》に なりました。",
        "exVi": "Nghe lời động viên của bạn tôi thấy nhẹ lòng hẳn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-経験",
        "jp": "経験",
        "reading": "けいけん",
        "vi": "kinh nghiệm",
        "ex": "日本《にほん》での 一年《いちねん》間《かん》の 経験《けいけん》が 今《いま》の 自信《じしん》に つながっています。",
        "exVi": "Kinh nghiệm suốt một năm sống ở Nhật đã tạo nên sự tự tin hiện tại của tôi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-習慣",
        "jp": "習慣",
        "reading": "しゅうかん",
        "vi": "thói quen",
        "ex": "毎朝《まいあさ》 散歩《さんぽ》する のが 習慣《しゅうかん》に なっています。",
        "exVi": "Đi bộ mỗi sáng đã trở thành thói quen.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-生活",
        "jp": "生活",
        "reading": "せいかつ",
        "vi": "Cuộc sống, sinh hoạt",
        "ex": "日本《にほん》での 生活《せいかつ》にも すっかり 慣《な》れて、毎日《まいにち》が とても 充実《じゅうじつ》しています。",
        "exVi": "Tôi đã quen hẳn với cuộc sống ở Nhật và mỗi ngày đều trôi qua rất trọn vẹn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-仕事",
        "jp": "仕事",
        "reading": "しごと",
        "vi": "Công việc, nghề nghiệp",
        "ex": "チームで 進《すす》める 仕事《しごと》では「報連相《ほうれんそう》」を 欠《か》かさないように しています。",
        "exVi": "Trong công việc làm theo nhóm tôi luôn chú ý giữ nguyên tắc báo-liên-thảo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-勉強",
        "jp": "勉強",
        "reading": "べんきょう",
        "vi": "việc học (ôn Bài 1)",
        "ex": "16課《じゅうろっか》までの 勉強《べんきょう》で 身《み》につけた 文型《ぶんけい》を 毎日《まいにち》の 会話《かいわ》で 使《つか》ってみます。",
        "exVi": "Tôi thử dùng ngay trong giao tiếp hàng ngày các mẫu câu đã học tới Bài 16.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-ryokou",
        "jp": "旅行",
        "reading": "りょこう",
        "vi": "du lịch (Bài 11)",
        "ex": "旅行《りょこう》の 写真《しゃしん》を 見《み》せて。",
        "exVi": "Cho tớ xem ảnh chuyến đi đi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-健康",
        "jp": "健康",
        "reading": "けんこう",
        "vi": "sức khỏe",
        "ex": "仕事《しごと》も 大切《たいせつ》ですが、健康《けんこう》が 一番《いちばん》です。",
        "exVi": "Công việc quan trọng nhưng sức khỏe là số một.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-家族",
        "jp": "家族",
        "reading": "かぞく",
        "vi": "Gia đình",
        "ex": "週末《しゅうまつ》に ビデオ通話《つうわ》で 国《くに》の 家族《かぞく》に 日本《にほん》での 頑張《がんば》りを 報告《ほうこく》しました。",
        "exVi": "Cuối tuần tôi gọi video về khoe với gia đình những nỗ lực ở Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-友達",
        "jp": "友達",
        "reading": "ともだち",
        "vi": "Bạn, bạn bè",
        "ex": "困《こま》ったときに すぐ 助《たす》け合《あ》える 友達《ともだち》が できたことが 一番《いちばん》 うれしいです。",
        "exVi": "Điều vui nhất là tôi đã kết bạn được với những người sẵn sàng giúp nhau lúc khó.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-時間",
        "jp": "時間",
        "reading": "じかん",
        "vi": "Thời gian",
        "ex": "限《かぎ》られた 時間《じかん》の 中《なか》で 効率《こうりつ》よく 復習《ふくしゅう》する 工夫《くふう》を 見《み》つけました。",
        "exVi": "Trong quỹ thời gian hạn hẹp tôi đã tìm được cách ôn tập hiệu quả.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-お金",
        "jp": "お金",
        "reading": "おかね",
        "vi": "tiền bạc",
        "ex": "留学《りゅうがく》の ために お金《かね》を 貯《た》めています。",
        "exVi": "Tôi đang tiết kiệm tiền để đi du học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-安全",
        "jp": "安全",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "ルールや マナーを 守《まも》ることで、みんなで 安全《あんぜん》に 暮《く》らせる 社会《しゃかい》が できています。",
        "exVi": "Nhờ tuân thủ quy tắc và phép lịch sự mà mọi người có thể chung sống an toàn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-危険",
        "jp": "危険",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "確認《かくにん》を 怠《おこた》ると 思《おも》わぬ ミスや 危険《きけん》に つながるので 気《き》をつけます。",
        "exVi": "Chủ quan bỏ qua bước kiểm tra dễ dẫn tới sai sót và rủi ro ngoài ý muốn nên cần cẩn trọng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-必要",
        "jp": "必要",
        "reading": "ひつよう",
        "vi": "cần thiết / sự cần thiết",
        "ex": "敬語《けいご》と フランクな 表現《ひょうげん》を 相手《あいて》に 合《あ》わせて 使《つか》い分《わ》けることが 必要《ひつよう》です。",
        "exVi": "Cần biết phân biệt dùng kính ngữ hay cách nói thân mật tùy theo đối tượng giao tiếp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-大切",
        "jp": "大切",
        "reading": "たいせつ",
        "vi": "sự quan trọng / điều trân trọng",
        "ex": "健康《けんこう》の 大切《たいせつ》さを いつも 感《かん》じます。",
        "exVi": "Tôi luôn cảm nhận được tầm quan trọng của sức khỏe.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-便利",
        "jp": "便利",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "N4の 文型《ぶんけい》が 使える《つかえる》ように なると、表現《ひょうげん》の 幅《はば》が 広《ひろ》がって とても 便利《べんり》です。",
        "exVi": "Dùng thành thạo mẫu câu N4 giúp mở rộng cách diễn đạt tiện lợi hơn hẳn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-不便",
        "jp": "不便",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "来日《らいにち》 したばかりの ころは 漢字《かんじ》が 読《よ》めなくて 不便《ふべん》でしたが、今《いま》は だいぶ 慣《な》れました。",
        "exVi": "Hồi mới sang Nhật không đọc được Kanji thấy bất tiện lắm, nhưng giờ đỡ nhiều rồi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-成功",
        "jp": "成功",
        "reading": "せいこう",
        "vi": "thành công",
        "ex": "最初《さいしょ》は 緊張《きんちょう》した プレゼンでしたが、しっかり 練習《れんしゅう》した おかげで 成功《せいこう》しました。",
        "exVi": "Bài thuyết trình lúc đầu căng thẳng lắm nhưng nhờ luyện kỹ nên đã thành công.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-失敗",
        "jp": "失敗",
        "reading": "しっぱい",
        "vi": "thất bại / việc làm hỏng",
        "ex": "小《ちい》さい 失敗《しっぱい》を 恐《おそ》れずに どんどん 日本語《にほんご》で 話《はな》しかけてみましょう。",
        "exVi": "Đừng sợ lỗi nhỏ mà hãy mạnh dạn bắt chuyện bằng tiếng Nhật thật nhiều nhé.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-努力",
        "jp": "努力",
        "reading": "どりょく",
        "vi": "sự nỗ lực",
        "ex": "毎日《まいにち》 15分《じゅうごふん》の 音読《おんどく》と シャドーイングの 努力《どりょく》が 実《み》を 結《むす》びました。",
        "exVi": "Nỗ lực đọc thành tiếng và shadowing 15 phút mỗi ngày cuối cùng đã đơm hoa kết trái.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-目標",
        "jp": "目標",
        "reading": "もくひょう",
        "vi": "mục tiêu",
        "ex": "次《つぎ》の 目標《もくひょう》は N3の 単語《たんご》と 読解《どっかい》に チャレンジすることです。",
        "exVi": "Mục tiêu tiếp theo là thử sức với từ vựng và đọc hiểu trình độ N3.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-shourai",
        "jp": "将来",
        "reading": "しょうらい",
        "vi": "tương lai (Bài 15)",
        "ex": "将来《しょうらい》の こと、考《かんが》えた？",
        "exVi": "Chuyện tương lai, cậu nghĩ chưa?",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-yume",
        "jp": "夢",
        "reading": "ゆめ",
        "vi": "ước mơ (Bài 15)",
        "ex": "夢《ゆめ》に 近《ちか》づいてきた。",
        "exVi": "Tớ đã đến gần ước mơ hơn rồi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-選択",
        "jp": "選択",
        "reading": "せんたく",
        "vi": "sự lựa chọn",
        "ex": "大学《だいがく》と 就職《しゅうしょく》、どちらを 選《えら》ぶか 迷《まよ》っています。",
        "exVi": "Tôi đang phân vân lựa chọn giữa học đại học và đi làm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-決定",
        "jp": "決定",
        "reading": "けってい",
        "vi": "sự quyết định",
        "ex": "全員《ぜんいん》の 意見《いけん》を 聞《き》いて 最終《さいしゅう》 決定《けってい》を します。",
        "exVi": "Nghe ý kiến mọi người rồi đưa ra quyết định cuối cùng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-提案",
        "jp": "提案",
        "reading": "ていあん",
        "vi": "sự đề xuất",
        "ex": "会議《かいぎ》で 新《あたら》しい 計画《けいかく》を 提案《ていあん》しました。",
        "exVi": "Tôi đã đề xuất kế hoạch mới trong cuộc họp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-賛成",
        "jp": "賛成",
        "reading": "さんせい",
        "vi": "tán thành / đồng ý",
        "ex": "ユイの 提案《ていあん》に 賛成《さんせい》の 人《ひと》は 手《て》を 挙《あ》げてください。",
        "exVi": "Ai tán thành với đề xuất của Yui xin hãy giơ tay nhé.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-反対",
        "jp": "反対",
        "reading": "はんたい",
        "vi": "phản đối / ngược lại",
        "ex": "反対《はんたい》の 意見《いけん》も しっかり 聞《き》いた 上《うえ》で、みんなが 納得《なっとく》する 結論《けつろん》を 出《だ》します。",
        "exVi": "Nghe kỹ cả ý kiến trái chiều rồi mới đưa ra kết luận chung cho mọi người.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-締め切り",
        "jp": "締め切り",
        "reading": "しめきり",
        "vi": "hạn chót",
        "ex": "書類《しょるい》の 締《し》め切《き》りは 今週《こんしゅう》の 金曜日《きんようび》です。",
        "exVi": "Hạn chót nộp hồ sơ là thứ Sáu tuần này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-期限",
        "jp": "期限",
        "reading": "きげん",
        "vi": "thời hạn / hạn chót",
        "ex": "課題《かだい》の 提出《ていしゅつ》 期限《きげん》を カレンダーに 登録《とうろく》して 忘《わす》れないようにします。",
        "exVi": "Tôi lưu hạn nộp bài lên lịch để không bao giờ bị quên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-変更",
        "jp": "変更",
        "reading": "へんこう",
        "vi": "thay đổi",
        "ex": "天候《てんこう》に よって 予定《よてい》を 変更《へんこう》する 場合《ばあい》は 前日《ぜんじつ》までに お知《し》らせします。",
        "exVi": "Trường hợp phải đổi lịch do thời tiết sẽ thông báo trước một ngày.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-取消",
        "jp": "取消",
        "reading": "とりけし",
        "vi": "việc hủy bỏ",
        "ex": "ホテルの 予約《よやく》の 取消《とりけし》を 電話《でんわ》で 連絡《れんらく》します。",
        "exVi": "Tôi gọi điện báo hủy đặt phòng khách sạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-延期",
        "jp": "延期",
        "reading": "えんき",
        "vi": "hoãn lại / dời lịch",
        "ex": "台風《たいふう》のため 試験《しけん》が 延期《えんき》に なりました。",
        "exVi": "Vì bão nên kỳ thi bị hoãn lại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-予約",
        "jp": "予約",
        "reading": "よやく",
        "vi": "việc đặt hẹn (khám)",
        "ex": "新幹線《しんかんせん》の 指定席《していせき》も ホテルも アプリで 簡単《かんたん》に 予約《よやく》できる 時代《じだい》です。",
        "exVi": "Thời đại giờ cả ghế tàu Shinkansen lẫn khách sạn đều đặt dễ dàng qua ứng dụng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-申請",
        "jp": "申請",
        "reading": "しんせい",
        "vi": "việc đăng ký / nộp đơn xin",
        "ex": "ビザの 更新《こうしん》 申請《しんせい》は 期限《きげん》の 3ヶ月前《さんかげつまえ》から 窓口《まどぐち》で 手続《てつづ》きできます。",
        "exVi": "Đơn xin gia hạn visa có thể nộp thủ tục tại quầy từ 3 tháng trước khi hết hạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-許可",
        "jp": "許可",
        "reading": "きょか",
        "vi": "sự cho phép / giấy phép",
        "ex": "アルバイトの 残業《ざんぎょう》を する 前《まえ》に 店長《てんちょう》の 許可《きょか》を もらいます。",
        "exVi": "Trước khi làm thêm giờ ở chỗ baito phải xin phép quản lý.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-禁止",
        "jp": "禁止",
        "reading": "きんし",
        "vi": "việc cấm / bị cấm",
        "ex": "歩《ある》き スマホは 事故《じこ》の 原因《げんいん》に なるため 駅《えき》構内《こうない》では 禁止《きんし》されています。",
        "exVi": "Vừa đi vừa nhìn điện thoại dễ gây tai nạn nên bị cấm trong khuôn viên nhà ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-注意",
        "jp": "注意",
        "reading": "ちゅうい",
        "vi": "chú ý / sự cảnh báo",
        "ex": "同じ《おなじ》 間違い《まちがい》を 繰《く》り返《かえ》さないように 注意《ちゅうい》して 見直《みなお》します。",
        "exVi": "Tôi chú ý rà soát lại để không lặp lại lỗi sai tương tự.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-責任",
        "jp": "責任",
        "reading": "せきにん",
        "vi": "trách nhiệm",
        "ex": "大人《おとな》の 社会人《しゃかいじん》として 自分《じぶん》の 発言《はつげん》と 行動《こうどう》に 責任《せきにん》を 持《も》ちます。",
        "exVi": "Là người trưởng thành đi làm, tôi có trách nhiệm với lời nói và hành động của mình.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-義務",
        "jp": "義務",
        "reading": "ぎむ",
        "vi": "nghĩa vụ",
        "ex": "ゴミの 分別《ぶんべつ》は 住人《じゅうにん》の 義務《ぎむ》です。",
        "exVi": "Phân loại rác là nghĩa vụ của người cư trú.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16v-権利",
        "jp": "権利",
        "reading": "けんり",
        "vi": "quyền lợi",
        "ex": "誰《だれ》でも 質問《しつもん》する 権利《けんり》が あります。",
        "exVi": "Ai cũng có quyền đặt câu hỏi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l16-exp-renrakumisu",
        "jp": "連絡ミス",
        "reading": "れんらくミス",
        "vi": "nhầm lẫn do trao đổi thiếu thông tin",
        "ex": "連絡《れんらく》ミスを 防《ふせ》ぐため、メモを 送《おく》っておきます。",
        "exVi": "Để tránh nhầm lẫn thông tin, tôi gửi sẵn tin nhắn ghi chú.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l16-exp-yoteihenkou",
        "jp": "予定変更",
        "reading": "よていへんこう",
        "vi": "thay đổi lịch trình / kế hoạch",
        "ex": "雨《あめ》で 予定変更《よていへんこう》に なったらしいですよ。",
        "exVi": "Nghe nói vì trời mưa nên đổi lịch trình rồi đấy.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l16-exp-taichou",
        "jp": "体調管理",
        "reading": "たいちょうかんり",
        "vi": "chăm sóc và giữ gìn sức khỏe",
        "ex": "冬《ふゆ》は 体調管理《たいちょうかんり》に 気《き》をつけなきゃいけません。",
        "exVi": "Mùa đông phải chú ý giữ gìn sức khỏe đấy.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l16-exp-kakuninmore",
        "jp": "確認漏れ",
        "reading": "かくにんもれ",
        "vi": "sót kiểm tra / quên đối chiếu",
        "ex": "提出《ていしゅつ》する 前《まえ》に 確認漏《かくにんも》れが ないか 見直《みなお》します。",
        "exVi": "Trước khi nộp tôi rà lại xem có sót gì không.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l16-exp-seikatsuhi",
        "jp": "生活費",
        "reading": "せいかつひ",
        "vi": "chi phí sinh hoạt hằng tháng",
        "ex": "アルバイト代《だい》だけで 生活費《せいかつひ》を まかなっています。",
        "exVi": "Tôi tự trang trải sinh hoạt phí bằng tiền làm thêm.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l16-exp-shinrai",
        "jp": "信頼",
        "reading": "しんらい",
        "vi": "sự tin tưởng / tín nhiệm",
        "ex": "約束《やくそく》を 守《まも》ると 周《まわ》りから 信頼《しんらい》されます。",
        "exVi": "Giữ đúng lời hứa sẽ được mọi người tin tưởng.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l16v-exp-1",
        "isExpanded": true,
        "jp": "応用",
        "reading": "おうよう",
        "vi": "việc ứng dụng thực tế kiến thức đã học",
        "ex": "N5の 基礎《きそ》を 土台《どだい》にして 日常《にちじょう》の 場面《ばめん》で 応用《おうよう》してみます。",
        "exVi": "Lấy nền tảng N5 làm gốc rồi thử ứng dụng vào các tình huống đời sống.",
        "layer": "n4"
      },
      {
        "id": "l16v-exp-2",
        "isExpanded": true,
        "jp": "実践",
        "reading": "じっせん",
        "vi": "việc thực hành trong đời thực",
        "ex": "覚《おぼ》えた 会話《かいわ》 フレーズは 駅前《えきまえ》の 店《みせ》で すぐ 実践《じっせん》します。",
        "exVi": "Cụm hội thoại vừa thuộc xong tôi thực hành ngay ở cửa hàng trước ga.",
        "layer": "n4"
      },
      {
        "id": "l16v-exp-3",
        "isExpanded": true,
        "jp": "振り返り",
        "reading": "ふりかえり",
        "vi": "sự nhìn lại, tự đánh giá quá trình",
        "ex": "16課《じゅうろっか》を 終《お》えたら 苦手《にがて》な 文法《ぶんぽう》の 振《ふ》り返《かえ》りを しましょう。",
        "exVi": "Học xong Bài 16 hãy cùng ôn lại những điểm ngữ pháp còn yếu nhé.",
        "layer": "n4"
      },
      {
        "id": "l16v-exp-4",
        "isExpanded": true,
        "jp": "報連相",
        "reading": "ほうれんそう",
        "vi": "quy tắc Báo cáo – Liên lạc – Thảo luận",
        "ex": "日本の《にほんの》 職場《しょくば》では 小《ちい》さな 変化《へんか》でも 報連相《ほうれんそう》が 大事《だいじ》に されます。",
        "exVi": "Trong môi trường làm việc ở Nhật ngay cả thay đổi nhỏ cũng rất coi trọng việc báo-liên-thảo.",
        "layer": "n4"
      },
      {
        "id": "l16v-exp-5",
        "isExpanded": true,
        "jp": "丁寧語",
        "reading": "ていねいご",
        "vi": "thể lịch sự (〜です / 〜ます)",
        "ex": "初対面《しょたいめん》の 人《ひと》には まず 丁寧語《ていねいご》で 話《はな》すのが 基本《きほん》です。",
        "exVi": "Với người mới gặp lần đầu nguyên tắc cơ bản là nói bằng thể lịch sự.",
        "layer": "n4"
      },
      {
        "id": "l16v-exp-6",
        "isExpanded": true,
        "jp": "尊敬語",
        "reading": "そんけいご",
        "vi": "tôn kính ngữ (nâng hành động của đối phương)",
        "ex": "先生《せんせい》や お客《きゃく》さんの 行動《こうどう》には 尊敬語《そんけいご》を 使《つか》います。",
        "exVi": "Với hành động của thầy cô hay khách hàng thì dùng tôn kính ngữ.",
        "layer": "n4"
      },
      {
        "id": "l16v-exp-7",
        "isExpanded": true,
        "jp": "謙譲語",
        "reading": "けんじょうご",
        "vi": "khiêm nhường ngữ (hạ hành động của bản thân)",
        "ex": "「伺《うかが》います」や「拝見《はいけん》します」は 丁寧《ていねい》な 謙譲語《けんじょうご》です。",
        "exVi": "‘Ukagaimasu’ hay ‘Haiken shimasu’ là những từ khiêm nhường ngữ lịch sự.",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l16-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l16v-丁寧な",
        "jp": "丁寧な",
        "reading": "ていねいな",
        "vi": "lịch sự, cẩn thận",
        "ex": "お客様《きゃくさま》には 丁寧《ていねい》な 言葉《ことば》を 使《つか》います。",
        "exVi": "Với khách hàng phải dùng lời lẽ lịch sự.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-失礼な",
        "jp": "失礼な",
        "reading": "しつれいな",
        "vi": "thất lễ, bất lịch sự",
        "ex": "名前《なまえ》を 間違《まちが》えるのは 失礼《しつれい》な ことです。",
        "exVi": "Nhầm tên người khác là việc thất lễ.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-親切な",
        "jp": "親切な",
        "reading": "しんせつな",
        "vi": "tốt bụng, tận tình",
        "ex": "駅《えき》の 人《ひと》が 親切《しんせつ》に 道《みち》を 教《おし》えてくれました。",
        "exVi": "Nhân viên nhà ga tận tình chỉ đường giúp tôi.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-真面目な",
        "jp": "真面目な",
        "reading": "まじめな",
        "vi": "chăm chỉ, nghiêm túc",
        "ex": "田中《たなか》さんは 仕事《しごと》に 真面目《まじめ》な 人《ひと》です。",
        "exVi": "Anh Tanaka là người nghiêm túc trong công việc.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-複雑な",
        "jp": "複雑な",
        "reading": "ふくざつな",
        "vi": "phức tạp",
        "ex": "市役所《しやくしょ》の 手続《てつづ》きは 少《すこ》し 複雑《ふくざつ》です。",
        "exVi": "Thủ tục ở tòa thị chính hơi phức tạp một chút.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-正確な",
        "jp": "正確な",
        "reading": "せいかくな",
        "vi": "chính xác",
        "ex": "申込書《もうしこみしょ》に 正確《せいかく》な 住所《じゅうしょ》を 書《か》いてください。",
        "exVi": "Hãy viết địa chỉ chính xác vào đơn đăng ký.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-安全な",
        "jp": "安全な",
        "reading": "あんぜんな",
        "vi": "an toàn",
        "ex": "地震《じしん》の ときは 安全《あんぜん》な 場所《ばしょ》へ 避難《ひなん》します。",
        "exVi": "Khi có động đất thì sơ tán đến nơi an toàn.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-危険な",
        "jp": "危険な",
        "reading": "きけんな",
        "vi": "nguy hiểm",
        "ex": "立入禁止《たちいりきんし》の 場所《ばしょ》は 危険《きけん》なので 入《はい》らないで。",
        "exVi": "Khu vực cấm vào rất nguy hiểm nên đừng vào.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "core"
      },
      {
        "id": "l16v-恥ずかしい",
        "jp": "恥ずかしい",
        "reading": "はずかしい",
        "vi": "xấu hổ, ngượng ngùng",
        "ex": "人《ひと》の 前《まえ》で 間違《まちが》えて 少《すこ》し 恥《は》ずかしかったです。",
        "exVi": "Nói nhầm trước mặt mọi người nên tôi hơi ngượng.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l16v-寂しい",
        "jp": "寂しい",
        "reading": "さびしい",
        "vi": "cô đơn, buồn vắng",
        "ex": "一人暮《ひとりぐ》らしを 始《はじ》めた ばかりで 少《すこ》し 寂《さび》しいです。",
        "exVi": "Vừa mới bắt đầu sống một mình nên hơi cô đơn chút.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l16v-厳しい",
        "jp": "厳しい",
        "reading": "きびしい",
        "vi": "nghiêm khắc, khắc nghiệt",
        "ex": "あの 店長《てんちょう》は 時間《じかん》の ルールに 厳《きび》しいです。",
        "exVi": "Quản lý kia rất nghiêm khắc về giờ giấc.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l16v-柔らかい",
        "jp": "柔らかい",
        "reading": "やわらかい",
        "vi": "mềm mại",
        "ex": "この パンは 焼《や》きたてで とても 柔《やわ》らかいです。",
        "exVi": "Bánh mì này mới nướng nên rất mềm.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l16v-硬い",
        "jp": "硬い",
        "reading": "かたい",
        "vi": "cứng, cứng nhắc",
        "ex": "肉《にく》が 少《すこ》し 硬《かた》くて 切《き》りにくいです。",
        "exVi": "Thịt hơi dai cứng nên khó cắt.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l16v-細かい",
        "jp": "細かい",
        "reading": "こまかい",
        "vi": "nhỏ lẻ, chi tiết",
        "ex": "細《こま》かい お金《かね》が なくて すみません。",
        "exVi": "Xin lỗi, tôi không có tiền lẻ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l16v-珍しい",
        "jp": "珍しい",
        "reading": "めずらしい",
        "vi": "hiếm có, lạ lùng",
        "ex": "四月《しがつ》に 雪《ゆき》が 降《ふ》るのは 珍《めずら》しいです。",
        "exVi": "Tháng Tư mà tuyết rơi thì thật hiếm thấy.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      },
      {
        "id": "l16v-忙しい",
        "jp": "忙しい",
        "reading": "いそがしい",
        "vi": "bận rộn",
        "ex": "週末《しゅうまつ》は アルバイトで とても 忙《いそが》しいです。",
        "exVi": "Cuối tuần tôi rất bận việc làm thêm.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l16-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l16v-だんだん",
        "jp": "だんだん",
        "reading": "だんだん",
        "vi": "dần dần",
        "ex": "日本《にほん》の 生活《せいかつ》に だんだん 慣《な》れてきました。",
        "exVi": "Tôi đã dần quen với cuộc sống ở Nhật.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-ますます",
        "jp": "ますます",
        "reading": "ますます",
        "vi": "ngày càng (tăng thêm)",
        "ex": "台風《たいふう》が 近《ちか》づいて 風《かぜ》が ますます 強《つよ》くなりました。",
        "exVi": "Bão tới gần nên gió ngày càng mạnh hơn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-いよいよ",
        "jp": "いよいよ",
        "reading": "いよいよ",
        "vi": "cuối cùng thì, rốt cuộc cũng (sắp sửa)",
        "ex": "いよいよ 来週《らいしゅう》 N4の 試験《しけん》が 始《はじ》まります。",
        "exVi": "Cuối cùng thì tuần sau kỳ thi N4 cũng bắt đầu rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-やっと",
        "jp": "やっと",
        "reading": "やっと",
        "vi": "cuối cùng cũng (sau nỗ lực)",
        "ex": "長《なが》い 手続《てつづ》きが やっと 終《お》わりました。",
        "exVi": "Thủ tục dài dòng cuối cùng cũng xong.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-きっと",
        "jp": "きっと",
        "reading": "きっと",
        "vi": "chắc chắn, nhất định",
        "ex": "毎日《まいにち》 復習《ふくしゅう》すれば きっと 上手《じょうず》に なります。",
        "exVi": "Nếu ôn tập mỗi ngày thì chắc chắn sẽ giỏi lên.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-ぜひ",
        "jp": "ぜひ",
        "reading": "ぜひ",
        "vi": "nhất định, rất mong",
        "ex": "機会《きかい》が あれば ぜひ 京都《きょうと》へ 行《い》ってみてください。",
        "exVi": "Nếu có cơ hội nhất định hãy thử đi Kyoto nhé.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-ほとんど",
        "jp": "ほとんど",
        "reading": "ほとんど",
        "vi": "hầu hết, gần như không (+ phủ định)",
        "ex": "毎日《まいにち》 忙《いそが》しくて ほとんど 休《やす》めません。",
        "exVi": "Ngày nào cũng bận nên hầu như không nghỉ được.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-めったに",
        "jp": "めったに",
        "reading": "めったに",
        "vi": "hiếm khi (+ phủ định)",
        "ex": "忙《いそが》しくて 外食《がいしょく》は めったに しません。",
        "exVi": "Bận nên tôi hiếm khi đi ăn ngoài.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-なかなか",
        "jp": "なかなか",
        "reading": "なかなか",
        "vi": "mãi mà không (+ phủ định) / khá là",
        "ex": "駅《えき》の そばで 部屋《へや》が なかなか 見《み》つかりません。",
        "exVi": "Mãi mà vẫn chưa tìm được phòng gần ga.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-さっき",
        "jp": "さっき",
        "reading": "さっき",
        "vi": "vừa nãy",
        "ex": "さっき 店長《てんちょう》から 電話《でんわ》が ありました。",
        "exVi": "Vừa nãy có điện thoại từ quản lý đấy.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-しばらく",
        "jp": "しばらく",
        "reading": "しばらく",
        "vi": "một lúc, một thời gian",
        "ex": "電車《でんしゃ》が 止《と》まって しばらく 待《ま》たされました。",
        "exVi": "Tàu dừng nên tôi bị bắt đợi một lúc.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l16v-念のため",
        "jp": "念のため",
        "reading": "ねんのため",
        "vi": "để chắc ăn, phòng hờ",
        "ex": "念《ねん》のため 明日《あした》の 予定《よてい》を もう一度《いちど》 確認《かくにん》しよう。",
        "exVi": "Để chắc ăn, kiểm tra lại lịch ngày mai một lần nữa thôi.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l16-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l16v-もう一度言ってください",
        "jp": "もう一度言ってください",
        "reading": "もういちどいってください",
        "vi": "làm ơn nói lại một lần nữa",
        "ex": "すみません、もう一度《いちど》 言《い》ってください。",
        "exVi": "Xin lỗi, làm ơn nói lại một lần nữa.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-ゆっくり話してください",
        "jp": "ゆっくり話してください",
        "reading": "ゆっくりはなしてください",
        "vi": "làm ơn nói chậm lại",
        "ex": "もう少し《すこし》 ゆっくり 話《はな》してください。",
        "exVi": "Làm ơn nói chậm hơn một chút ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-書いてください",
        "jp": "書いてください",
        "reading": "かいてください",
        "vi": "làm ơn viết ra giúp tôi",
        "ex": "すみません、ここに 漢字《かんじ》で 書《か》いてください。",
        "exVi": "Xin lỗi, hãy viết bằng chữ Kanji vào đây giúp tôi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-どういう意味ですか",
        "jp": "どういう意味ですか",
        "reading": "どういういみですか",
        "vi": "có nghĩa là gì vậy ạ",
        "ex": "この 言葉《ことば》は どういう 意味《いみ》ですか。",
        "exVi": "Từ này có nghĩa là gì vậy ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-日本語で何と言いますか",
        "jp": "日本語で何と言いますか",
        "reading": "にほんごでなんといいますか",
        "vi": "tiếng Nhật nói là gì ạ",
        "ex": "これは 日本語《にほんご》で 何《なん》と 言《い》いますか。",
        "exVi": "Cái này tiếng Nhật nói là gì ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-相談したいです",
        "jp": "相談したいです",
        "reading": "そうだんしたいです",
        "vi": "tôi muốn trao đổi / xin ý kiến",
        "ex": "将来《しょうらい》の 進路《しんろ》について 先生《せんせい》に 相談《そうだん》したいです。",
        "exVi": "Tôi muốn hỏi ý kiến thầy về định hướng tương lai.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-確認したいです",
        "jp": "確認したいです",
        "reading": "かくにんしたいです",
        "vi": "tôi muốn xác nhận lại",
        "ex": "予約《よやく》の 時間《じかん》を 確認《かくにん》したいです。",
        "exVi": "Tôi muốn xác nhận lại giờ hẹn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-変更したいです",
        "jp": "変更したいです",
        "reading": "へんこうしたいです",
        "vi": "tôi muốn thay đổi",
        "ex": "アルバイトの シフトを 変更《へんこう》したいです。",
        "exVi": "Tôi muốn đổi ca làm thêm.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-延期できますか",
        "jp": "延期できますか",
        "reading": "えんきできますか",
        "vi": "có dời lịch / gia hạn được không",
        "ex": "発表《はっぴょう》の 日《ひ》を 来週《らいしゅう》に 延期《えんき》できますか。",
        "exVi": "Có thể dời ngày thuyết trình sang tuần sau không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16v-助けてください",
        "jp": "助けてください",
        "reading": "たすけてください",
        "vi": "xin hãy giúp tôi",
        "ex": "道《みち》が 分《わ》かりません、助《たす》けてください。",
        "exVi": "Tôi không biết đường, xin hãy giúp tôi với.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l16-exp-phr-1",
        "jp": "確認しておきますね",
        "reading": "かくにんしておきますね",
        "vi": "Để tôi kiểm tra sẵn trước nhé.",
        "ex": "明日《あした》の 予定《よてい》は 今日《きょう》中《じゅう》に 確認《かくにん》しておきますね。",
        "exVi": "Lịch ngày mai tôi sẽ kiểm tra sẵn trong hôm nay nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l16-exp-phr-2",
        "jp": "予定が変わったらすぐ連絡します",
        "reading": "よていがかわったらすぐれんらくします",
        "vi": "Nếu lịch thay đổi tôi sẽ báo ngay.",
        "ex": "先生《せんせい》に「もし 予定《よてい》が 変《か》わったら すぐ 連絡《れんらく》します」と メールで 伝《つた》えました。",
        "exVi": "Tôi nhắn qua email cho thầy ‘Nếu lịch trình có thay đổi em sẽ liên lạc ngay ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l16v-exp-8",
        "isExpanded": true,
        "jp": "念のためもう一度確認していただけますか",
        "reading": "ねんのためもういちどかくにんしていただけますか",
        "vi": "Để chắc chắn, anh/chị kiểm tra lại giúp tôi lần nữa được không ạ?",
        "ex": "大切な《たいせつな》 書類《しょるい》を 出《だ》すとき「念《ねん》のため もう 一度《いちど》 確認《かくにん》して いただけますか」と お願《ねが》いします。",
        "exVi": "Lúc nộp giấy tờ quan trọng tôi nhờ ‘Để chắc chắn, anh/chị kiểm tra lại giúp tôi một lần nữa được không ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l16-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l16v-genkan",
        "jp": "玄関",
        "reading": "げんかん",
        "vi": "lối vào nhà / tiền sảnh (nơi để giày)",
        "ex": "玄関《げんかん》に 傘《かさ》が あります。",
        "exVi": "Ở lối vào nhà có ô.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-reizouko",
        "jp": "冷蔵庫",
        "reading": "れいぞうこ",
        "vi": "tủ lạnh",
        "ex": "冷蔵庫《れいぞうこ》に 卵《たまご》が あります。",
        "exVi": "Trong tủ lạnh có trứng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-sentakuki",
        "jp": "洗濯機",
        "reading": "せんたくき",
        "vi": "máy giặt",
        "ex": "洗濯機《せんたくき》が 壊《こわ》れちゃった。",
        "exVi": "Máy giặt bị hỏng mất rồi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-soujiki",
        "jp": "掃除機",
        "reading": "そうじき",
        "vi": "máy hút bụi",
        "ex": "掃除機《そうじき》を かけます。",
        "exVi": "Tôi hút bụi (bằng máy).",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-renji",
        "jp": "電子レンジ",
        "reading": "でんしレンジ",
        "vi": "lò vi sóng",
        "ex": "電子《でんし》レンジで 温《あたた》めます。",
        "exVi": "Tôi hâm nóng bằng lò vi sóng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-suihanki",
        "jp": "炊飯器",
        "reading": "すいはんき",
        "vi": "nồi cơm điện",
        "ex": "炊飯器《すいはんき》で ご飯《はん》を 炊《た》きます。",
        "exVi": "Tôi nấu cơm bằng nồi cơm điện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-futon",
        "jp": "布団",
        "reading": "ふとん",
        "vi": "bộ chăn nệm kiểu Nhật",
        "ex": "布団《ふとん》を 干《ほ》します。",
        "exVi": "Tôi phơi chăn nệm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-kagami",
        "jp": "鏡",
        "reading": "かがみ",
        "vi": "gương",
        "ex": "鏡《かがみ》を 見《み》ます。",
        "exVi": "Tôi soi gương.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-gomibako",
        "jp": "ゴミ箱",
        "reading": "ゴミばこ",
        "vi": "thùng rác",
        "ex": "ゴミ箱《ばこ》は 台所《だいどころ》に あります。",
        "exVi": "Thùng rác ở trong bếp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-yuubinuke",
        "jp": "郵便受け",
        "reading": "ゆうびんうけ",
        "vi": "hộp thư (ở cửa nhà)",
        "ex": "郵便受《ゆうびんう》けに 手紙《てがみ》が 入《はい》っています。",
        "exVi": "Trong hộp thư có thư.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-jitsuwa",
        "jp": "実は",
        "reading": "じつは",
        "vi": "thật ra là...",
        "ex": "実《じつ》は、最初《さいしょ》は 日本《にほん》の 生活《せいかつ》に なじめるか 少《すこ》し 不安《ふあん》だったんです。",
        "exVi": "Thật ra là hồi đầu tôi cũng hơi lo không biết có hòa nhập được với cuộc sống ở Nhật không.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-yappari",
        "jp": "やっぱり",
        "reading": "やっぱり",
        "vi": "quả nhiên / đúng như dự đoán; rốt cuộc vẫn",
        "ex": "やっぱり 雨《あめ》だね。",
        "exVi": "Quả nhiên trời mưa nhỉ.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-chanto",
        "jp": "ちゃんと",
        "reading": "ちゃんと",
        "vi": "đàng hoàng / tử tế, đúng cách",
        "ex": "ちゃんと 準備《じゅんび》しなきゃ。",
        "exVi": "Phải chuẩn bị đàng hoàng mới được.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-shikkari",
        "jp": "しっかり",
        "reading": "しっかり",
        "vi": "chắc chắn / vững vàng, nghiêm túc",
        "ex": "しっかり 勉強《べんきょう》しよう。",
        "exVi": "Học hành nghiêm túc nào.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-tsuideni",
        "jp": "ついでに",
        "reading": "ついでに",
        "vi": "nhân tiện (làm luôn việc khác)",
        "ex": "買《か》い物《もの》の ついでに、郵便局《ゆうびんきょく》へ 行《い》く。",
        "exVi": "Nhân tiện đi mua đồ, tớ ghé bưu điện luôn.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-wazawaza",
        "jp": "わざわざ",
        "reading": "わざわざ",
        "vi": "cất công / cố tình làm riêng việc đó",
        "ex": "わざわざ 来《き》てくれて ありがとう。",
        "exVi": "Cảm ơn vì đã cất công đến.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-narubeku",
        "jp": "なるべく",
        "reading": "なるべく",
        "vi": "càng ~ càng tốt / cố gắng tối đa",
        "ex": "なるべく 早《はや》く 起《お》きる。",
        "exVi": "Tớ cố dậy càng sớm càng tốt.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-kekkyoku",
        "jp": "結局",
        "reading": "けっきょく",
        "vi": "rốt cuộc / kết cục là",
        "ex": "結局《けっきょく》、行《い》かなかった。",
        "exVi": "Rốt cuộc tớ đã không đi.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-tochuu",
        "jp": "途中",
        "reading": "とちゅう",
        "vi": "giữa đường / giữa chừng",
        "ex": "途中《とちゅう》で 雨《あめ》が 降《ふ》ってきた。",
        "exVi": "Giữa đường thì trời đổ mưa.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-saikin",
        "jp": "最近",
        "reading": "さいきん",
        "vi": "dạo này / gần đây",
        "ex": "最近《さいきん》、忙《いそが》しいんだ。",
        "exVi": "Dạo này tớ bận.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-tatoeba",
        "jp": "例えば",
        "reading": "たとえば",
        "vi": "ví dụ như / chẳng hạn",
        "ex": "例《たと》えば、京都《きょうと》や 奈良《なら》です。",
        "exVi": "Ví dụ như Kyoto hay Nara.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-tsumari",
        "jp": "つまり",
        "reading": "つまり",
        "vi": "tóm lại / nghĩa là",
        "ex": "つまり、明日《あした》は 休《やす》みだ。",
        "exVi": "Tóm lại, ngày mai được nghỉ.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-shikashi",
        "jp": "しかし",
        "reading": "しかし",
        "vi": "tuy nhiên (trang trọng hơn demo)",
        "ex": "文法《ぶんぽう》は 覚《おぼ》えるのが 大変《たいへん》です。しかし、会話《かいわ》で 通《つう》じた ときの 喜《よろこ》びは 格別《かくべつ》です。",
        "exVi": "Nhớ ngữ pháp vất vả thật. Tuy nhiên, niềm vui khi giao tiếp hiểu nhau lại đặc biệt vô cùng.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-soreni",
        "jp": "それに",
        "reading": "それに",
        "vi": "hơn nữa / thêm vào đó",
        "ex": "安《やす》い。それに、駅《えき》に 近《ちか》い。",
        "exVi": "Rẻ. Hơn nữa, gần ga.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-okagede",
        "jp": "おかげで",
        "reading": "おかげで",
        "vi": "nhờ có... (kết quả tốt)",
        "ex": "毎日《まいにち》 一緒《いっしょ》に 練習《れんしゅう》してくれた レンの おかげで スピーチが うまく いきました。",
        "exVi": "Nhờ có Ren ngày nào cũng tập cùng nên bài phát biểu đã thành công tốt đẹp.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-seide",
        "jp": "せいで",
        "reading": "せいで",
        "vi": "tại vì... (kết quả xấu)",
        "ex": "夜《よる》 遅《おそ》くまで ゲームを した せいで、朝《あさ》 起《お》きられませんでした。",
        "exVi": "Tại vì tối thức khuya chơi game nên sáng ngủ quên không dậy nổi.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-kawarini",
        "jp": "代わりに",
        "reading": "かわりに",
        "vi": "thay vì / thay cho",
        "ex": "バスの 代《か》わりに 電車《でんしゃ》で 行《い》く。",
        "exVi": "Thay vì xe buýt, tớ đi tàu.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-aikawarazu",
        "jp": "相変わらず",
        "reading": "あいかわらず",
        "vi": "vẫn như mọi khi / vẫn như xưa",
        "ex": "相変《あいか》わらず 忙《いそが》しいね。",
        "exVi": "Cậu vẫn bận như mọi khi nhỉ.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-sonotame",
        "jp": "そのため",
        "reading": "そのため",
        "vi": "vì vậy / vì lý do đó (văn viết)",
        "ex": "雪《ゆき》が 降《ふ》った。そのため、電車《でんしゃ》が 遅《おく》れた。",
        "exVi": "Tuyết đã rơi. Vì vậy, tàu bị muộn.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-tokorode",
        "jp": "ところで",
        "reading": "ところで",
        "vi": "mà này / nhân tiện chuyển chủ đề",
        "ex": "ところで、試験《しけん》は いつ？",
        "exVi": "Mà này, kỳ thi là khi nào?",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l16v-kaigi",
        "jp": "会議",
        "reading": "かいぎ",
        "vi": "cuộc họp",
        "ex": "会議《かいぎ》は 三時《さんじ》からです。",
        "exVi": "Cuộc họp từ 3 giờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-shucchou",
        "jp": "出張",
        "reading": "しゅっちょう",
        "vi": "chuyến công tác",
        "ex": "来週《らいしゅう》、大阪《おおさか》へ 出張《しゅっちょう》します。",
        "exVi": "Tuần sau tôi đi công tác Osaka.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-uchiawase",
        "jp": "打ち合わせ",
        "reading": "うちあわせ",
        "vi": "buổi họp bàn / thống nhất trước",
        "ex": "打《う》ち合《あ》わせは 明日《あした》です。",
        "exVi": "Buổi họp bàn là ngày mai.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-shorui",
        "jp": "書類",
        "reading": "しょるい",
        "vi": "tài liệu / giấy tờ công việc",
        "ex": "書類《しょるい》を 準備《じゅんび》しなきゃ。",
        "exVi": "Phải chuẩn bị tài liệu mới được.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-mail",
        "jp": "メール",
        "reading": "メール",
        "vi": "thư điện tử / email",
        "ex": "メールを 送《おく》っておきます。",
        "exVi": "Tôi sẽ gửi email sẵn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-pc",
        "jp": "パソコン",
        "reading": "パソコン",
        "vi": "máy tính cá nhân",
        "ex": "パソコンが 壊《こわ》れちゃった。",
        "exVi": "Máy tính bị hỏng mất rồi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-moshi",
        "jp": "模試",
        "reading": "もし",
        "vi": "kỳ thi thử",
        "ex": "模試《もし》は 土曜日《どようび》です。",
        "exVi": "Kỳ thi thử vào thứ Bảy.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-tensuu",
        "jp": "点数",
        "reading": "てんすう",
        "vi": "điểm số",
        "ex": "点数《てんすう》は 九十五点《きゅうじゅうごてん》でした。",
        "exVi": "Điểm số là 95 điểm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-goukaku-on",
        "jp": "合格",
        "reading": "ごうかく",
        "vi": "việc đỗ (ôn Bài 15)",
        "ex": "合格《ごうかく》できるように 頑張《がんば》ろう。",
        "exVi": "Cố gắng để đỗ nào.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-gakkou",
        "jp": "学校",
        "reading": "がっこう",
        "vi": "trường học (Bài 1)",
        "ex": "学校《がっこう》で 模試《もし》を 受《う》けます。",
        "exVi": "Tôi thi thử ở trường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-densha",
        "jp": "電車",
        "reading": "でんしゃ",
        "vi": "tàu điện (Bài 3)",
        "ex": "電車《でんしゃ》が 遅《おく》れちゃった。",
        "exVi": "Tàu bị muộn mất rồi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-byouin",
        "jp": "病院",
        "reading": "びょういん",
        "vi": "bệnh viện (Bài 7)",
        "ex": "病院《びょういん》の 予約《よやく》を しなきゃ。",
        "exVi": "Phải đặt lịch bệnh viện mới được.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-ginkou",
        "jp": "銀行",
        "reading": "ぎんこう",
        "vi": "ngân hàng (Bài 10)",
        "ex": "銀行《ぎんこう》で お金《かね》を 下《お》ろしとく。",
        "exVi": "Tớ rút tiền sẵn ở ngân hàng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-tenki",
        "jp": "天気",
        "reading": "てんき",
        "vi": "thời tiết (Bài 12)",
        "ex": "天気《てんき》が よくなってきた。",
        "exVi": "Thời tiết đã đẹp lên rồi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l16v-kisoku",
        "jp": "規則",
        "reading": "きそく",
        "vi": "quy tắc (Bài 13)",
        "ex": "規則《きそく》は 守《まも》らなきゃ。",
        "exVi": "Quy tắc thì phải tuân thủ mới được.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l16vb-思う",
    "jp": "思う",
    "reading": "おもう",
    "group": "I",
    "vi": "nghĩ / cho rằng",
    "masu": "思います",
    "te": "思って",
    "particle": "[Thể thường] と 思う",
    "structure": "[Câu] と 思います",
    "usage": "Nêu suy nghĩ, ý kiến chủ quan (kết hợp thể thông thường + と思います).",
    "ex": "日本《にほん》の 生活《せいかつ》は 便利《べんり》だと 思《おも》います。",
    "exVi": "Tôi nghĩ cuộc sống ở Nhật rất tiện lợi.",
    "useCases": [
      {
        "label": "Nêu ý kiến cá nhân",
        "phrase": "〜と思います",
        "meaning": "Cách nói phổ biến nhất khi bày tỏ quan điểm.",
        "ex": "毎日《まいにち》 練習《れんしゅう》すれば 話《はな》せるように なると 思《おも》います。",
        "exVi": "Tôi nghĩ nếu luyện mỗi ngày thì sẽ nói được."
      },
      {
        "label": "Hỏi cảm nhận người khác",
        "phrase": "どう思いますか",
        "meaning": "Hỏi ý kiến đồng nghiệp, bạn bè.",
        "ex": "この 新《あたら》しい 計画《けいかく》について どう 思《おも》いますか。",
        "exVi": "Bạn nghĩ sao về kế hoạch mới này?"
      },
      {
        "label": "Dự định (〜ようと思います)",
        "phrase": "明日行こうと思う",
        "meaning": "Ý định vừa mới nảy ra hoặc dự tính.",
        "ex": "来年《らいねん》 日本《にほん》の 大学《だいがく》へ 進学《しんがく》しようと 思《おも》っています。",
        "exVi": "Tôi đang dự định sang năm thi lên đại học ở Nhật."
      }
    ]
  },
  {
    "id": "l16vb-考える",
    "jp": "考える",
    "reading": "かんがえる",
    "group": "II",
    "vi": "suy nghĩ / cân nhắc",
    "masu": "考えます",
    "te": "考えて",
    "particle": "[Vấn đề / phương án] を 考える",
    "structure": "[Điều gì] を 考えます",
    "usage": "Suy nghĩ kỹ lưỡng, tìm giải pháp hoặc cân nhắc dự định.",
    "ex": "よく 考《かんが》えてから 返事《へんじ》を したいと 思《おも》います。",
    "exVi": "Tôi muốn suy nghĩ kỹ rồi mới trả lời.",
    "useCases": [
      {
        "label": "Suy nghĩ kỹ trước khi quyết",
        "phrase": "よく考える",
        "meaning": "Cân nhắc ưu nhược điểm trước khi chọn.",
        "ex": "高《たか》い 買《か》い物《もの》なので 少《すこ》し 考《かんが》えてみます。",
        "exVi": "Vì là món đắt tiền nên tôi sẽ suy nghĩ thêm chút."
      },
      {
        "label": "Nghĩ cách giải quyết",
        "phrase": "解決方法を考える",
        "meaning": "Tìm hướng xử lý khi có vấn đề.",
        "ex": "ミスを 減《へ》らす ための方《ほう》法《ほう》を 一緒《いっしょ》に 考《かんが》えましょう。",
        "exVi": "Hãy cùng nghĩ cách giảm thiểu sai sót nhé."
      },
      {
        "label": "Suy nghĩ về tương lai",
        "phrase": "将来のことを考える",
        "meaning": "Định hướng kế hoạch học tập, việc làm.",
        "ex": "卒業後《そつぎょうご》の 進路《しんろ》を 真面目《まじめ》に 考《かんが》えています。",
        "exVi": "Tôi đang nghiêm túc suy nghĩ về hướng đi sau tốt nghiệp."
      }
    ]
  },
  {
    "id": "l16vb-決める",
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
    "id": "l16vb-選ぶ",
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
    "id": "l16vb-比べる",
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
    "id": "l16vb-説明する",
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
    "id": "l16vb-提案する",
    "jp": "提案する",
    "reading": "ていあんする",
    "group": "III",
    "vi": "đề xuất / gợi ý",
    "masu": "提案します",
    "te": "提案して",
    "particle": "[Phương án] を 提案する",
    "structure": "[Ý kiến] を 提案します",
    "usage": "Đưa ra ý tưởng hoặc kế hoạch mới để cả nhóm cùng bàn bạc.",
    "ex": "会議《かいぎ》で もっと 効率《こうりつ》が いい 方法《ほうほう》を 提案《ていあん》しました。",
    "exVi": "Trong cuộc họp tôi đã đề xuất phương pháp hiệu quả hơn.",
    "useCases": [
      {
        "label": "Đề xuất kế hoạch mới",
        "phrase": "新しい案を提案する",
        "meaning": "Trình bày sáng kiến tại lớp hoặc nơi làm.",
        "ex": "文化祭《ぶんかさい》で ベトナム料理《りょうり》の 店《みせ》を 出《だ》そうと 提案《ていあん》しました。",
        "exVi": "Tôi đề xuất mở gian hàng món Việt ở lễ hội văn hóa."
      },
      {
        "label": "Gợi ý cải thiện công việc",
        "phrase": "やり方を提案する",
        "meaning": "Đóng góp ý kiến giúp tập thể làm tốt hơn.",
        "ex": "店長《てんちょう》に 在庫《ざいこ》 チェックの ルールを 提案《ていあん》しました。",
        "exVi": "Tôi đã đề xuất quy trình kiểm kho với cửa hàng trưởng."
      },
      {
        "label": "Đề nghị thời gian gặp",
        "phrase": "日程を提案する",
        "meaning": "Đưa ra một vài khung giờ để mọi người chọn.",
        "ex": "土曜日《どようび》の 午後《ごご》に 集《あつ》まる ことを 提案《ていあん》します。",
        "exVi": "Tôi đề xuất cả nhóm gặp mặt vào chiều thứ Bảy."
      }
    ]
  },
  {
    "id": "l16vb-賛成する",
    "jp": "賛成する",
    "reading": "さんせいする",
    "group": "III",
    "vi": "tán thành / đồng ý",
    "masu": "賛成します",
    "te": "賛成して",
    "particle": "[Ý kiến / kế hoạch] に 賛成する",
    "structure": "[Ý kiến] に 賛成します",
    "usage": "Đồng tình với đề xuất của người khác (ý kiến được đồng ý dùng に).",
    "ex": "全員《ぜんいん》が リーダーの 計画《けいかく》に 賛成《さんせい》しました。",
    "exVi": "Mọi người đều tán thành kế hoạch của nhóm trưởng.",
    "useCases": [
      {
        "label": "Bày tỏ sự đồng tình",
        "phrase": "意見に賛成する",
        "meaning": "Ủng hộ quan điểm của bạn bè/đồng nghiệp.",
        "ex": "私《わたし》も 田中《たなか》さんの 提案《ていあん》に 賛成《さんせい》です。",
        "exVi": "Tôi cũng đồng ý với đề xuất của anh Tanaka."
      },
      {
        "label": "Hỏi xem có ai đồng ý không",
        "phrase": "賛成ですか",
        "meaning": "Lấy biểu quyết trong cuộc họp lớp/nhóm.",
        "ex": "この ルールに 賛成《さんせい》の 人《ひと》は 手《て》を 挙《あ》げてください。",
        "exVi": "Ai đồng ý với quy định này xin giơ tay."
      },
      {
        "label": "Nhận được sự ủng hộ của gia đình",
        "phrase": "家族が賛成してくれる",
        "meaning": "Gia đình đồng thuận với quyết định cá nhân.",
        "ex": "日本《にほん》へ 留学《りゅうがく》する ことを 両親《りょうしん》も 賛成《さんせい》してくれました。",
        "exVi": "Bố mẹ tôi cũng ủng hộ việc tôi sang Nhật du học."
      }
    ]
  },
  {
    "id": "l16vb-反対する",
    "jp": "反対する",
    "reading": "はんたいする",
    "group": "III",
    "vi": "phản đối / không đồng ý",
    "masu": "反対します",
    "te": "反対して",
    "particle": "[Ý kiến / kế hoạch] に 反対する",
    "structure": "[Ý kiến] に 反対します",
    "usage": "Không tán thành đề xuất nào đó (đi với に, ngược nghĩa với 賛成する).",
    "ex": "予算《よさん》が 高《たか》すぎるので その 案《あん》に 反対《はんたい》する 人《ひと》も います。",
    "exVi": "Vì chi phí cao quá nên cũng có người phản đối phương án đó.",
    "useCases": [
      {
        "label": "Nêu lý do không đồng tình",
        "phrase": "計画に反対する",
        "meaning": "Giải thích lý do khi phản đối một đề xuất.",
        "ex": "深夜《しんや》の アルバイトには 家族《かぞく》が 反対《はんたい》しています。",
        "exVi": "Gia đình phản đối việc tôi đi làm thêm ca đêm."
      },
      {
        "label": "Tôn trọng ý kiến trái chiều",
        "phrase": "反対の意見も聞く",
        "meaning": "Lắng nghe quan điểm khác để hoàn thiện kế hoạch.",
        "ex": "賛成《さんせい》の 人《ひと》と 反対《はんたい》の 人《ひと》の 両方《りょうほう》の 理由《りゆう》を 聞《き》きます。",
        "exVi": "Lắng nghe lý do của cả hai phía đồng ý và phản đối."
      },
      {
        "label": "Không ai phản đối",
        "phrase": "反対はありません",
        "meaning": "Thông qua quyết định chung.",
        "ex": "特《とく》に 反対《はんたい》が なければ この 予定《よてい》で 進《すす》めます。",
        "exVi": "Nếu không có ai phản đối thì chúng ta tiến hành theo lịch này."
      }
    ]
  },
  {
    "id": "l16vb-準備する",
    "jp": "準備する",
    "reading": "じゅんびする",
    "group": "III",
    "vi": "chuẩn bị",
    "masu": "準備します",
    "te": "準備して",
    "particle": "[Đồ / tài liệu] を 準備する",
    "structure": "[Cái gì] を 準備します",
    "usage": "Sửa soạn đồ đạc, giấy tờ hoặc kiến thức cần thiết trước khi bắt đầu.",
    "ex": "旅行《りょこう》の 前日《ぜんじつ》までに 荷物《にもつ》を 全部《ぜんぶ》 準備《じゅんび》します。",
    "exVi": "Trước ngày đi 1 hôm tôi chuẩn bị xong hết hành lý.",
    "useCases": [
      {
        "label": "Chuẩn bị hồ sơ thủ tục",
        "phrase": "書類を準備する",
        "meaning": "Kiểm tra đủ giấy tờ mang ra cơ quan.",
        "ex": "銀行《ぎんこう》へ 行《い》く 前《まえ》に 印鑑《いんかん》と パスポートを 準備《じゅんび》しておきます。",
        "exVi": "Trước khi ra ngân hàng chuẩn bị sẵn con dấu và hộ chiếu."
      },
      {
        "label": "Chuẩn bị cho kỳ thi / phỏng vấn",
        "phrase": "面接の準備をする",
        "meaning": "Tập trả lời câu hỏi trước buổi phỏng vấn.",
        "ex": "アルバイトの 面接《めんせつ》の ため 履歴書《りれきしょ》を 準備《じゅんび》しました。",
        "exVi": "Tôi đã chuẩn bị sơ yếu lý lịch cho buổi phỏng vấn."
      },
      {
        "label": "Chuẩn bị đồ phòng thiên tai",
        "phrase": "防災袋を準備する",
        "meaning": "Sắp sẵn nước uống, đèn pin phòng khi động đất.",
        "ex": "地震《じしん》に 備《そな》えて 非常用《ひじょうよう》の 水《みず》を 準備《じゅんび》します。",
        "exVi": "Chuẩn bị sẵn nước uống dự phòng khi có động đất."
      }
    ]
  },
  {
    "id": "l16vb-確認する",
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
    "id": "l16vb-連絡する",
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
    "id": "l16vb-相談する",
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
    "id": "l16vb-変更する",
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
    "id": "l16vb-延期する",
    "jp": "延期する",
    "reading": "えんきする",
    "group": "III",
    "vi": "hoãn lại / dời lịch",
    "masu": "延期します",
    "te": "延期して",
    "particle": "[Lịch / sự kiện] を [Ngày] に 延期する",
    "structure": "[Việc] を 延期します",
    "usage": "Lùi thời gian thực hiện sang một ngày muộn hơn (khác 中止 là hủy hẳn).",
    "ex": "雨《あめ》のため 大会《たいかい》を 来週《らいしゅう》の 日曜日《にちようび》に 延期《えんき》します。",
    "exVi": "Vì trời mưa nên dời ngày hội sang Chủ nhật tuần sau.",
    "useCases": [
      {
        "label": "Dời ngày hẹn / lịch thi",
        "phrase": "試験を延期する",
        "meaning": "Chuyển sang lịch mới do lý do khách quan.",
        "ex": "台風《たいふう》で 交通《こうつう》が 止《と》まり 授業《じゅぎょう》が 延期《えんき》に なりました。",
        "exVi": "Vì bão làm ngưng giao thông nên tiết học bị hoãn."
      },
      {
        "label": "Xin gia hạn hạn nộp",
        "phrase": "締め切りを延期する",
        "meaning": "Đề nghị kéo dài thời hạn hoàn thành.",
        "ex": "すみません、提出《ていしゅつ》を 明日《あした》まで 延期《えんき》できますか。",
        "exVi": "Xin lỗi, có thể lùi hạn nộp sang ngày mai được không ạ?"
      },
      {
        "label": "Dời kế hoạch chuyến đi",
        "phrase": "出発を延期する",
        "meaning": "Lùi ngày khởi hành chờ điều kiện thuận lợi.",
        "ex": "体調《たいちょう》が よくないので 旅行《りょこう》を 来月《らいげつ》に 延期《えんき》しました。",
        "exVi": "Sức khỏe chưa tốt nên tôi hoãn chuyến đi sang tháng sau."
      }
    ]
  },
  {
    "id": "l16vb-取消す",
    "jp": "取消す",
    "reading": "とりけす",
    "group": "I",
    "vi": "hủy bỏ",
    "masu": "取消します",
    "te": "取消して",
    "particle": "[Đặt chỗ / đơn / lệnh] を 取消す",
    "structure": "[Cái gì] を 取消します",
    "usage": "Hủy bỏ đặt phòng, vé, lịch hẹn hoặc quyết định đã đưa ra trước đó.",
    "ex": "都合《つごう》が 悪《わる》くなったので ホテルの 予約《よやく》を 取消《とりけ》します。",
    "exVi": "Vì bận việc đột xuất nên tôi hủy đặt phòng khách sạn.",
    "useCases": [
      {
        "label": "Hủy vé / đặt phòng",
        "phrase": "予約を取り消す",
        "meaning": "Báo hủy trước hạn để không mất phí.",
        "ex": "台風《たいふう》が 来《く》るので 飛行機《ひこうき》の 予約《よやく》を 取消《とりけ》しました。",
        "exVi": "Vì bão tới nên tôi đã hủy vé máy bay."
      },
      {
        "label": "Rút lại đơn đăng ký",
        "phrase": "申請を取り消す",
        "meaning": "Hủy hồ sơ vừa gửi nếu có nhầm lẫn.",
        "ex": "入力《にゅうりょく》を 間違《まちが》えたので 一度《いちど》 申込《もうしこみ》を 取消《とりけ》します。",
        "exVi": "Vì nhập nhầm thông tin nên tôi hủy đơn đăng ký làm lại."
      },
      {
        "label": "Hủy buổi họp / lịch hẹn",
        "phrase": "会議を取り消す",
        "meaning": "Thông báo không tổ chức buổi gặp như đã hẹn.",
        "ex": "みんな 忙《いそが》しいので 今週《こんしゅう》の 会議《かいぎ》は 取消《とりけ》しました。",
        "exVi": "Mọi người đều bận nên đã hủy cuộc họp tuần này."
      }
    ]
  },
  {
    "id": "l16vb-申請する",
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
    "id": "l16vb-許可する",
    "jp": "許可する",
    "reading": "きょかする",
    "group": "III",
    "vi": "cho phép / cấp phép",
    "masu": "許可します",
    "te": "許可して",
    "particle": "[Việc gì] を 許可する",
    "structure": "[Điều gì] を 許可します",
    "usage": "Đồng ý chính thức cho ai làm việc gì (cần xin phép trước).",
    "ex": "管理人《かんりにん》が 友達《ともだち》を 部屋《へや》に 呼《よ》ぶ ことを 許可《きょか》しました。",
    "exVi": "Quản lý đã cho phép mời bạn vào phòng.",
    "useCases": [
      {
        "label": "Xin phép và được chấp thuận",
        "phrase": "外泊を許可する",
        "meaning": "Phải xin phép trước khi thực hiện.",
        "ex": "特別《とくべつ》な 理由《りゆう》が あれば 遅《おそ》い 帰宅《きたく》も 許可《きょか》されます。",
        "exVi": "Nếu có lý do đặc biệt thì cũng được phép về muộn."
      },
      {
        "label": "Được phép chụp ảnh/quay phim",
        "phrase": "撮影を許可する",
        "meaning": "Nơi có điều kiện cho phép sử dụng máy ảnh.",
        "ex": "許可《きょか》された 場所《ばしょ》だけで 煙草《たばこ》を 吸《す》ってください。",
        "exVi": "Chỉ hút thuốc tại những khu vực được cho phép."
      },
      {
        "label": "Xin giấy phép sử dụng",
        "phrase": "許可証をもらう",
        "meaning": "Nhận sự xác nhận bằng văn bản.",
        "ex": "駐輪場《ちゅうりんじょう》の 使用《しよう》が 許可《きょか》されました。",
        "exVi": "Đã được cấp phép sử dụng bãi để xe đạp."
      }
    ]
  },
  {
    "id": "l16vb-禁止する",
    "jp": "禁止する",
    "reading": "きんしする",
    "group": "III",
    "vi": "cấm / nghiêm cấm",
    "masu": "禁止します",
    "te": "禁止して",
    "particle": "[Hành động] を 禁止する",
    "structure": "[Điều gì] を 禁止する / 禁止されています",
    "usage": "Đặt ra quy định không cho phép làm (thường gặp dạng bị động 禁止されています).",
    "ex": "この 寮《りょう》では 部屋《へや》での 喫煙《きつえん》を 禁止《きんし》しています。",
    "exVi": "Ký túc xá này cấm hút thuốc trong phòng.",
    "useCases": [
      {
        "label": "Nơi công cộng cấm việc gì",
        "phrase": "撮影を禁止する",
        "meaning": "Thông báo không được chụp ảnh, ăn uống.",
        "ex": "美術館《びじゅつかん》では フラッシュを 使《つか》った 写真撮影《しゃしんさつえい》が 禁止《きんし》されています。",
        "exVi": "Ở bảo tàng cấm chụp ảnh dùng đèn flash."
      },
      {
        "label": "Cấm đỗ xe / vào khu vực",
        "phrase": "駐車を禁止する",
        "meaning": "Biển báo giao thông hoặc khu vực riêng.",
        "ex": "病院《びょういん》の 入口《いりぐち》の 前《まえ》は 駐車《ちゅうしゃ》 禁止《きんし》です。",
        "exVi": "Trước cổng bệnh viện cấm đỗ xe."
      },
      {
        "label": "Nội quy trường học cấm gì",
        "phrase": "授業中のスマホを禁止する",
        "meaning": "Quy định trong lớp học hay giờ thi.",
        "ex": "テスト中《ちゅう》に 携帯電話《けいたいでんわ》を 見《み》る ことは 禁止《きんし》です。",
        "exVi": "Nghiêm cấm xem điện thoại trong giờ kiểm tra."
      }
    ]
  },
  {
    "id": "l16vb-注意する",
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
    "id": "l16-exp-vb-minaoshu",
    "jp": "見直す",
    "reading": "みなおす",
    "group": "I",
    "particle": "[Bài / lịch] を 見直す",
    "structure": "[Bài làm / kế hoạch] を 見直します",
    "masu": "見直します",
    "te": "見直して",
    "usage": "Xem lại bài kiểm tra trước khi nộp hoặc rà soát lại kế hoạch chi tiêu/học tập.",
    "vi": "xem lại / rà soát lại",
    "ex": "テストを 出《だ》す 前《まえ》に もう一度《いちど》 見直《みなお》します。",
    "exVi": "Trước khi nộp bài kiểm tra tôi rà lại một lần nữa.",
    "useCases": [
      {
        "label": "Kiểm tra lại bài thi",
        "phrase": "答えを見直す",
        "meaning": "Dò lại đáp án xem có sai sót không.",
        "ex": "時間《じかん》が 余《あま》ったので 漢字《かんじ》の 間違い《まちがい》を 見直《みなお》しました。",
        "exVi": "Vì còn thừa giờ nên tôi dò lại lỗi Kanji."
      },
      {
        "label": "Xem lại lịch trình",
        "phrase": "計画を見直す",
        "meaning": "Điều chỉnh kế hoạch cho hợp lý hơn.",
        "ex": "無理《むり》が ないように 勉強《べんきょう》の 計画《けいかく》を 見直《みなお》します。",
        "exVi": "Tôi điều chỉnh lại kế hoạch học để không bị quá sức."
      },
      {
        "label": "Rà lại chi tiêu",
        "phrase": "生活費を見直す",
        "meaning": "Xem lại tiền ăn uống, mua sắm hằng tháng.",
        "ex": "節約《せつやく》するため 毎月《まいつき》の 生活費《せいかつひ》を 見直《みなお》しました。",
        "exVi": "Tôi rà lại chi phí sinh hoạt để tiết kiệm hơn."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "議",
    "on": "ギ",
    "kun": "—",
    "vi": "nghị / bàn bạc",
    "compounds": [
      {
        "jp": "会議",
        "reading": "かいぎ",
        "vi": "cuộc họp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "張",
    "on": "チョウ",
    "kun": "は・る",
    "vi": "trương / căng",
    "compounds": [
      {
        "jp": "出張",
        "reading": "しゅっちょう",
        "vi": "công tác",
        "inLesson": true
      },
      {
        "jp": "頑張る",
        "reading": "がんばる",
        "vi": "cố gắng (Bài 15)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "集",
    "on": "シュウ",
    "kun": "あつ・まる",
    "vi": "tập / gom",
    "compounds": [
      {
        "jp": "集まる",
        "reading": "あつまる",
        "vi": "tụ tập",
        "inLesson": true
      },
      {
        "jp": "集合",
        "reading": "しゅうごう",
        "vi": "tập trung (Bài 11)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "終",
    "on": "シュウ",
    "kun": "お(わる)・お(える)",
    "vi": "CHUNG",
    "compounds": [
      {
        "jp": "終わる",
        "reading": "おわる",
        "vi": "kết thúc (tự động từ)",
        "inLesson": true
      },
      {
        "jp": "終える",
        "reading": "おえる",
        "vi": "kết thúc (tha động từ)",
        "inLesson": true
      },
      {
        "jp": "始終",
        "reading": "しじゅう",
        "vi": "bắt đầu và kết thúc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "決",
    "on": "ケツ",
    "kun": "き・める",
    "vi": "quyết",
    "compounds": [
      {
        "jp": "決める",
        "reading": "きめる",
        "vi": "quyết định",
        "inLesson": true
      }
    ]
  },
  {
    "char": "慣",
    "on": "カン",
    "kun": "な・れる",
    "vi": "quen thuộc",
    "compounds": [
      {
        "jp": "習慣",
        "reading": "しゅうかん",
        "vi": "thói quen",
        "inLesson": true
      },
      {
        "jp": "慣れる",
        "reading": "なれる",
        "vi": "làm quen",
        "inLesson": true
      }
    ]
  },
  {
    "char": "努",
    "on": "ド",
    "kun": "つと・める",
    "vi": "nỗ lực",
    "compounds": [
      {
        "jp": "努力",
        "reading": "どりょく",
        "vi": "nỗ lực",
        "inLesson": true
      },
      {
        "jp": "努める",
        "reading": "つとめる",
        "vi": "cố gắng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "敗",
    "on": "ハイ",
    "kun": "やぶ・れる",
    "vi": "thất bại",
    "compounds": [
      {
        "jp": "失敗",
        "reading": "しっぱい",
        "vi": "thất bại",
        "inLesson": true
      },
      {
        "jp": "敗戦",
        "reading": "はいせん",
        "vi": "thua trận",
        "inLesson": true
      }
    ]
  },
  {
    "char": "賛",
    "on": "サン",
    "kun": "—",
    "vi": "tán / giúp",
    "compounds": [
      {
        "jp": "賛成",
        "reading": "さんせい",
        "vi": "tán thành",
        "inLesson": true
      }
    ]
  },
  {
    "char": "反",
    "on": "ハン",
    "kun": "そ・る",
    "vi": "phản / ngược",
    "compounds": [
      {
        "jp": "反対",
        "reading": "はんたい",
        "vi": "phản đối",
        "inLesson": true
      }
    ]
  },
  {
    "char": "対",
    "on": "タイ",
    "kun": "—",
    "vi": "đối",
    "compounds": [
      {
        "jp": "反対",
        "reading": "はんたい",
        "vi": "phản đối",
        "inLesson": true
      }
    ]
  },
  {
    "char": "責",
    "on": "セキ",
    "kun": "せ・める",
    "vi": "trách nhiệm",
    "compounds": [
      {
        "jp": "責任",
        "reading": "せきにん",
        "vi": "trách nhiệm",
        "inLesson": true
      },
      {
        "jp": "責任者",
        "reading": "せきにんしゃ",
        "vi": "người chịu trách nhiệm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "義",
    "on": "ギ",
    "kun": "—",
    "vi": "nghĩa vụ",
    "compounds": [
      {
        "jp": "義務",
        "reading": "ぎむ",
        "vi": "nghĩa vụ",
        "inLesson": true
      },
      {
        "jp": "講義",
        "reading": "こうぎ",
        "vi": "bài giảng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "務",
    "on": "ム",
    "kun": "つと・める",
    "vi": "nhiệm vụ",
    "compounds": [
      {
        "jp": "義務",
        "reading": "ぎむ",
        "vi": "nghĩa vụ",
        "inLesson": true
      },
      {
        "jp": "事務室",
        "reading": "じむしつ",
        "vi": "phòng hành chính",
        "inLesson": true
      }
    ]
  },
  {
    "char": "権",
    "on": "ケン",
    "kun": "—",
    "vi": "quyền hạn",
    "compounds": [
      {
        "jp": "権利",
        "reading": "けんり",
        "vi": "quyền lợi",
        "inLesson": true
      },
      {
        "jp": "人権",
        "reading": "じんけん",
        "vi": "nhân quyền",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l16-g-1",
    "title": "〜ちゃう",
    "formula": "V-てしまう → V-ちゃう / V-じゃう",
    "useVi": "Dùng trong văn nói thân mật để chỉ việc lỡ làm mất hoặc đã làm xong hết.",
    "examples": [
      {
        "jp": "あ、宿題《しゅくだい》を 忘《わす》れちゃった！",
        "vi": "Á, tớ quên mất bài tập rồi!"
      },
      {
        "jp": "ケーキを 全部《ぜんぶ》 食《た》べちゃいました。",
        "vi": "Tôi lỡ ăn hết sạch bánh ngọt mất rồi."
      }
    ],
    "dialogueJp": "あ、宿題《しゅくだい》を 忘《わす》れちゃった！",
    "dialogueVi": "Á, tớ quên mất bài tập rồi!",
    "priority": 1
  },
  {
    "id": "l16-g-2",
    "title": "〜なきゃ",
    "formula": "V-なければなりません → V-なきゃ",
    "useVi": "Dùng trong giao tiếp hằng ngày rút gọn cho 'phải làm gì đó'.",
    "examples": [
      {
        "jp": "もう 八時《はちじ》だ。早《はや》く 学校《がっこう》へ 行《い》かなきゃ。",
        "vi": "8 giờ rồi. Phải mau đi học thôi."
      },
      {
        "jp": "今日《きょう》中に 返事《へんじ》を 送《おく》らなきゃ。",
        "vi": "Phải gửi trả lời trong hôm nay."
      }
    ],
    "dialogueJp": "もう 八時《はちじ》だ。早《はや》く 学校《がっこう》へ 行《い》かなきゃ。",
    "dialogueVi": "8 giờ rồi. Phải mau đi học thôi.",
    "priority": 1
  },
  {
    "id": "l16-g-3",
    "title": "〜とく",
    "formula": "V-ておく → V-とく",
    "useVi": "Dùng trong văn nói rút gọn của 〜ておく ('làm sẵn trước').",
    "examples": [
      {
        "jp": "テストの 前《まえ》に 単語《たんご》を 覚《おぼ》えとくね。",
        "vi": "Trước khi thi tớ học thuộc sẵn từ mới nhé."
      },
      {
        "jp": "冷蔵庫《れいぞうこ》に 水《みず》を 冷《ひ》やしときました。",
        "vi": "Tôi đã ướp lạnh sẵn nước trong tủ lạnh rồi."
      }
    ],
    "dialogueJp": "テストの 前《まえ》に 単語《たんご》を 覚《おぼ》えとくね。",
    "dialogueVi": "Trước khi thi tớ học thuộc sẵn từ mới nhé.",
    "priority": 1
  },
  {
    "id": "l16-g-4",
    "title": "〜てる",
    "formula": "V-ている → V-てる",
    "useVi": "Dùng trong hội thoại thân mật thay cho 〜ている ('đang / đang có trạng thái').",
    "examples": [
      {
        "jp": "今《いま》、駅《えき》の 前《まえ》で 待《ま》ってるよ。",
        "vi": "Bây giờ tớ đang đợi trước nhà ga đây."
      },
      {
        "jp": "あ、エアコンが つけっぱなしに なってる。",
        "vi": "Á, máy lạnh vẫn đang bật kìa."
      }
    ],
    "dialogueJp": "今《いま》、駅《えき》の 前《まえ》で 待《ま》ってるよ。",
    "dialogueVi": "Bây giờ tớ đang đợi trước nhà ga đây.",
    "priority": 1
  },
  {
    "id": "l16-g-5",
    "title": "〜じゃん",
    "formula": "Thể thường + じゃん",
    "useVi": "Dùng khi nói chuyện thân thiết để nhấn mạnh sự việc hiển nhiên ('đấy thôi / chả phải sao').",
    "examples": [
      {
        "jp": "これ、すごく 安《やす》いじゃん！",
        "vi": "Cái này rẻ quá trời đấy thôi!"
      },
      {
        "jp": "ちゃんと 準備《じゅんび》できたじゃん。",
        "vi": "Cậu chuẩn bị xong xuôi hết rồi còn gì."
      }
    ],
    "dialogueJp": "これ、すごく 安《やす》いじゃん！",
    "dialogueVi": "Cái này rẻ quá trời đấy thôi!",
    "priority": 1
  },
  {
    "id": "l16-g-6",
    "title": "〜かな",
    "formula": "Thể thường + かな",
    "useVi": "Dùng khi tự hỏi bản thân hoặc hỏi nhẹ nhàng người thân thiết ('không biết có ~ không nhỉ').",
    "examples": [
      {
        "jp": "今日《きょう》の テスト、難《むずか》しいかな。",
        "vi": "Không biết bài kiểm tra hôm nay có khó không nhỉ."
      },
      {
        "jp": "午後《ごご》から 雨《あめ》が 降《ふ》るかな。",
        "vi": "Không biết chiều nay trời có mưa không nhỉ."
      }
    ],
    "dialogueJp": "今日《きょう》の テスト、難《むずか》しいかな。",
    "dialogueVi": "Không biết bài kiểm tra hôm nay có khó không nhỉ.",
    "priority": 1
  },
  {
    "id": "l16-g-7",
    "title": "〜かも",
    "formula": "Thể thường (bỏ だ) + かも",
    "useVi": "Dùng rút gọn cho 〜かもしれません ('có lẽ / biết đâu').",
    "examples": [
      {
        "jp": "電車《でんしゃ》が 遅《おく》れて 少《すこ》し 遅刻《ちこく》するかも。",
        "vi": "Tàu trễ nên có lẽ tớ sẽ đến muộn một chút."
      },
      {
        "jp": "明日《あした》は もっと 寒《さむ》くなるかもね。",
        "vi": "Ngày mai có lẽ trời sẽ lạnh hơn đấy."
      }
    ],
    "dialogueJp": "電車《でんしゃ》が 遅《おく》れて 少《すこ》し 遅刻《ちこく》するかも。",
    "dialogueVi": "Tàu trễ nên có lẽ tớ sẽ đến muộn một chút.",
    "priority": 1
  },
  {
    "id": "l16-g-8",
    "title": "〜って",
    "formula": "Câu/Danh từ + って",
    "useVi": "Dùng trong văn nói thay cho と ('nghe nói / tên là / bảo là').",
    "examples": [
      {
        "jp": "田中《たなか》さん、明日《あした》 休《やす》むって。",
        "vi": "Nghe bảo anh Tanaka ngày mai nghỉ đấy."
      },
      {
        "jp": "「キャンセル」って どういう 意味《いみ》ですか。",
        "vi": "Từ 'cancel' nghĩa là gì vậy ạ?"
      }
    ],
    "dialogueJp": "田中《たなか》さん、明日《あした》 休《やす》むって。",
    "dialogueVi": "Nghe bảo anh Tanaka ngày mai nghỉ đấy.",
    "priority": 1
  },
  {
    "id": "l16-g-21",
    "title": "〜うちに",
    "formula": "V-る / V-ない / いA / なA-な / N-の + うちに",
    "useVi": "Dùng để nhắc tranh thủ làm việc gì trước khi trạng thái hiện tại thay đổi.",
    "examples": [
      {
        "jp": "温《あたた》かい うちに お弁当《べんとう》を 食《た》べましょう。",
        "vi": "Tranh thủ lúc cơm hộp còn nóng hãy ăn đi nhé."
      },
      {
        "jp": "忘《わす》れない うちに メモを 取《と》っておきます。",
        "vi": "Tranh thủ lúc chưa quên tôi ghi chú lại sẵn."
      }
    ],
    "dialogueJp": "温《あたた》かい うちに お弁当《べんとう》を 食《た》べましょう。",
    "dialogueVi": "Tranh thủ lúc cơm hộp còn nóng hãy ăn đi nhé.",
    "priority": 1
  },
  {
    "id": "l16-g-22",
    "title": "〜間に",
    "formula": "V-ている / N の + 間《あいだ》に",
    "useVi": "Dùng để chỉ một sự việc xảy ra vào một thời điểm bên trong khoảng thời gian khác.",
    "examples": [
      {
        "jp": "寝《ね》て いる 間《あいだ》に 荷物《にもつ》が 届《とど》きました。",
        "vi": "Trong lúc tôi đang ngủ thì bưu kiện được giao tới."
      },
      {
        "jp": "日本《にほん》に いる 間《あいだ》に いろいろな 所《ところ》へ 旅行《りょこう》したいです。",
        "vi": "Trong thời gian ở Nhật tôi muốn đi du lịch nhiều nơi."
      }
    ],
    "dialogueJp": "寝《ね》て いる 間《あいだ》に 荷物《にもつ》が 届《とど》きました。",
    "dialogueVi": "Trong lúc tôi đang ngủ thì bưu kiện được giao tới.",
    "priority": 1
  },
  {
    "id": "l16-g-23",
    "title": "〜ところ",
    "formula": "V-る / V-ている / V-た + ところ",
    "useVi": "Dùng để nhấn mạnh đúng thời điểm sắp sửa, đang giữa chừng hoặc vừa mới xong.",
    "examples": [
      {
        "jp": "今《いま》から 昼《ひる》ご飯《はん》を 食《た》べる ところです。",
        "vi": "Tôi chuẩn bị ăn cơm trưa ngay bây giờ đây."
      },
      {
        "jp": "さっき 駅《えき》に 着《つ》いた ところです。",
        "vi": "Tôi vừa mới đặt chân tới nhà ga lúc nãy."
      }
    ],
    "dialogueJp": "今《いま》から 昼《ひる》ご飯《はん》を 食《た》べる ところです。",
    "dialogueVi": "Tôi chuẩn bị ăn cơm trưa ngay bây giờ đây.",
    "priority": 1
  },
  {
    "id": "l16-g-24",
    "title": "〜ばかり",
    "formula": "V-た + ばかり / N + ばかり",
    "useVi": "Dùng để nói hành động vừa mới diễn ra hoặc chỉ toàn làm một việc gì.",
    "examples": [
      {
        "jp": "先月《せんげつ》 日本《にほん》へ 来《き》た ばかりです。",
        "vi": "Tôi chỉ mới sang Nhật hồi tháng trước thôi."
      },
      {
        "jp": "毎日《まいにち》 ラーメンばかり 食《た》べています。",
        "vi": "Ngày nào tôi cũng toàn ăn mì ramen."
      }
    ],
    "dialogueJp": "先月《せんげつ》 日本《にほん》へ 来《き》た ばかりです。",
    "dialogueVi": "Tôi chỉ mới sang Nhật hồi tháng trước thôi.",
    "priority": 1
  },
  {
    "id": "l16-g-25",
    "title": "〜だけ",
    "formula": "N / V-る + だけ",
    "useVi": "Dùng để giới hạn phạm vi ở đúng một đối tượng hoặc mức độ ('chỉ').",
    "examples": [
      {
        "jp": "現金《げんきん》が 五百円《ごひゃくえん》だけ 残《のこ》っています。",
        "vi": "Tiền mặt chỉ còn lại 500 yên thôi."
      },
      {
        "jp": "名前《なまえ》を 書《か》く だけで 申請《しんせい》できます。",
        "vi": "Chỉ cần viết tên thôi là có thể nộp đơn."
      }
    ],
    "dialogueJp": "現金《げんきん》が 五百円《ごひゃくえん》だけ 残《のこ》っています。",
    "dialogueVi": "Tiền mặt chỉ còn lại 500 yên thôi.",
    "priority": 1
  },
  {
    "id": "l16-g-26",
    "title": "〜しか",
    "formula": "N / Số lượng + しか + Phủ định",
    "useVi": "Dùng để nhấn mạnh số lượng quá ít ỏi ('chỉ có ~ thôi', luôn đi với phủ định).",
    "examples": [
      {
        "jp": "財布《さいふ》に 千円《せんえん》しか ありません。",
        "vi": "Trong ví chỉ còn vỏn vẹn 1000 yên thôi."
      },
      {
        "jp": "まだ ひらがなしか 読《よ》めません。",
        "vi": "Tôi mới chỉ đọc được chữ Hiragana thôi."
      }
    ],
    "dialogueJp": "財布《さいふ》に 千円《せんえん》しか ありません。",
    "dialogueVi": "Trong ví chỉ còn vỏn vẹn 1000 yên thôi.",
    "priority": 1
  },
  {
    "id": "l16-g-9",
    "title": "〜みたいな",
    "formula": "N + みたいな + N / みたいだ",
    "useVi": "Dùng trong giao tiếp thay cho ような để ví von ('giống như là').",
    "examples": [
      {
        "jp": "あの 店員《てんいん》さんは 先生《せんせい》みたいに 優《やさ》しいです。",
        "vi": "Anh nhân viên kia hiền như thầy giáo vậy."
      },
      {
        "jp": "春《はる》みたいに 暖《あたた》かい 日《ひ》ですね。",
        "vi": "Hôm nay ấm như mùa xuân nhỉ."
      }
    ],
    "dialogueJp": "あの 店員《てんいん》さんは 先生《せんせい》みたいに 優《やさ》しいです。",
    "dialogueVi": "Anh nhân viên kia hiền như thầy giáo vậy.",
    "priority": 2
  },
  {
    "id": "l16-g-10",
    "title": "〜っぽい",
    "formula": "N / V-ます(bỏ ます) / いA(bỏ い) + っぽい",
    "useVi": "Dùng để nhận xét có nét giống, mang hơi hướng hoặc dễ có xu hướng gì.",
    "examples": [
      {
        "jp": "この スープは 少《すこ》し 水《みず》っぽいですね。",
        "vi": "Món súp này hơi nhạt giống nước lã nhỉ."
      },
      {
        "jp": "最近《さいきん》、よく 忘《わす》れっぽくなりました。",
        "vi": "Gần đây tôi hay trở nên đãng trí."
      }
    ],
    "dialogueJp": "この スープは 少《すこ》し 水《みず》っぽいですね。",
    "dialogueVi": "Món súp này hơi nhạt giống nước lã nhỉ.",
    "priority": 2
  },
  {
    "id": "l16-g-13",
    "title": "〜向け",
    "formula": "N + 向け《むけ》",
    "useVi": "Dùng để chỉ đối tượng mà sản phẩm hay tài liệu được thiết kế nhắm tới ('dành cho').",
    "examples": [
      {
        "jp": "これは 留学生《りゅうがくせい》向《む》けの 案内《あんない》パンフレットです。",
        "vi": "Đây là tờ rơi hướng dẫn dành cho du học sinh."
      },
      {
        "jp": "一人暮《ひとりぐ》らし向《む》けの 便利《べんり》な 冷蔵庫《れいぞうこ》を 買《か》いました。",
        "vi": "Tôi đã mua chiếc tủ lạnh tiện cho người sống một mình."
      }
    ],
    "dialogueJp": "これは 留学生《りゅうがくせい》向《む》けの 案内《あんない》パンフレットです。",
    "dialogueVi": "Đây là tờ rơi hướng dẫn dành cho du học sinh.",
    "priority": 2
  },
  {
    "id": "l16-g-14",
    "title": "〜用",
    "formula": "N + 用《よう》",
    "useVi": "Dùng để chỉ mục đích sử dụng chuyên biệt của đồ vật ('dùng cho ~').",
    "examples": [
      {
        "jp": "これは 仕事《しごと》用《よう》の カバンです。",
        "vi": "Đây là chiếc cặp dùng để đi làm."
      },
      {
        "jp": "海外《かいがい》旅行《りょこう》用《よう》の 保険《ほけん》に 入《はい》りました。",
        "vi": "Tôi đã mua bảo hiểm dùng cho du lịch nước ngoài."
      }
    ],
    "dialogueJp": "これは 仕事《しごと》用《よう》の カバンです。",
    "dialogueVi": "Đây là chiếc cặp dùng để đi làm.",
    "priority": 2
  },
  {
    "id": "l16-g-15",
    "title": "〜中",
    "formula": "N + 中《ちゅう》 / じゅう",
    "useVi": "Dùng để chỉ đang trong quá trình diễn ra việc gì (~ちゅう) hoặc khắp/suốt (~じゅう).",
    "examples": [
      {
        "jp": "ただいま セール中《ちゅう》ですから 安《やす》いですよ。",
        "vi": "Hiện đang trong đợt giảm giá nên rẻ lắm đấy."
      },
      {
        "jp": "一日中《いちにちじゅう》 家《いえ》で 試験《しけん》の 準備《じゅんび》を しました。",
        "vi": "Tôi đã ôn thi ở nhà suốt cả ngày."
      }
    ],
    "dialogueJp": "ただいま セール中《ちゅう》ですから 安《やす》いですよ。",
    "dialogueVi": "Hiện đang trong đợt giảm giá nên rẻ lắm đấy.",
    "priority": 2
  },
  {
    "id": "l16-g-18",
    "title": "〜前",
    "formula": "V-る / N の + 前《まえ》に",
    "useVi": "Dùng để chỉ thứ tự thời gian hoặc vị trí phía trước.",
    "examples": [
      {
        "jp": "手続き《てつづき》の 前《まえ》に 必要《ひつよう》 書類《しょるい》を 確認《かくにん》します。",
        "vi": "Trước khi làm thủ tục tôi kiểm tra giấy tờ cần thiết."
      },
      {
        "jp": "出《で》かける 前《まえ》に 鍵《かぎ》を 確認《かくにん》してください。",
        "vi": "Trước khi ra ngoài hãy kiểm tra chìa khóa."
      }
    ],
    "dialogueJp": "手続き《てつづき》の 前《まえ》に 必要《ひつよう》 書類《しょるい》を 確認《かくにん》します。",
    "dialogueVi": "Trước khi làm thủ tục tôi kiểm tra giấy tờ cần thiết.",
    "priority": 2
  },
  {
    "id": "l16-g-19",
    "title": "〜後",
    "formula": "V-た / N の + 後《あと》で / N + 後《ご》",
    "useVi": "Dùng để chỉ thời điểm sau khi sự việc kết thúc.",
    "examples": [
      {
        "jp": "試験《しけん》の 後《あと》で みんなと 食事《しょくじ》します。",
        "vi": "Sau kỳ thi mọi người cùng đi ăn."
      },
      {
        "jp": "一週間《いっしゅうかん》後《ご》に 新《あたら》しい カードが 届《とど》きます。",
        "vi": "Sau một tuần thẻ mới sẽ được gửi tới."
      }
    ],
    "dialogueJp": "試験《しけん》の 後《あと》で みんなと 食事《しょくじ》します。",
    "dialogueVi": "Sau kỳ thi mọi người cùng đi ăn.",
    "priority": 2
  },
  {
    "id": "l16-g-20",
    "title": "〜間",
    "formula": "V-ている / N の + 間《あいだ》",
    "useVi": "Dùng để chỉ suốt khoảng thời gian liên tục một việc gì diễn ra.",
    "examples": [
      {
        "jp": "夏休《なつやす》みの 間《あいだ》、コンビニで アルバイトを します。",
        "vi": "Trong suốt kỳ nghỉ hè tôi làm thêm ở konbini."
      },
      {
        "jp": "留守《るす》の 間《あいだ》、大家《おおや》さんに 鍵《かぎ》を 預《あず》けました。",
        "vi": "Trong suốt lúc vắng nhà tôi đã gửi chìa khóa cho chủ nhà."
      }
    ],
    "dialogueJp": "夏休《なつやす》みの 間《あいだ》、コンビニで アルバイトを します。",
    "dialogueVi": "Trong suốt kỳ nghỉ hè tôi làm thêm ở konbini.",
    "priority": 2
  },
  {
    "id": "l16-g-28",
    "title": "〜くらい",
    "formula": "Số lượng / Mức độ + くらい・ぐらい",
    "useVi": "Dùng để ước lượng khoảng chừng hoặc mức độ tối thiểu của sự việc.",
    "examples": [
      {
        "jp": "毎日《まいにち》 一時間《いちじかん》くらい 日本語《にほんご》を 復習《ふくしゅう》します。",
        "vi": "Mỗi ngày tôi ôn tiếng Nhật khoảng 1 tiếng."
      },
      {
        "jp": "自分《じぶん》の 名前《なまえ》くらい 漢字《かんじ》で 書《か》けます。",
        "vi": "Ít nhất cỡ tên của mình thì tôi viết được bằng Kanji."
      }
    ],
    "dialogueJp": "毎日《まいにち》 一時間《いちじかん》くらい 日本語《にほんご》を 復習《ふくしゅう》します。",
    "dialogueVi": "Mỗi ngày tôi ôn tiếng Nhật khoảng 1 tiếng.",
    "priority": 2
  },
  {
    "id": "l16-g-29",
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
    "priority": 2
  },
  {
    "id": "l16-g-11",
    "title": "〜がち",
    "formula": "N / V-ます (bỏ ます) + がち",
    "useVi": "Dùng để diễn tả khuynh hướng xấu hay lặp đi lặp lại ('hay bị ~').",
    "examples": [
      {
        "jp": "冬《ふゆ》は 風邪《かぜ》を ひきがちですから 気《き》をつけましょう。",
        "vi": "Mùa đông hay dễ bị cảm nên hãy cẩn thận nhé."
      },
      {
        "jp": "忙《いそが》しいと 朝《あさ》ご飯《はん》を 抜《ぬ》きがちです。",
        "vi": "Hễ bận là tôi hay bỏ bữa sáng."
      }
    ],
    "dialogueJp": "冬《ふゆ》は 風邪《かぜ》を ひきがちですから 気《き》をつけましょう。",
    "dialogueVi": "Mùa đông hay dễ bị cảm nên hãy cẩn thận nhé.",
    "priority": 3
  },
  {
    "id": "l16-g-12",
    "title": "〜気味",
    "formula": "N / V-ます (bỏ ます) + 気味《ぎみ》",
    "useVi": "Dùng để diễn tả cảm giác hơi có triệu chứng nhẹ nào đó ('hơi có vẻ ~').",
    "examples": [
      {
        "jp": "昨日《きのう》から 少《すこ》し 風邪《かぜ》気味《ぎみ》です。",
        "vi": "Từ hôm qua tôi hơi có triệu chứng cảm nhẹ."
      },
      {
        "jp": "最近《さいきん》、電車《でんしゃ》が 遅《おく》れ気味《ぎみ》ですね。",
        "vi": "Gần đây tàu hơi hay có xu hướng trễ nhỉ."
      }
    ],
    "dialogueJp": "昨日《きのう》から 少《すこ》し 風邪《かぜ》気味《ぎみ》です。",
    "dialogueVi": "Từ hôm qua tôi hơi có triệu chứng cảm nhẹ.",
    "priority": 3
  },
  {
    "id": "l16-g-16",
    "title": "〜内",
    "formula": "N / Khoảng thời gian + 内《ない》",
    "useVi": "Dùng để chỉ phạm vi bên trong không gian hoặc thời hạn cho phép.",
    "examples": [
      {
        "jp": "二日《ふつか》以内《いない》に 連絡《れんらく》します。",
        "vi": "Tôi sẽ liên lạc lại trong vòng 2 ngày."
      },
      {
        "jp": "病院《びょういん》の 構内《こうない》は 全面《ぜんめん》 禁煙《きんえん》です。",
        "vi": "Trong khuôn viên bệnh viện cấm hút thuốc toàn bộ."
      }
    ],
    "dialogueJp": "二日《ふつか》以内《いない》に 連絡《れんらく》します。",
    "dialogueVi": "Tôi sẽ liên lạc lại trong vòng 2 ngày.",
    "priority": 3
  },
  {
    "id": "l16-g-17",
    "title": "〜外",
    "formula": "N + 外《がい》",
    "useVi": "Dùng để chỉ phạm vi bên ngoài không gian hoặc ngoại lệ.",
    "examples": [
      {
        "jp": "営業時間《えいぎょうじかん》外《がい》は 窓口《まどぐち》が 閉《し》まっています。",
        "vi": "Ngoài giờ làm việc thì quầy giao dịch đóng cửa."
      },
      {
        "jp": "予定《よてい》外《がい》の 出費《しゅっぴ》が 増《ふ》えました。",
        "vi": "Chi tiêu ngoài dự kiến tăng lên."
      }
    ],
    "dialogueJp": "営業時間《えいぎょうじかん》外《がい》は 窓口《まどぐち》が 閉《し》まっています。",
    "dialogueVi": "Ngoài giờ làm việc thì quầy giao dịch đóng cửa.",
    "priority": 3
  },
  {
    "id": "l16-g-27",
    "title": "〜ほど",
    "formula": "N / V-る + ほど",
    "useVi": "Dùng để diễn tả mức độ cao tương đương ('đến mức ~') hoặc so sánh kém hơn.",
    "examples": [
      {
        "jp": "歩《ある》けない ほど 足《あし》が 痛《いた》いです。",
        "vi": "Chân đau đến mức không đi bộ nổi."
      },
      {
        "jp": "今年《ことし》は 去年《きょねん》ほど 寒《さむ》くないです。",
        "vi": "Năm nay không lạnh bằng năm ngoái."
      }
    ],
    "dialogueJp": "歩《ある》けない ほど 足《あし》が 痛《いた》いです。",
    "dialogueVi": "Chân đau đến mức không đi bộ nổi.",
    "priority": 3
  },
  {
    "id": "l16-g-30",
    "title": "〜など",
    "formula": "N₁ や N₂ など",
    "useVi": "Dùng để kết thúc một chuỗi liệt kê mang tính ví dụ ('v.v. / chẳng hạn như').",
    "examples": [
      {
        "jp": "かばんに 保険証《ほけんしょう》や 印鑑《いんかん》などを 入《い》れます。",
        "vi": "Cho thẻ bảo hiểm, con dấu v.v. vào trong cặp."
      },
      {
        "jp": "料理《りょうり》や 掃除《そうじ》など 覚《おぼ》えることが 多《おお》いです。",
        "vi": "Nào là nấu ăn, dọn dẹp... có nhiều thứ phải nhớ."
      }
    ],
    "dialogueJp": "かばんに 保険証《ほけんしょう》や 印鑑《いんかん》などを 入《い》れます。",
    "dialogueVi": "Cho thẻ bảo hiểm, con dấu v.v. vào trong cặp.",
    "priority": 3
  },
  {
    "id": "l16-g-31",
    "title": "〜なんか",
    "formula": "N + なんか",
    "useVi": "Dùng trong hội thoại thân mật tương tự など hoặc tỏ ý coi nhẹ/ví dụ.",
    "examples": [
      {
        "jp": "テストの 後《あと》で 映画《えいが》なんか 見《み》に行《い》かない？",
        "vi": "Thi xong đi xem phim hay gì đó không?"
      },
      {
        "jp": "急《いそ》いでいる ときは おにぎりなんかが 便利《べんり》です。",
        "vi": "Lúc vội thì mấy món như cơm nắm rất tiện."
      }
    ],
    "dialogueJp": "テストの 後《あと》で 映画《えいが》なんか 見《み》に行《い》かない？",
    "dialogueVi": "Thi xong đi xem phim hay gì đó không?",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["te-forms-aux"]!,
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
    COMPARISON_TABLES["omou-iu"]!,
    COMPARISON_TABLES["conjecture-hearsay"]!,
    COMPARISON_TABLES["dake-shika-bakari-tokoro"]!,
    COMPARISON_TABLES["tekara-atode-maeni"]!,
    COMPARISON_TABLES["kara-made-madeni"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Tổng hợp đời sống hằng ngày: Trường học · Konbini · Đi lại · Nhà ở · Ăn uống",
  "paragraphs": [
    "私《わたし》は 日本語学校《にほんごがっこう》の 留学生《りゅうがくせい》です。駅《えき》の 近《ちか》くの アパートに 住《す》んでいて、家賃《やちん》は 管理費《かんりひ》 込《こ》みで 五万五千円《ごまんごせんえん》です。朝《あさ》 起《お》きたら、部屋《へや》を 掃除《そうじ》したり ゴミを 分別《ぶんべつ》したり してから 出《で》かけます。",
    "学校《がっこう》までは 電車《でんしゃ》で 二十分《にじゅっぷん》ぐらい かかりますが、途中《とちゅう》で 一回《いっかい》 乗《の》り換《か》えなきゃ いけません。遅刻《ちこく》しない ように、いつも 十分《じゅっぷん》 早《はや》く 家《いえ》を 出《で》ます。授業《じゅぎょう》の 前《まえ》に コンビニに 寄《よ》って、おにぎりと 温かい《あたたかい》 お茶《ちゃ》を 買《か》っておきます。レジで「袋《ふくろ》は 要《い》りません、カードで 払《はら》います」と 言《い》う のにも 慣《な》れました。",
    "昼《ひる》休《やす》みは 友達《ともだち》と 学校《がっこう》の 食堂《しょくどう》で 食事《しょくじ》を します。昨日《きのう》は 辛《から》すぎない カレーを 注文《ちゅうもん》しました。放課後《ほうかご》は 図書館《としょかん》で その 日《ひ》の 文法《ぶんぽう》を 復習《ふくしゅう》しといてから 帰《かえ》ります。忙《いそが》しい 毎日《まいにち》ですが、もう 日本《にほん》の 生活《せいかつ》に すっかり 慣《な》れちゃいました。"
  ],
  "questions": [
    {
      "q": "リンさんの 家賃《やちん》は 管理費《かんりひ》 込《こ》みで いくらですか。",
      "options": [
        "五万円《ごまんえん》",
        "五万五千円《ごまんごせんえん》",
        "六万円《ろくまんえん》",
        "四万五千円《よんまんごせんえん》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 家賃は管理費込みで五万五千円です."
    },
    {
      "q": "リンさんは 遅刻《ちこく》しない ように 何《なに》を していますか。",
      "options": [
        "タクシーに 乗《の》る",
        "いつも 十分《じゅっぷん》 早《はや》く 家《いえ》を 出《で》る",
        "学校の 隣《となり》に 引《ひ》っ越《こ》す",
        "電車《でんしゃ》を 乗《の》り換《か》えない"
      ],
      "answer": 1,
      "explain": "Đoạn 2: いつも十分早く家を出ます."
    },
    {
      "q": "コンビニの レジで リンさんは どうやって 払《はら》いますか。",
      "options": [
        "現金《げんきん》だけで 払《はら》う",
        "カードで 払《はら》って 袋《ふくろ》は もらわない",
        "ポイントだけで 払《はら》う",
        "袋《ふくろ》を 二枚《にまい》 買《か》う"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 袋は要りません、カードで払います."
    },
    {
      "q": "「復習《ふくしゅう》しといてから」の 「〜とく」は どんな 意味《いみ》ですか。",
      "options": [
        "復習《ふくしゅう》を 忘《わす》れる",
        "前《まえ》もって 復習《ふくしゅう》して おく",
        "復習《ふくしゅう》しないで 帰《かえ》る",
        "復習《ふくしゅう》しすぎる"
      ],
      "answer": 1,
      "explain": "〜とく là dạng rút gọn của 〜ておく (làm sẵn trước)."
    }
  ]
},
  readings: [
  {
    "title": "Tổng hợp đời sống hằng ngày: Trường học · Konbini · Đi lại · Nhà ở · Ăn uống",
    "paragraphs": [
      "私《わたし》は 日本語学校《にほんごがっこう》の 留学生《りゅうがくせい》です。駅《えき》の 近《ちか》くの アパートに 住《す》んでいて、家賃《やちん》は 管理費《かんりひ》 込《こ》みで 五万五千円《ごまんごせんえん》です。朝《あさ》 起《お》きたら、部屋《へや》を 掃除《そうじ》したり ゴミを 分別《ぶんべつ》したり してから 出《で》かけます。",
      "学校《がっこう》までは 電車《でんしゃ》で 二十分《にじゅっぷん》ぐらい かかりますが、途中《とちゅう》で 一回《いっかい》 乗《の》り換《か》えなきゃ いけません。遅刻《ちこく》しない ように、いつも 十分《じゅっぷん》 早《はや》く 家《いえ》を 出《で》ます。授業《じゅぎょう》の 前《まえ》に コンビニに 寄《よ》って、おにぎりと 温かい《あたたかい》 お茶《ちゃ》を 買《か》っておきます。レジで「袋《ふくろ》は 要《い》りません、カードで 払《はら》います」と 言《い》う のにも 慣《な》れました。",
      "昼《ひる》休《やす》みは 友達《ともだち》と 学校《がっこう》の 食堂《しょくどう》で 食事《しょくじ》を します。昨日《きのう》は 辛《から》すぎない カレーを 注文《ちゅうもん》しました。放課後《ほうかご》は 図書館《としょかん》で その 日《ひ》の 文法《ぶんぽう》を 復習《ふくしゅう》しといてから 帰《かえ》ります。忙《いそが》しい 毎日《まいにち》ですが、もう 日本《にほん》の 生活《せいかつ》に すっかり 慣《な》れちゃいました。"
    ],
    "questions": [
      {
        "q": "リンさんの 家賃《やちん》は 管理費《かんりひ》 込《こ》みで いくらですか。",
        "options": [
          "五万円《ごまんえん》",
          "五万五千円《ごまんごせんえん》",
          "六万円《ろくまんえん》",
          "四万五千円《よんまんごせんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 家賃は管理費込みで五万五千円です."
      },
      {
        "q": "リンさんは 遅刻《ちこく》しない ように 何《なに》を していますか。",
        "options": [
          "タクシーに 乗《の》る",
          "いつも 十分《じゅっぷん》 早《はや》く 家《いえ》を 出《で》る",
          "学校の 隣《となり》に 引《ひ》っ越《こ》す",
          "電車《でんしゃ》を 乗《の》り換《か》えない"
        ],
        "answer": 1,
        "explain": "Đoạn 2: いつも十分早く家を出ます."
      },
      {
        "q": "コンビニの レジで リンさんは どうやって 払《はら》いますか。",
        "options": [
          "現金《げんきん》だけで 払《はら》う",
          "カードで 払《はら》って 袋《ふくろ》は もらわない",
          "ポイントだけで 払《はら》う",
          "袋《ふくろ》を 二枚《にまい》 買《か》う"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 袋は要りません、カードで払います."
      },
      {
        "q": "「復習《ふくしゅう》しといてから」の 「〜とく」は どんな 意味《いみ》ですか。",
        "options": [
          "復習《ふくしゅう》を 忘《わす》れる",
          "前《まえ》もって 復習《ふくしゅう》して おく",
          "復習《ふくしゅう》しないで 帰《かえ》る",
          "復習《ふくしゅう》しすぎる"
        ],
        "answer": 1,
        "explain": "〜とく là dạng rút gọn của 〜ておく (làm sẵn trước)."
      }
    ]
  },
  {
    "title": "Tổng hợp dịch vụ & công việc: Mua sắm · Bệnh viện · Thủ tục · Làm thêm · Ngân hàng",
    "paragraphs": [
      "先月《せんげつ》、アルバイト先《さき》の 店長《てんちょう》に 「銀行《ぎんこう》 口座《こうざ》を 作《つく》って ください」と 言《い》われました。さっそく 在留《ざいりゅう》カードと 印鑑《いんかん》を 持《も》って 銀行《ぎんこう》へ 行《い》き、申込書《もうしこみしょ》に 記入《きにゅう》して 通帳《つうちょう》を もらいました。ついでに 市役所《しやくしょ》へ 寄《よ》って 住所《じゅうしょ》の 確認《かくにん》も 済《す》ませました。",
      "初《はじ》めての 給料日《きゅうりょうび》に 振込《ふりこみ》を 確認《かくにん》して、デパートへ 冬《ふゆ》用《よう》の コートを 買《か》いに 行《い》きました。軽《かる》くて 丈夫《じょうぶ》な コートを 試着《しちゃく》してみたら ぴったりだった ので すぐ 決《き》めました。店員《てんいん》さんに 「一週間《いっしゅうかん》 以内《いない》なら レシートを 見《み》せて 交換《こうかん》できますよ」と 教《おし》えてもらいました。",
      "ところが、先週《せんしゅう》の 寒《さむ》い 日《ひ》に 喉《のど》が 痛《いた》くなって 少《すこ》し 風邪《かぜ》気味《ぎみ》に なってしまいました。すぐ 病院《びょういん》を 予約《よやく》して 保険証《ほけんしょう》を 出《だ》し、お医者《いしゃ》さんに 症状《しょうじょう》を 説明《せつめい》しました。バイト先《さき》にも 「熱《ねつ》が 出《で》て 休《やす》みたいんです」と 早《はや》めに 連絡《れんらく》したので、安心《あんしん》して 休養《きゅうよう》できました。"
    ],
    "questions": [
      {
        "q": "リンさんは 銀行《ぎんこう》へ 行《い》った ついでに どこへ 寄《よ》りましたか。",
        "options": [
          "郵便局《ゆうびんきょく》",
          "市役所《しやくしょ》",
          "図書館《としょかん》",
          "病院《びょういん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: ついでに市役所へ寄って住所の確認も済ませました."
      },
      {
        "q": "コートを 買《か》った とき、交換《こうかん》できる 期限《きげん》は いつまでですか。",
        "options": [
          "三日《みっか》 以内《いない》",
          "一週間《いっしゅうかん》 以内《いない》",
          "一か月《いっかげつ》 以内《いない》",
          "当日《とうじつ》だけ"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 一週間以内ならレシートを見せて交換できます."
      },
      {
        "q": "「風邪《かぜ》気味《ぎみ》」とは どんな 状態《じょうたい》ですか。",
        "options": [
          "とても 重《おも》い 病気《びょうき》で 入院《にゅういん》した",
          "もう すっかり 治《なお》った",
          "少《すこ》し 風邪《かぜ》の ような 症状《しょうじょう》が ある",
          "けがを して 歩《ある》けない"
        ],
        "answer": 2,
        "explain": "〜気味 diễn tả cảm giác hơi có triệu chứng nhẹ của điều gì."
      },
      {
        "q": "アルバイトを 休《やす》む とき、リンさんは どう しましたか。",
        "options": [
          "連絡《れんらく》しないで 休《やす》んだ",
          "店長《てんちょう》に 早《はや》めに 連絡《れんらく》した",
          "友達《ともだち》に 秘密《ひみつ》にした",
          "薬《くすり》を 飲《の》まずに 働《はたら》いた"
        ],
        "answer": 1,
        "explain": "Đoạn 3: バイト先にも早めに連絡しました."
      }
    ]
  },
  {
    "title": "Tổng hợp trải nghiệm & tương lai: Du lịch · Thời tiết · Quy định · Mô tả · Kế hoạch",
    "paragraphs": [
      "この 前《まえ》、よく 晴《は》れた 週末《しゅうまつ》に クラスメイトの 山田《やまだ》さんと 京都《きょうと》へ 旅行《りょこう》に 行《い》きました。山田《やまだ》さんは 背《せ》が 高《たか》くて 真面目《まじめ》で、話《はな》し方《かた》が 先生《せんせい》みたいに 丁寧《ていねい》な 人《ひと》です。天気予報《てんきよほう》の とおり 暖《あたた》かくて、お寺《てら》の 桜《さくら》が ちょうど 見《み》ごろでした。",
      "美術館《びじゅつかん》の 中《なか》は 写真撮影《しゃしんさつえい》 禁止《きんし》でしたから、ルールを 守《まも》って カメラは カバンに しまっておきました。夕方《ゆうがた》になって 風《かぜ》が 強《つよ》くなり、雨《あめ》が 降《ふ》りそうに なったので 予定《よてい》を 少《すこ》し 変更《へんこう》して 早《はや》めに 旅館《りょかん》へ 戻《もど》りました。その かいあって 濡《ぬ》れずに 済《す》みました。",
      "来年《らいねん》の 三月《さんがつ》に 学校《がっこう》を 卒業《そつぎょう》したら、私《わたし》は 日本《にほん》の 会社《かいしゃ》で 働《はたら》いて いろいろ 経験《けいけん》を 積《つ》む つもりです。日本《にほん》に いる 間《あいだ》に もっと 会話《かいわ》を 練習《れんしゅう》しなきゃ と 思《おも》います。努力《どりょく》すれば、きっと 将来《しょうらい》の 夢《ゆめ》が かなう はずです。"
    ],
    "questions": [
      {
        "q": "山田《やまだ》さんは どんな 人《ひと》ですか。",
        "options": [
          "背《せ》が 低《ひく》くて うるさい",
          "背《せ》が 高《たか》くて 真面目《まじめ》で 丁寧《ていねい》",
          "カメラを 持《も》っていない",
          "京都《きょうと》が 嫌《きら》いだ"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 背が高くて真面目で、話し方が丁寧な人です."
      },
      {
        "q": "美術館《びじゅつかん》の 中《なか》で リンさんは どう しましたか。",
        "options": [
          "写真《しゃしん》を たくさん 撮《と》った",
          "規則《きそく》を 守《まも》って カメラを しまった",
          "館内《かんない》で 走《はし》った",
          "傘《かさ》を 忘《わす》れた"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 写真撮影禁止ですから、ルールを守ってカメラはカバンにしまっておきました."
      },
      {
        "q": "どうして 早《はや》めに 旅館《りょかん》へ 戻《もど》りましたか。",
        "options": [
          "お腹《なか》が すいたから",
          "雨《あめ》が 降《ふ》りそうに なったから",
          "桜《さくら》が まだ 咲《さ》かなかったから",
          "電車《でんしゃ》が 止《と》まったから"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 風が強くなり、雨が降りそうになったので予定を変更しました."
      },
      {
        "q": "卒業後《そつぎょうご》の リンさんの 計画《けいかく》は どれですか。",
        "options": [
          "すぐ 帰国《きこく》して 休《やす》む",
          "日本《にほん》の 会社《かいしゃ》で 働《はたら》いて 経験《けいけん》を 積《つ》む",
          "京都《きょうと》の 旅館《りょかん》に 引《ひ》っ越《こ》す",
          "もう 日本語《にほんご》を 勉強《べんきょう》しない"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 日本の会社で働いて経験を積むつもりです."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Tổng ôn · Bài 1",
    "q": "「質問《しつもん》が ある とき、先生《せんせい》 ＿＿ 聞《き》きます。」điền trợ từ nào?",
    "options": [
      "に",
      "を",
      "へ",
      "で"
    ],
    "answer": 0,
    "explain": "Hỏi ai đó dùng trợ từ に: 先生に聞きます.",
    "lessonRef": "Bài 1 · Trường học"
  },
  {
    "type": "Tổng ôn · Bài 2",
    "q": "Nhân viên konbini hỏi「袋《ふくろ》は ご利用《りよう》ですか」là hỏi gì?",
    "options": [
      "Có hâm nóng không?",
      "Có dùng túi không?",
      "Có thẻ tích điểm không?",
      "Trả bằng thẻ à?"
    ],
    "answer": 1,
    "explain": "袋はご利用ですか = Quý khách có dùng túi không ạ?",
    "lessonRef": "Bài 2 · Konbini"
  },
  {
    "type": "Tổng ôn · Bài 3",
    "q": "「渋谷駅《しぶやえき》 ＿＿ 山手線《やまのてせん》 ＿＿ 乗《の》り換《か》えます。」điền cặp nào?",
    "options": [
      "で / に",
      "に / を",
      "を / で",
      "へ / に"
    ],
    "answer": 0,
    "explain": "Chuyển tuyến ở ga dùng で, lên tuyến mới dùng に.",
    "lessonRef": "Bài 3 · Đi lại"
  },
  {
    "type": "Tổng ôn · Bài 4",
    "q": "Muốn nói phòng này rất dễ sống, chọn dạng đúng:",
    "options": [
      "住《す》みやすいです",
      "住《す》むやすいです",
      "住《す》んでやすいです",
      "住《す》みにくいです"
    ],
    "answer": 0,
    "explain": "V-ます (bỏ ます) + やすい = dễ làm gì.",
    "lessonRef": "Bài 4 · Nhà ở"
  },
  {
    "type": "Tổng ôn · Bài 5",
    "q": "「私《わたし》は 天《てん》ぷら 定食《ていしょく》 ＿＿＿。」khi chọn món tại quán:",
    "options": [
      "に します",
      "が います",
      "を します",
      "に あります"
    ],
    "answer": 0,
    "explain": "[Danh từ] にします dùng khi chọn món.",
    "lessonRef": "Bài 5 · Ăn uống"
  },
  {
    "type": "Tổng ôn · Bài 6",
    "q": "「この 靴《くつ》は 軽《かる》くて 歩《ある》き ＿＿＿ です。」(dễ đi)",
    "options": [
      "やすい",
      "すぎる",
      "たい",
      "らしい"
    ],
    "answer": 0,
    "explain": "歩きやすい = dễ đi lại.",
    "lessonRef": "Bài 6 · Mua sắm"
  },
  {
    "type": "Tổng ôn · Bài 7",
    "q": "Bị sốt không nên tắm bồn, câu nào khuyên đúng?",
    "options": [
      "お風呂《ふろ》に 入《はい》らないほうがいいです",
      "お風呂《ふろ》に 入《はい》ったほうがいいです",
      "お風呂《ふろ》に 入《はい》らなければなりません",
      "お風呂《ふろ》に 入《はい》ってもいいです"
    ],
    "answer": 0,
    "explain": "V-ないほうがいいです = khuyên không nên làm.",
    "lessonRef": "Bài 7 · Bệnh viện"
  },
  {
    "type": "Tổng ôn · Bài 8",
    "q": "Phiếu báo phát hàng thất bại khi vắng nhà ở Nhật gọi là gì?",
    "options": [
      "不在票《ふざいひょう》",
      "住民票《じゅうみんひょう》",
      "在留《ざいりゅう》カード",
      "領収書《りょうしゅうしょ》"
    ],
    "answer": 0,
    "explain": "不在票 (ふざいひょう) = phiếu báo vắng.",
    "lessonRef": "Bài 8 · Thủ tục & Bưu điện"
  },
  {
    "type": "Tổng ôn · Bài 9",
    "q": "「遅刻《ちこく》しない ＿＿＿ 早《はや》く 家《いえ》を 出《で》ます。」điền từ nối nào?",
    "options": [
      "ように",
      "ために",
      "はず",
      "ところ"
    ],
    "answer": 0,
    "explain": "V-ない + ように = để tránh không xảy ra điều gì.",
    "lessonRef": "Bài 9 · Việc làm thêm"
  },
  {
    "type": "Tổng ôn · Bài 10",
    "q": "Động từ「振《ふ》り込《こ》む」tại cây ATM có nghĩa là gì?",
    "options": [
      "Rút tiền mặt",
      "Chuyển khoản",
      "Đóng tài khoản",
      "Đổi ngoại tệ"
    ],
    "answer": 1,
    "explain": "振り込む = chuyển khoản; 引き出す = rút tiền.",
    "lessonRef": "Bài 10 · Ngân hàng"
  },
  {
    "type": "Tổng ôn · Bài 11",
    "q": "「新幹線《しんかんせん》の チケットを 買《か》って ＿＿＿。」(mua sẵn trước chuyến đi)",
    "options": [
      "おきます",
      "しまいます",
      "みます",
      "きます"
    ],
    "answer": 0,
    "explain": "V-ておきます = làm chuẩn bị sẵn từ trước.",
    "lessonRef": "Bài 11 · Du lịch"
  },
  {
    "type": "Tổng ôn · Bài 12",
    "q": "Nhìn mây đen nói trời sắp mưa dùng mẫu nào?",
    "options": [
      "雨《あめ》が 降《ふ》りそうです",
      "雨《あめ》が 降《ふ》るそうです",
      "雨《あめ》が 降《ふ》ったばかりです",
      "雨《あめ》が 降《ふ》らないようです"
    ],
    "answer": 0,
    "explain": "V-ます + そうです = trông có vẻ sắp xảy ra.",
    "lessonRef": "Bài 12 · Thời tiết"
  },
  {
    "type": "Tổng ôn · Bài 13",
    "q": "Biển báo「立入禁止《たちいりきんし》」có nghĩa là gì?",
    "options": [
      "Không được chụp ảnh",
      "Không được bước vào",
      "Không được hút thuốc",
      "Không được đỗ xe"
    ],
    "answer": 1,
    "explain": "立入禁止 = Cấm vào khu vực.",
    "lessonRef": "Bài 13 · Quy định"
  },
  {
    "type": "Tổng ôn · Bài 14",
    "q": "「京都《きょうと》は 東京《とうきょう》 ＿＿ にぎやかじゃありません。」(không bằng)",
    "options": [
      "ほど",
      "より",
      "しか",
      "だけ"
    ],
    "answer": 0,
    "explain": "A は B ほど 〜ない = A không ~ bằng B.",
    "lessonRef": "Bài 14 · Mô tả nâng cao"
  },
  {
    "type": "Tổng ôn · Bài 16",
    "q": "Trong văn nói thân mật,「忘《わす》れてしまいました」rút gọn thành gì?",
    "options": [
      "忘《わす》れちゃった",
      "忘《わす》れといた",
      "忘《わす》れなきゃ",
      "忘《わす》れてる"
    ],
    "answer": 0,
    "explain": "〜てしまう → 〜ちゃう (quá khứ: 〜ちゃった).",
    "lessonRef": "Bài 16 · Cầu nối N4+"
  }
],
});
