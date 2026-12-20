#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Stagepulse 4.1.8: üretilebilir, Türkçe ve uygulama odaklı 01-07 öğrenci PDF'leri."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, KeepTogether

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'egitim_paketleri'
OUT.mkdir(parents=True,exist_ok=True)
FONT_CANDIDATES=[Path('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'),Path('C:/Windows/Fonts/arial.ttf'),Path('/Library/Fonts/Arial.ttf')]
BOLD_CANDIDATES=[Path('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'),Path('C:/Windows/Fonts/arialbd.ttf'),Path('/Library/Fonts/Arial Bold.ttf')]
regular=next((p for p in FONT_CANDIDATES if p.exists()),None)
bold=next((p for p in BOLD_CANDIDATES if p.exists()),None)
if not regular or not bold: raise RuntimeError('Türkçe karakter destekli Arial veya DejaVu Sans bulunamadı.')
pdfmetrics.registerFont(TTFont('SP',str(regular)))
pdfmetrics.registerFont(TTFont('SPB',str(bold)))
INK=colors.HexColor('#17191D'); GOLD=colors.HexColor('#B99143'); PALE=colors.HexColor('#F5F1E7'); GREY=colors.HexColor('#5D646D'); LINE=colors.HexColor('#E1E5EA')
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='Cover',fontName='SPB',fontSize=24,leading=30,textColor=INK,alignment=TA_CENTER,spaceAfter=9))
styles.add(ParagraphStyle(name='Sub',fontName='SP',fontSize=10,leading=15,textColor=GREY,alignment=TA_CENTER,spaceAfter=7))
styles.add(ParagraphStyle(name='H1x',fontName='SPB',fontSize=16,leading=21,textColor=INK,spaceBefore=6,spaceAfter=7,keepWithNext=True))
styles.add(ParagraphStyle(name='H2x',fontName='SPB',fontSize=10.5,leading=14,textColor=GOLD,spaceBefore=6,spaceAfter=3,keepWithNext=True))
styles.add(ParagraphStyle(name='DiagramNode',fontName='SPB',fontSize=6.8,leading=8.5,textColor=INK,alignment=TA_CENTER))
styles.add(ParagraphStyle(name='DiagramArrow',fontName='SPB',fontSize=11,leading=12,textColor=GOLD,alignment=TA_CENTER))
styles.add(ParagraphStyle(name='Bodyx',fontName='SP',fontSize=8.6,leading=12.2,textColor=INK,spaceAfter=5))
styles.add(ParagraphStyle(name='Smallx',fontName='SP',fontSize=7.2,leading=9.5,textColor=GREY,spaceAfter=3))
styles.add(ParagraphStyle(name='Callx',fontName='SPB',fontSize=8.3,leading=11.5,textColor=INK,backColor=PALE,borderColor=GOLD,borderWidth=.6,borderPadding=7,spaceBefore=4,spaceAfter=7))
from append_bilingual_glossary import bilingualize_markup
P=lambda t,s='Bodyx':Paragraph(bilingualize_markup(t),styles[s])
def footer(c,d):
 c.saveState(); w,h=A4; c.setStrokeColor(GOLD); c.setLineWidth(.65); c.line(16*mm,14*mm,w-16*mm,14*mm)
 c.setFont('SP',7); c.setFillColor(GREY); c.drawString(16*mm,8*mm,'STAGEPULSE · SES MÜHENDİSLİĞİ MERKEZİ · v4.1.8'); c.drawRightString(w-16*mm,8*mm,f'Sayfa {d.page}'); c.restoreState()
def table(rows,widths):
 data=[[P(str(v),'Smallx') for v in row] for row in rows]
 t=Table(data,colWidths=widths,repeatRows=1)
 t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),PALE),('GRID',(0,0),(-1,-1),.35,LINE),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)]))
 return t
def diagram_nodes(title, goal):
    key = (title + ' ' + goal).casefold()
    if any(term in key for term in ('rf', 'kablosuz', 'anten')):
        return ['RF verici', 'RF ortamı', 'Anten / alıcı', 'Link kontrolü', 'Yedek kanal']
    if any(term in key for term in ('spl', 'ölçüm', 'laeq', 'rta', 'desibel', 'db')):
        return ['Kalibrasyon', 'Ölçüm noktası', 'Ağırlık / süre', 'Kayıt', 'Rapor']
    if any(term in key for term in ('monitor', 'monitör', 'kulak içi', 'iem')):
        return ['Sanatçı talebi', 'Pre-fader send', 'Monitor bus', 'Fiziksel çıkış', 'Wedge / IEM']
    if any(term in key for term in ('sub', 'crossover', 'delay', 'faz')):
        return ['Top', 'Sub', 'Zaman / faz', 'Crossover', 'Toplam kontrol']
    if any(term in key for term in ('mikrofon', 'patch', 'line check', 'stage plot', 'rider', 'kaynak')):
        return ['Kaynak', 'Kablo / port', 'Input patch', 'Kanal meter', 'Çıkış']
    if any(term in key for term in ('akustik', 'yansıma', 'oda')):
        return ['Kaynak', 'Doğrudan ses', 'Yansıma', 'Mikrofon', 'Analiz']
    if any(term in key for term in ('studio', 'stüdyo', 'daw', 'miks', 'master')):
        return ['Kayıt', 'Edit', 'Mix', 'Master', 'QC / export']
    if any(term in key for term in ('güven', 'risk', 'elektrik', 'işitme')):
        return ['Risk analizi', 'İzolasyon', 'Kontrol', 'Onay', 'Kayıt']
    if any(term in key for term in ('konsol', 'mikser', 'bus', 'dca', 'routing', 'gain')):
        return ['Input', 'Preamp', 'Channel', 'Bus / Matrix', 'Output']
    return ['Hedef', 'Plan', 'Uygula', 'Kanıtla', 'Değerlendir']


def visual_flow(title, goal):
    nodes = diagram_nodes(title, goal)
    cells = []
    widths = []
    for index, label in enumerate(nodes):
        cells.append(P(label, 'DiagramNode'))
        widths.append(29 * mm)
        if index < len(nodes) - 1:
            cells.append(P('›', 'DiagramArrow'))
            widths.append(7.75 * mm)
    diagram = Table([cells], colWidths=widths, hAlign='LEFT')
    commands = [
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 2),
        ('RIGHTPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 7),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 7),
    ]
    for col in range(0, len(cells), 2):
        commands.extend([
            ('BACKGROUND', (col, 0), (col, 0), PALE),
            ('BOX', (col, 0), (col, 0), 0.6, GOLD),
        ])
    diagram.setStyle(TableStyle(commands))
    return [P('Şematik iş akışı', 'H2x'), diagram, Spacer(1, 4)]


