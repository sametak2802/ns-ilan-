#!/usr/bin/env python3
"""NS İlan toplayıcı.

GitHub Actions bu dosyayı her saat çalıştırır. Kamu / belediye ilanlarını ve
ilgili haberleri toplar, data/ilanlar.json ve data/durum.json dosyalarına yazar.

Kaynaklar:
  - Google Haberler RSS (Türkiye geneli ilan ve haber aramaları, il il tarama)
  - Serdivan Belediyesi (kendi açık API'si)
  - Adapazarı Belediyesi duyurular sayfası
  - Erenler Belediyesi duyurular sayfası
  - Sakarya Büyükşehir / SASKİ (Google Haberler üzerinden)
"""
from __future__ import annotations

import hashlib
import html
import json
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import quote, quote_plus, urljoin, urlparse

import requests
from bs4 import BeautifulSoup

KOK = Path(__file__).resolve().parent.parent
VERI = KOK / "data" / "ilanlar.json"
DURUM = KOK / "data" / "durum.json"

UA = "NS-Ilan/1.0 (kisisel ilan takip botu; github.com/sametak2802/ns-ilan-)"
OTURUM = requests.Session()
OTURUM.headers.update({"User-Agent": UA, "Accept-Language": "tr-TR,tr;q=0.9"})

SIMDI = datetime.now(timezone.utc)
ILAN_OMRU = timedelta(days=45)
HABER_OMRU = timedelta(days=21)
YEREL_OMRU = timedelta(days=120)
MAKS_KAYIT = 3000
IL_PER_RUN = 12

# ---------------------------------------------------------------- yardımcılar

def kucuk(s: str) -> str:
    return s.replace("I", "ı").replace("İ", "i").lower()


def sade(s: str) -> str:
    tablo = str.maketrans("çğıöşüâîû", "cgiosuaiu")
    return re.sub(r"[^a-z0-9 ]+", " ", kucuk(s).translate(tablo)).strip()


def kimlik(*parcalar: str) -> str:
    return hashlib.sha1("|".join(parcalar).encode()).hexdigest()[:14]


def iso(dt: datetime | None) -> str | None:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ") if dt else None


def iso_oku(s: str | None) -> datetime | None:
    if not s:
        return None
    try:
        return datetime.fromisoformat(s.replace("Z", "+00:00"))
    except ValueError:
        return None


KONTROL = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f\u200b-\u200f\u202a-\u202e\u2066-\u2069]")


def guvenli_url(u: str | None) -> str | None:
    """Sadece http/https bağlantılara izin ver (javascript:, data: vb. engellenir)."""
    if not u:
        return None
    u = u.strip()
    return u if re.match(r"^https?://[^\s\"'<>]+$", u, re.I) else None


def temizle(k: dict) -> dict | None:
    """Kaynaktan gelen her kaydı yazmadan önce temizle."""
    for alan in ("baslik", "ozet", "kaynak"):
        if isinstance(k.get(alan), str):
            k[alan] = KONTROL.sub("", k[alan]).strip()[: 300 if alan != "ozet" else 400]
    k["url"] = guvenli_url(k.get("url"))
    if "foto" in k:
        k["foto"] = guvenli_url(k.get("foto"))
    if not k.get("url") or not k.get("baslik"):
        return None
    if not re.fullmatch(r"[0-9a-f]{14}", k.get("id", "")):
        return None
    return k


def getir(url: str, **kw) -> requests.Response:
    for deneme in range(3):
        try:
            r = OTURUM.get(url, timeout=25, **kw)
            r.raise_for_status()
            return r
        except (requests.ConnectionError, requests.Timeout):
            if deneme == 2:
                raise
            time.sleep(4 * (deneme + 1))
    raise RuntimeError("ulaşılamadı")


# ---------------------------------------------------------------- il tespiti

ILLER = [
    "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya",
    "Ardahan", "Artvin", "Aydın", "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik",
    "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı", "Çorum",
    "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir",
    "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
    "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kilis",
    "Kırıkkale", "Kırklareli", "Kırşehir", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa",
    "Mardin", "Mersin", "Muğla", "Muş", "Nevşehir", "Niğde", "Ordu", "Osmaniye",
    "Rize", "Sakarya", "Samsun", "Şanlıurfa", "Siirt", "Sinop", "Şırnak", "Sivas",
    "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak",
]

