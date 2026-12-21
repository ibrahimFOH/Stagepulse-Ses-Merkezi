#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""41 Stagepulse öğrenci PDF'sine özgün, konuya özel vektör teknik görseller ekler."""
from __future__ import annotations
from io import BytesIO
from pathlib import Path
import math
import fitz
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"egitim_paketleri"
PLATE="STAGEPULSE VISUAL PLATE 4.1.9"
OVERLAY="STAGEPULSE VISUAL OVERLAY 4.1.9"
PHOTO_DIR=ROOT/"ui"/"assets"/"pdf_photos"
PHOTO_BY_KIND={
    "learning":"mixer.jpg","acoustics":"mic.jpg","live":"mixer.jpg",
    "studio":"mic.jpg","console":"mixer.jpg","forms":"mixer.jpg",
    "spl":"spl_calibration.jpg","rta":"spl_calibration.jpg",
    "network":"dante.jpg","rf":"iem.jpg","stageplot":"mixer.jpg",
    "maintenance":"mixer.jpg","safety":"spl_calibration.jpg",
    "monitor":"iem.jpg","daw":"mic.jpg","dynamics":"mixer.jpg",
    "fx":"mic.jpg","master":"mixer.jpg","mix":"mixer.jpg",
}
PHOTO_CREDIT={
    "mixer.jpg":("AudioMixer.jpg","Morningfrost · Public Domain"),
    "mic.jpg":("Silver and black studio microphone condenser.jpg","Jonathan Velasquez · CC0 1.0"),
    "spl_calibration.jpg":("Soundlevelmetercalibration.jpg","U.S. Government work · Public Domain"),
    "dante.jpg":("Dante interface.jpg","Morningfrost · CC0 1.0"),
    "iem.jpg":("IEM Rack.jpg","PhilyG · Public Domain"),
}
INK=colors.HexColor("#17191D"); DARK=colors.HexColor("#202733")
GOLD=colors.HexColor("#B99143"); PALE=colors.HexColor("#F5F1E7")
PAPER=colors.HexColor("#FBFAF7"); GREY=colors.HexColor("#59616B")
MUTED=colors.HexColor("#87909A"); LINE=colors.HexColor("#DDE2E8")
BLUE=colors.HexColor("#3B6F91"); TEAL=colors.HexColor("#3C8C86")
RED=colors.HexColor("#B75A4C"); GREEN=colors.HexColor("#56866A"); WHITE=colors.white
REG=next((p for p in [Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),Path("C:/Windows/Fonts/arial.ttf")] if p.exists()),None)
BOLD=next((p for p in [Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),Path("C:/Windows/Fonts/arialbd.ttf")] if p.exists()),None)
if not REG or not BOLD: raise RuntimeError("Türkçe PDF görselleri için DejaVu Sans / Arial bulunamadı.")
pdfmetrics.registerFont(TTFont("SPV",str(REG))); pdfmetrics.registerFont(TTFont("SPVB",str(BOLD)))

