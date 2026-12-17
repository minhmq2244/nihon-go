import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[14]!;

export const LESSON_15: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Ý kiến, Kế hoạch & Dự định",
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
    "id": "l15-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l15v-iken",
        "jp": "意見",
        "reading": "いけん",
        "vi": "ý kiến",
        "ex": "意見《いけん》を 言《い》います。",
        "exVi": "Tôi nói ý kiến.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-kangae",
        "jp": "考え",
        "reading": "かんがえ",
        "vi": "ý tưởng / suy nghĩ",
        "ex": "私《わたし》の 考え《かんがえ》です。",
        "exVi": "Đó là suy nghĩ của tôi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-理由",
        "jp": "理由",
        "reading": "りゆう",
        "vi": "lý do",
        "ex": "日本《にほん》の 専門学校《せんもんがっこう》へ 進学《しんがく》したい 理由《りゆう》を 面接《めんせつ》で 話《はな》しました。",
        "exVi": "Tôi trình bày lý do muốn học tiếp lên trường chuyên môn ở Nhật trong buổi phỏng vấn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-例",
        "jp": "例",
        "reading": "れい",
        "vi": "ví dụ",
        "ex": "発表《はっぴょう》では 具体《ぐたい》的《てき》な 例《れい》を 一《ひと》つ 挙《あ》げて 自分《じぶん》の 意見《いけん》を 伝《つた》えます。",
        "exVi": "Trong bài thuyết trình tôi nêu một ví dụ cụ thể để làm rõ ý kiến của mình.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-計画",
        "jp": "計画",
        "reading": "けいかく",
        "vi": "kế hoạch",
        "ex": "来年《らいねん》の 試験《しけん》に 合《あ》わせて 1年間《いちねんかん》の 勉強《べんきょう》 計画《けいかく》を 立《た》てました。",
        "exVi": "Tôi lập kế hoạch học trong 1 năm bám sát lịch thi năm sau.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-yotei-on",
        "jp": "予定",
        "reading": "よてい",
        "vi": "dự định / lịch trình (ôn Bài 9)",
        "ex": "予定《よてい》を 立《た》てます。",
        "exVi": "Tôi lập dự định.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-shourai",
        "jp": "将来",
        "reading": "しょうらい",
        "vi": "tương lai (của một người)",
        "ex": "将来《しょうらい》の 夢《ゆめ》が あります。",
        "exVi": "Tôi có ước mơ cho tương lai.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-yume",
        "jp": "夢",
        "reading": "ゆめ",
        "vi": "ước mơ / giấc mơ",
        "ex": "夢《ゆめ》は 日本《にほん》で 働《はたら》くことです。",
        "exVi": "Ước mơ của tôi là làm việc ở Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-mokuhyou",
        "jp": "目標",
        "reading": "もくひょう",
        "vi": "mục tiêu",
        "ex": "目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。",
        "exVi": "Mục tiêu là 120 điểm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-仕事",
        "jp": "仕事",
        "reading": "しごと",
        "vi": "Công việc, nghề nghiệp",
        "ex": "卒業《そつぎょう》したら 日本《にほん》と ベトナムを 結《むす》ぶ 通訳《つうやく》の 仕事《しごと》に 就《つ》きたいです。",
        "exVi": "Tốt nghiệp xong tôi muốn làm công việc phiên dịch kết nối Nhật Bản và Việt Nam.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-benkyou-on",
        "jp": "勉強",
        "reading": "べんきょう",
        "vi": "việc học (ôn Bài 1)",
        "ex": "勉強《べんきょう》を 続《つづ》けます。",
        "exVi": "Tôi tiếp tục việc học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-旅行",
        "jp": "旅行",
        "reading": "りょこう",
        "vi": "Du lịch",
        "ex": "貯金《ちょきん》が たまったら 両親《りょうしん》を 日本《にほん》へ 呼《よ》んで 一緒《いっしょ》に 旅行《りょこう》する つもりです。",
        "exVi": "Để dành đủ tiền tôi dự định đón bố mẹ sang Nhật du lịch cùng nhau.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-引っ越し",
        "jp": "引っ越し",
        "reading": "ひっこし",
        "vi": "việc chuyển nhà",
        "ex": "来週《らいしゅう》の 土曜日《どようび》に 引《ひ》っ越《こ》しをします。",
        "exVi": "Thứ Bảy tuần sau tôi chuyển nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-kekkon",
        "jp": "結婚",
        "reading": "けっこん",
        "vi": "việc kết hôn",
        "ex": "将来《しょうらい》 結婚《けっこん》したいです。",
        "exVi": "Trong tương lai tôi muốn kết hôn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-家族",
        "jp": "家族",
        "reading": "かぞく",
        "vi": "Gia đình",
        "ex": "大事《だいじ》な 進路《しんろ》の 決定《けってい》は まず 国《くに》の 家族《かぞく》と 相談《そうだん》してから 決《き》めます。",
        "exVi": "Quyết định hướng đi quan trọng tôi trao đổi với gia đình ở quê trước rồi mới chốt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-友達",
        "jp": "友達",
        "reading": "ともだち",
        "vi": "Bạn, bạn bè",
        "ex": "同じ《おなじ》 目標《もくひょう》を 持《も》つ 友達《ともだち》と 励《はげ》まし合《あ》いながら 頑張《がんば》っています。",
        "exVi": "Tôi cùng những người bạn có chung mục tiêu động viên nhau cố gắng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-時間",
        "jp": "時間",
        "reading": "じかん",
        "vi": "Thời gian",
        "ex": "締《し》め切《き》りに 間《ま》に合《あ》わせるには もう 少《すこ》し 準備《じゅんび》 時間《じかん》が 必要《ひつよう》です。",
        "exVi": "Để kịp hạn chót thì cần thêm chút thời gian chuẩn bị nữa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-お金",
        "jp": "お金",
        "reading": "おかね",
        "vi": "tiền bạc",
        "ex": "留学《りゅうがく》の ために お金《かね》を 貯《た》めています。",
        "exVi": "Tôi đang tiết kiệm tiền để đi du học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-健康",
        "jp": "健康",
        "reading": "けんこう",
        "vi": "sức khỏe",
        "ex": "仕事《しごと》も 大切《たいせつ》ですが、健康《けんこう》が 一番《いちばん》です。",
        "exVi": "Công việc quan trọng nhưng sức khỏe là số một.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-趣味",
        "jp": "趣味",
        "reading": "しゅみ",
        "vi": "Sở thích",
        "ex": "就職《しゅうしょく》 活動《かつどう》で「趣味《しゅみ》や 特技《とくぎ》」について よく 質問《しつもん》されます。",
        "exVi": "Khi đi xin việc người ta hay hỏi về sở thích và sở trường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-keiken",
        "jp": "経験",
        "reading": "けいけん",
        "vi": "kinh nghiệm / trải nghiệm",
        "ex": "いい 経験《けいけん》に なりました。",
        "exVi": "Đã trở thành trải nghiệm tốt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-shikaku",
        "jp": "資格",
        "reading": "しかく",
        "vi": "bằng cấp / chứng chỉ (điều kiện hành nghề)",
        "ex": "来年《らいねん》の 夏《なつ》までに 日本語《にほんご》能力《のうりょく》試験《しけん》 N3の 資格《しかく》を 取《と》る つもりです。",
        "exVi": "Tôi dự định lấy chứng chỉ JLPT N3 trước mùa hè năm sau.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-試験",
        "jp": "試験",
        "reading": "しけん",
        "vi": "kỳ thi",
        "ex": "十二月《じゅうにがつ》の 日本語《にほんご》の 試験《しけん》を 受《う》けます。",
        "exVi": "Tôi sẽ dự kỳ thi tiếng Nhật vào tháng 12.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-面接",
        "jp": "面接",
        "reading": "めんせつ",
        "vi": "buổi phỏng vấn",
        "ex": "アルバイトや 就職《しゅうしょく》の 面接《めんせつ》の 前《まえ》に 想定《そうてい》 質問《しつもん》を 練習《れんしゅう》しました。",
        "exVi": "Trước buổi phỏng vấn xin việc tôi tập trả lời trước các câu hỏi dự kiến.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-相談",
        "jp": "相談",
        "reading": "そうだん",
        "vi": "trao đổi / tư vấn",
        "ex": "進学《しんがく》すべきか 就職《しゅうしょく》すべきか 担任《たんにん》の 先生《せんせい》に 相談《そうだん》する 予定です。",
        "exVi": "Tôi dự định trao đổi với giáo viên chủ nhiệm xem nên học lên hay đi làm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-質問",
        "jp": "質問",
        "reading": "しつもん",
        "vi": "câu hỏi",
        "ex": "説明会《せつめいかい》の 最後《さいご》に 研修《けんしゅう》 制度《せいど》について 質問《しつもん》しようと 思《おも》います。",
        "exVi": "Cuối buổi giới thiệu công ty tôi định đặt câu hỏi về chế độ đào tạo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-答え",
        "jp": "答え",
        "reading": "こたえ",
        "vi": "câu trả lời / đáp án",
        "ex": "この 問題《もんだい》の 答《こた》えが 分《わ》かりません。",
        "exVi": "Tôi không biết đáp án của câu hỏi này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-問題",
        "jp": "問題",
        "reading": "もんだい",
        "vi": "vấn đề / câu hỏi bài thi",
        "ex": "チームで 新《あたら》しい 問題《もんだい》を 解決《かいけつ》します。",
        "exVi": "Cả nhóm cùng giải quyết vấn đề mới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-解決",
        "jp": "解決",
        "reading": "かいけつ",
        "vi": "sự giải quyết",
        "ex": "話《はな》し合《あ》って 問題《もんだい》の 解決《かいけつ》 方法《ほうほう》を 見《み》つけます。",
        "exVi": "Trao đổi để tìm ra cách giải quyết vấn đề.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-方法",
        "jp": "方法",
        "reading": "ほうほう",
        "vi": "phương pháp / cách thức",
        "ex": "漢字《かんじ》を 早《はや》く 覚《おぼ》える 方法《ほうほう》を 教《おし》えてください。",
        "exVi": "Hãy chỉ cho tôi cách nhớ Kanji nhanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-junbi",
        "jp": "準備",
        "reading": "じゅんび",
        "vi": "sự chuẩn bị",
        "ex": "試験《しけん》の 準備《じゅんび》を します。",
        "exVi": "Tôi chuẩn bị cho kỳ thi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-予約",
        "jp": "予約",
        "reading": "よやく",
        "vi": "việc đặt hẹn (khám)",
        "ex": "キャリアセンターの 個別《こべつ》 相談《そうだん》は 毎週《まいしゅう》 火曜日《かようび》に 予約《よやく》が できます。",
        "exVi": "Lịch tư vấn riêng của trung tâm hướng nghiệp đặt vào thứ Ba hàng tuần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-連絡",
        "jp": "連絡",
        "reading": "れんらく",
        "vi": "liên lạc / thông báo",
        "ex": "合否《ごうひ》の 連絡《れんらく》は 1週間《いっしゅうかん》以内《いない》に メールで 来《く》る はずです。",
        "exVi": "Thông báo kết quả đỗ trượt chắc sẽ gửi qua email trong vòng 1 tuần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-確認",
        "jp": "確認",
        "reading": "かくにん",
        "vi": "xác nhận / kiểm tra",
        "ex": "応募《おうぼ》 書類《しょるい》を 送《おく》る 前《まえ》に 誤字《ごじ》が ないか もう一度《いちど》 確認《かくにん》します。",
        "exVi": "Trước khi gửi hồ sơ ứng tuyển tôi kiểm tra lại một lần nữa xem có lỗi chính tả không.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-変更",
        "jp": "変更",
        "reading": "へんこう",
        "vi": "thay đổi",
        "ex": "アルバイトの 時間《じかん》が 増《ふ》えたので 今週《こんしゅう》の 勉強《べんきょう》 予定《よてい》を 少《すこ》し 変更《へんこう》しました。",
        "exVi": "Giờ làm thêm tăng lên nên tôi điều chỉnh lại một chút kế hoạch học tuần này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-取消",
        "jp": "取消",
        "reading": "とりけし",
        "vi": "việc hủy bỏ",
        "ex": "ホテルの 予約《よやく》の 取消《とりけし》を 電話《でんわ》で 連絡《れんらく》します。",
        "exVi": "Tôi gọi điện báo hủy đặt phòng khách sạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-延期",
        "jp": "延期",
        "reading": "えんき",
        "vi": "hoãn lại / dời lịch",
        "ex": "台風《たいふう》のため 試験《しけん》が 延期《えんき》に なりました。",
        "exVi": "Vì bão nên kỳ thi bị hoãn lại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-締め切り",
        "jp": "締め切り",
        "reading": "しめきり",
        "vi": "hạn chót",
        "ex": "書類《しょるい》の 締《し》め切《き》りは 今週《こんしゅう》の 金曜日《きんようび》です。",
        "exVi": "Hạn chót nộp hồ sơ là thứ Sáu tuần này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-期限",
        "jp": "期限",
        "reading": "きげん",
        "vi": "thời hạn / hạn chót",
        "ex": "願書《がんしょ》の 提出《ていしゅつ》 期限《きげん》に 遅《おく》れないように 余裕《よゆう》を 持《も》って 郵送《ゆうそう》します。",
        "exVi": "Để không trễ hạn nộp hồ sơ dự tuyển tôi gửi bưu điện dư dả thời gian.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-優先順位",
        "jp": "優先順位",
        "reading": "ゆうせんじゅんい",
        "vi": "thứ tự ưu tiên",
        "ex": "仕事《しごと》の 優先順位《ゆうせんじゅんい》を 決《き》めてから 始《はじ》めます。",
        "exVi": "Sắp xếp thứ tự ưu tiên công việc rồi mới bắt đầu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-必要",
        "jp": "必要",
        "reading": "ひつよう",
        "vi": "cần thiết / sự cần thiết",
        "ex": "夢《ゆめ》を かなえるためには 毎日《まいにち》 地道《じみち》な 努力《どりょく》を 続《つづ》けることが 必要《ひつよう》です。",
        "exVi": "Để biến ước mơ thành hiện thực cần kiên trì nỗ lực bền bỉ mỗi ngày.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-希望",
        "jp": "希望",
        "reading": "きぼう",
        "vi": "nguyện vọng / mong muốn (ca làm, ngày làm)",
        "ex": "第一《だいいち》 希望《きぼう》の 大学《だいがく》に 合格《ごうかく》できるよう 全力《ぜんりょく》で 準備《じゅんび》しています。",
        "exVi": "Tôi đang dốc hết sức chuẩn bị để đỗ ngôi trường nguyện vọng một.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-不安",
        "jp": "不安",
        "reading": "ふあん",
        "vi": "sự bất an / lo lắng",
        "ex": "日本《にほん》の 生活《せいかつ》に 少《すこ》し 不安《ふあん》が あります。",
        "exVi": "Tôi hơi lo lắng một chút về cuộc sống ở Nhật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-楽しみ",
        "jp": "楽しみ",
        "reading": "たのしみ",
        "vi": "niềm vui / sự mong chờ",
        "ex": "来月《らいげつ》の 京都《きょうと》 旅行《りょこう》が 楽《たの》しみです。",
        "exVi": "Tôi rất mong chờ chuyến đi Kyoto tháng sau.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-心配",
        "jp": "心配",
        "reading": "しんぱい",
        "vi": "lo lắng / sự lo lắng",
        "ex": "海外《かいがい》での 一人暮《ひとりぐ》らしは 最初《さいしょ》 心配《しんぱい》でしたが 今《いま》は 慣《な》れて 楽《たの》しいです。",
        "exVi": "Sống tự lập ở nước ngoài lúc đầu hơi lo lắng nhưng giờ quen rồi thấy vui lắm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-seikou",
        "jp": "成功",
        "reading": "せいこう",
        "vi": "thành công",
        "ex": "成功《せいこう》を 信《しん》じます。",
        "exVi": "Tôi tin vào thành công.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-shippai",
        "jp": "失敗",
        "reading": "しっぱい",
        "vi": "thất bại / việc làm hỏng",
        "ex": "失敗《しっぱい》しても 大丈夫《だいじょうぶ》です。",
        "exVi": "Thất bại cũng không sao.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-doryoku",
        "jp": "努力",
        "reading": "どりょく",
        "vi": "sự nỗ lực",
        "ex": "努力《どりょく》は 大切《たいせつ》です。",
        "exVi": "Nỗ lực là điều quan trọng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-習慣",
        "jp": "習慣",
        "reading": "しゅうかん",
        "vi": "thói quen",
        "ex": "毎朝《まいあさ》 散歩《さんぽ》する のが 習慣《しゅうかん》に なっています。",
        "exVi": "Đi bộ mỗi sáng đã trở thành thói quen.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-生活",
        "jp": "生活",
        "reading": "せいかつ",
        "vi": "Cuộc sống, sinh hoạt",
        "ex": "来年《らいねん》からは 日本《にほん》の 社会人《しゃかいじん》として 新《あたら》しい 生活《せいかつ》が 始《はじ》まります。",
        "exVi": "Từ năm sau cuộc sống mới với tư cách người đi làm tại Nhật sẽ bắt đầu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-将来像",
        "jp": "将来像",
        "reading": "しょうらいぞう",
        "vi": "hình mẫu / định hướng tương lai",
        "ex": "五年後《ごねんご》の 将来像《しょうらいぞう》を 作文《さくぶん》に 書《か》きました。",
        "exVi": "Tôi viết bài văn về hình ảnh bản thân 5 năm tới.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-選択",
        "jp": "選択",
        "reading": "せんたく",
        "vi": "sự lựa chọn",
        "ex": "大学《だいがく》と 就職《しゅうしょく》、どちらを 選《えら》ぶか 迷《まよ》っています。",
        "exVi": "Tôi đang phân vân lựa chọn giữa học đại học và đi làm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-決定",
        "jp": "決定",
        "reading": "けってい",
        "vi": "sự quyết định",
        "ex": "全員《ぜんいん》の 意見《いけん》を 聞《き》いて 最終《さいしゅう》 決定《けってい》を します。",
        "exVi": "Nghe ý kiến mọi người rồi đưa ra quyết định cuối cùng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-提案",
        "jp": "提案",
        "reading": "ていあん",
        "vi": "sự đề xuất",
        "ex": "会議《かいぎ》で 新《あたら》しい 計画《けいかく》を 提案《ていあん》しました。",
        "exVi": "Tôi đã đề xuất kế hoạch mới trong cuộc họp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-sansei",
        "jp": "賛成",
        "reading": "さんせい",
        "vi": "tán thành / đồng ý",
        "ex": "その 意見《いけん》に 賛成《さんせい》です。",
        "exVi": "Tôi tán thành ý kiến đó.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15v-hantai",
        "jp": "反対",
        "reading": "はんたい",
        "vi": "phản đối / ngược lại",
        "ex": "反対《はんたい》の 意見《いけん》も あります。",
        "exVi": "Cũng có ý kiến phản đối.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l15-exp-shingaku",
        "jp": "進学",
        "reading": "しんがく",
        "vi": "học lên (cao đẳng / đại học)",
        "ex": "来年《らいねん》の 大学《だいがく》 進学《しんがく》に 向《む》けて 準備《じゅんび》しています。",
        "exVi": "Tôi đang chuẩn bị để học lên đại học năm sau.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l15-exp-shuushoku",
        "jp": "就職",
        "reading": "しゅうしょく",
        "vi": "tìm việc làm chính thức / đi làm",
        "ex": "卒業《そつぎょう》したら 東京《とうきょう》で 就職《しゅうしょく》する 予定《よてい》です。",
        "exVi": "Tốt nghiệp xong tôi dự định xin việc ở Tokyo.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l15-exp-meritto",
        "jp": "メリット",
        "reading": "メリット",
        "vi": "điểm lợi / ưu điểm",
        "ex": "両方《りょうほう》の メリットと デメリットを 比《くら》べます。",
        "exVi": "Tôi so sánh ưu điểm và nhược điểm của cả hai phương án.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l15v-exp-1",
        "isExpanded": true,
        "jp": "スケジュール",
        "reading": "スケジュール",
        "vi": "lịch trình công việc / học tập",
        "ex": "テスト 1ヶ月前《いっかげつまえ》から 週間《しゅうかん》ごとの 勉強《べんきょう》 スケジュールを 組《く》みます。",
        "exVi": "Trước kỳ thi 1 tháng tôi lên sẵn lịch học từng tuần.",
        "layer": "core"
      },
      {
        "id": "l15v-exp-2",
        "isExpanded": true,
        "jp": "見直し",
        "reading": "みなおし",
        "vi": "việc xem xét lại / điều chỉnh lại",
        "ex": "月末《げつまつ》に 1ヶ月《いっかげつ》の 目標《もくひょう》と 家計《かけい》の 見直《みなお》しを します。",
        "exVi": "Cuối tháng tôi rà soát lại mục tiêu tháng và chi tiêu cá nhân.",
        "layer": "n4"
      },
      {
        "id": "l15v-exp-3",
        "isExpanded": true,
        "jp": "達成",
        "reading": "たっせい",
        "vi": "đạt được / hoàn thành mục tiêu",
        "ex": "毎日《まいにち》 コツコツ 続《つづ》けた おかげで 今年《ことし》の 目標《もくひょう》を 達成《たっせい》できました。",
        "exVi": "Nhờ kiên trì mỗi ngày tôi đã hoàn thành mục tiêu năm nay.",
        "layer": "n4"
      },
      {
        "id": "l15v-exp-4",
        "isExpanded": true,
        "jp": "第一希望",
        "reading": "だいいちきぼう",
        "vi": "nguyện vọng số 1",
        "ex": "第一《だいいち》 希望《きぼう》の 企業《きぎょう》から 内定《ないてい》を もらえるように 準備《じゅんび》しています。",
        "exVi": "Tôi đang chuẩn bị kỹ để nhận được thư mời làm việc từ công ty nguyện vọng một.",
        "layer": "n4"
      },
      {
        "id": "l15v-exp-5",
        "isExpanded": true,
        "jp": "進路",
        "reading": "しんろ",
        "vi": "định hướng tương lai (học tiếp / đi làm)",
        "ex": "夏休《なつやす》み前《まえ》の 三者《さんしゃ》 面談《めんだん》で 卒業後《そつぎょうご》の 進路《しんろ》を 決《き》めます。",
        "exVi": "Trong buổi họp trước nghỉ hè tôi sẽ chốt định hướng sau tốt nghiệp.",
        "layer": "n4"
      },
      {
        "id": "l15v-exp-6",
        "isExpanded": true,
        "jp": "内定",
        "reading": "ないてい",
        "vi": "quyết định tuyển dụng chính thức (từ công ty Nhật)",
        "ex": "4月《しがつ》に 第一《だいいち》 希望《きぼう》の IT 会社《がいしゃ》から 内定《ないてい》が 出《で》ました。",
        "exVi": "Tháng Tư tôi nhận được thông báo trúng tuyển từ công ty IT nguyện vọng một.",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l15-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l15v-大切な",
        "jp": "大切な",
        "reading": "たいせつな",
        "vi": "quan trọng",
        "ex": "失敗《しっぱい》したときに すぐ あきらめない 気持《きも》ちが 一番《いちばん》 大切《たいせつ》だと 思《おも》います。",
        "exVi": "Tôi nghĩ khi thất bại điều quan trọng nhất là tinh thần không bỏ cuộc.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "計画《けいかく》を 管理《かんり》する カレンダー アプリは タスクの 見直《みなお》しに 便利《べんり》です。",
        "exVi": "Ứng dụng lịch quản lý kế hoạch rất tiện để rà soát lại đầu việc.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "職場《しょくば》から 遠《とお》い 家《いえ》は 通勤《つうきん》に 時間《じかん》が かかって 不便《ふべん》なので 引《ひ》っ越《こ》す 予定《よてい》です。",
        "exVi": "Nhà xa chỗ làm đi lại mất thời gian khá bất tiện nên tôi dự định chuyển nhà.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "目標《もくひょう》を 達成《たっせい》するのは 簡単《かんたん》では ありませんが、コツコツ 続《つづ》ければ 必《かなら》ず できます。",
        "exVi": "Đạt được mục tiêu không hề đơn giản nhưng cứ đều đặn từng bước chắc chắn làm được.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-難しい",
        "jp": "難しい",
        "reading": "むずかしい",
        "vi": "Khó",
        "ex": "仕事《しごと》と 勉強《べんきょう》の 両立《りょうりつ》は 難《むずか》しいですが、時間《じかん》の 使《つか》い方《かた》を 工夫《くふう》しています。",
        "exVi": "Cân bằng giữa đi làm và việc học hơi khó nhưng tôi đang sắp xếp lại cách dùng thời gian.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l15v-忙しい",
        "jp": "忙しい",
        "reading": "いそがしい",
        "vi": "Bận rộn",
        "ex": "今《いま》は 卒業《そつぎょう》 研究《けんきゅう》と 就活《しゅうかつ》で 一番《いちばん》 忙《いそが》しい 時期《じき》です。",
        "exVi": "Bây giờ là giai đoạn bận rộn nhất vì vừa làm khóa luận vừa xin việc.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l15v-暇な",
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
        "id": "l15v-元気な",
        "jp": "元気な",
        "reading": "げんき",
        "vi": "Khỏe, năng động",
        "ex": "どんなに 忙《いそが》しくても 元気《げんき》な 体《からだ》が あれば 前向《まえむ》きに 頑張《がんば》れます。",
        "exVi": "Dù bận đến đâu chỉ cần có cơ thể khỏe khoắn là vẫn lạc quan cố gắng được.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-明るい",
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "tươi sáng / lạc quan",
        "ex": "将来《しょうらい》に 向《む》かって 明《あか》るい 目標《もくひょう》を 持《も》つと 毎日《まいにち》が 充実《じゅうじつ》します。",
        "exVi": "Có mục tiêu tương lai tươi sáng giúp mỗi ngày trôi qua thật ý nghĩa.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l15v-暗い",
        "jp": "暗い",
        "reading": "くらい",
        "vi": "Tối",
        "ex": "先《さき》が 見《み》えないと 気持《きも》ちが 暗《くら》くなりがちなので、小《ちい》さい 一歩《いっぽ》から 始《はじ》めます。",
        "exVi": "Chưa thấy đường đi tâm trạng dễ chùng xuống nên tôi bắt đầu từ từng bước nhỏ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l15v-安全な",
        "jp": "安全な",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "家族《かぞく》と 暮《く》らすため 治安《ちあん》が 良《よ》くて 安全《あんぜん》な 町《まち》へ 引《ひ》っ越《こ》したいと 思《おも》います。",
        "exVi": "Để sống cùng gia đình tôi muốn chuyển đến khu phố an ninh tốt và an toàn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-危険な",
        "jp": "危険な",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "準備《じゅんび》や 情報《じょうほう》 収集《しゅうしゅう》を せずに 契約《けいやく》を 急《いそ》ぐのは 危険《きけん》だと 思《おも》います。",
        "exVi": "Tôi thấy vội ký hợp đồng khi chưa tìm hiểu kỹ thông tin là khá rủi ro.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-正確な",
        "jp": "正確な",
        "reading": "せいかくな",
        "vi": "chính xác",
        "ex": "目標《もくひょう》の 達成度《たっせいど》を 測《はか》るため 正確《せいかく》な 数字《すうじ》で 進捗《しんちょく》を 記録《きろく》します。",
        "exVi": "Để đo mức độ hoàn thành mục tiêu tôi ghi lại tiến độ bằng con số cụ thể.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l15v-正式な",
        "jp": "正式な",
        "reading": "せいしきな",
        "vi": "chính thức",
        "ex": "内定《ないてい》の 正式《せいしき》な 通知書《つうちしょ》が 届《とど》いたら すぐ 先生《せんせい》に 報告《ほうこく》します。",
        "exVi": "Khi nhận được giấy thông báo trúng tuyển chính thức tôi sẽ báo ngay với thầy cô.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      }
    ]
  },
  {
    "id": "l15-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l15v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "迷《まよ》って 止《と》まるより、まず 計画《けいかく》を 立《た》てて すぐ 行動《こうどう》する ことに しました。",
        "exVi": "Thay vì chần chừ đứng yên tôi quyết định lập kế hoạch rồi bắt tay làm ngay.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "来年《らいねん》の 卒業後《そつぎょうご》の 進路《しんろ》は 家族《かぞく》と 相談《そうだん》して もう 決《き》めました。",
        "exVi": "Hướng đi sau khi tốt nghiệp năm tới tôi đã bàn với gia đình và quyết xong rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "面接《めんせつ》で 何《なに》を 話《はな》すか 原稿《げんこう》を まだ まとめきれていません。",
        "exVi": "Nội dung định nói lúc phỏng vấn tôi vẫn chưa soạn xong hoàn chỉnh.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-必ず",
        "jp": "必ず",
        "reading": "かならず",
        "vi": "nhất định / chắc chắn",
        "ex": "来年《らいねん》の 試験《しけん》は 一度《いちど》で 必《かなら》ず 合格《ごうかく》できるよう 今《いま》から 準備《じゅんび》します。",
        "exVi": "Để kỳ thi năm tới nhất định đỗ ngay lần đầu tôi chuẩn bị từ bây giờ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "計画通《けいかくどお》りに 進《すす》んでいるか、時々《ときどき》 ノートを 見返《みかえ》して 調整《ちょうせい》します。",
        "exVi": "Thỉnh thoảng tôi xem lại sổ ghi chép để chỉnh xem mình có đi đúng kế hoạch không.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / kỹ",
        "ex": "経験《けいけん》のある 先輩《せんぱい》の アドバイスを よく 聞《き》いて 進路《しんろ》を 選《えら》びました。",
        "exVi": "Tôi lắng nghe kỹ lời khuyên của anh chị đi trước rồi chọn hướng đi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "最初《さいしょ》の 計画《けいかく》は 無理《むり》が あったので 少《すこ》し ペースを 落《お》とす ことにしました。",
        "exVi": "Kế hoạch ban đầu hơi quá sức nên tôi quyết định giảm tốc độ lại một chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "将来《しょうらい》の 選択肢《せんたくし》を 広《ひろ》げるため 若《わか》い うちに たくさん 経験《けいけん》したいです。",
        "exVi": "Để mở rộng lựa chọn cho tương lai, khi còn trẻ tôi muốn trải nghiệm thật nhiều.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-だんだん",
        "jp": "だんだん",
        "reading": "だんだん",
        "vi": "Dần dần",
        "ex": "毎日《まいにち》 習慣《しゅうかん》に していると 日本語《にほんご》で 自分《じぶん》の 意見《いけん》を 言《い》うのが だんだん 楽《らく》になりました。",
        "exVi": "Khi biến thành thói quen mỗi ngày, việc nêu ý kiến bằng tiếng Nhật dần trở nên nhẹ nhàng hơn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l15v-なかなか",
        "jp": "なかなか",
        "reading": "なかなか",
        "vi": "mãi mà không / khá là",
        "ex": "やり方《かた》は 分《わ》かっていても、忙しい《いそがしい》 毎日《まいにち》の 中《なか》で 習慣《しゅうかん》に するのは なかなか 難《むずか》しいです。",
        "exVi": "Dù biết cách làm nhưng giữa guồng quay bận rộn biến nó thành thói quen mãi vẫn khó.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l15-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l15v-意見を聞かせてください",
        "jp": "意見を聞かせてください",
        "reading": "いけんをきかせてください",
        "vi": "hãy cho tôi nghe ý kiến của bạn",
        "ex": "この 計画《けいかく》について 意見《いけん》を 聞《き》かせてください。",
        "exVi": "Hãy cho tôi nghe ý kiến của bạn về kế hoạch này.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l15v-計画を変更したいです",
        "jp": "計画を変更したいです",
        "reading": "けいかくをへんこうしたいです",
        "vi": "tôi muốn thay đổi kế hoạch",
        "ex": "雨《あめ》なので 旅行《りょこう》の 計画《けいかく》を 変更《へんこう》したいです。",
        "exVi": "Vì trời mưa nên tôi muốn đổi kế hoạch du lịch.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l15v-予定を確認したいです",
        "jp": "予定を確認したいです",
        "reading": "よていをかくにんしたいです",
        "vi": "tôi muốn xác nhận lại lịch trình",
        "ex": "来週《らいしゅう》の 会議《かいぎ》の 予定《よてい》を 確認《かくにん》したいです。",
        "exVi": "Tôi muốn xác nhận lại lịch họp tuần sau.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l15v-相談したいです",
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
        "id": "l15v-どう思いますか",
        "jp": "どう思いますか",
        "reading": "どうおもいますか",
        "vi": "bạn nghĩ thế nào",
        "ex": "この 提案《ていあん》に ついて どう 思《おも》いますか。",
        "exVi": "Bạn nghĩ sao về đề xuất này?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l15v-賛成ですか",
        "jp": "賛成ですか",
        "reading": "さんせいですか",
        "vi": "bạn có đồng ý không",
        "ex": "みなさん、この 意見《いけん》に 賛成《さんせい》ですか。",
        "exVi": "Mọi người có tán thành ý kiến này không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l15v-反対ですか",
        "jp": "反対ですか",
        "reading": "はんたいですか",
        "vi": "bạn phản đối à",
        "ex": "だれか この 計画《けいかく》に 反対《はんたい》ですか。",
        "exVi": "Có ai phản đối kế hoạch này không?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l15v-締め切りはいつですか",
        "jp": "締め切りはいつですか",
        "reading": "しめきりはいつですか",
        "vi": "hạn chót là khi nào ạ",
        "ex": "この 申請《しんせい》の 締《し》め切《き》りは いつですか。",
        "exVi": "Hạn chót nộp đơn này là khi nào ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l15v-延期できますか",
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
        "id": "l15v-例えば",
        "jp": "例えば",
        "reading": "たとえば",
        "vi": "ví dụ như / chẳng hạn",
        "ex": "自分《じぶん》の 強《つよ》みを 例《たと》えば 一つ《ひとつ》 だけ 挙《あ》げて 説明《せつめい》してください。",
        "exVi": "Xin hãy nêu thử một ví dụ cụ thể về điểm mạnh của bạn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l15v-つまり",
        "jp": "つまり",
        "reading": "つまり",
        "vi": "tóm lại / nghĩa là",
        "ex": "選択肢《せんたくし》は 二《ふた》つ、つまり 進学《しんがく》する か 日本《にほん》で 就職《しゅうしょく》する か です。",
        "exVi": "Lựa chọn có hai hướng, tóm lại là học tiếp hoặc đi làm ở Nhật.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l15v-要するに",
        "jp": "要するに",
        "reading": "ようするに",
        "vi": "tóm lại là",
        "ex": "「要《よう》するに、毎日《まいにち》 少《すこ》しずつ 練習《れんしゅう》するのが 大切《たいせつ》です。」",
        "exVi": "Tóm lại, quan trọng là luyện tập mỗi ngày một chút.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l15v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "お忙しい《おいそがしい》 中《なか》、進路《しんろ》の ご相談《そうだん》に 乗《の》っていただき ありがとうございました。",
        "exVi": "Cảm ơn thầy/anh chị giữa lúc bận rộn đã dành thời gian tư vấn định hướng cho em ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l15-exp-phr-2",
        "jp": "来年から毎日続けることにしました",
        "reading": "らいねんからまいにちつづけることにしました",
        "vi": "Tôi quyết định từ năm sau sẽ duy trì mỗi ngày.",
        "ex": "新年の《しんねんの》 目標《もくひょう》として「来年《らいねん》から 毎日《まいにち》 続《つづ》けることに しました」と 友達《ともだち》に 宣言《せんげん》しました。",
        "exVi": "Là mục tiêu năm mới, tôi tuyên bố với bạn ‘Tôi đã quyết định từ năm sau sẽ duy trì mỗi ngày’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l15v-exp-7",
        "isExpanded": true,
        "jp": "予定通りに進んでいます",
        "reading": "よていどおりにすすんでいます",
        "vi": "Mọi thứ đang tiến triển đúng như dự kiến",
        "ex": "先生《せんせい》に 進捗《しんちょく》を 聞《き》かれて「今の《いまの》ところ 予定《よてい》通《どお》りに 進《すす》んでいます」と 答《こた》えます。",
        "exVi": "Khi thầy hỏi tiến độ tôi báo cáo ‘Hiện tại mọi việc đang đi đúng kế hoạch ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4"
      },
      {
        "id": "l15v-exp-8",
        "isExpanded": true,
        "jp": "ぜひ参加したいと思っています",
        "reading": "ぜひさんかしたいとおもっています",
        "vi": "Tôi rất muốn tham gia ạ",
        "ex": "面白そうな《おもしろそうな》 イベントを 見《み》つけて「時間《じかん》が 合《あ》えば ぜひ 参加《さんか》したいと 思《おも》っています」と 送《おく》ります。",
        "exVi": "Thấy sự kiện hay tôi nhắn ‘Nếu khớp lịch tôi rất mong được tham gia ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l15-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l15v-kekka",
        "jp": "結果",
        "reading": "けっか",
        "vi": "kết quả",
        "ex": "結果《けっか》に 満足《まんぞく》です。",
        "exVi": "Tôi hài lòng với kết quả.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-jishin",
        "jp": "自信",
        "reading": "じしん",
        "vi": "sự tự tin",
        "ex": "自信《じしん》が あります。",
        "exVi": "Tôi có tự tin.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-jibun",
        "jp": "自分",
        "reading": "じぶん",
        "vi": "bản thân mình",
        "ex": "自分《じぶん》で 決《き》めます。",
        "exVi": "Tôi tự mình quyết định.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-senmon",
        "jp": "専門",
        "reading": "せんもん",
        "vi": "chuyên ngành / chuyên môn",
        "ex": "専門《せんもん》は 日本語《にほんご》です。",
        "exVi": "Chuyên ngành của tôi là tiếng Nhật.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-hajimete",
        "jp": "初めて",
        "reading": "はじめて",
        "vi": "lần đầu tiên",
        "ex": "初《はじ》めて 雪《ゆき》を 見《み》ました。",
        "exVi": "Tôi lần đầu tiên thấy tuyết.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-omoide",
        "jp": "思い出",
        "reading": "おもいで",
        "vi": "kỷ niệm / hồi ức",
        "ex": "旅行《りょこう》は いい 思《おも》い出《で》です。",
        "exVi": "Chuyến đi là kỷ niệm đẹp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-happyou",
        "jp": "発表",
        "reading": "はっぴょう",
        "vi": "việc thuyết trình / công bố",
        "ex": "発表《はっぴょう》の 練習《れんしゅう》を します。",
        "exVi": "Tôi luyện thuyết trình.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-taikai",
        "jp": "大会",
        "reading": "たいかい",
        "vi": "đại hội / cuộc thi lớn",
        "ex": "スピーチ大会《たいかい》に 出《で》ます。",
        "exVi": "Tôi tham gia cuộc thi hùng biện.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-goukaku",
        "jp": "合格",
        "reading": "ごうかく",
        "vi": "việc đỗ (kỳ thi)",
        "ex": "合格《ごうかく》するように 頑張《がんば》ります。",
        "exVi": "Tôi cố gắng để đỗ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-noriba-on",
        "jp": "一度",
        "reading": "いちど",
        "vi": "một lần (đếm số lần trải nghiệm)",
        "ex": "一度《いちど》だけ 行《い》きました。",
        "exVi": "Tôi chỉ đi một lần.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-ijou",
        "jp": "以上",
        "reading": "いじょう",
        "vi": "trở lên / hơn mức đó",
        "ex": "三回《さんかい》以上《いじょう》 練習《れんしゅう》しました。",
        "exVi": "Tôi đã luyện từ 3 lần trở lên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-oiwai",
        "jp": "お祝い",
        "reading": "おいわい",
        "vi": "việc chúc mừng / quà mừng",
        "ex": "合格《ごうかく》の お祝《いわ》いを もらいました。",
        "exVi": "Tôi nhận được quà mừng đỗ đạt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-shoutai",
        "jp": "招待",
        "reading": "しょうたい",
        "vi": "lời mời / việc mời ai đến",
        "ex": "パーティーに 招待《しょうたい》されました。",
        "exVi": "Tôi được mời đến bữa tiệc.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-tetsudai",
        "jp": "手伝い",
        "reading": "てつだい",
        "vi": "sự giúp đỡ (việc tay chân)",
        "ex": "手伝《てつだ》い、ありがとう。",
        "exVi": "Cảm ơn vì đã giúp đỡ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-orei",
        "jp": "お礼",
        "reading": "おれい",
        "vi": "lời cảm ơn / quà cảm ơn",
        "ex": "お礼《れい》の 手紙《てがみ》を 書《か》きます。",
        "exVi": "Tôi viết thư cảm ơn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-henji",
        "jp": "返事",
        "reading": "へんじ",
        "vi": "hồi âm / câu trả lời (thư, tin nhắn)",
        "ex": "返事《へんじ》を 待《ま》っています。",
        "exVi": "Tôi đang đợi hồi âm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-present",
        "jp": "プレゼント",
        "reading": "プレゼント",
        "vi": "quà tặng",
        "ex": "プレゼントを あげます。",
        "exVi": "Tôi tặng quà.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-tanjoubi",
        "jp": "誕生日",
        "reading": "たんじょうび",
        "vi": "sinh nhật",
        "ex": "誕生日《たんじょうび》に 花束《はなたば》を もらいました。",
        "exVi": "Vào sinh nhật tôi nhận được bó hoa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-hanataba",
        "jp": "花束",
        "reading": "はなたば",
        "vi": "bó hoa",
        "ex": "花束《はなたば》を くれました。",
        "exVi": "Đã tặng tôi một bó hoa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-tegami",
        "jp": "手紙",
        "reading": "てがみ",
        "vi": "thư tay",
        "ex": "手紙《てがみ》を 送《おく》ります。",
        "exVi": "Tôi gửi thư.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-kinenbi",
        "jp": "記念日",
        "reading": "きねんび",
        "vi": "ngày kỷ niệm",
        "ex": "記念日《きねんび》を 忘《わす》れません。",
        "exVi": "Tôi không quên ngày kỷ niệm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-shuunyu",
        "jp": "収入",
        "reading": "しゅうにゅう",
        "vi": "thu nhập",
        "ex": "収入《しゅうにゅう》が 増《ふ》えました。",
        "exVi": "Thu nhập đã tăng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-kaishain",
        "jp": "会社員",
        "reading": "かいしゃいん",
        "vi": "nhân viên công ty",
        "ex": "会社員《かいしゃいん》に なる つもりです。",
        "exVi": "Tôi dự định trở thành nhân viên công ty.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-koumuin",
        "jp": "公務員",
        "reading": "こうむいん",
        "vi": "công chức",
        "ex": "公務員《こうむいん》の 試験《しけん》は 難《むずか》しいです。",
        "exVi": "Kỳ thi công chức khó.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-kyoushi",
        "jp": "教師",
        "reading": "きょうし",
        "vi": "giáo viên (cách gọi nghề nghiệp trang trọng)",
        "ex": "将来《しょうらい》、母国《ぼこく》で 日本語《にほんご》 教師《きょうし》に なるのが 私《わたし》の 夢《ゆめ》です。",
        "exVi": "Ước mơ của tôi là tương lai trở thành giáo viên tiếng Nhật ở quê nhà.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-engineer",
        "jp": "エンジニア",
        "reading": "エンジニア",
        "vi": "kỹ sư",
        "ex": "エンジニアとして 働《はたら》きます。",
        "exVi": "Tôi làm việc với tư cách kỹ sư.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-jinsei",
        "jp": "人生",
        "reading": "じんせい",
        "vi": "cuộc đời / đời người",
        "ex": "人生《じんせい》の 目標《もくひょう》です。",
        "exVi": "Đó là mục tiêu cuộc đời.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-tsuuyaku",
        "jp": "通訳",
        "reading": "つうやく",
        "vi": "phiên dịch (nói) / người phiên dịch",
        "ex": "通訳《つうやく》に なるのが 夢《ゆめ》です。",
        "exVi": "Ước mơ của tôi là trở thành phiên dịch viên.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l15v-honyaku",
        "jp": "翻訳",
        "reading": "ほんやく",
        "vi": "biên dịch (văn bản)",
        "ex": "翻訳《ほんやく》の 仕事《しごと》です。",
        "exVi": "Đó là công việc biên dịch.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l15vb-omou",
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
    "id": "l15vb-kangaeru",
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
    "id": "l15vb-kimeru",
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
    "id": "l15vb-選ぶ",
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
    "id": "l15vb-計画する",
    "jp": "計画する",
    "reading": "けいかくする",
    "group": "III",
    "vi": "lên kế hoạch",
    "masu": "計画します",
    "te": "計画して",
    "particle": "[Chuyến đi / việc] を 計画する",
    "structure": "[Cái gì] を 計画します",
    "usage": "Lập kế hoạch chi tiết trước khi thực hiện một dự án hay chuyến đi.",
    "ex": "来月《らいげつ》の 連休《れんきゅう》に 友達《ともだち》と 旅行《りょこう》を 計画《けいかく》しています。",
    "exVi": "Tôi đang lên kế hoạch đi du lịch với bạn vào kỳ nghỉ tháng sau.",
    "useCases": [
      {
        "label": "Lên kế hoạch du lịch",
        "phrase": "旅行を計画する",
        "meaning": "Sắp xếp ngày đi, vé tàu và nơi ở.",
        "ex": "京都《きょうと》へ 二泊《にはく》三日《みっか》の 旅行《りょこう》を 計画《けいかく》しました。",
        "exVi": "Tôi đã lên kế hoạch đi Kyoto 3 ngày 2 đêm."
      },
      {
        "label": "Lập kế hoạch học tập",
        "phrase": "勉強を計画する",
        "meaning": "Phân bổ thời gian ôn thi hợp lý.",
        "ex": "合格《ごうかく》の ために 毎日《まいにち》の 勉強《べんきょう》 時間《じかん》を 計画《けいかく》します。",
        "exVi": "Lập kế hoạch thời gian học hằng ngày để thi đỗ."
      },
      {
        "label": "Sắp xếp kế hoạch sự kiện",
        "phrase": "イベントを計画する",
        "meaning": "Chuẩn bị cho buổi giao lưu hay tiệc.",
        "ex": "クラスのみんなで 送別会《そうべつかい》を 計画《けいかく》しましょう。",
        "exVi": "Cả lớp cùng lên kế hoạch tổ chức tiệc chia tay nhé."
      }
    ]
  },
  {
    "id": "l15vb-予定する",
    "jp": "予定する",
    "reading": "よていする",
    "group": "III",
    "vi": "dự định / dự kiến",
    "masu": "予定します",
    "te": "予定して",
    "particle": "[Việc gì] を 予定する",
    "structure": "[Việc] を 予定しています",
    "usage": "Định sẵn lịch trình sẽ làm vào thời gian cụ thể.",
    "ex": "来年《らいねん》の 四月《しがつ》に 大学《だいがく》 進学《しんがく》を 予定《よてい》しています。",
    "exVi": "Tôi dự kiến tháng 4 năm sau sẽ học lên đại học.",
    "useCases": [
      {
        "label": "Dự kiến lịch trình",
        "phrase": "出発を予定する",
        "meaning": "Xếp lịch thời gian thực hiện dự án.",
        "ex": "来週《らいしゅう》の 月曜日《げつようび》に 会議《かいぎ》を 予定《よてい》しています。",
        "exVi": "Chúng tôi dự kiến họp vào thứ Hai tuần sau."
      },
      {
        "label": "Nói dự định đã lên lịch (予定だ)",
        "phrase": "一時帰国する予定だ",
        "meaning": "Dùng danh từ 予定 kết hợp V-る 予定です.",
        "ex": "冬休《ふゆやす》みは 国《くに》へ 帰《かえ》らない 予定《よてい》です。",
        "exVi": "Kỳ nghỉ đông tôi dự định không về nước."
      },
      {
        "label": "Thay đổi khi có việc gấp",
        "phrase": "予定していた日を変更する",
        "meaning": "Điều chỉnh lại lịch đã đặt sẵn.",
        "ex": "雨《あめ》のため 予定《よてい》していた 見学《けんがく》が 中止《ちゅうし》に なりました。",
        "exVi": "Vì trời mưa nên buổi tham quan dự kiến bị hủy."
      }
    ]
  },
  {
    "id": "l15vb-junbisuru",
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
    "id": "l15vb-予約する",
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
    "id": "l15vb-連絡する",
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
    "id": "l15vb-確認する",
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
    "id": "l15vb-変更する",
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
    "id": "l15vb-取消す",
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
    "id": "l15vb-延期する",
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
    "id": "l15vb-相談する",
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
    "id": "l15vb-質問する",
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
    "id": "l15vb-答える",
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
    "id": "l15vb-説明する",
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
    "id": "l15vb-提案する",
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
    "id": "l15vb-賛成する",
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
    "id": "l15vb-反対する",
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
    "id": "l15-exp-vb-chousen",
    "jp": "挑戦する",
    "reading": "ちょうせんする",
    "group": "III",
    "particle": "[Mục tiêu] に 挑戦する",
    "structure": "[Kỳ thi / việc mới] に 挑戦します",
    "masu": "挑戦します",
    "te": "挑戦して",
    "usage": "Thử sức với mục tiêu khó hơn như thi JLPT, phỏng vấn tiếng Nhật hoặc làm thêm mới.",
    "vi": "thử sức / chinh phục",
    "ex": "十二月《じゅうにがつ》の N4試験《しけん》に 挑戦《ちょうせん》しようと 思《おも》っています。",
    "exVi": "Tôi đang định thử sức thi N4 vào tháng 12.",
    "useCases": [
      {
        "label": "Thử sức thi JLPT",
        "phrase": "試験に挑戦する",
        "meaning": "Đăng ký dự thi cấp độ cao hơn.",
        "ex": "今年《ことし》は N4に 挑戦《ちょうせん》する つもりです。",
        "exVi": "Năm nay tôi dự định thi thử sức bằng N4."
      },
      {
        "label": "Thử công việc mới",
        "phrase": "新しい仕事に挑戦する",
        "meaning": "Mạnh dạn nhận nhiệm vụ chưa làm bao giờ.",
        "ex": "日本語《にほんご》を 使《つか》う 接客《せっきゃく》に 挑戦《ちょうせん》してみたいです。",
        "exVi": "Tôi muốn thử sức việc phục vụ khách dùng tiếng Nhật."
      },
      {
        "label": "Không bỏ cuộc",
        "phrase": "何度でも挑戦する",
        "meaning": "Kiên trì luyện tập đến khi đạt.",
        "ex": "難《むずか》しくても あきらめずに 挑戦《ちょうせん》し続《つづ》けます。",
        "exVi": "Dù khó tôi cũng không bỏ cuộc mà tiếp tục thử sức."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "見",
    "on": "ケン",
    "kun": "み(る)",
    "vi": "KIẾN",
    "compounds": [
      {
        "jp": "見ます",
        "reading": "みます",
        "vi": "xem, nhìn",
        "inLesson": true
      },
      {
        "jp": "お花見",
        "reading": "おはなみ",
        "vi": "ngắm hoa anh đào",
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
    "char": "由",
    "on": "ユ / ユウ",
    "kun": "よし",
    "vi": "lý do",
    "compounds": [
      {
        "jp": "理由",
        "reading": "りゆう",
        "vi": "lý do",
        "inLesson": true
      },
      {
        "jp": "自由",
        "reading": "じゆう",
        "vi": "tự do",
        "inLesson": true
      }
    ]
  },
  {
    "char": "例",
    "on": "レイ",
    "kun": "たと・える",
    "vi": "ví dụ / thông lệ",
    "compounds": [
      {
        "jp": "例",
        "reading": "れい",
        "vi": "ví dụ",
        "inLesson": true
      },
      {
        "jp": "例えば",
        "reading": "たとえば",
        "vi": "ví dụ như",
        "inLesson": true
      }
    ]
  },
  {
    "char": "画",
    "on": "ガ・カク",
    "kun": "—",
    "vi": "HỌA, HOẠCH",
    "compounds": [
      {
        "jp": "映画",
        "reading": "えいが",
        "vi": "phim, điện ảnh",
        "inLesson": true
      },
      {
        "jp": "計画",
        "reading": "けいかく",
        "vi": "kế hoạch",
        "inLesson": true
      },
      {
        "jp": "漫画",
        "reading": "まんが",
        "vi": "truyện tranh",
        "inLesson": true
      }
    ]
  },
  {
    "char": "定",
    "on": "テイ",
    "kun": "さだ・める",
    "vi": "định / quy định",
    "compounds": [
      {
        "jp": "予定",
        "reading": "よてい",
        "vi": "dự định",
        "inLesson": true
      },
      {
        "jp": "決定",
        "reading": "けってい",
        "vi": "quyết định",
        "inLesson": true
      }
    ]
  },
  {
    "char": "将",
    "on": "ショウ",
    "kun": "—",
    "vi": "tướng / sắp tới",
    "compounds": [
      {
        "jp": "将来",
        "reading": "しょうらい",
        "vi": "tương lai",
        "inLesson": true
      }
    ]
  },
  {
    "char": "来",
    "on": "ライ",
    "kun": "く(る)・き(ます)",
    "vi": "LAI",
    "compounds": [
      {
        "jp": "来ます",
        "reading": "きます",
        "vi": "đến",
        "inLesson": true
      },
      {
        "jp": "来週",
        "reading": "らいしゅう",
        "vi": "tuần sau",
        "inLesson": true
      },
      {
        "jp": "来月",
        "reading": "らいげつ",
        "vi": "tháng sau",
        "inLesson": true
      }
    ]
  },
  {
    "char": "夢",
    "on": "ム",
    "kun": "ゆめ",
    "vi": "mơ / ước mơ",
    "compounds": [
      {
        "jp": "夢",
        "reading": "ゆめ",
        "vi": "ước mơ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "標",
    "on": "ヒョウ",
    "kun": "—",
    "vi": "mục tiêu / biển báo",
    "compounds": [
      {
        "jp": "目標",
        "reading": "もくひょう",
        "vi": "mục tiêu",
        "inLesson": true
      },
      {
        "jp": "標識",
        "reading": "ひょうしき",
        "vi": "biển báo",
        "inLesson": true
      }
    ]
  },
  {
    "char": "越",
    "on": "エツ",
    "kun": "こ・す",
    "vi": "vượt qua",
    "compounds": [
      {
        "jp": "引っ越す",
        "reading": "ひっこす",
        "vi": "chuyển nhà",
        "inLesson": true
      },
      {
        "jp": "年越し",
        "reading": "としこし",
        "vi": "đón giao thừa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "結",
    "on": "ケツ",
    "kun": "むす・ぶ",
    "vi": "kết nối / kết quả",
    "compounds": [
      {
        "jp": "結婚",
        "reading": "けっこん",
        "vi": "kết hôn",
        "inLesson": true
      },
      {
        "jp": "結果",
        "reading": "けっか",
        "vi": "kết quả",
        "inLesson": true
      }
    ]
  },
  {
    "char": "婚",
    "on": "コン",
    "kun": "—",
    "vi": "cưới xin",
    "compounds": [
      {
        "jp": "結婚",
        "reading": "けっこん",
        "vi": "kết hôn",
        "inLesson": true
      },
      {
        "jp": "新婚",
        "reading": "しんこん",
        "vi": "mới cưới",
        "inLesson": true
      }
    ]
  },
  {
    "char": "健",
    "on": "ケン",
    "kun": "すこ・やか",
    "vi": "khỏe mạnh",
    "compounds": [
      {
        "jp": "健康",
        "reading": "けんこう",
        "vi": "sức khỏe",
        "inLesson": true
      },
      {
        "jp": "保健",
        "reading": "ほけん",
        "vi": "bảo hiểm y tế",
        "inLesson": true
      }
    ]
  },
  {
    "char": "康",
    "on": "コウ",
    "kun": "—",
    "vi": "bình an / khỏe",
    "compounds": [
      {
        "jp": "健康",
        "reading": "けんこう",
        "vi": "sức khỏe",
        "inLesson": true
      },
      {
        "jp": "健康診断",
        "reading": "けんこうしんだん",
        "vi": "khám sức khỏe",
        "inLesson": true
      }
    ]
  },
  {
    "char": "資",
    "on": "シ",
    "kun": "—",
    "vi": "tư cách / vốn",
    "compounds": [
      {
        "jp": "資格",
        "reading": "しかく",
        "vi": "bằng cấp, tư cách",
        "inLesson": true
      },
      {
        "jp": "資料",
        "reading": "しりょう",
        "vi": "tài liệu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "試",
    "on": "シ",
    "kun": "ため・す",
    "vi": "thử / thi",
    "compounds": [
      {
        "jp": "試着",
        "reading": "しちゃく",
        "vi": "mặc thử",
        "inLesson": true
      },
      {
        "jp": "試験",
        "reading": "しけん",
        "vi": "kỳ thi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "面",
    "on": "メン",
    "kun": "おもて",
    "vi": "mặt / diện",
    "compounds": [
      {
        "jp": "面接",
        "reading": "めんせつ",
        "vi": "phỏng vấn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "接",
    "on": "セツ",
    "kun": "つ・ぐ",
    "vi": "tiếp xúc / tiếp đón",
    "compounds": [
      {
        "jp": "面接",
        "reading": "めんせつ",
        "vi": "phỏng vấn",
        "inLesson": true
      },
      {
        "jp": "接客",
        "reading": "せっきゃく",
        "vi": "tiếp khách",
        "inLesson": true
      }
    ]
  },
  {
    "char": "相",
    "on": "ソウ",
    "kun": "あい",
    "vi": "tương / lẫn nhau",
    "compounds": [
      {
        "jp": "相談",
        "reading": "そうだん",
        "vi": "trao đổi, tư vấn",
        "inLesson": true
      },
      {
        "jp": "相手",
        "reading": "あいて",
        "vi": "đối phương",
        "inLesson": true
      }
    ]
  },
  {
    "char": "談",
    "on": "ダン",
    "kun": "—",
    "vi": "bàn bạc / đàm",
    "compounds": [
      {
        "jp": "相談",
        "reading": "そうだん",
        "vi": "tư vấn",
        "inLesson": true
      },
      {
        "jp": "冗談",
        "reading": "じょうだん",
        "vi": "nói đùa",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l15-g-1",
    "title": "Thể ý chí: 〜よう / 〜おう",
    "formula": "Nhóm I: u→ou · Nhóm II: る→よう · する→しよう · 来る→こよう",
    "useVi": "Dùng để tự nhủ ý định bản thân hoặc rủ rê thân mật ('làm ~ thôi / hãy cùng ~').",
    "examples": [
      {
        "jp": "今年《ことし》こそ N4の 試験《しけん》に 合格《ごうかく》しよう。",
        "vi": "Năm nay nhất định phải thi đỗ N4 thôi."
      },
      {
        "jp": "問題《もんだい》を 解決《かいけつ》する ため、みんなで 相談《そうだん》しよう。",
        "vi": "Hãy cùng nhau bàn bạc để giải quyết vấn đề nào."
      }
    ],
    "dialogueJp": "今年《ことし》こそ N4の 試験《しけん》に 合格《ごうかく》しよう。",
    "dialogueVi": "Năm nay nhất định phải thi đỗ N4 thôi.",
    "priority": 1
  },
  {
    "id": "l15-g-2",
    "title": "〜ようと思っています",
    "formula": "V-ý chí + と 思っています",
    "useVi": "Dùng để trình bày kế hoạch, dự định mà bản thân đã ấp ủ từ trước đến nay.",
    "examples": [
      {
        "jp": "来年《らいねん》、日本《にほん》の 大学院《だいがくいん》へ 進学《しんがく》しようと 思《おも》っています。",
        "vi": "Tôi đang dự định sang năm sẽ học lên cao học ở Nhật."
      },
      {
        "jp": "時間《じかん》が あれば、資格《しかく》を 取《と》ろうと 思《おも》っています。",
        "vi": "Nếu có thời gian, tôi dự định sẽ thi lấy chứng chỉ."
      }
    ],
    "dialogueJp": "来年《らいねん》、日本《にほん》の 大学院《だいがくいん》へ 進学《しんがく》しようと 思《おも》っています。",
    "dialogueVi": "Tôi đang dự định sang năm sẽ học lên cao học ở Nhật.",
    "priority": 1
  },
  {
    "id": "l15-g-3",
    "title": "〜ことにする",
    "formula": "V-る / V-ない + ことにします / ことにしました",
    "useVi": "Dùng để thể hiện một quyết định do chính bản thân mình chủ động lựa chọn.",
    "examples": [
      {
        "jp": "来月《らいげつ》 家族《かぞく》と 相談《そうだん》して 引《ひ》っ越《こ》す ことに しました。",
        "vi": "Tháng sau tôi đã quyết định bàn với gia đình rồi chuyển nhà."
      },
      {
        "jp": "テストが 近《ちか》いので、今日《きょう》は ゲームを しない ことに します。",
        "vi": "Vì sắp thi nên hôm nay tôi quyết định không chơi game."
      }
    ],
    "dialogueJp": "来月《らいげつ》 家族《かぞく》と 相談《そうだん》して 引《ひ》っ越《こ》す ことに しました。",
    "dialogueVi": "Tháng sau tôi đã quyết định bàn với gia đình rồi chuyển nhà.",
    "priority": 1
  },
  {
    "id": "l15-g-4",
    "title": "〜ことにしている",
    "formula": "V-る / V-ない + ことにしています",
    "useVi": "Dùng để nói một nguyên tắc, thói quen sống mà bản thân tự đặt ra và duy trì đều đặn.",
    "examples": [
      {
        "jp": "寝《ね》る 前《まえ》に 明日《あした》の 予定《よてい》を 確認《かくにん》する ことに しています。",
        "vi": "Tôi luôn giữ thói quen kiểm tra lịch ngày mai trước khi đi ngủ."
      },
      {
        "jp": "節約《せつやく》の ために 無駄《むだ》な 買《か》い物《もの》は しない ことに しています。",
        "vi": "Để tiết kiệm, tôi giữ nguyên tắc không mua sắm lãng phí."
      }
    ],
    "dialogueJp": "寝《ね》る 前《まえ》に 明日《あした》の 予定《よてい》を 確認《かくにん》する ことに しています。",
    "dialogueVi": "Tôi luôn giữ thói quen kiểm tra lịch ngày mai trước khi đi ngủ.",
    "priority": 1
  },
  {
    "id": "l15-g-5",
    "title": "〜てほしい",
    "formula": "[Người] に + V-て / V-ないで + ほしいです",
    "useVi": "Dùng để bày tỏ mong muốn người khác làm (hoặc đừng làm) điều gì đó cho mình.",
    "examples": [
      {
        "jp": "友達《ともだち》に 私《わたし》の 意見《いけん》も 聞《き》いてほしいです。",
        "vi": "Tôi muốn bạn cũng lắng nghe ý kiến của mình."
      },
      {
        "jp": "大切《たいせつ》な 相談《そうだん》なので 反対《はんたい》しないでほしいです。",
        "vi": "Vì là chuyện bàn bạc quan trọng nên mong bạn đừng phản đối."
      }
    ],
    "dialogueJp": "友達《ともだち》に 私《わたし》の 意見《いけん》も 聞《き》いてほしいです。",
    "dialogueVi": "Tôi muốn bạn cũng lắng nghe ý kiến của mình.",
    "priority": 1
  },
  {
    "id": "l15-g-6",
    "title": "〜つもりです / 〜予定です",
    "formula": "V-る / V-ない + つもりです · V-る / Nの + 予定です",
    "useVi": "Dùng để nói dự định cá nhân vững chắc (つもり) hoặc lịch trình đã lên sẵn (予定).",
    "examples": [
      {
        "jp": "卒業後《そつぎょうご》は 東京《とうきょう》で 就職《しゅうしょく》する つもりです。",
        "vi": "Sau khi tốt nghiệp tôi dự định sẽ xin việc tại Tokyo."
      },
      {
        "jp": "来週《らいしゅう》の 月曜日《げつようび》に 面接《めんせつ》を 受《う》ける 予定《よてい》です。",
        "vi": "Theo lịch tuần sau thứ Hai tôi sẽ đi phỏng vấn."
      }
    ],
    "dialogueJp": "卒業後《そつぎょうご》は 東京《とうきょう》で 就職《しゅうしょく》する つもりです。",
    "dialogueVi": "Sau khi tốt nghiệp tôi dự định sẽ xin việc tại Tokyo.",
    "priority": 1
  },
  {
    "id": "l15-g-7",
    "title": "〜と思います",
    "formula": "V/いA/なA/N (thể thường) + と思います",
    "useVi": "Dùng để nêu suy nghĩ, nhận xét hoặc quan điểm cá nhân.",
    "examples": [
      {
        "jp": "この カバンは 丈夫《じょうぶ》だと 思《おも》います。",
        "vi": "Tôi nghĩ chiếc cặp này bền đấy."
      },
      {
        "jp": "明日《あした》は 晴《は》れると 思《おも》います。",
        "vi": "Tôi nghĩ ngày mai trời sẽ nắng."
      }
    ],
    "dialogueJp": "この カバンは 丈夫《じょうぶ》だと 思《おも》います。",
    "dialogueVi": "Tôi nghĩ chiếc cặp này bền đấy.",
    "priority": 2
  },
  {
    "id": "l15-g-9",
    "title": "〜ことになる",
    "formula": "V-る / V-ない + ことになる / なった",
    "useVi": "Dùng để nói một quy định, kết luận hay sự sắp xếp đến từ hoàn cảnh hoặc tổ chức.",
    "examples": [
      {
        "jp": "来月《らいげつ》から 寮《りょう》の 門限《もんげん》が 十一時《じゅういちじ》に なることに なりました。",
        "vi": "Từ tháng sau giờ giới nghiêm ký túc xá được quy định thành 11 giờ."
      },
      {
        "jp": "この 館内《かんない》では 飲食《いんしょく》が 禁止《きんし》されることに なっている。",
        "vi": "Trong tòa nhà này có quy định cấm ăn uống."
      }
    ],
    "dialogueJp": "来月《らいげつ》から 寮《りょう》の 門限《もんげん》が 十一時《じゅういちじ》に なることに なりました。",
    "dialogueVi": "Từ tháng sau giờ giới nghiêm ký túc xá được quy định thành 11 giờ.",
    "priority": 2
  },
  {
    "id": "l15-g-8",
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
    COMPARISON_TABLES["decision-plan"]!,
    COMPARISON_TABLES["omou-iu"]!,
    COMPARISON_TABLES["tai-hoshii"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Kế hoạch tương lai của Linh",
  "paragraphs": [
    "私《わたし》は 来年《らいねん》の 三月《さんがつ》に 学校《がっこう》を 卒業《そつぎょう》します。卒業《そつぎょう》したら、日本《にほん》の 会社《かいしゃ》で 三年《さんねん》 働《はたら》く つもりです。その 後《あと》、ベトナムへ 帰国《きこく》して、通訳《つうやく》に なりたいです。それが 私《わたし》の 夢《ゆめ》です。",
    "日本《にほん》では 多《おお》くの 経験《けいけん》が ありました。京都《きょうと》へ 旅行《りょこう》したことが あります。温泉《おんせん》にも 入《はい》りました。発表《はっぴょう》で 失敗《しっぱい》したことも ありますが、いい 経験《けいけん》に なりました。前《まえ》は 漢字《かんじ》が 読《よ》めませんでしたが、今《いま》は 読《よ》めるように なりました。",
    "七月《しちがつ》の 試験《しけん》の 目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。合格《ごうかく》できるように、毎日《まいにち》 練習《れんしゅう》しています。先生《せんせい》は「努力《どりょく》すれば 大丈夫《だいじょうぶ》だ」と 言《い》っていました。私《わたし》も そう 思《おも》います。"
  ],
  "questions": [
    {
      "q": "リンさんの 夢《ゆめ》は 何《なん》ですか。",
      "options": [
        "日本《にほん》の 教師《きょうし》に なること",
        "帰国《きこく》して 通訳《つうやく》に なること",
        "会社《かいしゃ》を 作《つく》ること"
      ],
      "answer": 1,
      "explain": "Đoạn 1: về nước và trở thành phiên dịch viên — それが私の夢です."
    },
    {
      "q": "リンさんが 日本《にほん》で したことが ないのは どれですか。",
      "options": [
        "京都《きょうと》への 旅行《りょこう》",
        "発表《はっぴょう》での 失敗《しっぱい》",
        "スキー (bài đọc không nhắc đến)"
      ],
      "answer": 2,
      "explain": "Bài đọc chỉ nhắc: đi Kyoto, tắm 温泉, thất bại khi 発表. Không hề nhắc スキー nên đó là việc chưa được kể là đã làm."
    },
    {
      "q": "試験《しけん》の 目標《もくひょう》は 何点《なんてん》ですか。",
      "options": [
        "百分《ひゃくてん》",
        "百二十点《ひゃくにじゅってん》",
        "七十点《ななじゅってん》"
      ],
      "answer": 1,
      "explain": "Đoạn 3: 目標は百二十点です — mục tiêu 120 điểm."
    },
    {
      "q": "リンさんは 日本語《にほんご》の 勉強《べんきょう》について 今《いま》 どう 変《か》わりましたか。",
      "options": [
        "漢字《かんじ》が 読《よ》めるように なった",
        "試験《しけん》を やめた",
        "帰国《きこく》しない ことに した"
      ],
      "answer": 0,
      "explain": "Đoạn 2: 今は読めるようになりました."
    }
  ]
},
  readings: [
  {
    "title": "Kế hoạch tương lai của Linh",
    "paragraphs": [
      "私《わたし》は 来年《らいねん》の 三月《さんがつ》に 学校《がっこう》を 卒業《そつぎょう》します。卒業《そつぎょう》したら、日本《にほん》の 会社《かいしゃ》で 三年《さんねん》 働《はたら》く つもりです。その 後《あと》、ベトナムへ 帰国《きこく》して、通訳《つうやく》に なりたいです。それが 私《わたし》の 夢《ゆめ》です。",
      "日本《にほん》では 多《おお》くの 経験《けいけん》が ありました。京都《きょうと》へ 旅行《りょこう》したことが あります。温泉《おんせん》にも 入《はい》りました。発表《はっぴょう》で 失敗《しっぱい》したことも ありますが、いい 経験《けいけん》に なりました。前《まえ》は 漢字《かんじ》が 読《よ》めませんでしたが、今《いま》は 読《よ》めるように なりました。",
      "七月《しちがつ》の 試験《しけん》の 目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。合格《ごうかく》できるように、毎日《まいにち》 練習《れんしゅう》しています。先生《せんせい》は「努力《どりょく》すれば 大丈夫《だいじょうぶ》だ」と 言《い》っていました。私《わたし》も そう 思《おも》います。"
    ],
    "questions": [
      {
        "q": "リンさんの 夢《ゆめ》は 何《なん》ですか。",
        "options": [
          "日本《にほん》の 教師《きょうし》に なること",
          "帰国《きこく》して 通訳《つうやく》に なること",
          "会社《かいしゃ》を 作《つく》ること"
        ],
        "answer": 1,
        "explain": "Đoạn 1: về nước và trở thành phiên dịch viên — それが私の夢です."
      },
      {
        "q": "リンさんが 日本《にほん》で したことが ないのは どれですか。",
        "options": [
          "京都《きょうと》への 旅行《りょこう》",
          "発表《はっぴょう》での 失敗《しっぱい》",
          "スキー (bài đọc không nhắc đến)"
        ],
        "answer": 2,
        "explain": "Bài đọc chỉ nhắc: đi Kyoto, tắm 温泉, thất bại khi 発表. Không hề nhắc スキー nên đó là việc chưa được kể là đã làm."
      },
      {
        "q": "試験《しけん》の 目標《もくひょう》は 何点《なんてん》ですか。",
        "options": [
          "百分《ひゃくてん》",
          "百二十点《ひゃくにじゅってん》",
          "七十点《ななじゅってん》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 目標は百二十点です — mục tiêu 120 điểm."
      },
      {
        "q": "リンさんは 日本語《にほんご》の 勉強《べんきょう》について 今《いま》 どう 変《か》わりましたか。",
        "options": [
          "漢字《かんじ》が 読《よ》めるように なった",
          "試験《しけん》を やめた",
          "帰国《きこく》しない ことに した"
        ],
        "answer": 0,
        "explain": "Đoạn 2: 今は読めるようになりました."
      }
    ]
  },
  {
    "title": "Kinh nghiệm của Linh ở Nhật",
    "paragraphs": [
      "私《わたし》は リンです。日本《にほん》で 多《おお》くの 経験《けいけん》が ありました。京都《きょうと》へ 旅行《りょこう》したことが あります。温泉《おんせん》にも 入《はい》ったことが あります。",
      "発表《はっぴょう》で 失敗《しっぱい》したことも あります。でも、それも いい 経験《けいけん》だと 思《おも》います。友達《ともだち》が プレゼントを くれました。私《わたし》は 友達《ともだち》に 手紙《てがみ》を あげました。",
      "日本《にほん》の 生活《せいかつ》は 初《はじ》めての ことが 多《おお》かったです。今《いま》は 日本語《にほんご》で 意見《いけん》を 言《い》うことが できるように なりました。"
    ],
    "questions": [
      {
        "q": "リンさんが 日本《にほん》で したことが あるのは どれですか。",
        "options": [
          "京都《きょうと》へ 旅行《りょこう》したこと",
          "結婚《けっこん》したこと",
          "就職《しゅうしょく》したこと"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Linh đã từng đi du lịch Kyoto và tắm suối nóng — kinh nghiệm lấy từ Bài 11."
      },
      {
        "q": "リンさんは 発表《はっぴょう》の 失敗《しっぱい》について どう 思《おも》いますか。",
        "options": [
          "忘《わす》れたいです",
          "いい 経験《けいけん》だと 思《おも》います",
          "自信《じしん》が なくなりました"
        ],
        "answer": 1,
        "explain": "Đoạn 2: Linh nghĩ lần thuyết trình thất bại cũng là một kinh nghiệm tốt."
      },
      {
        "q": "リンさんは 今《いま》、何《なに》が できるように なりましたか。",
        "options": [
          "通訳《つうやく》の 仕事《しごと》",
          "翻訳《ほんやく》",
          "日本語《にほんご》で 意見《いけん》を 言《い》うこと"
        ],
        "answer": 2,
        "explain": "Đoạn 3: giờ Linh đã có thể nói ý kiến bằng tiếng Nhật (mẫu 〜ようになりました)."
      },
      {
        "q": "リンさんは 友達《ともだち》に 何《なに》を あげましたか。",
        "options": [
          "プレゼント",
          "手紙《てがみ》",
          "ケーキ"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 私は友達に手紙をあげました."
      }
    ]
  },
  {
    "title": "Ước mơ làm thông dịch viên",
    "paragraphs": [
      "私《わたし》は リンです。来年《らいねん》の 三月《さんがつ》に 学校《がっこう》を 卒業《そつぎょう》する つもりです。その 後《あと》、日本《にほん》の 会社《かいしゃ》で 三年《さんねん》 働《はたら》く つもりです。",
      "将来《しょうらい》の 夢《ゆめ》は 通訳《つうやく》です。ベトナムへ 帰国《きこく》して、日本語《にほんご》を 使《つか》う 仕事《しごと》を したいです。先生《せんせい》は「努力《どりょく》すれば、夢《ゆめ》は かなう」と 言《い》っていました。",
      "七月《しちがつ》の 試験《しけん》の 目標《もくひょう》は 百二十点《ひゃくにじゅってん》です。合格《ごうかく》できるように、毎日《まいにち》 準備《じゅんび》しています。自信《じしん》が あります。"
    ],
    "questions": [
      {
        "q": "リンさんは 卒業《そつぎょう》の 後《あと》、どうする つもりですか。",
        "options": [
          "日本《にほん》の 会社《かいしゃ》で 三年《さんねん》 働《はたら》きます",
          "すぐ ベトナムへ 帰国《きこく》します",
          "進学《しんがく》します"
        ],
        "answer": 0,
        "explain": "Đoạn 1: sau tốt nghiệp tháng 3 năm sau, Linh dự định làm ở công ty Nhật 3 năm — đúng kế hoạch của Bài 15."
      },
      {
        "q": "リンさんの 夢《ゆめ》は 何《なん》ですか。",
        "options": [
          "教師《きょうし》",
          "通訳《つうやく》",
          "エンジニア"
        ],
        "answer": 1,
        "explain": "Đoạn 2: ước mơ của Linh là làm thông dịch viên."
      },
      {
        "q": "七月《しちがつ》の 試験《しけん》の 目標《もくひょう》は 何点《なんてん》ですか。",
        "options": [
          "百点《ひゃくてん》",
          "九十五点《きゅうじゅうごてん》",
          "百二十点《ひゃくにじゅってん》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: mục tiêu kỳ thi tháng 7 là 120 điểm — đúng mục tiêu đã chốt của Bài 15."
      },
      {
        "q": "リンさんは 七月《しちがつ》の 試験《しけん》に 向《む》けて 今《いま》 どんな 気持《きも》ちですか。",
        "options": [
          "とても 不安《ふあん》だ",
          "自信《じしん》が ある",
          "あきらめている"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 自信があります — Linh rất tự tin."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「つもりです」の意味は？",
    "options": [
      "đã từng làm",
      "dự định sẽ làm",
      "nghe nói là",
      "trông có vẻ"
    ],
    "answer": 1,
    "explain": "〜つもりです = dự định (của người nói). Đã từng là 〜たことがあります."
  },
  {
    "type": "Điền vào câu",
    "q": "京都《きょうと》へ 行《い》った ＿＿ あります。",
    "options": [
      "ことが",
      "つもりが",
      "ように",
      "とが"
    ],
    "answer": 0,
    "explain": "Kinh nghiệm: thể た + ことがあります."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「いけん」はどれですか。",
    "options": [
      "意見",
      "経験",
      "賛成",
      "自信"
    ],
    "answer": 0,
    "explain": "いけん = 意見 = ý kiến. 経験 là けいけん (kinh nghiệm)."
  },
  {
    "type": "Điền vào câu",
    "q": "友達《ともだち》が 私《わたし》に 花束《はなたば》を ＿＿。",
    "options": [
      "あげました",
      "くれました",
      "もらいました",
      "しました"
    ],
    "answer": 1,
    "explain": "Người khác tặng cho MÌNH: くれました. Chủ ngữ là 友達 (người cho)."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「帰国」の意味は？",
    "options": [
      "tốt nghiệp",
      "về nước",
      "du học",
      "xin việc"
    ],
    "answer": 1,
    "explain": "帰国 (きこく) = về nước. 卒業 là tốt nghiệp, 留学 là du học."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng với 〜と思います？",
    "options": [
      "明日は晴れますと思います",
      "明日は晴れると思います",
      "明日は晴れるを思います",
      "明日は晴れたいと思います"
    ],
    "answer": 1,
    "explain": "Trước と思います phải là thể thường: 晴れると思います."
  },
  {
    "type": "Điền vào câu",
    "q": "日本語《にほんご》が 話《はな》せる ＿＿ なりました。",
    "options": [
      "ように",
      "ことに",
      "つもりに",
      "そうに"
    ],
    "answer": 0,
    "explain": "Trở nên làm được: 〜ようになりました."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「賛成」の反対は？",
    "options": [
      "反対",
      "成功",
      "自信",
      "反対 (đáp án đúng là はんたい)"
    ],
    "answer": 0,
    "explain": "賛成 (tán thành) ↔ 反対 (phản đối) — cặp từ đối nghĩa của bài."
  },
  {
    "type": "Điền vào câu",
    "q": "来年《らいねん》、N3を 受《う》け ＿＿ と 思《おも》います。",
    "options": [
      "よう",
      "たい",
      "た",
      "ない"
    ],
    "answer": 0,
    "explain": "Thể ý chí của 受ける là 受けよう: 受けようと思います (đang tính sẽ thi)."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「そつぎょう」はどれですか。",
    "options": [
      "卒業",
      "就職",
      "進学",
      "留学"
    ],
    "answer": 0,
    "explain": "そつぎょう = 卒業 = tốt nghiệp. しゅうしょく là 就職 (xin việc)."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Muốn dời lịch thuyết trình sang tuần sau, hỏi thế nào?",
    "options": [
      "来週《らいしゅう》に 延期《えんき》できますか",
      "締《し》め切《き》りは いつですか",
      "賛成《さんせい》ですか",
      "予定《よてい》を 確認《かくにん》したいです"
    ],
    "answer": 0,
    "explain": "延期できますか = Có thể hoãn/dời lịch được không ạ?"
  },
  {
    "type": "Ngữ pháp",
    "q": "Nêu quan điểm:「毎日《まいにち》 練習《れんしゅう》すれば できると ＿＿＿。」",
    "options": [
      "思《おも》います",
      "言《い》いました",
      "そうです",
      "みたいです"
    ],
    "answer": 0,
    "explain": "〜と思います = Tôi nghĩ rằng ~."
  },
  {
    "type": "Thể ý chí",
    "q": "Dạng ý chí của 「相談《そうだん》する」 là:",
    "options": [
      "相談《そうだん》しよう",
      "相談《そうだん》させる",
      "相談《そうだん》しろ",
      "相談《そうだん》せられる"
    ],
    "answer": 0,
    "explain": "する ở thể ý chí là しよう."
  },
  {
    "type": "Tự quyết định",
    "q": "「テストの ために ゲームを しばらく やめる ＿＿ しました。」(tự quyết định)",
    "options": [
      "ことに",
      "ように",
      "はず",
      "つもり"
    ],
    "answer": 0,
    "explain": "V-ることにする = tự bản thân quyết định làm."
  },
  {
    "type": "Mong muốn",
    "q": "「友達《ともだち》に 私の 意見《いけん》も 聞《き》いて ＿＿ です。」(muốn bạn lắng nghe)",
    "options": [
      "ほしい",
      "たい",
      "あげる",
      "しまう"
    ],
    "answer": 0,
    "explain": "[Người] に V-てほしい = muốn ai đó làm gì cho mình."
  }
],
});
