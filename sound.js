// Small sounds, made in the browser (no files). Nothing is a steady hiss: film and glue make sound in
// tiny grains, so tearing crackles, peeling zips, and a sticker comes off with a pop and goes down with a tock.
// Nothing plays before the visitor's first touch, and the Sound button turns it all off.
window.sfx = (() => {
  let ac, noise, on = true;
  const ctx = () => {
    if (!on) return null;
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === "suspended") ac.resume();
    return ac;
  };
  const r = (a, b) => a + Math.random() * (b - a);
  // one grain of noise
  const grain = ({ type = "bandpass", f = 2000, q = 1, vol = 0.1, dur = 0.02, at = 0 }) => {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + at, src = a.createBufferSource(), filt = a.createBiquadFilter(), g = a.createGain();
    src.buffer = noise; filt.type = type; filt.frequency.value = f; filt.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filt).connect(g).connect(a.destination);
    src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.02);
  };
  // one short note that slides
  const blip = ({ f0, f1, dur = 0.08, vol = 0.15, type = "sine", at = 0 }) => {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.005); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  };
  return {
    get on() { return on; },
    set on(v) { on = v; },
    // Cellophane: one crackle. Call it as the film moves.
    crackle(vol = 1, at = 0) { grain({ type: "highpass", f: r(2800, 7000), q: 0.7, vol: r(0.04, 0.12) * vol, dur: r(0.008, 0.028), at }); },
    // One perforation giving way: a firmer click under the crackle.
    tick() { grain({ f: r(1500, 2100), q: 4, vol: 0.2, dur: 0.03 }); blip({ f0: 820, f1: 420, dur: 0.028, vol: 0.05, type: "triangle" }); },
    // The last of the strip coming away in one go: a run of crackles that speeds up.
    rip(dur = 0.25) { for (let i = 0; i < 20; i++) this.crackle(0.7 + i / 20, Math.pow(i / 20, 0.7) * dur); grain({ f: 2400, q: 0.5, vol: 0.1, dur: dur * 0.9, at: dur * 0.2 }); },
    // The bag in the hand.
    crinkle(n = 4) { for (let i = 0; i < n; i++) this.crackle(0.6, i * 0.035 + r(0, 0.03)); },
    // Glue letting go, a little at a time; p is how far the sticker has come (0 to 1), and it rises.
    zip(p = 0) { grain({ f: 650 + p * 1500 + r(0, 180), q: 6, vol: 0.1, dur: 0.02 }); },
    // Off the mat.
    pop() { blip({ f0: 300, f1: 780, dur: 0.07, vol: 0.17 }); grain({ type: "highpass", f: 5000, vol: 0.03, dur: 0.012 }); },
    // Pressed down: a round tock with a soft pat under it.
    slap(pitch = 1, vol = 1) {
      blip({ f0: 520 * pitch, f1: 150 * pitch, dur: 0.1, vol: 0.2 * vol });
      blip({ f0: 1250 * pitch, f1: 800 * pitch, dur: 0.03, vol: 0.045 * vol, type: "triangle" });
      grain({ type: "lowpass", f: 900, q: 0.5, vol: 0.13 * vol, dur: 0.045 });
    },
    // The foil catching the light as a sticker is picked up: two small high notes.
    shine() { blip({ f0: 1568, f1: 2093, dur: 0.2, vol: 0.03 }); blip({ f0: 2349, f1: 3136, dur: 0.26, vol: 0.022, at: 0.09 }); },
    // Stickers knocking against the film inside the sealed pack; v is how hard (0 to 1).
    rattle(v = 0.5) { grain({ type: "lowpass", f: 1500, q: 0.7, vol: 0.05 + 0.11 * v, dur: 0.035 }); this.crackle(0.35 + v * 0.5); },
    // The stickers spilling out of the pack. They land one after another, so each one is a soft pat of
    // paper with a small note in it, and the notes climb a scale: i is which one this is, of n.
    patter(i = 0, n = 15, small = false) {
      const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24], step = scale[Math.min(scale.length - 1, Math.round((i / Math.max(1, n - 1)) * (scale.length - 1)))];
      const f = 392 * Math.pow(2, step / 12), v = small ? 0.6 : 1;
      grain({ type: "lowpass", f: small ? 1100 : 750, q: 0.5, vol: 0.075 * v, dur: 0.04 });
      blip({ f0: f * 1.02, f1: f, dur: 0.16, vol: 0.05 * v });
      blip({ f0: f * 2, f1: f * 2, dur: 0.07, vol: 0.012 * v, type: "triangle" });
    },
    // The label maker: its wheel passing a letter, the handle pressing a letter into the tape, and the blade.
    detent() { grain({ f: r(2600, 3300), q: 7, vol: 0.07, dur: 0.014 }); },
    emboss() { blip({ f0: 210, f1: 95, dur: 0.07, vol: 0.2 }); grain({ type: "lowpass", f: 1400, q: 0.6, vol: 0.16, dur: 0.035 }); grain({ f: 3200, q: 3, vol: 0.06, dur: 0.02, at: 0.05 }); },
    snip() { grain({ type: "highpass", f: 4200, q: 1, vol: 0.14, dur: 0.02 }); grain({ f: 1900, q: 3, vol: 0.14, dur: 0.035, at: 0.035 }); },
    // The postmark coming down on a postcard, and the card going into the slot.
    stamp() { blip({ f0: 170, f1: 70, dur: 0.12, vol: 0.26 }); grain({ type: "lowpass", f: 700, q: 0.5, vol: 0.2, dur: 0.06 }); },
    lamp(on) { grain({ f: on ? 1700 : 1250, q: 6, vol: 0.2, dur: 0.018 }); blip({ f0: on ? 230 : 180, f1: 120, dur: 0.05, vol: 0.1, at: 0.012 }); },
    ink() { grain({ type: "lowpass", f: 520, q: 0.7, vol: 0.16, dur: 0.07 }); grain({ f: 1500, q: 2, vol: 0.04, dur: 0.03, at: 0.02 }); },
    post() { grain({ type: "bandpass", f: 900, q: 0.8, vol: 0.09, dur: 0.16 }); blip({ f0: 260, f1: 120, dur: 0.09, vol: 0.12, at: 0.18 }); },
    // A pencil on paper, one grain as it moves.
    scratch() { grain({ type: "bandpass", f: r(2400, 3600), q: 1.2, vol: 0.022, dur: 0.02 }); },
    // Picked up to look at.
    lift() { blip({ f0: 240, f1: 540, dur: 0.13, vol: 0.1 }); this.crackle(0.5, 0.02); },
  };
})();
window.buzz = (ms = 8) => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); } catch {} };
