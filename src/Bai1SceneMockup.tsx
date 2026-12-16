import { parseFuri } from "./furi";

type SceneId = "gate" | "classroom" | "cafeteria" | "library";
type Speaker = "yui" | "ren";

interface SceneCopy {
  id: SceneId;
  number: number;
  title: string;
  time: string;
  jp: string;
  vi: string;
  speaker: Speaker;
}

const SCENES: SceneCopy[] = [
  {
    id: "gate",
    number: 1,
    title: "Đến muộn và quên bài tập",
    time: "09:05",
    jp: "おはよう、レンくん。ごめん、遅《おく》れちゃった。",
    vi: "Chào buổi sáng Ren. Xin lỗi, mình đến muộn mất rồi.",
    speaker: "yui",
  },
  {
    id: "classroom",
    number: 2,
    title: "Mượn bút và hỏi bài không hiểu",
    time: "Buổi sáng",
    jp: "うん。ねえ、昨日《きのう》の授業《じゅぎょう》、分《わ》かった？",
    vi: "Ừ. Này, bài hôm qua cậu hiểu không?",
    speaker: "ren",
  },
  {
    id: "cafeteria",
    number: 3,
    title: "Giờ nghỉ rủ ăn trưa",
    time: "12:00",
    jp: "いいね。どこで食《た》べる？食堂《しょくどう》？",
    vi: "Hay đó. Ăn ở đâu? Căn tin à?",
    speaker: "yui",
  },
  {
    id: "library",
    number: 4,
    title: "Tan học hẹn ôn bài",
    time: "15:50",
    jp: "うん。ねえ、放課後《ほうかご》、図書館《としょかん》で一緒《いっしょ》に復習《ふくしゅう》しない？",
    vi: "Ừ. Này, sau giờ học ôn bài cùng nhau ở thư viện không?",
    speaker: "yui",
  },
];

function SubtitleText({ text }: { text: string }) {
  return (
    <span className="bai1-mockup-subtitle-jp jp">
      {parseFuri(text).map((segment, index) =>
        segment.reading ? (
          <ruby key={index}>{segment.base}<rt>{segment.reading}</rt></ruby>
        ) : (
          <span key={index}>{segment.base}</span>
        ),
      )}
    </span>
  );
}

