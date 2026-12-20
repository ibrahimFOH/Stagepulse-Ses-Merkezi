#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""41 öğrenci PDF'sinin ders içeriğini, görsel sözlüğünü ve platform eşitliğini denetler."""
from pathlib import Path
import re
import sys
import pymupdf

# Windows CI varsayılan CP1252 kodlaması Türkçe denetim çıktısını yazamaz.
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[2]
WIN = ROOT / "windows" / "egitim_paketleri"
AND = ROOT / "android" / "app" / "src" / "main" / "assets" / "egitim_paketleri"

# append_bilingual_glossary.py: 98 terim, sayfa başına 44 terim, toplam 3 sözlük sayfası.
GLOSSARY_PAGE_COUNT = 3
VISUAL_PLATE_MARKER = "STAGEPULSE VISUAL PLATE 4.1.9"
VISUAL_OVERLAY_MARKER = "STAGEPULSE VISUAL OVERLAY 4.1.9"
GLOSSARY_MARKER = "STAGEPULSE TECHNICAL GLOSSARY 4.1.9"
VISUAL_FLOW_REQUIRED = {
    '00_Uygulama_Kullanimi_Ogrenci.pdf',
    '01_Ses_Muhendisligi_Ogrenci_Ders_Kitabi.pdf',
    '02_Canli_Ses_Live_Sound_Ogrenci_Dersleri.pdf',
    '03_Studio_Ses_Muhendisligi_Ogrenci_Dersleri.pdf',
    '04_Dijital_Ses_Mikseri_Ogrenci_Calisma_Kitabi.pdf',
    '05_Canli_Ses_Mikseri_Hizli_Basvuru.pdf',
    '06_Ogrenci_Uygulama_Formlari.pdf',
    '07_Saha_Olcumu_SPL_Raporlama_Egitimi.pdf',
    '08_SPL_Alan_RTA_Teknik_Uygulama_Eki.pdf',
    '10_Midas_M32_Live_Uygulamali_Egitim.pdf',
    '11_Yamaha_CL5_Uygulamali_Egitim.pdf',
    '12_Allen_Heath_Avantis_Uygulamali_Egitim.pdf',
}

# Anahtarlar yalnızca asıl ders sayfalarında aranır; ortak sözlük sayfaları kapsam kanıtı sayılmaz.
EXPECTED = {
    "00_Uygulama_Kullanimi_Ogrenci.pdf": ["Öğrenci", "RTA", "Nyquist", "kalibr"],
    "01_Ses_Muhendisligi_Ogrenci_Ders_Kitabi.pdf": ["Dalga", "dB SPL", "polarite", "Sabine"],
    "02_Canli_Ses_Live_Sound_Ogrenci_Dersleri.pdf": ["FOH", "monitör", "soundcheck", "sub", "intermodülasyon", "anten", "drop-out"],
    "03_Studio_Ses_Muhendisligi_Ogrenci_Dersleri.pdf": ["DAW", "LUFS", "true peak", "mono", "mastering", "dither"],
    "04_Dijital_Ses_Mikseri_Ogrenci_Calisma_Kitabi.pdf": ["routing", "DCA", "bus", "scene"],
    "05_Canli_Ses_Mikseri_Hizli_Basvuru.pdf": ["Gain", "phantom", "IEM", "arıza"],
    "06_Ogrenci_Uygulama_Formlari.pdf": ["kanıt", "eğitmen", "ölçüm", "rubrik"],
    "07_Saha_Olcumu_SPL_Raporlama_Egitimi.pdf": ["LAeq", "kalibrasyon", "belirsizlik", "LCpeak"],
    "08_SPL_Alan_RTA_Teknik_Uygulama_Eki.pdf": ["20 µPa", "Sabine", "Nyquist", "NIOSH"],
    "09_SPL_dB_3D_Gorsel_Atlasi.pdf": ["SPL", "3D", "IEC 61672-1", "konsept"],
    "10_Midas_M32_Live_Uygulamali_Egitim.pdf": ["Midas M32", "AES50", "DCA", "monitor"],
    "11_Yamaha_CL5_Uygulamali_Egitim.pdf": ["Yamaha CL5", "Dante", "Centralogic", "Scene"],
    "12_Allen_Heath_Avantis_Uygulamali_Egitim.pdf": ["Avantis", "Mix bus", "DCA", "Scene"],
}

