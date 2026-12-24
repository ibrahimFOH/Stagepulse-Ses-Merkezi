// Stagepulse UI release 4.1.8
'use strict';
const $ = (id) => document.getElementById(id);
const routes = {
  admin:'Yönetim Merkezi',
  version:'4.1.8',
  home:'Ana sayfa', frequency:'Frekans bulucu', ear:'Kulak eğitimi', calculators:'Hesaplayıcılar', acoustics:'SPL / alan planı', systemplan:'Sahne ve ses-görüntü planı', patch:'Mikser kanal bağlantı raporu', rf:'Kablosuz frekans planı', distribution:'70/100 V hoparlör hattı', roommap:'Oda ses basınç seviyesi haritası', speaker:'Hoparlör ve sayısal sinyal işleme', wavelab:'Dalga / faz / gecikme laboratuvarı',
  rta:'Canlı RTA', protocol:'OSC / MIDI kontrolü', mixer:'Ses katmanı atölyesi', mixlab:'Sanal mikser laboratuvarı', videoacademy:'Video akademi', wav:'WAV kalite analizi', lufs:'LUFS normalizasyonu',
  cues:'Cue ve video notları', checklists:'Kontrol listeleri', docs:'Ders kılavuzları', pdf:'Öğrenci PDF kitaplığı',
  curriculum:'Eğitim dalları / usta yolu', student:'Öğrenci ilerlemesi', assistant:'AI / çalışma asistanı', account:'Hesap / lisans', settings:'Ayarlar ve gizlilik'
};
const progressModules = [
  ['frequency','Frekans ve nota'],
  ['ear','Kulak eğitimi'],
  ['calculators','Teknik hesaplar'],
  ['protocol','OSC / MIDI kontrolü'],
  ['acoustics','SPL ve alan planı'],
  ['rta','RTA ve ölçüm sınırları'],
  ['mixer','Çok katmanlı ses'],
  ['wav','WAV kalite kontrolü'],
  ['lufs','Loudness normalizasyonu'],
  ['cues','Cue planlama'],
  ['checklists','Saha kontrol listeleri'],
  ['docs','Ders kılavuzları'],
  ['sesin_temelleri','Sesin Temelleri'],
  ['sinyal_akisi_gain','Sinyal Akışı ve Gain Staging'],
  ['mikrofonlar','Mikrofonlar ve Sinyal Zinciri'],
  ['dijital_mikser','Dijital Mikser ve Routing'],
  ['eq','Ekolayzer (EQ) ve Filtreler'],
  ['dinamik_islemciler','Compressor, Gate ve Dinamikler'],
  ['efektler','Reverb, Delay ve Zaman Tabanlı Efektler'],
  ['pa_sistem','PA Sistemleri ve Hoparlör Temelleri'],
  ['sistem_hizalama','Sistem Tuning, Faz ve Zaman Hizalama'],
  ['monitor_iem','Monitör ve IEM Mühendisliği'],
  ['rf_kablosuz','RF, Kablosuz Mikrofon ve IEM'],
  ['dante_aglari','Dante ve Dijital Ses Ağları'],
  ['akustik_mekan','Akustik ve Mekân Ses Sistemleri'],
  ['spl_guvenlik','SPL Ölçümü ve İşitme Güvenliği'],
  ['sahne_operasyonu','Etkinlik ve Sahne Operasyonu'],
  ['kayit_daw','Kayıt Zinciri ve DAW'],
  ['miksaj','Miksaj Stratejisi ve Dengeleme'],
  ['mastering','Mastering ve Yayın Standartları'],
  ['ariza_teshis','Ekipman Bakımı ve Arıza Teşhisi'],
  ['teknik_dokumantasyon','Teknik Dokümantasyon ve Rider'],
  ['yazilimlar_uzak','Ses Mühendisliği Yazılımları ve İş Akışı'],
  ['elektronik_servis','Elektronik Temeller ve Teknik Servis'],
  ['yayincilik','Yayıncılık, Podcast ve Dijital Ses'],
  ['yapay_zeka','Yapay Zekâ ve Geleceğin Ses İş Akışları'],
  ['stage_power_distribution','Elektrik ve Sahne Güç Dağıtımı'],
  ['cable_build_testing','Kablo Yapımı, Lehimleme ve Test'],
  ['analog_console_advanced','Analog Mikser ve İleri Routing'],
  ['speaker_crossover_amp_subarray','Crossover, Amplifikatör Eşleştirme ve Sub-Array'],
  ['system_analyzer_transfer_tuning','Sistem Analizörü, Transfer Function ve Tuning'],
  ['line_array_rigging_safety','Line Array Kurulumu ve Rigging Güvenliği'],
  ['fixed_install_70v_100v','Sabit Tesisat ve 70/100 V Hat Sistemleri'],
  ['live_multitrack_pro_tools','Canlı Çok Kanallı Kayıt ve Pro Tools'],
  ['live_playback_click_cues','Canlı Playback, Click ve Cue Sistemleri'],
  ['backline_instrument_care','Backline Kurulumu ve Enstrüman Bakımı'],
  ['tour_production_budget','Tur Prodüksiyonu, Bütçe ve Müzik Sektörü'],
  ['critical_listening_reference_mix','Critical Listening ve Referans Miks Analizi'],
  ['stereo_miking_placement','Stereo Mikrofonlama ve Mikrofon Yerleşimi'],
  ['vocal_comping_tuning_layering','Vokal Comping, Tuning, Doubling ve Layering'],
  ['advanced_mix_automation','İleri Miks Otomasyonu'],
  ['mastering_loudness_delivery_qc','Mastering, Loudness ve Teslim QC'],
  ['wireless_workbench_coordination','Wireless Workbench ile RF Koordinasyonu'],
  ['wireless_antenna_distribution','Kablosuz Anten Seçimi, Yerleşimi ve Dağıtımı'],
  ['wireless_backup_frequencies','Yedek Frekans ve RF Acil Durum Planı'],
  ['wireless_network_management','Ağ Üzerinden Kablosuz Sistem Yönetimi'],
  ['wireless_battery_firmware','Kablosuz Sistemlerde Batarya ve Firmware Yönetimi'],
  ['wmas_advanced_wireless','WMAS ve İleri Kablosuz Ses Sistemleri']
]
const checklistData = {
  show:['Teknik rider, stageplot ve input list eşleştirildi.','Güç, topraklama ve kablo yolları yetkili ekipçe kontrol edildi.','Array/hoparlör donanımı ve rigging güvenliği kontrol edildi.','Konsol patch, phantom power ve sinyal akışı doğrulandı.','Ana PA, sub, fill, monitör ve IEM yolları ayrı test edildi.','RF taraması ve kablosuz koordinasyon kaydedildi.','Soundcheck ve sahne değişimleri ekipçe onaylandı.','Yedek mikrofon, DI, pil ve konsol sahnesi hazırlandı.','Güvenli ses seviyesi ve işitme koruması planlandı.','Etkinlik sonu kapatma ve arşivleme sorumlusu belirlendi.'],
  qc:['Dosya sürümü, format, kanal sayısı ve teslim standardı doğrulandı.','Başlangıç/bitiş, sessizlik ve tüm kanallar dinlendi.','Clipping, tıklama, uğultu, bozulma ve istenmeyen gürültü kontrol edildi.','Mono uyumu, polarite ve stereo alanı kontrol edildi.','Tonal denge, rezonans ve düşük frekans birikimi dinlendi.','Kompresyon artefaktları ve otomasyon kontrol edildi.','Peak/RMS ile teslim gerektiriyorsa LUFS/true-peak ayrı ölçüldü.','Son dışa aktarılan dosya yeniden açılıp dinlendi.'],
  recording:['Metin, özel adlar ve alternatif telaffuzlar hazırlandı.','Fan, HVAC, trafik ve oda yansımaları dinlendi.','Mikrofon mesafesi, açı, pop filtre ve shock mount kontrol edildi.','Örnekleme, bit derinliği ve giriş/çıkış yönlendirmesi eşleşti.','Normal ve yüksek ifadelerde gain/headroom doğrulandı.','Deneme kaydı ve oda tonu alındı.','Ham kaynak ve işlenmiş teslim ayrı saklandı.','Gürültü azaltma ve kompresyon artefaktları dinlendi.'],
  rf:['Bölge ve cihaz varyantının izinli frekans aralığı doğrulandı.','Ortam RF taraması kaydedildi.','Mikrofon ve IEM vericileri ortak koordinasyon planına eklendi.','Anten, dağıtıcı, kablo ve görüş hattı kontrol edildi.','Kanallar tek tek ve birlikte kesilme/girişim için test edildi.','Yedek frekans, cihaz ve pil planlandı.'],
  noise:['Kaynak, zaman aralığı ve etkilenen alan tanımlandı.','Cihaz modeli, kalibrasyon ve yöntem kaydedildi.','Mikrofon konumu, yüksekliği, süre ve çevre koşulları kaydedildi.','Ölçümler ile işitsel gözlemler ayrı yazıldı.','Oda yankısı ile dışarıdan ses geçişi ayırt edildi.','Mevzuat ve standart iddiaları güncel resmi kaynaktan doğrulandı.','İyileştirme sonrası aynı koşullarda tekrar ölçüm planlandı.']
};
const prompts = {
  live:'Canlı ses arızasını güvenli şekilde sınıflandır. Belirti, olası neden, en geri alınabilir test sırası ve durdurma koşulu başlıklarını kullan. Görmediğin ekipman ayarlarını uydurma.',
  wav:'Ses dosyasını yalnızca gerçekten ölçülen özelliklerle değerlendir. Format, sample peak, RMS, clipping riski, dinleme kontrolleri ve sınırlamaları ayrı belirt. Ölçülmemiş LUFS, true-peak veya dB SPL değeri üretme.',
  mix:'Miksi düşük frekans, orta alan netliği, üst frekans, stereo, transient/dinamik ve kaynak dengesi olarak değerlendir. En fazla beş öncelikli değişiklik öner; olası yan etkileri de yaz.',
  pa:'Hoparlör modeli, fiziksel mesafe, işlemci/preset, crossover, polarite ve ölçüm koşulları olmadan kesin ayar verme. Teorik hesap ile saha ölçümünü ayır. Güvenli ölçüm adımlarını sırala.',
  noise:'Ölçüm aracı, kalibrasyon, yer, saat, süre ve kaynak koşullarını raporla. Ölçülen bulguları hipotezlerden ayır. Mevzuat uygunluğu hakkında güncel resmi kaynak olmadan kesin hüküm verme.',
  speech:'Anlaşılabilirlik, telaffuz, vurgu, ritim, sibilans, tını sürekliliği ve artefaktları ayrı değerlendir. Ses dinlenmediyse yalnızca metinden ses kalitesi ölçülmüş gibi davranma.'
};
let activeRoute = 'home';
let apiReady = false;
let nativeInitStarted = false;
let appAuthorized = false;
let licenseGatePending = true;
let currentRole = 'guest';
let currentAccountContext = null;
let remoteProgress = {};
let teacherStudents = [];
let selectedTeacherStudentId = '';
let latestUpdateManifest = null;
let updateCheckInProgress = false;
let profiles = {};
let profilesLoaded = false;
let profilesLoadPromise = null;
let activeStudent = '';
let studentData = {completedModules:[], checklists:{}, cues:[]};
let lastWavReport = null;
let cueRows = [];
let audioContext = null;
let earTarget = 500;
let earRound = 0;
let earCorrect = 0;
let earAnswered = 0;
let eqTarget = 'low';
let eqBuffer = null;
let mixerTracks = [];
const AUDIO_MEMORY_PROFILE = (() => {
  const gib = Number(navigator.deviceMemory) || 0;
  const cores = Number(navigator.hardwareConcurrency) || 0;
  const low = (gib > 0 && gib <= 4) || (cores > 0 && cores <= 4) || (!gib && !cores);
  const high = gib >= 16 && cores >= 8;
  const mib = 1024 * 1024;
  if (low) return { label: "Düşük bellek", decoded: 128 * mib, render: 96 * mib, work: 256 * mib };
  if (high) return { label: "Yüksek bellek", decoded: 512 * mib, render: 320 * mib, work: 1024 * mib };
  return { label: "Dengeli", decoded: 256 * mib, render: 160 * mib, work: 512 * mib };
})();
const MAX_DECODED_AUDIO_BYTES = AUDIO_MEMORY_PROFILE.decoded;
const MAX_RENDER_AUDIO_BYTES = AUDIO_MEMORY_PROFILE.render;
const MAX_AUDIO_WORK_BYTES = AUDIO_MEMORY_PROFILE.work;
let lastMasterGainDb = 0;
let nextTrackId = 1;
let mixerAudioContext = null;
let mixerPreviewSource = null;
let videoObjectUrl = null;
let rtaPollTimer = 0;
let rtaRunning = false;
let rtaBusy = false;
let rtaGeneration = 0;
// Android WebView RTA kaynakları. Açıkça tanımlanmadıkları için ReferenceError oluşuyordu.
let browserRtaStream = null;
let browserRtaContext = null;
let browserRtaAnalyser = null;
let browserRtaTimeData = null;
let rtaCommandQueue = Promise.resolve();
let rtaLastTime = 0;
let rtaSampleRate = 0;
let rtaSplOffsetDb = null;
let rtaSplReferenceDb = null;
let rtaFftSize = 16384;
let rtaSmoothed = null;
let rtaPeak = null;
let rtaFreqs = [];
let rtaTraceHistory = [];
let rtaOptimizerHistory = [];
let rtaDeviceName = '';
let videoSceneMarkers = [];
let audioEvidenceData = null;
let soundLibraryIndex = [];
let pendingMixProject = null;
let editDraft = [];
let curriculumCatalog = null;
const curriculumQuizBank = {
 live_sound:[['Gain staging neyi amaçlar?',['Sinyal seviyelerini kırpılma olmadan uygun aralıkta tutmak','Tüm kanalları kırmızıya sürmek','Her girişte aynı kazancı kullanmak'],0],['Phantom power ne zaman açılır?',['Her XLR girişinde koşulsuz','Yalnızca ihtiyaç duyan uyumlu mikrofon/cihaz için kontrol edilerek','Hoparlör çıkışında'],1],['Soundcheck öncesi kritik güvenlik adımı hangisidir?',['Rigging ve güç güvenliğini yetkili ekiple kontrol etmek','PA’yı seyirciye bakmadan maksimuma almak','Kabloyu yük altında sökmek'],0]],
 rf_wireless:[['Frekans koordinasyonunda önce ne doğrulanır?',['Cihaz modeli, bölge ve izinli bant aralığı','Sadece cihazın rengi','Yalnızca pil markası'],0],['Drop-out teşhisinde iyi yaklaşım hangisidir?',['Rastgele frekans değiştirip bırakmak','Tarama, anten/koaksiyel kontrolü ve kayıtlı test','Gücü sürekli maksimum yapmak'],1],['RF planında yedek kanal neden gerekir?',['Girişim veya arıza halinde kontrollü geçiş için','Ses seviyesini artırmak için','Mikrofonu stereo yapmak için'],0]],
 pa_system:[['İki kaynak arasındaki delay nasıl belirlenmelidir?',['Sadece oda alanına bakarak','Mesafe/ölçüm ve sistem konfigürasyonuna göre doğrulayarak','Her zaman sıfır'],1],['SPL tahmininde hangi yaklaşım doğrudur?',['Varsayımları ve üretici verisini açıkça belirtip sahada doğrulamak','Alan m² değerinden kesin SPL çıkarmak','RTA dBFS değerini dB SPL kabul etmek'],0],['Limiter/preset seçimi neye dayanmalı?',['Üretici verisi ve sistem bileşenlerine','Rastgele internet ayarına','Yalnızca sub sayısına'],0]],
 studio_post:[['Teslim edilen ses dosyası için son kontrol nedir?',['Sadece dışa aktarma düğmesine basmak','Dosyayı yeniden açıp dinlemek ve QC yapmak','Kaynak oturumu silmek'],1],['Clipping neyi ifade eder?',['Sinyalin dijital tam ölçeği aşması/kırpılma oluşması','Her zaman doğru loudness','Stereo genişliği'],0],['Loudness hedefi nasıl seçilir?',['Her işte tek evrensel değer','Müşteri/platform teslim şartına göre','Dosya adına göre'],1]],
 spl_acoustics:[['Kalibre edilmemiş PC mikrofonu neyi kanıtlamaz?',['Göreli spektrum gösterebilir','Mutlak dB SPL ve standart uygunluğu','Ses girişinin varlığını'],1],['Ölçüm raporunda hangisi bulunmalı?',['Cihaz, kalibrasyon, yer, süre ve koşullar','Sadece en yüksek sayı','Yalnızca oda fotoğrafı'],0],['dB toplamı enerji kaynaklarında nasıl hesaplanır?',['Aritmetik ortalama','Enerji toplamı, logaritmik biçimde','Her zaman iki kat dB'],1]],
 digital_console:[['DCA genellikle ne yapar?',['Atanmış kanalların seviyelerini topluca kontrol eder','Her zaman fiziksel audio bus üretir','RF taraması yapar'],0],['Scene recall öncesi neden scope/safe kontrol edilir?',['İstenmeyen parametrelerin değişmesini önlemek için','Mikrofon frekansını değiştirmek için','Örnekleme hızını artırmak için'],0],['Show dosyası güvenli iş akışında nasıl yönetilir?',['Yedek alınır ve geri yükleme doğrulanır','Tek kopya tutulur','Dosya adı önemsizdir'],0]],
 speech_broadcast:[['Mix-minus ne sağlar?',['Uzak katılımcıya kendi sesinin geri beslemesini göndermemek','Tüm kanalları mute etmek','Loudness ölçmek'],0],['Konuşma kaydında ilk öncelik nedir?',['Mikrofon yerleşimi, oda ve temiz kayıt seviyesi','Her zaman ağır gürültü azaltma','Maksimum kompresyon'],0],['De-esser hangi sorunu hedefler?',['Sibilansın aşırılığını','Şebeke frekansını','Stereo fazını'],0]],
 maintenance:[['XLR mikrofon kablosu standart pin sayısı kaçtır?',['2','3','4'],1],['Arızalı kabloyu test etmeden önce ne yapılır?',['Güvenli şekilde sistemden ayırmak','Phantom açıkken uçları kısa devre etmek','Hoparlör çıkışına bağlamak'],0],['Hum/buzz teşhisinde doğru ilke hangisidir?',['Güvenli, adım adım izolasyon ve test','Toprak hattını rastgele kaldırmak','Şebeke panosunu yetkisiz açmak'],0]]
};


curriculumQuizBank.mix_mastering = [
 ['Gain staging hangi amaçla yapılır?',['Her kanalı kırmızıya sürmek','Sinyal zincirinde uygun seviye ve headroom korumak','Tüm kanalları aynı EQ ile işlemek'],1],
 ['Kompresörde attack süresi neyi etkiler?',['Sinyalin transient başlangıcının ne kadar hızlı yakalandığını','Dosyanın örnekleme hızını','Stereo kanal sayısını'],0],
 ['True Peak ile Sample Peak arasındaki temel fark nedir?',['Aynı ölçümün iki adı olması','True Peak örnekler arası tepeyi de tahmin eder','Sample Peak yalnızca LUFS ölçer'],1],
 ['Referans A/B karşılaştırmasında ilk yapılması gereken nedir?',['Ses seviyelerini eşlemek','Referansı daha yüksek çalmak','Master bus limiterini kapatmadan karar vermek'],0],
 ['Reverb predelay neyi etkiler?',['Kuru ses ile erken yansımaların başlangıç aralığını','Kompresör ratio değerini','WAV bit derinliğini'],0],
 ['Mono kontrolü neden yapılır?',['Stereo dosyayı küçültmek için','Faz iptali ve kaynak kaybını fark etmek için','LUFS hedefini yükseltmek için'],1],
 ['Gain reduction göstergesi neyi ifade eder?',['Uygulanan kazanç azaltımını','EQ merkez frekansını','Dosya örnek sayısını'],0],
 ['Premaster tesliminde hangisi önemlidir?',['Ham kaynakları silmek','Teslim formatı, headroom ve export aralığını doğrulamak','Her durumda limiter ile 0 dBFS yapmak'],1],
 ['De-esser hangi sorunu hedefler?',['Aşırı sibilansı','Alt frekans uğultusunu','Stereo faz farkını'],0],
 ['Loudness hedefi nasıl seçilmelidir?',['Her iş için sabit tek değer','Teslim şartı ve kullanım bağlamına göre','Sadece dalga biçiminin görünümüne göre'],1]
];

const extraCurriculumQuestions = {
 live_sound:[
  ['Compressor threshold neyi belirler?',['İşlemcinin ses dosyası adını','Sinyalin sıkıştırmaya girmeye başladığı seviyeyi','Mikrofonun polaritesini'],1],
  ['Make-up gain ne yapar?',['Sıkıştırma sonrası seviyeyi yükseltir','Attack süresini kapatır','Frekans taraması yapar'],0],
  ['Gain reduction göstergesi neyi gösterir?',['Uygulanan kazanç azaltımını','Mikrofon kapsül sıcaklığını','Kablo uzunluğunu'],0]
 ],
 rf_wireless:[
  ['Anten dağıtıcı seçerken ne kontrol edilir?',['Bant uyumu, port izolasyonu ve üretici şartları','Yalnızca rengi','Sadece pil voltajı'],0],
  ['Intermodülasyon riski hangi durumda artabilir?',['Birbirine uyumsuz/koordinasyonsuz RF taşıyıcılarında','Konsol faderları kapalıyken','XLR pin sayısı üçken'],0],
  ['IEM RF planında ne yapılmalıdır?',['Verici ve alıcıların uyumlu bantları koordine edilir','Tüm vericiler aynı frekansa konur','Antenler metal kutuya kapatılır'],0]
 ],
 pa_system:[
  ['Crossover ayarı neyi yönetir?',['Frekans bantlarının sistem bileşenlerine dağıtımını','Mikrofonun kayıt dosya adını','Kablosuz pil durumunu'],0],
  ['Sub polaritesi neden kontrol edilir?',['Crossover bölgesindeki birleşim ve iptalleri etkileyebildiği için','Dijital dosya boyutunu azaltmak için','Sahne ışığını eşlemek için'],0],
  ['Line array kapsamı hangi verilerle doğrulanır?',['Üretici verisi, geometri ve sahada ölçümle','Sadece kabin rengiyle','Yalnızca toplam watt sayısıyla'],0]
 ],
 studio_post:[
  ['Attack çok hızlı olduğunda ne olabilir?',['Transient başlangıcı bastırılabilir','Sample rate otomatik iki katına çıkar','Stereo dosya mono olur'],0],
  ['Noise floor neyi ifade eder?',['İstenen sinyal dışındaki arka plan gürültü seviyesini','Dosya adındaki karakter sayısını','EQ merkez frekansını'],0],
  ['De-esser hangi prensiple çalışır?',['Sibilans bandını algılayıp kontrollü azaltarak','Tüm basları kaldırarak','Stereo kanalları geciktirerek'],0]
 ],
 spl_acoustics:[
  ['dB SPL ölçümünde mikrofon kalibrasyonu neden önemlidir?',['Mutlak ses basıncı seviyesinin güvenilirliği için','FFT boyutunu seçmek için tek başına','Dosyayı MP3 yapmak için'],0],
  ['Ters kare yasası yaklaşımı hangi koşulda daha uygundur?',['Serbest alana yakın, noktasal kaynak varsayımında','Her odada ve her array konfigürasyonunda','Yalnızca kulaklıkla dinlerken'],0],
  ['RT60 hangi özelliği tanımlar?',['Ses enerjisinin 60 dB azalması için tahmini süreyi','Hoparlörün maksimum wattını','Mikrofonun RF kanalını'],0]
 ],
 digital_console:[
  ['Pre-fader AUX ne anlama gelir?',['Gönderim seviyesinin kanal faderından bağımsız olması','Her zaman post-EQ olması garantisi','DCA grubunun fiziksel çıkış olması'],0],
  ['PFL ne için kullanılır?',['Kanalı ana miks dışında ön dinlemek için','Hoparlör polaritesini çevirmek için','RF taraması başlatmak için'],0],
  ['Scene recall öncesi hangi adım güvenlidir?',['Recall scope ve safe parametrelerini kontrol etmek','Tüm çıkışları maksimuma almak','Yedeği silmek'],0]
 ],
 speech_broadcast:[
  ['Limiter ve compressor arasındaki temel fark genellikle nedir?',['Limiter daha yüksek oranlarla tepe seviyelerini daha sıkı sınırlar','Limiter sadece pan kontrolüdür','Compressor yalnızca stereo dosyada çalışır'],0],
  ['Room tone neden kaydedilir?',['Kurgu ve gürültü değerlendirmesi için oda arka planını belgelemek','Mikrofon frekansını değiştirmek','Kompresör ratio değerini ölçmek'],0],
  ['Loudness hedefi hangi kritere göre belirlenir?',['Teslim standardı ve platform şartlarına','Her zaman tek evrensel LUFS değerine','Dosyanın süresine tek başına'],0]
 ],
 maintenance:[
  ['XLR kablosunda pin 1 genel olarak ne taşır?',['Ekran/şase bağlantısı','Sağ kanal sinyali','Phantom anahtarı'],0],
  ['Phantom power açıkken kablo sökmeden önce ne yapılır?',['Güvenli prosedüre göre phantom kapatılır ve seviye düşürülür','Kablo uçları kısa devre edilir','Hoparlör çıkışı bağlanır'],0],
  ['Kablo arızasında ilk güvenli adım hangisidir?',['Sistemi güvenli duruma alıp kabloyu test cihazıyla kontrol etmek','Yük altındayken konnektörü açmak','Toprak pinini kesmek'],0]
 ]
};
for (const [track, questions] of Object.entries(extraCurriculumQuestions)) curriculumQuizBank[track].push(...questions);

function api() { return window.pywebview && window.pywebview.api ? window.pywebview.api : null; }
let mobileAccountCallId = 0;
function accountApi() {
 if (api()) return api();
 if (!window.StagepulseAndroid || typeof window.StagepulseAndroid.request !== 'function') return null;
 if (window.__stagepulseMobileAccountApi) return window.__stagepulseMobileAccountApi;
 window.__stagepulseMobileAccountPending = window.__stagepulseMobileAccountPending || new Map();
 window.__stagepulseAndroidResolve = (id, raw) => {
  const pending = window.__stagepulseMobileAccountPending.get(id);
  if (!pending) return;
  window.__stagepulseMobileAccountPending.delete(id);
  try {
   const result = JSON.parse(raw || '{}');
   if (result && result.__error) pending.reject(new Error(result.__error));
   else pending.resolve(result);
  } catch (error) { pending.reject(error); }
 };
 const call = (action, payload = {}) => new Promise((resolve, reject) => {
  const id = 'sesm_' + (++mobileAccountCallId);
  window.__stagepulseMobileAccountPending.set(id, { resolve, reject });
  try { window.StagepulseAndroid.request(action, JSON.stringify(payload), id); }
  catch (error) { window.__stagepulseMobileAccountPending.delete(id); reject(error); }
 });
 window.__stagepulseMobileAccountApi = {
  app_info: () => call('app_info'),
  auth_login: (email, password) => call('auth_login', { email, password }),
  auth_signup: (email, password, display_name) => call('auth_signup', { email, password, display_name }),
  auth_context: () => call('auth_context').then(result => result.context || result),
   auth_restore: () => call('auth_restore'),
  auth_logout: () => call('auth_logout'),
  license_activate: key => call('license_activate', { key }),
  admin_dashboard: () => call('admin_dashboard', { platform: 'android' }),
  education_request: (action, payload = {}) => call('education_request', { action, payload }),
  resolve_video_lfs_url: (oid, size) => call('resolve_video_lfs_url', { oid, size }),
  open_remote_pdf: url => call('open_remote_pdf', { url }),

  session_event: event_type => call('session_event', { event_type, platform: 'android' }),
  store_get: () => call('store_get'),
  store_update: payload => call('store_update', payload),
  purchase_submit: payload => call('purchase_submit', payload),
  purchase_list: () => call('purchase_list'),
  purchase_review: (purchase_id, decision, admin_note) => call('purchase_review', { purchase_id, decision, admin_note }),
  license_create: (label, plan_code, max_activations, expires_days, customer_name, customer_email, payment_method, payment_status, amount, currency, payment_reference, bundle_code, customer_phone) =>
   call('license_create', { label, plan_code, max_activations, expires_days, customer_name, customer_email, payment_method, payment_status, amount, currency, payment_reference, bundle_code, customer_phone }),
  license_list: () => call('license_list'),
  license_activations: license_id => call('license_activations', { license_id }),
  license_payment_update: (license_id, payment_status) => call('license_payment_update', { license_id, payment_status }),
  license_revoke: license_id => call('license_revoke', { license_id }),
  teacher_students: () => call('teacher_students'),
  student_application_update: (student_user_id, application_status, application_note) => call('student_application_update', { student_user_id, application_status, application_note }),
  student_progress: student_user_id => call('progress_get', { student_user_id: student_user_id || '' }),
  teacher_mark_progress: (student_user_id, module_id, completed, teacher_note) =>
   call('progress_mark', { student_user_id, module_id, completed, teacher_note }),
  ai_chat: (provider, model, api_key, prompt, endpoint) => call('ai_chat', { provider, model, api_key, prompt, endpoint, consent: $('aiConsent').checked }),
  check_updates: () => call('check_updates'),
  install_update: manifest => call('install_update', { manifest: typeof manifest === 'string' ? manifest : JSON.stringify(manifest) }),
  open_website: page => {
   const url = page === 'support' ? 'https://stagepulse.com.tr/destek/' : 'https://stagepulse.com.tr/';
   window.open(url, '_blank', 'noopener');
  }
 };
 return window.__stagepulseMobileAccountApi;
}
function enqueueRtaCommand(task){const next=rtaCommandQueue.then(task,task);rtaCommandQueue=next.catch(()=>{});return next;}
function setStatus(message) { $('footerStatus').textContent = message; $('connectionText').textContent = message; }
function fmt(value, digits=2) { return Number(value).toLocaleString('tr-TR',{minimumFractionDigits:digits,maximumFractionDigits:digits}); }
function safeText(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function downloadBlob(blob, filename) {
 if(window.StagepulseAndroid&&typeof window.StagepulseAndroid.saveBase64File==='function'){
  if(blob.size>18*1024*1024){setStatus('Dosya 18 MiB sınırını aşıyor. Daha kısa içerik dışa aktar veya masaüstü uygulamasını kullan.');return;}
  const reader=new FileReader();
  reader.onload=()=>{try{const data=String(reader.result||'').split(',')[1]||'';const ok=window.StagepulseAndroid.saveBase64File(filename,blob.type||'application/octet-stream',data);setStatus(ok?'Dosya İndirilenler/Stagepulse klasörüne kaydedildi.':'Dosya Android depolamasına kaydedilemedi.');}catch(err){setStatus('Dosya kaydedilemedi: '+(err.message||String(err)));}};
  reader.onerror=()=>setStatus('Dışa aktarım dosyası okunamadı.');
  reader.readAsDataURL(blob);return;
 }
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function setPage(route) {
  if (!routes[route]) route='home';
  if (route==='admin' && currentRole!=='owner') route='account';
  if (!appAuthorized && currentRole !== 'owner' && route !== 'account') route='account';
  if (activeRoute==='rta' && route!=='rta') stopRta();
  if (activeRoute==='wavelab' && route!=='wavelab') window.StagepulseWaveLabStop?.();
  activeRoute=route;
  setMobileMenu(false);
  document.querySelectorAll('.page').forEach(page=>page.classList.toggle('active',page.dataset.page===route));
  if (route==='wavelab') window.requestAnimationFrame(()=>window.StagepulseWaveLabRefresh?.());
  document.querySelectorAll('.nav-item').forEach(btn=>btn.classList.toggle('active',btn.dataset.route===route));
  $('pageHeading').textContent=routes[route];
  if (route==='docs') loadDocs();
  if (route==='student') { ensureProfilesLoaded().catch(()=>{}); refreshProfiles(); }
  if (route==='checklists') renderChecklist();
  if (route==='cues') renderCueRows();
  if (route==='rta') { drawRtaPlaceholder(); refreshRtaDevices(); }
  if (route==='acoustics') requestAnimationFrame(()=>{try{drawSplCoverageMaps();}catch(err){const el=$('splMapSummary');if(el)el.textContent='Harita hesaplanamadı: '+err.message;}});
  if (route==='settings') loadAppInfo();
  if (route==='account') refreshAccountUi();
  if (route==='admin') loadAdminCenter();
  if (route==='student') { renderStudentModules(); if (currentRole==='student') refreshStudentProgress().catch(()=>{}); }
  if (route==='pdf') { loadStudentPdfs(); setStatus('Öğrenci PDF kitaplığı açıldı. PDF dosyaları cihazın görüntüleyicisinde açılır.'); }
  if (route==='curriculum') { initCurriculumDownloads(); loadCurriculumWorkshop().catch(err=>{const el=$('curriculumTrackDetails');if(el)el.textContent='Eğitim kataloğu yüklenemedi: '+err.message;}); }
  if (route==='frequency') setStatus('Frekans Bulucu: tamamen yerel.');
  if (route==='mixer') renderTracks();
}
document.addEventListener('click', e => { const btn=e.target.closest('[data-route]'); if(btn) setPage(btn.dataset.route); });
function setMobileMenu(open){
 document.body.classList.toggle('mobile-menu-open',!!open);
 const toggle=$('mobileMenuToggle');
 if(toggle)toggle.setAttribute('aria-expanded',String(!!open));
}
$('mobileMenuToggle')?.addEventListener('click',()=>setMobileMenu(!document.body.classList.contains('mobile-menu-open')));
$('mobileMenuClose')?.addEventListener('click',()=>setMobileMenu(false));
$('mobileMenuBackdrop')?.addEventListener('click',()=>setMobileMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMobileMenu(false);});

window.addEventListener('online',()=>{ $('runtimeBadge').innerHTML='<i></i>İnternet erişimi var'; setStatus('İnternet erişimi var · yerel araçlar çalışmaya devam ediyor'); });
window.addEventListener('online',()=>{window.setTimeout(()=>checkForUpdates(true),1200);});
window.addEventListener('offline',()=>{ $('runtimeBadge').innerHTML='<i></i>Çevrimdışı'; setStatus('Çevrimdışı · temel araçlar kullanılabilir'); });

async function loadCurriculumWorkshop(){
 if(!curriculumCatalog){const r=await fetch('../egitim_paketleri/stagepulse_egitim_katalogu_v1.json');if(!r.ok)throw new Error('Katalog HTTP '+r.status);curriculumCatalog=await r.json();}
 const sel=$('curriculumTrackSelect'); if(!sel)return;
 if(!sel.dataset.bound){sel.dataset.bound='1';sel.addEventListener('change',renderCurriculumWorkshop);$('saveCurriculumPractice').addEventListener('click',saveCurriculumPractice);$('curriculumQuizButton').addEventListener('click',renderCurriculumQuiz);}
 if(!sel.dataset.trackCardsBound){sel.dataset.trackCardsBound='1';document.querySelectorAll('[data-select-track]').forEach(button=>button.addEventListener('click',()=>{sel.value=button.dataset.selectTrack;renderCurriculumWorkshop();$('curriculumTrackDetails').scrollIntoView({behavior:'smooth',block:'start'});}));}
 renderCurriculumWorkshop();
}
function renderCurriculumWorkshop(){
 const id=$('curriculumTrackSelect').value, track=curriculumCatalog?.tracks?.find(x=>x.id===id); if(!track)return;
 const saved=(studentData.practiceTasks||{})[id]||{};
 const workflow=Array.isArray(track.workflow)?`<details class="panel"><summary>12 aşamalı Mix-to-Master iş akışı</summary><ol>${track.workflow.map(x=>`<li><strong>${safeText(x.title)}</strong><p>${safeText(x.action)}</p></li>`).join('')}</ol></details>`:'';
 const cards=Array.isArray(track.cards)?`<details class="panel"><summary>72 uygulama kartı</summary><div class="checklist-items">${track.cards.map(x=>`<details class="panel"><summary>${safeText(x.id)} · ${safeText(x.stage)} · ${safeText(x.title)}</summary><p><strong>Temel ilke:</strong> ${safeText(x.principle)}</p><p><strong>Uygulama:</strong> ${safeText(x.practice)}</p><p><strong>Kontrol:</strong> ${safeText(x.verification)}</p></details>`).join('')}</div></details>`:'';
 const problems=Array.isArray(track.problems)?`<details class="panel"><summary>40 belirti ve çözüm dizini</summary><div class="checklist-items">${track.problems.map(x=>`<details class="panel"><summary>${safeText(x.id)} · ${safeText(x.symptom)}</summary><p><strong>Olası nedenler:</strong> ${safeText(x.possible_causes)}</p><p><strong>Teşhis:</strong> ${safeText(x.diagnosis)}</p><p><strong>İlk müdahale:</strong> ${safeText(x.first_action)}</p></details>`).join('')}</div></details>`:'';
 const refs=Array.isArray(track.references)?`<details class="panel"><summary>Ücretsiz kaynaklar ve lisans bilgileri</summary><ul>${track.references.map(x=>`<li><a href="${safeText(x.url)}" target="_blank" rel="noopener">${safeText(x.name)}</a> · ${safeText(x.license)} · ${safeText(x.status)}<p>${safeText(x.use)}</p></li>`).join('')}</ul></details>`:'';
 $('curriculumTrackDetails').innerHTML=`<h3>${safeText(track.name)}</h3><p>${safeText(track.audience)}</p><strong>Modüller</strong><ol>${track.modules.map(x=>`<li>${safeText(x)}</li>`).join('')}</ol><strong>Uygulama görevleri</strong><div class="checklist-items">${track.practicals.map((x,i)=>`<label class="check-item"><input type="checkbox" data-practice-task="${i}" ${saved[i]?'checked':''}><span>${safeText(x)}</span></label>`).join('')}</div>${workflow}${cards}${problems}${refs}<div class="notice"><strong>Usta onay kapısı</strong><span>${safeText(track.master_gate)}</span></div>`;
 $('curriculumEvidence').value=saved.evidence||'';
}
async function saveCurriculumPractice(){
 const id=$('curriculumTrackSelect').value;studentData.practiceTasks=studentData.practiceTasks||{};const checks={};$('curriculumTrackDetails').querySelectorAll('[data-practice-task]').forEach(x=>checks[x.dataset.practiceTask]=x.checked);checks.evidence=$('curriculumEvidence').value.trim();studentData.practiceTasks[id]=checks;
 if(activeStudent){try{await saveStudentProfile(false);$('curriculumTrackDetails').insertAdjacentHTML('beforeend','<p class="feedback">Kişisel çalışma profiline kaydedildi.</p>');}catch(e){$('curriculumTrackDetails').insertAdjacentHTML('beforeend',`<p class="feedback">Yerel profil kaydı başarısız: ${safeText(e.message)}</p>`);}}
 else {$('curriculumTrackDetails').insertAdjacentHTML('beforeend','<p class="feedback">Bu oturumda tutuldu. Kalıcı yerel kayıt için Öğrenci ilerlemesi bölümünden profil oluşturup kaydet.</p>');}
}
function fisherYates(items){const shuffled=items.slice();for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}return shuffled;}
function renderCurriculumQuiz(){
 const id=$('curriculumTrackSelect').value, pool=curriculumQuizBank[id]||[], qs=fisherYates(pool).slice(0,5);const host=$('curriculumQuizArea');if(qs.length<5){host.textContent='Bu dal için beş geçerli soru bulunamadı.';host.classList.remove('hidden');return;}
 host.classList.remove('hidden');host.innerHTML=`<h3>${safeText($('curriculumTrackSelect').selectedOptions[0].textContent)} · Bilgi testi</h3><form id="curriculumQuizForm">${qs.map((q,i)=>`<fieldset class="panel"><legend>${i+1}. ${safeText(q[0])}</legend>${q[1].map((a,j)=>`<label class="check-item"><input type="radio" name="cq${i}" value="${j}" required><span>${safeText(a)}</span></label>`).join('')}</fieldset>`).join('')}<button class="btn btn-gold" type="submit">Testi değerlendir</button></form><div id="curriculumQuizResult" class="report-box">Beş soruyu yanıtla. Bu test yalnızca ön değerlendirmedir.</div>`;
 host.querySelector('#curriculumQuizForm').addEventListener('submit',e=>{e.preventDefault();let score=0;qs.forEach((q,i)=>{const v=host.querySelector(`input[name="cq${i}"]:checked`);if(v&&Number(v.value)===q[2])score++;});const pass=score===qs.length;host.querySelector('#curriculumQuizResult').textContent=`Sonuç: ${score}/${qs.length}. ${pass?'Bu kısa ön testi geçtin. Uygulama sınavı ve öğretmen onayı yine gereklidir.':'Başarısız maddeleri ders kılavuzundan tekrar et ve testi yeniden çöz.'}`;const again=document.createElement('button');again.className='btn btn-secondary';again.type='button';again.textContent='Yeni soru seti';again.addEventListener('click',renderCurriculumQuiz);host.querySelector('#curriculumQuizResult').after(again);});
}
function initCurriculumDownloads(){
 const json=$('downloadCurriculumJson'); if(json&&!json.dataset.bound){json.dataset.bound='1';json.addEventListener('click',()=>{const a=document.createElement('a');a.href='/assets/egitim_paketleri/stagepulse_egitim_katalogu_v1.json';a.download='Stagepulse_Egitim_Katalogu.json';document.body.appendChild(a);a.click();a.remove();});}

}