# Başlıkta il adı geçmeyip ilçe geçen durumlar için
ILCELER = {
    "Sakarya": ["Adapazarı", "Serdivan", "Erenler", "Arifiye", "Akyazı", "Hendek", "Karasu",
                "Sapanca", "Geyve", "Pamukova", "Ferizli", "Söğütlü", "Kocaali", "Taraklı",
                "Kaynarca", "Karapürçek", "SASKİ", "SAÜ", "SUBÜ", "Sakarya Üniversitesi"],
    "İstanbul": ["Kadıköy", "Üsküdar", "Esenyurt", "Beylikdüzü", "Ataşehir", "Pendik", "Kartal",
                 "Maltepe", "Beşiktaş", "Şişli", "Bakırköy", "Bağcılar", "Bahçelievler",
                 "Başakşehir", "Sarıyer", "Ümraniye", "Tuzla", "Sultanbeyli",
                 "Sancaktepe", "Esenler", "Küçükçekmece", "Büyükçekmece", "Avcılar", "Silivri",
                 "Çatalca", "Beykoz", "Eyüpsultan", "Gaziosmanpaşa", "Zeytinburnu", "İSKİ", "İBB",
                 "İETT", "Arnavutköy", "Sultangazi", "Kağıthane", "Güngören", "Bayrampaşa"],
    "Ankara": ["Çankaya", "Keçiören", "Yenimahalle", "Mamak", "Etimesgut", "Sincan", "Altındağ",
               "Pursaklar", "Gölbaşı", "Polatlı", "ASKİ", "EGO"],
    "İzmir": ["Karşıyaka", "Bornova", "Buca", "Konak", "Çiğli", "Bayraklı", "Karabağlar",
              "Gaziemir", "Torbalı", "Menemen", "Ödemiş", "Çeşme", "İZSU", "ESHOT"],
    "Kocaeli": ["İzmit", "Gebze", "Gölcük", "Darıca", "Körfez", "Kartepe", "Başiskele",
                "Derince", "Çayırova", "Dilovası", "Karamürsel", "Kandıra", "İSU"],
    "Bursa": ["Osmangazi", "Nilüfer", "Yıldırım", "İnegöl", "Gemlik", "Mudanya", "Gürsu",
              "Kestel", "Mustafakemalpaşa", "BUSKİ"],
    "Antalya": ["Muratpaşa", "Kepez", "Konyaaltı", "Alanya", "Manavgat", "Serik", "Kumluca", "Döşemealtı"],
    "Muğla": ["Bodrum", "Fethiye", "Marmaris", "Menteşe", "Milas", "Dalaman", "Ortaca",
              "Datça", "Köyceğiz", "Kavaklıdere", "Yatağan", "Seydikemer"],
    "Aydın": ["Efeler", "Kuşadası", "Didim", "Nazilli", "Söke", "Germencik", "İncirliova"],
    "Uşak": ["Banaz", "Eşme", "Sivaslı", "Ulubey", "Karahallı"],
    "Düzce": ["Akçakoca", "Kaynaşlı", "Gölyaka", "Cumayeri"],
    "Bolu": ["Gerede", "Mudurnu", "Göynük"],
    "Karabük": ["Safranbolu", "Eskipazar"],
    "Erzurum": ["Palandöken", "Yakutiye", "Aziziye", "Oltu"],
    "Malatya": ["Battalgazi", "Yeşilyurt", "MOTAŞ"],
    "Mersin": ["Tarsus", "Mezitli", "Toroslar", "Erdemli", "Silifke"],
    "Hatay": ["Antakya", "İskenderun", "Defne", "Dörtyol", "Reyhanlı"],
    "Gaziantep": ["Şahinbey", "Şehitkamil", "Nizip"],
    "Konya": ["Selçuklu", "Meram", "Karatay", "Akşehir", "Beyşehir"],
    "Kayseri": ["Melikgazi", "Kocasinan", "Talas", "Develi"],
    "Tekirdağ": ["Çorlu", "Çerkezköy", "Süleymanpaşa", "Ergene", "Kapaklı", "Malkara"],
    "Manisa": ["Akhisar", "Turgutlu", "Salihli", "Soma", "Yunusemre", "Şehzadeler"],
    "Denizli": ["Pamukkale", "Merkezefendi", "Çivril"],
    "Balıkesir": ["Bandırma", "Edremit", "Ayvalık", "Altıeylül", "Karesi", "Burhaniye"],
    "Eskişehir": ["Odunpazarı", "Tepebaşı"],
    "Samsun": ["Atakum", "İlkadım", "Canik", "Bafra", "Çarşamba"],
    "Trabzon": ["Ortahisar", "Akçaabat"],
    "Zonguldak": ["Çaycuma", "Devrek"],
    "Yalova": ["Çınarcık", "Altınova", "Çiftlikköy"],
    "Bilecik": ["Bozüyük", "Osmaneli"],
    "Çanakkale": ["Biga", "Gelibolu"],
    "Kahramanmaraş": ["Onikişubat", "Dulkadiroğlu", "Elbistan", "Afşin"],
    "Diyarbakır": ["Bağlar", "Kayapınar"],
    "Şanlıurfa": ["Haliliye", "Eyyübiye", "Karaköprü", "Siverek", "Viranşehir"],
}


