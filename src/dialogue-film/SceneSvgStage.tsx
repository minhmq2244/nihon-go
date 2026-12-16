import React, { useMemo } from "react";
import { EMO_REACT, PROP_SVGS, type FilmPropTuple, type FilmScene } from "./lessons-data";

const TIME_PAL: Record<
  string,
  { sky: [string, string]; ground: string; path: string; sun: string; wall: string }
> = {
  morning: { sky: ["#8fd8f7", "#fff3d6"], ground: "#f2d5a0", path: "#e8c48d", sun: "#ffd94d", wall: "#fdf6e9" },
  day: { sky: ["#aee3f7", "#e3f6fd"], ground: "#bfe3b8", path: "#f2d5a0", sun: "#ffd94d", wall: "#eefaf3" },
  evening: { sky: ["#ffd9a0", "#ffb37e"], ground: "#e0aa7e", path: "#ecc39a", sun: "#ff8c42", wall: "#fff8e6" },
  sunset: { sky: ["#ffd9a0", "#ff9d76"], ground: "#e0aa7e", path: "#ecc39a", sun: "#ff8c42", wall: "#fdeeda" },
  night: { sky: ["#2b4a73", "#5c7ba6"], ground: "#8a97a5", path: "#aeb9c4", sun: "#fff3c4", wall: "#fdf6e9" },
  rain: { sky: ["#9db8cc", "#dbe8f1"], ground: "#a8b8a0", path: "#c9d4c2", sun: "#cfd8e0", wall: "#eef3f7" },
  snow: { sky: ["#cfe8f7", "#ffffff"], ground: "#ffffff", path: "#e8f3fa", sun: "#ffd94d", wall: "#f4fafe" },
};

const INDOOR_SETTINGS = new Set([
  "shelves",
  "counter",
  "train",
  "homeIn",
  "restaurant",
  "restaurantIn",
  "shopIn",
  "hospitalIn",
  "pharmacy",
  "officeIn",
  "bankIn",
  "cafe",
  "onsen",
  "post",
]);

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function miniPeople(kind: "sit" | "walk"): string {
  if (kind === "sit") {
    return (
      '<g transform="translate(120,352) scale(.95)"><g class="seated-bob"><use href="#dlgMiniGirl"/></g></g>' +
      '<rect x="76" y="416" width="146" height="15" rx="7" fill="#c98d54"/><rect x="86" y="431" width="126" height="46" rx="6" fill="#a9743f"/>' +
      '<g transform="translate(724,352) scale(.95)"><g class="seated-bob b2"><use href="#dlgMiniBoy"/></g></g>' +
      '<rect x="680" y="416" width="146" height="15" rx="7" fill="#c98d54"/><rect x="690" y="431" width="126" height="46" rx="6" fill="#a9743f"/>'
    );
  }
  return (
    '<g transform="translate(42,374) scale(.92)"><g class="seated-bob"><use href="#dlgMiniGirl"/></g></g>' +
    '<g transform="translate(806,374) scale(.92)"><g class="seated-bob b2"><use href="#dlgMiniBoy"/></g></g>' +
    '<g class="walker"><g transform="translate(0,366) scale(.88)"><g class="mini-bob"><use href="#dlgMiniGirl"/></g></g></g>' +
    '<g class="walker-back"><g transform="translate(0,392) scale(.76)"><g class="mini-bob b2"><use href="#dlgMiniBoy"/></g></g></g>'
  );
}

function shelfUnit(x: number, y: number, w: number): string {
  const cols = ["#ef6f8f", "#3d8bc2", "#f2a93b", "#0e7c7b", "#9b7ed9", "#7ed491"];
  let s = `<rect x="${x}" y="${y}" width="${w}" height="196" rx="9" fill="#ffffff" stroke="#d9e2ea" stroke-width="4"/>`;
  for (let r = 0; r < 3; r++) {
    const yy = y + 18 + r * 62;
    for (let c = 0; c < Math.floor(w / 34); c++) {
      s += `<rect x="${x + 10 + c * 34}" y="${yy}" width="25" height="38" rx="5" fill="${cols[(r * 3 + c) % 6]}"/>`;
    }
    s += `<rect x="${x}" y="${yy + 42}" width="${w}" height="8" fill="#c9d8e4"/>`;
  }
  return s;
}

