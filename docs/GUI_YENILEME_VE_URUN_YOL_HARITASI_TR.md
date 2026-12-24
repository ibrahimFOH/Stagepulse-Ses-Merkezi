# Stagepulse Ses Merkezi — GUI Yenileme ve Ürün Yol Haritası

Durum: Sürekli geliştirilen ürün yol haritası  
Başlangıç kaynak sürümü: 4.1.8  
Kapsam: Windows, Android ve ortak arayüz bileşenleri

## Ürün yaklaşımı

Stagepulse Ses Merkezi tamamlanmış/sabit bir yazılım olarak değil, sürüm sürüm gelişen bir ses mühendisliği çalışma platformu olarak ele alınır. Her geliştirme; teknik doğruluk, anlaşılır iş akışı, düşük donanım performansı, erişilebilirlik, güvenlik ve gerçek cihaz doğrulaması ölçütleriyle değerlendirilir.

Arayüzde yalnızca görsel benzerlik amacıyla işlevi olmayan düğme, meter, bus, bağlantı durumu veya donanım kontrolü gösterilmez. Bir kontrol eklenmeden önce arka uçta gerçek davranışı ve test senaryosu tanımlanmalıdır.

## 1. Ortak GUI tasarım sistemi

- Stagepulse siyah / koyu antrasit / altın vurgulu marka dili korunur; altın renk yalnızca aktif durum, ana eylem ve önemli değerlerde kullanılır.
- Ana metinler ve kontrol etiketleri okunabilir ölçüde tutulur. 9 px gibi küçük etiketler zorunlu olmadıkça kullanılmaz.
- Ekranlar ortak tipografi, boşluk, kenarlık, odak, hata, uyarı, disabled ve aktif durum kurallarını paylaşır.
- Masaüstünde yoğun veri görünümü; Android'de dokunmaya uygun, dikey ve uyarlanabilir düzen kullanılır.
- Klavye odağı, görünür focus durumu, erişilebilir isimler, yeterli kontrast ve yüksek DPI/ölçeklendirme test edilir.
- Büyük tablolar, grafikleri ve ekipman listeleri tek bir uzun kart yığınına dönüştürülmez; göreve göre çalışma alanı, araç çubuğu, yan panel, tablo veya grafik kullanılır.
- Windows ve Android ortak işlevlerde aynı görsel tasarım kurallarını izler; platforma özgü etkileşimler kopyalanarak zorlanmaz.

## 2. Sanal Mikser Laboratuvarı

### Mevcut gerçek kapsam

Mevcut simülasyon dört kanal ve tarayıcı Web Audio işleme zincirine sahiptir. Uygulanan işlevler: kaynak/test sinyali, preamp gain, HPF, low/mid/high EQ, compressor threshold/ratio, channel fader, mute, solo ve RMS seviye göstergesi.

Bu ekran gerçek bir fiziksel konsol, gerçek giriş/çıkış aygıtı, çoklu bus/aux motoru veya mikser uzaktan kontrolü değildir. Eğitim/simülasyon kapsamı arayüzde açıkça belirtilir.

### GUI yenileme

- Genel kart görünümü yerine numaralı, dikey kanal şeritleri.
- Kanal başlığı ve kaynak yükleme alanı.
- Preamp, filter/EQ ve dynamics bölümleri.
- Dikey kanal fader'ı ve dikey RMS meter.
- Mute/Solo durumlarının görünür ve erişilebilir olması.
- Ayrı master çıkış kontrolü.
- Sinyal akışının INPUT → PREAMP → FILTER/EQ → DYNAMICS → FADER → MASTER biçiminde gösterilmesi.
- Dar ekranlarda yatay kaydırma ve dokunmaya uygun kontrol alanları.

### Sonraki işlev aşamaları

- Kanal adlandırma ve kanal şablonları.
- Gerçek peak/RMS göstergeleri ve overload/clipping uyarısı.
- Kanal başına input gain staging alıştırmaları.
- EQ eğrisinin gerçek aktif filtre parametrelerinden çizilmesi.
- Compressor gain reduction göstergesi; ancak ölçüm motoru eklendikten sonra.
- Aux/FX send, bus ve subgroup simülasyonu; yalnızca DSP yönlendirme ve testleri tamamlandıktan sonra.
- Proje kaydetme, geri yükleme ve öğretmen tarafından hazırlanmış senaryolar.

## 3. Ses Katmanı Atölyesi

Sanal Mikser Laboratuvarı ile karıştırılmamalıdır. Bu bölüm çok kanallı medya/ses düzenleme çalışma alanıdır.

