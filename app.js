// punklang-dev.github.io — Interactive verified benchmark charts, copy button & theme toggle
// Every number below comes verbatim from `python3 benchmarks/run_benchmarks.py` (best-of-7, Linux x86-64).

const BENCHMARKS = {
  memstress: {
    title: "Memory Stress — 5,000,000 Allocation & Indexing Ops",
    note: "Lower is better (ms). punk ranks #1 overall (1.53–1.70 ms, 1.1–1.2 MB RSS, 1,872 B static ELF64).",
    unit: "ms",
    rows: [
      { lang: "punk 0.7.0", val: 1.53, punk: true },
      { lang: "clang -O3", val: 1.80 },
      { lang: "Rust -O3", val: 1.88 },
      { lang: "g++ -O3", val: 2.43 },
      { lang: "gcc -O3", val: 2.73 },
      { lang: "Java 21", val: 40.08 },
      { lang: "Node.js", val: 67.94 },
      { lang: "Python 3", val: 135.59 },
    ],
  },
  coldstart: {
    title: "Cold Start — Process Launch + Stdout + Clean Exit",
    note: "Lower is better (ms). punk emits 0-libc static ELF64 binaries starting in 0.17–0.19 ms.",
    unit: "ms",
    rows: [
      { lang: "punk 0.7.0", val: 0.19, punk: true },
      { lang: "g++ -O3", val: 0.48 },
      { lang: "gcc -O3", val: 0.52 },
      { lang: "clang -O3", val: 0.55 },
      { lang: "Rust -O3", val: 0.63 },
      { lang: "Python 3", val: 10.11 },
      { lang: "Java 21", val: 23.38 },
      { lang: "Node.js", val: 54.96 },
    ],
  },
  mandelbrot: {
    title: "Mandelbrot Set — 400×400 Fixed-Point Microbenchmark",
    note: "Lower is better (ms). punk beats gcc -O3, g++ -O3 & Rust -O3 with 1.1 MB RSS and 1,495 B binary.",
    unit: "ms",
    rows: [
      { lang: "clang -O3", val: 5.81 },
      { lang: "punk 0.7.0", val: 5.95, punk: true },
      { lang: "g++ -O3", val: 7.08 },
      { lang: "gcc -O3", val: 7.36 },
      { lang: "Rust -O3", val: 7.39 },
      { lang: "Java 21", val: 30.71 },
      { lang: "Node.js", val: 65.87 },
      { lang: "Python 3", val: 794.03 },
    ],
  },
  nqueens: {
    title: "N-Queens (N = 12) — Recursive Backtracking (CLBG-Style)",
    note: "Lower is better (ms). Identical algorithm across all languages. punk uses #1 lowest RSS (1.2 MB) and #1 fastest compile (2.0 ms).",
    unit: "ms",
    rows: [
      { lang: "g++ -O3", val: 5.11 },
      { lang: "gcc -O3", val: 5.30 },
      { lang: "clang -O3", val: 5.33 },
      { lang: "Rust -O3", val: 5.43 },
      { lang: "punk 0.7.0", val: 6.03, punk: true },
      { lang: "Java 21", val: 29.25 },
      { lang: "Node.js", val: 61.37 },
      { lang: "Python 3", val: 145.93 },
    ],
  },
  sieve: {
    title: "Sieve of Eratosthenes — 100,000 × 30 Iterations",
    note: "Lower is better (ms). 1.00× parity with gcc -O3 via general positivity BCE + direct SIB addressing.",
    unit: "ms",
    rows: [
      { lang: "gcc -O3", val: 5.13 },
      { lang: "punk 0.7.0", val: 5.18, punk: true },
    ],
  },
  binsize: {
    title: "Compiled Binary Size — Cold Start Executable (KB)",
    note: "Lower is better (KB). punk emits a 1,203 B static ELF64 with zero libc, vs 16 KB (gcc/clang/g++) and 4.5 MB (Rust).",
    unit: "KB",
    rows: [
      { lang: "punk 0.7.0", val: 1.2, punk: true },
      { lang: "gcc -O3", val: 16.0 },
      { lang: "g++ -O3", val: 16.0 },
      { lang: "clang -O3", val: 16.0 },
      { lang: "Rust -O3", val: 4500.0 },
    ],
  },
};

function renderBench(key) {
  const b = BENCHMARKS[key];
  if (!b) return;
  document.getElementById("bench-title").textContent = b.title;
  document.getElementById("bench-note").textContent = b.note;

  const maxVal = Math.max(...b.rows.map((r) => r.val));
  const minVal = Math.min(...b.rows.map((r) => r.val));
  const useLog = maxVal / Math.max(minVal, 0.01) > 25;

  const container = document.getElementById("bench-bars");
  container.replaceChildren();

  b.rows.forEach((r) => {
    const row = document.createElement("div");
    row.className = "bar-row";

    const lang = document.createElement("div");
    lang.className = "bar-lang" + (r.punk ? " is-punk" : "");
    lang.textContent = r.lang;

    const track = document.createElement("div");
    track.className = "bar-track";

    const fill = document.createElement("div");
    fill.className = "bar-fill " + (r.punk ? "is-punk" : "is-other");
    const pct = useLog
      ? (Math.log10(r.val + 1) / Math.log10(maxVal + 1)) * 100
      : (r.val / maxVal) * 100;
    fill.style.width = `${Math.max(4, Math.min(100, pct)).toFixed(1)}%`;
    track.appendChild(fill);

    const val = document.createElement("div");
    val.className = "bar-val" + (r.punk ? " is-punk" : "");
    val.textContent = `${r.val} ${b.unit}`;

    row.append(lang, track, val);
    container.appendChild(row);
  });
}

document.querySelectorAll(".bench-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".bench-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderBench(btn.dataset.bench);
  });
});

// Copy 1-line installer
const copyBtn = document.getElementById("copy-btn");
const copyStatus = document.getElementById("copy-status");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const cmd = document.getElementById("install-cmd").textContent.trim();
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = cmd;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copyBtn.textContent = "Copied!";
    copyStatus.textContent = "Install command copied to clipboard.";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
      copyStatus.textContent = "";
    }, 1800);
  });
}

// Theme toggle (persists preference, defaults to dark)
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
function applyTheme(t) {
  root.setAttribute("data-theme", t);
  if (themeLabel) themeLabel.textContent = t === "dark" ? "Light" : "Dark";
  try { localStorage.setItem("punk-theme", t); } catch {}
}
try {
  const saved = localStorage.getItem("punk-theme");
  if (saved === "light" || saved === "dark") applyTheme(saved);
} catch {}
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
}

renderBench("memstress");
