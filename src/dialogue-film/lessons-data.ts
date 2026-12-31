export type DialogueSpeaker = "y" | "r";

export interface FilmScene {
  t: string;
  jp: string;
  short?: string;
  setting?: string;
  sign?: string;
  time?: string;
}

export type FilmPropTuple = [string, string, number, number, number] | null;

export interface FilmLine {
  w: DialogueSpeaker;
  s: number;
  jp: string;
  h: string;
  vi: string;
  dur: number;
  emo: string;
  audio: string;
}

export interface FilmLessonData {
  no: number;
  id: string;
  title: string;
  sub: string;
  scenes: FilmScene[];
  props: FilmPropTuple[];
  lines: FilmLine[];
}

export const PROP_SVGS: Record<string, string> = {
  "clock": "<svg viewBox=\"0 0 120 92\"><circle cx=\"60\" cy=\"48\" r=\"36\" fill=\"#fffdf7\" stroke=\"#123a5c\" stroke-width=\"6\"/><path d=\"M60 22 v6 M60 68 v6 M34 48 h6 M80 48 h6\" stroke=\"#123a5c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"48\" x2=\"42\" y2=\"48\" stroke=\"#123a5c\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"48\" x2=\"66\" y2=\"28\" stroke=\"#e8930c\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"48\" r=\"5\" fill=\"#123a5c\"/><path d=\"M38 16 q-10 -8 -16 2 M82 16 q10 -8 16 2\" stroke=\"#e8930c\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/></svg>",
  "sun": "<svg viewBox=\"0 0 120 92\"><g stroke=\"#f2a93b\" stroke-width=\"6\" stroke-linecap=\"round\"><path d=\"M60 8 v10 M28 22 l7 7 M92 22 l-7 7 M16 50 h10 M94 50 h10\"/></g><circle cx=\"60\" cy=\"52\" r=\"27\" fill=\"#ffd94d\" stroke=\"#f2a93b\" stroke-width=\"4\"/><circle cx=\"51\" cy=\"49\" r=\"3\" fill=\"#8a5a33\"/><circle cx=\"69\" cy=\"49\" r=\"3\" fill=\"#8a5a33\"/><path d=\"M51 59 Q60 66 69 59\" stroke=\"#8a5a33\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"44\" cy=\"57\" rx=\"6\" ry=\"3.5\" fill=\"#ffb3c2\"/><ellipse cx=\"76\" cy=\"57\" rx=\"6\" ry=\"3.5\" fill=\"#ffb3c2\"/></svg>",
  "bus": "<svg viewBox=\"0 0 120 92\"><rect x=\"8\" y=\"16\" width=\"104\" height=\"52\" rx=\"14\" fill=\"#f6b93b\" stroke=\"#d98e12\" stroke-width=\"4\"/><rect x=\"8\" y=\"50\" width=\"104\" height=\"9\" fill=\"#0e7c7b\"/><g fill=\"#dff5fd\" stroke=\"#d98e12\" stroke-width=\"3\"><rect x=\"17\" y=\"25\" width=\"20\" height=\"18\" rx=\"4\"/><rect x=\"43\" y=\"25\" width=\"20\" height=\"18\" rx=\"4\"/><rect x=\"69\" y=\"25\" width=\"20\" height=\"18\" rx=\"4\"/></g><circle cx=\"27\" cy=\"35\" r=\"5.5\" fill=\"#ffe9d6\"/><circle cx=\"53\" cy=\"35\" r=\"5.5\" fill=\"#ffe9d6\"/><rect x=\"94\" y=\"25\" width=\"12\" height=\"34\" rx=\"4\" fill=\"#dff5fd\" stroke=\"#d98e12\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"70\" r=\"11\" fill=\"#333a47\"/><circle cx=\"32\" cy=\"70\" r=\"4.5\" fill=\"#cfd8e0\"/><circle cx=\"90\" cy=\"70\" r=\"11\" fill=\"#333a47\"/><circle cx=\"90\" cy=\"70\" r=\"4.5\" fill=\"#cfd8e0\"/></svg>",
  "notebook": "<svg viewBox=\"0 0 120 92\"><rect x=\"30\" y=\"8\" width=\"62\" height=\"76\" rx=\"8\" fill=\"#ef6f8f\" stroke=\"#d84f74\" stroke-width=\"4\"/><rect x=\"30\" y=\"8\" width=\"13\" height=\"76\" fill=\"#d84f74\"/><g fill=\"#ffffff\"><circle cx=\"36.5\" cy=\"20\" r=\"3\"/><circle cx=\"36.5\" cy=\"34\" r=\"3\"/><circle cx=\"36.5\" cy=\"48\" r=\"3\"/><circle cx=\"36.5\" cy=\"62\" r=\"3\"/><circle cx=\"36.5\" cy=\"76\" r=\"3\"/></g><rect x=\"50\" y=\"20\" width=\"34\" height=\"24\" rx=\"4\" fill=\"#ffffff\"/><text x=\"67\" y=\"38\" text-anchor=\"middle\" font-size=\"17\" fill=\"#123a5c\" font-family=\"M PLUS Rounded 1c\" font-weight=\"800\">宿題</text><path d=\"M52 56 h30 M52 66 h22\" stroke=\"#ffffff\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".85\"/></svg>",
  "home": "<svg viewBox=\"0 0 120 92\"><path d=\"M18 46 L60 12 L102 46Z\" fill=\"#b5654a\"/><rect x=\"30\" y=\"44\" width=\"60\" height=\"40\" rx=\"5\" fill=\"#fff4df\" stroke=\"#d9a066\" stroke-width=\"4\"/><rect x=\"51\" y=\"58\" width=\"19\" height=\"26\" rx=\"4\" fill=\"#8a5a33\"/><rect x=\"36\" y=\"52\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#aee3f7\"/><rect x=\"72\" y=\"52\" width=\"13\" height=\"13\" rx=\"3\" fill=\"#ffd9a0\"/><circle cx=\"60\" cy=\"34\" r=\"10\" fill=\"#fffdf7\"/><text x=\"60\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#123a5c\" font-family=\"M PLUS Rounded 1c\" font-weight=\"800\">家</text></svg>",
  "game": "<svg viewBox=\"0 0 120 92\"><path d=\"M34 26 h52 q16 0 21 20 l4 17 q2 12 -9 13 q-8 1 -14 -7 l-4 -6 H36 l-4 6 q-6 8 -14 7 q-11 -1 -9 -13 l4 -17 q5 -20 21 -20Z\" fill=\"#7a5a8c\" stroke=\"#5c4370\" stroke-width=\"4\"/><path d=\"M32 42 v16 M24 50 h16\" stroke=\"#ffffff\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"82\" cy=\"44\" r=\"5\" fill=\"#ef6f8f\"/><circle cx=\"94\" cy=\"54\" r=\"5\" fill=\"#ffd94d\"/><circle cx=\"70\" cy=\"54\" r=\"5\" fill=\"#0e7c7b\"/></svg>",
  "kanji": "<svg viewBox=\"0 0 120 92\"><path d=\"M60 18 C48 10 32 10 20 15 V76 C32 71 48 71 60 79 C72 71 88 71 100 76 V15 C88 10 72 10 60 18Z\" fill=\"#0e7c7b\"/><path d=\"M60 18 V79\" stroke=\"#0a5c5b\" stroke-width=\"4\"/><path d=\"M60 24 C50 17 37 17 27 21 V69 C37 65 50 65 60 72 C70 65 83 65 93 69 V21 C83 17 70 17 60 24Z\" fill=\"#ffffff\"/><text x=\"43\" y=\"54\" text-anchor=\"middle\" font-size=\"26\" fill=\"#123a5c\" font-family=\"M PLUS Rounded 1c\" font-weight=\"800\">漢</text><text x=\"78\" y=\"54\" text-anchor=\"middle\" font-size=\"26\" fill=\"#e8930c\" font-family=\"M PLUS Rounded 1c\" font-weight=\"800\">字</text></svg>",
  "teacher": "<svg viewBox=\"0 0 120 92\"><rect x=\"14\" y=\"8\" width=\"92\" height=\"58\" rx=\"8\" fill=\"#1f5545\" stroke=\"#a9743f\" stroke-width=\"5\"/><text x=\"60\" y=\"34\" text-anchor=\"middle\" font-size=\"19\" fill=\"#ffffff\" font-family=\"M PLUS Rounded 1c\" font-weight=\"800\">先生</text><path d=\"M34 50 q8 -6 16 0 q8 6 16 0 M68 50 q8 -6 16 0\" stroke=\"#cdeadd\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"72\" r=\"11\" fill=\"#ffe9d6\"/><path d=\"M49 70 C48 60 54 57 60 57 C66 57 72 60 71 70 C67 63 53 63 49 70Z\" fill=\"#4a3a5c\"/><path d=\"M42 88 Q60 76 78 88Z\" fill=\"#123a5c\"/></svg>",
  "pen": "<svg viewBox=\"0 0 120 92\"><g transform=\"rotate(38 60 46)\"><rect x=\"50\" y=\"8\" width=\"20\" height=\"52\" rx=\"8\" fill=\"#3d8bc2\" stroke=\"#2273ab\" stroke-width=\"3.5\"/><rect x=\"50\" y=\"8\" width=\"20\" height=\"13\" rx=\"6\" fill=\"#123a5c\"/><path d=\"M50 60 L60 84 L70 60Z\" fill=\"#ffe9d6\" stroke=\"#d9a066\" stroke-width=\"3\"/><path d=\"M56 73 L60 84 L64 73Z\" fill=\"#123a5c\"/><rect x=\"66\" y=\"16\" width=\"7\" height=\"24\" rx=\"3.5\" fill=\"#ffd94d\"/></g><path d=\"M18 84 q14 -7 28 0 q14 7 28 0\" stroke=\"#3d8bc2\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" opacity=\".6\"/></svg>",
  "book": "<svg viewBox=\"0 0 120 92\"><path d=\"M60 20 C48 12 32 12 20 17 V74 C32 69 48 69 60 77 C72 69 88 69 100 74 V17 C88 12 72 12 60 20Z\" fill=\"#3d8bc2\"/><path d=\"M60 20 V77\" stroke=\"#2273ab\" stroke-width=\"4\"/><path d=\"M60 26 C50 19 37 19 27 23 V67 C37 63 50 63 60 70 C70 63 83 63 93 67 V23 C83 19 70 19 60 26Z\" fill=\"#ffffff\"/><path d=\"M33 34 h18 M33 44 h18 M33 54 h12 M69 34 h18 M69 44 h18 M69 54 h12\" stroke=\"#b9c9d6\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
  "library": "<svg viewBox=\"0 0 120 92\"><path d=\"M12 30 L60 10 L108 30Z\" fill=\"#7a5a8c\"/><rect x=\"18\" y=\"30\" width=\"84\" height=\"10\" fill=\"#fffdf7\" stroke=\"#b07a45\" stroke-width=\"3.5\"/><g fill=\"#fff1dc\" stroke=\"#b07a45\" stroke-width=\"3.5\"><rect x=\"26\" y=\"42\" width=\"11\" height=\"34\"/><rect x=\"46\" y=\"42\" width=\"11\" height=\"34\"/><rect x=\"63\" y=\"42\" width=\"11\" height=\"34\"/><rect x=\"83\" y=\"42\" width=\"11\" height=\"34\"/></g><rect x=\"52\" y=\"52\" width=\"17\" height=\"24\" rx=\"3\" fill=\"#6b4a7a\"/><rect x=\"14\" y=\"76\" width=\"92\" height=\"9\" rx=\"4\" fill=\"#d9c8ae\"/><text x=\"60\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" fill=\"#123a5c\" font-family=\"M PLUS Rounded 1c\" font-weight=\"800\">図書館</text></svg>",
  "bento": "<svg viewBox=\"0 0 120 92\"><path d=\"M38 22 q-6 -10 0 -18 M60 22 q-6 -10 0 -18 M82 22 q-6 -10 0 -18\" stroke=\"#b9c9d6\" stroke-width=\"4.5\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"30\" width=\"92\" height=\"50\" rx=\"13\" fill=\"#ef6f8f\" stroke=\"#d84f74\" stroke-width=\"4\"/><rect x=\"14\" y=\"30\" width=\"92\" height=\"15\" rx=\"7\" fill=\"#d84f74\"/><rect x=\"23\" y=\"52\" width=\"34\" height=\"20\" rx=\"6\" fill=\"#ffffff\"/><circle cx=\"40\" cy=\"62\" r=\"6\" fill=\"#ef6f8f\"/><rect x=\"63\" y=\"52\" width=\"34\" height=\"20\" rx=\"6\" fill=\"#ffe9a8\"/><circle cx=\"74\" cy=\"62\" r=\"7\" fill=\"#f2a93b\"/><circle cx=\"88\" cy=\"62\" r=\"7\" fill=\"#e8930c\"/></svg>",
  "onigiri": "<svg viewBox=\"0 0 120 92\"><path d=\"M60 10 Q66 10 72 20 L98 66 Q102 78 90 78 H30 Q18 78 22 66 L48 20 Q54 10 60 10Z\" fill=\"#ffffff\" stroke=\"#d9e2ea\" stroke-width=\"4\"/><rect x=\"44\" y=\"52\" width=\"32\" height=\"26\" rx=\"4\" fill=\"#1f5545\"/><circle cx=\"50\" cy=\"38\" r=\"3\" fill=\"#4a2c1a\"/><circle cx=\"70\" cy=\"38\" r=\"3\" fill=\"#4a2c1a\"/><path d=\"M54 45 Q60 50 66 45\" stroke=\"#c94a63\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"41\" cy=\"44\" rx=\"6\" ry=\"3.5\" fill=\"#ffb3c2\"/><ellipse cx=\"79\" cy=\"44\" rx=\"6\" ry=\"3.5\" fill=\"#ffb3c2\"/></svg>",
  "karaage": "<svg viewBox=\"0 0 120 92\"><ellipse cx=\"60\" cy=\"72\" rx=\"46\" ry=\"13\" fill=\"#ffffff\" stroke=\"#d9e2ea\" stroke-width=\"4\"/><ellipse cx=\"60\" cy=\"68\" rx=\"36\" ry=\"9\" fill=\"#eef3f7\"/><circle cx=\"40\" cy=\"52\" r=\"16\" fill=\"#c97a35\"/><circle cx=\"62\" cy=\"42\" r=\"18\" fill=\"#d98e45\"/><circle cx=\"84\" cy=\"54\" r=\"15\" fill=\"#c97a35\"/><circle cx=\"54\" cy=\"34\" r=\"4\" fill=\"#a85f24\"/><circle cx=\"72\" cy=\"48\" r=\"4\" fill=\"#a85f24\"/><circle cx=\"38\" cy=\"46\" r=\"3.5\" fill=\"#a85f24\"/><path d=\"M92 34 a13 13 0 0 1 12 14 l-18 4Z\" fill=\"#ffd94d\" stroke=\"#f2a93b\" stroke-width=\"3.5\"/><path d=\"M30 30 q6 -8 14 -6 M84 24 q8 -5 14 1\" stroke=\"#6fbf82\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/></svg>",
  "cafeteria": "<svg viewBox=\"0 0 120 92\"><rect x=\"22\" y=\"34\" width=\"76\" height=\"48\" rx=\"7\" fill=\"#fff4df\" stroke=\"#d9a066\" stroke-width=\"4\"/><path d=\"M14 38 L60 14 L106 38Z\" fill=\"#0e7c7b\"/><rect x=\"38\" y=\"24\" width=\"44\" height=\"24\" rx=\"6\" fill=\"#ffffff\"/><text x=\"60\" y=\"42\" text-anchor=\"middle\" font-size=\"17\" fill=\"#123a5c\" font-family=\"M PLUS Rounded 1c\" font-weight=\"800\">食堂</text><rect x=\"50\" y=\"58\" width=\"20\" height=\"24\" rx=\"4\" fill=\"#8a5a33\"/><rect x=\"30\" y=\"56\" width=\"13\" height=\"15\" rx=\"3\" fill=\"#aee3f7\"/><rect x=\"77\" y=\"56\" width=\"13\" height=\"15\" rx=\"3\" fill=\"#ffd9a0\"/></svg>",
  "sunset": "<svg viewBox=\"0 0 120 92\"><circle cx=\"60\" cy=\"58\" r=\"27\" fill=\"#ff8c42\"/><path d=\"M8 66 H112\" stroke=\"#7a5a8c\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M14 78 H106\" stroke=\"#b57a52\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M22 26 q7 -7 14 0 q7 -7 14 0 M72 18 q6 -6 12 0 q6 -6 12 0\" stroke=\"#7a5a8c\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"51\" cy=\"55\" r=\"3\" fill=\"#7a3a1a\"/><circle cx=\"69\" cy=\"55\" r=\"3\" fill=\"#7a3a1a\"/><path d=\"M52 64 Q60 69 68 64\" stroke=\"#7a3a1a\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
};

export const EMO_REACT: Record<string, string> = {
  "worry": "calm",
  "surprise": "surprise",
  "shy": "happy",
  "happy": "happy",
  "calm": "calm"
};

export const FILM_LESSONS: FilmLessonData[] = [
  {
    "no": 1,
    "id": "l1",
    "title": "Trường học",
    "sub": "ユイとレンの朝 — một buổi sáng ở trường",
    "scenes": [
      {
        "t": "Đến muộn, quên bài tập",
        "jp": "遅刻と宿題"
      },
      {
        "t": "Mượn bút, hỏi bài",
        "jp": "ペンと質問"
      },
      {
        "t": "Giờ nghỉ, rủ ăn trưa",
        "jp": "昼休み"
      },
      {
        "t": "Tan học, hẹn ôn bài",
        "jp": "授業の後"
      }
    ],
    "props": [
      [
        "clock",
        "9時5分",
        50,
        54,
        68
      ],
      null,
      [
        "bus",
        "バス",
        50,
        88.5,
        136
      ],
      [
        "teacher",
        "先生",
        50,
        68,
        86
      ],
      [
        "notebook",
        "宿題",
        41,
        74,
        82
      ],
      [
        "notebook",
        "宿題",
        41,
        74,
        82
      ],
      [
        "notebook",
        "かばんにない",
        41,
        74,
        86
      ],
      [
        "game",
        "音楽",
        59,
        74,
        86
      ],
      [
        "notebook",
        "宿題が難しい",
        41,
        74,
        86
      ],
      [
        "teacher",
        "先生",
        50,
        68,
        86
      ],
      [
        "pen",
        "ペン",
        50,
        76,
        90
      ],
      [
        "pen",
        "ペン",
        50,
        76,
        90
      ],
      [
        "pen",
        "ありがとう",
        50,
        76,
        90
      ],
      [
        "library",
        "図書館の本",
        50,
        58,
        90
      ],
      [
        "book",
        "借ります",
        50,
        76,
        86
      ],
      [
        "pen",
        "ペンを借ります",
        50,
        76,
        90
      ],
      [
        "book",
        "ペンを貸します",
        50,
        76,
        86
      ],
      [
        "book",
        "上手だね",
        50,
        76,
        86
      ],
      [
        "notebook",
        "ノートに書く",
        41,
        76,
        82
      ],
      [
        "library",
        "図書館で本を借ります",
        50,
        58,
        90
      ],
      [
        "bento",
        "昼ご飯",
        50,
        76,
        94
      ],
      [
        "cafeteria",
        "食堂",
        50,
        62,
        90
      ],
      [
        "bento",
        "お弁当",
        50,
        76,
        94
      ],
      [
        "bento",
        "お弁当",
        50,
        76,
        94
      ],
      [
        "bento",
        "お弁当",
        50,
        76,
        94
      ],
      [
        "bento",
        "卵と肉",
        50,
        76,
        94
      ],
      [
        "bento",
        "肉",
        50,
        76,
        94
      ],
      [
        "bento",
        "お弁当",
        50,
        76,
        90
      ],
      [
        "karaage",
        "肉",
        50,
        76,
        94
      ],
      [
        "bento",
        "おいしい",
        41,
        74,
        86
      ],
      null,
      [
        "notebook",
        "宿題",
        41,
        74,
        82
      ],
      [
        "teacher",
        "明日、提出",
        50,
        68,
        90
      ],
      [
        "notebook",
        "夜、宿題",
        41,
        74,
        82
      ],
      [
        "notebook",
        "宿題",
        41,
        74,
        86
      ],
      [
        "library",
        "図書館で勉強",
        50,
        62,
        94
      ],
      [
        "clock",
        "4時から",
        50,
        62,
        74
      ],
      [
        "clock",
        "4時〜6時",
        50,
        62,
        74
      ],
      [
        "library",
        "図書館の前",
        50,
        62,
        94
      ],
      [
        "clock",
        "遅刻しないで",
        50,
        62,
        74
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "あ、もう九時五分だ。遅れちゃった…。",
        "h": "あ、もう<ruby>九時五分<rt>くじごふん</rt></ruby>だ。<ruby>遅<rt>おく</rt></ruby>れちゃった…。",
        "vi": "Ôi, 9 giờ 5 rồi. Mình đến muộn mất…",
        "dur": 4.58,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai01-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "あ、ユイ！おはよう。校門の前で待ってたよ。遅刻だよ。",
        "h": "あ、ユイ！おはよう。<ruby>校門<rt>こうもん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で<ruby>待<rt>ま</rt></ruby>ってたよ。<ruby>遅刻<rt>ちこく</rt></ruby>だよ。",
        "vi": "À, Yui! Chào buổi sáng. Tớ đợi cậu trước cổng trường đấy. Muộn rồi đấy.",
        "dur": 7.39,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai01-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "レン、おはよう。バスが遅れたので、遅刻しちゃったの。",
        "h": "レン、おはよう。バスが<ruby>遅<rt>おく</rt></ruby>れたので、<ruby>遅刻<rt>ちこく</rt></ruby>しちゃったの。",
        "vi": "Ren, chào buổi sáng. Vì xe buýt bị trễ nên mình đến muộn mất.",
        "dur": 5.81,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai01-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そうか。下駄箱で上履きを履いてから、教室に入ろう。",
        "h": "そうか。<ruby>下駄箱<rt>げたばこ</rt></ruby>で<ruby>上履<rt>うわば</rt></ruby>きを<ruby>履<rt>は</rt></ruby>いてから、<ruby>教室<rt>きょうしつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ろう。",
        "vi": "Vậy à. Đổi sang dép đi trong trường ở tủ giày xong rồi vào lớp nhé.",
        "dur": 5.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん！あ、廊下や階段を走ってはいけないよね。歩いて上がろう。",
        "h": "うん！あ、<ruby>廊下<rt>ろうか</rt></ruby>や<ruby>階段<rt>かいだん</rt></ruby>を<ruby>走<rt>はし</rt></ruby>ってはいけないよね。<ruby>歩<rt>ある</rt></ruby>いて<ruby>上<rt>あ</rt></ruby>がろう。",
        "vi": "Ừ! À, không được chạy ở hành lang hay cầu thang đúng không. Mình đi bộ lên nhé.",
        "dur": 7.44,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そうだね。あ、宿題は今日までだったけど、ユイ、やった？",
        "h": "そうだね。あ、<ruby>宿題<rt>しゅくだい</rt></ruby>は<ruby>今日<rt>きょう</rt></ruby>までだったけど、ユイ、やった？",
        "vi": "Đúng rồi. À, bài tập về nhà hạn đến hôm nay đấy nhưng Yui làm chưa?",
        "dur": 6.29,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "えっと…昨日遅くまで勉強したのに、かばんに忘れたの！",
        "h": "えっと…<ruby>昨日<rt>きのう</rt></ruby><ruby>遅<rt>おそ</rt></ruby>くまで<ruby>勉強<rt>べんきょう</rt></ruby>したのに、かばんに<ruby>忘<rt>わす</rt></ruby>れたの！",
        "vi": "Ừm… hôm qua học đến khuya rồi vậy mà mình lại quên bỏ vào cặp mất!",
        "dur": 5.66,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai01-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "ええ！本当に？今日はどうしても提出しなければなりませんよ。",
        "h": "ええ！<ruby>本当<rt>ほんとう</rt></ruby>に？<ruby>今日<rt>きょう</rt></ruby>はどうしても<ruby>提出<rt>ていしゅつ</rt></ruby>しなければなりませんよ。",
        "vi": "Hả! Thật sao? Hôm nay nhất định phải nộp bài đấy nhé.",
        "dur": 6.48,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai01-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "だよね。怒られたくないから、すごく心配…。",
        "h": "だよね。<ruby>怒<rt>おこ</rt></ruby>られたくないから、すごく<ruby>心配<rt>しんぱい</rt></ruby>…。",
        "vi": "Đúng vậy. Vì mình không muốn bị mắng nên lo quá đi…",
        "dur": 5.28,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai01-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "大丈夫。授業の後で、職員室で先生に相談したほうがいいと思うよ。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。<ruby>授業<rt>じゅぎょう</rt></ruby>の<ruby>後<rt>あと</rt></ruby>で、<ruby>職員室<rt>しょくいんしつ</rt></ruby>で<ruby>先生<rt>せんせい</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>したほうがいいと<ruby>思<rt>おも</rt></ruby>うよ。",
        "vi": "Không sao đâu. Sau tiết học, tớ nghĩ cậu nên qua phòng giáo viên trao đổi với cô.",
        "dur": 7.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "あの、レン。ペンを貸してください。自分のペンが見つけられないから。",
        "h": "あの、レン。ペンを<ruby>貸<rt>か</rt></ruby>してください。<ruby>自分<rt>じぶん</rt></ruby>のペンが<ruby>見<rt>み</rt></ruby>つけられないから。",
        "vi": "Này Ren. Cho mình mượn bút với. Vì mình không tìm thấy bút của mình.",
        "dur": 7.39,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai01-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "いいよ。どうぞ。このペンでもいい？",
        "h": "いいよ。どうぞ。このペンでもいい？",
        "vi": "Được chứ. Đây này. Bút này được không?",
        "dur": 4.75,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん、ありがとう！",
        "h": "うん、ありがとう！",
        "vi": "Ừ, cảm ơn cậu!",
        "dur": 2.38,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "授業が始まる前に、掲示板を見ておいたほうがいいよ。",
        "h": "<ruby>授業<rt>じゅぎょう</rt></ruby>が<ruby>始<rt>はじ</rt></ruby>まる<ruby>前<rt>まえ</rt></ruby>に、<ruby>掲示板<rt>けいじばん</rt></ruby>を<ruby>見<rt>み</rt></ruby>ておいたほうがいいよ。",
        "vi": "Trước khi tiết học bắt đầu, cậu nên xem qua bảng thông báo đi.",
        "dur": 4.85,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "えっ、何か書いてあるの？ちょっと見に行きたいな。",
        "h": "えっ、<ruby>何<rt>なに</rt></ruby>か<ruby>書<rt>か</rt></ruby>いてあるの？ちょっと<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きたいな。",
        "vi": "Ủa, có viết gì trên đó à? Mình muốn đi xem thử chút.",
        "dur": 5.3,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai01-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "うん。図書館でパソコンを使って調べることができるって書いてあったよ。",
        "h": "うん。<ruby>図書館<rt>としょかん</rt></ruby>でパソコンを<ruby>使<rt>つか</rt></ruby>って<ruby>調<rt>しら</rt></ruby>べることができるって<ruby>書<rt>か</rt></ruby>いてあったよ。",
        "vi": "Ừ. Trên đó ghi là có thể dùng máy tính ở thư viện để tra cứu đấy.",
        "dur": 5.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "そうなんだ！じゃあ、図書館で本を探したり、メモを取ったりしよう。",
        "h": "そうなんだ！じゃあ、<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>本<rt>ほん</rt></ruby>を<ruby>探<rt>さが</rt></ruby>したり、メモを<ruby>取<rt>と</rt></ruby>ったりしよう。",
        "vi": "Thế à! Vậy tụi mình lúc tìm sách ở thư viện, lúc ghi chú lại nhé.",
        "dur": 6.84,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "いいね。先生の説明を聞きながら、ノートに書くとわかりやすいよ。",
        "h": "いいね。<ruby>先生<rt>せんせい</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きながら、ノートに<ruby>書<rt>か</rt></ruby>くとわかりやすいよ。",
        "vi": "Hay đấy. Vừa nghe cô giảng vừa ghi vào vở thì dễ hiểu lắm.",
        "dur": 6.26,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "えへへ。すみません、もう一度言ってください。ゆっくり話してください。ノートに書きたいの。",
        "h": "えへへ。すみません、もう<ruby>一度<rt>いちど</rt></ruby><ruby>言<rt>い</rt></ruby>ってください。ゆっくり<ruby>話<rt>はな</rt></ruby>してください。ノートに<ruby>書<rt>か</rt></ruby>きたいの。",
        "vi": "Hì hì. Xin lỗi, nói lại một lần nữa với. Nói chậm thôi nhé. Mình muốn ghi vào vở.",
        "dur": 9.96,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai01-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "いいよ。ゆっくり言うね。「図書館で、本を、借ります」。",
        "h": "いいよ。ゆっくり<ruby>言<rt>い</rt></ruby>うね。「<ruby>図書館<rt>としょかん</rt></ruby>で、<ruby>本<rt>ほん</rt></ruby>を、<ruby>借<rt>か</rt></ruby>ります」。",
        "vi": "Được. Mình nói chậm nhé. “Ở thư viện, mượn, sách”.",
        "dur": 6.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh2-cau10-ren.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "やっと昼休みだ！食堂でカレーを食べたいな。",
        "h": "やっと<ruby>昼休<rt>ひるやす</rt></ruby>みだ！<ruby>食堂<rt>しょくどう</rt></ruby>でカレーを<ruby>食<rt>た</rt></ruby>べたいな。",
        "vi": "Cuối cùng cũng tới giờ nghỉ trưa! Mình muốn ăn cà-ri ở nhà ăn quá.",
        "dur": 4.75,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau01-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "レン、一緒に食堂へ行かない？混む前に並ぼう。",
        "h": "レン、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>食堂<rt>しょくどう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>かない？<ruby>混<rt>こ</rt></ruby>む<ruby>前<rt>まえ</rt></ruby>に<ruby>並<rt>なら</rt></ruby>ぼう。",
        "vi": "Ren, cùng xuống nhà ăn không? Mình xếp hàng trước khi đông đi.",
        "dur": 5.59,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau02-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "いいね！もし席が空いていたら、窓の近くに座ろうよ。",
        "h": "いいね！もし<ruby>席<rt>せき</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いていたら、<ruby>窓<rt>まど</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くに<ruby>座<rt>すわ</rt></ruby>ろうよ。",
        "vi": "Hay đấy! Nếu còn chỗ trống thì ngồi gần cửa sổ nhé.",
        "dur": 5.54,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau03-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん！食べ終わってから、お皿を片付けようね。",
        "h": "うん！<ruby>食<rt>た</rt></ruby>べ<ruby>終<rt>お</rt></ruby>わってから、お<ruby>皿<rt>さら</rt></ruby>を<ruby>片付<rt>かたづ</rt></ruby>けようね。",
        "vi": "Ừ! Ăn xong rồi tụi mình cùng dọn khay đĩa nhé.",
        "dur": 5.23,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau04-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "あれ、ユイ、少し顔色が悪いよ。大丈夫？",
        "h": "あれ、ユイ、<ruby>少<rt>すこ</rt></ruby>し<ruby>顔色<rt>かおいろ</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いよ。<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>？",
        "vi": "Ơ, Yui, sắc mặt cậu hơi kém đấy. Cậu ổn không?",
        "dur": 5.5,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai01-canh3-cau05-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "ちょっと頭が痛いけど、昼ご飯を食べたら元気になると思う。",
        "h": "ちょっと<ruby>頭<rt>あたま</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>いけど、<ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたら<ruby>元気<rt>げんき</rt></ruby>になると<ruby>思<rt>おも</rt></ruby>う。",
        "vi": "Mình hơi đau đầu một chút nhưng ăn trưa xong chắc sẽ khỏe lại thôi.",
        "dur": 5.69,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau06-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "いいなあ。一つ食べてもいい？",
        "h": "いいなあ。<ruby>一<rt>ひと</rt></ruby>つ<ruby>食<rt>た</rt></ruby>べてもいい？",
        "vi": "Thích thật. Mình ăn một miếng được không?",
        "dur": 3.58,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau07-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "いいよ。じゃあ、私もレンのお弁当を食べたいな。",
        "h": "いいよ。じゃあ、<ruby>私<rt>わたし</rt></ruby>もレンのお<ruby>弁当<rt>べんとう</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたいな。",
        "vi": "Được chứ. Vậy mình cũng muốn ăn cơm hộp của Ren.",
        "dur": 5.62,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau08-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "無理しないで。午後も痛かったら、保健室で休んでもいいんだよ。",
        "h": "<ruby>無理<rt>むり</rt></ruby>しないで。<ruby>午後<rt>ごご</rt></ruby>も<ruby>痛<rt>いた</rt></ruby>かったら、<ruby>保健室<rt>ほけんしつ</rt></ruby>で<ruby>休<rt>やす</rt></ruby>んでもいいんだよ。",
        "vi": "Đừng cố quá nhé. Nếu chiều vẫn đau thì cậu xuống phòng y tế nghỉ cũng được đấy.",
        "dur": 6.0,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh3-cau09-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "ありがとう、レン。優しくて助かるよ。",
        "h": "ありがとう、レン。<ruby>優<rt>やさ</rt></ruby>しくて<ruby>助<rt>たす</rt></ruby>かるよ。",
        "vi": "Cảm ơn Ren nhé. Cậu tốt bụng quá, đỡ cho mình nhiều lắm.",
        "dur": 4.78,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh3-cau10-yui.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "ああ、今日の授業、やっと終わった。休みたい…。",
        "h": "ああ、<ruby>今日<rt>きょう</rt></ruby>の<ruby>授業<rt>じゅぎょう</rt></ruby>、やっと<ruby>終<rt>お</rt></ruby>わった。<ruby>休み<rt>やすみ</rt></ruby>たい…。",
        "vi": "Haizz, giờ học hôm nay cuối cùng cũng xong. Mình muốn nghỉ…",
        "dur": 5.62,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai01-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "ユイ、宿題のことは職員室の先生に言った？",
        "h": "ユイ、<ruby>宿題<rt>しゅくだい</rt></ruby>のことは<ruby>職員室<rt>しょくいんしつ</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>に<ruby>言<rt>い</rt></ruby>った？",
        "vi": "Yui, chuyện bài tập cậu nói với cô ở phòng giáo viên chưa?",
        "dur": 4.42,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん、言ったよ。先生は「明日、提出してください」と言いました。",
        "h": "うん、<ruby>言<rt>い</rt></ruby>ったよ。<ruby>先生<rt>せんせい</rt></ruby>は「<ruby>明日<rt>あした</rt></ruby>、<ruby>提出<rt>ていしゅつ</rt></ruby>してください」と<ruby>言<rt>い</rt></ruby>いました。",
        "vi": "Ừ, mình nói rồi. Cô đã bảo là 'Ngày mai hãy nộp nhé'.",
        "dur": 7.46,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "よかった！じゃあ、家へ帰ってから、すぐ宿題をしなきゃね。",
        "h": "よかった！じゃあ、<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ってから、すぐ<ruby>宿題<rt>しゅくだい</rt></ruby>をしなきゃね。",
        "vi": "May quá! Vậy về nhà xong là phải làm bài tập ngay đấy nhé.",
        "dur": 6.1,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。でも、今日は放課後に校庭に集まらなければならないんだよ。",
        "h": "うん。でも、<ruby>今日<rt>きょう</rt></ruby>は<ruby>放課後<rt>ほうかご</rt></ruby>に<ruby>校庭<rt>こうてい</rt></ruby>に<ruby>集<rt>あつ</rt></ruby>まらなければならないんだよ。",
        "vi": "Ừ. Nhưng hôm nay sau giờ học mình phải tập trung ở sân trường cơ.",
        "dur": 6.82,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai01-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "あ、運動場で走る部活だったね。終わったら図書館で勉強しようか。",
        "h": "あ、<ruby>運動場<rt>うんどうじょう</rt></ruby>で<ruby>走<rt>はし</rt></ruby>る<ruby>部活<rt>ぶかつ</rt></ruby>だったね。<ruby>終<rt>お</rt></ruby>わったら<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しようか。",
        "vi": "À, là câu lạc bộ chạy ở sân vận động nhỉ. Xong rồi tụi mình học ở thư viện nhé?",
        "dur": 6.62,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "そう？ありがとう！四時からなら行けると思う。",
        "h": "そう？ありがとう！<ruby>四時<rt>よじ</rt></ruby>からなら<ruby>行<rt>い</rt></ruby>けると<ruby>思<rt>おも</rt></ruby>う。",
        "vi": "Vậy á? Cảm ơn cậu! Nếu từ 4 giờ thì mình nghĩ đi được.",
        "dur": 5.95,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai01-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "うん、四時から六時まで勉強しよう。その後で、一緒に校門から帰ろう。",
        "h": "うん、<ruby>四時<rt>よじ</rt></ruby>から<ruby>六時<rt>ろくじ</rt></ruby>まで<ruby>勉強<rt>べんきょう</rt></ruby>しよう。その<ruby>後<rt>あと</rt></ruby>で、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>校門<rt>こうもん</rt></ruby>から<ruby>帰<rt>かえ</rt></ruby>ろう。",
        "vi": "Ừ, học từ 4 giờ đến 6 giờ nhé. Sau đó cùng ra cổng trường về nhé.",
        "dur": 7.49,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai01-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "じゃあ、図書館の前で待ってるね。",
        "h": "じゃあ、<ruby>図書館<rt>としょかん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で<ruby>待<rt>ま</rt></ruby>ってるね。",
        "vi": "Vậy mình chờ trước thư viện nhé.",
        "dur": 3.46,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "わかった。ユイ、明日は遅刻しないでね！",
        "h": "わかった。ユイ、<ruby>明日<rt>あした</rt></ruby>は<ruby>遅刻<rt>ちこく</rt></ruby>しないでね！",
        "vi": "Rồi. Yui, mai đừng đi muộn nhé!",
        "dur": 4.63,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai01-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 2,
    "id": "l2",
    "title": "Konbini",
    "sub": "コンビニの夜 — buổi tối ở konbini",
    "scenes": [
      {
        "t": "Đói bụng, vào konbini",
        "jp": "コンビニへ",
        "short": "Vào konbini",
        "setting": "konbini",
        "sign": "コンビニ",
        "time": "evening"
      },
      {
        "t": "Chọn đồ ăn, hỏi giá",
        "jp": "お弁当と値段",
        "short": "Chọn đồ",
        "setting": "shelves",
        "sign": "お弁当",
        "time": "night"
      },
      {
        "t": "Thanh toán, hâm nóng",
        "jp": "レジで",
        "short": "Thanh toán",
        "setting": "counter",
        "sign": "レジ",
        "time": "night"
      },
      {
        "t": "Gửi hàng, rút tiền",
        "jp": "荷物とATM",
        "short": "Gửi hàng",
        "setting": "post",
        "sign": "宅配便",
        "time": "night"
      }
    ],
    "props": [
      [
        "bento",
        "晩ご飯",
        50,
        74,
        92
      ],
      [
        "home",
        "コンビニ",
        50,
        74,
        92
      ],
      [
        "bento",
        "お弁当",
        50,
        74,
        92
      ],
      [
        "clock",
        "夜・割引",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "傘",
        50,
        74,
        92
      ],
      [
        "rain",
        "傘",
        50,
        74,
        92
      ],
      [
        "phone",
        "傘・電池",
        50,
        74,
        92
      ],
      [
        "bento",
        "弁当",
        50,
        74,
        92
      ],
      [
        "heart",
        "いらっしゃいませ",
        50,
        74,
        92
      ],
      [
        "bento",
        "棚",
        50,
        74,
        92
      ],
      [
        "karaage",
        "肉・魚の弁当",
        50,
        74,
        92
      ],
      [
        "karaage",
        "割引",
        50,
        74,
        92
      ],
      [
        "onigiri",
        "おにぎり",
        50,
        74,
        92
      ],
      [
        "onigiri",
        "魚・卵",
        50,
        74,
        92
      ],
      [
        "heart",
        "菓子",
        50,
        74,
        92
      ],
      [
        "coffee",
        "飲み物",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "傘はどこ？",
        50,
        74,
        92
      ],
      [
        "battery",
        "電池",
        50,
        74,
        92
      ],
      [
        "money",
        "いくら？",
        50,
        74,
        92
      ],
      [
        "money",
        "財布",
        50,
        74,
        92
      ],
      [
        "home",
        "財布を忘れた",
        50,
        74,
        92
      ],
      [
        "card",
        "カードで払う",
        50,
        74,
        92
      ],
      [
        "card",
        "カード",
        50,
        74,
        92
      ],
      [
        "bento",
        "温めますか",
        50,
        74,
        92
      ],
      [
        "bento",
        "温めてください",
        50,
        74,
        92
      ],
      [
        "bag",
        "袋",
        50,
        74,
        92
      ],
      [
        "bag",
        "袋は要りません",
        50,
        74,
        92
      ],
      [
        "card",
        "ポイント",
        50,
        74,
        92
      ],
      [
        "doc",
        "レシート",
        50,
        74,
        92
      ],
      [
        "box",
        "荷物",
        50,
        74,
        92
      ],
      [
        "box",
        "荷物を送りたい",
        50,
        74,
        92
      ],
      [
        "doc",
        "名前",
        50,
        74,
        92
      ],
      [
        "box",
        "値段",
        50,
        74,
        92
      ],
      [
        "doc",
        "コピー",
        50,
        74,
        92
      ],
      [
        "doc",
        "コピー機",
        50,
        74,
        92
      ],
      [
        "money",
        "お釣り",
        50,
        74,
        92
      ],
      [
        "card",
        "ATM",
        50,
        74,
        92
      ],
      [
        "onigiri",
        "おにぎり",
        50,
        74,
        92
      ],
      [
        "onigiri",
        "美味しい！",
        50,
        74,
        92
      ],
      [
        "heart",
        "また明日",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "ああ、晩ご飯を食べたい。まだ食べてないの。",
        "h": "ああ、<ruby>晩ご飯<rt>ばんごはん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたい。まだ<ruby>食<rt>た</rt></ruby>べてないの。",
        "vi": "Haizz, mình muốn ăn tối. Mình chưa ăn nữa.",
        "dur": 5.3,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai02-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "じゃあ、コンビニに行こう。近くに新しいコンビニがあるよ。",
        "h": "じゃあ、コンビニに<ruby>行<rt>い</rt></ruby>こう。<ruby>近<rt>ちか</rt></ruby>くに<ruby>新しい<rt>あたらしい</rt></ruby>コンビニがあるよ。",
        "vi": "Vậy đi konbini đi. Gần đây có konbini mới đấy.",
        "dur": 5.69,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "いいね！コンビニの弁当、安くて美味しいよね。",
        "h": "いいね！コンビニの<ruby>弁当<rt>べんとう</rt></ruby>、<ruby>安<rt>やす</rt></ruby>くて<ruby>美味<rt>おい</rt></ruby>しいよね。",
        "vi": "Hay đấy! Cơm hộp konbini rẻ mà ngon nhỉ.",
        "dur": 5.57,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "うん。夜は割引があるので、一緒に見に行きませんか。",
        "h": "うん。<ruby>夜<rt>よる</rt></ruby>は<ruby>割引<rt>わりびき</rt></ruby>があるので、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きませんか。",
        "vi": "Ừ. Vì buổi tối có giảm giá nên cùng đi xem với mình không?",
        "dur": 5.52,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "そう？じゃあ、早く行こう！傘も買いたいな。",
        "h": "そう？じゃあ、<ruby>早<rt>はや</rt></ruby>く<ruby>行<rt>い</rt></ruby>こう！<ruby>傘<rt>かさ</rt></ruby>も<ruby>買<rt>か</rt></ruby>いたいな。",
        "vi": "Vậy á? Thế đi nhanh thôi! Mình cũng muốn mua ô nữa.",
        "dur": 6.12,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai02-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "傘？どうして？",
        "h": "<ruby>傘<rt>かさ</rt></ruby>？どうして？",
        "vi": "Ô á? Sao vậy?",
        "dur": 2.81,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん、傘がほしいの。電池も要るんだ。",
        "h": "うん、<ruby>傘<rt>かさ</rt></ruby>がほしいの。<ruby>電池<rt>でんち</rt></ruby>も<ruby>要<rt>い</rt></ruby>るんだ。",
        "vi": "Ừ, mình muốn có ô. Mình cũng cần pin nữa.",
        "dur": 4.75,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "わかった。まず弁当を選ぼう。",
        "h": "わかった。まず<ruby>弁当<rt>べんとう</rt></ruby>を<ruby>選<rt>えら</rt></ruby>ぼう。",
        "vi": "Rồi. Trước tiên chọn cơm hộp đã.",
        "dur": 3.89,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "いらっしゃいませ、って店員さんが言ったね。",
        "h": "いらっしゃいませ、って<ruby>店員<rt>てんいん</rt></ruby>さんが<ruby>言<rt>い</rt></ruby>ったね。",
        "vi": "Nhân viên vừa nói “irasshaimase” kìa.",
        "dur": 4.06,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "うん。ユイ、弁当はあっちの棚だよ。",
        "h": "うん。ユイ、<ruby>弁当<rt>べんとう</rt></ruby>はあっちの<ruby>棚<rt>たな</rt></ruby>だよ。",
        "vi": "Ừ. Yui, cơm hộp ở kệ đằng kia kìa.",
        "dur": 4.54,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "わあ、弁当が多い！肉の弁当と、魚の弁当、どっちがいいかな。",
        "h": "わあ、<ruby>弁当<rt>べんとう</rt></ruby>が<ruby>多<rt>おお</rt></ruby>い！<ruby>肉<rt>にく</rt></ruby>の<ruby>弁当<rt>べんとう</rt></ruby>と、<ruby>魚<rt>さかな</rt></ruby>の<ruby>弁当<rt>べんとう</rt></ruby>、どっちがいいかな。",
        "vi": "Wow, nhiều cơm hộp quá! Cơm thịt với cơm cá, chọn cái nào đây.",
        "dur": 7.49,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai02-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "肉のほうが安いよ。ほら、割引があるよ。",
        "h": "<ruby>肉<rt>にく</rt></ruby>のほうが<ruby>安い<rt>やすい</rt></ruby>よ。ほら、<ruby>割引<rt>わりびき</rt></ruby>があるよ。",
        "vi": "Thịt rẻ hơn đấy. Nhìn này, có giảm giá.",
        "dur": 4.9,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "そうだ！じゃあ、これにする。おにぎりも一つほしいな。",
        "h": "そうだ！じゃあ、これにする。おにぎりも<ruby>一つ<rt>ひとつ</rt></ruby>ほしいな。",
        "vi": "Đúng rồi! Vậy mình lấy cái này. Mình cũng muốn một cơm nắm nữa.",
        "dur": 6.53,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "おにぎりは魚と卵があるよ。ユイはどっち？",
        "h": "おにぎりは<ruby>魚<rt>さかな</rt></ruby>と<ruby>卵<rt>たまご</rt></ruby>があるよ。ユイはどっち？",
        "vi": "Cơm nắm có cá với trứng đấy. Yui chọn cái nào?",
        "dur": 4.7,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "魚がいい。あ、菓子も食べたい…。でも、たくさん食べたら…。",
        "h": "<ruby>魚<rt>さかな</rt></ruby>がいい。あ、<ruby>菓子<rt>かし</rt></ruby>も<ruby>食<rt>た</rt></ruby>べたい…。でも、たくさん<ruby>食<rt>た</rt></ruby>べたら…。",
        "vi": "Cá đi. À, mình cũng muốn ăn bánh kẹo… Nhưng ăn nhiều thì…",
        "dur": 7.39,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai02-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "大丈夫、今日は勉強したから。飲み物は？",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>、<ruby>今日<rt>きょう</rt></ruby>は<ruby>勉強<rt>べんきょう</rt></ruby>したから。<ruby>飲み物<rt>のみもの</rt></ruby>は？",
        "vi": "Không sao, hôm nay cậu học rồi mà. Đồ uống thì sao?",
        "dur": 5.04,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "お茶をください。あ、すみません、傘はどこですか。",
        "h": "お<ruby>茶<rt>ちゃ</rt></ruby>をください。あ、すみません、<ruby>傘<rt>かさ</rt></ruby>はどこですか。",
        "vi": "Cho mình trà. À, xin lỗi, ô ở đâu vậy ạ?",
        "dur": 5.81,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "店員さんが「入口の近くです」って。電池もそこだよ。",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんが「<ruby>入口<rt>いりぐち</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くです」って。<ruby>電池<rt>でんち</rt></ruby>もそこだよ。",
        "vi": "Nhân viên bảo “ở gần cửa vào”. Pin cũng ở đó đấy.",
        "dur": 5.64,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "ありがとう。じゃあ、レジに行こう。全部でいくらかな。",
        "h": "ありがとう。じゃあ、レジに<ruby>行<rt>い</rt></ruby>こう。<ruby>全部<rt>ぜんぶ</rt></ruby>でいくらかな。",
        "vi": "Cảm ơn cậu. Vậy ra quầy tính tiền thôi. Tất cả bao nhiêu nhỉ.",
        "dur": 6.36,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "千円ぐらいかな。ユイ、財布はある？",
        "h": "<ruby>千円<rt>せんえん</rt></ruby>ぐらいかな。ユイ、<ruby>財布<rt>さいふ</rt></ruby>はある？",
        "vi": "Khoảng một nghìn yên nhỉ. Yui có ví không?",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "えっ…財布を忘れちゃった！どうしよう。",
        "h": "えっ…<ruby>財布<rt>さいふ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れちゃった！どうしよう。",
        "vi": "Hả… mình quên ví mất rồi! Làm sao bây giờ.",
        "dur": 4.78,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai02-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "大丈夫。カードで払えるよ。カードはあるでしょ。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。カードで<ruby>払<rt>はら</rt></ruby>えるよ。カードはあるでしょ。",
        "vi": "Không sao. Trả bằng thẻ được mà. Cậu có thẻ đúng không.",
        "dur": 5.59,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "あ、そうだった！よかった。すみません、カードで払えますか。",
        "h": "あ、そうだった！よかった。すみません、カードで<ruby>払<rt>はら</rt></ruby>えますか。",
        "vi": "À đúng rồi! May quá. Xin lỗi, trả bằng thẻ được không ạ?",
        "dur": 7.32,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "店員さんが「温めましょうか」って聞いてるよ。",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんが「<ruby>温<rt>あたた</rt></ruby>めましょうか」って<ruby>聞<rt>き</rt></ruby>いてるよ。",
        "vi": "Nhân viên đang hỏi 'Có hâm nóng giúp quý khách không?' đấy.",
        "dur": 4.01,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "はい、温めてください。割り箸も一本いただけますか。電子マネーで払ってもいいですか。",
        "h": "はい、<ruby>温<rt>あたた</rt></ruby>めてください。<ruby>割<rt>わ</rt></ruby>り<ruby>箸<rt>ばし</rt></ruby>も<ruby>一本<rt>いっぽん</rt></ruby>いただけますか。<ruby>電子<rt>でんし</rt></ruby>マネーで<ruby>払<rt>はら</rt></ruby>ってもいいですか。",
        "vi": "Vâng, hâm nóng giúp tôi ạ. Cho tôi thêm một đôi đũa dùng một lần nữa nhé. Trả bằng tiền điện tử được không ạ?",
        "dur": 9.29,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "袋はどうする？かばんは大きい？",
        "h": "<ruby>袋<rt>ふくろ</rt></ruby>はどうする？かばんは<ruby>大きい<rt>おおきい</rt></ruby>？",
        "vi": "Túi thì sao? Cặp của cậu to không?",
        "dur": 4.01,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "入るよ。袋は要りません。ポイントカードもありません。",
        "h": "<ruby>入<rt>はい</rt></ruby>るよ。<ruby>袋<rt>ふくろ</rt></ruby>は<ruby>要<rt>い</rt></ruby>りません。ポイントカードもありません。",
        "vi": "Được. Mình không cần túi. Thẻ điểm mình cũng không có.",
        "dur": 6.53,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "じゃあ、作ったほうがいいよ。ポイントがたくさんになるから。",
        "h": "じゃあ、<ruby>作<rt>つく</rt></ruby>ったほうがいいよ。ポイントがたくさんになるから。",
        "vi": "Vậy nên làm đi. Điểm sẽ nhiều lên đấy.",
        "dur": 5.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "そうだね。明日作る。レシートをください。",
        "h": "そうだね。<ruby>明日<rt>あした</rt></ruby><ruby>作<rt>つく</rt></ruby>る。レシートをください。",
        "vi": "Ừ nhỉ. Mai mình làm. Cho mình hóa đơn với.",
        "dur": 5.81,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "はい、温めたよ。あ、ユイ、荷物も送るんじゃなかった？",
        "h": "はい、<ruby>温<rt>あたた</rt></ruby>めたよ。あ、ユイ、<ruby>荷物<rt>にもつ</rt></ruby>も<ruby>送<rt>おく</rt></ruby>るんじゃなかった？",
        "vi": "Rồi, hâm nóng xong rồi. À Yui, cậu còn gửi hàng nữa đúng không?",
        "dur": 6.38,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "そうそう！友達に本を送りたいの。荷物を送りたいです。",
        "h": "そうそう！<ruby>友達<rt>ともだち</rt></ruby>に<ruby>本<rt>ほん</rt></ruby>を<ruby>送<rt>おく</rt></ruby>りたいの。<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>送<rt>おく</rt></ruby>りたいです。",
        "vi": "Đúng đúng! Mình muốn gửi sách cho bạn. Mình muốn gửi kiện hàng ạ.",
        "dur": 7.22,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "名前を書くんだよ。",
        "h": "<ruby>名前<rt>なまえ</rt></ruby>を<ruby>書く<rt>かく</rt></ruby>んだよ。",
        "vi": "Viết tên lên đấy.",
        "dur": 2.14,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "名前だけ？値段はいくら？",
        "h": "<ruby>名前<rt>なまえ</rt></ruby>だけ？<ruby>値段<rt>ねだん</rt></ruby>はいくら？",
        "vi": "Chỉ tên thôi à? Giá bao nhiêu vậy?",
        "dur": 4.01,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "うん。明日届くって。あと、コピーもしたいんでしょ。",
        "h": "うん。<ruby>明日<rt>あした</rt></ruby><ruby>届<rt>とど</rt></ruby>くって。あと、コピーもしたいんでしょ。",
        "vi": "Ừ. Mai sẽ tới đấy. Với lại cậu còn muốn photocopy nữa đúng không.",
        "dur": 6.14,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん、コピー機でレポートを印刷したいの。コピー機はあそこだね。",
        "h": "うん、コピー<ruby>機<rt>き</rt></ruby>でレポートを<ruby>印刷<rt>いんさつ</rt></ruby>したいの。コピー<ruby>機<rt>き</rt></ruby>はあそこだね。",
        "vi": "Ừ, mình muốn in báo cáo bằng máy photo. Máy photo ở đằng kia nhỉ.",
        "dur": 6.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "一枚十円だよ。お釣りも出るよ。",
        "h": "<ruby>一枚<rt>いちまい</rt></ruby><ruby>十円<rt>じゅうえん</rt></ruby>だよ。お<ruby>釣<rt>つ</rt></ruby>りも<ruby>出<rt>だ</rt></ruby>るよ。",
        "vi": "Một tờ mười yên đấy. Tiền thừa cũng ra đấy.",
        "dur": 4.03,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "できた！あ、ATMも使いたいな。",
        "h": "できた！あ、ATMも<ruby>使<rt>つか</rt></ruby>いたいな。",
        "vi": "Xong rồi! À, mình cũng muốn dùng ATM nữa.",
        "dur": 4.7,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "じゃあ、まず食べてからにしよう。おにぎりが冷たくなるよ。",
        "h": "じゃあ、まず<ruby>食<rt>た</rt></ruby>べてからにしよう。おにぎりが<ruby>冷<rt>つめ</rt></ruby>たくなるよ。",
        "vi": "Vậy ăn trước đã nhé. Cơm nắm nguội mất đấy.",
        "dur": 5.66,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai02-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん！いただきます。あ、このおにぎり、すごく美味しい！",
        "h": "うん！いただきます。あ、このおにぎり、すごく<ruby>美味<rt>おい</rt></ruby>しい！",
        "vi": "Ừ! Mời ăn nhé. À, cơm nắm này ngon cực kỳ!",
        "dur": 6.96,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "よかった。じゃあ、明日も一緒に来ようね。",
        "h": "よかった。じゃあ、<ruby>明日<rt>あした</rt></ruby>も<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>来<rt>こ</rt></ruby>ようね。",
        "vi": "May quá. Vậy mai cũng cùng đến nhé.",
        "dur": 4.78,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai02-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 3,
    "id": "l3",
    "title": "Đi lại",
    "sub": "駅で迷子 — lạc ở nhà ga",
    "scenes": [
      {
        "t": "Ở ga, hỏi đường",
        "jp": "駅で",
        "short": "Ở nhà ga",
        "setting": "station",
        "sign": "駅",
        "time": "morning"
      },
      {
        "t": "Mua vé, lên tàu",
        "jp": "切符と電車",
        "short": "Lên tàu",
        "setting": "train",
        "sign": "電車",
        "time": "morning"
      },
      {
        "t": "Chuyển tàu, đi lạc",
        "jp": "乗り換え",
        "short": "Chuyển tàu",
        "setting": "platform",
        "sign": "乗り換え",
        "time": "day"
      },
      {
        "t": "Taxi về nhà",
        "jp": "タクシーで帰る",
        "short": "Taxi",
        "setting": "street",
        "sign": "タクシー",
        "time": "evening"
      }
    ],
    "props": [
      [
        "map",
        "駅はどこ？",
        50,
        74,
        92
      ],
      [
        "map",
        "右に曲がる",
        50,
        74,
        92
      ],
      [
        "map",
        "角",
        50,
        74,
        92
      ],
      [
        "map",
        "橋",
        50,
        74,
        92
      ],
      [
        "bus",
        "バス",
        50,
        74,
        92
      ],
      [
        "train",
        "電車",
        50,
        74,
        92
      ],
      [
        "ticket",
        "切符",
        50,
        74,
        92
      ],
      [
        "ticket",
        "定期券",
        50,
        74,
        92
      ],
      [
        "ticket",
        "改札",
        50,
        74,
        92
      ],
      [
        "clock",
        "時刻表",
        50,
        74,
        92
      ],
      [
        "train",
        "三番線",
        50,
        74,
        92
      ],
      [
        "bag",
        "荷物",
        50,
        74,
        92
      ],
      [
        "train",
        "電車が来た",
        50,
        74,
        92
      ],
      [
        "heart",
        "座席",
        50,
        74,
        92
      ],
      [
        "sun",
        "窓",
        50,
        74,
        92
      ],
      [
        "train",
        "乗り換え",
        50,
        74,
        92
      ],
      [
        "map",
        "案内",
        50,
        74,
        92
      ],
      [
        "train",
        "地下鉄",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "傘を忘れた",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "忘れ物",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "次の駅",
        50,
        74,
        92
      ],
      [
        "clock",
        "公園",
        50,
        74,
        92
      ],
      [
        "clock",
        "五時まで",
        50,
        74,
        92
      ],
      [
        "map",
        "道",
        50,
        74,
        92
      ],
      [
        "map",
        "交差点",
        50,
        74,
        92
      ],
      [
        "map",
        "右・左",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "傘",
        50,
        74,
        92
      ],
      [
        "map",
        "歩いて十分",
        50,
        74,
        92
      ],
      [
        "heart",
        "公園",
        50,
        74,
        92
      ],
      [
        "clock",
        "六時",
        50,
        74,
        92
      ],
      [
        "bus",
        "タクシー",
        50,
        74,
        92
      ],
      [
        "phone",
        "タクシーを呼ぶ",
        50,
        74,
        92
      ],
      [
        "bus",
        "タクシー",
        50,
        74,
        92
      ],
      [
        "map",
        "どちらまで？",
        50,
        74,
        92
      ],
      [
        "home",
        "駅前",
        50,
        74,
        92
      ],
      [
        "money",
        "料金",
        50,
        74,
        92
      ],
      [
        "bus",
        "止めてください",
        50,
        74,
        92
      ],
      [
        "home",
        "着いた",
        50,
        74,
        92
      ],
      [
        "heart",
        "また行こう",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "忘れないで",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、今日は公園に行く日だよね。駅はどこ？",
        "h": "レン、<ruby>今日<rt>きょう</rt></ruby>は<ruby>公園<rt>こうえん</rt></ruby>に<ruby>行く<rt>いく</rt></ruby><ruby>日<rt>ひ</rt></ruby>だよね。<ruby>駅<rt>えき</rt></ruby>はどこ？",
        "vi": "Ren, hôm nay là ngày đi công viên đúng không. Ga ở đâu vậy?",
        "dur": 5.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "まっすぐ行って、信号を右に曲がると駅だよ。",
        "h": "まっすぐ<ruby>行<rt>い</rt></ruby>って、<ruby>信号<rt>しんごう</rt></ruby>を<ruby>右<rt>みぎ</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がると<ruby>駅<rt>えき</rt></ruby>だよ。",
        "vi": "Đi thẳng rồi rẽ phải ở đèn giao thông là tới ga đấy.",
        "dur": 4.27,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "信号の角にコンビニがあるね。あそこを曲がるの？",
        "h": "<ruby>信号<rt>しんごう</rt></ruby>の<ruby>角<rt>かど</rt></ruby>にコンビニがあるね。あそこを<ruby>曲<rt>ま</rt></ruby>がるの？",
        "vi": "Ở góc đèn giao thông có konbini nhỉ. Rẽ ở đó hả?",
        "dur": 5.54,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そう。橋を渡ったら、すぐ駅の入口だよ。",
        "h": "そう。<ruby>橋<rt>はし</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>ったら、すぐ<ruby>駅<rt>えき</rt></ruby>の<ruby>入口<rt>いりぐち</rt></ruby>だよ。",
        "vi": "Đúng rồi. Qua cầu là tới ngay cửa vào ga.",
        "dur": 5.02,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "わかった。電車は速いけど、バスのほうが安いよね。",
        "h": "わかった。<ruby>電車<rt>でんしゃ</rt></ruby>は<ruby>速<rt>はや</rt></ruby>いけど、バスのほうが<ruby>安<rt>やす</rt></ruby>いよね。",
        "vi": "Hiểu rồi. Tàu thì nhanh nhưng xe buýt rẻ hơn nhỉ.",
        "dur": 6.05,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "うん。でも今日は時間が大切だから、電車にしよう。",
        "h": "うん。でも<ruby>今日<rt>きょう</rt></ruby>は<ruby>時間<rt>じかん</rt></ruby>が<ruby>大切<rt>たいせつ</rt></ruby>だから、<ruby>電車<rt>でんしゃ</rt></ruby>にしよう。",
        "vi": "Ừ. Nhưng hôm nay thời gian quan trọng nên đi tàu nhé.",
        "dur": 5.59,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "切符はどこで買えますか。あそこ？",
        "h": "<ruby>切符<rt>きっぷ</rt></ruby>はどこで<ruby>買<rt>か</rt></ruby>えますか。あそこ？",
        "vi": "Vé mua ở đâu được ạ? Ở đằng kia ạ?",
        "dur": 4.34,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そう。ユイは定期券があるでしょ。",
        "h": "そう。ユイは<ruby>定期券<rt>ていきけん</rt></ruby>があるでしょ。",
        "vi": "Đúng rồi. Yui có vé tháng đúng không.",
        "dur": 3.84,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "あ、ICカードがある！これにチャージしてから改札口を通ろう。",
        "h": "あ、ICカードがある！これにチャージしてから<ruby>改札口<rt>かいさつぐち</rt></ruby>を<ruby>通<rt>とお</rt></ruby>ろう。",
        "vi": "À, có thẻ IC rồi! Nạp tiền vào thẻ xong rồi đi qua cửa soát vé nhé.",
        "dur": 6.74,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "何番線か、時刻表を見よう。",
        "h": "<ruby>何番線<rt>なんばんせん</rt></ruby>か、<ruby>時刻表<rt>じこくひょう</rt></ruby>を<ruby>見<rt>み</rt></ruby>よう。",
        "vi": "Xem bảng giờ tàu xem sân ga số mấy nào.",
        "dur": 3.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "公園の駅は三番線ホームだって。五時までに着くことができるよ。",
        "h": "<ruby>公園<rt>こうえん</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>は<ruby>三番線<rt>さんばんせん</rt></ruby>ホームだって。<ruby>五時<rt>ごじ</rt></ruby>までに<ruby>着<rt>つ</rt></ruby>くことができるよ。",
        "vi": "Ga công viên ở sân ga đường ray số 3 đấy. Có thể tới trước 5 giờ đấy.",
        "dur": 6.89,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "あと五分だね。ホームで待とう。荷物は大丈夫？",
        "h": "あと<ruby>五分<rt>ごふん</rt></ruby>だね。ホームで<ruby>待<rt>ま</rt></ruby>とう。<ruby>荷物<rt>にもつ</rt></ruby>は<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>？",
        "vi": "Còn năm phút nữa nhỉ. Chờ ở sân ga thôi. Hành lý ổn không?",
        "dur": 5.81,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "大丈夫。あ、電車が来た！座席はあるかな。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。あ、<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>来<rt>き</rt></ruby>た！<ruby>座席<rt>ざせき</rt></ruby>はあるかな。",
        "vi": "Ổn mà. À, tàu đến rồi! Có ghế không nhỉ.",
        "dur": 6.29,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai03-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "あそこがいいよ。ユイ、どうぞ。",
        "h": "あそこがいいよ。ユイ、どうぞ。",
        "vi": "Chỗ kia được đấy. Yui, mời ngồi.",
        "dur": 3.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "ありがとう。レンもどうぞ。窓が大きくて明るいね。",
        "h": "ありがとう。レンもどうぞ。<ruby>窓<rt>まど</rt></ruby>が<ruby>大<rt>おお</rt></ruby>きくて<ruby>明るい<rt>あかるい</rt></ruby>ね。",
        "vi": "Cảm ơn cậu. Ren cũng ngồi đi. Cửa sổ to mà sáng nhỉ.",
        "dur": 6.55,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "うん。次は乗り換えの駅だよ。降りる準備をしてね。",
        "h": "うん。<ruby>次<rt>つぎ</rt></ruby>は<ruby>乗り換<rt>のりか</rt></ruby>えの<ruby>駅<rt>えき</rt></ruby>だよ。<ruby>降<rt>お</rt></ruby>りる<ruby>準備<rt>じゅんび</rt></ruby>をしてね。",
        "vi": "Ừ. Ga tiếp theo là ga chuyển tàu đấy. Chuẩn bị xuống nhé.",
        "dur": 5.81,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "乗り換えはどこですか。案内はどこ？",
        "h": "<ruby>乗り換<rt>のりか</rt></ruby>えはどこですか。<ruby>案内<rt>あんない</rt></ruby>はどこ？",
        "vi": "Chuyển tàu ở đâu ạ? Bảng hướng dẫn ở đâu vậy?",
        "dur": 4.56,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai03-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "あっちだよ。駅で地下鉄の線に乗り換えるんだ。",
        "h": "あっちだよ。<ruby>駅<rt>えき</rt></ruby>で<ruby>地下鉄<rt>ちかてつ</rt></ruby>の<ruby>線<rt>せん</rt></ruby>に<ruby>乗り換<rt>のりか</rt></ruby>えるんだ。",
        "vi": "Đằng kia kìa. Ở ga đó mình chuyển sang tuyến tàu điện ngầm đấy.",
        "dur": 4.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "えっ、待って。私の傘、電車に忘れちゃった！",
        "h": "えっ、<ruby>待<rt>ま</rt></ruby>って。<ruby>私<rt>わたし</rt></ruby>の<ruby>傘<rt>かさ</rt></ruby>、<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>忘<rt>わす</rt></ruby>れちゃった！",
        "vi": "Hả, đợi đã. Ô của mình để quên trên tàu rồi!",
        "dur": 5.76,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai03-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "大丈夫。駅の人に聞こう。すみません、傘を忘れました。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。<ruby>駅<rt>えき</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>に<ruby>聞<rt>き</rt></ruby>こう。すみません、<ruby>傘<rt>かさ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れました。",
        "vi": "Không sao. Hỏi người ở ga thôi. Xin lỗi, cháu quên ô rồi ạ.",
        "dur": 6.86,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "駅の人が「次の駅にあります」って言ったよ。",
        "h": "<ruby>駅<rt>えき</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「<ruby>次<rt>つぎ</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>にあります」って<ruby>言<rt>い</rt></ruby>ったよ。",
        "vi": "Người ở ga bảo “Có ở ga tiếp theo” đấy.",
        "dur": 4.66,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "よかった！じゃあ、次の駅へ傘を取りに行こう。でも、公園に遅れちゃうかな。",
        "h": "よかった！じゃあ、<ruby>次<rt>つぎ</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>へ<ruby>傘<rt>かさ</rt></ruby>を<ruby>取<rt>と</rt></ruby>りに<ruby>行<rt>い</rt></ruby>こう。でも、<ruby>公園<rt>こうえん</rt></ruby>に<ruby>遅<rt>おく</rt></ruby>れちゃうかな。",
        "vi": "May quá! Vậy sang ga tiếp theo lấy lại ô thôi. Nhưng có muộn đến công viên không nhỉ.",
        "dur": 8.16,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai03-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "公園は五時までだから、大丈夫だよ。",
        "h": "<ruby>公園<rt>こうえん</rt></ruby>は<ruby>五時<rt>ごじ</rt></ruby>までだから、<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だよ。",
        "vi": "Công viên mở đến 5 giờ nên không sao đâu.",
        "dur": 3.84,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "そうか。じゃあ、ゆっくり行こう。道、わかる？",
        "h": "そうか。じゃあ、ゆっくり<ruby>行<rt>い</rt></ruby>こう。<ruby>道<rt>みち</rt></ruby>、わかる？",
        "vi": "Vậy à. Thế thì đi thong thả thôi. Cậu biết đường không?",
        "dur": 6.12,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん、地図を見せて。あ、ここが交差点だね。",
        "h": "うん、<ruby>地図<rt>ちず</rt></ruby>を<ruby>見<rt>み</rt></ruby>せて。あ、ここが<ruby>交差点<rt>こうさてん</rt></ruby>だね。",
        "vi": "Ừ, cho mình xem bản đồ. À, đây là ngã tư nhỉ.",
        "dur": 5.54,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "そう。まっすぐ行くと、右に郵便局、左に銀行があるよ。",
        "h": "そう。まっすぐ<ruby>行<rt>い</rt></ruby>くと、<ruby>右<rt>みぎ</rt></ruby>に<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>、<ruby>左<rt>ひだり</rt></ruby>に<ruby>銀行<rt>ぎんこう</rt></ruby>があるよ。",
        "vi": "Đúng rồi. Đi thẳng thì bên phải là bưu điện, bên trái là ngân hàng.",
        "dur": 6.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "あ、傘があった！よかった。ありがとうございました。",
        "h": "あ、<ruby>傘<rt>かさ</rt></ruby>があった！よかった。ありがとうございました。",
        "vi": "À, ô đây rồi! May quá. Cảm ơn anh/chị nhiều ạ.",
        "dur": 6.5,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "じゃあ、公園に行こう。歩いて十分ぐらいだよ。",
        "h": "じゃあ、<ruby>公園<rt>こうえん</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。<ruby>歩<rt>ある</rt></ruby>いて<ruby>十分<rt>じゅっぷん</rt></ruby>ぐらいだよ。",
        "vi": "Vậy đi công viên thôi. Đi bộ khoảng mười phút đấy.",
        "dur": 5.28,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "公園、楽しかったね。桜がたくさんあったね。",
        "h": "<ruby>公園<rt>こうえん</rt></ruby>、<ruby>楽<rt>たの</rt></ruby>しかったね。<ruby>桜<rt>さくら</rt></ruby>がたくさんあったね。",
        "vi": "Công viên vui nhỉ. Có nhiều hoa anh đào ghê.",
        "dur": 5.59,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "うん。でも、もう六時だ。電車に人が多いかな。",
        "h": "うん。でも、もう<ruby>六時<rt>ろくじ</rt></ruby>だ。<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>人<rt>ひと</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いかな。",
        "vi": "Ừ. Nhưng 6 giờ rồi. Tàu có đông người không nhỉ.",
        "dur": 6.05,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "今日はたくさん歩いたから、終電の前に帰りたいな。",
        "h": "<ruby>今日<rt>きょう</rt></ruby>はたくさん<ruby>歩<rt>ある</rt></ruby>いたから、<ruby>終電<rt>しゅうでん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>帰<rt>かえ</rt></ruby>りたいな。",
        "vi": "Hôm nay đi bộ nhiều rồi nên mình muốn về trước chuyến tàu cuối.",
        "dur": 5.04,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai03-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "いいよ。タクシーを呼ぼうか。",
        "h": "いいよ。タクシーを<ruby>呼<rt>よ</rt></ruby>ぼうか。",
        "vi": "Được chứ. Gọi taxi nhé?",
        "dur": 3.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん、お願い。あ、タクシーが来た！",
        "h": "うん、お<ruby>願<rt>ねが</rt></ruby>い。あ、タクシーが<ruby>来<rt>き</rt></ruby>た！",
        "vi": "Ừ, nhờ cậu. À, taxi đến rồi!",
        "dur": 4.61,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai03-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "運転手さんが「どちらまでですか」って聞いてるよ。",
        "h": "<ruby>運転手<rt>うんてんしゅ</rt></ruby>さんが「どちらまでですか」って<ruby>聞<rt>き</rt></ruby>いてるよ。",
        "vi": "Bác tài đang hỏi “Đi đến đâu ạ?” đấy.",
        "dur": 4.15,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "駅前までお願いします。",
        "h": "<ruby>駅前<rt>えきまえ</rt></ruby>までお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Cho cháu đến trước ga ạ.",
        "dur": 2.76,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "料金は千五百円ぐらいだって。ユイ、私も払うよ。",
        "h": "<ruby>料金<rt>りょうきん</rt></ruby>は<ruby>千五百円<rt>せんごひゃくえん</rt></ruby>ぐらいだって。ユイ、<ruby>私<rt>わたし</rt></ruby>も<ruby>払<rt>はら</rt></ruby>うよ。",
        "vi": "Giá khoảng một nghìn năm trăm yên đấy. Yui, mình cũng trả nhé.",
        "dur": 5.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "ありがとう。あ、ここで止めてください。",
        "h": "ありがとう。あ、ここで<ruby>止<rt>と</rt></ruby>めてください。",
        "vi": "Cảm ơn cậu. À, dừng ở đây giúp cháu ạ.",
        "dur": 4.66,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai03-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "到着したね。今日はたくさん歩いたね。",
        "h": "<ruby>到着<rt>とうちゃく</rt></ruby>したね。<ruby>今日<rt>きょう</rt></ruby>はたくさん<ruby>歩<rt>ある</rt></ruby>いたね。",
        "vi": "Đến nơi rồi nhỉ. Hôm nay đi bộ nhiều ghê.",
        "dur": 4.2,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。でも、道がわかってよかった。また行こうね。",
        "h": "うん。でも、<ruby>道<rt>みち</rt></ruby>がわかってよかった。また<ruby>行<rt>い</rt></ruby>こうね。",
        "vi": "Ừ. Nhưng biết đường rồi nên tốt quá. Lần sau đi nữa nhé.",
        "dur": 6.58,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "うん。明日は傘を忘れないでね。",
        "h": "うん。<ruby>明日<rt>あした</rt></ruby>は<ruby>傘<rt>かさ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れないでね。",
        "vi": "Ừ. Mai đừng quên ô nhé.",
        "dur": 3.96,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai03-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 4,
    "id": "l4",
    "title": "Nhà ở",
    "sub": "新しい部屋 — căn phòng mới",
    "scenes": [
      {
        "t": "Xem phòng thuê",
        "jp": "部屋を見に行く",
        "short": "Xem phòng",
        "setting": "home",
        "sign": "アパート",
        "time": "day"
      },
      {
        "t": "Dọn vào, sắp xếp đồ",
        "jp": "引っ越し",
        "short": "Dọn nhà",
        "setting": "homeIn",
        "sign": "引っ越し",
        "time": "day"
      },
      {
        "t": "Máy lạnh hỏng, gọi sửa",
        "jp": "修理をお願いします",
        "short": "Gọi sửa",
        "setting": "homeIn",
        "sign": "修理",
        "time": "evening"
      },
      {
        "t": "Rác và hàng xóm",
        "jp": "ゴミと近所",
        "short": "Hàng xóm",
        "setting": "street",
        "sign": "近所",
        "time": "morning"
      }
    ],
    "props": [
      [
        "home",
        "アパート",
        50,
        74,
        92
      ],
      [
        "money",
        "家賃",
        50,
        74,
        92
      ],
      [
        "home",
        "狭い？",
        50,
        74,
        92
      ],
      [
        "home",
        "大家さん",
        50,
        74,
        92
      ],
      [
        "home",
        "部屋",
        50,
        74,
        92
      ],
      [
        "home",
        "玄関・台所",
        50,
        74,
        92
      ],
      [
        "sun",
        "窓・庭",
        50,
        74,
        92
      ],
      [
        "home",
        "風呂",
        50,
        74,
        92
      ],
      [
        "money",
        "敷金",
        50,
        74,
        92
      ],
      [
        "money",
        "五万円",
        50,
        74,
        92
      ],
      [
        "doc",
        "契約",
        50,
        74,
        92
      ],
      [
        "box",
        "引っ越し",
        50,
        74,
        92
      ],
      [
        "box",
        "荷物",
        50,
        74,
        92
      ],
      [
        "bed",
        "ベッド",
        50,
        74,
        92
      ],
      [
        "home",
        "椅子・棚",
        50,
        74,
        92
      ],
      [
        "home",
        "冷蔵庫",
        50,
        74,
        92
      ],
      [
        "home",
        "エアコン",
        50,
        74,
        92
      ],
      [
        "key",
        "鍵",
        50,
        74,
        92
      ],
      [
        "camera",
        "写真",
        50,
        74,
        92
      ],
      [
        "home",
        "掃除",
        50,
        74,
        92
      ],
      [
        "home",
        "エアコンが壊れた",
        50,
        74,
        92
      ],
      [
        "phone",
        "管理会社",
        50,
        74,
        92
      ],
      [
        "phone",
        "修理",
        50,
        74,
        92
      ],
      [
        "home",
        "水道",
        50,
        74,
        92
      ],
      [
        "home",
        "水が漏れる",
        50,
        74,
        92
      ],
      [
        "camera",
        "写真を送る",
        50,
        74,
        92
      ],
      [
        "home",
        "電気",
        50,
        74,
        92
      ],
      [
        "heart",
        "すぐ来る",
        50,
        74,
        92
      ],
      [
        "home",
        "窓を開ける",
        50,
        74,
        92
      ],
      [
        "trash",
        "ゴミの日",
        50,
        74,
        92
      ],
      [
        "trash",
        "ゴミの日",
        50,
        74,
        92
      ],
      [
        "trash",
        "分別",
        50,
        74,
        92
      ],
      [
        "home",
        "近所",
        50,
        74,
        92
      ],
      [
        "gift",
        "お菓子",
        50,
        74,
        92
      ],
      [
        "gift",
        "挨拶",
        50,
        74,
        92
      ],
      [
        "heart",
        "親切",
        50,
        74,
        92
      ],
      [
        "home",
        "夜は静かに",
        50,
        74,
        92
      ],
      [
        "home",
        "明るい部屋",
        50,
        74,
        92
      ],
      [
        "bento",
        "ご飯",
        50,
        74,
        92
      ],
      [
        "home",
        "エアコン",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、新しいアパートを見に行く日だよ。楽しみ！",
        "h": "レン、<ruby>新<rt>あたら</rt></ruby>しいアパートを<ruby>見に行<rt>みにい</rt></ruby>く<ruby>日<rt>ひ</rt></ruby>だよ。<ruby>楽<rt>たの</rt></ruby>しみ！",
        "vi": "Ren, hôm nay là ngày đi xem căn hộ mới đấy. Háo hức quá!",
        "dur": 5.47,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "今は古い部屋に住んでいるけど、次は駅に近いワンルームがいいよね。",
        "h": "<ruby>今<rt>いま</rt></ruby>は<ruby>古<rt>ふる</rt></ruby>い<ruby>部屋<rt>へや</rt></ruby>に<ruby>住<rt>す</rt></ruby>んでいるけど、<ruby>次<rt>つぎ</rt></ruby>は<ruby>駅<rt>えき</rt></ruby>に<ruby>近<rt>ちか</rt></ruby>いワンルームがいいよね。",
        "vi": "Bây giờ đang ở phòng cũ nhưng lần tới chọn phòng studio gần ga thì thích nhỉ.",
        "dur": 5.59,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん。でも、部屋が狭いかもしれない。",
        "h": "うん。でも、<ruby>部屋<rt>へや</rt></ruby>が<ruby>狭<rt>せま</rt></ruby>いかもしれない。",
        "vi": "Ừ. Nhưng phòng có thể hơi chật.",
        "dur": 4.85,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai04-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "見てみよう。あ、大家さんが待ってるよ。",
        "h": "<ruby>見<rt>み</rt></ruby>てみよう。あ、<ruby>大家<rt>おおや</rt></ruby>さんが<ruby>待<rt>ま</rt></ruby>ってるよ。",
        "vi": "Xem thử nào. À, chủ nhà đang đợi kìa.",
        "dur": 4.63,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "こんにちは。部屋を見せてください。",
        "h": "こんにちは。<ruby>部屋<rt>へや</rt></ruby>を<ruby>見<rt>み</rt></ruby>せてください。",
        "vi": "Xin chào ạ. Cho cháu xem phòng với ạ.",
        "dur": 4.15,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "玄関が広いね。台所も明るいよ。",
        "h": "<ruby>玄関<rt>げんかん</rt></ruby>が<ruby>広<rt>ひろ</rt></ruby>いね。<ruby>台所<rt>だいどころ</rt></ruby>も<ruby>明<rt>あか</rt></ruby>るいよ。",
        "vi": "Lối vào rộng nhỉ. Bếp cũng sáng sủa nữa.",
        "dur": 4.39,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "窓が大きくて明るい。庭もある！",
        "h": "<ruby>窓<rt>まど</rt></ruby>が<ruby>大<rt>おお</rt></ruby>きくて<ruby>明るい<rt>あかるい</rt></ruby>。<ruby>庭<rt>にわ</rt></ruby>もある！",
        "vi": "Cửa sổ to mà sáng. Có cả vườn nữa!",
        "dur": 4.49,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "風呂とトイレは別々だね。洗濯機も置けるよ。",
        "h": "<ruby>風呂<rt>ふろ</rt></ruby>とトイレは<ruby>別々<rt>べつべつ</rt></ruby>だね。<ruby>洗濯機<rt>せんたくき</rt></ruby>も<ruby>置<rt>お</rt></ruby>けるよ。",
        "vi": "Phòng tắm với nhà vệ sinh riêng nhỉ. Đặt máy giặt cũng được đấy.",
        "dur": 4.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "家賃はいくらですか。敷金も要りますか。",
        "h": "<ruby>家賃<rt>やちん</rt></ruby>はいくらですか。<ruby>敷金<rt>しききん</rt></ruby>も<ruby>要<rt>い</rt></ruby>りますか。",
        "vi": "Tiền nhà bao nhiêu ạ? Có cần tiền đặt cọc không ạ?",
        "dur": 5.06,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "大家さんが「家賃は五万円、敷金は一か月分です」って。",
        "h": "<ruby>大家<rt>おおや</rt></ruby>さんが「<ruby>家賃<rt>やちん</rt></ruby>は<ruby>五万<rt>ごまん</rt></ruby><ruby>円<rt>えん</rt></ruby>、<ruby>敷金<rt>しききん</rt></ruby>は<ruby>一<rt>いち</rt></ruby>か<ruby>月分<rt>がつぶん</rt></ruby>です」って。",
        "vi": "Chủ nhà bảo “Tiền nhà 5 vạn yên, đặt cọc một tháng” đấy.",
        "dur": 5.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "契約をしたいです。いつから住めますか。",
        "h": "<ruby>契約<rt>けいやく</rt></ruby>をしたいです。いつから<ruby>住<rt>す</rt></ruby>めますか。",
        "vi": "Cháu muốn ký hợp đồng ạ. Từ khi nào ở được ạ?",
        "dur": 4.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "来週からだって。ユイ、引っ越しの準備をしなきゃね。",
        "h": "<ruby>来週<rt>らいしゅう</rt></ruby>からだって。ユイ、<ruby>引っ越<rt>ひっこ</rt></ruby>しの<ruby>準備<rt>じゅんび</rt></ruby>をしなきゃね。",
        "vi": "Từ tuần sau đấy. Yui, phải chuẩn bị chuyển nhà thôi.",
        "dur": 5.38,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "今日は引っ越しの日！荷物がたくさんあるね。",
        "h": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>引っ越<rt>ひっこ</rt></ruby>しの<ruby>日<rt>ひ</rt></ruby>！<ruby>荷物<rt>にもつ</rt></ruby>がたくさんあるね。",
        "vi": "Hôm nay là ngày chuyển nhà! Hành lý nhiều thật nhỉ.",
        "dur": 4.92,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "まずベッドを置こう。机は窓の近くがいいかな。",
        "h": "まずベッドを<ruby>置<rt>お</rt></ruby>こう。<ruby>机<rt>つくえ</rt></ruby>は<ruby>窓<rt>まど</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くがいいかな。",
        "vi": "Trước tiên đặt giường đã. Bàn để gần cửa sổ được không nhỉ.",
        "dur": 4.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん。食器はもう棚に入れてあるよ。鍵をかけるのも忘れないでね。",
        "h": "うん。<ruby>食器<rt>しょっき</rt></ruby>はもう<ruby>棚<rt>たな</rt></ruby>に<ruby>入<rt>い</rt></ruby>れてあるよ。<ruby>鍵<rt>かぎ</rt></ruby>をかけるのも<ruby>忘<rt>わす</rt></ruby>れないでね。",
        "vi": "Ừ. Bát đĩa tớ đã xếp sẵn vào kệ rồi đấy. Đừng quên khóa cửa nhé.",
        "dur": 7.49,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "冷蔵庫は台所だね。テレビは居間に置こう。",
        "h": "<ruby>冷蔵庫<rt>れいぞうこ</rt></ruby>は<ruby>台所<rt>だいどころ</rt></ruby>だね。テレビは<ruby>居間<rt>いま</rt></ruby>に<ruby>置<rt>お</rt></ruby>こう。",
        "vi": "Tủ lạnh ở bếp nhỉ. Tivi đặt ở phòng khách nhé.",
        "dur": 4.7,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "エアコンもある！夏も冬も大丈夫だね。",
        "h": "エアコンもある！<ruby>夏<rt>なつ</rt></ruby>も<ruby>冬<rt>ふゆ</rt></ruby>も<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だね。",
        "vi": "Có cả điều hòa! Hè hay đông đều ổn nhỉ.",
        "dur": 4.87,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "鍵は二つあるよ。一つはユイの、一つは大家さんのだって。",
        "h": "<ruby>鍵<rt>かぎ</rt></ruby>は<ruby>二つ<rt>ふたつ</rt></ruby>あるよ。<ruby>一つ<rt>ひとつ</rt></ruby>はユイの、<ruby>一つ<rt>ひとつ</rt></ruby>は<ruby>大家<rt>おおや</rt></ruby>さんのだって。",
        "vi": "Có hai chìa khóa đấy. Một cái của Yui, một cái của chủ nhà đấy.",
        "dur": 5.74,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "鍵を大切にしなきゃ。あ、机に写真を置いてもいい？",
        "h": "<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>大切<rt>たいせつ</rt></ruby>にしなきゃ。あ、<ruby>机<rt>つくえ</rt></ruby>に<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>置<rt>お</rt></ruby>いてもいい？",
        "vi": "Phải giữ chìa khóa cẩn thận. À, đặt ảnh lên bàn được không?",
        "dur": 6.17,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "大家さんに聞いておこうね。換気もしておきますよ。",
        "h": "<ruby>大家<rt>おおや</rt></ruby>さんに<ruby>聞<rt>き</rt></ruby>いておこうね。<ruby>換気<rt>かんき</rt></ruby>もしておきますよ。",
        "vi": "Hỏi sẵn chủ nhà nhé. Để mình mở thông gió phòng sẵn luôn.",
        "dur": 4.8,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "レン、エアコンが壊れました。",
        "h": "レン、エアコンが<ruby>壊<rt>こわ</rt></ruby>れました。",
        "vi": "Ren ơi, điều hòa hỏng rồi.",
        "dur": 3.07,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai04-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "えっ、そう？暑いね。管理会社に連絡しよう。",
        "h": "えっ、そう？<ruby>暑い<rt>あつい</rt></ruby>ね。<ruby>管理会社<rt>かんりがいしゃ</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>しよう。",
        "vi": "Hả, vậy á? Nóng nhỉ. Liên lạc công ty quản lý thôi.",
        "dur": 6.12,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai04-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "すみません、エアコンの修理をお願いします。",
        "h": "すみません、エアコンの<ruby>修理<rt>しゅうり</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Xin lỗi, nhờ sửa điều hòa giúp cháu ạ.",
        "dur": 4.13,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "明日、修理の人が来るって。水道は大丈夫？",
        "h": "<ruby>明日<rt>あした</rt></ruby>、<ruby>修理<rt>しゅうり</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が<ruby>来<rt>く</rt></ruby>るって。<ruby>水道<rt>すいどう</rt></ruby>は<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>？",
        "vi": "Mai người sửa sẽ đến đấy. Đường nước ổn không?",
        "dur": 5.38,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "お湯が出なくて、給湯器も壊れてしまいました。",
        "h": "お<ruby>湯<rt>ゆ</rt></ruby>が<ruby>出<rt>で</rt></ruby>なくて、<ruby>給湯器<rt>きゅうとうき</rt></ruby>も<ruby>壊<rt>こわ</rt></ruby>れてしまいました。",
        "vi": "Nước nóng không chảy, máy nước nóng cũng hỏng mất rồi.",
        "dur": 4.66,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai04-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "それも言ったほうがいいよ。写真を送ろう。",
        "h": "それも<ruby>言<rt>い</rt></ruby>ったほうがいいよ。<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>送<rt>おく</rt></ruby>ろう。",
        "vi": "Cái đó cũng nên nói đấy. Gửi ảnh thôi.",
        "dur": 4.54,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん。あ、電気も時々暗くなるんだ。",
        "h": "うん。あ、<ruby>電気<rt>でんき</rt></ruby>も<ruby>時々<rt>ときどき</rt></ruby><ruby>暗<rt>くら</rt></ruby>くなるんだ。",
        "vi": "Ừ. À, điện cũng thỉnh thoảng tối đi nữa.",
        "dur": 4.92,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "心配だね。でも、管理会社がすぐ来るよ。",
        "h": "<ruby>心配<rt>しんぱい</rt></ruby>だね。でも、<ruby>管理会社<rt>かんりがいしゃ</rt></ruby>がすぐ<ruby>来る<rt>くる</rt></ruby>よ。",
        "vi": "Lo nhỉ. Nhưng công ty quản lý đến ngay đấy.",
        "dur": 5.02,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "よかった。今日は窓を開けて寝る。",
        "h": "よかった。<ruby>今日<rt>きょう</rt></ruby>は<ruby>窓<rt>まど</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けて<ruby>寝る<rt>ねる</rt></ruby>。",
        "vi": "May quá. Hôm nay mình mở cửa sổ ngủ.",
        "dur": 4.34,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ユイ、ゴミの日はいつ？",
        "h": "ユイ、ゴミの<ruby>日<rt>ひ</rt></ruby>はいつ？",
        "vi": "Yui, ngày đổ rác là khi nào vậy?",
        "dur": 2.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "月曜日と木曜日だよね。",
        "h": "<ruby>月曜日<rt>げつようび</rt></ruby>と<ruby>木曜日<rt>もくようび</rt></ruby>だよね。",
        "vi": "Thứ hai với thứ năm đúng không.",
        "dur": 3.12,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "そう。燃えるゴミは火曜日と金曜日だから、きちんと分別しなきゃ。",
        "h": "そう。<ruby>燃<rt>も</rt></ruby>えるゴミは<ruby>火曜日<rt>かようび</rt></ruby>と<ruby>金曜日<rt>きんようび</rt></ruby>だから、きちんと<ruby>分別<rt>ぶんべつ</rt></ruby>しなきゃ。",
        "vi": "Đúng rồi. Rác đốt được vào thứ Ba và thứ Sáu nên phải phân loại đàng hoàng đấy.",
        "dur": 6.29,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "わかった。近所の人に挨拶もしたいな。",
        "h": "わかった。<ruby>近所<rt>きんじょ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>に<ruby>挨拶<rt>あいさつ</rt></ruby>もしたいな。",
        "vi": "Hiểu rồi. Mình cũng muốn chào hỏi hàng xóm nữa.",
        "dur": 4.9,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "引っ越しの挨拶だね。お菓子を買って行こう。",
        "h": "<ruby>引っ越<rt>ひっこ</rt></ruby>しの<ruby>挨拶<rt>あいさつ</rt></ruby>だね。お<ruby>菓子<rt>かし</rt></ruby>を<ruby>買<rt>か</rt></ruby>って<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Chào hỏi khi chuyển nhà nhỉ. Mua bánh kẹo mang đi thôi.",
        "dur": 4.51,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "こんにちは。引っ越してきました。よろしくお願いします。",
        "h": "こんにちは。<ruby>引っ越<rt>ひっこ</rt></ruby>してきました。よろしくお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Xin chào ạ. Cháu mới chuyển đến. Mong được giúp đỡ ạ.",
        "dur": 6.43,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai04-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "近所の人が「何かあったら言ってね」って。親切だね。",
        "h": "<ruby>近所<rt>きんじょ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「<ruby>何<rt>なに</rt></ruby>かあったら<ruby>言<rt>い</rt></ruby>ってね」って。<ruby>親切<rt>しんせつ</rt></ruby>だね。",
        "vi": "Người hàng xóm bảo “Có gì thì cứ nói nhé”. Tốt bụng nhỉ.",
        "dur": 5.47,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。夜は静かにしなきゃ。うるさくてすみません。",
        "h": "うん。<ruby>夜<rt>よる</rt></ruby>は<ruby>静か<rt>しずか</rt></ruby>にしなきゃ。うるさくてすみません。",
        "vi": "Ừ. Ban đêm phải yên tĩnh. Xin lỗi vì ồn ào.",
        "dur": 6.43,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai04-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "ユイの部屋、明るくてきれいだね。",
        "h": "ユイの<ruby>部屋<rt>へや</rt></ruby>、<ruby>明<rt>あか</rt></ruby>るくてきれいだね。",
        "vi": "Phòng của Yui sáng mà đẹp nhỉ.",
        "dur": 3.26,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん！来週、友達とご飯を食べよう。",
        "h": "うん！<ruby>来週<rt>らいしゅう</rt></ruby>、<ruby>友達<rt>ともだち</rt></ruby>と<ruby>ご飯<rt>ごはん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べよう。",
        "vi": "Ừ! Tuần sau ăn cơm với bạn bè nhé.",
        "dur": 4.92,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "いいね。エアコンが直ったらね。",
        "h": "いいね。エアコンが<ruby>直<rt>なお</rt></ruby>ったらね。",
        "vi": "Hay đấy. Khi điều hòa sửa xong nhé.",
        "dur": 3.72,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai04-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 5,
    "id": "l5",
    "title": "Ăn uống",
    "sub": "レストランで — ở nhà hàng",
    "scenes": [
      {
        "t": "Chọn quán, đặt bàn",
        "jp": "レストランへ",
        "short": "Chọn quán",
        "setting": "restaurant",
        "sign": "レストラン",
        "time": "evening"
      },
      {
        "t": "Gọi món, dị ứng",
        "jp": "注文",
        "short": "Gọi món",
        "setting": "restaurantIn",
        "sign": "メニュー",
        "time": "evening"
      },
      {
        "t": "Món ra, khen ngon",
        "jp": "いただきます",
        "short": "Ăn thôi",
        "setting": "restaurantIn",
        "sign": "料理",
        "time": "night"
      },
      {
        "t": "Thanh toán, nấu thử",
        "jp": "お会計と料理",
        "short": "Thanh toán",
        "setting": "homeIn",
        "sign": "料理",
        "time": "day"
      }
    ],
    "props": [
      [
        "bowl",
        "晩ご飯",
        50,
        74,
        92
      ],
      [
        "cafeteria",
        "レストラン",
        50,
        74,
        92
      ],
      [
        "phone",
        "予約",
        50,
        74,
        92
      ],
      [
        "phone",
        "二名",
        50,
        74,
        92
      ],
      [
        "phone",
        "予約したい",
        50,
        74,
        92
      ],
      [
        "cafeteria",
        "席",
        50,
        74,
        92
      ],
      [
        "bowl",
        "寿司・天ぷら",
        50,
        74,
        92
      ],
      [
        "bowl",
        "魚",
        50,
        74,
        92
      ],
      [
        "bowl",
        "辛い物",
        50,
        74,
        92
      ],
      [
        "doc",
        "メニュー",
        50,
        74,
        92
      ],
      [
        "heart",
        "何名様ですか",
        50,
        74,
        92
      ],
      [
        "doc",
        "予約",
        50,
        74,
        92
      ],
      [
        "doc",
        "おすすめ",
        50,
        74,
        92
      ],
      [
        "bowl",
        "刺身",
        50,
        74,
        92
      ],
      [
        "bowl",
        "味噌汁",
        50,
        74,
        92
      ],
      [
        "bowl",
        "うどん",
        50,
        74,
        92
      ],
      [
        "bowl",
        "アレルギー",
        50,
        74,
        92
      ],
      [
        "coffee",
        "お茶・コーヒー",
        50,
        74,
        92
      ],
      [
        "coffee",
        "冷たいお茶",
        50,
        74,
        92
      ],
      [
        "bowl",
        "注文",
        50,
        74,
        92
      ],
      [
        "bowl",
        "料理",
        50,
        74,
        92
      ],
      [
        "bowl",
        "いただきます",
        50,
        74,
        92
      ],
      [
        "bowl",
        "新鮮",
        50,
        74,
        92
      ],
      [
        "karaage",
        "天ぷら",
        50,
        74,
        92
      ],
      [
        "karaage",
        "熱い",
        50,
        74,
        92
      ],
      [
        "bowl",
        "料理が上手",
        50,
        74,
        92
      ],
      [
        "karaage",
        "やってみたい",
        50,
        74,
        92
      ],
      [
        "bag",
        "材料",
        50,
        74,
        92
      ],
      [
        "doc",
        "作り方",
        50,
        74,
        92
      ],
      [
        "calendar",
        "週末",
        50,
        74,
        92
      ],
      [
        "heart",
        "たくさん食べた",
        50,
        74,
        92
      ],
      [
        "bag",
        "持ち帰り",
        50,
        74,
        92
      ],
      [
        "money",
        "お会計",
        50,
        74,
        92
      ],
      [
        "money",
        "払う",
        50,
        74,
        92
      ],
      [
        "bag",
        "材料",
        50,
        74,
        92
      ],
      [
        "doc",
        "レシート",
        50,
        74,
        92
      ],
      [
        "home",
        "家で料理",
        50,
        74,
        92
      ],
      [
        "heart",
        "楽しみ",
        50,
        74,
        92
      ],
      [
        "cafeteria",
        "また来たい",
        50,
        74,
        92
      ],
      [
        "calendar",
        "来月",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、今日は外で晩ご飯を食べない？",
        "h": "レン、<ruby>今日<rt>きょう</rt></ruby>は<ruby>外<rt>そと</rt></ruby>で<ruby>晩<rt>ばん</rt></ruby>ご<ruby>飯<rt>めし</rt></ruby>を<ruby>食<rt>た</rt></ruby>べない？",
        "vi": "Ren, hôm nay ăn tối ở ngoài không?",
        "dur": 4.06,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "いいね。駅前のレストランはどう？人気があるよ。",
        "h": "いいね。<ruby>駅前<rt>えきまえ</rt></ruby>のレストランはどう？<ruby>人気<rt>にんき</rt></ruby>があるよ。",
        "vi": "Hay đấy. Nhà hàng trước ga thế nào? Được ưa chuộng lắm.",
        "dur": 5.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "予約したほうがいいかな。電話する。",
        "h": "<ruby>予約<rt>よやく</rt></ruby>したほうがいいかな。<ruby>電話<rt>でんわ</rt></ruby>する。",
        "vi": "Nên đặt bàn không nhỉ. Mình gọi điện.",
        "dur": 4.51,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "うん。七時に二名で予約したいです、って言って。",
        "h": "うん。<ruby>七時<rt>しちじ</rt></ruby>に<ruby>二名<rt>にめい</rt></ruby>で<ruby>予約<rt>よやく</rt></ruby>したいです、って<ruby>言<rt>い</rt></ruby>って。",
        "vi": "Ừ. Nói là “muốn đặt bàn 2 người lúc 7 giờ” nhé.",
        "dur": 5.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "もしもし、予約したいです。七時に二名です。",
        "h": "もしもし、<ruby>予約<rt>よやく</rt></ruby>したいです。<ruby>七時<rt>しちじ</rt></ruby>に<ruby>二名<rt>にめい</rt></ruby>です。",
        "vi": "Alo, cháu muốn đặt bàn ạ. 7 giờ, 2 người ạ.",
        "dur": 5.54,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai05-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "予約できた？席は窓の近くがいいな。",
        "h": "<ruby>予約<rt>よやく</rt></ruby>できた？<ruby>席<rt>せき</rt></ruby>は<ruby>窓<rt>まど</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くがいいな。",
        "vi": "Đặt được chưa? Ghế gần cửa sổ thì tốt nhỉ.",
        "dur": 4.3,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "できたよ！このレストランは寿司も天ぷらもあるんだって。",
        "h": "できたよ！このレストランは<ruby>寿司<rt>すし</rt></ruby>も<ruby>天<rt>てん</rt></ruby>ぷらもあるんだって。",
        "vi": "Đặt được rồi! Nhà hàng này có cả sushi với tempura đấy.",
        "dur": 5.83,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "楽しみだね。ユイは魚が好きだよね。",
        "h": "<ruby>楽<rt>たの</rt></ruby>しみだね。ユイは<ruby>魚<rt>さかな</rt></ruby>が<ruby>好<rt>す</rt></ruby>きだよね。",
        "vi": "Háo hức nhỉ. Yui thích cá đúng không.",
        "dur": 4.22,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん。でも、辛い物は好きじゃないの。",
        "h": "うん。でも、<ruby>辛<rt>から</rt></ruby>い<ruby>物<rt>もの</rt></ruby>は<ruby>好き<rt>すき</rt></ruby>じゃないの。",
        "vi": "Ừ. Nhưng mình không thích đồ cay.",
        "dur": 4.63,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai05-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "大丈夫。メニューを見て選ぼう。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。メニューを<ruby>見<rt>み</rt></ruby>て<ruby>選<rt>えら</rt></ruby>ぼう。",
        "vi": "Không sao. Xem thực đơn rồi chọn thôi.",
        "dur": 3.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "店員さんが「何名様ですか」って聞いたよ。",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんが「<ruby>何名様<rt>なんめいさま</rt></ruby>ですか」って<ruby>聞<rt>き</rt></ruby>いたよ。",
        "vi": "Nhân viên hỏi “Mấy người ạ” đấy.",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "二名です。予約したユイです、って言って。",
        "h": "<ruby>二名<rt>にめい</rt></ruby>です。<ruby>予約<rt>よやく</rt></ruby>したユイです、って<ruby>言<rt>い</rt></ruby>って。",
        "vi": "Nói là “2 người ạ. Cháu là Yui đã đặt bàn” nhé.",
        "dur": 4.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "メニューがたくさんあるね。おすすめは何ですか。",
        "h": "メニューがたくさんあるね。おすすめは<ruby>何<rt>なに</rt></ruby>ですか。",
        "vi": "Thực đơn nhiều món nhỉ. Món gợi ý là gì ạ?",
        "dur": 5.11,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai05-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "店員さんが「今日は刺身が新鮮です」って言ったよ。",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんが「<ruby>今日<rt>きょう</rt></ruby>は<ruby>刺身<rt>さしみ</rt></ruby>が<ruby>新鮮<rt>しんせん</rt></ruby>です」って<ruby>言<rt>い</rt></ruby>ったよ。",
        "vi": "Nhân viên bảo “Hôm nay sashimi tươi lắm” đấy.",
        "dur": 4.54,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "じゃあ、日替わり定食の大盛りにします。冷たいお茶もください。",
        "h": "じゃあ、<ruby>日替<rt>ひが</rt></ruby>わり<ruby>定食<rt>ていしょく</rt></ruby>の<ruby>大盛<rt>おおも</rt></ruby>りにします。<ruby>冷<rt>つめ</rt></ruby>たいお<ruby>茶<rt>ちゃ</rt></ruby>もください。",
        "vi": "Vậy cho tôi suất cơm phần đổi món cỡ lớn. Cho tôi cả trà lạnh nữa.",
        "dur": 6.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "僕は天ぷらうどんにする。あ、ユイ、アレルギーは？",
        "h": "<ruby>僕<rt>ぼく</rt></ruby>は<ruby>天<rt>てん</rt></ruby>ぷらうどんにする。あ、ユイ、アレルギーは？",
        "vi": "Mình lấy mì udon tempura. À Yui, dị ứng thì sao?",
        "dur": 5.59,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "卵のアレルギーがあります。卵は入れないでください。",
        "h": "<ruby>卵<rt>たまご</rt></ruby>のアレルギーがあります。<ruby>卵<rt>たまご</rt></ruby>は<ruby>入<rt>い</rt></ruby>れないでください。",
        "vi": "Mình bị dị ứng trứng. Đừng cho trứng vào nhé ạ.",
        "dur": 5.54,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai05-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "飲み物は？お茶とコーヒーがあるよ。",
        "h": "<ruby>飲み物<rt>のみもの</rt></ruby>は？お<ruby>茶<rt>ちゃ</rt></ruby>とコーヒーがあるよ。",
        "vi": "Đồ uống thì sao? Có trà với cà phê đấy.",
        "dur": 3.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "冷たいお茶をください。氷は少しでいいです。",
        "h": "<ruby>冷<rt>つめ</rt></ruby>たいお<ruby>茶<rt>ちゃ</rt></ruby>をください。<ruby>氷<rt>こおり</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>しでいいです。",
        "vi": "Cho mình trà lạnh. Ít đá thôi ạ.",
        "dur": 5.28,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "注文できたね。早く食べたいなあ。",
        "h": "<ruby>注文<rt>ちゅうもん</rt></ruby>できたね。<ruby>早<rt>はや</rt></ruby>く<ruby>食<rt>た</rt></ruby>べたいなあ。",
        "vi": "Gọi món xong rồi nhỉ. Muốn ăn nhanh quá đi.",
        "dur": 3.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "お待たせしました、って料理が来たよ！",
        "h": "お<ruby>待<rt>ま</rt></ruby>たせしました、って<ruby>料理<rt>りょうり</rt></ruby>が<ruby>来<rt>き</rt></ruby>たよ！",
        "vi": "Món đến rồi, nhân viên nói “xin lỗi đã để chờ” kìa!",
        "dur": 3.53,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "わあ、美味しそう！いただきます。",
        "h": "わあ、<ruby>美味<rt>おい</rt></ruby>しそう！いただきます。",
        "vi": "Wow, trông ngon quá! Mời ăn nhé.",
        "dur": 4.2,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "この刺身、新鮮で甘い！味噌汁も熱くて美味しい。",
        "h": "この<ruby>刺身<rt>さしみ</rt></ruby>、<ruby>新鮮<rt>しんせん</rt></ruby>で<ruby>甘<rt>あま</rt></ruby>い！<ruby>味噌汁<rt>みそしる</rt></ruby>も<ruby>熱<rt>あつ</rt></ruby>くて<ruby>美味<rt>おい</rt></ruby>しい。",
        "vi": "Sashimi này tươi mà ngọt! Canh miso cũng nóng ngon nữa.",
        "dur": 6.12,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "天ぷらも熱くて美味しいよ。一つ食べてみる？",
        "h": "<ruby>天<rt>てん</rt></ruby>ぷらも<ruby>熱<rt>あつ</rt></ruby>くて<ruby>美味<rt>おい</rt></ruby>しいよ。<ruby>一つ<rt>ひとつ</rt></ruby><ruby>食<rt>た</rt></ruby>べてみる？",
        "vi": "Tempura cũng nóng mà ngon đấy. Ăn thử một miếng không?",
        "dur": 4.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん！あ、ちょっと食べすぎたかな。でも、すごく美味しい。",
        "h": "うん！あ、ちょっと<ruby>食<rt>た</rt></ruby>べすぎたかな。でも、すごく<ruby>美味<rt>おい</rt></ruby>しい。",
        "vi": "Ừ! Á, hình như hơi ăn quá no rồi. Nhưng mà ngon cực kỳ.",
        "dur": 7.01,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai05-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ユイは料理が上手だよね。来週、作ってみたら？",
        "h": "ユイは<ruby>料理<rt>りょうり</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>だよね。<ruby>来週<rt>らいしゅう</rt></ruby>、<ruby>作<rt>つく</rt></ruby>ってみたら？",
        "vi": "Yui nấu ăn giỏi mà. Tuần sau thử làm xem?",
        "dur": 5.47,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "天ぷらは難しそう。でも、やってみたいな。",
        "h": "<ruby>天<rt>てん</rt></ruby>ぷらは<ruby>難<rt>むずか</rt></ruby>しそう。でも、やってみたいな。",
        "vi": "Tempura trông khó. Nhưng mình muốn thử làm.",
        "dur": 5.3,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai05-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "材料はスーパーで買えるよ。魚と野菜と卵だね。",
        "h": "<ruby>材料<rt>ざいりょう</rt></ruby>はスーパーで<ruby>買<rt>か</rt></ruby>えるよ。<ruby>魚<rt>さかな</rt></ruby>と<ruby>野菜<rt>やさい</rt></ruby>と<ruby>卵<rt>たまご</rt></ruby>だね。",
        "vi": "Nguyên liệu mua ở siêu thị được đấy. Cá, rau với trứng nhỉ.",
        "dur": 5.33,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "作り方を教えて。塩と醤油は少し？",
        "h": "<ruby>作り方<rt>つくりかた</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えて。<ruby>塩<rt>しお</rt></ruby>と<ruby>醤油<rt>しょうゆ</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>し？",
        "vi": "Dạy mình cách làm với. Muối với nước tương ít thôi à?",
        "dur": 5.16,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "いいよ。週末、一緒に作ろう。",
        "h": "いいよ。<ruby>週末<rt>しゅうまつ</rt></ruby>、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>作<rt>つく</rt></ruby>ろう。",
        "vi": "Được chứ. Cuối tuần cùng làm nhé.",
        "dur": 4.46,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "たくさん食べた。もう食べられないな。",
        "h": "たくさん<ruby>食<rt>た</rt></ruby>べた。もう<ruby>食<rt>た</rt></ruby>べられないな。",
        "vi": "Ăn nhiều rồi. Không ăn nổi nữa.",
        "dur": 4.39,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "持ち帰りできますか、って聞こうか。",
        "h": "<ruby>持ち帰<rt>もちかえ</rt></ruby>りできますか、って<ruby>聞<rt>き</rt></ruby>こうか。",
        "vi": "Hỏi “Mang về được không ạ” nhé?",
        "dur": 3.36,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん、残したくないから。すみません、お会計をお願いします。",
        "h": "うん、<ruby>残<rt>のこ</rt></ruby>したくないから。すみません、お<ruby>会計<rt>かいけい</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Ừ, vì mình không muốn bỏ thừa. Xin lỗi, tính tiền giúp cháu ạ.",
        "dur": 6.48,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "今日は僕が払ってあげるよ。割り勘じゃなくていいよ。",
        "h": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>僕<rt>ぼく</rt></ruby>が<ruby>払<rt>はら</rt></ruby>ってあげるよ。<ruby>割<rt>わ</rt></ruby>り<ruby>勘<rt>かん</rt></ruby>じゃなくていいよ。",
        "vi": "Hôm nay để tớ trả giúp cho. Không cần chia tiền đâu.",
        "dur": 4.94,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "そう？ありがとう！じゃあ、週末の材料は私が買うね。",
        "h": "そう？ありがとう！じゃあ、<ruby>週末<rt>しゅうまつ</rt></ruby>の<ruby>材料<rt>ざいりょう</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>が<ruby>買う<rt>かう</rt></ruby>ね。",
        "vi": "Vậy á? Cảm ơn cậu! Vậy nguyên liệu cuối tuần mình mua nhé.",
        "dur": 7.06,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "来週だね。レシートはある？",
        "h": "<ruby>来週<rt>らいしゅう</rt></ruby>だね。レシートはある？",
        "vi": "Tuần sau nhỉ. Có hóa đơn không?",
        "dur": 3.53,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。あ、週末は私の家で天ぷらを作ろう。",
        "h": "うん。あ、<ruby>週末<rt>しゅうまつ</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>の<ruby>家<rt>いえ</rt></ruby>で<ruby>天<rt>てん</rt></ruby>ぷらを<ruby>作<rt>つく</rt></ruby>ろう。",
        "vi": "Ừ. À, cuối tuần làm tempura ở nhà mình nhé.",
        "dur": 5.71,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "楽しみだな。美味しくなくても、楽しく食べようね。",
        "h": "<ruby>楽<rt>たの</rt></ruby>しみだな。<ruby>美味<rt>おい</rt></ruby>しくなくても、<ruby>楽<rt>たの</rt></ruby>しく<ruby>食<rt>た</rt></ruby>べようね。",
        "vi": "Mong chờ ghê. Dù không ngon cũng ăn vui vẻ nhé.",
        "dur": 5.18,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん！料理は楽しいね。またこのレストランに来たいな。",
        "h": "うん！<ruby>料理<rt>りょうり</rt></ruby>は<ruby>楽しい<rt>たのしい</rt></ruby>ね。またこのレストランに<ruby>来<rt>き</rt></ruby>たいな。",
        "vi": "Ừ! Nấu ăn vui nhỉ. Mình muốn đến nhà hàng này nữa.",
        "dur": 6.62,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai05-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "じゃあ、来月また予約しよう。",
        "h": "じゃあ、<ruby>来月<rt>らいげつ</rt></ruby>また<ruby>予約<rt>よやく</rt></ruby>しよう。",
        "vi": "Vậy tháng sau đặt bàn nữa nhé.",
        "dur": 3.36,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai05-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 6,
    "id": "l6",
    "title": "Mua sắm",
    "sub": "冬の服 — quần áo mùa đông",
    "scenes": [
      {
        "t": "Tìm áo khoác",
        "jp": "デパートで",
        "short": "Tìm áo",
        "setting": "shop",
        "sign": "デパート",
        "time": "day"
      },
      {
        "t": "Thử đồ, size và màu",
        "jp": "試着",
        "short": "Thử đồ",
        "setting": "shopIn",
        "sign": "試着室",
        "time": "day"
      },
      {
        "t": "So sánh giá, sale",
        "jp": "セール",
        "short": "Sale",
        "setting": "shopIn",
        "sign": "セール",
        "time": "evening"
      },
      {
        "t": "Đổi trả, bảo hành",
        "jp": "交換と返品",
        "short": "Đổi trả",
        "setting": "counter",
        "sign": "交換",
        "time": "day"
      }
    ],
    "props": [
      [
        "shirt",
        "冬の服",
        50,
        74,
        92
      ],
      [
        "shop",
        "セール",
        50,
        74,
        92
      ],
      [
        "bag",
        "鞄",
        50,
        74,
        92
      ],
      [
        "shirt",
        "売り場",
        50,
        74,
        92
      ],
      [
        "shirt",
        "服",
        50,
        74,
        92
      ],
      [
        "shirt",
        "明るい服",
        50,
        74,
        92
      ],
      [
        "shirt",
        "暗い色",
        50,
        74,
        92
      ],
      [
        "shirt",
        "試着",
        50,
        74,
        92
      ],
      [
        "shirt",
        "試着室",
        50,
        74,
        92
      ],
      [
        "shirt",
        "サイズ",
        50,
        74,
        92
      ],
      [
        "shirt",
        "大きい",
        50,
        74,
        92
      ],
      [
        "shirt",
        "他のサイズ",
        50,
        74,
        92
      ],
      [
        "shirt",
        "ちょうどいい",
        50,
        74,
        92
      ],
      [
        "shirt",
        "色",
        50,
        74,
        92
      ],
      [
        "shirt",
        "汚れにくい",
        50,
        74,
        92
      ],
      [
        "money",
        "値段",
        50,
        74,
        92
      ],
      [
        "heart",
        "明るい色が好き",
        50,
        74,
        92
      ],
      [
        "money",
        "セール",
        50,
        74,
        92
      ],
      [
        "money",
        "割引",
        50,
        74,
        92
      ],
      [
        "money",
        "二割引",
        50,
        74,
        92
      ],
      [
        "shirt",
        "明るい服",
        50,
        74,
        92
      ],
      [
        "shoe",
        "靴",
        50,
        74,
        92
      ],
      [
        "shoe",
        "軽い",
        50,
        74,
        92
      ],
      [
        "shoe",
        "靴",
        50,
        74,
        92
      ],
      [
        "money",
        "お金",
        50,
        74,
        92
      ],
      [
        "shirt",
        "服だけ",
        50,
        74,
        92
      ],
      [
        "card",
        "カード",
        50,
        74,
        92
      ],
      [
        "doc",
        "保証",
        50,
        74,
        92
      ],
      [
        "doc",
        "レシート",
        50,
        74,
        92
      ],
      [
        "home",
        "家",
        50,
        74,
        92
      ],
      [
        "shirt",
        "服が壊れた",
        50,
        74,
        92
      ],
      [
        "shirt",
        "交換",
        50,
        74,
        92
      ],
      [
        "doc",
        "レシート",
        50,
        74,
        92
      ],
      [
        "shirt",
        "交換できますか",
        50,
        74,
        92
      ],
      [
        "shirt",
        "新しい服",
        50,
        74,
        92
      ],
      [
        "box",
        "在庫",
        50,
        74,
        92
      ],
      [
        "heart",
        "好き",
        50,
        74,
        92
      ],
      [
        "shirt",
        "新しい服",
        50,
        74,
        92
      ],
      [
        "shirt",
        "旅行",
        50,
        74,
        92
      ],
      [
        "camera",
        "旅行の写真",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、冬の服がほしいの。デパートに行こう。",
        "h": "レン、<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>服<rt>ふく</rt></ruby>がほしいの。デパートに<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Ren, mình muốn quần áo mùa đông. Đi trung tâm thương mại thôi.",
        "dur": 5.33,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "いいよ。駅前のデパートはセール中だって。",
        "h": "いいよ。<ruby>駅前<rt>えきまえ</rt></ruby>のデパートはセール<ruby>中<rt>なか</rt></ruby>だって。",
        "vi": "Được chứ. Trung tâm thương mại trước ga đang sale đấy.",
        "dur": 4.8,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "そう？安いといいな。鞄も見たいな。",
        "h": "そう？<ruby>安い<rt>やすい</rt></ruby>といいな。<ruby>鞄<rt>かばん</rt></ruby>も<ruby>見<rt>み</rt></ruby>たいな。",
        "vi": "Vậy á? Rẻ thì tốt nhỉ. Mình cũng muốn xem túi nữa.",
        "dur": 5.74,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "まず服の売り場に行こう。三階だよ。",
        "h": "まず<ruby>服<rt>ふく</rt></ruby>の<ruby>売り場<rt>うりば</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。<ruby>三階<rt>さんかい</rt></ruby>だよ。",
        "vi": "Trước tiên đến khu quần áo đã. Tầng 3 đấy.",
        "dur": 4.15,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "わあ、服がたくさんある！色も形も多いね。",
        "h": "わあ、<ruby>服<rt>ふく</rt></ruby>がたくさんある！<ruby>色<rt>いろ</rt></ruby>も<ruby>形<rt>かたち</rt></ruby>も<ruby>多<rt>おお</rt></ruby>いね。",
        "vi": "Wow, nhiều quần áo quá! Màu với kiểu dáng cũng nhiều nhỉ.",
        "dur": 5.47,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai06-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "ユイは明るい色が好きだよね。この明るい服はどう？",
        "h": "ユイは<ruby>明るい<rt>あかるい</rt></ruby><ruby>色<rt>いろ</rt></ruby>が<ruby>好き<rt>すき</rt></ruby>だよね。この<ruby>明るい<rt>あかるい</rt></ruby><ruby>服<rt>ふく</rt></ruby>はどう？",
        "vi": "Yui thích màu sáng đúng không. Bộ sáng màu này thế nào?",
        "dur": 5.04,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "明るい服はきれいだね。でも、汚れやすいかな。暗い色のほうが丈夫そう。",
        "h": "<ruby>明るい<rt>あかるい</rt></ruby><ruby>服<rt>ふく</rt></ruby>はきれいだね。でも、<ruby>汚<rt>よご</rt></ruby>れやすいかな。<ruby>暗い<rt>くらい</rt></ruby><ruby>色<rt>いろ</rt></ruby>のほうが<ruby>丈夫<rt>じょうぶ</rt></ruby>そう。",
        "vi": "Quần áo sáng màu đẹp nhỉ. Nhưng dễ bẩn không nhỉ. Màu tối trông bền hơn.",
        "dur": 8.42,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai06-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "試着できますか、って店員さんに聞いてみよう。",
        "h": "<ruby>試着<rt>しちゃく</rt></ruby>できますか、って<ruby>店員<rt>てんいん</rt></ruby>さんに<ruby>聞<rt>き</rt></ruby>いてみよう。",
        "vi": "Hỏi nhân viên “thử đồ được không ạ?” thử xem.",
        "dur": 4.13,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "すみません、試着できますか。試着室はどこですか。",
        "h": "すみません、<ruby>試着<rt>しちゃく</rt></ruby>できますか。<ruby>試着室<rt>しちゃくしつ</rt></ruby>はどこですか。",
        "vi": "Xin lỗi, thử đồ được không ạ? Phòng thử đồ ở đâu ạ?",
        "dur": 5.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "店員さんが「こちらです」って。サイズはＭだよね。",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんが「こちらです」って。サイズはＭだよね。",
        "vi": "Nhân viên bảo “ở đây ạ” đấy. Size M đúng không nhỉ.",
        "dur": 5.06,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん。あ、この服、少し大きいな。",
        "h": "うん。あ、この<ruby>服<rt>ふく</rt></ruby>、<ruby>少<rt>すこ</rt></ruby>し<ruby>大きい<rt>おおきい</rt></ruby>な。",
        "vi": "Ừ. À, bộ này hơi to nhỉ.",
        "dur": 4.99,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai06-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "他のサイズがあれば試着してみよう。Sならぴったりかも。",
        "h": "<ruby>他<rt>ほか</rt></ruby>のサイズがあれば<ruby>試着<rt>しちゃく</rt></ruby>してみよう。Sならぴったりかも。",
        "vi": "Nếu có cỡ khác thì thử xem sao. Nếu cỡ S có khi vừa khít đấy.",
        "dur": 5.42,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "Ｓサイズがあった！大きくない。暖かいなあ。",
        "h": "Ｓサイズがあった！<ruby>大<rt>おお</rt></ruby>きくない。<ruby>暖<rt>あたた</rt></ruby>かいなあ。",
        "vi": "Có size S rồi! Không to. Ấm ghê.",
        "dur": 6.05,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "色は明るい色と暗い色、どっちにする？明るい色のほうが明るいよ。",
        "h": "<ruby>色<rt>いろ</rt></ruby>は<ruby>明るい<rt>あかるい</rt></ruby><ruby>色<rt>いろ</rt></ruby>と<ruby>暗い<rt>くらい</rt></ruby><ruby>色<rt>いろ</rt></ruby>、どっちにする？<ruby>明るい<rt>あかるい</rt></ruby><ruby>色<rt>いろ</rt></ruby>のほうが<ruby>明るい<rt>あかるい</rt></ruby>よ。",
        "vi": "Màu sáng với màu tối, chọn cái nào? Màu sáng thì sáng hơn đấy.",
        "dur": 6.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うーん。明るい色はきれいだけど、暗い色は汚れにくい。",
        "h": "うーん。<ruby>明るい<rt>あかるい</rt></ruby><ruby>色<rt>いろ</rt></ruby>はきれいだけど、<ruby>暗い<rt>くらい</rt></ruby><ruby>色<rt>いろ</rt></ruby>は<ruby>汚<rt>よご</rt></ruby>れにくい。",
        "vi": "Ừm. Màu sáng đẹp nhưng màu tối khó bẩn.",
        "dur": 6.17,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai06-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "値段を見よう。明るい服は一万円、暗い服は八千円だよ。",
        "h": "<ruby>値段<rt>ねだん</rt></ruby>を<ruby>見<rt>み</rt></ruby>よう。<ruby>明るい<rt>あかるい</rt></ruby><ruby>服<rt>ふく</rt></ruby>は<ruby>一万円<rt>いちまんえん</rt></ruby>、<ruby>暗い<rt>くらい</rt></ruby><ruby>服<rt>ふく</rt></ruby>は<ruby>八千円<rt>はっせんえん</rt></ruby>だよ。",
        "vi": "Xem giá thôi. Bộ sáng một vạn yên, bộ tối tám nghìn yên đấy.",
        "dur": 6.41,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "暗い服のほうが安いね。でも、明るい色が好きなんだ。",
        "h": "<ruby>暗い<rt>くらい</rt></ruby><ruby>服<rt>ふく</rt></ruby>のほうが<ruby>安い<rt>やすい</rt></ruby>ね。でも、<ruby>明るい<rt>あかるい</rt></ruby><ruby>色<rt>いろ</rt></ruby>が<ruby>好き<rt>すき</rt></ruby>なんだ。",
        "vi": "Bộ tối rẻ hơn nhỉ. Nhưng mình thích màu sáng cơ.",
        "dur": 6.0,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai06-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "セールで明るい服も安いかもしれない。聞いてみよう。",
        "h": "セールで<ruby>明るい<rt>あかるい</rt></ruby><ruby>服<rt>ふく</rt></ruby>も<ruby>安い<rt>やすい</rt></ruby>かもしれない。<ruby>聞<rt>き</rt></ruby>いてみよう。",
        "vi": "Sale thì bộ sáng cũng có thể rẻ đấy. Hỏi thử thôi.",
        "dur": 5.02,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "すみません、この服は割引がありますか。",
        "h": "すみません、この<ruby>服<rt>ふく</rt></ruby>は<ruby>割引<rt>わりびき</rt></ruby>がありますか。",
        "vi": "Xin lỗi, bộ này có giảm giá không ạ?",
        "dur": 4.44,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "店員さんが「今日買ったら、税込でも半額になります」って！",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんが「<ruby>今日<rt>きょう</rt></ruby><ruby>買<rt>か</rt></ruby>ったら、<ruby>税込<rt>ぜいこみ</rt></ruby>でも<ruby>半額<rt>はんがく</rt></ruby>になります」って！",
        "vi": "Nhân viên bảo 'Nếu mua hôm nay, kể cả tính thuế vẫn giảm một nửa giá đấy' kìa!",
        "dur": 5.45,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "やった！じゃあ、明るい服にします。",
        "h": "やった！じゃあ、<ruby>明るい<rt>あかるい</rt></ruby><ruby>服<rt>ふく</rt></ruby>にします。",
        "vi": "Hay quá! Vậy cháu lấy bộ sáng màu ạ.",
        "dur": 4.37,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "靴も見ようか。冬の靴が安いよ。",
        "h": "<ruby>靴<rt>くつ</rt></ruby>も<ruby>見<rt>み</rt></ruby>ようか。<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>靴<rt>くつ</rt></ruby>が<ruby>安い<rt>やすい</rt></ruby>よ。",
        "vi": "Xem giày nữa nhé? Giày mùa đông rẻ đấy.",
        "dur": 4.1,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "この靴、軽くて歩きやすそう。でも、少し高いな。",
        "h": "この<ruby>靴<rt>くつ</rt></ruby>、<ruby>軽<rt>かる</rt></ruby>くて<ruby>歩<rt>ある</rt></ruby>きやすそう。でも、<ruby>少<rt>すこ</rt></ruby>し<ruby>高<rt>たか</rt></ruby>いな。",
        "vi": "Giày này nhẹ, trông dễ đi. Nhưng hơi đắt một chút.",
        "dur": 6.19,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "服が安いから、靴も買えるんじゃない？",
        "h": "<ruby>服<rt>ふく</rt></ruby>が<ruby>安い<rt>やすい</rt></ruby>から、<ruby>靴<rt>くつ</rt></ruby>も<ruby>買<rt>か</rt></ruby>えるんじゃない？",
        "vi": "Quần áo rẻ rồi nên mua giày cũng được chứ nhỉ?",
        "dur": 3.6,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん。でも、来月は旅行だから、お金を使いたくないの。",
        "h": "うん。でも、<ruby>来月<rt>らいげつ</rt></ruby>は<ruby>旅行<rt>りょこう</rt></ruby>だから、<ruby>お金<rt>おかね</rt></ruby>を<ruby>使<rt>つか</rt></ruby>いたくないの。",
        "vi": "Ừ. Nhưng tháng sau đi du lịch nên mình không muốn tiêu tiền.",
        "dur": 6.38,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "そうだね。じゃあ、今日は服だけにしよう。",
        "h": "そうだね。じゃあ、<ruby>今日<rt>きょう</rt></ruby>は<ruby>服<rt>ふく</rt></ruby>だけにしよう。",
        "vi": "Ừ nhỉ. Vậy hôm nay chỉ quần áo thôi nhé.",
        "dur": 4.73,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "カードで払います。袋をください。",
        "h": "カードで<ruby>払<rt>はら</rt></ruby>います。<ruby>袋<rt>ふくろ</rt></ruby>をください。",
        "vi": "Mình trả bằng thẻ. Cho mình túi nhé.",
        "dur": 4.34,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "保証はありますか、って聞いた？",
        "h": "<ruby>保証<rt>ほしょう</rt></ruby>はありますか、って<ruby>聞<rt>き</rt></ruby>いた？",
        "vi": "Cậu hỏi “có bảo hành không ạ?” chưa?",
        "dur": 3.1,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "あ、忘れてた。保証書はあるよ。レシートも大事に残してあるの。",
        "h": "あ、<ruby>忘<rt>わす</rt></ruby>れてた。<ruby>保証書<rt>ほしょうしょ</rt></ruby>はあるよ。レシートも<ruby>大事<rt>だいじ</rt></ruby>に<ruby>残<rt>のこ</rt></ruby>してあるの。",
        "vi": "À, quên mất. Có phiếu bảo hành đấy. Hóa đơn mình cũng giữ kỹ rồi.",
        "dur": 7.66,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "よかった。家で着てみよう。",
        "h": "よかった。<ruby>家<rt>いえ</rt></ruby>で<ruby>着<rt>き</rt></ruby>てみよう。",
        "vi": "May quá. Về nhà mặc thử nhé.",
        "dur": 3.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "レン、服が壊れちゃった。",
        "h": "レン、<ruby>服<rt>ふく</rt></ruby>が<ruby>壊<rt>こわ</rt></ruby>れちゃった。",
        "vi": "Ren ơi, quần áo hỏng mất rồi.",
        "dur": 2.86,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai06-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "えっ、新しい服なのに。交換できるかな。",
        "h": "えっ、<ruby>新しい<rt>あたらしい</rt></ruby><ruby>服<rt>ふく</rt></ruby>なのに。<ruby>交換<rt>こうかん</rt></ruby>できるかな。",
        "vi": "Hả, quần áo mới mà. Đổi được không nhỉ.",
        "dur": 4.82,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai06-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "レシートがあるから、大丈夫だと思う。店に行こう。",
        "h": "レシートがあるから、<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>う。<ruby>店<rt>みせ</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Có hóa đơn nên mình nghĩ không sao. Đi cửa hàng thôi.",
        "dur": 5.83,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "すみません、交換できますか。服が壊れました。",
        "h": "すみません、<ruby>交換<rt>こうかん</rt></ruby>できますか。<ruby>服<rt>ふく</rt></ruby>が<ruby>壊<rt>こわ</rt></ruby>れました。",
        "vi": "Xin lỗi, đổi được không ạ? Quần áo bị hỏng rồi ạ.",
        "dur": 5.23,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "店員さんが「新しい服と交換します」って。よかった！",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんが「<ruby>新しい<rt>あたらしい</rt></ruby><ruby>服<rt>ふく</rt></ruby>と<ruby>交換<rt>こうかん</rt></ruby>します」って。よかった！",
        "vi": "Nhân viên bảo “Đổi bộ mới cho ạ” kìa. May quá!",
        "dur": 6.22,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "在庫があってよかったね。返品じゃなくて交換でいい？",
        "h": "<ruby>在庫<rt>ざいこ</rt></ruby>があってよかったね。<ruby>返品<rt>へんぴん</rt></ruby>じゃなくて<ruby>交換<rt>こうかん</rt></ruby>でいい？",
        "vi": "Có hàng tồn kho may thật nhỉ. Đổi chứ không trả lại, được không?",
        "dur": 5.14,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん、この服が好きだから。ありがとうございました。",
        "h": "うん、この<ruby>服<rt>ふく</rt></ruby>が<ruby>好き<rt>すき</rt></ruby>だから。ありがとうございました。",
        "vi": "Ừ, vì mình thích bộ này mà. Cảm ơn ạ.",
        "dur": 5.38,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "新しい服は大丈夫だといいね。",
        "h": "<ruby>新しい<rt>あたらしい</rt></ruby><ruby>服<rt>ふく</rt></ruby>は<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だといいね。",
        "vi": "Bộ mới không sao thì tốt nhỉ.",
        "dur": 3.24,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai06-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。冬が楽しみだな。この服で旅行に行こう。",
        "h": "うん。<ruby>冬<rt>ふゆ</rt></ruby>が<ruby>楽<rt>たの</rt></ruby>しみだな。この<ruby>服<rt>ふく</rt></ruby>で<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Ừ. Mong mùa đông ghê. Mặc bộ này đi du lịch thôi.",
        "dur": 6.43,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "いいね。旅行の写真がほしいな。",
        "h": "いいね。<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>写真<rt>しゃしん</rt></ruby>がほしいな。",
        "vi": "Hay đấy. Mình muốn có ảnh chuyến đi.",
        "dur": 3.91,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai06-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 7,
    "id": "l7",
    "title": "Bệnh viện",
    "sub": "熱と咳 — sốt và ho",
    "scenes": [
      {
        "t": "Đau họng, sốt ở nhà",
        "jp": "体調が悪い",
        "short": "Không khỏe",
        "setting": "homeIn",
        "sign": "体調",
        "time": "morning"
      },
      {
        "t": "Tiếp tân, bảo hiểm",
        "jp": "受付",
        "short": "Tiếp tân",
        "setting": "hospital",
        "sign": "病院",
        "time": "day"
      },
      {
        "t": "Khám với bác sĩ",
        "jp": "診察",
        "short": "Khám bệnh",
        "setting": "hospitalIn",
        "sign": "診察",
        "time": "day"
      },
      {
        "t": "Nhà thuốc, nghỉ ngơi",
        "jp": "薬局と休養",
        "short": "Nhà thuốc",
        "setting": "pharmacy",
        "sign": "薬局",
        "time": "evening"
      }
    ],
    "props": [
      [
        "medicine",
        "喉が痛い",
        50,
        74,
        92
      ],
      [
        "medicine",
        "熱",
        50,
        74,
        92
      ],
      [
        "medicine",
        "三十八度",
        50,
        74,
        92
      ],
      [
        "hospital",
        "病院",
        50,
        74,
        92
      ],
      [
        "medicine",
        "咳",
        50,
        74,
        92
      ],
      [
        "card",
        "保険証",
        50,
        74,
        92
      ],
      [
        "phone",
        "予約",
        50,
        74,
        92
      ],
      [
        "phone",
        "午前中",
        50,
        74,
        92
      ],
      [
        "phone",
        "熱と咳",
        50,
        74,
        92
      ],
      [
        "bus",
        "タクシー",
        50,
        74,
        92
      ],
      [
        "hospital",
        "受付",
        50,
        74,
        92
      ],
      [
        "card",
        "診察券",
        50,
        74,
        92
      ],
      [
        "doc",
        "予約",
        50,
        74,
        92
      ],
      [
        "hospital",
        "待ってください",
        50,
        74,
        92
      ],
      [
        "clock",
        "待ち時間",
        50,
        74,
        92
      ],
      [
        "coffee",
        "水",
        50,
        74,
        92
      ],
      [
        "hospital",
        "名前",
        50,
        74,
        92
      ],
      [
        "hospital",
        "診察",
        50,
        74,
        92
      ],
      [
        "heart",
        "心配",
        50,
        74,
        92
      ],
      [
        "hospital",
        "医者",
        50,
        74,
        92
      ],
      [
        "medicine",
        "熱・喉",
        50,
        74,
        92
      ],
      [
        "hospital",
        "口を開けて",
        50,
        74,
        92
      ],
      [
        "medicine",
        "眠れない",
        50,
        74,
        92
      ],
      [
        "hospital",
        "検査・血圧",
        50,
        74,
        92
      ],
      [
        "medicine",
        "薬",
        50,
        74,
        92
      ],
      [
        "medicine",
        "薬",
        50,
        74,
        92
      ],
      [
        "school",
        "学校",
        50,
        74,
        92
      ],
      [
        "bed",
        "休養",
        50,
        74,
        92
      ],
      [
        "medicine",
        "薬",
        50,
        74,
        92
      ],
      [
        "doc",
        "処方箋",
        50,
        74,
        92
      ],
      [
        "medicine",
        "薬局",
        50,
        74,
        92
      ],
      [
        "medicine",
        "ご飯の後",
        50,
        74,
        92
      ],
      [
        "medicine",
        "一日三回",
        50,
        74,
        92
      ],
      [
        "bowl",
        "ご飯",
        50,
        74,
        92
      ],
      [
        "heart",
        "ありがとう",
        50,
        74,
        92
      ],
      [
        "school",
        "学校",
        50,
        74,
        92
      ],
      [
        "bed",
        "ゆっくり休む",
        50,
        74,
        92
      ],
      [
        "heart",
        "お大事に",
        50,
        74,
        92
      ],
      [
        "medicine",
        "薬",
        50,
        74,
        92
      ],
      [
        "heart",
        "元気になって",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、今日は元気がないの。喉が痛い…。",
        "h": "レン、<ruby>今日<rt>きょう</rt></ruby>は<ruby>元気<rt>げんき</rt></ruby>がないの。<ruby>喉<rt>のど</rt></ruby>が<ruby>痛い<rt>いたい</rt></ruby>…。",
        "vi": "Ren, hôm nay mình không khỏe. Đau họng…",
        "dur": 5.02,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai07-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "大丈夫？熱があるんじゃない？",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>？<ruby>熱<rt>ねつ</rt></ruby>があるんじゃない？",
        "vi": "Cậu ổn không? Có sốt không vậy?",
        "dur": 3.62,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai07-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "体温計で測ってみる。あ、三十八度もある！問診票も書かなきゃ。",
        "h": "<ruby>体温計<rt>たいおんけい</rt></ruby>で<ruby>測<rt>はか</rt></ruby>ってみる。あ、<ruby>三十八度<rt>さんじゅうはちど</rt></ruby>もある！<ruby>問診票<rt>もんしんひょう</rt></ruby>も<ruby>書<rt>か</rt></ruby>かなきゃ。",
        "vi": "Mình cặp nhiệt kế thử. Á, tới 38 độ luôn! Phải điền cả phiếu khám bệnh nữa.",
        "dur": 8.33,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai07-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "それは心配だ。早く治すために、病院へ行ったほうがいいよ。無理をしないほうがいいよ。",
        "h": "それは<ruby>心配<rt>しんぱい</rt></ruby>だ。<ruby>早<rt>はや</rt></ruby>く<ruby>治<rt>なお</rt></ruby>すために、<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>ったほうがいいよ。<ruby>無理<rt>むり</rt></ruby>をしないほうがいいよ。",
        "vi": "Lo quá. Để mau khỏi bệnh, cậu nên đi bệnh viện đi. Không nên cố quá sức đâu.",
        "dur": 8.47,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai07-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "咳も止まらないの。頭も痛い…。",
        "h": "<ruby>咳<rt>せき</rt></ruby>も<ruby>止<rt>と</rt></ruby>まらないの。<ruby>頭<rt>あたま</rt></ruby>も<ruby>痛<rt>いた</rt></ruby>い…。",
        "vi": "Ho cũng không dừng nữa. Đầu cũng đau…",
        "dur": 4.34,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai07-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "風邪かもしれないね。保険証は持ってる？",
        "h": "<ruby>風邪<rt>かぜ</rt></ruby>かもしれないね。<ruby>保険証<rt>ほけんしょう</rt></ruby>は<ruby>持<rt>も</rt></ruby>ってる？",
        "vi": "Có thể là cảm đấy. Cậu có thẻ bảo hiểm không?",
        "dur": 4.32,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん、鞄の中にある。予約したいな。",
        "h": "うん、<ruby>鞄<rt>かばん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>にある。<ruby>予約<rt>よやく</rt></ruby>したいな。",
        "vi": "Ừ, trong cặp có đây. Mình muốn đặt lịch khám.",
        "dur": 4.87,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "電話しよう。今日の午前中がいいね。",
        "h": "<ruby>電話<rt>でんわ</rt></ruby>しよう。<ruby>今日<rt>きょう</rt></ruby>の<ruby>午前中<rt>ごぜんちゅう</rt></ruby>がいいね。",
        "vi": "Gọi điện thôi. Sáng nay thì tốt nhỉ.",
        "dur": 4.2,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "すみません、予約したいです。熱と咳があります。",
        "h": "すみません、<ruby>予約<rt>よやく</rt></ruby>したいです。<ruby>熱<rt>ねつ</rt></ruby>と<ruby>咳<rt>せき</rt></ruby>があります。",
        "vi": "Xin lỗi, cháu muốn đặt lịch ạ. Cháu bị sốt với ho ạ.",
        "dur": 5.62,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai07-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "十時に予約できたって。タクシーで行こう。",
        "h": "<ruby>十時<rt>じゅうじ</rt></ruby>に<ruby>予約<rt>よやく</rt></ruby>できたって。タクシーで<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Đặt được lúc 10 giờ đấy. Đi taxi thôi.",
        "dur": 4.32,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "病院に来た。受付はどこかな。",
        "h": "<ruby>病院<rt>びょういん</rt></ruby>に<ruby>来<rt>き</rt></ruby>た。<ruby>受付<rt>うけつけ</rt></ruby>はどこかな。",
        "vi": "Đến bệnh viện rồi. Quầy tiếp tân ở đâu nhỉ.",
        "dur": 4.44,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "あそこだよ。診察券と保険証を出して。",
        "h": "あそこだよ。<ruby>診察<rt>しんさつ</rt></ruby><ruby>券<rt>けん</rt></ruby>と<ruby>保険証<rt>ほけんしょう</rt></ruby>を<ruby>出<rt>だ</rt></ruby>して。",
        "vi": "Đằng kia kìa. Đưa thẻ khám với thẻ bảo hiểm ra đi.",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "すみません、十時に予約したユイです。",
        "h": "すみません、<ruby>十時<rt>じゅうじ</rt></ruby>に<ruby>予約<rt>よやく</rt></ruby>したユイです。",
        "vi": "Xin lỗi, cháu là Yui đã đặt lịch 10 giờ ạ.",
        "dur": 4.01,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "看護師さんが「こちらで待ってください」って。",
        "h": "<ruby>看護師<rt>かんごし</rt></ruby>さんが「こちらで<ruby>待<rt>ま</rt></ruby>ってください」って。",
        "vi": "Y tá bảo “Chờ ở đây ạ” kìa.",
        "dur": 3.72,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "待ち時間が長いね。お腹も少し痛いな。",
        "h": "<ruby>待ち時間<rt>まちじかん</rt></ruby>が<ruby>長<rt>なが</rt></ruby>いね。お<ruby>腹<rt>はら</rt></ruby>も<ruby>少<rt>すこ</rt></ruby>し<ruby>痛<rt>いた</rt></ruby>いな。",
        "vi": "Thời gian chờ lâu nhỉ. Bụng cũng hơi đau nữa.",
        "dur": 5.04,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai07-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "水を飲む？ゆっくり休んで。",
        "h": "<ruby>水<rt>みず</rt></ruby>を<ruby>飲<rt>の</rt></ruby>む？ゆっくり<ruby>休<rt>やす</rt></ruby>んで。",
        "vi": "Uống nước không? Nghỉ ngơi thong thả đi.",
        "dur": 3.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "ありがとう。あ、名前が呼ばれた。",
        "h": "ありがとう。あ、<ruby>名前<rt>なまえ</rt></ruby>が<ruby>呼<rt>よ</rt></ruby>ばれた。",
        "vi": "Cảm ơn cậu. À, tên mình được gọi rồi.",
        "dur": 4.37,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "診察は二番だよ。一緒に行こうか。",
        "h": "<ruby>診察<rt>しんさつ</rt></ruby>は<ruby>二番<rt>にばん</rt></ruby>だよ。<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>こうか。",
        "vi": "Khám ở phòng số hai đấy. Đi cùng nhé?",
        "dur": 4.25,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん、お願い。少し心配なの。",
        "h": "うん、お<ruby>願<rt>ねが</rt></ruby>い。<ruby>少<rt>すこ</rt></ruby>し<ruby>心配<rt>しんぱい</rt></ruby>なの。",
        "vi": "Ừ, nhờ cậu. Mình hơi lo.",
        "dur": 4.39,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai07-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "大丈夫。医者さんは親切だよ。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。<ruby>医者<rt>いしゃ</rt></ruby>さんは<ruby>親切<rt>しんせつ</rt></ruby>だよ。",
        "vi": "Không sao đâu. Bác sĩ tốt bụng lắm.",
        "dur": 3.96,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "先生、昨日から熱があります。喉も痛いです。",
        "h": "<ruby>先生<rt>せんせい</rt></ruby>、<ruby>昨日<rt>きのう</rt></ruby>から<ruby>熱<rt>ねつ</rt></ruby>があります。<ruby>喉<rt>のど</rt></ruby>も<ruby>痛<rt>いた</rt></ruby>いです。",
        "vi": "Thưa bác sĩ, từ hôm qua cháu bị sốt ạ. Họng cũng đau ạ.",
        "dur": 5.76,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai07-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "医者さんが「いつからですか。口を開けてください」って。",
        "h": "<ruby>医者<rt>いしゃ</rt></ruby>さんが「いつからですか。<ruby>口<rt>くち</rt></ruby>を<ruby>開<rt>ひら</rt></ruby>けてください」って。",
        "vi": "Bác sĩ hỏi “Từ khi nào vậy? Mở miệng ra nhé” đấy.",
        "dur": 5.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "咳が止まらなくて、夜眠れませんでした。",
        "h": "<ruby>咳<rt>せき</rt></ruby>が<ruby>止<rt>と</rt></ruby>まらなくて、<ruby>夜<rt>よる</rt></ruby><ruby>眠<rt>ねむ</rt></ruby>れませんでした。",
        "vi": "Ho không dừng nên đêm cháu không ngủ được ạ.",
        "dur": 4.25,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai07-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "検査をしましょう、って。血圧も測るみたい。",
        "h": "<ruby>検査<rt>けんさ</rt></ruby>をしましょう、って。<ruby>血圧<rt>けつあつ</rt></ruby>も<ruby>測<rt>はか</rt></ruby>るみたい。",
        "vi": "Bác sĩ bảo làm xét nghiệm đấy. Hình như đo cả huyết áp nữa.",
        "dur": 4.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "薬はありますか。痛いのは好きじゃなくて…。",
        "h": "<ruby>薬<rt>くすり</rt></ruby>はありますか。<ruby>痛い<rt>いたい</rt></ruby>のは<ruby>好き<rt>すき</rt></ruby>じゃなくて…。",
        "vi": "Có thuốc không ạ. Cháu không thích đau…",
        "dur": 4.9,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai07-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "大丈夫、薬で治るよ。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>、<ruby>薬<rt>くすり</rt></ruby>で<ruby>治<rt>なお</rt></ruby>るよ。",
        "vi": "Không sao, uống thuốc là khỏi đấy.",
        "dur": 3.05,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "よかった。風邪ですか。学校は休んだほうがいいですか。",
        "h": "よかった。<ruby>風邪<rt>かぜ</rt></ruby>ですか。<ruby>学校<rt>がっこう</rt></ruby>は<ruby>休<rt>やす</rt></ruby>んだほうがいいですか。",
        "vi": "May quá. Là cảm ạ? Cháu có nên nghỉ học không ạ?",
        "dur": 6.74,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai07-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "「二日休んだらどうですか」と言われました。ゆっくり休養してね。",
        "h": "「<ruby>二日<rt>ふつか</rt></ruby><ruby>休<rt>やす</rt></ruby>んだらどうですか」と<ruby>言<rt>い</rt></ruby>われました。ゆっくり<ruby>休養<rt>きゅうよう</rt></ruby>してね。",
        "vi": "Bác sĩ bảo là 'Nghỉ hai ngày xem sao?'. Nghỉ ngơi thoải mái nhé.",
        "dur": 5.64,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "薬はどこで買えますか。",
        "h": "<ruby>薬<rt>くすり</rt></ruby>はどこで<ruby>買<rt>か</rt></ruby>えますか。",
        "vi": "Thuốc mua ở đâu được ạ?",
        "dur": 2.74,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "病院の前の薬局だよ。処方箋を出して、副作用も聞こう。",
        "h": "<ruby>病院<rt>びょういん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>の<ruby>薬局<rt>やっきょく</rt></ruby>だよ。<ruby>処方箋<rt>しょほうせん</rt></ruby>を<ruby>出<rt>だ</rt></ruby>して、<ruby>副作用<rt>ふくさよう</rt></ruby>も<ruby>聞<rt>き</rt></ruby>こう。",
        "vi": "Hiệu thuốc ngay trước bệnh viện đấy. Nộp đơn thuốc rồi hỏi cả tác dụng phụ luôn nhé.",
        "dur": 6.29,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "薬局に来た。すみません、薬をお願いします。",
        "h": "<ruby>薬局<rt>やっきょく</rt></ruby>に<ruby>来<rt>き</rt></ruby>た。すみません、<ruby>薬<rt>くすり</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Đến nhà thuốc rồi. Xin lỗi, cho cháu thuốc ạ.",
        "dur": 5.57,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "薬局の人が「ご飯の後で飲んでください」って。",
        "h": "<ruby>薬局<rt>やっきょく</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「<ruby>ご飯<rt>ごはん</rt></ruby>の<ruby>後<rt>あと</rt></ruby>で<ruby>飲<rt>の</rt></ruby>んでください」って。",
        "vi": "Người ở nhà thuốc bảo “Uống sau bữa ăn ạ” kìa.",
        "dur": 4.32,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "一日三回だね。眠い薬もあるんだ。",
        "h": "<ruby>一日三回<rt>いちにちさんかい</rt></ruby>だね。<ruby>眠い<rt>ねむい</rt></ruby><ruby>薬<rt>くすり</rt></ruby>もあるんだ。",
        "vi": "Một ngày ba lần nhỉ. Có cả thuốc gây buồn ngủ nữa.",
        "dur": 4.92,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "家に帰ったら、寝よう。ご飯も作るよ。",
        "h": "<ruby>家<rt>いえ</rt></ruby>に<ruby>帰<rt>かえ</rt></ruby>ったら、<ruby>寝<rt>ね</rt></ruby>よう。<ruby>ご飯<rt>ごはん</rt></ruby>も<ruby>作<rt>つく</rt></ruby>るよ。",
        "vi": "Về nhà rồi ngủ thôi. Mình nấu cơm nữa nhé.",
        "dur": 4.87,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai07-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "レン、ありがとう。親切だね。",
        "h": "レン、ありがとう。<ruby>親切<rt>しんせつ</rt></ruby>だね。",
        "vi": "Ren, cảm ơn cậu. Cậu tốt bụng ghê.",
        "dur": 4.2,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai07-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "友達だからね。元気になったら、学校に行こう。",
        "h": "<ruby>友達<rt>ともだち</rt></ruby>だからね。<ruby>元気<rt>げんき</rt></ruby>になったら、<ruby>学校<rt>がっこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Bạn bè mà. Khỏe rồi thì đi học thôi.",
        "dur": 5.21,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。宿題は後でやる。これからは早く寝るようにするよ。",
        "h": "うん。<ruby>宿題<rt>しゅくだい</rt></ruby>は<ruby>後<rt>あと</rt></ruby>でやる。これからは<ruby>早<rt>はや</rt></ruby>く<ruby>寝<rt>ね</rt></ruby>るようにするよ。",
        "vi": "Ừ. Bài tập làm sau. Từ giờ tớ sẽ cố gắng đi ngủ sớm hơn.",
        "dur": 7.03,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai07-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "お大事に。明日、また来るね。",
        "h": "お<ruby>大事<rt>だいじ</rt></ruby>に。<ruby>明日<rt>あした</rt></ruby>、また<ruby>来る<rt>くる</rt></ruby>ね。",
        "vi": "Mau khỏe nhé. Mai mình lại đến nhé.",
        "dur": 4.1,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai07-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "ありがとう。薬を飲んで寝るね。おやすみ。",
        "h": "ありがとう。<ruby>薬<rt>くすり</rt></ruby>を<ruby>飲<rt>の</rt></ruby>んで<ruby>寝<rt>ね</rt></ruby>るね。おやすみ。",
        "vi": "Cảm ơn cậu. Mình uống thuốc rồi ngủ nhé. Chúc ngủ ngon.",
        "dur": 5.83,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai07-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "おやすみ。早く元気になってね。",
        "h": "おやすみ。<ruby>早<rt>はや</rt></ruby>く<ruby>元気<rt>げんき</rt></ruby>になってね。",
        "vi": "Chúc ngủ ngon. Mau khỏe lại nhé.",
        "dur": 3.79,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai07-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 8,
    "id": "l8",
    "title": "Thủ tục & Bưu điện",
    "sub": "市役所と郵便局 — tòa thị chính và bưu điện",
    "scenes": [
      {
        "t": "Đổi địa chỉ ở tòa thị chính",
        "jp": "市役所で",
        "short": "Tòa thị chính",
        "setting": "office",
        "sign": "市役所",
        "time": "day"
      },
      {
        "t": "Giấy tờ, con dấu",
        "jp": "書類と印鑑",
        "short": "Giấy tờ",
        "setting": "officeIn",
        "sign": "窓口",
        "time": "day"
      },
      {
        "t": "Gửi kiện về Việt Nam",
        "jp": "荷物を送る",
        "short": "Gửi kiện",
        "setting": "post",
        "sign": "郵便局",
        "time": "day"
      },
      {
        "t": "Giao lại khi vắng nhà",
        "jp": "再配達",
        "short": "Giao lại",
        "setting": "home",
        "sign": "再配達",
        "time": "evening"
      }
    ],
    "props": [
      [
        "doc",
        "住所変更",
        50,
        74,
        92
      ],
      [
        "office",
        "市役所",
        50,
        74,
        92
      ],
      [
        "card",
        "在留カード",
        50,
        74,
        92
      ],
      [
        "stamp",
        "印鑑",
        50,
        74,
        92
      ],
      [
        "doc",
        "書き方",
        50,
        74,
        92
      ],
      [
        "doc",
        "番号",
        50,
        74,
        92
      ],
      [
        "doc",
        "手続き",
        50,
        74,
        92
      ],
      [
        "doc",
        "書類",
        50,
        74,
        92
      ],
      [
        "doc",
        "氏名・住所",
        50,
        74,
        92
      ],
      [
        "doc",
        "ゆっくり書く",
        50,
        74,
        92
      ],
      [
        "card",
        "本人確認",
        50,
        74,
        92
      ],
      [
        "card",
        "新しい住所",
        50,
        74,
        92
      ],
      [
        "doc",
        "住民票",
        50,
        74,
        92
      ],
      [
        "money",
        "三百円",
        50,
        74,
        92
      ],
      [
        "card",
        "保険証",
        50,
        74,
        92
      ],
      [
        "box",
        "郵便",
        50,
        74,
        92
      ],
      [
        "box",
        "荷物",
        50,
        74,
        92
      ],
      [
        "box",
        "内容物",
        50,
        74,
        92
      ],
      [
        "gift",
        "お菓子・葉書",
        50,
        74,
        92
      ],
      [
        "box",
        "速達",
        50,
        74,
        92
      ],
      [
        "box",
        "ベトナムまで",
        50,
        74,
        92
      ],
      [
        "doc",
        "宛名",
        50,
        74,
        92
      ],
      [
        "doc",
        "差出人",
        50,
        74,
        92
      ],
      [
        "money",
        "料金",
        50,
        74,
        92
      ],
      [
        "doc",
        "切手・葉書",
        50,
        74,
        92
      ],
      [
        "doc",
        "封筒",
        50,
        74,
        92
      ],
      [
        "box",
        "荷造り",
        50,
        74,
        92
      ],
      [
        "heart",
        "ありがとうございました",
        50,
        74,
        92
      ],
      [
        "heart",
        "友達",
        50,
        74,
        92
      ],
      [
        "doc",
        "不在票",
        50,
        74,
        92
      ],
      [
        "box",
        "荷物",
        50,
        74,
        92
      ],
      [
        "phone",
        "再配達",
        50,
        74,
        92
      ],
      [
        "box",
        "明日の夜",
        50,
        74,
        92
      ],
      [
        "clock",
        "七時から九時",
        50,
        74,
        92
      ],
      [
        "book",
        "学校の本",
        50,
        74,
        92
      ],
      [
        "heart",
        "お疲れ様",
        50,
        74,
        92
      ],
      [
        "heart",
        "ありがとう",
        50,
        74,
        92
      ],
      [
        "doc",
        "手続き",
        50,
        74,
        92
      ],
      [
        "doc",
        "書き方",
        50,
        74,
        92
      ],
      [
        "coffee",
        "お茶",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、引っ越したから、住所を変更しなきゃ。",
        "h": "レン、<ruby>引っ越<rt>ひっこ</rt></ruby>したから、<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>変更<rt>へんこう</rt></ruby>しなきゃ。",
        "vi": "Ren, chuyển nhà rồi nên mình phải đổi địa chỉ.",
        "dur": 4.42,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "市役所に行こう。手続きは十四日までだよ。",
        "h": "<ruby>市役所<rt>しやくしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。<ruby>手続き<rt>てつづき</rt></ruby>は<ruby>十四日<rt>じゅうよっか</rt></ruby>までだよ。",
        "vi": "Đi tòa thị chính thôi. Thủ tục hạn mười bốn ngày đấy.",
        "dur": 4.7,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "在留カードとパスポートがあるよ。",
        "h": "<ruby>在留<rt>ざいりゅう</rt></ruby>カードとパスポートがあるよ。",
        "vi": "Mình có thẻ lưu trú với hộ chiếu rồi.",
        "dur": 3.43,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "印鑑も必要かな。ある？",
        "h": "<ruby>印鑑<rt>いんかん</rt></ruby>も<ruby>必要<rt>ひつよう</rt></ruby>かな。ある？",
        "vi": "Con dấu cũng cần không nhỉ. Cậu có không?",
        "dur": 3.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん。でも、書き方が分からないな。",
        "h": "うん。でも、<ruby>書き方<rt>かきかた</rt></ruby>が<ruby>分<rt>わ</rt></ruby>からないな。",
        "vi": "Ừ. Nhưng mình không biết cách viết.",
        "dur": 4.58,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai08-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "まず番号札を取って、窓口で書いてもらおう。親切に教えてくれるよ。",
        "h": "まず<ruby>番号札<rt>ばんごうふだ</rt></ruby>を<ruby>取<rt>と</rt></ruby>って、<ruby>窓口<rt>まどぐち</rt></ruby>で<ruby>書<rt>か</rt></ruby>いてもらおう。<ruby>親切<rt>しんせつ</rt></ruby>に<ruby>教<rt>おし</rt></ruby>えてくれるよ。",
        "vi": "Trước tiên lấy số thứ tự rồi nhờ quầy viết giúp. Họ chỉ dẫn tận tình cho mình đấy.",
        "dur": 6.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "すみません、住所を変更したいです。手続きを教えてください。",
        "h": "すみません、<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>変更<rt>へんこう</rt></ruby>したいです。<ruby>手続<rt>てつづ</rt></ruby>きを<ruby>教<rt>おし</rt></ruby>えてください。",
        "vi": "Xin lỗi, cháu muốn đổi địa chỉ ạ. Chỉ cháu thủ tục với ạ.",
        "dur": 6.53,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai08-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "窓口の人が「この書類に書いてください」って。",
        "h": "<ruby>窓口<rt>まどぐち</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「この<ruby>書類<rt>しょるい</rt></ruby>に<ruby>書<rt>か</rt></ruby>いてください」って。",
        "vi": "Người ở quầy bảo “Viết vào giấy tờ này ạ” kìa.",
        "dur": 4.22,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "氏名と生年月日と新しい住所だね。国籍も書くの？",
        "h": "<ruby>氏名<rt>しめい</rt></ruby>と<ruby>生年月日<rt>せいねんがっぴ</rt></ruby>と<ruby>新<rt>あたら</rt></ruby>しい<ruby>住所<rt>じゅうしょ</rt></ruby>だね。<ruby>国籍<rt>こくせき</rt></ruby>も<ruby>書<rt>か</rt></ruby>くの？",
        "vi": "Họ tên, ngày sinh với địa chỉ mới nhỉ. Quốc tịch cũng viết hả?",
        "dur": 6.41,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "間違いがないようにゆっくり書いて。分からないときは「分かりません」と言いますよ。",
        "h": "<ruby>間違<rt>まちが</rt></ruby>いがないようにゆっくり<ruby>書<rt>か</rt></ruby>いて。<ruby>分<rt>わ</rt></ruby>からないときは「<ruby>分<rt>わ</rt></ruby>かりません」と<ruby>言<rt>い</rt></ruby>いますよ。",
        "vi": "Viết từ từ để không bị nhầm nhé. Lúc không hiểu thì cứ nói 'Tôi không hiểu' nhé.",
        "dur": 6.65,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "書けた！本人確認をします、って言われたよ。",
        "h": "<ruby>書<rt>か</rt></ruby>けた！<ruby>本人<rt>ほんにん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>をします、って<ruby>言<rt>い</rt></ruby>われたよ。",
        "vi": "Viết xong rồi! Người ta bảo sẽ xác minh danh tính đấy.",
        "dur": 5.26,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai08-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "在留カードに新しい住所を書くよ。",
        "h": "<ruby>在留<rt>ざいりゅう</rt></ruby>カードに<ruby>新しい<rt>あたらしい</rt></ruby><ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>書く<rt>かく</rt></ruby>よ。",
        "vi": "Viết địa chỉ mới lên thẻ lưu trú đấy.",
        "dur": 3.36,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "住民票もほしいな。銀行の手続きに要るんだ。",
        "h": "<ruby>住民票<rt>じゅうみんひょう</rt></ruby>もほしいな。<ruby>銀行<rt>ぎんこう</rt></ruby>の<ruby>手続<rt>てつづ</rt></ruby>きに<ruby>要<rt>い</rt></ruby>るんだ。",
        "vi": "Mình cũng muốn giấy chứng nhận cư trú nữa. Cần cho thủ tục ngân hàng.",
        "dur": 5.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "一枚三百円だよ。今日はコピーしなくてもいいですよ。",
        "h": "<ruby>一枚<rt>いちまい</rt></ruby><ruby>三百円<rt>さんびゃくえん</rt></ruby>だよ。<ruby>今日<rt>きょう</rt></ruby>はコピーしなくてもいいですよ。",
        "vi": "Một tờ 300 yên đấy. Hôm nay không cần phải photo đâu.",
        "dur": 5.33,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "保険証の住所も変更するの？",
        "h": "<ruby>保険証<rt>ほけんしょう</rt></ruby>の<ruby>住所<rt>じゅうしょ</rt></ruby>も<ruby>変更<rt>へんこう</rt></ruby>するの？",
        "vi": "Địa chỉ trên thẻ bảo hiểm cũng đổi à?",
        "dur": 3.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "うん、新しいのが郵便で届くよ。",
        "h": "うん、<ruby>新<rt>あたら</rt></ruby>しいのが<ruby>郵便<rt>ゆうびん</rt></ruby>で<ruby>届<rt>とど</rt></ruby>くよ。",
        "vi": "Ừ, thẻ mới sẽ gửi qua bưu điện đến đấy.",
        "dur": 3.6,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "よかった。次は郵便局だね。友達に荷物を送りたいの。",
        "h": "よかった。<ruby>次<rt>つぎ</rt></ruby>は<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>だね。<ruby>友達<rt>ともだち</rt></ruby>に<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>送<rt>おく</rt></ruby>りたいの。",
        "vi": "May quá. Tiếp theo là bưu điện nhỉ. Mình muốn gửi hàng cho bạn.",
        "dur": 7.39,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai08-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "ベトナムまで？内容物は何？",
        "h": "ベトナムまで？<ruby>内容物<rt>ないようぶつ</rt></ruby>は<ruby>何<rt>なに</rt></ruby>？",
        "vi": "Đến Việt Nam hả? Bên trong có gì vậy?",
        "dur": 3.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "お菓子と葉書と写真だよ。二キロぐらい。",
        "h": "お<ruby>菓子<rt>かし</rt></ruby>と<ruby>葉書<rt>はがき</rt></ruby>と<ruby>写真<rt>しゃしん</rt></ruby>だよ。<ruby>二<rt>ふた</rt></ruby>キロぐらい。",
        "vi": "Bánh kẹo, bưu thiếp với ảnh đấy. Khoảng hai ký.",
        "dur": 4.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "大切な書類なら書留にしたほうがいいよ。間に合うかどうか確認しよう。",
        "h": "<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>書類<rt>しょるい</rt></ruby>なら<ruby>書留<rt>かきとめ</rt></ruby>にしたほうがいいよ。<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>うかどうか<ruby>確認<rt>かくにん</rt></ruby>しよう。",
        "vi": "Nếu là giấy tờ quan trọng thì nên gửi thư bảo đảm đấy. Kiểm tra xem có kịp không nhé.",
        "dur": 6.43,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "すみません、荷物を送りたいです。ベトナムまでお願いします。",
        "h": "すみません、<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>送<rt>おく</rt></ruby>りたいです。ベトナムまでお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Xin lỗi, cháu muốn gửi hàng ạ. Đến Việt Nam giúp cháu ạ.",
        "dur": 6.36,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai08-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "宛名は英語で書くんだよ。郵便番号も忘れないで。",
        "h": "<ruby>宛名<rt>あてな</rt></ruby>は<ruby>英語<rt>えいご</rt></ruby>で<ruby>書<rt>か</rt></ruby>くんだよ。<ruby>郵便番号<rt>ゆうびんばんごう</rt></ruby>も<ruby>忘<rt>わす</rt></ruby>れないで。",
        "vi": "Địa chỉ người nhận viết bằng tiếng Anh đấy. Đừng quên mã bưu điện nhé.",
        "dur": 5.16,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "差出人は私の名前と住所だね。電話番号も書く？",
        "h": "<ruby>差出人<rt>さしだしにん</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>と<ruby>住所<rt>じゅうしょ</rt></ruby>だね。<ruby>電話番号<rt>でんわばんごう</rt></ruby>も<ruby>書<rt>か</rt></ruby>く？",
        "vi": "Người gửi là tên với địa chỉ của mình nhỉ. Số điện thoại cũng viết hả?",
        "dur": 6.48,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "うん。大きい荷物は料金が高いよ。",
        "h": "うん。<ruby>大きい<rt>おおきい</rt></ruby><ruby>荷物<rt>にもつ</rt></ruby>は<ruby>料金<rt>りょうきん</rt></ruby>が<ruby>高い<rt>たかい</rt></ruby>よ。",
        "vi": "Ừ. Hàng to thì phí cao đấy.",
        "dur": 4.51,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "切手も買いたいな。葉書を友達に出したいの。",
        "h": "<ruby>切手<rt>きって</rt></ruby>も<ruby>買<rt>か</rt></ruby>いたいな。<ruby>葉書<rt>はがき</rt></ruby>を<ruby>友達<rt>ともだち</rt></ruby>に<ruby>出<rt>だ</rt></ruby>したいの。",
        "vi": "Mình cũng muốn mua tem nữa. Muốn gửi bưu thiếp cho bạn.",
        "dur": 5.33,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "封筒も要る？あそこに売ってるよ。",
        "h": "<ruby>封筒<rt>ふうとう</rt></ruby>も<ruby>要<rt>い</rt></ruby>る？あそこに<ruby>売<rt>う</rt></ruby>ってるよ。",
        "vi": "Phong bì cũng cần không? Bán ở đằng kia kìa.",
        "dur": 3.91,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "ありがとう。あ、荷造りはこれで大丈夫ですか。",
        "h": "ありがとう。あ、<ruby>荷造<rt>にづく</rt></ruby>りはこれで<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>ですか。",
        "vi": "Cảm ơn cậu. À, đóng gói thế này ổn không ạ?",
        "dur": 5.52,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "窓口の人が「大丈夫です。ありがとうございました」って。",
        "h": "<ruby>窓口<rt>まどぐち</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>です。ありがとうございました」って。",
        "vi": "Người ở quầy bảo “Được rồi ạ. Cảm ơn ạ” kìa.",
        "dur": 5.78,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai08-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "よかった。友達が嬉しいといいな。",
        "h": "よかった。<ruby>友達<rt>ともだち</rt></ruby>が<ruby>嬉しい<rt>うれしい</rt></ruby>といいな。",
        "vi": "May quá. Bạn mình vui thì tốt nhỉ.",
        "dur": 4.49,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ユイ、家に不在票があったよ。",
        "h": "ユイ、<ruby>家<rt>いえ</rt></ruby>に<ruby>不在票<rt>ふざいひょう</rt></ruby>があったよ。",
        "vi": "Yui, ở nhà có giấy báo vắng nhà đấy.",
        "dur": 3.31,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "えっ、何の荷物かな。昨日、家にいなかったから。",
        "h": "えっ、<ruby>何<rt>なに</rt></ruby>の<ruby>荷物<rt>にもつ</rt></ruby>かな。<ruby>昨日<rt>きのう</rt></ruby>、<ruby>家<rt>いえ</rt></ruby>にいなかったから。",
        "vi": "Hả, hàng gì vậy nhỉ. Hôm qua mình không ở nhà mà.",
        "dur": 5.88,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai08-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "再配達をお願いしよう。電話でできるよ。",
        "h": "<ruby>再配達<rt>さいはいたつ</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いしよう。<ruby>電話<rt>でんわ</rt></ruby>でできるよ。",
        "vi": "Xin giao lại thôi. Qua điện thoại được đấy.",
        "dur": 4.68,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "明日の夜に再配達をお願いします。",
        "h": "<ruby>明日<rt>あした</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>に<ruby>再<rt>さい</rt></ruby><ruby>配達<rt>はいたつ</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Nhờ giao lại vào tối mai ạ.",
        "dur": 3.84,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "時間は七時から九時だね。その時間は家にいてね。",
        "h": "<ruby>時間<rt>じかん</rt></ruby>は<ruby>七時<rt>しちじ</rt></ruby>から<ruby>九時<rt>くじ</rt></ruby>だね。その<ruby>時間<rt>じかん</rt></ruby>は<ruby>家<rt>いえ</rt></ruby>にいてね。",
        "vi": "Giờ từ 7 đến 9 giờ nhỉ. Giờ đó ở nhà nhé.",
        "dur": 5.02,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。あ、荷物は学校の本だった。よかった。",
        "h": "うん。あ、<ruby>荷物<rt>にもつ</rt></ruby>は<ruby>学校<rt>がっこう</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>だった。よかった。",
        "vi": "Ừ. À, hàng là sách của trường. May quá.",
        "dur": 6.38,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai08-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "手続きが全部終わったね。お疲れ様。",
        "h": "<ruby>手続<rt>てつづ</rt></ruby>きが<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>終<rt>お</rt></ruby>わったね。お<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>。",
        "vi": "Thủ tục xong hết rồi nhỉ. Vất vả rồi.",
        "dur": 4.3,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai08-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "レンがいてよかった。ありがとう。",
        "h": "レンがいてよかった。ありがとう。",
        "vi": "Có Ren ở đây thật may. Cảm ơn cậu.",
        "dur": 4.06,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai08-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "どういたしまして。次は僕の手続きも教えてね。",
        "h": "どういたしまして。<ruby>次<rt>つぎ</rt></ruby>は<ruby>僕<rt>ぼく</rt></ruby>の<ruby>手続き<rt>てつづき</rt></ruby>も<ruby>教<rt>おし</rt></ruby>えてね。",
        "vi": "Không có gì. Lần tới dạy mình thủ tục của mình nữa nhé.",
        "dur": 4.9,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん、もう書き方がわかるよ。",
        "h": "うん、もう<ruby>書き方<rt>かきかた</rt></ruby>がわかるよ。",
        "vi": "Ừ, mình biết cách viết rồi.",
        "dur": 3.0,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai08-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "じゃあ、帰ってお茶でも飲もう。",
        "h": "じゃあ、<ruby>帰<rt>かえ</rt></ruby>ってお<ruby>茶<rt>ちゃ</rt></ruby>でも<ruby>飲<rt>の</rt></ruby>もう。",
        "vi": "Vậy về uống trà thôi.",
        "dur": 3.24,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai08-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 9,
    "id": "l9",
    "title": "Việc làm thêm",
    "sub": "アルバイト初日 — ngày đầu làm thêm",
    "scenes": [
      {
        "t": "Phỏng vấn ở konbini",
        "jp": "面接",
        "short": "Phỏng vấn",
        "setting": "konbini",
        "sign": "コンビニ",
        "time": "day"
      },
      {
        "t": "Ngày đầu học việc",
        "jp": "研修",
        "short": "Học việc",
        "setting": "shelves",
        "sign": "研修",
        "time": "evening"
      },
      {
        "t": "Ca làm, sai sót",
        "jp": "ミスと謝罪",
        "short": "Sai sót",
        "setting": "counter",
        "sign": "レジ",
        "time": "night"
      },
      {
        "t": "Đổi ca, tiền lương",
        "jp": "シフトと給料",
        "short": "Đổi ca",
        "setting": "konbini",
        "sign": "シフト",
        "time": "evening"
      }
    ],
    "props": [
      [
        "konbini",
        "面接",
        50,
        74,
        92
      ],
      [
        "doc",
        "履歴書",
        50,
        74,
        92
      ],
      [
        "camera",
        "写真",
        50,
        74,
        92
      ],
      [
        "heart",
        "挨拶",
        50,
        74,
        92
      ],
      [
        "doc",
        "面接",
        50,
        74,
        92
      ],
      [
        "konbini",
        "経験",
        50,
        74,
        92
      ],
      [
        "heart",
        "接客",
        50,
        74,
        92
      ],
      [
        "calendar",
        "シフト",
        50,
        74,
        92
      ],
      [
        "money",
        "時給",
        50,
        74,
        92
      ],
      [
        "money",
        "交通費",
        50,
        74,
        92
      ],
      [
        "shirt",
        "アルバイト",
        50,
        74,
        92
      ],
      [
        "heart",
        "先輩",
        50,
        74,
        92
      ],
      [
        "heart",
        "教えてください",
        50,
        74,
        92
      ],
      [
        "box",
        "品出し",
        50,
        74,
        92
      ],
      [
        "onigiri",
        "期限",
        50,
        74,
        92
      ],
      [
        "box",
        "古い物を前に",
        50,
        74,
        92
      ],
      [
        "counter",
        "レジ",
        50,
        74,
        92
      ],
      [
        "heart",
        "接客の言葉",
        50,
        74,
        92
      ],
      [
        "card",
        "ポイントカード",
        50,
        74,
        92
      ],
      [
        "clock",
        "休憩",
        50,
        74,
        92
      ],
      [
        "money",
        "お釣り",
        50,
        74,
        92
      ],
      [
        "heart",
        "すみません",
        50,
        74,
        92
      ],
      [
        "money",
        "数える",
        50,
        74,
        92
      ],
      [
        "heart",
        "大丈夫ですよ",
        50,
        74,
        92
      ],
      [
        "heart",
        "注意",
        50,
        74,
        92
      ],
      [
        "trash",
        "掃除",
        50,
        74,
        92
      ],
      [
        "trash",
        "ゴミ",
        50,
        74,
        92
      ],
      [
        "heart",
        "衛生",
        50,
        74,
        92
      ],
      [
        "heart",
        "お疲れ様でした",
        50,
        74,
        92
      ],
      [
        "konbini",
        "仕事",
        50,
        74,
        92
      ],
      [
        "calendar",
        "シフト変更",
        50,
        74,
        92
      ],
      [
        "phone",
        "連絡",
        50,
        74,
        92
      ],
      [
        "calendar",
        "試験",
        50,
        74,
        92
      ],
      [
        "heart",
        "勉強してね",
        50,
        74,
        92
      ],
      [
        "money",
        "給料日",
        50,
        74,
        92
      ],
      [
        "bank",
        "銀行口座",
        50,
        74,
        92
      ],
      [
        "gift",
        "お菓子",
        50,
        74,
        92
      ],
      [
        "heart",
        "責任",
        50,
        74,
        92
      ],
      [
        "heart",
        "仕事も勉強も",
        50,
        74,
        92
      ],
      [
        "heart",
        "相談",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、アルバイトをしたいの。コンビニの面接に行くよ。",
        "h": "レン、アルバイトをしたいの。コンビニの<ruby>面接<rt>めんせつ</rt></ruby>に<ruby>行<rt>い</rt></ruby>くよ。",
        "vi": "Ren, mình muốn làm thêm. Mình đi phỏng vấn ở konbini đây.",
        "dur": 5.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "大丈夫だよ。履歴書はある？",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だよ。<ruby>履歴書<rt>りれきしょ</rt></ruby>はある？",
        "vi": "Không sao đâu. Cậu có sơ yếu lý lịch không?",
        "dur": 3.67,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん。写真もあるよ。少し心配だな。",
        "h": "うん。<ruby>写真<rt>しゃしん</rt></ruby>もあるよ。<ruby>少<rt>すこ</rt></ruby>し<ruby>心配<rt>しんぱい</rt></ruby>だな。",
        "vi": "Ừ. Có cả ảnh nữa. Mình hơi lo.",
        "dur": 5.71,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai09-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "大丈夫。挨拶を元気にすればいいよ。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。<ruby>挨拶<rt>あいさつ</rt></ruby>を<ruby>元気<rt>げんき</rt></ruby>にすればいいよ。",
        "vi": "Không sao đâu. Chào hỏi tươi tỉnh là được.",
        "dur": 4.37,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "失礼します。面接をお願いします。",
        "h": "<ruby>失礼<rt>しつれい</rt></ruby>します。<ruby>面接<rt>めんせつ</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Xin phép ạ. Cháu đến phỏng vấn ạ.",
        "dur": 4.68,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai09-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "店長さんが「経験はありますか」って聞いてるよ。",
        "h": "<ruby>店長<rt>てんちょう</rt></ruby>さんが「<ruby>経験<rt>けいけん</rt></ruby>はありますか」って<ruby>聞<rt>き</rt></ruby>いてるよ。",
        "vi": "Quản lý tiệm hỏi “Có kinh nghiệm không?” đấy.",
        "dur": 4.32,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "経験はありません。でも、接客を勉強したいです。",
        "h": "<ruby>経験<rt>けいけん</rt></ruby>はありません。でも、<ruby>接客<rt>せっきゃく</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>したいです。",
        "vi": "Cháu chưa có kinh nghiệm ạ. Nhưng cháu muốn học phục vụ khách ạ.",
        "dur": 5.95,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai09-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "シフトは週に三回、午後から夜までだって。",
        "h": "シフトは<ruby>週<rt>しゅう</rt></ruby>に<ruby>三回<rt>さんかい</rt></ruby>、<ruby>午後<rt>ごご</rt></ruby>から<ruby>夜<rt>よる</rt></ruby>までだって。",
        "vi": "Ca làm một tuần ba lần, từ chiều đến tối đấy.",
        "dur": 4.1,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "学校の後だから、大丈夫です。時給はいくらですか。",
        "h": "<ruby>学校<rt>がっこう</rt></ruby>の<ruby>後<rt>あと</rt></ruby>だから、<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>です。<ruby>時給<rt>じきゅう</rt></ruby>はいくらですか。",
        "vi": "Sau giờ học nên cháu ổn ạ. Lương theo giờ bao nhiêu ạ?",
        "dur": 6.12,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "時給は千百円、交通費も出るって。よかったね！",
        "h": "<ruby>時給<rt>じきゅう</rt></ruby>は<ruby>千<rt>せん</rt></ruby><ruby>百円<rt>ひゃくえん</rt></ruby>、<ruby>交通費<rt>こうつうひ</rt></ruby>も<ruby>出<rt>で</rt></ruby>るって。よかったね！",
        "vi": "Lương giờ 1100 yên, có cả tiền đi lại đấy. May thật nhỉ!",
        "dur": 5.47,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "今日はアルバイトの日！制服を着たよ。",
        "h": "<ruby>今日<rt>きょう</rt></ruby>はアルバイトの<ruby>日<rt>ひ</rt></ruby>！<ruby>制服<rt>せいふく</rt></ruby>を<ruby>着<rt>き</rt></ruby>たよ。",
        "vi": "Hôm nay là ngày làm thêm! Mình mặc đồng phục rồi.",
        "dur": 4.7,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "名札もあるね。先輩に挨拶しよう。",
        "h": "<ruby>名札<rt>なふだ</rt></ruby>もあるね。<ruby>先輩<rt>せんぱい</rt></ruby>に<ruby>挨拶<rt>あいさつ</rt></ruby>しよう。",
        "vi": "Có cả thẻ tên nữa nhỉ. Chào tiền bối thôi.",
        "dur": 4.3,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "よろしくお願いします。まず棚を並べる練習をさせてください。",
        "h": "よろしくお<ruby>願<rt>ねが</rt></ruby>いします。まず<ruby>棚<rt>たな</rt></ruby>を<ruby>並<rt>なら</rt></ruby>べる<ruby>練習<rt>れんしゅう</rt></ruby>をさせてください。",
        "vi": "Mong được giúp đỡ ạ. Trước tiên cho cháu tập xếp hàng lên kệ ạ.",
        "dur": 6.36,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai09-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "先輩が「まず品出しをしよう」って。棚に商品を並べるんだ。",
        "h": "<ruby>先輩<rt>せんぱい</rt></ruby>が「まず<ruby>品<rt>ひん</rt></ruby><ruby>出<rt>だ</rt></ruby>しをしよう」って。<ruby>棚<rt>たな</rt></ruby>に<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>並<rt>なら</rt></ruby>べるんだ。",
        "vi": "Tiền bối bảo “trước tiên xếp hàng lên kệ nhé” đấy. Xếp sản phẩm lên kệ đấy.",
        "dur": 6.12,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "おにぎりはここ、弁当はあそこだね。期限も見るの？",
        "h": "おにぎりはここ、<ruby>弁当<rt>べんとう</rt></ruby>はあそこだね。<ruby>期限<rt>きげん</rt></ruby>も<ruby>見る<rt>みる</rt></ruby>の？",
        "vi": "Cơm nắm ở đây, cơm hộp ở kia nhỉ. Xem cả hạn nữa à?",
        "dur": 5.95,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "そう。古い物を前に置くんだよ。",
        "h": "そう。<ruby>古<rt>ふる</rt></ruby>い<ruby>物<rt>もの</rt></ruby>を<ruby>前<rt>まえ</rt></ruby>に<ruby>置<rt>お</rt></ruby>くんだよ。",
        "vi": "Đúng rồi. Đặt đồ cũ ra phía trước đấy.",
        "dur": 3.91,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "レジも覚えなきゃ。お客さんに何と言いますか。",
        "h": "レジも<ruby>覚<rt>おぼ</rt></ruby>えなきゃ。お<ruby>客<rt>きゃく</rt></ruby>さんに<ruby>何<rt>なに</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
        "vi": "Phải nhớ cả quầy thu ngân nữa. Nói gì với khách vậy?",
        "dur": 5.16,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "「いらっしゃいませ」「袋はご利用ですか」「温めますか」だよ。",
        "h": "「いらっしゃいませ」「<ruby>袋<rt>ふくろ</rt></ruby>はご<ruby>利用<rt>りよう</rt></ruby>ですか」「<ruby>温<rt>あたた</rt></ruby>めますか」だよ。",
        "vi": "“Irasshaimase”, “Quý khách có dùng túi không?”, “Có hâm nóng không?” đấy.",
        "dur": 4.63,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "練習しよう。いらっしゃいませ！ポイントカードはお持ちですか。",
        "h": "<ruby>練習<rt>れんしゅう</rt></ruby>しよう。いらっしゃいませ！ポイントカードはお<ruby>持<rt>も</rt></ruby>ちですか。",
        "vi": "Luyện tập nào. Irasshaimase! Quý khách có thẻ điểm không ạ?",
        "dur": 6.91,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "すぐ覚えられるよ。休憩は六時から三十分だよ。",
        "h": "すぐ<ruby>覚<rt>おぼ</rt></ruby>えられるよ。<ruby>休憩<rt>きゅうけい</rt></ruby>は<ruby>六時<rt>ろくじ</rt></ruby>から<ruby>三十分<rt>さんじゅっぷん</rt></ruby>だよ。",
        "vi": "Cậu sẽ nhớ được ngay thôi. Giờ nghỉ từ 6 giờ, ba mươi phút đấy.",
        "dur": 5.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "いらっしゃいませ。あ、お釣りを間違えちゃった！",
        "h": "いらっしゃいませ。あ、お<ruby>釣<rt>つ</rt></ruby>りを<ruby>間違<rt>まちが</rt></ruby>えちゃった！",
        "vi": "Irasshaimase. Á, mình thối tiền nhầm rồi!",
        "dur": 5.04,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai09-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "大丈夫。まず謝ろう。すみません、間違えました。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。まず<ruby>謝<rt>あやま</rt></ruby>ろう。すみません、<ruby>間違<rt>まちが</rt></ruby>えました。",
        "vi": "Không sao. Xin lỗi trước đã. Xin lỗi, cháu nhầm ạ.",
        "dur": 6.36,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "ミスをしてすみません。もう一度数えます。",
        "h": "ミスをしてすみません。もう<ruby>一度<rt>いちど</rt></ruby><ruby>数<rt>かぞ</rt></ruby>えます。",
        "vi": "Cháu sai sót xin lỗi ạ. Cháu đếm lại ạ.",
        "dur": 5.02,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai09-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "お客さんが「大丈夫ですよ」って。親切だね。",
        "h": "お<ruby>客<rt>きゃく</rt></ruby>さんが「<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>ですよ」って。<ruby>親切<rt>しんせつ</rt></ruby>だね。",
        "vi": "Khách bảo “Không sao đâu ạ” kìa. Tốt bụng nhỉ.",
        "dur": 5.11,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "よかった。でも、注意しなきゃ。",
        "h": "よかった。でも、<ruby>注意<rt>ちゅうい</rt></ruby>しなきゃ。",
        "vi": "May quá. Nhưng phải chú ý hơn.",
        "dur": 4.37,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "みんなミスするよ。掃除も仕事の一つだね。",
        "h": "みんなミスするよ。<ruby>掃除<rt>そうじ</rt></ruby>も<ruby>仕事<rt>しごと</rt></ruby>の<ruby>一つ<rt>ひとつ</rt></ruby>だね。",
        "vi": "Ai cũng mắc lỗi mà. Dọn dẹp cũng là một phần công việc nhỉ.",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "床を掃除して、ゴミを捨てるんだね。安全も大切だね。",
        "h": "<ruby>床<rt>ゆか</rt></ruby>を<ruby>掃除<rt>そうじ</rt></ruby>して、ゴミを<ruby>捨<rt>す</rt></ruby>てるんだね。<ruby>安全<rt>あんぜん</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>だね。",
        "vi": "Lau sàn rồi đổ rác nhỉ. An toàn cũng quan trọng nhỉ.",
        "dur": 6.41,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "そう。手を洗って、衛生に注意しよう。",
        "h": "そう。<ruby>手<rt>て</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>って、<ruby>衛生<rt>えいせい</rt></ruby>に<ruby>注意<rt>ちゅうい</rt></ruby>しよう。",
        "vi": "Đúng rồi. Rửa tay rồi chú ý vệ sinh thôi.",
        "dur": 4.85,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "今日もお疲れ様でした。明日も仕事をします。",
        "h": "<ruby>今日<rt>きょう</rt></ruby>もお<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>でした。<ruby>明日<rt>あした</rt></ruby>も<ruby>仕事<rt>しごと</rt></ruby>をします。",
        "vi": "Hôm nay vất vả rồi ạ. Mai cháu cũng làm việc ạ.",
        "dur": 5.38,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ユイ、仕事が上手になったね。",
        "h": "ユイ、<ruby>仕事<rt>しごと</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>になったね。",
        "vi": "Yui làm việc giỏi lên rồi nhỉ.",
        "dur": 3.31,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "レン、来週のシフトを変更したいの。試験があるんだ。",
        "h": "レン、<ruby>来週<rt>らいしゅう</rt></ruby>のシフトを<ruby>変更<rt>へんこう</rt></ruby>したいの。<ruby>試験<rt>しけん</rt></ruby>があるんだ。",
        "vi": "Ren, mình muốn đổi ca tuần sau. Có kỳ thi đấy.",
        "dur": 5.95,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai09-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "店長に早く連絡したほうがいいよ。",
        "h": "<ruby>店長<rt>てんちょう</rt></ruby>に<ruby>早<rt>はや</rt></ruby>く<ruby>連絡<rt>れんらく</rt></ruby>したほうがいいよ。",
        "vi": "Nên liên lạc với quản lý sớm thì hơn đấy.",
        "dur": 3.24,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "すみません、来週のシフトを代わらせてもらえますか。試験があるんです。",
        "h": "すみません、<ruby>来週<rt>らいしゅう</rt></ruby>のシフトを<ruby>代<rt>か</rt></ruby>わらせてもらえますか。<ruby>試験<rt>しけん</rt></ruby>があるんです。",
        "vi": "Xin lỗi, cho cháu nhờ đổi ca tuần sau được không ạ? Vì cháu có kỳ thi.",
        "dur": 6.89,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai09-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "店長さんが「大丈夫ですよ。勉強してね」っておっしゃったよ。",
        "h": "<ruby>店長<rt>てんちょう</rt></ruby>さんが「<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>ですよ。<ruby>勉強<rt>べんきょう</rt></ruby>してね」っておっしゃったよ。",
        "vi": "Quản lý vừa nói là “Không sao đâu, cứ học tốt nhé” đấy.",
        "dur": 5.93,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "よかった。給料日はいつですか。",
        "h": "よかった。<ruby>給料日<rt>きゅうりょうび</rt></ruby>はいつですか。",
        "vi": "May quá. Ngày lương là khi nào ạ?",
        "dur": 4.25,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "毎月二十五日だよ。銀行口座に入るんだ。",
        "h": "<ruby>毎月<rt>まいつき</rt></ruby><ruby>二十五日<rt>にじゅうごにち</rt></ruby>だよ。<ruby>銀行口座<rt>ぎんこうこうざ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>るんだ。",
        "vi": "Ngày 25 hàng tháng đấy. Vào tài khoản ngân hàng đấy.",
        "dur": 4.9,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "給料で友達にお菓子を買いたいな。",
        "h": "<ruby>給料<rt>きゅうりょう</rt></ruby>で<ruby>友達<rt>ともだち</rt></ruby>にお<ruby>菓子<rt>かし</rt></ruby>を<ruby>買<rt>か</rt></ruby>いたいな。",
        "vi": "Mình muốn dùng lương mua bánh kẹo cho bạn.",
        "dur": 3.72,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "いいね。ユイは責任があるよ。",
        "h": "いいね。ユイは<ruby>責任<rt>せきにん</rt></ruby>があるよ。",
        "vi": "Hay nhỉ. Yui có trách nhiệm ghê.",
        "dur": 3.74,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "ありがとう。仕事も勉強も、両方する！",
        "h": "ありがとう。<ruby>仕事<rt>しごと</rt></ruby>も<ruby>勉強<rt>べんきょう</rt></ruby>も、<ruby>両方<rt>りょうほう</rt></ruby>する！",
        "vi": "Cảm ơn cậu. Việc làm với học, mình làm cả hai!",
        "dur": 5.26,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai09-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "うん。相談したいことがあったら、言ってね。",
        "h": "うん。<ruby>相談<rt>そうだん</rt></ruby>したいことがあったら、<ruby>言<rt>い</rt></ruby>ってね。",
        "vi": "Ừ. Có gì muốn trao đổi thì cứ nói nhé.",
        "dur": 4.68,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai09-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 10,
    "id": "l10",
    "title": "Ngân hàng",
    "sub": "口座と送金 — tài khoản và chuyển tiền",
    "scenes": [
      {
        "t": "Mở tài khoản",
        "jp": "口座を作る",
        "short": "Mở tài khoản",
        "setting": "bank",
        "sign": "銀行",
        "time": "day"
      },
      {
        "t": "Thẻ và mã PIN",
        "jp": "カードと暗証番号",
        "short": "Thẻ ngân hàng",
        "setting": "bankIn",
        "sign": "ATM",
        "time": "day"
      },
      {
        "t": "Chuyển tiền về nhà",
        "jp": "送金",
        "short": "Chuyển tiền",
        "setting": "bankIn",
        "sign": "送金",
        "time": "day"
      },
      {
        "t": "Mất thẻ, cấp lại",
        "jp": "カードをなくした",
        "short": "Mất thẻ",
        "setting": "bank",
        "sign": "再発行",
        "time": "evening"
      }
    ],
    "props": [
      [
        "bank",
        "口座",
        50,
        74,
        92
      ],
      [
        "stamp",
        "印鑑",
        50,
        74,
        92
      ],
      [
        "doc",
        "住所・電話番号",
        50,
        74,
        92
      ],
      [
        "bank",
        "窓口",
        50,
        74,
        92
      ],
      [
        "bank",
        "口座を作りたい",
        50,
        74,
        92
      ],
      [
        "card",
        "本人確認",
        50,
        74,
        92
      ],
      [
        "doc",
        "署名",
        50,
        74,
        92
      ],
      [
        "card",
        "暗証番号",
        50,
        74,
        92
      ],
      [
        "heart",
        "秘密",
        50,
        74,
        92
      ],
      [
        "bank",
        "通帳",
        50,
        74,
        92
      ],
      [
        "card",
        "ATM",
        50,
        74,
        92
      ],
      [
        "card",
        "暗証番号",
        50,
        74,
        92
      ],
      [
        "money",
        "残高",
        50,
        74,
        92
      ],
      [
        "money",
        "自動引き落とし",
        50,
        74,
        92
      ],
      [
        "money",
        "現金",
        50,
        74,
        92
      ],
      [
        "money",
        "手数料",
        50,
        74,
        92
      ],
      [
        "doc",
        "明細",
        50,
        74,
        92
      ],
      [
        "card",
        "大切に",
        50,
        74,
        92
      ],
      [
        "money",
        "送金",
        50,
        74,
        92
      ],
      [
        "money",
        "振込",
        50,
        74,
        92
      ],
      [
        "money",
        "ベトナムに送金",
        50,
        74,
        92
      ],
      [
        "doc",
        "口座番号",
        50,
        74,
        92
      ],
      [
        "money",
        "三万円",
        50,
        74,
        92
      ],
      [
        "money",
        "手数料",
        50,
        74,
        92
      ],
      [
        "heart",
        "友達",
        50,
        74,
        92
      ],
      [
        "doc",
        "領収書",
        50,
        74,
        92
      ],
      [
        "phone",
        "電話",
        50,
        74,
        92
      ],
      [
        "heart",
        "優しい",
        50,
        74,
        92
      ],
      [
        "card",
        "カードをなくした",
        50,
        74,
        92
      ],
      [
        "phone",
        "カードを止める",
        50,
        74,
        92
      ],
      [
        "card",
        "ATM",
        50,
        74,
        92
      ],
      [
        "card",
        "止めた",
        50,
        74,
        92
      ],
      [
        "card",
        "再発行",
        50,
        74,
        92
      ],
      [
        "bank",
        "通帳",
        50,
        74,
        92
      ],
      [
        "card",
        "暗証番号",
        50,
        74,
        92
      ],
      [
        "doc",
        "住所変更",
        50,
        74,
        92
      ],
      [
        "money",
        "お金は大切",
        50,
        74,
        92
      ],
      [
        "card",
        "新しいカード",
        50,
        74,
        92
      ],
      [
        "bag",
        "鞄に入れる",
        50,
        74,
        92
      ],
      [
        "home",
        "帰ろう",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、銀行口座を作りたいの。給料が入るんだ。",
        "h": "レン、<ruby>銀行口座<rt>ぎんこうこうざ</rt></ruby>を<ruby>作<rt>つく</rt></ruby>りたいの。<ruby>給料<rt>きゅうりょう</rt></ruby>が<ruby>入<rt>はい</rt></ruby>るんだ。",
        "vi": "Ren, mình muốn mở tài khoản ngân hàng. Lương sẽ vào đó đấy.",
        "dur": 5.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "銀行に行こう。在留カードと印鑑はある？",
        "h": "<ruby>銀行<rt>ぎんこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。<ruby>在留<rt>ざいりゅう</rt></ruby>カードと<ruby>印鑑<rt>いんかん</rt></ruby>はある？",
        "vi": "Đi ngân hàng thôi. Cậu có thẻ lưu trú với con dấu không?",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん。住所と電話番号も書くんだよね。",
        "h": "うん。<ruby>住所<rt>じゅうしょ</rt></ruby>と<ruby>電話番号<rt>でんわばんごう</rt></ruby>も<ruby>書<rt>か</rt></ruby>くんだよね。",
        "vi": "Ừ. Viết cả địa chỉ với số điện thoại đúng không nhỉ.",
        "dur": 4.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そう。窓口で「口座を作りたいです」って言って。",
        "h": "そう。<ruby>窓口<rt>まどぐち</rt></ruby>で「<ruby>口座<rt>こうざ</rt></ruby>を<ruby>作<rt>つく</rt></ruby>りたいです」って<ruby>言<rt>い</rt></ruby>って。",
        "vi": "Đúng rồi. Ở quầy nói “cháu muốn mở tài khoản ạ” nhé.",
        "dur": 5.21,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "すみません、窓口に伺います。新しい口座の作り方を教えていただけますか。",
        "h": "すみません、<ruby>窓口<rt>まどぐち</rt></ruby>に<ruby>伺<rt>うかが</rt></ruby>います。<ruby>新<rt>あたら</rt></ruby>しい<ruby>口座<rt>こうざ</rt></ruby>の<ruby>作<rt>つく</rt></ruby>り<ruby>方<rt>かた</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えていただけますか。",
        "vi": "Xin lỗi, cháu xin phép tới quầy hỏi ạ. Anh/chị hướng dẫn giúp cháu cách mở tài khoản mới được không ạ?",
        "dur": 8.04,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai10-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "窓口の人が「本人確認をします」って。在留カードを出して。",
        "h": "<ruby>窓口<rt>まどぐち</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「<ruby>本人確認<rt>ほんにんかくにん</rt></ruby>をします」って。<ruby>在留<rt>ざいりゅう</rt></ruby>カードを<ruby>出<rt>だ</rt></ruby>して。",
        "vi": "Người ở quầy bảo “Xác nhận danh tính ạ” kìa. Đưa thẻ lưu trú ra đi.",
        "dur": 6.29,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "書類に名前と住所を書いたよ。署名もした。",
        "h": "<ruby>書類<rt>しょるい</rt></ruby>に<ruby>名前<rt>なまえ</rt></ruby>と<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>書<rt>か</rt></ruby>いたよ。<ruby>署名<rt>しょめい</rt></ruby>もした。",
        "vi": "Mình viết tên với địa chỉ vào giấy rồi. Ký tên nữa.",
        "dur": 5.26,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "暗証番号は四つだよ。誕生日は危険だよ。",
        "h": "<ruby>暗証番号<rt>あんしょうばんごう</rt></ruby>は<ruby>四つ<rt>よっつ</rt></ruby>だよ。<ruby>誕生日<rt>たんじょうび</rt></ruby>は<ruby>危険<rt>きけん</rt></ruby>だよ。",
        "vi": "Mã PIN có bốn số đấy. Ngày sinh thì nguy hiểm đấy.",
        "dur": 4.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "わかった。誰にも教えないようにする。",
        "h": "わかった。<ruby>誰<rt>だれ</rt></ruby>にも<ruby>教<rt>おし</rt></ruby>えないようにする。",
        "vi": "Hiểu rồi. Mình sẽ không nói cho ai biết.",
        "dur": 4.68,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "通帳とカードは一週間で届くはずです。引き落としの設定もできるよ。",
        "h": "<ruby>通帳<rt>つうちょう</rt></ruby>とカードは<ruby>一週間<rt>いっしゅうかん</rt></ruby>で<ruby>届<rt>とど</rt></ruby>くはずです。<ruby>引<rt>ひ</rt></ruby>き<ruby>落<rt>お</rt></ruby>としの<ruby>設定<rt>せってい</rt></ruby>もできるよ。",
        "vi": "Sổ ngân hàng và thẻ chắc chắn một tuần sẽ tới. Cài đặt trừ tiền tự động cũng được đấy.",
        "dur": 6.6,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "カードが届いた！ATMでお金を引き出してみたいな。",
        "h": "カードが<ruby>届<rt>とど</rt></ruby>いた！ATMで<ruby>お金<rt>おかね</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>き<ruby>出<rt>だ</rt></ruby>してみたいな。",
        "vi": "Thẻ đến rồi! Mình muốn thử rút tiền ở ATM.",
        "dur": 5.76,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai10-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "まずカードを入れて、暗証番号を使うんだ。",
        "h": "まずカードを<ruby>入<rt>はい</rt></ruby>れて、<ruby>暗証番号<rt>あんしょうばんごう</rt></ruby>を<ruby>使<rt>つか</rt></ruby>うんだ。",
        "vi": "Trước tiên cho thẻ vào rồi dùng mã PIN đấy.",
        "dur": 4.37,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "残高を確認したいです。あ、一万円入ってる！",
        "h": "<ruby>残高<rt>ざんだか</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>したいです。あ、<ruby>一万円<rt>いちまんえん</rt></ruby><ruby>入<rt>はい</rt></ruby>ってる！",
        "vi": "Mình muốn kiểm tra số dư. Á, có 1 vạn yên trong đó!",
        "dur": 5.9,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai10-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "給料だね。家賃は自動で引き落とされるよ。",
        "h": "<ruby>給料<rt>きゅうりょう</rt></ruby>だね。<ruby>家賃<rt>やちん</rt></ruby>は<ruby>自動<rt>じどう</rt></ruby>で<ruby>引<rt>ひ</rt></ruby>き<ruby>落<rt>お</rt></ruby>とされるよ。",
        "vi": "Lương đấy nhỉ. Tiền nhà sẽ tự động trừ đấy.",
        "dur": 4.56,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "便利だね。現金も少し引き出そう。",
        "h": "<ruby>便利<rt>べんり</rt></ruby>だね。<ruby>現金<rt>げんきん</rt></ruby>も<ruby>少<rt>すこ</rt></ruby>し<ruby>引<rt>ひ</rt></ruby>き<ruby>出<rt>だ</rt></ruby>そう。",
        "vi": "Tiện nhỉ. Rút ít tiền mặt nữa thôi.",
        "dur": 4.75,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "手数料がかかる時間もあるから、注意してね。",
        "h": "<ruby>手数料<rt>てすうりょう</rt></ruby>がかかる<ruby>時間<rt>じかん</rt></ruby>もあるから、<ruby>注意<rt>ちゅうい</rt></ruby>してね。",
        "vi": "Có giờ mất phí nữa nên chú ý nhé.",
        "dur": 4.13,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "昼は手数料がないんだね。明細も出たよ。",
        "h": "<ruby>昼<rt>ひる</rt></ruby>は<ruby>手数料<rt>てすうりょう</rt></ruby>がないんだね。<ruby>明細<rt>めいさい</rt></ruby>も<ruby>出<rt>だ</rt></ruby>たよ。",
        "vi": "Ban ngày không mất phí nhỉ. Sao kê cũng ra rồi.",
        "dur": 5.33,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "カードは大切だよ。なくさないでね。",
        "h": "カードは<ruby>大切<rt>たいせつ</rt></ruby>だよ。なくさないでね。",
        "vi": "Thẻ quan trọng đấy. Đừng làm mất nhé.",
        "dur": 4.06,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん。友達に送金もしたいな。",
        "h": "うん。<ruby>友達<rt>ともだち</rt></ruby>に<ruby>送金<rt>そうきん</rt></ruby>もしたいな。",
        "vi": "Ừ. Mình cũng muốn gửi tiền cho bạn nữa.",
        "dur": 4.3,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "振込を聞こう。手数料がいくらか確認するよ。",
        "h": "<ruby>振込<rt>ふりこみ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>こう。<ruby>手数料<rt>てすうりょう</rt></ruby>がいくらか<ruby>確認<rt>かくにん</rt></ruby>するよ。",
        "vi": "Hỏi chuyển khoản thôi. Để tớ kiểm tra xem phí mất bao nhiêu.",
        "dur": 4.92,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "すみません、ベトナムに送金したいです。",
        "h": "すみません、ベトナムに<ruby>送金<rt>そうきん</rt></ruby>したいです。",
        "vi": "Xin lỗi, cháu muốn gửi tiền về Việt Nam ạ.",
        "dur": 4.13,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai10-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "振込先の名前と口座番号が要るよ。",
        "h": "<ruby>振込先<rt>ふりこみさき</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>と<ruby>口座番号<rt>こうざばんごう</rt></ruby>が<ruby>要<rt>い</rt></ruby>るよ。",
        "vi": "Cần tên người nhận với số tài khoản đấy.",
        "dur": 3.53,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "友達の名前と住所を書いたよ。三万円です。",
        "h": "<ruby>友達<rt>ともだち</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>と<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>書<rt>か</rt></ruby>いたよ。<ruby>三万円<rt>さんまんえん</rt></ruby>です。",
        "vi": "Mình viết tên với địa chỉ của bạn rồi. Ba vạn yên ạ.",
        "dur": 5.52,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "手数料は二千円だって。少し高いね。",
        "h": "<ruby>手数料<rt>てすうりょう</rt></ruby>は<ruby>二千<rt>にせん</rt></ruby><ruby>円<rt>えん</rt></ruby>だって。<ruby>少<rt>すこ</rt></ruby>し<ruby>高<rt>たか</rt></ruby>いね。",
        "vi": "Phí là 2000 yên đấy. Hơi đắt nhỉ.",
        "dur": 4.39,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai10-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "でも、友達が嬉しいから。お願いします。",
        "h": "でも、<ruby>友達<rt>ともだち</rt></ruby>が<ruby>嬉しい<rt>うれしい</rt></ruby>から。お<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Nhưng bạn mình sẽ vui mà. Nhờ anh/chị ạ.",
        "dur": 5.23,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "領収書はある？大切だよ。",
        "h": "<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>はある？<ruby>大切<rt>たいせつ</rt></ruby>だよ。",
        "vi": "Có biên lai không? Quan trọng đấy.",
        "dur": 3.67,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん。友達に電話する。",
        "h": "うん。<ruby>友達<rt>ともだち</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>する。",
        "vi": "Ừ. Mình gọi điện cho bạn.",
        "dur": 3.77,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "友達は嬉しいよ。ユイは親切だね。",
        "h": "<ruby>友達<rt>ともだち</rt></ruby>は<ruby>嬉しい<rt>うれしい</rt></ruby>よ。ユイは<ruby>親切<rt>しんせつ</rt></ruby>だね。",
        "vi": "Bạn cậu sẽ vui đấy. Yui tốt bụng nhỉ.",
        "dur": 4.32,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai10-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "レン、キャッシュカードをなくしてしまいました！",
        "h": "レン、キャッシュカードをなくしてしまいました！",
        "vi": "Ren ơi, mình làm mất thẻ ATM mất rồi!",
        "dur": 3.7,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai10-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "えっ、どこで？まず銀行に電話して止めよう。",
        "h": "えっ、どこで？まず<ruby>銀行<rt>ぎんこう</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>して<ruby>止<rt>と</rt></ruby>めよう。",
        "vi": "Hả, ở đâu? Trước tiên gọi ngân hàng khóa thẻ đã.",
        "dur": 4.99,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai10-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "コンビニのATMに忘れたかもしれない。",
        "h": "コンビニのATMに<ruby>忘<rt>わす</rt></ruby>れたかもしれない。",
        "vi": "Có thể mình quên ở ATM konbini.",
        "dur": 3.86,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai10-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "銀行の人が「カードを止めました」って。よかった。",
        "h": "<ruby>銀行<rt>ぎんこう</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「カードを<ruby>止<rt>と</rt></ruby>めました」って。よかった。",
        "vi": "Người ngân hàng bảo “đã khóa thẻ rồi” đấy. May quá.",
        "dur": 5.21,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "再発行をお願いします。何日かかりますか。",
        "h": "<ruby>再発行<rt>さいはっこう</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いします。<ruby>何日<rt>なんにち</rt></ruby>かかりますか。",
        "vi": "Nhờ cấp lại giúp cháu ạ. Mất mấy ngày ạ?",
        "dur": 5.33,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai10-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "一週間だって。通帳でお金を引き出せるよ。",
        "h": "<ruby>一週間<rt>いっしゅうかん</rt></ruby>だって。<ruby>通帳<rt>つうちょう</rt></ruby>で<ruby>お金<rt>おかね</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>き<ruby>出<rt>だ</rt></ruby>せるよ。",
        "vi": "Một tuần đấy. Dùng sổ tiết kiệm rút tiền được đấy.",
        "dur": 4.73,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "よかった。暗証番号も変更したほうがいいよね。",
        "h": "よかった。<ruby>暗証番号<rt>あんしょうばんごう</rt></ruby>も<ruby>変更<rt>へんこう</rt></ruby>したほうがいいよね。",
        "vi": "May quá. Mã PIN cũng nên đổi nhỉ.",
        "dur": 5.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "そうだね。住所を変更したら、銀行にも連絡するんだよ。",
        "h": "そうだね。<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>変更<rt>へんこう</rt></ruby>したら、<ruby>銀行<rt>ぎんこう</rt></ruby>にも<ruby>連絡<rt>れんらく</rt></ruby>するんだよ。",
        "vi": "Ừ nhỉ. Đổi địa chỉ rồi thì cũng liên lạc ngân hàng đấy.",
        "dur": 5.9,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "わかった。お金は大切だね。",
        "h": "わかった。<ruby>お金<rt>おかね</rt></ruby>は<ruby>大切<rt>たいせつ</rt></ruby>だね。",
        "vi": "Hiểu rồi. Tiền quan trọng nhỉ.",
        "dur": 4.15,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "新しいカードが来たら確認しよう。",
        "h": "<ruby>新しい<rt>あたらしい</rt></ruby>カードが<ruby>来<rt>き</rt></ruby>たら<ruby>確認<rt>かくにん</rt></ruby>しよう。",
        "vi": "Thẻ mới đến thì kiểm tra thôi.",
        "dur": 3.34,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai10-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。次はなくさないように、鞄に入れる。",
        "h": "うん。<ruby>次<rt>つぎ</rt></ruby>はなくさないように、<ruby>鞄<rt>かばん</rt></ruby>に<ruby>入<rt>はい</rt></ruby>れる。",
        "vi": "Ừ. Lần tới để không mất, mình cho vào túi.",
        "dur": 5.35,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "いいね。じゃあ、家に帰ろう。",
        "h": "いいね。じゃあ、<ruby>家<rt>いえ</rt></ruby>に<ruby>帰<rt>かえ</rt></ruby>ろう。",
        "vi": "Hay đấy. Vậy về nhà thôi.",
        "dur": 4.06,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai10-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 11,
    "id": "l11",
    "title": "Du lịch",
    "sub": "京都旅行 — chuyến đi Kyoto",
    "scenes": [
      {
        "t": "Lên kế hoạch đi Kyoto",
        "jp": "旅行の計画",
        "short": "Kế hoạch",
        "setting": "cafe",
        "sign": "旅行",
        "time": "day"
      },
      {
        "t": "Khách sạn, check-in",
        "jp": "ホテルで",
        "short": "Khách sạn",
        "setting": "hotel",
        "sign": "ホテル",
        "time": "evening"
      },
      {
        "t": "Đền chùa, chụp ảnh",
        "jp": "神社と写真",
        "short": "Tham quan",
        "setting": "shrine",
        "sign": "神社",
        "time": "day"
      },
      {
        "t": "Onsen, quà, kỷ niệm",
        "jp": "温泉と土産",
        "short": "Onsen",
        "setting": "onsen",
        "sign": "温泉",
        "time": "sunset"
      }
    ],
    "props": [
      [
        "map",
        "京都",
        50,
        74,
        92
      ],
      [
        "shrine",
        "神社・お寺",
        50,
        74,
        92
      ],
      [
        "sakura",
        "桜",
        50,
        74,
        92
      ],
      [
        "hotel",
        "ホテル",
        50,
        74,
        92
      ],
      [
        "phone",
        "予約",
        50,
        74,
        92
      ],
      [
        "money",
        "料金",
        50,
        74,
        92
      ],
      [
        "train",
        "電車の切符",
        50,
        74,
        92
      ],
      [
        "camera",
        "カメラ",
        50,
        74,
        92
      ],
      [
        "rain",
        "傘",
        50,
        74,
        92
      ],
      [
        "sun",
        "明日は大丈夫",
        50,
        74,
        92
      ],
      [
        "sun",
        "京都",
        50,
        74,
        92
      ],
      [
        "bag",
        "荷物を預ける",
        50,
        74,
        92
      ],
      [
        "hotel",
        "チェックイン",
        50,
        74,
        92
      ],
      [
        "key",
        "鍵",
        50,
        74,
        92
      ],
      [
        "bowl",
        "朝食",
        50,
        74,
        92
      ],
      [
        "onsen",
        "温泉",
        50,
        74,
        92
      ],
      [
        "mountain",
        "景色",
        50,
        74,
        92
      ],
      [
        "shrine",
        "神社",
        50,
        74,
        92
      ],
      [
        "map",
        "地図",
        50,
        74,
        92
      ],
      [
        "bus",
        "バス",
        50,
        74,
        92
      ],
      [
        "sakura",
        "桜",
        50,
        74,
        92
      ],
      [
        "camera",
        "写真",
        50,
        74,
        92
      ],
      [
        "shrine",
        "神社",
        50,
        74,
        92
      ],
      [
        "shrine",
        "お寺",
        50,
        74,
        92
      ],
      [
        "gift",
        "お土産",
        50,
        74,
        92
      ],
      [
        "gift",
        "人気のお菓子",
        50,
        74,
        92
      ],
      [
        "gift",
        "二つください",
        50,
        74,
        92
      ],
      [
        "sunset",
        "川",
        50,
        74,
        92
      ],
      [
        "heart",
        "足が痛い",
        50,
        74,
        92
      ],
      [
        "onsen",
        "温泉",
        50,
        74,
        92
      ],
      [
        "onsen",
        "温泉",
        50,
        74,
        92
      ],
      [
        "bowl",
        "夕食",
        50,
        74,
        92
      ],
      [
        "bowl",
        "味噌汁",
        50,
        74,
        92
      ],
      [
        "castle",
        "城",
        50,
        74,
        92
      ],
      [
        "bag",
        "買い物",
        50,
        74,
        92
      ],
      [
        "clock",
        "集合場所",
        50,
        74,
        92
      ],
      [
        "bed",
        "おやすみ",
        50,
        74,
        92
      ],
      [
        "sun",
        "明日も楽しみ",
        50,
        74,
        92
      ],
      [
        "heart",
        "思い出",
        50,
        74,
        92
      ],
      [
        "map",
        "また旅行",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、週末に旅行に行きたいな。京都はどう？",
        "h": "レン、<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>きたいな。<ruby>京都<rt>きょうと</rt></ruby>はどう？",
        "vi": "Ren, cuối tuần mình muốn đi du lịch. Kyoto thế nào?",
        "dur": 5.35,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "いいね！僕は前に行ったことがあるよ。京都は神社とお寺が有名らしいです。",
        "h": "いいね！<ruby>僕<rt>ぼく</rt></ruby>は<ruby>前<rt>まえ</rt></ruby>に<ruby>行<rt>い</rt></ruby>ったことがあるよ。<ruby>京都<rt>きょうと</rt></ruby>は<ruby>神社<rt>じんじゃ</rt></ruby>とお<ruby>寺<rt>てら</rt></ruby>が<ruby>有名<rt>ゆうめい</rt></ruby>らしいです。",
        "vi": "Hay đấy! Tớ đã từng đi trước đây rồi. Nghe nói Kyoto nổi tiếng đền thần và chùa chiền lắm.",
        "dur": 7.61,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "桜も見たいな。ホテルを予約しなきゃ。",
        "h": "<ruby>桜<rt>さくら</rt></ruby>も<ruby>見<rt>み</rt></ruby>たいな。ホテルを<ruby>予約<rt>よやく</rt></ruby>しなきゃ。",
        "vi": "Mình cũng muốn ngắm hoa anh đào nữa. Phải đặt khách sạn thôi.",
        "dur": 4.8,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "駅の近くのホテルが便利だよ。朝食もあるね。",
        "h": "<ruby>駅<rt>えき</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くのホテルが<ruby>便利<rt>べんり</rt></ruby>だよ。<ruby>朝食<rt>ちょうしょく</rt></ruby>もあるね。",
        "vi": "Khách sạn gần ga tiện đấy. Có cả bữa sáng nữa nhỉ.",
        "dur": 4.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "予約したいです。二名で一泊です。",
        "h": "<ruby>予約<rt>よやく</rt></ruby>したいです。<ruby>二名<rt>にめい</rt></ruby>で<ruby>一泊<rt>いっぱく</rt></ruby>です。",
        "vi": "Cháu muốn đặt phòng ạ. Hai người một đêm ạ.",
        "dur": 4.68,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai11-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "料金は一人八千円だって。割引もあるみたい。",
        "h": "<ruby>料金<rt>りょうきん</rt></ruby>は<ruby>一人<rt>ひとり</rt></ruby><ruby>八千<rt>はっせん</rt></ruby><ruby>円<rt>えん</rt></ruby>だって。<ruby>割引<rt>わりびき</rt></ruby>もあるみたい。",
        "vi": "Giá một người 8000 yên đấy. Hình như có giảm giá nữa.",
        "dur": 5.06,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "やった！新幹線の往復切符も買おう。露天風呂も楽しみだね。",
        "h": "やった！<ruby>新幹線<rt>しんかんせん</rt></ruby>の<ruby>往復<rt>おうふく</rt></ruby><ruby>切符<rt>きっぷ</rt></ruby>も<ruby>買<rt>か</rt></ruby>おう。<ruby>露天風呂<rt>ろてんぶろ</rt></ruby>も<ruby>楽<rt>たの</rt></ruby>しみだね。",
        "vi": "Hay quá! Mua vé khứ hồi Shinkansen nữa nhé. Suối nước nóng ngoài trời cũng đáng mong chờ ghê.",
        "dur": 7.87,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "荷物は小さくしよう。カメラも持って行こう。",
        "h": "<ruby>荷物<rt>にもつ</rt></ruby>は<ruby>小<rt>ちい</rt></ruby>さくしよう。カメラも<ruby>持<rt>も</rt></ruby>って<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Hành lý gọn nhẹ thôi. Mang cả máy ảnh đi nhé.",
        "dur": 4.68,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "明日は大丈夫かな。傘が要る？",
        "h": "<ruby>明日<rt>あした</rt></ruby>は<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>かな。<ruby>傘<rt>かさ</rt></ruby>が<ruby>要<rt>い</rt></ruby>る？",
        "vi": "Mai ổn không nhỉ. Có cần ô không?",
        "dur": 4.34,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai11-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "明日は晴れるようです。楽しみだね。",
        "h": "<ruby>明日<rt>あした</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れるようです。<ruby>楽<rt>たの</rt></ruby>しみだね。",
        "vi": "Trời ngày mai có vẻ sẽ nắng đấy. Mong chờ nhỉ.",
        "dur": 4.1,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "京都に到着した！景色がきれいだね。",
        "h": "<ruby>京都<rt>きょうと</rt></ruby>に<ruby>到着<rt>とうちゃく</rt></ruby>した！<ruby>景色<rt>けしき</rt></ruby>がきれいだね。",
        "vi": "Đến Kyoto rồi! Phong cảnh đẹp nhỉ.",
        "dur": 4.85,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "まずホテルに荷物を預けよう。チェックインは三時からだよ。",
        "h": "まずホテルに<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>預<rt>あず</rt></ruby>けよう。チェックインは<ruby>三時<rt>さんじ</rt></ruby>からだよ。",
        "vi": "Trước tiên gửi hành lý ở khách sạn đã. Nhận phòng từ 3 giờ đấy.",
        "dur": 5.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "すみません、チェックインをお願いします。予約したユイです。",
        "h": "すみません、チェックインをお<ruby>願<rt>ねが</rt></ruby>いします。<ruby>予約<rt>よやく</rt></ruby>したユイです。",
        "vi": "Xin lỗi, cho cháu nhận phòng ạ. Cháu là Yui đã đặt phòng ạ.",
        "dur": 6.1,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai11-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "部屋は五階だって。鍵はある？",
        "h": "<ruby>部屋<rt>へや</rt></ruby>は<ruby>五階<rt>ごかい</rt></ruby>だって。<ruby>鍵<rt>かぎ</rt></ruby>はある？",
        "vi": "Phòng ở tầng năm đấy. Cậu có chìa khóa không?",
        "dur": 3.67,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん。朝食は何時ですか。",
        "h": "うん。<ruby>朝食<rt>ちょうしょく</rt></ruby>は<ruby>何時<rt>なんじ</rt></ruby>ですか。",
        "vi": "Ừ. Bữa sáng mấy giờ ạ?",
        "dur": 3.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "七時から九時だって。温泉も入れるみたい。",
        "h": "<ruby>七時<rt>しちじ</rt></ruby>から<ruby>九時<rt>くじ</rt></ruby>だって。温泉も<ruby>入<rt>はい</rt></ruby>れるみたい。",
        "vi": "Từ 7 đến 9 giờ đấy. Hình như tắm onsen được nữa.",
        "dur": 4.49,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "わあ、窓の外に山がある！景色がきれい。",
        "h": "わあ、<ruby>窓<rt>まど</rt></ruby>の<ruby>外<rt>そと</rt></ruby>に<ruby>山<rt>やま</rt></ruby>がある！<ruby>景色<rt>けしき</rt></ruby>がきれい。",
        "vi": "Wow, ngoài cửa sổ có núi! Phong cảnh đẹp quá.",
        "dur": 5.35,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai11-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "少し休んでから、神社に行こう。",
        "h": "<ruby>少<rt>すこ</rt></ruby>し<ruby>休<rt>やす</rt></ruby>んでから、<ruby>神社<rt>じんじゃ</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Nghỉ một chút rồi đi đền thôi.",
        "dur": 3.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "地図を見せて。神社はホテルから歩いて十分だね。",
        "h": "<ruby>地図<rt>ちず</rt></ruby>を<ruby>見<rt>み</rt></ruby>せて。<ruby>神社<rt>じんじゃ</rt></ruby>はホテルから<ruby>歩<rt>ある</rt></ruby>いて<ruby>十分<rt>じゅっぷん</rt></ruby>だね。",
        "vi": "Cho mình xem bản đồ. Đền cách khách sạn đi bộ 10 phút nhỉ.",
        "dur": 5.69,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "そう。バスでも行けるけど、歩くほうが楽しいよ。",
        "h": "そう。バスでも<ruby>行<rt>い</rt></ruby>けるけど、<ruby>歩<rt>ある</rt></ruby>くほうが<ruby>楽<rt>たの</rt></ruby>しいよ。",
        "vi": "Đúng rồi. Đi xe buýt cũng được nhưng đi bộ vui hơn đấy.",
        "dur": 5.09,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "神社に到着した！桜がたくさんあるよ。写真を撮ってもいいですか。",
        "h": "<ruby>神社<rt>じんじゃ</rt></ruby>に<ruby>到着<rt>とうちゃく</rt></ruby>した！<ruby>桜<rt>さくら</rt></ruby>がたくさんあるよ。<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか。",
        "vi": "Đến đền rồi! Có nhiều hoa anh đào lắm. Chụp ảnh được không ạ?",
        "dur": 7.92,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ここは大丈夫だって。ユイ、写真を撮るよ。",
        "h": "ここは<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だって。ユイ、<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>るよ。",
        "vi": "Ở đây được đấy. Yui, mình chụp ảnh nhé.",
        "dur": 4.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "神社が大きくてきれいだね。",
        "h": "<ruby>神社<rt>じんじゃ</rt></ruby>が<ruby>大<rt>おお</rt></ruby>きくてきれいだね。",
        "vi": "Đền to mà đẹp nhỉ.",
        "dur": 3.02,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "お寺にも行こう。静かでいいね。",
        "h": "お<ruby>寺<rt>てら</rt></ruby>にも<ruby>行<rt>い</rt></ruby>こう。<ruby>静か<rt>しずか</rt></ruby>でいいね。",
        "vi": "Đi chùa nữa thôi. Yên tĩnh mà thích nhỉ.",
        "dur": 3.84,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "お土産も買いたいな。友達にお菓子を買おう。",
        "h": "お<ruby>土産<rt>みやげ</rt></ruby>も<ruby>買<rt>か</rt></ruby>いたいな。<ruby>友達<rt>ともだち</rt></ruby>にお<ruby>菓子<rt>かし</rt></ruby>を<ruby>買<rt>か</rt></ruby>おう。",
        "vi": "Mình cũng muốn mua quà nữa. Mua bánh kẹo cho bạn thôi.",
        "dur": 5.26,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "このお菓子は人気があるよ。美味しいよ。",
        "h": "このお<ruby>菓子<rt>かし</rt></ruby>は<ruby>人気<rt>にんき</rt></ruby>があるよ。<ruby>美味<rt>おい</rt></ruby>しいよ。",
        "vi": "Bánh này được ưa thích đấy. Ngon lắm.",
        "dur": 4.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "美味しい！二つください。一つは友達のだよ。",
        "h": "<ruby>美味<rt>おい</rt></ruby>しい！<ruby>二つ<rt>ふたつ</rt></ruby>ください。<ruby>一つ<rt>ひとつ</rt></ruby>は<ruby>友達<rt>ともだち</rt></ruby>のだよ。",
        "vi": "Ngon quá! Cho cháu hai cái ạ. Một cái của bạn cháu đấy.",
        "dur": 6.24,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "川がきれいだね。近くを歩こう。",
        "h": "<ruby>川<rt>かわ</rt></ruby>がきれいだね。<ruby>近<rt>ちか</rt></ruby>くを<ruby>歩<rt>ある</rt></ruby>こう。",
        "vi": "Sông đẹp nhỉ. Đi bộ gần đây thôi.",
        "dur": 3.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "今日はたくさん歩いたね。足が少し痛いな。",
        "h": "<ruby>今日<rt>きょう</rt></ruby>はたくさん<ruby>歩<rt>ある</rt></ruby>いたね。<ruby>足<rt>あし</rt></ruby>が<ruby>少<rt>すこ</rt></ruby>し<ruby>痛<rt>いた</rt></ruby>いな。",
        "vi": "Hôm nay đi bộ nhiều nhỉ. Chân hơi đau một chút.",
        "dur": 5.16,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai11-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ホテルの温泉に入ろう。ゆっくり休めるよ。",
        "h": "ホテルの<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ろう。ゆっくり<ruby>休<rt>やす</rt></ruby>めるよ。",
        "vi": "Vào suối nước nóng của khách sạn thôi. Nghỉ ngơi thoải mái được đấy.",
        "dur": 4.56,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "温泉、よかった！体が温かいなあ。",
        "h": "<ruby>温泉<rt>おんせん</rt></ruby>、よかった！<ruby>体<rt>からだ</rt></ruby>が<ruby>温かい<rt>あたたかい</rt></ruby>なあ。",
        "vi": "Suối nước nóng thích quá! Người ấm ghê.",
        "dur": 4.92,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "夕食は旅館の料理だね。魚が美味しそう。",
        "h": "<ruby>夕食<rt>ゆうしょく</rt></ruby>は<ruby>旅館<rt>りょかん</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>だね。<ruby>魚<rt>さかな</rt></ruby>が<ruby>美味<rt>おい</rt></ruby>しそう。",
        "vi": "Bữa tối là món của nhà trọ nhỉ. Cá trông ngon quá.",
        "dur": 4.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "いただきます。あ、この味噌汁、家みたいな味だね。",
        "h": "いただきます。あ、この<ruby>味噌汁<rt>みそしる</rt></ruby>、<ruby>家<rt>いえ</rt></ruby>みたいな<ruby>味<rt>あじ</rt></ruby>だね。",
        "vi": "Mời ăn nhé. À, canh miso này vị giống ở nhà nhỉ.",
        "dur": 6.0,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "明日は城に行くか博物館に行くか、今夜決めようか。",
        "h": "<ruby>明日<rt>あした</rt></ruby>は<ruby>城<rt>しろ</rt></ruby>に<ruby>行<rt>い</rt></ruby>くか<ruby>博物館<rt>はくぶつかん</rt></ruby>に<ruby>行<rt>い</rt></ruby>くか、<ruby>今夜<rt>こんや</rt></ruby><ruby>決<rt>き</rt></ruby>めようか。",
        "vi": "Mai đi lâu đài hay đi bảo tàng, tối nay mình chốt nhé?",
        "dur": 4.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "いいね！自由時間に買い物もしたいな。",
        "h": "いいね！<ruby>自由時間<rt>じゆうじかん</rt></ruby>に<ruby>買い物<rt>かいもの</rt></ruby>もしたいな。",
        "vi": "Hay đấy! Giờ tự do mình cũng muốn mua sắm nữa.",
        "dur": 4.73,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "集合場所は駅前、十時だよ。遅れないでね。",
        "h": "<ruby>集合場所<rt>しゅうごうばしょ</rt></ruby>は<ruby>駅前<rt>えきまえ</rt></ruby>、<ruby>十時<rt>じゅうじ</rt></ruby>だよ。<ruby>遅<rt>おく</rt></ruby>れないでね。",
        "vi": "Điểm tập trung trước ga, 10 giờ đấy. Đừng trễ nhé.",
        "dur": 5.26,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "わかった。今日は早く寝よう。おやすみ。",
        "h": "わかった。<ruby>今日<rt>きょう</rt></ruby>は<ruby>早<rt>はや</rt></ruby>く<ruby>寝<rt>ね</rt></ruby>よう。おやすみ。",
        "vi": "Hiểu rồi. Hôm nay ngủ sớm thôi. Chúc ngủ ngon.",
        "dur": 5.69,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai11-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "おやすみ。明日も楽しみだね。",
        "h": "おやすみ。<ruby>明日<rt>あした</rt></ruby>も<ruby>楽<rt>たの</rt></ruby>しみだね。",
        "vi": "Chúc ngủ ngon. Mai cũng mong chờ nhỉ.",
        "dur": 3.72,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "旅行って楽しいね。思い出がたくさんできた。",
        "h": "<ruby>旅行<rt>りょこう</rt></ruby>って<ruby>楽<rt>たの</rt></ruby>しいね。<ruby>思い出<rt>おもいで</rt></ruby>がたくさんできた。",
        "vi": "Du lịch vui thật nhỉ. Có nhiều kỷ niệm rồi.",
        "dur": 5.18,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "うん。また一緒に旅行に行こうね。",
        "h": "うん。また<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>こうね。",
        "vi": "Ừ. Lần sau lại cùng đi du lịch nhé.",
        "dur": 3.91,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai11-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 12,
    "id": "l12",
    "title": "Thời tiết & Bốn mùa",
    "sub": "四季の天気 — thời tiết bốn mùa",
    "scenes": [
      {
        "t": "Dự báo mưa, mang ô",
        "jp": "雨の予報",
        "short": "Dự báo mưa",
        "setting": "street",
        "sign": "天気予報",
        "time": "rain"
      },
      {
        "t": "Mùa hè nóng, đi biển",
        "jp": "夏と海",
        "short": "Mùa hè",
        "setting": "beach",
        "sign": "海",
        "time": "day"
      },
      {
        "t": "Mùa thu lá đỏ",
        "jp": "秋の紅葉",
        "short": "Mùa thu",
        "setting": "park",
        "sign": "紅葉",
        "time": "sunset"
      },
      {
        "t": "Mùa đông tuyết",
        "jp": "冬の雪",
        "short": "Mùa đông",
        "setting": "park",
        "sign": "雪",
        "time": "snow"
      }
    ],
    "props": [
      [
        "rain",
        "天気予報",
        50,
        74,
        92
      ],
      [
        "umbrella",
        "傘",
        50,
        74,
        92
      ],
      [
        "rain",
        "雨が降りそう",
        50,
        74,
        92
      ],
      [
        "rain",
        "台風",
        50,
        74,
        92
      ],
      [
        "train",
        "電車",
        50,
        74,
        92
      ],
      [
        "shirt",
        "コート",
        50,
        74,
        92
      ],
      [
        "sakura",
        "桜",
        50,
        74,
        92
      ],
      [
        "rain",
        "梅雨",
        50,
        74,
        92
      ],
      [
        "shirt",
        "洗濯",
        50,
        74,
        92
      ],
      [
        "home",
        "エアコン",
        50,
        74,
        92
      ],
      [
        "sun",
        "三十五度",
        50,
        74,
        92
      ],
      [
        "coffee",
        "水",
        50,
        74,
        92
      ],
      [
        "beach",
        "海",
        50,
        74,
        92
      ],
      [
        "sun",
        "帽子",
        50,
        74,
        92
      ],
      [
        "firework",
        "花火",
        50,
        74,
        92
      ],
      [
        "shirt",
        "夏祭り",
        50,
        74,
        92
      ],
      [
        "camera",
        "写真",
        50,
        74,
        92
      ],
      [
        "sunset",
        "夕方",
        50,
        74,
        92
      ],
      [
        "bowl",
        "冷たい菓子",
        50,
        74,
        92
      ],
      [
        "heart",
        "夏の思い出",
        50,
        74,
        92
      ],
      [
        "leaf",
        "秋",
        50,
        74,
        92
      ],
      [
        "leaf",
        "紅葉",
        50,
        74,
        92
      ],
      [
        "bowl",
        "秋は美味しい",
        50,
        74,
        92
      ],
      [
        "bowl",
        "魚・野菜",
        50,
        74,
        92
      ],
      [
        "sun",
        "空",
        50,
        74,
        92
      ],
      [
        "shirt",
        "コート",
        50,
        74,
        92
      ],
      [
        "snow",
        "雪",
        50,
        74,
        92
      ],
      [
        "snow",
        "雪を見に",
        50,
        74,
        92
      ],
      [
        "snow",
        "スキー",
        50,
        74,
        92
      ],
      [
        "shirt",
        "手袋・マフラー",
        50,
        74,
        92
      ],
      [
        "snow",
        "雪",
        50,
        74,
        92
      ],
      [
        "snow",
        "写真",
        50,
        74,
        92
      ],
      [
        "snow",
        "手が冷たい",
        50,
        74,
        92
      ],
      [
        "coffee",
        "温かいお茶",
        50,
        74,
        92
      ],
      [
        "leaf",
        "季節",
        50,
        74,
        92
      ],
      [
        "sakura",
        "季節",
        50,
        74,
        92
      ],
      [
        "shirt",
        "服",
        50,
        74,
        92
      ],
      [
        "sun",
        "晴れる",
        50,
        74,
        92
      ],
      [
        "camera",
        "公園",
        50,
        74,
        92
      ],
      [
        "phone",
        "天気予報",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、降水確率が八十％だから午後は雨だと聞きました。",
        "h": "レン、<ruby>降水確率<rt>こうすいかくりつ</rt></ruby>が<ruby>八十<rt>はちじゅっ</rt></ruby>％だから<ruby>午後<rt>ごご</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>だと<ruby>聞<rt>き</rt></ruby>きました。",
        "vi": "Ren, mình nghe nói xác suất mưa là 80% nên chiều nay sẽ mưa đấy.",
        "dur": 6.29,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そう？昨日折りたたみ傘を買っておけばよかったね。",
        "h": "そう？<ruby>昨日<rt>きのう</rt></ruby><ruby>折<rt>お</rt></ruby>りたたみ<ruby>傘<rt>がさ</rt></ruby>を<ruby>買<rt>か</rt></ruby>っておけばよかったね。",
        "vi": "Vậy á? Giá mà hôm qua mua sẵn cái ô gấp thì tốt rồi nhỉ.",
        "dur": 4.8,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai12-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "雨が降りそうだね。雲が多くて、風も強い。",
        "h": "<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りそうだね。<ruby>雲<rt>くも</rt></ruby>が<ruby>多<rt>おお</rt></ruby>くて、<ruby>風<rt>かぜ</rt></ruby>も<ruby>強<rt>つよ</rt></ruby>い。",
        "vi": "Trông sắp mưa nhỉ. Nhiều mây mà gió cũng mạnh.",
        "dur": 5.57,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "台風が来るかもしれない。気をつけよう。",
        "h": "<ruby>台風<rt>たいふう</rt></ruby>が<ruby>来る<rt>くる</rt></ruby>かもしれない。<ruby>気<rt>き</rt></ruby>をつけよう。",
        "vi": "Bão có thể đến đấy. Cẩn thận thôi.",
        "dur": 4.25,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai12-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "電車が遅れるかもしれない。早く出よう。",
        "h": "<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れるかもしれない。<ruby>早<rt>はや</rt></ruby>く<ruby>出<rt>で</rt></ruby>よう。",
        "vi": "Tàu có thể trễ. Ra sớm thôi.",
        "dur": 4.85,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そうだね。コートも着て行こう。寒いよ。",
        "h": "そうだね。コートも<ruby>着<rt>き</rt></ruby>て<ruby>行<rt>い</rt></ruby>こう。<ruby>寒<rt>さむ</rt></ruby>いよ。",
        "vi": "Ừ nhỉ. Mặc cả áo khoác đi nữa. Lạnh đấy.",
        "dur": 5.11,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "春は桜がきれいだけど、雨も多いね。",
        "h": "<ruby>春<rt>はる</rt></ruby>は<ruby>桜<rt>さくら</rt></ruby>がきれいだけど、<ruby>雨<rt>あめ</rt></ruby>も<ruby>多<rt>おお</rt></ruby>いね。",
        "vi": "Mùa xuân hoa anh đào đẹp nhưng mưa cũng nhiều nhỉ.",
        "dur": 4.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "梅雨の季節は雨が多いよ。",
        "h": "<ruby>梅雨<rt>つゆ</rt></ruby>の<ruby>季節<rt>きせつ</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いよ。",
        "vi": "Mùa mưa thì mưa nhiều đấy.",
        "dur": 2.76,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "洗濯が難しいな。部屋で洗濯しなきゃ。",
        "h": "<ruby>洗濯<rt>せんたく</rt></ruby>が<ruby>難しい<rt>むずかしい</rt></ruby>な。<ruby>部屋<rt>へや</rt></ruby>で<ruby>洗濯<rt>せんたく</rt></ruby>しなきゃ。",
        "vi": "Giặt đồ khó ghê. Phải giặt trong phòng thôi.",
        "dur": 5.16,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai12-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "エアコンを使って部屋を涼しくするといいよ。",
        "h": "エアコンを<ruby>使<rt>つか</rt></ruby>って<ruby>部屋<rt>へや</rt></ruby>を<ruby>涼<rt>すず</rt></ruby>しくするといいよ。",
        "vi": "Dùng điều hòa làm mát phòng thì ổn đấy.",
        "dur": 3.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "夏は暑いね。気温が三十五度もある！",
        "h": "<ruby>夏<rt>なつ</rt></ruby>は<ruby>暑い<rt>あつい</rt></ruby>ね。<ruby>気温<rt>きおん</rt></ruby>が<ruby>三十五度<rt>さんじゅうごど</rt></ruby>もある！",
        "vi": "Mùa hè nóng nhỉ. Nhiệt độ tới ba mươi lăm độ!",
        "dur": 4.92,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai12-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "熱中症に気をつけよう。水をたくさん飲んでね。",
        "h": "<ruby>熱中症<rt>ねっちゅうしょう</rt></ruby>に<ruby>気<rt>き</rt></ruby>をつけよう。<ruby>水<rt>みず</rt></ruby>をたくさん<ruby>飲<rt>の</rt></ruby>んでね。",
        "vi": "Cẩn thận say nắng nào. Uống nhiều nước nhé.",
        "dur": 5.04,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "海に行きたいな。泳ぐのが好きなの。",
        "h": "<ruby>海<rt>うみ</rt></ruby>に<ruby>行<rt>い</rt></ruby>きたいな。<ruby>泳<rt>およ</rt></ruby>ぐのが<ruby>好<rt>す</rt></ruby>きなの。",
        "vi": "Mình muốn đi biển. Mình thích bơi lắm.",
        "dur": 4.51,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "週末、海に行こう。帽子と水を忘れないで。",
        "h": "<ruby>週末<rt>しゅうまつ</rt></ruby>、<ruby>海<rt>うみ</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。<ruby>帽子<rt>ぼうし</rt></ruby>と<ruby>水<rt>みず</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れないで。",
        "vi": "Cuối tuần đi biển thôi. Đừng quên mũ với nước nhé.",
        "dur": 5.35,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "やった！夜は大きな花火もあるそうですよ。",
        "h": "やった！<ruby>夜<rt>よる</rt></ruby>は<ruby>大<rt>おお</rt></ruby>きな<ruby>花火<rt>はなび</rt></ruby>もあるそうですよ。",
        "vi": "Hay quá! Nghe nói buổi tối còn có pháo hoa lớn nữa đấy.",
        "dur": 5.02,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "夏祭りも楽しいよ。服を着てみる？",
        "h": "<ruby>夏祭り<rt>なつまつり</rt></ruby>も<ruby>楽しい<rt>たのしい</rt></ruby>よ。<ruby>服<rt>ふく</rt></ruby>を<ruby>着<rt>き</rt></ruby>てみる？",
        "vi": "Lễ hội mùa hè cũng vui đấy. Thử mặc quần áo này không?",
        "dur": 4.27,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "着てみたい！写真も撮りたいな。",
        "h": "<ruby>着<rt>き</rt></ruby>てみたい！<ruby>写真<rt>しゃしん</rt></ruby>も<ruby>撮<rt>と</rt></ruby>りたいな。",
        "vi": "Muốn mặc thử! Cũng muốn chụp ảnh nữa.",
        "dur": 4.13,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "でも、昼は暑すぎるから、夜に行こう。",
        "h": "でも、<ruby>昼<rt>ひる</rt></ruby>は<ruby>暑<rt>あつ</rt></ruby>すぎるから、<ruby>夜<rt>よる</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Nhưng ban ngày nóng quá nên đi buổi tối thôi.",
        "dur": 4.1,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん。冷たい菓子も食べたいな。",
        "h": "うん。<ruby>冷たい<rt>つめたい</rt></ruby><ruby>菓子<rt>かし</rt></ruby>も<ruby>食<rt>た</rt></ruby>べたいな。",
        "vi": "Ừ. Mình cũng muốn ăn bánh lạnh nữa.",
        "dur": 4.1,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "夏の思い出をたくさん作ろう。",
        "h": "<ruby>夏<rt>なつ</rt></ruby>の<ruby>思い出<rt>おもいで</rt></ruby>をたくさん<ruby>作<rt>つく</rt></ruby>ろう。",
        "vi": "Tạo nhiều kỷ niệm mùa hè nào.",
        "dur": 2.88,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "秋になったね。涼しくて、いいね。",
        "h": "<ruby>秋<rt>あき</rt></ruby>になったね。<ruby>涼<rt>すず</rt></ruby>しくて、いいね。",
        "vi": "Sang thu rồi nhỉ. Mát mẻ mà thích nhỉ.",
        "dur": 4.68,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "紅葉がきれいだよ。山に写真を撮りに行こう。",
        "h": "<ruby>紅葉<rt>もみじ</rt></ruby>がきれいだよ。<ruby>山<rt>やま</rt></ruby>に<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>りに<ruby>行<rt>い</rt></ruby>こう。",
        "vi": "Lá đỏ đẹp đấy. Đi núi chụp ảnh thôi.",
        "dur": 4.75,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "いいね！秋は料理も美味しいよね。",
        "h": "いいね！<ruby>秋<rt>あき</rt></ruby>は<ruby>料理<rt>りょうり</rt></ruby>も<ruby>美味<rt>おい</rt></ruby>しいよね。",
        "vi": "Hay nhỉ! Mùa thu món ăn cũng ngon nhỉ.",
        "dur": 4.32,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "魚も野菜も美味しいよ。",
        "h": "<ruby>魚<rt>さかな</rt></ruby>も<ruby>野菜<rt>やさい</rt></ruby>も<ruby>美味<rt>おい</rt></ruby>しいよ。",
        "vi": "Cá với rau cũng ngon đấy.",
        "dur": 2.69,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "空が高くて、雲がきれいだね。",
        "h": "<ruby>空<rt>そら</rt></ruby>が<ruby>高<rt>たか</rt></ruby>くて、<ruby>雲<rt>くも</rt></ruby>がきれいだね。",
        "vi": "Bầu trời cao, mây đẹp nhỉ.",
        "dur": 3.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "だんだん寒くなってきたね。コートが要るよ。",
        "h": "だんだん<ruby>寒<rt>さむ</rt></ruby>くなってきたね。コートが<ruby>要<rt>い</rt></ruby>るよ。",
        "vi": "Dần dần lạnh rồi nhỉ. Cần áo khoác đấy.",
        "dur": 4.25,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "冬は雪が見たいな。ベトナムは雪が降らないの。",
        "h": "<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>雪<rt>ゆき</rt></ruby>が<ruby>見<rt>み</rt></ruby>たいな。ベトナムは<ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>らないの。",
        "vi": "Mùa đông mình muốn ngắm tuyết. Việt Nam không có tuyết rơi.",
        "dur": 5.45,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "じゃあ、冬に雪を見に旅行しよう。",
        "h": "じゃあ、<ruby>冬<rt>ふゆ</rt></ruby>に<ruby>雪<rt>ゆき</rt></ruby>を<ruby>見<rt>み</rt></ruby>に<ruby>旅行<rt>りょこう</rt></ruby>しよう。",
        "vi": "Vậy mùa đông đi du lịch ngắm tuyết thôi.",
        "dur": 3.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "スキーもしてみたい！でも、少し心配だな。",
        "h": "スキーもしてみたい！でも、<ruby>少<rt>すこ</rt></ruby>し<ruby>心配<rt>しんぱい</rt></ruby>だな。",
        "vi": "Mình cũng muốn thử trượt tuyết! Nhưng hơi lo.",
        "dur": 5.3,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai12-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "大丈夫、ゆっくり練習しよう。手袋とマフラーも買おう。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>、ゆっくり<ruby>練習<rt>れんしゅう</rt></ruby>しよう。<ruby>手袋<rt>てぶくろ</rt></ruby>とマフラーも<ruby>買<rt>か</rt></ruby>おう。",
        "vi": "Không sao, luyện thong thả nào. Mua cả găng tay với khăn quàng nữa nhé.",
        "dur": 6.02,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "わあ、雪だ！きれいだね。",
        "h": "わあ、<ruby>雪<rt>ゆき</rt></ruby>だ！きれいだね。",
        "vi": "Wow, tuyết kìa! Đẹp ghê.",
        "dur": 3.67,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai12-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "写真を撮ろう。ユイ、寒くない？",
        "h": "<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ろう。ユイ、<ruby>寒<rt>さむ</rt></ruby>くない？",
        "vi": "Chụp ảnh thôi. Yui, lạnh không?",
        "dur": 4.37,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "少し寒いけど、楽しい！手が冷たいなあ。",
        "h": "<ruby>少<rt>すこ</rt></ruby>し<ruby>寒<rt>さむ</rt></ruby>いけど、<ruby>楽<rt>たの</rt></ruby>しい！<ruby>手<rt>て</rt></ruby>が<ruby>冷<rt>つめ</rt></ruby>たいなあ。",
        "vi": "Hơi lạnh nhưng vui quá! Tay lạnh thật đấy.",
        "dur": 5.21,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "温かいお茶を飲もう。",
        "h": "<ruby>温かい<rt>あたたかい</rt></ruby>お<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>もう。",
        "vi": "Uống trà ấm thôi.",
        "dur": 2.45,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "季節はいいね。春も夏も秋も冬も、楽しみがあるね。",
        "h": "<ruby>季節<rt>きせつ</rt></ruby>はいいね。<ruby>春<rt>はる</rt></ruby>も<ruby>夏<rt>なつ</rt></ruby>も<ruby>秋<rt>あき</rt></ruby>も<ruby>冬<rt>ふゆ</rt></ruby>も、<ruby>楽<rt>たの</rt></ruby>しみがあるね。",
        "vi": "Mùa nào cũng thích nhỉ. Xuân, hè, thu, đông đều có điều mong chờ nhỉ.",
        "dur": 6.29,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "春は桜、夏は海、秋は紅葉、冬は雪だね。",
        "h": "<ruby>春<rt>はる</rt></ruby>は<ruby>桜<rt>さくら</rt></ruby>、<ruby>夏<rt>なつ</rt></ruby>は<ruby>海<rt>うみ</rt></ruby>、<ruby>秋<rt>あき</rt></ruby>は<ruby>紅葉<rt>もみじ</rt></ruby>、<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>雪<rt>ゆき</rt></ruby>だね。",
        "vi": "Xuân hoa anh đào, hè biển, thu lá đỏ, đông tuyết nhỉ.",
        "dur": 5.42,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。天気で服を選ぶのも楽しいね。",
        "h": "うん。<ruby>天気<rt>てんき</rt></ruby>で<ruby>服<rt>ふく</rt></ruby>を<ruby>選<rt>えら</rt></ruby>ぶのも<ruby>楽しい<rt>たのしい</rt></ruby>ね。",
        "vi": "Ừ. Chọn quần áo theo thời tiết cũng vui nhỉ.",
        "dur": 4.63,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "明日は晴れるでしょう。散歩に行こうか。",
        "h": "<ruby>明日<rt>あした</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れるでしょう。<ruby>散歩<rt>さんぽ</rt></ruby>に<ruby>行<rt>い</rt></ruby>こうか。",
        "vi": "Mai trời sẽ nắng đấy. Đi dạo không?",
        "dur": 4.3,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "いいね！公園で写真を撮ろう。",
        "h": "いいね！<ruby>公園<rt>こうえん</rt></ruby>で<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ろう。",
        "vi": "Hay đấy! Chụp ảnh ở công viên nhé.",
        "dur": 4.15,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai12-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "じゃあ、天気予報をもう一度見よう。",
        "h": "じゃあ、<ruby>天気予報<rt>てんきよほう</rt></ruby>をもう<ruby>一度<rt>いちど</rt></ruby><ruby>見<rt>み</rt></ruby>よう。",
        "vi": "Vậy xem lại dự báo thời tiết lần nữa nào.",
        "dur": 3.77,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai12-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 13,
    "id": "l13",
    "title": "Quy định & Nội quy",
    "sub": "ルールを守ろう — hãy giữ quy định",
    "scenes": [
      {
        "t": "Nội quy ký túc xá",
        "jp": "ルール",
        "short": "Nội quy",
        "setting": "dorm",
        "sign": "ルール",
        "time": "day"
      },
      {
        "t": "Rác và tiếng ồn",
        "jp": "ゴミと騒音",
        "short": "Rác, tiếng ồn",
        "setting": "street",
        "sign": "ゴミ分別",
        "time": "evening"
      },
      {
        "t": "Cấm chụp ảnh, đậu xe đạp",
        "jp": "禁止の表示",
        "short": "Biển cấm",
        "setting": "park",
        "sign": "禁止",
        "time": "day"
      },
      {
        "t": "Động đất, sơ tán",
        "jp": "地震と避難",
        "short": "Sơ tán",
        "setting": "park",
        "sign": "避難場所",
        "time": "day"
      }
    ],
    "props": [
      [
        "doc",
        "ルール",
        50,
        74,
        92
      ],
      [
        "clock",
        "門限",
        50,
        74,
        92
      ],
      [
        "clock",
        "十一時まで",
        50,
        74,
        92
      ],
      [
        "key",
        "鍵",
        50,
        74,
        92
      ],
      [
        "bowl",
        "料理",
        50,
        74,
        92
      ],
      [
        "fire",
        "火気",
        50,
        74,
        92
      ],
      [
        "nosign",
        "喫煙",
        50,
        74,
        92
      ],
      [
        "nosign",
        "喫煙禁止",
        50,
        74,
        92
      ],
      [
        "home",
        "友達",
        50,
        74,
        92
      ],
      [
        "doc",
        "許可・申請",
        50,
        74,
        92
      ],
      [
        "trash",
        "ゴミ分別",
        50,
        74,
        92
      ],
      [
        "trash",
        "分別",
        50,
        74,
        92
      ],
      [
        "trash",
        "袋を洗う",
        50,
        74,
        92
      ],
      [
        "trash",
        "ゴミの日",
        50,
        74,
        92
      ],
      [
        "home",
        "静かに",
        50,
        74,
        92
      ],
      [
        "clock",
        "静かに",
        50,
        74,
        92
      ],
      [
        "heart",
        "すみません",
        50,
        74,
        92
      ],
      [
        "heart",
        "近所",
        50,
        74,
        92
      ],
      [
        "bike",
        "駐輪",
        50,
        74,
        92
      ],
      [
        "bike",
        "罰金",
        50,
        74,
        92
      ],
      [
        "nosign",
        "写真撮影禁止",
        50,
        74,
        92
      ],
      [
        "nosign",
        "注意",
        50,
        74,
        92
      ],
      [
        "camera",
        "写真",
        50,
        74,
        92
      ],
      [
        "sakura",
        "桜",
        50,
        74,
        92
      ],
      [
        "bowl",
        "飲食禁止",
        50,
        74,
        92
      ],
      [
        "shoe",
        "土足禁止",
        50,
        74,
        92
      ],
      [
        "phone",
        "携帯電話",
        50,
        74,
        92
      ],
      [
        "heart",
        "ルールを守る",
        50,
        74,
        92
      ],
      [
        "earth",
        "地震",
        50,
        74,
        92
      ],
      [
        "earth",
        "机の下",
        50,
        74,
        92
      ],
      [
        "earth",
        "避難場所",
        50,
        74,
        92
      ],
      [
        "earth",
        "非常口",
        50,
        74,
        92
      ],
      [
        "fire",
        "消火器",
        50,
        74,
        92
      ],
      [
        "earth",
        "逃げる",
        50,
        74,
        92
      ],
      [
        "earth",
        "防災の勉強",
        50,
        74,
        92
      ],
      [
        "phone",
        "連絡先",
        50,
        74,
        92
      ],
      [
        "heart",
        "安全",
        50,
        74,
        92
      ],
      [
        "heart",
        "相談",
        50,
        74,
        92
      ],
      [
        "doc",
        "ルール",
        50,
        74,
        92
      ],
      [
        "home",
        "気をつける",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、ルールを教えて。少し心配なの。",
        "h": "レン、ルールを<ruby>教<rt>おし</rt></ruby>えて。<ruby>少<rt>すこ</rt></ruby>し<ruby>心配<rt>しんぱい</rt></ruby>なの。",
        "vi": "Ren, dạy mình quy định với. Mình hơi lo.",
        "dur": 4.97,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai13-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "大丈夫。まず、門限は十一時だよ。",
        "h": "<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>。まず、<ruby>門限<rt>もんげん</rt></ruby>は<ruby>十一<rt>じゅういち</rt></ruby><ruby>時<rt>とき</rt></ruby>だよ。",
        "vi": "Không sao đâu. Trước tiên, giờ giới nghiêm là 11 giờ đấy.",
        "dur": 4.8,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "十一時までに帰らなきゃいけないんだね。",
        "h": "<ruby>十一<rt>じゅういち</rt></ruby><ruby>時<rt>とき</rt></ruby>までに<ruby>帰<rt>かえ</rt></ruby>らなきゃいけないんだね。",
        "vi": "Phải về trước 11 giờ nhỉ.",
        "dur": 3.82,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "そう。鍵は必ず閉めてね。防犯のためだよ。",
        "h": "そう。<ruby>鍵<rt>かぎ</rt></ruby>は<ruby>必<rt>かなら</rt></ruby>ず<ruby>閉<rt>し</rt></ruby>めてね。<ruby>防犯<rt>ぼうはん</rt></ruby>のためだよ。",
        "vi": "Đúng rồi. Nhất định khóa cửa nhé. Vì an ninh đấy.",
        "dur": 5.66,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "部屋で料理をしてもいいですか。",
        "h": "<ruby>部屋<rt>へや</rt></ruby>で<ruby>料理<rt>りょうり</rt></ruby>をしてもいいですか。",
        "vi": "Nấu ăn trong phòng được không ạ?",
        "dur": 3.05,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "簡単な料理はいいけど、火気には気をつけて。",
        "h": "<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>料理<rt>りょうり</rt></ruby>はいいけど、<ruby>火気<rt>かき</rt></ruby>には<ruby>気<rt>き</rt></ruby>をつけて。",
        "vi": "Món đơn giản thì được nhưng cẩn thận lửa nhé.",
        "dur": 4.01,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "喫煙はどこですか。友達が聞いてた。",
        "h": "<ruby>喫煙<rt>きつえん</rt></ruby>はどこですか。<ruby>友達<rt>ともだち</rt></ruby>が<ruby>聞<rt>き</rt></ruby>いてた。",
        "vi": "Hút thuốc ở đâu ạ? Bạn cháu hỏi đấy ạ.",
        "dur": 4.8,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "中は喫煙禁止だよ。外の場所だけだね。",
        "h": "<ruby>中<rt>なか</rt></ruby>は<ruby>喫煙禁止<rt>きつえんきんし</rt></ruby>だよ。<ruby>外<rt>そと</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>だけだね。",
        "vi": "Bên trong cấm hút thuốc đấy. Chỉ ở chỗ bên ngoài thôi nhỉ.",
        "dur": 4.63,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "友達を部屋に呼んでもいい？",
        "h": "<ruby>友達<rt>ともだち</rt></ruby>を<ruby>部屋<rt>へや</rt></ruby>に<ruby>呼<rt>よ</rt></ruby>んでもいい？",
        "vi": "Gọi bạn đến phòng được không?",
        "dur": 3.0,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "来月から予約が必要になることになったよ。規則をちゃんと守れ、って寮長が言ってた。",
        "h": "<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>予約<rt>よやく</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>になることになったよ。<ruby>規則<rt>きそく</rt></ruby>をちゃんと<ruby>守<rt>まも</rt></ruby>れ、って<ruby>寮長<rt>りょうちょう</rt></ruby>が<ruby>言<rt>い</rt></ruby>ってた。",
        "vi": "Quy định mới là từ tháng sau phải đăng ký trước đấy. Trưởng ký túc xá dặn là 'Hãy giữ đúng nội quy!'.",
        "dur": 7.46,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "ゴミはどこに捨てますか。分別が難しいな。",
        "h": "ゴミはどこに<ruby>捨<rt>す</rt></ruby>てますか。<ruby>分別<rt>ふんべつ</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しいな。",
        "vi": "Rác đổ ở đâu vậy? Phân loại khó thật.",
        "dur": 5.26,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai13-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "ゴミは三つに分けるんだ。",
        "h": "ゴミは<ruby>三つ<rt>みっつ</rt></ruby>に<ruby>分<rt>わ</rt></ruby>けるんだ。",
        "vi": "Rác chia làm ba loại đấy.",
        "dur": 2.42,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "袋は洗わずに捨ててはいけないんだね。マナーモードも大切だね。",
        "h": "<ruby>袋<rt>ふくろ</rt></ruby>は<ruby>洗<rt>あら</rt></ruby>わずに<ruby>捨<rt>す</rt></ruby>ててはいけないんだね。マナーモードも<ruby>大切<rt>たいせつ</rt></ruby>だね。",
        "vi": "Không được vứt túi mà không rửa sạch nhỉ. Để chế độ im lặng cũng quan trọng nữa.",
        "dur": 6.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "そう。ゴミの日を守らないと、近所の人が心配だよ。",
        "h": "そう。ゴミの<ruby>日<rt>ひ</rt></ruby>を<ruby>守<rt>まも</rt></ruby>らないと、<ruby>近所<rt>きんじょ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が<ruby>心配<rt>しんぱい</rt></ruby>だよ。",
        "vi": "Đúng rồi. Không giữ ngày rác thì hàng xóm lo đấy.",
        "dur": 5.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "夜は静かにしなきゃ。騒音はよくないよね。",
        "h": "<ruby>夜<rt>よる</rt></ruby>は<ruby>静か<rt>しずか</rt></ruby>にしなきゃ。<ruby>騒音<rt>そうおん</rt></ruby>はよくないよね。",
        "vi": "Ban đêm phải yên tĩnh. Tiếng ồn không tốt nhỉ.",
        "dur": 5.3,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "十時からは静かにしてね。",
        "h": "<ruby>十時<rt>じゅうじ</rt></ruby>からは<ruby>静か<rt>しずか</rt></ruby>にしてね。",
        "vi": "Từ mười giờ thì yên tĩnh nhé.",
        "dur": 2.66,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "すみません、昨日はうるさくて。気をつけます。",
        "h": "すみません、<ruby>昨日<rt>きのう</rt></ruby>はうるさくて。<ruby>気<rt>き</rt></ruby>をつけます。",
        "vi": "Xin lỗi, hôm qua ồn ào quá. Cháu sẽ cẩn thận ạ.",
        "dur": 5.33,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai13-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "謝れば大丈夫だよ。近所の人は親切だから。",
        "h": "<ruby>謝<rt>あやま</rt></ruby>れば<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だよ。<ruby>近所<rt>きんじょ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>は<ruby>親切<rt>しんせつ</rt></ruby>だから。",
        "vi": "Xin lỗi là được đấy. Vì hàng xóm tốt bụng mà.",
        "dur": 5.16,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "自転車はどこに停めますか。",
        "h": "<ruby>自転車<rt>じてんしゃ</rt></ruby>はどこに<ruby>停<rt>と</rt></ruby>めますか。",
        "vi": "Xe đạp đậu ở đâu vậy?",
        "dur": 3.0,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "駐輪場だよ。道に停めると、罰金があるかもしれない。",
        "h": "<ruby>駐輪場<rt>ちゅうりんじょう</rt></ruby>だよ。<ruby>道<rt>みち</rt></ruby>に<ruby>停<rt>と</rt></ruby>めると、<ruby>罰金<rt>ばっきん</rt></ruby>があるかもしれない。",
        "vi": "Bãi đậu xe đạp đấy. Đậu trên đường có thể bị phạt tiền đấy.",
        "dur": 5.76,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "公園に来たよ。あ、写真撮影は禁止だって。",
        "h": "<ruby>公園<rt>こうえん</rt></ruby>に<ruby>来<rt>き</rt></ruby>たよ。あ、<ruby>写真撮影<rt>しゃしんさつえい</rt></ruby>は<ruby>禁止<rt>きんし</rt></ruby>だって。",
        "vi": "Đến công viên rồi. À, cấm chụp ảnh đấy.",
        "dur": 5.74,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "「立入禁止」と「走るな」って書いてあるね。土足厳禁の部屋もあるよ。",
        "h": "「<ruby>立入禁止<rt>たちいりきんし</rt></ruby>」と「<ruby>走<rt>はし</rt></ruby>るな」って<ruby>書<rt>か</rt></ruby>いてあるね。<ruby>土足厳禁<rt>どそくげんきん</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>もあるよ。",
        "vi": "Có ghi biển 'Cấm vào' và 'Cấm chạy' kìa. Có cả phòng cấm đi giày dép vào nữa đấy.",
        "dur": 6.53,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "ここで写真を撮ってもいいですか。",
        "h": "ここで<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか。",
        "vi": "Chụp ảnh ở đây được không ạ?",
        "dur": 3.22,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "あっちは大丈夫だって。桜の前で撮ろう。",
        "h": "あっちは<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だって。<ruby>桜<rt>さくら</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で<ruby>撮<rt>と</rt></ruby>ろう。",
        "vi": "Đằng kia được đấy. Chụp trước hoa anh đào nào.",
        "dur": 4.63,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "飲食禁止の場所もあるね。ご飯はここで食べよう。",
        "h": "<ruby>飲食禁止<rt>いんしょくきんし</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>もあるね。<ruby>ご飯<rt>ごはん</rt></ruby>はここで<ruby>食<rt>た</rt></ruby>べよう。",
        "vi": "Có cả chỗ cấm ăn uống nữa nhỉ. Ăn cơm ở đây thôi.",
        "dur": 5.59,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "土足禁止の場所では、靴を脱ぐんだよ。",
        "h": "<ruby>土足禁止<rt>どそくきんし</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>では、<ruby>靴<rt>くつ</rt></ruby>を<ruby>脱<rt>ぬ</rt></ruby>ぐんだよ。",
        "vi": "Ở chỗ cấm giày dép thì cởi giày đấy.",
        "dur": 3.79,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "電車の中では携帯電話で話してはいけないんだよね。",
        "h": "<ruby>電車<rt>でんしゃ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>では<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>で<ruby>話<rt>はな</rt></ruby>してはいけないんだよね。",
        "vi": "Trong tàu không được nói chuyện điện thoại đúng không nhỉ.",
        "dur": 5.02,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "そう。ルールを守ると、みんな嬉しいよ。",
        "h": "そう。ルールを<ruby>守<rt>まも</rt></ruby>ると、みんな<ruby>嬉しい<rt>うれしい</rt></ruby>よ。",
        "vi": "Đúng rồi. Giữ quy định thì mọi người đều vui đấy.",
        "dur": 4.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "あ、地震だ！どうしよう。",
        "h": "あ、<ruby>地震<rt>じしん</rt></ruby>だ！どうしよう。",
        "vi": "Á, động đất! Làm sao bây giờ.",
        "dur": 3.96,
        "emo": "surprise",
        "audio": "assets/dialogue-audio/bai13-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "机の下に入ろう。頭を守って。",
        "h": "<ruby>机<rt>つくえ</rt></ruby>の<ruby>下<rt>した</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ろう。<ruby>頭<rt>あたま</rt></ruby>を<ruby>守<rt>まも</rt></ruby>って。",
        "vi": "Chui xuống dưới bàn thôi. Bảo vệ đầu nhé.",
        "dur": 4.25,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai13-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "地震が止まった。避難場所はどこですか。",
        "h": "<ruby>地震<rt>じしん</rt></ruby>が<ruby>止<rt>と</rt></ruby>まった。<ruby>避難場所<rt>ひなんばしょ</rt></ruby>はどこですか。",
        "vi": "Động đất dừng rồi. Nơi sơ tán ở đâu ạ?",
        "dur": 4.9,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai13-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "近くの公園だよ。非常口から出よう。",
        "h": "<ruby>近<rt>ちか</rt></ruby>くの<ruby>公園<rt>こうえん</rt></ruby>だよ。<ruby>非常口<rt>ひじょうぐち</rt></ruby>から<ruby>出<rt>で</rt></ruby>よう。",
        "vi": "Công viên gần đây đấy. Ra bằng cửa thoát hiểm nào.",
        "dur": 4.39,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "火事のときは消火器を使うんだよね。",
        "h": "<ruby>火事<rt>かじ</rt></ruby>のときは<ruby>消火器<rt>しょうかき</rt></ruby>を<ruby>使<rt>つか</rt></ruby>うんだよね。",
        "vi": "Khi cháy thì dùng bình chữa cháy đúng không nhỉ.",
        "dur": 3.74,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "そう。でも、逃げることが大切だよ。",
        "h": "そう。でも、<ruby>逃<rt>に</rt></ruby>げることが<ruby>大切<rt>たいせつ</rt></ruby>だよ。",
        "vi": "Đúng rồi. Nhưng chạy thoát là quan trọng đấy.",
        "dur": 4.42,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "防災の勉強があるって聞いたよ。行きたいな。",
        "h": "<ruby>防災<rt>ぼうさい</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>があるって<ruby>聞<rt>き</rt></ruby>いたよ。<ruby>行<rt>い</rt></ruby>きたいな。",
        "vi": "Nghe nói có buổi học phòng chống thiên tai đấy. Mình muốn đi.",
        "dur": 5.16,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "来月あるよ。一緒に行こう。連絡先も確認しよう。",
        "h": "<ruby>来月<rt>らいげつ</rt></ruby>あるよ。<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>こう。<ruby>連絡先<rt>れんらくさき</rt></ruby>も<ruby>確認<rt>かくにん</rt></ruby>しよう。",
        "vi": "Tháng sau có đấy. Cùng đi nhé. Kiểm tra cả thông tin liên lạc nữa nào.",
        "dur": 6.34,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "ルールを守るって、安全のためなんだね。",
        "h": "ルールを<ruby>守<rt>まも</rt></ruby>るって、<ruby>安全<rt>あんぜん</rt></ruby>のためなんだね。",
        "vi": "Giữ quy định là vì an toàn nhỉ.",
        "dur": 4.08,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "そうだよ。分からないことは相談してね。",
        "h": "そうだよ。<ruby>分<rt>わ</rt></ruby>からないことは<ruby>相談<rt>そうだん</rt></ruby>してね。",
        "vi": "Đúng đấy. Điều không hiểu cứ trao đổi nhé.",
        "dur": 4.37,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai13-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "ありがとう。もうルールがわかったよ。",
        "h": "ありがとう。もうルールがわかったよ。",
        "vi": "Cảm ơn cậu. Mình hiểu quy định rồi.",
        "dur": 4.39,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai13-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "よかった。毎日、気をつけようね。",
        "h": "よかった。<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>気<rt>き</rt></ruby>をつけようね。",
        "vi": "May quá. Mỗi ngày cẩn thận nhé.",
        "dur": 4.49,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai13-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 14,
    "id": "l14",
    "title": "Mô tả nâng cao",
    "sub": "どんな人？ — người như thế nào?",
    "scenes": [
      {
        "t": "Tả người bạn mới",
        "jp": "新しい友達",
        "short": "Bạn mới",
        "setting": "cafe",
        "sign": "友達",
        "time": "day"
      },
      {
        "t": "Tả đồ vật bị mất",
        "jp": "落とし物",
        "short": "Đồ bị mất",
        "setting": "station",
        "sign": "落とし物",
        "time": "day"
      },
      {
        "t": "So sánh hai quán",
        "jp": "二つの店",
        "short": "So sánh",
        "setting": "restaurant",
        "sign": "店",
        "time": "evening"
      },
      {
        "t": "Tả quê hương",
        "jp": "私の町",
        "short": "Quê hương",
        "setting": "park",
        "sign": "私の町",
        "time": "sunset"
      }
    ],
    "props": [
      [
        "heart",
        "新しい友達",
        50,
        74,
        92
      ],
      [
        "heart",
        "どんな人？",
        50,
        74,
        92
      ],
      [
        "heart",
        "背が高い",
        50,
        74,
        92
      ],
      [
        "heart",
        "笑顔",
        50,
        74,
        92
      ],
      [
        "heart",
        "明るくて優しい",
        50,
        74,
        92
      ],
      [
        "ball",
        "スポーツ",
        50,
        74,
        92
      ],
      [
        "camera",
        "絵・写真",
        50,
        74,
        92
      ],
      [
        "teacher",
        "真面目",
        50,
        74,
        92
      ],
      [
        "heart",
        "冗談",
        50,
        74,
        92
      ],
      [
        "heart",
        "名前を教えて",
        50,
        74,
        92
      ],
      [
        "bag",
        "鞄を忘れた",
        50,
        74,
        92
      ],
      [
        "bag",
        "どんな鞄？",
        50,
        74,
        92
      ],
      [
        "bag",
        "明るい色の鞄",
        50,
        74,
        92
      ],
      [
        "station",
        "落とし物",
        50,
        74,
        92
      ],
      [
        "bag",
        "明るい色の鞄",
        50,
        74,
        92
      ],
      [
        "doc",
        "特徴",
        50,
        74,
        92
      ],
      [
        "star",
        "小さい星",
        50,
        74,
        92
      ],
      [
        "bag",
        "見つかった",
        50,
        74,
        92
      ],
      [
        "heart",
        "大切な鞄",
        50,
        74,
        92
      ],
      [
        "heart",
        "説明が上手",
        50,
        74,
        92
      ],
      [
        "cafeteria",
        "二つの店",
        50,
        74,
        92
      ],
      [
        "cafeteria",
        "安い店",
        50,
        74,
        92
      ],
      [
        "cafeteria",
        "静かな店",
        50,
        74,
        92
      ],
      [
        "bowl",
        "味",
        50,
        74,
        92
      ],
      [
        "bowl",
        "辛いのが苦手",
        50,
        74,
        92
      ],
      [
        "sunset",
        "景色",
        50,
        74,
        92
      ],
      [
        "heart",
        "印象",
        50,
        74,
        92
      ],
      [
        "heart",
        "優しい声",
        50,
        74,
        92
      ],
      [
        "bowl",
        "匂い",
        50,
        74,
        92
      ],
      [
        "heart",
        "右の店がいい",
        50,
        74,
        92
      ],
      [
        "camera",
        "私の町",
        50,
        74,
        92
      ],
      [
        "map",
        "どんな町？",
        50,
        74,
        92
      ],
      [
        "beach",
        "海の町",
        50,
        74,
        92
      ],
      [
        "mountain",
        "山",
        50,
        74,
        92
      ],
      [
        "sakura",
        "花",
        50,
        74,
        92
      ],
      [
        "music",
        "祭り",
        50,
        74,
        92
      ],
      [
        "firework",
        "夏祭り",
        50,
        74,
        92
      ],
      [
        "map",
        "違い",
        50,
        74,
        92
      ],
      [
        "heart",
        "感じ",
        50,
        74,
        92
      ],
      [
        "map",
        "行ってみたい",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、新しい友達ができたよ。どんな人か聞いて。",
        "h": "レン、<ruby>新しい<rt>あたらしい</rt></ruby><ruby>友達<rt>ともだち</rt></ruby>ができたよ。どんな<ruby>人<rt>ひと</rt></ruby>か<ruby>聞<rt>き</rt></ruby>いて。",
        "vi": "Ren, mình có bạn mới rồi. Hỏi mình là người thế nào đi.",
        "dur": 5.78,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "どんな人？背が高い？髪が長い？",
        "h": "どんな<ruby>人<rt>ひと</rt></ruby>？<ruby>背<rt>せ</rt></ruby>が<ruby>高<rt>たか</rt></ruby>い？<ruby>髪<rt>かみ</rt></ruby>が<ruby>長<rt>なが</rt></ruby>い？",
        "vi": "Người thế nào? Cao không? Tóc dài không?",
        "dur": 4.92,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "背が高くて、髪が長くて、目が大きい人だよ。",
        "h": "<ruby>背<rt>せ</rt></ruby>が<ruby>高<rt>たか</rt></ruby>くて、<ruby>髪<rt>かみ</rt></ruby>が<ruby>長<rt>なが</rt></ruby>くて、<ruby>目<rt>め</rt></ruby>が<ruby>大<rt>おお</rt></ruby>きい<ruby>人<rt>ひと</rt></ruby>だよ。",
        "vi": "Người cao, tóc dài, mắt to đấy.",
        "dur": 5.11,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "笑顔がいい人かな。性格はどう？",
        "h": "<ruby>笑顔<rt>えがお</rt></ruby>がいい<ruby>人<rt>ひと</rt></ruby>かな。<ruby>性格<rt>せいかく</rt></ruby>はどう？",
        "vi": "Là người có nụ cười đẹp nhỉ. Tính cách thế nào?",
        "dur": 4.08,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "性格が明るくて優しいの。先生も「とても真面目だ」と言っていましたよ。",
        "h": "<ruby>性格<rt>せいかく</rt></ruby>が<ruby>明<rt>あか</rt></ruby>るくて<ruby>優<rt>やさ</rt></ruby>しいの。<ruby>先生<rt>せんせい</rt></ruby>も「とても<ruby>真面目<rt>まじめ</rt></ruby>だ」と<ruby>言<rt>い</rt></ruby>っていましたよ。",
        "vi": "Tính cách vui vẻ mà hiền lắm. Thầy cô cũng nói là 'rất nghiêm túc chăm chỉ' đấy.",
        "dur": 7.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "趣味は何？スポーツが好きそうだね。",
        "h": "<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>何<rt>なに</rt></ruby>？スポーツが<ruby>好<rt>す</rt></ruby>きそうだね。",
        "vi": "Sở thích là gì? Trông thích thể thao nhỉ.",
        "dur": 3.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "絵を描くのが特技なんだ。写真も上手だよ。",
        "h": "<ruby>絵<rt>え</rt></ruby>を<ruby>描<rt>えが</rt></ruby>くのが<ruby>特技<rt>とくぎ</rt></ruby>なんだ。<ruby>写真<rt>しゃしん</rt></ruby>も<ruby>上手<rt>じょうず</rt></ruby>だよ。",
        "vi": "Vẽ tranh là sở trường đấy. Chụp ảnh cũng giỏi nữa.",
        "dur": 5.33,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "へえ。先生みたいに真面目な人だね。",
        "h": "へえ。<ruby>先生<rt>せんせい</rt></ruby>みたいに<ruby>真面目<rt>まじめ</rt></ruby>な<ruby>人<rt>ひと</rt></ruby>だね。",
        "vi": "Ồ. Người nghiêm túc như giáo viên nhỉ.",
        "dur": 4.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん。でも、時々楽しく話して、みんなが笑うの。",
        "h": "うん。でも、<ruby>時々<rt>ときどき</rt></ruby><ruby>楽<rt>たの</rt></ruby>しく<ruby>話<rt>はな</rt></ruby>して、みんなが<ruby>笑<rt>わら</rt></ruby>うの。",
        "vi": "Ừ. Nhưng thỉnh thoảng bạn ấy nói chuyện vui, mọi người đều cười.",
        "dur": 6.14,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "いい友達だね。友達の名前を教えて。",
        "h": "いい<ruby>友達<rt>ともだち</rt></ruby>だね。<ruby>友達<rt>ともだち</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えて。",
        "vi": "Bạn tốt nhỉ. Cho mình biết tên bạn ấy với.",
        "dur": 4.51,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "レン、鞄を電車に忘れちゃった！",
        "h": "レン、<ruby>鞄<rt>かばん</rt></ruby>を<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>忘<rt>わす</rt></ruby>れちゃった！",
        "vi": "Ren ơi, mình quên túi trên tàu mất rồi!",
        "dur": 3.6,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai14-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "どんな鞄？色と形を教えて。",
        "h": "どんな<ruby>鞄<rt>かばん</rt></ruby>？<ruby>色<rt>いろ</rt></ruby>と<ruby>形<rt>かたち</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えて。",
        "vi": "Cặp thế nào? Cho mình biết màu với hình dáng đi.",
        "dur": 4.03,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "明るい色で小さい鞄だよ。中に財布と本が入ってる。",
        "h": "<ruby>明るい<rt>あかるい</rt></ruby><ruby>色<rt>いろ</rt></ruby>で<ruby>小さい<rt>ちいさい</rt></ruby><ruby>鞄<rt>かばん</rt></ruby>だよ。<ruby>中<rt>なか</rt></ruby>に<ruby>財布<rt>さいふ</rt></ruby>と<ruby>本<rt>ほん</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ってる。",
        "vi": "Túi nhỏ màu sáng đấy. Trong có ví với sách.",
        "dur": 6.41,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "駅の人に説明しよう。落とし物の窓口はあそこだよ。",
        "h": "<ruby>駅<rt>えき</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>に<ruby>説明<rt>せつめい</rt></ruby>しよう。<ruby>落とし物<rt>おとしもの</rt></ruby>の<ruby>窓口<rt>まどぐち</rt></ruby>はあそこだよ。",
        "vi": "Giải thích cho người ở ga thôi. Quầy đồ thất lạc ở đằng kia đấy.",
        "dur": 5.57,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "すみません、明るい色の鞄を忘れました。重さは一キロぐらいです。",
        "h": "すみません、<ruby>明るい<rt>あかるい</rt></ruby><ruby>色<rt>いろ</rt></ruby>の<ruby>鞄<rt>かばん</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れました。<ruby>重<rt>おも</rt></ruby>さは<ruby>一<rt>ひと</rt></ruby>キロぐらいです。",
        "vi": "Xin lỗi, cháu quên túi màu sáng ạ. Nặng khoảng một ký ạ.",
        "dur": 7.1,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai14-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "駅の人が「特徴を教えてください」って。",
        "h": "<ruby>駅<rt>えき</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「<ruby>特徴<rt>とくちょう</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えてください」って。",
        "vi": "Người ở ga bảo “Cho biết đặc điểm ạ” kìa.",
        "dur": 3.96,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "髪型も変えて、大人のように見えますね。日本語も前よりずっと話せるようになりました。",
        "h": "<ruby>髪型<rt>かみがた</rt></ruby>も<ruby>変<rt>か</rt></ruby>えて、<ruby>大人<rt>おとな</rt></ruby>のように<ruby>見<rt>み</rt></ruby>えますね。<ruby>日本語<rt>にほんご</rt></ruby>も<ruby>前<rt>まえ</rt></ruby>よりずっと<ruby>話<rt>はな</rt></ruby>せるようになりました。",
        "vi": "Đổi kiểu tóc xong trông như người lớn nhỉ. Tiếng Nhật cũng nói được hơn trước hẳn rồi.",
        "dur": 8.28,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "駅の人が見つけたって！よかったね。",
        "h": "<ruby>駅<rt>えき</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が<ruby>見<rt>み</rt></ruby>つけたって！よかったね。",
        "vi": "Người ở ga tìm thấy rồi đấy! May quá nhỉ.",
        "dur": 4.06,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "ありがとうございます！大切な鞄なの。",
        "h": "ありがとうございます！<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>鞄<rt>かばん</rt></ruby>なの。",
        "vi": "Cảm ơn ạ! Túi quan trọng của cháu đấy ạ.",
        "dur": 4.68,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "説明が上手だったから、すぐ見つけたんだね。",
        "h": "<ruby>説明<rt>せつめい</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>だったから、すぐ<ruby>見<rt>み</rt></ruby>つけたんだね。",
        "vi": "Vì cậu giải thích giỏi nên tìm thấy ngay nhỉ.",
        "dur": 4.13,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "今日はどっちの店で食べようか。二つとも人気だね。",
        "h": "<ruby>今日<rt>きょう</rt></ruby>はどっちの<ruby>店<rt>みせ</rt></ruby>で<ruby>食<rt>た</rt></ruby>べようか。<ruby>二<rt>ふた</rt></ruby>つとも<ruby>人気<rt>にんき</rt></ruby>だね。",
        "vi": "Hôm nay ăn ở quán nào đây. Cả hai đều được ưa chuộng nhỉ.",
        "dur": 5.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "左の店は安いけど、少しうるさいね。",
        "h": "<ruby>左<rt>ひだり</rt></ruby>の<ruby>店<rt>みせ</rt></ruby>は<ruby>安<rt>やす</rt></ruby>いけど、<ruby>少<rt>すこ</rt></ruby>しうるさいね。",
        "vi": "Quán bên trái rẻ nhưng hơi ồn nhỉ.",
        "dur": 3.89,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "右の店は静かだけど、値段が高いな。",
        "h": "<ruby>右<rt>みぎ</rt></ruby>の<ruby>店<rt>みせ</rt></ruby>は<ruby>静<rt>しず</rt></ruby>かだけど、<ruby>値段<rt>ねだん</rt></ruby>が<ruby>高<rt>たか</rt></ruby>いな。",
        "vi": "Quán bên phải yên tĩnh nhưng giá cao thật.",
        "dur": 4.22,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "味はどう違うの？左は辛くて、右は甘い味だって。",
        "h": "<ruby>味<rt>あじ</rt></ruby>はどう<ruby>違<rt>ちが</rt></ruby>うの？<ruby>左<rt>ひだり</rt></ruby>は<ruby>辛<rt>から</rt></ruby>くて、<ruby>右<rt>みぎ</rt></ruby>は<ruby>甘<rt>あま</rt></ruby>い<ruby>味<rt>あじ</rt></ruby>だって。",
        "vi": "Vị khác nhau thế nào? Trái cay, phải vị ngọt đấy.",
        "dur": 5.9,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "私は辛いのが好きじゃないから、右の店がいいな。",
        "h": "<ruby>私<rt>わたし</rt></ruby>は<ruby>辛<rt>から</rt></ruby>いのが<ruby>好き<rt>すき</rt></ruby>じゃないから、<ruby>右<rt>みぎ</rt></ruby>の<ruby>店<rt>みせ</rt></ruby>がいいな。",
        "vi": "Mình không thích cay nên quán bên phải tốt hơn.",
        "dur": 4.8,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "右の店は景色もきれいだよ。窓の外に川があるんだ。",
        "h": "<ruby>右<rt>みぎ</rt></ruby>の<ruby>店<rt>みせ</rt></ruby>は<ruby>景色<rt>けしき</rt></ruby>もきれいだよ。<ruby>窓<rt>まど</rt></ruby>の<ruby>外<rt>そと</rt></ruby>に<ruby>川<rt>かわ</rt></ruby>があるんだ。",
        "vi": "Quán bên phải phong cảnh cũng đẹp đấy. Ngoài cửa sổ có sông.",
        "dur": 5.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "じゃあ、右にしよう。印象がいい店だね。",
        "h": "じゃあ、<ruby>右<rt>みぎ</rt></ruby>にしよう。<ruby>印象<rt>いんしょう</rt></ruby>がいい<ruby>店<rt>みせ</rt></ruby>だね。",
        "vi": "Vậy chọn bên phải nhé. Quán có ấn tượng tốt nhỉ.",
        "dur": 4.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "店員さんの声も優しくて、気持ちがいいね。",
        "h": "<ruby>店員<rt>てんいん</rt></ruby>さんの<ruby>声<rt>こえ</rt></ruby>も<ruby>優<rt>やさ</rt></ruby>しくて、<ruby>気持ち<rt>きもち</rt></ruby>がいいね。",
        "vi": "Giọng nhân viên cũng hiền, dễ chịu nhỉ.",
        "dur": 4.15,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "料理の匂いもいいなあ。早く食べたい。",
        "h": "<ruby>料理<rt>りょうり</rt></ruby>の<ruby>匂<rt>にお</rt></ruby>いもいいなあ。<ruby>早<rt>はや</rt></ruby>く<ruby>食<rt>た</rt></ruby>べたい。",
        "vi": "Mùi món ăn cũng thơm ghê. Muốn ăn nhanh quá.",
        "dur": 4.7,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "比べると、右の店のほうがユイに似合うと思いますよ。",
        "h": "<ruby>比<rt>くら</rt></ruby>べると、<ruby>右<rt>みぎ</rt></ruby>の<ruby>店<rt>みせ</rt></ruby>のほうがユイに<ruby>似合<rt>にあ</rt></ruby>うと<ruby>思<rt>おも</rt></ruby>いますよ。",
        "vi": "So sánh thì tớ nghĩ quán bên phải hợp với Yui hơn đấy.",
        "dur": 4.7,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "レン、私の町の写真を見せようか。",
        "h": "レン、<ruby>私<rt>わたし</rt></ruby>の<ruby>町<rt>まち</rt></ruby>の<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>見<rt>み</rt></ruby>せようか。",
        "vi": "Ren, mình cho xem ảnh thị trấn của mình nhé?",
        "dur": 3.86,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "見たい！どんな町なの？",
        "h": "<ruby>見<rt>み</rt></ruby>たい！どんな<ruby>町<rt>まち</rt></ruby>なの？",
        "vi": "Muốn xem! Thị trấn thế nào vậy?",
        "dur": 3.24,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "海が近くて、魚が美味しい町だよ。人は明るくて優しい。",
        "h": "<ruby>海<rt>うみ</rt></ruby>が<ruby>近<rt>ちか</rt></ruby>くて、<ruby>魚<rt>さかな</rt></ruby>が<ruby>美味<rt>おい</rt></ruby>しい<ruby>町<rt>まち</rt></ruby>だよ。<ruby>人<rt>ひと</rt></ruby>は<ruby>明<rt>あか</rt></ruby>るくて<ruby>優<rt>やさ</rt></ruby>しい。",
        "vi": "Thị trấn gần biển, cá ngon đấy. Người vui vẻ mà hiền.",
        "dur": 6.96,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "写真の空が明るくてきれいだね。山もあるの？",
        "h": "<ruby>写真<rt>しゃしん</rt></ruby>の<ruby>空<rt>そら</rt></ruby>が<ruby>明<rt>あか</rt></ruby>るくてきれいだね。<ruby>山<rt>やま</rt></ruby>もあるの？",
        "vi": "Bầu trời trong ảnh sáng mà đẹp nhỉ. Có núi nữa à?",
        "dur": 4.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。小さい山があって、春は花が咲くんだ。",
        "h": "うん。<ruby>小<rt>ちい</rt></ruby>さい<ruby>山<rt>やま</rt></ruby>があって、<ruby>春<rt>はる</rt></ruby>は<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>くんだ。",
        "vi": "Ừ. Có núi nhỏ, mùa xuân hoa nở đấy.",
        "dur": 5.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "音楽も有名なの？祭りの写真があるね。",
        "h": "<ruby>音楽<rt>おんがく</rt></ruby>も<ruby>有名<rt>ゆうめい</rt></ruby>なの？<ruby>祭<rt>まつ</rt></ruby>りの<ruby>写真<rt>しゃしん</rt></ruby>があるね。",
        "vi": "Âm nhạc cũng nổi tiếng hả? Có ảnh lễ hội nhỉ.",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "夏祭りはにぎやかで、みんなが笑うんだよ。",
        "h": "<ruby>夏祭り<rt>なつまつり</rt></ruby>はにぎやかで、みんなが<ruby>笑<rt>わら</rt></ruby>うんだよ。",
        "vi": "Lễ hội mùa hè nhộn nhịp, mọi người đều cười đấy.",
        "dur": 4.25,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "日本の町とどう違う？",
        "h": "<ruby>日本<rt>にっぽん</rt></ruby>の<ruby>町<rt>まち</rt></ruby>とどう<ruby>違<rt>ちが</rt></ruby>う？",
        "vi": "Khác thị trấn Nhật Bản thế nào?",
        "dur": 2.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "日本は静かで正確だけど、私の町は自由でにぎやかな感じ。",
        "h": "<ruby>日本<rt>にっぽん</rt></ruby>は<ruby>静<rt>しず</rt></ruby>かで<ruby>正確<rt>せいかく</rt></ruby>だけど、<ruby>私<rt>わたし</rt></ruby>の<ruby>町<rt>まち</rt></ruby>は<ruby>自由<rt>じゆう</rt></ruby>でにぎやかな<ruby>感<rt>かん</rt></ruby>じ。",
        "vi": "Nhật Bản yên tĩnh chính xác nhưng thị trấn mình cảm giác tự do náo nhiệt.",
        "dur": 6.1,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai14-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "どっちもいいね。ユイの町に行ってみたいな。",
        "h": "どっちもいいね。ユイの<ruby>町<rt>まち</rt></ruby>に<ruby>行<rt>い</rt></ruby>ってみたいな。",
        "vi": "Cả hai đều thích nhỉ. Mình muốn thử đến thị trấn của Yui.",
        "dur": 4.3,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai14-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 15,
    "id": "l15",
    "title": "Ý kiến & Kế hoạch",
    "sub": "将来の計画 — kế hoạch tương lai",
    "scenes": [
      {
        "t": "Chọn khóa học",
        "jp": "コースを選ぶ",
        "short": "Chọn khóa",
        "setting": "cafe",
        "sign": "計画",
        "time": "day"
      },
      {
        "t": "Ước mơ tương lai",
        "jp": "将来の夢",
        "short": "Ước mơ",
        "setting": "park",
        "sign": "将来",
        "time": "sunset"
      },
      {
        "t": "Du lịch hay tiết kiệm",
        "jp": "意見を比べる",
        "short": "Ý kiến",
        "setting": "cafe",
        "sign": "意見",
        "time": "day"
      },
      {
        "t": "Chốt kế hoạch, hạn chót",
        "jp": "計画を決める",
        "short": "Chốt kế hoạch",
        "setting": "homeIn",
        "sign": "締め切り",
        "time": "evening"
      }
    ],
    "props": [
      [
        "doc",
        "勉強を選ぶ",
        50,
        74,
        92
      ],
      [
        "book",
        "二つの勉強",
        50,
        74,
        92
      ],
      [
        "book",
        "話す・試験",
        50,
        74,
        92
      ],
      [
        "star",
        "目標",
        50,
        74,
        92
      ],
      [
        "book",
        "N4",
        50,
        74,
        92
      ],
      [
        "heart",
        "話す練習",
        50,
        74,
        92
      ],
      [
        "heart",
        "いい考え",
        50,
        74,
        92
      ],
      [
        "calendar",
        "締め切り",
        50,
        74,
        92
      ],
      [
        "calendar",
        "金曜日",
        50,
        74,
        92
      ],
      [
        "doc",
        "計画",
        50,
        74,
        92
      ],
      [
        "star",
        "将来の夢",
        50,
        74,
        92
      ],
      [
        "teacher",
        "先生",
        50,
        74,
        92
      ],
      [
        "heart",
        "合ってる",
        50,
        74,
        92
      ],
      [
        "work",
        "仕事",
        50,
        74,
        92
      ],
      [
        "star",
        "日本語の仕事",
        50,
        74,
        92
      ],
      [
        "doc",
        "資格・経験",
        50,
        74,
        92
      ],
      [
        "star",
        "努力",
        50,
        74,
        92
      ],
      [
        "heart",
        "また努力",
        50,
        74,
        92
      ],
      [
        "doc",
        "毎日勉強",
        50,
        74,
        92
      ],
      [
        "heart",
        "健康",
        50,
        74,
        92
      ],
      [
        "map",
        "旅行かお金か",
        50,
        74,
        92
      ],
      [
        "money",
        "お金",
        50,
        74,
        92
      ],
      [
        "star",
        "賛成",
        50,
        74,
        92
      ],
      [
        "book",
        "試験",
        50,
        74,
        92
      ],
      [
        "calendar",
        "試験の後",
        50,
        74,
        92
      ],
      [
        "doc",
        "計画変更",
        50,
        74,
        92
      ],
      [
        "hotel",
        "延期・取消",
        50,
        74,
        92
      ],
      [
        "doc",
        "優先順位",
        50,
        74,
        92
      ],
      [
        "calendar",
        "試験が先",
        50,
        74,
        92
      ],
      [
        "money",
        "お金も大切に",
        50,
        74,
        92
      ],
      [
        "doc",
        "予定",
        50,
        74,
        92
      ],
      [
        "calendar",
        "予定",
        50,
        74,
        92
      ],
      [
        "heart",
        "友達",
        50,
        74,
        92
      ],
      [
        "heart",
        "習慣",
        50,
        74,
        92
      ],
      [
        "heart",
        "嬉しい気持ち",
        50,
        74,
        92
      ],
      [
        "heart",
        "相談",
        50,
        74,
        92
      ],
      [
        "doc",
        "申請",
        50,
        74,
        92
      ],
      [
        "heart",
        "気持ちが明るい",
        50,
        74,
        92
      ],
      [
        "star",
        "将来",
        50,
        74,
        92
      ],
      [
        "star",
        "夢",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "レン、意見を聞きたいな。新しい勉強を選ぶんだ。",
        "h": "レン、<ruby>意見<rt>いけん</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きたいな。<ruby>新しい<rt>あたらしい</rt></ruby><ruby>勉強<rt>べんきょう</rt></ruby>を<ruby>選<rt>えら</rt></ruby>ぶんだ。",
        "vi": "Ren, mình muốn nghe ý kiến. Mình chọn môn học mới đấy.",
        "dur": 5.71,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "どんな勉強？日本語の勉強が二つあるんだよね。",
        "h": "どんな<ruby>勉強<rt>べんきょう</rt></ruby>？<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>が<ruby>二つ<rt>ふたつ</rt></ruby>あるんだよね。",
        "vi": "Môn học thế nào? Có hai môn tiếng Nhật đúng không.",
        "dur": 4.97,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "一つは話す練習、もう一つは試験の練習だよ。",
        "h": "<ruby>一つ<rt>ひとつ</rt></ruby>は<ruby>話す<rt>はなす</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>、もう<ruby>一つ<rt>ひとつ</rt></ruby>は<ruby>試験<rt>しけん</rt></ruby>の<ruby>練習<rt>れんしゅう</rt></ruby>だよ。",
        "vi": "Một là luyện nói, một là luyện thi đấy.",
        "dur": 5.21,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "ユイの目標は何？試験？",
        "h": "ユイの<ruby>目標<rt>もくひょう</rt></ruby>は<ruby>何<rt>なに</rt></ruby>？<ruby>試験<rt>しけん</rt></ruby>？",
        "vi": "Mục tiêu của Yui là gì? Kỳ thi à?",
        "dur": 3.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん、N4の資格を取ろうと思っています。将来は就職か進学か決めたいな。",
        "h": "うん、N4の<ruby>資格<rt>しかく</rt></ruby>を<ruby>取<rt>と</rt></ruby>ろうと<ruby>思<rt>おも</rt></ruby>っています。<ruby>将来<rt>しょうらい</rt></ruby>は<ruby>就職<rt>しゅうしょく</rt></ruby>か<ruby>進学<rt>しんがく</rt></ruby>か<ruby>決<rt>き</rt></ruby>めたいな。",
        "vi": "Ừ, mình đang định thi lấy bằng N4. Tương lai muốn chọn đi làm hay học tiếp.",
        "dur": 7.99,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "じゃあ、試験の勉強をして、友達と話す練習をしよう。",
        "h": "じゃあ、<ruby>試験<rt>しけん</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>をして、<ruby>友達<rt>ともだち</rt></ruby>と<ruby>話す<rt>はなす</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>をしよう。",
        "vi": "Vậy học thi rồi luyện nói với bạn bè thôi.",
        "dur": 5.66,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "いい考えだね。理由もわかった。ありがとう。",
        "h": "いい<ruby>考<rt>かんが</rt></ruby>えだね。<ruby>理由<rt>りゆう</rt></ruby>もわかった。ありがとう。",
        "vi": "Ý hay nhỉ. Mình hiểu lý do rồi. Cảm ơn cậu.",
        "dur": 6.07,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai15-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "締め切りはいつ？申請を忘れないでね。",
        "h": "<ruby>締め切り<rt>しめきり</rt></ruby>はいつ？<ruby>申請<rt>しんせい</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れないでね。",
        "vi": "Hạn chót khi nào vậy? Đừng quên đăng ký nhé.",
        "dur": 4.44,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "今週の金曜日だよ。明日、申請する予定。",
        "h": "<ruby>今週<rt>こんしゅう</rt></ruby>の<ruby>金曜日<rt>きんようび</rt></ruby>だよ。<ruby>明日<rt>あした</rt></ruby>、<ruby>申請<rt>しんせい</rt></ruby>する<ruby>予定<rt>よてい</rt></ruby>。",
        "vi": "Thứ sáu tuần này đấy. Mai mình dự định đăng ký.",
        "dur": 5.76,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "計画があると、いいね。",
        "h": "<ruby>計画<rt>けいかく</rt></ruby>があると、いいね。",
        "vi": "Có kế hoạch thì tốt nhỉ.",
        "dur": 2.78,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "レンは将来、何になりたいの？夢を聞きたいな。",
        "h": "レンは<ruby>将来<rt>しょうらい</rt></ruby>、<ruby>何<rt>なに</rt></ruby>になりたいの？<ruby>夢<rt>ゆめ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きたいな。",
        "vi": "Ren tương lai muốn làm gì vậy? Mình muốn nghe ước mơ.",
        "dur": 5.74,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "僕は先生になりたいんだ。日本語を教えたい。",
        "h": "<ruby>僕<rt>ぼく</rt></ruby>は<ruby>先生<rt>せんせい</rt></ruby>になりたいんだ。<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えたい。",
        "vi": "Mình muốn làm giáo viên. Mình muốn dạy tiếng Nhật.",
        "dur": 4.66,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "いいね。レンは説明が上手だから、いいと思う。",
        "h": "いいね。レンは<ruby>説明<rt>せつめい</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>だから、いいと<ruby>思<rt>おも</rt></ruby>う。",
        "vi": "Hay nhỉ. Ren giải thích giỏi nên mình nghĩ hợp đấy.",
        "dur": 5.54,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai15-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "ユイは？日本で仕事をしたいって言ってたね。",
        "h": "ユイは？<ruby>日本<rt>にっぽん</rt></ruby>で<ruby>仕事<rt>しごと</rt></ruby>をしたいって<ruby>言<rt>い</rt></ruby>ってたね。",
        "vi": "Yui thì sao? Cậu nói muốn làm việc ở Nhật đúng không nhỉ.",
        "dur": 4.34,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん。将来は日本語の仕事をするつもりです。ベトナムと日本で働きたいの。",
        "h": "うん。<ruby>将来<rt>しょうらい</rt></ruby>は<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>をするつもりです。ベトナムと<ruby>日本<rt>にっぽん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きたいの。",
        "vi": "Ừ. Tương lai mình dự định làm công việc tiếng Nhật. Mình muốn làm việc ở Việt Nam và Nhật Bản.",
        "dur": 8.42,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "そのためには、資格も経験も必要だね。",
        "h": "そのためには、<ruby>資格<rt>しかく</rt></ruby>も<ruby>経験<rt>けいけん</rt></ruby>も<ruby>必要<rt>ひつよう</rt></ruby>だね。",
        "vi": "Để làm được vậy cần cả chứng chỉ lẫn kinh nghiệm nhỉ.",
        "dur": 3.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "難しいけど、努力すれば成功すると思う。",
        "h": "<ruby>難しい<rt>むずかしい</rt></ruby>けど、<ruby>努力<rt>どりょく</rt></ruby>すれば<ruby>成功<rt>せいこう</rt></ruby>すると<ruby>思<rt>おも</rt></ruby>う。",
        "vi": "Khó nhưng mình nghĩ nỗ lực thì sẽ thành công.",
        "dur": 4.58,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "失敗しても、また努力すればいいよ。",
        "h": "<ruby>失敗<rt>しっぱい</rt></ruby>しても、また<ruby>努力<rt>どりょく</rt></ruby>すればいいよ。",
        "vi": "Dù thất bại, nỗ lực lại là được đấy.",
        "dur": 3.65,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "ありがとう。毎日三十分復習することにしました。",
        "h": "ありがとう。<ruby>毎日<rt>まいにち</rt></ruby><ruby>三十分<rt>さんじゅっぷん</rt></ruby><ruby>復習<rt>ふくしゅう</rt></ruby>することにしました。",
        "vi": "Cảm ơn cậu. Mình quyết định mỗi ngày ôn bài 30 phút.",
        "dur": 5.88,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "うん。健康も大切だよ。ゆっくり休んでね。",
        "h": "うん。<ruby>健康<rt>けんこう</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>だよ。ゆっくり<ruby>休<rt>やす</rt></ruby>んでね。",
        "vi": "Ừ. Sức khỏe cũng quan trọng đấy. Nghỉ ngơi thoải mái nhé.",
        "dur": 5.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "週末、旅行に行くか、お金を使わないか、迷ってるの。",
        "h": "<ruby>週末<rt>しゅうまつ</rt></ruby>、<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行く<rt>いく</rt></ruby>か、<ruby>お金<rt>おかね</rt></ruby>を<ruby>使<rt>つか</rt></ruby>わないか、<ruby>迷<rt>まよ</rt></ruby>ってるの。",
        "vi": "Cuối tuần đi du lịch hay không tiêu tiền, mình đang phân vân.",
        "dur": 5.62,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai15-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "どう思う？旅行は楽しいけど、お金もかかるね。",
        "h": "どう<ruby>思<rt>おも</rt></ruby>う？<ruby>旅行<rt>りょこう</rt></ruby>は<ruby>楽<rt>たの</rt></ruby>しいけど、お<ruby>金<rt>きん</rt></ruby>もかかるね。",
        "vi": "Cậu nghĩ sao? Du lịch vui nhưng tốn tiền nhỉ.",
        "dur": 5.21,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "私は旅行に賛成。経験は大切だと思うから。",
        "h": "<ruby>私<rt>わたし</rt></ruby>は<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>賛成<rt>さんせい</rt></ruby>。<ruby>経験<rt>けいけん</rt></ruby>は<ruby>大切<rt>たいせつ</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>うから。",
        "vi": "Mình ủng hộ du lịch. Vì mình nghĩ kinh nghiệm quan trọng.",
        "dur": 5.95,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "僕は少し反対かな。来月は試験で、勉強も必要だよ。",
        "h": "<ruby>僕<rt>ぼく</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>し<ruby>反対<rt>はんたい</rt></ruby>かな。<ruby>来月<rt>らいげつ</rt></ruby>は<ruby>試験<rt>しけん</rt></ruby>で、<ruby>勉強<rt>べんきょう</rt></ruby>も<ruby>必要<rt>ひつよう</rt></ruby>だよ。",
        "vi": "Mình hơi phản đối nhỉ. Tháng sau thi, học cũng cần đấy.",
        "dur": 6.24,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "そうだね。じゃあ、試験の後に旅行に行こうか。",
        "h": "そうだね。じゃあ、<ruby>試験<rt>しけん</rt></ruby>の<ruby>後<rt>あと</rt></ruby>に<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>こうか。",
        "vi": "Ừ nhỉ. Vậy sau kỳ thi đi du lịch nhé?",
        "dur": 5.45,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "それがいい提案だね。計画を変更しよう。",
        "h": "それがいい<ruby>提案<rt>ていあん</rt></ruby>だね。<ruby>計画<rt>けいかく</rt></ruby>を<ruby>変更<rt>へんこう</rt></ruby>しよう。",
        "vi": "Đề xuất hay đấy nhỉ. Thay đổi kế hoạch nào.",
        "dur": 4.68,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "延期できるホテルを探そう。取消も大丈夫だといいな。",
        "h": "<ruby>延期<rt>えんき</rt></ruby>できるホテルを<ruby>探<rt>さが</rt></ruby>そう。<ruby>取消<rt>とりけし</rt></ruby>も<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だといいな。",
        "vi": "Tìm khách sạn hoãn được thôi. Hủy cũng được thì tốt nhỉ.",
        "dur": 6.1,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "優先順位を決めると、迷わないね。",
        "h": "<ruby>優先順位<rt>ゆうせんじゅんい</rt></ruby>を<ruby>決<rt>き</rt></ruby>めると、<ruby>迷<rt>まよ</rt></ruby>わないね。",
        "vi": "Quyết định thứ tự ưu tiên thì không phân vân nhỉ.",
        "dur": 3.62,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "試験が先、旅行は後。その計画にしよう。",
        "h": "<ruby>試験<rt>しけん</rt></ruby>が<ruby>先<rt>さき</rt></ruby>、<ruby>旅行<rt>りょこう</rt></ruby>は<ruby>後<rt>あと</rt></ruby>。その<ruby>計画<rt>けいかく</rt></ruby>にしよう。",
        "vi": "Thi trước, du lịch sau. Theo kế hoạch đó thôi.",
        "dur": 5.86,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "賛成！お金も大切にしよう。",
        "h": "<ruby>賛成<rt>さんせい</rt></ruby>！<ruby>お金<rt>おかね</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>にしよう。",
        "vi": "Đồng ý! Tiền cũng giữ cẩn thận thôi.",
        "dur": 4.06,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai15-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "計画をノートに書こう。予定を確認したいな。",
        "h": "<ruby>計画<rt>けいかく</rt></ruby>をノートに<ruby>書<rt>か</rt></ruby>こう。<ruby>予定<rt>よてい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>したいな。",
        "vi": "Viết kế hoạch vào vở thôi. Mình muốn xác nhận lịch trình.",
        "dur": 5.52,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "月曜日から金曜日は勉強、土曜日はアルバイトだね。",
        "h": "<ruby>月曜日<rt>げつようび</rt></ruby>から<ruby>金曜日<rt>きんようび</rt></ruby>は<ruby>勉強<rt>べんきょう</rt></ruby>、<ruby>土曜日<rt>どようび</rt></ruby>はアルバイトだね。",
        "vi": "Thứ Hai đến thứ Sáu học, thứ Bảy làm thêm nhỉ.",
        "dur": 4.92,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "日曜日は休んで、友達と話す時間もほしいな。",
        "h": "<ruby>日曜日<rt>にちようび</rt></ruby>は<ruby>休<rt>やす</rt></ruby>んで、<ruby>友達<rt>ともだち</rt></ruby>と<ruby>話す<rt>はなす</rt></ruby><ruby>時間<rt>じかん</rt></ruby>もほしいな。",
        "vi": "Chủ nhật nghỉ, mình cũng muốn có thời gian nói chuyện với bạn.",
        "dur": 5.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "僕も毎朝ノートを見直すことにしているよ。ユイにも続けてほしいな。",
        "h": "<ruby>僕<rt>ぼく</rt></ruby>も<ruby>毎朝<rt>まいあさ</rt></ruby>ノートを<ruby>見直<rt>みなお</rt></ruby>すことにしているよ。ユイにも<ruby>続<rt>つづ</rt></ruby>けてほしいな。",
        "vi": "Tớ cũng giữ thói quen mỗi sáng xem lại vở đấy. Tớ mong Yui cũng duy trì nhé.",
        "dur": 5.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "心配もあるけど、嬉しい気持ちのほうが大きいな。",
        "h": "<ruby>心配<rt>しんぱい</rt></ruby>もあるけど、<ruby>嬉しい<rt>うれしい</rt></ruby><ruby>気持ち<rt>きもち</rt></ruby>のほうが<ruby>大きい<rt>おおきい</rt></ruby>な。",
        "vi": "Cũng lo nhưng cảm giác vui lớn hơn.",
        "dur": 4.85,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "相談したいことがあったら、いつでも言ってね。",
        "h": "<ruby>相談<rt>そうだん</rt></ruby>したいことがあったら、いつでも<ruby>言<rt>い</rt></ruby>ってね。",
        "vi": "Có điều muốn trao đổi thì lúc nào cũng nói nhé.",
        "dur": 3.98,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "ありがとう。締め切り前に申請も終わったよ。",
        "h": "ありがとう。<ruby>締め切り<rt>しめきり</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>申請<rt>しんせい</rt></ruby>も<ruby>終<rt>お</rt></ruby>わったよ。",
        "vi": "Cảm ơn cậu. Trước hạn chót mình đăng ký xong rồi.",
        "dur": 5.11,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai15-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "よかった！選択を決めると、気持ちが明るくなるね。",
        "h": "よかった！<ruby>選択<rt>せんたく</rt></ruby>を<ruby>決<rt>き</rt></ruby>めると、<ruby>気持ち<rt>きもち</rt></ruby>が<ruby>明<rt>あか</rt></ruby>るくなるね。",
        "vi": "May quá! Quyết định lựa chọn rồi thì tâm trạng sáng lên nhỉ.",
        "dur": 5.35,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai15-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん。将来のために、今、勉強しよう。",
        "h": "うん。<ruby>将来<rt>しょうらい</rt></ruby>のために、<ruby>今<rt>いま</rt></ruby>、<ruby>勉強<rt>べんきょう</rt></ruby>しよう。",
        "vi": "Ừ. Vì tương lai, bây giờ học thôi.",
        "dur": 5.18,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai15-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "一緒に勉強しようね。夢は近いよ。",
        "h": "<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>勉強<rt>べんきょう</rt></ruby>しようね。<ruby>夢<rt>ゆめ</rt></ruby>は<ruby>近い<rt>ちかい</rt></ruby>よ。",
        "vi": "Cùng học nhé. Ước mơ gần rồi đấy.",
        "dur": 4.32,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai15-canh4-cau10-ren.mp3"
      }
    ]
  },
  {
    "no": 16,
    "id": "l16",
    "title": "Tổng ôn N4+",
    "sub": "ユイの一日 — một ngày của Yui",
    "scenes": [
      {
        "t": "Sáng: trường và konbini",
        "jp": "朝の学校とコンビニ",
        "short": "Buổi sáng",
        "setting": "station",
        "sign": "朝",
        "time": "morning"
      },
      {
        "t": "Trưa: ga và thủ tục",
        "jp": "駅と手続き",
        "short": "Thủ tục",
        "setting": "office",
        "sign": "手続き",
        "time": "day"
      },
      {
        "t": "Chiều: việc làm, ngân hàng",
        "jp": "仕事と銀行",
        "short": "Công việc",
        "setting": "bank",
        "sign": "銀行",
        "time": "evening"
      },
      {
        "t": "Tối: kế hoạch, lời hứa",
        "jp": "勉強と将来",
        "short": "Lời hứa",
        "setting": "park",
        "sign": "将来",
        "time": "sunset"
      }
    ],
    "props": [
      [
        "clock",
        "八時半",
        50,
        74,
        92
      ],
      [
        "bus",
        "バス",
        50,
        74,
        92
      ],
      [
        "notebook",
        "宿題",
        50,
        74,
        92
      ],
      [
        "onigiri",
        "おにぎり",
        50,
        74,
        92
      ],
      [
        "card",
        "カード",
        50,
        74,
        92
      ],
      [
        "bento",
        "温めますか",
        50,
        74,
        92
      ],
      [
        "card",
        "ポイント",
        50,
        74,
        92
      ],
      [
        "heart",
        "上手になった",
        50,
        74,
        92
      ],
      [
        "book",
        "毎日練習",
        50,
        74,
        92
      ],
      [
        "school",
        "学校",
        50,
        74,
        92
      ],
      [
        "office",
        "市役所",
        50,
        74,
        92
      ],
      [
        "card",
        "在留カード",
        50,
        74,
        92
      ],
      [
        "camera",
        "写真",
        50,
        74,
        92
      ],
      [
        "train",
        "乗り換え",
        50,
        74,
        92
      ],
      [
        "ticket",
        "定期券",
        50,
        74,
        92
      ],
      [
        "doc",
        "番号",
        50,
        74,
        92
      ],
      [
        "doc",
        "更新",
        50,
        74,
        92
      ],
      [
        "doc",
        "書き方",
        50,
        74,
        92
      ],
      [
        "card",
        "新しいカード",
        50,
        74,
        92
      ],
      [
        "box",
        "郵便",
        50,
        74,
        92
      ],
      [
        "counter",
        "レジ",
        50,
        74,
        92
      ],
      [
        "money",
        "給料日",
        50,
        74,
        92
      ],
      [
        "money",
        "送金",
        50,
        74,
        92
      ],
      [
        "bank",
        "手数料",
        50,
        74,
        92
      ],
      [
        "heart",
        "家族の笑顔",
        50,
        74,
        92
      ],
      [
        "library",
        "図書館",
        50,
        74,
        92
      ],
      [
        "kanji",
        "日本語",
        50,
        74,
        92
      ],
      [
        "heart",
        "相談",
        50,
        74,
        92
      ],
      [
        "star",
        "夢",
        50,
        74,
        92
      ],
      [
        "star",
        "努力",
        50,
        74,
        92
      ],
      [
        "sunset",
        "桜",
        50,
        74,
        92
      ],
      [
        "sakura",
        "桜",
        50,
        74,
        92
      ],
      [
        "map",
        "京都",
        50,
        74,
        92
      ],
      [
        "calendar",
        "優先順位",
        50,
        74,
        92
      ],
      [
        "heart",
        "勉強も旅行も",
        50,
        74,
        92
      ],
      [
        "home",
        "生活",
        50,
        74,
        92
      ],
      [
        "heart",
        "友達",
        50,
        74,
        92
      ],
      [
        "heart",
        "一緒に勉強",
        50,
        74,
        92
      ],
      [
        "star",
        "夢の仕事",
        50,
        74,
        92
      ],
      [
        "school",
        "学校",
        50,
        74,
        92
      ]
    ],
    "lines": [
      {
        "w": "y",
        "s": 0,
        "jp": "あ、もう八時半だ。遅れちゃうかも。",
        "h": "あ、もう<ruby>八時半<rt>はちじはん</rt></ruby>だ。<ruby>遅<rt>おく</rt></ruby>れちゃうかも。",
        "vi": "Á, 8 giờ rưỡi rồi. Có thể muộn mất.",
        "dur": 4.7,
        "emo": "worry",
        "audio": "assets/dialogue-audio/bai16-canh1-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "ユイ、おはよう。バスが遅れたの？大丈夫？",
        "h": "ユイ、おはよう。バスが<ruby>遅<rt>おく</rt></ruby>れたの？<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>？",
        "vi": "Yui, chào buổi sáng. Xe buýt trễ hả? Ổn không?",
        "dur": 5.81,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh1-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "うん、ちょっと遅く起きちゃった。宿題は持ってきたよ。",
        "h": "うん、ちょっと<ruby>遅<rt>おく</rt></ruby>く<ruby>起<rt>お</rt></ruby>きちゃった。<ruby>宿題<rt>しゅくだい</rt></ruby>は<ruby>持<rt>も</rt></ruby>ってきたよ。",
        "vi": "Ừ, mình dậy hơi muộn mất. Bài tập mình mang theo rồi.",
        "dur": 5.74,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai16-canh1-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "よかった。忘れないうちに連絡メモを送っとくね。",
        "h": "よかった。<ruby>忘<rt>わす</rt></ruby>れないうちに<ruby>連絡<rt>れんらく</rt></ruby>メモを<ruby>送<rt>おく</rt></ruby>っとくね。",
        "vi": "May quá. Tranh thủ lúc chưa quên tớ gửi sẵn tin nhắn ghi chú cho nhé.",
        "dur": 4.94,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh1-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "いいね。袋は要らない。カードで払うね。",
        "h": "いいね。<ruby>袋<rt>ふくろ</rt></ruby>は<ruby>要<rt>い</rt></ruby>らない。カードで<ruby>払<rt>はら</rt></ruby>うね。",
        "vi": "Hay đấy. Không cần túi. Mình trả bằng thẻ nhé.",
        "dur": 5.76,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh1-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "温めますか、って店員さんが聞いてるよ。",
        "h": "<ruby>温<rt>あたた</rt></ruby>めますか、って<ruby>店員<rt>てんいん</rt></ruby>さんが<ruby>聞<rt>き</rt></ruby>いてるよ。",
        "vi": "Nhân viên hỏi “có hâm nóng không?” đấy.",
        "dur": 3.84,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh1-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "温めてください。箸もください。あ、ポイントもたくさんある！",
        "h": "<ruby>温<rt>あたた</rt></ruby>めてください。<ruby>箸<rt>はし</rt></ruby>もください。あ、ポイントもたくさんある！",
        "vi": "Hâm nóng giúp cháu ạ. Cho cháu đũa nữa ạ. À, điểm cũng nhiều rồi!",
        "dur": 7.3,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh1-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "ユイ、日本語が上手になったじゃん！毎日練習したばかりだからかな。",
        "h": "ユイ、<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>になったじゃん！<ruby>毎日<rt>まいにち</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>したばかりだからかな。",
        "vi": "Yui nói tiếng Nhật giỏi hẳn lên rồi đấy chứ! Chắc tại vừa luyện tập mỗi ngày xong nhỉ.",
        "dur": 6.36,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh1-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 0,
        "jp": "ありがとう。毎日練習してるからかな。",
        "h": "ありがとう。<ruby>毎日<rt>まいにち</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>してるからかな。",
        "vi": "Cảm ơn cậu. Chắc vì luyện tập mỗi ngày đấy nhỉ.",
        "dur": 4.87,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai16-canh1-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 0,
        "jp": "じゃあ、学校に急ごう。先生ももうすぐ着くところだよ。",
        "h": "じゃあ、<ruby>学校<rt>がっこう</rt></ruby>に<ruby>急<rt>いそ</rt></ruby>ごう。<ruby>先生<rt>せんせい</rt></ruby>ももうすぐ<ruby>着<rt>つ</rt></ruby>くところだよ。",
        "vi": "Vậy vội đến trường thôi. Thầy/cô cũng sắp sửa tới nơi rồi đấy.",
        "dur": 5.71,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh1-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "授業が終わった。午後は市役所に行かなきゃ。",
        "h": "<ruby>授業<rt>じゅぎょう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わった。<ruby>午後<rt>ごご</rt></ruby>は<ruby>市役所<rt>しやくしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>かなきゃ。",
        "vi": "Giờ học xong rồi. Chiều mình phải đến tòa thị chính.",
        "dur": 5.04,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "在留カードの更新だね。書類は持ってきた？",
        "h": "<ruby>在留<rt>ざいりゅう</rt></ruby>カードの<ruby>更新<rt>こうしん</rt></ruby>だね。<ruby>書類<rt>しょるい</rt></ruby>は<ruby>持<rt>も</rt></ruby>ってきた？",
        "vi": "Gia hạn thẻ cư trú nhỉ. Cậu mang giấy tờ chưa?",
        "dur": 4.7,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "うん。パスポートと写真も持ってきた。",
        "h": "うん。パスポートと<ruby>写真<rt>しゃしん</rt></ruby>も<ruby>持<rt>も</rt></ruby>ってきた。",
        "vi": "Ừ. Hộ chiếu với ảnh cũng mang rồi.",
        "dur": 4.46,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "駅まで電車で行こう。乗り換えは一回だよ。",
        "h": "<ruby>駅<rt>えき</rt></ruby>まで<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>行<rt>い</rt></ruby>こう。<ruby>乗り換<rt>のりか</rt></ruby>えは<ruby>一回<rt>いっかい</rt></ruby>だよ。",
        "vi": "Đến ga đi tàu nào. Chuyển tàu một lần đấy.",
        "dur": 4.68,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "授業が終わった間に確認漏れを見直したよ。定期券だけで乗れるね。",
        "h": "<ruby>授業<rt>じゅぎょう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わった<ruby>間<rt>あいだ</rt></ruby>に<ruby>確認漏<rt>かくにんも</rt></ruby>れを<ruby>見直<rt>みなお</rt></ruby>したよ。<ruby>定期券<rt>ていきけん</rt></ruby>だけで<ruby>乗<rt>の</rt></ruby>れるね。",
        "vi": "Tranh thủ lúc vừa xong tiết mình rà lại chỗ sót rồi. Đi bằng vé tháng thôi là được nhỉ.",
        "dur": 7.03,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh2-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "市役所は駅の隣だよ。番号を取ろう。",
        "h": "<ruby>市役所<rt>しやくしょ</rt></ruby>は<ruby>駅<rt>えき</rt></ruby>の<ruby>隣<rt>となり</rt></ruby>だよ。<ruby>番号<rt>ばんごう</rt></ruby>を<ruby>取<rt>と</rt></ruby>ろう。",
        "vi": "Tòa thị chính cạnh ga đấy. Lấy số thôi.",
        "dur": 4.49,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "すみません、更新の手続きをお願いします。",
        "h": "すみません、<ruby>更新<rt>こうしん</rt></ruby>の<ruby>手続<rt>てつづ</rt></ruby>きをお<ruby>願<rt>ねが</rt></ruby>いします。",
        "vi": "Xin lỗi, nhờ thủ tục gia hạn giúp cháu ạ.",
        "dur": 4.51,
        "emo": "shy",
        "audio": "assets/dialogue-audio/bai16-canh2-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "窓口の人が「書き方が分からなかったら聞いてね」って言ったよ。",
        "h": "<ruby>窓口<rt>まどぐち</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が「<ruby>書き方<rt>かきかた</rt></ruby>が<ruby>分<rt>わ</rt></ruby>からなかったら<ruby>聞<rt>き</rt></ruby>いてね」って<ruby>言<rt>い</rt></ruby>ったよ。",
        "vi": "Người ở quầy bảo “Không biết cách viết thì hỏi nhé” đấy.",
        "dur": 5.11,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 1,
        "jp": "ありがとうございます。新しいカードはいつ届きますか。",
        "h": "ありがとうございます。<ruby>新<rt>あたら</rt></ruby>しいカードはいつ<ruby>届<rt>とど</rt></ruby>きますか。",
        "vi": "Cảm ơn anh/chị ạ. Thẻ mới khi nào tới ạ?",
        "dur": 5.59,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 1,
        "jp": "二週間だって。郵便で届くみたい。",
        "h": "<ruby>二週間<rt>にしゅうかん</rt></ruby>だって。<ruby>郵便<rt>ゆうびん</rt></ruby>で<ruby>届<rt>とど</rt></ruby>くみたい。",
        "vi": "Hai tuần đấy. Hình như gửi qua bưu điện tới.",
        "dur": 4.22,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh2-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "夜はアルバイトだよ。今日はレジの仕事なの。",
        "h": "<ruby>夜<rt>よる</rt></ruby>はアルバイトだよ。<ruby>今日<rt>きょう</rt></ruby>はレジの<ruby>仕事<rt>しごと</rt></ruby>なの。",
        "vi": "Buổi tối mình làm thêm đấy. Hôm nay làm quầy thu ngân.",
        "dur": 5.11,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ミスしないように気をつけてね。給料日も近いね。",
        "h": "ミスしないように<ruby>気<rt>き</rt></ruby>をつけてね。<ruby>給料日<rt>きゅうりょうび</rt></ruby>も<ruby>近<rt>ちか</rt></ruby>いね。",
        "vi": "Cẩn thận đừng sai sót nhé. Ngày lương cũng gần rồi nhỉ.",
        "dur": 4.85,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん。給料が入ったら、家族に送金する予定。",
        "h": "うん。<ruby>給料<rt>きゅうりょう</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ったら、<ruby>家族<rt>かぞく</rt></ruby>に<ruby>送金<rt>そうきん</rt></ruby>する<ruby>予定<rt>よてい</rt></ruby>。",
        "vi": "Ừ. Lương vào rồi mình dự định gửi tiền cho gia đình.",
        "dur": 5.88,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "体調管理は自分しかできないから、無理しないでね。予定変更があったらすぐ連絡して。",
        "h": "<ruby>体調管理<rt>たいちょうかんり</rt></ruby>は<ruby>自分<rt>じぶん</rt></ruby>しかできないから、<ruby>無理<rt>むり</rt></ruby>しないでね。<ruby>予定変更<rt>よていへんこう</rt></ruby>があったらすぐ<ruby>連絡<rt>れんらく</rt></ruby>して。",
        "vi": "Chăm sóc sức khỏe chỉ mình tự lo được thôi nên đừng cố quá nhé. Có đổi lịch thì báo ngay nhé.",
        "dur": 7.56,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "うん。でも、家族の笑顔を思うと、仕事ができるんだ。",
        "h": "うん。でも、<ruby>家族<rt>かぞく</rt></ruby>の<ruby>笑顔<rt>えがお</rt></ruby>を<ruby>思<rt>おも</rt></ruby>うと、<ruby>仕事<rt>しごと</rt></ruby>ができるんだ。",
        "vi": "Ừ. Nhưng nghĩ đến nụ cười của gia đình là mình làm việc được.",
        "dur": 6.14,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "仕事の後は図書館で勉強しようか。試験が近いよ。",
        "h": "<ruby>仕事<rt>しごと</rt></ruby>の<ruby>後<rt>あと</rt></ruby>は<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しようか。<ruby>試験<rt>しけん</rt></ruby>が<ruby>近<rt>ちか</rt></ruby>いよ。",
        "vi": "Sau giờ làm học ở thư viện không? Kỳ thi gần rồi đấy.",
        "dur": 5.69,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "いいね。日本語がまだ難しいけど、毎日練習するよ。",
        "h": "いいね。<ruby>日本語<rt>にほんご</rt></ruby>がまだ<ruby>難しい<rt>むずかしい</rt></ruby>けど、<ruby>毎日<rt>まいにち</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>するよ。",
        "vi": "Hay nhỉ. Tiếng Nhật vẫn khó nhưng mình luyện mỗi ngày.",
        "dur": 6.5,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "分からないところは一緒に勉強しよう。相談してね。",
        "h": "<ruby>分<rt>わ</rt></ruby>からないところは<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>勉強<rt>べんきょう</rt></ruby>しよう。<ruby>相談<rt>そうだん</rt></ruby>してね。",
        "vi": "Chỗ không hiểu thì cùng học nhé. Cứ trao đổi nhé.",
        "dur": 5.33,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 2,
        "jp": "ありがとう。将来は日本語の仕事がしたいって、夢があるの。",
        "h": "ありがとう。<ruby>将来<rt>しょうらい</rt></ruby>は<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>がしたいって、<ruby>夢<rt>ゆめ</rt></ruby>があるの。",
        "vi": "Cảm ơn cậu. Mình có ước mơ muốn làm công việc tiếng Nhật trong tương lai.",
        "dur": 6.55,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh3-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 2,
        "jp": "ユイならできるよ。努力してるから。",
        "h": "ユイならできるよ。<ruby>努力<rt>どりょく</rt></ruby>してるから。",
        "vi": "Yui thì làm được đấy. Vì cậu đang nỗ lực mà.",
        "dur": 3.89,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh3-cau10-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "夜は公園を散歩しよう。桜がきれいだね。",
        "h": "<ruby>夜<rt>よる</rt></ruby>は<ruby>公園<rt>こうえん</rt></ruby>を<ruby>散歩<rt>さんぽ</rt></ruby>しよう。<ruby>桜<rt>さくら</rt></ruby>がきれいだね。",
        "vi": "Buổi tối đi dạo công viên thôi. Hoa anh đào đẹp nhỉ.",
        "dur": 5.45,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh4-cau01-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "天気予報では明日は晴れるって。桜も咲きそうだね。",
        "h": "<ruby>天気予報<rt>てんきよほう</rt></ruby>では<ruby>明日<rt>あした</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れるって。<ruby>桜<rt>さくら</rt></ruby>も<ruby>咲<rt>さ</rt></ruby>きそうだね。",
        "vi": "Dự báo mai trời nắng đấy. Hoa anh đào cũng sắp nở nhỉ.",
        "dur": 5.14,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh4-cau02-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "週末は旅行の計画を書こう。京都にまた行きたいな。",
        "h": "<ruby>週末<rt>しゅうまつ</rt></ruby>は<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>計画<rt>けいかく</rt></ruby>を<ruby>書<rt>か</rt></ruby>こう。<ruby>京都<rt>きょうと</rt></ruby>にまた<ruby>行<rt>い</rt></ruby>きたいな。",
        "vi": "Cuối tuần viết kế hoạch du lịch thôi. Mình muốn đến Kyoto nữa.",
        "dur": 6.19,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh4-cau03-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "賛成。でも、試験の後だね。優先順位が大切だよ。",
        "h": "<ruby>賛成<rt>さんせい</rt></ruby>。でも、<ruby>試験<rt>しけん</rt></ruby>の<ruby>後<rt>あと</rt></ruby>だね。<ruby>優先順位<rt>ゆうせんじゅんい</rt></ruby>が<ruby>大切<rt>たいせつ</rt></ruby>だよ。",
        "vi": "Đồng ý. Nhưng sau kỳ thi nhé. Thứ tự ưu tiên quan trọng đấy.",
        "dur": 6.84,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh4-cau04-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん、勉強も旅行も、両方楽しみたい。",
        "h": "うん、<ruby>勉強<rt>べんきょう</rt></ruby>も<ruby>旅行<rt>りょこう</rt></ruby>も、<ruby>両方<rt>りょうほう</rt></ruby><ruby>楽<rt>たの</rt></ruby>しみたい。",
        "vi": "Ừ, học với du lịch, mình muốn vui cả hai.",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh4-cau05-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "日本での生活はどう？心配なことはない？",
        "h": "<ruby>日本<rt>にっぽん</rt></ruby>での<ruby>生活<rt>せいかつ</rt></ruby>はどう？<ruby>心配<rt>しんぱい</rt></ruby>なことはない？",
        "vi": "Cuộc sống ở Nhật thế nào? Có gì lo không?",
        "dur": 4.61,
        "emo": "calm",
        "audio": "assets/dialogue-audio/bai16-canh4-cau06-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "前は不安だったけど、今は友達もいて楽しいよ。",
        "h": "<ruby>前<rt>まえ</rt></ruby>は<ruby>不安<rt>ふあん</rt></ruby>だったけど、<ruby>今<rt>いま</rt></ruby>は<ruby>友達<rt>ともだち</rt></ruby>もいて<ruby>楽しい<rt>たのしい</rt></ruby>よ。",
        "vi": "Trước đây mình lo nhưng giờ có bạn bè nên vui lắm.",
        "dur": 4.97,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh4-cau07-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "よかった。明日も一緒に勉強しようね。",
        "h": "よかった。<ruby>明日<rt>あした</rt></ruby>も<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>勉強<rt>べんきょう</rt></ruby>しようね。",
        "vi": "May quá. Mai cũng cùng học nhé.",
        "dur": 4.42,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh4-cau08-ren.mp3"
      },
      {
        "w": "y",
        "s": 3,
        "jp": "うん！日本語で夢の仕事がしたいな。",
        "h": "うん！<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>夢<rt>ゆめ</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>がしたいな。",
        "vi": "Ừ! Mình muốn làm công việc mơ ước bằng tiếng Nhật.",
        "dur": 4.61,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh4-cau09-yui.mp3"
      },
      {
        "w": "r",
        "s": 3,
        "jp": "じゃあ、明日も学校で勉強しよう。遅れないでね。",
        "h": "じゃあ、<ruby>明日<rt>あした</rt></ruby>も<ruby>学校<rt>がっこう</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しよう。<ruby>遅<rt>おく</rt></ruby>れないでね。",
        "vi": "Vậy mai cũng học ở trường nhé. Đừng muộn nhé.",
        "dur": 5.59,
        "emo": "happy",
        "audio": "assets/dialogue-audio/bai16-canh4-cau10-ren.mp3"
      }
    ]
  }
];
