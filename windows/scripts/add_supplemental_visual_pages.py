#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""28 tamamlayıcı öğrenci PDF'sine başlığa özel vektör teknik akış sayfası ekler."""
from __future__ import annotations

from io import BytesIO
from pathlib import Path
from xml.sax.saxutils import escape

import pymupdf
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "egitim_paketleri"
PHOTO_DIR = ROOT / "ui" / "assets" / "pdf_photos"
PHOTO_BY_FILE = {
    "Allen_Heath_Avantis_Serisi.pdf": "mixer.jpg",
    "Behringer_WING_Serisi.pdf": "mixer.jpg",
    "Dante_Dijital_Ses_Agi.pdf": "dante.jpg",
    "DiGiCo_Quantum_Serisi.pdf": "mixer.jpg",
    "DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf": "mixer.jpg",
    "Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf": "mixer.jpg",
    "Midas_M32_Serisi_M32_M32Live.pdf": "mixer.jpg",
    "Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf": "mic.jpg",
    "Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf": "mic.jpg",
    "Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf": "mic.jpg",
    "Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf": "mixer.jpg",
    "Modul_5_Zaman_Uzay_Efektleri.pdf": "mic.jpg",
    "Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf": "mixer.jpg",
    "Modul_7_Mastering_Ve_Yayin_Standartlari.pdf": "mixer.jpg",
    "Mufredat_Ve_Ders_Plani.pdf": "mixer.jpg",
    "Pratik_Sinav_Uygulama_Testi.pdf": "mixer.jpg",
    "RF_Kablosuz_Mikrofon_Ve_IEM.pdf": "iem.jpg",
    "SPL_Olcumu_Ve_Cevresel_Gurultu.pdf": "spl_calibration.jpg",
    "Soundcraft_Si_Impact.pdf": "mixer.jpg",
    "Stageplot_Teknik_Rider_Input_Patch.pdf": "mixer.jpg",
    "Yamaha_CL_Serisi_CL1_CL3_CL5.pdf": "mixer.jpg",
    "Yamaha_TF_Serisi_TF1_TF3_TF5.pdf": "mixer.jpg",
    "Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf": "mixer.jpg",
    "Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf": "mixer.jpg",
    "Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf": "mixer.jpg",
    "Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf": "spl_calibration.jpg",
    "Yeni_Konu_Monitor_Muhendisligi.pdf": "iem.jpg",
    "Yeni_Konu_Sahne_Yonetimi_Protokol.pdf": "mixer.jpg",
}
PHOTO_CREDIT = {
    "mixer.jpg": "Morningfrost · Public Domain",
    "mic.jpg": "Jonathan Velasquez · CC0 1.0",
    "spl_calibration.jpg": "U.S. Government · Public Domain",
    "dante.jpg": "Morningfrost · CC0 1.0",
    "iem.jpg": "PhilyG · Public Domain",
}
MARKER = "GÖRSEL REFERANS / VISUAL REFERENCE"
INK = colors.HexColor("#17191d")
GOLD = colors.HexColor("#b99143")
PALE = colors.HexColor("#f5f1e7")
GREY = colors.HexColor("#59616b")
LINE = colors.HexColor("#dfe3e8")
WHITE = colors.white

FONT = next((p for p in (
    Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    Path("C:/Windows/Fonts/arial.ttf"),
) if p.exists()), None)
FONT_BOLD = next((p for p in (
    Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
    Path("C:/Windows/Fonts/arialbd.ttf"),
) if p.exists()), None)
if FONT is None or FONT_BOLD is None:
    raise RuntimeError("Vektör PDF sayfası için Türkçe karakter destekli font bulunamadı.")
pdfmetrics.registerFont(TTFont("VisualSP", str(FONT)))
pdfmetrics.registerFont(TTFont("VisualSP-Bold", str(FONT_BOLD)))

TITLE_STYLE = ParagraphStyle(
    "VisualTitle", fontName="VisualSP-Bold", fontSize=19, leading=24,
    textColor=INK, spaceAfter=4,
)
SUB_STYLE = ParagraphStyle(
    "VisualSub", fontName="VisualSP", fontSize=8.5, leading=12,
    textColor=GREY,
)
STEP_STYLE = ParagraphStyle(
    "VisualStep", fontName="VisualSP-Bold", fontSize=9.2, leading=12,
    textColor=INK,
)
DESC_STYLE = ParagraphStyle(
    "VisualDesc", fontName="VisualSP", fontSize=7.6, leading=10,
    textColor=GREY,
)
NOTE_STYLE = ParagraphStyle(
    "VisualNote", fontName="VisualSP", fontSize=8, leading=11,
    textColor=INK,
)

