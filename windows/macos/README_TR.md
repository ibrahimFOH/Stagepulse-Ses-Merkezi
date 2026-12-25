# Stagepulse Ses Merkezi macOS paketi

## Hedef

Tek `.pkg` dosyası hem Intel x86_64 hem Apple Silicon arm64 Mac'leri destekler. Paket iki yerel uygulama derlemesini taşır; kurulum betiği donanımı `sysctl hw.optional.arm64` ile algılar ve uygun uygulamayı `/Applications/Stagepulse Ses Merkezi.app` konumuna yerleştirir.

- Intel: x86_64
- Apple Silicon: arm64
- Asgari hedef: macOS 15 Sequoia
- Kullanıcı verileri: `~/Library/Application Support/Stagepulse/SesMerkezi`
- Şifreli yerel anahtarlar: macOS Keychain
- RTA mikrofon erişimi: macOS izin penceresi üzerinden kullanıcı onayı

Bu, her tarihî Mac modelini desteklediğimiz anlamına gelmez. Donanımın macOS 15 veya daha yenisini çalıştırabilmesi gerekir. Intel Mac desteği, macOS 15'i resmen destekleyen Intel modelleriyle sınırlıdır; yalnızca işlemcinin i7 olması yeterli değildir. Apple'ın macOS desteği dışında kalan veya 32-bit uygulamalara bağlı eski sistemler desteklenmez.

## CI ile derleme

GitHub Actions iş akışı `.github/workflows/build-macos-pkg.yml` dosyasındadır. Intel ve Apple Silicon derlemeleri kendi mimarisindeki macOS runner üzerinde ayrı ayrı oluşturulur. Son iş iki `.app` arşivini tek `.pkg` dosyasında birleştirir.

Yerel derleme için Xcode Command Line Tools, Python 3.12 ve `windows/requirements-macos.txt` bağımlılıkları gerekir:

```bash
cd windows
python3.12 -m venv .venv-macos
source .venv-macos/bin/activate
python -m pip install -r requirements-macos.txt
bash macos/build_app.sh "$(uname -m)"
```

Tek evrensel kurulum dosyasını oluşturmak için önce her iki mimarideki `.app` paketleri alınmalı, ardından `macos/package_universal.sh VERSION` çalıştırılmalıdır. Bir mimarinin Intel Mac'te çalıştırılabilir dosyası diğer mimarinin uygulama paketi yerine kullanılamaz.

## Dağıtım güvenliği ve bilinen entegrasyon sınırı

CI tarafından üretilen uygulama paketi ad-hoc imzalı, kurulum paketi ise imzasız test çıktısıdır. Halka açık ve sorunsuz dağıtım için Stagepulse adına ait **Developer ID Application** ve **Developer ID Installer** sertifikalarıyla imzalama ve Apple notarization işlemi gereklidir. Bu sertifikalar depoda bulunmadığı için CI bunları uydurmaz veya imza varmış gibi göstermez.

macOS istemcisi `platform=macos` ile kimlik doğrulama, lisans, deneme ve çevrimdışı lisans istekleri gönderir. İlgili Edge Function değişiklikleri `windows/supabase/functions/ses-merkezi-desktop/index.ts` ve `ses-merkezi-updates/index.ts` dosyalarındadır. Veritabanı platform kısıtları için `supabase/migrations/20261225121500_sesm_macos_platform_support.sql` migration'ı eklenmiştir. **Bu migration ve iki Edge Function üretim Supabase projesine dağıtılmadan Mac lisans aktivasyonu/denemesi çalışmaz.** Migration, lisans cihaz kayıtlarında macOS platformunu açar; yalnızca mevcut `ses-merkezi` masaüstü ürün kimliğine macOS istisnası tanır.

Mevcut kararlı yayın manifestinde `macos` indirme alanı yoksa güncelleme servisi Mac istemcisine güvenli biçimde `published=false` döndürür. PKG, doğrulanıp yayımlanana kadar Windows ve Android güncellemeleri etkilenmez. Yeni Mac sürümünü uygulama içinden dağıtmak için `Stagepulse-Releases/latest.json` içine gerçek PKG URL'si ve SHA-256 değeriyle `macos` kaydı eklenmelidir.

Windows DPAPI ile şifrelenmiş eski profil dosyaları başka bir platformda açılamaz. macOS için yeni şifreli profil deposu Keychain kullanır; Windows verisinin aktarımı ayrı bir açık dışa aktarma/içe aktarma akışı gerektirir.

## Test sınırları

CI kaynak testlerini, mimari hedefini, uygulama paketini, imzalı bundle yapısını ve PKG payload içeriğini doğrular. Gerçek ses kartlarıyla CoreAudio RTA/TF ölçümü, mikrofon izin diyaloğu, macOS 15 uyumlu gerçek Intel donanım ve notarization son kullanıcı testleri gerçek Mac cihazlarında ayrıca doğrulanmalıdır.
