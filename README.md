# Stagepulse Ses Merkezi

Stagepulse Ses Merkezi; Windows masaüstü uygulaması ve Android uygulamasından oluşan Türkçe ses mühendisliği platformudur. Ana uygulamadaki yönetim erişimi korunur; ayrıca `admin-app/` altında sahibi/usta öğretmeni için bağımsız Android Yönetim APK'sı ve Windows Yönetim EXE'si bulunur. Son kullanıcı kararlı paketleri ayrı Stagepulse-Releases deposunda üretilir.

## 4.2.1 TLS bağlantı güvenliği hotfix

Masaüstü sürümüne gömülü `certifi` CA kök sertifikaları eklendi. Supabase bağlantısında SSL, DNS ve zaman aşımı hataları artık ayrı raporlanır. Android ve Windows sürüm kodları 4.2.1 / 40201 olarak eşitlendi.

## 4.2.0 Sistem tasarım araçları ve mühendislik güncellemeleri

- Line Array Designer: kabin sayısı, splay, aiming ve askı yüksekliği için geometrik yan görünüş.
- SPL Coverage: iki eşit noktasal kaynağa dayalı, serbest alan varsayımlı yaklaşık 2D seviye haritası.
- Sub-Top Alignment: referans noktasına göre geometrik yol farkı, gecikme hedefi ve crossover faz kestirimi.
- Sistem taslağı JSON dışa aktarımı; Android ve Windows ortak arayüz/hesaplama kodu.
- Model sınırları arayüzde açıklanır; polar/GLL verisi, oda yansımaları ve saha ölçümü yerine geçmez.

## Önceki sürümden gelen SPL/RTA ölçüm ve mikrofon entegrasyonları

- Windows ve Android canlı RTA ekranlarında 1/1, 1/3, 1/6, 1/12, 1/24 ve 1/48 oktav bant çözünürlükleri.
- Android mikrofon akışında PCM tabanlı FFT; bant güçleri dBFS RMS olarak hesaplanır.
- Ölçüm mikrofonu frekans düzeltmesi CSV profiliyle RTA spektrumuna uygulanabilir.
- Windows stereo WAV analizine A/C/Z ağırlıklı Leq, Fast/Slow maksimum, Peak ve L10/L50/L90 istatistikleri eklendi.
- Mevcut yönetici panelinden gelişmiş RTA ve mikrofon correction özellikleri merkezi olarak açılıp kapatılabilir; ayarlar Supabase üzerinde tutulur.
- Yönetici panelinde mikrofon/kalibratör bilgileri ve saha kontrol kaydı bulunur. Operatör saha kaydı IEC uygunluk sertifikası değildir.

## Önceki sürümden gelen entegrasyonlar

- Windows ve Android'e OSC/UDP gönderimi eklendi; M32/X32 için varsayılan UDP portu 10023.
- İki platformda standart MIDI Type 0 dosyası oluşturulabilir.
- Arşivdeki SPL/FFT, elektrik/kablo ve RF araçları mevcut daha gelişmiş Stagepulse araçlarıyla çakıştığı veya güvenilir ölçüm üretmediği için tekrar eklenmedi.

## Önceki sürümden gelen son düzeltmeler

- Android Compressor ve Gate kulak eğitimi A/B dinleme, rastgele sınav ve stilleriyle doğrulandı.
- SPL 2D/3D kaynak seçimi ve sürükleme koordinatları düzeltildi.
- Android kalite denetimi Compressor/Gate arayüz bileşenlerini ve sürüm eşleşmesini kontrol eder.

## Önceki sürümden gelen arayüz ve SPL iyileştirmeleri

- Öğrenci ekranında görünür FULL PAKET satın alma/lisans kısayolu.
- Destek ve iletişim düğmeleri doğrudan Stagepulse WhatsApp hattını açar.
- SPL 2D/3D haritası seçilen PA, sub ve monitör kaynaklarının konum/seviye/yön bilgisiyle canlı güncellenir.
- SPL ekipmanları kategoriye göre listelenir; eklenebilir, seçilebilir, düzenlenebilir ve 2D haritada sürüklenebilir.
- Compressor ve Gate kulak eğitimi A/B dinleme ve rastgele sınavları korunmuştur.

