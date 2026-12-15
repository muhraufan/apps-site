// The stickers that are drawn, not pictures: the three that are only words, and the strips from the label maker.
// The pack (pack/pack.js) makes its stickers from these, and muhraufan.com draws the stickers on a posted
// postcard with ART.onCard, from the same drawings. Needs shared/stickers.js and shared/apps.js first.
window.ART = (() => {
const { STICKERS, APPS, ME } = window;
const BACK = "#f3efe6";
// Three stickers that are only words: a badge, a key tag and a wobbly one. Drawn in a 100 square; shape is the cut line.
const WORDS = (() => {
  const INK = "#17150f", type = `font-family="'Plus Jakarta Sans',system-ui,sans-serif" font-weight="800" text-anchor="middle"`;
  const cut = (d, fill) => `<path d="${d}" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  const round = "M6 50a44 44 0 1 0 88 0a44 44 0 1 0 -88 0z";
  const tag = "M27 26H88a7 7 0 0 1 7 7V67a7 7 0 0 1 -7 7H27L6.5 54a5 5 0 0 1 0 -8z";
  const wobble = "M" + Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * Math.PI * 2, r = 42.5 + 2.8 * Math.cos(a * 9); return `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`; }).join("L") + "z";
  const heart = STICKERS.heart.svg.split("/>").slice(1, 3).join("/>") + "/>"; // Day to Day's heart, without its own white edge
  const silly = [["S", 28.5, 77, -10, "#FFD166"], ["I", 40, 75, 9, "#fff"], ["L", 49.5, 78, -6, "#7CF5B0"], ["L", 60.5, 75.5, 8, "#FFD166"], ["Y", 72.5, 78, -9, "#fff"]];
  return {
    love: { label: "For the love of the game", shape: round, svg: `${cut(round, "#FFD166")}
      <circle cx="50" cy="50" r="39.5" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width=".9" stroke-dasharray="1.4 2.6" stroke-linecap="round"/>
      <g ${type} fill="${INK}"><text x="50" y="32.5" font-size="7.6" letter-spacing="1.3">FOR THE</text><text x="50" y="68.5" font-size="7.6" letter-spacing="1.1">OF THE GAME</text>
        <text x="51.4" y="57.6" font-size="25">LOVE</text><text x="50" y="56" font-size="25" fill="#FF4B2B" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" paint-order="stroke">LOVE</text></g>
      <g transform="translate(44.6 71.2) scale(.45)">${heart}</g>` },
    key: { label: "Delightful is the key", shape: tag, svg: `${cut(tag, "#2F6BFF")}
      <path d="M30 30.5H87a3.5 3.5 0 0 1 3.5 3.5V66a3.5 3.5 0 0 1 -3.5 3.5H30" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".9" stroke-dasharray="2.2 2.4" stroke-linecap="round"/>
      <circle cx="19" cy="50" r="5" fill="#fffdf8" stroke="${INK}" stroke-width="1.6"/><circle cx="19" cy="50" r="2.1" fill="${INK}"/>
      <g ${type}><text x="60.6" y="52" font-size="12.6" fill="${INK}" fill-opacity=".45">Delightful</text><text x="60" y="51" font-size="12.6" fill="#fff">Delightful</text>
        <text x="60" y="62.5" font-size="6.6" letter-spacing="1.7" fill="#FFD166">IS THE KEY</text></g>` },
    silly: { label: "We’re allowed to be silly", shape: wobble, svg: `${cut(wobble, "#FF7AD9")}
      <g ${type} fill="${INK}"><text x="50" y="30" font-size="9.4" letter-spacing=".8">WE’RE</text><text x="50" y="43" font-size="12.2" letter-spacing=".6">ALLOWED</text><text x="50" y="54" font-size="9.4" letter-spacing=".8">TO BE</text>
        ${silly.map(([c, x, y, r, f]) => `<text transform="translate(${x} ${y}) rotate(${r})" font-size="21" fill="${f}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke">${c}</text>`).join("")}</g>` },
  };
})();
// A strip from the label maker: raised white letters on coloured tape. One letter to a cell, as the wheel punches them.
const TAPES = { red: "#E5352B", blue: "#2456E6", black: "#1d1c1a", green: "#1F8A5B", pink: "#E84C9A" };
const LABEL_MAX = 14, LABEL_OK = /^[A-Z !?&.♥]$/; // what is on the wheel
const labelText = (v) => [...String(v || "").toUpperCase()].filter((c) => LABEL_OK.test(c)).slice(0, LABEL_MAX).join("");
const labelSVG = (text, tape) => { // drawn across the middle of a 100 square, as long as its letters need
  const n = Math.max(1, [...text].length), w = n * 6.2 + 6.8, x0 = 50 - w / 2, col = TAPES[tape] || TAPES.red;
  const cells = [...text].map((ch, i) => { const c = ch === "&" ? "&amp;" : ch, x = (x0 + 3.4 + i * 6.2 + 3.1).toFixed(2); return c === " " ? "" : `<text x="${+x + 0.3}" y="53.5" fill="#000" fill-opacity=".32">${c}</text><text x="${x}" y="53.1" fill="#fff">${c}</text>`; }).join("");
  const shape = `M${(x0 + 1).toFixed(2)} 42.5h${(w - 2).toFixed(2)}a1 1 0 0 1 1 1v13a1 1 0 0 1 -1 1h${(-(w - 2)).toFixed(2)}a1 1 0 0 1 -1 -1v-13a1 1 0 0 1 1 -1z`;
  return { w, shape, svg: `<path d="${shape}" fill="${col}"/><g><path d="M${x0.toFixed(2)} 43.6h${w.toFixed(2)}v3.6h${(-w).toFixed(2)}z" fill="#fff" fill-opacity=".16"/><path d="M${x0.toFixed(2)} 55.6h${w.toFixed(2)}v1.9h${(-w).toFixed(2)}z" fill="#000" fill-opacity=".16"/>
    <g font-family="'Plus Jakarta Sans',system-ui,sans-serif" font-weight="800" font-size="8.2" text-anchor="middle">${cells}</g></g>` };
};

// ── a posted postcard's stickers, as markup for the card they were stuck on ──
// list is what the pack saved: [{ k: "app" | "mini" | "word" | "label", id | text + tape, x, y, r, s }], x and y the sticker's middle
// as a share of the card, s its size as a share of the card's width. Nothing in it is trusted: ids are looked up, numbers are clamped.
const here = document.currentScript && document.currentScript.src;
const num = (v, lo, hi, d) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d);
const svg = (box, body) => `<svg viewBox="${box}" style="display:block;width:100%;height:100%;overflow:visible" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
let uid = 0;
// A hanko's print: "I'M VISITING" round the top, ラウファン across the middle, in vermilion. ink (0 to 1) is how much was on the
// seal: with less, the print is paler, patchier and weaker on one side. plain draws it clean, for the top of the seal itself.
// A sticker's outline as SVG, in a box of its own: for cutting it out of a print that went partly onto it.
const outlineOf = (d) => {
  if (d.k === "mini" && Object.hasOwn(STICKERS, d.id)) return [24, STICKERS[d.id].svg];
  if (d.k === "word" && Object.hasOwn(WORDS, d.id)) return [100, `<path d="${WORDS[d.id].shape}"/>`];
  if (d.k === "label") { const t = labelText(d.text); return t ? [100, `<path d="${labelSVG(t, Object.hasOwn(TAPES, d.tape) ? d.tape : "red").shape}"/>`] : null; }
  if (d.k !== "app") return null;
  const app = [...APPS, ME].find((a) => a.id === d.id); if (!app) return null;
  return [100, app.shape === "free" ? `<image href="${new URL(app.icon, here || location.href).href.replace(/"/g, "%22")}" x="-6" y="-6" width="112" height="112"/>` : `<rect width="100" height="100" rx="28"/>`];
};
// cut: the stickers that were under the seal, each { k, id…, x, y, s, r } measured against the print. Where they lay, the paper got no ink.
const hankoSVG = (ink, seed, plain, cut) => {
  const holes = (Array.isArray(cut) ? cut : []).filter((c) => c && typeof c === "object").slice(0, 6).map((c) => { const o = outlineOf(c); if (!o) return "";
    const S = num(c.s, 0.05, 20, 1) * 100; return `<g transform="translate(${(num(c.x, -20, 20, 0.5) * 100).toFixed(1)} ${(num(c.y, -20, 20, 0.5) * 100).toFixed(1)}) rotate(${num(c.r, -360, 360, 0).toFixed(0)}) scale(${(S / o[0]).toFixed(3)}) translate(${-o[0] / 2} ${-o[0] / 2})">${o[1]}</g>`; }).join("");
  const id = "hk" + ++uid, k = num(ink, 0, 1, 1), sd = Math.round(num(seed, 0, 999, 1)), ang = (sd * 47) % 360;
  const fx = plain ? "" : `<filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="${sd}" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 7 ${(-3.3 + 2.6 * k).toFixed(2)}" result="gaps"/><feComposite in="SourceGraphic" in2="gaps" operator="in"/></filter>
    <linearGradient id="${id}g" gradientTransform="rotate(${ang} .5 .5)"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="${(0.25 + 0.75 * k).toFixed(2)}"/></linearGradient>
    <mask id="${id}m"><rect width="100" height="100" fill="url(#${id}g)"/></mask>`;
  return `<svg viewBox="0 0 100 100" style="display:block;width:100%;height:100%;overflow:visible${plain ? "" : `;opacity:${(0.42 + 0.58 * Math.sqrt(k)).toFixed(2)};mix-blend-mode:multiply`}" aria-hidden="true">
    <defs><path id="${id}p" d="M17 50a33 33 0 0 1 66 0"/>${fx}${holes ? `<filter id="${id}k" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter>
      <mask id="${id}h" maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120"><rect x="-10" y="-10" width="120" height="120" fill="#fff"/><g filter="url(#${id}k)">${holes}</g></mask>` : ""}</defs>
    <g ${holes ? `mask="url(#${id}h)"` : ""}><g ${plain ? "" : `filter="url(#${id}f)" mask="url(#${id}m)"`} fill="#cf3528" font-family="'Hiragino Kaku Gothic ProN','Hiragino Sans','Noto Sans JP','Yu Gothic',sans-serif" font-weight="800">
      <circle cx="50" cy="50" r="45.5" fill="none" stroke="#cf3528" stroke-width="${(4 + 1 * k).toFixed(1)}"/>
      <text font-size="8.6" letter-spacing="1.3" font-family="'Plus Jakarta Sans',system-ui,sans-serif"><textPath href="#${id}p" startOffset="50%" text-anchor="middle">I’M VISITING</textPath></text>
      <g text-anchor="middle" font-family="'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP',serif" font-weight="700" stroke="#cf3528" stroke-width="0.8" stroke-linejoin="round">
        <text x="62" y="54" font-size="19">ラ</text><text x="62" y="75" font-size="19">ウ</text>
        <text x="39" y="49" font-size="17">フ</text><text x="42" y="60" font-size="14">ァ</text><text x="39" y="79" font-size="17">ン</text>
      </g>
    </g></g></svg>`;
};
const draw = (d) => {
  if (d.k === "hanko") return hankoSVG(d.ink, d.seed, false, d.cut);
  if (d.k === "mini" && Object.hasOwn(STICKERS, d.id)) return svg("0 0 24 24", STICKERS[d.id].svg);
  if (d.k === "word" && Object.hasOwn(WORDS, d.id)) return svg("0 0 100 100", WORDS[d.id].svg);
  if (d.k === "label") { const t = labelText(d.text); return t ? svg("0 0 100 100", labelSVG(t, Object.hasOwn(TAPES, d.tape) ? d.tape : "red").svg) : ""; }
  if (d.k !== "app") return "";
  const app = [...APPS, ME].find((a) => a.id === d.id); if (!app) return "";
  const src = new URL(app.icon, here || location.href).href;
  if (app.shape === "free") { const id = "art-rim-" + ++uid; return `<svg viewBox="0 0 512 512" style="position:absolute;inset:-6%;width:112%;height:112%;overflow:visible" aria-hidden="true">
    <filter id="${id}" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="19" result="grown"/><feGaussianBlur in="grown" stdDeviation="2.5" result="soft"/>
    <feComponentTransfer in="soft" result="edge"><feFuncA type="linear" slope="8" intercept="-1"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <image href="${src}" width="512" height="512" filter="url(#${id})"/></svg>`; }
  return `<span style="position:absolute;inset:0;padding:6.5%;border-radius:28%;background:#fffdf8;box-sizing:border-box"><span style="display:block;width:100%;height:100%;overflow:hidden;border-radius:23%;box-shadow:0 0 0 1px #17150f"><img src="${src}" alt="" style="display:block;width:100%;height:100%;object-fit:cover;transform:scale(${num(app.zoom, 1, 1.3, 1)})"></span></span>`;
};
// Hanko prints that landed on a sticker: drawn on it, trimmed to its own outline, so they stay with it.
// d.on is a list of { x, y, s, r, ink, seed }, measured against the sticker's own box.
const trim = (d) => {
  const mask = (u) => `-webkit-mask:${u} center/100% 100% no-repeat;mask:${u} center/100% 100% no-repeat`;
  const shape = (box, body) => mask(`url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`).replace(/'/g, "%27")}')`);
  if (d.k === "mini" && Object.hasOwn(STICKERS, d.id)) return shape("0 0 24 24", STICKERS[d.id].svg);
  if (d.k === "word" && Object.hasOwn(WORDS, d.id)) return shape("0 0 100 100", `<path d="${WORDS[d.id].shape}"/>`);
  if (d.k === "label") { const t = labelText(d.text); return t ? shape("0 0 100 100", `<path d="${labelSVG(t, Object.hasOwn(TAPES, d.tape) ? d.tape : "red").shape}"/>`) : ""; }
  if (d.k !== "app") return "";
  const app = [...APPS, ME].find((a) => a.id === d.id); if (!app) return "";
  return app.shape === "free" ? mask(`url('${new URL(app.icon, here || location.href).href.replace(/'/g, "%27")}')`) : "border-radius:28%;overflow:hidden";
};
const inkOn = (d) => {
  const list = (Array.isArray(d.on) ? d.on : []).filter((m) => m && typeof m === "object").slice(-6), cut = list.length ? trim(d) : "";
  if (!cut) return "";
  return `<span class="hk-on" style="position:absolute;inset:0;pointer-events:none;${cut}">${list.map((m) => `<span style="position:absolute;left:${(num(m.x, -1, 2, 0.5) * 100).toFixed(1)}%;top:${(num(m.y, -1, 2, 0.5) * 100).toFixed(1)}%;width:${(num(m.s, 0.1, 8, 1) * 100).toFixed(1)}%;aspect-ratio:1;translate:-50% -50%;rotate:${num(m.r, -360, 360, 0).toFixed(0)}deg">${hankoSVG(m.ink, m.seed)}</span>`).join("")}</span>`;
};
const onCard = (list) => (Array.isArray(list) ? list : []).slice(0, 30).map((d) => {
  let art = d && typeof d === "object" ? draw(d) : ""; if (!art) return ""; if (d.k !== "hanko") art += inkOn(d);
  return `<span style="position:absolute;left:${(num(d.x, 0, 1, 0.5) * 100).toFixed(1)}%;top:${(num(d.y, 0, 1, 0.5) * 100).toFixed(1)}%;width:${(num(d.s, 0.04, 0.6, 0.2) * 100).toFixed(1)}%;aspect-ratio:1;translate:-50% -50%;rotate:${num(d.r, -180, 180, 0).toFixed(0)}deg${d.k === "hanko" ? "" : ";filter:drop-shadow(0 1px 1.5px rgba(23,21,15,.32))"}">${art}</span>`;
}).join("");
return { WORDS, TAPES, LABEL_MAX, labelText, labelSVG, hankoSVG, inkOn, onCard };
})();
