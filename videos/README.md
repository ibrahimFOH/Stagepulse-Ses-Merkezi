# Stagepulse Akademi Video Dosyalari

Bu klasor, Stagepulse video akademisinin Git LFS ile yonetilen MP4 nesnelerini icerir.

## Gecerli depo duzeni

Video katalogu `windows/ui/video_lessons.json` dosyasidir. Android uygulamasindaki
`android/app/src/main/assets/ui/video_lessons.json` kopyasi bu dosyayla byte duzeyinde
ayni olmalidir.

Her video katalogda `bucket: github-lfs` ve `storage_path: videos/<dosya>.mp4`
alanlariyla tanimlanir. Dosyalar bu klasorun kok dizininde bulunur:

```text
videos/
  STAGEPULSE_Sesin_Temelleri_v3_stok.mp4
  STAGEPULSE_Canli_Ses_Muhendisligi.mp4
  ...
```

## Git LFS kurallari

- MP4 ikili verileri Git LFS ile izlenir; normal Git blob'unda yalnizca LFS pointer bulunur.
- Pointer dosyasinin depoda bulunmasi, LFS nesnesinin indirilebilir oldugunu veya oynaticinin
  HTTP Range/seek isteklerini destekledigini tek basina kanitlamaz.
- Yeni video eklerken once Git LFS nesnesini yukle, sonra iki katalog kopyasini guncelle.
- `status: available` yalnizca LFS nesnesi bagimsiz olarak indirilip medya metaverisi ve
  seek davranisi dogrulandiktan sonra kullanilmalidir.
- Video yolu `videos/<dosya>.mp4` biciminde olmalidir. `courses/<ders-id>/...` eski
  Supabase Storage duzeni bu katalog icin kullanilmaz.

## Kabul kontrolu

1. `git lfs ls-files` ile 20 video nesnesini kontrol et.
2. Temiz bir klonda `git lfs pull` calistir.
3. Her MP4 icin dosya imzasini, codec'i, sureyi ve cozunurlugu dogrula.
4. HTTP sunumunda `Content-Type: video/mp4`, byte-range/206 ve ortadan seek davranisini test et.
5. Windows ve Android oynaticisinda acma, duraklatma, ileri/geri sarma ve ag kesintisi senaryolarini test et.
6. Sonuclari release kabul raporuna kaydet.

LFS pointer'lari gercek video icerigi degildir. Fiziksel indirme ve playback testleri gecmeden
bu belgede tum videolarin calistigi iddia edilmez.