PLANS={
"00_Uygulama_Kullanimi_Ogrenci.pdf":("learning","Öğrenme, uygulama ve kanıt döngüsü","Konu → kontrollü uygulama → kanıt → değerlendirme."),
"01_Ses_Muhendisligi_Ogrenci_Ders_Kitabi.pdf":("acoustics","Ses fiziği, mikrofon ve oda akustiği","Dalga, polarite, kaynak yönlülüğü ve oda davranışı ayrı kavramlardır."),
"02_Canli_Ses_Live_Sound_Ogrenci_Dersleri.pdf":("live","Canlı ses sistemi ve sinyal akışı","Kaynak, konsol, DSP, amplifikasyon ve dinleyici alanı uçtan uca doğrulanır."),
"03_Studio_Ses_Muhendisligi_Ogrenci_Dersleri.pdf":("studio","Kayıt, DAW, miks ve teslim zinciri","Kayıt, düzenleme, miks ve teslim kalite kontrolü ayrı aşamalardır."),
"04_Dijital_Ses_Mikseri_Ogrenci_Calisma_Kitabi.pdf":("console","Dijital mikser sinyal yolu ve bus yönlendirmesi","DCA seviye kontrolüdür; bağımsız bir ses yolu değildir."),
"05_Canli_Ses_Mikseri_Hizli_Basvuru.pdf":("console","Canlı mikserde girişten fiziksel çıkışa","Meter, routing, bus, matrix ve fiziksel port ayrı kontrol edilir."),
"06_Ogrenci_Uygulama_Formlari.pdf":("forms","Uygulama görevi ve doğrulanabilir kanıt","Tamamlandı işareti kanıt değildir; ölçüm, dosya veya gözlem gerekir."),
"07_Saha_Olcumu_SPL_Raporlama_Egitimi.pdf":("spl","SPL ölçüm zinciri ve saha noktaları","Cihaz sınıfı, kalibrasyon, konum, zaman ve metrik raporda belirtilir."),
"08_SPL_Alan_RTA_Teknik_Uygulama_Eki.pdf":("rta","Alan geometrisi, spektrum ve RTA sınırları","RTA spektrumu tek başına kalibre edilmiş SPL veya transfer-function ölçümü değildir."),
"09_SPL_dB_3D_Gorsel_Atlasi.pdf":("existing","Mevcut SPL ve dB görsel atlası","Mevcut 2D/3D haritalar ve görsel içerik korunur."),
"10_Midas_M32_Live_Uygulamali_Egitim.pdf":("console","Midas M32 genel sinyal ve sahne akışı","Şema kavramsaldır; gerçek patch ve port planı cihazda doğrulanır."),
"11_Yamaha_CL5_Uygulamali_Egitim.pdf":("console","Yamaha CL genel sinyal ve ağ akışı","Dante clock, abonelikler ve fiziksel çıkış ayrı doğrulanır."),
"12_Allen_Heath_Avantis_Uygulamali_Egitim.pdf":("console","Avantis genel sinyal ve bus akışı","Input, channel, mix bus, matrix ve output birbirine karıştırılmaz."),
"Allen_Heath_Avantis_Serisi.pdf":("console","Avantis serisi: giriş, kanal ve mix bus","Genel sinyal yolu; menü ve firmware davranışı model bazında doğrulanır."),
"Behringer_WING_Serisi.pdf":("console","WING: kaynak, kanal ve çıkış akışı","Port ve kanal eşlemesi sahadaki cihaz yapılandırmasından alınır."),
"Dante_Dijital_Ses_Agi.pdf":("network","Dante ağ topolojisi ve saat senkronu","PTP clock leader, abonelikler ve ağ altyapısı ayrı kontrollerdir."),
"DiGiCo_Quantum_Serisi.pdf":("console","DiGiCo Quantum: I/O ve mix yönlendirmesi","Genel şema kurulu I/O kartlarının yerine geçmez."),
"DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf":("console","DiGiCo SD: input, bus ve output","Gerçek port ve patch planı kullanılan konsolda doğrulanır."),
"Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf":("console","Dijital mikser routing ve bus mimarisi","DCA, mute group, aux, matrix ve physical output farklı görevler üstlenir."),
"Midas_M32_Serisi_M32_M32Live.pdf":("console","Midas M32 ve M32 Live: signal flow","AES50/local I/O, clock ve stagebox portları sistem planıyla doğrulanır."),
"Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf":("acoustics","Ses dalgası, frekans ve dalga boyu","Frekans, periyot ve dalga boyu ses hızıyla ilişkilidir."),
"Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf":("studio","Mikrofon ve kayıt zinciri","Mikrofon, preamp, ADC, DAW ve monitor yolu uçtan uca kontrol edilir."),
"Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf":("daw","DAW proje, edit ve zaman çizelgesi","Sample rate, tempo, medya yolu ve export biçimi proje başında belirlenir."),
"Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf":("dynamics","EQ, gate ve compressor karakteristikleri","Frekans eğrisi ile dinamik transfer eğrisi farklı kontrol mekanizmalarıdır."),
"Modul_5_Zaman_Uzay_Efektleri.pdf":("fx","Reverb, delay ve zaman tabanlı efektler","Pre-delay, decay, feedback ve wet/dry dengesi ayrı parametrelerdir."),
"Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf":("mix","Miks dengesi, stereo alan ve frekans paylaşımı","Seviye, pan, spektrum ve mono uyumu birlikte dinlenir."),
"Modul_7_Mastering_Ve_Yayin_Standartlari.pdf":("master","Mastering, loudness ve teslim kontrolü","Integrated LUFS, sample peak ve true peak aynı ölçüm değildir."),
"Mufredat_Ve_Ders_Plani.pdf":("learning","Müfredat ve yeterlilik kanıtı","Ders hedefi, uygulama, gözlem ve kanıt ölçülebilir çıktılara bağlanır."),
"Pratik_Sinav_Uygulama_Testi.pdf":("forms","Pratik sınav ve rubrik akışı","Puan, gözlenebilir ölçüt ve adayın kanıtıyla desteklenmelidir."),
"RF_Kablosuz_Mikrofon_Ve_IEM.pdf":("rf","RF tarama, koordinasyon ve IEM zinciri","Frekans planı yerel mevzuat, band ve cihaz uyumluluğuyla doğrulanır."),
"SPL_Olcumu_Ve_Cevresel_Gurultu.pdf":("spl","Çevresel gürültü ve SPL rapor zinciri","A/C/Z weighting, Fast/Slow, LAeq ve LCpeak ayrı metriklerdir."),
"Soundcraft_Si_Impact.pdf":("console","Soundcraft Si Impact: input ve output yolu","Bu çizim genel mikser mimarisidir; menü kılavuzu değildir."),
"Stageplot_Teknik_Rider_Input_Patch.pdf":("stageplot","Stageplot, input list ve patch eşlemesi","Sahne planı, kanal listesi ve port numaraları aynı revizyonda tutulur."),
"Yamaha_CL_Serisi_CL1_CL3_CL5.pdf":("console","Yamaha CL: I/O, Dante ve mix bus","Dante aboneliği ve console output patch ayrı doğrulanır."),
"Yamaha_TF_Serisi_TF1_TF3_TF5.pdf":("console","Yamaha TF: kanal, bus ve scene akışı","Scene recall kapsamı ve fiziksel çıkışlar etkinlik öncesi test edilir."),
"Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf":("forms","Yazılı sınav ve puanlama haritası","Soru kapsamı, cevap anahtarı ve puan ölçütleri sınav öncesi sabitlenir."),
"Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf":("live","FOH hazırlık, PA ve show raporu","Rider, patch, soundcheck, PA ve show log tek akışta birleşir."),
"Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf":("maintenance","Kablo testi, bakım ve arıza ayırma","Elektriksel onarım yalnızca yetkili prosedürle yapılır."),
"Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf":("safety","Saha güvenliği ve risk kontrolü","Elektrik, rigging, SPL ve acil durum prosedürü sorumlu kişiyle doğrulanır."),
"Yeni_Konu_Monitor_Muhendisligi.pdf":("monitor","Monitor bus, wedge ve IEM","Pre/post send, fiziksel çıkış ve kulaklık güvenliği ayrı kontrollerdir."),
"Yeni_Konu_Sahne_Yonetimi_Protokol.pdf":("stageplot","Sahne yönetimi ve changeover planı","Cue, sorumlu kişi, patch ve teslim kaydı aynı revizyonda tutulur."),
}

def text(c,s,x,y,size=7,col=INK,bold=False,centered=False):
    c.setFillColor(col);c.setFont("SPVB" if bold else "SPV",size)
    (c.drawCentredString if centered else c.drawString)(x,y,str(s))

