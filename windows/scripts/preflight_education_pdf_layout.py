#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Preflight all 41 student PDFs for font embedding, glyph integrity and layout safety."""
from __future__ import annotations

from pathlib import Path
from itertools import combinations
import sys

# Keep Turkish diagnostics portable on Windows runners using legacy console code pages.
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

import fitz
from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parents[2]
DIRECTORIES = {
    "Windows": ROOT / "windows" / "egitim_paketleri",
    "Android": ROOT / "android" / "app" / "src" / "main" / "assets" / "egitim_paketleri",
}
BASE14 = {
    "Courier", "Courier-Bold", "Courier-Oblique", "Courier-BoldOblique",
    "Helvetica", "Helvetica-Bold", "Helvetica-Oblique", "Helvetica-BoldOblique",
    "Times-Roman", "Times-Bold", "Times-Italic", "Times-BoldItalic",
    "Symbol", "ZapfDingbats",
}
PLATE_MARKER = "STAGEPULSE VISUAL PLATE 4.1.9"
OVERLAY_MARKER = "STAGEPULSE VISUAL OVERLAY 4.1.9"
SUPPLEMENTAL_MARKER = "GÖRSEL REFERANS / VISUAL REFERENCE"
SUPPLEMENTAL_FILES = {
    "Allen_Heath_Avantis_Serisi.pdf", "Behringer_WING_Serisi.pdf",
    "Dante_Dijital_Ses_Agi.pdf", "DiGiCo_Quantum_Serisi.pdf",
    "DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf",
    "Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf",
    "Midas_M32_Serisi_M32_M32Live.pdf",
    "Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf",
    "Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf",
    "Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf",
    "Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf",
    "Modul_5_Zaman_Uzay_Efektleri.pdf",
    "Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf",
    "Modul_7_Mastering_Ve_Yayin_Standartlari.pdf",
    "Mufredat_Ve_Ders_Plani.pdf", "Pratik_Sinav_Uygulama_Testi.pdf",
    "RF_Kablosuz_Mikrofon_Ve_IEM.pdf", "SPL_Olcumu_Ve_Cevresel_Gurultu.pdf",
    "Soundcraft_Si_Impact.pdf", "Stageplot_Teknik_Rider_Input_Patch.pdf",
    "Yamaha_CL_Serisi_CL1_CL3_CL5.pdf", "Yamaha_TF_Serisi_TF1_TF3_TF5.pdf",
    "Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf",
    "Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf",
    "Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf",
    "Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf",
    "Yeni_Konu_Monitor_Muhendisligi.pdf",
    "Yeni_Konu_Sahne_Yonetimi_Protokol.pdf",
}
MIN_PAGE_INK = 0.001
PAGE_TOLERANCE_PT = 0.8
TEXT_OVERLAP_TOLERANCE_PT2 = 0.8

def check_text_spans(page, path: Path, page_number: int, errors: list[str]) -> None:
    data = page.get_text("dict")
    spans = []
    for block in data.get("blocks", []):
        if block.get("type") != 0:
            continue
        for line in block.get("lines", []):
            for span in line.get("spans", []):
                text = span.get("text", "")
                if not text.strip():
                    continue
                if "\ufffd" in text or "\x00" in text:
                    errors.append(f"{path.name} sayfa {page_number}: bozuk Unicode karakteri bulundu.")
                rect = fitz.Rect(span["bbox"])
                if (
                    rect.x0 < -PAGE_TOLERANCE_PT
                    or rect.y0 < -PAGE_TOLERANCE_PT
                    or rect.x1 > page.rect.width + PAGE_TOLERANCE_PT
                    or rect.y1 > page.rect.height + PAGE_TOLERANCE_PT
                ):
                    errors.append(
                        f"{path.name} sayfa {page_number}: sayfa dışına taşan metin: "
                        f"{text[:32]!r} bbox={tuple(round(v, 2) for v in rect)}"
                    )
                spans.append((rect, text))

    # Sweep-line comparison: yalnızca dikey aralığı kesişen metin parçaları karşılaştırılır.
    spans.sort(key=lambda item: (item[0].y0, item[0].x0))
    for index, (rect_a, text_a) in enumerate(spans):
        for rect_b, text_b in spans[index + 1:]:
            if rect_b.y0 >= rect_a.y1:
                break
            intersection = rect_a & rect_b
            if not intersection.is_empty and intersection.get_area() > TEXT_OVERLAP_TOLERANCE_PT2:
                errors.append(
                    f"{path.name} sayfa {page_number}: metin çakışması: "
                    f"{text_a[:24]!r} / {text_b[:24]!r}"
                )
                break


def check_fonts(page, path: Path, page_number: int, errors: list[str]) -> None:
    for font in page.get_fonts(full=True):
        _xref, extension, _font_type, basefont, *_rest = font
        clean_name = basefont.split("+")[-1].lstrip("/")
        if clean_name in BASE14:
            continue
        if extension in ("", "n/a", None):
            errors.append(
                f"{path.name} sayfa {page_number}: gömülmemiş standart dışı font: {basefont}"
            )


