export interface ChunkExplain {
  d: string;
  r: string;
  v: string;
  g: string;
  t: string;
  u: string;
  e: string;
  hot?: boolean | number;
}

export type Lesson1ChunkRef = string | [string, string];

export const LESSON1_CHUNKS_DICT: Record<string, ChunkExplain> = {
  "a": {
    "d": "あ、",
    "r": "a",
    "v": "à / ôi (tiếng thốt lên)",
    "g": "Thán từ mở đầu, không cần trợ từ theo sau.",
    "t": "Giống “à!” khi chợt nhận ra điều gì.",
    "u": "Chợt nhớ ra, ngạc nhiên nhẹ, hoặc bắt đầu nói.",
    "e": "あ、忘れた！— À, mình quên mất!"
  },
  "mou": {
    "d": "もう",
    "r": "mō",
    "v": "đã … rồi / … mất rồi",
    "g": "もう + động từ quá khứ = việc đã xảy ra rồi.",
    "t": "もう nghe như “rồi” đặt trước câu.",
    "u": "Báo một việc đã xong hoặc đã muộn hơn dự tính.",
    "e": "もう食べた。— Mình ăn rồi."
  },
  "kuji5": {
    "d": "<ruby>九時五分<rt>くじごふん</rt></ruby>だ。",
    "r": "くじごふん だ · kuji gofun da",
    "v": "9 giờ 5 phút rồi.",
    "g": "Giờ + だ (thể thường của です). 九時 đọc là くじ, không phải きゅうじ.",
    "t": "九 giờ là trường hợp đặc biệt: くじ. Nhớ cặp くじ (9h) – よじ (4h).",
    "u": "Tự nói giờ với bạn bè, người thân.",
    "e": "もう十二時だ。— 12 giờ rồi.",
    "hot": 1
  },
  "okurechatta": {
    "d": "<ruby>遅<rt>おく</rt></ruby>れちゃった…。",
    "r": "おくれちゃった · okurechatta",
    "v": "(mình) đến muộn mất rồi…",
    "g": "〜ちゃった = 〜てしまった rút gọn: lỡ làm / đã … mất rồi, kèm tiếc nuối.",
    "t": "ちゃった nghe như “chết cha, lỡ rồi”.",
    "u": "Thú nhận một việc lỡ xảy ra ngoài ý muốn.",
    "e": "寝ちゃった。— Ngủ quên mất rồi.",
    "hot": 1
  },
  "aYui": {
    "d": "あ、ユイ！",
    "r": "a, Yui!",
    "v": "À, Yui!",
    "g": "Tên người + ！ khi gọi / chào khi vừa nhìn thấy.",
    "t": "あ、 + tên = “ơ, … kìa!”",
    "u": "Vừa trông thấy bạn quen thì gọi tên.",
    "e": "あ、先生！— Ơ, thầy/cô kìa!"
  },
  "ohayou": {
    "d": "おはよう。",
    "r": "ohayō",
    "v": "chào buổi sáng (thân mật)",
    "g": "Dạng ngắn của おはようございます (lịch sự).",
    "t": "おはよう = “sớm thật nhỉ” gốc từ 早い.",
    "u": "Với bạn bè, người thân vào buổi sáng. Với thầy cô / cấp trên dùng おはようございます.",
    "e": "おはようございます。— Chào buổi sáng ạ (lịch sự)."
  },
  "daijoubu": {
    "d": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>？",
    "r": "だいじょうぶ · daijōbu",
    "v": "cậu ổn không? / không sao chứ?",
    "g": "大丈夫 + ？ lên giọng = hỏi thăm. Trả lời cũng là 大丈夫。",
    "t": "Một từ dùng cả hỏi lẫn đáp: “ổn không?” – “ổn”.",
    "u": "Hỏi thăm khi thấy ai đó vội, mệt, ngã, lo lắng.",
    "e": "大丈夫？— うん、大丈夫。— Ổn không? — Ừ, ổn."
  },
  "chikoku": {
    "d": "<ruby>遅刻<rt>ちこく</rt></ruby>だよ。",
    "r": "ちこく だよ · chikoku da yo",
    "v": "muộn rồi đấy.",
    "g": "Danh từ + だよ: báo tin + nhấn mạnh cho người nghe biết.",
    "t": "遅 (muộn) + 刻 (khắc giờ) = trễ giờ hẹn.",
    "u": "Nhắc bạn là đã trễ giờ học / giờ hẹn.",
    "e": "遅刻だよ、早く！— Muộn rồi đấy, nhanh lên!",
    "hot": 1
  },
  "renOhayou": {
    "d": "レン、おはよう。",
    "r": "Ren, ohayō",
    "v": "Ren, chào buổi sáng.",
    "g": "Tên + 、 + lời chào: gọi tên trước cho thân mật.",
    "t": "Gọi tên trước = “này Ren, …”",
    "u": "Chào bạn quen, mở đầu câu chuyện.",
    "e": "ユイ、おはよう。— Yui, chào buổi sáng."
  },
  "okureteSumimasen": {
    "d": "<ruby>遅<rt>おく</rt></ruby>れてすみません。",
    "r": "おくれて すみません · okurete sumimasen",
    "v": "xin lỗi vì mình đến muộn.",
    "g": "V-て + すみません = xin lỗi vì đã làm việc đó.",
    "t": "Cứ “việc gì + て + すみません” là xin lỗi việc đó.",
    "u": "Xin lỗi vì đến muộn, làm phiền, gây rắc rối.",
    "e": "待たせてすみません。— Xin lỗi vì để bạn chờ.",
    "hot": 1
  },
  "basuGa": {
    "d": "バスが",
    "r": "basu ga",
    "v": "xe buýt (thì)…",
    "g": "が đánh dấu chủ ngữ được nhấn mạnh / thông tin mới.",
    "t": "が = “chính cái này” gây ra chuyện.",
    "u": "Đưa ra nguyên nhân, chủ thể của sự việc.",
    "e": "雨が降った。— Trời mưa rồi."
  },
  "osokattaNdesu": {
    "d": "<ruby>遅<rt>おそ</rt></ruby>かったんです。",
    "r": "おそかったんです · osokatta n desu",
    "v": "(vì) nó chậm quá.",
    "g": "〜んです = giải thích lý do, biện minh nhẹ nhàng.",
    "t": "んです là “sở dĩ là vì…” — câu giải thích luôn có nó.",
    "u": "Giải thích lý do cho việc vừa xảy ra.",
    "e": "電車が遅かったんです。— Vì tàu chậm quá.",
    "hot": 1
  },
  "souka": {
    "d": "そうか。",
    "r": "sō ka",
    "v": "vậy à / ra thế.",
    "g": "そうか = thể thường của そうですか.",
    "t": "そう (vậy) + か (à) = “vậy à”.",
    "u": "Tiếp nhận thông tin mới từ bạn bè.",
    "e": "そうか、わかった。— Vậy à, mình hiểu rồi."
  },
  "senseiWa": {
    "d": "<ruby>先生<rt>せんせい</rt></ruby>は",
    "r": "せんせい は · sensei wa",
    "v": "thầy/cô thì…",
    "g": "は đánh dấu chủ đề câu chuyện.",
    "t": "は đọc là “wa” dù viết ha — ngoại lệ phải nhớ.",
    "u": "Nói về một người/vật đã biết, làm chủ đề.",
    "e": "先生は教室にいる。— Thầy/cô ở trong lớp."
  },
  "mouKyoushitsu": {
    "d": "もう<ruby>教室<rt>きょうしつ</rt></ruby>に<ruby>来<rt>き</rt></ruby>たよ。",
    "r": "もう きょうしつに きたよ · mō kyōshitsu ni kita yo",
    "v": "đã đến lớp rồi đấy.",
    "g": "場所 + に + 来た = đã đến nơi đó. もう = đã … rồi.",
    "t": "に là “điểm đến”, 来た là “đã tới”.",
    "u": "Báo ai đó đã có mặt ở một nơi.",
    "e": "もう家に来たよ。— Đã về đến nhà rồi đấy."
  },
  "hayaku": {
    "d": "<ruby>早<rt>はや</rt></ruby>く！",
    "r": "はやく · hayaku",
    "v": "nhanh lên!",
    "g": "Tính từ い bỏ い + く = trạng từ: 早い → 早く.",
    "t": "早く！ một mình là câu giục hoàn chỉnh.",
    "u": "Giục bạn nhanh lên khi sắp muộn.",
    "e": "早く行こう！— Đi nhanh thôi!"
  },
  "eSoudesuka": {
    "d": "えっ、そうですか。",
    "r": "e, sō desu ka",
    "v": "hả, vậy á?",
    "g": "えっ = ngạc nhiên; そうですか = vậy à (lịch sự hơn そうか).",
    "t": "えっ là tiếng “hả?” bật ra tự nhiên.",
    "u": "Ngạc nhiên khi nghe tin bất ngờ.",
    "e": "えっ、本当？— Hả, thật á?"
  },
  "ano": {
    "d": "あの…",
    "r": "ano…",
    "v": "ừm… / này…",
    "g": "Từ đệm mở lời, ngập ngừng trước khi hỏi.",
    "t": "あの… giống “ừm, cho mình hỏi…”",
    "u": "Bắt chuyện, hỏi điều hơi ngại, câu giờ suy nghĩ.",
    "e": "あの、すみません。— Ừm, cho mình hỏi chút."
  },
  "shukudai": {
    "d": "<ruby>宿題<rt>しゅくだい</rt></ruby>、",
    "r": "しゅくだい · shukudai",
    "v": "bài tập về nhà",
    "g": "Đứng đầu câu làm chủ đề, trợ từ は được lược bỏ khi nói thân mật.",
    "t": "宿 (nhà trọ/đêm) + 題 (đề) = đề mang về nhà làm qua đêm.",
    "u": "Nói về bài tập được giao.",
    "e": "宿題が多い。— Bài tập nhiều quá."
  },
  "kyouMade": {
    "d": "<ruby>今日<rt>きょう</rt></ruby>までだったよね？",
    "r": "きょうまで だったよね · kyō made datta yo ne",
    "v": "hạn là hôm nay đúng không?",
    "g": "まで = đến (hạn); だった = đã là; よね = đúng không, tìm đồng tình.",
    "t": "よね là “đúng không nhỉ?” — hỏi mà gần như chắc rồi.",
    "u": "Xác nhận lại điều mình nhớ mang máng.",
    "e": "明日までだったよね？— Hạn ngày mai đúng không?",
    "hot": 1
  },
  "unSoudayo": {
    "d": "うん、そうだよ。",
    "r": "un, sō da yo",
    "v": "ừ, đúng rồi.",
    "g": "うん = ừ (thân mật, thay はい); そうだよ = đúng vậy đấy.",
    "t": "うん với bạn, はい với người trên.",
    "u": "Xác nhận điều bạn vừa hỏi.",
    "e": "うん、そうだよ。— Ừ, đúng thế."
  },
  "yuiYatta": {
    "d": "ユイ、やった？",
    "r": "Yui, yatta?",
    "v": "Yui làm (bài) chưa?",
    "g": "やった = quá khứ của やる (làm). Hỏi ngắn, bỏ trợ từ.",
    "t": "やった？ = “làm chưa?”; やった！ = “làm được rồi!”",
    "u": "Hỏi bạn đã làm xong việc gì chưa.",
    "e": "宿題、やった？— Bài tập làm chưa?",
    "hot": 1
  },
  "etto": {
    "d": "えっと…",
    "r": "etto…",
    "v": "ừm… (đang nghĩ)",
    "g": "Từ đệm khi suy nghĩ, ngập ngừng thú nhận.",
    "t": "えっと là tiếng “ừm…” lúc lục trí nhớ.",
    "u": "Câu giờ, thú nhận điều khó nói.",
    "e": "えっと、忘れた。— Ừm, mình quên rồi."
  },
  "shukudaiWasureta": {
    "d": "<ruby>宿題<rt>しゅくだい</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れました。",
    "r": "しゅくだいを わすれました · shukudai o wasuremashita",
    "v": "mình quên bài tập rồi.",
    "g": "を đánh dấu tân ngữ; 忘れました = đã quên (lịch sự).",
    "t": "忘れる là quên vật/việc; 忘れ物 là đồ bỏ quên.",
    "u": "Thú nhận quên mang theo thứ gì.",
    "e": "かばんを忘れました。— Mình quên cặp rồi.",
    "hot": 1
  },
  "kabanNiNai": {
    "d": "かばんにないの。",
    "r": "kaban ni nai no",
    "v": "trong cặp không có.",
    "g": "場所 + に + ない = không có ở nơi đó; の cuối câu = giải thích thân mật.",
    "t": "ない là “không có/không tồn tại” cho vật.",
    "u": "Nói một vật không ở chỗ mình tưởng.",
    "e": "財布がかばんにないの。— Ví không có trong cặp."
  },
  "ee": {
    "d": "えー！",
    "r": "ē!",
    "v": "hảaa! / trời ơi!",
    "g": "Thán từ kéo dài = ngạc nhiên mạnh, hơi trách yêu.",
    "t": "えー！ dài hơn えっ là sốc hơn.",
    "u": "Phản ứng khi nghe điều khó tin.",
    "e": "えー！本当？— Hảaa! Thật á?"
  },
  "kinou": {
    "d": "<ruby>昨日<rt>きのう</rt></ruby>、",
    "r": "きのう · kinō",
    "v": "hôm qua",
    "g": "Từ chỉ thời gian đứng đầu câu, không cần trợ từ.",
    "t": "昨日 đọc きのう, không đọc theo mặt chữ.",
    "u": "Kể chuyện hôm qua.",
    "e": "昨日、映画を見た。— Hôm qua mình xem phim."
  },
  "yoruOsokuMade": {
    "d": "<ruby>夜遅<rt>よるおそ</rt></ruby>くまで",
    "r": "よるおそくまで · yoru osoku made",
    "v": "đến tận khuya",
    "g": "まで = đến tận (mốc thời gian). 遅く là dạng trạng từ của 遅い.",
    "t": "〜まで là “cho tới tận…”, nhấn mạnh lâu.",
    "u": "Nói một việc kéo dài đến khuya / đến muộn.",
    "e": "夜遅くまで勉強した。— Học đến tận khuya."
  },
  "ongakuKiita": {
    "d": "<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いた",
    "r": "おんがくを きいた · ongaku o kiita",
    "v": "nghe nhạc",
    "g": "を + 聞いた (quá khứ của 聞く).",
    "t": "聞く vừa là nghe, vừa là hỏi — nghe bằng tai.",
    "u": "Kể việc đã nghe nhạc, nghe tin.",
    "e": "音楽を聞いた。— Mình đã nghe nhạc."
  },
  "desho": {
    "d": "でしょ。",
    "r": "desho",
    "v": "đúng không nào / chắc là vậy",
    "g": "でしょ(う) = đoán chắc, hoặc “đúng không” thân mật.",
    "t": "でしょ là câu “thấy chưa, đúng mà”.",
    "u": "Đoán điều gần như chắc chắn về bạn mình.",
    "e": "おいしいでしょ。— Ngon đúng không."
  },
  "iie": {
    "d": "いいえ！",
    "r": "iie!",
    "v": "không phải đâu!",
    "g": "いいえ = không (phủ định lịch sự); thân mật hay dùng ううん.",
    "t": "いいえ! bật ra là phủ nhận ngay.",
    "u": "Bác bỏ điều người kia đoán sai.",
    "e": "いいえ、違います。— Không, không phải vậy."
  },
  "shukudaiMuzukashikute": {
    "d": "<ruby>宿題<rt>しゅくだい</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しくて、",
    "r": "しゅくだいが むずかしくて · shukudai ga muzukashikute",
    "v": "bài tập khó quá nên…",
    "g": "Tính từ い → 〜くて nối nguyên nhân: khó nên dẫn đến việc sau.",
    "t": "〜くて là dấu phẩy “vì… nên…”.",
    "u": "Giải thích nguyên nhân của việc tiếp theo.",
    "e": "難しくて、わからない。— Khó quá nên không hiểu.",
    "hot": 1
  },
  "nechatta": {
    "d": "<ruby>寝<rt>ね</rt></ruby>ちゃったの…。",
    "r": "ねちゃったの · nechatta no",
    "v": "mình ngủ quên mất…",
    "g": "寝てしまった → 寝ちゃった: lỡ ngủ mất. の = giải thích thân mật.",
    "t": "ちゃった luôn đi với “lỡ / mất rồi”.",
    "u": "Thú nhận lỡ ngủ quên, lỡ làm hỏng việc.",
    "e": "電車で寝ちゃった。— Ngủ gật trên tàu mất rồi.",
    "hot": 1
  },
  "doushiyou": {
    "d": "どうしよう。",
    "r": "dō shiyō",
    "v": "làm sao bây giờ.",
    "g": "どう + しよう (ý định của する) = phải làm sao đây.",
    "t": "どうしよう là câu hoảng nhẹ kinh điển.",
    "u": "Bối rối không biết xử lý thế nào.",
    "e": "どうしよう、遅刻だ。— Làm sao đây, muộn rồi."
  },
  "jugyouNoAtoDe": {
    "d": "<ruby>授業<rt>じゅぎょう</rt></ruby>の<ruby>後<rt>あと</rt></ruby>で、",
    "r": "じゅぎょうの あとで · jugyō no ato de",
    "v": "sau giờ học,",
    "g": "N + の後で = sau khi N kết thúc.",
    "t": "後で là “để sau”, の後で là “sau cái đó”.",
    "u": "Hẹn việc làm sau một sự kiện.",
    "e": "授業の後で、帰ろう。— Sau giờ học về thôi."
  },
  "soudanHou": {
    "d": "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>したほうがいいよ。",
    "r": "せんせいに そうだんした ほうが いいよ · sensei ni sōdan shita hō ga ii yo",
    "v": "cậu nên trao đổi với thầy/cô.",
    "g": "V-た + ほうがいい = nên làm… (lời khuyên). に = người mình hướng tới.",
    "t": "〜たほうがいい là mẫu khuyên bảo số một.",
    "u": "Khuyên bạn nên làm một việc cụ thể.",
    "e": "早く寝たほうがいいよ。— Nên ngủ sớm đi.",
    "hot": 1
  },
  "anoRen": {
    "d": "あの、レン。",
    "r": "ano, Ren",
    "v": "này Ren ơi.",
    "g": "あの + tên = gọi bạn để nhờ / hỏi điều gì.",
    "t": "あの、 là tiếng “này…” mở lời nhờ vả.",
    "u": "Bắt chuyện khi sắp nhờ bạn giúp.",
    "e": "あの、ユイ。— Này Yui ơi."
  },
  "penKashite": {
    "d": "ペンを<ruby>貸<rt>か</rt></ruby>してください。",
    "r": "ペンを かしてください · pen o kashite kudasai",
    "v": "cho mình mượn bút với.",
    "g": "V-て + ください = xin hãy làm…; 貸す = cho mượn (mình đưa ra).",
    "t": "貸す là tay đưa ra cho người khác mượn.",
    "u": "Nhờ ai cho mượn đồ.",
    "e": "本を貸してください。— Cho mình mượn sách với.",
    "hot": 1
  },
  "watashiNoPen": {
    "d": "<ruby>私<rt>わたし</rt></ruby>のペン、",
    "r": "わたしの ペン · watashi no pen",
    "v": "bút của mình thì…",
    "g": "私の + N = của mình. Chủ đề, lược は khi nói thân mật.",
    "t": "の nối sở hữu: 私のペン = bút của mình.",
    "u": "Đưa đồ của mình ra làm chủ đề giải thích.",
    "e": "私の本、ないの。— Sách của mình không thấy đâu."
  },
  "kakenai": {
    "d": "<ruby>書け<rt>かけ</rt></ruby>ないの。",
    "r": "かけないの · kakenai no",
    "v": "không viết được.",
    "g": "書ける (viết được, thể khả năng) → 書けない = không viết được.",
    "t": "〜けない là “không thể…”, thêm の cho mềm.",
    "u": "Giải thích đồ hỏng, không dùng được.",
    "e": "このペン、書けないの。— Bút này không viết được."
  },
  "iiyo": {
    "d": "いいよ。",
    "r": "ii yo",
    "v": "được chứ / ừ được.",
    "g": "いい = tốt/được; よ = báo cho người nghe.",
    "t": "いいよ là câu gật đầu thân mật nhất.",
    "u": "Đồng ý cho mượn, đồng ý đề nghị của bạn.",
    "e": "いいよ、どうぞ。— Được chứ, đây này."
  },
  "douzo": {
    "d": "どうぞ。",
    "r": "dōzo",
    "v": "đây này / xin mời.",
    "g": "Từ trao đồ / mời vào, không cần động từ.",
    "t": "どうぞ kèm tay đưa đồ ra.",
    "u": "Đưa đồ cho ai, mời ai vào / ngồi / dùng.",
    "e": "どうぞ、座ってください。— Mời ngồi ạ."
  },
  "konoPenDemoIi": {
    "d": "このペンでもいい？",
    "r": "kono pen demo ii?",
    "v": "bút này được không?",
    "g": "N + でもいい？ = cái này cũng được chứ? (hỏi ý).",
    "t": "でもいい là “cái này có ổn không”.",
    "u": "Đưa ra lựa chọn thay thế, hỏi bạn có ưng không.",
    "e": "これでもいい？— Cái này được không?"
  },
  "un": {
    "d": "うん、",
    "r": "un",
    "v": "ừ,",
    "g": "うん = ừ thân mật (thay はい).",
    "t": "うん với bạn, はい với người trên.",
    "u": "Gật đầu đồng ý với bạn bè.",
    "e": "うん、わかった。— Ừ, hiểu rồi."
  },
  "arigatou": {
    "d": "ありがとう！",
    "r": "arigatō!",
    "v": "cảm ơn cậu!",
    "g": "Dạng thân mật của ありがとうございます.",
    "t": "ありがとう nói nhanh nghe như “a-ri-ga-tô”.",
    "u": "Cảm ơn bạn bè, người thân.",
    "e": "ありがとうございます。— Cảm ơn ạ (lịch sự)."
  },
  "nee": {
    "d": "ねえ、",
    "r": "nē",
    "v": "này này,",
    "g": "ねえ = gọi sự chú ý của bạn thân.",
    "t": "ねえ là “ê này” nhẹ nhàng.",
    "u": "Gọi bạn, rủ xem / nghe điều gì.",
    "e": "ねえ、見て。— Này, nhìn này."
  },
  "koreWakaru": {
    "d": "これはわかる？",
    "r": "kore wa wakaru?",
    "v": "cái này cậu hiểu không?",
    "g": "わかる = hiểu; hỏi ngắn bỏ か, lên giọng.",
    "t": "わかる？ = hiểu không; わかった = hiểu rồi.",
    "u": "Kiểm tra bạn có hiểu bài / câu này không.",
    "e": "日本語、わかる？— Tiếng Nhật cậu hiểu không?"
  },
  "toshokanKarimasu": {
    "d": "「<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>本<rt>ほん</rt></ruby>を<ruby>借<rt>か</rt></ruby>ります」。",
    "r": "としょかんで ほんを かります · toshokan de hon o karimasu",
    "v": "“Mượn sách ở thư viện.”",
    "g": "場所 + で = nơi diễn ra hành động; 借ります = mượn (nhận về).",
    "t": "で là “tại nơi”, に là “đến nơi”.",
    "u": "Câu mẫu trong sách giáo khoa.",
    "e": "図書館で勉強します。— Học ở thư viện.",
    "hot": 1
  },
  "karimasuWa": {
    "d": "「<ruby>借<rt>か</rt></ruby>ります」は、",
    "r": "かります は · karimasu wa",
    "v": "“karimasu” thì…",
    "g": "Từ được trích dẫn + は = đưa từ đó làm chủ đề để hỏi nghĩa.",
    "t": "Đặt từ trong 「」+ は là “còn từ này thì…”.",
    "u": "Hỏi nghĩa một từ cụ thể.",
    "e": "「貸します」は？— Còn “kashimasu” thì sao?"
  },
  "douiuImi": {
    "d": "どういう<ruby>意味<rt>いみ</rt></ruby>ですか。",
    "r": "どういう いみですか · dō iu imi desu ka",
    "v": "nghĩa là gì vậy?",
    "g": "どういう意味ですか = mẫu hỏi nghĩa chuẩn.",
    "t": "Câu cứu nguy khi gặp từ mới: どういう意味ですか。",
    "u": "Hỏi nghĩa từ / câu chưa hiểu.",
    "e": "これはどういう意味ですか。— Cái này nghĩa là gì?",
    "hot": 1
  },
  "tomodachiNoPen": {
    "d": "<ruby>友達<rt>ともだち</rt></ruby>のペンを",
    "r": "ともだちの ペンを · tomodachi no pen o",
    "v": "bút của bạn (tân ngữ)",
    "g": "友達の + N = của bạn; を = tân ngữ.",
    "t": "友達のペン = bút của bạn mình.",
    "u": "Nói về đồ của người khác mình sắp dùng.",
    "e": "友達の本を借りた。— Mượn sách của bạn rồi."
  },
  "kariteKakuKoto": {
    "d": "<ruby>借<rt>か</rt></ruby>りて<ruby>書く<rt>かく</rt></ruby>ことです。",
    "r": "かりて かく ことです · karite kaku koto desu",
    "v": "là việc mượn rồi viết.",
    "g": "V-て nối hai hành động; Vる + ことです = là việc làm… (giải thích).",
    "t": "〜ことです là cách định nghĩa một từ.",
    "u": "Giải thích nghĩa một động từ bằng hành động cụ thể.",
    "e": "借りることです。— Là việc đi mượn.",
    "hot": 1
  },
  "soukaJaa": {
    "d": "そうか！じゃあ、",
    "r": "sō ka! jā",
    "v": "vậy à! thế thì…",
    "g": "じゃあ = thế thì / vậy thì, nối suy luận tiếp theo.",
    "t": "じゃあ là “vậy thì…” khi vừa hiểu ra.",
    "u": "Suy ra điều tiếp theo từ điều vừa nghe.",
    "e": "じゃあ、行こう。— Vậy thì đi thôi."
  },
  "kashimasuWa": {
    "d": "「<ruby>貸<rt>か</rt></ruby>します」は",
    "r": "かします は · kashimasu wa",
    "v": "“kashimasu” thì…",
    "g": "Từ trích dẫn + は: đổi chủ đề sang từ đối ngược.",
    "t": "借りる nhận về, 貸す đưa ra — cặp đối ngược.",
    "u": "So sánh hai từ trái nghĩa.",
    "e": "「借ります」は？— Còn “karimasu” thì sao?"
  },
  "penKasuKoto": {
    "d": "ペンを<ruby>貸す<rt>かす</rt></ruby>ことだね。",
    "r": "ペンを かす ことだね · pen o kasu koto da ne",
    "v": "là việc cho mượn bút nhỉ.",
    "g": "Vる + ことだね = là việc… nhỉ (tự xác nhận).",
    "t": "ことだね là “ra là việc… nhỉ”.",
    "u": "Tự rút kết luận, tìm đồng tình.",
    "e": "貸すことだね。— Là cho mượn nhỉ."
  },
  "sousou": {
    "d": "そうそう。",
    "r": "sō sō",
    "v": "đúng đúng.",
    "g": "Lặp そう hai lần = đồng tình mạnh, thân mật.",
    "t": "そうそう nghe như gật đầu lia lịa.",
    "u": "Khen / xác nhận bạn nói đúng.",
    "e": "そうそう、それ！— Đúng đúng, cái đó!"
  },
  "yuiJouzu": {
    "d": "ユイは<ruby>上手<rt>じょうず</rt></ruby>だね。",
    "r": "ユイは じょうずだね · Yui wa jōzu da ne",
    "v": "Yui giỏi ghê.",
    "g": "上手だ = giỏi; ね = nhỉ, chia sẻ cảm xúc.",
    "t": "上手 là giỏi kỹ năng, không dùng cho chính mình.",
    "u": "Khen bạn giỏi một việc.",
    "e": "日本語が上手だね。— Tiếng Nhật giỏi ghê."
  },
  "ehehe": {
    "d": "えへへ。",
    "r": "ehehe",
    "v": "hì hì (ngại ngùng vui)",
    "g": "Tiếng cười ngại khi được khen.",
    "t": "えへへ là cười thẹn thùng kiểu Nhật.",
    "u": "Phản ứng khi được khen, hơi ngượng.",
    "e": "えへへ、ありがとう。— Hì hì, cảm ơn cậu."
  },
  "sumimasen": {
    "d": "すみません、",
    "r": "sumimasen",
    "v": "xin lỗi / cho mình hỏi,",
    "g": "すみません vừa là xin lỗi, vừa là gọi sự chú ý lịch sự.",
    "t": "Một từ dùng cả “xin lỗi” lẫn “cho hỏi chút”.",
    "u": "Mở lời nhờ vả lịch sự.",
    "e": "すみません、先生。— Thưa thầy/cô ạ."
  },
  "mouIchidoItte": {
    "d": "もう<ruby>一度<rt>いちど</rt></ruby><ruby>言<rt>い</rt></ruby>ってください。",
    "r": "もう いちど いってください · mō ichido itte kudasai",
    "v": "nói lại một lần nữa với.",
    "g": "もう一度 = một lần nữa; V-て + ください = xin hãy…",
    "t": "Câu cứu nguy nghe không rõ: もう一度言ってください。",
    "u": "Nhờ nói lại khi nghe chưa rõ.",
    "e": "もう一度お願いします。— Một lần nữa ạ.",
    "hot": 1
  },
  "yukkuriHanashite": {
    "d": "ゆっくり<ruby>話<rt>はな</rt></ruby>してください。",
    "r": "ゆっくり はなしてください · yukkuri hanashite kudasai",
    "v": "nói chậm thôi nhé.",
    "g": "ゆっくり = chậm rãi; 話す → 話して + ください.",
    "t": "ゆっくり là từ khóa khi nghe tiếng Nhật nhanh.",
    "u": "Nhờ người Nhật nói chậm lại.",
    "e": "ゆっくり話してください。— Nói chậm thôi ạ."
  },
  "nootoKakitai": {
    "d": "ノートに<ruby>書<rt>か</rt></ruby>きたいの。",
    "r": "ノートに かきたいの · nōto ni kakitai no",
    "v": "mình muốn ghi vào vở.",
    "g": "V-たい = muốn làm; 場所/物 + に書く = viết vào…",
    "t": "〜たい là “muốn”, gắn sau gốc động từ.",
    "u": "Nói điều mình muốn làm.",
    "e": "ノートに書きたい。— Muốn ghi vào vở.",
    "hot": 1
  },
  "yukkuriIuNe": {
    "d": "ゆっくり<ruby>言<rt>い</rt></ruby>うね。",
    "r": "ゆっくり いうね · yukkuri iu ne",
    "v": "mình nói chậm nhé.",
    "g": "言う = nói; ね = nhé, báo trước cho bạn chuẩn bị nghe.",
    "t": "言うね là “nói đây nhé”.",
    "u": "Báo trước mình sắp nói / làm gì.",
    "e": "ゆっくり言うね。— Mình nói chậm nhé."
  },
  "toshokanKarimasu2": {
    "d": "「<ruby>図書館<rt>としょかん</rt></ruby>で、<ruby>本<rt>ほん</rt></ruby>を、<ruby>借<rt>か</rt></ruby>ります」。",
    "r": "としょかんで、ほんを、かります · toshokan de, hon o, karimasu",
    "v": "“Ở thư viện, mượn, sách.” (nói chậm từng cụm)",
    "g": "Ngắt từng cụm: nơi chốn で → tân ngữ を → động từ cuối câu.",
    "t": "Tiếng Nhật động từ luôn ở cuối — nghe đến cuối mới biết hành động.",
    "u": "Đọc chậm từng phần cho bạn chép / nghe rõ.",
    "e": "図書館で、本を、借ります。— Ở thư viện, mượn sách."
  },
  "yatto": {
    "d": "やっと",
    "r": "yatto",
    "v": "cuối cùng cũng…",
    "g": "やっと + việc mong đợi = sau chờ đợi dài mới đến.",
    "t": "やっと là tiếng thở phào “cuối cùng cũng”.",
    "u": "Việc chờ mãi mới tới / mới xong.",
    "e": "やっと終わった。— Cuối cùng cũng xong."
  },
  "hiruyasumi": {
    "d": "<ruby>昼休み<rt>ひるやすみ</rt></ruby>だ！",
    "r": "ひるやすみだ · hiruyasumi da",
    "v": "giờ nghỉ trưa rồi!",
    "g": "昼 (trưa) + 休み (nghỉ) = giờ nghỉ trưa.",
    "t": "休み là nghỉ, 昼休み là nghỉ trưa.",
    "u": "Reo lên khi đến giờ nghỉ.",
    "e": "昼休みだ、食べよう。— Nghỉ trưa rồi, ăn thôi."
  },
  "hirugohanTabetai": {
    "d": "<ruby>昼ご飯<rt>ひるごはん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたい…。",
    "r": "ひるごはんを たべたい · hirugohan o tabetai",
    "v": "mình muốn ăn trưa…",
    "g": "食べる → 食べたい = muốn ăn. 昼ご飯 = bữa trưa.",
    "t": "〜たい gắn vào gốc: 食べ + たい.",
    "u": "Nói mình đói, muốn ăn gì.",
    "e": "昼ご飯を食べたい。— Muốn ăn trưa quá.",
    "hot": 1
  },
  "renIssho": {
    "d": "レン、<ruby>一緒<rt>いっしょ</rt></ruby>に",
    "r": "レン、いっしょに · Ren, issho ni",
    "v": "Ren, cùng nhau…",
    "g": "一緒に = cùng nhau, đi với động từ rủ rê.",
    "t": "一緒に là từ mở đầu mọi lời rủ.",
    "u": "Rủ bạn làm gì cùng mình.",
    "e": "一緒に勉強しよう。— Học cùng nhau nhé."
  },
  "hirugohanTabemasenka": {
    "d": "<ruby>昼ご飯<rt>ひるごはん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べませんか。",
    "r": "ひるごはんを たべませんか · hirugohan o tabemasen ka",
    "v": "ăn trưa cùng nhau không?",
    "g": "V-ませんか = mẫu rủ lịch sự: …không?",
    "t": "〜ませんか nghe lịch sự hơn 〜ない？",
    "u": "Rủ ai ăn / đi / làm gì cùng mình.",
    "e": "一緒に行きませんか。— Đi cùng nhau không?",
    "hot": 1
  },
  "shokudouIkou": {
    "d": "<ruby>食堂<rt>しょくどう</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。",
    "r": "しょくどうに いこう · shokudō ni ikō",
    "v": "đi nhà ăn đi.",
    "g": "行く → 行こう = đi thôi (rủ rê thể ý định). に = điểm đến.",
    "t": "〜よう / 〜おう là “làm thôi nào”.",
    "u": "Đề xuất đi đâu đó ngay.",
    "e": "食堂に行こう。— Đi nhà ăn thôi."
  },
  "iine": {
    "d": "いいね！",
    "r": "ii ne!",
    "v": "hay đấy!",
    "g": "いい + ね = hay nhỉ, đồng tình vui vẻ.",
    "t": "いいね！ là câu hưởng ứng đề xuất.",
    "u": "Khen ý tưởng / đề nghị của bạn.",
    "e": "いいね、行こう！— Hay đấy, đi thôi!"
  },
  "demo": {
    "d": "でも、",
    "r": "demo",
    "v": "nhưng mà,",
    "g": "でも đứng đầu câu = nhưng, chuyển ý ngược lại.",
    "t": "でも là “nhưng” mở đầu câu mới.",
    "u": "Đưa ra điều trái với ý vừa nói.",
    "e": "でも、今日は忙しい。— Nhưng hôm nay bận."
  },
  "kyouWa": {
    "d": "<ruby>今日<rt>きょう</rt></ruby>は",
    "r": "きょうは · kyō wa",
    "v": "hôm nay thì…",
    "g": "今日 + は = hôm nay (làm chủ đề, đối lập ngày khác).",
    "t": "今日は nhấn “riêng hôm nay”.",
    "u": "Nói điều khác thường của hôm nay.",
    "e": "今日は忙しい。— Hôm nay bận."
  },
  "obentouAru": {
    "d": "お<ruby>弁当<rt>べんとう</rt></ruby>があるよ。",
    "r": "おべんとうが あるよ · obentō ga aru yo",
    "v": "mình có cơm hộp rồi.",
    "g": "N + がある = có (vật). お弁当 = cơm hộp mang theo.",
    "t": "ある cho vật, いる cho người/động vật.",
    "u": "Báo mình đã có đồ ăn / đồ dùng sẵn.",
    "e": "お弁当があるよ。— Có cơm hộp rồi đấy."
  },
  "sou": {
    "d": "そう？",
    "r": "sō?",
    "v": "vậy á?",
    "g": "そう + ？ lên giọng = vậy hả, hơi bất ngờ.",
    "t": "そう？ ngắn gọn thay そうですか？",
    "u": "Phản ứng nhẹ khi nghe điều mới.",
    "e": "そう？いいね。— Vậy á? Hay đấy."
  },
  "watashiMoObentou": {
    "d": "<ruby>私<rt>わたし</rt></ruby>もお<ruby>弁当<rt>べんとう</rt></ruby>だよ。",
    "r": "わたしも おべんとうだよ · watashi mo obentō da yo",
    "v": "mình cũng có cơm hộp đấy.",
    "g": "も = cũng; thay は/が khi ý giống người trước.",
    "t": "も là “cũng” — 私も = mình cũng vậy.",
    "u": "Nói mình giống bạn ở điểm nào đó.",
    "e": "私も学生だよ。— Mình cũng là học sinh."
  },
  "jaa": {
    "d": "じゃあ、",
    "r": "jā",
    "v": "vậy thì,",
    "g": "じゃあ nối quyết định sau khi biết tình hình.",
    "t": "じゃあ = “thế thì chốt…”.",
    "u": "Chốt phương án tiếp theo.",
    "e": "じゃあ、帰ろう。— Vậy thì về thôi."
  },
  "kyoushitsuTabeyou": {
    "d": "<ruby>教室<rt>きょうしつ</rt></ruby>で<ruby>食<rt>た</rt></ruby>べよう。",
    "r": "きょうしつで たべよう · kyōshitsu de tabeyō",
    "v": "ăn ở lớp thôi.",
    "g": "場所 + で + 食べよう = ăn tại nơi đó thôi nào.",
    "t": "で chỉ nơi hành động xảy ra.",
    "u": "Chốt địa điểm ăn / học / gặp.",
    "e": "教室で食べよう。— Ăn ở lớp thôi."
  },
  "aObentou": {
    "d": "あ、ユイのお<ruby>弁当<rt>べんとう</rt></ruby>、",
    "r": "あ、ユイの おべんとう · a, Yui no obentō",
    "v": "à, cơm hộp của Yui,",
    "g": "ユイの + N = của Yui; đưa làm chủ đề hỏi tiếp.",
    "t": "あ、 + đồ của bạn = chợt chú ý tới.",
    "u": "Chuyển sự chú ý sang đồ của bạn.",
    "e": "あ、ユイの本、— À, sách của Yui,"
  },
  "oishiiQ": {
    "d": "おいしい？",
    "r": "oishii?",
    "v": "ngon không?",
    "g": "Tính từ い hỏi ngắn: lên giọng cuối câu.",
    "t": "おいしい？ hỏi, おいしい！ khen.",
    "u": "Hỏi món ăn có ngon không.",
    "e": "おいしい？— うん、おいしい。— Ngon không? — Ừ, ngon."
  },
  "naniGaAruNo": {
    "d": "<ruby>何<rt>なに</rt></ruby>があるの？",
    "r": "なにが あるの · nani ga aru no",
    "v": "có gì trong đó vậy?",
    "g": "何 + が + ある = có cái gì; の cuối = hỏi thân mật tò mò.",
    "t": "何があるの？ là câu tò mò kinh điển.",
    "u": "Hỏi trong hộp / túi / phòng có gì.",
    "e": "かばんに何があるの？— Trong cặp có gì vậy?"
  },
  "tamagoToNiku": {
    "d": "<ruby>卵<rt>たまご</rt></ruby>と<ruby>肉<rt>にく</rt></ruby>だよ。",
    "r": "たまごと にくだよ · tamago to niku da yo",
    "v": "trứng với thịt đấy.",
    "g": "N + と + N = N và N (liệt kê đầy đủ).",
    "t": "と nối hai món như dấu “+”.",
    "u": "Liệt kê món ăn / đồ vật.",
    "e": "卵と肉だよ。— Trứng với thịt đấy."
  },
  "oishiiYo": {
    "d": "おいしいよ。",
    "r": "oishii yo",
    "v": "ngon lắm đấy.",
    "g": "おいしい + よ = ngon đấy (báo cho bạn biết).",
    "t": "よ là “đấy nhé” chia sẻ thông tin.",
    "u": "Khen món ăn của mình / giới thiệu món ngon.",
    "e": "この肉、おいしいよ。— Thịt này ngon đấy."
  },
  "iinaa": {
    "d": "いいなあ。",
    "r": "ii nā",
    "v": "thích thật / sướng nhỉ.",
    "g": "いいなあ = ghen tị nhẹ, ngưỡng mộ.",
    "t": "なあ kéo dài là cảm thán mơ màng.",
    "u": "Thấy bạn có đồ ngon / việc hay thì xuýt xoa.",
    "e": "いいなあ、食べたい。— Thích thật, muốn ăn quá."
  },
  "hitotsuTabeteMoIi": {
    "d": "<ruby>一<rt>ひと</rt></ruby>つ<ruby>食<rt>た</rt></ruby>べてもいい？",
    "r": "ひとつ たべても いい · hitotsu tabete mo ii",
    "v": "mình ăn một miếng được không?",
    "g": "V-て + もいい？ = xin phép: làm… được không?",
    "t": "〜てもいい？ là mẫu xin phép số một.",
    "u": "Xin phép ăn / dùng / mượn một chút.",
    "e": "一つ食べてもいい？— Ăn một cái được không?",
    "hot": 1
  },
  "watashiMo": {
    "d": "<ruby>私<rt>わたし</rt></ruby>も",
    "r": "わたしも · watashi mo",
    "v": "mình cũng…",
    "g": "私 + も = mình cũng (giống bạn).",
    "t": "私も là “mình cũng vậy”.",
    "u": "Đòi phần giống bạn / đồng tình.",
    "e": "私も食べたい。— Mình cũng muốn ăn."
  },
  "renNoObentou": {
    "d": "レンのお<ruby>弁当<rt>べんとう</rt></ruby>を",
    "r": "レンの おべんとうを · Ren no obentō o",
    "v": "cơm hộp của Ren (tân ngữ)",
    "g": "レンの + N + を = đồ của Ren làm tân ngữ.",
    "t": "の sở hữu, を tân ngữ.",
    "u": "Nói về đồ của bạn mình muốn dùng.",
    "e": "レンの本を借りた。— Mượn sách của Ren rồi."
  },
  "tabetaiNa": {
    "d": "<ruby>食<rt>た</rt></ruby>べたいな。",
    "r": "たべたいな · tabetai na",
    "v": "muốn ăn quá đi.",
    "g": "食べたい + な = muốn… quá (cảm thán với chính mình).",
    "t": "な cuối câu là tiếng lòng buột miệng.",
    "u": "Buột miệng nói điều mình thèm / muốn.",
    "e": "食べたいな。— Muốn ăn quá."
  },
  "eUnIiyo": {
    "d": "えっ…うん、いいよ。",
    "r": "e… un, ii yo",
    "v": "hả… ừ, được.",
    "g": "えっ… ngập ngừng rồi mới đồng ý.",
    "t": "えっ…うん là “hả… ừ thì được”.",
    "u": "Hơi bất ngờ nhưng vẫn đồng ý.",
    "e": "えっ…うん、いいよ。— Hả… ừ, được."
  },
  "konoNiku": {
    "d": "あ、この<ruby>肉<rt>にく</rt></ruby>、",
    "r": "あ、この にく · a, kono niku",
    "v": "à, thịt này,",
    "g": "この + N = cái này (gần người nói).",
    "t": "この/その/あの = này / đó / kia.",
    "u": "Chỉ món đang ở trước mặt mình.",
    "e": "この肉、おいしい。— Thịt này ngon."
  },
  "sugokuOishii": {
    "d": "すごくおいしい！",
    "r": "sugoku oishii!",
    "v": "ngon cực kỳ!",
    "g": "すごく = cực kỳ, bổ nghĩa tính từ.",
    "t": "すごく là “siêu / cực” đặt trước tính từ.",
    "u": "Khen mạnh món ăn / điều gì đó.",
    "e": "すごくおいしい！— Ngon cực kỳ!"
  },
  "deshoQ": {
    "d": "でしょ？",
    "r": "desho?",
    "v": "thấy chưa?",
    "g": "でしょ？ = đúng như mình nói không?",
    "t": "でしょ？ là câu “thấy chưa”.",
    "u": "Đắc ý khi điều mình nói được chứng minh.",
    "e": "でしょ？おいしいよね。— Thấy chưa? Ngon đúng không."
  },
  "sugokuOishiiYone": {
    "d": "すごくおいしいよね。",
    "r": "sugoku oishii yo ne",
    "v": "ngon lắm đúng không.",
    "g": "よね = đúng không, tìm sự đồng tình.",
    "t": "よね là “nhỉ / đúng không” chia sẻ cảm xúc.",
    "u": "Rủ bạn cùng khen một điều.",
    "e": "おいしいよね。— Ngon nhỉ."
  },
  "aa": {
    "d": "ああ、",
    "r": "ā",
    "v": "haizz / ôi chao,",
    "g": "ああ kéo dài = thở phào mệt mỏi hoặc nhẹ nhõm.",
    "t": "ああ là tiếng thở dài thành lời.",
    "u": "Mệt, nhẹ nhõm sau việc dài.",
    "e": "ああ、疲れた。— Haizz, mệt quá."
  },
  "kyouNoJugyou": {
    "d": "<ruby>今日<rt>きょう</rt></ruby>の<ruby>授業<rt>じゅぎょう</rt></ruby>、",
    "r": "きょうの じゅぎょう · kyō no jugyō",
    "v": "giờ học hôm nay,",
    "g": "今日の + N = N của hôm nay.",
    "t": "の nối thời gian với sự việc.",
    "u": "Nói về buổi học / việc của hôm nay.",
    "e": "今日の授業、難しい。— Giờ học hôm nay khó."
  },
  "yattoOwatta": {
    "d": "やっと<ruby>終<rt>お</rt></ruby>わった。",
    "r": "やっと おわった · yatto owatta",
    "v": "cuối cùng cũng xong.",
    "g": "終わった = đã kết thúc (quá khứ của 終わる).",
    "t": "やっと + 終わった = thở phào xong việc.",
    "u": "Nhẹ nhõm khi việc dài kết thúc.",
    "e": "やっと終わった！— Cuối cùng cũng xong!"
  },
  "yasumitai": {
    "d": "<ruby>休み<rt>やすみ</rt></ruby>たい…。",
    "r": "やすみたい · yasumitai",
    "v": "mình muốn nghỉ…",
    "g": "休む → 休みたい = muốn nghỉ ngơi.",
    "t": "〜たい là muốn; 休みたい là muốn nghỉ.",
    "u": "Nói mình mệt, muốn nghỉ.",
    "e": "休みたい…。— Muốn nghỉ quá…"
  },
  "shukudaiNoKotoWa": {
    "d": "<ruby>宿題<rt>しゅくだい</rt></ruby>のことは",
    "r": "しゅくだいの ことは · shukudai no koto wa",
    "v": "chuyện bài tập thì…",
    "g": "N + のこと = chuyện về N; は làm chủ đề hỏi tiếp.",
    "t": "〜のこと là “chuyện … ấy”.",
    "u": "Hỏi tiếp về một chuyện đã nhắc trước.",
    "e": "宿題のことは言った？— Chuyện bài tập nói chưa?"
  },
  "senseiNiItta": {
    "d": "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>言<rt>い</rt></ruby>った？",
    "r": "せんせいに いった · sensei ni itta",
    "v": "cậu nói với thầy/cô chưa?",
    "g": "人 + に言う = nói với ai; 言った = đã nói.",
    "t": "に chỉ người mình nói tới.",
    "u": "Hỏi bạn đã báo cáo / nói với ai chưa.",
    "e": "先生に言った？— Nói với thầy/cô chưa?"
  },
  "unIttaYo": {
    "d": "うん、<ruby>言<rt>い</rt></ruby>ったよ。",
    "r": "うん、いったよ · un, itta yo",
    "v": "ừ, mình nói rồi.",
    "g": "言った + よ = đã nói rồi đấy.",
    "t": "言ったよ là báo cáo ngắn gọn.",
    "u": "Xác nhận mình đã nói / đã làm.",
    "e": "うん、言ったよ。— Ừ, nói rồi."
  },
  "senseiWaQuote": {
    "d": "<ruby>先生<rt>せんせい</rt></ruby>は",
    "r": "せんせいは · sensei wa",
    "v": "thầy/cô thì (bảo)…",
    "g": "は chủ đề, chuẩn bị trích lời nói của thầy/cô.",
    "t": "先生は「…」と言った là mẫu trích lời.",
    "u": "Kể lại lời ai đó nói.",
    "e": "先生は「明日」と言った。— Thầy/cô bảo “ngày mai”."
  },
  "ashitaTeishutsu": {
    "d": "「<ruby>明日<rt>あした</rt></ruby>、<ruby>提出<rt>ていしゅつ</rt></ruby>してください」",
    "r": "あした、ていしゅつしてください · ashita, teishutsu shite kudasai",
    "v": "“Ngày mai nộp nhé”",
    "g": "提出する = nộp (bài/giấy tờ); 〜てください = xin hãy…",
    "t": "提出 là nộp chính thức, khác 出す đưa ra.",
    "u": "Thầy cô dặn nộp bài / giấy tờ.",
    "e": "明日、提出してください。— Ngày mai nộp nhé."
  },
  "toIttaNo": {
    "d": "と<ruby>言<rt>い</rt></ruby>ったの。",
    "r": "と いったの · to itta no",
    "v": "thầy/cô bảo vậy đấy.",
    "g": "「…」+ と言った = đã nói rằng…; の = kể lại thân mật.",
    "t": "と là dấu ngoặc kép của tiếng Nhật.",
    "u": "Kể lại nguyên văn lời người khác.",
    "e": "「明日」と言ったの。— Bảo là “ngày mai” đấy.",
    "hot": 1
  },
  "yokatta": {
    "d": "よかった！",
    "r": "yokatta!",
    "v": "may quá!",
    "g": "よかった = tốt rồi / may quá (quá khứ của いい).",
    "t": "よかった！ là tiếng thở phào may mắn.",
    "u": "Mừng vì chuyện xấu đã qua.",
    "e": "よかった、間に合った。— May quá, kịp rồi."
  },
  "yoru": {
    "d": "<ruby>夜<rt>よる</rt></ruby>、",
    "r": "よる · yoru",
    "v": "tối nay,",
    "g": "夜 đứng đầu câu chỉ thời gian, không cần に khi nói thân mật.",
    "t": "夜 là tối/đêm.",
    "u": "Hẹn việc làm buổi tối.",
    "e": "夜、勉強しよう。— Tối học nhé."
  },
  "shukudaiShinakya": {
    "d": "<ruby>宿題<rt>しゅくだい</rt></ruby>をしなきゃね。",
    "r": "しゅくだいを しなきゃね · shukudai o shinakya ne",
    "v": "phải làm bài tập đấy nhé.",
    "g": "しなきゃ = しなければ rút gọn: phải làm…",
    "t": "〜なきゃ là “phải…” nói nhanh thân mật.",
    "u": "Nhắc mình / bạn việc bắt buộc phải làm.",
    "e": "宿題をしなきゃ。— Phải làm bài tập thôi.",
    "hot": 1
  },
  "shukudaiMadaMuzukashii": {
    "d": "<ruby>宿題<rt>しゅくだい</rt></ruby>がまだ<ruby>難しい<rt>むずかしい</rt></ruby>…。",
    "r": "しゅくだいが まだ むずかしい · shukudai ga mada muzukashii",
    "v": "bài tập vẫn khó…",
    "g": "まだ = vẫn còn; が nhấn chủ ngữ tính chất.",
    "t": "まだ là “vẫn chưa hết…”.",
    "u": "Than việc vẫn khó / chưa xong.",
    "e": "まだ難しい…。— Vẫn khó quá…"
  },
  "renOshiete": {
    "d": "レン、<ruby>教<rt>おし</rt></ruby>えてください。",
    "r": "レン、おしえてください · Ren, oshiete kudasai",
    "v": "Ren, dạy mình với.",
    "g": "教える → 教えて + ください = xin hãy dạy / chỉ cho.",
    "t": "教えてください dùng cả “dạy” lẫn “cho biết”.",
    "u": "Nhờ bạn dạy bài, chỉ đường, cho biết thông tin.",
    "e": "日本語を教えてください。— Dạy mình tiếng Nhật với.",
    "hot": 1
  },
  "toshokanBenkyouShiyouka": {
    "d": "<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しようか。",
    "r": "としょかんで べんきょうしようか · toshokan de benkyō shiyō ka",
    "v": "học ở thư viện nhé?",
    "g": "勉強しよう + か = học nhé? (đề xuất nhẹ). で = nơi học.",
    "t": "〜しようか là rủ rê mềm hơn 〜しよう.",
    "u": "Đề xuất kế hoạch học / đi cùng nhau.",
    "e": "図書館で勉強しようか。— Học ở thư viện nhé?",
    "hot": 1
  },
  "arigatou2": {
    "d": "ありがとう！",
    "r": "arigatō!",
    "v": "cảm ơn cậu!",
    "g": "ありがとう thân mật với bạn bè.",
    "t": "Cảm ơn bạn: ありがとう！",
    "u": "Cảm ơn khi bạn giúp mình.",
    "e": "ありがとう！助かった。— Cảm ơn! Cứu mình rồi."
  },
  "yojiKaraDeIi": {
    "d": "<ruby>四時<rt>よじ</rt></ruby>からでいい？",
    "r": "よじからで いい · yoji kara de ii",
    "v": "từ 4 giờ được không?",
    "g": "から = từ; 〜でいい？ = …thì được chứ? 四時 đọc よじ.",
    "t": "四 giờ là よじ, ngoại lệ cùng 九時 くじ.",
    "u": "Chốt giờ hẹn với bạn.",
    "e": "四時からでいい？— Từ 4 giờ được không?"
  },
  "yojiRokujiMade": {
    "d": "<ruby>四時<rt>よじ</rt></ruby>から<ruby>六時<rt>ろくじ</rt></ruby>まで",
    "r": "よじから ろくじまで · yoji kara rokuji made",
    "v": "từ 4 giờ đến 6 giờ",
    "g": "から〜まで = từ … đến …",
    "t": "から mở, まで đóng khoảng thời gian.",
    "u": "Nói khung giờ học / làm việc.",
    "e": "四時から六時まで勉強する。— Học từ 4 đến 6 giờ."
  },
  "benkyouShiyou": {
    "d": "<ruby>勉強<rt>べんきょう</rt></ruby>しよう。",
    "r": "べんきょうしよう · benkyō shiyō",
    "v": "học nhé.",
    "g": "勉強する → 勉強しよう = học thôi nào (rủ rê).",
    "t": "〜しよう là “làm thôi nào”.",
    "u": "Rủ bạn học cùng.",
    "e": "一緒に勉強しよう。— Học cùng nhau nhé."
  },
  "sonoAto": {
    "d": "その<ruby>後<rt>あと</rt></ruby>、",
    "r": "そのあと · sono ato",
    "v": "sau đó,",
    "g": "その後 = sau đó, nối trình tự việc.",
    "t": "その後 là “rồi sau đó…”.",
    "u": "Kể trình tự kế hoạch.",
    "e": "その後、帰ろう。— Sau đó về thôi."
  },
  "kaerou": {
    "d": "<ruby>帰<rt>かえ</rt></ruby>ろう。",
    "r": "かえろう · kaerō",
    "v": "về thôi.",
    "g": "帰る → 帰ろう = về thôi nào.",
    "t": "帰ろう là câu chốt tan học / tan làm.",
    "u": "Rủ nhau về nhà.",
    "e": "帰ろう。— Về thôi."
  },
  "toshokanNoMaeDe": {
    "d": "<ruby>図書館<rt>としょかん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で",
    "r": "としょかんの まえで · toshokan no mae de",
    "v": "trước thư viện",
    "g": "N + の前 = phía trước N; で = nơi chờ/gặp.",
    "t": "の前 là “trước mặt” của một nơi.",
    "u": "Hẹn điểm gặp trước một tòa nhà.",
    "e": "図書館の前で待ってるね。— Chờ trước thư viện nhé."
  },
  "matteruNe": {
    "d": "<ruby>待<rt>ま</rt></ruby>ってるね。",
    "r": "まってるね · matteru ne",
    "v": "mình chờ nhé.",
    "g": "待っている → 待ってる rút gọn thân mật: đang chờ.",
    "t": "〜てる là 〜ている nói nhanh.",
    "u": "Báo mình sẽ chờ ở điểm hẹn.",
    "e": "ここで待ってるね。— Mình chờ ở đây nhé.",
    "hot": 1
  },
  "wakatta": {
    "d": "わかった。",
    "r": "wakatta",
    "v": "rồi, hiểu rồi.",
    "g": "わかった = đã hiểu / được rồi (thể thường).",
    "t": "わかった là gật đầu “ok hiểu”.",
    "u": "Xác nhận đã hiểu lời hẹn / chỉ dẫn.",
    "e": "わかった、行くね。— Rồi, mình đi đây."
  },
  "ashitaWa": {
    "d": "<ruby>明日<rt>あした</rt></ruby>は",
    "r": "あしたは · ashita wa",
    "v": "ngày mai thì…",
    "g": "明日 + は = ngày mai (nhấn đối lập hôm nay).",
    "t": "明日は là “mai nhé, khác hôm nay”.",
    "u": "Dặn dò cho ngày mai.",
    "e": "明日は早く来てね。— Mai đến sớm nhé."
  },
  "chikokuShinaideNe": {
    "d": "<ruby>遅刻<rt>ちこく</rt></ruby>しないでね！",
    "r": "ちこくしないでね · chikoku shinaide ne",
    "v": "đừng đi muộn nhé!",
    "g": "V-ないで + ね = đừng làm… nhé (dặn dò thân mật).",
    "t": "〜ないでね là “đừng… nhé” nhẹ nhàng.",
    "u": "Dặn bạn đừng lặp lại lỗi.",
    "e": "遅刻しないでね！— Đừng đi muộn nhé!",
    "hot": 1
  },
  "yuiCall": {
    "d": "ユイ、",
    "r": "Yui",
    "v": "Yui này,",
    "g": "Tên + 、 gọi bạn trước khi hỏi.",
    "t": "Gọi tên trước = “này Yui,”",
    "u": "Gọi bạn để hỏi tiếp chuyện của bạn ấy.",
    "e": "ユイ、言った？— Yui, nói chưa?"
  },
  "koumonNoMaeDe": {
    "d": "<ruby>校門<rt>こうもん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で",
    "r": "こうもんのまえで · kōmon no mae de",
    "v": "ở trước cổng trường",
    "g": "Danh từ + の前 + で: chỉ vị trí diễn ra hành động chờ đợi.",
    "t": "校 (trường) + 門 (cổng) = 校門 (cổng trường).",
    "u": "Hẹn gặp bạn hoặc mô tả vị trí ngoài cổng trường.",
    "e": "校門の前で友達を待ちます。— Tôi đợi bạn trước cổng trường.",
    "hot": 1
  },
  "mattetaYo": {
    "d": "<ruby>待<rt>ま</rt></ruby>ってたよ。",
    "r": "まってたよ · matteta yo",
    "v": "tớ đã đang đợi đấy.",
    "g": "待っていた → 待ってた (rút gọn thân mật ていた → てた).",
    "t": "Bỏ chữ い trong 〜ている/〜ていた khi nói thân mật.",
    "u": "Nói với bạn thân là mình đã đứng đợi sẵn rồi.",
    "e": "ずっと待ってたよ！— Tớ đợi mãi đấy!",
    "hot": 1
  },
  "basuGaOkuretaNode": {
    "d": "バスが<ruby>遅<rt>おく</rt></ruby>れたので、",
    "r": "ばすが おくれたので · basu ga okureta node",
    "v": "vì xe buýt bị trễ nên",
    "g": "Thể thường + ので: nêu nguyên nhân khách quan, giải thích nhẹ nhàng lịch sự.",
    "t": "ので mềm hơn から, hay dùng khi xin lỗi hay trình bày lý do.",
    "u": "Giải thích lý do đến muộn, vắng mặt hoặc nhờ giúp đỡ.",
    "e": "バスが遅れたので、遅刻しました。— Vì xe buýt trễ nên em đến muộn.",
    "hot": 1
  },
  "chikokuShichattaNo": {
    "d": "<ruby>遅刻<rt>ちこく</rt></ruby>しちゃったの。",
    "r": "ちこくしちゃったの · chikoku shichatta no",
    "v": "nên mình trễ mất rồi.",
    "g": "してしまう → しちゃう / しちゃった (rút gọn 'lỡ mất rồi') + の (nữ tính/giải thích).",
    "t": "ちゃった = lỡ làm gì ngoài ý muốn.",
    "u": "Thú nhận chuyện lỡ trễ giờ hoặc lỡ quên đồ.",
    "e": "宿題を忘れちゃったの。— Tớ lỡ quên bài tập mất rồi.",
    "hot": 1
  },
  "getabakoDe": {
    "d": "<ruby>下駄箱<rt>げたばこ</rt></ruby>で",
    "r": "げたばこで · getabako de",
    "v": "ở tủ giày",
    "g": "Nơi hành động + で: diễn tả việc thay giày diễn ra tại khu tủ giày.",
    "t": "下駄 (guốc/giày) + 箱 (hộp/tủ) = tủ giày ở trường Nhật.",
    "u": "Nói về chỗ cởi giày ngoài và đổi dép đi trong trường.",
    "e": "下駄箱に靴を入れます。— Tôi cất giày vào tủ giày."
  },
  "uwabakiHaiteKara": {
    "d": "<ruby>上履<rt>うわば</rt></ruby>きを<ruby>履<rt>は</rt></ruby>いてから、",
    "r": "うわばきを はいてから · uwabaki o haite kara",
    "v": "đi dép trong trường xong rồi",
    "g": "V-て + から: làm xong hẳn việc A rồi mới sang việc B.",
    "t": "履く (đi giày dép) → thể て là 履いて + から.",
    "u": "Diễn tả trình tự bắt buộc trước khi vào lớp ở trường Nhật.",
    "e": "靴を履き替えてから、教室に入ります。— Đổi giày xong rồi mới vào lớp.",
    "hot": 1
  },
  "kyoushitsuNiHairou": {
    "d": "<ruby>教室<rt>きょうしつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ろう。",
    "r": "きょうしつに はいろう · kyōshitsu ni hairō",
    "v": "mình vào phòng học thôi.",
    "g": "Đích đến + に + 入る (thể ý chí 入ろう = chúng mình cùng vào nhé).",
    "t": "Thể ý chí thân mật thay cho 〜ましょう.",
    "u": "Rủ bạn cùng bước vào phòng học, thư viện, nhà ăn.",
    "e": "早く教室に入ろう。— Mau vào lớp học thôi."
  },
  "roukaYaKaidanO": {
    "d": "<ruby>廊下<rt>ろうか</rt></ruby>や<ruby>階段<rt>かいだん</rt></ruby>を",
    "r": "ろうかや かいだんを · rōka ya kaidan o",
    "v": "trên hành lang hay cầu thang",
    "g": "N₁ や N₂ (liệt kê tiêu biểu) + を (nơi di chuyển/đi qua).",
    "t": "Động từ di chuyển (走る・歩く) dùng trợ từ を cho không gian đi qua.",
    "u": "Nói về không gian đi lại trong tòa nhà trường học.",
    "e": "階段を上がります。— Tôi đi lên cầu thang."
  },
  "hashitteWaIkenaiYone": {
    "d": "<ruby>走<rt>はし</rt></ruby>ってはいけないよね。",
    "r": "はしってはいけないよね · hashitte wa ikenai yone",
    "v": "không được chạy đâu đúng không.",
    "g": "V-て + はいけない: cấm đoán không được phép làm (+ よね xác nhận với người nghe).",
    "t": "てはいけない = cấm làm; thân mật rút gọn là ちゃだめ.",
    "u": "Nhắc nhau tuân thủ nội quy trường học, lớp học.",
    "e": "廊下を走ってはいけません。— Không được chạy ở hành lang.",
    "hot": 1
  },
  "aruiteAgarou": {
    "d": "<ruby>歩<rt>ある</rt></ruby>いて<ruby>上<rt>あ</rt></ruby>がろう。",
    "r": "あるいて あがろう · aruite agarō",
    "v": "mình đi bộ lên nhé.",
    "g": "V₁-て + V₂: đi bằng cách đi bộ rồi bước lên cầu thang.",
    "t": "歩く → 歩いて (đi bộ); 上がる → 上がろう (cùng đi lên).",
    "u": "Rủ bạn đi bộ chậm rãi lên tầng lớp học.",
    "e": "階段を歩いて上がります。— Tôi đi bộ lên cầu thang."
  },
  "kyouMadeDattaKedo": {
    "d": "<ruby>今日<rt>きょう</rt></ruby>までだったけど、",
    "r": "きょうまでだったけど · kyō made datta kedo",
    "v": "hạn đến hôm nay đấy nhưng",
    "g": "Danh từ + だった (quá khứ thể thường) + けど (nhưng — nối ý tương phản nhẹ).",
    "t": "けど là 'nhưng' thân mật hay dùng nhất trong giao tiếp.",
    "u": "Nhắc hạn nộp rồi chuyển sang hỏi bạn làm xong chưa.",
    "e": "宿題は今日までだったけど、忘れた。— Bài tập hạn hôm nay nhưng mình quên rồi.",
    "hot": 1
  },
  "kinouOsokuMadeBenkyouNoni": {
    "d": "<ruby>昨日<rt>きのう</rt></ruby><ruby>遅<rt>おそ</rt></ruby>くまで<ruby>勉強<rt>べんきょう</rt></ruby>したのに、",
    "r": "きのう おそくまで べんきょうしたのに · kinō osoku made benkyō shita noni",
    "v": "hôm qua học đến khuya rồi vậy mà",
    "g": "Thể thường + のに: vậy mà / thế mà (trái với mong đợi, mang ý tiếc nuối).",
    "t": "のに khác けど ở chỗ có cảm giác 'uổng công / trái khoáy'.",
    "u": "Than thở khi đã cố gắng nhưng kết quả lại gặp sự cố.",
    "e": "早く起きたのに、遅刻した。— Dậy sớm vậy mà vẫn trễ.",
    "hot": 1
  },
  "kabanNiWasuretaNo": {
    "d": "かばんに<ruby>忘<rt>わす</rt></ruby>れたの！",
    "r": "かばんに わすれたの · kaban ni wasureta no",
    "v": "mình bỏ quên mất trong cặp (ở nhà) rồi!",
    "g": "Nơi để quên + に + 忘れた (quá khứ thể thường) + の (giải thích).",
    "t": "Quên đồ ở đâu thì nơi đó dùng に hoặc へ.",
    "u": "Giải thích lý do chưa mang bài tập hoặc quên đồ.",
    "e": "机にノートを忘れました。— Tôi để quên vở ở bàn học."
  },
  "hontouNiQ": {
    "d": "<ruby>本当<rt>ほんとう</rt></ruby>に？",
    "r": "ほんとうに · hontō ni",
    "v": "thật sao?",
    "g": "本当 + に + ？: hỏi xác nhận lại khi ngạc nhiên.",
    "t": "Nghe tin bất ngờ là bật ngay 本当に？",
    "u": "Phản ứng tự nhiên khi nghe bạn kể sự cố.",
    "e": "本当に？信じられない！— Thật á? Không thể tin nổi!"
  },
  "teishutsuShinakereba": {
    "d": "<ruby>今日<rt>きょう</rt></ruby>はどうしても<ruby>提出<rt>ていしゅつ</rt></ruby>しなければなりませんよ。",
    "r": "きょうは どうしても ていしゅつしなければなりませんよ",
    "v": "hôm nay nhất định phải nộp bài đấy nhé.",
    "g": "V-ない (bỏ い) + ければなりません: bắt buộc phải làm theo quy định.",
    "t": "する → しない → しなければなりません (phải làm).",
    "u": "Nhấn mạnh nghĩa vụ nộp bài tập đúng hạn.",
    "e": "宿題を提出しなければなりません。— Phải nộp bài tập về nhà.",
    "hot": 1
  },
  "okoraretakunaiKara": {
    "d": "<ruby>怒<rt>おこ</rt></ruby>られたくないから、",
    "r": "おこられたくないから · okoraretakunai kara",
    "v": "vì mình không muốn bị mắng nên",
    "g": "V-ます (bỏ ます) + たくない (không muốn) + から (vì lý do chủ quan).",
    "t": "たい (muốn) ↔ たくない (không muốn); 怒られる = bị mắng.",
    "u": "Nêu điều mình không mong muốn và lý do lo lắng.",
    "e": "遅刻したくないから、早く出ます。— Vì không muốn đi muộn nên tôi đi sớm.",
    "hot": 1
  },
  "sugokuShinpai": {
    "d": "すごく<ruby>心配<rt>しんぱい</rt></ruby>…。",
    "r": "すごく しんぱい · sugoku shinpai",
    "v": "lo quá đi…",
    "g": "すごく (rất / cực kỳ) + Tính từ な (心配).",
    "t": "すごく trong văn nói thay cho とても.",
    "u": "Bày tỏ cảm xúc lo lắng trước khi gặp thầy cô.",
    "e": "試験がすごく心配です。— Tôi lo kỳ thi quá."
  },
  "shokuinshitsuDeSenseiNi": {
    "d": "<ruby>職員室<rt>しょくいんしつ</rt></ruby>で<ruby>先生<rt>せんせい</rt></ruby>に",
    "r": "しょくいんしつで せんせいに · shokuinshitsu de sensei ni",
    "v": "với thầy/cô ở phòng giáo viên",
    "g": "Địa điểm + で (nơi trao đổi) + Người + に (đối tượng hỏi ý kiến).",
    "t": "職員室 = phòng giáo viên — nơi học sinh vào nộp bài & hỏi bài.",
    "u": "Chỉ địa điểm gặp giáo viên sau giờ học.",
    "e": "職員室で先生に質問します。— Em hỏi thầy cô ở phòng giáo viên."
  },
  "soudanHouToOmouYo": {
    "d": "<ruby>相談<rt>そうだん</rt></ruby>したほうがいいと<ruby>思<rt>おも</rt></ruby>うよ。",
    "r": "そうだんしたほうがいいと おもうよ",
    "v": "tớ nghĩ cậu nên trao đổi (với cô) đấy.",
    "g": "V-た + ほうがいい (nên làm) + と思う (tôi nghĩ là).",
    "t": "Kết hợp lời khuyên + ý kiến cá nhân giúp câu nói mềm mại hơn.",
    "u": "Khuyên bạn nên chủ động xin ý kiến thầy cô.",
    "e": "早く先生に相談したほうがいいと思う。— Mình nghĩ nên trao đổi sớm với cô.",
    "hot": 1
  },
  "jibunNoPenMitsukerarenaiKara": {
    "d": "<ruby>自分<rt>じぶん</rt></ruby>のペンが<ruby>見<rt>み</rt></ruby>つけられないから。",
    "r": "じぶんの ぺんが みつけられないから",
    "v": "vì mình không tìm thấy bút của mình.",
    "g": "見つける (tìm thấy) → 見つけられない (không tìm được) + から (vì).",
    "t": "から đứng cuối câu nêu lý do vừa nhờ ở vế trước.",
    "u": "Giải thích lý do khi mượn đồ bạn trong lớp.",
    "e": "辞書がないから、貸してください。— Vì không có từ điển nên cho tớ mượn nhé.",
    "hot": 1
  },
  "jugyouHajimaruMaeNi": {
    "d": "<ruby>授業<rt>じゅぎょう</rt></ruby>が<ruby>始<rt>はじ</rt></ruby>まる<ruby>前<rt>まえ</rt></ruby>に、",
    "r": "じゅぎょうが はじまるまえに · jugyō ga hajimaru mae ni",
    "v": "trước khi tiết học bắt đầu,",
    "g": "V-る + 前に: trước khi hành động diễn ra (luôn dùng V-る kể cả ở quá khứ).",
    "t": "Nhớ cặp đối lập: 前に (trước khi) ↔ 後で (sau khi).",
    "u": "Nhắc việc cần làm trước lúc vào tiết.",
    "e": "教室に入る前に、靴を履き替えます。— Trước khi vào lớp thì đổi giày.",
    "hot": 1
  },
  "keijibanMiteOitaHou": {
    "d": "<ruby>掲示板<rt>けいじばん</rt></ruby>を<ruby>見<rt>み</rt></ruby>ておいたほうがいいよ。",
    "r": "けいじばんを みておいたほうがいいよ",
    "v": "cậu nên xem qua bảng thông báo sẵn đi.",
    "g": "V-ておく (làm sẵn trước) → V-ておいたほうがいい (nên làm sẵn thì hơn).",
    "t": "掲示板 = bảng thông báo dán lịch học, phòng thi ở hành lang.",
    "u": "Khuyên bạn kiểm tra thông báo trường lớp.",
    "e": "掲示板を確認しておいたほうがいいよ。— Nên xem trước bảng thông báo đấy.",
    "hot": 1
  },
  "naniKaKaiteAruNo": {
    "d": "<ruby>何<rt>なに</rt></ruby>か<ruby>書<rt>か</rt></ruby>いてあるの？",
    "r": "なにか かいてあるの · nani ka kaite aru no",
    "v": "trên đó có viết gì vậy?",
    "g": "何か (cái gì đó) + V-てある (trạng thái được viết sẵn).",
    "t": "書いてある = được ai đó viết sẵn trên bảng/giấy.",
    "u": "Hỏi xem trên bảng thông báo có tin gì mới không.",
    "e": "黒板に予定が書いてあります。— Trên bảng có ghi sẵn lịch trình."
  },
  "chottoMiNiIkitaiNa": {
    "d": "ちょっと<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きたいな。",
    "r": "ちょっと みに いきたいな · chotto mi ni ikitai na",
    "v": "mình muốn đi xem thử một chút.",
    "g": "V-ます bỏ ます + に行く (đi để làm gì) + たいな (muốn làm quá).",
    "t": "見に行く = đi xem; 聞きに行く = đi hỏi.",
    "u": "Nói mong muốn đi xem bảng thông báo hoặc tìm hiểu.",
    "e": "図書館へ本を借りに行きたいです。— Tôi muốn đi thư viện mượn sách.",
    "hot": 1
  },
  "toshokanPasokonShiraberuKoto": {
    "d": "<ruby>図書館<rt>としょかん</rt></ruby>でパソコンを<ruby>使<rt>つか</rt></ruby>って<ruby>調<rt>しら</rt></ruby>べることができるって",
    "r": "としょかんで ぱそこんをつかって しらべることができるって",
    "v": "nghe bảo có thể dùng máy tính ở thư viện để tra cứu đấy",
    "g": "V-る + ことができる: có thể làm việc gì đó (+ って tường thuật thân mật).",
    "t": "ことができる = có thể / được phép làm.",
    "u": "Nói về khả năng hoặc tiện ích được phép dùng ở thư viện.",
    "e": "図書館で辞書を使うことができます。— Có thể dùng từ điển ở thư viện.",
    "hot": 1
  },
  "kaiteAttaYo": {
    "d": "<ruby>書<rt>か</rt></ruby>いてあったよ。",
    "r": "かいてあったよ · kaite atta yo",
    "v": "nó ghi sẵn thế đấy.",
    "g": "V-てあった: đã được viết sẵn từ trước (chứng kiến trên bảng).",
    "t": "書いてある (hiện tại thấy ghi) → 書いてあった (hồi nãy thấy ghi).",
    "u": "Kể lại nội dung mình vừa đọc trên bảng thông báo.",
    "e": "掲示板に休みと書いてあったよ。— Trên bảng có ghi là được nghỉ đấy."
  },
  "souNanda": {
    "d": "そうなんだ！",
    "r": "sō nan da",
    "v": "ra là thế à!",
    "g": "そうなんだ: phản ứng thân mật khi vừa hiểu ra thông tin mới.",
    "t": "Lịch sự: そうなんですか. Thân mật: そうなんだ.",
    "u": "Đáp lại lời giải thích của bạn bè.",
    "e": "へえ、そうなんだ！— Ồ, ra thế à!"
  },
  "honSagasitariMemoTottari": {
    "d": "<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>本<rt>ほん</rt></ruby>を<ruby>探<rt>さが</rt></ruby>したり、メモを<ruby>取<rt>と</rt></ruby>ったりしよう。",
    "r": "としょかんで ほんを さがしたり、めもを とったりしよう",
    "v": "tụi mình lúc tìm sách ở thư viện, lúc ghi chú lại nhé.",
    "g": "V₁-たり、V₂-たり する/しよう: liệt kê các hành động tiêu biểu xen kẽ nhau.",
    "t": "Đổi từ thể た + り (探した→探したり, 取った→取ったり).",
    "u": "Rủ bạn làm chuỗi hoạt động ôn tập/tra cứu ở thư viện.",
    "e": "週末は本を読んだり、復習したりします。— Cuối tuần lúc đọc sách lúc ôn bài.",
    "hot": 1
  },
  "senseiSetsumeiKikinagara": {
    "d": "<ruby>先生<rt>せんせい</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きながら、",
    "r": "せんせいの せつめいを ききながら · sensei no setsumei o kikinagara",
    "v": "vừa nghe cô giảng giải vừa",
    "g": "V-ます (bỏ ます) + ながら: một người làm 2 việc cùng một lúc.",
    "t": "聞きます → 聞きながら (vừa nghe vừa...).",
    "u": "Mô tả thói quen học tập hoặc sinh hoạt làm song song.",
    "e": "音楽を聞きながら勉強します。— Tôi vừa nghe nhạc vừa học.",
    "hot": 1
  },
  "nootoNiKakuToWakariyasui": {
    "d": "ノートに<ruby>書<rt>か</rt></ruby>くとわかりやすいよ。",
    "r": "のーとに かくと わかりやすいよ",
    "v": "ghi vào vở thì dễ hiểu lắm đấy.",
    "g": "V-る + と (hễ làm X thì kết quả Y) + わかりやすい (dễ hiểu).",
    "t": "わかりやすい = dễ hiểu ↔ わかりにくい = khó hiểu.",
    "u": "Chia sẻ mẹo học tập hiệu quả với bạn.",
    "e": "例を書くとわかりやすいです。— Viết ví dụ ra thì dễ hiểu."
  },
  "shokudouDeKareeTabetai": {
    "d": "<ruby>食堂<rt>しょくどう</rt></ruby>でカレーを<ruby>食<rt>た</rt></ruby>べたいな。",
    "r": "しょくどうで かれーを たべたいな",
    "v": "muốn ăn cà-ri ở nhà ăn quá.",
    "g": "Địa điểm + で + Món + を + V-たいな (mong muốn ăn uống).",
    "t": "食堂 = nhà ăn trường học / căng-tin.",
    "u": "Rủ bạn đi ăn trưa ở nhà ăn trường.",
    "e": "昼休みに食堂でカレーを食べます。— Giờ nghỉ trưa ăn cà-ri ở nhà ăn.",
    "hot": 1
  },
  "renIsshoShokudou": {
    "d": "レン、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>食堂<rt>しょくどう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>かない？",
    "r": "れん、いっしょに しょくどうへ いかない",
    "v": "Ren, cùng xuống nhà ăn không?",
    "g": "一緒に + Nơi + へ + V-ない？: rủ bạn thân đi đâu cùng (thân mật của 〜ませんか).",
    "t": "Thân mật của 行きませんか là 行かない？ (lên giọng).",
    "u": "Rủ bạn cùng đi ăn trưa, đi thư viện, đi về.",
    "e": "一緒に帰りませんか / 帰らない？— Cùng về không?"
  },
  "komuMaeNiNarabou": {
    "d": "<ruby>混<rt>こ</rt></ruby>む<ruby>前<rt>まえ</rt></ruby>に<ruby>並<rt>なら</rt></ruby>ぼう。",
    "r": "こむまえに ならぼう · komu mae ni narabō",
    "v": "xếp hàng trước khi đông đi.",
    "g": "V-る + 前に (trước khi) + 並ぼう (cùng xếp hàng nhé).",
    "t": "混む (đông đúc) → 混む前に (trước lúc đông người).",
    "u": "Giục bạn đi sớm xếp hàng ở nhà ăn hoặc cổng trường.",
    "e": "食堂が混む前に並びましょう。— Xếp hàng trước khi nhà ăn đông nhé.",
    "hot": 1
  },
  "moshiSekiGaAiteitara": {
    "d": "もし<ruby>席<rt>せき</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いていたら、",
    "r": "もし せきが あいていたら · moshi seki ga aiteitara",
    "v": "nếu mà chỗ ngồi còn trống thì",
    "g": "もし 〜 V-たら: điều kiện giả định ('nếu ... thì ...').",
    "t": "空いている (đang trống) → 空いていたら (nếu đang trống).",
    "u": "Nêu điều kiện khi tìm bàn ở nhà ăn hoặc thư viện.",
    "e": "時間があったら、図書館へ行こう。— Nếu có thời gian thì ra thư viện nhé.",
    "hot": 1
  },
  "madoNoChikakuNiSuwarou": {
    "d": "<ruby>窓<rt>まど</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くに<ruby>座<rt>すわ</rt></ruby>ろうよ。",
    "r": "まどの ちかくに すわろうよ · mado no chikaku ni suwarō yo",
    "v": "ngồi gần cửa sổ nhé.",
    "g": "Vị trí + に + 座ろうよ (rủ cùng ngồi vào chỗ đó).",
    "t": "座る (ngồi) đi với trợ từ に chỉ vị trí ngồi xuống.",
    "u": "Chọn chỗ ngồi trong lớp, nhà ăn hay thư viện.",
    "e": "静かな席に座りましょう。— Mình ngồi chỗ yên tĩnh nhé."
  },
  "tabeowatteKara": {
    "d": "<ruby>食<rt>た</rt></ruby>べ<ruby>終<rt>お</rt></ruby>わってから、",
    "r": "たべおわってから · tabeowatte kara",
    "v": "ăn xong rồi thì",
    "g": "V-て + から: sau khi làm xong việc A mới làm việc B.",
    "t": "食べ終わる (ăn xong) → 食べ終わってから.",
    "u": "Nhắc việc cần làm tiếp ngay sau bữa ăn.",
    "e": "食べ終わってから片付けます。— Ăn xong rồi dọn dẹp.",
    "hot": 1
  },
  "osaraKatazukeyouNe": {
    "d": "お<ruby>皿<rt>さら</rt></ruby>を<ruby>片付<rt>かたづ</rt></ruby>けようね。",
    "r": "おさらを かたづけようね · osara o katazukeyō ne",
    "v": "tụi mình dọn đĩa gọn gàng nhé.",
    "g": "Vật + を + 片付ける (dọn dẹp) ở thể ý chí 片付けようね.",
    "t": "Ở nhà ăn Nhật tự bưng khay và tự dọn đĩa sau khi ăn xong.",
    "u": "Rủ bạn cùng trả khay bát đĩa ở nhà ăn trường.",
    "e": "机の上を片付けましょう。— Hãy dọn gọn mặt bàn nhé."
  },
  "areYuiKaoiroWarui": {
    "d": "あれ、ユイ、<ruby>少<rt>すこ</rt></ruby>し<ruby>顔色<rt>かおいろ</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いよ。",
    "r": "あれ、ゆい、すこし かおいろが わるいよ",
    "v": "ơ, Yui, sắc mặt cậu hơi kém đấy.",
    "g": "顔色が悪い: sắc mặt nhợt nhạt / trông không khỏe.",
    "t": "顔 (khuôn mặt) + 色 (màu sắc) = sắc mặt.",
    "u": "Hỏi thăm khi thấy bạn mệt hoặc có vẻ ốm.",
    "e": "顔色が悪いですね。大丈夫ですか。— Trông sắc mặt không tốt nhỉ. Ổn không?"
  },
  "chottoAtamaGaItaiKedo": {
    "d": "ちょっと<ruby>頭<rt>あたま</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>いけど、",
    "r": "ちょっと あたまが いたいけど · chotto atama ga itai kedo",
    "v": "mình hơi đau đầu một chút nhưng",
    "g": "Bộ phận + が + 痛い (đau) + けど (nhưng).",
    "t": "頭が痛い (đau đầu), 喉が痛い (đau họng).",
    "u": "Nói nhẹ triệu chứng của bản thân trước khi trấn an bạn.",
    "e": "少し疲れたけど、大丈夫です。— Hơi mệt chút nhưng không sao.",
    "hot": 1
  },
  "hirugohanTabetara": {
    "d": "<ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたら",
    "r": "ひるごはんを たべたら · hirugohan o tabetara",
    "v": "nếu ăn cơm trưa xong thì",
    "g": "V-た + ら: khi / nếu làm xong việc đó thì...",
    "t": "食べた (đã ăn) + ら = ăn xong thì / nếu ăn.",
    "u": "Dự đoán tình trạng sau khi ăn hoặc nghỉ.",
    "e": "薬を飲んだら良くなりますよ。— Uống thuốc xong sẽ đỡ thôi.",
    "hot": 1
  },
  "genkiNiNaruToOmou": {
    "d": "<ruby>元気<rt>げんき</rt></ruby>になると<ruby>思<rt>おも</rt></ruby>う。",
    "r": "げんきになると おもう · genki ni naru to omou",
    "v": "mình nghĩ sẽ khỏe lại thôi.",
    "g": "なA + になる (trở nên) + と思う (tôi nghĩ rằng).",
    "t": "元気になる = khỏe lại, hồi phục tinh thần.",
    "u": "Nêu dự đoán lạc quan của bản thân.",
    "e": "明日は晴れると思います。— Tôi nghĩ mai trời sẽ nắng.",
    "hot": 1
  },
  "muriShinaide": {
    "d": "<ruby>無理<rt>むり</rt></ruby>しないで。",
    "r": "むりしないで · muri shinaide",
    "v": "đừng cố quá sức nhé.",
    "g": "V-ないで: đừng làm (rút gọn thân mật của 〜ないでください).",
    "t": "無理 (quá sức) + しないで = đừng cố quá.",
    "u": "Khuyên bạn khi thấy bạn mệt hoặc bị ốm.",
    "e": "あまり無理しないでくださいね。— Đừng cố quá sức nhé."
  },
  "gogoMoItakattara": {
    "d": "<ruby>午後<rt>ごご</rt></ruby>も<ruby>痛<rt>いた</rt></ruby>かったら、",
    "r": "ごごも いたかったら · gogo mo itakattara",
    "v": "nếu buổi chiều vẫn còn đau thì",
    "g": "いA (bỏ い) + かったら: tính từ chia điều kiện 'nếu...'.",
    "t": "痛い → 痛かった → 痛かったら (nếu đau).",
    "u": "Đưa ra điều kiện giả định với tính từ.",
    "e": "難しかったら、先生に聞きましょう。— Nếu khó thì hỏi cô nhé.",
    "hot": 1
  },
  "hokenshitsuYasundemoIi": {
    "d": "<ruby>保健室<rt>ほけんしつ</rt></ruby>で<ruby>休<rt>やす</rt></ruby>んでもいいんだよ。",
    "r": "ほけんしつで やすんでもいいんだよ",
    "v": "cậu xuống phòng y tế nghỉ cũng được đấy.",
    "g": "V-て + もいい (cũng được phép) + んだよ (nhắc nhở ân cần).",
    "t": "保健室 = phòng y tế của trường.",
    "u": "Nhắc bạn được quyền nghỉ ngơi khi không khỏe.",
    "e": "保健室に行ってもいいですか。— Em xuống phòng y tế được không ạ?",
    "hot": 1
  },
  "yasashikuteTasukaruYo": {
    "d": "<ruby>優<rt>やさ</rt></ruby>しくて<ruby>助<rt>たす</rt></ruby>かるよ。",
    "r": "やさしくて たすかるよ · yasashikute tasukaru yo",
    "v": "cậu tốt bụng quá, đỡ cho mình nhiều lắm.",
    "g": "いA (bỏ い) + くて (nối nguyên nhân nhẹ) + 助かる (được giúp đỡ, nhẹ cả người).",
    "t": "助かるよ = 'may quá / đỡ cho mình quá'.",
    "u": "Cảm ơn bạn bè đã quan tâm hoặc giúp đỡ mình.",
    "e": "手伝ってくれて助かるよ！— Cậu giúp tớ đỡ quá đi!"
  },
  "shokuinshitsuNoSenseiNiItta": {
    "d": "<ruby>職員室<rt>しょくいんしつ</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>に<ruby>言<rt>い</rt></ruby>った？",
    "r": "しょくいんしつの せんせいに いった",
    "v": "cậu nói với cô ở phòng giáo viên chưa?",
    "g": "N₁ の N₂ (cô ở phòng giáo viên) + に + 言った？ (hỏi đã nói chưa).",
    "t": "言った？ lên giọng cuối câu là câu hỏi thân mật.",
    "u": "Hỏi bạn xem đã báo cáo / trao đổi với thầy cô chưa.",
    "e": "先生に質問した？— Cậu hỏi cô chưa?"
  },
  "toIimashita": {
    "d": "と<ruby>言<rt>い</rt></ruby>いました。",
    "r": "といいました · to iimashita",
    "v": "(cô) đã nói như vậy đấy.",
    "g": "「Lời nói」 / Thể thường + と言いました: tường thuật lại lời ai đó đã nói.",
    "t": "と đóng khung phần lời trích dẫn trước 言う.",
    "u": "Kể lại dặn dò của thầy cô, nhân viên hay bạn bè.",
    "e": "先生は「明日テストをします」と言いました。— Cô bảo 'Mai sẽ kiểm tra'.",
    "hot": 1
  },
  "ieKaetteKara": {
    "d": "<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ってから、",
    "r": "いえへ かえってから · ie e kaette kara",
    "v": "về đến nhà xong rồi thì",
    "g": "V-て + から: làm xong hành động về nhà rồi mới làm bài tập.",
    "t": "帰る → 帰って + から = về nhà rồi mới...",
    "u": "Nêu trình tự thời gian sau khi tan học về nhà.",
    "e": "手を洗ってからご飯を食べます。— Rửa tay xong rồi mới ăn cơm.",
    "hot": 1
  },
  "suguShukudaiShinakya": {
    "d": "すぐ<ruby>宿題<rt>しゅくだい</rt></ruby>をしなきゃね。",
    "r": "すぐ しゅくだいを しなきゃね · sugu shukudai o shinakya ne",
    "v": "phải làm bài tập ngay đấy nhé.",
    "g": "しなきゃ = しなければならない rút gọn ('phải làm thôi').",
    "t": "〜なきゃ là dạng nói nhanh hay gặp nhất thay cho 〜なければなりません.",
    "u": "Tự nhắc mình hoặc nhắc bạn phải làm việc cần thiết.",
    "e": "早く帰らなきゃ！— Phải về nhanh thôi!",
    "hot": 1
  },
  "houkagoKouteiNi": {
    "d": "<ruby>放課後<rt>ほうかご</rt></ruby>に<ruby>校庭<rt>こうてい</rt></ruby>に",
    "r": "ほうかごに こうていに · hōkago ni kōtei ni",
    "v": "sau giờ học, ở sân trường",
    "g": "Thời gian + に + Địa điểm + に (nơi tập hợp).",
    "t": "放課後 = sau giờ tan học; 校庭 = sân trường.",
    "u": "Báo thời gian và địa điểm tập trung ở trường.",
    "e": "放課後に校庭で遊びます。— Sau giờ học chơi ở sân trường."
  },
  "atsumaranakerebaNaranai": {
    "d": "<ruby>集<rt>あつ</rt></ruby>まらなければならないんだよ。",
    "r": "あつまらなければならないんだよ",
    "v": "tớ bắt buộc phải tập trung đấy.",
    "g": "集まる → 集まらない → 集まらなければならない (bắt buộc phải tập trung).",
    "t": "V-ない bỏ い + ければならない = bắt buộc phải làm.",
    "u": "Giải thích lý do không thể đi ngay vì có lịch bắt buộc.",
    "e": "九時に集まらなければなりません。— Phải tập trung lúc 9 giờ.",
    "hot": 1
  },
  "undoujouHashiruBukatsu": {
    "d": "あ、<ruby>運動場<rt>うんどうじょう</rt></ruby>で<ruby>走<rt>はし</rt></ruby>る<ruby>部活<rt>ぶかつ</rt></ruby>だったね。",
    "r": "あ、うんどうじょうで はしる ぶかつだったね",
    "v": "à, là câu lạc bộ chạy ở sân vận động nhỉ.",
    "g": "Động từ thể thường (走る) bổ nghĩa trực tiếp cho danh từ (部活).",
    "t": "運動場 = sân vận động / sân thể dục của trường.",
    "u": "Nhớ ra lịch sinh hoạt câu lạc bộ của bạn.",
    "e": "放課後は運動場で練習します。— Sau giờ học tập ở sân vận động."
  },
  "owattaraToshokanBenkyou": {
    "d": "<ruby>終<rt>お</rt></ruby>わったら<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しようか。",
    "r": "おわったら としょかんで べんきょうしようか",
    "v": "xong rồi thì tụi mình học ở thư viện nhé?",
    "g": "終わったら (khi xong rồi thì) + 勉強しようか (cùng học nhé?).",
    "t": "V-たら dùng tự nhiên để rủ hẹn sau khi xong một việc.",
    "u": "Hẹn bạn giờ học nhóm sau hoạt động câu lạc bộ.",
    "e": "仕事が終わったら帰りましょう。— Làm xong thì cùng về nhé.",
    "hot": 1
  },
  "yojiKaraNaraIkeruToOmou": {
    "d": "<ruby>四時<rt>よじ</rt></ruby>からなら<ruby>行<rt>い</rt></ruby>けると<ruby>思<rt>おも</rt></ruby>う。",
    "r": "よじからなら いけると おもう · yoji kara nara ikeru to omou",
    "v": "nếu từ 4 giờ thì mình nghĩ đi được.",
    "g": "〜なら (nếu là mốc đó) + 行ける (có thể đi) + と思う (mình nghĩ là).",
    "t": "4 giờ đọc là よじ (không phải よんじ).",
    "u": "Xác nhận giờ hẹn phù hợp với lịch của mình.",
    "e": "明日なら大丈夫だと思います。— Nếu ngày mai thì tôi nghĩ ổn đấy.",
    "hot": 1
  },
  "sonoAtoDeKoumonKaerou": {
    "d": "その<ruby>後<rt>あと</rt></ruby>で、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>校門<rt>こうもん</rt></ruby>から<ruby>帰<rt>かえ</rt></ruby>ろう。",
    "r": "そのあとで、いっしょに こうもんから かえろう",
    "v": "sau đó cùng ra cổng trường về nhé.",
    "g": "その後で (sau đó) + 校門から (đi qua/từ cổng trường) + 帰ろう (cùng về).",
    "t": "後で dùng nối các bước trong lịch trình buổi chiều.",
    "u": "Chốt lịch học xong rồi cùng đi về.",
    "e": "授業の後で、友達と帰ります。— Sau giờ học tôi về cùng bạn.",
    "hot": 1
  },
  "soudane": {
    "d": "そうだね。",
    "r": "sō da ne",
    "v": "đúng thế nhỉ.",
    "g": "Đồng tình nhẹ nhàng với bạn.",
    "t": "ね tạo cảm giác cùng đồng ý.",
    "u": "Đáp trước khi chuyển ý.",
    "e": "そうだね、そうしよう。— Ừ nhỉ, làm vậy đi."
  },
  "dayone": {
    "d": "だよね。",
    "r": "da yo ne",
    "v": "đúng là vậy mà.",
    "g": "Thừa nhận điều bạn vừa nhắc là đúng.",
    "t": "Thân mật của そうですね.",
    "u": "Đồng tình với lời khuyên của bạn.",
    "e": "だよね、早く出さなきゃ。— Đúng rồi, phải nộp sớm thôi."
  }
};

