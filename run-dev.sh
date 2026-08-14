#!/bin/bash
# Dev server launcher.
# This Mac has no system Node/npm — a portable Node 22 LTS lives beside the app
# in ../_toolchain, so put it on PATH before delegating to npm.
# Paths are derived from this script's own location, so the project can be moved
# without editing anything here.
set -e

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd)"
NODE_BIN="$ROOT/_toolchain/node-v22.23.2-darwin-arm64/bin"

if [ ! -x "$NODE_BIN/node" ]; then
  echo "run-dev.sh: portable Node not found at $NODE_BIN" >&2
  exit 1
fi

export PATH="$NODE_BIN:$PATH"
cd "$HERE"

# Port must match .claude/launch.json so preview_start can attach.
PORT="${PORT:-3111}"
exec npm run dev -- -p "$PORT"
