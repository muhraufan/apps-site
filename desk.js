// The other things on the desk, beside the sticker pack: a label maker that makes a sticker of your own
// words, and a postcard to Raufan that any sticker can be stuck on. pack.js owns the stickers; this file
// asks it for what it needs through window.__pack.

(() => {
  const P = window.__pack, stage = document.querySelector("#stage"), rig = document.querySelector("#rig");
  if (!P || new URLSearchParams(location.search).has("shot")) return;
  const $ = (s, el = document) => el.querySelector(s);
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const ready = () => P.state === "open" && !P.busy && !P.focused;

  /* ── the label maker ──────────────────────────────────────────────────────────
     An embossing label maker: turn the wheel to a letter, squeeze the handle to press it into the tape,
     cut the strip off. Typing does the same thing faster. */
  const CHARS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ♥!?&. "], STEP = 360 / CHARS.length;
  const machine = (live) => `
    <div class="lm">
      <div class="lm-strip"></div><i class="lm-mouth"></i>
      <button class="lm-handle" type="button" ${live ? 'aria-label="Squeeze: press this letter into the tape"' : 'tabindex="-1"'}><b>SQUEEZE</b></button>
      <div class="lm-body">
        <div class="lm-wheel"${live ? ' role="group" aria-label="Letter wheel"' : ""}>
          <div class="lm-disc">${CHARS.map((c, i) => `<button class="lm-ch" type="button" tabindex="-1" style="--r:${(i * STEP).toFixed(2)}deg" data-i="${i}" aria-label="${c === " " ? "space" : c}">${c === " " ? "␣" : c}</button>`).join("")}</div>
          <i class="lm-index"></i><div class="lm-hub"><b>A</b></div>
        </div>
        <button class="lm-cut" type="button" ${live ? 'aria-label="Cut the label off"' : 'tabindex="-1"'}><b>CUT</b></button>
        <div class="lm-tapes"${live ? ' role="group" aria-label="Tape colour"' : ""}>${Object.entries(P.TAPES).map(([k, c]) => `<button type="button" data-tape="${k}" style="--c:${c}" aria-label="${k} tape" aria-pressed="${k === "red"}" ${live ? "" : 'tabindex="-1"'}></button>`).join("")}</div>
        <span class="lm-plate">LABEL<br>CO.</span>
      </div>
    </div>`;

  const lmPeek = document.createElement("button");
  lmPeek.type = "button"; lmPeek.id = "lm-peek"; lmPeek.className = "desk-peek"; lmPeek.setAttribute("aria-label", "Make a label");
  lmPeek.innerHTML = machine(false) + `<span class="tip">Make a label</span>`;
  const bench = document.createElement("div");
  bench.id = "bench"; bench.setAttribute("role", "dialog"); bench.setAttribute("aria-modal", "true"); bench.setAttribute("aria-label", "Label maker");
  bench.innerHTML = `<button class="shut" type="button" aria-label="Put the label maker down">${icon("xmark")}</button>${machine(true)}<p class="how">Turn the wheel and squeeze. Or just type.<span></span></p>`;
  stage.append(lmPeek, bench);
  const lm = $(".lm", bench), wheel = $(".lm-wheel", lm), disc = $(".lm-disc", lm), hub = $(".lm-hub", lm), strip = $(".lm-strip", lm), handle = $(".lm-handle", lm), count = $(".how span", bench);

  let text = "", tape = "red", ang = 0, at = 0;
  const idxOf = (a) => ((Math.round(-a / STEP) % CHARS.length) + CHARS.length) % CHARS.length;
  const showAt = () => { $("b", hub).textContent = CHARS[at] === " " ? "␣" : CHARS[at]; };
  const turnTo = (a, sound = true) => {
    ang = a; disc.style.setProperty("--a", a.toFixed(2) + "deg");
    const i = idxOf(a); if (i !== at) { at = i; showAt(); if (sound) { sfx.detent(); buzz(2); } }
  };
  const spinTo = (i) => { let d = ((-i * STEP - ang) % 360 + 540) % 360 - 180; turnTo(ang + d); }; // the short way round
  const drawStrip = () => {
    strip.innerHTML = [...text].map((c) => `<span>${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
    count.textContent = `${[...text].length} / ${P.LABEL_MAX}`;
  };
  const say = (el, cls, ms) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); };
  const press = () => {
    if ([...text].length >= P.LABEL_MAX) { say(lm, "nope", 300); return; }
    text += CHARS[at]; drawStrip();
    say(handle, "press", 110); say(hub, "hit", 160); sfx.emboss(); buzz(8);
  };
  const back = () => { if (!text) return; text = [...text].slice(0, -1).join(""); drawStrip(); sfx.detent(); };
  const setTape = (k) => { tape = k; lm.style.setProperty("--tape", P.TAPES[k]); $(".lm", lmPeek).style.setProperty("--tape", P.TAPES[k]); for (const b of lm.querySelectorAll(".lm-tapes button")) b.setAttribute("aria-pressed", b.dataset.tape === k); };

  let benchOn = false;
  const openBench = () => {
    if (!ready() || benchOn) return;
    benchOn = true; text = ""; drawStrip();
    { // it comes from where the small one lies at the edge, and goes back there
      const small = $(".lm", lmPeek), r = small.getBoundingClientRect();
      lm.style.transition = "none"; // it starts at the edge, it does not travel there first
      lm.style.setProperty("--fx", (r.left + r.width / 2 - (lm.offsetLeft + lm.offsetWidth / 2)).toFixed(1) + "px");
      lm.style.setProperty("--fy", (r.top + r.height / 2 - (lm.offsetTop + lm.offsetHeight / 2)).toFixed(1) + "px");
      lm.style.setProperty("--fk", (parseFloat(getComputedStyle(small).fontSize) / parseFloat(getComputedStyle(lm).fontSize) || 0.4).toFixed(3));
      void lm.offsetWidth; lm.style.transition = "";
    }
    bench.classList.add("on"); stage.classList.add("bench-on"); sfx.lift();
    setTimeout(() => handle.focus({ preventScroll: true }), 60);
  };
  const closeBench = (quiet) => { if (!benchOn) return; benchOn = false; bench.classList.remove("on"); stage.classList.remove("bench-on"); if (!quiet) lmPeek.focus({ preventScroll: true }); };
  const cut = () => {
    const made = P.labelText(text).replace(/ +$/, "").replace(/^ +/, "");
    if (!made) { say(lm, "nope", 300); return; }
    const r = strip.getBoundingClientRect(), G = P.G, w = P.labelSVG(made, tape).w;
    sfx.snip(); buzz(10);
    closeBench(true);
    const x = clamp(G.W / 2 + rnd(-90, 90), 120, G.W - 120), y = clamp(G.H * 0.5 + rnd(-70, 50), 120, G.H - 120);
    const el = P.addLabel(made, tape, x, y);
    const from = { x: r.left + r.width / 2, y: r.top + r.height / 2, s: (r.width / (w / 100)) || el._s, t: 0 };
    el._air = true;
    const done = () => { el._air = false; P.land(el, 1.3); };
    if (reduce()) done(); else P.fly(el, from, { duration: 560, delay: 90, hop: 34, spin: 0 }).finished.then(done, done);
    const kept = store.get("pack.labels", []).concat([{ text: made, tape, x: +(x / G.W * 100).toFixed(1), y: +(y / G.H * 100).toFixed(1), t: +el._t.toFixed(1) }]).slice(-8);
    store.set("pack.labels", kept);
    text = "";
  };

  lmPeek.addEventListener("click", openBench);
  $(".shut", bench).addEventListener("click", () => closeBench());
  bench.addEventListener("pointerdown", (e) => { if (e.target === bench) closeBench(); });
  handle.addEventListener("click", press);
  $(".lm-cut", lm).addEventListener("click", cut);
  $(".lm-tapes", lm).addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { setTape(b.dataset.tape); sfx.detent(); } });
  wheel.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    e.preventDefault();
    const r = wheel.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, a0 = ang, tapped = e.target.closest(".lm-ch");
    const angle = (ev) => (Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180) / Math.PI;
    let last = angle(e), sum = 0, moved = false;
    const move = (ev) => {
      const now = angle(ev); let d = now - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = now; sum += d;
      if (!moved && Math.abs(sum) < 2.5 && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 5) return;
      moved = true; wheel.classList.add("drag"); turnTo(a0 + sum);
    };
    const up = () => {
      removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
      wheel.classList.remove("drag");
      if (moved) turnTo(Math.round(ang / STEP) * STEP, false); // it settles on the nearest letter
      else if (tapped) spinTo(+tapped.dataset.i);
    };
    addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  });
  addEventListener("keydown", (e) => {
    if (!benchOn || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") { closeBench(); e.stopImmediatePropagation(); return; }
    if (e.key === "Backspace") { back(); e.preventDefault(); return; }
    if (e.key === "Enter") { if (e.target.closest?.(".shut, .lm-tapes")) return; cut(); e.preventDefault(); return; }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { spinTo((at + (e.key === "ArrowRight" ? 1 : -1) + CHARS.length) % CHARS.length); e.preventDefault(); return; }
    if (e.key === "Tab") { // it is in the hand: the keys stay with it
      const f = [...bench.querySelectorAll("button:not([tabindex='-1'])")], i = f.indexOf(document.activeElement);
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); e.preventDefault(); return;
    }
    const c = e.key === " " ? " " : e.key.toUpperCase(), i = CHARS.indexOf(c);
    if (e.key.length !== 1 || i < 0) return;
    if (c === " " && e.target.closest?.("button") && e.target !== handle) return; // space on a button presses that button
    e.preventDefault(); spinTo(i); press();
  }, true);
  setTape("red"); showAt(); drawStrip();
  // A label can be thrown away: drag it back onto the label maker. It leaves the mat and is no longer kept for the next visit.
  { let lab = null, x0 = 0, y0 = 0; const tipEl = $(".tip", lmPeek);
    const overMaker = (e) => { const b = lmPeek.getBoundingClientRect(); return e.clientX < b.right + 36 && e.clientY > b.top - 30 && e.clientY < b.bottom + 30; }; // by the finger: the mat keeps the label itself from going that far
    const stop = () => { lab = null; stage.classList.remove("lm-bin", "lm-over"); tipEl.textContent = "Make a label"; };
    addEventListener("pointerdown", (e) => { const el = e.target.closest && e.target.closest(".label"); if (el && P.pieces.includes(el)) { lab = el; x0 = e.clientX; y0 = e.clientY; } }, true);
    addEventListener("pointermove", (e) => {
      if (!lab) return;
      if (!stage.classList.contains("lm-bin")) { if (Math.hypot(e.clientX - x0, e.clientY - y0) < 10) return; stage.classList.add("lm-bin"); tipEl.textContent = "Drop it here to throw it away"; }
      stage.classList.toggle("lm-over", overMaker(e));
    }, true);
    const up = (e) => {
      const el = lab, bin = el && stage.classList.contains("lm-bin") && overMaker(e); stop();
      if (!bin) return;
      setTimeout(() => { // after the pack has let go of it
        const i = P.pieces.indexOf(el); if (i < 0) return; P.pieces.splice(i, 1);
        const kept = store.get("pack.labels", []), k = kept.findIndex((l) => P.labelText(l.text) === el.dataset.label && l.tape === el.dataset.tape);
        if (k >= 0) { kept.splice(k, 1); store.set("pack.labels", kept); }
        sfx.snip(); buzz(8); el.style.pointerEvents = "none"; el.getAnimations().forEach((a) => a.cancel());
        const b = lmPeek.getBoundingClientRect(), a = el.getBoundingClientRect(), dx = b.left + b.width * 0.3 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
        if (reduce()) { el.remove(); return; }
        el.animate([{ translate: "0 0", scale: 1, opacity: 1 }, { translate: `${dx}px ${dy}px`, scale: 0.3, opacity: 0 }], { duration: 240, easing: "cubic-bezier(0.4, 0, 0.8, 0.4)", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
      }, 0);
    };
    addEventListener("pointerup", up, true); addEventListener("pointercancel", stop, true);
  }
  // the labels made on earlier visits are in the pack with the rest
  for (const l of store.get("pack.labels", [])) { const G = P.G, t = P.labelText(l.text); if (t && P.TAPES[l.tape]) P.addLabel(t, l.tape, (l.x / 100) * G.W, (l.y / 100) * G.H, l.t || 0); }

  /* ── the postcard ─────────────────────────────────────────────────────────────
     The back of the postcard on muhraufan.com: a short note, a signature, who it is from. It lies on the
     mat with the stickers, so any of them can be stuck on it. Posting it sends it to the same guestbook. */
  const PAPER = "#f3ebdd", INK = "#2a2827";
  const pcPeek = document.createElement("button");
  pcPeek.type = "button"; pcPeek.id = "pc-peek"; pcPeek.className = "desk-peek"; pcPeek.setAttribute("aria-label", "Write Raufan a postcard");
  // the stack shows the writing side, the side that says "postcard": ruled lines, a stamp box, an address line
  const front = `<span class="cf-back"><b></b><b></b><b></b><u></u><em></em><s></s></span>`;
  pcPeek.innerHTML = `<span class="pc-stack"><i></i><i></i><i class="pc-top">${front}</i></span><span class="tip">Write me a postcard</span>`;
  const card = document.createElement("form");
  card.id = "card"; card.noValidate = true; card.setAttribute("aria-label", "A postcard to Raufan");
  const RING = "M 95 40 m -24 0 a 24 24 0 1 1 48 0 a 24 24 0 1 1 -48 0";
  card.innerHTML = `
    <div class="card-paper">
      <div class="c-body">
        <div class="c-left">
          <label class="c-msg"><span class="c-lab">Message</span><textarea class="c-hand" name="message" rows="3" maxlength="60" placeholder="Leave a short note"></textarea></label>
          <div class="c-sig"><canvas aria-label="Signature"></canvas><span class="c-lab">Signature</span><button class="c-clear" type="button">Clear</button></div>
          <label class="c-from"><span class="c-lab">From</span><input class="c-hand" name="name" autocomplete="name" maxlength="40" placeholder="Your name" enterkeyhint="done"></label>
        </div>
        <i class="c-rule"></i>
        <div class="c-right">
          <div class="c-mark"><span class="c-box">Stickers<br>welcome</span>
            <svg class="c-pm" viewBox="58 3 74 74" aria-hidden="true"><defs><path id="c-ring" d="${RING}"/></defs>
              <g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="95" cy="40" r="31"/><circle cx="95" cy="40" r="18.5" stroke-width="1"/></g>
              <text font-size="6.6" fill="currentColor"><textPath href="#c-ring" startOffset="0" textLength="148" lengthAdjust="spacing">APPS.MUHRAUFAN.COM · STICKERS · </textPath></text>
              <text class="c-date" x="95" y="43" text-anchor="middle" font-size="9" letter-spacing=".5" fill="currentColor"></text></svg>
          </div>
          <div class="c-to"><span class="c-lab">To</span><span class="c-toname c-hand">Raufan</span></div>
        </div>
      </div>
    </div>
    <div class="card-actions"><button class="c-back" type="button">Put it back</button><p class="c-say" aria-live="polite"></p><button class="c-post" type="submit" disabled>Post it</button></div>`;
  const posted = document.createElement("p"); posted.id = "posted"; posted.setAttribute("aria-live", "polite");
  stage.append(pcPeek, posted); rig.insertBefore(card, $(".pk-front"));
  const paper = $(".card-paper", card), msg = $("textarea", card), from = $(".c-from input", card), sigBox = $(".c-sig", card), cv = $("canvas", card), postBtn = $(".c-post", card), sayEl = $(".c-say", card);

  let cardOut = false, sending = false, strokes = [];
  const cardBox = () => paper.getBoundingClientRect();
  const mid = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const z = (el) => +el.style.zIndex || 0;
  // what is stuck on the card: every sticker lying on it (its middle on the paper, and above it), and what lies on those
  const onCard = () => {
    const b = cardBox(), out = [];
    for (const p of P.pieces) { const c = mid(p); if (z(p) > z(card) && c.x > b.left && c.x < b.right && c.y > b.top && c.y < b.bottom) out.push(p); }
    for (const p of [...out]) for (const q of P.ridersOf(p)) if (!out.includes(q)) out.push(q);
    return out;
  };
  const sizeCard = () => { const G = P.G, cw = G.W <= 700 ? Math.min(G.W * 0.92, 400) : clamp(G.W * 0.36, 380, 520); card.style.setProperty("--cw", cw.toFixed(0) + "px"); return cw; };
  const drawSig = () => {
    const w = cv.offsetWidth, h = cv.offsetHeight, d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    const x = cv.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
    x.lineWidth = 1.8; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = INK;
    for (const s of strokes) { x.beginPath(); s.forEach(([px, py], i) => (i ? x.lineTo(px * w, py * h) : x.moveTo(px * w, py * h))); if (s.length === 1) x.lineTo(s[0][0] * w + 0.1, s[0][1] * h); x.stroke(); }
    sigBox.classList.toggle("has", strokes.length > 0);
  };
  const sigPNG = () => { // as muhraufan.com sends it: the strokes alone, at twice the size
    if (!strokes.length) return null;
    const w = cv.offsetWidth, h = cv.offsetHeight, c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * 2)); c.height = Math.max(1, Math.round(h * 2));
    const x = c.getContext("2d"); x.scale(2, 2); x.lineWidth = 1.8; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = INK;
    for (const s of strokes) { x.beginPath(); s.forEach(([px, py], i) => (i ? x.lineTo(px * w, py * h) : x.moveTo(px * w, py * h))); x.stroke(); }
    return c.toDataURL("image/png");
  };
  let marks = []; // hanko prints on the card
  const check = () => { postBtn.disabled = sending || !(msg.value.trim() || strokes.length || onCard().length || marks.length); };

  const takeCard = () => {
    if (cardOut) { paper.animate([{ rotate: "0deg" }, { rotate: "-1.5deg" }, { rotate: "1deg" }, { rotate: "0deg" }], { duration: 300, easing: "ease-out" }); return; }
    if (!ready()) return;
    const G = P.G, cw = sizeCard(), ch = cw * 0.75, turning = !!flight; // turning: it was on its way back to the stack
    cardOut = true; stage.classList.add("card-out"); card.classList.add("out"); card.classList.remove("posted", "going");
    if (!turning) { card.style.left = "50%"; card.style.top = ((G.W <= 700 ? Math.max(G.H * 0.44, ch / 2 + 150) : G.H * 0.5) / G.H) * 100 + "%"; }
    card.style.zIndex = P.nextZ();
    sayEl.textContent = ""; sfx.lift(); drawSig(); check();
    if (!reduce()) carry(true);
  };
  // Between the stack and the mat the card is lifted and carried: off the stack, up, and down flat. There is only ever
  // one flight: asked to go the other way while it is in the air, it turns round from where it is.
  let flight = null;
  const carry = (toMat) => {
    const G = P.G, cw = parseFloat(card.style.getPropertyValue("--cw")) || 440, st = $(".pc-stack", pcPeek);
    const home = { x: (parseFloat(card.style.left) / 100) * G.W, y: (parseFloat(card.style.top) / 100) * G.H };            // where the card lies on the mat
    const pile = { x: pcPeek.offsetLeft + st.offsetLeft + st.offsetWidth / 2, y: pcPeek.offsetTop + st.offsetTop + st.offsetHeight / 2 }; // the stack, at rest
    const dx = pile.x - home.x, dy = pile.y - home.y, k = st.offsetWidth / cw;
    const onPile = { translate: `${dx.toFixed(1)}px ${dy.toFixed(1)}px`, scale: String(+k.toFixed(4)), rotate: "-5deg" }, onMat = { translate: "0px 0px", scale: "1", rotate: "0deg" };
    const over = { translate: `${(dx * 0.52).toFixed(1)}px ${(dy * 0.5 - 26).toFixed(1)}px`, scale: String(+Math.max(k, 1.1).toFixed(4)), rotate: "4deg", offset: toMat ? 0.55 : 0.45 };
    let frames = toMat ? [onPile, over, onMat] : [onMat, over, onPile], dur = toMat ? 640 : 460;
    if (flight) { const cs = getComputedStyle(card), now = { translate: cs.translate, scale: cs.scale, rotate: cs.rotate }; flight.cancel(); frames = [now, toMat ? onMat : onPile]; dur = toMat ? 380 : 320; }
    const a = flight = card.animate(frames, { duration: dur, easing: toMat ? "cubic-bezier(0.3, 0.1, 0.2, 1)" : "cubic-bezier(0.4, 0, 0.3, 1)" });
    a.finished.then(() => {
      if (flight !== a) return; flight = null;
      if (toMat) { sfx.slap(0.7, 0.6); return; }
      card.classList.remove("out", "posted", "going");
      pcPeek.animate([{ translate: "0 0" }, { translate: "0 7px" }, { translate: "0 0" }], { duration: 260, easing: "ease-out" }); sfx.slap(0.5, 0.8);
    }, () => {});
  };
  const putBack = (gone) => {
    if (!cardOut) return;
    cardOut = false; stage.classList.remove("card-out");
    if (gone || reduce()) { if (flight) { const f = flight; flight = null; f.cancel(); } card.classList.remove("out", "posted", "going"); return; }
    sfx.lift(); card.classList.add("going");
    carry(false);
  };
  const clearCard = () => { card.reset(); strokes = []; drawSig(); wipeMarks(); check(); };

  // the card is moved by its paper; what is stuck on it goes with it
  paper.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || sending || e.target.closest("textarea, input, canvas, button")) return;
    e.preventDefault(); document.activeElement?.blur?.();
    const G = P.G, riders = onCard(), start = { x: e.clientX, y: e.clientY };
    const c0 = { x: parseFloat(card.style.left), y: parseFloat(card.style.top) }, r0 = riders.map((p) => ({ p, x: parseFloat(p.style.left), y: parseFloat(p.style.top) }));
    card.classList.add("held");
    const move = (ev) => {
      const b = cardBox(), lim = (v, lo, hi) => clamp(v, lo, Math.max(lo, hi));
      const dx = lim(ev.clientX - start.x, 40 - (c0.x / 100) * G.W - b.width / 2, G.W - 40 - (c0.x / 100) * G.W + b.width / 2), dy = lim(ev.clientY - start.y, 40 - (c0.y / 100) * G.H - b.height / 2, G.H - 40 - (c0.y / 100) * G.H + b.height / 2);
      card.style.left = c0.x + (dx / G.W) * 100 + "%"; card.style.top = c0.y + (dy / G.H) * 100 + "%";
      for (const r of r0) { r.p.style.left = r.x + (dx / G.W) * 100 + "%"; r.p.style.top = r.y + (dy / G.H) * 100 + "%"; }
    };
    const up = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); card.classList.remove("held"); };
    addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  });
  // signing: a pencil line, kept as fractions of the box so it survives a resize
  cv.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || sending) return;
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch {}
    const r = cv.getBoundingClientRect(), pt = (ev) => [clamp((ev.clientX - r.left) / r.width, 0, 1), clamp((ev.clientY - r.top) / r.height, 0, 1)];
    const s = [pt(e)]; strokes.push(s); drawSig();
    let n = 0;
    const move = (ev) => { s.push(pt(ev)); drawSig(); if (++n % 4 === 0) sfx.scratch(); };
    const up = () => { cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up); check(); };
    cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  });
  $(".c-clear", card).addEventListener("click", () => { strokes = []; drawSig(); check(); });
  msg.addEventListener("input", check);
  msg.addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); }); // three ruled lines, no blank ones
  addEventListener("pointerup", () => { if (cardOut) setTimeout(check, 400); }); // a sticker may just have been put on it, or taken off
  pcPeek.addEventListener("click", takeCard);
  $(".c-back", card).addEventListener("click", () => putBack());
  addEventListener("keydown", (e) => { if (e.key === "Escape" && cardOut && !benchOn && !sending && card.contains(document.activeElement)) document.activeElement.blur(); });

  // What a sticker on the card is, and where: x and y are its middle as a share of the card, s its size as a share of the card's width.
  const describe = (p, b) => {
    const c = mid(p), d = { x: +((c.x - b.left) / b.width).toFixed(3), y: +((c.y - b.top) / b.height).toFixed(3), r: Math.round(p._t), s: +(p._s / b.width).toFixed(3) };
    if (p._ink && p._ink.length) d.on = p._ink;
    if (p.dataset.app) return { k: "app", id: p.dataset.app, ...d };
    if (p.dataset.mini) return { k: "mini", id: p.dataset.mini, ...d };
    if (p.dataset.label) return { k: "label", text: p.dataset.label, tape: p.dataset.tape, ...d };
    if (p.dataset.word) return { k: "word", id: p.dataset.word, ...d };
    return null;
  };
  // Where a posted card goes: the guestbook muhraufan.com keeps (the same table its own postcard writes to, with the same public key),
  // plus the stickers. ?dry keeps the card on this device, for trying things out.
  const BOOK = "https://dbvaqcorhfqvyyvqyoql.supabase.co/rest/v1/guestbook_entries", KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRidmFxY29yaGZxdnl5dnF5b3FsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4NTE4MjEsImV4cCI6MjA5MTQyNzgyMX0.mDAK8f41sJVrnRx-h6Tqbw1RRUrEbWUIdlLThb_pSEk";
  const DRY = new URLSearchParams(location.search).has("dry") || ["localhost", "127.0.0.1"].includes(location.hostname) && !new URLSearchParams(location.search).has("live");
  // The shelf: every card that has been sent sits on muhraufan.com. A paper tag hanging by the stack leads there, and says how many.
  const SHELF = "https://muhraufan.com/cards.html";
  const tag = document.createElement("a"); tag.id = "shelf-tag"; tag.href = SHELF; tag.target = "_blank"; tag.rel = "noopener";
  tag.setAttribute("aria-label", "See the postcards people have sent, on muhraufan.com");
  tag.innerHTML = `<svg viewBox="0 0 84 108" aria-hidden="true"><path d="M22 1.5H62L82.5 22V100a6.5 6.5 0 0 1-6.5 6.5H8A6.5 6.5 0 0 1 1.5 100V22Z" fill="#f1dfb6" stroke="#17150f" stroke-width="1.5" stroke-linejoin="round"/><circle cx="42" cy="17" r="8.5" fill="#d9573f" stroke="#17150f" stroke-width="1.25"/><circle cx="42" cy="17" r="3.6" fill="#17150f"/></svg>
    <span class="st-k">Postcard shelf</span><b class="st-n"></b><span class="st-go"><i>See the cards</i> ${icon("arrow-up-right")}</span>`;
  stage.append(tag);
  let shelfN = 0;
  // one damped swing on its string, then back to rest: on hover, and when a card has just gone to the shelf
  const swing = (a, force) => {
    if (reduce() || !tag.classList.contains("ready") || (!force && tag._sw && tag._sw.playState === "running")) return;
    if (tag._sw) tag._sw.cancel();
    tag._sw = tag.animate([{ rotate: "5deg" }, { rotate: `${5 - a}deg`, offset: 0.22 }, { rotate: `${5 + a * 0.55}deg`, offset: 0.5 }, { rotate: `${5 - a * 0.25}deg`, offset: 0.75 }, { rotate: "5deg" }], { duration: 900, easing: "ease-in-out" });
  };
  tag.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && stage.classList.contains("opened")) swing(8); });
  setTimeout(() => tag.classList.add("ready"), 800); // it waits for its number, but not for long
  const setCount = (n) => { shelfN = n; $(".st-n", tag).textContent = n; $(".st-go i", tag).textContent = n === 1 ? "card sent" : "cards sent"; tag.classList.add("counted"); };
  fetch(BOOK + "?select=id", { method: "HEAD", headers: { apikey: KEY, Authorization: "Bearer " + KEY, Prefer: "count=exact", Range: "0-0" } })
    .then((r) => { const n = parseInt((r.headers.get("content-range") || "").split("/")[1], 10); if (n > 0) setCount(n); tag.classList.add("ready"); }).catch(() => tag.classList.add("ready"));

  const send = (entry) => {
    if (DRY) return new Promise((res) => setTimeout(() => { window.__desk.last = entry; res({ id: "dry-" + Date.now(), ...entry }); }, 450));
    const row = { name: entry.name, message: entry.message || null, signature_data: entry.drawData, card_color: entry.cardColor, pattern: null, stickers: entry.stickers.length ? entry.stickers : null, created_at: new Date().toISOString() };
    return fetch(BOOK, { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify(row) })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("guestbook " + r.status)))).then((rows) => rows[0] || null);
  };

  card.addEventListener("submit", (e) => {
    e.preventDefault();
    if (sending || postBtn.disabled) return;
    document.activeElement?.blur?.();
    const b = cardBox(), stuck = onCard().sort((p, q) => z(p) - z(q)), now = new Date();
    const entry = { name: from.value.trim(), message: msg.value.trim(), drawData: sigPNG(), cardColor: PAPER, stickers: [...marks.map((m) => ({ k: "hanko", x: m.x, y: m.y, r: m.r, s: HK_S, ink: m.ink, seed: m.seed, ...(m.cut ? { cut: m.cut } : {}) })), ...stuck.slice(-12).map((p) => describe(p, b)).filter(Boolean)] };
    sending = true; check(); sayEl.textContent = "";
    send(entry).then((saved) => {
      if (!saved) throw new Error("not saved");
      $(".c-date", card).textContent = [now.getDate(), now.getMonth() + 1, now.getFullYear() % 100].map((n) => String(n).padStart(2, "0")).join(".");
      card.classList.add("posted");
      setTimeout(() => {
        const G = P.G, bb = cardBox(), go = [{ translate: "0 0", rotate: "0deg", easing: "cubic-bezier(0.23, 1, 0.32, 1)" }, { translate: "0 9px", rotate: "-1.2deg", offset: 0.24, easing: "cubic-bezier(0.5, 0, 0.75, 0)" }, { translate: `${G.W * 0.06}px ${-bb.bottom - 140}px`, rotate: "5deg" }];
        const opt = { duration: reduce() ? 1 : 440, fill: "forwards" }; // it dips, as if picked up, then goes
        sfx.post();
        const anims = [card, ...stuck].map((el) => el.animate(go.map((f) => ({ ...f, transformOrigin: "50% 50%" })), opt));
        anims[0].finished.then(() => {
          putBack(true); clearCard(); sending = false; check();
          anims.forEach((a) => a.cancel());
          // the stickers that went with it come back out of the bag, so the pack is whole again
          const bag = $(".pk-front"), from = P.snap(bag);
          stuck.forEach((p, i) => {
            const r = P.rest(p); P.put(p, r.x, r.y, r.s, r.t); p.style.zIndex = P.nextZ(); p._air = true;
            const land = () => { p._air = false; P.land(p, 1 + i * 0.06, 0.7); };
            if (reduce()) land(); else P.fly(p, { ...from, s: p._s * 0.5, t: 0 }, { duration: 560, delay: 500 + i * 70, hop: 46, spin: rnd(-40, 40) }).finished.then(land, land);
          });
          const mine = saved && Number.isInteger(saved.id) ? "#note-" + saved.id : "";
          posted.innerHTML = `Posted. Thank you! <a href="${SHELF}${mine}" target="_blank" rel="noopener">See it on the shelf ${icon("arrow-up-right")}</a>`;
          posted.classList.add("on"); clearTimeout(posted._t); posted._t = setTimeout(() => posted.classList.remove("on"), 7000);
          if (shelfN) setCount(shelfN + (DRY ? 0 : 1));
          swing(7, true);
        }, () => { sending = false; check(); });
      }, reduce() ? 200 : 260);
    }).catch(() => { sending = false; check(); sayEl.textContent = "It didn’t send. Try again?"; });
  });

  // the card's two buttons sit above the stickers, so one lying under the card can never cover "Post it"
  const bar = document.createElement("div"); bar.id = "card-bar"; bar.append($(".card-actions", card)); stage.append(bar);
  postBtn.setAttribute("form", "card");
  const syncBar = () => { bar.style.left = card.style.left; bar.style.top = card.style.top; bar.style.setProperty("--cw", card.style.getPropertyValue("--cw")); bar.className = card.className; };
  new MutationObserver(syncBar).observe(card, { attributes: true, attributeFilter: ["style", "class"] }); syncBar();

  /* ── the hanko ────────────────────────────────────────────────────────────────
     A name seal and its vermilion pad, beside the card. Hold the seal on the pad to ink it, press it on the card.
     The longer on the pad, the fuller the print; every print uses ink up, so the next is paler until it is inked again. */
  const HK_S = 0.16, MARKS = 16; // a print's width as a share of the card's
  // The set is a hanko case lying open, seen from above: a brocade-lined lid, a red felt bed with the seal in it, and the small ink pad at its foot.
  const kit = document.createElement("div"); kit.className = "hk-kit";
  kit.innerHTML = `<span class="hk-case" aria-hidden="true">
      <span class="hk-lid"><svg viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice"><defs>
        <linearGradient id="hkgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a24a"/><stop offset=".45" stop-color="#ecd58c"/><stop offset=".7" stop-color="#b98f3a"/><stop offset="1" stop-color="#e0c475"/></linearGradient>
        <pattern id="hkweave" width=".7" height=".7" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><path d="M0 .2h.7" stroke="#5a3a08" stroke-width=".16" opacity=".4"/><path d="M.2 0v.7" stroke="#fff3c4" stroke-width=".1" opacity=".35"/></pattern>
        <linearGradient id="hksheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".32"/><stop offset=".58" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a2000" stop-opacity=".25"/></linearGradient>
        <pattern id="hkleaf" width="26" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-24) scale(.27)"><g fill="#d6321a" stroke="#d6321a" stroke-linecap="round">
          <path d="M4 28L22 4" stroke-width="1.3" fill="none"/><path d="M10 20q9 0 11-8q-9 0-11 8z"/><path d="M15 13q0-8 7-11q0 8-7 11z"/><path d="M9 21q-7-1-8-8q7 1 8 8z"/><path d="M14 15q-7-2-7-9q7 2 7 9z"/></g></pattern></defs>
        <rect width="60" height="60" fill="url(#hkgold)"/><rect width="60" height="60" fill="url(#hkleaf)"/><rect width="60" height="60" fill="url(#hkweave)"/><rect width="60" height="60" fill="url(#hksheen)"/></svg></span>
      <span class="hk-bed"><span class="hk-pad"><i></i><b></b></span></span>
      <i class="hk-hinge"></i><i class="hk-clasp"></i><i class="hk-clasp hk-clasp2"></i></span>
    <em aria-hidden="true">Stamp your card</em>
    <button class="hk" type="button" aria-label="Hanko. Put it on the red pad and press to ink it, then press it on the card"><span class="hk-side"><i></i></span><span class="hk-top"><i class="hk-wet"></i></span></button>`;
  bar.append(kit);
  const hk = $(".hk", kit), pad = $(".hk-pad", kit), dent = $(".hk-pad b", kit);
  let ink = 0, seed = 1 + Math.floor(Math.random() * 900), hkAt = "home", hkUsed = false; // hkAt: lying on the tray, or standing on the pad
  const drawMarks = (fresh) => { // fresh: the newest print is still wet, and dries once the seal has lifted
    paper.querySelectorAll(".hk-mark").forEach((el) => el.remove());
    marks.forEach((m, i) => paper.insertAdjacentHTML("beforeend", `<span class="hk-mark" aria-hidden="true" style="left:${(m.x * 100).toFixed(1)}%;top:${(m.y * 100).toFixed(1)}%;rotate:${m.r}deg">${window.ART.hankoSVG(m.ink, m.seed, false, m.cut)}${fresh && i === marks.length - 1 ? `<i class="hk-fresh" style="opacity:${(0.45 * m.ink).toFixed(2)}">${window.ART.hankoSVG(1, m.seed, true, m.cut)}</i>` : ""}</span>`));
  };
  const setInk = (v) => { ink = clamp(v, 0, 1); hk.style.setProperty("--ink", ink.toFixed(2)); };
  let hkSeq = 0; // each new gesture outdates the timers of the one before
  const lie = () => hk.classList.remove("up", "held", "down");
  const hkHome = (wait = 0) => { // back to its bed; it lies down as it arrives
    const from = hk.style.translate || "0px 0px", n = ++hkSeq; hk.style.translate = ""; hkAt = "home";
    if (reduce()) { lie(); return; }
    hk.animate([{ translate: from }, { translate: "0px 0px" }], { duration: 380, delay: wait, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" });
    setTimeout(() => { if (n === hkSeq) lie(); }, wait + 200);
  };
  // a print that lands on a sticker is left on the sticker too, measured against the sticker, so it stays with it
  const inkPiece = (p) => {
    p.querySelectorAll(".hk-on").forEach((el) => el.remove());
    const d = describe(p, cardBox()), box = $(".tiltbox", p);
    if (d && d.on && box) box.insertAdjacentHTML("beforeend", window.ART.inkOn(d));
  };
  const inkStickers = (c, m, w) => { // c: where the seal came down, m: the print, w: its width on screen
    for (const p of onCard()) {
      const pc = mid(p), dx = c.x - pc.x, dy = c.y - pc.y;
      if (Math.hypot(dx, dy) > p._s * 0.71 + w / 2) continue;
      const a = (-p._t * Math.PI) / 180, x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a);
      (p._ink ||= []).push({ x: +(0.5 + x / p._s).toFixed(3), y: +(0.5 + y / p._s).toFixed(3), s: +(w / p._s).toFixed(3), r: Math.round(m.r - p._t), ink: m.ink, seed: m.seed });
      if (p._ink.length > 6) p._ink.shift();
      inkPiece(p);
      // and the paper under it got none: the sticker's outline is cut out of the print, measured against the print
      const d = describe(p, cardBox()), b2 = (-m.r * Math.PI) / 180, ox = -dx * Math.cos(b2) + dy * Math.sin(b2), oy = -dx * Math.sin(b2) - dy * Math.cos(b2);
      if (d) (m.cut ||= []).push({ k: d.k, id: d.id, text: d.text, tape: d.tape, x: +(0.5 + ox / w).toFixed(3), y: +(0.5 + oy / w).toFixed(3), s: +(p._s / w).toFixed(3), r: Math.round(p._t - m.r) });
    }
  };
  const wipeMarks = () => { marks = []; setInk(0); drawMarks(); for (const p of P.pieces) if (p._ink) { p._ink = null; p.querySelectorAll(".hk-on").forEach((el) => el.remove()); } hkSeq++; hk.getAnimations({ subtree: true }).forEach((a) => a.cancel()); hk.style.translate = ""; hkAt = "home"; lie(); };
  const over = (el, r) => { const a = mid(hk), b = el.getBoundingClientRect(); return r ? Math.hypot(a.x - b.left - b.width / 2, a.y - b.top - b.height / 2) < b.width * r : a.x > b.left && a.x < b.right && a.y > b.top && a.y < b.bottom; };
  const hkTop = $(".hk-top", hk);
  // a press, from whatever size it is drawn at now. On the card it lifts off again afterwards, so the print is uncovered by a lift.
  const hkPress = (lift) => {
    if (reduce()) return;
    const cur = parseFloat(getComputedStyle(hkTop).scale) || 1; hkTop.getAnimations().forEach((a) => a.cancel());
    hkTop.animate(lift ? [{ scale: cur }, { scale: 0.93, offset: 0.3 }, { scale: 0.93, offset: 0.55 }, { scale: 1.12 }] : [{ scale: cur }, { scale: 0.9, offset: 0.4 }, { scale: 1 }], { duration: lift ? 320 : 240, easing: "ease-out" });
  };
  const inkSay = () => { sayEl.textContent = ink < 0.5 ? "Press it on the pad again for a fuller print." : ink < 0.95 ? "Now press it on the card." : "Full of ink. Press it on the card."; };
  // one press into the pad: it takes up some ink, and the pad keeps the dent for a moment
  const dab = () => {
    const a = mid(hk), b = pad.getBoundingClientRect();
    dent.style.left = ((a.x - b.left) / b.width) * 100 + "%"; dent.style.top = ((a.y - b.top) / b.height) * 100 + "%";
    dent.getAnimations().forEach((x) => x.cancel()); dent.animate([{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: 1600, easing: "ease-out" });
    hkPress(false); sfx.ink(); buzz(6); setInk(ink + 0.34); inkSay();
  };
  const stampIt = () => {
    const b = cardBox(), c = mid(hk), had = ink;
    hkPress(true);
    if (had < 0.06) { sfx.slap(0.5, 0.35); sayEl.textContent = "No ink on it. Press it on the red pad first."; return; }
    if (marks.length >= MARKS) marks.shift();
    marks.push({ x: +((c.x - b.left) / b.width).toFixed(3), y: +((c.y - b.top) / b.height).toFixed(3), r: Math.round(rnd(-14, 14)), ink: +had.toFixed(2), seed: seed++ });
    setTimeout(() => {
      inkStickers(c, marks[marks.length - 1], b.width * HK_S); drawMarks(!reduce()); sfx.stamp(); buzz(14);
      if (!reduce()) paper.animate([{ transform: "none" }, { transform: "translateY(1.5px) scale(.995)" }, { transform: "none" }], { duration: 200, easing: "ease-out" });
      setInk(had * 0.42); check();
      sayEl.textContent = had < 0.3 ? "Too faint. Press it on the pad a few more times." : ink < 0.3 ? "Nearly dry now. Ink it again for the next one." : "";
    }, reduce() ? 0 : 90);
  };
  { let drag = null, raf = 0;
    const soak = () => { // pressed and held on the pad, it goes on taking ink
      if (!drag || drag.moved || hkAt !== "pad") return;
      const now = performance.now(); if (now - drag.t0 > 260) { setInk(ink + (now - drag.t) / 1000); inkSay(); } drag.t = now;
      raf = requestAnimationFrame(soak);
    };
    const place = () => { hk.style.translate = `${(drag.x0 + drag.dx + drag.cx * drag.k).toFixed(1)}px ${(drag.y0 + drag.dy + drag.cy * drag.k).toFixed(1)}px`; };
    hk.addEventListener("pointerdown", (e) => {
      if (e.button || sending) return;
      e.preventDefault(); hkSeq++; hkUsed = true;
      // take it from where it is on screen, even in mid-flight
      const cs = getComputedStyle(hk).translate, [tx, ty] = cs && cs !== "none" ? cs.split(" ").map(parseFloat) : [0, 0];
      hk.getAnimations({ subtree: true }).forEach((a) => a.cancel()); kit.classList.remove("hello");
      hk.style.translate = tx || ty ? `${tx || 0}px ${ty || 0}px` : "";
      const c = mid(hk), now = performance.now(), standing = hk.classList.contains("up");
      // lying, it is picked up by wherever it was touched and stands under the finger; standing, it is moved as it is
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: tx || 0, y0: ty || 0, dx: 0, dy: 0, cx: standing ? 0 : e.clientX - c.x, cy: standing ? 0 : e.clientY - c.y, k: standing ? 1 : 0, moved: false, t0: now, t: now };
      try { hk.setPointerCapture(e.pointerId); } catch {}
      if (hkAt === "pad") { hk.classList.add("down"); dab(); raf = requestAnimationFrame(soak); } // a press on the pad
    });
    hk.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y;
      if (!drag.moved) {
        if (Math.hypot(drag.dx, drag.dy) < 5) return;
        drag.moved = true; cancelAnimationFrame(raf); hk.classList.remove("down"); hk.classList.add("up", "held"); sfx.lift(); if (!ink && !marks.length) sayEl.textContent = "Put it down on the red pad.";
        if (drag.k < 1) { // it slides under the finger as it stands, over a moment
          const d = drag, t0 = performance.now();
          if (reduce()) d.k = 1;
          else { const step = (now) => { if (drag !== d) return; const p = Math.min(1, (now - t0) / 140); d.k = 1 - (1 - p) ** 3; place(); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
        }
      }
      place();
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null; cancelAnimationFrame(raf); hk.classList.remove("held", "down");
      if (!d.moved) {
        if (hkAt === "home" && hk.classList.contains("up")) hkHome(); // caught in mid-flight and let go again
        else if (hkAt === "home") { sayEl.textContent = "Drag it to the red pad, then press it on your card."; say(kit, "hello", 600); }
        return;
      }
      if (e.type === "pointercancel") { hkHome(); return; }
      if (over(pad, 0.55)) { hkAt = "pad"; hk.classList.add("down"); dab(); setTimeout(() => hk.classList.remove("down"), 160); sayEl.textContent = ink < 0.5 ? "Press it again for more ink, or take it to the card." : "Now press it on the card."; }
      else if (over(paper)) {
        stampIt(); hkHome(reduce() ? 0 : 320);
        const n = hkSeq; if (!reduce()) setTimeout(() => { if (n === hkSeq) hk.classList.add("held"); }, 175); // lifted off the card: larger, with a longer shadow
      }
      else hkHome();
    };
    hk.addEventListener("pointerup", end); hk.addEventListener("pointercancel", end);
    // without a pointer: Enter inks it, Enter again prints it where the stamp box is
    hk.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return; e.preventDefault();
      if (ink < 0.5) { setInk(1); sfx.ink(); sayEl.textContent = "Inked. Press Enter again to stamp the card."; return; }
      const had = ink; if (marks.length >= MARKS) marks.shift();
      marks.push({ x: 0.84, y: 0.24, r: Math.round(rnd(-10, 10)), ink: +had.toFixed(2), seed: seed++ }); drawMarks(); sfx.stamp(); setInk(had * 0.42); check(); sayEl.textContent = "Stamped.";
    });
  }
  // the first time a card comes out, the seal gives a small rock so it is seen
  new MutationObserver(() => { if (card.classList.contains("out") && !card.classList.contains("going") && !hkUsed && !kit.dataset.said) { kit.dataset.said = 1; setTimeout(() => { if (!hkUsed && cardOut) { say(kit, "hello", 600); if (!sayEl.textContent) sayEl.textContent = "Ink the hanko on the red pad, then stamp your card."; } }, 1100); } }).observe(card, { attributes: true, attributeFilter: ["class"] });

  /* ── the desk lamp ────────────────────────────────────────────────────────────
     An arm lamp clamped off the edge of the mat: two arms, an elbow, a cone shade. Off, only the shade looks in.
     Click it and it reaches out and lights, and the room goes dark around its pool. Drag the shade to aim it. */
  const dark = document.createElement("div"); dark.id = "lamp-dark"; dark.setAttribute("aria-hidden", "true");
  const lampEl = document.createElement("div"); lampEl.id = "lamp";
  lampEl.innerHTML = `<i class="lp-arm lp-a1"></i><i class="lp-arm lp-a2"></i><i class="lp-joint"></i>
    <button class="lp-head" type="button" aria-pressed="false" aria-label="Desk lamp"><svg viewBox="-16 -42 116 84" aria-hidden="true">
      <ellipse class="lp-bulb" cx="80" cy="0" rx="11" ry="24"/>
      <path class="lp-cone" d="M9 -14 L78 -38 Q88 0 78 38 L9 14 Z"/>
      <path class="lp-shine" d="M18 -12 L70 -29" />
      <rect class="lp-neck" x="-9" y="-12" width="20" height="24" rx="5"/>
      <circle class="lp-pin" cx="0" cy="0" r="4.5"/>
    </svg></button>`;
  stage.append(dark, lampEl);
  const lpA1 = $(".lp-a1", lampEl), lpA2 = $(".lp-a2", lampEl), lpJoint = $(".lp-joint", lampEl), lpHead = $(".lp-head", lampEl);
  let lampOn = false, aim = null, lampT = 0, lampRaf = 0; // aim: where the shade's pivot sits when lit, as a share of the mat. lampT: 0 folded away, 1 out
  const lampGeo = () => {
    const { W, H } = P.G, phone = W <= 700, u = phone ? 0.8 : clamp(W / 1100, 1, 1.5);
    const L = phone ? H * 0.3 : H * 0.4;                                              // each arm
    const A = phone ? { x: W + L * 0.86, y: H * 0.3 } : { x: W * 0.56, y: -L * 0.86 }; // the clamp, off the mat
    const rest = phone ? { x: W + 6 * u, y: H * 0.3 + 40 } : { x: W * 0.56 - 40, y: -6 * u };
    if (!aim) aim = phone ? { x: 0.7, y: 0.27 } : { x: 0.5, y: 0.17 };
    return { W, H, u, L, A, rest, out: { x: aim.x * W, y: aim.y * H }, phone };
  };
  const reachIn = (g, p) => { // keep the shade where the two arms can put it
    const dx = p.x - g.A.x, dy = p.y - g.A.y, d = Math.hypot(dx, dy) || 1, k = clamp(d, g.L * 0.5, g.L * 1.97) / d;
    return { x: g.A.x + dx * k, y: g.A.y + dy * k };
  };
  const lampDraw = () => {
    const g = lampGeo(), e = lampT, h = reachIn(g, { x: g.rest.x + (g.out.x - g.rest.x) * e, y: g.rest.y + (g.out.y - g.rest.y) * e });
    const dx = h.x - g.A.x, dy = h.y - g.A.y, d = Math.hypot(dx, dy), off = Math.sqrt(Math.max(0, g.L * g.L - d * d / 4)), side = g.phone ? 1 : -1;
    const el = { x: g.A.x + dx / 2 - (dy / d) * off * side, y: g.A.y + dy / 2 + (dx / d) * off * side };   // the elbow
    const a1 = Math.atan2(el.y - g.A.y, el.x - g.A.x), a2 = Math.atan2(h.y - el.y, h.x - el.x);
    const face = a2 + (g.phone ? -0.5 : 0.5) * (0.4 + 0.6 * e);                                            // the shade tips toward the mat
    lampEl.style.setProperty("--u", g.u.toFixed(3)); lampEl.style.setProperty("--L", g.L.toFixed(1) + "px");
    lpA1.style.transform = `translate(${g.A.x.toFixed(1)}px, ${g.A.y.toFixed(1)}px) rotate(${a1.toFixed(4)}rad)`;
    lpA2.style.transform = `translate(${el.x.toFixed(1)}px, ${el.y.toFixed(1)}px) rotate(${a2.toFixed(4)}rad)`;
    lpJoint.style.transform = `translate(${el.x.toFixed(1)}px, ${el.y.toFixed(1)}px)`;
    lpHead.style.transform = `translate(${h.x.toFixed(1)}px, ${h.y.toFixed(1)}px) rotate(${face.toFixed(4)}rad)`;
    const lr = clamp(Math.min(g.W, g.H) * 0.42, 190, 420), ahead = 84 * g.u + lr * 0.42;
    dark.style.setProperty("--lx", (h.x + Math.cos(face) * ahead).toFixed(0) + "px"); dark.style.setProperty("--ly", (h.y + Math.sin(face) * ahead).toFixed(0) + "px");
    dark.style.setProperty("--lr", lr.toFixed(0) + "px");
  };
  const lampGo = (to, ms) => { // swing out, or fold away
    cancelAnimationFrame(lampRaf);
    if (reduce()) { lampT = to; lampDraw(); return; }
    const from = lampT, t0 = performance.now(), dur = ms || 460, back = (x) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
    const step = (now) => { const x = clamp((now - t0) / dur, 0, 1); lampT = from + (to - from) * (to ? back(x) : 1 - (1 - x) ** 3); lampDraw(); if (x < 1) lampRaf = requestAnimationFrame(step); };
    lampRaf = requestAnimationFrame(step);
  };
  const setLamp = (on, quiet) => {
    if (on === lampOn) return;
    lampOn = on; stage.classList.toggle("lamp-on", on); lpHead.setAttribute("aria-pressed", on);
    lampGo(on ? 1 : 0);
    if (!quiet) { sfx.lamp(on); buzz(on ? 10 : 6); }
  };
  { let drag = null, moved = false;
    lpHead.addEventListener("pointerdown", (e) => {
      if (e.button || !ready()) return;
      const g = lampGeo(), h = lampOn ? g.out : g.rest; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, hx: h.x, hy: h.y }; moved = false;
      lpHead.setPointerCapture(e.pointerId);
    });
    lpHead.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved) { if (Math.hypot(dx, dy) < 6) return; moved = true; lampEl.classList.add("drag"); cancelAnimationFrame(lampRaf); if (!lampOn) { lampOn = true; stage.classList.add("lamp-on"); lpHead.setAttribute("aria-pressed", "true"); sfx.lamp(true); } lampT = 1; }
      const g = lampGeo(), p = reachIn(g, { x: clamp(drag.hx + dx, g.W * 0.06, g.W * 0.94), y: clamp(drag.hy + dy, g.H * 0.06, g.H * 0.9) });
      aim = { x: p.x / g.W, y: p.y / g.H };
      lampDraw();
    });
    const end = (e) => { if (!drag || e.pointerId !== drag.id) return; drag = null; lampEl.classList.remove("drag"); };
    lpHead.addEventListener("pointerup", end); lpHead.addEventListener("pointercancel", end);
    lpHead.addEventListener("click", (e) => { if (moved) { moved = false; e.preventDefault(); return; } if (ready()) setLamp(!lampOn); });
  }
  lampDraw();
  addEventListener("resize", lampDraw);

  // the card belongs to the open mat: it goes back when the stickers do, and keeps its size when the window changes
  let wasOpen = stage.classList.contains("opened");
  new MutationObserver(() => {
    const open = stage.classList.contains("opened");
    if (open && !wasOpen && !lampOn) { cancelAnimationFrame(lampRaf); lampT = -0.7; lampDraw(); lampGo(0, 620); } // from off the mat, with the other two
    wasOpen = open;
  }).observe(stage, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(() => { if (stage.classList.contains("packed")) { if (cardOut) putBack(true); closeBench(true); setLamp(false, true); } }).observe(stage, { attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", () => { if (cardOut) { sizeCard(); drawSig(); } });

  window.__desk = { openBench, closeBench, press, cut, type: (s) => { for (const c of s.toUpperCase()) { const i = CHARS.indexOf(c); if (i >= 0) { spinTo(i); press(); } } }, setTape, takeCard, putBack, onCard, lamp: (on) => setLamp(on ?? !lampOn), last: null, get text() { return text; } };
})();