export const LESSON1_LINE_CHUNKS: Lesson1ChunkRef[][] = [
  [
    "a",
    "mou",
    "kuji5",
    "okurechatta"
  ],
  [
    "aYui",
    "ohayou",
    "koumonNoMaeDe",
    "mattetaYo",
    "chikoku"
  ],
  [
    "renOhayou",
    "basuGaOkuretaNode",
    "chikokuShichattaNo"
  ],
  [
    "souka",
    "getabakoDe",
    "uwabakiHaiteKara",
    "kyoushitsuNiHairou"
  ],
  [
    [
      "un",
      "うん！"
    ],
    [
      "a",
      "あ、"
    ],
    "roukaYaKaidanO",
    "hashitteWaIkenaiYone",
    "aruiteAgarou"
  ],
  [
    "soudane",
    [
      "a",
      "あ、"
    ],
    "shukudai",
    "kyouMadeDattaKedo",
    "yuiYatta"
  ],
  [
    "etto",
    "kinouOsokuMadeBenkyouNoni",
    "kabanNiWasuretaNo"
  ],
  [
    "hontouNiQ",
    "teishutsuShinakereba"
  ],
  [
    "dayone",
    "okoraretakunaiKara",
    "sugokuShinpai"
  ],
  [
    [
      "daijoubu",
      "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。"
    ],
    "jugyouNoAtoDe",
    "shokuinshitsuDeSenseiNi",
    "soudanHouToOmouYo"
  ],
  [
    "anoRen",
    "penKashite",
    "jibunNoPenMitsukerarenaiKara"
  ],
  [
    "iiyo",
    "douzo",
    "konoPenDemoIi"
  ],
  [
    "un",
    "arigatou"
  ],
  [
    "jugyouHajimaruMaeNi",
    "keijibanMiteOitaHou"
  ],
  [
    "eSoudesuka",
    "naniKaKaiteAruNo",
    "chottoMiNiIkitaiNa"
  ],
  [
    [
      "un",
      "うん。"
    ],
    "toshokanPasokonShiraberuKoto",
    "kaiteAttaYo"
  ],
  [
    "souNanda",
    "jaa",
    "honSagasitariMemoTottari"
  ],
  [
    "iine",
    "senseiSetsumeiKikinagara",
    "nootoNiKakuToWakariyasui"
  ],
  [
    "ehehe",
    "sumimasen",
    "mouIchidoItte",
    "yukkuriHanashite",
    "nootoKakitai"
  ],
  [
    "iiyo",
    "yukkuriIuNe",
    "toshokanKarimasu2"
  ],
  [
    "yatto",
    "hiruyasumi",
    "shokudouDeKareeTabetai"
  ],
  [
    "renIsshoShokudou",
    "komuMaeNiNarabou"
  ],
  [
    "iine",
    "moshiSekiGaAiteitara",
    "madoNoChikakuNiSuwarou"
  ],
  [
    [
      "un",
      "うん！"
    ],
    "tabeowatteKara",
    "osaraKatazukeyouNe"
  ],
  [
    "areYuiKaoiroWarui",
    "daijoubu"
  ],
  [
    "chottoAtamaGaItaiKedo",
    "hirugohanTabetara",
    "genkiNiNaruToOmou"
  ],
  [
    "iinaa",
    "hitotsuTabeteMoIi"
  ],
  [
    "iiyo",
    "jaa",
    "watashiMo",
    "renNoObentou",
    "tabetaiNa"
  ],
  [
    "muriShinaide",
    "gogoMoItakattara",
    "hokenshitsuYasundemoIi"
  ],
  [
    "arigatou",
    "yasashikuteTasukaruYo"
  ],
  [
    "aa",
    "kyouNoJugyou",
    "yattoOwatta",
    "yasumitai"
  ],
  [
    "yuiCall",
    "shukudaiNoKotoWa",
    "shokuinshitsuNoSenseiNiItta"
  ],
  [
    "unIttaYo",
    "senseiWaQuote",
    "ashitaTeishutsu",
    "toIimashita"
  ],
  [
    "yokatta",
    "jaa",
    "ieKaetteKara",
    "suguShukudaiShinakya"
  ],
  [
    [
      "un",
      "うん。"
    ],
    "demo",
    "houkagoKouteiNi",
    "atsumaranakerebaNaranai"
  ],
  [
    "undoujouHashiruBukatsu",
    "owattaraToshokanBenkyou"
  ],
  [
    "sou",
    "arigatou2",
    "yojiKaraNaraIkeruToOmou"
  ],
  [
    [
      "un",
      "うん、"
    ],
    "yojiRokujiMade",
    "benkyouShiyou",
    "sonoAtoDeKoumonKaerou"
  ],
  [
    "jaa",
    "toshokanNoMaeDe",
    "matteruNe"
  ],
  [
    "wakatta",
    "yuiCall",
    "ashitaWa",
    "chikokuShinaideNe"
  ]
];