def panel(c,x,y,w,h,fill=WHITE):
    c.setFillColor(fill);c.setStrokeColor(LINE);c.setLineWidth(.8);c.roundRect(x,y,w,h,8,fill=1,stroke=1)

def node(c,x,y,w,h,title,sub="",col=GOLD):
    c.setFillColor(PALE);c.setStrokeColor(col);c.setLineWidth(1);c.roundRect(x,y,w,h,6,fill=1,stroke=1)
    text(c,title,x+w/2,y+h*.62,6.8,INK,True,True)
    if sub:text(c,sub,x+w/2,y+h*.28,5.3,GREY,False,True)

def arr(c,x1,y1,x2,y2,col=GOLD):
    c.setStrokeColor(col);c.setFillColor(col);c.setLineWidth(1.2);c.line(x1,y1,x2,y2)
    a=math.atan2(y2-y1,x2-x1);s=4;p=c.beginPath();p.moveTo(x2,y2)
    p.lineTo(x2-s*math.cos(a-.55),y2-s*math.sin(a-.55));p.lineTo(x2-s*math.cos(a+.55),y2-s*math.sin(a+.55));p.close()
    c.drawPath(p,fill=1,stroke=0)

def axes(c,x,y,w,h,xlab="Zaman",ylab="Seviye"):
    c.setStrokeColor(MUTED);c.setLineWidth(.6);c.line(x,y,x+w,y);c.line(x,y,x,y+h)
    for i in range(1,5):
        c.setStrokeColor(LINE);c.line(x+w*i/5,y,x+w*i/5,y+h);c.line(x,y+h*i/5,x+w,y+h*i/5)
    text(c,xlab,x+w/2,y-10,5.5,GREY,False,True);text(c,ylab,x+2,y+h+4,5.5,GREY)

def wave(c,x,y,w,h,cycles=3,col=BLUE):
    axes(c,x,y,w,h)
    p=c.beginPath()
    for i in range(161):
        t=i/160;xx=x+w*t;yy=y+h*(.5+.38*math.sin(t*math.pi*2*cycles))
        (p.moveTo if i==0 else p.lineTo)(xx,yy)
    c.setStrokeColor(col);c.setLineWidth(1.8);c.drawPath(p,fill=0,stroke=1)
    c.setStrokeColor(GOLD);c.line(x,y-4,x+w/cycles,y-4);c.line(x,y-7,x,y-1);c.line(x+w/cycles,y-7,x+w/cycles,y-1)
    text(c,"λ",x+w/cycles/2,y-14,6.5,GOLD,True,True)

def polar(c,cx,cy,r,pat,col):
    c.setStrokeColor(LINE);c.setLineWidth(.45)
    for q in (.25,.5,.75,1):c.circle(cx,cy,r*q,fill=0,stroke=1)
    c.line(cx-r,cy,cx+r,cy);c.line(cx,cy-r,cx,cy+r)
    p=c.beginPath()
    for i in range(121):
        a=2*math.pi*i/120
        v=max(0,.5*(1+math.cos(a))) if pat=="cardioid" else abs(math.cos(a)) if pat=="figure8" else 1
        xx=cx+r*v*math.cos(a);yy=cy+r*v*math.sin(a)
        (p.moveTo if i==0 else p.lineTo)(xx,yy)
    c.setStrokeColor(col);c.setLineWidth(1.8);c.drawPath(p,fill=0,stroke=1)

def room(c,x,y,w,h):
    c.setStrokeColor(INK);c.setLineWidth(1.2);c.rect(x,y,w,h,fill=0,stroke=1)
    sx=x+w*.18;sy=y+h*.55;lx=x+w*.76;ly=y+h*.4
    c.setFillColor(RED);c.circle(sx,sy,5,fill=1,stroke=0);c.setFillColor(BLUE);c.circle(lx,ly,5,fill=1,stroke=0)
    arr(c,sx+7,sy,lx-8,ly,RED)
    c.setStrokeColor(TEAL);c.setDash(3,2);c.line(sx,sy,x+w*.52,y+h);c.line(x+w*.52,y+h,lx,ly);c.line(sx,sy,x+w*.5,y);c.line(x+w*.5,y,lx,ly);c.setDash()
    text(c,"Kaynak",sx-10,sy-15,5.4,RED,True);text(c,"Dinleyici",lx-15,ly-15,5.4,BLUE,True)

def spectrum(c,x,y,w,h):
    axes(c,x,y,w,h,"Frekans","Göreli seviye")
    vals=[.18,.28,.48,.67,.56,.34,.46,.75,.61,.38,.23,.16]
    gap=w/(len(vals)*1.5)
    for i,v in enumerate(vals):
        c.setFillColor([BLUE,TEAL,GOLD,RED][i%4]);c.roundRect(x+gap*(i*1.5)+3,y,gap*.72,h*v,2,fill=1,stroke=0)

def eqcurve(c,x,y,w,h):
    axes(c,x,y,w,h,"Frekans (log)","dB");c.setStrokeColor(GREY);c.setDash(2,2);c.line(x,y+h*.5,x+w,y+h*.5);c.setDash()
    p=c.beginPath()
    for i in range(161):
        t=i/160;v=.5+.30*math.exp(-((t-.18)/.10)**2)-.26*math.exp(-((t-.56)/.14)**2)+.18*math.exp(-((t-.82)/.09)**2)
        (p.moveTo if i==0 else p.lineTo)(x+w*t,y+h*v)
    c.setStrokeColor(BLUE);c.setLineWidth(1.8);c.drawPath(p,fill=0,stroke=1)