def _il_kalibi(ad: str) -> re.Pattern:
    k = re.escape(kucuk(ad))
    # kelime başı + ad + (son | kesme | boşluk | noktalama)
    return re.compile(r"(?<![a-zçğıöşü])" + k + r"(?=$|['’`\s.,:;!?\-)/]|(?:da|de|ta|te|dan|den|tan|ten|nın|nin|nun|nün|ın|in|un|ün|a|e|ya|ye|lı|li|lu|lü)\b)")


IL_KALIP = [(il, _il_kalibi(il)) for il in ILLER]
ILCE_KALIP = [(il, _il_kalibi(ilce)) for il, liste in ILCELER.items() for ilce in liste]


def il_bul(*metinler: str) -> str | None:
    m = kucuk(" ".join(t for t in metinler if t))
    for il, kalip in IL_KALIP:
        if kalip.search(m):
            return il
    for il, kalip in ILCE_KALIP:
        if kalip.search(m):
            return il
    return None


# ---------------------------------------------------------------- sınıflandırma

KAMU = re.compile(
    r"belediye|büyükşehir|bakanlı|müdürlü|başkanlı|üniversite|hastane|kamu|işkur|kpss|"
    r"valilik|valiliği|kaymakamlı|tcdd|ptt|jandarma|emniyet|polis|msb|tsk|askeri|sgk|afad|"
    r"dsi|tüik|diyanet|adalet|adliye|cezaevi|infaz|gardiyan|sözleşmeli|memur|devlet|kurumu|"
    r"saski|iski|aski|izsu|buski|motaş|su ve kanalizasyon|il özel idare|meclis|tbmm|"
    r"ösym|kadro|daimi işçi|sürekli işçi|zabıta|itfaiye|kreş|bakımevi|enstitü|kurul|"
    r"merkez bankası|tübitak|mgm|meteoroloji|orman|karayolları|vakıflar|tapu|nüfus|vergi|"
    r"gelir idaresi|sağlık|eğitim|okul|öğretmen",
    re.I,
)
OZEL_DISLA = re.compile(r"\b(a101|bim|şok market|migros|kariyer\.net|özel sektör|holding|"
                        r"fabrikası|mağaza|market|kargo|getir|trendyol)\b", re.I)
ALIM = re.compile(r"al[ıi]m|alacak|al[ıi]nacak|istihdam|başvuru|aran(ıyor|acak|ıyor)|kadro|"
                  r"ilan[ıi]|atama|yerleştirme|tercih|kura\b|kurası|kontenjan", re.I)