SUPPLEMENTAL_PDFS = {
    "Allen_Heath_Avantis_Serisi.pdf": "Allen & Heath Avantis Serisi",
    "Behringer_WING_Serisi.pdf": "Behringer WING Serisi",
    "Dante_Dijital_Ses_Agi.pdf": "Dante Dijital Ses Ağı",
    "DiGiCo_Quantum_Serisi.pdf": "DiGiCo Quantum Serisi",
    "DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf": "DiGiCo SD Serisi: SD7, SD10 ve SD12",
    "Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf": "Dijital Mikser: Genel Kavramlar ve Routing",
    "Midas_M32_Serisi_M32_M32Live.pdf": "Midas M32 ve M32 Live Serisi",
    "Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf": "Modül 1 - Ses Fiziği ve Temel Kavramlar",
    "Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf": "Modül 2 - Kayıt Zinciri, Mikrofonlar ve Donanım",
    "Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf": "Modül 3 - DAW, Proje Düzeni, Ritim ve Zamanlama",
    "Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf": "Modül 4 - Dinamik ve Ton İşlemcileri",
    "Modul_5_Zaman_Uzay_Efektleri.pdf": "Modül 5 - Zaman ve Uzay Efektleri",
    "Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf": "Modül 6 - Miksaj Stratejisi ve Dengeleme",
    "Modul_7_Mastering_Ve_Yayin_Standartlari.pdf": "Modül 7 - Mastering ve Yayın Standartları",
    "Mufredat_Ve_Ders_Plani.pdf": "Müfredat ve Ders Planı",
    "Pratik_Sinav_Uygulama_Testi.pdf": "Pratik Sınav ve Uygulama Testi",
    "RF_Kablosuz_Mikrofon_Ve_IEM.pdf": "RF, Kablosuz Mikrofon ve IEM",
    "SPL_Olcumu_Ve_Cevresel_Gurultu.pdf": "SPL Ölçümü ve Çevresel Gürültü",
    "Soundcraft_Si_Impact.pdf": "Soundcraft Si Impact",
    "Stageplot_Teknik_Rider_Input_Patch.pdf": "Stageplot, Teknik Rider ve Input Patch",
    "Yamaha_CL_Serisi_CL1_CL3_CL5.pdf": "Yamaha CL Serisi: CL1, CL3 ve CL5",
    "Yamaha_TF_Serisi_TF1_TF3_TF5.pdf": "Yamaha TF Serisi: TF1, TF3 ve TF5",
    "Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf": "Ses Mühendisliği Yazılı Sınavı",
    "Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf": "Canlı Ses ve FOH Operasyonu",
    "Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf": "Ekipman Bakımı ve Arıza Giderme",
    "Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf": "Güvence ve Saha Prosedürleri",
    "Yeni_Konu_Monitor_Muhendisligi.pdf": "Monitör Mühendisliği",
    "Yeni_Konu_Sahne_Yonetimi_Protokol.pdf": "Sahne Yönetimi ve Protokol",
}

def normalized(value: str) -> str:
    return " ".join(value.casefold().split())

def rendered_ink_ratio(page) -> float:
    """Metin katmanı font eşlemesinden bağımsız olarak sayfanın görünür içerik taşıdığını doğrular."""
    pix = page.get_pixmap(matrix=pymupdf.Matrix(0.5, 0.5), colorspace=pymupdf.csRGB, alpha=False)
    samples = pix.samples
    channels = pix.n
    dark_pixels = 0
    for offset in range(0, len(samples), channels):
        if min(samples[offset], samples[offset + 1], samples[offset + 2]) < 235:
            dark_pixels += 1
    return dark_pixels / max(1, pix.width * pix.height)

