// The sticker pack. Three states: packed (sealed bag), opened (stickers on the mat),
// and one sticker picked up (lifted, holographic, with what it is beside it).
// Positions are left/top percentages of the stage for a sticker's centre; sizes are pixels in --s.

const $ = (s, el = document) => el.querySelector(s);
const stage = $("#stage"), rig = $("#rig"), hit = $("#hit"), info = $("#info"), scrim = $("#scrim"), mat = $("#mat");
const pkTop = $(".pk-top"), pkBag = [$(".pk-back"), $(".pk-front"), $(".pk-shadow")];
// Reduced motion: things still fade, fold under the finger and catch the light, but nothing flies, bounces, tilts or sways.
const reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
let reduce = reduceMQ.matches;
reduceMQ.addEventListener("change", (e) => { reduce = e.matches; });
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const rnd = (a, b) => a + Math.random() * (b - a);
// ?shot draws only the sealed pack, upright on nothing, for tools/pack-shot.sh (the picture muhraufan.com shows).
const SHOT = new URLSearchParams(location.search).has("shot");
if (SHOT) document.documentElement.classList.add("shot");
const ROT = SHOT ? 0 : -5, ASPECT = 1.46; // how the pack sits on the mat, and its height for its width
const root = document.documentElement.style;

root.setProperty("--FOIL", "linear-gradient(115deg,#FF7AD9 0%,#FFD166 18%,#7CF5B0 36%,#6FC8FF 54%,#B695FF 72%,#FF7AD9 90%,#FFD166 100%)");
root.setProperty("--HOLE", `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 19.5"><rect y="8" width="56" height="11.5" rx="5.75"/><circle cx="28" cy="9.5" r="9.5"/></svg>`)}")`);
const outline = (name) => STICKERS[name].svg.match(/<path d="([^"]+)" fill="#fff"/)[1]; // a Day to Day sticker's outer shape

/* ── folding ──────────────────────────────────────────────────────────────────
   Tearing the pack and peeling a sticker are the same trick. A thing is drawn twice, front and back.
   Along a line (a point m on it, and n, the way it is being pulled) the front is cut off, and the
   back is mirrored across the line, so the pulled part lies folded over the rest. */
const halfPlane = (m, n, sign, lo, hi) => {
  const box = [[lo, lo], [hi, lo], [hi, hi], [lo, hi]], out = [];
  const f = ([x, y]) => sign * ((x - m.x) * n.x + (y - m.y) * n.y);
  box.forEach((a, i) => {
    const b = box[(i + 1) % 4], fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  });
  return out.length ? `polygon(${out.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})` : "polygon(0 0)";
};
// k = 2 mirrors across the line, k = 1 is edge-on, k = 0 leaves it alone: running k from 2 to 0 turns the thing over.
const turned = (m, n, k) => {
  const d = m.x * n.x + m.y * n.y, f = (v) => v.toFixed(5);
  return `matrix(${f(1 - k * n.x * n.x)},${f(-k * n.x * n.y)},${f(-k * n.x * n.y)},${f(1 - k * n.y * n.y)},${f(k * d * n.x)},${f(k * d * n.y)})`;
};
const fold = (p, m, n, lo, hi) => {
  p.front.style.clipPath = halfPlane(m, n, 1, lo, hi);
  p.back.style.clipPath = halfPlane(m, n, -1, lo, hi);
  if (p.shade) p.shade.style.clipPath = p.front.style.clipPath; // its shadow on the mat goes where it is no longer
  p.wrap.style.display = "block";
  p.wrap.style.transform = turned(m, n, 2);
  if (p.curl) p.curl.style.transform = `translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px) rotate(${Math.atan2(n.y, n.x).toFixed(4)}rad)`;
};
const flat = (p) => { if (p.shade) p.shade.style.clipPath = ""; p.front.style.clipPath = ""; p.front.style.transform = ""; p.front.style.visibility = ""; p.back.style.clipPath = ""; p.wrap.style.display = ""; };

/* ── the header card ── */
const burst = (() => { // the "9 pcs" seal
  const pts = Array.from({ length: 32 }, (_, i) => { const r = i % 2 ? 42.5 : 50, a = (i / 32) * Math.PI * 2; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; });
  return `<svg viewBox="-52 -52 104 104" aria-hidden="true"><polygon points="${pts.join(" ")}" fill="#ff4b2b" stroke="#17150f" stroke-width="1.5" stroke-linejoin="round"/><circle r="36" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="0.8" stroke-dasharray="1.5 2.6"/></svg>`;
})();
const deco = (name, x, y, w, r) => `<span class="deco" style="left:${x}em;top:${y}em;width:${w}em;height:${w}em;rotate:${r}deg">${stickerSVG(name, "")}</span>`;
$("#top-a").innerHTML = `
  <div class="cardwrap">
    <div class="card">
      <div class="kick"><span>Apps by Raufan</span><span class="no">No. 01</span></div>
      <div class="title"><span>Sticker</span><span>Pack</span></div>
      ${deco("heart", 17.4, 9.2, 3.3, 14)}${deco("sparkle", 21.2, 10.3, 2.5, -8)}
      <div class="band"><span class="bars"></span><b>Making software fun again</b></div>
    </div>
    <div class="burst">${burst}<b>${APPS.length}</b><i>PCS</i></div>
    <span class="staple l"></span><span class="staple r"></span>
  </div>`;
$("#top-b").innerHTML = `
  <div class="cardwrap">
    <div class="card rear"><div class="note">Thanks for opening.</div></div>
    <span class="staple l"></span><span class="staple r"></span>
  </div>
  <div class="curlbox"><i class="curl"></i></div>`;
$("#tab").innerHTML = $("#tab-b").innerHTML = `Tear ${icon("arrow-right")}`;
const lid = { front: $(".top-front"), wrap: $(".top-backwrap"), back: $(".top-back"), curl: $("#top-b .curl"), shade: $(".sh-top") };

/* ── the stickers ── */
const BACK = "#f3efe6";
const layers = `<span class="foil"></span><span class="holo"></span><span class="sheen"></span><span class="glare"></span><span class="glint"></span>`;
const parts = (el) => { el._parts = { front: $(".tiltbox", el), wrap: $(".backwrap", el), back: $(".back", el), curl: $(".curl", el) }; return el; };
const rim = (id, extra) => `<filter id="${id}" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
  <feMorphology in="SourceAlpha" operator="dilate" radius="19" result="grown"/><feGaussianBlur in="grown" stdDeviation="2.5" result="soft"/>
  <feComponentTransfer in="soft" result="edge"><feFuncA type="linear" slope="8" intercept="-1"/></feComponentTransfer>${extra}</filter>`;
const makeApp = (app) => {
  const el = document.createElement("button"), free = app.shape === "free";
  el.type = "button";
  el.className = "sticker" + (free ? " free" : "");
  el.dataset.app = app.id;
  el.setAttribute("aria-label", `${app.name}. ${app.line}`);
  const pic = free
    ? `<svg viewBox="0 0 512 512" aria-hidden="true">${rim("rim-" + app.id, `<feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge>`)}
         <image href="${app.icon}" width="512" height="512" filter="url(#rim-${app.id})"/></svg>`
    : `<span class="pic" style="--zoom:${app.zoom || 1}"><img src="${app.icon}" alt="" draggable="false"></span>`;
  const back = free
    ? `<svg class="bk" viewBox="0 0 512 512" aria-hidden="true">${rim("bk-" + app.id, `<feFlood flood-color="${BACK}"/><feComposite in2="edge" operator="in"/>`)}<image href="${app.icon}" width="512" height="512" filter="url(#bk-${app.id})"/></svg>`
    : `<span class="bk"><i class="curl"></i></span>`;
  const badge = app.status ? `<span class="badge ${app.status.toLowerCase()}">${app.status}</span>` : "";
  el.innerHTML = `<span class="tiltbox"><span class="face"${free ? ` style="--shape:url(${app.icon})"` : ""}>${pic}${layers}</span><span class="flap"></span>${badge}</span><span class="backwrap"><span class="back">${back}</span></span>`;
  if (free) el._round = 0.56; // how far its edge is from its centre, as a share of its size (a square works it out)
  return parts(el);
};
const makeMini = (name) => {
  const el = document.createElement("span");
  el.className = "mini"; el.dataset.mini = name;
  el.innerHTML = `<span class="tiltbox">${stickerSVG(name, "")}</span><span class="backwrap"><span class="back"><svg class="bk" viewBox="0 0 24 24" aria-hidden="true"><path d="${outline(name)}" fill="${BACK}"/></svg></span></span>`;
  el._round = 0.5;
  return parts(el);
};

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
const makeWord = (name) => {
  const w = WORDS[name], el = document.createElement("span");
  el.className = "mini word"; el.dataset.word = name;
  el.innerHTML = `<span class="tiltbox"><svg viewBox="0 0 100 100" role="img" aria-label="${w.label}">${w.svg}</svg></span><span class="backwrap"><span class="back"><svg class="bk" viewBox="0 0 100 100" aria-hidden="true"><path d="${w.shape}" fill="${BACK}" stroke="${BACK}" stroke-width="9" stroke-linejoin="round"/></svg></span></span>`;
  el._round = 0.5;
  if (name === "key") el._reach = (n) => Math.abs(n.x) * 0.48 + Math.abs(n.y) * 0.285; // the tag is wide and low: its edge is nearer above and below
  return parts(el);
};

