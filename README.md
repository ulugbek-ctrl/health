# HealthCare — Sog'liq Kuzatuv Ilovasi

## Loyiha haqida
Bu to'liq ishlaydigan sog'liqni saqlash web ilovasi. Barcha ma'lumotlar **brauzer LocalStorage**da saqlanadi — serverga jo'natilmaydi.

## Sahifalar

| Fayl | Tavsif |
|------|--------|
| `index.html` | Dashboard — asosiy sahifa, tez kiritish |
| `pages/medicines.html` | Dorilar — simptom bo'yicha qidiruv |
| `pages/health-log.html` | Barcha yozuvlar, CSV eksport |
| `pages/vitals.html` | Grafiklar va tahlil |
| `pages/reminders.html` | Dori eslatmalari |

## Fayllar tuzilmasi

```
healthapp/
├── index.html              ← Dashboard
├── css/
│   └── style.css           ← Barcha dizayn stillar
├── js/
│   ├── storage.js          ← LocalStorage funksiyalari
│   ├── chart-setup.js      ← Chart.js sozlamalari
│   ├── dashboard.js        ← Dashboard logikasi
│   └── medicines-data.js   ← 30+ dori ma'lumotlar bazasi
└── pages/
    ├── medicines.html       ← Dori qidiruv sahifasi
    ├── health-log.html      ← Yozuvlar tarixi
    ├── vitals.html          ← Ko'rsatkichlar grafigi
    └── reminders.html       ← Eslatmalar sahifasi
```

## Ishga tushirish

1. Papkani yuklab oling
2. `index.html` faylini brauzerda oching
3. Tayyor! *(Server kerak emas)*

## Asosiy imkoniyatlar

- ✅ Yurak urishi, qon bosimi, harorat, uyqu kuzatuvi
- ✅ Haftalik grafiklar (Chart.js)
- ✅ Dori qidirish — 30+ dori, simptom bo'yicha
- ✅ Barcha yozuvlar tarixi + CSV eksport
- ✅ Eslatmalar (dori, vrach ko'rigi, sport)
- ✅ Sog'liq balli tizimi (0-100%)
- ✅ Mobil qurilmalarga moslashgan dizayn
- ✅ LocalStorage — ma'lumotlar saqlanadi

## Texnologiyalar

- HTML5, CSS3, Vanilla JavaScript
- Chart.js (CDN orqali)
- Google Fonts (Plus Jakarta Sans, Fraunces)

---
⚠️ Bu ilova tibbiy maslahat emas. Vrach ko'rsatmasisiz dori ichmaslik tavsiya etiladi.
