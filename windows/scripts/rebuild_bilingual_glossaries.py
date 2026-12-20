#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Append a deterministic, Unicode-safe Turkish/English glossary to every student PDF."""
from __future__ import annotations
from io import BytesIO
from pathlib import Path
import fitz
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, Table, TableStyle, SimpleDocTemplate, Spacer, PageBreak
from append_bilingual_glossary import TERMS

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"egitim_paketleri"
MARKER="STAGEPULSE TECHNICAL GLOSSARY 4.1.9"
REG=next((p for p in (Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),Path("C:/Windows/Fonts/arial.ttf")) if p.exists()),None)
BOLD=next((p for p in (Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),Path("C:/Windows/Fonts/arialbd.ttf")) if p.exists()),None)
if not REG or not BOLD: raise RuntimeError("Unicode sözlük fontu bulunamadı.")
pdfmetrics.registerFont(TTFont("GlossSP",str(REG)))
pdfmetrics.registerFont(TTFont("GlossSP-Bold",str(BOLD)))
INK=colors.HexColor("#17191D");DARK=colors.HexColor("#202733");GOLD=colors.HexColor("#B99143")
GREY=colors.HexColor("#59616B");LINE=colors.HexColor("#DDE2E8");WHITE=colors.white
ST={
 "title":ParagraphStyle("GlossTitleSP",fontName="GlossSP-Bold",fontSize=16,leading=20,textColor=INK,spaceAfter=5),
 "sub":ParagraphStyle("GlossSubSP",fontName="GlossSP",fontSize=8,leading=11,textColor=GREY,spaceAfter=8),
 "head":ParagraphStyle("GlossHeadSP",fontName="GlossSP-Bold",fontSize=7.2,leading=9,textColor=WHITE),
 "tr":ParagraphStyle("GlossTRSP",fontName="GlossSP-Bold",fontSize=7.2,leading=9,textColor=INK),
 "en":ParagraphStyle("GlossENSP",fontName="GlossSP",fontSize=6.7,leading=8.5,textColor=GREY),
}

def make_glossary()->bytes:
    buf=BytesIO();story=[]
    chunks=[TERMS[i:i+44] for i in range(0,len(TERMS),44)]
    if len(chunks)!=3: raise RuntimeError(f"3 sözlük sayfası bekleniyordu; terim={len(TERMS)}")
    for page_no,batch in enumerate(chunks,1):
        story += [Paragraph("TERİM SÖZLÜĞÜ / TECHNICAL GLOSSARY",ST["title"]),
          Paragraph("Ses mühendisliği terimlerinin Türkçe başlığı ve İngilizce endüstri karşılığı. Cihaz/firmware terminolojisi için üretici belgesini esas alın.",ST["sub"])]
        half=(len(batch)+1)//2
        rows=[[Paragraph("Türkçe terim",ST["head"]),Paragraph("English term",ST["head"]),Paragraph("Türkçe terim",ST["head"]),Paragraph("English term",ST["head"])]]
        for i in range(half):
            left=batch[i];right=batch[i+half] if i+half<len(batch) else ("","")
            rows.append([Paragraph(left[0],ST["tr"]),Paragraph(left[1],ST["en"]),Paragraph(right[0],ST["tr"]),Paragraph(right[1],ST["en"])])
        table=Table(rows,colWidths=[42*mm,47*mm,42*mm,47*mm],repeatRows=1,hAlign="LEFT")
        table.setStyle(TableStyle([
          ("BACKGROUND",(0,0),(-1,0),DARK),("BOX",(0,0),(-1,-1),.55,LINE),("INNERGRID",(0,0),(-1,-1),.35,LINE),
          ("ROWBACKGROUNDS",(0,1),(-1,-1),[WHITE,colors.HexColor("#FAFAF8")]),("VALIGN",(0,0),(-1,-1),"MIDDLE"),
          ("LEFTPADDING",(0,0),(-1,-1),6),("RIGHTPADDING",(0,0),(-1,-1),6),
          ("TOPPADDING",(0,0),(-1,-1),7),("BOTTOMPADDING",(0,0),(-1,-1),7),
        ]))
        story += [table,Spacer(1,8),Paragraph("Terim karşılığı bağlama göre değişebilir; konsol modeli, firmware ve üretici dokümanı kontrol edilmelidir.",ST["sub"])]
        if page_no<3:story.append(PageBreak())
    def footer(c,doc):
        c.saveState();w,h=A4;c.setStrokeColor(GOLD);c.setLineWidth(.6);c.line(16*mm,14*mm,w-16*mm,14*mm)
        c.setFont("GlossSP",7);c.setFillColor(GREY);c.drawString(16*mm,8*mm,"STAGEPULSE • Eğitim terminolojisi / Training terminology")
        c.drawRightString(w-16*mm,8*mm,f"{MARKER} • {doc.page}/3");c.restoreState()
    doc=SimpleDocTemplate(buf,pagesize=A4,leftMargin=16*mm,rightMargin=16*mm,topMargin=16*mm,bottomMargin=20*mm,
      title="Stagepulse Technical Glossary v4.1.9",author="Stagepulse",invariant=1)
    doc.build(story,onFirstPage=footer,onLaterPages=footer)
    data=buf.getvalue()
    with fitz.open(stream=data,filetype="pdf") as check:
        if check.page_count!=3 or any(MARKER not in p.get_text("text") for p in check):raise RuntimeError("Sözlük sayfa/font doğrulaması başarısız.")
    return data

def has_glossary(doc):
    return doc.page_count>=3 and all(MARKER in doc[i].get_text("text") for i in range(doc.page_count-3,doc.page_count))

def main():
    files=sorted(OUT.glob("*.pdf"))
    if len(files)!=41:raise RuntimeError(f"41 PDF bekleniyordu; bulunan={len(files)}")
    data=make_glossary();updated=0
    for path in files:
        doc=fitz.open(path)
        if doc.is_encrypted or not doc.page_count:raise RuntimeError(f"PDF açılamıyor: {path.name}")
        if has_glossary(doc):doc.delete_pages(doc.page_count-3,doc.page_count-1)
        g=fitz.open(stream=data,filetype="pdf");doc.insert_pdf(g);g.close()
        tmp=path.with_name(path.stem+".glossary491.tmp.pdf")
        doc.save(tmp,garbage=4,deflate=True,no_new_id=True,preserve_metadata=True);doc.close();tmp.replace(path);updated+=1
    print(f"GLOSSARY_REBUILD_OK: {updated} PDF; {len(TERMS)} terim; her PDF'de 3 Unicode-safe sözlük sayfası.")
    return 0
if __name__=="__main__":raise SystemExit(main())
