import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { COMPARISON_TABLES } from "./comparisons";
import { makeLesson } from "./types";

const BASE = BASE_LESSONS[12]!;

export const LESSON_13: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Quy định & Nội quy",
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
    "id": "l13-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l13v-rule",
        "jp": "ルール",
        "reading": "ルール",
        "vi": "luật / quy định (cách nói thường ngày)",
        "ex": "ルールを 破《やぶ》ってはいけません。",
        "exVi": "Không được phá vỡ quy định.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-kisoku",
        "jp": "規則",
        "reading": "きそく",
        "vi": "quy tắc / nội quy (văn bản)",
        "ex": "規則《きそく》を 守《まも》ります。",
        "exVi": "Tôi tuân thủ nội quy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-内規",
        "jp": "内規",
        "reading": "ないき",
        "vi": "nội quy nội bộ",
        "ex": "アルバイト先《さき》の 内規《ないき》を よく 読《よ》みます。",
        "exVi": "Đọc kỹ nội quy của nơi làm thêm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-kinshi",
        "jp": "禁止",
        "reading": "きんし",
        "vi": "việc cấm / bị cấm",
        "ex": "ここは 撮影《さつえい》禁止《きんし》です。",
        "exVi": "Ở đây cấm chụp ảnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-kyoka",
        "jp": "許可",
        "reading": "きょか",
        "vi": "sự cho phép / giấy phép",
        "ex": "許可《きょか》を もらってから 入《はい》ります。",
        "exVi": "Nhận được sự cho phép rồi mới vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-chuui",
        "jp": "注意",
        "reading": "ちゅうい",
        "vi": "chú ý / sự cảnh báo",
        "ex": "先生《せんせい》に 注意《ちゅうい》されました。",
        "exVi": "Tôi bị cô giáo nhắc nhở.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-anzen",
        "jp": "安全",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "安全《あんぜん》の ために ルールを 守《まも》ります。",
        "exVi": "Vì an toàn, tôi tuân thủ quy định.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-kiken",
        "jp": "危険",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "ex": "危険《きけん》ですから、入《はい》ってはいけません。",
        "exVi": "Vì nguy hiểm nên không được vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-火気",
        "jp": "火気",
        "reading": "かき",
        "vi": "lửa / nguồn gây cháy",
        "ex": "寮《りょう》の 部屋《へや》では 火気《かき》 厳禁《げんきん》です。",
        "exVi": "Trong phòng ký túc xá nghiêm cấm lửa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-喫煙",
        "jp": "喫煙",
        "reading": "きつえん",
        "vi": "việc hút thuốc",
        "ex": "駅《えき》の ホームでの 喫煙《きつえん》は 禁止《きんし》です。",
        "exVi": "Cấm hút thuốc trên sân ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-飲酒",
        "jp": "飲酒",
        "reading": "いんしゅ",
        "vi": "việc uống rượu bia",
        "ex": "二十歳《はたち》 未満《みまん》の 飲酒《いんしゅ》は 法律《ほうりつ》で 禁止《きんし》されています。",
        "exVi": "Pháp luật cấm người dưới 20 tuổi uống rượu.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-駐車",
        "jp": "駐車",
        "reading": "ちゅうしゃ",
        "vi": "việc đỗ xe ô tô",
        "ex": "この 道路《どうろ》は 駐車《ちゅうしゃ》 禁止《きんし》です。",
        "exVi": "Con đường này cấm đỗ ô tô.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-駐輪",
        "jp": "駐輪",
        "reading": "ちゅうりん",
        "vi": "việc đỗ xe đạp",
        "ex": "店《みせ》の 前《まえ》に 駐輪《ちゅうりん》してはいけません。",
        "exVi": "Không được dựng xe đạp trước cửa hàng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-ゴミ",
        "jp": "ゴミ",
        "reading": "ゴミ",
        "vi": "rác thải",
        "ex": "朝《あさ》 八時《はちじ》までに ゴミを 出《だ》します。",
        "exVi": "Tôi đổ rác trước 8 giờ sáng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-bunbetsu",
        "jp": "分別",
        "reading": "ぶんべつ",
        "vi": "việc phân loại (rác)",
        "ex": "ゴミは 分別《ぶんべつ》しなければなりません。",
        "exVi": "Rác phải được phân loại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-souon",
        "jp": "騒音",
        "reading": "そうおん",
        "vi": "tiếng ồn",
        "ex": "夜《よる》の 騒音《そうおん》に 注意《ちゅうい》します。",
        "exVi": "Tôi chú ý tiếng ồn ban đêm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-時間",
        "jp": "時間",
        "reading": "じかん",
        "vi": "Thời gian",
        "ex": "燃《も》える ごみは 決《き》まった 曜日《ようび》の 朝《あさ》 8時《はちじ》の 収集《しゅうしゅう》 時間《じかん》までに 出《だ》します。",
        "exVi": "Rác cháy được phải mang ra trước 8 giờ sáng đúng ngày giờ thu gom.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-mongen",
        "jp": "門限",
        "reading": "もんげん",
        "vi": "giờ giới nghiêm (giờ phải về)",
        "ex": "門限《もんげん》は 夜《よる》 十一時《じゅういちじ》です。",
        "exVi": "Giờ giới nghiêm là 11 giờ đêm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-鍵",
        "jp": "鍵",
        "reading": "かぎ",
        "vi": "chìa khóa",
        "ex": "防犯《ぼうはん》のため 短《みじか》い 外出《がいしゅつ》でも 必《かなら》ず 玄関《げんかん》の 鍵《かぎ》を かけます。",
        "exVi": "Để phòng trộm dù ra ngoài một lát cũng nhất định phải khóa cửa ra vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-防犯",
        "jp": "防犯",
        "reading": "ぼうはん",
        "vi": "phòng chống tội phạm",
        "ex": "防犯《ぼうはん》のため 必《かなら》ず 鍵《かぎ》を かけます。",
        "exVi": "Khóa cửa cẩn thận để phòng chống trộm cắp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-防災",
        "jp": "防災",
        "reading": "ぼうさい",
        "vi": "phòng chống thiên tai",
        "ex": "防災《ぼうさい》グッズを リュックに 入《い》れておきます。",
        "exVi": "Chuẩn bị sẵn đồ phòng thiên tai trong ba lô.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-地震",
        "jp": "地震",
        "reading": "じしん",
        "vi": "động đất",
        "ex": "地震《じしん》が 起《お》きたら 机《つくえ》の 下《した》に 隠《かく》れます。",
        "exVi": "Khi động đất xảy ra thì chui xuống gầm bàn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-火事",
        "jp": "火事",
        "reading": "かじ",
        "vi": "hỏa hoạn / cháy nhà",
        "ex": "火事《かじ》の ときは エレベーターを 使《つか》いません。",
        "exVi": "Khi có hỏa hoạn tuyệt đối không dùng thang máy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-避難",
        "jp": "避難",
        "reading": "ひなん",
        "vi": "sơ tán / lánh nạn",
        "ex": "みんな 公園《こうえん》の 避難《ひなん》場所《ばしょ》へ 逃《に》げます。",
        "exVi": "Mọi người sơ tán ra công viên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-出口",
        "jp": "出口",
        "reading": "でぐち",
        "vi": "Cửa ra, lối ra",
        "ex": "地震《じしん》が 起《お》きたら エレベーターを 使《つか》わず 非常《ひじょう》 出口《でぐち》から 階段《かいだん》で 降《お》ります。",
        "exVi": "Khi có động đất không đi thang máy mà theo lối thoát hiểm đi bộ cầu thang.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-非常口",
        "jp": "非常口",
        "reading": "ひじょうぐち",
        "vi": "lối thoát hiểm",
        "ex": "緑《みどり》の マークが 非常口《ひじょうぐち》の 目印《めじるし》です。",
        "exVi": "Biển màu xanh lá là dấu hiệu lối thoát hiểm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-消火器",
        "jp": "消火器",
        "reading": "しょうかき",
        "vi": "bình chữa cháy",
        "ex": "廊下《ろうか》の 隅《すみ》に 消火器《しょうかき》が 置《お》いてあります。",
        "exVi": "Góc hành lang có đặt sẵn bình chữa cháy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-警報",
        "jp": "警報",
        "reading": "けいほう",
        "vi": "cảnh báo / chuông báo",
        "ex": "台風《たいふう》の 警報《けいほう》が 出《で》たら 授業《じゅぎょう》は 休《やす》みです。",
        "exVi": "Khi có cảnh báo bão thì trường cho nghỉ học.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-連絡先",
        "jp": "連絡先",
        "reading": "れんらくさき",
        "vi": "thông tin liên lạc",
        "ex": "緊急《きんきゅう》 連絡先《れんらくさき》を ノートに メモします。",
        "exVi": "Ghi số liên lạc khẩn cấp vào sổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-管理人",
        "jp": "管理人",
        "reading": "かんりにん",
        "vi": "người quản lý tòa nhà",
        "ex": "困《こま》った ときは 寮《りょう》の 管理人《かんりにん》に 相談《そうだん》します。",
        "exVi": "Khi gặp khó khăn thì trao đổi với quản lý ký túc xá.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-大家",
        "jp": "大家",
        "reading": "おおや",
        "vi": "chủ nhà",
        "ex": "一階《いっかい》に 大家《おおや》さんが 住《す》んでいます。",
        "exVi": "Chủ nhà sống ở tầng 1.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-kinjo",
        "jp": "近所",
        "reading": "きんじょ",
        "vi": "hàng xóm / khu vực lân cận",
        "ex": "近所《きんじょ》の 人《ひと》に 迷惑《めいわく》を かけてはいけません。",
        "exVi": "Không được làm phiền hàng xóm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-学校",
        "jp": "学校",
        "reading": "がっこう",
        "vi": "Trường học",
        "ex": "学校《がっこう》の 図書館《としょかん》では 飲食《いんしょく》と おしゃべりが 禁止《きんし》されています。",
        "exVi": "Trong thư viện trường nghiêm cấm ăn uống và nói chuyện ồn ào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-職場",
        "jp": "職場",
        "reading": "しょくば",
        "vi": "nơi làm việc",
        "ex": "新《あたら》しい 職場《しょくば》は 駅《えき》から 近《ちか》いです。",
        "exVi": "Nơi làm việc mới gần nhà ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-病院",
        "jp": "病院",
        "reading": "びょういん",
        "vi": "Bệnh viện",
        "ex": "病院《びょういん》の 廊下《ろうか》や 病室《びょうしつ》の 近くでは 携帯《けいたい》電話《でんわ》の 通話《つうわ》を 控《ひか》えます。",
        "exVi": "Ở hành lang bệnh viện và gần phòng bệnh phải hạn chế gọi điện thoại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-公共場所",
        "jp": "公共場所",
        "reading": "こうきょうばしょ",
        "vi": "nơi công cộng",
        "ex": "公共《こうきょう》場所《ばしょ》では マナーを 守《まも》ります。",
        "exVi": "Ở nơi công cộng cần tuân thủ phép lịch sự.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-電車",
        "jp": "電車",
        "reading": "でんしゃ",
        "vi": "Tàu điện",
        "ex": "電車《でんしゃ》の 中《なか》では 優先席《ゆうせんせき》 付近《ふきん》で 電源《でんげん》を 切《き》るのが マナーです。",
        "exVi": "Trên tàu điện quy tắc lịch sự là tắt nguồn điện thoại khi đứng gần ghế ưu tiên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-バス",
        "jp": "バス",
        "reading": "バス",
        "vi": "Xe buýt",
        "ex": "路線《ろせん》 バスの 車内《しゃない》では 危険《きけん》な ため 走《はし》っている 間《あいだ》は 歩《ある》かないでください。",
        "exVi": "Trên xe buýt xin đừng đi lại khi xe đang chạy vì rất nguy hiểm.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-keitai",
        "jp": "携帯電話",
        "reading": "けいたいでんわ",
        "vi": "điện thoại di động",
        "ex": "授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。",
        "exVi": "Trong giờ học không được dùng điện thoại.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-写真撮影",
        "jp": "写真撮影",
        "reading": "しゃしんさつえい",
        "vi": "việc chụp ảnh",
        "ex": "美術館《びじゅつかん》の 中《なか》は 写真撮影《しゃしんさつえい》 禁止《きんし》です。",
        "exVi": "Bên trong bảo tàng cấm chụp ảnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-tachiiri",
        "jp": "立入禁止",
        "reading": "たちいりきんし",
        "vi": "cấm vào / khu vực cấm",
        "ex": "あそこは 立入禁止《たちいりきんし》です。",
        "exVi": "Đằng kia là khu vực cấm vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-飲食禁止",
        "jp": "飲食禁止",
        "reading": "いんしょくきんし",
        "vi": "cấm ăn uống",
        "ex": "図書室《としょしつ》の 中《なか》は 飲食《いんしょく》禁止《きんし》です。",
        "exVi": "Trong phòng đọc thư viện cấm ăn uống.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-土足禁止",
        "jp": "土足禁止",
        "reading": "どそくきんし",
        "vi": "cấm đi giày dép từ ngoài vào",
        "ex": "体育館《たいいくかん》は 土足《どそく》禁止《きんし》ですから スリッパを 履《は》きます。",
        "exVi": "Nhà thi đấu cấm đi giày ngoài nên phải mang dép trong nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-予約",
        "jp": "予約",
        "reading": "よやく",
        "vi": "việc đặt hẹn (khám)",
        "ex": "マンションの 来客《らいきゃく》 駐車場《ちゅうしゃじょう》を 使《つか》うときは 管理《かんり》人《にん》室《しつ》で 事前《じぜん》 予約《よやく》が 要《い》ります。",
        "exVi": "Khi dùng chỗ đỗ xe cho khách ở chung cư phải đăng ký đặt trước với ban quản lý.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-申請",
        "jp": "申請",
        "reading": "しんせい",
        "vi": "việc đăng ký / nộp đơn xin",
        "ex": "駐輪場《ちゅうりんじょう》を 使《つか》うには 自転車《じてんしゃ》 登録《とうろく》 シールの 申請《しんせい》が 必要《ひつよう》です。",
        "exVi": "Để sử dụng nhà xe đạp cần làm đơn xin dán tem đăng ký xe.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-許可証",
        "jp": "許可証",
        "reading": "きょかしょう",
        "vi": "giấy phép",
        "ex": "自転車《じてんしゃ》 置《お》き場《ば》の 許可証《きょかしょう》を もらいます。",
        "exVi": "Xin giấy phép gửi xe đạp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-bakkin",
        "jp": "罰金",
        "reading": "ばっきん",
        "vi": "tiền phạt",
        "ex": "罰金《ばっきん》を 払《はら》わなければなりません。",
        "exVi": "Phải nộp tiền phạt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-sekinin",
        "jp": "責任",
        "reading": "せきにん",
        "vi": "trách nhiệm",
        "ex": "自分《じぶん》の 行動《こうどう》に 責任《せきにん》が あります。",
        "exVi": "Tôi có trách nhiệm với hành động của mình.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-義務",
        "jp": "義務",
        "reading": "ぎむ",
        "vi": "nghĩa vụ",
        "ex": "ゴミの 分別《ぶんべつ》は 住人《じゅうにん》の 義務《ぎむ》です。",
        "exVi": "Phân loại rác là nghĩa vụ của người cư trú.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-権利",
        "jp": "権利",
        "reading": "けんり",
        "vi": "quyền lợi",
        "ex": "誰《だれ》でも 質問《しつもん》する 権利《けんり》が あります。",
        "exVi": "Ai cũng có quyền đặt câu hỏi.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-相談",
        "jp": "相談",
        "reading": "そうだん",
        "vi": "trao đổi / tư vấn",
        "ex": "隣《となり》の 部屋《へや》の 夜中《よなか》の 騒音《そうおん》に 困《こま》ったら 管理会社《かんりがいしゃ》へ 相談《そうだん》します。",
        "exVi": "Nếu phiền vì tiếng ồn ban đêm ở phòng bên cạnh thì trao đổi với công ty quản lý.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-質問",
        "jp": "質問",
        "reading": "しつもん",
        "vi": "câu hỏi",
        "ex": "寮《りょう》の 門限《もんげん》や ごみ 出《だ》し ルールについて 管理人《かんりにん》さんに 質問《しつもん》しました。",
        "exVi": "Tôi đã hỏi bác quản lý về giờ giới nghiêm và quy định đổ rác ở ký túc xá.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13v-確認",
        "jp": "確認",
        "reading": "かくにん",
        "vi": "xác nhận / kiểm tra",
        "ex": "避難《ひなん》 訓練《くんれん》の 日《ひ》に 職場《しょくば》の 消火器《しょうかき》と 避難経路《ひなんけいろ》を 確認《かくにん》しました。",
        "exVi": "Ngày diễn tập phòng cháy tôi đã kiểm tra vị trí bình cứu hỏa và đường thoát nạn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l13-exp-dosoku",
        "jp": "土足厳禁",
        "reading": "どそくげんきん",
        "vi": "tuyệt đối không đi giày ngoài vào",
        "ex": "この 部屋《へや》は 土足厳禁《どそくげんきん》なので 靴《くつ》を 脱《ぬ》ぎます。",
        "exVi": "Phòng này cấm đi giày ngoài nên phải cởi giày.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l13-exp-hinanjo",
        "jp": "避難所",
        "reading": "ひなんじょ",
        "vi": "nơi lánh nạn (khi động đất/thiên tai)",
        "ex": "大きい 地震《じしん》の ときは 近《ちか》くの 学校の 避難所《ひなんじょ》へ 逃《に》げます。",
        "exVi": "Khi động đất lớn thì sơ tán tới trường học gần nhất.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l13-exp-bousai",
        "jp": "防災リュック",
        "reading": "ぼうさいリュック",
        "vi": "ba lô đồ cứu hộ khẩn cấp",
        "ex": "水《みず》や 懐中電灯《かいちゅうでんとう》を 防災《ぼうさい》リュックに 入《い》れておきます。",
        "exVi": "Chuẩn bị sẵn nước và đèn pin trong ba lô phòng thiên tai.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l13v-exp-1",
        "isExpanded": true,
        "jp": "燃えるごみ",
        "reading": "もえるごみ",
        "vi": "rác cháy được (rác sinh hoạt, thức ăn thừa)",
        "ex": "生《なま》ごみや 紙《かみ》くずは 水《みず》を 切《き》って 燃《も》える ごみの 袋《ふくろ》に 出《だ》します。",
        "exVi": "Rác thức ăn thừa và giấy vụn vắt ráo nước rồi cho vào túi rác cháy được.",
        "layer": "core"
      },
      {
        "id": "l13v-exp-2",
        "isExpanded": true,
        "jp": "燃えないごみ",
        "reading": "もえないごみ",
        "vi": "rác không cháy được (kim loại nhỏ, thủy tinh)",
        "ex": "割《わ》れた 皿《さら》や 電池《でんち》は 分《わ》けて 燃《も》えない ごみの 日《ひ》に 出《だ》します。",
        "exVi": "Đĩa vỡ hay pin bỏ riêng để vứt đúng ngày rác không cháy được.",
        "layer": "core"
      },
      {
        "id": "l13v-exp-3",
        "isExpanded": true,
        "jp": "資源ごみ",
        "reading": "しげんごみ",
        "vi": "rác tái chế (chai nhựa, lon, giấy báo)",
        "ex": "ペットボトルは キャップと ラベルを はがして 資源《しげん》ごみに 出《だ》します。",
        "exVi": "Chai nhựa phải tháo nắp và bóc nhãn riêng rồi mới bỏ vào rác tái chế.",
        "layer": "n4"
      },
      {
        "id": "l13v-exp-4",
        "isExpanded": true,
        "jp": "駐輪禁止",
        "reading": "ちゅうりんきんし",
        "vi": "cấm đỗ xe đạp",
        "ex": "駅前《えきまえ》の 通《とお》りは 駐輪《ちゅうりん》 禁止《きんし》なので 地下《ちか》の 駐輪場《ちゅうりんじょう》に 停《と》めます。",
        "exVi": "Phố trước ga cấm dựng xe đạp nên tôi gửi vào bãi đỗ xe dưới hầm.",
        "layer": "core"
      },
      {
        "id": "l13v-exp-5",
        "isExpanded": true,
        "jp": "緊急連絡先",
        "reading": "きんきゅうれんらくさき",
        "vi": "địa chỉ / số liên hệ khẩn cấp",
        "ex": "アパートの 契約書《けいやくしょ》と 大学《だいがく》の 届出《とどけで》に 緊急《きんきゅう》 連絡先《れんらくさき》を 書《か》きます。",
        "exVi": "Tôi ghi số liên hệ khẩn cấp lên hợp đồng nhà và hồ sơ trường học.",
        "layer": "n4"
      },
      {
        "id": "l13v-exp-6",
        "isExpanded": true,
        "jp": "防災訓練",
        "reading": "ぼうさいくんれん",
        "vi": "diễn tập phòng chống thiên tai",
        "ex": "9月《くがつ》に 地域《ちいき》の 防災《ぼうさい》 訓練《くんれん》に 参加《さんか》して 消火器《しょうかき》を 使《つか》ってみました。",
        "exVi": "Tháng 9 tôi tham gia diễn tập phòng cháy địa phương và tập dùng bình cứu hỏa.",
        "layer": "n4"
      }
    ]
  },
  {
    "id": "l13-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l13v-必要な",
        "jp": "必要な",
        "reading": "ひつよう",
        "vi": "cần thiết / sự cần thiết",
        "ex": "停電《ていでん》に 備《そな》えて 懐中電灯《かいちゅうでんとう》や 非常食《ひじょうしょく》など 必要《ひつよう》な ものを 防災《ぼうさい》リュックに 詰《つ》めます。",
        "exVi": "Để phòng mất điện tôi xếp những vật cần thiết như đèn pin, đồ ăn dự trữ vào ba lô khẩn cấp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-大切な",
        "jp": "大切な",
        "reading": "たいせつな",
        "vi": "quan trọng",
        "ex": "災害《さいがい》の ときに 家族《かぞく》と 連絡《れんらく》を 取《と》る 方法《ほうほう》を 決《き》めておくことは とても 大切《たいせつ》です。",
        "exVi": "Thống nhất trước cách liên lạc với gia đình khi có thiên tai là điều rất quan trọng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-正確な",
        "jp": "正確な",
        "reading": "せいかくな",
        "vi": "chính xác",
        "ex": "119番《ひゃくじゅうきゅうばん》へ 通報《つうほう》するときは 慌《あわ》てず 正確《せいかく》な 住所《じゅうしょ》を 伝《つた》えます。",
        "exVi": "Khi gọi cấp cứu cứu hỏa 119 phải bình tĩnh báo chính xác địa chỉ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-正式な",
        "jp": "正式な",
        "reading": "せいしきな",
        "vi": "chính thức",
        "ex": "イベントでの 撮影《さつえい》は 主催者《しゅさいしゃ》の 正式《せいしき》な 許可《きょか》を 取《と》ってから 行《おこな》います。",
        "exVi": "Quay chụp tại sự kiện phải có sự cho phép chính thức từ ban tổ chức.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-簡単な",
        "jp": "簡単な",
        "reading": "かんたんな",
        "vi": "đơn giản / dễ",
        "ex": "ごみの 分別《ぶんべつ》 カレンダーを 見《み》れば 何《なに》を いつ 出《だ》すか 簡単《かんたん》に 分《わ》かります。",
        "exVi": "Xem lịch phân loại rác sẽ dễ dàng biết thứ gì vứt ngày nào.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-複雑な",
        "jp": "複雑な",
        "reading": "ふくざつな",
        "vi": "phức tạp",
        "ex": "市町村《しちょうそん》に よって プラスチック ごみの 分別《ぶんべつ》 ルールが 少《すこ》し 複雑《ふくざつ》な 所《ところ》も あります。",
        "exVi": "Tùy thành phố mà quy định phân loại rác nhựa có chỗ khá phức tạp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-静かな",
        "jp": "静かな",
        "reading": "しずか",
        "vi": "Trầm, yên lặng",
        "ex": "深夜《しんや》の 住宅街《じゅうたくがい》では 洗濯機《せんたくき》を 回《まわ》さず 静《しず》かに 過《す》ごします。",
        "exVi": "Đêm khuya ở khu dân cư giữ yên tĩnh và tránh chạy máy giặt gây ồn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-うるさい",
        "jp": "うるさい",
        "reading": "うるさい",
        "vi": "ồn ào / ầm ĩ",
        "ex": "夜《よる》 遅《おそ》くに うるさい 声《こえ》を 出《だ》してはいけません。",
        "exVi": "Đêm khuya không được nói to gây ồn ào.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l13v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "自治《じち》体《たい》の ごみ 分別《ぶんべつ》 アプリが あれば 回収日《かいしゅうび》を 忘《わす》れず 便利《べんり》です。",
        "exVi": "Có ứng dụng phân loại rác của chính quyền địa phương sẽ không bị quên ngày thu gom rất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l13v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "ごみ 収集《しゅうしゅう》の時間《じかん》が 早《はや》いのは 朝《あさ》 弱《よわ》い 人《ひと》には 不便《ふべん》かも しれません。",
        "exVi": "Giờ thu gom rác hơi sớm có lẽ hơi bất tiện với người hay dậy muộn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      }
    ]
  },
  {
    "id": "l13-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l13v-必ず",
        "jp": "必ず",
        "reading": "かならず",
        "vi": "nhất định / chắc chắn",
        "ex": "部屋《へや》に 入《はい》る 前《まえ》は 土足《どそく》 厳禁《げんきん》なので 玄関《げんかん》で 必《かなら》ず 靴《くつ》を 脱《ぬ》ぎます。",
        "exVi": "Nơi cấm đi giày vào nhà thì nhất định phải cởi giày ngay ở lối vào.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-絶対に",
        "jp": "絶対に",
        "reading": "ぜったいに",
        "vi": "tuyệt đối",
        "ex": "廊下《ろうか》で 絶対《ぜったい》に 走《はし》ってはいけません。",
        "exVi": "Tuyệt đối không được chạy ở hành lang.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "非常ベル《ひじょうベル》が 鳴《な》ったら 荷物《にもつ》を 持《も》たず すぐ 外《そと》へ 避難《ひなん》してください。",
        "exVi": "Khi chuông báo cháy kêu hãy sơ tán ra ngoài ngay lập tức không mang đồ lỉnh kỉnh.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "ゴミ 収集車《しゅうしゅうしゃ》は 8時《はちじ》に もう 通《とお》り過《す》ぎて しまいました。",
        "exVi": "Xe thu gom rác đã đi qua lúc 8 giờ rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "許可《きょか》が まだ 降《お》りていないので、ここに ポスターを 貼《は》ってはいけません。",
        "exVi": "Vẫn chưa có giấy phép nên không được dán áp phích ở đây.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-全部",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "Toàn bộ, tất cả",
        "ex": "退去《たいきょ》する 前《まえ》に 部屋《へや》に 置《お》いた 家具《かぐ》を 全部《ぜんぶ》 片《かた》づけなければなりません。",
        "exVi": "Trước khi chuyển đi phải dọn dẹp sạch toàn bộ đồ đạc trong phòng.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "夜《よる》 10時《じゅうじ》を 過《す》ぎたので テレビの 音《おと》を 少《すこ》し 小《ちい》さく しました。",
        "exVi": "Qua 10 giờ tối rồi nên tôi vặn nhỏ tiếng tivi xuống một chút.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-ゆっくり",
        "jp": "ゆっくり",
        "reading": "ゆっくり",
        "vi": "chậm rãi / từ từ",
        "ex": "階段《かいだん》や 廊下《ろうか》が 濡《ぬ》れているので 転《ころ》ばないように ゆっくり 歩《ある》きます。",
        "exVi": "Cầu thang và hành lang đang ướt nên đi chậm rãi kẻo trượt ngã.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-早く",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "寮《りょう》の 門限《もんげん》が 11時《じゅういちじ》なので 早《はや》く 帰《かえ》るように しています。",
        "exVi": "Ký túc xá giới nghiêm lúc 11 giờ nên tôi cố gắng về sớm.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l13v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "万が一《まんがいち》に 備《そな》え、時々《ときどき》 防災《ぼうさい》 バッグの 水《みず》の 消費期限《しょうひきげん》を 点検《てんけん》します。",
        "exVi": "Để đề phòng tình huống khẩn cấp thỉnh thoảng tôi kiểm tra hạn nước uống trong ba lô cứu hộ.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l13-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l13v-ここで写真を撮ってもいいですか",
        "jp": "ここで写真を撮ってもいいですか",
        "reading": "ここでしゃしんをとってもいいですか",
        "vi": "tôi chụp ảnh ở đây được không",
        "ex": "すみません、ここで 写真《しゃしん》を 撮《と》ってもいいですか。",
        "exVi": "Xin lỗi, ở đây có được phép chụp ảnh không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-喫煙はどこですか",
        "jp": "喫煙はどこですか",
        "reading": "きつえんはどこですか",
        "vi": "khu vực hút thuốc ở đâu ạ",
        "ex": "すみません、喫煙所《きつえんじょ》は どこですか。",
        "exVi": "Xin lỗi, chỗ hút thuốc ở đâu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-ゴミはどこに捨てますか",
        "jp": "ゴミはどこに捨てますか",
        "reading": "ゴミはどこにすてますか",
        "vi": "vứt rác ở đâu vậy ạ",
        "ex": "すみません、燃《も》えない ゴミは どこに 捨《す》てますか。",
        "exVi": "Xin lỗi, rác không cháy bỏ ở đâu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-門限は何時ですか",
        "jp": "門限は何時ですか",
        "reading": "もんげんはなんじですか",
        "vi": "giờ giới nghiêm là mấy giờ",
        "ex": "寮《りょう》の 門限《もんげん》は 夜《よる》 何時《なんじ》ですか。",
        "exVi": "Giờ đóng cửa ký túc xá là mấy giờ tối ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-鍵をなくしました",
        "jp": "鍵をなくしました",
        "reading": "かぎをなくしました",
        "vi": "tôi làm mất chìa khóa rồi",
        "ex": "すみません、部屋《へや》の 鍵《かぎ》を なくしました。",
        "exVi": "Xin lỗi, tôi làm mất chìa khóa phòng rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-避難場所はどこですか",
        "jp": "避難場所はどこですか",
        "reading": "ひなんばしょはどこですか",
        "vi": "nơi sơ tán ở đâu ạ",
        "ex": "地震《じしん》の ときの 避難場所《ひなんばしょ》は どこですか。",
        "exVi": "Điểm sơ tán khi có động đất ở đâu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-許可が必要です",
        "jp": "許可が必要です",
        "reading": "きょかがひつようです",
        "vi": "cần phải có sự cho phép",
        "ex": "教室《きょうしつ》を 夜間《やかん》に 使《つか》う ときは 許可《きょか》が 必要《ひつよう》です。",
        "exVi": "Dùng phòng học buổi tối cần xin phép.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-すみません",
        "jp": "すみません",
        "reading": "すみません",
        "vi": "Xin lỗi",
        "ex": "注意《ちゅうい》 看板《かんばん》に 気《き》づかず 入《はい》ってしまい「すみません、すぐ 出《で》ます」と 謝《あやま》りました。",
        "exVi": "Không để ý biển báo nên đi nhầm vào và xin lỗi ngay ‘Xin lỗi, tôi ra ngay đây ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-気をつけます",
        "jp": "気をつけます",
        "reading": "きをつけます",
        "vi": "tôi sẽ chú ý / rút kinh nghiệm",
        "ex": "すみません、これから 気《き》をつけます。",
        "exVi": "Xin lỗi, từ nay tôi sẽ chú ý ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l13v-立ち入り禁止です",
        "jp": "立ち入り禁止です",
        "reading": "たちいりきんしです",
        "vi": "khu vực cấm vào",
        "ex": "「ここは 関係《かんけい》者《しゃ》以外《いがい》 立《た》ち入《い》り禁止《きんし》です。」",
        "exVi": "Đây là khu vực cấm người không phận sự vào.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l13v-写真撮影は禁止です",
        "jp": "写真撮影は禁止です",
        "reading": "しゃしんさつえいはきんしです",
        "vi": "cấm chụp ảnh",
        "ex": "「館内《かんない》の 写真《しゃしん》撮影《さつえい》は 禁止《きんし》です。」",
        "exVi": "Cấm chụp ảnh bên trong tòa nhà.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l13v-静かにしてください",
        "jp": "静かにしてください",
        "reading": "しずかにしてください",
        "vi": "xin hãy giữ yên lặng",
        "ex": "「テスト中《ちゅう》ですから 静《しず》かにしてください。」",
        "exVi": "Đang trong giờ kiểm tra xin hãy giữ yên lặng.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l13v-ご注意ください",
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
        "id": "l13v-ありがとうございました",
        "jp": "ありがとうございました",
        "reading": "ありがとうございました",
        "vi": "xin cảm ơn quý khách",
        "ex": "落とし物《おとしもの》を 届《とど》けて 警察官《けいさつかん》に「ご親切《しんせつ》に ありがとうございました」と 言《い》われました。",
        "exVi": "Nhặt được đồ rơi mang nộp lại được chú cảnh sát cảm ơn ‘Cảm ơn cháu rất tốt bụng ạ’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l13-exp-phr-1",
        "jp": "ここは撮影禁止ですよ",
        "reading": "ここはさつえいきんしですよ",
        "vi": "Ở đây cấm quay phim chụp ảnh đấy.",
        "ex": "美術館《びじゅつかん》の 中《なか》は 撮影禁止《さつえいきんし》なので カメラを しまいます。",
        "exVi": "Bên trong bảo tàng cấm chụp ảnh nên cất máy ảnh đi nhé.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l13-exp-phr-2",
        "jp": "マナーモードにしてください",
        "reading": "マナーモードにしてください",
        "vi": "Vui lòng chuyển điện thoại sang chế độ im lặng.",
        "ex": "電車内《でんしゃない》での 通話《つうわ》は 控《ひか》え、マナーモードに してください。",
        "exVi": "Xin hạn chế gọi điện trên tàu và để chế độ im lặng.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l13-exp-phr-3",
        "jp": "非常口はどちらですか",
        "reading": "ひじょうぐちはどちらですか",
        "vi": "Cửa thoát hiểm ở phía nào ạ?",
        "ex": "万が一《まんがいち》の ために 非常口《ひじょうぐち》を 確認《かくにん》しておきます。",
        "exVi": "Tôi xem sẵn cửa thoát hiểm phòng trường hợp khẩn cấp.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l13v-exp-7",
        "isExpanded": true,
        "jp": "ここは撮影禁止ですか",
        "reading": "ここはさつえいきんしですか",
        "vi": "Ở đây có cấm chụp ảnh không ạ?",
        "ex": "美術館《びじゅつかん》の 展示《てんじ》室《しつ》で 係員《かかりいん》に「ここは 撮影《さつえい》 禁止《きんし》ですか」と 確認《かくにん》します。",
        "exVi": "Ở phòng trưng bày bảo tàng tôi hỏi nhân viên ‘Ở đây có cấm chụp ảnh không ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      },
      {
        "id": "l13v-exp-8",
        "isExpanded": true,
        "jp": "ペットボトルはどこに捨てますか",
        "reading": "ペットボトルはどこにすてますか",
        "vi": "Chai nhựa vứt vào thùng nào vậy ạ?",
        "ex": "駅《えき》の ごみ箱《ばこ》の 前《まえ》で「ペットボトルは どこに 捨《す》てますか」と 聞《き》きます。",
        "exVi": "Đứng trước thùng rác trong ga tôi hỏi ‘Chai nhựa bỏ vào đâu vậy ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l13-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l13v-manner",
        "jp": "マナー",
        "reading": "マナー",
        "vi": "phép lịch sự / cách cư xử nơi công cộng",
        "ex": "マナーを 守《まも》りましょう。",
        "exVi": "Chúng ta hãy giữ phép lịch sự.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-yakusoku",
        "jp": "約束",
        "reading": "やくそく",
        "vi": "lời hứa / điều đã hẹn, đã cam kết",
        "ex": "約束《やくそく》を 守《まも》ります。",
        "exVi": "Tôi giữ lời hứa.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-kibishii",
        "jp": "厳しい",
        "reading": "きびしい",
        "vi": "nghiêm khắc / khắt khe",
        "ex": "この 学校《がっこう》の 規則《きそく》は 厳《きび》しいです。",
        "exVi": "Nội quy của trường này nghiêm khắc.",
        "category": "Tính từ",
        "adjectiveType": "い",
        "layer": "reference"
      },
      {
        "id": "l13v-kousoku",
        "jp": "校則",
        "reading": "こうそく",
        "vi": "nội quy trường học",
        "ex": "校則《こうそく》を 読《よ》みました。",
        "exVi": "Tôi đã đọc nội quy trường.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-kigen",
        "jp": "期限",
        "reading": "きげん",
        "vi": "thời hạn / hạn chót",
        "ex": "期限《きげん》を 守《まも》らなければなりません。",
        "exVi": "Phải giữ đúng thời hạn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-shigo",
        "jp": "私語",
        "reading": "しご",
        "vi": "nói chuyện riêng (trong giờ)",
        "ex": "試験中《しけんちゅう》は 私語《しご》を してはいけません。",
        "exVi": "Trong giờ thi không được nói chuyện riêng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-rouka",
        "jp": "廊下",
        "reading": "ろうか",
        "vi": "hành lang",
        "ex": "廊下《ろうか》を 走《はし》ってはいけません。",
        "exVi": "Không được chạy ở hành lang.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-toshoshitsu",
        "jp": "図書室",
        "reading": "としょしつ",
        "vi": "phòng thư viện",
        "ex": "図書室《としょしつ》では 静《しず》かに しなければなりません。",
        "exVi": "Ở thư viện phải giữ yên tĩnh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-henkyaku",
        "jp": "返却",
        "reading": "へんきゃく",
        "vi": "việc trả lại (sách mượn, đồ mượn)",
        "ex": "本《ほん》の 返却《へんきゃく》は 二週間《にしゅうかん》までです。",
        "exVi": "Hạn trả sách là trong 2 tuần.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-satsuei",
        "jp": "撮影",
        "reading": "さつえい",
        "vi": "việc quay phim / chụp ảnh (trang trọng)",
        "ex": "博物館《はくぶつかん》は 撮影《さつえい》禁止《きんし》です。",
        "exVi": "Bảo tàng cấm chụp ảnh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-ryou",
        "jp": "寮",
        "reading": "りょう",
        "vi": "ký túc xá",
        "ex": "寮《りょう》の 規則《きそく》を 聞《き》きました。",
        "exVi": "Tôi đã nghe nội quy ký túc xá.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-gaihaku",
        "jp": "外泊",
        "reading": "がいはく",
        "vi": "việc ngủ ở ngoài qua đêm",
        "ex": "外泊《がいはく》の 時《とき》は 届《とど》けを 出《だ》します。",
        "exVi": "Khi ngủ ở ngoài, tôi nộp đơn báo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-shoutou",
        "jp": "消灯",
        "reading": "しょうとう",
        "vi": "việc tắt đèn (giờ tắt đèn chung)",
        "ex": "消灯《しょうとう》は 十二時《じゅうにじ》です。",
        "exVi": "Giờ tắt đèn là 12 giờ đêm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-touban",
        "jp": "当番",
        "reading": "とうばん",
        "vi": "phiên trực / người trực nhật",
        "ex": "今日《きょう》は ゴミ出《だ》しの 当番《とうばん》です。",
        "exVi": "Hôm nay tôi trực đổ rác.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-meiwaku",
        "jp": "迷惑",
        "reading": "めいわく",
        "vi": "sự phiền toái / làm phiền người khác",
        "ex": "迷惑《めいわく》に なりますから、静《しず》かに します。",
        "exVi": "Vì sẽ làm phiền nên tôi giữ yên tĩnh.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-kyoudou",
        "jp": "共同",
        "reading": "きょうどう",
        "vi": "chung / dùng chung",
        "ex": "共同《きょうどう》の 台所《だいどころ》を 掃除《そうじ》します。",
        "exVi": "Tôi dọn bếp dùng chung.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-kinen",
        "jp": "禁煙",
        "reading": "きんえん",
        "vi": "cấm hút thuốc",
        "ex": "駅《えき》は 禁煙《きんえん》です。",
        "exVi": "Nhà ga cấm hút thuốc.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-kitsuenjo",
        "jp": "喫煙所",
        "reading": "きつえんじょ",
        "vi": "khu vực được hút thuốc",
        "ex": "喫煙所《きつえんじょ》は 外《そと》に あります。",
        "exVi": "Khu hút thuốc ở bên ngoài.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-chuusha",
        "jp": "駐車禁止",
        "reading": "ちゅうしゃきんし",
        "vi": "cấm đỗ xe",
        "ex": "ここは 駐車禁止《ちゅうしゃきんし》です。",
        "exVi": "Ở đây cấm đỗ xe.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-yuusenseki",
        "jp": "優先席",
        "reading": "ゆうせんせき",
        "vi": "ghế ưu tiên (cho người già, bầu, khuyết tật)",
        "ex": "優先席《ゆうせんせき》の 付近《ふきん》では 混雑《こんざつ》 時に《じに》 携帯《けいたい》電話《でんわ》の 電源《でんげん》を 切《き》ります。",
        "exVi": "Khu vực gần ghế ưu tiên lúc đông người thì tắt nguồn điện thoại di động.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-mannermode",
        "jp": "マナーモード",
        "reading": "マナーモード",
        "vi": "chế độ im lặng (điện thoại)",
        "ex": "電車《でんしゃ》では マナーモードに します。",
        "exVi": "Trên tàu tôi để điện thoại ở chế độ im lặng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-oudanhodou",
        "jp": "横断歩道",
        "reading": "おうだんほどう",
        "vi": "vạch sang đường cho người đi bộ",
        "ex": "横断歩道《おうだんほどう》を 渡《わた》ります。",
        "exVi": "Tôi sang đường ở vạch dành cho người đi bộ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-warikomi",
        "jp": "割り込み",
        "reading": "わりこみ",
        "vi": "việc chen ngang hàng",
        "ex": "割《わ》り込《こ》みを してはいけません。",
        "exVi": "Không được chen ngang hàng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-retsu",
        "jp": "列",
        "reading": "れつ",
        "vi": "hàng (người xếp hàng)",
        "ex": "列《れつ》に 並《なら》びます。",
        "exVi": "Tôi xếp vào hàng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-hyoujiki",
        "jp": "標識",
        "reading": "ひょうしき",
        "vi": "biển báo / ký hiệu hướng dẫn",
        "ex": "標識《ひょうしき》を 見《み》てください。",
        "exVi": "Hãy xem biển báo.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-todoke",
        "jp": "届け",
        "reading": "とどけ",
        "vi": "đơn báo / tờ trình (nộp cho trường, cơ quan)",
        "ex": "欠席《けっせき》の 届《とど》けを 出《だ》します。",
        "exVi": "Tôi nộp đơn báo nghỉ học.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-riyuu",
        "jp": "理由",
        "reading": "りゆう",
        "vi": "lý do",
        "ex": "理由《りゆう》を 説明《せつめい》します。",
        "exVi": "Tôi giải thích lý do.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-tokubetsu",
        "jp": "特別",
        "reading": "とくべつ",
        "vi": "đặc biệt",
        "ex": "特別《とくべつ》な 理由《りゆう》が あります。",
        "exVi": "Có lý do đặc biệt.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-reigai",
        "jp": "例外",
        "reading": "れいがい",
        "vi": "ngoại lệ",
        "ex": "例外《れいがい》は ありません。",
        "exVi": "Không có ngoại lệ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-ihan",
        "jp": "違反",
        "reading": "いはん",
        "vi": "việc vi phạm",
        "ex": "規則《きそく》違反《いはん》です。",
        "exVi": "Đó là vi phạm nội quy.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-shuuryou",
        "jp": "終了",
        "reading": "しゅうりょう",
        "vi": "việc kết thúc (trang trọng)",
        "ex": "受付《うけつけ》は 五時《ごじ》で 終了《しゅうりょう》します。",
        "exVi": "Quầy tiếp nhận kết thúc lúc 5 giờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l13v-jiyuu",
        "jp": "自由",
        "reading": "じゆう",
        "vi": "tự do",
        "ex": "自由《じゆう》ですが、マナーは 守《まも》ります。",
        "exVi": "Được tự do nhưng vẫn giữ phép lịch sự.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l13vb-mamoru",
    "jp": "守る",
    "reading": "まもる",
    "group": "I",
    "vi": "tuân thủ / giữ / bảo vệ",
    "masu": "守ります",
    "te": "守って",
    "particle": "[Quy định / lời hứa / giờ] を 守る",
    "structure": "[Cái gì] を 守ります",
    "usage": "Thực hiện đúng nội quy, đúng giờ hẹn, giữ bí mật.",
    "ex": "みんなが 気持ちよく 暮《く》らすために 寮《りょう》の ルールを 守《まも》ります。",
    "exVi": "Mọi người tuân thủ nội quy ký túc xá để sống thoải mái.",
    "useCases": [
      {
        "label": "Tuân thủ quy định / nội quy",
        "phrase": "規則を守る",
        "meaning": "Thực hiện đúng luật lệ chung.",
        "ex": "図書館《としょかん》では 静《しず》かに する マナーを 守《まも》らなければなりません。",
        "exVi": "Ở thư viện phải giữ phép lịch sự im lặng."
      },
      {
        "label": "Đúng giờ hẹn / giờ giới nghiêm",
        "phrase": "門限を守る",
        "meaning": "Về nhà hoặc có mặt đúng thời gian quy định.",
        "ex": "シフトの 時間《じかん》と 約束《やくそく》を きちんと 守《まも》ります。",
        "exVi": "Giữ đúng giờ ca làm và lời hứa."
      },
      {
        "label": "Bảo vệ an toàn bản thân",
        "phrase": "命を守る",
        "meaning": "Làm theo hướng dẫn phòng chống thiên tai.",
        "ex": "地震《じしん》の ときは まず 自分《じぶん》の 頭《あたま》を 守《まも》ってください。",
        "exVi": "Khi có động đất trước hết hãy bảo vệ đầu của mình."
      }
    ]
  },
  {
    "id": "l13vb-yaburu",
    "jp": "破る",
    "reading": "やぶる",
    "group": "I",
    "vi": "vi phạm / xé rách",
    "masu": "破ります",
    "te": "破って",
    "particle": "[Quy định / lời hứa / giấy] を 破る",
    "structure": "[Cái gì] を 破ります",
    "usage": "Làm trái nội quy, thất hứa hoặc làm rách giấy. Nhóm I: やぶって.",
    "ex": "もし 規則《きそく》を 破《やぶ》ったら 罰金《ばっきん》を 払《はら》う ことも あります。",
    "exVi": "Nếu vi phạm quy định có thể phải nộp phạt.",
    "useCases": [
      {
        "label": "Không được phá vỡ nội quy",
        "phrase": "ルールを破らない",
        "meaning": "Nhắc nhở tuân thủ quy tắc chung.",
        "ex": "安全《あんぜん》の ための ルールを 絶対《ぜったい》に 破《やぶ》ってはいけません。",
        "exVi": "Tuyệt đối không được vi phạm quy định an toàn."
      },
      {
        "label": "Thất hứa với bạn",
        "phrase": "約束を破る",
        "meaning": "Không làm theo điều đã hẹn trước.",
        "ex": "友達《ともだち》との 約束《やくそく》を 破《やぶ》って 謝《あやま》りました。",
        "exVi": "Thất hứa với bạn nên tôi đã xin lỗi."
      },
      {
        "label": "Xé rách giấy / phong bì",
        "phrase": "封筒を破る",
        "meaning": "Xé rách bao bì khi mở hoặc vô tình làm rách.",
        "ex": "大切《たいせつ》な 書類《しょるい》を 誤《あやま》って 破《やぶ》ってしまいました。",
        "exVi": "Tôi lỡ tay làm rách tờ giấy quan trọng."
      }
    ]
  },
  {
    "id": "l13vb-禁止する",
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
    "id": "l13vb-許可する",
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
    "id": "l13vb-注意する",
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
    "id": "l13vb-気をつける",
    "jp": "気をつける",
    "reading": "きをつける",
    "group": "II",
    "vi": "cẩn thận / chú ý / giữ gìn",
    "masu": "気をつけます",
    "te": "気をつけて",
    "particle": "[Điều gì] に 気をつける",
    "structure": "[Điều gì] に 気をつけます",
    "usage": "Cảnh giác, giữ gìn sức khỏe hoặc cẩn thận khi đi đường (dùng với に).",
    "ex": "夜《よる》 遅《おそ》く 帰《かえ》るときは 自転車《じてんしゃ》や 車《くるま》に 気《き》をつけてください。",
    "exVi": "Tối về muộn hãy cẩn thận xe đạp và ô tô nhé.",
    "useCases": [
      {
        "label": "Giữ gìn sức khỏe",
        "phrase": "体に気をつける",
        "meaning": "Nhắc nhau giữ ấm hay phòng cảm cúm.",
        "ex": "寒《さむ》く なってきたので 風邪《かぜ》に 気《き》をつけてください。",
        "exVi": "Trời trở lạnh rồi nên hãy cẩn thận kẻo cảm nhé."
      },
      {
        "label": "Cẩn thận tránh sai sót",
        "phrase": "言葉遣いに気をつける",
        "meaning": "Chú ý lời ăn tiếng nói ở chỗ làm.",
        "ex": "アルバイト中《ちゅう》は お客様《きゃくさま》への 敬語《けいご》に 気《き》をつけます。",
        "exVi": "Lúc làm thêm chú ý dùng kính ngữ với khách."
      },
      {
        "label": "Hứa rút kinh nghiệm",
        "phrase": "これから気をつけます",
        "meaning": "Đáp lại khi được nhắc nhở nội quy.",
        "ex": "すみません、これからは 音《おと》を 出《だ》さないように 気《き》をつけます。",
        "exVi": "Xin lỗi, từ nay tôi sẽ chú ý không gây tiếng ồn."
      }
    ]
  },
  {
    "id": "l13vb-suteru",
    "jp": "捨てる",
    "reading": "すてる",
    "group": "II",
    "vi": "vứt / bỏ đi",
    "masu": "捨てます",
    "te": "捨てて",
    "particle": "[Rác / đồ] を [Nơi] に 捨てる",
    "structure": "[Đồ] を [Nơi] に 捨てます",
    "usage": "Vứt bỏ rác thải hay đồ không dùng nữa vào thùng rác.",
    "ex": "ゴミを 正《ただ》しい ゴミ箱《ばこ》に 捨《す》てます。",
    "exVi": "Tôi bỏ rác vào đúng thùng quy định.",
    "useCases": [
      {
        "label": "Vứt rác đúng nơi",
        "phrase": "ゴミを捨てる",
        "meaning": "Tuân thủ phân loại và nơi bỏ rác.",
        "ex": "ペットボトルは プラスチックの 袋《ふくろ》に 捨《す》ててください。",
        "exVi": "Chai nhựa hãy bỏ vào túi rác nhựa."
      },
      {
        "label": "Không xả rác bừa bãi",
        "phrase": "道に捨てないで",
        "meaning": "Nhắc nhở nội quy nơi công cộng.",
        "ex": "公園《こうえん》に ゴミを 捨《す》ててはいけません。",
        "exVi": "Không được vứt rác bừa bãi trong công viên."
      },
      {
        "label": "Bỏ đồ cũ khi dọn nhà",
        "phrase": "いらない物を捨てる",
        "meaning": "Lọc bỏ những đồ không còn sử dụng.",
        "ex": "引《ひ》っ越《こ》しの 前《まえ》に 古《ふる》い 家具《かぐ》を 捨《す》てました。",
        "exVi": "Trước khi chuyển nhà tôi đã bỏ đồ nội thất cũ."
      }
    ]
  },
  {
    "id": "l13vb-分ける",
    "jp": "分ける",
    "reading": "わける",
    "group": "II",
    "vi": "phân loại / chia ra",
    "masu": "分けます",
    "te": "分けて",
    "particle": "[Cái gì] を [Nhóm] に 分ける",
    "structure": "[Vật] を 分けます",
    "usage": "Phân loại rác thải hoặc chia đồ ăn/túi thành từng phần.",
    "ex": "燃《も》える ゴミと 燃《も》えない ゴミに 分《わ》けます。",
    "exVi": "Chia thành rác cháy được và rác không cháy được.",
    "useCases": [
      {
        "label": "Phân loại rác sinh hoạt",
        "phrase": "ゴミを分ける",
        "meaning": "Quy tắc bắt buộc khi ở Nhật.",
        "ex": "瓶《びん》と 缶《かん》は 別《べつ》の 袋《ふくろ》に 分《わ》けて 出《だ》します。",
        "exVi": "Chai thủy tinh và lon chia ra túi riêng rồi đem đổ."
      },
      {
        "label": "Chia túi khi mua hàng",
        "phrase": "袋を分ける",
        "meaning": "Tách đồ nóng và đồ lạnh vào 2 túi ở konbini.",
        "ex": "温《あたた》かい 物《もの》と 冷《つめ》たい 物《もの》を 別々《べつべつ》に 分《わ》けてください。",
        "exVi": "Xin chia đồ nóng và đồ lạnh ra túi riêng giúp tôi."
      },
      {
        "label": "Chia sẻ đồ ăn với bạn",
        "phrase": "お菓子を分ける",
        "meaning": "Chia phần đồ ăn cho mọi người.",
        "ex": "お土産《みやげ》の お菓子《かし》を みんなで 分《わ》けて 食《た》べました。",
        "exVi": "Mọi người cùng chia nhau ăn bánh kẹo quà lưu niệm."
      }
    ]
  },
  {
    "id": "l13vb-tomeru",
    "jp": "止める",
    "reading": "とめる",
    "group": "II",
    "vi": "dừng lại / tắt / ngăn",
    "masu": "止めます",
    "te": "止めて",
    "particle": "[Xe / máy / nước] を 止める",
    "structure": "[Cái gì] を 止めます",
    "usage": "Tha động từ nhóm II: chủ động cho xe dừng lại, tắt vòi nước hoặc khóa thẻ.",
    "ex": "運転手《うんてんしゅ》さん、次《つぎ》の 角《かど》で タクシーを 止《と》めてください。",
    "exVi": "Bác tài ơi, cho cháu dừng xe ở góc phố tới nhé.",
    "useCases": [
      {
        "label": "Nhờ tài xế dừng xe",
        "phrase": "ここで止めてください",
        "meaning": "Câu nói khi xuống taxi.",
        "ex": "すみません、あの コンビニの 前《まえ》で 止《と》めてください。",
        "exVi": "Xin lỗi, dừng giúp cháu ở trước konbini kia ạ."
      },
      {
        "label": "Khóa thẻ ngân hàng khi mất",
        "phrase": "カードを止める",
        "meaning": "Gọi ngân hàng khóa giao dịch khẩn cấp.",
        "ex": "カードが 見つからなければ《みつからなければ》 すぐ 銀行《ぎんこう》で 止《と》めてもらいます。",
        "exVi": "Không tìm thấy thẻ thì báo ngân hàng khóa ngay."
      },
      {
        "label": "Khóa vòi nước / ngừng việc",
        "phrase": "水道を止める",
        "meaning": "Tắt nguồn nước để sửa chữa.",
        "ex": "修理《しゅうり》の ため 午前中《ごぜんちゅう》は 水道《すいどう》を 止《と》めます。",
        "exVi": "Để sửa chữa nên buổi sáng tạm ngắt nước."
      }
    ]
  },
  {
    "id": "l13vb-停める",
    "jp": "停める",
    "reading": "とめる",
    "group": "II",
    "vi": "đỗ / đậu (xe)",
    "masu": "停めます",
    "te": "停めて",
    "particle": "[Xe] を [Bãi] に 停める",
    "structure": "[Xe] を [Chỗ] に 停めます",
    "usage": "Dùng chữ Kanji 停 cho việc đỗ xe ô tô/xe đạp vào một vị trí cố định.",
    "ex": "自転車《じてんしゃ》は 駅《えき》の 駐輪場《ちゅうりんじょう》に 停《と》めなければなりません。",
    "exVi": "Phải dựng xe đạp vào bãi đỗ xe của nhà ga.",
    "useCases": [
      {
        "label": "Dựng xe đạp đúng chỗ",
        "phrase": "駐輪場に停める",
        "meaning": "Tránh bị cẩu xe do đỗ sai chỗ.",
        "ex": "歩道《ほどう》に 自転車《じてんしゃ》を 停《と》めてはいけません。",
        "exVi": "Không được dựng xe đạp trên vỉa hè."
      },
      {
        "label": "Đỗ ô tô ở bãi xe",
        "phrase": "駐車場に停める",
        "meaning": "Cất xe vào khu vực đỗ có vạch kẻ.",
        "ex": "スーパーの 裏《うら》に 車《くるま》を 停《と》めて 買《か》い物《もの》を します。",
        "exVi": "Đỗ ô tô phía sau siêu thị rồi đi mua sắm."
      },
      {
        "label": "Biển cấm đậu xe",
        "phrase": "駐車禁止の場所に停めない",
        "meaning": "Tuân thủ quy định đường phố.",
        "ex": "消防車《しょうぼうしゃ》の 邪魔《じゃま》に なるので ここに 停《と》めないでください。",
        "exVi": "Sẽ cản trở xe cứu hỏa nên đừng đậu xe ở đây."
      }
    ]
  },
  {
    "id": "l13vb-撮る",
    "jp": "撮る",
    "reading": "とる",
    "group": "I",
    "vi": "chụp (ảnh) / quay (phim)",
    "masu": "撮ります",
    "te": "撮って",
    "particle": "[Ảnh / cảnh] を 撮る",
    "structure": "[Cái gì] を 撮ります",
    "usage": "Chụp hình lưu niệm hoặc quay video bằng máy ảnh/điện thoại. Nhóm I: とって.",
    "ex": "桜《さくら》の 木《き》の 前《まえ》で 友達《ともだち》と 写真《しゃしん》を 撮《と》りました。",
    "exVi": "Tôi đã chụp ảnh cùng bạn trước cây hoa anh đào.",
    "useCases": [
      {
        "label": "Chụp ảnh phong cảnh",
        "phrase": "景色を撮る",
        "meaning": "Lưu lại kỷ niệm chuyến du lịch.",
        "ex": "湖《みずうみ》に 映《うつ》った 美《うつく》しい 紅葉《こうよう》を 撮《と》りました。",
        "exVi": "Tôi đã chụp cảnh lá đỏ tuyệt đẹp soi bóng trên hồ."
      },
      {
        "label": "Xin phép trước khi chụp",
        "phrase": "写真を撮ってもいいですか",
        "meaning": "Kiểm tra quy định nơi công cộng/bảo tàng.",
        "ex": "すみません、ここで 写真《しゃしん》を 撮《と》ってもいいですか。",
        "exVi": "Xin lỗi, tôi chụp ảnh ở đây được không ạ?"
      },
      {
        "label": "Nhờ người qua đường chụp hộ",
        "phrase": "写真を撮ってもらう",
        "meaning": "Nhờ ai đó chụp chung cả nhóm.",
        "ex": "すみません、シャッターを 押《お》して 撮《と》ってもらえませんか。",
        "exVi": "Xin lỗi, anh/chị bấm máy chụp hộ chúng tôi một tấm được không ạ?"
      }
    ]
  },
  {
    "id": "l13vb-話す",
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
    "id": "l13vb-連絡する",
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
    "id": "l13vb-相談する",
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
    "id": "l13vb-確認する",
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
    "id": "l13vb-申請する",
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
    "id": "l13vb-避難する",
    "jp": "避難する",
    "reading": "ひなんする",
    "group": "III",
    "vi": "sơ tán / lánh nạn",
    "masu": "避難します",
    "te": "避難して",
    "particle": "[Nơi an toàn] へ / に 避難する",
    "structure": "[Nơi] へ 避難します",
    "usage": "Di chuyển khẩn cấp tới nơi an toàn khi có động đất, hỏa hoạn, bão lụt.",
    "ex": "地震《じしん》が 収《おさ》まったら 広《ひろ》い 公園《こうえん》へ 避難《ひなん》します。",
    "exVi": "Động đất ngớt thì sơ tán ra công viên rộng.",
    "useCases": [
      {
        "label": "Di chuyển tới điểm sơ tán",
        "phrase": "避難場所へ避難する",
        "meaning": "Nhớ sẵn địa điểm sơ tán gần nhà.",
        "ex": "台風《たいふう》で 川《かわ》の 水《みず》が 増《ふ》えたら すぐ 学校《がっこう》へ 避難《ひなん》します。",
        "exVi": "Khi bão làm nước sông dâng cao thì sơ tán ngay tới trường học."
      },
      {
        "label": "Tham gia diễn tập phòng cháy",
        "phrase": "避難訓練をする",
        "meaning": "Tập dượt kỹ năng thoát hiểm tại trường/nơi làm.",
        "ex": "半年《はんとし》に 一回《いっかい》、学校《がっこう》で 避難《ひなん》 訓練《くんれん》を します。",
        "exVi": "Nửa năm một lần trường tổ chức diễn tập sơ tán."
      },
      {
        "label": "Tránh dùng thang máy khi sơ tán",
        "phrase": "非常口から避難する",
        "meaning": "Tìm biển màu xanh lối thoát hiểm.",
        "ex": "火事《かじ》の ときは 煙《けむり》に 気《き》をつけて 非常口《ひじょうぐち》から 避難《ひなん》します。",
        "exVi": "Khi cháy nhà cần chú ý khói và thoát ra qua lối thoát hiểm."
      }
    ]
  },
  {
    "id": "l13vb-逃げる",
    "jp": "逃げる",
    "reading": "にげる",
    "group": "II",
    "vi": "chạy thoát / bỏ chạy",
    "masu": "逃げます",
    "te": "逃げて",
    "particle": "[Nơi nguy hiểm] から [Nơi an toàn] へ 逃げる",
    "structure": "[Nơi] へ 逃げます",
    "usage": "Chạy thật nhanh ra khỏi khu vực nguy hiểm khi xảy ra sự cố.",
    "ex": "火事《かじ》だ！ すぐ 階段《かいだん》を 使《つか》って 外《そと》へ 逃《に》げて！",
    "exVi": "Cháy rồi! Mau dùng cầu thang bộ chạy ra ngoài đi!",
    "useCases": [
      {
        "label": "Chạy khỏi đám cháy / nguy hiểm",
        "phrase": "外へ逃げる",
        "meaning": "Thoát thân khẩn cấp trong thiên tai.",
        "ex": "警報《けいほう》が 鳴《な》ったら 荷物《にもつ》を 置《お》いて すぐ 逃《に》げてください。",
        "exVi": "Chuông báo kêu thì bỏ đồ lại chạy thoát ngay."
      },
      {
        "label": "Chạy vào nơi trú ẩn",
        "phrase": "建物の外へ逃げる",
        "meaning": "Tìm chỗ trống thoáng tránh vật rơi.",
        "ex": "大きい 地震《じしん》の 後《あと》は 海《うみ》から 高《たか》い 所《ところ》へ 逃《に》げます。",
        "exVi": "Sau động đất lớn thì chạy từ biển lên chỗ cao."
      },
      {
        "label": "Không trốn tránh trách nhiệm",
        "phrase": "失敗から逃げない",
        "meaning": "Nghĩa bóng: đối diện giải quyết vấn đề.",
        "ex": "ミスを しても 逃《に》げずに 正直《しょうじき》に 謝《あやま》りましょう。",
        "exVi": "Dù mắc lỗi cũng đừng né tránh mà hãy thành thật xin lỗi."
      }
    ]
  },
  {
    "id": "l13vb-助ける",
    "jp": "助ける",
    "reading": "たすける",
    "group": "II",
    "vi": "giúp đỡ / cứu giúp",
    "masu": "助けます",
    "te": "助けて",
    "particle": "[Ai] を 助ける",
    "structure": "[Ai] を 助けます",
    "usage": "Giúp ai vượt qua khó khăn hoặc cứu người gặp nạn.",
    "ex": "道《みち》に 迷《まよ》っていた ところを 駅員《えきいん》さんに 助《たす》けられました。",
    "exVi": "Lúc đang lạc đường tôi được nhân viên nhà ga giúp đỡ.",
    "useCases": [
      {
        "label": "Kêu gọi giúp đỡ khẩn cấp",
        "phrase": "助けてください",
        "meaning": "Câu cầu cứu khi gặp tai nạn hoặc rắc rối.",
        "ex": "すみません、急病《きゅうびょう》の 人《ひと》が います。誰《だれ》か 助《たす》けてください。",
        "exVi": "Xin lỗi, có người bị bệnh đột ngột, ai đó giúp với ạ!"
      },
      {
        "label": "Giúp đỡ bạn bè / đồng nghiệp",
        "phrase": "困っている人を助ける",
        "meaning": "Chia sẻ công việc khi đồng nghiệp bận rộn.",
        "ex": "忙《いそが》しい 時間《じかん》は 同僚《どうりょう》と 助《たす》け合《あ》って 働《はたら》きます。",
        "exVi": "Giờ cao điểm đồng nghiệp hỗ trợ giúp đỡ lẫn nhau."
      },
      {
        "label": "Cứu trợ thiên tai",
        "phrase": "お年寄りを助ける",
        "meaning": "Giúp người già trẻ em sơ tán an toàn.",
        "ex": "地震《じしん》の とき 近所《きんじょ》の 人《ひと》が みんなを 助《たす》けてくれました。",
        "exVi": "Lúc động đất hàng xóm đã giúp đỡ mọi người."
      }
    ]
  },
  {
    "id": "l13vb-呼ぶ",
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
    "id": "l13-exp-vb-hikaeru",
    "jp": "控える",
    "reading": "ひかえる",
    "group": "II",
    "particle": "[Hành động] を 控える",
    "structure": "[Việc không nên] を 控えます",
    "masu": "控えます",
    "te": "控えて",
    "usage": "Hạn chế, kiềm chế không làm việc gì nơi công cộng (gọi điện trên tàu, ăn đồ nặng mùi).",
    "vi": "hạn chế / tránh làm",
    "ex": "電車《でんしゃ》の 中《なか》での 電話《でんわ》は 控《ひか》えてください。",
    "exVi": "Xin hạn chế gọi điện thoại trên tàu.",
    "useCases": [
      {
        "label": "Hạn chế nói chuyện to",
        "phrase": "大きな声を控える",
        "meaning": "Giữ trật tự ban đêm ở ký túc xá.",
        "ex": "夜《よる》 十時《じゅうじ》 過《す》ぎたら 大声《おおごえ》を 控《ひか》えます。",
        "exVi": "Sau 10 giờ đêm thì hạn chế nói lớn tiếng."
      },
      {
        "label": "Kiêng đồ cay / rượu",
        "phrase": "お酒を控える",
        "meaning": "Giữ sức khỏe khi uống thuốc.",
        "ex": "薬《くすり》を 飲《の》んでいるので お酒《さけ》は 控《ひか》えます。",
        "exVi": "Vì đang uống thuốc nên tôi kiêng rượu."
      },
      {
        "label": "Ghi chú lại",
        "phrase": "メモを控える",
        "meaning": "Ghi nhanh thông tin quan trọng.",
        "ex": "連絡先《れんらくさき》を 手帳《てちょう》に 控《ひか》えておきました。",
        "exVi": "Tôi đã ghi sẵn số liên lạc vào sổ tay."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "規",
    "on": "キ",
    "kun": "—",
    "vi": "quy / thước",
    "compounds": [
      {
        "jp": "規則",
        "reading": "きそく",
        "vi": "quy tắc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "則",
    "on": "ソク",
    "kun": "—",
    "vi": "tắc / luật",
    "compounds": [
      {
        "jp": "規則",
        "reading": "きそく",
        "vi": "quy tắc",
        "inLesson": true
      },
      {
        "jp": "校則",
        "reading": "こうそく",
        "vi": "nội quy trường",
        "inLesson": true
      }
    ]
  },
  {
    "char": "内",
    "on": "ナイ",
    "kun": "うち",
    "vi": "bên trong",
    "compounds": [
      {
        "jp": "案内",
        "reading": "あんない",
        "vi": "hướng dẫn",
        "inLesson": true
      },
      {
        "jp": "内規",
        "reading": "ないき",
        "vi": "nội quy",
        "inLesson": true
      }
    ]
  },
  {
    "char": "禁",
    "on": "キン",
    "kun": "—",
    "vi": "cấm",
    "compounds": [
      {
        "jp": "禁止",
        "reading": "きんし",
        "vi": "cấm",
        "inLesson": true
      },
      {
        "jp": "禁煙",
        "reading": "きんえん",
        "vi": "cấm hút thuốc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "止",
    "on": "シ",
    "kun": "と・まる",
    "vi": "dừng",
    "compounds": [
      {
        "jp": "禁止",
        "reading": "きんし",
        "vi": "cấm",
        "inLesson": true
      },
      {
        "jp": "止める",
        "reading": "とめる",
        "vi": "đỗ / dừng xe",
        "inLesson": true
      }
    ]
  },
  {
    "char": "許",
    "on": "キョ",
    "kun": "ゆる・す",
    "vi": "cho phép",
    "compounds": [
      {
        "jp": "許可",
        "reading": "きょか",
        "vi": "sự cho phép",
        "inLesson": true
      },
      {
        "jp": "許す",
        "reading": "ゆるす",
        "vi": "cho phép / tha thứ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "可",
    "on": "カ",
    "kun": "—",
    "vi": "có thể / cho phép",
    "compounds": [
      {
        "jp": "許可",
        "reading": "きょか",
        "vi": "cho phép",
        "inLesson": true
      },
      {
        "jp": "可能",
        "reading": "かのう",
        "vi": "có khả năng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "注",
    "on": "チュウ",
    "kun": "そそ・ぐ",
    "vi": "chú / rót vào",
    "compounds": [
      {
        "jp": "注文",
        "reading": "ちゅうもん",
        "vi": "việc gọi món",
        "inLesson": true
      },
      {
        "jp": "注意",
        "reading": "ちゅうい",
        "vi": "chú ý",
        "inLesson": true
      }
    ]
  },
  {
    "char": "意",
    "on": "イ",
    "kun": "—",
    "vi": "ý",
    "compounds": [
      {
        "jp": "注意",
        "reading": "ちゅうい",
        "vi": "chú ý",
        "inLesson": true
      },
      {
        "jp": "意見",
        "reading": "いけん",
        "vi": "ý kiến (Bài 15)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "安",
    "on": "アン",
    "kun": "やす・い",
    "vi": "rẻ / yên",
    "compounds": [
      {
        "jp": "安い",
        "reading": "やすい",
        "vi": "rẻ",
        "inLesson": true
      },
      {
        "jp": "安全",
        "reading": "あんぜん",
        "vi": "an toàn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "全",
    "on": "ゼン",
    "kun": "まった・く",
    "vi": "toàn bộ / an toàn",
    "compounds": [
      {
        "jp": "安全",
        "reading": "あんぜん",
        "vi": "an toàn",
        "inLesson": true
      },
      {
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "tất cả",
        "inLesson": true
      }
    ]
  },
  {
    "char": "危",
    "on": "キ",
    "kun": "あぶ・ない",
    "vi": "nguy",
    "compounds": [
      {
        "jp": "危険",
        "reading": "きけん",
        "vi": "nguy hiểm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "喫",
    "on": "キツ",
    "kun": "—",
    "vi": "hút / uống",
    "compounds": [
      {
        "jp": "喫煙",
        "reading": "きつえん",
        "vi": "hút thuốc",
        "inLesson": true
      },
      {
        "jp": "喫茶店",
        "reading": "きっさてん",
        "vi": "quán cà phê",
        "inLesson": true
      }
    ]
  },
  {
    "char": "煙",
    "on": "エン",
    "kun": "けむり",
    "vi": "khói",
    "compounds": [
      {
        "jp": "喫煙所",
        "reading": "きつえんじょ",
        "vi": "chỗ hút thuốc",
        "inLesson": true
      },
      {
        "jp": "禁煙",
        "reading": "きんえん",
        "vi": "cấm hút thuốc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "酒",
    "on": "シュ",
    "kun": "さけ",
    "vi": "rượu",
    "compounds": [
      {
        "jp": "お酒",
        "reading": "おさけ",
        "vi": "rượu sake",
        "inLesson": true
      },
      {
        "jp": "飲酒",
        "reading": "いんしゅ",
        "vi": "uống rượu",
        "inLesson": true
      }
    ]
  },
  {
    "char": "駐",
    "on": "チュウ",
    "kun": "—",
    "vi": "đậu / đỗ (xe)",
    "compounds": [
      {
        "jp": "駐車場",
        "reading": "ちゅうしゃじょう",
        "vi": "bãi đỗ ô tô",
        "inLesson": true
      },
      {
        "jp": "駐輪場",
        "reading": "ちゅうりんじょう",
        "vi": "bãi đỗ xe đạp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "輪",
    "on": "リン",
    "kun": "わ",
    "vi": "bánh xe / vòng",
    "compounds": [
      {
        "jp": "駐輪",
        "reading": "ちゅうりん",
        "vi": "đỗ xe đạp",
        "inLesson": true
      },
      {
        "jp": "指輪",
        "reading": "ゆびわ",
        "vi": "nhẫn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "別",
    "on": "ベツ",
    "kun": "わか・れる",
    "vi": "phân biệt / riêng",
    "compounds": [
      {
        "jp": "分別",
        "reading": "ぶんべつ",
        "vi": "phân loại",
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
    "char": "騒",
    "on": "ソウ",
    "kun": "さわ・ぐ",
    "vi": "ồn ào",
    "compounds": [
      {
        "jp": "騒音",
        "reading": "そうおん",
        "vi": "tiếng ồn",
        "inLesson": true
      },
      {
        "jp": "騒ぐ",
        "reading": "さわぐ",
        "vi": "làm ồn",
        "inLesson": true
      }
    ]
  },
  {
    "char": "音",
    "on": "オン・イン",
    "kun": "おと・ね",
    "vi": "ÂM",
    "compounds": [
      {
        "jp": "音",
        "reading": "おと",
        "vi": "âm thanh, tiếng động",
        "inLesson": true
      },
      {
        "jp": "音読み",
        "reading": "おんよみ",
        "vi": "âm On",
        "inLesson": true
      },
      {
        "jp": "音楽",
        "reading": "おんがく",
        "vi": "âm nhạc",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l13-g-1",
    "title": "Mệnh lệnh thân mật: 〜ろ / 〜え",
    "formula": "Nhóm I: u→e · Nhóm II: る→ろ · する→しろ · 来る→こい",
    "useVi": "Dùng trên biển báo ngắn gọn, khẩu lệnh khẩn cấp hoặc mệnh lệnh dứt khoát.",
    "examples": [
      {
        "jp": "地震《じしん》の ときは すぐ 安全《あんぜん》な 場所《ばしょ》へ 逃《に》げろ。",
        "vi": "Khi có động đất hãy chạy ngay đến nơi an toàn."
      },
      {
        "jp": "交差点《こうさてん》の 標識《ひょうしき》に 「止《と》まれ」と 書《か》いてある。",
        "vi": "Trên biển báo ở ngã tư có ghi 'Dừng lại'."
      }
    ],
    "dialogueJp": "地震《じしん》の ときは すぐ 安全《あんぜん》な 場所《ばしょ》へ 逃《に》げろ。",
    "dialogueVi": "Khi có động đất hãy chạy ngay đến nơi an toàn.",
    "priority": 1
  },
  {
    "id": "l13-g-2",
    "title": "Cấm đoán thân mật: V-る + な",
    "formula": "V-る (dạng từ điển) + な",
    "useVi": "Dùng trên biển cảnh báo cấm đoán mạnh mẽ hoặc lời nhắc dứt khoát không được làm.",
    "examples": [
      {
        "jp": "危険《きけん》だから 非常口《ひじょうぐち》の 前《まえ》に 荷物《にもつ》を 置《お》くな。",
        "vi": "Nguy hiểm lắm nên cấm để đồ đạc trước cửa thoát hiểm."
      },
      {
        "jp": "建物《たてもの》の 中《なか》で 火《ひ》を 使《つか》うな。",
        "vi": "Không được sử dụng lửa bên trong tòa nhà."
      }
    ],
    "dialogueJp": "危険《きけん》だから 非常口《ひじょうぐち》の 前《まえ》に 荷物《にもつ》を 置《お》くな。",
    "dialogueVi": "Nguy hiểm lắm nên cấm để đồ đạc trước cửa thoát hiểm.",
    "priority": 1
  },
  {
    "id": "l13-g-4",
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
    "priority": 1
  },
  {
    "id": "l13-g-5",
    "title": "〜ずに",
    "formula": "V-ない (bỏ ない) + ずに (する → せずに)",
    "useVi": "Dùng trang trọng hơn ないで để diễn tả không làm việc V₁ mà làm V₂ hoặc vẫn giữ nguyên.",
    "examples": [
      {
        "jp": "非常口《ひじょうぐち》を 確認《かくにん》せずに 仕事《しごと》を 始《はじ》めてはいけません。",
        "vi": "Không được bắt đầu làm việc mà chưa kiểm tra lối thoát hiểm."
      },
      {
        "jp": "傘《かさ》を 持《も》たずに 出《で》かけて、雨《あめ》に 濡《ぬ》れました。",
        "vi": "Ra ngoài mà không mang ô nên tôi bị ướt mưa."
      }
    ],
    "dialogueJp": "非常口《ひじょうぐち》を 確認《かくにん》せずに 仕事《しごと》を 始《はじ》めてはいけません。",
    "dialogueVi": "Không được bắt đầu làm việc mà chưa kiểm tra lối thoát hiểm.",
    "priority": 1
  },
  {
    "id": "l13-g-6",
    "title": "〜てはいけません",
    "formula": "V-て + はいけません",
    "useVi": "Dùng để biểu thị điều bị cấm hoặc không được phép làm.",
    "examples": [
      {
        "jp": "この 部屋《へや》で タバコを 吸《す》ってはいけません。",
        "vi": "Không được hút thuốc trong căn phòng này."
      },
      {
        "jp": "病院《びょういん》の 中《なか》で 大《おお》きい 声《こえ》を 出《だ》してはいけません。",
        "vi": "Không được nói to trong bệnh viện."
      }
    ],
    "dialogueJp": "この 部屋《へや》で タバコを 吸《す》ってはいけません。",
    "dialogueVi": "Không được hút thuốc trong căn phòng này.",
    "priority": 1
  },
  {
    "id": "l13-g-7",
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
    "priority": 1
  },
  {
    "id": "l13-g-8",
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
    "priority": 2
  },
  {
    "id": "l13-g-3",
    "title": "Bị động sai khiến: 〜させられる",
    "formula": "Nhóm I: a+される/させられる · Nhóm II: させられる · する→させられる",
    "useVi": "Dùng để diễn tả việc bản thân bị ép buộc hoặc miễn cưỡng phải làm theo quy định hay yêu cầu.",
    "examples": [
      {
        "jp": "ルールを 破《やぶ》って 長《なが》い 反省文《はんせいぶん》を 書《か》かされました。",
        "vi": "Vì vi phạm nội quy nên tôi bị bắt viết bản kiểm điểm dài."
      },
      {
        "jp": "規則《きそく》で 毎日《まいにち》 ヘルメットを かぶらされます。",
        "vi": "Theo quy định, hằng ngày tôi bắt buộc phải đội mũ bảo hiểm."
      }
    ],
    "dialogueJp": "ルールを 破《やぶ》って 長《なが》い 反省文《はんせいぶん》を 書《か》かされました。",
    "dialogueVi": "Vì vi phạm nội quy nên tôi bị bắt viết bản kiểm điểm dài.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["kyoka-kinshi-gimu-advice"]!,
    COMPARISON_TABLES["naide-nakute-zuni"]!,
    COMPARISON_TABLES["decision-plan"]!,
    COMPARISON_TABLES["kanou-shieki-ukemi"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: BASE.dialogues,
  listening: BASE.listening,
  reading: {
  "title": "Một ngày tuân thủ nội quy của Linh",
  "paragraphs": [
    "私《わたし》は 学校《がっこう》の 寮《りょう》に 住《す》んでいます。寮《りょう》には 規則《きそく》が あります。門限《もんげん》は 夜《よる》 十一時《じゅういちじ》で、消灯《しょうとう》は 十二時《じゅうにじ》です。外泊《がいはく》する 時《とき》は、前《まえ》の日《ひ》までに 届《とど》けを 出《だ》さなければなりません。ゴミは 分別《ぶんべつ》して、決《き》まった 日《ひ》に 出《だ》します。",
    "学校《がっこう》でも 規則《きそく》が あります。授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。宿題《しゅくだい》は 金曜日《きんようび》までに 提出《ていしゅつ》しなければなりません。図書室《としょしつ》では 静《しず》かに すること、本《ほん》は 二週間《にしゅうかん》までに 返却《へんきゃく》すること、と 書《か》いてあります。",
    "最初《さいしょ》は 規則《きそく》が 厳《きび》しいと 思《おも》いました。でも、規則《きそく》は 安全《あんぜん》の ため、みんなが 気持《きも》ちよく 生活《せいかつ》する ためです。今《いま》は 規則《きそく》を 守《まも》ることが 当《あ》たり前《まえ》に なりました。"
  ],
  "questions": [
    {
      "q": "寮《りょう》の 門限《もんげん》と 消灯《しょうとう》は 何時《なんじ》ですか。",
      "options": [
        "門限《もんげん》 十時《じゅうじ》・消灯《しょうとう》 十一時《じゅういちじ》",
        "門限《もんげん》 十一時《じゅういちじ》・消灯《しょうとう》 十二時《じゅうにじ》",
        "門限《もんげん》 十二時《じゅうにじ》・消灯《しょうとう》 一時《いちじ》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 門限は夜十一時、消灯は十二時 — giới nghiêm 11 giờ, tắt đèn 12 giờ."
    },
    {
      "q": "図書室《としょしつ》の 規則《きそく》は 何《なん》ですか。",
      "options": [
        "大《おお》きい 声《こえ》で 話《はな》すこと",
        "静《しず》かに することと、本《ほん》を 二週間《にしゅうかん》までに 返却《へんきゃく》すること",
        "本《ほん》を 好《す》きなだけ 借《か》りること"
      ],
      "answer": 1,
      "explain": "Đoạn 2: phải giữ yên tĩnh và trả sách trong 2 tuần (mẫu 〜こと của bài)."
    },
    {
      "q": "リンさんは 規則《きそく》について どう 思《おも》うように なりましたか。",
      "options": [
        "厳《きび》しすぎて、守《まも》りたくない",
        "安全《あんぜん》と 生活《せいかつ》の ためで、守《まも》るのが 当《あ》たり前《まえ》",
        "規則《きそく》は 必要《ひつよう》ない"
      ],
      "answer": 1,
      "explain": "Đoạn 3: quy định là vì an toàn và cuộc sống chung; giờ tuân thủ đã thành điều đương nhiên."
    },
    {
      "q": "外泊《がいはく》する ときは いつまでに 届《とど》けを 出《だ》しますか。",
      "options": [
        "当日《とうじつ》の 夜《よる》",
        "前《まえ》の 日《ひ》まで",
        "一週間《いっしゅうかん》 後《あと》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 前の日までに届けを出さなければなりません."
    }
  ]
},
  readings: [
  {
    "title": "Một ngày tuân thủ nội quy của Linh",
    "paragraphs": [
      "私《わたし》は 学校《がっこう》の 寮《りょう》に 住《す》んでいます。寮《りょう》には 規則《きそく》が あります。門限《もんげん》は 夜《よる》 十一時《じゅういちじ》で、消灯《しょうとう》は 十二時《じゅうにじ》です。外泊《がいはく》する 時《とき》は、前《まえ》の日《ひ》までに 届《とど》けを 出《だ》さなければなりません。ゴミは 分別《ぶんべつ》して、決《き》まった 日《ひ》に 出《だ》します。",
      "学校《がっこう》でも 規則《きそく》が あります。授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。宿題《しゅくだい》は 金曜日《きんようび》までに 提出《ていしゅつ》しなければなりません。図書室《としょしつ》では 静《しず》かに すること、本《ほん》は 二週間《にしゅうかん》までに 返却《へんきゃく》すること、と 書《か》いてあります。",
      "最初《さいしょ》は 規則《きそく》が 厳《きび》しいと 思《おも》いました。でも、規則《きそく》は 安全《あんぜん》の ため、みんなが 気持《きも》ちよく 生活《せいかつ》する ためです。今《いま》は 規則《きそく》を 守《まも》ることが 当《あ》たり前《まえ》に なりました。"
    ],
    "questions": [
      {
        "q": "寮《りょう》の 門限《もんげん》と 消灯《しょうとう》は 何時《なんじ》ですか。",
        "options": [
          "門限《もんげん》 十時《じゅうじ》・消灯《しょうとう》 十一時《じゅういちじ》",
          "門限《もんげん》 十一時《じゅういちじ》・消灯《しょうとう》 十二時《じゅうにじ》",
          "門限《もんげん》 十二時《じゅうにじ》・消灯《しょうとう》 一時《いちじ》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 門限は夜十一時、消灯は十二時 — giới nghiêm 11 giờ, tắt đèn 12 giờ."
      },
      {
        "q": "図書室《としょしつ》の 規則《きそく》は 何《なん》ですか。",
        "options": [
          "大《おお》きい 声《こえ》で 話《はな》すこと",
          "静《しず》かに することと、本《ほん》を 二週間《にしゅうかん》までに 返却《へんきゃく》すること",
          "本《ほん》を 好《す》きなだけ 借《か》りること"
        ],
        "answer": 1,
        "explain": "Đoạn 2: phải giữ yên tĩnh và trả sách trong 2 tuần (mẫu 〜こと của bài)."
      },
      {
        "q": "リンさんは 規則《きそく》について どう 思《おも》うように なりましたか。",
        "options": [
          "厳《きび》しすぎて、守《まも》りたくない",
          "安全《あんぜん》と 生活《せいかつ》の ためで、守《まも》るのが 当《あ》たり前《まえ》",
          "規則《きそく》は 必要《ひつよう》ない"
        ],
        "answer": 1,
        "explain": "Đoạn 3: quy định là vì an toàn và cuộc sống chung; giờ tuân thủ đã thành điều đương nhiên."
      },
      {
        "q": "外泊《がいはく》する ときは いつまでに 届《とど》けを 出《だ》しますか。",
        "options": [
          "当日《とうじつ》の 夜《よる》",
          "前《まえ》の 日《ひ》まで",
          "一週間《いっしゅうかん》 後《あと》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 前の日までに届けを出さなければなりません."
      }
    ]
  },
  {
    "title": "Nội quy thư viện của trường",
    "paragraphs": [
      "私《わたし》は リンです。学校《がっこう》の 図書室《としょしつ》へ 行《い》きます。図書室《としょしつ》には 規則《きそく》が あります。",
      "本《ほん》は 二週間《にしゅうかん》 借《か》りることが できます。返却《へんきゃく》の 期限《きげん》を 守《まも》らなければなりません。図書室《としょしつ》では 私語《しご》を してはいけません。携帯電話《けいたいでんわ》は マナーモードに します。",
      "写真《しゃしん》の 撮影《さつえい》も 禁止《きんし》です。規則《きそく》を 守《まも》ると、みんなが 静《しず》かに 勉強《べんきょう》できます。"
    ],
    "questions": [
      {
        "q": "本《ほん》は どのくらい 借《か》りることが できますか。",
        "options": [
          "二週間《にしゅうかん》",
          "三日《みっか》",
          "一か月《いっかげつ》"
        ],
        "answer": 0,
        "explain": "Đoạn 2: sách được mượn 2 tuần — đúng nội quy đã chốt của Bài 13."
      },
      {
        "q": "図書室《としょしつ》で してはいけないのは どれですか。",
        "options": [
          "本《ほん》を 読《よ》むこと",
          "私語《しご》を すること",
          "本《ほん》を 借《か》りること"
        ],
        "answer": 1,
        "explain": "Đoạn 2: trong thư viện không được nói chuyện riêng; đọc và mượn sách là việc được phép."
      },
      {
        "q": "携帯電話《けいたいでんわ》は どうしますか。",
        "options": [
          "廊下《ろうか》に 出《だ》します",
          "禁止《きんし》です",
          "マナーモードに します"
        ],
        "answer": 2,
        "explain": "Đoạn 2: điện thoại phải để chế độ im lặng (マナーモード) trong thư viện."
      },
      {
        "q": "規則《きそく》を 守《まも》ると どうなりますか。",
        "options": [
          "みんなが 静《しず》かに 勉強《べんきょう》できる",
          "本《ほん》が 買《か》える",
          "時間《じかん》が 短《みじか》くなる"
        ],
        "answer": 0,
        "explain": "Đoạn 3: 規則を守ると、みんなが静かに勉強できます."
      }
    ]
  },
  {
    "title": "Nội quy trong lớp học",
    "paragraphs": [
      "私《わたし》は リンです。授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》ってはいけません。先生《せんせい》の 説明《せつめい》を 聞《き》きます。",
      "宿題《しゅくだい》は 金曜日《きんようび》までに 提出《ていしゅつ》しなければなりません。欠席《けっせき》の 時《とき》は、理由《りゆう》を 連絡《れんらく》します。遅刻《ちこく》も してはいけません。",
      "約束《やくそく》を 守《まも》ることは 大切《たいせつ》です。分《わ》からない 時《とき》は、許可《きょか》を もらってから 質問《しつもん》します。"
    ],
    "questions": [
      {
        "q": "授業中《じゅぎょうちゅう》、何《なに》を 使《つか》ってはいけませんか。",
        "options": [
          "携帯電話《けいたいでんわ》",
          "辞書《じしょ》",
          "教科書《きょうかしょ》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: trong giờ học không được dùng điện thoại — đúng nội quy của Bài 13."
      },
      {
        "q": "宿題《しゅくだい》は いつまでに 提出《ていしゅつ》しなければなりませんか。",
        "options": [
          "月曜日《げつようび》まで",
          "金曜日《きんようび》まで",
          "来週《らいしゅう》まで"
        ],
        "answer": 1,
        "explain": "Đoạn 2: bài tập phải nộp trước thứ Sáu — đúng hạn đã chốt của Bài 13."
      },
      {
        "q": "欠席《けっせき》の 時《とき》、どうしますか。",
        "options": [
          "何《なに》も しません",
          "友達《ともだち》に 会《あ》います",
          "理由《りゆう》を 連絡《れんらく》します"
        ],
        "answer": 2,
        "explain": "Đoạn 2: khi nghỉ học phải báo lý do."
      },
      {
        "q": "授業中《じゅぎょうちゅう》に 質問《しつもん》したい ときは どうしますか。",
        "options": [
          "勝手《かって》に 話《はな》す",
          "許可《きょか》を もらってから 質問《しつもん》する",
          "携帯《けいたい》で 調《しら》べる"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 許可をもらってから質問します."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「門限」の意味は？",
    "options": [
      "giờ tắt đèn",
      "giờ giới nghiêm",
      "hạn nộp bài",
      "giờ mở cửa"
    ],
    "answer": 1,
    "explain": "門限 (もんげん) = giờ giới nghiêm, giờ phải về. 消灯 mới là giờ tắt đèn."
  },
  {
    "type": "Điền vào câu",
    "q": "授業中《じゅぎょうちゅう》は 携帯電話《けいたいでんわ》を 使《つか》 ＿＿。",
    "options": [
      "なければなりません",
      "てはいけません",
      "てもかまいません",
      "たいです"
    ],
    "answer": 1,
    "explain": "Cấm theo quy định: 使ってはいけません."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「きんえん」はどれですか。",
    "options": [
      "喫煙所",
      "禁煙",
      "禁止",
      "危険"
    ],
    "answer": 1,
    "explain": "きんえん = 禁煙 = cấm hút thuốc. 喫煙所 là nơi ĐƯỢC hút."
  },
  {
    "type": "Điền vào câu",
    "q": "届《とど》けを 出《だ》さ ＿＿。(phải nộp đơn)",
    "options": [
      "てはいけません",
      "なければなりません",
      "ないでください",
      "てもいいです"
    ],
    "answer": 1,
    "explain": "Bắt buộc: 出さなければなりません."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「分別」の意味は？",
    "options": [
      "vứt rác bừa bãi",
      "phân loại (rác)",
      "trực nhật",
      "phiền toái"
    ],
    "answer": 1,
    "explain": "分別 (ぶんべつ) = phân loại, dùng nhiều nhất cho rác ở Nhật."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào là nội quy dạng văn bản (〜こと)？",
    "options": [
      "廊下を走らないこと",
      "廊下を走らないでください",
      "廊下を走ってはいけませんか",
      "廊下を走りたいこと"
    ],
    "answer": 0,
    "explain": "Nội quy viết: động từ thể từ điển / ない + こと — 走らないこと."
  },
  {
    "type": "Điền vào câu",
    "q": "ここに 自転車《じてんしゃ》を 止《と》めても ＿＿。(không sao)",
    "options": [
      "いけません",
      "かまいません",
      "なりません",
      "だめです"
    ],
    "answer": 1,
    "explain": "Cho phép trang trọng: 止めてもかまいません."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「割り込み」の意味は？",
    "options": [
      "xếp hàng",
      "chen ngang hàng",
      "đỗ xe",
      "sang đường"
    ],
    "answer": 1,
    "explain": "割り込み (わりこみ) = chen ngang hàng — hành vi bị cấm về マナー."
  },
  {
    "type": "Điền vào câu",
    "q": "先生《せんせい》に 静《しず》かに する ＿＿ 言《い》われました。",
    "options": [
      "ように",
      "ことに",
      "ために",
      "ばかり"
    ],
    "answer": 0,
    "explain": "Thuật lại lời nhắc: 〜ように言われました."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「けっせき」はどれですか。",
    "options": [
      "提出",
      "欠席",
      "期限",
      "返却"
    ],
    "answer": 1,
    "explain": "けっせき = 欠席 = vắng mặt. 提出 là ていしゅつ (nộp)."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Muốn hỏi khu vực được phép hút thuốc ở đâu?",
    "options": [
      "喫煙所《きつえんじょ》は どこですか",
      "門限《もんげん》は 何時《なんじ》ですか",
      "避難《ひなん》場所《ばしょ》は どこですか",
      "許可《きょか》が 必要《ひつよう》です"
    ],
    "answer": 0,
    "explain": "喫煙所はどこですか = Chỗ hút thuốc ở đâu ạ?"
  },
  {
    "type": "Cấm đoán thân mật",
    "q": "Biển cảnh báo 'Không được hút thuốc' dạng thân mật/biển ngắn:",
    "options": [
      "タバコを 吸《す》うな",
      "タバコを 吸《す》え",
      "タバコを 吸《す》おう",
      "タバコを 吸《す》える"
    ],
    "answer": 0,
    "explain": "V-る + な là dạng cấm đoán dứt khoát."
  },
  {
    "type": "Bị động sai khiến",
    "q": "「規則《きそく》を 破《やぶ》って 反省文《はんせいぶん》を ＿＿＿。」(bị bắt viết)",
    "options": [
      "書《か》かされました",
      "書《か》けました",
      "書《か》きました",
      "書《か》こう"
    ],
    "answer": 0,
    "explain": "Viết bị ép buộc là thể bị động sai khiến: 書かされる."
  },
  {
    "type": "Quy định khách quan",
    "q": "「寮《りょう》の ルールで 十一時《じゅういちじ》までに 帰《かえ》る ＿＿ なりました。」",
    "options": [
      "ことに",
      "ように",
      "そうに",
      "はず"
    ],
    "answer": 0,
    "explain": "V-ることになる diễn tả quy định/quyết định từ tập thể."
  },
  {
    "type": "Ngữ pháp",
    "q": "「許可《きょか》を もらわ ＿＿＿ 入《はい》ってはいけません。」(mà không xin phép)",
    "options": [
      "ずに",
      "なくて",
      "ば",
      "たら"
    ],
    "answer": 0,
    "explain": "V-ない (bỏ ない) + ずに = làm/xảy ra mà không V."
  }
],
});