def compressor(c,x,y,w,h):
    axes(c,x,y,w,h,"Giriş","Çıkış");c.setStrokeColor(MUTED);c.setDash(2,2);c.line(x,y,x+w,y+h);c.setDash()
    c.setStrokeColor(RED);c.setLineWidth(2);p=c.beginPath();p.moveTo(x,y);p.lineTo(x+w*.4,y+h*.4);p.lineTo(x+w,y+h*.7);c.drawPath(p,fill=0,stroke=1)
    c.setStrokeColor(GOLD);c.line(x+w*.4,y,x+w*.4,y+h);text(c,"Threshold",x+w*.4+3,y+4,5,GOLD,True)

def draw_console(c,x,y,w,h):
    panel(c,x,y,w,h,DARK);n=9;gap=5;cw=(w-24-gap*(n-1))/n
    for i in range(n):
        xx=x+12+i*(cw+gap);c.setFillColor(colors.HexColor("#364150"));c.roundRect(xx,y+14,cw,h-28,3,fill=1,stroke=0)
        for j in range(3):
            c.setFillColor([TEAL,BLUE,GOLD][(i+j)%3]);c.circle(xx+cw/2,y+h-27-j*11,2,fill=1,stroke=0)
        c.setStrokeColor(GREY);c.line(xx+cw/2,y+23,xx+cw/2,y+h-70);c.setFillColor(WHITE);c.roundRect(xx+cw*.34,y+30+(i%4)*6,max(4,cw*.32),7,2,fill=1,stroke=0)
        text(c,f"CH {i+1}",xx+cw/2,y+4,4.8,WHITE,True,True)
    text(c,"GENEL DİJİTAL MİKSER KONTROL YÜZEYİ",x+9,y+h-12,5.7,WHITE,True)

def draw_network(c,x,y,w,h):
    cx=x+w*.5;cy=y+h*.5
    node(c,cx-42,cy-19,84,38,"SWITCH","PTP / VLAN",BLUE)
    c.setStrokeColor(GOLD);c.setDash(2,2);c.circle(cx,cy,52,fill=0,stroke=1);c.setDash()
    text(c,"PTP CLOCK LEADER",cx,cy+59,5.4,GOLD,True,True)
    pts=[(x+w*.16,y+h*.78,"TX 1"),(x+w*.16,y+h*.22,"TX 2"),(x+w*.84,y+h*.78,"RX 1"),(x+w*.84,y+h*.22,"RX 2")]
    for px,py,t in pts:
        c.setStrokeColor(TEAL);c.line(cx,cy,px,py);node(c,px-24,py-14,48,28,t,"Audio",TEAL)

def stage(c,x,y,w,h):
    c.setStrokeColor(INK);c.roundRect(x+5,y+5,w-10,h-10,7,fill=0,stroke=1)
    c.setFillColor(DARK);c.roundRect(x+w*.22,y+h*.74,w*.56,h*.14,4,fill=1,stroke=0);text(c,"SAHNE",x+w*.5,y+h*.79,6,WHITE,True,True)
    for px,py,t in [(x+w*.22,y+h*.5,"GTR"),(x+w*.78,y+h*.5,"KEY"),(x+w*.5,y+h*.48,"DRUM"),(x+w*.24,y+h*.23,"VOX"),(x+w*.76,y+h*.23,"VOX")]:
        node(c,px-18,py-9,36,18,t,"",TEAL)
    c.setFillColor(RED);c.circle(x+w*.37,y+h*.35,4,fill=1,stroke=0);c.circle(x+w*.63,y+h*.35,4,fill=1,stroke=0)

def signalflow(c,x,y,w,h):
    labels=[("Kaynak","Mic / DI"),("Stagebox","I/O"),("Konsol","FOH / MON"),("DSP","EQ / Delay"),("PA","Top / Sub")]
    gap=6;nw=(w-gap*4)/5;yy=y+h*.59-18
    for i,(a,b) in enumerate(labels):
        xx=x+i*(nw+gap);node(c,xx,yy,nw,36,a,b,[GOLD,BLUE,TEAL,RED,GREEN][i])
        if i<4:arr(c,xx+nw+1,yy+18,xx+nw+gap-1,yy+18)
    node(c,x+w*.35,y+10,w*.28,30,"MONITOR BUS","Pre / post",TEAL);arr(c,x+w*.5,yy-1,x+w*.5,y+41,TEAL)

def daw(c,x,y,w,h):
    """Etiketli DAW zaman çizelgesi; renkli blokların her biri okunabilir bölge adı taşır."""
    left=x+35;ww=w-42
    track_bottom=y+16;track_top=y+h-19
    track_height=track_top-track_bottom;rh=track_height/5
    lane_names=["VOX","GTR","BASS","DRUM","FX"]
    regions=[
        ["V1","CH","DBL","OUT"],
        ["DI","RHY","LD","FX"],
        ["DI","AMP","SUB","FX"],
        ["KICK","SN","OH","RM"],
        ["REV","DLY","FX","BUS"],
    ]
    c.setFillColor(GREY)
    for j in range(4):
        ruler_x=left+ww*(j+.5)/4
        text(c,str(j+1),ruler_x,y+h-9,5.2,GREY,True,True)
        c.setStrokeColor(LINE);c.setDash(1.5,2);c.line(left+ww*j/4,track_bottom,left+ww*j/4,track_top);c.setDash()
    for i,lane in enumerate(lane_names):
        yy=track_bottom+i*rh
        c.setFillColor(PALE if i%2==0 else WHITE);c.rect(left,yy,ww,rh-2,fill=1,stroke=0)
        text(c,lane,x+3,yy+rh*.38,5.5,GREY,True)
        for j,label in enumerate(regions[i]):
            bx=left+ww*(j+.08*(i%2))/4;bw=ww*.18;bh=max(9,rh-9)
            c.setFillColor([BLUE,TEAL,GOLD,RED][i%4])
            c.roundRect(bx,yy+4,bw,bh,2,fill=1,stroke=0)
            text(c,label,bx+bw/2,yy+rh*.42,4.9,WHITE,True,True)
    playhead_x=left+ww*.61
    c.setStrokeColor(RED);c.setLineWidth(1.1);c.line(playhead_x,track_bottom-2,playhead_x,track_top+3)
    text(c,"PLAYHEAD",playhead_x,y+3,4.8,RED,True,True)
    text(c,"BAR / ZAMAN",left+ww/2,y+h-2,5.2,INK,True,True)