def inspect_pdf(path: Path, expected_terms: list[str], platform: str, errors: list[str]) -> tuple[int, int]:
    try:
        with pymupdf.open(path) as doc:
            if doc.is_encrypted:
                errors.append(f"{platform}: şifreli PDF açılamıyor: {path.name}")
                return 0, 0
            if doc.page_count <= GLOSSARY_PAGE_COUNT + 1:
                errors.append(f"{platform}: ders/sözlük sayfa sayısı yetersiz: {path.name} ({doc.page_count})")
                return doc.page_count, 0

            pages = [page.get_text("text").strip() for page in doc]
            content_pages = pages[:-GLOSSARY_PAGE_COUNT]
            glossary_pages = list(doc)[-GLOSSARY_PAGE_COUNT:]
            if len(glossary_pages) != GLOSSARY_PAGE_COUNT or any(GLOSSARY_MARKER not in page.get_text("text") for page in glossary_pages):
                errors.append(f"{platform}: üç Unicode-safe teknik sözlük sayfası eksik veya bozuk: {path.name}")
            if path.name != "09_SPL_dB_3D_Gorsel_Atlasi.pdf":
                visual_pages = [page for page in doc if VISUAL_PLATE_MARKER in page.get_text("text")]
                if len(visual_pages) != 1:
                    errors.append(f"{platform}: tam olarak bir görsel teknik sayfa bekleniyor: {path.name} (bulunan={len(visual_pages)})")
                elif max(len(page.get_drawings()) for page in visual_pages) < 20:
                    errors.append(f"{platform}: görsel teknik atlas çizim yoğunluğu yetersiz: {path.name}")
                else:
                    visual_indices = [i for i, page in enumerate(doc) if VISUAL_PLATE_MARKER in page.get_text("text")]
                    expected_page = {
                        "00_Uygulama_Kullanimi_Ogrenci.pdf": 3,
                        "01_Ses_Muhendisligi_Ogrenci_Ders_Kitabi.pdf": 4,
                        "02_Canli_Ses_Live_Sound_Ogrenci_Dersleri.pdf": 4,
                        "03_Studio_Ses_Muhendisligi_Ogrenci_Dersleri.pdf": 4,
                        "04_Dijital_Ses_Mikseri_Ogrenci_Calisma_Kitabi.pdf": 4,
                        "05_Canli_Ses_Mikseri_Hizli_Basvuru.pdf": 4,
                        "06_Ogrenci_Uygulama_Formlari.pdf": 4,
                        "07_Saha_Olcumu_SPL_Raporlama_Egitimi.pdf": 4,
                        "08_SPL_Alan_RTA_Teknik_Uygulama_Eki.pdf": 9,
                        "10_Midas_M32_Live_Uygulamali_Egitim.pdf": 5,
                        "11_Yamaha_CL5_Uygulamali_Egitim.pdf": 5,
                        "12_Allen_Heath_Avantis_Uygulamali_Egitim.pdf": 5,
                    }[path.name]
                    if len(visual_indices) != 1 or visual_indices[0] + 1 != expected_page:
                        actual_page = visual_indices[0] + 1 if visual_indices else 0
                        errors.append(f"{platform}: görsel doğru ders bölümünün hemen arkasında değil: {path.name} (beklenen={expected_page}, bulunan={actual_page})")
                if visual_pages and not any(page.get_images(full=True) for page in visual_pages):
                    errors.append(f"{platform}: konuya özel atlas sayfasında gerçek ekipman fotoğrafı eksik: {path.name}")
                if visual_pages and "Wikimedia Commons" not in "\\n".join(page.get_text("text") for page in visual_pages):
                    errors.append(f"{platform}: ekipman fotoğrafı kaynak/lisans bilgisi eksik: {path.name}")
            if path.name == "00_Uygulama_Kullanimi_Ogrenci.pdf":
                orphan = [(i + 3, len(value)) for i, value in enumerate(content_pages[2:]) if 0 < len(value) < 100 and VISUAL_PLATE_MARKER not in value]
                if orphan:
                    errors.append(f"{platform}: tek satıra taşmış/boş öğrenci rehber sayfası var: {path.name} {orphan}")
            main_text = "\n".join(content_pages)
            searchable = normalized(main_text)

            if len(main_text) < 1200:
                errors.append(f"{platform}: asıl ders metni 1.200 karakterin altında: {path.name} ({len(main_text)})")
            if len(content_pages) < 2:
                errors.append(f"{platform}: sözlük dışında yeterli ders sayfası yok: {path.name}")
            nonempty = sum(bool(text.strip()) for text in content_pages)
            if content_pages and nonempty / len(content_pages) < 0.80:
                errors.append(f"{platform}: ders bölümünde boş/metinsiz sayfa oranı yüksek: {path.name} ({nonempty}/{len(content_pages)})")

            missing = [term for term in expected_terms if normalized(term) not in searchable]
            if missing:
                errors.append(f"{platform}: kitaba özgü ders içeriği eksik {path.name}: {missing}")

            if path.name in VISUAL_FLOW_REQUIRED and not any(label in searchable for label in ('şematik iş akışı', 'öğrenme döngüsü', 'ölçüm zinciri')):
                errors.append(f"{platform}: zorunlu teknik akış şeması eksik: {path.name}")

            checklist_lines = [line.strip() for line in main_text.splitlines() if line.strip().startswith('□')]
            one_letter_run = 0
            max_one_letter_run = 0
            for line in checklist_lines:
                label = line.lstrip('□').strip()
                if len(label) <= 1:
                    one_letter_run += 1
                    max_one_letter_run = max(max_one_letter_run, one_letter_run)
                else:
                    one_letter_run = 0
            if max_one_letter_run >= 4:
                errors.append(f"{platform}: kontrol listesi karakter karakter bölünmüş: {path.name} (ardışık {max_one_letter_run} tek karakterli madde)")

            glossary_ratios = [
                rendered_ink_ratio(doc[index])
                for index in range(doc.page_count - GLOSSARY_PAGE_COUNT, doc.page_count)
            ]
            for offset, ratio in enumerate(glossary_ratios, start=1):
                if ratio < 0.001:
                    errors.append(
                        f"{platform}: sözlük sayfası görsel olarak boş: {path.name} "
                        f"(sözlük sayfası {offset}, görünür içerik oranı {ratio:.5f})"
                    )

            if path.name == '09_SPL_dB_3D_Gorsel_Atlasi.pdf':
                image_count = sum(len(page.get_images(full=True)) for page in doc)
                if image_count < 6:
                    errors.append(f"{platform}: görsel atlasın raster grafik/fotoğraf içeriği eksik: {path.name} ({image_count} görsel nesnesi)")

            if "stagepulse" not in normalized("\n".join(pages)):
                errors.append(f"{platform}: marka/başlık metni eksik: {path.name}")

            print(
                f"OK {platform} {path.name}: {doc.page_count} sayfa; "
                f"{len(content_pages)} ders sayfası; {len(main_text)} ders karakteri; "
                f"sözlük görünürlük oranları={','.join(f'{x:.3f}' for x in glossary_ratios)}"
            )
            return doc.page_count, len(main_text)
    except Exception as exc:
        errors.append(f"{platform}: PDF açılamadı {path.name}: {type(exc).__name__}: {exc}")
        return 0, 0

