// Generated natively by sitegen.pnk — Multilingual accessible bridge to punk_engine.wasm
let wasm = null; let wasmBytes = 0; let wasmFnCount = 0;
let curLang = "en"; let curBench = "memstress"; let curQ8 = "m3b";
function tr(k) { const d = (window.PUNK_I18N && window.PUNK_I18N[curLang]) || (window.PUNK_I18N && window.PUNK_I18N.en) || {}; return d[k] !== undefined ? d[k] : k; }
const PRESETS = {
  hello: `// Executed live inside punk_engine.wasm (punk --target=wasm)\nfn main() -> i64 {\n    let mut sum = 0\n    for i in 1..=100 { sum += i }\n    println("Gauss sum 1..=100 = {}", sum)\n    println("WASM recursive fib(24) = {}", fib(24))\n    println("Primes <= 10,000 = {}", sieve(10000))\n    println("Longest Collatz <= 1,000 = {}", collatz(1000))\n    return 0\n}`,
  q8: `// Quantized Q8_0 block dot-product (core of punkAI 3.0)\nfn main() -> i64 {\n    let mut acc = 0\n    for i in 0..32 {\n        let xq = (i * 7 + 3) % 64 - 32\n        let wq = (i * 11 + 5) % 64 - 32\n        acc += xq * wq\n    }\n    println("Q8_0 block (32 int8 weights) dot = {}", acc)\n    println("Memory savings vs FP32: 71% smaller, 0 libc!")\n    return 0\n}`,
  fib: `// Iterative Fibonacci sequence in pure punk\nfn main() -> i64 {\n    let mut a = 0\n    let mut b = 1\n    for i in 1..=15 {\n        println("Fib({}) = {}", i, b)\n        let next = a + b\n        a = b\n        b = next\n    }\n    return 0\n}`,
  primes: `// Sieve of Eratosthenes in native WebAssembly\nfn main() -> i64 {\n    for k in 1..=5 {\n        let lim = k * 10000\n        println("Primes <= {} : {}", lim, sieve(lim))\n    }\n    return 0\n}`,
  ifexpr: `// punk 0.7.0 if-expressions, ..= ranges & bitwise ops\nfn main() -> i64 {\n    let mut xor_acc = 0\n    for i in 1..=12 {\n        let val = if (i & 1) == 0 { i * i } else { i << 3 }\n        xor_acc = xor_acc ^ val\n        println("i={} -> val={}", i, val)\n    }\n    println("Final XOR checksum = {}", xor_acc)\n    return 0\n}`,
  collatz: `// Collatz hailstone sequence trace for n = 27\nfn main() -> i64 {\n    let mut n = 27\n    let mut steps = 0\n    let mut peak = n\n    while n != 1 {\n        if (n & 1) == 0 { n = n >> 1 } else { n = n * 3 + 1 }\n        if n > peak { peak = n }\n        steps += 1\n    }\n    println("n=27 reached 1 in {} steps (peak={})", steps, peak)\n    return 0\n}`
};
const BENCHMARKS = {
  memstress: { tk: "b_mem_t", nk: "b_mem_n", unit: "ms", rows: [{lang:"punk 0.7.0",val:1.53,punk:true},{lang:"clang -O3",val:1.80},{lang:"Rust -O3",val:1.88},{lang:"g++ -O3",val:2.43},{lang:"gcc -O3",val:2.73},{lang:"Java 21",val:40.08},{lang:"Node.js",val:67.94},{lang:"Python 3",val:135.59}] },
  coldstart: { tk: "b_cold_t", nk: "b_cold_n", unit: "ms", rows: [{lang:"punk 0.7.0",val:0.17,punk:true},{lang:"g++ -O3",val:0.48},{lang:"gcc -O3",val:0.52},{lang:"clang -O3",val:0.55},{lang:"Rust -O3",val:0.63},{lang:"Python 3",val:10.11},{lang:"Java 21",val:23.38},{lang:"Node.js",val:54.96}] },
  punkai: { tk: "b_ai_t", nk: "b_ai_n", unit: "tok/s", rows: [{lang:"stories15M (PQ8)",val:516.0,punk:true},{lang:"Qwen2.5 0.5B Q4_0",val:79.8,punk:true},{lang:"Qwen2.5 3B Q4_K_M",val:12.4,punk:true},{lang:"Dolphin 3.0 3B Libre",val:10.4,punk:true}] },
  mandelbrot: { tk: "b_man_t", nk: "b_man_n", unit: "ms", rows: [{lang:"clang -O3",val:5.81},{lang:"punk 0.7.0",val:5.95,punk:true},{lang:"g++ -O3",val:7.08},{lang:"gcc -O3",val:7.36},{lang:"Rust -O3",val:7.39},{lang:"Java 21",val:30.71},{lang:"Node.js",val:65.87},{lang:"Python 3",val:794.03}] },
  nqueens: { tk: "b_nq_t", nk: "b_nq_n", unit: "ms", rows: [{lang:"g++ -O3",val:5.11},{lang:"gcc -O3",val:5.30},{lang:"clang -O3",val:5.33},{lang:"Rust -O3",val:5.43},{lang:"punk 0.7.0",val:6.03,punk:true},{lang:"Java 21",val:29.25},{lang:"Node.js",val:61.37},{lang:"Python 3",val:145.93}] },
  sieve: { tk: "b_sieve_t", nk: "b_sieve_n", unit: "ms", rows: [{lang:"gcc -O3",val:5.13},{lang:"punk 0.7.0",val:5.18,punk:true}] },
  binsize: { tk: "b_size_t", nk: "b_size_n", unit: "KB", rows: [{lang:"punk CLI (0 libc)",val:1.2,punk:true},{lang:"gcc -O3 (dynamic)",val:16.0},{lang:"punkai2 LLM (0 libc)",val:50.5,punk:true},{lang:"punkOS UEFI (0 Linux)",val:156.0,punk:true},{lang:"punkAI Studio X11",val:257.2,punk:true},{lang:"Rust -O3 (static)",val:4500.0}] }
};
const Q8_MODELS = {
  m15: { fp32: "60.8 MB", q: "17.1 MB (PQ8)", tps: "516 tok/s", load: "1.5 ms", nk: "q8_m15" },
  m05: { fp32: "1.98 GB", q: "358 MB RAM (Q4_0)", tps: "78 tok/s", load: "29 ms", nk: "q8_m05" },
  m3b: { fp32: "12.8 GB", q: "1.92 GB (Q4_K_M)", tps: "10.4 tok/s", load: "46 ms", nk: "q8_m3b" },
  m7b: { fp32: "28.0 GB", q: "4.3 GB (Q4_K_M)", tps: "~5 tok/s", load: "~80 ms", nk: "q8_m7b" }
};
function runPlayground() {
  if (!wasm) return;
  const src = document.getElementById("play-code").value;
  const enc = new TextEncoder().encode(src);
  const mem = new Uint8Array(wasm.memory.buffer);
  const n = Math.min(enc.length, 32000);
  mem.set(enc.subarray(0, n), 65536);
  const t0 = performance.now();
  const outLen = Number(wasm.eval_punk(BigInt(n)));
  const dt = performance.now() - t0;
  const out = new TextDecoder().decode(mem.slice(131072, 131072 + outLen));
  document.getElementById("play-out").textContent = out || "(exit 0)";
  document.getElementById("play-time").textContent = tr("exec_ms").replace("{ms}", dt.toFixed(2));
}
const PALS = ["Punk Zine", "Acid Volt", "Blood & Ink", "Xerox B&W"];
const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let cMode = "raycast", cPal = 0, fCx = -32768, fCy = 0, fScale = 196608, pTick = 0, rcAng = 24, rafId = 0;
let cvEl = null, cvCtx = null, cvImg = null, cvBuf = null, fpsEl = null;
function blitCanvas(ms, label) {
  if (!cvEl) { cvEl = document.getElementById("punk-canvas"); cvCtx = cvEl.getContext("2d", { alpha: false }); fpsEl = document.getElementById("canvas-fps"); }
  if (!cvImg || cvBuf !== wasm.memory.buffer) { cvBuf = wasm.memory.buffer; cvImg = new ImageData(new Uint8ClampedArray(cvBuf, 262144, cvEl.width * cvEl.height * 4), cvEl.width, cvEl.height); }
  cvCtx.putImageData(cvImg, 0, 0);
  fpsEl.textContent = `${label} · ${ms.toFixed(1)} ms`;
}
function drawFractal() {
  if (!wasm) return;
  const cv = document.getElementById("punk-canvas");
  const t0 = performance.now();
  wasm.render_fractal(BigInt(cv.width), BigInt(cv.height), BigInt(Math.round(fCx)), BigInt(Math.round(fCy)), BigInt(Math.round(fScale)), 84n, BigInt(cPal));
  blitCanvas(performance.now() - t0, "Mandelbrot WASM");
}
function drawRaycastOnce() {
  if (!wasm || typeof wasm.render_raycast !== "function") { drawFractal(); return; }
  const cv = document.getElementById("punk-canvas");
  const t0 = performance.now();
  wasm.render_raycast(BigInt(cv.width), BigInt(cv.height), BigInt(rcAng & 255), BigInt(pTick), BigInt(cPal));
  blitCanvas(performance.now() - t0, "3D Raycaster WASM");
}
function animLoop() {
  if (!wasm) return;
  const cv = document.getElementById("punk-canvas");
  if (cMode === "plasma") {
    const t0 = performance.now();
    wasm.render_plasma(BigInt(cv.width), BigInt(cv.height), BigInt(pTick++), BigInt(cPal));
    blitCanvas(performance.now() - t0, "Plasma WASM");
    if (!reducedMotion) rafId = requestAnimationFrame(animLoop);
  } else if (cMode === "raycast") {
    drawRaycastOnce();
    if (!reducedMotion) { pTick += 1; rcAng = (rcAng + 1) & 255; rafId = requestAnimationFrame(animLoop); }
  }
}
function jsFib(n) { return n <= 1 ? n : jsFib(n - 1) + jsFib(n - 2); }
function jsSieve(lim, reps) { const a = new Uint8Array(lim + 1); let c = 0; for (let r = 0; r < reps; r++) { a.fill(1); a[0] = a[1] = 0; for (let p = 2; p * p <= lim; p++) if (a[p]) for (let m = p * p; m <= lim; m += p) a[m] = 0; c = 0; for (let i = 2; i <= lim; i++) if (a[i]) c++; } return c; }
function jsCollatz(lim) { let best = 0; for (let n = 1; n <= lim; n++) { let x = n, s = 0; while (x !== 1) { x = (x % 2 === 0) ? x / 2 : x * 3 + 1; s++; } if (s > best) best = s; } return best; }
function jsMandel(w, h, mi) { let t = 0; for (let py = 0; py < h; py++) { const ci = Math.trunc((py * 24000) / h) - 12000; for (let px = 0; px < w; px++) { const cr = Math.trunc((px * 35000) / w) - 25000; let zr = 0, zi = 0, it = 0; while (it < mi) { const zr2 = Math.trunc((zr * zr) / 10000), zi2 = Math.trunc((zi * zi) / 10000); if (zr2 + zi2 > 40000) break; zi = Math.trunc((2 * zr * zi) / 10000) + ci; zr = zr2 - zi2 + cr; it++; } t += it; } } return t; }
function jsCrc32(n, reps) { const b = new Uint8Array(n); for (let i = 0; i < n; i++) b[i] = (i * 31 + 17) & 255; let crc = 0; for (let r = 0; r < reps; r++) { crc = 0xffffffff; for (let i = 0; i < n; i++) { crc ^= b[i]; for (let k = 0; k < 8; k++) crc = (crc & 1) ? ((crc >>> 1) ^ 0xedb88320) : (crc >>> 1); } crc = (crc ^ 0xffffffff) >>> 0; } return crc; }
function jsQ8Matmul(rows, cols) { const x = new Uint8Array(cols), w = new Uint8Array(cols); for (let i = 0; i < cols; i++) { x[i] = (i * 7 + 13) & 127; w[i] = (i * 11 + 5) & 127; } let chk = 0; for (let r = 0; r < rows; r++) { let acc = 0; const rm = (r * 3 + 1) & 15; for (let j = 0; j + 31 < cols; j += 32) { let blk = 0; for (let k = 0; k < 32; k++) blk += (x[j + k] - 64) * (((w[j + k] ^ rm) & 127) - 64); acc += blk >> 4; } chk = (chk + acc) & 2147483647; } return chk; }
function runLiveBenchmarks() {
  if (!wasm) return;
  const tests = [
    { name: "Q8_0 LLM MatMul (2048x512)", runW: () => Number(wasm.bench_q8_matmul(2048n, 512n)), runJ: () => jsQ8Matmul(2048, 512) },
    { name: "Recursive fib(33)", runW: () => Number(wasm.bench_fib(33n)), runJ: () => jsFib(33) },
    { name: "Sieve 50k x 40", runW: () => Number(wasm.bench_sieve(50000n, 40n)), runJ: () => jsSieve(50000, 40) },
    { name: "Collatz Max (100k)", runW: () => Number(wasm.bench_collatz(100000n)), runJ: () => jsCollatz(100000) },
    { name: "Mandelbrot 240x180", runW: () => Number(wasm.bench_mandel_checksum(240n, 180n, 96n)), runJ: () => jsMandel(240, 180, 96) },
    { name: "IEEE CRC32 (4KB x 64)", runW: () => Number(wasm.bench_crc32(4096n, 64n)), runJ: () => jsCrc32(4096, 64) }
  ];
  const box = document.getElementById("live-bench-rows");
  box.replaceChildren();
  const jsLbl = tr("js_eng");
  const wasAnim = (cMode === "plasma" || cMode === "raycast") && !reducedMotion;
  if (wasAnim) cancelAnimationFrame(rafId);
  for (const t of tests) {
    t.runW(); t.runJ(); t.runW(); t.runJ(); // symmetric warmup (WASM TurboFan + JS)
    let tw = 1e9, tj = 1e9, rw = 0, rj = 0;
    for (let k = 0; k < 3; k++) { const a = performance.now(); rw = t.runW(); tw = Math.min(tw, performance.now() - a); const b = performance.now(); rj = t.runJ(); tj = Math.min(tj, performance.now() - b); }
    const mx = Math.max(tw, tj, 0.1);
    const ok = rw === rj ? "OK" : "DIFF";
    const spd = tw > 0.05 ? (tj / tw).toFixed(1) + "x · " : "";
    const item = document.createElement("div"); item.className = "lb-item";
    item.innerHTML = `<div class="lb-top"><span>${t.name}</span><span class="lb-ratio">${spd}chk=${rw} (${ok})</span></div>` +
      `<div class="lb-bars"><div class="lb-line"><span class="bar-lang is-punk">punk WASM</span><div class="bar-track"><div class="bar-fill is-punk" style="width:${Math.max(5,(tw/mx)*100).toFixed(1)}%"></div></div><span class="bar-val is-punk">${tw.toFixed(1)} ms</span></div>` +
      `<div class="lb-line"><span class="bar-lang">${jsLbl}</span><div class="bar-track"><div class="bar-fill is-other" style="width:${Math.max(5,(tj/mx)*100).toFixed(1)}%"></div></div><span class="bar-val">${tj.toFixed(1)} ms</span></div></div>`;
    box.appendChild(item);
  }
  if (wasAnim) rafId = requestAnimationFrame(animLoop);
}
function renderBench(key) {
  curBench = key; const b = BENCHMARKS[key]; if (!b) return;
  document.getElementById("bench-title").textContent = tr(b.tk);
  document.getElementById("bench-note").textContent = tr(b.nk);
  const maxV = Math.max(...b.rows.map(r => r.val)), minV = Math.min(...b.rows.map(r => r.val));
  const logS = maxV / Math.max(minV, 0.01) > 25;
  const el = document.getElementById("bench-bars"); el.replaceChildren();
  for (const r of b.rows) {
    const pct = logS ? (Math.log10(r.val + 1) / Math.log10(maxV + 1)) * 100 : (r.val / maxV) * 100;
    const row = document.createElement("div"); row.className = "bar-row";
    row.innerHTML = `<div class="bar-lang${r.punk ? " is-punk" : ""}">${r.lang}</div><div class="bar-track"><div class="bar-fill ${r.punk ? "is-punk" : "is-other"}" style="width:${Math.max(5,Math.min(100,pct)).toFixed(1)}%"></div></div><div class="bar-val${r.punk ? " is-punk" : ""}">${r.val} ${b.unit}</div>`;
    el.appendChild(row);
  }
}
function renderQ8(key) {
  curQ8 = key; const d = Q8_MODELS[key]; if (!d) return;
  document.getElementById("q8-fp32").textContent = d.fp32;
  document.getElementById("q8-quant").textContent = d.q;
  document.getElementById("q8-tps").textContent = d.tps;
  document.getElementById("q8-load").textContent = d.load;
  document.getElementById("q8-note").textContent = tr(d.nk);
}
function updateWasmBadge() {
  if (!wasm) return;
  document.getElementById("wasm-badge-text").textContent = tr("wasm_ok").replace("{kb}", (wasmBytes / 1024).toFixed(1)).replace("{nf}", String(wasmFnCount));
}
function applyLang(lang, persist) {
  if (!window.PUNK_I18N || !window.PUNK_I18N[lang]) lang = "en";
  curLang = lang;
  document.documentElement.lang = lang;
  document.title = tr("meta_title");
  const md = document.querySelector("meta[name='description']"); if (md) md.setAttribute("content", tr("meta_desc"));
  const sel = document.getElementById("lang-select"); if (sel) sel.value = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.getAttribute("data-i18n"); const v = tr(k); if (v !== k) el.textContent = v; });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { const k = el.getAttribute("data-i18n-html"); const v = tr(k); if (v !== k) el.innerHTML = v; });
  const isDark = document.documentElement.getAttribute("data-theme") !== "light";
  document.getElementById("theme-label").textContent = isDark ? tr("theme_paper") : tr("theme_ink");
  document.getElementById("pal-btn").textContent = tr("pal_pfx") + PALS[cPal];
  renderBench(curBench); renderQ8(curQ8); updateWasmBadge();
  if (wasm) runLiveBenchmarks();
  if (persist) { try { localStorage.setItem("punk-lang", lang); } catch {} try { const u = new URL(window.location.href); if (lang === "en") u.searchParams.delete("lang"); else u.searchParams.set("lang", lang); history.replaceState(null, "", u.toString()); } catch {} }
}
function setCanvasMode(mode) {
  cMode = mode; cancelAnimationFrame(rafId);
  ["raycast", "fractal", "plasma"].forEach(m => { const b = document.getElementById("mode-" + m); if (b) { b.classList.toggle("active", m === mode); b.setAttribute("aria-pressed", String(m === mode)); } });
  if (mode === "fractal") drawFractal(); else animLoop();
}
async function bootPunkWasm() {
  try {
    const resp = await fetch("punk_engine.wasm");
    const buf = await resp.arrayBuffer();
    wasmBytes = buf.byteLength;
    const { instance } = await WebAssembly.instantiate(buf);
    wasm = instance.exports;
    wasmFnCount = Object.keys(wasm).filter(k => typeof wasm[k] === "function").length;
    updateWasmBadge();
    runPlayground();
    setCanvasMode("raycast");
    setTimeout(runLiveBenchmarks, 100);
  } catch (err) {
    document.getElementById("wasm-badge-text").textContent = "WASM load error: " + err.message;
  }
}
document.getElementById("play-code").value = PRESETS.hello;
document.getElementById("play-run").addEventListener("click", runPlayground);
document.getElementById("play-code").addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runPlayground(); } });
document.querySelectorAll(".preset-btn[data-preset]").forEach(btn => btn.addEventListener("click", () => { document.querySelectorAll(".preset-btn[data-preset]").forEach(x => { x.classList.remove("active"); x.setAttribute("aria-pressed","false"); }); btn.classList.add("active"); btn.setAttribute("aria-pressed","true"); document.getElementById("play-code").value = PRESETS[btn.dataset.preset]; runPlayground(); }));
document.querySelectorAll(".preset-btn[data-q8]").forEach(btn => btn.addEventListener("click", () => { document.querySelectorAll(".preset-btn[data-q8]").forEach(x => { x.classList.remove("active"); x.setAttribute("aria-pressed","false"); }); btn.classList.add("active"); btn.setAttribute("aria-pressed","true"); renderQ8(btn.dataset.q8); }));
document.getElementById("run-live-bench").addEventListener("click", runLiveBenchmarks);
const cv = document.getElementById("punk-canvas");
cv.addEventListener("click", e => { if (cMode === "fractal") { const r = cv.getBoundingClientRect(); const rx = (e.clientX - r.left) / r.width - 0.5, ry = (e.clientY - r.top) / r.height - 0.5; fCx += rx * fScale * (cv.width / cv.height); fCy += ry * fScale; fScale = Math.max(256, fScale * 0.45); drawFractal(); } else if (cMode === "raycast") { rcAng = (rcAng + 24) & 255; drawRaycastOnce(); } });
cv.addEventListener("contextmenu", e => { e.preventDefault(); if (cMode !== "fractal") return; fScale = Math.min(393216, fScale * 2.1); drawFractal(); });
document.getElementById("mode-raycast").addEventListener("click", () => setCanvasMode("raycast"));
document.getElementById("mode-fractal").addEventListener("click", () => setCanvasMode("fractal"));
document.getElementById("mode-plasma").addEventListener("click", () => setCanvasMode("plasma"));
document.getElementById("pal-btn").addEventListener("click", () => { cPal = (cPal + 1) % 4; document.getElementById("pal-btn").textContent = tr("pal_pfx") + PALS[cPal]; if (cMode === "fractal") drawFractal(); else if (cMode === "raycast") drawRaycastOnce(); });
document.getElementById("zoom-reset").addEventListener("click", () => { fCx = -32768; fCy = 0; fScale = 196608; rcAng = 24; if (cMode === "fractal") drawFractal(); else if (cMode === "raycast") drawRaycastOnce(); });
const bTabs = Array.from(document.querySelectorAll(".bench-tab"));
function activateBenchTab(btn) { bTabs.forEach(t => { const on = t === btn; t.classList.toggle("active", on); t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; }); renderBench(btn.dataset.bench); }
bTabs.forEach((btn, idx) => { btn.addEventListener("click", () => activateBenchTab(btn)); btn.addEventListener("keydown", e => { let ni = -1; if (e.key === "ArrowRight") ni = (idx + 1) % bTabs.length; else if (e.key === "ArrowLeft") ni = (idx - 1 + bTabs.length) % bTabs.length; else if (e.key === "Home") ni = 0; else if (e.key === "End") ni = bTabs.length - 1; if (ni >= 0) { e.preventDefault(); bTabs[ni].focus(); activateBenchTab(bTabs[ni]); } }); });
document.querySelectorAll(".gal-thumb").forEach(btn => btn.addEventListener("click", () => { document.querySelectorAll(".gal-thumb").forEach(t => { t.classList.remove("active"); t.setAttribute("aria-pressed","false"); }); btn.classList.add("active"); btn.setAttribute("aria-pressed","true"); document.getElementById("gal-main").src = btn.dataset.src; document.getElementById("gal-main").alt = btn.dataset.cap; document.getElementById("gal-cap").textContent = btn.dataset.cap; }));
document.getElementById("copy-btn").addEventListener("click", async () => { const cmd = document.getElementById("install-cmd").textContent.trim(); try { await navigator.clipboard.writeText(cmd); } catch {} const b = document.getElementById("copy-btn"); b.textContent = tr("copied"); document.getElementById("copy-status").textContent = tr("copied_sr"); setTimeout(() => b.textContent = tr("copy"), 1800); });
const root = document.documentElement, tLbl = document.getElementById("theme-label");
function applyTheme(t) { root.setAttribute("data-theme", t); tLbl.textContent = t === "dark" ? tr("theme_paper") : tr("theme_ink"); try { localStorage.setItem("punk-theme", t); } catch {} }
try { const s = localStorage.getItem("punk-theme"); if (s === "light" || s === "dark") applyTheme(s); } catch {}
document.getElementById("theme-toggle").addEventListener("click", () => applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));
const navBtn = document.getElementById("nav-toggle"), mobNav = document.getElementById("mobile-nav");
if (navBtn && mobNav) { const closeNav = () => { mobNav.hidden = true; navBtn.setAttribute("aria-expanded", "false"); }; navBtn.addEventListener("click", () => { const open = mobNav.hidden; mobNav.hidden = !open; navBtn.setAttribute("aria-expanded", String(open)); }); mobNav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav)); document.addEventListener("keydown", e => { if (e.key === "Escape" && !mobNav.hidden) { closeNav(); navBtn.focus(); } }); }
const langSel = document.getElementById("lang-select");
if (langSel) langSel.addEventListener("change", () => applyLang(langSel.value, true));
let initLang = "en";
try { const qp = new URLSearchParams(window.location.search).get("lang"); const saved = localStorage.getItem("punk-lang"); if (qp && window.PUNK_I18N && window.PUNK_I18N[qp]) initLang = qp; else if (saved && window.PUNK_I18N && window.PUNK_I18N[saved]) initLang = saved; } catch {}
applyLang(initLang, false);
bootPunkWasm();