GUCLU_ALIM = re.compile(r"al[ıi]m[ıi]?\b|alımı|alacak|al[ıi]nacak|aran[ıi]yor|başvuru(lar)? (başla|devam|sürüyor)|istihdam edilecek", re.I)
ILGILI = re.compile(r"personel|işçi|memur|kpss|kadro|al[ıi]m|sözleşmeli|atama|ösym|maaş|"
                    r"ikramiye|tayin|ekpss|sınav|mülakat|tercih|kontenjan|istihdam", re.I)
OLUMSUZ = re.compile(r"hayatını kaybetti|öldü|ölüm|cinayet|kaza|intihar|asmıştı|tutuklan|"
                     r"gözaltı|saldırı|darp|yaralan|bıçak|silah|yangın|cenaze|vefat|taciz|rüşvet|acı haber|"
                     r"yaşam mücadele|yaşam savaş|hayatını kaybet|son yolculu|toprağa veril|uğurlandı|başsağlığı", re.I)


def kurum_turu(m: str) -> str:
    k = kucuk(m)
    if re.search(r"belediye|büyükşehir|saski|iski|aski|izsu|buski|motaş|su ve kanalizasyon|zabıta|itfaiye|il özel idare", k):
        return "Belediye"
    if "üniversite" in k or "enstitü" in k:
        return "Üniversite"
    if re.search(r"hastane|sağlık bakanlığ|sağlık müdürlüğ|sağlık personeli|hemşire|ebe\b|tıp merkezi", k):
        return "Sağlık"
    if re.search(r"jandarma|emniyet|polis|msb|tsk|askeri|astsubay|subay|uzman çavuş|uzman erbaş|sahil güvenlik|gardiyan|infaz|cezaevi", k):
        return "Güvenlik"
    if re.search(r"bakanlı|müdürlü|başkanlı|valilik|kaymakam|tcdd|ptt|sgk|afad|dsi|tüik|diyanet|adalet|adliye|kurumu|tübitak|meteoroloji|karayolları|tapu|vergi|gelir idaresi|tbmm|merkez bankası|orman", k):
        return "Kamu Kurumu"
    return "Kamu"


SAGLIK_BAK = re.compile(
    r"sağlık bakanlığ|sağlık müdürlüğ|devlet hastane|şehir hastane|eğitim ve araştırma hastane|"
    r"ağız ve diş sağlığı|toplum sağlığı|halk sağlığı|aile sağlığı|sağlık personeli|sağlık çalışan|"
    r"hemşire|ebe alım|ebe ve|sağlık teknikeri|sağlık memuru|acil tıp teknisyeni|att alım|paramedik|"
    r"hastane(si|lere|ye)? (personel|işçi|temizlik|güvenlik)|112 acil sağlık")


def etiketler(m: str) -> dict:
    k = kucuk(m)
    t: dict = {}
    if re.search(r"kpss\S*\s*(şartı|puanı|zorunluluğu)?\s*(aranmaz|aranmadan|aranmıyor|yok|olmadan|istenmiyor|gerekmiyor)|"
                 r"kpss.?s[iı]z|kpss şartsız|şartsız|sınavsız|zorunluluğu olmadan|mülakatla", k):
        t["kpss"] = "yok"
    elif "kpss" in k:
        t["kpss"] = "var"
    if re.search(r"işçi|işkur|daimi|sürekli işçi|geçici işçi", k):
        t["isci"] = True
    egitim = []
    if re.search(r"ön\s?lisans", k):
        egitim.append("Önlisans")
    if re.search(r"(?<!ön)(?<!ön )lisans", k):
        egitim.append("Lisans")
    if re.search(r"ortaöğretim|lise\b|lise mezun", k):
        egitim.append("Lise")
    if re.search(r"ilkokul|ilköğretim|okur.?yazar", k):
        egitim.append("İlköğretim")
    if egitim:
        t["egitim"] = egitim
    if re.search(r"çocuk gelişim|kreş|gündüz bakım|anaokul|okul öncesi|bakımevi", k):
        t["cocuk"] = True
    if re.search(r"engelli|ekpss", k):
        t["engelli"] = True
    if SAGLIK_BAK.search(k) and (not re.search(r"üniversite|\biü\b|iü-|cerrahpaşa|tıp fakülte", k) or "sağlık bakanlığ" in k):
        t["saglik"] = True
    return t


# ---------------------------------------------------------------- Google Haberler