# Her akış beş kontrol edilebilir adımdan oluşur. Üretici menüsü veya firmware
# davranışı varsayılmaz; şemalar genel sinyal ve operasyon mantığını gösterir.
VISUALS = {
    "Allen_Heath_Avantis_Serisi.pdf": (
        "Allen & Heath Avantis: genel sinyal akışı",
        "Genel konsol yönlendirmesi; menü adları ve yetenekler firmware/model ile doğrulanır.",
        [
            ("Kaynak ve I/O", "Mikrofon, DI veya sahne kutusu kaynağını fiziksel giriş ve port planıyla eşleştir."),
            ("Input patch", "Kaynağın doğru giriş kanalına atandığını ve meter hareketini doğrula."),
            ("Kanal işleme", "Preamp, HPF, EQ ve dinamikleri kaynağın ihtiyacına göre uygula."),
            ("Mix bus ve gruplar", "FOH, monitor ve grup gönderimlerini pre/post davranışıyla kontrol et."),
            ("Matrix ve fiziksel çıkış", "Bus/Matrix hedefini, çıkış patch'ini ve bağlı sistemi ayrı ayrı doğrula."),
        ],
    ),
    "Behringer_WING_Serisi.pdf": (
        "Behringer WING: kanal ve çıkış akışı",
        "Bu şema kavramsaldır; gerçek kanal/port eşlemesi sahadaki WING yapılandırmasından alınmalıdır.",
        [
            ("Kaynak seçimi", "Local, stagebox veya ağ kaynağının doğru giriş noktasından geldiğini doğrula."),
            ("Input kanalı", "Kanal adını, kaynak atamasını, preamp seviyesini ve meter hareketini kontrol et."),
            ("İşleme zinciri", "Filtre, EQ ve dinamikleri bypass/A-B dinlemesiyle değerlendir."),
            ("Bus ve gönderimler", "FOH, monitor ve efekt gönderimlerinin hedef bus'a ulaştığını kontrol et."),
            ("Output patch", "Bus/Matrix çıkışını fiziksel porta ve doğru hoparlör/cihaza eşleştir."),
        ],
    ),
    "Dante_Dijital_Ses_Agi.pdf": (
        "Dante: ağ ve ses yönlendirme zinciri",
        "Dante ağ planı, PTP saat seçimi, switch ayarları ve bant genişliği üretici/Audinate belgeleriyle doğrulanmalıdır.",
        [
            ("Verici cihaz (Tx)", "Kaynak cihazın Dante arayüzünü, kanal adlarını ve örnekleme ayarını kaydet."),
            ("Ağ altyapısı", "Uygun switch, port hızı, kablo ve QoS yapılandırmasını ağ planına göre doğrula."),
            ("Saat eşlemesi (PTP)", "Uyumlu cihazlarda saat liderini ve senkron durumunu kontrol et."),
            ("Abonelik / routing", "Verici kanalları alıcı girişlerine doğru isim ve kanal numarasıyla yönlendir."),
            ("Alıcı cihaz (Rx)", "Alıcı meter'ını, gecikme durumunu ve gerçek fiziksel çıkışı test et."),
        ],
    ),
    "DiGiCo_Quantum_Serisi.pdf": (
        "DiGiCo Quantum: I/O ve miks akışı",
        "Şema genel ses yolu içindir; Quantum modeline ve kurulu I/O yapılandırmasına göre değişebilir.",
        [
            ("Sahne I/O", "Stagebox ve yerel girişlerin fiziksel port listesini doğrula."),
            ("Input routing", "Kaynak girişini hedef kanal ve kanal adıyla eşleştir."),
            ("Channel processing", "Gain, filtre, EQ ve dinamikleri kaynak seviyesine göre ayarla."),
            ("Bus / Matrix", "FOH, monitor, grup ve zone sinyallerinin yönünü kontrol et."),
            ("Çıkış ve dinleme", "Fiziksel çıkış patch'ini ve bağlı sistemdeki sonucu test et."),
        ],
    ),
    "DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf": (
        "DiGiCo SD: kaynak, kanal ve bus akışı",
        "Bu, genel SD iş akışıdır; model ve yazılım sürümü için güncel üretici belgesi esas alınır.",
        [
            ("Input kaynağı", "Local veya uyumlu stagebox kaynağını port planıyla karşılaştır."),
            ("Kanal ataması", "Kaynağı doğru input kanalına ata; ad ve meter ile doğrula."),
            ("Kanal işleme", "Filtre, EQ, dinamik ve insert sırasını miks ihtiyacına göre kontrol et."),
            ("Bus ve kontrol grupları", "Aux, group ve matrix gönderimlerini hedefe göre düzenle."),
            ("Output ve kayıt", "Çıkış portu, kayıt gönderimi ve fiziksel sonuç arasında tutarlılığı doğrula."),
        ],
    ),
    "Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf": (
        "Dijital mikser: temel yönlendirme şeması",
        "Bu şema marka bağımsızdır; konsolun gerçek routing ekranı ve I/O haritası ayrıca incelenmelidir.",
        [
            ("Input", "Kaynak ve fiziksel giriş bağlantısını doğrula."),
            ("Preamp", "Giriş kazancını gerçek performans seviyesinde ayarla."),
            ("Channel", "Kanal işleme, mute, pan ve fader durumunu kontrol et."),
            ("Bus / Matrix", "Sinyali doğru yardımcı miks veya zone hedefine gönder."),
            ("Output", "Fiziksel portu, işlemciyi ve hoparlör yolunu test et."),
        ],
    ),
    "Midas_M32_Serisi_M32_M32Live.pdf": (
        "Midas M32: kaynak ve bus akışı",
        "AES50/local I/O portu, clock ve firmware davranışı cihaz yapılandırmasına göre doğrulanmalıdır.",
        [
            ("Local / AES50 kaynak", "Kullanılan giriş kaynağını stagebox ve port planıyla eşleştir."),
            ("Preamp ve input", "Gain, phantom gereksinimi ve kanal meter'ını güvenli seviyede kontrol et."),
            ("Channel processing", "HPF, EQ, gate ve compressor ayarlarını kontrollü A/B ile değerlendir."),
            ("Mix bus / DCA", "Monitor ve grup yollarını DCA'nın ses yolu olmadığını gözeterek düzenle."),
            ("Main / Matrix çıkış", "Bus patch'ini fiziksel XLR çıkışı ve bağlı sisteme kadar izle."),
        ],
    ),
    "Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf": (
        "Ses fiziği: kaynaktan ölçüme",
        "Şema fiziksel kavramlar arasındaki ilişkiyi gösterir; gerçek oda ve kaynak davranışı ölçümle doğrulanır.",
        [
            ("Titreşim ve kaynak", "Ses kaynağının titreşimi ortamdaki basınç değişimini oluşturur."),
            ("Frekans ve dalga boyu", "Frekans, periyot ve dalga boyu arasındaki ilişkiyi hesapla."),
            ("Yayılım", "Sesin ortam, mesafe ve yönlülük koşullarındaki yayılımını değerlendir."),
            ("Yansıma ve sönüm", "Yüzeylerin yansıma, soğurma ve saçılma etkilerini ayırt et."),
            ("SPL ve gözlem", "Referans, ağırlık ve ölçüm süresi belirtilmeden tek dB değeri yorumlama."),
        ],
    ),
    "Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf": (
        "Kayıt zinciri: akustikten DAW'a",
        "Aşama sırası genel kayıt mimarisidir; mikrofon beslemesi ve cihaz bağlantısı üretici dokümanıyla kontrol edilir.",
        [
            ("Akustik kaynak", "Kaynağı ve kayıt ortamını gereksiz yansıma/gürültüden arındır."),
            ("Mikrofon ve bağlantı", "Mikrofon tipini, polariteyi, kabloyu ve gerekiyorsa phantom ihtiyacını doğrula."),
            ("Preamp", "Giriş kazancını clipping oluşturmadan yeterli headroom ile ayarla."),
            ("ADC ve DAW", "Sample rate, bit depth, kanal sayısı ve kayıt izlerini kontrol et."),
            ("Monitor ve arşiv", "Kayıt dinlemesini, dosya bütünlüğünü ve yedeklemeyi doğrula."),
        ],
    ),
    "Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf": (
        "DAW: proje ve teslim akışı",
        "Proje ayarları, dosya adları ve teslim gereksinimleri iş başlamadan yazılı hale getirilmelidir.",
        [
            ("Proje şablonu", "Sample rate, bit depth, tempo, ölçü ve klasör yapısını belirle."),
            ("Kayıt ve medya", "Kaynak dosyaları projeye bağla ve dosya yollarını kontrol et."),
            ("Edit ve düzen", "Comp, kesme, crossfade ve zaman hizalamasını kontrollü uygula."),
            ("Mix ve otomasyon", "Gruplar, bus'lar ve otomasyonu proje hedefiyle uyumlu tut."),
            ("Export ve yedek", "Teslim formatını, dosya adını, baş/son boşluklarını ve yedeği doğrula."),
        ],
    ),
    "Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf": (
        "EQ ve dinamik işlem: karar zinciri",
        "İşlemci ayarı görsel göstergeye değil, seviye eşleştirilmiş A/B dinlemeye dayanmalıdır.",
        [
            ("Kaynak analizi", "Sorunun kaynağını performans, mikrofon konumu ve gain açısından ayır."),
            ("Filtre ve EQ", "HPF/LPF ve EQ ile gerekli alanı düzenle; aşırı boost'tan kaçın."),
            ("Dinamik kontrol", "Threshold, ratio, attack, release ve gain reduction ilişkisini değerlendir."),
            ("Seviye eşleme", "İşlem öncesi ve sonrasını algılanan seviyeyi eşitleyerek karşılaştır."),
            ("Karar ve kayıt", "Ayarın amacını, yan etkisini ve geri dönüş noktasını not et."),
        ],
    ),
    "Modul_5_Zaman_Uzay_Efektleri.pdf": (
        "Zaman ve uzay efektleri: gönderim / dönüş",
        "Efekt türü ve wet/dry davranışı kullanılan insert veya send/return mimarisine göre kontrol edilir.",
        [
            ("Dry kaynak", "Temiz kaynak sinyalini referans olarak koru."),
            ("Pre-delay / zaman", "Erken yansımaların ve pre-delay süresinin algıya etkisini değerlendir."),
            ("Reverb / delay", "Decay, feedback, modülasyon ve filtreleri amaca göre ayarla."),
            ("Wet / dry dengesi", "Efekt seviyesini ana sinyalin anlaşılabilirliğini bozmadan dengele."),
            ("Return ve otomasyon", "Return bus, mute ve otomasyonun miks içinde doğru çalıştığını test et."),
        ],
    ),
    "Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf": (
        "Miksaj: denge ve referans akışı",
        "Her işlem tek başına değil, miks içindeki kaynaklar ve teslim hedefiyle birlikte değerlendirilir.",
        [
            ("Gain ve headroom", "Kaynakları temiz seviyede hizala ve aşama başında headroom bırak."),
            ("Seviye dengesi", "Öncelik ve dinamik değişime göre fader dengesi kur."),
            ("Pan ve alan", "Stereo yerleşimi mono uyumluluğu gözeterek düzenle."),
            ("EQ ve dinamik", "Maskeleme ve tepe kontrolünü kaynak bağlamında uygula."),
            ("Referans ve QC", "Farklı dinleme seviyelerinde ve mono kontrolde sonucu doğrula."),
        ],
    ),
    "Modul_7_Mastering_Ve_Yayin_Standartlari.pdf": (
        "Mastering: teknik teslim zinciri",
        "Teslim hedefi platform şartlarına göre belirlenmeli; tek bir LUFS değeri tüm yayınlar için evrensel değildir.",
        [
            ("Mix dosyası", "Bit depth, sample rate, headroom ve mix revizyonunu doğrula."),
            ("Master bus", "İşlem sırasını ve gereksiz çift işleme riskini kontrol et."),
            ("Loudness ve peak", "Integrated LUFS, sample peak ve true peak'i ayrı ölç."),
            ("Format ve metadata", "Codec, kanal düzeni, metadata ve isim standardını belirle."),
            ("QC ve teslim", "Dosyayı yeniden aç, baş/sonu dinle ve checksum/yedek oluştur."),
        ],
    ),
    "Mufredat_Ve_Ders_Plani.pdf": (
        "Müfredat: hedeften yeterlilik kanıtına",
        "Müfredat akışı, öğrenme hedefi ile gözlenebilir öğrenci kanıtı arasında bağ kurar.",
        [
            ("Yetkinlik hedefi", "Her modül için ölçülebilir bilgi ve beceri hedefi belirle."),
            ("Ders ve kaynak", "Konu, video/PDF kaynağı ve ön koşulları eşleştir."),
            ("Eğitmen gösterimi", "Uygulama sırasını ve güvenlik noktalarını göster."),
            ("Öğrenci uygulaması", "Öğrencinin görevi bağımsız yapmasını gözlemle."),
            ("Kanıt ve geri bildirim", "Show dosyası, ölçüm veya gözlemle sonucu doğrula."),
        ],
    ),
    "Pratik_Sinav_Uygulama_Testi.pdf": (
        "Pratik sınav: görevden kanıta",
        "Puanlama, gözlenebilir davranış ve kanıt üzerinden yapılır; yalnızca 'yaptım' ifadesi yeterli değildir.",
        [
            ("Görev brifingi", "Hedef, süre, ekipman ve kabul kriterini adayla netleştir."),
            ("Risk ve hazırlık", "Güç, kablo, patch ve işitme güvenliğini kontrol et."),
            ("Uygulama", "Adayın işlemi bağımsız ve doğru sırayla yapmasını gözle."),
            ("Kanıt", "Meter, show dosyası, fotoğraf veya gözlem kaydını topla."),
            ("Rubrik ve geri bildirim", "Her ölçütü kanıta bağla ve gelişim alanını yaz."),
        ],
    ),
    "RF_Kablosuz_Mikrofon_Ve_IEM.pdf": (
        "RF ve IEM: frekans koordinasyon zinciri",
        "Yasal frekans aralığı ve cihaz bandı ülkeye, tarihe ve ekipmana göre doğrulanmalıdır.",
        [
            ("RF taraması", "Çalışma alanındaki mevcut RF kullanımını uygun tarayıcıyla ölç."),
            ("Frekans koordinasyonu", "Birbiriyle uyumlu frekansları hesapla ve yasal bandı doğrula."),
            ("Verici ve anten", "Verici gücü, anten tipi, konumu ve kablo kaybını üretici verisine göre kontrol et."),
            ("Alıcı ve diversity", "Alıcı seviyesini, anten yollarını ve RF/AF meter'larını izle."),
            ("IEM ve yedek", "Kulaklık seviyesini güvenli başlat; pil, yedek frekans ve drop-out planı hazırla."),
        ],
    ),
    "SPL_Olcumu_Ve_Cevresel_Gurultu.pdf": (
        "SPL ölçümü: cihazdan rapora",
        "Telefon/PC mikrofonu veya RTA dBFS değeri, kalibre edilmiş SPL ölçümünün yerine geçmez.",
        [
            ("Cihaz ve kalibrasyon", "Ölçer sınıfı, mikrofon ve kalibratör bilgilerini kaydet."),
            ("Parametreler", "A/C/Z weighting, Fast/Slow, LAeq ve ölçüm süresini belirle."),
            ("Konumlar", "Mikrofon yüksekliği, yönü, mesafesi ve örnekleme noktalarını işaretle."),
            ("Veri ve belirsizlik", "Arka plan, çevre koşulları ve tekrarlanabilirliği not et."),
            ("Rapor ve sınırlar", "Metrik, zaman aralığı, sınırlama ve mevzuat kaynağını açıkça belirt."),
        ],
    ),
    "Soundcraft_Si_Impact.pdf": (
        "Soundcraft Si Impact: girişten çıkışa",
        "Bu şema marka bağımsız sinyal zinciri özetidir; cihazın gerçek patch ve firmware davranışı ayrıca doğrulanmalıdır.",
        [
            ("Fiziksel giriş", "Kaynağı ve giriş portunu kablo listesiyle eşleştir."),
            ("Preamp ve kanal", "Giriş seviyesi, kanal adı ve meter hareketini kontrol et."),
            ("İşleme ve FX", "EQ, dinamik ve efektleri miks amacına göre uygula."),
            ("Bus yönlendirme", "Aux, grup ve ana miks gönderimlerinin hedefini doğrula."),
            ("Çıkış patch", "Bus çıkışını fiziksel porta ve sahne sistemine kadar test et."),
        ],
    ),
    "Stageplot_Teknik_Rider_Input_Patch.pdf": (
        "Stageplot ve rider: belgeden line check'e",
        "Stageplot, input list ve teknik rider aynı revizyon ve kanal numaralarını taşımalıdır.",
        [
            ("Input list", "Kaynak, mikrofon/DI, stand, kanal numarası ve phantom ihtiyacını yaz."),
            ("Stageplot", "Sahne yerleşimini ölçü ve yön bilgisiyle çiz."),
            ("Patch planı", "Konsol/stagebox portlarını input list ile birebir eşleştir."),
            ("Line check", "Kaynağı tek tek test et; meter, polarity ve çıkış yolunu kontrol et."),
            ("Onay ve revizyon", "Son değişiklikleri tarih/saat ve sorumlu kişiyle kaydet."),
        ],
    ),
    "Yamaha_CL_Serisi_CL1_CL3_CL5.pdf": (
        "Yamaha CL: I/O, kanal ve bus akışı",
        "Dante, stagebox ve konsol patch'i gerçek ağ/topoloji planına göre doğrulanmalıdır.",
        [
            ("I/O ve kaynak", "Local veya stagebox kaynaklarını port listesiyle eşleştir."),
            ("Input patch", "Kanal kaynağı ve kanal numarasını kontrol et."),
            ("Kanal katmanı", "Preamp, filtre, EQ ve dinamik zincirini değerlendir."),
            ("Mix ve Matrix", "Monitor, grup ve zone gönderimlerini doğru hedefe yönlendir."),
            ("Dante / fiziksel çıkış", "Ağ aboneliklerini, clock durumunu ve fiziksel çıkışları doğrula."),
        ],
    ),
    "Yamaha_TF_Serisi_TF1_TF3_TF5.pdf": (
        "Yamaha TF: kaynak ve miks akışı",
        "Kanal katmanı ve çıkış seçenekleri model/firmware'e göre doğrulanmalıdır.",
        [
            ("Kaynak ve giriş", "Mikrofon, DI veya stagebox girişini doğrula."),
            ("Preamp ve meter", "Gain ve phantom durumunu kaynak tipine göre kontrol et."),
            ("Channel strip", "HPF, EQ ve dinamikleri kontrollü şekilde ayarla."),
            ("Mix bus / FX", "Monitor ve efekt gönderimlerinin hedefini doğrula."),
            ("Scene ve output", "Scene geri çağırma kapsamını kontrol et; fiziksel çıkışı test et."),
        ],
    ),
    "Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf": (
        "Yazılı sınav: öğrenme hedefine göre puanlama",
        "Soru ve puan anahtarı, sınav öncesinde sabitlenmeli; aday yanıtı ölçütle eşleştirilmelidir.",
        [
            ("Öğrenme çıktısı", "Sınavın hangi bilgi veya beceriyi ölçtüğünü tanımla."),
            ("Soru ve kapsam", "Soruyu açık, tek anlamlı ve müfredatla uyumlu yaz."),
            ("Yanıt kanıtı", "Adayın hesap, açıklama veya iş akışı gerekçesini kaydet."),
            ("Rubrik / puan", "Önceden belirlenmiş ölçüt ve ağırlıklara göre puanla."),
            ("Geri bildirim", "Hata türünü belirt ve tekrar çalışılacak konuyu göster."),
        ],
    ),
    "Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf": (
        "FOH operasyonu: hazırlıktan show raporuna",
        "FOH kararı, sahne ve monitör ekibiyle ortak patch ve değişiklik disiplini içinde yürütülür.",
        [
            ("Rider ve input list", "Kanal, mikrofon, DI, monitör ve özel gereksinimleri kontrol et."),
            ("Patch ve line check", "Fiziksel girişten konsol kanalına kadar sinyal yolunu doğrula."),
            ("Gain ve soundcheck", "Gerçek performans seviyesinde headroom ve geri besleme kontrolü yap."),
            ("FOH / PA", "Ana miks, zone, delay ve sistem işlemcisini ölçümle doğrula."),
            ("Show log", "Değişiklik, arıza, ölçüm ve teslim notlarını kaydet."),
        ],
    ),
    "Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf": (
        "Ekipman bakımı: güvenli arıza ayırma",
        "Elektriksel onarım, enerjisi kesilmiş ve yetkili prosedür altında yapılmalıdır.",
        [
            ("Görsel kontrol", "Kasa, konnektör, kablo, sıvı ve mekanik hasarı kontrol et."),
            ("Kablo testi", "Kablonun süreklilik, pin ve ekran bağlantısını uygun test cihazıyla incele."),
            ("Güç ve koruma", "Besleme, topraklama ve sigorta durumunu yetkili şekilde doğrula."),
            ("Sinyal testi", "Bilinen kaynakla giriş, çıkış ve meter yolunu test et."),
            ("Arıza kaydı", "Belirti, seri no, test, sonuç ve servis işlemini kaydet."),
        ],
    ),
    "Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf": (
        "Saha güvenliği: riskten kayıt altına almaya",
        "Güvenlik prosedürü, mekanın ve yetkili teknik sorumlunun güncel planına göre uygulanmalıdır.",
        [
            ("Risk değerlendirmesi", "Elektrik, yüksekte çalışma, SPL, kablo ve kalabalık risklerini belirle."),
            ("İzolasyon", "Enerji ve hareketli ekipman için yetkili izolasyon prosedürünü uygula."),
            ("Ekip brifingi", "Görev, iletişim, acil durdurma ve sorumluları netleştir."),
            ("Kontrol ve onay", "Sahaya açmadan önce kontrolleri sorumlu kişiyle tamamla."),
            ("Olay kaydı", "Ramak kala, arıza ve değişiklikleri zaman çizelgesiyle yaz."),
        ],
    ),
    "Yeni_Konu_Monitor_Muhendisligi.pdf": (
        "Monitör mühendisliği: talepten sahne miksine",
        "Monitor miksinde pre/post, bus çıkışı, RF ve işitme güvenliği ayrı kontrollerdir.",
        [
            ("Sanatçı ihtiyaçları", "Her sanatçının kaynak ve seviye taleplerini ayrı kaydet."),
            ("Send ve bus", "Kaynakları doğru monitor bus'a; gerekli pre/post davranışıyla gönder."),
            ("EQ ve geri besleme", "Mikrofon/hoparlör konumunu düzelt; EQ'yu ölçülü kullan."),
            ("Wedge / IEM çıkışı", "Fiziksel çıkış, amplifikatör veya verici yolunu kontrol et."),
            ("Sahne doğrulaması", "Sanatçıyla gerçek performans seviyesinde test et; değişikliği logla."),
        ],
    ),
    "Yeni_Konu_Sahne_Yonetimi_Protokol.pdf": (
        "Sahne yönetimi: changeover ve cue akışı",
        "Sahne değişikliği, görev ve iletişim noktası belli olmadan başlatılmamalıdır.",
        [
            ("Program ve plan", "Süre, ekip, sahne düzeni ve changeover sırasını netleştir."),
            ("Ekipman ve patch", "Mikrofon, stand, kablo ve kanal numaralarını plana göre hazırla."),
            ("İletişim ve cue", "Stage manager, FOH ve monitor arasında cue/geri bildirim kanalını belirle."),
            ("Uygulama", "Changeover adımlarını sorumlu ve zaman kontrolüyle yürüt."),
            ("Teslim ve log", "Eksik, gecikme ve değişikliği sonraki ekibe yazılı aktar."),
        ],
    ),
}