def lesson(n,title,goal,explain,practice,checks,case,question):
 check_items = [checks] if isinstance(checks, str) else list(checks or [])
 if any(not isinstance(item, str) or not item.strip() for item in check_items):
  raise TypeError(f'{n}. {title}: kontrol listesi metin maddelerinden oluşmalıdır.')
 out=[P(f'{n}. {title}','H1x'),P('<b>Öğrenme hedefi:</b> '+goal)]
 out += visual_flow(title, goal)
 out += [P('Teknik anlatım','H2x'),P(explain),P('Uygulama görevi','H2x'),P('• '+practice),P('Kontrol listesi','H2x')]
 out += [P('□ '+item) for item in check_items]
 out += [P('Saha vakası','H2x'),P(case),P('<b>Kendini değerlendir:</b> '+question,'Callx')]
 return out
MANUALS=[
{
'file':'01_Ses_Muhendisligi_Ogrenci_Ders_Kitabi.pdf','title':'Ses Mühendisliği Öğrenci Ders Kitabı','sub':'Akustik, elektrik, sinyal ve işitme temelleri',
'chapters':[
('Ses dalgası ve fiziksel büyüklükler','Frekans, periyot, genlik, faz ve dalga boyunu ilişkilendirmek.','Ses, elastik ortamda yayılan mekanik basınç değişimidir. Frekans f hertz, periyot T=1/f saniyedir. Dalga boyu λ=c/f bağıntısıyla bulunur; havada 20 °C için c yaklaşık 343 m/s alınabilir. Genlik ile algılanan ses yüksekliği bire bir aynı değildir; spektrum, süre ve işitme de algıyı etkiler.','1 kHz, 100 Hz ve 50 Hz için periyodu hesapla.','Ses hızı varsayımını yaz.','50 Hz için T=20 ms; λ yaklaşık 6,86 m. Bu değer ortam sıcaklığına bağlıdır.','Frekans iki katına çıkarsa dalga boyu ve periyot nasıl değişir?'),
('dB, seviye ve referanslar','dBFS, dBu, dBV ve dB SPL referanslarını ayırmak.','Güç oranı L=10 log10(P2/P1), genlik oranı L=20 log10(A2/A1) ile ifade edilir. dB SPL referansı 20 µPa RMS; dBu 0,775 V RMS; dBV 1 V RMS; dBFS dijital tam ölçeğe göre tanımlıdır. Referansı belirtilmeyen dB değeri eksik bilgidir.','0 dBu, +4 dBu ve -10 dBV gerilimlerini hesapla; aynı şey olmadıklarını göster.','Referans ve RMS/peak türünü not et.','+4 dBu yaklaşık 1,228 V RMS; -10 dBV yaklaşık 0,316 V RMS.','Neden 0 dBFS ile 0 dB SPL birbirine çevrilemez?'),
('Faz, polarite ve zaman','Polarite tersliği ile zaman/faz farkını ayırt etmek.','Polarite tersliği sinyalin işaretini çevirir. Zaman gecikmesi frekansa bağlı faz kayması üretir: φ=360°·f·Δt. İki kaynakta aynı anda oluşan çukur veya tepe, yalnızca polarite düğmesiyle çözülemeyebilir; konum ve gecikme de incelenmelidir.','1 kHz sinyalde 0,25 ms gecikmenin faz karşılığını hesapla.','Testi düşük seviyede yap; dinleme ve ölçümle doğrula.','0,25 ms × 1 kHz × 360° = 90°.','Polarite terslemek ile 0,25 ms geciktirmek neden eşdeğer değildir?'),
('Elektriksel ses zinciri','Mikrofon, preamp, hat seviyesi, empedans ve dengeli bağlantıyı anlamak.','Mikrofon seviyesi düşüktür ve preamp ister. Hat seviyesi cihazlar arası bağlantı içindir. Dengeli hat, ortak mod gürültüsünü diferansiyel girişte bastırır; kablo ekranı ve doğru pin bağlantısı önemlidir. XLR ses bağlantısı tipik olarak 1 ekran, 2 hot, 3 cold kullanır; cihaz dokümanı önceliklidir.','XLR kabloyu test cihazında süreklilik, kısa devre ve pin eşlemesiyle kontrol et.','Kabloyu enerjisiz ve iki uçtan ayırarak test et.','Pin 2/3 tersliği polariteyi etkiler; ekranın sinyal iletkeni gibi kullanılmaması gerekir.','Dengeli bağlantı neden her hum sorununu otomatik çözmez?'),
('Mikrofon ve kaynak seçimi','Kaynak, mikrofon karakteristiği, yön ve yerleşim ilişkisini kurmak.','Dinamik, kondansatör ve ribbon mikrofonların çalışma ilkeleri farklıdır. Kardioid, supercardioid ve omni yönlülükleri frekansa göre değişebilir. Mikrofon seçimi yalnızca marka veya frekans cevabı grafiğiyle değil; kaynak, mesafe, bleed, SPL dayanımı ve sahne düzeniyle yapılır.','Vokal, kick, gitar amfisi ve overhead için seçim gerekçesi yaz.','Polar pattern yönünü ve monitör konumunu kontrol et.','Supercardioid mikrofonun arka lobu nedeniyle monitör tam arka eksene konulmayabilir.','Mikrofonu değiştirmeden önce hangi yerleşim değişikliklerini denersin?'),
('Oda akustiği ve yansımalar','Erken yansıma, yankılanma, mod ve soğurmayı tanımak.','Yansıma gecikmesi doğrudan sesle birleşerek comb filtering oluşturabilir. Oda modları boyut ve sınır koşullarına bağlıdır. Sabine T60≈0,161V/A ilk kestirimidir; A=Σ(αiSi). Difüzyon, soğurma ve izolasyon farklı problemlere hizmet eder.','Bir odanın eksenel modlarını fn=n·c/(2L) ile hesapla.','Katsayıların frekansa bağlı olduğunu belirt.','6 m eksende ilk mod yaklaşık 28,6 Hz olur.','Kalın bas tuzağı ile ince köpük aynı işi neden yapmaz?'),
('İşitme, güvenlik ve mesleki uygulama','Maruziyet, SPL ve güvenli çalışma prosedürlerini ayırmak.','SPL seviyesi, süre, spektrum ve kişisel hassasiyet birlikte önemlidir. NIOSH 85 dBA/8 saat ve 3 dB değişim oranı mesleki referanstır; yerel mevzuat veya genel halk sınırı değildir. Yüksek seviyeli testlerde kulak koruması, kontrollü süre ve düşük seviyeli ilk kontrol uygulanır.','Ses kontrolü için risk değerlendirmesi ve mola planı hazırla.','Ölçüm cihazı ve kalibrasyon bilgisini kaydet.','RTA grafiği tek başına maruziyet uygunluğu kanıtı değildir.','dBA ortalaması ile LCpeak neden aynı bilgiyi vermez?'),
('Teknik rapor ve ölçüm disiplini','Tekrarlanabilir ölçüm ve açık sınırlama yazmak.','Her sonuç; cihaz, kalibrasyon, konum, yükseklik, süre, ağırlıklandırma, zaman sabiti, çevre ve sistem ayarıyla birlikte anlam kazanır. Tahmin, simülasyon ve ölçüm farklı kanıt türleridir. Ham veriyi korumak ve yöntemi yazmak sonuçtan daha az önemli değildir.','Bir sayfalık ölçüm raporu şablonu doldur.','Birimleri, koşulları ve belirsizliği yaz.','Eksik kalibrasyon bilgisi bulunan SPL sonucu doğrulanmış ölçüm gibi sunulamaz.','Bir başkasının aynı ölçümü tekrar etmesi için hangi bilgiler gerekir?')
]},
{
'file':'02_Canli_Ses_Live_Sound_Ogrenci_Dersleri.pdf','title':'Canlı Ses / Live Sound Öğrenci Dersleri','sub':'Stage patch, FOH, monitor, PA ve show operasyonu',
'chapters':[
('Rider, stage plot ve input list','Teknik talebi sahada uygulanabilir plana dönüştürmek.','Rider gereksinim belgesidir; stage plot yerleşimi, input list kanal kaynaklarını, patch list fiziksel bağlantı ve çıkış eşlemesini tanımlar. Çelişkiler kurulumdan önce sanatçı temsilcisi ve teknik sorumlu ile çözülür.','12 kanallı grup için input list ve stage plot hazırla.','Kanal adı, mikrofon, stand, phantom ve monitör ihtiyacını eşleştir.','Rider’da olmayan ekipmanı varsayarak planı kesinleştirme.','Input list ile patch list arasındaki fark nedir?'),
('Stage patch ve line check','Kaynağı konsol kanalına kadar sistematik izlemek.','Önce fiziksel giriş, stagebox portu, dijital snake/analog hat, konsol input source ve kanal meter sırası izlenir. Bir değişkeni bir seferde değiştir. Phantom yalnızca kaynak doğrulandıktan ve güvenli bağlantı prosedürü uygulandıktan sonra açılır.','12 kanal için kablo ve kanal kontrol tablosu oluştur.','Kablo etiketini iki uçta kontrol et.','Sinyal yokken fader yükseltmek patch hatasını çözmez.','Sinyal stagebox meter’da var, konsol kanalında yoksa nereden başlarsın?'),
('Gain staging ve miks dengesi','Performans seviyesinde headroom bırakarak giriş ayarı yapmak.','PFL/Solo ile preamp girişini kontrol et. Fader miks içindeki göreli dengeyi, preamp analog/dijital giriş seviyesini etkiler. Kanal EQ/dinamik ve bus/master aşamalarındaki clipping ayrı ayrı izlenir. Soundcheck seviyesi gerçek performans dinamiğini temsil etmelidir.','Vokal, kick ve DI için gain notları çıkar.','Peak, ortalama ve headroom ayrımını koru.','Soundcheck’te fısıltıyla ayarlanan kazanç sahnede taşabilir.','Düşük sinyali sadece master yükselterek çözmek neden risklidir?'),
('FOH miks yaklaşımı','Kaynak hiyerarşisi, anlaşılabilirlik ve alan dengesini kurmak.','FOH, izleyici alanında kaynakların anlaşılır ve dengeli sunumudur. Önce kritik kaynaklar, vokal/konuşma ve ritmik temel; sonra tonal denge ve efekt alanı kurulur. EQ ile sorun çözmeden önce mikrofon yerleşimi, sahne ses seviyesi ve polarite değerlendirilir.','Aynı kaydı düşük ve normal seviyede dinleyip not al.','Seviye eşlenmiş A/B yap.','Sadece solo dinleyerek miks kararı verme.','Vokal solo güzel ama miks içinde kayboluyorsa hangi etkenleri incelersin?'),
('Monitör ve IEM','Sanatçıya güvenli, bağımsız ve anlaşılır miks sağlamak.','Monitor bus’ları FOH miksinden bağımsız tasarlanabilir. Pre-fader send, FOH fader hareketinden bağımsız kalır. IEM’de limiter, kulaklık seviyesi, RF koordinasyonu ve tek kulak kullanım riski önemlidir. Kulak içi miksleri sessizden başlat, sanatçı onayıyla yükselt.','Dört wedge ve iki IEM bus planı çiz.','Bus çıkışı, fiziksel port ve pre/post ayarını doğrula.','IEM seviyesini kulakta takılıyken aniden yükseltme.','FOH fader’ı değişince monitor miksinin etkilenmesini nasıl önlersin?'),
('PA yerleşimi ve sistem kontrolü','Hoparlör kapsaması ve dinleyici alanını veriyle değerlendirmek.','Kabin açısı, yükseklik, down-tilt, yatay/dikey polar veri, engeller ve dinleyici geometrisi birlikte incelenir. Line array modül sayısı tek başına kapsama veya SPL garantisi değildir. Üretici yazılımı ve saha ölçümü gerekir.','Mekan ölçülerini ve dinleme ızgarasını çiz.','Kabin ve rigging limitlerini üretici belgesiyle doğrula.','Nominal 90° açı tüm frekanslarda 90° kapsama demek değildir.','Yalnızca kişi sayısından sistem adedi çıkarılabilir mi?'),
('Sub hizalama, delay ve crossover','Ana sistem ile sub sistemin zaman/faz ilişkisini kurmak.','Crossover bölgesinde kaynakların faz ve genlik toplamı önemlidir. Delay, ölçüm noktasındaki varış zamanlarını eşleştirmek için ayarlanır. Polarite tersleme bir teşhis aracıdır, her durumda çözüm değildir. Transfer function ve impulse response ölçümü uygun referans ve loopback ile yapılır.','Sub ve top için ölçüm prosedürü yaz.','Ölçüm mikrofonu, referans ve routing’i doğrula.','Sadece kulakla tek noktada yapılan ayar alanın tamamını temsil etmez.','Crossover bölgesinde çukur görürsen sırayla neyi kontrol edersin?'),
('Show günü ve arıza teşhisi','Güvenli açılış, yedek ve teslim prosedürü oluşturmak.','Güç sırası, patch doğrulama, scene yedekleri, kablo güzergâhı, RF taraması, talkback, soundcheck ve olay kaydı show planının parçasıdır. Arızada kaynağı izole et; rastgele gain/patch değiştirme.','Sinyal yok, hum, RF drop-out ve clipping için teşhis ağacı çiz.','Yedek mikrofon/kablo ve show dosyasını hazır tut.','Güç veya rigging müdahalesi yetkisiz yapılmaz.','Show ortasında arıza giderirken hangi değişiklikleri kayıt altına alırsın?'),
('RF koordinasyonu, anten ve IEM güvenliği','Kablosuz mikrofon ve IEM sistemlerini aynı sahada güvenli biçimde planlamak.','Önce cihazın tam model/bant/bölge bilgisini ve Türkiye için güncel izinli frekans aralığını üretici ile yetkili düzenleyici kaynaklardan doğrula. RF scan ortam gürültüsünü gösterir; tek başına temiz kanal garantisi değildir. Koordinasyon; taşıyıcılar, intermodülasyon ürünleri, komşu sistemler ve yedek kanalları birlikte ele alır. Anten konumu, diversity kapsaması, görüş hattı, koaksiyel kablo kaybı, splitter/combiner ve transmitter gücü link bütçesini etkiler. Mikrofon ve IEM frekanslarını birlikte koordine et; antenleri metal/LED duvar arkasına kapatma.','Gerçek cihaz bandı için tarama kaydı, koordinasyon tablosu, anten yerleşim krokisi ve yedek kanal planı hazırla.','Scan öncesi/sonrası ortamı kaydet; cihaz bölgesini doğrula; anten kablosu ve konnektörleri incele; drop-out noktasını yürüyerek test et.','Bölge/bant doğrulanmadan yayın açma. RF koordinasyon yazılımı çıktısını gerçek cihazda tarama ve prova ile doğrula. Anten montajı veya güç değişikliği üretici limitlerine uygun olmalıdır.','RF scan temiz görünmesine rağmen sahnede drop-out yaşanıyorsa hangi fiziksel ve RF nedenlerini sırayla araştırırsın?')
]},
{
'file':'03_Studio_Ses_Muhendisligi_Ogrenci_Dersleri.pdf','title':'Stüdyo Ses Mühendisliği Öğrenci Dersleri','sub':'Kayıt, düzenleme, miks, loudness ve teslim',
'chapters':[
('Oda ve kayıt hazırlığı','Kayıt öncesi kaynak, oda ve teknik zinciri kontrol etmek.','Kayıt kalitesi kaynak, mikrofon, oda, preamp, dönüştürücü ve performansın toplamıdır. Oda tonu, yansıma, gürültü tabanı ve mikrofon mesafesi kayıt öncesi değerlendirilir. Kayıt zinciri gereksiz işlemden arındırılır.','30 saniye oda tonu ve referans konuşma kaydı al.','Sample rate, bit depth ve kanal adlarını kaydet.','Kötü oda kaydını ağır noise reduction ile kurtarmaya çalışma.','Kayıt sırasında hangi sorunlar sonradan geri döndürülemez?'),
('Mikrofonlama ve faz','Çoklu mikrofon kaynaklarını tutarlı kaydetmek.','Mikrofon mesafesi, eksen ve yönlülük ton ve bleed’i değiştirir. Çoklu mikrofonlarda zaman/faz ilişkisi dinlenir; 3:1 kuralı pratik başlangıç önerisidir, mutlak fizik yasası değildir.','Davul veya akustik enstrüman için mikrofon planı çiz.','Polarite, zaman ve mono toplamını dinle.','Bir dalga biçimini görsel olarak hizalamak her zaman en iyi ses değildir.','Mono’da kaynak inceliyorsa hangi kontrolleri yaparsın?'),
('DAW oturumu ve dosya yönetimi','Geri alınabilir, taşınabilir ve temiz proje kurmak.','Oturum örnekleme hızı kaynaklarla uyumlu seçilir. Dosya adları, track renkleri, bus isimleri, marker’lar ve yedekleme standardı ekip çalışmasını hızlandırır. Ham kayıtlar işlenmiş dosyadan ayrı tutulur.','Reaper veya Logic Pro’da 8 kanallı şablon kur.','Proje klasörünü başka diske kopyalayıp yeniden aç.','Yalnızca DAW oturum dosyasını yedeklemek medya dosyalarını korumayabilir.','Oturumun taşınabilir olduğunu nasıl kanıtlarsın?'),
('Edit, comping ve temizlik','Performansı bozmadan düzenlemek.','Crossfade, zero crossing, clip gain ve comping kullanılır. Klik/pop, nefes, oda tonu ve zamanlama düzeltmeleri kaynak karakterini koruyacak kadar yapılmalıdır. Gürültü giderme artefaktı kulakla A/B kontrol edilir.','Vokal comp oluştur ve düzenleme öncesi/sonrası A/B al.','Ham take’leri sakla; edit kararını not et.','Aşırı gate veya agresif kesim doğal performansı bozabilir.','Klikleri gidermek için ilk tercih neden sert noise gate değildir?'),
('EQ, dinamik ve efektler','İşlemcileri miks amacına göre kullanmak.','EQ maskeleme ve tonal dengeyi; compressor dinamik aralığı; gate/expander düşük seviyeyi; de-esser sibilansı; reverb/delay mekânsal algıyı etkiler. Attack/release ve gain reduction işitsel olarak kontrol edilir.','Vokal kanalında bypass ve seviye eşlenmiş A/B hazırla.','İşlem öncesi/sonrası loudness farkını eşitle.','Daha yüksek sinyal daha iyi gibi algılanabilir.','Kompresör gain reduction artarken transient neden kaybolabilir?'),
('Stereo, faz ve mono uyumu','Genişlik ile mono çevirisini birlikte değerlendirmek.','Panorama ve stereo mikrofon tekniği sahne genişliği oluşturur. Haas gecikmesi, polarity ve stereo widener mono toplamında iptal yaratabilir. Correlation meter yardımcıdır; tek başına kalite puanı değildir.','Miksin stereo, mono ve kulaklık sürümünü kontrol et.','Mono uyumu ve merkez kaynak kararlılığını dinle.','Genişlik uğruna merkez vokal ve basın kaybolmasına izin verme.','Correlation sıfırın altına düşüyorsa hangi dinleme kontrollerini yaparsın?'),
('Loudness, true peak ve dışa aktarma','Teslim tekniklerini ve ölçüm sınırlarını doğrulamak.','Integrated LUFS algısal ortalama loudness; sample peak örnek noktası tepesidir. True peak örnekler arasındaki olası tepeyi oversampling ile tahmin eder. Hedef platform şartı iş brief’inden alınır; tek bir evrensel LUFS hedefi yoktur.','WAV teslimini 24 bit ve istenen sample rate ile dışa aktar; yeniden ölç.','Dosyayı baştan sona dinle ve metadata kontrol et.','Limiter true peak ve distortion riskini ortadan kaldırmaz.','Sample peak güvenli iken true peak neden sınırı aşabilir?'),
('Arşiv, QC ve teslim','Teslimi tekrarlanabilir ve denetlenebilir yapmak.','Teslim paketi final dosyası, format bilgisi, sürüm, metadata, QC notu ve gerekiyorsa instrumental/acapella alternatiflerini içerir. Dosyayı DAW dışındaki oynatıcıda ve yeniden açılmış projede kontrol et.','Müşteri teslim klasörü ve QC formu oluştur.','Dosya adı, süre, kanal sayısı, bit derinliği ve checksum kontrol et.','Tek bir export’un doğru olması proje arşivinin doğru olduğu anlamına gelmez.','Teslim sonrası revizyonu hangi sürüm mantığıyla yönetirsin?'),
('Miks ve mastering teslim standardı','Miks dengesini koruyarak hedefe uygun, ölçülmüş ve denetlenebilir master hazırlamak.','Miks öncesi gain staging, headroom, faz/polarite, mono uyumu ve referans parça kontrol edilir. İşlem zincirinde EQ, bus compression, saturation ve limiter yalnızca işitsel gerekçeyle kullanılır. Integrated LUFS program loudness değeridir; sample peak örnek noktası tepesidir; true peak örnekler arasındaki olası tepeyi tahmin eder. Platform veya müşteri hedefi iş briefinden alınır; evrensel tek LUFS hedefi yoktur. Bit derinliği düşürülüyorsa uygun dither değerlendirilir. Mastering miks hatalarını sihirli biçimde düzeltmez.','Aynı miksin streaming ve yüksek çözünürlüklü teslimlerini hazırla; her dosyada LUFS-I, loudness range, sample peak, true peak, sample rate ve bit depth raporla.','Referans parçaları algılanan seviyede eşle; limiter bypass A/B yap; mono ve düşük frekans kontrolü yap; dosyayı yeniden açıp baştan sona dinle.','Ölçüm hedefi teslim briefinden gelmelidir. True peak ve loudness ölçer doğrulanmadan teknik garanti verme; clipping ve aşırı limiting kabul edilmez.','Sample peak sınır içinde görünürken true peak neden taşabilir ve bunu teslim öncesi nasıl önlersin?')
]},
{
'file':'04_Dijital_Ses_Mikseri_Ogrenci_Calisma_Kitabi.pdf','title':'Dijital Ses Mikseri Öğrenci Çalışma Kitabı','sub':'Sinyal akışı, bus, routing, scene ve gerçek konsol görevleri',
'chapters':[
('Konsol mimarisi ve sinyal yolu','Input, channel strip, bus ve output ilişkisini çizmek.','Dijital konsol; giriş kaynağı, preamp, kanal işleme, send, bus/master ve fiziksel/dijital çıkış katmanlarından oluşur. Ekran katmanı ile audio routing aynı şey değildir. Her konsolun kaynak seçimi ve patch menüleri farklıdır.','Bir mikrofonun XLR girişinden PA çıkışına kadar sinyal şeması çiz.','Her aşamada meter ve mute kontrolü yap.','Kanal numarası ile fiziksel giriş numarası aynı olmak zorunda değildir.','Sinyal hangi noktada kaybolursa nasıl izlersin?'),
('Input, preamp ve phantom','Giriş kaynağını güvenli ve doğru seçmek.','Local, stagebox, AES50, Dante veya başka kaynak seçimi konsol mimarisine bağlıdır. Phantom 48 V, yalnızca uygun mikrofon/DI için ve üretici prosedürüyle kullanılır. Preamp gain, kanal fader’ından farklıdır.','Bir dinamik mikrofon ve kondansatör mikrofonla giriş testi yap.','Patch ve phantom durumunu iki kez doğrula.','Phantom aç/kapa sırasında bağlı cihazın üretici uyarılarına uy.','Sinyal meter’a gelmiyorsa hangi sırayla kontrol edersin?'),
('Kanal işleme ve meter','HPF, EQ, gate, compressor ve meter’ları okumak.','HPF düşük frekans rumble’ını azaltır. EQ frekans dengesini, gate düşük seviyeyi, compressor dinamiği yönetir. Meter kaynağına göre input, pre/post processing veya output gösterebilir.','Bir kanalın bypass A/B testini yap.','İşlem sırasını ve meter noktasını not et.','Meter’ın nereden aldığı bilinmeden seviye kararı verme.','Pre-fader meter ile post-fader meter neyi farklı gösterir?'),
('Bus, subgroup ve matrix','Farklı miks ve dağıtım görevlerini tasarlamak.','Bus birden çok kaynağı toplar veya bağımsız mix oluşturur. Subgroup ortak işlem için, matrix ise ana bus’lardan/kanallardan zone veya kayıt çıkışı üretmek için kullanılabilir. İsimler ve yetenekler modele göre değişir.','FOH, dört wedge, iki IEM ve kayıt çıkışı için şema çiz.','Send pre/post ve output patch’i doğrula.','DCA ses sinyali taşıyan bus değildir.','DCA ile subgroup farkını örnekle açıkla.'),
('DCA, mute group ve scene','Kontrol gruplarını güvenli yönetmek.','DCA atanmış kanal seviyelerini toplu etkiler; mute group sessize alma gruplarını; scene belirli konsol parametrelerini saklar. Recall scope/safe seçenekleri hangi parametrenin geri çağrılacağını belirler.','İki sahne oluştur; yalnızca seçilen parametreleri geri çağır.','Önce show dosyasını yedekle.','Scene recall beklenmedik gain veya routing değişikliği yaratabilir.','Scene ve snippet arasındaki fark kullanılan konsolda nasıl doğrulanır?'),
('FX send/return ve kayıt','Efekt ve kayıt yönlendirmesini kurmak.','Send/return efektleri paralel veya insert mantığında çalışabilir. Kayıt için direct out, bus veya USB/network çıkışı seçilir. Tap point ve pre/post seçimi kayıt seviyesini ve işlem sırasını etkiler.','Vokal reverb send’i ve stereo kayıt bus’ı kur.','Return mute, feedback ve clipping kontrolü yap.','FX return’u yanlış bus’a göndererek geri besleme oluşturma.','Kuru kayıt ile işlenmiş kayıt arasında ne fark vardır?'),
('Ağ, stagebox ve clock','Dijital bağlantıların fiziksel ve mantıksal katmanını anlamak.','AES50, Dante ve üreticiye özgü bağlantılar farklı protokol ve topolojiye sahiptir. Cat kablo görünüşü aynı olsa da her Ethernet switch uygun değildir. Clock master, sample rate, link ve port eşlemesi üretici kılavuzuyla kontrol edilir.','Stagebox bağlantı ve kanal eşleme tablosu oluştur.','Kablo tipi, port ve clock durumunu doğrula.','Yanlış clock veya port yönü sessizliğe/kliklere yol açabilir.','Link ışığı yanarken ses gelmemesinin olası nedenleri nelerdir?'),
('Show dosyası, test ve teslim','Konsol ayarlarını güvenli yedeklemek ve doğrulamak.','Show dosyası, sahne, patch, routing ve cihaz durumunu kapsayabilir; tüm fiziksel bağlantıyı otomatik belgelemeyebilir. Export edilen dosyayı geri yükleme testinden geçirmek gerekir.','Konsol konfigürasyonu ve kanal listesi teslim paketi hazırla.','Dosya adında tarih/sürüm kullan; yedeği başka ortamda sakla.','Tek kopya yedek, yedek sayılmaz.','Bir show dosyasının geri yüklenebilir olduğunu nasıl kanıtlarsın?')
]},
{
'file':'05_Canli_Ses_Mikseri_Hizli_Basvuru.pdf','title':'Canlı Ses Mikseri Hızlı Başvuru','sub':'Sahne öncesi, soundcheck ve arıza anı kontrol kartları',
'chapters':[
('Güvenli açılış ve kapanış','Sistemi kontrollü açıp kapatmak.','Önce kaynak ve kontrol cihazları, ardından işlemci/amplifikatör ve hoparlör sırası; kapanışta ters sıra genel yaklaşımdır. Üretici güç sırası ve tesis prosedürü her zaman önceliklidir. Phantom, mute ve çıkış seviyesi kontrol edilmeden sistem açılmaz.','Kendi sistemin için yazılı açılış/kapanış SOP hazırla.','Master mute, amplifikatör/DSP ve güç sırasını doğrula.','Güç dağıtım panosuna yetkisiz müdahale etme.','Açılışta pop riskini azaltan üç kontrol nedir?'),
('Gain ve kanal kontrolü','Kaynak başına doğru giriş seviyesi elde etmek.','PFL/Solo, input meter ve clip göstergeleriyle giriş kontrol edilir. Kanal fader’ı miks dengesidir; preamp gain değildir. Mikrofon mesafesi ve kaynak seviyesi gerçek performansa yakın olmalıdır.','Vokal ve DI için line check yap.','Mute, phantom, patch ve input meter’ı kontrol et.','Clip ışığını master kısarak gizleme.','Input meter var ama PA’da ses yoksa hangi aşamaları incelersin?'),
('HPF, EQ ve dinamik','İşlemcileri hızlı ama kontrollü ayarlamak.','HPF, EQ, gate ve compressor kaynak amacına göre kullanılır. Aşırı işlem yerine mikrofon konumu, sahne seviyesi ve doğru gain önceliklidir. Bypass A/B ve seviye eşleme yapılır.','Bir vokal kanalında yalnızca gerekli işlemleri uygula.','Her değişikliği not et ve bypass ile kıyasla.','Feedback’i yalnızca rastgele EQ keserek çözmeye çalışma.','Feedback frekansını bulurken neden mikrofon konumu da değişken?'),
('Monitor ve IEM kontrolü','Sanatçı miksini güvenli kurmak.','Wedge bus’ları ve IEM miksleri bağımsız gönderimdir. Başlangıç seviyesi düşük tutulur; sanatçı talebiyle kademeli yükseltilir. IEM limiter, RF link ve kulak koruma prosedürü kontrol edilir.','Dört monitor send ve bir IEM bus’ı test et.','Pre/post, bus master, fiziksel çıkış ve mute kontrolü yap.','IEM kulaklık takılıyken aniden test tonu verme.','Monitörde sinyal meter’ı var ama wedge sessizse sıradaki kontrol nedir?'),
('Arıza teşhis kartı','Sinyal, hum, clipping ve RF sorunlarını izole etmek.','Tek seferde bir bağlantı veya ayar değiştir. Kaynaktan hoparlöre kadar zinciri bölümlere ayır. Güç, topraklama ve rigging sorunları yetkili personele devredilir.','Sinyal yok ve hum için ayrı karar ağacı yaz.','Yedek kablo ve kaynakla çapraz test yap.','Bilinmeyen kabloyu rastgele phantom ile deneme.','Arıza giderme sırasında hangi değişikliği kayıt altına alırsın?')
]},
{
'file':'06_Ogrenci_Uygulama_Formlari.pdf','title':'Öğrenci Uygulama Formları','sub':'Ders kaydı, saha gözlemi, teknik kanıt ve yeterlilik değerlendirmesi',
'chapters':[
('Ders ve beceri günlüğü','Öğrenme hedefini ve kanıtını düzenli kaydetmek.','Her oturumda tarih, süre, eğitmen, cihaz, görev, beklenen sonuç ve gerçekleşen sonuç yazılır. “Yaptım” ifadesi kanıt değildir; show dosyası, ölçüm, fotoğraf, ses örneği veya eğitmen gözlemi eklenir.','Bir ders için hedef/kanıt/sonuç günlüğü doldur.','Dosya adı ve tarih standardı kullan.','Kişisel veri ve sahne gizliliğini koru.','Bir beceriyi bağımsız yapabildiğini nasıl kanıtlarsın?'),
('Patch ve line check formu','Giriş ve çıkış eşleşmesini belgelemek.','Kanal numarası, kaynak, mikrofon/DI, stagebox portu, konsol input, phantom, kablo ve line-check sonucu ayrı alanlarda tutulur. Değişiklik yapan kişi ve saat kaydedilir.','8 kanallı patch formu hazırla.','Boş/çelişkili alanları tamamlamadan imzalama.','Sinyal testini yapmadan “OK” işaretleme.','Kanal adının fiziksel porta eşleştiğini nasıl doğrularsın?'),
('Mikrofon ve RF formu','Mikrofon seçimi ve kablosuz sistemi izlenebilir yapmak.','Mikrofon modeli, kapsül, yön, stand, kaynak, RF bant, frekans, anten ve pil bilgisi kaydedilir. Frekans seçimi ülke ve cihaz bandı uygunluğuna göre üretici aracıyla yapılmalıdır.','Mikrofon/RF kanal çizelgesi oluştur.','Frekans koordinasyonu ve yedek kanal kanıtını ekle.','Bölgesel frekans uygunluğunu doğrulamadan yayın yapma.','RF drop-out günlüğünde hangi değişkenler olmalı?'),
('SPL ve akustik saha formu','Ölçüm koşullarını tekrar edilebilir biçimde kaydetmek.','Cihaz marka/model/seri, kalibratör, kalibrasyon öncesi/sonrası, ağırlık, zaman sabiti, LAeq süresi, konum, yükseklik, hava ve arka plan bilgisi kaydedilir. RTA dBFS verisi kalibre SPL ölçümü değildir.','En az beş noktalı ölçüm formu doldur.','Ölçüm ve tahmin sütunlarını ayır.','Cihaz kalibrasyonu eksikse sonucu sınırlı olarak işaretle.','İki ölçüm arasındaki farkı açıklamak için hangi koşulları karşılaştırırsın?'),
('Stüdyo oturumu ve teslim formu','DAW proje ve ses teslimini QC ile tamamlamak.','Sample rate, bit depth, kanal sayısı, dosya adı, süre, LUFS, sample peak, true peak, metadata, versiyon ve dinleme kontrolü teslim formuna yazılır. Ham kayıtlar korunur.','Bir WAV teslim QC formu hazırla.','Dosyayı yeniden aç ve baştan sona dinle.','Teknik değerlerin yanında işitsel QC de zorunludur.','True peak ve sample peak değerlerini ayrı neden kaydedersin?'),
('Arıza ve olay raporu','Arızayı kanıt ve zaman çizelgesiyle belgelemek.','Belirti, ilk gözlem, sistem durumu, yapılan tekil değişiklik, sonuç, geçici çözüm ve kalıcı aksiyon kaydedilir. Güvenlik riski varsa sistem durdurulur ve yetkili sorumluya bildirilir.','Bir “sinyal yok” vakası için olay raporu doldur.','Tahmin ile doğrulanmış nedeni ayır.','Olay kaydına kişisel suçlama değil teknik kanıt yaz.','Geçici çözüm ile kök neden düzeltmesi nasıl ayrılır?'),
('Öz değerlendirme ve eğitmen rubriği','Beceriyi ölçülebilir ve adil ölçütle değerlendirmek.','Rubrik; hazırlık, güvenlik, doğruluk, yöntem, iletişim ve teslim başlıklarını puanlar. Kritik güvenlik ihlali toplam puandan bağımsız başarısızlık sebebidir. Öğrenci kendi ustalık seviyesini tek başına onaylamaz.','100 puanlık rubrik ve kanıt listesi oluştur.','Eğitmen imzası ve tekrar sınav tarihini ekle.','Eksik kanıtı yüksek puanla telafi etme.','Hangi hata kritik güvenlik hatası sayılır?')
]},
{
'file':'07_Saha_Olcumu_SPL_Raporlama_Egitimi.pdf','title':'Saha Ölçümü, SPL ve Raporlama Eğitimi','sub':'Kalibrasyon, metrikler, ölçüm planı ve teknik rapor',
'chapters':[
('Ölçüm amacı ve metrik seçimi','Soruya uygun akustik metriği seçmek.','LAeq belirli süre boyunca A-ağırlıklı eşdeğer sürekli seviyedir. LAFmax hızlı zaman ağırlığında maksimum; LASmax yavaş zaman ağırlığında maksimum; LCpeak C-ağırlıklı tepe basıncını temsil eder. Metrikler birbirinin yerine kullanılamaz.','Aynı senaryo için LAeq, LAFmax ve LCpeak kullanım amacını yaz.','Ölçüm süresi ve zaman/ağırlık ayarını kaydet.','Tek bir maksimum değer ortalama maruziyet değildir.','Konser raporunda neden hem LAeq hem peak bilgisi gerekebilir?'),
('Cihaz, kalibratör ve izlenebilirlik','Ölçüm zincirinin doğruluğunu kontrol etmek.','Ses seviyesi ölçer standardı, sınıfı, mikrofon, kalibratör, kalibrasyon tarihi ve çevresel koşullar belgelenir. Saha öncesi/sonrası akustik kalibrasyon kontrolü yapılır. Uygulama mikrofonu ve RTA, uygun cihaz sınıfı yerine geçmez.','Kalibrasyon öncesi/sonrası kayıt formu hazırla.','Kalibratör seviyesini ve cihaz ayarını üretici prosedürüyle doğrula.','Kalibrasyon sapmasını gizleyerek ölçümü geçerli sayma.','Ölçüm öncesi ve sonrası kontrol farkı neden önemlidir?'),
('A-ağırlık, C-ağırlık ve zaman sabiti','Ağırlıklandırma ve zaman tepkisinin etkisini anlamak.','A ağırlıklandırma işitme hassasiyetine göre frekans ağırlığı uygular; C ağırlıklandırma düşük frekansları daha az bastırır. Z ağırlıklandırma nominal düz frekans cevabıdır. Fast/Slow zaman ağırlıkları farklı zaman tepkileri verir; peak ayrı bir ölçümdür.','Aynı sinyalde A/C/Z ve Fast/Slow farklarını karşılaştır.','Cihaz menüsündeki tam metrik etiketini rapora yaz.','dBA ve dBC farkı tek başına subwoofer seviyesini belirlemez.','A/C farkı büyüdüğünde hangi spektral içerik etkili olabilir?'),
('Ölçüm noktası ve saha planı','Mekânda temsil edici ölçüm ızgarası kurmak.','Ölçüm konumu, mikrofon yüksekliği, sahne/PA uzaklığı, duvar/engel ve izleyici yoğunluğu sonucu etkiler. Ön/orta/arka ve sol/merkez/sağ noktalar başlangıç ızgarasıdır; amaç ve mevzuat farklı nokta isteyebilir.','En az 5 noktalı ölçüm krokisi çiz.','Konumları fotoğraf/koordinatla belgeleyip tekrarla.','Mikrofonu el ile tutup konum/yönü değiştirme.','Tek noktadaki değer neden bütün izleyici alanını temsil etmez?'),
('LAeq ve maruziyet hesabı','Enerji ortalaması ve süreyi doğru yorumlamak.','Değişen seviyelerde eşdeğer seviye enerji tabanlıdır: LAeq,T=10log10[(1/T)∫10^(L_A(t)/10)dt]. dB değerlerinin aritmetik ortalaması değildir. Maruziyet değerlendirmesi geçerli standart, görev süresi ve yerel mevzuat gerektirir.','İki eşit süreli 80 ve 90 dB bölümünün LAeq değerini hesapla.','Süre ağırlığını ve referans standardı yaz.','NIOSH 85 dBA/8 saat/3 dB değişim oranı mesleki referanstır; Türkiye mevzuatı değildir.','Eşit süreli 80 ve 90 dB neden 85 dB LAeq vermez?'),
('Arka plan, çevre ve belirsizlik','Ölçümün etkileyen koşullarını raporlamak.','Arka plan gürültüsü, rüzgâr, yağış, sıcaklık, yansımalar, insan hareketi ve sistem programı sonucu etkiler. Ölçüm belirsizliği cihaz, kalibrasyon, konum ve tekrar edilebilirlik bileşenlerinden oluşur. Dış ortam yayılım tahmini ile saha ölçümü ayrı sunulur.','Ölçüm öncesi/sonrası arka plan kaydı oluştur.','Anormal koşulları ve ölçüm dışı bırakılan veriyi açıkla.','Gürültülü arka planı sessizmiş gibi varsayma.','Rüzgâr koruması ve mikrofon yönü sonucu nasıl etkiler?'),
('Raporlama ve mevzuat sınırı','Teknik raporu şeffaf ve denetlenebilir hazırlamak.','Rapor; amaç, kapsam, yöntem, cihaz, kalibrasyon, ölçüm noktası, süre, metrik, sonuç, belirsizlik, sınırlama, ekler ve imzayı içerir. Mevzuat değerlendirmesi güncel resmî metin ve yetkin uzman gerektirir.','Bir saha raporunun başlıklarını doldur.','Tahmin, ölçüm ve yorum bölümlerini ayır.','Eğitim çıktısını akredite rapor veya yasal uygunluk belgesi gibi sunma.','Bir raporun başka uzman tarafından denetlenebilmesi için hangi ekler gerekir?')
]}
]
def build(m):
 story=[Spacer(1,24*mm),P('STAGEPULSE','Sub'),P(m['title'],'Cover'),P(m['sub'],'Sub'),P('Öğrenci ders kitabı · Sürüm 4.1.8','Sub'),Spacer(1,8*mm),P('<b>Çalışma yöntemi:</b> Konuyu oku, formülü/akışı elle doğrula, uygulamayı gerçek veya kontrollü test ortamında yap, sonucu ve sınırlarını kaydet.','Callx'),P('<b>Önemli:</b> Bu belge üretici kılavuzu, akredite ölçüm, elektrik/rigging yetkisi veya mevzuat uygunluk belgesi değildir. Model/firmware ve saha koşullarını ayrıca doğrula.','Callx'),PageBreak()]
 story += [P('İçindekiler ve öğrenme planı','H1x'),table([['Bölüm','Konu']]+[[str(i+1),c[0]] for i,c in enumerate(m['chapters'])],[18*mm,130*mm]),Spacer(1,7),P('Her bölüm sonunda uygulama kanıtı ve öz değerlendirme üret. Kritik güvenlik hatası varsa görev tamamlanmış sayılmaz.','Bodyx'),PageBreak()]
 for i,c in enumerate(m['chapters'],1):
  story += lesson(i,*c)
  story.append(PageBreak())
 story += [P('Bitirme görevi ve değerlendirme','H1x'),P('Öğrenci, bu kitapta yer alan en az üç uygulamayı gerçek donanımda veya açıkça belirtilmiş kontrollü simülasyonda tamamlar. Her görev için tarih, kullanılan cihaz/yazılım sürümü, bağlantı şeması, ölçüm/ekran görüntüsü, sonuç ve sınırlama notu teslim edilir.'),table([['Değerlendirme alanı','Puan'],['Hazırlık ve plan','15'],['Teknik doğruluk ve yöntem','25'],['Güvenlik ve risk kontrolü','25'],['Uygulama kanıtı ve rapor','20'],['İletişim ve teslim disiplini','15'],['Toplam','100']],[110*mm,38*mm]),P('Başarı ölçütü: en az 80/100 ve sıfır kritik güvenlik hatası. Eğitmen onayı olmadan L5/usta yeterliliği verilmez.','Callx'),P('Kaynak ve doğrulama notu','H2x'),P('Teknik değerler üretici kılavuzları, ilgili IEC/ISO/ITU/EBU belgeleri ve güncel ulusal düzenlemelerle doğrulanmalıdır. Bu kitap genel eğitim materyalidir; standardın tam metnini veya üretici dokümanını ikame etmez.','Bodyx')]
 doc=SimpleDocTemplate(str(OUT/m['file']),pagesize=A4,rightMargin=17*mm,leftMargin=17*mm,topMargin=16*mm,bottomMargin=20*mm,title=m['title']+' - Stagepulse v4.1.8',author='Stagepulse',invariant=1)
 doc.build(story,onFirstPage=footer,onLaterPages=footer)
 print(m['file'],(OUT/m['file']).stat().st_size)
if __name__=='__main__':
 for manual in MANUALS: build(manual)