function buildGenSceneSvg(sc: FilmScene): string {
  const p = TIME_PAL[sc.time ?? "day"] ?? TIME_PAL.day;
  const st = sc.setting ?? "street";
  const indoor = INDOOR_SETTINGS.has(st);
  let s = '<svg class="scene" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
  s += `<defs><linearGradient id="dlgGsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${indoor ? p.wall : p.sky[0]}"/><stop offset="1" stop-color="${indoor ? "#f6e3c8" : p.sky[1]}"/></linearGradient></defs>`;
  s += '<rect width="900" height="560" fill="url(#dlgGsky)"/>';

  if (!indoor) {
    s += `<circle cx="792" cy="84" r="34" fill="${p.sun}"/>`;
    s += '<g class="amb-cloud" fill="#ffffff" opacity=".92"><ellipse cx="128" cy="78" rx="56" ry="19"/><ellipse cx="164" cy="66" rx="38" ry="16"/></g>';
    s += '<g class="amb-cloud c2" fill="#ffffff" opacity=".88"><ellipse cx="620" cy="58" rx="48" ry="16"/><ellipse cx="650" cy="48" rx="31" ry="14"/></g>';
    if (sc.time === "rain") {
      s += '<g stroke="#7fb3d8" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M120 150 l-12 34 M220 130 l-12 34 M700 140 l-12 34 M800 170 l-12 34 M420 120 l-12 34"/></g>';
    }
    if (sc.time === "snow") {
      s += '<g fill="#ffffff"><circle cx="130" cy="150" r="6"/><circle cx="250" cy="110" r="5"/><circle cx="690" cy="130" r="6"/><circle cx="810" cy="180" r="5"/><circle cx="450" cy="100" r="5"/><circle cx="560" cy="170" r="4"/></g>';
    }
    if (sc.time === "night") {
      s += '<g fill="#fff3c4"><circle cx="150" cy="70" r="3.5"/><circle cx="330" cy="46" r="3"/><circle cx="520" cy="80" r="3.5"/><circle cx="700" cy="44" r="3"/></g>';
    }
  } else {
    s += `<rect x="316" y="52" width="268" height="196" rx="16" fill="${p.sky[0]}" stroke="#c98d54" stroke-width="9"/>`;
    s += '<line x1="450" y1="52" x2="450" y2="248" stroke="#c98d54" stroke-width="6"/><line x1="316" y1="150" x2="584" y2="150" stroke="#c98d54" stroke-width="6"/>';
    s += `<circle cx="522" cy="102" r="26" fill="${p.sun}"/><ellipse cx="386" cy="108" rx="42" ry="15" fill="#ffffff" opacity=".95"/>`;
    s += '<path d="M316 248 Q386 196 450 226 T584 248Z" fill="#8fd0a0"/>';
    s += '<polygon class="light-sweep" points="330,252 570,252 720,520 190,520" fill="#fff3c4"/>';
  }

  if (!indoor && st !== "beach" && st !== "park" && st !== "shrine") {
    const roofMap: Record<string, string> = {
      konbini: "#0e7c7b",
      station: "#0e7c7b",
      hospital: "#3d8bc2",
      office: "#41506b",
      bank: "#123a5c",
      hotel: "#7a5a8c",
      shop: "#ef6f8f",
      dorm: "#b5654a",
      home: "#b5654a",
      street: "#7a9c6b",
    };
    const roof = roofMap[st] ?? "#b5654a";
    s += '<rect x="252" y="176" width="396" height="252" rx="10" fill="#fff8ec" stroke="#d9a066" stroke-width="5"/>';
    s += `<path d="M232 182 L450 118 L668 182Z" fill="${roof}"/>`;
    if (st === "konbini") {
      s += '<rect x="252" y="186" width="396" height="18" fill="#0e7c7b"/><rect x="252" y="204" width="396" height="10" fill="#f2782c"/>';
    }
    s += '<g fill="#aee3f7" stroke="#c98d54" stroke-width="3.5">';
    [292, 368, 486, 562].forEach((x) => {
      s += `<rect x="${x}" y="302" width="46" height="44" rx="6"/>`;
    });
    s += '</g><rect x="420" y="352" width="60" height="76" rx="7" fill="#8a5a33"/><rect x="429" y="360" width="42" height="30" rx="5" fill="#aee3f7"/>';
    if (st === "hospital") {
      s += '<path d="M272 240 h20 v12 h12 v20 h-12 v12 h-20 v-12 h-12 v-20 h12Z" fill="#ef6f8f"/>';
    }
    if (st === "station") {
      s += '<circle cx="282" cy="254" r="22" fill="#fffdf7" stroke="#123a5c" stroke-width="4.5"/><path d="M282 254 V242 M282 254 h9" stroke="#123a5c" stroke-width="4" stroke-linecap="round"/>';
    }
    if (st === "bank") {
      s += '<g fill="#dbeaf6"><rect x="282" y="292" width="16" height="136"/><rect x="602" y="292" width="16" height="136"/></g>';
    }
    if (st === "street") {
      s += '<g><path d="M150 428 V300" stroke="#4a5a6b" stroke-width="7" stroke-linecap="round"/><rect x="132" y="248" width="36" height="62" rx="10" fill="#333a47"/><circle cx="150" cy="264" r="8" fill="#e84a4a"/><circle cx="150" cy="284" r="8" fill="#ffd94d"/><circle cx="150" cy="304" r="8" fill="#7ed491"/></g>';
    }
  }

  if (st === "shrine") {
    s += '<path d="M250 210 q200 -34 400 0 l-12 34 q-188 -28 -376 0Z" fill="#c93a3a"/>';
    s += '<rect x="292" y="292" width="316" height="24" fill="#c93a3a"/>';
    s += '<rect x="330" y="232" width="34" height="206" fill="#c93a3a"/><rect x="536" y="232" width="34" height="206" fill="#c93a3a"/>';
    s += '<rect x="434" y="238" width="32" height="62" fill="#c93a3a"/>';
  }
  if (st === "beach") {
    s += '<rect y="300" width="900" height="140" fill="#5bb8dd"/><path d="M0 330 q60 -18 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" fill="none" stroke="#ffffff" stroke-width="6" opacity=".75"/>';
    s += '<path d="M96 440 a74 48 0 0 1 148 0Z" fill="#ef6f8f"/><path d="M170 398 V478" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/>';
  }
  if (st === "park" || st === "shrine" || st === "street" || st === "dorm") {
    s += '<g class="tree-sway"><path d="M104 446 Q112 366 100 312" stroke="#7c4c2a" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="66" cy="302" r="42" fill="#8fd0a0"/><circle cx="118" cy="272" r="50" fill="#a8dcb0"/><circle cx="168" cy="306" r="37" fill="#c4ecc8"/></g>';
    s += '<g class="tree-sway t2"><path d="M798 446 Q790 366 802 314" stroke="#7c4c2a" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="840" cy="304" r="40" fill="#8fd0a0"/><circle cx="788" cy="276" r="48" fill="#a8dcb0"/><circle cx="738" cy="308" r="36" fill="#c4ecc8"/></g>';
    if (st === "park") {
      s += '<rect x="356" y="414" width="188" height="16" rx="7" fill="#b07a45"/><rect x="372" y="430" width="14" height="34" fill="#8a5a33"/><rect x="514" y="430" width="14" height="34" fill="#8a5a33"/><rect x="356" y="382" width="188" height="13" rx="6" fill="#c98d54"/>';
    }
  }
  if (indoor) {
    if (st === "shelves" || st === "shopIn" || st === "pharmacy") {
      s += shelfUnit(56, 238, 238) + shelfUnit(606, 238, 238);
      if (st === "pharmacy") {
        s += '<path d="M438 330 h24 v14 h14 v24 h-14 v14 h-24 v-14 h-14 v-24 h14Z" fill="#2e9e6b"/>';
      }
    }
    if (st === "counter" || st === "post" || st === "officeIn" || st === "bankIn" || st === "hospitalIn") {
      s += '<rect x="236" y="392" width="428" height="76" rx="12" fill="#0e7c7b"/><rect x="222" y="378" width="456" height="20" rx="9" fill="#c98d54"/>';
      s += '<rect x="300" y="330" width="74" height="52" rx="8" fill="#41506b"/><rect x="308" y="338" width="58" height="30" rx="4" fill="#bfe6e3"/>';
      s += '<rect x="528" y="344" width="92" height="38" rx="7" fill="#ffffff" stroke="#d9e2ea" stroke-width="3.5"/><path d="M540 356 h68 M540 368 h48" stroke="#b9c9d6" stroke-width="4" stroke-linecap="round"/>';
      if (st === "post") {
        s += '<rect x="640" y="322" width="86" height="62" rx="8" fill="#d9a066"/><path d="M640 344 h86" stroke="#b07a45" stroke-width="5"/>';
      }
      if (st === "hospitalIn") {
        s += '<path d="M438 330 h24 v14 h14 v24 h-14 v14 h-24 v-14 h-14 v-24 h14Z" fill="#ef6f8f"/>';
      }
    }
    if (st === "restaurant" || st === "restaurantIn" || st === "cafe") {
      s += '<rect x="330" y="404" width="240" height="17" rx="8" fill="#c98d54"/><rect x="352" y="421" width="15" height="52" rx="5" fill="#a9743f"/><rect x="533" y="421" width="15" height="52" rx="5" fill="#a9743f"/>';
      s += '<ellipse cx="408" cy="398" rx="34" ry="11" fill="#ffffff"/><ellipse cx="492" cy="398" rx="34" ry="11" fill="#ffffff"/>';
      s += '<g fill="none" stroke="#9db4c6" stroke-width="4.5" stroke-linecap="round"><path class="steam" d="M398 386 q-6 -10 0 -19"/><path class="steam s2" d="M486 386 q-6 -10 0 -19"/></g>';
    }
    if (st === "homeIn") {
      s += '<rect x="96" y="376" width="220" height="66" rx="20" fill="#7fb3d8"/><rect x="84" y="344" width="244" height="52" rx="20" fill="#a8cde8"/><rect x="120" y="356" width="52" height="36" rx="10" fill="#fbd0dd"/>';
      s += '<rect x="618" y="330" width="168" height="104" rx="10" fill="#b07a45"/><rect x="630" y="342" width="144" height="80" rx="6" fill="#8a5a33"/>';
      [0, 1, 2, 3].forEach((i) => {
        s += `<rect x="${640 + i * 34}" y="356" width="24" height="52" rx="4" fill="${["#ef6f8f", "#3d8bc2", "#f2a93b", "#0e7c7b"][i]}"/>`;
      });
    }
    if (st === "train") {
      s += '<rect x="120" y="300" width="660" height="150" rx="26" fill="#3d8bc2"/><rect x="120" y="386" width="660" height="20" fill="#ffd94d"/>';
      [160, 300, 560, 680].forEach((x) => {
        s += `<rect x="${x}" y="322" width="92" height="56" rx="10" fill="#dff5fd"/>`;
      });
      s += '<rect x="420" y="318" width="60" height="132" rx="8" fill="#2273ab"/><rect x="430" y="328" width="40" height="52" rx="6" fill="#dff5fd"/>';
    }
    if (st === "onsen") {
      s += '<ellipse cx="450" cy="452" rx="330" ry="72" fill="#8fd8f7"/><ellipse cx="450" cy="440" rx="300" ry="58" fill="#aee3f7"/>';
      s += '<g fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".85"><path d="M250 440 q30 -14 60 0 q30 14 60 0 M520 452 q30 -14 60 0 q30 14 60 0"/></g>';
      s += '<g fill="none" stroke="#b9c9d6" stroke-width="6" stroke-linecap="round"><path class="steam" d="M360 392 q-9 -16 0 -30 q9 -14 0 -28"/><path class="steam s2" d="M450 386 q-9 -16 0 -30 q9 -14 0 -28"/><path class="steam s3" d="M540 392 q-9 -16 0 -30 q9 -14 0 -28"/></g>';
      s += '<circle cx="150" cy="420" r="34" fill="#9db4c6"/><circle cx="756" cy="424" r="40" fill="#8a9db0"/>';
    }
  }
  if (st === "platform") {
    s += '<rect x="90" y="268" width="720" height="164" rx="24" fill="#3d8bc2"/><rect x="90" y="364" width="720" height="20" fill="#ffd94d"/>';
    [130, 270, 540, 670].forEach((x) => {
      s += `<rect x="${x}" y="292" width="96" height="58" rx="10" fill="#dff5fd"/>`;
    });
    s += '<rect x="416" y="288" width="68" height="144" rx="8" fill="#2273ab"/><rect x="428" y="298" width="44" height="54" rx="6" fill="#dff5fd"/>';
  }

  const sign = sc.sign ?? sc.jp;
  const signW = Math.max(150, sign.length * 44 + 44);
  s += `<rect x="${450 - signW / 2}" y="${indoor ? 262 : 226}" width="${signW}" height="56" rx="13" fill="#fffdf7" stroke="#0e7c7b" stroke-width="5"/>`;
  s += `<text x="450" y="${indoor ? 300 : 264}" text-anchor="middle" font-size="34" fill="#123a5c" font-family="M PLUS Rounded 1c" font-weight="800">${escapeXml(sign)}</text>`;

  s += `<rect y="438" width="900" height="122" fill="${indoor ? "#eecfa5" : p.ground}"/>`;
  s += `<path d="M396 438 L504 438 L584 560 L316 560Z" fill="${indoor ? "#dfb47e" : p.path}"/>`;
  if (st === "street") {
    s += '<rect y="500" width="900" height="60" fill="#7d8a99"/><path d="M0 532 H900" stroke="#ffffff" stroke-width="5" stroke-dasharray="42 30" opacity=".8"/>';
  }
  if (st === "platform" || st === "station") {
    s += '<rect y="486" width="900" height="12" fill="#ffd94d"/>';
  }
  s += miniPeople(indoor && st !== "train" && st !== "onsen" ? "sit" : "walk");
  s += "</svg>";
  return s;
}