// In the bag: [across, down] as fractions of the pack, size as a fraction of its width, tilt. Later ones lie on lid.
const PACKED = {
  "w:love": [0.5, 0.6, 0.25, -6], "w:key": [0.8, 0.76, 0.27, 14], "w:silly": [0.16, 0.79, 0.24, -12],
  "m:moon": [0.5, 0.93, 0.13, -14], "m:plane": [0.2, 0.5, 0.13, -8], risokit: [0.17, 0.67, 0.23, 15], transit: [0.84, 0.65, 0.23, -13],
  clacky: [0.25, 0.84, 0.28, 11], robodust: [0.76, 0.83, 0.28, -9], mine: [0.5, 0.88, 0.25, 5], arsip: [0.7, 0.5, 0.25, -11],
  "m:cup": [0.9, 0.9, 0.13, 10], horizon: [0.37, 0.52, 0.3, 8], "m:heart": [0.1, 0.92, 0.12, -10],
  daytoday: [0.64, 0.67, 0.34, -7], twp: [0.36, 0.7, 0.36, 6], me: [0.33, 0.8, 0.26, -6], "m:sparkle": [0.55, 0.46, 0.12, 12], "m:camera": [0.87, 0.49, 0.12, 9],
};
// On the mat: centre as % of the stage, tilt, size multiplier. Wide screens, then narrow ones.
const REST_WIDE = {
  daytoday: [35, 46, -7, 1.15], horizon: [51, 31, 6, 1], clacky: [66, 44, -4, 1], twp: [83, 33, 7, 1.3],
  risokit: [15, 62, -11, 0.9], transit: [29, 78, 9, 1], mine: [46, 68, -8, 1], arsip: [62, 77, 4, 1], robodust: [78, 67, -5, 1.05],
  me: [19, 30, 5, 1.25],
  "w:love": [60, 13, -7, 1.05], "w:key": [90, 75, 9, 1.2], "w:silly": [7.5, 76, 8, 1.05],
  "m:sparkle": [44, 18, 12, 1], "m:cup": [57, 56, -8, 1.1], "m:heart": [70, 22, 10, 1], "m:moon": [14, 82, -14, 1], "m:plane": [91, 55, -6, 1.1], "m:camera": [7, 44, 9, 1],
};
const REST_NARROW = {
  daytoday: [22, 35, -7, 1.08], horizon: [52, 32, 6, 1], twp: [80, 37, 7, 1.2],
  clacky: [20, 53, -4, 1], mine: [50, 51, -8, 1], robodust: [80, 56, 5, 1],
  risokit: [22, 72, -11, 0.95], transit: [50, 70, 9, 1], arsip: [78, 74, -4, 1], me: [50, 88, 5, 1.05],
  "w:love": [20, 23.5, -7, 0.85], "w:key": [22, 62, -9, 0.9], "w:silly": [79, 65, 8, 0.8],
  "m:sparkle": [37, 42, 12, 1], "m:cup": [66, 45, -8, 1], "m:heart": [35, 61, 10, 1], "m:moon": [64, 62, -14, 1], "m:plane": [24, 87, -6, 1], "m:camera": [77, 89, 9, 1],
};

const byId = Object.fromEntries([...APPS, ME].map((a) => [a.id, a]));
const pieces = Object.keys(PACKED).map((key) => {
  const el = key.startsWith("m:") ? makeMini(key.slice(2)) : key.startsWith("w:") ? makeWord(key.slice(2)) : makeApp(byId[key]);
  el._key = key;
  rig.insertBefore(el, $(".pk-front"));
  return el;
});

/* ── the cutting mat ── */
let state = "packed", focused = null, busy = false, narrow = false, lastNarrow = null, G = {};
const scars = Array.from({ length: 12 }, () => [Math.random(), Math.random(), rnd(0, Math.PI), rnd(50, 260), rnd(0.05, 0.12)]); // old knife cuts
const drawMat = () => {
  const { W, H } = G, U = narrow ? 22 : 28, M = narrow ? 14 : 32, each = narrow ? 5 : 1, fs = narrow ? 7 : 8.5;
  const Mb = narrow ? 42 : M + 4; // room under the mat's frame for the small print
  const cols = Math.floor((W - 2 * M) / U), rows = Math.floor((H - M - Mb) / U);
  const x0 = Math.round((W - cols * U) / 2), y0 = M + Math.round((H - M - Mb - rows * U) / 2), x1 = x0 + cols * U, y1 = y0 + rows * U;
  let thin = "", bold = "", ticks = "", nums = "", angles = "";
  for (let i = 1; i < cols; i++) { const d = `M${x0 + i * U + 0.5} ${y0}V${y1}`; if (i % 5) thin += d; else bold += d; }
  for (let i = 1; i < rows; i++) { const d = `M${x0} ${y0 + i * U + 0.5}H${x1}`; if (i % 5) thin += d; else bold += d; }
  for (let i = 1; i < cols * 2; i++) { const x = x0 + (i * U) / 2 + 0.5, l = i % 2 ? 4 : 8; ticks += `M${x} ${y0}v${l}M${x} ${y1}v${-l}`; }
  for (let i = 1; i < rows * 2; i++) { const y = y0 + (i * U) / 2 + 0.5, l = i % 2 ? 4 : 8; ticks += `M${x0} ${y}h${l}M${x1} ${y}h${-l}`; }
  for (let i = 0; i <= cols; i += each) nums += `<text x="${x0 + i * U}" y="${y0 - 6}" text-anchor="middle">${i}</text>`;
  for (let i = each; i <= rows; i += each) nums += `<text x="${x0 - 6}" y="${y0 + i * U + fs * 0.36}" text-anchor="end">${i}</text>`;
  for (const a of [30, 45, 60]) {
    const r = (a * Math.PI) / 180, L = W + H, at = U * (narrow ? 7.5 : 9.5);
    angles += `<path d="M${x0} ${y1}L${(x0 + Math.cos(r) * L).toFixed(1)} ${(y1 - Math.sin(r) * L).toFixed(1)}"/>`;
    nums += `<text transform="translate(${(x0 + Math.cos(r) * at).toFixed(1)} ${(y1 - Math.sin(r) * at).toFixed(1)}) rotate(${-a})" y="-4">${a}°</text>`;
  }
  const cuts = scars.map(([x, y, a, l, o]) => `<path d="M${(x * W).toFixed(1)} ${(y * H).toFixed(1)}l${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}" stroke-opacity="${o.toFixed(2)}"/>`).join("");
  const label = narrow ? "" : `<text x="${W / 2}" y="${H - 18}" text-anchor="middle" letter-spacing="2.4" fill-opacity=".5">CUTTING MAT  ·  A3  ·  45 × 30 CM  ·  FOR STICKERS ONLY</text>`;
  mat.setAttribute("viewBox", `0 0 ${W} ${H}`);
  mat.innerHTML = `<defs><clipPath id="mat-in"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath></defs>
    <g fill="none" stroke="currentColor" shape-rendering="crispEdges">
      <path d="${thin}" stroke-opacity=".15"/><path d="${bold}" stroke-opacity=".36"/><path d="${ticks}" stroke-opacity=".6"/>
      <rect x="${x0 + 0.5}" y="${y0 + 0.5}" width="${x1 - x0}" height="${y1 - y0}" rx="2" stroke-opacity=".7" stroke-width="1.5"/>
    </g>
    <g fill="none" stroke="currentColor" stroke-opacity=".3" clip-path="url(#mat-in)">${angles}</g>
    <g fill="none" stroke="#fff" stroke-width=".8" stroke-linecap="round">${cuts}</g>
    <g fill="currentColor" fill-opacity=".72" font-size="${fs}" font-weight="700">${nums}${label}</g>`;
};