## Platform sürümleri

Kaynak sürümü 4.2.1 sürümüdür. Aşağıdaki sürüm bilgileri kaynak ağacını tanımlar; tek başına Release deposunda imzalı kurulumların yayımlandığını veya fiziksel cihaz kabul testlerinin tamamlandığını göstermez.

| Bileşen | Kaynak sürümü | Sürümün yönetildiği yer |
|---|---:|---|
| Windows Ses Merkezi | 4.2.1 | windows/Merkez.py ve windows/EXE_OLUSTUR.ps1 |
| macOS Ses Merkezi | 4.2.1 | windows/macos/build_app.sh ve windows/macos/package_universal.sh |
| Android Ses Merkezi | 4.2.1 (40201) | android/app/build.gradle |
| Yönetici erişimi (ana uygulama) | 4.2.1 | Ana uygulamanın kimlik doğrulama ve yetki kontrolü |
| Bağımsız Android Yönetim | 4.1.9 (40109) | admin-app/android/app/build.gradle |
| Bağımsız Windows Yönetim | 4.1.9 | admin-app/desktop/main.py |

4.2.1 kaynak sürümüdür. CI ana uygulama için debug APK, yönetim uygulaması için debug APK, Windows EXE/MSIX ve Intel + Apple Silicon universal macOS PKG/DMG doğrulama artifact'ları üretir. macOS DMG içindeki PKG, Developer ID ile imzalanmamış ve Apple tarafından notarize edilmemiştir; Gatekeeper uyarısı görülebilir. ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS ve ANDROID_KEY_PASSWORD GitHub Secrets tanımlıysa aynı CI ayrıca release APK derler ve imzasını doğrular; bu sırada aynı kalıcı keystore kullanılır. Secret'lar yoksa release APK üretilmez ve debug APK kurulu release uygulamasının üzerine güncelleme olarak kabul edilmemelidir. Windows EXE şu an Authenticode kod imzası taşımamaktadır; Windows SmartScreen uyarısı görülebilir. Yönetim APK ve EXE, .github/workflows/build-admin-apps.yml iş akışında ayrı artifact olarak üretilir.

## Uygulama ekranları ve araç envanteri (4.2.1)

Arayüzün tüm sayfalarında ve öğrenci PDF kitaplığındaki 41 öğrenci PDF'sinde teknik terimler Türkçe ad + İngilizce karşılık biçiminde gösterilir; PDF'lerde ortak terim sözlüğü de bulunur.

Windows ve Android arayüzlerinde aynı 29 çalışma ekranı bulunur. Ekran adlarının ortak olması, donanıma bağlı işlevlerin iki platformda birebir aynı olduğu anlamına gelmez; platform farkları aşağıda ayrıca belirtilmiştir.

| Alan | Ekranlar ve kapsam |
|---|---|
| Temel ses ve eğitim | Ana sayfa, Frekans Bulucu, Kulak Eğitimi, Teknik Hesaplayıcılar, Ses Katmanı Atölyesi, Sanal Mikser Laboratuvarı |
| Ölçüm ve analiz | SPL/Alan Planı, Canlı RTA, WAV Kalite Analizi, LUFS Normalizasyonu, Oda SPL Haritası, Dalga/Faz/Gecikme Laboratuvarı |
| Sistem ve saha | Sahne/AV Planı, Mikser Patch Raporu, RF Frekans Planı, 70,7/100 V Dağıtım Hesabı, Hoparlör/DSP Tasarım Eğitimi, OSC/MIDI Araçları |
| Operasyon ve içerik | Cue/Video Notları, Kontrol Listeleri, Türkçe Kılavuzlar, Öğrenci PDF Kitaplığı, Video Ders Kütüphanesi |
| Öğrenme ve hesap | Eğitim Müfredatı, Öğrenci İlerlemesi, AI Asistanı, Hesap/Lisans/Güncelleme, Ayarlar/Gizlilik |

### Platforma göre doğrulanmış kapsam sınırları