def draw_paragraph(pdf, text: str, style: ParagraphStyle, x: float, top: float, width: float) -> float:
    paragraph = Paragraph(escape(text), style)
    _, height = paragraph.wrap(width, 200)
    paragraph.drawOn(pdf, x, top - height)
    return height


def build_visual_page(title: str, note: str, steps: list[tuple[str, str]], photo_name: str) -> bytes:
    buffer = BytesIO()
    pdf = canvas.Canvas(buffer, pagesize=A4, invariant=1, pageCompression=1)
    page_width, page_height = A4
    left, right = 42, page_width - 42
    content_width = right - left

    pdf.setFillColor(INK)
    pdf.rect(0, page_height - 8, page_width, 8, fill=1, stroke=0)
    pdf.setFillColor(GOLD)
    pdf.rect(left, page_height - 58, 54, 3, fill=1, stroke=0)
    draw_paragraph(pdf, MARKER, TITLE_STYLE, left, page_height - 35, content_width)
    draw_paragraph(pdf, title, TITLE_STYLE, left, page_height - 78, content_width)
    draw_paragraph(pdf, note, SUB_STYLE, left, page_height - 112, content_width)

    box_x = left + 6
    box_width = content_width - 12
    box_height = 61
    gap = 18
    top = page_height - 158
    for index, (label, description) in enumerate(steps, start=1):
        bottom = top - box_height
        pdf.setFillColor(PALE if index % 2 else WHITE)
        pdf.setStrokeColor(GOLD)
        pdf.setLineWidth(0.8)
        pdf.roundRect(box_x, bottom, box_width, box_height, 7, fill=1, stroke=1)
        pdf.setFillColor(GOLD)
        pdf.circle(box_x + 22, bottom + box_height / 2, 12, fill=1, stroke=0)
        pdf.setFillColor(WHITE)
        pdf.setFont("VisualSP-Bold", 9)
        pdf.drawCentredString(box_x + 22, bottom + box_height / 2 - 3, str(index))
        draw_paragraph(pdf, label, STEP_STYLE, box_x + 44, top - 11, box_width - 58)
        draw_paragraph(pdf, description, DESC_STYLE, box_x + 44, top - 31, box_width - 58)

        top = bottom
        if index < len(steps):
            center_x = page_width / 2
            pdf.setStrokeColor(GOLD)
            pdf.setLineWidth(1.5)
            pdf.line(center_x, top - 1, center_x, top - gap + 5)
            path = pdf.beginPath()
            path.moveTo(center_x - 4, top - gap + 7)
            path.lineTo(center_x + 4, top - gap + 7)
            path.lineTo(center_x, top - gap + 1)
            path.close()
            pdf.setFillColor(GOLD)
            pdf.drawPath(path, fill=1, stroke=0)
            top -= gap

    note_top = top - 12
    note_height = 120
    pdf.setFillColor(colors.HexColor("#f8f8f6"))
    pdf.setStrokeColor(LINE)
    pdf.roundRect(left + 6, note_top - note_height, content_width - 12, note_height, 6, fill=1, stroke=1)
    photo_path = PHOTO_DIR / photo_name
    if not photo_path.is_file():
        raise FileNotFoundError(f"Tamamlayıcı PDF fotoğrafı bulunamadı: {photo_path}")
    pdf.drawImage(
        ImageReader(str(photo_path)),
        left + 18,
        note_top - note_height + 25,
        width=148,
        height=78,
        preserveAspectRatio=True,
        anchor="c",
        mask="auto",
    )
    pdf.setFont("VisualSP-Bold", 5.5)
    pdf.setFillColor(GOLD)
    pdf.drawString(left + 18, note_top - 12, "EKİPMAN FOTOĞRAFI · TEMSİLİ")
    pdf.setFont("VisualSP", 5.1)
    pdf.setFillColor(GREY)
    pdf.drawString(left + 18, note_top - note_height + 9, "Wikimedia Commons · " + PHOTO_CREDIT[photo_name])
    draw_paragraph(
        pdf,
        "Uygulama kontrolü",
        STEP_STYLE,
        left + 190,
        note_top - 12,
        content_width - 208,
    )
    draw_paragraph(
        pdf,
        "Kaynağı, yönlendirmeyi ve fiziksel sonucu ayrı doğrula. Meter hareketi tek başına çıkış, "
        "RF bağlantısı veya güvenli SPL kanıtı değildir. Fotoğraf temsilidir; marka/model ve saha "
        "ölçümünün yerine geçmez. Üretici belgesi ve saha prosedürünü esas al.",
        NOTE_STYLE,
        left + 190,
        note_top - 34,
        content_width - 208,
    )

    pdf.setStrokeColor(GOLD)
    pdf.setLineWidth(0.6)
    pdf.line(left, 34, right, 34)
    pdf.setFillColor(GREY)
    pdf.setFont("VisualSP", 6.5)
    pdf.drawString(left, 22, "STAGEPULSE · ÖĞRENCİ TEKNİK REFERANSI")
    pdf.drawRightString(right, 22, "Temsili ekipman fotoğrafı + teknik şema · Saha kanıtı değildir")
    pdf.save()
    return buffer.getvalue()