/* ── where everything goes ── */
const put = (el, x, y, s, t) => {
  el.style.left = (x / G.W) * 100 + "%"; el.style.top = (y / G.H) * 100 + "%";
  el.style.setProperty("--s", s + "px"); el.style.setProperty("--t", t + "deg");
  el._s = s; el._t = t;
};
const jag = Array.from({ length: 23 }, (_, i) => (i % 2 ? 1 : -1) * rnd(0.25, 1)); // the torn edge, kept for the visit
const packBox = (el, x, y, rot, k = 1) => {
  el.style.setProperty("--px", x + "px"); el.style.setProperty("--py", y + "px"); el.style.setProperty("--prot", rot + "deg");
  el.style.scale = k; el._s = k; el._t = rot;
};
const layout = () => {
  const W = stage.clientWidth, H = stage.clientHeight;
  narrow = W <= 700;
  const pw = Math.min(400, W * 0.72, (H * 0.68) / ASPECT), ph = pw * ASPECT;
  G = { W, H, pw, ph, px: W / 2, py: H * 0.48, hh: pw * 0.46 };
  G.ty0 = G.hh + pw * 0.035;
  const set = (k, v) => stage.style.setProperty(k, v);
  set("--pw", pw + "px"); set("--ph", ph + "px"); set("--px", G.px + "px"); set("--py", G.py + "px");
  set("--prot", ROT + "deg"); set("--hh", G.hh + "px"); set("--ty0", G.ty0 + "px");
  if (!stage.style.getPropertyValue("--gx")) set("--gx", "40%");
  // the torn edge, shared by the piece that comes away and the bag that stays
  const pts = jag.map((j, i) => [(i / (jag.length - 1)) * pw, G.ty0 + j * pw * 0.011]);
  const str = (a) => a.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",");
  const y0 = pts[0][1], yn = pts[pts.length - 1][1];
  set("--above", `polygon(-80px -80px, ${pw + 80}px -80px, ${pw + 80}px ${yn}px, ${str([...pts].reverse())}, -80px ${y0}px)`);
  set("--below", `polygon(-80px ${y0}px, ${str(pts)}, ${pw + 80}px ${yn}px, ${pw + 80}px ${ph + 80}px, -80px ${ph + 80}px)`);
  drawMat();

  const rad = (ROT * Math.PI) / 180, cos = Math.cos(rad), sin = Math.sin(rad);
  const base = narrow ? clamp(W * 0.215, 70, 104) : clamp(Math.min(W * 0.1, H * 0.17), 84, 146);
  const table = narrow ? REST_NARROW : REST_WIDE;
  for (const el of pieces) {
    const mini = el._key.startsWith("m:");
    if (state === "packed") {
      const [u, v, f, t] = PACKED[el._key];
      const dx = (u - 0.5) * pw, dy = (v - 0.5) * ph;
      put(el, G.px + dx * cos - dy * sin, G.py + dx * sin + dy * cos, f * pw, t + ROT);
    } else if (el === focused) {
      placeFocus(el);
    } else {
      const [x, y, t, m] = table[el._key];
      const s = base * m * (mini ? 0.42 : el._key.startsWith("w:") ? 0.98 : 1);
      if (!el._placed || lastNarrow !== narrow) { put(el, (x / 100) * W, (y / 100) * H, s, t); el._placed = true; }
      else { el.style.setProperty("--s", s + "px"); el._s = s; }
    }
  }
  if (state === "packed") {
    [pkTop, ...pkBag].forEach((el) => { ["--px", "--py", "--prot"].forEach((k) => el.style.removeProperty(k)); el.style.scale = ""; el._s = 1; el._t = ROT; });
  } else {
    // the header card lies top left as the page's title, the empty bag slides to the corner
    if (narrow) packBox(pkTop, W / 2, 16 + ph / 2, -2);
    else packBox(pkTop, 40 + pw * 0.53, 34 + ph / 2, -3);
    const k = narrow ? 0.62 : 0.74;
    pkBag.forEach((el) => (narrow ? packBox(el, W * 0.93, H + ph * 0.02, 18, k) : packBox(el, W - pw * 0.22, H - ph * 0.05, 14, k)));
  }
  lastNarrow = narrow;
};
const placeFocus = (el) => {
  const big = el.dataset.app === "twp" ? 1.12 : 1;
  // the sticker lands on its backing card: the card is laid out round where the sticker will be
  const set = (k, v) => info.style.setProperty(k, v + "px");
  if (narrow) {
    const S = Math.min(176, G.W * 0.46, G.H * 0.23), slot = S * 1.34, top = Math.max(58, G.H * 0.1);
    put(el, G.W / 2, top + slot / 2, S * big, -3);
    set("--il", 18); set("--it", top); set("--iw", G.W - 36); info.style.setProperty("--ih", "auto"); set("--slot", slot); set("--ss", S);
  } else {
    const S = Math.min(320, G.W * 0.25, G.H * 0.46), slot = S * 1.36, main = clamp(G.W * 0.3, 330, 450), w = slot + main, h = Math.max(S * 1.42, 360);
    const left = (G.W - w) / 2, cy = G.H * 0.5;
    put(el, left + slot / 2, cy, S * big, -4);
    set("--il", left); set("--it", cy - h / 2); set("--iw", w); set("--ih", h); set("--slot", slot); set("--ss", S);
  }
};

/* ── moving between layouts: note where things are, lay them out anew, and fly them from old to new ── */
const snap = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: el._s, t: el._t }; };
const ms = (v) => v;
const fly = (el, a, { duration = 600, delay = 0, easing = "cubic-bezier(0.2, 0.85, 0.25, 1)", spin = 0, hop = 0 } = {}) => {
  if (reduce) return el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: Math.min(delay, 700), easing: "ease", fill: "backwards" }); // it fades in where it belongs
  const b = snap(el), dx = a.x - b.x, dy = a.y - b.y;
  if (el.classList.contains("pk")) { // the pack's own boxes hold their turn and size in rotate and scale
    return el.animate([{ translate: `${dx}px ${dy}px`, rotate: a.t + "deg", scale: a.s }, { translate: "0px 0px", rotate: b.t + "deg", scale: b.s }],
      { duration: ms(duration), delay: ms(delay), easing, fill: "backwards" });
  }
  const k = a.s / b.s;
  const frames = [{ translate: `${dx}px ${dy}px`, rotate: a.t - b.t + spin + "deg", scale: k }];
  if (hop) frames.push({ translate: `${dx * 0.42}px ${dy * 0.42 - hop}px`, rotate: (a.t - b.t + spin) * 0.4 + "deg", scale: ((k + 1) / 2) * 1.16, offset: 0.45 });
  frames.push({ translate: "0px 0px", rotate: "0deg", scale: 1 });
  return el.animate(frames, { duration: ms(duration), delay: ms(delay), easing, fill: "backwards" });
};
const land = (el, pitch, vol = 1) => { el.classList.remove("slap", "nudge"); void el.offsetWidth; el.classList.add("slap"); sfx.slap(pitch, vol); buzz(6); };
stage.addEventListener("animationend", (e) => e.target.classList?.remove("slap", "nudge"));
const easeOut = (k) => 1 - Math.pow(1 - k, 3), easeIn = (k) => k * k, easeInOut = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
const tween = (from, to, dur, each, done, ease = easeOut) => {
  const t0 = performance.now();
  const step = (now) => {
    if (dead) return;
    const k = clamp((now - t0) / ms(dur));
    each(from + (to - from) * ease(k));
    if (k < 1) requestAnimationFrame(step); else done?.();
  };
  let dead = false;
  requestAnimationFrame(step);
  return () => { dead = true; };
};
const mix = (rate, dt) => 1 - Math.pow(1 - rate, dt / 16.7); // "rate per frame at 60 a second", whatever the screen runs at

/* ── tearing it open ──────────────────────────────────────────────────────────
   You pull the tab across. The tear is where your finger is: the top of the pack folds over along a
   line there, and the film crackles and gives way one perforation at a time. Nine tenths of the way
   across, the rest rips off. */
