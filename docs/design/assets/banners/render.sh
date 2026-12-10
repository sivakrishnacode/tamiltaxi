#!/usr/bin/env bash
# Renders each banner's HTML to a 1200 × 600 JPG next to it, ready for Admin › Engage › In-app › New picture.
# Usage: ./render.sh [name ...]   (default: every *.html here)
set -euo pipefail
cd "$(dirname "$0")"
names=("$@")
if [ ${#names[@]} -eq 0 ]; then for f in *.html; do names+=("${f%.html}"); done; fi
for n in "${names[@]}"; do
  google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,600 --virtual-time-budget=3000 --allow-file-access-from-files \
    --screenshot="$PWD/$n.png" "file://$PWD/$n.html" 2>/dev/null
  python3 -c "import sys; from PIL import Image; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=88, optimize=True, progressive=True)" "$n.png" "$n.jpg"
  rm "$n.png"
  echo "$n.jpg"
done
