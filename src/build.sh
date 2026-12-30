#!/bin/sh
# build.sh — Compile the punk WASM Web Engine & Native punk Static Site Generator
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"
PUNK="../punk"
if ! [ -x "$PUNK" ]; then PUNK="punk"; fi

mkdir -p dist/assets
echo "[1/2] Compiling punk_web_engine.pnk -> dist/punk_engine.wasm (native punk --target=wasm)..."
"$PUNK" --target=wasm punk_web_engine.pnk dist/punk_engine.wasm

echo "[2/2] Compiling & running sitegen.pnk (100% pure punk Static Site Generator, 0 libc)..."
"$PUNK" sitegen.pnk /tmp/punk_sitegen
/tmp/punk_sitegen
rm -f /tmp/punk_sitegen

ls -lh dist/