let spilling = false, grab = null, auto = false, pull = null, tooth = 0, crack = 0, topZ = 5;
const OPEN_AT = 0.9;
const tabAt = () => ({ x: -G.pw * 0.02, y: G.ty0 });
const drawPull = (x, y) => { // x, y: how far the tab has come, in the pack's own directions
  const len = Math.hypot(x, y), g = tabAt();
  pull = { x, y, len, n: { x: 1, y: 0 }, m: g };
  if (len < 2) { flat(lid); return 0; }
  const n = (pull.n = { x: x / len, y: y / len }), m = (pull.m = { x: g.x + x, y: g.y + y });
  fold(lid, m, n, -G.ph * 2, G.ph * 3);
  const now = Math.floor(clamp(m.x / G.pw) * 15);
  if (now > tooth) { tooth = now; sfx.tick(); buzz(3); }
  if (Math.abs(len - crack) > 6) { crack = len; sfx.crackle(); }
  const prog = x / (G.pw - g.x);
  rig.style.transform = `translate(${(x * 0.04).toFixed(1)}px, ${(y * 0.04).toFixed(1)}px) rotate(${(prog * 1.6).toFixed(2)}deg)`;
  return prog;
};
const pullBy = (dx, dy) => { // a drag on screen, kept to a pull across the pack
  const a = (-ROT * Math.PI) / 180;
  let x = Math.max(0, dx * Math.cos(a) - dy * Math.sin(a)), y = (dx * Math.sin(a) + dy * Math.cos(a)) * 0.6;
  if (x < Math.abs(y) * 1.1) x = Math.abs(y) * 1.1;
  return drawPull(x, y);
};
const startTear = () => {
  tooth = 0; crack = 0; shakeEnd(); rig.classList.remove("shaking");
  stage.classList.add("tearing");
  rig.classList.remove("sway", "rest"); rig.classList.add("held"); rig.style.transform = "";
};
const finishTear = (silent) => { // the rest of the strip comes away in one go
  if (busy) return;
  busy = true; grab = null; if (!silent) sfx.rip(0.3);
  if (!pull || pull.len < 2) drawPull(4, 0);
  if (reduce) { open(); return; }
  const g = tabAt(), n = pull.n;
  const far = Math.max(...[[G.pw * 1.05, -20], [G.pw * 1.05, G.ty0 + G.pw * 0.05], [-G.pw * 0.05, -20]].map(([x, y]) => (x - g.x) * n.x + (y - g.y) * n.y));
  tween(pull.len, far + 12, 150 + clamp(1 - pull.len / far) * 130, (l) => drawPull(n.x * l, n.y * l), open, easeIn);
};
const tearByItself = () => { // a click, a tap or Enter
  if (busy || auto || state !== "packed") return;
  if (reduce) { startTear(); drawPull(4, 0); busy = true; sfx.rip(0.3); open(); return; }
  auto = true; startTear();
  const reach = OPEN_AT * (G.pw - tabAt().x);
  tween(0, 1, 620, (e) => drawPull(e * reach, -Math.sin(e * Math.PI) * G.pw * 0.07), () => { auto = false; finishTear(); }, easeInOut);
};
const letItBack = () => { // let go too early and it lies back down
  const n = pull.n;
  tween(pull.len, 0, 240, (l) => drawPull(n.x * l, n.y * l), () => { flat(lid); stage.classList.remove("tearing"); rig.classList.remove("held"); rig.classList.add("sway"); rig.style.transform = ""; });
  sfx.crinkle(3);
};

const open = () => {
  buzz(14);
  const movers = [pkTop, ...pkBag, ...pieces], before = movers.map(snap), { m, n } = pull;
  state = "open";
  stage.classList.replace("packed", "opened"); stage.classList.remove("tearing");
  rig.classList.remove("sway", "held", "rest"); rig.style.transform = "";
  layout();
  // the header card turns face up on its way to the corner, and lands as the title
  lid.front.style.clipPath = ""; lid.back.style.clipPath = "";
  if (reduce) flat(lid);
  else tween(2, 0, 640, (k) => {
    const rear = k > 1;
    lid.wrap.style.display = rear ? "block" : "none";
    lid.front.style.visibility = rear ? "hidden" : "";
    (rear ? lid.wrap : lid.front).style.transform = turned(m, n, k);
  }, () => flat(lid), easeInOut);
  fly(pkTop, before[0], { duration: 760, easing: "cubic-bezier(0.25, 1.1, 0.3, 1)" });
  // the stickers tumble out, the top of the pile first
  const order = [...pieces].reverse(), gap = Math.min(52, 780 / (order.length - 1)); // the whole spill takes the same time however many there are
  let landed = 0; // they land in their own order, and the sound counts them as they come
  order.forEach((el, i) => {
    const a = before[movers.indexOf(el)];
    el.style.zIndex = 2 + pieces.indexOf(el); el._air = true;
    const anim = fly(el, a, { duration: 640 + rnd(0, 160), delay: 90 + i * gap, spin: rnd(-50, 50), hop: rnd(20, 70) });
    anim.finished.then(() => { el._air = false; el.classList.remove("slap", "nudge"); void el.offsetWidth; el.classList.add("slap"); sfx.patter(landed++, order.length, !el.dataset.app); if (landed % 3 === 1) buzz(4); }).catch(() => {});
  });
  // then the empty bag slides off to the corner
  pkBag.forEach((el) => fly(el, before[movers.indexOf(el)], { duration: 760, delay: 260, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }));
  spilling = true;
  setTimeout(() => { busy = false; }, ms(200)); // the stickers that have landed can be taken while the rest are still coming
  setTimeout(() => { spilling = false; pieces.forEach((el) => { el._air = false; }); }, ms(90 + order.length * gap + 900));
};

// Putting them all back: click the empty bag.
const repack = () => {
  if (busy || spilling || state !== "open") return;
  if (focused) unfocus();
  busy = true;
  const movers = [pkTop, ...pkBag, ...pieces], before = movers.map(snap);
  state = "packed";
  pieces.forEach((el) => { el._placed = false; el._on = null; el.style.zIndex = ""; });
  flat(lid); layout();
  pkBag.forEach((el) => fly(el, before[movers.indexOf(el)], { duration: 520 }));
  const gap = Math.min(34, 510 / (pieces.length - 1));
  pieces.forEach((el, i) => fly(el, before[movers.indexOf(el)], { duration: 520, delay: 160 + i * gap, spin: rnd(-30, 30), hop: 30 }));
  const last = fly(pkTop, before[0], { duration: 560, delay: 160 + pieces.length * gap + 80, easing: "cubic-bezier(0.25, 1.1, 0.3, 1)" });
  sfx.crinkle(6);
  last.finished.then(() => { stage.classList.replace("opened", "packed"); rig.classList.add("sway"); busy = false; sfx.slap(0.8); });
};

hit.addEventListener("pointerdown", (e) => {
  if (state !== "packed" || busy || auto || e.button > 0) return;
  try { hit.setPointerCapture(e.pointerId); } catch {}
  grab = { x: e.clientX, y: e.clientY, moved: false, t: performance.now(), d: 0, prog: 0, v: 0 };
  sfx.crinkle(3);
});
hit.addEventListener("pointermove", (e) => {
  if (!grab || busy) return;
  const dx = e.clientX - grab.x, dy = e.clientY - grab.y, d = Math.hypot(dx, dy);
  if (!grab.moved) { if (d < 6) return; grab.moved = true; startTear(); }
  const now = performance.now(), was = grab.prog;
  grab.prog = pullBy(dx, dy);
  grab.v = grab.v * 0.4 + (((grab.prog - was) * G.pw) / Math.max(1, now - grab.t)) * 0.6; grab.t = now; // px per ms, across the pack
  if (grab.prog >= OPEN_AT) finishTear();
});
const letGo = () => {
  if (!grab) return;
  const g = grab; grab = null;
  if (busy) return;
  if (!g.moved) tearByItself();
  else if (g.prog >= 0.3 && g.v > 0.7 && performance.now() - g.t < 90) finishTear(); // let go mid-flick: it was going to open
  else letItBack();
};
hit.addEventListener("pointerup", letGo);
hit.addEventListener("pointercancel", letGo);
hit.addEventListener("click", (e) => { if (e.detail === 0 && state === "packed") tearByItself(); }); // keyboard

