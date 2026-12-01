#!/usr/bin/env bash
# Converts raw phone media in ./Content into web-ready files under ./public.
# Uses only macOS built-ins (sips, avconvert, qlmanage) so no extra tooling is needed.
# Raw files stay out of git (see .gitignore); only the optimised output is committed.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=Content

img() { # img <source name> <dest path relative to public/images>
  mkdir -p "public/images/$(dirname "$2")"
  sips -Z 1600 -s format jpeg -s formatOptions 78 "$SRC/$1" --out "public/images/$2" >/dev/null
}

vid() { # vid <source name> <dest name> <seconds>
  mkdir -p public/videos /tmp/rr-poster
  avconvert -s "$SRC/$1" -p Preset960x540 -o "public/videos/$2.mp4" --duration "$3" --replace >/dev/null
  qlmanage -t -s 900 -o /tmp/rr-poster "public/videos/$2.mp4" >/dev/null 2>&1
  sips -s format jpeg -s formatOptions 72 "/tmp/rr-poster/$2.mp4.png" --out "public/videos/$2.jpg" >/dev/null
}

W="WhatsApp Image 2026-11-30 at"
V="WhatsApp Video 2026-11-30 at"

# Team & workshop
img "$W 22.00.18.jpeg"     team/group-outside.jpg
img "$W 22.00.19 (1).jpeg" team/group-workshop.jpg
img "$W 22.00.19 (2).jpeg" team/leadership.jpg
img "$W 22.00.20.jpeg"     team/workshop-painting.jpg
img "$W 22.00.19 (3).jpeg" team/workshop-packing.jpg
img "$W 22.03.57 (1).jpeg" team/member-1.jpg
img "$W 22.03.57.jpeg"     team/member-2.jpg
img "$W 22.03.58.jpeg"     team/member-3.jpg
img "$W 22.07.14 (1).jpeg" team/member-4.jpg
img "$W 22.07.14 (2).jpeg" team/member-5.jpg
img "$W 22.07.14.jpeg"     team/member-6.jpg
img "$W 22.07.16.jpeg"     team/member-7.jpg

# Wax diyas — grouped by mould shape and rim finish
img "$W 22.07.30.jpeg"     products/d1/1.jpg   # gold round, lime
img "$W 22.07.40 (2).jpeg" products/d1/2.jpg   # gold round, pink
img "$W 22.07.27.jpeg"     products/d1/3.jpg   # gold round, white & magenta
img "$W 22.07.41 (2).jpeg" products/d1/4.jpg   # red-gold round, olive
img "$W 22.07.40 (1).jpeg" products/d2/1.jpg   # silver round, turquoise
img "$W 22.07.41 (1).jpeg" products/d2/2.jpg   # silver round, pink
img "$W 22.07.41.jpeg"     products/d2/3.jpg   # silver round, rose
img "$W 22.07.29.jpeg"     products/d2/4.jpg   # silver round, violet
img "$W 22.07.39.jpeg"     products/d3/1.jpg   # kairi, green
img "$W 22.07.40.jpeg"     products/d3/2.jpg   # kairi, turquoise
img "$W 22.07.38.jpeg"     products/d3/3.jpg   # kairi, lime
img "$W 22.07.39 (2).jpeg" products/d4/1.jpg   # phool, turquoise silver
img "$W 22.07.39 (1).jpeg" products/d4/2.jpg   # phool, orange gold

# Videos (9-second muted loops, 960px, posters generated alongside)
vid "$V 22.03.56.mp4"     diya-batch 9
vid "$V 22.00.18.mp4"     packing 9
vid "$V 22.07.39.mp4"     red-diyas 9
vid "$V 22.07.26.mp4"     packed-diya 9
vid "$V 22.07.38.mp4"     wax-diyas 9
vid "$V 22.03.56 (1).mp4" plain-karwa 9
vid "$V 22.03.57.mp4"     plain-karwa-detail 9
vid "$V 22.03.56 (2).mp4" kulhad 9
vid "$V 21.59.57.mp4"     stock 9
vid "$V 22.07.23.mp4"     gold-diya 9
