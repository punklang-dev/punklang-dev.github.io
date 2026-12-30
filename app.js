// Generated natively by sitegen.pnk — thin DOM bridge to punk_engine.wasm
let wasm = null; let wasmBytes = 0;
const PRESETS = {
  hello: `// Executed live inside punk_engine.wasm (compiled by punk --target=wasm!)\nfn main() -> i64 {\n    let mut sum = 0\n    for i in 1..=100 { sum += i }\n    println("Gauss sum 1..=100 = {}", sum)\n    println("WASM recursive fib(24) = {}", fib(24))\n    println("Primes <= 10,000 = {}", sieve(10000))\n    println("Longest Collatz <= 1,000 = {}", collatz(1000))\n    return 0\n}`,
  fib: `// Iterative Fibonacci up to Fib(40) in pure punk\nfn main() -> i64 {\n    let mut a = 0\n    let mut b = 1\n    for i in 1..=15 {\n        println("Fib({}) = {}", i, b)\n        let next = a + b\n        a = b\n        b = next\n    }\n    return 0\n}`,
  primes: `// Native prime counting in punk WASM\nfn main() -> i64 {\n    for k in 1..=5 {\n        let lim = k * 10000\n        println("Primes <= {} : {}", lim, sieve(lim))\n    }\n    return 0\n}`,
  ifexpr: `// punk 0.7.0 if-expressions, bitwise ops & inclusive ranges\nfn main() -> i64 {\n    let mut xor_acc = 0\n    for i in 1..=12 {\n        let val = if (i & 1) == 0 { i * i } else { i << 3 }\n        xor_acc = xor_acc ^ val\n        println("i={} -> val={}", i, val)\n    }\n    println("Final XOR checksum = {}", xor_acc)\n    return 0\n}`,
  collatz: `// Collatz hailstone sequence trace for n = 27\nfn main() -> i64 {\n    let mut n = 27\n    let mut steps = 0\n    let mut peak = n\n    while n != 1 {\n        if (n & 1) == 0 { n = n >> 1 } else { n = n * 3 + 1 }\n        if n > peak { peak = n }\n        steps += 1\n    }\n    println("n=27 reached 1 in {} steps (peak={})", steps, peak)\n    return 0\n}`
};
const BENCHMARKS = {
  memstress: { title: "Memory Stress — 5,000,000 Allocation & Indexing Ops", note: "Lower is better (ms). punk wins #1 overall (1.53 ms, 1.1 MB RSS, 1,872 B static ELF64).", unit: "ms", rows: [{lang:"punk 0.7.0",val:1.53,punk:true},{lang:"clang -O3",val:1.80},{lang:"Rust -O3",val:1.88},{lang:"g++ -O3",val:2.43},{lang:"gcc -O3",val:2.73},{lang:"Java 21",val:40.08},{lang:"Node.js",val:67.94},{lang:"Python 3",val:135.59}] },
  coldstart: { title: "Cold Start — Launch + Stdout + Exit", note: "Lower is better (ms). 0-libc static ELF64 starts in 0.17–0.19 ms.", unit: "ms", rows: [{lang:"punk 0.7.0",val:0.17,punk:true},{lang:"g++ -O3",val:0.48},{lang:"gcc -O3",val:0.52},{lang:"clang -O3",val:0.55},{lang:"Rust -O3",val:0.63},{lang:"Python 3",val:10.11},{lang:"Java 21",val:23.38},{lang:"Node.js",val:54.96}] },
  mandelbrot: { title: "Mandelbrot Set — 400x400 Fixed-Point", note: "Lower is better (ms). punk beats gcc -O3, g++ -O3 & Rust -O3 with 1,495 B binary.", unit: "ms", rows: [{lang:"clang -O3",val:5.81},{lang:"punk 0.7.0",val:5.95,punk:true},{lang:"g++ -O3",val:7.08},{lang:"gcc -O3",val:7.36},{lang:"Rust -O3",val:7.39},{lang:"Java 21",val:30.71},{lang:"Node.js",val:65.87},{lang:"Python 3",val:794.03}] },
  nqueens: { title: "N-Queens (N = 12) — Recursive Backtracking", note: "Lower is better (ms). Identical algorithm. punk has #1 lowest RSS (1.2 MB) & #1 compile speed (2.0 ms).", unit: "ms", rows: [{lang:"g++ -O3",val:5.11},{lang:"gcc -O3",val:5.30},{lang:"clang -O3",val:5.33},{lang:"Rust -O3",val:5.43},{lang:"punk 0.7.0",val:6.03,punk:true},{lang:"Java 21",val:29.25},{lang:"Node.js",val:61.37},{lang:"Python 3",val:145.93}] },
  sieve: { title: "Sieve of Eratosthenes — 100,000 x 30 Iterations", note: "Lower is better (ms). 1.00x parity with gcc -O3 via positivity BCE + direct SIB addressing.", unit: "ms", rows: [{lang:"gcc -O3",val:5.13},{lang:"punk 0.7.0",val:5.18,punk:true}] },
  binsize: { title: "Compiled Binary Size — Cold Start Executable (KB)", note: "Lower is better (KB). 1.2 KB static ELF64 (0 libc) vs 16 KB (gcc/clang) & 4.5 MB (Rust).", unit: "KB", rows: [{lang:"punk 0.7.0",val:1.2,punk:true},{lang:"gcc -O3",val:16.0},{lang:"g++ -O3",val:16.0},{lang:"clang -O3",val:16.0},{lang:"Rust -O3",val:4500.0}] }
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
  document.getElementById("play-out").textContent = out || "(program exited with no stdout)";
  document.getElementById("play-time").textContent = `executed in ${dt.toFixed(2)} ms (WASM)`;
}
const PALS = ["Punk Neon", "Aurora", "Inferno", "Cyber Violet"];
let cMode = "fractal", cPal = 0, fCx = -32768, fCy = 0, fScale = 196608, pTick = 0, rafId = 0;
function blitCanvas(ms, label) {
  const cv = document.getElementById("punk-canvas");
  const ctx = cv.getContext("2d");
  const view = new Uint8ClampedArray(wasm.memory.buffer, 262144, cv.width * cv.height * 4);
  ctx.putImageData(new ImageData(view, cv.width, cv.height), 0, 0);
  document.getElementById("canvas-fps").textContent = `${label} · ${ms.toFixed(1)} ms`;
}
function drawFractal() {
  if (!wasm) return;
  const cv = document.getElementById("punk-canvas");
  const t0 = performance.now();
  wasm.render_fractal(BigInt(cv.width), BigInt(cv.height), BigInt(Math.round(fCx)), BigInt(Math.round(fCy)), BigInt(Math.round(fScale)), 84n, BigInt(cPal));
  blitCanvas(performance.now() - t0, "Mandelbrot WASM");
}
function plasmaLoop() {
  if (!wasm || cMode !== "plasma") return;
  const cv = document.getElementById("punk-canvas");
  const t0 = performance.now();
  wasm.render_plasma(BigInt(cv.width), BigInt(cv.height), BigInt(pTick++), BigInt(cPal));
  blitCanvas(performance.now() - t0, "Plasma WASM");
  rafId = requestAnimationFrame(plasmaLoop);
}
function jsFib(n) { return n <= 1 ? n : jsFib(n - 1) + jsFib(n - 2); }
function jsSieve(lim, reps) { const a = new Uint8Array(lim + 1); let c = 0; for (let r = 0; r < reps; r++) { a.fill(1); a[0] = a[1] = 0; for (let p = 2; p * p <= lim; p++) if (a[p]) for (let m = p * p; m <= lim; m += p) a[m] = 0; c = 0; for (let i = 2; i <= lim; i++) if (a[i]) c++; } return c; }
function jsCollatz(lim) { let best = 0; for (let n = 1; n <= lim; n++) { let x = n, s = 0; while (x !== 1) { x = (x % 2 === 0) ? x / 2 : x * 3 + 1; s++; } if (s > best) best = s; } return best; }
function jsMandel(w, h, mi) { let t = 0; for (let py = 0; py < h; py++) { const ci = Math.trunc((py * 24000) / h) - 12000; for (let px = 0; px < w; px++) { const cr = Math.trunc((px * 35000) / w) - 25000; let zr = 0, zi = 0, it = 0; while (it < mi) { const zr2 = Math.trunc((zr * zr) / 10000), zi2 = Math.trunc((zi * zi) / 10000); if (zr2 + zi2 > 40000) break; zi = Math.trunc((2 * zr * zi) / 10000) + ci; zr = zr2 - zi2 + cr; it++; } t += it; } } return t; }
function jsCrc32(n, reps) { const b = new Uint8Array(n); for (let i = 0; i < n; i++) b[i] = (i * 31 + 17) & 255; let crc = 0; for (let r = 0; r < reps; r++) { crc = 0xffffffff; for (let i = 0; i < n; i++) { crc ^= b[i]; for (let k = 0; k < 8; k++) crc = (crc & 1) ? ((crc >>> 1) ^ 0xedb88320) : (crc >>> 1); } crc = (crc ^ 0xffffffff) >>> 0; } return crc; }
function runLiveBenchmarks() {
  if (!wasm) return;
  const tests = [
    { name: "Recursive fib(33)", runW: () => Number(wasm.bench_fib(33n)), runJ: () => jsFib(33) },
    { name: "Sieve 50k x 15", runW: () => Number(wasm.bench_sieve(50000n, 15n)), runJ: () => jsSieve(50000, 15) },
    { name: "Collatz Max (100k)", runW: () => Number(wasm.bench_collatz(100000n)), runJ: () => jsCollatz(100000) },
    { name: "Mandelbrot 240x180", runW: () => Number(wasm.bench_mandel_checksum(240n, 180n, 96n)), runJ: () => jsMandel(240, 180, 96) },
    { name: "IEEE CRC32 (4KB x 16)", runW: () => Number(wasm.bench_crc32(4096n, 16n)), runJ: () => jsCrc32(4096, 16) }
  ];
  const box = document.getElementById("live-bench-rows");
  box.replaceChildren();
  for (const t of tests) {
    const tw0 = performance.now(); const rw = t.runW(); const tw = performance.now() - tw0;
    const tj0 = performance.now(); const rj = t.runJ(); const tj = performance.now() - tj0;
    const mx = Math.max(tw, tj, 0.1);
    const ok = rw === rj ? "OK" : "DIFF";
    const item = document.createElement("div"); item.className = "lb-item";
    item.innerHTML = `<div class="lb-top"><span>${t.name}</span><span class="lb-ratio">chk=${rw} (${ok})</span></div>` +
      `<div class="lb-bars"><div class="lb-line"><span class="bar-lang is-punk">punk WASM</span><div class="bar-track"><div class="bar-fill is-punk" style="width:${Math.max(5,(tw/mx)*100).toFixed(1)}%"></div></div><span class="bar-val is-punk">${tw.toFixed(1)} ms</span></div>` +
      `<div class="lb-line"><span class="bar-lang">Browser JS</span><div class="bar-track"><div class="bar-fill is-other" style="width:${Math.max(5,(tj/mx)*100).toFixed(1)}%"></div></div><span class="bar-val">${tj.toFixed(1)} ms</span></div></div>`;
    box.appendChild(item);
  }
}
function renderBench(key) {
  const b = BENCHMARKS[key]; if (!b) return;
  document.getElementById("bench-title").textContent = b.title;
  document.getElementById("bench-note").textContent = b.note;
  const maxV = Math.max(...b.rows.map(r => r.val)), minV = Math.min(...b.rows.map(r => r.val));
  const logS = maxV / Math.max(minV, 0.01) > 25;
  const el = document.getElementById("bench-bars"); el.replaceChildren();
  for (const r of b.rows) {
    const pct = logS ? (Math.log10(r.val + 1) / Math.log10(maxV + 1)) * 100 : (r.val / maxV) * 100;
    const row = document.createElement("div"); row.className = "bar-row";
    row.innerHTML = `<div class="bar-lang${r.punk ? " is-punk" : ""}">${r.lang}</div><div class="bar-track"><div class="bar-fill ${r.punk ? "is-punk" : "is-other"}" style="width:${Math.max(4,Math.min(100,pct)).toFixed(1)}%"></div></div><div class="bar-val${r.punk ? " is-punk" : ""}">${r.val} ${b.unit}</div>`;
    el.appendChild(row);
  }
}
async function bootPunkWasm() {
  try {
    const resp = await fetch("punk_engine.wasm");
    const buf = await resp.arrayBuffer();
    wasmBytes = buf.byteLength;
    const { instance } = await WebAssembly.instantiate(buf);
    wasm = instance.exports;
    const nf = Object.keys(wasm).filter(k => typeof wasm[k] === "function").length;
    document.getElementById("wasm-badge-text").textContent = `punk_engine.wasm active (${(wasmBytes/1024).toFixed(1)} KB, ${nf} punk fns) — compiled by punk --target=wasm`;
    runPlayground();
    drawFractal(); setTimeout(runLiveBenchmarks, 80);
  } catch (err) {
    document.getElementById("wasm-badge-text").textContent = "WASM load error: " + err.message;
  }
}
document.getElementById("play-code").value = PRESETS.hello;
document.getElementById("play-run").addEventListener("click", runPlayground);
document.getElementById("play-code").addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runPlayground(); } });
document.querySelectorAll(".preset-btn[data-preset]").forEach(btn => btn.addEventListener("click", () => { document.querySelectorAll(".preset-btn[data-preset]").forEach(x => x.classList.remove("active")); btn.classList.add("active"); document.getElementById("play-code").value = PRESETS[btn.dataset.preset]; runPlayground(); }));
document.getElementById("run-live-bench").addEventListener("click", runLiveBenchmarks);
const cv = document.getElementById("punk-canvas");
cv.addEventListener("click", e => { if (cMode !== "fractal") return; const r = cv.getBoundingClientRect(); const rx = (e.clientX - r.left) / r.width - 0.5, ry = (e.clientY - r.top) / r.height - 0.5; fCx += rx * fScale * (cv.width / cv.height); fCy += ry * fScale; fScale = Math.max(256, fScale * 0.45); drawFractal(); });
cv.addEventListener("contextmenu", e => { e.preventDefault(); if (cMode !== "fractal") return; fScale = Math.min(393216, fScale * 2.1); drawFractal(); });
document.getElementById("mode-fractal").addEventListener("click", () => { cMode = "fractal"; cancelAnimationFrame(rafId); document.getElementById("mode-fractal").classList.add("active"); document.getElementById("mode-plasma").classList.remove("active"); drawFractal(); });
document.getElementById("mode-plasma").addEventListener("click", () => { cMode = "plasma"; document.getElementById("mode-plasma").classList.add("active"); document.getElementById("mode-fractal").classList.remove("active"); cancelAnimationFrame(rafId); plasmaLoop(); });
document.getElementById("pal-btn").addEventListener("click", () => { cPal = (cPal + 1) % 4; document.getElementById("pal-btn").textContent = "Palette: " + PALS[cPal]; if (cMode === "fractal") drawFractal(); });
document.getElementById("zoom-reset").addEventListener("click", () => { fCx = -32768; fCy = 0; fScale = 196608; if (cMode === "fractal") drawFractal(); });
document.querySelectorAll(".bench-tab").forEach(btn => btn.addEventListener("click", () => { document.querySelectorAll(".bench-tab").forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected","false"); }); btn.classList.add("active"); btn.setAttribute("aria-selected","true"); renderBench(btn.dataset.bench); }));
document.querySelectorAll(".gal-thumb").forEach(btn => btn.addEventListener("click", () => { document.querySelectorAll(".gal-thumb").forEach(t => t.classList.remove("active")); btn.classList.add("active"); document.getElementById("gal-main").src = btn.dataset.src; document.getElementById("gal-cap").textContent = btn.dataset.cap; }));
document.getElementById("copy-btn").addEventListener("click", async () => { const cmd = document.getElementById("install-cmd").textContent.trim(); try { await navigator.clipboard.writeText(cmd); } catch {} const b = document.getElementById("copy-btn"); b.textContent = "Copied!"; setTimeout(() => b.textContent = "Copy", 1800); });
const root = document.documentElement, tLbl = document.getElementById("theme-label");
function applyTheme(t) { root.setAttribute("data-theme", t); tLbl.textContent = t === "dark" ? "Light" : "Dark"; try { localStorage.setItem("punk-theme", t); } catch {} }
try { const s = localStorage.getItem("punk-theme"); if (s === "light" || s === "dark") applyTheme(s); } catch {}
document.getElementById("theme-toggle").addEventListener("click", () => applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));
const navBtn = document.getElementById("nav-toggle"), mobNav = document.getElementById("mobile-nav");
if (navBtn && mobNav) { navBtn.addEventListener("click", () => { const open = mobNav.hidden; mobNav.hidden = !open; navBtn.setAttribute("aria-expanded", String(open)); }); mobNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { mobNav.hidden = true; navBtn.setAttribute("aria-expanded", "false"); })); }
renderBench("memstress");
bootPunkWasm();