def forms(c,x,y,w,h):
    labels=[("Hedef","Görev"),("Uygula","Prosedür"),("Kanıt","Dosya/ölçüm"),("Değerlendir","Rubrik")]
    gap=8;nw=(w-gap*3)/4
    fx=x+4;fy=y+12;fw=w-8;rowh=max(16,min(22,h*.13))
    header_top=fy+rowh*4
    # Akış kutuları tablo başlığından en az 10 pt uzakta ve panel sınırları içinde tutulur.
    yy=max(y+h*.72-18,header_top+10)
    if yy+36>y+h-5:
        raise ValueError(f"Form görseli için dikey alan yetersiz: h={h}, node_top={yy+36}, panel_top={y+h}")
    for i,(a,b) in enumerate(labels):
        xx=x+i*(nw+gap);node(c,xx,yy,nw,36,a,b,[GOLD,BLUE,TEAL,GREEN][i])
        if i<3:arr(c,xx+nw+1,yy+18,xx+nw+gap-1,yy+18)
    heads=["Tarih","Cihaz/görev","Beklenen","Gerçek","Kanıt"]
    cw=fw/5
    for i,t in enumerate(heads):
        xx=fx+i*cw;c.setFillColor(DARK);c.rect(xx,fy+rowh*3,cw-1,rowh,fill=1,stroke=0);text(c,t,xx+cw/2,fy+rowh*3+rowh/2-2,5,WHITE,True,True)
        for r in range(3):c.setFillColor(PAPER);c.setStrokeColor(LINE);c.rect(xx,fy+r*rowh,cw-1,rowh-1,fill=1,stroke=1)


def evidence_panel(c,x,y,w,h):
    """Form kitaplarında tekrar eden akış/tabloyu üst üste bindirmek yerine kanıt türlerini özetler."""
    labels=[("GÖREV","Hedef"),("ÖLÇÜM","SPL / RTA"),("DOSYA","Show / PDF"),("GÖZLEM","Eğitmen")]
    gap=5;card_w=(w-gap*3)/4;card_y=y+h-43
    for i,(title,sub) in enumerate(labels):
        xx=x+i*(card_w+gap)
        node(c,xx,card_y,card_w,34,title,sub,[GOLD,BLUE,TEAL,GREEN][i])
        if i<3:arr(c,xx+card_w+1,card_y+17,xx+card_w+gap-1,card_y+17)
    rows=[
        "Tarih, cihaz ve konum kaydı",
        "Beklenen / gerçekleşen sonuç",
        "Dosya, ölçüm veya eğitmen gözlemi",
    ]
    for i,label in enumerate(rows):
        yy=y+55-i*19
        c.setFillColor(GOLD);c.circle(x+8,yy+2,2.4,fill=1,stroke=0)
        text(c,label,x+16,yy,5.8,INK,False)


def risk_matrix(c,x,y,w,h):
    """Renkleri etiketsiz kareler olarak bırakmayan, 3x3 saha risk matrisi."""
    gx=x+28;gy=y+24;cell=min(28,(w-90)/3,(h-48)/3);gap=2
    colors_grid=[
        [GREEN,GOLD,RED],
        [GREEN,GOLD,RED],
        [GOLD,RED,RED],
    ]
    labels=[
        ["DÜŞÜK","ORTA","YÜKSEK"],
        ["DÜŞÜK","ORTA","YÜKSEK"],
        ["ORTA","YÜKSEK","YÜKSEK"],
    ]
    for row in range(3):
        for col in range(3):
            xx=gx+col*(cell+gap);yy=gy+row*(cell+gap)
            c.setFillColor(colors_grid[row][col]);c.roundRect(xx,yy,cell,cell,2,fill=1,stroke=0)
            text(c,labels[row][col],xx+cell/2,yy+cell/2-2,4.6,WHITE,True,True)
    text(c,"OLASILIK →",gx+1.5*(cell+gap),y+5,5.4,GREY,True,True)
    text(c,"ETKİ ↑",x+2,y+h*.5,5.4,GREY,True)
    legend_x=gx+3*(cell+gap)+7
    for i,(color,label) in enumerate([(GREEN,"Kabul"),(GOLD,"Kontrol"),(RED,"Durdur")]):
        yy=y+h-28-i*27
        c.setFillColor(color);c.roundRect(legend_x,yy,10,10,2,fill=1,stroke=0)
        text(c,label,legend_x+14,yy+2,5.4,INK,True)

