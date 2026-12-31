#!/usr/bin/env python3
"""Regenerate the downloadable CV from cv.html.

Run from any working directory after installing reportlab and lxml:
    python -m pip install reportlab lxml
    python scripts/generate_cv_pdf.py
Commit the regenerated PDF alongside changes to the CV HTML.
"""
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr
from urllib.parse import urljoin

from lxml import html
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Image, Table, TableStyle, HRFlowable, Spacer,
    KeepTogether,
)

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://rahadul231.github.io/rahadul-portfolio/"
OUTPUT = ROOT / "Md-Rahadul-Islam-CV.pdf"
doc = html.parse(str(ROOT / "cv.html"), parser=html.HTMLParser(encoding="utf-8"))
INK = colors.HexColor("#111111")
LINK = "#174a80"
styles = {
    "name": ParagraphStyle("Name", fontName="Helvetica-Bold", fontSize=23,
                           leading=26, textColor=INK, spaceAfter=5),
    "body": ParagraphStyle("Body", fontName="Helvetica", fontSize=10.5,
                           leading=14.2, textColor=INK, spaceAfter=3.4),
    "heading": ParagraphStyle("Heading", fontName="Helvetica-Bold", fontSize=12,
                              leading=14.5, textColor=INK, spaceAfter=4,
                              keepWithNext=True),
    "bullet": ParagraphStyle("Bullet", fontName="Helvetica", fontSize=10.5,
                             leading=14.2, textColor=INK, spaceAfter=2.5,
                             leftIndent=14, bulletIndent=2),
}


def inline(el):
    """Retain the CV's emphasis and anchors as PDF text/link annotations."""
    parts = [escape(el.text or "")]
    for child in el:
        tag = child.tag.lower() if isinstance(child.tag, str) else ""
        if tag in ("strong", "b"):
            parts.append("<b>" + inline(child) + "</b>")
        elif tag in ("em", "i"):
            parts.append("<i>" + inline(child) + "</i>")
        elif tag == "a":
            url = urljoin(BASE, child.get("href"))
            parts.append(f'<a href={quoteattr(url)} color="{LINK}"><u>{inline(child)}</u></a>')
        elif tag == "br":
            parts.append("<br/>")
        elif tag:
            parts.append(inline(child))
        parts.append(escape(child.tail or ""))
    return "".join(parts)


def paragraph(el, style="body"):
    return Paragraph(inline(el), styles[style])


def divider():
    return HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#999999"),
                      spaceBefore=4, spaceAfter=6)


def build():
    page_width, _ = A4
    margin = 16 * mm
    usable_width = page_width - 2 * margin - 12  # default frame padding
    copy = doc.xpath('//header[contains(@class,"cv-header")]/div')[0]
    header = [paragraph(el, "name" if el.tag == "h1" else "body")
              for el in copy if el.tag in ("h1", "p")]
    portrait = Image(str(ROOT / "cv-portrait.webp"), width=31*mm, height=31*mm)
    photo = Table([[portrait]], colWidths=[31*mm], rowHeights=[31*mm])
    photo.setStyle(TableStyle([
        ("BOX", (0,0), (-1,-1), 0.75, colors.HexColor("#333333")),
        ("LEFTPADDING", (0,0), (-1,-1), 0),
        ("RIGHTPADDING", (0,0), (-1,-1), 0),
        ("TOPPADDING", (0,0), (-1,-1), 0),
        ("BOTTOMPADDING", (0,0), (-1,-1), 0),
    ]))
    table = Table([[header, photo]], colWidths=[usable_width-38*mm, 38*mm])
    table.setStyle(TableStyle([
        ("VALIGN", (0,0), (-1,-1), "TOP"),
        ("ALIGN", (1,0), (1,0), "RIGHT"),
        ("LEFTPADDING", (0,0), (-1,-1), 0),
        ("RIGHTPADDING", (0,0), (-1,-1), 0),
        ("TOPPADDING", (0,0), (-1,-1), 0),
        ("BOTTOMPADDING", (0,0), (-1,-1), 0),
    ]))
    story = [table, Spacer(1, 6)]
    for section in doc.xpath("//main/section"):
        content = []
        for el in section:
            if el.tag == "h2":
                content.append(paragraph(el, "heading"))
            elif el.tag == "p":
                content.append(paragraph(el))
            elif el.tag == "ul":
                content.extend(Paragraph(inline(li), styles["bullet"], bulletText="•")
                               for li in el if li.tag == "li")
        if content:
            story.append(KeepTogether(content if section.get("id") == "cv-training" else [divider(), *content]))
    pdf = SimpleDocTemplate(str(OUTPUT), pagesize=A4,
        leftMargin=margin, rightMargin=margin, topMargin=14*mm, bottomMargin=14*mm,
        title="Md. Rahadul Islam | CV, Research & Education",
        author="Md. Rahadul Islam")
    pdf.build(story)
    print(OUTPUT)


if __name__ == "__main__":
    build()
