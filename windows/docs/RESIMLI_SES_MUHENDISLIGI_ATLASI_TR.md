# Resimli Ses Mühendisliği Atlası

Stagepulse Akademi'nin ek görsel çalışma katmanı Windows ve Android uygulamalarına ortak veri ve JavaScript varlıklarıyla bağlanır.

## İçerik

- 24 görsel konu modülü
- 72 uygulama görevi; her görev için beklenen kanıt ve kontrol ölçütü
- 72 açıklamalı soru
- 30 hızlı referans kartı
- Her modülde görsel sinyal/iş akışı, teknik bağıntı, çözümlü örnek, teknik sınır ve güvenlik notu
- Mevcut 20 derslik Video Akademi ve öğrenci PDF kitaplığına bağlantı
- Kişisel modül/görev işaretleri, kanıt notları ve son 20 test sonucu
- Dalga boyu, geometrik delay ve gerilim oranı için eğitim amaçlı hesaplayıcılar
- Tüm modülleri, çözümlü örnekleri, uygulama görevlerini, cevap açıklamalarını ve referans kartlarını kapsayan yazdırılabilir atlas

## Dosya eşleşmesi

- Windows: `windows/ui/academy_plus.js`, `windows/ui/academy_plus.json`
- Android: `android/app/src/main/assets/ui/academy_plus.js`, `android/app/src/main/assets/ui/academy_plus.json`

İki platformdaki JS ve JSON varlıkları byte düzeyinde aynı olmalıdır. `windows/tests/test_academy_plus_catalog.py` bunu ve video/PDF referanslarını kontrol eder.

## Öğrenci kaydı ve yetki sınırı

Kişisel öğrenme işaretleri ve test sonuçları `studentData.academyPlus` alanında, mevcut yerel profil mekanizmasıyla saklanır. Profil seçilmediyse tarayıcı/uygulama yerel depolaması yedek olarak kullanılır.

Bu işaretler:
- öğretmen onayı değildir;
- `sesm_progress` resmî öğretmen değerlendirmesini değiştirmez;
- sertifika, akreditasyon veya mesleki yeterlilik sonucu üretmez.

Resmî yeterlilik ve sınav işlemleri mevcut sunucu tarafı yetki kontrolü ve öğretmen akışı üzerinden devam eder.

## Teknik doğruluk ve kapsam

Hesaplayıcılarda havada 343 m/s yaklaşık ses hızı varsayılır. Serbest alan noktasal kaynak yaklaşımı line-array/oda simülasyonu olarak sunulmaz. Sabine RT60, SPL/Leq, transfer function, RF ve Dante içeriklerinde ölçüm, kalibrasyon, üretici belgesi, ülke mevzuatı ve saha doğrulaması sınırları ayrıca belirtilir. Güç, elektrik ve rigging müdahaleleri yetkili personel prosedürüne bırakılır.

## Video dosyalarının yayın durumu

Atlas mevcut video kataloğundaki ders kimliklerine bağlanır. Video dosyası Supabase Storage'a yüklenip mevcut katalogda yayımlanmadan oynatılabilir hale gelmez. Kod, bulunmayan video dosyası varmış gibi işaretlemez ve video yayın durumunu değiştirmez.
