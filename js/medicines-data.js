// ── medicines-data.js ── Dorilar ma'lumotlar bazasi

const MEDICINES_DB = [
  // Bosh og'riq
  { name: 'Paracetamol (Panadol)', category: 'Og\'riq qoldiruvchi', symptoms: ['bosh og\'riq', 'isitma', 'harorat', 'og\'riq', 'gripp', 'shamollash'], desc: 'Bosh og\'riq va isitmani kamaytiradi. Kattalar uchun 500–1000 mg, 4–6 soatda bir marta.', dose: '500–1000 mg', warn: 'Kuniga 4g dan oshirmaslik. Jigar kasalligida ehtiyotlik.', type: 'Tabletkа' },
  { name: 'Ibuprofen (Nurofen)', category: 'NSAIDs', symptoms: ['bosh og\'riq', 'mushaklarni og\'riq', 'qon bosimi', 'isitma', 'bo\'g\'im og\'riq', 'og\'riq'], desc: 'Yallig\'lanishga qarshi, og\'riq qoldiruvchi va isitma tushiruvchi.', dose: '200–400 mg', warn: 'Oshqozon yarasi bo\'lsa ishlatmang. Ovqat bilan iste\'mol qiling.', type: 'Tabletka' },
  { name: 'Aspirin', category: 'Og\'riq qoldiruvchi', symptoms: ['bosh og\'riq', 'isitma', 'qon bosimi', 'yurak', 'og\'riq'], desc: 'Bosh og\'riq, isitma va yallig\'lanishni kamaytiradi. Qon ivishiga ham ta\'sir qiladi.', dose: '325–650 mg', warn: '16 yoshdan kichiklarga bermaslik. Qon suyultiruvchi sifatida ham ishlatiladi.', type: 'Tabletka' },
  { name: 'Citramon', category: 'Kombinatsion', symptoms: ['bosh og\'riq', 'migren', 'charchoq'], desc: 'Paracetamol + Aspirin + Kofein. Tez ta\'sir qiluvchi bosh og\'riq dori.', dose: '1–2 tabletka', warn: 'Kofein borligini hisobga oling. Uyquga yaqin ichmaslik.', type: 'Tabletka' },
  { name: 'Sumatriptan', category: 'Migrenга qarshi', symptoms: ['migren', 'bosh og\'riq', 'ko\'ngil aynish'], desc: 'Migrenni to\'xtatuvchi maxsus dori. Bosh og\'riq boshlanishi bilanoq ichiladi.', dose: '50–100 mg', warn: 'Yurak kasalliklari bo\'lsa tavsiya etilmaydi. Vrach ko\'rsatmasi bilan.', type: 'Tabletka' },

  // Qon bosimi
  { name: 'Amlodipine (Norvasc)', category: 'Qon bosimi', symptoms: ['qon bosimi', 'yurak', 'gipertoniya', 'bosim'], desc: 'Qon bosimini pasaytiradi, yurak kislosining oldini oladi. Kuniga 1 marta.', dose: '5–10 mg', warn: 'Bir dam\'da to\'xtatmaslik. Vrach nazoratida qo\'llaniladi.', type: 'Tabletka' },
  { name: 'Enalapril', category: 'Qon bosimi (ACE)', symptoms: ['qon bosimi', 'gipertoniya', 'bosim', 'yurak'], desc: 'Qon bosimini pasaytiruvchi, yurakning ortiqcha yukini kamaytiruvchi dori.', dose: '5–20 mg', warn: 'Homiladorlarda QATIY TAQIQLANADI. Quruq yo\'tal yon ta\'sir bo\'lishi mumkin.', type: 'Tabletka' },
  { name: 'Losartan', category: 'Qon bosimi (ARB)', symptoms: ['qon bosimi', 'gipertoniya', 'bosim', 'buyrak'], desc: 'Qon bosimini pasaytiradi, buyrak himoyasini ta\'minlaydi.', dose: '25–100 mg', warn: 'Qaliyni ko\'paytiruvchi dorilar bilan birgalikda ehtiyot bo\'lish.', type: 'Tabletka' },
  { name: 'Bisoprolol', category: 'Beta-bloker', symptoms: ['qon bosimi', 'yurak urishi', 'tez yurak', 'gipertoniya'], desc: 'Yurak urishini sekinlashtiradi, qon bosimini pasaytiradi.', dose: '2.5–10 mg', warn: 'Astma kasallarida ishlatmaslik. Bir dam\'da to\'xtatmaslik.', type: 'Tabletka' },
  { name: 'Nifedipine (Corinfar)', category: 'Qon bosimi', symptoms: ['qon bosimi', 'gipertoniya', 'yurak', 'bosim tez ko\'tarilsa'], desc: 'Tez ta\'sir qiluvchi qon bosimini pasaytiruvchi. Favqulodda holatda ishlatiladi.', dose: '10 mg', warn: 'Faqat vrach ko\'rsatmasi bilan. Tez ta\'sir qiladi, nazorat zarur.', type: 'Tabletka' },

  // Oshqozon
  { name: 'Omeprazol', category: 'Oshqozon', symptoms: ['oshqozon', 'kislota', 'gastrit', 'qo\'yish', 'achish', 'reflyuks'], desc: 'Oshqozon kislotasini kamaytiradi, gastrit va yaraga qarshi.', dose: '20–40 mg', warn: 'Uzoq muddatli qo\'llanishda magniy yetishmovchiligi bo\'lishi mumkin.', type: 'Kapsul' },
  { name: 'Famotidine (Quamatel)', category: 'Oshqozon', symptoms: ['oshqozon', 'kislota', 'gastrit', 'yara', 'qo\'yish'], desc: 'Kislota ishlab chiqarishni kamaytiradi, oshqozon yarasi uchun.', dose: '20–40 mg', warn: 'Buyrak kasalligida dozani kamaytirish zarur.', type: 'Tabletka' },
  { name: 'Mezim Forte (Pancreatin)', category: 'Hazm qilish', symptoms: ['hazm', 'qorin og\'riq', 'ko\'ngil aynish', 'shishish', 'oshqozon'], desc: 'Hazm qilish fermentlarini to\'ldiradi, ovqat hazm qilishni yaxshilaydi.', dose: '1–2 tabletka', warn: 'Ovqat paytida yoki ovqat oldidan ichiladi.', type: 'Tabletka' },
  { name: 'Smecta', category: 'Oshqozon', symptoms: ['diareya', 'ich ketish', 'oshqozon', 'ko\'ngil aynish', 'zaharlanish'], desc: 'Diareya va ich ketishga qarshi. Ichakni himoya qiladi.', dose: '1 paket', warn: 'Boshqa dorilarni Smectadan 2 soat oldin yoki keyin iste\'mol qiling.', type: 'Paket' },

  // Yo'tal va shamollash
  { name: 'Bromhexine', category: 'Yo\'tal', symptoms: ['yo\'tal', 'bronxit', 'balg\'am', 'nafas'], desc: 'Yo\'taldagi balg\'amni suyultiradi va chiqarishni osonlashtiradi.', dose: '8–16 mg', warn: 'Ko\'p suv ichish tavsiya etiladi.', type: 'Tabletka' },
  { name: 'Ambroxol (Lazolvan)', category: 'Yo\'tal', symptoms: ['yo\'tal', 'bronxit', 'balg\'am', 'ARVI', 'shamollash'], desc: 'Balg\'am ko\'chiruvchi, nafas yo\'llarini tozalaydi.', dose: '30 mg', warn: 'Bronxospazm bo\'lganda ehtiyot bo\'lish.', type: 'Tabletka/Sиrop' },
  { name: 'Loratadine (Claritin)', category: 'Allergiya', symptoms: ['allergiya', 'tumov', 'ko\'z yoshlanishi', 'qichishish', 'shamollash', 'aksirish'], desc: 'Allergik reaktsiyalarni bosadi, tumov va qichishishni kamaytiradi.', dose: '10 mg', warn: 'Uyquchanlik kelmaydigan antihistamin.', type: 'Tabletka' },
  { name: 'Xylometazoline (Otrivin)', category: 'Burun', symptoms: ['tumov', 'burun', 'nafas', 'shamollash', 'ARVI'], desc: 'Burun shilliq qavatini qisqartiradi, nafas olishni osonlashtiradi.', dose: '1–2 tomchi', warn: 'Ketma-ket 7 kundan ko\'p ishlatmaslik.', type: 'Tomchi' },

  // Vitamin va mineral
  { name: 'Vitamin C (Askorbin kislota)', category: 'Vitamin', symptoms: ['immunitet', 'shamollash', 'holsizlik', 'gripp', 'kasal'], desc: 'Immunitetni kuchaytiradi, kasallikdan himoya qiladi.', dose: '500–1000 mg', warn: 'Buyrak toshi bo\'lganda katta dozadan saqlaning.', type: 'Tabletka' },
  { name: 'Magne B6', category: 'Mineral', symptoms: ['charchoq', 'stress', 'mushak', 'uyqu', 'asab', 'tutilish'], desc: 'Magniy va B6 vitamini. Asab tizimini mustahkamlaydi, charchoqni kamaytiradi.', dose: '1–2 tabletka', warn: 'Buyrak yetishmovchiligida ehtiyot bo\'lish.', type: 'Tabletka' },
  { name: 'Vitamin D3', category: 'Vitamin', symptoms: ['suyak', 'immunitet', 'kayfiyat', 'charchoq', 'holsizlik'], desc: 'Suyak va tishlarni mustahkamlaydi, immunitetni yaxshilaydi.', dose: '1000–2000 IU', warn: 'Ortiqcha iste\'molda kaltsiy ortishi mumkin.', type: 'Kapsul' },

  // Uyqu va asab
  { name: 'Valerian ekstrakti', category: 'Sedativ', symptoms: ['uyqu', 'uyqusizlik', 'stress', 'asab', 'bezovtalik'], desc: 'Tabiiy sedativ. Uyquni yaxshilaydi, asabni tinchlantiradi.', dose: '1–2 tabletka', warn: 'Uzoq muddatli ishlatishda samaradorlik kamayishi mumkin.', type: 'Tabletka' },
  { name: 'Novo-Passit', category: 'Sedativ', symptoms: ['stress', 'asab', 'bezovtalik', 'uyqu', 'charchoq'], desc: 'O\'simlik asosidagi sedativ. Stress va asabiy zo\'riqishga qarshi.', dose: '1 tabletka', warn: 'Avtomobil boshqarishda ehtiyot bo\'lish.', type: 'Tabletka/Sиrop' },

  // Yurak
  { name: 'Nitroglycerin', category: 'Yurak', symptoms: ['yurak og\'riq', 'steno kardiya', 'ko\'krak og\'riq', 'yurak'], desc: 'Stenokardiya (yurak og\'rig\'i) uchun tez yordam. Til ostiga qo\'yiladi.', dose: '0.5 mg', warn: 'FAVQULODDA DORI. Effekt bo\'lmasa tez yordam chaqiring.', type: 'Tabletka (til osti)' },
  { name: 'Aspirin Cardio', category: 'Yurak', symptoms: ['yurak', 'qon bosimi', 'infarkt oldini olish', 'tromboz'], desc: 'Kichik dozadagi aspirin. Yurak xurujining oldini olish uchun.', dose: '75–100 mg', warn: 'Vrach ko\'rsatmasi bilan uzoq muddatli qo\'llaniladi.', type: 'Tabletka' },

  // Qand
  { name: 'Metformin', category: 'Qandli diabet', symptoms: ['qand', 'diabet', 'shakar', 'glyukoza'], desc: 'Qon qandini pasaytiradi, 2-tur diabet uchun asosiy dori.', dose: '500–1000 mg', warn: 'Vrach nazoratisiz ishlatmaslik. Buyrak kasalligida ehtiyot bo\'lish.', type: 'Tabletka' },
];

// Qidiruv funksiyasi
function searchMedicines(query) {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  
  return MEDICINES_DB.filter(m => {
    return (
      m.name.toLowerCase().includes(q) ||
      m.symptoms.some(s => s.includes(q)) ||
      m.category.toLowerCase().includes(q) ||
      m.desc.toLowerCase().includes(q)
    );
  });
}