// Stagepulse Academy video lesson library.
'use strict';
const STAGEPULSE_VIDEO_CATALOG_PATH = 'video_lessons.json';
const STAGEPULSE_VIDEO_CATALOG_REMOTE = 'https://raw.githubusercontent.com/ibrahimFOH/Stagepulse-Ses-Merkezi/main/windows/ui/video_lessons.json';
const STAGEPULSE_VIDEO_RAW_BASE = 'https://raw.githubusercontent.com/ibrahimFOH/Stagepulse-Ses-Merkezi/main/';
let stagepulseVideoLessons = [];
let stagepulseVideoBucket = 'github-lfs';
let stagepulseSelectedVideoLesson = '';

function stagepulseVideoEl(id) { return document.getElementById(id); }
function stagepulseVideoSafe(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
async function stagepulseFetchVideoCatalog(url) {
  const response = await fetch(url, {cache:'no-store'});
  if (!response.ok) throw new Error('Video kataloğu alınamadı (HTTP '+response.status+').');
  const catalog = await response.json();
  if (!catalog || catalog.version !== '1.0.0' || catalog.bucket !== 'github-lfs' ||
      catalog.playback !== 'github-lfs-batch-range' || !Array.isArray(catalog.lessons) || catalog.lessons.length !== 20) {
    throw new Error('Video kataloğu biçimi geçersiz; Git LFS Batch akışı ve 20 ders bekleniyor.');
  }
  if (catalog.lessons.some(x => !x || !/^[a-z0-9_]+$/.test(String(x.id || '')) ||
      !/^videos\/[A-Za-z0-9_.-]+\.mp4$/.test(String(x.storage_path || '')) ||
      !/^[a-f0-9]{64}$/.test(String(x.lfs_oid || '')) ||
      !Number.isSafeInteger(x.lfs_size) || x.lfs_size < 16)) {
    throw new Error('Video kataloğunda güvenli olmayan yol veya geçersiz Git LFS kimliği/boyutu var.');
  }
  return catalog;
}
async function stagepulseLoadVideoCatalog() {
  let catalog;
  try {
    catalog = await stagepulseFetchVideoCatalog(STAGEPULSE_VIDEO_CATALOG_REMOTE);
  } catch (remoteError) {
    try {
      catalog = await stagepulseFetchVideoCatalog(STAGEPULSE_VIDEO_CATALOG_PATH);
      const status = stagepulseVideoEl('videoLessonStatus');
      if (status) status.textContent = 'GitHub kataloğuna erişilemedi; paketteki katalog kullanılıyor.';
    } catch (localError) {
      throw new Error('GitHub ve yerel ders kataloğu okunamadı. '+localError.message);
    }
  }
  stagepulseVideoBucket = catalog.bucket;
  stagepulseVideoLessons = catalog.lessons;
  stagepulseRenderVideoLessons();
}
async function stagepulseVideoUrl(lesson) {
  if (!lesson || !/^[a-f0-9]{64}$/.test(String(lesson.lfs_oid || '')) ||
      !Number.isSafeInteger(lesson.lfs_size) || lesson.lfs_size < 16) {
    throw new Error('Video LFS kimliği veya boyutu geçersiz.');
  }
  for (let attempt = 0; attempt < 40; attempt++) {
    const bridge = api() || (typeof accountApi === 'function' ? accountApi() : null);
    if (bridge && typeof bridge.resolve_video_lfs_url === 'function') {
      const result = await bridge.resolve_video_lfs_url(lesson.lfs_oid, lesson.lfs_size);
      if (!result || result.ok !== true || !result.url) throw new Error('Git LFS güvenli video bağlantısı döndürmedi.');
      return result.url;
    }
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error('Yerel video bağlantısı hazır değil. Uygulamayı kapatıp yeniden aç.');
}
function stagepulseRenderVideoLessons() {
  const list = stagepulseVideoEl('videoLessonList');
  if (!list) return;
  const readyNode = stagepulseVideoEl('videoAcademyReadyCount');
  if (readyNode) readyNode.textContent = 'İsteğe bağlı yükleme';
  const count = stagepulseVideoEl('videoAcademyCount');
  if (count) count.textContent = stagepulseVideoLessons.length+' ders';
  list.innerHTML = stagepulseVideoLessons.map((lesson,index) => {
    const selected = lesson.id === stagepulseSelectedVideoLesson;
    return '<button type="button" class="video-lesson-item'+(selected?' active':'')+'" data-video-lesson="'+stagepulseVideoSafe(lesson.id)+'">'+
      '<strong>'+String(index+1).padStart(2,'0')+'. '+stagepulseVideoSafe(lesson.title)+'</strong>'+
      '<small>Git LFS’den aç</small></button>';
  }).join('');
  list.querySelectorAll('[data-video-lesson]').forEach(button => button.addEventListener('click', () => stagepulseSelectVideoLesson(button.dataset.videoLesson)));
}
async function stagepulseSelectVideoLesson(id) {
  const lesson = stagepulseVideoLessons.find(x => x.id === id);
  if (!lesson) return;
  stagepulseSelectedVideoLesson = id;
  const index = stagepulseVideoLessons.indexOf(lesson);
  const title = stagepulseVideoEl('videoLessonTitle');
  const order = stagepulseVideoEl('videoLessonOrder');
  const duration = stagepulseVideoEl('videoLessonDuration');
  const description = stagepulseVideoEl('videoLessonDescription');
  const status = stagepulseVideoEl('videoLessonStatus');
  const player = stagepulseVideoEl('videoLessonPlayer');
  if (title) title.textContent = lesson.title;
  if (order) order.textContent = 'DERS '+String(index+1).padStart(2,'0');
  if (duration) duration.textContent = lesson.duration_seconds ? Math.round(lesson.duration_seconds/60)+' dakika' : 'Tam ders';
  if (description) description.textContent = lesson.description || '';
  if (player) {
    player.pause();
    player.removeAttribute('src');
    player.load();
    player.onerror = () => {
      if (status && stagepulseSelectedVideoLesson === id) status.textContent = 'MP4 akışı yüklenemedi. Bağlantıyı kontrol edip yeniden dene.';
    };
    player.onloadedmetadata = () => {
      if (status && stagepulseSelectedVideoLesson === id) {
        const minutes = Number.isFinite(player.duration) ? Math.round(player.duration/60) : 0;
        if (duration && minutes > 0) duration.textContent = minutes+' dakika';
        status.textContent = 'Gerçek MP4 akışı yüklendi. Oynat düğmesine basarak dersi başlat.';
      }
    };
  }
  if (status) status.textContent = 'Git LFS güvenli video bağlantısı hazırlanıyor…';
  stagepulseRenderVideoLessons();
  try {
    const url = await stagepulseVideoUrl(lesson);
    if (stagepulseSelectedVideoLesson !== id) return;
    if (!player) throw new Error('Video oynatıcı ekranı bulunamadı.');
    player.src = url;
    player.load();
    if (status) status.textContent = 'Git LFS üzerinden video akışı bağlandı; MP4 metadata bekleniyor.';
  } catch (error) {
    if (status && stagepulseSelectedVideoLesson === id) status.textContent = 'Video bağlantısı kurulamadı: '+(error.message || String(error));
  }
}
function stagepulseInitVideoAcademy() {
  const retry = stagepulseVideoEl('videoLessonRetry');
  if (retry) retry.addEventListener('click', () => {
    const lesson = stagepulseVideoLessons.find(x => x.id === stagepulseSelectedVideoLesson);
    if (lesson) stagepulseSelectVideoLesson(lesson.id);
  });
  stagepulseLoadVideoCatalog().then(() => {
    if (stagepulseVideoLessons.length) stagepulseSelectVideoLesson(stagepulseVideoLessons[0].id);
  }).catch(error => {
    const status = stagepulseVideoEl('videoLessonStatus');
    if (status) status.textContent = 'Video akademi başlatılamadı: '+error.message;
  });
}


function initShell(){
  const wave=$('heroWave'); if(wave&&!wave.children.length){for(let i=0;i<47;i++){const b=document.createElement('span');b.style.height=(8+Math.abs(Math.sin(i*.47)*Math.cos(i*.17))*34)+'px';wave.appendChild(b);}}
  $('runtimeBadge').innerHTML=`<i></i>${navigator.onLine?'Yerel motor':'Çevrimdışı'}`;
  setStatus('Yerel çalışma alanı hazır.');
  stagepulseInitVideoAcademy();initCalculators();initAcoustics();initEarTraining();initMixer();initRtaControls();initWav();initLufs();initCues();initChecklists();initStudent();initDocs();initAssistant();initAccount();initAdminCenter();initSettings();
  try { window.StagepulseFirstPartyTools?.initAll(); }
  catch (error) { console.error('Stagepulse mühendislik araçları başlatılamadı:', error); setStatus('Bazı saha araçları başlatılamadı.'); }
  if(api() || accountApi()) { apiReady=!!api(); initializeNativeData(); }
  else { $('settingsInfo').textContent='Yerel geliştirme/önizleme modu. Dosya seçme, profil saklama ve masaüstü normalizasyonu ana uygulama köprüsü olmadan devre dışıdır.'; }
  updateHomeMetrics();
}
window.addEventListener('DOMContentLoaded',initShell);
window.addEventListener('pywebviewready',()=>{apiReady=true;initializeNativeData();});
async function initializeNativeData(){
  if(nativeInitStarted || (!api() && !accountApi()))return;
  const nativeApi = api() || accountApi();
  nativeInitStarted = true;
  setPage('account');
  try { await ensureProfilesLoaded(); }
  catch(err) { setStatus('Profil deposu okunamadı. Veriler sıfırlanmadı: '+err.message); }
  try {
    if (typeof nativeApi.auth_restore === 'function') {
      const restored = await nativeApi.auth_restore();
      if (restored && restored.authenticated && restored.context) applyAccountContext(restored.context);
    }
  } catch (err) {
    // Preserve the encrypted refresh token on transient network failures.
    setStatus('Kayıtlı hesap çevrimiçi doğrulanamadı; yerel araçlar kullanılabilir. ' + String(err.message || err).slice(0, 160));
  }
  try {
    const info = await nativeApi.app_info();
    const cached = info && info.cached_license;
    if (cached && cached.active) appAuthorized = true;
  } catch (_) { /* Lisans önbelleği çevrimdışı doğrulamada kullanılır. */ }
  if(licenseGatePending){licenseGatePending=false;setPage(appAuthorized?'home':'account');}
  loadAppInfo();
  refreshAccountUi();
  window.setTimeout(()=>checkForUpdates(true),1800);
}

// --- Teknik hesaplar ---
function val(id){return Number($(id).value)}
const AcousticMath=window.StagepulseAcousticMath;
function showCalcError(id,err){$(id).textContent='Hesaplanamadı: '+(err&&err.message||String(err));}
function initCalculators(){
 $('fromDbU').addEventListener('click',()=>{try{const d=val('dbuInput');if(!Number.isFinite(d)||Math.abs(d)>200)throw new Error('dBu -200 ile +200 arasında olmalı.');$('vrmsInput').value=(.775*Math.pow(10,d/20)).toPrecision(6);$('dbuResult').textContent=`${fmt(d,1)} dBu = ${fmt(val('vrmsInput'),4)} Vrms`;}catch(e){showCalcError('dbuResult',e);}});
 $('fromVrms').addEventListener('click',()=>{try{const v=val('vrmsInput');if(!(v>0)||v>1e8)throw new Error('Vrms 0 ile 100.000.000 arasında olmalı.');const d=20*Math.log10(v/.775);$('dbuInput').value=d.toFixed(3);$('dbuResult').textContent=`${fmt(v,4)} Vrms = ${fmt(d,2)} dBu`;}catch(e){showCalcError('dbuResult',e);}});
 $('sumDb').addEventListener('click',()=>{try{const a=val('dbA'),b=val('dbB');if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>300||Math.abs(b)>300)throw new Error('Her iki seviye -300 ile +300 dB arasında sonlu olmalı.');$('dbSumResult').textContent=fmt(AcousticMath.dbSum([a,b]),2)+' dB';}catch(e){showCalcError('dbSumResult',e);}});
 $('calcDelay').addEventListener('click',()=>{try{const d=val('distanceM'),c=val('soundSpeed');if(!Number.isFinite(d)||d<0||d>10000||!Number.isFinite(c)||c<250||c>380)throw new Error('Mesafe 0-10000 m, ses hızı 250-380 m/s olmalı.');$('delayResult').textContent=fmt(d/c*1000,2)+' ms';}catch(e){showCalcError('delayResult',e);}});
 $('calcEndfire').addEventListener('click',()=>{try{const v=AcousticMath.wavelength(val('efFreq'),val('efSpeed'));$('endfireResult').textContent=`λ = ${fmt(v.wavelengthM,3)} m · λ/4 = ${fmt(v.quarterWaveM,3)} m · λ/2 = ${fmt(v.halfWaveM,3)} m · periyot = ${fmt(v.periodMs,3)} ms. ${v.note}`;}catch(e){showCalcError('endfireResult',e);}});
 const ohm=(parallel)=>{try{const a=val('ohmA'),b=val('ohmB');if(!(a>0&&b>0)||a>100000||b>100000)throw new Error('Her iki empedans 0-100000 Ω arasında pozitif olmalı.');const r=parallel?(a*b)/(a+b):a+b;$('ohmResult').textContent=`${parallel?'Paralel':'Seri'} eşdeğer: ${fmt(r,2)} Ω (ideal direnç varsayımı)`;}catch(e){showCalcError('ohmResult',e);}};
 $('ohmSeries').addEventListener('click',()=>ohm(false));$('ohmParallel').addEventListener('click',()=>ohm(true));
 $('calcBpm').addEventListener('click',()=>{const bpm=val('bpm'),div=val('noteDivision');$('bpmResult').textContent=Number.isFinite(bpm)&&bpm>=1&&bpm<=400&&div>0?fmt(60000/bpm*div,2)+' ms':'BPM 1-400, nota bölümü pozitif olmalı.';});
 $('calcNote').addEventListener('click',()=>{const n=val('noteName'),a=val('referenceA');if(!Number.isInteger(n)||n<0||n>127||!Number.isFinite(a)||a<400||a>480){$('noteResult').textContent='MIDI numarası 0-127 tam sayı, referans A4 400-480 Hz olmalı.';return;}const hz=a*Math.pow(2,(n-69)/12);const noteNames=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];$('noteResult').textContent=`${noteNames[n%12]}${Math.floor(n/12)-1} · ${fmt(hz,2)} Hz`;});
 $('calcModes').addEventListener('click',()=>{try{const modes=AcousticMath.axialModes(val('roomLength'),val('roomWidth'),val('roomHeight'),343,4);$('roomResult').textContent='Dikdörtgen oda için yaklaşık eksenel modlar (ölçüm değil):\n'+modes.map(m=>`${fmt(m.frequencyHz,1)} Hz · ${m.axis} · n=${m.order} · ${fmt(m.dimensionM,2)} m`).join('\n');}catch(e){showCalcError('roomResult',e);}});
}

function initAcoustics(){
 let lastFarthestDistance=null,lastAudienceVolume=null,lastEquivalentAbsorption=null,mapFrame=0;
 const redrawMap=()=>{
  if(activeRoute!=='acoustics')return;
  if(mapFrame)cancelAnimationFrame(mapFrame);
  mapFrame=requestAnimationFrame(()=>{
   mapFrame=0;
   const root=$('splMap2d')?.closest('.spl-visual-grid');
   if(!root||root.getBoundingClientRect().width<32)return;
   try{drawSplCoverageMaps();}catch(err){const el=$('splMapSummary');if(el)el.textContent='Harita hesaplanamadı: '+err.message;}
  });
 };
 ['splReferenceLevel','splReferenceDistance','splSourceCount','audienceWidth','audienceDepth','audienceHeight','speakerCoverageAngle'].forEach(id=>$(id).addEventListener('input',()=>{redrawMap();if(splEquipment.length){const p=splMapParams();splEquipment.forEach(e=>{e.x=Math.max(-p.width/2,Math.min(p.width/2,e.x));e.y=Math.max(0,Math.min(p.depth,e.y));});saveSplEquipment();renderSplEquipment();}}));
 window.addEventListener('resize',redrawMap,{passive:true});
 window.visualViewport?.addEventListener('resize',redrawMap,{passive:true});
 const mapRoot=$('splMap2d')?.closest('.spl-visual-grid');
 if(mapRoot&&'ResizeObserver'in window){
  const observer=new ResizeObserver(redrawMap);
  observer.observe(mapRoot);
 }

 initSplEquipmentEditor();
 $('useFarDistance').addEventListener('click',()=>{if(lastFarthestDistance!==null){$('splTargetDistance').value=lastFarthestDistance.toFixed(2);setStatus('Alan planındaki uzak köşe mesafesi SPL hedef mesafesine aktarıldı; varsayımları yeniden kontrol et.');}});
 $('useAudienceVolume').addEventListener('click',()=>{if(lastAudienceVolume!==null){$('rt60Volume').value=lastAudienceVolume.toFixed(1);setStatus('Alan planındaki hacim Sabine hesabına aktarıldı; soğurma alanını doğrula.');}});
 $('calcSplDistance').addEventListener('click',()=>{try{const r=AcousticMath.distanceSpl(val('splReferenceLevel'),val('splReferenceDistance'),val('splTargetDistance'),val('splSourceCount'));$('splDistanceResult').textContent=`Tek kaynak kestirimi: ${fmt(r.singleSourceDbSpl,2)} dB SPL\n${val('splSourceCount')} eşit kaynak için enerji toplamı kestirimi: ${fmt(r.combinedEnergyEstimateDbSpl,2)} dB SPL\nMesafe düzeltmesi: ${fmt(r.distanceCorrectionDb,2)} dB · kaynak toplamı: +${fmt(r.sourceCountEnergyCorrectionDb,2)} dB\nVarsayımlar: ${r.assumptions.join(' ')}`;redrawMap();}catch(e){showCalcError('splDistanceResult',e);}});
 $('calcAudienceArea').addEventListener('click',()=>{try{const r=AcousticMath.areaPlan(val('audienceWidth'),val('audienceDepth'),val('audienceHeight'),val('speakerCoverageAngle'));lastFarthestDistance=r.farthestCornerDistanceM;lastAudienceVolume=r.volumeM3;$('useFarDistance').disabled=false;$('useAudienceVolume').disabled=false;$('audienceAreaResult').textContent=`Alan: ${fmt(r.areaM2,1)} m²\nYaklaşık hacim: ${fmt(r.volumeM3,1)} m³\nÖn kenar merkezi kabulüyle uzak köşe: ${fmt(r.farthestCornerDistanceM,2)} m\nArka kenarda ideal açı genişliği: ${fmt(r.idealWidthAtRearM,2)} m\nGeometrik genişlik oranı: ${fmt(r.idealWidthCoveragePercent,1)}%\n${r.assumptions.join(' ')}`;redrawMap();}catch(e){showCalcError('audienceAreaResult',e);}});
 $('calcRt60').addEventListener('click',()=>{try{const r=AcousticMath.sabineRt60(val('rt60Volume'),val('rt60Absorption'));$('rt60Result').textContent=`Yaklaşık T60: ${fmt(r.rt60Seconds,2)} saniye\nT60 ≈ 0,161 × ${fmt(r.volumeM3,1)} / ${fmt(r.equivalentAbsorptionM2,1)}. ${r.note}`;}catch(e){showCalcError('rt60Result',e);}});
 $('calcAbsorption').addEventListener('click',()=>{try{const r=AcousticMath.equivalentAbsorption(val('absWidth'),val('absDepth'),val('absHeight'),val('absFloorAlpha'),val('absCeilingAlpha'),val('absLongWallAlpha'),val('absShortWallAlpha'),val('absFrequency'));lastEquivalentAbsorption=r;$('absorptionResult').textContent=`Zemin: ${fmt(r.areasM2.floor,1)} m² × α ${fmt(r.coefficients.floor,2)} = ${fmt(r.contributionsM2Sabin.floor,1)} m² sabin\nTavan: ${fmt(r.areasM2.ceiling,1)} m² × α ${fmt(r.coefficients.ceiling,2)} = ${fmt(r.contributionsM2Sabin.ceiling,1)} m² sabin\nUzun duvarlar: ${fmt(r.areasM2.longWalls,1)} m² × α ${fmt(r.coefficients.longWalls,2)} = ${fmt(r.contributionsM2Sabin.longWalls,1)} m² sabin\nKısa duvarlar: ${fmt(r.areasM2.shortWalls,1)} m² × α ${fmt(r.coefficients.shortWalls,2)} = ${fmt(r.contributionsM2Sabin.shortWalls,1)} m² sabin\nEşdeğer toplam A @ ${fmt(r.selectedFrequencyHz,0)} Hz: ${fmt(r.equivalentAbsorptionM2,2)} m² sabin · Hacim: ${fmt(r.volumeM3,1)} m³\n${r.note}`;$('useAbsorptionResult').disabled=false;}catch(e){lastEquivalentAbsorption=null;$('useAbsorptionResult').disabled=true;showCalcError('absorptionResult',e);}});
 $('useAbsorptionResult').addEventListener('click',()=>{if(!lastEquivalentAbsorption)return;$('rt60Volume').value=lastEquivalentAbsorption.volumeM3.toFixed(2);$('rt60Absorption').value=lastEquivalentAbsorption.equivalentAbsorptionM2.toFixed(2);setStatus('Yüzeylerden hesaplanan hacim ve eşdeğer soğurma Sabine alanına aktarıldı. Katsayıları doğrula.');});
 $('calcPressureSpl').addEventListener('click',()=>{try{$('pressureSplResult').textContent=`${fmt(val('pressurePa'),6)} Pa RMS = ${fmt(AcousticMath.pressureToSpl(val('pressurePa')),2)} dB SPL (referans 20 µPa)`;}catch(e){showCalcError('pressureSplResult',e);}});
 $('calcSplPressure').addEventListener('click',()=>{try{$('splPressureResult').textContent=`${fmt(val('pressureSplLevel'),2)} dB SPL = ${fmt(AcousticMath.splToPressure(val('pressureSplLevel')),6)} Pa RMS (referans 20 µPa)`;}catch(e){showCalcError('splPressureResult',e);}});
 $('calcExposure').addEventListener('click',()=>{try{
   const segments=[];
   for(let i=1;i<=3;i++){
     const levelEl=$('exposureLevel'+(i===1?'':i)),minutesEl=$('exposureMinutes'+(i===1?'':i));
     const levelText=levelEl.value.trim(),minutesText=minutesEl.value.trim();
     if(i>1&&!levelText&&!minutesText)continue;
     if(!levelText||!minutesText)throw new Error(`Blok ${i}: LAeq ve süre ikisi birlikte girilmeli.`);
     segments.push({levelDba:Number(levelText),durationMinutes:Number(minutesText)});
   }
   const r=AcousticMath.nioshDose(segments);
   const detail=r.segments.map((x,i)=>`Blok ${i+1}: ${fmt(x.levelDba,1)} dBA · ${fmt(x.durationMinutes,1)} dk · blok dozu ${fmt(x.dosePercent,1)}%`).join('\n');
   $('exposureResult').textContent=`Toplam süre: ${fmt(r.totalDurationMinutes,1)} dakika\nToplam hesaplanan NIOSH referans dozu: ${fmt(r.dosePercent,1)}%\n${detail}\n${r.referenceDoseReached?'UYARI: Birikimli NIOSH mesleki referans dozu %100’e ulaştı veya aştı. Maruziyeti azalt ve yetkili İSG uzmanına danış; bu sonuç mevzuat uygunluk kararı değildir.\n':''}${r.note}`;
 }catch(e){showCalcError('exposureResult',e);}});
 redrawMap();
}

// --- SPL görselleştirme: hesaplanan sade model, gerçek array simülasyonu değildir ---
function splColor(level,low=50,high=110){
 const palette=[[25,42,122],[0,111,190],[0,174,187],[65,180,110],[237,222,45],[244,137,35],[207,39,34]];
 const t=Math.max(0,Math.min(1,(level-low)/Math.max(.001,high-low)))*(palette.length-1),i=Math.min(palette.length-2,Math.floor(t)),f=t-i;
 const rgb=palette[i].map((v,k)=>Math.round(v+(palette[i+1][k]-v)*f));return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
}
function splMapParams(){
 const width=val('audienceWidth'),depth=val('audienceDepth');
 if(!Number.isFinite(width)||width<0.1||width>1000||!Number.isFinite(depth)||depth<0.1||depth>1000)throw new Error('Alan genişliği ve derinliği 0,1–1000 m aralığında olmalı.');
 const refLevel=val('splReferenceLevel'),refDistance=val('splReferenceDistance');
 if(!Number.isFinite(refLevel)||refLevel < -20||refLevel>160)throw new Error('Referans seviye -20–160 dB SPL aralığında olmalı.');
 if(!Number.isFinite(refDistance)||refDistance<=0||refDistance>10000)throw new Error('Referans mesafe 0–10000 m aralığında pozitif olmalı.');
 if(!Number.isFinite(width)||!Number.isFinite(depth))throw new Error('Alan boyutları geçerli sayısal değer olmalı.');
 return {width,depth,refLevel,refDistance};
}
const SPL_EQUIPMENT_KEY='stagepulse.splEquipment.v1';
const SPL_EQUIPMENT_CATEGORIES={pa:'Ana PA',sub:'Subwoofer',monitor:'Sahne monitörü',stage:'Sahne',foh:'FOH',audience:'Dinleyici alanı'};
function splDefaultEquipment(width=20,depth=30){return [
{id:'pa-l',category:'pa',name:'Sol ana PA',x:-width*.3,y:1,level:100,angle:0,beam:90},{id:'pa-r',category:'pa',name:'Sağ ana PA',x:width*.3,y:1,level:100,angle:0,beam:90},
{id:'sub-l',category:'sub',name:'Sol sub',x:-width*.22,y:2,level:100,angle:0,beam:360},{id:'sub-r',category:'sub',name:'Sağ sub',x:width*.22,y:2,level:100,angle:0,beam:360},
{id:'mon-l',category:'monitor',name:'Monitör 1',x:-1.2,y:.5,level:96,angle:180,beam:120},{id:'mon-r',category:'monitor',name:'Monitör 2',x:1.2,y:.5,level:96,angle:180,beam:120},
{id:'stage',category:'stage',name:'Sahne kutusu',x:0,y:0,level:0,angle:0,beam:360},{id:'foh',category:'foh',name:'FOH',x:0,y:depth*.8,level:0,angle:0,beam:360}
];}
let splEquipment=[],splSelectedEquipmentId='',splEquipmentDrag=null;
function splEmitter(e){return ['pa','sub','monitor'].includes(e.category);}
function splNormalizeAngle(a){return ((a+540)%360)-180;}
function loadSplEquipment(){try{const v=JSON.parse(localStorage.getItem(SPL_EQUIPMENT_KEY)||'null');if(Array.isArray(v)&&v.length)splEquipment=v;}catch(_){}if(!splEquipment.length)splEquipment=splDefaultEquipment(val('audienceWidth')||20,val('audienceDepth')||30);}
function saveSplEquipment(){try{localStorage.setItem(SPL_EQUIPMENT_KEY,JSON.stringify(splEquipment));}catch(_){}}
function splMapLevel(x,y,p){
 const active=splEquipment.filter(splEmitter);if(!active.length){const r=Math.max(p.refDistance,Math.hypot(x,y));return p.refLevel-20*Math.log10(r/p.refDistance);}
 let energy=0;for(const s of active){const dx=x-s.x,dy=y-s.y,r=Math.max(p.refDistance,Math.hypot(dx,dy)),bearing=Math.atan2(dx,dy)*180/Math.PI,diff=Math.abs(splNormalizeAngle(bearing-(Number(s.angle)||0))),beam=Math.max(10,Math.min(360,Number(s.beam)||90)),outside=Math.max(0,diff-beam/2),attenuation=beam>=359?0:-Math.min(18,outside/Math.max(1,180-beam/2)*18),level=p.refLevel+(Number(s.level)-100)-20*Math.log10(r/p.refDistance)+attenuation;energy+=Math.pow(10,level/10);}
 return energy>0?10*Math.log10(energy):-120;
}
function splMapTransform(e,p,pad,pw,ph){return {x:pad.l+(e.x/p.width+.5)*pw,y:pad.t+e.y/p.depth*ph};}
function renderSplEquipment(){
 const list=$('splEquipmentList'),props=$('splEquipmentProperties');if(!list||!props)return;
 list.innerHTML=Object.keys(SPL_EQUIPMENT_CATEGORIES).map(cat=>{const items=splEquipment.filter(x=>x.category===cat);return items.length?'<section class="spl-equipment-group"><h4>'+SPL_EQUIPMENT_CATEGORIES[cat]+' <small>'+items.length+'</small></h4>'+items.map(x=>'<button type="button" class="spl-equipment-item '+(x.id===splSelectedEquipmentId?'active':'')+'" data-spl-select="'+safeText(x.id)+'"><strong>'+safeText(x.name)+'</strong><small>X '+fmt(x.x,1)+' m · Y '+fmt(x.y,1)+' m</small></button>').join('')+'</section>':'';}).join('')||'<p class="muted">Henüz ekipman yok.</p>';
 list.querySelectorAll('[data-spl-select]').forEach(b=>b.addEventListener('click',()=>{splSelectedEquipmentId=b.dataset.splSelect;renderSplEquipment();drawSplCoverageMaps();}));
 const s=splEquipment.find(x=>x.id===splSelectedEquipmentId);if(!s){props.innerHTML='<strong>Bir ekipman seç</strong><p class="muted">Haritada sürükleyebilir veya sayısal olarak düzenleyebilirsin.</p>';return;}
 props.innerHTML='<strong>'+safeText(s.name)+'</strong><div class="field"><label for="splEditName">Ad</label><input id="splEditName" maxlength="50" value="'+safeText(s.name)+'"></div><div class="spl-property-grid"><div class="field"><label for="splEditX">X (m)</label><input id="splEditX" type="number" step=".1" value="'+s.x+'"></div><div class="field"><label for="splEditY">Y (m)</label><input id="splEditY" type="number" step=".1" value="'+s.y+'"></div></div>'+(splEmitter(s)?'<div class="spl-property-grid"><div class="field"><label for="splEditLevel">Referans SPL (dB)</label><input id="splEditLevel" type="number" min="40" max="140" step=".1" value="'+s.level+'"></div><div class="field"><label for="splEditAngle">Yön (°)</label><input id="splEditAngle" type="number" min="-180" max="180" step="1" value="'+s.angle+'"></div><div class="field"><label for="splEditBeam">Yatay açı (°)</label><input id="splEditBeam" type="number" min="10" max="360" step="1" value="'+s.beam+'"></div></div>':'<p class="muted">Bu işaret SPL kaynağı değildir.</p>')+'<div class="row-actions"><button class="btn btn-secondary" id="splEditApply">Değişiklikleri uygula</button><button class="btn btn-secondary" id="splEditRemove">Seçileni kaldır</button></div>';
 $('splEditApply').addEventListener('click',()=>{const p=splMapParams();s.name=$('splEditName').value.trim().slice(0,50)||s.name;s.x=Number($('splEditX').value);s.y=Number($('splEditY').value);if(splEmitter(s)){s.level=Number($('splEditLevel').value);s.angle=Number($('splEditAngle').value);s.beam=Number($('splEditBeam').value);}s.x=Math.max(-p.width/2,Math.min(p.width/2,s.x));s.y=Math.max(0,Math.min(p.depth,s.y));saveSplEquipment();renderSplEquipment();drawSplCoverageMaps();});
 $('splEditRemove').addEventListener('click',()=>{splEquipment=splEquipment.filter(x=>x.id!==s.id);splSelectedEquipmentId='';saveSplEquipment();renderSplEquipment();drawSplCoverageMaps();});
}
function initSplEquipmentEditor(){
 const add=$('splEquipmentAdd');if(!add||add.dataset.bound)return;add.dataset.bound='1';loadSplEquipment();splSelectedEquipmentId=splEquipment[0]?.id||'';
 add.addEventListener('click',()=>{const p=splMapParams(),cat=$('splEquipmentCategory').value,name=$('splEquipmentName').value.trim()||SPL_EQUIPMENT_CATEGORIES[cat],e={id:'spl-'+Date.now().toString(36),category:cat,name:name.slice(0,50),x:0,y:Math.max(1,p.depth*.12),level:cat==='monitor'?96:100,angle:cat==='monitor'?180:0,beam:cat==='sub'?360:90};splEquipment.push(e);splSelectedEquipmentId=e.id;saveSplEquipment();renderSplEquipment();drawSplCoverageMaps();});
 $('splEquipmentReset').addEventListener('click',()=>{if(!confirm('Örnek ekipman yerleşimi yüklensin mi? Mevcut yerleşimin yerine geçer.'))return;splEquipment=splDefaultEquipment(val('audienceWidth'),val('audienceDepth'));splSelectedEquipmentId=splEquipment[0]?.id||'';saveSplEquipment();renderSplEquipment();drawSplCoverageMaps();});
 const canvas=$('splMap2d');if(canvas){let dragging=false;canvas.style.touchAction='none';canvas.addEventListener('pointerdown',ev=>{const rect=canvas.getBoundingClientRect(),p=splMapParams(),pad={l:46,r:72,t:32,b:48},scaleX=(canvas._spLogicalWidth||rect.width)/rect.width,scaleY=(canvas._spLogicalHeight||rect.height)/rect.height,pw=(canvas._spLogicalWidth||rect.width)-pad.l-pad.r,ph=(canvas._spLogicalHeight||rect.height)-pad.t-pad.b,x=(ev.clientX-rect.left)*scaleX,y=(ev.clientY-rect.top)*scaleY;let best=null,dist=1e9;splEquipment.forEach(e=>{const pt=splMapTransform(e,p,pad,pw,ph),d=Math.hypot(pt.x-x,pt.y-y);if(d<dist&&d<22){best=e;dist=d;}});if(best){dragging=true;splEquipmentDrag=best.id;splSelectedEquipmentId=best.id;canvas.setPointerCapture(ev.pointerId);renderSplEquipment();}});
 canvas.addEventListener('pointermove',ev=>{if(!dragging||!splEquipmentDrag)return;const rect=canvas.getBoundingClientRect(),p=splMapParams(),pad={l:46,r:72,t:32,b:48},scaleX=(canvas._spLogicalWidth||rect.width)/rect.width,scaleY=(canvas._spLogicalHeight||rect.height)/rect.height,pw=(canvas._spLogicalWidth||rect.width)-pad.l-pad.r,ph=(canvas._spLogicalHeight||rect.height)-pad.t-pad.b,e=splEquipment.find(x=>x.id===splEquipmentDrag);if(!e)return;e.x=Math.max(-p.width/2,Math.min(p.width/2,(((ev.clientX-rect.left)*scaleX-pad.l)/pw-.5)*p.width));e.y=Math.max(0,Math.min(p.depth,((ev.clientY-rect.top)*scaleY-pad.t)/ph*p.depth));saveSplEquipment();drawSplCoverageMaps();renderSplEquipment();});
 const stop=()=>{dragging=false;splEquipmentDrag=null;};canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);}
 const canvas3d=$('splMap3d');if(canvas3d){let dragging3d=false,dragId='';canvas3d.style.touchAction='none';
 canvas3d.addEventListener('pointerdown',ev=>{const rect=canvas3d.getBoundingClientRect(),sx=(canvas3d._spLogicalWidth||rect.width)/rect.width,sy=(canvas3d._spLogicalHeight||rect.height)/rect.height,x=(ev.clientX-rect.left)*sx,y=(ev.clientY-rect.top)*sy;let best=null,dist=1e9;(canvas3d._spEquipmentHitTargets||[]).forEach(t=>{const d=Math.hypot(t.x-x,t.y-y);if(d<dist&&d<22){best=t;dist=d;}});if(best){dragging3d=true;dragId=best.id;splSelectedEquipmentId=dragId;canvas3d.setPointerCapture(ev.pointerId);renderSplEquipment();}});
 canvas3d.addEventListener('pointermove',ev=>{if(!dragging3d||!dragId)return;const rect=canvas3d.getBoundingClientRect(),sx=(canvas3d._spLogicalWidth||rect.width)/rect.width,sy=(canvas3d._spLogicalHeight||rect.height)/rect.height,x=(ev.clientX-rect.left)*sx,y=(ev.clientY-rect.top)*sy,pr=canvas3d._spProjection,e=splEquipment.find(q=>q.id===dragId);if(!pr||!e)return;const p=splMapParams(),z=(splMapLevel(e.x,e.y,p)-pr.min)*pr.zScale,ym=(pr.baseY-y-z)/pr.depthY,xm=(x-pr.centerX-ym*pr.skewX)/pr.scaleX;e.x=Math.max(-p.width/2,Math.min(p.width/2,xm));e.y=Math.max(0,Math.min(p.depth,ym));saveSplEquipment();drawSplCoverageMaps();renderSplEquipment();});
 const stop3d=()=>{dragging3d=false;dragId='';};canvas3d.addEventListener('pointerup',stop3d);canvas3d.addEventListener('pointercancel',stop3d);}
 renderSplEquipment();
}
function prepareHiDPICanvas(canvas,minW=520,minH=300){
 const rect=canvas.getBoundingClientRect();
 if(!rect.width||rect.width<32)return null;
 const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1)),w=Math.max(280,rect.width),h=Math.max(190,w*minH/minW);
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
 canvas._spLogicalWidth=w;canvas._spLogicalHeight=h;const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);return {ctx,w,h};
}
function drawSplCoverageMaps(){
 const c2=$('splMap2d'),c3=$('splMap3d');if(!c2||!c3)return;
 if(c2.getBoundingClientRect().width<32||c3.getBoundingClientRect().width<32)return;
 const p=splMapParams();const lvals=[];for(let j=0;j<55;j++){const y=(j+.5)/55*p.depth;for(let i=0;i<72;i++){const x=((i+.5)/72-.5)*p.width;lvals.push(splMapLevel(x,y,p));}}
 const min=Math.floor(Math.min(...lvals)/5)*5,max=Math.ceil(Math.max(...lvals)/5)*5;const span=Math.max(1,max-min);
 $('splMapRange').textContent=`${fmt(min,0)}–${fmt(max,0)} dB SPL`;
 // 2D plan heat map; values are evaluated from the stated free-field point-source model.
 let q=prepareHiDPICanvas(c2,560,330),ctx=q.ctx,w=q.w,h=q.h;ctx.fillStyle='#0b1016';ctx.fillRect(0,0,w,h);
 const pad={l:46,r:72,t:32,b:48},pw=w-pad.l-pad.r,ph=h-pad.t-pad.b;
 ctx.fillStyle='#111a22';ctx.fillRect(pad.l,pad.t,pw,ph);
 const nx=70,ny=50,cw=pw/nx,ch=ph/ny;
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const x=((i+.5)/nx-.5)*p.width,y=(j+.5)/ny*p.depth,L=splMapLevel(x,y,p);
  ctx.fillStyle=splColor(L,min,max);ctx.fillRect(pad.l+i*cw,pad.t+j*ch,Math.ceil(cw+.5),Math.ceil(ch+.5));
 }
 ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1;
 for(let m=0;m<=4;m++){const xx=pad.l+pw*m/4;ctx.beginPath();ctx.moveTo(xx,pad.t);ctx.lineTo(xx,pad.t+ph);ctx.stroke();ctx.fillStyle='#bac4d1';ctx.font='10px Segoe UI';ctx.textAlign='center';ctx.fillText(`${fmt(-p.width/2+p.width*m/4,1)} m`,xx,h-28);}
 for(let m=0;m<=5;m++){const yy=pad.t+ph*m/5;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(pad.l+pw,yy);ctx.stroke();ctx.textAlign='right';ctx.fillStyle='#bac4d1';ctx.fillText(`${fmt(p.depth*m/5,0)} m`,pad.l-8,yy+3);}
 ctx.fillStyle='#252a30';ctx.fillRect(pad.l-8,pad.t-19,pw+16,16);ctx.fillStyle='#e7c778';ctx.textAlign='center';ctx.font='bold 10px Segoe UI';ctx.fillText('SAHNE / PA YERLEŞİMİ',pad.l+pw/2,pad.t-7);
 splEquipment.forEach(e=>{const pt=splMapTransform(e,p,pad,pw,ph);ctx.beginPath();ctx.arc(pt.x,pt.y,e.id===splSelectedEquipmentId?7:5,0,Math.PI*2);ctx.fillStyle=e.category==='pa'?'#f0cf79':e.category==='sub'?'#58c4d0':e.category==='monitor'?'#8bbd91':e.category==='foh'?'#8b9ac7':'#b7a2d8';ctx.fill();ctx.strokeStyle=e.id===splSelectedEquipmentId?'#fff':'#10151d';ctx.lineWidth=e.id===splSelectedEquipmentId?2:1;ctx.stroke();ctx.fillStyle='#f1f4f8';ctx.textAlign='left';ctx.font='9px Segoe UI';ctx.fillText(e.name,pt.x+7,pt.y-7);});
 ctx.fillStyle='#dce2e9';ctx.textAlign='left';ctx.font='10px Segoe UI';ctx.fillText('dB SPL',pad.l+pw+12,pad.t+2);
 const grad=ctx.createLinearGradient(0,pad.t,0,pad.t+ph);for(let v=0;v<=1;v+=.1)grad.addColorStop(v,splColor(max-v*span,min,max));ctx.fillStyle=grad;ctx.fillRect(pad.l+pw+12,pad.t+10,15,ph-10);
 [max,max-span*.25,max-span*.5,max-span*.75,min].forEach((v,i)=>{const yy=pad.t+10+(ph-10)*i/4;ctx.fillStyle='#cad3de';ctx.fillText(fmt(v,0),pad.l+pw+32,yy+4);});
 // 3D isometric view of the same numeric surface: the height is a plot axis, not physical room height.
 q=prepareHiDPICanvas(c3,560,330);ctx=q.ctx;w=q.w;h=q.h;ctx.fillStyle='#0b1016';ctx.fillRect(0,0,w,h);
 const cols=42,rows=26,baseY=h-44,centerX=w*.48,scaleX=Math.min(w*.55/p.width,12),depthY=Math.min(h*.5/p.depth,6.2),skewX=Math.min(w*.2/p.depth,3.0),zScale=Math.min(2.2,180/span);
 const point=(ix,iy)=>{const xn=ix/cols,yn=iy/rows,xm=(xn-.5)*p.width,ym=yn*p.depth,L=splMapLevel(xm,ym,p);return {x:centerX+xm*scaleX+ym*skewX,y:baseY-ym*depthY-(L-min)*zScale,L};};
 // Draw back-to-front quads, keeping each patch in the exact same model as the plan map.
 for(let j=rows-1;j>=0;j--)for(let i=0;i<cols;i++){
  const pts=[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)];ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let k=1;k<pts.length;k++)ctx.lineTo(pts[k].x,pts[k].y);ctx.closePath();const avg=pts.reduce((a,b)=>a+b.L,0)/4;ctx.fillStyle=splColor(avg,min,max);ctx.globalAlpha=.96;ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='rgba(8,12,18,.38)';ctx.lineWidth=.55;ctx.stroke();
 }
 ctx.fillStyle='#d9c080';ctx.font='bold 10px Segoe UI';ctx.textAlign='center';ctx.fillText('dB SPL / seviye yüzeyi',w*.5,17);
 ctx.fillStyle='#9daaba';ctx.font='10px Segoe UI';ctx.fillText(`Genişlik ${fmt(p.width,1)} m`,w*.27,h-14);ctx.fillText(`Derinlik ${fmt(p.depth,1)} m`,w*.74,h-14);
 c3._spProjection={baseY,centerX,scaleX,depthY,skewX,zScale,min};c3._spEquipmentHitTargets=[];
 splEquipment.forEach(e=>{const ix=Math.max(0,Math.min(cols,e.x/p.width*cols+cols/2)),iy=Math.max(0,Math.min(rows,e.y/p.depth*rows)),pt=point(ix,iy);c3._spEquipmentHitTargets.push({id:e.id,x:pt.x,y:pt.y-7});ctx.beginPath();ctx.arc(pt.x,pt.y-7,e.id===splSelectedEquipmentId?6:4,0,Math.PI*2);ctx.fillStyle=e.category==='pa'?'#f0cf79':e.category==='sub'?'#58c4d0':e.category==='monitor'?'#8bbd91':e.category==='foh'?'#8b9ac7':'#b7a2d8';ctx.fill();ctx.strokeStyle='#10151d';ctx.stroke();});
 const Lrear=splMapLevel(0,p.depth,p);$('splMapSummary').textContent=`${splEquipment.filter(splEmitter).length} ses kaynağı · uzak merkez ${fmt(Lrear,1)} dB SPL · ${fmt(p.width*p.depth,1)} m². Çoklu noktasal kaynak enerji toplamı ve yaklaşık yatay yön modeli; gerçek array/oda tahmini değildir.`;
}

