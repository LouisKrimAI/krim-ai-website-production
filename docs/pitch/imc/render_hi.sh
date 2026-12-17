#!/bin/zsh
# Render every slide of a .pptx by splitting it into single-slide decks and
# using macOS Quick Look, which renders Office files faithfully (LibreOffice
# needs a password to install; PowerPoint's sandbox blocks scripted export).
set -e
DECK="$1"; OUT="${2:-render}"
WORK=$(mktemp -d); rm -rf "$OUT"; mkdir -p "$OUT"
python3 -c "import zipfile,sys; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])" "$DECK" "$WORK"
N=$(python3 - "$WORK" <<'PY'
import re,sys
x=open(sys.argv[1]+'/ppt/presentation.xml').read()
print(len(re.findall(r'<p:sldId ',x)))
PY
)
for i in $(seq 1 $N); do
  TMP=$(mktemp -d); cp -R "$WORK"/. "$TMP"/
  python3 - "$TMP" "$i" <<'PY'
import re,sys
p=sys.argv[1]+'/ppt/presentation.xml'; keep=int(sys.argv[2])
x=open(p).read()
lst=re.search(r'(<p:sldIdLst>)(.*?)(</p:sldIdLst>)',x,re.S)
ids=re.findall(r'<p:sldId [^/]*?/>',lst.group(2))
open(p,'w').write(x.replace(lst.group(0), lst.group(1)+ids[keep-1]+lst.group(3)))
PY
  (cd "$TMP" && zip -qXr "$TMP/one.pptx" . -x "one.pptx")
  qlmanage -t -s 3200 -o "$OUT" "$TMP/one.pptx" >/dev/null 2>&1
  mv "$OUT/one.pptx.png" "$OUT/slide-$i.png" 2>/dev/null || echo "slide $i failed"
  rm -rf "$TMP"
done
rm -rf "$WORK"
ls "$OUT"