def draw(c,kind,x,y,w,h):
    if h<100:return
    if kind=="wave":
        wave(c,x+12,y+22,w-24,h-42,3)
    elif kind=="phase":
        axes(c,x+12,y+22,w-24,h-42)
        for ph,col in [(0,BLUE),(math.pi,RED)]:
            p=c.beginPath()
            for i in range(141):
                t=i/140;xx=x+12+(w-24)*t;yy=y+22+(h-42)*(.5+.34*math.sin(4*math.pi*t+ph))
                (p.moveTo if i==0 else p.lineTo)(xx,yy)
            c.setStrokeColor(col);c.setLineWidth(1.6);c.drawPath(p,fill=0,stroke=1)
        text(c,"Normal polarite",x+16,y+h-12,5.7,BLUE,True);text(c,"Ters polarite / 180°",x+115,y+h-12,5.7,RED,True)
    elif kind=="polar":
        for i,(p,t,col) in enumerate([("cardioid","Kardioid",BLUE),("figure8","Figure-8",TEAL),("omni","Omni",GOLD)]):
            cx=x+w*(i+.5)/3;cy=y+h*.58;r=min(w/9,h*.30);polar(c,cx,cy,r,p,col);text(c,t,cx,y+13,6,INK,True,True)
    elif kind=="acoustics":room(c,x+12,y+18,w-24,h-36)
    elif kind in ("spl","rta"):
        room(c,x+6,y+18,w*.5-14,h-36);spectrum(c,x+w*.57,y+22,w*.36,h-42)
    elif kind=="network":draw_network(c,x+8,y+12,w-16,h-24)
    elif kind=="rf":
        node(c,x+8,y+h*.55-18,72,36,"TX","Verici",BLUE);node(c,x+w-80,y+h*.55-18,72,36,"RX","Alıcı",TEAL);arr(c,x+84,y+h*.55,x+w-84,y+h*.55,BLUE)
        spectrum(c,x+18,y+18,w-36,h*.35)
    elif kind=="stageplot":stage(c,x+8,y+10,w-16,h-20)
    elif kind=="console":draw_console(c,x+6,y+8,w-12,h-16)
    elif kind in ("live","monitor"):signalflow(c,x+8,y+8,w-16,h-16)
    elif kind in ("studio","daw"):daw(c,x+8,y+8,w-16,h-16)
    elif kind=="dynamics":
        gap=12;pw=(w-3*gap)/2;eqcurve(c,x+gap,y+22,pw,h-44);compressor(c,x+2*gap+pw,y+22,pw,h-44)
    elif kind=="fx":
        axes(c,x+10,y+22,w*.42,h-44)
        p=c.beginPath()
        for i in range(101):
            t=i/100;xx=x+10+w*.42*t;yy=y+22+(h-44)*(.1+.76*math.exp(-t*4)*abs(math.sin(t*45)))
            (p.moveTo if i==0 else p.lineTo)(xx,yy)
        c.setStrokeColor(TEAL);c.setLineWidth(1.8);c.drawPath(p,fill=0,stroke=1);spectrum(c,x+w*.52,y+22,w*.40,h-44)
    elif kind=="master":
        axes(c,x+14,y+22,w*.5,h-44,"Zaman","Seviye")
        for i in range(10):
            c.setFillColor(GREEN if i<6 else GOLD if i<8 else RED);c.rect(x+w*.68,y+22+i*(h-44)/10,24,(h-44)/10-1,fill=1,stroke=0)
        text(c,"LUFS / peak",x+w*.78,y+h*.55,6,INK,True)
    elif kind=="mix":
        spectrum(c,x+8,y+22,w*.55,h-44);cx=x+w*.80;cy=y+h*.52;r=min(w*.15,h*.31)
        c.setStrokeColor(LINE);c.circle(cx,cy,r,fill=0,stroke=1);c.line(cx-r,cy,cx+r,cy)
        for dx,dy,t,col in [(-r*.5,r*.3,"L",BLUE),(r*.5,r*.3,"R",TEAL),(0,-r*.5,"C",GOLD)]:
            c.setFillColor(col);c.circle(cx+dx,cy+dy,5,fill=1,stroke=0);text(c,t,cx+dx,cy+dy-2,5,WHITE,True,True)
    elif kind=="maintenance":
        draw_console(c,x+8,y+8,w*.56,h-16);node(c,x+w*.66,y+h*.42,w*.28,42,"KABLO TESTİ","Pin / süreklilik",TEAL)
    elif kind=="safety":
        risk_matrix(c,x,y,w,h)
    elif kind in ("forms","learning"):
        forms(c,x+5,y+5,w-10,h-10)
    else:wave(c,x+10,y+20,w-20,h-40,3)