GUI hedefleri:
- Timeline (zaman çizelgesi) ve görünür waveform.
- Track başlığı, mute/solo, gain ve pan.
- Klip başlangıç/bitiş, trim, fade ve cue işaretleri.
- Zoom, yatay kaydırma ve playhead.
- Kaynak medya / dosya bilgisi paneli.
- QC raporu ve render kuyruğu.
- RAM bütçesine göre çözümleme ve parça parça render.

Timeline özellikleri, yalnızca gerçek işlevi ve medya motoru hazır olduğunda etkinleştirilir.

## 4. Ekran bazlı GUI yenileme sırası

### Aşama A — Günlük kullanılan ses araçları
1. Ana sayfa: görev kısayolları, son projeler, son ölçümler ve sistem durumu.
2. Sanal Mikser Laboratuvarı: dikey kanal şeritleri ve gerçek işlevle eşleşen gösterge.
3. Ses Katmanı Atölyesi: timeline/workspace yaklaşımı.
4. RTA: büyük spektrum grafiği, frekans/level eksenleri, meter ve ölçüm oturumu araç çubuğu.
5. Transfer Function: magnitude, phase, coherence ve delay için eşzamanlı grafik/ölçüm yerleşimi.
6. WAV/LUFS: dosya bilgisi, analiz sonuçları, hedefler ve dışa aktarma adımları.

### Aşama B — Canlı sistem ve saha araçları
1. SPL/alan planı: harita, kaynak listesi ve ölçüm noktası paneli.
2. RF: frekans listesi, kanal koordinasyon matrisi, tarama içe aktarma ve uyarı görünümü.
3. Stageplot: sürükle-bırak sahne tuvali, ekipman paleti ve ölçülü çıktı.
4. Mikser Patch: kanal tablosu, kaynak/hedef eşlemesi, boş/çakışan bağlantı uyarıları.
5. OSC/MIDI: hedef, mesaj, gönderim geçmişi ve bağlantı/yanıt sınırlarının açık gösterimi.

### Aşama C — Eğitim ve yönetim
1. Eğitim kataloğu: öğrenme yolu, ders, görev ve sınavı birleştiren yapı.
2. PDF/video kitaplığı: arama, filtreleme, favori ve devam edilen içerikler.
3. Öğrenci ilerleme: görev/kanıt/öğretmen değerlendirmesi odaklı tablo.
4. Yönetim paneli: öğrenci, lisans, ödeme bildirimi ve eğitim yönetimini ayrı iş akışlarına ayırma.
5. Hesap/ayarlar: lisans, gizlilik, ses aygıtları, performans profili ve güncelleme.

## 5. Ürün yol haritası: eklenecek işlevler

### Show Manager
Etkinlik projesi içinde stageplot, input/output list, patch, ekipman, RF planı, cue, personel ve soundcheck kontrol listesi. PDF/CSV/JSON çıktısı.

### System Commissioning
Mekân/proje, hoparlör ve DSP envanteri, ölçüm noktaları, RTA/TF oturumları, delay/polarity notları, önce/sonra karşılaştırma ve müşteri teslim raporu. Ölçüm cihazı/kalibrasyon sınırları raporda korunur.

### Equipment Manager
Ekipman envanteri, seri numarası, QR kodu, bakım, arıza, servis geçmişi, pil/firmware notu ve kiralama/tahsis kaydı.

### Business Desk
Müşteri ve mekân CRM'i, keşif kaydı, teklif, iş emri, ekip/personel, ekipman tahsisi, iş sonrası rapor ve muhasebe/e-belge sistemine aktarım.

### Measurement Session Manager
RTA, SPL ve Transfer Function oturumlarını proje/mekân/ölçüm noktası ile ilişkilendirir; kullanılan ses kartı, mikrofon, kalibrasyon, örnekleme ve ölçüm yöntemi kaydedilir.

### Device / Console Integration
OSC ve MIDI iş akışları geliştirilir. Mikserden geri bildirim alınmayan tek yönlü bağlantılarda bağlı/uygulandı gibi doğrulanmamış durumlar gösterilmez. Her marka/model desteği gerçek donanım üzerinde test edilir.

### Eğitim uygulamaları
Sanal konsol senaryoları, routing hatası teşhisi, gain staging, EQ karşılaştırması, compressor/gate kulak eğitimi, RF koordinasyon vakaları ve sistem tuning uygulamaları.

## 6. Düşük donanım ve kararlılık

### Bu geliştirme dalında uygulanmış olanlar