def remove_legacy_visual_overlays(doc) -> int:
    """Remove only the full-page XObject layer previously added over teaching pages."""
    removed = 0
    for page in doc:
        text = page.get_text("text")
        if "STAGEPULSE VISUAL OVERLAY 4.1.9" not in text:
            continue

        # PyMuPDF show_pdf_page stores the overlay as an fzFrm* XObject and
        # appends a tiny content stream such as: q /fzFrm0 Do Q.
        xobjects = page.get_xobjects()
        frame_names = {
            item[1] for item in xobjects
            if item[2] == 0 and item[1].startswith("fzFrm")
        }
        if not frame_names:
            raise RuntimeError("Eski görsel üst katmanı bulundu ancak XObject kaynağı çözülemedi.")

        overlay_streams = []
        for xref in page.get_contents():
            stream = doc.xref_stream(xref) or b""
            if any((b"/" + name.encode("ascii") + b" Do") in stream for name in frame_names):
                overlay_streams.append(xref)
        if not overlay_streams:
            raise RuntimeError("Eski görsel üst katmanı bulundu ancak çağıran içerik akışı yok.")

        kept_streams = [xref for xref in page.get_contents() if xref not in overlay_streams]
        if not kept_streams:
            raise RuntimeError("Görsel katmanı kaldırılırsa ders sayfası içeriksiz kalacak.")

        doc.xref_set_key(
            page.xref,
            "Contents",
            "[" + " ".join(f"{xref} 0 R" for xref in kept_streams) + "]",
        )

        # The legacy overlay was the only top-level XObject on these generated pages.
        remaining_top_level = [
            item for item in xobjects
            if item[2] == 0 and item[1] not in frame_names
        ]
        if not remaining_top_level:
            doc.xref_set_key(page.xref, "Resources/XObject", "<<>>")

        if "STAGEPULSE VISUAL OVERLAY 4.1.9" in page.get_text("text"):
            raise RuntimeError("Eski görsel katmanı kaldırma doğrulamasından geçemedi.")
        removed += 1
    return removed