export const AUTO_VOCAB_DICT: Record<string, string> = {
  "コンビニ": "cửa hàng tiện lợi",
  "レジ": "quầy thu ngân",
  "袋": "túi đựng đồ",
  "弁当": "cơm hộp",
  "おにぎり": "cơm nắm",
  "パン": "bánh mì",
  "飲み物": "Đồ uống / Đồ uống, thức uống",
  "水": "nước",
  "お茶": "trà",
  "コーヒー": "cà phê",
  "牛乳": "sữa",
  "卵": "trứng",
  "肉": "Thịt (nói chung) / Thịt",
  "魚": "Cá",
  "野菜": "Rau củ",
  "果物": "Hoa quả, trái cây",
  "菓子": "bánh kẹo",
  "電池": "pin",
  "傘": "ô / dù",
  "切手": "Con tem",
  "封筒": "phong bì",
  "コピー機": "máy photocopy / in ấn",
  "トイレ": "Nhà vệ sinh (toa-lét)",
  "入口": "lối vào",
  "出口": "lối ra",
  "値段": "giá tiền",
  "税込": "đã bao gồm thuế",
  "割引": "giảm giá (theo phần)",
  "ポイント": "điểm tích lũy (thẻ điểm)",
  "現金": "tiền mặt",
  "カード": "thẻ (thẻ ngân hàng / thẻ thanh toán)",
  "レシート": "hóa đơn / biên lai mua hàng",
  "お釣り": "tiền thừa / tiền thối lại",
  "温め": "sự hâm nóng",
  "箸": "đũa",
  "スプーン": "Cái thìa, cái muỗng",
  "ストロー": "ống hút",
  "氷": "đá lạnh",
  "冷蔵庫": "Tủ lạnh",
  "棚": "kệ hàng",
  "商品": "sản phẩm / hàng hóa",
  "売り場": "quầy bán / khu bán hàng",
  "店員": "nhân viên cửa hàng",
  "客": "khách hàng",
  "会計": "thanh toán / tính tiền",
  "支払い": "việc chi trả / thanh toán",
  "注文": "việc gọi món / đơn gọi",
  "予約": "việc đặt hẹn (khám)",
  "配達": "giao hàng",
  "荷物": "Hành lý, bưu phẩm",
  "宅配便": "dịch vụ giao hàng tận nơi",
  "ATM": "Máy rút tiền tự động",
  "安い": "rẻ",
  "高い": "đắt / cao",
  "新しい": "Mới",
  "古い": "Cũ, cổ kính",
  "大きい": "to / lớn",
  "小さい": "nhỏ",
  "多い": "nhiều",
  "少ない": "ít",
  "近い": "Gần",
  "遠い": "Xa",
  "便利な": "tiện lợi",
  "不便な": "bất tiện (ngược với 便利)",
  "簡単な": "đơn giản / dễ",
  "大切な": "quan trọng",
  "有名な": "nổi tiếng",
  "静かな": "Trầm, yên lặng",
  "にぎやかな": "nhộn nhịp / đông vui",
  "暖かい": "Ấm áp (thời tiết, khí hậu)",
  "冷たい": "Lạnh, mát lạnh (đồ ăn, nước uống, tay chân)",
  "甘い": "Ngọt",
  "辛い": "Cay",
  "美味しい": "ngon",
  "すぐ": "ngay lập tức",
  "もう": "Đã ~ rồi / Đã rồi / Không ~ nữa",
  "まだ": "Vẫn chưa / Vẫn còn / Vẫn còn, vẫn (chưa)",
  "よく": "Thường, hay (~70–80%) / Rõ（よくわかりません）",
  "時々": "thỉnh thoảng",
  "全部": "tất cả / tổng cộng",
  "少し": "Một chút, hơi",
  "たくさん": "Nhiều",
  "一緒に": "Cùng nhau, cùng",
  "別々に": "riêng rẽ / tách riêng",
  "袋は要りません": "tôi không cần túi",
  "温めてください": "làm ơn hâm nóng giúp tôi",
  "箸をください": "cho tôi xin đôi đũa",
  "カードで払えますか": "có trả bằng thẻ được không",
  "現金だけですか": "chỉ nhận tiền mặt thôi ạ",
  "レシートをください": "cho tôi xin hóa đơn",
  "トイレはどこですか": "nhà vệ sinh ở đâu ạ",
  "コピーをしたいです": "tôi muốn photocopy",
  "荷物を送りたいです": "tôi muốn gửi hàng / bưu kiện",
  "これはいくらですか": "cái này bao nhiêu tiền",
  "割引がありますか": "có giảm giá không ạ",
  "いらっしゃいませ": "xin chào quý khách (nhân viên nói khi khách vào)",
  "袋はご利用ですか": "quý khách có dùng túi không ạ",
  "温めますか": "quý khách có hâm nóng không",
  "少々お待ちください": "Xin vui lòng đợi một chút",
  "ありがとうございました": "xin cảm ơn quý khách",
  "お客さん": "khách hàng",
  "おいしい": "ngon",
  "お弁当": "cơm hộp",
  "サンドイッチ": "bánh sandwich",
  "ジュース": "nước trái cây",
  "お菓子": "bánh kẹo",
  "アイス": "kem",
  "新聞": "báo",
  "雑誌": "tạp chí",
  "ティッシュ": "khăn giấy",
  "シャンプー": "dầu gội",
  "石鹸": "xà phòng",
  "はさみ": "cái kéo",
  "タオル": "khăn tắm / khăn mặt",
  "いくら": "bao nhiêu tiền",
  "円": "yên (đơn vị tiền Nhật)",
  "いくつ": "mấy cái / bao nhiêu cái",
  "一つ": "một cái",
  "二つ": "hai cái",
  "三つ": "ba cái",
  "お会計": "thanh toán / tính tiền",
  "これ": "cái này (gần người nói)",
  "それ": "cái đó (gần người nghe)",
  "あれ": "cái kia (xa cả hai)",
  "どれ": "cái nào",
  "買う": "mua",
  "売る": "bán",
  "払う": "trả tiền / thanh toán",
  "選ぶ": "chọn / lựa chọn",
  "探す": "tìm kiếm",
  "見つける": "tìm thấy / phát hiện",
  "並ぶ": "xếp hàng",
  "待つ": "chờ / đợi",
  "渡す": "trao / đưa cho",
  "受け取る": "nhận lấy",
  "入れる": "cho vào / bỏ vào",
  "出す": "lấy ra / gửi đi / nộp",
  "温める": "hâm nóng / làm ấm",
  "冷やす": "làm lạnh / ướp lạnh",
  "送る": "gửi / tiễn",
  "届く": "được giao tới / đến nơi",
  "使う": "sử dụng / dùng",
  "要る": "cần / cần thiết",
  "かかる": "tốn / mất (thời gian, tiền)",
  "開ける": "mở",
  "閉める": "đóng",
  "店": "cửa hàng / tiệm",
  "デパート": "Trung tâm thương mại, bách hóa",
  "スーパー": "Siêu thị",
  "市場": "chợ",
  "服": "quần áo (nói chung)",
  "シャツ": "áo sơ mi",
  "ズボン": "quần dài",
  "スカート": "váy / chân váy",
  "靴": "giày",
  "帽子": "mũ / nón",
  "鞄": "túi xách / cặp",
  "時計": "Đồng hồ",
  "眼鏡": "kính mắt",
  "化粧品": "mỹ phẩm",
  "薬": "Thuốc（薬を飲みます）",
  "文房具": "văn phòng phẩm",
  "本": "Sách",
  "玩具": "đồ chơi",
  "家具": "đồ nội thất",
  "電気製品": "đồ điện gia dụng",
  "携帯電話": "Điện thoại di động",
  "パソコン": "Máy tính cá nhân (laptop/PC)",
  "セール": "đợt giảm giá / khuyến mãi",
  "サイズ": "cỡ / kích cỡ (S, M, L)",
  "色": "màu sắc",
  "形": "hình dáng / kiểu dáng",
  "品質": "chất lượng",
  "保証": "bảo hành",
  "返品": "việc trả lại hàng",
  "交換": "việc đổi hàng (đổi sang món / cỡ khác)",
  "試着室": "phòng thử đồ",
  "鏡": "gương",
  "在庫": "hàng tồn kho / hàng sẵn",
  "人気商品": "sản phẩm bán chạy / được ưa chuộng",
  "新商品": "sản phẩm mới",
  "長い": "dài",
  "短い": "ngắn",
  "重い": "nặng",
  "軽い": "nhẹ",
  "丈夫な": "bền / chắc chắn",
  "人気な": "sự được yêu thích / nổi tiếng trong nhóm",
  "きれいな": "Đẹp, sạch",
  "派手な": "sặc sỡ / nổi bật",
  "地味な": "giản dị / trầm",
  "明るい": "Vui vẻ, tươi tắn",
  "暗い": "Tối",
  "試着できますか": "tôi có thể mặc thử không",
  "他のサイズはありますか": "có cỡ khác không ạ",
  "他の色はありますか": "có màu khác không ạ",
  "返品できますか": "có trả hàng được không ạ",
  "交換できますか": "có đổi hàng được không ạ",
  "在庫はありますか": "còn hàng không ạ",
  "安くなりますか": "có giảm giá không ạ",
  "保証はありますか": "có bảo hành không ạ",
  "袋をください": "cho tôi xin túi",
  "何かお探しですか": "quý khách đang tìm gì ạ",
  "試着室はこちらです": "phòng thử đồ ở lối này ạ",
  "セール中です": "đang trong đợt giảm giá",
  "洋服": "quần áo kiểu Tây",
  "Tシャツ": "áo phông",
  "ジャケット": "áo khoác (vest khoác)",
  "ワンピース": "váy liền thân",
  "コート": "áo măng tô / áo khoác dài",
  "セーター": "áo len",
  "靴下": "tất / vớ",
  "腕時計": "đồng hồ đeo tay",
  "財布": "ví tiền",
  "ネクタイ": "cà vạt",
  "スカーフ": "khăn quàng cổ",
  "ベルト": "thắt lưng",
  "赤い": "màu đỏ",
  "青い": "màu xanh dương",
  "白い": "màu trắng",
  "黒い": "màu đen",
  "緑": "màu xanh lá",
  "黄色い": "màu vàng",
  "茶色": "màu nâu",
  "ピンク": "màu hồng",
  "ぴったり": "vừa vặn / vừa khít",
  "きつい": "chật / bó",
  "ゆるい": "rộng / lỏng",
  "半額": "giảm một nửa giá (50%)",
  "税込み": "đã bao gồm thuế",
  "合計": "tổng cộng (tiền)",
  "プレゼント": "quà tặng",
  "試す": "thử / thử nghiệm",
  "着る": "mặc (áo, váy, áo khoác)",
  "履く": "mặc (quần, váy) / đi (giày, tất)",
  "かぶる": "đội (mũ, nón)",
  "持つ": "cầm / mang / sở hữu",
  "返す": "trả lại",
  "交換する": "đổi / trao đổi",
  "注文する": "gọi món / đặt hàng",
  "配達する": "giao hàng / phát thư",
  "比べる": "so sánh",
  "決める": "quyết định",
  "勧める": "gợi ý / khuyên / mời",
  "包む": "gói / bọc lại",
  "予定": "dự định / lịch đã định",
  "計画": "kế hoạch",
  "準備": "sự chuẩn bị",
  "確認": "xác nhận / kiểm tra",
  "連絡": "liên lạc / thông báo",
  "相談": "trao đổi / tư vấn",
  "説明": "việc giải thích / thuyết minh",
  "質問": "câu hỏi",
  "答え": "câu trả lời / đáp án",
  "問題": "vấn đề / câu hỏi bài thi",
  "解決": "sự giải quyết",
  "方法": "phương pháp / cách thức",
  "理由": "lý do",
  "例": "ví dụ",
  "意見": "ý kiến (Bài 15)",
  "考え": "ý tưởng / suy nghĩ",
  "気持ち": "tâm trạng / cảm xúc",
  "経験": "kinh nghiệm",
  "習慣": "thói quen",
  "生活": "Cuộc sống, sinh hoạt",
  "仕事": "Công việc, nghề nghiệp",
  "勉強": "việc học (ôn Bài 1)",
  "旅行": "du lịch (Bài 11)",
  "健康": "sức khỏe",
  "家族": "Gia đình",
  "友達": "Bạn, bạn bè",
  "時間": "Thời gian",
  "お金": "tiền bạc",
  "安全": "an toàn",
  "危険": "nguy hiểm",
  "必要": "cần thiết / sự cần thiết",
  "大切": "sự quan trọng / điều trân trọng",
  "便利": "tiện lợi",
  "不便": "bất tiện (ngược với 便利)",
  "成功": "thành công",
  "失敗": "thất bại / việc làm hỏng",
  "努力": "sự nỗ lực",
  "目標": "mục tiêu",
  "将来": "tương lai (Bài 15)",
  "夢": "ước mơ (Bài 15)",
  "選択": "sự lựa chọn",
  "決定": "sự quyết định",
  "提案": "sự đề xuất",
  "賛成": "tán thành / đồng ý",
  "反対": "phản đối / ngược lại",
  "締め切り": "hạn chót",
  "期限": "thời hạn / hạn chót",
  "変更": "thay đổi",
  "取消": "việc hủy bỏ",
  "延期": "hoãn lại / dời lịch",
  "申請": "việc đăng ký / nộp đơn xin",
  "許可": "sự cho phép / giấy phép",
  "禁止": "việc cấm / bị cấm",
  "注意": "chú ý / sự cảnh báo",
  "責任": "trách nhiệm",
  "義務": "nghĩa vụ",
  "権利": "quyền lợi",
  "丁寧な": "lịch sự, cẩn thận",
  "失礼な": "thất lễ, bất lịch sự",
  "親切な": "tốt bụng, tận tình",
  "真面目な": "chăm chỉ, nghiêm túc",
  "複雑な": "phức tạp",
  "正確な": "chính xác",
  "安全な": "an toàn",
  "危険な": "nguy hiểm",
  "恥ずかしい": "xấu hổ, ngượng ngùng",
  "寂しい": "cô đơn, buồn vắng",
  "厳しい": "nghiêm khắc, khắc nghiệt",
  "柔らかい": "mềm mại",
  "硬い": "cứng, cứng nhắc",
  "細かい": "nhỏ lẻ, chi tiết",
  "珍しい": "hiếm có, lạ lùng",
  "忙しい": "bận rộn",
  "だんだん": "dần dần",
  "ますます": "ngày càng (tăng thêm)",
  "いよいよ": "cuối cùng thì, rốt cuộc cũng (sắp sửa)",
  "やっと": "cuối cùng cũng (sau nỗ lực)",
  "きっと": "chắc chắn, nhất định",
  "ぜひ": "nhất định, rất mong",
  "ほとんど": "hầu hết, gần như không (+ phủ định)",
  "めったに": "hiếm khi (+ phủ định)",
  "なかなか": "mãi mà không (+ phủ định) / khá là",
  "さっき": "vừa nãy",
  "しばらく": "một lúc, một thời gian",
  "念のため": "để chắc ăn, phòng hờ",
  "もう一度言ってください": "làm ơn nói lại một lần nữa",
  "ゆっくり話してください": "làm ơn nói chậm lại",
  "書いてください": "làm ơn viết ra giúp tôi",
  "どういう意味ですか": "có nghĩa là gì vậy ạ",
  "日本語で何と言いますか": "tiếng Nhật nói là gì ạ",
  "相談したいです": "tôi muốn trao đổi / xin ý kiến",
  "確認したいです": "tôi muốn xác nhận lại",
  "変更したいです": "tôi muốn thay đổi",
  "延期できますか": "có dời lịch / gia hạn được không",
  "助けてください": "xin hãy giúp tôi",
  "玄関": "lối vào nhà / tiền sảnh (nơi để giày)",
  "洗濯機": "máy giặt",
  "掃除機": "máy hút bụi",
  "電子レンジ": "lò vi sóng",
  "炊飯器": "nồi cơm điện",
  "布団": "bộ chăn nệm kiểu Nhật",
  "ゴミ箱": "thùng rác",
  "郵便受け": "hộp thư (ở cửa nhà)",
  "実は": "thật ra là… (mở đầu khi thú nhận / tiết lộ)",
  "やっぱり": "quả nhiên / đúng như dự đoán",
  "ちゃんと": "đàng hoàng / tử tế, đúng cách",
  "しっかり": "chắc chắn / vững vàng, nghiêm túc",
  "ついでに": "nhân tiện (làm luôn việc khác)",
  "わざわざ": "cất công / cố tình làm riêng việc đó",
  "なるべく": "càng ~ càng tốt / cố gắng tối đa",
  "結局": "rốt cuộc / kết cục là",
  "途中": "giữa đường / giữa chừng",
  "最近": "dạo này / gần đây",
  "例えば": "ví dụ như / chẳng hạn",
  "つまり": "tóm lại / nghĩa là",
  "しかし": "tuy nhiên (trang trọng hơn でも)",
  "それに": "hơn nữa / thêm vào đó",
  "おかげで": "nhờ có… (kết quả tốt)",
  "せいで": "tại vì… (kết quả xấu)",
  "代わりに": "thay vì / thay cho",
  "相変わらず": "vẫn như mọi khi / vẫn như xưa",
  "そのため": "vì vậy / vì lý do đó (văn viết)",
  "ところで": "mà này / nhân tiện chuyển chủ đề",
  "会議": "cuộc họp",
  "出張": "chuyến công tác",
  "打ち合わせ": "buổi họp bàn / thống nhất trước",
  "書類": "tài liệu / giấy tờ công việc",
  "メール": "thư điện tử / email",
  "模試": "kỳ thi thử",
  "点数": "điểm số",
  "合格": "việc đỗ (ôn Bài 15)",
  "学校": "trường học (Bài 1)",
  "電車": "tàu điện (Bài 3)",
  "病院": "bệnh viện (Bài 7)",
  "銀行": "ngân hàng (Bài 10)",
  "天気": "thời tiết (Bài 12)",
  "規則": "quy tắc (Bài 13)",
  "思う": "nghĩ / cho rằng",
  "考える": "suy nghĩ / cân nhắc",
  "説明する": "giải thích / thuyết minh",
  "提案する": "đề xuất / gợi ý",
  "賛成する": "tán thành / đồng ý",
  "反対する": "phản đối / không đồng ý",
  "準備する": "chuẩn bị",
  "確認する": "xác nhận / kiểm tra lại",
  "連絡する": "liên lạc / báo tin",
  "相談する": "trao đổi / hỏi ý kiến",
  "変更する": "thay đổi / điều chỉnh",
  "延期する": "hoãn lại / dời lịch",
  "取消す": "hủy bỏ",
  "申請する": "nộp đơn xin / đăng ký",
  "許可する": "cho phép / cấp phép",
  "禁止する": "cấm / nghiêm cấm",
  "注意する": "chú ý / nhắc nhở",
  "駅": "ga",
  "信号": "đèn giao thông",
  "角": "góc",
  "橋": "cầu",
  "切符": "vé tàu",
  "定期券": "vé tháng",
  "改札": "cổng soát vé",
  "時刻表": "bảng giờ tàu",
  "番線": "đường ray / làn tàu số ~",
  "ホーム": "sân ga",
  "座席": "chỗ ngồi",
  "乗り換え": "chuyển tàu",
  "地下鉄": "tàu điện ngầm",
  "線": "tuyến",
  "案内": "hướng dẫn",
  "忘れる": "quên",
  "交差点": "ngã tư",
  "地図": "bản đồ",
  "郵便局": "bưu điện",
  "公園": "công viên",
  "桜": "hoa anh đào",
  "タクシー": "taxi",
  "運転手": "tài xế",
  "料金": "phí, giá",
  "駅前": "trước ga",
  "到着": "đến nơi",
  "歩く": "đi bộ",
  "曲がる": "rẽ",
  "渡る": "qua, băng qua",
  "降りる": "xuống tàu",
  "速い": "nhanh",
  "アパート": "căn hộ",
  "部屋": "phòng",
  "家賃": "tiền nhà",
  "狭い": "chật",
  "大家さん": "chủ nhà",
  "台所": "bếp",
  "庭": "vườn",
  "風呂": "phòng tắm",
  "敷金": "tiền đặt cọc",
  "契約": "hợp đồng",
  "住む": "sống, ở",
  "引っ越し": "chuyển nhà",
  "ベッド": "giường",
  "机": "bàn",
  "椅子": "ghế",
  "居間": "phòng khách",
  "エアコン": "điều hòa",
  "鍵": "chìa khóa",
  "写真": "ảnh",
  "掃除": "dọn dẹp",
  "壊れる": "hỏng",
  "管理会社": "công ty quản lý",
  "修理": "sửa chữa",
  "水道": "đường nước",
  "漏れる": "rỉ, rò",
  "電気": "điện",
  "ゴミ": "rác",
  "分別": "phân loại",
  "近所": "hàng xóm",
  "挨拶": "chào hỏi",
  "静か": "yên tĩnh",
  "親切": "tốt bụng",
  "直る": "được sửa, khỏi",
  "レストラン": "nhà hàng",
  "晩ご飯": "bữa tối",
  "席": "ghế, chỗ ngồi",
  "寿司": "sushi",
  "天ぷら": "tempura",
  "おすすめ": "món gợi ý",
  "刺身": "sashimi",
  "新鮮": "tươi",
  "味噌汁": "canh miso",
  "ご飯": "cơm",
  "うどん": "mì udon",
  "アレルギー": "dị ứng",
  "料理": "món ăn, nấu ăn",
  "熱い": "nóng",
  "材料": "nguyên liệu",
  "塩": "muối",
  "醤油": "nước tương",
  "持ち帰り": "mang về",
  "残す": "để thừa",
  "作り方": "cách làm",
  "人気": "được ưa chuộng",
  "上手": "giỏi",
  "喉": "họng",
  "痛い": "đau",
  "熱": "sốt",
  "体温": "nhiệt độ cơ thể",
  "測る": "đo",
  "咳": "ho",
  "頭": "đầu",
  "風邪": "cảm",
  "保険証": "thẻ bảo hiểm",
  "受付": "tiếp tân",
  "診察券": "thẻ khám",
  "看護師": "y tá",
  "待ち時間": "thời gian chờ",
  "お腹": "bụng",
  "名前": "tên",
  "診察": "khám bệnh",
  "医者": "bác sĩ",
  "検査": "xét nghiệm",
  "血圧": "huyết áp",
  "治る": "khỏi bệnh",
  "休む": "nghỉ",
  "薬局": "nhà thuốc",
  "処方箋": "đơn thuốc",
  "休養": "nghỉ ngơi",
  "元気": "khỏe",
  "眠い": "buồn ngủ",
  "心配": "lo lắng",
  "お大事に": "mau khỏe nhé",
  "住所": "địa chỉ",
  "市役所": "tòa thị chính",
  "手続き": "thủ tục",
  "在留カード": "thẻ lưu trú",
  "パスポート": "hộ chiếu",
  "印鑑": "con dấu",
  "窓口": "quầy",
  "氏名": "họ tên",
  "生年月日": "ngày sinh",
  "国籍": "quốc tịch",
  "間違える": "nhầm, sai",
  "本人確認": "xác minh danh tính",
  "住民票": "giấy chứng nhận cư trú",
  "郵便": "bưu điện, thư",
  "内容物": "nội dung bên trong",
  "国際郵便": "bưu phẩm quốc tế",
  "速達": "chuyển phát nhanh",
  "宛名": "địa chỉ người nhận",
  "郵便番号": "mã bưu điện",
  "差出人": "người gửi",
  "葉書": "bưu thiếp",
  "荷造り": "đóng gói",
  "不在票": "giấy báo vắng nhà",
  "再配達": "giao lại",
  "お疲れ様": "vất vả rồi",
  "アルバイト": "việc làm thêm",
  "面接": "phỏng vấn",
  "履歴書": "sơ yếu lý lịch",
  "接客": "phục vụ khách",
  "シフト": "ca làm",
  "時給": "lương theo giờ",
  "交通費": "tiền đi lại",
  "制服": "đồng phục",
  "名札": "thẻ tên",
  "先輩": "tiền bối",
  "品出し": "xếp hàng lên kệ",
  "並べる": "xếp, bày",
  "練習": "luyện tập",
  "休憩": "nghỉ giải lao",
  "謝る": "xin lỗi",
  "ミス": "sai sót",
  "数える": "đếm",
  "床": "sàn",
  "捨てる": "vứt",
  "衛生": "vệ sinh",
  "試験": "kỳ thi",
  "店長": "quản lý tiệm",
  "給料": "lương",
  "給料日": "ngày lương",
  "銀行口座": "tài khoản ngân hàng",
  "口座": "tài khoản",
  "署名": "chữ ký",
  "暗証番号": "mã PIN",
  "誕生日": "ngày sinh",
  "通帳": "sổ ngân hàng",
  "引き出す": "rút tiền",
  "残高": "số dư",
  "自動": "tự động",
  "引き落とす": "trừ tiền tự động",
  "手数料": "phí giao dịch",
  "明細": "sao kê",
  "送金": "gửi tiền",
  "振込": "chuyển khoản",
  "振込先": "người nhận chuyển khoản",
  "口座番号": "số tài khoản",
  "領収書": "biên lai",
  "止める": "khóa, dừng",
  "再発行": "cấp lại",
  "京都": "Kyoto",
  "神社": "đền thần đạo",
  "お寺": "chùa",
  "有名": "nổi tiếng",
  "ホテル": "khách sạn",
  "朝食": "bữa sáng",
  "カメラ": "máy ảnh",
  "景色": "phong cảnh",
  "預ける": "gửi giữ",
  "チェックイン": "nhận phòng",
  "温泉": "suối nước nóng",
  "山": "núi",
  "お土産": "quà lưu niệm",
  "川": "sông",
  "足": "chân",
  "夕食": "bữa tối",
  "旅館": "nhà trọ Nhật",
  "城": "lâu đài",
  "博物館": "bảo tàng",
  "自由時間": "giờ tự do",
  "集合場所": "điểm tập trung",
  "思い出": "kỷ niệm",
  "天気予報": "dự báo thời tiết",
  "雨": "mưa",
  "雲": "mây",
  "風": "gió",
  "強い": "mạnh",
  "台風": "bão",
  "気をつける": "cẩn thận",
  "遅れる": "trễ",
  "寒い": "lạnh",
  "春": "mùa xuân",
  "梅雨": "mùa mưa",
  "洗濯": "giặt đồ",
  "夏": "mùa hè",
  "暑い": "nóng",
  "気温": "nhiệt độ",
  "熱中症": "say nắng",
  "海": "biển",
  "泳ぐ": "bơi",
  "花火": "pháo hoa",
  "夏祭り": "lễ hội mùa hè",
  "秋": "mùa thu",
  "涼しい": "mát mẻ",
  "紅葉": "lá đỏ",
  "空": "bầu trời",
  "冬": "mùa đông",
  "雪": "tuyết",
  "スキー": "trượt tuyết",
  "手袋": "găng tay",
  "マフラー": "khăn quàng",
  "季節": "mùa",
  "晴れる": "trời nắng, quang",
  "散歩": "đi dạo",
  "ルール": "quy định",
  "門限": "giờ giới nghiêm",
  "防犯": "an ninh, phòng chống tội phạm",
  "火気": "lửa",
  "喫煙": "hút thuốc",
  "管理人": "người quản lý",
  "守る": "giữ, tuân thủ",
  "騒音": "tiếng ồn",
  "自転車": "xe đạp",
  "停める": "đậu, dừng",
  "駐輪場": "bãi đậu xe đạp",
  "罰金": "tiền phạt",
  "写真撮影": "chụp ảnh",
  "立入禁止": "cấm vào",
  "飲食": "ăn uống",
  "土足": "giày dép đi ngoài",
  "脱ぐ": "cởi",
  "地震": "động đất",
  "避難場所": "nơi sơ tán",
  "非常口": "cửa thoát hiểm",
  "火事": "hỏa hoạn",
  "消火器": "bình chữa cháy",
  "逃げる": "chạy thoát",
  "防災": "phòng chống thiên tai",
  "連絡先": "thông tin liên lạc",
  "背": "chiều cao",
  "髪": "tóc",
  "目": "mắt",
  "笑顔": "nụ cười",
  "性格": "tính cách",
  "優しい": "hiền, tốt bụng",
  "話し方": "cách nói",
  "趣味": "sở thích",
  "スポーツ": "thể thao",
  "絵": "tranh",
  "描く": "vẽ",
  "特技": "sở trường",
  "真面目": "nghiêm túc, chăm chỉ",
  "落とし物": "đồ thất lạc",
  "重さ": "cân nặng",
  "特徴": "đặc điểm",
  "星": "ngôi sao",
  "うるさい": "ồn",
  "味": "vị",
  "印象": "ấn tượng",
  "声": "giọng",
  "匂い": "mùi",
  "町": "thị trấn",
  "花": "hoa",
  "咲く": "nở",
  "音楽": "âm nhạc",
  "祭り": "lễ hội",
  "にぎやか": "nhộn nhịp",
  "正確": "chính xác",
  "自由": "tự do",
  "先生": "giáo viên",
  "教える": "dạy",
  "働く": "làm việc",
  "資格": "chứng chỉ / bằng cấp",
  "迷う": "phân vân",
  "優先順位": "thứ tự ưu tiên",
  "宿題": "bài tập về nhà",
  "授業": "giờ học",
  "更新": "gia hạn",
  "隣": "bên cạnh",
  "番号": "số",
  "書き方": "cách viết",
  "図書館": "thư viện",
  "不安": "lo lắng, bất an",
  "電子マネー": "tiền điện tử / thẻ thanh toán IC",
  "割り箸": "đũa dùng một lần",
  "印刷": "in ấn",
  "改札口": "cửa soát vé ga tàu",
  "終電": "chuyến tàu cuối ngày",
  "ワンルーム": "phòng trọ studio",
  "給湯器": "máy nước nóng",
  "換気": "thông gió",
  "燃えるゴミ": "rác đốt được",
  "定食": "suất cơm phần",
  "大盛り": "cỡ lớn / nhiều cơm",
  "割り勘": "chia đều tiền ăn",
  "保証書": "phiếu bảo hành",
  "体温計": "nhiệt kế",
  "問診票": "phiếu khai triệu chứng",
  "副作用": "tác dụng phụ",
  "番号札": "phiếu lấy số thứ tự",
  "書留": "thư bảo đảm",
  "引き落とし": "trừ tiền tự động",
  "往復": "vé khứ hồi",
  "露天風呂": "suối nước nóng ngoài trời",
  "降水確率": "xác suất mưa",
  "折りたたみ傘": "ô / dù gấp gọn",
  "土足厳禁": "cấm đi giày dép vào",
  "マナーモード": "chế độ im lặng (rung)",
  "髪型": "kiểu tóc",
  "似合う": "hợp (trang phục, kiểu tóc)",
  "進学": "học lên đại học/cao đẳng",
  "就職": "xin việc làm chính thức",
  "見直す": "xem lại / rà soát lại",
  "体調管理": "chăm sóc sức khỏe",
  "予定変更": "thay đổi lịch trình",
  "確認漏れ": "sót kiểm tra",
  "連絡メモ": "tin nhắn ghi chú"
};