// --- Kulak eğitimi ---
function getAudioContext(){if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();return audioContext;}
const earFrequencies=[63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000];
const freqBands=[['20–80 Hz',20,80],['81–160 Hz',81,160],['161–315 Hz',161,315],['316–630 Hz',316,630],['631–1.25 kHz',631,1250],['1.26–2.5 kHz',1251,2500],['2.51–5 kHz',2501,5000],['5.01–12 kHz',5001,12000]];
function randomChoice(xs){return xs[Math.floor(Math.random()*xs.length)];}
function newEarQuestion(){earTarget=randomChoice(earFrequencies);earRound++;$('earRound').textContent='Tur '+earRound;$('earToneLabel').textContent='? Hz';$('earFeedback').textContent='Tonu dinle ve frekans aralığını seç.';$('earFeedback').className='feedback';const correct=freqBands.findIndex(b=>earTarget>=b[1]&&earTarget<=b[2]);let choices=[correct];while(choices.length<4){const n=Math.floor(Math.random()*freqBands.length);if(!choices.includes(n))choices.push(n);}choices=fisherYates(choices);$('earChoices').innerHTML='';choices.forEach(index=>{const b=freqBands[index],btn=document.createElement('button');btn.className='choice';btn.textContent=b[0];btn.dataset.band=index;btn.addEventListener('click',()=>answerEar(Number(btn.dataset.band),correct));$('earChoices').appendChild(btn);});}
function playTone(freq,duration=1){const ctx=getAudioContext();ctx.resume();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0.0001,ctx.currentTime);gain.gain.linearRampToValueAtTime(.055,ctx.currentTime+.025);gain.gain.setValueAtTime(.055,ctx.currentTime+Math.max(.04,duration-.06));gain.gain.linearRampToValueAtTime(.0001,ctx.currentTime+duration);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+duration+.02);}
function answerEar(chosen,correct){if($('earFeedback').dataset.answered===String(earRound))return;$('earFeedback').dataset.answered=String(earRound);earAnswered++;const ok=chosen===correct;if(ok)earCorrect++;document.querySelectorAll('#earChoices .choice').forEach(b=>{b.disabled=true;if(Number(b.dataset.band)===correct)b.classList.add('correct');else if(Number(b.dataset.band)===chosen)b.classList.add('wrong');});$('earFeedback').textContent=ok?'Doğru. Frekansın bulunduğu bölgeyi iyi ayırt ettin.':`Bu soru ${freqBands[correct][0]} aralığındaydı.`;$('earFeedback').className='feedback '+(ok?'good':'bad');$('earScore').textContent=`${earCorrect} / ${earAnswered}`;}
function initEarTraining(){ $('playEarTone').addEventListener('click',()=>playTone(earTarget,1.25));$('newEarTone').addEventListener('click',newEarQuestion);newEarQuestion();
  const ctx=getAudioContext();const noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const data=noise.getChannelData(0);let seed=23871;for(let i=0;i<data.length;i++){seed=(seed*16807)%2147483647;data[i]=(seed/1073741823.5)-1;}eqBuffer=noise;
  document.querySelectorAll('[data-eq]').forEach(btn=>btn.addEventListener('click',()=>{const answer=btn.dataset.eq;if($('eqFeedback').dataset.answered==='yes')return;const ok=answer===eqTarget;$('eqFeedback').dataset.answered='yes';$('eqFeedback').textContent=ok?'Doğru. Seçtiğin bölge A ve B arasında değişti.':`Bu örnekte değişen bölge: ${eqTarget==='low'?'bas':eqTarget==='mid'?'orta frekans':eqTarget==='high'?'tiz':'belirgin değişim yok'}.`;$('eqFeedback').className='feedback '+(ok?'good':'bad');document.querySelectorAll('[data-eq]').forEach(b=>{b.disabled=true;if(b.dataset.eq===eqTarget)b.classList.add('correct');else if(b===btn)b.classList.add('wrong');});earAnswered++;if(ok)earCorrect++;$('earScore').textContent=`${earCorrect} / ${earAnswered}`;}));
  document.getElementById('playEqA').addEventListener('click',()=>playNoise(false));document.getElementById('playEqB').addEventListener('click',()=>playNoise(true));
  $('newEqQuestion').addEventListener('click',newEqQuestion);
  newEqQuestion();
}
function newEqQuestion(){eqTarget=randomChoice(['low','mid','high','flat']);$('eqFeedback').dataset.answered='no';$('eqFeedback').textContent='A ve B örneklerini dinle, farkın bulunduğu bölgeyi seç.';$('eqFeedback').className='feedback';document.querySelectorAll('[data-eq]').forEach(b=>{b.disabled=false;b.classList.remove('correct','wrong');});const path=eqTarget==='low'?'M20 94 Q150 10 240 65 T580 80':eqTarget==='mid'?'M20 80 Q150 80 250 25 T400 80 T580 80':eqTarget==='high'?'M20 80 Q380 80 450 50 T580 25':'M20 80 Q140 80 210 80 T580 80';$('eqCurve').setAttribute('d',path);}
function playNoise(isB){const ctx=getAudioContext();ctx.resume();const src=ctx.createBufferSource();src.buffer=eqBuffer;const gain=ctx.createGain();gain.gain.value=.10;src.connect(gain);if(isB&&eqTarget!=='flat'){const filter=ctx.createBiquadFilter();filter.type=eqTarget==='low'?'lowshelf':eqTarget==='high'?'highshelf':'peaking';filter.frequency.value=eqTarget==='low'?180:eqTarget==='high'?4200:1000;filter.Q.value=0.85;filter.gain.value=7;gain.connect(filter).connect(ctx.destination);}else gain.connect(ctx.destination);src.start();src.stop(ctx.currentTime+1.6);}

// --- RTA: yerel PortAudio mikrofonu + test edilmiş FFT güç bantları ---
let rtaMicCorrection=[];
function loadRtaMicCorrection(){
 try{const saved=JSON.parse(localStorage.getItem('stagepulse.rta.mic-correction.v1')||'[]');rtaMicCorrection=Array.isArray(saved)?saved.filter(p=>Number.isFinite(p.frequency_hz)&&Number.isFinite(p.correction_db)):[];}catch(_){rtaMicCorrection=[];}
 updateRtaMicCorrectionStatus();
}
function updateRtaMicCorrectionStatus(){
 const el=$('rtaMicCorrectionStatus');if(!el)return;
 if(measurementFeatureSettings.microphone_correction_enabled===false){el.textContent='Ölçüm mikrofonu correction özelliği yönetici tarafından kapatıldı.';return;}
 el.textContent=rtaMicCorrection.length>=2? rtaMicCorrection.length+' noktalı mikrofon düzeltmesi etkin. Yalnızca RTA bant grafiğine uygulanır; SPL kalibrasyonu veya IEC uygunluğu değildir.':'Correction profili yok. Ham mikrofon spektrumu gösterilir.';
}
function applyRtaMicCorrection(centers,values){
 if(measurementFeatureSettings.microphone_correction_enabled===false||!RtaMath)return values.slice();
 return RtaMath.applyMicCorrection(centers,values,rtaMicCorrection);
}
function initRtaMicCorrection(){
 loadRtaMicCorrection();
 $('rtaMicCorrectionFile')?.addEventListener('change',async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{
   if(file.size>256*1024)throw new Error('Correction CSV dosyası 256 KB sınırını aşamaz.');
   const lines=(await file.text()).split(/\r?\n/).map(line=>line.trim()).filter(Boolean),points=[];
   for(const line of lines){
    const delimiter=line.includes(';')?';':line.includes('\t')?'\t':',';
    const parts=line.split(delimiter);if(parts.length<2)continue;
    const parse=(v)=>Number(delimiter===';'?v.trim().replace(',','.'):v.trim());
    const frequency=parse(parts[0]),correction=parse(parts[1]);
    if(!Number.isFinite(frequency)||!Number.isFinite(correction))continue;
    if(frequency<20||frequency>20000||correction<-24||correction>24)throw new Error('Frekans 20–20.000 Hz, düzeltme -24 ile +24 dB aralığında olmalı.');
    points.push({frequency_hz:frequency,correction_db:correction});
   }
   points.sort((a,b)=>a.frequency_hz-b.frequency_hz);
   if(points.length<2||points.length>500)throw new Error('CSV en az 2, en fazla 500 geçerli frekans noktası içermeli.');
   if(points.some((p,i)=>i&&p.frequency_hz===points[i-1].frequency_hz))throw new Error('CSV içinde yinelenen frekans var.');
   localStorage.setItem('stagepulse.rta.mic-correction.v1',JSON.stringify(points));rtaMicCorrection=points;resetRtaHistory();updateRtaMicCorrectionStatus();
  }catch(error){$('rtaMicCorrectionStatus').textContent='Correction yüklenemedi: '+error.message;}
  finally{event.target.value='';}
 });
 $('rtaMicCorrectionClear')?.addEventListener('click',()=>{rtaMicCorrection=[];try{localStorage.removeItem('stagepulse.rta.mic-correction.v1');}catch(_){}resetRtaHistory();updateRtaMicCorrectionStatus();});
}

const RtaMath=window.StagepulseRtaMath;
const rtaTicks=[20,25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000,20000];
let rtaViewMin=20, rtaViewMax=20000, rtaAvailableMax=20000;
function rtaRatio(){return RtaMath.ratio($('rtaBands').value);}
function rtaCenters(){return RtaMath.centers($('rtaBands').value);}
function rtaEffectiveSampleRate(){return rtaSampleRate||48000;}
function rtaFullBandCenters(){return RtaMath.supportedCenters(rtaEffectiveSampleRate(),$('rtaBands').value,20,20000);}
function rtaBounds(){const opts={'20-20000':[20,20000],'31.5-16000':[31.5,16000],'63-8000':[63,8000],'125-4000':[125,4000]};const v=$('rtaRange')?.value||'auto';const bands=rtaFullBandCenters();const supportedMax=bands.length?bands[bands.length-1]:8000;let range;if(v==='auto')range=[20,Math.max(20,supportedMax)];else if(v==='custom'){let low=Number($('rtaCustomMin')?.value||20),high=Number($('rtaCustomMax')?.value||20000);low=Math.max(20,Math.min(20000,Number.isFinite(low)?low:20));high=Math.max(20,Math.min(20000,Number.isFinite(high)?high:20000));if(high<=low)high=Math.min(20000,low*2);if(high<=low){low=Math.max(20,high/2);}range=[low,high];}else range=opts[v]||[20,20000];return rtaSampleRate>0?RtaMath.clampRangeToSupported(rtaSampleRate,$('rtaBands').value,range[0],range[1]):range;}
function rtaFormatHz(f){return f>=1000?(f/1000).toLocaleString('tr-TR',{maximumFractionDigits:1})+' kHz':f.toLocaleString('tr-TR',{maximumFractionDigits:1})+' Hz';}
function resetRtaHistory(){rtaSmoothed=null;rtaPeak=null;rtaTraceHistory=[];rtaLastTime=0;rtaOptimizerHistory=[];if($('rtaOptimizerOutput'))$('rtaOptimizerOutput').textContent='Kararlı spektrum örneği bekleniyor.';}
function initRtaControls(){
 initRtaMicCorrection();
 $('rtaStart').addEventListener('click',startRta);$('rtaStop').addEventListener('click',()=>stopRta(true));
 $('rtaCalibrate')?.addEventListener('click',calibrateAndroidSpl);
 $('rtaClearCalibration')?.addEventListener('click',clearAndroidSplCalibration);
 initAndroidTfControls();
 $('rtaResetPeak').addEventListener('click',()=>{rtaPeak=null;if(rtaSmoothed)drawRta(rtaSmoothed);});
 $('rtaRefreshDevices').addEventListener('click',refreshRtaDevices);
 $('rtaDevice').addEventListener('change',()=>{if(rtaRunning)startRta();});
 $('rtaBands').addEventListener('change',()=>{resetRtaHistory();updateRtaRangeInfo();});
 $('rtaRange').addEventListener('change',()=>{const custom=$('rtaRange').value==='custom';$('rtaCustomRangeFields').classList.toggle('hidden',!custom);resetRtaHistory();updateRtaRangeInfo();});
 ['rtaCustomMin','rtaCustomMax'].forEach(id=>$(id).addEventListener('change',()=>{if(Number($('rtaCustomMax').value)<=Number($('rtaCustomMin').value))$('rtaCustomMax').value=Math.min(20000,Math.max(Number($('rtaCustomMin').value)+1,Number($('rtaCustomMin').value)*2));resetRtaHistory();updateRtaRangeInfo();}));
 $('rtaSmooth').addEventListener('change',resetRtaHistory);
 $('rtaFftSize').addEventListener('change',()=>{resetRtaHistory();if(rtaRunning)startRta();else{rtaFftSize=Number($('rtaFftSize').value);updateRtaRangeInfo();}});
 $('rtaOffset').addEventListener('input',()=>{if(rtaSmoothed)drawRta(rtaSmoothed);});
 $('rtaOptimizeEnabled').addEventListener('change',()=>{rtaOptimizerHistory=[];if(!$('rtaOptimizeEnabled').checked)$('rtaOptimizerOutput').textContent='Canlı öneriler kapalı. Grafik çalışmaya devam eder.';else $('rtaOptimizerOutput').textContent='Öneri için pembe gürültü veya kararlı bantlı test sinyali onayı gerekir.';});
 $('rtaOptimizerTestSignalConfirm').addEventListener('change',()=>{rtaOptimizerHistory=[];$('rtaOptimizerOutput').textContent=$('rtaOptimizerTestSignalConfirm').checked?'Test sinyali onaylandı; 8 kararlı spektrum örneği bekleniyor.':'Test sinyali onayı kaldırıldı; EQ önerileri durduruldu.';});
 $('rtaPeakThreshold').addEventListener('change',()=>{rtaOptimizerHistory=[];$('rtaOptimizerOutput').textContent='Eşik değişti; yeni kararlı örnekler toplanıyor.';});
 $('rtaClearOptimize').addEventListener('click',()=>{rtaOptimizerHistory=[];$('rtaOptimizerOutput').textContent='Öneri geçmişi sıfırlandı; yeni örnekler bekleniyor.';});
 const rtaCanvas=$('rtaCanvas');
 const resizeRta=()=>{if(activeRoute==='rta')requestAnimationFrame(drawRtaPlaceholder);};
 window.addEventListener('resize',resizeRta,{passive:true});
 window.visualViewport?.addEventListener('resize',resizeRta,{passive:true});
 if(rtaCanvas&&'ResizeObserver'in window){
  const rtaObserver=new ResizeObserver(entries=>{
   if(activeRoute==='rta'&&entries.some(entry=>entry.contentRect.width>32))resizeRta();
  });
  rtaObserver.observe(rtaCanvas);
 }
 updateRtaRangeInfo();
}
async function refreshRtaDevices(){
 const select=$('rtaDevice');if(!select)return;
 if(!api()){
 const current=select.value;
 select.innerHTML='<option value="">Varsayılan Android mikrofonu</option>';
 try{
  const devices=await navigator.mediaDevices?.enumerateDevices?.()||[];
  const inputs=devices.filter(d=>d.kind==='audioinput');
  inputs.forEach((device,index)=>{
   const option=document.createElement('option');option.value=device.deviceId;
   option.textContent=device.label||('Android giriş '+(index+1));
   select.appendChild(option);
  });
  if(inputs.some(d=>d.deviceId===current))select.value=current;
  $('rtaCaptureInfo').textContent=inputs.length
   ? inputs.length+' Android ses girişi bulundu. USB ses kartı takıldığında girişleri yenile.'
   : 'Varsayılan Android mikrofonu kullanılacak. USB ses kartı takılıysa mikrofon izni verdikten sonra girişleri yenile.';
 }catch(error){
  $('rtaCaptureInfo').textContent='Android ses girişleri listelenemedi: '+(error.message||String(error));
 }
 return;
}
 const current=select.value;select.innerHTML='<option value="">Varsayılan Windows giriş aygıtı</option>';
 try{
  const devices=await api().list_rta_devices();
  for(const d of devices){const option=document.createElement('option');option.value=String(d.index);option.textContent=`${d.name} · ${d.host_api||'Ses sürücüsü'} · ${d.default_sample_rate||'?' } Hz${d.is_default?' · varsayılan':''}`;select.appendChild(option);}
  if(devices.some(d=>String(d.index)===current))select.value=current;else select.value='';
  if(!devices.length)$('rtaCaptureInfo').textContent='Windows giriş aygıtı bulunamadı. Sistem aygıtı/driver ve mikrofon iznini kontrol et.';
  else if(!rtaRunning)$('rtaCaptureInfo').textContent=`${devices.length} yerel giriş aygıtı bulundu. İstenen mikrofonu seçip Mikrofonu başlat düğmesine bas.`;
 }catch(err){$('rtaCaptureInfo').textContent='Yerel giriş listesi alınamadı: '+(err.message||String(err))+'\nWindows mikrofon izinlerini, ses sürücüsünü ve uygulamanın yeniden derlenmiş olup olmadığını kontrol et.';}
}
function rtaMicError(err){const msg=String(err&&err.message||err||'Bilinmeyen hata');if(/permission|access denied|erişim engellendi|izin/i.test(msg))return msg+'\nWindows Ayarlar → Gizlilik → Mikrofon bölümünde masaüstü uygulamalarına izin ver.';if(/device|input|aygıt|PortAudio|no default/i.test(msg))return msg+'\nWindows Ayarlar → Sistem → Ses → Giriş bölümünde mikrofon seçildiğini doğrula.';if(/busy|unavailable|kullanılıyor|device unavailable/i.test(msg))return msg+'\nTeams/Zoom/kayıt uygulamalarını kapatıp tekrar dene.';return msg;}
async function stopBrowserRta(){
 if(browserRtaStream){try{browserRtaStream.getTracks().forEach(t=>t.stop());}catch(_){}browserRtaStream=null;}
 if(browserRtaContext){const closingContext=browserRtaContext;browserRtaContext=null;try{const closing=closingContext.close();if(closing&&typeof closing.catch==='function')closing.catch(()=>{});}catch(_){}}
 browserRtaAnalyser=null;browserRtaTimeData=null;
}
function browserPcmFractionalBands(samples,sampleRate,bandsPerOctave,minHz,maxHz){
 const n=samples.length,half=n>>1;
 if(!n||(n&(n-1))!==0)throw new Error('PCM FFT boyutu ikinin kuvveti olmalı.');
 const real=new Float64Array(n),imag=new Float64Array(n);
 let windowEnergy=0;
 for(let i=0;i<n;i++){const w=.5-.5*Math.cos(2*Math.PI*i/(n-1));real[i]=Number(samples[i]||0)*w;windowEnergy+=w*w;}
 for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){let t=real[i];real[i]=real[j];real[j]=t;}}
 for(let len=2;len<=n;len<<=1){const angle=-2*Math.PI/len,wlenR=Math.cos(angle),wlenI=Math.sin(angle);for(let base=0;base<n;base+=len){let wr=1,wi=0;for(let j=0;j<(len>>1);j++){const even=base+j,odd=even+(len>>1),or=real[odd]*wr-imag[odd]*wi,oi=real[odd]*wi+imag[odd]*wr;real[odd]=real[even]-or;imag[odd]=imag[even]-oi;real[even]+=or;imag[even]+=oi;const next=wr*wlenR-wi*wlenI;wi=wr*wlenI+wi*wlenR;wr=next;}}}
 const binHz=sampleRate/n,nyquist=sampleRate/2,power=new Float64Array(half+1);
 for(let k=0;k<=half;k++){let p=(real[k]*real[k]+imag[k]*imag[k])/(n*Math.max(windowEnergy,1e-12));if(k>0&&k<half)p*=2;power[k]=p;}
 const ratio=RtaMath.ratio(bandsPerOctave),centers=RtaMath.supportedCenters(sampleRate,bandsPerOctave,minHz,maxHz);
 const levels=centers.map(center=>{const low=center/ratio,high=center*ratio;if(high>nyquist*.999)return -120;const first=Math.max(1,Math.floor(low/binHz)-1),last=Math.min(half,Math.ceil(high/binHz)+1);let sum=0,used=0;for(let k=first;k<=last;k++){const left=Math.max(0,k*binHz-binHz/2),right=Math.min(nyquist,k*binHz+binHz/2),width=right-left,overlap=Math.min(high,right)-Math.max(low,left);if(width>0&&overlap>0){sum+=power[k]*(overlap/width);used++;}}return !used||sum<=0?-120:Math.max(-120,Math.min(6,10*Math.log10(sum)));});
 return {centers,band_dbfs:levels};
}
function stagepulsePolyMultiply(a,b){
 const out=new Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];
 return out;
}
function stagepulsePolyPower(a,n){
 let out=[1];for(let i=0;i<n;i++)out=stagepulsePolyMultiply(out,a);return out;
}
function stagepulseAcousticWeightingCoefficients(rate,weighting){
 const f1=20.598997,f2=107.65265,f3=737.86223,f4=12194.217;
 const prewarp=f=>2*rate*Math.tan(Math.PI*f/rate),w1=prewarp(f1),w2=prewarp(f2),w3=prewarp(f3),w4=prewarp(f4);
 let poles=[],zerosAtOrigin=0;
 if(weighting==='A'){poles=[w1,w1,w2,w3,w4,w4];zerosAtOrigin=4;}
 else if(weighting==='C'){poles=[w1,w1,w4,w4];zerosAtOrigin=2;}
 else return {b:[1],a:[1]};
 const k=2*rate,n=poles.length;
 let numerator=stagepulsePolyMultiply(stagepulsePolyPower([1,-1],zerosAtOrigin),stagepulsePolyPower([1,1],n-zerosAtOrigin));
 numerator=numerator.map(v=>v*Math.pow(k,zerosAtOrigin));
 let denominator=[1];
 for(const pole of poles)denominator=stagepulsePolyMultiply(denominator,[k+pole,pole-k]);
 const ref=prewarp(1000),analogGain=Math.pow(ref,zerosAtOrigin)/poles.reduce((v,p)=>v*Math.hypot(ref,p),1);
 const a0=denominator[0];
 return {b:numerator.map(v=>v/(analogGain*a0)),a:denominator.map(v=>v/a0)};
}
function stagepulseApplyIir(samples,coeff){
 const order=coeff.a.length-1,b=coeff.b,a=coeff.a,xh=new Float64Array(order),yh=new Float64Array(order),out=new Float32Array(samples.length);
 for(let i=0;i<samples.length;i++){
  const x=samples[i];let y=b[0]*x;
  for(let k=1;k<=order;k++)y+=b[k]*xh[k-1]-a[k]*yh[k-1];
  for(let k=order-1;k>0;k--){xh[k]=xh[k-1];yh[k]=yh[k-1];}
  if(order){xh[0]=x;yh[0]=y;}
  out[i]=y;
 }
 return out;
}
function stagepulseMeasureSpl(samples,rate,offsetDb){
 const weightings={};
 for(const weighting of ['A','C','Z']){
  const filtered=weighting==='Z'?samples:stagepulseApplyIir(samples,stagepulseAcousticWeightingCoefficients(rate,weighting));
  let sum=0,peak=0;
  for(const value of filtered){sum+=value*value;peak=Math.max(peak,Math.abs(value));}
  const mean=sum/Math.max(1,filtered.length),correction=Number.isFinite(offsetDb)?offsetDb:0;
  weightings[weighting]={leq_db:mean>0?10*Math.log10(mean)+correction:-120,
   lpeak_db:peak>0?20*Math.log10(peak)+correction:-120};
 }
 return {ok:true,calibrated_spl:Number.isFinite(offsetDb),units:Number.isFinite(offsetDb)?'dB SPL':'dBFS',
  window_seconds:samples.length/rate,weightings,
  scope:'Son FFT penceresindeki A/C/Z ağırlıklı Leq ve weighted peak; mikrofon frekans düzeltmesi/IEC sınıfı değildir.'};
}
function browserRtaSnapshot(){
 if(!browserRtaAnalyser||!browserRtaContext)return {ok:false,error:'Android mikrofon akışı kapalı.'};
 const sampleRate=browserRtaContext.sampleRate,fftSize=browserRtaAnalyser.fftSize;
 browserRtaAnalyser.getFloatTimeDomainData(browserRtaTimeData);
 let peak=0,sumSquares=0;
 for(const v of browserRtaTimeData){const a=Math.abs(v);if(a>peak)peak=a;sumSquares+=v*v;}
 const rms=Math.sqrt(sumSquares/Math.max(1,browserRtaTimeData.length));
 const mode=$('rtaBands').value||'3',bounds=rtaBounds();
 const spectrum=browserPcmFractionalBands(browserRtaTimeData,sampleRate,mode,bounds[0],Math.min(bounds[1],sampleRate/2));
 const track=browserRtaStream?.getAudioTracks()[0],streamStale=!track||track.readyState!=='live'||track.muted===true;
 return {ok:true,ready:!streamStale,sample_rate:sampleRate,fft_size:fftSize,centers:spectrum.centers,band_dbfs:spectrum.band_dbfs,
  peak_dbfs:peak>0?20*Math.log10(peak):-120,rms_dbfs:rms>0?20*Math.log10(rms):-120,
  device:track?.label||rtaDeviceName,stream_stale:streamStale,
  spl_measurement:stagepulseMeasureSpl(browserRtaTimeData,sampleRate,rtaSplOffsetDb),
  calibrated_spl:rtaSplOffsetDb!==null,spl_db:rtaSplOffsetDb!==null?20*Math.log10(Math.max(rms,1e-12))+rtaSplOffsetDb:null,
  spl_calibration_offset_db:rtaSplOffsetDb,spl_calibration_reference_db:rtaSplReferenceDb,
  stream_status:streamStale?'Android ses girişi durdu veya susturuldu.':'Android PCM / WebAudio FFT; dBFS RMS',seconds_since_last_callback:streamStale?2.1:0};
}
let androidMicPermissionId=0;
function requestAndroidRuntimePermission(permission){
 const bridge=window.StagepulseAndroid;
 if(!bridge||typeof bridge.requestRuntimePermission!=='function')return Promise.resolve(true);
 const callbackId='media_'+(++androidMicPermissionId);
 window.__stagepulseMediaPermissionPending=window.__stagepulseMediaPermissionPending||new Map();
 window.__stagepulseResolveMediaPermission=(id,granted,message)=>{
  const pending=window.__stagepulseMediaPermissionPending.get(id);
  if(!pending)return;
  window.__stagepulseMediaPermissionPending.delete(id);
  if(granted)pending.resolve(true);
  else pending.reject(new Error(message||'Android medya izni verilmedi.'));
 };
 return new Promise((resolve,reject)=>{
  window.__stagepulseMediaPermissionPending.set(callbackId,{resolve,reject});
  try{bridge.requestRuntimePermission(permission,callbackId);}
  catch(error){window.__stagepulseMediaPermissionPending.delete(callbackId);reject(error);}
 });
}
async function startBrowserRta(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$('rtaStatus').textContent='Android WebView mikrofon yakalamayı desteklemiyor. WebView güncellemesini kontrol et.';return;}
 const token=++rtaGeneration;
 rtaSplOffsetDb=null;rtaSplReferenceDb=null;updateAndroidSplStatus();
 if(rtaPollTimer)clearTimeout(rtaPollTimer);
 rtaPollTimer=0;rtaRunning=false;rtaBusy=false;
 $('rtaStart').disabled=true;$('rtaStop').disabled=false;
 $('rtaStatus').textContent='Android mikrofon izni bekleniyor… Durdur düğmesi bekleyen izni iptal eder.';
 $('rtaInputMeter').textContent='Giriş seviyesi: ölçüm bekleniyor.';
 try{
  // Eski AudioContext.close() Android WebView'de beklemede kalıp izin
  // penceresinin açılmasını engelleyebiliyor. Kaynakları senkron temizle,
  // AudioContext kapanışını beklemeden getUserMedia çağrısına ilerle.
  if(browserRtaStream){try{browserRtaStream.getTracks().forEach(track=>track.stop());}catch(_){}browserRtaStream=null;}
  if(browserRtaContext){const previousContext=browserRtaContext;browserRtaContext=null;try{previousContext.close().catch(()=>{});}catch(_){}}
  browserRtaAnalyser=null;browserRtaTimeData=null;
  if(token!==rtaGeneration){$('rtaStart').disabled=false;$('rtaStop').disabled=true;return;}
  $('rtaStatus').textContent='Android WebView üzerinden mikrofon izni isteniyor…';
  // getUserMedia, WebChromeClient.onPermissionRequest akışını tetikler.
  // Android çalışma zamanı izni bu tek akışta istenir ve WebView'e verilir.
  const deviceId=$('rtaDevice').value;
  let reqAudio={echoCancellation:false,noiseSuppression:false,autoGainControl:false};
  if(deviceId)reqAudio.deviceId={ideal:deviceId};
  // Android çalışma zamanı iznini WebView getUserMedia çağrısından önce açıkça al.
  // Böylece sistem izin penceresi görünür ve WebChromeClient izin verilmiş akışı onaylar.
  await requestAndroidRuntimePermission('android.permission.RECORD_AUDIO');
  if(token!==rtaGeneration){$('rtaStart').disabled=false;$('rtaStop').disabled=true;return;}
  let acquiredStream;
  try{
   acquiredStream=await navigator.mediaDevices.getUserMedia({audio:reqAudio});
  }catch(e){
   if(e.name==='OverconstrainedError'||e.name==='NotFoundError'){
    acquiredStream=await navigator.mediaDevices.getUserMedia({audio:true});
   }else throw e;
  }
  if(token!==rtaGeneration){acquiredStream.getTracks().forEach(track=>track.stop());return;}
  browserRtaStream=acquiredStream;
  await refreshRtaDevices();
  if(token!==rtaGeneration){await stopBrowserRta();return;}
  browserRtaContext=new (window.AudioContext||window.webkitAudioContext)();
  await browserRtaContext.resume();
  if(token!==rtaGeneration){await stopBrowserRta();return;}
  browserRtaAnalyser=browserRtaContext.createAnalyser();
  rtaFftSize=Number($('rtaFftSize').value||16384);
  browserRtaAnalyser.fftSize=rtaFftSize;
  browserRtaAnalyser.smoothingTimeConstant=0.6;browserRtaAnalyser.minDecibels=-90;browserRtaAnalyser.maxDecibels=-30;
  const browserRtaSource=browserRtaContext.createMediaStreamSource(browserRtaStream);
  // Bazı Android WebView sürümleri, çıkışa bağlı olmayan AnalyserNode üzerinde
  // gerçek zamanlı örnek üretmiyor. Sessiz bir sink analiz zincirini canlı tutar.
  const browserRtaSilentSink=browserRtaContext.createGain();
  browserRtaSilentSink.gain.value=0;
  browserRtaSource.connect(browserRtaAnalyser);
  browserRtaAnalyser.connect(browserRtaSilentSink);
  browserRtaSilentSink.connect(browserRtaContext.destination);
  browserRtaTimeData=new Float32Array(browserRtaAnalyser.fftSize);
  rtaSampleRate=browserRtaContext.sampleRate;
  rtaDeviceName=browserRtaStream.getAudioTracks()[0]?.label||'Android mikrofonu';
  rtaRunning=true;resetRtaHistory();
  if($('homeMicStatus'))$('homeMicStatus').textContent='Aktif';
  $('rtaStart').disabled=true;$('rtaStop').disabled=false;
  updateRtaRangeInfo();
  $('rtaCaptureInfo').textContent='Android WebAudio mikrofon girişi. Bu grafik dBFS kestirimidir; kalibre edilmiş dB SPL, transfer-function veya standart akustik ölçüm değildir.';
  $('rtaStatus').textContent='Android mikrofonu açıldı · '+rtaSampleRate.toLocaleString('tr-TR')+' Hz · FFT '+rtaFftSize+'.';
  tickRta(token);
 }catch(err){
  if(token!==rtaGeneration){await stopBrowserRta();return;}
  rtaRunning=false;rtaSampleRate=0;
  await stopBrowserRta();
  $('rtaStart').disabled=false;$('rtaStop').disabled=true;
  if($('homeMicStatus'))$('homeMicStatus').textContent='Kapalı';
  $('rtaStatus').textContent='Android RTA başlatılamadı: '+(err.message||String(err))+' Mikrofon iznini ver ve başka kayıt uygulamalarını kapat.';
 }
}
async function startRta(){
 if(!api()){await startBrowserRta();return;}
 const token=++rtaGeneration; if(rtaPollTimer)clearTimeout(rtaPollTimer);rtaPollTimer=0;rtaRunning=false;rtaBusy=false;
 $('rtaStart').disabled=true;$('rtaStop').disabled=true;$('rtaStatus').textContent='Yerel ses sürücüsü açılıyor…';$('rtaInputMeter').textContent='Giriş seviyesi: ölçüm bekleniyor.';
 try{
  const rawDevice=$('rtaDevice').value;const selected=rawDevice===''?null:Number(rawDevice);const fftSize=Number($('rtaFftSize').value||16384);
  const result=await enqueueRtaCommand(async()=>{
   await api().stop_rta();
   if(token!==rtaGeneration)return {stale:true};
   const started=await api().start_rta(selected,fftSize);
   if(token!==rtaGeneration){await api().stop_rta();return {stale:true};}
   return started;
  });
  if(token!==rtaGeneration||result&&result.stale)return;
  if(!result||!result.ok)throw new Error(result&&result.error||'Mikrofon başlatılamadı.');
  rtaRunning=true;rtaSampleRate=Number(result.sample_rate)||0;rtaFftSize=Number(result.fft_size)||fftSize;rtaDeviceName=result.device||'Varsayılan giriş';resetRtaHistory();
  $('rtaStart').disabled=true;$('rtaStop').disabled=false;if($('homeMicStatus'))$('homeMicStatus').textContent='Aktif';
  updateRtaRangeInfo();$('rtaStatus').textContent=`Yerel mikrofon açıldı · ${rtaSampleRate.toLocaleString('tr-TR')} Hz · ${rtaFftSize} FFT. İlk spektrum penceresi hazırlanıyor…`;tickRta(token);
 }catch(err){if(token!==rtaGeneration)return;rtaRunning=false;rtaSampleRate=0;$('rtaStart').disabled=false;$('rtaStop').disabled=true;if($('homeMicStatus'))$('homeMicStatus').textContent='Kapalı';$('rtaCaptureInfo').textContent='Sorun giderme: 1) Windows giriş aygıtını seç ve sistem testinde seviye hareketini doğrula. 2) Masaüstü uygulamalarının mikrofon erişimini aç. 3) Başka uygulamanın mikrofonu kullanmadığını kontrol et. 4) Girişleri yenile ve yeniden dene.';updateRtaRangeInfo();$('rtaStatus').textContent='RTA başlatılamadı: '+rtaMicError(err);}
}
async function stopRta(showStatus=true){
 rtaGeneration++;
 if(rtaPollTimer)clearTimeout(rtaPollTimer);rtaPollTimer=0;rtaRunning=false;rtaBusy=false;
 await stopBrowserRta();
 try{if(api())await enqueueRtaCommand(()=>api().stop_rta());}catch(_){}
 rtaSampleRate=0;rtaDeviceName='';rtaSplOffsetDb=null;rtaSplReferenceDb=null;updateAndroidSplStatus();resetRtaHistory();
 if($('rtaStart'))$('rtaStart').disabled=false;if($('rtaStop'))$('rtaStop').disabled=true;
 if($('homeMicStatus'))$('homeMicStatus').textContent='Kapalı';
 if($('rtaInputMeter'))$('rtaInputMeter').textContent='Giriş seviyesi: ölçüm durduruldu.';
 updateRtaRangeInfo();if(showStatus&&$('rtaStatus'))$('rtaStatus').textContent='Yerel mikrofon yakalama kapatıldı.';if(activeRoute==='rta')drawRtaPlaceholder();
}
function updateRtaRangeInfo(){
 const bounds=rtaBounds(),full=rtaFullBandCenters();rtaViewMin=bounds[0];rtaViewMax=bounds[1];rtaAvailableMax=full.length?full[full.length-1]:0;
 $('rtaAxisMin').textContent=rtaFormatHz(rtaViewMin);$('rtaAxisMax').textContent=rtaFormatHz(rtaViewMax);
 const availableInView=full.filter(f=>f>=rtaViewMin&&f<=rtaViewMax),fftSize=rtaFftSize||Number($('rtaFftSize').value||16384),bin=rtaSampleRate?rtaSampleRate/fftSize:0;
 let note=`Tam bant merkezleri: ${availableInView.length} · FFT: ${fftSize} · bin aralığı: ${bin?bin.toFixed(2)+' Hz':'mikrofon açılınca hesaplanır'}`;
 if(!rtaSampleRate)note+=' · örnekleme hızı mikrofon açılınca belirlenir';
 const rangeOptions={'20-20000':[20,20000],'31.5-16000':[31.5,16000],'63-8000':[63,8000],'125-4000':[125,4000]};const requested=$('rtaRange')?.value||'auto';const customMin=Number($('rtaCustomMin')?.value||20),customMax=Number($('rtaCustomMax')?.value||20000);const requestedRange=requested==='custom'?[customMin,customMax]:(rangeOptions[requested]||[20,rtaAvailableMax]);const requestedMax=requested==='auto'?rtaAvailableMax:requestedRange[1];
 if(rtaSampleRate&&requestedMax>rtaAvailableMax)note+=` · seçilen üst sınır örnekleme/Nyquist nedeniyle ${rtaFormatHz(rtaAvailableMax)} olarak daraltıldı.`;if(rtaSampleRate&&requested==='custom'&&requestedRange[0]>=rtaAvailableMax)note+=` · alt sınırın üzerinde tam bant kalmadı; grafik kullanılabilir bandı göstermek için ${rtaFormatHz(rtaViewMin)} değerine genişletildi.`;
 if(!rtaRunning&&rtaSampleRate===0)note+=' · önizleme 48 kHz varsayımıdır, ölçüm değildir.';
 $('rtaStatus').textContent=note;
 if(rtaSmoothed&&rtaFreqs.length)drawRta(rtaSmoothed);
}
function updateRtaOptimizer(centers, values){
 const out=$('rtaOptimizerOutput');if(!out)return;
 if(!$('rtaOptimizeEnabled').checked){out.textContent='Canlı öneriler kapalı. Grafik çalışmaya devam eder.';return;}
 if(!$('rtaOptimizerTestSignalConfirm').checked){rtaOptimizerHistory=[];out.textContent='EQ adayı üretmek için pembe gürültü veya sabit bantlı test sinyali kullanımını onayla. Müzik/konuşma programında öneri üretilmez.';return;}
 if(!Array.isArray(centers)||!Array.isArray(values)||centers.length!==values.length||!values.length){out.textContent='Geçerli spektrum yok.';return;}
 rtaOptimizerHistory.push(values.slice());if(rtaOptimizerHistory.length>12)rtaOptimizerHistory.shift();
 if(rtaOptimizerHistory.length<8){out.textContent=`Kararlı örnekler toplanıyor: ${rtaOptimizerHistory.length}/8. Bu sırada EQ önerisi üretilmez.`;return;}
 const median=(a)=>{const s=a.slice().sort((x,y)=>x-y);return s.length%2?s[(s.length-1)/2]:(s[s.length/2-1]+s[s.length/2])/2;};
 const robust=centers.map((_,i)=>median(rtaOptimizerHistory.map(row=>row[i]).filter(Number.isFinite)));
 let cuts=[];try{cuts=AcousticMath.recommendCuts(centers,robust,Number($('rtaPeakThreshold').value||6));}catch(e){out.textContent='Öneriler hesaplanamadı: '+e.message;return;}
 if(!cuts.length){out.textContent=`Son ${rtaOptimizerHistory.length} yumuşatılmış örnekte eşik üzerinde dar bantlı tepe bulunmadı. Bu durum sistemin düz olduğunu kanıtlamaz; ölçüm mikrofonu/konum yanıtı bilinmiyor.`;return;}
 out.innerHTML='<p>Son '+rtaOptimizerHistory.length+' örneğin medyanından adaylar. Kesim miktarı en fazla 3 dB ile sınırlandırıldı; otomatik uygulanmaz.</p><div class="report-table">'+cuts.map(x=>`<div>${rtaFormatHz(x.frequencyHz)}</div><div>Komşu bant medyanından +${fmt(x.excessDb,1)} dB · aday kesim ${x.suggestedCutDb} dB · yaklaşık Q ${fmt(x.qApprox,1)}</div>`).join('')+'</div><p class="muted">Önce mikrofon konumunu değiştirip tekrarla. Aynı tepe birden fazla konumda görünmeli ve dinleme/transfer-function ölçümüyle doğrulanmalı. Oda kaynaklı çukurlara boost uygulanmaz.</p>';
}

