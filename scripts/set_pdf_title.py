#!/usr/bin/env python3
"""Set a PDF's document title (and author/subject) so it reads correctly in
Acrobat's title bar, in email previews and in a recipient's file manager.
Chrome's print-to-PDF leaves /Info empty, so run this after print_deck.js.

Run: python3 scripts/set_pdf_title.py <file.pdf> "<Title>" ["<Subject>"]
"""
import sys
from pypdf import PdfReader, PdfWriter

path, title = sys.argv[1], sys.argv[2]
subject = sys.argv[3] if len(sys.argv) > 3 else ""
r = PdfReader(path)
w = PdfWriter()
for page in r.pages:
    w.add_page(page)
w.add_metadata({"/Title": title, "/Author": "Krim", "/Subject": subject,
                "/Creator": "Krim", "/Producer": "Krim"})
with open(path, "wb") as f:
    w.write(f)
print(f"{path}: title set to {title!r}")
