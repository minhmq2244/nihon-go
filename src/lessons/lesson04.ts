import { LESSONS as BASE_LESSONS, type LessonContent } from "../data";
import { DIALOGUES as JPD_DIALOGUES } from "../jpd-data/dialogue-data";
import type { Dialogue } from "./types";

const EXTRA_DIALOGUES: Dialogue[] = JPD_DIALOGUES
  .filter((d) => [8,9].includes(d.lesson))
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

const BASE = BASE_LESSONS[3]!;

export const LESSON_04: LessonContent = makeLesson({
  id: BASE.id,
  no: BASE.no,
  jpKicker: BASE.jpKicker,
  titleVi: "Nhà ở",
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
    "id": "l4-danh-tu",
    "title": "Danh từ",
    "items": [
      {
        "id": "l4v-ie",
        "jp": "家",
        "reading": "いえ",
        "vi": "nhà",
        "ex": "家《いえ》へ 帰《かえ》ります。",
        "exVi": "Tôi về nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-heya",
        "jp": "部屋",
        "reading": "へや",
        "vi": "phòng / căn phòng",
        "ex": "部屋《へや》は 広《ひろ》いです。",
        "exVi": "Phòng thì rộng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-apaato",
        "jp": "アパート",
        "reading": "アパート",
        "vi": "căn hộ (tòa nhà căn hộ nhỏ)",
        "ex": "アパートは 駅《えき》の 近《ちか》くです。",
        "exVi": "Căn hộ ở gần ga.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-manshon",
        "jp": "マンション",
        "reading": "マンション",
        "vi": "chung cư (tòa nhà lớn hơn)",
        "ex": "マンションは 高《たか》いです。",
        "exVi": "Chung cư thì đắt.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-一戸建て",
        "jp": "一戸建て",
        "reading": "いっこだて",
        "vi": "nhà riêng nguyên căn",
        "ex": "郊外《こうがい》に 静《しず》かな 一戸建《いっこだ》てが 多《おお》いです。",
        "exVi": "Ở ngoại ô có nhiều nhà riêng yên tĩnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-genkan",
        "jp": "玄関",
        "reading": "げんかん",
        "vi": "lối vào nhà / sảnh trước cửa",
        "ex": "玄関《げんかん》に 鍵《かぎ》が あります。",
        "exVi": "Chìa khóa ở lối vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-daidokoro",
        "jp": "台所",
        "reading": "だいどころ",
        "vi": "nhà bếp",
        "ex": "台所《だいどころ》で 料理《りょうり》します。",
        "exVi": "Tôi nấu ăn ở bếp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-風呂",
        "jp": "風呂",
        "reading": "ふろ",
        "vi": "bồn tắm / phòng tắm",
        "ex": "日本《にほん》の 家《いえ》には お風呂《ふろ》と トイレが 別《べつ》に あります。",
        "exVi": "Nhà ở Nhật thường tách riêng phòng tắm và nhà vệ sinh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-toire",
        "jp": "トイレ",
        "reading": "トイレ",
        "vi": "nhà vệ sinh",
        "ex": "トイレは 玄関《げんかん》の 隣《となり》です。",
        "exVi": "Nhà vệ sinh ở bên cạnh lối vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-shinshitsu",
        "jp": "寝室",
        "reading": "しんしつ",
        "vi": "phòng ngủ",
        "ex": "寝室《しんしつ》に ベッドが あります。",
        "exVi": "Ở phòng ngủ có giường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-ima",
        "jp": "居間",
        "reading": "いま",
        "vi": "phòng khách",
        "ex": "居間《いま》に テレビが あります。",
        "exVi": "Ở phòng khách có TV.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-niwa",
        "jp": "庭",
        "reading": "にわ",
        "vi": "sân / vườn",
        "ex": "庭《にわ》は 小《ちい》さいです。",
        "exVi": "Sân thì nhỏ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-窓",
        "jp": "窓",
        "reading": "まど",
        "vi": "Cửa sổ",
        "ex": "朝《あさ》 起《お》きたら 部屋《へや》の 窓《まど》を 開《あ》けて 換気《かんき》します。",
        "exVi": "Sáng dậy tôi mở cửa sổ phòng cho thoáng khí.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-ドア",
        "jp": "ドア",
        "reading": "ドア",
        "vi": "cửa ra vào",
        "ex": "玄関《げんかん》の ドアに 鍵《かぎ》を かけます。",
        "exVi": "Tôi khóa cửa ra vào ở tiền sảnh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-kagi",
        "jp": "鍵",
        "reading": "かぎ",
        "vi": "chìa khóa",
        "ex": "鍵《かぎ》は 玄関《げんかん》に あります。",
        "exVi": "Chìa khóa ở lối vào.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-壁",
        "jp": "壁",
        "reading": "かべ",
        "vi": "bức tường",
        "ex": "部屋《へや》の 壁《かべ》に ポスターを 貼《は》りました。",
        "exVi": "Tôi dán áp phích lên tường phòng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-床",
        "jp": "床",
        "reading": "ゆか",
        "vi": "sàn nhà",
        "ex": "週《しゅう》に 一度《いちど》、床《ゆか》を 掃除《そうじ》します。",
        "exVi": "Mỗi tuần một lần tôi lau dọn sàn nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-天井",
        "jp": "天井",
        "reading": "てんじょう",
        "vi": "trần nhà",
        "ex": "この 部屋《へや》は 天井《てんじょう》が 高《たか》いです。",
        "exVi": "Phòng này trần nhà cao.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-階段",
        "jp": "階段",
        "reading": "かいだん",
        "vi": "Cầu thang bộ",
        "ex": "三階《さんがい》の 部屋《へや》なので 毎日《まいにち》 階段《かいだん》で 上《あ》がっています。",
        "exVi": "Phòng tôi ở tầng 3 nên mỗi ngày leo cầu thang bộ lên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-エレベーター",
        "jp": "エレベーター",
        "reading": "エレベーター",
        "vi": "Thang máy",
        "ex": "大《おお》きい 荷物《にもつ》を 運《はこ》ぶときは エレベーターを 使《つか》います。",
        "exVi": "Lúc chuyển đồ to tôi đi bằng thang máy.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-eakon",
        "jp": "エアコン",
        "reading": "エアコン",
        "vi": "điều hòa",
        "ex": "エアコンを つけてください。",
        "exVi": "Hãy bật điều hòa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-reizouko",
        "jp": "冷蔵庫",
        "reading": "れいぞうこ",
        "vi": "tủ lạnh",
        "ex": "冷蔵庫《れいぞうこ》は 台所《だいどころ》に あります。",
        "exVi": "Tủ lạnh ở trong bếp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-sentakuki",
        "jp": "洗濯機",
        "reading": "せんたくき",
        "vi": "máy giặt",
        "ex": "洗濯機《せんたくき》は ベランダに あります。",
        "exVi": "Máy giặt ở ban công.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-terebi",
        "jp": "テレビ",
        "reading": "テレビ",
        "vi": "TV / tivi",
        "ex": "晩《ばん》、テレビを 見《み》ます。",
        "exVi": "Buổi tối, tôi xem TV.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-beddo",
        "jp": "ベッド",
        "reading": "ベッド",
        "vi": "giường",
        "ex": "寝室《しんしつ》に ベッドが あります。",
        "exVi": "Ở phòng ngủ có giường.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-机",
        "jp": "机",
        "reading": "つくえ",
        "vi": "Cái bàn học, bàn làm việc",
        "ex": "窓《まど》の そばに 勉強用《べんきょうよう》の 机《つくえ》と 椅子《いす》を 置《お》きました。",
        "exVi": "Tôi đặt bàn học và ghế ngay cạnh cửa sổ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-椅子",
        "jp": "椅子",
        "reading": "いす",
        "vi": "cái ghế",
        "ex": "机《つくえ》の 前《まえ》に 椅子《いす》を 置《お》きます。",
        "exVi": "Tôi đặt ghế trước bàn.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-棚",
        "jp": "棚",
        "reading": "たな",
        "vi": "kệ hàng",
        "ex": "パンは 一番《いちばん》 上《うえ》の 棚《たな》に あります。",
        "exVi": "Bánh mì nằm ở kệ trên cùng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-家具",
        "jp": "家具",
        "reading": "かぐ",
        "vi": "đồ nội thất",
        "ex": "引《ひ》っ越《こ》してから、家具《かぐ》を 買《か》います。",
        "exVi": "Chuyển nhà xong tôi sẽ mua đồ nội thất.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-yachin",
        "jp": "家賃",
        "reading": "やちん",
        "vi": "tiền thuê nhà",
        "ex": "家賃《やちん》は 五万円《ごまんえん》です。",
        "exVi": "Tiền thuê nhà là 50.000 yên.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-敷金",
        "jp": "敷金",
        "reading": "しききん",
        "vi": "tiền đặt cọc nhà",
        "ex": "契約《けいやく》の 時《とき》に 敷金《しききん》を 払《はら》います。",
        "exVi": "Khi ký hợp đồng phải trả tiền đặt cọc.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-礼金",
        "jp": "礼金",
        "reading": "れいきん",
        "vi": "tiền cảm ơn chủ nhà (không hoàn lại)",
        "ex": "この マンションは 礼金《れいきん》が ありません。",
        "exVi": "Chung cư này không mất tiền lễ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-管理費",
        "jp": "管理費",
        "reading": "かんりひ",
        "vi": "phí quản lý tòa nhà",
        "ex": "家賃《やちん》の ほかに 管理費《かんりひ》が かかります。",
        "exVi": "Ngoài tiền thuê còn có phí quản lý.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-契約",
        "jp": "契約",
        "reading": "けいやく",
        "vi": "hợp đồng",
        "ex": "不動産屋《ふどうさんや》で アパートの 契約《けいやく》を します。",
        "exVi": "Tôi làm hợp đồng thuê căn hộ tại công ty bất động sản.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-更新",
        "jp": "更新",
        "reading": "こうしん",
        "vi": "gia hạn / cập nhật",
        "ex": "二年《にねん》ごとに 部屋《へや》の 契約《けいやく》を 更新《こうしん》します。",
        "exVi": "Cứ 2 năm tôi gia hạn hợp đồng phòng một lần.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-引っ越し",
        "jp": "引っ越し",
        "reading": "ひっこし",
        "vi": "việc chuyển nhà",
        "ex": "来週《らいしゅう》の 土曜日《どようび》に 引《ひ》っ越《こ》しをします。",
        "exVi": "Thứ Bảy tuần sau tôi chuyển nhà.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-荷物",
        "jp": "荷物",
        "reading": "にもつ",
        "vi": "Hành lý, bưu phẩm",
        "ex": "引《ひ》っ越《こ》しの 荷物《にもつ》を 段ボール《だんぼーる》に まとめました。",
        "exVi": "Tôi đã đóng gói đồ đạc chuyển nhà vào thùng các-tông.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-souji",
        "jp": "掃除",
        "reading": "そうじ",
        "vi": "việc dọn dẹp",
        "ex": "週末《しゅうまつ》、掃除《そうじ》します。",
        "exVi": "Cuối tuần, tôi dọn dẹp.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-sentaku",
        "jp": "洗濯",
        "reading": "せんたく",
        "vi": "việc giặt giũ",
        "ex": "朝《あさ》、洗濯《せんたく》します。",
        "exVi": "Buổi sáng, tôi giặt đồ.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-ゴミ",
        "jp": "ゴミ",
        "reading": "ゴミ",
        "vi": "rác thải",
        "ex": "朝《あさ》 八時《はちじ》までに ゴミを 出《だ》します。",
        "exVi": "Tôi đổ rác trước 8 giờ sáng.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-分別",
        "jp": "分別",
        "reading": "ぶんべつ",
        "vi": "việc phân loại (rác)",
        "ex": "燃《も》える ごみと ペットボトルを ルール通《どお》りに 分別《ぶんべつ》します。",
        "exVi": "Tôi phân loại rác cháy được và chai nhựa đúng theo quy định.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-近所",
        "jp": "近所",
        "reading": "きんじょ",
        "vi": "hàng xóm / khu vực lân cận",
        "ex": "引《ひ》っ越《こ》した 日《ひ》に 近所《きんじょ》の お宅《たく》へ 挨拶《あいさつ》に 行《い》きました。",
        "exVi": "Ngày chuyển nhà tôi đi chào hỏi các nhà hàng xóm xung quanh.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-大家",
        "jp": "大家",
        "reading": "おおや",
        "vi": "chủ nhà",
        "ex": "一階《いっかい》に 大家《おおや》さんが 住《す》んでいます。",
        "exVi": "Chủ nhà sống ở tầng 1.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-管理会社",
        "jp": "管理会社",
        "reading": "かんりがいしゃ",
        "vi": "công ty quản lý",
        "ex": "エアコンが 壊《こわ》れたら 管理会社《かんりがいしゃ》に 電話《でんわ》します。",
        "exVi": "Nếu máy lạnh hỏng thì gọi công ty quản lý.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-修理",
        "jp": "修理",
        "reading": "しゅうり",
        "vi": "sửa chữa",
        "ex": "水道《すいどう》の 修理《しゅうり》を お願《ねが》いします。",
        "exVi": "Tôi nhờ sửa chữa đường ống nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-水道",
        "jp": "水道",
        "reading": "すいどう",
        "vi": "nước sinh hoạt / vòi nước",
        "ex": "台所《だいどころ》の 水道《すいどう》から 水《みず》が 漏《も》れています。",
        "exVi": "Vòi nước nhà bếp đang bị rò nước.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-denki",
        "jp": "電気",
        "reading": "でんき",
        "vi": "điện / đèn điện",
        "ex": "電気《でんき》を 消《け》してください。",
        "exVi": "Hãy tắt đèn điện.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-ガス",
        "jp": "ガス",
        "reading": "ガス",
        "vi": "khí gas",
        "ex": "引《ひ》っ越《こ》した 日《ひ》に ガスを 開《あ》けてもらいます。",
        "exVi": "Ngày chuyển nhà tôi nhờ nhân viên đến mở gas.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-internet",
        "jp": "インターネット",
        "reading": "インターネット",
        "vi": "internet",
        "ex": "部屋《へや》に インターネットが あります。",
        "exVi": "Phòng có internet.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-住所",
        "jp": "住所",
        "reading": "じゅうしょ",
        "vi": "Địa chỉ",
        "ex": "郵便物《ゆうびんぶつ》が 届《とど》くように 部屋番号《へやばんごう》まで 正《ただ》しく 住所《じゅうしょ》を 書《か》きます。",
        "exVi": "Tôi ghi địa chỉ chuẩn xác đến tận số phòng để nhận thư.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-郵便受け",
        "jp": "郵便受け",
        "reading": "ゆうびんうけ",
        "vi": "hộp thư (ở cửa nhà)",
        "ex": "帰宅《きたく》したら まず マンション一階《いっかい》の 郵便受《ゆうびんう》けを 確認《かくにん》します。",
        "exVi": "Về đến nhà việc đầu tiên là kiểm tra hòm thư tầng 1 chung cư.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-駐車場",
        "jp": "駐車場",
        "reading": "ちゅうしゃじょう",
        "vi": "bãi đỗ ô tô",
        "ex": "マンションの 隣《となり》に 駐車場《ちゅうしゃじょう》が あります。",
        "exVi": "Bên cạnh chung cư có bãi đỗ xe.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-駐輪場",
        "jp": "駐輪場",
        "reading": "ちゅうりんじょう",
        "vi": "bãi để xe đạp",
        "ex": "自転車《じてんしゃ》は 駐輪場《ちゅうりんじょう》に 停《と》めてください。",
        "exVi": "Hãy để xe đạp đúng nơi quy định ở bãi xe.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4-exp-shuumon",
        "jp": "ワンルーム",
        "reading": "ワンルーム",
        "vi": "phòng trọ studio (1 phòng khép kín)",
        "ex": "駅《えき》に 近《ちか》い ワンルームに 住《す》んでいます。",
        "exVi": "Tôi đang sống ở phòng studio gần ga.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l4-exp-interphone",
        "jp": "インターホン",
        "reading": "インターホン",
        "vi": "chuông cửa có màn hình",
        "ex": "荷物《にもつ》が 来《き》て インターホンが 鳴《な》りました。",
        "exVi": "Có bưu kiện tới nên chuông cửa reo.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l4-exp-kyuutouki",
        "jp": "給湯器",
        "reading": "きゅうとうき",
        "vi": "máy nước nóng",
        "ex": "お湯《ゆ》が 出《で》ないので 給湯器《きゅうとうき》を 確認《かくにん》します。",
        "exVi": "Không có nước nóng nên tôi kiểm tra máy nước nóng.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l4-exp-kankisen",
        "jp": "換気扇",
        "reading": "かんきせん",
        "vi": "quạt thông gió",
        "ex": "料理《りょうり》を するとき 換気扇《かんきせん》を 回《まわ》します。",
        "exVi": "Khi nấu ăn nhớ bật quạt thông gió.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l4-exp-moerugomi",
        "jp": "燃えるゴミ",
        "reading": "もえるゴミ",
        "vi": "rác đốt được",
        "ex": "火曜日《かようび》の 朝《あさ》 燃《も》えるゴミを 出《だ》します。",
        "exVi": "Sáng thứ Ba đem rác đốt được ra bỏ.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l4-exp-shigengomi",
        "jp": "資源ゴミ",
        "reading": "しげんゴミ",
        "vi": "rác tái chế (chai nhựa, lon, giấy)",
        "ex": "ペットボトルは 資源《しげん》ゴミの 日《ひ》に 出《だ》します。",
        "exVi": "Chai nhựa đem vứt vào ngày thu rác tái chế.",
        "category": "Danh từ",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l4-exp-posuto",
        "jp": "ポスト",
        "reading": "ポスト",
        "vi": "hòm thư (ở sảnh tòa nhà)",
        "ex": "毎日《まいにち》 ポストに 手紙《てがみ》が 届《とど》いていないか 見《み》ます。",
        "exVi": "Hằng ngày tôi xem hòm thư có thư gửi tới không.",
        "category": "Danh từ",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l4v-exp-1",
        "isExpanded": true,
        "jp": "共益費",
        "reading": "きょうえきひ",
        "vi": "phí dịch vụ chung (điện hành lang, vệ sinh)",
        "ex": "毎月《まいつき》 家賃《やちん》に 共益費《きょうえきひ》 3000円《さんぜんえん》を 足《た》して 払《はら》います。",
        "exVi": "Mỗi tháng đóng tiền nhà cộng thêm 3000 yên phí quản lý chung.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l4v-exp-2",
        "isExpanded": true,
        "jp": "ごみ置き場",
        "reading": "ごみおきば",
        "vi": "bãi / khu vực đổ rác chung",
        "ex": "マンションの 一階《いっかい》の 裏《うら》に ごみ置《お》き場《ば》が あります。",
        "exVi": "Phía sau tầng 1 chung cư có khu để rác.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-exp-3",
        "isExpanded": true,
        "jp": "オートロック",
        "reading": "オートロック",
        "vi": "khóa cửa tự động (chung cư)",
        "ex": "オートロックが あるので 配達《はいたつ》の 人《ひと》は インターホンを 押《お》します。",
        "exVi": "Có khóa cửa tự động nên người giao hàng bấm chuông gọi cửa.",
        "category": "Danh từ",
        "layer": "core"
      },
      {
        "id": "l4v-exp-4",
        "isExpanded": true,
        "jp": "宅配ボックス",
        "reading": "たくはいボックス",
        "vi": "tủ nhận bưu phẩm tự động",
        "ex": "留守《るす》の 間《あいだ》に 届《とど》いた 荷物《にもつ》は 宅配《たくはい》ボックスに 入《はい》ります。",
        "exVi": "Hàng giao lúc vắng nhà sẽ được cất vào tủ nhận hàng tự động.",
        "category": "Danh từ",
        "layer": "n4"
      },
      {
        "id": "l4v-exp-5",
        "isExpanded": true,
        "jp": "リモコン",
        "reading": "リモコン",
        "vi": "điều khiển từ xa (điều hòa, tivi)",
        "ex": "エアコンの リモコンで 部屋《へや》の 温度《おんど》を 26度《にじゅうろくど》に します。",
        "exVi": "Tôi dùng điều khiển chỉnh nhiệt độ điều hòa lên 26 độ.",
        "category": "Danh từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l4-tinh-tu",
    "title": "Tính từ",
    "items": [
      {
        "id": "l4v-hiroi",
        "jp": "広い",
        "reading": "ひろい",
        "vi": "rộng",
        "ex": "部屋《へや》は 広《ひろ》いです。",
        "exVi": "Phòng thì rộng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-semai",
        "jp": "狭い",
        "reading": "せまい",
        "vi": "hẹp / chật",
        "ex": "台所《だいどころ》は 狭《せま》いです。",
        "exVi": "Bếp thì hẹp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-akarui",
        "jp": "明るい",
        "reading": "あかるい",
        "vi": "sáng sủa",
        "ex": "部屋《へや》は 明《あか》るいです。",
        "exVi": "Phòng thì sáng sủa.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-暗い",
        "jp": "暗い",
        "reading": "くらい",
        "vi": "Tối",
        "ex": "一階《いっかい》の 部屋《へや》は 日当《ひあ》たりが 少《すく》なくて 少し 暗《くら》いです。",
        "exVi": "Phòng tầng 1 ít nắng nên hơi tối một chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-atarashii",
        "jp": "新しい",
        "reading": "あたらしい",
        "vi": "mới",
        "ex": "この アパートは 新《あたら》しいです。",
        "exVi": "Căn hộ này mới.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-furui",
        "jp": "古い",
        "reading": "ふるい",
        "vi": "cũ",
        "ex": "あの 家《いえ》は 古《ふる》いです。",
        "exVi": "Ngôi nhà kia cũ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-静かな",
        "jp": "静かな",
        "reading": "しずか",
        "vi": "Trầm, yên lặng",
        "ex": "住宅街《じゅうたくがい》に あるので 夜《よる》は とても 静《しず》かで 寝《ね》やすいです。",
        "exVi": "Vì ở khu dân cư nên ban đêm rất yên tĩnh dễ ngủ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l4v-にぎやかな",
        "jp": "にぎやかな",
        "reading": "にぎやか",
        "vi": "nhộn nhịp / đông vui",
        "ex": "大通《おおどお》りに 近《ちか》い マンションは 便利《べんり》ですが 少《すこ》し にぎやかです。",
        "exVi": "Chung cư gần đường lớn thì tiện nhưng hơi ồn ào một chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l4v-便利な",
        "jp": "便利な",
        "reading": "べんり",
        "vi": "tiện lợi",
        "ex": "駅《えき》にも スーパーにも 近《ちか》いので 生活《せいかつ》するのに 便利《べんり》です。",
        "exVi": "Gần cả ga lẫn siêu thị nên sinh hoạt rất tiện lợi.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l4v-不便な",
        "jp": "不便な",
        "reading": "ふべん",
        "vi": "bất tiện",
        "ex": "洗濯機《せんたくき》置《お》き場《ば》が ベランダの 外《そと》に あるのは 冬《ふゆ》に 不便《ふべん》です。",
        "exVi": "Chỗ đặt máy giặt ở ngoài ban công mùa đông hơi bất tiện.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l4v-安全な",
        "jp": "安全な",
        "reading": "あんぜん",
        "vi": "an toàn",
        "ex": "オートロックが ついているので 女性《じょせい》の 一人暮《ひとりぐ》らしでも 安全《あんぜん》です。",
        "exVi": "Có khóa cửa tự động nên ở một mình cũng rất an toàn.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l4v-きれいな",
        "jp": "きれいな",
        "reading": "きれい",
        "vi": "Đẹp, sạch",
        "ex": "築浅《ちくあさ》の アパートなので トイレも 風呂《ふろ》も きれいです。",
        "exVi": "Nhà trọ mới xây nên cả nhà vệ sinh lẫn phòng tắm đều sạch đẹp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "な"
      },
      {
        "id": "l4v-汚い",
        "jp": "汚い",
        "reading": "きたない",
        "vi": "bẩn",
        "ex": "台所《だいどころ》が 汚《きたな》いですから、掃除《そうじ》します。",
        "exVi": "Nhà bếp bẩn rồi nên tôi dọn dẹp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-暖かい",
        "jp": "暖かい",
        "reading": "あたたかい",
        "vi": "Ấm áp (thời tiết, khí hậu)",
        "ex": "南向《みなみむ》きの 部屋《へや》は 冬《ふゆ》でも 昼間《ひるま》は ポカポカ 暖《あたた》かいです。",
        "exVi": "Phòng hướng Nam mùa đông ban ngày vẫn ấm áp.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-涼しい",
        "jp": "涼しい",
        "reading": "すずしい",
        "vi": "Mát mẻ (thời tiết, gió)",
        "ex": "網戸《あみど》に して 風《かぜ》を 通《とお》すと 部屋《へや》が 涼《すず》しく なります。",
        "exVi": "Kéo cửa lưới đón gió vào là phòng mát mẻ ngay.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-暑い",
        "jp": "暑い",
        "reading": "あつい",
        "vi": "Nóng (thời tiết, nhiệt độ phòng)",
        "ex": "西日《にしび》が 入《はい》る 部屋《へや》は 夏《なつ》の 夕方《ゆうがた》 とても 暑《あつ》いです。",
        "exVi": "Phòng đón nắng chiều mùa hè rất nóng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-寒い",
        "jp": "寒い",
        "reading": "さむい",
        "vi": "Lạnh, rét (thời tiết)",
        "ex": "隙間風《すきまかぜ》が 入《はい》る 部屋《へや》は 暖房《だんぼう》が ないと 寒《さむ》いです。",
        "exVi": "Phòng bị gió lùa mà không bật sưởi thì lạnh cóng.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-高い",
        "jp": "高い",
        "reading": "たかい",
        "vi": "cao / đắt",
        "ex": "駅近《えきちか》の マンションは 家賃《やちん》が 少《すこ》し 高《たか》いです。",
        "exVi": "Chung cư sát ga thì tiền thuê nhà hơi đắt một chút.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      },
      {
        "id": "l4v-安い",
        "jp": "安い",
        "reading": "やすい",
        "vi": "Rẻ",
        "ex": "少し 古《ふる》いですが、家賃《やちん》が 安《やす》くて 広《ひろ》い 部屋《へや》に 決《き》めました。",
        "exVi": "Tuy hơi cũ nhưng tôi chọn căn phòng rộng mà tiền thuê rẻ.",
        "category": "Tính từ",
        "layer": "core",
        "adjectiveType": "い"
      }
    ]
  },
  {
    "id": "l4-trang-tu",
    "title": "Trạng từ",
    "items": [
      {
        "id": "l4v-毎日",
        "jp": "毎日",
        "reading": "まいにち",
        "vi": "Hàng ngày, mỗi ngày",
        "ex": "床《ゆか》に ほこりが たまらないように 毎日《まいにち》 クイックルワイパーで 拭《ふ》きます。",
        "exVi": "Để sàn không bám bụi ngày nào tôi cũng lau sơ một lượt.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-週に一度",
        "jp": "週に一度",
        "reading": "しゅうにいちど",
        "vi": "mỗi tuần một lần",
        "ex": "週《しゅう》に一度《いちど》、電車《でんしゃ》で 街《まち》へ 出《で》かけます。",
        "exVi": "Mỗi tuần một lần tôi đi tàu ra phố.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-時々",
        "jp": "時々",
        "reading": "ときどき",
        "vi": "thỉnh thoảng",
        "ex": "週末《しゅうまつ》に 時々《ときどき》、友達《ともだち》を 部屋《へや》に 呼《よ》んで 料理《りょうり》を します。",
        "exVi": "Thỉnh thoảng cuối tuần tôi mời bạn về phòng nấu ăn.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-よく",
        "jp": "よく",
        "reading": "よく",
        "vi": "thường hay / rõ",
        "ex": "この エアコンは よく 冷《ひ》えて 音《おと》も 静《しず》かです。",
        "exVi": "Máy điều hòa này làm mát tốt mà máy chạy cũng êm.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-すぐ",
        "jp": "すぐ",
        "reading": "すぐ",
        "vi": "ngay lập tức",
        "ex": "アパートの すぐ 前《まえ》に ごみ集積場《しゅうせきじょう》が あります。",
        "exVi": "Ngay trước khu trọ có điểm tập kết rác.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-もう",
        "jp": "もう",
        "reading": "もう",
        "vi": "đã ... rồi / nữa",
        "ex": "台所《だいどころ》の 掃除《そうじ》と 皿洗《さらあら》いは もう 終《お》わりました。",
        "exVi": "Dọn bếp và rửa bát đã làm xong xuôi rồi.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-まだ",
        "jp": "まだ",
        "reading": "まだ",
        "vi": "vẫn còn / vẫn chưa",
        "ex": "引《ひ》っ越《こ》したばかりなので まだ カーテンを 買《か》っていません。",
        "exVi": "Vừa mới chuyển nhà xong nên vẫn chưa mua rèm cửa.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-全部",
        "jp": "全部",
        "reading": "ぜんぶ",
        "vi": "Toàn bộ, tất cả",
        "ex": "出《で》かける 前《まえ》に 部屋《へや》の 電気《でんき》を 全部《ぜんぶ》 消《け》します。",
        "exVi": "Trước khi ra ngoài tôi tắt hết tất cả đèn trong phòng.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-少し",
        "jp": "少し",
        "reading": "すこし",
        "vi": "Một chút, hơi",
        "ex": "ワンルームですが 一人《ひとり》で 住《す》むなら 少《すこ》し 余裕《よゆう》が あります。",
        "exVi": "Là phòng studio nhưng ở một mình vẫn khá thoải mái.",
        "category": "Trạng từ",
        "layer": "core"
      },
      {
        "id": "l4v-たくさん",
        "jp": "たくさん",
        "reading": "たくさん",
        "vi": "Nhiều",
        "ex": "押入《おしい》れに 季節《きせつ》外《はず》れの 服《ふく》が たくさん しまえます。",
        "exVi": "Trong tủ âm tường cất được rất nhiều quần áo trái mùa.",
        "category": "Trạng từ",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l4-cau-ngan",
    "title": "Câu nói ngắn hay dùng",
    "items": [
      {
        "id": "l4v-鍵をなくしました",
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
        "id": "l4v-水が漏れています",
        "jp": "水が漏れています",
        "reading": "みずがもれています",
        "vi": "nước đang bị rò rỉ",
        "ex": "台所《だいどころ》から 水《みず》が 漏《も》れています。",
        "exVi": "Nước đang bị rò từ bếp.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-エアコンが壊れました",
        "jp": "エアコンが壊れました",
        "reading": "エアコンがこわれました",
        "vi": "máy lạnh bị hỏng rồi",
        "ex": "部屋《へや》の エアコンが 壊《こわ》れました。",
        "exVi": "Máy lạnh trong phòng bị hỏng rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-修理をお願いします",
        "jp": "修理をお願いします",
        "reading": "しゅうりをおねがいします",
        "vi": "nhờ anh/chị sửa giúp",
        "ex": "すみません、修理《しゅうり》を お願《ねが》いします。",
        "exVi": "Xin lỗi, nhờ anh/chị sửa chữa giúp ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-ゴミの日はいつですか",
        "jp": "ゴミの日はいつですか",
        "reading": "ゴミのひはいつですか",
        "vi": "ngày đổ rác là thứ mấy ạ",
        "ex": "燃《も》える ゴミの 日《ひ》は いつですか。",
        "exVi": "Ngày đổ rác cháy được là thứ mấy ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-家賃はいくらですか",
        "jp": "家賃はいくらですか",
        "reading": "やちんはいくらですか",
        "vi": "tiền thuê nhà bao nhiêu ạ",
        "ex": "この 部屋《へや》の 家賃《やちん》は いくらですか。",
        "exVi": "Tiền thuê phòng này là bao nhiêu ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-契約を更新したいです",
        "jp": "契約を更新したいです",
        "reading": "けいやくをこうしんしたいです",
        "vi": "tôi muốn gia hạn hợp đồng",
        "ex": "来月《らいげつ》、契約《けいやく》を 更新《こうしん》したいです。",
        "exVi": "Tháng sau tôi muốn gia hạn hợp đồng.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-引っ越しの挨拶です",
        "jp": "引っ越しの挨拶です",
        "reading": "ひっこしのあいさつです",
        "vi": "tôi sang chào hỏi nhân dịp mới chuyển đến",
        "ex": "隣《となり》へ 引《ひ》っ越《こ》してきました。引《ひ》っ越《こ》しの 挨拶《あいさつ》です。",
        "exVi": "Tôi mới chuyển tới phòng bên cạnh, xin phép sang chào hỏi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-うるさくてすみません",
        "jp": "うるさくてすみません",
        "reading": "うるさくてすみません",
        "vi": "xin lỗi vì đã làm ồn",
        "ex": "昨夜《さくや》は うるさくて すみません。",
        "exVi": "Tối qua làm ồn xin lỗi anh/chị ạ.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Cứu nguy"
      },
      {
        "id": "l4v-ご近所の方へ",
        "jp": "ご近所の方へ",
        "reading": "ごきんじょのかたへ",
        "vi": "gửi các bác hàng xóm",
        "ex": "「ご近所《きんじょ》の 方《かた》へ：明日《あした》 工事《こうじ》を します。」",
        "exVi": "Thông báo gửi hàng xóm: Ngày mai tòa nhà có sửa chữa.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l4v-ゴミは分別してください",
        "jp": "ゴミは分別してください",
        "reading": "ゴミはぶんべつしてください",
        "vi": "xin hãy phân loại rác",
        "ex": "「ゴミは 必《かなら》ず 分別《ぶんべつ》してください。」",
        "exVi": "Vui lòng phân loại rác đúng quy định.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l4v-夜は静かにしてください",
        "jp": "夜は静かにしてください",
        "reading": "よるはしずかにしてください",
        "vi": "buổi tối xin hãy giữ yên lặng",
        "ex": "「十時《じゅうじ》 過《す》ぎたら、夜《よる》は 静《しず》かにしてください。」",
        "exVi": "Sau 10 giờ tối xin vui lòng giữ trật tự.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l4v-修理に伺います",
        "jp": "修理に伺います",
        "reading": "しゅうりにうかがいます",
        "vi": "chúng tôi sẽ ghé qua sửa chữa",
        "ex": "「明日《あした》の 午後《ごご》 二時《にじ》に 修理《しゅうり》に 伺《うかが》います。」",
        "exVi": "2 giờ chiều mai thợ sẽ ghé qua sửa chữa.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "label": "Nghe hiểu"
      },
      {
        "id": "l4-exp-phr-1",
        "jp": "ゴミ出しの曜日を教えてください",
        "reading": "ごみだしのようびをおしえてください",
        "vi": "Cho tôi hỏi ngày đổ rác với ạ.",
        "ex": "すみません、この アパートの ゴミ出《だ》しの 曜日《ようび》を 教《おし》えてください。",
        "exVi": "Xin lỗi, chỉ giúp tôi các ngày đổ rác của khu nhà này.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l4-exp-phr-2",
        "jp": "お湯が出ません",
        "reading": "おゆがでません",
        "vi": "Nước nóng không chảy ra ạ.",
        "ex": "昨夜《ゆうべ》から 給湯器《きゅうとうき》の お湯《ゆ》が 出《で》ません。",
        "exVi": "Từ tối qua máy nước nóng không ra nước nóng.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l4-exp-phr-3",
        "jp": "鍵を部屋に忘れました",
        "reading": "かぎをへやにわすれました",
        "vi": "Tôi để quên chìa khóa trong phòng rồi.",
        "ex": "管理会社《かんりがいしゃ》さん、鍵《かぎ》を 部屋《へや》に 忘《わす》れました。",
        "exVi": "Công ty quản lý ơi, tôi quên chìa khóa trong phòng mất rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core",
        "isExpanded": true
      },
      {
        "id": "l4-exp-phr-4",
        "jp": "修理をお願いできますか",
        "reading": "しゅうりをおねがいできますか",
        "vi": "Nhờ bên mình sửa giúp được không ạ?",
        "ex": "エアコンが 壊《こわ》れたので、修理《しゅうり》を お願《ねが》いできますか。",
        "exVi": "Vì máy lạnh hỏng nên nhờ sửa giúp được không ạ?",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4",
        "isExpanded": true
      },
      {
        "id": "l4v-exp-6",
        "isExpanded": true,
        "jp": "内見してもいいですか",
        "reading": "ないけんしてもいいですか",
        "vi": "Cho tôi xem phòng trực tiếp được không ạ?",
        "ex": "不動産屋《ふどうさんや》に「この 部屋《へや》を 内見《ないけん》してもいいですか」と 頼《たの》みます。",
        "exVi": "Tôi hỏi bên bất động sản ‘Cho tôi đi xem trực tiếp phòng này được không ạ?’.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "n4"
      },
      {
        "id": "l4v-exp-7",
        "isExpanded": true,
        "jp": "鍵を忘れました",
        "reading": "かぎをわすれました",
        "vi": "Tôi để quên chìa khóa rồi",
        "ex": "オートロックの 前《まえ》で 部屋《へや》の 鍵《かぎ》を 忘《わす》れたことに 気《き》づきました。",
        "exVi": "Đứng trước cửa khóa tự động mới nhớ mình quên chìa khóa phòng rồi.",
        "category": "Câu nói ngắn hay dùng",
        "layer": "core"
      }
    ]
  },
  {
    "id": "l4-tham-khao",
    "title": "Từ vựng mở rộng theo chủ đề",
    "items": [
      {
        "id": "l4v-ofuro",
        "jp": "お風呂",
        "reading": "おふろ",
        "vi": "phòng tắm / bồn tắm",
        "ex": "お風呂《ふろ》は 広《ひろ》いです。",
        "exVi": "Phòng tắm thì rộng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-beranda",
        "jp": "ベランダ",
        "reading": "ベランダ",
        "vi": "ban công",
        "ex": "ベランダで 洗濯《せんたく》を します。",
        "exVi": "Tôi giặt đồ ở ban công.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-futon",
        "jp": "布団",
        "reading": "ふとん",
        "vi": "nệm futon (chăn nệm kiểu Nhật)",
        "ex": "布団《ふとん》で 寝《ね》ます。",
        "exVi": "Tôi ngủ trên nệm futon.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-teeburu",
        "jp": "テーブル",
        "reading": "テーブル",
        "vi": "bàn (kiểu Tây)",
        "ex": "居間《いま》に テーブルが あります。",
        "exVi": "Ở phòng khách có bàn.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-sofa",
        "jp": "ソファ",
        "reading": "ソファ",
        "vi": "ghế sofa",
        "ex": "ソファは 大《おお》きいです。",
        "exVi": "Ghế sofa thì to.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-kaaten",
        "jp": "カーテン",
        "reading": "カーテン",
        "vi": "rèm cửa",
        "ex": "窓《まど》に カーテンが あります。",
        "exVi": "Ở cửa sổ có rèm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-gomi",
        "jp": "ごみ",
        "reading": "ごみ",
        "vi": "rác",
        "ex": "ごみは 玄関《げんかん》に あります。",
        "exVi": "Rác ở lối vào.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-shawaa",
        "jp": "シャワー",
        "reading": "シャワー",
        "vi": "vòi hoa sen / tắm vòi sen",
        "ex": "シャワーを 使《つか》います。",
        "exVi": "Tôi dùng vòi hoa sen.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-asagohan",
        "jp": "朝ご飯",
        "reading": "あさごはん",
        "vi": "bữa sáng",
        "ex": "七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べます。",
        "exVi": "Tôi ăn sáng lúc 7 giờ 30.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-bangohan",
        "jp": "晩ご飯",
        "reading": "ばんごはん",
        "vi": "bữa tối",
        "ex": "晩《ばん》ご飯《はん》は 七時《しちじ》です。",
        "exVi": "Bữa tối là lúc 7 giờ tối.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-oyu",
        "jp": "お湯",
        "reading": "おゆ",
        "vi": "nước nóng",
        "ex": "お湯《ゆ》は お風呂《ふろ》に あります。",
        "exVi": "Nước nóng có ở phòng tắm.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-ooyasan",
        "jp": "大家さん",
        "reading": "おおやさん",
        "vi": "chủ nhà",
        "ex": "大家《おおや》さんは 優《やさ》しいです。",
        "exVi": "Chủ nhà thì tốt bụng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-fudousan",
        "jp": "不動産屋",
        "reading": "ふどうさんや",
        "vi": "cửa hàng / môi giới bất động sản",
        "ex": "不動産屋《ふどうさんや》に 聞《き》きます。",
        "exVi": "Tôi hỏi ở cửa hàng bất động sản.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-maiasa",
        "jp": "毎朝",
        "reading": "まいあさ",
        "vi": "mỗi sáng",
        "ex": "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。",
        "exVi": "Mỗi sáng tôi dậy lúc 7 giờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-maiban",
        "jp": "毎晩",
        "reading": "まいばん",
        "vi": "mỗi tối",
        "ex": "毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。",
        "exVi": "Mỗi tối tôi ngủ lúc 11 giờ.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-shuumatsu",
        "jp": "週末",
        "reading": "しゅうまつ",
        "vi": "cuối tuần",
        "ex": "週末《しゅうまつ》は 掃除《そうじ》します。",
        "exVi": "Cuối tuần tôi dọn dẹp.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-heijitsu",
        "jp": "平日",
        "reading": "へいじつ",
        "vi": "ngày thường (ngày đi học / đi làm)",
        "ex": "平日《へいじつ》は 学校《がっこう》へ 行《い》きます。",
        "exVi": "Ngày thường tôi đi học.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-kyuujitsu",
        "jp": "休日",
        "reading": "きゅうじつ",
        "vi": "ngày nghỉ",
        "ex": "休日《きゅうじつ》は 家《いえ》です。",
        "exVi": "Ngày nghỉ tôi ở nhà.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-gozen",
        "jp": "午前",
        "reading": "ごぜん",
        "vi": "buổi sáng (trước 12 giờ trưa)",
        "ex": "午前《ごぜん》 七時《しちじ》に 起《お》きます。",
        "exVi": "Tôi dậy lúc 7 giờ sáng.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-gogo",
        "jp": "午後",
        "reading": "ごご",
        "vi": "buổi chiều / tối (sau 12 giờ trưa)",
        "ex": "午後《ごご》 六時《ろくじ》に 帰《かえ》ります。",
        "exVi": "Tôi về nhà lúc 6 giờ chiều.",
        "category": "Danh từ",
        "layer": "reference"
      },
      {
        "id": "l4v-hayaku",
        "jp": "早く",
        "reading": "はやく",
        "vi": "sớm / nhanh",
        "ex": "今日《きょう》は 早《はや》く 起《お》きます。",
        "exVi": "Hôm nay tôi dậy sớm.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l4v-osoku",
        "jp": "遅く",
        "reading": "おそく",
        "vi": "muộn",
        "ex": "晩《ばん》 遅《おそ》く 帰《かえ》ります。",
        "exVi": "Buổi tối tôi về muộn.",
        "category": "Trạng từ",
        "layer": "reference"
      },
      {
        "id": "l4v-hitorigurashi",
        "jp": "一人暮らし",
        "reading": "ひとりぐらし",
        "vi": "sống một mình",
        "ex": "私《わたし》は 一人暮《ひとりぐ》らしです。",
        "exVi": "Tôi sống một mình.",
        "category": "Danh từ",
        "layer": "reference"
      }
    ]
  }
],
  verbs: [
  {
    "id": "l4vb-sumu",
    "jp": "住む",
    "reading": "すむ",
    "group": "I",
    "vi": "sống / cư trú",
    "masu": "住みます",
    "te": "住んで",
    "particle": "[Nơi] に 住む",
    "structure": "[Nơi] に 住んでいます",
    "usage": "Nơi sinh sống dùng trợ từ に (không dùng で), thường chia 住んでいます.",
    "ex": "東京《とうきょう》の 静《しず》かな マンションに 住《す》んでいます。",
    "exVi": "Tôi đang sống ở một chung cư yên tĩnh tại Tokyo.",
    "useCases": [
      {
        "label": "Nói địa chỉ đang ở",
        "phrase": "アパートに住んでいる",
        "meaning": "Giới thiệu nơi mình đang sinh sống hiện tại.",
        "ex": "今《いま》、駅《えき》から 歩《ある》いて 五分《ごふん》の 部屋《へや》に 住《す》んでいます。",
        "exVi": "Hiện tại tôi đang ở phòng cách ga 5 phút đi bộ."
      },
      {
        "label": "Nói nơi từng sống",
        "phrase": "田舎に住んでいた",
        "meaning": "Kể về thời gian sống ở quê hoặc nước ngoài.",
        "ex": "去年《きょねん》まで 寮《りょう》に 住《す》んでいました。",
        "exVi": "Đến năm ngoái tôi vẫn sống ở ký túc xá."
      },
      {
        "label": "Tìm khu vực muốn sống",
        "phrase": "便利な町に住みたい",
        "meaning": "Nêu mong muốn về môi trường sống.",
        "ex": "買《か》い物《もの》に 便利《べんり》な 場所《ばしょ》に 住《す》みたいです。",
        "exVi": "Tôi muốn sống ở nơi tiện đi mua sắm."
      }
    ]
  },
  {
    "id": "l4vb-借りる",
    "jp": "借りる",
    "reading": "かりる",
    "group": "II",
    "vi": "thuê / mượn",
    "masu": "借ります",
    "te": "借りて",
    "particle": "[Nơi / đồ] を [Ai] に・から 借りる",
    "structure": "[Cái gì] を 借ります",
    "usage": "Ngoài mượn đồ, dùng rất nhiều cho thuê nhà, thuê phòng, vay tiền.",
    "ex": "駅《えき》の 近《ちか》くで 部屋《へや》を 借《か》ります。",
    "exVi": "Tôi thuê phòng ở gần nhà ga.",
    "useCases": [
      {
        "label": "Thuê nhà / thuê căn hộ",
        "phrase": "アパートを借りる",
        "meaning": "Ký hợp đồng thuê chỗ ở.",
        "ex": "不動産屋《ふどうさんや》で 広《ひろ》い アパートを 借《か》りました。",
        "exVi": "Tôi đã thuê một căn hộ rộng qua công ty bất động sản."
      },
      {
        "label": "Mượn tiền / thẻ / đồ",
        "phrase": "傘を借りる",
        "meaning": "Mượn đồ từ bạn bè hoặc nơi công cộng.",
        "ex": "雨《あめ》が 降《ふ》ってきたので 友達《ともだち》に 傘《かさ》を 借《か》りました。",
        "exVi": "Trời đổ mưa nên tôi mượn ô của bạn."
      },
      {
        "label": "Thuê sách / xe đạp",
        "phrase": "自転車を借りる",
        "meaning": "Thuê ngắn hạn khi đi du lịch.",
        "ex": "観光《かんこう》の とき 駅前《えきまえ》で 自転車《じてんしゃ》を 借《か》りました。",
        "exVi": "Lúc đi tham quan tôi đã thuê xe đạp trước ga."
      }
    ]
  },
  {
    "id": "l4vb-貸す",
    "jp": "貸す",
    "reading": "かす",
    "group": "I",
    "vi": "cho thuê / cho mượn",
    "masu": "貸します",
    "te": "貸して",
    "particle": "[Ai] に [Cái gì] を 貸す",
    "structure": "[Ai] に [Vật] を 貸します",
    "usage": "Chủ nhà cho thuê phòng hoặc cho bạn mượn đồ.",
    "ex": "大家《おおや》さんが 学生《がくせい》に 部屋《へや》を 貸《か》しています。",
    "exVi": "Bác chủ nhà đang cho sinh viên thuê phòng.",
    "useCases": [
      {
        "label": "Chủ nhà cho thuê phòng",
        "phrase": "部屋を貸す",
        "meaning": "Cho người khác thuê lại nhà/phòng.",
        "ex": "この 大家《おおや》さんは 留学生《りゅうがくせい》にも 部屋《へや》を 貸《か》します。",
        "exVi": "Chủ nhà này cũng cho du học sinh thuê phòng."
      },
      {
        "label": "Nhờ ai cho mượn đồ",
        "phrase": "ペンを貸してください",
        "meaning": "Hỏi mượn đồ dùng hoặc sạc.",
        "ex": "すみません、ボールペンを 貸《か》してください。",
        "exVi": "Xin lỗi, cho tôi mượn cây bút bi với ạ."
      },
      {
        "label": "Cho mượn tiền / ô",
        "phrase": "傘を貸す",
        "meaning": "Giúp đỡ bạn khi trời mưa hoặc thiếu đồ.",
        "ex": "予備《よび》の 傘《かさ》が あるから 貸《か》してあげます。",
        "exVi": "Mình có ô dự phòng nên cho bạn mượn nhé."
      }
    ]
  },
  {
    "id": "l4vb-引っ越す",
    "jp": "引っ越す",
    "reading": "ひっこす",
    "group": "I",
    "vi": "chuyển nhà",
    "masu": "引っ越します",
    "te": "引っ越して",
    "particle": "[Nơi cũ] から [Nơi mới] へ / に 引っ越す",
    "structure": "[Nơi] に 引っ越します",
    "usage": "Chuyển chỗ ở sang nơi khác. Nhóm I: ひっこします / ひっこして.",
    "ex": "来月《らいげつ》、学校《がっこう》の 近《ちか》くへ 引《ひ》っ越《こ》します。",
    "exVi": "Tháng sau tôi chuyển nhà đến gần trường.",
    "useCases": [
      {
        "label": "Chuyển đến phòng mới",
        "phrase": "新しい部屋に引っ越す",
        "meaning": "Thay đổi chỗ ở sang quận/tòa nhà mới.",
        "ex": "先週《せんしゅう》、大阪《おおさか》から 東京《とうきょう》へ 引《ひ》っ越《こ》しました。",
        "exVi": "Tuần trước tôi chuyển từ Osaka lên Tokyo."
      },
      {
        "label": "Chào hỏi khi mới dọn tới",
        "phrase": "引っ越してきました",
        "meaning": "Chào hàng xóm ngày dọn đến.",
        "ex": "隣《となり》に 引《ひ》っ越《こ》してきました リンと 申《もう》します。",
        "exVi": "Tôi là Linh, mới chuyển đến phòng bên cạnh ạ."
      },
      {
        "label": "Đổi địa chỉ sau chuyển nhà",
        "phrase": "引っ越したら届出を出す",
        "meaning": "Làm thủ tục hành chính sau khi chuyển chỗ ở.",
        "ex": "引《ひ》っ越《こ》したら 十四日《じゅうよっか》以内《いない》に 市役所《しやくしょ》へ 届《とど》けます。",
        "exVi": "Chuyển nhà xong trong vòng 14 ngày phải khai báo với tòa thị chính."
      }
    ]
  },
  {
    "id": "l4vb-soujisuru",
    "jp": "掃除する",
    "reading": "そうじする",
    "group": "III",
    "vi": "dọn dẹp / lau chùi",
    "masu": "掃除します",
    "te": "掃除して",
    "particle": "[Nơi] を 掃除する",
    "structure": "[Phòng / nơi] を 掃除します",
    "usage": "Làm sạch phòng, nhà cửa hoặc nơi làm thêm (đi với を).",
    "ex": "週末《しゅうまつ》に 部屋《へや》と 台所《だいどころ》を 掃除《そうじ》します。",
    "exVi": "Cuối tuần tôi dọn dẹp phòng và nhà bếp.",
    "useCases": [
      {
        "label": "Dọn dẹp phòng ở",
        "phrase": "部屋を掃除する",
        "meaning": "Quét dọn, hút bụi giữ phòng sạch sẽ.",
        "ex": "お客《きゃく》さんが 来《く》る 前《まえ》に 玄関《げんかん》を 掃除《そうじ》しておきます。",
        "exVi": "Trước khi khách tới tôi dọn sẵn tiền sảnh."
      },
      {
        "label": "Làm vệ sinh ở chỗ làm",
        "phrase": "ホールを掃除する",
        "meaning": "Công việc lau dọn sàn/bàn tại nơi làm thêm.",
        "ex": "閉店《へいてん》の 後《あと》で 店《みせ》の 床《ゆか》を 掃除《そうじ》します。",
        "exVi": "Sau khi đóng cửa quán thì lau dọn sàn nhà."
      },
      {
        "label": "Tổng vệ sinh cuối năm",
        "phrase": "大掃除をする",
        "meaning": "Dọn dẹp toàn bộ nhà cửa.",
        "ex": "年末《ねんまつ》は 家族《かぞく》みんなで 大掃除《おおそうじ》を します。",
        "exVi": "Cuối năm cả nhà cùng nhau tổng vệ sinh."
      }
    ]
  },
  {
    "id": "l4vb-洗濯する",
    "jp": "洗濯する",
    "reading": "せんたくする",
    "group": "III",
    "vi": "giặt giũ",
    "masu": "洗濯します",
    "te": "洗濯して",
    "particle": "[Quần áo] を 洗濯する",
    "structure": "[Quần áo] を 洗濯します",
    "usage": "Giặt quần áo, khăn trải giường bằng máy giặt hoặc tay.",
    "ex": "晴《は》れた 日《ひ》に まとめて 服《ふく》を 洗濯《せんたく》します。",
    "exVi": "Ngày nắng tôi gom quần áo giặt một thể.",
    "useCases": [
      {
        "label": "Giặt đồ hằng tuần",
        "phrase": "洗濯機で洗濯する",
        "meaning": "Dùng máy giặt làm sạch quần áo.",
        "ex": "毎日《まいにち》 仕事《しごと》の 制服《せいふく》を 洗濯《せんたく》します。",
        "exVi": "Ngày nào tôi cũng giặt đồng phục đi làm."
      },
      {
        "label": "Giặt xong phơi ban công",
        "phrase": "洗濯してから干す",
        "meaning": "Nối các bước giặt giũ và phơi phóng.",
        "ex": "洗濯《せんたく》してから、ベランダに 干《ほ》します。",
        "exVi": "Giặt xong rồi tôi đem phơi ở ban công."
      },
      {
        "label": "Trời mưa không giặt được",
        "phrase": "雨だから洗濯しない",
        "meaning": "Xem thời tiết trước khi giặt đồ.",
        "ex": "梅雨《つゆ》は 雨《あめ》が 多《おお》くて 洗濯《せんたく》しにくいです。",
        "exVi": "Mùa mưa hay mưa nên khó giặt phơi quần áo."
      }
    ]
  },
  {
    "id": "l4vb-修理する",
    "jp": "修理する",
    "reading": "しゅうりする",
    "group": "III",
    "vi": "sửa chữa",
    "masu": "修理します",
    "te": "修理して",
    "particle": "[Đồ hỏng] を 修理する",
    "structure": "[Đồ vật] を 修理します",
    "usage": "Sửa chữa đồ điện, ống nước, xe cộ bị hỏng hóc.",
    "ex": "管理《かんり》会社《がいしゃ》が エアコンを 修理《しゅうり》してくれました。",
    "exVi": "Công ty quản lý đã sửa máy lạnh giúp tôi.",
    "useCases": [
      {
        "label": "Nhờ thợ đến sửa",
        "phrase": "修理を頼む",
        "meaning": "Báo hỏng đồ trong phòng thuê.",
        "ex": "水道《すいどう》が 壊《こわ》れたので 大家《おおや》さんに 修理《しゅうり》を 頼《たの》みます。",
        "exVi": "Vòi nước hỏng nên tôi nhờ chủ nhà gọi sửa."
      },
      {
        "label": "Mang đồ đi bảo hành/sửa",
        "phrase": "時計を修理に出す",
        "meaning": "Đưa thiết bị tới tiệm sửa chữa.",
        "ex": "壊《こわ》れた パソコンを 店《みせ》で 修理《しゅうり》してもらいました。",
        "exVi": "Tôi đã đem máy tính hỏng ra tiệm sửa."
      },
      {
        "label": "Tự sửa đồ đơn giản",
        "phrase": "自転車を修理する",
        "meaning": "Tự khắc phục hỏng hóc nhẹ.",
        "ex": "父《ちち》は 古《ふる》い 自転車《じてんしゃ》を 自分《じぶん》で 修理《しゅうり》しました。",
        "exVi": "Bố tôi tự sửa chiếc xe đạp cũ."
      }
    ]
  },
  {
    "id": "l4vb-壊れる",
    "jp": "壊れる",
    "reading": "こわれる",
    "group": "II",
    "vi": "bị hỏng / vỡ",
    "masu": "壊れます",
    "te": "壊れて",
    "particle": "[Đồ vật] が 壊れる",
    "structure": "[Đồ vật] が 壊れました",
    "usage": "Tự động từ nhóm II (đi với が): máy móc, đồ đạc tự dưng bị hỏng.",
    "ex": "部屋《へや》の エアコンが 壊《こわ》れました。",
    "exVi": "Máy lạnh trong phòng bị hỏng rồi.",
    "useCases": [
      {
        "label": "Báo máy móc bị hỏng",
        "phrase": "洗濯機が壊れた",
        "meaning": "Báo cho quản lý hay chủ nhà biết sự cố.",
        "ex": "昨日《きのう》から 洗濯機《せんたくき》が 壊《こわ》れて 動《うご》きません。",
        "exVi": "Từ hôm qua máy giặt bị hỏng không chạy nữa."
      },
      {
        "label": "Đồ dễ vỡ / gãy",
        "phrase": "眼鏡が壊れる",
        "meaning": "Kính, khóa hoặc đồ dùng bị gãy/hỏng.",
        "ex": "転《ころ》んで 眼鏡《めがね》が 壊《こわ》れてしまいました。",
        "exVi": "Bị ngã nên kính mắt gãy hỏng mất rồi."
      },
      {
        "label": "Dùng lâu nên hỏng",
        "phrase": "古くて壊れる",
        "meaning": "Giải thích lý do hư hỏng.",
        "ex": "十年《じゅうねん》 使《つか》ったので 掃除機《そうじき》が 壊《こわ》れました。",
        "exVi": "Dùng 10 năm rồi nên máy hút bụi bị hỏng."
      }
    ]
  },
  {
    "id": "l4vb-直す",
    "jp": "直す",
    "reading": "なおす",
    "group": "I",
    "vi": "sửa chữa / chỉnh sửa",
    "masu": "直します",
    "te": "直して",
    "particle": "[Chỗ sai / đồ hỏng] を 直す",
    "structure": "[Cái gì] を 直します",
    "usage": "Tha động từ: sửa đồ hỏng hoặc sửa lỗi sai, câu văn.",
    "ex": "漢字《かんじ》の 間違《まちが》いを 赤《あか》い ペンで 直《なお》します。",
    "exVi": "Tôi sửa lỗi sai chữ Kanji bằng bút đỏ.",
    "useCases": [
      {
        "label": "Sửa lỗi bài viết / phát âm",
        "phrase": "間違いを直す",
        "meaning": "Chỉnh sửa lại cho đúng chuẩn.",
        "ex": "先生《せんせい》に 作文《さくぶん》の 文法《ぶんぽう》を 直《なお》してもらいました。",
        "exVi": "Tôi được cô giáo sửa ngữ pháp bài văn."
      },
      {
        "label": "Sửa đồ vật bị hỏng",
        "phrase": "壊れたドアを直す",
        "meaning": "Khắc phục đồ hư hỏng (tương đương 修理する).",
        "ex": "すぐ 業者《ぎょうしゃ》が 来《き》て ドアを 直《なお》しました。",
        "exVi": "Thợ đến ngay và sửa xong cánh cửa."
      },
      {
        "label": "Điều chỉnh thói quen",
        "phrase": "生活習慣を直す",
        "meaning": "Thay đổi thói quen chưa tốt.",
        "ex": "夜《よる》 遅《おそ》く 寝《ね》る 習慣《しゅうかん》を 直《なお》したいです。",
        "exVi": "Tôi muốn sửa thói quen thức khuya."
      }
    ]
  },
  {
    "id": "l4vb-akeru",
    "jp": "開ける",
    "reading": "あける",
    "group": "II",
    "vi": "mở",
    "masu": "開けます",
    "te": "開けて",
    "particle": "[Cửa / hộp / miệng] を 開ける",
    "structure": "[Cái gì] を 開けます",
    "usage": "Tha động từ nhóm II: chủ động mở cửa, nắp, miệng.",
    "ex": "暑《あつ》いですから 窓《まど》を 開《あ》けます。",
    "exVi": "Vì nóng nên tôi mở cửa sổ.",
    "useCases": [
      {
        "label": "Mở cửa / cửa sổ",
        "phrase": "ドアを開ける",
        "meaning": "Mở thông thoáng phòng hoặc mở cửa vào.",
        "ex": "朝《あさ》 起《お》きたら すぐ カーテンと 窓《まど》を 開《あ》けます。",
        "exVi": "Sáng dậy tôi mở rèm và cửa sổ ngay."
      },
      {
        "label": "Mở miệng khi khám",
        "phrase": "口を開ける",
        "meaning": "Làm theo hướng dẫn bác sĩ khám họng.",
        "ex": "「お口《くち》を 大《おお》きく 開《あ》けてください。」",
        "exVi": "Xin hãy há to miệng ra ạ."
      },
      {
        "label": "Mở hộp / tài khoản",
        "phrase": "荷物を開ける",
        "meaning": "Mở gói hàng vừa nhận.",
        "ex": "届《とど》いた ばかりの 小包《こづつみ》を 開《あ》けました。",
        "exVi": "Tôi vừa mở kiện hàng mới giao tới."
      }
    ]
  },
  {
    "id": "l4vb-shimeru",
    "jp": "閉める",
    "reading": "しめる",
    "group": "II",
    "vi": "đóng",
    "masu": "閉めます",
    "te": "閉めて",
    "particle": "[Cửa / rèm] を 閉める",
    "structure": "[Cái gì] を 閉めます",
    "usage": "Tha động từ nhóm II (ngược với 開ける): đóng cửa, kéo rèm.",
    "ex": "出《で》かける 前《まえ》に 窓《まど》を 閉《し》めます。",
    "exVi": "Trước khi ra ngoài tôi đóng cửa sổ.",
    "useCases": [
      {
        "label": "Đóng cửa phòng / cửa hàng",
        "phrase": "ドアを閉める",
        "meaning": "Đóng cửa giữ ấm hoặc bảo mật.",
        "ex": "エアコンを つけるので ドアを 閉《し》めてください。",
        "exVi": "Bật máy lạnh nên hãy đóng cửa lại."
      },
      {
        "label": "Thông báo đóng cửa tàu",
        "phrase": "ドアが閉まります",
        "meaning": "Lưu ý hành khách trên sân ga.",
        "ex": "ドアが 閉《し》まりますから 無理《むり》に 乗《の》らないでください。",
        "exVi": "Cửa sắp đóng nên đừng cố chen lên."
      },
      {
        "label": "Kéo rèm buổi tối",
        "phrase": "カーテンを閉める",
        "meaning": "Đóng rèm khi trời tối để nghỉ ngơi.",
        "ex": "夜《よる》に なったら カーテンを しっかり 閉《し》めます。",
        "exVi": "Tối đến thì kéo kín rèm lại."
      }
    ]
  },
  {
    "id": "l4vb-入る",
    "jp": "入る",
    "reading": "はいる",
    "group": "I",
    "vi": "vào / đi vào",
    "masu": "入ります",
    "te": "入って",
    "particle": "[Nơi] に / へ 入る",
    "structure": "[Nơi] に 入ります",
    "usage": "Tự động từ nhóm I (外 lệ đuôi る): đi vào phòng, vào bồn tắm, nhập học.",
    "ex": "玄関《げんかん》の ドアを 開《あ》けて 部屋《へや》に 入《はい》ります。",
    "exVi": "Mở cửa sảnh và bước vào phòng.",
    "useCases": [
      {
        "label": "Bước vào nhà / cửa hàng",
        "phrase": "店に入る",
        "meaning": "Đi từ ngoài vào bên trong.",
        "ex": "寒《さむ》いので 暖《あたた》かい カフェに 入《はい》りました。",
        "exVi": "Trời lạnh nên tôi vào quán cà phê ấm áp."
      },
      {
        "label": "Tắm bồn kiểu Nhật",
        "phrase": "お風呂に入る",
        "meaning": "Cụm cố định mang nghĩa đi tắm.",
        "ex": "夜《よる》、ゆっくり お風呂《ふろ》に 入《はい》って 休《やす》みます。",
        "exVi": "Buổi tối ngâm mình tắm bồn thư giãn rồi nghỉ."
      },
      {
        "label": "Trúng tuyển vào trường/công ty",
        "phrase": "大学に入る",
        "meaning": "Nhập học hoặc gia nhập tổ chức.",
        "ex": "来年《らいねん》、日本《にほん》の 大学《だいがく》に 入《はい》りたいです。",
        "exVi": "Năm sau tôi muốn vào đại học ở Nhật."
      }
    ]
  },
  {
    "id": "l4vb-出る",
    "jp": "出る",
    "reading": "でる",
    "group": "II",
    "vi": "ra / xuất hiện / tham gia",
    "masu": "出ます",
    "te": "出て",
    "particle": "[Nơi] を 出る · [Triệu chứng] が 出る",
    "structure": "[Nơi] を 出ます",
    "usage": "Nhóm II: rời khỏi nơi nào dùng を; triệu chứng/kết quả xuất hiện dùng が.",
    "ex": "朝《あさ》 七時半《しちじはん》に 家《いえ》を 出《で》ます。",
    "exVi": "Sáng 7 giờ rưỡi tôi ra khỏi nhà.",
    "useCases": [
      {
        "label": "Ra khỏi nhà / ga",
        "phrase": "駅を出る",
        "meaning": "Rời đi điểm xuất phát dùng trợ từ を.",
        "ex": "改札《かいさつ》を 出《で》て 右《みぎ》へ 行《い》くと 郵便局《ゆうびんきょく》が あります。",
        "exVi": "Ra khỏi cổng soát vé rẽ phải là thấy bưu điện."
      },
      {
        "label": "Bị sốt / chảy nước mũi",
        "phrase": "熱が出る",
        "meaning": "Triệu chứng bệnh phát sinh (dùng が).",
        "ex": "昨日《きのう》から 熱《ねつ》と 咳《せき》が 出《で》ています。",
        "exVi": "Từ hôm qua tôi bị lên cơn sốt và ho."
      },
      {
        "label": "Món ăn được dọn ra",
        "phrase": "料理が出る",
        "meaning": "Đồ ăn hoặc kết quả được đưa ra.",
        "ex": "この 店《みせ》は 注文《ちゅうもん》してから 料理《りょうり》が 早《はや》く 出《で》ます。",
        "exVi": "Quán này gọi xong món lên rất nhanh."
      }
    ]
  },
  {
    "id": "l4vb-置く",
    "jp": "置く",
    "reading": "おく",
    "group": "I",
    "vi": "đặt / để",
    "masu": "置きます",
    "te": "置いて",
    "particle": "[Vật] を [Vị trí] に 置く",
    "structure": "[Vật] を [Chỗ] に 置きます",
    "usage": "Đặt vật gì tại vị trí cụ thể (vị trí dùng に). Dùng mẫu 〜ておく khi làm sẵn.",
    "ex": "机《つくえ》の 上《うえ》に 鍵《かぎ》を 置《お》きます。",
    "exVi": "Tôi đặt chìa khóa lên trên bàn.",
    "useCases": [
      {
        "label": "Đặt đồ đạc đúng chỗ",
        "phrase": "棚に置く",
        "meaning": "Xếp vật dụng lên bàn, kệ hoặc sàn.",
        "ex": "荷物《にもつ》は 玄関《げんかん》の 隅《すみ》に 置《お》いてください。",
        "exVi": "Hãy đặt hành lý ở góc tiền sảnh."
      },
      {
        "label": "Cửa hàng có để sẵn đồ",
        "phrase": "鍵が置いてある",
        "meaning": "Trạng thái vật đã được đặt sẵn (〜てある).",
        "ex": "受付《うけつけ》の そばに 消毒液《しょうどくえき》が 置《お》いてあります。",
        "exVi": "Bên cạnh quầy tiếp nhận có đặt sẵn nước sát khuẩn."
      },
      {
        "label": "Làm chuẩn bị trước (〜ておく)",
        "phrase": "予約しておく",
        "meaning": "Ghép sau V-て mang nghĩa làm sẵn từ trước.",
        "ex": "旅行《りょこう》の チケットを 早《はや》めに 買《か》っておきます。",
        "exVi": "Tôi mua sẵn vé du lịch từ sớm."
      }
    ]
  },
  {
    "id": "l4vb-片付ける",
    "jp": "片付ける",
    "reading": "かたづける",
    "group": "II",
    "vi": "dọn dẹp / cất gọn",
    "masu": "片付けます",
    "te": "片付けて",
    "particle": "[Đồ bừa / phòng] を 片付ける",
    "structure": "[Cái gì] を 片付けます",
    "usage": "Thu dọn, sắp xếp đồ đạc gọn gàng ngăn nắp.",
    "ex": "食《た》べ 終《お》わったら テーブルを 片付《かたづ》けます。",
    "exVi": "Ăn xong tôi dọn gọn bàn ăn.",
    "useCases": [
      {
        "label": "Dọn bàn / thu bát đĩa",
        "phrase": "皿を片付ける",
        "meaning": "Thu dọn sau khi ăn uống hoặc nấu nướng.",
        "ex": "食事《しょくじ》の あと みんなでお皿《さら》を 片付《かたづ》けました。",
        "exVi": "Sau bữa ăn mọi người cùng dọn bát đĩa."
      },
      {
        "label": "Sắp xếp đồ đạc gọn gàng",
        "phrase": "部屋を片付ける",
        "meaning": "Thu xếp phòng ốc, hành lý sau khi chuyển nhà.",
        "ex": "引《ひ》っ越《こ》しの 荷物《にもつ》を 一日《いちにち》で 片付《かたづ》けました。",
        "exVi": "Tôi đã dọn gọn đồ chuyển nhà trong một ngày."
      },
      {
        "label": "Giải quyết xong việc",
        "phrase": "仕事を片付ける",
        "meaning": "Xử lý cho xong công việc còn tồn.",
        "ex": "夕方《ゆうがた》までに 書類《しょるい》を 全部《ぜんぶ》 片付《かたづ》けます。",
        "exVi": "Tôi xử lý xong hết giấy tờ trước chiều tối."
      }
    ]
  },
  {
    "id": "l4vb-捨てる",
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
    "id": "l4vb-分ける",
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
    "id": "l4vb-払う",
    "jp": "払う",
    "reading": "はらう",
    "group": "I",
    "vi": "trả tiền / thanh toán",
    "masu": "払います",
    "te": "払って",
    "particle": "[Tiền] を [Cách] で 払う",
    "structure": "[Số tiền] を [Tiền mặt / Thẻ] で 払います",
    "usage": "Số tiền đi với を, phương thức trả đi với で.",
    "ex": "レジで 現金《げんきん》で 払《はら》います。",
    "exVi": "Tôi trả bằng tiền mặt tại quầy.",
    "useCases": [
      {
        "label": "Trả bằng tiền mặt / thẻ",
        "phrase": "カードで払う",
        "meaning": "Chọn hình thức thanh toán.",
        "ex": "すみません、カードで 払《はら》えますか。",
        "exVi": "Xin lỗi, có trả bằng thẻ được không ạ?"
      },
      {
        "label": "Đóng hóa đơn định kỳ",
        "phrase": "家賃を払う",
        "meaning": "Thanh toán tiền nhà, điện nước hằng tháng.",
        "ex": "毎月《まいつき》 銀行《ぎんこう》から 家賃《やちん》を 払《はら》います。",
        "exVi": "Hằng tháng tôi trả tiền nhà qua ngân hàng."
      },
      {
        "label": "Thanh toán trước",
        "phrase": "先に払う",
        "meaning": "Trả tiền trước khi nhận hàng/dịch vụ.",
        "ex": "券売機《けんばいき》で 先《さき》に 料金《りょうきん》を 払《はら》ってください。",
        "exVi": "Vui lòng trả tiền trước ở máy bán vé."
      }
    ]
  },
  {
    "id": "l4vb-契約する",
    "jp": "契約する",
    "reading": "けいやくする",
    "group": "III",
    "vi": "ký hợp đồng",
    "masu": "契約します",
    "te": "契約して",
    "particle": "[Nhà / mạng / việc] を 契約する",
    "structure": "[Nội dung] を 契約します",
    "usage": "Ký kết hợp đồng thuê nhà, điện thoại, internet hoặc làm thêm.",
    "ex": "不動産屋《ふどうさんや》で アパートを 契約《けいやく》します。",
    "exVi": "Tôi ký hợp đồng thuê căn hộ tại công ty bất động sản.",
    "useCases": [
      {
        "label": "Ký hợp đồng thuê phòng",
        "phrase": "部屋を契約する",
        "meaning": "Làm giấy tờ thuê nhà và đóng tiền cọc.",
        "ex": "駅《えき》から 近《ちか》い マンションを 二年《にねん》で 契約《けいやく》しました。",
        "exVi": "Tôi đã ký hợp đồng 2 năm cho căn hộ gần ga."
      },
      {
        "label": "Đăng ký mạng / điện thoại",
        "phrase": "インターネットを契約する",
        "meaning": "Đăng ký gói cước viễn thông, điện nước.",
        "ex": "引《ひ》っ越《こ》した ばかりなので Wi-Fiを 契約《けいやく》したいです。",
        "exVi": "Mới chuyển nhà nên tôi muốn đăng ký lắp mạng Wi-Fi."
      },
      {
        "label": "Ký hợp đồng lao động",
        "phrase": "アルバイトの契約をする",
        "meaning": "Xác nhận điều kiện lương, ca làm khi nhận việc.",
        "ex": "店長《てんちょう》と 時給《じきゅう》や シフトを 確認《かくにん》して 契約《けいやく》しました。",
        "exVi": "Xác nhận lương giờ và ca làm với quản lý rồi ký hợp đồng."
      }
    ]
  },
  {
    "id": "l4vb-更新する",
    "jp": "更新する",
    "reading": "こうしんする",
    "group": "III",
    "vi": "gia hạn / cập nhật",
    "masu": "更新します",
    "te": "更新して",
    "particle": "[Thẻ / hợp đồng] を 更新する",
    "structure": "[Cái gì] を 更新します",
    "usage": "Gia hạn giấy tờ hết hạn (visa, thẻ cư trú, hợp đồng nhà).",
    "ex": "来月《らいげつ》、在留《ざいりゅう》カードを 更新《こうしん》しなければなりません。",
    "exVi": "Tháng sau tôi phải gia hạn thẻ cư trú.",
    "useCases": [
      {
        "label": "Gia hạn hợp đồng nhà",
        "phrase": "契約を更新する",
        "meaning": "Tiếp tục ở thêm kỳ hạn mới.",
        "ex": "今の 部屋《へや》が 気《き》に入《い》っているので 契約《けいやく》を 更新《こうしん》します。",
        "exVi": "Vì thích phòng hiện tại nên tôi gia hạn hợp đồng."
      },
      {
        "label": "Gia hạn thẻ cư trú / hộ chiếu",
        "phrase": "在留カードを更新する",
        "meaning": "Làm thủ tục trước khi hết hạn.",
        "ex": "期限《きげん》が 切《き》れる 前《まえ》に カードを 更新《こうしん》します。",
        "exVi": "Làm gia hạn thẻ trước khi hết hạn."
      },
      {
        "label": "Cập nhật thông tin mới",
        "phrase": "予定を更新する",
        "meaning": "Cập nhật dữ liệu hay lịch trình mới nhất.",
        "ex": "変更《へんこう》が あったら カレンダーの 予定《よてい》を 更新《こうしん》します。",
        "exVi": "Nếu có thay đổi thì cập nhật lại lịch trên lịch."
      }
    ]
  },
  {
    "id": "l4vb-開く",
    "jp": "開く",
    "reading": "あく",
    "group": "I",
    "particle": "〜が 開く",
    "structure": "[Cửa / cửa sổ] が 開きます",
    "masu": "開きます",
    "te": "開いて",
    "usage": "Tự động từ: cửa tự mở ra hoặc đang mở sẵn.",
    "vi": "mở (tự động từ)",
    "ex": "窓《まど》が 開《あ》いています。",
    "exVi": "Cửa sổ đang mở.",
    "useCases": [
      {
        "label": "Trạng thái mở",
        "phrase": "ドアが開いている",
        "meaning": "Cửa đang ở trạng thái mở",
        "ex": "玄関《げんかん》の ドアが 開《あ》いています。",
        "exVi": "Cửa ra vào đang mở."
      },
      {
        "label": "Tự mở ra",
        "phrase": "エレベーターが開く",
        "meaning": "Cửa thang máy mở ra",
        "ex": "一階《いっかい》で ドアが 開《あ》きました。",
        "exVi": "Ở tầng 1 cửa thang máy mở ra."
      },
      {
        "label": "Đối chiếu với 開ける",
        "phrase": "が 開く / を 開ける",
        "meaning": "Tự mở dùng が, người mở dùng を",
        "ex": "風《かぜ》で 窓《まど》が 開《あ》きました。",
        "exVi": "Cửa sổ mở ra vì gió."
      }
    ]
  },
  {
    "id": "l4vb-閉まる",
    "jp": "閉まる",
    "reading": "しまる",
    "group": "I",
    "particle": "〜が 閉まる",
    "structure": "[Cửa] が 閉まります",
    "masu": "閉まります",
    "te": "閉まって",
    "usage": "Tự động từ: cửa tự đóng hoặc đang khóa/đóng.",
    "vi": "đóng lại (tự động từ)",
    "ex": "ドアが 閉《し》まっています。",
    "exVi": "Cửa đang đóng.",
    "useCases": [
      {
        "label": "Trạng thái đóng",
        "phrase": "窓が閉まっている",
        "meaning": "Cửa sổ đang đóng",
        "ex": "全部《ぜんぶ》の 窓《まど》が 閉《し》まっています。",
        "exVi": "Tất cả cửa sổ đều đang đóng."
      },
      {
        "label": "Cửa tự đóng",
        "phrase": "自動で閉まる",
        "meaning": "Tự động đóng lại",
        "ex": "この ドアは 自動《じどう》で 閉《し》まります。",
        "exVi": "Cánh cửa này tự động đóng."
      },
      {
        "label": "Khóa chặt",
        "phrase": "鍵が閉まる",
        "meaning": "Cửa đã khóa đóng",
        "ex": "夜《よる》は 玄関《げんかん》が 閉《し》まります。",
        "exVi": "Ban đêm cửa chính đóng lại."
      }
    ]
  },
  {
    "id": "l4vb-つく",
    "jp": "つく",
    "reading": "つく",
    "group": "I",
    "particle": "電気が つく",
    "structure": "[Đèn / thiết bị] が つきます",
    "masu": "つきます",
    "te": "ついて",
    "usage": "Tự động từ: đèn hoặc máy móc sáng lên, bật lên.",
    "vi": "bật / sáng lên (tự động từ)",
    "ex": "部屋《へや》の 電気《でんき》が ついています。",
    "exVi": "Đèn trong phòng đang bật.",
    "useCases": [
      {
        "label": "Đèn đang sáng",
        "phrase": "電気がついている",
        "meaning": "Đèn trong phòng đang sáng",
        "ex": "台所《だいどころ》の 電気《でんき》が ついています。",
        "exVi": "Đèn nhà bếp đang bật."
      },
      {
        "label": "Máy lạnh lên nguồn",
        "phrase": "エアコンがつく",
        "meaning": "Máy lạnh bật chạy",
        "ex": "スイッチを 押《お》すと、エアコンが つきます。",
        "exVi": "Nhấn công tắc thì máy lạnh bật."
      },
      {
        "label": "Tự bật cảm ứng",
        "phrase": "廊下の電気がつく",
        "meaning": "Đèn hành lang tự sáng",
        "ex": "人《ひと》が 通《とお》ると 電気《でんき》が つきます。",
        "exVi": "Người đi qua là đèn sáng."
      }
    ]
  },
  {
    "id": "l4vb-つける",
    "jp": "つける",
    "reading": "つける",
    "group": "II",
    "particle": "〜を つける",
    "structure": "[Đèn / máy lạnh] を つけます",
    "masu": "つけます",
    "te": "つけて",
    "usage": "Tha động từ: chủ động bật đèn, bật điều hòa.",
    "vi": "bật lên (tha động từ)",
    "ex": "部屋《へや》の 電気《でんき》を つけます。",
    "exVi": "Tôi bật đèn phòng lên.",
    "useCases": [
      {
        "label": "Bật đèn phòng",
        "phrase": "電気をつける",
        "meaning": "Bật đèn lên khi trời tối",
        "ex": "暗《くら》いので 電気《でんき》を つけましょう。",
        "exVi": "Trời tối rồi, bật đèn lên nhé."
      },
      {
        "label": "Bật điều hòa",
        "phrase": "エアコンをつける",
        "meaning": "Mở điều hòa làm mát",
        "ex": "暑《あつ》いから エアコンを つけてもいいですか。",
        "exVi": "Nóng quá, tôi bật máy lạnh được không?"
      },
      {
        "label": "Bật sẵn cho khách",
        "phrase": "テレビをつけておく",
        "meaning": "Bật sẵn tivi",
        "ex": "部屋《へや》の 電気《でんき》を つけておきます。",
        "exVi": "Tôi bật sẵn đèn phòng."
      }
    ]
  },
  {
    "id": "l4-exp-vb-kagikakeru",
    "jp": "鍵をかける",
    "reading": "かぎをかける",
    "group": "II",
    "particle": "[Cửa] に 鍵をかける",
    "structure": "[Cửa / xe] に 鍵をかけます",
    "masu": "鍵をかけます",
    "te": "鍵をかけて",
    "usage": "Khóa cửa nhà, khóa phòng hoặc khóa xe đạp.",
    "vi": "khóa cửa / khóa xe",
    "ex": "寝《ね》る 前《まえ》に 玄関《げんかん》に 鍵《かぎ》を かけます。",
    "exVi": "Trước khi ngủ tôi khóa cửa chính.",
    "useCases": [
      {
        "label": "Khóa cửa khi ra ngoài",
        "phrase": "ドアに鍵をかける",
        "meaning": "Đảm bảo an toàn trước khi rời nhà.",
        "ex": "家《いえ》を 出《で》るとき 必《かなら》ず 鍵《かぎ》を かけます。",
        "exVi": "Khi ra khỏi nhà nhất định phải khóa cửa."
      },
      {
        "label": "Khóa xe đạp",
        "phrase": "自転車に鍵をかける",
        "meaning": "Khóa xe đạp tránh bị lấy mất.",
        "ex": "駐輪場《ちゅうりんじょう》に 止《と》めたら 鍵《かぎ》を かけましょう。",
        "exVi": "Đỗ ở bãi xe xong thì khóa xe lại nhé."
      },
      {
        "label": "Quên khóa cửa",
        "phrase": "鍵をかけ忘れる",
        "meaning": "Sơ ý quên khóa cửa.",
        "ex": "あ、ドアに 鍵《かぎ》を かけ忘《わす》れちゃった。",
        "exVi": "Á, mình quên mất chưa khóa cửa rồi."
      }
    ],
    "isExpanded": true
  },
  {
    "id": "l4-exp-vb-kankisuru",
    "jp": "換気する",
    "reading": "かんきする",
    "group": "III",
    "particle": "[Phòng] を 換気する",
    "structure": "部屋《へや》を 換気します",
    "masu": "換気します",
    "te": "換気して",
    "usage": "Mở cửa sổ hoặc bật quạt thông gió cho thoáng khí trong phòng.",
    "vi": "thông gió / mở cho thoáng khí",
    "ex": "朝《あさ》、窓《まど》を 開《あ》けて 部屋《へや》を 換気《かんき》します。",
    "exVi": "Buổi sáng tôi mở cửa sổ thông gió cho phòng.",
    "useCases": [
      {
        "label": "Mở cửa thông gió buổi sáng",
        "phrase": "朝、換気する",
        "meaning": "Trao đổi không khí sạch trong phòng.",
        "ex": "掃除《そうじ》の 前《まえ》に 部屋《へや》を 換気《かんき》しておきます。",
        "exVi": "Trước khi dọn phòng tôi mở cửa thông gió sẵn."
      },
      {
        "label": "Thông gió khi nấu ăn",
        "phrase": "キッチンを換気する",
        "meaning": "Bật quạt hút mùi trong bếp.",
        "ex": "煙《けむり》が 出《で》るので しっかり 換気《かんき》しましょう。",
        "exVi": "Vì có khói nên hãy thông gió kỹ nhé."
      },
      {
        "label": "Chống ẩm mốc mùa mưa",
        "phrase": "毎日換気する",
        "meaning": "Giữ phòng khô thoáng.",
        "ex": "カビを 防《ふせ》ぐため、毎日《まいにち》 換気《かんき》します。",
        "exVi": "Để tránh ẩm mốc, mỗi ngày tôi đều thông gió."
      }
    ],
    "isExpanded": true
  }
],
  kanji: [
  {
    "char": "家",
    "on": "カ・ケ",
    "kun": "いえ・うち",
    "vi": "GIA",
    "compounds": [
      {
        "jp": "家",
        "reading": "うち／いえ",
        "vi": "nhà",
        "inLesson": true
      },
      {
        "jp": "大家",
        "reading": "おおや",
        "vi": "chủ trọ",
        "inLesson": true
      },
      {
        "jp": "家族",
        "reading": "かぞく",
        "vi": "gia đình",
        "inLesson": true
      }
    ]
  },
  {
    "char": "部",
    "on": "ブ",
    "kun": "—",
    "vi": "phần / bộ phận",
    "compounds": [
      {
        "jp": "部屋",
        "reading": "へや",
        "vi": "phòng",
        "inLesson": true
      }
    ]
  },
  {
    "char": "屋",
    "on": "オク",
    "kun": "や",
    "vi": "mái nhà / cửa hàng",
    "compounds": [
      {
        "jp": "部屋",
        "reading": "へや",
        "vi": "phòng",
        "inLesson": true
      },
      {
        "jp": "不動産屋",
        "reading": "ふどうさんや",
        "vi": "môi giới bất động sản",
        "inLesson": true
      }
    ]
  },
  {
    "char": "玄",
    "on": "ゲン",
    "kun": "—",
    "vi": "huyền / tối sâu",
    "compounds": [
      {
        "jp": "玄関",
        "reading": "げんかん",
        "vi": "lối vào nhà",
        "inLesson": true
      }
    ]
  },
  {
    "char": "関",
    "on": "カン",
    "kun": "せき",
    "vi": "cửa ải / liên quan",
    "compounds": [
      {
        "jp": "玄関",
        "reading": "げんかん",
        "vi": "lối vào nhà",
        "inLesson": true
      }
    ]
  },
  {
    "char": "台",
    "on": "ダイ",
    "kun": "—",
    "vi": "bệ / đài",
    "compounds": [
      {
        "jp": "台所",
        "reading": "だいどころ",
        "vi": "nhà bếp",
        "inLesson": true
      }
    ]
  },
  {
    "char": "所",
    "on": "ショ",
    "kun": "ところ",
    "vi": "nơi / chỗ",
    "compounds": [
      {
        "jp": "台所",
        "reading": "だいどころ",
        "vi": "nhà bếp",
        "inLesson": true
      },
      {
        "jp": "住所",
        "reading": "じゅうしょ",
        "vi": "địa chỉ",
        "inLesson": true
      }
    ]
  },
  {
    "char": "風",
    "on": "フウ",
    "kun": "かぜ",
    "vi": "gió",
    "compounds": [
      {
        "jp": "お風呂",
        "reading": "おふろ",
        "vi": "phòng tắm / bồn tắm",
        "inLesson": true
      },
      {
        "jp": "風",
        "reading": "かぜ",
        "vi": "gió",
        "inLesson": true
      }
    ]
  },
  {
    "char": "呂",
    "on": "ロ",
    "kun": "—",
    "vi": "phòng tắm (ghép)",
    "compounds": [
      {
        "jp": "お風呂",
        "reading": "おふろ",
        "vi": "bồn tắm",
        "inLesson": true
      },
      {
        "jp": "風呂場",
        "reading": "ふろば",
        "vi": "phòng tắm",
        "inLesson": true
      }
    ]
  },
  {
    "char": "寝",
    "on": "シン",
    "kun": "ね・る",
    "vi": "ngủ",
    "compounds": [
      {
        "jp": "寝室",
        "reading": "しんしつ",
        "vi": "phòng ngủ",
        "inLesson": true
      },
      {
        "jp": "寝る",
        "reading": "ねる",
        "vi": "ngủ (động từ của bài)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "居",
    "on": "キョ",
    "kun": "い・る",
    "vi": "ở / cư trú",
    "compounds": [
      {
        "jp": "居間",
        "reading": "いま",
        "vi": "phòng khách",
        "inLesson": true
      },
      {
        "jp": "住む",
        "reading": "すむ",
        "vi": "sống / ở (động từ của bài)",
        "inLesson": true
      }
    ]
  },
  {
    "char": "庭",
    "on": "テイ",
    "kun": "にわ",
    "vi": "sân vườn",
    "compounds": [
      {
        "jp": "庭",
        "reading": "にわ",
        "vi": "sân vườn",
        "inLesson": true
      },
      {
        "jp": "家庭",
        "reading": "かてい",
        "vi": "gia đình",
        "inLesson": true
      }
    ]
  },
  {
    "char": "窓",
    "on": "ソウ",
    "kun": "まど",
    "vi": "cửa sổ",
    "compounds": [
      {
        "jp": "窓",
        "reading": "まど",
        "vi": "cửa sổ",
        "inLesson": true
      },
      {
        "jp": "窓口",
        "reading": "まどぐち",
        "vi": "quầy giao dịch",
        "inLesson": true
      }
    ]
  },
  {
    "char": "鍵",
    "on": "ケン",
    "kun": "かぎ",
    "vi": "chìa khóa",
    "compounds": [
      {
        "jp": "鍵",
        "reading": "かぎ",
        "vi": "chìa khóa",
        "inLesson": true
      }
    ]
  },
  {
    "char": "壁",
    "on": "ヘキ",
    "kun": "かべ",
    "vi": "bức tường",
    "compounds": [
      {
        "jp": "壁",
        "reading": "かべ",
        "vi": "tường",
        "inLesson": true
      },
      {
        "jp": "外壁",
        "reading": "がいへき",
        "vi": "tường ngoài",
        "inLesson": true
      }
    ]
  },
  {
    "char": "床",
    "on": "ショウ",
    "kun": "ゆか / とこ",
    "vi": "sàn nhà",
    "compounds": [
      {
        "jp": "床",
        "reading": "ゆか",
        "vi": "sàn nhà",
        "inLesson": true
      },
      {
        "jp": "床屋",
        "reading": "とこや",
        "vi": "tiệm cắt tóc",
        "inLesson": true
      }
    ]
  },
  {
    "char": "天",
    "on": "テン",
    "kun": "あめ",
    "vi": "trời / thiên",
    "compounds": [
      {
        "jp": "天気",
        "reading": "てんき",
        "vi": "thời tiết",
        "inLesson": true
      },
      {
        "jp": "天気予報",
        "reading": "てんきよほう",
        "vi": "dự báo thời tiết",
        "inLesson": true
      }
    ]
  },
  {
    "char": "井",
    "on": "セイ / ショウ",
    "kun": "い",
    "vi": "cái giếng / trần",
    "compounds": [
      {
        "jp": "天井",
        "reading": "てんじょう",
        "vi": "trần nhà",
        "inLesson": true
      },
      {
        "jp": "井戸",
        "reading": "いど",
        "vi": "giếng nước",
        "inLesson": true
      }
    ]
  },
  {
    "char": "階",
    "on": "カイ",
    "kun": "—",
    "vi": "tầng lầu",
    "compounds": [
      {
        "jp": "階段",
        "reading": "かいだん",
        "vi": "cầu thang",
        "inLesson": true
      },
      {
        "jp": "二階",
        "reading": "にかい",
        "vi": "tầng hai",
        "inLesson": true
      }
    ]
  },
  {
    "char": "段",
    "on": "ダン",
    "kun": "—",
    "vi": "bậc / giai đoạn",
    "compounds": [
      {
        "jp": "階段",
        "reading": "かいだん",
        "vi": "cầu thang",
        "inLesson": true
      },
      {
        "jp": "値段",
        "reading": "ねだん",
        "vi": "giá cả",
        "inLesson": true
      }
    ]
  }
],
  grammar: [
  {
    "id": "l4-g-1",
    "title": "Tự động từ & Tha động từ: 自動詞・他動詞",
    "formula": "N が + Tự động từ (trạng thái) / N を + Tha động từ (tác động)",
    "useVi": "Dùng để phân biệt hành động có người tác động (を) với sự việc tự xảy ra hay trạng thái hiện hữu (が).",
    "examples": [
      {
        "jp": "風《かぜ》が 強《つよ》くて ドアが 閉《し》まりました。",
        "vi": "Gió mạnh nên cửa tự đóng lại."
      },
      {
        "jp": "寒《さむ》いので 窓《まど》を 閉《し》めました。",
        "vi": "Vì lạnh nên tôi đóng cửa sổ lại."
      }
    ],
    "dialogueJp": "風《かぜ》が 強《つよ》くて ドアが 閉《し》まりました。",
    "dialogueVi": "Gió mạnh nên cửa tự đóng lại.",
    "priority": 1
  },
  {
    "id": "l4-g-2",
    "title": "〜に住んでいます",
    "formula": "N (nơi chốn) + に 住んでいます",
    "useVi": "Dùng để nói nơi đang cư trú lâu dài hiện tại.",
    "examples": [
      {
        "jp": "私《わたし》は 駅《えき》の 近《ちか》くの アパートに 住《す》んでいます。",
        "vi": "Tôi đang sống ở căn hộ gần nhà ga."
      },
      {
        "jp": "大家《おおや》さんは この マンションの 一階《いっかい》に 住《す》んでいます。",
        "vi": "Chủ nhà sống ở tầng 1 chung cư này."
      }
    ],
    "dialogueJp": "私《わたし》は 駅《えき》の 近《ちか》くの アパートに 住《す》んでいます。",
    "dialogueVi": "Tôi đang sống ở căn hộ gần nhà ga.",
    "priority": 1
  },
  {
    "id": "l4-g-3",
    "title": "〜ています",
    "formula": "V-て + います",
    "useVi": "Dùng để diễn tả hành động đang diễn ra hoặc trạng thái kết quả kéo dài.",
    "examples": [
      {
        "jp": "台所《だいどころ》の 水道《すいどう》から 水《みず》が 漏《も》れています。",
        "vi": "Nước đang bị rò từ vòi nước nhà bếp."
      },
      {
        "jp": "兄《あに》は 毎日《まいにち》 車《くるま》を 運転《うんてん》しています。",
        "vi": "Anh tôi hằng ngày đều lái xe."
      }
    ],
    "dialogueJp": "台所《だいどころ》の 水道《すいどう》から 水《みず》が 漏《も》れています。",
    "dialogueVi": "Nước đang bị rò từ vòi nước nhà bếp.",
    "priority": 1
  },
  {
    "id": "l4-g-4",
    "title": "〜てあります",
    "formula": "[Vật] が + Tha động từ V-て + あります",
    "useVi": "Dùng để diễn tả trạng thái vật gì đã được ai đó làm sẵn và giữ nguyên.",
    "examples": [
      {
        "jp": "机《つくえ》の 上《うえ》に 申込書《もうしこみしょ》が 置《お》いてあります。",
        "vi": "Trên bàn có đặt sẵn đơn đăng ký."
      },
      {
        "jp": "入口《いりぐち》に 「立入禁止」と 書《か》いてあります。",
        "vi": "Ở lối vào có viết sẵn chữ 'Cấm vào'."
      }
    ],
    "dialogueJp": "机《つくえ》の 上《うえ》に 申込書《もうしこみしょ》が 置《お》いてあります。",
    "dialogueVi": "Trên bàn có đặt sẵn đơn đăng ký.",
    "priority": 1
  },
  {
    "id": "l4-g-5",
    "title": "〜ておきます",
    "formula": "V-て + おきます",
    "useVi": "Dùng để diễn tả việc làm chuẩn bị sẵn cho một mục đích sắp tới.",
    "examples": [
      {
        "jp": "引《ひ》っ越《こ》しの 前《まえ》に 荷物《にもつ》を まとめ ておきます。",
        "vi": "Trước khi chuyển nhà tôi gói sẵn hành lý."
      },
      {
        "jp": "旅行《りょこう》の 前《まえ》に ホテルを 予約《よやく》しておきました。",
        "vi": "Trước chuyến đi tôi đã đặt sẵn khách sạn rồi."
      }
    ],
    "dialogueJp": "引《ひ》っ越《こ》しの 前《まえ》に 荷物《にもつ》を まとめ ておきます。",
    "dialogueVi": "Trước khi chuyển nhà tôi gói sẵn hành lý.",
    "priority": 1
  },
  {
    "id": "l4-g-6",
    "title": "〜てしまいます",
    "formula": "V-て + しまいます / しまいました",
    "useVi": "Dùng để diễn tả việc đã hoàn tất hết hoặc lỡ xảy ra ngoài ý muốn.",
    "examples": [
      {
        "jp": "部屋《へや》の 鍵《かぎ》を なくして しまいました。",
        "vi": "Tôi lỡ làm mất chìa khóa phòng mất rồi."
      },
      {
        "jp": "おいしいので ケーキを 全部《ぜんぶ》 食《た》べてしまいました。",
        "vi": "Ngon quá nên tôi ăn hết sạch bánh ngọt mất rồi."
      }
    ],
    "dialogueJp": "部屋《へや》の 鍵《かぎ》を なくして しまいました。",
    "dialogueVi": "Tôi lỡ làm mất chìa khóa phòng mất rồi.",
    "priority": 1
  },
  {
    "id": "l4-g-7",
    "title": "〜てみます",
    "formula": "V-て + みます",
    "useVi": "Dùng để nói hành động làm thử xem kết quả hay cảm giác thế nào.",
    "examples": [
      {
        "jp": "この ジャケットを 試着室《しちゃくしつ》で 着《き》てみます。",
        "vi": "Tôi thử mặc chiếc áo khoác này ở phòng thử đồ."
      },
      {
        "jp": "辛《から》くないか 少《すこ》し 味《あじ》を 見《み》てみます。",
        "vi": "Tôi nếm thử một chút xem có cay không."
      }
    ],
    "dialogueJp": "この ジャケットを 試着室《しちゃくしつ》で 着《き》てみます。",
    "dialogueVi": "Tôi thử mặc chiếc áo khoác này ở phòng thử đồ.",
    "priority": 1
  },
  {
    "id": "l4-g-10",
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
    "priority": 2
  },
  {
    "id": "l4-g-11",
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
    "priority": 2
  },
  {
    "id": "l4-g-12",
    "title": "〜とき",
    "formula": "V-ふつう / いA / なA-な / N-の + とき",
    "useVi": "Dùng để nêu thời điểm hoặc tình huống xảy ra hành động ở vế chính.",
    "examples": [
      {
        "jp": "お会計《かいけい》の とき、レシートを もらいます。",
        "vi": "Lúc thanh toán tôi nhận hóa đơn."
      },
      {
        "jp": "道《みち》に 迷《まよ》った とき、案内所《あんないじょ》で 聞《き》きます。",
        "vi": "Lúc bị lạc đường tôi hỏi ở quầy hướng dẫn."
      }
    ],
    "dialogueJp": "お会計《かいけい》の とき、レシートを もらいます。",
    "dialogueVi": "Lúc thanh toán tôi nhận hóa đơn.",
    "priority": 2
  },
  {
    "id": "l4-g-8",
    "title": "〜てきます",
    "formula": "V-て + きます",
    "useVi": "Dùng để chỉ sự thay đổi tiến gần tới hiện tại hoặc đi đâu làm gì rồi quay lại.",
    "examples": [
      {
        "jp": "最近《さいきん》、だんだん 暖《あたた》かく なってきました。",
        "vi": "Gần đây trời bắt đầu ấm dần lên rồi."
      },
      {
        "jp": "ちょっと コンビニで 水《みず》を 買《か》ってきます。",
        "vi": "Tôi ra konbini mua chai nước rồi quay lại ngay."
      }
    ],
    "dialogueJp": "最近《さいきん》、だんだん 暖《あたた》かく なってきました。",
    "dialogueVi": "Gần đây trời bắt đầu ấm dần lên rồi.",
    "priority": 3
  },
  {
    "id": "l4-g-9",
    "title": "〜ていきます",
    "formula": "V-て + いきます",
    "useVi": "Dùng để chỉ sự thay đổi tiếp tục về tương lai hoặc làm gì rồi đi xa dần.",
    "examples": [
      {
        "jp": "これからも 日本語《にほんご》の 勉強《べんきょう》を 続《つづ》けていきます。",
        "vi": "Từ nay tôi sẽ tiếp tục việc học tiếng Nhật."
      },
      {
        "jp": "傘《かさ》を 持《も》って 行《い》きます。",
        "vi": "Tôi mang theo ô đi."
      }
    ],
    "dialogueJp": "これからも 日本語《にほんご》の 勉強《べんきょう》を 続《つづ》けていきます。",
    "dialogueVi": "Từ nay tôi sẽ tiếp tục việc học tiếng Nhật.",
    "priority": 3
  }
],
  comparisonTables: [
    COMPARISON_TABLES["jidoshi-tadoshi"]!,
    COMPARISON_TABLES["te-forms-aux"]!,
    COMPARISON_TABLES["yasui-nikui-tekuru-teiku"]!,
  ],
  mistakes: BASE.mistakes,
  dialogues: [...BASE.dialogues, ...EXTRA_DIALOGUES],
  listening: BASE.listening,
  reading: {
  "title": "Căn hộ của Linh",
  "paragraphs": [
    "私《わたし》は リンです。駅《えき》の 近《ちか》くの アパートに 住《す》んでいます。一人暮《ひとりぐ》らしです。アパートから 駅《えき》まで 歩《ある》いて 五分《ごふん》です。家賃《やちん》は 五万円《ごまんえん》です。",
    "部屋《へや》は 広《ひろ》くて 明《あか》るいです。寝室《しんしつ》に ベッドが あります。居間《いま》に テーブルと テレビが あります。台所《だいどころ》は 狭《せま》いですが、冷蔵庫《れいぞうこ》が あります。",
    "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べて、八時《はちじ》に 学校《がっこう》へ 行《い》きます。午後《ごご》 六時《ろくじ》に 家《いえ》へ 帰《かえ》ります。週末《しゅうまつ》は 部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》します。毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。"
  ],
  "questions": [
    {
      "q": "アパートから 駅《えき》まで どのくらい かかりますか。",
      "options": [
        "五分《ごふん》",
        "十分《じゅっぷん》",
        "五万円《ごまんえん》"
      ],
      "answer": 0,
      "explain": "Đoạn 1: アパートから駅まで歩いて五分です — đi bộ 5 phút. 五万円 là tiền nhà, không phải thời gian."
    },
    {
      "q": "冷蔵庫《れいぞうこ》は どこに ありますか。",
      "options": [
        "寝室《しんしつ》",
        "居間《いま》",
        "台所《だいどころ》"
      ],
      "answer": 2,
      "explain": "Đoạn 2: 台所は狭いですが、冷蔵庫があります — bếp hẹp nhưng có tủ lạnh, tức tủ lạnh ở bếp."
    },
    {
      "q": "リンさんは 毎朝《まいあさ》 何時《なんじ》に 起《お》きますか。",
      "options": [
        "六時《ろくじ》",
        "七時《しちじ》",
        "八時《はちじ》"
      ],
      "answer": 1,
      "explain": "Đoạn 3: 毎朝七時に起きます — mỗi sáng dậy lúc 7 giờ. 8 giờ là giờ đi học."
    },
    {
      "q": "部屋《へや》の 家賃《やちん》は いくらですか。",
      "options": [
        "三万円《さんまんえん》",
        "五万円《ごまんえん》",
        "七万円《ななまんえん》"
      ],
      "answer": 1,
      "explain": "Đoạn 1: 家賃は五万円です."
    }
  ]
},
  readings: [
  {
    "title": "Căn hộ của Linh",
    "paragraphs": [
      "私《わたし》は リンです。駅《えき》の 近《ちか》くの アパートに 住《す》んでいます。一人暮《ひとりぐ》らしです。アパートから 駅《えき》まで 歩《ある》いて 五分《ごふん》です。家賃《やちん》は 五万円《ごまんえん》です。",
      "部屋《へや》は 広《ひろ》くて 明《あか》るいです。寝室《しんしつ》に ベッドが あります。居間《いま》に テーブルと テレビが あります。台所《だいどころ》は 狭《せま》いですが、冷蔵庫《れいぞうこ》が あります。",
      "毎朝《まいあさ》 七時《しちじ》に 起《お》きます。七時三十分《しちじさんじゅっぷん》に 朝《あさ》ご飯《はん》を 食《た》べて、八時《はちじ》に 学校《がっこう》へ 行《い》きます。午後《ごご》 六時《ろくじ》に 家《いえ》へ 帰《かえ》ります。週末《しゅうまつ》は 部屋《へや》を 掃除《そうじ》して、洗濯《せんたく》します。毎晩《まいばん》 十一時《じゅういちじ》に 寝《ね》ます。"
    ],
    "questions": [
      {
        "q": "アパートから 駅《えき》まで どのくらい かかりますか。",
        "options": [
          "五分《ごふん》",
          "十分《じゅっぷん》",
          "五万円《ごまんえん》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: アパートから駅まで歩いて五分です — đi bộ 5 phút. 五万円 là tiền nhà, không phải thời gian."
      },
      {
        "q": "冷蔵庫《れいぞうこ》は どこに ありますか。",
        "options": [
          "寝室《しんしつ》",
          "居間《いま》",
          "台所《だいどころ》"
        ],
        "answer": 2,
        "explain": "Đoạn 2: 台所は狭いですが、冷蔵庫があります — bếp hẹp nhưng có tủ lạnh, tức tủ lạnh ở bếp."
      },
      {
        "q": "リンさんは 毎朝《まいあさ》 何時《なんじ》に 起《お》きますか。",
        "options": [
          "六時《ろくじ》",
          "七時《しちじ》",
          "八時《はちじ》"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 毎朝七時に起きます — mỗi sáng dậy lúc 7 giờ. 8 giờ là giờ đi học."
      },
      {
        "q": "部屋《へや》の 家賃《やちん》は いくらですか。",
        "options": [
          "三万円《さんまんえん》",
          "五万円《ごまんえん》",
          "七万円《ななまんえん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: 家賃は五万円です."
      }
    ]
  },
  {
    "title": "Buổi tối ở nhà của Linh",
    "paragraphs": [
      "私《わたし》は リンです。午後《ごご》 六時《ろくじ》に 家《いえ》へ 帰《かえ》ります。鍵《かぎ》で ドアを 開《あ》けます。",
      "七時《しちじ》に 晩《ばん》ご飯《はん》を 食《た》べます。それから、宿題《しゅくだい》を します。お風呂《ふろ》に 入《はい》って、電気《でんき》を 消《け》します。",
      "十一時《じゅういちじ》に 寝《ね》ます。家《いえ》は 静《しず》かです。"
    ],
    "questions": [
      {
        "q": "リンさんは 何時《なんじ》に 家《いえ》へ 帰《かえ》りますか。",
        "options": [
          "午後《ごご》 六時《ろくじ》",
          "七時《しちじ》",
          "十一時《じゅういちじ》"
        ],
        "answer": 0,
        "explain": "Đoạn 1: Linh về nhà lúc 6 giờ chiều — đúng giờ đã chốt của Bài 4."
      },
      {
        "q": "晩《ばん》ご飯《はん》の 後《あと》、何《なに》を しますか。",
        "options": [
          "掃除《そうじ》を します",
          "宿題《しゅくだい》を します",
          "洗濯《せんたく》を します"
        ],
        "answer": 1,
        "explain": "Đoạn 2: sau bữa tối, Linh làm bài tập về nhà."
      },
      {
        "q": "リンさんは 何時《なんじ》に 寝《ね》ますか。",
        "options": [
          "十時《じゅうじ》",
          "午後《ごご》 六時《ろくじ》",
          "十一時《じゅういちじ》"
        ],
        "answer": 2,
        "explain": "Đoạn 3: Linh đi ngủ lúc 11 giờ tối — đúng giờ đã chốt của Bài 4."
      },
      {
        "q": "リンさんの 家《いえ》は どんな 様子《ようす》ですか。",
        "options": [
          "うるさい",
          "静《しず》か",
          "狭《せま》い"
        ],
        "answer": 1,
        "explain": "Đoạn 3: 家は静かです."
      }
    ]
  },
  {
    "title": "Ngày dọn nhà của Linh",
    "paragraphs": [
      "今日《きょう》は 休日《きゅうじつ》です。私《わたし》は 家《いえ》を 掃除《そうじ》します。窓《まど》を 開《あ》けて、部屋《へや》を 明《あか》るく します。",
      "洗濯機《せんたくき》で 洗濯《せんたく》を します。台所《だいどころ》の ごみを 出《だ》します。居間《いま》の テーブルも 掃除《そうじ》します。",
      "掃除《そうじ》の 後《あと》、部屋《へや》は 広《ひろ》くて 明《あか》るいです。シャワーの 後《あと》、休《やす》みます。いい 一日《いちにち》でした。"
    ],
    "questions": [
      {
        "q": "今日《きょう》は 何《なん》の 日《ひ》ですか。",
        "options": [
          "平日《へいじつ》",
          "休日《きゅうじつ》",
          "週末《しゅうまつ》の 晩《ばん》"
        ],
        "answer": 1,
        "explain": "Đoạn 1: hôm nay là ngày nghỉ."
      },
      {
        "q": "リンさんは 洗濯《せんたく》を どうしますか。",
        "options": [
          "洗濯機《せんたくき》で します",
          "手《て》で します",
          "大家《おおや》さんに お願《ねが》いします"
        ],
        "answer": 0,
        "explain": "Đoạn 2: Linh giặt đồ bằng máy giặt."
      },
      {
        "q": "掃除《そうじ》の 後《あと》、部屋《へや》は どうですか。",
        "options": [
          "狭《せま》くて 暗《くら》いです",
          "古《ふる》いです",
          "広《ひろ》くて 明《あか》るいです"
        ],
        "answer": 2,
        "explain": "Đoạn 3: sau khi dọn, phòng rộng và sáng — đúng mô tả căn hộ của Bài 4."
      },
      {
        "q": "リンさんは 掃除《そうじ》の 後《あと》、何《なに》を しますか。",
        "options": [
          "シャワーを 浴《あ》びて 休《やす》む",
          "学校《がっこう》へ 行《い》く",
          "買《か》い物《もの》に 出《で》かける"
        ],
        "answer": 0,
        "explain": "Đoạn 3: シャワーの後、休みます."
      }
    ]
  }
],
  quiz: [
  {
    "type": "Chọn nghĩa",
    "q": "「家賃」の意味は？",
    "options": [
      "tiền thuê nhà",
      "chìa khóa",
      "tiền điện",
      "chủ nhà"
    ],
    "answer": 0,
    "explain": "家賃 (やちん) = tiền thuê nhà. Của bài này là 五万円 (50.000 yên)."
  },
  {
    "type": "Chọn kanji theo cách đọc",
    "q": "「へや」はどれですか。",
    "options": [
      "部屋",
      "家賃",
      "玄関",
      "寝室"
    ],
    "answer": 0,
    "explain": "へや = 部屋 = phòng."
  },
  {
    "type": "Điền vào câu",
    "q": "寝室《しんしつ》 ＿＿ ベッドが あります。",
    "options": [
      "を",
      "に",
      "へ",
      "と"
    ],
    "answer": 1,
    "explain": "Nơi có đồ vật đi với に: 寝室にベッドがあります."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「一人暮らし」の意味は？",
    "options": [
      "sống một mình",
      "sống cùng gia đình",
      "ở ký túc xá",
      "thuê nhà chung"
    ],
    "answer": 0,
    "explain": "一人暮らし (ひとりぐらし) = sống một mình."
  },
  {
    "type": "Điền vào câu",
    "q": "毎朝《まいあさ》 七時《しちじ》 ＿＿ 起《お》きます。",
    "options": [
      "を",
      "が",
      "に",
      "で"
    ],
    "answer": 2,
    "explain": "Giờ cụ thể đi với に: 七時に起きます."
  },
  {
    "type": "Chọn cách đọc",
    "q": "「洗濯機」の読み方は？",
    "options": [
      "せんたくき",
      "せんたくきかい",
      "あらいき",
      "そうじき"
    ],
    "answer": 0,
    "explain": "洗濯機 đọc là せんたくき = máy giặt."
  },
  {
    "type": "Điền vào câu",
    "q": "家《いえ》 ＿＿ 帰《かえ》ります。",
    "options": [
      "を",
      "へ",
      "が",
      "も"
    ],
    "answer": 1,
    "explain": "帰る đi với へ (hoặc に) chỉ nơi trở về: 家へ帰ります."
  },
  {
    "type": "Chọn câu đúng ngữ pháp",
    "q": "Câu nào đúng khi xin phép bật điều hòa?",
    "options": [
      "エアコンをつけるてもいいですか",
      "エアコンをつけてもいいですか",
      "エアコンをつけますいいですか",
      "エアコンをつけたもいいですか"
    ],
    "answer": 1,
    "explain": "Thể て của つける là つけて, nên: つけてもいいですか."
  },
  {
    "type": "Chọn nghĩa",
    "q": "「夜遅く洗濯しないでください」の意味は？",
    "options": [
      "Hãy giặt đồ vào khuya",
      "Xin đừng giặt đồ vào khuya",
      "Tôi sẽ giặt đồ vào khuya",
      "Giặt đồ vào khuya có được không"
    ],
    "answer": 1,
    "explain": "〜ないでください = xin đừng làm ~. Đây là lời dặn của chủ nhà trong Hội thoại 5."
  },
  {
    "type": "Điền vào câu",
    "q": "部屋《へや》は 広《ひろ》 ＿＿ 明《あか》るいです。",
    "options": [
      "くて",
      "でて",
      "ても",
      "ないで"
    ],
    "answer": 0,
    "explain": "Nối tính từ い: 広い → 広くて. Phòng rộng và sáng: 広くて明るいです."
  },
  {
    "type": "Câu cứu nguy",
    "q": "Phát hiện vòi nước trong bếp bị rò rỉ thì báo thế nào?",
    "options": [
      "水《みず》が 漏《も》れています",
      "鍵《かぎ》を なくしました",
      "ゴミの 日《ひ》は いつですか",
      "家賃《やちん》は いくらですか"
    ],
    "answer": 0,
    "explain": "水が漏れています = Nước đang bị rò rỉ."
  },
  {
    "type": "Ngữ pháp",
    "q": "「机《つくえ》の 上《うえ》に 鍵《かぎ》が 置《お》いて ＿＿＿。」diễn tả trạng thái đặt sẵn?",
    "options": [
      "います",
      "あります",
      "しまいます",
      "みます"
    ],
    "answer": 1,
    "explain": "Tha động từ V-てあります diễn tả trạng thái có sẵn."
  },
  {
    "type": "Tự / Tha động từ",
    "q": "「寒《さむ》いので 窓《まど》 ＿＿ 閉《し》めました。」(người đóng)",
    "options": [
      "が",
      "を",
      "に",
      "で"
    ],
    "answer": 1,
    "explain": "閉める là tha động từ nên dùng trợ từ を."
  },
  {
    "type": "Tự / Tha động từ",
    "q": "「風《かぜ》で 玄関《げんかん》の ドア ＿＿ 開《あ》きました。」(tự mở)",
    "options": [
      "を",
      "が",
      "へ",
      "と"
    ],
    "answer": 1,
    "explain": "開く (あく) là tự động từ chỉ trạng thái tự mở nên dùng が."
  },
  {
    "type": "Ngữ pháp",
    "q": "「机《つくえ》の 上《うえ》に 申込書《もうしこみしょ》が 置《お》いて ＿＿＿。」(đặt sẵn)",
    "options": [
      "います",
      "あります",
      "しまいます",
      "みます"
    ],
    "answer": 1,
    "explain": "Tha động từ V-て + あります diễn tả trạng thái được chuẩn bị đặt sẵn."
  }
],
});