interface SceneSvgStageProps {
  scene: FilmScene;
  speaker: "y" | "r";
  emo: string;
  propInfo: FilmPropTuple;
  onReplayCurrent: () => void;
}

export const SceneSvgStage: React.FC<SceneSvgStageProps> = ({
  scene,
  speaker,
  emo,
  propInfo,
  onReplayCurrent,
}) => {
  const sceneSvgHtml = useMemo(() => buildGenSceneSvg(scene), [scene]);
  const propSvgHtml = propInfo ? PROP_SVGS[propInfo[0]] ?? "" : "";
  const yuiEmo = speaker === "y" ? emo : EMO_REACT[emo] ?? "calm";
  const renEmo = speaker === "r" ? emo : EMO_REACT[emo] ?? "calm";

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }} aria-hidden="true">
        <defs>
          <g id="dlgMiniGirl">
            <rect x="7" y="4" width="30" height="38" rx="15" fill="#7c4c2a" />
            <path d="M14 58 L18 72 M30 58 L27 72" stroke="#ffe0c8" strokeWidth="6" strokeLinecap="round" />
            <path d="M10 72 h11 M22 72 h11" stroke="#7c4c2a" strokeWidth="5" strokeLinecap="round" />
            <path d="M11 40 L33 40 L38 60 L6 60Z" fill="#2e557f" />
            <path d="M10 26 Q22 21 34 26 L35 42 L9 42Z" fill="#ffffff" />
            <path d="M14 24 L22 33 L30 24 L27 21 L22 27 L17 21Z" fill="#0e7c7b" />
            <circle cx="22" cy="16" r="13" fill="#ffe9d6" />
            <path d="M9 16 C8 4 15 1 22 1 C29 1 36 4 35 16 C31 8 27 7 24 11 C21 6 15 7 9 16Z" fill="#8a5636" />
            <circle cx="17.5" cy="17" r="1.7" fill="#4a2c1a" />
            <circle cx="26.5" cy="17" r="1.7" fill="#4a2c1a" />
            <path d="M19 22 Q22 24.5 25 22" stroke="#c94a63" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <rect x="33" y="30" width="12" height="15" rx="3" fill="#b07a45" />
          </g>
          <g id="dlgMiniBoy">
            <path d="M14 52 L15 72 M30 52 L29 72" stroke="#41506b" strokeWidth="8" strokeLinecap="round" />
            <path d="M8 72 h12 M23 72 h12" stroke="#333a47" strokeWidth="5" strokeLinecap="round" />
            <path d="M9 25 Q22 20 35 25 L37 54 L7 54Z" fill="#1d4a73" />
            <path d="M16 23 L22 34 L28 23 L25 20 L22 26 L19 20Z" fill="#ffffff" />
            <circle cx="22" cy="15" r="13" fill="#ffe9d6" />
            <path d="M9 15 C8 3 16 0 23 0 C31 0 36 5 35 15 C32 8 28 6 25 10 C22 5 15 6 9 15Z" fill="#2b3a55" />
            <circle cx="17.5" cy="16" r="1.7" fill="#22304a" />
            <circle cx="26.5" cy="16" r="1.7" fill="#22304a" />
            <path d="M19 21 Q22 23.5 25 21" stroke="#b5654a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <rect x="0" y="30" width="11" height="15" rx="3" fill="#0e7c7b" transform="rotate(-8 5 37)" />
          </g>
        </defs>
      </svg>

      <div
        className="gen-scene"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: sceneSvgHtml }}
      />
      <div className="sunbeam" aria-hidden="true" />

      {/* Yui static SVG character — zero lip movement */}
      <div
        className={`char yui${speaker !== "y" ? " dim" : ""}`}
        data-emo={yuiEmo}
        aria-label="Yui"
        title="Bấm để nghe lại câu này"
        onClick={onReplayCurrent}
      >
        <svg viewBox="0 0 240 310">
          <defs>
            <linearGradient id="dlgYHair" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a06a42" />
              <stop offset="1" stopColor="#7c4c2a" />
            </linearGradient>
            <linearGradient id="dlgYSkirt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2e557f" />
              <stop offset="1" stopColor="#1d3a5c" />
            </linearGradient>
          </defs>
          <path d="M52 118 C40 52 76 20 120 20 C164 20 200 52 188 118 C198 168 194 214 180 238 C170 216 174 182 170 150 L70 150 C66 182 70 216 60 238 C46 214 42 168 52 118Z" fill="url(#dlgYHair)" />
          <rect x="94" y="244" width="17" height="40" rx="8" fill="#ffe0c8" />
          <rect x="129" y="244" width="17" height="40" rx="8" fill="#ffe0c8" />
          <rect x="94" y="262" width="17" height="18" fill="#ffffff" />
          <rect x="129" y="262" width="17" height="18" fill="#ffffff" />
          <path d="M88 284 q14 -9 29 0 l3 12 q-18 7 -35 0Z" fill="#7c4c2a" />
          <path d="M123 284 q14 -9 29 0 l3 12 q-18 7 -35 0Z" fill="#7c4c2a" />
          <path d="M76 182 Q52 206 50 232" stroke="#ffe0c8" strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="236" r="10" fill="#ffe0c8" />
          <g>
            <path d="M178 196 Q196 182 204 200" stroke="#8a5a33" strokeWidth="7" fill="none" />
            <rect x="168" y="200" width="56" height="46" rx="10" fill="#b07a45" />
            <path d="M168 214 h56 v10 q-28 12 -56 0Z" fill="#8a5a33" />
            <circle cx="196" cy="228" r="6" fill="#ffd94d" />
          </g>
          <path d="M164 182 Q188 196 194 210" stroke="#ffe0c8" strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="196" cy="212" r="10" fill="#ffe0c8" />
          <path d="M78 208 L162 208 L176 256 Q120 268 64 256Z" fill="url(#dlgYSkirt)" />
          <path d="M92 212 L86 258 M108 213 L106 262 M124 213 L126 262 M140 212 L146 258 M154 210 L163 254" stroke="#16324a" strokeWidth="3" opacity=".55" />
          <path d="M64 250 Q120 262 176 250 L176 256 Q120 268 64 256Z" fill="#ffffff" opacity=".28" />
          <path d="M74 158 Q120 146 166 158 L172 214 L68 214Z" fill="#ffffff" />
          <path d="M74 158 Q58 166 56 188 L78 194 Q80 172 84 160Z" fill="#ffffff" />
          <path d="M166 158 Q182 166 184 188 L162 194 Q160 172 156 160Z" fill="#ffffff" />
          <path d="M56 184 L78 190 L77 196 L57 190Z" fill="#0e7c7b" />
          <path d="M184 184 L162 190 L163 196 L183 190Z" fill="#0e7c7b" />
          <path d="M86 150 L120 184 L154 150 L146 140 L120 164 L94 140Z" fill="#0e7c7b" />
          <path d="M92 146 L120 174 L148 146" stroke="#ffffff" strokeWidth="3.5" fill="none" />
          <path d="M120 178 L98 166 Q92 182 100 194Z" fill="#ef6f8f" />
          <path d="M120 178 L142 166 Q148 182 140 194Z" fill="#ef6f8f" />
          <circle cx="120" cy="180" r="8" fill="#d84f74" />
          <rect x="108" y="138" width="24" height="20" rx="8" fill="#ffd9bd" />
          <circle cx="62" cy="108" r="11" fill="#ffe9d6" />
          <circle cx="178" cy="108" r="11" fill="#ffe9d6" />
          <ellipse cx="120" cy="104" rx="59" ry="56" fill="#ffe9d6" />
          <path d="M60 104 C54 44 84 24 120 24 C156 24 186 44 180 104 C172 76 160 66 148 82 C142 62 130 54 120 72 C110 54 98 62 92 82 C80 66 68 76 60 104Z" fill="url(#dlgYHair)" />
          <path d="M62 96 Q56 140 66 168 Q76 140 74 104Z" fill="url(#dlgYHair)" />
          <path d="M178 96 Q184 140 174 168 Q164 140 166 104Z" fill="url(#dlgYHair)" />
          <path d="M78 44 Q100 30 128 34" stroke="#c98d5f" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".8" />
          <path d="M120 24 Q124 8 140 10" stroke="#7c4c2a" strokeWidth="6" fill="none" strokeLinecap="round" />
          <g transform="rotate(18 172 44)">
            <ellipse cx="156" cy="44" rx="17" ry="11" fill="#ef6f8f" />
            <ellipse cx="188" cy="44" rx="17" ry="11" fill="#ef6f8f" />
            <circle cx="172" cy="44" r="8" fill="#d84f74" />
          </g>
          <g className="face">
            <ellipse className="blush" cx="80" cy="128" rx="13" ry="7.5" fill="#ffb3c2" />
            <ellipse className="blush" cx="160" cy="128" rx="13" ry="7.5" fill="#ffb3c2" />
            <g className="eyes">
              <ellipse cx="96" cy="112" rx="9.5" ry="14" fill="#4a2c1a" />
              <ellipse cx="144" cy="112" rx="9.5" ry="14" fill="#4a2c1a" />
              <ellipse cx="96" cy="117" rx="6" ry="8" fill="#8a5636" />
              <ellipse cx="144" cy="117" rx="6" ry="8" fill="#8a5636" />
              <circle cx="99" cy="106" r="3.6" fill="#fff" />
              <circle cx="147" cy="106" r="3.6" fill="#fff" />
              <circle cx="93" cy="120" r="2" fill="#fff" opacity=".9" />
              <circle cx="141" cy="120" r="2" fill="#fff" opacity=".9" />
              <path d="M85 103 Q96 94 107 103" stroke="#4a2c1a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M133 103 Q144 94 155 103" stroke="#4a2c1a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            </g>
            <g className="eyes-happy" stroke="#4a2c1a" strokeWidth="5" fill="none" strokeLinecap="round">
              <path d="M85 114 Q96 102 107 114" />
              <path d="M133 114 Q144 102 155 114" />
            </g>
            <path d="M119 124 q3 3 0 6" stroke="#e8a583" strokeWidth="3" fill="none" strokeLinecap="round" />
            <g className="f f-calm">
              <path d="M86 92 Q96 87 106 92 M134 92 Q144 87 154 92" stroke="#7c4c2a" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M110 138 Q120 146 130 138" stroke="#c94a63" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
            <g className="f f-happy">
              <path d="M86 90 Q96 84 106 90 M134 90 Q144 84 154 90" stroke="#7c4c2a" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M107 136 Q120 152 133 136 Q120 143 107 136Z" fill="#a83a52" />
              <path d="M113 144 Q120 149 127 144 Q120 147 113 144Z" fill="#f28bab" />
            </g>
            <g className="f f-worry">
              <path d="M86 95 Q96 86 107 89 M154 95 Q144 86 133 89" stroke="#7c4c2a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M111 142 q4.5 -4 9 0 q4.5 4 9 0" stroke="#c94a63" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
            <g className="f f-surprise">
              <path d="M86 86 Q96 80 106 86 M134 86 Q144 80 154 86" stroke="#7c4c2a" strokeWidth="4" fill="none" strokeLinecap="round" />
              <ellipse cx="120" cy="141" rx="7" ry="9" fill="#a83a52" />
              <ellipse cx="120" cy="145" rx="4.5" ry="4" fill="#f28bab" />
            </g>
            <g className="f f-shy">
              <path d="M86 92 Q96 88 106 93 M134 93 Q144 88 154 92" stroke="#7c4c2a" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M112 139 Q120 145 128 139" stroke="#c94a63" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>

      {/* Ren static SVG character — zero lip movement */}
      <div
        className={`char ren${speaker !== "r" ? " dim" : ""}`}
        data-emo={renEmo}
        aria-label="Ren"
        title="Bấm để nghe lại câu này"
        onClick={onReplayCurrent}
      >
        <svg viewBox="0 0 240 310">
          <defs>
            <linearGradient id="dlgRHair" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3c4a68" />
              <stop offset="1" stopColor="#232f47" />
            </linearGradient>
            <linearGradient id="dlgRBlazer" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d4a73" />
              <stop offset="1" stopColor="#123a5c" />
            </linearGradient>
          </defs>
          <path d="M84 216 L114 216 L112 286 L86 286Z" fill="#41506b" />
          <path d="M126 216 L156 216 L154 286 L128 286Z" fill="#41506b" />
          <path d="M80 286 q15 -8 34 0 l3 12 q-20 7 -40 0Z" fill="#333a47" />
          <path d="M122 286 q15 -8 34 0 l3 12 q-20 7 -40 0Z" fill="#333a47" />
          <path d="M84 292 h30 M126 292 h30" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M72 170 Q48 192 46 218" stroke="#123a5c" strokeWidth="21" fill="none" strokeLinecap="round" />
          <g transform="rotate(-10 52 232)">
            <rect x="30" y="212" width="46" height="58" rx="6" fill="#0e7c7b" />
            <rect x="38" y="222" width="30" height="7" rx="3" fill="#fff" opacity=".8" />
            <rect x="38" y="236" width="22" height="6" rx="3" fill="#fff" opacity=".55" />
          </g>
          <circle cx="48" cy="224" r="10" fill="#ffe0c8" />
          <path d="M168 170 Q192 190 196 216" stroke="#123a5c" strokeWidth="21" fill="none" strokeLinecap="round" />
          <circle cx="197" cy="222" r="10.5" fill="#ffe0c8" />
          <path d="M72 156 Q120 144 168 156 L174 226 Q120 236 66 226Z" fill="url(#dlgRBlazer)" />
          <path d="M98 148 L120 190 L142 148 L134 140 L120 158 L106 140Z" fill="#ffffff" />
          <path d="M114 156 L126 156 L123 196 L120 204 L117 196Z" fill="#0e7c7b" />
          <path d="M98 148 L120 190 L104 226 L84 160Z" fill="#0f3352" />
          <path d="M142 148 L120 190 L136 226 L156 160Z" fill="#0f3352" />
          <circle cx="120" cy="214" r="5" fill="#ffd94d" />
          <rect x="146" y="196" width="18" height="12" rx="3" fill="#0f3352" />
          <path d="M150 192 l10 -6 2 8 -10 4Z" fill="#ef6f8f" />
          <rect x="108" y="136" width="24" height="20" rx="8" fill="#ffd9bd" />
          <circle cx="63" cy="106" r="11" fill="#ffe9d6" />
          <circle cx="177" cy="106" r="11" fill="#ffe9d6" />
          <ellipse cx="120" cy="102" rx="58" ry="55" fill="#ffe9d6" />
          <path d="M60 100 C52 40 84 18 122 18 C162 18 190 44 180 100 C176 74 164 62 150 74 C152 58 142 48 130 58 C126 44 112 40 104 54 C94 42 80 48 80 64 C68 58 60 74 60 100Z" fill="url(#dlgRHair)" />
          <path d="M76 40 Q104 24 140 30" stroke="#5a6d92" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".85" />
          <path d="M62 92 Q58 122 66 140 Q72 116 72 96Z" fill="url(#dlgRHair)" />
          <path d="M178 92 Q182 122 174 140 Q168 116 168 96Z" fill="url(#dlgRHair)" />
          <g className="face">
            <ellipse className="blush" cx="81" cy="126" rx="12" ry="7" fill="#ffb3c2" />
            <ellipse className="blush" cx="159" cy="126" rx="12" ry="7" fill="#ffb3c2" />
            <g className="eyes">
              <ellipse cx="96" cy="110" rx="9" ry="13.5" fill="#22304a" />
              <ellipse cx="144" cy="110" rx="9" ry="13.5" fill="#22304a" />
              <ellipse cx="96" cy="115" rx="5.5" ry="7.5" fill="#3d8bc2" />
              <ellipse cx="144" cy="115" rx="5.5" ry="7.5" fill="#3d8bc2" />
              <circle cx="99" cy="104" r="3.4" fill="#fff" />
              <circle cx="147" cy="104" r="3.4" fill="#fff" />
              <circle cx="93" cy="118" r="1.9" fill="#fff" opacity=".9" />
              <circle cx="141" cy="118" r="1.9" fill="#fff" opacity=".9" />
              <path d="M86 101 Q96 93 106 101" stroke="#22304a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M134 101 Q144 93 154 101" stroke="#22304a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            </g>
            <g className="eyes-happy" stroke="#22304a" strokeWidth="5" fill="none" strokeLinecap="round">
              <path d="M86 112 Q96 101 106 112" />
              <path d="M134 112 Q144 101 154 112" />
            </g>
            <path d="M119 122 q3 3 0 6" stroke="#e8a583" strokeWidth="3" fill="none" strokeLinecap="round" />
            <g className="f f-calm">
              <path d="M86 90 Q96 85 106 90 M134 90 Q144 85 154 90" stroke="#2b3a55" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M110 136 Q120 144 130 136" stroke="#b5654a" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
            <g className="f f-happy">
              <path d="M86 88 Q96 82 106 88 M134 88 Q144 82 154 88" stroke="#2b3a55" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M107 134 Q120 150 133 134 Q120 141 107 134Z" fill="#8a4632" />
              <path d="M113 142 Q120 147 127 142 Q120 145 113 142Z" fill="#f2a0a0" />
            </g>
            <g className="f f-worry">
              <path d="M86 93 Q96 84 107 87 M154 93 Q144 84 133 87" stroke="#2b3a55" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M111 140 q4.5 -4 9 0 q4.5 4 9 0" stroke="#b5654a" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
            <g className="f f-surprise">
              <path d="M86 84 Q96 78 106 84 M134 84 Q144 78 154 84" stroke="#2b3a55" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <ellipse cx="120" cy="139" rx="7" ry="9" fill="#8a4632" />
              <ellipse cx="120" cy="143" rx="4.5" ry="4" fill="#f2a0a0" />
            </g>
            <g className="f f-shy">
              <path d="M86 90 Q96 86 106 91 M134 91 Q144 86 154 90" stroke="#2b3a55" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M112 137 Q120 143 128 137" stroke="#b5654a" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>

      <span className="name-tag yui">ユイ Yui</span>
      <span className="name-tag ren">レン Ren</span>

      {propInfo ? (
        <div
          key={propInfo.join("|")}
          className="context-prop pop"
          style={
            {
              left: `${propInfo[2]}%`,
              top: `${propInfo[3]}%`,
              "--pw": `${propInfo[4]}px`,
            } as React.CSSProperties
          }
          aria-hidden="true"
        >
          <div className="prop-art" dangerouslySetInnerHTML={{ __html: propSvgHtml }} />
          <span className="prop-label jp">{propInfo[1]}</span>
        </div>
      ) : null}
    </>
  );
};