export type PatternRule = [string, string, string, string, string, string];

export const AUTO_PATTERNS: PatternRule[] = [
  [
    "てあげ",
    "〜てあげる",
    "V-て + あげる = làm giúp cho ai.",
    "Hướng từ mình cho người khác.",
    "Đề nghị giúp đỡ bạn bè.",
    "僕が払ってあげるよ。— Để tớ trả giúp cho."
  ],
  [
    "てくれ",
    "〜てくれる",
    "V-て + くれる = ai đó làm giúp cho mình.",
    "Hướng về phía mình.",
    "Cảm ơn người giúp mình.",
    "親切に教えてくれるよ。— Họ chỉ dẫn tận tình cho mình đấy."
  ],
  [
    "てもら",
    "〜てもらう",
    "V-て + もらう = nhờ ai đó làm giúp.",
    "Chủ ngữ là mình (người nhận).",
    "Nhờ bạn hoặc nhân viên hỗ trợ.",
    "窓口で書いてもらおう。— Nhờ quầy viết giúp nhé."
  ],
  [
    "させて|させてもらえ",
    "〜させてください / 〜させてもらえますか",
    "V-させて + ください / もらえますか = xin phép cho làm gì.",
    "Động từ thể sai khiến + xin phép.",
    "Xin phép cấp trên, quản lý.",
    "シフトを代わらせてもらえますか。— Cho cháu đổi ca được không ạ?"
  ],
  [
    "ていただけ",
    "〜ていただけますか",
    "V-て + いただけますか = làm giúp tôi được không ạ?",
    "Kính ngữ hơn 〜てもらえますか.",
    "Nhờ nhân viên, người lạ lịch sự.",
    "作り方を教えていただけますか。— Chỉ giúp cháu cách làm được không ạ?"
  ],
  [
    "たことがあ",
    "〜たことがある",
    "V-た + ことがある = đã từng làm gì.",
    "Dùng quá khứ V-た + ことがある.",
    "Kể trải nghiệm trong quá khứ.",
    "前に行ったことがあるよ。— Tớ đã từng đi trước đây rồi."
  ],
  [
    "ばよかった",
    "〜ばよかった",
    "V-えば + よかった = giá mà làm ... thì tốt rồi.",
    "Thể hiện sự hối tiếc nhẹ.",
    "Tiếc nuối vì đã không làm trước.",
    "傘を買っておけばよかったね。— Giá mà mua sẵn ô thì tốt rồi."
  ],
  [
    "と言っていました",
    "〜と言っていました",
    "Thể thường + と言っていました = (người thứ 3) đã nói rằng.",
    "Tường thuật lời ai đó hay nói.",
    "Kể lại nhận xét của người khác.",
    "先生も「真面目だ」と言っていました。— Thầy cũng nói là rất chăm chỉ."
  ],
  [
    "ようと思",
    "〜ようと思っています",
    "V-よう + と思っています = đang dự định làm.",
    "Thể ý chí + と思う.",
    "Nói kế hoạch ấp ủ từ trước.",
    "N4を取ろうと思っています。— Tôi đang định thi lấy N4."
  ],
  [
    "ことにす",
    "〜ことにする",
    "V-る / V-ない + ことにする = quyết định tự làm.",
    "Quyết định cá nhân.",
    "Chốt mục tiêu hoặc thói quen mới.",
    "毎日復習することにしました。— Tôi quyết định mỗi ngày ôn bài."
  ],
  [
    "ことにして",
    "〜ことにしている",
    "V-る / V-ない + ことにしている = giữ thói quen làm.",
    "Thói quen duy trì đều đặn.",
    "Kể nguyên tắc sinh hoạt của bản thân.",
    "毎朝見直すことにしているよ。— Tớ giữ thói quen xem lại mỗi sáng."
  ],
  [
    "と[くい]",
    "〜とく（〜ておく）",
    "V-ておく → V-とく = làm sẵn trước.",
    "Rút gọn hội thoại của ておく.",
    "Báo đã làm sẵn hoặc sẽ làm sẵn.",
    "メモを送っとくね。— Tớ gửi sẵn ghi chú cho nhé."
  ],
  [
    "じゃん",
    "〜じゃん",
    "Thể thường + じゃん = ...đấy chứ / ...còn gì!",
    "Sắc thái thân mật nhấn mạnh.",
    "Khen hoặc nhắc điều hiển nhiên.",
    "上手になったじゃん！— Giỏi lên rồi đấy chứ!"
  ],
  [
    "間に|あいだに",
    "〜間に",
    "V-ている/V-た/Nの + 間に = trong lúc / khoảng thời gian.",
    "Khoảng thời gian diễn ra hành động.",
    "Làm việc gì trong lúc chờ/rảnh.",
    "終わった間に見直したよ。— Lúc vừa xong tiết mình rà lại rồi."
  ],
  [
    "時半|半だ|半に",
    "〜時半",
    "Số giờ + 時半 = giờ rưỡi.",
    "半 = một nửa, 時半 = rưỡi giờ.",
    "Nói giờ hẹn, giờ học, giờ làm.",
    "八時半だ。— 8 giờ rưỡi rồi."
  ],
  [
    "てはいけません|てはいけない",
    "〜てはいけません",
    "V-て + はいけません = không được làm.",
    "Thấy はいけません là biển cấm trong câu.",
    "Nhắc quy định, nội quy, biển báo.",
    "ここで写真を撮ってはいけません。— Không được chụp ảnh ở đây."
  ],
  [
    "てもいいですか|てもいい？|てもいい$",
    "〜てもいいですか",
    "V-て + もいいですか = làm việc này có được không?",
    "もいい = cũng được → hỏi xin phép.",
    "Xin phép lịch sự ở cửa hàng, trường, nơi công cộng.",
    "ここに座ってもいいですか。— Tôi ngồi ở đây được không ạ?"
  ],
  [
    "ないでください|ないでね|ないで$",
    "〜ないでください",
    "V-ない + でください = xin đừng làm.",
    "ないで = đừng; thêm ください cho lịch sự.",
    "Nhờ người khác đừng làm việc gì.",
    "卵は入れないでください。— Đừng cho trứng vào nhé ạ."
  ],
  [
    "てください",
    "〜てください",
    "V-て + ください = hãy làm giúp tôi.",
    "Cặp bài trùng với をください (xin đồ).",
    "Nhờ vả lịch sự: quầy, bệnh viện, tòa thị chính.",
    "温めてください。— Hâm nóng giúp tôi."
  ],
  [
    "をください",
    "〜をください",
    "N + をください = cho tôi xin N.",
    "Chỉ cần tên đồ + をください là gọi được món.",
    "Mua đồ, xin đũa, hóa đơn, túi ở konbini.",
    "箸をください。— Cho tôi đôi đũa."
  ],
  [
    "ほうがいい",
    "〜たほうがいい",
    "V-た + ほうがいい = nên làm thì hơn.",
    "ほう = phía; chọn phía tốt hơn.",
    "Khuyên bạn bè, khuyên chính mình.",
    "病院に行ったほうがいいよ。— Cậu nên đi bệnh viện."
  ],
  [
    "なきゃいけない|なきゃ|なければ",
    "〜なきゃ",
    "V-なきゃ = phải làm (rút gọn của なければなりません).",
    "Nói nhanh なければ → なきゃ.",
    "Tự nhắc việc bắt buộc hằng ngày.",
    "宿題をしなきゃ。— Mình phải làm bài tập."
  ],
  [
    "ちゃった|ちゃう|じゃった",
    "〜ちゃった",
    "V-ちゃった = lỡ làm mất / làm xong mất rồi.",
    "てしまった nói nhanh thành ちゃった.",
    "Thú nhận lỡ quên, lỡ ngủ, lỡ sai.",
    "財布を忘れちゃった。— Mình quên ví mất rồi."
  ],
  [
    "かもしれない|かも",
    "〜かもしれない",
    "Thể thường + かもしれない = có thể, biết đâu.",
    "かも là bản rút gọn khi nói thân mật.",
    "Đoán việc chưa chắc chắn.",
    "雨が降るかもしれない。— Có thể trời mưa."
  ],
  [
    "てみたい|てみたいな|てみる|てみよう|てみたら|てみて",
    "〜てみる",
    "V-て + みる = thử làm xem sao.",
    "みる ở đây là thử, không phải nhìn.",
    "Thử món, thử mặc, thử đi, hỏi thử.",
    "食べてみる？— Ăn thử không?"
  ],
  [
    "てから",
    "〜てから",
    "V-て + から = sau khi làm xong rồi mới…",
    "て nối việc trước, から mở việc sau.",
    "Xếp thứ tự hai việc.",
    "食べてから行こう。— Ăn xong rồi đi nhé."
  ],
  [
    "たら",
    "〜たら",
    "V-た + ら = nếu / khi… thì.",
    "たら luôn nhìn về việc xảy ra sau.",
    "Điều kiện và mốc thời gian tương lai.",
    "家に帰ったら寝る。— Về nhà rồi mình ngủ."
  ],
  [
    "れば|すれば|すればいい",
    "〜ば",
    "V-え段 + ば = nếu làm thì…",
    "ば là điều kiện gọn, hay đi với いい.",
    "Khuyên: làm thế là được.",
    "謝れば大丈夫だよ。— Xin lỗi là được đấy."
  ],
  [
    "たいな|たいです|たい$|たい。|たい、|たい？",
    "〜たい",
    "V-ます bỏ ます + たい = muốn làm.",
    "たい chia như tính từ い: たくない = không muốn.",
    "Nói mong muốn của chính mình.",
    "海に行きたいな。— Mình muốn đi biển."
  ],
  [
    "ほしい",
    "〜がほしい",
    "N + がほしい = muốn có N.",
    "Đồ vật dùng がほしい, hành động dùng たい.",
    "Muốn mua, muốn có đồ gì.",
    "傘がほしいの。— Mình muốn có ô."
  ],
  [
    "ましょうか|ましょう",
    "〜ましょう",
    "V-ます bỏ ます + ましょう = cùng làm nhé / để tôi làm nhé.",
    "ましょうか mềm hơn: đề nghị giúp.",
    "Rủ rê hoặc đề nghị giúp đỡ.",
    "手伝いましょうか。— Để tôi giúp nhé?"
  ],
  [
    "ませんか",
    "〜ませんか",
    "V-ます bỏ ます + ませんか = cùng làm không?",
    "Phủ định mà lại là lời mời lịch sự.",
    "Rủ bạn ăn, uống, đi chơi.",
    "一緒に行きませんか。— Cùng đi không bạn?"
  ],
  [
    "ない？|食べない|行かない",
    "〜ない？ (rủ rê)",
    "Thể ない + ? = làm không? (rủ thân mật).",
    "Bản thân mật của ませんか.",
    "Rủ bạn bè thân thiết.",
    "外で食べない？— Ăn ở ngoài không?"
  ],
  [
    "ことができる|できますか|できる|できた|できない|できません|できました",
    "〜ことができる / できる",
    "V-る + ことができる = có thể làm; できる là dạng ngắn.",
    "できる đứng một mình cũng là có thể.",
    "Hỏi dịch vụ: đổi được không, trả thẻ được không.",
    "カードで払えますか。— Trả bằng thẻ được không ạ?"
  ],
  [
    "そうだ|そうな|そう。|そう？|そうです|そうだね|そうだよ",
    "〜そう / そうだ",
    "そうだ = đúng vậy / nghe nói vậy; V-そう = trông sắp…",
    "Phân biệt: 降りそう = sắp mưa, 降るそうだ = nghe nói mưa.",
    "Đồng tình, truyền tin nghe được, đoán qua mắt nhìn.",
    "雨が降りそうだね。— Trông sắp mưa nhỉ."
  ],
  [
    "みたい",
    "〜みたい",
    "N + みたい = giống như N.",
    "みたい là bản nói thân mật của よう.",
    "Ví von người, vật, cảm giác.",
    "家みたいな味だね。— Vị giống ở nhà nhỉ."
  ],
  [
    "らしい",
    "〜らしい",
    "N/V + らしい = hình như, nghe nói.",
    "らしい dựa trên thông tin nghe được.",
    "Truyền lại tin chưa kiểm chứng.",
    "明日は雨らしいよ。— Hình như mai mưa đấy."
  ],
  [
    "つもり|予定",
    "〜予定 / つもり",
    "V-る + 予定・つもり = dự định làm.",
    "予定 là lịch đã định, つもり là ý định.",
    "Nói kế hoạch đã chốt.",
    "明日申請する予定。— Mai mình dự định đăng ký."
  ],
  [
    "ことがある|ことがあったら",
    "〜ことがある",
    "V-る + ことがある = có lúc, có khi.",
    "ことがあったら = nếu có việc gì thì.",
    "Dặn dò: có gì thì cứ nói.",
    "何かあったら言ってね。— Có gì cứ nói nhé."
  ],
  [
    "たことがある",
    "〜たことがある",
    "V-た + ことがある = đã từng làm.",
    "た = đã xong nên là kinh nghiệm.",
    "Kể trải nghiệm đã có.",
    "京都に行ったことがある。— Tôi đã từng đi Kyoto."
  ],
  [
    "ながら",
    "〜ながら",
    "V-ます bỏ ます + ながら = vừa… vừa…",
    "Hành động chính nằm ở cuối câu.",
    "Hai việc cùng lúc một người làm.",
    "音楽を聞きながら歩く。— Vừa nghe nhạc vừa đi bộ."
  ],
  [
    "ために",
    "〜ために",
    "V-る/N の + ために = để, vì mục đích.",
    "ために nhìn về mục tiêu phía trước.",
    "Nói mục đích học, tiết kiệm, chuẩn bị.",
    "将来のために勉強する。— Học vì tương lai."
  ],
  [
    "ようにする|ように、|ように",
    "〜ように",
    "V-る/V-ない + ように = để cho, cố gắng để…",
    "ないように = để không bị…",
    "Cẩn thận tránh lỗi, tạo thói quen.",
    "忘れないようにする。— Mình sẽ cố không quên."
  ],
  [
    "ようになる|ようになった|上手になった",
    "〜ようになる",
    "V-る + ようになる = trở nên có thể, dần dần…",
    "なる = trở thành, chỉ thay đổi theo thời gian.",
    "Kể tiến bộ của bản thân.",
    "話せるようになった。— Mình nói được rồi."
  ],
  [
    "ことにする|ことにしよう|ことにした",
    "〜ことにする",
    "V-る + ことにする = quyết định làm.",
    "こと biến hành động thành một quyết định.",
    "Chốt lựa chọn sau khi cân nhắc.",
    "右の店にしよう。— Chọn quán bên phải nhé."
  ],
  [
    "すぎる|すぎ",
    "〜すぎる",
    "V-ます bỏ ます / tính từ bỏ い + すぎる = quá mức.",
    "すぎ = vượt quá giới hạn.",
    "Than nóng quá, đắt quá, ăn nhiều quá.",
    "暑すぎるから夜に行こう。— Nóng quá nên đi tối thôi."
  ],
  [
    "やすい|にくい",
    "〜やすい / 〜にくい",
    "V-ます bỏ ます + やすい = dễ làm; にくい = khó làm.",
    "やすい còn nghĩa rẻ, ở đây là dễ.",
    "Nhận xét đồ vật, cách nói, chữ viết.",
    "歩きやすい靴だね。— Giày dễ đi nhỉ."
  ],
  [
    "方$|方を|方が|方だ|方に",
    "〜方 (かた)",
    "V-ます bỏ ます + 方 = cách làm.",
    "書き方 = cách viết, 作り方 = cách làm món.",
    "Hỏi cách làm thủ tục, nấu ăn.",
    "書き方を教えてください。— Chỉ cháu cách viết với ạ."
  ],
  [
    "前に",
    "〜前に",
    "V-る/N の + 前に = trước khi.",
    "Trước một việc khác thì dùng thể る.",
    "Nhắc thứ tự chuẩn bị.",
    "出かける前に天気を見る。— Trước khi ra ngoài xem thời tiết."
  ],
  [
    "後で|後だ|後の|後、",
    "〜後で",
    "V-た/N の + 後で = sau khi.",
    "Sau một việc đã xong thì dùng thể た.",
    "Hẹn việc sau giờ học, sau bữa ăn.",
    "ご飯の後で飲んでください。— Uống sau bữa ăn nhé."
  ],
  [
    "とき",
    "〜とき",
    "V/N の + とき = khi, lúc.",
    "とき là khung thời gian của việc chính.",
    "Nói tình huống: khi cháy, khi về nhà.",
    "火事のときは逃げる。— Khi cháy thì chạy thoát."
  ],
  [
    "ので",
    "〜ので",
    "Thể thường + ので = vì nên (lịch sự, nhẹ).",
    "ので mềm hơn から khi nhờ vả.",
    "Giải thích lý do với người lớn, nhân viên.",
    "熱があるので休みます。— Vì sốt nên cháu nghỉ ạ."
  ],
  [
    "から、|から。|からだ|からかな",
    "〜から",
    "Mệnh đề + から = vì… nên…",
    "から đứng cuối vế nguyên nhân.",
    "Giải thích lý do thân mật.",
    "安いから買う。— Vì rẻ nên mình mua."
  ],
  [
    "けど",
    "〜けど",
    "Thể thường + けど = nhưng mà.",
    "けど nối hai ý trái ngược nhẹ nhàng.",
    "Vừa khen vừa chê, vừa muốn vừa ngại.",
    "安いけど、少しうるさいね。— Rẻ nhưng hơi ồn nhỉ."
  ],
  [
    "のに",
    "〜のに",
    "Thể thường + のに = thế mà, vậy mà.",
    "のに mang cảm xúc tiếc, ngạc nhiên.",
    "Than việc trái mong đợi.",
    "新しい服なのに壊れた。— Áo mới thế mà hỏng."
  ],
  [
    "ても、|ても$|ても大丈夫|てもいい|ても、",
    "〜ても",
    "V-て + も = dù… cũng.",
    "ても là nhượng bộ: dù thế vẫn…",
    "An ủi: dù thất bại vẫn làm lại được.",
    "失敗しても大丈夫。— Thất bại cũng không sao."
  ],
  [
    "たり",
    "〜たり",
    "V-たり V-たりする = lúc thì… lúc thì…",
    "Liệt kê vài việc tiêu biểu, không hết.",
    "Kể cuối tuần làm gì này nọ.",
    "掃除したり洗濯したりする。— Dọn dẹp, giặt giũ này nọ."
  ],
  [
    "って言|って聞|って。|って、|って言った|って聞いた",
    "〜って",
    "Câu + って = bảo là, nghe nói là.",
    "って là と trong văn nói thân mật.",
    "Kể lại lời nhân viên, bác sĩ, bạn bè.",
    "店員さんが「大丈夫です」って。— Nhân viên bảo không sao ạ."
  ],
  [
    "んだ|んです|んだって|んだよ|んだね",
    "〜んだ",
    "Thể thường + んだ = là vì, đấy (giải thích).",
    "んだ thêm sắc thái giải thích, nhấn mạnh.",
    "Giải thích lý do, tình hình cho bạn.",
    "電池も要るんだ。— Mình cũng cần pin nữa đấy."
  ],
  [
    "かな",
    "〜かな",
    "Thể thường + かな = không biết… nhỉ.",
    "かな là tự hỏi trong đầu nói ra.",
    "Phân vân chọn món, chọn màu, đoán việc.",
    "どっちがいいかな。— Chọn cái nào đây nhỉ."
  ],
  [
    "でしょ",
    "〜でしょ",
    "Thể thường + でしょ = đúng không, chắc là.",
    "でしょ hỏi xác nhận nhẹ với bạn thân.",
    "Nhắc điều cả hai đều biết.",
    "カードはあるでしょ。— Cậu có thẻ đúng không."
  ],
  [
    "よね",
    "〜よね",
    "Thể thường + よね = đúng không nhỉ (cùng cảm nhận).",
    "ね rủ đồng cảm, よ thêm chắc chắn.",
    "Chia sẻ cảm nhận với bạn.",
    "美味しいよね。— Ngon nhỉ."
  ],
  [
    "だろう|でしょう",
    "〜でしょう",
    "Thể thường + でしょう = chắc là, sẽ…",
    "でしょう lịch sự hơn だろう.",
    "Dự báo thời tiết, đoán lịch sự.",
    "明日は晴れるでしょう。— Mai trời sẽ nắng."
  ],
  [
    "より",
    "〜より",
    "A は B より + tính từ = A hơn B.",
    "より đứng sau mốc bị so sánh.",
    "So sánh giá, tốc độ, độ ngon.",
    "バスのほうが安い。— Xe buýt rẻ hơn."
  ],
  [
    "ほうが",
    "〜のほうが",
    "A のほうが + tính từ = phía A hơn.",
    "ほうが nhấn mạnh phía được chọn.",
    "Trả lời chọn một trong hai.",
    "肉のほうが安いよ。— Thịt rẻ hơn đấy."
  ],
  [
    "一番",
    "一番",
    "一番 + tính từ = nhất.",
    "一番 = số một trong nhóm.",
    "Khen nhất, thích nhất.",
    "一番好きな色だよ。— Màu mình thích nhất đấy."
  ],
  [
    "どっち",
    "どっち",
    "どっち = cái nào trong hai cái.",
    "Hỏi lựa chọn hai phía dùng どっち.",
    "Chọn món, màu, quán.",
    "どっちがいい？— Cái nào tốt hơn?"
  ],
  [
    "ぐらい|くらい",
    "〜ぐらい",
    "Số lượng + ぐらい = khoảng chừng.",
    "ぐらい làm con số mềm đi, không cần chính xác.",
    "Ước lượng giá, thời gian, cân nặng.",
    "千円ぐらいかな。— Khoảng một nghìn yên nhỉ."
  ],
  [
    "だけ",
    "〜だけ",
    "N + だけ = chỉ.",
    "だけ giới hạn đúng một thứ.",
    "Nói chỉ mua một thứ, chỉ ở một chỗ.",
    "今日は服だけにしよう。— Hôm nay chỉ quần áo thôi nhé."
  ],
  [
    "しか",
    "〜しか",
    "N + しか + phủ định = chỉ có… thôi.",
    "しか luôn đi với phủ định phía sau.",
    "Nhấn mạnh ít ỏi.",
    "千円しかない。— Chỉ có một nghìn yên thôi."
  ],
  [
    "まで",
    "〜まで",
    "N + まで = đến, cho đến.",
    "まで là điểm cuối của thời gian, nơi chốn.",
    "Hạn chót, giờ giới nghiêm, điểm đến.",
    "十一時までに帰る。— Về trước 11 giờ."
  ],
  [
    "から.*まで|時から",
    "〜から〜まで",
    "から = từ, まで = đến.",
    "Cặp từ–đến đi cùng nhau.",
    "Giờ mở cửa, ca làm, lịch học.",
    "七時から九時までだよ。— Từ 7 đến 9 giờ đấy."
  ],
  [
    "てほしい",
    "〜てほしい",
    "V-て + ほしい = muốn ai làm giúp.",
    "ほしい cho đồ vật, てほしい cho hành động của người khác.",
    "Nhờ vả gián tiếp, mong muốn.",
    "教えてほしいな。— Mình muốn cậu dạy mình."
  ],
  [
    "てくれる|てくれた|てあげる|てもらう|てもらった",
    "〜てくれる / もらう",
    "V-てくれる = ai làm cho mình; V-てもらう = mình được ai làm cho.",
    "くれる hướng về phía mình, あげる hướng ra ngoài.",
    "Kể việc được giúp đỡ.",
    "友達が教えてくれた。— Bạn dạy cho mình."
  ],
  [
    "ている|てる|ています|てます",
    "〜ている",
    "V-て + いる = đang làm / đang ở trạng thái.",
    "てる là bản nói nhanh của ている.",
    "Trạng thái hiện tại: đang chờ, đang hỏng.",
    "大家さんが待ってるよ。— Chủ nhà đang đợi kìa."
  ],
  [
    "てない|ていない|てなかった",
    "〜てない",
    "V-て + ない = chưa làm.",
    "てない = vẫn chưa xong việc đó.",
    "Nói chưa ăn, chưa làm bài.",
    "まだ食べてないの。— Mình chưa ăn nữa."
  ],
  [
    "ておく|ておいて|とく",
    "〜ておく",
    "V-て + おく = làm sẵn trước.",
    "おく là để sẵn cho lúc cần.",
    "Chuẩn bị trước giấy tờ, đồ đạc.",
    "書類を出しておく。— Lấy sẵn giấy tờ ra."
  ],
  [
    "てしまう|てしまった",
    "〜てしまう",
    "V-て + しまう = lỡ làm mất / làm hết.",
    "Bản lịch sự của ちゃった.",
    "Thú nhận lỡ quên, lỡ mất.",
    "カードをなくしました。— Cháu làm mất thẻ rồi ạ."
  ],
  [
    "れる|られる|呼ばれた|言われた|見つけたって",
    "受身 〜れる",
    "V-れる/られる = bị, được ai làm gì.",
    "Chủ ngữ nhận hành động từ người khác.",
    "Được gọi tên, được bảo, bị nhắc.",
    "名前が呼ばれた。— Tên mình được gọi rồi."
  ],
  [
    "させる",
    "使役 〜させる",
    "V-させる = bắt, cho ai làm.",
    "させる là khiến người khác làm.",
    "Nhờ, cho phép trong văn cảnh trang trọng.",
    "少し休ませてください。— Cho cháu nghỉ một chút ạ."
  ],
  [
    "なさい",
    "〜なさい",
    "V-ます bỏ ます + なさい = hãy làm (mệnh lệnh nhẹ).",
    "なさい hay gặp trong hướng dẫn, bài thi.",
    "Chỉ dẫn của giáo viên, biển báo.",
    "よく聞きなさい。— Hãy nghe kỹ."
  ],
  [
    "べき",
    "〜べき",
    "V-る + べき = nên, phải theo lẽ thường.",
    "べき mang sắc thái đạo lý, quy tắc.",
    "Nói điều đúng đắn nên làm.",
    "ルールを守るべきだ。— Nên giữ quy định."
  ],
  [
    "ことだ|ことが大切|ことが必要",
    "〜ことが大切",
    "V-る + ことが大切 = việc… là quan trọng.",
    "こと biến động từ thành danh từ.",
    "Nhấn mạnh điều quan trọng.",
    "逃げることが大切だよ。— Chạy thoát là quan trọng đấy."
  ],
  [
    "と思う|と思います",
    "〜と思う",
    "Thể thường + と思う = mình nghĩ là.",
    "と思う làm ý kiến mềm đi.",
    "Nêu ý kiến, dự đoán cá nhân.",
    "大丈夫だと思う。— Mình nghĩ không sao."
  ],
  [
    "に賛成|に反対|賛成|反対",
    "賛成 / 反対",
    "N に賛成 = ủng hộ; N に反対 = phản đối.",
    "賛成・反対 luôn đi với に.",
    "Thảo luận chọn phương án.",
    "旅行に賛成。— Mình ủng hộ du lịch."
  ],
  [
    "どう思う|どうですか|はどう",
    "どう思う？",
    "どう思う = cậu nghĩ sao?",
    "Hỏi ý kiến mở, không ép chọn.",
    "Bàn kế hoạch với bạn.",
    "週末はどう思う？— Cuối tuần cậu nghĩ sao?"
  ],
  [
    "いくら",
    "いくら",
    "いくら = bao nhiêu tiền.",
    "Hỏi giá chỉ cần いくらですか.",
    "Mua sắm, hỏi phí, lương.",
    "全部でいくらですか。— Tất cả bao nhiêu ạ?"
  ],
  [
    "どこですか|どこに|どこで|どこへ",
    "どこ",
    "どこ = ở đâu; どこに = ở chỗ nào; どこで = làm ở đâu.",
    "Trợ từ sau どこ quyết định nghĩa.",
    "Hỏi đường, hỏi quầy, hỏi nơi mua.",
    "傘はどこですか。— Ô ở đâu vậy ạ?"
  ],
  [
    "いつ",
    "いつ",
    "いつ = khi nào.",
    "いつから = từ khi nào, いつまで = đến khi nào.",
    "Hỏi lịch, ngày lương, hạn chót.",
    "給料日はいつですか。— Ngày lương khi nào ạ?"
  ],
  [
    "どうして|なぜ",
    "どうして",
    "どうして = tại sao.",
    "どうして thân mật hơn なぜ.",
    "Hỏi lý do với bạn bè.",
    "どうして？— Sao vậy?"
  ],
  [
    "どうしよう",
    "どうしよう",
    "どうしよう = làm sao bây giờ.",
    "Câu cửa miệng khi gặp rắc rối.",
    "Quên ví, quên ô, động đất.",
    "財布を忘れた。どうしよう。— Quên ví rồi, làm sao bây giờ."
  ],
  [
    "大丈夫",
    "大丈夫",
    "大丈夫 = không sao, ổn.",
    "大丈夫？ hỏi thăm, 大丈夫だよ trấn an.",
    "Trấn an bạn, xác nhận ổn.",
    "大丈夫？— Cậu ổn không?"
  ],
  [
    "すみません",
    "すみません",
    "すみません = xin lỗi / xin phép hỏi.",
    "Một từ dùng cả xin lỗi lẫn gọi nhân viên.",
    "Mở đầu khi hỏi quầy, gọi món, nhờ vả.",
    "すみません、傘はどこですか。— Xin lỗi, ô ở đâu ạ?"
  ],
  [
    "お願いします",
    "お願いします",
    "お願いします = nhờ anh/chị giúp ạ.",
    "お願いします đặt cuối câu nhờ vả.",
    "Thủ tục, gọi món, giao hàng.",
    "再配達をお願いします。— Nhờ giao lại giúp cháu ạ."
  ],
  [
    "ありがとうございました",
    "ありがとうございました",
    "ありがとうございました = cảm ơn (việc đã xong).",
    "ました vì việc đã hoàn thành.",
    "Cảm ơn sau khi được phục vụ xong.",
    "ありがとうございました。— Cảm ơn anh/chị nhiều ạ."
  ],
  [
    "よろしくお願いします",
    "よろしくお願いします",
    "よろしくお願いします = mong được giúp đỡ.",
    "Câu chào khi bắt đầu quan hệ mới.",
    "Chào hàng xóm, tiền bối, đồng nghiệp.",
    "よろしくお願いします。— Mong được giúp đỡ ạ."
  ],
  [
    "いらっしゃいませ",
    "いらっしゃいませ",
    "いらっしゃいませ = kính chào quý khách.",
    "Chỉ nhân viên nói với khách.",
    "Nghe ở konbini, nhà hàng, cửa hàng.",
    "いらっしゃいませ。— Kính chào quý khách."
  ],
  [
    "いただきます",
    "いただきます",
    "いただきます = mời ăn, cảm ơn bữa ăn.",
    "Nói trước khi ăn, tay chắp nhẹ.",
    "Bắt đầu bữa ăn ở nhà, nhà hàng.",
    "いただきます。— Mời ăn nhé."
  ],
  [
    "お疲れ様",
    "お疲れ様",
    "お疲れ様 = vất vả rồi, cảm ơn công sức.",
    "Câu chào khi tan làm, xong việc.",
    "Chào đồng nghiệp, bạn sau việc nặng.",
    "今日もお疲れ様でした。— Hôm nay vất vả rồi ạ."
  ],
  [
    "お大事に",
    "お大事に",
    "お大事に = mau khỏe nhé.",
    "Chỉ nói với người bệnh.",
    "Chúc bạn mau khỏi bệnh.",
    "お大事に。— Mau khỏe nhé."
  ],
  [
    "失礼します",
    "失礼します",
    "失礼します = xin phép ạ.",
    "Nói khi vào phòng, bắt đầu phỏng vấn.",
    "Vào phòng họp, phỏng vấn, thăm nhà.",
    "失礼します。— Xin phép ạ."
  ],
  [
    "どういたしまして",
    "どういたしまして",
    "どういたしまして = không có gì.",
    "Đáp lại lời cảm ơn lịch sự.",
    "Khi được cảm ơn việc giúp đỡ.",
    "どういたしまして。— Không có gì đâu."
  ],
  [
    "ありがとう",
    "ありがとう",
    "ありがとう = cảm ơn (thân mật); ありがとうございます lịch sự hơn.",
    "Thêm ございました khi việc đã xong.",
    "Cảm ơn bạn bè, nhân viên, người giúp mình.",
    "ありがとう！— Cảm ơn cậu!"
  ],
  [
    "ごめん|すみませんでした",
    "ごめん",
    "ごめん = xin lỗi (thân mật); すみません lịch sự.",
    "ごめんね mềm hơn khi xin lỗi bạn thân.",
    "Xin lỗi khi đến muộn, làm phiền, sai sót.",
    "ごめん、遅れちゃった。— Xin lỗi, mình muộn mất rồi."
  ],
  [
    "わかった|分かった",
    "わかった",
    "わかった = hiểu rồi, được rồi.",
    "Đáp nhanh khi đã nắm ý người nói.",
    "Xác nhận đã hiểu hướng dẫn, hẹn gặp.",
    "わかった。明日ね。— Rồi. Mai nhé."
  ],
  [
    "そうか|そうなんだ|そうそう",
    "そうか",
    "そうか = vậy à, ra thế.",
    "そうか thể hiện vừa hiểu ra điều mới.",
    "Phản ứng khi nghe tin, lời giải thích.",
    "そうか、明日だね。— Vậy à, mai nhỉ."
  ],
  [
    "いいね|いいよ",
    "いいね / いいよ",
    "いいね = hay đấy; いいよ = được chứ.",
    "いいよ là đồng ý cho phép, đồng ý giúp.",
    "Đồng tình với đề xuất của bạn.",
    "いいね！行こう。— Hay đấy! Đi thôi."
  ],
  [
    "やった|よかった",
    "やった / よかった",
    "やった = làm được rồi, hay quá; よかった = may quá.",
    "Hai câu reo vui cửa miệng.",
    "Khi đạt việc, nghe tin tốt, thoát lo.",
    "やった！よかったね。— Hay quá! May thật nhỉ."
  ],
  [
    "楽しみ",
    "楽しみ",
    "楽しみ = mong chờ, háo hức.",
    "楽しみだね nói khi chờ chuyến đi, bữa ăn.",
    "Trước sự kiện vui sắp tới.",
    "明日が楽しみだね。— Mong chờ ngày mai nhỉ."
  ],
  [
    "おはよう|こんにちは|こんばんは|おやすみ",
    "Chào hỏi theo buổi",
    "おはよう = chào buổi sáng; こんにちは = chào ban ngày; おやすみ = chúc ngủ ngon.",
    "Chào đúng buổi là phép lịch sự đầu tiên.",
    "Gặp bạn buổi sáng, hàng xóm, trước khi ngủ.",
    "おはよう、レン。— Chào buổi sáng, Ren."
  ],
  [
    "じゃあ",
    "じゃあ",
    "じゃあ = vậy thì, thế thì.",
    "じゃあ mở đầu quyết định tiếp theo.",
    "Chuyển sang việc tiếp theo sau khi thống nhất.",
    "じゃあ、行こう。— Vậy đi thôi."
  ],
  [
    "まず",
    "まず",
    "まず = trước tiên.",
    "まず xếp việc đầu tiên trong chuỗi.",
    "Hướng dẫn các bước, lên kế hoạch.",
    "まず弁当を選ぼう。— Trước tiên chọn cơm hộp đã."
  ],
  [
    "でも",
    "でも",
    "でも = nhưng, tuy vậy.",
    "でも đứng đầu câu để đổi hướng ý.",
    "Nêu ý trái ngược nhẹ nhàng.",
    "でも、少し心配だな。— Nhưng mình hơi lo."
  ],
  [
    "あの、|あの…",
    "あの…",
    "あの… = ừm, này (mở lời ngập ngừng).",
    "あの… giúp mở lời lịch sự, không đột ngột.",
    "Gọi nhân viên, nhờ vả, hỏi điều khó nói.",
    "あの、すみません。— Ừm, xin lỗi ạ."
  ],
  [
    "えっと|えーと",
    "えっと",
    "えっと = ừm… (đang nghĩ).",
    "えっと lấp khoảng trống khi tìm từ.",
    "Khi nhớ lại, tính toán, trả lời câu hỏi.",
    "えっと、明日だよ。— Ừm, mai đấy."
  ],
  [
    "うん",
    "うん",
    "うん = ừ (gật đầu thân mật).",
    "うん là はい trong văn nói bạn bè.",
    "Đồng ý, xác nhận với bạn thân.",
    "うん、わかった。— Ừ, mình hiểu rồi."
  ],
  [
    "どうぞ",
    "どうぞ",
    "どうぞ = mời, xin mời dùng.",
    "どうぞ đi kèm cử chỉ đưa đồ, mời ngồi.",
    "Mời khách, đưa đồ cho bạn.",
    "どうぞ、座って。— Mời ngồi."
  ],
  [
    "お願い$|お願い。|お願いね",
    "お願い",
    "お願い = nhờ cậu nhé (thân mật).",
    "お願いします là bản lịch sự.",
    "Nhờ bạn thân giúp việc nhỏ.",
    "お願い、教えて。— Nhờ cậu dạy mình nhé."
  ],
  [
    "教えて|見せて|聞いて|貸して|手伝って",
    "V-て (nhờ vả ngắn)",
    "V-て đứng cuối câu = làm giúp mình với (thân mật).",
    "Thêm ください thành lịch sự.",
    "Nhờ bạn bè dạy, cho xem, cho mượn.",
    "地図を見せて。— Cho mình xem bản đồ."
  ],
  [
    "ましょうか|ようか|行こう|しよう|食べよう|見よう|買おう|帰ろう|寝よう|話そう|作ろう|選ぼう|待とう|聞こう|飲もう|歩こう|撮ろう|練習しよう|勉強しよう|確認しよう|決めよう|探そう|連絡しよう|相談しよう|準備しよう",
    "〜よう (rủ rê)",
    "V-よう = cùng làm nhé, làm thôi.",
    "よう là rủ rê thân mật, ましょう lịch sự.",
    "Rủ bạn đi, ăn, học, mua sắm.",
    "一緒に食べよう。— Cùng ăn nhé."
  ],
  [
    "ますか|ですか",
    "〜ますか / ですか",
    "V-ますか / N ですか = câu hỏi lịch sự.",
    "か ở cuối biến câu thành câu hỏi.",
    "Hỏi nhân viên, bác sĩ, người lớn.",
    "傘はどこですか。— Ô ở đâu ạ?"
  ],
  [
    "ました|でした",
    "〜ました / でした",
    "V-ました = đã làm (lịch sự); N でした = đã là.",
    "ました là quá khứ lịch sự.",
    "Báo cáo việc đã xong với người lớn.",
    "予約しました。— Cháu đã đặt rồi ạ."
  ],
  [
    "ません|ではありません|じゃない",
    "Phủ định lịch sự / thân mật",
    "V-ません = không làm; じゃない = không phải.",
    "じゃない là bản thân mật của ではありません.",
    "Từ chối, đính chính thông tin.",
    "袋は要りません。— Tôi không cần túi."
  ],
  [
    "なかった|なかったら",
    "〜なかった",
    "V-なかった = đã không làm.",
    "なかった là quá khứ của ない.",
    "Kể việc chưa làm, không có.",
    "経験はありません。— Cháu chưa có kinh nghiệm ạ."
  ],
  [
    "ない$|ない。|ない、|ないよ|ないね|ないな|ないの",
    "〜ない",
    "V-ない = không làm, chưa làm.",
    "ない chia như tính từ い: なかった, なくて.",
    "Nói việc không làm, không có, không thích.",
    "辛い物は好きじゃないの。— Mình không thích đồ cay."
  ],
  [
    "かった",
    "〜かった",
    "Tính từ い bỏ い + かった = đã… (quá khứ).",
    "美味しかった = đã ngon.",
    "Kể cảm nhận đã qua: vui, ngon, khó.",
    "楽しかったね。— Vui nhỉ."
  ],
  [
    "くない",
    "〜くない",
    "Tính từ い bỏ い + くない = không…",
    "大きくない = không to.",
    "Phủ định tính chất.",
    "大きくない。暖かいなあ。— Không to. Ấm ghê."
  ],
  [
    "くて|で、.*い|くて、",
    "〜くて / 〜で (nối tính từ)",
    "Tính từ い → くて; tính từ な/danh từ → で, nối hai tính chất.",
    "安くて美味しい = rẻ mà ngon.",
    "Mô tả hai đặc điểm cùng lúc.",
    "安くて美味しいよね。— Rẻ mà ngon nhỉ."
  ],
  [
    "がある|があるよ|があるね|があります|があるの|があるんだ",
    "〜がある",
    "N がある = có N (vật, việc).",
    "Vật dùng ある, người và động vật dùng いる.",
    "Nói có đồ, có việc, có lịch.",
    "割引があるよ。— Có giảm giá đấy."
  ],
  [
    "がいる|がいます|もいる|友達もいて",
    "〜がいる",
    "N がいる = có N (người, động vật).",
    "いる cho sinh vật, ある cho đồ vật.",
    "Nói có bạn, có người ở đó.",
    "友達もいて楽しいよ。— Có bạn bè nên vui lắm."
  ],
  [
    "になる|くなった|になった|くなる|になるよ",
    "〜になる",
    "N/ tính từ + になる = trở nên, trở thành.",
    "なる chỉ thay đổi theo thời gian.",
    "Kể tiến bộ, thay đổi trạng thái.",
    "上手になったね。— Giỏi lên rồi nhỉ."
  ],
  [
    "にする|にしよう|にした",
    "〜にする",
    "N + にする = chọn, quyết định lấy N.",
    "にする là chốt lựa chọn.",
    "Gọi món, chọn màu, chọn quán.",
    "刺身にします。— Cho mình sashimi."
  ],
  [
    "てある|てあります",
    "〜てある",
    "V-て + ある = đã được làm sẵn, đang ở trạng thái đó.",
    "てある nhấn kết quả còn lại.",
    "Nói đồ đã chuẩn bị, biển đã gắn.",
    "名前が書いてある。— Tên đã được viết sẵn."
  ],
  [
    "てくる|てきた|ていく|ていくよ",
    "〜てくる / 〜ていく",
    "V-てくる = làm rồi quay lại / dần dần đến; V-ていく = làm rồi đi tiếp.",
    "くる hướng về phía mình, いく hướng ra xa.",
    "Mang đồ đến, thay đổi dần theo thời gian.",
    "持ってきたよ。— Mình mang theo rồi đấy."
  ],
  [
    "てほしい|てほしくない",
    "〜てほしい",
    "V-て + ほしい = muốn ai làm giúp.",
    "ほしい cho đồ, てほしい cho hành động người khác.",
    "Mong bạn, nhân viên làm giúp.",
    "教えてほしいな。— Mình muốn cậu dạy mình."
  ],
  [
    "てもらう|てもらった|てもらえますか",
    "〜てもらう",
    "V-て + もらう = được ai làm cho.",
    "もらう đặt mình ở phía nhận.",
    "Kể việc được giúp, nhờ vả lịch sự.",
    "友達に教えてもらった。— Mình được bạn dạy cho."
  ],
  [
    "てあげる|てあげた",
    "〜てあげる",
    "V-て + あげる = làm cho người khác.",
    "あげる hướng ra ngoài, tránh dùng với người trên.",
    "Giúp bạn bè, người nhỏ tuổi.",
    "荷物を持ってあげる。— Mình xách đồ giúp cậu."
  ],
  [
    "てくれる|てくれた|てくれて",
    "〜てくれる",
    "V-て + くれる = ai làm cho mình.",
    "くれる luôn hướng về phía mình, mang ơn.",
    "Kể việc được người khác giúp.",
    "レンが教えてくれた。— Ren dạy cho mình."
  ],
  [
    "た$|た。|たよ|たね|たの|た！|た？",
    "〜た (quá khứ thân mật)",
    "V-た = đã làm xong.",
    "た là quá khứ ngắn gọn khi nói bạn bè.",
    "Kể việc vừa xong, đã trải qua.",
    "授業が終わった。— Giờ học xong rồi."
  ],
  [
    "る$|る。|るよ|るね|るの|る！",
    "Thể る (hiện tại / tương lai)",
    "V-る = làm, sẽ làm (thể thường).",
    "Thể る đứng trước こと, とき, 前に.",
    "Nói thói quen, dự định thân mật.",
    "明日作る。— Mai mình làm."
  ],
  [
    "だ$|だ。|だよ|だね|だな|だ！",
    "〜だ",
    "N/tính từ な + だ = là (thân mật).",
    "だ là です trong văn nói bạn bè.",
    "Khẳng định, giới thiệu, nhận xét.",
    "今日は引っ越しの日だ！— Hôm nay là ngày chuyển nhà!"
  ],
  [
    "です$|です。|ですよ|ですね|ですか",
    "〜です",
    "N/tính từ + です = là (lịch sự).",
    "です làm câu lịch sự với người lạ, người lớn.",
    "Giới thiệu, báo cáo, hỏi đáp thủ tục.",
    "予約したユイです。— Cháu là Yui đã đặt ạ."
  ],
  [
    "ます$|ます。|ますよ|ますね",
    "〜ます",
    "V-ます = làm (lịch sự).",
    "ます là đuôi lịch sự cơ bản nhất.",
    "Nói với nhân viên, bác sĩ, giáo viên.",
    "カードで払います。— Mình trả bằng thẻ ạ."
  ],
  [
    "て、|て$|てね|てよ",
    "V-て (nối câu)",
    "V-て nối hai hành động liên tiếp.",
    "て là dấu phẩy của động từ.",
    "Kể chuỗi việc theo thứ tự.",
    "手を洗って、注意しよう。— Rửa tay rồi chú ý nào."
  ],
  [
    "し、|し$|しね",
    "〜し",
    "Thể thường + し = vừa… lại vừa, hơn nữa.",
    "し liệt kê lý do, đặc điểm.",
    "Thêm lý do thứ hai cho ý kiến.",
    "安いし、美味しいし。— Vừa rẻ lại ngon."
  ],
  [
    "とか|や、|など",
    "〜や / 〜など",
    "N や N など = nào là… v.v. (liệt kê ví dụ).",
    "や liệt kê mở, と liệt kê đủ.",
    "Kể ví dụ đồ, hoạt động.",
    "お菓子や写真など。— Bánh kẹo, ảnh này nọ."
  ],
  [
    "ほど|くらい|ぐらい",
    "〜ほど / くらい",
    "N + ほど・くらい = đến mức, khoảng.",
    "くらい ước lượng, ほど nhấn mức độ.",
    "Ước lượng giá, thời gian, mức độ.",
    "一キロぐらいです。— Khoảng một ký ạ."
  ],
  [
    "ずに|ないで",
    "〜ずに / ないで",
    "V-ない + で = không làm mà…",
    "ないで nối trạng thái không làm việc kia.",
    "Làm việc này mà không làm việc kia.",
    "朝ご飯を食べないで来た。— Mình đến mà chưa ăn sáng."
  ],
  [
    "ながらも|つつ",
    "〜ながら",
    "V-ます bỏ ます + ながら = vừa… vừa…",
    "Hành động chính ở cuối câu.",
    "Hai việc cùng lúc.",
    "話しながら歩こう。— Vừa nói chuyện vừa đi nhé."
  ],
  [
    "ばかり",
    "〜ばかり",
    "V-た + ばかり = vừa mới; N + ばかり = toàn là.",
    "ばかり nhấn chỉ toàn một thứ.",
    "Vừa mới xong việc, chỉ toàn đồ đó.",
    "着いたばかりだよ。— Mình vừa mới đến."
  ],
  [
    "ところ",
    "〜ところ",
    "V-るところ = sắp; V-ているところ = đang; V-たところ = vừa mới.",
    "ところ là đúng thời điểm của hành động.",
    "Báo trạng thái ngay lúc nói.",
    "今、帰るところだよ。— Mình sắp về đây."
  ],
  [
    "うちに",
    "〜うちに",
    "Thể thường + うちに = trong lúc còn…, tranh thủ.",
    "うちに nhắc làm trước khi trạng thái đổi.",
    "Tranh thủ khi còn nóng, còn sáng.",
    "温かいうちに食べよう。— Ăn lúc còn ấm nhé."
  ],
  [
    "間に|間は",
    "〜間 / 間に",
    "V-ている間 = trong suốt lúc; 間に = vào một lúc trong khoảng đó.",
    "間に là một điểm, 間 là cả khoảng.",
    "Việc xảy ra trong lúc chờ, học, làm.",
    "待っている間に読んだ。— Trong lúc chờ mình đã đọc."
  ],
  [
    "はず",
    "〜はず",
    "Thể thường + はず = chắc chắn là, đáng lẽ.",
    "はず dựa trên căn cứ chắc chắn.",
    "Đoán có căn cứ: lịch, hẹn, quy định.",
    "今日は休みのはずだよ。— Hôm nay chắc là ngày nghỉ đấy."
  ],
  [
    "わけ",
    "〜わけ",
    "Thể thường + わけ = lý do, thảo nào.",
    "わけ giải thích kết luận logic.",
    "Hiểu ra lý do của việc gì.",
    "だから忙しいわけだ。— Thảo nào bận thế."
  ],
  [
    "ものだ|もんだ",
    "〜ものだ",
    "Thể thường + ものだ = vốn là, thường là.",
    "ものだ nói lẽ thường, hoài niệm.",
    "Nhận xét thói quen, quy luật.",
    "子供は元気なものだ。— Trẻ con vốn khỏe mà."
  ],
  [
    "ことになる|ことになった",
    "〜ことになる",
    "V-る + ことになる = được quyết định là sẽ…",
    "ことになる là quyết định từ bên ngoài.",
    "Lịch, quy định được ấn định.",
    "来月、試験があることになった。— Tháng sau sẽ có kỳ thi."
  ],
  [
    "ようになる|ようになった",
    "〜ようになる",
    "V-る + ようになる = trở nên có thể.",
    "ようになる kể thay đổi khả năng.",
    "Tiến bộ học tập, thói quen mới.",
    "話せるようになった。— Mình nói được rồi."
  ],
  [
    "ようにする|ようにしている",
    "〜ようにする",
    "V-る/ない + ようにする = cố gắng để…",
    "ようにする là tự đặt thói quen.",
    "Cố không quên, cố học mỗi ngày.",
    "毎日練習するようにしている。— Mình cố luyện mỗi ngày."
  ],
  [
    "ようです|ようだ|ような|ように",
    "〜ようです",
    "Thể thường + ようです = có vẻ như, dường như (dựa vào dấu hiệu trực tiếp).",
    "ようです mang sắc thái suy đoán khách quan qua quan sát.",
    "Nhìn bầu trời, thái độ, tình hình rồi phán đoán.",
    "雨が降るようです。— Có vẻ sắp mưa rồi."
  ],
  [
    "おっしゃった|おっしゃって|おっしゃる|おっしゃいます",
    "おっしゃる（Kính ngữ nói）",
    "Kính ngữ của 言います（いう）= (người trên) nói.",
    "おっしゃる dùng tôn trọng lời nói của thầy cô, sếp, khách.",
    "Nhắc lại lời dặn của giáo viên, bác sĩ, cấp trên.",
    "先生がおっしゃいました。— Thầy giáo đã nói ạ."
  ],
  [
    "伺います|伺って|伺う|伺った",
    "伺う（Khiêm nhường ngữ đi/hỏi/thăm）",
    "Khiêm nhường ngữ của 行く・聞く・訪ねる = đến, hỏi thăm.",
    "伺う hạ mình khi xin phép đến thăm hoặc hỏi cấp trên/khách.",
    "Hỏi giờ mở cửa, xin phép tới văn phòng.",
    "明日、会社に伺います。— Ngày mai em sẽ đến công ty ạ."
  ],
  [
    "涼しくする|くする|にする",
    "〜くする / 〜にする",
    "い-adj(く) + する / な-adj・N + にする = làm cho trở nên…",
    "する chỉ sự tác động có chủ đích, khác với なる (tự biến đổi).",
    "Chỉnh điều hòa mát hơn, dọn phòng gọn lại.",
    "部屋を涼しくする。— Làm cho phòng mát hơn."
  ]
];

