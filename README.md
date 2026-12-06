# NS İlan

Kamu ve belediye iş ilanlarını tek akışta toplayan, telefonda uygulama gibi çalışan web uygulaması. Sakarya her zaman en başta.

**Adres:** https://sametak2802.github.io/ns-ilan-/

## Neler var

- **Akış:** Türkiye genelindeki kamu ve belediye ilanları. Üstte "Sakarya'da bu hafta" şeridi, il hikâyeleri, il seçimi ve filtreler (KPSS'siz, önlisans, çocuk gelişimi, belediye, işçi…).
- **Ara:** 81 il ve kurum türüne göre gezinme, metin araması.
- **Haberler:** KPSS, ÖSYM, kadro ve kamu personeli gündemi.
- **Yerel:** Sakarya Büyükşehir, Adapazarı, Serdivan ve Erenler belediyelerinin duyuruları.
- **Profil:** kaydedilen ve beğenilen ilanlar, takip edilen iller, tema, bildirim kurulumu, kaynak durumu.

## Nasıl çalışıyor

`.github/workflows/topla.yml` her saat `scraper/topla.py`'yi çalıştırır. Betik kaynakları okur, sonucu `data/ilanlar.json` ve `data/durum.json` dosyalarına yazar ve repoya kaydeder. Uygulama bu dosyaları okur; sunucu yoktur.

| Kaynak | Yöntem |
|---|---|
| Serdivan Belediyesi | Sitenin açık API'si |
| Adapazarı Belediyesi | `/duyurular` sayfası |
| Erenler Belediyesi | `/guncel/duyurular` sayfası |
| Sakarya Büyükşehir, SASKİ | Google Haberler araması |
| Türkiye geneli ilanlar ve haberler | Google Haberler aramaları, her çalışmada 12 il sırayla taranır |

Bir kaynak bozulursa uygulamada **Profil → Kaynak durumu** ekranında kırmızı görünür.

## Bildirimler

Sakarya'da yeni ilan ya da çocuk gelişimi ilanı çıkınca [ntfy](https://ntfy.sh) üzerinden bildirim gider. Konu adı repoda yazmaz, GitHub'da **Settings → Secrets and variables → Actions** altında `NTFY_TOPIC` adlı gizli değişkende durur. Telefona ntfy uygulamasını kurup bu konuya abone olmak yeterli.

## Elle çalıştırma

GitHub'da **Actions → İlanları topla → Run workflow**.

Yerelde:

```bash
pip install -r scraper/requirements.txt
python scraper/topla.py
python -m http.server 8000
```
