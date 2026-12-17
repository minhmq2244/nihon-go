import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[13]!;

export const LESSON_14: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Mô tả nâng cao",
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
    "id": "l14-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l14v-人",
        "jp": "人",
        "reading": "ひと",
        "vi": "người / con người",
        "ex": "田中《たなか》先生《せんせい》は とても 親切《しんせつ》な 人《ひと》です。",
        "exVi": "Cô Tanaka là người rất tốt bụng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-kao",
        "jp": "顔",
        "reading": "かお",
        "vi": "khuôn mặt",
        "ex": "顔《かお》が 丸《まる》いです。",
        "exVi": "Khuôn mặt tròn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-kami",
        "jp": "髪",
        "reading": "かみ",
        "vi": "tóc",
        "ex": "髪《かみ》が 長《なが》いです。",
        "exVi": "Tóc dài.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-me",
        "jp": "目",
        "reading": "め",
        "vi": "mắt",
        "ex": "目《め》が 大《おお》きいです。",
        "exVi": "Mắt to.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-鼻",
        "jp": "鼻",
        "reading": "はな",
        "vi": "Mũi; vòi (voi)",
        "ex": "弟《おとうと》は 父親《ちちおや》に 似《に》て 鼻《はな》が 高《たか》く、くっきりした 顔立《かおだ》ちです。",
        "exVi": "Em trai giống bố nên sống mũi cao và đường nét gương mặt sắc sảo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-口",
        "jp": "口",
        "reading": "くち",
        "vi": "Miệng",
        "ex": "あの子《こ》は いつも 口《くち》元《もと》が 笑顔《えがお》で とても 親《した》しみやすいです。",
        "exVi": "Bạn ấy lúc nào khóe miệng cũng tươi cười nên rất dễ gần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-耳",
        "jp": "耳",
        "reading": "みみ",
        "vi": "Tai",
        "ex": "祖父《そふ》は 少《すこ》し 耳《みみ》が 遠《とお》いので はっきり 話《はな》すように しています。",
        "exVi": "Ông nội tai hơi nghễnh ngãng nên tôi cố gắng nói thật rõ ràng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-手",
        "jp": "手",
        "reading": "て",
        "vi": "Tay",
        "ex": "ピアニストのように 指《ゆび》が 細長《ほそなが》くて 手《て》の きれいな 人《ひと》です。",
        "exVi": "Bạn ấy có bàn tay đẹp với các ngón thon dài như nghệ sĩ piano.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-足",
        "jp": "足",
        "reading": "あし",
        "vi": "Chân",
        "ex": "モデルみたいに 背《せ》が 高《たか》くて 足《あし》が 長《なが》いです。",
        "exVi": "Dáng cao ráo chân dài như người mẫu vậy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-背",
        "jp": "背",
        "reading": "せ",
        "vi": "Chiều cao, lưng",
        "ex": "クラスで 一番《いちばん》 背《せ》が 高《たか》いので 後ろ《うしろ》から でも すぐ 見《み》つかります。",
        "exVi": "Cậu ấy cao nhất lớp nên đứng từ phía sau vẫn nhận ra ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-体",
        "jp": "体",
        "reading": "からだ",
        "vi": "Cơ thể",
        "ex": "毎日《まいにち》 水泳《すいえい》を している おかげで 体《からだ》が とても 丈夫《じょうぶ》です。",
        "exVi": "Nhờ bơi lội mỗi ngày nên cơ thể rất dẻo dai khỏe mạnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-服",
        "jp": "服",
        "reading": "ふく",
        "vi": "Quần áo, trang phục",
        "ex": "ユイは いつも シンプルで 清潔感《せいけつかん》の ある 服《ふく》を 選《えら》んでいます。",
        "exVi": "Yui luôn chọn những bộ trang phục đơn giản mà toát lên vẻ gọn gàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-靴",
        "jp": "靴",
        "reading": "くつ",
        "vi": "Giày",
        "ex": "この スニーカーは 軽《かる》くて クッションが 良《よ》いので 一日中《いちにちじゅう》 歩《ある》いても 疲《つか》れません。",
        "exVi": "Đôi giày thể thao này nhẹ và êm nên đi bộ cả ngày không mỏi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-鞄",
        "jp": "鞄",
        "reading": "かばん",
        "vi": "túi xách / cặp",
        "ex": "革《かわ》で 作《つく》られた 黒《くろ》い 鞄《かばん》は A4の 資料《しょるい》も すっぽり 入《はい》ります。",
        "exVi": "Chiếc túi da màu đen đựng gọn cả tập tài liệu khổ A4.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-megane",
        "jp": "眼鏡",
        "reading": "めがね",
        "vi": "kính mắt",
        "ex": "黒《くろ》ぶちの 眼鏡《めがね》を かけると 知性的《ちせいてき》な 印象《いんしょう》に 見《み》えます。",
        "exVi": "Đeo cặp kính gọng đen trông toát lên vẻ trí thức hẳn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-時計",
        "jp": "時計",
        "reading": "とけい",
        "vi": "Đồng hồ",
        "ex": "文字盤《もじばん》が 見《み》やすくて 薄《うす》い 銀色《ぎんいろ》の 腕時計《うでどけい》を つけている 人《ひと》が 佐藤《さとう》さんです。",
        "exVi": "Người đeo chiếc đồng hồ bạc mặt mỏng dễ nhìn chính là anh Sato.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-seikaku",
        "jp": "性格",
        "reading": "せいかく",
        "vi": "tính cách",
        "ex": "性格《せいかく》が 明《あか》るいです。",
        "exVi": "Tính cách vui vẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-気持ち",
        "jp": "気持ち",
        "reading": "きもち",
        "vi": "tâm trạng / cảm xúc",
        "ex": "友達《ともだち》の 優《やさ》しい 言葉《ことば》で 気持《きも》ちが 楽《らく》に なりました。",
        "exVi": "Nghe lời động viên của bạn tôi thấy nhẹ lòng hẳn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-笑顔",
        "jp": "笑顔",
        "reading": "えがお",
        "vi": "nụ cười / gương mặt tươi cười",
        "ex": "あの子《こ》は いつも 笑顔《えがお》が 素敵《すてき》です。",
        "exVi": "Bạn ấy lúc nào cũng có nụ cười thật rạng rỡ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-声",
        "jp": "声",
        "reading": "こえ",
        "vi": "Giọng nói, tiếng kêu (người, vật)",
        "ex": "電話《でんわ》口《ぐち》の レンくんの 声《こえ》は 落《お》ち着《つ》いていて 聞《き》き取《と》りやすいです。",
        "exVi": "Giọng Ren qua điện thoại trầm ấm và rất dễ nghe.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-話し方",
        "jp": "話し方",
        "reading": "はなしかた",
        "vi": "cách nói chuyện",
        "ex": "先生《せんせい》は 話《はな》し方《かた》が とても 丁寧《ていねい》です。",
        "exVi": "Cách nói chuyện của cô giáo rất lịch sự.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-考え方",
        "jp": "考え方",
        "reading": "かんがえかた",
        "vi": "cách suy nghĩ / tư duy",
        "ex": "国《くに》によって 考《かんが》え方《かた》が 違《ちが》います。",
        "exVi": "Cách suy nghĩ khác nhau tùy theo từng nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-趣味",
        "jp": "趣味",
        "reading": "しゅみ",
        "vi": "Sở thích",
        "ex": "鈴木《すずき》さんの 趣味《しゅみ》は カメラで 野鳥《やちょう》の 写真《しゃしん》を 撮《と》ることだそうです。",
        "exVi": "Sở thích của anh Suzuki nghe bảo là mang máy ảnh đi chụp chim hoang dã.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-特技",
        "jp": "特技",
        "reading": "とくぎ",
        "vi": "sở trường / tài lẻ",
        "ex": "私《わたし》の 特技《とくぎ》は 料理《りょうり》を 速《はや》く 作《つく》ることです。",
        "exVi": "Sở trường của tôi là nấu ăn nhanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-経験",
        "jp": "経験",
        "reading": "けいけん",
        "vi": "kinh nghiệm",
        "ex": "接客《せっきゃく》 バイトの 経験《けいけん》が 長《なが》いので 誰《だれ》に対しても《にたいしても》 丁寧《ていねい》に 話《はな》せます。",
        "exVi": "Vì có nhiều kinh nghiệm làm thêm phục vụ khách nên anh ấy nói chuyện lịch sự với tất cả mọi người.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-仕事",
        "jp": "仕事",
        "reading": "しごと",
        "vi": "Công việc, nghề nghiệp",
        "ex": "田中《たなか》さんは 細《こま》かい チェックも 忘《わす》れない、仕事《しごと》が 丁寧《ていねい》な 先輩《せんぱい》です。",
        "exVi": "Anh Tanaka là tiền bối làm việc tỉ mỉ, không bỏ sót cả chi tiết nhỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-家族",
        "jp": "家族",
        "reading": "かぞく",
        "vi": "Gia đình",
        "ex": "写真《しゃしん》を 見《み》ると 笑顔《えがお》が そっくりで 仲《なか》の 良い《よい》 家族《かぞく》だと 分《わ》かります。",
        "exVi": "Nhìn ảnh thấy nụ cười giống hệt nhau là biết ngay một gia đình rất hòa thuận.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-友達",
        "jp": "友達",
        "reading": "ともだち",
        "vi": "Bạn, bạn bè",
        "ex": "困《こま》ったとき すぐ 助《たす》けてくれる 頼《たよ》りがいの ある 友達《ともだち》が います。",
        "exVi": "Tôi có người bạn rất đáng tin cậy, lúc khó khăn là giúp đỡ ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-先生",
        "jp": "先生",
        "reading": "せんせい",
        "vi": "Thầy/cô giáo",
        "ex": "木村《きむら》 先生《せんせい》は 優《やさ》しくて、どんな 質問《しつもん》にも 分《わ》かりやすく 答《こた》えてくれます。",
        "exVi": "Thầy Kimura hiền hậu, câu hỏi nào cũng giải thích thật dễ hiểu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-学生",
        "jp": "学生",
        "reading": "がくせい",
        "vi": "Học sinh, sinh viên",
        "ex": "この クラスの 学生《がくせい》は みんな 積極的《せっきょくてき》で 質問《しつもん》が 多《おお》いです。",
        "exVi": "Học sinh lớp này ai cũng năng nổ và hay đặt câu hỏi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-店員",
        "jp": "店員",
        "reading": "てんいん",
        "vi": "Nhân viên bán hàng",
        "ex": "眼鏡《めがね》を かけて 背《せ》が 高《たか》い 店員《てんいん》さんに 聞《き》くと 親切《しんせつ》に 探《さが》してくれました。",
        "exVi": "Hỏi anh nhân viên cao đeo kính thì anh ấy nhiệt tình tìm giúp ngay.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-客",
        "jp": "客",
        "reading": "きゃく",
        "vi": "khách hàng",
        "ex": "常連《じょうれん》の お客《きゃく》さんは いつも 決《き》まった 窓際《まどぎわ》の 席《せき》を 選《えら》びます。",
        "exVi": "Vị khách quen luôn chọn chỗ ngồi quen thuộc ngay cạnh cửa sổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-物",
        "jp": "物",
        "reading": "もの",
        "vi": "đồ vật",
        "ex": "机《つくえ》の 上《うえ》に いろいろ 物《もの》が 置《お》いてあります。",
        "exVi": "Trên bàn đặt rất nhiều đồ vật.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-形",
        "jp": "形",
        "reading": "かたち",
        "vi": "hình dáng / kiểu dáng",
        "ex": "この 鞄《かばん》は 形《かたち》が きれいですね。",
        "exVi": "Chiếc cặp này kiểu dáng đẹp quá nhỉ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-色",
        "jp": "色",
        "reading": "いろ",
        "vi": "màu sắc",
        "ex": "この シャツは 落《お》ち着《つ》いた 紺色《こんいろ》なので スーツにも 合《あ》います。",
        "exVi": "Chiếc áo sơ mi màu xanh than nhã nhặn này mặc với vest cũng rất hợp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-大きさ",
        "jp": "大きさ",
        "reading": "おおきさ",
        "vi": "kích thước / độ lớn",
        "ex": "スマホと 同《おな》じぐらいの 大《おお》きさで ポケットに すっぽり 収《おさ》まります。",
        "exVi": "Kích thước cỡ bằng chiếc điện thoại nên bỏ gọn lọt vào túi áo.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-重さ",
        "jp": "重さ",
        "reading": "おもさ",
        "vi": "trọng lượng / cân nặng",
        "ex": "わずか 900グラムの 重《おも》さなので 片手《かたて》で 楽々《らくらく》 持《も》てます。",
        "exVi": "Trọng lượng chỉ 900 gram nên cầm một tay nhẹ tênh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-長さ",
        "jp": "長さ",
        "reading": "ながさ",
        "vi": "độ dài / chiều dài",
        "ex": "この ズボンの 長《なが》さは ちょうど いいです。",
        "exVi": "Chiều dài chiếc quần này rất vừa vặn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-値段",
        "jp": "値段",
        "reading": "ねだん",
        "vi": "giá tiền",
        "ex": "見《み》た目《め》は 高級《こうきゅう》そうですが、実《じつ》は 値段《ねだん》も 思《おも》ったより 手頃《てごろ》です。",
        "exVi": "Nhìn bề ngoài trông sang trọng vậy thôi chứ giá thật ra cũng khá mềm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-品質",
        "jp": "品質",
        "reading": "ひんしつ",
        "vi": "chất lượng",
        "ex": "日本製《にほんせい》の 靴《くつ》は 品質《ひんしつ》が いいです。",
        "exVi": "Giày sản xuất tại Nhật chất lượng rất tốt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-場所",
        "jp": "場所",
        "reading": "ばしょ",
        "vi": "địa điểm / vị trí",
        "ex": "静《しず》かで 勉強《べんきょう》しやすい 場所《ばしょ》を 探《さが》しています。",
        "exVi": "Tôi đang tìm nơi yên tĩnh dễ học bài.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-景色",
        "jp": "景色",
        "reading": "けしき",
        "vi": "Phong cảnh, cảnh sắc",
        "ex": "展望台《てんぼうだい》から 見下《みお》ろす 夜《よる》の 景色《けしき》は 宝石箱《ほうせきばこ》の ようです。",
        "exVi": "Cảnh đêm nhìn xuống từ đài quan sát lung linh như hộp trang sức.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-天気",
        "jp": "天気",
        "reading": "てんき",
        "vi": "Thời tiết",
        "ex": "雲《くも》一《ひと》つない 晴《は》れの 天気《てんき》で 写真《しゃしん》が とても きれいに 撮《と》れました。",
        "exVi": "Trời nắng trong vắt không một gợn mây nên chụp ảnh nét căng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-季節",
        "jp": "季節",
        "reading": "きせつ",
        "vi": "Mùa / Mùa (trong 4 mùa)",
        "ex": "緑《みどり》が 鮮《あざ》やかで 過《す》ごしやすい 5月《ごがつ》が 一番《いちばん》 好《す》きな 季節《きせつ》です。",
        "exVi": "Tháng Năm cây cối xanh mướt và dễ chịu là mùa tôi yêu thích nhất.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-味",
        "jp": "味",
        "reading": "あじ",
        "vi": "hương vị",
        "ex": "この 味噌汁《みそしる》は ちょうど いい 味《あじ》です。",
        "exVi": "Món súp miso này vị rất vừa miệng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-匂い",
        "jp": "匂い",
        "reading": "におい",
        "vi": "mùi hương",
        "ex": "食堂《しょくどう》から いい 匂《にお》いが します。",
        "exVi": "Từ nhà ăn bay ra mùi thơm rất hấp dẫn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-音",
        "jp": "音",
        "reading": "おと",
        "vi": "Âm thanh, tiếng động (vật)",
        "ex": "この キーボードは 打《う》った ときの 音《おと》が 小《ちい》さくて 図書館《としょかん》でも 使《つか》いやすいです。",
        "exVi": "Chiếc bàn phím này gõ tiếng rất êm nên dùng ở thư viện cũng tiện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-光",
        "jp": "光",
        "reading": "ひかり",
        "vi": "ánh sáng",
        "ex": "朝《あさ》の 光《ひかり》が 窓《まど》から 入《はい》ってきます。",
        "exVi": "Ánh nắng buổi sáng chiếu qua cửa sổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-影",
        "jp": "影",
        "reading": "かげ",
        "vi": "bóng râm / cái bóng",
        "ex": "木《き》の 影《かげ》に 入《はい》ると 涼《すず》しいです。",
        "exVi": "Đứng vào bóng râm dưới tán cây thấy mát mẻ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-印象",
        "jp": "印象",
        "reading": "いんしょう",
        "vi": "ấn tượng",
        "ex": "初《はじ》めて 会《あ》った ときの 印象《いんしょう》が よかった。",
        "exVi": "Ấn tượng lần đầu gặp rất tốt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-特徴",
        "jp": "特徴",
        "reading": "とくちょう",
        "vi": "đặc trưng / điểm nổi bật",
        "ex": "この 町《まち》の 特徴《とくちょう》は 海《うみ》が 近《ちか》いことです。",
        "exVi": "Đặc trưng của thị trấn này là gần biển.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-違い",
        "jp": "違い",
        "reading": "ちがい",
        "vi": "điểm khác nhau",
        "ex": "二つの 言葉《ことば》の 違《ちが》いを 教《おし》えてください。",
        "exVi": "Hãy chỉ cho tôi sự khác nhau giữa hai từ này.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-共通点",
        "jp": "共通点",
        "reading": "きょうつうてん",
        "vi": "điểm chung",
        "ex": "二人《ふたり》には 音楽《おんがく》が 好《す》きという 共通点《きょうつうてん》が あります。",
        "exVi": "Hai người có điểm chung là cùng thích âm nhạc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-理由",
        "jp": "理由",
        "reading": "りゆう",
        "vi": "lý do",
        "ex": "この パソコンを 選《えら》んだ 理由《りゆう》は 軽《かる》さと バッテリーの 長持《ながも》ちです。",
        "exVi": "Lý do tôi chọn chiếc laptop này là nhẹ và pin trụ lâu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-例",
        "jp": "例",
        "reading": "れい",
        "vi": "ví dụ",
        "ex": "デザインと 機能性《きのうせい》の 両方《りょうほう》が 優《すぐ》れた 製品《せいひん》の 例《れい》を いくつか 挙《あ》げます。",
        "exVi": "Tôi nêu vài ví dụ về những sản phẩm xuất sắc cả thiết kế lẫn tính năng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-写真",
        "jp": "写真",
        "reading": "しゃしん",
        "vi": "Bức ảnh",
        "ex": "ネットで 見《み》た 商品《しょうひん》の 写真《しゃしん》と 実物《じつぶつ》の 色《いろ》が 少《すこ》し 違《ちが》いました。",
        "exVi": "Màu thực tế của sản phẩm hơi khác chút so với ảnh chụp trên mạng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-絵",
        "jp": "絵",
        "reading": "え",
        "vi": "bức tranh / nét vẽ",
        "ex": "色鉛筆《いろえんぴつ》で 描《か》いた ような 優《やさ》しい 雰囲気《ふんいき》の 絵《え》が 飾《かざ》ってあります。",
        "exVi": "Trên tường có treo bức tranh nét vẽ dịu nhẹ như bằng bút chì màu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-音楽",
        "jp": "音楽",
        "reading": "おんがく",
        "vi": "Âm nhạc",
        "ex": "集中《しゅうちゅう》したいときは 歌詞《かし》の ない 静《しず》かな 音楽《おんがく》を 聞《き》きます。",
        "exVi": "Khi muốn tập trung tôi nghe nhạc không lời nhẹ nhàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-映画",
        "jp": "映画",
        "reading": "えいが",
        "vi": "Điện ảnh, phim ảnh",
        "ex": "最後《さいご》の シーンが 感動的《かんどうてき》で、友達《ともだち》にも 勧《すす》めたい 映画《えいが》です。",
        "exVi": "Bộ phim có cảnh kết rất cảm động, muốn giới thiệu cho bạn bè cùng xem.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-本",
        "jp": "本",
        "reading": "ほん",
        "vi": "Sách",
        "ex": "説明《せつめい》が 短《みじか》くて イラストも 多《おお》い、初心《しょしん》者《しゃ》にも 読《よ》みやすい 本《ほん》です。",
        "exVi": "Cuốn sách này giải thích ngắn gọn nhiều hình minh họa, người mới cũng dễ đọc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-料理",
        "jp": "料理",
        "reading": "りょうり",
        "vi": "Nấu ăn, món ăn / Món ăn; việc nấu ăn",
        "ex": "この 店《みせ》の 料理《りょうり》は 見た《みた》目《め》が 華《はな》やかで 味《あじ》も さっぱりしています。",
        "exVi": "Món ăn quán này trình bày bắt mắt mà vị cũng thanh nhẹ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14v-スポーツ",
        "jp": "スポーツ",
        "reading": "スポーツ",
        "vi": "Thể thao",
        "ex": "屋内《おくない》で 雨《あめ》の日《ひ》でも 楽《たの》しめる バドミントンは 手軽《てがる》な スポーツです。",
        "exVi": "Cầu lông chơi trong nhà ngày mưa cũng được là môn thể thao nhẹ nhàng tiện lợi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l14-exp-kizu",
        "jp": "傷",
        "reading": "きず",
        "vi": "vết xước / vết trầy",
        "ex": "かばんの 角《かど》に 少《すこ》し 傷《きず》が ついています。",
        "exVi": "Ở góc cặp sách có một vết xước nhỏ.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l14-exp-yogore",
        "jp": "汚れ",
        "reading": "よごれ",
        "vi": "vết bẩn",
        "ex": "シャツの 襟《えり》に 汚《よご》れが 残《のこ》っています。",
        "exVi": "Trên cổ áo sơ mi vẫn còn vết bẩn.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l14-exp-chuuouhin",
        "jp": "中古品",
        "reading": "ちゅうこひん",
        "vi": "đồ cũ / hàng đã qua sử dụng",
        "ex": "新品《しんぴん》より 中古品《ちゅうこひん》の ほうが 半額《はんがく》くらい 安《やす》いです。",
        "exVi": "Đồ cũ rẻ hơn đồ mới khoảng một nửa.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l14v-exp-1",
        "isExpanded": true,
        "jp": "見た目",
        "reading": "みため",
        "vi": "vẻ bề ngoài / ngoại hình",
        "ex": "この バッグは 見た目《みため》が スリムなのに 中《なか》には たくさん 入《はい》ります。",
        "exVi": "Chiếc túi này nhìn bề ngoài mảnh gọn vậy mà bên trong đựng được nhiều đồ ghê.",
        "layer": "core"
      },
      {
        "id": "l14v-exp-2",
        "isExpanded": true,
        "jp": "使い心地",
        "reading": "つかいごこち",
        "vi": "cảm giác thoải mái khi sử dụng",
        "ex": "レビューでも 好評《こうひょう》で 実際《じっさい》の 使《つか》い心地《ごこち》も とても 良《よ》いです。",
        "exVi": "Đánh giá trên mạng khen nhiều mà dùng thực tế cảm giác cũng rất thích.",
        "layer": "n4"
      },
      {
        "id": "l14v-exp-3",
        "isExpanded": true,
        "jp": "手触り",
        "reading": "てざわり",
        "vi": "cảm giác khi chạm vào bằng tay (chất liệu)",
        "ex": "この ウールの マフラーは ふわふわで 手触《てざわ》りが やわらかいです。",
        "exVi": "Chiếc khăn len này mềm mại sờ vào cực kỳ êm tay.",
        "layer": "n4"
      },
      {
        "id": "l14v-exp-4",
        "isExpanded": true,
        "jp": "デザイン",
        "reading": "デザイン",
        "vi": "thiết kế / kiểu dáng",
        "ex": "白《しろ》を 基調《きちょう》とした 飽《あ》きの 来《こ》ない シンプルな デザインが 好《す》きです。",
        "exVi": "Tôi thích kiểu thiết kế tối giản tông trắng dùng lâu không chán.",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l14-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l14v-美しい",
        "jp": "美しい",
        "reading": "うつくしい",
        "vi": "đẹp đẽ / mỹ lệ",
        "ex": "ガラスの コップは 光《ひかり》に 当《あ》たると 透明感《とうめいかん》が あって 美《うつく》しいです。",
        "exVi": "Chiếc cốc thủy tinh gặp ánh nắng trong suốt đẹp lung linh.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-きれいな",
        "jp": "きれいな",
        "reading": "きれい",
        "vi": "Đẹp, sạch",
        "ex": "文字《もじ》の バランスが 整《ととの》っていて とても きれいな 手書《てが》き メモですね。",
        "exVi": "Chữ viết cân đối ngay ngắn, tờ ghi chú viết tay trông đẹp thật đấy.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-かわいい",
        "jp": "かわいい",
        "reading": "かわいい",
        "vi": "Dễ thương",
        "ex": "丸《まる》い 形《かたち》で パステルカラーの マグカップが とても かわいいです。",
        "exVi": "Chiếc cốc sứ dáng tròn màu pastel trông dễ thương quá.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-かっこいい",
        "jp": "かっこいい",
        "reading": "かっこいい",
        "vi": "Ngầu, đẹp trai",
        "ex": "シンプルな 黒《くろ》い レザーの ジャケットを 着《き》た 彼《かれ》は とても かっこいいです。",
        "exVi": "Anh ấy mặc chiếc áo khoác da đen tối giản trông ngầu ghê.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-yasashii",
        "jp": "優しい",
        "reading": "やさしい",
        "vi": "hiền hậu / tử tế (khác với dễ)",
        "ex": "困《こま》っている 人《ひと》を 見《み》ると すぐ 声《こえ》を かける 優《やさ》しい 性格《せいかく》です。",
        "exVi": "Thấy ai gặp khó khăn là hỏi thăm giúp ngay, tính cách rất tử tế.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-厳しい",
        "jp": "厳しい",
        "reading": "きびしい",
        "vi": "Nghiêm khắc",
        "ex": "時間《じかん》には 厳《きび》しい 先生《せんせい》ですが、普段《ふだん》は 冗談《じょうだん》も 言う《いう》 おもしろい 方《かた》です。",
        "exVi": "Thầy khá nghiêm về giờ giấc nhưng bình thường cũng hay đùa vui tính lắm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-akarui",
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "vui vẻ, hoạt bát (tính cách) / sáng (phòng)",
        "ex": "明《あか》るい 性格《せいかく》です。",
        "exVi": "Tính cách vui vẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-暗い",
        "jp": "暗い",
        "reading": "くらい",
        "vi": "Tối",
        "ex": "夕方《ゆうがた》 遅《おそ》くの 公園《こうえん》の 裏道《うらみち》は 街灯《がいとう》が 少なくて 暗《くら》い 印象《いんしょう》です。",
        "exVi": "Con đường nhỏ sau công viên lúc xế chiều ít đèn nên cảm giác hơi tối.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-静かな",
        "jp": "静かな",
        "reading": "しずか",
        "vi": "Trầm, yên lặng",
        "ex": "人前《ひとまえ》では 静《しず》かで 落《お》ち着《つ》いた 性格《せいかく》ですが、話《はな》すと とても 優《やさ》しいです。",
        "exVi": "Trước đám đông cậu ấy điềm đạm ít nói nhưng trò chuyện cùng thấy rất tốt bụng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-nigiyaka",
        "jp": "にぎやかな",
        "reading": "にぎやか",
        "vi": "nhộn nhịp / đông vui",
        "ex": "にぎやかな 町《まち》です。",
        "exVi": "Là khu phố nhộn nhịp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-majime",
        "jp": "真面目な",
        "reading": "まじめ",
        "vi": "nghiêm túc / chăm chỉ, đứng đắn",
        "ex": "真面目《まじめ》に 勉強《べんきょう》します。",
        "exVi": "Tôi học hành nghiêm túc.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-genki",
        "jp": "元気な",
        "reading": "げんき",
        "vi": "khỏe mạnh / tràn đầy sức sống (ôn Bài 7)",
        "ex": "元気《げんき》な 子供《こども》です。",
        "exVi": "Là đứa trẻ khỏe mạnh.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-健康な",
        "jp": "健康な",
        "reading": "けんこうな",
        "vi": "khỏe mạnh / tốt cho sức khỏe",
        "ex": "早寝《はやね》 早起《はやお》きと 適度《てきど》な 運動《うんどう》のおかげで とても 健康《けんこう》で 顔色《かおいろ》が 良《よ》いです。",
        "exVi": "Nhờ ngủ sớm dậy sớm và tập đều nên cậu ấy rất khỏe mạnh sắc mặt hồng hào.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "両手《りょうて》が 空《あ》いて ポケットも 多《おお》い リュックは 通学《つうがく》に 便利《べんり》な 形《かたち》です。",
        "exVi": "Ba lô nhiều ngăn giúp rảnh cả hai tay là kiểu rất tiện đi học.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-fuben",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "ファスナーが 固《かた》くて 片手《かたて》で 開《あ》けられないのは 少《すこ》し 不便《ふべん》です。",
        "exVi": "Khóa kéo hơi cứng không mở bằng một tay được nên hơi bất tiện chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-有名な",
        "jp": "有名な",
        "reading": "ゆうめい",
        "vi": "nổi tiếng",
        "ex": "京都《きょうと》の 清水寺《きよみずでら》は 世界《せかい》中《じゅう》で 知《し》られている 有名《ゆうめい》な お寺《てら》です。",
        "exVi": "Chùa Kiyomizu ở Kyoto là ngôi chùa nổi tiếng khắp thế giới.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-ninki",
        "jp": "人気な",
        "reading": "にんき",
        "vi": "sự được yêu thích / nổi tiếng trong nhóm",
        "ex": "人気《にんき》が あります。",
        "exVi": "Được mọi người yêu thích.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "アイコンが 大き《おおき》くて わかりやすいので 機械《きかい》の 操作《そうさ》が 簡単《かんたん》です。",
        "exVi": "Biểu tượng lớn dễ nhìn nên thao tác thiết bị rất đơn giản.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-難しい",
        "jp": "難しい",
        "reading": "むずかしい",
        "vi": "Khó",
        "ex": "似《に》ている 漢字《かんじ》の 違《ちが》いを 言葉《ことば》だけで 説明《せつめい》するのは 難《むずか》しいです。",
        "exVi": "Chỉ dùng lời nói giải thích sự khác nhau giữa các chữ Hán giống nhau khá khó.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l14v-丈夫な",
        "jp": "丈夫な",
        "reading": "じょうぶな",
        "vi": "bền / chắc chắn",
        "ex": "この 鞄《かばん》は 軽《かる》くて 丈夫《じょうぶ》です。",
        "exVi": "Chiếc cặp này nhẹ và bền.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-派手な",
        "jp": "派手な",
        "reading": "はでな",
        "vi": "sặc sỡ / nổi bật",
        "ex": "赤《あか》い ジャケットは 少《すこ》し 派手《はで》です。",
        "exVi": "Áo khoác đỏ hơi sặc sỡ một chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-地味な",
        "jp": "地味な",
        "reading": "じみな",
        "vi": "giản dị / trầm",
        "ex": "仕事《しごと》用《よう》に 地味《じみ》な 色《いろ》の シャツを 選《えら》びます。",
        "exVi": "Tôi chọn áo sơ mi màu trầm để đi làm.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l14v-exp-5",
        "isExpanded": true,
        "jp": "おしゃれな",
        "reading": "おしゃれな",
        "vi": "thời trang / có gu thẩm mỹ",
        "ex": "駅前《えきまえ》の 裏《うら》通《どお》りに 観葉植物《かんようしょくぶつ》が 多《おお》い おしゃれな カフェが できました。",
        "exVi": "Trong con phố nhỏ phía sau ga mới mở quán cà phê nhiều cây xanh rất có gu.",
        "layer": "core"
      },
      {
        "id": "l14v-exp-6",
        "isExpanded": true,
        "jp": "ちょうどいい",
        "reading": "ちょうどいい",
        "vi": "vừa vặn / vừa đúng độ",
        "ex": "大きすぎず 小さすぎず、普段使《ふだんづか》いに ちょうどいい サイズです。",
        "exVi": "Không quá to cũng không quá nhỏ, kích cỡ vừa vặn để dùng hàng ngày.",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l14-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l14v-とても",
        "jp": "とても",
        "reading": "とても",
        "vi": "Rất",
        "ex": "彼女《かのじょ》の 日本語《にほんご》は 発音《はつおん》が きれいで とても 自然《しぜん》に 聞《き》こえます。",
        "exVi": "Tiếng Nhật của cô ấy phát âm chuẩn nghe rất tự nhiên.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "写真《しゃしん》より 実物《じつぶつ》の ほうが 少《すこ》し 色《いろ》が 濃《こ》いように 感《かん》じます。",
        "exVi": "So với ảnh chụp thì màu ngoài đời thật đậm hơn một chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "小《ちい》さく 見える《みえる》 カバンですが 中《なか》に ポケットが たくさん ついています。",
        "exVi": "Nhìn ngoài tưởng nhỏ nhưng bên trong túi có rất nhiều ngăn phụ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / kỹ",
        "ex": "実物《じつぶつ》の 傷《きず》や 汚《よご》れが ないか よく 見《み》て 確《たし》かめます。",
        "exVi": "Tôi soi kỹ món đồ thật xem có vết trầy hay vết bẩn nào không.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "真面目《まじめ》に 見《み》えますが、時々《ときどき》 ユニークな 冗談《じょうだん》を 言《い》って みんなを 笑《わら》わせます。",
        "exVi": "Trông nghiêm túc thế thôi chứ thỉnh thoảng cậu ấy đùa duyên làm cả nhóm cười.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "説明《せつめい》が 上手《じょうず》なので 聞《き》いた 人《ひと》も すぐ イメージできました。",
        "exVi": "Vì cậu ấy miêu tả khéo nên người nghe hình dung ra được ngay lập tức.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "去年の《きょねんの》 写真《しゃしん》と 見比《みくら》べると 髪《かみ》が もう だいぶ 伸《の》びましたね。",
        "exVi": "So với ảnh năm ngoái thì tóc đã dài ra nhiều rồi nhỉ.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "デザインは 良《よ》いのですが 使い《つかい》方《かた》が まだ よく 分《わ》かりません。",
        "exVi": "Thiết kế đẹp đấy nhưng cách sử dụng tôi vẫn chưa nắm rõ hết.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-だんだん",
        "jp": "だんだん",
        "reading": "だんだん",
        "vi": "Dần dần",
        "ex": "使《つか》い続《つづ》けるうちに 革《かわ》の 財布《さいふ》が だんだん 手《て》に なじんできます。",
        "exVi": "Dùng dần dà chiếc ví da mềm mại vừa vặn tay hơn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l14v-なかなか",
        "jp": "なかなか",
        "reading": "なかなか",
        "vi": "mãi mà không / khá là",
        "ex": "同じ《おなじ》 形《かたち》で 色《いろ》だけ 違《ちが》う 靴《くつ》が なかなか 見《み》つかりません。",
        "exVi": "Tìm mãi không thấy đôi giày cùng dáng mà khác màu.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l14-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l14v-どんな人ですか",
        "jp": "どんな人ですか",
        "reading": "どんなひとですか",
        "vi": "là người như thế nào",
        "ex": "新《あたら》しい 店長《てんちょう》は どんな 人《ひと》ですか。",
        "exVi": "Cửa hàng trưởng mới là người thế nào vậy?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l14v-どんな物ですか",
        "jp": "どんな物ですか",
        "reading": "どんなものですか",
        "vi": "là đồ vật thế nào",
        "ex": "なくした 鞄《かばん》は どんな 物《もの》ですか。",
        "exVi": "Chiếc cặp bị mất trông như thế nào ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l14v-どう違いますか",
        "jp": "どう違いますか",
        "reading": "どうちがいますか",
        "vi": "khác nhau thế nào ạ",
        "ex": "Aと Bは どう 違《ちが》いますか。",
        "exVi": "A và B khác nhau như thế nào ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l14v-もう少し詳しく教えてください",
        "jp": "もう少し詳しく教えてください",
        "reading": "もうすこしくわしくおしえてください",
        "vi": "xin giải thích chi tiết hơn một chút",
        "ex": "そこを もう少《すこ》し 詳《くわ》しく 教《おし》えてください。",
        "exVi": "Chỗ đó xin giảng kỹ hơn một chút giúp em.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l14v-例えばどうですか",
        "jp": "例えばどうですか",
        "reading": "たとえばどうですか",
        "vi": "ví dụ như thế nào ạ",
        "ex": "たとえば どんな 料理《りょうり》が 辛《から》いですか。",
        "exVi": "Ví dụ như món ăn nào cay ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l14v-写真を見せてください",
        "jp": "写真を見せてください",
        "reading": "しゃしんをみせてください",
        "vi": "hãy cho tôi xem ảnh",
        "ex": "その 部屋《へや》の 写真《しゃしん》を 見《み》せてください。",
        "exVi": "Cho tôi xem ảnh của căn phòng đó với.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l14v-説明してください",
        "jp": "説明してください",
        "reading": "せつめいしてください",
        "vi": "hãy giải thích giúp tôi",
        "ex": "この グラフの 意味《いみ》を 説明《せつめい》してください。",
        "exVi": "Hãy giải thích ý nghĩa của biểu đồ này.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l14v-どんな感じですか",
        "jp": "どんな感じですか",
        "reading": "どんなかんじですか",
        "vi": "cảm giác / trông như thế nào",
        "ex": "「新《あたら》しい アルバイト先《さき》は どんな 感《かん》じですか。」",
        "exVi": "Chỗ làm thêm mới thấy thế nào?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l14v-例えば",
        "jp": "例えば",
        "reading": "たとえば",
        "vi": "ví dụ như / chẳng hạn",
        "ex": "人《ひと》の 優《やさ》しさは 例《たと》えば 困《こま》ったときに 気づ《きづ》く 一言《ひとこと》に 表《あらわ》れます。",
        "exVi": "Sự tử tế của một người chẳng hạn thể hiện qua lời hỏi thăm đúng lúc khó khăn.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l14v-つまり",
        "jp": "つまり",
        "reading": "つまり",
        "vi": "tóm lại / nghĩa là",
        "ex": "軽《かる》くて 壊《こわ》れにくい。つまり、長《なが》く 使《つか》える 一生物《いっしょうもの》の 道具《どうぐ》です。",
        "exVi": "Vừa nhẹ vừa khó hỏng. Tóm lại là một món đồ dùng bền lâu.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l14v-要するに",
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
        "id": "l14v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "品物《しなもの》の 違い《ちがい》を 丁寧《ていねい》に 比べ《くらべ》て 教えて《おしえて》いただき ありがとうございました。",
        "exVi": "Cảm ơn anh/chị đã so sánh và giải thích kỹ sự khác nhau giữa các mẫu.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l14-exp-phr-2",
        "jp": "思っていたよりずっと便利です",
        "reading": "おもっていたよりずっとべんりです",
        "vi": "Tiện lợi hơn hẳn so với tôi tưởng.",
        "ex": "この アプリは 思《おも》っていたより ずっと 使《つか》いやすいです。",
        "exVi": "Ứng dụng này dễ dùng hơn hẳn mình nghĩ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l14v-exp-7",
        "isExpanded": true,
        "jp": "写真で見るより実物がきれいです",
        "reading": "しゃしんでみるよりじつぶつがきれいです",
        "vi": "Ngoài đời đẹp hơn nhìn qua ảnh",
        "ex": "友達《ともだち》に 桜《さくら》を 見《み》せながら「写真《しゃしん》で 見《み》るより 実物《じつぶつ》が きれいですね」と 話《はな》しました。",
        "exVi": "Đứng ngắm hoa anh đào tôi bảo bạn ‘Nhìn ngoài đời đẹp hơn xem trên ảnh nhiều’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l14-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l14v-shinchou",
        "jp": "身長",
        "reading": "しんちょう",
        "vi": "chiều cao (của người)",
        "ex": "身長《しんちょう》は 百七十五《ひゃくななじゅうご》センチです。",
        "exVi": "Chiều cao là 175 cm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-se-ga-takai",
        "jp": "背が高い",
        "reading": "せがたかい",
        "vi": "cao (người cao)",
        "ex": "山田《やまだ》さんは 背《せ》が 高《たか》いです。",
        "exVi": "Bạn Yamada cao.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-se-ga-hikui",
        "jp": "背が低い",
        "reading": "せがひくい",
        "vi": "thấp (người thấp)",
        "ex": "私《わたし》は 背《せ》が 低《ひく》いです。",
        "exVi": "Tôi thấp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-kamigata",
        "jp": "髪型",
        "reading": "かみがた",
        "vi": "kiểu tóc",
        "ex": "髪型《かみがた》が 変《か》わりました。",
        "exVi": "Kiểu tóc đã thay đổi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-wakai",
        "jp": "若い",
        "reading": "わかい",
        "vi": "trẻ",
        "ex": "先生《せんせい》は 若《わか》いです。",
        "exVi": "Cô giáo trẻ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-shinsetsu",
        "jp": "親切",
        "reading": "しんせつ",
        "vi": "tốt bụng / nhiệt tình giúp người",
        "ex": "親切《しんせつ》に 教《おし》えてくれました。",
        "exVi": "Đã chỉ cho tôi một cách nhiệt tình.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-sunao",
        "jp": "素直",
        "reading": "すなお",
        "vi": "ngoan / thật thà, dễ bảo",
        "ex": "素直《すなお》な 学生《がくせい》です。",
        "exVi": "Là học sinh ngoan.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l14v-ganko",
        "jp": "頑固",
        "reading": "がんこ",
        "vi": "cứng đầu / bướng",
        "ex": "少《すこ》し 頑固《がんこ》です。",
        "exVi": "Hơi cứng đầu một chút.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l14v-youki",
        "jp": "陽気",
        "reading": "ようき",
        "vi": "vui tươi / hoạt bát cởi mở",
        "ex": "陽気《ようき》な 友達《ともだち》です。",
        "exVi": "Là người bạn vui tươi.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l14v-hazukashii",
        "jp": "恥ずかしい",
        "reading": "はずかしい",
        "vi": "xấu hổ / ngại ngùng",
        "ex": "人《ひと》の 前《まえ》で 話《はな》すと 恥《は》ずかしいです。",
        "exVi": "Nói trước mọi người thì tôi xấu hổ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-karui",
        "jp": "軽い",
        "reading": "かるい",
        "vi": "nhẹ (trọng lượng)",
        "ex": "この 鞄《かばん》は 軽《かる》いです。",
        "exVi": "Cái cặp này nhẹ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-omoi",
        "jp": "重い",
        "reading": "おもい",
        "vi": "nặng",
        "ex": "荷物《にもつ》が 重《おも》いです。",
        "exVi": "Hành lý nặng.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-atsui-mono",
        "jp": "厚い",
        "reading": "あつい",
        "vi": "dày (sách, áo, tường...)",
        "ex": "冬《ふゆ》用《よう》の 厚《あつ》い ウールの コートは 風《かぜ》を 通《とお》しません。",
        "exVi": "Áo khoác len dày dành cho mùa đông cản gió rất tốt.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-usui",
        "jp": "薄い",
        "reading": "うすい",
        "vi": "mỏng / nhạt (màu, vị)",
        "ex": "薄《うす》い セーターです。",
        "exVi": "Là áo len mỏng.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-katai",
        "jp": "硬い",
        "reading": "かたい",
        "vi": "cứng",
        "ex": "硬《かた》い パンです。",
        "exVi": "Là bánh mì cứng.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-yawarakai",
        "jp": "柔らかい",
        "reading": "やわらかい",
        "vi": "mềm",
        "ex": "柔《やわ》らかい ベッドです。",
        "exVi": "Là chiếc giường mềm.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-marui",
        "jp": "丸い",
        "reading": "まるい",
        "vi": "tròn",
        "ex": "丸《まる》い テーブルです。",
        "exVi": "Là cái bàn tròn.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-shikakui",
        "jp": "四角い",
        "reading": "しかくい",
        "vi": "vuông",
        "ex": "四角《しかく》い 箱《はこ》です。",
        "exVi": "Là cái hộp vuông.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-nagai",
        "jp": "長い",
        "reading": "ながい",
        "vi": "dài",
        "ex": "長《なが》い 髪《かみ》です。",
        "exVi": "Là mái tóc dài.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-semai",
        "jp": "狭い",
        "reading": "せまい",
        "vi": "hẹp / chật",
        "ex": "路地《ろじ》が 狭《せま》い ので 大きな《おおきな》 スーツケースを 転《ころ》がすのは 大変《たいへん》です。",
        "exVi": "Con hẻm hơi hẹp nên kéo chiếc va li to hơi vất vả.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-natsukashii",
        "jp": "懐かしい",
        "reading": "なつかしい",
        "vi": "hoài niệm / gợi nhớ kỷ niệm xưa",
        "ex": "懐《なつ》かしい 景色《けしき》です。",
        "exVi": "Là phong cảnh gợi nhớ kỷ niệm.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-mezurashii",
        "jp": "珍しい",
        "reading": "めずらしい",
        "vi": "hiếm / lạ, ít thấy",
        "ex": "珍《めずら》しい 花《はな》です。",
        "exVi": "Là bông hoa hiếm lạ.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-shinsen",
        "jp": "新鮮",
        "reading": "しんせん",
        "vi": "tươi mới (đồ ăn, không khí)",
        "ex": "新鮮《しんせん》な 魚《さかな》です。",
        "exVi": "Là cá tươi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-futsuu",
        "jp": "普通",
        "reading": "ふつう",
        "vi": "bình thường / phổ thông",
        "ex": "普通《ふつう》の 大《おお》きさです。",
        "exVi": "Kích cỡ bình thường.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l14v-shizen",
        "jp": "自然",
        "reading": "しぜん",
        "vi": "thiên nhiên / tự nhiên",
        "ex": "自然《しぜん》が 多《おお》い 場所《ばしょ》です。",
        "exVi": "Là nơi nhiều thiên nhiên.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l14v-inaka",
        "jp": "田舎",
        "reading": "いなか",
        "vi": "nông thôn / quê",
        "ex": "田舎《いなか》は 静《しず》かです。",
        "exVi": "Quê thì yên tĩnh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-tokai",
        "jp": "都会",
        "reading": "とかい",
        "vi": "thành thị / đô thị",
        "ex": "都会《とかい》は 便利《べんり》です。",
        "exVi": "Thành thị thì tiện lợi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-hiroi",
        "jp": "広い",
        "reading": "ひろい",
        "vi": "rộng (ôn Bài 4)",
        "ex": "広《ひろ》い 公園《こうえん》です。",
        "exVi": "Là công viên rộng.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-ureshii",
        "jp": "嬉しい",
        "reading": "うれしい",
        "vi": "vui mừng (vì việc tốt xảy ra với mình)",
        "ex": "合格《ごうかく》して 嬉《うれ》しいです。",
        "exVi": "Đỗ rồi nên tôi vui mừng.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-kanashii",
        "jp": "悲しい",
        "reading": "かなしい",
        "vi": "buồn (vì chuyện đau lòng)",
        "ex": "悲《かな》しい 映画《えいが》でした。",
        "exVi": "Là bộ phim buồn.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-sabishii",
        "jp": "寂しい",
        "reading": "さびしい",
        "vi": "cô đơn / vắng vẻ buồn",
        "ex": "一人《ひとり》で 寂《さび》しいです。",
        "exVi": "Một mình thì cô đơn.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l14v-shinpai",
        "jp": "心配",
        "reading": "しんぱい",
        "vi": "lo lắng / sự lo lắng",
        "ex": "試験《しけん》が 心配《しんぱい》です。",
        "exVi": "Tôi lo về kỳ thi.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-anshin",
        "jp": "安心",
        "reading": "あんしん",
        "vi": "yên tâm / sự yên tâm",
        "ex": "無事《ぶじ》で 安心《あんしん》しました。",
        "exVi": "Bình an nên tôi yên tâm.",
        "category": "Tính từ",
        "adjectiveType": "な",
        "layer": "reference"
      },
      {
        "id": "l14v-bikkuri",
        "jp": "びっくり",
        "reading": "びっくり",
        "vi": "giật mình / ngạc nhiên",
        "ex": "写真《しゃしん》より 画面《がめん》が ずっと 大《おお》きくて びっくりしました。",
        "exVi": "Màn hình ngoài đời to hơn ảnh nhiều làm tôi ngạc nhiên hẳn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-gakkari",
        "jp": "がっかり",
        "reading": "がっかり",
        "vi": "thất vọng (khi kỳ vọng bị hụt)",
        "ex": "満室《まんしつ》で がっかりしました。",
        "exVi": "Hết phòng nên tôi thất vọng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-manzoku",
        "jp": "満足",
        "reading": "まんぞく",
        "vi": "hài lòng / thỏa mãn",
        "ex": "結果《けっか》に 満足《まんぞく》です。",
        "exVi": "Tôi hài lòng với kết quả.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-kandou",
        "jp": "感動",
        "reading": "かんどう",
        "vi": "cảm động / xúc động sâu sắc",
        "ex": "映画《えいが》に 感動《かんどう》しました。",
        "exVi": "Tôi cảm động vì bộ phim.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l14v-tanoshii-on",
        "jp": "楽しい",
        "reading": "たのしい",
        "vi": "vui / thú vị (ôn Bài 11)",
        "ex": "楽《たの》しい 一日《いちにち》でした。",
        "exVi": "Là một ngày vui.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l14vb-見る",
    "jp": "見る",
    "reading": "みる",
    "group": "II",
    "vi": "nhìn / xem / khám",
    "masu": "見ます",
    "te": "見て",
    "particle": "[Cái gì] を 見る",
    "structure": "[Cái gì] を 見ます",
    "usage": "Nhóm II: ngắm cảnh, xem thực đơn, xem dự báo thời tiết hoặc xem thử.",
    "ex": "出《で》かける 前《まえ》に 天気予報《てんきよほう》を 見《み》ます。",
    "exVi": "Trước khi ra ngoài tôi xem dự báo thời tiết.",
    "useCases": [
      {
        "label": "Ngắm cảnh / tham quan",
        "phrase": "景色を見る",
        "meaning": "Chiêm ngưỡng hoa anh đào, lá đỏ hay bảo tàng.",
        "ex": "京都《きょうと》で 美《うつく》しい 紅葉《こうよう》を 見《み》て 感動《かんどう》しました。",
        "exVi": "Ngắm lá đỏ tuyệt đẹp ở Kyoto tôi rất xúc động."
      },
      {
        "label": "Xem thực đơn / hàng hóa",
        "phrase": "メニューを見る",
        "meaning": "Đọc thông tin sản phẩm, giá cả hay kích cỡ.",
        "ex": "メニューを 見《み》ながら 何《なに》を 頼《たの》むか 決《き》めます。",
        "exVi": "Vừa xem thực đơn vừa chọn món gọi."
      },
      {
        "label": "Xem thử (〜てみる)",
        "phrase": "着てみる",
        "meaning": "Thử làm một việc xem kết quả thế nào.",
        "ex": "似合《にあ》うかどうか 鏡《かがみ》で 見《み》てみます。",
        "exVi": "Tôi soi gương thử xem có hợp không."
      }
    ]
  },
  {
    "id": "l14vb-聞く",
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
    "id": "l14vb-話す",
    "jp": "話す",
    "reading": "はなす",
    "group": "I",
    "vi": "nói chuyện / trao đổi",
    "masu": "話します",
    "te": "話して",
    "particle": "[Ai] と [Chủ đề] を 話す",
    "structure": "[Ai] と 話します",
    "usage": "Trò chuyện trực tiếp, gọi điện thoại hoặc phát biểu ý kiến.",
    "ex": "昼《ひる》休《やす》みに 同僚《どうりょう》と 楽しく《たのしく》 話《はな》しました。",
    "exVi": "Giờ nghỉ trưa tôi đã nói chuyện vui vẻ với đồng nghiệp.",
    "useCases": [
      {
        "label": "Giữ trật tự nơi công cộng",
        "phrase": "大きな声で話さない",
        "meaning": "Quy tắc khi đi tàu điện hoặc trong thư viện.",
        "ex": "電車《でんしゃ》の 中《なか》では 小《ちい》さい 声《こえ》で 話《はな》します。",
        "exVi": "Trên tàu điện chỉ nói chuyện nhỏ tiếng."
      },
      {
        "label": "Trao đổi trực tiếp với quản lý",
        "phrase": "電話で話す",
        "meaning": "Gọi điện trình bày công việc hoặc kế hoạch.",
        "ex": "大事《だいじ》な 相談《そうだん》が あるので 直接《ちょくせつ》 会《あ》って 話《はな》しましょう。",
        "exVi": "Có chuyện quan trọng cần bàn nên mình gặp nói trực tiếp nhé."
      },
      {
        "label": "Luyện giao tiếp tự nhiên",
        "phrase": "日本語で話す",
        "meaning": "Nâng cao phản xạ qua nói chuyện hằng ngày.",
        "ex": "日本《にほん》の 友達《ともだち》と たくさん 話《はな》すと 上手《じょうず》に なります。",
        "exVi": "Nói chuyện nhiều với bạn Nhật thì sẽ tiến bộ nhanh."
      }
    ]
  },
  {
    "id": "l14vb-説明する",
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
    "id": "l14vb-kuraberu",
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
    "id": "l14vb-選ぶ",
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
    "id": "l14vb-決める",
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
    "id": "l14vb-思う",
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
    "id": "l14vb-kanjiru",
    "jp": "感じる",
    "reading": "かんじる",
    "group": "II",
    "vi": "cảm thấy / cảm nhận",
    "masu": "感じます",
    "te": "感じて",
    "particle": "[Cảm xúc / thay đổi] を 感じる",
    "structure": "[Cái gì] を 感じます",
    "usage": "Nhóm II (ngoại lệ じる): かんじます / かんじて. Cảm nhận bằng giác quan/tâm trạng.",
    "ex": "最近《さいきん》、日本《にほん》の 生活《せいかつ》の 楽《たの》しさを 感《かん》じます。",
    "exVi": "Gần đây tôi cảm nhận được niềm vui của cuộc sống ở Nhật.",
    "useCases": [
      {
        "label": "Cảm nhận thời tiết/không khí",
        "phrase": "暖かさを感じる",
        "meaning": "Nhận thấy sự chuyển mùa qua giác quan.",
        "ex": "桜《さくら》を 見《み》て やっと 春《はる》を 感《かん》じました。",
        "exVi": "Ngắm hoa anh đào cuối cùng tôi cũng cảm nhận được mùa xuân."
      },
      {
        "label": "Cảm thấy lo lắng / vui",
        "phrase": "不安を感じる",
        "meaning": "Diễn tả cảm xúc bên trong.",
        "ex": "初《はじ》めての 一人暮《ひとりぐ》らしに 少《すこ》し 不安《ふあん》を 感《かん》じます。",
        "exVi": "Tôi cảm thấy hơi lo lắng khi lần đầu sống một mình."
      },
      {
        "label": "Cảm nhận ấn tượng",
        "phrase": "優しさを感じる",
        "meaning": "Cảm kích trước hành động tốt của người khác.",
        "ex": "同僚《どうりょう》の 言葉《ことば》に 温《あたた》かい 気持《きも》ちを 感《かん》じました。",
        "exVi": "Tôi cảm nhận được sự ấm áp qua lời nói của đồng nghiệp."
      }
    ]
  },
  {
    "id": "l14vb-warau",
    "jp": "笑う",
    "reading": "わらう",
    "group": "I",
    "vi": "cười",
    "masu": "笑います",
    "te": "笑って",
    "particle": "笑顔で 笑う",
    "structure": "楽しそうに 笑います",
    "usage": "Cười vui vẻ (nhóm I đuôi う → って: わらって).",
    "ex": "みんな 先生《せんせい》の 冗談《じょうだん》を 聞《き》いて 大《おお》きく 笑《わら》いました。",
    "exVi": "Nghe thầy nói đùa cả lớp đều bật cười to.",
    "useCases": [
      {
        "label": "Cười vui cùng bạn bè",
        "phrase": "みんなで笑う",
        "meaning": "Không khí vui vẻ khi trò chuyện.",
        "ex": "友達《ともだち》と 写真《しゃしん》を 見《み》ながら 笑《わら》いました。",
        "exVi": "Tôi vừa xem ảnh với bạn vừa cười."
      },
      {
        "label": "Mỉm cười thân thiện",
        "phrase": "にこにこ笑う",
        "meaning": "Nụ cười tạo thiện cảm với mọi người.",
        "ex": "あの 店員《てんいん》さんは いつも 笑顔《えがお》で 笑《わら》っていて 親切《しんせつ》です。",
        "exVi": "Nhân viên kia lúc nào cũng tươi cười rất thân thiện."
      },
      {
        "label": "Không cười chê người khác",
        "phrase": "人を笑わない",
        "meaning": "Giữ phép lịch sự khi bạn nói sai.",
        "ex": "友達《ともだち》が 発音《はつおん》を 間違《まちが》えても 笑《わら》ってはいけません。",
        "exVi": "Dù bạn phát âm nhầm cũng không được cười chê."
      }
    ]
  },
  {
    "id": "l14vb-naku",
    "jp": "泣く",
    "reading": "なく",
    "group": "I",
    "vi": "khóc",
    "masu": "泣きます",
    "te": "泣いて",
    "particle": "[Lý do] で 泣く",
    "structure": "悲しくて 泣きます",
    "usage": "Rơi nước mắt vì buồn, đau hoặc xúc động. Nhóm I: ないて.",
    "ex": "感動《かんどう》する 映画《えいが》を 見《み》て 泣《な》いてしまいました。",
    "exVi": "Xem bộ phim cảm động nên tôi đã bật khóc.",
    "useCases": [
      {
        "label": "Khóc vì buồn / nhớ nhà",
        "phrase": "寂しくて泣く",
        "meaning": "Thể hiện cảm xúc mạnh.",
        "ex": "初《はじ》めて 国《くに》を 離《はな》れた 日《ひ》は 寂《さび》しくて 泣《な》きました。",
        "exVi": "Ngày đầu xa quê hương vì nhớ nhà quá nên tôi đã khóc."
      },
      {
        "label": "Khóc vì vui mừng / cảm động",
        "phrase": "うれしくて泣く",
        "meaning": "Giọt nước mắt hạnh phúc khi đỗ kỳ thi.",
        "ex": "合格《ごうかく》の 結果《けっか》を 見《み》て 思《おも》わず 泣《な》きそうに なりました。",
        "exVi": "Nhìn thấy kết quả thi đỗ tôi suýt chút nữa bật khóc."
      },
      {
        "label": "Trẻ con khóc trên tàu",
        "phrase": "子どもが泣く",
        "meaning": "Tình huống gặp ở nơi công cộng.",
        "ex": "病院《びょういん》で 注射《ちゅうしゃ》が 痛《いた》くて 子《こ》どもが 泣《な》いています。",
        "exVi": "Ở bệnh viện em bé khóc vì đau mũi tiêm."
      }
    ]
  },
  {
    "id": "l14vb-怒る",
    "jp": "怒る",
    "reading": "おこる",
    "group": "I",
    "vi": "tức giận / mắng",
    "masu": "怒ります",
    "te": "怒って",
    "particle": "[Ai] に / [Lý do] で 怒る",
    "structure": "[Ai] が 怒っています",
    "usage": "Nổi giận hoặc trách mắng ai khi làm sai quy định. Nhóm I: おこって.",
    "ex": "約束《やくそく》の 時間《じかん》に 遅《おく》れて 店長《てんちょう》に 怒《おこ》られました。",
    "exVi": "Đến trễ giờ hẹn nên tôi bị cửa hàng trưởng mắng.",
    "useCases": [
      {
        "label": "Tức giận vì lý do gì",
        "phrase": "遅刻して怒られる",
        "meaning": "Thể bị động thường dùng khi bị cấp trên mắng.",
        "ex": "何度《なんど》も 同じ《おな》じ ミスを したので 怒《おこ》られました。",
        "exVi": "Vì mắc cùng một lỗi nhiều lần nên bị mắng."
      },
      {
        "label": "Không nên nóng giận",
        "phrase": "怒らないで話す",
        "meaning": "Giữ bình tĩnh trao đổi giải quyết vấn đề.",
        "ex": "すぐ 怒《おこ》らないで まず 理由《りゆう》を 聞《き》いたほうがいいです。",
        "exVi": "Đừng vội nổi giận mà nên nghe lý do trước."
      },
      {
        "label": "Phân biệt với 起こる (xảy ra)",
        "phrase": "顔を赤くして怒る",
        "meaning": "Miêu tả thái độ bực tức của người khác.",
        "ex": "ルールを 破《やぶ》ったので 管理人《かんりにん》が とても 怒《おこ》っていました。",
        "exVi": "Vì vi phạm nội quy nên bác quản lý rất tức giận."
      }
    ]
  },
  {
    "id": "l14vb-喜ぶ",
    "jp": "喜ぶ",
    "reading": "よろこぶ",
    "group": "I",
    "vi": "vui mừng / phấn khởi",
    "masu": "喜びます",
    "te": "喜んで",
    "particle": "[Tin vui / quà] を 喜ぶ",
    "structure": "とても 喜びます",
    "usage": "Thể hiện niềm vui ra bên ngoài (khác 嬉しい là tính từ cảm xúc bên trong).",
    "ex": "家族《かぞく》が 日本《にほん》の お土産《みやげ》を とても 喜《よろこ》びました。",
    "exVi": "Gia đình rất vui mừng với món quà Nhật Bản.",
    "useCases": [
      {
        "label": "Vui mừng khi nhận quà",
        "phrase": "プレゼントを喜ぶ",
        "meaning": "Diễn tả phản ứng vui sướng của người khác.",
        "ex": "母《はは》の 誕生日《たんじょうび》に 花《はな》を 送《おく》ったら とても 喜《よろこ》んでくれました。",
        "exVi": "Tặng hoa sinh nhật mẹ, mẹ rất vui."
      },
      {
        "label": "Vui mừng trước thành công",
        "phrase": "合格を喜ぶ",
        "meaning": "Chia sẻ niềm vui đỗ đạt hay được nhận việc.",
        "ex": "みんなで 一緒《いっしょ》に 試験《しけん》の 合格《ごうかく》を 喜《よろこ》びました。",
        "exVi": "Mọi người cùng nhau vui mừng vì đã thi đỗ."
      },
      {
        "label": "Sẵn lòng làm giúp (喜んで〜)",
        "phrase": "喜んで手伝う",
        "meaning": "Nhận lời giúp một cách hồ hởi.",
        "ex": "「手伝《てつだ》ってもらえますか。」—「はい、喜《よろこ》んで！」",
        "exVi": "Giúp mình một tay nhé? — Vâng, sẵn lòng ạ!"
      }
    ]
  },
  {
    "id": "l14vb-odoroku",
    "jp": "驚く",
    "reading": "おどろく",
    "group": "I",
    "vi": "ngạc nhiên / giật mình",
    "masu": "驚きます",
    "te": "驚いて",
    "particle": "[Sự việc] に 驚く",
    "structure": "[Điều gì] に 驚きました",
    "usage": "Đối tượng gây bất ngờ luôn đi với trợ từ に (không dùng を).",
    "ex": "日本《にほん》の 電車《でんしゃ》の 正確《せいかく》さに 驚《おどろ》きました。",
    "exVi": "Tôi ngạc nhiên với sự chính xác của tàu điện Nhật Bản.",
    "useCases": [
      {
        "label": "Bất ngờ trước điều mới",
        "phrase": "値段の安さに驚く",
        "meaning": "Ngạc nhiên vì sự khác biệt văn hóa hay giá cả.",
        "ex": "冬《ふゆ》の 雪《ゆき》の 多《おお》さに 本当《ほんとう》に 驚《おどろ》きました。",
        "exVi": "Tôi thực sự bất ngờ với lượng tuyết dày vào mùa đông."
      },
      {
        "label": "Giật mình khi nghe tin",
        "phrase": "ニュースに驚く",
        "meaning": "Phản ứng khi nghe thông báo đột ngột.",
        "ex": "友達《ともだち》が 来月《らいげつ》 結婚《けっこん》すると 聞《き》いて 驚《おど》きました。",
        "exVi": "Nghe tin bạn tháng sau kết hôn tôi ngạc nhiên lắm."
      },
      {
        "label": "Không hoảng hốt khi có sự cố",
        "phrase": "驚いて声を出す",
        "meaning": "Giữ bình tĩnh trong tình huống bất ngờ.",
        "ex": "急《きゅう》に 警報《けいほう》が 鳴《な》ったので みんな 驚《おど》きました。",
        "exVi": "Chuông báo đột ngột kêu nên mọi người đều giật mình."
      }
    ]
  },
  {
    "id": "l14vb-覚える",
    "jp": "覚える",
    "reading": "おぼえる",
    "group": "II",
    "vi": "nhớ / thuộc lòng",
    "masu": "覚えます",
    "te": "覚えて",
    "particle": "[Từ / việc] を 覚える",
    "structure": "[Cái gì] を 覚えます",
    "usage": "Nạp thông tin mới vào trí nhớ (khác 思い出す là nhớ lại chuyện cũ).",
    "ex": "一週間《いっしゅうかん》で メニューの 名前《なまえ》を 全部《ぜんぶ》 覚《おぼ》えました。",
    "exVi": "Trong 1 tuần tôi đã thuộc hết tên thực đơn.",
    "useCases": [
      {
        "label": "Ghi nhớ quy trình làm việc",
        "phrase": "やり方を覚える",
        "meaning": "Thuộc thao tác máy móc, chào hỏi ở chỗ làm.",
        "ex": "メモを 取《と》りながら 仕事《しごと》の ルールを 覚《おぼ》えます。",
        "exVi": "Vừa ghi chép vừa nhớ quy định công việc."
      },
      {
        "label": "Thuộc từ mới / Kanji",
        "phrase": "単語を覚える",
        "meaning": "Học thuộc mặt chữ và cách đọc.",
        "ex": "毎日《まいにち》 十個《じゅっこ》ずつ 新《あたら》しい 漢字《かんじ》を 覚《おぼ》えています。",
        "exVi": "Mỗi ngày tôi học thuộc 10 chữ Kanji mới."
      },
      {
        "label": "Nhớ số điện thoại / mật khẩu",
        "phrase": "暗証番号を覚える",
        "meaning": "Ghi nhớ mã số cá nhân thật kỹ.",
        "ex": "暗証番号《あんしょうばんごう》は 紙《かみ》に 書《か》かず 頭《あたま》で 覚《おぼ》えておきます。",
        "exVi": "Mã PIN không viết ra giấy mà ghi nhớ sẵn trong đầu."
      }
    ]
  },
  {
    "id": "l14vb-忘れる",
    "jp": "忘れる",
    "reading": "わすれる",
    "group": "II",
    "vi": "quên",
    "masu": "忘れます",
    "te": "忘れて",
    "particle": "[Đồ / mã số / việc] を 忘れる",
    "structure": "[Cái gì] を 忘れました",
    "usage": "Quên đồ, quên mã PIN hoặc quên làm việc cần làm.",
    "ex": "キャッシュカードの 暗証番号《あんしょうばんごう》を 忘《わす》れてしまいました。",
    "exVi": "Tôi lỡ quên mất mã PIN thẻ ATM rồi.",
    "useCases": [
      {
        "label": "Quên mang giấy tờ / đồ",
        "phrase": "保険証を忘れる",
        "meaning": "Báo với quầy tiếp nhận khi không mang theo.",
        "ex": "すみません、今日《きょう》 診察券《しんさつけん》を 忘《わす》れました。",
        "exVi": "Xin lỗi, hôm nay tôi quên mang thẻ khám bệnh."
      },
      {
        "label": "Nhắc không được quên",
        "phrase": "忘れないようにメモする",
        "meaning": "Viết lại hoặc dặn bản thân nhớ kỹ.",
        "ex": "ゴミの 日《ひ》を 忘《わす》れないように カレンダーに 書《か》きます。",
        "exVi": "Ghi lên lịch để không quên ngày đổ rác."
      },
      {
        "label": "Để quên đồ trên tàu",
        "phrase": "電車に荷物を忘れる",
        "meaning": "Bỏ sót đồ dùng ở nơi công cộng.",
        "ex": "傘《かさ》を 電車《でんしゃ》の 中《なか》に 忘《わす》れてしまいました。",
        "exVi": "Tôi để quên ô trên tàu mất rồi."
      }
    ]
  },
  {
    "id": "l14vb-教える",
    "jp": "教える",
    "reading": "おしえる",
    "group": "II",
    "vi": "dạy / chỉ bảo",
    "masu": "教えます",
    "te": "教えて",
    "particle": "[Ai] に [Cái gì] を 教える",
    "structure": "[Ai] に [Điều gì] を 教えます",
    "usage": "Chỉ dẫn cách làm việc, đường đi hay kiến thức cho ai.",
    "ex": "先輩《せんぱい》が 仕事《しごと》の やり方《かた》を 教《おし》えてくれます。",
    "exVi": "Anh chị đi trước chỉ cho tôi cách làm việc.",
    "useCases": [
      {
        "label": "Nhờ hướng dẫn lại",
        "phrase": "もう一度教えてください",
        "meaning": "Hỏi lịch sự khi chưa nắm rõ thao tác.",
        "ex": "すみません、レジの 操作《そうさ》を もう一度《いちど》 教《おし》えてください。",
        "exVi": "Xin lỗi, chỉ lại giúp em thao tác máy thu ngân một lần nữa ạ."
      },
      {
        "label": "Chỉ đường / thông tin",
        "phrase": "道を教える",
        "meaning": "Hướng dẫn địa điểm cho người hỏi.",
        "ex": "駅《えき》への 行き方《かた》を 親切《しんせつ》に 教《おし》えてもらいました。",
        "exVi": "Tôi được chỉ đường ra ga rất tận tình."
      },
      {
        "label": "Dạy tiếng Việt / văn hóa",
        "phrase": "文化を教える",
        "meaning": "Trao đổi văn hóa ngôn ngữ với bạn Nhật.",
        "ex": "日本《にほん》の 友達《ともだち》に ベトナム語《ご》を 教《おし》えています。",
        "exVi": "Tôi đang dạy tiếng Việt cho bạn người Nhật."
      }
    ]
  },
  {
    "id": "l14vb-習う",
    "jp": "習う",
    "reading": "ならう",
    "group": "I",
    "vi": "học (từ ai)",
    "masu": "習います",
    "te": "習って",
    "particle": "[Ai] に / から [Môn] を 習う",
    "structure": "[Ai] に [Cái gì] を 習います",
    "usage": "Tiếp thu kỹ năng hay kiến thức từ người dạy.",
    "ex": "研修《けんしゅう》で 接客《せっきゃく》の 敬語《けいご》を 習《なら》いました。",
    "exVi": "Trong buổi đào tạo tôi đã học kính ngữ tiếp khách.",
    "useCases": [
      {
        "label": "Học quy trình công việc",
        "phrase": "店長に習う",
        "meaning": "Học kỹ năng làm việc từ quản lý/đồng nghiệp.",
        "ex": "最初《さいしょ》の 一週間《いっしゅうかん》は 先輩《せんぱい》に ついて 仕事《しごと》を 習《なら》います。",
        "exVi": "Tuần đầu tiên tôi theo học việc từ anh chị đi trước."
      },
      {
        "label": "Học ngoại ngữ / kỹ năng",
        "phrase": "日本語を習う",
        "meaning": "Học kiến thức mới ở trường hoặc lớp học.",
        "ex": "日本《にほん》へ 来《く》る 前《まえ》に ベトナムで 日本語《にほんご》を 習《なら》いました。",
        "exVi": "Trước khi sang Nhật tôi đã học tiếng Nhật ở Việt Nam."
      },
      {
        "label": "Học nấu ăn / văn hóa",
        "phrase": "料理を習う",
        "meaning": "Học cách làm món ăn hay nghệ thuật.",
        "ex": "日本《にほん》の 人《ひと》に 味噌汁《みそしる》の 作《つく》り方《かた》を 習《なら》いました。",
        "exVi": "Tôi đã học cách nấu súp miso từ người Nhật."
      }
    ]
  },
  {
    "id": "l14vb-作る",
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
    "id": "l14vb-描く",
    "jp": "描く",
    "reading": "かく",
    "group": "I",
    "vi": "vẽ / phác họa",
    "masu": "描きます",
    "te": "描いて",
    "particle": "[Tranh / hình] を 描く",
    "structure": "[Cái gì] を 描きます",
    "usage": "Vẽ tranh, vẽ bản đồ chỉ đường hoặc hình dung tương lai (đọc giống 書く).",
    "ex": "道《みち》が 分《わ》かりやすいように 紙《かみ》に 地図《ちず》を 描《か》きました。",
    "exVi": "Tôi vẽ bản đồ lên giấy để chỉ đường cho dễ hiểu.",
    "useCases": [
      {
        "label": "Vẽ tranh / hình minh họa",
        "phrase": "絵を描く",
        "meaning": "Sở thích hội họa lúc rảnh rỗi.",
        "ex": "週末《しゅうまつ》に 公園《こうえん》の 景色《けしき》を スケッチして 描《か》きます。",
        "exVi": "Cuối tuần tôi ký họa vẽ lại phong cảnh công viên."
      },
      {
        "label": "Vẽ sơ đồ giải thích",
        "phrase": "図を描く",
        "meaning": "Vẽ biểu đồ giúp người nghe dễ hình dung.",
        "ex": "ホワイトボードに 図《ず》を 描《か》きながら 特徴《とくちょう》を 説明《せつめい》します。",
        "exVi": "Vừa vẽ hình lên bảng vừa giải thích đặc điểm."
      },
      {
        "label": "Vẽ ước mơ tương lai",
        "phrase": "将来像を描く",
        "meaning": "Hình dung cuộc sống mình mong muốn.",
        "ex": "心《こころ》の 中《なか》に 未来《みらい》の 将来像《しょうらいぞう》を 描《か》きます。",
        "exVi": "Phác họa hình ảnh tương lai trong tâm trí."
      }
    ]
  },
  {
    "id": "l14-exp-vb-niau",
    "jp": "似合う",
    "reading": "にあう",
    "group": "I",
    "particle": "[Ai] に [Đồ] が 似合う",
    "structure": "[Người] に [Áo / kiểu tóc] が 似合います",
    "masu": "似合います",
    "te": "似合って",
    "usage": "Khen trang phục, màu sắc hoặc kiểu tóc hợp với dáng/mặt ai đó.",
    "vi": "hợp / vừa hợp",
    "ex": "その 眼鏡《めがね》、ユイさんに よく 似合《にあ》っていますね。",
    "exVi": "Cặp kính đó hợp với Yui lắm đấy.",
    "useCases": [
      {
        "label": "Khen quần áo hợp",
        "phrase": "色がよく似合う",
        "meaning": "Màu sắc hoặc kiểu áo hợp dáng người.",
        "ex": "青《あお》い シャツが とても 似合《にあ》いますね。",
        "exVi": "Chiếc áo xanh rất hợp với bạn."
      },
      {
        "label": "Khen kiểu tóc mới",
        "phrase": "髪型が似合う",
        "meaning": "Cắt tóc mới trông rất hợp.",
        "ex": "短《みじか》い 髪《かみ》も よく 似合《にあ》うよ。",
        "exVi": "Tóc ngắn cũng hợp với cậu lắm đấy."
      },
      {
        "label": "Chọn đồ hợp với mình",
        "phrase": "自分に似合う服を探す",
        "meaning": "Tìm phong cách phù hợp.",
        "ex": "いろいろ 試着《しちゃく》して 自分《じぶん》に 似合《にあ》う ものを 選《えら》びます。",
        "exVi": "Mặc thử nhiều kiểu để chọn cái hợp với mình."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "顔",
    "on": "ガン",
    "kun": "かお",
    "vi": "khuôn mặt",
    "compounds": [
      {
        "jp": "顔",
        "reading": "かお",
        "vi": "khuôn mặt",
        "inLesson": true
      },
      {
        "jp": "笑顔",
        "reading": "えがお",
        "vi": "khuôn mặt cười",
        "inLesson": true
      }
    ]
  },
  {
    "char": "髪",
    "on": "ハツ",
    "kun": "かみ",
    "vi": "tóc",
    "compounds": [
      {
        "jp": "髪",
        "reading": "かみ",
        "vi": "tóc",
        "inLesson": true
      },
      {
        "jp": "髪型",
        "reading": "かみがた",
        "vi": "kiểu tóc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "目",
    "on": "モク",
    "kun": "め",
    "vi": "mắt",
    "compounds": [
      {
        "jp": "目",
        "reading": "め",
        "vi": "mắt",
        "inLesson": true
      }
    ]
  },
  {
    "char": "鼻",
    "on": "ビ",
    "kun": "はな",
    "vi": "mũi",
    "compounds": [
      {
        "jp": "鼻",
        "reading": "はな",
        "vi": "mũi",
        "inLesson": true
      }
    ]
  },
  {
    "char": "耳",
    "on": "ジ",
    "kun": "みみ",
    "vi": "tai",
    "compounds": [
      {
        "jp": "耳",
        "reading": "みみ",
        "vi": "tai",
        "inLesson": true
      }
    ]
  },
  {
    "char": "足",
    "on": "ソク",
    "kun": "あし / た・りる",
    "vi": "chân / đủ",
    "compounds": [
      {
        "jp": "足",
        "reading": "あし",
        "vi": "chân",
        "inLesson": true
      },
      {
        "jp": "土足禁止",
        "reading": "どそくきんし",
        "vi": "cấm đi giày ngoài",
        "inLesson": true
      }
    ]
  },
  {
    "char": "背",
    "on": "ハイ",
    "kun": "せ",
    "vi": "lưng / chiều cao",
    "compounds": [
      {
        "jp": "背中",
        "reading": "せなか",
        "vi": "lưng",
        "inLesson": true
      },
      {
        "jp": "背が高い",
        "reading": "せがたかい",
        "vi": "dáng cao",
        "inLesson": true
      }
    ]
  },
  {
    "char": "体",
    "on": "タイ",
    "kun": "からだ",
    "vi": "cơ thể",
    "compounds": [
      {
        "jp": "体",
        "reading": "からだ",
        "vi": "cơ thể",
        "inLesson": true
      },
      {
        "jp": "体温計",
        "reading": "たいおんけい",
        "vi": "nhiệt kế",
        "inLesson": true
      }
    ]
  },
  {
    "char": "性",
    "on": "セイ",
    "kun": "—",
    "vi": "tính chất",
    "compounds": [
      {
        "jp": "性格",
        "reading": "せいかく",
        "vi": "tính cách",
        "inLesson": true
      },
      {
        "jp": "女性",
        "reading": "じょせい",
        "vi": "phụ nữ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "格",
    "on": "カク",
    "kun": "—",
    "vi": "tư cách / tính cách",
    "compounds": [
      {
        "jp": "資格",
        "reading": "しかく",
        "vi": "chứng chỉ",
        "inLesson": true
      },
      {
        "jp": "性格",
        "reading": "せいかく",
        "vi": "tính cách",
        "inLesson": true
      }
    ]
  },
  {
    "char": "笑",
    "on": "ショウ",
    "kun": "わら・う",
    "vi": "cười",
    "compounds": [
      {
        "jp": "笑う",
        "reading": "わらう",
        "vi": "cười",
        "inLesson": true
      },
      {
        "jp": "笑顔",
        "reading": "えがお",
        "vi": "khuôn mặt cười",
        "inLesson": true
      }
    ]
  },
  {
    "char": "声",
    "on": "セイ",
    "kun": "こえ",
    "vi": "giọng nói / tiếng",
    "compounds": [
      {
        "jp": "声",
        "reading": "こえ",
        "vi": "giọng nói",
        "inLesson": true
      },
      {
        "jp": "大声",
        "reading": "おおごえ",
        "vi": "tiếng nói to",
        "inLesson": true
      }
    ]
  },
  {
    "char": "考",
    "on": "コウ",
    "kun": "かんが・える",
    "vi": "suy nghĩ",
    "compounds": [
      {
        "jp": "考える",
        "reading": "かんがえる",
        "vi": "suy nghĩ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "趣",
    "on": "シュ",
    "kun": "おもむき",
    "vi": "sở thích / thú vị",
    "compounds": [
      {
        "jp": "趣味",
        "reading": "しゅみ",
        "vi": "sở thích",
        "inLesson": true
      },
      {
        "jp": "趣旨",
        "reading": "しゅし",
        "vi": "mục đích",
        "inLesson": true
      }
    ]
  },
  {
    "char": "特",
    "on": "トク",
    "kun": "—",
    "vi": "đặc biệt",
    "compounds": [
      {
        "jp": "特技",
        "reading": "とくぎ",
        "vi": "sở trường",
        "inLesson": true
      },
      {
        "jp": "特別",
        "reading": "とくべつ",
        "vi": "đặc biệt",
        "inLesson": true
      }
    ]
  },
  {
    "char": "技",
    "on": "ギ",
    "kun": "わざ",
    "vi": "kỹ năng / kỹ thuật",
    "compounds": [
      {
        "jp": "特技",
        "reading": "とくぎ",
        "vi": "tài lẻ",
        "inLesson": true
      },
      {
        "jp": "技術",
        "reading": "ぎじゅつ",
        "vi": "kỹ thuật",
        "inLesson": true
      }
    ]
  },
  {
    "char": "経",
    "on": "ケイ",
    "kun": "へ・る",
    "vi": "trải qua",
    "compounds": [
      {
        "jp": "経験",
        "reading": "けいけん",
        "vi": "kinh nghiệm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "験",
    "on": "ケン",
    "kun": "—",
    "vi": "thử / kiểm chứng",
    "compounds": [
      {
        "jp": "経験",
        "reading": "けいけん",
        "vi": "kinh nghiệm",
        "inLesson": true
      },
      {
        "jp": "試験",
        "reading": "しけん",
        "vi": "kỳ thi (Bài 1)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "族",
    "on": "ゾク",
    "kun": "—",
    "vi": "TỘC",
    "compounds": [
      {
        "jp": "家族",
        "reading": "かぞく",
        "vi": "gia đình",
        "inLesson": true
      },
      {
        "jp": "民族",
        "reading": "みんぞく",
        "vi": "dân tộc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "達",
    "on": "タツ",
    "kun": "—",
    "vi": "đạt tới / nhiều",
    "compounds": [
      {
        "jp": "配達",
        "reading": "はいたつ",
        "vi": "giao hàng",
        "inLesson": true
      },
      {
        "jp": "友達",
        "reading": "ともだち",
        "vi": "bạn bè",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l14-g-1",
    "title": "〜と言っていました",
    "formula": "「Lời nói」/ Thể thường + と 言っていました",
    "useVi": "Dùng để thuật lại ý kiến, cảm nhận hoặc lời ai đó từng nói với mình trước đó.",
    "examples": [
      {
        "jp": "山田《やまだ》さんは この 映画《えいが》が とても 面白《おもしろ》いと 言《い》っていました。",
        "vi": "Anh Yamada nói rằng bộ phim này rất hay."
      },
      {
        "jp": "店員《てんいん》さんは 明日《あした》 セールが 終《お》わると 言《い》っていました。",
        "vi": "Nhân viên cửa hàng bảo rằng ngày mai đợt giảm giá kết thúc."
      }
    ],
    "dialogueJp": "山田《やまだ》さんは この 映画《えいが》が とても 面白《おもしろ》いと 言《い》っていました。",
    "dialogueVi": "Anh Yamada nói rằng bộ phim này rất hay.",
    "priority": 1
  },
  {
    "id": "l14-g-2",
    "title": "〜ようになる",
    "formula": "V-る (khả năng) / V-ない + ようになる",
    "useVi": "Dùng để mô tả sự biến đổi tích cực theo thời gian từ chưa làm được thành làm được.",
    "examples": [
      {
        "jp": "毎日《まいにち》 練習《れんしゅう》して、漢字《かんじ》が 読《よ》めるように なりました。",
        "vi": "Luyện tập mỗi ngày nên tôi đã đọc được chữ Hán rồi."
      },
      {
        "jp": "最近《さいきん》、日本《にほん》の 敬語《けいご》が 少《すこ》し 聞《き》き取《と》れるように なりました。",
        "vi": "Gần đây tôi đã bắt đầu nghe hiểu được một chút kính ngữ Nhật."
      }
    ],
    "dialogueJp": "毎日《まいにち》 練習《れんしゅう》して、漢字《かんじ》が 読《よ》めるように なりました。",
    "dialogueVi": "Luyện tập mỗi ngày nên tôi đã đọc được chữ Hán rồi.",
    "priority": 1
  },
  {
    "id": "l14-g-3",
    "title": "〜ように見えます",
    "formula": "V/いA-ふつう・なA-な・N-の + ように 見えます",
    "useVi": "Dùng để mô tả ấn tượng bề ngoài qua quan sát bằng mắt ('trông có vẻ như').",
    "examples": [
      {
        "jp": "彼女《かのじょ》は 厳《きび》しそうに 見《み》えますが、本当《ほんとう》は とても 優《やさ》しいです。",
        "vi": "Cô ấy trông vẻ ngoài có vẻ nghiêm khắc nhưng thực ra rất hiền."
      },
      {
        "jp": "あの 山《やま》は 遠《とお》くから 島《しま》の ように 見《み》えます。",
        "vi": "Ngọn núi đó nhìn từ xa trông cứ như một hòn đảo."
      }
    ],
    "dialogueJp": "彼女《かのじょ》は 厳《きび》しそうに 見《み》えますが、本当《ほんとう》は とても 優《やさ》しいです。",
    "dialogueVi": "Cô ấy trông vẻ ngoài có vẻ nghiêm khắc nhưng thực ra rất hiền.",
    "priority": 1
  },
  {
    "id": "l14-g-4",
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
    "priority": 1
  },
  {
    "id": "l14-g-5",
    "title": "〜と同じ",
    "formula": "N₁ は N₂ と同じです",
    "useVi": "Dùng để nói hai đối tượng giống nhau về màu sắc, kích cỡ hay tính chất.",
    "examples": [
      {
        "jp": "この カバンは 友達《ともだち》のと 同《おな》じ 色《いろ》です。",
        "vi": "Chiếc cặp này cùng màu với cái của bạn tôi."
      },
      {
        "jp": "サイズも 値段《ねだん》も 昨日《きのう》のと 同《おな》じです。",
        "vi": "Cả kích cỡ lẫn giá tiền đều giống hệt cái hôm qua."
      }
    ],
    "dialogueJp": "この カバンは 友達《ともだち》のと 同《おな》じ 色《いろ》です。",
    "dialogueVi": "Chiếc cặp này cùng màu với cái của bạn tôi.",
    "priority": 2
  },
  {
    "id": "l14-g-6",
    "title": "〜と違います",
    "formula": "N₁ は N₂ と違います",
    "useVi": "Dùng để chỉ điểm khác biệt giữa hai vật, hai nơi hoặc hai ý kiến.",
    "examples": [
      {
        "jp": "写真《しゃしん》と 実物《じつぶつ》の 色《いろ》が 少《すこ》し 違《ちが》います。",
        "vi": "Màu thật hơi khác một chút so với trong ảnh."
      },
      {
        "jp": "日本《にほん》の ルールは ベトナムと 違《ちが》います。",
        "vi": "Quy định ở Nhật khác với ở Việt Nam."
      }
    ],
    "dialogueJp": "写真《しゃしん》と 実物《じつぶつ》の 色《いろ》が 少《すこ》し 違《ちが》います。",
    "dialogueVi": "Màu thật hơi khác một chút so với trong ảnh.",
    "priority": 2
  },
  {
    "id": "l14-g-7",
    "title": "〜やすい",
    "formula": "V-ます (bỏ ます) + やすい",
    "useVi": "Dùng để diễn tả việc gì đó dễ làm hoặc dễ xảy ra.",
    "examples": [
      {
        "jp": "この 部屋《へや》は 駅《えき》に 近《ちか》くて 住《す》みやすいです。",
        "vi": "Phòng này gần ga nên rất dễ sống."
      },
      {
        "jp": "お箸《はし》は 軽《かる》くて 使《つか》いやすいです。",
        "vi": "Đôi đũa nhẹ nên rất dễ dùng."
      }
    ],
    "dialogueJp": "この 部屋《へや》は 駅《えき》に 近《ちか》くて 住《す》みやすいです。",
    "dialogueVi": "Phòng này gần ga nên rất dễ sống.",
    "priority": 3
  },
  {
    "id": "l14-g-8",
    "title": "〜にくい",
    "formula": "V-ます (bỏ ます) + にくい",
    "useVi": "Dùng để diễn tả việc gì đó khó làm hoặc khó xảy ra.",
    "examples": [
      {
        "jp": "この 靴《くつ》は 少《すこ》し 歩《ある》きにくいです。",
        "vi": "Đôi giày này hơi khó đi bộ."
      },
      {
        "jp": "古《ふる》い 漢字《かんじ》の メニューは 読《よ》みにくいです。",
        "vi": "Thực đơn viết chữ Hán cổ khó đọc."
      }
    ],
    "dialogueJp": "この 靴《くつ》は 少《すこ》し 歩《ある》きにくいです。",
    "dialogueVi": "Đôi giày này hơi khó đi bộ.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["omou-iu"]!,
    COMPARISON_TABLES["youninaru-younisuru-youni"]!,
    COMPARISON_TABLES["comparison-yori-houga"]!,
    COMPARISON_TABLES["yasui-nikui-tekuru-teiku"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Người bạn mới và hai thành phố",
  "paragraphs": [
    "今年《ことし》、新《あたら》しい クラスメートが 来《き》ました。山田健《やまだけん》さんです。山田《やまだ》さんは 背《せ》が 高《たか》くて、身長《しんちょう》は 百七十五《ひゃくななじゅうご》センチです。髪《かみ》は 短《みじか》くて、眼鏡《めがね》は かけていません。真面目《まじめ》で、優《やさ》しくて、クラスで 人気《にんき》が あります。スポーツ選手《せんしゅ》みたいに 元気《げんき》です。",
    "山田《やまだ》さんは 京都《きょうと》から 来《き》ました。京都《きょうと》は 東京《とうきょう》ほど にぎやかじゃありませんが、静《しず》かで、自然《しぜん》が 多《おお》くて、とても 住《す》みやすい 町《まち》です。東京《とうきょう》は 便利《べんり》ですが、部屋《へや》が 狭《せま》くて、家賃《やちん》が 高《たか》いです。",
    "私《わたし》は 二《ふた》つの 町《まち》を 比《くら》べて、どちらも 好《す》きに なりました。日本語《にほんご》は 勉強《べんきょう》すれば するほど 面白《おもしろ》いです。これからも 山田《やまだ》さんと 一緒《いっしょ》に 頑張《がんば》ります。"
  ],
  "questions": [
    {
      "q": "山田《やまだ》さんは どんな 人《ひと》ですか。",
      "options": [
        "背《せ》が 低《ひく》くて、眼鏡《めがね》を かけています",
        "背《せ》が 高《たか》くて、真面目《まじめ》で 優《やさ》しいです",
        "頑固《がんこ》で、静《しず》かです"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 背が高くて、真面目で優しい — cao, nghiêm túc, dịu dàng."
    },
    {
      "q": "京都《きょうと》は 東京《とうきょう》と 比《くら》べて どうですか。",
      "options": [
        "東京《とうきょう》より にぎやかです",
        "東京《とうきょう》ほど にぎやかじゃありませんが、住《す》みやすいです",
        "東京《とうきょう》と 同《おな》じです"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 東京ほどにぎやかじゃありませんが、住みやすい — không nhộn nhịp bằng nhưng dễ sống."
    },
    {
      "q": "リンさんは 日本語《にほんご》について どう 言《い》っていますか。",
      "options": [
        "勉強《べんきょう》すれば するほど 面白《おもしろ》いです",
        "難《むずか》しすぎて、やめたいです",
        "ベトナム語《ご》と 同《おな》じです"
      ],
      "answer": 0,
      "explain": "Đoạn 3: 勉強すればするほど面白いです — càng học càng thú vị."
    },
    {
      "q": "山田《やまだ》さんの 出身地《しゅっしんち》は どこですか。",
      "options": [
        "東京《とうきょう》",
        "京都《きょうと》",
        "大阪《おおさか》"
      ],
      "answer": 1,
      "explain": "Đoạn 2: 山田さんは京都から来ました."
    }
  ]
},
  readings: [
  {
    "title": "Người bạn mới và hai thành phố",
    "paragraphs": [
      "今年《ことし》、新《あたら》しい クラスメートが 来《き》ました。山田健《やまだけん》さんです。山田《やまだ》さんは 背《せ》が 高《たか》くて、身長《しんちょう》は 百七十五《ひゃくななじゅうご》センチです。髪《かみ》は 短《みじか》くて、眼鏡《めがね》は かけていません。真面目《まじめ》で、優《やさ》しくて、クラスで 人気《にんき》が あります。スポーツ選手《せんしゅ》みたいに 元気《げんき》です。",
      "山田《やまだ》さんは 京都《きょうと》から 来《き》ました。京都《きょうと》は 東京《とうきょう》ほど にぎやかじゃありませんが、静《しず》かで、自然《しぜん》が 多《おお》くて、とても 住《す》みやすい 町《まち》です。東京《とうきょう》は 便利《べんり》ですが、部屋《へや》が 狭《せま》くて、家賃《やちん》が 高《たか》いです。",
      "私《わたし》は 二《ふた》つの 町《まち》を 比《くら》べて、どちらも 好《す》きに なりました。日本語《にほんご》は 勉強《べんきょう》すれば するほど 面白《おもしろ》いです。これからも 山田《やまだ》さんと 一緒《いっしょ》に 頑張《がんば》ります。"
    ],
    "questions": [
      {
        "q": "山田《やまだ》さんは どんな 人《ひと》ですか。",
        "options": [
          "背《せ》が 低《ひく》くて、眼鏡《めがね》を かけています",
          "背《せ》が 高《たか》くて、真面目《まじめ》で 優《やさ》しいです",
          "頑固《がんこ》で、静《しず》かです"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 背が高くて、真面目で優しい — cao, nghiêm túc, dịu dàng."
      },
      {
        "q": "京都《きょうと》は 東京《とうきょう》と 比《くら》べて どうですか。",
        "options": [
          "東京《とうきょう》より にぎやかです",
          "東京《とうきょう》ほど にぎやかじゃありませんが、住《す》みやすいです",
          "東京《とうきょう》と 同《おな》じです"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 東京ほどにぎやかじゃありませんが、住みやすい — không nhộn nhịp bằng nhưng dễ sống."
      },
      {
        "q": "リンさんは 日本語《にほんご》について どう 言《い》っていますか。",
        "options": [
          "勉強《べんきょう》すれば するほど 面白《おもしろ》いです",
          "難《むずか》しすぎて、やめたいです",
          "ベトナム語《ご》と 同《おな》じです"
        ],
        "answer": 0,
        "explain": "Đoạn 3: 勉強すればするほど面白いです — càng học càng thú vị."
      },
      {
        "q": "山田《やまだ》さんの 出身地《しゅっしんち》は どこですか。",
        "options": [
          "東京《とうきょう》",
          "京都《きょうと》",
          "大阪《おおさか》"
        ],
        "answer": 1,
        "explain": "Đoạn 2: 山田さんは京都から来ました."
      }
    ]
  },
  {
    "title": "Mô tả căn phòng mới",
    "paragraphs": [
      "私《わたし》は リンです。友達《ともだち》の 部屋《へや》は 八畳《はちじょう》です。私《わたし》の 部屋《へや》は 六畳《ろくじょう》です。友達《ともだち》の 部屋《へや》の 方《ほう》が 広《ひろ》いです。",
      "部屋《へや》は 明《あか》るくて、静《しず》かです。机《つくえ》は 大《おお》きくて 重《おも》いです。椅子《いす》は 軽《かる》くて、座《すわ》りやすいです。窓《まど》は 丸《まる》いです。",
      "私《わたし》は 友達《ともだち》の 部屋《へや》が 好《す》きです。でも、私《わたし》の 部屋《へや》も 住《す》みやすいです。小《ちい》さいですが、安心《あんしん》します。"
    ],
    "questions": [
      {
        "q": "友達《ともだち》の 部屋《へや》は 何畳《なんじょう》ですか。",
        "options": [
          "八畳《はちじょう》",
          "六畳《ろくじょう》",
          "四畳《よじょう》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: phòng của bạn là 8 chiếu, phòng của Linh là 6 chiếu — đúng hai kích thước đã chốt của Bài 14."
      },
      {
        "q": "椅子《いす》は どうですか。",
        "options": [
          "重《おも》くて、硬《かた》いです",
          "軽《かる》くて、座《すわ》りやすいです",
          "厚《あつ》いです"
        ],
        "answer": 1,
        "explain": "Đoạn 2: chiếc ghế nhẹ và dễ ngồi (mẫu 〜やすい của Bài 14)."
      },
      {
        "q": "リンさんは 自分《じぶん》の 部屋《へや》について どう 思《おも》いますか。",
        "options": [
          "不便《ふべん》です",
          "にぎやかすぎます",
          "小《ちい》さいですが、住《す》みやすいです"
        ],
        "answer": 2,
        "explain": "Đoạn 3: phòng của Linh tuy nhỏ nhưng dễ ở."
      },
      {
        "q": "友達《ともだち》の 部屋《へや》と リンさんの 部屋《へや》、どちらが 広《ひろ》いですか。",
        "options": [
          "リンさんの 部屋《へや》",
          "友達《ともだち》の 部屋《へや》",
          "同《おな》じ 大《おお》きさ"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 友達の部屋のほうが広いです (8 chiếu vs 6 chiếu)."
      }
    ]
  },
  {
    "title": "Người bạn mới Yamada Ken",
    "paragraphs": [
      "今年《ことし》、新《あたら》しい クラスメートが 来《き》ました。山田健《やまだけん》さんです。山田《やまだ》さんは 背《せ》が 高《たか》くて、身長《しんちょう》は 百七十五《ひゃくななじゅうご》センチ、体重《たいじゅう》は 六十五《ろくじゅうご》キロです。",
      "髪《かみ》は 短《みじか》くて、眼鏡《めがね》を かけていません。顔《かお》は 若《わか》くて、元気《げんき》そうです。性格《せいかく》は 真面目《まじめ》で、優《やさ》しいです。",
      "山田《やまだ》さんは 人気《にんき》が あります。みんなと 仲良《なかよ》く 話《はな》します。私《わたし》は 山田《やまだ》さんと 友達《ともだち》に なりました。"
    ],
    "questions": [
      {
        "q": "山田《やまだ》さんの 身長《しんちょう》と 体重《たいじゅう》は どのくらいですか。",
        "options": [
          "百七十五《ひゃくななじゅうご》センチ・六十五《ろくじゅうご》キロ",
          "百六十五《ひゃくろくじゅうご》センチ・七十五《ななじゅうご》キロ",
          "百七十五《ひゃくななじゅうご》センチ・五十五《ごじゅうご》キロ"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Yamada cao 175 cm, nặng 65 kg — đúng số đo đã chốt của Bài 14."
      },
      {
        "q": "山田《やまだ》さんは 眼鏡《めがね》を かけていますか。",
        "options": [
          "はい、かけています",
          "いいえ、かけていません",
          "時々《ときどき》 かけます"
        ],
        "answer": 1,
        "explain": "Đoạn 2: Yamada tóc ngắn và không đeo kính."
      },
      {
        "q": "山田《やまだ》さんの 性格《せいかく》は どうですか。",
        "options": [
          "頑固《がんこ》です",
          "恥《は》ずかしがりです",
          "真面目《まじめ》で、優《やさ》しいです"
        ],
        "answer": 2,
        "explain": "Đoạn 2: tính cách của Yamada nghiêm túc và hiền lành — đúng mô tả đã chốt của Bài 14."
      },
      {
        "q": "山田《やまだ》さんは クラスで どんな 存在《そんざい》ですか。",
        "options": [
          "静《しず》かで 話《はな》さない",
          "人気《にんき》が あって みんなと 仲良《なかよ》く 話《はな》す",
          "厳《きび》しい 先輩《せんぱい》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 人気があります，nói chuyện thân thiết với mọi người."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「真面目」の意味は？",
    "options": [
      "cứng đầu",
      "nghiêm túc / chăm chỉ",
      "vui tươi",
      "xấu hổ"
    ],
    "answer": 1,
    "explain": "真面目 (まじめ) = nghiêm túc, chăm chỉ, đứng đắn."
  },
  {
    "type": "Điền vào câu",
    "q": "京都《きょうと》は 東京《とうきょう》 ＿＿ にぎやかじゃありません。",
    "options": [
      "より",
      "ほど",
      "まで",
      "しか"
    ],
    "answer": 1,
    "explain": "Không ~ bằng: Bほど〜ない — 東京ほどにぎやかじゃありません."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「やさしい」が「dịu dàng」の意味になるのはどれですか。",
    "options": [
      "易しい",
      "優しい",
      "難しい",
      "嬉しい"
    ],
    "answer": 1,
    "explain": "優しい = dịu dàng. 易しい = dễ — lỗi kanji kinh điển của bài."
  },
  {
    "type": "Điền vào câu",
    "q": "山田《やまだ》さんは 背《せ》 ＿＿ 高《たか》いです。",
    "options": [
      "は",
      "が",
      "を",
      "に"
    ],
    "answer": 1,
    "explain": "Khung mô tả bộ phận: chủ đề は, bộ phận が — 背が高い."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「住みやすい」の意味は？",
    "options": [
      "khó ở",
      "dễ ở / dễ sống",
      "phòng rộng",
      "gần ga"
    ],
    "answer": 1,
    "explain": "住みやすい = thể ます bỏ ます + やすい = dễ ở."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng với 〜そうです (vẻ ngoài)？",
    "options": [
      "美味しいそうです",
      "美味しそうです",
      "美味しそうだそうです",
      "美味しいそうでした"
    ],
    "answer": 1,
    "explain": "Tính từ い bỏ い + そうです: 美味しそうです."
  },
  {
    "type": "Điền vào câu",
    "q": "勉強《べんきょう》すれば する ＿＿ 面白《おもしろ》いです。",
    "options": [
      "ほど",
      "より",
      "だけ",
      "まで"
    ],
    "answer": 0,
    "explain": "Càng ~ càng ~: 〜ば〜ほど — すればするほど."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「懐かしい」の意味は？",
    "options": [
      "hiếm lạ",
      "hoài niệm / gợi nhớ xưa",
      "tươi mới",
      "bình thường"
    ],
    "answer": 1,
    "explain": "懐かしい (なつかしい) = hoài niệm, gợi nhớ kỷ niệm."
  },
  {
    "type": "Điền vào câu",
    "q": "ハナさんは 眼鏡《めがね》を かけて ＿＿。",
    "options": [
      "います",
      "あります",
      "なります",
      "そうです"
    ],
    "answer": 0,
    "explain": "Trạng thái đang đeo: かけています."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「せまい」はどれですか。",
    "options": [
      "広い",
      "狭い",
      "薄い",
      "丸い"
    ],
    "answer": 1,
    "explain": "せまい = 狭い = hẹp, ngược với 広い (rộng)."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Muốn hỏi kỹ tính cách của một người mới gặp?",
    "options": [
      "どんな 人《ひと》ですか",
      "どんな 物《もの》ですか",
      "写真《しゃしん》を 見《み》せてください",
      "どう 違《ちが》いますか"
    ],
    "answer": 0,
    "explain": "どんな人ですか = Là người thế nào ạ?"
  },
  {
    "type": "Ngữ pháp",
    "q": "「この 鞄《かばん》は とても 丈夫《じょうぶ》 ＿＿＿ ですね。」(trông có vẻ)",
    "options": [
      "そう",
      "よう",
      "みたい",
      "らしい"
    ],
    "answer": 0,
    "explain": "なA (bỏ な) + そうです = trông có vẻ ~."
  },
  {
    "type": "Động từ",
    "q": "So sánh hai vật xem có gì giống và khác nhau dùng động từ nào?",
    "options": [
      "比《くら》べる",
      "怒《おこ》る",
      "泣《な》く",
      "描《か》く"
    ],
    "answer": 0,
    "explain": "比べる (くらべる) = so sánh."
  },
  {
    "type": "Thuật lại",
    "q": "「山田《やまだ》さんは この 本《ほん》が 面白《おもしろ》い ＿＿ 言《い》っていました。」",
    "options": [
      "と",
      "を",
      "か",
      "ば"
    ],
    "answer": 0,
    "explain": "[Thể thường] + と言っていました = ai đó bảo rằng."
  },
  {
    "type": "Biến đổi khả năng",
    "q": "「毎日《まいにち》 練習《れんしゅう》して 漢字《かんじ》が 読《よ》める ＿＿＿ なりました。」",
    "options": [
      "ように",
      "ことに",
      "みたいに",
      "そうに"
    ],
    "answer": 0,
    "explain": "V-る(khả năng) + ようになる = trở nên làm được."
  }
],
});