- Windows: yerel ses girişinden RTA; oturumluk 1 kHz kalibratör referansıyla Z gösterimi; stereo WAV analizinde A/C/Z Leq, Fast/Slow maksimum, Peak ve L10/L50/L90; aynı ses kartının iki girişinden canlı H1 Transfer Function; DeMan K-weighting ile BS.1770 tabanlı LUFS/LRA normalizasyonu ve 48 kHz için BS.1770-5 Annex 2 4-faz FIR true-peak ölçümü; EBU Loudness Test Set klasörünü ve operatörün referans CSV'sini kullanarak toplu karşılaştırma; yerel Ollama ve isteğe bağlı Groq.
- Android: WebAudio mikrofon akışından RTA; 1 kHz kalibratörle oturumluk Z/RMS düzeltmesi; aynı USB ses kartının iki girişinden stereo H1 Transfer Function; WAV analizinde desteklenen biçimlerde peak/RMS; tarayıcı tabanlı yaklaşık LUFS/LRA ve 4x true-peak tahmini; EBU Loudness Test Set toplu doğrulaması Windows masaüstüne özeldir; Groq sağlayıcısı.
- Her iki platform: sahne/AV planlama, patch raporu, RF ön koordinasyon, 70/100 V hesabı, oda SPL haritası, hoparlör/DSP ön hesabı, dalga/faz laboratuvarı, OSC gönderimi ve MIDI Type 0 üretimi.
- OSC/UDP gönderimi tek yönlüdür; mikserden durum/yanıt veya komutun uygulandığına dair teyit sağlamaz.
- RF aracı koordinasyon ön çalışmasıdır; spektrum analizörü veya yasal frekans tahsis belgesi değildir. PA/SPL haritaları üretici polar/GLL verisi ve gerçek saha ölçümünün yerine geçmez.
- RTA/FFT ve oturumluk kalibrasyon IEC 61672 veya IEC 61260 sınıf uygunluğu sağlamaz. Transfer Function sonuçları da tek başına sistemin doğru hizalandığını kanıtlamaz.
- Eğitim/video kütüphanesindeki içerik ve ekranların bulunması, bütün videoların yayımlandığı veya her eğitim görevinin gerçek donanımda tamamlandığı anlamına gelmez.

### Eğitim PDF güncellemesi

4.2.0 öğrenci kitaplığındaki canlı ses PDF'si RF tarama, intermodülasyon, anten ve IEM koordinasyonu; stüdyo PDF'si miks/mastering, LUFS, true peak ve dither konularını kapsar. PDF üretim hattı bu kitapları Windows ve Android varlıklarına aynı dosya içeriğiyle yazar ve doğrular.

### Eğitim kataloğu

Eğitim atlası 46 modül, 138 uygulama görevi, 138 açıklamalı soru ve 30 hızlı referans kartı içerir. İlk 24 temel modül ile eklenen 22 uzmanlık modülü Windows ve Android'de aynı JSON içeriğiyle dağıtılır; tüm modüller dokuz uzmanlık yolundan birine eşlenmiştir. Eğitim sistemi dokuz dal içerir: Canlı Ses/FOH/Monitör, RF/Kablosuz Mikrofon ve IEM, PA Sistem Tasarımı/DSP/Array, Stüdyo/Kayıt/Düzenleme/Miks, SPL/Akustik/Gürültü Ölçümü, Dijital Konsol, Konuşma/Podcast/Yayın, Kablolama/Bakım/Arıza Teşhisi ve Miks/Mastering. Yeterlilik basamakları L0–L5'tir. Öğrenci kitaplığında 41 PDF bulunur: 13 ana ders kitabı ve 28 tamamlayıcı eğitim dokümanı. Uygulama içindeki 12 konu kılavuzu PDF'lerden ayrı dokümanlardır. Katalog dosyası Windows ve Android varlıklarında byte düzeyinde aynı tutulur. Video kataloğu Git LFS için `github-lfs` ve `videos/<dosya>.mp4` sözleşmesini kullanır; gerçek LFS indirme ve video seek kabul testleri ayrıca yapılmalıdır.

## Depo düzeni