def plate(data):
    kind,title,note=data;buf=BytesIO();c=canvas.Canvas(buf,pagesize=A4,invariant=1,pageCompression=1);W,H=A4
    c.setFillColor(PAPER);c.rect(0,0,W,H,fill=1,stroke=0);c.setFillColor(DARK);c.rect(0,H-68,W,68,fill=1,stroke=0);c.setFillColor(GOLD);c.rect(0,H-68,7,68,fill=1,stroke=0)
    text(c,"STAGEPULSE  •  SES MÜHENDİSLİĞİ AKADEMİSİ",34,H-24,7.8,GOLD,True);text(c,"GÖRSEL TEKNİK ATLAS / VISUAL TECHNICAL PLATE",34,H-44,7.3,WHITE,True)
    c.setFillColor(INK);c.setFont("SPVB",15);c.drawString(34,H-98,title);text(c,note[:125],34,H-115,7,GREY)
    # Fotoğraf paneli gerçek ekipman örneğini gösterir; model/marka eşdeğerliği iddia etmez.
    panel(c,30,390,160,290);panel(c,200,390,W-230,290)
    photo_name=PHOTO_BY_KIND.get(kind)
    if not photo_name or not (PHOTO_DIR/photo_name).is_file():
        raise FileNotFoundError(f"PDF görsel fotoğrafı eksik: {kind} -> {photo_name}")
    photo_path=PHOTO_DIR/photo_name
    c.drawImage(ImageReader(str(photo_path)),42,438,width=136,height=195,
                preserveAspectRatio=True,anchor="c",mask="auto")
    photo_title,photo_credit=PHOTO_CREDIT[photo_name]
    text(c,"GERÇEK EKİPMAN FOTOĞRAFI",42,423,6.1,GOLD,True)
    text(c,photo_title[:34],42,411,5.6,GREY)
    text(c,("Wikimedia Commons · "+photo_credit)[:48],42,401,5.0,GREY)
    text(c,"SİSTEM / KAVRAM ŞEMASI",216,660,7.2,GOLD,True);draw(c,kind,210,405,W-250,225)
    panel(c,30,132,(W-74)/2,238);panel(c,(W+14)/2,132,(W-74)/2,238)
    left_heading="KANIT TÜRLERİ / KAYIT DİSİPLİNİ" if kind in ("forms","learning") else "RİSK MATRİSİ / TEKNİK GRAFİK" if kind=="safety" else "TEKNİK GRAFİK / KARAKTERİSTİK"
    text(c,left_heading,44,351,6.5,GOLD,True)
    text(c,"SAHADA KONTROL / DOĞRULAMA",(W+28)/2,351,6.6,GOLD,True)
    x=44;y=158;w=(W-98)/2;h=166
    if kind=="polar":
        for i,(p,t,col) in enumerate([("cardioid","CARDIOID",BLUE),("figure8","FIGURE-8",TEAL)]):
            cx=x+w*(i+.5)/2;polar(c,cx,y+75,42,p,col);text(c,t,cx,y+9,5.8,GREY,True,True)
    elif kind in ("wave","phase","acoustics"):wave(c,x+10,y+22,w-20,h-44,3)
    elif kind in ("spl","rta","rf","master","mix"):spectrum(c,x+10,y+22,w-20,h-44)
    elif kind=="dynamics":eqcurve(c,x+10,y+22,w-20,h-44)
    elif kind=="fx":compressor(c,x+10,y+22,w-20,h-44)
    elif kind=="network":draw_network(c,x+6,y+15,w-12,h-30)
    elif kind in ("console","live","monitor"):signalflow(c,x+6,y+15,w-12,h-30)
    elif kind in ("studio","daw"):daw(c,x+6,y+15,w-12,h-30)
    elif kind=="stageplot":stage(c,x+6,y+12,w-12,h-24)
    elif kind=="maintenance":node(c,x+30,y+55,w-60,48,"KABLO / PIN TESTİ","Görsel şema",TEAL)
    elif kind=="safety":
        risk_matrix(c,x+5,y+8,w-10,h-30)
    elif kind in ("forms","learning"):
        evidence_panel(c,x+5,y+8,w-10,h-30)
    else:wave(c,x+10,y+22,w-20,h-44,3)
    rx=(W+28)/2+12;rw=(W-74)/2-24
    for i,(num,t) in enumerate([("01","Kaynağı ve cihazı doğrula"),("02","Birim / port / ayarı doğrula"),("03","Sonucu ölç veya dinle"),("04","Kanıtı kaydet ve sınırı yaz")]):
        yy=310-i*43;c.setFillColor(PALE if i%2==0 else WHITE);c.setStrokeColor(LINE);c.roundRect(rx,yy,rw,32,5,fill=1,stroke=1);c.setFillColor(GOLD);c.circle(rx+15,yy+16,9,fill=1,stroke=0);text(c,num,rx+15,yy+14,5.4,WHITE,True,True);text(c,t,rx+31,yy+13,5.8,INK,True)
    c.setStrokeColor(GOLD);c.line(32,66,W-32,66);text(c,"STAGEPULSE • TEKNİK ŞEMA + LİSANSLI EKİPMAN FOTOĞRAFI",34,50,6.0,GREY);text(c,"Fotoğraf temsili örnektir; marka/model doğrulaması ve saha ölçümü yerine geçmez.",34,38,5.6,GREY);c.setFillColor(GOLD);c.setFont("SPVB",6.4);c.drawRightString(W-34,50,PLATE);c.save();return buf.getvalue()

def page_kind(page_text,default):
    h=" ".join(page_text.splitlines()[:7]).casefold()
    rules=[
      (("dalga","frekans","periyot"),"wave"),(("faz","polarite","phase"),"phase"),
      (("rf ","iem","anten","kablosuz"),"rf"),(("spl","laeq","lcpeak","kalibrasyon","dba"),"spl"),
      (("nyquist","fft","rta","oktav bandı"),"rta"),(("mikrofon","polar pattern","kardioid"),"polar"),
      (("dante","aes50","ptp","network"),"network"),(("stageplot","input list","teknik rider","changeover"),"stageplot"),
      (("compressor","kompresör","threshold","ratio","gate","ekolayzer","eq"),"dynamics"),
      (("reverb","yankı","delay","pre-delay","feedback"),"fx"),(("mastering","lufs","true peak","integrated"),"master"),
      (("risk","güvenlik","elektrik","işitme","rigging"),"safety"),(("arıza","kablo testi","pinout","bakım","süreklilik"),"maintenance"),
      (("monitor","monitör","wedge","pre-fader","pre/post"),"monitor"),(("daw","track","timeline","zaman çizelgesi","edit"),"daw"),
      (("stüdyo","kayıt","preamp","adc"),"studio"),(("foh","live sound","canlı ses","soundcheck","pa sistemi"),"live"),
      (("mix","miks","pan","stereo","maskeleme"),"mix"),(("bus","matrix","routing","dca","scene","kanal","mikser","konsol"),"console"),
      (("kanıt","rubrik","uygulama görevi","değerlendirme","günlüğü"),"forms"),(("müfredat","öğrenme hedefi","ders planı"),"learning")]
    for keys,k in rules:
        if any(z in h for z in keys):return k
    return default

def overlay(kind,title,top,bottom):
    b=BytesIO();c=canvas.Canvas(b,pagesize=A4,invariant=1,pageCompression=1);x=36;w=A4[0]-72;h=top-bottom
    if h<165:c.save();return None
    panel(c,x,bottom,w,h,PAPER);c.setFillColor(GOLD);c.rect(x+9,top-21,34,2,fill=1,stroke=0);text(c,"GÖRSEL TEKNİK NOT • "+title[:66],x+12,top-15,6.4,GOLD,True)
    draw(c,kind,x+14,bottom+16,w-28,h-43);text(c,OVERLAY,x+12,bottom+5,4.4,MUTED);c.save();return b.getvalue()

