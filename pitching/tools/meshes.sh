#!/bin/sh
# 人体・用具メッシュの再生成(numpy, scipy, scikit-image が必要)
set -e; cd "$(dirname "$0")/.."; T=${1:-$(mktemp -d)}; mkdir -p "$T"
node tools/export_bind.mjs "$T/bind.json" >/dev/null; python3 tools/body.py "$T/bind.json" "$T"; PYTHONPATH=tools python3 tools/parts.py "$T/bind.json" "$T" src/data/meshes.bin
