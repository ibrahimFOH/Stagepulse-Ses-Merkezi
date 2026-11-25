# Stagepulse Usta Öğretmen Yönetim Uygulaması

Bu ayrı uygulama Stagepulse Ses Mühendisliği Merkezi'nin sahibi/usta öğretmeni için tasarlanmıştır. Öğrenci uygulamasından ayrıdır.

## Gerçek sunucu bağlantıları
- Yönetici girişi: `admin-login` Edge Function; kullanıcı adı veya e-posta ve parola ile doğrulanmış Supabase oturumu döndürür.
- Yönetim verileri: `ses-merkezi-desktop` Edge Function; istekler Supabase oturum erişim belirteciyle yetkilendirilir.
- Yetki: sunucu tarafında sabit Stagepulse owner kimliği ve `org_memberships` içindeki aktif owner rolü tekrar doğrulanır.
- Lisanslar: `sesm_license_keys`, `sesm_activations`.
- Öğrenciler: `sesm_students`.
- Öğrenci modül ilerlemesi: `sesm_progress`.
- Denetim kaydı: `sesm_audit_events`.

## Uygulamadaki gerçek işlevler
- Genel Bakış: lisans ve öğrenci özetleri.
- Öğrenciler: öğretmene bağlı öğrenci kayıtlarının listesi, ilerleme yönetimi ve yönetici onaylı hesap silme.
- Öğrenci ilerlemesi: 12 modül (OSC / MIDI protokolleri dahil) için tamamlandı/tamamlanmadı işaretleme ve öğretmen notu kaydetme.
- Lisanslar: lisans oluşturma, paket seçme, cihaz sınırı, süre, ödeme bilgisi, ödeme onayı, uzatma, iptal.
- Raporlar: lisans CSV dışa aktarma ve yönetici işlem geçmişi.
- Ayarlar: yönetici şifresi değiştirme.
- Eğitim Kataloğu: öğrenci uygulamasındaki eğitim paketleri.

## Henüz olmayan özellikler
- Ayrı öğrenci hesabı oluşturma ve parola sıfırlama işlemleri bu yönetim sürümünde ayrıca doğrulanmalıdır; hesap silme `sesm-education-admin` Edge Function üzerinden yürütülür.
- Sınav/soru bankası/otomatik notlandırma Edge Function ve tablo dağıtımının Supabase üretim ortamında ayrıca doğrulanması gerekir.
- Eğitim PDF yönetimi: yönetici paneli 4.1.2 ile yükleme, metadata düzenleme, sunucu kataloğunda yayınlama, silme ve kullanım istatistikleri bağlandı. Öğrenci uygulamasındaki PDF ekranına sunucu kataloğunun eklenmesi ayrıca gerekir.
- Sınav yönetimi: yönetici paneli 4.1.2 ile sınav oluşturma/düzenleme, soru ekleme/silme, yayımlama ve öğrenci sonuçlarını görüntüleme bağlandı. Öğrenci uygulamasında sınav ekranı ayrıca entegre edilmelidir.
Bu özellikler varmış gibi gösterilmez.

## Sürüm

Yönetim uygulamasının Android ve Windows sürümü ana Ses Merkezi ile birlikte `4.1.6` olarak tutulur. Android `versionCode` değeri `40106` olmalıdır. Android paket kimliği `com.stagepulse.yonetim` olarak ana uygulamadan ayrıdır.

## Derleme
GitHub Actions `Stagepulse Usta Öğretmen Yönetim Paneli APK + EXE` workflow'u Windows EXE ve Android debug APK üretir. Android APK debug anahtarıyla imzalanır ve test/kurum içi dağıtım içindir; mağaza veya herkese açık üretim dağıtımı için release keystore ile imzalanmalıdır. Windows masaüstü sürümü, CORS izin listesiyle eşleşen `127.0.0.1:5173` yerel arayüz sunucusunu kullanır.
