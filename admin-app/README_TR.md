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
- Öğrenci ilerlemesi: 58 modül (12 temel uygulama aşaması ve 46 Akademi Atlası modülü dahil) için tamamlandı/tamamlanmadı işaretleme ve öğretmen notu kaydetme.
- Lisanslar: lisans oluşturma, paket seçme, cihaz sınırı, süre, ödeme bilgisi, ödeme onayı, uzatma, iptal.
- Raporlar: lisans CSV dışa aktarma ve yönetici işlem geçmişi.
- Ayarlar: yönetici şifresi değiştirme.
- Eğitim Kataloğu: öğrenci uygulamasındaki eğitim paketleri.

## Öğrenci eğitim akışı ve kalan kapsam
- Yönetici sınav/soru bankası oluşturma, yayımlama ve öğrenci sonuçlarını görme işlemlerini bu ayrı yönetim uygulamasından yürütür.
- Öğrenci uygulaması, `sesm-education-admin` Edge Function üzerinden `published_exams`, `exam_begin` ve `exam_submit` işlemlerini yapar. Doğru cevaplar öğrenci istemcisine verilmez; puanlama sunucuda yapılır.
- Yönetici PDF kataloğunda yayımlanan belgeler, öğrenci uygulamasında `published_documents` ile listelenir. Açma/indirme isteği `document_open` ile kayda alınır ve özel `sesm-education-pdfs` bucket'ından 10 dakikalık imzalı URL verilir.
- Öğrenci sınavları ve PDF'ler etkin, onaylı öğrenci kaydı ile ödemesi onaylanmış etkin lisans gerektirir. Yerel çalışma kitapları ve paket içi PDF'ler çevrimdışı kalır.
- Üretim ortamında Edge Function, SQL migration'ları, private Storage bucket ve RLS politikaları Supabase projesinde ayrıca dağıtılmış olmalıdır. Kaynak depoda bulunmaları tek başına canlı projeye dağıtıldıklarını kanıtlamaz.
- Otomatik ödeme/abonelik, e-Fatura/e-Arşiv entegrasyonu ve CRM akışları bu yönetim uygulamasının parçası değildir; mevcut banka transferi ve manuel lisans onayı otomatik tahsilat sayılmaz.

## Sürüm

Yönetim uygulamasının Android ve Windows sürümü ana Ses Merkezi ile birlikte `4.1.8` olarak tutulur. Android `versionCode` değeri `40108` olmalıdır. Android paket kimliği `com.stagepulse.yonetim` olarak ana uygulamadan ayrıdır.

## Derleme
GitHub Actions `Stagepulse Usta Öğretmen Yönetim Paneli APK + EXE` workflow'u Windows EXE ve Android debug APK üretir. Android APK debug anahtarıyla imzalanır ve test/kurum içi dağıtım içindir; mağaza veya herkese açık üretim dağıtımı için release keystore ile imzalanmalıdır. Windows masaüstü sürümü, CORS izin listesiyle eşleşen `127.0.0.1:5173` yerel arayüz sunucusunu kullanır.