def main():
    """Her ana PDF'ye tek bir A4 görsel sayfası ekle; ders metnine görsel bindirme."""
    missing=sorted(set(PLANS)-{p.name for p in OUT.glob("*.pdf")})
    if missing:raise FileNotFoundError("Görsel planı eksik PDF: "+", ".join(missing))

    # 28 tamamlayıcı kitap kendi tek sayfalık fotoğraflı görsel referansını
    # add_supplemental_visual_pages.py ile alır. Burada ikinci bir görsel eklenmez.
    supplemental_files={
        "Allen_Heath_Avantis_Serisi.pdf","Behringer_WING_Serisi.pdf","Dante_Dijital_Ses_Agi.pdf",
        "DiGiCo_Quantum_Serisi.pdf","DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf",
        "Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf","Midas_M32_Serisi_M32_M32Live.pdf",
        "Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf","Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf",
        "Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf","Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf",
        "Modul_5_Zaman_Uzay_Efektleri.pdf","Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf",
        "Modul_7_Mastering_Ve_Yayin_Standartlari.pdf","Mufredat_Ve_Ders_Plani.pdf",
        "Pratik_Sinav_Uygulama_Testi.pdf","RF_Kablosuz_Mikrofon_Ve_IEM.pdf",
        "SPL_Olcumu_Ve_Cevresel_Gurultu.pdf","Soundcraft_Si_Impact.pdf",
        "Stageplot_Teknik_Rider_Input_Patch.pdf","Yamaha_CL_Serisi_CL1_CL3_CL5.pdf",
        "Yamaha_TF_Serisi_TF1_TF3_TF5.pdf","Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf",
        "Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf","Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf",
        "Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf","Yeni_Konu_Monitor_Muhendisligi.pdf",
        "Yeni_Konu_Sahne_Yonetimi_Protokol.pdf",
    }
    # Görsel, eşleşen ilk ana ders bölümünün hemen arkasına konur (1-based).
    insert_after_page={
        "00_Uygulama_Kullanimi_Ogrenci.pdf":2,
        "01_Ses_Muhendisligi_Ogrenci_Ders_Kitabi.pdf":3,
        "02_Canli_Ses_Live_Sound_Ogrenci_Dersleri.pdf":3,
        "03_Studio_Ses_Muhendisligi_Ogrenci_Dersleri.pdf":3,
        "04_Dijital_Ses_Mikseri_Ogrenci_Calisma_Kitabi.pdf":3,
        "05_Canli_Ses_Mikseri_Hizli_Basvuru.pdf":3,
        "06_Ogrenci_Uygulama_Formlari.pdf":3,
        "07_Saha_Olcumu_SPL_Raporlama_Egitimi.pdf":3,
        "08_SPL_Alan_RTA_Teknik_Uygulama_Eki.pdf":8,
        "10_Midas_M32_Live_Uygulamali_Egitim.pdf":4,
        "11_Yamaha_CL5_Uygulamali_Egitim.pdf":4,
        "12_Allen_Heath_Avantis_Uygulamali_Egitim.pdf":4,
    }

    stats={"core_pdfs":0,"inserted_one_page_visuals":0,"replaced_old_visuals":0,
           "supplemental_skipped":0,"existing_atlas":0}
    for name,data in PLANS.items():
        if name in supplemental_files:
            stats["supplemental_skipped"]+=1
            continue
        path=OUT/name
        doc=fitz.open(path)
        if data[0]=="existing":
            if sum(len(p.get_images(full=True)) for p in doc)<6:
                doc.close()
                raise RuntimeError("09 SPL görsel atlasındaki raster görseller eksik.")
            stats["existing_atlas"]+=1
            doc.close()
            continue

        old_indices=[]
        overlay_pages=[]
        for i,page in enumerate(doc):
            tx=page.get_text("text")
            if PLATE in tx:
                old_indices.append(i)
            if OVERLAY in tx:
                overlay_pages.append(i)
        if overlay_pages:
            doc.close()
            raise RuntimeError(
                f"{name}: eski sayfa üstü görsel bindirmesi tespit edildi. "
                "Önce ana üretici betiğiyle temiz PDF yeniden üretilmeli."
            )
        for i in reversed(old_indices):
            doc.delete_page(i)

        after=insert_after_page.get(name)
        if after is None or after<1 or after>doc.page_count:
            doc.close()
            raise RuntimeError(f"{name}: hedef ders sayfası bulunamadı (page={after}).")
        visual_doc=fitz.open(stream=plate(data),filetype="pdf")
        doc.insert_pdf(visual_doc,start_at=after)
        visual_doc.close()
        if PLATE not in doc[after].get_text("text") or not doc[after].get_images(full=True):
            doc.close()
            raise RuntimeError(f"{name}: görsel sayfası fotoğrafı/işaretçisi doğrulanamadı.")
        tmp=path.with_name(path.stem+".visual_single.tmp.pdf")
        doc.save(tmp,garbage=4,deflate=True,no_new_id=True,preserve_metadata=True)
        doc.close()
        tmp.replace(path)
        stats["core_pdfs"]+=1
        stats["inserted_one_page_visuals"]+=1
        stats["replaced_old_visuals"]+=len(old_indices)

    expected_core=len(PLANS)-len(supplemental_files)-1
    if stats["core_pdfs"]!=expected_core:
        raise RuntimeError(f"Ana PDF sayısı uyuşmuyor: {stats['core_pdfs']} / {expected_core}")
    print("SINGLE_PAGE_VISUALS_OK",stats)
    return 0

if __name__=="__main__":
    raise SystemExit(main())