def gn_url(sorgu: str) -> str:
    return f"https://news.google.com/rss/search?q={quote_plus(sorgu)}&hl=tr&gl=TR&ceid=TR:tr"


def gn_oku(sorgu: str) -> list[dict]:
    for deneme in range(3):
        try:
            r = getir(gn_url(sorgu))
            break
        except requests.HTTPError as e:
            if e.response is not None and e.response.status_code == 429 and deneme < 2:
                time.sleep(20 * (deneme + 1))
                continue
            raise
    kok = ET.fromstring(r.content)
    cikti = []
    for it in kok.findall(".//item"):
        baslik = html.unescape(it.findtext("title") or "").strip()
        kaynak = html.unescape(it.findtext("source") or "").strip()
        if kaynak and baslik.endswith(" - " + kaynak):
            baslik = baslik[: -len(kaynak) - 3].strip()
        try:
            tarih = parsedate_to_datetime(it.findtext("pubDate") or "")
        except (TypeError, ValueError):
            tarih = None
        cikti.append({
            "baslik": baslik,
            "url": (it.findtext("link") or "").strip(),
            "kaynak": kaynak or "Google Haberler",
            "tarih": tarih,
        })
    return cikti


ILAN_SORGULARI = [
    "belediye personel alımı when:10d",
    "belediye işçi alımı when:10d",
    "belediye zabıta itfaiye alımı when:14d",
    "kamu personel alımı ilanı when:10d",
    "sözleşmeli personel alımı when:10d",
    "İŞKUR kamu işçi alımı when:10d",
    "üniversite sözleşmeli personel alımı when:14d",
    "hastane personel alımı kamu when:14d",
    "KPSS şartsız personel alımı when:14d",
    "memur alımı ilanı when:10d",
    "çocuk gelişimci alımı when:30d",
    "kreş personel alımı belediye when:30d",
    "önlisans mezunu personel alımı kamu when:14d",
]
SAKARYA_SORGULARI = [
    ("Sakarya personel alımı when:30d", "ilan"),
    ("Sakarya belediyesi işçi alımı when:30d", "ilan"),
    ("SASKİ personel alımı when:60d", "ilan"),
    ("Sakarya Büyükşehir Belediyesi when:7d", "yerel"),
    ("Adapazarı Belediyesi when:7d", "yerel"),
    ("Serdivan Belediyesi when:7d", "yerel"),
    ("Erenler Belediyesi when:7d", "yerel"),
]
SAGLIK_SORGULARI = [
    ("Sağlık Bakanlığı personel alımı when:14d", "ilan"),
    ("Sağlık Bakanlığı sürekli işçi alımı when:21d", "ilan"),
    ("Sağlık Bakanlığı sözleşmeli personel when:21d", "ilan"),
    ("il sağlık müdürlüğü personel alımı when:21d", "ilan"),
    ("devlet hastanesi personel alımı when:21d", "ilan"),
    ("şehir hastanesi personel alımı when:30d", "ilan"),
    ("Sakarya il sağlık müdürlüğü when:30d", "ilan"),
    ("Sağlık Bakanlığı kura atama when:7d", "haber"),
    ("Sağlık Bakanlığı KPSS tercih when:7d", "haber"),
]
HABER_SORGULARI = [
    "KPSS when:3d",
    "ÖSYM KPSS tercih when:7d",
    "kamu personel alımı when:3d",
    "memur alımı when:3d",
    "kamu işçi kadro when:7d",
    "sözleşmeli personel kadro when:7d",
]