function IllustrationCharacter({ speaker, x, y, talking = false, scale = 1 }: { speaker: Speaker; x: number; y: number; talking?: boolean; scale?: number }) {
  const isYui = speaker === "yui";
  return (
    <g transform={`translate(${x} ${y})`} aria-label={isYui ? "Yui, nhân vật toàn thân" : "Ren, nhân vật toàn thân"}>
      <ellipse cx="0" cy="267" rx="61" ry="13" fill="#40545d" opacity="0.24" />
      <g transform={`${isYui ? "" : "scale(-1 1)"} scale(${scale})`}>
        <path d="M-22 189L-31 252Q-29 260-17 260L-2 258 3 195Z" fill="#32475e" />
        <path d="M8 193L7 256Q10 263 23 260L38 257 28 190Z" fill={isYui ? "#f0c9b0" : "#34485c"} />
        <path d="M-39 254Q-25 249-4 256L-7 266H-53Q-57 260-39 254Z" fill="#253341" />
        <path d="M9 255Q27 248 43 254L50 265H5Q1 260 9 255Z" fill="#253341" />

        {isYui ? (
          <>
            <path d="M-55 120Q-37 108-19 112L19 112Q44 108 57 125L44 203Q21 218-4 216-31 217-55 201Z" fill="#f7f0dc" stroke="#d2b58e" strokeWidth="3" />
            <path d="M-50 151Q-31 143-12 150L-22 205Q-39 215-54 201Z" fill="#d99770" />
            <path d="M0 150Q30 143 53 151L44 202Q23 216 2 210Z" fill="#d99770" />
            <path d="M-28 112Q-8 101 18 111L49 153Q20 171-8 157-35 166-52 145Z" fill="#2d526e" stroke="#1e394f" strokeWidth="3" />
            <path d="M-13 115L0 136 14 114" fill="none" stroke="#f7f0dc" strokeWidth="4" />
            <circle cx="-2" cy="142" r="4" fill="#e8930c" />
            <path d="M-28 157L-58 178Q-63 188-55 191L-21 177" fill="#f7f0dc" stroke="#d2b58e" strokeWidth="3" />
            <path d="M27 155L59 174Q65 182 57 188L22 175" fill="#f7f0dc" stroke="#d2b58e" strokeWidth="3" />
          </>
        ) : (
          <>
            <path d="M-55 119Q-35 108-12 111L25 111Q45 107 58 123L44 205Q21 216-3 215-32 217-55 202Z" fill="#bd7249" stroke="#814d3b" strokeWidth="3" />
            <path d="M-37 124L-12 151 17 122" fill="#f7f0dc" stroke="#d2b58e" strokeWidth="3" />
            <path d="M-2 150L-1 203" stroke="#814d3b" strokeWidth="3" />
            <circle cx="-2" cy="157" r="4" fill="#e8c27c" />
            <circle cx="-2" cy="180" r="4" fill="#e8c27c" />
            <path d="M-30 155L-62 176Q-68 184-60 190L-22 176" fill="#bd7249" stroke="#814d3b" strokeWidth="3" />
            <path d="M30 153L61 174Q67 182 58 188L23 174" fill="#bd7249" stroke="#814d3b" strokeWidth="3" />
          </>
        )}

        <path d="M-27 108Q-32 94-27 80L26 80Q31 95 25 111Z" fill="#f2b18d" />
        <ellipse cx="0" cy="58" rx="42" ry="49" fill="#ffd1ad" stroke="#d38b6c" strokeWidth="2" />
        <path d="M-44 55Q-55 23-34-4 2-33 40-2 57 15 43 64L26 45Q20 28 12 18-10 41-43 55Z" fill={isYui ? "#392722" : "#25252b"} />
        <path d="M-39 43Q-22 39-8 18 8 31 28 36L21 58Q0 50-17 42-27 54-42 59Z" fill={isYui ? "#392722" : "#25252b"} />
        <ellipse cx="17" cy="61" rx="6" ry="9" fill="#2e2524" />
        <ellipse cx="-17" cy="57" rx="5" ry="8" fill="#2e2524" opacity="0.84" />
        <circle cx="19" cy="58" r="2" fill="#fff" />
        <path d="M31 76Q39 75 43 69" fill="none" stroke="#c8775b" strokeWidth="2" strokeLinecap="round" />
        <path d={talking ? "M18 84Q29 94 40 84Q32 103 20 91Z" : "M18 86Q28 91 38 85"} fill={talking ? "#aa4f52" : "none"} stroke="#a55b51" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="-31" cy="75" r="7" fill="#ef9d8a" opacity="0.45" />
        <circle cx="30" cy="78" r="7" fill="#ef9d8a" opacity="0.35" />
        {isYui ? <path d="M-41 27Q-56 65-50 108" fill="none" stroke="#392722" strokeWidth="13" strokeLinecap="round" /> : <path d="M38 18Q52 47 45 98" fill="none" stroke="#25252b" strokeWidth="11" strokeLinecap="round" />}
      </g>
    </g>
  );
}

function Tree({ x, y, scale = 1, sunset = false }: { x: number; y: number; scale?: number; sunset?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <path d="M-18 188Q-4 111 2 42M3 113Q-48 86-67 45M4 91Q49 72 67 28M-1 65Q-23 27-34 0M17 62Q39 28 45 2" fill="none" stroke="#705044" strokeWidth="15" strokeLinecap="round" />
      <g fill={sunset ? "#e79a78" : "#e69f9f"} stroke={sunset ? "#b76d68" : "#c87883"} strokeWidth="2">
        <circle cx="-65" cy="39" r="31" /><circle cx="-20" cy="16" r="34" /><circle cx="23" cy="30" r="36" /><circle cx="58" cy="5" r="31" /><circle cx="85" cy="46" r="26" /><circle cx="-8" cy="61" r="40" />
      </g>
      <g fill="#f6d2a4" opacity="0.9"><circle cx="-50" cy="30" r="4" /><circle cx="-3" cy="3" r="4" /><circle cx="33" cy="20" r="4" /><circle cx="66" cy="43" r="4" /></g>
    </g>
  );
}