def check_render(page, path: Path, page_number: int, errors: list[str]) -> None:
    pix = page.get_pixmap(matrix=fitz.Matrix(0.35, 0.35), colorspace=fitz.csRGB, alpha=False)
    image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    deviation = ImageStat.Stat(image.convert("L")).stddev[0]
    if deviation < 0.5:
        errors.append(
            f"{path.name} sayfa {page_number}: render neredeyse boş (ton dağılımı={deviation:.3f})"
        )


def check_pdf(path: Path, errors: list[str]) -> tuple[int, int]:
    try:
        with fitz.open(path) as doc:
            if doc.is_encrypted or not doc.page_count:
                errors.append(f"{path.name}: PDF açılamıyor veya boş.")
                return 0, 0
            plate_pages = []
            overlay_pages = []
            for index, page in enumerate(doc):
                page_number = index + 1
                if abs(page.rect.width - 595.28) > 1.5 or abs(page.rect.height - 841.89) > 1.5:
                    errors.append(
                        f"{path.name} sayfa {page_number}: A4 sayfa boyutu bozulmuş "
                        f"({page.rect.width:.1f}x{page.rect.height:.1f} pt)."
                    )
                text = page.get_text("text")
                if PLATE_MARKER in text:
                    plate_pages.append((page_number, page))
                if OVERLAY_MARKER in text:
                    overlay_pages.append(page_number)
                check_fonts(page, path, page_number, errors)
                check_text_spans(page, path, page_number, errors)
                check_render(page, path, page_number, errors)

            if overlay_pages:
                errors.append(f"{path.name}: eski sayfa üstü görsel bindirmesi bulundu: {overlay_pages}")
            if path.name != "09_SPL_dB_3D_Gorsel_Atlasi.pdf":
                if path.name in SUPPLEMENTAL_FILES:
                    visual_pages = [
                        (index + 1, page) for index, page in enumerate(doc)
                        if SUPPLEMENTAL_MARKER in page.get_text("text")
                    ]
                else:
                    visual_pages = plate_pages
                if len(visual_pages) != 1:
                    errors.append(f"{path.name}: tek görsel teknik atlas sayfası bekleniyor; bulunan={len(visual_pages)}")
                else:
                    page_number, plate = visual_pages[0]
                    if not plate.get_images(full=True):
                        errors.append(f"{path.name} sayfa {page_number}: ekipman fotoğrafı yok.")
                    if len(plate.get_drawings()) < 12:
                        errors.append(f"{path.name} sayfa {page_number}: teknik çizim öğeleri eksik.")
                    small_spans = [
                        span.get("size", 99)
                        for block in plate.get_text("dict").get("blocks", [])
                        if block.get("type") == 0
                        for line in block.get("lines", [])
                        for span in line.get("spans", [])
                        if span.get("text", "").strip()
                    ]
                    if small_spans and min(small_spans) < 4.5:
                        errors.append(
                            f"{path.name} sayfa {page_number}: görsel sayfada okunamayacak kadar küçük font "
                            f"({min(small_spans):.1f} pt)."
                        )
            return doc.page_count, sum(len(page.get_text("text")) for page in doc)
    except Exception as exc:
        errors.append(f"{path.name}: preflight sırasında {type(exc).__name__}: {exc}")
        return 0, 0


def main() -> int:
    errors: list[str] = []
    expected = 0
    total_pages = 0
    for platform, directory in DIRECTORIES.items():
        files = sorted(directory.glob("*.pdf")) if directory.is_dir() else []
        if len(files) != 41:
            errors.append(f"{platform}: 41 PDF bekleniyor; bulunan={len(files)}")
        expected += len(files)
        for path in files:
            page_count, _ = check_pdf(path, errors)
            total_pages += page_count

    for name in sorted(p.name for p in DIRECTORIES["Windows"].glob("*.pdf")):
        wp = DIRECTORIES["Windows"] / name
        ap = DIRECTORIES["Android"] / name
        if ap.is_file() and wp.read_bytes() != ap.read_bytes():
            errors.append(f"{name}: Windows ve Android PDF'leri byte düzeyinde farklı.")

    if errors:
        print("PDF LAYOUT PREFLIGHT FAILED")
        for error in errors[:250]:
            print(" - " + error)
        if len(errors) > 250:
            print(f" ... {len(errors) - 250} additional errors")
        return 1

    print(
        f"PDF LAYOUT PREFLIGHT PASSED: {expected} platform dosyası, "
        f"41 benzersiz PDF, {total_pages} render sayfası; "
        "font, Unicode, sayfa sınırı, metin çakışması ve render kontrolleri temiz."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