- windows/: Windows uygulaması, Python ses motorları, eğitim belgeleri, testler ve kurucu.
- android/: Kotlin ana uygulaması, WebView arayüzü, çevrimdışı eğitim içeriği, Android köprüsü ve Android kalite denetimleri.
- admin-app/: Bağımsız Usta Öğretmen Yönetim Android/Windows istemcileri; kendi APK + EXE CI iş akışına sahiptir.
- shared/: Platformlar arası ortak çalışma notları.

Stagepulse ana web sitesi içeriği bu çalışma kapsamında değiştirilmedi.

## Ölçüm araçlarının güncel kapsamı

Windows masaüstü sürümünde canlı RTA, oturumluk 1 kHz ses kalibratörü referansıyla dB SPL Z gösterimi ve aynı ses kartının iki giriş kanalından canlı H1 Transfer Function bulunur. Stereo TF'de CH0 referans, CH1 ölçüm mikrofonudur. Kalibrasyon mikrofon frekans düzeltmesi veya IEC sınıfı ölçüm uygunluğu sağlamaz. Gerçek ses kartı, mikrofon ve saha kabul testleri otomatik kaynak testlerinden ayrı doğrulanmalıdır.

Ticari satış modeli yalnızca FULL PAKET'tir. Eğitim dalları ayrı satış ürünü değil, FULL PAKET içindeki dokuz öğrenme/yeterlilik yoludur. Katalog JSON'unda kalan eski paket kodları veritabanı/geriye dönük uyumluluk içindir; aktif ayrı satış ürünleri değildir. Eğitim kataloğu ve açık doğrulama kapıları `windows/docs/EGITIM_DALLARI_USTA_YOLU_VE_FIYATLANDIRMA_TR.md` içinde tutulur.

## Android geliştirme ve doğrulama

Gerekli araçlar: JDK 17, Android SDK Platform 35, Android Build Tools 35.0.0, Gradle 8.13 (wrapper ve CI ile eşleşir), Android Gradle Plugin 8.13.2, Node.js 22 ve Python 3.12.

Depo kök dizininden:

```bash
python android/scripts/verify_assets.py
```

Android JavaScript dosyalarını denetlemek için:

```bash
find android/app/src/main/assets/ui -type f -name '*.js' -print0 | while IFS= read -r -d '' file; do node --check "$file" || exit 1; done
```

Android birim testleri ve yerel debug APK:

```bash
gradle -p android --no-daemon clean testDebugUnitTest assembleDebug
```

APK çıktısı:

android/app/build/outputs/apk/debug/app-debug.apk

Debug APK, üretim imzalı yayın paketi değildir. Gerçek telefonda mikrofon, dosya seçici, PDF açma, hesap/lisans, ekran yönü ve güncelleme kabul testleri ayrıca yapılmalıdır. Ayrıntı: android/README_ANDROID_TR.md ve android/ANDROID_AUDIT_TR.md.

## Windows geliştirme

Windows EXE üretim adımları windows/README_TR.md ve windows/EXE_OLUSTUR.ps1 içindedir. Paketleme; Windows x64 ortamında Python kaynak testlerini, JavaScript kontrollerini, PyInstaller uygulama paketini ve NSIS tek kurulum EXE'sini üretir. Son kullanıcıya Python, CMD veya ayrı derleme araçları gerekmez.

## Yapay zekâ sağlayıcıları

- Windows: yerel Ollama ve isteğe bağlı Groq yedeği.
- Android: yalnızca Groq. Android cihazının kendi 127.0.0.1 adresi bilgisayardaki Ollama servisi değildir.
- Bulut istekleri için açık veri gönderme onayı ve sunucu tarafındaki lisans denetimi uygulanır. API anahtarları kalıcı uygulama depolarına yazılmaz.

## CI ve yayın süreci

Android kalite, yönetim APK/EXE, Windows EXE, macOS universal PKG/DMG, CodeQL, fuzz ve tedarik zinciri iş akışları main dalındaki her push ve main hedefli her pull request için tetiklenir. Android kalite hattı 4.2.1 / 40201 sürümünü, 29 ekranı, 41 öğrenci PDF'sini, varlıkları, JavaScript'i ve Gradle birim testlerini denetler. Bir CI koşusu runner tahsis edilmeden başlarsa bu, testlerin başarılı veya başarısız olduğu anlamına gelmez.