def gn_kayit(h: dict, tur: str, sorgu_il: str | None = None, yerel: str | None = None) -> dict | None:
    baslik = h["baslik"]
    if not baslik:
        return None
    metin = f"{baslik} {h['kaynak']}"
    if OLUMSUZ.search(baslik):
        return None
    if tur in ("ilan", "haber") and not ILGILI.search(baslik):
        return None
    if tur == "haber" and KAMU.search(baslik) and GUCLU_ALIM.search(baslik) and not OZEL_DISLA.search(baslik):
        tur = "ilan"
    if tur == "ilan":
        if OZEL_DISLA.search(baslik) or not KAMU.search(baslik) or not ALIM.search(baslik):
            # İlan değil ama kamu personeliyle ilgili bir haber olabilir
            if KAMU.search(baslik) and not OZEL_DISLA.search(baslik):
                tur = "haber"
            else:
                return None
    il = il_bul(baslik) or sorgu_il
    k = {
        "id": kimlik(sade(baslik)),
        "tur": tur,
        "baslik": baslik,
        "url": h["url"],
        "kaynak": h["kaynak"],
        "il": il,
        "kurum": kurum_turu(metin),
        "tarih": iso(h["tarih"]),
        **etiketler(baslik),
    }
    if yerel:
        k["yerel"] = yerel
        k["kurum"] = "Belediye"
    return k


# ---------------------------------------------------------------- yerel belediyeler

YEREL_ILAN = re.compile(r"personel|işçi|istihdam|alım|eleman|kadro|iş başvuru|staj|kura|işkur|kreş", re.I)


def serdivan() -> list[dict]:
    out = []
    taban = "https://serdivan.bel.tr"
    d = getir(taban + "/api/duyurulars?pagination[pageSize]=40&sort=createdAt:desc").json()
    for x in d.get("data", []):
        baslik = (x.get("baslik") or "").strip()
        if not baslik:
            continue
        out.append({
            "id": kimlik("serdivan-d", str(x.get("id"))),
            "tur": "yerel", "yerel": "Serdivan",
            "baslik": baslik,
            "ozet": x.get("duyuru_turu") or "",
            "url": taban + "/duyurular",
            "kaynak": "Serdivan Belediyesi",
            "il": "Sakarya", "kurum": "Belediye",
            "tarih": x.get("publishedAt") or x.get("createdAt"),
            **etiketler(baslik),
        })
    d = getir(taban + "/api/habers?pagination[pageSize]=20&sort=createdAt:desc&populate=kapak_fotografi").json()
    for x in d.get("data", []):
        baslik = (x.get("baslik") or "").strip()
        if not baslik:
            continue
        foto = None
        kf = x.get("kapak_fotografi") or {}
        if isinstance(kf, dict):
            fmt = kf.get("formats") or {}
            u = (fmt.get("medium") or fmt.get("small") or {}).get("url") or kf.get("url")
            if u:
                foto = u if u.startswith("http") else taban + u
        out.append({
            "id": kimlik("serdivan-h", str(x.get("id"))),
            "tur": "yerel", "yerel": "Serdivan",
            "baslik": baslik,
            "ozet": (x.get("aciklama") or "")[:240],
            "url": f"{taban}/haberler/{quote(str(x.get('slug') or ''), safe='-_')}",
            "kaynak": "Serdivan Belediyesi",
            "il": "Sakarya", "kurum": "Belediye",
            "tarih": x.get("yayin_tarihi") or x.get("publishedAt"),
            "foto": foto,
            **etiketler(baslik),
        })
    return out


def html_liste(url: str, desen: str, ad: str) -> list[dict]:
    r = getir(url)
    soup = BeautifulSoup(r.text, "html.parser")
    out, gorulen = [], set()
    for a in soup.find_all("a", href=True):
        href = a["href"]
        if not re.search(desen, href):
            continue
        tam = urljoin(url, href)
        if urlparse(tam).netloc != urlparse(url).netloc or not tam.startswith("https://"):
            continue  # sadece belediyenin kendi sitesindeki duyurular
        if tam in gorulen:
            continue
        baslik = a.get_text(" ", strip=True)
        baslik = re.sub(r"\s*(İncele\s*→?)\s*$", "", baslik).strip()
        baslik = re.sub(r"^Duyurular\s+", "", baslik)
        if len(baslik) < 6:
            continue
        gorulen.add(tam)
        out.append({
            "id": kimlik(ad, tam),
            "tur": "yerel", "yerel": ad,
            "baslik": baslik,
            "url": tam,
            "kaynak": f"{ad} Belediyesi",
            "il": "Sakarya", "kurum": "Belediye",
            "tarih": None,
            **etiketler(baslik),
        })
    return out


