const ALL_TRIM_DATA = {
  // ─── ACURA ────────────────────────────────────────────────────────────────
  "acura|integra": [
    { trim: "Base", msrp: 32000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "A-Spec", msrp: 36000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "A-Spec Technology", msrp: 38000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Type S", msrp: 51000, from: 2024, to: 2026, curve: "premium" },
  ],
  "acura|tlx": [
    { trim: "Base", msrp: 42000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Technology", msrp: 48000, from: 2021, to: 2026, curve: "premium" },
    { trim: "A-Spec", msrp: 52000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Type S", msrp: 58000, from: 2021, to: 2026, curve: "luxury" },
  ],
  "acura|rdx": [
    { trim: "Base", msrp: 42000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Technology", msrp: 46000, from: 2019, to: 2026, curve: "premium" },
    { trim: "A-Spec", msrp: 50000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Advance", msrp: 52000, from: 2019, to: 2026, curve: "premium" },
  ],
  "acura|mdx": [
    { trim: "Base", msrp: 52000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Technology", msrp: 58000, from: 2022, to: 2026, curve: "premium" },
    { trim: "A-Spec", msrp: 62000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Type S", msrp: 72000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "acura|nsx": [
    { trim: "Base", msrp: 169000, from: 2017, to: 2022, curve: "exotic" },
    { trim: "Type S", msrp: 171000, from: 2022, to: 2022, curve: "exotic_appreciating" },
  ],

  // ─── AUDI ──────────────────────────────────────────────────────────────────
  "audi|a3": [
    { trim: "Premium", msrp: 35000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Premium Plus", msrp: 39000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Prestige", msrp: 43000, from: 2022, to: 2026, curve: "premium" },
  ],
  "audi|a4": [
    { trim: "40 TFSI Premium", msrp: 42000, from: 2017, to: 2026, curve: "premium" },
    { trim: "45 TFSI Premium Plus", msrp: 48000, from: 2017, to: 2026, curve: "premium" },
    { trim: "45 TFSI Prestige", msrp: 54000, from: 2017, to: 2026, curve: "premium" },
  ],
  "audi|a5": [
    { trim: "40 TFSI Premium", msrp: 46000, from: 2017, to: 2026, curve: "premium" },
    { trim: "45 TFSI Premium Plus", msrp: 52000, from: 2017, to: 2026, curve: "premium" },
    { trim: "45 TFSI Prestige", msrp: 58000, from: 2017, to: 2026, curve: "premium" },
  ],
  "audi|a6": [
    { trim: "40 TFSI Premium", msrp: 58000, from: 2019, to: 2026, curve: "premium" },
    { trim: "45 TFSI Premium Plus", msrp: 64000, from: 2019, to: 2026, curve: "premium" },
    { trim: "55 TFSI e Prestige", msrp: 72000, from: 2020, to: 2026, curve: "premium" },
  ],
  "audi|a7": [
    { trim: "55 TFSI Premium Plus", msrp: 72000, from: 2019, to: 2026, curve: "premium" },
    { trim: "55 TFSI Prestige", msrp: 78000, from: 2019, to: 2026, curve: "premium" },
    { trim: "60 TFSI e", msrp: 84000, from: 2022, to: 2026, curve: "premium" },
  ],
  "audi|a8": [
    { trim: "55 TFSI", msrp: 92000, from: 2018, to: 2026, curve: "luxury" },
    { trim: "60 TFSI", msrp: 104000, from: 2018, to: 2026, curve: "luxury" },
    { trim: "L 60 TFSI", msrp: 110000, from: 2021, to: 2026, curve: "luxury" },
  ],
  "audi|q3": [
    { trim: "40 TFSI Premium", msrp: 38000, from: 2019, to: 2026, curve: "premium" },
    { trim: "45 TFSI Premium Plus", msrp: 42000, from: 2019, to: 2026, curve: "premium" },
    { trim: "45 TFSI Prestige", msrp: 48000, from: 2019, to: 2026, curve: "premium" },
  ],
  "audi|q4 e-tron": [
    { trim: "Premium", msrp: 48000, from: 2022, to: 2026, curve: "ev_premium" },
    { trim: "Premium Plus", msrp: 54000, from: 2022, to: 2026, curve: "ev_premium" },
    { trim: "Prestige", msrp: 62000, from: 2022, to: 2026, curve: "ev_premium" },
  ],
  "audi|q5": [
    { trim: "45 TFSI Premium", msrp: 48000, from: 2018, to: 2026, curve: "premium" },
    { trim: "45 TFSI Premium Plus", msrp: 54000, from: 2018, to: 2026, curve: "premium" },
    { trim: "SQ5", msrp: 62000, from: 2018, to: 2026, curve: "luxury" },
  ],
  "audi|q7": [
    { trim: "45 TFSI Premium", msrp: 62000, from: 2017, to: 2026, curve: "premium" },
    { trim: "55 TFSI Premium Plus", msrp: 72000, from: 2017, to: 2026, curve: "premium" },
    { trim: "SQ7", msrp: 88000, from: 2020, to: 2026, curve: "luxury" },
  ],
  "audi|q8": [
    { trim: "55 TFSI Premium", msrp: 72000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "55 TFSI Premium Plus", msrp: 80000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "SQ8", msrp: 98000, from: 2020, to: 2026, curve: "luxury" },
  ],
  "audi|e-tron": [
    { trim: "Premium", msrp: 74000, from: 2019, to: 2023, curve: "ev_premium" },
    { trim: "Premium Plus", msrp: 82000, from: 2019, to: 2023, curve: "ev_premium" },
    { trim: "Prestige", msrp: 92000, from: 2019, to: 2023, curve: "ev_premium" },
  ],
  "audi|e-tron gt": [
    { trim: "Premium Plus", msrp: 108000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "Prestige", msrp: 118000, from: 2022, to: 2026, curve: "ev_luxury" },
  ],
  "audi|rs e-tron gt": [
    { trim: "Base", msrp: 148000, from: 2022, to: 2026, curve: "exotic" },
    { trim: "Performance", msrp: 170000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "audi|rs3": [
    { trim: "Base", msrp: 62000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "Carbon Black", msrp: 68000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "audi|rs5": [
    { trim: "Coupe", msrp: 82000, from: 2018, to: 2026, curve: "luxury" },
    { trim: "Sportback", msrp: 84000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "Competition", msrp: 95000, from: 2021, to: 2026, curve: "luxury" },
  ],
  "audi|rs6": [
    { trim: "Avant", msrp: 120000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Avant Performance", msrp: 142000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "audi|rs7": [
    { trim: "Premium Plus", msrp: 122000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Prestige", msrp: 135000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Performance", msrp: 142000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "audi|s3": [
    { trim: "Premium", msrp: 48000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Premium Plus", msrp: 52000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Prestige", msrp: 56000, from: 2021, to: 2026, curve: "premium" },
  ],
  "audi|s4": [
    { trim: "Premium", msrp: 55000, from: 2018, to: 2026, curve: "premium" },
    { trim: "Premium Plus", msrp: 60000, from: 2018, to: 2026, curve: "premium" },
    { trim: "Prestige", msrp: 65000, from: 2018, to: 2026, curve: "premium" },
  ],
  "audi|s5": [
    { trim: "Premium", msrp: 58000, from: 2018, to: 2026, curve: "premium" },
    { trim: "Premium Plus", msrp: 65000, from: 2018, to: 2026, curve: "premium" },
    { trim: "Prestige", msrp: 70000, from: 2018, to: 2026, curve: "premium" },
  ],
  "audi|tt": [
    { trim: "45 TFSI", msrp: 52000, from: 2015, to: 2024, curve: "premium" },
    { trim: "TTS", msrp: 62000, from: 2015, to: 2024, curve: "luxury" },
    { trim: "RS", msrp: 72000, from: 2017, to: 2022, curve: "exotic" },
  ],
  "audi|r8": [
    { trim: "V10 Performance", msrp: 165000, from: 2020, to: 2024, curve: "exotic_appreciating" },
    { trim: "V10 GT", msrp: 218000, from: 2023, to: 2024, curve: "exotic_appreciating" },
  ],

  // ─── BMW ───────────────────────────────────────────────────────────────────
  "bmw|2 series": [
    { trim: "230i Coupe", msrp: 38000, from: 2022, to: 2026, curve: "premium" },
    { trim: "M240i xDrive Coupe", msrp: 50000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "bmw|3 series": [
    { trim: "330i Sedan", msrp: 44500, from: 2019, to: 2026, curve: "premium" },
    { trim: "330i xDrive Sedan", msrp: 46500, from: 2019, to: 2026, curve: "premium" },
    { trim: "330e (PHEV)", msrp: 45600, from: 2021, to: 2026, curve: "ev_premium" },
    { trim: "M340i Sedan", msrp: 57600, from: 2020, to: 2026, curve: "luxury" },
    { trim: "M340i xDrive Sedan", msrp: 59600, from: 2020, to: 2026, curve: "luxury" },
  ],
  "bmw|4 series": [
    { trim: "430i Coupe", msrp: 48000, from: 2021, to: 2026, curve: "premium" },
    { trim: "430i xDrive Gran Coupe", msrp: 52000, from: 2022, to: 2026, curve: "premium" },
    { trim: "M440i xDrive Coupe", msrp: 62000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "M440i xDrive Gran Coupe", msrp: 64000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "bmw|5 series": [
    { trim: "530i", msrp: 57000, from: 2017, to: 2026, curve: "premium" },
    { trim: "530i xDrive", msrp: 59500, from: 2017, to: 2026, curve: "premium" },
    { trim: "540i xDrive", msrp: 65000, from: 2017, to: 2026, curve: "premium" },
    { trim: "M550i xDrive", msrp: 82000, from: 2018, to: 2023, curve: "luxury" },
    { trim: "i5 eDrive40", msrp: 67795, from: 2024, to: 2026, curve: "ev_premium" },
    { trim: "i5 M60 xDrive", msrp: 86800, from: 2024, to: 2026, curve: "ev_luxury" },
  ],
  "bmw|7 series": [
    { trim: "740i", msrp: 98000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "760i xDrive", msrp: 115000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "M760e xDrive", msrp: 110000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "i7 xDrive60", msrp: 108000, from: 2023, to: 2026, curve: "ev_luxury" },
    { trim: "i7 M70 xDrive", msrp: 162000, from: 2024, to: 2026, curve: "ev_luxury" },
  ],
  "bmw|8 series": [
    { trim: "840i Gran Coupe", msrp: 88000, from: 2019, to: 2025, curve: "luxury" },
    { trim: "M850i xDrive Coupe", msrp: 102000, from: 2019, to: 2025, curve: "luxury" },
    { trim: "M850i xDrive Gran Coupe", msrp: 106000, from: 2020, to: 2025, curve: "luxury" },
  ],
  "bmw|x1": [
    { trim: "xDrive28i", msrp: 40000, from: 2023, to: 2026, curve: "premium" },
    { trim: "M35i xDrive", msrp: 50000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "bmw|x2": [
    { trim: "xDrive28i", msrp: 40000, from: 2024, to: 2026, curve: "premium" },
    { trim: "M35i xDrive", msrp: 52000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "bmw|x3": [
    { trim: "xDrive30i", msrp: 48000, from: 2018, to: 2026, curve: "premium" },
    { trim: "M40i", msrp: 62000, from: 2018, to: 2026, curve: "luxury" },
  ],
  "bmw|x4": [
    { trim: "xDrive30i", msrp: 53000, from: 2019, to: 2026, curve: "premium" },
    { trim: "M40i", msrp: 68000, from: 2019, to: 2026, curve: "luxury" },
  ],
  "bmw|x5": [
    { trim: "xDrive40i", msrp: 66000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "xDrive50e (PHEV)", msrp: 72000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "M60i xDrive", msrp: 90000, from: 2023, to: 2026, curve: "luxury" },
  ],
  "bmw|x6": [
    { trim: "xDrive40i", msrp: 72000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "M60i xDrive", msrp: 90000, from: 2023, to: 2026, curve: "luxury" },
  ],
  "bmw|x7": [
    { trim: "xDrive40i", msrp: 82000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "M60i xDrive", msrp: 108000, from: 2023, to: 2026, curve: "luxury" },
  ],
  "bmw|m2": [
    { trim: "Base", msrp: 64000, from: 2023, to: 2026, curve: "luxury" },
  ],
  "bmw|m3": [
    { trim: "Sedan", msrp: 76000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Competition", msrp: 80000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Competition xDrive", msrp: 84000, from: 2022, to: 2026, curve: "exotic" },
    { trim: "CS", msrp: 119000, from: 2024, to: 2025, curve: "exotic_appreciating" },
  ],
  "bmw|m4": [
    { trim: "Coupe", msrp: 78000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Competition Coupe", msrp: 82000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Competition xDrive Coupe", msrp: 86000, from: 2022, to: 2026, curve: "exotic" },
    { trim: "CSL", msrp: 140000, from: 2023, to: 2023, curve: "hyper_exotic" },
  ],
  "bmw|m5": [
    { trim: "Sedan", msrp: 112000, from: 2018, to: 2026, curve: "exotic" },
    { trim: "Competition", msrp: 120000, from: 2019, to: 2023, curve: "exotic" },
    { trim: "CS", msrp: 142000, from: 2022, to: 2023, curve: "exotic_appreciating" },
  ],
  "bmw|m8": [
    { trim: "Coupe", msrp: 135000, from: 2020, to: 2025, curve: "exotic" },
    { trim: "Gran Coupe", msrp: 138000, from: 2020, to: 2025, curve: "exotic" },
    { trim: "Competition Gran Coupe", msrp: 145000, from: 2020, to: 2025, curve: "exotic" },
  ],
  "bmw|ix": [
    { trim: "xDrive50", msrp: 87000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "M60", msrp: 111000, from: 2023, to: 2026, curve: "ev_luxury" },
  ],
  "bmw|i4": [
    { trim: "eDrive35", msrp: 52000, from: 2022, to: 2026, curve: "ev_premium" },
    { trim: "eDrive40", msrp: 58000, from: 2022, to: 2026, curve: "ev_premium" },
    { trim: "M50", msrp: 68000, from: 2022, to: 2026, curve: "ev_luxury" },
  ],
  "bmw|i7": [
    { trim: "xDrive60", msrp: 108000, from: 2023, to: 2026, curve: "ev_luxury" },
    { trim: "M70 xDrive", msrp: 162000, from: 2024, to: 2026, curve: "ev_luxury" },
  ],
  "bmw|z4": [
    { trim: "sDrive30i", msrp: 52000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "M40i", msrp: 66000, from: 2019, to: 2026, curve: "luxury" },
  ],
  "bmw|xm": [
    { trim: "Base", msrp: 159000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "Label Red", msrp: 186000, from: 2024, to: 2026, curve: "exotic" },
  ],

  // ─── BUICK ─────────────────────────────────────────────────────────────────
  "buick|encore": [
    { trim: "Preferred", msrp: 26000, from: 2013, to: 2022, curve: "mainstream" },
    { trim: "Essence", msrp: 30000, from: 2013, to: 2022, curve: "mainstream" },
  ],
  "buick|encore gx": [
    { trim: "Preferred", msrp: 28000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Sport Touring", msrp: 30000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Essence", msrp: 32000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Avenir", msrp: 36000, from: 2022, to: 2026, curve: "mainstream" },
  ],
  "buick|envision": [
    { trim: "Preferred", msrp: 38000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Essence", msrp: 42000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Avenir", msrp: 46000, from: 2021, to: 2026, curve: "mainstream" },
  ],
  "buick|enclave": [
    { trim: "Preferred", msrp: 44000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "Essence", msrp: 50000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "Avenir", msrp: 58000, from: 2018, to: 2026, curve: "premium" },
  ],

  // ─── CADILLAC ──────────────────────────────────────────────────────────────
  "cadillac|ct4": [
    { trim: "Luxury", msrp: 36000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Premium Luxury", msrp: 42000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Sport", msrp: 44000, from: 2020, to: 2026, curve: "premium" },
    { trim: "V", msrp: 48000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "V Blackwing", msrp: 62000, from: 2022, to: 2026, curve: "exotic" },
  ],
  "cadillac|ct5": [
    { trim: "Luxury", msrp: 40000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Premium Luxury", msrp: 48000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Sport", msrp: 50000, from: 2020, to: 2026, curve: "premium" },
    { trim: "V", msrp: 54000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "V Blackwing", msrp: 92000, from: 2022, to: 2026, curve: "exotic" },
  ],
  "cadillac|xt4": [
    { trim: "Luxury", msrp: 38000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Premium Luxury", msrp: 44000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Sport", msrp: 46000, from: 2020, to: 2026, curve: "premium" },
  ],
  "cadillac|xt5": [
    { trim: "Luxury", msrp: 44000, from: 2017, to: 2026, curve: "premium" },
    { trim: "Premium Luxury", msrp: 52000, from: 2017, to: 2026, curve: "premium" },
    { trim: "Sport", msrp: 54000, from: 2020, to: 2026, curve: "premium" },
  ],
  "cadillac|xt6": [
    { trim: "Luxury", msrp: 52000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Premium Luxury", msrp: 58000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Sport", msrp: 62000, from: 2021, to: 2026, curve: "premium" },
  ],
  "cadillac|escalade": [
    { trim: "Luxury", msrp: 82000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Premium Luxury", msrp: 94000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Sport", msrp: 96000, from: 2021, to: 2026, curve: "truck" },
    { trim: "V", msrp: 152000, from: 2023, to: 2026, curve: "exotic" },
  ],
  "cadillac|lyriq": [
    { trim: "Tech", msrp: 58000, from: 2023, to: 2026, curve: "ev_premium" },
    { trim: "Luxury", msrp: 62000, from: 2024, to: 2026, curve: "ev_premium" },
  ],
  "cadillac|celestiq": [
    { trim: "Base", msrp: 340000, from: 2025, to: 2026, curve: "exotic" },
  ],

  // ─── CHEVROLET ────────────────────────────────────────────────────────────
  "chevrolet|malibu": [
    { trim: "LS", msrp: 24000, from: 2016, to: 2024, curve: "mainstream" },
    { trim: "RS", msrp: 27000, from: 2019, to: 2024, curve: "mainstream" },
    { trim: "LT", msrp: 28000, from: 2016, to: 2024, curve: "mainstream" },
    { trim: "Premier", msrp: 32000, from: 2016, to: 2024, curve: "mainstream" },
  ],
  "chevrolet|camaro": [
    { trim: "1LS", msrp: 28000, from: 2016, to: 2024, curve: "mainstream" },
    { trim: "1LT", msrp: 30000, from: 2016, to: 2024, curve: "mainstream" },
    { trim: "2LT", msrp: 35000, from: 2016, to: 2024, curve: "mainstream" },
    { trim: "LT1", msrp: 38000, from: 2019, to: 2024, curve: "truck" },
    { trim: "SS", msrp: 44000, from: 2016, to: 2024, curve: "truck" },
    { trim: "SS 1LE", msrp: 48000, from: 2017, to: 2024, curve: "exotic" },
    { trim: "ZL1", msrp: 65000, from: 2017, to: 2024, curve: "exotic_appreciating" },
    { trim: "ZL1 1LE", msrp: 72000, from: 2018, to: 2024, curve: "exotic_appreciating" },
  ],
  "chevrolet|corvette": [
    { trim: "1LT", msrp: 65000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "2LT", msrp: 73000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "3LT", msrp: 80000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "Z51", msrp: 73000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "Z06", msrp: 112000, from: 2023, to: 2026, curve: "exotic_appreciating" },
    { trim: "Z06 70th Anniversary", msrp: 115000, from: 2023, to: 2023, curve: "exotic_appreciating" },
    { trim: "E-Ray 1LZ", msrp: 104000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "E-Ray 3LZ", msrp: 113000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "ZR1", msrp: 150000, from: 2025, to: 2026, curve: "exotic_appreciating" },
  ],
  "chevrolet|silverado": [
    { trim: "WT", msrp: 36000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Custom", msrp: 40000, from: 2019, to: 2026, curve: "truck" },
    { trim: "LT", msrp: 46000, from: 2019, to: 2026, curve: "truck" },
    { trim: "RST", msrp: 50000, from: 2019, to: 2026, curve: "truck" },
    { trim: "LT Trail Boss", msrp: 54000, from: 2019, to: 2026, curve: "truck" },
    { trim: "LTZ", msrp: 56000, from: 2019, to: 2026, curve: "truck" },
    { trim: "ZR2", msrp: 68000, from: 2022, to: 2026, curve: "truck" },
    { trim: "High Country", msrp: 64000, from: 2019, to: 2026, curve: "truck" },
  ],
  "chevrolet|equinox": [
    { trim: "LS", msrp: 30000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "LT", msrp: 32000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "RS", msrp: 36000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Premier", msrp: 38000, from: 2018, to: 2026, curve: "mainstream" },
  ],
  "chevrolet|tahoe": [
    { trim: "LS", msrp: 56000, from: 2021, to: 2026, curve: "truck" },
    { trim: "LT", msrp: 60000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Z71", msrp: 64000, from: 2021, to: 2026, curve: "truck" },
    { trim: "RST", msrp: 66000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Premier", msrp: 68000, from: 2021, to: 2026, curve: "truck" },
    { trim: "High Country", msrp: 74000, from: 2021, to: 2026, curve: "truck" },
  ],
  "chevrolet|suburban": [
    { trim: "LS", msrp: 60000, from: 2021, to: 2026, curve: "truck" },
    { trim: "LT", msrp: 64000, from: 2021, to: 2026, curve: "truck" },
    { trim: "RST", msrp: 68000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Premier", msrp: 72000, from: 2021, to: 2026, curve: "truck" },
    { trim: "High Country", msrp: 78000, from: 2021, to: 2026, curve: "truck" },
  ],
  "chevrolet|traverse": [
    { trim: "LS", msrp: 36000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "LT", msrp: 40000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "RS", msrp: 44000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Premier", msrp: 48000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "High Country", msrp: 54000, from: 2018, to: 2026, curve: "premium" },
  ],
  "chevrolet|blazer": [
    { trim: "LT", msrp: 38000, from: 2019, to: 2025, curve: "mainstream" },
    { trim: "RS", msrp: 44000, from: 2019, to: 2025, curve: "mainstream" },
    { trim: "Premier", msrp: 48000, from: 2019, to: 2025, curve: "mainstream" },
  ],
  "chevrolet|trailblazer": [
    { trim: "LS", msrp: 24000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "LT", msrp: 27000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "RS", msrp: 30000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Activ", msrp: 29000, from: 2021, to: 2026, curve: "mainstream" },
  ],
  "chevrolet|bolt ev": [
    { trim: "LT", msrp: 27000, from: 2017, to: 2023, curve: "ev_mainstream" },
    { trim: "Premier", msrp: 32000, from: 2017, to: 2023, curve: "ev_mainstream" },
  ],
  "chevrolet|blazer ev": [
    { trim: "LT", msrp: 52000, from: 2024, to: 2026, curve: "ev_premium" },
    { trim: "RS", msrp: 58000, from: 2024, to: 2026, curve: "ev_premium" },
    { trim: "SS", msrp: 66000, from: 2024, to: 2026, curve: "ev_premium" },
  ],
  "chevrolet|equinox ev": [
    { trim: "LT", msrp: 35000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "RS", msrp: 42000, from: 2024, to: 2026, curve: "ev_mainstream" },
  ],
  "chevrolet|colorado": [
    { trim: "WT", msrp: 30000, from: 2023, to: 2026, curve: "truck" },
    { trim: "LT", msrp: 36000, from: 2023, to: 2026, curve: "truck" },
    { trim: "Trail Boss", msrp: 40000, from: 2023, to: 2026, curve: "truck" },
    { trim: "Z71", msrp: 42000, from: 2023, to: 2026, curve: "truck" },
    { trim: "ZR2", msrp: 50000, from: 2023, to: 2026, curve: "truck" },
  ],

  // ─── CHRYSLER ──────────────────────────────────────────────────────────────
  "chrysler|pacifica": [
    { trim: "Touring", msrp: 38000, from: 2017, to: 2026, curve: "mainstream" },
    { trim: "Touring L", msrp: 42000, from: 2017, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 48000, from: 2017, to: 2026, curve: "mainstream" },
    { trim: "Pinnacle", msrp: 56000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Hybrid Touring L", msrp: 52000, from: 2017, to: 2026, curve: "mainstream" },
  ],
  "chrysler|300": [
    { trim: "Touring", msrp: 34000, from: 2015, to: 2023, curve: "mainstream" },
    { trim: "Touring L", msrp: 38000, from: 2015, to: 2023, curve: "mainstream" },
    { trim: "S", msrp: 42000, from: 2015, to: 2023, curve: "mainstream" },
    { trim: "C", msrp: 50000, from: 2015, to: 2023, curve: "mainstream" },
  ],

  // ─── DODGE ─────────────────────────────────────────────────────────────────
  "dodge|charger": [
    { trim: "SXT", msrp: 34000, from: 2015, to: 2023, curve: "mainstream" },
    { trim: "GT", msrp: 37000, from: 2017, to: 2023, curve: "mainstream" },
    { trim: "R/T", msrp: 42000, from: 2015, to: 2023, curve: "truck" },
    { trim: "Scat Pack", msrp: 48000, from: 2015, to: 2023, curve: "truck" },
    { trim: "Scat Pack Widebody", msrp: 54000, from: 2020, to: 2023, curve: "exotic" },
    { trim: "SRT Hellcat", msrp: 72000, from: 2015, to: 2023, curve: "exotic_appreciating" },
    { trim: "SRT Hellcat Widebody", msrp: 78000, from: 2020, to: 2023, curve: "exotic_appreciating" },
    { trim: "SRT Hellcat Redeye", msrp: 82000, from: 2021, to: 2023, curve: "exotic_appreciating" },
    { trim: "SRT Jailbreak", msrp: 86000, from: 2022, to: 2023, curve: "exotic_appreciating" },
    { trim: "Daytona (EV)", msrp: 63000, from: 2024, to: 2026, curve: "ev_premium" },
    { trim: "Daytona Scat Pack (EV)", msrp: 73000, from: 2024, to: 2026, curve: "ev_premium" },
  ],
  "dodge|challenger": [
    { trim: "SXT", msrp: 32000, from: 2015, to: 2023, curve: "mainstream" },
    { trim: "GT", msrp: 35000, from: 2017, to: 2023, curve: "mainstream" },
    { trim: "R/T", msrp: 40000, from: 2015, to: 2023, curve: "truck" },
    { trim: "R/T Scat Pack", msrp: 46000, from: 2015, to: 2023, curve: "truck" },
    { trim: "R/T Scat Pack Widebody", msrp: 52000, from: 2019, to: 2023, curve: "exotic" },
    { trim: "SRT Hellcat", msrp: 65000, from: 2015, to: 2023, curve: "exotic_appreciating" },
    { trim: "SRT Hellcat Widebody", msrp: 72000, from: 2018, to: 2023, curve: "exotic_appreciating" },
    { trim: "SRT Hellcat Redeye", msrp: 78000, from: 2019, to: 2023, curve: "exotic_appreciating" },
    { trim: "SRT Jailbreak", msrp: 84000, from: 2022, to: 2023, curve: "exotic_appreciating" },
    { trim: "SRT Demon", msrp: 86000, from: 2018, to: 2018, curve: "hyper_exotic" },
    { trim: "SRT Demon 170", msrp: 100000, from: 2023, to: 2023, curve: "hyper_exotic" },
  ],
  "dodge|durango": [
    { trim: "SXT", msrp: 40000, from: 2018, to: 2026, curve: "truck" },
    { trim: "GT", msrp: 44000, from: 2018, to: 2026, curve: "truck" },
    { trim: "R/T", msrp: 50000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Citadel", msrp: 54000, from: 2018, to: 2026, curve: "truck" },
    { trim: "SRT 392", msrp: 68000, from: 2018, to: 2026, curve: "exotic" },
    { trim: "SRT Hellcat", msrp: 82000, from: 2021, to: 2023, curve: "exotic_appreciating" },
  ],
  "dodge|hornet": [
    { trim: "GT", msrp: 34000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "R/T", msrp: 40000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "R/T Plus", msrp: 44000, from: 2023, to: 2026, curve: "mainstream" },
  ],

  // ─── FERRARI ───────────────────────────────────────────────────────────────
  "ferrari|roma": [
    { trim: "Coupe", msrp: 222000, from: 2021, to: 2024, curve: "exotic" },
    { trim: "Spider", msrp: 252000, from: 2023, to: 2026, curve: "exotic" },
  ],
  "ferrari|sf90 stradale": [
    { trim: "Base", msrp: 507000, from: 2021, to: 2026, curve: "hyper_exotic" },
    { trim: "Spider", msrp: 558000, from: 2021, to: 2026, curve: "hyper_exotic" },
    { trim: "Assetto Fiorano", msrp: 620000, from: 2021, to: 2026, curve: "hyper_exotic" },
    { trim: "XX Stradale", msrp: 740000, from: 2024, to: 2026, curve: "hyper_exotic" },
    { trim: "XX Spider", msrp: 780000, from: 2024, to: 2026, curve: "hyper_exotic" },
  ],
  "ferrari|f8 tributo": [
    { trim: "Base", msrp: 280000, from: 2020, to: 2023, curve: "exotic_appreciating" },
    { trim: "Spider", msrp: 310000, from: 2020, to: 2023, curve: "exotic_appreciating" },
  ],
  "ferrari|296 gtb": [
    { trim: "Base", msrp: 322000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "Assetto Fiorano", msrp: 380000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "GTS", msrp: 350000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "GTS Assetto Fiorano", msrp: 395000, from: 2023, to: 2026, curve: "exotic" },
  ],
  "ferrari|purosangue": [
    { trim: "Base", msrp: 398000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "ferrari|portofino m": [
    { trim: "Base", msrp: 235000, from: 2021, to: 2024, curve: "exotic" },
  ],
  "ferrari|812 superfast": [
    { trim: "Base", msrp: 340000, from: 2017, to: 2022, curve: "exotic_appreciating" },
    { trim: "GTS", msrp: 365000, from: 2020, to: 2022, curve: "exotic_appreciating" },
    { trim: "Competizione", msrp: 478000, from: 2021, to: 2022, curve: "hyper_exotic" },
    { trim: "Competizione A", msrp: 520000, from: 2022, to: 2022, curve: "hyper_exotic" },
  ],
  "ferrari|laferrari": [
    { trim: "Coupe", msrp: 1416362, from: 2013, to: 2016, curve: "hyper_exotic" },
    { trim: "Aperta", msrp: 2200000, from: 2016, to: 2018, curve: "hyper_exotic" },
  ],
  "ferrari|enzo": [
    { trim: "Base", msrp: 659330, from: 2002, to: 2004, curve: "hyper_exotic" },
  ],
  "ferrari|f50": [
    { trim: "Base", msrp: 475000, from: 1995, to: 1997, curve: "hyper_exotic" },
  ],
  "ferrari|f40": [
    { trim: "Base", msrp: 400000, from: 1987, to: 1992, curve: "hyper_exotic" },
  ],

  // ─── FORD ──────────────────────────────────────────────────────────────────
  "ford|mustang": [
    { trim: "EcoBoost", msrp: 32000, from: 2015, to: 2026, curve: "mainstream" },
    { trim: "EcoBoost Premium", msrp: 38000, from: 2015, to: 2026, curve: "mainstream" },
    { trim: "GT", msrp: 42000, from: 2015, to: 2026, curve: "truck" },
    { trim: "GT Premium", msrp: 48000, from: 2015, to: 2026, curve: "truck" },
    { trim: "Mach 1", msrp: 56000, from: 2021, to: 2024, curve: "exotic" },
    { trim: "Mach 1 Premium", msrp: 60000, from: 2021, to: 2024, curve: "exotic" },
    { trim: "Shelby GT350", msrp: 62000, from: 2016, to: 2020, curve: "exotic_appreciating" },
    { trim: "Shelby GT350R", msrp: 74000, from: 2016, to: 2020, curve: "exotic_appreciating" },
    { trim: "Shelby GT500", msrp: 78000, from: 2020, to: 2022, curve: "exotic_appreciating" },
    { trim: "Dark Horse", msrp: 60000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "Dark Horse Premium", msrp: 64000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "ford|f-150": [
    { trim: "XL", msrp: 36000, from: 2021, to: 2026, curve: "truck" },
    { trim: "STX", msrp: 42000, from: 2021, to: 2026, curve: "truck" },
    { trim: "XLT", msrp: 46000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Lariat", msrp: 56000, from: 2021, to: 2026, curve: "truck" },
    { trim: "King Ranch", msrp: 64000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Platinum", msrp: 68000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Tremor", msrp: 58000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 74000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Raptor", msrp: 78000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Raptor R", msrp: 110000, from: 2023, to: 2026, curve: "exotic_appreciating" },
  ],
  "ford|explorer": [
    { trim: "Base", msrp: 38000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "XLT", msrp: 42000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "ST", msrp: 56000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 52000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Platinum", msrp: 58000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Timberline", msrp: 54000, from: 2022, to: 2026, curve: "truck" },
  ],
  "ford|escape": [
    { trim: "Base", msrp: 30000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Active", msrp: 33000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "ST-Line", msrp: 35000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Platinum", msrp: 40000, from: 2020, to: 2026, curve: "mainstream" },
  ],
  "ford|edge": [
    { trim: "SE", msrp: 38000, from: 2015, to: 2024, curve: "mainstream" },
    { trim: "SEL", msrp: 42000, from: 2015, to: 2024, curve: "mainstream" },
    { trim: "ST", msrp: 48000, from: 2019, to: 2024, curve: "mainstream" },
    { trim: "Titanium", msrp: 46000, from: 2015, to: 2024, curve: "mainstream" },
  ],
  "ford|expedition": [
    { trim: "XLT", msrp: 58000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 68000, from: 2018, to: 2026, curve: "truck" },
    { trim: "King Ranch", msrp: 78000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Platinum", msrp: 82000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Timberline", msrp: 72000, from: 2022, to: 2026, curve: "truck" },
  ],
  "ford|bronco": [
    { trim: "Base", msrp: 36000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Big Bend", msrp: 38000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Outer Banks", msrp: 42000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Badlands", msrp: 44000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Wildtrak", msrp: 48000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Raptor", msrp: 68000, from: 2022, to: 2026, curve: "exotic" },
  ],
  "ford|bronco sport": [
    { trim: "Base", msrp: 30000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Big Bend", msrp: 32000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Outer Banks", msrp: 36000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Badlands", msrp: 38000, from: 2021, to: 2026, curve: "truck" },
  ],
  "ford|maverick": [
    { trim: "XL", msrp: 24000, from: 2022, to: 2026, curve: "truck" },
    { trim: "XLT", msrp: 28000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Lariat", msrp: 34000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Tremor", msrp: 38000, from: 2023, to: 2026, curve: "truck" },
  ],
  "ford|mustang mach-e": [
    { trim: "Select RWD", msrp: 44000, from: 2021, to: 2026, curve: "ev_premium" },
    { trim: "Premium AWD Extended", msrp: 54000, from: 2021, to: 2026, curve: "ev_premium" },
    { trim: "GT", msrp: 60000, from: 2021, to: 2026, curve: "ev_premium" },
    { trim: "Rally", msrp: 64000, from: 2024, to: 2026, curve: "ev_premium" },
  ],
  "ford|f-150 lightning": [
    { trim: "Pro", msrp: 55000, from: 2022, to: 2026, curve: "ev_truck" },
    { trim: "XLT", msrp: 62000, from: 2022, to: 2026, curve: "ev_truck" },
    { trim: "Lariat", msrp: 72000, from: 2022, to: 2026, curve: "ev_truck" },
    { trim: "Platinum", msrp: 86000, from: 2022, to: 2026, curve: "ev_truck" },
  ],

  // ─── GENESIS ───────────────────────────────────────────────────────────────
  "genesis|g70": [
    { trim: "2.0T Standard", msrp: 42000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "2.0T Advanced", msrp: 46000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "3.3T Prestige", msrp: 52000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "genesis|g80": [
    { trim: "2.5T Standard", msrp: 52000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "2.5T Advanced", msrp: 58000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "3.5T Prestige", msrp: 68000, from: 2021, to: 2026, curve: "luxury" },
  ],
  "genesis|g90": [
    { trim: "3.5T Standard", msrp: 92000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "3.5T Prestige", msrp: 102000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "3.5T E-Supercharger", msrp: 108000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "genesis|gv70": [
    { trim: "2.5T Standard", msrp: 44000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "2.5T Advanced", msrp: 50000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "3.5T Sport Prestige", msrp: 58000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "genesis|gv80": [
    { trim: "2.5T Standard", msrp: 56000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "2.5T Advanced", msrp: 62000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "3.5T Prestige", msrp: 76000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "Coupe 3.5T Prestige", msrp: 82000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "genesis|gv60": [
    { trim: "Standard", msrp: 52000, from: 2023, to: 2026, curve: "ev_luxury" },
    { trim: "Advanced", msrp: 58000, from: 2023, to: 2026, curve: "ev_luxury" },
    { trim: "Performance", msrp: 68000, from: 2023, to: 2026, curve: "ev_luxury" },
  ],

  // ─── GMC ───────────────────────────────────────────────────────────────────
  "gmc|sierra": [
    { trim: "Pro", msrp: 40000, from: 2019, to: 2026, curve: "truck" },
    { trim: "SLE", msrp: 46000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Elevation", msrp: 50000, from: 2019, to: 2026, curve: "truck" },
    { trim: "SLT", msrp: 54000, from: 2019, to: 2026, curve: "truck" },
    { trim: "AT4", msrp: 58000, from: 2019, to: 2026, curve: "truck" },
    { trim: "AT4X", msrp: 72000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Denali", msrp: 66000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Denali Ultimate", msrp: 82000, from: 2022, to: 2026, curve: "truck" },
  ],
  "gmc|yukon": [
    { trim: "SLE", msrp: 58000, from: 2021, to: 2026, curve: "truck" },
    { trim: "SLT", msrp: 64000, from: 2021, to: 2026, curve: "truck" },
    { trim: "AT4", msrp: 70000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Denali", msrp: 78000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Denali Ultimate", msrp: 92000, from: 2022, to: 2026, curve: "truck" },
  ],
  "gmc|terrain": [
    { trim: "SLE", msrp: 34000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "SLT", msrp: 38000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "AT4", msrp: 42000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Denali", msrp: 46000, from: 2018, to: 2026, curve: "premium" },
  ],
  "gmc|acadia": [
    { trim: "SLE", msrp: 40000, from: 2017, to: 2026, curve: "mainstream" },
    { trim: "SLT", msrp: 46000, from: 2017, to: 2026, curve: "mainstream" },
    { trim: "AT4", msrp: 50000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Denali", msrp: 54000, from: 2017, to: 2026, curve: "premium" },
  ],
  "gmc|canyon": [
    { trim: "Elevation", msrp: 38000, from: 2023, to: 2026, curve: "truck" },
    { trim: "AT4", msrp: 44000, from: 2023, to: 2026, curve: "truck" },
    { trim: "AT4X", msrp: 56000, from: 2023, to: 2026, curve: "truck" },
    { trim: "Denali", msrp: 50000, from: 2023, to: 2026, curve: "truck" },
  ],
  "gmc|hummer ev": [
    { trim: "EV2X Pickup", msrp: 98000, from: 2024, to: 2026, curve: "ev_truck" },
    { trim: "EV3X Pickup", msrp: 108000, from: 2022, to: 2026, curve: "ev_truck" },
    { trim: "Edition 1 Pickup", msrp: 112000, from: 2022, to: 2023, curve: "exotic" },
    { trim: "EV2X SUV", msrp: 90000, from: 2024, to: 2026, curve: "ev_truck" },
    { trim: "EV3X SUV", msrp: 108000, from: 2024, to: 2026, curve: "ev_truck" },
  ],

  // ─── HONDA ─────────────────────────────────────────────────────────────────
  "honda|civic": [
    { trim: "LX Sedan", msrp: 24000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Sport Sedan", msrp: 26000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "EX Sedan", msrp: 28000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Touring Sedan", msrp: 31000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Sport Hatchback", msrp: 26000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Sport Touring Hatchback", msrp: 32000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Si", msrp: 29500, from: 2022, to: 2026, curve: "truck" },
    { trim: "Type R", msrp: 44000, from: 2023, to: 2026, curve: "exotic" },
  ],
  "honda|accord": [
    { trim: "LX", msrp: 29000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "EX", msrp: 32000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "EX-L", msrp: 34000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Sport", msrp: 33000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Sport-L Hybrid", msrp: 36000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Touring Hybrid", msrp: 40000, from: 2023, to: 2026, curve: "mainstream" },
  ],
  "honda|cr-v": [
    { trim: "EX", msrp: 34000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "EX-L", msrp: 36000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Sport Touring Hybrid", msrp: 40000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Touring", msrp: 42000, from: 2023, to: 2026, curve: "mainstream" },
  ],
  "honda|pilot": [
    { trim: "Sport", msrp: 40000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "EX-L", msrp: 44000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "TrailSport", msrp: 48000, from: 2023, to: 2026, curve: "truck" },
    { trim: "Touring", msrp: 50000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Elite", msrp: 54000, from: 2023, to: 2026, curve: "premium" },
  ],
  "honda|odyssey": [
    { trim: "EX", msrp: 40000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "EX-L", msrp: 44000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "Touring", msrp: 48000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "Elite", msrp: 52000, from: 2018, to: 2026, curve: "mainstream" },
  ],
  "honda|ridgeline": [
    { trim: "Sport", msrp: 40000, from: 2017, to: 2026, curve: "truck" },
    { trim: "RTL", msrp: 44000, from: 2017, to: 2026, curve: "truck" },
    { trim: "RTL-E", msrp: 48000, from: 2017, to: 2026, curve: "truck" },
    { trim: "TrailSport", msrp: 46000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Black Edition", msrp: 50000, from: 2020, to: 2026, curve: "truck" },
  ],
  "honda|passport": [
    { trim: "Sport", msrp: 42000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "EX-L", msrp: 46000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "TrailSport", msrp: 48000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Touring", msrp: 50000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "Elite", msrp: 52000, from: 2019, to: 2026, curve: "premium" },
  ],
  "honda|hr-v": [
    { trim: "LX", msrp: 24000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Sport", msrp: 27000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "EX-L", msrp: 30000, from: 2023, to: 2026, curve: "mainstream" },
  ],
  "honda|prologue": [
    { trim: "EX", msrp: 48000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Touring", msrp: 54000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Elite", msrp: 58000, from: 2024, to: 2026, curve: "ev_premium" },
  ],

  // ─── HYUNDAI ───────────────────────────────────────────────────────────────
  "hyundai|tucson": [
    { trim: "SE", msrp: 30000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 32000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "N Line", msrp: 36000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 40000, from: 2022, to: 2026, curve: "mainstream" },
  ],
  "hyundai|santa fe": [
    { trim: "SE", msrp: 34000, from: 2024, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 38000, from: 2024, to: 2026, curve: "mainstream" },
    { trim: "XRT", msrp: 42000, from: 2024, to: 2026, curve: "mainstream" },
    { trim: "Calligraphy", msrp: 48000, from: 2024, to: 2026, curve: "premium" },
  ],
  "hyundai|palisade": [
    { trim: "SE", msrp: 38000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 42000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 48000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Calligraphy", msrp: 52000, from: 2020, to: 2026, curve: "premium" },
  ],
  "hyundai|ioniq 5": [
    { trim: "SE Standard", msrp: 44000, from: 2022, to: 2026, curve: "ev_mainstream" },
    { trim: "SE Long Range", msrp: 48000, from: 2022, to: 2026, curve: "ev_mainstream" },
    { trim: "SEL", msrp: 50000, from: 2022, to: 2026, curve: "ev_mainstream" },
    { trim: "Limited", msrp: 54000, from: 2022, to: 2026, curve: "ev_mainstream" },
    { trim: "N", msrp: 68000, from: 2024, to: 2026, curve: "ev_premium" },
  ],
  "hyundai|ioniq 6": [
    { trim: "SE Standard", msrp: 42000, from: 2023, to: 2026, curve: "ev_mainstream" },
    { trim: "SE Long Range", msrp: 46000, from: 2023, to: 2026, curve: "ev_mainstream" },
    { trim: "Limited", msrp: 52000, from: 2023, to: 2026, curve: "ev_mainstream" },
  ],
  "hyundai|elantra": [
    { trim: "SE", msrp: 22000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 24000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "N Line", msrp: 27000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 28000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "N", msrp: 34000, from: 2022, to: 2026, curve: "truck" },
  ],
  "hyundai|sonata": [
    { trim: "SE", msrp: 28000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 30000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "N Line", msrp: 34000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 36000, from: 2020, to: 2026, curve: "mainstream" },
  ],
  "hyundai|kona": [
    { trim: "SE", msrp: 26000, from: 2024, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 28000, from: 2024, to: 2026, curve: "mainstream" },
    { trim: "N Line", msrp: 30000, from: 2024, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 34000, from: 2024, to: 2026, curve: "mainstream" },
  ],
  "hyundai|venue": [
    { trim: "SE", msrp: 20000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 22000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 24000, from: 2020, to: 2026, curve: "mainstream" },
  ],

  // ─── INFINITI ──────────────────────────────────────────────────────────────
  "infiniti|q50": [
    { trim: "Pure", msrp: 44000, from: 2014, to: 2026, curve: "premium" },
    { trim: "Luxe", msrp: 48000, from: 2014, to: 2026, curve: "premium" },
    { trim: "Sensory", msrp: 52000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Red Sport 400", msrp: 58000, from: 2016, to: 2026, curve: "luxury" },
  ],
  "infiniti|q60": [
    { trim: "Pure", msrp: 46000, from: 2017, to: 2024, curve: "premium" },
    { trim: "Luxe", msrp: 50000, from: 2017, to: 2024, curve: "premium" },
    { trim: "Red Sport 400", msrp: 60000, from: 2017, to: 2024, curve: "luxury" },
  ],
  "infiniti|qx50": [
    { trim: "Pure", msrp: 42000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Luxe", msrp: 46000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Sensory", msrp: 52000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Autograph", msrp: 56000, from: 2022, to: 2026, curve: "premium" },
  ],
  "infiniti|qx55": [
    { trim: "Luxe", msrp: 48000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Essential", msrp: 52000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Sensory", msrp: 58000, from: 2022, to: 2026, curve: "premium" },
  ],
  "infiniti|qx60": [
    { trim: "Pure", msrp: 50000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Luxe", msrp: 54000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Sensory", msrp: 60000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Autograph", msrp: 62000, from: 2022, to: 2026, curve: "premium" },
  ],
  "infiniti|qx80": [
    { trim: "Luxe", msrp: 74000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "Sensory", msrp: 82000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "Autograph", msrp: 96000, from: 2024, to: 2026, curve: "luxury" },
  ],

  // ─── JEEP ──────────────────────────────────────────────────────────────────
  "jeep|wrangler": [
    { trim: "Sport", msrp: 32000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Sport S", msrp: 36000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Willys", msrp: 36000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Sahara", msrp: 42000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Rubicon", msrp: 46000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Rubicon 392", msrp: 82000, from: 2022, to: 2024, curve: "exotic_appreciating" },
    { trim: "4xe", msrp: 58000, from: 2021, to: 2026, curve: "truck" },
  ],
  "jeep|grand cherokee": [
    { trim: "Laredo", msrp: 40000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 48000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Overland", msrp: 56000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Trailhawk", msrp: 58000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Summit", msrp: 62000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "Summit Reserve", msrp: 68000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "4xe", msrp: 64000, from: 2022, to: 2026, curve: "truck" },
  ],
  "jeep|grand cherokee l": [
    { trim: "Laredo", msrp: 42000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 50000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Overland", msrp: 58000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Summit", msrp: 66000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "Summit Reserve", msrp: 74000, from: 2021, to: 2026, curve: "luxury" },
  ],
  "jeep|cherokee": [
    { trim: "Latitude", msrp: 34000, from: 2019, to: 2023, curve: "mainstream" },
    { trim: "Latitude Lux", msrp: 38000, from: 2019, to: 2023, curve: "mainstream" },
    { trim: "Limited", msrp: 40000, from: 2019, to: 2023, curve: "mainstream" },
    { trim: "Trailhawk", msrp: 42000, from: 2019, to: 2023, curve: "truck" },
  ],
  "jeep|compass": [
    { trim: "Sport", msrp: 30000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Latitude", msrp: 34000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 38000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Trailhawk", msrp: 40000, from: 2022, to: 2026, curve: "truck" },
  ],
  "jeep|gladiator": [
    { trim: "Sport", msrp: 40000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Willys", msrp: 42000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Mojave", msrp: 48000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Overland", msrp: 46000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Rubicon", msrp: 52000, from: 2020, to: 2026, curve: "truck" },
  ],
  "jeep|grand wagoneer": [
    { trim: "Series II", msrp: 90000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "Series III", msrp: 100000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "Obsidian", msrp: 108000, from: 2023, to: 2026, curve: "luxury" },
  ],
  "jeep|wagoneer": [
    { trim: "Series II", msrp: 62000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Series III", msrp: 72000, from: 2022, to: 2026, curve: "truck" },
  ],

  // ─── KIA ───────────────────────────────────────────────────────────────────
  "kia|k5": [
    { trim: "LXS", msrp: 28000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "GT-Line", msrp: 32000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "EX", msrp: 32000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "GT", msrp: 36000, from: 2021, to: 2026, curve: "mainstream" },
  ],
  "kia|stinger": [
    { trim: "GT-Line", msrp: 38000, from: 2018, to: 2023, curve: "premium" },
    { trim: "GT", msrp: 46000, from: 2018, to: 2023, curve: "premium" },
    { trim: "GT2", msrp: 54000, from: 2018, to: 2023, curve: "luxury" },
  ],
  "kia|sportage": [
    { trim: "LX", msrp: 30000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "EX", msrp: 34000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "SX", msrp: 38000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "SX Prestige", msrp: 40000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "X-Line", msrp: 36000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "X-Pro", msrp: 40000, from: 2023, to: 2026, curve: "truck" },
  ],
  "kia|sorento": [
    { trim: "LX", msrp: 34000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "S", msrp: 36000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "EX", msrp: 40000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "SX", msrp: 44000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "SX Prestige", msrp: 48000, from: 2021, to: 2026, curve: "premium" },
    { trim: "X-Line", msrp: 42000, from: 2022, to: 2026, curve: "mainstream" },
  ],
  "kia|telluride": [
    { trim: "LX", msrp: 38000, from: 2020, to: 2026, curve: "truck" },
    { trim: "S", msrp: 40000, from: 2020, to: 2026, curve: "truck" },
    { trim: "EX", msrp: 44000, from: 2020, to: 2026, curve: "truck" },
    { trim: "SX", msrp: 48000, from: 2020, to: 2026, curve: "truck" },
    { trim: "SX Prestige", msrp: 52000, from: 2020, to: 2026, curve: "truck" },
    { trim: "X-Pro", msrp: 50000, from: 2023, to: 2026, curve: "truck" },
  ],
  "kia|carnival": [
    { trim: "LX", msrp: 34000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "EX", msrp: 40000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SX", msrp: 46000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SX Prestige", msrp: 50000, from: 2022, to: 2026, curve: "mainstream" },
  ],
  "kia|ev6": [
    { trim: "Light RWD", msrp: 44000, from: 2022, to: 2026, curve: "ev_mainstream" },
    { trim: "Wind RWD", msrp: 48000, from: 2022, to: 2026, curve: "ev_mainstream" },
    { trim: "GT-Line AWD", msrp: 54000, from: 2022, to: 2026, curve: "ev_mainstream" },
    { trim: "GT", msrp: 62000, from: 2023, to: 2026, curve: "ev_premium" },
  ],
  "kia|ev9": [
    { trim: "Light RWD", msrp: 56000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Wind AWD", msrp: 62000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Land AWD", msrp: 66000, from: 2024, to: 2026, curve: "ev_premium" },
    { trim: "GT-Line AWD", msrp: 76000, from: 2024, to: 2026, curve: "ev_premium" },
  ],

  // ─── LAMBORGHINI ───────────────────────────────────────────────────────────
  "lamborghini|huracan": [
    { trim: "EVO RWD", msrp: 218000, from: 2020, to: 2024, curve: "exotic_appreciating" },
    { trim: "EVO AWD", msrp: 248000, from: 2020, to: 2024, curve: "exotic_appreciating" },
    { trim: "Tecnica", msrp: 258000, from: 2023, to: 2024, curve: "exotic_appreciating" },
    { trim: "STO", msrp: 327000, from: 2022, to: 2024, curve: "exotic_appreciating" },
    { trim: "Sterrato", msrp: 274000, from: 2023, to: 2024, curve: "exotic_appreciating" },
  ],
  "lamborghini|urus": [
    { trim: "S", msrp: 250000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "Performante", msrp: 271000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "SE (PHEV)", msrp: 290000, from: 2025, to: 2026, curve: "exotic" },
  ],
  "lamborghini|revuelto": [
    { trim: "Coupe", msrp: 608000, from: 2024, to: 2026, curve: "hyper_exotic" },
    { trim: "Opera Unica", msrp: 850000, from: 2024, to: 2026, curve: "hyper_exotic" },
  ],

  // ─── LAND ROVER ────────────────────────────────────────────────────────────
  "land rover|range rover": [
    { trim: "SE", msrp: 104000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "HSE", msrp: 118000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "Autobiography", msrp: 148000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "SV", msrp: 195000, from: 2023, to: 2026, curve: "exotic" },
  ],
  "land rover|range rover sport": [
    { trim: "SE", msrp: 84000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "Dynamic SE", msrp: 90000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "Autobiography", msrp: 112000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "First Edition", msrp: 122000, from: 2023, to: 2024, curve: "luxury" },
    { trim: "SV Edition One", msrp: 150000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "land rover|range rover velar": [
    { trim: "P250 S", msrp: 60000, from: 2018, to: 2026, curve: "luxury" },
    { trim: "P340 SE", msrp: 68000, from: 2018, to: 2026, curve: "luxury" },
    { trim: "P400 HSE", msrp: 76000, from: 2018, to: 2026, curve: "luxury" },
  ],
  "land rover|range rover evoque": [
    { trim: "S", msrp: 48000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "SE", msrp: 52000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "HSE", msrp: 58000, from: 2020, to: 2026, curve: "luxury" },
  ],
  "land rover|defender": [
    { trim: "90 S", msrp: 56000, from: 2021, to: 2026, curve: "truck" },
    { trim: "110 S", msrp: 58000, from: 2021, to: 2026, curve: "truck" },
    { trim: "110 SE", msrp: 64000, from: 2021, to: 2026, curve: "truck" },
    { trim: "110 X", msrp: 82000, from: 2021, to: 2026, curve: "truck" },
    { trim: "130 S", msrp: 72000, from: 2023, to: 2026, curve: "truck" },
    { trim: "V8", msrp: 108000, from: 2022, to: 2026, curve: "exotic" },
  ],
  "land rover|discovery": [
    { trim: "S", msrp: 58000, from: 2017, to: 2026, curve: "luxury" },
    { trim: "SE", msrp: 64000, from: 2017, to: 2026, curve: "luxury" },
    { trim: "HSE", msrp: 72000, from: 2017, to: 2026, curve: "luxury" },
  ],

  // ─── LEXUS ─────────────────────────────────────────────────────────────────
  "lexus|es": [
    { trim: "250", msrp: 42000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "350", msrp: 46000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "300h Hybrid", msrp: 44000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "350 F Sport", msrp: 48000, from: 2019, to: 2026, curve: "luxury" },
  ],
  "lexus|is": [
    { trim: "300", msrp: 42000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "300 F Sport", msrp: 46000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "350 F Sport", msrp: 46000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "500 F Sport Performance", msrp: 58000, from: 2022, to: 2026, curve: "exotic" },
  ],
  "lexus|ls": [
    { trim: "500", msrp: 80000, from: 2018, to: 2026, curve: "luxury" },
    { trim: "500 F Sport", msrp: 86000, from: 2018, to: 2026, curve: "luxury" },
    { trim: "500h", msrp: 84000, from: 2018, to: 2026, curve: "luxury" },
  ],
  "lexus|nx": [
    { trim: "250", msrp: 42000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "350", msrp: 44000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "350h", msrp: 44000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "450h+ (PHEV)", msrp: 58000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "lexus|rx": [
    { trim: "350", msrp: 50000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "350h", msrp: 52000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "450h+ F Sport", msrp: 62000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "500h F Sport Performance", msrp: 72000, from: 2023, to: 2026, curve: "exotic" },
  ],
  "lexus|gx": [
    { trim: "Premium", msrp: 64000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Premium Plus", msrp: 70000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Luxury", msrp: 76000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "Overtrail", msrp: 72000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Overtrail+", msrp: 78000, from: 2024, to: 2026, curve: "truck" },
  ],
  "lexus|lx": [
    { trim: "600 Standard", msrp: 92000, from: 2022, to: 2026, curve: "truck" },
    { trim: "600 Premium", msrp: 98000, from: 2022, to: 2026, curve: "truck" },
    { trim: "600 F Sport", msrp: 104000, from: 2022, to: 2026, curve: "truck" },
    { trim: "600 Ultra Luxury", msrp: 130000, from: 2022, to: 2026, curve: "luxury" },
  ],
  "lexus|ux": [
    { trim: "250h", msrp: 36000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "250h F Sport", msrp: 40000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "300e (EV)", msrp: 42000, from: 2024, to: 2026, curve: "ev_luxury" },
  ],
  "lexus|rz": [
    { trim: "300e", msrp: 56000, from: 2023, to: 2026, curve: "ev_luxury" },
    { trim: "450e F Sport Performance", msrp: 62000, from: 2023, to: 2026, curve: "ev_luxury" },
  ],
  "lexus|lc": [
    { trim: "500 Coupe", msrp: 98000, from: 2018, to: 2026, curve: "exotic" },
    { trim: "500 Convertible", msrp: 105000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "500h Hybrid", msrp: 100000, from: 2018, to: 2026, curve: "exotic" },
  ],
  "lexus|rc": [
    { trim: "300", msrp: 44000, from: 2015, to: 2026, curve: "luxury" },
    { trim: "350 F Sport", msrp: 52000, from: 2015, to: 2026, curve: "luxury" },
    { trim: "F", msrp: 68000, from: 2015, to: 2022, curve: "exotic" },
  ],

  // ─── LINCOLN ───────────────────────────────────────────────────────────────
  "lincoln|corsair": [
    { trim: "Standard", msrp: 40000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Reserve", msrp: 48000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Grand Touring (PHEV)", msrp: 56000, from: 2021, to: 2026, curve: "premium" },
  ],
  "lincoln|nautilus": [
    { trim: "Standard", msrp: 44000, from: 2024, to: 2026, curve: "premium" },
    { trim: "Reserve", msrp: 54000, from: 2024, to: 2026, curve: "premium" },
  ],
  "lincoln|aviator": [
    { trim: "Standard", msrp: 56000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "Reserve", msrp: 64000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "Grand Touring (PHEV)", msrp: 72000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "Black Label", msrp: 82000, from: 2020, to: 2026, curve: "luxury" },
  ],
  "lincoln|navigator": [
    { trim: "Standard", msrp: 80000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Reserve", msrp: 88000, from: 2018, to: 2026, curve: "truck" },
    { trim: "Black Label", msrp: 108000, from: 2018, to: 2026, curve: "truck" },
  ],

  // ─── MAZDA ─────────────────────────────────────────────────────────────────
  "mazda|mazda3": [
    { trim: "2.5 S", msrp: 24000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "2.5 S Select", msrp: 26000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "2.5 S Preferred", msrp: 28000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "2.5 Turbo Premium Plus", msrp: 36000, from: 2021, to: 2026, curve: "premium" },
  ],
  "mazda|cx-5": [
    { trim: "2.5 S", msrp: 30000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "2.5 S Select", msrp: 32000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "2.5 S Premium", msrp: 36000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "2.5 Turbo", msrp: 40000, from: 2022, to: 2026, curve: "premium" },
    { trim: "2.5 Turbo Signature", msrp: 42000, from: 2022, to: 2026, curve: "premium" },
  ],
  "mazda|cx-50": [
    { trim: "2.5 S", msrp: 30000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "2.5 S Select", msrp: 32000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "2.5 S Premium Plus", msrp: 38000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "2.5 Turbo Meridian", msrp: 44000, from: 2023, to: 2026, curve: "premium" },
  ],
  "mazda|cx-90": [
    { trim: "3.3 Turbo Select", msrp: 40000, from: 2024, to: 2026, curve: "premium" },
    { trim: "3.3 Turbo Preferred", msrp: 44000, from: 2024, to: 2026, curve: "premium" },
    { trim: "3.3 Turbo Premium", msrp: 48000, from: 2024, to: 2026, curve: "premium" },
    { trim: "PHEV Premium Plus", msrp: 50000, from: 2024, to: 2026, curve: "premium" },
    { trim: "3.3 Turbo S Premium Plus", msrp: 56000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "mazda|cx-9": [
    { trim: "Touring", msrp: 38000, from: 2016, to: 2023, curve: "mainstream" },
    { trim: "Grand Touring", msrp: 42000, from: 2016, to: 2023, curve: "mainstream" },
    { trim: "Carbon Edition", msrp: 44000, from: 2021, to: 2023, curve: "mainstream" },
    { trim: "Signature", msrp: 48000, from: 2019, to: 2023, curve: "premium" },
  ],
  "mazda|mx-5 miata": [
    { trim: "Sport", msrp: 28000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Club", msrp: 32000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Grand Touring", msrp: 36000, from: 2019, to: 2026, curve: "truck" },
    { trim: "RF Club", msrp: 34000, from: 2019, to: 2026, curve: "truck" },
    { trim: "RF Grand Touring", msrp: 38000, from: 2019, to: 2026, curve: "truck" },
  ],
  "mazda|mx-30": [
    { trim: "Base", msrp: 34000, from: 2022, to: 2023, curve: "ev_mainstream" },
    { trim: "Premium Plus", msrp: 38000, from: 2022, to: 2023, curve: "ev_mainstream" },
  ],

  // ─── MERCEDES-BENZ ─────────────────────────────────────────────────────────
  "mercedes-benz|a-class": [
    { trim: "A 220", msrp: 34000, from: 2019, to: 2022, curve: "premium" },
    { trim: "A 220 4MATIC", msrp: 36000, from: 2019, to: 2022, curve: "premium" },
    { trim: "AMG A 35", msrp: 48000, from: 2020, to: 2022, curve: "luxury" },
  ],
  "mercedes-benz|c-class": [
    { trim: "C 300 Sedan", msrp: 46000, from: 2022, to: 2026, curve: "premium" },
    { trim: "C 300 4MATIC Sedan", msrp: 48000, from: 2022, to: 2026, curve: "premium" },
    { trim: "AMG C 43", msrp: 58000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "AMG C 63 S E Performance", msrp: 84000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "mercedes-benz|e-class": [
    { trim: "E 350 Sedan", msrp: 60000, from: 2024, to: 2026, curve: "premium" },
    { trim: "E 350 4MATIC Sedan", msrp: 62000, from: 2024, to: 2026, curve: "premium" },
    { trim: "E 450 4MATIC All-Terrain", msrp: 72000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "AMG E 53 Hybrid", msrp: 82000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "mercedes-benz|s-class": [
    { trim: "S 500 4MATIC", msrp: 117000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "S 580 4MATIC", msrp: 134000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "Maybach S 580", msrp: 195000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "AMG S 63 E Performance", msrp: 192000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "mercedes-benz|cla": [
    { trim: "CLA 250", msrp: 42000, from: 2020, to: 2026, curve: "premium" },
    { trim: "CLA 250 4MATIC", msrp: 44000, from: 2020, to: 2026, curve: "premium" },
    { trim: "AMG CLA 35", msrp: 52000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "AMG CLA 45", msrp: 62000, from: 2020, to: 2026, curve: "luxury" },
  ],
  "mercedes-benz|cls": [
    { trim: "CLS 450 4MATIC", msrp: 75000, from: 2019, to: 2024, curve: "luxury" },
    { trim: "AMG CLS 53", msrp: 92000, from: 2019, to: 2024, curve: "luxury" },
  ],
  "mercedes-benz|gla": [
    { trim: "GLA 250", msrp: 42000, from: 2021, to: 2026, curve: "premium" },
    { trim: "GLA 250 4MATIC", msrp: 44000, from: 2021, to: 2026, curve: "premium" },
    { trim: "AMG GLA 35", msrp: 52000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "AMG GLA 45", msrp: 62000, from: 2021, to: 2026, curve: "luxury" },
  ],
  "mercedes-benz|glb": [
    { trim: "GLB 250", msrp: 44000, from: 2020, to: 2026, curve: "premium" },
    { trim: "GLB 250 4MATIC", msrp: 46000, from: 2020, to: 2026, curve: "premium" },
    { trim: "AMG GLB 35", msrp: 56000, from: 2020, to: 2026, curve: "luxury" },
  ],
  "mercedes-benz|glc": [
    { trim: "GLC 300 4MATIC", msrp: 50000, from: 2023, to: 2026, curve: "premium" },
    { trim: "GLC 300 4MATIC Coupe", msrp: 54000, from: 2024, to: 2026, curve: "premium" },
    { trim: "AMG GLC 43", msrp: 62000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "AMG GLC 63 S E Performance", msrp: 88000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "mercedes-benz|gle": [
    { trim: "GLE 350 4MATIC", msrp: 64000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "GLE 450 4MATIC", msrp: 72000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "GLE 580 4MATIC", msrp: 84000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "AMG GLE 53", msrp: 82000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "AMG GLE 63 S", msrp: 118000, from: 2021, to: 2026, curve: "exotic" },
  ],
  "mercedes-benz|gls": [
    { trim: "GLS 450 4MATIC", msrp: 86000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "GLS 580 4MATIC", msrp: 108000, from: 2020, to: 2026, curve: "luxury" },
    { trim: "AMG GLS 63", msrp: 138000, from: 2021, to: 2026, curve: "exotic" },
    { trim: "Maybach GLS 600", msrp: 185000, from: 2021, to: 2026, curve: "exotic" },
  ],
  "mercedes-benz|g-class": [
    { trim: "G 550", msrp: 142000, from: 2019, to: 2026, curve: "exotic" },
    { trim: "AMG G 63", msrp: 182000, from: 2019, to: 2026, curve: "exotic" },
    { trim: "AMG G 63 4x4²", msrp: 280000, from: 2023, to: 2026, curve: "hyper_exotic" },
  ],
  "mercedes-benz|eqs": [
    { trim: "EQS 450+", msrp: 105000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "EQS 580 4MATIC", msrp: 125000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "AMG EQS", msrp: 165000, from: 2023, to: 2026, curve: "ev_luxury" },
  ],
  "mercedes-benz|eqe": [
    { trim: "EQE 350+", msrp: 76000, from: 2023, to: 2026, curve: "ev_premium" },
    { trim: "EQE 500 4MATIC", msrp: 88000, from: 2023, to: 2026, curve: "ev_luxury" },
  ],
  "mercedes-benz|amg gt": [
    { trim: "43 Coupe", msrp: 92000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "55 Coupe", msrp: 110000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "63 Coupe", msrp: 150000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "63 S E Performance", msrp: 190000, from: 2024, to: 2026, curve: "hyper_exotic" },
  ],
  "mercedes-benz|sl": [
    { trim: "SL 43", msrp: 85000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "AMG SL 55", msrp: 112000, from: 2022, to: 2026, curve: "exotic" },
    { trim: "AMG SL 63", msrp: 182000, from: 2022, to: 2026, curve: "exotic" },
  ],

  // ─── MITSUBISHI ────────────────────────────────────────────────────────────
  "mitsubishi|outlander": [
    { trim: "ES", msrp: 30000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 34000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 38000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SEL Premium", msrp: 42000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "PHEV SEL", msrp: 48000, from: 2023, to: 2026, curve: "mainstream" },
  ],
  "mitsubishi|eclipse cross": [
    { trim: "ES", msrp: 28000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 32000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 36000, from: 2018, to: 2026, curve: "mainstream" },
  ],
  "mitsubishi|outlander sport": [
    { trim: "ES", msrp: 24000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 28000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "GT", msrp: 32000, from: 2020, to: 2026, curve: "mainstream" },
  ],
  "mitsubishi|mirage": [
    { trim: "ES", msrp: 17000, from: 2014, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 19000, from: 2014, to: 2026, curve: "mainstream" },
  ],

  // ─── NISSAN ────────────────────────────────────────────────────────────────
  "nissan|altima": [
    { trim: "S", msrp: 28000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "SV", msrp: 30000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "SR", msrp: 32000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "SL", msrp: 34000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "Platinum", msrp: 36000, from: 2019, to: 2026, curve: "mainstream" },
  ],
  "nissan|rogue": [
    { trim: "S", msrp: 30000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "SV", msrp: 34000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "SL", msrp: 38000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Platinum", msrp: 42000, from: 2021, to: 2026, curve: "mainstream" },
  ],
  "nissan|pathfinder": [
    { trim: "S", msrp: 36000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SV", msrp: 40000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SL", msrp: 44000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Platinum", msrp: 52000, from: 2022, to: 2026, curve: "premium" },
    { trim: "Rock Creek", msrp: 46000, from: 2023, to: 2026, curve: "truck" },
  ],
  "nissan|murano": [
    { trim: "S", msrp: 38000, from: 2015, to: 2025, curve: "mainstream" },
    { trim: "SV", msrp: 42000, from: 2015, to: 2025, curve: "mainstream" },
    { trim: "SL", msrp: 46000, from: 2015, to: 2025, curve: "mainstream" },
    { trim: "Platinum", msrp: 48000, from: 2015, to: 2025, curve: "mainstream" },
  ],
  "nissan|armada": [
    { trim: "S", msrp: 52000, from: 2021, to: 2026, curve: "truck" },
    { trim: "SV", msrp: 58000, from: 2021, to: 2026, curve: "truck" },
    { trim: "SL", msrp: 64000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Platinum", msrp: 72000, from: 2021, to: 2026, curve: "truck" },
  ],
  "nissan|frontier": [
    { trim: "S", msrp: 32000, from: 2022, to: 2026, curve: "truck" },
    { trim: "SV", msrp: 36000, from: 2022, to: 2026, curve: "truck" },
    { trim: "PRO-4X", msrp: 42000, from: 2022, to: 2026, curve: "truck" },
    { trim: "PRO-X", msrp: 40000, from: 2022, to: 2026, curve: "truck" },
  ],
  "nissan|titan": [
    { trim: "S", msrp: 40000, from: 2020, to: 2024, curve: "truck" },
    { trim: "SV", msrp: 46000, from: 2020, to: 2024, curve: "truck" },
    { trim: "PRO-4X", msrp: 54000, from: 2020, to: 2024, curve: "truck" },
    { trim: "Platinum Reserve", msrp: 62000, from: 2020, to: 2024, curve: "truck" },
  ],
  "nissan|z": [
    { trim: "Sport", msrp: 42000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "Performance", msrp: 52000, from: 2023, to: 2026, curve: "luxury" },
    { trim: "NISMO", msrp: 66000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "nissan|ariya": [
    { trim: "Engage FWD", msrp: 44000, from: 2023, to: 2026, curve: "ev_mainstream" },
    { trim: "Venture+ FWD", msrp: 48000, from: 2023, to: 2026, curve: "ev_mainstream" },
    { trim: "Evolve+ AWD", msrp: 54000, from: 2023, to: 2026, curve: "ev_premium" },
    { trim: "Platinum+ AWD", msrp: 62000, from: 2023, to: 2026, curve: "ev_premium" },
  ],
  "nissan|leaf": [
    { trim: "S", msrp: 30000, from: 2018, to: 2024, curve: "ev_mainstream" },
    { trim: "SV Plus", msrp: 36000, from: 2019, to: 2024, curve: "ev_mainstream" },
  ],

  // ─── PORSCHE ───────────────────────────────────────────────────────────────
  "porsche|911": [
    { trim: "Carrera", msrp: 114400, from: 2020, to: 2026, curve: "exotic" },
    { trim: "Carrera T", msrp: 118000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "Carrera S", msrp: 131000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "Carrera 4S", msrp: 138000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "Carrera GTS", msrp: 152000, from: 2022, to: 2026, curve: "exotic" },
    { trim: "Targa 4", msrp: 126000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "Targa 4 GTS", msrp: 162000, from: 2022, to: 2026, curve: "exotic" },
    { trim: "Turbo", msrp: 197000, from: 2020, to: 2026, curve: "exotic_appreciating" },
    { trim: "Turbo S", msrp: 230000, from: 2020, to: 2026, curve: "exotic_appreciating" },
    { trim: "GT3", msrp: 183000, from: 2022, to: 2026, curve: "hyper_exotic" },
    { trim: "GT3 RS", msrp: 241000, from: 2023, to: 2026, curve: "hyper_exotic" },
    { trim: "S/T", msrp: 290000, from: 2024, to: 2025, curve: "hyper_exotic" },
    { trim: "Dakar", msrp: 223000, from: 2023, to: 2025, curve: "hyper_exotic" },
    { trim: "Sport Classic", msrp: 273000, from: 2023, to: 2023, curve: "hyper_exotic" },
  ],
  "porsche|718 cayman": [
    { trim: "Base", msrp: 64000, from: 2017, to: 2025, curve: "luxury" },
    { trim: "S", msrp: 78000, from: 2017, to: 2025, curve: "luxury" },
    { trim: "GTS 4.0", msrp: 92000, from: 2020, to: 2025, curve: "exotic" },
    { trim: "GT4", msrp: 104000, from: 2020, to: 2025, curve: "exotic_appreciating" },
    { trim: "GT4 RS", msrp: 142000, from: 2022, to: 2025, curve: "hyper_exotic" },
  ],
  "porsche|718 boxster": [
    { trim: "Base", msrp: 66000, from: 2017, to: 2025, curve: "luxury" },
    { trim: "S", msrp: 80000, from: 2017, to: 2025, curve: "luxury" },
    { trim: "GTS 4.0", msrp: 94000, from: 2020, to: 2025, curve: "exotic" },
    { trim: "Spyder", msrp: 100000, from: 2020, to: 2025, curve: "exotic_appreciating" },
    { trim: "Spyder RS", msrp: 172000, from: 2024, to: 2025, curve: "hyper_exotic" },
  ],
  "porsche|cayenne": [
    { trim: "Base", msrp: 78000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "S", msrp: 92000, from: 2019, to: 2026, curve: "luxury" },
    { trim: "GTS", msrp: 115000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "Turbo GT", msrp: 192000, from: 2022, to: 2026, curve: "exotic" },
  ],
  "porsche|macan": [
    { trim: "Base", msrp: 60000, from: 2019, to: 2024, curve: "luxury" },
    { trim: "S", msrp: 72000, from: 2019, to: 2024, curve: "luxury" },
    { trim: "GTS", msrp: 84000, from: 2020, to: 2024, curve: "luxury" },
    { trim: "T", msrp: 65000, from: 2023, to: 2024, curve: "luxury" },
    { trim: "Electric", msrp: 78000, from: 2025, to: 2026, curve: "ev_luxury" },
    { trim: "Electric 4S", msrp: 88000, from: 2025, to: 2026, curve: "ev_luxury" },
    { trim: "Electric Turbo", msrp: 108000, from: 2025, to: 2026, curve: "ev_luxury" },
  ],
  "porsche|panamera": [
    { trim: "Base", msrp: 95000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "4", msrp: 101000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "4S", msrp: 120000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "GTS", msrp: 140000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "Turbo S", msrp: 205000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "Turbo S E-Hybrid", msrp: 210000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "porsche|taycan": [
    { trim: "RWD", msrp: 92000, from: 2020, to: 2026, curve: "ev_luxury" },
    { trim: "4S", msrp: 116000, from: 2020, to: 2026, curve: "ev_luxury" },
    { trim: "GTS", msrp: 138000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "Turbo", msrp: 162000, from: 2020, to: 2026, curve: "ev_luxury" },
    { trim: "Turbo S", msrp: 200000, from: 2020, to: 2026, curve: "exotic" },
  ],
  "porsche|taycan cross turismo": [
    { trim: "4", msrp: 98000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "4S", msrp: 116000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "GTS Sport Turismo", msrp: 140000, from: 2022, to: 2026, curve: "ev_luxury" },
    { trim: "Turbo Sport Turismo", msrp: 164000, from: 2022, to: 2026, curve: "exotic" },
  ],
  "porsche|918 spyder": [
    { trim: "Base", msrp: 845000, from: 2013, to: 2015, curve: "hyper_exotic" },
    { trim: "Weissach Package", msrp: 929000, from: 2013, to: 2015, curve: "hyper_exotic" },
  ],
  "porsche|carrera gt": [
    { trim: "Base", msrp: 448000, from: 2004, to: 2006, curve: "hyper_exotic" },
  ],

  // ─── RAM ───────────────────────────────────────────────────────────────────
  "ram|1500": [
    { trim: "Tradesman", msrp: 38000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Big Horn", msrp: 44000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Laramie", msrp: 52000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Rebel", msrp: 54000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 62000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Limited Longhorn", msrp: 66000, from: 2019, to: 2026, curve: "truck" },
    { trim: "TRX", msrp: 82000, from: 2021, to: 2024, curve: "exotic_appreciating" },
  ],
  "ram|2500": [
    { trim: "Tradesman", msrp: 42000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Big Horn", msrp: 50000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Laramie", msrp: 58000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Power Wagon", msrp: 62000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 72000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Limited Longhorn", msrp: 76000, from: 2019, to: 2026, curve: "truck" },
  ],
  "ram|3500": [
    { trim: "Tradesman", msrp: 44000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Big Horn", msrp: 52000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Laramie", msrp: 62000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 78000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Limited Longhorn", msrp: 82000, from: 2019, to: 2026, curve: "truck" },
  ],

  // ─── SUBARU ────────────────────────────────────────────────────────────────
  "subaru|outback": [
    { trim: "Base", msrp: 30000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Premium", msrp: 34000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Onyx Edition XT", msrp: 38000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 38000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Touring XT", msrp: 42000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Wilderness", msrp: 40000, from: 2022, to: 2026, curve: "truck" },
  ],
  "subaru|forester": [
    { trim: "Base", msrp: 32000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Premium", msrp: 34000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Sport", msrp: 36000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 38000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Touring", msrp: 40000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Wilderness", msrp: 38000, from: 2022, to: 2026, curve: "truck" },
  ],
  "subaru|crosstrek": [
    { trim: "Base", msrp: 30000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Premium", msrp: 32000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Sport", msrp: 34000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 36000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Wilderness", msrp: 38000, from: 2024, to: 2026, curve: "truck" },
  ],
  "subaru|wrx": [
    { trim: "Base", msrp: 32000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Premium", msrp: 34000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 38000, from: 2022, to: 2026, curve: "truck" },
    { trim: "GT", msrp: 40000, from: 2022, to: 2026, curve: "truck" },
    { trim: "tS", msrp: 44000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "subaru|brz": [
    { trim: "Premium", msrp: 30000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 34000, from: 2022, to: 2026, curve: "truck" },
    { trim: "tS", msrp: 36000, from: 2024, to: 2026, curve: "exotic" },
  ],
  "subaru|solterra": [
    { trim: "Premium", msrp: 46000, from: 2023, to: 2026, curve: "ev_mainstream" },
    { trim: "Limited", msrp: 50000, from: 2023, to: 2026, curve: "ev_mainstream" },
    { trim: "Touring", msrp: 54000, from: 2023, to: 2026, curve: "ev_premium" },
  ],
  "subaru|ascent": [
    { trim: "Base", msrp: 36000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "Premium", msrp: 40000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "Onyx Edition", msrp: 42000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 44000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "Touring", msrp: 48000, from: 2019, to: 2026, curve: "premium" },
  ],

  // ─── TESLA ─────────────────────────────────────────────────────────────────
  "tesla|model s": [
    { trim: "Standard Range", msrp: 75000, from: 2021, to: 2026, curve: "ev_luxury" },
    { trim: "Long Range", msrp: 85000, from: 2021, to: 2026, curve: "ev_luxury" },
    { trim: "Plaid", msrp: 108000, from: 2021, to: 2026, curve: "ev_luxury" },
  ],
  "tesla|model 3": [
    { trim: "Rear-Wheel Drive", msrp: 39000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Long Range AWD", msrp: 48000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Performance AWD", msrp: 55000, from: 2024, to: 2026, curve: "ev_premium" },
  ],
  "tesla|model x": [
    { trim: "Standard Range", msrp: 80000, from: 2021, to: 2026, curve: "ev_luxury" },
    { trim: "Long Range", msrp: 95000, from: 2021, to: 2026, curve: "ev_luxury" },
    { trim: "Plaid", msrp: 115000, from: 2021, to: 2026, curve: "ev_luxury" },
  ],
  "tesla|model y": [
    { trim: "Standard Range RWD", msrp: 44000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Long Range AWD", msrp: 49000, from: 2024, to: 2026, curve: "ev_mainstream" },
    { trim: "Performance AWD", msrp: 54000, from: 2024, to: 2026, curve: "ev_premium" },
  ],
  "tesla|cybertruck": [
    { trim: "AWD", msrp: 80000, from: 2024, to: 2026, curve: "ev_truck" },
    { trim: "Cyberbeast", msrp: 100000, from: 2024, to: 2026, curve: "ev_truck" },
    { trim: "Foundation Series", msrp: 120000, from: 2024, to: 2024, curve: "exotic" },
  ],

  // ─── TOYOTA ────────────────────────────────────────────────────────────────
  "toyota|camry": [
    { trim: "LE", msrp: 29000, from: 2025, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 31000, from: 2025, to: 2026, curve: "mainstream" },
    { trim: "XLE", msrp: 34000, from: 2025, to: 2026, curve: "mainstream" },
    { trim: "XSE", msrp: 35000, from: 2025, to: 2026, curve: "mainstream" },
  ],
  "toyota|corolla": [
    { trim: "LE", msrp: 23000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 25000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "XLE", msrp: 28000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "XSE", msrp: 29000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SE Hybrid", msrp: 24000, from: 2023, to: 2026, curve: "mainstream" },
  ],
  "toyota|rav4": [
    { trim: "LE", msrp: 31000, from: 2019, to: 2026, curve: "truck" },
    { trim: "XLE", msrp: 33000, from: 2019, to: 2026, curve: "truck" },
    { trim: "XLE Premium", msrp: 35000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Adventure", msrp: 36000, from: 2019, to: 2026, curve: "truck" },
    { trim: "TRD Off-Road", msrp: 40000, from: 2020, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 38000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Hybrid XLE", msrp: 34000, from: 2019, to: 2026, curve: "truck" },
    { trim: "Prime SE (PHEV)", msrp: 44000, from: 2021, to: 2026, curve: "truck" },
    { trim: "Prime XSE (PHEV)", msrp: 48000, from: 2021, to: 2026, curve: "truck" },
  ],
  "toyota|highlander": [
    { trim: "LE", msrp: 40000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "XLE", msrp: 44000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "XSE", msrp: 46000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 50000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Platinum", msrp: 52000, from: 2020, to: 2026, curve: "premium" },
    { trim: "Hybrid XLE", msrp: 44000, from: 2020, to: 2026, curve: "mainstream" },
  ],
  "toyota|4runner": [
    { trim: "SR5", msrp: 42000, from: 2024, to: 2026, curve: "truck" },
    { trim: "SR5 Premium", msrp: 46000, from: 2024, to: 2026, curve: "truck" },
    { trim: "TRD Off-Road", msrp: 48000, from: 2024, to: 2026, curve: "truck" },
    { trim: "TRD Off-Road Premium", msrp: 52000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 56000, from: 2024, to: 2026, curve: "truck" },
    { trim: "TRD Pro", msrp: 64000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "Trailhunter", msrp: 60000, from: 2025, to: 2026, curve: "truck" },
  ],
  "toyota|tacoma": [
    { trim: "SR", msrp: 32000, from: 2024, to: 2026, curve: "truck" },
    { trim: "SR5", msrp: 36000, from: 2024, to: 2026, curve: "truck" },
    { trim: "TRD Sport", msrp: 40000, from: 2024, to: 2026, curve: "truck" },
    { trim: "TRD Off-Road", msrp: 44000, from: 2024, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 48000, from: 2024, to: 2026, curve: "truck" },
    { trim: "TRD Pro", msrp: 60000, from: 2024, to: 2026, curve: "exotic" },
    { trim: "Trailhunter", msrp: 56000, from: 2024, to: 2026, curve: "truck" },
  ],
  "toyota|tundra": [
    { trim: "SR", msrp: 40000, from: 2022, to: 2026, curve: "truck" },
    { trim: "SR5", msrp: 44000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 52000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Platinum", msrp: 58000, from: 2022, to: 2026, curve: "truck" },
    { trim: "1794 Edition", msrp: 60000, from: 2022, to: 2026, curve: "truck" },
    { trim: "TRD Pro", msrp: 66000, from: 2022, to: 2026, curve: "exotic" },
    { trim: "Capstone", msrp: 72000, from: 2022, to: 2026, curve: "truck" },
  ],
  "toyota|sienna": [
    { trim: "LE", msrp: 38000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "XLE", msrp: 42000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "XSE", msrp: 44000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 50000, from: 2021, to: 2026, curve: "mainstream" },
    { trim: "Platinum", msrp: 52000, from: 2021, to: 2026, curve: "premium" },
    { trim: "Woodland Edition", msrp: 46000, from: 2022, to: 2026, curve: "mainstream" },
  ],
  "toyota|prius": [
    { trim: "LE", msrp: 29000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "XLE", msrp: 33000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Limited", msrp: 36000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Prime SE (PHEV)", msrp: 34000, from: 2023, to: 2026, curve: "mainstream" },
    { trim: "Prime XSE (PHEV)", msrp: 40000, from: 2023, to: 2026, curve: "mainstream" },
  ],
  "toyota|supra": [
    { trim: "2.0", msrp: 44000, from: 2021, to: 2026, curve: "luxury" },
    { trim: "3.0", msrp: 54000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "3.0 Premium", msrp: 58000, from: 2020, to: 2026, curve: "exotic" },
    { trim: "A91 Edition", msrp: 60000, from: 2021, to: 2022, curve: "exotic_appreciating" },
    { trim: "45th Anniversary", msrp: 60000, from: 2023, to: 2023, curve: "exotic_appreciating" },
  ],
  "toyota|bz4x": [
    { trim: "XLE", msrp: 44000, from: 2023, to: 2026, curve: "ev_mainstream" },
    { trim: "Limited", msrp: 50000, from: 2023, to: 2026, curve: "ev_mainstream" },
  ],
  "toyota|crown": [
    { trim: "XLE", msrp: 42000, from: 2023, to: 2026, curve: "premium" },
    { trim: "Limited", msrp: 48000, from: 2023, to: 2026, curve: "premium" },
    { trim: "Platinum", msrp: 54000, from: 2023, to: 2026, curve: "premium" },
  ],
  "toyota|venza": [
    { trim: "LE", msrp: 36000, from: 2021, to: 2024, curve: "mainstream" },
    { trim: "XLE", msrp: 40000, from: 2021, to: 2024, curve: "mainstream" },
    { trim: "Limited", msrp: 44000, from: 2021, to: 2024, curve: "mainstream" },
    { trim: "Nightshade", msrp: 40000, from: 2022, to: 2024, curve: "mainstream" },
  ],
  "toyota|sequoia": [
    { trim: "SR5", msrp: 60000, from: 2023, to: 2026, curve: "truck" },
    { trim: "Limited", msrp: 68000, from: 2023, to: 2026, curve: "truck" },
    { trim: "Platinum", msrp: 76000, from: 2023, to: 2026, curve: "truck" },
    { trim: "TRD Pro", msrp: 78000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "Capstone", msrp: 80000, from: 2023, to: 2026, curve: "truck" },
  ],
  "toyota|gr86": [
    { trim: "Base", msrp: 29000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Premium", msrp: 32000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Special Edition", msrp: 34000, from: 2023, to: 2024, curve: "exotic" },
  ],

  // ─── VOLKSWAGEN ────────────────────────────────────────────────────────────
  "volkswagen|jetta": [
    { trim: "S", msrp: 22000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 24000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 28000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "GLI", msrp: 32000, from: 2019, to: 2026, curve: "mainstream" },
    { trim: "GLI Autobahn", msrp: 36000, from: 2019, to: 2026, curve: "premium" },
  ],
  "volkswagen|golf gti": [
    { trim: "S", msrp: 32000, from: 2022, to: 2026, curve: "truck" },
    { trim: "SE", msrp: 36000, from: 2022, to: 2026, curve: "truck" },
    { trim: "Autobahn", msrp: 40000, from: 2022, to: 2026, curve: "truck" },
  ],
  "volkswagen|golf r": [
    { trim: "Base", msrp: 46000, from: 2022, to: 2026, curve: "luxury" },
    { trim: "20th Anniversary", msrp: 48000, from: 2023, to: 2023, curve: "exotic" },
  ],
  "volkswagen|passat": [
    { trim: "S", msrp: 28000, from: 2020, to: 2022, curve: "mainstream" },
    { trim: "SE", msrp: 30000, from: 2020, to: 2022, curve: "mainstream" },
    { trim: "R-Line", msrp: 32000, from: 2020, to: 2022, curve: "mainstream" },
    { trim: "SEL Premium", msrp: 36000, from: 2020, to: 2022, curve: "mainstream" },
  ],
  "volkswagen|tiguan": [
    { trim: "S", msrp: 30000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 34000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SE R-Line", msrp: 36000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SEL R-Line", msrp: 40000, from: 2022, to: 2026, curve: "mainstream" },
  ],
  "volkswagen|atlas": [
    { trim: "SE", msrp: 38000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "SE with Technology", msrp: 42000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 46000, from: 2018, to: 2026, curve: "mainstream" },
    { trim: "SEL Premium R-Line", msrp: 52000, from: 2022, to: 2026, curve: "premium" },
  ],
  "volkswagen|atlas cross sport": [
    { trim: "SE", msrp: 36000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SE with Technology", msrp: 40000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 44000, from: 2020, to: 2026, curve: "mainstream" },
    { trim: "SEL Premium R-Line", msrp: 50000, from: 2022, to: 2026, curve: "premium" },
  ],
  "volkswagen|taos": [
    { trim: "S", msrp: 26000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SE", msrp: 30000, from: 2022, to: 2026, curve: "mainstream" },
    { trim: "SEL", msrp: 34000, from: 2022, to: 2026, curve: "mainstream" },
  ],
  "volkswagen|id.4": [
    { trim: "Standard", msrp: 40000, from: 2021, to: 2026, curve: "ev_mainstream" },
    { trim: "Pro S", msrp: 48000, from: 2021, to: 2026, curve: "ev_mainstream" },
    { trim: "Pro S Plus", msrp: 52000, from: 2022, to: 2026, curve: "ev_mainstream" },
  ],
  "volkswagen|arteon": [
    { trim: "SE", msrp: 42000, from: 2019, to: 2024, curve: "premium" },
    { trim: "SE R-Line", msrp: 46000, from: 2019, to: 2024, curve: "premium" },
    { trim: "SEL Premium R-Line", msrp: 52000, from: 2019, to: 2024, curve: "premium" },
  ],

  // ─── VOLVO ─────────────────────────────────────────────────────────────────
  "volvo|s60": [
    { trim: "Core", msrp: 42000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Plus Dark Theme", msrp: 46000, from: 2024, to: 2026, curve: "premium" },
    { trim: "Polestar Engineered", msrp: 54000, from: 2020, to: 2023, curve: "luxury" },
    { trim: "Ultimate", msrp: 50000, from: 2024, to: 2026, curve: "premium" },
  ],
  "volvo|s90": [
    { trim: "Core", msrp: 56000, from: 2017, to: 2026, curve: "luxury" },
    { trim: "Plus Dark Theme", msrp: 60000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "Ultimate", msrp: 66000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "volvo|v60": [
    { trim: "Core", msrp: 44000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Plus Dark Theme", msrp: 48000, from: 2024, to: 2026, curve: "premium" },
    { trim: "Cross Country", msrp: 50000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Polestar Engineered", msrp: 60000, from: 2020, to: 2023, curve: "luxury" },
  ],
  "volvo|xc40": [
    { trim: "Core", msrp: 38000, from: 2019, to: 2026, curve: "premium" },
    { trim: "Plus Dark Theme", msrp: 42000, from: 2024, to: 2026, curve: "premium" },
    { trim: "Ultimate", msrp: 46000, from: 2024, to: 2026, curve: "premium" },
  ],
  "volvo|c40": [
    { trim: "Core", msrp: 52000, from: 2022, to: 2026, curve: "ev_premium" },
    { trim: "Plus", msrp: 56000, from: 2022, to: 2026, curve: "ev_premium" },
    { trim: "Ultimate", msrp: 60000, from: 2022, to: 2026, curve: "ev_premium" },
  ],
  "volvo|xc60": [
    { trim: "Core", msrp: 46000, from: 2018, to: 2026, curve: "premium" },
    { trim: "Plus Dark Theme", msrp: 50000, from: 2024, to: 2026, curve: "premium" },
    { trim: "Polestar Engineered", msrp: 62000, from: 2020, to: 2023, curve: "luxury" },
    { trim: "Ultimate", msrp: 56000, from: 2024, to: 2026, curve: "premium" },
  ],
  "volvo|xc90": [
    { trim: "Core", msrp: 58000, from: 2016, to: 2026, curve: "luxury" },
    { trim: "Plus Dark Theme", msrp: 62000, from: 2024, to: 2026, curve: "luxury" },
    { trim: "Ultimate", msrp: 68000, from: 2024, to: 2026, curve: "luxury" },
  ],
  "volvo|ex90": [
    { trim: "Core", msrp: 78000, from: 2024, to: 2026, curve: "ev_luxury" },
    { trim: "Plus", msrp: 84000, from: 2024, to: 2026, curve: "ev_luxury" },
    { trim: "Ultra", msrp: 96000, from: 2024, to: 2026, curve: "ev_luxury" },
  ],

  // ─── BUGATTI ───────────────────────────────────────────────────────────────
  "bugatti|chiron": [
    { trim: "Base", msrp: 2998000, from: 2016, to: 2022, curve: "hyper_exotic" },
    { trim: "Sport", msrp: 3260000, from: 2019, to: 2022, curve: "hyper_exotic" },
    { trim: "Pur Sport", msrp: 3600000, from: 2020, to: 2022, curve: "hyper_exotic" },
    { trim: "Super Sport", msrp: 3900000, from: 2021, to: 2022, curve: "hyper_exotic" },
  ],
  "bugatti|veyron": [
    { trim: "Base", msrp: 1700000, from: 2005, to: 2011, curve: "hyper_exotic" },
    { trim: "Grand Sport", msrp: 2000000, from: 2009, to: 2015, curve: "hyper_exotic" },
    { trim: "Super Sport", msrp: 2400000, from: 2010, to: 2015, curve: "hyper_exotic" },
    { trim: "Grand Sport Vitesse", msrp: 2500000, from: 2012, to: 2015, curve: "hyper_exotic" },
  ],

  // ─── MCLAREN ───────────────────────────────────────────────────────────────
  "mclaren|p1": [
    { trim: "Base", msrp: 1150000, from: 2013, to: 2015, curve: "hyper_exotic" },
    { trim: "GTR", msrp: 3100000, from: 2015, to: 2016, curve: "hyper_exotic" },
  ],
  "mclaren|f1": [
    { trim: "Base", msrp: 815000, from: 1992, to: 1998, curve: "hyper_exotic" },
    { trim: "LM", msrp: 1250000, from: 1995, to: 1996, curve: "hyper_exotic" },
  ],
  "mclaren|senna": [
    { trim: "Base", msrp: 958966, from: 2018, to: 2019, curve: "hyper_exotic" },
    { trim: "GTR", msrp: 1650000, from: 2019, to: 2020, curve: "hyper_exotic" },
  ],
  "mclaren|720s": [
    { trim: "Coupe", msrp: 285000, from: 2017, to: 2023, curve: "exotic_appreciating" },
    { trim: "Spider", msrp: 315000, from: 2019, to: 2023, curve: "exotic_appreciating" },
  ],
  "mclaren|750s": [
    { trim: "Coupe", msrp: 324000, from: 2023, to: 2026, curve: "exotic" },
    { trim: "Spider", msrp: 348000, from: 2023, to: 2026, curve: "exotic" },
  ],

  // ─── KOENIGSEGG ────────────────────────────────────────────────────────────
  "koenigsegg|jesko": [
    { trim: "Base", msrp: 3000000, from: 2021, to: 2026, curve: "hyper_exotic" },
    { trim: "Absolut", msrp: 3400000, from: 2021, to: 2026, curve: "hyper_exotic" },
    { trim: "Attack", msrp: 3200000, from: 2021, to: 2026, curve: "hyper_exotic" },
  ],
  "koenigsegg|agera": [
    { trim: "R", msrp: 1600000, from: 2011, to: 2014, curve: "hyper_exotic" },
    { trim: "RS", msrp: 2500000, from: 2015, to: 2018, curve: "hyper_exotic" },
  ],

  // ─── PAGANI ───────────────────────────────────────────────────────────────
  "pagani|huayra": [
    { trim: "Base", msrp: 1314000, from: 2012, to: 2018, curve: "hyper_exotic" },
    { trim: "BC", msrp: 2550000, from: 2016, to: 2019, curve: "hyper_exotic" },
    { trim: "Roadster", msrp: 2400000, from: 2017, to: 2019, curve: "hyper_exotic" },
    { trim: "Roadster BC", msrp: 3400000, from: 2019, to: 2020, curve: "hyper_exotic" },
  ],
  "pagani|zonda": [
    { trim: "C12", msrp: 325000, from: 1999, to: 2002, curve: "hyper_exotic" },
    { trim: "S 7.3", msrp: 500000, from: 2002, to: 2005, curve: "hyper_exotic" },
    { trim: "F", msrp: 741000, from: 2005, to: 2011, curve: "hyper_exotic" },
    { trim: "Cinque", msrp: 1900000, from: 2009, to: 2010, curve: "hyper_exotic" },
  ],
};

export default ALL_TRIM_DATA;