async function tickRta(token){
 if(!rtaRunning||token!==rtaGeneration)return;
 if(activeRoute!=='rta'){stopRta(false);return;}
 if(rtaBusy){rtaPollTimer=setTimeout(()=>tickRta(token),120);return;}
 rtaBusy=true;
 try{
  const bounds=rtaBounds();rtaViewMin=bounds[0];rtaViewMax=bounds[1];
  const snapshot=api()?await api().get_rta_snapshot($('rtaBands').value,rtaViewMin,rtaViewMax):browserRtaSnapshot();
  if(!rtaRunning||token!==rtaGeneration||activeRoute!=='rta')return;
  if(!snapshot||!snapshot.ok){$('rtaStatus').textContent='RTA veri hatası: '+(snapshot&&snapshot.error||'bilinmeyen durum');}
  else{
   rtaSampleRate=Number(snapshot.sample_rate)||rtaSampleRate;rtaFftSize=Number(snapshot.fft_size)||rtaFftSize;
   const centers=snapshot.centers||[],rawValues=snapshot.band_dbfs||[],values=applyRtaMicCorrection(centers,rawValues);
   const changed=centers.length!==rtaFreqs.length||centers.some((f,i)=>f!==rtaFreqs[i]);
   if(changed){rtaFreqs=centers.slice();resetRtaHistory();}
   if(snapshot.stream_stale){rtaSmoothed=null;rtaPeak=null;rtaTraceHistory=[];drawRtaPlaceholder();}
   else if(snapshot.ready){const now=performance.now(),dt=rtaLastTime?Math.max(.001,(now-rtaLastTime)/1000):.1;rtaLastTime=now;const tau={fast:.12,medium:.18,slow:.5}[$('rtaSmooth').value]||.18;rtaSmoothed=RtaMath.smooth(rtaSmoothed,values,dt,tau);rtaPeak=rtaPeak&&rtaPeak.length===rtaSmoothed.length?rtaPeak.map((v,i)=>Math.max(v,rtaSmoothed[i])):rtaSmoothed.slice();rtaTraceHistory.push(rtaSmoothed.slice());if(rtaTraceHistory.length>4)rtaTraceHistory.shift();drawRta(rtaSmoothed);updateRtaOptimizer(centers,rtaSmoothed);}
   const peak=Number(snapshot.peak_dbfs??-120),rms=Number(snapshot.rms_dbfs??-120),peakWarn=peak>-1?' · Kırpılmaya çok yakın!':peak<-60?' · Çok düşük giriş; kazancı kontrol et.':' · Giriş alınıyor.';
   const splReadout=rtaSplOffsetDb===null?'':' · RMS '+(rms+rtaSplOffsetDb).toFixed(1)+' dB SPL (oturum kalibrasyonu)';
   const splWeights=snapshot.spl_measurement&&snapshot.spl_measurement.weightings||{};
   const splUnits=snapshot.spl_measurement&&snapshot.spl_measurement.units||'dBFS';
   const splWeightedText=['A','C','Z'].map(k=>{const v=splWeights[k]&&Number(splWeights[k].leq_db);return Number.isFinite(v)?'L'+k+'eq '+v.toFixed(1)+' '+splUnits:'';}).filter(Boolean).join(' / ');
   $('rtaInputMeter').textContent=`Giriş peak: ${peak.toFixed(1)} dBFS · RMS: ${rms.toFixed(1)} dBFS${splReadout}${splWeightedText?' · '+splWeightedText:''}${peakWarn}`;updateRtaMeters(peak,rms);
   const bin=snapshot.sample_rate/snapshot.fft_size;
   const status=snapshot.stream_status?`\nSürücü uyarısı: ${snapshot.stream_status}`:'';
   const bandNote=rtaAvailableMax&&rtaViewMax>rtaAvailableMax?`\nTam bandın üst merkezi: ${rtaFormatHz(rtaAvailableMax)}; daha üst bantlar akış örnekleme hızında eksik kalır.`:'';
   const splText=rtaSplOffsetDb===null?'SPL kalibrasyonu yok; A/C/Z değerleri dBFS olarak gösterilir.':`1 kHz kalibratör referansı ${rtaSplReferenceDb} dB SPL; A/C/Z ağırlıklı Leq değerleri oturum düzeltmesiyle gösterilir.`;
   const splWindowSeconds=Number(snapshot.spl_measurement&&snapshot.spl_measurement.window_seconds||0);
   const splWindowNote=splWindowSeconds>0?` A/C/Z Leq penceresi ${splWindowSeconds.toFixed(2)} s; uzun süreli LAeq değildir.`:'';
   $('rtaCaptureInfo').textContent=`Aygıt: ${snapshot.device||rtaDeviceName}\n${api()?'Yerel PortAudio akışı':'Android WebAudio akışı'}: ${Number(snapshot.sample_rate).toLocaleString('tr-TR')} Hz · FFT: ${snapshot.fft_size} · bin aralığı: ${bin.toFixed(2)} Hz · Nyquist: ${rtaFormatHz(snapshot.sample_rate/2)}\nBant güçleri dBFS RMS olarak gösterilir. ${splText}${splWindowNote} Mikrofon frekans düzeltmesi veya IEC uygunluğu sağlanmaz.${bandNote}${status}`;
   if($('rtaCalibrationStatus'))updateAndroidSplStatus();
   if(snapshot.ready)$('rtaStatus').textContent=`${centers.length} bant · ${snapshot.sample_rate.toLocaleString('tr-TR')} Hz giriş · FFT ${snapshot.fft_size}${snapshot.stream_status?' · sürücü uyarısını kontrol et.':''}`;
   else if(Number(snapshot.seconds_since_last_callback||0)>2)$('rtaStatus').textContent='Mikrofon akışı açıldı ancak örnek verisi gelmiyor. Windows giriş aygıtını, izinleri ve sürücü durumunu kontrol et.';else $('rtaStatus').textContent='Mikrofondan örnekler alınıyor; ilk FFT penceresi hazırlanıyor…';
  }
 }catch(err){$('rtaStatus').textContent='RTA okuması başarısız: '+(err.message||String(err));}
 finally{rtaBusy=false;if(rtaRunning&&activeRoute==='rta'&&token===rtaGeneration)rtaPollTimer=setTimeout(()=>tickRta(token),100);}
}
function drawRtaPlaceholder(){const c=$('rtaCanvas');if(!c)return;const rect=c.getBoundingClientRect();if(rect.width<32)return;const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1)),ctx=c.getContext('2d');c.width=Math.max(280,Math.floor(rect.width*dpr));c.height=Math.floor(Math.max(240,rect.height)*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const w=c.width/dpr,h=c.height/dpr;drawRtaGrid(ctx,w,h);if(rtaSmoothed)drawRta(rtaSmoothed);}
function drawRta(values){
 const c=$('rtaCanvas');if(!c||!Array.isArray(values)||!rtaFreqs.length)return;
 const ctx=c.getContext('2d'),dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1)),rect=c.getBoundingClientRect();
 if(rect.width<32)return;
 const w=Math.max(320,rect.width),h=Math.max(300,rect.height);
 if(c.width!==Math.floor(w*dpr)||c.height!==Math.floor(h*dpr)){c.width=Math.floor(w*dpr);c.height=Math.floor(h*dpr);}
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const pad={l:54,r:18,t:24,b:42},floor=-96,ceil=0,offset=Math.max(-60,Math.min(60,Number($('rtaOffset').value||0)));
 const x=f=>pad.l+Math.log(Math.max(rtaViewMin,f)/rtaViewMin)/Math.log(rtaViewMax/rtaViewMin)*(w-pad.l-pad.r);
 const y=v=>pad.t+(ceil-Math.max(floor,Math.min(ceil,v+offset)))/(ceil-floor)*(h-pad.t-pad.b);
 drawRtaGrid(ctx,w,h);
 const valid=rtaFreqs.map((f,i)=>({f,v:Number(values[i])})).filter(p=>p.f>=rtaViewMin&&p.f<=rtaViewMax&&Number.isFinite(p.v));
 if(!valid.length)return;
 const colors=['#42d6b0','#78a9ff','#e77be7','#ff9c57'];
 rtaTraceHistory.slice(-4).forEach((row,ri)=>{
  if(row.length!==rtaFreqs.length)return;
  ctx.beginPath();ctx.strokeStyle=colors[ri%colors.length];ctx.globalAlpha=.58;ctx.lineWidth=1.35;
  row.forEach((v,i)=>{const px=x(rtaFreqs[i]);if(i===0)ctx.moveTo(px,y(v));else ctx.lineTo(px,y(v));});ctx.stroke();
 });
 ctx.globalAlpha=1;
 const step=valid.length>1?Math.max(2,(x(valid[1].f)-x(valid[0].f))*.78):8;
 valid.forEach(p=>{
  const px=x(p.f),py=y(p.v),base=y(floor),grad=ctx.createLinearGradient(0,py,0,base);
  grad.addColorStop(0,'#ffe6a0');grad.addColorStop(.42,'#d7ad50');grad.addColorStop(1,'rgba(211,163,61,.12)');
  ctx.fillStyle=grad;ctx.fillRect(px-step/2,py,Math.max(2,step),Math.max(1,base-py));
 });
 ctx.beginPath();ctx.strokeStyle='#f5d98d';ctx.lineWidth=2.15;ctx.lineJoin='round';
 valid.forEach((p,i)=>{if(i===0)ctx.moveTo(x(p.f),y(p.v));else ctx.lineTo(x(p.f),y(p.v));});ctx.stroke();
 if(rtaPeak&&rtaPeak.length===rtaFreqs.length){
  ctx.beginPath();ctx.strokeStyle='#e9f1ff';ctx.lineWidth=1.1;ctx.setLineDash([4,4]);
  rtaFreqs.forEach((f,i)=>{if(i===0)ctx.moveTo(x(f),y(rtaPeak[i]));else ctx.lineTo(x(f),y(rtaPeak[i]));});
  ctx.stroke();ctx.setLineDash([]);
 }
 const peakPoint=valid.reduce((best,p)=>p.v>best.v?p:best,valid[0]);
 if(peakPoint){
  const px=x(peakPoint.f),py=y(peakPoint.v);ctx.fillStyle='#ffbd66';ctx.beginPath();ctx.arc(px,py,3.2,0,Math.PI*2);ctx.fill();
  ctx.font='600 10px Segoe UI';ctx.textAlign=px>w*.72?'right':'left';ctx.fillStyle='#fff0c9';
  ctx.fillText(rtaFormatHz(peakPoint.f)+' · '+peakPoint.v.toFixed(1)+' dBFS',px+(px>w*.72?-7:7),Math.max(14,py-9));
 }
}
function drawRtaGrid(ctx,w,h){
 ctx.clearRect(0,0,w,h);
 const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#101d32');bg.addColorStop(1,'#09111f');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 const pad={l:54,r:18,t:24,b:42},floor=-96,ceil=0;
 ctx.strokeStyle='rgba(117,151,194,.18)';ctx.lineWidth=1;ctx.fillStyle='#a9bad0';ctx.font='10px Segoe UI';ctx.textAlign='right';
 for(let db=0;db>=floor;db-=12){const yy=pad.t+(ceil-db)/(ceil-floor)*(h-pad.t-pad.b);ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(w-pad.r,yy);ctx.stroke();ctx.fillText(String(db),pad.l-8,yy+3);}
 ctx.textAlign='center';
 for(const f of rtaTicks.filter(f=>f>=rtaViewMin&&f<=rtaViewMax)){const xx=pad.l+Math.log(f/rtaViewMin)/Math.log(rtaViewMax/rtaViewMin)*(w-pad.l-pad.r);ctx.beginPath();ctx.moveTo(xx,pad.t);ctx.lineTo(xx,h-pad.b);ctx.stroke();ctx.fillStyle='#a9bad0';ctx.fillText(f>=1000?(f/1000).toLocaleString('tr-TR',{maximumFractionDigits:1})+'k':String(f).replace('.',','),xx,h-17);}
 ctx.textAlign='left';ctx.fillStyle='#9db2ce';ctx.font='9px Segoe UI';ctx.fillText('dBFS',8,14);
}
function updateRtaMeters(peak,rms){
 const p=Math.max(0,Math.min(100,(Number(peak)+72)/72*100)),r=Math.max(0,Math.min(100,(Number(rms)+72)/72*100));
 const pf=$('rtaPeakMeterFill'),rf=$('rtaRmsMeterFill');
 if(pf)pf.style.width=p.toFixed(1)+'%';if(rf)rf.style.width=r.toFixed(1)+'%';
 if($('rtaPeakMeterValue'))$('rtaPeakMeterValue').textContent=Number(peak).toFixed(1)+' dBFS';
 if($('rtaRmsMeterValue'))$('rtaRmsMeterValue').textContent=Number(rms).toFixed(1)+' dBFS';
}


function updateAndroidSplStatus(){
 const out=$('rtaCalibrationStatus');if(!out)return;
 out.textContent=rtaSplOffsetDb===null
  ?'Kalibrasyon yapılmadı. dBFS gösterimi kullanılacak.'
  :`Oturum kalibrasyonu etkin · ${rtaSplReferenceDb} dB SPL referans · düzeltme ${rtaSplOffsetDb.toFixed(1)} dB. Mikrofon ve giriş kazancı değişirse yeniden kalibre et.`;
}
function calibrateAndroidSpl(){
 if(!rtaRunning||!browserRtaAnalyser){$('rtaCalibrationStatus').textContent='Önce mikrofonu başlat.';return;}
 const reference=Number($('rtaCalibratorLevel')?.value||94);
 const snapshot=browserRtaSnapshot();
 if(!snapshot?.ready||snapshot.stream_stale){$('rtaCalibrationStatus').textContent='Ses girişi güncel değil. Kalibratör sinyali ve mikrofon bağlantısını kontrol et.';return;}
 const measured=Number(snapshot?.rms_dbfs);
 if(!Number.isFinite(measured)||measured < -70 || measured > -3){
  $('rtaCalibrationStatus').textContent='Kalibrasyon yapılamadı. 1 kHz kalibratör açıkken sabit sinyal ver; giriş seviyesi -70 ile -3 dBFS arasında olmalı.';
  return;
 }
 rtaSplReferenceDb=reference;rtaSplOffsetDb=reference-measured;
 updateAndroidSplStatus();
 $('rtaCalibrationStatus').textContent+=` Ölçülen RMS: ${measured.toFixed(1)} dBFS.`;
}
function clearAndroidSplCalibration(){
 rtaSplOffsetDb=null;rtaSplReferenceDb=null;updateAndroidSplStatus();
}

/* Android live stereo H1 Transfer Function. One USB interface, two synchronized input channels. */
let androidTfStream=null,androidTfContext=null,androidTfSource=null,androidTfProcessor=null,androidTfSink=null;
let androidTfTimer=0,androidTfRunning=false,androidTfGeneration=0,androidTfError='',androidTfLastCallback=0;
let androidTfFftSize=16384,androidTfAveragesTarget=8,androidTfAverageCount=0,androidTfSampleRate=0;
let androidTfRefBuffer=null,androidTfMicBuffer=null,androidTfWritePos=0,androidTfFilled=0,androidTfFramesSince=0;
let androidTfSxx=null,androidTfSyy=null,androidTfSyxRe=null,androidTfSyxIm=null;
let androidTfPeakRef=-120,androidTfPeakMic=-120,androidTfDeviceName='',androidTfChannelVerified=false;
function androidTfFft(real,imag){
 const n=real.length;
 for(let i=1,j=0;i<n;i++){
  let bit=n>>1;
  for(;j&bit;bit>>=1)j^=bit;
  j^=bit;
  if(i<j){let t=real[i];real[i]=real[j];real[j]=t;t=imag[i];imag[i]=imag[j];imag[j]=t;}
 }
 for(let len=2;len<=n;len<<=1){
  const angle=-2*Math.PI/len,wlenR=Math.cos(angle),wlenI=Math.sin(angle),half=len>>1;
  for(let i=0;i<n;i+=len){
   let wr=1,wi=0;
   for(let j=0;j<half;j++){
    const uR=real[i+j],uI=imag[i+j],vR=real[i+j+half]*wr-imag[i+j+half]*wi,vI=real[i+j+half]*wi+imag[i+j+half]*wr;
    real[i+j]=uR+vR;imag[i+j]=uI+vI;real[i+j+half]=uR-vR;imag[i+j+half]=uI-vI;
    const next=wr*wlenR-wi*wlenI;wi=wr*wlenI+wi*wlenR;wr=next;
   }
  }
 }
}
function androidTfProcessBlock(input){
 if(!androidTfRunning||!androidTfRefBuffer)return;
 if(input.numberOfChannels<2){androidTfError='Seçilen giriş yalnızca mono kanal sağlıyor. Stereo TF için aynı USB ses kartında iki bağımsız giriş gerekir.';return;}
 const ref=input.getChannelData(0),mic=input.getChannelData(1),n=Math.min(ref.length,mic.length),size=androidTfFftSize;
 if(!androidTfChannelVerified){let p0=0,p1=0,diff=0;for(let i=0;i<n;i++){p0+=ref[i]*ref[i];p1+=mic[i]*mic[i];const d=ref[i]-mic[i];diff+=d*d;}const r0=Math.sqrt(p0/Math.max(1,n)),r1=Math.sqrt(p1/Math.max(1,n)),rd=Math.sqrt(diff/Math.max(1,n));if(r0>.001&&r1>.001&&rd<Math.max(r0,r1)*.0001){androidTfError='Android iki kanalı aynı mono sinyal olarak sunuyor. Gerçek bağımsız CH0/CH1 girişleri olan USB ses kartı kullan.';return;}if(r0>.001&&r1>.001)androidTfChannelVerified=true;}
 let peakR=0,peakM=0;
 for(let i=0;i<n;i++){
  const x=Number.isFinite(ref[i])?ref[i]:0,y=Number.isFinite(mic[i])?mic[i]:0;
  androidTfRefBuffer[androidTfWritePos]=x;androidTfMicBuffer[androidTfWritePos]=y;
  androidTfWritePos=(androidTfWritePos+1)%size;
  if(androidTfFilled<size)androidTfFilled++;
  peakR=Math.max(peakR,Math.abs(x));peakM=Math.max(peakM,Math.abs(y));
 }
 androidTfPeakRef=peakR>0?20*Math.log10(peakR):-120;androidTfPeakMic=peakM>0?20*Math.log10(peakM):-120;
 androidTfFramesSince+=n;androidTfLastCallback=performance.now();
 const hop=Math.max(512,Math.floor(size/4));
 if(androidTfFilled<size||androidTfFramesSince<hop)return;
 androidTfFramesSince=0;
 const xr=new Float64Array(size),xi=new Float64Array(size),yr=new Float64Array(size),yi=new Float64Array(size);
 let windowEnergy=0;
 for(let i=0;i<size;i++){
  const idx=(androidTfWritePos+i)%size,w=.5-.5*Math.cos(2*Math.PI*i/(size-1));
  xr[i]=androidTfRefBuffer[idx]*w;yr[i]=androidTfMicBuffer[idx]*w;windowEnergy+=w*w;
 }
 androidTfFft(xr,xi);androidTfFft(yr,yi);
 const bins=size/2+1,target=androidTfAveragesTarget;
 for(let k=0;k<bins;k++){
  const pxx=(xr[k]*xr[k]+xi[k]*xi[k])/windowEnergy;
  const pyy=(yr[k]*yr[k]+yi[k]*yi[k])/windowEnergy;
  const re=(xr[k]*yr[k]+xi[k]*yi[k])/windowEnergy;
  const im=(xr[k]*yi[k]-xi[k]*yr[k])/windowEnergy;
  if(androidTfAverageCount<target){
   androidTfSxx[k]+=pxx;androidTfSyy[k]+=pyy;androidTfSyxRe[k]+=re;androidTfSyxIm[k]+=im;
  }else{
   androidTfSxx[k]+=(pxx-androidTfSxx[k]/target);
   androidTfSyy[k]+=(pyy-androidTfSyy[k]/target);
   androidTfSyxRe[k]+=(re-androidTfSyxRe[k]/target);
   androidTfSyxIm[k]+=(im-androidTfSyxIm[k]/target);
  }
 }
 if(androidTfAverageCount<target)androidTfAverageCount++;
}
function androidTfSnapshot(){
 const sr=androidTfSampleRate,size=androidTfFftSize,target=androidTfAveragesTarget,count=androidTfAverageCount;
 const ratio=Math.pow(10,1/20),base=[20,25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000,20000];
 const centers=base.filter(f=>f*ratio<=sr/2*.999),freqStep=sr/size,mag=[],phase=[],coherence=[];
 const divisor=Math.max(1,Math.min(count,target));
 for(const center of centers){
  const low=center/ratio,high=center*ratio,first=Math.max(1,Math.ceil(low/freqStep)),last=Math.min(size/2,Math.floor(high/freqStep));
  let weight=0,hRe=0,hIm=0,coh=0;
  for(let k=first;k<=last;k++){
   const sxx=androidTfSxx[k]/divisor,syy=androidTfSyy[k]/divisor,re=androidTfSyxRe[k]/divisor,im=androidTfSyxIm[k]/divisor;
   if(sxx<=1e-24)continue;
   weight+=sxx;hRe+=(re/sxx)*sxx;hIm+=(im/sxx)*sxx;
   const den=sxx*syy;coh+=den>1e-24?Math.max(0,Math.min(1,(re*re+im*im)/(den)))*sxx:0;
  }
  if(weight<=1e-24){mag.push(-60);phase.push(0);coherence.push(0);}
  else{const hr=hRe/weight,hi=hIm/weight;mag.push(Math.max(-60,Math.min(30,20*Math.log10(Math.max(1e-6,Math.hypot(hr,hi))))));phase.push(Math.atan2(hi,hr)*180/Math.PI);coherence.push(Math.max(0,Math.min(1,coh/weight)));}
 }
 const stale=!androidTfLastCallback||performance.now()-androidTfLastCallback>2000;
 return {centers,mag,phase,coherence,ready:count>=target&&!stale,stale,averages:count,averagesTarget:target,sampleRate:sr,fftSize:size,peakRef:androidTfPeakRef,peakMic:androidTfPeakMic};
}
function drawAndroidTfChart(id,centers,values,min,max,suffix){
 const canvas=$(id);if(!canvas)return;
 const rect=canvas.getBoundingClientRect();if(rect.width<32)return;
 const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1)),w=Math.max(280,rect.width),h=Math.max(170,rect.height||210);
 canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);
 const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const pad={l:44,r:12,t:12,b:30},x=f=>pad.l+Math.log(Math.max(20,f)/20)/Math.log(20000/20)*(w-pad.l-pad.r),y=v=>pad.t+(max-Math.max(min,Math.min(max,v)))/(max-min)*(h-pad.t-pad.b);
 ctx.fillStyle='#0b1423';ctx.fillRect(0,0,w,h);ctx.strokeStyle='rgba(130,160,195,.22)';ctx.fillStyle='#a9bad0';ctx.font='10px sans-serif';ctx.textAlign='right';
 const step=suffix===''?0.25:suffix==='°'?60:12;
 for(let v=min;v<=max+1e-6;v+=step){const yy=y(v);ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(w-pad.r,yy);ctx.stroke();ctx.fillText(String(Math.round(v*100)/100),pad.l-6,yy+3);}
 ctx.textAlign='center';for(const f of [20,50,100,500,1000,5000,10000,20000]){const xx=x(f);ctx.beginPath();ctx.moveTo(xx,pad.t);ctx.lineTo(xx,h-pad.b);ctx.stroke();ctx.fillText(f>=1000?(f/1000)+'k':String(f),xx,h-9);}
 const valid=centers.map((f,i)=>({f,v:values[i]})).filter(p=>Number.isFinite(p.v));
 if(!valid.length)return;
 ctx.strokeStyle='#f1d18a';ctx.lineWidth=2;ctx.beginPath();
 valid.forEach((p,i)=>{if(i===0)ctx.moveTo(x(p.f),y(p.v));else ctx.lineTo(x(p.f),y(p.v));});ctx.stroke();
}
async function refreshAndroidTfDevices(){
 const select=$('androidTfDevice');if(!select)return;
 const current=select.value;select.innerHTML='<option value="">Varsayılan giriş</option>';
 try{
  const devices=await navigator.mediaDevices?.enumerateDevices?.()||[];
  const inputs=devices.filter(d=>d.kind==='audioinput');
  inputs.forEach((d,i)=>{const option=document.createElement('option');option.value=d.deviceId;option.textContent=d.label||('Android ses girişi '+(i+1));select.appendChild(option);});
  if(inputs.some(d=>d.deviceId===current))select.value=current;
  $('androidTfStatus').textContent=inputs.length+' ses girişi bulundu. İki kanallı USB ses kartını seç; giriş kanalı sayısı akış açılırken ayrıca doğrulanacak.';
 }catch(error){$('androidTfStatus').textContent='Ses girişleri listelenemedi: '+(error.message||String(error));}
}
async function stopAndroidTf(showMessage=true){
 androidTfGeneration++;androidTfRunning=false;if(androidTfTimer)clearTimeout(androidTfTimer);androidTfTimer=0;
 if(androidTfProcessor){androidTfProcessor.onaudioprocess=null;try{androidTfProcessor.disconnect();}catch(_){}androidTfProcessor=null;}
 try{androidTfSource?.disconnect();}catch(_){}androidTfSource=null;
 try{androidTfSink?.disconnect();}catch(_){}androidTfSink=null;
 if(androidTfStream){androidTfStream.getTracks().forEach(t=>{try{t.stop();}catch(_){}});androidTfStream=null;}
 if(androidTfContext){const c=androidTfContext;androidTfContext=null;try{await c.close();}catch(_){}}
 if($('androidTfStart'))$('androidTfStart').disabled=false;
 if($('androidTfStop'))$('androidTfStop').disabled=true;
 drawAndroidTfChart('androidTfMagnitude',[],[],-36,18,' dB');
 drawAndroidTfChart('androidTfPhase',[],[],-180,180,'°');
 drawAndroidTfChart('androidTfCoherence',[],[],0,1,'');
 if(showMessage&&$('androidTfStatus'))$('androidTfStatus').textContent='Canlı TF durduruldu.';
}
async function startAndroidTf(){
 await stopAndroidTf(false);
 const token=++androidTfGeneration,select=$('androidTfDevice'),deviceId=select?.value||'';
 androidTfError='';androidTfChannelVerified=false;androidTfAverageCount=0;androidTfLastCallback=0;androidTfFilled=0;androidTfWritePos=0;androidTfFramesSince=0;
 androidTfFftSize=Number($('androidTfFft')?.value||16384);androidTfAveragesTarget=Number($('androidTfAverages')?.value||8);
 $('androidTfStart').disabled=true;$('androidTfStop').disabled=false;
 $('androidTfStatus').textContent='Mikrofon izni ve iki kanallı USB giriş bekleniyor…';
 try{
  await requestAndroidRuntimePermission('android.permission.RECORD_AUDIO');
  if(token!==androidTfGeneration)return;
  const audio={echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:{exact:2}};
  if(deviceId)audio.deviceId={exact:deviceId};
  androidTfStream=await navigator.mediaDevices.getUserMedia({audio});
  if(token!==androidTfGeneration){androidTfStream.getTracks().forEach(t=>t.stop());androidTfStream=null;return;}
  await refreshAndroidTfDevices();
  if(token!==androidTfGeneration){await stopAndroidTf(false);return;}
  const track=androidTfStream.getAudioTracks()[0],settings=track?.getSettings?.()||{};
  if(Number(settings.channelCount)>0&&Number(settings.channelCount)<2)throw new Error('Seçilen aygıt Android tarafından mono olarak sunuldu. İki bağımsız giriş kanalı olan USB ses kartı gerekli.');
  androidTfContext=new (window.AudioContext||window.webkitAudioContext)();
  await androidTfContext.resume();
  if(token!==androidTfGeneration){await stopAndroidTf(false);return;}
  androidTfSampleRate=androidTfContext.sampleRate;
  androidTfDeviceName=track?.label||'Android USB ses girişi';
  const size=androidTfFftSize,bins=size/2+1;
  androidTfRefBuffer=new Float32Array(size);androidTfMicBuffer=new Float32Array(size);
  androidTfSxx=new Float64Array(bins);androidTfSyy=new Float64Array(bins);androidTfSyxRe=new Float64Array(bins);androidTfSyxIm=new Float64Array(bins);
  androidTfSource=androidTfContext.createMediaStreamSource(androidTfStream);
  androidTfProcessor=androidTfContext.createScriptProcessor(4096,2,2);
  androidTfSink=androidTfContext.createGain();androidTfSink.gain.value=0;
  androidTfProcessor.onaudioprocess=event=>androidTfProcessBlock(event.inputBuffer);
  androidTfSource.connect(androidTfProcessor);androidTfProcessor.connect(androidTfSink);androidTfSink.connect(androidTfContext.destination);
  androidTfRunning=true;
  $('androidTfStatus').textContent='Canlı H1 başlatıldı · '+androidTfDeviceName+' · '+androidTfSampleRate.toLocaleString('tr-TR')+' Hz · CH0 referans / CH1 ölçüm.';
  tickAndroidTf(token);
 }catch(error){
  if(token!==androidTfGeneration)return;
  const message=error.message||String(error);await stopAndroidTf(false);
  $('androidTfStatus').textContent='Canlı TF başlatılamadı: '+message;
 }
}
function tickAndroidTf(token){
 if(!androidTfRunning||token!==androidTfGeneration)return;
 if(activeRoute!=='rta'){stopAndroidTf(false);return;}
 if(androidTfError){$('androidTfStatus').textContent=androidTfError;stopAndroidTf(false);return;}
 const snapshot=androidTfSnapshot();
 if(snapshot.stale){
  drawAndroidTfChart('androidTfMagnitude',[],[],-36,18,' dB');
  drawAndroidTfChart('androidTfPhase',[],[],-180,180,'°');
  drawAndroidTfChart('androidTfCoherence',[],[],0,1,'');
 }else if(snapshot.averages>0){
  drawAndroidTfChart('androidTfMagnitude',snapshot.centers,snapshot.mag,-36,18,' dB');
  drawAndroidTfChart('androidTfPhase',snapshot.centers,snapshot.phase,-180,180,'°');
  drawAndroidTfChart('androidTfCoherence',snapshot.centers,snapshot.coherence,0,1,'');
 }
 $('androidTfStatus').textContent='Canlı H1 · '+androidTfDeviceName+' · '+snapshot.sampleRate.toLocaleString('tr-TR')+' Hz · FFT '+snapshot.fftSize+' · Ortalama '+snapshot.averages+'/'+snapshot.averagesTarget+'\nCH0 '+snapshot.peakRef.toFixed(1)+' dBFS peak · CH1 '+snapshot.peakMic.toFixed(1)+' dBFS peak'+(snapshot.stale?' · UYARI: ses akışı kesildi.':snapshot.ready?' · ölçüm hazır.':' · ortalama hazırlanıyor.');
 androidTfTimer=setTimeout(()=>tickAndroidTf(token),200);
}
function initAndroidTfControls(){
 if(!$('androidTfStart'))return;
 $('androidTfRefresh').addEventListener('click',async()=>{try{await requestAndroidRuntimePermission('android.permission.RECORD_AUDIO');await refreshAndroidTfDevices();}catch(error){$('androidTfStatus').textContent=error.message||String(error);}});
 $('androidTfStart').addEventListener('click',startAndroidTf);
 $('androidTfStop').addEventListener('click',()=>stopAndroidTf(true));
 if(navigator.mediaDevices?.addEventListener)navigator.mediaDevices.addEventListener('devicechange',refreshAndroidTfDevices);
 refreshAndroidTfDevices();
 window.addEventListener('pagehide',()=>{if(androidTfRunning)stopAndroidTf(false);});
}