Kaynak depodaki CI artifact'ları test/inceleme çıktısıdır. Stagepulse-Releases deposuna çapraz depo gönderimi ayrı ve açık manuel allow_release=true onayı gerektirir; kaynak depoya push yapılması tek başına GitHub Release etiketi, indirme manifesti veya Stagepulse web sitesini güncellemez.

## SPL/RTA ölçüm motoru: mevcut kapsam ve sınırlar

Windows canlı RTA motoru ve Android WebAudio PCM yakalama zinciri 1/1, 1/3, 1/6, 1/12, 1/24 ve 1/48 oktav çözünürlüklerini destekler. Android tarafında PCM örnekleri Hann pencereli FFT ile analiz edilir; bant seviyeleri dBFS RMS olarak gösterilir. Ölçüm mikrofonu CSV düzeltmesi RTA bant grafiğine uygulanabilir.

Windows stereo WAV analiz ekranı A/C/Z ağırlıklı Leq, Fast/Slow maksimum, Peak ve 1 saniyelik L10/L50/L90 sonuçlarını gösterir. Kalibrasyon offset'i olmadan değerler dBFS olarak etiketlenir. Yönetici panelinden gelişmiş RTA ve mikrofon düzeltme özellikleri Supabase üzerinde merkezi olarak yönetilir. Mikrofon, kalibratör ve saha kontrol bilgileri yerel saha kaydı olarak dışa aktarılabilir.

Gerçek mikrofon/ses kartı saha testi, izlenebilir kalibrasyon, ölçüm mikrofonu üretici correction dosyasının doğrulanması ve IEC 61672 / IEC 61260 uygunluk testleri laboratuvar veya yetkin saha ekipmanıyla ayrıca yapılmalıdır. Uygulama bu standartlara uygunluk sertifikası iddia etmez.


## EBU Tech 3341 doğrulaması ve bağımsız OAA karşılaştırması

Stagepulse Windows loudness test aracı, EBU Tech 3341 V4.0 (Kasım 2023) Tablo 1'de açıkça tanımlanan ölçütleri uygulama paketine gömülü referans CSV'sinden otomatik okuyarak karşılaştırır. Kullanıcının referans CSV yüklemesi gerekmez; yalnızca resmî EBU WAV test setini indirip çıkarması ve klasörü seçmesi gerekir. Referans CSV'de 59 dosya/kriter eşlemesi bulunur: test 1-10, 12-13 ve 15-23. Test 11 ve 14 canlı ölçerde art arda 20 değer üretmeyi gerektirir; mevcut dosya-temelli toplu ölçüm yalnızca maksimum değer çıkardığı için bu iki test PASS sayılmaz. Test 6 için 5.0 kanal dosyası kullanılır; sessiz LFE kanalı eklenmiş 6 kanallı WAVEEX varyantı mevcut ölçüm kapsamına dahil değildir.

- Referans dosyası: `windows/references/ebu_tech3341_reference.csv`; Windows EXE içine `references/` olarak paketlenir ve uygulama tarafından otomatik yüklenir.
- Test motoru: `windows/core/audio_tools.py` içindeki `validate_ebu_test_set()`
- Loudness toleransı: Tech 3341 Tablo 1'de belirtilen ±0.1 LU.
- True Peak toleransı: +0.2 / −0.4 dBTP; kod bu toleransı asimetrik uygular.
- PASS, yalnızca CSV'de doldurulmuş referans metriklerinin geçtiğini belirtir. Boş metrikler test edilmemiştir; bu sonuç EBU/ITU sertifikası veya tam uygunluk beyanı değildir.
- LRA testleri EBU Tech 3342 kapsamındadır; bu CSV'de LRA için doğrulanmış beklenen değer bulunmadığından LRA sütunu boş bırakılmıştır.

### EBU test sinyallerinin kullanım kısıtları