def main() -> int:
    """28 supplemental PDFs: exactly one photo-led visual page after chapter one."""
    missing = []
    changed = 0
    removed_overlay_pages = 0
    for filename, (title, note, steps) in VISUALS.items():
        path = OUT / filename
        if not path.is_file():
            missing.append(filename)
            continue
        photo_name = PHOTO_BY_FILE.get(filename)
        if photo_name is None:
            raise KeyError(f"Tamamlayıcı PDF için fotoğraf eşlemesi yok: {filename}")
        with pymupdf.open(path) as existing:
            removed_overlay_pages += remove_legacy_visual_overlays(existing)
            old_visual_indices = [
                index for index, page in enumerate(existing)
                if MARKER in page.get_text("text")
                or "STAGEPULSE VISUAL PLATE 4.1.9" in page.get_text("text")
            ]
            original_pages = existing.page_count
            for index in reversed(old_visual_indices):
                existing.delete_page(index)

            if existing.page_count < 3:
                raise RuntimeError(
                    f"{filename}: kapak, içindekiler ve ilk ders sayfası bulunamadı; "
                    f"mevcut sayfa={existing.page_count}"
                )

            visual_bytes = build_visual_page(title, note, steps, photo_name)
            # İlk konu anlatımı sayfası üçüncü sayfadır; görsel onu takip eder.
            insert_at = 3
            with pymupdf.open(stream=visual_bytes, filetype="pdf") as visual:
                existing.insert_pdf(visual, start_at=insert_at)

            expected_pages = original_pages - len(old_visual_indices) + 1
            if existing.page_count != expected_pages:
                raise RuntimeError(f"Tek sayfalık görsel eklenemedi: {filename}")
            inserted_page = existing[insert_at]
            if MARKER not in inserted_page.get_text("text"):
                raise RuntimeError(f"Tek sayfalık görsel işaretçisi yanlış konumda: {filename}")
            if not inserted_page.get_images(full=True):
                raise RuntimeError(f"Tek sayfalık görselde fotoğraf eksik: {filename}")
            if "Wikimedia Commons" not in inserted_page.get_text("text"):
                raise RuntimeError(f"Tek sayfalık görsel fotoğraf atfı eksik: {filename}")

            temp = path.with_name(path.stem + ".visual_single.tmp.pdf")
            existing.save(temp, garbage=4, deflate=True, no_new_id=True, preserve_metadata=True)
        temp.replace(path)
        changed += 1

    print(f"LEGACY_VISUAL_OVERLAYS_REMOVED: {removed_overlay_pages} pages across {changed} supplemental PDFs")
    if missing:
        raise FileNotFoundError("Görsel sayfası eklenemeyen PDF'ler: " + ", ".join(missing))
    if changed != 28:
        raise RuntimeError(f"28 tamamlayıcı PDF bekleniyordu; düzenlenen={changed}")
    print(f"SINGLE_PAGE_SUPPLEMENTAL_VISUALS_OK: {changed} PDF; her biri tek A4 sayfa ve ders 1'in hemen arkasında.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