// --- WAV local native analysis ---
async function analyzeWavBrowser(file){
 if(!file)throw new Error('WAV dosyası seçilmedi.');
 if(file.size<44)throw new Error('Dosya bir WAV başlığı içerecek kadar büyük değil.');
 if(file.size>512*1024*1024)throw new Error('Dosya 512 MB sınırını aşıyor. Daha kısa bir WAV kullan.');
 const buffer=await file.arrayBuffer(),view=new DataView(buffer),length=buffer.byteLength;
 const chunkName=offset=>String.fromCharCode(view.getUint8(offset),view.getUint8(offset+1),view.getUint8(offset+2),view.getUint8(offset+3));
 if(chunkName(0)!=='RIFF'||chunkName(8)!=='WAVE')throw new Error('Dosya RIFF/WAVE biçiminde değil.');
 let fmt=null,dataOffset=-1,dataSize=0,offset=12;
 while(offset+8<=length){
  const id=chunkName(offset),size=view.getUint32(offset+4,true),body=offset+8;
  if(size>length-body)throw new Error('WAV içindeki parça boyutu dosya sınırını aşıyor.');
  if(id==='fmt '){
   if(size<16)throw new Error('WAV format başlığı eksik.');
   fmt={format:view.getUint16(body,true),channels:view.getUint16(body+2,true),sampleRate:view.getUint32(body+4,true),byteRate:view.getUint32(body+8,true),blockAlign:view.getUint16(body+12,true),bits:view.getUint16(body+14,true)};
  }else if(id==='data'){dataOffset=body;dataSize=size;}
  offset=body+size+(size%2);
 }
 if(!fmt||dataOffset<0||!fmt.channels||!fmt.sampleRate||!fmt.blockAlign)throw new Error('WAV format veya veri parçası bulunamadı.');
 if(![1,3].includes(fmt.format))throw new Error('Yalnızca sıkıştırılmamış PCM veya IEEE Float WAV destekleniyor.');
 if(fmt.format===1&&![8,16,24,32].includes(fmt.bits))throw new Error('Bu PCM bit derinliği desteklenmiyor.');
 if(fmt.format===3&&fmt.bits!==32)throw new Error('Şimdilik yalnızca 32 bit IEEE Float WAV destekleniyor.');
 const bytes=fmt.bits/8;
 if(fmt.blockAlign<fmt.channels*bytes)throw new Error('WAV kanal hizalaması geçersiz.');
 const frames=Math.floor(dataSize/fmt.blockAlign);
 if(frames<=0)throw new Error('WAV içinde çözümlenebilir örnek bulunamadı.');
 let peak=0,sumSquares=0,count=0,nearFull=0;
 const nearThreshold=fmt.format===3?0.999:1-1/(2**(fmt.bits-1));
 for(let frame=0;frame<frames;frame++){
  const frameBase=dataOffset+frame*fmt.blockAlign;
  for(let channel=0;channel<fmt.channels;channel++){
   const p=frameBase+channel*bytes;let sample;
   if(fmt.format===3)sample=view.getFloat32(p,true);
   else if(fmt.bits===8)sample=(view.getUint8(p)-128)/128;
   else if(fmt.bits===16)sample=view.getInt16(p,true)/32768;
   else if(fmt.bits===24){let v=view.getUint8(p)|(view.getUint8(p+1)<<8)|(view.getUint8(p+2)<<16);if(v&0x800000)v-=0x1000000;sample=v/8388608;}
   else sample=view.getInt32(p,true)/2147483648;
   if(!Number.isFinite(sample))throw new Error('WAV içinde NaN veya sonsuz örnek var.');
   const a=Math.abs(sample);if(a>peak)peak=a;if(a>=nearThreshold)nearFull++;
   sumSquares+=sample*sample;count++;
  }
 }
 const rms=Math.sqrt(sumSquares/count),peakDb=peak>0?20*Math.log10(peak):null,rmsDb=rms>0?20*Math.log10(rms):null;
 return {file:file.name,channels:fmt.channels,sample_rate_hz:fmt.sampleRate,bits_per_sample:fmt.bits,format:fmt.format===3?'IEEE Float':'PCM',frames,duration_seconds:frames/fmt.sampleRate,sample_values:count,sample_peak_dbfs:peakDb,rms_dbfs:rmsDb,crest_factor_db:peakDb!==null&&rmsDb!==null?peakDb-rmsDb:null,near_full_sample_count:nearFull,near_full_sample_percent:100*nearFull/count,scope_note:'Yerel WAV dosyası çözümlendi. Sample peak/RMS ölçümüdür; LUFS, oversampled true-peak veya kalibreli dB SPL ölçümü değildir.'};
}
function chooseBrowserWav(){
 const picker=document.createElement('input');picker.type='file';picker.accept='.wav,audio/wav,audio/x-wav';picker.style.position='fixed';picker.style.left='-10000px';
 picker.addEventListener('change',async()=>{const file=picker.files&&picker.files[0];picker.remove();if(!file)return;$('wavReport').textContent='WAV analiz ediliyor…';try{const result=await analyzeWavBrowser(file);lastWavReport=result;renderWavReport(result);$('wavSaveReport').disabled=false;setStatus('WAV analizi tamamlandı: '+result.file);}catch(err){$('wavReport').textContent='Analiz başarısız: '+(err.message||String(err));}});
 document.body.appendChild(picker);picker.click();
}
function initWav(){
 $('wavChoose').addEventListener('click',async()=>{
  if(!api()){chooseBrowserWav();return;}
  try{const path=await api().pick_wav();if(!path)return;$('wavReport').textContent='Analiz ediliyor…';const r=await api().analyze_wav(path);lastWavReport=r;renderWavReport(r);$('wavSaveReport').disabled=false;setStatus('WAV analizi tamamlandı: '+r.file);}
  catch(err){$('wavReport').textContent='Analiz başarısız: '+(err.message||String(err));}
 });
 $('wavSaveReport').addEventListener('click',()=>{
  if(!lastWavReport)return;
  const text=Object.entries(lastWavReport).map(([k,v])=>k+': '+(v===null?'ölçülmedi':typeof v==='number'?fmt(v,3):v)).join('\n');
  downloadBlob(new Blob([text],{type:'text/plain;charset=utf-8'}),'WAV_Analiz_Raporu.txt');
 });
}
function renderWavReport(r){const rows=[['Dosya',r.file],['Kanal sayısı',r.channels],['Örnekleme',r.sample_rate_hz+' Hz'],['Bit derinliği',r.bits_per_sample+' bit '+(r.format||'PCM')],['Süre',fmt(r.duration_seconds,3)+' s'],['Sample peak',r.sample_peak_dbfs===null?'Sessiz':fmt(r.sample_peak_dbfs,2)+' dBFS'],['RMS',r.rms_dbfs===null?'Sessiz':fmt(r.rms_dbfs,2)+' dBFS'],['Crest factor',r.crest_factor_db===null?'Hesaplanmadı':fmt(r.crest_factor_db,2)+' dB'],['Tam ölçeğe yakın örnekler',`${r.near_full_sample_count} (${fmt(r.near_full_sample_percent,5)}%)`]];$('wavReport').innerHTML='<div class="report-table">'+rows.map(([a,b])=>`<div>${safeText(a)}</div><div>${safeText(b)}</div>`).join('')+'</div><p style="margin:14px 0 0;color:#8e9baa">'+safeText(r.scope_note)+'</p>';}

// --- Ortak tarayıcı tabanlı LUFS tahmin/normalizasyon motoru ---

function stagepulseDeManBiquads(rate){
 const g=3.99984385397,qShelf=.7071752369554193,fcShelf=1681.9744509555319,qHigh=.5003270373253953,fcHigh=38.13547087613982;
 const k=Math.tan(Math.PI*fcShelf/rate),vh=Math.pow(10,g/20),vb=Math.pow(vh,.499666774155),den=1+k/qShelf+k*k;
 const shelfB=[(vh+vb*k/qShelf+k*k)/den,2*(k*k-vh)/den,(vh-vb*k/qShelf+k*k)/den];
 const shelfA=[1,2*(k*k-1)/den,(1-k/qShelf+k*k)/den];
 const kh=Math.tan(Math.PI*fcHigh/rate),dh=1+kh/qHigh+kh*kh;
 const highB=[1,-2,1],highA=[1,2*(kh*kh-1)/dh,(1-kh/qHigh+kh*kh)/dh];
 return [{b:shelfB,a:shelfA},{b:highB,a:highA}];
}
async function stagepulseApplyBiquad(samples,b,a){
 const out=new Float32Array(samples.length);let x1=0,x2=0,y1=0,y2=0;
 for(let i=0;i<samples.length;i++){
  const x=samples[i],y=b[0]*x+b[1]*x1+b[2]*x2-a[1]*y1-a[2]*y2;
  out[i]=y;x2=x1;x1=x;y2=y1;y1=y;
  if((i+1)%1048576===0)await yieldToUi();
 }
 return out;
}
async function stagepulseMeasureLoudness(channels,rate){
 if(!channels.length||channels.length>2)throw new Error('Tarayıcı ölçümü şu anda mono/stereo içindir. Çok kanallı 5.1 dosyayı stereo dışa aktarmadan önce ayrı bir ölçüm zincirinde değerlendirin.');
 const hop=Math.max(1,Math.round(rate*.1)),hopCount=Math.floor(channels[0].length/hop);
 if(hopCount<4)throw new Error('Integrated loudness için en az 400 ms ses gerekli.');
 const biquads=stagepulseDeManBiquads(rate),hopPower=channels.map(()=>new Float64Array(hopCount));
 let processed=0;
 for(let c=0;c<channels.length;c++){
  let stage=channels[c];
  for(const filter of biquads)stage=await stagepulseApplyBiquad(stage,filter.b,filter.a);
  for(let h=0;h<hopCount;h++){
   let sum=0,start=h*hop,end=start+hop;
   for(let i=start;i<end;i++){sum+=stage[i]*stage[i];if(++processed%1048576===0)await yieldToUi();}
   hopPower[c][h]=sum/hop;
  }
 }
 const windows=[];
 for(let start=0;start<=hopCount-4;start++){
  const energy=channels.map((_,c)=>(hopPower[c][start]+hopPower[c][start+1]+hopPower[c][start+2]+hopPower[c][start+3])/4);
  const total=energy.reduce((a,b)=>a+b,0),loudness=total>0?-0.691+10*Math.log10(total):-Infinity;
  windows.push({energy,loudness});
  if((start+1)%1024===0)await yieldToUi();
 }
 const absolute=windows.filter(x=>x.loudness>=-70);
 if(!absolute.length)throw new Error('Kaynak sessiz veya -70 LUFS mutlak kapısının altında.');
 const meanByChannel=list=>channels.map((_,c)=>list.reduce((s,x)=>s+x.energy[c],0)/list.length);
 const preliminaryEnergy=meanByChannel(absolute).reduce((a,b)=>a+b,0);
 const relativeGate=preliminaryEnergy>0?-0.691+10*Math.log10(preliminaryEnergy)-10:-Infinity;
 const gated=absolute.filter(x=>x.loudness>=relativeGate&&x.loudness>=-70);
 if(!gated.length)throw new Error('Göreli loudness kapısından geçen blok bulunamadı.');
 const measuredEnergy=meanByChannel(gated).reduce((a,b)=>a+b,0);
 const integrated=-0.691+10*Math.log10(Math.max(measuredEnergy,1e-30));
 let momentaryMax=null;for(const x of windows)if(Number.isFinite(x.loudness)&&(momentaryMax===null||x.loudness>momentaryMax))momentaryMax=x.loudness;
 const shortTerm=[];
 if(hopCount>=30){
  for(let start=0;start<=hopCount+15-30;start++){
   let total=0;
   for(let c=0;c<channels.length;c++){
    let sum=0;for(let h=start;h<start+30;h++)sum+=h<hopCount?hopPower[c][h]:0;
    total+=sum/30;
   }
   shortTerm.push(total>0?-0.691+10*Math.log10(total):-Infinity);
   if((start+1)%512===0)await yieldToUi();
  }
 }
 const stAbsolute=shortTerm.filter(x=>x>=-70);
 let lra=null,lraLow=null,lraHigh=null,lraRelativeGate=null;
 if(stAbsolute.length){
  const stPower=stAbsolute.reduce((s,x)=>s+Math.pow(10,x/10),0)/stAbsolute.length;
  const stIntegrated=10*Math.log10(Math.max(stPower,1e-30));
  lraRelativeGate=stIntegrated-20;
  const stGated=stAbsolute.filter(x=>x>=lraRelativeGate);
  if(stGated.length){
   stGated.sort((a,b)=>a-b);
   const percentile=p=>{const index=(stGated.length-1)*p,lo=Math.floor(index),hi=Math.ceil(index);return stGated[lo]+(stGated[hi]-stGated[lo])*(index-lo);};
   lraLow=percentile(.10);lraHigh=percentile(.95);lra=lraHigh-lraLow;
  }
 }
 return {integrated_lufs:integrated,lra_lu:lra,lra_p10_lufs:lraLow,lra_p95_lufs:lraHigh,
  momentary_max_lufs:momentaryMax,
  short_term_max_lufs:shortTerm.some(Number.isFinite)?Math.max(...shortTerm.filter(Number.isFinite)):null,
  gate_blocks_total:windows.length,gate_blocks_absolute:absolute.length,gate_blocks_used:gated.length,
  absolute_gate_lufs:-70,relative_gate_lu:-10,block_ms:400,overlap_percent:75,
  lra_absolute_gate_lufs:-70,lra_relative_gate_lu:-20,lra_block_seconds:3,lra_step_seconds:.1};
}
async function stagepulseTruePeak4x(channels){
 let peak=0,scanned=0;
 for(const channel of channels){
  const n=channel.length;
  for(let i=0;i<n;i++){
   peak=Math.max(peak,Math.abs(channel[i]));
   if(++scanned%1048576===0)await yieldToUi();
  }
  for(let i=2;i<n-2;i++){
   const magnitude=Math.abs(channel[i]);
   if(magnitude<Math.abs(channel[i-1])||magnitude<Math.abs(channel[i+1])){if((i+1)%1048576===0)await yieldToUi();continue;}
   for(const base of [i-1,i]){
    if(base<1||base+2>=n)continue;
    const p0=channel[base-1],p1=channel[base],p2=channel[base+1],p3=channel[base+2];
    for(let phase=1;phase<=3;phase++){
     const t=phase*.25,t2=t*t,t3=t2*t;
     const y=.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t2+(-p0+3*p1-3*p2+p3)*t3);
     peak=Math.max(peak,Math.abs(y));
    }
   }
   if((i+1)%1048576===0)await yieldToUi();
  }
 }
 return peak>0?20*Math.log10(peak):-120;
}
async function normalizeLoudnessBrowser(file,target,tp){
 if(!file)throw new Error('Ses dosyası seçilmedi.');
 const AudioCtx=window.AudioContext||window.webkitAudioContext;
 if(!AudioCtx)throw new Error('Web Audio API desteklenmiyor.');
 const ctx=new AudioCtx();
 try{
  const duration=await readAudioDuration(file);
  if(duration>900)throw new Error('Bu araçta 15 dakikadan uzun dosyalar sınırlandırılmıştır.');
  const estimatedPcmBytes=duration*Math.max(48000,ctx.sampleRate)*2*4;
  const estimatedWorkBytes=Number(file.size||0)+estimatedPcmBytes*5;
  if(estimatedPcmBytes>MAX_DECODED_AUDIO_BYTES||estimatedWorkBytes>MAX_AUDIO_WORK_BYTES)
   throw new Error('LUFS işlemi bu cihazın '+AUDIO_MEMORY_PROFILE.label+' bellek bütçesini aşıyor. Daha kısa veya daha küçük bir mono/stereo kaynak seç.');
  let encodedBytes=await file.arrayBuffer();
  const decoded=await ctx.decodeAudioData(encodedBytes);
  encodedBytes=null;
  const actualPcmBytes=decoded.length*decoded.numberOfChannels*4;
  if(decoded.numberOfChannels>2)throw new Error('Bu tarayıcı aracı mono/stereo dosyaları destekler. 5.1/çok kanallı dosyayı stereo downmix yapmadan işleyemez.');
  if(actualPcmBytes>MAX_DECODED_AUDIO_BYTES||Number(file.size||0)+actualPcmBytes*5>MAX_AUDIO_WORK_BYTES)
   throw new Error('Çözümlenmiş ses bu cihazın LUFS çalışma belleği bütçesini aşıyor. Daha kısa bir kaynak kullan.');
  const channels=Array.from({length:decoded.numberOfChannels},(_,c)=>decoded.getChannelData(c));
  const rate=decoded.sampleRate,frames=decoded.length;
  const input=await stagepulseMeasureLoudness(channels,rate),inputTp=await stagepulseTruePeak4x(channels);
  const requestedGain=target-input.integrated_lufs,peakLimitedGain=tp-inputTp,gainDb=Math.min(requestedGain,peakLimitedGain),gain=Math.pow(10,gainDb/20);
  const outputChannels=[];
  let transformedSamples=0;
  for(const channel of channels){
   const out=new Float32Array(channel.length);
   for(let i=0;i<channel.length;i++){
    out[i]=Math.max(-1,Math.min(1,channel[i]*gain));
    if(++transformedSamples%1048576===0)await yieldToUi();
   }
   outputChannels.push(out);
  }
  const bytes=44+frames*channels.length*3,ab=new ArrayBuffer(bytes),view=new DataView(ab),blockAlign=channels.length*3;
  const write=(off,s)=>{for(let i=0;i<s.length;i++)view.setUint8(off+i,s.charCodeAt(i));};
  write(0,'RIFF');view.setUint32(4,bytes-8,true);write(8,'WAVE');write(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,channels.length,true);view.setUint32(24,rate,true);view.setUint32(28,rate*blockAlign,true);view.setUint16(32,blockAlign,true);view.setUint16(34,24,true);write(36,'data');view.setUint32(40,frames*blockAlign,true);
  let offset=44,samplePeak=0,writtenSamples=0;
  for(let i=0;i<frames;i++){
   for(let ch=0;ch<channels.length;ch++){
    const v=outputChannels[ch][i],q=Math.max(-8388608,Math.min(8388607,Math.round(v*8388608)));
    samplePeak=Math.max(samplePeak,Math.abs(v));
    const u=q<0?q+0x1000000:q;
    view.setUint8(offset,u&255);view.setUint8(offset+1,(u>>8)&255);view.setUint8(offset+2,(u>>16)&255);offset+=3;
    outputChannels[ch][i]=q/8388608;
    if(++writtenSamples%1048576===0)await yieldToUi();
   }
  }
  const output=await stagepulseMeasureLoudness(outputChannels,rate),outputTp=await stagepulseTruePeak4x(outputChannels);
  if(outputTp>tp+.15)throw new Error('Dışa aktarılan WAV true-peak tavanını aşıyor; güvenli çıktı oluşturulmadı.');
  const outName=file.name.replace(/\.[^.]+$/,'')+'_Stagepulse_Loudness.wav';
  const url=URL.createObjectURL(new Blob([ab],{type:'audio/wav'})),a=document.createElement('a');
  a.href=url;a.download=outName;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  return {source:file.name,output:outName,duration_seconds:frames/rate,sample_rate_hz:rate,channels:channels.length,
   input_lufs_i:input.integrated_lufs,output_lufs_i:output.integrated_lufs,target_lufs_i:target,
   input_lra_lu:input.lra_lu,output_lra_lu:output.lra_lu,
   max_momentary_lufs:input.momentary_max_lufs,max_short_term_lufs:input.short_term_max_lufs,
   input_true_peak_4x_estimate_dbtp:inputTp,output_true_peak_4x_estimate_dbtp:outputTp,
   applied_gain_db:gainDb,requested_gain_db:requestedGain,target_lufs_limited_by_peak:gainDb<requestedGain-1e-6,
   output_sample_peak_dbfs:samplePeak>0?20*Math.log10(samplePeak):-120,output_format:'24-bit PCM WAV',
   measurement:'DeMan K-weighting; 400 ms blocks, 75% overlap, -70 LUFS absolute and -10 LU relative gating; LRA uses 3 s blocks/100 ms step and -20 LU relative gate.',
   notes:'True Peak, 4x cubic inter-sample estimate. Bu tarayıcı tahminidir; EBU Loudness Test Set ile doğrulanmış veya sertifikalı ölçüm değildir. Çok kanallı 5.1 desteklenmez. Limiter uygulanmaz.'};
 }finally{try{await ctx.close();}catch(_){}}
}
function chooseBrowserLufs(target,tp){
 const picker=document.createElement('input');picker.type='file';picker.accept='audio/*,.wav,.mp3,.m4a,.flac,.ogg';picker.style.position='fixed';picker.style.left='-10000px';
 picker.addEventListener('change',async()=>{const file=picker.files&&picker.files[0];picker.remove();if(!file)return;
  $('runLufs').disabled=true;$('lufsReport').textContent='Ses çözümleniyor, K-weighting loudness/LRA ölçülüyor ve 24-bit WAV hazırlanıyor…';
  try{const r=await normalizeLoudnessBrowser(file,target,tp);$('lufsReport').textContent=Object.entries(r).map(([k,v])=>k+': '+(typeof v==='number'?fmt(v,3):String(v))).join('\n');setStatus('Loudness/LRA ölçümü ve 4x True Peak tahmini tamamlandı; teslim öncesi bağımsız ölçerle doğrula.');}
  catch(err){$('lufsReport').textContent='Normalizasyon başarısız: '+(err.message||String(err));}
  finally{$('runLufs').disabled=false;}
 });
 document.body.appendChild(picker);picker.click();
}
function initLufs(){
 $('runLufs').addEventListener('click',async()=>{
  const target=Number($('lufsTarget').value),tp=Number($('tpTarget').value);
  if(!Number.isFinite(target)||target< -70||target>0||!Number.isFinite(tp)||tp< -20||tp>0){$('lufsReport').textContent='Hedef loudness -70..0, tepe tavanı -20..0 aralığında olmalı.';return;}
  chooseBrowserLufs(target,tp);return;
 });
}

// --- Multitrack mix lab ---
function initMixer(){ $('trackFiles').addEventListener('change',e=>loadTrackFiles(e.target.files));$('mixPreview').addEventListener('click',previewMix);$('mixStop').addEventListener('click',stopMixerPreview);$('mixRender').addEventListener('click',renderAndDownloadMix);$('mixExportProject').addEventListener('click',exportMixProject);$('mixLoadProject').addEventListener('click',()=>$('mixProjectFile').click());$('mixProjectFile').addEventListener('change',loadMixProject);$('exportEvidenceReport').addEventListener('click',exportEvidenceReport);$('addCue').addEventListener('click',()=>addCue({time:0,type:'Efekt',text:'Yeni ses işareti'}));$('videoFile').addEventListener('change',loadLocalVideo);$('captureVideoFrame').addEventListener('click',captureFrame);$('addVideoCue').addEventListener('click',()=>addCue({time:$('localVideo').currentTime||0,type:'Video notu',text:'Video zamanındaki ses/görüntü notunu yaz.'}));$('analyzeVideoLocal').addEventListener('click',analyzeVideoLocal);$('stageSceneCues').addEventListener('click',stageSceneCues);$('buildAutonomousEdit').addEventListener('click',buildLocalSoundPlan);$('applyPlanCues').addEventListener('click',applyPlanCues);$('exportPlanJSON').addEventListener('click',exportPlanJSON);$('exportPlanCSV').addEventListener('click',exportPlanCSV);$('evidenceAudioFile').addEventListener('change',()=>{audioEvidenceData=null;$('audioEvidenceReport').textContent=$('evidenceAudioFile').files[0]?'Dosya seçildi. Ölçüm için düğmeye bas.':'Dosya seçilmedi.';});$('analyzeAudioEvidence').addEventListener('click',analyzeAudioEvidence);$('clearAudioEvidence').addEventListener('click',()=>{audioEvidenceData=null;$('evidenceAudioFile').value='';$('audioEvidenceReport').textContent='Temizlendi.';});$('soundLibraryFiles').addEventListener('change',()=>{$('soundLibraryResults').textContent=`${$('soundLibraryFiles').files.length} yerel dosya seçildi.`;});$('indexSoundLibrary').addEventListener('click',indexSoundLibrary);$('matchSoundCues').addEventListener('click',matchSoundCues);$('clearSoundLibrary').addEventListener('click',()=>{soundLibraryIndex=[];$('soundLibraryFiles').value='';renderSoundLibrary();});$('soundLibrarySearch').addEventListener('input',renderSoundLibrary);$('sceneMarkerList').addEventListener('click',async e=>{const b=e.target.closest('[data-seek-scene]');if(b){try{await seekLocalVideo(videoSceneMarkers[Number(b.dataset.seekScene)]||0);}catch(err){$('videoAnalysisReport').textContent=err.message;}}});$('trackList').addEventListener('input',onTrackControl);$('trackList').addEventListener('change',onTrackControl);renderTracks();renderMixerCues();}
function decodedAudioBytes(){return mixerTracks.reduce((sum,t)=>sum+t.buffer.length*t.buffer.numberOfChannels*4,0);}
async function readAudioDuration(file){const url=URL.createObjectURL(file),media=document.createElement('audio');media.preload='metadata';try{return await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Dosya süresi okunamadı; daha kısa bir WAV/PCM dosyası dene.')),8000);media.onloadedmetadata=()=>{clearTimeout(timer);Number.isFinite(media.duration)&&media.duration>0?resolve(media.duration):reject(new Error('Ses süresi geçersiz.'));};media.onerror=()=>{clearTimeout(timer);reject(new Error('Bu biçimin ses süresi okunamadı.'));};media.src=url;});}finally{media.removeAttribute('src');URL.revokeObjectURL(url);}}
async function loadTrackFiles(files){
 if(!files||!files.length)return;
 const AudioContextCtor=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextCtor){$('mixStatus').textContent='Bu cihazda Web Audio desteklenmiyor.';return;}
 const ctx=mixerAudioContext||(mixerAudioContext=new AudioContextCtor());
 const available=Math.max(0,12-mixerTracks.length);
 const queue=Array.from(files).slice(0,available);
 const ignored=Math.max(0,files.length-queue.length);
 const failures=[];
 let added=0;
 for(const file of queue){
  let encodedBytes=null,buffer=null;
  try{
   $('mixStatus').textContent=AUDIO_MEMORY_PROFILE.label+' profili · dosya inceleniyor: '+file.name;
   const duration=await readAudioDuration(file);
   const estimatedBytes=duration*Math.max(48000,ctx.sampleRate)*2*4;
   const decoded=decodedAudioBytes();
   if(decoded+estimatedBytes>MAX_DECODED_AUDIO_BYTES)
    throw new Error('Bellek profili sınırı: çözümlenmiş ses bütçesi '+Math.round(MAX_DECODED_AUDIO_BYTES/1048576)+' MiB. Daha kısa dosya veya daha az katman kullan.');
   if(decoded+estimatedBytes+Number(file.size||0)>MAX_AUDIO_WORK_BYTES)
    throw new Error('Kodlanmış kaynak ve tahmini PCM birlikte çalışma belleği bütçesini aşıyor.');
   encodedBytes=await file.arrayBuffer();
   buffer=await ctx.decodeAudioData(encodedBytes);
   encodedBytes=null;
   if(buffer.numberOfChannels>2)
    throw new Error('Bu atölye mono/stereo dosyaları destekler. Çok kanallı dosyayı stereo downmix yaparak yeniden dışa aktar.');
   const actualBytes=buffer.length*buffer.numberOfChannels*4;
   if(decoded+actualBytes>MAX_DECODED_AUDIO_BYTES)
    throw new Error('Çözümlenmiş dosya bellek bütçesini aşıyor ('+Math.round(actualBytes/1048576)+' MiB).');
   mixerTracks.push({id:nextTrackId++,name:file.name,buffer,bytes:file.size,channels:buffer.numberOfChannels,sampleRate:buffer.sampleRate,duration:buffer.duration,category:guessAudioCategory(file.name),gain:1,pan:0,start:0,trimIn:0,trimOut:buffer.duration,fadeIn:0,fadeOut:0,hpf:25,low:0,high:0,compress:false,compThreshold:-24,compRatio:3,compAttack:0.008,compRelease:0.18,gate:-70,muted:false});
   buffer=null;
   added++;
  }catch(err){
   console.error(err);
   failures.push(file.name+': '+err.message);
  }finally{
   encodedBytes=null;
   buffer=null;
  }
 }
 $('trackFiles').value='';
 if(pendingMixProject&&added)applyPendingProject();
 renderTracks();
 const summary=mixerTracks.length+' katman · '+added+' yeni · '+AUDIO_MEMORY_PROFILE.label+' ('+Math.round(MAX_DECODED_AUDIO_BYTES/1048576)+' MiB PCM)';
 $('mixStatus').textContent=summary+(ignored?' · '+ignored+' dosya 12 kanal sınırı nedeniyle atlandı.':'');
 if(failures.length){
  $('mixStatus').textContent+=' · '+failures.length+' dosya eklenemedi.';
  alert(failures.slice(0,5).join('\n')+(failures.length>5?'\n+'+(failures.length-5)+' hata daha':''));
 }
 setStatus(failures.length?'Bazı ses dosyaları bellek veya biçim sınırı nedeniyle eklenemedi.':'Yerel ses dosyaları yüklendi.');
}
function renderTracks(){const list=$('trackList');if(!mixerTracks.length){list.innerHTML='<div class="empty-state"><div class="empty-symbol">＋</div><strong>Ses katmanı ekle</strong><p>Bir veya daha fazla yerel ses dosyası seç. Her dosya ayrı bir kanal şeridi olur.</p></div>';return;}list.innerHTML=mixerTracks.map((t,i)=>`<article class="track-card" data-track="${t.id}"><header class="track-head"><span class="track-index">${String(i+1).padStart(2,'0')}</span><strong title="${safeText(t.name)}">${safeText(t.name)}</strong><small>${t.channels} ch · ${fmt(t.sampleRate,0)} Hz · ${fmt(t.duration,2)} s</small></header><div class="track-role field"><label>Kaynak türü</label><select data-prop="category"><option ${t.category==='Diyalog'?'selected':''}>Diyalog</option><option ${t.category==='Müzik'?'selected':''}>Müzik</option><option ${t.category==='Efekt'?'selected':''}>Efekt</option><option ${t.category==='Ambiyans'?'selected':''}>Ambiyans</option><option ${t.category==='Diğer'?'selected':''}>Diğer</option></select><label>Konuşma başlangıç ayarı</label><select data-action="preset"><option value="">Hazır ayar seç…</option><option value="natural">Doğal ses</option><option value="rumble">Dip gürültüsü azaltma</option><option value="clarity">Anlaşılırlık</option><option value="dynamic">Dinamik kontrol</option></select></div><div class="track-body"><div class="track-knob"><label>Gain ${fmt(20*Math.log10(Math.max(t.gain,.00001)),1)} dB</label><input type="range" min="0" max="2" step="0.01" value="${t.gain}" data-prop="gain"></div><div class="track-knob"><label>Pan ${fmt(t.pan,2)}</label><input type="range" min="-1" max="1" step="0.02" value="${t.pan}" data-prop="pan"></div><div class="track-knob"><label>Başlangıç (s)</label><input type="number" min="0" max="3600" step="0.05" value="${t.start}" data-prop="start"></div><div class="track-knob"><label>Trim in (s)</label><input type="number" min="0" max="${t.duration}" step="0.02" value="${t.trimIn}" data-prop="trimIn"></div><div class="track-knob"><label>Trim out (s)</label><input type="number" min="0.05" max="${t.duration}" step="0.02" value="${t.trimOut}" data-prop="trimOut"></div><div class="track-knob"><label>Fade in (s)</label><input type="number" min="0" max="${t.duration}" step="0.05" value="${t.fadeIn}" data-prop="fadeIn"></div><div class="track-knob"><label>Fade out (s)</label><input type="number" min="0" max="${t.duration}" step="0.05" value="${t.fadeOut}" data-prop="fadeOut"></div><div class="track-knob"><label>HPF (Hz)</label><input type="number" min="20" max="20000" step="5" value="${t.hpf}" data-prop="hpf"></div><div class="track-knob"><label>Low shelf (dB)</label><input type="number" min="-12" max="12" step="0.5" value="${t.low}" data-prop="low"></div><div class="track-knob"><label>High shelf (dB)</label><input type="number" min="-12" max="12" step="0.5" value="${t.high}" data-prop="high"></div><div class="track-knob"><label>Gate threshold (dBFS)</label><input type="number" min="-70" max="0" step="1" value="${t.gate}" data-prop="gate"></div><div class="track-knob"><label>Dinamik</label><label class="consent-line"><input type="checkbox" data-prop="compress" ${t.compress?'checked':''}> Hafif comp.</label></div><div class="track-knob"><label>Comp threshold (dB)</label><input type="number" min="-60" max="0" step="1" value="${t.compThreshold??-24}" data-prop="compThreshold"></div><div class="track-knob"><label>Comp ratio</label><input type="number" min="1" max="20" step="0.5" value="${t.compRatio??3}" data-prop="compRatio"></div><div class="track-knob"><label>Attack (ms)</label><input type="number" min="0.1" max="100" step="0.1" value="${(t.compAttack??0.008)*1000}" data-prop="compAttackMs"></div><div class="track-knob"><label>Release (ms)</label><input type="number" min="10" max="1000" step="10" value="${(t.compRelease??0.18)*1000}" data-prop="compReleaseMs"></div></div><footer class="track-actions"><button class="tiny-btn" data-action="mute">${t.muted?'Muted':'Mute'}</button><button class="tiny-btn" data-action="up" ${i===0?'disabled':''}>↑</button><button class="tiny-btn" data-action="down" ${i===mixerTracks.length-1?'disabled':''}>↓</button><button class="tiny-btn danger" data-action="remove">Katmanı kaldır</button><span class="muted">Kaynak değiştirilmez</span></footer></article>`).join('');}
function onTrackControl(e){const el=e.target.closest('[data-prop],[data-action]');if(!el)return;const card=el.closest('[data-track]');if(!card)return;const t=mixerTracks.find(x=>x.id===Number(card.dataset.track));if(!t)return;if(el.dataset.prop){const prop=el.dataset.prop;if(prop==='category'){t.category=el.value;return;}if(el.type==='checkbox')t[prop]=el.checked;else{let n=Number(el.value);if(!Number.isFinite(n))return;if(prop==='trimIn')n=Math.max(0,Math.min(t.duration-.05,n));if(prop==='trimOut')n=Math.max(t.trimIn+.05,Math.min(t.duration,n));if(prop==='fadeIn'||prop==='fadeOut')n=Math.max(0,Math.min(t.duration,n));if(prop==='start')n=Math.max(0,n);if(prop==='gate')n=Math.max(-70,Math.min(0,n));if(prop==='compThreshold')n=Math.max(-60,Math.min(0,n));if(prop==='compRatio')n=Math.max(1,Math.min(20,n));if(prop==='compAttackMs'){t.compAttack=Math.max(0.0001,Math.min(0.1,n/1000));return;}if(prop==='compReleaseMs'){t.compRelease=Math.max(0.01,Math.min(1,n/1000));return;}t[prop]=n;}if(el.type==='range'&&el.dataset.prop==='gain')el.previousElementSibling.textContent=`Gain ${fmt(20*Math.log10(Math.max(t.gain,.00001)),1)} dB`;else if(el.type==='range'&&el.dataset.prop==='pan')el.previousElementSibling.textContent=`Pan ${fmt(t.pan,2)}`;if(e.type==='change'||el.type==='checkbox')renderTracks();return;}if(el.dataset.action==='preset'&&el.value){applyDialoguePreset(t,el.value);renderTracks();setStatus('Hazır konuşma ayarı uygulandı; kritik teslimden önce dinle.');return;}if(el.dataset.action==='mute'){t.muted=!t.muted;renderTracks();}if(el.dataset.action==='remove'){mixerTracks=mixerTracks.filter(x=>x.id!==t.id);renderTracks();}if(el.dataset.action==='up'||el.dataset.action==='down'){const index=mixerTracks.indexOf(t),target=el.dataset.action==='up'?index-1:index+1;if(target>=0&&target<mixerTracks.length){[mixerTracks[index],mixerTracks[target]]=[mixerTracks[target],mixerTracks[index]];renderTracks();}}}
function validateTrack(t){const start=Math.max(0,Number(t.start)||0),trimIn=Math.max(0,Math.min(t.duration-.05,Number(t.trimIn)||0)),trimOut=Math.max(trimIn+.05,Math.min(t.duration,Number(t.trimOut)||t.duration));return {start,trimIn,trimOut,dur:trimOut-trimIn};}
function yieldToUi(){return new Promise(resolve=>setTimeout(resolve,0));}
async function gateBuffer(buffer,thresholdDb){
 if(thresholdDb<=-69.9)return buffer;
 const AudioContextCtor=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextCtor)throw new Error('Gate işleme için Web Audio desteklenmiyor.');
 const ctx=mixerAudioContext||(mixerAudioContext=new AudioContextCtor());
 const out=ctx.createBuffer(buffer.numberOfChannels,buffer.length,buffer.sampleRate);
 const win=Math.max(1,Math.round(buffer.sampleRate*.01));
 const attack=Math.exp(-1/(buffer.sampleRate*.008));
 const release=Math.exp(-1/(buffer.sampleRate*.08));
 const thr=Math.pow(10,thresholdDb/20);
 const yieldEveryWindows=256;
 for(let ch=0;ch<buffer.numberOfChannels;ch++){
  const input=buffer.getChannelData(ch),dest=out.getChannelData(ch);
  let gain=0,windowIndex=0;
  for(let start=0;start<input.length;start+=win){
   const end=Math.min(input.length,start+win);
   let sum=0;
   for(let i=start;i<end;i++)sum+=input[i]*input[i];
   const rms=Math.sqrt(sum/Math.max(1,end-start));
   const goal=rms>=thr?1:.04;
   const coeff=goal>gain?attack:release;
   for(let i=start;i<end;i++){
    gain=goal+(gain-goal)*coeff;
    dest[i]=input[i]*gain;
   }
   windowIndex++;
   if(windowIndex%yieldEveryWindows===0)
    await yieldToUi();
  }
 }
 return out;
}

const gateCache = new WeakMap();
async function gateBufferCached(track,buffer,thresholdDb){
 const key=thresholdDb+':'+track.trimIn+':'+track.trimOut+':'+buffer.sampleRate+':'+buffer.length;
 const cached=gateCache.get(track);
 if(cached&&cached.buffer===buffer&&cached.key===key)return cached.result;
 const pending=gateBuffer(buffer,thresholdDb);
 gateCache.set(track,{buffer,key,result:pending});
 try{
  const result=await pending;
  gateCache.set(track,{buffer,key,result});
  return result;
 }catch(err){
  gateCache.delete(track);
  throw err;
 }
}