function StudentSilhouette({ x, y, color = "#6b8790", scale = 1, facing = 1 }: { x: number; y: number; color?: string; scale?: number; facing?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`} opacity="0.8" aria-hidden="true">
      <ellipse cx="0" cy="68" rx="17" ry="5" fill="#45555b" opacity="0.25" />
      <circle cx="0" cy="14" r="10" fill="#e8aa87" />
      <path d="M-13 13Q-8-5 8 1 15 8 10 20L-10 22Z" fill="#31383e" />
      <path d="M-16 29Q0 21 17 30L14 58H-14Z" fill={color} />
      <path d="M-10 57L-14 69M9 57L14 69" stroke="#354752" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function GateScene() {
  return (
    <svg viewBox="0 0 1280 720" role="img" aria-label="Cảnh 1: Yui và Ren trước cổng trường lúc 9 giờ 05 sáng" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="gate-sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#8fc9dc" /><stop offset="0.7" stopColor="#d8eced" /><stop offset="1" stopColor="#f3e0c0" /></linearGradient>
        <linearGradient id="gate-building" x1="0" x2="1"><stop stopColor="#eee1c7" /><stop offset="1" stopColor="#d8b895" /></linearGradient>
        <linearGradient id="gate-road" x1="0" x2="1"><stop stopColor="#6b7780" /><stop offset="1" stopColor="#475761" /></linearGradient>
        <filter id="gate-soft"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <rect width="1280" height="720" fill="url(#gate-sky)" />
      <circle cx="1000" cy="120" r="64" fill="#fff5cf" opacity="0.72" filter="url(#gate-soft)" />
      <path d="M0 180Q110 125 230 180T460 176" fill="none" stroke="#fff" strokeWidth="24" opacity="0.32" strokeLinecap="round" />
      <path d="M550 210L1280 180V520H550Z" fill="url(#gate-building)" stroke="#af8569" strokeWidth="6" />
      <path d="M550 210L800 116 1280 180" fill="#9b6b59" stroke="#76504a" strokeWidth="8" />
      <path d="M760 178L880 132 996 169V219H760Z" fill="#f7efd9" stroke="#ba8a6b" strokeWidth="4" />
      <text x="878" y="176" textAnchor="middle" fontSize="31" fontWeight="800" fill="#123a5c" fontFamily="Noto Sans JP, sans-serif">学校</text>
      <text x="878" y="202" textAnchor="middle" fontSize="13" fill="#0e7c7b" fontFamily="Noto Sans JP, sans-serif">がっこう</text>
      <g fill="#91b8bd" stroke="#73939d" strokeWidth="5"><rect x="1060" y="238" width="110" height="125" rx="5" /><rect x="1188" y="230" width="75" height="125" rx="5" /></g>
      <g stroke="#f8efd4" strokeWidth="7"><path d="M1115 238V363M1060 300H1170" /><path d="M1226 230V355M1188 293H1263" /></g>
      <rect x="1035" y="388" width="178" height="92" rx="7" fill="#315b68" stroke="#254753" strokeWidth="5" />
      <text x="1124" y="429" textAnchor="middle" fontSize="20" fill="#e8f0cf" fontFamily="Noto Sans JP, sans-serif">今日の授業</text>
      <text x="1124" y="458" textAnchor="middle" fontSize="14" fill="#f4d788" fontFamily="Noto Sans JP, sans-serif">09:05</text>
      <circle cx="1198" cy="236" r="30" fill="#fff6d7" stroke="#76504a" strokeWidth="5" /><path d="M1198 218V238L1212 248" fill="none" stroke="#76504a" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 475H1280V720H0Z" fill="url(#gate-road)" />
      <path d="M0 474H1280V534H0Z" fill="#d8c7ae" />
      <path d="M0 535H1280" stroke="#fff3d4" strokeWidth="7" strokeDasharray="36 27" opacity="0.8" />
      <path d="M0 571L1280 559" stroke="#c3b198" strokeWidth="3" opacity="0.8" />
      <path d="M0 635L1280 606" stroke="#9b8e81" strokeWidth="3" opacity="0.55" />
      <path d="M390 421V516M390 421H533V516" fill="none" stroke="#2c5461" strokeWidth="10" />
      <path d="M377 420H549" stroke="#2c5461" strokeWidth="11" strokeLinecap="round" />
      <rect x="429" y="385" width="66" height="45" rx="5" fill="#f4e8bf" stroke="#2c5461" strokeWidth="5" />
      <text x="462" y="414" textAnchor="middle" fontSize="15" fontWeight="800" fill="#123a5c" fontFamily="Noto Sans JP, sans-serif">バス停</text>
      <path d="M508 440L526 415" stroke="#2c5461" strokeWidth="5" />
      <Tree x={140} y={287} scale={1.2} />
      <path d="M103 483Q150 454 195 484" fill="none" stroke="#6f954f" strokeWidth="15" strokeLinecap="round" opacity="0.75" />
      <StudentSilhouette x={250} y={395} scale={1.1} color="#cc816e" facing={1} />
      <StudentSilhouette x={315} y={410} scale={0.9} color="#7298a1" facing={-1} />
      <StudentSilhouette x={690} y={420} scale={0.85} color="#b87867" facing={1} />
      <IllustrationCharacter speaker="yui" x={455} y={365} talking scale={0.87} />
      <IllustrationCharacter speaker="ren" x={670} y={369} scale={0.87} />
    </svg>
  );
}

function ClassroomScene() {
  return (
    <svg viewBox="0 0 1280 720" role="img" aria-label="Cảnh 2: Yui và Ren trong lớp học buổi sáng" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="classroom-wall" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#f4e3c0" /><stop offset="1" stopColor="#dfc49e" /></linearGradient>
        <linearGradient id="classroom-floor" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#b98562" /><stop offset="1" stopColor="#79534b" /></linearGradient>
        <linearGradient id="sunbeam" x1="0" x2="1"><stop stopColor="#fff7c5" stopOpacity="0.75" /><stop offset="1" stopColor="#fff7c5" stopOpacity="0" /></linearGradient>
        <pattern id="floor-lines" width="150" height="80" patternUnits="userSpaceOnUse"><path d="M0 5H150M0 45H150" stroke="#67494a" strokeWidth="3" opacity="0.25" /></pattern>
      </defs>
      <rect width="1280" height="720" fill="url(#classroom-wall)" />
      <rect y="472" width="1280" height="248" fill="url(#classroom-floor)" />
      <rect y="472" width="1280" height="248" fill="url(#floor-lines)" opacity="0.8" />
      <rect x="78" y="78" width="510" height="260" rx="8" fill="#2e5c58" stroke="#9d704e" strokeWidth="16" />
      <path d="M102 115Q240 91 386 115T555 115" fill="none" stroke="#dce6bd" strokeWidth="7" opacity="0.72" />
      <text x="116" y="185" fontSize="30" fill="#eef4d5" fontFamily="Noto Sans JP, sans-serif">昨日の漢字</text>
      <text x="116" y="243" fontSize="37" fill="#f4d788" fontFamily="Noto Sans JP, sans-serif">提出　締め切り</text>
      <text x="116" y="291" fontSize="20" fill="#e8f1d2" fontFamily="Noto Sans JP, sans-serif">今日も ゆっくり 勉強しましょう</text>
      <g transform="translate(1030 90)"><rect width="128" height="128" rx="5" fill="#fff7d8" stroke="#876151" strokeWidth="9" /><path d="M64 8V120M8 64H120" stroke="#c7a77e" strokeWidth="5" /><circle cx="64" cy="64" r="34" fill="none" stroke="#715348" strokeWidth="5" /><path d="M64 64V41M64 64L86 74" stroke="#715348" strokeWidth="5" strokeLinecap="round" /><text x="64" y="151" textAnchor="middle" fontSize="19" fill="#513f3d" fontFamily="Noto Sans JP, sans-serif">09:20</text></g>
      <rect x="701" y="66" width="412" height="300" rx="9" fill="#a9d6dc" stroke="#fff8df" strokeWidth="17" />
      <path d="M906 66V366M701 214H1113" stroke="#fff8df" strokeWidth="12" />
      <path d="M712 92L1090 342" stroke="url(#sunbeam)" strokeWidth="70" opacity="0.68" />
      <path d="M1130 471L1280 388V690H930Z" fill="#f7dd9d" opacity="0.32" />
      <g opacity="0.8"><rect x="615" y="399" width="138" height="50" rx="7" fill="#a96f4f" /><path d="M631 448V515M738 448V515" stroke="#754b3e" strokeWidth="9" /><rect x="615" y="390" width="138" height="18" rx="5" fill="#d5a36c" /></g>
      <g opacity="0.75"><rect x="815" y="399" width="145" height="50" rx="7" fill="#a96f4f" /><path d="M832 448V515M944 448V515" stroke="#754b3e" strokeWidth="9" /><rect x="815" y="390" width="145" height="18" rx="5" fill="#d5a36c" /></g>
      <g opacity="0.68"><rect x="1000" y="399" width="142" height="50" rx="7" fill="#a96f4f" /><path d="M1017 448V515M1128 448V515" stroke="#754b3e" strokeWidth="9" /><rect x="1000" y="390" width="142" height="18" rx="5" fill="#d5a36c" /></g>
      <StudentSilhouette x={665} y={327} scale={1.15} color="#7298a1" facing={1} />
      <StudentSilhouette x={775} y={332} scale={1.05} color="#b87867" facing={-1} />
      <StudentSilhouette x={1168} y={332} scale={1.08} color="#6b8790" facing={1} />
      <IllustrationCharacter speaker="yui" x={492} y={363} scale={0.9} />
      <IllustrationCharacter speaker="ren" x={720} y={366} talking scale={0.9} />
    </svg>
  );
}

function CafeteriaScene() {
  return (
    <svg viewBox="0 0 1280 720" role="img" aria-label="Cảnh 3: giờ nghỉ trưa ở nhà ăn của trường" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="lunch-sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#75c4cf" /><stop offset="0.66" stopColor="#f2d49a" /><stop offset="1" stopColor="#ecb775" /></linearGradient>
        <linearGradient id="lunch-ground" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#c39167" /><stop offset="1" stopColor="#7b5b53" /></linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#lunch-sky)" />
      <circle cx="1004" cy="122" r="72" fill="#fff0b4" opacity="0.76" />
      <path d="M0 360Q210 295 420 356T810 350T1280 320V540H0Z" fill="#a6c395" opacity="0.8" />
      <path d="M0 406Q208 334 410 397T805 390T1280 356V541H0Z" fill="#6f9c86" opacity="0.85" />
      <path d="M0 501H1280V720H0Z" fill="url(#lunch-ground)" />
      <path d="M0 506L1280 482" stroke="#ead2a4" strokeWidth="14" opacity="0.8" />
      <path d="M0 590L1280 558" stroke="#5f4b4b" strokeWidth="5" opacity="0.45" />
      <path d="M0 650L1280 610" stroke="#5f4b4b" strokeWidth="5" opacity="0.3" />
      <path d="M89 196Q110 154 142 197L132 320H98Z" fill="#b77b60" stroke="#784e49" strokeWidth="6" />
      <path d="M67 200Q117 120 167 200" fill="#e9d8ae" stroke="#784e49" strokeWidth="7" />
      <text x="117" y="233" textAnchor="middle" fontSize="24" fontWeight="800" fill="#123a5c" fontFamily="Noto Sans JP, sans-serif">食堂</text>
      <path d="M68 302H166" stroke="#784e49" strokeWidth="11" strokeLinecap="round" />
      <g transform="translate(1045 85)"><circle cx="55" cy="55" r="46" fill="#fff5d2" stroke="#855b4b" strokeWidth="7" /><path d="M55 55V25M55 55L79 68" stroke="#855b4b" strokeWidth="6" strokeLinecap="round" /><text x="55" y="126" textAnchor="middle" fontSize="20" fill="#633f3d" fontFamily="Noto Sans JP, sans-serif">12:00</text></g>
      <g transform="translate(218 396)"><ellipse cx="0" cy="22" rx="102" ry="29" fill="#d8a66d" /><path d="M-68 41L-55 130M66 41L53 130" stroke="#6e4c46" strokeWidth="12" /><rect x="-50" y="1" width="31" height="22" rx="4" fill="#f0e4b7" /><rect x="5" y="-3" width="34" height="27" rx="4" fill="#8bb6a2" /><text x="0" y="-23" textAnchor="middle" fontSize="15" fill="#fff5d1" fontFamily="Noto Sans JP, sans-serif">お弁当</text></g>
      <g transform="translate(872 383)"><ellipse cx="0" cy="22" rx="137" ry="37" fill="#d8a66d" /><path d="M-92 43L-78 159M91 43L76 159" stroke="#6e4c46" strokeWidth="13" /><rect x="-73" y="-3" width="37" height="25" rx="5" fill="#f0e4b7" /><rect x="-14" y="-9" width="42" height="31" rx="5" fill="#8bb6a2" /><rect x="51" y="-2" width="32" height="24" rx="5" fill="#e89060" /></g>
      <StudentSilhouette x={720} y={315} scale={1.12} color="#c9786c" facing={1} />
      <StudentSilhouette x={820} y={329} scale={1.1} color="#668f9a" facing={-1} />
      <StudentSilhouette x={964} y={321} scale={0.95} color="#d5a66c" facing={1} />
      <StudentSilhouette x={1064} y={336} scale={0.92} color="#6e9a8f" facing={-1} />
      <IllustrationCharacter speaker="yui" x={480} y={365} talking scale={0.9} />
      <IllustrationCharacter speaker="ren" x={672} y={371} scale={0.9} />
    </svg>
  );
}

function LibraryScene() {
  return (
    <svg viewBox="0 0 1280 720" role="img" aria-label="Cảnh 4: Yui và Ren hẹn ôn bài lúc tan học, trời hoàng hôn" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="library-sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#7a769e" /><stop offset="0.47" stopColor="#df9378" /><stop offset="1" stopColor="#f0c080" /></linearGradient>
        <linearGradient id="library-building" x1="0" x2="1"><stop stopColor="#dfc29a" /><stop offset="1" stopColor="#a87962" /></linearGradient>
        <linearGradient id="library-ground" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#8a6461" /><stop offset="1" stopColor="#4f4a56" /></linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#library-sky)" />
      <circle cx="960" cy="188" r="105" fill="#ffd994" opacity="0.68" />
      <path d="M0 390Q180 342 347 392T700 391T1010 371T1280 392V503H0Z" fill="#454e6f" opacity="0.75" />
      <path d="M0 502H1280V720H0Z" fill="url(#library-ground)" />
      <path d="M0 548Q330 503 654 543T1280 528" fill="none" stroke="#d5ac83" strokeWidth="7" opacity="0.6" />
      <path d="M0 636Q310 590 650 628T1280 610" fill="none" stroke="#303b4a" strokeWidth="5" opacity="0.6" />
      <path d="M530 180L1130 180V513H530Z" fill="url(#library-building)" stroke="#805968" strokeWidth="7" />
      <path d="M493 180L824 88 1167 180" fill="#765767" stroke="#5b465c" strokeWidth="8" />
      <rect x="690" y="237" width="310" height="106" rx="8" fill="#f4e9c5" stroke="#8a5d61" strokeWidth="7" />
      <text x="845" y="295" textAnchor="middle" fontSize="47" fontWeight="800" fill="#123a5c" fontFamily="Noto Sans JP, sans-serif">図書館</text>
      <text x="845" y="323" textAnchor="middle" fontSize="17" fill="#0e7c7b" fontFamily="Noto Sans JP, sans-serif">としょかん</text>
      <g fill="#5b7890" stroke="#f0dfb1" strokeWidth="6"><rect x="574" y="366" width="126" height="90" rx="5" /><rect x="744" y="366" width="126" height="90" rx="5" /><rect x="914" y="366" width="126" height="90" rx="5" /></g>
      <g transform="translate(1075 92)"><circle cx="48" cy="48" r="39" fill="#fff2cd" stroke="#704f54" strokeWidth="6" /><path d="M48 48V25M48 48L71 60" stroke="#704f54" strokeWidth="5" strokeLinecap="round" /><text x="48" y="111" textAnchor="middle" fontSize="19" fill="#f6e5bd" fontFamily="Noto Sans JP, sans-serif">15:50</text></g>
      <Tree x={122} y={301} scale={1.04} sunset />
      <path d="M213 448H379" stroke="#35414d" strokeWidth="9" strokeLinecap="round" />
      <g stroke="#35414d" strokeWidth="6" fill="none"><circle cx="238" cy="470" r="26" /><circle cx="313" cy="470" r="26" /><path d="M238 470L271 423 313 470 286 470 271 423M271 423L300 420" /><circle cx="338" cy="470" r="26" /><path d="M338 470L371 423 413 470 386 470 371 423M371 423L400 420" /></g>
      <path d="M990 502H1180" stroke="#302f3e" strokeWidth="10" strokeLinecap="round" />
      <StudentSilhouette x={1028} y={414} scale={0.88} color="#d28872" facing={1} />
      <StudentSilhouette x={1105} y={422} scale={0.82} color="#7496a0" facing={-1} />
      <IllustrationCharacter speaker="yui" x={505} y={371} talking scale={0.88} />
      <IllustrationCharacter speaker="ren" x={713} y={376} scale={0.88} />
    </svg>
  );
}

function SceneArtwork({ scene }: { scene: SceneCopy }) {
  if (scene.id === "gate") return <GateScene />;
  if (scene.id === "classroom") return <ClassroomScene />;
  if (scene.id === "cafeteria") return <CafeteriaScene />;
  return <LibraryScene />;
}

function FilmFrame({ scene }: { scene: SceneCopy }) {
  return (
    <article className="bai1-film-frame" aria-label={`Khung hình mẫu cảnh ${scene.number}: ${scene.title}`}>
      <SceneArtwork scene={scene} />
      <div className={`bai1-film-subtitle bai1-film-subtitle--${scene.speaker}`}>
        <div className="bai1-film-subtitle-meta"><span>{scene.speaker === "yui" ? "Yui" : "Ren"}</span><small>CẢNH {scene.number} · {scene.time}</small></div>
        <SubtitleText text={scene.jp} />
        <span className="bai1-film-subtitle-vi">{scene.vi}</span>
      </div>
    </article>
  );
}

export function Bai1SceneMockup() {
  return (
    <section className="bai1-mockup-page" aria-label="Mẫu thiết kế hình ảnh 2D Bài 1">
      <header className="bai1-mockup-heading">
        <p className="bai1-mockup-kicker">MẪU HÌNH ẢNH 2D · BÀI 1</p>
        <h2>Bốn khung hình phim · Trường học</h2>
        <p>Khung tĩnh để duyệt bối cảnh, nhân vật và ánh sáng trước khi làm trình phát.</p>
      </header>
      <div className="bai1-film-gallery">
        {SCENES.map((scene) => <FilmFrame key={scene.id} scene={scene} />)}
      </div>
    </section>
  );
}
