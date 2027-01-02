# Stagepulse Ses Merkezi macOS paketi

## Hedef ve kurulum biçimi

Yayımlanan `.dmg` dosyası, Intel ve Apple Silicon Mac'lerde aynı şekilde açılan bir disk imajıdır. İçinde tek bir evrensel `.pkg` kurulum paketi bulunur. PKG iki yerel uygulama derlemesini taşır; kurulum betiği donanımı `sysctl hw.optional.arm64` ile algılar ve doğru uygulamayı `/Applications/Stagepulse Ses Merkezi.app` konumuna yerleştirir.

- Intel: x86_64
- Apple Silicon: arm64
- Asgari hedef: macOS 15.0 Sequoia
- Kurulum: DMG'yi açın, içindeki PKG'ye çift tıklayın.
- Kullanıcı verileri: `~/Library/Application Support/Stagepulse/SesMerkezi`
- Şifreli yerel anahtarlar: macOS Keychain
- RTA mikrofon erişimi: macOS izin penceresi üzerinden kullanıcı onayı

Bu, her tarihî Mac modelinin desteklendiği anlamına gelmez. Donanımın macOS 15 veya daha yenisini çalıştırabilmesi gerekir. Intel Mac desteği, macOS 15'i resmen destekleyen Intel modelleriyle sınırlıdır; yalnızca işlemcinin i7 olması yeterli değildir. Apple'ın macOS desteği dışında kalan veya 32-bit uygulamalara bağlı eski sistemler desteklenmez.

## Mevcut kurulumun üzerine güncelleme

4.2.0 PKG aynı uygulama kimliğini ve `/Applications/Stagepulse Ses Merkezi.app`
konumunu kullanır. Kurulum ön betiği açık Stagepulse uygulamasını kullanıcı oturumunda
kapatmayı dener; yeni uygulama önce geçici konuma kopyalanıp doğrulanır, ardından
mevcut uygulamanın yerine taşınır. Değiştirme başarısız olursa önceki uygulama geri
yüklenir. Kullanıcı profilleri ve lisans önbelleği
`~/Library/Application Support/Stagepulse/SesMerkezi` altında korunur.

Kurulum ayrıntıları `/var/log/stagepulse-ses-merkezi-installer.log` dosyasına yazılır.
Installer genel bir hata gösterirse bu günlük, ön/son kurulum betiğinin hata nedenini
içerir. Hata tekrar ederse Terminal'de aşağıdaki komutla son kayıtları dışa alın ve
teknik inceleme için paylaşın:

```bash
sudo tail -n 200 /var/log/stagepulse-ses-merkezi-installer.log
```

Kurulum sırasında uygulama açık kalırsa kurucu güncelleme yapmadan önce kapatmayı dener.
20 saniye içinde kapanmazsa çalışan uygulama dosyalarını değiştirmemek için kurulumu
durdurur; uygulamayı elle kapatıp PKG kurulumunu yeniden başlatın. Mevcut kullanıcı
profilleri veya lisans dosyalarını elle silmeyin.

## CI ile derleme

GitHub Actions iş akışı `.github/workflows/build-macos-pkg.yml` dosyasındadır. Intel ve Apple Silicon uygulama derlemeleri kendi mimarisindeki macOS runner üzerinde ayrı ayrı oluşturulur. Son iş iki `.app` arşivini tek PKG içinde birleştirir, PKG'yi DMG içine yerleştirir, DMG'yi bağlayıp içeriğini doğrular ve her iki paket için SHA-256 üretir.

Yerel derleme için Xcode Command Line Tools, Python 3.12 ve `windows/requirements-macos.txt` bağımlılıkları gerekir:

```bash
cd windows
python3.12 -m venv .venv-macos
source .venv-macos/bin/activate
python -m pip install -r requirements-macos.txt
bash macos/build_app.sh "$(uname -m)"
```

Tek evrensel kurulum dosyalarını oluşturmak için önce her iki mimarideki `.app` paketleri `windows/build/x86_64` ve `windows/build/arm64` altına alınmalı, ardından `macos/package_universal.sh VERSION` çalıştırılmalıdır. Betik aynı sürüm için `.pkg`, `.pkg.sha256`, `.dmg` ve `.dmg.sha256` üretir.

## Dağıtım güvenliği ve bilinen entegrasyon sınırı

Uygulama paketleri CI bütünlük denetimi için ad-hoc imzalıdır; PKG Developer ID Installer ile imzalanmaz ve Apple tarafından notarize edilmez. DMG bu PKG'yi taşır, imzalama/notarization eksikliğini ortadan kaldırmaz. macOS Gatekeeper uyarısı görülebilir. Halka açık, uyarısız dağıtım için Stagepulse adına ait **Developer ID Application** ve **Developer ID Installer** sertifikalarıyla imzalama ve Apple notarization işlemi ayrıca gerekir. Sertifikalar depoda bulunmadığı için CI bunları varmış gibi göstermez.

macOS istemcisi `platform=macos` ile kimlik doğrulama, lisans, deneme ve çevrimdışı lisans istekleri gönderir. İlgili Edge Function değişiklikleri `windows/supabase/functions/ses-merkezi-desktop/index.ts` ve `ses-merkezi-updates/index.ts` dosyalarındadır. Veritabanı platform kısıtları için `supabase/migrations/20261225121500_sesm_macos_platform_support.sql` migration'ı eklenmiştir. **Bu migration ve ilgili masaüstü lisans Edge Function değişiklikleri üretim Supabase projesine uygulanmadan Mac lisans aktivasyonu/denemesi çalıştığı varsayılmamalıdır.**

Windows DPAPI ile şifrelenmiş eski profil dosyaları başka bir platformda açılamaz. macOS için yeni şifreli profil deposu Keychain kullanır; Windows verisinin aktarımı ayrı bir dışa aktarma/içe aktarma akışı gerektirir.

## Test sınırları

CI kaynak testlerini, mimari hedefini, uygulama paketini, PKG payload içeriğini, DMG imajını, DMG'nin bağlanmasını ve DMG içindeki PKG/README dosyalarını doğrular. Bu testler gerçek kullanıcı Mac'inde uygulamanın açıldığını veya ses donanımını doğrulamaz. Gerçek ses kartlarıyla CoreAudio RTA/TF ölçümü, mikrofon izin diyaloğu, macOS 15 uyumlu gerçek Intel donanım ve notarization son kullanıcı testleri gerçek Mac cihazlarında ayrıca doğrulanmalıdır.