async function renderMix(){if(!mixerTracks.length)throw new Error('Önce ses dosyası ekle.');const enabled=mixerTracks.filter(t=>!t.muted);if(!enabled.length)throw new Error('Tüm katmanlar sessize alınmış.');const specs=enabled.map(t=>({t,...validateTrack(t)}));const length=Math.max(...specs.map(x=>x.start+x.dur));if(length<=0||length>3600)throw new Error('Miks süresi 0-3600 saniye aralığında olmalı.');const rate=48000,frames=Math.ceil(length*rate),outputBytes=frames*2*4,wavBytes=frames*2*2+44,sourceBytes=decodedAudioBytes(),gateBytes=enabled.filter(t=>t.gate>-69.9).reduce((sum,t)=>sum+t.buffer.length*t.buffer.numberOfChannels*4,0);if(outputBytes>MAX_RENDER_AUDIO_BYTES||sourceBytes+gateBytes+outputBytes+wavBytes>MAX_AUDIO_WORK_BYTES)throw new Error('RAM koruması: bu miksin tahmini çalışma belleği sınırı aşıyor. Daha kısa bölüm, az katman veya gate kapalı ayarlarla dene.');const off=new OfflineAudioContext(2,frames,rate);for(const s of specs){const t=s.t;let buffer=t.gate>-69.9?await gateBufferCached(t,t.buffer,t.gate):t.buffer;const src=off.createBufferSource();src.buffer=buffer;let node=src;const hp=off.createBiquadFilter();hp.type='highpass';hp.frequency.value=Math.max(20,Math.min(20000,t.hpf));node.connect(hp);node=hp;if(Math.abs(t.low)>.01){const f=off.createBiquadFilter();f.type='lowshelf';f.frequency.value=180;f.gain.value=t.low;node.connect(f);node=f;}if(Math.abs(t.high)>.01){const f=off.createBiquadFilter();f.type='highshelf';f.frequency.value=5000;f.gain.value=t.high;node.connect(f);node=f;}if(t.compress){const comp=off.createDynamicsCompressor();comp.threshold.value=t.compThreshold??-24;comp.knee.value=20;comp.ratio.value=t.compRatio??3;comp.attack.value=t.compAttack??.008;comp.release.value=t.compRelease??.18;node.connect(comp);node=comp;}const gain=off.createGain();const base=Math.max(0,Math.min(2,t.gain));const fs=Math.min(s.dur/2,Math.max(0,t.fadeIn)),fe=Math.min(s.dur/2,Math.max(0,t.fadeOut));gain.gain.setValueAtTime(fs>0?.0001:base,s.start);if(fs>0)gain.gain.linearRampToValueAtTime(base,s.start+fs);if(fe>0){gain.gain.setValueAtTime(base,s.start+s.dur-fe);gain.gain.linearRampToValueAtTime(.0001,s.start+s.dur);}node.connect(gain);node=gain;const pan=off.createStereoPanner();pan.pan.value=Math.max(-1,Math.min(1,t.pan));node.connect(pan).connect(off.destination);src.start(s.start,s.trimIn,s.dur);}const rendered=await off.startRendering();let peak=0,scanCount=0;for(let ch=0;ch<rendered.numberOfChannels;ch++){const data=rendered.getChannelData(ch);for(let i=0;i<data.length;i++){peak=Math.max(peak,Math.abs(data[i]));if(++scanCount%1048576===0)await yieldToUi();}}const ceiling=Math.pow(10,-1/20);lastMasterGainDb=peak>ceiling?20*Math.log10(ceiling/peak):0;if(lastMasterGainDb<0){const gain=Math.pow(10,lastMasterGainDb/20);let adjusted=0;for(let ch=0;ch<rendered.numberOfChannels;ch++){const data=rendered.getChannelData(ch);for(let i=0;i<data.length;i++){data[i]*=gain;if(++adjusted%1048576===0)await yieldToUi();}}}return rendered;}
async function audioBufferToWav(buffer){const channels=2,rate=buffer.sampleRate,len=buffer.length;const out=new ArrayBuffer(44+len*channels*2),view=new DataView(out);const writeString=(off,s)=>{for(let i=0;i<s.length;i++)view.setUint8(off+i,s.charCodeAt(i));};writeString(0,'RIFF');view.setUint32(4,36+len*channels*2,true);writeString(8,'WAVE');writeString(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,channels,true);view.setUint32(24,rate,true);view.setUint32(28,rate*channels*2,true);view.setUint16(32,channels*2,true);view.setUint16(34,16,true);writeString(36,'data');view.setUint32(40,len*channels*2,true);const left=buffer.getChannelData(0),right=buffer.getChannelData(1);let off=44;for(let i=0;i<len;i++){for(const v0 of [left[i],right[i]]){const v=Math.max(-1,Math.min(1,v0));view.setInt16(off,v<0?v*32768:v*32767,true);off+=2;}if((i+1)%262144===0)await yieldToUi();}return new Blob([out],{type:'audio/wav'});}
async function previewMix(){try{stopMixerPreview();$('mixStatus').textContent='Miks hazırlanıyor…';const rendered=await renderMix();mixerAudioContext=mixerAudioContext||(new AudioContext());await mixerAudioContext.resume();mixerPreviewSource=mixerAudioContext.createBufferSource();mixerPreviewSource.buffer=rendered;mixerPreviewSource.connect(mixerAudioContext.destination);mixerPreviewSource.onended=()=>{$('mixStop').disabled=true;$('mixPreview').disabled=false;};mixerPreviewSource.start();$('mixStop').disabled=false;$('mixPreview').disabled=true;$('mixStatus').textContent=`Önizleme çalıyor · ${fmt(rendered.duration,2)} s · ${rendered.sampleRate} Hz · ana kazanç ${fmt(lastMasterGainDb,2)} dB`; }catch(err){$('mixStatus').textContent='Miks önizleme hatası: '+err.message;}}
function stopMixerPreview(){if(mixerPreviewSource){try{mixerPreviewSource.stop();}catch(_){ }mixerPreviewSource.disconnect();mixerPreviewSource=null;}if($('mixStop'))$('mixStop').disabled=true;if($('mixPreview'))$('mixPreview').disabled=false;}
async function renderAndDownloadMix(){try{$('mixRender').disabled=true;$('mixStatus').textContent='Stereo WAV render ediliyor…';const rendered=await renderMix();const blob=await audioBufferToWav(rendered);downloadBlob(blob,'Stagepulse_Miks.wav');$('mixStatus').textContent=`WAV hazır · ${fmt(rendered.duration,2)} s · 48 kHz / 16-bit PCM · ana kazanç ${fmt(lastMasterGainDb,2)} dB · tepe güvenliği -1 dBFS`;setStatus('Yeni stereo WAV üretildi.');}catch(err){$('mixStatus').textContent='Render başarısız: '+err.message;}finally{$('mixRender').disabled=false;}}
function exportMixProject(){const proj={app:'Stagepulse Ses Mühendisliği Merkezi',version:'4.1.8',created:new Date().toISOString(),tracks:mixerTracks.map(t=>({name:t.name,category:t.category,channels:t.channels,sampleRate:t.sampleRate,duration:t.duration,gain:t.gain,pan:t.pan,start:t.start,trimIn:t.trimIn,trimOut:t.trimOut,fadeIn:t.fadeIn,fadeOut:t.fadeOut,hpf:t.hpf,low:t.low,high:t.high,compress:t.compress,compThreshold:t.compThreshold??-24,compRatio:t.compRatio??3,compAttack:t.compAttack??.008,compRelease:t.compRelease??.18,gate:t.gate,muted:t.muted})),cues:cueRows,sceneMarkers:videoSceneMarkers,editDraft,notes:'Proje dosyası ses örneklerini içermez. Kaynak dosyaları ayrıca seçerek aynı isimli katmanları yeniden yükle.'};downloadBlob(new Blob([JSON.stringify(proj,null,2)],{type:'application/json'}),'Stagepulse_Ses_Projesi.json');}
function guessAudioCategory(name){const n=String(name).toLocaleLowerCase('tr');if(/dialog|diyalog|voice|speech|konus|konuş|vox|mic|mikrofon/.test(n))return 'Diyalog';if(/music|muzik|müzik|song|track|score|tema/.test(n))return 'Müzik';if(/amb|room|wind|rain|crowd|roomtone|ortam|rüzgar|ruzg|kalabalık|kalabalik/.test(n))return 'Ambiyans';if(/sfx|fx|effect|efekt|impact|foley|adim|adım|kapı|kapi/.test(n))return 'Efekt';return 'Diğer';}
function applyDialoguePreset(track,preset){track.category='Diyalog';if(preset==='natural'){Object.assign(track,{hpf:70,low:0,high:1,compress:false,gate:-70});}else if(preset==='rumble'){Object.assign(track,{hpf:110,low:-3,high:0,compress:false,gate:-70});}else if(preset==='clarity'){Object.assign(track,{hpf:80,low:-1,high:3,compress:true,gate:-70});}else if(preset==='dynamic'){Object.assign(track,{hpf:80,low:0,high:0,compress:true,gate:-55});}}
function mixProjectPayload(){return {app:'Stagepulse Ses Mühendisliği Merkezi',version:'4.1.8',created:new Date().toISOString(),tracks:mixerTracks.map(t=>({name:t.name,category:t.category,channels:t.channels,sampleRate:t.sampleRate,duration:t.duration,gain:t.gain,pan:t.pan,start:t.start,trimIn:t.trimIn,trimOut:t.trimOut,fadeIn:t.fadeIn,fadeOut:t.fadeOut,hpf:t.hpf,low:t.low,high:t.high,compress:t.compress,compThreshold:t.compThreshold??-24,compRatio:t.compRatio??3,compAttack:t.compAttack??.008,compRelease:t.compRelease??.18,gate:t.gate,muted:t.muted})),cues:cueRows,sceneMarkers:videoSceneMarkers,editDraft,soundLibrary:soundLibraryIndex.map(({name,size,duration,sampleRate,channels,peakDbfs,rmsDbfs,category})=>({name,size,duration,sampleRate,channels,peakDbfs,rmsDbfs,category})),notes:'Proje ayarları, cue ve sahne işaretlerini saklar; ses/video dosyalarını içermez. Kaynak medyayı yeniden seçmek gerekir.'};}
function exportMixProject(){downloadBlob(new Blob([JSON.stringify(mixProjectPayload(),null,2)],{type:'application/json'}),'Stagepulse_Ses_Projesi.json');$('projectStatus').textContent='Proje ayarları JSON olarak dışa aktarıldı. Medya dosyaları gömülmedi.';}
async function loadMixProject(e){const f=e.target.files&&e.target.files[0];if(!f)return;try{const p=JSON.parse(await f.text());if(!p||typeof p!=='object'||!Array.isArray(p.tracks)||!Array.isArray(p.cues))throw new Error('Proje biçimi tanınmadı.');if(p.tracks.length>12||p.cues.length>10000)throw new Error('Proje sınırları aşıyor.');pendingMixProject=p;cueRows=p.cues.filter(c=>c&&Number.isFinite(Number(c.time))).map(c=>({id:c.id||Date.now()+Math.random(),time:Math.max(0,Number(c.time)),type:String(c.type||'Teknik not').slice(0,80),text:String(c.text||'').slice(0,2000)})).sort((a,b)=>a.time-b.time);videoSceneMarkers=Array.isArray(p.sceneMarkers)?p.sceneMarkers.map(Number).filter(n=>Number.isFinite(n)&&n>=0).slice(0,1000):[];editDraft=Array.isArray(p.editDraft)?p.editDraft:[];if(mixerTracks.length)applyPendingProject();renderCueRows();renderMixerCues();renderSceneMarkers();$('projectStatus').textContent=mixerTracks.length?'Proje ayarları yüklendi; eşleşen katmanlar güncellendi.':'Proje ayarları yüklendi. Şimdi aynı ses kaynaklarını seç; isimleri eşleşen kanallara ayarlar uygulanacak.';setStatus('Proje JSON yüklendi.');}catch(err){$('projectStatus').textContent='Proje yüklenemedi: '+err.message;}finally{$('mixProjectFile').value='';}}
function applyPendingProject(){if(!pendingMixProject)return;const defs=Array.isArray(pendingMixProject.tracks)?pendingMixProject.tracks:[];let matched=0;for(const t of mixerTracks){const d=defs.find(x=>String(x.name).toLocaleLowerCase('tr')===String(t.name).toLocaleLowerCase('tr'));if(!d)continue;matched++;for(const key of ['gain','pan','start','trimIn','trimOut','fadeIn','fadeOut','hpf','low','high','gate','compThreshold','compRatio','compAttack','compRelease']){if(Number.isFinite(Number(d[key])))t[key]=Number(d[key]);}for(const key of ['compress','muted'])if(typeof d[key]==='boolean')t[key]=d[key];if(['Diyalog','Müzik','Efekt','Ambiyans','Diğer'].includes(d.category))t.category=d.category;t.trimIn=Math.max(0,Math.min(t.duration-.05,t.trimIn));t.trimOut=Math.max(t.trimIn+.05,Math.min(t.duration,t.trimOut));t.start=Math.max(0,t.start);t.fadeIn=Math.max(0,Math.min(t.duration,t.fadeIn));t.fadeOut=Math.max(0,Math.min(t.duration,t.fadeOut));}if(matched){pendingMixProject=null;$('projectStatus').textContent=`Proje ayarları ${matched} ses katmanına uygulandı. Kaynak dosyalar yerelde kaldı.`;}}
async function analyzeAudioEvidence(){
 const file=$('evidenceAudioFile').files&&$('evidenceAudioFile').files[0];
 if(!file){$('audioEvidenceReport').textContent='Önce bir ses dosyası seç.';return;}
 const AudioContextCtor=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextCtor){$('audioEvidenceReport').textContent='Web Audio desteklenmiyor.';return;}
 $('analyzeAudioEvidence').disabled=true;
 $('audioEvidenceReport').textContent='Bellek bütçesi kontrol ediliyor; ses dosyası yerel olarak ölçülüyor…';
 let encodedBytes=null,buffer=null;
 try{
  const duration=await readAudioDuration(file);
  const ctx=mixerAudioContext||(mixerAudioContext=new AudioContextCtor());
  const estimatedPcmBytes=duration*Math.max(48000,ctx.sampleRate)*2*4;
  if(estimatedPcmBytes>MAX_DECODED_AUDIO_BYTES||Number(file.size||0)+estimatedPcmBytes*2>MAX_AUDIO_WORK_BYTES)
   throw new Error('Ses kanıt analizi '+AUDIO_MEMORY_PROFILE.label+' bellek bütçesini aşıyor. Daha kısa veya daha küçük bir dosya seç.');
  encodedBytes=await file.arrayBuffer();
  buffer=await ctx.decodeAudioData(encodedBytes);
  encodedBytes=null;
  const actualPcmBytes=buffer.length*buffer.numberOfChannels*4;
  if(buffer.numberOfChannels>2)
   throw new Error('Ses kanıt analizi bu ekranda mono/stereo dosyalarla sınırlıdır.');
  if(actualPcmBytes>MAX_DECODED_AUDIO_BYTES||Number(file.size||0)+actualPcmBytes*2>MAX_AUDIO_WORK_BYTES)
   throw new Error('Çözümlenmiş PCM bu cihazın çalışma belleği bütçesini aşıyor.');
  let peak=0,squares=0,count=0,near=0,channelStats=[],scanCount=0;
  for(let ch=0;ch<buffer.numberOfChannels;ch++){
   const samples=buffer.getChannelData(ch);
   let channelPeak=0,channelSquares=0,dc=0,clipped=0;
   for(let i=0;i<samples.length;i++){
    const value=samples[i],abs=Math.abs(value);
    channelPeak=Math.max(channelPeak,abs);
    channelSquares+=value*value;
    dc+=value;
    clipped+=abs>=.999?1:0;
    if(++scanCount%1048576===0)await yieldToUi();
   }
   peak=Math.max(peak,channelPeak);
   squares+=channelSquares;
   count+=samples.length;
   near+=clipped;
   channelStats.push({
    peakDbfs:channelPeak?20*Math.log10(channelPeak):null,
    rmsDbfs:channelSquares&&samples.length?20*Math.log10(Math.sqrt(channelSquares/samples.length)):null,
    dc:samples.length?dc/samples.length:0
   });
  }
  let corr=null;
  if(buffer.numberOfChannels>=2){
   const left=buffer.getChannelData(0),right=buffer.getChannelData(1);
   const stride=Math.max(1,Math.floor(left.length/100000));
   let aa=0,bb=0,ab=0,n=0;
   for(let i=0;i<Math.min(left.length,right.length);i+=stride){
    aa+=left[i]*left[i];bb+=right[i]*right[i];ab+=left[i]*right[i];n++;
    if(n%8192===0)await yieldToUi();
   }
   corr=aa&&bb?ab/Math.sqrt(aa*bb):null;
  }
  audioEvidenceData={
   file:file.name,fileBytes:file.size,channels:buffer.numberOfChannels,
   sampleRate:buffer.sampleRate,frames:buffer.length,duration:buffer.duration,
   peakDbfs:peak?20*Math.log10(peak):null,
   rmsDbfs:squares&&count?20*Math.log10(Math.sqrt(squares/count)):null,
   nearClipSamples:near,nearClipPercent:count?100*near/count:0,
   channelStats,stereoCorrelation:corr,
   scope:'Tarayıcı kod çözücüsünün PCM örnekleri üzerinde sample peak/RMS/DC/kanal korelasyonu. LUFS, oversampled true peak veya kalibreli dB SPL değildir.'
  };
  renderAudioEvidence();
  setStatus('Yerel ses kanıt analizi tamamlandı.');
 }catch(err){
  $('audioEvidenceReport').textContent='Dosya çözümlenemedi: '+err.message+'\nBu tarayıcı ses biçimini desteklemeyebilir.';
 }finally{
  encodedBytes=null;buffer=null;
  $('analyzeAudioEvidence').disabled=false;
 }
}
function renderAudioEvidence(){if(!audioEvidenceData){$('audioEvidenceReport').textContent='Ölçüm yok.';return;}const r=audioEvidenceData;const rows=[['Dosya',r.file],['Kanal / örnekleme',`${r.channels} ch · ${r.sampleRate} Hz`],['Süre',fmt(r.duration,3)+' s'],['Sample peak',r.peakDbfs===null?'Sessiz':fmt(r.peakDbfs,2)+' dBFS'],['RMS',r.rmsDbfs===null?'Sessiz':fmt(r.rmsDbfs,2)+' dBFS'],['Yakın clipping örneği',`${r.nearClipSamples} · ${fmt(r.nearClipPercent,5)}%`],['Stereo korelasyonu',r.stereoCorrelation===null?'Uygulanamaz':fmt(r.stereoCorrelation,3)],['DC offset / kanal',r.channelStats.map((x,i)=>`CH${i+1}: ${fmt(x.dc,5)}`).join(' · ')]];$('audioEvidenceReport').innerHTML='<div class="report-table">'+rows.map(([a,b])=>`<div>${safeText(a)}</div><div>${safeText(b)}</div>`).join('')+'</div><p class="muted">'+safeText(r.scope)+'</p>';}
function exportEvidenceReport(){const report={version:'4.1.8',created:new Date().toISOString(),audioEvidence:audioEvidenceData,project:mixProjectPayload(),limits:['Bu rapor otomatik kalite kontrol desteğidir; kritik dosyalar dinlenmelidir.','Sample peak/RMS, LUFS, dBTP ve kalibreli dB SPL yerine geçmez.']};downloadBlob(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}),'Stagepulse_QC_Kanit_Raporu.json');$('projectStatus').textContent='QC kanıt raporu JSON olarak dışa aktarıldı.';}
async function indexSoundLibrary(){
 const files=Array.from($('soundLibraryFiles').files||[]);
 if(!files.length){$('soundLibraryResults').textContent='Önce yerel ses dosyaları seç.';return;}
 if(files.length>150){$('soundLibraryResults').textContent='Bir indeks için en fazla 150 dosya seç.';return;}
 const AudioContextCtor=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextCtor){$('soundLibraryResults').textContent='Web Audio desteklenmiyor.';return;}
 const ctx=mixerAudioContext||(mixerAudioContext=new AudioContextCtor());
 soundLibraryIndex=[];
 $('indexSoundLibrary').disabled=true;
 $('soundLibraryResults').textContent='Yerel dosyalar inceleniyor…';
 try{
  for(let i=0;i<files.length;i++){
   const file=files[i];
   let encodedBytes=null,buffer=null;
   try{
    const duration=await readAudioDuration(file);
    const estimatedPcmBytes=duration*Math.max(48000,ctx.sampleRate)*2*4;
    if(estimatedPcmBytes>MAX_DECODED_AUDIO_BYTES||Number(file.size||0)+estimatedPcmBytes*2>MAX_AUDIO_WORK_BYTES)
     throw new Error('Dosya bu cihazın '+AUDIO_MEMORY_PROFILE.label+' indeksleme bütçesini aşıyor.');
    encodedBytes=await file.arrayBuffer();
    buffer=await ctx.decodeAudioData(encodedBytes);
    encodedBytes=null;
    const actualPcmBytes=buffer.length*buffer.numberOfChannels*4;
    if(buffer.numberOfChannels>2)throw new Error('İndeksleme mono/stereo dosyalarla sınırlıdır.');
    if(actualPcmBytes>MAX_DECODED_AUDIO_BYTES||Number(file.size||0)+actualPcmBytes*2>MAX_AUDIO_WORK_BYTES)
     throw new Error('Çözümlenmiş PCM çalışma belleği bütçesini aşıyor.');
    let peak=0,sumSquares=0,count=0,scanned=0;
    for(let ch=0;ch<buffer.numberOfChannels;ch++){
     const samples=buffer.getChannelData(ch);
     for(let j=0;j<samples.length;j++){
      const value=samples[j];
      peak=Math.max(peak,Math.abs(value));
      sumSquares+=value*value;
      count++;
      if(++scanned%1048576===0)await yieldToUi();
     }
    }
    soundLibraryIndex.push({
     name:file.name,size:file.size,duration:buffer.duration,
     sampleRate:buffer.sampleRate,channels:buffer.numberOfChannels,
     peakDbfs:peak?20*Math.log10(peak):null,
     rmsDbfs:sumSquares&&count?20*Math.log10(Math.sqrt(sumSquares/count)):null,
     category:guessAudioCategory(file.name)
    });
   }catch(err){
    soundLibraryIndex.push({
     name:file.name,size:file.size,duration:null,sampleRate:null,channels:null,
     peakDbfs:null,rmsDbfs:null,category:guessAudioCategory(file.name),
     error:err.message||'Tarayıcı çözemedi'
    });
   }finally{
    encodedBytes=null;buffer=null;
    await yieldToUi();
   }
  }
  renderSoundLibrary();
  setStatus('Ses kütüphanesi yerel indekslendi: '+soundLibraryIndex.length+' dosya.');
 }catch(err){
  $('soundLibraryResults').textContent='İndeks başarısız: '+err.message;
 }finally{
  $('indexSoundLibrary').disabled=false;
 }
}
function renderSoundLibrary(){const q=$('soundLibrarySearch').value.trim().toLocaleLowerCase('tr');const xs=soundLibraryIndex.filter(x=>(x.name+' '+x.category).toLocaleLowerCase('tr').includes(q));if(!xs.length){$('soundLibraryResults').textContent=soundLibraryIndex.length?'Arama sonucu yok.':'Henüz indeks oluşturulmadı. Dosyalar yüklenmez.';return;}$('soundLibraryResults').innerHTML='<div class="report-table">'+xs.map(x=>`<div>${safeText(x.name)}</div><div>${safeText(x.category)} · ${x.duration===null?'süre yok':fmt(x.duration,2)+' s'} · peak ${x.peakDbfs===null?'—':fmt(x.peakDbfs,1)+' dBFS'}</div>`).join('')+'</div><p class="muted">${xs.length} / ${soundLibraryIndex.length} dosya · sadece bu oturumdaki dosya adları ve ölçümleri gösterilir.</p>';}
function matchSoundCues(){if(!cueRows.length||!soundLibraryIndex.length){$('soundPlanOutput').value='Cue eşleştirmesi için hem cue notları hem de yerel ses indeksi gerekli.';return;}const stop=new Set(['için','olan','bunu','şunu','ses','not','the','and','with','from','clip','audio']);const lines=[];for(const cue of cueRows){const words=(String(cue.text)+' '+String(cue.type)).toLocaleLowerCase('tr').split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>3&&!stop.has(w));const ranked=soundLibraryIndex.map(x=>({x,score:words.reduce((n,w)=>n+(x.name.toLocaleLowerCase('tr').includes(w)?1:0),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);lines.push({time:cue.time,cue:cue.text,category:cue.type,matches:ranked.map(r=>({name:r.x.name,score:r.score,category:r.x.category}))});}editDraft=lines;$('soundPlanOutput').value=JSON.stringify(lines,null,2);setStatus('Cue ve yerel ses dosyası adları arasında eşleşme önerileri üretildi.');}
function renderSceneMarkers(){if(!videoSceneMarkers.length){$('sceneMarkerList').innerHTML='';return;}$('sceneMarkerList').innerHTML='<div class="scene-markers">'+videoSceneMarkers.map((t,i)=>`<button class="tiny-btn" data-seek-scene="${i}">${fmt(t,2)} s · ${i===0?'Başlangıç':i===videoSceneMarkers.length-1?'Bitiş':'Sahne '+i}</button>`).join('')+'</div>';}
async function seekLocalVideo(time){const video=$('localVideo');if(Math.abs(video.currentTime-time)<.03)return;await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{cleanup();reject(new Error('Video arama zaman aşımı.'));},4000);const done=()=>{cleanup();resolve();};function cleanup(){clearTimeout(timer);video.removeEventListener('seeked',done);}video.addEventListener('seeked',done,{once:true});video.currentTime=Math.min(Math.max(0,time),Math.max(0,(video.duration||time)-.02));});}
async function analyzeVideoLocal(){const video=$('localVideo');if(!video.src||!Number.isFinite(video.duration)||video.duration<=0){$('videoAnalysisReport').textContent='Önce süre bilgisi yüklenmiş bir yerel video seç.';return;}const wasPlaying=!video.paused,oldTime=video.currentTime;video.pause();$('analyzeVideoLocal').disabled=true;$('videoAnalysisReport').textContent='Video kareleri yerel olarak örnekleniyor…';try{const c=document.createElement('canvas'),w=80,h=45;c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});const interval=Math.max(.5,video.duration/160);let prev=null,changes=[],samples=0;for(let t=0;t<video.duration-.02;t+=interval){await seekLocalVideo(t);await new Promise(resolve=>requestAnimationFrame(resolve));ctx.drawImage(video,0,0,w,h);const px=ctx.getImageData(0,0,w,h).data;let lum=0;const vector=new Uint8Array(w*h);for(let j=0,k=0;j<px.length;j+=4,k++){const v=Math.round(.2126*px[j]+.7152*px[j+1]+.0722*px[j+2]);vector[k]=v;lum+=v;}if(prev){let diff=0;for(let j=0;j<vector.length;j++)diff+=Math.abs(vector[j]-prev[j]);diff/=vector.length;samples++;if(diff>26&&(!changes.length||t-changes[changes.length-1]>=1.5))changes.push({time:t,difference:diff,brightness:lum/vector.length});}prev=vector;if(samples%12===0)await new Promise(resolve=>requestAnimationFrame(resolve));}videoSceneMarkers=[0,...changes.map(x=>x.time),Math.max(0,video.duration)];renderSceneMarkers();$('videoAnalysisReport').innerHTML=`<strong>${samples+1} örnek kare</strong><br>${changes.length} olası sahne geçişi bulundu.<br><small class="muted">Eşik tabanlı görüntü farkı; kamera hareketi/ışık değişimi yanlış pozitif üretebilir, sakin sahne kesmelerini kaçırabilir.</small>`;setStatus('Yerel video taraması tamamlandı; geçişleri gözden geçir.');}catch(err){$('videoAnalysisReport').textContent='Video taraması başarısız: '+err.message;}finally{try{await seekLocalVideo(oldTime);if(wasPlaying)await video.play();}catch(_){}$('analyzeVideoLocal').disabled=false;}}
function stageSceneCues(){if(videoSceneMarkers.length<=2){$('videoAnalysisReport').textContent='Önce video sahne taraması yap; en az bir geçiş bulunmalı.';return;}for(const t of videoSceneMarkers.slice(1,-1)){if(!cueRows.some(c=>c.type==='Sahne sınırı'&&Math.abs(c.time-t)<.1))addCue({time:t,type:'Sahne sınırı',text:'Olası görüntü kesmesi. Diyalog, ambiyans, müzik ve efekt sürekliliğini kontrol et.'});}renderSceneMarkers();$('videoAnalysisReport').textContent='Sahne işaretleri cue listesine eklendi. Her işareti görüntü ve sesle doğrula.';}
function buildLocalSoundPlan(){const rows=[];for(const t of videoSceneMarkers.slice(1,-1))rows.push({time:Number(t.toFixed(3)),type:'Sahne sınırı',note:'Görüntü geçişinde ses sürekliliğini kontrol et.'});for(const c of cueRows)rows.push({time:c.time,type:c.type,note:c.text});for(const t of mixerTracks)rows.push({time:t.start,type:t.category||guessAudioCategory(t.name),note:`Kaynak: ${t.name}; trim ${fmt(t.trimIn,2)}–${fmt(t.trimOut,2)} s; gain ${fmt(20*Math.log10(Math.max(t.gain,.00001)),1)} dB.`});editDraft=rows.filter(x=>Number.isFinite(x.time)).sort((a,b)=>a.time-b.time);$('soundPlanOutput').value=JSON.stringify({method:'Yerel kural tabanlı taslak; otomatik yapay zekâ kararı değil.',created:new Date().toISOString(),duration:Math.max($('localVideo').duration||0,...mixerTracks.map(t=>t.start+t.trimOut)),items:editDraft},null,2);setStatus('Yerel ses planı taslağı oluşturuldu.');}
function applyPlanCues(){if(!editDraft.length){buildLocalSoundPlan();if(!editDraft.length)return;}let added=0;for(const item of editDraft){const time=Number(item.time)||0,type=String(item.type||item.category||'Teknik not'),text=String(item.note||item.cue||item.name||'Yerel plan işareti');if(!cueRows.some(c=>Math.abs(c.time-time)<.05&&c.type===type&&c.text===text)){cueRows.push({id:Date.now()+Math.random(),time,type,text});added++;}}cueRows.sort((a,b)=>a.time-b.time);renderCueRows();renderMixerCues();persistStudentLocal();setStatus(`${added} taslak işareti cue listesine eklendi.`);}
function exportPlanJSON(){downloadBlob(new Blob([JSON.stringify({version:'4.1.8',created:new Date().toISOString(),markers:videoSceneMarkers,plan:editDraft},null,2)],{type:'application/json'}),'Stagepulse_Ses_Plani.json');}
function exportPlanCSV(){const quote=s=>'"'+String(s??'').replace(/"/g,'""')+'"';const rows=[['time_seconds','type','note'],...editDraft.map(x=>[Number(x.time)||0,quote(x.type||x.category||''),quote(x.note||x.cue||x.name||'')])];downloadBlob(new Blob(['\ufeff'+rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'Stagepulse_Ses_Plani.csv');}
function loadLocalVideo(e){const file=e.target.files&&e.target.files[0];if(!file)return;if(videoObjectUrl)URL.revokeObjectURL(videoObjectUrl);videoObjectUrl=URL.createObjectURL(file);$('localVideo').src=videoObjectUrl;$('localVideo').load();$('framePreview').textContent='';videoSceneMarkers=[];$('videoAnalysisReport').textContent='Yeni video yüklendi; sahne taramasını tekrar çalıştır.';$('sceneMarkerList').innerHTML='';}
function captureFrame(){const video=$('localVideo');if(!video.videoWidth||!video.videoHeight){alert('Önce yerel bir video seç ve oynatıcıda bir kareye git.');return;}const canvas=document.createElement('canvas');const scale=Math.min(1,960/video.videoWidth);canvas.width=Math.round(video.videoWidth*scale);canvas.height=Math.round(video.videoHeight*scale);canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);$('framePreview').innerHTML=`<img src="${url}" alt="Yakalanan video karesi"><small class="muted">${fmt(video.currentTime,3)} s noktasından yerel kare.</small>`;addCue({time:video.currentTime,type:'Video karesi',text:'Yakalanan kareyi incele; ilgili ses/ambiyans işaretini ekle.'});},'image/jpeg',.85);}
function addCue(cue){const time=Math.max(0,Number(cue.time)||0);cueRows.push({id:Date.now()+Math.random(),time,type:cue.type||'Teknik not',text:cue.text||''});cueRows.sort((a,b)=>a.time-b.time);renderCueRows();renderMixerCues();persistStudentLocal();}
function deleteCue(id){cueRows=cueRows.filter(c=>String(c.id)!==String(id));renderCueRows();renderMixerCues();persistStudentLocal();}
function renderCueRows(){const html=cueRows.length?cueRows.map(c=>`<div class="cue-row"><span class="cue-time">${fmt(c.time,3)} s</span><span class="cue-kind">${safeText(c.type)}</span><span class="cue-text">${safeText(c.text)}</span><button class="cue-remove" data-delete-cue="${c.id}" title="Cue sil">×</button></div>`).join(''):'<p class="muted">Henüz cue yok.</p>';$('cueListFull').innerHTML=html;document.querySelectorAll('[data-delete-cue]').forEach(b=>b.addEventListener('click',()=>deleteCue(b.dataset.deleteCue)));}
function renderMixerCues(){if(!$('mixerCueList'))return;$('mixerCueList').innerHTML=cueRows.length?cueRows.slice(-8).map(c=>`<div class="cue-row"><span class="cue-time">${fmt(c.time,2)} s</span><span class="cue-kind">${safeText(c.type)}</span><span class="cue-text">${safeText(c.text)}</span><button class="cue-remove" data-delete-cue="${c.id}">×</button></div>`).join(''):'<p class="muted">Cue listesi boş.</p>';document.querySelectorAll('#mixerCueList [data-delete-cue]').forEach(b=>b.addEventListener('click',()=>deleteCue(b.dataset.deleteCue)));}
function initCues(){$('saveCue').addEventListener('click',()=>{const text=$('cueText').value.trim();if(!text){$('cueText').focus();return;}let time=$('cueTime').value.trim();let seconds=Number(time);if(time.includes(':')){const parts=time.split(':').map(Number);if(parts.some(n=>!Number.isFinite(n))){alert('Zaman saniye veya ss:dd:ss biçiminde olmalı.');return;}seconds=parts.length===3?parts[0]*3600+parts[1]*60+parts[2]:parts.length===2?parts[0]*60+parts[1]:NaN;}if(!Number.isFinite(seconds)||seconds<0){alert('Geçerli zaman gir.');return;}addCue({time:seconds,type:$('cueType').value,text});$('cueText').value='';});$('exportCueJson').addEventListener('click',()=>downloadBlob(new Blob([JSON.stringify(cueRows,null,2)],{type:'application/json'}),'Stagepulse_Cue_Listesi.json'));$('exportCueCsv').addEventListener('click',()=>{const quote=s=>'"'+String(s).replace(/"/g,'""')+'"';const csv=['time_seconds,type,note',...cueRows.map(c=>[c.time,quote(c.type),quote(c.text)].join(','))].join('\r\n');downloadBlob(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),'Stagepulse_Cue_Listesi.csv');});$('clearCues').addEventListener('click',()=>{if(confirm('Cue listesi temizlensin mi?')){cueRows=[];renderCueRows();renderMixerCues();persistStudentLocal();}});renderCueRows();}

// --- Checklists and student records ---
function initChecklists(){$('checklistType').addEventListener('change',renderChecklist);$('saveChecklist').addEventListener('click',async()=>{persistChecklistState();await saveStudentProfile(false);setStatus('Kontrol listesi profille kaydedildi.');});$('resetChecklist').addEventListener('click',()=>{if(confirm('Bu kontrol listesi sıfırlansın mı?')){studentData.checklists[$('checklistType').value]=[];renderChecklist();persistStudentLocal();}});}
function renderChecklist(){const key=$('checklistType').value,items=checklistData[key]||[],checked=new Set(studentData.checklists[key]||[]);$('checklistItems').innerHTML=items.map((label,i)=>`<label class="check-item"><input type="checkbox" data-check-index="${i}" ${checked.has(i)?'checked':''}><span>${safeText(label)}</span></label>`).join('');$('checklistItems').querySelectorAll('input').forEach(inp=>inp.addEventListener('change',()=>{persistChecklistState();updateHomeMetrics();persistStudentLocal();}));}
function persistChecklistState(){const key=$('checklistType').value;studentData.checklists[key]=Array.from($('checklistItems').querySelectorAll('input:checked')).map(i=>Number(i.dataset.checkIndex));}
function initStudent(){
 $('studentLoad').addEventListener('click',()=>{const name=$('studentSelect').value||$('studentName').value.trim();if(!name){alert('Kişisel çalışma profili seç veya ad gir.');return;}if(profiles[name]){activeStudent=name;loadStudentData(name);$('studentName').value=name;setStatus('Kişisel çalışma profili yüklendi: '+name);}else{activeStudent=name;studentData={completedModules:[],checklists:{},cues:[]};cueRows=[];refreshProfiles();renderStudentModules();renderChecklist();renderCueRows();renderMixerCues();updateHomeMetrics();setStatus('Yeni kişisel çalışma profili hazır.');}});
 $('studentSave').addEventListener('click',()=>saveStudentProfile(true));
 $('studentDelete').addEventListener('click',async()=>{const name=$('studentSelect').value||activeStudent;if(!name||!confirm(`${name} kişisel profili silinsin mi?`))return;if(api()){await api().delete_profile(name);profiles=(await api().load_profiles()).profiles||{};profilesLoaded=true;}else{delete profiles[name];try{localStorage.setItem('stagepulse.studentProfiles.v1',JSON.stringify(profiles));}catch(_){}}if(activeStudent===name){activeStudent='';studentData={completedModules:[],checklists:{},cues:[]};cueRows=[];}refreshProfiles();renderStudentModules();updateHomeMetrics();});
 $('studentExport').addEventListener('click',()=>downloadBlob(new Blob([JSON.stringify({name:activeStudent,profile:{...studentData,completedModules:[]}},null,2)],{type:'application/json'}),'Stagepulse_Yerel_Calisma_Notlari.json'));
 $('studentImport').addEventListener('click',()=>$('studentImportFile').click());
 $('studentImportFile').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{const parsed=JSON.parse(await f.text());if(!parsed.profile||typeof parsed.profile!=='object')throw new Error('Profil şeması tanınmadı.');studentData={...parsed.profile,completedModules:[]};activeStudent=String(parsed.name||$('studentName').value||'İçe aktarılan çalışma').slice(0,80);cueRows=Array.isArray(studentData.cues)?studentData.cues:[];renderCueRows();renderMixerCues();renderChecklist();await saveStudentProfile(false);refreshProfiles();}catch(err){alert('İçe aktarma başarısız: '+err.message);}e.target.value='';});
 $('teacherRefreshStudents')?.addEventListener('click',refreshTeacherStudents);
 $('teacherStudentSelect')?.addEventListener('change',async()=>{selectedTeacherStudentId=$('teacherStudentSelect').value;await refreshStudentProgress(selectedTeacherStudentId);});
 renderStudentModules();
}
async function ensureProfilesLoaded(){
 if(profilesLoaded)return profiles;
 if(profilesLoadPromise)return profilesLoadPromise;
 if(!api()){try{const raw=localStorage.getItem('stagepulse.studentProfiles.v1');profiles=raw?JSON.parse(raw):{};if(!profiles||typeof profiles!=='object'||Array.isArray(profiles))profiles={};}catch(_){profiles={};}profilesLoaded=true;return profiles;}
 profilesLoadPromise=(async()=>{
  const result=await api().load_profiles();
  profiles=(result&&result.profiles&&typeof result.profiles==='object')?result.profiles:{};
  profilesLoaded=true;
  refreshProfiles();
  if(!activeStudent&&Object.keys(profiles).length)loadStudentData(Object.keys(profiles).sort()[0]);
  return profiles;
 })().catch(err=>{profilesLoaded=false;throw err;}).finally(()=>{profilesLoadPromise=null;});
 return profilesLoadPromise;
}
function refreshProfiles(){
 const select=$('studentSelect');if(!select)return;
 const previous=select.value;
 select.innerHTML='<option value="">Profil seç</option>'+Object.keys(profiles).sort().map(n=>`<option value="${safeText(n)}">${safeText(n)}</option>`).join('');
 if(activeStudent&&profiles[activeStudent])select.value=activeStudent;else if(previous&&profiles[previous])select.value=previous;
 $('activeStudentName').textContent=activeStudent||currentAccountContext?.user?.name||'Öğrenci profili seçilmedi';
 if($('studentName'))$('studentName').value=activeStudent||$('studentName').value;
}
function loadStudentData(name){activeStudent=name;studentData=JSON.parse(JSON.stringify(profiles[name]||{completedModules:[],checklists:{},cues:[]}));studentData.completedModules=[];studentData.checklists=studentData.checklists||{};cueRows=Array.isArray(studentData.cues)?studentData.cues:[];refreshProfiles();renderStudentModules();renderChecklist();renderCueRows();renderMixerCues();updateHomeMetrics();}
function persistStudentLocal(){studentData.cues=cueRows;studentData.completedModules=[];updateHomeMetrics();}
async function saveStudentProfile(showMessage=true){const name=String($('studentName').value||activeStudent).trim();if(!name){if(showMessage)alert('Çalışma profili adı gir.');return;}activeStudent=name;studentData.cues=cueRows;studentData.completedModules=[];try{if(api()){await api().save_profile(name,JSON.stringify(studentData));const r=await api().load_profiles();profiles=r.profiles||{};profilesLoaded=true;}else{profiles[name]=JSON.parse(JSON.stringify(studentData));localStorage.setItem('stagepulse.studentProfiles.v1',JSON.stringify(profiles));}refreshProfiles();renderStudentModules();updateHomeMetrics();if(showMessage)setStatus('Kişisel çalışma notları şifreli olarak kaydedildi: '+name);}catch(err){if(showMessage)alert('Profil kaydedilemedi: '+err.message);}}
async function refreshStudentProgress(studentUserId=''){
 const account = accountApi();
  if(!account||!currentAccountContext||!appAuthorized){renderStudentModules();return;}
 try{const result=await account.student_progress(studentUserId||'');remoteProgress={};for(const row of (result.progress||[]))remoteProgress[row.module_id]=row;renderStudentModules();$('teacherProgressStatus').textContent=`${progressModules.filter(([id])=>remoteProgress[id]?.completed).length} / ${progressModules.length} aşama öğretmen tarafından onaylanmış.`;updateHomeMetrics();}
 catch(err){if($('teacherProgressStatus'))$('teacherProgressStatus').textContent='İlerleme okunamadı: '+err.message;renderStudentModules();}
}
function renderStudentModules(){
 if(!$('studentModules'))return;
 const isTeacher=currentRole==='owner'&&Boolean(selectedTeacherStudentId);
 $('studentModules').innerHTML=progressModules.map(([id,label])=>{
  const row=remoteProgress[id]||{};const done=row.completed===true;const stamp=row.marked_at?new Date(row.marked_at).toLocaleDateString('tr-TR'):'';
  if(isTeacher)return `<label class="student-module"><input type="checkbox" data-server-module="${id}" ${done?'checked':''}><span>${safeText(label)}</span><small>${done?'Onaylandı':'Bekliyor'}</small></label>`;
  const status=done?'Öğretmen onayladı':currentRole==='student'?'Onay bekliyor':'Hesaba giriş gerekli';
  return `<div class="student-module readonly-module"><span>${safeText(label)}</span><small>${status}${stamp?' · '+stamp:''}</small></div>`;
 }).join('');
 if(isTeacher){$('studentModules').querySelectorAll('[data-server-module]').forEach(inp=>inp.addEventListener('change',async()=>{const moduleId=inp.dataset.serverModule;inp.disabled=true;try{const result=await accountApi().teacher_mark_progress(selectedTeacherStudentId,moduleId,inp.checked,$('teacherNote').value.trim());remoteProgress[moduleId]=result.progress;setStatus('Öğretmen onayı sunucuya kaydedildi.');await refreshTeacherStudents();}catch(err){alert('Aşama kaydedilemedi: '+err.message);await refreshStudentProgress(selectedTeacherStudentId);}finally{inp.disabled=false;}}));}
 $('progressRoleBadge').textContent=currentRole==='owner'?'Öğretmen / yönetici':currentRole==='student'?'Öğrenci · salt okunur':'Hesap gerekli';
 $('courseProgressSubtitle').textContent=currentRole==='owner'?'Seçili öğrenci için öğretmen onayı':currentRole==='student'?'Resmî sunucu kayıtları · öğrenci değiştiremez':'Lisanslı hesaba giriş yapınca görünür';
 updateHomeMetrics();
}
function updateHomeMetrics(){const n=progressModules.filter(([id])=>remoteProgress[id]?.completed===true).length,p=Math.round(100*n/progressModules.length);$('studentProgressText').textContent=p+'%';$('studentProgressBar').style.width=p+'%';$('homeProgressValue').textContent=p+'%';$('activeStudentName').textContent=activeStudent||currentAccountContext?.user?.name||'Öğrenci profili seçilmedi';}


// --- Local course documents / student PDF library ---
const fallbackStudentPdfs=[
 {file:'00_Uygulama_Kullanimi_Ogrenci.pdf',title:'Uygulamayı Kullanma Rehberi',description:'Araçlar, çevrimdışı kullanım, mikrofon/RTA sorun giderme ve güvenli öğrenci akışı.'},
 {file:'01_Ses_Muhendisligi_Ogrenci_Ders_Kitabi.pdf',title:'Ses Mühendisliği Öğrenci Ders Kitabı',description:'35 ders; temel kavramlar, formüller, teknik uygulamalar ve vaka analizleri.'},
 {file:'02_Canli_Ses_Live_Sound_Ogrenci_Dersleri.pdf',title:'Canlı Ses / Live Sound Öğrenci Dersleri',description:'FOH, sinyal akışı, sahne patch, monitör/IEM, PA ve DSP.'},
 {file:'03_Studio_Ses_Muhendisligi_Ogrenci_Dersleri.pdf',title:'Stüdyo Ses Mühendisliği Öğrenci Dersleri',description:'Kayıt, düzenleme, miks ve kalite kontrol.'},
 {file:'04_Dijital_Ses_Mikseri_Ogrenci_Calisma_Kitabi.pdf',title:'Dijital Ses Mikseri Öğrenci Çalışma Kitabı',description:'12 günlük uygulama planı ve gözlenebilir kanıtlar.'},
 {file:'05_Canli_Ses_Mikseri_Hizli_Basvuru.pdf',title:'Canlı Ses Mikseri Hızlı Başvuru',description:'Mikser başında hızlı kontrol listeleri.'},
 {file:'06_Ogrenci_Uygulama_Formlari.pdf',title:'Öğrenci Uygulama Formları',description:'Sinyal akışı, ölçüm notları ve öz değerlendirme.'},
 {file:'07_Saha_Olcumu_SPL_Raporlama_Egitimi.pdf',title:'Saha Ölçümü, SPL ve Raporlama Eğitimi',description:'Saha ölçümü, SPL kayıtları ve raporlama sınırları.'},
 {file:'08_SPL_Alan_RTA_Teknik_Uygulama_Eki.pdf',title:'SPL, Alan Boyutlandırma ve RTA Teknik Uygulama Eki',description:'Çözümlü dB/SPL, mesafe, alan kapsaması, oda modları, güvenli maruziyet ve RTA karar desteği.'},
 {file:'09_SPL_dB_3D_Gorsel_Atlasi.pdf',title:'SPL, dB ve 3D Görsel Atlası',description:'SPL model haritaları, mesafe profili, dB basınç/güç karşılaştırmaları ve görsel okuma rehberi.'},
 {file:'10_Midas_M32_Live_Uygulamali_Egitim.pdf',title:'Midas M32 Live Uygulamalı Eğitim',description:'Sinyal akışı, gain staging, bus/monitor, AES50, efektler, scene ve canlı uygulama.'},
 {file:'11_Yamaha_CL5_Uygulamali_Egitim.pdf',title:'Yamaha CL5 Uygulamalı Eğitim',description:'Centralogic, Selected Channel, Dante, HA, mix bus ve scene recall güvenliği.'},
 {file:'12_Allen_Heath_Avantis_Uygulamali_Egitim.pdf',title:'Allen & Heath Avantis Uygulamalı Eğitim',description:'Continuity UI, bank view, I/O patch, bus, scenes, FX ve canlı sorun giderme.'},
 {file:"Allen_Heath_Avantis_Serisi.pdf",title:"Allen & Heath Avantis Serisi",description:"Avantis konsol ailesi ve temel çalışma başlıkları."},
 {file:"Behringer_WING_Serisi.pdf",title:"Behringer WING Serisi",description:"WING dijital mikser ailesi ve uygulama başlıkları."},
 {file:"Dante_Dijital_Ses_Agi.pdf",title:"Dante Dijital Ses Ağı",description:"Dijital ses ağı, yönlendirme ve saatleme konuları."},
 {file:"DiGiCo_Quantum_Serisi.pdf",title:"DiGiCo Quantum Serisi",description:"Quantum konsol ailesi ve operasyon başlıkları."},
 {file:"DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf",title:"DiGiCo SD Serisi: SD7, SD10 ve SD12",description:"SD konsol ailesi ve model bazlı çalışma başlıkları."},
 {file:"Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf",title:"Dijital Mikser: Genel Kavramlar ve Routing",description:"Dijital mikser mimarisi, sinyal yolu ve yönlendirme."},
 {file:"Midas_M32_Serisi_M32_M32Live.pdf",title:"Midas M32 ve M32 Live Serisi",description:"M32 konsol ailesi ve temel operasyon başlıkları."},
 {file:"Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf",title:"Modül 1 - Ses Fiziği ve Temel Kavramlar",description:"Ses fiziği ve temel mühendislik kavramları."},
 {file:"Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf",title:"Modül 2 - Kayıt Zinciri, Mikrofonlar ve Donanım",description:"Kayıt zinciri, mikrofonlar ve temel donanım."},
 {file:"Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf",title:"Modül 3 - DAW, Proje Düzeni, Ritim ve Zamanlama",description:"DAW oturum yapısı, proje düzeni ve zamanlama."},
 {file:"Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf",title:"Modül 4 - Dinamik ve Ton İşlemcileri",description:"EQ ve dinamik işlemcilerin kullanım başlıkları."},
 {file:"Modul_5_Zaman_Uzay_Efektleri.pdf",title:"Modül 5 - Zaman ve Uzay Efektleri",description:"Reverb, delay ve zamana dayalı efektler."},
 {file:"Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf",title:"Modül 6 - Miksaj Stratejisi ve Dengeleme",description:"Miksaj dengesi ve temel strateji başlıkları."},
 {file:"Modul_7_Mastering_Ve_Yayin_Standartlari.pdf",title:"Modül 7 - Mastering ve Yayın Standartları",description:"Mastering ve yayın teslim standartları."},
 {file:"Mufredat_Ve_Ders_Plani.pdf",title:"Müfredat ve Ders Planı",description:"Eğitim modülleri ve ders planı."},
 {file:"Pratik_Sinav_Uygulama_Testi.pdf",title:"Pratik Sınav ve Uygulama Testi",description:"Uygulamalı değerlendirme ve sınav materyali."},
 {file:"RF_Kablosuz_Mikrofon_Ve_IEM.pdf",title:"RF, Kablosuz Mikrofon ve IEM",description:"Kablosuz mikrofon ve kulak içi monitör sistemleri."},
 {file:"SPL_Olcumu_Ve_Cevresel_Gurultu.pdf",title:"SPL Ölçümü ve Çevresel Gürültü",description:"Ses basınç seviyesi ve çevresel gürültü ölçümü."},
 {file:"Soundcraft_Si_Impact.pdf",title:"Soundcraft Si Impact",description:"Si Impact dijital mikser ve operasyon başlıkları."},
 {file:"Stageplot_Teknik_Rider_Input_Patch.pdf",title:"Stageplot, Teknik Rider ve Input Patch",description:"Sahne planı, teknik rider ve giriş bağlantı listeleri."},
 {file:"Yamaha_CL_Serisi_CL1_CL3_CL5.pdf",title:"Yamaha CL Serisi: CL1, CL3 ve CL5",description:"CL konsol ailesi ve temel iş akışları."},
 {file:"Yamaha_TF_Serisi_TF1_TF3_TF5.pdf",title:"Yamaha TF Serisi: TF1, TF3 ve TF5",description:"TF konsol ailesi ve temel iş akışları."},
 {file:"Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf",title:"Ses Mühendisliği Yazılı Sınavı",description:"Ses mühendisliği teorik değerlendirme materyali."},
 {file:"Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf",title:"Canlı Ses ve FOH Operasyonu",description:"Canlı ses iş akışı ve FOH operasyonu."},
 {file:"Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf",title:"Ekipman Bakımı ve Arıza Giderme",description:"Bakım, kontrol ve arıza teşhis başlıkları."},
 {file:"Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf",title:"Güvence ve Saha Prosedürleri",description:"Saha güvenliği ve operasyon prosedürleri."},
 {file:"Yeni_Konu_Monitor_Muhendisligi.pdf",title:"Monitör Mühendisliği",description:"Sahne monitör miksleri ve monitör operasyonu."},
 {file:"Yeni_Konu_Sahne_Yonetimi_Protokol.pdf",title:"Sahne Yönetimi ve Protokol",description:"Sahne koordinasyonu ve operasyon protokolleri."}
];
let studentPdfs=fallbackStudentPdfs,selectedStudentPdf=fallbackStudentPdfs[1].file;
let remoteStudentPdfs=[];
function initDocs(){
 $('pdfDownload').addEventListener('click',async()=>{const item=studentPdfs.find(x=>x.file===selectedStudentPdf)||studentPdfs[0];try{if(item.remote){await openStudentPdf(item.file,true,'view');return;}if(window.StagepulseAndroid&&typeof window.StagepulseAndroid.openPdf==='function'){const ok=window.StagepulseAndroid.openPdf(item.file);if(!ok)throw new Error('PDF dosyası bulunamadı.');setStatus('PDF görüntüleyici açılıyor: '+item.title);return;}if(api()){const r=await api().save_student_pdf_dialog(item.file);if(r&&r.ok)setStatus('PDF kaydedildi: '+r.path);else if(!(r&&r.cancelled))setStatus((r&&r.error)||'PDF kaydedilemedi.');}else{const a=document.createElement('a');a.href='/assets/egitim_paketleri/'+encodeURIComponent(item.file);a.download=item.file;document.body.appendChild(a);a.click();a.remove();}}catch(err){setStatus('PDF kaydedilemedi: '+err.message);}});
}
async function loadStudentPdfs(){
 const list=$('studentPdfButtons');if(!list)return;
 let localPdfs=fallbackStudentPdfs;
 if(api()){
  try{const local=await api().list_student_pdfs();if(Array.isArray(local)&&local.length)localPdfs=local;}
  catch(error){console.warn('Yerel PDF kataloğu alınamadı:',error);}
 }
 remoteStudentPdfs=[];let remoteError='';
 if(currentRole==='student'&&appAuthorized&&window.StagepulseEducationApi){
  try{
   const result=await window.StagepulseEducationApi.request('published_documents');
   remoteStudentPdfs=(result.documents||[]).map(doc=>({
    file:'remote:'+doc.id,document_id:doc.id,remote:true,title:doc.title,
    description:(doc.description||doc.category||'Yayımlanmış eğitim PDF dosyası')+' · v'+doc.version,
    file_name:doc.file_name,category:doc.category||'genel',version:doc.version
   }));
  }catch(error){remoteError=error.message||'Sunucu PDF kataloğu alınamadı.';}
 }
 studentPdfs=[...localPdfs,...remoteStudentPdfs];
 if(!list)return;
 list.innerHTML=studentPdfs.map(item=>'<button class="student-pdf-btn '+(item.file===selectedStudentPdf?'active':'')+'" data-student-pdf="'+safeText(item.file)+'"><strong>'+safeText(item.title)+'</strong><span>'+safeText(item.description||'Öğrenci eğitim materyali')+(item.remote?' · Çevrimiçi':' · Çevrimdışı')+'</span></button>').join('');
 if(remoteError){
  const note=document.createElement('p');note.className='muted';note.textContent='Yayımlanmış sunucu PDF kataloğu yüklenemedi: '+remoteError;list.appendChild(note);
 }
 list.querySelectorAll('[data-student-pdf]').forEach(btn=>btn.addEventListener('click',()=>openStudentPdf(btn.dataset.studentPdf)));
 if(!studentPdfs.some(x=>x.file===selectedStudentPdf))selectedStudentPdf=studentPdfs[0]?.file||'';
 if(selectedStudentPdf)await openStudentPdf(selectedStudentPdf,false);
}
async function openStudentPdf(filename,updateButtons=true,eventType='view'){
 const item=studentPdfs.find(x=>x.file===filename);if(!item)return;
 selectedStudentPdf=item.file;
 $('studentPdfTitle').textContent=item.title;
 $('studentPdfDescription').textContent=item.description||'Öğrenci eğitim PDF dosyası.';
 if(updateButtons)document.querySelectorAll('[data-student-pdf]').forEach(b=>b.classList.toggle('active',b.dataset.studentPdf===item.file));
 if(item.remote){
  $('studentPdfDescription').textContent=(item.description||'Yayımlanmış eğitim PDF dosyası.')+' · Güvenli bağlantı 10 dakika geçerlidir.';
  setStatus('Yayımlanmış PDF yetkisi doğrulanıyor: '+item.title);
  try{
   const result=await window.StagepulseEducationApi.request('document_open',{
    document_id:item.document_id,event_type:eventType,platform:'android'
   });
   if(!result.url)throw new Error('Sunucu imzalı PDF bağlantısı döndürmedi.');
   if(false){
    $('pdfFrame').src=result.url;
    setStatus('Sunucudan açılan eğitim PDF’si: '+item.title);
   }else{
    await window.StagepulseEducationApi.openRemotePdf(result.url);
    setStatus('PDF cihazın harici görüntüleyicisinde açılıyor: '+item.title);
   }
  }catch(error){
   $('studentPdfDescription').textContent='PDF açılamadı: '+(error.message||String(error));
   setStatus('Sunucu PDF erişimi başarısız: '+(error.message||String(error)));
  }
  return;
 }
 if(false){
  $('pdfFrame').src='/egitim_paketleri/'+encodeURIComponent(item.file);
 }else{
  $('pdfFrame').src='about:blank';
  $('studentPdfDescription').textContent=(item.description||'Öğrenci eğitim PDF dosyası.')+' Android PDF görüntüleyicisinde açmak için üstteki düğmeyi kullan.';
 }
 setStatus('Seçili eğitim PDF dosyası: '+item.title);
}

async function loadDocs(){if(!$('docSelect').options.length){let list=[];try{list=api()?await api().list_docs():await fetch('/assets/ui/docs-list.json').then(r=>r.json());}catch(_){list=[];}if(!list.length)list=[{file:'00_BASLANGIC_TR.md',title:'Başlangıç ve güvenli kullanım'}];$('docSelect').innerHTML=list.map(d=>`<option value="${safeText(d.file)}">${safeText(d.title)}</option>`).join('');$('docListButtons').innerHTML=list.map(d=>`<button class="doc-select-btn" data-doc="${safeText(d.file)}">${safeText(d.title)}</button>`).join('');$('docSelect').addEventListener('change',()=>openDoc($('docSelect').value));$('docListButtons').querySelectorAll('[data-doc]').forEach(b=>b.addEventListener('click',()=>openDoc(b.dataset.doc)));}if($('docSelect').value)openDoc($('docSelect').value);}
async function openDoc(filename){try{let d;if(api())d=await api().read_doc(filename);else{const response=await fetch('/assets/docs/'+encodeURIComponent(filename));d={title:filename,content:await response.text()};} const friendlyTitle=$('docSelect').selectedOptions?.[0]?.textContent;$('docTitle').textContent=friendlyTitle||d.title||'Ders kılavuzu';$('docBody').innerHTML=renderMarkdown(d.content||'');$('docSelect').value=filename;document.querySelectorAll('[data-doc]').forEach(b=>b.classList.toggle('active',b.dataset.doc===filename));}catch(err){$('docTitle').textContent='Belge açılamadı';$('docBody').textContent=err.message;}}
function renderMarkdown(md){
 const secure=window.StagepulseSecureMarkdown;
 if(!secure)return String(md??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const lines=String(md??'').split(/\r?\n/);let html='',inList=false,inCode=false,code=[];
 const closeList=()=>{if(inList){html+='</ul>';inList=false;}};
 for(const raw of lines){
  const line=raw.trimEnd();
  if(/^\s*```/.test(line)){
   closeList();
   if(inCode){html+='<pre><code>'+code.map(secure.escapeHtml).join('\n')+'</code></pre>';code=[];inCode=false;}
   else inCode=true;
   continue;
  }
  if(inCode){code.push(line);continue;}
  if(!line.trim()){closeList();continue;}
  if(/^---+$/.test(line)){closeList();html+='<hr>';continue;}
  const heading=line.match(/^(#{1,3})\s+(.+)$/);
  if(heading){closeList();const level=heading[1].length;html+=`<h${level}>${inlineMd(heading[2])}</h${level}>`;continue;}
  if(/^\s*[-*]\s+/.test(line)){if(!inList){html+='<ul>';inList=true;}html+=`<li>${inlineMd(line.replace(/^\s*[-*]\s+/,''))}</li>`;continue;}
  closeList();html+=`<p>${inlineMd(line)}</p>`;
 }
 if(inCode)html+='<pre><code>'+code.map(secure.escapeHtml).join('\n')+'</code></pre>';
 closeList();return html;
}
function inlineMd(s){return window.StagepulseSecureMarkdown.renderInline(String(s??''));}

// --- AI providers: endpoint presets, explicit consent, no key persistence ---
const aiDefaults={
 ollama:{endpoint:'http://127.0.0.1:11434/api/chat',model:'auto'},
 groq:{endpoint:'https://api.groq.com/openai/v1/chat/completions',model:'openai/gpt-oss-120b'}
};
function applyAiProviderDefaults(force=true){const id=$('aiProvider').value,config=aiDefaults[id]||aiDefaults.ollama;if(force||!$('aiEndpoint').value)$('aiEndpoint').value=config.endpoint;if(force||!$('aiModel').value)$('aiModel').value=config.model;$('aiModel').readOnly=id==='ollama';$('aiKey').placeholder=id==='ollama'?'Ollama için API anahtarı gerekmez':'Groq API anahtarı · yalnızca oturumluk';$('aiStatus').textContent=id==='ollama'?'Yerel Ollama seçildi. Göreve göre yüklü modeller otomatik yönlendirilir.':'Groq yedek sağlayıcısı seçildi. İnternet, etkin lisans ve Groq API anahtarı gerekir.';}
async function refreshLocalOllamaStatus(){
 const bridge=api();if(!bridge?.ai_list_models)return;
 try{
  const state=await bridge.ai_list_models();
  const routes=state.routes||{};
  const models=(state.models||[]).map(item=>item.name).join(', ');
  $('aiStatus').textContent='Ollama hazır · '+state.host+'\\nYüklü modeller: '+models+'\\nOtomatik yönlendirme: Genel '+(routes.general||'—')+' · Kod '+(routes.coding||'—')+' · Analiz '+(routes.analysis||'—');
 }catch(error){$('aiStatus').textContent='Ollama bağlantısı bekleniyor · http://127.0.0.1:11434\\n'+error.message+'\\nOllama uygulamasını açıp yerel servisi başlat.';}
}
function initAssistant(){if(window.StagepulseAndroid){const localOption=$('aiProvider').querySelector('option[value="ollama"]');if(localOption)localOption.remove();$('aiProvider').value='groq';applyAiProviderDefaults(true);}$('buildPrompt').addEventListener('click',()=>{const task=prompts[$('promptType').value]||'';const context=$('promptContext').value.trim();$('promptOutput').value=task+(context?'\n\nBağlam:\n'+context:'');});$('copyPrompt').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('promptOutput').value);$('aiStatus').textContent='İstem panoya kopyalandı.';}catch(_){$('promptOutput').select();document.execCommand('copy');}});$('aiProvider').addEventListener('change',()=>applyAiProviderDefaults(true));applyAiProviderDefaults(false);if(!window.StagepulseAndroid)refreshLocalOllamaStatus();$('sendAI').addEventListener('click',sendAiText);$('testAIConnection').addEventListener('click',testAiConnection);}
function isLocalAiEndpoint(provider, endpoint){try{const u=new URL(endpoint);return provider==='ollama'&&['localhost','127.0.0.1','[::1]','::1'].includes(u.hostname.toLowerCase());}catch(_){return false;}}
async function testAiConnection(){
 const client=accountApi();if(!client?.ai_chat){$('aiStatus').textContent='AI bağlantısı için desteklenen uygulama köprüsü gerekli.';return;}
 if(window.StagepulseAndroid&&$('aiProvider').value==='ollama'){$('aiStatus').textContent='Android cihazındaki 127.0.0.1 telefona aittir. Windows PC Ollama bağlantısı için aynı ağdaki PC adresi gerekir; bu sürümde yalnızca Windows yerel Ollama ve Android Groq desteklenir.';return;}
 const provider=$('aiProvider').value,endpoint=$('aiEndpoint').value.trim(),model=provider==='ollama'?'auto':$('aiModel').value.trim(),key=$('aiKey').value;
 if(!appAuthorized){$('aiStatus').textContent='AI araçları için ödeme onaylı etkin Stagepulse lisansı gerekir.';return;}
 if(!$('aiConsent').checked){$('aiStatus').textContent='Önce seçili sağlayıcıya metin gönderme iznini işaretle.';return;}
 if(!endpoint||!model){$('aiStatus').textContent='Endpoint ve model adı gerekli.';return;}
 try{$('testAIConnection').disabled=true;$('aiStatus').textContent='Sağlayıcıya kısa bağlantı testi gönderiliyor…';const r=await client.ai_chat(provider,model,key,'Bu bir bağlantı testidir. Yalnızca STAGEPULSE_BAGLANTI_OK yaz.',endpoint);$('aiStatus').textContent=`Bağlantı başarılı · ${r.provider_name||provider} · ${r.model||model}\nYanıt: ${(r.content||'').slice(0,500)}`;$('aiKey').value='';}
 catch(err){$('aiStatus').textContent='Bağlantı testi başarısız: '+err.message+'\nİnternet, API anahtarı, model adı veya Ollama servis durumunu kontrol et.';}
 finally{$('aiKey').value='';$('testAIConnection').disabled=false;}
}
async function sendAiText(){const client=accountApi();if(!client?.ai_chat){$('aiStatus').textContent='AI isteği için desteklenen uygulama köprüsü gerekli.';return;}if(window.StagepulseAndroid&&$('aiProvider').value==='ollama'){$('aiStatus').textContent='Ollama yalnızca Windows Ses Merkezi üzerinde yerel çalışır; Android için bulut sağlayıcısı seç.';return;}const provider=$('aiProvider').value,endpoint=$('aiEndpoint').value.trim(),model=provider==='ollama'?'auto':$('aiModel').value.trim(),key=$('aiKey').value,prompt=$('promptOutput').value.trim()||$('promptContext').value.trim();if(!appAuthorized){$('aiStatus').textContent='AI araçları için ödeme onaylı etkin Stagepulse lisansı gerekir.';return;}if(!$('aiConsent').checked){$('aiStatus').textContent='Önce veri gönderim iznini işaretle.';return;}if(!endpoint||!model||!prompt){$('aiStatus').textContent='Endpoint, model ve istem gerekli.';return;}if(provider!=='ollama'&&!/^https:\/\//i.test(endpoint)){$('aiStatus').textContent='Çevrimiçi sağlayıcı HTTPS kullanmalı.';return;}try{$('sendAI').disabled=true;$('aiStatus').textContent='İstem yalnızca seçilen AI sağlayıcısına gönderiliyor…';const r=await client.ai_chat(provider,model,key,prompt,endpoint);$('aiStatus').textContent=`${r.model||model} yanıtı:\n\n${r.content||JSON.stringify(r,null,2)}`;$('aiKey').value='';}catch(err){$('aiStatus').textContent='AI isteği başarısız: '+err.message+'\nAPI anahtarı kaydedilmez; yerel şablonlar çevrimdışı çalışır.';}finally{$('aiKey').value='';$('sendAI').disabled=false;}}

// --- Commercial account, license and teacher progress ---

let measurementFeatureSettings={advanced_rta_enabled:true,microphone_correction_enabled:true};
function applyMeasurementFeatureSettings(settings,persist=true){
 const next={advanced_rta_enabled:settings?.advanced_rta_enabled!==false,microphone_correction_enabled:settings?.microphone_correction_enabled!==false};
 measurementFeatureSettings=next;
 if(persist){try{localStorage.setItem('stagepulse.measurement.feature-settings.v1',JSON.stringify(next));}catch(_){}}
 const advanced=$('measurementAdvancedRtaEnabled'),correction=$('measurementMicCorrectionEnabled');
 if(advanced)advanced.checked=next.advanced_rta_enabled;if(correction)correction.checked=next.microphone_correction_enabled;
 document.querySelectorAll('#rtaBands option[data-advanced="true"]').forEach(option=>{option.hidden=!next.advanced_rta_enabled;option.disabled=!next.advanced_rta_enabled;});
 if(!next.advanced_rta_enabled&&['6','12','24','48'].includes($('rtaBands')?.value||'')){$('rtaBands').value='3';$('rtaBands').dispatchEvent(new Event('change'));}
 const correctionFile=$('rtaMicCorrectionFile'),correctionClear=$('rtaMicCorrectionClear');
 if(correctionFile)correctionFile.disabled=!next.microphone_correction_enabled;if(correctionClear)correctionClear.disabled=!next.microphone_correction_enabled;
 if(typeof updateRtaMicCorrectionStatus==='function')updateRtaMicCorrectionStatus();
}
function initMeasurementAdminPanel(){
 const key='stagepulse.measurement.admin.v1';
 const ids=['measurementMicModel','measurementMicSerial','measurementCalibratorModel','measurementCalibratorSerial','measurementCalibrationDate','measurementReferenceLevel','measurementFieldNotes'];
 const checks=['measurementCheckLoopback','measurementCheckCalibrator','measurementCheckPinkNoise','measurementCheckRepeatability','measurementCheckChannels'];
 const status=$('measurementAdminStatus'),flag=$('measurementAdvancedRtaEnabled'),correctionFlag=$('measurementMicCorrectionEnabled');
 let saved={},cachedFlags=null;try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};cachedFlags=JSON.parse(localStorage.getItem('stagepulse.measurement.feature-settings.v1')||'null');}catch(_){}
 ids.forEach(id=>{const el=$(id);if(el&&saved[id]!==undefined)el.value=String(saved[id]);});
 checks.forEach(id=>{const el=$(id);if(el)el.checked=saved[id]===true;});
 applyMeasurementFeatureSettings(cachedFlags||{advanced_rta_enabled:saved.advancedRtaEnabled!==false,microphone_correction_enabled:saved.microphoneCorrectionEnabled!==false},false);
 flag?.addEventListener('change',()=>applyMeasurementFeatureSettings({...measurementFeatureSettings,advanced_rta_enabled:flag.checked},false));
 correctionFlag?.addEventListener('change',()=>applyMeasurementFeatureSettings({...measurementFeatureSettings,microphone_correction_enabled:correctionFlag.checked},false));
 $('saveMeasurementAdmin')?.addEventListener('click',async()=>{
  if(currentRole!=='owner'){if(status)status.textContent='Bu ayarı yalnızca yönetici kaydedebilir.';return;}
  const record={schema:1,saved_at:new Date().toISOString(),advancedRtaEnabled:flag?.checked!==false,microphoneCorrectionEnabled:correctionFlag?.checked!==false};
  ids.forEach(id=>{const el=$(id);if(el)record[id]=el.value.trim();});checks.forEach(id=>{const el=$(id);record[id]=Boolean(el?.checked);});
  const measurement_settings={advanced_rta_enabled:record.advancedRtaEnabled,microphone_correction_enabled:record.microphoneCorrectionEnabled};
  const button=$('saveMeasurementAdmin');if(button)button.disabled=true;
  try{
   const currentStore=await commerceApi().store_get(),store=currentStore.settings||{};
   const response=await commerceApi().store_update({price:Number(store.price??2500),bank_name:store.bank_name||'',account_holder:store.account_holder||'',iban:store.iban||'',payment_instructions:store.payment_instructions||'',contact_phone:store.contact_phone||'',measurement_settings});
   applyMeasurementFeatureSettings(response?.settings?.measurement_settings||measurement_settings);localStorage.setItem(key,JSON.stringify(record));
   const completed=checks.every(id=>record[id]===true)&&record.measurementMicModel&&record.measurementCalibratorModel&&record.measurementCalibrationDate;
   if(status)status.textContent=(completed?'Saha kontrol listesi kaydedildi. ':'Ölçüm ayarları sunucuya kaydedildi. ')+(completed?'Bu kayıt operatör beyanıdır; cihazın IEC uygunluğunu doğrulamaz.':'Saha doğrulaması için mikrofon/kalibratör bilgilerini ve beş kontrol maddesini tamamla.');
  }catch(error){if(status)status.textContent='Ölçüm ayarları sunucuya kaydedilemedi: '+error.message;}
  finally{if(button)button.disabled=false;}
 });
 $('exportMeasurementAdmin')?.addEventListener('click',()=>{try{const record=JSON.parse(localStorage.getItem(key)||'{}');downloadBlob(new Blob([JSON.stringify({...record,measurementFeatureSettings},null,2)],{type:'application/json'}),'Stagepulse_SPL_RTA_Saha_Dogrulama.json');if(status)status.textContent='Saha doğrulama kaydı JSON olarak dışa aktarıldı.';}catch(error){if(status)status.textContent='Kayıt dışa aktarılamadı: '+error.message;}});
 if(status&&saved.saved_at)status.textContent='Son saha kaydı: '+new Date(saved.saved_at).toLocaleString('tr-TR')+'. Merkezi özellik bayrakları sunucudan yüklenir.';
}

function commerceApi(){return accountApi();}
window.StagepulseEducationApi = window.StagepulseEducationApi || {
 platform: 'android',
 request: async (action, payload = {}) => {
  const bridge = api() || (typeof accountApi === 'function' ? accountApi() : null);
  if (!bridge || typeof bridge.education_request !== 'function') throw new Error('Eğitim sunucusu bağlantısı bulunamadı.');
  return bridge.education_request(action, payload);
 },
 openRemotePdf: async (url) => {
  const bridge = api() || (typeof accountApi === 'function' ? accountApi() : null);
  if (false) return { opened: false, url };
  if (!bridge || typeof bridge.open_remote_pdf !== 'function') throw new Error('Android PDF görüntüleyici köprüsü bulunamadı.');
  return bridge.open_remote_pdf(url);
 }
};
function applyAccountContext(context){
 currentAccountContext=context||null;currentRole=context?.role||'guest';
 const license=context?.licensed||{},trial=context?.trial||{};appAuthorized=currentRole==='owner'||license.active===true||trial.active===true;
 if(licenseGatePending){licenseGatePending=false;setPage(appAuthorized?'home':'account');}
 else if(!appAuthorized&&activeRoute!=='account')setPage('account');
 if($('accountRoleBadge'))$('accountRoleBadge').textContent=currentRole==='owner'?'Sahip / öğretmen':currentRole==='student'?'Lisanslı öğrenci':'Misafir / lisans gerekli';
 if($('progressRoleBadge'))$('progressRoleBadge').textContent=currentRole==='owner'?'Öğretmen / yönetici':currentRole==='student'?'Öğrenci · salt okunur':'Hesap gerekli';
 const admin=currentRole==='owner';$('adminNavItem')?.classList.toggle('hidden',!admin);$('teacherLicensePanel').classList.toggle('hidden',!admin);$('teacherProgressPanel').classList.toggle('hidden',!admin);$('fullPackageAdminPanel')?.classList.toggle('hidden',!admin);$('fullPackagePurchasePanel')?.classList.toggle('hidden',!context?.user?.id);
 $('licenseActivate').disabled=currentRole==='owner';$('licenseActivate').textContent=currentRole==='owner'?'Sahip hesabı lisans gerektirmez':'Bu cihazı etkinleştir';

 if(trial.active){const seconds=Math.max(0,Number(trial.remaining_seconds||0)),days=Math.floor(seconds/86400),hours=Math.ceil((seconds%86400)/3600);$('licenseStatusText').textContent=`7 günlük demo açık · ${days>0?days+' gün ':''}${Math.max(1,hours)} saat kaldı`;appAuthorized=true;}
 else if(license.active){$('licenseStatusText').textContent=`Lisans etkin · FULL PAKET${license.expires_at?' · son tarih '+new Date(license.expires_at).toLocaleDateString('tr-TR'):''}`;appAuthorized=true;}
 else $('licenseStatusText').textContent=currentRole==='owner'?'Stagepulse sahibi hesabı doğrulandı.':'Ödeme onaylı etkin lisans veya süresi dolmamış demo gerekli.';
 $('accountStatus').textContent=`Hesap: ${context?.user?.email||context?.user?.phone||'—'}\nYetki: ${currentRole}\nLisans: ${license.active?'etkin':'etkin değil'}\nWeb: https://stagepulse.com.tr`;
 if((context?.user?.email||context?.user?.phone)&&!$('accountEmail').value)$('accountEmail').value=context.user.email||context.user.phone;if(context?.user?.name&&!$('purchaseCustomerName').value)$('purchaseCustomerName').value=context.user.name;
 refreshProfiles();renderStudentModules();
 if(currentRole==='student')refreshStudentProgress().catch(err=>{$('accountStatus').textContent+='\nİlerleme: '+err.message;});
 if(admin){refreshTeacherStudents().catch(err=>{$('teacherProgressStatus').textContent='Öğrenci listesi alınamadı: '+err.message;});refreshLicenseList();}if(context?.user?.id)refreshFullPackageStore();
 if(appAuthorized&&activeRoute==='account')setStatus('Stagepulse hesabı doğrulandı.');
}
function refreshAccountUi(){
 if(!accountApi()){$('accountStatus').textContent='Android lisans bağlantısı kullanılamıyor. Uygulama lisans doğrulanana kadar kilitli.';return;}
 if(currentAccountContext){applyAccountContext(currentAccountContext);return;}
 accountApi().app_info().then(info=>{
  const cached=info?.cached_license;
  if(cached?.active){
   appAuthorized=true;
   $('licenseStatusText').textContent=cached.trial?'7 günlük demo önbelleği geçerli; demo bitişine kadar çevrimdışı kullanım açık.':'FULL PAKET lisans önbelleği geçerli; çevrimdışı kullanım açık.';
   $('accountStatus').textContent='Çevrimdışı lisans etkin. Öğretmen/yönetici işlemleri için yeniden internet bağlantısı gerekir.';
   if(!currentAccountContext)currentRole='guest';
  }else{
   $('licenseStatusText').textContent='Ödeme onaylı lisans gerekli.';
   $('accountStatus').textContent='Bu uygulamayı kullanmak için Stagepulse hesabına giriş yapıp ödeme onaylı lisansı etkinleştir.';
  }
  if(licenseGatePending){licenseGatePending=false;setPage(appAuthorized?'home':'account');}
 }).catch(()=>{});
}
async function checkForUpdates(silent=false){const bridge=api()||(typeof accountApi==='function'?accountApi():null);if(!bridge||typeof bridge.check_updates!=='function'||updateCheckInProgress)return null;updateCheckInProgress=true;const check=$('checkUpdates'),status=$('updateStatus'),install=$('installUpdate');if(!silent&&check){check.disabled=true;if(status)status.textContent='Stagepulse güncellemeleri denetleniyor…';}try{const result=await bridge.check_updates();if(!result||result.offline||result.ok===false){if(!silent&&status)status.textContent=result?.message||'Güncelleme servisine şu anda ulaşılamıyor.';return null;}latestUpdateManifest=result;const available=result.published===true&&result.available===true;if(install)install.classList.toggle('hidden',!available);if(available){const version=result.version||result.versionName||'Yeni sürüm';const message=`Yeni sürüm mevcut: ${version}.\n${result.message||'Güncelleme indirilmeye hazır.'}${result.notes?'\n\nSürüm notları: '+result.notes:''}`;if(status)status.textContent=message;if(silent)setStatus(`Yeni Stagepulse sürümü mevcut: ${version}. Hesap / güncellemeler bölümünden indirebilirsin.`);}else if(!silent&&status){status.textContent=result.message||(result.published?'Uygulama güncel.':'Henüz yayımlanmış kararlı güncelleme yok.');}return result;}catch(error){if(!silent&&status)status.textContent='Güncelleme denetlenemedi: '+String(error.message||error);return null;}finally{updateCheckInProgress=false;if(!silent&&check)check.disabled=false;}}
async function openWhatsAppSupport(){const url='https://wa.me/905320683012?text='+encodeURIComponent('Merhaba Stagepulse, uygulama desteği almak istiyorum.');try{if(window.StagepulseAndroid&&typeof window.StagepulseAndroid.openWhatsApp==='function'){window.StagepulseAndroid.openWhatsApp();return;}}catch(_){}try{if(window.pywebview&&window.pywebview.api&&typeof window.pywebview.api.open_whatsapp==='function'){window.pywebview.api.open_whatsapp();return;}}catch(_){}window.open(url,'_blank','noopener');}
function adminCenterDate(value){const date=value?new Date(value):null;return date&&!Number.isNaN(date.getTime())?date.toLocaleString('tr-TR'):'—';}
function adminStudentApplicationBridge(){
 if(typeof accountApi==='function')return accountApi();
 if(typeof adminCenterBridge==='function')return adminCenterBridge();
 return typeof api==='function'?api():null;
}
function bindAdminStudentActions(items){
 const host=$('adminStudentRows'),status=$('adminCenterStatus');
 if(!host)return;
 host.querySelectorAll('[data-student-application]').forEach(button=>button.addEventListener('click',async()=>{
  const studentId=button.dataset.studentId||'',nextStatus=button.dataset.studentApplication||'';
  if(!studentId||!['approved','rejected'].includes(nextStatus))return;
  let note='';
  const student=(items||[]).find(item=>item.user_id===studentId);
  if(nextStatus==='rejected'){
   const supplied=prompt('Başvuru notu (isteğe bağlı):');
   if(supplied===null)return;
   note=supplied.trim().slice(0,1000);
   if(!confirm('Bu öğrenci başvurusunu reddetmek istiyor musun?'))return;
  }else if(student&&!student.email){
   const supplied=prompt('Telefon numarasını ve başvuru sahibini nasıl doğruladın? Bu not zorunludur.');
   if(!supplied||!supplied.trim()){
    if(status)status.textContent='Telefonla açılan başvuru için doğrulama notu gerekli.';
    return;
   }
   note=('Telefon doğrulaması: '+supplied.trim()).slice(0,1000);
   if(!confirm('Telefon numarasının başvuru sahibine ait olduğunu doğruladın mı? Başvuruyu onaylıyor musun?'))return;
  }else if(!confirm('Bu öğrenci başvurusunu onaylamak istiyor musun?'))return;
  const bridge=adminStudentApplicationBridge();
  if(!bridge||typeof bridge.student_application_update!=='function'){
   if(status)status.textContent='Başvuru yönetimi için uygulama bağlantısı güncellenmeli.';
   return;
  }
  button.disabled=true;
  if(status)status.textContent='Öğrenci başvurusu güncelleniyor…';
  try{
   await bridge.student_application_update(studentId,nextStatus,note);
   await loadAdminCenter();
  }catch(error){
   if(status)status.textContent='Başvuru güncellenemedi: '+error.message;
   button.disabled=false;
  }
 }));
}
function adminCenterRows(hostId,items,render,empty){const host=$(hostId);if(!host)return;host.innerHTML=items&&items.length?items.map(render).join(''):'<p class="muted">'+safeText(empty||'Kayıt bulunamadı.')+'</p>';}
function renderAdminCenter(data){
 const m=data.metrics||{},set=(id,value)=>{const el=$(id);if(el)el.textContent=String(value??0);};
 set('adminMetricLicenses',m.licenses);set('adminMetricPaidLicenses','Ödenmiş: '+(m.paid_licenses??0));set('adminMetricActiveLicenses',m.active_licenses);set('adminMetricStudents',m.students);set('adminMetricPendingStudents',m.pending_students);set('adminMetricActiveStudents','Aktif: '+(m.active_students??0));set('adminMetricPending',m.pending_purchases);set('adminMetricPurchases','Toplam bildirim: '+(m.purchases??0));set('adminMetricSessions',m.sessions_30d);set('adminMetricSaleLicenses',m.sale_licenses);set('adminMetricTestLicenses',m.test_licenses);set('adminMetricUnclassifiedLicenses',m.unclassified_licenses);set('adminMetricUsers30d',m.users_30d);set('adminMetricDevices30d',m.devices_30d);
 adminCenterRows('adminPurchaseRows',data.purchases||[],x=>'<div class="admin-data-row"><strong>'+safeText(x.customer_name||'İsimsiz müşteri')+'</strong><span>'+safeText(x.status||'—')+' · '+safeText(Number(x.amount||0).toLocaleString('tr-TR'))+' '+safeText(x.currency||'TRY')+'</span><small>'+safeText(x.customer_email||x.customer_phone||'')+' · '+safeText(adminCenterDate(x.created_at))+'</small></div>');
 adminCenterRows('adminLicenseRows',data.licenses||[],x=>'<div class="admin-data-row"><strong>'+safeText(x.customer_name||x.label||'FULL PAKET')+'</strong><span>'+safeText((x.license_kind==='sale'?'Satış':x.license_kind==='test'?'Test':x.license_kind==='unclassified'?'Sınıflandırılmamış':x.payment_status||'—'))+' · '+(x.is_active?'Aktif':'Kapalı')+'</span><small>'+safeText(x.customer_email||x.customer_phone||'')+' · '+safeText(x.expires_at?adminCenterDate(x.expires_at):'Süresiz')+'</small></div>');
 adminCenterRows('adminStudentRows',data.students||[],x=>{
  const status=x.application_status||'legacy';
  const statusLabel={pending:'Başvuru bekliyor',approved:'Onaylandı',rejected:'Reddedildi',legacy:'Eski kayıt'}[status]||'Durum bilinmiyor';
  const identity=x.email||x.phone||'İletişim bilgisi yok';
  const verification=x.email?(x.email_verified_at?'E-posta doğrulandı':'E-posta doğrulaması bekliyor'):(x.phone?(status==='approved'?'Telefon yönetici tarafından doğrulandı':'Telefon doğrulaması bekliyor'):'Kimlik doğrulanmadı');
  const license=x.license_id?'Lisans bağlı':'Lisans bekliyor';
  const canApprove=status==='pending'&&(!x.email||!!x.email_verified_at);
  const actions=status==='pending'?'<div class="row-actions">'+(canApprove?'<button type="button" class="btn btn-gold btn-small" data-student-application="approved" data-student-id="'+safeText(x.user_id)+'">Başvuruyu onayla</button>':'<span class="muted">E-posta doğrulaması bekleniyor</span>')+(!x.license_id?'<button type="button" class="btn btn-secondary btn-small" data-student-application="rejected" data-student-id="'+safeText(x.user_id)+'">Reddet</button>':'')+'</div>':'';
  return '<div class="admin-data-row"><strong>'+safeText(x.display_name||identity)+'</strong><span>'+safeText(statusLabel)+' · '+(x.is_active?'Profil aktif':'Profil pasif')+'</span><small>'+safeText(identity)+' · '+safeText(verification)+' · '+safeText(license)+' · '+safeText(adminCenterDate(x.created_at))+'</small>'+(x.application_note?'<small>Not: '+safeText(x.application_note)+'</small>':'')+actions+'</div>';
 });
 adminCenterRows('adminSessionRows',data.sessions||[],x=>'<div class="admin-data-row"><strong>'+safeText(String(x.user_id||'').slice(0,8))+'</strong><span>'+safeText(x.event_type==='logout'?'Çıkış':'Oturum doğrulandı')+' · '+safeText(x.platform||'—')+'</span><small>'+safeText(adminCenterDate(x.created_at))+'</small></div>');
 adminCenterRows('adminDeviceRows',data.devices||[],x=>'<div class="admin-data-row"><strong>'+safeText(x.device_name||x.platform||'Bilinmeyen cihaz')+'</strong><span>'+safeText(x.user_email||String(x.user_id||'').slice(0,8))+'</span><small>'+safeText(x.device_hash?String(x.device_hash).slice(0,12)+'…':'Cihaz kimliği yok')+' · '+safeText(adminCenterDate(x.last_seen_at||x.created_at))+'</small></div>');
 adminCenterRows('adminAuditRows',data.audit||[],x=>'<div class="admin-data-row"><strong>'+safeText(x.action||'İşlem')+'</strong><span>'+safeText(x.actor_user_id===currentAccountContext?.user?.id?'Sahip hesabı':'Yönetici')+'</span><small>'+safeText(adminCenterDate(x.created_at))+' · '+safeText(x.license_id||x.subject_user_id||'')+'</small></div>');
 bindAdminStudentActions(data.students||[]);
 const status=$('adminCenterStatus');if(status)status.textContent='Son güncelleme: '+adminCenterDate(data.generated_at)+'. Yönetim verileri sunucudan alındı.';
}
async function loadAdminCenter(){
 const status=$('adminCenterStatus');if(currentRole!=='owner'){if(status)status.textContent='Bu alan yalnızca Stagepulse sahibine açıktır.';return;}
 if(!accountApi()){if(status)status.textContent='Yönetim servisine bağlantı bulunamadı.';return;}
 const button=$('adminCenterRefresh');if(button)button.disabled=true;if(status)status.textContent='Yönetim verileri güvenli bağlantıdan alınıyor…';
 try{const data=await accountApi().admin_dashboard();renderAdminCenter(data);}
 catch(error){if(status)status.textContent='Yönetim verileri alınamadı: '+error.message;}
 finally{if(button)button.disabled=false;}
}
function initAdminCenter(){const button=$('adminCenterRefresh');button?.addEventListener('click',loadAdminCenter);}
function initAccount(){
 initMeasurementAdminPanel();
 initFullPackageCommerce();
 if(!accountApi()){
  ['accountLogin','accountSignup','licenseActivate','checkUpdates','installUpdate'].forEach(id=>{const el=$(id);if(el)el.disabled=true;});
  if($('accountStatus'))$('accountStatus').textContent='Android sürümünde hesap, lisans aktivasyonu ve otomatik güncelleme sunucu bağlantısı henüz etkin değil. Yerel eğitim, WAV analizi, RTA, miks atölyesi ve dışa aktarma kullanılabilir. Hesap/lisans işlemi için Windows masaüstü sürümünü kullan.';
  if($('licenseStatusText'))$('licenseStatusText').textContent='Android lisans bağlantısı bekliyor.';
 }
 if(window.StagepulseAndroid && $('updateStatus')){
  $('updateStatus').textContent='Android güncelleme servisi hazır. Yeni sürümü denetleyebilirsin.';
 }
 $('accountLogin').addEventListener('click',async()=>{try{$('accountLogin').disabled=true;$('accountStatus').textContent='Hesap doğrulanıyor…';const result=await accountApi().auth_login($('accountEmail').value,$('accountPassword').value);applyAccountContext(result.context);$('accountPassword').value='';setStatus('Stagepulse hesabına giriş yapıldı.');}catch(err){$('accountStatus').textContent='Giriş başarısız: '+err.message;}finally{$('accountLogin').disabled=false;}});
 $('accountSignup').addEventListener('click',async()=>{try{$('accountSignup').disabled=true;$('accountStatus').textContent='Öğrenci hesabı oluşturuluyor…';const result=await accountApi().auth_signup($('accountEmail').value,$('accountPassword').value,$('accountDisplayName').value);$('accountStatus').textContent=result.message;if(result.session_created){const context=await accountApi().auth_context();applyAccountContext(context);}else $('accountPassword').value='';}catch(err){$('accountStatus').textContent='Hesap oluşturulamadı: '+err.message;}finally{$('accountSignup').disabled=false;}});
 $('licenseActivate').addEventListener('click',async()=>{try{if(!accountApi())throw new Error('Masaüstü köprüsü yok.');$('licenseActivate').disabled=true;$('accountStatus').textContent='Lisans anahtarı sunucuda doğrulanıyor…';const r=await accountApi().license_activate($('licenseKeyInput').value);$('licenseKeyInput').value='';applyAccountContext(r.context);$('accountStatus').textContent='Lisans etkinleştirildi.\n'+JSON.stringify(r.activation.result||{},null,2);}catch(err){$('accountStatus').textContent='Lisans etkinleştirilemedi: '+err.message;}finally{$('licenseActivate').disabled=false;}});
 $('accountLogout').addEventListener('click',async()=>{try{if(accountApi())await accountApi().auth_logout();}catch(_){}currentAccountContext=null;currentRole='guest';appAuthorized=false;remoteProgress={};selectedTeacherStudentId='';latestUpdateManifest=null;$('teacherLicensePanel').classList.add('hidden');$('teacherProgressPanel').classList.add('hidden');$('fullPackageAdminPanel')?.classList.add('hidden');$('fullPackagePurchasePanel')?.classList.add('hidden');$('accountPassword').value='';$('accountStatus').textContent='Oturum kapatıldı. Yerel lisans önbelleği de temizlendi.';setPage('account');renderStudentModules();});

 $('refreshLicenseList')?.addEventListener('click',refreshLicenseList);
 $('checkUpdates').addEventListener('click',()=>checkForUpdates(false));
 $('installUpdate').addEventListener('click',async()=>{if(!latestUpdateManifest)return;try{$('installUpdate').disabled=true;$('updateStatus').textContent='Kurulum paketi indiriliyor ve SHA-256 doğrulanıyor…';const r=await accountApi().install_update(JSON.stringify(latestUpdateManifest));$('updateStatus').textContent=r.message||'Güncelleme başlatıldı.';}catch(err){$('updateStatus').textContent='Güncelleme kurulamadı: '+err.message;}finally{$('installUpdate').disabled=false;}});
 $('openStagepulseSite').addEventListener('click',()=>accountApi()?.open_website('home'));$('openSupportSite').addEventListener('click',()=>openWhatsAppSupport());$('studentPurchaseCta')?.addEventListener('click',()=>{setPage('account');$('accountEmail')?.focus();});$('studentWhatsAppCta')?.addEventListener('click',openWhatsAppSupport);
 // Updates are checked only when the user opens this panel and clicks the button.
}
async function refreshLicenseList(){
 const host=$('licenseList'),status=$('licenseListStatus');if(!host||!status)return;if(currentRole!=='owner'||!accountApi()){host.innerHTML='';status.textContent='Bu liste yalnızca Stagepulse sahibine açıktır.';return;}
 const refresh=$('refreshLicenseList');if(refresh)refresh.disabled=true;status.textContent='Lisans kayıtları sunucudan alınıyor…';
 try{const result=await accountApi().license_list();const items=result.licenses||[];if(!items.length){host.innerHTML='';status.textContent='Henüz lisans oluşturulmadı.';return;}
 host.innerHTML=items.map(x=>{const active=x.is_active===true,paid=x.payment_status==='paid',expiry=x.expires_at?new Date(x.expires_at).toLocaleDateString('tr-TR'):'Süresiz';const count=Number(x.active_activations||0),max=Number(x.max_activations||1),paymentLabel={paid:'Ödendi',unpaid:'Ödeme bekliyor',refunded:'İade edildi'}[x.payment_status||'paid']||'Durum bilinmiyor',methodLabel={cash:'Elden / nakit',bank_transfer:'Havale / EFT',card:'Kart',other:'Diğer',legacy:'Eski kayıt'}[x.payment_method||'legacy']||x.payment_method||'—',customer=x.customer_name||'FULL PAKET',amount=`${Number(x.amount||0).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})} ${safeText(x.currency||'TRY')}`;return `<article class="license-row"><div class="license-row-main"><strong>${safeText(customer)}</strong><span class="license-status ${active&&paid?'is-active':'is-revoked'}">${!active?'Lisans kapalı':paid?'Lisans etkin':'Aktivasyon bekliyor'} · ${paymentLabel}</span><small>FULL PAKET · ${count}/${max} cihaz · ${safeText(expiry)} · ${amount} · ${safeText(methodLabel)}</small><small>${safeText(x.customer_email||x.customer_phone||'')} ${x.payment_reference?'· Referans: '+safeText(x.payment_reference):''} · ${safeText(new Date(x.created_at).toLocaleDateString('tr-TR'))}</small></div><button class="btn btn-secondary btn-small" data-license-devices="${safeText(x.id)}">Cihazları görüntüle</button>${active?`<button class="btn btn-danger btn-small" data-revoke-license="${safeText(x.id)}">Lisansı iptal et</button>`:''}<div class="license-devices hidden" data-license-device-list="${safeText(x.id)}"></div></article>`;}).join('');
 host.querySelectorAll('[data-license-devices]').forEach(btn=>btn.addEventListener('click',async()=>{const id=btn.dataset.licenseDevices,panel=host.querySelector(`[data-license-device-list="${CSS.escape(id)}"]`);if(!id||!panel)return;if(!panel.classList.contains('hidden')){panel.classList.add('hidden');return;}panel.classList.remove('hidden');panel.textContent='Cihaz kayıtları alınıyor…';btn.disabled=true;try{const result=await accountApi().license_activations(id),rows=result.activations||[];panel.innerHTML=rows.length?rows.map(d=>`<div class="license-device-row"><strong>${d.platform==='android'?'Android':d.platform==='windows'?'Windows':'Platform: Eski kayıt'} · ${safeText(d.device_hint)}</strong><small>Durum: ${d.is_active?'Aktif':'Devre dışı'} · Son bağlantı: ${d.last_seen_at?safeText(new Date(d.last_seen_at).toLocaleString('tr-TR')):'Kayıt yok'}</small></div>`).join(''):'Bu lisans için cihaz aktivasyonu bulunamadı.';}catch(err){panel.textContent='Cihaz listesi alınamadı: '+err.message;}finally{btn.disabled=false;}}));
 host.querySelectorAll('[data-revoke-license]').forEach(btn=>btn.addEventListener('click',async()=>{const id=btn.dataset.revokeLicense;if(!id||!confirm('Bu lisansın tüm etkin cihazlarını ve öğrencinin resmî erişimini iptal etmek istiyor musun?'))return;btn.disabled=true;try{await accountApi().license_revoke(id);status.textContent='Lisans iptal edildi ve bağlı öğrenci erişimleri kapatıldı.';await refreshLicenseList();}catch(err){status.textContent='Lisans iptal edilemedi: '+err.message;btn.disabled=false;}}));
 status.textContent=`${items.length} lisans kaydı. Ödeme durumu bu listede izlenir; anahtarlar güvenlik nedeniyle yeniden gösterilmez.`;
 }catch(err){host.innerHTML='';status.textContent='Lisans listesi alınamadı: '+err.message;}finally{if(refresh)refresh.disabled=false;}
}

function commerceApi(){return accountApi();}
async function refreshFullPackageStore(){
 const apiClient=commerceApi();if(!apiClient)return;
 try{const result=await apiClient.store_get(),s=result.settings||{};applyMeasurementFeatureSettings(s.measurement_settings||{advanced_rta_enabled:true,microphone_correction_enabled:true});
  $("fullPackagePrice").textContent=s.sales_enabled?Number(s.price||0).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})+" TL":"Satış geçici olarak kapalı";
  $("fullPackageBankInfo").innerHTML=!s.sales_enabled?"<strong>Ücretli satış geçici olarak kapalıdır.</strong><br>Satıcı, vergi, fatura, toplam bedel ve tüketici belgeleri doğrulanana kadar ödeme bilgileri gösterilmez.":s.iban?`<strong>${safeText(s.bank_name||"Banka")}</strong><br>Hesap sahibi: ${safeText(s.account_holder||"")}<br>IBAN: <strong>${safeText(s.iban)}</strong>${s.payment_instructions?`<br>${safeText(s.payment_instructions)}`:""}${s.contact_phone?`<br>İletişim: ${safeText(s.contact_phone)}`:""}`:"<strong>Havale/EFT hesabı henüz tanımlanmadı.</strong><br>Satın alma bildirimleri hesap bilgileri girilene kadar kapalıdır.";
  $("submitFullPackagePurchase").disabled=!s.sales_enabled||!s.iban||!s.account_holder;
  if(currentRole==="owner"){ $("fullPackageAdminPrice").value=s.price??2500;$("fullPackageBankName").value=s.bank_name||"";$("fullPackageAccountHolder").value=s.account_holder||"";$("fullPackageIban").value=s.iban||"";$("fullPackagePaymentInstructions").value=s.payment_instructions||"";$("fullPackageContactPhone").value=s.contact_phone||""; }
  if(currentRole==="owner")await refreshFullPackagePurchases();
 }catch(err){$("fullPackageBankInfo").textContent="Mağaza bilgileri alınamadı: "+err.message;if(currentRole==="owner")$("fullPackageAdminStatus").textContent=err.message;}
}
async function refreshFullPackagePurchases(){
 const host=$("fullPackagePurchaseList");if(!host||currentRole!=="owner"||!commerceApi())return;
 try{const result=await commerceApi().purchase_list(),items=result.purchases||[];
  host.innerHTML=items.length?items.map(x=>`<article class="license-row"><div class="license-row-main"><strong>${safeText(x.customer_name)} · ${safeText(x.product_name)}</strong><span class="license-status ${x.status==="approved"?"is-active":x.status==="pending"?"":"is-revoked"}">${({pending:"Ödeme kontrolü bekliyor",approved:"Onaylandı",rejected:"Reddedildi"})[x.status]||x.status}</span><small>${Number(x.amount||0).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})} TL · ${safeText(x.customer_email)} · ${safeText(x.customer_phone||"")}</small><small>Referans: ${safeText(x.transfer_reference)} · ${safeText(new Date(x.created_at).toLocaleString("tr-TR"))}</small>${x.customer_note?`<small>Not: ${safeText(x.customer_note)}</small>`:""}${x.admin_note?`<small>Yönetici notu: ${safeText(x.admin_note)}</small>`:""}</div>${x.status==="pending"?`<button class="btn btn-gold btn-small" data-full-approve="${safeText(x.id)}">Banka hareketi doğrulandı</button><button class="btn btn-danger btn-small" data-full-reject="${safeText(x.id)}">Reddet</button>`:""}</article>`).join(""):"<div class=\"report-box\">Henüz satın alma bildirimi yok.</div>";
  host.querySelectorAll("[data-full-approve]").forEach(btn=>btn.addEventListener("click",async()=>{if(!confirm("Banka hesabına tutarın geçtiğini doğruladın mı? Onay lisansı oluşturur."))return;btn.disabled=true;try{const out=await commerceApi().purchase_review(btn.dataset.fullApprove,"approved","Banka hareketi yönetici tarafından doğrulandı.");$("fullPackageIssuedKey").value=out.key||"";$("fullPackageAdminStatus").textContent="Satın alma onaylandı. Lisans anahtarı aşağıda yalnızca bir kez gösteriliyor; müşteriye güvenli kanaldan ilet.";$("accountStatus").textContent="FULL PAKET lisansı oluşturuldu. Anahtar yönetici panelinde gösteriliyor.";$("copyFullPackageIssuedKey").disabled=!out.key;await refreshFullPackagePurchases();await refreshLicenseList();}catch(err){$("fullPackageAdminStatus").textContent="Onay başarısız: "+err.message;btn.disabled=false;}}));
  host.querySelectorAll("[data-full-reject]").forEach(btn=>btn.addEventListener("click",async()=>{const note=prompt("Red nedeni (isteğe bağlı):")||"";btn.disabled=true;try{await commerceApi().purchase_review(btn.dataset.fullReject,"rejected",note);$("fullPackageAdminStatus").textContent="Satın alma bildirimi reddedildi.";await refreshFullPackagePurchases();}catch(err){$("fullPackageAdminStatus").textContent="İşlem başarısız: "+err.message;btn.disabled=false;}}));
 }catch(err){host.innerHTML="";$("fullPackageAdminStatus").textContent="Bildirimler alınamadı: "+err.message;}
}
function initFullPackageCommerce(){
 const paymentMethodField=$("manualLicensePaymentMethod");
 const paymentStatusField=$("manualLicensePaymentStatus");
 const paymentReferenceField=$("manualLicenseReference");
 const paymentReferenceContainer=paymentReferenceField?.closest(".field");
 const syncManualPaymentReference=()=>{
  const isBankTransfer=paymentMethodField?.value==="bank_transfer";
  if(paymentReferenceContainer)paymentReferenceContainer.classList.toggle("hidden",!isBankTransfer);
  if(paymentReferenceField)paymentReferenceField.required=isBankTransfer&&paymentStatusField?.value==="paid";
 };
 paymentMethodField?.addEventListener("change",syncManualPaymentReference);
 paymentStatusField?.addEventListener("change",syncManualPaymentReference);
 syncManualPaymentReference();
 $("submitFullPackagePurchase")?.addEventListener("click",async()=>{try{if(!currentAccountContext?.user?.id)throw new Error("Satın alma bildirimi için önce hesabına giriş yap.");$("submitFullPackagePurchase").disabled=true;$("fullPackagePurchaseStatus").textContent="Ödeme bildirimi gönderiliyor…";const r=await commerceApi().purchase_submit({customer_name:$("purchaseCustomerName").value,customer_phone:$("purchaseCustomerPhone").value,transfer_reference:$("purchaseTransferReference").value,customer_note:$("purchaseCustomerNote").value});$("fullPackagePurchaseStatus").textContent=`${r.purchase.product_name} ödeme bildirimi alındı. Tutar: ${Number(r.purchase.amount).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})} TL. Banka hareketi yönetici tarafından doğrulanınca lisans oluşturulacak.`;}catch(err){$("fullPackagePurchaseStatus").textContent="Bildirim gönderilemedi: "+err.message;}finally{$("submitFullPackagePurchase").disabled=false;}});
 $("saveFullPackageSettings")?.addEventListener("click",async()=>{try{if(currentRole!=="owner")throw new Error("Yalnızca yönetici değiştirebilir.");$("saveFullPackageSettings").disabled=true;const s=await commerceApi().store_update({price:Number($("fullPackageAdminPrice").value),bank_name:$("fullPackageBankName").value,account_holder:$("fullPackageAccountHolder").value,iban:$("fullPackageIban").value,payment_instructions:$("fullPackagePaymentInstructions").value,contact_phone:$("fullPackageContactPhone").value});$("fullPackageAdminStatus").textContent="FULL PAKET mağaza ayarları kaydedildi. Yeni fiyat: "+Number(s.settings.price).toLocaleString("tr-TR")+" TL." ;await refreshFullPackageStore();}catch(err){$("fullPackageAdminStatus").textContent="Ayarlar kaydedilemedi: "+err.message;}finally{$("saveFullPackageSettings").disabled=false;}});
 $("refreshFullPackagePurchases")?.addEventListener("click",refreshFullPackagePurchases);
 $("createFullPackageLicense")?.addEventListener("click",async()=>{
  const button=$("createFullPackageLicense"),status=$("manualLicenseStatus");
  try{
   if(currentRole!=="owner")throw new Error("Yalnızca Stagepulse sahibi lisans üretebilir.");
   const name=$("manualLicenseCustomerName").value.trim(),email=$("manualLicenseCustomerEmail").value.trim().toLowerCase(),phone=$("manualLicenseCustomerPhone").value.trim();
   const method=$("manualLicensePaymentMethod").value,payment=$("manualLicensePaymentStatus").value;
   const amount=Number($("manualLicenseAmount").value),reference=method==="cash"?"":$("manualLicenseReference").value.trim();
   const devices=Number($("manualLicenseDevices").value);
   if(name.length<2)throw new Error("Müşteri adı en az 2 karakter olmalı.");
   if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error("Geçerli bir e-posta adresi gir.");
   if(!Number.isFinite(amount)||amount<0||amount>2500)throw new Error("Tutar 0 ile 2.500 TL arasında olmalı.");
   if(payment==="paid"&&method==="bank_transfer"&&reference.length<3)throw new Error("Ödenmiş havale için dekont veya işlem referansı gerekli.");
   if(payment==="paid"){
    const confirmation=method==="cash"
     ?"Elden nakit tahsilatını gerçekten aldığını doğruluyor musun? Lisans hemen etkinleşecektir."
     :"Havale/EFT tutarının banka hesabına geçtiğini doğruluyor musun? Lisans hemen etkinleşecektir.";
    if(!confirm(confirmation))return;
   }
   button.disabled=true;status.textContent="Lisans anahtarı güvenli biçimde üretiliyor…";
   const result=await commerceApi().license_create("FULL PAKET","student",devices,0,name,email,method,payment,amount,"TRY",reference,"full_master",phone);
   const key=result.key||result.license_key||"";
   if(!key||!result.license?.id)throw new Error("Sunucu lisans anahtarını doğrulanmış kayıtla döndürmedi.");
   $("fullPackageIssuedKey").value=key;$("copyFullPackageIssuedKey").disabled=false;
   status.textContent=payment==="paid"
    ?(method==="cash"?"Elden nakit tahsilatı kaydedildi. FULL PAKET lisansı üretildi; anahtarı müşteriye iletebilirsin.":"Havale/EFT tahsilatı kaydedildi. FULL PAKET lisansı üretildi; anahtarı müşteriye iletebilirsin.")
    :"FULL PAKET lisansı üretildi. Ödeme bekliyor; ödeme durumu onaylanmadan etkinleşmez.";
   $("fullPackageAdminStatus").textContent="Manuel FULL PAKET lisansı oluşturuldu. Anahtar aşağıda gösteriliyor.";
   $("manualLicenseCustomerName").value="";$("manualLicenseCustomerEmail").value="";$("manualLicenseCustomerPhone").value="";$("manualLicenseReference").value="";
   await refreshLicenseList();
  }catch(err){status.textContent="Lisans üretilemedi: "+err.message;}
  finally{button.disabled=false;}
 });

 $("copyFullPackageIssuedKey")?.addEventListener("click",async()=>{const key=$("fullPackageIssuedKey").value;if(!key)return;try{await navigator.clipboard.writeText(key);$("fullPackageAdminStatus").textContent="Lisans anahtarı panoya kopyalandı.";}catch(_){$("fullPackageIssuedKey").select();document.execCommand("copy");}});
}

async function refreshTeacherStudents(){if(currentRole!=='owner'||!accountApi())return;try{const result=await accountApi().teacher_students();teacherStudents=result.students||[];const sel=$('teacherStudentSelect'),old=sel.value;sel.innerHTML='<option value="">Öğrenci seç</option>'+teacherStudents.map(st=>`<option value="${safeText(st.user_id)}">${safeText(st.display_name||st.email||st.user_id)} · ${safeText(st.email||'')}</option>`).join('');if(old&&teacherStudents.some(st=>st.user_id===old))sel.value=old;else selectedTeacherStudentId='';if(sel.value){selectedTeacherStudentId=sel.value;await refreshStudentProgress(selectedTeacherStudentId);}else{remoteProgress={};renderStudentModules();$('teacherProgressStatus').textContent=`Kayıtlı öğrenci: ${teacherStudents.length}. Öğrenciyi seçerek aşama durumunu aç.`;}}catch(err){$('teacherProgressStatus').textContent='Öğrenci listesi okunamadı: '+err.message;}}

// --- Settings ---
function initSettings(){$('checkOffline').addEventListener('click',()=>{$('settingsInfo').textContent=`Tarayıcı bağlantı işareti: ${navigator.onLine?'ağ bağlantısı var':'çevrimdışı'}\nYerel araçlar: hazır\nMikrofon: yalnızca RTA başlatılınca istenir\nÖğrenci deposu: ${apiReady?'bağlı':'önizleme modu'}`;});$('exportAllData').addEventListener('click',()=>downloadBlob(new Blob([JSON.stringify({profiles},null,2)],{type:'application/json'}),'Stagepulse_Tum_Ogrenci_Verileri.json'));}
async function loadAppInfo(){if(!accountApi())return;try{const info=await accountApi().app_info();const platform=info.platform==='android'?'Android':info.runtime==='WebView2'?'Windows masaüstü':'Masaüstü';$('settingsInfo').textContent=[`Sürüm: ${info.version||'Bilinmiyor'}`,`Platform: ${platform}`,`Bağlantı: ${navigator.onLine?'İnternet erişimi var':'Çevrimdışı'}`,'Yerel araçlar: Hazır'].join('\n');if(!currentAccountContext&&info.cached_license?.active){appAuthorized=true;if(activeRoute==='account')refreshAccountUi();}}catch(err){$('settingsInfo').textContent='Uygulama durumu şu anda okunamıyor.';}}

// Keyboard shortcut: Ctrl+K focuses current module (future-proof, no network calls).
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();const route=prompt('Araç adı gir: '+Object.values(routes).join(', '));if(!route)return;const entry=Object.entries(routes).find(([,label])=>label.toLocaleLowerCase('tr').includes(route.toLocaleLowerCase('tr')));if(entry)setPage(entry[0]);}});