def adapazari() -> list[dict]:
    return html_liste("https://www.adapazari.bel.tr/duyurular", r"/duyuru/[^/]+$", "Adapazarı")


def erenler() -> list[dict]:
    return html_liste("https://www.erenler.bel.tr/guncel/duyurular", r"/guncel/duyurular/[^/]+$", "Erenler")


# ---------------------------------------------------------------- bildirim

def bildir(yeniler: list[dict]) -> None:
    konu = os.environ.get("NTFY_TOPIC", "").strip()
    if not konu or not yeniler or not re.fullmatch(r"[A-Za-z0-9_-]{12,64}", konu):
        return
    onemli = [k for k in yeniler if k["tur"] == "ilan" and (k.get("il") == "Sakarya" or k.get("cocuk"))]
    onemli += [k for k in yeniler if k["tur"] == "yerel" and k.get("personel")]
    for k in onemli[:6]:
        baslik = ("Sakarya · " if k.get("il") == "Sakarya" else "") + ("Yeni ilan" if k["tur"] == "ilan" else "Yerel duyuru")
        try:
            requests.post("https://ntfy.sh/", json={
                "topic": konu, "title": baslik, "message": k["baslik"],
                "click": k["url"], "tags": ["briefcase"],
            }, timeout=15)
        except requests.RequestException:
            pass


# ---------------------------------------------------------------- ana akış

def yukle(p: Path, bos):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return bos