EBU test seti Git deposuna, GitHub Actions artifact'lerine veya Stagepulse dağıtım paketlerine kopyalanmaz. EBU kullanım koşulları test sinyallerini yalnızca kurum içi Ar-Ge kapsamında ses ekipmanı/sistem performansını değerlendirmek için sınırlar; ticari, iş veya kâr amaçlı kullanım ile kopyalama, değiştirme, yayımlama ve dağıtım yasaktır. Stagepulse ticari ürün geliştirme/satış doğrulaması için bu sinyallerin kullanımı, EBU'dan ayrıca yazılı izin alınmadan yapılmamalıdır.

- Resmî test seti: https://tech.ebu.ch/publications/ebu_loudness_test_set
- EBU ses test dizileri kullanım koşulları: https://tech.ebu.ch/files/live/sites/tech/files/shared/testmaterial/use%20of%20EBU%20AUDIO%20test%20sequences.pdf
- EBU Tech 3341 V4.0: https://tech.ebu.ch/publications/tech3341

Test 15-23 sinyalleri yüksek seviyelidir; EBU uyarısı gereği normal dinleme seviyesinde dinlenmemelidir. Testler yalnızca dosya analiziyle yürütülmelidir.

### OAA CLI ile çapraz kontrol

Yüklenen Windows CLI arşivinin SHA-256 değeri resmî Open Audio Analyzer v0.16.0 Windows release varlığıyla eşleşir: `e93544a6dbde956bba2c2f7a74575b82b19eb95750d91eae159d076836bdfa9c`. Bu araç Stagepulse'a gömülmez ve ikili dosyası depoya kopyalanmaz; resmî kaynaktan ayrı indirilir.

1. Resmî sürüm: https://github.com/JonasGrunau/open_audio_analyzer/releases/tag/v0.16.0
2. Arşivi açın; `bin/oaa.exe` ile `lib/oaa_engine.dll` dosyalarının göreli konumunu koruyun.
3. Bir WAV dosyasını metin raporuyla analiz edin: `bin/oaa.exe "dosya.wav"`
4. JSON raporu alın: `bin/oaa.exe --format json "dosya.wav"`
5. Stagepulse ile OAA sonuçlarını aynı kaynak WAV, aynı kanal düzeni ve aynı örnekleme hızı üzerinden karşılaştırın. Farkları otomatik olarak hata saymayın; algoritma sürümü, K-weighting, gating, kanal haritası ve true-peak filtreleri aynı olmalıdır.

OAA bağımsız bir karşılaştırma aracıdır; EBU tarafından sertifikalandırılmış referans cihaz olarak sunulmaz. OAA motorunun GPL-3.0-or-later lisansı vardır. İkili dosyanın dağıtılması halinde ilgili lisans ve karşılık gelen kaynak kod yükümlülükleri ayrıca yerine getirilmelidir. Kaynak: https://github.com/JonasGrunau/open_audio_analyzer


## Gizlilik ve kişisel veri başvuruları

- Uygulama gizlilik/KVKK bilgilendirmesi: https://stagepulse.com.tr/ses-merkezi-gizlilik.html
- Kişisel veri erişim, düzeltme ve silme başvurusu: https://stagepulse.com.tr/veri-talebi.html
- Uygulama kullanım koşulları: https://stagepulse.com.tr/ses-merkezi-kullanim-kosullari.html
- Lisans satışı ve iade bilgilendirmesi: https://stagepulse.com.tr/ses-merkezi-lisans-satis.html
- Web sitesi gizlilik ve çerez politikaları: https://stagepulse.com.tr/gizlilik.html ve https://stagepulse.com.tr/cerezler.html

Uygulamanın yerel ses analizi, hesap/lisans, öğrenci ilerlemesi, satın alma bildirimi ve isteğe bağlı Groq aktarımı ayrı veri akışlarıdır. Uygulama içindeki AI onayı yalnızca seçilen AI sağlayıcısına istem gönderimi içindir; tüm veri işlemleri için genel rıza değildir. Yurt dışı veri aktarım mekanizması ve veri saklama süreleri, gerçek hizmet sağlayıcı sözleşmeleri ve proje ayarlarıyla ayrıca doğrulanmalıdır.

<!-- stable-release-trigger:4.2.1 -->
