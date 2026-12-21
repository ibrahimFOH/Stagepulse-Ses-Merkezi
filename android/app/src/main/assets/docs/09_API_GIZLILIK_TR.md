# Yapay Zekâ Servisleri ve Ses Gizliliği

Harici yapay zekâ servisleri model erişimi, ücretsiz kullanım, kota, fiyat, ülke desteği ve veri saklama koşulları bakımından farklılık gösterir. Bir servisin kullanılabilir olması, yüklenen sesin gizli kalacağı veya ücretsiz olacağı anlamına gelmez.

## Servis seçerken

- Sağlayıcının resmî fiyatlandırmasını, kullanım şartlarını ve veri saklama politikasını incele.
- Ücretsiz kullanım hakkını ticari kullanım izniyle karıştırma.
- Kota, hız sınırı, bölgesel erişim ve dosya boyutu sınırlarını kontrol et.
- API anahtarını kaynak kodda, ortak dosyalarda veya ekran görüntülerinde paylaşma.
- Paylaşılan bilgisayarlarda anahtarları düz metin dosyalarında saklama.

## Ses dosyası gönderirken

Bir ses dosyası harici servise yüklendiğinde cihazından çıkar ve sağlayıcının sistemine iletilir. Müşteri, sanatçı veya etkinlik kayıtlarını göndermeden önce açık yetki al; saklama, işleme ve silme koşullarını kontrol et. Gizli kayıtlar için yerel çalışan araçları tercih et.

## Stagepulse Ses Merkezi

Uygulamanın temel Android araçları cihazda çalışır. Yerel Ollama yalnızca aynı cihazda/yerel ağda açıkça yapılandırılmış bir sunucuya istek gönderir; Groq gibi çevrimiçi sağlayıcılar onaylanan istem metnini sağlayıcının altyapısına iletir. İstek gövdesine ses/metin dosyası veya başka içerik ekleniyorsa bu veri de cihazdan çıkar. Her istekte kullanılan sağlayıcıyı, endpoint'i ve gönderilecek içeriği kontrol et. Müşteri, sanatçı, yayın veya etkinlik kayıtlarını ancak veri sahibi/işveren yetkisi ve uygulanabilir hukuki dayanak varsa gönder. Sağlayıcının güncel saklama, model eğitimi, bölgesel işleme ve silme koşullarını ayrıca incele. Arayüzdeki onay kutusu, üçüncü tarafın saklama politikasını değiştirmez veya hukuki izin yerine geçmez.