- WebView'in bildirdiği `navigator.deviceMemory` ve `navigator.hardwareConcurrency` değerlerine göre Düşük / Dengeli / Yüksek bellek profili seçilir.
- PCM decode bütçesi: Düşük 128 MiB, Dengeli 256 MiB, Yüksek 512 MiB.
- Render bütçesi: Düşük 96 MiB, Dengeli 160 MiB, Yüksek 320 MiB.
- Toplam geçici çalışma bütçesi: Düşük 256 MiB, Dengeli 512 MiB, Yüksek 1024 MiB.
- RTA ve Transfer Function PortAudio callback'lerinden NumPy/FFT/peak-RMS işlemleri worker thread'lere taşındı.
- RTA A/C/Z SPL filtre hesabı worker üzerinde en fazla saniyede iki kez güncellenir; arayüz snapshot'ı önbelleği okur.
- Kalibrasyon nesli kontrolü, eski worker sonucunun yeni kalibrasyonu ezmesini önler.
- Gate, render peak taraması ve WAV PCM kodlaması bloklar arasında UI thread'e süre bırakır.

### Henüz uygulanmamış / fiziksel doğrulama bekleyenler

- Ses dosyası içe aktarımı hâlâ Web Audio `decodeAudioData` ile bütün dosyayı çözümler. Bu, gerçek disk tabanlı stream/chunk decoding değildir.
- Render hâlâ `OfflineAudioContext` ile bütün çıktı süresini bellekte üretir. Profil limitleri aşılırsa işlem reddedilir; büyük projeler için dosya tabanlı parça parça render sonraki iş aşamasıdır.
- Açılışta yalnızca gerekli modüllerin yüklenmesi ve tüm sayfalarda lazy loading tamamlanmadı.
- DSP ve GUI yenileme hızlarının bütün modüllerde birbirinden ayrılması tamamlanmadı.
- Ses callback p95/p99, underrun/dropout, CPU ve RAM gerçek cihazlarda ölçülmedi.
- PDF/video içeriklerinin tüm noktalarda ihtiyaç anında yüklenmesi denetlenmeli.
- Düşük donanımlı gerçek Windows PC'de uzun süreli kabul testi yapılmadı.

## 7. Sürüm ve kalite kapıları

Her sürüm için:
1. Windows ve Android kaynak eşleşmesi.
2. JavaScript sözdizim testi ve otomatik testler.
3. Python testleri ve DSP matematik regresyonları.
4. Erişilebilirlik, DPI ve responsive görünüm denetimi.
5. Düşük RAM/CPU cihazında performans testi.
6. Gerçek ses kartı/mikrofon ile donanım kabul testi.
7. Kurulum, yükseltme, kaldırma ve kullanıcı verisi koruma testi.
8. Yayın artifact'ı, sürüm eşleşmesi ve SHA-256 doğrulaması.

CI yeşil olmadan kararlı sürüm yayımlanmaz. Kaynakta mevcut olması, fiziksel cihazda doğrulanmış olduğu anlamına gelmez.

## 8. Bu dalın kapsamı ve ilerleme kaydı

Bu dalda uygulanan GUI işleri:
- Sanal Mikser Laboratuvarı kart görünümünden dikey kanal şeritlerine geçirildi.
- Ana sayfa kısayolları sanal mikser ve saha operasyon araçlarına göre ayrıldı.
- RTA giriş göstergeleri ve spektrum grafiği birlikte konumlandırıldı.
- WAV ekranı kaynak seçimi ve analiz raporu çalışma alanlarına ayrıldı.
- SPL, RF, sahne planı ve LUFS ekranlarında okunabilirlik, alan kullanımı ve responsive düzen iyileştirildi.
- Windows ve Android ortak tasarım kuralları, odak görünümü ve reduced-motion desteği eklendi.

Bu dalda uygulanan performans işleri:
- RTA/TF callback yükünün worker thread'lere taşınması.
- SPL cache ve kalibrasyon generation guard.
- Cihaza göre ses belleği bütçeleri ve dosya içe aktarım korumaları.
- Gate, render taraması ve WAV kodlamasında UI thread'e periyodik yield.

Bu, tüm GUI yenilemesinin veya tüm ürün yol haritasının tamamlandığı anlamına gelmez. Transfer Function, Ses Katmanı Atölyesi timeline, tüm ekranların görsel kabul testi, gerçek donanım ölçümü, dosya tabanlı streaming/render ve yeni iş modülleri ayrı geliştirme aşamalarıdır. CI yeşil olması tek başına gerçek PC/telefon performansını veya fiziksel ses cihazı uyumluluğunu kanıtlamaz. İşlevsel motor hazır olmadan sahte kontrol veya donanım desteği gösterilmez.