// Holding the sealed pack: it leans toward the pointer and the gloss slides across the film.
stage.addEventListener("pointermove", (e) => {
  if (state !== "packed" || busy || auto || grab?.moved || stage.classList.contains("tearing") || e.pointerType !== "mouse" || reduce) return;
  const x = clamp((e.clientX - G.px) / (G.pw * 1.4), -1, 1), y = clamp((e.clientY - G.py) / (G.ph * 1.1), -1, 1);
  rig.classList.remove("rest"); rig.classList.add("held");
  rig.style.transform = `perspective(1100px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
  stage.style.setProperty("--gx", (40 + x * 34).toFixed(1) + "%");
});
stage.addEventListener("pointerleave", () => { if (state === "packed" && !busy && !auto && !grab && !stage.classList.contains("tearing")) { rig.classList.replace("held", "rest"); rig.style.transform = ""; } });
hit.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && state === "packed" && !grab) sfx.crinkle(2); });

/* ── shaking the sealed pack ──────────────────────────────────────────────────
   Take the bag by anything but the tab and move it: the pack follows the hand, and the stickers
   inside slide the other way and knock against the film. */
const shake = { grab: null, p: { x: 0, y: 0 }, v: { x: 0, y: 0 }, to: { x: 0, y: 0 }, raf: 0, last: 0, rat: 0 };
pieces.forEach((el) => { el._q = { x: 0, y: 0, vx: 0, vy: 0, m: rnd(0.7, 1.35) }; });
const onPack = (e) => [pkTop, $(".pk-front")].some((b) => { const r = b.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
const shakeEnd = () => { // everything back where it belongs, at once
  cancelAnimationFrame(shake.raf); shake.raf = 0; shake.grab = null;
  shake.p = { x: 0, y: 0 }; shake.v = { x: 0, y: 0 }; shake.to = { x: 0, y: 0 };
  rig.style.translate = "";
  pieces.forEach((el) => { Object.assign(el._q, { x: 0, y: 0, vx: 0, vy: 0 }); el.style.translate = ""; });
};
const shakeStep = (now) => {
  const dt = Math.min(34, now - shake.last) / 16.7; shake.last = now;
  const { p, v, to } = shake;
  const ax = (to.x - p.x) * 0.2 - v.x * 0.36, ay = (to.y - p.y) * 0.2 - v.y * 0.36;
  v.x += ax * dt; v.y += ay * dt; p.x += v.x * dt; p.y += v.y * dt;
  rig.style.translate = `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`;
  const lim = G.pw * 0.05;
  let alive = !!shake.grab || Math.hypot(to.x - p.x, to.y - p.y) > 0.4 || Math.hypot(v.x, v.y) > 0.25, knock = 0;
  for (const el of pieces) {
    const q = el._q;
    q.vx += (-ax * q.m * 1.5 - q.x * 0.1 - q.vx * 0.14) * dt; q.vy += (-ay * q.m * 1.5 - q.y * 0.1 - q.vy * 0.14) * dt;
    q.x += q.vx * dt; q.y += q.vy * dt;
    if (Math.abs(q.x) > lim) { knock = Math.max(knock, Math.abs(q.vx)); q.x = Math.sign(q.x) * lim; q.vx *= -0.35; }
    if (Math.abs(q.y) > lim) { knock = Math.max(knock, Math.abs(q.vy)); q.y = Math.sign(q.y) * lim; q.vy *= -0.35; }
    el.style.translate = `${q.x.toFixed(1)}px ${q.y.toFixed(1)}px`;
    if (Math.abs(q.x) + Math.abs(q.y) + Math.abs(q.vx) + Math.abs(q.vy) > 0.3) alive = true;
  }
  if (knock > 1.6 && now - shake.rat > 60) { shake.rat = now; sfx.rattle(clamp(knock / 9)); buzz(4); }
  if (alive) { shake.raf = requestAnimationFrame(shakeStep); return; }
  shakeEnd();
  if (state === "packed" && !stage.classList.contains("tearing")) rig.classList.add("sway");
};
rig.addEventListener("pointerdown", (e) => {
  if (state !== "packed" || busy || auto || reduce || e.button > 0 || e.target.closest("#hit") || stage.classList.contains("tearing") || !onPack(e)) return;
  e.preventDefault();
  try { rig.setPointerCapture(e.pointerId); } catch {}
  shake.grab = { x: e.clientX - shake.to.x / 0.7, y: e.clientY - shake.to.y / 0.7 };
  rig.classList.remove("sway"); rig.classList.add("shaking");
  sfx.crinkle(3);
  if (!shake.raf) { shake.last = performance.now(); shake.raf = requestAnimationFrame(shakeStep); }
});
rig.addEventListener("pointermove", (e) => {
  if (!shake.grab) return;
  shake.to = { x: clamp((e.clientX - shake.grab.x) * 0.7, -G.pw * 0.45, G.pw * 0.45), y: clamp((e.clientY - shake.grab.y) * 0.7, -G.pw * 0.3, G.pw * 0.3) };
});
const shakeDrop = () => { if (!shake.grab) return; shake.grab = null; shake.to = { x: 0, y: 0 }; rig.classList.remove("shaking"); };
rig.addEventListener("pointerup", shakeDrop); rig.addEventListener("pointercancel", shakeDrop);
stage.addEventListener("pointermove", (e) => { rig.style.cursor = state === "packed" && !busy && onPack(e) ? (shake.grab ? "grabbing" : "grab") : ""; });

/* ── picking one up ── */
let sweeping = 0;
const light = (el, x, y, ho) => { el.style.setProperty("--mx", x + "%"); el.style.setProperty("--my", y + "%"); if (ho != null) el.style.setProperty("--ho", ho); };
const still = (el) => { el.classList.remove("track"); el.style.setProperty("--tx", 0); el.style.setProperty("--ty", 0); light(el, 30, 25, 0.35); };
const sweep = (el, delay = 0) => { // one band of light crosses it as it comes up, and the foil is there behind the band
  const set = (rv, fl) => { el.style.setProperty("--rv", rv); el.style.setProperty("--fl", fl); };
  if (reduce) { set(1, 0); light(el, 30, 25, 0.35); return; }
  cancelAnimationFrame(sweeping);
  set(0, 0);
  const t0 = performance.now() + delay, dur = 780;
  let rang = false;
  const step = (now) => {
    const k = (now - t0) / dur;
    if (el !== focused) return;
    if (k < 0) { sweeping = requestAnimationFrame(step); return; }
    if (!rang) { rang = true; sfx.shine(); }
    if (k >= 1) { set(1, 0); light(el, 30, 25, 0.35); sweeping = 0; return; }
    const e = easeInOut(k);
    set(e.toFixed(3), Math.sin(k * Math.PI).toFixed(3));
    light(el, 12 + e * 18, 10 + e * 15, 0.7 - 0.35 * k);
    sweeping = requestAnimationFrame(step);
  };
  sweeping = requestAnimationFrame(step);
};
const lean = (e) => { // the lifted sticker leans toward the pointer, and the foil follows
  const el = focused, r = el.getBoundingClientRect();
  if (el._peeling) return;
  const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
  if (Math.abs(x) > 1.35 || Math.abs(y) > 1.35) { if (el.classList.contains("track")) still(el); return; }
  cancelAnimationFrame(sweeping); sweeping = 0; el.style.setProperty("--rv", 1); el.style.setProperty("--fl", 0);
  const cx = clamp(x, -1, 1), cy = clamp(y, -1, 1);
  el.classList.add("track");
  if (!reduce) { el.style.setProperty("--tx", (-cy * 15).toFixed(2)); el.style.setProperty("--ty", (cx * 17).toFixed(2)); }
  light(el, ((cx + 1) * 50).toFixed(1), ((cy + 1) * 50).toFixed(1), 1);
};

// Each card's band takes its colour from the app's own icon.
const TINT = { daytoday: "#ffb27a", horizon: "#6d6fd6", clacky: "#c9ced6", robodust: "#5aa2e6", mine: "#f0623f", arsip: "#5b93f5", risokit: "#8e8e93", transit: "#f2c230", twp: "#f4c542", me: "#ffd00a" };
const pad2 = (n) => String(n).padStart(2, "0");
// The outline on the card where the sticker goes. A cut-out sticker gets an outline of its own shape: the picture grown
// outwards, as a pale patch and a thin ring, and the ring is broken into dashes by a mask in pack.css.
const place = (app) => {
  if (app.shape !== "free") return `<span class="place"></span>`;
  const grow = (r) => `<feMorphology in="SourceAlpha" operator="dilate" radius="${r}"/><feGaussianBlur stdDeviation="3"/><feComponentTransfer><feFuncA type="linear" slope="8" intercept="-3.5"/></feComponentTransfer>`;
  const svg = (cls, id, body) => `<svg class="${cls}" viewBox="-64 -64 640 640"><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">${body}</filter><image href="${app.icon}" width="512" height="512" filter="url(#${id})"/></svg>`;
  return `<span class="place cut">${svg("patch", "pl-a", `${grow(44)}<feComposite in2="SourceAlpha" operator="over" result="a"/><feFlood flood-color="#fffdf8" flood-opacity=".3"/><feComposite in2="a" operator="in"/>`)}${
    svg("ring", "pl-b", `${grow(46)}<feComposite result="o"/>${grow(41).replace("<feMorphology in=\"SourceAlpha\"", "<feMorphology in=\"SourceAlpha\"")}<feComposite result="i"/><feComposite in="o" in2="i" operator="out" result="r"/><feFlood flood-color="#17150f" flood-opacity=".55"/><feComposite in2="r" operator="in"/>`)}</span>`;
};
const showInfo = (app, now) => {
  info.classList.remove("in"); info.classList.toggle("now", !!now);
  const me = app === ME, n = me ? "Hi" : pad2(APPS.indexOf(app) + 1);
  info.innerHTML = `
    <div class="tagwrap" style="--ac:${TINT[app.id] || "#ffc629"}"><div class="tag">
      <div class="tag-slot" aria-hidden="true">${place(app)}<span class="big">${n}</span><span class="peel">Peel here</span></div>
      <div class="tag-main">
        <div class="tag-top"><span class="chip">${app.kind}</span>${app.status ? `<span class="chip st">${app.status}</span>` : ""}${me ? `<span class="chip">${app.place}</span>` : ""}<span class="no">${me ? "Bonus sticker" : `No. ${n} / ${pad2(APPS.length)}`}</span></div>
        <div class="tag-body">
          <h2>${app.name}</h2>
          <p class="line">${app.line}</p>
          <p class="go">${app.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}${icon("arrow-up-right")}</a>`).join("")}</p>
        </div>
        <div class="tag-foot"><span class="bars"></span><span class="by">${me ? "Made all nine" : "Apps by Raufan"}</span><button id="down" type="button">Put it down <kbd>esc</kbd></button></div>
      </div>
    </div></div>`;
  $("#down").addEventListener("click", () => unfocus());
  void info.offsetWidth;
  info.classList.add("in");
};
const focus = (el, byKey) => {
  if (state !== "open" || busy || el._air || el === focused) return;
  if (focused) unfocus(true);
  el._unpeek(); flat(el._parts);
  const a = snap(el);
  el._home = { left: el.style.left, top: el.style.top, s: el._s, t: el._t };
  focused = el;
  stage.classList.add("focusing"); el.classList.add("is-focus");
  placeFocus(el);
  const up = fly(el, a, { duration: byKey ? 1 : 520, easing: "cubic-bezier(0.3, 1.2, 0.4, 1)" });
  showInfo(byId[el.dataset.app], byKey);
  if (!byKey) up.finished.then(() => { // the sticker lands on its card: one thud, and the card gives a little
    if (focused !== el) return;
    sfx.slap(0.62, 0.45); buzz(6);
    const w = $(".tagwrap", info); if (w) { w.classList.remove("hit"); void w.offsetWidth; w.classList.add("hit"); }
  }).catch(() => {});
  still(el); sweep(el, byKey ? 0 : 460); // the light starts across it just as it lands
  sfx.lift(); buzz(8);
  if (byKey) $("#info a").focus({ preventScroll: true });
};
const unfocus = (quiet, folded) => { // everything goes at once: the sticker home, the card back the way it came, the dark off
  const el = focused; if (!el) return;
  const a = snap(el), h = el._home;
  focused = null; cancelAnimationFrame(sweeping);
  el.classList.remove("is-focus", "track");
  el.style.setProperty("--tx", 0); el.style.setProperty("--ty", 0); el.style.setProperty("--ho", 0); el.style.setProperty("--fl", 0);
  el.style.left = h.left; el.style.top = h.top; el.style.setProperty("--s", h.s + "px"); el.style.setProperty("--t", h.t + "deg");
  el._s = h.s; el._t = h.t; raise(el);
  if (!folded) flat(el._parts);
  el._peeling = false;
  stage.classList.remove("focusing"); info.classList.remove("in");
  fly(el, a, { duration: 380, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }).finished.then(() => { if (!quiet) land(el, 1); }).catch(() => {});
  if (document.activeElement && info.contains(document.activeElement)) el.focus({ preventScroll: true });
};
scrim.addEventListener("click", () => unfocus());
addEventListener("keydown", (e) => { if (e.key === "Escape") unfocus(); });
addEventListener("pointermove", (e) => { if (focused && (e.pointerType === "mouse" || focused._touch) ) lean(e);
  if (focused && e.pointerType === "mouse" && !reduce) {
    const w = $(".tagwrap", info), t = $(".tag", info); if (!w) return;
    if (e.target.closest?.("#info a, #info button")) return; // held still while a link is being aimed at
    const r = info.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const inside = x > -0.15 && x < 1.15 && y > -0.25 && y < 1.25;
    w.style.setProperty("--kx", inside ? ((0.5 - y) * 3).toFixed(2) : 0); w.style.setProperty("--ky", inside ? ((x - 0.5) * 4).toFixed(2) : 0);
    t.style.setProperty("--gx2", (x * 100).toFixed(1) + "%"); t.style.setProperty("--gy2", (y * 100).toFixed(1) + "%"); t.style.setProperty("--gl", inside ? 1 : 0);
  }
});

/* ── peeling one off the mat and sticking it somewhere else ───────────────────
   A sticker is stuck down. Drag it and the edge behind your pull lifts and folds over, showing its
   back, further the further you pull. Let go early and it lies back down. Pull far enough and it
   comes off in your hand: it follows you, swinging a little, an edge still curled, until you let
   go and it is pressed down again. */
// One sticker can lie on another. Whatever is on a sticker goes where it goes (ridersOf); el._on is only what it was last put down on.
const zOf = (el) => +el.style.zIndex || 0;
// Two stickers overlap if their squares do by more than a graze (a few pixels, or only the rounded corners).
const overlap = (a, b) => {
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(), half = (a._s + b._s) * 0.47;
  const ox = half - Math.abs(ra.left + ra.width / 2 - rb.left - rb.width / 2), oy = half - Math.abs(ra.top + ra.height / 2 - rb.top - rb.height / 2);
  return ox > 3 && oy > 3 && ox + oy > Math.min(a._s, b._s) * 0.14;
};
// What rides on a sticker: everything lying on top of it, however little of it, and everything lying on those. It is read off the mat
// as it is (what overlaps, and which is higher), so it holds however the pile came about: put down, thrown, or slid under.
const ridersOf = (el) => {
  const out = [], walk = (base) => { for (const p of pieces) if (p !== el && !out.includes(p) && zOf(p) > zOf(base) && overlap(base, p)) { out.push(p); walk(p); } };
  walk(el); return out;
};
const raise = (el) => { const on = ridersOf(el); el.style.zIndex = ++topZ + 20; on.sort((a, b) => zOf(a) - zOf(b)).forEach((p) => { p.style.zIndex = ++topZ + 20; }); };
const shift = (list, dx, dy) => { for (const p of list) { p.style.left = parseFloat(p.style.left) + (dx / G.W) * 100 + "%"; p.style.top = parseFloat(p.style.top) + (dy / G.H) * 100 + "%"; } };
const under = (el) => { // the topmost sticker this one was put down on, if any
  const mine = ridersOf(el);
  return pieces.filter((p) => p !== el && !mine.includes(p) && overlap(el, p)).sort((a, b) => zOf(b) - zOf(a))[0] || null;
};
const PEEL_AT = 0.85; // how much of a sticker is peeled before it comes off
const reachOf = (el, n) => (el._reach ? el._s * el._reach(n) : el._round ? el._s * el._round : el._s * 0.22 * (Math.abs(n.x) + Math.abs(n.y)) + el._s * 0.28); // centre to edge, along n
// The lifted sticker sits on its card. Pull it and it peels off the card the same way; once it is off, it goes back to the mat.
const peelOffCard = (el, e) => {
  const p0 = { x: e.clientX, y: e.clientY }, s = el._s, P = el._parts, turn = (-el._t * Math.PI) / 180;
  let moved = false, n = { x: 1, y: 0 }, reach = s / 2, adv = 0, lastZ = 0;
  const draw = () => { if (adv > 0.5) fold(P, { x: s / 2 + n.x * (adv - reach), y: s / 2 + n.y * (adv - reach) }, n, -s * 2, s * 3); else flat(P); };
  const end = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
  const move = (ev) => {
    if (el !== focused) { end(); return; }
    const dx = ev.clientX - p0.x, dy = ev.clientY - p0.y, dist = Math.hypot(dx, dy);
    if (!moved) {
      if (dist < 6) return;
      moved = true; el._peeling = true;
      cancelAnimationFrame(sweeping); sweeping = 0; el.style.setProperty("--rv", 1); el.style.setProperty("--fl", 0); still(el);
    }
    const ux = dx / dist, uy = dy / dist;
    n = { x: ux * Math.cos(turn) - uy * Math.sin(turn), y: ux * Math.sin(turn) + uy * Math.cos(turn) };
    reach = reachOf(el, n); adv = (dist - 6) * 0.9;
    const z = Math.floor(adv / 6); if (z !== lastZ) { lastZ = z; sfx.zip(adv / (reach * 2)); }
    draw();
    if (adv >= reach * 2 * PEEL_AT) { // it is off: it goes home, and the peeled edge lies flat on the way
      end(); sfx.pop(); buzz(10);
      unfocus(false, true);
      const k = el._s / s, s2 = el._s, r2 = reach * k;
      tween(adv * k, 0, 200, (v) => { if (v > 0.5) fold(P, { x: s2 / 2 + n.x * (v - r2), y: s2 / 2 + n.y * (v - r2) }, n, -s2 * 2, s2 * 3); else flat(P); }, () => flat(P));
    }
  };
  const up = () => {
    end();
    if (!moved || el !== focused) return;
    tween(adv, 0, 220, (v) => { if (el !== focused) return; adv = v; draw(); }, () => { if (el === focused) { flat(P); el._peeling = false; sfx.slap(1.5, 0.45); } });
  };
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
};
const peelDrag = (el, e) => {
  e.preventDefault();
  const p0 = { x: e.clientX, y: e.clientY }, s = el._s, P = el._parts, turn = (-el._t * Math.PI) / 180;
  let moved = false, free = false, n = { x: 1, y: 0 }, reach = s / 2, adv = 0, ptr = p0, pos = null, off = { x: 0, y: 0 }, tick = 0, raf = 0, swing = 0, lastZ = 0, riders = [], vel = { x: 0, y: 0 }, seen = { x: p0.x, y: p0.y, t: performance.now() };
  // What is stuck on this one bends, lifts, swings and lands with it, as one piece (stack: each rider and where its middle is from this one's).
  // Each is folded along the same line, worked out in its own square. The folded-over flap lies on top of them all, so it is drawn
  // once more above them: flap, a copy of this sticker that shows only its back.
  let stack = [], flap = null;
  const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), q = Math.sin(a); return { x: v.x * c - v.y * q, y: v.x * q + v.y * c }; };
  const mid = (p) => ({ x: (parseFloat(p.style.left) / 100) * G.W, y: (parseFloat(p.style.top) / 100) * G.H });
  const gather = () => {
    riders = ridersOf(el); if (!riders.length) return;
    const c = mid(el);
    stack = riders.map((p) => { const q = mid(p); p._drag = true; p._unpeek?.(); p.classList.remove("slap", "nudge"); p.classList.add("peel"); return { p, x: q.x - c.x, y: q.y - c.y }; });
    flap = parts(el.cloneNode(true));
    flap.removeAttribute("data-app"); flap.removeAttribute("id"); flap.tabIndex = -1; flap.setAttribute("aria-hidden", "true");
    flap.style.pointerEvents = "none"; flap.style.transition = "none"; flap.style.zIndex = ++topZ + 20;
    flap._parts.front.style.visibility = "hidden";
    el.parentNode.append(flap);
  };
  const place = () => { // the riders and the flap go where this one is, turned as it is turned
    const a = parseFloat(el.style.rotate) || 0, k = el.classList.contains("lifted") ? 1.12 : 1; // lifted, the whole stack grows about this one's middle
    for (const r of stack) { const o = rot({ x: r.x * k, y: r.y * k }, a); r.p.style.left = ((pos.x + o.x) / G.W) * 100 + "%"; r.p.style.top = ((pos.y + o.y) / G.H) * 100 + "%"; r.p.style.rotate = el.style.rotate; }
    if (flap) { flap.style.left = el.style.left; flap.style.top = el.style.top; flap.style.rotate = el.style.rotate; }
  };
  const draw = () => {
    const on = adv > 0.5, m = { x: s / 2 + n.x * (adv - reach), y: s / 2 + n.y * (adv - reach) };
    if (on) fold(P, m, n, -s * 2, s * 3); else flat(P);
    if (flap) { if (on) fold(flap._parts, m, n, -s * 2, s * 3); else flat(flap._parts); flap._parts.front.style.visibility = "hidden"; }
    for (const r of stack) {
      if (!on) { flat(r.p._parts); continue; }
      const sr = r.p._s, w = rot({ x: m.x - s / 2, y: m.y - s / 2 }, el._t), l = rot({ x: w.x - r.x, y: w.y - r.y }, -r.p._t);
      fold(r.p._parts, { x: l.x + sr / 2, y: l.y + sr / 2 }, rot(n, el._t - r.p._t), -sr * 2, sr * 3);
    }
  };
  const done = () => { flat(P); for (const r of stack) { flat(r.p._parts); r.p.classList.remove("lifted", "peel"); r.p.style.rotate = ""; r.p._drag = false; } stack = []; flap?.remove(); flap = null; el.classList.remove("peel"); el.style.removeProperty("--peel"); el.style.removeProperty("--k"); el._rolling = false; el._drag = false; el._stop = el._settle = null; };
  const carry = (now) => {
    const dt = clamp(now - tick, 1, 50); tick = now;
    const tx = ptr.x + off.x, ty = ptr.y + off.y, mx = (tx - pos.x) * mix(0.3, dt), my = (ty - pos.y) * mix(0.3, dt);
    pos.x += mx; pos.y += my;
    swing += (clamp((tx - pos.x) * 0.3, -15, 15) - swing) * mix(0.25, dt);
    el.style.left = (pos.x / G.W) * 100 + "%"; el.style.top = (pos.y / G.H) * 100 + "%";
    el.style.rotate = reduce ? "" : swing.toFixed(2) + "deg";
    place();
    adv += (reach * 0.3 - adv) * mix(0.22, dt); draw(); // it straightens out in the hand, but an edge stays curled
    raf = requestAnimationFrame(carry);
  };
  const comeOff = () => {
    free = true; el._on = null;
    const r = el.getBoundingClientRect();
    pos = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    off = { x: pos.x - p0.x, y: pos.y - p0.y }; tick = performance.now(); // it comes to the hand by the spot that was pressed, not by its middle
    el.classList.add("lifted"); for (const r of stack) r.p.classList.add("lifted"); sfx.pop(); buzz(10);
    raf = requestAnimationFrame(carry);
  };
  el.classList.add("pressed");
  const move = (ev) => {
    ptr = { x: ev.clientX, y: ev.clientY };
    const now = performance.now(), dt = Math.max(1, now - seen.t);
    vel = { x: vel.x * 0.4 + ((ptr.x - seen.x) / dt) * 0.6, y: vel.y * 0.4 + ((ptr.y - seen.y) / dt) * 0.6 }; seen = { x: ptr.x, y: ptr.y, t: now };
    const dx = ptr.x - p0.x, dy = ptr.y - p0.y, dist = Math.hypot(dx, dy);
    if (!moved) {
      if (dist < 5) return;
      moved = true; el.classList.remove("pressed");
      el._drag = true; el._unpeek();
      raise(el);
      el.classList.remove("slap", "nudge"); el.classList.add("peel");
      el.style.setProperty("--peel", "0%"); el.style.setProperty("--k", 1);
      gather();
    }
    if (free) return;
    const ux = dx / dist, uy = dy / dist;
    n = { x: ux * Math.cos(turn) - uy * Math.sin(turn), y: ux * Math.sin(turn) + uy * Math.cos(turn) };
    reach = reachOf(el, n); adv = (dist - 5) * 0.9;
    const z = Math.floor(adv / 5); if (z !== lastZ) { lastZ = z; sfx.zip(adv / (reach * 2)); }
    draw();
    if (adv >= reach * 2 * PEEL_AT) comeOff();
  };
  const up = () => {
    removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
    el.classList.remove("pressed");
    if (!moved) {
      if (el.dataset.app) focus(el);
      else { el.classList.remove("nudge"); void el.offsetWidth; el.classList.add("nudge"); }
      return;
    }
    el._rolling = true;
    el._settle = done; // what is left to do, at once, if it is taken again before it has settled
    if (!free) { el._stop = tween(adv, 0, 220, (v) => { adv = v; draw(); }, () => { done(); sfx.slap(1.5, 0.45); }); return; }
    cancelAnimationFrame(raf);
    const speed = performance.now() - seen.t > 80 ? 0 : Math.hypot(vel.x, vel.y); // px per ms, as it left the hand
    const down = () => { // pressed down, on the mat or on another sticker
      el.classList.remove("lifted"); el.style.rotate = "";
      const t = +rnd(-9, 9).toFixed(1);
      const dT = t - el._t;
      el.style.setProperty("--t", t + "deg"); el._t = t;
      for (const r of stack) { // the stack turns with it, about its middle, and is pressed down with it
        const o = rot(r, dT), nt = +(r.p._t + dT).toFixed(1); r.x = o.x; r.y = o.y;
        r.p._t = nt; r.p.style.setProperty("--t", nt + "deg"); r.p.style.rotate = ""; r.p.classList.remove("lifted");
        r.p.style.left = ((pos.x + o.x) / G.W) * 100 + "%"; r.p.style.top = ((pos.y + o.y) / G.H) * 100 + "%";
        void r.p.offsetWidth; r.p.classList.add("slap");
      }
      if (flap) { flap.style.setProperty("--t", t + "deg"); flap.style.rotate = ""; }
      el._settle = done; el._stop = tween(adv, 0, 120, (v) => { adv = v; draw(); }, done);
      const base = under(el, pos.x, pos.y);
      el._on = base;
      if (base) { land(el, 1.6, 0.8); base.classList.remove("slap", "nudge"); void base.offsetWidth; base.classList.add("nudge"); }
      else land(el, rnd(0.9, 1.2), clamp(0.75 + speed * 0.3, 0.75, 1.5));
    };
    if (speed < 0.45 || reduce) { down(); return; }
    // thrown: it slides on a little way and turns as it goes
    const far = Math.min(speed * 190, 420), m = s * 0.45, from = { ...pos }, sw = swing, spin = clamp(vel.x * 14, -22, 22);
    const to = { x: clamp(from.x + (vel.x / speed) * far, m, G.W - m), y: clamp(from.y + (vel.y / speed) * far, m, G.H - m) };
    el._settle = () => { el.classList.remove("lifted"); el.style.rotate = ""; el._on = null; done(); };
    el._stop = tween(0, 1, 260 + far * 0.5, (k) => {
      const x = from.x + (to.x - from.x) * k, y = from.y + (to.y - from.y) * k;
      pos = { x, y };
      el.style.left = (x / G.W) * 100 + "%"; el.style.top = (y / G.H) * 100 + "%";
      el.style.rotate = (sw * (1 - k) + spin * k).toFixed(2) + "deg";
      place();
      adv += (0 - adv) * 0.2; draw();
    }, down);
  };
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
};
// Hovering one: the edge nearest the pointer lifts a little, and follows the pointer round.
const peek = (el) => {
  const P = el._parts;
  let n = null, to = null, adv = 0, target = 0, raf = 0, tick = 0;
  const step = (now) => {
    raf = 0;
    const dt = clamp(now - (tick || now - 16.7), 1, 50); tick = now;
    if (el._drag || el === focused || state !== "open") { adv = target = 0; n = null; return; }
    adv += (target - adv) * mix(0.22, dt);
    if (!n) n = to; else { const q = mix(0.25, dt), x = n.x + (to.x - n.x) * q, y = n.y + (to.y - n.y) * q, l = Math.hypot(x, y) || 1; n = { x: x / l, y: y / l }; }
    if (target === 0 && adv < 0.6) { flat(P); n = null; adv = 0; tick = 0; return; }
    const s = el._s, at = adv - reachOf(el, n);
    fold(P, { x: s / 2 + n.x * at, y: s / 2 + n.y * at }, n, -s * 2, s * 3);
    raf = requestAnimationFrame(step);
  };
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || el._drag || el._rolling || el === focused || state !== "open" || busy || reduce) return;
    const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy), a = (-el._t * Math.PI) / 180;
    if (d > el._s * 0.1) to = { x: (-dx * Math.cos(a) + dy * Math.sin(a)) / d, y: (-dx * Math.sin(a) - dy * Math.cos(a)) / d }; // from the pointer toward the middle
    else if (!to) to = { x: -0.707, y: -0.707 };
    target = el._s * (el._round ? 0.14 : 0.1); // a peek: a tenth of it, no more
    if (!raf) raf = requestAnimationFrame(step);
  });
  el.addEventListener("pointerleave", () => { target = 0; if (!raf && adv) raf = requestAnimationFrame(step); });
  el._unpeek = () => { cancelAnimationFrame(raf); raf = 0; adv = target = 0; n = null; tick = 0; };
};
for (const el of pieces) {
  peek(el);
  el.addEventListener("pointerdown", (e) => {
    if (state !== "open" || busy || el._air || e.button > 0) return;
    if (el._rolling) { el._stop?.(); el._settle?.(); } // taken again before it had settled
    if (el === focused) { // a finger on the lifted sticker turns it in the light
      if (e.pointerType !== "mouse") { el._touch = true; try { el.setPointerCapture(e.pointerId); } catch {} lean(e); }
      e.preventDefault(); peelOffCard(el, e);
      return;
    }
    peelDrag(el, e);
  });
  const end = () => { if (el._touch) { el._touch = false; if (el === focused) still(el); } };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  el.addEventListener("click", (e) => { if (e.detail === 0 && el.dataset.app) focus(el, true); }); // keyboard
}

/* ── the edges of the page ── */
// The empty bag is a button once the pack is open.
const bagBtn = document.createElement("button");
bagBtn.type = "button"; bagBtn.id = "repack"; bagBtn.setAttribute("aria-label", "Put the stickers back in the pack");
// It is a part of the pack like the others (.pk), so it lies exactly over the bag, tilt and all, wherever the bag is.
bagBtn.className = "pk"; bagBtn.style.display = "none";
$(".pk-front").after(bagBtn);
bagBtn._s = 1; bagBtn._t = ROT; pkBag.push(bagBtn);   // laid out and moved with the bag
bagBtn.addEventListener("click", repack);
bagBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !busy && !spilling) { stage.classList.add("bag-up"); sfx.crinkle(2); } });
bagBtn.addEventListener("pointerleave", () => stage.classList.remove("bag-up"));
bagBtn.addEventListener("click", () => stage.classList.remove("bag-up"));
new MutationObserver(() => { bagBtn.style.display = stage.classList.contains("opened") ? "block" : "none"; }).observe(stage, { attributes: true, attributeFilter: ["class"] });

const soundBtn = $("#sound");
const drawSound = () => { soundBtn.innerHTML = `${icon(sfx.on ? "volume-high" : "volume-slash")} Sound ${sfx.on ? "on" : "off"}`; soundBtn.setAttribute("aria-pressed", sfx.on); };
soundBtn.addEventListener("click", () => { sfx.on = !sfx.on; drawSound(); if (sfx.on) sfx.slap(1.2); });
drawSound();

const ROLLS = { green: "#1d6b52", black: "#26272b", grey: "#c5d0d4" };
$("#rolls").innerHTML = Object.entries(ROLLS).map(([k, c]) => `<button type="button" data-roll="${k}" style="background:${c}" aria-label="${k} mat" aria-pressed="${k === "green"}"></button>`).join("");
$("#rolls").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  document.documentElement.dataset.bg = b.dataset.roll;
  for (const o of $("#rolls").children) o.setAttribute("aria-pressed", o === b);
});

$("#list").innerHTML = APPS.map((a) => `<li>${a.name} (${a.kind}${a.status ? ", " + a.status : ""}). ${a.line} ${a.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join(" ")}</li>`).join("");

layout();
addEventListener("resize", () => {
  if (state !== "open" || busy || reduce) { layout(); return; }
  const movers = [pkTop, ...pkBag], before = movers.map(snap);
  movers.forEach((el) => el._rz?.cancel());
  layout();
  movers.forEach((el, i) => { el._rz = fly(el, before[i], { duration: 260, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }); });
});
// A link can point at one sticker (…/#horizon) or at the opened pack (…/#open).
const want = location.hash.slice(1);
// Arriving from the pack on muhraufan.com (…/?from=home#open): that page flew its pack to exactly where this one lies,
// so this one holds still until its pictures are in, then tears. And there is a way back.
const FROM_HOME = new URLSearchParams(location.search).get("from") === "home";
if (FROM_HOME) {
  const here = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), ref = document.referrer;
  const home = here && /^http:\/\/(localhost|127\.0\.0\.1):/.test(ref) ? new URL(ref).origin + "/" : "https://muhraufan.com/";
  const back = document.createElement("a");
  back.id = "home"; back.href = home; back.innerHTML = `${icon("arrow-right")}muhraufan.com`;
  back.setAttribute("aria-label", "Back to muhraufan.com");
  // Going back in history, when that is where we came from, returns the page as it was left, at the same scroll.
  back.addEventListener("click", (e) => { if (ref && ref.startsWith(home) && history.length > 1 && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); history.back(); } });
  stage.append(back);
  document.documentElement.classList.add("from-home");
}
if (want === "open" && FROM_HOME && !reduce) {
  rig.classList.remove("sway");
  const go = () => tearByItself();
  if (document.readyState === "complete") go(); else { const t = setTimeout(go, 1200); addEventListener("load", () => { clearTimeout(t); go(); }, { once: true }); }
} else if (want === "open" || byId[want]) {
  tearByItself();
  if (byId[want]) { const it = pieces.find((p) => p.dataset.app === want), go = () => (busy || auto || it._air || state !== "open" ? setTimeout(go, 120) : focus(it)); setTimeout(go, 400); }
}
// For checking the motion by hand: __pack.open(), __pack.pull(0.3), __pack.focus("horizon"), __pack.repack().
window.__pack = { open: tearByItself, pull: (f, up = 0) => { startTear(); return drawPull(f * (G.pw - tabAt().x), -up * G.pw); }, focus: (id) => focus(pieces.find((p) => p.dataset.app === id)), unfocus, repack };
