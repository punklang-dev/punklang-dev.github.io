# punklang-dev.github.io

Official GitHub Pages site for the **[punk](https://github.com/punklang-dev/punk)** programming language & ecosystem — **built and powered by `punk` itself!**

- **Static Site Generator**: `src/sitegen.pnk` (+ `sitegen_html.pnk`, `sitegen_css.pnk`, `sitegen_js.pnk`) compiles to a native 0-`libc` Linux x86-64 binary that generates `index.html`, `style.css`, and `app.js`.
- **Live In-Browser WebAssembly Engine**: `src/punk_web_engine.pnk` compiles directly via `punk --target=wasm` into `punk_engine.wasm` (12.8 KB, 31 exported functions, 0 LLVM / 0 Emscripten), powering the live `punk` Playground, live WASM vs JS Benchmark Arena, and 60 FPS Mandelbrot/Plasma Canvas!

Live URL: https://punklang-dev.github.io
