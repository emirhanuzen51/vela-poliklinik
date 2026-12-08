# Vela Ağız ve Diş Sağlığı Polikliniği

RealWeb vitrinindeki **Diş Kliniği 03 (Lüks Poliklinik)** tasarım taslağı. Ankara Çankaya'da sekiz uzmanlık bölümüyle hizmet veren, kurgusal ve çok hekimli bir poliklinik için hazırlanmıştır.

Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion · Lenis

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # canlı sürüm
```

## Tasarım dili
- **Aydınlık lüks:** kaymaktaşı `#FAF7F2`, taş `#F0E9DE`, petrol mavisi `#12424A`, bronz `#8F6236`
- **Yazı tipleri:** Marcellus (başlıklar), Outfit (metin)
- **Ayrıntılar:** yelken monogramı, bronz ince çizgiler, açılırken kırpma animasyonlu fotoğraflar

## Öne çıkanlar
- **Hekim eşleştirici:** sekiz şikâyetten biri seçilir. Önerilen bölümler, kısa bir bilgi notu ve o konuda çalışan hekimler çalışma günleriyle gösterilir. Tek tıkla randevu adımına bölüm seçili olarak geçilir.
- **Klinik turu:** SVG kat planında sekiz oda vardır (VIP lounge, 3B görüntüleme, cerrahi ünitesi, çocuk odası, dijital laboratuvar ve diğerleri). Odaya dokununca fotoğraf, açıklama ve cihaz listesi açılır.
- **Online randevu:**
  - 4 adım: bölüm, hekim (bölüme göre süzülür), gün ve saat, iletişim.
  - Sonunda bir özet gösterilir ve talep WhatsApp ile gönderilir.
  - Seçilen saat bir taleptir; koordinatör teyit eder.
- **Diğer:** VIP hasta deneyimi akışı, açılışta "ziyaretinizin akışı" kartı, 8 bölüm sayfası (belirtiler, tedaviler, bölüm hekimleri, randevu), SSS, KVKK, özel 404, otomatik OG görseli.

## Yayından önce
- `src/lib/data.ts`: poliklinik adı, hekimler, çalışma günleri, adres ve iletişim bilgileri **kurgusaldır**.
- **Sağlık hizmetlerinde tanıtım kuralları:** fiyat, garanti ve üstünlük ifadeleri kullanılmamalıdır.

Fotoğraflar Unsplash lisanslıdır.