// Stagepulse global bilingual audio-engineering terminology.
(function installBilingualTechnicalLabels(){
  const terms = [
    ["Kompresörün","Kompresörün (Compressor)"],["Kompresör","Kompresör (Compressor)"],["Gürültü kapısının","Gürültü kapısının (Noise Gate)"],["Gürültü kapısı","Gürültü kapısı (Noise Gate)"],
    ["Eşik","Eşik (Threshold)"],["Oran","Oran (Ratio)"],["Diz","Diz (Knee)"],
    ["Atak","Atak (Attack)"],["Bırakma","Bırakma (Release)"],
    ["Çıkış kazancı","Çıkış kazancı (Makeup Gain)"],["Kısma aralığı","Kısma aralığı (Range)"],
    ["Bekletme","Bekletme (Hold)"],["Konuşma benzeri sinyal","Konuşma benzeri sinyal (Speech-like Signal)"],
    ["Rastgele dinleme sınavı","Rastgele dinleme sınavı (Randomized Listening Test)"],
    ["Ham sinyal","Ham sinyal (Dry Signal)"],["Kompresörlü","Kompresörlü (Compressed)"],
    ["Ses düzeyini eşitle","Ses düzeyini eşitle (Level Match)"],["Ayarları uygula","Ayarları uygula (Apply Settings)"],
    ["Frekans yanıtı","Frekans yanıtı (Frequency Response)"],["Sinyal akışı","Sinyal akışı (Signal Flow)"],
    ["Kazanç yapısı","Kazanç yapısı (Gain Staging)"],["Giriş seviyesi","Giriş seviyesi (Input Level)"],
    ["Çıkış seviyesi","Çıkış seviyesi (Output Level)"],["Ana çıkış","Ana çıkış (Main Output)"],
    ["Ses basınç seviyesi","Ses basınç seviyesi (Sound Pressure Level)"],
    ["Gerçek zamanlı analiz","Gerçek zamanlı analiz (Real-Time Analysis)"],
    ["Gürültü tabanı","Gürültü tabanı (Noise Floor)"],["Örnekleme hızı","Örnekleme hızı (Sample Rate)"],
    ["Faz","Faz (Phase)"],["Polarite","Polarite (Polarity)"],
    ["Dinamik aralık","Dinamik aralık (Dynamic Range)"],["Sıkıştırma","Sıkıştırma (Compression)"],
    ["Ses yüksekliği","Ses yüksekliği (Loudness)"],["Tepe seviyesi","Tepe seviyesi (Peak Level)"],
    ["Gerçek tepe","Gerçek tepe (True Peak)"],["A/B karşılaştırma","A/B karşılaştırma (A/B Comparison)"],
    ["Referans sinyal","Referans sinyal (Reference Signal)"],["Kulak eğitimi","Kulak eğitimi (Ear Training)"],
    ["Mikrofon","Mikrofon (Microphone)"],["Kablosuz sistem","Kablosuz sistem (Wireless System)"],
    ["Dijital sinyal işleme","Dijital sinyal işleme (Digital Signal Processing)"],
    ["Hoparlör","Hoparlör (Loudspeaker)"],["Gecikme","Gecikme (Delay)"],
    ["Süzgeç","Süzgeç (Filter)"],["Kesim frekansı","Kesim frekansı (Crossover Frequency)"],
    ["Monitör","Monitör (Monitor)"],["Alt frekans hoparlörü","Alt frekans hoparlörü (Subwoofer)"]
  ];
  const escapeRegExp = value => value.replace(/[.*+?^\${}()|[\]\\]/g, "\\$&");
  const patterns = terms.map(([tr,bilingual]) => ({
    regex:new RegExp("(^|[^\\p{L}\\p{N}_])("+escapeRegExp(tr)+")(?![^\\p{L}\\p{N}_])(?!\\s*\\()", "giu"),
    bilingual
  }));
  const excluded = new Set(["SCRIPT","STYLE","NOSCRIPT","TEXTAREA","CODE","PRE"]);
  function translateText(node){
    if(!node || !node.nodeValue || !node.nodeValue.trim()) return;
    let value=node.nodeValue;
    for(const item of patterns) value=value.replace(item.regex,(match,prefix)=>prefix+item.bilingual);
    if(value!==node.nodeValue) node.nodeValue=value;
  }
  function translate(root){
    if(!root) return;
    if(root.nodeType===Node.TEXT_NODE){translateText(root);return;}
    if(root.nodeType!==Node.ELEMENT_NODE || excluded.has(root.tagName) || root.closest?.("[data-no-translate]")) return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateText);
    for(const attr of ["placeholder","title","aria-label"]){
      if(root.hasAttribute?.(attr)){
        let value=root.getAttribute(attr);
        for(const item of patterns) value=value.replace(item.regex,(match,prefix)=>prefix+item.bilingual);
        root.setAttribute(attr,value);
      }
    }
  }
  function start(){
    translate(document.body);
    const observer=new MutationObserver(records=>{
      for(const record of records){
        if(record.type==="characterData") translateText(record.target);
        else record.addedNodes.forEach(translate);
      }
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  if(document.body) start(); else document.addEventListener("DOMContentLoaded",start,{once:true});
})();

// v4.1.8 release marker: global Turkish + English audio-engineering terminology is enabled on every route; student PDFs share the same glossary.
