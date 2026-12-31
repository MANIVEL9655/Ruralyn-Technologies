#!/usr/bin/env bash
# Rebuilds the self-hosted fonts in src/assets/fonts from the open-source originals.
# Needs: npm, and `pip install fonttools brotli`.
set -euo pipefail

out="$(cd "$(dirname "$0")/.." && pwd)/src/assets/fonts"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

fetch() { # package@version
  mkdir -p "$tmp/$1"
  (cd "$tmp/$1" && tar xzf "$(npm pack --silent "@fontsource-variable/$1@$2")" --strip-components=1)
}
fetch anek-latin 6.0.2
fetch anek-tamil 6.0.0
fetch jetbrains-mono 6.0.2

anek_latin="$tmp/anek-latin/files/anek-latin-latin-standard-normal.woff2"
anek_tamil="$tmp/anek-tamil/files/anek-tamil-tamil-standard-normal.woff2"
mono="$tmp/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2"

latin="U+0020-007E,U+00A0,U+00A9,U+00B7,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026"
tamil="U+0B80-0BFF,U+200C,U+200D,U+25CC"

subset() { # source, output name, unicodes, axis limits...
  local src=$1 name=$2 unicodes=$3
  shift 3
  fonttools varLib.instancer -q "$src" "$@" -o "$tmp/$name.ttf"
  pyftsubset "$tmp/$name.ttf" --unicodes="$unicodes" --layout-features-=dlig,frac,numr,dnom,sups,subs,ordn,zero \
    --flavor=woff2 --output-file="$out/$name.woff2"
}

# Text: variable weight. Display: one condensed bold cut, so the headline font stays tiny.
subset "$anek_latin" anek-latin "$latin" wdth=100 wght=400:700
subset "$anek_latin" anek-latin-display "$latin" wdth=80 wght=700
subset "$anek_tamil" anek-tamil "$tamil" wdth=100 wght=400:700
subset "$anek_tamil" anek-tamil-display "$tamil" wdth=80 wght=700
subset "$mono" jetbrains-mono "$latin" wght=500
# Only the letters of "தமிழ்", so the language button does not pull in the full Tamil font.
subset "$anek_tamil" anek-tamil-toggle "U+0BA4,U+0BAE,U+0BBF,U+0BB4,U+0BCD" wdth=100 wght=600

cp "$tmp/anek-latin/LICENSE" "$out/OFL-Anek.txt"
cp "$tmp/jetbrains-mono/LICENSE" "$out/OFL-JetBrainsMono.txt"
ls -l "$out"