def main() -> int:
    errors: list[str] = []
    for name, terms in EXPECTED.items():
        win_path = WIN / name
        android_path = AND / name
        if not win_path.is_file():
            errors.append(f"Windows PDF eksik: {name}")
            continue
        if not android_path.is_file():
            errors.append(f"Android PDF eksik: {name}")
            continue
        if win_path.stat().st_size < 1024 or android_path.stat().st_size < 1024:
            errors.append(f"PDF dosyası 1 KB altında: {name}")
            continue
        if win_path.read_bytes() != android_path.read_bytes():
            errors.append(f"Android/Windows PDF byte eşitliği bozuk: {name}")
        inspect_pdf(win_path, terms, "Windows", errors)
        inspect_pdf(android_path, terms, "Android", errors)


    for name, title in SUPPLEMENTAL_PDFS.items():
        win_path = WIN / name
        android_path = AND / name
        if not win_path.is_file() or not android_path.is_file():
            errors.append(f"Tamamlayıcı öğrenci PDF'si eksik: {name}")
            continue
        if win_path.stat().st_size < 1024 or android_path.stat().st_size < 1024:
            errors.append(f"Tamamlayıcı öğrenci PDF'si 1 KB altında: {name}")
            continue
        if win_path.read_bytes() != android_path.read_bytes():
            errors.append(f"Tamamlayıcı PDF Android/Windows byte eşitliği bozuk: {name}")
        try:
            with pymupdf.open(win_path) as doc:
                if doc.is_encrypted or doc.page_count < 1:
                    errors.append(f"Tamamlayıcı öğrenci PDF'si açılamıyor veya boş: {name}")
                    continue
                page_texts = [page.get_text("text").strip() for page in doc]
                nonempty = sum(bool(value) for value in page_texts)
                if nonempty / doc.page_count < 0.80:
                    errors.append(f"Tamamlayıcı PDF metin içermeyen sayfa oranı yüksek: {name} ({nonempty}/{doc.page_count})")
                visual_pages = [
                    page for page in doc
                    if normalized("GÖRSEL REFERANS / VISUAL REFERENCE") in normalized(page.get_text("text"))
                ]
                if len(visual_pages) != 1:
                    errors.append(f"Tamamlayıcı PDF'de tam olarak bir görsel sayfa bekleniyor: {name} (bulunan={len(visual_pages)})")
                elif max(len(page.get_drawings()) for page in visual_pages) < 12:
                    errors.append(f"Tamamlayıcı PDF'nin vektör şema çizimleri yetersiz: {name}")
                visual_indices = [
                    i for i, page in enumerate(doc)
                    if normalized("GÖRSEL REFERANS / VISUAL REFERENCE") in normalized(page.get_text("text"))
                ]
                if len(visual_indices) == 1 and visual_indices[0] != 3:
                    errors.append(f"Tamamlayıcı PDF görseli ilk konu sayfasının hemen arkasında değil: {name} (beklenen=4, bulunan={visual_indices[0] + 1})")
                if visual_pages and not any(page.get_images(full=True) for page in visual_pages):
                    errors.append(f"Tamamlayıcı PDF'nin konuya özel sayfasında ekipman fotoğrafı eksik: {name}")
                if visual_pages and "Wikimedia Commons" not in "\\n".join(page.get_text("text") for page in visual_pages):
                    errors.append(f"Tamamlayıcı PDF fotoğraf kaynak/lisans bilgisi eksik: {name}")
                full_text = normalized("\\n".join(page_texts))
                if any(VISUAL_PLATE_MARKER in value for value in page_texts):
                    errors.append(f"Tamamlayıcı PDF'de ikinci/tekrarlı görsel atlas sayfası var: {name}")
                if any("STAGEPULSE VISUAL OVERLAY 4.1.9" in value for value in page_texts):
                    errors.append(f"Tamamlayıcı PDF'de eski sayfa üstü görsel katmanı kaldı: {name}")
                glossary_tail = page_texts[-GLOSSARY_PAGE_COUNT:]
                if len(glossary_tail) != GLOSSARY_PAGE_COUNT or any(GLOSSARY_MARKER not in value for value in glossary_tail):
                    errors.append(f"Tamamlayıcı PDF üç Unicode-safe teknik sözlük sayfası taşımıyor: {name}")
                if normalized("ÖĞRENCİ SÜRÜMÜ") not in full_text:
                    errors.append(f"Tamamlayıcı PDF öğrenci sürümü işaretini taşımıyor: {name}")
                if normalized("ÖĞRETMEN SÜRÜMÜ") in full_text:
                    errors.append(f"Öğretmen sürümü öğrenci kitaplığına karışmış: {name}")
        except Exception as exc:
            errors.append(f"Tamamlayıcı PDF açılamadı {name}: {type(exc).__name__}: {exc}")

    expected_names = set(EXPECTED) | set(SUPPLEMENTAL_PDFS)
    for label, directory in (("Windows", WIN), ("Android", AND)):
        actual_names = {p.name for p in directory.glob("*.pdf")} if directory.is_dir() else set()
        missing = sorted(expected_names - actual_names)
        unexpected = sorted(actual_names - expected_names)
        if missing:
            errors.append(f"{label}: kitaplıkta eksik PDF: {missing}")
        if unexpected:
            errors.append(f"{label}: katalog dışı PDF dosyaları var: {unexpected}")

    if errors:
        print("PDF DENETİMİ BAŞARISIZ")
        for error in errors:
            print(" - " + error)
        return 1

    print(
        f"PDF DENETİMİ GEÇTİ: {len(EXPECTED)} ana ders PDF'si ve {len(SUPPLEMENTAL_PDFS)} tamamlayıcı PDF; toplam {len(expected_names)} öğrenci PDF'si; "
        "ders anahtarları sözlükten ayrı, 40 PDF için teknik atlas, 09 için mevcut görsel atlas, "
        "41 PDF'nin her birinde üç Unicode-safe sözlük sayfası ve Android/Windows byte eşitliği doğrulandı."
    )
    return 0

if __name__ == "__main__":
    raise SystemExit(main())


def test_document_replace_does_not_delete_replacement_when_storage_path_is_unchanged():
    edge = (ROOT.parent / "supabase/functions/sesm-education-admin/index.ts").read_text("utf-8")
    start = edge.index('    if(action==="document_replace"){')
    end = edge.index('    if(action==="document_publish"){', start)
    block = edge[start:end]
    assert 'if (doc.data.storage_path !== path)' in block
    assert 'const removed = await supabase.storage.from(BUCKET).remove([doc.data.storage_path]);' in block