export type ParticleRule = [string, string, string, string, string, string];

export const AUTO_PARTICLES: ParticleRule[] = [
  [
    "は",
    "Trợ từ は",
    "は đánh dấu chủ đề: nói về cái gì thì đặt は sau nó.",
    "は đọc là わ khi làm trợ từ.",
    "Mở đầu câu, giới thiệu chủ đề.",
    "私は学生です。— Tôi là học sinh."
  ],
  [
    "が",
    "Trợ từ が",
    "が đánh dấu chủ ngữ, nhấn mạnh chính nó.",
    "が trả lời câu hỏi ai, cái gì.",
    "Giới thiệu thông tin mới, sở thích, khả năng.",
    "魚が好きだよ。— Mình thích cá đấy."
  ],
  [
    "を",
    "Trợ từ を",
    "を đánh dấu tân ngữ trực tiếp của động từ.",
    "を đọc là お.",
    "Đồ được mua, ăn, viết, gửi đều đi với を.",
    "弁当を選ぼう。— Chọn cơm hộp thôi."
  ],
  [
    "に",
    "Trợ từ に",
    "に chỉ điểm đến, thời gian, người nhận.",
    "に là mũi tên chỉ vào một điểm.",
    "Đi đến nơi, vào lúc mấy giờ, gửi cho ai.",
    "駅に行こう。— Đi ra ga thôi."
  ],
  [
    "へ",
    "Trợ từ へ",
    "へ chỉ hướng đi tới.",
    "へ đọc là え khi làm trợ từ.",
    "Đi về hướng trường, nhà, ga.",
    "学校へ行く。— Đi đến trường."
  ],
  [
    "で",
    "Trợ từ で",
    "で chỉ nơi diễn ra hành động hoặc phương tiện, cách thức.",
    "で là sân khấu của hành động.",
    "Làm việc ở đâu, trả bằng gì, đi bằng gì.",
    "カードで払う。— Trả bằng thẻ."
  ],
  [
    "と",
    "Trợ từ と",
    "と nối danh từ: A と B = A và B; cũng là cùng với.",
    "と liệt kê đầy đủ, や liệt kê ví dụ.",
    "Liệt kê đồ, đi cùng bạn.",
    "肉と魚があるよ。— Có thịt với cá đấy."
  ],
  [
    "も",
    "Trợ từ も",
    "も = cũng.",
    "も thay cho は, が, を khi nghĩa cũng.",
    "Thêm thông tin tương tự.",
    "私も行く。— Mình cũng đi."
  ],
  [
    "の",
    "Trợ từ の",
    "の nối hai danh từ: A の B = B của A.",
    "の là cầu nối sở hữu, thuộc về.",
    "Nói đồ của ai, của nơi nào.",
    "私のペンだよ。— Bút của mình đấy."
  ],
  [
    "ね",
    "Trợ từ cuối ね",
    "ね = nhỉ, nhé, rủ đồng cảm.",
    "ね làm câu mềm, thân thiện.",
    "Chia sẻ cảm nhận, xác nhận nhẹ.",
    "美味しいね。— Ngon nhỉ."
  ],
  [
    "よ",
    "Trợ từ cuối よ",
    "よ = đấy, nhé, thông báo điều mới.",
    "よ nhấn mạnh thông tin người nghe chưa biết.",
    "Báo tin, nhắc bạn.",
    "電車が来たよ。— Tàu đến rồi đấy."
  ]
];