def main() -> int:
    eski = yukle(VERI, {"kayitlar": []})
    durum = yukle(DURUM, {"kaynaklar": {}, "tur": 0})
    kayitlar: dict[str, dict] = {k["id"]: k for k in eski.get("kayitlar", [])}
    eski_idler = set(kayitlar)
    kaynak_durum = durum.get("kaynaklar", {})
    calisma = int(durum.get("tur", 0))
    toplananlar: list[dict] = []

    def calistir(ad: str, fn, ilk_tarihsiz: bool = False):
        ilk = ad not in kaynak_durum or not kaynak_durum[ad].get("ok_sayisi")
        try:
            sonuc = [t for t in (temizle(s) for s in fn() if s) if t]
            for s in sonuc:
                if s.get("tarih") is None and ilk_tarihsiz and ilk:
                    s["eski"] = True  # ilk taramada bulunanlar: tarihi bilinmiyor
                if s["tur"] == "yerel" and YEREL_ILAN.search(s["baslik"]) and not OLUMSUZ.search(s["baslik"]):
                    s["personel"] = True
            toplananlar.extend(sonuc)
            onceki = kaynak_durum.get(ad, {})
            kaynak_durum[ad] = {
                "ok": True, "adet": len(sonuc), "zaman": iso(SIMDI),
                "ok_sayisi": int(onceki.get("ok_sayisi", 0)) + 1,
            }
            print(f"  ✓ {ad}: {len(sonuc)}")
        except Exception as e:  # noqa: BLE001 — bir kaynak bozulursa diğerleri devam etsin
            onceki = kaynak_durum.get(ad, {})
            kaynak_durum[ad] = {**onceki, "ok": False, "hata": str(e)[:160], "zaman": iso(SIMDI)}
            print(f"  ✗ {ad}: {e}", file=sys.stderr)

    print("Yerel belediyeler")
    calistir("Serdivan Belediyesi", serdivan)
    calistir("Adapazarı Belediyesi", adapazari, ilk_tarihsiz=True)
    calistir("Erenler Belediyesi", erenler, ilk_tarihsiz=True)

    print("Google Haberler: ilan")
    for s in ILAN_SORGULARI:
        calistir(f"Haber araması: {s.split(' when')[0]}",
                 lambda s=s: [gn_kayit(h, "ilan") for h in gn_oku(s)])
        time.sleep(2)
    for s, tur in SAKARYA_SORGULARI:
        yerel = None
        if tur == "yerel":
            yerel = s.split(" Belediye")[0].replace("Sakarya Büyükşehir", "Büyükşehir")
        calistir(f"Sakarya: {s.split(' when')[0]}",
                 lambda s=s, tur=tur, yerel=yerel: [gn_kayit(h, tur, "Sakarya", yerel) for h in gn_oku(s)])
        time.sleep(2)

    print("Google Haberler: Sağlık Bakanlığı")
    for s, tur in SAGLIK_SORGULARI:
        sakarya = "Sakarya" if s.startswith("Sakarya") else None
        calistir(f"Sağlık: {s.split(' when')[0]}",
                 lambda s=s, tur=tur, sakarya=sakarya: [gn_kayit(h, tur, sakarya) for h in gn_oku(s)])
        time.sleep(2)

    print("Google Haberler: haber")
    for s in HABER_SORGULARI:
        calistir(f"Gündem: {s.split(' when')[0]}",
                 lambda s=s: [gn_kayit(h, "haber") for h in gn_oku(s)])
        time.sleep(2)

    print("İl il tarama")
    baslangic = (calisma * IL_PER_RUN) % len(ILLER)
    secilen = [ILLER[(baslangic + i) % len(ILLER)] for i in range(IL_PER_RUN)]
    if "Sakarya" not in secilen:
        secilen.append("Sakarya")
    il_hata = 0
    for il in secilen:
        try:
            for h in gn_oku(f'"{il}" personel alımı when:14d'):
                k = gn_kayit(h, "ilan", sorgu_il=None)
                k = temizle(k) if k else None
                if k and k["tur"] == "ilan":
                    k["il"] = k["il"] or il
                    toplananlar.append(k)
        except Exception as e:  # noqa: BLE001
            il_hata += 1
            print(f"  ✗ {il}: {e}", file=sys.stderr)
        time.sleep(2)
    kaynak_durum["İl il tarama"] = {
        "ok": il_hata < len(secilen), "adet": len(secilen) - il_hata,
        "zaman": iso(SIMDI), "not": ", ".join(secilen), "ok_sayisi": 1,
    }

    # Birleştir
    yeniler = []
    for k in toplananlar:
        mevcut = kayitlar.get(k["id"])
        if mevcut:
            # İlk görülme zamanı ve bayraklar korunur, diğer alanlar güncellenir
            for alan in ("ilk", "eski"):
                if alan in mevcut:
                    k[alan] = mevcut[alan]
            if mevcut.get("tur") == "ilan" and k["tur"] != "ilan":
                k["tur"] = "ilan"
            if not k.get("il") and mevcut.get("il"):
                k["il"] = mevcut["il"]
            if mevcut.get("yerel") and not k.get("yerel"):
                k["yerel"] = mevcut["yerel"]
            mevcut.update({x: y for x, y in k.items() if y is not None})
        else:
            k["ilk"] = iso(SIMDI)
            k = {x: y for x, y in k.items() if y is not None}
            kayitlar[k["id"]] = k
            if k["id"] not in eski_idler and not k.get("eski"):
                yeniler.append(k)

    # Eskileri temizle
    def zaman(k):
        return iso_oku(k.get("tarih")) or iso_oku(k.get("ilk")) or SIMDI

    temiz = []
    for k in kayitlar.values():
        omur = {"ilan": ILAN_OMRU, "haber": HABER_OMRU}.get(k["tur"], YEREL_OMRU)
        if SIMDI - zaman(k) <= omur:
            temiz.append(k)
    temiz.sort(key=lambda k: (k.get("eski", False), -zaman(k).timestamp()))
    temiz = temiz[:MAKS_KAYIT]

    VERI.parent.mkdir(parents=True, exist_ok=True)
    VERI.write_text(json.dumps({"guncelleme": iso(SIMDI), "kayitlar": temiz},
                               ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    DURUM.write_text(json.dumps({"guncelleme": iso(SIMDI), "tur": calisma + 1,
                                 "kaynaklar": kaynak_durum}, ensure_ascii=False, indent=1),
                     encoding="utf-8")
    sayac = {}
    for k in temiz:
        sayac[k["tur"]] = sayac.get(k["tur"], 0) + 1
    print(f"Toplam {len(temiz)} kayıt {sayac}; yeni: {len(yeniler)}")
    if eski_idler:  # ilk çalıştırmada yüzlerce bildirim gitmesin
        bildir(yeniler)
    return 0


if __name__ == "__main__":
    sys.exit(main())
