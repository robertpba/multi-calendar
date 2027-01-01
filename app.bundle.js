var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@ishubhamx/panchangam-js/dist/core/types.js
var require_types = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/karanas.js
var require_karanas = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/karanas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.karanaNames = exports.fixedKaranaNames = exports.repeatingKaranaNames = void 0;
    exports.repeatingKaranaNames = [
      "Bava",
      "Balava",
      "Kaulava",
      "Taitila",
      "Gara",
      "Vanija",
      "Vishti"
    ];
    exports.fixedKaranaNames = [
      "Shakuni",
      "Chatushpada",
      "Naga",
      "Kimstughna"
    ];
    exports.karanaNames = [...exports.repeatingKaranaNames, ...exports.fixedKaranaNames];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/yogas.js
var require_yogas = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/yogas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.yogaNames = void 0;
    exports.yogaNames = [
      "Vishkambha",
      "Priti",
      "Ayushman",
      "Saubhagya",
      "Shobhana",
      "Atiganda",
      "Sukarman",
      "Dhriti",
      "Shula",
      "Ganda",
      "Vriddhi",
      "Dhruva",
      "Vyaghata",
      "Harshana",
      "Vajra",
      "Siddhi",
      "Vyatipata",
      "Variyana",
      "Parigha",
      "Shiva",
      "Siddha",
      "Sadhya",
      "Shubha",
      "Shukla",
      "Brahma",
      "Indra",
      "Vaidhriti"
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/tithis.js
var require_tithis = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/tithis.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.tithiNames = void 0;
    exports.tithiNames = [
      "Prathama",
      "Dwitiya",
      "Tritiya",
      "Chaturthi",
      "Panchami",
      "Shashthi",
      "Saptami",
      "Ashtami",
      "Navami",
      "Dashami",
      "Ekadashi",
      "Dwadashi",
      "Trayodashi",
      "Chaturdashi",
      "Purnima",
      "Prathama",
      "Dwitiya",
      "Tritiya",
      "Chaturthi",
      "Panchami",
      "Shashthi",
      "Saptami",
      "Ashtami",
      "Navami",
      "Dashami",
      "Ekadashi",
      "Dwadashi",
      "Trayodashi",
      "Chaturdashi",
      "Amavasya"
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/nakshatras.js
var require_nakshatras = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/nakshatras.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.amritKalamStartGhatis = exports.varjyamStartGhatis = exports.nakshatraNames = void 0;
    exports.nakshatraNames = [
      "Ashwini",
      "Bharani",
      "Krittika",
      "Rohini",
      "Mrigashira",
      "Ardra",
      "Punarvasu",
      "Pushya",
      "Ashlesha",
      "Magha",
      "Purva Phalguni",
      "Uttara Phalguni",
      "Hasta",
      "Chitra",
      "Swati",
      "Vishakha",
      "Anuradha",
      "Jyeshtha",
      "Mula",
      "Purva Ashadha",
      "Uttara Ashadha",
      "Shravana",
      "Dhanishta",
      "Shatabhisha",
      "Purva Bhadrapada",
      "Uttara Bhadrapada",
      "Revati"
    ];
    exports.varjyamStartGhatis = [
      50,
      // Ashwini
      24,
      // Bharani
      30,
      // Krittika
      40,
      // Rohini
      14,
      // Mrigashirsha
      21,
      // Ardra
      30,
      // Punarvasu
      20,
      // Pushya
      32,
      // Ashlesha
      30,
      // Magha
      20,
      // Purva Phalguni
      18,
      // Uttara Phalguni
      21,
      // Hasta
      20,
      // Chitra
      14,
      // Swati
      14,
      // Vishakha
      10,
      // Anuradha
      14,
      // Jyeshtha
      [20, 56],
      // Mula (20 is standard, 56 also observed in Drik)
      24,
      // Purva Ashadha
      20,
      // Uttara Ashadha
      10,
      // Shravana
      10,
      // Dhanishta
      18,
      // Shatabhisha
      16,
      // Purva Bhadrapada
      24,
      // Uttara Bhadrapada
      30
      // Revati
    ];
    exports.amritKalamStartGhatis = [
      42,
      // Ashwini
      48,
      // Bharani
      54,
      // Krittika
      52,
      // Rohini
      38,
      // Mrigashira
      35,
      // Ardra
      54,
      // Punarvasu
      44,
      // Pushya
      56,
      // Ashlesha
      54,
      // Magha
      44,
      // Purva Phalguni
      42,
      // Uttara Phalguni
      45,
      // Hasta
      44,
      // Chitra
      38,
      // Swati
      38,
      // Vishakha
      34,
      // Anuradha
      38,
      // Jyeshtha
      44,
      // Mula
      48,
      // Purva Ashadha
      44,
      // Uttara Ashadha
      34,
      // Shravana
      34,
      // Dhanishta
      42,
      // Shatabhisha
      40,
      // Purva Bhadrapada
      48,
      // Uttara Bhadrapada
      54
      // Revati
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/rashis.js
var require_rashis = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/rashis.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.rashiNames = void 0;
    exports.rashiNames = [
      "Aries",
      "Taurus",
      "Gemini",
      "Cancer",
      "Leo",
      "Virgo",
      "Libra",
      "Scorpio",
      "Sagittarius",
      "Capricorn",
      "Aquarius",
      "Pisces"
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/masa.js
var require_masa = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/masa.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.pakshaNames = exports.ayanaNames = exports.rituNames = exports.masaNames = void 0;
    exports.masaNames = [
      "Chaitra",
      "Vaishakha",
      "Jyeshtha",
      "Ashadha",
      "Shravana",
      "Bhadrapada",
      "Ashwina",
      "Kartika",
      "Margashirsha",
      "Pausha",
      "Magha",
      "Phalguna"
    ];
    exports.rituNames = [
      "Vasant",
      "Grishma",
      "Varsha",
      "Sharad",
      "Hemant",
      "Shishir"
    ];
    exports.ayanaNames = [
      "Uttarayana",
      "Dakshinayana"
    ];
    exports.pakshaNames = [
      "Shukla",
      "Krishna"
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/vara.js
var require_vara = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/vara.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.horaRulers = exports.dayNames = void 0;
    exports.dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];
    exports.horaRulers = [
      "Sun",
      "Venus",
      "Mercury",
      "Moon",
      "Saturn",
      "Jupiter",
      "Mars"
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/samvatsara.js
var require_samvatsara = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/samvatsara.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.samvatsaraNames = void 0;
    exports.samvatsaraNames = [
      "Prabhava",
      "Vibhava",
      "Shukla",
      "Pramoda",
      "Prajapati",
      "Angira",
      "Srimukha",
      "Bhava",
      "Yuva",
      "Dhatru",
      "Ishvara",
      "Bahudhanya",
      "Pramathi",
      "Vikrama",
      "Vrusha",
      "Chitrabhanu",
      "Subhanu",
      "Tarana",
      "Parthiva",
      "Vyaya",
      "Sarvajit",
      "Sarvadhari",
      "Virodhi",
      "Vikriti",
      "Khara",
      "Nandana",
      "Vijaya",
      "Jaya",
      "Manmatha",
      "Durmukha",
      "Hemalamba",
      "Vilambi",
      "Vikari",
      "Sharvari",
      "Plava",
      "Shubhakrit",
      "Shobhakrit",
      "Krodhi",
      "Vishvavasu",
      "Parabhava",
      "Plavanga",
      "Kilaka",
      "Saumya",
      "Sadharana",
      "Virodhikrit",
      "Paridhavi",
      "Pramadicha",
      "Ananda",
      "Rakshasa",
      "Nala",
      "Pingala",
      "Kalayukti",
      "Siddharthi",
      "Raudra",
      "Durmati",
      "Dundubhi",
      "Rudhirodgari",
      "Raktakshi",
      "Krodhana",
      "Akshaya"
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/sankranti.js
var require_sankranti = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/sankranti.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SANKRANTI_NAMES = exports.sankrantiNames = void 0;
    exports.sankrantiNames = [
      "Mesh Sankranti",
      // 0: Aries - Hindu New Year in some traditions
      "Vrishabh Sankranti",
      // 1: Taurus
      "Mithun Sankranti",
      // 2: Gemini
      "Kark Sankranti",
      // 3: Cancer - Summer Solstice region
      "Simha Sankranti",
      // 4: Leo
      "Kanya Sankranti",
      // 5: Virgo
      "Tula Sankranti",
      // 6: Libra - Start of Dakshinayana
      "Vrischik Sankranti",
      // 7: Scorpio
      "Dhanu Sankranti",
      // 8: Sagittarius
      "Makar Sankranti",
      // 9: Capricorn - Most celebrated, start of Uttarayana
      "Kumbh Sankranti",
      // 10: Aquarius
      "Meen Sankranti"
      // 11: Pisces
    ];
    exports.SANKRANTI_NAMES = [
      "Mesha Sankranti",
      // 0 - Aries
      "Vrishabha Sankranti",
      // 1 - Taurus
      "Mithuna Sankranti",
      // 2 - Gemini
      "Karka Sankranti",
      // 3 - Cancer
      "Simha Sankranti",
      // 4 - Leo
      "Kanya Sankranti",
      // 5 - Virgo
      "Tula Sankranti",
      // 6 - Libra
      "Vrishchika Sankranti",
      // 7 - Scorpio
      "Dhanu Sankranti",
      // 8 - Sagittarius
      "Makar Sankranti",
      // 9 - Capricorn
      "Kumbha Sankranti",
      // 10 - Aquarius
      "Meena Sankranti"
      // 11 - Pisces
    ];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/planets.js
var require_planets = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/planets.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.planetOwnSigns = exports.planetDebilitation = exports.planetExaltation = exports.vimshottariDurations = exports.vimshottariLords = void 0;
    exports.vimshottariLords = [
      "Ketu",
      "Venus",
      "Sun",
      "Moon",
      "Mars",
      "Rahu",
      "Jupiter",
      "Saturn",
      "Mercury"
    ];
    exports.vimshottariDurations = [
      7,
      // Ketu
      20,
      // Venus
      6,
      // Sun
      10,
      // Moon
      7,
      // Mars
      18,
      // Rahu
      16,
      // Jupiter
      19,
      // Saturn
      17
      // Mercury
    ];
    exports.planetExaltation = {
      "Sun": 0,
      // Aries
      "Moon": 1,
      // Taurus
      "Mars": 9,
      // Capricorn
      "Mercury": 5,
      // Virgo
      "Jupiter": 3,
      // Cancer
      "Venus": 11,
      // Pisces
      "Saturn": 6,
      // Libra
      "Rahu": 1,
      // Taurus (Standard view)
      "Ketu": 7
      // Scorpio (Standard view)
    };
    exports.planetDebilitation = {
      "Sun": 6,
      // Libra
      "Moon": 7,
      // Scorpio
      "Mars": 3,
      // Cancer
      "Mercury": 11,
      // Pisces
      "Jupiter": 9,
      // Capricorn
      "Venus": 5,
      // Virgo
      "Saturn": 0,
      // Aries
      "Rahu": 7,
      // Scorpio
      "Ketu": 1
      // Taurus
    };
    exports.planetOwnSigns = {
      "Sun": [4],
      // Leo
      "Moon": [3],
      // Cancer
      "Mars": [0, 7],
      // Aries, Scorpio
      "Mercury": [2, 5],
      // Gemini, Virgo
      "Jupiter": [8, 11],
      // Sagittarius, Pisces
      "Venus": [1, 6],
      // Taurus, Libra
      "Saturn": [9, 10]
      // Capricorn, Aquarius
      // Rahu/Ketu co-lordship often debated, omitting for now
    };
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/festival-configs.js
var require_festival_configs = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/festival-configs.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MULTI_DAY_FESTIVALS = exports.FESTIVAL_KALA_RULES = exports.SOLAR_FESTIVALS = void 0;
    exports.SOLAR_FESTIVALS = {
      // Capricorn (Makar) - Rashi 9
      9: [
        {
          // Lohri: the evening/night BEFORE Makar Sankranti — Punjabi bonfire festival
          name: "Lohri",
          type: "single",
          dayOffset: -1,
          regional: ["Punjab", "Haryana", "North"],
          description: "Punjabi bonfire festival on the eve of Makar Sankranti \u2014 sesame-jaggery sweets, puffed rice and popcorn (revdi, gajak) tossed into bonfire; songs and folk dances"
        },
        {
          name: "Makar Sankranti",
          type: "span",
          spanDays: 4,
          // Bhogi is the day before Sankranti; Mattu and Kaanum Pongal follow it.
          spanStartOffset: -1,
          dayNames: ["Bhogi", "Makar Sankranti (Thai Pongal)", "Mattu Pongal", "Kaanum Pongal"],
          regional: ["South", "Maharashtra", "Gujarat", "Punjab"],
          description: "Harvest festival marking Sun's northward journey"
        }
      ],
      // Leo (Simha) - Rashi 4
      4: [
        {
          name: "Onam (Simha Sankranti)",
          type: "single",
          regional: ["Kerala"],
          description: "Kerala harvest festival \u2014 Thiruvonam"
        }
      ],
      // Aries (Mesha) - Rashi 0
      0: [
        {
          name: "Vishu",
          type: "single",
          regional: ["Kerala", "Malayalam"],
          description: "Malayalam New Year"
        },
        {
          name: "Tamil Puthandu",
          type: "single",
          regional: ["Tamil Nadu"],
          description: "Tamil New Year"
        },
        {
          name: "Vaisakhi / Baisakhi",
          type: "single",
          regional: ["Punjab", "North"],
          description: "Punjabi New Year and harvest festival"
        }
      ]
    };
    exports.FESTIVAL_KALA_RULES = [
      // --- Monthly vrats ---
      {
        name: "Pradosham (Shukla)",
        masaIndex: "any",
        tithi: 13,
        kala: "pradosh",
        pick: "most-later",
        adhikaAllowed: true,
        timingName: "Pradosh Puja",
        source: 'Drik Panchang Pradosh Vrat: observed on the day Trayodashi prevails during Pradosh Kala (after sunset). Dharma Sindhu 1.19.1: "dinadvaye prado\u1E63avy\u0101ptau s\u0101myena tadekade\u015Baspar\u015Be v\u0101 uttar\u0101; vai\u1E63amye\u1E47aikade\u015Baspar\u015Be tad\u0101dhikyavat\u012B p\u016Brv\u0101pi gr\u0101hy\u0101" \u2014 both days equally \u2192 the later day, otherwise the day with more (Drik New York 2027-08-14, London 2022-06-26, Edmonton 2021-06-07)'
      },
      {
        name: "Pradosham (Krishna)",
        masaIndex: "any",
        tithi: 28,
        kala: "pradosh",
        pick: "most-later",
        adhikaAllowed: true,
        timingName: "Pradosh Puja",
        source: "Drik Panchang Pradosh Vrat: observed on the day Trayodashi prevails during Pradosh Kala; Dharma Sindhu 1.19.1 \u2014 both days equally \u2192 the later day (Drik Johannesburg 2022-01-15)"
      },
      {
        name: "Sankashti Chaturthi",
        masaIndex: "any",
        tithi: 19,
        kala: "moonrise",
        adhikaAllowed: true,
        timingName: "Moonrise (Chandrodaya)",
        source: "Drik Panchang Sankashti Chaturthi: the fast is kept on the day Krishna Chaturthi prevails at moonrise (Chandrodaya-vyapini); Nirnaya Sindhu, Sankashta-chaturthi"
      },
      {
        name: "Sakat Chauth (Sankashti)",
        masaIndex: 9,
        tithi: 19,
        kala: "moonrise",
        timingName: "Moonrise (Chandrodaya)",
        source: "Drik Panchang Sakat Chauth (Magha Sankashti): Chandrodaya-vyapini Chaturthi"
      },
      {
        name: "Karwa Chauth",
        masaIndex: 6,
        tithi: 19,
        kala: "moonrise",
        timingName: "Moonrise (Chandrodaya)",
        source: "Karwa Chauth is the Kartika (Purnimanta) Sankashti: the fast ends at moonrise, so Chandrodaya-vyapini Chaturthi; Drik Panchang lists it with Vakratunda Sankashti (2026-10-29, 2027-10-18 New Delhi)"
      },
      // --- Annual festivals ---
      { name: "Ugadi / Gudi Padwa", masaIndex: 0, tithi: 1, kala: "sunrise", source: "Drik Bangkok 2026-03-19" },
      { name: "Hartalika Teej", masaIndex: 5, tithi: 3, kala: "sunrise", source: "Drik Bengaluru 2029-09-10" },
      { name: "Purnima", masaIndex: 11, tithi: 15, kala: "sunrise", adhikaAllowed: true, source: "Drik New Delhi 2028-03-10" },
      { name: "Jagaddhatri Puja", masaIndex: 7, tithi: 9, kala: "sunrise", source: "Drik Ranchi 2026-11-18 vs Visakhapatnam 11-19" },
      {
        name: "Dhanteras (Dhanatrayodashi)",
        masaIndex: 6,
        tithi: 28,
        kala: "pradosh",
        pick: "most-later",
        timingName: "Dhanteras Puja",
        source: "Trayodashi during Pradosh, as for Krishna Pradosham. Drik Honolulu 2026-11-06"
      },
      {
        name: "Anant Chaturdashi",
        masaIndex: 5,
        tithi: 14,
        kala: "pratah",
        pick: "last-full",
        neither: "earlier",
        source: "Drik Honolulu 2026-09-24 vs Los Angeles 09-25: Chaturdashi must last through Pratah on the second day"
      },
      {
        name: "Ganesh Visarjan",
        masaIndex: 5,
        tithi: 14,
        kala: "pratah",
        pick: "last-full",
        neither: "earlier",
        source: "Observed on Anant Chaturdashi"
      },
      {
        name: "Skanda Sashti (Kanda Sashti)",
        masaIndex: 7,
        tithi: 6,
        kala: "sayahna",
        pick: "first",
        source: "Panchami joined with Shashthi before sunset: Drik New York 2026-11-14 and Auckland 11-15"
      },
      {
        name: "Rama Navami",
        masaIndex: 0,
        tithi: 9,
        kala: "madhyahna",
        pick: "later",
        timingName: "Rama Navami Puja",
        source: `Drik Panchang Rama Navami: Madhyahna Muhurat (Smarta). Dharma Sindhu: "p\u016Brvedyur eva madhy\u0101hne sattve saiva gr\u0101hy\u0101; dinadvaye madhy\u0101hnavy\u0101pt\u0101v avy\u0101ptau v\u0101 par\u0101; a\u1E63\u1E6Dam\u012Bviddh\u0101y\u0101 ni\u1E63edh\u0101t" \u2014 the Ashtami-joined day only if Navami holds its Madhyahna and not the next day's. Drik counts the next day's Madhyahna from one ghati (Delhi 2029-04-23: 44 vs 28 min; Vancouver 2021-04-20: 142 vs 18 min; New York 2023-03-30)`
      },
      {
        name: "Ganesh Chaturthi",
        masaIndex: 5,
        tithi: 4,
        kala: "madhyahna",
        timingName: "Ganesha Puja",
        source: 'Drik Panchang Ganesh Chaturthi: "Ganesh Puja is preferred during Madhyahna as it is believed that Lord Ganesh was born during Madhyahna Kala"; the day whose Madhyahna holds more Chaturthi \u2014 the "vai\u1E63amye\u1E47a vy\u0101pt\u0101v adhikavy\u0101pin\u012B" view in Dharma Sindhu (Sydney 2026-09-15: 95 min vs 85 min the day before; Chicago 2030-09-01)'
      },
      {
        name: "Kali Puja (Shyama Puja)",
        masaIndex: 6,
        tithi: 30,
        kala: "nishita",
        timingName: "Kali Puja Nishita Time",
        source: 'Drik Panchang Bengal Kali Puja: "For Kali Puja, the day when Amavasya prevails during midnight is considered while for Lakshmi Puja the day when Amavasya prevails during Pradosh is considered" (2026-11-08 Houston: Nishita fully in Amavasya)'
      },
      {
        name: "Ganga Saptami",
        masaIndex: 1,
        tithi: 7,
        kala: "madhyahna",
        pick: "yugma",
        timingName: "Ganga Saptami Madhyahna Muhurat",
        source: 'Drik Panchang Ganga Saptami: "whether Saptami prevails during midday on both days or none of the days, or if Saptami occurs even partially on the day of Shashthi \u2026 Shashthi-Viddha Saptami should be observed \u2026 according to Yugma Vakya"; Dharma Sindhu: "saptam\u012B karmam\u0101tre \u1E63a\u1E63\u1E6Dh\u012Byutaiva gr\u0101hy\u0101". Drik takes the next day when its Madhyahna alone is full (New Delhi 2023-04-27) or alone holds Saptami (New York 2027-05-12)'
      },
      {
        name: "Sita Navami (Janaki Jayanti)",
        masaIndex: 1,
        tithi: 9,
        kala: "madhyahna",
        pick: "later-unless-full",
        timingName: "Sita Navami Madhyahna Muhurat",
        source: "Drik Panchang Sita Navami: Madhyahna Muhurat. Inferred from Drik dates: the Ashtami-joined day only when Navami fills its Madhyahna and misses the next day's (New Delhi 2024-05-16), otherwise the next day (New York 2027-05-14, Kolkata 2030-05-12, London 2023-04-29)"
      },
      {
        name: "Kurma Jayanti",
        masaIndex: 1,
        tithi: 15,
        kala: "sayahna",
        pick: "later",
        timingName: "Kurma Jayanti Muhurat",
        source: `Dharma Sindhu: "vai\u015B\u0101khap\u016Br\u1E47im\u0101y\u0101\u1E43 s\u0101ya\u1E43 k\u016Brmotpatti\u1E25 \u2026 tattatk\u0101lavy\u0101pinyo gr\u0101hy\u0101\u1E25" \u2014 Sayahna-vyapini Purnima; both days or neither \u2192 the later day, as for Narasimha Jayanti. Drik Panchang Kurma Jayanti muhurat is the Sayahna; Drik counts the later day's Sayahna from one ghati (Kolkata 2027-05-20: 128 vs 57 min; Bengaluru 2027-05-19: 153 vs 23 min; London 2023-05-05)`
      },
      {
        name: "Vyasa Puja",
        masaIndex: 3,
        tithi: 15,
        kala: "pratah",
        pick: "last-full",
        neither: "earlier",
        source: "Inferred from Drik Panchang dates: the Udaya-Purnima day if Purnima lasts the first three muhurtas (1/5 of the daytime) after its sunrise, otherwise the day before; Guru Purnima stays on the Udaya day (Mumbai 2021-07-23 vs Guru Purnima 07-24; Kolkata 2021-07-24; New York 2027-07-18)"
      },
      {
        name: "Vamana Jayanti",
        masaIndex: 5,
        tithi: 12,
        kala: "madhyahna",
        pick: "midpoint",
        timingName: "Vamana Jayanti Madhyahna",
        source: "Dharma Sindhu: Vamana was born at midday. Inferred from Drik Panchang dates: the Ekadashi-joined day when Dwadashi prevails at the middle of its Madhyahna, else the next day (London 2029-09-18; Tokyo 2030-09-09; New York 2027-09-11)"
      },
      {
        name: "Purnima Shraddha",
        masaIndex: 5,
        tithi: 15,
        kala: "aparahna",
        neither: "earlier",
        timingName: "Aparahna Kaal (Shraddha)",
        source: 'Dharma Sindhu: "p\u0101rva\u1E47e tv apar\u0101h\u1E47avy\u0101pin\u012B gr\u0101hy\u0101; dinadvaye tadvy\u0101ptau tadaspar\u015Be v\u0101\u1E43\u015Bata\u1E25 samavy\u0101ptau v\u0101 p\u016Brv\u0101; vi\u1E63amavy\u0101ptau tv adhik\u0101 gr\u0101hy\u0101 \u2026 sak\u1E5Bn mah\u0101laye ca" \u2014 Aparahna-vyapini tithi; both days full, equal or neither \u2192 the earlier day, otherwise the day with more; Drik Panchang Pitru Paksha: Parvan Shraddha until the end of Aparahna Kala'
      },
      {
        name: "Sarva Pitru Amavasya (Mahalaya)",
        masaIndex: 5,
        tithi: 30,
        kala: "aparahna",
        neither: "earlier",
        timingName: "Aparahna Kaal (Shraddha)",
        source: "Shraddha rule as for Purnima Shraddha (Dharma Sindhu). Drik dates: New Delhi 2027-09-29 (143 vs 0 min), New York 2025-09-21 (102 vs 112 min), New York 2024-10-01 (full vs 54 min), Toronto 2028-09-17 (neither \u2192 the earlier day)"
      },
      {
        name: "Bhishma Ashtami",
        masaIndex: 10,
        tithi: 8,
        kala: "madhyahna",
        timingName: "Madhyahna Time",
        source: "Drik Panchang Bhishma Ashtami: Madhyahna Time for Ekoddishta Shraddha; the day whose Madhyahna holds more Ashtami, near-equal \u2192 the earlier day (Kolkata, Bengaluru and Chennai 2028-02-04; New Delhi 2028-02-03; Mumbai 2029-01-22)"
      },
      {
        name: "Rishi Panchami",
        masaIndex: 5,
        tithi: 5,
        kala: "madhyahna",
        pick: "yugma",
        timingName: "Rishi Panchami Puja",
        source: "Drik Panchang Rishi Panchami: Puja Muhurat in Madhyahna. Dharma Sindhu: Panchami is Chaturthi-joined (yugma) and Rishi Panchami Madhyahna-vyapini \u2014 the earlier day unless only the next day's Madhyahna holds Panchami or is alone full (Kolkata 2027-09-04: 24 vs 58 min; Mumbai 2023-09-20; Chicago 2031-09-20)"
      },
      {
        name: "Kalki Jayanti",
        masaIndex: 4,
        tithi: 6,
        kala: "sayahna",
        pick: "later",
        timingName: "Kalki Jayanti Muhurat",
        source: 'Dharma Sindhu: "\u015Br\u0101va\u1E47a\u015Bukla\u1E63a\u1E63\u1E6Dhy\u0101\u1E43 s\u0101ya\u1E43 kalkir j\u0101ta\u1E25" \u2014 Sayahna-vyapini Shashthi, both days or neither \u2192 the later day; Drik Panchang Kalki Jayanti muhurat is the Sayahna. Drik counts a Sayahna from one ghati (Bengaluru 2029-08-15: 20 min the day before; Dubai 2026-08-17: 5 min the day after; New Delhi 2026-08-18)'
      },
      {
        name: "Kokila Vrat",
        masaIndex: 3,
        tithi: 15,
        kala: "pradosh",
        pick: "most-later",
        timingName: "Kokila Vrat Pradosh Puja",
        source: "Drik Panchang Kokila Vrat: Pradosh Puja Muhurat \u2014 Pradosh-vyapini Ashadha Purnima (Dharma Sindhu 2, Ashadha); both days fully in Purnima \u2192 the later day, as for Pradosh Vrat (Bengaluru and Lucknow 2027-07-18)"
      },
      {
        name: "Sharad Purnima",
        masaIndex: 6,
        tithi: 15,
        kala: "nishita",
        timingName: "Kojagara Nishita Puja",
        source: "Drik Panchang Sharad Purnima / Kojagara Puja: Nishita Kala puja on the night Purnima prevails at midnight (Nirnaya Sindhu: Kojagara is Nishitha-vyapini)"
      },
      {
        name: "Kojagara Puja",
        masaIndex: 6,
        tithi: 15,
        kala: "nishita",
        timingName: "Kojagara Nishita Puja",
        source: "Drik Panchang Kojagara Puja: Nishita Kala \u2014 Nishitha-vyapini Ashwina Purnima (Nirnaya Sindhu)"
      },
      {
        name: "Dattatreya Jayanti",
        masaIndex: 8,
        tithi: 15,
        kala: "pradosh",
        timingName: "Dattatreya Puja",
        source: "Dattatreya was born at Pradosh on Margashirsha Purnima; Drik Panchang observes Pradosh-vyapini Purnima (Dharma Sindhu)"
      },
      {
        name: "Kalabhairav Jayanti",
        masaIndex: 7,
        tithi: 23,
        kala: "pradosh",
        pick: "ratri",
        timingName: "Kalabhairav Puja",
        source: 'Drik Panchang Kalabhairav Jayanti: "due to its being Ratri fast, the Ratri Vyapini Ashtami should be observed"; Dharma Sindhu 1.14.1 (Pradosha-vyapini per the Kaustubha). Inferred from Drik dates: of the days whose Pradosh Ashtami touches, the one with more Ashtami in the first 2/5 of the night (New Delhi 2024-11-22, 2025-11-12, 2026-12-01; Kolkata 2027-11-20; London 2023-12-04)'
      },
      {
        name: "Akshaya Navami (Amla Navami)",
        masaIndex: 7,
        tithi: 9,
        kala: "purvahna",
        timingName: "Akshaya Navami Purvahna",
        source: "Drik Panchang Akshaya Navami: puja in the Purvahna \u2014 Purvahna-vyapini Navami (2026-11-18 Kolkata: Navami begins just after sunrise on an Ashtami-Udaya day)"
      },
      {
        name: "Ahoi Ashtami",
        masaIndex: 6,
        tithi: 23,
        kala: "pradosh",
        pick: "first",
        timingName: "Ahoi Ashtami Puja (Sandhya)",
        source: "Drik Panchang Ahoi Ashtami: puja at Sandhya / star-rise \u2014 the first day whose Pradosh holds Ashtami (2026-11-01 New Delhi: Ashtami from 14:52, a Saptami-Udaya day; New York 2028-10-10, Auckland 2021-10-28, Mountain View 2022-10-16)"
      },
      {
        name: "Durva Ashtami",
        masaIndex: 5,
        tithi: 8,
        kala: "sandhya",
        pick: "first-full",
        source: 'Drik Panchang Durva Ashtami: "Purva Viddha Time" from the start of Ashtami to sunset; Dharma Sindhu: "bh\u0101dra\u015Bukl\u0101\u1E63\u1E6Dam\u012B d\u016Brv\u0101\u1E63\u1E6Dam\u012B s\u0101 p\u016Brv\u0101 gr\u0101hy\u0101"; Nirnaya Sindhu keeps it Saptami-joined. Drik takes the Saptami day when Ashtami holds the last two muhurtas before its sunset (New Delhi 2030-09-04: 131 min; Kolkata 2030-09-05: 83 min; New Delhi 2026-09-18)'
      },
      {
        name: "Upang Lalita Vrat",
        masaIndex: 6,
        tithi: 5,
        kala: "madhyahna",
        source: "Inferred from Drik Panchang dates: 2028-09-22 Bengaluru (Panchami 10:15 \u2192 08:12 next day; the Panchami-Madhyahna day, not the Udaya day)"
      },
      {
        name: "Vat Purnima",
        masaIndex: 2,
        tithi: 15,
        kala: "madhyahna",
        source: "Inferred from Drik Panchang dates: 2028-06-06 Bengaluru (Purnima 12:29 \u2192 11:38 next day; the Chaturdashi-viddha day whose Madhyahna holds more Purnima \u2014 yugma rule 14/15, Dharma Sindhu)"
      },
      {
        name: "Sheetala Ashtami (Basoda)",
        masaIndex: 11,
        tithi: 23,
        kala: "sandhya",
        pick: "last-full",
        source: "Inferred from Drik Panchang dates: the last day whose final two muhurtas before sunset lie in Ashtami, else the Udaya day (New Delhi 2027-03-30, 2028-03-17; Kolkata 2028-03-18; New York 2021-04-04); Dharma Sindhu 1.14.1: a Krishna-paksha vrata Ashtami is preferably the earlier (Saptami-joined) day"
      },
      {
        name: "Vat Savitri Vrat",
        masaIndex: 1,
        tithi: 30,
        kala: "madhyahna",
        source: "Drik Panchang Vat Savitri Vrat: Madhyahna-vyapini Jyeshtha (Purnimanta) Amavasya = Amanta Vaishakha Amavasya; Dharma Sindhu"
      },
      {
        name: "Narasimha Jayanti",
        masaIndex: 1,
        tithi: 14,
        kala: "sayahna",
        source: "Drik Panchang Narasimha Jayanti: Sayahna-vyapini Vaishakha Shukla Chaturdashi (Lord Narasimha appeared at sunset); Narasimha Purana"
      },
      {
        name: "Dev Diwali",
        masaIndex: 7,
        tithi: 15,
        kala: "pradosh",
        timingName: "Dev Diwali Pradosh Muhurat",
        source: "Drik Panchang Dev Diwali: Pradosh-vyapini Kartika Purnima (Deepotsav at Varanasi ghats); Skanda Purana"
      }
    ];
    exports.MULTI_DAY_FESTIVALS = {
      // Navaratri: Ashwina Shukla Prathama (1) to Navami (9) - 9 days
      "navaratri": {
        name: "Navaratri",
        masaIndex: 6,
        // Ashwina
        startTithi: 1,
        // Shukla Prathama
        endTithi: 9,
        // Shukla Navami
        spanDays: 9,
        dailyNames: [
          "Ghatasthapana (Day 1)",
          "Dwitiya (Day 2)",
          "Tritiya (Day 3)",
          "Chaturthi (Day 4)",
          "Panchami (Day 5)",
          "Shashthi (Day 6)",
          "Saptami (Day 7)",
          "Durga Ashtami (Day 8)",
          "Maha Navami (Day 9)"
        ],
        description: "Nine nights of Durga worship"
      },
      // Ganesh Utsav: Bhadrapada Shukla Chaturthi (4) to Chaturdashi (14) - 10 days
      "ganesh_utsav": {
        name: "Ganesh Utsav",
        masaIndex: 5,
        // Bhadrapada
        startTithi: 4,
        // Shukla Chaturthi
        endTithi: 14,
        // Shukla Chaturdashi
        spanDays: 10,
        dailyNames: [
          "Ganesh Chaturthi (Day 1)",
          "Ganesh Panchami (Day 2)",
          "Shashthi (Day 3)",
          "Saptami (Day 4)",
          "Ashtami (Day 5)",
          "Navami (Day 6)",
          "Dashami (Day 7)",
          "Ekadashi (Day 8)",
          "Dwadashi (Day 9)",
          "Anant Chaturdashi (Day 10)"
        ],
        description: "Ten days of Ganesha celebration"
      },
      // Chaitra Navratri: Chaitra Shukla Prathama (1) to Navami (9) - 9 days
      "chaitra_navaratri": {
        name: "Chaitra Navratri",
        masaIndex: 0,
        // Chaitra
        startTithi: 1,
        // Shukla Prathama
        endTithi: 9,
        // Shukla Navami
        spanDays: 9,
        dailyNames: [
          "Chaitra Navratri Day 1 (Ghatasthapana)",
          "Chaitra Navratri Day 2 (Brahmacharini)",
          "Chaitra Navratri Day 3 (Chandraghanta)",
          "Chaitra Navratri Day 4 (Kushmanda)",
          "Chaitra Navratri Day 5 (Skandamata)",
          "Chaitra Navratri Day 6 (Katyayani)",
          "Chaitra Navratri Day 7 (Kaalratri)",
          "Chaitra Navratri Day 8 (Mahagauri)",
          "Chaitra Navratri Day 9 (Siddhidatri / Rama Navami)"
        ],
        description: "Nine nights of Goddess worship in Chaitra"
      },
      // Pitru Paksha: Bhadrapada Purnima (15) to Amavasya (30) - 15 days
      "pitru_paksha": {
        name: "Pitru Paksha",
        masaIndex: 5,
        // Bhadrapada
        startTithi: 16,
        // Krishna Prathama (after Purnima)
        endTithi: 30,
        // Amavasya
        spanDays: 15,
        dailyNames: [
          "Prathama Shraddha (Day 1)",
          "Dwitiya Shraddha (Day 2)",
          "Tritiya Shraddha (Day 3)",
          "Chaturthi Shraddha (Day 4)",
          "Panchami Shraddha (Day 5)",
          "Shashthi Shraddha (Day 6)",
          "Saptami Shraddha (Day 7)",
          "Ashtami Shraddha (Day 8)",
          "Navami Shraddha (Day 9)",
          "Dashami Shraddha (Day 10)",
          "Ekadashi Shraddha (Day 11)",
          "Dwadashi Shraddha (Day 12)",
          "Trayodashi Shraddha (Day 13)",
          "Chaturdashi Shraddha (Day 14)",
          "Sarva Pitru Amavasya (Day 15)"
        ],
        description: "Fifteen days of ancestor worship"
      }
    };
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/data/index.js
var require_data = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/data/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_karanas(), exports);
    __exportStar(require_yogas(), exports);
    __exportStar(require_tithis(), exports);
    __exportStar(require_nakshatras(), exports);
    __exportStar(require_rashis(), exports);
    __exportStar(require_masa(), exports);
    __exportStar(require_vara(), exports);
    __exportStar(require_samvatsara(), exports);
    __exportStar(require_sankranti(), exports);
    __exportStar(require_planets(), exports);
    __exportStar(require_festival_configs(), exports);
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/constants.js
var require_constants = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/constants.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_data(), exports);
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/tithi.js
var require_tithi = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/tithi.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTithi = getTithi;
    exports.getPaksha = getPaksha;
    var masa_1 = require_masa();
    function getTithi(sunLon, moonLon) {
      let longitudeDifference = moonLon - sunLon;
      if (longitudeDifference < 0) {
        longitudeDifference += 360;
      }
      return Math.floor(longitudeDifference / 12);
    }
    function getPaksha(tithi) {
      return tithi >= 0 && tithi <= 14 ? masa_1.pakshaNames[0] : masa_1.pakshaNames[1];
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/nakshatra.js
var require_nakshatra = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/nakshatra.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getNakshatra = getNakshatra;
    exports.getNakshatraPada = getNakshatraPada;
    exports.getSunNakshatra = getSunNakshatra;
    var nakshatras_1 = require_nakshatras();
    function getNakshatra(moonLon) {
      return Math.floor(moonLon * 3 / 40);
    }
    function getNakshatraPada(moonLon) {
      const totalPadas = Math.floor(moonLon * 3 / 10);
      return totalPadas % 4 + 1;
    }
    function getSunNakshatra(sunLon) {
      const index = getNakshatra(sunLon);
      const pada = getNakshatraPada(sunLon);
      return {
        index,
        name: nakshatras_1.nakshatraNames[index],
        pada
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/yoga.js
var require_yoga = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/yoga.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getYoga = getYoga;
    function getYoga(sunLonSidereal, moonLonSidereal) {
      const totalLongitude = (sunLonSidereal + moonLonSidereal) % 360;
      return Math.floor(totalLongitude / (13 + 1 / 3)) % 27;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/karana.js
var require_karana = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/karana.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getKarana = getKarana;
    var karanas_1 = require_karanas();
    function getKarana(sunLon, moonLon) {
      let longitudeDifference = moonLon - sunLon;
      if (longitudeDifference < 0) {
        longitudeDifference += 360;
      }
      const karanaIndexAbs = Math.floor(longitudeDifference / 6);
      if (karanaIndexAbs === 0) {
        return "Kimstughna";
      }
      if (karanaIndexAbs === 57) {
        return "Shakuni";
      }
      if (karanaIndexAbs === 58) {
        return "Chatushpada";
      }
      if (karanaIndexAbs === 59) {
        return "Naga";
      }
      const repeatingIndex = (karanaIndexAbs - 1) % 7;
      return karanas_1.repeatingKaranaNames[repeatingIndex];
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/rashi.js
var require_rashi = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/rashi.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getRashi = getRashi;
    var rashis_1 = require_rashis();
    function getRashi(lon) {
      const index = Math.floor(lon / 30);
      const safeIndex = index % 12;
      return {
        index: safeIndex,
        name: rashis_1.rashiNames[safeIndex]
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/ayana-ritu.js
var require_ayana_ritu = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/ayana-ritu.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAyana = getAyana;
    exports.getRitu = getRitu;
    var masa_1 = require_masa();
    function getAyana(sunLon) {
      if (sunLon >= 90 && sunLon < 270) {
        return masa_1.ayanaNames[1];
      } else {
        return masa_1.ayanaNames[0];
      }
    }
    function getRitu(sunLon) {
      if (sunLon >= 330 || sunLon < 30)
        return masa_1.rituNames[0];
      if (sunLon >= 30 && sunLon < 90)
        return masa_1.rituNames[1];
      if (sunLon >= 90 && sunLon < 150)
        return masa_1.rituNames[2];
      if (sunLon >= 150 && sunLon < 210)
        return masa_1.rituNames[3];
      if (sunLon >= 210 && sunLon < 270)
        return masa_1.rituNames[4];
      return masa_1.rituNames[5];
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/panchak.js
var require_panchak = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/panchak.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPanchak = getPanchak;
    var nakshatras_1 = require_nakshatras();
    var panchakNakshatras = [22, 23, 24, 25, 26];
    var panchakTypesByVara = {
      0: {
        type: "Roga Panchak",
        description: "Avoid starting medical treatments, surgeries, and health-related decisions."
      },
      1: {
        type: "Raja Panchak",
        description: "Generally considered auspicious for government dealings and property."
      },
      2: {
        type: "Agni Panchak",
        description: "Avoid fire-related ceremonies, roof construction, and inflammable materials."
      },
      5: {
        type: "Chora Panchak",
        description: "Avoid long travel, valuable transactions, and leaving valuables unattended."
      },
      6: {
        type: "Mrityu Panchak",
        description: "Avoid funerals, death-related ceremonies, and starting long journeys."
      }
    };
    var defaultPanchak = {
      type: "Panchak",
      description: "General Panchak. Avoid wood gathering, bed making, roof casting, southern travel, and cremation."
    };
    function getPanchak(moonNakshatraIndex, vara = 0, pada = -1) {
      let inPanchakRange = panchakNakshatras.includes(moonNakshatraIndex);
      if (inPanchakRange && moonNakshatraIndex === 22 && pada >= 1 && pada <= 2) {
        inPanchakRange = false;
      }
      if (!inPanchakRange) {
        return {
          isPanchak: false,
          nakshatra: moonNakshatraIndex,
          nakshatraName: nakshatras_1.nakshatraNames[moonNakshatraIndex],
          type: "None",
          description: "No Panchak - all activities permitted"
        };
      }
      const safeVara = vara < 0 || vara > 6 || isNaN(vara) ? 0 : Math.floor(vara);
      const info = panchakTypesByVara[safeVara] || defaultPanchak;
      return {
        isPanchak: true,
        nakshatra: moonNakshatraIndex,
        nakshatraName: nakshatras_1.nakshatraNames[moonNakshatraIndex],
        type: info.type,
        description: info.description
      };
    }
  }
});

// node_modules/astronomy-engine/astronomy.js
var require_astronomy = __commonJS({
  "node_modules/astronomy-engine/astronomy.js"(exports) {
    "use strict";
    /**
        @preserve

        Astronomy library for JavaScript (browser and Node.js).
        https://github.com/cosinekitty/astronomy

        MIT License

        Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

        Permission is hereby granted, free of charge, to any person obtaining a copy
        of this software and associated documentation files (the "Software"), to deal
        in the Software without restriction, including without limitation the rights
        to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
        copies of the Software, and to permit persons to whom the Software is
        furnished to do so, subject to the following conditions:

        The above copyright notice and this permission notice shall be included in all
        copies or substantial portions of the Software.

        THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
        IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
        FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
        AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
        LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
        OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
        SOFTWARE.
    */
    /**
     * @fileoverview Astronomy calculation library for browser scripting and Node.js.
     * @author Don Cross <cosinekitty@gmail.com>
     * @license MIT
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GeoEmbState = exports.GeoMoonState = exports.EclipticGeoMoon = exports.GeoMoon = exports.Ecliptic = exports.ObserverGravity = exports.VectorObserver = exports.ObserverState = exports.ObserverVector = exports.Equator = exports.SunPosition = exports.Observer = exports.Horizon = exports.EclipticCoordinates = exports.HorizontalCoordinates = exports.MakeRotation = exports.RotationMatrix = exports.EquatorialCoordinates = exports.Spherical = exports.StateVector = exports.Vector = exports.SiderealTime = exports.Libration = exports.LibrationInfo = exports.CalcMoonCount = exports.e_tilt = exports.MakeTime = exports.AstroTime = exports.SetDeltaTFunction = exports.DeltaT_JplHorizons = exports.DeltaT_EspenakMeeus = exports.PlanetOrbitalPeriod = exports.DefineStar = exports.Body = exports.AngleBetween = exports.MassProduct = exports.CALLISTO_RADIUS_KM = exports.GANYMEDE_RADIUS_KM = exports.EUROPA_RADIUS_KM = exports.IO_RADIUS_KM = exports.JUPITER_MEAN_RADIUS_KM = exports.JUPITER_POLAR_RADIUS_KM = exports.JUPITER_EQUATORIAL_RADIUS_KM = exports.RAD2HOUR = exports.RAD2DEG = exports.HOUR2RAD = exports.DEG2RAD = exports.AU_PER_LY = exports.KM_PER_AU = exports.C_AUDAY = void 0;
    exports.VectorFromHorizon = exports.HorizonFromVector = exports.SphereFromVector = exports.EquatorFromVector = exports.VectorFromSphere = exports.Pivot = exports.IdentityMatrix = exports.CombineRotation = exports.InverseRotation = exports.NextPlanetApsis = exports.SearchPlanetApsis = exports.NextLunarApsis = exports.SearchLunarApsis = exports.Apsis = exports.ApsisKind = exports.SearchPeakMagnitude = exports.SearchMaxElongation = exports.Elongation = exports.ElongationEvent = exports.Seasons = exports.SeasonInfo = exports.HourAngle = exports.SearchHourAngle = exports.HourAngleEvent = exports.SearchAltitude = exports.SearchRiseSet = exports.Atmosphere = exports.AtmosphereInfo = exports.NextMoonQuarter = exports.SearchMoonQuarter = exports.MoonQuarter = exports.SearchMoonPhase = exports.MoonPhase = exports.SearchRelativeLongitude = exports.Illumination = exports.IlluminationInfo = exports.EclipticLongitude = exports.AngleFromSun = exports.PairLongitude = exports.SearchSunLongitude = exports.Search = exports.HelioState = exports.BaryState = exports.GeoVector = exports.BackdatePosition = exports.CorrectLightTravel = exports.HelioDistance = exports.HelioVector = exports.JupiterMoons = exports.JupiterMoonsInfo = void 0;
    exports.GravitySimulator = exports.LagrangePointFast = exports.LagrangePoint = exports.RotationAxis = exports.AxisInfo = exports.NextMoonNode = exports.SearchMoonNode = exports.NodeEventInfo = exports.NodeEventKind = exports.NextTransit = exports.SearchTransit = exports.TransitInfo = exports.NextLocalSolarEclipse = exports.SearchLocalSolarEclipse = exports.LocalSolarEclipseInfo = exports.EclipseEvent = exports.NextGlobalSolarEclipse = exports.SearchGlobalSolarEclipse = exports.NextLunarEclipse = exports.GlobalSolarEclipseInfo = exports.SearchLunarEclipse = exports.LunarEclipseInfo = exports.EclipseKind = exports.Constellation = exports.ConstellationInfo = exports.Rotation_EQD_ECT = exports.Rotation_ECT_EQD = exports.Rotation_GAL_EQJ = exports.Rotation_EQJ_GAL = exports.Rotation_HOR_ECL = exports.Rotation_ECL_HOR = exports.Rotation_ECL_EQD = exports.Rotation_EQD_ECL = exports.Rotation_EQJ_HOR = exports.Rotation_HOR_EQJ = exports.Rotation_HOR_EQD = exports.Rotation_EQD_HOR = exports.Rotation_EQD_EQJ = exports.Rotation_ECT_EQJ = exports.Rotation_EQJ_ECT = exports.Rotation_EQJ_EQD = exports.Rotation_ECL_EQJ = exports.Rotation_EQJ_ECL = exports.RotateState = exports.RotateVector = exports.InverseRefraction = exports.Refraction = void 0;
    exports.C_AUDAY = 173.1446326846693;
    exports.KM_PER_AU = 14959787069098932e-8;
    exports.AU_PER_LY = 63241.07708807546;
    exports.DEG2RAD = 0.017453292519943295;
    exports.HOUR2RAD = 0.26179938779914946;
    exports.RAD2DEG = 57.29577951308232;
    exports.RAD2HOUR = 3.819718634205488;
    exports.JUPITER_EQUATORIAL_RADIUS_KM = 71492;
    exports.JUPITER_POLAR_RADIUS_KM = 66854;
    exports.JUPITER_MEAN_RADIUS_KM = 69911;
    exports.IO_RADIUS_KM = 1821.6;
    exports.EUROPA_RADIUS_KM = 1560.8;
    exports.GANYMEDE_RADIUS_KM = 2631.2;
    exports.CALLISTO_RADIUS_KM = 2410.3;
    var DAYS_PER_TROPICAL_YEAR2 = 365.24217;
    var J20002 = /* @__PURE__ */ new Date("2000-01-01T12:00:00Z");
    var PI22 = 2 * Math.PI;
    var ARC2 = 3600 * (180 / Math.PI);
    var ASEC2RAD2 = 484813681109536e-20;
    var ASEC1802 = 180 * 60 * 60;
    var ASEC3602 = 2 * ASEC1802;
    var ANGVEL2 = 7292115e-11;
    var AU_PER_PARSEC2 = ASEC1802 / Math.PI;
    var SUN_MAG_1AU2 = -0.17 - 5 * Math.log10(AU_PER_PARSEC2);
    var MEAN_SYNODIC_MONTH = 29.530588;
    var SECONDS_PER_DAY2 = 24 * 3600;
    var MILLIS_PER_DAY2 = SECONDS_PER_DAY2 * 1e3;
    var SOLAR_DAYS_PER_SIDEREAL_DAY2 = 0.9972695717592592;
    var SUN_RADIUS_KM2 = 695700;
    var SUN_RADIUS_AU2 = SUN_RADIUS_KM2 / exports.KM_PER_AU;
    var EARTH_FLATTENING2 = 0.996647180302104;
    var EARTH_FLATTENING_SQUARED2 = EARTH_FLATTENING2 * EARTH_FLATTENING2;
    var EARTH_EQUATORIAL_RADIUS_KM2 = 6378.1366;
    var EARTH_EQUATORIAL_RADIUS_AU2 = EARTH_EQUATORIAL_RADIUS_KM2 / exports.KM_PER_AU;
    var EARTH_POLAR_RADIUS_KM2 = EARTH_EQUATORIAL_RADIUS_KM2 * EARTH_FLATTENING2;
    var EARTH_MEAN_RADIUS_KM2 = 6371;
    var EARTH_ATMOSPHERE_KM2 = 88;
    var EARTH_ECLIPSE_RADIUS_KM2 = EARTH_MEAN_RADIUS_KM2 + EARTH_ATMOSPHERE_KM2;
    var MOON_EQUATORIAL_RADIUS_KM2 = 1738.1;
    var MOON_EQUATORIAL_RADIUS_AU2 = MOON_EQUATORIAL_RADIUS_KM2 / exports.KM_PER_AU;
    var MOON_MEAN_RADIUS_KM = 1737.4;
    var MOON_POLAR_RADIUS_KM2 = 1736;
    var MOON_POLAR_RADIUS_AU2 = MOON_POLAR_RADIUS_KM2 / exports.KM_PER_AU;
    var REFRACTION_NEAR_HORIZON2 = 34 / 60;
    var EARTH_MOON_MASS_RATIO2 = 81.30056;
    var SUN_GM2 = 2959122082855911e-19;
    var MERCURY_GM = 4912547451450812e-26;
    var VENUS_GM = 7243452486162703e-25;
    var EARTH_GM2 = 8887692390113509e-25;
    var MARS_GM = 9549535105779258e-26;
    var JUPITER_GM2 = 2825345909524226e-22;
    var SATURN_GM2 = 8459715185680659e-23;
    var URANUS_GM2 = 1292024916781969e-23;
    var NEPTUNE_GM2 = 1524358900784276e-23;
    var PLUTO_GM = 218869976542597e-26;
    var MOON_GM2 = EARTH_GM2 / EARTH_MOON_MASS_RATIO2;
    function MassProduct(body) {
      switch (body) {
        case Body2.Sun:
          return SUN_GM2;
        case Body2.Mercury:
          return MERCURY_GM;
        case Body2.Venus:
          return VENUS_GM;
        case Body2.Earth:
          return EARTH_GM2;
        case Body2.Moon:
          return MOON_GM2;
        case Body2.EMB:
          return EARTH_GM2 + MOON_GM2;
        case Body2.Mars:
          return MARS_GM;
        case Body2.Jupiter:
          return JUPITER_GM2;
        case Body2.Saturn:
          return SATURN_GM2;
        case Body2.Uranus:
          return URANUS_GM2;
        case Body2.Neptune:
          return NEPTUNE_GM2;
        case Body2.Pluto:
          return PLUTO_GM;
        default:
          throw `Do not know mass product for body: ${body}`;
      }
    }
    exports.MassProduct = MassProduct;
    function VerifyBoolean2(b) {
      if (b !== true && b !== false) {
        console.trace();
        throw `Value is not boolean: ${b}`;
      }
      return b;
    }
    function VerifyNumber2(x) {
      if (!Number.isFinite(x)) {
        console.trace();
        throw `Value is not a finite number: ${x}`;
      }
      return x;
    }
    function Frac2(x) {
      return x - Math.floor(x);
    }
    function AngleBetween(a, b) {
      const aa = a.x * a.x + a.y * a.y + a.z * a.z;
      if (Math.abs(aa) < 1e-8)
        throw `AngleBetween: first vector is too short.`;
      const bb = b.x * b.x + b.y * b.y + b.z * b.z;
      if (Math.abs(bb) < 1e-8)
        throw `AngleBetween: second vector is too short.`;
      const dot = (a.x * b.x + a.y * b.y + a.z * b.z) / Math.sqrt(aa * bb);
      if (dot <= -1)
        return 180;
      if (dot >= 1)
        return 0;
      return exports.RAD2DEG * Math.acos(dot);
    }
    exports.AngleBetween = AngleBetween;
    var Body2;
    (function(Body3) {
      Body3["Sun"] = "Sun";
      Body3["Moon"] = "Moon";
      Body3["Mercury"] = "Mercury";
      Body3["Venus"] = "Venus";
      Body3["Earth"] = "Earth";
      Body3["Mars"] = "Mars";
      Body3["Jupiter"] = "Jupiter";
      Body3["Saturn"] = "Saturn";
      Body3["Uranus"] = "Uranus";
      Body3["Neptune"] = "Neptune";
      Body3["Pluto"] = "Pluto";
      Body3["SSB"] = "SSB";
      Body3["EMB"] = "EMB";
      Body3["Star1"] = "Star1";
      Body3["Star2"] = "Star2";
      Body3["Star3"] = "Star3";
      Body3["Star4"] = "Star4";
      Body3["Star5"] = "Star5";
      Body3["Star6"] = "Star6";
      Body3["Star7"] = "Star7";
      Body3["Star8"] = "Star8";
    })(Body2 = exports.Body || (exports.Body = {}));
    var StarList2 = [
      Body2.Star1,
      Body2.Star2,
      Body2.Star3,
      Body2.Star4,
      Body2.Star5,
      Body2.Star6,
      Body2.Star7,
      Body2.Star8
    ];
    var StarTable2 = [
      { ra: 0, dec: 0, dist: 0 },
      { ra: 0, dec: 0, dist: 0 },
      { ra: 0, dec: 0, dist: 0 },
      { ra: 0, dec: 0, dist: 0 },
      { ra: 0, dec: 0, dist: 0 },
      { ra: 0, dec: 0, dist: 0 },
      { ra: 0, dec: 0, dist: 0 },
      { ra: 0, dec: 0, dist: 0 }
    ];
    function GetStar2(body) {
      const index = StarList2.indexOf(body);
      return index >= 0 ? StarTable2[index] : null;
    }
    function UserDefinedStar2(body) {
      const star = GetStar2(body);
      return star && star.dist > 0 ? star : null;
    }
    function DefineStar(body, ra, dec, distanceLightYears) {
      const star = GetStar2(body);
      if (!star)
        throw `Invalid star body: ${body}`;
      VerifyNumber2(ra);
      VerifyNumber2(dec);
      VerifyNumber2(distanceLightYears);
      if (ra < 0 || ra >= 24)
        throw `Invalid right ascension for star: ${ra}`;
      if (dec < -90 || dec > 90)
        throw `Invalid declination for star: ${dec}`;
      if (distanceLightYears < 1)
        throw `Invalid star distance: ${distanceLightYears}`;
      star.ra = ra;
      star.dec = dec;
      star.dist = distanceLightYears * exports.AU_PER_LY;
    }
    exports.DefineStar = DefineStar;
    var PrecessDirection2;
    (function(PrecessDirection3) {
      PrecessDirection3[PrecessDirection3["From2000"] = 0] = "From2000";
      PrecessDirection3[PrecessDirection3["Into2000"] = 1] = "Into2000";
    })(PrecessDirection2 || (PrecessDirection2 = {}));
    var Planet = {
      Mercury: { OrbitalPeriod: 87.969 },
      Venus: { OrbitalPeriod: 224.701 },
      Earth: { OrbitalPeriod: 365.256 },
      Mars: { OrbitalPeriod: 686.98 },
      Jupiter: { OrbitalPeriod: 4332.589 },
      Saturn: { OrbitalPeriod: 10759.22 },
      Uranus: { OrbitalPeriod: 30685.4 },
      Neptune: { OrbitalPeriod: 60189 },
      Pluto: { OrbitalPeriod: 90560 }
    };
    function PlanetOrbitalPeriod(body) {
      if (body in Planet)
        return Planet[body].OrbitalPeriod;
      throw `Unknown orbital period for: ${body}`;
    }
    exports.PlanetOrbitalPeriod = PlanetOrbitalPeriod;
    var vsop2 = {
      Mercury: [
        [
          [
            [4.40250710144, 0, 0],
            [0.40989414977, 1.48302034195, 26087.9031415742],
            [0.050462942, 4.47785489551, 52175.8062831484],
            [0.00855346844, 1.16520322459, 78263.70942472259],
            [0.00165590362, 4.11969163423, 104351.61256629678],
            [34561897e-11, 0.77930768443, 130439.51570787099],
            [7583476e-11, 3.71348404924, 156527.41884944518]
          ],
          [
            [26087.90313685529, 0, 0],
            [0.01131199811, 6.21874197797, 26087.9031415742],
            [0.00292242298, 3.04449355541, 52175.8062831484],
            [75775081e-11, 6.08568821653, 78263.70942472259],
            [19676525e-11, 2.80965111777, 104351.61256629678]
          ]
        ],
        [
          [
            [0.11737528961, 1.98357498767, 26087.9031415742],
            [0.02388076996, 5.03738959686, 52175.8062831484],
            [0.01222839532, 3.14159265359, 0],
            [0.0054325181, 1.79644363964, 78263.70942472259],
            [0.0012977877, 4.83232503958, 104351.61256629678],
            [31866927e-11, 1.58088495658, 130439.51570787099],
            [7963301e-11, 4.60972126127, 156527.41884944518]
          ],
          [
            [0.00274646065, 3.95008450011, 26087.9031415742],
            [99737713e-11, 3.14159265359, 0]
          ]
        ],
        [
          [
            [0.39528271651, 0, 0],
            [0.07834131818, 6.19233722598, 26087.9031415742],
            [0.00795525558, 2.95989690104, 52175.8062831484],
            [0.00121281764, 6.01064153797, 78263.70942472259],
            [21921969e-11, 2.77820093972, 104351.61256629678],
            [4354065e-11, 5.82894543774, 130439.51570787099]
          ],
          [
            [0.0021734774, 4.65617158665, 26087.9031415742],
            [44141826e-11, 1.42385544001, 52175.8062831484]
          ]
        ]
      ],
      Venus: [
        [
          [
            [3.17614666774, 0, 0],
            [0.01353968419, 5.59313319619, 10213.285546211],
            [89891645e-11, 5.30650047764, 20426.571092422],
            [5477194e-11, 4.41630661466, 7860.4193924392],
            [3455741e-11, 2.6996444782, 11790.6290886588],
            [2372061e-11, 2.99377542079, 3930.2096962196],
            [1317168e-11, 5.18668228402, 26.2983197998],
            [1664146e-11, 4.25018630147, 1577.3435424478],
            [1438387e-11, 4.15745084182, 9683.5945811164],
            [1200521e-11, 6.15357116043, 30639.856638633]
          ],
          [
            [10213.28554621638, 0, 0],
            [95617813e-11, 2.4640651111, 10213.285546211],
            [7787201e-11, 0.6247848222, 20426.571092422]
          ]
        ],
        [
          [
            [0.05923638472, 0.26702775812, 10213.285546211],
            [40107978e-11, 1.14737178112, 20426.571092422],
            [32814918e-11, 3.14159265359, 0]
          ],
          [
            [0.00287821243, 1.88964962838, 10213.285546211]
          ]
        ],
        [
          [
            [0.72334820891, 0, 0],
            [0.00489824182, 4.02151831717, 10213.285546211],
            [1658058e-11, 4.90206728031, 20426.571092422],
            [1378043e-11, 1.12846591367, 11790.6290886588],
            [1632096e-11, 2.84548795207, 7860.4193924392],
            [498395e-11, 2.58682193892, 9683.5945811164],
            [221985e-11, 2.01346696541, 19367.1891622328],
            [237454e-11, 2.55136053886, 15720.8387848784]
          ],
          [
            [34551041e-11, 0.89198706276, 10213.285546211]
          ]
        ]
      ],
      Earth: [
        [
          [
            [1.75347045673, 0, 0],
            [0.03341656453, 4.66925680415, 6283.0758499914],
            [34894275e-11, 4.62610242189, 12566.1516999828],
            [3417572e-11, 2.82886579754, 3.523118349],
            [3497056e-11, 2.74411783405, 5753.3848848968],
            [3135899e-11, 3.62767041756, 77713.7714681205],
            [2676218e-11, 4.41808345438, 7860.4193924392],
            [2342691e-11, 6.13516214446, 3930.2096962196],
            [1273165e-11, 2.03709657878, 529.6909650946],
            [1324294e-11, 0.74246341673, 11506.7697697936],
            [901854e-11, 2.04505446477, 26.2983197998],
            [1199167e-11, 1.10962946234, 1577.3435424478],
            [857223e-11, 3.50849152283, 398.1490034082],
            [779786e-11, 1.17882681962, 5223.6939198022],
            [99025e-10, 5.23268072088, 5884.9268465832],
            [753141e-11, 2.53339052847, 5507.5532386674],
            [505267e-11, 4.58292599973, 18849.2275499742],
            [492392e-11, 4.20505711826, 775.522611324],
            [356672e-11, 2.91954114478, 0.0673103028],
            [284125e-11, 1.89869240932, 796.2980068164],
            [242879e-11, 0.34481445893, 5486.777843175],
            [317087e-11, 5.84901948512, 11790.6290886588],
            [271112e-11, 0.31486255375, 10977.078804699],
            [206217e-11, 4.80646631478, 2544.3144198834],
            [205478e-11, 1.86953770281, 5573.1428014331],
            [202318e-11, 2.45767790232, 6069.7767545534],
            [126225e-11, 1.08295459501, 20.7753954924],
            [155516e-11, 0.83306084617, 213.299095438]
          ],
          [
            [6283.0758499914, 0, 0],
            [0.00206058863, 2.67823455808, 6283.0758499914],
            [4303419e-11, 2.63512233481, 12566.1516999828]
          ],
          [
            [8721859e-11, 1.07253635559, 6283.0758499914]
          ]
        ],
        [
          [],
          [
            [0.00227777722, 3.4137662053, 6283.0758499914],
            [3805678e-11, 3.37063423795, 12566.1516999828]
          ]
        ],
        [
          [
            [1.00013988784, 0, 0],
            [0.01670699632, 3.09846350258, 6283.0758499914],
            [13956024e-11, 3.05524609456, 12566.1516999828],
            [308372e-10, 5.19846674381, 77713.7714681205],
            [1628463e-11, 1.17387558054, 5753.3848848968],
            [1575572e-11, 2.84685214877, 7860.4193924392],
            [924799e-11, 5.45292236722, 11506.7697697936],
            [542439e-11, 4.56409151453, 3930.2096962196],
            [47211e-10, 3.66100022149, 5884.9268465832],
            [85831e-11, 1.27079125277, 161000.6857376741],
            [57056e-11, 2.01374292245, 83996.84731811189],
            [55736e-11, 5.2415979917, 71430.69561812909],
            [174844e-11, 3.01193636733, 18849.2275499742],
            [243181e-11, 4.2734953079, 11790.6290886588]
          ],
          [
            [0.00103018607, 1.10748968172, 6283.0758499914],
            [1721238e-11, 1.06442300386, 12566.1516999828]
          ],
          [
            [4359385e-11, 5.78455133808, 6283.0758499914]
          ]
        ]
      ],
      Mars: [
        [
          [
            [6.20347711581, 0, 0],
            [0.18656368093, 5.0503710027, 3340.6124266998],
            [0.01108216816, 5.40099836344, 6681.2248533996],
            [91798406e-11, 5.75478744667, 10021.8372800994],
            [27744987e-11, 5.97049513147, 3.523118349],
            [10610235e-11, 2.93958560338, 2281.2304965106],
            [12315897e-11, 0.84956094002, 2810.9214616052],
            [8926784e-11, 4.15697846427, 0.0172536522],
            [8715691e-11, 6.11005153139, 13362.4497067992],
            [6797556e-11, 0.36462229657, 398.1490034082],
            [7774872e-11, 3.33968761376, 5621.8429232104],
            [3575078e-11, 1.6618650571, 2544.3144198834],
            [4161108e-11, 0.22814971327, 2942.4634232916],
            [3075252e-11, 0.85696614132, 191.4482661116],
            [2628117e-11, 0.64806124465, 3337.0893083508],
            [2937546e-11, 6.07893711402, 0.0673103028],
            [2389414e-11, 5.03896442664, 796.2980068164],
            [2579844e-11, 0.02996736156, 3344.1355450488],
            [1528141e-11, 1.14979301996, 6151.533888305],
            [1798806e-11, 0.65634057445, 529.6909650946],
            [1264357e-11, 3.62275122593, 5092.1519581158],
            [1286228e-11, 3.06796065034, 2146.1654164752],
            [1546404e-11, 2.91579701718, 1751.539531416],
            [1024902e-11, 3.69334099279, 8962.4553499102],
            [891566e-11, 0.18293837498, 16703.062133499],
            [858759e-11, 2.4009381194, 2914.0142358238],
            [832715e-11, 2.46418619474, 3340.5951730476],
            [83272e-10, 4.49495782139, 3340.629680352],
            [712902e-11, 3.66335473479, 1059.3819301892],
            [748723e-11, 3.82248614017, 155.4203994342],
            [723861e-11, 0.67497311481, 3738.761430108],
            [635548e-11, 2.92182225127, 8432.7643848156],
            [655162e-11, 0.48864064125, 3127.3133312618],
            [550474e-11, 3.81001042328, 0.9803210682],
            [55275e-10, 4.47479317037, 1748.016413067],
            [425966e-11, 0.55364317304, 6283.0758499914],
            [415131e-11, 0.49662285038, 213.299095438],
            [472167e-11, 3.62547124025, 1194.4470102246],
            [306551e-11, 0.38052848348, 6684.7479717486],
            [312141e-11, 0.99853944405, 6677.7017350506],
            [293198e-11, 4.22131299634, 20.7753954924],
            [302375e-11, 4.48618007156, 3532.0606928114],
            [274027e-11, 0.54222167059, 3340.545116397],
            [281079e-11, 5.88163521788, 1349.8674096588],
            [231183e-11, 1.28242156993, 3870.3033917944],
            [283602e-11, 5.7688543494, 3149.1641605882],
            [236117e-11, 5.75503217933, 3333.498879699],
            [274033e-11, 0.13372524985, 3340.6797370026],
            [299395e-11, 2.78323740866, 6254.6266625236]
          ],
          [
            [3340.61242700512, 0, 0],
            [0.01457554523, 3.60433733236, 3340.6124266998],
            [0.00168414711, 3.92318567804, 6681.2248533996],
            [20622975e-11, 4.26108844583, 10021.8372800994],
            [3452392e-11, 4.7321039319, 3.523118349],
            [2586332e-11, 4.60670058555, 13362.4497067992],
            [841535e-11, 4.45864030426, 2281.2304965106]
          ],
          [
            [58152577e-11, 2.04961712429, 3340.6124266998],
            [13459579e-11, 2.45738706163, 6681.2248533996]
          ]
        ],
        [
          [
            [0.03197134986, 3.76832042431, 3340.6124266998],
            [0.00298033234, 4.10616996305, 6681.2248533996],
            [0.00289104742, 0, 0],
            [31365539e-11, 4.4465105309, 10021.8372800994],
            [34841e-9, 4.7881254926, 13362.4497067992]
          ],
          [
            [0.00217310991, 6.04472194776, 3340.6124266998],
            [20976948e-11, 3.14159265359, 0],
            [12834709e-11, 1.60810667915, 6681.2248533996]
          ]
        ],
        [
          [
            [1.53033488271, 0, 0],
            [0.1418495316, 3.47971283528, 3340.6124266998],
            [0.00660776362, 3.81783443019, 6681.2248533996],
            [46179117e-11, 4.15595316782, 10021.8372800994],
            [8109733e-11, 5.55958416318, 2810.9214616052],
            [7485318e-11, 1.77239078402, 5621.8429232104],
            [5523191e-11, 1.3643630377, 2281.2304965106],
            [382516e-10, 4.49407183687, 13362.4497067992],
            [2306537e-11, 0.09081579001, 2544.3144198834],
            [1999396e-11, 5.36059617709, 3337.0893083508],
            [2484394e-11, 4.9254563992, 2942.4634232916],
            [1960195e-11, 4.74249437639, 3344.1355450488],
            [1167119e-11, 2.11260868341, 5092.1519581158],
            [1102816e-11, 5.00908403998, 398.1490034082],
            [899066e-11, 4.40791133207, 529.6909650946],
            [992252e-11, 5.83861961952, 6151.533888305],
            [807354e-11, 2.10217065501, 1059.3819301892],
            [797915e-11, 3.44839203899, 796.2980068164],
            [740975e-11, 1.49906336885, 2146.1654164752]
          ],
          [
            [0.01107433345, 2.03250524857, 3340.6124266998],
            [0.00103175887, 2.37071847807, 6681.2248533996],
            [128772e-9, 0, 0],
            [1081588e-10, 2.70888095665, 10021.8372800994]
          ],
          [
            [44242249e-11, 0.47930604954, 3340.6124266998],
            [8138042e-11, 0.86998389204, 6681.2248533996]
          ]
        ]
      ],
      Jupiter: [
        [
          [
            [0.59954691494, 0, 0],
            [0.09695898719, 5.06191793158, 529.6909650946],
            [0.00573610142, 1.44406205629, 7.1135470008],
            [0.00306389205, 5.41734730184, 1059.3819301892],
            [97178296e-11, 4.14264726552, 632.7837393132],
            [72903078e-11, 3.64042916389, 522.5774180938],
            [64263975e-11, 3.41145165351, 103.0927742186],
            [39806064e-11, 2.29376740788, 419.4846438752],
            [38857767e-11, 1.27231755835, 316.3918696566],
            [27964629e-11, 1.7845459182, 536.8045120954],
            [1358973e-10, 5.7748104079, 1589.0728952838],
            [8246349e-11, 3.5822792584, 206.1855484372],
            [8768704e-11, 3.63000308199, 949.1756089698],
            [7368042e-11, 5.0810119427, 735.8765135318],
            [626315e-10, 0.02497628807, 213.299095438],
            [6114062e-11, 4.51319998626, 1162.4747044078],
            [4905396e-11, 1.32084470588, 110.2063212194],
            [5305285e-11, 1.30671216791, 14.2270940016],
            [5305441e-11, 4.18625634012, 1052.2683831884],
            [4647248e-11, 4.69958103684, 3.9321532631],
            [3045023e-11, 4.31676431084, 426.598190876],
            [2609999e-11, 1.56667394063, 846.0828347512],
            [2028191e-11, 1.06376530715, 3.1813937377],
            [1764763e-11, 2.14148655117, 1066.49547719],
            [1722972e-11, 3.88036268267, 1265.5674786264],
            [1920945e-11, 0.97168196472, 639.897286314],
            [1633223e-11, 3.58201833555, 515.463871093],
            [1431999e-11, 4.29685556046, 625.6701923124],
            [973272e-11, 4.09764549134, 95.9792272178]
          ],
          [
            [529.69096508814, 0, 0],
            [0.00489503243, 4.2208293947, 529.6909650946],
            [0.00228917222, 6.02646855621, 7.1135470008],
            [30099479e-11, 4.54540782858, 1059.3819301892],
            [2072092e-10, 5.45943156902, 522.5774180938],
            [12103653e-11, 0.16994816098, 536.8045120954],
            [6067987e-11, 4.42422292017, 103.0927742186],
            [5433968e-11, 3.98480737746, 419.4846438752],
            [4237744e-11, 5.89008707199, 14.2270940016]
          ],
          [
            [47233601e-11, 4.32148536482, 7.1135470008],
            [30649436e-11, 2.929777887, 529.6909650946],
            [14837605e-11, 3.14159265359, 0]
          ]
        ],
        [
          [
            [0.02268615702, 3.55852606721, 529.6909650946],
            [0.00109971634, 3.90809347197, 1059.3819301892],
            [0.00110090358, 0, 0],
            [8101428e-11, 3.60509572885, 522.5774180938],
            [6043996e-11, 4.25883108339, 1589.0728952838],
            [6437782e-11, 0.30627119215, 536.8045120954]
          ],
          [
            [78203446e-11, 1.52377859742, 529.6909650946]
          ]
        ],
        [
          [
            [5.20887429326, 0, 0],
            [0.25209327119, 3.49108639871, 529.6909650946],
            [0.00610599976, 3.84115365948, 1059.3819301892],
            [0.00282029458, 2.57419881293, 632.7837393132],
            [0.00187647346, 2.07590383214, 522.5774180938],
            [86792905e-11, 0.71001145545, 419.4846438752],
            [72062974e-11, 0.21465724607, 536.8045120954],
            [65517248e-11, 5.9799588479, 316.3918696566],
            [29134542e-11, 1.67759379655, 103.0927742186],
            [30135335e-11, 2.16132003734, 949.1756089698],
            [23453271e-11, 3.54023522184, 735.8765135318],
            [22283743e-11, 4.19362594399, 1589.0728952838],
            [23947298e-11, 0.2745803748, 7.1135470008],
            [13032614e-11, 2.96042965363, 1162.4747044078],
            [970336e-10, 1.90669633585, 206.1855484372],
            [12749023e-11, 2.71550286592, 1052.2683831884],
            [7057931e-11, 2.18184839926, 1265.5674786264],
            [6137703e-11, 6.26418240033, 846.0828347512],
            [2616976e-11, 2.00994012876, 1581.959348283]
          ],
          [
            [0.0127180152, 2.64937512894, 529.6909650946],
            [61661816e-11, 3.00076460387, 1059.3819301892],
            [53443713e-11, 3.89717383175, 522.5774180938],
            [31185171e-11, 4.88276958012, 536.8045120954],
            [41390269e-11, 0, 0]
          ]
        ]
      ],
      Saturn: [
        [
          [
            [0.87401354025, 0, 0],
            [0.11107659762, 3.96205090159, 213.299095438],
            [0.01414150957, 4.58581516874, 7.1135470008],
            [0.00398379389, 0.52112032699, 206.1855484372],
            [0.00350769243, 3.30329907896, 426.598190876],
            [0.00206816305, 0.24658372002, 103.0927742186],
            [792713e-9, 3.84007056878, 220.4126424388],
            [23990355e-11, 4.66976924553, 110.2063212194],
            [16573588e-11, 0.43719228296, 419.4846438752],
            [14906995e-11, 5.76903183869, 316.3918696566],
            [1582029e-10, 0.93809155235, 632.7837393132],
            [14609559e-11, 1.56518472, 3.9321532631],
            [13160301e-11, 4.44891291899, 14.2270940016],
            [15053543e-11, 2.71669915667, 639.897286314],
            [13005299e-11, 5.98119023644, 11.0457002639],
            [10725067e-11, 3.12939523827, 202.2533951741],
            [5863206e-11, 0.23656938524, 529.6909650946],
            [5227757e-11, 4.20783365759, 3.1813937377],
            [6126317e-11, 1.76328667907, 277.0349937414],
            [5019687e-11, 3.17787728405, 433.7117378768],
            [459255e-10, 0.61977744975, 199.0720014364],
            [4005867e-11, 2.24479718502, 63.7358983034],
            [2953796e-11, 0.98280366998, 95.9792272178],
            [387367e-10, 3.22283226966, 138.5174968707],
            [2461186e-11, 2.03163875071, 735.8765135318],
            [3269484e-11, 0.77492638211, 949.1756089698],
            [1758145e-11, 3.2658010994, 522.5774180938],
            [1640172e-11, 5.5050445305, 846.0828347512],
            [1391327e-11, 4.02333150505, 323.5054166574],
            [1580648e-11, 4.37265307169, 309.2783226558],
            [1123498e-11, 2.83726798446, 415.5524906121],
            [1017275e-11, 3.71700135395, 227.5261894396],
            [848642e-11, 3.1915017083, 209.3669421749]
          ],
          [
            [213.2990952169, 0, 0],
            [0.01297370862, 1.82834923978, 213.299095438],
            [0.00564345393, 2.88499717272, 7.1135470008],
            [93734369e-11, 1.06311793502, 426.598190876],
            [0.00107674962, 2.27769131009, 206.1855484372],
            [40244455e-11, 2.04108104671, 220.4126424388],
            [19941774e-11, 1.2795439047, 103.0927742186],
            [10511678e-11, 2.7488034213, 14.2270940016],
            [6416106e-11, 0.38238295041, 639.897286314],
            [4848994e-11, 2.43037610229, 419.4846438752],
            [4056892e-11, 2.92133209468, 110.2063212194],
            [3768635e-11, 3.6496533078, 3.9321532631]
          ],
          [
            [0.0011644133, 1.17988132879, 7.1135470008],
            [91841837e-11, 0.0732519584, 213.299095438],
            [36661728e-11, 0, 0],
            [15274496e-11, 4.06493179167, 206.1855484372]
          ]
        ],
        [
          [
            [0.04330678039, 3.60284428399, 213.299095438],
            [0.00240348302, 2.85238489373, 426.598190876],
            [84745939e-11, 0, 0],
            [30863357e-11, 3.48441504555, 220.4126424388],
            [34116062e-11, 0.57297307557, 206.1855484372],
            [1473407e-10, 2.11846596715, 639.897286314],
            [9916667e-11, 5.79003188904, 419.4846438752],
            [6993564e-11, 4.7360468972, 7.1135470008],
            [4807588e-11, 5.43305312061, 316.3918696566]
          ],
          [
            [0.00198927992, 4.93901017903, 213.299095438],
            [36947916e-11, 3.14159265359, 0],
            [17966989e-11, 0.5197943111, 426.598190876]
          ]
        ],
        [
          [
            [9.55758135486, 0, 0],
            [0.52921382865, 2.39226219573, 213.299095438],
            [0.01873679867, 5.2354960466, 206.1855484372],
            [0.01464663929, 1.64763042902, 426.598190876],
            [0.00821891141, 5.93520042303, 316.3918696566],
            [0.00547506923, 5.0153261898, 103.0927742186],
            [0.0037168465, 2.27114821115, 220.4126424388],
            [0.00361778765, 3.13904301847, 7.1135470008],
            [0.00140617506, 5.70406606781, 632.7837393132],
            [0.00108974848, 3.29313390175, 110.2063212194],
            [69006962e-11, 5.94099540992, 419.4846438752],
            [61053367e-11, 0.94037691801, 639.897286314],
            [48913294e-11, 1.55733638681, 202.2533951741],
            [34143772e-11, 0.19519102597, 277.0349937414],
            [32401773e-11, 5.47084567016, 949.1756089698],
            [20936596e-11, 0.46349251129, 735.8765135318],
            [9796004e-11, 5.20477537945, 1265.5674786264],
            [11993338e-11, 5.98050967385, 846.0828347512],
            [208393e-9, 1.52102476129, 433.7117378768],
            [15298404e-11, 3.0594381494, 529.6909650946],
            [6465823e-11, 0.17732249942, 1052.2683831884],
            [11380257e-11, 1.7310542704, 522.5774180938],
            [3419618e-11, 4.94550542171, 1581.959348283]
          ],
          [
            [0.0618298134, 0.2584351148, 213.299095438],
            [0.00506577242, 0.71114625261, 206.1855484372],
            [0.00341394029, 5.79635741658, 426.598190876],
            [0.00188491195, 0.47215589652, 220.4126424388],
            [0.00186261486, 3.14159265359, 0],
            [0.00143891146, 1.40744822888, 7.1135470008]
          ],
          [
            [0.00436902572, 4.78671677509, 213.299095438]
          ]
        ]
      ],
      Uranus: [
        [
          [
            [5.48129294297, 0, 0],
            [0.09260408234, 0.89106421507, 74.7815985673],
            [0.01504247898, 3.6271926092, 1.4844727083],
            [0.00365981674, 1.89962179044, 73.297125859],
            [0.00272328168, 3.35823706307, 149.5631971346],
            [70328461e-11, 5.39254450063, 63.7358983034],
            [68892678e-11, 6.09292483287, 76.2660712756],
            [61998615e-11, 2.26952066061, 2.9689454166],
            [61950719e-11, 2.85098872691, 11.0457002639],
            [2646877e-10, 3.14152083966, 71.8126531507],
            [25710476e-11, 6.11379840493, 454.9093665273],
            [2107885e-10, 4.36059339067, 148.0787244263],
            [17818647e-11, 1.74436930289, 36.6485629295],
            [14613507e-11, 4.73732166022, 3.9321532631],
            [11162509e-11, 5.8268179635, 224.3447957019],
            [1099791e-10, 0.48865004018, 138.5174968707],
            [9527478e-11, 2.95516862826, 35.1640902212],
            [7545601e-11, 5.236265824, 109.9456887885],
            [4220241e-11, 3.23328220918, 70.8494453042],
            [40519e-9, 2.277550173, 151.0476698429],
            [3354596e-11, 1.0654900738, 4.4534181249],
            [2926718e-11, 4.62903718891, 9.5612275556],
            [349034e-10, 5.48306144511, 146.594251718],
            [3144069e-11, 4.75199570434, 77.7505439839],
            [2922333e-11, 5.35235361027, 85.8272988312],
            [2272788e-11, 4.36600400036, 70.3281804424],
            [2051219e-11, 1.51773566586, 0.1118745846],
            [2148602e-11, 0.60745949945, 38.1330356378],
            [1991643e-11, 4.92437588682, 277.0349937414],
            [1376226e-11, 2.04283539351, 65.2203710117],
            [1666902e-11, 3.62744066769, 380.12776796],
            [1284107e-11, 3.11347961505, 202.2533951741],
            [1150429e-11, 0.93343589092, 3.1813937377],
            [1533221e-11, 2.58594681212, 52.6901980395],
            [1281604e-11, 0.54271272721, 222.8603229936],
            [1372139e-11, 4.19641530878, 111.4301614968],
            [1221029e-11, 0.1990065003, 108.4612160802],
            [946181e-11, 1.19253165736, 127.4717966068],
            [1150989e-11, 4.17898916639, 33.6796175129]
          ],
          [
            [74.7815986091, 0, 0],
            [0.00154332863, 5.24158770553, 74.7815985673],
            [24456474e-11, 1.71260334156, 1.4844727083],
            [9258442e-11, 0.4282973235, 11.0457002639],
            [8265977e-11, 1.50218091379, 63.7358983034],
            [915016e-10, 1.41213765216, 149.5631971346]
          ]
        ],
        [
          [
            [0.01346277648, 2.61877810547, 74.7815985673],
            [623414e-9, 5.08111189648, 149.5631971346],
            [61601196e-11, 3.14159265359, 0],
            [9963722e-11, 1.61603805646, 76.2660712756],
            [992616e-10, 0.57630380333, 73.297125859]
          ],
          [
            [34101978e-11, 0.01321929936, 74.7815985673]
          ]
        ],
        [
          [
            [19.21264847206, 0, 0],
            [0.88784984413, 5.60377527014, 74.7815985673],
            [0.03440836062, 0.32836099706, 73.297125859],
            [0.0205565386, 1.7829515933, 149.5631971346],
            [0.0064932241, 4.52247285911, 76.2660712756],
            [0.00602247865, 3.86003823674, 63.7358983034],
            [0.00496404167, 1.40139935333, 454.9093665273],
            [0.00338525369, 1.58002770318, 138.5174968707],
            [0.00243509114, 1.57086606044, 71.8126531507],
            [0.00190522303, 1.99809394714, 1.4844727083],
            [0.00161858838, 2.79137786799, 148.0787244263],
            [0.00143706183, 1.38368544947, 11.0457002639],
            [93192405e-11, 0.17437220467, 36.6485629295],
            [71424548e-11, 4.24509236074, 224.3447957019],
            [89806014e-11, 3.66105364565, 109.9456887885],
            [39009723e-11, 1.66971401684, 70.8494453042],
            [46677296e-11, 1.39976401694, 35.1640902212],
            [39025624e-11, 3.36234773834, 277.0349937414],
            [36755274e-11, 3.88649278513, 146.594251718],
            [30348723e-11, 0.70100838798, 151.0476698429],
            [29156413e-11, 3.180563367, 77.7505439839],
            [22637073e-11, 0.72518687029, 529.6909650946],
            [11959076e-11, 1.7504339214, 984.6003316219],
            [25620756e-11, 5.25656086672, 380.12776796]
          ],
          [
            [0.01479896629, 3.67205697578, 74.7815985673]
          ]
        ]
      ],
      Neptune: [
        [
          [
            [5.31188633046, 0, 0],
            [0.0179847553, 2.9010127389, 38.1330356378],
            [0.01019727652, 0.48580922867, 1.4844727083],
            [0.00124531845, 4.83008090676, 36.6485629295],
            [42064466e-11, 5.41054993053, 2.9689454166],
            [37714584e-11, 6.09221808686, 35.1640902212],
            [33784738e-11, 1.24488874087, 76.2660712756],
            [16482741e-11, 7727998e-11, 491.5579294568],
            [9198584e-11, 4.93747051954, 39.6175083461],
            [899425e-10, 0.27462171806, 175.1660598002]
          ],
          [
            [38.13303563957, 0, 0],
            [16604172e-11, 4.86323329249, 1.4844727083],
            [15744045e-11, 2.27887427527, 38.1330356378]
          ]
        ],
        [
          [
            [0.03088622933, 1.44104372644, 38.1330356378],
            [27780087e-11, 5.91271884599, 76.2660712756],
            [27623609e-11, 0, 0],
            [15355489e-11, 2.52123799551, 36.6485629295],
            [15448133e-11, 3.50877079215, 39.6175083461]
          ]
        ],
        [
          [
            [30.07013205828, 0, 0],
            [0.27062259632, 1.32999459377, 38.1330356378],
            [0.01691764014, 3.25186135653, 36.6485629295],
            [0.00807830553, 5.18592878704, 1.4844727083],
            [0.0053776051, 4.52113935896, 35.1640902212],
            [0.00495725141, 1.5710564165, 491.5579294568],
            [0.00274571975, 1.84552258866, 175.1660598002],
            [1201232e-10, 1.92059384991, 1021.2488945514],
            [0.00121801746, 5.79754470298, 76.2660712756],
            [0.00100896068, 0.3770272493, 73.297125859],
            [0.00135134092, 3.37220609835, 39.6175083461],
            [7571796e-11, 1.07149207335, 388.4651552382]
          ]
        ]
      ]
    };
    function DeltaT_EspenakMeeus2(ut) {
      var u, u2, u3, u4, u5, u6, u7;
      const y = 2e3 + (ut - 14) / DAYS_PER_TROPICAL_YEAR2;
      if (y < -500) {
        u = (y - 1820) / 100;
        return -20 + 32 * u * u;
      }
      if (y < 500) {
        u = y / 100;
        u2 = u * u;
        u3 = u * u2;
        u4 = u2 * u2;
        u5 = u2 * u3;
        u6 = u3 * u3;
        return 10583.6 - 1014.41 * u + 33.78311 * u2 - 5.952053 * u3 - 0.1798452 * u4 + 0.022174192 * u5 + 0.0090316521 * u6;
      }
      if (y < 1600) {
        u = (y - 1e3) / 100;
        u2 = u * u;
        u3 = u * u2;
        u4 = u2 * u2;
        u5 = u2 * u3;
        u6 = u3 * u3;
        return 1574.2 - 556.01 * u + 71.23472 * u2 + 0.319781 * u3 - 0.8503463 * u4 - 5050998e-9 * u5 + 0.0083572073 * u6;
      }
      if (y < 1700) {
        u = y - 1600;
        u2 = u * u;
        u3 = u * u2;
        return 120 - 0.9808 * u - 0.01532 * u2 + u3 / 7129;
      }
      if (y < 1800) {
        u = y - 1700;
        u2 = u * u;
        u3 = u * u2;
        u4 = u2 * u2;
        return 8.83 + 0.1603 * u - 59285e-7 * u2 + 13336e-8 * u3 - u4 / 1174e3;
      }
      if (y < 1860) {
        u = y - 1800;
        u2 = u * u;
        u3 = u * u2;
        u4 = u2 * u2;
        u5 = u2 * u3;
        u6 = u3 * u3;
        u7 = u3 * u4;
        return 13.72 - 0.332447 * u + 68612e-7 * u2 + 41116e-7 * u3 - 37436e-8 * u4 + 121272e-10 * u5 - 1699e-10 * u6 + 875e-12 * u7;
      }
      if (y < 1900) {
        u = y - 1860;
        u2 = u * u;
        u3 = u * u2;
        u4 = u2 * u2;
        u5 = u2 * u3;
        return 7.62 + 0.5737 * u - 0.251754 * u2 + 0.01680668 * u3 - 4473624e-10 * u4 + u5 / 233174;
      }
      if (y < 1920) {
        u = y - 1900;
        u2 = u * u;
        u3 = u * u2;
        u4 = u2 * u2;
        return -2.79 + 1.494119 * u - 0.0598939 * u2 + 61966e-7 * u3 - 197e-6 * u4;
      }
      if (y < 1941) {
        u = y - 1920;
        u2 = u * u;
        u3 = u * u2;
        return 21.2 + 0.84493 * u - 0.0761 * u2 + 20936e-7 * u3;
      }
      if (y < 1961) {
        u = y - 1950;
        u2 = u * u;
        u3 = u * u2;
        return 29.07 + 0.407 * u - u2 / 233 + u3 / 2547;
      }
      if (y < 1986) {
        u = y - 1975;
        u2 = u * u;
        u3 = u * u2;
        return 45.45 + 1.067 * u - u2 / 260 - u3 / 718;
      }
      if (y < 2005) {
        u = y - 2e3;
        u2 = u * u;
        u3 = u * u2;
        u4 = u2 * u2;
        u5 = u2 * u3;
        return 63.86 + 0.3345 * u - 0.060374 * u2 + 17275e-7 * u3 + 651814e-9 * u4 + 2373599e-11 * u5;
      }
      if (y < 2050) {
        u = y - 2e3;
        return 62.92 + 0.32217 * u + 5589e-6 * u * u;
      }
      if (y < 2150) {
        u = (y - 1820) / 100;
        return -20 + 32 * u * u - 0.5628 * (2150 - y);
      }
      u = (y - 1820) / 100;
      return -20 + 32 * u * u;
    }
    exports.DeltaT_EspenakMeeus = DeltaT_EspenakMeeus2;
    function DeltaT_JplHorizons(ut) {
      return DeltaT_EspenakMeeus2(Math.min(ut, 17 * DAYS_PER_TROPICAL_YEAR2));
    }
    exports.DeltaT_JplHorizons = DeltaT_JplHorizons;
    var DeltaT2 = DeltaT_EspenakMeeus2;
    function SetDeltaTFunction(func) {
      DeltaT2 = func;
    }
    exports.SetDeltaTFunction = SetDeltaTFunction;
    function TerrestrialTime2(ut) {
      return ut + DeltaT2(ut) / 86400;
    }
    var AstroTime2 = class _AstroTime {
      /**
       * @param {FlexibleDateTime} date
       *      A JavaScript Date object, a numeric UTC value expressed in J2000 days, or another AstroTime object.
       */
      constructor(date) {
        if (date instanceof _AstroTime) {
          this.date = date.date;
          this.ut = date.ut;
          this.tt = date.tt;
          return;
        }
        const MillisPerDay = 1e3 * 3600 * 24;
        if (date instanceof Date && Number.isFinite(date.getTime())) {
          this.date = date;
          this.ut = (date.getTime() - J20002.getTime()) / MillisPerDay;
          this.tt = TerrestrialTime2(this.ut);
          return;
        }
        if (Number.isFinite(date)) {
          this.date = new Date(J20002.getTime() + date * MillisPerDay);
          this.ut = date;
          this.tt = TerrestrialTime2(this.ut);
          return;
        }
        throw "Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date.";
      }
      /**
       * @brief Creates an `AstroTime` value from a Terrestrial Time (TT) day value.
       *
       * This function can be used in rare cases where a time must be based
       * on Terrestrial Time (TT) rather than Universal Time (UT).
       * Most developers will want to invoke `new AstroTime(ut)` with a universal time
       * instead of this function, because usually time is based on civil time adjusted
       * by leap seconds to match the Earth's rotation, rather than the uniformly
       * flowing TT used to calculate solar system dynamics. In rare cases
       * where the caller already knows TT, this function is provided to create
       * an `AstroTime` value that can be passed to Astronomy Engine functions.
       *
       * @param {number} tt
       *      The number of days since the J2000 epoch as expressed in Terrestrial Time.
       *
       * @returns {AstroTime}
       *      An `AstroTime` object for the specified terrestrial time.
       */
      static FromTerrestrialTime(tt) {
        let time = new _AstroTime(tt);
        for (; ; ) {
          const err = tt - time.tt;
          if (Math.abs(err) < 1e-12)
            return time;
          time = time.AddDays(err);
        }
      }
      /**
       * Formats an `AstroTime` object as an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)
       * date/time string in UTC, to millisecond resolution.
       * Example: `2018-08-17T17:22:04.050Z`
       * @returns {string}
       */
      toString() {
        return this.date.toISOString();
      }
      /**
       * Returns a new `AstroTime` object adjusted by the floating point number of days.
       * Does NOT modify the original `AstroTime` object.
       *
       * @param {number} days
       *      The floating point number of days by which to adjust the given date and time.
       *      Positive values adjust the date toward the future, and
       *      negative values adjust the date toward the past.
       *
       * @returns {AstroTime}
       */
      AddDays(days) {
        return new _AstroTime(this.ut + days);
      }
    };
    exports.AstroTime = AstroTime2;
    function InterpolateTime2(time1, time2, fraction) {
      return new AstroTime2(time1.ut + fraction * (time2.ut - time1.ut));
    }
    function MakeTime2(date) {
      if (date instanceof AstroTime2) {
        return date;
      }
      return new AstroTime2(date);
    }
    exports.MakeTime = MakeTime2;
    function iau2000b2(time) {
      function mod(x) {
        return x % ASEC3602 * ASEC2RAD2;
      }
      const t = time.tt / 36525;
      const elp = mod(128710479305e-5 + t * 1295965810481e-4);
      const f = mod(335779.526232 + t * 17395272628478e-4);
      const d = mod(107226070369e-5 + t * 1602961601209e-3);
      const om = mod(450160.398036 - t * 69628905431e-4);
      let sarg = Math.sin(om);
      let carg = Math.cos(om);
      let dp = (-172064161 - 174666 * t) * sarg + 33386 * carg;
      let de = (92052331 + 9086 * t) * carg + 15377 * sarg;
      let arg = 2 * (f - d + om);
      sarg = Math.sin(arg);
      carg = Math.cos(arg);
      dp += (-13170906 - 1675 * t) * sarg - 13696 * carg;
      de += (5730336 - 3015 * t) * carg - 4587 * sarg;
      arg = 2 * (f + om);
      sarg = Math.sin(arg);
      carg = Math.cos(arg);
      dp += (-2276413 - 234 * t) * sarg + 2796 * carg;
      de += (978459 - 485 * t) * carg + 1374 * sarg;
      arg = 2 * om;
      sarg = Math.sin(arg);
      carg = Math.cos(arg);
      dp += (2074554 + 207 * t) * sarg - 698 * carg;
      de += (-897492 + 470 * t) * carg - 291 * sarg;
      sarg = Math.sin(elp);
      carg = Math.cos(elp);
      dp += (1475877 - 3633 * t) * sarg + 11817 * carg;
      de += (73871 - 184 * t) * carg - 1924 * sarg;
      return {
        dpsi: -135e-6 + dp * 1e-7,
        deps: 388e-6 + de * 1e-7
      };
    }
    function mean_obliq2(time) {
      var t = time.tt / 36525;
      var asec = ((((-434e-10 * t - 576e-9) * t + 20034e-7) * t - 1831e-7) * t - 46.836769) * t + 84381.406;
      return asec / 3600;
    }
    var cache_e_tilt2;
    function e_tilt2(time) {
      if (!cache_e_tilt2 || Math.abs(cache_e_tilt2.tt - time.tt) > 1e-6) {
        const nut = iau2000b2(time);
        const mean_ob = mean_obliq2(time);
        const true_ob = mean_ob + nut.deps / 3600;
        cache_e_tilt2 = {
          tt: time.tt,
          dpsi: nut.dpsi,
          deps: nut.deps,
          ee: nut.dpsi * Math.cos(mean_ob * exports.DEG2RAD) / 15,
          mobl: mean_ob,
          tobl: true_ob
        };
      }
      return cache_e_tilt2;
    }
    exports.e_tilt = e_tilt2;
    function obl_ecl2equ_vec2(oblDegrees, pos) {
      const obl = oblDegrees * exports.DEG2RAD;
      const cos_obl = Math.cos(obl);
      const sin_obl = Math.sin(obl);
      return [
        pos[0],
        pos[1] * cos_obl - pos[2] * sin_obl,
        pos[1] * sin_obl + pos[2] * cos_obl
      ];
    }
    function ecl2equ_vec2(time, pos) {
      return obl_ecl2equ_vec2(mean_obliq2(time), pos);
    }
    exports.CalcMoonCount = 0;
    function CalcMoon2(time) {
      ++exports.CalcMoonCount;
      const T = time.tt / 36525;
      function DeclareArray1(xmin, xmax) {
        const array = [];
        let i;
        for (i = 0; i <= xmax - xmin; ++i) {
          array.push(0);
        }
        return { min: xmin, array };
      }
      function DeclareArray2(xmin, xmax, ymin, ymax) {
        const array = [];
        for (let i = 0; i <= xmax - xmin; ++i) {
          array.push(DeclareArray1(ymin, ymax));
        }
        return { min: xmin, array };
      }
      function ArrayGet2(a, x, y) {
        const m = a.array[x - a.min];
        return m.array[y - m.min];
      }
      function ArraySet2(a, x, y, v) {
        const m = a.array[x - a.min];
        m.array[y - m.min] = v;
      }
      let S, MAX, ARG, FAC, I, J, T2, DGAM, DLAM, N, GAM1C, SINPI, L0, L, LS, F, D, DL0, DL, DLS, DF, DD, DS;
      let coArray = DeclareArray2(-6, 6, 1, 4);
      let siArray = DeclareArray2(-6, 6, 1, 4);
      function CO(x, y) {
        return ArrayGet2(coArray, x, y);
      }
      function SI(x, y) {
        return ArrayGet2(siArray, x, y);
      }
      function SetCO(x, y, v) {
        return ArraySet2(coArray, x, y, v);
      }
      function SetSI(x, y, v) {
        return ArraySet2(siArray, x, y, v);
      }
      function AddThe(c1, s1, c2, s2, func) {
        func(c1 * c2 - s1 * s2, s1 * c2 + c1 * s2);
      }
      function Sine(phi) {
        return Math.sin(PI22 * phi);
      }
      T2 = T * T;
      DLAM = 0;
      DS = 0;
      GAM1C = 0;
      SINPI = 3422.7;
      var S1 = Sine(0.19833 + 0.05611 * T);
      var S2 = Sine(0.27869 + 0.04508 * T);
      var S3 = Sine(0.16827 - 0.36903 * T);
      var S4 = Sine(0.34734 - 5.37261 * T);
      var S5 = Sine(0.10498 - 5.37899 * T);
      var S6 = Sine(0.42681 - 0.41855 * T);
      var S7 = Sine(0.14943 - 5.37511 * T);
      DL0 = 0.84 * S1 + 0.31 * S2 + 14.27 * S3 + 7.26 * S4 + 0.28 * S5 + 0.24 * S6;
      DL = 2.94 * S1 + 0.31 * S2 + 14.27 * S3 + 9.34 * S4 + 1.12 * S5 + 0.83 * S6;
      DLS = -6.4 * S1 - 1.89 * S6;
      DF = 0.21 * S1 + 0.31 * S2 + 14.27 * S3 - 88.7 * S4 - 15.3 * S5 + 0.24 * S6 - 1.86 * S7;
      DD = DL0 - DLS;
      DGAM = -3332e-9 * Sine(0.59734 - 5.37261 * T) - 539e-9 * Sine(0.35498 - 5.37899 * T) - 64e-9 * Sine(0.39943 - 5.37511 * T);
      L0 = PI22 * Frac2(0.60643382 + 1336.85522467 * T - 313e-8 * T2) + DL0 / ARC2;
      L = PI22 * Frac2(0.37489701 + 1325.55240982 * T + 2565e-8 * T2) + DL / ARC2;
      LS = PI22 * Frac2(0.99312619 + 99.99735956 * T - 44e-8 * T2) + DLS / ARC2;
      F = PI22 * Frac2(0.25909118 + 1342.2278298 * T - 892e-8 * T2) + DF / ARC2;
      D = PI22 * Frac2(0.82736186 + 1236.85308708 * T - 397e-8 * T2) + DD / ARC2;
      for (I = 1; I <= 4; ++I) {
        switch (I) {
          case 1:
            ARG = L;
            MAX = 4;
            FAC = 1.000002208;
            break;
          case 2:
            ARG = LS;
            MAX = 3;
            FAC = 0.997504612 - 2495388e-9 * T;
            break;
          case 3:
            ARG = F;
            MAX = 4;
            FAC = 1.000002708 + 139.978 * DGAM;
            break;
          case 4:
            ARG = D;
            MAX = 6;
            FAC = 1;
            break;
          default:
            throw `Internal error: I = ${I}`;
        }
        SetCO(0, I, 1);
        SetCO(1, I, Math.cos(ARG) * FAC);
        SetSI(0, I, 0);
        SetSI(1, I, Math.sin(ARG) * FAC);
        for (J = 2; J <= MAX; ++J) {
          AddThe(CO(J - 1, I), SI(J - 1, I), CO(1, I), SI(1, I), (c, s) => (SetCO(J, I, c), SetSI(J, I, s)));
        }
        for (J = 1; J <= MAX; ++J) {
          SetCO(-J, I, CO(J, I));
          SetSI(-J, I, -SI(J, I));
        }
      }
      function Term(p, q, r, s) {
        var result = { x: 1, y: 0 };
        var I2 = [0, p, q, r, s];
        for (var k = 1; k <= 4; ++k)
          if (I2[k] !== 0)
            AddThe(result.x, result.y, CO(I2[k], k), SI(I2[k], k), (c, s2) => (result.x = c, result.y = s2));
        return result;
      }
      function AddSol(coeffl, coeffs, coeffg, coeffp, p, q, r, s) {
        var result = Term(p, q, r, s);
        DLAM += coeffl * result.y;
        DS += coeffs * result.y;
        GAM1C += coeffg * result.x;
        SINPI += coeffp * result.x;
      }
      AddSol(13.902, 14.06, -1e-3, 0.2607, 0, 0, 0, 4);
      AddSol(0.403, -4.01, 0.394, 23e-4, 0, 0, 0, 3);
      AddSol(2369.912, 2373.36, 0.601, 28.2333, 0, 0, 0, 2);
      AddSol(-125.154, -112.79, -0.725, -0.9781, 0, 0, 0, 1);
      AddSol(1.979, 6.98, -0.445, 0.0433, 1, 0, 0, 4);
      AddSol(191.953, 192.72, 0.029, 3.0861, 1, 0, 0, 2);
      AddSol(-8.466, -13.51, 0.455, -0.1093, 1, 0, 0, 1);
      AddSol(22639.5, 22609.07, 0.079, 186.5398, 1, 0, 0, 0);
      AddSol(18.609, 3.59, -0.094, 0.0118, 1, 0, 0, -1);
      AddSol(-4586.465, -4578.13, -0.077, 34.3117, 1, 0, 0, -2);
      AddSol(3.215, 5.44, 0.192, -0.0386, 1, 0, 0, -3);
      AddSol(-38.428, -38.64, 1e-3, 0.6008, 1, 0, 0, -4);
      AddSol(-0.393, -1.43, -0.092, 86e-4, 1, 0, 0, -6);
      AddSol(-0.289, -1.59, 0.123, -53e-4, 0, 1, 0, 4);
      AddSol(-24.42, -25.1, 0.04, -0.3, 0, 1, 0, 2);
      AddSol(18.023, 17.93, 7e-3, 0.1494, 0, 1, 0, 1);
      AddSol(-668.146, -126.98, -1.302, -0.3997, 0, 1, 0, 0);
      AddSol(0.56, 0.32, -1e-3, -37e-4, 0, 1, 0, -1);
      AddSol(-165.145, -165.06, 0.054, 1.9178, 0, 1, 0, -2);
      AddSol(-1.877, -6.46, -0.416, 0.0339, 0, 1, 0, -4);
      AddSol(0.213, 1.02, -0.074, 54e-4, 2, 0, 0, 4);
      AddSol(14.387, 14.78, -0.017, 0.2833, 2, 0, 0, 2);
      AddSol(-0.586, -1.2, 0.054, -0.01, 2, 0, 0, 1);
      AddSol(769.016, 767.96, 0.107, 10.1657, 2, 0, 0, 0);
      AddSol(1.75, 2.01, -0.018, 0.0155, 2, 0, 0, -1);
      AddSol(-211.656, -152.53, 5.679, -0.3039, 2, 0, 0, -2);
      AddSol(1.225, 0.91, -0.03, -88e-4, 2, 0, 0, -3);
      AddSol(-30.773, -34.07, -0.308, 0.3722, 2, 0, 0, -4);
      AddSol(-0.57, -1.4, -0.074, 0.0109, 2, 0, 0, -6);
      AddSol(-2.921, -11.75, 0.787, -0.0484, 1, 1, 0, 2);
      AddSol(1.267, 1.52, -0.022, 0.0164, 1, 1, 0, 1);
      AddSol(-109.673, -115.18, 0.461, -0.949, 1, 1, 0, 0);
      AddSol(-205.962, -182.36, 2.056, 1.4437, 1, 1, 0, -2);
      AddSol(0.233, 0.36, 0.012, -25e-4, 1, 1, 0, -3);
      AddSol(-4.391, -9.66, -0.471, 0.0673, 1, 1, 0, -4);
      AddSol(0.283, 1.53, -0.111, 6e-3, 1, -1, 0, 4);
      AddSol(14.577, 31.7, -1.54, 0.2302, 1, -1, 0, 2);
      AddSol(147.687, 138.76, 0.679, 1.1528, 1, -1, 0, 0);
      AddSol(-1.089, 0.55, 0.021, 0, 1, -1, 0, -1);
      AddSol(28.475, 23.59, -0.443, -0.2257, 1, -1, 0, -2);
      AddSol(-0.276, -0.38, -6e-3, -36e-4, 1, -1, 0, -3);
      AddSol(0.636, 2.27, 0.146, -0.0102, 1, -1, 0, -4);
      AddSol(-0.189, -1.68, 0.131, -28e-4, 0, 2, 0, 2);
      AddSol(-7.486, -0.66, -0.037, -86e-4, 0, 2, 0, 0);
      AddSol(-8.096, -16.35, -0.74, 0.0918, 0, 2, 0, -2);
      AddSol(-5.741, -0.04, 0, -9e-4, 0, 0, 2, 2);
      AddSol(0.255, 0, 0, 0, 0, 0, 2, 1);
      AddSol(-411.608, -0.2, 0, -0.0124, 0, 0, 2, 0);
      AddSol(0.584, 0.84, 0, 71e-4, 0, 0, 2, -1);
      AddSol(-55.173, -52.14, 0, -0.1052, 0, 0, 2, -2);
      AddSol(0.254, 0.25, 0, -17e-4, 0, 0, 2, -3);
      AddSol(0.025, -1.67, 0, 31e-4, 0, 0, 2, -4);
      AddSol(1.06, 2.96, -0.166, 0.0243, 3, 0, 0, 2);
      AddSol(36.124, 50.64, -1.3, 0.6215, 3, 0, 0, 0);
      AddSol(-13.193, -16.4, 0.258, -0.1187, 3, 0, 0, -2);
      AddSol(-1.187, -0.74, 0.042, 74e-4, 3, 0, 0, -4);
      AddSol(-0.293, -0.31, -2e-3, 46e-4, 3, 0, 0, -6);
      AddSol(-0.29, -1.45, 0.116, -51e-4, 2, 1, 0, 2);
      AddSol(-7.649, -10.56, 0.259, -0.1038, 2, 1, 0, 0);
      AddSol(-8.627, -7.59, 0.078, -0.0192, 2, 1, 0, -2);
      AddSol(-2.74, -2.54, 0.022, 0.0324, 2, 1, 0, -4);
      AddSol(1.181, 3.32, -0.212, 0.0213, 2, -1, 0, 2);
      AddSol(9.703, 11.67, -0.151, 0.1268, 2, -1, 0, 0);
      AddSol(-0.352, -0.37, 1e-3, -28e-4, 2, -1, 0, -1);
      AddSol(-2.494, -1.17, -3e-3, -17e-4, 2, -1, 0, -2);
      AddSol(0.36, 0.2, -0.012, -43e-4, 2, -1, 0, -4);
      AddSol(-1.167, -1.25, 8e-3, -0.0106, 1, 2, 0, 0);
      AddSol(-7.412, -6.12, 0.117, 0.0484, 1, 2, 0, -2);
      AddSol(-0.311, -0.65, -0.032, 44e-4, 1, 2, 0, -4);
      AddSol(0.757, 1.82, -0.105, 0.0112, 1, -2, 0, 2);
      AddSol(2.58, 2.32, 0.027, 0.0196, 1, -2, 0, 0);
      AddSol(2.533, 2.4, -0.014, -0.0212, 1, -2, 0, -2);
      AddSol(-0.344, -0.57, -0.025, 36e-4, 0, 3, 0, -2);
      AddSol(-0.992, -0.02, 0, 0, 1, 0, 2, 2);
      AddSol(-45.099, -0.02, 0, -1e-3, 1, 0, 2, 0);
      AddSol(-0.179, -9.52, 0, -0.0833, 1, 0, 2, -2);
      AddSol(-0.301, -0.33, 0, 14e-4, 1, 0, 2, -4);
      AddSol(-6.382, -3.37, 0, -0.0481, 1, 0, -2, 2);
      AddSol(39.528, 85.13, 0, -0.7136, 1, 0, -2, 0);
      AddSol(9.366, 0.71, 0, -0.0112, 1, 0, -2, -2);
      AddSol(0.202, 0.02, 0, 0, 1, 0, -2, -4);
      AddSol(0.415, 0.1, 0, 13e-4, 0, 1, 2, 0);
      AddSol(-2.152, -2.26, 0, -66e-4, 0, 1, 2, -2);
      AddSol(-1.44, -1.3, 0, 14e-4, 0, 1, -2, 2);
      AddSol(0.384, -0.04, 0, 0, 0, 1, -2, -2);
      AddSol(1.938, 3.6, -0.145, 0.0401, 4, 0, 0, 0);
      AddSol(-0.952, -1.58, 0.052, -0.013, 4, 0, 0, -2);
      AddSol(-0.551, -0.94, 0.032, -97e-4, 3, 1, 0, 0);
      AddSol(-0.482, -0.57, 5e-3, -45e-4, 3, 1, 0, -2);
      AddSol(0.681, 0.96, -0.026, 0.0115, 3, -1, 0, 0);
      AddSol(-0.297, -0.27, 2e-3, -9e-4, 2, 2, 0, -2);
      AddSol(0.254, 0.21, -3e-3, 0, 2, -2, 0, -2);
      AddSol(-0.25, -0.22, 4e-3, 14e-4, 1, 3, 0, -2);
      AddSol(-3.996, 0, 0, 4e-4, 2, 0, 2, 0);
      AddSol(0.557, -0.75, 0, -9e-3, 2, 0, 2, -2);
      AddSol(-0.459, -0.38, 0, -53e-4, 2, 0, -2, 2);
      AddSol(-1.298, 0.74, 0, 4e-4, 2, 0, -2, 0);
      AddSol(0.538, 1.14, 0, -0.0141, 2, 0, -2, -2);
      AddSol(0.263, 0.02, 0, 0, 1, 1, 2, 0);
      AddSol(0.426, 0.07, 0, -6e-4, 1, 1, -2, -2);
      AddSol(-0.304, 0.03, 0, 3e-4, 1, -1, 2, 0);
      AddSol(-0.372, -0.19, 0, -27e-4, 1, -1, -2, 2);
      AddSol(0.418, 0, 0, 0, 0, 0, 4, 0);
      AddSol(-0.33, -0.04, 0, 0, 3, 0, 2, 0);
      function ADDN(coeffn, p, q, r, s) {
        return coeffn * Term(p, q, r, s).y;
      }
      N = 0;
      N += ADDN(-526.069, 0, 0, 1, -2);
      N += ADDN(-3.352, 0, 0, 1, -4);
      N += ADDN(44.297, 1, 0, 1, -2);
      N += ADDN(-6, 1, 0, 1, -4);
      N += ADDN(20.599, -1, 0, 1, 0);
      N += ADDN(-30.598, -1, 0, 1, -2);
      N += ADDN(-24.649, -2, 0, 1, 0);
      N += ADDN(-2, -2, 0, 1, -2);
      N += ADDN(-22.571, 0, 1, 1, -2);
      N += ADDN(10.985, 0, -1, 1, -2);
      DLAM += 0.82 * Sine(0.7736 - 62.5512 * T) + 0.31 * Sine(0.0466 - 125.1025 * T) + 0.35 * Sine(0.5785 - 25.1042 * T) + 0.66 * Sine(0.4591 + 1335.8075 * T) + 0.64 * Sine(0.313 - 91.568 * T) + 1.14 * Sine(0.148 + 1331.2898 * T) + 0.21 * Sine(0.5918 + 1056.5859 * T) + 0.44 * Sine(0.5784 + 1322.8595 * T) + 0.24 * Sine(0.2275 - 5.7374 * T) + 0.28 * Sine(0.2965 + 2.6929 * T) + 0.33 * Sine(0.3132 + 6.3368 * T);
      S = F + DS / ARC2;
      let lat_seconds = (1.000002708 + 139.978 * DGAM) * (18518.511 + 1.189 + GAM1C) * Math.sin(S) - 6.24 * Math.sin(3 * S) + N;
      return {
        geo_eclip_lon: PI22 * Frac2((L0 + DLAM / ARC2) / PI22),
        geo_eclip_lat: Math.PI / (180 * 3600) * lat_seconds,
        distance_au: ARC2 * EARTH_EQUATORIAL_RADIUS_AU2 / (0.999953253 * SINPI)
      };
    }
    var LibrationInfo = class {
      constructor(elat, elon, mlat, mlon, dist_km, diam_deg) {
        this.elat = elat;
        this.elon = elon;
        this.mlat = mlat;
        this.mlon = mlon;
        this.dist_km = dist_km;
        this.diam_deg = diam_deg;
      }
    };
    exports.LibrationInfo = LibrationInfo;
    function Libration(date) {
      const time = MakeTime2(date);
      const t = time.tt / 36525;
      const t2 = t * t;
      const t3 = t2 * t;
      const t4 = t2 * t2;
      const moon = CalcMoon2(time);
      const mlon = moon.geo_eclip_lon;
      const mlat = moon.geo_eclip_lat;
      const dist_km = moon.distance_au * exports.KM_PER_AU;
      const I = exports.DEG2RAD * 1.543;
      const f = exports.DEG2RAD * NormalizeLongitude(93.272095 + 483202.0175233 * t - 36539e-7 * t2 - t3 / 3526e3 + t4 / 86331e4);
      const omega = exports.DEG2RAD * NormalizeLongitude(125.0445479 - 1934.1362891 * t + 20754e-7 * t2 + t3 / 467441 - t4 / 60616e3);
      const m = exports.DEG2RAD * NormalizeLongitude(357.5291092 + 35999.0502909 * t - 1536e-7 * t2 + t3 / 2449e4);
      const mdash = exports.DEG2RAD * NormalizeLongitude(134.9633964 + 477198.8675055 * t + 87414e-7 * t2 + t3 / 69699 - t4 / 14712e3);
      const d = exports.DEG2RAD * NormalizeLongitude(297.8501921 + 445267.1114034 * t - 18819e-7 * t2 + t3 / 545868 - t4 / 113065e3);
      const e = 1 - 2516e-6 * t - 74e-7 * t2;
      const w = mlon - omega;
      const a = Math.atan2(Math.sin(w) * Math.cos(mlat) * Math.cos(I) - Math.sin(mlat) * Math.sin(I), Math.cos(w) * Math.cos(mlat));
      const ldash = LongitudeOffset2(exports.RAD2DEG * (a - f));
      const bdash = Math.asin(-Math.sin(w) * Math.cos(mlat) * Math.sin(I) - Math.sin(mlat) * Math.cos(I));
      const k1 = exports.DEG2RAD * (119.75 + 131.849 * t);
      const k2 = exports.DEG2RAD * (72.56 + 20.186 * t);
      const rho = -0.02752 * Math.cos(mdash) + -0.02245 * Math.sin(f) + 684e-5 * Math.cos(mdash - 2 * f) + -293e-5 * Math.cos(2 * f) + -85e-5 * Math.cos(2 * f - 2 * d) + -54e-5 * Math.cos(mdash - 2 * d) + -2e-4 * Math.sin(mdash + f) + -2e-4 * Math.cos(mdash + 2 * f) + -2e-4 * Math.cos(mdash - f) + 14e-5 * Math.cos(mdash + 2 * f - 2 * d);
      const sigma = -0.02816 * Math.sin(mdash) + 0.02244 * Math.cos(f) + -682e-5 * Math.sin(mdash - 2 * f) + -279e-5 * Math.sin(2 * f) + -83e-5 * Math.sin(2 * f - 2 * d) + 69e-5 * Math.sin(mdash - 2 * d) + 4e-4 * Math.cos(mdash + f) + -25e-5 * Math.sin(2 * mdash) + -23e-5 * Math.sin(mdash + 2 * f) + 2e-4 * Math.cos(mdash - f) + 19e-5 * Math.sin(mdash - f) + 13e-5 * Math.sin(mdash + 2 * f - 2 * d) + -1e-4 * Math.cos(mdash - 3 * f);
      const tau = 0.0252 * e * Math.sin(m) + 473e-5 * Math.sin(2 * mdash - 2 * f) + -467e-5 * Math.sin(mdash) + 396e-5 * Math.sin(k1) + 276e-5 * Math.sin(2 * mdash - 2 * d) + 196e-5 * Math.sin(omega) + -183e-5 * Math.cos(mdash - f) + 115e-5 * Math.sin(mdash - 2 * d) + -96e-5 * Math.sin(mdash - d) + 46e-5 * Math.sin(2 * f - 2 * d) + -39e-5 * Math.sin(mdash - f) + -32e-5 * Math.sin(mdash - m - d) + 27e-5 * Math.sin(2 * mdash - m - 2 * d) + 23e-5 * Math.sin(k2) + -14e-5 * Math.sin(2 * d) + 14e-5 * Math.cos(2 * mdash - 2 * f) + -12e-5 * Math.sin(mdash - 2 * f) + -12e-5 * Math.sin(2 * mdash) + 11e-5 * Math.sin(2 * mdash - 2 * m - 2 * d);
      const ldash2 = -tau + (rho * Math.cos(a) + sigma * Math.sin(a)) * Math.tan(bdash);
      const bdash2 = sigma * Math.cos(a) - rho * Math.sin(a);
      const diam_deg = 2 * exports.RAD2DEG * Math.atan(MOON_MEAN_RADIUS_KM / Math.sqrt(dist_km * dist_km - MOON_MEAN_RADIUS_KM * MOON_MEAN_RADIUS_KM));
      return new LibrationInfo(exports.RAD2DEG * bdash + bdash2, ldash + ldash2, exports.RAD2DEG * mlat, exports.RAD2DEG * mlon, dist_km, diam_deg);
    }
    exports.Libration = Libration;
    function rotate2(rot, vec) {
      return [
        rot.rot[0][0] * vec[0] + rot.rot[1][0] * vec[1] + rot.rot[2][0] * vec[2],
        rot.rot[0][1] * vec[0] + rot.rot[1][1] * vec[1] + rot.rot[2][1] * vec[2],
        rot.rot[0][2] * vec[0] + rot.rot[1][2] * vec[1] + rot.rot[2][2] * vec[2]
      ];
    }
    function precession2(pos, time, dir) {
      const r = precession_rot2(time, dir);
      return rotate2(r, pos);
    }
    function precession_posvel(state, time, dir) {
      const r = precession_rot2(time, dir);
      return RotateState(r, state);
    }
    function precession_rot2(time, dir) {
      const t = time.tt / 36525;
      let eps0 = 84381.406;
      let psia = ((((-951e-10 * t + 132851e-9) * t - 114045e-8) * t - 1.0790069) * t + 5038.481507) * t;
      let omegaa = ((((3337e-10 * t - 467e-9) * t - 772503e-8) * t + 0.0512623) * t - 0.025754) * t + eps0;
      let chia = ((((-56e-9 * t + 170663e-9) * t - 121197e-8) * t - 2.3814292) * t + 10.556403) * t;
      eps0 *= ASEC2RAD2;
      psia *= ASEC2RAD2;
      omegaa *= ASEC2RAD2;
      chia *= ASEC2RAD2;
      const sa = Math.sin(eps0);
      const ca = Math.cos(eps0);
      const sb = Math.sin(-psia);
      const cb = Math.cos(-psia);
      const sc = Math.sin(-omegaa);
      const cc = Math.cos(-omegaa);
      const sd = Math.sin(chia);
      const cd = Math.cos(chia);
      const xx = cd * cb - sb * sd * cc;
      const yx = cd * sb * ca + sd * cc * cb * ca - sa * sd * sc;
      const zx = cd * sb * sa + sd * cc * cb * sa + ca * sd * sc;
      const xy = -sd * cb - sb * cd * cc;
      const yy = -sd * sb * ca + cd * cc * cb * ca - sa * cd * sc;
      const zy = -sd * sb * sa + cd * cc * cb * sa + ca * cd * sc;
      const xz = sb * sc;
      const yz = -sc * cb * ca - sa * cc;
      const zz = -sc * cb * sa + cc * ca;
      if (dir === PrecessDirection2.Into2000) {
        return new RotationMatrix2([
          [xx, yx, zx],
          [xy, yy, zy],
          [xz, yz, zz]
        ]);
      }
      if (dir === PrecessDirection2.From2000) {
        return new RotationMatrix2([
          [xx, xy, xz],
          [yx, yy, yz],
          [zx, zy, zz]
        ]);
      }
      throw "Invalid precess direction";
    }
    function era2(time) {
      const thet1 = 0.779057273264 + 0.00273781191135448 * time.ut;
      const thet3 = time.ut % 1;
      let theta = 360 * ((thet1 + thet3) % 1);
      if (theta < 0) {
        theta += 360;
      }
      return theta;
    }
    var sidereal_time_cache2;
    function sidereal_time2(time) {
      if (!sidereal_time_cache2 || sidereal_time_cache2.tt !== time.tt) {
        const t = time.tt / 36525;
        let eqeq = 15 * e_tilt2(time).ee;
        const theta = era2(time);
        const st = eqeq + 0.014506 + ((((-368e-10 * t - 29956e-9) * t - 44e-8) * t + 1.3915817) * t + 4612.156534) * t;
        let gst = (st / 3600 + theta) % 360 / 15;
        if (gst < 0) {
          gst += 24;
        }
        sidereal_time_cache2 = {
          tt: time.tt,
          st: gst
        };
      }
      return sidereal_time_cache2.st;
    }
    function SiderealTime(date) {
      const time = MakeTime2(date);
      return sidereal_time2(time);
    }
    exports.SiderealTime = SiderealTime;
    function inverse_terra(ovec, st) {
      const x = ovec[0] * exports.KM_PER_AU;
      const y = ovec[1] * exports.KM_PER_AU;
      const z = ovec[2] * exports.KM_PER_AU;
      const p = Math.hypot(x, y);
      let lon_deg, lat_deg, height_km;
      if (p < 1e-6) {
        lon_deg = 0;
        lat_deg = z > 0 ? 90 : -90;
        height_km = Math.abs(z) - EARTH_POLAR_RADIUS_KM2;
      } else {
        const stlocl = Math.atan2(y, x);
        lon_deg = exports.RAD2DEG * stlocl - 15 * st;
        while (lon_deg <= -180)
          lon_deg += 360;
        while (lon_deg > 180)
          lon_deg -= 360;
        let lat = Math.atan2(z, p);
        let cos, sin, denom;
        let count = 0;
        for (; ; ) {
          if (++count > 10)
            throw `inverse_terra failed to converge.`;
          cos = Math.cos(lat);
          sin = Math.sin(lat);
          const factor = (EARTH_FLATTENING_SQUARED2 - 1) * EARTH_EQUATORIAL_RADIUS_KM2;
          const cos2 = cos * cos;
          const sin2 = sin * sin;
          const radicand = cos2 + EARTH_FLATTENING_SQUARED2 * sin2;
          denom = Math.sqrt(radicand);
          const W = factor * sin * cos / denom - z * cos + p * sin;
          if (Math.abs(W) < 1e-8)
            break;
          const D = factor * ((cos2 - sin2) / denom - sin2 * cos2 * (EARTH_FLATTENING_SQUARED2 - 1) / (factor * radicand)) + z * sin + p * cos;
          lat -= W / D;
        }
        lat_deg = exports.RAD2DEG * lat;
        const adjust = EARTH_EQUATORIAL_RADIUS_KM2 / denom;
        if (Math.abs(sin) > Math.abs(cos))
          height_km = z / sin - EARTH_FLATTENING_SQUARED2 * adjust;
        else
          height_km = p / cos - adjust;
      }
      return new Observer3(lat_deg, lon_deg, 1e3 * height_km);
    }
    function terra2(observer, st) {
      const phi = observer.latitude * exports.DEG2RAD;
      const sinphi = Math.sin(phi);
      const cosphi = Math.cos(phi);
      const c = 1 / Math.hypot(cosphi, EARTH_FLATTENING2 * sinphi);
      const s = EARTH_FLATTENING_SQUARED2 * c;
      const ht_km = observer.height / 1e3;
      const ach = EARTH_EQUATORIAL_RADIUS_KM2 * c + ht_km;
      const ash = EARTH_EQUATORIAL_RADIUS_KM2 * s + ht_km;
      const stlocl = (15 * st + observer.longitude) * exports.DEG2RAD;
      const sinst = Math.sin(stlocl);
      const cosst = Math.cos(stlocl);
      return {
        pos: [ach * cosphi * cosst / exports.KM_PER_AU, ach * cosphi * sinst / exports.KM_PER_AU, ash * sinphi / exports.KM_PER_AU],
        vel: [-ANGVEL2 * ach * cosphi * sinst * 86400 / exports.KM_PER_AU, ANGVEL2 * ach * cosphi * cosst * 86400 / exports.KM_PER_AU, 0]
      };
    }
    function nutation2(pos, time, dir) {
      const r = nutation_rot2(time, dir);
      return rotate2(r, pos);
    }
    function nutation_posvel(state, time, dir) {
      const r = nutation_rot2(time, dir);
      return RotateState(r, state);
    }
    function nutation_rot2(time, dir) {
      const tilt = e_tilt2(time);
      const oblm = tilt.mobl * exports.DEG2RAD;
      const oblt = tilt.tobl * exports.DEG2RAD;
      const psi = tilt.dpsi * ASEC2RAD2;
      const cobm = Math.cos(oblm);
      const sobm = Math.sin(oblm);
      const cobt = Math.cos(oblt);
      const sobt = Math.sin(oblt);
      const cpsi = Math.cos(psi);
      const spsi = Math.sin(psi);
      const xx = cpsi;
      const yx = -spsi * cobm;
      const zx = -spsi * sobm;
      const xy = spsi * cobt;
      const yy = cpsi * cobm * cobt + sobm * sobt;
      const zy = cpsi * sobm * cobt - cobm * sobt;
      const xz = spsi * sobt;
      const yz = cpsi * cobm * sobt - sobm * cobt;
      const zz = cpsi * sobm * sobt + cobm * cobt;
      if (dir === PrecessDirection2.From2000) {
        return new RotationMatrix2([
          [xx, xy, xz],
          [yx, yy, yz],
          [zx, zy, zz]
        ]);
      }
      if (dir === PrecessDirection2.Into2000) {
        return new RotationMatrix2([
          [xx, yx, zx],
          [xy, yy, zy],
          [xz, yz, zz]
        ]);
      }
      throw "Invalid precess direction";
    }
    function gyration2(pos, time, dir) {
      return dir === PrecessDirection2.Into2000 ? precession2(nutation2(pos, time, dir), time, dir) : nutation2(precession2(pos, time, dir), time, dir);
    }
    function gyration_posvel(state, time, dir) {
      return dir === PrecessDirection2.Into2000 ? precession_posvel(nutation_posvel(state, time, dir), time, dir) : nutation_posvel(precession_posvel(state, time, dir), time, dir);
    }
    function geo_pos2(time, observer) {
      const gast = sidereal_time2(time);
      const pos = terra2(observer, gast).pos;
      return gyration2(pos, time, PrecessDirection2.Into2000);
    }
    var Vector2 = class {
      constructor(x, y, z, t) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.t = t;
      }
      /**
       * Returns the length of the vector in astronomical units (AU).
       * @returns {number}
       */
      Length() {
        return Math.hypot(this.x, this.y, this.z);
      }
    };
    exports.Vector = Vector2;
    var StateVector2 = class {
      constructor(x, y, z, vx, vy, vz, t) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.vx = vx;
        this.vy = vy;
        this.vz = vz;
        this.t = t;
      }
    };
    exports.StateVector = StateVector2;
    var Spherical2 = class {
      constructor(lat, lon, dist) {
        this.lat = VerifyNumber2(lat);
        this.lon = VerifyNumber2(lon);
        this.dist = VerifyNumber2(dist);
      }
    };
    exports.Spherical = Spherical2;
    var EquatorialCoordinates2 = class {
      constructor(ra, dec, dist, vec) {
        this.ra = VerifyNumber2(ra);
        this.dec = VerifyNumber2(dec);
        this.dist = VerifyNumber2(dist);
        this.vec = vec;
      }
    };
    exports.EquatorialCoordinates = EquatorialCoordinates2;
    function IsValidRotationArray(rot) {
      if (!(rot instanceof Array) || rot.length !== 3)
        return false;
      for (let i = 0; i < 3; ++i) {
        if (!(rot[i] instanceof Array) || rot[i].length !== 3)
          return false;
        for (let j = 0; j < 3; ++j)
          if (!Number.isFinite(rot[i][j]))
            return false;
      }
      return true;
    }
    var RotationMatrix2 = class {
      constructor(rot) {
        this.rot = rot;
      }
    };
    exports.RotationMatrix = RotationMatrix2;
    function MakeRotation(rot) {
      if (!IsValidRotationArray(rot))
        throw "Argument must be a [3][3] array of numbers";
      return new RotationMatrix2(rot);
    }
    exports.MakeRotation = MakeRotation;
    var HorizontalCoordinates2 = class {
      constructor(azimuth, altitude, ra, dec) {
        this.azimuth = VerifyNumber2(azimuth);
        this.altitude = VerifyNumber2(altitude);
        this.ra = VerifyNumber2(ra);
        this.dec = VerifyNumber2(dec);
      }
    };
    exports.HorizontalCoordinates = HorizontalCoordinates2;
    var EclipticCoordinates2 = class {
      constructor(vec, elat, elon) {
        this.vec = vec;
        this.elat = VerifyNumber2(elat);
        this.elon = VerifyNumber2(elon);
      }
    };
    exports.EclipticCoordinates = EclipticCoordinates2;
    function VectorFromArray2(av, time) {
      return new Vector2(av[0], av[1], av[2], time);
    }
    function vector2radec2(pos, time) {
      const vec = VectorFromArray2(pos, time);
      const xyproj = vec.x * vec.x + vec.y * vec.y;
      const dist = Math.sqrt(xyproj + vec.z * vec.z);
      if (xyproj === 0) {
        if (vec.z === 0)
          throw "Indeterminate sky coordinates";
        return new EquatorialCoordinates2(0, vec.z < 0 ? -90 : 90, dist, vec);
      }
      let ra = exports.RAD2HOUR * Math.atan2(vec.y, vec.x);
      if (ra < 0)
        ra += 24;
      const dec = exports.RAD2DEG * Math.atan2(pos[2], Math.sqrt(xyproj));
      return new EquatorialCoordinates2(ra, dec, dist, vec);
    }
    function spin2(angle, pos) {
      const angr = angle * exports.DEG2RAD;
      const c = Math.cos(angr);
      const s = Math.sin(angr);
      return [c * pos[0] + s * pos[1], c * pos[1] - s * pos[0], pos[2]];
    }
    function Horizon2(date, observer, ra, dec, refraction) {
      let time = MakeTime2(date);
      VerifyObserver2(observer);
      VerifyNumber2(ra);
      VerifyNumber2(dec);
      const sinlat = Math.sin(observer.latitude * exports.DEG2RAD);
      const coslat = Math.cos(observer.latitude * exports.DEG2RAD);
      const sinlon = Math.sin(observer.longitude * exports.DEG2RAD);
      const coslon = Math.cos(observer.longitude * exports.DEG2RAD);
      const sindc = Math.sin(dec * exports.DEG2RAD);
      const cosdc = Math.cos(dec * exports.DEG2RAD);
      const sinra = Math.sin(ra * exports.HOUR2RAD);
      const cosra = Math.cos(ra * exports.HOUR2RAD);
      let uze = [coslat * coslon, coslat * sinlon, sinlat];
      let une = [-sinlat * coslon, -sinlat * sinlon, coslat];
      let uwe = [sinlon, -coslon, 0];
      const spin_angle = -15 * sidereal_time2(time);
      let uz = spin2(spin_angle, uze);
      let un = spin2(spin_angle, une);
      let uw = spin2(spin_angle, uwe);
      let p = [cosdc * cosra, cosdc * sinra, sindc];
      const pz = p[0] * uz[0] + p[1] * uz[1] + p[2] * uz[2];
      const pn = p[0] * un[0] + p[1] * un[1] + p[2] * un[2];
      const pw = p[0] * uw[0] + p[1] * uw[1] + p[2] * uw[2];
      let proj = Math.hypot(pn, pw);
      let az;
      if (proj > 0) {
        az = -exports.RAD2DEG * Math.atan2(pw, pn);
        if (az < 0)
          az += 360;
      } else {
        az = 0;
      }
      let zd = exports.RAD2DEG * Math.atan2(proj, pz);
      let out_ra = ra;
      let out_dec = dec;
      if (refraction) {
        let zd0 = zd;
        let refr = Refraction2(refraction, 90 - zd);
        zd -= refr;
        if (refr > 0 && zd > 3e-4) {
          const sinzd = Math.sin(zd * exports.DEG2RAD);
          const coszd = Math.cos(zd * exports.DEG2RAD);
          const sinzd0 = Math.sin(zd0 * exports.DEG2RAD);
          const coszd0 = Math.cos(zd0 * exports.DEG2RAD);
          const pr = [];
          for (let j = 0; j < 3; ++j) {
            pr.push((p[j] - coszd0 * uz[j]) / sinzd0 * sinzd + uz[j] * coszd);
          }
          proj = Math.hypot(pr[0], pr[1]);
          if (proj > 0) {
            out_ra = exports.RAD2HOUR * Math.atan2(pr[1], pr[0]);
            if (out_ra < 0) {
              out_ra += 24;
            }
          } else {
            out_ra = 0;
          }
          out_dec = exports.RAD2DEG * Math.atan2(pr[2], proj);
        }
      }
      return new HorizontalCoordinates2(az, 90 - zd, out_ra, out_dec);
    }
    exports.Horizon = Horizon2;
    function VerifyObserver2(observer) {
      if (!(observer instanceof Observer3)) {
        throw `Not an instance of the Observer class: ${observer}`;
      }
      VerifyNumber2(observer.latitude);
      VerifyNumber2(observer.longitude);
      VerifyNumber2(observer.height);
      if (observer.latitude < -90 || observer.latitude > 90) {
        throw `Latitude ${observer.latitude} is out of range. Must be -90..+90.`;
      }
      return observer;
    }
    var Observer3 = class {
      constructor(latitude, longitude, height) {
        this.latitude = latitude;
        this.longitude = longitude;
        this.height = height;
        VerifyObserver2(this);
      }
    };
    exports.Observer = Observer3;
    function SunPosition2(date) {
      const time = MakeTime2(date).AddDays(-1 / exports.C_AUDAY);
      const earth2000 = CalcVsop2(vsop2.Earth, time);
      const sun2000 = [-earth2000.x, -earth2000.y, -earth2000.z];
      const [gx, gy, gz] = gyration2(sun2000, time, PrecessDirection2.From2000);
      const true_obliq = exports.DEG2RAD * e_tilt2(time).tobl;
      const cos_ob = Math.cos(true_obliq);
      const sin_ob = Math.sin(true_obliq);
      const vec = new Vector2(gx, gy, gz, time);
      const sun_ecliptic = RotateEquatorialToEcliptic2(vec, cos_ob, sin_ob);
      return sun_ecliptic;
    }
    exports.SunPosition = SunPosition2;
    function Equator2(body, date, observer, ofdate, aberration) {
      VerifyObserver2(observer);
      VerifyBoolean2(ofdate);
      VerifyBoolean2(aberration);
      const time = MakeTime2(date);
      const gc_observer = geo_pos2(time, observer);
      const gc = GeoVector2(body, time, aberration);
      const j2000 = [
        gc.x - gc_observer[0],
        gc.y - gc_observer[1],
        gc.z - gc_observer[2]
      ];
      if (!ofdate)
        return vector2radec2(j2000, time);
      const datevect = gyration2(j2000, time, PrecessDirection2.From2000);
      return vector2radec2(datevect, time);
    }
    exports.Equator = Equator2;
    function ObserverVector(date, observer, ofdate) {
      const time = MakeTime2(date);
      const gast = sidereal_time2(time);
      let ovec = terra2(observer, gast).pos;
      if (!ofdate)
        ovec = gyration2(ovec, time, PrecessDirection2.Into2000);
      return VectorFromArray2(ovec, time);
    }
    exports.ObserverVector = ObserverVector;
    function ObserverState(date, observer, ofdate) {
      const time = MakeTime2(date);
      const gast = sidereal_time2(time);
      const svec = terra2(observer, gast);
      const state = new StateVector2(svec.pos[0], svec.pos[1], svec.pos[2], svec.vel[0], svec.vel[1], svec.vel[2], time);
      if (!ofdate)
        return gyration_posvel(state, time, PrecessDirection2.Into2000);
      return state;
    }
    exports.ObserverState = ObserverState;
    function VectorObserver(vector, ofdate) {
      const gast = sidereal_time2(vector.t);
      let ovec = [vector.x, vector.y, vector.z];
      if (!ofdate) {
        ovec = precession2(ovec, vector.t, PrecessDirection2.From2000);
        ovec = nutation2(ovec, vector.t, PrecessDirection2.From2000);
      }
      return inverse_terra(ovec, gast);
    }
    exports.VectorObserver = VectorObserver;
    function ObserverGravity(latitude, height) {
      const s = Math.sin(latitude * exports.DEG2RAD);
      const s2 = s * s;
      const g0 = 9.7803253359 * (1 + 0.00193185265241 * s2) / Math.sqrt(1 - 0.00669437999013 * s2);
      return g0 * (1 - (315704e-12 - 210269e-14 * s2) * height + 737452e-19 * height * height);
    }
    exports.ObserverGravity = ObserverGravity;
    function RotateEquatorialToEcliptic2(equ, cos_ob, sin_ob) {
      const ex = equ.x;
      const ey = equ.y * cos_ob + equ.z * sin_ob;
      const ez = -equ.y * sin_ob + equ.z * cos_ob;
      const xyproj = Math.hypot(ex, ey);
      let elon = 0;
      if (xyproj > 0) {
        elon = exports.RAD2DEG * Math.atan2(ey, ex);
        if (elon < 0)
          elon += 360;
      }
      let elat = exports.RAD2DEG * Math.atan2(ez, xyproj);
      let ecl = new Vector2(ex, ey, ez, equ.t);
      return new EclipticCoordinates2(ecl, elat, elon);
    }
    function Ecliptic(eqj) {
      const et = e_tilt2(eqj.t);
      const eqj_pos = [eqj.x, eqj.y, eqj.z];
      const mean_pos = precession2(eqj_pos, eqj.t, PrecessDirection2.From2000);
      const [x, y, z] = nutation2(mean_pos, eqj.t, PrecessDirection2.From2000);
      const eqd = new Vector2(x, y, z, eqj.t);
      const tobl = et.tobl * exports.DEG2RAD;
      return RotateEquatorialToEcliptic2(eqd, Math.cos(tobl), Math.sin(tobl));
    }
    exports.Ecliptic = Ecliptic;
    function GeoMoon2(date) {
      const time = MakeTime2(date);
      const moon = CalcMoon2(time);
      const dist_cos_lat = moon.distance_au * Math.cos(moon.geo_eclip_lat);
      const gepos = [
        dist_cos_lat * Math.cos(moon.geo_eclip_lon),
        dist_cos_lat * Math.sin(moon.geo_eclip_lon),
        moon.distance_au * Math.sin(moon.geo_eclip_lat)
      ];
      const mpos1 = ecl2equ_vec2(time, gepos);
      const mpos2 = precession2(mpos1, time, PrecessDirection2.Into2000);
      return new Vector2(mpos2[0], mpos2[1], mpos2[2], time);
    }
    exports.GeoMoon = GeoMoon2;
    function EclipticGeoMoon(date) {
      const time = MakeTime2(date);
      const moon = CalcMoon2(time);
      const dist_cos_lat = moon.distance_au * Math.cos(moon.geo_eclip_lat);
      const ecm = [
        dist_cos_lat * Math.cos(moon.geo_eclip_lon),
        dist_cos_lat * Math.sin(moon.geo_eclip_lon),
        moon.distance_au * Math.sin(moon.geo_eclip_lat)
      ];
      const et = e_tilt2(time);
      const eqm = obl_ecl2equ_vec2(et.mobl, ecm);
      const eqd = nutation2(eqm, time, PrecessDirection2.From2000);
      const eqd_vec = VectorFromArray2(eqd, time);
      const toblRad = et.tobl * exports.DEG2RAD;
      const cos_tobl = Math.cos(toblRad);
      const sin_tobl = Math.sin(toblRad);
      const eclip = RotateEquatorialToEcliptic2(eqd_vec, cos_tobl, sin_tobl);
      return new Spherical2(eclip.elat, eclip.elon, moon.distance_au);
    }
    exports.EclipticGeoMoon = EclipticGeoMoon;
    function GeoMoonState2(date) {
      const time = MakeTime2(date);
      const dt = 1e-5;
      const t1 = time.AddDays(-dt);
      const t2 = time.AddDays(+dt);
      const r1 = GeoMoon2(t1);
      const r2 = GeoMoon2(t2);
      return new StateVector2((r1.x + r2.x) / 2, (r1.y + r2.y) / 2, (r1.z + r2.z) / 2, (r2.x - r1.x) / (2 * dt), (r2.y - r1.y) / (2 * dt), (r2.z - r1.z) / (2 * dt), time);
    }
    exports.GeoMoonState = GeoMoonState2;
    function GeoEmbState2(date) {
      const time = MakeTime2(date);
      const s = GeoMoonState2(time);
      const d = 1 + EARTH_MOON_MASS_RATIO2;
      return new StateVector2(s.x / d, s.y / d, s.z / d, s.vx / d, s.vy / d, s.vz / d, time);
    }
    exports.GeoEmbState = GeoEmbState2;
    function VsopFormula2(formula, t, clamp_angle) {
      let tpower = 1;
      let coord = 0;
      for (let series of formula) {
        let sum = 0;
        for (let [ampl, phas, freq] of series)
          sum += ampl * Math.cos(phas + t * freq);
        let incr = tpower * sum;
        if (clamp_angle)
          incr %= PI22;
        coord += incr;
        tpower *= t;
      }
      return coord;
    }
    function VsopDeriv2(formula, t) {
      let tpower = 1;
      let dpower = 0;
      let deriv = 0;
      let s = 0;
      for (let series of formula) {
        let sin_sum = 0;
        let cos_sum = 0;
        for (let [ampl, phas, freq] of series) {
          let angle = phas + t * freq;
          sin_sum += ampl * freq * Math.sin(angle);
          if (s > 0)
            cos_sum += ampl * Math.cos(angle);
        }
        deriv += s * dpower * cos_sum - tpower * sin_sum;
        dpower = tpower;
        tpower *= t;
        ++s;
      }
      return deriv;
    }
    var DAYS_PER_MILLENNIUM2 = 365250;
    var LON_INDEX2 = 0;
    var LAT_INDEX2 = 1;
    var RAD_INDEX2 = 2;
    function VsopRotate2(eclip) {
      return new TerseVector2(eclip[0] + 44036e-11 * eclip[1] - 190919e-12 * eclip[2], -479966e-12 * eclip[0] + 0.917482137087 * eclip[1] - 0.397776982902 * eclip[2], 0.397776982902 * eclip[1] + 0.917482137087 * eclip[2]);
    }
    function VsopSphereToRect2(lon, lat, radius) {
      const r_coslat = radius * Math.cos(lat);
      const coslon = Math.cos(lon);
      const sinlon = Math.sin(lon);
      return [
        r_coslat * coslon,
        r_coslat * sinlon,
        radius * Math.sin(lat)
      ];
    }
    function CalcVsop2(model, time) {
      const t = time.tt / DAYS_PER_MILLENNIUM2;
      const lon = VsopFormula2(model[LON_INDEX2], t, true);
      const lat = VsopFormula2(model[LAT_INDEX2], t, false);
      const rad = VsopFormula2(model[RAD_INDEX2], t, false);
      const eclip = VsopSphereToRect2(lon, lat, rad);
      return VsopRotate2(eclip).ToAstroVector(time);
    }
    function CalcVsopPosVel2(model, tt) {
      const t = tt / DAYS_PER_MILLENNIUM2;
      const lon = VsopFormula2(model[LON_INDEX2], t, true);
      const lat = VsopFormula2(model[LAT_INDEX2], t, false);
      const rad = VsopFormula2(model[RAD_INDEX2], t, false);
      const dlon_dt = VsopDeriv2(model[LON_INDEX2], t);
      const dlat_dt = VsopDeriv2(model[LAT_INDEX2], t);
      const drad_dt = VsopDeriv2(model[RAD_INDEX2], t);
      const coslon = Math.cos(lon);
      const sinlon = Math.sin(lon);
      const coslat = Math.cos(lat);
      const sinlat = Math.sin(lat);
      const vx = +(drad_dt * coslat * coslon) - rad * sinlat * coslon * dlat_dt - rad * coslat * sinlon * dlon_dt;
      const vy = +(drad_dt * coslat * sinlon) - rad * sinlat * sinlon * dlat_dt + rad * coslat * coslon * dlon_dt;
      const vz = +(drad_dt * sinlat) + rad * coslat * dlat_dt;
      const eclip_pos = VsopSphereToRect2(lon, lat, rad);
      const eclip_vel = [
        vx / DAYS_PER_MILLENNIUM2,
        vy / DAYS_PER_MILLENNIUM2,
        vz / DAYS_PER_MILLENNIUM2
      ];
      const equ_pos = VsopRotate2(eclip_pos);
      const equ_vel = VsopRotate2(eclip_vel);
      return new body_state_t2(tt, equ_pos, equ_vel);
    }
    function AdjustBarycenter2(ssb, time, body, pmass) {
      const shift = pmass / (pmass + SUN_GM2);
      const planet = CalcVsop2(vsop2[body], time);
      ssb.x += shift * planet.x;
      ssb.y += shift * planet.y;
      ssb.z += shift * planet.z;
    }
    function CalcSolarSystemBarycenter2(time) {
      const ssb = new Vector2(0, 0, 0, time);
      AdjustBarycenter2(ssb, time, Body2.Jupiter, JUPITER_GM2);
      AdjustBarycenter2(ssb, time, Body2.Saturn, SATURN_GM2);
      AdjustBarycenter2(ssb, time, Body2.Uranus, URANUS_GM2);
      AdjustBarycenter2(ssb, time, Body2.Neptune, NEPTUNE_GM2);
      return ssb;
    }
    var PLUTO_NUM_STATES2 = 51;
    var PLUTO_TIME_STEP2 = 29200;
    var PLUTO_DT2 = 146;
    var PLUTO_NSTEPS2 = 201;
    var PlutoStateTable2 = [
      [-73e4, [-26.118207232108, -14.376168177825, 3.384402515299], [0.0016339372163656, -0.0027861699588508, -0.0013585880229445]],
      [-700800, [41.974905202127, -0.448502952929, -12.770351505989], [73458569351457e-17, 0.0022785014891658, 48619778602049e-17]],
      [-671600, [14.706930780744, 44.269110540027, 9.353698474772], [-0.00210001479998, 22295915939915e-17, 70143443551414e-17]],
      [-642400, [-29.441003929957, -6.43016153057, 6.858481011305], [84495803960544e-17, -0.0030783914758711, -0.0012106305981192]],
      [-613200, [39.444396946234, -6.557989760571, -13.913760296463], [0.0011480029005873, 0.0022400006880665, 35168075922288e-17]],
      [-584e3, [20.2303809507, 43.266966657189, 7.382966091923], [-0.0019754081700585, 53457141292226e-17, 75929169129793e-17]],
      [-554800, [-30.65832536462, 2.093818874552, 9.880531138071], [61010603013347e-18, -0.0031326500935382, -99346125151067e-17]],
      [-525600, [35.737703251673, -12.587706024764, -14.677847247563], [0.0015802939375649, 0.0021347678412429, 19074436384343e-17]],
      [-496400, [25.466295188546, 41.367478338417, 5.216476873382], [-0.0018054401046468, 8328308359951e-16, 80260156912107e-17]],
      [-467200, [-29.847174904071, 10.636426313081, 12.297904180106], [-63257063052907e-17, -0.0029969577578221, -74476074151596e-17]],
      [-438e3, [30.774692107687, -18.236637015304, -14.945535879896], [0.0020113162005465, 0.0019353827024189, -20937793168297e-19]],
      [-408800, [30.243153324028, 38.656267888503, 2.938501750218], [-0.0016052508674468, 0.0011183495337525, 83333973416824e-17]],
      [-379600, [-27.288984772533, 18.643162147874, 14.023633623329], [-0.0011856388898191, -0.0027170609282181, -49015526126399e-17]],
      [-350400, [24.519605196774, -23.245756064727, -14.626862367368], [0.0024322321483154, 0.0016062008146048, -23369181613312e-17]],
      [-321200, [34.505274805875, 35.125338586954, 0.557361475637], [-0.0013824391637782, 0.0013833397561817, 84823598806262e-17]],
      [-292e3, [-23.275363915119, 25.818514298769, 15.055381588598], [-0.0016062295460975, -0.0023395961498533, -24377362639479e-17]],
      [-262800, [17.050384798092, -27.180376290126, -13.608963321694], [0.0028175521080578, 0.0011358749093955, -49548725258825e-17]],
      [-233600, [38.093671910285, 30.880588383337, -1.843688067413], [-0.0011317697153459, 0.0016128814698472, 84177586176055e-17]],
      [-204400, [-18.197852930878, 31.932869934309, 15.438294826279], [-0.0019117272501813, -0.0019146495909842, -19657304369835e-18]],
      [-175200, [8.528924039997, -29.618422200048, -11.805400994258], [0.0031034370787005, 5139363329243e-16, -77293066202546e-17]],
      [-146e3, [40.94685725864, 25.904973592021, -4.256336240499], [-83652705194051e-17, 0.0018129497136404, 8156422827306e-16]],
      [-116800, [-12.326958895325, 36.881883446292, 15.217158258711], [-0.0021166103705038, -0.001481442003599, 17401209844705e-17]],
      [-87600, [-0.633258375909, -30.018759794709, -9.17193287495], [0.0032016994581737, -25279858672148e-17, -0.0010411088271861]],
      [-58400, [42.936048423883, 20.344685584452, -6.588027007912], [-50525450073192e-17, 0.0019910074335507, 77440196540269e-17]],
      [-29200, [-5.975910552974, 40.61180995846, 14.470131723673], [-0.0022184202156107, -0.0010562361130164, 33652250216211e-17]],
      [0, [-9.875369580774, -27.978926224737, -5.753711824704], [0.0030287533248818, -0.0011276087003636, -0.0012651326732361]],
      [29200, [43.958831986165, 14.214147973292, -8.808306227163], [-14717608981871e-17, 0.0021404187242141, 71486567806614e-17]],
      [58400, [0.67813676352, 43.094461639362, 13.243238780721], [-0.0022358226110718, -63233636090933e-17, 47664798895648e-17]],
      [87600, [-18.282602096834, -23.30503958666, -1.766620508028], [0.0025567245263557, -0.0019902940754171, -0.0013943491701082]],
      [116800, [43.873338744526, 7.700705617215, -10.814273666425], [23174803055677e-17, 0.0022402163127924, 62988756452032e-17]],
      [146e3, [7.392949027906, 44.382678951534, 11.629500214854], [-0.002193281545383, -21751799585364e-17, 59556516201114e-17]],
      [175200, [-24.981690229261, -16.204012851426, 2.466457544298], [0.001819398914958, -0.0026765419531201, -0.0013848283502247]],
      [204400, [42.530187039511, 0.845935508021, -12.554907527683], [65059779150669e-17, 0.0022725657282262, 51133743202822e-17]],
      [233600, [13.999526486822, 44.462363044894, 9.669418486465], [-0.0021079296569252, 17533423831993e-17, 69128485798076e-17]],
      [262800, [-29.184024803031, -7.371243995762, 6.493275957928], [93581363109681e-17, -0.0030610357109184, -0.0012364201089345]],
      [292e3, [39.831980671753, -6.078405766765, -13.909815358656], [0.0011117769689167, 0.0022362097830152, 36230548231153e-17]],
      [321200, [20.294955108476, 43.417190420251, 7.450091985932], [-0.0019742157451535, 53102050468554e-17, 75938408813008e-17]],
      [350400, [-30.66999230216, 2.318743558955, 9.973480913858], [45605107450676e-18, -0.0031308219926928, -99066533301924e-17]],
      [379600, [35.626122155983, -12.897647509224, -14.777586508444], [0.0016015684949743, 0.0021171931182284, 18002516202204e-17]],
      [408800, [26.133186148561, 41.232139187599, 5.00640132622], [-0.0017857704419579, 86046232702817e-17, 80614690298954e-17]],
      [438e3, [-29.57674022923, 11.863535943587, 12.631323039872], [-72292830060955e-17, -0.0029587820140709, -708242964503e-15]],
      [467200, [29.910805787391, -19.159019294, -15.013363865194], [0.0020871080437997, 0.0018848372554514, -38528655083926e-18]],
      [496400, [31.375957451819, 38.050372720763, 2.433138343754], [-0.0015546055556611, 0.0011699815465629, 83565439266001e-17]],
      [525600, [-26.360071336928, 20.662505904952, 14.414696258958], [-0.0013142373118349, -0.0026236647854842, -42542017598193e-17]],
      [554800, [22.599441488648, -24.508879898306, -14.484045731468], [0.0025454108304806, 0.0014917058755191, -30243665086079e-17]],
      [584e3, [35.877864013014, 33.894226366071, -0.224524636277], [-0.0012941245730845, 0.0014560427668319, 84762160640137e-17]],
      [613200, [-21.538149762417, 28.204068269761, 15.321973799534], [-0.001731211740901, -0.0021939631314577, -1631691327518e-16]],
      [642400, [13.971521374415, -28.339941764789, -13.083792871886], [0.0029334630526035, 91860931752944e-17, -59939422488627e-17]],
      [671600, [39.526942044143, 28.93989736011, -2.872799527539], [-0.0010068481658095, 0.001702113288809, 83578230511981e-17]],
      [700800, [-15.576200701394, 34.399412961275, 15.466033737854], [-0.0020098814612884, -0.0017191109825989, 70414782780416e-18]],
      [73e4, [4.24325283709, -30.118201690825, -10.707441231349], [0.0031725847067411, 1609846120227e-16, -90672150593868e-17]]
    ];
    var TerseVector2 = class _TerseVector {
      constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
      }
      clone() {
        return new _TerseVector(this.x, this.y, this.z);
      }
      ToAstroVector(t) {
        return new Vector2(this.x, this.y, this.z, t);
      }
      static zero() {
        return new _TerseVector(0, 0, 0);
      }
      quadrature() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      add(other) {
        return new _TerseVector(this.x + other.x, this.y + other.y, this.z + other.z);
      }
      sub(other) {
        return new _TerseVector(this.x - other.x, this.y - other.y, this.z - other.z);
      }
      incr(other) {
        this.x += other.x;
        this.y += other.y;
        this.z += other.z;
      }
      decr(other) {
        this.x -= other.x;
        this.y -= other.y;
        this.z -= other.z;
      }
      mul(scalar) {
        return new _TerseVector(scalar * this.x, scalar * this.y, scalar * this.z);
      }
      div(scalar) {
        return new _TerseVector(this.x / scalar, this.y / scalar, this.z / scalar);
      }
      mean(other) {
        return new _TerseVector((this.x + other.x) / 2, (this.y + other.y) / 2, (this.z + other.z) / 2);
      }
      neg() {
        return new _TerseVector(-this.x, -this.y, -this.z);
      }
    };
    var body_state_t2 = class _body_state_t {
      constructor(tt, r, v) {
        this.tt = tt;
        this.r = r;
        this.v = v;
      }
      clone() {
        return new _body_state_t(this.tt, this.r, this.v);
      }
      sub(other) {
        return new _body_state_t(this.tt, this.r.sub(other.r), this.v.sub(other.v));
      }
    };
    function BodyStateFromTable2(entry) {
      let [tt, [rx, ry, rz], [vx, vy, vz]] = entry;
      return new body_state_t2(tt, new TerseVector2(rx, ry, rz), new TerseVector2(vx, vy, vz));
    }
    function AdjustBarycenterPosVel2(ssb, tt, body, planet_gm) {
      const shift = planet_gm / (planet_gm + SUN_GM2);
      const planet = CalcVsopPosVel2(vsop2[body], tt);
      ssb.r.incr(planet.r.mul(shift));
      ssb.v.incr(planet.v.mul(shift));
      return planet;
    }
    function AccelerationIncrement2(small_pos, gm, major_pos) {
      const delta = major_pos.sub(small_pos);
      const r2 = delta.quadrature();
      return delta.mul(gm / (r2 * Math.sqrt(r2)));
    }
    var major_bodies_t2 = class {
      constructor(tt) {
        let ssb = new body_state_t2(tt, new TerseVector2(0, 0, 0), new TerseVector2(0, 0, 0));
        this.Jupiter = AdjustBarycenterPosVel2(ssb, tt, Body2.Jupiter, JUPITER_GM2);
        this.Saturn = AdjustBarycenterPosVel2(ssb, tt, Body2.Saturn, SATURN_GM2);
        this.Uranus = AdjustBarycenterPosVel2(ssb, tt, Body2.Uranus, URANUS_GM2);
        this.Neptune = AdjustBarycenterPosVel2(ssb, tt, Body2.Neptune, NEPTUNE_GM2);
        this.Jupiter.r.decr(ssb.r);
        this.Jupiter.v.decr(ssb.v);
        this.Saturn.r.decr(ssb.r);
        this.Saturn.v.decr(ssb.v);
        this.Uranus.r.decr(ssb.r);
        this.Uranus.v.decr(ssb.v);
        this.Neptune.r.decr(ssb.r);
        this.Neptune.v.decr(ssb.v);
        this.Sun = new body_state_t2(tt, ssb.r.mul(-1), ssb.v.mul(-1));
      }
      Acceleration(pos) {
        let acc = AccelerationIncrement2(pos, SUN_GM2, this.Sun.r);
        acc.incr(AccelerationIncrement2(pos, JUPITER_GM2, this.Jupiter.r));
        acc.incr(AccelerationIncrement2(pos, SATURN_GM2, this.Saturn.r));
        acc.incr(AccelerationIncrement2(pos, URANUS_GM2, this.Uranus.r));
        acc.incr(AccelerationIncrement2(pos, NEPTUNE_GM2, this.Neptune.r));
        return acc;
      }
    };
    var body_grav_calc_t2 = class _body_grav_calc_t {
      constructor(tt, r, v, a) {
        this.tt = tt;
        this.r = r;
        this.v = v;
        this.a = a;
      }
      clone() {
        return new _body_grav_calc_t(this.tt, this.r.clone(), this.v.clone(), this.a.clone());
      }
    };
    var grav_sim_t2 = class {
      constructor(bary, grav) {
        this.bary = bary;
        this.grav = grav;
      }
    };
    function UpdatePosition2(dt, r, v, a) {
      return new TerseVector2(r.x + dt * (v.x + dt * a.x / 2), r.y + dt * (v.y + dt * a.y / 2), r.z + dt * (v.z + dt * a.z / 2));
    }
    function UpdateVelocity2(dt, v, a) {
      return new TerseVector2(v.x + dt * a.x, v.y + dt * a.y, v.z + dt * a.z);
    }
    function GravSim2(tt2, calc1) {
      const dt = tt2 - calc1.tt;
      const bary2 = new major_bodies_t2(tt2);
      const approx_pos = UpdatePosition2(dt, calc1.r, calc1.v, calc1.a);
      const mean_acc = bary2.Acceleration(approx_pos).mean(calc1.a);
      const pos = UpdatePosition2(dt, calc1.r, calc1.v, mean_acc);
      const vel = calc1.v.add(mean_acc.mul(dt));
      const acc = bary2.Acceleration(pos);
      const grav = new body_grav_calc_t2(tt2, pos, vel, acc);
      return new grav_sim_t2(bary2, grav);
    }
    var pluto_cache2 = [];
    function ClampIndex2(frac, nsteps) {
      const index = Math.floor(frac);
      if (index < 0)
        return 0;
      if (index >= nsteps)
        return nsteps - 1;
      return index;
    }
    function GravFromState2(entry) {
      const state = BodyStateFromTable2(entry);
      const bary = new major_bodies_t2(state.tt);
      const r = state.r.add(bary.Sun.r);
      const v = state.v.add(bary.Sun.v);
      const a = bary.Acceleration(r);
      const grav = new body_grav_calc_t2(state.tt, r, v, a);
      return new grav_sim_t2(bary, grav);
    }
    function GetSegment2(cache, tt) {
      const t0 = PlutoStateTable2[0][0];
      if (tt < t0 || tt > PlutoStateTable2[PLUTO_NUM_STATES2 - 1][0]) {
        return null;
      }
      const seg_index = ClampIndex2((tt - t0) / PLUTO_TIME_STEP2, PLUTO_NUM_STATES2 - 1);
      if (!cache[seg_index]) {
        const seg = cache[seg_index] = [];
        seg[0] = GravFromState2(PlutoStateTable2[seg_index]).grav;
        seg[PLUTO_NSTEPS2 - 1] = GravFromState2(PlutoStateTable2[seg_index + 1]).grav;
        let i;
        let step_tt = seg[0].tt;
        for (i = 1; i < PLUTO_NSTEPS2 - 1; ++i)
          seg[i] = GravSim2(step_tt += PLUTO_DT2, seg[i - 1]).grav;
        step_tt = seg[PLUTO_NSTEPS2 - 1].tt;
        var reverse = [];
        reverse[PLUTO_NSTEPS2 - 1] = seg[PLUTO_NSTEPS2 - 1];
        for (i = PLUTO_NSTEPS2 - 2; i > 0; --i)
          reverse[i] = GravSim2(step_tt -= PLUTO_DT2, reverse[i + 1]).grav;
        for (i = PLUTO_NSTEPS2 - 2; i > 0; --i) {
          const ramp = i / (PLUTO_NSTEPS2 - 1);
          seg[i].r = seg[i].r.mul(1 - ramp).add(reverse[i].r.mul(ramp));
          seg[i].v = seg[i].v.mul(1 - ramp).add(reverse[i].v.mul(ramp));
          seg[i].a = seg[i].a.mul(1 - ramp).add(reverse[i].a.mul(ramp));
        }
      }
      return cache[seg_index];
    }
    function CalcPlutoOneWay2(entry, target_tt, dt) {
      let sim = GravFromState2(entry);
      const n = Math.ceil((target_tt - sim.grav.tt) / dt);
      for (let i = 0; i < n; ++i)
        sim = GravSim2(i + 1 === n ? target_tt : sim.grav.tt + dt, sim.grav);
      return sim;
    }
    function CalcPluto2(time, helio) {
      let r, v, bary;
      const seg = GetSegment2(pluto_cache2, time.tt);
      if (!seg) {
        let sim;
        if (time.tt < PlutoStateTable2[0][0])
          sim = CalcPlutoOneWay2(PlutoStateTable2[0], time.tt, -PLUTO_DT2);
        else
          sim = CalcPlutoOneWay2(PlutoStateTable2[PLUTO_NUM_STATES2 - 1], time.tt, +PLUTO_DT2);
        r = sim.grav.r;
        v = sim.grav.v;
        bary = sim.bary;
      } else {
        const left = ClampIndex2((time.tt - seg[0].tt) / PLUTO_DT2, PLUTO_NSTEPS2 - 1);
        const s1 = seg[left];
        const s2 = seg[left + 1];
        const acc = s1.a.mean(s2.a);
        const ra = UpdatePosition2(time.tt - s1.tt, s1.r, s1.v, acc);
        const va = UpdateVelocity2(time.tt - s1.tt, s1.v, acc);
        const rb = UpdatePosition2(time.tt - s2.tt, s2.r, s2.v, acc);
        const vb = UpdateVelocity2(time.tt - s2.tt, s2.v, acc);
        const ramp = (time.tt - s1.tt) / PLUTO_DT2;
        r = ra.mul(1 - ramp).add(rb.mul(ramp));
        v = va.mul(1 - ramp).add(vb.mul(ramp));
      }
      if (helio) {
        if (!bary)
          bary = new major_bodies_t2(time.tt);
        r = r.sub(bary.Sun.r);
        v = v.sub(bary.Sun.v);
      }
      return new StateVector2(r.x, r.y, r.z, v.x, v.y, v.z, time);
    }
    var Rotation_JUP_EQJ2 = new RotationMatrix2([
      [0.999432765338654, -0.0336771074697641, 0],
      [0.0303959428906285, 0.902057912352809, 0.430543388542295],
      [-0.0144994559663353, -0.430299169409101, 0.902569881273754]
    ]);
    var JupiterMoonModel = [
      // [0] Io
      {
        mu: 282489428433814e-21,
        al: [1.446213296021224, 3.5515522861824],
        a: [
          [0.0028210960212903, 0, 0]
        ],
        l: [
          [-1925258348666e-16, 4.9369589722645, 0.01358483658305],
          [-970803596076e-16, 4.3188796477322, 0.01303413843243],
          [-8988174165e-14, 1.9080016428617, 0.00305064867158],
          [-553101050262e-16, 1.4936156681569, 0.01293892891155]
        ],
        z: [
          [0.0041510849668155, 4.089939635545, -0.01290686414666],
          [6260521444113e-16, 1.446188898627, 3.5515522949802],
          [352747346169e-16, 2.1256287034578, 12727416567e-14]
        ],
        zeta: [
          [3142172466014e-16, 2.7964219722923, -0.002315096098],
          [904169207946e-16, 1.0477061879627, -56920638196e-14]
        ]
      },
      // [1] Europa
      {
        mu: 282483274392893e-21,
        al: [-0.3735263437471362, 1.76932271112347],
        a: [
          [0.0044871037804314, 0, 0],
          [4324367498e-16, 1.819645606291, 1.7822295777568]
        ],
        l: [
          [8576433172936e-16, 4.3188693178264, 0.01303413830805],
          [4549582875086e-16, 1.4936531751079, 0.01293892881962],
          [3248939825174e-16, 1.8196494533458, 1.7822295777568],
          [-3074250079334e-16, 4.9377037005911, 0.01358483286724],
          [1982386144784e-16, 1.907986905476, 0.00305101212869],
          [1834063551804e-16, 2.1402853388529, 0.00145009789338],
          [-1434383188452e-16, 5.622214036663, 0.89111478887838],
          [-771939140944e-16, 4.300272437235, 2.6733443704266]
        ],
        z: [
          [-0.0093589104136341, 4.0899396509039, -0.01290686414666],
          [2988994545555e-16, 5.9097265185595, 1.7693227079462],
          [213903639035e-15, 2.1256289300016, 12727418407e-14],
          [1980963564781e-16, 2.743516829265, 67797343009e-14],
          [1210388158965e-16, 5.5839943711203, 320566149e-13],
          [837042048393e-16, 1.6094538368039, -0.90402165808846],
          [823525166369e-16, 1.4461887708689, 3.5515522949802]
        ],
        zeta: [
          [0.0040404917832303, 1.0477063169425, -5692064054e-13],
          [2200421034564e-16, 3.3368857864364, -12491307307e-14],
          [1662544744719e-16, 2.4134862374711, 0],
          [590282470983e-16, 5.9719930968366, -3056160225e-14]
        ]
      },
      // [2] Ganymede
      {
        mu: 282498184184723e-21,
        al: [0.2874089391143348, 0.878207923589328],
        a: [
          [0.0071566594572575, 0, 0],
          [1393029911e-15, 1.1586745884981, 2.6733443704266]
        ],
        l: [
          [2310797886226e-16, 2.1402987195942, 0.00145009784384],
          [-1828635964118e-16, 4.3188672736968, 0.01303413828263],
          [1512378778204e-16, 4.9373102372298, 0.01358483481252],
          [-1163720969778e-16, 4.300265986149, 2.6733443704266],
          [-955478069846e-16, 1.4936612842567, 0.01293892879857],
          [815246854464e-16, 5.6222137132535, 0.89111478887838],
          [-801219679602e-16, 1.2995922951532, 1.0034433456729],
          [-607017260182e-16, 0.64978769669238, 0.50172167043264]
        ],
        z: [
          [0.0014289811307319, 2.1256295942739, 12727413029e-14],
          [771093122676e-15, 5.5836330003496, 320643411e-13],
          [5925911780766e-16, 4.0899396636448, -0.01290686414666],
          [2045597496146e-16, 5.2713683670372, -0.12523544076106],
          [1785118648258e-16, 0.28743156721063, 0.8782079244252],
          [1131999784893e-16, 1.4462127277818, 3.5515522949802],
          [-65877816921e-15, 2.2702423990985, -1.7951364394537],
          [497058888328e-16, 5.9096792204858, 1.7693227129285]
        ],
        zeta: [
          [0.0015932721570848, 3.3368862796665, -12491307058e-14],
          [8533093128905e-16, 2.4133881688166, 0],
          [3513347911037e-16, 5.9720789850127, -3056101771e-14],
          [-1441929255483e-16, 1.0477061764435, -56920632124e-14]
        ]
      },
      // [3] Callisto
      {
        mu: 282492144889909e-21,
        al: [-0.3620341291375704, 0.376486233433828],
        a: [
          [0.0125879701715314, 0, 0],
          [3595204947e-15, 0.64965776007116, 0.50172168165034],
          [27580210652e-16, 1.808423578151, 3.1750660413359]
        ],
        l: [
          [5586040123824e-16, 2.1404207189815, 0.00145009793231],
          [-3805813868176e-16, 2.7358844897853, 2972965062e-14],
          [2205152863262e-16, 0.649796525964, 0.5017216724358],
          [1877895151158e-16, 1.8084787604005, 3.1750660413359],
          [766916975242e-16, 6.2720114319755, 1.3928364636651],
          [747056855106e-16, 1.2995916202344, 1.0034433456729]
        ],
        z: [
          [0.0073755808467977, 5.5836071576084, 3206509914e-14],
          [2065924169942e-16, 5.9209831565786, 0.37648624194703],
          [1589869764021e-16, 0.28744006242623, 0.8782079244252],
          [-1561131605348e-16, 2.1257397865089, 12727441285e-14],
          [1486043380971e-16, 1.4462134301023, 3.5515522949802],
          [635073108731e-16, 5.9096803285954, 1.7693227129285],
          [599351698525e-16, 4.1125517584798, -2.7985797954589],
          [540660842731e-16, 5.5390350845569, 0.00286834082283],
          [-489596900866e-16, 4.6218149483338, -0.62695712529519]
        ],
        zeta: [
          [0.0038422977898495, 2.4133922085557, 0],
          [0.0022453891791894, 5.9721736773277, -3056125525e-14],
          [-2604479450559e-16, 3.3368746306409, -12491309972e-14],
          [33211214323e-15, 5.5604137742337, 0.00290037688507]
        ]
      }
    ];
    var JupiterMoonsInfo = class {
      constructor(io, europa, ganymede, callisto) {
        this.io = io;
        this.europa = europa;
        this.ganymede = ganymede;
        this.callisto = callisto;
      }
    };
    exports.JupiterMoonsInfo = JupiterMoonsInfo;
    function JupiterMoon_elem2pv(time, mu, elem) {
      const A = elem[0];
      const AL = elem[1];
      const K = elem[2];
      const H = elem[3];
      const Q = elem[4];
      const P = elem[5];
      const AN = Math.sqrt(mu / (A * A * A));
      let CE, SE, DE;
      let EE = AL + K * Math.sin(AL) - H * Math.cos(AL);
      do {
        CE = Math.cos(EE);
        SE = Math.sin(EE);
        DE = (AL - EE + K * SE - H * CE) / (1 - K * CE - H * SE);
        EE += DE;
      } while (Math.abs(DE) >= 1e-12);
      CE = Math.cos(EE);
      SE = Math.sin(EE);
      const DLE = H * CE - K * SE;
      const RSAM1 = -K * CE - H * SE;
      const ASR = 1 / (1 + RSAM1);
      const PHI = Math.sqrt(1 - K * K - H * H);
      const PSI = 1 / (1 + PHI);
      const X1 = A * (CE - K - PSI * H * DLE);
      const Y1 = A * (SE - H + PSI * K * DLE);
      const VX1 = AN * ASR * A * (-SE - PSI * H * RSAM1);
      const VY1 = AN * ASR * A * (+CE + PSI * K * RSAM1);
      const F2 = 2 * Math.sqrt(1 - Q * Q - P * P);
      const P2 = 1 - 2 * P * P;
      const Q2 = 1 - 2 * Q * Q;
      const PQ = 2 * P * Q;
      return new StateVector2(X1 * P2 + Y1 * PQ, X1 * PQ + Y1 * Q2, (Q * Y1 - X1 * P) * F2, VX1 * P2 + VY1 * PQ, VX1 * PQ + VY1 * Q2, (Q * VY1 - VX1 * P) * F2, time);
    }
    function CalcJupiterMoon(time, m) {
      const t = time.tt + 18262.5;
      const elem = [0, m.al[0] + t * m.al[1], 0, 0, 0, 0];
      for (let [amplitude, phase, frequency] of m.a)
        elem[0] += amplitude * Math.cos(phase + t * frequency);
      for (let [amplitude, phase, frequency] of m.l)
        elem[1] += amplitude * Math.sin(phase + t * frequency);
      elem[1] %= PI22;
      if (elem[1] < 0)
        elem[1] += PI22;
      for (let [amplitude, phase, frequency] of m.z) {
        const arg = phase + t * frequency;
        elem[2] += amplitude * Math.cos(arg);
        elem[3] += amplitude * Math.sin(arg);
      }
      for (let [amplitude, phase, frequency] of m.zeta) {
        const arg = phase + t * frequency;
        elem[4] += amplitude * Math.cos(arg);
        elem[5] += amplitude * Math.sin(arg);
      }
      const state = JupiterMoon_elem2pv(time, m.mu, elem);
      return RotateState(Rotation_JUP_EQJ2, state);
    }
    function JupiterMoons(date) {
      const time = new AstroTime2(date);
      return new JupiterMoonsInfo(CalcJupiterMoon(time, JupiterMoonModel[0]), CalcJupiterMoon(time, JupiterMoonModel[1]), CalcJupiterMoon(time, JupiterMoonModel[2]), CalcJupiterMoon(time, JupiterMoonModel[3]));
    }
    exports.JupiterMoons = JupiterMoons;
    function HelioVector2(body, date) {
      var time = MakeTime2(date);
      if (body in vsop2)
        return CalcVsop2(vsop2[body], time);
      if (body === Body2.Pluto) {
        const p = CalcPluto2(time, true);
        return new Vector2(p.x, p.y, p.z, time);
      }
      if (body === Body2.Sun)
        return new Vector2(0, 0, 0, time);
      if (body === Body2.Moon) {
        var e = CalcVsop2(vsop2.Earth, time);
        var m = GeoMoon2(time);
        return new Vector2(e.x + m.x, e.y + m.y, e.z + m.z, time);
      }
      if (body === Body2.EMB) {
        const e2 = CalcVsop2(vsop2.Earth, time);
        const m2 = GeoMoon2(time);
        const denom = 1 + EARTH_MOON_MASS_RATIO2;
        return new Vector2(e2.x + m2.x / denom, e2.y + m2.y / denom, e2.z + m2.z / denom, time);
      }
      if (body === Body2.SSB)
        return CalcSolarSystemBarycenter2(time);
      const star = UserDefinedStar2(body);
      if (star) {
        const sphere = new Spherical2(star.dec, 15 * star.ra, star.dist);
        return VectorFromSphere2(sphere, time);
      }
      throw `HelioVector: Unknown body "${body}"`;
    }
    exports.HelioVector = HelioVector2;
    function HelioDistance(body, date) {
      const star = UserDefinedStar2(body);
      if (star)
        return star.dist;
      const time = MakeTime2(date);
      if (body in vsop2)
        return VsopFormula2(vsop2[body][RAD_INDEX2], time.tt / DAYS_PER_MILLENNIUM2, false);
      return HelioVector2(body, time).Length();
    }
    exports.HelioDistance = HelioDistance;
    function CorrectLightTravel2(func, time) {
      let ltime = time;
      let dt = 0;
      for (let iter = 0; iter < 10; ++iter) {
        const pos = func(ltime);
        const lt = pos.Length() / exports.C_AUDAY;
        if (lt > 1)
          throw `Object is too distant for light-travel solver.`;
        const ltime2 = time.AddDays(-lt);
        dt = Math.abs(ltime2.tt - ltime.tt);
        if (dt < 1e-9)
          return pos;
        ltime = ltime2;
      }
      throw `Light-travel time solver did not converge: dt = ${dt}`;
    }
    exports.CorrectLightTravel = CorrectLightTravel2;
    var BodyPosition2 = class {
      constructor(observerBody, targetBody, aberration, observerPos) {
        this.observerBody = observerBody;
        this.targetBody = targetBody;
        this.aberration = aberration;
        this.observerPos = observerPos;
      }
      Position(time) {
        if (this.aberration) {
          this.observerPos = HelioVector2(this.observerBody, time);
        } else {
        }
        const targetPos = HelioVector2(this.targetBody, time);
        return new Vector2(targetPos.x - this.observerPos.x, targetPos.y - this.observerPos.y, targetPos.z - this.observerPos.z, time);
      }
    };
    function BackdatePosition2(date, observerBody, targetBody, aberration) {
      VerifyBoolean2(aberration);
      const time = MakeTime2(date);
      if (UserDefinedStar2(targetBody)) {
        const tvec = HelioVector2(targetBody, time);
        if (aberration) {
          const ostate = HelioState2(observerBody, time);
          const rvec = new Vector2(tvec.x - ostate.x, tvec.y - ostate.y, tvec.z - ostate.z, time);
          const s = exports.C_AUDAY / rvec.Length();
          return new Vector2(rvec.x + ostate.vx / s, rvec.y + ostate.vy / s, rvec.z + ostate.vz / s, time);
        }
        const ovec = HelioVector2(observerBody, time);
        return new Vector2(tvec.x - ovec.x, tvec.y - ovec.y, tvec.z - ovec.z, time);
      }
      let observerPos;
      if (aberration) {
        observerPos = new Vector2(0, 0, 0, time);
      } else {
        observerPos = HelioVector2(observerBody, time);
      }
      const bpos = new BodyPosition2(observerBody, targetBody, aberration, observerPos);
      return CorrectLightTravel2((t) => bpos.Position(t), time);
    }
    exports.BackdatePosition = BackdatePosition2;
    function GeoVector2(body, date, aberration) {
      VerifyBoolean2(aberration);
      const time = MakeTime2(date);
      switch (body) {
        case Body2.Earth:
          return new Vector2(0, 0, 0, time);
        case Body2.Moon:
          return GeoMoon2(time);
        default:
          const vec = BackdatePosition2(time, Body2.Earth, body, aberration);
          vec.t = time;
          return vec;
      }
    }
    exports.GeoVector = GeoVector2;
    function ExportState2(terse, time) {
      return new StateVector2(terse.r.x, terse.r.y, terse.r.z, terse.v.x, terse.v.y, terse.v.z, time);
    }
    function BaryState(body, date) {
      const time = MakeTime2(date);
      if (body === Body2.SSB) {
        return new StateVector2(0, 0, 0, 0, 0, 0, time);
      }
      if (body === Body2.Pluto) {
        return CalcPluto2(time, false);
      }
      const bary = new major_bodies_t2(time.tt);
      switch (body) {
        case Body2.Sun:
          return ExportState2(bary.Sun, time);
        case Body2.Jupiter:
          return ExportState2(bary.Jupiter, time);
        case Body2.Saturn:
          return ExportState2(bary.Saturn, time);
        case Body2.Uranus:
          return ExportState2(bary.Uranus, time);
        case Body2.Neptune:
          return ExportState2(bary.Neptune, time);
        case Body2.Moon:
        case Body2.EMB:
          const earth = CalcVsopPosVel2(vsop2[Body2.Earth], time.tt);
          const state = body === Body2.Moon ? GeoMoonState2(time) : GeoEmbState2(time);
          return new StateVector2(state.x + bary.Sun.r.x + earth.r.x, state.y + bary.Sun.r.y + earth.r.y, state.z + bary.Sun.r.z + earth.r.z, state.vx + bary.Sun.v.x + earth.v.x, state.vy + bary.Sun.v.y + earth.v.y, state.vz + bary.Sun.v.z + earth.v.z, time);
      }
      if (body in vsop2) {
        const planet = CalcVsopPosVel2(vsop2[body], time.tt);
        return new StateVector2(bary.Sun.r.x + planet.r.x, bary.Sun.r.y + planet.r.y, bary.Sun.r.z + planet.r.z, bary.Sun.v.x + planet.v.x, bary.Sun.v.y + planet.v.y, bary.Sun.v.z + planet.v.z, time);
      }
      throw `BaryState: Unsupported body "${body}"`;
    }
    exports.BaryState = BaryState;
    function HelioState2(body, date) {
      const time = MakeTime2(date);
      switch (body) {
        case Body2.Sun:
          return new StateVector2(0, 0, 0, 0, 0, 0, time);
        case Body2.SSB:
          const bary = new major_bodies_t2(time.tt);
          return new StateVector2(-bary.Sun.r.x, -bary.Sun.r.y, -bary.Sun.r.z, -bary.Sun.v.x, -bary.Sun.v.y, -bary.Sun.v.z, time);
        case Body2.Mercury:
        case Body2.Venus:
        case Body2.Earth:
        case Body2.Mars:
        case Body2.Jupiter:
        case Body2.Saturn:
        case Body2.Uranus:
        case Body2.Neptune:
          const planet = CalcVsopPosVel2(vsop2[body], time.tt);
          return ExportState2(planet, time);
        case Body2.Pluto:
          return CalcPluto2(time, true);
        case Body2.Moon:
        case Body2.EMB:
          const earth = CalcVsopPosVel2(vsop2.Earth, time.tt);
          const state = body == Body2.Moon ? GeoMoonState2(time) : GeoEmbState2(time);
          return new StateVector2(state.x + earth.r.x, state.y + earth.r.y, state.z + earth.r.z, state.vx + earth.v.x, state.vy + earth.v.y, state.vz + earth.v.z, time);
        default:
          if (UserDefinedStar2(body)) {
            const vec = HelioVector2(body, time);
            return new StateVector2(vec.x, vec.y, vec.z, 0, 0, 0, time);
          }
          throw `HelioState: Unsupported body "${body}"`;
      }
    }
    exports.HelioState = HelioState2;
    function QuadInterp2(tm, dt, fa, fm, fb) {
      let Q = (fb + fa) / 2 - fm;
      let R = (fb - fa) / 2;
      let S = fm;
      let x;
      if (Q == 0) {
        if (R == 0) {
          return null;
        }
        x = -S / R;
        if (x < -1 || x > 1)
          return null;
      } else {
        let u = R * R - 4 * Q * S;
        if (u <= 0)
          return null;
        let ru = Math.sqrt(u);
        let x1 = (-R + ru) / (2 * Q);
        let x2 = (-R - ru) / (2 * Q);
        if (-1 <= x1 && x1 <= 1) {
          if (-1 <= x2 && x2 <= 1)
            return null;
          x = x1;
        } else if (-1 <= x2 && x2 <= 1) {
          x = x2;
        } else {
          return null;
        }
      }
      let t = tm + x * dt;
      let df_dt = (2 * Q * x + R) / dt;
      return { t, df_dt };
    }
    function Search2(f, t1, t2, options) {
      const dt_tolerance_seconds = VerifyNumber2(options && options.dt_tolerance_seconds || 1);
      const dt_days = Math.abs(dt_tolerance_seconds / SECONDS_PER_DAY2);
      let f1 = options && options.init_f1 || f(t1);
      let f2 = options && options.init_f2 || f(t2);
      let fmid = NaN;
      let iter = 0;
      let iter_limit = options && options.iter_limit || 20;
      let calc_fmid = true;
      while (true) {
        if (++iter > iter_limit)
          throw `Excessive iteration in Search()`;
        let tmid = InterpolateTime2(t1, t2, 0.5);
        let dt = tmid.ut - t1.ut;
        if (Math.abs(dt) < dt_days) {
          return tmid;
        }
        if (calc_fmid)
          fmid = f(tmid);
        else
          calc_fmid = true;
        let q = QuadInterp2(tmid.ut, t2.ut - tmid.ut, f1, fmid, f2);
        if (q) {
          let tq = MakeTime2(q.t);
          let fq = f(tq);
          if (q.df_dt !== 0) {
            if (Math.abs(fq / q.df_dt) < dt_days) {
              return tq;
            }
            let dt_guess = 1.2 * Math.abs(fq / q.df_dt);
            if (dt_guess < dt / 10) {
              let tleft = tq.AddDays(-dt_guess);
              let tright = tq.AddDays(+dt_guess);
              if ((tleft.ut - t1.ut) * (tleft.ut - t2.ut) < 0) {
                if ((tright.ut - t1.ut) * (tright.ut - t2.ut) < 0) {
                  let fleft = f(tleft);
                  let fright = f(tright);
                  if (fleft < 0 && fright >= 0) {
                    f1 = fleft;
                    f2 = fright;
                    t1 = tleft;
                    t2 = tright;
                    fmid = fq;
                    calc_fmid = false;
                    continue;
                  }
                }
              }
            }
          }
        }
        if (f1 < 0 && fmid >= 0) {
          t2 = tmid;
          f2 = fmid;
          continue;
        }
        if (fmid < 0 && f2 >= 0) {
          t1 = tmid;
          f1 = fmid;
          continue;
        }
        return null;
      }
    }
    exports.Search = Search2;
    function LongitudeOffset2(diff) {
      let offset = diff;
      while (offset <= -180)
        offset += 360;
      while (offset > 180)
        offset -= 360;
      return offset;
    }
    function NormalizeLongitude(lon) {
      while (lon < 0)
        lon += 360;
      while (lon >= 360)
        lon -= 360;
      return lon;
    }
    function SearchSunLongitude2(targetLon, dateStart, limitDays) {
      function sun_offset(t) {
        let pos = SunPosition2(t);
        return LongitudeOffset2(pos.elon - targetLon);
      }
      VerifyNumber2(targetLon);
      VerifyNumber2(limitDays);
      let t1 = MakeTime2(dateStart);
      let t2 = t1.AddDays(limitDays);
      return Search2(sun_offset, t1, t2, { dt_tolerance_seconds: 0.01 });
    }
    exports.SearchSunLongitude = SearchSunLongitude2;
    function PairLongitude(body1, body2, date) {
      if (body1 === Body2.Earth || body2 === Body2.Earth)
        throw "The Earth does not have a longitude as seen from itself.";
      const time = MakeTime2(date);
      const vector1 = GeoVector2(body1, time, false);
      const eclip1 = Ecliptic(vector1);
      const vector2 = GeoVector2(body2, time, false);
      const eclip2 = Ecliptic(vector2);
      return NormalizeLongitude(eclip1.elon - eclip2.elon);
    }
    exports.PairLongitude = PairLongitude;
    function AngleFromSun(body, date) {
      if (body == Body2.Earth)
        throw "The Earth does not have an angle as seen from itself.";
      const time = MakeTime2(date);
      const sv = GeoVector2(Body2.Sun, time, true);
      const bv = GeoVector2(body, time, true);
      const angle = AngleBetween(sv, bv);
      return angle;
    }
    exports.AngleFromSun = AngleFromSun;
    function EclipticLongitude(body, date) {
      if (body === Body2.Sun)
        throw "Cannot calculate heliocentric longitude of the Sun.";
      const hv = HelioVector2(body, date);
      const eclip = Ecliptic(hv);
      return eclip.elon;
    }
    exports.EclipticLongitude = EclipticLongitude;
    function VisualMagnitude(body, phase, helio_dist, geo_dist) {
      let c0, c1 = 0, c2 = 0, c3 = 0;
      switch (body) {
        case Body2.Mercury:
          c0 = -0.6;
          c1 = 4.98;
          c2 = -4.88;
          c3 = 3.02;
          break;
        case Body2.Venus:
          if (phase < 163.6) {
            c0 = -4.47;
            c1 = 1.03;
            c2 = 0.57;
            c3 = 0.13;
          } else {
            c0 = 0.98;
            c1 = -1.02;
          }
          break;
        case Body2.Mars:
          c0 = -1.52;
          c1 = 1.6;
          break;
        case Body2.Jupiter:
          c0 = -9.4;
          c1 = 0.5;
          break;
        case Body2.Uranus:
          c0 = -7.19;
          c1 = 0.25;
          break;
        case Body2.Neptune:
          c0 = -6.87;
          break;
        case Body2.Pluto:
          c0 = -1;
          c1 = 4;
          break;
        default:
          throw `VisualMagnitude: unsupported body ${body}`;
      }
      const x = phase / 100;
      let mag = c0 + x * (c1 + x * (c2 + x * c3));
      mag += 5 * Math.log10(helio_dist * geo_dist);
      return mag;
    }
    function SaturnMagnitude(phase, helio_dist, geo_dist, gc, time) {
      const eclip = Ecliptic(gc);
      const ir = exports.DEG2RAD * 28.06;
      const Nr = exports.DEG2RAD * (169.51 + 382e-7 * time.tt);
      const lat = exports.DEG2RAD * eclip.elat;
      const lon = exports.DEG2RAD * eclip.elon;
      const tilt = Math.asin(Math.sin(lat) * Math.cos(ir) - Math.cos(lat) * Math.sin(ir) * Math.sin(lon - Nr));
      const sin_tilt = Math.sin(Math.abs(tilt));
      let mag = -9 + 0.044 * phase;
      mag += sin_tilt * (-2.6 + 1.2 * sin_tilt);
      mag += 5 * Math.log10(helio_dist * geo_dist);
      return { mag, ring_tilt: exports.RAD2DEG * tilt };
    }
    function MoonMagnitude(phase, helio_dist, geo_dist) {
      let rad = phase * exports.DEG2RAD;
      let rad2 = rad * rad;
      let rad4 = rad2 * rad2;
      let mag = -12.717 + 1.49 * Math.abs(rad) + 0.0431 * rad4;
      const moon_mean_distance_au = 385000.6 / exports.KM_PER_AU;
      let geo_au = geo_dist / moon_mean_distance_au;
      mag += 5 * Math.log10(helio_dist * geo_au);
      return mag;
    }
    var IlluminationInfo = class {
      constructor(time, mag, phase_angle, helio_dist, geo_dist, gc, hc, ring_tilt) {
        this.time = time;
        this.mag = mag;
        this.phase_angle = phase_angle;
        this.helio_dist = helio_dist;
        this.geo_dist = geo_dist;
        this.gc = gc;
        this.hc = hc;
        this.ring_tilt = ring_tilt;
        this.phase_fraction = (1 + Math.cos(exports.DEG2RAD * phase_angle)) / 2;
      }
    };
    exports.IlluminationInfo = IlluminationInfo;
    function Illumination(body, date) {
      if (body === Body2.Earth)
        throw `The illumination of the Earth is not defined.`;
      const time = MakeTime2(date);
      const earth = CalcVsop2(vsop2.Earth, time);
      let phase;
      let hc;
      let gc;
      let mag;
      if (body === Body2.Sun) {
        gc = new Vector2(-earth.x, -earth.y, -earth.z, time);
        hc = new Vector2(0, 0, 0, time);
        phase = 0;
      } else {
        if (body === Body2.Moon) {
          gc = GeoMoon2(time);
          hc = new Vector2(earth.x + gc.x, earth.y + gc.y, earth.z + gc.z, time);
        } else {
          hc = HelioVector2(body, date);
          gc = new Vector2(hc.x - earth.x, hc.y - earth.y, hc.z - earth.z, time);
        }
        phase = AngleBetween(gc, hc);
      }
      let geo_dist = gc.Length();
      let helio_dist = hc.Length();
      let ring_tilt;
      if (body === Body2.Sun) {
        mag = SUN_MAG_1AU2 + 5 * Math.log10(geo_dist);
      } else if (body === Body2.Moon) {
        mag = MoonMagnitude(phase, helio_dist, geo_dist);
      } else if (body === Body2.Saturn) {
        const saturn = SaturnMagnitude(phase, helio_dist, geo_dist, gc, time);
        mag = saturn.mag;
        ring_tilt = saturn.ring_tilt;
      } else {
        mag = VisualMagnitude(body, phase, helio_dist, geo_dist);
      }
      return new IlluminationInfo(time, mag, phase, helio_dist, geo_dist, gc, hc, ring_tilt);
    }
    exports.Illumination = Illumination;
    function SynodicPeriod(body) {
      if (body === Body2.Earth)
        throw "The Earth does not have a synodic period as seen from itself.";
      if (body === Body2.Moon)
        return MEAN_SYNODIC_MONTH;
      let planet = Planet[body];
      if (!planet)
        throw `Not a valid planet name: ${body}`;
      const Te = Planet.Earth.OrbitalPeriod;
      const Tp = planet.OrbitalPeriod;
      const synodicPeriod = Math.abs(Te / (Te / Tp - 1));
      return synodicPeriod;
    }
    function SearchRelativeLongitude(body, targetRelLon, startDate) {
      VerifyNumber2(targetRelLon);
      const planet = Planet[body];
      if (!planet)
        throw `Cannot search relative longitude because body is not a planet: ${body}`;
      if (body === Body2.Earth)
        throw "Cannot search relative longitude for the Earth (it is always 0)";
      const direction = planet.OrbitalPeriod > Planet.Earth.OrbitalPeriod ? 1 : -1;
      function offset(t) {
        const plon = EclipticLongitude(body, t);
        const elon = EclipticLongitude(Body2.Earth, t);
        const diff = direction * (elon - plon);
        return LongitudeOffset2(diff - targetRelLon);
      }
      let syn = SynodicPeriod(body);
      let time = MakeTime2(startDate);
      let error_angle = offset(time);
      if (error_angle > 0)
        error_angle -= 360;
      for (let iter = 0; iter < 100; ++iter) {
        let day_adjust = -error_angle / 360 * syn;
        time = time.AddDays(day_adjust);
        if (Math.abs(day_adjust) * SECONDS_PER_DAY2 < 1)
          return time;
        let prev_angle = error_angle;
        error_angle = offset(time);
        if (Math.abs(prev_angle) < 30) {
          if (prev_angle !== error_angle) {
            let ratio = prev_angle / (prev_angle - error_angle);
            if (ratio > 0.5 && ratio < 2)
              syn *= ratio;
          }
        }
      }
      throw `Relative longitude search failed to converge for ${body} near ${time.toString()} (error_angle = ${error_angle}).`;
    }
    exports.SearchRelativeLongitude = SearchRelativeLongitude;
    function MoonPhase(date) {
      return PairLongitude(Body2.Moon, Body2.Sun, date);
    }
    exports.MoonPhase = MoonPhase;
    function SearchMoonPhase(targetLon, dateStart, limitDays) {
      function moon_offset(t) {
        let mlon = MoonPhase(t);
        return LongitudeOffset2(mlon - targetLon);
      }
      VerifyNumber2(targetLon);
      VerifyNumber2(limitDays);
      const uncertainty = 1.5;
      const ta = MakeTime2(dateStart);
      let ya = moon_offset(ta);
      let est_dt, dt1, dt2;
      if (limitDays < 0) {
        if (ya < 0)
          ya += 360;
        est_dt = -(MEAN_SYNODIC_MONTH * ya) / 360;
        dt2 = est_dt + uncertainty;
        if (dt2 < limitDays)
          return null;
        dt1 = Math.max(limitDays, est_dt - uncertainty);
      } else {
        if (ya > 0)
          ya -= 360;
        est_dt = -(MEAN_SYNODIC_MONTH * ya) / 360;
        dt1 = est_dt - uncertainty;
        if (dt1 > limitDays)
          return null;
        dt2 = Math.min(limitDays, est_dt + uncertainty);
      }
      const t1 = ta.AddDays(dt1);
      const t2 = ta.AddDays(dt2);
      return Search2(moon_offset, t1, t2, { dt_tolerance_seconds: 0.1 });
    }
    exports.SearchMoonPhase = SearchMoonPhase;
    var MoonQuarter = class {
      constructor(quarter, time) {
        this.quarter = quarter;
        this.time = time;
      }
    };
    exports.MoonQuarter = MoonQuarter;
    function SearchMoonQuarter(dateStart) {
      let phaseStart = MoonPhase(dateStart);
      let quarterStart = Math.floor(phaseStart / 90);
      let quarter = (quarterStart + 1) % 4;
      let time = SearchMoonPhase(90 * quarter, dateStart, 10);
      if (!time)
        throw "Cannot find moon quarter";
      return new MoonQuarter(quarter, time);
    }
    exports.SearchMoonQuarter = SearchMoonQuarter;
    function NextMoonQuarter(mq) {
      let date = new Date(mq.time.date.getTime() + 6 * MILLIS_PER_DAY2);
      return SearchMoonQuarter(date);
    }
    exports.NextMoonQuarter = NextMoonQuarter;
    var AtmosphereInfo2 = class {
      constructor(pressure, temperature, density) {
        this.pressure = pressure;
        this.temperature = temperature;
        this.density = density;
      }
    };
    exports.AtmosphereInfo = AtmosphereInfo2;
    function Atmosphere2(elevationMeters) {
      const P0 = 101325;
      const T0 = 288.15;
      const T1 = 216.65;
      if (!Number.isFinite(elevationMeters) || elevationMeters < -500 || elevationMeters > 1e5)
        throw `Invalid elevation: ${elevationMeters}`;
      let temperature;
      let pressure;
      if (elevationMeters <= 11e3) {
        temperature = T0 - 65e-4 * elevationMeters;
        pressure = P0 * Math.pow(T0 / temperature, -5.25577);
      } else if (elevationMeters <= 2e4) {
        temperature = T1;
        pressure = 22632 * Math.exp(-15768832e-11 * (elevationMeters - 11e3));
      } else {
        temperature = T1 + 1e-3 * (elevationMeters - 2e4);
        pressure = 5474.87 * Math.pow(T1 / temperature, 34.16319);
      }
      const density = pressure / temperature / (P0 / T0);
      return new AtmosphereInfo2(pressure, temperature, density);
    }
    exports.Atmosphere = Atmosphere2;
    function HorizonDipAngle2(observer, metersAboveGround) {
      const phi = observer.latitude * exports.DEG2RAD;
      const sinphi = Math.sin(phi);
      const cosphi = Math.cos(phi);
      const c = 1 / Math.hypot(cosphi, sinphi * EARTH_FLATTENING2);
      const s = c * (EARTH_FLATTENING2 * EARTH_FLATTENING2);
      const ht_km = (observer.height - metersAboveGround) / 1e3;
      const ach = EARTH_EQUATORIAL_RADIUS_KM2 * c + ht_km;
      const ash = EARTH_EQUATORIAL_RADIUS_KM2 * s + ht_km;
      const radius_m = 1e3 * Math.hypot(ach * cosphi, ash * sinphi);
      const k = 0.175 * Math.pow(1 - 65e-4 / 283.15 * (observer.height - 2 / 3 * metersAboveGround), 3.256);
      return exports.RAD2DEG * -(Math.sqrt(2 * (1 - k) * metersAboveGround / radius_m) / (1 - k));
    }
    function BodyRadiusAu2(body) {
      switch (body) {
        case Body2.Sun:
          return SUN_RADIUS_AU2;
        case Body2.Moon:
          return MOON_EQUATORIAL_RADIUS_AU2;
        default:
          return 0;
      }
    }
    function SearchRiseSet2(body, observer, direction, dateStart, limitDays, metersAboveGround = 0) {
      if (!Number.isFinite(metersAboveGround) || metersAboveGround < 0)
        throw `Invalid value for metersAboveGround: ${metersAboveGround}`;
      const body_radius_au = BodyRadiusAu2(body);
      const atmos = Atmosphere2(observer.height - metersAboveGround);
      const dip = HorizonDipAngle2(observer, metersAboveGround);
      const altitude = dip - REFRACTION_NEAR_HORIZON2 * atmos.density;
      return InternalSearchAltitude2(body, observer, direction, dateStart, limitDays, body_radius_au, altitude);
    }
    exports.SearchRiseSet = SearchRiseSet2;
    function SearchAltitude(body, observer, direction, dateStart, limitDays, altitude) {
      if (!Number.isFinite(altitude) || altitude < -90 || altitude > 90)
        throw `Invalid altitude angle: ${altitude}`;
      return InternalSearchAltitude2(body, observer, direction, dateStart, limitDays, 0, altitude);
    }
    exports.SearchAltitude = SearchAltitude;
    var AscentInfo2 = class {
      constructor(tx, ty, ax, ay) {
        this.tx = tx;
        this.ty = ty;
        this.ax = ax;
        this.ay = ay;
      }
    };
    function FindAscent2(depth, altdiff, max_deriv_alt, t1, t2, a1, a2) {
      if (a1 < 0 && a2 >= 0) {
        return new AscentInfo2(t1, t2, a1, a2);
      }
      if (a1 >= 0 && a2 < 0) {
        return null;
      }
      if (depth > 17) {
        throw `Excessive recursion in rise/set ascent search.`;
      }
      const dt = t2.ut - t1.ut;
      if (dt * SECONDS_PER_DAY2 < 1)
        return null;
      const da = Math.min(Math.abs(a1), Math.abs(a2));
      if (da > max_deriv_alt * (dt / 2)) {
        return null;
      }
      const tmid = new AstroTime2((t1.ut + t2.ut) / 2);
      const amid = altdiff(tmid);
      return FindAscent2(1 + depth, altdiff, max_deriv_alt, t1, tmid, a1, amid) || FindAscent2(1 + depth, altdiff, max_deriv_alt, tmid, t2, amid, a2);
    }
    function MaxAltitudeSlope2(body, latitude) {
      if (latitude < -90 || latitude > 90)
        throw `Invalid geographic latitude: ${latitude}`;
      let deriv_ra;
      let deriv_dec;
      switch (body) {
        case Body2.Moon:
          deriv_ra = 4.5;
          deriv_dec = 8.2;
          break;
        case Body2.Sun:
          deriv_ra = 0.8;
          deriv_dec = 0.5;
          break;
        case Body2.Mercury:
          deriv_ra = -1.6;
          deriv_dec = 1;
          break;
        case Body2.Venus:
          deriv_ra = -0.8;
          deriv_dec = 0.6;
          break;
        case Body2.Mars:
          deriv_ra = -0.5;
          deriv_dec = 0.4;
          break;
        case Body2.Jupiter:
        case Body2.Saturn:
        case Body2.Uranus:
        case Body2.Neptune:
        case Body2.Pluto:
          deriv_ra = -0.2;
          deriv_dec = 0.2;
          break;
        case Body2.Star1:
        case Body2.Star2:
        case Body2.Star3:
        case Body2.Star4:
        case Body2.Star5:
        case Body2.Star6:
        case Body2.Star7:
        case Body2.Star8:
          deriv_ra = -8e-3;
          deriv_dec = 8e-3;
          break;
        default:
          throw `Body not allowed for altitude search: ${body}`;
      }
      const latrad = exports.DEG2RAD * latitude;
      return Math.abs((360 / SOLAR_DAYS_PER_SIDEREAL_DAY2 - deriv_ra) * Math.cos(latrad)) + Math.abs(deriv_dec * Math.sin(latrad));
    }
    function InternalSearchAltitude2(body, observer, direction, dateStart, limitDays, bodyRadiusAu, targetAltitude) {
      VerifyObserver2(observer);
      VerifyNumber2(limitDays);
      VerifyNumber2(bodyRadiusAu);
      VerifyNumber2(targetAltitude);
      if (targetAltitude < -90 || targetAltitude > 90)
        throw `Invalid target altitude angle: ${targetAltitude}`;
      const RISE_SET_DT = 0.42;
      const max_deriv_alt = MaxAltitudeSlope2(body, observer.latitude);
      function altdiff(time) {
        const ofdate = Equator2(body, time, observer, true, true);
        const hor = Horizon2(time, observer, ofdate.ra, ofdate.dec);
        const altitude = hor.altitude + exports.RAD2DEG * Math.asin(bodyRadiusAu / ofdate.dist);
        return direction * (altitude - targetAltitude);
      }
      const startTime = MakeTime2(dateStart);
      let t1 = startTime;
      let t2 = startTime;
      let a1 = altdiff(t1);
      let a2 = a1;
      for (; ; ) {
        if (limitDays < 0) {
          t1 = t2.AddDays(-RISE_SET_DT);
          a1 = altdiff(t1);
        } else {
          t2 = t1.AddDays(+RISE_SET_DT);
          a2 = altdiff(t2);
        }
        const ascent = FindAscent2(0, altdiff, max_deriv_alt, t1, t2, a1, a2);
        if (ascent) {
          const time = Search2(altdiff, ascent.tx, ascent.ty, {
            dt_tolerance_seconds: 0.1,
            init_f1: ascent.ax,
            init_f2: ascent.ay
          });
          if (time) {
            if (limitDays < 0) {
              if (time.ut < startTime.ut + limitDays)
                return null;
            } else {
              if (time.ut > startTime.ut + limitDays)
                return null;
            }
            return time;
          }
          throw `Rise/set search failed after finding ascent: t1=${t1}, t2=${t2}, a1=${a1}, a2=${a2}`;
        }
        if (limitDays < 0) {
          if (t1.ut < startTime.ut + limitDays)
            return null;
          t2 = t1;
          a2 = a1;
        } else {
          if (t2.ut > startTime.ut + limitDays)
            return null;
          t1 = t2;
          a1 = a2;
        }
      }
    }
    var HourAngleEvent = class {
      constructor(time, hor) {
        this.time = time;
        this.hor = hor;
      }
    };
    exports.HourAngleEvent = HourAngleEvent;
    function SearchHourAngle(body, observer, hourAngle, dateStart, direction = 1) {
      VerifyObserver2(observer);
      let time = MakeTime2(dateStart);
      let iter = 0;
      if (body === Body2.Earth)
        throw "Cannot search for hour angle of the Earth.";
      VerifyNumber2(hourAngle);
      if (hourAngle < 0 || hourAngle >= 24)
        throw `Invalid hour angle ${hourAngle}`;
      VerifyNumber2(direction);
      if (direction === 0)
        throw `Direction must be positive or negative.`;
      while (true) {
        ++iter;
        let gast = sidereal_time2(time);
        let ofdate = Equator2(body, time, observer, true, true);
        let delta_sidereal_hours = (hourAngle + ofdate.ra - observer.longitude / 15 - gast) % 24;
        if (iter === 1) {
          if (direction > 0) {
            if (delta_sidereal_hours < 0)
              delta_sidereal_hours += 24;
          } else {
            if (delta_sidereal_hours > 0)
              delta_sidereal_hours -= 24;
          }
        } else {
          if (delta_sidereal_hours < -12)
            delta_sidereal_hours += 24;
          else if (delta_sidereal_hours > 12)
            delta_sidereal_hours -= 24;
        }
        if (Math.abs(delta_sidereal_hours) * 3600 < 0.1) {
          const hor = Horizon2(time, observer, ofdate.ra, ofdate.dec, "normal");
          return new HourAngleEvent(time, hor);
        }
        let delta_days = delta_sidereal_hours / 24 * SOLAR_DAYS_PER_SIDEREAL_DAY2;
        time = time.AddDays(delta_days);
      }
    }
    exports.SearchHourAngle = SearchHourAngle;
    function HourAngle(body, date, observer) {
      const time = MakeTime2(date);
      const gast = SiderealTime(time);
      const ofdate = Equator2(body, time, observer, true, true);
      let hourAngle = (observer.longitude / 15 + gast - ofdate.ra) % 24;
      if (hourAngle < 0)
        hourAngle += 24;
      return hourAngle;
    }
    exports.HourAngle = HourAngle;
    var SeasonInfo = class {
      constructor(mar_equinox, jun_solstice, sep_equinox, dec_solstice) {
        this.mar_equinox = mar_equinox;
        this.jun_solstice = jun_solstice;
        this.sep_equinox = sep_equinox;
        this.dec_solstice = dec_solstice;
      }
    };
    exports.SeasonInfo = SeasonInfo;
    function Seasons(year) {
      function find(targetLon, month, day) {
        let startDate = new Date(Date.UTC(year, month - 1, day));
        let time = SearchSunLongitude2(targetLon, startDate, 20);
        if (!time)
          throw `Cannot find season change near ${startDate.toISOString()}`;
        return time;
      }
      if (year instanceof Date && Number.isFinite(year.getTime()))
        year = year.getUTCFullYear();
      if (!Number.isSafeInteger(year))
        throw `Cannot calculate seasons because year argument ${year} is neither a Date nor a safe integer.`;
      let mar_equinox = find(0, 3, 10);
      let jun_solstice = find(90, 6, 10);
      let sep_equinox = find(180, 9, 10);
      let dec_solstice = find(270, 12, 10);
      return new SeasonInfo(mar_equinox, jun_solstice, sep_equinox, dec_solstice);
    }
    exports.Seasons = Seasons;
    var ElongationEvent = class {
      constructor(time, visibility, elongation, ecliptic_separation) {
        this.time = time;
        this.visibility = visibility;
        this.elongation = elongation;
        this.ecliptic_separation = ecliptic_separation;
      }
    };
    exports.ElongationEvent = ElongationEvent;
    function Elongation(body, date) {
      let time = MakeTime2(date);
      let lon = PairLongitude(body, Body2.Sun, time);
      let vis;
      if (lon > 180) {
        vis = "morning";
        lon = 360 - lon;
      } else {
        vis = "evening";
      }
      let angle = AngleFromSun(body, time);
      return new ElongationEvent(time, vis, angle, lon);
    }
    exports.Elongation = Elongation;
    function SearchMaxElongation(body, startDate) {
      const dt = 0.01;
      function neg_slope(t) {
        const t1 = t.AddDays(-dt / 2);
        const t2 = t.AddDays(+dt / 2);
        let e1 = AngleFromSun(body, t1);
        let e2 = AngleFromSun(body, t2);
        let m = (e1 - e2) / dt;
        return m;
      }
      let startTime = MakeTime2(startDate);
      const table = {
        Mercury: { s1: 50, s2: 85 },
        Venus: { s1: 40, s2: 50 }
      };
      const planet = table[body];
      if (!planet)
        throw "SearchMaxElongation works for Mercury and Venus only.";
      let iter = 0;
      while (++iter <= 2) {
        let plon = EclipticLongitude(body, startTime);
        let elon = EclipticLongitude(Body2.Earth, startTime);
        let rlon = LongitudeOffset2(plon - elon);
        let rlon_lo, rlon_hi, adjust_days;
        if (rlon >= -planet.s1 && rlon < +planet.s1) {
          adjust_days = 0;
          rlon_lo = +planet.s1;
          rlon_hi = +planet.s2;
        } else if (rlon >= +planet.s2 || rlon < -planet.s2) {
          adjust_days = 0;
          rlon_lo = -planet.s2;
          rlon_hi = -planet.s1;
        } else if (rlon >= 0) {
          adjust_days = -SynodicPeriod(body) / 4;
          rlon_lo = +planet.s1;
          rlon_hi = +planet.s2;
        } else {
          adjust_days = -SynodicPeriod(body) / 4;
          rlon_lo = -planet.s2;
          rlon_hi = -planet.s1;
        }
        let t_start = startTime.AddDays(adjust_days);
        let t1 = SearchRelativeLongitude(body, rlon_lo, t_start);
        let t2 = SearchRelativeLongitude(body, rlon_hi, t1);
        let m1 = neg_slope(t1);
        if (m1 >= 0)
          throw `SearchMaxElongation: internal error: m1 = ${m1}`;
        let m2 = neg_slope(t2);
        if (m2 <= 0)
          throw `SearchMaxElongation: internal error: m2 = ${m2}`;
        let tx = Search2(neg_slope, t1, t2, { init_f1: m1, init_f2: m2, dt_tolerance_seconds: 10 });
        if (!tx)
          throw `SearchMaxElongation: failed search iter ${iter} (t1=${t1.toString()}, t2=${t2.toString()})`;
        if (tx.tt >= startTime.tt)
          return Elongation(body, tx);
        startTime = t2.AddDays(1);
      }
      throw `SearchMaxElongation: failed to find event after 2 tries.`;
    }
    exports.SearchMaxElongation = SearchMaxElongation;
    function SearchPeakMagnitude(body, startDate) {
      if (body !== Body2.Venus)
        throw "SearchPeakMagnitude currently works for Venus only.";
      const dt = 0.01;
      function slope(t) {
        const t1 = t.AddDays(-dt / 2);
        const t2 = t.AddDays(+dt / 2);
        const y1 = Illumination(body, t1).mag;
        const y2 = Illumination(body, t2).mag;
        const m = (y2 - y1) / dt;
        return m;
      }
      let startTime = MakeTime2(startDate);
      const s1 = 10;
      const s2 = 30;
      let iter = 0;
      while (++iter <= 2) {
        let plon = EclipticLongitude(body, startTime);
        let elon = EclipticLongitude(Body2.Earth, startTime);
        let rlon = LongitudeOffset2(plon - elon);
        let rlon_lo, rlon_hi, adjust_days;
        if (rlon >= -s1 && rlon < +s1) {
          adjust_days = 0;
          rlon_lo = +s1;
          rlon_hi = +s2;
        } else if (rlon >= +s2 || rlon < -s2) {
          adjust_days = 0;
          rlon_lo = -s2;
          rlon_hi = -s1;
        } else if (rlon >= 0) {
          adjust_days = -SynodicPeriod(body) / 4;
          rlon_lo = +s1;
          rlon_hi = +s2;
        } else {
          adjust_days = -SynodicPeriod(body) / 4;
          rlon_lo = -s2;
          rlon_hi = -s1;
        }
        let t_start = startTime.AddDays(adjust_days);
        let t1 = SearchRelativeLongitude(body, rlon_lo, t_start);
        let t2 = SearchRelativeLongitude(body, rlon_hi, t1);
        let m1 = slope(t1);
        if (m1 >= 0)
          throw `SearchPeakMagnitude: internal error: m1 = ${m1}`;
        let m2 = slope(t2);
        if (m2 <= 0)
          throw `SearchPeakMagnitude: internal error: m2 = ${m2}`;
        let tx = Search2(slope, t1, t2, { init_f1: m1, init_f2: m2, dt_tolerance_seconds: 10 });
        if (!tx)
          throw `SearchPeakMagnitude: failed search iter ${iter} (t1=${t1.toString()}, t2=${t2.toString()})`;
        if (tx.tt >= startTime.tt)
          return Illumination(body, tx);
        startTime = t2.AddDays(1);
      }
      throw `SearchPeakMagnitude: failed to find event after 2 tries.`;
    }
    exports.SearchPeakMagnitude = SearchPeakMagnitude;
    var ApsisKind2;
    (function(ApsisKind3) {
      ApsisKind3[ApsisKind3["Pericenter"] = 0] = "Pericenter";
      ApsisKind3[ApsisKind3["Apocenter"] = 1] = "Apocenter";
    })(ApsisKind2 = exports.ApsisKind || (exports.ApsisKind = {}));
    var Apsis = class {
      constructor(time, kind, dist_au) {
        this.time = time;
        this.kind = kind;
        this.dist_au = dist_au;
        this.dist_km = dist_au * exports.KM_PER_AU;
      }
    };
    exports.Apsis = Apsis;
    function SearchLunarApsis(startDate) {
      const dt = 1e-3;
      function distance_slope(t) {
        let t12 = t.AddDays(-dt / 2);
        let t2 = t.AddDays(+dt / 2);
        let r1 = CalcMoon2(t12).distance_au;
        let r2 = CalcMoon2(t2).distance_au;
        let m = (r2 - r1) / dt;
        return m;
      }
      function negative_distance_slope(t) {
        return -distance_slope(t);
      }
      let t1 = MakeTime2(startDate);
      let m1 = distance_slope(t1);
      const increment = 5;
      for (var iter = 0; iter * increment < 2 * MEAN_SYNODIC_MONTH; ++iter) {
        let t2 = t1.AddDays(increment);
        let m2 = distance_slope(t2);
        if (m1 * m2 <= 0) {
          if (m1 < 0 || m2 > 0) {
            let tx = Search2(distance_slope, t1, t2, { init_f1: m1, init_f2: m2 });
            if (!tx)
              throw "SearchLunarApsis INTERNAL ERROR: perigee search failed!";
            let dist = CalcMoon2(tx).distance_au;
            return new Apsis(tx, 0, dist);
          }
          if (m1 > 0 || m2 < 0) {
            let tx = Search2(negative_distance_slope, t1, t2, { init_f1: -m1, init_f2: -m2 });
            if (!tx)
              throw "SearchLunarApsis INTERNAL ERROR: apogee search failed!";
            let dist = CalcMoon2(tx).distance_au;
            return new Apsis(tx, 1, dist);
          }
          throw "SearchLunarApsis INTERNAL ERROR: cannot classify apsis event!";
        }
        t1 = t2;
        m1 = m2;
      }
      throw "SearchLunarApsis INTERNAL ERROR: could not find apsis within 2 synodic months of start date.";
    }
    exports.SearchLunarApsis = SearchLunarApsis;
    function NextLunarApsis(apsis) {
      const skip = 11;
      let next = SearchLunarApsis(apsis.time.AddDays(skip));
      if (next.kind + apsis.kind !== 1)
        throw `NextLunarApsis INTERNAL ERROR: did not find alternating apogee/perigee: prev=${apsis.kind} @ ${apsis.time.toString()}, next=${next.kind} @ ${next.time.toString()}`;
      return next;
    }
    exports.NextLunarApsis = NextLunarApsis;
    function PlanetExtreme(body, kind, start_time, dayspan) {
      const direction = kind === ApsisKind2.Apocenter ? 1 : -1;
      const npoints = 10;
      for (; ; ) {
        const interval = dayspan / (npoints - 1);
        if (interval < 1 / 1440) {
          const apsis_time = start_time.AddDays(interval / 2);
          const dist_au = HelioDistance(body, apsis_time);
          return new Apsis(apsis_time, kind, dist_au);
        }
        let best_i = -1;
        let best_dist = 0;
        for (let i = 0; i < npoints; ++i) {
          const time = start_time.AddDays(i * interval);
          const dist = direction * HelioDistance(body, time);
          if (i == 0 || dist > best_dist) {
            best_i = i;
            best_dist = dist;
          }
        }
        start_time = start_time.AddDays((best_i - 1) * interval);
        dayspan = 2 * interval;
      }
    }
    function BruteSearchPlanetApsis(body, startTime) {
      const npoints = 100;
      const t1 = startTime.AddDays(Planet[body].OrbitalPeriod * (-30 / 360));
      const t2 = startTime.AddDays(Planet[body].OrbitalPeriod * (270 / 360));
      let t_min = t1;
      let t_max = t1;
      let min_dist = -1;
      let max_dist = -1;
      const interval = (t2.ut - t1.ut) / (npoints - 1);
      for (let i = 0; i < npoints; ++i) {
        const time = t1.AddDays(i * interval);
        const dist = HelioDistance(body, time);
        if (i === 0) {
          max_dist = min_dist = dist;
        } else {
          if (dist > max_dist) {
            max_dist = dist;
            t_max = time;
          }
          if (dist < min_dist) {
            min_dist = dist;
            t_min = time;
          }
        }
      }
      const perihelion = PlanetExtreme(body, 0, t_min.AddDays(-2 * interval), 4 * interval);
      const aphelion = PlanetExtreme(body, 1, t_max.AddDays(-2 * interval), 4 * interval);
      if (perihelion.time.tt >= startTime.tt) {
        if (aphelion.time.tt >= startTime.tt && aphelion.time.tt < perihelion.time.tt)
          return aphelion;
        return perihelion;
      }
      if (aphelion.time.tt >= startTime.tt)
        return aphelion;
      throw "Internal error: failed to find Neptune apsis.";
    }
    function SearchPlanetApsis(body, startTime) {
      startTime = MakeTime2(startTime);
      if (body === Body2.Neptune || body === Body2.Pluto)
        return BruteSearchPlanetApsis(body, startTime);
      function positive_slope(t) {
        const dt = 1e-3;
        let t12 = t.AddDays(-dt / 2);
        let t2 = t.AddDays(+dt / 2);
        let r1 = HelioDistance(body, t12);
        let r2 = HelioDistance(body, t2);
        let m = (r2 - r1) / dt;
        return m;
      }
      function negative_slope(t) {
        return -positive_slope(t);
      }
      const orbit_period_days = Planet[body].OrbitalPeriod;
      const increment = orbit_period_days / 6;
      let t1 = startTime;
      let m1 = positive_slope(t1);
      for (let iter = 0; iter * increment < 2 * orbit_period_days; ++iter) {
        const t2 = t1.AddDays(increment);
        const m2 = positive_slope(t2);
        if (m1 * m2 <= 0) {
          let slope_func;
          let kind;
          if (m1 < 0 || m2 > 0) {
            slope_func = positive_slope;
            kind = ApsisKind2.Pericenter;
          } else if (m1 > 0 || m2 < 0) {
            slope_func = negative_slope;
            kind = ApsisKind2.Apocenter;
          } else {
            throw "Internal error with slopes in SearchPlanetApsis";
          }
          const search = Search2(slope_func, t1, t2);
          if (!search)
            throw "Failed to find slope transition in planetary apsis search.";
          const dist = HelioDistance(body, search);
          return new Apsis(search, kind, dist);
        }
        t1 = t2;
        m1 = m2;
      }
      throw "Internal error: should have found planetary apsis within 2 orbital periods.";
    }
    exports.SearchPlanetApsis = SearchPlanetApsis;
    function NextPlanetApsis(body, apsis) {
      if (apsis.kind !== ApsisKind2.Pericenter && apsis.kind !== ApsisKind2.Apocenter)
        throw `Invalid apsis kind: ${apsis.kind}`;
      const skip = 0.25 * Planet[body].OrbitalPeriod;
      const time = apsis.time.AddDays(skip);
      const next = SearchPlanetApsis(body, time);
      if (next.kind + apsis.kind !== 1)
        throw `Internal error: previous apsis was ${apsis.kind}, but found ${next.kind} for next apsis.`;
      return next;
    }
    exports.NextPlanetApsis = NextPlanetApsis;
    function InverseRotation(rotation) {
      return new RotationMatrix2([
        [rotation.rot[0][0], rotation.rot[1][0], rotation.rot[2][0]],
        [rotation.rot[0][1], rotation.rot[1][1], rotation.rot[2][1]],
        [rotation.rot[0][2], rotation.rot[1][2], rotation.rot[2][2]]
      ]);
    }
    exports.InverseRotation = InverseRotation;
    function CombineRotation(a, b) {
      return new RotationMatrix2([
        [
          b.rot[0][0] * a.rot[0][0] + b.rot[1][0] * a.rot[0][1] + b.rot[2][0] * a.rot[0][2],
          b.rot[0][1] * a.rot[0][0] + b.rot[1][1] * a.rot[0][1] + b.rot[2][1] * a.rot[0][2],
          b.rot[0][2] * a.rot[0][0] + b.rot[1][2] * a.rot[0][1] + b.rot[2][2] * a.rot[0][2]
        ],
        [
          b.rot[0][0] * a.rot[1][0] + b.rot[1][0] * a.rot[1][1] + b.rot[2][0] * a.rot[1][2],
          b.rot[0][1] * a.rot[1][0] + b.rot[1][1] * a.rot[1][1] + b.rot[2][1] * a.rot[1][2],
          b.rot[0][2] * a.rot[1][0] + b.rot[1][2] * a.rot[1][1] + b.rot[2][2] * a.rot[1][2]
        ],
        [
          b.rot[0][0] * a.rot[2][0] + b.rot[1][0] * a.rot[2][1] + b.rot[2][0] * a.rot[2][2],
          b.rot[0][1] * a.rot[2][0] + b.rot[1][1] * a.rot[2][1] + b.rot[2][1] * a.rot[2][2],
          b.rot[0][2] * a.rot[2][0] + b.rot[1][2] * a.rot[2][1] + b.rot[2][2] * a.rot[2][2]
        ]
      ]);
    }
    exports.CombineRotation = CombineRotation;
    function IdentityMatrix() {
      return new RotationMatrix2([
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1]
      ]);
    }
    exports.IdentityMatrix = IdentityMatrix;
    function Pivot(rotation, axis, angle) {
      if (axis !== 0 && axis !== 1 && axis !== 2)
        throw `Invalid axis ${axis}. Must be [0, 1, 2].`;
      const radians = VerifyNumber2(angle) * exports.DEG2RAD;
      const c = Math.cos(radians);
      const s = Math.sin(radians);
      const i = (axis + 1) % 3;
      const j = (axis + 2) % 3;
      const k = axis;
      let rot = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      rot[i][i] = c * rotation.rot[i][i] - s * rotation.rot[i][j];
      rot[i][j] = s * rotation.rot[i][i] + c * rotation.rot[i][j];
      rot[i][k] = rotation.rot[i][k];
      rot[j][i] = c * rotation.rot[j][i] - s * rotation.rot[j][j];
      rot[j][j] = s * rotation.rot[j][i] + c * rotation.rot[j][j];
      rot[j][k] = rotation.rot[j][k];
      rot[k][i] = c * rotation.rot[k][i] - s * rotation.rot[k][j];
      rot[k][j] = s * rotation.rot[k][i] + c * rotation.rot[k][j];
      rot[k][k] = rotation.rot[k][k];
      return new RotationMatrix2(rot);
    }
    exports.Pivot = Pivot;
    function VectorFromSphere2(sphere, time) {
      time = MakeTime2(time);
      const radlat = sphere.lat * exports.DEG2RAD;
      const radlon = sphere.lon * exports.DEG2RAD;
      const rcoslat = sphere.dist * Math.cos(radlat);
      return new Vector2(rcoslat * Math.cos(radlon), rcoslat * Math.sin(radlon), sphere.dist * Math.sin(radlat), time);
    }
    exports.VectorFromSphere = VectorFromSphere2;
    function EquatorFromVector(vec) {
      const sphere = SphereFromVector(vec);
      return new EquatorialCoordinates2(sphere.lon / 15, sphere.lat, sphere.dist, vec);
    }
    exports.EquatorFromVector = EquatorFromVector;
    function SphereFromVector(vector) {
      const xyproj = vector.x * vector.x + vector.y * vector.y;
      const dist = Math.sqrt(xyproj + vector.z * vector.z);
      let lat, lon;
      if (xyproj === 0) {
        if (vector.z === 0)
          throw "Zero-length vector not allowed.";
        lon = 0;
        lat = vector.z < 0 ? -90 : 90;
      } else {
        lon = exports.RAD2DEG * Math.atan2(vector.y, vector.x);
        if (lon < 0)
          lon += 360;
        lat = exports.RAD2DEG * Math.atan2(vector.z, Math.sqrt(xyproj));
      }
      return new Spherical2(lat, lon, dist);
    }
    exports.SphereFromVector = SphereFromVector;
    function ToggleAzimuthDirection(az) {
      az = 360 - az;
      if (az >= 360)
        az -= 360;
      else if (az < 0)
        az += 360;
      return az;
    }
    function HorizonFromVector(vector, refraction) {
      const sphere = SphereFromVector(vector);
      sphere.lon = ToggleAzimuthDirection(sphere.lon);
      sphere.lat += Refraction2(refraction, sphere.lat);
      return sphere;
    }
    exports.HorizonFromVector = HorizonFromVector;
    function VectorFromHorizon(sphere, time, refraction) {
      time = MakeTime2(time);
      const lon = ToggleAzimuthDirection(sphere.lon);
      const lat = sphere.lat + InverseRefraction(refraction, sphere.lat);
      const xsphere = new Spherical2(lat, lon, sphere.dist);
      return VectorFromSphere2(xsphere, time);
    }
    exports.VectorFromHorizon = VectorFromHorizon;
    function Refraction2(refraction, altitude) {
      let refr;
      VerifyNumber2(altitude);
      if (altitude < -90 || altitude > 90)
        return 0;
      if (refraction === "normal" || refraction === "jplhor") {
        let hd = altitude;
        if (hd < -1)
          hd = -1;
        refr = 1.02 / Math.tan((hd + 10.3 / (hd + 5.11)) * exports.DEG2RAD) / 60;
        if (refraction === "normal" && altitude < -1) {
          refr *= (altitude + 90) / 89;
        }
      } else if (!refraction) {
        refr = 0;
      } else {
        throw `Invalid refraction option: ${refraction}`;
      }
      return refr;
    }
    exports.Refraction = Refraction2;
    function InverseRefraction(refraction, bent_altitude) {
      if (bent_altitude < -90 || bent_altitude > 90)
        return 0;
      let altitude = bent_altitude - Refraction2(refraction, bent_altitude);
      for (; ; ) {
        let diff = altitude + Refraction2(refraction, altitude) - bent_altitude;
        if (Math.abs(diff) < 1e-14)
          return altitude - bent_altitude;
        altitude -= diff;
      }
    }
    exports.InverseRefraction = InverseRefraction;
    function RotateVector(rotation, vector) {
      return new Vector2(rotation.rot[0][0] * vector.x + rotation.rot[1][0] * vector.y + rotation.rot[2][0] * vector.z, rotation.rot[0][1] * vector.x + rotation.rot[1][1] * vector.y + rotation.rot[2][1] * vector.z, rotation.rot[0][2] * vector.x + rotation.rot[1][2] * vector.y + rotation.rot[2][2] * vector.z, vector.t);
    }
    exports.RotateVector = RotateVector;
    function RotateState(rotation, state) {
      return new StateVector2(rotation.rot[0][0] * state.x + rotation.rot[1][0] * state.y + rotation.rot[2][0] * state.z, rotation.rot[0][1] * state.x + rotation.rot[1][1] * state.y + rotation.rot[2][1] * state.z, rotation.rot[0][2] * state.x + rotation.rot[1][2] * state.y + rotation.rot[2][2] * state.z, rotation.rot[0][0] * state.vx + rotation.rot[1][0] * state.vy + rotation.rot[2][0] * state.vz, rotation.rot[0][1] * state.vx + rotation.rot[1][1] * state.vy + rotation.rot[2][1] * state.vz, rotation.rot[0][2] * state.vx + rotation.rot[1][2] * state.vy + rotation.rot[2][2] * state.vz, state.t);
    }
    exports.RotateState = RotateState;
    function Rotation_EQJ_ECL() {
      const c = 0.9174821430670688;
      const s = 0.3977769691083922;
      return new RotationMatrix2([
        [1, 0, 0],
        [0, +c, -s],
        [0, +s, +c]
      ]);
    }
    exports.Rotation_EQJ_ECL = Rotation_EQJ_ECL;
    function Rotation_ECL_EQJ() {
      const c = 0.9174821430670688;
      const s = 0.3977769691083922;
      return new RotationMatrix2([
        [1, 0, 0],
        [0, +c, +s],
        [0, -s, +c]
      ]);
    }
    exports.Rotation_ECL_EQJ = Rotation_ECL_EQJ;
    function Rotation_EQJ_EQD(time) {
      time = MakeTime2(time);
      const prec = precession_rot2(time, PrecessDirection2.From2000);
      const nut = nutation_rot2(time, PrecessDirection2.From2000);
      return CombineRotation(prec, nut);
    }
    exports.Rotation_EQJ_EQD = Rotation_EQJ_EQD;
    function Rotation_EQJ_ECT(time) {
      const t = MakeTime2(time);
      const rot = Rotation_EQJ_EQD(t);
      const step = Rotation_EQD_ECT(t);
      return CombineRotation(rot, step);
    }
    exports.Rotation_EQJ_ECT = Rotation_EQJ_ECT;
    function Rotation_ECT_EQJ(time) {
      const t = MakeTime2(time);
      const rot = Rotation_ECT_EQD(t);
      const step = Rotation_EQD_EQJ(t);
      return CombineRotation(rot, step);
    }
    exports.Rotation_ECT_EQJ = Rotation_ECT_EQJ;
    function Rotation_EQD_EQJ(time) {
      time = MakeTime2(time);
      const nut = nutation_rot2(time, PrecessDirection2.Into2000);
      const prec = precession_rot2(time, PrecessDirection2.Into2000);
      return CombineRotation(nut, prec);
    }
    exports.Rotation_EQD_EQJ = Rotation_EQD_EQJ;
    function Rotation_EQD_HOR(time, observer) {
      time = MakeTime2(time);
      const sinlat = Math.sin(observer.latitude * exports.DEG2RAD);
      const coslat = Math.cos(observer.latitude * exports.DEG2RAD);
      const sinlon = Math.sin(observer.longitude * exports.DEG2RAD);
      const coslon = Math.cos(observer.longitude * exports.DEG2RAD);
      const uze = [coslat * coslon, coslat * sinlon, sinlat];
      const une = [-sinlat * coslon, -sinlat * sinlon, coslat];
      const uwe = [sinlon, -coslon, 0];
      const spin_angle = -15 * sidereal_time2(time);
      const uz = spin2(spin_angle, uze);
      const un = spin2(spin_angle, une);
      const uw = spin2(spin_angle, uwe);
      return new RotationMatrix2([
        [un[0], uw[0], uz[0]],
        [un[1], uw[1], uz[1]],
        [un[2], uw[2], uz[2]]
      ]);
    }
    exports.Rotation_EQD_HOR = Rotation_EQD_HOR;
    function Rotation_HOR_EQD(time, observer) {
      const rot = Rotation_EQD_HOR(time, observer);
      return InverseRotation(rot);
    }
    exports.Rotation_HOR_EQD = Rotation_HOR_EQD;
    function Rotation_HOR_EQJ(time, observer) {
      time = MakeTime2(time);
      const hor_eqd = Rotation_HOR_EQD(time, observer);
      const eqd_eqj = Rotation_EQD_EQJ(time);
      return CombineRotation(hor_eqd, eqd_eqj);
    }
    exports.Rotation_HOR_EQJ = Rotation_HOR_EQJ;
    function Rotation_EQJ_HOR(time, observer) {
      const rot = Rotation_HOR_EQJ(time, observer);
      return InverseRotation(rot);
    }
    exports.Rotation_EQJ_HOR = Rotation_EQJ_HOR;
    function Rotation_EQD_ECL(time) {
      const eqd_eqj = Rotation_EQD_EQJ(time);
      const eqj_ecl = Rotation_EQJ_ECL();
      return CombineRotation(eqd_eqj, eqj_ecl);
    }
    exports.Rotation_EQD_ECL = Rotation_EQD_ECL;
    function Rotation_ECL_EQD(time) {
      const rot = Rotation_EQD_ECL(time);
      return InverseRotation(rot);
    }
    exports.Rotation_ECL_EQD = Rotation_ECL_EQD;
    function Rotation_ECL_HOR(time, observer) {
      time = MakeTime2(time);
      const ecl_eqd = Rotation_ECL_EQD(time);
      const eqd_hor = Rotation_EQD_HOR(time, observer);
      return CombineRotation(ecl_eqd, eqd_hor);
    }
    exports.Rotation_ECL_HOR = Rotation_ECL_HOR;
    function Rotation_HOR_ECL(time, observer) {
      const rot = Rotation_ECL_HOR(time, observer);
      return InverseRotation(rot);
    }
    exports.Rotation_HOR_ECL = Rotation_HOR_ECL;
    function Rotation_EQJ_GAL() {
      return new RotationMatrix2([
        [-0.0548624779711344, 0.4941095946388765, -0.8676668813529025],
        [-0.8734572784246782, -0.4447938112296831, -0.1980677870294097],
        [-0.483800052994852, 0.7470034631630423, 0.4559861124470794]
      ]);
    }
    exports.Rotation_EQJ_GAL = Rotation_EQJ_GAL;
    function Rotation_GAL_EQJ() {
      return new RotationMatrix2([
        [-0.0548624779711344, -0.8734572784246782, -0.483800052994852],
        [0.4941095946388765, -0.4447938112296831, 0.7470034631630423],
        [-0.8676668813529025, -0.1980677870294097, 0.4559861124470794]
      ]);
    }
    exports.Rotation_GAL_EQJ = Rotation_GAL_EQJ;
    function Rotation_ECT_EQD(time) {
      const et = e_tilt2(MakeTime2(time));
      const tobl = et.tobl * exports.DEG2RAD;
      const c = Math.cos(tobl);
      const s = Math.sin(tobl);
      return new RotationMatrix2([
        [1, 0, 0],
        [0, +c, +s],
        [0, -s, +c]
      ]);
    }
    exports.Rotation_ECT_EQD = Rotation_ECT_EQD;
    function Rotation_EQD_ECT(time) {
      const et = e_tilt2(MakeTime2(time));
      const tobl = et.tobl * exports.DEG2RAD;
      const c = Math.cos(tobl);
      const s = Math.sin(tobl);
      return new RotationMatrix2([
        [1, 0, 0],
        [0, +c, -s],
        [0, +s, +c]
      ]);
    }
    exports.Rotation_EQD_ECT = Rotation_EQD_ECT;
    var ConstelNames = [
      ["And", "Andromeda"],
      ["Ant", "Antila"],
      ["Aps", "Apus"],
      ["Aql", "Aquila"],
      ["Aqr", "Aquarius"],
      ["Ara", "Ara"],
      ["Ari", "Aries"],
      ["Aur", "Auriga"],
      ["Boo", "Bootes"],
      ["Cae", "Caelum"],
      ["Cam", "Camelopardis"],
      ["Cap", "Capricornus"],
      ["Car", "Carina"],
      ["Cas", "Cassiopeia"],
      ["Cen", "Centaurus"],
      ["Cep", "Cepheus"],
      ["Cet", "Cetus"],
      ["Cha", "Chamaeleon"],
      ["Cir", "Circinus"],
      ["CMa", "Canis Major"],
      ["CMi", "Canis Minor"],
      ["Cnc", "Cancer"],
      ["Col", "Columba"],
      ["Com", "Coma Berenices"],
      ["CrA", "Corona Australis"],
      ["CrB", "Corona Borealis"],
      ["Crt", "Crater"],
      ["Cru", "Crux"],
      ["Crv", "Corvus"],
      ["CVn", "Canes Venatici"],
      ["Cyg", "Cygnus"],
      ["Del", "Delphinus"],
      ["Dor", "Dorado"],
      ["Dra", "Draco"],
      ["Equ", "Equuleus"],
      ["Eri", "Eridanus"],
      ["For", "Fornax"],
      ["Gem", "Gemini"],
      ["Gru", "Grus"],
      ["Her", "Hercules"],
      ["Hor", "Horologium"],
      ["Hya", "Hydra"],
      ["Hyi", "Hydrus"],
      ["Ind", "Indus"],
      ["Lac", "Lacerta"],
      ["Leo", "Leo"],
      ["Lep", "Lepus"],
      ["Lib", "Libra"],
      ["LMi", "Leo Minor"],
      ["Lup", "Lupus"],
      ["Lyn", "Lynx"],
      ["Lyr", "Lyra"],
      ["Men", "Mensa"],
      ["Mic", "Microscopium"],
      ["Mon", "Monoceros"],
      ["Mus", "Musca"],
      ["Nor", "Norma"],
      ["Oct", "Octans"],
      ["Oph", "Ophiuchus"],
      ["Ori", "Orion"],
      ["Pav", "Pavo"],
      ["Peg", "Pegasus"],
      ["Per", "Perseus"],
      ["Phe", "Phoenix"],
      ["Pic", "Pictor"],
      ["PsA", "Pisces Austrinus"],
      ["Psc", "Pisces"],
      ["Pup", "Puppis"],
      ["Pyx", "Pyxis"],
      ["Ret", "Reticulum"],
      ["Scl", "Sculptor"],
      ["Sco", "Scorpius"],
      ["Sct", "Scutum"],
      ["Ser", "Serpens"],
      ["Sex", "Sextans"],
      ["Sge", "Sagitta"],
      ["Sgr", "Sagittarius"],
      ["Tau", "Taurus"],
      ["Tel", "Telescopium"],
      ["TrA", "Triangulum Australe"],
      ["Tri", "Triangulum"],
      ["Tuc", "Tucana"],
      ["UMa", "Ursa Major"],
      ["UMi", "Ursa Minor"],
      ["Vel", "Vela"],
      ["Vir", "Virgo"],
      ["Vol", "Volans"],
      ["Vul", "Vulpecula"]
      // 87
    ];
    var ConstelBounds = [
      [83, 0, 8640, 2112],
      [83, 2880, 5220, 2076],
      [83, 7560, 8280, 2068],
      [83, 6480, 7560, 2064],
      [15, 0, 2880, 2040],
      [10, 3300, 3840, 1968],
      [15, 0, 1800, 1920],
      [10, 3840, 5220, 1920],
      [83, 6300, 6480, 1920],
      [33, 7260, 7560, 1920],
      [15, 0, 1263, 1848],
      [10, 4140, 4890, 1848],
      [83, 5952, 6300, 1800],
      [15, 7260, 7440, 1800],
      [10, 2868, 3300, 1764],
      [33, 3300, 4080, 1764],
      [83, 4680, 5952, 1680],
      [13, 1116, 1230, 1632],
      [33, 7350, 7440, 1608],
      [33, 4080, 4320, 1596],
      [15, 0, 120, 1584],
      [83, 5040, 5640, 1584],
      [15, 8490, 8640, 1584],
      [33, 4320, 4860, 1536],
      [33, 4860, 5190, 1512],
      [15, 8340, 8490, 1512],
      [10, 2196, 2520, 1488],
      [33, 7200, 7350, 1476],
      [15, 7393.2, 7416, 1462],
      [10, 2520, 2868, 1440],
      [82, 2868, 3030, 1440],
      [33, 7116, 7200, 1428],
      [15, 7200, 7393.2, 1428],
      [15, 8232, 8340, 1418],
      [13, 0, 876, 1404],
      [33, 6990, 7116, 1392],
      [13, 612, 687, 1380],
      [13, 876, 1116, 1368],
      [10, 1116, 1140, 1368],
      [15, 8034, 8232, 1350],
      [10, 1800, 2196, 1344],
      [82, 5052, 5190, 1332],
      [33, 5190, 6990, 1332],
      [10, 1140, 1200, 1320],
      [15, 7968, 8034, 1320],
      [15, 7416, 7908, 1316],
      [13, 0, 612, 1296],
      [50, 2196, 2340, 1296],
      [82, 4350, 4860, 1272],
      [33, 5490, 5670, 1272],
      [15, 7908, 7968, 1266],
      [10, 1200, 1800, 1260],
      [13, 8232, 8400, 1260],
      [33, 5670, 6120, 1236],
      [62, 735, 906, 1212],
      [33, 6120, 6564, 1212],
      [13, 0, 492, 1200],
      [62, 492, 600, 1200],
      [50, 2340, 2448, 1200],
      [13, 8400, 8640, 1200],
      [82, 4860, 5052, 1164],
      [13, 0, 402, 1152],
      [13, 8490, 8640, 1152],
      [39, 6543, 6564, 1140],
      [33, 6564, 6870, 1140],
      [30, 6870, 6900, 1140],
      [62, 600, 735, 1128],
      [82, 3030, 3300, 1128],
      [13, 60, 312, 1104],
      [82, 4320, 4350, 1080],
      [50, 2448, 2652, 1068],
      [30, 7887, 7908, 1056],
      [30, 7875, 7887, 1050],
      [30, 6900, 6984, 1044],
      [82, 3300, 3660, 1008],
      [82, 3660, 3882, 960],
      [8, 5556, 5670, 960],
      [39, 5670, 5880, 960],
      [50, 3330, 3450, 954],
      [0, 0, 906, 882],
      [62, 906, 924, 882],
      [51, 6969, 6984, 876],
      [62, 1620, 1689, 864],
      [30, 7824, 7875, 864],
      [44, 7875, 7920, 864],
      [7, 2352, 2652, 852],
      [50, 2652, 2790, 852],
      [0, 0, 720, 840],
      [44, 7920, 8214, 840],
      [44, 8214, 8232, 828],
      [0, 8232, 8460, 828],
      [62, 924, 978, 816],
      [82, 3882, 3960, 816],
      [29, 4320, 4440, 816],
      [50, 2790, 3330, 804],
      [48, 3330, 3558, 804],
      [0, 258, 507, 792],
      [8, 5466, 5556, 792],
      [0, 8460, 8550, 770],
      [29, 4440, 4770, 768],
      [0, 8550, 8640, 752],
      [29, 5025, 5052, 738],
      [80, 870, 978, 736],
      [62, 978, 1620, 736],
      [7, 1620, 1710, 720],
      [51, 6543, 6969, 720],
      [82, 3960, 4320, 696],
      [30, 7080, 7530, 696],
      [7, 1710, 2118, 684],
      [48, 3558, 3780, 684],
      [29, 4770, 5025, 684],
      [0, 0, 24, 672],
      [80, 507, 600, 672],
      [7, 2118, 2352, 672],
      [37, 2838, 2880, 672],
      [30, 7530, 7824, 672],
      [30, 6933, 7080, 660],
      [80, 690, 870, 654],
      [25, 5820, 5880, 648],
      [8, 5430, 5466, 624],
      [25, 5466, 5820, 624],
      [51, 6612, 6792, 624],
      [48, 3870, 3960, 612],
      [51, 6792, 6933, 612],
      [80, 600, 690, 600],
      [66, 258, 306, 570],
      [48, 3780, 3870, 564],
      [87, 7650, 7710, 564],
      [77, 2052, 2118, 548],
      [0, 24, 51, 528],
      [73, 5730, 5772, 528],
      [37, 2118, 2238, 516],
      [87, 7140, 7290, 510],
      [87, 6792, 6930, 506],
      [0, 51, 306, 504],
      [87, 7290, 7404, 492],
      [37, 2811, 2838, 480],
      [87, 7404, 7650, 468],
      [87, 6930, 7140, 460],
      [6, 1182, 1212, 456],
      [75, 6792, 6840, 444],
      [59, 2052, 2076, 432],
      [37, 2238, 2271, 420],
      [75, 6840, 7140, 388],
      [77, 1788, 1920, 384],
      [39, 5730, 5790, 384],
      [75, 7140, 7290, 378],
      [77, 1662, 1788, 372],
      [77, 1920, 2016, 372],
      [23, 4620, 4860, 360],
      [39, 6210, 6570, 344],
      [23, 4272, 4620, 336],
      [37, 2700, 2811, 324],
      [39, 6030, 6210, 308],
      [61, 0, 51, 300],
      [77, 2016, 2076, 300],
      [37, 2520, 2700, 300],
      [61, 7602, 7680, 300],
      [37, 2271, 2496, 288],
      [39, 6570, 6792, 288],
      [31, 7515, 7578, 284],
      [61, 7578, 7602, 284],
      [45, 4146, 4272, 264],
      [59, 2247, 2271, 240],
      [37, 2496, 2520, 240],
      [21, 2811, 2853, 240],
      [61, 8580, 8640, 240],
      [6, 600, 1182, 238],
      [31, 7251, 7308, 204],
      [8, 4860, 5430, 192],
      [61, 8190, 8580, 180],
      [21, 2853, 3330, 168],
      [45, 3330, 3870, 168],
      [58, 6570, 6718.4, 150],
      [3, 6718.4, 6792, 150],
      [31, 7500, 7515, 144],
      [20, 2520, 2526, 132],
      [73, 6570, 6633, 108],
      [39, 5790, 6030, 96],
      [58, 6570, 6633, 72],
      [61, 7728, 7800, 66],
      [66, 0, 720, 48],
      [73, 6690, 6792, 48],
      [31, 7308, 7500, 48],
      [34, 7500, 7680, 48],
      [61, 7680, 7728, 48],
      [61, 7920, 8190, 48],
      [61, 7800, 7920, 42],
      [20, 2526, 2592, 36],
      [77, 1290, 1662, 0],
      [59, 1662, 1680, 0],
      [20, 2592, 2910, 0],
      [85, 5280, 5430, 0],
      [58, 6420, 6570, 0],
      [16, 954, 1182, -42],
      [77, 1182, 1290, -42],
      [73, 5430, 5856, -78],
      [59, 1680, 1830, -96],
      [59, 2100, 2247, -96],
      [73, 6420, 6468, -96],
      [73, 6570, 6690, -96],
      [3, 6690, 6792, -96],
      [66, 8190, 8580, -96],
      [45, 3870, 4146, -144],
      [85, 4146, 4260, -144],
      [66, 0, 120, -168],
      [66, 8580, 8640, -168],
      [85, 5130, 5280, -192],
      [58, 5730, 5856, -192],
      [3, 7200, 7392, -216],
      [4, 7680, 7872, -216],
      [58, 6180, 6468, -240],
      [54, 2100, 2910, -264],
      [35, 1770, 1830, -264],
      [59, 1830, 2100, -264],
      [41, 2910, 3012, -264],
      [74, 3450, 3870, -264],
      [85, 4260, 4620, -264],
      [58, 6330, 6360, -280],
      [3, 6792, 7200, -288.8],
      [35, 1740, 1770, -348],
      [4, 7392, 7680, -360],
      [73, 6180, 6570, -384],
      [72, 6570, 6792, -384],
      [41, 3012, 3090, -408],
      [58, 5856, 5895, -438],
      [41, 3090, 3270, -456],
      [26, 3870, 3900, -456],
      [71, 5856, 5895, -462],
      [47, 5640, 5730, -480],
      [28, 4530, 4620, -528],
      [85, 4620, 5130, -528],
      [41, 3270, 3510, -576],
      [16, 600, 954, -585.2],
      [35, 954, 1350, -585.2],
      [26, 3900, 4260, -588],
      [28, 4260, 4530, -588],
      [47, 5130, 5370, -588],
      [58, 5856, 6030, -590],
      [16, 0, 600, -612],
      [11, 7680, 7872, -612],
      [4, 7872, 8580, -612],
      [16, 8580, 8640, -612],
      [41, 3510, 3690, -636],
      [35, 1692, 1740, -654],
      [46, 1740, 2202, -654],
      [11, 7200, 7680, -672],
      [41, 3690, 3810, -700],
      [41, 4530, 5370, -708],
      [47, 5370, 5640, -708],
      [71, 5640, 5760, -708],
      [35, 1650, 1692, -720],
      [58, 6030, 6336, -720],
      [76, 6336, 6420, -720],
      [41, 3810, 3900, -748],
      [19, 2202, 2652, -792],
      [41, 4410, 4530, -792],
      [41, 3900, 4410, -840],
      [36, 1260, 1350, -864],
      [68, 3012, 3372, -882],
      [35, 1536, 1650, -888],
      [76, 6420, 6900, -888],
      [65, 7680, 8280, -888],
      [70, 8280, 8400, -888],
      [36, 1080, 1260, -950],
      [1, 3372, 3960, -954],
      [70, 0, 600, -960],
      [36, 600, 1080, -960],
      [35, 1392, 1536, -960],
      [70, 8400, 8640, -960],
      [14, 5100, 5370, -1008],
      [49, 5640, 5760, -1008],
      [71, 5760, 5911.5, -1008],
      [9, 1740, 1800, -1032],
      [22, 1800, 2370, -1032],
      [67, 2880, 3012, -1032],
      [35, 1230, 1392, -1056],
      [71, 5911.5, 6420, -1092],
      [24, 6420, 6900, -1092],
      [76, 6900, 7320, -1092],
      [53, 7320, 7680, -1092],
      [35, 1080, 1230, -1104],
      [9, 1620, 1740, -1116],
      [49, 5520, 5640, -1152],
      [63, 0, 840, -1156],
      [35, 960, 1080, -1176],
      [40, 1470, 1536, -1176],
      [9, 1536, 1620, -1176],
      [38, 7680, 7920, -1200],
      [67, 2160, 2880, -1218],
      [84, 2880, 2940, -1218],
      [35, 870, 960, -1224],
      [40, 1380, 1470, -1224],
      [63, 0, 660, -1236],
      [12, 2160, 2220, -1260],
      [84, 2940, 3042, -1272],
      [40, 1260, 1380, -1276],
      [32, 1380, 1440, -1276],
      [63, 0, 570, -1284],
      [35, 780, 870, -1296],
      [64, 1620, 1800, -1296],
      [49, 5418, 5520, -1296],
      [84, 3042, 3180, -1308],
      [12, 2220, 2340, -1320],
      [14, 4260, 4620, -1320],
      [49, 5100, 5418, -1320],
      [56, 5418, 5520, -1320],
      [32, 1440, 1560, -1356],
      [84, 3180, 3960, -1356],
      [14, 3960, 4050, -1356],
      [5, 6300, 6480, -1368],
      [78, 6480, 7320, -1368],
      [38, 7920, 8400, -1368],
      [40, 1152, 1260, -1380],
      [64, 1800, 1980, -1380],
      [12, 2340, 2460, -1392],
      [63, 0, 480, -1404],
      [35, 480, 780, -1404],
      [63, 8400, 8640, -1404],
      [32, 1560, 1650, -1416],
      [56, 5520, 5911.5, -1440],
      [43, 7320, 7680, -1440],
      [64, 1980, 2160, -1464],
      [18, 5460, 5520, -1464],
      [5, 5911.5, 5970, -1464],
      [18, 5370, 5460, -1526],
      [5, 5970, 6030, -1526],
      [64, 2160, 2460, -1536],
      [12, 2460, 3252, -1536],
      [14, 4050, 4260, -1536],
      [27, 4260, 4620, -1536],
      [14, 4620, 5232, -1536],
      [18, 4860, 4920, -1560],
      [5, 6030, 6060, -1560],
      [40, 780, 1152, -1620],
      [69, 1152, 1650, -1620],
      [18, 5310, 5370, -1620],
      [5, 6060, 6300, -1620],
      [60, 6300, 6480, -1620],
      [81, 7920, 8400, -1620],
      [32, 1650, 2370, -1680],
      [18, 4920, 5310, -1680],
      [79, 5310, 6120, -1680],
      [81, 0, 480, -1800],
      [42, 1260, 1650, -1800],
      [86, 2370, 3252, -1800],
      [12, 3252, 4050, -1800],
      [55, 4050, 4920, -1800],
      [60, 6480, 7680, -1800],
      [43, 7680, 8400, -1800],
      [81, 8400, 8640, -1800],
      [81, 270, 480, -1824],
      [42, 0, 1260, -1980],
      [17, 2760, 4920, -1980],
      [2, 4920, 6480, -1980],
      [52, 1260, 2760, -2040],
      [57, 0, 8640, -2160]
      // Oct
    ];
    var ConstelRot;
    var Epoch2000;
    var ConstellationInfo = class {
      constructor(symbol, name, ra1875, dec1875) {
        this.symbol = symbol;
        this.name = name;
        this.ra1875 = ra1875;
        this.dec1875 = dec1875;
      }
    };
    exports.ConstellationInfo = ConstellationInfo;
    function Constellation(ra, dec) {
      VerifyNumber2(ra);
      VerifyNumber2(dec);
      if (dec < -90 || dec > 90)
        throw "Invalid declination angle. Must be -90..+90.";
      ra %= 24;
      if (ra < 0)
        ra += 24;
      if (!ConstelRot) {
        ConstelRot = Rotation_EQJ_EQD(new AstroTime2(-45655.74141261017));
        Epoch2000 = new AstroTime2(0);
      }
      const sph2000 = new Spherical2(dec, 15 * ra, 1);
      const vec2000 = VectorFromSphere2(sph2000, Epoch2000);
      const vec1875 = RotateVector(ConstelRot, vec2000);
      const equ1875 = EquatorFromVector(vec1875);
      const fd = 10 / (4 * 60);
      const fr = fd / 15;
      for (let b of ConstelBounds) {
        const dec2 = b[3] * fd;
        const ra_lo = b[1] * fr;
        const ra_hi = b[2] * fr;
        if (dec2 <= equ1875.dec && ra_lo <= equ1875.ra && equ1875.ra < ra_hi) {
          const c = ConstelNames[b[0]];
          return new ConstellationInfo(c[0], c[1], equ1875.ra, equ1875.dec);
        }
      }
      throw "Unable to find constellation for given coordinates.";
    }
    exports.Constellation = Constellation;
    var EclipseKind2;
    (function(EclipseKind3) {
      EclipseKind3["Penumbral"] = "penumbral";
      EclipseKind3["Partial"] = "partial";
      EclipseKind3["Annular"] = "annular";
      EclipseKind3["Total"] = "total";
    })(EclipseKind2 = exports.EclipseKind || (exports.EclipseKind = {}));
    var LunarEclipseInfo = class {
      constructor(kind, obscuration, peak, sd_penum, sd_partial, sd_total) {
        this.kind = kind;
        this.obscuration = obscuration;
        this.peak = peak;
        this.sd_penum = sd_penum;
        this.sd_partial = sd_partial;
        this.sd_total = sd_total;
      }
    };
    exports.LunarEclipseInfo = LunarEclipseInfo;
    var ShadowInfo = class {
      constructor(time, u, r, k, p, target, dir) {
        this.time = time;
        this.u = u;
        this.r = r;
        this.k = k;
        this.p = p;
        this.target = target;
        this.dir = dir;
      }
    };
    function CalcShadow(body_radius_km, time, target, dir) {
      const u = (dir.x * target.x + dir.y * target.y + dir.z * target.z) / (dir.x * dir.x + dir.y * dir.y + dir.z * dir.z);
      const dx = u * dir.x - target.x;
      const dy = u * dir.y - target.y;
      const dz = u * dir.z - target.z;
      const r = exports.KM_PER_AU * Math.hypot(dx, dy, dz);
      const k = +SUN_RADIUS_KM2 - (1 + u) * (SUN_RADIUS_KM2 - body_radius_km);
      const p = -SUN_RADIUS_KM2 + (1 + u) * (SUN_RADIUS_KM2 + body_radius_km);
      return new ShadowInfo(time, u, r, k, p, target, dir);
    }
    function EarthShadow(time) {
      const s = GeoVector2(Body2.Sun, time, true);
      const e = new Vector2(-s.x, -s.y, -s.z, s.t);
      const m = GeoMoon2(time);
      return CalcShadow(EARTH_ECLIPSE_RADIUS_KM2, time, m, e);
    }
    function MoonShadow(time) {
      const s = GeoVector2(Body2.Sun, time, true);
      const m = GeoMoon2(time);
      const e = new Vector2(-m.x, -m.y, -m.z, m.t);
      m.x -= s.x;
      m.y -= s.y;
      m.z -= s.z;
      return CalcShadow(MOON_MEAN_RADIUS_KM, time, e, m);
    }
    function LocalMoonShadow(time, observer) {
      const pos = geo_pos2(time, observer);
      const s = GeoVector2(Body2.Sun, time, true);
      const m = GeoMoon2(time);
      const o = new Vector2(pos[0] - m.x, pos[1] - m.y, pos[2] - m.z, time);
      m.x -= s.x;
      m.y -= s.y;
      m.z -= s.z;
      return CalcShadow(MOON_MEAN_RADIUS_KM, time, o, m);
    }
    function PlanetShadow(body, planet_radius_km, time) {
      const g = GeoVector2(body, time, true);
      const e = GeoVector2(Body2.Sun, time, true);
      const p = new Vector2(g.x - e.x, g.y - e.y, g.z - e.z, time);
      e.x = -g.x;
      e.y = -g.y;
      e.z = -g.z;
      return CalcShadow(planet_radius_km, time, e, p);
    }
    function ShadowDistanceSlope(shadowfunc, time) {
      const dt = 1 / 86400;
      const t1 = time.AddDays(-dt);
      const t2 = time.AddDays(+dt);
      const shadow1 = shadowfunc(t1);
      const shadow2 = shadowfunc(t2);
      return (shadow2.r - shadow1.r) / dt;
    }
    function PlanetShadowSlope(body, planet_radius_km, time) {
      const dt = 1 / 86400;
      const shadow1 = PlanetShadow(body, planet_radius_km, time.AddDays(-dt));
      const shadow2 = PlanetShadow(body, planet_radius_km, time.AddDays(+dt));
      return (shadow2.r - shadow1.r) / dt;
    }
    function PeakEarthShadow(search_center_time) {
      const window2 = 0.03;
      const t1 = search_center_time.AddDays(-window2);
      const t2 = search_center_time.AddDays(+window2);
      const tx = Search2((time) => ShadowDistanceSlope(EarthShadow, time), t1, t2);
      if (!tx)
        throw "Failed to find peak Earth shadow time.";
      return EarthShadow(tx);
    }
    function PeakMoonShadow(search_center_time) {
      const window2 = 0.03;
      const t1 = search_center_time.AddDays(-window2);
      const t2 = search_center_time.AddDays(+window2);
      const tx = Search2((time) => ShadowDistanceSlope(MoonShadow, time), t1, t2);
      if (!tx)
        throw "Failed to find peak Moon shadow time.";
      return MoonShadow(tx);
    }
    function PeakPlanetShadow(body, planet_radius_km, search_center_time) {
      const window2 = 1;
      const t1 = search_center_time.AddDays(-window2);
      const t2 = search_center_time.AddDays(+window2);
      const tx = Search2((time) => PlanetShadowSlope(body, planet_radius_km, time), t1, t2);
      if (!tx)
        throw "Failed to find peak planet shadow time.";
      return PlanetShadow(body, planet_radius_km, tx);
    }
    function PeakLocalMoonShadow(search_center_time, observer) {
      const window2 = 0.2;
      const t1 = search_center_time.AddDays(-window2);
      const t2 = search_center_time.AddDays(+window2);
      function shadowfunc(time2) {
        return LocalMoonShadow(time2, observer);
      }
      const time = Search2((time2) => ShadowDistanceSlope(shadowfunc, time2), t1, t2);
      if (!time)
        throw `PeakLocalMoonShadow: search failure for search_center_time = ${search_center_time}`;
      return LocalMoonShadow(time, observer);
    }
    function ShadowSemiDurationMinutes(center_time, radius_limit, window_minutes) {
      const window2 = window_minutes / (24 * 60);
      const before = center_time.AddDays(-window2);
      const after = center_time.AddDays(+window2);
      const t1 = Search2((time) => -(EarthShadow(time).r - radius_limit), before, center_time);
      const t2 = Search2((time) => +(EarthShadow(time).r - radius_limit), center_time, after);
      if (!t1 || !t2)
        throw "Failed to find shadow semiduration";
      return (t2.ut - t1.ut) * (24 * 60 / 2);
    }
    function MoonEclipticLatitudeDegrees(time) {
      const moon = CalcMoon2(time);
      return exports.RAD2DEG * moon.geo_eclip_lat;
    }
    function Obscuration(a, b, c) {
      if (a <= 0)
        throw "Radius of first disc must be positive.";
      if (b <= 0)
        throw "Radius of second disc must be positive.";
      if (c < 0)
        throw "Distance between discs is not allowed to be negative.";
      if (c >= a + b) {
        return 0;
      }
      if (c == 0) {
        return a <= b ? 1 : b * b / (a * a);
      }
      const x = (a * a - b * b + c * c) / (2 * c);
      const radicand = a * a - x * x;
      if (radicand <= 0) {
        return a <= b ? 1 : b * b / (a * a);
      }
      const y = Math.sqrt(radicand);
      const lens1 = a * a * Math.acos(x / a) - x * y;
      const lens2 = b * b * Math.acos((c - x) / b) - (c - x) * y;
      return (lens1 + lens2) / (Math.PI * a * a);
    }
    function SolarEclipseObscuration(hm, lo) {
      const ho = new Vector2(hm.x + lo.x, hm.y + lo.y, hm.z + lo.z, hm.t);
      const sun_radius = Math.asin(SUN_RADIUS_AU2 / ho.Length());
      const moon_radius = Math.asin(MOON_POLAR_RADIUS_AU2 / lo.Length());
      const sun_moon_separation = AngleBetween(lo, ho);
      const obscuration = Obscuration(sun_radius, moon_radius, sun_moon_separation * exports.DEG2RAD);
      return Math.min(0.9999, obscuration);
    }
    function SearchLunarEclipse(date) {
      const PruneLatitude = 1.8;
      let fmtime = MakeTime2(date);
      for (let fmcount = 0; fmcount < 12; ++fmcount) {
        const fullmoon = SearchMoonPhase(180, fmtime, 40);
        if (!fullmoon)
          throw "Cannot find full moon.";
        const eclip_lat = MoonEclipticLatitudeDegrees(fullmoon);
        if (Math.abs(eclip_lat) < PruneLatitude) {
          const shadow = PeakEarthShadow(fullmoon);
          if (shadow.r < shadow.p + MOON_MEAN_RADIUS_KM) {
            let kind = EclipseKind2.Penumbral;
            let obscuration = 0;
            let sd_total = 0;
            let sd_partial = 0;
            let sd_penum = ShadowSemiDurationMinutes(shadow.time, shadow.p + MOON_MEAN_RADIUS_KM, 200);
            if (shadow.r < shadow.k + MOON_MEAN_RADIUS_KM) {
              kind = EclipseKind2.Partial;
              sd_partial = ShadowSemiDurationMinutes(shadow.time, shadow.k + MOON_MEAN_RADIUS_KM, sd_penum);
              if (shadow.r + MOON_MEAN_RADIUS_KM < shadow.k) {
                kind = EclipseKind2.Total;
                obscuration = 1;
                sd_total = ShadowSemiDurationMinutes(shadow.time, shadow.k - MOON_MEAN_RADIUS_KM, sd_partial);
              } else {
                obscuration = Obscuration(MOON_MEAN_RADIUS_KM, shadow.k, shadow.r);
              }
            }
            return new LunarEclipseInfo(kind, obscuration, shadow.time, sd_penum, sd_partial, sd_total);
          }
        }
        fmtime = fullmoon.AddDays(10);
      }
      throw "Failed to find lunar eclipse within 12 full moons.";
    }
    exports.SearchLunarEclipse = SearchLunarEclipse;
    var GlobalSolarEclipseInfo = class {
      constructor(kind, obscuration, peak, distance, latitude, longitude) {
        this.kind = kind;
        this.obscuration = obscuration;
        this.peak = peak;
        this.distance = distance;
        this.latitude = latitude;
        this.longitude = longitude;
      }
    };
    exports.GlobalSolarEclipseInfo = GlobalSolarEclipseInfo;
    function EclipseKindFromUmbra(k) {
      return k > 0.014 ? EclipseKind2.Total : EclipseKind2.Annular;
    }
    function GeoidIntersect(shadow) {
      let kind = EclipseKind2.Partial;
      let peak = shadow.time;
      let distance = shadow.r;
      let latitude;
      let longitude;
      const rot = Rotation_EQJ_EQD(shadow.time);
      const v = RotateVector(rot, shadow.dir);
      const e = RotateVector(rot, shadow.target);
      v.x *= exports.KM_PER_AU;
      v.y *= exports.KM_PER_AU;
      v.z *= exports.KM_PER_AU / EARTH_FLATTENING2;
      e.x *= exports.KM_PER_AU;
      e.y *= exports.KM_PER_AU;
      e.z *= exports.KM_PER_AU / EARTH_FLATTENING2;
      const R = EARTH_EQUATORIAL_RADIUS_KM2;
      const A = v.x * v.x + v.y * v.y + v.z * v.z;
      const B = -2 * (v.x * e.x + v.y * e.y + v.z * e.z);
      const C = e.x * e.x + e.y * e.y + e.z * e.z - R * R;
      const radic = B * B - 4 * A * C;
      let obscuration;
      if (radic > 0) {
        const u = (-B - Math.sqrt(radic)) / (2 * A);
        const px = u * v.x - e.x;
        const py = u * v.y - e.y;
        const pz = (u * v.z - e.z) * EARTH_FLATTENING2;
        const proj = Math.hypot(px, py) * EARTH_FLATTENING_SQUARED2;
        if (proj == 0)
          latitude = pz > 0 ? 90 : -90;
        else
          latitude = exports.RAD2DEG * Math.atan(pz / proj);
        const gast = sidereal_time2(peak);
        longitude = (exports.RAD2DEG * Math.atan2(py, px) - 15 * gast) % 360;
        if (longitude <= -180)
          longitude += 360;
        else if (longitude > 180)
          longitude -= 360;
        const inv = InverseRotation(rot);
        let o = new Vector2(px / exports.KM_PER_AU, py / exports.KM_PER_AU, pz / exports.KM_PER_AU, shadow.time);
        o = RotateVector(inv, o);
        o.x += shadow.target.x;
        o.y += shadow.target.y;
        o.z += shadow.target.z;
        const surface = CalcShadow(MOON_POLAR_RADIUS_KM2, shadow.time, o, shadow.dir);
        if (surface.r > 1e-9 || surface.r < 0)
          throw `Unexpected shadow distance from geoid intersection = ${surface.r}`;
        kind = EclipseKindFromUmbra(surface.k);
        obscuration = kind === EclipseKind2.Total ? 1 : SolarEclipseObscuration(shadow.dir, o);
      } else {
        obscuration = void 0;
      }
      return new GlobalSolarEclipseInfo(kind, obscuration, peak, distance, latitude, longitude);
    }
    function NextLunarEclipse(prevEclipseTime) {
      prevEclipseTime = MakeTime2(prevEclipseTime);
      const startTime = prevEclipseTime.AddDays(10);
      return SearchLunarEclipse(startTime);
    }
    exports.NextLunarEclipse = NextLunarEclipse;
    function SearchGlobalSolarEclipse(startTime) {
      startTime = MakeTime2(startTime);
      const PruneLatitude = 1.8;
      let nmtime = startTime;
      let nmcount;
      for (nmcount = 0; nmcount < 12; ++nmcount) {
        const newmoon = SearchMoonPhase(0, nmtime, 40);
        if (!newmoon)
          throw "Cannot find new moon";
        const eclip_lat = MoonEclipticLatitudeDegrees(newmoon);
        if (Math.abs(eclip_lat) < PruneLatitude) {
          const shadow = PeakMoonShadow(newmoon);
          if (shadow.r < shadow.p + EARTH_MEAN_RADIUS_KM2) {
            return GeoidIntersect(shadow);
          }
        }
        nmtime = newmoon.AddDays(10);
      }
      throw "Failed to find solar eclipse within 12 full moons.";
    }
    exports.SearchGlobalSolarEclipse = SearchGlobalSolarEclipse;
    function NextGlobalSolarEclipse(prevEclipseTime) {
      prevEclipseTime = MakeTime2(prevEclipseTime);
      const startTime = prevEclipseTime.AddDays(10);
      return SearchGlobalSolarEclipse(startTime);
    }
    exports.NextGlobalSolarEclipse = NextGlobalSolarEclipse;
    var EclipseEvent = class {
      constructor(time, altitude) {
        this.time = time;
        this.altitude = altitude;
      }
    };
    exports.EclipseEvent = EclipseEvent;
    var LocalSolarEclipseInfo = class {
      constructor(kind, obscuration, partial_begin, total_begin, peak, total_end, partial_end) {
        this.kind = kind;
        this.obscuration = obscuration;
        this.partial_begin = partial_begin;
        this.total_begin = total_begin;
        this.peak = peak;
        this.total_end = total_end;
        this.partial_end = partial_end;
      }
    };
    exports.LocalSolarEclipseInfo = LocalSolarEclipseInfo;
    function local_partial_distance(shadow) {
      return shadow.p - shadow.r;
    }
    function local_total_distance(shadow) {
      return Math.abs(shadow.k) - shadow.r;
    }
    function LocalEclipse(shadow, observer) {
      const PARTIAL_WINDOW = 0.2;
      const TOTAL_WINDOW = 0.01;
      const peak = CalcEvent(observer, shadow.time);
      let t1 = shadow.time.AddDays(-PARTIAL_WINDOW);
      let t2 = shadow.time.AddDays(+PARTIAL_WINDOW);
      const partial_begin = LocalEclipseTransition(observer, 1, local_partial_distance, t1, shadow.time);
      const partial_end = LocalEclipseTransition(observer, -1, local_partial_distance, shadow.time, t2);
      let total_begin;
      let total_end;
      let kind;
      if (shadow.r < Math.abs(shadow.k)) {
        t1 = shadow.time.AddDays(-TOTAL_WINDOW);
        t2 = shadow.time.AddDays(+TOTAL_WINDOW);
        total_begin = LocalEclipseTransition(observer, 1, local_total_distance, t1, shadow.time);
        total_end = LocalEclipseTransition(observer, -1, local_total_distance, shadow.time, t2);
        kind = EclipseKindFromUmbra(shadow.k);
      } else {
        kind = EclipseKind2.Partial;
      }
      const obscuration = kind === EclipseKind2.Total ? 1 : SolarEclipseObscuration(shadow.dir, shadow.target);
      return new LocalSolarEclipseInfo(kind, obscuration, partial_begin, total_begin, peak, total_end, partial_end);
    }
    function LocalEclipseTransition(observer, direction, func, t1, t2) {
      function evaluate(time) {
        const shadow = LocalMoonShadow(time, observer);
        return direction * func(shadow);
      }
      const search = Search2(evaluate, t1, t2);
      if (!search)
        throw "Local eclipse transition search failed.";
      return CalcEvent(observer, search);
    }
    function CalcEvent(observer, time) {
      const altitude = SunAltitude(time, observer);
      return new EclipseEvent(time, altitude);
    }
    function SunAltitude(time, observer) {
      const equ = Equator2(Body2.Sun, time, observer, true, true);
      const hor = Horizon2(time, observer, equ.ra, equ.dec, "normal");
      return hor.altitude;
    }
    function SearchLocalSolarEclipse(startTime, observer) {
      startTime = MakeTime2(startTime);
      VerifyObserver2(observer);
      const PruneLatitude = 1.8;
      let nmtime = startTime;
      for (; ; ) {
        const newmoon = SearchMoonPhase(0, nmtime, 40);
        if (!newmoon)
          throw "Cannot find next new moon";
        const eclip_lat = MoonEclipticLatitudeDegrees(newmoon);
        if (Math.abs(eclip_lat) < PruneLatitude) {
          const shadow = PeakLocalMoonShadow(newmoon, observer);
          if (shadow.r < shadow.p) {
            const eclipse = LocalEclipse(shadow, observer);
            if (eclipse.partial_begin.altitude > 0 || eclipse.partial_end.altitude > 0)
              return eclipse;
          }
        }
        nmtime = newmoon.AddDays(10);
      }
    }
    exports.SearchLocalSolarEclipse = SearchLocalSolarEclipse;
    function NextLocalSolarEclipse(prevEclipseTime, observer) {
      prevEclipseTime = MakeTime2(prevEclipseTime);
      const startTime = prevEclipseTime.AddDays(10);
      return SearchLocalSolarEclipse(startTime, observer);
    }
    exports.NextLocalSolarEclipse = NextLocalSolarEclipse;
    var TransitInfo = class {
      constructor(start, peak, finish, separation) {
        this.start = start;
        this.peak = peak;
        this.finish = finish;
        this.separation = separation;
      }
    };
    exports.TransitInfo = TransitInfo;
    function PlanetShadowBoundary(time, body, planet_radius_km, direction) {
      const shadow = PlanetShadow(body, planet_radius_km, time);
      return direction * (shadow.r - shadow.p);
    }
    function PlanetTransitBoundary(body, planet_radius_km, t1, t2, direction) {
      const tx = Search2((time) => PlanetShadowBoundary(time, body, planet_radius_km, direction), t1, t2);
      if (!tx)
        throw "Planet transit boundary search failed";
      return tx;
    }
    function SearchTransit(body, startTime) {
      startTime = MakeTime2(startTime);
      const threshold_angle = 0.4;
      const dt_days = 1;
      let planet_radius_km;
      switch (body) {
        case Body2.Mercury:
          planet_radius_km = 2439.7;
          break;
        case Body2.Venus:
          planet_radius_km = 6051.8;
          break;
        default:
          throw `Invalid body: ${body}`;
      }
      let search_time = startTime;
      for (; ; ) {
        const conj = SearchRelativeLongitude(body, 0, search_time);
        const conj_separation = AngleFromSun(body, conj);
        if (conj_separation < threshold_angle) {
          const shadow = PeakPlanetShadow(body, planet_radius_km, conj);
          if (shadow.r < shadow.p) {
            const time_before = shadow.time.AddDays(-dt_days);
            const start = PlanetTransitBoundary(body, planet_radius_km, time_before, shadow.time, -1);
            const time_after = shadow.time.AddDays(+dt_days);
            const finish = PlanetTransitBoundary(body, planet_radius_km, shadow.time, time_after, 1);
            const min_separation = 60 * AngleFromSun(body, shadow.time);
            return new TransitInfo(start, shadow.time, finish, min_separation);
          }
        }
        search_time = conj.AddDays(10);
      }
    }
    exports.SearchTransit = SearchTransit;
    function NextTransit(body, prevTransitTime) {
      prevTransitTime = MakeTime2(prevTransitTime);
      const startTime = prevTransitTime.AddDays(100);
      return SearchTransit(body, startTime);
    }
    exports.NextTransit = NextTransit;
    var NodeEventKind2;
    (function(NodeEventKind3) {
      NodeEventKind3[NodeEventKind3["Invalid"] = 0] = "Invalid";
      NodeEventKind3[NodeEventKind3["Ascending"] = 1] = "Ascending";
      NodeEventKind3[NodeEventKind3["Descending"] = -1] = "Descending";
    })(NodeEventKind2 = exports.NodeEventKind || (exports.NodeEventKind = {}));
    var NodeEventInfo = class {
      constructor(kind, time) {
        this.kind = kind;
        this.time = time;
      }
    };
    exports.NodeEventInfo = NodeEventInfo;
    var MoonNodeStepDays = 10;
    function SearchMoonNode(startTime) {
      let time1 = MakeTime2(startTime);
      let eclip1 = EclipticGeoMoon(time1);
      for (; ; ) {
        const time2 = time1.AddDays(MoonNodeStepDays);
        const eclip2 = EclipticGeoMoon(time2);
        if (eclip1.lat * eclip2.lat <= 0) {
          const kind = eclip2.lat > eclip1.lat ? NodeEventKind2.Ascending : NodeEventKind2.Descending;
          const result = Search2((t) => kind * EclipticGeoMoon(t).lat, time1, time2);
          if (!result)
            throw `Could not find moon node.`;
          return new NodeEventInfo(kind, result);
        }
        time1 = time2;
        eclip1 = eclip2;
      }
    }
    exports.SearchMoonNode = SearchMoonNode;
    function NextMoonNode(prevNode) {
      const time = prevNode.time.AddDays(MoonNodeStepDays);
      const node = SearchMoonNode(time);
      switch (prevNode.kind) {
        case NodeEventKind2.Ascending:
          if (node.kind !== NodeEventKind2.Descending)
            throw `Internal error: previous node was ascending, but this node was: ${node.kind}`;
          break;
        case NodeEventKind2.Descending:
          if (node.kind !== NodeEventKind2.Ascending)
            throw `Internal error: previous node was descending, but this node was: ${node.kind}`;
          break;
        default:
          throw `Previous node has an invalid node kind: ${prevNode.kind}`;
      }
      return node;
    }
    exports.NextMoonNode = NextMoonNode;
    var AxisInfo = class {
      constructor(ra, dec, spin3, north) {
        this.ra = ra;
        this.dec = dec;
        this.spin = spin3;
        this.north = north;
      }
    };
    exports.AxisInfo = AxisInfo;
    function EarthRotationAxis(time) {
      const pos2 = nutation2([0, 0, 1], time, PrecessDirection2.Into2000);
      const nvec = precession2(pos2, time, PrecessDirection2.Into2000);
      const north = new Vector2(nvec[0], nvec[1], nvec[2], time);
      const equ = EquatorFromVector(north);
      const spin3 = 190.41375788700253 + 360.9856122880876 * time.ut;
      return new AxisInfo(equ.ra, equ.dec, spin3, north);
    }
    function RotationAxis(body, date) {
      const time = MakeTime2(date);
      const d = time.tt;
      const T = d / 36525;
      let ra, dec, w;
      switch (body) {
        case Body2.Sun:
          ra = 286.13;
          dec = 63.87;
          w = 84.176 + 14.1844 * d;
          break;
        case Body2.Mercury:
          ra = 281.0103 - 0.0328 * T;
          dec = 61.4155 - 49e-4 * T;
          w = 329.5988 + 6.1385108 * d + 0.01067257 * Math.sin(exports.DEG2RAD * (174.7910857 + 4.092335 * d)) - 112309e-8 * Math.sin(exports.DEG2RAD * (349.5821714 + 8.18467 * d)) - 1104e-7 * Math.sin(exports.DEG2RAD * (164.3732571 + 12.277005 * d)) - 2539e-8 * Math.sin(exports.DEG2RAD * (339.1643429 + 16.36934 * d)) - 571e-8 * Math.sin(exports.DEG2RAD * (153.9554286 + 20.461675 * d));
          break;
        case Body2.Venus:
          ra = 272.76;
          dec = 67.16;
          w = 160.2 - 1.4813688 * d;
          break;
        case Body2.Earth:
          return EarthRotationAxis(time);
        case Body2.Moon:
          const E1 = exports.DEG2RAD * (125.045 - 0.0529921 * d);
          const E2 = exports.DEG2RAD * (250.089 - 0.1059842 * d);
          const E3 = exports.DEG2RAD * (260.008 + 13.0120009 * d);
          const E4 = exports.DEG2RAD * (176.625 + 13.3407154 * d);
          const E5 = exports.DEG2RAD * (357.529 + 0.9856003 * d);
          const E6 = exports.DEG2RAD * (311.589 + 26.4057084 * d);
          const E7 = exports.DEG2RAD * (134.963 + 13.064993 * d);
          const E8 = exports.DEG2RAD * (276.617 + 0.3287146 * d);
          const E9 = exports.DEG2RAD * (34.226 + 1.7484877 * d);
          const E10 = exports.DEG2RAD * (15.134 - 0.1589763 * d);
          const E11 = exports.DEG2RAD * (119.743 + 36096e-7 * d);
          const E12 = exports.DEG2RAD * (239.961 + 0.1643573 * d);
          const E13 = exports.DEG2RAD * (25.053 + 12.9590088 * d);
          ra = 269.9949 + 31e-4 * T - 3.8787 * Math.sin(E1) - 0.1204 * Math.sin(E2) + 0.07 * Math.sin(E3) - 0.0172 * Math.sin(E4) + 72e-4 * Math.sin(E6) - 52e-4 * Math.sin(E10) + 43e-4 * Math.sin(E13);
          dec = 66.5392 + 0.013 * T + 1.5419 * Math.cos(E1) + 0.0239 * Math.cos(E2) - 0.0278 * Math.cos(E3) + 68e-4 * Math.cos(E4) - 29e-4 * Math.cos(E6) + 9e-4 * Math.cos(E7) + 8e-4 * Math.cos(E10) - 9e-4 * Math.cos(E13);
          w = 38.3213 + (13.17635815 - 14e-13 * d) * d + 3.561 * Math.sin(E1) + 0.1208 * Math.sin(E2) - 0.0642 * Math.sin(E3) + 0.0158 * Math.sin(E4) + 0.0252 * Math.sin(E5) - 66e-4 * Math.sin(E6) - 47e-4 * Math.sin(E7) - 46e-4 * Math.sin(E8) + 28e-4 * Math.sin(E9) + 52e-4 * Math.sin(E10) + 4e-3 * Math.sin(E11) + 19e-4 * Math.sin(E12) - 44e-4 * Math.sin(E13);
          break;
        case Body2.Mars:
          ra = 317.269202 - 0.10927547 * T + 68e-6 * Math.sin(exports.DEG2RAD * (198.991226 + 19139.4819985 * T)) + 238e-6 * Math.sin(exports.DEG2RAD * (226.292679 + 38280.8511281 * T)) + 52e-6 * Math.sin(exports.DEG2RAD * (249.663391 + 57420.7251593 * T)) + 9e-6 * Math.sin(exports.DEG2RAD * (266.18351 + 76560.636795 * T)) + 0.419057 * Math.sin(exports.DEG2RAD * (79.398797 + 0.5042615 * T));
          dec = 54.432516 - 0.05827105 * T + 51e-6 * Math.cos(exports.DEG2RAD * (122.433576 + 19139.9407476 * T)) + 141e-6 * Math.cos(exports.DEG2RAD * (43.058401 + 38280.8753272 * T)) + 31e-6 * Math.cos(exports.DEG2RAD * (57.663379 + 57420.7517205 * T)) + 5e-6 * Math.cos(exports.DEG2RAD * (79.476401 + 76560.6495004 * T)) + 1.591274 * Math.cos(exports.DEG2RAD * (166.325722 + 0.5042615 * T));
          w = 176.049863 + 350.891982443297 * d + 145e-6 * Math.sin(exports.DEG2RAD * (129.071773 + 19140.0328244 * T)) + 157e-6 * Math.sin(exports.DEG2RAD * (36.352167 + 38281.0473591 * T)) + 4e-5 * Math.sin(exports.DEG2RAD * (56.668646 + 57420.929536 * T)) + 1e-6 * Math.sin(exports.DEG2RAD * (67.364003 + 76560.2552215 * T)) + 1e-6 * Math.sin(exports.DEG2RAD * (104.79268 + 95700.4387578 * T)) + 0.584542 * Math.sin(exports.DEG2RAD * (95.391654 + 0.5042615 * T));
          break;
        case Body2.Jupiter:
          const Ja = exports.DEG2RAD * (99.360714 + 4850.4046 * T);
          const Jb = exports.DEG2RAD * (175.895369 + 1191.9605 * T);
          const Jc = exports.DEG2RAD * (300.323162 + 262.5475 * T);
          const Jd = exports.DEG2RAD * (114.012305 + 6070.2476 * T);
          const Je = exports.DEG2RAD * (49.511251 + 64.3 * T);
          ra = 268.056595 - 6499e-6 * T + 117e-6 * Math.sin(Ja) + 938e-6 * Math.sin(Jb) + 1432e-6 * Math.sin(Jc) + 3e-5 * Math.sin(Jd) + 215e-5 * Math.sin(Je);
          dec = 64.495303 + 2413e-6 * T + 5e-5 * Math.cos(Ja) + 404e-6 * Math.cos(Jb) + 617e-6 * Math.cos(Jc) - 13e-6 * Math.cos(Jd) + 926e-6 * Math.cos(Je);
          w = 284.95 + 870.536 * d;
          break;
        case Body2.Saturn:
          ra = 40.589 - 0.036 * T;
          dec = 83.537 - 4e-3 * T;
          w = 38.9 + 810.7939024 * d;
          break;
        case Body2.Uranus:
          ra = 257.311;
          dec = -15.175;
          w = 203.81 - 501.1600928 * d;
          break;
        case Body2.Neptune:
          const N = exports.DEG2RAD * (357.85 + 52.316 * T);
          ra = 299.36 + 0.7 * Math.sin(N);
          dec = 43.46 - 0.51 * Math.cos(N);
          w = 249.978 + 541.1397757 * d - 0.48 * Math.sin(N);
          break;
        case Body2.Pluto:
          ra = 132.993;
          dec = -6.163;
          w = 302.695 + 56.3625225 * d;
          break;
        default:
          throw `Invalid body: ${body}`;
      }
      const radlat = dec * exports.DEG2RAD;
      const radlon = ra * exports.DEG2RAD;
      const rcoslat = Math.cos(radlat);
      const north = new Vector2(rcoslat * Math.cos(radlon), rcoslat * Math.sin(radlon), Math.sin(radlat), time);
      return new AxisInfo(ra / 15, dec, w, north);
    }
    exports.RotationAxis = RotationAxis;
    function LagrangePoint(point, date, major_body, minor_body) {
      const time = MakeTime2(date);
      const major_mass = MassProduct(major_body);
      const minor_mass = MassProduct(minor_body);
      let major_state;
      let minor_state;
      if (major_body === Body2.Earth && minor_body === Body2.Moon) {
        major_state = new StateVector2(0, 0, 0, 0, 0, 0, time);
        minor_state = GeoMoonState2(time);
      } else {
        major_state = HelioState2(major_body, time);
        minor_state = HelioState2(minor_body, time);
      }
      return LagrangePointFast(point, major_state, major_mass, minor_state, minor_mass);
    }
    exports.LagrangePoint = LagrangePoint;
    function LagrangePointFast(point, major_state, major_mass, minor_state, minor_mass) {
      const cos_60 = 0.5;
      const sin_60 = 0.8660254037844386;
      if (point < 1 || point > 5)
        throw `Invalid lagrange point ${point}`;
      if (!Number.isFinite(major_mass) || major_mass <= 0)
        throw "Major mass must be a positive number.";
      if (!Number.isFinite(minor_mass) || minor_mass <= 0)
        throw "Minor mass must be a negative number.";
      let dx = minor_state.x - major_state.x;
      let dy = minor_state.y - major_state.y;
      let dz = minor_state.z - major_state.z;
      const R2 = dx * dx + dy * dy + dz * dz;
      const R = Math.sqrt(R2);
      const vx = minor_state.vx - major_state.vx;
      const vy = minor_state.vy - major_state.vy;
      const vz = minor_state.vz - major_state.vz;
      let p;
      if (point === 4 || point === 5) {
        const nx = dy * vz - dz * vy;
        const ny = dz * vx - dx * vz;
        const nz = dx * vy - dy * vx;
        let ux = ny * dz - nz * dy;
        let uy = nz * dx - nx * dz;
        let uz = nx * dy - ny * dx;
        const U = Math.sqrt(ux * ux + uy * uy + uz * uz);
        ux /= U;
        uy /= U;
        uz /= U;
        dx /= R;
        dy /= R;
        dz /= R;
        const vert = point == 4 ? +sin_60 : -sin_60;
        const Dx = cos_60 * dx + vert * ux;
        const Dy = cos_60 * dy + vert * uy;
        const Dz = cos_60 * dz + vert * uz;
        const Ux = cos_60 * ux - vert * dx;
        const Uy = cos_60 * uy - vert * dy;
        const Uz = cos_60 * uz - vert * dz;
        const px = R * Dx;
        const py = R * Dy;
        const pz = R * Dz;
        const vrad = vx * dx + vy * dy + vz * dz;
        const vtan = vx * ux + vy * uy + vz * uz;
        const pvx = vrad * Dx + vtan * Ux;
        const pvy = vrad * Dy + vtan * Uy;
        const pvz = vrad * Dz + vtan * Uz;
        p = new StateVector2(px, py, pz, pvx, pvy, pvz, major_state.t);
      } else {
        const r1 = -R * (minor_mass / (major_mass + minor_mass));
        const r2 = +R * (major_mass / (major_mass + minor_mass));
        const omega2 = (major_mass + minor_mass) / (R2 * R);
        let scale, numer1, numer2;
        if (point === 1 || point === 2) {
          scale = major_mass / (major_mass + minor_mass) * Math.cbrt(minor_mass / (3 * major_mass));
          numer1 = -major_mass;
          if (point == 1) {
            scale = 1 - scale;
            numer2 = +minor_mass;
          } else {
            scale = 1 + scale;
            numer2 = -minor_mass;
          }
        } else if (point === 3) {
          scale = (7 / 12 * minor_mass - major_mass) / (minor_mass + major_mass);
          numer1 = +major_mass;
          numer2 = +minor_mass;
        } else {
          throw `Invalid Langrage point ${point}. Must be an integer 1..5.`;
        }
        let x = R * scale - r1;
        let deltax;
        do {
          const dr1 = x - r1;
          const dr2 = x - r2;
          const accel = omega2 * x + numer1 / (dr1 * dr1) + numer2 / (dr2 * dr2);
          const deriv = omega2 - 2 * numer1 / (dr1 * dr1 * dr1) - 2 * numer2 / (dr2 * dr2 * dr2);
          deltax = accel / deriv;
          x -= deltax;
        } while (Math.abs(deltax / R) > 1e-14);
        scale = (x - r1) / R;
        p = new StateVector2(scale * dx, scale * dy, scale * dz, scale * vx, scale * vy, scale * vz, major_state.t);
      }
      return p;
    }
    exports.LagrangePointFast = LagrangePointFast;
    var GravitySimulator = class _GravitySimulator {
      /**
       * @brief Creates a gravity simulation object.
       *
       * @param {Body} originBody
       *      Specifies the origin of the reference frame.
       *      All position vectors and velocity vectors will use `originBody`
       *      as the origin of the coordinate system.
       *      This origin applies to all the input vectors provided in the
       *      `bodyStates` parameter of this function, along with all
       *      output vectors returned by {@link GravitySimulator#Update}.
       *      Most callers will want to provide one of the following:
       *      `Body.Sun` for heliocentric coordinates,
       *      `Body.SSB` for solar system barycentric coordinates,
       *      or `Body.Earth` for geocentric coordinates. Note that the
       *      gravity simulator does not correct for light travel time;
       *      all state vectors are tied to a Newtonian "instantaneous" time.
       *
       * @param {FlexibleDateTime} date
       *      The initial time at which to start the simulation.
       *
       * @param {StateVector[]} bodyStates
       *      An array of zero or more initial state vectors (positions and velocities)
       *      of the small bodies to be simulated.
       *      The caller must know the positions and velocities of the small bodies at an initial moment in time.
       *      Their positions and velocities are expressed with respect to `originBody`, using equatorial
       *      J2000 orientation (EQJ).
       *      Positions are expressed in astronomical units (AU).
       *      Velocities are expressed in AU/day.
       *      All the times embedded within the state vectors must exactly match `date`,
       *      or this constructor will throw an exception.
       */
      constructor(originBody, date, bodyStates) {
        const time = MakeTime2(date);
        this.originBody = originBody;
        for (let b of bodyStates) {
          if (b.t.tt !== time.tt) {
            throw "Inconsistent times in bodyStates";
          }
        }
        const smallBodyList = [];
        const largeBodyDict = _GravitySimulator.CalcSolarSystem(time);
        this.curr = new GravSimEndpoint(time, largeBodyDict, smallBodyList);
        const o = this.InternalBodyState(originBody);
        for (let b of bodyStates) {
          const r = new TerseVector2(b.x + o.r.x, b.y + o.r.y, b.z + o.r.z);
          const v = new TerseVector2(b.vx + o.v.x, b.vy + o.v.y, b.vz + o.v.z);
          const a = TerseVector2.zero();
          smallBodyList.push(new body_grav_calc_t2(time.tt, r, v, a));
        }
        this.CalcBodyAccelerations();
        this.prev = this.Duplicate();
      }
      /**
       * @brief The body that was selected as the coordinate origin when this simulator was created.
       */
      get OriginBody() {
        return this.originBody;
      }
      /**
       * @brief The time represented by the current step of the gravity simulation.
       */
      get Time() {
        return this.curr.time;
      }
      /**
       * Advances the gravity simulation by a small time step.
       *
       * Updates the simulation of the user-supplied small bodies
       * to the time indicated by the `date` parameter.
       * Returns an array of state vectors for the simulated bodies.
       * The array is in the same order as the original array that
       * was used to construct this simulator object.
       * The positions and velocities in the returned array are
       * referenced to the `originBody` that was used to construct
       * this simulator.
       *
       * @param {FlexibleDateTime} date
       *      A time that is a small increment away from the current simulation time.
       *      It is up to the developer to figure out an appropriate time increment.
       *      Depending on the trajectories, a smaller or larger increment
       *      may be needed for the desired accuracy. Some experimentation may be needed.
       *      Generally, bodies that stay in the outer Solar System and move slowly can
       *      use larger time steps. Bodies that pass into the inner Solar System and
       *      move faster will need a smaller time step to maintain accuracy.
       *      The `date` value may be after or before the current simulation time
       *      to move forward or backward in time.
       *
       * @return {StateVector[]}
       *      An array of state vectors, one for each simulated small body.
       */
      Update(date) {
        const time = MakeTime2(date);
        const dt = time.tt - this.curr.time.tt;
        if (dt === 0) {
          this.prev = this.Duplicate();
        } else {
          this.Swap();
          this.curr.time = time;
          this.curr.gravitators = _GravitySimulator.CalcSolarSystem(time);
          for (let i = 0; i < this.curr.bodies.length; ++i) {
            const p = this.prev.bodies[i];
            this.curr.bodies[i].r = UpdatePosition2(dt, p.r, p.v, p.a);
          }
          this.CalcBodyAccelerations();
          for (let i = 0; i < this.curr.bodies.length; ++i) {
            const p = this.prev.bodies[i];
            const c = this.curr.bodies[i];
            const acc = p.a.mean(c.a);
            c.tt = time.tt;
            c.r = UpdatePosition2(dt, p.r, p.v, acc);
            c.v = UpdateVelocity2(dt, p.v, acc);
          }
          this.CalcBodyAccelerations();
        }
        const bodyStates = [];
        const ostate = this.InternalBodyState(this.originBody);
        for (let bcalc of this.curr.bodies) {
          bodyStates.push(new StateVector2(bcalc.r.x - ostate.r.x, bcalc.r.y - ostate.r.y, bcalc.r.z - ostate.r.z, bcalc.v.x - ostate.v.x, bcalc.v.y - ostate.v.y, bcalc.v.z - ostate.v.z, time));
        }
        return bodyStates;
      }
      /**
       * Exchange the current time step with the previous time step.
       *
       * Sometimes it is helpful to "explore" various times near a given
       * simulation time step, while repeatedly returning to the original
       * time step. For example, when backdating a position for light travel
       * time, the caller may wish to repeatedly try different amounts of
       * backdating. When the backdating solver has converged, the caller
       * wants to leave the simulation in its original state.
       *
       * This function allows a single "undo" of a simulation, and does so
       * very efficiently.
       *
       * Usually this function will be called immediately after a matching
       * call to {@link GravitySimulator#Update}. It has the effect of rolling
       * back the most recent update. If called twice in a row, it reverts
       * the swap and thus has no net effect.
       *
       * The constructor initializes the current state and previous
       * state to be identical. Both states represent the `time` parameter that was
       * passed into the constructor. Therefore, `Swap` will
       * have no effect from the caller's point of view when passed a simulator
       * that has not yet been updated by a call to {@link GravitySimulator#Update}.
       */
      Swap() {
        const swap = this.curr;
        this.curr = this.prev;
        this.prev = swap;
      }
      /**
       * Get the position and velocity of a Solar System body included in the simulation.
       *
       * In order to simulate the movement of small bodies through the Solar System,
       * the simulator needs to calculate the state vectors for the Sun and planets.
       *
       * If an application wants to know the positions of one or more of the planets
       * in addition to the small bodies, this function provides a way to obtain
       * their state vectors. This is provided for the sake of efficiency, to avoid
       * redundant calculations.
       *
       * The state vector is returned relative to the position and velocity
       * of the `originBody` parameter that was passed to this object's constructor.
       *
       * @param {Body} body
       *      The Sun, Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, or Neptune.
       */
      SolarSystemBodyState(body) {
        const bstate = this.InternalBodyState(body);
        const ostate = this.InternalBodyState(this.originBody);
        return ExportState2(bstate.sub(ostate), this.curr.time);
      }
      InternalBodyState(body) {
        if (body === Body2.SSB)
          return new body_state_t2(this.curr.time.tt, TerseVector2.zero(), TerseVector2.zero());
        const bstate = this.curr.gravitators[body];
        if (bstate)
          return bstate;
        throw `Invalid body: ${body}`;
      }
      static CalcSolarSystem(time) {
        const dict = {};
        const ssb = new body_state_t2(time.tt, TerseVector2.zero(), TerseVector2.zero());
        dict[Body2.Mercury] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Mercury, MERCURY_GM);
        dict[Body2.Venus] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Venus, VENUS_GM);
        dict[Body2.Earth] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Earth, EARTH_GM2 + MOON_GM2);
        dict[Body2.Mars] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Mars, MARS_GM);
        dict[Body2.Jupiter] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Jupiter, JUPITER_GM2);
        dict[Body2.Saturn] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Saturn, SATURN_GM2);
        dict[Body2.Uranus] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Uranus, URANUS_GM2);
        dict[Body2.Neptune] = AdjustBarycenterPosVel2(ssb, time.tt, Body2.Neptune, NEPTUNE_GM2);
        for (let body in dict) {
          dict[body].r.decr(ssb.r);
          dict[body].v.decr(ssb.v);
        }
        dict[Body2.Sun] = new body_state_t2(time.tt, ssb.r.neg(), ssb.v.neg());
        return dict;
      }
      CalcBodyAccelerations() {
        for (let b of this.curr.bodies) {
          b.a = TerseVector2.zero();
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Sun].r, SUN_GM2);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Mercury].r, MERCURY_GM);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Venus].r, VENUS_GM);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Earth].r, EARTH_GM2 + MOON_GM2);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Mars].r, MARS_GM);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Jupiter].r, JUPITER_GM2);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Saturn].r, SATURN_GM2);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Uranus].r, URANUS_GM2);
          _GravitySimulator.AddAcceleration(b.a, b.r, this.curr.gravitators[Body2.Neptune].r, NEPTUNE_GM2);
        }
      }
      static AddAcceleration(acc, smallPos, majorPos, gm) {
        const dx = majorPos.x - smallPos.x;
        const dy = majorPos.y - smallPos.y;
        const dz = majorPos.z - smallPos.z;
        const r2 = dx * dx + dy * dy + dz * dz;
        const pull = gm / (r2 * Math.sqrt(r2));
        acc.x += dx * pull;
        acc.y += dy * pull;
        acc.z += dz * pull;
      }
      Duplicate() {
        const gravitators = {};
        for (let body in this.curr.gravitators) {
          gravitators[body] = this.curr.gravitators[body].clone();
        }
        const bodies = [];
        for (let b of this.curr.bodies) {
          bodies.push(b.clone());
        }
        return new GravSimEndpoint(this.curr.time, gravitators, bodies);
      }
    };
    exports.GravitySimulator = GravitySimulator;
    var GravSimEndpoint = class {
      constructor(time, gravitators, bodies) {
        this.time = time;
        this.gravitators = gravitators;
        this.bodies = bodies;
      }
    };
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/timezone.js
var require_timezone = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/timezone.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.utcMs = utcMs;
    exports.isValidTimeZone = isValidTimeZone;
    exports.getTimeZoneOffset = getTimeZoneOffset;
    exports.zonedTimeToUtc = zonedTimeToUtc;
    exports.getCivilDay = getCivilDay;
    exports.getCivilDayOffset = getCivilDayOffset;
    var formatters = /* @__PURE__ */ new Map();
    function formatterFor(timeZone) {
      if (typeof timeZone !== "string" || !timeZone || /^[+\-−]/.test(timeZone))
        throw new RangeError("An IANA time zone is required");
      let f = formatters.get(timeZone);
      if (!f) {
        try {
          f = new Intl.DateTimeFormat("en-US", {
            timeZone,
            hourCycle: "h23",
            era: "short",
            year: "numeric",
            month: "numeric",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            second: "numeric"
          });
        } catch {
          throw new RangeError(`Unknown time zone '${timeZone}'`);
        }
        formatters.set(timeZone, f);
      }
      return f;
    }
    function wallClock(date, timeZone) {
      const parts = {};
      let beforeCommonEra = false;
      for (const p of formatterFor(timeZone).formatToParts(date)) {
        if (p.type === "era")
          beforeCommonEra = p.value === "BC";
        else if (p.type !== "literal")
          parts[p.type] = Number(p.value);
      }
      if (beforeCommonEra)
        parts.year = 1 - parts.year;
      return { year: parts.year, month: parts.month, day: parts.day, hour: parts.hour % 24, minute: parts.minute, second: parts.second };
    }
    function utcMs(year, month, day, hour = 0, minute = 0, second = 0) {
      const d = /* @__PURE__ */ new Date(0);
      d.setUTCFullYear(year, month - 1, day);
      return d.setUTCHours(hour, minute, second);
    }
    function offsetMsAt(timeZone, date) {
      const w = wallClock(date, timeZone);
      return utcMs(w.year, w.month, w.day, w.hour, w.minute, w.second) - Math.floor(date.getTime() / 1e3) * 1e3;
    }
    function isValidTimeZone(timeZone) {
      try {
        formatterFor(timeZone);
        return true;
      } catch {
        return false;
      }
    }
    function getTimeZoneOffset(timeZone, date) {
      return Math.round(offsetMsAt(timeZone, date) / 6e4);
    }
    function zonedTimeToUtc(local, timeZone, disambiguation = "compatible") {
      if (local == null || typeof local !== "object")
        throw new RangeError("Invalid local date/time: expected { year, month, day, hour?, minute?, second? }");
      const { year, month, day, hour = 0, minute = 0, second = 0 } = local;
      const field = (name, v, min, max) => {
        if (typeof v !== "number" || !Number.isInteger(v) || v < min || v > max) {
          throw new RangeError(`Invalid local date/time: ${name} ${String(v)} (expected an integer ${min}\u2013${max})`);
        }
      };
      field("year", year, -271820, 275759);
      field("month", month, 1, 12);
      field("day", day, 1, new Date(utcMs(year, month + 1, 0)).getUTCDate());
      field("hour", hour, 0, 23);
      field("minute", minute, 0, 59);
      field("second", second, 0, 59);
      if (!DISAMBIGUATIONS.includes(disambiguation)) {
        throw new RangeError(`Invalid disambiguation '${String(disambiguation)}'. Expected one of: ${DISAMBIGUATIONS.join(", ")}`);
      }
      formatterFor(timeZone);
      const asUtc = utcMs(year, month, day, hour, minute, second);
      const DAY = 864e5;
      const before = offsetMsAt(timeZone, new Date(asUtc - DAY));
      const after = offsetMsAt(timeZone, new Date(asUtc + DAY));
      const matches = (t) => {
        const w = wallClock(new Date(t), timeZone);
        return utcMs(w.year, w.month, w.day, w.hour, w.minute, w.second) === asUtc;
      };
      const candidates = Array.from(/* @__PURE__ */ new Set([before, after])).map((o) => asUtc - o).filter(matches).sort((a, b) => a - b);
      if (candidates.length === 1)
        return new Date(candidates[0]);
      if (candidates.length > 1) {
        if (disambiguation === "reject")
          throw new RangeError(`Ambiguous local time in ${timeZone} (DST overlap)`);
        return new Date(disambiguation === "later" ? candidates[candidates.length - 1] : candidates[0]);
      }
      if (disambiguation === "reject")
        throw new RangeError(`Nonexistent local time in ${timeZone} (DST gap)`);
      return new Date(asUtc - (disambiguation === "earlier" ? after : before));
    }
    var DISAMBIGUATIONS = ["compatible", "earlier", "later", "reject"];
    function getCivilDay(timeZone, date) {
      const w = wallClock(date, timeZone);
      const start = zonedTimeToUtc({ year: w.year, month: w.month, day: w.day }, timeZone);
      const next = new Date(utcMs(w.year, w.month, w.day + 1));
      const nextStart = zonedTimeToUtc({ year: next.getUTCFullYear(), month: next.getUTCMonth() + 1, day: next.getUTCDate() }, timeZone);
      const noon = zonedTimeToUtc({ year: w.year, month: w.month, day: w.day, hour: 12 }, timeZone);
      return {
        year: w.year,
        month: w.month,
        day: w.day,
        start,
        end: new Date(nextStart.getTime() - 1),
        noon,
        offset: getTimeZoneOffset(timeZone, noon)
      };
    }
    function getCivilDayOffset(timeZone, date) {
      return getCivilDay(timeZone, date).offset;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/ephemeris/ayanamsa.js
var require_ayanamsa = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/ephemeris/ayanamsa.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AYANAMSA_SYSTEMS = void 0;
    exports.getNutationInLongitude = getNutationInLongitude;
    exports.getAyanamsaBySystem = getAyanamsaBySystem;
    exports.getAyanamsa = getAyanamsa;
    var astronomy_engine_1 = require_astronomy();
    exports.AYANAMSA_SYSTEMS = ["Lahiri", "Raman", "KP", "SuryaSiddhanta", "TrueChitra", "TruePushya", "DrikLahiri"];
    var VP285_OFFSET_ARCSEC = 23;
    var VP285_OFFSET_RATE_ARCSEC_PER_CENTURY = -0.023;
    var JD_J2000 = 2451545;
    var JD_UNIX_EPOCH = 24405875e-1;
    var DAYS_PER_CENTURY = 36525;
    var ARCSEC_PER_DEG = 3600;
    var AYANAMSA_J2000_LAHIRI = 23 * 3600 + 51 * 60 + 25.532;
    var RATE_NEWCOMB = 5029.0966;
    var NEWCOMB_QUAD = 1.11161;
    var OFFSET_FROM_LAHIRI_ARCSEC = {
      Raman: 5206.685,
      KP: 348.669,
      SuryaSiddhanta: 10663.32
    };
    function dateToJulianCenturies(date) {
      const JD = date.getTime() / 864e5 + JD_UNIX_EPOCH;
      return (JD - JD_J2000) / DAYS_PER_CENTURY;
    }
    function getLahiriAyanamsa(date) {
      const T = dateToJulianCenturies(date);
      return (AYANAMSA_J2000_LAHIRI + RATE_NEWCOMB * T + NEWCOMB_QUAD * T * T) / ARCSEC_PER_DEG;
    }
    var SPICA = {
      raDeg: (13 + 25 / 60 + 11.57937 / 3600) * 15,
      decDeg: -(11 + 9 / 60 + 40.7501 / 3600),
      pmRa: -42.35,
      pmDec: -30.67,
      siderealLon: 180
    };
    var DELTA_CANCRI = {
      raDeg: (8 + 44 / 60 + 41.09921 / 3600) * 15,
      decDeg: 18 + 9 / 60 + 15.5034 / 3600,
      pmRa: -17.67,
      pmDec: -229.26,
      siderealLon: 106
    };
    var DEG = Math.PI / 180;
    function starApparentLongitude(star, date) {
      const time = (0, astronomy_engine_1.MakeTime)(date);
      const years = time.tt / 365.25;
      const dec = star.decDeg * DEG + star.pmDec * years / 36e5 * DEG;
      const ra = star.raDeg * DEG + star.pmRa * years / 36e5 / Math.cos(star.decDeg * DEG) * DEG;
      const v = (0, astronomy_engine_1.BaryState)(astronomy_engine_1.Body.Earth, time);
      let x = Math.cos(dec) * Math.cos(ra) + v.vx / astronomy_engine_1.C_AUDAY;
      let y = Math.cos(dec) * Math.sin(ra) + v.vy / astronomy_engine_1.C_AUDAY;
      let z = Math.sin(dec) + v.vz / astronomy_engine_1.C_AUDAY;
      const ect = (0, astronomy_engine_1.RotateVector)((0, astronomy_engine_1.Rotation_EQJ_ECT)(time), new astronomy_engine_1.Vector(x, y, z, time));
      const lon = Math.atan2(ect.y, ect.x) / DEG;
      return (lon + 360) % 360;
    }
    function getTrueStarAyanamsa(date, star) {
      return ((starApparentLongitude(star, date) - star.siderealLon) % 360 + 360) % 360;
    }
    function getNutationInLongitude(date) {
      return (0, astronomy_engine_1.e_tilt)((0, astronomy_engine_1.MakeTime)(date)).dpsi / ARCSEC_PER_DEG;
    }
    function getMeanAyanamsa(date, system) {
      const lahiri = getLahiriAyanamsa(date);
      if (system === "Lahiri")
        return lahiri;
      return lahiri - OFFSET_FROM_LAHIRI_ARCSEC[system] / ARCSEC_PER_DEG;
    }
    function getAyanamsaBySystem(date, system = "Lahiri") {
      switch (system) {
        case "TrueChitra":
          return getTrueStarAyanamsa(date, SPICA);
        case "TruePushya":
          return getTrueStarAyanamsa(date, DELTA_CANCRI);
        case "Lahiri":
        case "Raman":
        case "KP":
        case "SuryaSiddhanta":
          return getMeanAyanamsa(date, system) + getNutationInLongitude(date);
        case "DrikLahiri": {
          const T = dateToJulianCenturies(date);
          return getLahiriAyanamsa(date) + (VP285_OFFSET_ARCSEC + VP285_OFFSET_RATE_ARCSEC_PER_CENTURY * T) / ARCSEC_PER_DEG;
        }
        default:
          throw new Error(`Unknown ayanamsa system '${String(system)}'. Supported: ${exports.AYANAMSA_SYSTEMS.join(", ")}`);
      }
    }
    function getAyanamsa(date) {
      return getAyanamsaBySystem(date, "Lahiri");
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/samvat.js
var require_samvat = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/samvat.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSamvat = getSamvat;
    var astronomy_engine_1 = require_astronomy();
    var timezone_1 = require_timezone();
    var samvatsara_1 = require_samvatsara();
    var ayanamsa_1 = require_ayanamsa();
    var MS_PER_DAY = 864e5;
    function nextPhase(phase, date, days = 40) {
      const t = (0, astronomy_engine_1.SearchMoonPhase)(phase, date, days);
      if (!t)
        throw new Error(`No moon phase ${phase}\xB0 within ${days} days of ${date.toISOString()}`);
      return t.date;
    }
    function chaitraStart(year, ayanamsa) {
      let newMoon = nextPhase(0, new Date((0, timezone_1.utcMs)(year, 1, 1)));
      for (; ; ) {
        const sun = ((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, newMoon, true)).elon - (0, ayanamsa_1.getAyanamsaBySystem)(newMoon, ayanamsa) + 360) % 360;
        if (Math.floor(sun / 30) === 11)
          return newMoon;
        newMoon = nextPhase(0, new Date(newMoon.getTime() + MS_PER_DAY));
      }
    }
    function getSamvat(sunrise, masaIndex, options = {}) {
      const ayanamsa = options.ayanamsa ?? "Lahiri";
      const nextSunrise = options.nextSunrise ?? new Date(sunrise.getTime() + MS_PER_DAY);
      let monthStart = nextPhase(0, new Date(sunrise.getTime() - 30 * MS_PER_DAY));
      let nextMonthStart = nextPhase(0, new Date(monthStart.getTime() + MS_PER_DAY));
      if (nextMonthStart <= sunrise) {
        monthStart = nextMonthStart;
        nextMonthStart = nextPhase(0, new Date(monthStart.getTime() + MS_PER_DAY));
      }
      if (nextMonthStart < nextSunrise && nextPhase(12, nextMonthStart, 3) < nextSunrise) {
        monthStart = nextMonthStart;
      }
      const year = monthStart.getUTCFullYear();
      const begun = monthStart.getTime() >= chaitraStart(year, ayanamsa).getTime() - 6e4;
      const vikram = year + (begun ? 57 : 56);
      const shaka = vikram - 135;
      const samvatsara = samvatsara_1.samvatsaraNames[((shaka + 11) % 60 + 60) % 60];
      return { vikram, shaka, samvatsara };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/astro-utils.js
var require_astro_utils = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/astro-utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SPEED_CALC_HALF_WINDOW_MS = exports.SANKRANTI_ADVANCE_MS = exports.SANKRANTI_LOOKBACK_MS = exports.SANKRANTI_SEARCH_WINDOW_MS = exports.MS_PER_YEAR = exports.DAYS_PER_CENTURY = exports.JD_J2000 = exports.JD_UNIX_EPOCH = exports.TITHI_LOOKBACK_MS = exports.NAKSHATRA_LOOKBACK_MS = exports.BINARY_SEARCH_LOOKAHEAD_MS = exports.BINARY_SEARCH_MAX_ITERATIONS = exports.MS_PER_MINUTE = exports.MS_PER_HOUR = exports.MS_PER_DAY = void 0;
    exports.validateOffset = validateOffset;
    exports.civilDateMs = civilDateMs;
    exports.validateTimeZone = validateTimeZone;
    exports.getStartOfLocalDay = getStartOfLocalDay;
    exports.search = search;
    exports.getPlanetaryDignity = getPlanetaryDignity;
    exports.getJulianCenturies = getJulianCenturies;
    var constants_1 = require_constants();
    var timezone_1 = require_timezone();
    exports.MS_PER_DAY = 24 * 60 * 60 * 1e3;
    exports.MS_PER_HOUR = 60 * 60 * 1e3;
    exports.MS_PER_MINUTE = 60 * 1e3;
    exports.BINARY_SEARCH_MAX_ITERATIONS = 20;
    exports.BINARY_SEARCH_LOOKAHEAD_MS = 2 * exports.MS_PER_DAY;
    exports.NAKSHATRA_LOOKBACK_MS = 32 * exports.MS_PER_HOUR;
    exports.TITHI_LOOKBACK_MS = 30 * exports.MS_PER_HOUR;
    exports.JD_UNIX_EPOCH = 24405875e-1;
    exports.JD_J2000 = 2451545;
    exports.DAYS_PER_CENTURY = 36525;
    exports.MS_PER_YEAR = 365.25 * exports.MS_PER_DAY;
    exports.SANKRANTI_SEARCH_WINDOW_MS = 40 * exports.MS_PER_DAY;
    exports.SANKRANTI_LOOKBACK_MS = 35 * exports.MS_PER_DAY;
    exports.SANKRANTI_ADVANCE_MS = 25 * exports.MS_PER_DAY;
    exports.SPEED_CALC_HALF_WINDOW_MS = 30 * exports.MS_PER_MINUTE;
    function validateOffset(offset) {
      if (!Number.isInteger(offset) || offset < -720 || offset > 840) {
        throw new Error(`Invalid timezoneOffset: ${offset}. Expected whole minutes between -720 and 840.`);
      }
    }
    function civilDateMs(date, zone) {
      if (typeof zone === "string") {
        const { year, month, day } = (0, timezone_1.getCivilDay)(zone, date);
        return (0, timezone_1.utcMs)(year, month, day);
      }
      validateOffset(zone);
      return Math.floor((date.getTime() + zone * exports.MS_PER_MINUTE) / exports.MS_PER_DAY) * exports.MS_PER_DAY;
    }
    function validateTimeZone(options) {
      if (options?.timezoneOffset === void 0 === (options?.timeZone === void 0)) {
        throw new Error("Provide exactly one of timezoneOffset (minutes) or timeZone (IANA name).");
      }
      if (options.timeZone === void 0) {
        validateOffset(options.timezoneOffset);
      } else if (typeof options.timeZone !== "string" || !(0, timezone_1.isValidTimeZone)(options.timeZone)) {
        throw new Error(`Invalid timeZone: '${options.timeZone}'. Expected an IANA name such as 'Asia/Kolkata'.`);
      }
    }
    function getStartOfLocalDay(date, options) {
      validateTimeZone(options);
      if (options.timeZone !== void 0) {
        const { start, end } = (0, timezone_1.getCivilDay)(options.timeZone, date);
        return { start, end };
      }
      const tzOffsetMs = options.timezoneOffset * exports.MS_PER_MINUTE;
      const localDate = new Date(date.getTime() + tzOffsetMs);
      localDate.setUTCHours(0, 0, 0, 0);
      const startOfDay = new Date(localDate.getTime() - tzOffsetMs);
      const endOfDay = new Date(startOfDay.getTime() + exports.MS_PER_DAY - 1);
      return { start: startOfDay, end: endOfDay };
    }
    function search(f, startDate) {
      let a = startDate;
      let b = new Date(startDate.getTime() + exports.BINARY_SEARCH_LOOKAHEAD_MS);
      let fa = f(a);
      let fb = f(b);
      if (fa * fb >= 0) {
        return null;
      }
      for (let i = 0; i < exports.BINARY_SEARCH_MAX_ITERATIONS; i++) {
        const m = new Date((a.getTime() + b.getTime()) / 2);
        const fm = f(m);
        if (fm * fa < 0) {
          b = m;
          fb = fm;
        } else {
          a = m;
          fa = fm;
        }
      }
      return a;
    }
    function getPlanetaryDignity(planet, rashi, degree = 0) {
      if (constants_1.planetExaltation[planet] === rashi)
        return degree > ({ Moon: 3, Mercury: 15 }[planet] ?? 30) ? "own" : "exalted";
      if (constants_1.planetDebilitation[planet] === rashi)
        return "debilitated";
      if (constants_1.planetOwnSigns[planet]?.includes(rashi))
        return "own";
      return "neutral";
    }
    function getJulianCenturies(date) {
      const jd = date.getTime() / exports.MS_PER_DAY + exports.JD_UNIX_EPOCH;
      return (jd - exports.JD_J2000) / exports.DAYS_PER_CENTURY;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/vara.js
var require_vara2 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/vara.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getVara = getVara;
    var astro_utils_1 = require_astro_utils();
    function getVara(date, _observer, zone) {
      return new Date((0, astro_utils_1.civilDateMs)(date, zone)).getUTCDay();
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/index.js
var require_calendar = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_tithi(), exports);
    __exportStar(require_nakshatra(), exports);
    __exportStar(require_yoga(), exports);
    __exportStar(require_karana(), exports);
    __exportStar(require_rashi(), exports);
    __exportStar(require_ayana_ritu(), exports);
    __exportStar(require_panchak(), exports);
    __exportStar(require_samvat(), exports);
    __exportStar(require_vara2(), exports);
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/abhijit.js
var require_abhijit = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/abhijit.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateAbhijitMuhurta = calculateAbhijitMuhurta;
    exports.calculateBrahmaMuhurta = calculateBrahmaMuhurta;
    exports.calculateGovardhanMuhurta = calculateGovardhanMuhurta;
    function calculateAbhijitMuhurta(sunrise, sunset, vara) {
      if (!sunrise || !sunset || vara === 3)
        return null;
      const dayDuration = sunset.getTime() - sunrise.getTime();
      return {
        start: new Date(sunrise.getTime() + Math.floor(7 * dayDuration / 15)),
        end: new Date(sunrise.getTime() + Math.floor(8 * dayDuration / 15))
      };
    }
    function calculateBrahmaMuhurta(sunrise, prevSunset) {
      if (!sunrise)
        return null;
      if (prevSunset) {
        const nightDuration = sunrise.getTime() - prevSunset.getTime();
        return {
          start: new Date(sunrise.getTime() - Math.floor(2 * nightDuration / 15)),
          end: new Date(sunrise.getTime() - Math.floor(1 * nightDuration / 15))
        };
      }
      const dur = 48 * 60 * 1e3;
      return {
        start: new Date(sunrise.getTime() - 2 * dur),
        end: new Date(sunrise.getTime() - 1 * dur)
      };
    }
    function calculateGovardhanMuhurta(sunrise, sunset) {
      if (!sunrise || !sunset)
        return null;
      const dayDuration = sunset.getTime() - sunrise.getTime();
      return {
        start: new Date(sunrise.getTime() + Math.floor(5 * dayDuration / 8)),
        end: new Date(sunrise.getTime() + Math.floor(6 * dayDuration / 8))
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/rahu-kaal.js
var require_rahu_kaal = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/rahu-kaal.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateRahuKalam = calculateRahuKalam;
    exports.calculateYamagandaKalam = calculateYamagandaKalam;
    exports.calculateGulikaKalam = calculateGulikaKalam;
    var RAHU_KALAM_INDEX = [8, 2, 7, 5, 6, 4, 3];
    var YAMAKANDA_INDEX = [5, 4, 3, 2, 1, 7, 6];
    var GULIKA_INDEX = [7, 6, 5, 4, 3, 2, 1];
    function buildWindow(sunrise, sunset, portionIndex) {
      if (!sunrise || !sunset)
        return null;
      const totalMs = sunset.getTime() - sunrise.getTime();
      const portionMs = Math.floor(totalMs / 8);
      return {
        start: new Date(sunrise.getTime() + Math.floor((portionIndex - 1) * portionMs)),
        end: new Date(sunrise.getTime() + Math.floor(portionIndex * portionMs))
      };
    }
    function calculateRahuKalam(sunrise, sunset, vara) {
      const safeVara = vara < 0 || vara > 6 || isNaN(vara) ? 0 : Math.floor(vara);
      return buildWindow(sunrise, sunset, RAHU_KALAM_INDEX[safeVara]);
    }
    function calculateYamagandaKalam(sunrise, sunset, vara) {
      const safeVara = vara < 0 || vara > 6 || isNaN(vara) ? 0 : Math.floor(vara);
      return buildWindow(sunrise, sunset, YAMAKANDA_INDEX[safeVara]);
    }
    function calculateGulikaKalam(sunrise, sunset, vara) {
      const safeVara = vara < 0 || vara > 6 || isNaN(vara) ? 0 : Math.floor(vara);
      return buildWindow(sunrise, sunset, GULIKA_INDEX[safeVara]);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/dur-muhurta.js
var require_dur_muhurta = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/dur-muhurta.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateDurMuhurta = calculateDurMuhurta;
    var DUR_MUHURTA_BY_VARA = [
      { day: [14], night: [] },
      // Sun
      { day: [9, 12], night: [] },
      // Mon
      { day: [4], night: [7] },
      // Tue
      { day: [8], night: [] },
      // Wed
      { day: [6, 12], night: [] },
      // Thu
      { day: [4, 9], night: [] },
      // Fri
      { day: [1, 2], night: [] }
      // Sat
    ];
    function slot(start, duration, index) {
      return {
        start: new Date(start + Math.floor((index - 1) * duration / 15)),
        end: new Date(start + Math.floor(index * duration / 15))
      };
    }
    function calculateDurMuhurta(sunrise, sunset, vara, nextSunrise) {
      if (!sunrise || !sunset)
        return null;
      const rule = DUR_MUHURTA_BY_VARA[vara !== void 0 && vara >= 0 && vara <= 6 ? vara : 5];
      const dayDuration = sunset.getTime() - sunrise.getTime();
      const results = rule.day.map((idx) => slot(sunrise.getTime(), dayDuration, idx));
      if (nextSunrise) {
        const nightDuration = nextSunrise.getTime() - sunset.getTime();
        results.push(...rule.night.map((idx) => slot(sunset.getTime(), nightDuration, idx)));
      }
      return results.sort((a, b) => a.start.getTime() - b.start.getTime());
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/hora.js
var require_hora = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/hora.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCurrentHora = getCurrentHora;
    var vara_1 = require_vara2();
    var vara_2 = require_vara();
    var MS_PER_DAY = 24 * 60 * 60 * 1e3;
    var DAY_START_HORA = [0, 3, 6, 2, 5, 1, 4];
    function getCurrentHora(date, precedingSunrise, observer, zone, sunset, nextSunrise) {
      if (!precedingSunrise)
        return vara_2.horaRulers[0];
      let effectiveSunrise = precedingSunrise;
      let msFromSunrise = date.getTime() - effectiveSunrise.getTime();
      while (msFromSunrise < 0) {
        effectiveSunrise = new Date(effectiveSunrise.getTime() - MS_PER_DAY);
        msFromSunrise = date.getTime() - effectiveSunrise.getTime();
      }
      const dayOfWeek = (0, vara_1.getVara)(effectiveSunrise, observer, zone);
      let horaIndexInDay;
      if (sunset && date >= effectiveSunrise && date < sunset) {
        const dayDuration = sunset.getTime() - effectiveSunrise.getTime();
        if (dayDuration > 0) {
          const dayHoraMs = dayDuration / 12;
          horaIndexInDay = Math.min(11, Math.max(0, Math.floor((date.getTime() - effectiveSunrise.getTime()) / dayHoraMs)));
        } else {
          horaIndexInDay = Math.floor(msFromSunrise / (60 * 60 * 1e3));
        }
      } else if (sunset && nextSunrise && date >= sunset && date < nextSunrise) {
        const nightDuration = nextSunrise.getTime() - sunset.getTime();
        if (nightDuration > 0) {
          const nightHoraMs = nightDuration / 12;
          horaIndexInDay = 12 + Math.min(11, Math.max(0, Math.floor((date.getTime() - sunset.getTime()) / nightHoraMs)));
        } else {
          horaIndexInDay = Math.floor(msFromSunrise / (60 * 60 * 1e3));
        }
      } else {
        horaIndexInDay = Math.floor(msFromSunrise / (60 * 60 * 1e3));
      }
      const horaIndex = (DAY_START_HORA[dayOfWeek] + horaIndexInDay) % 7;
      return vara_2.horaRulers[horaIndex];
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/varjyam.js
var require_varjyam = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/varjyam.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateVarjyam = calculateVarjyam;
    exports.calculateAmritKalam = calculateAmritKalam;
    var nakshatras_1 = require_nakshatras();
    function calculateVarjyam(nakshatraIndex, nakshatraStart, nakshatraEnd) {
      const results = [];
      if (!nakshatraStart || !nakshatraEnd)
        return results;
      const durationMs = nakshatraEnd.getTime() - nakshatraStart.getTime();
      if (durationMs <= 0)
        return results;
      const startGhatis = nakshatras_1.varjyamStartGhatis[nakshatraIndex];
      if (startGhatis === void 0)
        return results;
      const ghatiValues = Array.isArray(startGhatis) ? startGhatis : [startGhatis];
      const sectionMs = Math.round(durationMs / 15);
      for (const startGhati of ghatiValues) {
        if (startGhati < 0)
          continue;
        const startOffsetMs = Math.round(durationMs * startGhati / 60);
        const startMs = nakshatraStart.getTime() + startOffsetMs;
        results.push({
          start: new Date(startMs),
          end: new Date(startMs + sectionMs)
        });
      }
      return results;
    }
    function calculateAmritKalam(nakshatraIndex, nakshatraStart, nakshatraEnd) {
      if (!nakshatraStart || !nakshatraEnd)
        return null;
      const durationMs = nakshatraEnd.getTime() - nakshatraStart.getTime();
      if (durationMs <= 0)
        return null;
      const startGhati = nakshatras_1.amritKalamStartGhatis[nakshatraIndex];
      if (startGhati === void 0 || startGhati < 0)
        return null;
      const startOffsetMs = Math.round(durationMs * startGhati / 60);
      const sectionMs = Math.round(durationMs / 15);
      const startMs = nakshatraStart.getTime() + startOffsetMs;
      return {
        start: new Date(startMs),
        end: new Date(startMs + sectionMs)
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/special-yoga.js
var require_special_yoga = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/special-yoga.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSpecialYoga = getSpecialYoga;
    exports.getSpecialYogaWindows = getSpecialYogaWindows;
    var AMRIT_SIDDHI = {
      0: 12,
      // Sun + Hasta
      1: 4,
      // Mon + Mrigashira
      2: 0,
      // Tue + Ashwini
      3: 16,
      // Wed + Anuradha
      4: 7,
      // Thu + Pushya
      5: 26,
      // Fri + Revati
      6: 3
      // Sat + Rohini
    };
    var SARVARTHA_SIDDHI = {
      0: [0, 7, 11, 12, 18, 20, 25],
      // Sun: Ashwini, Pushya, U.Phalguni, Hasta, Mula, U.Ashadha, U.Bhadrapada
      1: [3, 4, 7, 16, 21],
      // Mon: Rohini, Mrigashira, Pushya, Anuradha, Shravana
      2: [0, 2, 8, 25],
      // Tue: Ashwini, Krittika, Ashlesha, U.Bhadrapada
      3: [2, 3, 4, 12, 16],
      // Wed: Krittika, Rohini, Mrigashira, Hasta, Anuradha
      4: [0, 6, 7, 16, 26],
      // Thu: Ashwini, Punarvasu, Pushya, Anuradha, Revati
      5: [0, 6, 16, 21, 26],
      // Fri: Ashwini, Punarvasu, Anuradha, Shravana, Revati
      6: [3, 14, 21]
      // Sat: Rohini, Swati, Shravana
    };
    function getSpecialYoga(vara, nakshatraIndex) {
      const yogas = [];
      if (AMRIT_SIDDHI[vara] === nakshatraIndex) {
        yogas.push({
          name: "Amrit Siddhi Yoga",
          description: "Auspicious for most activities; avoid house entry on Tue-Ashwini, marriage on Thu-Pushya and journey on Sat-Rohini.",
          isAuspicious: true
        });
      }
      if (nakshatraIndex === 7) {
        if (vara === 0) {
          yogas.push({ name: "Ravi Pushya Yoga", description: "Highly auspicious for starting new ventures, buying gold/assets.", isAuspicious: true });
        }
        if (vara === 4) {
          yogas.push({ name: "Guru Pushya Yoga", description: "Highly auspicious for spiritual activities, education, and investments.", isAuspicious: true });
        }
      }
      if (SARVARTHA_SIDDHI[vara]?.includes(nakshatraIndex)) {
        yogas.push({ name: "Sarvartha Siddhi Yoga", description: "Success in all endeavors.", isAuspicious: true });
      }
      return yogas;
    }
    function getSpecialYogaWindows(vara, nakshatras) {
      const out = [];
      for (const span of nakshatras) {
        for (const yoga of getSpecialYoga(vara, span.index)) {
          const previous = out.find((y) => y.name === yoga.name && y.endTime?.getTime() === span.startTime.getTime());
          if (previous) {
            previous.endTime = new Date(span.endTime);
          } else {
            out.push({ ...yoga, startTime: new Date(span.startTime), endTime: new Date(span.endTime) });
          }
        }
      }
      return out.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/tarabalam.js
var require_tarabalam = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/tarabalam.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTarabalam = getTarabalam;
    exports.getAuspiciousNakshatras = getAuspiciousNakshatras;
    var constants_1 = require_constants();
    var TARA_INFO = {
      1: { name: "Janma", isAuspicious: false, description: "Birth star - may cause physical discomfort" },
      2: { name: "Sampat", isAuspicious: true, description: "Wealth star - good for financial matters" },
      3: { name: "Vipat", isAuspicious: false, description: "Danger star - obstacles and troubles possible" },
      4: { name: "Kshema", isAuspicious: true, description: "Well-being star - prosperity and good health" },
      5: { name: "Pratyak", isAuspicious: false, description: "Opposition star - hindrances and delays" },
      6: { name: "Sadhana", isAuspicious: true, description: "Achievement star - success in endeavors" },
      7: { name: "Naidhana", isAuspicious: false, description: "Death star - avoid important activities" },
      8: { name: "Mitra", isAuspicious: true, description: "Friend star - support and cooperation" },
      9: { name: "Parama Mitra", isAuspicious: true, description: "Great friend star - highly favorable" }
    };
    function getTarabalam(birthNakshatra, currentNakshatra) {
      const normalizedBirth = (birthNakshatra % 27 + 27) % 27;
      const normalizedCurrent = (currentNakshatra % 27 + 27) % 27;
      let count;
      if (normalizedCurrent >= normalizedBirth) {
        count = normalizedCurrent - normalizedBirth + 1;
      } else {
        count = 27 - normalizedBirth + normalizedCurrent + 1;
      }
      const remainder = count % 9;
      const taraNumber = remainder === 0 ? 9 : remainder;
      const taraInfo = TARA_INFO[taraNumber];
      return {
        birthNakshatra: normalizedBirth,
        birthNakshatraName: constants_1.nakshatraNames[normalizedBirth],
        currentNakshatra: normalizedCurrent,
        currentNakshatraName: constants_1.nakshatraNames[normalizedCurrent],
        taraNumber,
        taraName: taraInfo.name,
        isAuspicious: taraInfo.isAuspicious,
        description: taraInfo.description
      };
    }
    function getAuspiciousNakshatras(birthNakshatra) {
      const auspicious = [];
      const auspiciousTaras = [2, 4, 6, 8, 9];
      for (let i = 0; i < 27; i++) {
        const tara = getTarabalam(birthNakshatra, i);
        if (auspiciousTaras.includes(tara.taraNumber)) {
          auspicious.push(i);
        }
      }
      return auspicious;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/chandra-balam.js
var require_chandra_balam = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/chandra-balam.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateChandraBalam = calculateChandraBalam;
    exports.calculateChandraBalamFromRashi = calculateChandraBalamFromRashi;
    exports.calculateTaraBalam = calculateTaraBalam;
    var tarabalam_1 = require_tarabalam();
    function calculateChandraBalam(moonLon, sunLon) {
      let angularDistance = Math.abs(moonLon - sunLon);
      if (angularDistance > 180)
        angularDistance = 360 - angularDistance;
      return Math.round(angularDistance / 180 * 100);
    }
    function calculateChandraBalamFromRashi(moonRashi, birthRashi) {
      if (moonRashi < 0 || birthRashi < 0)
        return { strength: "Unknown", type: "Invalid" };
      let diff = moonRashi - birthRashi;
      if (diff < 0)
        diff += 12;
      const count = diff + 1;
      const goodPositions = [1, 3, 6, 7, 10, 11];
      return {
        strength: goodPositions.includes(count) ? "Good" : "Bad",
        type: `Position ${count} from Birth Rashi`
      };
    }
    function calculateTaraBalam(moonNakshatra, birthNakshatra) {
      if (moonNakshatra < 0 || birthNakshatra < 0)
        return { strength: "Unknown", type: "Invalid" };
      const result = (0, tarabalam_1.getTarabalam)(birthNakshatra, moonNakshatra);
      return {
        strength: result.isAuspicious ? "Good" : "Bad",
        type: `${result.taraName} (${result.description})`
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/choghadiya.js
var require_choghadiya = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/choghadiya.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateChoghadiya = calculateChoghadiya;
    var RATINGS = {
      "Udveg": "bad",
      "Chal": "neutral",
      "Labh": "good",
      "Amrit": "good",
      "Kaal": "bad",
      "Rog": "bad",
      "Shubh": "good"
    };
    var DAY_SEQUENCES = {
      0: ["Udveg", "Chal", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg"],
      // Sun
      1: ["Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Chal", "Labh", "Amrit"],
      // Mon
      2: ["Rog", "Udveg", "Chal", "Labh", "Amrit", "Kaal", "Shubh", "Rog"],
      // Tue
      3: ["Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Chal", "Labh"],
      // Wed
      4: ["Shubh", "Rog", "Udveg", "Chal", "Labh", "Amrit", "Kaal", "Shubh"],
      // Thu
      5: ["Chal", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Chal"],
      // Fri
      6: ["Kaal", "Shubh", "Rog", "Udveg", "Chal", "Labh", "Amrit", "Kaal"]
      // Sat
    };
    var NIGHT_SEQUENCES = {
      0: ["Shubh", "Amrit", "Chal", "Rog", "Kaal", "Labh", "Udveg", "Shubh"],
      // Sun
      1: ["Chal", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Chal"],
      // Mon
      2: ["Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Chal", "Rog", "Kaal"],
      // Tue
      3: ["Udveg", "Shubh", "Amrit", "Chal", "Rog", "Kaal", "Labh", "Udveg"],
      // Wed
      4: ["Amrit", "Chal", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit"],
      // Thu
      5: ["Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Chal", "Rog"],
      // Fri
      6: ["Labh", "Udveg", "Shubh", "Amrit", "Chal", "Rog", "Kaal", "Labh"]
      // Sat
    };
    function getIntervals(start, end, sequence) {
      const totalDuration = end.getTime() - start.getTime();
      const durationPerpart = Math.floor(totalDuration / 8);
      const intervals = [];
      for (let i = 0; i < 8; i++) {
        const segStart = new Date(start.getTime() + i * durationPerpart);
        const segEnd = i === 7 ? end : new Date(start.getTime() + (i + 1) * durationPerpart);
        const name = sequence[i];
        intervals.push({
          name,
          startTime: segStart,
          endTime: segEnd,
          rating: RATINGS[name]
        });
      }
      return intervals;
    }
    function calculateChoghadiya(sunrise, sunset, nextSunrise, vara) {
      const daySeq = DAY_SEQUENCES[vara];
      const dayChoghadiya = getIntervals(sunrise, sunset, daySeq);
      const nightSeq = NIGHT_SEQUENCES[vara];
      const nightChoghadiya = getIntervals(sunset, nextSunrise, nightSeq);
      return {
        day: dayChoghadiya,
        night: nightChoghadiya
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/gowri.js
var require_gowri = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/gowri.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateGowriPanchangam = calculateGowriPanchangam;
    var GOWRI_RATINGS = {
      "Udyoga": "good",
      "Shubha": "good",
      "Roga": "bad",
      "Laabha": "good",
      "Dhana": "good",
      "Visha": "bad",
      "Amrita": "good",
      "Shunya": "bad"
    };
    var DAY_SEQUENCES = {
      0: ["Udyoga", "Amrita", "Roga", "Laabha", "Dhana", "Shubha", "Shunya", "Visha"],
      // Sun
      1: ["Amrita", "Visha", "Roga", "Laabha", "Dhana", "Shubha", "Shunya", "Udyoga"],
      // Mon
      2: ["Roga", "Laabha", "Dhana", "Shubha", "Shunya", "Udyoga", "Visha", "Amrita"],
      // Tue
      3: ["Laabha", "Dhana", "Shubha", "Shunya", "Visha", "Udyoga", "Amrita", "Roga"],
      // Wed
      4: ["Dhana", "Shubha", "Shunya", "Udyoga", "Amrita", "Visha", "Roga", "Laabha"],
      // Thu
      5: ["Shubha", "Shunya", "Udyoga", "Visha", "Amrita", "Roga", "Laabha", "Dhana"],
      // Fri
      6: ["Shunya", "Udyoga", "Visha", "Amrita", "Roga", "Laabha", "Dhana", "Shubha"]
      // Sat
    };
    var NIGHT_SEQUENCES = {
      0: ["Dhana", "Shubha", "Shunya", "Visha", "Udyoga", "Amrita", "Roga", "Laabha"],
      // Sun
      1: ["Shubha", "Shunya", "Udyoga", "Amrita", "Visha", "Roga", "Laabha", "Dhana"],
      // Mon
      2: ["Shunya", "Udyoga", "Visha", "Amrita", "Roga", "Laabha", "Dhana", "Shubha"],
      // Tue
      3: ["Udyoga", "Amrita", "Roga", "Laabha", "Dhana", "Shubha", "Shunya", "Visha"],
      // Wed
      4: ["Amrita", "Visha", "Roga", "Laabha", "Dhana", "Shubha", "Shunya", "Udyoga"],
      // Thu
      5: ["Roga", "Laabha", "Dhana", "Shubha", "Shunya", "Udyoga", "Visha", "Amrita"],
      // Fri
      6: ["Laabha", "Dhana", "Shubha", "Shunya", "Udyoga", "Visha", "Amrita", "Shunya"]
      // Sat
    };
    function getGowriIntervals(start, end, sequence) {
      const totalDuration = end.getTime() - start.getTime();
      const durationPerpart = Math.floor(totalDuration / 8);
      const intervals = [];
      for (let i = 0; i < 8; i++) {
        const segStart = new Date(start.getTime() + i * durationPerpart);
        const segEnd = i === 7 ? end : new Date(start.getTime() + (i + 1) * durationPerpart);
        const name = sequence[i];
        intervals.push({
          name,
          startTime: segStart,
          endTime: segEnd,
          rating: GOWRI_RATINGS[name]
        });
      }
      return intervals;
    }
    function calculateGowriPanchangam(sunrise, sunset, nextSunrise, vara) {
      const daySeq = DAY_SEQUENCES[vara];
      const dayGowri = getGowriIntervals(sunrise, sunset, daySeq);
      const nightSeq = NIGHT_SEQUENCES[vara];
      const nightGowri = getGowriIntervals(sunset, nextSunrise, nightSeq);
      return {
        day: dayGowri,
        night: nightGowri
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/types.js
var require_types2 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/shoola.js
var require_shoola = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/shoola.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getDishaShoola = getDishaShoola;
    exports.isDirectionSafe = isDirectionSafe;
    var constants_1 = require_constants();
    var SHOOLA_DIRECTIONS = {
      0: "West",
      // Sunday
      1: "East",
      // Monday
      2: "North",
      // Tuesday
      3: "North",
      // Wednesday
      4: "South",
      // Thursday
      5: "West",
      // Friday
      6: "East"
      // Saturday
    };
    var ALL_DIRECTIONS = ["East", "West", "North", "South"];
    function getDishaShoola(vara) {
      const normalizedVara = (vara % 7 + 7) % 7;
      const inauspiciousDirection = SHOOLA_DIRECTIONS[normalizedVara];
      const safeDirections = ALL_DIRECTIONS.filter((d) => d !== inauspiciousDirection);
      return {
        vara: normalizedVara,
        varaName: constants_1.dayNames[normalizedVara],
        inauspiciousDirection,
        safeDirections
      };
    }
    function isDirectionSafe(vara, direction) {
      const shoola = getDishaShoola(vara);
      return direction.toLowerCase() !== shoola.inauspiciousDirection.toLowerCase();
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/chandrashtama.js
var require_chandrashtama = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/chandrashtama.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getChandrashtama = getChandrashtama;
    exports.getChandrashtamaRashi = getChandrashtamaRashi;
    var constants_1 = require_constants();
    function getChandrashtama(birthRashi, currentMoonRashi) {
      const normalizedBirth = (birthRashi % 12 + 12) % 12;
      const normalizedCurrent = (currentMoonRashi % 12 + 12) % 12;
      const chandrashtamaRashi = (normalizedBirth + 7) % 12;
      const isActive = normalizedCurrent === chandrashtamaRashi;
      return {
        isActive,
        birthRashi: normalizedBirth,
        birthRashiName: constants_1.rashiNames[normalizedBirth],
        chandrashtamaRashi,
        chandrashtamaRashiName: constants_1.rashiNames[chandrashtamaRashi],
        currentMoonRashi: normalizedCurrent,
        currentMoonRashiName: constants_1.rashiNames[normalizedCurrent]
      };
    }
    function getChandrashtamaRashi(birthRashi) {
      return (birthRashi % 12 + 12 + 7) % 12;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/index.js
var require_muhurta = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_abhijit(), exports);
    __exportStar(require_rahu_kaal(), exports);
    __exportStar(require_dur_muhurta(), exports);
    __exportStar(require_hora(), exports);
    __exportStar(require_varjyam(), exports);
    __exportStar(require_special_yoga(), exports);
    __exportStar(require_chandra_balam(), exports);
    __exportStar(require_choghadiya(), exports);
    __exportStar(require_gowri(), exports);
    __exportStar(require_types2(), exports);
    __exportStar(require_shoola(), exports);
    __exportStar(require_chandrashtama(), exports);
    __exportStar(require_tarabalam(), exports);
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/rise-set.js
var require_rise_set = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/rise-set.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MS_PER_DAY = exports.RISE_LIMBS = exports.SUNRISE_MODES = void 0;
    exports.defaultSunLimb = defaultSunLimb;
    exports.searchSunHorizon = searchSunHorizon;
    exports.getSunrise = getSunrise;
    exports.getSunset = getSunset;
    exports.getSunsetAfterSunrise = getSunsetAfterSunrise;
    exports.searchMoonHorizon = searchMoonHorizon;
    exports.getMoonrise = getMoonrise;
    exports.getMoonset = getMoonset;
    exports.getLocalDayBounds = getLocalDayBounds;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    Object.defineProperty(exports, "MS_PER_DAY", { enumerable: true, get: function() {
      return astro_utils_1.MS_PER_DAY;
    } });
    exports.SUNRISE_MODES = ["astronomical", "drik", "disc-centre", "hindu"];
    exports.RISE_LIMBS = ["upper", "centre", "lower"];
    function defaultSunLimb(mode = "astronomical") {
      return mode === "disc-centre" || mode === "hindu" ? "centre" : "upper";
    }
    var REFRACTION_34 = 34 / 60;
    var SOLAR_PARALLAX = 8.794 / 3600;
    var RADIUS_KM = { [astronomy_engine_1.Body.Sun]: 695700, [astronomy_engine_1.Body.Moon]: 1738.1 };
    function standardRefraction(heightMeters) {
      return REFRACTION_34 * (0, astronomy_engine_1.Atmosphere)(heightMeters).density;
    }
    function searchLimbAltitude(body, observer, direction, start, limitDays, centreAltitude, limb) {
      if (limb === "centre")
        return (0, astronomy_engine_1.SearchAltitude)(body, observer, direction, start, limitDays, centreAltitude);
      const sign = limb === "upper" ? -1 : 1;
      const semiDiameter = (t) => astronomy_engine_1.RAD2DEG * Math.asin(RADIUS_KM[body] / ((0, astronomy_engine_1.Equator)(body, t, observer, true, true).dist * astronomy_engine_1.KM_PER_AU));
      const first = (0, astronomy_engine_1.SearchAltitude)(body, observer, direction, start, limitDays, centreAltitude + sign * semiDiameter((0, astronomy_engine_1.MakeTime)(start)));
      if (!first)
        return null;
      return (0, astronomy_engine_1.SearchAltitude)(body, observer, direction, first.AddDays(-1 / 48), 1 / 24, centreAltitude + sign * semiDiameter(first)) ?? first;
    }
    function searchSunHorizon(observer, direction, start, limitDays, mode = "astronomical", limb = defaultSunLimb(mode)) {
      if (!exports.RISE_LIMBS.includes(limb)) {
        throw new Error(`Invalid sunLimb '${String(limb)}'. Expected one of: ${exports.RISE_LIMBS.join(", ")}`);
      }
      if (limb !== defaultSunLimb(mode)) {
        const sea = new astronomy_engine_1.Observer(observer.latitude, observer.longitude, 0);
        switch (mode) {
          case "astronomical":
            return searchLimbAltitude(astronomy_engine_1.Body.Sun, observer, direction, start, limitDays, -standardRefraction(observer.height), limb);
          case "drik":
          case "disc-centre":
            return searchLimbAltitude(astronomy_engine_1.Body.Sun, sea, direction, start, limitDays, -REFRACTION_34, limb);
          case "hindu":
            return searchLimbAltitude(astronomy_engine_1.Body.Sun, sea, direction, start, limitDays, -SOLAR_PARALLAX, limb);
        }
      }
      switch (mode) {
        case "astronomical":
          return (0, astronomy_engine_1.SearchRiseSet)(astronomy_engine_1.Body.Sun, observer, direction, start, limitDays);
        case "drik":
          return (0, astronomy_engine_1.SearchRiseSet)(astronomy_engine_1.Body.Sun, new astronomy_engine_1.Observer(observer.latitude, observer.longitude, 0), direction, start, limitDays);
        case "disc-centre":
          return (0, astronomy_engine_1.SearchAltitude)(astronomy_engine_1.Body.Sun, new astronomy_engine_1.Observer(observer.latitude, observer.longitude, 0), direction, start, limitDays, -REFRACTION_34);
        case "hindu":
          return (0, astronomy_engine_1.SearchAltitude)(astronomy_engine_1.Body.Sun, new astronomy_engine_1.Observer(observer.latitude, observer.longitude, 0), direction, start, limitDays, -SOLAR_PARALLAX);
        default:
          throw new Error(`Invalid sunriseMode '${String(mode)}'. Expected one of: ${exports.SUNRISE_MODES.join(", ")}`);
      }
    }
    function getSunrise(date, observer, options) {
      const { start: startOfDay, end: endOfDay } = (0, astro_utils_1.getStartOfLocalDay)(date, options);
      const duration = (endOfDay.getTime() + 1 - startOfDay.getTime()) / astro_utils_1.MS_PER_DAY;
      const time = searchSunHorizon(observer, 1, startOfDay, duration, options.sunriseMode, options.sunLimb);
      if (!time)
        return null;
      const sunrise = time.date;
      if (sunrise >= startOfDay && sunrise <= endOfDay) {
        return sunrise;
      }
      return null;
    }
    function getSunset(date, observer, options) {
      const { start, end } = (0, astro_utils_1.getStartOfLocalDay)(date, options);
      const sunrise = getSunrise(date, observer, options);
      return getSunsetAfterSunrise(start, end, sunrise, observer, options.sunriseMode, options.sunLimb);
    }
    function getSunsetAfterSunrise(startOfDay, endOfDay, sunrise, observer, mode, limb) {
      const duration = (endOfDay.getTime() + 1 - startOfDay.getTime()) / astro_utils_1.MS_PER_DAY;
      const time = searchSunHorizon(observer, -1, startOfDay, duration, mode, limb);
      const first = time ? time.date : null;
      if (!sunrise) {
        return first && first >= startOfDay && first <= endOfDay ? first : null;
      }
      if (first && first >= sunrise && first.getTime() <= sunrise.getTime() + astro_utils_1.MS_PER_DAY)
        return first;
      const after = searchSunHorizon(observer, -1, sunrise, 1, mode, limb);
      return after ? after.date : null;
    }
    function getMoonEvent(direction, date, observer, options) {
      const limb = options.moonLimb ?? "centre";
      if (!exports.RISE_LIMBS.includes(limb)) {
        throw new Error(`Invalid moonLimb '${String(limb)}'. Expected one of: ${exports.RISE_LIMBS.join(", ")}`);
      }
      let { start, end } = (0, astro_utils_1.getStartOfLocalDay)(date, options);
      const sunrise = getSunrise(date, observer, options);
      const nextSunrise = sunrise && getSunrise(new Date(end.getTime() + 1), observer, options);
      if (sunrise && nextSunrise) {
        start = sunrise;
        end = new Date(nextSunrise.getTime() - 1);
      }
      const limitDays = (end.getTime() - start.getTime()) / astro_utils_1.MS_PER_DAY + 0.25;
      const time = searchMoonHorizon(observer, direction, start, limitDays, limb);
      return time && time.date >= start && time.date <= end ? time.date : null;
    }
    function searchMoonHorizon(observer, direction, start, limitDays, limb = "centre") {
      return limb === "centre" ? (0, astronomy_engine_1.SearchAltitude)(astronomy_engine_1.Body.Moon, new astronomy_engine_1.Observer(observer.latitude, observer.longitude, 0), direction, start, limitDays, 0) : limb === "upper" ? (0, astronomy_engine_1.SearchRiseSet)(astronomy_engine_1.Body.Moon, observer, direction, start, limitDays) : searchLimbAltitude(astronomy_engine_1.Body.Moon, observer, direction, start, limitDays, -standardRefraction(observer.height), "lower");
    }
    function getMoonrise(date, observer, options) {
      return getMoonEvent(1, date, observer, options);
    }
    function getMoonset(date, observer, options) {
      return getMoonEvent(-1, date, observer, options);
    }
    function getLocalDayBounds(date, observer, options) {
      return (0, astro_utils_1.getStartOfLocalDay)(date, options);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/transitions.js
var require_transitions = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/transitions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.findNakshatraStart = findNakshatraStart;
    exports.findNakshatraEnd = findNakshatraEnd;
    exports.findTithiStart = findTithiStart;
    exports.findTithiEnd = findTithiEnd;
    exports.findYogaEnd = findYogaEnd;
    exports.findKaranaTransitions = findKaranaTransitions;
    exports.findTithiTransitions = findTithiTransitions;
    exports.findNakshatraTransitions = findNakshatraTransitions;
    exports.findYogaTransitions = findYogaTransitions;
    exports.findRashiTransitions = findRashiTransitions;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    var constants_1 = require_constants();
    var calendar_1 = require_calendar();
    function findNakshatraStart(date, ayanamsa) {
      const moonLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, date, true)).elon;
      const moonLonSidereal = (moonLonInitial - ayanamsa + 360) % 360;
      const currentNakshatraIndex = Math.floor(moonLonSidereal / (13 + 1 / 3));
      const startNakshatraLongitude = currentNakshatraIndex * (13 + 1 / 3);
      const targetLon = startNakshatraLongitude;
      const nakshatraFunc = (d) => {
        let moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        let moonLonSid = (moonLon - ayanamsa + 360) % 360;
        if (moonLonSid > targetLon + 180) {
          moonLonSid -= 360;
        }
        let diff = moonLonSid - targetLon;
        if (diff > 180)
          diff -= 360;
        if (diff < -180)
          diff += 360;
        return diff;
      };
      const searchStartDate = new Date(date.getTime() - astro_utils_1.NAKSHATRA_LOOKBACK_MS);
      return (0, astro_utils_1.search)(nakshatraFunc, searchStartDate);
    }
    function findNakshatraEnd(date, ayanamsa) {
      const moonLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, date, true)).elon;
      const moonLonSidereal = (moonLonInitial - ayanamsa + 360) % 360;
      const currentNakshatra = Math.floor(moonLonSidereal / (13 + 1 / 3));
      const nextNakshatraLongitude = (currentNakshatra + 1) * (13 + 1 / 3);
      const targetLon = nextNakshatraLongitude % 360;
      const nakshatraFunc = (d) => {
        let moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        let moonLonSid = (moonLon - ayanamsa + 360) % 360;
        let diff = moonLonSid - targetLon;
        if (diff > 180)
          diff -= 360;
        if (diff < -180)
          diff += 360;
        return diff;
      };
      return (0, astro_utils_1.search)(nakshatraFunc, date);
    }
    function findTithiStart(date) {
      const sunLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, date, true)).elon;
      const moonLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, date, true)).elon;
      let diffInitial = moonLonInitial - sunLonInitial;
      if (diffInitial < 0)
        diffInitial += 360;
      const currentTithi = Math.floor(diffInitial / 12);
      const startTithiAngle = currentTithi * 12;
      const targetAngle = startTithiAngle % 360;
      const tithiFuncStart = (d) => {
        const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
        const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        let diff = moonLon - sunLon;
        if (diff < 0)
          diff += 360;
        if (targetAngle === 0) {
          if (diff > 180) {
            return diff - 360;
          }
          return diff;
        }
        if (diff > targetAngle + 180) {
          diff -= 360;
        }
        if (diff < targetAngle - 180) {
          diff += 360;
        }
        return diff - targetAngle;
      };
      const searchStartDate = new Date(date.getTime() - astro_utils_1.TITHI_LOOKBACK_MS);
      return (0, astro_utils_1.search)(tithiFuncStart, searchStartDate);
    }
    function findTithiEnd(date) {
      const sunLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, date, true)).elon;
      const moonLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, date, true)).elon;
      let diffInitial = moonLonInitial - sunLonInitial;
      if (diffInitial < 0)
        diffInitial += 360;
      const currentTithi = Math.floor(diffInitial / 12);
      const nextTithiAngle = (currentTithi + 1) * 12;
      const targetAngle = nextTithiAngle % 360;
      const tithiFunc = (d) => {
        const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
        const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        let diff = moonLon - sunLon;
        if (diff < 0)
          diff += 360;
        if (targetAngle === 0) {
          if (diff > 180) {
            return diff - 360;
          }
          return diff;
        }
        if (diff < targetAngle - 180) {
          diff += 360;
        }
        return diff - targetAngle;
      };
      return (0, astro_utils_1.search)(tithiFunc, date);
    }
    function findYogaEnd(date, ayanamsa) {
      const sunLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, date, true)).elon;
      const moonLonInitial = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, date, true)).elon;
      const sunLonSid = (sunLonInitial - ayanamsa + 360) % 360;
      const moonLonSid = (moonLonInitial - ayanamsa + 360) % 360;
      const totalLongitudeInitial = (sunLonSid + moonLonSid) % 360;
      const yogaWidth = 360 / 27;
      const currentYogaTotalIndex = Math.floor(totalLongitudeInitial / yogaWidth);
      const nextYogaBoundary = (currentYogaTotalIndex + 1) * yogaWidth;
      const yogaFunc = (d) => {
        const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
        const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        let sunLonS = (sunLon - ayanamsa + 360) % 360;
        let moonLonS = (moonLon - ayanamsa + 360) % 360;
        let totalLon = (sunLonS + moonLonS) % 360;
        if (totalLon < 90 && nextYogaBoundary > 270) {
          totalLon += 360;
        }
        return totalLon - nextYogaBoundary;
      };
      return (0, astro_utils_1.search)(yogaFunc, date);
    }
    function segmentStart(previous, current) {
      return new Date(previous.length ? previous[previous.length - 1].endTime : current);
    }
    function needsFinalSegment(transitions, endDate) {
      return transitions.length > 0 && transitions[transitions.length - 1].endTime < endDate;
    }
    function findKaranaTransitions(startDate, endDate) {
      const transitions = [];
      let current = new Date(startDate);
      let lastKarana = (0, calendar_1.getKarana)((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon, (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon);
      while (current < endDate) {
        const nextKaranaEnd = (() => {
          const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon;
          const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon;
          let diff = moonLon - sunLon;
          if (diff < 0)
            diff += 360;
          const karanaIndexAbs = Math.floor(diff / 6);
          const nextKaranaAngle = (karanaIndexAbs + 1) * 6;
          const targetAngle = nextKaranaAngle % 360;
          const karanaFunc = (d) => {
            const sunLon2 = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
            const moonLon2 = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
            return ((moonLon2 - sunLon2 - targetAngle) % 360 + 540) % 360 - 180;
          };
          return (0, astro_utils_1.search)(karanaFunc, current);
        })();
        if (!nextKaranaEnd || nextKaranaEnd > endDate) {
          transitions.push({ name: lastKarana, startTime: segmentStart(transitions, current), endTime: endDate });
          break;
        } else {
          transitions.push({ name: lastKarana, startTime: segmentStart(transitions, current), endTime: nextKaranaEnd });
          current = new Date(nextKaranaEnd.getTime() + astro_utils_1.MS_PER_MINUTE);
          lastKarana = (0, calendar_1.getKarana)((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon, (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon);
        }
      }
      if (needsFinalSegment(transitions, endDate)) {
        transitions.push({ name: lastKarana, startTime: segmentStart(transitions, current), endTime: endDate });
      }
      return transitions;
    }
    function findTithiTransitions(startDate, endDate) {
      const transitions = [];
      let current = new Date(startDate);
      let lastTithi = (0, calendar_1.getTithi)((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon, (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon);
      while (current < endDate) {
        const nextTithiEnd = (() => {
          const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon;
          const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon;
          let diff = moonLon - sunLon;
          if (diff < 0)
            diff += 360;
          const tithiIndex = Math.floor(diff / 12);
          const nextTithiAngle = (tithiIndex + 1) * 12;
          const targetAngle = nextTithiAngle % 360;
          const tithiFunc = (d) => {
            const sunLon2 = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
            const moonLon2 = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
            let diff2 = moonLon2 - sunLon2;
            if (diff2 < 0)
              diff2 += 360;
            if (targetAngle === 0) {
              if (diff2 > 180) {
                return diff2 - 360;
              }
              return diff2;
            }
            if (diff2 < targetAngle - 180)
              diff2 += 360;
            return diff2 - targetAngle;
          };
          return (0, astro_utils_1.search)(tithiFunc, current);
        })();
        if (!nextTithiEnd || nextTithiEnd > endDate) {
          transitions.push({ index: lastTithi, name: constants_1.tithiNames[lastTithi] || String(lastTithi), startTime: segmentStart(transitions, current), endTime: endDate });
          break;
        } else {
          transitions.push({ index: lastTithi, name: constants_1.tithiNames[lastTithi] || String(lastTithi), startTime: segmentStart(transitions, current), endTime: nextTithiEnd });
          current = new Date(nextTithiEnd.getTime() + astro_utils_1.MS_PER_MINUTE);
          lastTithi = (0, calendar_1.getTithi)((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon, (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon);
        }
      }
      if (needsFinalSegment(transitions, endDate)) {
        transitions.push({ index: lastTithi, name: constants_1.tithiNames[lastTithi] || String(lastTithi), startTime: segmentStart(transitions, current), endTime: endDate });
      }
      return transitions;
    }
    function findNakshatraTransitions(startDate, endDate, ayanamsa) {
      const transitions = [];
      let current = new Date(startDate);
      const getSiderealMoon = (d) => {
        const m = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        return (m - ayanamsa + 360) % 360;
      };
      let lastNakshatra = (0, calendar_1.getNakshatra)(getSiderealMoon(current));
      while (current < endDate) {
        const nextNakshatraEnd = (() => {
          const moonLonSid = getSiderealMoon(current);
          const nakshatraIndex = Math.floor(moonLonSid / (13 + 1 / 3));
          const nextNakshatraLongitude = (nakshatraIndex + 1) * (13 + 1 / 3);
          const targetLon = nextNakshatraLongitude % 360;
          const nakshatraFunc = (d) => {
            let m = getSiderealMoon(d);
            let diff = m - targetLon;
            if (diff > 180)
              diff -= 360;
            if (diff < -180)
              diff += 360;
            return diff;
          };
          return (0, astro_utils_1.search)(nakshatraFunc, current);
        })();
        if (!nextNakshatraEnd || nextNakshatraEnd > endDate) {
          transitions.push({ index: lastNakshatra, name: constants_1.nakshatraNames[lastNakshatra] || String(lastNakshatra), startTime: segmentStart(transitions, current), endTime: endDate });
          break;
        } else {
          transitions.push({ index: lastNakshatra, name: constants_1.nakshatraNames[lastNakshatra] || String(lastNakshatra), startTime: segmentStart(transitions, current), endTime: nextNakshatraEnd });
          current = new Date(nextNakshatraEnd.getTime() + astro_utils_1.MS_PER_MINUTE);
          lastNakshatra = (0, calendar_1.getNakshatra)(getSiderealMoon(current));
        }
      }
      if (needsFinalSegment(transitions, endDate)) {
        transitions.push({ index: lastNakshatra, name: constants_1.nakshatraNames[lastNakshatra] || String(lastNakshatra), startTime: segmentStart(transitions, current), endTime: endDate });
      }
      return transitions;
    }
    function findYogaTransitions(startDate, endDate, ayanamsa) {
      const transitions = [];
      let current = new Date(startDate);
      const getSiderealSum = (d) => {
        const sun = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
        const moon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        return ((sun - ayanamsa + 360) % 360 + (moon - ayanamsa + 360) % 360) % 360;
      };
      let lastYoga = (0, calendar_1.getYoga)(((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon - ayanamsa + 360) % 360, ((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon - ayanamsa + 360) % 360);
      while (current < endDate) {
        const nextYogaEnd = (() => {
          const totalLongitude = getSiderealSum(current);
          const yogaWidth = 360 / 27;
          const yogaIndex = Math.floor(totalLongitude / yogaWidth);
          const nextYogaBoundary = (yogaIndex + 1) * yogaWidth;
          const yogaFunc = (d) => {
            let totalLon = getSiderealSum(d);
            if (totalLon < 90 && nextYogaBoundary > 270) {
              totalLon += 360;
            }
            return totalLon - nextYogaBoundary;
          };
          return (0, astro_utils_1.search)(yogaFunc, current);
        })();
        if (!nextYogaEnd || nextYogaEnd > endDate) {
          transitions.push({ index: lastYoga, name: constants_1.yogaNames[lastYoga] || String(lastYoga), startTime: segmentStart(transitions, current), endTime: endDate });
          break;
        } else {
          transitions.push({ index: lastYoga, name: constants_1.yogaNames[lastYoga] || String(lastYoga), startTime: segmentStart(transitions, current), endTime: nextYogaEnd });
          current = new Date(nextYogaEnd.getTime() + astro_utils_1.MS_PER_MINUTE);
          const s = ((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, current, true)).elon - ayanamsa + 360) % 360;
          const m = ((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, current, true)).elon - ayanamsa + 360) % 360;
          lastYoga = (0, calendar_1.getYoga)(s, m);
        }
      }
      if (needsFinalSegment(transitions, endDate)) {
        transitions.push({ index: lastYoga, name: constants_1.yogaNames[lastYoga] || String(lastYoga), startTime: segmentStart(transitions, current), endTime: endDate });
      }
      return transitions;
    }
    function findRashiTransitions(startDate, endDate, ayanamsa) {
      const transitions = [];
      let current = new Date(startDate);
      const getSiderealMoon = (d) => {
        const m = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        return (m - ayanamsa + 360) % 360;
      };
      let lastRashi = Math.floor(getSiderealMoon(current) / 30);
      while (current < endDate) {
        const nextRashiEnd = (() => {
          const moonLonSid = getSiderealMoon(current);
          const rashiIndex = Math.floor(moonLonSid / 30);
          const nextRashiLongitude = (rashiIndex + 1) * 30;
          const targetLon = nextRashiLongitude % 360;
          const rashiFunc = (d) => {
            let m = getSiderealMoon(d);
            let diff = m - targetLon;
            if (diff > 180)
              diff -= 360;
            if (diff < -180)
              diff += 360;
            return diff;
          };
          return (0, astro_utils_1.search)(rashiFunc, current);
        })();
        if (!nextRashiEnd || nextRashiEnd > endDate) {
          transitions.push({
            rashi: lastRashi,
            name: constants_1.rashiNames[lastRashi],
            startTime: segmentStart(transitions, current),
            endTime: endDate
          });
          break;
        } else {
          transitions.push({
            rashi: lastRashi,
            name: constants_1.rashiNames[lastRashi],
            startTime: segmentStart(transitions, current),
            endTime: nextRashiEnd
          });
          current = new Date(nextRashiEnd.getTime() + astro_utils_1.MS_PER_MINUTE);
          lastRashi = Math.floor(getSiderealMoon(current) / 30);
        }
      }
      if (needsFinalSegment(transitions, endDate)) {
        transitions.push({ rashi: lastRashi, name: constants_1.rashiNames[lastRashi], startTime: segmentStart(transitions, current), endTime: endDate });
      }
      return transitions;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/ephemeris/nodes.js
var require_nodes = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/ephemeris/nodes.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getMeanNodeLongitude = getMeanNodeLongitude;
    exports.getTrueNodeLongitude = getTrueNodeLongitude;
    exports.getNodeLongitude = getNodeLongitude;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    var ayanamsa_1 = require_ayanamsa();
    var norm360 = (x) => (x % 360 + 360) % 360;
    function getMeanNodeLongitude(date) {
      const T = (0, astro_utils_1.getJulianCenturies)(date);
      return norm360(125.04452 - 1934.136261 * T + 20708e-7 * T * T + T * T * T / 45e4);
    }
    function getTrueNodeLongitude(date) {
      const time = (0, astronomy_engine_1.MakeTime)(date);
      const s = (0, astronomy_engine_1.GeoMoonState)(time);
      const rot = (0, astronomy_engine_1.Rotation_EQJ_ECT)(time);
      const r = (0, astronomy_engine_1.RotateVector)(rot, new astronomy_engine_1.Vector(s.x, s.y, s.z, time));
      const v = (0, astronomy_engine_1.RotateVector)(rot, new astronomy_engine_1.Vector(s.vx, s.vy, s.vz, time));
      const hx = r.y * v.z - r.z * v.y;
      const hy = r.z * v.x - r.x * v.z;
      return norm360(Math.atan2(hx, -hy) * 180 / Math.PI);
    }
    function getNodeLongitude(date, node = "mean") {
      return node === "true" ? getTrueNodeLongitude(date) : norm360(getMeanNodeLongitude(date) + (0, ayanamsa_1.getNutationInLongitude)(date));
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/planetary.js
var require_planetary = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/planetary.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPlanetaryPosition = getPlanetaryPosition;
    exports.getRahuPosition = getRahuPosition;
    exports.getKetuPosition = getKetuPosition;
    exports.getUdayaLagna = getUdayaLagna;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    var constants_1 = require_constants();
    var calendar_1 = require_calendar();
    var nodes_1 = require_nodes();
    function getPlanetaryPosition(body, date, ayanamsa) {
      const vector = (0, astronomy_engine_1.GeoVector)(body, date, true);
      const ecliptic = (0, astronomy_engine_1.Ecliptic)(vector);
      const tropicalLon = ecliptic.elon;
      const longitude = (tropicalLon - ayanamsa + 360) % 360;
      const rashi = Math.floor(longitude / 30);
      const degree = longitude % 30;
      const tMinus = new Date(date.getTime() - astro_utils_1.SPEED_CALC_HALF_WINDOW_MS);
      const tPlus = new Date(date.getTime() + astro_utils_1.SPEED_CALC_HALF_WINDOW_MS);
      const vMinus = (0, astronomy_engine_1.GeoVector)(body, tMinus, true);
      const eMinus = (0, astronomy_engine_1.Ecliptic)(vMinus).elon;
      const vPlus = (0, astronomy_engine_1.GeoVector)(body, tPlus, true);
      const ePlus = (0, astronomy_engine_1.Ecliptic)(vPlus).elon;
      let diff = ePlus - eMinus;
      if (diff > 180)
        diff -= 360;
      if (diff < -180)
        diff += 360;
      const speed = diff * 24;
      const dignity = (0, astro_utils_1.getPlanetaryDignity)(body, rashi, degree);
      return {
        longitude,
        rashi,
        rashiName: constants_1.rashiNames[rashi],
        degree,
        nakshatra: constants_1.nakshatraNames[(0, calendar_1.getNakshatra)(longitude)],
        nakshatraLord: constants_1.vimshottariLords[(0, calendar_1.getNakshatra)(longitude) % 9],
        pada: (0, calendar_1.getNakshatraPada)(longitude),
        isRetrograde: speed < 0,
        speed,
        dignity
      };
    }
    function getRahuPosition(date, ayanamsa, node = "mean") {
      const longitude = (((0, nodes_1.getNodeLongitude)(date, node) - ayanamsa) % 360 + 360) % 360;
      const rashi = Math.floor(longitude / 30);
      const degree = longitude % 30;
      let speed = -0.05295;
      if (node === "true") {
        let diff = (0, nodes_1.getNodeLongitude)(new Date(date.getTime() + astro_utils_1.SPEED_CALC_HALF_WINDOW_MS), "true") - (0, nodes_1.getNodeLongitude)(new Date(date.getTime() - astro_utils_1.SPEED_CALC_HALF_WINDOW_MS), "true");
        if (diff > 180)
          diff -= 360;
        if (diff < -180)
          diff += 360;
        speed = diff * (864e5 / (2 * astro_utils_1.SPEED_CALC_HALF_WINDOW_MS));
      }
      const dignity = (0, astro_utils_1.getPlanetaryDignity)("Rahu", rashi);
      return {
        longitude,
        rashi,
        rashiName: constants_1.rashiNames[rashi],
        degree,
        nakshatra: constants_1.nakshatraNames[(0, calendar_1.getNakshatra)(longitude)],
        nakshatraLord: constants_1.vimshottariLords[(0, calendar_1.getNakshatra)(longitude) % 9],
        pada: (0, calendar_1.getNakshatraPada)(longitude),
        isRetrograde: true,
        speed,
        dignity
      };
    }
    function getKetuPosition(rahuPos) {
      const ketuLon = (rahuPos.longitude + 180) % 360;
      const rashi = Math.floor(ketuLon / 30);
      const degree = ketuLon % 30;
      const dignity = (0, astro_utils_1.getPlanetaryDignity)("Ketu", rashi);
      return {
        longitude: ketuLon,
        rashi,
        rashiName: constants_1.rashiNames[rashi],
        degree,
        nakshatra: constants_1.nakshatraNames[(0, calendar_1.getNakshatra)(ketuLon)],
        nakshatraLord: constants_1.vimshottariLords[(0, calendar_1.getNakshatra)(ketuLon) % 9],
        pada: (0, calendar_1.getNakshatraPada)(ketuLon),
        isRetrograde: true,
        speed: rahuPos.speed,
        dignity
      };
    }
    function getUdayaLagna(date, observer, ayanamsa) {
      const gmst = (0, astronomy_engine_1.SiderealTime)(date);
      const lmstHours = gmst + observer.longitude / 15;
      const lmstNorm = (lmstHours % 24 + 24) % 24;
      const ramc = lmstNorm * 15;
      const time = (0, astronomy_engine_1.MakeTime)(date);
      const oblInfo = (0, astronomy_engine_1.e_tilt)(time);
      const eps = oblInfo.tobl;
      const lat = observer.latitude;
      const rad = (deg2) => deg2 * Math.PI / 180;
      const deg = (rad2) => rad2 * 180 / Math.PI;
      const sin = Math.sin;
      const cos = Math.cos;
      const tan = Math.tan;
      const theta = rad(ramc);
      const epsilon = rad(eps);
      const phi = rad(lat);
      const numerator = cos(theta);
      const denominator = -(sin(epsilon) * tan(phi) + cos(epsilon) * sin(theta));
      let tropicalAscendant = deg(Math.atan2(numerator, denominator));
      if (tropicalAscendant < 0)
        tropicalAscendant += 360;
      if (Math.abs(lat) >= 90 - eps) {
        const mc = deg(Math.atan2(sin(theta), cos(theta) * cos(epsilon)));
        if (((tropicalAscendant - mc) % 360 + 360) % 360 > 180) {
          tropicalAscendant = (tropicalAscendant + 180) % 360;
        }
      }
      const siderealAscendant = (tropicalAscendant - ayanamsa + 360) % 360;
      return siderealAscendant;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/ayanamsa.js
var require_ayanamsa2 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/ayanamsa.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AYANAMSA_SYSTEMS = exports.getAyanamsaBySystem = exports.getAyanamsa = void 0;
    var ayanamsa_1 = require_ayanamsa();
    Object.defineProperty(exports, "getAyanamsa", { enumerable: true, get: function() {
      return ayanamsa_1.getAyanamsa;
    } });
    Object.defineProperty(exports, "getAyanamsaBySystem", { enumerable: true, get: function() {
      return ayanamsa_1.getAyanamsaBySystem;
    } });
    Object.defineProperty(exports, "AYANAMSA_SYSTEMS", { enumerable: true, get: function() {
      return ayanamsa_1.AYANAMSA_SYSTEMS;
    } });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/sankranti.js
var require_sankranti2 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/sankranti.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.findNextSankranti = findNextSankranti;
    exports.findSankrantisInRange = findSankrantisInRange;
    exports.getSankrantiForDate = getSankrantiForDate;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    var constants_1 = require_constants();
    var ayanamsa_1 = require_ayanamsa2();
    function findNextSankranti(date, ayanamsa = "Lahiri") {
      const getAyanamsaVal = (d) => {
        if (typeof ayanamsa === "number") {
          return ayanamsa;
        }
        return (0, ayanamsa_1.getAyanamsaBySystem)(d, ayanamsa);
      };
      const initialAyanamsa = getAyanamsaVal(date);
      const sunVector = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, date, true);
      const sunTrop = (0, astronomy_engine_1.Ecliptic)(sunVector).elon;
      const sunSidereal = (sunTrop - initialAyanamsa + 360) % 360;
      const currentRashi = Math.floor(sunSidereal / 30);
      const nextRashi = (currentRashi + 1) % 12;
      const targetLongitude = nextRashi * 30;
      const sankrantiFunc = (d) => {
        const sv = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true);
        const st = (0, astronomy_engine_1.Ecliptic)(sv).elon;
        const currentAyanamsa = getAyanamsaVal(d);
        let sidereal = (st - currentAyanamsa + 360) % 360;
        let diff = sidereal - targetLongitude;
        if (diff > 180)
          diff -= 360;
        if (diff < -180)
          diff += 360;
        return diff;
      };
      let lo = date.getTime();
      let hi = lo + astro_utils_1.SANKRANTI_SEARCH_WINDOW_MS;
      let fLo = sankrantiFunc(new Date(lo));
      let fHi = sankrantiFunc(new Date(hi));
      const punyaDurationMs = nextRashi === 9 ? 16 * astro_utils_1.MS_PER_HOUR : 6.4 * astro_utils_1.MS_PER_HOUR;
      if (fLo === 0) {
        const exactTime2 = new Date(lo);
        return {
          rashi: nextRashi,
          rashiName: constants_1.rashiNames[nextRashi],
          name: constants_1.sankrantiNames[nextRashi],
          exactTime: exactTime2,
          punyaKalam: {
            start: new Date(exactTime2.getTime() - punyaDurationMs),
            end: new Date(exactTime2.getTime() + punyaDurationMs)
          }
        };
      }
      if (fLo < 0 && fHi < 0 || fLo > 0 && fHi > 0) {
        return null;
      }
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2;
        const fMid = sankrantiFunc(new Date(mid));
        if (Math.abs(fMid) < 1e-5) {
          lo = hi = mid;
          break;
        }
        if (fLo * fMid < 0) {
          hi = mid;
          fHi = fMid;
        } else {
          lo = mid;
          fLo = fMid;
        }
      }
      const exactTime = new Date((lo + hi) / 2);
      const punyaKalam = {
        start: new Date(exactTime.getTime() - punyaDurationMs),
        end: new Date(exactTime.getTime() + punyaDurationMs)
      };
      return {
        rashi: nextRashi,
        rashiName: constants_1.rashiNames[nextRashi],
        name: constants_1.sankrantiNames[nextRashi],
        exactTime,
        punyaKalam
      };
    }
    function findSankrantisInRange(startDate, endDate, ayanamsa = "Lahiri") {
      const sankrantis = [];
      let current = new Date(startDate);
      while (current < endDate) {
        const next = findNextSankranti(current, ayanamsa);
        if (!next || next.exactTime > endDate)
          break;
        sankrantis.push(next);
        current = new Date(next.exactTime.getTime() + astro_utils_1.SANKRANTI_ADVANCE_MS);
      }
      return sankrantis;
    }
    function getSankrantiForDate(date, ayanamsa = "Lahiri", zone) {
      const { start: localDayStart, end: localDayEndMinusOne } = (0, astro_utils_1.getStartOfLocalDay)(date, typeof zone === "string" ? { timeZone: zone } : { timezoneOffset: zone });
      const localDayEnd = new Date(localDayEndMinusOne.getTime() + 1);
      const searchStart = new Date(localDayStart.getTime() - astro_utils_1.SANKRANTI_LOOKBACK_MS);
      let current = new Date(searchStart);
      while (current < localDayEnd) {
        const next = findNextSankranti(current, ayanamsa);
        if (!next)
          return null;
        if (next.exactTime >= localDayStart && next.exactTime < localDayEnd) {
          return next;
        }
        if (next.exactTime >= localDayEnd) {
          return null;
        }
        current = new Date(next.exactTime.getTime() + astro_utils_1.SANKRANTI_ADVANCE_MS);
      }
      return null;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/masa.js
var require_masa2 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/masa.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getMasa = getMasa;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    var constants_1 = require_constants();
    var ayanamsa_1 = require_ayanamsa2();
    function getMasa(sunLon, moonLon, date, calendarType = "purnimanta", ayanamsaSystem = "Lahiri") {
      let diff = moonLon - sunLon;
      while (diff < 0)
        diff += 360;
      const angleFunc = (t) => {
        const d = t.date;
        const s = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
        const m = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        let df = m - s;
        while (df < 0)
          df += 360;
        while (df >= 360)
          df -= 360;
        if (df > 180)
          df -= 360;
        return df;
      };
      const daysBack = diff / 12.19;
      let newMoonDate;
      const startTime = new Date(date.getTime() - (daysBack + 1) * astro_utils_1.MS_PER_DAY);
      const backwardEvent = (0, astronomy_engine_1.Search)(angleFunc, (0, astronomy_engine_1.MakeTime)(startTime), (0, astronomy_engine_1.MakeTime)(startTime).AddDays(5));
      newMoonDate = backwardEvent ? backwardEvent.date : date;
      const anchorDate = newMoonDate;
      const ayanamsa = (0, ayanamsa_1.getAyanamsaBySystem)(anchorDate, ayanamsaSystem);
      const sunVectorStart = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, anchorDate, true);
      const sunTropStart = (0, astronomy_engine_1.Ecliptic)(sunVectorStart).elon;
      const sunSiderealStart = (sunTropStart - ayanamsa + 360) % 360;
      const sunRashiStart = Math.floor(sunSiderealStart / 30);
      const nextNewMoonEst = new Date(anchorDate.getTime() + 28 * astro_utils_1.MS_PER_DAY);
      const nextNewMoonEvent = (0, astronomy_engine_1.Search)(angleFunc, (0, astronomy_engine_1.MakeTime)(nextNewMoonEst), (0, astronomy_engine_1.MakeTime)(nextNewMoonEst).AddDays(4));
      const nextNewMoonDate = nextNewMoonEvent ? nextNewMoonEvent.date : nextNewMoonEst;
      const ayanamsaEnd = (0, ayanamsa_1.getAyanamsaBySystem)(nextNewMoonDate, ayanamsaSystem);
      const sunVectorEnd = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, nextNewMoonDate, true);
      const sunTropEnd = (0, astronomy_engine_1.Ecliptic)(sunVectorEnd).elon;
      const sunSiderealEnd = (sunTropEnd - ayanamsaEnd + 360) % 360;
      const sunRashiEnd = Math.floor(sunSiderealEnd / 30);
      const isAdhika = sunRashiStart === sunRashiEnd;
      let masaIndex = (sunRashiStart + 1) % 12;
      if (calendarType === "purnimanta") {
        let angleDiff = moonLon - sunLon;
        while (angleDiff < 0)
          angleDiff += 360;
        if (angleDiff >= 180 && !isAdhika) {
          masaIndex = (masaIndex + 1) % 12;
        }
      }
      return {
        index: masaIndex,
        name: constants_1.masaNames[masaIndex],
        isAdhika
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/planet-states.js
var require_planet_states = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/planet-states.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ClassicalDignity = exports.NATURAL_RELATIONS = exports.CLASSICAL_PLANETS = void 0;
    exports.normalizeLongitude = normalizeLongitude;
    exports.planetLongitudes = planetLongitudes;
    exports.checkRashi = checkRashi;
    exports.getSignLord = getSignLord;
    exports.wholeSignHouse = wholeSignHouse;
    exports.isCombust = isCombust;
    exports.getClassicalDignity = getClassicalDignity;
    exports.getChartDignity = getChartDignity;
    exports.getSignLordRelation = getSignLordRelation;
    exports.getCompoundRelation = getCompoundRelation;
    exports.getNaturalBenefics = getNaturalBenefics;
    exports.getAspectedHouses = getAspectedHouses;
    exports.CLASSICAL_PLANETS = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];
    exports.NATURAL_RELATIONS = [
      [0, 1, 1, 0, 1, -1, -1, -1, -1],
      // Sun
      [1, 0, 0, 1, 0, 0, 0, -1, -1],
      // Moon
      [1, 1, 0, -1, 1, 0, 0, -1, -1],
      // Mars
      [1, -1, 0, 0, 0, 1, 0, -1, -1],
      // Mercury
      [1, 1, 1, -1, 0, -1, 0, -1, 0],
      // Jupiter
      [-1, -1, 0, 1, 0, 0, 1, 1, 1],
      // Venus
      [-1, -1, -1, 1, 0, 1, 0, 1, 1],
      // Saturn
      [-1, -1, -1, 0, 0, 1, 1, 0, 1],
      // Rahu
      [-1, -1, -1, 0, 1, 1, 1, 1, 0]
      // Ketu
    ];
    var ClassicalDignity;
    (function(ClassicalDignity2) {
      ClassicalDignity2[ClassicalDignity2["Unknown"] = 0] = "Unknown";
      ClassicalDignity2[ClassicalDignity2["Exalted"] = 1] = "Exalted";
      ClassicalDignity2[ClassicalDignity2["Moolatrikona"] = 2] = "Moolatrikona";
      ClassicalDignity2[ClassicalDignity2["OwnSign"] = 3] = "OwnSign";
      ClassicalDignity2[ClassicalDignity2["GreatFriend"] = 4] = "GreatFriend";
      ClassicalDignity2[ClassicalDignity2["Friend"] = 5] = "Friend";
      ClassicalDignity2[ClassicalDignity2["Neutral"] = 6] = "Neutral";
      ClassicalDignity2[ClassicalDignity2["Enemy"] = 7] = "Enemy";
      ClassicalDignity2[ClassicalDignity2["GreatEnemy"] = 8] = "GreatEnemy";
      ClassicalDignity2[ClassicalDignity2["Debilitated"] = 9] = "Debilitated";
    })(ClassicalDignity || (exports.ClassicalDignity = ClassicalDignity = {}));
    function normalizeLongitude(lon) {
      const r = lon % 360;
      const wrapped = r < 0 ? r + 360 : r;
      return wrapped === 0 || wrapped === 360 ? 0 : wrapped;
    }
    function planetLongitudes(chart, names = exports.CLASSICAL_PLANETS) {
      return names.map((name) => {
        const lon = chart?.planets?.[name]?.longitude;
        if (!Number.isFinite(lon))
          throw new RangeError(`Expected finite longitude for ${name}`);
        return normalizeLongitude(lon);
      });
    }
    function checkRashi(value, name) {
      if (!Number.isInteger(value) || value < 0 || value > 11)
        throw new RangeError(`${name} rashi must be an integer from 0 to 11`);
    }
    function getSignLord(rashi) {
      const LORDS = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
      return LORDS[(rashi % 12 + 12) % 12];
    }
    function wholeSignHouse(ascLon, planetRashi) {
      if (!Number.isFinite(ascLon))
        throw new RangeError("Expected finite ascendant longitude");
      checkRashi(planetRashi, "Planet");
      const ascRashi = Math.floor(normalizeLongitude(ascLon) / 30);
      let diff = planetRashi - ascRashi;
      if (diff < 0)
        diff += 12;
      return diff + 1;
    }
    function isCombust(planet, pLon, sunLon, isRetro) {
      if (planet === 0 || planet === 7 || planet === 8)
        return false;
      let diff = Math.abs(pLon - sunLon) % 360;
      if (diff > 180)
        diff = 360 - diff;
      switch (planet) {
        case 1:
          return diff <= 12;
        case 2:
          return diff <= 17;
        case 3:
          return diff <= (isRetro ? 12 : 14);
        case 4:
          return diff <= 11;
        case 5:
          return diff <= (isRetro ? 8 : 10);
        case 6:
          return diff <= 15;
      }
      return false;
    }
    var EXALTATION_SIGN = [0, 1, 9, 5, 3, 11, 6];
    function getClassicalDignity(planet, lon) {
      if (planet === 7 || planet === 8)
        return ClassicalDignity.Unknown;
      const wrapped = normalizeLongitude(lon);
      const rashi = Math.floor(wrapped / 30);
      const deg = wrapped % 30;
      const exaltedPart = planet === 1 ? deg <= 3 : planet === 3 ? deg <= 15 : true;
      if (rashi === EXALTATION_SIGN[planet] && exaltedPart)
        return ClassicalDignity.Exalted;
      if (rashi === (EXALTATION_SIGN[planet] + 6) % 12)
        return ClassicalDignity.Debilitated;
      if (planet === 0 && rashi === 4 && deg <= 20)
        return ClassicalDignity.Moolatrikona;
      if (planet === 1 && rashi === 1 && deg > 3 && deg <= 30)
        return ClassicalDignity.Moolatrikona;
      if (planet === 2 && rashi === 0 && deg <= 12)
        return ClassicalDignity.Moolatrikona;
      if (planet === 3 && rashi === 5 && deg > 15 && deg <= 20)
        return ClassicalDignity.Moolatrikona;
      if (planet === 4 && rashi === 8 && deg <= 10)
        return ClassicalDignity.Moolatrikona;
      if (planet === 5 && rashi === 6 && deg <= 15)
        return ClassicalDignity.Moolatrikona;
      if (planet === 6 && rashi === 10 && deg <= 20)
        return ClassicalDignity.Moolatrikona;
      if (getSignLord(rashi) === planet)
        return ClassicalDignity.OwnSign;
      return ClassicalDignity.Unknown;
    }
    function getChartDignity(planet, lon, rashis) {
      const dignity = getClassicalDignity(planet, lon);
      if (dignity !== ClassicalDignity.Unknown || planet > 6)
        return dignity;
      return getSignLordRelation(planet, lon, rashis);
    }
    function getSignLordRelation(planet, lon, rashis) {
      const rashi = Math.floor(normalizeLongitude(lon) / 30);
      const lord = getSignLord(rashi);
      return getCompoundRelation(planet, rashi, lord, rashis[lord]);
    }
    function getCompoundRelation(planet, planetRashi, lord, lordRashi) {
      const house = wholeSignHouse(planetRashi * 30, lordRashi);
      const temporary = house >= 2 && house <= 4 || house >= 10 ? 1 : -1;
      return [
        ClassicalDignity.GreatEnemy,
        ClassicalDignity.Enemy,
        ClassicalDignity.Neutral,
        ClassicalDignity.Friend,
        ClassicalDignity.GreatFriend
      ][exports.NATURAL_RELATIONS[planet][lord] + temporary + 2];
    }
    function getNaturalBenefics(lons) {
      const waxing = normalizeLongitude(lons[1] - lons[0]) < 180;
      const signs = lons.map((lon) => Math.floor(normalizeLongitude(lon) / 30));
      const malefics = [0, 2, 6, 7, 8, ...waxing ? [] : [1]];
      const mercuryAfflicted = malefics.some((m) => signs[m] === signs[3]);
      return [false, waxing, false, !mercuryAfflicted, true, true, false];
    }
    function getAspectedHouses(planet, planetHouse) {
      const out = new Array(12).fill(false);
      if (planet === 7 || planet === 8)
        return out;
      const mark = (n) => {
        out[(planetHouse + n - 2 + 12) % 12] = true;
      };
      mark(7);
      if (planet === 2) {
        mark(4);
        mark(8);
      } else if (planet === 4) {
        mark(5);
        mark(9);
      } else if (planet === 6) {
        mark(3);
        mark(10);
      }
      return out;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/dasha-common.js
var require_dasha_common = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/dasha-common.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.yearsToMs = exports.GRAHA_NAMES = void 0;
    exports.normalizeChart = normalizeChart;
    exports.validateDepth = validateDepth;
    exports.validateCount = validateCount;
    exports.splitWeighted = splitWeighted;
    exports.engineTimeline = engineTimeline;
    exports.engineActive = engineActive;
    exports.profileDefaults = profileDefaults;
    exports.withProfile = withProfile;
    exports.yearScale = yearScale;
    exports.scalePeriods = scalePeriods;
    exports.unscaleTarget = unscaleTarget;
    var astro_utils_1 = require_astro_utils();
    var planet_states_1 = require_planet_states();
    exports.GRAHA_NAMES = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];
    function normalizeChart(chart) {
      if (!chart || typeof chart !== "object")
        throw new TypeError("A chart (Kundli or DashaChart) is required");
      let asc;
      let lon;
      if ("ascendantRashi" in chart) {
        asc = chart.ascendantRashi;
        lon = exports.GRAHA_NAMES.map((n) => chart.planetLongitudes?.[n]);
      } else {
        asc = chart.ascendant?.rashi;
        lon = exports.GRAHA_NAMES.map((n) => chart.planets?.[n]?.longitude);
      }
      if (!Number.isInteger(asc) || asc < 0 || asc > 11)
        throw new RangeError(`Invalid ascendant rashi: ${asc}`);
      lon.forEach((l, i) => {
        if (typeof l !== "number" || !Number.isFinite(l))
          throw new TypeError(`Missing longitude for ${exports.GRAHA_NAMES[i]}`);
      });
      lon = lon.map(planet_states_1.normalizeLongitude);
      return { asc, lon, rashi: lon.map((l) => Math.floor(l / 30)) };
    }
    function validateDepth(depth) {
      const d = depth ?? 2;
      if (!Number.isInteger(d) || d < 1 || d > 5) {
        throw new RangeError(`Dasha depth must be an integer 1\u20135, got ${depth}`);
      }
      return d;
    }
    function validateCount(count, dflt) {
      const c = count ?? dflt;
      if (!Number.isInteger(c) || c < 1 || c > 1e3) {
        throw new RangeError(`Mahadasha count must be a positive integer, got ${count}`);
      }
      return c;
    }
    function splitWeighted(start, end, weights) {
      const total = weights.reduce((a, b) => a + b, 0);
      const out = [];
      let cum = 0;
      let s = start;
      for (let j = 0; j < weights.length; j++) {
        cum += weights[j];
        const e = j === weights.length - 1 ? end : Math.floor(start + (end - start) * cum / total);
        out.push([s, e]);
        s = e;
      }
      return out;
    }
    var yearsToMs = (y) => y * astro_utils_1.MS_PER_YEAR;
    exports.yearsToMs = yearsToMs;
    function toPeriod(engine, node) {
      return {
        ...engine.describe(node),
        level: node.level,
        startTime: new Date(Math.max(node.fullStart, engine.birthMs)),
        endTime: new Date(node.fullEnd)
      };
    }
    function buildTree(engine, node, depth) {
      const p = toPeriod(engine, node);
      if (node.level < depth) {
        p.children = engine.children(node).filter((c) => c.fullEnd > engine.birthMs && c.fullEnd > c.fullStart).map((c) => buildTree(engine, c, depth));
      }
      return p;
    }
    function engineTimeline(engine, count, depth) {
      const out = [];
      for (let i = 0; i < count; i++) {
        const md = engine.mahadasha(i);
        if (md.fullEnd <= md.fullStart || md.fullEnd <= engine.birthMs)
          continue;
        out.push(buildTree(engine, md, depth));
      }
      return out;
    }
    function engineActive(engine, t, depth) {
      if (!Number.isFinite(t) || t < engine.birthMs) {
        throw new RangeError("targetDate must be a valid date on or after birthDate");
      }
      let found;
      for (let i = 0; i < 1e5; i++) {
        const md = engine.mahadasha(i);
        if (md.fullStart <= t && t < md.fullEnd) {
          found = md;
          break;
        }
      }
      if (!found)
        throw new RangeError("targetDate is too far after birthDate");
      let node = found;
      const chain = [toPeriod(engine, node)];
      for (let level = 2; level <= depth; level++) {
        const kids = engine.children(node).filter((c) => c.fullEnd > c.fullStart);
        node = kids.find((c) => c.fullStart <= t && t < c.fullEnd) ?? kids[kids.length - 1];
        chain.push(toPeriod(engine, node));
      }
      return chain;
    }
    function profileDefaults(profile) {
      if (profile === void 0 || profile === "modern")
        return {};
      if (profile !== "bphs")
        throw new RangeError(`Unknown dasha profile: ${profile}`);
      return { yearDays: 360, abhijit: true, method: "bphs", wrap: "pada" };
    }
    function withProfile(o) {
      const p = profileDefaults(o?.profile);
      return {
        ...o,
        yearDays: o?.yearDays ?? p.yearDays,
        abhijit: o?.abhijit ?? p.abhijit,
        // A K.N. Rao tie-break asked for explicitly keeps the K.N. Rao method.
        method: o?.method ?? (o?.coLordTieBreak === void 0 ? p.method : void 0),
        wrap: o?.wrap ?? p.wrap
      };
    }
    function yearScale(yearDays) {
      if (yearDays === void 0 || yearDays === 365.25)
        return 1;
      if (!Number.isFinite(yearDays) || yearDays < 360 || yearDays > 366)
        throw new RangeError("yearDays must be between 360 and 366");
      return yearDays / 365.25;
    }
    function scalePeriods(periods, birthMs, k) {
      if (k === 1)
        return periods;
      const at = (d) => new Date(birthMs + Math.round((d.getTime() - birthMs) * k));
      return periods.map((p) => ({
        ...p,
        startTime: at(p.startTime),
        endTime: at(p.endTime),
        ...p.children && { children: scalePeriods(p.children, birthMs, k) }
      }));
    }
    function unscaleTarget(target, birthMs, k) {
      const elapsed = target.getTime() - birthMs;
      if (!Number.isFinite(elapsed) || elapsed < 0)
        throw new RangeError("targetDate must be a valid date on or after birthDate");
      if (k === 1)
        return target;
      const ms = Math.floor(elapsed / k);
      return new Date(birthMs + (Math.round((ms + 1) * k) <= elapsed ? ms + 1 : ms));
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/dasha-kalachakra.js
var require_dasha_kalachakra = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/dasha-kalachakra.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.kalachakraYears = void 0;
    exports.getKalachakraInfo = getKalachakraInfo;
    exports.getKalachakraTimeline = getKalachakraTimeline;
    exports.activeKalachakra = activeKalachakra;
    var constants_1 = require_constants();
    var planet_states_1 = require_planet_states();
    var dasha_common_1 = require_dasha_common();
    exports.kalachakraYears = [7, 16, 9, 21, 5, 9, 16, 7, 10, 4, 4, 10];
    var SIGN_LORDS = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
    var SAVYA_CYCLE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 7, 6, 5, 3, 4, 2, 1, 0, 11, 10, 9, 8];
    var APASAVYA_CYCLE = [8, 9, 10, 11, 0, 1, 2, 4, 3, 5, 6, 7, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
    var SAVYA_BHARANI_TYPE = /* @__PURE__ */ new Set([1, 7, 13, 19, 25]);
    var APASAVYA_ROHINI_TYPE = /* @__PURE__ */ new Set([3, 9, 15, 21]);
    var APASAVYA = /* @__PURE__ */ new Set([3, 4, 5, 9, 10, 11, 15, 16, 17, 21, 22, 23]);
    var signAt = (cycle, p) => cycle[(p % 24 + 24) % 24];
    function anchor(moonLon) {
      if (typeof moonLon !== "number" || !Number.isFinite(moonLon))
        throw new TypeError("moonLon must be a finite number");
      const lon = (0, planet_states_1.normalizeLongitude)(moonLon);
      let padaIdx = Math.floor(lon * 3 / 10);
      if (lon < padaIdx * 10 / 3)
        padaIdx--;
      const nak = Math.floor(padaIdx / 4);
      const pada = padaIdx % 4;
      const apasavya = APASAVYA.has(nak);
      const cycle = apasavya ? APASAVYA_CYCLE : SAVYA_CYCLE;
      const secondType = apasavya ? !APASAVYA_ROHINI_TYPE.has(nak) : SAVYA_BHARANI_TYPE.has(nak);
      const start = (secondType ? 12 : 0) + 9 * pada;
      const seq = Array.from({ length: 9 }, (_, k2) => signAt(cycle, start + k2));
      const paramayush = seq.reduce((a, s) => a + exports.kalachakraYears[s], 0);
      const edge = (years) => (padaIdx * paramayush + years) * 10 / (3 * paramayush);
      let k = 0, prior = 0;
      while (k < 8 && lon >= edge(prior + exports.kalachakraYears[seq[k]]))
        prior += exports.kalachakraYears[seq[k++]];
      const elapsed = lon === edge(prior) ? 0 : Math.max(0, Math.min(exports.kalachakraYears[seq[k]], (lon * 3 - padaIdx * 10) * paramayush / 10 - prior));
      const pos0 = start + k;
      const first = signAt(cycle, pos0);
      const ninth = signAt(cycle, pos0 + 8);
      return {
        cycle,
        pos0,
        start,
        elapsedYears: elapsed,
        info: {
          nakshatraIndex: nak,
          nakshatra: constants_1.nakshatraNames[nak],
          pada: pada + 1,
          group: apasavya ? "apasavya" : "savya",
          padaSequence: seq,
          paramayush,
          padaDeha: apasavya ? seq[8] : seq[0],
          padaJeeva: apasavya ? seq[0] : seq[8],
          deha: apasavya ? ninth : first,
          jeeva: apasavya ? first : ninth,
          birthRashi: first,
          balanceYears: exports.kalachakraYears[first] - elapsed
        }
      };
    }
    function getKalachakraInfo(moonLon) {
      return anchor(moonLon).info;
    }
    function makeEngine(moonLon, birthDate, wrap) {
      if (wrap !== void 0 && wrap !== "cycle" && wrap !== "pada")
        throw new RangeError(`Unknown Kalachakra wrap: ${wrap}`);
      const a = anchor(moonLon);
      const posOf = (i) => wrap === "pada" ? a.start + (a.pos0 - a.start + i) % 9 : a.pos0 + i;
      const birthMs = birthDate.getTime();
      if (!Number.isFinite(birthMs))
        throw new RangeError("Invalid birthDate");
      const yearsAt = (p) => exports.kalachakraYears[signAt(a.cycle, p)];
      const firstEnd = Math.max(birthMs + 1, Math.floor(birthMs + (0, dasha_common_1.yearsToMs)(yearsAt(a.pos0) - a.elapsedYears)));
      const starts = [firstEnd - (0, dasha_common_1.yearsToMs)(yearsAt(a.pos0))];
      return {
        birthMs,
        mahadasha(i) {
          while (starts.length <= i + 1) {
            const j = starts.length - 1;
            starts.push(j === 0 ? firstEnd : starts[j] + (0, dasha_common_1.yearsToMs)(yearsAt(posOf(j))));
          }
          return { level: 1, pos: posOf(i), fullStart: starts[i], fullEnd: starts[i + 1] };
        },
        children(node) {
          const ps = Array.from({ length: 9 }, (_, k) => node.pos + k);
          return (0, dasha_common_1.splitWeighted)(node.fullStart, node.fullEnd, ps.map(yearsAt)).map(([s, e], k) => ({
            level: node.level + 1,
            pos: ps[k],
            fullStart: s,
            fullEnd: e
          }));
        },
        describe(node) {
          const r = signAt(a.cycle, node.pos);
          return { planet: constants_1.rashiNames[r], lord: SIGN_LORDS[r], rashi: r };
        }
      };
    }
    function getKalachakraTimeline(moonLon, birthDate, options) {
      options = (0, dasha_common_1.withProfile)(options);
      const depth = (0, dasha_common_1.validateDepth)(options?.depth);
      return (0, dasha_common_1.scalePeriods)((0, dasha_common_1.engineTimeline)(makeEngine(moonLon, birthDate, options?.wrap), (0, dasha_common_1.validateCount)(options?.count, 9), depth), birthDate.getTime(), (0, dasha_common_1.yearScale)(options?.yearDays));
    }
    function activeKalachakra(moonLon, birthDate, targetDate, depth, wrap) {
      return (0, dasha_common_1.engineActive)(makeEngine(moonLon, birthDate, wrap), targetDate.getTime(), depth);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/dasha-jaimini.js
var require_dasha_jaimini = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/dasha-jaimini.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SIGN_DASHAS = void 0;
    exports.rasiAspects = rasiAspects;
    exports.getCharaDashaInfo = getCharaDashaInfo;
    exports.getStrongerSignLord = getStrongerSignLord;
    exports.getStrongerRashi = getStrongerRashi;
    exports.getNarayanaDashaInfo = getNarayanaDashaInfo;
    exports.isSignDasha = isSignDasha;
    exports.getSignDashaTimeline = getSignDashaTimeline;
    exports.activeSignDasha = activeSignDasha;
    exports.getCharaDashaTimeline = getCharaDashaTimeline;
    exports.getNarayanaDashaTimeline = getNarayanaDashaTimeline;
    exports.activeChara = activeChara;
    exports.activeNarayana = activeNarayana;
    var constants_1 = require_constants();
    var dasha_common_1 = require_dasha_common();
    var SUN = 0;
    var MOON = 1;
    var MARS = 2;
    var MERCURY = 3;
    var JUPITER = 4;
    var VENUS = 5;
    var SATURN = 6;
    var RAHU = 7;
    var KETU = 8;
    var SIGN_LORD = [MARS, VENUS, MERCURY, MOON, SUN, MERCURY, VENUS, MARS, JUPITER, SATURN, SATURN, JUPITER];
    var EXALT = [0, 1, 9, 5, 3, 11, 6, 2, 8];
    var isExalted = (p, sign) => EXALT[p] === sign;
    var isDebilitated = (p, sign) => (EXALT[p] + 6) % 12 === sign;
    var ODD_FOOTED = [true, true, true, false, false, false, true, true, true, false, false, false];
    var mod12 = (x) => (x % 12 + 12) % 12;
    var countSigns = (from, to, forward) => (forward ? mod12(to - from) : mod12(from - to)) + 1;
    function rasiAspects(from, to) {
      if (from === to)
        return false;
      switch (from % 3) {
        case 0:
          return to % 3 === 1 && to !== mod12(from + 1);
        case 1:
          return to % 3 === 0 && to !== mod12(from - 1);
        default:
          return to % 3 === 2;
      }
    }
    function signYears(c, sign, lord, adjust = true) {
      const r = c.rashi[lord];
      let y = countSigns(sign, r, ODD_FOOTED[sign]) - 1;
      if (y === 0)
        return 12;
      if (!adjust)
        return y;
      if (isExalted(lord, r))
        y += 1;
      else if (isDebilitated(lord, r))
        y -= 1;
      return y;
    }
    var planetsIn = (c, sign) => c.rashi.filter((r) => r === sign).length;
    function charaLord(c, sign, tieBreak = "degree") {
      const a = SIGN_LORD[sign];
      const years = (p) => signYears(c, sign, p, tieBreak === "bphs");
      if (sign !== 7 && sign !== 10)
        return { lord: a, years: years(a) };
      const b = sign === 7 ? KETU : RAHU;
      const inA = c.rashi[a] === sign, inB = c.rashi[b] === sign;
      if (inA && inB)
        return { lord: a, years: 12 };
      if (inA)
        return { lord: b, years: years(b) };
      if (inB)
        return { lord: a, years: years(a) };
      const ya = years(a), yb = years(b);
      if (tieBreak === "bphs") {
        const s = bphsStrongerSign(c, c.rashi[a], c.rashi[b]);
        if (s >= 0)
          return s === c.rashi[a] ? { lord: a, years: ya } : { lord: b, years: yb };
        return yb > ya ? { lord: b, years: yb } : { lord: a, years: ya };
      }
      const pa = planetsIn(c, c.rashi[a]), pb = planetsIn(c, c.rashi[b]);
      if (pa !== pb)
        return pa > pb ? { lord: a, years: ya } : { lord: b, years: yb };
      if (tieBreak === "degree") {
        const da = c.lon[a] % 30, db = c.lon[b] % 30;
        if (da !== db)
          return da > db ? { lord: a, years: ya } : { lord: b, years: yb };
      } else {
        const ma = c.rashi[a] % 3, mb = c.rashi[b] % 3;
        if (ma !== mb)
          return ma < mb ? { lord: a, years: ya } : { lord: b, years: yb };
      }
      return yb > ya ? { lord: b, years: yb } : { lord: a, years: ya };
    }
    function bphsStrongerSign(c, x, y) {
      const cmp = [
        (s) => c.rashi.some((r, p) => r === s && isExalted(p, s)) ? 1 : 0,
        (s) => planetsIn(c, s),
        (s) => s % 3
      ];
      for (const f of cmp) {
        const fx = f(x), fy = f(y);
        if (fx !== fy)
          return fx > fy ? x : y;
      }
      return -1;
    }
    function bphsCharaSubSigns(c, sign) {
      const s = bphsStrongerSign(c, sign, mod12(sign + 6));
      const start = s < 0 ? sign : s, dir = sign % 2 === 0 ? 1 : -1;
      return Array.from({ length: 12 }, (_, k) => {
        const offset = start % 3 === 0 ? k : start % 3 === 1 ? 5 * k : 4 * Math.floor(k / 4) + 3 * (k % 4);
        return mod12(start + dir * offset);
      });
    }
    function charaSubSigns(sign) {
      const dir = ODD_FOOTED[mod12(sign + 8)] ? 1 : -1;
      return Array.from({ length: 12 }, (_, k) => mod12(sign + dir * (k + 1)));
    }
    function getCharaDashaInfo(chart, options) {
      const { method, coLordTieBreak: tie } = (0, dasha_common_1.withProfile)(options);
      if (method !== void 0 && method !== "kn-rao" && method !== "bphs")
        throw new RangeError(`Unknown Chara dasha method: ${method}`);
      if (tie !== void 0 && tie !== "sign-nature" && tie !== "degree")
        throw new RangeError(`Unknown coLordTieBreak: ${tie}`);
      if (method === "bphs" && tie !== void 0)
        throw new RangeError("coLordTieBreak applies only to the 'kn-rao' method");
      const c = (0, dasha_common_1.normalizeChart)(chart);
      const forward = ODD_FOOTED[mod12(c.asc + 8)];
      const signs = Array.from({ length: 12 }, (_, k) => mod12(c.asc + (forward ? k : -k)));
      const ls = signs.map((s) => charaLord(c, s, method === "bphs" ? "bphs" : tie));
      return { signs, years: ls.map((l) => l.years), lords: ls.map((l) => dasha_common_1.GRAHA_NAMES[l.lord]), direction: forward ? "forward" : "backward" };
    }
    function jmdCountPlanet(c, p) {
      const s = c.rashi[p];
      return [JUPITER, MERCURY, SIGN_LORD[s]].filter((q) => q !== p && (c.rashi[q] === s || rasiAspects(c.rashi[q], s))).length;
    }
    var advancement = (c, p) => {
      const d = c.lon[p] - c.rashi[p] * 30;
      return p === RAHU || p === KETU ? 30 - d : d;
    };
    function narayanaLord(c, sign, purpose = "duration") {
      const a = SIGN_LORD[sign];
      if (sign !== 7 && sign !== 10)
        return a;
      const b = sign === 7 ? KETU : RAHU;
      const inA = c.rashi[a] === sign, inB = c.rashi[b] === sign;
      if (inA && !inB)
        return b;
      if (inB && !inA)
        return a;
      if (inA && inB)
        return a;
      const cmp = [
        (p) => planetsIn(c, c.rashi[p]),
        (p) => jmdCountPlanet(c, p),
        (p) => isExalted(p, c.rashi[p]) ? 1 : 0,
        (p) => c.rashi[p] % 3,
        // dual (2) > fixed (1) > movable (0)
        // dual (2) > fixed (1) > movable (0)
        (p) => purpose === "duration" ? signYears(c, sign, p) : 0,
        (p) => advancement(c, p)
      ];
      for (const f of cmp) {
        const fa = f(a), fb = f(b);
        if (fa !== fb)
          return fa > fb ? a : b;
      }
      return a;
    }
    function getStrongerSignLord(chart, sign) {
      return narayanaLord((0, dasha_common_1.normalizeChart)(chart), sign, "arudha");
    }
    function getStrongerRashi(chart, x, y) {
      return strongerRasi((0, dasha_common_1.normalizeChart)(chart), x, y);
    }
    function strongerRasi(c, x, y) {
      const lordOf = (s) => narayanaLord(c, s);
      const cmp = [
        (s) => planetsIn(c, s),
        (s) => {
          const influences = (p) => c.rashi[p] === s || rasiAspects(c.rashi[p], s);
          const lord = influences(SIGN_LORD[s]) || s === 7 && influences(KETU) || s === 10 && influences(RAHU);
          return Number(influences(JUPITER)) + Number(influences(MERCURY)) + Number(lord);
        },
        (s) => c.rashi.some((r, p) => r === s && isExalted(p, s)) ? 1 : 0,
        (s) => c.rashi[lordOf(s)] % 2 !== s % 2 ? 1 : 0,
        (s) => s % 3,
        (s) => advancement(c, lordOf(s))
      ];
      for (const f of cmp) {
        const fx = f(x), fy = f(y);
        if (fx !== fy)
          return fx > fy ? x : y;
      }
      return x;
    }
    function narayanaSequence(c, seed) {
      let forward = ODD_FOOTED[mod12(seed + 8)];
      let kind = seed % 3;
      if (c.rashi[SATURN] === seed) {
        forward = true;
        kind = 0;
      }
      if (c.rashi[KETU] === seed)
        forward = !forward;
      const d = forward ? 1 : -1;
      let offsets;
      if (kind === 0)
        offsets = Array.from({ length: 12 }, (_, k) => k);
      else if (kind === 1)
        offsets = Array.from({ length: 12 }, (_, k) => 5 * k);
      else
        offsets = [0, 9, 6, 3].flatMap((k) => [k, k + 4, k + 8]);
      return { signs: offsets.map((o) => mod12(seed + d * o)), forward };
    }
    function narayanaSubSigns(c, sign) {
      const seed = strongerRasi(c, sign, mod12(sign + 6));
      const start = c.rashi[narayanaLord(c, seed)];
      let forward = start % 2 === 0;
      if (c.rashi[SATURN] === seed)
        forward = true;
      if (c.rashi[KETU] === seed)
        forward = !forward;
      return Array.from({ length: 12 }, (_, k) => mod12(start + (forward ? k : -k)));
    }
    function getNarayanaDashaInfo(chart) {
      const c = (0, dasha_common_1.normalizeChart)(chart);
      const seed = strongerRasi(c, c.asc, mod12(c.asc + 6));
      const { signs, forward } = narayanaSequence(c, seed);
      const lords = signs.map((s) => narayanaLord(c, s));
      return {
        seed,
        signs,
        years: signs.map((s, i) => signYears(c, s, lords[i])),
        lords: lords.map((l) => dasha_common_1.GRAHA_NAMES[l]),
        direction: forward ? "forward" : "backward"
      };
    }
    function signEngine(birthDate, signs, years, lordName, subSigns, restart = "complement") {
      const birthMs = birthDate.getTime();
      if (!Number.isFinite(birthMs))
        throw new RangeError("Invalid birthDate");
      const starts = [birthMs];
      const yrs = (i) => restart === "complement" && Math.floor(i / 12) % 2 === 1 ? 12 - years[i % 12] : years[i % 12];
      return {
        birthMs,
        mahadasha(i) {
          while (starts.length <= i + 1) {
            const j = starts.length - 1;
            starts.push(starts[j] + (0, dasha_common_1.yearsToMs)(Math.max(0, yrs(j))));
          }
          return { level: 1, rashi: signs[i % 12], fullStart: starts[i], fullEnd: starts[i + 1] };
        },
        children(node) {
          const subs = subSigns(node.rashi);
          return (0, dasha_common_1.splitWeighted)(node.fullStart, node.fullEnd, subs.map(() => 1)).map(([s, e], k) => ({
            level: node.level + 1,
            rashi: subs[k],
            fullStart: s,
            fullEnd: e
          }));
        },
        describe(node) {
          return { planet: constants_1.rashiNames[node.rashi], lord: lordName(node.rashi), rashi: node.rashi };
        }
      };
    }
    exports.SIGN_DASHAS = [
      "sthira",
      "kendradi",
      "karakaKendradi",
      "shoola",
      "drig",
      "trikona",
      "mandooka",
      "brahma",
      "navamsha",
      "yogardha"
    ];
    function isSignDasha(system) {
      return exports.SIGN_DASHAS.some((name) => name === system);
    }
    var direction = (s) => s % 2 === 0 ? 1 : -1;
    function rankSigns(c, signs) {
      return signs.sort((a, b) => {
        const stronger = bphsStrongerSign(c, a, b);
        return stronger < 0 ? 0 : stronger === a ? -1 : 1;
      });
    }
    function brahmaSign(c, seed, ak) {
      const lords = [5, 7, 11].map((offset) => charaLord(c, mod12(seed + offset), "bphs").lord);
      const candidates = lords.filter((p) => c.rashi[p] % 2 === 0 && mod12(seed - c.rashi[p]) < 6);
      const eighth = mod12(ak + 7);
      const owner = charaLord(c, eighth, "bphs").lord;
      if (c.rashi[owner] === eighth)
        candidates.push(owner);
      const pool = candidates.length ? candidates : lords;
      const max = Math.max(...pool.map((p) => c.lon[p] % 30));
      return rankSigns(c, pool.filter((p) => c.lon[p] % 30 === max).map((p) => c.rashi[p]))[0];
    }
    function rathBrahmaSign(c, seed, ak) {
      const lord = (s) => charaLord(c, mod12(s), "bphs").lord;
      const opposite = mod12(seed + 6);
      const lords = (s) => [5, 7, 11].map((offset) => lord(s + offset));
      const odd = (p) => c.rashi[p] % 2 === 0;
      const visible = (s) => lords(s).filter((p) => odd(p) && mod12(c.rashi[p] - s) >= 6);
      let pool = visible(seed);
      const eighth = mod12(ak + 7);
      if (c.rashi[lord(eighth)] === eighth)
        pool.push(lord(eighth));
      if (!pool.length)
        pool = visible(opposite);
      if (!pool.length) {
        const all = [...lords(seed), ...lords(opposite)];
        pool = all.some(odd) ? all.filter(odd) : all;
      }
      const degree = (p) => p === RAHU ? advancement(c, p) : c.lon[p] % 30;
      const best = pool.reduce((a, b) => degree(b) > degree(a) ? b : a);
      return c.rashi[best >= SATURN ? best - 4 : best];
    }
    function signOrder(system, c) {
      const pair = (s) => rankSigns(c, [s, mod12(s + 6)])[0];
      const progress = c.lon.slice(0, 8).map((lon, i) => i === RAHU ? 30 - lon % 30 : lon % 30);
      const ak = c.rashi[progress.indexOf(Math.max(...progress))];
      let seed = pair(c.asc);
      const sequence = (start, step) => Array.from({ length: 12 }, (_, i) => mod12(start + i * step));
      switch (system) {
        case "sthira":
          seed = brahmaSign(c, seed, ak);
          break;
        case "brahma": {
          const s = rathBrahmaSign(c, seed, ak);
          seed = s % 2 ? mod12(s + 6) : s;
          break;
        }
        case "navamsha":
          return sequence([0, 6, 2, 10, 4, 2, 6, 0, 8, 4, 10, 8][c.asc], 1);
        case "shoola":
          seed = pair(mod12(c.asc + 1));
          break;
        case "drig":
          return [8, 9, 10].flatMap((offset) => {
            const s = mod12(c.asc + offset);
            const step = s % 3 === 0 ? -1 : s % 3 === 1 ? 1 : direction(s);
            return sequence(s, step).filter((x) => x === s || rasiAspects(s, x));
          });
        case "trikona":
          seed = rankSigns(c, [c.asc, mod12(c.asc + 4), mod12(c.asc + 8)])[0];
          break;
        case "karakaKendradi":
          seed = pair(ak);
          break;
      }
      const order = sequence(seed, direction(seed));
      const ranked = system === "kendradi" || system === "karakaKendradi";
      if (!ranked && system !== "mandooka" && system !== "trikona")
        return order;
      const stride = system === "trikona" ? 4 : 3;
      return order.slice(0, stride).flatMap((_, i) => {
        const group = order.filter((_2, j) => j % stride === i);
        if (!ranked)
          return group;
        return i === 0 ? [seed, ...rankSigns(c, group.slice(1))] : rankSigns(c, group);
      });
    }
    function additionalSignEngine(system, chart, birth) {
      const c = (0, dasha_common_1.normalizeChart)(chart);
      const signs = signOrder(system, c);
      const lord = (s) => charaLord(c, s, "bphs");
      const years = signs.map((s) => {
        const fixed = 7 + s % 3;
        switch (system) {
          case "kendradi":
          case "karakaKendradi":
          case "trikona":
            return lord(s).years;
          case "yogardha":
            return (fixed + lord(s).years) / 2;
          case "navamsha":
            return 9;
          case "brahma": {
            const d = direction(s), sixth = mod12(s + d * 5);
            return mod12(d * (c.rashi[lord(sixth).lord] - s));
          }
          default:
            return fixed;
        }
      });
      return signEngine(birth, signs, years, (s) => dasha_common_1.GRAHA_NAMES[lord(s).lord], (s) => bphsCharaSubSigns(c, s), "repeat");
    }
    function getSignDashaTimeline(system, chart, birth, options) {
      if (!isSignDasha(system))
        throw new RangeError(`Unknown sign dasha: ${system}`);
      const opts = (0, dasha_common_1.withProfile)(options);
      const timeline = (0, dasha_common_1.engineTimeline)(additionalSignEngine(system, chart, birth), (0, dasha_common_1.validateCount)(opts.count, 12), (0, dasha_common_1.validateDepth)(opts.depth));
      return (0, dasha_common_1.scalePeriods)(timeline, birth.getTime(), (0, dasha_common_1.yearScale)(opts.yearDays));
    }
    function activeSignDasha(system, chart, birth, target, depth) {
      return (0, dasha_common_1.engineActive)(additionalSignEngine(system, chart, birth), target.getTime(), depth);
    }
    function charaEngine(chart, birthDate, opts) {
      const info = getCharaDashaInfo(chart, opts);
      const lordOf = new Map(info.signs.map((s, i) => [s, info.lords[i]]));
      const c = (0, dasha_common_1.normalizeChart)(chart);
      const subs = opts?.method === "bphs" ? (s) => bphsCharaSubSigns(c, s) : charaSubSigns;
      return signEngine(birthDate, info.signs, info.years, (s) => lordOf.get(s), subs, opts?.method === "bphs" ? "complement" : "repeat");
    }
    function narayanaEngine(chart, birthDate) {
      const c = (0, dasha_common_1.normalizeChart)(chart);
      const info = getNarayanaDashaInfo(chart);
      return signEngine(birthDate, info.signs, info.years, (s) => dasha_common_1.GRAHA_NAMES[narayanaLord(c, s)], (s) => narayanaSubSigns(c, s));
    }
    function getCharaDashaTimeline(chart, birthDate, options) {
      options = (0, dasha_common_1.withProfile)(options);
      const depth = (0, dasha_common_1.validateDepth)(options?.depth);
      return (0, dasha_common_1.scalePeriods)((0, dasha_common_1.engineTimeline)(charaEngine(chart, birthDate, options), (0, dasha_common_1.validateCount)(options?.count, 12), depth), birthDate.getTime(), (0, dasha_common_1.yearScale)(options?.yearDays));
    }
    function getNarayanaDashaTimeline(chart, birthDate, options) {
      options = (0, dasha_common_1.withProfile)(options);
      const depth = (0, dasha_common_1.validateDepth)(options?.depth);
      return (0, dasha_common_1.scalePeriods)((0, dasha_common_1.engineTimeline)(narayanaEngine(chart, birthDate), (0, dasha_common_1.validateCount)(options?.count, 12), depth), birthDate.getTime(), (0, dasha_common_1.yearScale)(options?.yearDays));
    }
    function activeChara(chart, birthDate, targetDate, depth, opts) {
      return (0, dasha_common_1.engineActive)(charaEngine(chart, birthDate, opts), targetDate.getTime(), depth);
    }
    function activeNarayana(chart, birthDate, targetDate, depth) {
      return (0, dasha_common_1.engineActive)(narayanaEngine(chart, birthDate), targetDate.getTime(), depth);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/sripathi.js
var require_sripathi = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/sripathi.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getRamc = getRamc;
    exports.getMidheaven = getMidheaven;
    exports.calculateSripathi = calculateSripathi;
    var astronomy_engine_1 = require_astronomy();
    var planet_states_1 = require_planet_states();
    function getRamc(date, longitude) {
      const gast = (0, astronomy_engine_1.SiderealTime)(date);
      const lst = ((gast + longitude / 15) % 24 + 24) % 24;
      return lst * 15;
    }
    function getMidheaven(date, longitude, ayanamsa) {
      const ramc = getRamc(date, longitude) * Math.PI / 180;
      const eps = (0, astronomy_engine_1.e_tilt)((0, astronomy_engine_1.MakeTime)(date)).tobl * Math.PI / 180;
      const mcTropical = Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) * 180 / Math.PI;
      return (0, planet_states_1.normalizeLongitude)(mcTropical - ayanamsa);
    }
    function isBetween(x, a, b) {
      a = (0, planet_states_1.normalizeLongitude)(a);
      b = (0, planet_states_1.normalizeLongitude)(b);
      x = (0, planet_states_1.normalizeLongitude)(x);
      return a <= b ? x >= a && x < b : x >= a || x < b;
    }
    function calculateSripathi(asc, mc, planetLons) {
      const c1 = (0, planet_states_1.normalizeLongitude)(asc);
      const c10 = (0, planet_states_1.normalizeLongitude)(mc);
      const c7 = (0, planet_states_1.normalizeLongitude)(c1 + 180);
      const c4 = (0, planet_states_1.normalizeLongitude)(c10 + 180);
      const q1 = (0, planet_states_1.normalizeLongitude)(c1 - c10);
      const q2 = (0, planet_states_1.normalizeLongitude)(c4 - c1);
      const q3 = (0, planet_states_1.normalizeLongitude)(c7 - c4);
      const q4 = (0, planet_states_1.normalizeLongitude)(c10 - c7);
      const cusps = [
        c1,
        (0, planet_states_1.normalizeLongitude)(c1 + q2 / 3),
        (0, planet_states_1.normalizeLongitude)(c1 + 2 * q2 / 3),
        c4,
        (0, planet_states_1.normalizeLongitude)(c4 + q3 / 3),
        (0, planet_states_1.normalizeLongitude)(c4 + 2 * q3 / 3),
        c7,
        (0, planet_states_1.normalizeLongitude)(c7 + q4 / 3),
        (0, planet_states_1.normalizeLongitude)(c7 + 2 * q4 / 3),
        c10,
        (0, planet_states_1.normalizeLongitude)(c10 + q1 / 3),
        (0, planet_states_1.normalizeLongitude)(c10 + 2 * q1 / 3)
      ];
      const sandhis = cusps.map((c, i) => {
        const diff = (0, planet_states_1.normalizeLongitude)(cusps[(i + 1) % 12] - c);
        return (0, planet_states_1.normalizeLongitude)(c + diff / 2);
      });
      const houseOfPlanet = planetLons.map((lon) => {
        const pLon = (0, planet_states_1.normalizeLongitude)(lon);
        for (let h = 1; h <= 12; h++) {
          if (isBetween(pLon, sandhis[(h - 2 + 12) % 12], sandhis[h - 1]))
            return h;
        }
        return 1;
      });
      return { cusps, sandhis, houseOfPlanet };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/houses.js
var require_houses = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/houses.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getHouses = getHouses;
    exports.getHousesFromCusps = getHousesFromCusps;
    exports.getTropicalPlacidusCusps = getTropicalPlacidusCusps;
    exports.getPlacidusCusps = getPlacidusCusps;
    var astronomy_engine_1 = require_astronomy();
    var sripathi_1 = require_sripathi();
    function getHouses(ascendantLongitude, system = "whole_sign") {
      const bhavas = [];
      if (system === "whole_sign") {
        const ascendantRashi = Math.floor(ascendantLongitude / 30);
        const startOfRashi = ascendantRashi * 30;
        for (let i = 0; i < 12; i++) {
          const currentRashi = (ascendantRashi + i) % 12;
          const houseStart = (startOfRashi + i * 30) % 360;
          const houseEnd = (houseStart + 30) % 360;
          bhavas.push({
            number: i + 1,
            rashi: currentRashi,
            longitude: houseStart,
            // Cusp is start of sign
            startLongitude: houseStart,
            endLongitude: houseEnd,
            planets: []
            // Populated later
          });
        }
      } else if (system === "equal_house") {
        const cusps = Array.from({ length: 12 }, (_, i) => (ascendantLongitude + i * 30) % 360);
        return getHousesFromCusps(cusps);
      }
      return bhavas;
    }
    function getHousesFromCusps(cusps) {
      return cusps.map((cusp, i) => ({
        number: i + 1,
        rashi: Math.floor(cusp / 30),
        longitude: cusp,
        startLongitude: cusp,
        endLongitude: cusps[(i + 1) % 12],
        planets: []
      }));
    }
    var D2R = Math.PI / 180;
    var R2D = 180 / Math.PI;
    var norm360 = (x) => (x % 360 + 360) % 360;
    function eclipticLonFromRa(ra, eps) {
      return norm360(Math.atan2(Math.sin(ra * D2R), Math.cos(ra * D2R) * Math.cos(eps * D2R)) * R2D);
    }
    function placidusCusp(ramc, eps, phi, fraction, diurnal) {
      const base = diurnal ? ramc : ramc + 180;
      const sign = diurnal ? 1 : -1;
      let ra = base + sign * fraction * 90;
      let lon = eclipticLonFromRa(ra, eps);
      for (let iter = 0; iter < 100; iter++) {
        const dec = Math.asin(Math.sin(eps * D2R) * Math.sin(lon * D2R));
        const x = Math.tan(phi * D2R) * Math.tan(dec);
        if (Math.abs(x) > 1) {
          throw new Error(`Placidus cusp is undefined at latitude ${phi}\xB0 (circumpolar ecliptic point)`);
        }
        const ad = Math.asin(x) * R2D;
        const semiArc = diurnal ? 90 + ad : 90 - ad;
        ra = base + sign * fraction * semiArc;
        const next = eclipticLonFromRa(ra, eps);
        let delta = Math.abs(next - lon);
        if (delta > 180)
          delta = 360 - delta;
        lon = next;
        if (delta < 1e-10)
          break;
      }
      return lon;
    }
    function getTropicalPlacidusCusps(ramc, eps, latitude) {
      if (![ramc, eps, latitude].every(Number.isFinite) || eps < 0 || eps >= 90) {
        throw new RangeError("Placidus requires finite RAMC, latitude and obliquity (0 to less than 90 degrees)");
      }
      if (Math.abs(latitude) >= 90 - eps) {
        throw new Error(`Placidus houses are undefined beyond the polar circles (|latitude| ${Math.abs(latitude).toFixed(4)}\xB0 >= ${(90 - eps).toFixed(4)}\xB0). Use houseSystem 'whole_sign' or 'equal_house'.`);
      }
      const th = ramc * D2R, e = eps * D2R, f = latitude * D2R;
      const mc = eclipticLonFromRa(ramc, eps);
      const asc = norm360(Math.atan2(Math.cos(th), -(Math.sin(e) * Math.tan(f) + Math.cos(e) * Math.sin(th))) * R2D);
      const c11 = placidusCusp(ramc, eps, latitude, 1 / 3, true);
      const c12 = placidusCusp(ramc, eps, latitude, 2 / 3, true);
      const c2 = placidusCusp(ramc, eps, latitude, 2 / 3, false);
      const c3 = placidusCusp(ramc, eps, latitude, 1 / 3, false);
      const cusps = new Array(12);
      cusps[0] = asc;
      cusps[1] = c2;
      cusps[2] = c3;
      cusps[3] = norm360(mc + 180);
      cusps[9] = mc;
      cusps[10] = c11;
      cusps[11] = c12;
      cusps[4] = norm360(c11 + 180);
      cusps[5] = norm360(c12 + 180);
      cusps[6] = norm360(asc + 180);
      cusps[7] = norm360(c2 + 180);
      cusps[8] = norm360(c3 + 180);
      return cusps;
    }
    function getPlacidusCusps(date, observer, ayanamsa) {
      if (!Number.isFinite(date.getTime()))
        throw new RangeError("Invalid birth date");
      if (!Number.isFinite(observer?.longitude))
        throw new RangeError("Invalid observer longitude");
      if (!Number.isFinite(ayanamsa))
        throw new RangeError("Expected finite ayanamsa");
      const ramc = (0, sripathi_1.getRamc)(date, observer.longitude);
      const eps = (0, astronomy_engine_1.e_tilt)((0, astronomy_engine_1.MakeTime)(date)).tobl;
      return getTropicalPlacidusCusps(ramc, eps, observer.latitude).map((c) => norm360(c - ayanamsa));
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/vargas.js
var require_vargas = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/vargas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAllVargas = getAllVargas;
    exports.getVargaSign = getVargaSign;
    exports.getNavamsaSign = getNavamsaSign;
    exports.getNavamsaChart = getNavamsaChart;
    var constants_1 = require_constants();
    var calculations_1 = require_calculations();
    var houses_1 = require_houses();
    var planet_states_1 = require_planet_states();
    function equalParts(count, sign) {
      const hasRepeatingCuts = count === 7 || count === 9 || count === 27 || count === 45;
      return (longitude) => {
        const rashi = Math.floor(longitude / 30);
        const degrees = longitude % 30;
        const scaled = degrees * count;
        const nearest = Math.round(scaled / 30);
        const cut = nearest * 30 / count;
        if (hasRepeatingCuts && !Number.isInteger(cut) && Math.abs(degrees - cut) <= 2 * Number.EPSILON * longitude) {
          return { rashi: sign(rashi, nearest) % 12, degree: 0 };
        }
        const part = degrees < cut ? nearest - 1 : nearest;
        return { rashi: sign(rashi, part) % 12, degree: scaled - part * 30 };
      };
    }
    var oddPortions = [[0, 5, 0], [5, 10, 10], [10, 18, 8], [18, 25, 2], [25, 30, 6]];
    var evenPortions = [[0, 5, 1], [5, 12, 5], [12, 20, 11], [20, 25, 9], [25, 30, 7]];
    var trimsamsa = (longitude) => {
      const portions = Math.floor(longitude / 30) % 2 === 0 ? oddPortions : evenPortions;
      const degrees = longitude % 30;
      const [start, end, rashi] = portions.find(([, end2]) => degrees < end2);
      return { rashi, degree: (degrees - start) * 30 / (end - start) };
    };
    var divisions = {
      d1: equalParts(1, (r) => r),
      d2: equalParts(2, (r, p) => r % 2 === p ? 4 : 3),
      // Hora: Leo or Cancer
      d3: equalParts(3, (r, p) => r + 4 * p),
      d4: equalParts(4, (r, p) => r + 3 * p),
      d7: equalParts(7, (r, p) => r + r % 2 * 6 + p),
      d9: equalParts(9, (r, p) => r * 9 + p),
      d10: equalParts(10, (r, p) => r + r % 2 * 8 + p),
      d12: equalParts(12, (r, p) => r + p),
      d16: equalParts(16, (r, p) => r % 3 * 4 + p),
      d20: equalParts(20, (r, p) => r % 3 * 8 + p),
      d24: equalParts(24, (r, p) => (r % 2 === 0 ? 4 : 3) + p),
      d27: equalParts(27, (r, p) => r % 4 * 3 + p),
      d30: trimsamsa,
      d40: equalParts(40, (r, p) => r % 2 * 6 + p),
      d45: equalParts(45, (r, p) => r % 3 * 4 + p),
      // BPHS 6.33 (Santhanam): count half-degrees from the occupied sign.
      d60: equalParts(60, (r, p) => r + p)
    };
    function createVargaChart(ascendantLength, planets, division) {
      const calcVargaDetails = (originalLon) => {
        const { rashi, degree } = division((0, planet_states_1.normalizeLongitude)(originalLon) % 360);
        const end = (rashi + 1) * 30;
        const position = rashi * 30 + degree;
        const longitude = position < end ? position : end - Number.EPSILON * end;
        const nakIndex = (0, calculations_1.getNakshatra)(longitude);
        return {
          rashi,
          rashiName: constants_1.rashiNames[rashi],
          longitude,
          nakshatra: constants_1.nakshatraNames[nakIndex],
          nakshatraLord: constants_1.vimshottariLords[nakIndex % 9],
          pada: (0, calculations_1.getNakshatraPada)(longitude)
        };
      };
      const ascendantDetails = calcVargaDetails(ascendantLength);
      const dPlanets = {};
      for (const [name, data] of Object.entries(planets)) {
        dPlanets[name] = calcVargaDetails(data.longitude);
      }
      const ascDegree = ascendantDetails.rashi * 30 + 15;
      const houses = (0, houses_1.getHouses)(ascDegree, "whole_sign");
      for (const [pName, pData] of Object.entries(dPlanets)) {
        const pRashi = pData.rashi;
        const house = houses.find((h) => h.rashi === pRashi);
        if (house)
          house.planets.push(pName);
      }
      return {
        ascendant: ascendantDetails,
        planets: dPlanets,
        houses
      };
    }
    function getAllVargas(ascendantLength, planets) {
      const charts = {};
      for (const [name, division] of Object.entries(divisions)) {
        charts[name] = createVargaChart(ascendantLength, planets, division);
      }
      return charts;
    }
    function getVargaSign(key, longitude) {
      return divisions[key]((0, planet_states_1.normalizeLongitude)(longitude)).rashi;
    }
    function getNavamsaSign(longitude) {
      return getVargaSign("d9", longitude);
    }
    function getNavamsaChart(ascendantLength, planets) {
      return createVargaChart(ascendantLength, planets, divisions.d9);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/dasha.js
var require_dasha = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/dasha.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CONDITIONAL_DASHAS = exports.ashtottariNakshatraCounts = exports.ashtottariDurations = exports.ashtottariLords = exports.yoginiDurations = exports.yoginiLords = exports.yoginiNames = exports.getStrongerRashi = exports.getStrongerSignLord = exports.getNarayanaDashaTimeline = exports.getNarayanaDashaInfo = exports.getCharaDashaTimeline = exports.getCharaDashaInfo = exports.rasiAspects = exports.getKalachakraTimeline = exports.getKalachakraInfo = exports.kalachakraYears = exports.GRAHA_NAMES = exports.getSignDashaTimeline = exports.SIGN_DASHAS = void 0;
    exports.calculateVimshottariDasha = calculateVimshottariDasha;
    exports.getVimshottariTimeline = getVimshottariTimeline;
    exports.getYoginiTimeline = getYoginiTimeline;
    exports.getAshtottariTimeline = getAshtottariTimeline;
    exports.getConditionalDashaTimeline = getConditionalDashaTimeline;
    exports.getConditionalDashaApplicability = getConditionalDashaApplicability;
    exports.isAshtottariApplicable = isAshtottariApplicable;
    exports.getActiveDasha = getActiveDasha;
    var astro_utils_1 = require_astro_utils();
    var constants_1 = require_constants();
    var calendar_1 = require_calendar();
    var dasha_common_1 = require_dasha_common();
    var dasha_kalachakra_1 = require_dasha_kalachakra();
    var dasha_jaimini_1 = require_dasha_jaimini();
    var dasha_jaimini_2 = require_dasha_jaimini();
    Object.defineProperty(exports, "SIGN_DASHAS", { enumerable: true, get: function() {
      return dasha_jaimini_2.SIGN_DASHAS;
    } });
    Object.defineProperty(exports, "getSignDashaTimeline", { enumerable: true, get: function() {
      return dasha_jaimini_2.getSignDashaTimeline;
    } });
    var vargas_1 = require_vargas();
    var planet_states_1 = require_planet_states();
    var dasha_common_2 = require_dasha_common();
    Object.defineProperty(exports, "GRAHA_NAMES", { enumerable: true, get: function() {
      return dasha_common_2.GRAHA_NAMES;
    } });
    var dasha_kalachakra_2 = require_dasha_kalachakra();
    Object.defineProperty(exports, "kalachakraYears", { enumerable: true, get: function() {
      return dasha_kalachakra_2.kalachakraYears;
    } });
    Object.defineProperty(exports, "getKalachakraInfo", { enumerable: true, get: function() {
      return dasha_kalachakra_2.getKalachakraInfo;
    } });
    Object.defineProperty(exports, "getKalachakraTimeline", { enumerable: true, get: function() {
      return dasha_kalachakra_2.getKalachakraTimeline;
    } });
    var dasha_jaimini_3 = require_dasha_jaimini();
    Object.defineProperty(exports, "rasiAspects", { enumerable: true, get: function() {
      return dasha_jaimini_3.rasiAspects;
    } });
    Object.defineProperty(exports, "getCharaDashaInfo", { enumerable: true, get: function() {
      return dasha_jaimini_3.getCharaDashaInfo;
    } });
    Object.defineProperty(exports, "getCharaDashaTimeline", { enumerable: true, get: function() {
      return dasha_jaimini_3.getCharaDashaTimeline;
    } });
    Object.defineProperty(exports, "getNarayanaDashaInfo", { enumerable: true, get: function() {
      return dasha_jaimini_3.getNarayanaDashaInfo;
    } });
    Object.defineProperty(exports, "getNarayanaDashaTimeline", { enumerable: true, get: function() {
      return dasha_jaimini_3.getNarayanaDashaTimeline;
    } });
    Object.defineProperty(exports, "getStrongerSignLord", { enumerable: true, get: function() {
      return dasha_jaimini_3.getStrongerSignLord;
    } });
    Object.defineProperty(exports, "getStrongerRashi", { enumerable: true, get: function() {
      return dasha_jaimini_3.getStrongerRashi;
    } });
    function calculateVimshottariDasha(moonLon, birthDate) {
      const { nakshatraIndex, normalizedLon, fractionRemaining } = nakshatraFraction(moonLon);
      const anchor = makeAnchor("vimshottari", moonLon, birthDate);
      const cycle = mahadashasOfCycle(anchor, 0);
      const fullCycle = cycle.map((node) => {
        const { planet, startTime, endTime } = toPeriod(anchor.seq, node, anchor.birthMs);
        return { planet, startTime, endTime };
      });
      const ad = subPeriods(anchor.seq, cycle[0]).find((node) => node.fullEnd > anchor.birthMs);
      const days = Math.round(constants_1.vimshottariDurations[anchor.startIdx] * fractionRemaining * 360);
      const y = Math.floor(days / 360);
      const m = Math.floor(days % 360 / 30);
      const balanceString = `${fullCycle[0].planet}: ${y}y ${m}m ${days % 30}d`;
      return {
        birthNakshatra: constants_1.nakshatraNames[nakshatraIndex],
        nakshatraPada: (0, calendar_1.getNakshatraPada)(normalizedLon),
        dashaBalance: balanceString,
        currentMahadasha: {
          planet: fullCycle[0].planet,
          endTime: fullCycle[0].endTime
        },
        currentAntardasha: { planet: constants_1.vimshottariLords[ad.idx], endTime: new Date(ad.fullEnd) },
        fullCycle
      };
    }
    exports.yoginiNames = ["Mangala", "Pingala", "Dhanya", "Bhramari", "Bhadrika", "Ulka", "Siddha", "Sankata"];
    exports.yoginiLords = ["Moon", "Sun", "Jupiter", "Mars", "Mercury", "Saturn", "Venus", "Rahu"];
    exports.yoginiDurations = [1, 2, 3, 4, 5, 6, 7, 8];
    exports.ashtottariLords = ["Sun", "Moon", "Mars", "Mercury", "Saturn", "Jupiter", "Rahu", "Venus"];
    exports.ashtottariDurations = [6, 15, 8, 17, 10, 19, 12, 21];
    exports.ashtottariNakshatraCounts = [4, 3, 4, 3, 3, 3, 4, 3];
    var VIMSHOTTARI_SEQ = {
      names: constants_1.vimshottariLords,
      years: constants_1.vimshottariDurations,
      total: constants_1.vimshottariDurations.reduce((a, b) => a + b, 0),
      // 120
      subStart: 0
    };
    var YOGINI_SEQ = {
      names: exports.yoginiNames,
      lords: exports.yoginiLords,
      years: exports.yoginiDurations,
      total: 36,
      subStart: 0
    };
    var ashtottariSeq = (start, abhijit) => {
      if (start !== void 0 && start !== "lord" && start !== "next") {
        throw new RangeError(`Unknown Ashtottari antardashaStart: ${start}`);
      }
      return { names: exports.ashtottariLords, years: exports.ashtottariDurations, total: 108, subStart: start === "next" ? 1 : 0, abhijit: abhijit === true };
    };
    exports.CONDITIONAL_DASHAS = {
      shodashottari: { seed: 7, dir: 1, lords: ["Sun", "Mars", "Jupiter", "Saturn", "Ketu", "Moon", "Mercury", "Venus"], years: [11, 12, 13, 14, 15, 16, 17, 18] },
      // 46.24–26, from Pushya
      dwadashottari: { seed: 26, dir: -1, lords: ["Sun", "Jupiter", "Ketu", "Mercury", "Rahu", "Mars", "Saturn", "Moon"], years: [7, 9, 11, 13, 15, 17, 19, 21] },
      // 46.27–28, to Revati
      panchottari: { seed: 16, dir: 1, lords: ["Sun", "Mercury", "Saturn", "Mars", "Venus", "Moon", "Jupiter"], years: [12, 13, 14, 15, 16, 17, 18] },
      // 46.29–30, from Anuradha
      shatabdika: { seed: 26, dir: 1, lords: ["Sun", "Moon", "Venus", "Mercury", "Jupiter", "Mars", "Saturn"], years: [5, 5, 10, 10, 20, 20, 30] },
      // 46.31–34, from Revati
      chaturashitiSama: { seed: 14, dir: 1, lords: ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"], years: [12, 12, 12, 12, 12, 12, 12] },
      // 46.35–36, from Swati
      dwisaptatiSama: { seed: 18, dir: 1, lords: ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu"], years: [9, 9, 9, 9, 9, 9, 9, 9] },
      // 46.37–39, from Mula
      // 46.40 gives the grouping, 41 the spans. Alternating 3/4 over 28 with Abhijit is our interpretation.
      shashtihayani: { seed: 0, dir: 1, groups: [3, 4, 3, 4, 3, 4, 3, 4], lords: ["Jupiter", "Sun", "Mars", "Moon", "Mercury", "Venus", "Saturn", "Rahu"], years: [10, 10, 10, 6, 6, 6, 6, 6] },
      shattrimshaSama: { seed: 21, dir: 1, lords: ["Moon", "Sun", "Jupiter", "Mars", "Mercury", "Saturn", "Venus", "Rahu"], years: [1, 2, 3, 4, 5, 6, 7, 8] }
      // 46.42–43, from Shravana
    };
    var conditionalSeq = (spec) => ({ names: spec.lords, years: spec.years, total: spec.years.reduce((a, b) => a + b, 0), subStart: 0 });
    function nakshatraFraction(moonLon) {
      if (!Number.isFinite(moonLon))
        throw new RangeError("Invalid Moon longitude");
      const normalizedLon = (0, planet_states_1.normalizeLongitude)(moonLon);
      const thirds = normalizedLon * 3;
      const nakshatraIndex = Math.floor(thirds / 40);
      const fractionRemaining = 1 - thirds % 40 / 40;
      return { nakshatraIndex, fractionRemaining, normalizedLon };
    }
    function groupedMoonMinutes(moonLon, first) {
      if (!Number.isFinite(moonLon))
        throw new RangeError("Invalid Moon longitude");
      const off = (0, planet_states_1.normalizeLongitude)(moonLon) * 60 - first * 800;
      return off < 0 ? off + 21600 : off;
    }
    function ashtottariStart(moonLon) {
      let off = groupedMoonMinutes(moonLon, 5);
      for (let i = 0; i < 8; i++) {
        const arc = exports.ashtottariNakshatraCounts[i] * 800;
        if (off < arc || i === 7)
          return { startIdx: i, fractionRemaining: Math.max(0, 1 - off / arc) };
        off -= arc;
      }
      throw new Error("unreachable");
    }
    function abhijitStarts(first) {
      const out = [];
      for (let i = 0; i < 27; i++) {
        const n = (i + first) % 27, rel = (n * 800 - first * 800 + 21600) % 21600;
        out.push(n === 21 ? rel + 800 / 15 : rel);
        if (n === 20)
          out.push(rel + 600);
      }
      return out;
    }
    function abhijitGroupStart(moonLon, first = 5, counts = [4, 3, 4, 3, 4, 3, 4, 3]) {
      const starts = abhijitStarts(first);
      const off = groupedMoonMinutes(moonLon, first);
      let j = 27;
      while (starts[j] > off)
        j--;
      const end = j === 27 ? 21600 : starts[j + 1];
      const f = (off - starts[j]) / (end - starts[j]);
      let g = 0, k = j;
      while (k >= counts[g])
        k -= counts[g++];
      return { startIdx: g, fractionRemaining: Math.max(0, 1 - (k + f) / counts[g]) };
    }
    function makeAnchor(system, moonLon, birthDate, seqOverride) {
      let seq;
      let startIdx;
      let balanceMs;
      if (system === "vimshottari" || system === "yogini") {
        const n = nakshatraFraction(moonLon);
        seq = system === "vimshottari" ? VIMSHOTTARI_SEQ : YOGINI_SEQ;
        startIdx = system === "vimshottari" ? n.nakshatraIndex % 9 : (n.nakshatraIndex + 3) % 8;
        let ticks = system === "vimshottari" ? n.normalizedLon * 9 : n.normalizedLon * 27 / 10;
        const nearest = Math.round(ticks);
        if (Math.abs(ticks - nearest) <= 2 * Number.EPSILON * ticks)
          ticks = nearest;
        const remaining = (n.nakshatraIndex + 1) * seq.total - ticks;
        balanceMs = system === "yogini" && ticks !== nearest ? seq.years[startIdx] * n.fractionRemaining * astro_utils_1.MS_PER_YEAR : remaining * seq.years[startIdx] * (astro_utils_1.MS_PER_YEAR / seq.total);
      } else if (system === "ashtottari") {
        seq = seqOverride ?? ashtottariSeq(void 0);
        const start = seq.abhijit ? abhijitGroupStart(moonLon) : ashtottariStart(moonLon);
        startIdx = start.startIdx;
        balanceMs = seq.years[startIdx] * start.fractionRemaining * astro_utils_1.MS_PER_YEAR;
      } else if (Object.prototype.hasOwnProperty.call(exports.CONDITIONAL_DASHAS, system)) {
        const spec = exports.CONDITIONAL_DASHAS[system];
        seq = conditionalSeq(spec);
        if (spec.groups) {
          const start = abhijitGroupStart(moonLon, spec.seed, spec.groups);
          startIdx = start.startIdx;
          balanceMs = seq.years[startIdx] * start.fractionRemaining * astro_utils_1.MS_PER_YEAR;
        } else {
          const n = nakshatraFraction(moonLon);
          startIdx = ((n.nakshatraIndex - spec.seed) * spec.dir % 27 + 27) % 27 % spec.lords.length;
          balanceMs = seq.years[startIdx] * n.fractionRemaining * astro_utils_1.MS_PER_YEAR;
        }
      } else {
        throw new RangeError(`Unknown dasha system: ${system}`);
      }
      const birthMs = birthDate.getTime();
      if (!Number.isFinite(birthMs))
        throw new RangeError("Invalid birthDate");
      const firstEndMs = Math.max(birthMs + 1, Math.trunc(birthMs + balanceMs));
      return {
        seq,
        startIdx,
        birthMs,
        virtualStartMs: firstEndMs - seq.years[startIdx] * astro_utils_1.MS_PER_YEAR,
        cycleMs: seq.total * astro_utils_1.MS_PER_YEAR
      };
    }
    function mahadashasOfCycle(a, k) {
      const n = a.seq.names.length;
      const out = [];
      let s = a.virtualStartMs + k * a.cycleMs;
      for (let i = 0; i < n; i++) {
        const idx = (a.startIdx + i) % n;
        const e = s + a.seq.years[idx] * astro_utils_1.MS_PER_YEAR;
        out.push({ idx, level: 1, fullStart: s, fullEnd: e });
        s = e;
      }
      return out;
    }
    function subPeriods(seq, node) {
      const n = seq.names.length;
      const dur = node.fullEnd - node.fullStart;
      const out = [];
      let cum = 0;
      let s = node.fullStart;
      for (let j = 0; j < n; j++) {
        const idx = (node.idx + seq.subStart + j) % n;
        cum += seq.years[idx];
        const e = j === n - 1 ? node.fullEnd : Math.floor(node.fullStart + dur * cum / seq.total);
        out.push({ idx, level: node.level + 1, fullStart: s, fullEnd: e });
        s = e;
      }
      return out;
    }
    function toPeriod(seq, node, clipMs) {
      const p = {
        planet: seq.names[node.idx],
        level: node.level,
        startTime: new Date(Math.max(node.fullStart, clipMs)),
        endTime: new Date(node.fullEnd)
      };
      if (seq.lords)
        p.lord = seq.lords[node.idx];
      return p;
    }
    function buildTree(seq, node, depth, clipMs) {
      const p = toPeriod(seq, node, clipMs);
      if (node.level < depth) {
        p.children = subPeriods(seq, node).filter((c) => c.fullEnd > clipMs).map((c) => buildTree(seq, c, depth, clipMs));
      }
      return p;
    }
    function buildTimeline(a, depth) {
      return mahadashasOfCycle(a, 0).map((md) => buildTree(a.seq, md, depth, a.birthMs));
    }
    function getVimshottariTimeline(moonLon, birthDate, options) {
      options = (0, dasha_common_1.withProfile)(options);
      return (0, dasha_common_1.scalePeriods)(buildTimeline(makeAnchor("vimshottari", moonLon, birthDate), (0, dasha_common_1.validateDepth)(options?.depth)), birthDate.getTime(), (0, dasha_common_1.yearScale)(options?.yearDays));
    }
    function getYoginiTimeline(moonLon, birthDate, options) {
      options = (0, dasha_common_1.withProfile)(options);
      return (0, dasha_common_1.scalePeriods)(buildTimeline(makeAnchor("yogini", moonLon, birthDate), (0, dasha_common_1.validateDepth)(options?.depth)), birthDate.getTime(), (0, dasha_common_1.yearScale)(options?.yearDays));
    }
    function getAshtottariTimeline(moonLon, birthDate, options) {
      options = (0, dasha_common_1.withProfile)(options);
      const depth = (0, dasha_common_1.validateDepth)(options?.depth);
      return (0, dasha_common_1.scalePeriods)(buildTimeline(makeAnchor("ashtottari", moonLon, birthDate, ashtottariSeq(options?.antardashaStart, options?.abhijit)), depth), birthDate.getTime(), (0, dasha_common_1.yearScale)(options?.yearDays));
    }
    function getConditionalDashaTimeline(system, moonLon, birthDate, options) {
      if (!Object.prototype.hasOwnProperty.call(exports.CONDITIONAL_DASHAS, system))
        throw new RangeError(`Unknown conditional dasha: ${system}`);
      options = (0, dasha_common_1.withProfile)(options);
      return (0, dasha_common_1.scalePeriods)(buildTimeline(makeAnchor(system, moonLon, birthDate), (0, dasha_common_1.validateDepth)(options?.depth)), birthDate.getTime(), (0, dasha_common_1.yearScale)(options?.yearDays));
    }
    function getConditionalDashaApplicability(chart, options) {
      const ascLon = chart?.ascendant?.longitude;
      if (typeof ascLon !== "number" || !Number.isFinite(ascLon))
        throw new TypeError("chart.ascendant.longitude is required");
      const c = (0, dasha_common_1.normalizeChart)({ ascendant: { rashi: Math.floor((0, planet_states_1.normalizeLongitude)(ascLon) / 30) }, planets: chart.planets });
      const LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
      const seventh = (c.asc + 6) % 12;
      const sunHora = (0, vargas_1.getVargaSign)("d2", ascLon) === 4;
      const shukla = (0, planet_states_1.normalizeLongitude)(c.lon[1] - c.lon[0]) < 180;
      const d9 = (0, vargas_1.getVargaSign)("d9", ascLon);
      return {
        shodashottari: sunHora === shukla,
        dwadashottari: d9 === 1 || d9 === 6,
        panchottari: c.asc === 3 && (0, vargas_1.getVargaSign)("d12", ascLon) === 3,
        shatabdika: d9 === c.asc,
        chaturashitiSama: c.rashi[LORD[(c.asc + 9) % 12]] === (c.asc + 9) % 12,
        dwisaptatiSama: c.rashi[LORD[c.asc]] === seventh || c.rashi[LORD[seventh]] === c.asc,
        shashtihayani: c.rashi[0] === c.asc,
        shattrimshaSama: options?.dayBirth === void 0 ? void 0 : options.dayBirth === sunHora
      };
    }
    function isAshtottariApplicable(chart) {
      const c = (0, dasha_common_1.normalizeChart)(chart);
      const LAGNA_LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
      const rahu = c.rashi[7];
      if (rahu === c.asc)
        return false;
      const house = ((rahu - c.rashi[LAGNA_LORD[c.asc]]) % 12 + 12) % 12 + 1;
      return [1, 4, 5, 7, 9, 10].includes(house);
    }
    function getActiveDasha(moonLon, birthDate, targetDate, options) {
      const p = (0, dasha_common_1.profileDefaults)(options?.profile);
      options = {
        ...options,
        yearDays: options?.yearDays ?? p.yearDays,
        ashtottari: { ...options?.ashtottari, abhijit: options?.ashtottari?.abhijit ?? p.abhijit },
        kalachakra: { ...options?.kalachakra, wrap: options?.kalachakra?.wrap ?? p.wrap },
        chara: options?.chara?.method !== void 0 || options?.chara?.coLordTieBreak !== void 0 ? options.chara : { ...options?.chara, method: p.method }
      };
      const k = (0, dasha_common_1.yearScale)(options.yearDays), birthMs = birthDate.getTime();
      return (0, dasha_common_1.scalePeriods)(activeAtStandardYear(moonLon, birthDate, (0, dasha_common_1.unscaleTarget)(targetDate, birthMs, k), options), birthMs, k);
    }
    function activeAtStandardYear(moonLon, birthDate, targetDate, options) {
      const depth = (0, dasha_common_1.validateDepth)(options?.depth);
      const system = options?.system ?? "vimshottari";
      if (system === "kalachakra")
        return (0, dasha_kalachakra_1.activeKalachakra)(moonLon, birthDate, targetDate, depth, options?.kalachakra?.wrap);
      if ((0, dasha_jaimini_1.isSignDasha)(system)) {
        if (!options?.chart)
          throw new TypeError(`getActiveDasha: system '${system}' requires options.chart`);
        return (0, dasha_jaimini_1.activeSignDasha)(system, options.chart, birthDate, targetDate, depth);
      }
      if (system === "chara" || system === "narayana") {
        if (!options?.chart)
          throw new TypeError(`getActiveDasha: system '${system}' requires options.chart`);
        return system === "chara" ? (0, dasha_jaimini_1.activeChara)(options.chart, birthDate, targetDate, depth, options.chara) : (0, dasha_jaimini_1.activeNarayana)(options.chart, birthDate, targetDate, depth);
      }
      const a = makeAnchor(system, moonLon, birthDate, system === "ashtottari" ? ashtottariSeq(options?.ashtottari?.antardashaStart, options?.ashtottari?.abhijit) : void 0);
      const t = targetDate.getTime();
      if (!Number.isFinite(t) || t < a.birthMs) {
        throw new RangeError("targetDate must be a valid date on or after birthDate");
      }
      const k = Math.floor((t - a.virtualStartMs) / a.cycleMs);
      const chain = [];
      let candidates = mahadashasOfCycle(a, k);
      for (let level = 1; level <= depth; level++) {
        const node = candidates.find((c) => c.fullStart <= t && t < c.fullEnd) ?? candidates[candidates.length - 1];
        chain.push(toPeriod(a.seq, node, a.birthMs));
        candidates = subPeriods(a.seq, node);
      }
      return chain;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/calculations.js
var require_calculations = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/calculations.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateChandraBalamFromRashi = exports.calculateTaraBalam = exports.getSpecialYoga = exports.calculateAmritKalam = exports.calculateVarjyam = exports.getCurrentHora = exports.calculateChandraBalam = exports.calculateDurMuhurta = exports.calculateGulikaKalam = exports.calculateYamagandaKalam = exports.calculateRahuKalam = exports.calculateGovardhanMuhurta = exports.calculateBrahmaMuhurta = exports.calculateAbhijitMuhurta = exports.getVara = exports.getSamvat = exports.getPanchak = exports.getRitu = exports.getAyana = exports.getRashi = exports.getKarana = exports.getYoga = exports.getSunNakshatra = exports.getNakshatraPada = exports.getNakshatra = exports.getPaksha = exports.getTithi = void 0;
    var calendar_1 = require_calendar();
    Object.defineProperty(exports, "getTithi", { enumerable: true, get: function() {
      return calendar_1.getTithi;
    } });
    Object.defineProperty(exports, "getPaksha", { enumerable: true, get: function() {
      return calendar_1.getPaksha;
    } });
    Object.defineProperty(exports, "getNakshatra", { enumerable: true, get: function() {
      return calendar_1.getNakshatra;
    } });
    Object.defineProperty(exports, "getNakshatraPada", { enumerable: true, get: function() {
      return calendar_1.getNakshatraPada;
    } });
    Object.defineProperty(exports, "getSunNakshatra", { enumerable: true, get: function() {
      return calendar_1.getSunNakshatra;
    } });
    Object.defineProperty(exports, "getYoga", { enumerable: true, get: function() {
      return calendar_1.getYoga;
    } });
    Object.defineProperty(exports, "getKarana", { enumerable: true, get: function() {
      return calendar_1.getKarana;
    } });
    Object.defineProperty(exports, "getRashi", { enumerable: true, get: function() {
      return calendar_1.getRashi;
    } });
    Object.defineProperty(exports, "getAyana", { enumerable: true, get: function() {
      return calendar_1.getAyana;
    } });
    Object.defineProperty(exports, "getRitu", { enumerable: true, get: function() {
      return calendar_1.getRitu;
    } });
    Object.defineProperty(exports, "getPanchak", { enumerable: true, get: function() {
      return calendar_1.getPanchak;
    } });
    Object.defineProperty(exports, "getSamvat", { enumerable: true, get: function() {
      return calendar_1.getSamvat;
    } });
    Object.defineProperty(exports, "getVara", { enumerable: true, get: function() {
      return calendar_1.getVara;
    } });
    var muhurta_1 = require_muhurta();
    Object.defineProperty(exports, "calculateAbhijitMuhurta", { enumerable: true, get: function() {
      return muhurta_1.calculateAbhijitMuhurta;
    } });
    Object.defineProperty(exports, "calculateBrahmaMuhurta", { enumerable: true, get: function() {
      return muhurta_1.calculateBrahmaMuhurta;
    } });
    Object.defineProperty(exports, "calculateGovardhanMuhurta", { enumerable: true, get: function() {
      return muhurta_1.calculateGovardhanMuhurta;
    } });
    Object.defineProperty(exports, "calculateRahuKalam", { enumerable: true, get: function() {
      return muhurta_1.calculateRahuKalam;
    } });
    Object.defineProperty(exports, "calculateYamagandaKalam", { enumerable: true, get: function() {
      return muhurta_1.calculateYamagandaKalam;
    } });
    Object.defineProperty(exports, "calculateGulikaKalam", { enumerable: true, get: function() {
      return muhurta_1.calculateGulikaKalam;
    } });
    Object.defineProperty(exports, "calculateDurMuhurta", { enumerable: true, get: function() {
      return muhurta_1.calculateDurMuhurta;
    } });
    Object.defineProperty(exports, "calculateChandraBalam", { enumerable: true, get: function() {
      return muhurta_1.calculateChandraBalam;
    } });
    Object.defineProperty(exports, "getCurrentHora", { enumerable: true, get: function() {
      return muhurta_1.getCurrentHora;
    } });
    Object.defineProperty(exports, "calculateVarjyam", { enumerable: true, get: function() {
      return muhurta_1.calculateVarjyam;
    } });
    Object.defineProperty(exports, "calculateAmritKalam", { enumerable: true, get: function() {
      return muhurta_1.calculateAmritKalam;
    } });
    Object.defineProperty(exports, "getSpecialYoga", { enumerable: true, get: function() {
      return muhurta_1.getSpecialYoga;
    } });
    Object.defineProperty(exports, "calculateTaraBalam", { enumerable: true, get: function() {
      return muhurta_1.calculateTaraBalam;
    } });
    Object.defineProperty(exports, "calculateChandraBalamFromRashi", { enumerable: true, get: function() {
      return muhurta_1.calculateChandraBalamFromRashi;
    } });
    __exportStar(require_rise_set(), exports);
    __exportStar(require_transitions(), exports);
    __exportStar(require_planetary(), exports);
    __exportStar(require_sankranti2(), exports);
    __exportStar(require_masa2(), exports);
    __exportStar(require_dasha(), exports);
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/udaya-tithi.js
var require_udaya_tithi = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/udaya-tithi.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTithiAtTime = getTithiAtTime;
    exports.getTithiAtSunrise = getTithiAtSunrise;
    exports.doesTithiTouchSunrise = doesTithiTouchSunrise;
    exports.getUdayaTithiInfo = getUdayaTithiInfo;
    var astronomy_engine_1 = require_astronomy();
    var calculations_1 = require_calculations();
    var transitions_1 = require_transitions();
    function getTithiAtTime(time) {
      const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, time, true)).elon;
      const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, time, true)).elon;
      return (0, calculations_1.getTithi)(sunLon, moonLon) + 1;
    }
    function getTithiAtSunrise(date, sunrise, observer) {
      return getTithiAtTime(sunrise);
    }
    function doesTithiTouchSunrise(tithiIndex, date, sunrise, observer) {
      const udayaTithi = getTithiAtSunrise(date, sunrise, observer);
      return udayaTithi === tithiIndex;
    }
    function getUdayaTithiInfo(date, sunrise, observer) {
      const udayaTithi = getTithiAtSunrise(date, sunrise, observer);
      const paksha = (0, calculations_1.getPaksha)(udayaTithi - 1);
      const tithiStart = (0, transitions_1.findTithiStart)(sunrise);
      const tithiEnd = (0, transitions_1.findTithiEnd)(sunrise);
      if (tithiStart && tithiEnd) {
        return {
          tithi: udayaTithi,
          paksha,
          tithiStart,
          tithiEnd
        };
      }
      const searchStart = new Date(sunrise.getTime() - 32 * 60 * 60 * 1e3);
      const tithiTransition = findTithiTransition(udayaTithi, searchStart, new Date(sunrise.getTime() + 36 * 60 * 60 * 1e3), observer);
      return {
        tithi: udayaTithi,
        paksha,
        tithiStart: tithiStart ?? tithiTransition.start,
        tithiEnd: tithiEnd ?? tithiTransition.end
      };
    }
    function findTithiTransition(targetTithi, searchStart, searchEnd, observer) {
      const tithiFunc = (d) => {
        const sv = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true);
        const mv = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true);
        const sLon = (0, astronomy_engine_1.Ecliptic)(sv).elon;
        const mLon = (0, astronomy_engine_1.Ecliptic)(mv).elon;
        return (0, calculations_1.getTithi)(sLon, mLon) + 1;
      };
      const getDiff = (t, target) => {
        let d = t - target;
        if (d < -15)
          d += 30;
        if (d > 15)
          d -= 30;
        return d;
      };
      let lo = searchStart.getTime();
      let hi = searchEnd.getTime();
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2;
        const tithiAtMid = tithiFunc(new Date(mid));
        if (getDiff(tithiAtMid, targetTithi) < 0) {
          lo = mid;
        } else {
          hi = mid;
        }
        if (hi - lo < 6e4)
          break;
      }
      const startTime = new Date((lo + hi) / 2);
      lo = startTime.getTime();
      hi = Math.max(searchEnd.getTime(), startTime.getTime() + 32 * 60 * 60 * 1e3);
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2;
        const tithiAtMid = tithiFunc(new Date(mid));
        if (getDiff(tithiAtMid, targetTithi) <= 0) {
          lo = mid;
        } else {
          hi = mid;
        }
        if (hi - lo < 6e4)
          break;
      }
      const endTime = new Date((lo + hi) / 2);
      return { start: startTime, end: endTime };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/ekadashi-names.js
var require_ekadashi_names = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/ekadashi-names.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ADHIKA_EKADASHI_NAMES = exports.EKADASHI_NAMES = void 0;
    exports.getEkadashiName = getEkadashiName;
    var data_1 = require_data();
    function getEkadashiName(masaIndex, paksha, isAdhika = false) {
      if (isAdhika) {
        return exports.ADHIKA_EKADASHI_NAMES[paksha] ?? (paksha === "Shukla" ? "Padmini Ekadashi" : "Parama Ekadashi");
      }
      const key = `${masaIndex}-${paksha}`;
      return exports.EKADASHI_NAMES[key] || `${data_1.masaNames[masaIndex]} ${paksha} Ekadashi`;
    }
    exports.EKADASHI_NAMES = {
      // Chaitra (0)
      "0-Shukla": "Kamada Ekadashi",
      "0-Krishna": "Varuthini Ekadashi",
      // Vaishakha (1)
      "1-Shukla": "Mohini Ekadashi",
      "1-Krishna": "Apara Ekadashi",
      // Jyeshtha (2)
      "2-Shukla": "Nirjala Ekadashi",
      "2-Krishna": "Yogini Ekadashi",
      // Ashadha (3)
      "3-Shukla": "Devshayani Ekadashi",
      "3-Krishna": "Kamika Ekadashi",
      // Shravana (4)
      "4-Shukla": "Shravana Putrada Ekadashi",
      "4-Krishna": "Aja Ekadashi",
      // Bhadrapada (5)
      "5-Shukla": "Parsva Ekadashi (Parivartini)",
      "5-Krishna": "Indira Ekadashi",
      // Ashwina (6)
      "6-Shukla": "Papankusha Ekadashi",
      "6-Krishna": "Rama Ekadashi",
      // Kartika (7)
      "7-Shukla": "Devutthana Ekadashi",
      "7-Krishna": "Utpanna Ekadashi",
      // Margashirsha (8)
      "8-Shukla": "Mokshada Ekadashi",
      "8-Krishna": "Saphala Ekadashi",
      // Pausha (9)
      "9-Shukla": "Pausha Putrada Ekadashi",
      "9-Krishna": "Shattila Ekadashi",
      // Magha (10)
      "10-Shukla": "Jaya Ekadashi",
      "10-Krishna": "Vijaya Ekadashi",
      // Phalguna (11)
      "11-Shukla": "Amalaki Ekadashi",
      "11-Krishna": "Papmochani Ekadashi"
    };
    exports.ADHIKA_EKADASHI_NAMES = {
      "Shukla": "Padmini Ekadashi",
      "Krishna": "Parama Ekadashi"
    };
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/kala.js
var require_kala = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/kala.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getMadhyahna = getMadhyahna;
    exports.getAparahna = getAparahna;
    exports.getPurvahna = getPurvahna;
    exports.getPradosh = getPradosh;
    exports.getNisitha = getNisitha;
    exports.getArunodaya = getArunodaya;
    exports.isInWindow = isInWindow;
    exports.isVishtiKaranaAt = isVishtiKaranaAt;
    exports.getVishtiEnd = getVishtiEnd;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    function getMadhyahna(sunrise, sunset) {
      const ms = sunset.getTime() - sunrise.getTime();
      return {
        start: new Date(sunrise.getTime() + 2 * ms / 5),
        end: new Date(sunrise.getTime() + 3 * ms / 5)
      };
    }
    function getAparahna(sunrise, sunset) {
      const ms = sunset.getTime() - sunrise.getTime();
      return {
        start: new Date(sunrise.getTime() + 3 * ms / 5),
        end: new Date(sunrise.getTime() + 4 * ms / 5)
      };
    }
    function getPurvahna(sunrise, sunset) {
      const ms = sunset.getTime() - sunrise.getTime();
      return {
        start: sunrise,
        end: new Date(sunrise.getTime() + 2 * ms / 5)
      };
    }
    function getPradosh(sunset) {
      const NINETY_MIN_MS = 90 * 60 * 1e3;
      return {
        start: new Date(sunset.getTime() - NINETY_MIN_MS),
        end: new Date(sunset.getTime() + NINETY_MIN_MS)
      };
    }
    function getNisitha(sunset, nextSunrise) {
      const midnight = new Date((sunset.getTime() + nextSunrise.getTime()) / 2);
      const TWENTY_FOUR_MIN_MS = 24 * 60 * 1e3;
      return {
        start: new Date(midnight.getTime() - TWENTY_FOUR_MIN_MS),
        end: new Date(midnight.getTime() + TWENTY_FOUR_MIN_MS)
      };
    }
    function getArunodaya(sunrise) {
      return new Date(sunrise.getTime() - 96 * 60 * 1e3);
    }
    function isInWindow(moment, window2) {
      return moment >= window2.start && moment <= window2.end;
    }
    function isVishtiKaranaAt(time) {
      const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, time, true)).elon;
      const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, time, true)).elon;
      const elongation = (moonLon - sunLon + 360) % 360;
      const slot0 = Math.floor(elongation / 6);
      return slot0 !== 0 && slot0 <= 56 && slot0 % 7 === 0;
    }
    function getVishtiEnd(time) {
      const sunLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, time, true)).elon;
      const moonLon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, time, true)).elon;
      const elongation = (moonLon - sunLon + 360) % 360;
      const slot0 = Math.floor(elongation / 6);
      const targetElong = (slot0 + 1) * 6 % 360;
      const f = (d) => {
        const s = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
        const m = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
        const elong = (m - s + 360) % 360;
        let diff = (elong - targetElong + 180) % 360;
        if (diff < 0)
          diff += 360;
        return diff - 180;
      };
      const exactEnd = (0, astro_utils_1.search)(f, time);
      if (exactEnd)
        return exactEnd;
      let degreesLeft = targetElong - elongation;
      if (degreesLeft < 0)
        degreesLeft += 360;
      const msLeft = degreesLeft / 0.5079 * 60 * 60 * 1e3;
      return new Date(time.getTime() + msLeft);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/detect-tithi.js
var require_detect_tithi = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/detect-tithi.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.detectTithiBasedFestivals = detectTithiBasedFestivals;
    var data_1 = require_data();
    var ekadashi_names_1 = require_ekadashi_names();
    function detectTithiBasedFestivals(masaIndex, udayaTithi, paksha, date, vara, isAdhika = false) {
      const festivals = [];
      const createFestival = (name, category, metadata) => ({
        name,
        type: "single",
        category,
        date,
        tithi: udayaTithi,
        paksha,
        masa: data_1.masaNames[masaIndex] || "",
        ...metadata
      });
      if (isAdhika) {
        if (udayaTithi === 15 || udayaTithi === 30) {
          festivals.push(createFestival(udayaTithi === 15 ? "Purnima" : "Amavasya", "minor", {
            description: udayaTithi === 15 ? "Full Moon of the Adhika (intercalary) month" : "New Moon of the Adhika (intercalary) month"
          }));
        }
        if (udayaTithi === 19) {
          festivals.push(createFestival("Sankashti Chaturthi", "vrat", {
            description: "Adhika-masa Sankashti (Vibhuvana Sankashti) \u2014 Ganesha worship, fast until moonrise",
            isFastingDay: true,
            observances: ["Moonrise-time puja", "Fasting until moonrise"]
          }));
        }
        if (udayaTithi === 11 || udayaTithi === 26) {
          const ekadashiName = (0, ekadashi_names_1.getEkadashiName)(masaIndex, paksha, isAdhika);
          festivals.push(createFestival(ekadashiName, "ekadashi", {
            isFastingDay: true,
            observances: ["Fasting", "Vishnu worship"]
          }));
        }
        if (udayaTithi === 13 || udayaTithi === 28) {
          const pradoshamType = udayaTithi === 13 ? "Shukla" : "Krishna";
          festivals.push(createFestival(`Pradosham (${pradoshamType})`, "pradosham", {
            description: "Auspicious time for Shiva worship",
            observances: ["Evening Shiva puja"]
          }));
        }
        return festivals;
      }
      if (masaIndex === 0 && udayaTithi === 1) {
        festivals.push(createFestival("Ugadi / Gudi Padwa", "major", {
          description: "Hindu Luni-Solar New Year",
          observances: ["Panchanga reading", "Neem-jaggery prasad", "New clothes"],
          regional: ["South", "Maharashtra"]
        }));
        festivals.push(createFestival("Chaitra Navratri Ghatasthapana", "major", {
          description: "Navratri Day 1 \u2014 Worship of Maa Shailputri; Kalash installation",
          observances: ["Kalash sthapana", "Fasting begins", "Durga puja"]
        }));
      }
      if (masaIndex === 0 && udayaTithi === 2) {
        festivals.push(createFestival("Chaitra Navratri Dwitiya", "minor", {
          description: "Navratri Day 2 \u2014 Worship of Maa Brahmacharini"
        }));
        festivals.push(createFestival("Cheti Chand (Jhulelal Jayanti)", "major", {
          description: "Sindhi New Year and birthday of Jhulelal (Uderolal) \u2014 patron deity of Sindhis; celebrates water, unity and prosperity",
          regional: ["Sindhi", "Sindh", "Rajasthan", "Gujarat", "Maharashtra"],
          observances: ["Chaliho procession", "Thadri ritual", "River/water worship", "Bahrana Sahib (floating diyas)"]
        }));
      }
      if (masaIndex === 0 && udayaTithi === 3) {
        festivals.push(createFestival("Chaitra Navratri Tritiya", "minor", {
          description: "Navratri Day 3 \u2014 Worship of Maa Chandraghanta"
        }));
        festivals.push(createFestival("Gangaur", "vrat", {
          description: "Worship of Goddess Gauri (Isari/Gangaur) for marital bliss",
          regional: ["Rajasthan", "MP"],
          isFastingDay: true
        }));
      }
      if (masaIndex === 0 && udayaTithi === 4) {
        festivals.push(createFestival("Chaitra Navratri Chaturthi", "minor", {
          description: "Navratri Day 4 \u2014 Worship of Maa Kushmanda"
        }));
      }
      if (masaIndex === 0 && udayaTithi === 5) {
        festivals.push(createFestival("Chaitra Navratri Panchami", "minor", {
          description: "Navratri Day 5 \u2014 Worship of Maa Skandamata"
        }));
      }
      if (masaIndex === 0 && udayaTithi === 6) {
        festivals.push(createFestival("Chaitra Navratri Shashthi", "minor", {
          description: "Navratri Day 6 \u2014 Worship of Maa Katyayani"
        }));
        festivals.push(createFestival("Yamuna Chhath (Yamuna Jayanti)", "jayanti", {
          description: "Goddess Yamuna descended to Earth",
          regional: ["Brij", "UP"]
        }));
      }
      if (masaIndex === 0 && udayaTithi === 7) {
        festivals.push(createFestival("Chaitra Navratri Saptami", "minor", {
          description: "Navratri Day 7 \u2014 Worship of Maa Kaalratri"
        }));
      }
      if (masaIndex === 0 && udayaTithi === 8) {
        festivals.push(createFestival("Durga Ashtami (Chaitra)", "major", {
          description: "Navratri Day 8 \u2014 Worship of Maa Mahagauri",
          observances: ["Kanya Pujan", "Havan"]
        }));
        festivals.push(createFestival("Annapurna Puja", "minor", {
          description: "Worship of Goddess Annapurna (Parvati as the provider of food) \u2014 prayers for abundance and freedom from hunger",
          regional: ["Varanasi", "Bengal", "UP"],
          observances: ["Anna (cooked rice) offered to deity", "Feeding the poor (Annadana)", "Kashi Vishwanath puja"]
        }));
      }
      if (masaIndex === 0 && udayaTithi === 9) {
        festivals.push(createFestival("Rama Navami", "major", {
          description: "Birth of Lord Rama \u2014 Navratri Day 9",
          observances: ["Rama Katha", "Chariot processions", "Fasting"],
          isFastingDay: true
        }));
      }
      if (masaIndex === 0 && udayaTithi === 15) {
        festivals.push(createFestival("Hanuman Jayanti", "jayanti", {
          description: "Birth of Lord Hanuman",
          observances: ["Hanuman puja", "Sundarkand path"]
        }));
        festivals.push(createFestival("Chaitra Purnima", "minor", {
          description: "Full moon of Chaitra \u2014 Chitragupta worship",
          isFastingDay: true
        }));
      }
      if (masaIndex === 11 && udayaTithi === 23) {
        festivals.push(createFestival("Sheetala Ashtami (Basoda)", "vrat", {
          description: "Worship of Goddess Sheetala for good health; cold food offered",
          isFastingDay: true,
          regional: ["North", "Rajasthan", "UP"]
        }));
      }
      if (masaIndex === 1 && udayaTithi === 3) {
        festivals.push(createFestival("Akshaya Tritiya", "major", {
          description: "Imperishable auspicious day \u2014 new beginnings, charity and gold purchase",
          observances: ["Gold/silver purchases", "Charity", "Pitru tarpan"]
        }));
        festivals.push(createFestival("Parashurama Jayanti", "jayanti", {
          description: "Sixth avatar of Vishnu \u2014 Parashurama's birth anniversary"
        }));
      }
      if (masaIndex === 1 && udayaTithi === 7) {
        festivals.push(createFestival("Ganga Saptami", "minor", {
          description: "Second birth (Punara Janma) of Goddess Ganga",
          observances: ["Ganga puja", "River bathing"]
        }));
      }
      if (masaIndex === 1 && udayaTithi === 9) {
        festivals.push(createFestival("Sita Navami (Janaki Jayanti)", "jayanti", {
          description: "Birth anniversary of Goddess Sita",
          observances: ["Married women observe fast", "Sita-Rama puja"]
        }));
      }
      if (masaIndex === 1 && udayaTithi === 14) {
        festivals.push(createFestival("Narasimha Jayanti", "jayanti", {
          description: "Appearance of Narasimha (man-lion) Avatar of Vishnu",
          observances: ["One-day fast", "Narasimha puja"]
        }));
      }
      if (masaIndex === 1 && udayaTithi === 16) {
        festivals.push(createFestival("Narada Jayanti", "jayanti", {
          description: "Birth anniversary of Devrishi Narada Muni"
        }));
      }
      if (masaIndex === 1 && udayaTithi === 15) {
        festivals.push(createFestival("Buddha Purnima", "major", {
          description: "Birth, Enlightenment and Mahaparinirvana of Gautama Buddha",
          observances: ["Meditation", "Dana (charity)", "Dhamma teachings"]
        }));
        festivals.push(createFestival("Kurma Jayanti", "jayanti", {
          description: "Birth anniversary of Kurma (Tortoise) Avatar of Vishnu"
        }));
        festivals.push(createFestival("Vaishakha Purnima", "minor", {
          description: "Full moon of Vaishakha \u2014 auspicious for bathing and charity",
          isFastingDay: true
        }));
      }
      if (masaIndex === 2 && udayaTithi === 9) {
        festivals.push(createFestival("Mahesh Navami", "minor", {
          description: "Worship of Lord Shiva and Goddess Parvati",
          regional: ["Rajasthan", "North"]
        }));
      }
      if (masaIndex === 2 && udayaTithi === 10) {
        festivals.push(createFestival("Ganga Dussehra", "minor", {
          description: "Descent of Ganga to Earth \u2014 10 sins washed away",
          observances: ["Ganga bathing", "Charity of 10 items"]
        }));
      }
      if (masaIndex === 2 && udayaTithi === 11) {
        festivals.push(createFestival("Gayatri Jayanti (Jyeshtha Shukla)", "jayanti", {
          description: "Minority tradition: Gayatri Jayanti on Jyeshtha Shukla Ekadashi",
          regional: ["Some traditions"]
        }));
      }
      if (masaIndex === 2 && udayaTithi === 15) {
        festivals.push(createFestival("Vat Purnima", "vrat", {
          description: "Married women fast and tie thread around Banyan tree for husband's longevity",
          regional: ["Maharashtra", "Gujarat"],
          isFastingDay: true,
          observances: ["Banyan tree puja", "Savitri-Satyavan story recitation"]
        }));
      }
      if (masaIndex === 1 && udayaTithi === 30) {
        festivals.push(createFestival("Vat Savitri Vrat", "vrat", {
          description: "Married women fast for husband's well-being; Banyan tree circumambulation",
          regional: ["North", "UP", "Bihar", "Rajasthan", "Punjab"],
          isFastingDay: true,
          observances: ["Banyan tree puja", "Savitri-Satyavan story recitation"]
        }));
        festivals.push(createFestival("Shani Jayanti", "jayanti", {
          description: "Birth anniversary of Lord Shani (Saturn)",
          observances: ["Shani puja", "Sesame oil lamp offering"]
        }));
      }
      if (masaIndex === 3 && udayaTithi === 2) {
        festivals.push(createFestival("Jagannath Rathyatra", "major", {
          description: "Annual chariot festival of Lord Jagannath, Balabhadra and Subhadra",
          regional: ["Odisha", "East"],
          observances: ["Chariot procession", "Mahaprasad"]
        }));
      }
      if (masaIndex === 3 && udayaTithi === 11) {
        festivals.push(createFestival("Devshayani Ekadashi", "ekadashi", {
          description: "Lord Vishnu begins cosmic sleep (Yoga Nidra) \u2014 start of Chaturmas",
          isFastingDay: true,
          observances: ["Fasting", "Start of Chaturmas", "No auspicious events for 4 months"]
        }));
      }
      if (masaIndex === 3 && udayaTithi === 15) {
        festivals.push(createFestival("Guru Purnima", "major", {
          description: "Day to honour spiritual and academic teachers; Vyasa Puja",
          observances: ["Guru worship", "Guru Dakshina", "Prayers"]
        }));
        festivals.push(createFestival("Vyasa Puja", "jayanti", {
          description: "Birth anniversary of Sage Veda Vyasa \u2014 compiler of Vedas and Puranas"
        }));
        festivals.push(createFestival("Kokila Vrat", "vrat", {
          description: "Women fast for a happy married life",
          isFastingDay: true,
          regional: ["Maharashtra", "Gujarat"]
        }));
      }
      if (masaIndex === 4 && udayaTithi === 3) {
        festivals.push(createFestival("Hariyali Teej", "vrat", {
          description: "Monsoon festival of greenery, swings and marital happiness",
          regional: ["North", "Rajasthan", "UP"],
          isFastingDay: true,
          observances: ["Swing games", "Songs of Teej", "Shiva-Parvati puja"]
        }));
      }
      if (masaIndex === 4 && udayaTithi === 5) {
        festivals.push(createFestival("Nag Panchami", "minor", {
          description: "Serpent deity worship \u2014 milk and flowers offered to snake idols",
          observances: ["Snake worship", "Milk offering"]
        }));
      }
      if (masaIndex === 4 && udayaTithi === 6) {
        festivals.push(createFestival("Kalki Jayanti", "jayanti", {
          description: "Anticipated birth anniversary of Kalki \u2014 the tenth and future avatar of Vishnu"
        }));
      }
      if (masaIndex === 4 && vara === 1) {
        festivals.push(createFestival("Shravana Somvara", "vrat", {
          description: "Monday fast in the sacred month of Shravana \u2014 Lord Shiva worship; Sawan Somvar",
          isFastingDay: true,
          observances: ["Shiva puja", "Milk abhishek", "Bilva offering", "Rudrashtakam recitation"]
        }));
      }
      if (masaIndex === 4 && udayaTithi >= 8 && udayaTithi <= 15 && vara === 5) {
        festivals.push(createFestival("Varalakshmi Vratam", "vrat", {
          description: "Worship of Goddess Varalakshmi for wealth and prosperity \u2014 observed on the Friday nearest to (and before) Shravana Purnima",
          regional: ["South", "Karnataka", "Andhra", "Tamil Nadu"],
          isFastingDay: true,
          observances: ["Lakshmi puja", "Kalasha worship", "New saree offered"]
        }));
      }
      if (masaIndex === 4 && udayaTithi === 15) {
        festivals.push(createFestival("Raksha Bandhan", "major", {
          description: "Festival celebrating the brother-sister bond",
          observances: ["Rakhi tying", "Sister's prayers for brother", "Gift exchange"]
        }));
        festivals.push(createFestival("Gayatri Jayanti", "jayanti", {
          description: "Manifestation anniversary of Goddess Gayatri (Vedmata)"
        }));
        festivals.push(createFestival("Hayagriva Jayanti", "jayanti", {
          description: "Birth anniversary of Hayagriva \u2014 the horse-headed avatar of Vishnu",
          observances: ["Hayagriva puja", "Vedic recitation"]
        }));
        festivals.push(createFestival("Narali Purnima", "minor", {
          description: "Coconut offering to sea god \u2014 start of fishing season",
          regional: ["Maharashtra", "Konkan", "Goa"]
        }));
        festivals.push(createFestival("Shravana Purnima", "minor", {
          description: "Full moon of Shravana \u2014 Avani Avittam (Upakarma) in South India",
          regional: ["South"],
          observances: ["Upakarma", "Sacred thread change"],
          isFastingDay: true
        }));
      }
      if (masaIndex === 4 && udayaTithi === 18) {
        festivals.push(createFestival("Kajari Teej", "vrat", {
          description: "Third Teej of the season \u2014 Shiva-Parvati worship",
          regional: ["North", "UP", "MP", "Bihar"],
          isFastingDay: true
        }));
      }
      if (masaIndex === 4 && udayaTithi === 24) {
        festivals.push(createFestival("Dahi Handi", "major", {
          description: "Breaking of suspended curd pot \u2014 celebrating Krishna's childhood butter theft",
          regional: ["Maharashtra", "Konkan", "Mumbai"],
          observances: ["Human pyramid (Govinda)", "Singing"]
        }));
      }
      if (masaIndex === 4 && udayaTithi === 23) {
        festivals.push(createFestival("Krishna Janmashtami", "major", {
          description: "Birth of Lord Krishna \u2014 Shravana (Amanta) / Bhadrapada (Purnimanta) Krishna Ashtami.",
          observances: ["Fasting", "Midnight celebrations", "Dahi Handi", "Bhajan Sandhya"],
          isFastingDay: true
        }));
      }
      if (masaIndex === 5 && udayaTithi === 3) {
        festivals.push(createFestival("Hartalika Teej", "vrat", {
          description: "Shiva-Parvati puja for marital bliss \u2014 sandless fast",
          isFastingDay: true,
          observances: ["All-night vigil", "Sand Parvati image worship"]
        }));
        festivals.push(createFestival("Gowri Habba", "vrat", {
          description: "Worship of Goddess Gowri (Parvati) \u2014 eve of Ganesh Chaturthi",
          regional: ["Karnataka", "South"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 4) {
        festivals.push(createFestival("Ganesh Chaturthi", "major", {
          description: "Birth of Lord Ganesha \u2014 10-day festival",
          observances: ["Ganesha idol installation", "Modak offerings", "Aarti", "Visarjan"],
          regional: ["Maharashtra", "Karnataka", "Andhra"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 5) {
        festivals.push(createFestival("Rishi Panchami", "vrat", {
          description: "Worship of Saptarishi (seven sages) \u2014 women observe atonement fast",
          observances: ["Saptarishi puja", "Fasting"]
        }));
        festivals.push(createFestival("Nuakhai Juhar", "major", {
          description: "New harvest festival of western Odisha \u2014 the year's first freshly-reaped rice is offered to the local presiding deity (e.g., Samaleswari) and then tasted by the family; followed by Nuakhai Bhetghat (family reunion)",
          regional: ["Odisha", "Sambalpur", "Jharkhand"],
          observances: ["Offering new rice to deity", "Nuakhai Bhetghat (family reunion)", "Traditional sweets", "Folk songs and dances"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 8) {
        festivals.push(createFestival("Radha Ashtami", "jayanti", {
          description: "Birth anniversary of Goddess Radha \u2014 consort of Krishna",
          observances: ["Radha puja", "Bhajan sandhya"]
        }));
        festivals.push(createFestival("Durva Ashtami", "vrat", {
          description: "Offering Durva (Bermuda grass) to Lord Ganesha",
          observances: ["21 Durva blade offering"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 11) {
        festivals.push(createFestival("Parsva Ekadashi (Parivartini)", "ekadashi", {
          description: "Vishnu turns sides in cosmic sleep (Parsva Parivartana)",
          isFastingDay: true,
          observances: ["Fasting", "Vishnu puja", "Dwadashi parana"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 12) {
        festivals.push(createFestival("Vamana Jayanti", "jayanti", {
          description: "Birth anniversary of Vamana \u2014 the dwarf avatar of Vishnu",
          observances: ["Vamana puja", "Daana (charity)"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 14) {
        festivals.push(createFestival("Anant Chaturdashi", "major", {
          description: "Worship of Ananta (Vishnu) \u2014 Anant Vrat thread tied on wrist",
          observances: ["Ananta puja", "Vrat thread"]
        }));
        festivals.push(createFestival("Ganesh Visarjan", "major", {
          description: "Immersion of Ganesha idols on the 10th day",
          observances: ["Procession", "Immersion in water body"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 15) {
        festivals.push(createFestival("Purnima Shraddha", "minor", {
          description: "First day of Pitru Paksha \u2014 Purnima Shraddha for ancestors"
        }));
      }
      if (masaIndex === 5 && udayaTithi === 30) {
        festivals.push(createFestival("Sarva Pitru Amavasya (Mahalaya)", "major", {
          description: "Last and most important day of Pitru Paksha \u2014 all ancestor worship",
          observances: ["Tarpan", "Pinda Daan", "Brahmin bhojan"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 1) {
        festivals.push(createFestival("Navaratri Ghatasthapana", "major", {
          description: "Sharad Navaratri Day 1 \u2014 Worship of Maa Shailputri; Kalash installation",
          observances: ["Kalash sthapana", "Fasting begins", "Akhand Jyot"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 2) {
        festivals.push(createFestival("Navaratri Dwitiya", "minor", {
          description: "Navaratri Day 2 \u2014 Worship of Maa Brahmacharini"
        }));
      }
      if (masaIndex === 6 && udayaTithi === 3) {
        festivals.push(createFestival("Navaratri Tritiya", "minor", {
          description: "Navaratri Day 3 \u2014 Worship of Maa Chandraghanta"
        }));
      }
      if (masaIndex === 6 && udayaTithi === 4) {
        festivals.push(createFestival("Navaratri Chaturthi", "minor", {
          description: "Navaratri Day 4 \u2014 Worship of Maa Kushmanda"
        }));
      }
      if (masaIndex === 6 && udayaTithi === 5) {
        festivals.push(createFestival("Navaratri Panchami", "minor", {
          description: "Navaratri Day 5 \u2014 Worship of Maa Skandamata"
        }));
        festivals.push(createFestival("Upang Lalita Vrat", "vrat", {
          description: "Worship of Goddess Lalita Devi on Navaratri Day 5"
        }));
      }
      if (masaIndex === 6 && udayaTithi === 6) {
        festivals.push(createFestival("Navaratri Shashthi", "minor", {
          description: "Navaratri Day 6 \u2014 Worship of Maa Katyayani"
        }));
      }
      if (masaIndex === 6 && udayaTithi === 7) {
        festivals.push(createFestival("Navaratri Saptami", "minor", {
          description: "Navaratri Day 7 \u2014 Worship of Maa Kaalratri"
        }));
      }
      if (masaIndex === 6 && udayaTithi === 8) {
        festivals.push(createFestival("Durga Ashtami (Maha Ashtami)", "major", {
          description: "Navaratri Day 8 \u2014 Worship of Maa Mahagauri",
          observances: ["Durga puja", "Kumari puja", "Sandhi puja at Ashtami-Navami junction"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 9) {
        festivals.push(createFestival("Maha Navami", "major", {
          description: "Navaratri Day 9 \u2014 Worship of Maa Siddhidatri",
          observances: ["Durga worship", "Ayudha puja", "Kanya Pujan"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 10) {
        festivals.push(createFestival("Vijaya Dashami (Dussehra)", "major", {
          description: "Victory of good over evil \u2014 Rama's victory over Ravana",
          observances: ["Ravana effigy burning", "Shami tree worship", "Shaastra puja"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 15) {
        festivals.push(createFestival("Sharad Purnima", "major", {
          description: "Full harvest moon \u2014 Goddess Lakshmi descends; Kheer left in moonlight",
          observances: ["Moonlight kheer offering", "River bathing"]
        }));
        festivals.push(createFestival("Valmiki Jayanti", "jayanti", {
          description: "Birth anniversary of Maharishi Valmiki \u2014 author of Ramayana",
          observances: ["Valmiki puja", "Ramayan recitation"]
        }));
        festivals.push(createFestival("Kojagara Puja", "minor", {
          description: "Night vigil for Lakshmi worship \u2014 'Who is awake?' (Ko Jagara)",
          regional: ["Bengal", "Odisha", "East"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 19) {
        festivals.push(createFestival("Karwa Chauth", "vrat", {
          description: "Married women fast from sunrise to moonrise for husband's long life",
          isFastingDay: true,
          regional: ["North", "UP", "Punjab", "Rajasthan", "Delhi"],
          observances: ["Sunrise-to-moonrise fast", "Moon sighting through sieve"]
        }));
      }
      if (masaIndex === 5 && udayaTithi === 23) {
        festivals.push(createFestival("Jivitputrika Vrat (Jitiya)", "vrat", {
          description: "Mothers observe nirjala (waterless) fast for children's well-being",
          regional: ["Bihar", "Jharkhand", "UP", "Nepal"],
          isFastingDay: true,
          observances: ["Nirjala fast", "Jivitputrika story recitation"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 28) {
        festivals.push(createFestival("Dhanteras (Dhanatrayodashi)", "major", {
          description: "Festival of wealth and health \u2014 Lakshmi and Dhanvantari worship",
          observances: ["Gold/silver/utensil purchase", "Lakshmi puja", "Yama Deepak outside home"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 29) {
        festivals.push(createFestival("Naraka Chaturdashi (Choti Diwali)", "major", {
          description: "Celebration of Krishna's victory over demon Narakasura",
          observances: ["Abhyanga snan (oil bath) before sunrise", "Lamps lit"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 30) {
        festivals.push(createFestival("Diwali (Lakshmi Puja)", "major", {
          description: "Festival of Lights \u2014 Lakshmi-Ganesha puja on Kartika Amavasya",
          observances: ["Lakshmi-Ganesha puja", "Fireworks", "Diyas", "Sweets exchange", "Gambling tradition"]
        }));
        festivals.push(createFestival("Kali Puja (Shyama Puja)", "major", {
          description: "Worship of Goddess Kali (Shyama) on the darkest night of Ashwina/Kartika Amavasya \u2014 in Bengal this is the paramount festival, observed with large public pandals and all-night worship",
          regional: ["Bengal", "Odisha", "Assam", "Tripura"],
          observances: ["Night-long Kali puja", "Pandal celebrations", "Red hibiscus and lamp offerings", "Tantra puja", "Bhog prasad"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 1) {
        festivals.push(createFestival("Govardhan Puja", "major", {
          description: "Worship of Govardhan Hill \u2014 Krishna lifted it to protect Braj from Indra's wrath",
          observances: ["Annakut (mountain of food offered)", "Cow worship"]
        }));
        festivals.push(createFestival("Bali Pratipada", "major", {
          description: "King Bali's return from netherworld; New Year in some regions",
          regional: ["Maharashtra", "Karnataka", "South"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 2) {
        festivals.push(createFestival("Bhai Dooj (Yama Dwitiya)", "major", {
          description: "Sister-brother bond celebration \u2014 Yama visits sister Yamuna",
          observances: ["Tilak ceremony", "Sister's prayers for brother", "Gift exchange"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 4) {
        festivals.push(createFestival("Karva Chauth (Kartik)", "vrat", {
          description: "Regional variant: some communities observe Karva Chauth in Kartika Shukla",
          regional: ["Some North traditions"],
          isFastingDay: true
        }));
      }
      if (masaIndex === 7 && udayaTithi === 4) {
        festivals.push(createFestival("Chhath Puja \u2014 Nahay Khay (Day 1)", "major", {
          description: "First day of Chhath Puja \u2014 purification bath in a holy river followed by one complete, pure meal. Marks the beginning of the rigorous four-day Sun (Chhathi Maiya / Surya) worship vow.",
          regional: ["Bihar", "Jharkhand", "UP", "Nepal"],
          isFastingDay: false,
          observances: ["Holy bath (Nahay)", "Single pure meal cooked in earthen pots (Khay)", "No onion, garlic or non-veg", "River-side prayers"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 5) {
        festivals.push(createFestival("Chhath Puja \u2014 Kharna (Day 2)", "major", {
          description: "Second day of Chhath Puja \u2014 all-day Nirjala (waterless) fast. At sunset devotees make kheer (rice pudding) with jaggery as prasad, offer it to the Sun, then eat briefly. The gruelling 36-hour waterless fast to Usha Arghya then begins.",
          regional: ["Bihar", "Jharkhand", "UP", "Nepal"],
          isFastingDay: true,
          observances: ["All-day Nirjala fast", "Evening kheer-banana prasad", "Sunset puja", "36-hour waterless fast begins"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 6) {
        festivals.push(createFestival("Chhath Puja \u2014 Sandhya Arghya (Day 3)", "major", {
          description: "Third and principal day of Chhath Puja \u2014 at sunset, devotees (still fasting) stand waist-deep in a river and offer the first Arghya (water oblation) to the setting Sun. The most attended gathering of the festival; bamboo baskets of fruit, sugarcane and Thekua are offered.",
          regional: ["Bihar", "Jharkhand", "UP", "Nepal"],
          isFastingDay: true,
          observances: ["Sunset Arghya at river", "Bamboo baskets of fruit, sugarcane, coconut", "Thekua (traditional sweet)", "Diyas floated on river", "Continued Nirjala fast"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 6) {
        festivals.push(createFestival("Skanda Sashti (Kanda Sashti)", "major", {
          description: "Six-day fast culminating in Lord Murugan's victory over demon Soorapadman (Soorasamharam)",
          regional: ["South", "Tamil Nadu", "Kerala", "Sri Lanka"],
          isFastingDay: true,
          observances: ["6-day fast", "Kavadi", "Vel worship", "Soorasamharam re-enactment"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 7) {
        festivals.push(createFestival("Chhath Puja \u2014 Usha Arghya (Day 4)", "major", {
          description: "Fourth and final day of Chhath Puja \u2014 before dawn, devotees return to the river and offer the second Arghya (Usha Arghya) to the rising Sun. After the Sun appears above the horizon the 36-hour Nirjala fast is broken with Chhath prasad. The festival concludes with great celebration.",
          regional: ["Bihar", "Jharkhand", "UP", "Nepal"],
          isFastingDay: true,
          observances: ["Pre-dawn river gathering", "Sunrise Arghya (Usha Arghya)", "Breaking 36-hour Nirjala fast", "Chhath prasad distribution", "Festival concludes"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 8) {
        festivals.push(createFestival("Gopashtami", "minor", {
          description: "Krishna formally becomes a cowherd; cow and cowherd worship",
          regional: ["Brij", "North"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 9) {
        festivals.push(createFestival("Akshaya Navami (Amla Navami)", "minor", {
          description: "Worship of Amla (Indian gooseberry) tree \u2014 Vishnu resides in it this day",
          observances: ["Amla tree circumambulation", "Food cooked under tree"]
        }));
        festivals.push(createFestival("Jagaddhatri Puja", "major", {
          description: "Worship of Goddess Jagaddhatri \u2014 Durga as Sustainer of the World; elaborate 3-day celebration in Chandannagar and Krishnanagar (West Bengal) with decorated pandals and idol processions",
          regional: ["Bengal", "Chandannagar", "Krishnanagar"],
          observances: ["3-day pandal celebrations", "Jagaddhatri idol procession", "Dhunuchi dance", "Pushpanjali", "Immersion on Ekadashi"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 10) {
        festivals.push(createFestival("Kansa Vadh", "minor", {
          description: "Commemoration of Krishna slaying the demon king Kansa"
        }));
      }
      if (masaIndex === 7 && udayaTithi === 11) {
        festivals.push(createFestival("Devutthana Ekadashi (Prabodhini)", "ekadashi", {
          description: "Lord Vishnu wakes from cosmic sleep \u2014 end of Chaturmas; auspicious season begins",
          isFastingDay: true,
          observances: ["Fasting", "End of Chaturmas", "Tulsi Vivah performed", "Weddings resume"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 12) {
        festivals.push(createFestival("Tulasi Vivah", "minor", {
          description: "Ceremonial marriage of Tulasi plant with Lord Vishnu (Shaligram)",
          observances: ["Tulasi-Shaligram puja", "Wedding rituals", "Sugarcane canopy"]
        }));
      }
      if (masaIndex === 6 && udayaTithi === 23) {
        festivals.push(createFestival("Ahoi Ashtami", "vrat", {
          description: "Mothers fast from sunrise to starrise for children's well-being",
          regional: ["North", "UP", "Rajasthan", "Punjab", "Delhi"],
          isFastingDay: true,
          observances: ["Starrise-time puja", "Ahoi Mata story recitation"]
        }));
      }
      if (masaIndex === 7 && udayaTithi === 15) {
        festivals.push(createFestival("Kartik Purnima", "major", {
          description: "Full moon of Kartika \u2014 holy river bathing (Kartik Snan), Deepdan, and Pushkar Fair",
          observances: ["River bathing at Varanasi", "Diyas on river", "Boat puja", "Pushkar Fair"]
        }));
        festivals.push(createFestival("Dev Diwali", "major", {
          description: "Gods celebrate Diwali \u2014 Tripura Nasini (Shiva destroys Tripura); grand lamp festival at Varanasi ghats",
          observances: ["Deepotsav at Varanasi ghats", "Maha Aarti", "Diyas on river"]
        }));
        festivals.push(createFestival("Guru Nanak Jayanti (Gurpurab)", "major", {
          description: "Birth anniversary of Guru Nanak Dev Ji (1469 CE) \u2014 founder of Sikhism; the most sacred Sikh festival; observed on Kartika Purnima across the Sikh world",
          regional: ["Sikh", "Punjab", "Haryana", "Global diaspora"],
          observances: ["Akhand Path (48-hour continuous Guru Granth Sahib reading)", "Nagar Kirtan procession", "Langar (community feast)", "Prabhat Pheri (pre-dawn kirtan walks)"]
        }));
        festivals.push(createFestival("Boita Bandana", "minor", {
          description: "Odia maritime heritage festival on Kartika Purnima \u2014 miniature boats (boita) of banana stem or paper are floated on rivers at dawn, commemorating ancient Odia merchant sea voyages to Bali and Southeast Asia",
          regional: ["Odisha"],
          observances: ["Pre-dawn floating of miniature boita (boats)", "River-side offering", "Traditional Odia songs", "Community gathering"]
        }));
      }
      if (masaIndex === 8 && udayaTithi === 1) {
        festivals.push(createFestival("Margashirsha Shukla Pratipada", "minor", {
          description: "Lord Krishna's favourite month begins (BG 10.35)"
        }));
      }
      if (masaIndex === 8 && vara === 4) {
        festivals.push(createFestival("Margashirsha Guruvara", "vrat", {
          description: "Thursday fast in Margashirsha \u2014 Goddess Lakshmi worship; Vaibhav Lakshmi Vrat",
          regional: ["Maharashtra", "Gujarat", "North"],
          isFastingDay: true,
          observances: ["Lakshmi puja", "Yellow flowers offered", "Vaibhav Lakshmi Katha", "Satyanarayana Katha"]
        }));
      }
      if (masaIndex === 8 && udayaTithi === 5) {
        festivals.push(createFestival("Vivah Panchami", "minor", {
          description: "Divine marriage anniversary of Lord Rama and Goddess Sita",
          observances: ["Rama-Sita wedding re-enactment", "Bhajan"]
        }));
      }
      if (masaIndex === 8 && udayaTithi === 11) {
        festivals.push(createFestival("Gita Jayanti", "minor", {
          description: "Anniversary of Lord Krishna's Bhagavad Gita discourse to Arjuna",
          observances: ["Gita recitation", "Gita Yajna", "Gita distribution"]
        }));
      }
      if (masaIndex === 8 && udayaTithi === 15) {
        festivals.push(createFestival("Dattatreya Jayanti", "jayanti", {
          description: "Birth anniversary of Lord Dattatreya \u2014 combined avatar of Brahma, Vishnu, Shiva",
          observances: ["Dattatreya puja", "All-night bhajan"]
        }));
        festivals.push(createFestival("Annapurna Jayanti", "jayanti", {
          description: "Birthday of Goddess Annapurna \u2014 goddess of food and nourishment"
        }));
      }
      if (masaIndex === 7 && udayaTithi === 23) {
        festivals.push(createFestival("Kalabhairav Jayanti", "jayanti", {
          description: "Birth of Lord Kalabhairava \u2014 fierce form of Shiva, guardian of Kashi",
          observances: ["Night puja", "Bhairav ashtami fast"]
        }));
      }
      if (masaIndex === 9 && udayaTithi === 6) {
        festivals.push(createFestival("Skanda Sashti", "vrat", {
          description: "Monthly Shukla Shashthi worship of Lord Murugan (Skanda/Kartikeya). The principal Skanda Sashti is Kartika Shukla Shashthi (Kanda Sashti).",
          regional: ["South", "Tamil Nadu", "Kerala"],
          isFastingDay: true,
          observances: ["Murugan puja", "Vel worship"]
        }));
      }
      if (masaIndex === 9 && udayaTithi === 8) {
        festivals.push(createFestival("Banada Ashtami", "vrat", {
          description: "Shakambhari Navratri observance \u2014 Goddess Shakambhari worship",
          regional: ["Rajasthan", "North"]
        }));
      }
      if (masaIndex === 9 && udayaTithi === 11) {
        festivals.push(createFestival("Pausha Putrada Ekadashi", "ekadashi", {
          description: "Ekadashi for those wishing for progeny \u2014 Vishnu worship",
          isFastingDay: true,
          observances: ["Fasting", "Vishnu worship", "Satyanarayan Katha"]
        }));
      }
      if (masaIndex === 9 && udayaTithi === 15) {
        festivals.push(createFestival("Pausha Purnima", "minor", {
          description: "Sacred bathing day \u2014 start of month-long Magha mela bathing",
          isFastingDay: true
        }));
        festivals.push(createFestival("Shakambhari Purnima", "jayanti", {
          description: "End of Shakambari Navratri \u2014 Goddess Shakambhari (vegetable goddess) worship"
        }));
      }
      if (masaIndex === 10 && udayaTithi === 1) {
        festivals.push(createFestival("Magha Gupta Navratri Begins", "minor", {
          description: "Start of Magha Gupta Navratri \u2014 hidden Navratri for Tantric practice"
        }));
      }
      if (masaIndex === 10 && udayaTithi === 5) {
        festivals.push(createFestival("Vasant Panchami (Shri Panchami)", "major", {
          description: "Arrival of spring \u2014 Goddess Saraswati worship; yellow-clad celebrations",
          observances: ["Saraswati puja", "Yellow clothes worn", "Books/instruments worshipped", "Kite flying in Punjab"]
        }));
      }
      if (masaIndex === 10 && udayaTithi === 7) {
        festivals.push(createFestival("Ratha Saptami", "minor", {
          description: "Sun god's chariot turns northward \u2014 Surya's seven-horse chariot worship",
          observances: ["Surya puja", "Ayilyam leaves bath", "108 Surya Namaskara"]
        }));
      }
      if (masaIndex === 10 && udayaTithi === 8) {
        festivals.push(createFestival("Bhishma Ashtami", "minor", {
          description: "Death anniversary of Bhishma Pitamaha \u2014 tarpan offered for paternal lineage",
          observances: ["Bhishma tarpan", "Pitru shraddha"]
        }));
      }
      if (masaIndex === 10 && udayaTithi === 13 && vara === 0) {
        festivals.push(createFestival("Maghi (approx.)", "minor", {
          description: "Punjabi Maghi \u2014 traditionally on Makar Sankranti (solar). Lunar tithi 13 + Sunday is an approximation; prefer the solar festival entry.",
          regional: ["Punjab", "North"],
          observances: ["Sacred bathing at Muktsar", "Prayers"]
        }));
      }
      if (masaIndex === 10 && udayaTithi === 15) {
        festivals.push(createFestival("Magha Purnima", "minor", {
          description: "Most sacred bathing day of Magha mela \u2014 charity and fast",
          isFastingDay: true,
          observances: ["Sangam snan", "Charity", "Lamp offering"]
        }));
        festivals.push(createFestival("Thai Pusam", "major", {
          description: "Worship of Lord Murugan (Skanda) \u2014 Kavadi festival",
          regional: ["South", "Tamil Nadu", "Malaysia", "Singapore"],
          observances: ["Kavadi Attam", "Vel worship", "Piercing rituals"]
        }));
      }
      if (masaIndex === 9 && udayaTithi === 19) {
        festivals.push(createFestival("Sakat Chauth (Sankashti)", "vrat", {
          description: "Ganesha worship for removing obstacles \u2014 Tilkuta (sesame-jaggery) offered",
          isFastingDay: true,
          observances: ["Moonrise-time Ganesha puja", "Fasting until moonrise", "Sesame-jaggery offering"]
        }));
      }
      if (masaIndex === 9 && udayaTithi === 30) {
        festivals.push(createFestival("Mauni Amavasya", "minor", {
          description: "Day of silence \u2014 most auspicious bathing day of Magh Mela; mauna (silence) vow kept",
          observances: ["Mauna vrat (silence)", "Sangam snan", "Charity"]
        }));
      }
      if (masaIndex === 11 && udayaTithi === 2) {
        festivals.push(createFestival("Phulera Dooj", "minor", {
          description: "Start of Holi festivities \u2014 flower offerings at Krishna temples; only auspicious day of Phalguna",
          observances: ["Flower play at temples", "Phag songs"]
        }));
      }
      if (masaIndex === 11 && udayaTithi === 8) {
        festivals.push(createFestival("Holashtak Begins", "minor", {
          description: "Eight inauspicious days before Holi begin on Phalguna Shukla Ashtami",
          observances: ["No auspicious events (weddings, mundan etc.) for 8 days"]
        }));
      }
      if (masaIndex === 11 && udayaTithi === 11) {
        festivals.push(createFestival("Amalaki Ekadashi", "ekadashi", {
          description: "Worship of Amla tree and Lord Vishnu \u2014 very auspicious Ekadashi",
          isFastingDay: true,
          observances: ["Fasting", "Amla tree puja", "Vishnu worship", "Charity"]
        }));
      }
      if (masaIndex === 11 && udayaTithi === 15) {
        festivals.push(createFestival("Holika Dahan", "major", {
          description: "Bonfire night \u2014 burning of demoness Holika; triumph of devotion over evil",
          observances: ["Bonfire", "Pradakshina (circumambulation)", "Prayers"]
        }));
        festivals.push(createFestival("Dol Yatra (Dol Purnima)", "major", {
          description: "Bengali and Odia festival \u2014 deities of Krishna and Radha placed on flower-decorated swings (dol) and processioned through streets; coloured powder sprinkled; the deity-centred counterpart of Holi",
          regional: ["Bengal", "Odisha", "Assam"],
          observances: ["Dol (swing) processional", "Abir (coloured powder) play", "Kirtan", "Floral decoration of deity"]
        }));
      }
      if (masaIndex === 11 && udayaTithi === 16) {
        festivals.push(createFestival("Holi (Rangwali / Dhulandi)", "major", {
          description: "Festival of colors \u2014 celebrated on Krishna Pratipada, day after Holika Dahan",
          observances: ["Gulal (dry color)", "Pichkari (water guns)", "Bhang", "Community celebrations"]
        }));
        festivals.push(createFestival("Hola Mohalla", "major", {
          description: "Sikh festival established by Guru Gobind Singh Ji \u2014 celebrated the day after Holi at Anandpur Sahib; features mock military battles, martial arts (gatka), kirtan, and langar",
          regional: ["Punjab", "Sikh", "Anandpur Sahib"],
          observances: ["Gatka (Sikh martial arts)", "Kirtan and poetry", "Langar (community meal)", "Processions", "Nagar Kirtan"]
        }));
      }
      if (masaIndex === 11 && udayaTithi === 20) {
        festivals.push(createFestival("Ranga Panchami", "minor", {
          description: "Holi with dry colors (gulal) \u2014 celebrated 5 days after Holi in Deccan",
          regional: ["Maharashtra", "MP", "Deccan"]
        }));
      }
      if (udayaTithi === 4) {
        festivals.push(createFestival("Vinayaka Chaturthi", "vrat", {
          description: "Monthly Shukla Chaturthi Ganesha worship",
          observances: ["Ganesha puja", "Modak offering"]
        }));
      }
      if (udayaTithi === 19) {
        festivals.push(createFestival("Sankashti Chaturthi", "vrat", {
          description: "Monthly Ganesha worship for removing obstacles \u2014 fast until moonrise",
          isFastingDay: true,
          observances: ["Moonrise-time puja", "Fasting until moonrise"]
        }));
      }
      if (udayaTithi === 15) {
        festivals.push(createFestival("Purnima", "minor", {
          description: "Full Moon \u2014 auspicious for charity, Satyanarayan puja and river bathing",
          isFastingDay: true,
          observances: ["Satyanarayan Puja", "River bathing", "Lamp offering"]
        }));
      }
      if (udayaTithi === 30) {
        festivals.push(createFestival("Amavasya", "minor", {
          description: "New Moon \u2014 ancestral prayers and Pitru Tarpan",
          observances: ["Pitru Tarpan", "Ancestor remembrance", "Shradh"]
        }));
      }
      if (udayaTithi === 29 && masaIndex !== 10) {
        festivals.push(createFestival("Masik Shivaratri", "vrat", {
          description: "Monthly Shiva worship night \u2014 fast and evening puja",
          isFastingDay: true,
          observances: ["Night vigil", "Shiva puja", "Rudrabhishek"]
        }));
      }
      if (udayaTithi === 11 || udayaTithi === 26) {
        const ekadashiName = (0, ekadashi_names_1.getEkadashiName)(masaIndex, paksha, isAdhika);
        if (!festivals.some((f) => f.category === "ekadashi")) {
          festivals.push(createFestival(ekadashiName, "ekadashi", {
            isFastingDay: true,
            observances: ["Fasting", "Vishnu worship", "Tulasi puja", "Dwadashi parana"]
          }));
        }
      }
      if (udayaTithi === 13 || udayaTithi === 28) {
        const pradoshamType = udayaTithi === 13 ? "Shukla" : "Krishna";
        festivals.push(createFestival(`Pradosham (${pradoshamType})`, "pradosham", {
          description: "Auspicious twilight window (Pradosh Kala) for Shiva worship",
          observances: ["Evening Shiva puja", "Pradosh Vrat", "Shiva Tandava path"]
        }));
      }
      return festivals;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/day-series.js
var require_day_series = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/day-series.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NoSunriseError = exports.DaySeries = exports.ARUNODAYA_MS = void 0;
    exports.tithiDiff = tithiDiff;
    exports.getNakshatraAtTime = getNakshatraAtTime;
    exports.getTithiBounds = getTithiBounds;
    exports.getNakshatraEnd = getNakshatraEnd;
    var astronomy_engine_1 = require_astronomy();
    var rise_set_1 = require_rise_set();
    var udaya_tithi_1 = require_udaya_tithi();
    var ayanamsa_1 = require_ayanamsa2();
    var nakshatra_1 = require_nakshatra();
    var astro_utils_1 = require_astro_utils();
    var timezone_1 = require_timezone();
    exports.ARUNODAYA_MS = 96 * 60 * 1e3;
    var HOUR_MS = 36e5;
    function tithiDiff(t, target) {
      return (t - target + 45) % 30 - 15;
    }
    function getNakshatraAtTime(time, ayanamsa = "Lahiri") {
      const moonTrop = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, time, true)).elon;
      return (0, nakshatra_1.getNakshatra)((moonTrop - (0, ayanamsa_1.getAyanamsaBySystem)(time, ayanamsa) + 360) % 360);
    }
    function findChange(f, value, lo, hi) {
      while (hi - lo > 3e4) {
        const mid = Math.floor((lo + hi) / 2);
        if (f(new Date(mid)) === value)
          lo = mid;
        else
          hi = mid;
      }
      return new Date(Math.round((lo + hi) / 2));
    }
    function getTithiBounds(time) {
      const tithi = (0, udaya_tithi_1.getTithiAtTime)(time);
      const t = time.getTime();
      const end = findChange(udaya_tithi_1.getTithiAtTime, tithi, t, t + 28 * HOUR_MS);
      let lo = t - 28 * HOUR_MS;
      let hi = t;
      while (hi - lo > 3e4) {
        const mid = Math.floor((lo + hi) / 2);
        if ((0, udaya_tithi_1.getTithiAtTime)(new Date(mid)) === tithi)
          hi = mid;
        else
          lo = mid;
      }
      return { tithi, start: new Date(Math.round((lo + hi) / 2)), end };
    }
    function getNakshatraEnd(time, ayanamsa = "Lahiri") {
      const f = (d) => getNakshatraAtTime(d, ayanamsa);
      const nak = f(time);
      return findChange(f, nak, time.getTime(), time.getTime() + 30 * HOUR_MS);
    }
    var CivilDayImpl = class {
      constructor(day, sunrise, sunset, noon, ayanamsa = "Lahiri") {
        this.day = day;
        this.sunrise = sunrise;
        this.sunset = sunset;
        this.noon = noon;
        this.ayanamsa = ayanamsa;
      }
      get sunriseTithi() {
        return this._rt ?? (this._rt = (0, udaya_tithi_1.getTithiAtTime)(this.sunrise));
      }
      get arunodayaTithi() {
        return this._at ?? (this._at = (0, udaya_tithi_1.getTithiAtTime)(new Date(this.sunrise.getTime() - exports.ARUNODAYA_MS)));
      }
      get sunsetTithi() {
        return this._st ?? (this._st = (0, udaya_tithi_1.getTithiAtTime)(this.sunset));
      }
      get sunriseNakshatra() {
        return this._nak ?? (this._nak = getNakshatraAtTime(this.sunrise, this.ayanamsa));
      }
      get weekday() {
        return (this.day % 7 + 7 + 4) % 7;
      }
      // day 0 = 1970-01-01 (Thursday)
    };
    var CACHE = /* @__PURE__ */ new Map();
    var CACHE_LIMIT = 5e3;
    var DaySeries = class {
      constructor(observer, zone, sunriseMode = "astronomical", ayanamsa = "Lahiri", sunLimb) {
        this.observer = observer;
        this.zone = zone;
        this.sunriseMode = sunriseMode;
        this.ayanamsa = ayanamsa;
        this.sunLimb = sunLimb;
      }
      /** Local day number containing the instant `t`. */
      dayNumber(t) {
        return (0, astro_utils_1.civilDateMs)(t, this.zone) / astro_utils_1.MS_PER_DAY;
      }
      localNoon(n) {
        if (typeof this.zone === "number")
          return new Date(n * astro_utils_1.MS_PER_DAY - this.zone * 6e4 + astro_utils_1.MS_PER_DAY / 2);
        const d = new Date(n * astro_utils_1.MS_PER_DAY);
        return (0, timezone_1.zonedTimeToUtc)({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: 12 }, this.zone);
      }
      /** Facts for local day `n`, or null if the Sun does not rise/set (polar day/night). */
      get(n) {
        const o = this.observer;
        const key = `${o.latitude},${o.longitude},${o.height},${this.zone},${this.sunriseMode},${this.sunLimb},${this.ayanamsa},${n}`;
        if (CACHE.has(key))
          return CACHE.get(key);
        const noon = this.localNoon(n);
        const zone = typeof this.zone === "string" ? { timeZone: this.zone } : { timezoneOffset: this.zone };
        const opts = { ...zone, sunriseMode: this.sunriseMode, sunLimb: this.sunLimb };
        const sr = (0, rise_set_1.getSunrise)(noon, o, opts);
        const ss = (0, rise_set_1.getSunset)(noon, o, opts);
        const value = sr && ss && ss > sr ? new CivilDayImpl(n, sr, ss, noon, this.ayanamsa) : null;
        if (CACHE.size >= CACHE_LIMIT)
          CACHE.clear();
        CACHE.set(key, value);
        return value;
      }
      /** Like get(), but throws a sentinel that resolvers catch to fall back. */
      req(n) {
        const d = this.get(n);
        if (!d)
          throw new NoSunriseError();
        return d;
      }
      /** Hindu midnight of day n (midpoint of its sunset and the next sunrise). */
      midnight(n) {
        const ss = this.req(n).sunset.getTime();
        const nextSr = this.req(n + 1).sunrise.getTime();
        return new Date((ss + nextSr) / 2);
      }
    };
    exports.DaySeries = DaySeries;
    var NoSunriseError = class extends Error {
      constructor() {
        super("No sunrise/sunset for a required day");
      }
    };
    exports.NoSunriseError = NoSunriseError;
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/detect-nakshatra.js
var require_detect_nakshatra = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/detect-nakshatra.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getNakshatraBasedFestivals = getNakshatraBasedFestivals;
    var astro_utils_1 = require_astro_utils();
    var udaya_tithi_1 = require_udaya_tithi();
    var day_series_1 = require_day_series();
    function nakshatraWindow(series, sunrise, target) {
      const step = astro_utils_1.MS_PER_DAY / 2;
      const anchor = Math.floor(+sunrise / step) * step;
      for (let t = anchor - 3 * step; t <= anchor + 3 * step; t += step) {
        if ((0, day_series_1.getNakshatraAtTime)(new Date(t), series.ayanamsa) !== target)
          continue;
        const start = +(0, day_series_1.getNakshatraEnd)(new Date(t - step), series.ayanamsa);
        const end = +(0, day_series_1.getNakshatraEnd)(new Date(t), series.ayanamsa);
        return { start, end };
      }
    }
    function getNakshatraBasedFestivals(moonNak, sunRashi, udayaTithi, date, festivals, series, today) {
      const target = sunRashi === 4 ? 21 : sunRashi === 7 ? 2 : -1;
      if (target < 0 || moonNak > target || moonNak < target - 2)
        return;
      const day = series.get(today);
      const window2 = day && nakshatraWindow(series, day.sunrise, target);
      let isMahadeepam = udayaTithi === 15;
      let reason = "at sunrise (no sunset available)";
      if (window2) {
        const { start, end } = window2;
        let selected;
        let sunriseDay;
        let best = 0;
        for (let n = series.dayNumber(new Date(start)); n <= series.dayNumber(new Date(end)); n++) {
          const d = series.get(n);
          if (!d)
            continue;
          const sr = +d.sunrise, ss = +d.sunset;
          if (target === 21) {
            const overlap = Math.min(end, (sr + ss) / 2) - Math.max(start, sr);
            if (overlap > best) {
              best = overlap;
              selected = n;
            }
          } else {
            if (start <= ss && ss < end)
              selected ?? (selected = n);
            if (start <= sr && sr < end)
              sunriseDay ?? (sunriseDay = n);
          }
        }
        if ((selected ?? sunriseDay) !== today)
          return;
        if (target === 21) {
          reason = "with the greatest Purvahna (morning) overlap";
        } else {
          reason = selected !== void 0 ? "at sunset" : "at sunrise (Krittika skips sunset)";
          isMahadeepam = (0, udaya_tithi_1.getTithiAtTime)(new Date(start)) <= 15 && (0, udaya_tithi_1.getTithiAtTime)(new Date(end - 1)) >= 15;
        }
      } else if (moonNak !== target)
        return;
      if (target === 21) {
        if (!festivals.some((f) => f.name === "Onam (Thiruvonam)")) {
          festivals.push({
            name: "Onam (Thiruvonam)",
            type: "single",
            category: "major",
            date,
            description: "Kerala harvest festival \u2014 Moon in Shravana (Thiruvonam) nakshatra in Chingam (Leo solar month). Thiruvonam is Day 10, the main day of the 10-day Onam celebration.",
            regional: ["Kerala", "Malayalam"],
            observances: ["Pookalam (flower carpet)", "Onam Sadhya (feast)", "Vallamkali (boat race)", "Pulikali", "Thiruvathira Kali"],
            isFastingDay: false,
            reason: `Moon in Shravana (Thiruvonam) nakshatra ${reason} while the Sun is in Simha (Chingam)`
          });
        }
      }
      if (target === 2) {
        const name = isMahadeepam ? "Karthigai Deepam (Mahadeepam)" : "Karthigai Deepam";
        if (!festivals.some((f) => f.name === name)) {
          festivals.push({
            name,
            type: "single",
            category: isMahadeepam ? "major" : "minor",
            date,
            description: isMahadeepam ? "Karthigai Deepam \u2014 Mahadeepam year: Krittika nakshatra + Purnima in Karthigai solar month. Grand fire lit atop Arunachala (Tiruvannamalai), visible 30+ km." : "Karthigai Deepam \u2014 Krittika nakshatra in Karthigai (Scorpio solar month). Lamps lit in homes and temples across Tamil Nadu.",
            regional: ["Tamil Nadu", "South"],
            observances: isMahadeepam ? ["Mahadeepam fire on Arunachala", "Temple lamps", "Home lamps (Karthigai Vilakku)", "Pori urundai (puffed rice balls)", "Pradakshina of Arunachala"] : ["Temple and home lamps", "Karthigai Vilakku", "Pori urundai"],
            isFastingDay: false,
            reason: `Moon in Krittika nakshatra ${reason} while the Sun is in Vrischika (Karthigai)` + (isMahadeepam ? ", with Purnima overlapping Krittika" : "")
          });
        }
      }
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/custom-rules.js
var require_custom_rules = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/custom-rules.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.OBSERVANCE_PROFILES = void 0;
    exports.registerFestivalRule = registerFestivalRule;
    exports.unregisterFestivalRule = unregisterFestivalRule;
    exports.clearFestivalRules = clearFestivalRules;
    exports.getRegisteredFestivalRules = getRegisteredFestivalRules;
    exports.tithiLabel = tithiLabel;
    exports.evaluateCustomRules = evaluateCustomRules;
    exports.filterByRegion = filterByRegion;
    exports.resolveObservanceProfile = resolveObservanceProfile;
    var astronomy_engine_1 = require_astronomy();
    var masa_1 = require_masa2();
    var data_1 = require_data();
    var udaya_tithi_1 = require_udaya_tithi();
    var registry = /* @__PURE__ */ new Map();
    function validateRule(rule) {
      if (!rule || typeof rule.name !== "string" || !rule.name)
        throw new Error("FestivalRule.name is required");
      if (!Number.isInteger(rule.masaIndex) || rule.masaIndex < 0 || rule.masaIndex > 11) {
        throw new Error(`FestivalRule '${rule.name}': masaIndex must be 0\u201311 (amanta, Chaitra = 0)`);
      }
      if (!Number.isInteger(rule.tithi) || rule.tithi < 1 || rule.tithi > 30) {
        throw new Error(`FestivalRule '${rule.name}': tithi must be 1\u201330`);
      }
      if (rule.paksha === "Shukla" && rule.tithi > 15) {
        throw new Error(`FestivalRule '${rule.name}': tithi ${rule.tithi} is a Krishna tithi`);
      }
    }
    function registerFestivalRule(rule) {
      validateRule(rule);
      registry.set(rule.name, { ...rule });
    }
    function unregisterFestivalRule(name) {
      return registry.delete(name);
    }
    function clearFestivalRules() {
      registry.clear();
    }
    function getRegisteredFestivalRules() {
      return [...registry.values()];
    }
    function ruleTithi(rule) {
      return rule.paksha === "Krishna" && rule.tithi <= 15 ? rule.tithi + 15 : rule.tithi;
    }
    function tithiLabel(tithi) {
      const paksha = tithi <= 15 ? "Shukla" : "Krishna";
      const name = tithi === 30 ? "Amavasya" : data_1.tithiNames[tithi - 1];
      return `${paksha} ${name}`;
    }
    function evaluateCustomRules(rules, ctx) {
      const out = [];
      for (const rule of rules) {
        validateRule(rule);
        if (rule.vara !== void 0 && rule.vara !== ctx.vara)
          continue;
        if (rule.nakshatra !== void 0 && rule.nakshatra !== ctx.nakshatra)
          continue;
        const target = ruleTithi(rule);
        const kala = rule.kala ?? "sunrise";
        const kalaOn = (n) => {
          const day = n === ctx.today ? ctx : ctx.series.get(n);
          if (!day || kala === "sunrise")
            return day?.sunrise;
          const sunset = day.sunset ?? ctx.series.get(n)?.sunset;
          if (!sunset || kala === "sunset")
            return sunset;
          return new Date((day.sunrise.getTime() + sunset.getTime()) / 2);
        };
        let at = kalaOn(ctx.today);
        if (!at)
          continue;
        const tithi = (0, udaya_tithi_1.getTithiAtTime)(at);
        let reason;
        if (tithi === target) {
          const second = rule.vriddhiRule === "second";
          const adjacent = kalaOn(ctx.today + (second ? 1 : -1));
          if (adjacent && (0, udaya_tithi_1.getTithiAtTime)(adjacent) === target)
            continue;
          reason = `prevails at ${kala}` + (second ? " (vriddhi: second day)" : "");
        } else {
          if (tithi !== (target === 1 ? 30 : target - 1))
            continue;
          const next = kalaOn(ctx.today + 1);
          if (!next || (0, udaya_tithi_1.getTithiAtTime)(next) !== target % 30 + 1)
            continue;
          at = new Date((at.getTime() + next.getTime()) / 2);
          reason = `is kshaya (touches no ${kala}); observed on the day it occurs`;
        }
        const sun = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, at, true)).elon;
        const moon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, at, true)).elon;
        const masa = (0, masa_1.getMasa)(sun, moon, at, "amanta", ctx.series.ayanamsa);
        if (masa.index !== rule.masaIndex || masa.isAdhika && !rule.adhikaAllowed)
          continue;
        out.push({
          name: rule.name,
          type: "single",
          category: rule.category,
          date: ctx.date,
          tithi: target,
          paksha: target <= 15 ? "Shukla" : "Krishna",
          masa: data_1.masaNames[rule.masaIndex],
          description: rule.description,
          observances: rule.observances,
          regional: rule.regional,
          isFastingDay: rule.isFastingDay,
          reason: `Custom rule: ${tithiLabel(target)} of ${data_1.masaNames[rule.masaIndex]} ${reason}`
        });
      }
      return out;
    }
    function filterByRegion(festivals, regions) {
      const wanted = new Set(regions.map((r) => r.toLowerCase().replace(/\s+/g, "")));
      return festivals.filter((f) => !f.regional || f.regional.length === 0 || f.regional.some((r) => wanted.has(r.toLowerCase().replace(/\s+/g, ""))));
    }
    exports.OBSERVANCE_PROFILES = {
      north_india: { calendarType: "purnimanta", regions: ["North", "UP", "Bihar", "Jharkhand", "Rajasthan", "Punjab", "Haryana", "Delhi", "MP", "Brij", "Varanasi", "Nepal", "Sikh"] },
      maharashtra: { calendarType: "amanta", regions: ["Maharashtra", "Konkan", "Goa", "Mumbai", "Deccan"] },
      gujarat: { calendarType: "amanta", regions: ["Gujarat", "Sindhi", "Rajasthan"] },
      south_india: { calendarType: "amanta", regions: ["South", "Karnataka", "Andhra", "Telangana", "TamilNadu", "Kerala", "Malayalam"] },
      tamil_nadu: { calendarType: "amanta", regions: ["South", "TamilNadu", "Tamil"] },
      kerala: { calendarType: "amanta", regions: ["South", "Kerala", "Malayalam"] },
      east_india: { calendarType: "amanta", regions: ["East", "Bengal", "Odisha", "Assam"] }
    };
    function resolveObservanceProfile(profile) {
      if (typeof profile !== "string")
        return profile;
      const p = exports.OBSERVANCE_PROFILES[profile];
      if (!p)
        throw new Error(`Unknown observanceProfile '${profile}'. Built-in: ${Object.keys(exports.OBSERVANCE_PROFILES).join(", ")}`);
      return p;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/ekadashi.js
var require_ekadashi = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/ekadashi.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ekadashiTithiNear = ekadashiTithiNear;
    exports.resolveEkadashi = resolveEkadashi;
    exports.smartaParana = smartaParana;
    var day_series_1 = require_day_series();
    var NAK_ROHINI = 3;
    var NAK_PUNARVASU = 6;
    var NAK_PUSHYA = 7;
    var NAK_SHRAVANA = 21;
    function ekadashiTithiNear(udayaTithi) {
      const d11 = (0, day_series_1.tithiDiff)(udayaTithi, 11);
      if (d11 >= -2 && d11 <= 3)
        return 11;
      const d26 = (0, day_series_1.tithiDiff)(udayaTithi, 26);
      if (d26 >= -2 && d26 <= 3)
        return 26;
      return null;
    }
    function resolveEkadashi(s, anchorDay, T, tradition) {
      const rt = (n) => s.req(n).sunriseTithi;
      const at = (n) => s.req(n).arunodayaTithi;
      const d = (t) => (0, day_series_1.tithiDiff)(t, T);
      let e0 = NaN;
      for (let n = anchorDay - 5; n <= anchorDay + 3; n++) {
        const dn = d(rt(n));
        if (dn >= 0 && dn <= 4 && d(rt(n - 1)) < 0) {
          e0 = n;
          break;
        }
      }
      if (isNaN(e0))
        throw new Error("Ekadashi not found near anchor day");
      const touches = rt(e0) === T;
      const vriddhi = touches && rt(e0 + 1) === T;
      const kind = !touches ? "kshaya" : vriddhi ? "vriddhi" : d(rt(e0 + 1)) === 1 ? "shuddha" : "dwadashi-kshaya";
      const viddha = !touches ? "sunrise" : d(at(e0)) < 0 ? "arunodaya" : "none";
      let fastDay;
      let gaunaDay;
      let mahadvadashi;
      let reason;
      let gcalType;
      if (tradition === "smarta") {
        switch (kind) {
          case "kshaya":
            fastDay = e0 - 1;
            gaunaDay = e0;
            reason = "Smarta: Ekadashi touches no sunrise (Kshaya) \u2014 fast on the day Ekadashi begins (Dashami at sunrise); Gauna Ekadashi the next day";
            break;
          case "shuddha":
            fastDay = e0;
            reason = "Smarta: Ekadashi prevails at sunrise (Shuddha) and Dwadashi at the next sunrise";
            break;
          case "dwadashi-kshaya":
            fastDay = e0 - 1;
            gaunaDay = e0;
            reason = "Smarta: Ekadashi touches one sunrise but Dwadashi touches none \u2014 fast on the previous day (Ekadashi begins that day); Gauna Ekadashi on the Ekadashi-sunrise day";
            break;
          default:
            if (d(rt(e0 + 2)) === 1) {
              fastDay = e0 + 1;
              reason = "Smarta: Ekadashi spans two sunrises (Vriddhi) and Dwadashi touches the third \u2014 fast on the second day";
            } else {
              fastDay = e0;
              reason = "Smarta: Ekadashi spans two sunrises but Dwadashi touches no sunrise \u2014 fast on the first day (inferred rule)";
            }
        }
      } else {
        const iskcon = tradition === "iskcon";
        const dwadashiType = (n) => {
          if (d(rt(n)) !== 1 || d(rt(n - 1)) >= 1)
            return null;
          if (iskcon && T === 11) {
            const nk = s.req(n).sunriseNakshatra;
            const nk1 = s.req(n + 1).sunriseNakshatra;
            if (nk === NAK_SHRAVANA && nk1 === NAK_SHRAVANA)
              return "vijaya";
            if (nk === nk1 && s.req(n).sunsetTithi === 12) {
              if (nk === NAK_PUNARVASU)
                return "jaya";
              if (nk === NAK_ROHINI)
                return "jayanti";
              if (nk === NAK_PUSHYA)
                return "papanashini";
            }
          }
          if (d(rt(n + 1)) === 1 && rt(n - 1) === T && at(n - 1) === T)
            return "vyanjuli";
          if (iskcon) {
            const fullNew = T === 11 ? 15 : 30;
            for (let m = n + 1; m <= n + 7; m++) {
              if (rt(m) === fullNew && rt(m - 1) === fullNew)
                return "pakshavardhini";
            }
          }
          if (d(at(n - 1)) < 0)
            return "dwadashi";
          return null;
        };
        const ekadashiType = (n) => {
          if (rt(n) !== T)
            return null;
          if (d(at(n)) < 0)
            return null;
          const tomorrow = d(rt(n + 1));
          if (rt(n - 1) === T && at(n - 1) === T)
            return tomorrow === 2 ? "unmilani-trisprsha" : "unmilani";
          if (tomorrow === 2)
            return "trisprsha";
          if (tomorrow === 0 || dwadashiType(n + 1))
            return null;
          return "suddha";
        };
        fastDay = NaN;
        for (let n = e0 - 1; n <= e0 + 2; n++) {
          const ek = ekadashiType(n);
          const dw = ek ? null : dwadashiType(n);
          if (ek || dw) {
            fastDay = n;
            gcalType = ek ?? dw;
            break;
          }
        }
        if (isNaN(fastDay)) {
          fastDay = touches ? e0 : e0 - 1;
          reason = `${tradition}: no GCal fast-day pattern matched; using the first Ekadashi day`;
        } else {
          mahadvadashi = gcalType === "suddha" || gcalType === "dwadashi" ? void 0 : gcalType;
          reason = describeGcal(tradition, gcalType, viddha);
        }
      }
      let parana;
      let gaunaParana;
      const fd = fastDay, gd = gaunaDay, type = gcalType;
      return {
        tradition,
        ekadashiTithi: T,
        firstDay: e0,
        fastDay,
        gaunaDay,
        kind,
        viddha,
        mahadvadashi,
        fastDayTithi: rt(fastDay),
        reason,
        get parana() {
          return parana ?? (parana = tradition === "smarta" ? smartaParana(s, fd, T) : tradition === "iskcon" ? iskconParana(s, fd, T, type) : vaishnavaParana(s, fd, T, type));
        },
        get gaunaParana() {
          return gd === void 0 ? void 0 : gaunaParana ?? (gaunaParana = smartaParana(s, gd, T));
        }
      };
    }
    function describeGcal(tradition, type, viddha) {
      const who = tradition === "iskcon" ? "ISKCON (GCal)" : "Vaishnava";
      switch (type) {
        case "suddha":
          return `${who}: Shuddha Ekadashi \u2014 Ekadashi at Arunodaya and sunrise, Dwadashi at the next sunrise`;
        case "unmilani":
          return `${who}: Unmilani Mahadvadashi \u2014 Ekadashi at Arunodaya and sunrise on two days; fast on the second`;
        case "unmilani-trisprsha":
          return `${who}: Unmilani-Trisprsha Mahadvadashi \u2014 Ekadashi on two days and Trayodashi at the next sunrise`;
        case "trisprsha":
          return `${who}: Trisprsha Mahadvadashi \u2014 Ekadashi, Dwadashi and Trayodashi touch one day (Trayodashi at the next sunrise)`;
        case "vyanjuli":
          return `${who}: Vyanjuli Mahadvadashi \u2014 Dwadashi spans two sunrises after a Shuddha Ekadashi; fast on the first Dwadashi day`;
        case "pakshavardhini":
          return `${who}: Pakshavardhini Mahadvadashi \u2014 the coming Purnima/Amavasya spans two sunrises; fast on Dwadashi`;
        case "vijaya":
          return `${who}: Vijaya Mahadvadashi \u2014 Shukla Dwadashi with Shravana nakshatra at two sunrises; fast on Dwadashi`;
        case "jaya":
          return `${who}: Jaya Mahadvadashi \u2014 Shukla Dwadashi to sunset with Punarvasu at two sunrises; fast on Dwadashi`;
        case "jayanti":
          return `${who}: Jayanti Mahadvadashi \u2014 Shukla Dwadashi to sunset with Rohini at two sunrises; fast on Dwadashi`;
        case "papanashini":
          return `${who}: Papanashini Mahadvadashi \u2014 Shukla Dwadashi to sunset with Pushya at two sunrises; fast on Dwadashi`;
        case "dwadashi":
          return viddha === "arunodaya" ? `${who}: Ekadashi is viddha (Dashami present at Arunodaya, sunrise \u2212 96 min) \u2014 fast moves to Dwadashi` : `${who}: Ekadashi touches no Arunodaya/sunrise \u2014 fast on Dwadashi`;
      }
    }
    var min = (a, b) => a <= b ? a : b;
    function dwadashiAround(sr, T) {
      const b = (0, day_series_1.getTithiBounds)(sr);
      const dd = (0, day_series_1.tithiDiff)(b.tithi, T);
      if (dd === 1)
        return { start: b.start, end: b.end };
      if (dd === 0) {
        const next = (0, day_series_1.getTithiBounds)(new Date(b.end.getTime() + 6e4));
        return (0, day_series_1.tithiDiff)(next.tithi, T) === 1 ? { start: next.start, end: next.end } : null;
      }
      if (dd === 2) {
        const prev = (0, day_series_1.getTithiBounds)(new Date(b.start.getTime() - 6e4));
        return (0, day_series_1.tithiDiff)(prev.tithi, T) === 1 ? { start: prev.start, end: prev.end } : null;
      }
      return null;
    }
    function smartaParana(s, fastDay, T) {
      const day = fastDay + 1;
      const { sunrise: sr, sunset: ss } = s.req(day);
      const len = ss.getTime() - sr.getTime();
      const at = (fifths) => new Date(sr.getTime() + fifths * len / 5);
      const pratahEnd = at(1), madhyaEnd = at(3), aparaEnd = at(4);
      const dw = dwadashiAround(sr, T);
      if (!dw || dw.end <= sr) {
        return {
          day,
          start: sr,
          end: pratahEnd,
          startRule: "sunrise",
          endRule: "pratahkal-end",
          dwadashiEnd: dw?.end,
          reason: "Smarta Parana: Dwadashi ended before sunrise \u2014 break the fast after sunrise, in Pratahkal (first \u2155 of the day)"
        };
      }
      const hv = new Date(dw.start.getTime() + (dw.end.getTime() - dw.start.getTime()) / 4);
      const start = hv > sr ? hv : sr;
      const startRule = hv > sr ? "hari-vasara-end" : "sunrise";
      const base = { day, hariVasaraEnd: hv, dwadashiEnd: dw.end };
      if (start < pratahEnd && start < dw.end) {
        const end = min(pratahEnd, dw.end);
        return {
          ...base,
          start,
          end,
          startRule,
          endRule: end === dw.end ? "dwadashi-end" : "pratahkal-end",
          reason: "Smarta Parana: in Pratahkal (first \u2155 of the day), after Hari Vasara and before Dwadashi ends"
        };
      }
      if (dw.end > madhyaEnd && start < aparaEnd) {
        const s2 = start > madhyaEnd ? start : madhyaEnd;
        const end = min(aparaEnd, dw.end);
        return {
          ...base,
          start: s2,
          end,
          startRule: s2 === start ? startRule : "madhyahna-end",
          endRule: end === dw.end ? "dwadashi-end" : "aparahna-end",
          reason: "Smarta Parana: Hari Vasara ends after Pratahkal \u2014 avoid Madhyahna and break the fast in Aparahna (fourth \u2155 of the day) within Dwadashi"
        };
      }
      return {
        ...base,
        start,
        end: dw.end,
        startRule,
        endRule: "dwadashi-end",
        reason: "Smarta Parana: after Hari Vasara, before Dwadashi ends (Pratahkal and Aparahna unavailable)"
      };
    }
    function vaishnavaParana(s, fastDay, T, type) {
      const day = fastDay + 1;
      const { sunrise: sr, sunset: ss } = s.req(day);
      const b = (0, day_series_1.getTithiBounds)(sr);
      if ((0, day_series_1.tithiDiff)(b.tithi, T) !== 1) {
        return {
          day,
          start: sr,
          end: new Date(sr.getTime() + (ss.getTime() - sr.getTime()) / 5),
          startRule: "sunrise",
          endRule: "pratahkal-end",
          reason: "Vaishnava Parana: Dwadashi does not prevail at sunrise \u2014 break the fast after sunrise, in Pratahkal (first \u2155 of the day)"
        };
      }
      const hv = new Date(b.start.getTime() + (b.end.getTime() - b.start.getTime()) / 4);
      const fromSunrise = type === "unmilani" || type === "vyanjuli" || (0, day_series_1.tithiDiff)(s.req(fastDay).sunriseTithi, T) === 1;
      const start = fromSunrise || hv <= sr ? sr : hv;
      return {
        day,
        start,
        end: b.end,
        startRule: start === sr ? "sunrise" : "hari-vasara-end",
        endRule: "dwadashi-end",
        hariVasaraEnd: hv,
        dwadashiEnd: b.end,
        reason: "Vaishnava Parana: after sunrise and Hari Vasara (first \xBC of Dwadashi), before Dwadashi ends"
      };
    }
    function iskconParana(s, fastDay, T, type) {
      const day = fastDay + 1;
      const { sunrise: sr, sunset: ss } = s.req(day);
      const third = new Date(sr.getTime() + (ss.getTime() - sr.getTime()) / 3);
      const b = (0, day_series_1.getTithiBounds)(sr);
      const dwadashiAtSunrise = (0, day_series_1.tithiDiff)(b.tithi, T) === 1;
      const tithiEndRule = dwadashiAtSunrise ? "dwadashi-end" : "tithi-end";
      const capped = (end, endRule) => end <= third ? [end, endRule] : [third, "one-third-daylight"];
      const extra = dwadashiAtSunrise ? { dwadashiEnd: b.end } : {};
      const R = "ISKCON (GCal) Parana";
      switch (type) {
        case "unmilani":
        case "vyanjuli": {
          const [end, endRule] = capped(b.end, tithiEndRule);
          return {
            day,
            start: sr,
            end,
            startRule: "sunrise",
            endRule,
            ...extra,
            reason: `${R}: ${type} \u2014 from sunrise until Dwadashi ends or \u2153 of daylight, whichever is earlier`
          };
        }
        case "trisprsha":
        case "unmilani-trisprsha":
          return {
            day,
            start: sr,
            end: third,
            startRule: "sunrise",
            endRule: "one-third-daylight",
            ...extra,
            reason: `${R}: Trisprsha \u2014 from sunrise until \u2153 of daylight`
          };
        case "vijaya":
        case "jayanti":
        case "jaya":
        case "papanashini": {
          const naksEnd = (0, day_series_1.getNakshatraEnd)(sr, s.ayanamsa);
          const R2 = `${R}: nakshatra Mahadvadashi \u2014 after the nakshatra ends`;
          if (dwadashiAtSunrise) {
            if (naksEnd < b.end) {
              if (naksEnd < third) {
                const [end2, endRule2] = capped(b.end, "dwadashi-end");
                return { day, start: naksEnd, end: end2, startRule: "nakshatra-end", endRule: endRule2, ...extra, reason: R2 };
              }
              return { day, start: naksEnd, end: b.end, startRule: "nakshatra-end", endRule: "dwadashi-end", ...extra, reason: R2 };
            }
            const [end, endRule] = capped(b.end, "dwadashi-end");
            return {
              day,
              start: sr,
              end,
              startRule: "sunrise",
              endRule,
              ...extra,
              reason: `${R}: nakshatra outlasts Dwadashi \u2014 from sunrise until Dwadashi ends or \u2153 of daylight`
            };
          }
          if (type === "vijaya" || type === "jayanti") {
            const [end, endRule] = capped(naksEnd, "nakshatra-end");
            return {
              day,
              start: sr,
              end,
              startRule: "sunrise",
              endRule,
              reason: `${R}: Dwadashi over by sunrise \u2014 from sunrise until the nakshatra ends or \u2153 of daylight`
            };
          }
          return naksEnd < third ? { day, start: naksEnd, end: third, startRule: "nakshatra-end", endRule: "one-third-daylight", reason: R2 } : { day, start: naksEnd, startRule: "nakshatra-end", reason: `${R2} (break fast after this time)` };
        }
        default: {
          const [end, endRule] = capped(b.end, tithiEndRule);
          if ((0, day_series_1.tithiDiff)(s.req(fastDay).sunriseTithi, T) === 1) {
            return {
              day,
              start: sr,
              end,
              startRule: "sunrise",
              endRule,
              ...extra,
              reason: `${R}: fast was on Dwadashi \u2014 from sunrise until the tithi ends or \u2153 of daylight`
            };
          }
          const quarter = new Date(b.start.getTime() + (b.end.getTime() - b.start.getTime()) / 4);
          const start = quarter > sr ? quarter : sr;
          const startRule = quarter > sr ? "hari-vasara-end" : "sunrise";
          const hv = dwadashiAtSunrise ? { hariVasaraEnd: quarter } : {};
          if (start > end) {
            return {
              day,
              start,
              startRule,
              ...extra,
              ...hv,
              reason: `${R}: Hari Vasara (first \xBC of Dwadashi) ends after \u2153 of daylight \u2014 break the fast after it ends`
            };
          }
          return {
            day,
            start,
            end,
            startRule,
            endRule,
            ...extra,
            ...hv,
            reason: `${R}: after sunrise and Hari Vasara (first \xBC of Dwadashi), until Dwadashi ends or \u2153 of daylight`
          };
        }
      }
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/festivals/traditions.js
var require_traditions = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/festivals/traditions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.resolveJanmashtami = resolveJanmashtami;
    exports.resolveRamaNavami = resolveRamaNavami;
    var day_series_1 = require_day_series();
    var udaya_tithi_1 = require_udaya_tithi();
    var ekadashi_1 = require_ekadashi();
    var ASHTAMI = 23;
    var ROHINI = 3;
    var NAVAMI = 9;
    function resolveJanmashtami(s, anchorDay, tradition) {
      const rohiniAtMidnight = (n) => (0, day_series_1.getNakshatraAtTime)(s.midnight(n), s.ayanamsa) === ROHINI;
      if (tradition === "smarta") {
        const ashtamiAtMidnight = (n) => (0, udaya_tithi_1.getTithiAtTime)(s.midnight(n)) === ASHTAMI;
        let B = NaN;
        for (let n = anchorDay - 2; n <= anchorDay + 2; n++) {
          if (s.req(n).sunriseTithi === ASHTAMI) {
            B = n;
            break;
          }
        }
        if (isNaN(B)) {
          for (let n = anchorDay - 2; n <= anchorDay + 1; n++)
            if (ashtamiAtMidnight(n)) {
              B = n;
              break;
            }
        }
        if (isNaN(B))
          return null;
        const A = B - 1;
        const probe = s.req(B).sunriseTithi === ASHTAMI ? s.req(B).sunrise : s.midnight(B);
        const { start, end } = (0, day_series_1.getTithiBounds)(probe);
        let jayanti = false;
        for (let t = start.getTime(); t <= end.getTime() && !jayanti; t += 90 * 6e4) {
          jayanti = (0, day_series_1.getNakshatraAtTime)(new Date(t), s.ayanamsa) === ROHINI;
        }
        jayanti || (jayanti = (0, day_series_1.getNakshatraAtTime)(end, s.ayanamsa) === ROHINI);
        if (jayanti) {
          const both = [A, B].filter((n) => ashtamiAtMidnight(n) && rohiniAtMidnight(n));
          if (both.length === 1) {
            return {
              day: both[0],
              rohiniAtMidnight: true,
              reason: "Smarta (Nirnayasindhu): Ashtami with Rohini (Jayanti yoga) prevails at Nishita (Hindu midnight) on this day"
            };
          }
          return {
            day: B,
            rohiniAtMidnight: rohiniAtMidnight(B),
            reason: "Smarta (Nirnayasindhu): Ashtami joins Rohini (Jayanti yoga) but not at Nishita of exactly one day \u2014 observed on the second day (Ashtami at sunrise)"
          };
        }
        const covered = [A, B].filter(ashtamiAtMidnight);
        if (covered.length === 1) {
          return {
            day: covered[0],
            rohiniAtMidnight: false,
            reason: "Smarta (Nirnayasindhu): Ashtami prevails at Nishita (Hindu midnight) on this day only (no Rohini yoga)"
          };
        }
        return {
          day: B,
          rohiniAtMidnight: false,
          reason: `Smarta (Nirnayasindhu): Ashtami prevails at Nishita on ${covered.length ? "both" : "neither"} day(s) \u2014 observed on the second day (Ashtami at sunrise)`
        };
      }
      const rt = (n) => s.req(n).sunriseTithi;
      const d = (n) => (0, day_series_1.tithiDiff)(rt(n), ASHTAMI);
      const who = tradition === "iskcon" ? "ISKCON (GCal)" : "Vaishnava";
      for (let n = anchorDay - 2; n <= anchorDay + 2; n++) {
        if (d(n - 1) >= 0)
          continue;
        if (d(n) > 0)
          return { day: n, reason: `${who}: Ashtami is kshaya \u2014 the day after it begins (Navami at sunrise)` };
        if (d(n) !== 0)
          continue;
        if (d(n + 1) > 0)
          return { day: n, reason: `${who}: Ashtami prevails at sunrise` };
        const d1 = n, d2 = n + 1;
        const r1 = s.req(d1).sunriseNakshatra === ROHINI, r2 = s.req(d2).sunriseNakshatra === ROHINI;
        if (r1 !== r2)
          return { day: r1 ? d1 : d2, reason: `${who}: Ashtami at two sunrises \u2014 the day with Rohini at sunrise` };
        if (r1 && r2) {
          const m1 = rohiniAtMidnight(d1), m2 = rohiniAtMidnight(d2);
          if (m1 !== m2)
            return { day: m1 ? d1 : d2, reason: `${who}: Ashtami and Rohini at two sunrises \u2014 the day with Rohini at midnight` };
        }
        const w = s.req(d1).weekday;
        const second = w === 2 || w === 0;
        return { day: second ? d2 : d1, reason: `${who}: Ashtami at two sunrises, Rohini not decisive \u2014 GCal weekday rule` };
      }
      return null;
    }
    function resolveRamaNavami(s, day, tradition) {
      const d = (n) => (0, day_series_1.tithiDiff)(s.req(n).sunriseTithi, NAVAMI);
      const isFestDay = (n) => d(n - 1) < 0 && d(n) >= 0 && d(n) <= 2;
      const ekadashiFast = (n) => (0, ekadashi_1.resolveEkadashi)(s, n, 11, tradition).fastDay === n;
      const who = tradition === "iskcon" ? "ISKCON (GCal)" : "Vaishnava";
      if (isFestDay(day)) {
        if (d(day) === 0)
          return { day, reason: `${who}: Navami prevails at sunrise` };
        if (!ekadashiFast(day + 1))
          return { day, reason: `${who}: Navami is kshaya \u2014 the day after it begins` };
        return null;
      }
      if (isFestDay(day + 1) && d(day + 1) > 0 && ekadashiFast(day + 2)) {
        return { day, reason: `${who}: Navami is kshaya and the next day is the Ekadashi fast \u2014 observed the day before` };
      }
      return null;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/festivals.js
var require_festivals = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/festivals.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEkadashiName = exports.EKADASHI_NAMES = void 0;
    exports.getFestivals = getFestivals;
    exports.getFestivalsByTithi = getFestivalsByTithi;
    exports.getUpcomingFestivals = getUpcomingFestivals;
    var constants_1 = require_constants();
    var udaya_tithi_1 = require_udaya_tithi();
    var calculations_1 = require_calculations();
    var astro_utils_1 = require_astro_utils();
    var timezone_1 = require_timezone();
    var astronomy_engine_1 = require_astronomy();
    var ekadashi_names_1 = require_ekadashi_names();
    var kala_1 = require_kala();
    var ayanamsa_1 = require_ayanamsa2();
    var rise_set_1 = require_rise_set();
    var festival_configs_1 = require_festival_configs();
    var detect_tithi_1 = require_detect_tithi();
    var detect_nakshatra_1 = require_detect_nakshatra();
    var custom_rules_1 = require_custom_rules();
    var day_series_1 = require_day_series();
    var ekadashi_1 = require_ekadashi();
    var traditions_1 = require_traditions();
    var ekadashi_names_2 = require_ekadashi_names();
    Object.defineProperty(exports, "EKADASHI_NAMES", { enumerable: true, get: function() {
      return ekadashi_names_2.EKADASHI_NAMES;
    } });
    Object.defineProperty(exports, "getEkadashiName", { enumerable: true, get: function() {
      return ekadashi_names_2.getEkadashiName;
    } });
    function getSolarFestivals(date, options, series) {
      const festivals = [];
      if (!options.includeSolarFestivals) {
        return festivals;
      }
      const ayanamsa = (0, ayanamsa_1.getAyanamsaBySystem)(date, options.ayanamsa ?? "Lahiri");
      const today = series.dayNumber(date);
      let sankranti = null;
      let daysDiff = 0;
      for (let c = -3; c <= 1 && !sankranti; c++) {
        const s = (0, calculations_1.getSankrantiForDate)(series.localNoon(today + c), ayanamsa, series.zone);
        if (!s || !constants_1.SOLAR_FESTIVALS[s.rashi])
          continue;
        const sDay = series.dayNumber(s.exactTime);
        const sunset = (0, rise_set_1.getSunset)(s.exactTime, options.observer, options);
        const punyaDay = sDay + (sunset && s.exactTime > sunset ? 1 : 0);
        if (today - punyaDay >= -1 && today - punyaDay <= 2) {
          sankranti = s;
          daysDiff = today - punyaDay;
        }
      }
      if (!sankranti)
        return festivals;
      const rashiIndex = sankranti.rashi;
      const solarFestivalConfigs = constants_1.SOLAR_FESTIVALS[rashiIndex];
      if (!solarFestivalConfigs)
        return festivals;
      for (const config of solarFestivalConfigs) {
        if (config.type === "span" && config.spanDays && config.dayNames) {
          {
            const dayIndex = daysDiff - (config.spanStartOffset ?? 0);
            if (dayIndex >= 0 && dayIndex < config.spanDays) {
              const dayName = config.dayNames[dayIndex];
              festivals.push({
                name: dayName,
                type: "span",
                category: "solar",
                date,
                description: config.description,
                regional: config.regional,
                spanDays: config.spanDays,
                dailyNames: config.dayNames
              });
            }
          }
        } else {
          let observed = daysDiff === (config.dayOffset ?? 0);
          if (config.name === "Vishu") {
            const rise = (0, rise_set_1.getSunrise)(sankranti.exactTime, options.observer, options);
            if (rise)
              observed = today === series.dayNumber(sankranti.exactTime) + (sankranti.exactTime > rise ? 1 : 0);
          }
          if (observed) {
            festivals.push({
              name: config.name,
              type: "single",
              category: "solar",
              date,
              description: config.description,
              regional: config.regional
            });
          }
        }
      }
      return festivals;
    }
    function getMultiDayFestivals(masaIndex, udayaTithi, date, options) {
      const festivals = [];
      if (!options.includeMultiDaySpans)
        return festivals;
      for (const [, config] of Object.entries(constants_1.MULTI_DAY_FESTIVALS)) {
        if (config.masaIndex !== masaIndex)
          continue;
        if (config.name === "Pitru Paksha")
          continue;
        if (udayaTithi >= config.startTithi && udayaTithi <= config.endTithi) {
          const dayIndex = udayaTithi - config.startTithi;
          const dailyName = config.dailyNames[dayIndex] || `${config.name} Day ${dayIndex + 1}`;
          festivals.push({
            name: dailyName,
            type: "span",
            category: "major",
            date,
            tithi: udayaTithi,
            masa: constants_1.masaNames[masaIndex],
            spanDays: config.spanDays,
            dailyNames: config.dailyNames,
            description: `${config.description} (Day ${dayIndex + 1} of ${config.spanDays})`,
            reason: `Day ${dayIndex + 1} of ${config.name}: Udaya Tithi ${(0, custom_rules_1.tithiLabel)(udayaTithi)} of ${constants_1.masaNames[masaIndex]}`
          });
        }
      }
      return festivals;
    }
    function findTithiEnd(targetTithi, from, to) {
      let lo = from.getTime();
      let hi = to.getTime();
      while (hi - lo > 6e4) {
        const mid = Math.floor((lo + hi) / 2);
        if ((0, udaya_tithi_1.getTithiAtTime)(new Date(mid)) === targetTithi) {
          lo = mid;
        } else {
          hi = mid;
        }
      }
      return new Date(Math.floor((lo + hi) / 2));
    }
    function tithiIntervalNear(target, near) {
      let t = near.getTime();
      for (let i = 0; i < 40; i++) {
        const cur = (0, udaya_tithi_1.getTithiAtTime)(new Date(t));
        if (cur === target) {
          const b = (0, day_series_1.getTithiBounds)(new Date(t));
          return { start: b.start, end: b.end };
        }
        t += ((0, day_series_1.tithiDiff)(cur, target) < 0 ? 1 : -1) * 6 * 36e5;
      }
      return void 0;
    }
    function tithiDays(series, iv) {
      let n = series.dayNumber(iv.start);
      let d = series.get(n);
      if (d && iv.start < d.sunrise)
        d = series.get(--n);
      const next = series.get(n + 1);
      if (!d || !next)
        return void 0;
      const udaya = d.sunrise.getTime() === iv.start.getTime() ? n : next.sunrise < iv.end ? n + 1 : void 0;
      return { first: n, firstDay: d, udaya, udayaDay: udaya === n ? d : udaya === void 0 ? void 0 : next };
    }
    function chhathSandhyaDay(series, near) {
      const iv = tithiIntervalNear(6, near);
      const days = iv && tithiDays(series, iv);
      return days ? days.udaya ?? days.first : void 0;
    }
    function govardhanDay(series, near) {
      const iv = tithiIntervalNear(1, near);
      const days = iv && tithiDays(series, iv);
      if (!iv || !days)
        return void 0;
      const { first, firstDay, udaya, udayaDay } = days;
      if (udaya === void 0 || !udayaDay) {
        return { day: first, reason: "Pratipada touches no sunrise; observed on the day it falls in" };
      }
      if (udaya === first)
        return { day: udaya, reason: "Pratipada prevails at sunrise" };
      const cutoff = udayaDay.sunrise.getTime() + 2 * (udayaDay.sunset.getTime() - udayaDay.sunrise.getTime()) / 3;
      if (iv.start < firstDay.sunset && (0, udaya_tithi_1.getTithiAtTime)(new Date(cutoff + MINUTE_MS)) !== 1) {
        return { day: first, reason: "Pratipada begins during this day and does not last ten muhurtas after the next sunrise" };
      }
      return { day: udaya, reason: "Pratipada prevails at sunrise and reaches the Aparahna" };
    }
    var MINUTE_MS = 6e4;
    function kalaWindow(series, n, kala) {
      const d = series.get(n);
      if (!d)
        return void 0;
      const sr = d.sunrise.getTime(), ss = d.sunset.getTime(), len = ss - sr;
      switch (kala) {
        case "pratah":
          return [sr, sr + len / 5];
        case "purvahna":
          return [sr, sr + len / 2];
        case "madhyahna":
          return [sr + 2 * len / 5, sr + 3 * len / 5];
        case "aparahna":
          return [sr + 3 * len / 5, sr + 4 * len / 5];
        case "sayahna":
          return [sr + 4 * len / 5, ss];
        case "sandhya":
          return [ss - 2 * len / 15, ss];
      }
      const next = series.get(n + 1);
      if (!next)
        return void 0;
      const night = next.sunrise.getTime() - ss;
      if (kala === "pradosh")
        return [ss, ss + night / 5];
      if (kala === "ratri")
        return [ss, ss + 2 * night / 5];
      return [ss + night / 2 - 24 * MINUTE_MS, ss + night / 2 + 24 * MINUTE_MS];
    }
    var KALA_LABEL = {
      pratah: "Pratah Kala",
      purvahna: "Purvahna",
      madhyahna: "Madhyahna",
      aparahna: "Aparahna",
      sayahna: "Sayahna",
      sandhya: "last two muhurtas before sunset",
      pradosh: "Pradosh",
      nishita: "Nishita",
      moonrise: "Chandrodaya (moonrise)",
      sunrise: "Sunrise"
    };
    function kalaRuleDay(series, rule, near, moonriseOn) {
      const iv = tithiIntervalNear(rule.tithi, near);
      const days = iv && tithiDays(series, iv);
      if (!iv || !days)
        return void 0;
      const s = iv.start.getTime(), e = iv.end.getTime();
      const udaya = days.udaya ?? days.first;
      const label = KALA_LABEL[rule.kala];
      if (rule.kala === "sunrise") {
        for (const n of [days.first, days.first + 1]) {
          const d = series.get(n);
          if (d && (0, udaya_tithi_1.getTithiAtTime)(new Date(d.sunrise.getTime() + MINUTE_MS)) === rule.tithi) {
            return { day: n, reason: "prevails at sunrise (one-minute transition tolerance)" };
          }
        }
        return { day: days.first, reason: "touches neither sunrise; observed on the day it begins" };
      }
      if (rule.kala === "moonrise") {
        for (let n = days.first; n <= days.first + 2; n++) {
          const mr = moonriseOn(n);
          if (mr && mr.getTime() >= s && mr.getTime() < e) {
            return { day: n, reason: `prevails at ${label} on this day`, window: [mr, mr] };
          }
        }
        return { day: udaya, reason: `prevails at no ${label}; the Udaya-tithi day` };
      }
      const night = rule.kala === "pradosh" || rule.kala === "nishita";
      const purva = !night && s >= days.firstDay.sunset.getTime() ? days.first + 1 : days.first;
      const w = [kalaWindow(series, purva, rule.kala), kalaWindow(series, purva + 1, rule.kala)];
      const paraDay = series.get(purva + 1);
      if (!w[0] || !w[1] || !paraDay)
        return void 0;
      const win = w;
      const m = win.map(([a, b]) => Math.max(0, Math.min(e, b) - Math.max(s, a)));
      const full = win.map(([a, b], i) => m[i] >= b - a - MINUTE_MS);
      const ghati = win.map(([a, b], i) => m[i] >= (b - a) / 6);
      const lies = rule.kala === "sandhya" ? "lie" : "lies";
      let pick;
      const most = (tie, a = m, f = full, label2 = label) => {
        if (a[0] === 0 && a[1] === 0)
          return void 0;
        if (a[0] === 0 || a[1] === 0)
          return { k: a[0] > 0 ? 0 : 1, why: `the only day whose ${label2} it touches` };
        if (f[0] && f[1] || Math.abs(a[0] - a[1]) < MINUTE_MS) {
          return { k: tie, why: `${label2} holds it on both days equally; the ${tie ? "later" : "earlier"} day is taken` };
        }
        return { k: a[0] > a[1] ? 0 : 1, why: `its ${label2} holds more of it than the other day's` };
      };
      switch (rule.pick ?? "most") {
        case "most":
          pick = most(0);
          break;
        case "most-later":
          pick = most(1);
          break;
        case "first":
          pick = m[0] > 0 ? { k: 0, why: `the first day whose ${label} it touches` } : m[1] > 0 ? { k: 1, why: `the first day whose ${label} it touches` } : void 0;
          break;
        case "yugma":
          pick = m[0] === 0 && m[1] > 0 || full[1] && !full[0] ? { k: 1, why: `the next day's ${label} ${m[0] === 0 ? "alone holds it" : "is wholly within it"}` } : { k: 0, why: `${label} holds it on the earlier, yugma-joined day` };
          break;
        case "midpoint": {
          const mid = (win[0][0] + win[0][1]) / 2;
          pick = mid >= s && mid < e ? { k: 0, why: `prevails at the middle of this day's ${label}` } : { k: 1, why: `does not reach the middle of the previous day's ${label}` };
          break;
        }
        case "later":
          pick = ghati[0] && !ghati[1] ? { k: 0, why: `only this day's ${label} holds a ghati of it` } : { k: 1, why: ghati[1] ? `the later day's ${label} holds a ghati of it` : `neither day's ${label} holds a ghati of it; the later day is taken` };
          break;
        case "later-unless-full":
          pick = full[0] && m[1] === 0 ? { k: 0, why: `it fills this day's ${label} and misses the next day's` } : { k: 1, why: `it does not fill the previous day's ${label} alone; the later day is taken` };
          break;
        case "first-full":
          pick = full[0] ? { k: 0, why: `the first day whose ${label} ${lies} wholly within it` } : full[1] ? { k: 1, why: `the first day whose ${label} ${lies} wholly within it` } : void 0;
          break;
        case "last-full":
          pick = full[1] ? { k: 1, why: `the last day whose ${label} ${lies} wholly within it` } : full[0] ? { k: 0, why: `the last day whose ${label} ${lies} wholly within it` } : void 0;
          break;
        case "ratri": {
          const r = [kalaWindow(series, purva, "ratri"), kalaWindow(series, purva + 1, "ratri")];
          const inRatri = r.map(([a, b], i) => m[i] > 0 ? Math.max(0, Math.min(e, b) - Math.max(s, a)) : 0);
          const fullR = r.map(([a, b], i) => inRatri[i] >= b - a - MINUTE_MS);
          pick = most(0, inRatri, fullR, "first 2/5 of the night");
          break;
        }
      }
      let day;
      let reason;
      if (pick) {
        const k = pick.k === 1 && e <= paraDay.sunrise.getTime() ? 0 : pick.k;
        day = purva + k;
        reason = k === pick.k ? pick.why : `${pick.why}, but the tithi ends before the next sunrise`;
      } else {
        const neither = rule.neither ?? "udaya";
        day = neither === "earlier" ? purva : neither === "later" && e > paraDay.sunrise.getTime() ? purva + 1 : udaya;
        reason = `${rule.pick?.endsWith("full") ? `neither day's ${label} ${lies} wholly within it` : `touches neither day's ${label}`}; ` + (neither === "udaya" ? "the Udaya-tithi day" : `the ${day === purva ? "earlier" : "later"} day`);
      }
      const dw = kalaWindow(series, day, rule.kala);
      return { day, reason, window: dw && [new Date(dw[0]), new Date(dw[1])] };
    }
    function narakChaturdashiDay(series, near, moonriseOn) {
      const iv = tithiIntervalNear(29, near);
      const days = iv && tithiDays(series, iv);
      if (!iv || !days)
        return void 0;
      const s = iv.start.getTime(), e = iv.end.getTime();
      const k1 = days.firstDay.sunrise.getTime() === s ? days.first : days.first + 1;
      const d1 = series.get(k1), d2 = series.get(k1 + 1);
      if (!d1 || !d2)
        return void 0;
      const moonBefore = (n) => moonriseOn(n - 1)?.getTime();
      const holds = (t) => t !== void 0 && t >= s && t < e;
      const later = !holds(moonBefore(k1)) && holds(moonBefore(k1 + 1));
      const day = later ? k1 + 1 : k1;
      const reason = holds(moonBefore(k1)) ? "Chaturdashi prevails at the moonrise before this sunrise" : later ? "Chaturdashi prevails at the moonrise before this sunrise, not the day before" : e <= d1.sunrise.getTime() ? "Chaturdashi is kshaya and prevails at no moonrise; the following dawn (Dharma Sindhu)" : "Chaturdashi begins after the moonrise and prevails at this sunrise";
      const sr = (day === k1 ? d1 : d2).sunrise.getTime();
      const mr = moonBefore(day) ?? sr - 96 * MINUTE_MS;
      const ws = Math.max(mr, s), we = Math.min(sr, e);
      return { day, reason, window: we > ws ? [new Date(ws), new Date(we)] : [new Date(mr), new Date(sr)] };
    }
    function ghatasthapanaDay(series, near) {
      const iv = tithiIntervalNear(1, near);
      const days = iv && tithiDays(series, iv);
      if (!iv || !days)
        return void 0;
      if (days.udaya === void 0 || !days.udayaDay) {
        return { day: days.first, reason: "Pratipada touches no sunrise; observed on the day it begins", start: iv.start };
      }
      const u = days.udayaDay;
      const muhurta = (u.sunset.getTime() - u.sunrise.getTime()) / 15;
      if (iv.end.getTime() - u.sunrise.getTime() >= muhurta || days.udaya === days.first) {
        return { day: days.udaya, reason: "Pratipada prevails at sunrise", start: iv.start };
      }
      return {
        day: days.udaya - 1,
        start: iv.start,
        reason: "Pratipada lasts less than one muhurta after the next sunrise, so the Amavasya-joined day is taken"
      };
    }
    function getFestivals(options) {
      (0, astro_utils_1.validateTimeZone)(options);
      const { date, observer, sunrise, masa, paksha } = options;
      const calendarType = options.calendarType ?? "purnimanta";
      let masaIndex = masa.index;
      if (calendarType === "purnimanta" && paksha === "Krishna" && !masa.isAdhika) {
        masaIndex = (masa.index - 1 + 12) % 12;
      }
      const tradition = options.tradition ?? "smarta";
      const series = new day_series_1.DaySeries(observer, options.timeZone ?? options.timezoneOffset, options.sunriseMode, options.ayanamsa, options.sunLimb);
      const today = series.dayNumber(sunrise);
      const moonrises = /* @__PURE__ */ new Map();
      const moonriseOn = (n) => {
        if (!moonrises.has(n)) {
          moonrises.set(n, (0, rise_set_1.getMoonrise)(series.localNoon(n), observer, options));
        }
        return moonrises.get(n);
      };
      const udayaTithi = (0, udaya_tithi_1.getTithiAtSunrise)(date, sunrise, observer);
      const prevSunrise = series.get(today - 1)?.sunrise ?? new Date(sunrise.getTime() - 24 * 60 * 60 * 1e3);
      const prevSunriseTithi = (0, udaya_tithi_1.getTithiAtTime)(prevSunrise);
      const isVriddhiSecondDay = prevSunriseTithi === udayaTithi;
      const detected = (0, detect_tithi_1.detectTithiBasedFestivals)(masaIndex, udayaTithi, paksha, date, options.vara, masa.isAdhika);
      const festivals = isVriddhiSecondDay ? detected.filter((f) => f.category === "ekadashi") : detected;
      for (const f of festivals) {
        f.reason = `Udaya Tithi: ${(0, custom_rules_1.tithiLabel)(udayaTithi)} of ${constants_1.masaNames[masaIndex]} prevails at sunrise`;
      }
      const getMasaForTithi = (checkTithi) => {
        if (udayaTithi >= 26 && checkTithi <= 15) {
          return (masaIndex + 1) % 12;
        }
        return masaIndex;
      };
      const addFestivalsForTithi = (tithi, useMasa) => {
        const t0 = tithi - 1;
        const tPaksha = (0, calculations_1.getPaksha)(t0);
        const mIdx = useMasa !== void 0 ? useMasa : getMasaForTithi(tithi);
        const isAdh = mIdx === masaIndex ? masa.isAdhika : false;
        const fests = (0, detect_tithi_1.detectTithiBasedFestivals)(mIdx, tithi, tPaksha, date, options.vara, isAdh);
        for (const f of fests) {
          if (!festivals.some((existing) => existing.name === f.name)) {
            f.reason = `${(0, custom_rules_1.tithiLabel)(tithi)} of ${constants_1.masaNames[mIdx]} begins after sunrise and prevails later in the day`;
            festivals.push(f);
          }
        }
      };
      let shivaratri;
      if (options.sunset) {
        const midday = new Date((sunrise.getTime() + options.sunset.getTime()) / 2);
        const middayTithi = (0, udaya_tithi_1.getTithiAtTime)(midday);
        const sunsetTithi = (0, udaya_tithi_1.getTithiAtTime)(options.sunset);
        const nextSunrise = options.nextSunrise ?? series.get(today + 1)?.sunrise ?? new Date(sunrise.getTime() + 24 * 60 * 60 * 1e3);
        const nextSunriseTithi = (0, udaya_tithi_1.getTithiAtTime)(nextSunrise);
        const tithisSeen = /* @__PURE__ */ new Set([udayaTithi]);
        const dayLen = options.sunset.getTime() - sunrise.getTime();
        const aparahnaCenter = new Date(sunrise.getTime() + 3.5 * dayLen / 5);
        const aparahnaStart = new Date(sunrise.getTime() + 3 * dayLen / 5);
        const aparahnaEnd = new Date(sunrise.getTime() + 4 * dayLen / 5);
        const pradoshStart = new Date(options.sunset.getTime() - 90 * 60 * 1e3);
        const pradoshEnd = new Date(options.sunset.getTime() + 90 * 60 * 1e3);
        const muhurtaDiv = dayLen / 15;
        const abhijitStart = new Date(sunrise.getTime() + 7 * muhurtaDiv);
        const abhijitEnd = new Date(sunrise.getTime() + 8 * muhurtaDiv);
        const nextSunriseFestNames = /* @__PURE__ */ new Set();
        if (middayTithi !== udayaTithi || sunsetTithi !== udayaTithi) {
          const endTithi = sunsetTithi;
          let t = udayaTithi;
          while (true) {
            t = t + 1;
            if (t > 30)
              t = 1;
            tithisSeen.add(t);
            if (t === nextSunriseTithi) {
              const countBefore = festivals.length;
              addFestivalsForTithi(t);
              for (let i = countBefore; i < festivals.length; i++) {
                nextSunriseFestNames.add(festivals[i].name);
              }
            } else {
              addFestivalsForTithi(t);
            }
            if (t === endTithi)
              break;
            if (tithisSeen.size > 5)
              break;
          }
        }
        {
          const attachTiming = (name, timingName, kala, start, end) => {
            const idx = festivals.findIndex((f) => f.name === name);
            if (idx !== -1) {
              if (!festivals[idx].timings)
                festivals[idx].timings = [];
              festivals[idx].timings.push({ name: timingName, kala, start, end });
            }
          };
          const suppress = (name) => {
            const idx = festivals.findIndex((f) => f.name === name);
            if (idx !== -1)
              festivals.splice(idx, 1);
          };
          const DAY_MS2 = 24 * 60 * 60 * 1e3;
          const shiftDays = (d, days) => new Date(d.getTime() + days * DAY_MS2);
          const nextSunriseTime = nextSunrise;
          const pradoshVyapiEnd = new Date(options.sunset.getTime() + (nextSunriseTime.getTime() - options.sunset.getTime()) / 5);
          const tithiOverlapMs = (tithi, start, end) => {
            const startTithi = (0, udaya_tithi_1.getTithiAtTime)(start);
            const atEnd = (0, udaya_tithi_1.getTithiAtTime)(end) === tithi;
            if (startTithi === tithi) {
              return (atEnd ? end : findTithiEnd(tithi, start, end)).getTime() - start.getTime();
            }
            return atEnd ? end.getTime() - findTithiEnd(startTithi, start, end).getTime() : 0;
          };
          const isBestKalaDay = (tithi, start, end) => {
            const today2 = tithiOverlapMs(tithi, start, end);
            const prev = tithiOverlapMs(tithi, shiftDays(start, -1), shiftDays(end, -1));
            const next = tithiOverlapMs(tithi, shiftDays(start, 1), shiftDays(end, 1));
            if (today2 === 0 && prev === 0 && next === 0)
              return udayaTithi === tithi;
            return today2 > prev && today2 >= next;
          };
          const ruleDecided = /* @__PURE__ */ new Set();
          const decide = (name, keep, tithi, reason, timing) => {
            if (!keep || masa.isAdhika) {
              suppress(name);
              return;
            }
            if (!festivals.some((f2) => f2.name === name)) {
              const detected2 = (0, detect_tithi_1.detectTithiBasedFestivals)(masaIndex, tithi, (0, calculations_1.getPaksha)(tithi - 1), date, options.vara, false).find((f2) => f2.name === name);
              if (detected2)
                festivals.push(detected2);
            }
            const f = festivals.find((x) => x.name === name);
            if (f)
              f.reason = `${(0, custom_rules_1.tithiLabel)(tithi)} of ${constants_1.masaNames[masaIndex]}: ${reason}`;
            if (f)
              ruleDecided.add(name);
            if (timing)
              attachTiming(name, ...timing);
          };
          const isFirstPurvahnaDay = (tithi) => tithiOverlapMs(tithi, sunrise, midday) > 0 && tithiOverlapMs(tithi, shiftDays(sunrise, -1), shiftDays(midday, -1)) === 0;
          if (masaIndex === 10) {
            decide("Vasant Panchami (Shri Panchami)", isFirstPurvahnaDay(5), 5, "first day on which the tithi prevails during Purvahna (sunrise \u2192 midday)", ["Saraswati Puja", "Purvahna Kala", sunrise, midday]);
          }
          if (masaIndex === 1) {
            const inPurvahna = (k) => {
              const w = kalaWindow(series, today + k, "purvahna");
              return w && tithiOverlapMs(3, new Date(w[0]), new Date(w[1])) > 0;
            };
            const lastsThreeMuhurtas = (k) => {
              const w = kalaWindow(series, today + k, "pratah");
              return !!w && (0, udaya_tithi_1.getTithiAtTime)(new Date(w[1] + MINUTE_MS)) === 3;
            };
            let atKeep;
            if (!inPurvahna(-1) && !inPurvahna(0) && !inPurvahna(1))
              atKeep = udayaTithi === 3;
            else if (!inPurvahna(0))
              atKeep = false;
            else if (inPurvahna(-1))
              atKeep = lastsThreeMuhurtas(0);
            else
              atKeep = !(inPurvahna(1) && lastsThreeMuhurtas(1));
            decide("Akshaya Tritiya", atKeep, 3, "Tritiya prevails during Purvahna (second day only if it lasts 3 muhurtas after sunrise)", ["Akshaya Tritiya Puja", "Purvahna Kala", sunrise, midday]);
            const pradoshToday = tithiOverlapMs(3, options.sunset, pradoshVyapiEnd);
            const pradoshNext = tithiOverlapMs(3, shiftDays(options.sunset, 1), shiftDays(pradoshVyapiEnd, 1));
            const pradoshPrev = tithiOverlapMs(3, shiftDays(options.sunset, -1), shiftDays(pradoshVyapiEnd, -1));
            const parashuramaDay = pradoshToday > 0 && pradoshNext === 0 || pradoshToday === 0 && pradoshPrev === 0 && pradoshNext === 0 && udayaTithi === 3;
            decide("Parashurama Jayanti", parashuramaDay, 3, "tithi prevails at Pradosh (if on two days, the second day)", ["Parashurama Jayanti Puja", "Pradosh Kala", options.sunset, pradoshVyapiEnd]);
          }
          if (masaIndex === 6) {
            const SHRAVANA = 21;
            const ap = (k) => tithiOverlapMs(10, shiftDays(aparahnaStart, k), shiftDays(aparahnaEnd, k));
            const shravanaAt = (k) => (0, day_series_1.getNakshatraAtTime)(shiftDays(aparahnaStart, k), options.ayanamsa) === SHRAVANA || (0, day_series_1.getNakshatraAtTime)(shiftDays(aparahnaEnd, k), options.ayanamsa) === SHRAVANA;
            const [p, c, n] = [ap(-1), ap(0), ap(1)];
            let keep;
            let why;
            if (p === 0 && c === 0 && n === 0) {
              keep = udayaTithi === 10 && !isVriddhiSecondDay;
              why = "tithi touches no Aparahna; Udaya-tithi day";
            } else if (c === 0) {
              keep = false;
              why = "";
            } else if (p > 0) {
              keep = shravanaAt(0) && !shravanaAt(-1);
              why = "tithi touches the Aparahna of two days; the second day because Shravana nakshatra joins only this day's Aparahna";
            } else if (n > 0) {
              keep = !(shravanaAt(1) && !shravanaAt(0));
              why = "tithi touches the Aparahna of two days; the first day (Shravana does not favour the second)";
            } else {
              keep = true;
              why = "tithi prevails at Aparahna only on this day";
            }
            decide("Vijaya Dashami (Dussehra)", keep, 10, why);
          }
          if (masaIndex === 7) {
            decide("Bhai Dooj (Yama Dwitiya)", isBestKalaDay(2, aparahnaStart, aparahnaEnd), 2, "day whose Aparahna holds the most of the tithi");
          }
          if (masaIndex === 6) {
            const ONE_GHATI = 24 * 6e4;
            const pr = (k) => tithiOverlapMs(30, shiftDays(options.sunset, k), shiftDays(pradoshVyapiEnd, k));
            const [p, c, n] = [pr(-1), pr(0), pr(1)];
            let keep;
            let why;
            if (p === 0 && c === 0 && n === 0) {
              keep = udayaTithi === 30 && !isVriddhiSecondDay;
              why = "Amavasya touches no Pradosh; Udaya-tithi day";
            } else if (c === 0) {
              keep = false;
              why = "";
            } else if (p > 0) {
              keep = c >= ONE_GHATI;
              why = "Amavasya prevails at Pradosh on two days; the second day as it holds Amavasya for at least one ghati (24 min) of Pradosh";
            } else if (n > 0) {
              keep = n < ONE_GHATI;
              why = "Amavasya prevails at Pradosh on two days; the first day as the second holds it for less than one ghati (24 min)";
            } else {
              keep = true;
              why = "Amavasya prevails at Pradosh (sunset \u2192 1/5 of the night) only on this day";
            }
            decide("Diwali (Lakshmi Puja)", keep, 30, why);
          }
          if (masaIndex === 11) {
            const dayAt = (k) => {
              if (k === 0)
                return { sr: sunrise, ss: options.sunset };
              const d = series.get(today + k);
              return d ? { sr: d.sunrise, ss: d.sunset } : { sr: shiftDays(sunrise, k), ss: shiftDays(options.sunset, k) };
            };
            const purnimaAt = (t) => (0, udaya_tithi_1.getTithiAtTime)(t) === 15;
            const candidate = (k) => {
              const d = dayAt(k), n = dayAt(k + 1);
              if (purnimaAt(d.ss))
                return purnimaAt(n.ss) ? null : "sunset";
              return purnimaAt(n.sr) && !purnimaAt(n.ss) ? "night" : null;
            };
            const movesToNextDay = (k, kind) => {
              const d = dayAt(k), n = dayAt(k + 1);
              const midnight = new Date((d.ss.getTime() + n.sr.getTime()) / 2);
              const bhadra = (kind === "night" || (0, kala_1.isVishtiKaranaAt)(d.ss)) && (0, kala_1.isVishtiKaranaAt)(midnight);
              return bhadra && purnimaAt(new Date(n.sr.getTime() + 7 * (n.ss.getTime() - n.sr.getTime()) / 8));
            };
            const holikaOn = (k) => {
              const c = candidate(k);
              if (c && !movesToNextDay(k, c)) {
                return { keep: true, why: c === "sunset" ? "Purnima prevails at Pradosh" : "Purnima touches no sunset; observed on the night it begins" };
              }
              const p = candidate(k - 1);
              if (p && movesToNextDay(k - 1, p)) {
                return { keep: true, why: "Bhadra covered the previous night past midnight and Purnima lasts 3\xBD prahars today, so Holika Dahan moves to today's Pradosh" };
              }
              return { keep: false, why: "" };
            };
            const h = holikaOn(0);
            decide("Holika Dahan", h.keep, 15, h.why);
            if (udayaTithi >= 14 && udayaTithi <= 17) {
              decide("Holi (Rangwali / Dhulandi)", holikaOn(-1).keep, 16, "the day after Holika Dahan (Drik Panchang: Rangwali Holi is always the next day of Holika Dahan)");
            } else {
              suppress("Holi (Rangwali / Dhulandi)");
            }
          }
          if (masaIndex === 6 && udayaTithi >= 27) {
            const n = masa.isAdhika ? void 0 : narakChaturdashiDay(series, sunrise, moonriseOn);
            if (n) {
              decide("Naraka Chaturdashi (Choti Diwali)", n.day === today, 29, n.reason, ["Abhyanga Snan", "Moonrise to sunrise", n.window[0], n.window[1]]);
            } else if (masa.isAdhika) {
              suppress("Naraka Chaturdashi (Choti Diwali)");
            }
          }
          if (masaIndex === 4) {
            const SIX_GHATIS_MS = 144 * 60 * 1e3;
            const hasPurnima = (apC, ss) => (0, udaya_tithi_1.getTithiAtTime)(apC) === 15 || (0, udaya_tithi_1.getTithiAtTime)(ss) === 15;
            const bhadraFree = (apC, ss) => (0, udaya_tithi_1.getTithiAtTime)(apC) === 15 && !(0, kala_1.isVishtiKaranaAt)(apC) || (0, udaya_tithi_1.getTithiAtTime)(ss) === 15 && !(0, kala_1.isVishtiKaranaAt)(ss);
            const purnimaLastsSixGhatis = (sr) => (0, udaya_tithi_1.getTithiAtTime)(new Date(sr.getTime() + SIX_GHATIS_MS)) === 15;
            const prevApC = shiftDays(aparahnaCenter, -1);
            const prevSs = shiftDays(options.sunset, -1);
            let keep;
            let why = "";
            if (hasPurnima(aparahnaCenter, options.sunset)) {
              const free = bhadraFree(aparahnaCenter, options.sunset);
              keep = free || !purnimaLastsSixGhatis(nextSunriseTime);
              why = free ? "Purnima prevails at Aparahna/Pradosh without Bhadra" : "Bhadra blocks Aparahna and Pradosh but Purnima lasts < 6 ghatis tomorrow; tie rakhi after Bhadra ends";
            } else if (udayaTithi === 15) {
              keep = !hasPurnima(prevApC, prevSs) || !bhadraFree(prevApC, prevSs) && purnimaLastsSixGhatis(sunrise);
              why = hasPurnima(prevApC, prevSs) ? "Bhadra blocked yesterday's Aparahna/Pradosh and Purnima lasts \u2265 6 ghatis after today's sunrise" : "Purnima prevails at sunrise only";
            } else {
              keep = false;
            }
            decide("Raksha Bandhan", keep, 15, why);
          }
          if (masaIndex === 4 && festivals.some((f) => f.name === "Raksha Bandhan")) {
            if ((0, kala_1.isVishtiKaranaAt)(aparahnaCenter)) {
              const rb = festivals.find((f) => f.name === "Raksha Bandhan");
              if (rb) {
                rb.description = (rb.description ?? "") + " \u26A0 Bhadra (Vishti karana) is active during Aparahna \u2014 tie rakhi only after Bhadra ends.";
              }
            }
          }
          if (masaIndex === 4 && festivals.some((f) => f.name === "Varalakshmi Vratam")) {
            const nextFridayTithi = (0, udaya_tithi_1.getTithiAtTime)(shiftDays(sunrise, 7));
            if (nextFridayTithi >= udayaTithi && nextFridayTithi <= 15)
              suppress("Varalakshmi Vratam");
          }
          if (masaIndex === 2 && udayaTithi === 10) {
            if (masa.isAdhika && !isVriddhiSecondDay && !festivals.some((f) => f.name === "Ganga Dussehra")) {
              const gd = (0, detect_tithi_1.detectTithiBasedFestivals)(2, 10, "Shukla", date, options.vara, false).find((f) => f.name === "Ganga Dussehra");
              if (gd) {
                gd.reason = "Jyeshtha Shukla Dashami of the Adhika Jyeshtha (Dashahara is kept in the Adhika month)";
                festivals.push(gd);
              }
            } else if (!masa.isAdhika) {
              const before = shiftDays(sunrise, -30);
              const sTrop = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, before, true)).elon;
              const mTrop = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, before, true)).elon;
              const prevMasa = (0, calculations_1.getMasa)(sTrop, mTrop, before, "amanta", options.ayanamsa ?? "Lahiri");
              if (prevMasa.isAdhika && prevMasa.index === 2)
                suppress("Ganga Dussehra");
            }
          }
          if (masaIndex === 6 && !masa.isAdhika && (udayaTithi === 8 || udayaTithi === 9 || udayaTithi === 7)) {
            const threeMuhurtas = 3 * dayLen / 15;
            const navamiBeforeSunset = (ss) => (0, udaya_tithi_1.getTithiAtTime)(new Date(ss.getTime() - threeMuhurtas)) === 9;
            const prevSs = shiftDays(options.sunset, -1);
            let keep;
            let why;
            if (udayaTithi !== 9 && navamiBeforeSunset(options.sunset)) {
              keep = true;
              why = "Navami prevails for 3 muhurtas before sunset on the Ashtami day (Purva-viddha)";
            } else if (udayaTithi === 9) {
              keep = !isVriddhiSecondDay && !((0, udaya_tithi_1.getTithiAtTime)(shiftDays(sunrise, -1)) !== 9 && navamiBeforeSunset(prevSs));
              why = "Navami prevails at sunrise";
            } else {
              keep = false;
              why = "";
            }
            decide("Maha Navami", keep, 9, why);
          }
          for (const rule of festival_configs_1.FESTIVAL_KALA_RULES) {
            const diff = (udayaTithi - rule.tithi + 45) % 30 - 15;
            if (diff < -2 || diff > 1)
              continue;
            const ruleMasa = getMasaForTithi(rule.tithi);
            if (rule.masaIndex !== "any" && rule.masaIndex !== ruleMasa)
              continue;
            const isAdh = ruleMasa === masaIndex ? masa.isAdhika : false;
            if (isAdh && !rule.adhikaAllowed) {
              suppress(rule.name);
              continue;
            }
            const sel = kalaRuleDay(series, rule, sunrise, moonriseOn);
            if (!sel)
              continue;
            if (sel.day !== today) {
              suppress(rule.name);
              continue;
            }
            if (!festivals.some((f2) => f2.name === rule.name)) {
              const det = (0, detect_tithi_1.detectTithiBasedFestivals)(ruleMasa, rule.tithi, (0, calculations_1.getPaksha)(rule.tithi - 1), date, options.vara, isAdh).find((f2) => f2.name === rule.name);
              if (!det)
                continue;
              festivals.push(det);
            }
            const f = festivals.find((x) => x.name === rule.name);
            ruleDecided.add(rule.name);
            f.reason = `${(0, custom_rules_1.tithiLabel)(rule.tithi)} of ${constants_1.masaNames[ruleMasa]}: ${sel.reason}`;
            if (sel.window)
              attachTiming(rule.name, rule.timingName ?? rule.name, KALA_LABEL[rule.kala], sel.window[0], sel.window[1]);
          }
          if (masaIndex === 7 && udayaTithi >= 2 && udayaTithi <= 8) {
            const CHHATH = [
              ["Chhath Puja \u2014 Nahay Khay (Day 1)", 4],
              ["Chhath Puja \u2014 Kharna (Day 2)", 5],
              ["Chhath Puja \u2014 Sandhya Arghya (Day 3)", 6],
              ["Chhath Puja \u2014 Usha Arghya (Day 4)", 7]
            ];
            const sandhya = chhathSandhyaDay(series, sunrise);
            for (const [name] of CHHATH)
              suppress(name);
            const k = sandhya === void 0 ? -99 : today - sandhya + 2;
            if (k >= 0 && k <= 3 && !masa.isAdhika) {
              const [name, tithi] = CHHATH[k];
              const f = (0, detect_tithi_1.detectTithiBasedFestivals)(7, tithi, "Shukla", date, options.vara, false).find((x) => x.name === name);
              if (f) {
                f.tithi = k === 2 ? 6 : udayaTithi;
                f.paksha = (0, calculations_1.getPaksha)(f.tithi - 1);
                f.reason = k === 2 ? `${(0, custom_rules_1.tithiLabel)(6)} of ${constants_1.masaNames[7]}: Udaya-Shashthi day (first sunrise within Shashthi, or the day Shashthi falls in) \u2014 Chhath Sandhya Arghya` : `Day ${k + 1} of Chhath Puja: ${["two days before", "the day before", "", "the morning after"][k]} Sandhya Arghya (the Udaya-Shashthi day)`;
                festivals.push(f);
                ruleDecided.add(name);
              }
            }
          }
          if (getMasaForTithi(2) === 0 && (udayaTithi === 30 || udayaTithi <= 3) && !masa.isAdhika) {
            const iv = tithiIntervalNear(1, sunrise);
            if (iv) {
              const first = series.dayNumber(iv.start);
              for (let n = first; n <= first + 2; n++) {
                const ss = series.get(n)?.sunset;
                if (!ss || ss < iv.start || (0, astronomy_engine_1.AngleFromSun)(astronomy_engine_1.Body.Moon, ss) < 10)
                  continue;
                const eq = (0, astronomy_engine_1.Equator)(astronomy_engine_1.Body.Moon, ss, observer, true, true);
                if ((0, astronomy_engine_1.Horizon)(ss, observer, eq.ra, eq.dec).altitude < 8)
                  continue;
                const name = "Cheti Chand (Jhulelal Jayanti)";
                suppress(name);
                if (n === today) {
                  const f = (0, detect_tithi_1.detectTithiBasedFestivals)(0, 2, "Shukla", date, options.vara, false).find((x) => x.name === name);
                  f.reason = "Chandra Darshana: first estimated visible crescent of Chaitra at sunset";
                  festivals.push(f);
                  ruleDecided.add(name);
                }
                break;
              }
            }
          }
          if (masaIndex === 6 && udayaTithi >= 29 || masaIndex === 7 && udayaTithi <= 2) {
            const g = masa.isAdhika ? void 0 : govardhanDay(series, sunrise);
            for (const name of ["Govardhan Puja", "Bali Pratipada"]) {
              if (masa.isAdhika) {
                suppress(name);
                continue;
              }
              if (g === void 0)
                continue;
              suppress(name);
              if (g.day !== today)
                continue;
              const f = (0, detect_tithi_1.detectTithiBasedFestivals)(7, 1, "Shukla", date, options.vara, false).find((x) => x.name === name);
              if (f) {
                f.reason = `${(0, custom_rules_1.tithiLabel)(1)} of ${constants_1.masaNames[7]}: ${g.reason}`;
                festivals.push(f);
                ruleDecided.add(name);
              }
            }
          }
          if (masaIndex === 10 && !masa.isAdhika) {
            const mid = options.sunset.getTime() + (nextSunriseTime.getTime() - options.sunset.getTime()) / 2;
            const window2 = [new Date(mid - 24 * 6e4), new Date(mid + 24 * 6e4)];
            shivaratri = { keep: isBestKalaDay(29, window2[0], window2[1]), window: window2 };
          }
          attachTiming("Vijaya Dashami (Dussehra)", "Vijay Muhurat / Aparahna Puja", "Aparahna Kala", aparahnaStart, aparahnaEnd);
          attachTiming("Bhai Dooj (Yama Dwitiya)", "Bhai Dooj Tilak", "Aparahna Kala", aparahnaStart, aparahnaEnd);
          attachTiming("Diwali (Lakshmi Puja)", "Lakshmi Puja", "Pradosh Kala", pradoshStart, pradoshEnd);
          attachTiming("Holika Dahan", "Holika Dahan", "Pradosh Kala", pradoshStart, pradoshEnd);
          if (festivals.some((f) => f.name === "Raksha Bandhan")) {
            const iv = tithiIntervalNear(15, sunrise);
            if (iv) {
              const ready = Math.max(+sunrise, (+iv.start + +iv.end) / 2);
              const limit = ready >= +pradoshVyapiEnd ? nextSunrise : pradoshVyapiEnd;
              const end = Math.min(+iv.end, +limit);
              const from = Math.max(ready, +aparahnaStart), to = Math.min(end, +aparahnaEnd);
              if (from < to) {
                attachTiming("Raksha Bandhan", "Rakhi Tying", "Aparahna Kala", new Date(from), new Date(to));
              } else if (ready < end) {
                const kala = end <= +aparahnaStart ? "Morning" : ready >= +pradoshVyapiEnd ? "Night" : "Evening";
                attachTiming("Raksha Bandhan", "Rakhi Tying", kala, new Date(ready), new Date(end));
              }
            }
          }
          for (const [name, m] of [["Chaitra Navratri Ghatasthapana", 0], ["Navaratri Ghatasthapana", 6]]) {
            if (udayaTithi !== 30 && udayaTithi > 2 || getMasaForTithi(1) !== m)
              continue;
            const g = ghatasthapanaDay(series, sunrise);
            if (!g)
              continue;
            suppress(name);
            if (g.day !== today)
              continue;
            const at = new Date(g.start.getTime() + 6e4);
            const pm = (0, calculations_1.getMasa)((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, at, true)).elon, (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, at, true)).elon, at, "amanta", options.ayanamsa ?? "Lahiri");
            if (pm.isAdhika)
              continue;
            const f = (0, detect_tithi_1.detectTithiBasedFestivals)(m, 1, "Shukla", date, options.vara, false).find((x) => x.name === name);
            if (!f)
              continue;
            f.reason = `${(0, custom_rules_1.tithiLabel)(1)} of ${constants_1.masaNames[m]}: ${g.reason}`;
            festivals.push(f);
            ruleDecided.add(name);
            attachTiming(name, "Ghatasthapana", "Abhijit Muhurta", abhijitStart, abhijitEnd);
          }
          if (nextSunriseFestNames.size > 0) {
            for (let i = festivals.length - 1; i >= 0; i--) {
              if (nextSunriseFestNames.has(festivals[i].name) && !ruleDecided.has(festivals[i].name) && (!festivals[i].timings || festivals[i].timings.length === 0)) {
                festivals.splice(i, 1);
              }
            }
          }
        }
      }
      {
        const label = tradition === "iskcon" ? "ISKCON" : tradition === "vaishnava" ? "Vaishnava" : "Smarta";
        const attempt = (fn) => {
          try {
            return fn();
          } catch (e) {
            if (e instanceof day_series_1.NoSunriseError)
              return void 0;
            throw e;
          }
        };
        const removeWhere = (pred) => {
          for (let i = festivals.length - 1; i >= 0; i--)
            if (pred(festivals[i]))
              festivals.splice(i, 1);
        };
        const ekT = (0, ekadashi_1.ekadashiTithiNear)(udayaTithi);
        const ek = ekT !== null ? attempt(() => (0, ekadashi_1.resolveEkadashi)(series, today, ekT, tradition)) : void 0;
        if (ekT !== null && ek) {
          removeWhere((f) => f.category === "ekadashi");
          const ekPaksha = ekT === 11 ? "Shukla" : "Krishna";
          const base = (0, detect_tithi_1.detectTithiBasedFestivals)(masaIndex, ekT, ekPaksha, date, options.vara, masa.isAdhika).find((f) => f.category === "ekadashi");
          const name = base?.name ?? (0, ekadashi_names_1.getEkadashiName)(masaIndex, ekPaksha, masa.isAdhika);
          const toWindow = (p) => ({
            date: series.localNoon(p.day),
            start: p.start,
            end: p.end,
            startRule: p.startRule,
            endRule: p.endRule,
            hariVasaraEnd: p.hariVasaraEnd,
            dwadashiEnd: p.dwadashiEnd
          });
          const info = (r, role) => ({
            tradition,
            role,
            ekadashiTithi: ekT,
            fastDate: series.localNoon(r.fastDay),
            gaunaDate: r.gaunaDay !== void 0 ? series.localNoon(r.gaunaDay) : void 0,
            kind: r.kind,
            viddha: r.viddha,
            mahadvadashi: r.mahadvadashi,
            fastDayTithi: r.fastDayTithi,
            parana: toWindow(r.parana),
            gaunaParana: r.gaunaParana ? toWindow(r.gaunaParana) : void 0
          });
          const mhdLabel = ek.mahadvadashi ? ek.mahadvadashi.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("-") + " Mahadvadashi" : void 0;
          const common = { type: "single", date, paksha: ekPaksha, masa: constants_1.masaNames[masaIndex] || "", tradition };
          if (today === ek.fastDay) {
            festivals.push({
              ...common,
              ...base ?? {},
              name,
              category: "ekadashi",
              date,
              tithi: ekT,
              description: (base?.description ? base.description + " " : "") + (mhdLabel ? `[${mhdLabel}] ` : "") + `${label} fast day.`,
              observances: base?.observances ?? ["Fasting", "Vishnu worship"],
              isFastingDay: true,
              tradition,
              ekadashi: info(ek, "fast"),
              reason: ek.reason
            });
          }
          if (ek.gaunaDay !== void 0 && today === ek.gaunaDay) {
            festivals.push({
              ...common,
              name: `Gauna ${name}`,
              category: "ekadashi",
              tithi: ekT,
              description: `Alternate (Gauna) day of ${name} \u2014 for Sannyasis, widows and those seeking moksha; Drik Panchang notes it coincides with the Vaishnava Ekadashi.`,
              observances: ["Optional fasting", "Vishnu worship"],
              isFastingDay: true,
              ekadashi: info(ek, "gauna"),
              reason: `Smarta Gauna Ekadashi: ${ek.reason}`
            });
          }
          if (today === ek.fastDay + 1) {
            const p = ek.parana;
            const end = p.end ?? p.dwadashiEnd ?? options.sunset ?? new Date(p.start.getTime() + 60 * 60 * 1e3);
            festivals.push({
              ...common,
              name: "Ekadashi Parana",
              category: "vrat",
              tithi: udayaTithi,
              description: `Break the ${name} fast (${label}). ` + (p.end ? "Parana window given in timings." : "Break the fast after the given start time.") + (p.hariVasaraEnd ? " Never break the fast during Hari Vasara (first \xBC of Dwadashi)." : "") + (p.end && p.end.getTime() - p.start.getTime() < 48 * 60 * 1e3 ? " \u26A0 Narrow Parana window \u2014 prepare food in advance." : ""),
              observances: ["Break fast with fruits, then light meal", "Avoid sesame (til) on strict Parana days"],
              isFastingDay: false,
              ekadashi: info(ek, "parana"),
              timings: [{ name: "Parana Window", kala: p.startRule + " \u2192 " + (p.endRule ?? "open"), start: p.start, end }],
              reason: p.reason
            });
          }
        }
        if (masaIndex === 4 && !masa.isAdhika && udayaTithi >= 21 && udayaTithi <= 24) {
          const sel = attempt(() => (0, traditions_1.resolveJanmashtami)(series, today, tradition));
          if (sel) {
            removeWhere((f) => f.name === "Krishna Janmashtami");
            if (sel.day === today) {
              const midnight = series.midnight(today);
              const base = (0, detect_tithi_1.detectTithiBasedFestivals)(4, 23, "Krishna", date, options.vara, false).find((f) => f.name === "Krishna Janmashtami");
              festivals.push({
                ...base ?? { name: "Krishna Janmashtami", type: "single", category: "major", date },
                date,
                tithi: 23,
                paksha: "Krishna",
                masa: constants_1.masaNames[4],
                description: `Birth of Lord Krishna \u2014 ${label} Janmashtami` + (sel.rohiniAtMidnight ? " (Rohini nakshatra at Nishita \u2014 Jayanti yoga)." : "."),
                isFastingDay: true,
                tradition,
                timings: [{
                  name: "Midnight Puja",
                  kala: "Nisitha Kala",
                  start: new Date(midnight.getTime() - 24 * 60 * 1e3),
                  end: new Date(midnight.getTime() + 24 * 60 * 1e3)
                }],
                reason: sel.reason
              });
            }
          }
        }
        if (tradition !== "smarta" && masaIndex === 0 && !masa.isAdhika && udayaTithi >= 8 && udayaTithi <= 10) {
          const sel = attempt(() => (0, traditions_1.resolveRamaNavami)(series, today, tradition));
          if (sel !== void 0) {
            removeWhere((f) => f.name === "Rama Navami");
            if (sel) {
              const base = (0, detect_tithi_1.detectTithiBasedFestivals)(0, 9, "Shukla", date, options.vara, false).find((f) => f.name === "Rama Navami");
              if (base) {
                base.tradition = tradition;
                base.reason = sel.reason;
                if (options.sunset) {
                  const len = options.sunset.getTime() - sunrise.getTime();
                  base.timings = [{
                    name: "Rama Navami Puja",
                    kala: "Madhyahna Kala",
                    start: new Date(sunrise.getTime() + 2 * len / 5),
                    end: new Date(sunrise.getTime() + 3 * len / 5)
                  }];
                }
                festivals.push(base);
              }
            }
          }
        }
      }
      if (masaIndex === 10 && !masa.isAdhika) {
        const CHATURDASHI = 29;
        const keep = shivaratri ? shivaratri.keep : udayaTithi === CHATURDASHI;
        if (keep && !festivals.some((f) => f.name === "Maha Shivaratri")) {
          festivals.push({
            name: "Maha Shivaratri",
            type: "single",
            category: "major",
            date,
            tithi: CHATURDASHI,
            paksha: "Krishna",
            masa: constants_1.masaNames[masaIndex],
            description: "Great night of Shiva \u2014 observed on the night when Chaturdashi prevails at Nisitha (true midnight)",
            observances: ["Fasting", "All-night vigil", "Rudrabhishek", "Shiva puja"],
            isFastingDay: true,
            timings: shivaratri ? [{ name: "Nisitha Puja (Midnight)", kala: "Nisitha Kala", start: shivaratri.window[0], end: shivaratri.window[1] }] : void 0,
            reason: shivaratri ? `${(0, custom_rules_1.tithiLabel)(CHATURDASHI)} of ${constants_1.masaNames[masaIndex]}: night whose Nishita (Hindu midnight \xB1 24 min) holds the most of the tithi (Udaya-tithi day if it touches no Nishita)` : `${(0, custom_rules_1.tithiLabel)(CHATURDASHI)} of ${constants_1.masaNames[masaIndex]} prevails at sunrise (no sunset: Nishita not computable)`
          });
        }
      }
      if (!isVriddhiSecondDay && !masa.isAdhika) {
        const multiDayFestivals = getMultiDayFestivals(masaIndex, udayaTithi, date, options);
        festivals.push(...multiDayFestivals);
      }
      if (options.includeMultiDaySpans && masaIndex === 5 && !masa.isAdhika && udayaTithi >= 15) {
        const pp = constants_1.MULTI_DAY_FESTIVALS.pitru_paksha;
        for (let t = Math.max(pp.startTithi, udayaTithi); t <= Math.min(pp.endTithi, udayaTithi + 2); t++) {
          const k = t - pp.startTithi;
          const rule = { name: pp.dailyNames[k], masaIndex: 5, tithi: t, kala: "aparahna", neither: "earlier", source: "" };
          const sel = kalaRuleDay(series, rule, sunrise, moonriseOn);
          const onToday = sel ? sel.day === today : t === udayaTithi && !isVriddhiSecondDay;
          if (!onToday)
            continue;
          festivals.push({
            name: pp.dailyNames[k],
            type: "span",
            category: "major",
            date,
            tithi: t,
            masa: constants_1.masaNames[5],
            spanDays: pp.spanDays,
            dailyNames: pp.dailyNames,
            description: `${pp.description} (Day ${k + 1} of ${pp.spanDays})`,
            reason: `Day ${k + 1} of Pitru Paksha: ${(0, custom_rules_1.tithiLabel)(t)} of ${constants_1.masaNames[5]}: ` + (sel ? sel.reason : "prevails at sunrise (no sunset: Aparahna not computable)")
          });
        }
      }
      if (options.nakshatra !== void 0 && options.sunRashi !== void 0) {
        (0, detect_nakshatra_1.getNakshatraBasedFestivals)(options.nakshatra, options.sunRashi, udayaTithi, date, festivals, series, today);
      }
      const solarFestivals = getSolarFestivals(date, options, series);
      for (const f of solarFestivals)
        f.reason = f.reason ?? "Solar festival tied to the Sankranti (Sun entering a sidereal sign)";
      festivals.push(...solarFestivals);
      const rules = [...(0, custom_rules_1.getRegisteredFestivalRules)(), ...options.customRules ?? []];
      if (rules.length > 0) {
        for (const f of (0, custom_rules_1.evaluateCustomRules)(rules, {
          date,
          sunrise,
          sunset: options.sunset,
          series,
          today,
          vara: options.vara,
          nakshatra: options.nakshatra
        })) {
          if (!festivals.some((x) => x.name === f.name))
            festivals.push(f);
        }
      }
      for (const f of festivals) {
        f.reason = f.reason ?? "Matched the festival table for this day";
      }
      return options.includeRegional ? (0, custom_rules_1.filterByRegion)(festivals, options.includeRegional) : festivals;
    }
    function getFestivalsByTithi(masaIndex, isAdhika, udayaTithi, paksha, vara) {
      const stubDate = /* @__PURE__ */ new Date();
      const festivals = (0, detect_tithi_1.detectTithiBasedFestivals)(masaIndex, udayaTithi, paksha, stubDate, vara, isAdhika);
      return festivals.map((f) => f.name);
    }
    function getUpcomingFestivals(options) {
      const { date, observer, days = 30, categories, calendarType = "purnimanta", timeZone } = options;
      const MS_PER_DAY = 24 * 60 * 60 * 1e3;
      const allFestivals = [];
      (0, astro_utils_1.validateTimeZone)(options);
      let instant = date;
      for (let i = 0; i < days; i++) {
        const day = timeZone !== void 0 ? (0, timezone_1.getCivilDay)(timeZone, instant) : void 0;
        const d = day?.noon ?? instant;
        instant = new Date(day ? day.end.getTime() + 1 : d.getTime() + MS_PER_DAY);
        const { getVara, getMasa, getPaksha, getTithi, getNakshatra } = require_calculations();
        const { getAyanamsa: getAya } = require_ayanamsa2();
        const sunrise = (0, rise_set_1.getSunrise)(d, observer, options);
        const sunset = (0, rise_set_1.getSunset)(d, observer, options);
        const anchorDate = sunrise || d;
        const ayanamsa = getAya(anchorDate);
        const nextSunrise = (0, rise_set_1.getSunrise)(instant, observer, options);
        const { Body: B, GeoVector: GV, Ecliptic: Ecl } = require_astronomy();
        const sunVec = GV(B.Sun, anchorDate, true);
        const moonVec = GV(B.Moon, anchorDate, true);
        const sunLon = (Ecl(sunVec).elon - ayanamsa + 360) % 360;
        const moonLon = (Ecl(moonVec).elon - ayanamsa + 360) % 360;
        const tithi = getTithi(sunLon, moonLon);
        const masa = getMasa(sunLon, moonLon, anchorDate, calendarType);
        const paksha = getPaksha(tithi);
        const vara = getVara(d, observer, timeZone ?? options.timezoneOffset);
        const nakshatra = getNakshatra(moonLon);
        const { getRashi: getR } = require_calculations();
        const sunRashi = getR(sunLon).index;
        const dayFestivals = getFestivals({
          date: d,
          observer,
          sunrise: sunrise || d,
          sunset: sunset || void 0,
          nextSunrise: nextSunrise || void 0,
          masa,
          paksha,
          tithi: tithi + 1,
          nakshatra,
          sunRashi,
          vara,
          includeSolarFestivals: true,
          includeMultiDaySpans: false,
          calendarType,
          ...timeZone !== void 0 ? { timeZone } : { timezoneOffset: options.timezoneOffset },
          tradition: options.tradition
        });
        const seen = /* @__PURE__ */ new Set();
        for (const f of dayFestivals) {
          if (categories && !categories.includes(f.category))
            continue;
          if (seen.has(f.name))
            continue;
          seen.add(f.name);
          f.date = d;
          allFestivals.push(f);
        }
      }
      return allFestivals;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/eclipse/index.js
var require_eclipse = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/eclipse/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getGrahana = getGrahana;
    var astro_utils_1 = require_astro_utils();
    var astronomy_engine_1 = require_astronomy();
    var rise_set_1 = require_rise_set();
    var MS_PER_MINUTE = 60 * 1e3;
    var MS_PER_HOUR = 60 * MS_PER_MINUTE;
    var MS_PER_DAY = 24 * MS_PER_HOUR;
    var PRAHARA_MS = 3 * MS_PER_HOUR;
    var SUN_RADIUS_KM2 = 695700;
    var EARTH_ECLIPSE_RADIUS_KM2 = 6371 + 88;
    var EARTH_EQUATORIAL_RADIUS_KM2 = 6378.1366;
    var MOON_MEAN_RADIUS_KM = 1737.4;
    var MOON_POLAR_RADIUS_KM2 = 1736;
    var addMs = (d, ms) => new Date(d.getTime() + ms);
    function toSubtype(kind) {
      switch (String(kind).toLowerCase()) {
        case "total":
          return "Total";
        case "annular":
          return "Annular";
        case "penumbral":
          return "Penumbral";
        default:
          return "Partial";
      }
    }
    function discOverlap(a, b, c) {
      if (c >= a + b)
        return 0;
      if (c === 0)
        return a <= b ? 1 : b * b / (a * a);
      const x = (a * a - b * b + c * c) / (2 * c);
      const radicand = a * a - x * x;
      if (radicand <= 0)
        return a <= b ? 1 : b * b / (a * a);
      const y = Math.sqrt(radicand);
      const lens1 = a * a * Math.acos(x / a) - x * y;
      const lens2 = b * b * Math.acos((c - x) / b) - (c - x) * y;
      return (lens1 + lens2) / (Math.PI * a * a);
    }
    function lunarMagnitudes(t) {
      const s = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, t, true);
      const m = (0, astronomy_engine_1.GeoMoon)(t);
      const u = -(s.x * m.x + s.y * m.y + s.z * m.z) / (s.x * s.x + s.y * s.y + s.z * s.z);
      const r = astronomy_engine_1.KM_PER_AU * Math.hypot(-u * s.x - m.x, -u * s.y - m.y, -u * s.z - m.z);
      const umbra = SUN_RADIUS_KM2 - (1 + u) * (SUN_RADIUS_KM2 - EARTH_ECLIPSE_RADIUS_KM2);
      const penumbra = -SUN_RADIUS_KM2 + (1 + u) * (SUN_RADIUS_KM2 + EARTH_ECLIPSE_RADIUS_KM2);
      return {
        umbral: (umbra + MOON_MEAN_RADIUS_KM - r) / (2 * MOON_MEAN_RADIUS_KM),
        penumbral: (penumbra + MOON_MEAN_RADIUS_KM - r) / (2 * MOON_MEAN_RADIUS_KM)
      };
    }
    function solarCoverage(t, observer) {
      const s = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, t, true);
      const m = (0, astronomy_engine_1.GeoMoon)(t);
      const o = (0, astronomy_engine_1.ObserverVector)(t, observer, false);
      const lo = new astronomy_engine_1.Vector(o.x - m.x, o.y - m.y, o.z - m.z, m.t);
      const ho = new astronomy_engine_1.Vector(m.x - s.x + lo.x, m.y - s.y + lo.y, m.z - s.z + lo.z, m.t);
      const sunR = Math.asin(SUN_RADIUS_KM2 / astronomy_engine_1.KM_PER_AU / ho.Length());
      const moonR = Math.asin(MOON_POLAR_RADIUS_KM2 / astronomy_engine_1.KM_PER_AU / lo.Length());
      const sep = (0, astronomy_engine_1.AngleBetween)(lo, ho) * astronomy_engine_1.DEG2RAD;
      return { magnitude: Math.max(0, (sunR + moonR - sep) / (2 * sunR)), obscuration: discOverlap(sunR, moonR, sep) };
    }
    function globalSolarContacts(peak) {
      const f = (ms) => {
        const t = new Date(ms);
        const s = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, t, true), m = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, t, true);
        const ds = s.Length() * astronomy_engine_1.KM_PER_AU, dm = m.Length() * astronomy_engine_1.KM_PER_AU;
        const limit = Math.asin(SUN_RADIUS_KM2 / ds) + Math.asin(MOON_MEAN_RADIUS_KM / dm) + Math.asin(EARTH_EQUATORIAL_RADIUS_KM2 / dm) - Math.asin(EARTH_EQUATORIAL_RADIUS_KM2 / ds);
        return (0, astronomy_engine_1.AngleBetween)(s, m) * astronomy_engine_1.DEG2RAD - limit;
      };
      const root = (inside, outside) => {
        while (Math.abs(outside - inside) > 1e3) {
          const mid = (inside + outside) / 2;
          if (f(mid) < 0)
            inside = mid;
          else
            outside = mid;
        }
        return new Date(Math.round((inside + outside) / 2));
      };
      const p = peak.getTime();
      return { begin: root(p, p - 5 * MS_PER_HOUR), end: root(p, p + 5 * MS_PER_HOUR) };
    }
    function isUp(search, t, fallback) {
      const rise = search(1, t, 1.5), set = search(-1, t, 1.5);
      if (!rise && !set)
        return fallback();
      return !!set && (!rise || set.ut < rise.ut);
    }
    function clipToHorizon(search, a, b, fallback) {
      const spanDays = (b.getTime() - a.getTime()) / MS_PER_DAY;
      let start = a;
      if (!isUp(search, a, fallback)) {
        const rise = search(1, a, spanDays);
        if (!rise || rise.date > b)
          return null;
        start = rise.date;
      }
      const set = search(-1, start, spanDays);
      return { start, end: set && set.date < b ? set.date : b };
    }
    function praharaStarts(t, n, observer, opts) {
      const sun = (direction, start) => (0, rise_set_1.searchSunHorizon)(observer, direction, start, 2, opts.sunriseMode, opts.sunLimb);
      const events = [];
      let s = addMs(t, -2 * MS_PER_DAY);
      for (let i = 0; i < 12; i++) {
        const r = sun(1, s), st = sun(-1, s);
        const next = r && st ? Math.min(r.date.getTime(), st.date.getTime()) : (r ?? st)?.date.getTime();
        if (next === void 0)
          break;
        events.push(next);
        if (next > t.getTime())
          break;
        s = new Date(next + MS_PER_MINUTE);
      }
      const bounds = [];
      for (let i = 0; i + 1 < events.length; i++) {
        for (let q = 0; q < 4; q++)
          bounds.push(events[i] + (events[i + 1] - events[i]) * q / 4);
      }
      let k = -1;
      for (let i = 0; i < bounds.length; i++)
        if (bounds[i] <= t.getTime())
          k = i;
      if (k < n || events[events.length - 1] <= t.getTime()) {
        const lmt = observer.longitude / 15 * MS_PER_HOUR;
        const start = Math.floor((t.getTime() + lmt) / PRAHARA_MS) * PRAHARA_MS - lmt;
        return [new Date(start - n * PRAHARA_MS), new Date(start - PRAHARA_MS)];
      }
      return [new Date(bounds[k - n]), new Date(bounds[k - 1])];
    }
    var lmtDay = (t, observer) => Math.floor((t.getTime() + observer.longitude / 15 * MS_PER_HOUR) / MS_PER_DAY);
    function observance(type, visible, observer, opts) {
      const [sutak, vulnerable] = praharaStarts(visible.start, type === "Chandra Grahan" ? 3 : 4, observer, opts);
      return {
        sutakKaal: { start: sutak, end: visible.end },
        sutakKaalVulnerable: { start: vulnerable, end: visible.end },
        punyaKala: { start: visible.start, end: visible.end }
      };
    }
    var NO_OBSERVANCE = { sutakKaal: null, sutakKaalVulnerable: null, punyaKala: null };
    function describe(info) {
      if (!info.visible)
        return `${info.subtype} ${info.type} \u2014 not visible from this location`;
      const amount = info.type === "Surya Grahan" ? `${(info.obscuration * 100).toFixed(1)}% obscuration` : info.subtype === "Penumbral" ? `penumbral magnitude ${info.penumbralMagnitude.toFixed(2)}` : `umbral magnitude ${info.magnitude.toFixed(2)}`;
      const note = info.subtype === "Penumbral" ? " \u2014 penumbral, no Sutak observed" : "";
      return `${info.localSubtype} ${info.type} \u2014 visible (${amount})${note}`;
    }
    function lunarEclipseOn(day, observer, opts) {
      const info = (0, astronomy_engine_1.SearchLunarEclipse)(new Date((day - 3) * MS_PER_DAY));
      const peak = info.peak.date;
      if (lmtDay(peak, observer) !== day)
        return null;
      const at = (minutes) => addMs(peak, minutes * MS_PER_MINUTE);
      const subtype = toSubtype(info.kind);
      const umbral = info.sd_partial > 0;
      const contact = {
        firstContact: at(-(umbral ? info.sd_partial : info.sd_penum)),
        lastContact: at(umbral ? info.sd_partial : info.sd_penum),
        totalityBegin: info.sd_total > 0 ? at(-info.sd_total) : null,
        totalityEnd: info.sd_total > 0 ? at(info.sd_total) : null,
        peak,
        penumbralBegin: at(-info.sd_penum),
        penumbralEnd: at(info.sd_penum)
      };
      const moon = (direction, start, limitDays) => (0, rise_set_1.searchMoonHorizon)(observer, direction, start, limitDays, opts.moonLimb ?? "centre");
      const moonAltitude = () => {
        const eq = (0, astronomy_engine_1.Equator)(astronomy_engine_1.Body.Moon, contact.firstContact, observer, true, true);
        return (0, astronomy_engine_1.Horizon)(contact.firstContact, observer, eq.ra, eq.dec).altitude > 0;
      };
      const visible = clipToHorizon(moon, contact.firstContact, contact.lastContact, moonAltitude);
      const seesTotality = !!visible && !!contact.totalityBegin && visible.start < contact.totalityEnd && visible.end > contact.totalityBegin;
      const magnitudes = lunarMagnitudes(peak);
      const result = {
        type: "Chandra Grahan",
        subtype,
        localSubtype: !visible ? null : subtype === "Total" && !seesTotality ? "Partial" : subtype,
        isVisible: !!visible,
        magnitude: magnitudes.umbral,
        penumbralMagnitude: magnitudes.penumbral,
        obscuration: umbral ? info.obscuration : 0,
        contact,
        visible,
        ...visible && umbral ? observance("Chandra Grahan", visible, observer, opts) : NO_OBSERVANCE
      };
      return { ...result, description: describe(result) };
    }
    function solarEclipseOn(day, observer, opts) {
      const global = (0, astronomy_engine_1.SearchGlobalSolarEclipse)(new Date((day - 3) * MS_PER_DAY));
      const globalPeak = global.peak.date;
      if (Math.abs(lmtDay(globalPeak, observer) - day) > 1)
        return null;
      const local = (0, astronomy_engine_1.SearchLocalSolarEclipse)(addMs(globalPeak, -MS_PER_DAY), observer);
      const here = Math.abs(local.peak.time.date.getTime() - globalPeak.getTime()) < MS_PER_DAY ? local : null;
      const peak = here ? here.peak.time.date : globalPeak;
      if (lmtDay(peak, observer) !== day)
        return null;
      const subtype = toSubtype(global.kind);
      const sun = (direction, start, limitDays) => (0, rise_set_1.searchSunHorizon)(observer, direction, start, limitDays, opts.sunriseMode, opts.sunLimb);
      if (!here) {
        const { begin, end } = globalSolarContacts(globalPeak);
        const result2 = {
          type: "Surya Grahan",
          subtype,
          localSubtype: null,
          isVisible: false,
          magnitude: 0,
          penumbralMagnitude: null,
          obscuration: 0,
          contact: { firstContact: begin, lastContact: end, totalityBegin: null, totalityEnd: null, peak, penumbralBegin: null, penumbralEnd: null },
          visible: null,
          ...NO_OBSERVANCE
        };
        return { ...result2, description: describe(result2) };
      }
      const contact = {
        firstContact: here.partial_begin.time.date,
        lastContact: here.partial_end.time.date,
        totalityBegin: here.total_begin?.time.date ?? null,
        totalityEnd: here.total_end?.time.date ?? null,
        peak,
        penumbralBegin: null,
        penumbralEnd: null
      };
      const sunAltitude = () => here.peak.altitude > 0;
      const visible = clipToHorizon(sun, contact.firstContact, contact.lastContact, sunAltitude);
      const visiblePeak = !visible ? null : peak < visible.start ? visible.start : peak > visible.end ? visible.end : peak;
      const coverage = !visiblePeak ? { magnitude: 0, obscuration: 0 } : visiblePeak === peak ? { magnitude: solarCoverage(peak, observer).magnitude, obscuration: here.obscuration } : solarCoverage(visiblePeak, observer);
      const localKind = toSubtype(here.kind);
      const seesCentral = !!visible && !!contact.totalityBegin && visible.start < contact.totalityEnd && visible.end > contact.totalityBegin;
      const result = {
        type: "Surya Grahan",
        subtype,
        localSubtype: !visible ? null : localKind !== "Partial" && !seesCentral ? "Partial" : localKind,
        isVisible: !!visible,
        magnitude: coverage.magnitude,
        penumbralMagnitude: null,
        obscuration: coverage.obscuration,
        contact,
        visible,
        ...visible ? observance("Surya Grahan", visible, observer, opts) : NO_OBSERVANCE
      };
      return { ...result, description: describe(result) };
    }
    function getGrahana(tithi, date, observer, timezoneOffset, _sunrise, _nextSunrise, options = {}) {
      const day = (0, astro_utils_1.civilDateMs)(date, timezoneOffset) / MS_PER_DAY;
      const fromPurnima = Math.abs(tithi - 14);
      const fromAmavasya = Math.min(Math.abs(tithi - 29), tithi + 1);
      if (fromPurnima > 2 && fromAmavasya > 2)
        return null;
      return fromPurnima <= 2 ? lunarEclipseOn(day, observer, options) : solarEclipseOn(day, observer, options);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/i18n/index.js
var require_i18n = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/i18n/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LOCALE_STATUS = void 0;
    exports.registerLocale = registerLocale;
    exports.getSupportedLocales = getSupportedLocales;
    exports.getLocaleDictionary = getLocaleDictionary;
    exports.translateName = translateName;
    exports.getLocalizedNames = getLocalizedNames;
    var data_1 = require_data();
    var PLANETS_EN = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu", "Uranus", "Neptune", "Pluto"];
    var identity = (names) => Object.fromEntries(names.map((n) => [n, n]));
    var zip = (keys, values) => Object.fromEntries(keys.map((k, i) => [k, values[i]]));
    var en = {
      tithi: data_1.tithiNames.map((n, i) => i === 29 ? "Amavasya" : n),
      nakshatra: [...data_1.nakshatraNames],
      yoga: [...data_1.yogaNames],
      karana: identity(data_1.karanaNames),
      vara: [...data_1.dayNames],
      masa: [...data_1.masaNames],
      rashi: [...data_1.rashiNames],
      paksha: identity(data_1.pakshaNames),
      ritu: identity(data_1.rituNames),
      ayana: identity(data_1.ayanaNames),
      planet: identity(PLANETS_EN),
      adhika: "Adhika",
      solarMonth: ["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena"]
    };
    var hiTithi = [
      "\u092A\u094D\u0930\u0924\u093F\u092A\u0926\u093E",
      "\u0926\u094D\u0935\u093F\u0924\u0940\u092F\u093E",
      "\u0924\u0943\u0924\u0940\u092F\u093E",
      "\u091A\u0924\u0941\u0930\u094D\u0925\u0940",
      "\u092A\u0902\u091A\u092E\u0940",
      "\u0937\u0937\u094D\u0920\u0940",
      "\u0938\u092A\u094D\u0924\u092E\u0940",
      "\u0905\u0937\u094D\u091F\u092E\u0940",
      "\u0928\u0935\u092E\u0940",
      "\u0926\u0936\u092E\u0940",
      "\u090F\u0915\u093E\u0926\u0936\u0940",
      "\u0926\u094D\u0935\u093E\u0926\u0936\u0940",
      "\u0924\u094D\u0930\u092F\u094B\u0926\u0936\u0940",
      "\u091A\u0924\u0941\u0930\u094D\u0926\u0936\u0940"
    ];
    var hi = {
      tithi: [...hiTithi, "\u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E", ...hiTithi, "\u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E"],
      nakshatra: [
        "\u0905\u0936\u094D\u0935\u093F\u0928\u0940",
        "\u092D\u0930\u0923\u0940",
        "\u0915\u0943\u0924\u094D\u0924\u093F\u0915\u093E",
        "\u0930\u094B\u0939\u093F\u0923\u0940",
        "\u092E\u0943\u0917\u0936\u093F\u0930\u093E",
        "\u0906\u0930\u094D\u0926\u094D\u0930\u093E",
        "\u092A\u0941\u0928\u0930\u094D\u0935\u0938\u0941",
        "\u092A\u0941\u0937\u094D\u092F",
        "\u0906\u0936\u094D\u0932\u0947\u0937\u093E",
        "\u092E\u0918\u093E",
        "\u092A\u0942\u0930\u094D\u0935\u093E \u092B\u093E\u0932\u094D\u0917\u0941\u0928\u0940",
        "\u0909\u0924\u094D\u0924\u0930\u093E \u092B\u093E\u0932\u094D\u0917\u0941\u0928\u0940",
        "\u0939\u0938\u094D\u0924",
        "\u091A\u093F\u0924\u094D\u0930\u093E",
        "\u0938\u094D\u0935\u093E\u0924\u093F",
        "\u0935\u093F\u0936\u093E\u0916\u093E",
        "\u0905\u0928\u0941\u0930\u093E\u0927\u093E",
        "\u091C\u094D\u092F\u0947\u0937\u094D\u0920\u093E",
        "\u092E\u0942\u0932",
        "\u092A\u0942\u0930\u094D\u0935\u093E\u0937\u093E\u0922\u093C\u093E",
        "\u0909\u0924\u094D\u0924\u0930\u093E\u0937\u093E\u0922\u093C\u093E",
        "\u0936\u094D\u0930\u0935\u0923",
        "\u0927\u0928\u093F\u0937\u094D\u0920\u093E",
        "\u0936\u0924\u092D\u093F\u0937\u093E",
        "\u092A\u0942\u0930\u094D\u0935\u093E \u092D\u093E\u0926\u094D\u0930\u092A\u0926",
        "\u0909\u0924\u094D\u0924\u0930\u093E \u092D\u093E\u0926\u094D\u0930\u092A\u0926",
        "\u0930\u0947\u0935\u0924\u0940"
      ],
      yoga: [
        "\u0935\u093F\u0937\u094D\u0915\u092E\u094D\u092D",
        "\u092A\u094D\u0930\u0940\u0924\u093F",
        "\u0906\u092F\u0941\u0937\u094D\u092E\u093E\u0928",
        "\u0938\u094C\u092D\u093E\u0917\u094D\u092F",
        "\u0936\u094B\u092D\u0928",
        "\u0905\u0924\u093F\u0917\u0923\u094D\u0921",
        "\u0938\u0941\u0915\u0930\u094D\u092E\u093E",
        "\u0927\u0943\u0924\u093F",
        "\u0936\u0942\u0932",
        "\u0917\u0923\u094D\u0921",
        "\u0935\u0943\u0926\u094D\u0927\u093F",
        "\u0927\u094D\u0930\u0941\u0935",
        "\u0935\u094D\u092F\u093E\u0918\u093E\u0924",
        "\u0939\u0930\u094D\u0937\u0923",
        "\u0935\u091C\u094D\u0930",
        "\u0938\u093F\u0926\u094D\u0927\u093F",
        "\u0935\u094D\u092F\u0924\u0940\u092A\u093E\u0924",
        "\u0935\u0930\u0940\u092F\u093E\u0928",
        "\u092A\u0930\u093F\u0918",
        "\u0936\u093F\u0935",
        "\u0938\u093F\u0926\u094D\u0927",
        "\u0938\u093E\u0927\u094D\u092F",
        "\u0936\u0941\u092D",
        "\u0936\u0941\u0915\u094D\u0932",
        "\u092C\u094D\u0930\u0939\u094D\u092E",
        "\u0907\u0928\u094D\u0926\u094D\u0930",
        "\u0935\u0948\u0927\u0943\u0924\u093F"
      ],
      karana: zip(data_1.karanaNames, ["\u092C\u0935", "\u092C\u093E\u0932\u0935", "\u0915\u094C\u0932\u0935", "\u0924\u0948\u0924\u093F\u0932", "\u0917\u0930", "\u0935\u0923\u093F\u091C", "\u0935\u093F\u0937\u094D\u091F\u093F", "\u0936\u0915\u0941\u0928\u093F", "\u091A\u0924\u0941\u0937\u094D\u092A\u0926", "\u0928\u093E\u0917", "\u0915\u093F\u0902\u0938\u094D\u0924\u0941\u0918\u094D\u0928"]),
      vara: ["\u0930\u0935\u093F\u0935\u093E\u0930", "\u0938\u094B\u092E\u0935\u093E\u0930", "\u092E\u0902\u0917\u0932\u0935\u093E\u0930", "\u092C\u0941\u0927\u0935\u093E\u0930", "\u0917\u0941\u0930\u0941\u0935\u093E\u0930", "\u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930", "\u0936\u0928\u093F\u0935\u093E\u0930"],
      masa: ["\u091A\u0948\u0924\u094D\u0930", "\u0935\u0948\u0936\u093E\u0916", "\u091C\u094D\u092F\u0947\u0937\u094D\u0920", "\u0906\u0937\u093E\u0922\u093C", "\u0936\u094D\u0930\u093E\u0935\u0923", "\u092D\u093E\u0926\u094D\u0930\u092A\u0926", "\u0906\u0936\u094D\u0935\u093F\u0928", "\u0915\u093E\u0930\u094D\u0924\u093F\u0915", "\u092E\u093E\u0930\u094D\u0917\u0936\u0940\u0930\u094D\u0937", "\u092A\u094C\u0937", "\u092E\u093E\u0918", "\u092B\u093E\u0932\u094D\u0917\u0941\u0928"],
      rashi: ["\u092E\u0947\u0937", "\u0935\u0943\u0937\u092D", "\u092E\u093F\u0925\u0941\u0928", "\u0915\u0930\u094D\u0915", "\u0938\u093F\u0902\u0939", "\u0915\u0928\u094D\u092F\u093E", "\u0924\u0941\u0932\u093E", "\u0935\u0943\u0936\u094D\u091A\u093F\u0915", "\u0927\u0928\u0941", "\u092E\u0915\u0930", "\u0915\u0941\u092E\u094D\u092D", "\u092E\u0940\u0928"],
      paksha: zip(data_1.pakshaNames, ["\u0936\u0941\u0915\u094D\u0932", "\u0915\u0943\u0937\u094D\u0923"]),
      ritu: zip(data_1.rituNames, ["\u0935\u0938\u0928\u094D\u0924", "\u0917\u094D\u0930\u0940\u0937\u094D\u092E", "\u0935\u0930\u094D\u0937\u093E", "\u0936\u0930\u0926", "\u0939\u0947\u092E\u0928\u094D\u0924", "\u0936\u093F\u0936\u093F\u0930"]),
      ayana: zip(data_1.ayanaNames, ["\u0909\u0924\u094D\u0924\u0930\u093E\u092F\u0923", "\u0926\u0915\u094D\u0937\u093F\u0923\u093E\u092F\u0928"]),
      planet: zip(PLANETS_EN, ["\u0938\u0942\u0930\u094D\u092F", "\u091A\u0928\u094D\u0926\u094D\u0930", "\u092E\u0902\u0917\u0932", "\u092C\u0941\u0927", "\u0917\u0941\u0930\u0941", "\u0936\u0941\u0915\u094D\u0930", "\u0936\u0928\u093F", "\u0930\u093E\u0939\u0941", "\u0915\u0947\u0924\u0941", "\u0905\u0930\u0941\u0923", "\u0935\u0930\u0941\u0923", "\u092F\u092E"]),
      adhika: "\u0905\u0927\u093F\u0915"
    };
    var taTithi = [
      "\u0BAA\u0BBF\u0BB0\u0BA4\u0BAE\u0BC8",
      "\u0BA4\u0BC1\u0BB5\u0BBF\u0BA4\u0BBF\u0BAF\u0BC8",
      "\u0BA4\u0BBF\u0BB0\u0BC1\u0BA4\u0BBF\u0BAF\u0BC8",
      "\u0B9A\u0BA4\u0BC1\u0BB0\u0BCD\u0BA4\u0BCD\u0BA4\u0BBF",
      "\u0BAA\u0B9E\u0BCD\u0B9A\u0BAE\u0BBF",
      "\u0B9A\u0BB7\u0BCD\u0B9F\u0BBF",
      "\u0B9A\u0BAA\u0BCD\u0BA4\u0BAE\u0BBF",
      "\u0B85\u0BB7\u0BCD\u0B9F\u0BAE\u0BBF",
      "\u0BA8\u0BB5\u0BAE\u0BBF",
      "\u0BA4\u0B9A\u0BAE\u0BBF",
      "\u0B8F\u0B95\u0BBE\u0BA4\u0B9A\u0BBF",
      "\u0BA4\u0BC1\u0BB5\u0BBE\u0BA4\u0B9A\u0BBF",
      "\u0BA4\u0BBF\u0BB0\u0BAF\u0BCB\u0BA4\u0B9A\u0BBF",
      "\u0B9A\u0BA4\u0BC1\u0BB0\u0BCD\u0BA4\u0BCD\u0BA4\u0B9A\u0BBF"
    ];
    var ta = {
      tithi: [...taTithi, "\u0BAA\u0BCC\u0BB0\u0BCD\u0BA3\u0BAE\u0BBF", ...taTithi, "\u0B85\u0BAE\u0BBE\u0BB5\u0BBE\u0B9A\u0BC8"],
      nakshatra: [
        "\u0B85\u0B9A\u0BC1\u0BB5\u0BBF\u0BA9\u0BBF",
        "\u0BAA\u0BB0\u0BA3\u0BBF",
        "\u0B95\u0BBE\u0BB0\u0BCD\u0BA4\u0BCD\u0BA4\u0BBF\u0B95\u0BC8",
        "\u0BB0\u0BCB\u0B95\u0BBF\u0BA3\u0BBF",
        "\u0BAE\u0BBF\u0BB0\u0BC1\u0B95\u0B9A\u0BC0\u0BB0\u0BBF\u0B9F\u0BAE\u0BCD",
        "\u0BA4\u0BBF\u0BB0\u0BC1\u0BB5\u0BBE\u0BA4\u0BBF\u0BB0\u0BC8",
        "\u0BAA\u0BC1\u0BA9\u0BB0\u0BCD\u0BAA\u0BC2\u0B9A\u0BAE\u0BCD",
        "\u0BAA\u0BC2\u0B9A\u0BAE\u0BCD",
        "\u0B86\u0BAF\u0BBF\u0BB2\u0BCD\u0BAF\u0BAE\u0BCD",
        "\u0BAE\u0B95\u0BAE\u0BCD",
        "\u0BAA\u0BC2\u0BB0\u0BAE\u0BCD",
        "\u0B89\u0BA4\u0BCD\u0BA4\u0BBF\u0BB0\u0BAE\u0BCD",
        "\u0B85\u0BB8\u0BCD\u0BA4\u0BAE\u0BCD",
        "\u0B9A\u0BBF\u0BA4\u0BCD\u0BA4\u0BBF\u0BB0\u0BC8",
        "\u0B9A\u0BC1\u0BB5\u0BBE\u0BA4\u0BBF",
        "\u0BB5\u0BBF\u0B9A\u0BBE\u0B95\u0BAE\u0BCD",
        "\u0B85\u0BA9\u0BC1\u0BB7\u0BAE\u0BCD",
        "\u0B95\u0BC7\u0B9F\u0BCD\u0B9F\u0BC8",
        "\u0BAE\u0BC2\u0BB2\u0BAE\u0BCD",
        "\u0BAA\u0BC2\u0BB0\u0BBE\u0B9F\u0BAE\u0BCD",
        "\u0B89\u0BA4\u0BCD\u0BA4\u0BBF\u0BB0\u0BBE\u0B9F\u0BAE\u0BCD",
        "\u0BA4\u0BBF\u0BB0\u0BC1\u0BB5\u0BCB\u0BA3\u0BAE\u0BCD",
        "\u0B85\u0BB5\u0BBF\u0B9F\u0BCD\u0B9F\u0BAE\u0BCD",
        "\u0B9A\u0BA4\u0BAF\u0BAE\u0BCD",
        "\u0BAA\u0BC2\u0BB0\u0B9F\u0BCD\u0B9F\u0BBE\u0BA4\u0BBF",
        "\u0B89\u0BA4\u0BCD\u0BA4\u0BBF\u0BB0\u0B9F\u0BCD\u0B9F\u0BBE\u0BA4\u0BBF",
        "\u0BB0\u0BC7\u0BB5\u0BA4\u0BBF"
      ],
      yoga: [
        "\u0BB5\u0BBF\u0BB7\u0BCD\u0B95\u0BAE\u0BCD\u0BAA\u0BAE\u0BCD",
        "\u0BAA\u0BCD\u0BB0\u0BC0\u0BA4\u0BBF",
        "\u0B86\u0BAF\u0BC1\u0BB7\u0BCD\u0BAE\u0BBE\u0BA9\u0BCD",
        "\u0B9A\u0BCC\u0BAA\u0BBE\u0B95\u0BCD\u0B95\u0BBF\u0BAF\u0BAE\u0BCD",
        "\u0B9A\u0BCB\u0BAA\u0BA9\u0BAE\u0BCD",
        "\u0B85\u0BA4\u0BBF\u0B95\u0BA3\u0BCD\u0B9F\u0BAE\u0BCD",
        "\u0B9A\u0BC1\u0B95\u0BB0\u0BCD\u0BAE\u0BAE\u0BCD",
        "\u0BA4\u0BBF\u0BB0\u0BC1\u0BA4\u0BBF",
        "\u0B9A\u0BC2\u0BB2\u0BAE\u0BCD",
        "\u0B95\u0BA3\u0BCD\u0B9F\u0BAE\u0BCD",
        "\u0BB5\u0BBF\u0BB0\u0BC1\u0BA4\u0BCD\u0BA4\u0BBF",
        "\u0BA4\u0BC1\u0BB0\u0BC1\u0BB5\u0BAE\u0BCD",
        "\u0BB5\u0BBF\u0BAF\u0BBE\u0B95\u0BBE\u0BA4\u0BAE\u0BCD",
        "\u0BB9\u0BB0\u0BCD\u0BB7\u0BA3\u0BAE\u0BCD",
        "\u0BB5\u0B9C\u0BCD\u0BB0\u0BAE\u0BCD",
        "\u0B9A\u0BBF\u0BA4\u0BCD\u0BA4\u0BBF",
        "\u0BB5\u0BBF\u0BAF\u0BA4\u0BC0\u0BAA\u0BBE\u0BA4\u0BAE\u0BCD",
        "\u0BB5\u0BB0\u0BBF\u0BAF\u0BBE\u0BA9\u0BCD",
        "\u0BAA\u0BB0\u0BBF\u0B95\u0BAE\u0BCD",
        "\u0B9A\u0BBF\u0BB5\u0BAE\u0BCD",
        "\u0B9A\u0BBF\u0BA4\u0BCD\u0BA4\u0BAE\u0BCD",
        "\u0B9A\u0BBE\u0BA4\u0BCD\u0BA4\u0BBF\u0BAF\u0BAE\u0BCD",
        "\u0B9A\u0BC1\u0BAA\u0BAE\u0BCD",
        "\u0B9A\u0BC1\u0B95\u0BCD\u0BB2\u0BAE\u0BCD",
        "\u0BAA\u0BBF\u0BB0\u0BAE\u0BCD\u0BAE\u0BAE\u0BCD",
        "\u0B90\u0BA8\u0BCD\u0BA4\u0BBF\u0BB0\u0BAE\u0BCD",
        "\u0BB5\u0BC8\u0BA4\u0BBF\u0BB0\u0BC1\u0BA4\u0BBF"
      ],
      karana: zip(data_1.karanaNames, ["\u0BAA\u0BB5\u0BAE\u0BCD", "\u0BAA\u0BBE\u0BB2\u0BB5\u0BAE\u0BCD", "\u0B95\u0BCC\u0BB2\u0BB5\u0BAE\u0BCD", "\u0B9A\u0BC8\u0BA4\u0BC1\u0BB3\u0BC8", "\u0B95\u0BB0\u0B9A\u0BC8", "\u0BB5\u0BA3\u0BBF\u0B9A\u0BC8", "\u0BAA\u0BA4\u0BCD\u0BA4\u0BBF\u0BB0\u0BC8", "\u0B9A\u0B95\u0BC1\u0BA9\u0BBF", "\u0B9A\u0BA4\u0BC1\u0BB7\u0BCD\u0BAA\u0BBE\u0BA4\u0BAE\u0BCD", "\u0BA8\u0BBE\u0B95\u0BB5\u0BAE\u0BCD", "\u0B95\u0BBF\u0BAE\u0BCD\u0BB8\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBF\u0BA9\u0BAE\u0BCD"]),
      vara: ["\u0B9E\u0BBE\u0BAF\u0BBF\u0BB1\u0BC1", "\u0BA4\u0BBF\u0B99\u0BCD\u0B95\u0BB3\u0BCD", "\u0B9A\u0BC6\u0BB5\u0BCD\u0BB5\u0BBE\u0BAF\u0BCD", "\u0BAA\u0BC1\u0BA4\u0BA9\u0BCD", "\u0BB5\u0BBF\u0BAF\u0BBE\u0BB4\u0BA9\u0BCD", "\u0BB5\u0BC6\u0BB3\u0BCD\u0BB3\u0BBF", "\u0B9A\u0BA9\u0BBF"],
      masa: ["\u0B9A\u0BC8\u0BA4\u0BCD\u0BB0\u0BAE\u0BCD", "\u0BB5\u0BC8\u0B9A\u0BBE\u0B95\u0BAE\u0BCD", "\u0B9C\u0BCD\u0BAF\u0BC7\u0BB7\u0BCD\u0B9F\u0BAE\u0BCD", "\u0B86\u0BB7\u0BBE\u0B9F\u0BAE\u0BCD", "\u0BB6\u0BCD\u0BB0\u0BBE\u0BB5\u0BA3\u0BAE\u0BCD", "\u0BAA\u0BBE\u0BA4\u0BCD\u0BB0\u0BAA\u0BA4\u0BAE\u0BCD", "\u0B86\u0BB6\u0BCD\u0BB5\u0BBF\u0BA9\u0BAE\u0BCD", "\u0B95\u0BBE\u0BB0\u0BCD\u0BA4\u0BCD\u0BA4\u0BBF\u0B95\u0BAE\u0BCD", "\u0BAE\u0BBE\u0BB0\u0BCD\u0B95\u0B9A\u0BC0\u0BB0\u0BCD\u0BB7\u0BAE\u0BCD", "\u0BAA\u0BCC\u0BB7\u0BAE\u0BCD", "\u0BAE\u0BBE\u0B95\u0BAE\u0BCD", "\u0BAA\u0BBE\u0BB2\u0BCD\u0B95\u0BC1\u0BA9\u0BAE\u0BCD"],
      rashi: ["\u0BAE\u0BC7\u0BB7\u0BAE\u0BCD", "\u0BB0\u0BBF\u0BB7\u0BAA\u0BAE\u0BCD", "\u0BAE\u0BBF\u0BA4\u0BC1\u0BA9\u0BAE\u0BCD", "\u0B95\u0B9F\u0B95\u0BAE\u0BCD", "\u0B9A\u0BBF\u0BAE\u0BCD\u0BAE\u0BAE\u0BCD", "\u0B95\u0BA9\u0BCD\u0BA9\u0BBF", "\u0BA4\u0BC1\u0BB2\u0BBE\u0BAE\u0BCD", "\u0BB5\u0BBF\u0BB0\u0BC1\u0B9A\u0BCD\u0B9A\u0BBF\u0B95\u0BAE\u0BCD", "\u0BA4\u0BA9\u0BC1\u0B9A\u0BC1", "\u0BAE\u0B95\u0BB0\u0BAE\u0BCD", "\u0B95\u0BC1\u0BAE\u0BCD\u0BAA\u0BAE\u0BCD", "\u0BAE\u0BC0\u0BA9\u0BAE\u0BCD"],
      paksha: zip(data_1.pakshaNames, ["\u0B9A\u0BC1\u0B95\u0BCD\u0BB2", "\u0B95\u0BBF\u0BB0\u0BC1\u0BB7\u0BCD\u0BA3"]),
      ritu: zip(data_1.rituNames, ["\u0BB5\u0B9A\u0BA8\u0BCD\u0BA4\u0BAE\u0BCD", "\u0B95\u0BBF\u0BB0\u0BC0\u0BB7\u0BCD\u0BAE\u0BAE\u0BCD", "\u0BB5\u0BB0\u0BCD\u0BB7\u0BAE\u0BCD", "\u0B9A\u0BB0\u0BA4\u0BCD", "\u0BB9\u0BC7\u0BAE\u0BA8\u0BCD\u0BA4\u0BAE\u0BCD", "\u0B9A\u0BBF\u0B9A\u0BBF\u0BB0\u0BAE\u0BCD"]),
      ayana: zip(data_1.ayanaNames, ["\u0B89\u0BA4\u0BCD\u0BA4\u0BB0\u0BBE\u0BAF\u0BA3\u0BAE\u0BCD", "\u0BA4\u0B9F\u0BCD\u0B9A\u0BBF\u0BA3\u0BBE\u0BAF\u0BA9\u0BAE\u0BCD"]),
      planet: zip(PLANETS_EN, ["\u0B9A\u0BC2\u0BB0\u0BBF\u0BAF\u0BA9\u0BCD", "\u0B9A\u0BA8\u0BCD\u0BA4\u0BBF\u0BB0\u0BA9\u0BCD", "\u0B9A\u0BC6\u0BB5\u0BCD\u0BB5\u0BBE\u0BAF\u0BCD", "\u0BAA\u0BC1\u0BA4\u0BA9\u0BCD", "\u0B95\u0BC1\u0BB0\u0BC1", "\u0B9A\u0BC1\u0B95\u0BCD\u0B95\u0BBF\u0BB0\u0BA9\u0BCD", "\u0B9A\u0BA9\u0BBF", "\u0BB0\u0BBE\u0B95\u0BC1", "\u0B95\u0BC7\u0BA4\u0BC1", "\u0BAF\u0BC1\u0BB0\u0BC7\u0BA9\u0BB8\u0BCD", "\u0BA8\u0BC6\u0BAA\u0BCD\u0B9F\u0BBF\u0BAF\u0BC2\u0BA9\u0BCD", "\u0BAA\u0BC1\u0BB3\u0BC2\u0B9F\u0BCD\u0B9F\u0BCB"]),
      adhika: "\u0B85\u0BA4\u0BBF\u0B95",
      solarMonth: ["\u0B9A\u0BBF\u0BA4\u0BCD\u0BA4\u0BBF\u0BB0\u0BC8", "\u0BB5\u0BC8\u0B95\u0BBE\u0B9A\u0BBF", "\u0B86\u0BA9\u0BBF", "\u0B86\u0B9F\u0BBF", "\u0B86\u0BB5\u0BA3\u0BBF", "\u0BAA\u0BC1\u0BB0\u0B9F\u0BCD\u0B9F\u0BBE\u0B9A\u0BBF", "\u0B90\u0BAA\u0BCD\u0BAA\u0B9A\u0BBF", "\u0B95\u0BBE\u0BB0\u0BCD\u0BA4\u0BCD\u0BA4\u0BBF\u0B95\u0BC8", "\u0BAE\u0BBE\u0BB0\u0BCD\u0B95\u0BB4\u0BBF", "\u0BA4\u0BC8", "\u0BAE\u0BBE\u0B9A\u0BBF", "\u0BAA\u0B99\u0BCD\u0B95\u0BC1\u0BA9\u0BBF"]
    };
    var teTithi = [
      "\u0C2A\u0C3E\u0C21\u0C4D\u0C2F\u0C2E\u0C3F",
      "\u0C35\u0C3F\u0C26\u0C3F\u0C2F",
      "\u0C24\u0C26\u0C3F\u0C2F",
      "\u0C1A\u0C35\u0C3F\u0C24\u0C3F",
      "\u0C2A\u0C02\u0C1A\u0C2E\u0C3F",
      "\u0C37\u0C37\u0C4D\u0C1F\u0C3F",
      "\u0C38\u0C2A\u0C4D\u0C24\u0C2E\u0C3F",
      "\u0C05\u0C37\u0C4D\u0C1F\u0C2E\u0C3F",
      "\u0C28\u0C35\u0C2E\u0C3F",
      "\u0C26\u0C36\u0C2E\u0C3F",
      "\u0C0F\u0C15\u0C3E\u0C26\u0C36\u0C3F",
      "\u0C26\u0C4D\u0C35\u0C3E\u0C26\u0C36\u0C3F",
      "\u0C24\u0C4D\u0C30\u0C2F\u0C4B\u0C26\u0C36\u0C3F",
      "\u0C1A\u0C24\u0C41\u0C30\u0C4D\u0C26\u0C36\u0C3F"
    ];
    var teRashi = ["\u0C2E\u0C47\u0C37\u0C02", "\u0C35\u0C43\u0C37\u0C2D\u0C02", "\u0C2E\u0C3F\u0C25\u0C41\u0C28\u0C02", "\u0C15\u0C30\u0C4D\u0C15\u0C3E\u0C1F\u0C15\u0C02", "\u0C38\u0C3F\u0C02\u0C39\u0C02", "\u0C15\u0C28\u0C4D\u0C2F", "\u0C24\u0C41\u0C32", "\u0C35\u0C43\u0C36\u0C4D\u0C1A\u0C3F\u0C15\u0C02", "\u0C27\u0C28\u0C38\u0C4D\u0C38\u0C41", "\u0C2E\u0C15\u0C30\u0C02", "\u0C15\u0C41\u0C02\u0C2D\u0C02", "\u0C2E\u0C40\u0C28\u0C02"];
    var te = {
      tithi: [...teTithi, "\u0C2A\u0C4C\u0C30\u0C4D\u0C23\u0C2E\u0C3F", ...teTithi, "\u0C05\u0C2E\u0C3E\u0C35\u0C3E\u0C38\u0C4D\u0C2F"],
      nakshatra: [
        "\u0C05\u0C36\u0C4D\u0C35\u0C3F\u0C28\u0C3F",
        "\u0C2D\u0C30\u0C23\u0C3F",
        "\u0C15\u0C43\u0C24\u0C4D\u0C24\u0C3F\u0C15",
        "\u0C30\u0C4B\u0C39\u0C3F\u0C23\u0C3F",
        "\u0C2E\u0C43\u0C17\u0C36\u0C3F\u0C30",
        "\u0C06\u0C30\u0C41\u0C26\u0C4D\u0C30",
        "\u0C2A\u0C41\u0C28\u0C30\u0C4D\u0C35\u0C38\u0C41",
        "\u0C2A\u0C41\u0C37\u0C4D\u0C2F\u0C2E\u0C3F",
        "\u0C06\u0C36\u0C4D\u0C32\u0C47\u0C37",
        "\u0C2E\u0C16",
        "\u0C2A\u0C41\u0C2C\u0C4D\u0C2C",
        "\u0C09\u0C24\u0C4D\u0C24\u0C30",
        "\u0C39\u0C38\u0C4D\u0C24",
        "\u0C1A\u0C3F\u0C24\u0C4D\u0C24",
        "\u0C38\u0C4D\u0C35\u0C3E\u0C24\u0C3F",
        "\u0C35\u0C3F\u0C36\u0C3E\u0C16",
        "\u0C05\u0C28\u0C42\u0C30\u0C3E\u0C27",
        "\u0C1C\u0C4D\u0C2F\u0C47\u0C37\u0C4D\u0C20",
        "\u0C2E\u0C42\u0C32",
        "\u0C2A\u0C42\u0C30\u0C4D\u0C35\u0C3E\u0C37\u0C3E\u0C22",
        "\u0C09\u0C24\u0C4D\u0C24\u0C30\u0C3E\u0C37\u0C3E\u0C22",
        "\u0C36\u0C4D\u0C30\u0C35\u0C23\u0C02",
        "\u0C27\u0C28\u0C3F\u0C37\u0C4D\u0C20",
        "\u0C36\u0C24\u0C2D\u0C3F\u0C37\u0C02",
        "\u0C2A\u0C42\u0C30\u0C4D\u0C35\u0C3E\u0C2D\u0C3E\u0C26\u0C4D\u0C30",
        "\u0C09\u0C24\u0C4D\u0C24\u0C30\u0C3E\u0C2D\u0C3E\u0C26\u0C4D\u0C30",
        "\u0C30\u0C47\u0C35\u0C24\u0C3F"
      ],
      yoga: [
        "\u0C35\u0C3F\u0C37\u0C4D\u0C15\u0C02\u0C2D",
        "\u0C2A\u0C4D\u0C30\u0C40\u0C24\u0C3F",
        "\u0C06\u0C2F\u0C41\u0C37\u0C4D\u0C2E\u0C3E\u0C28\u0C4D",
        "\u0C38\u0C4C\u0C2D\u0C3E\u0C17\u0C4D\u0C2F",
        "\u0C36\u0C4B\u0C2D\u0C28",
        "\u0C05\u0C24\u0C3F\u0C17\u0C02\u0C21",
        "\u0C38\u0C41\u0C15\u0C30\u0C4D\u0C2E",
        "\u0C27\u0C43\u0C24\u0C3F",
        "\u0C36\u0C42\u0C32",
        "\u0C17\u0C02\u0C21",
        "\u0C35\u0C43\u0C26\u0C4D\u0C27\u0C3F",
        "\u0C27\u0C4D\u0C30\u0C41\u0C35",
        "\u0C35\u0C4D\u0C2F\u0C3E\u0C18\u0C3E\u0C24",
        "\u0C39\u0C30\u0C4D\u0C37\u0C23",
        "\u0C35\u0C1C\u0C4D\u0C30",
        "\u0C38\u0C3F\u0C26\u0C4D\u0C27\u0C3F",
        "\u0C35\u0C4D\u0C2F\u0C24\u0C40\u0C2A\u0C3E\u0C24",
        "\u0C35\u0C30\u0C40\u0C2F\u0C3E\u0C28\u0C4D",
        "\u0C2A\u0C30\u0C3F\u0C18",
        "\u0C36\u0C3F\u0C35",
        "\u0C38\u0C3F\u0C26\u0C4D\u0C27",
        "\u0C38\u0C3E\u0C27\u0C4D\u0C2F",
        "\u0C36\u0C41\u0C2D",
        "\u0C36\u0C41\u0C15\u0C4D\u0C32",
        "\u0C2C\u0C4D\u0C30\u0C39\u0C4D\u0C2E",
        "\u0C07\u0C02\u0C26\u0C4D\u0C30",
        "\u0C35\u0C48\u0C27\u0C43\u0C24\u0C3F"
      ],
      karana: zip(data_1.karanaNames, ["\u0C2C\u0C35", "\u0C2C\u0C3E\u0C32\u0C35", "\u0C15\u0C4C\u0C32\u0C35", "\u0C24\u0C48\u0C24\u0C3F\u0C32", "\u0C17\u0C30", "\u0C35\u0C23\u0C3F\u0C1C", "\u0C35\u0C3F\u0C37\u0C4D\u0C1F\u0C3F", "\u0C36\u0C15\u0C41\u0C28\u0C3F", "\u0C1A\u0C24\u0C41\u0C37\u0C4D\u0C2A\u0C3E\u0C26", "\u0C28\u0C3E\u0C17\u0C35", "\u0C15\u0C3F\u0C02\u0C38\u0C4D\u0C24\u0C41\u0C18\u0C4D\u0C28"]),
      vara: ["\u0C06\u0C26\u0C3F\u0C35\u0C3E\u0C30\u0C02", "\u0C38\u0C4B\u0C2E\u0C35\u0C3E\u0C30\u0C02", "\u0C2E\u0C02\u0C17\u0C33\u0C35\u0C3E\u0C30\u0C02", "\u0C2C\u0C41\u0C27\u0C35\u0C3E\u0C30\u0C02", "\u0C17\u0C41\u0C30\u0C41\u0C35\u0C3E\u0C30\u0C02", "\u0C36\u0C41\u0C15\u0C4D\u0C30\u0C35\u0C3E\u0C30\u0C02", "\u0C36\u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C02"],
      masa: ["\u0C1A\u0C48\u0C24\u0C4D\u0C30\u0C2E\u0C41", "\u0C35\u0C48\u0C36\u0C3E\u0C16\u0C2E\u0C41", "\u0C1C\u0C4D\u0C2F\u0C47\u0C37\u0C4D\u0C20\u0C2E\u0C41", "\u0C06\u0C37\u0C3E\u0C22\u0C2E\u0C41", "\u0C36\u0C4D\u0C30\u0C3E\u0C35\u0C23\u0C2E\u0C41", "\u0C2D\u0C3E\u0C26\u0C4D\u0C30\u0C2A\u0C26\u0C2E\u0C41", "\u0C06\u0C36\u0C4D\u0C35\u0C2F\u0C41\u0C1C\u0C2E\u0C41", "\u0C15\u0C3E\u0C30\u0C4D\u0C24\u0C40\u0C15\u0C2E\u0C41", "\u0C2E\u0C3E\u0C30\u0C4D\u0C17\u0C36\u0C3F\u0C30\u0C2E\u0C41", "\u0C2A\u0C41\u0C37\u0C4D\u0C2F\u0C2E\u0C41", "\u0C2E\u0C3E\u0C18\u0C2E\u0C41", "\u0C2B\u0C3E\u0C32\u0C4D\u0C17\u0C41\u0C23\u0C2E\u0C41"],
      rashi: teRashi,
      paksha: zip(data_1.pakshaNames, ["\u0C36\u0C41\u0C15\u0C4D\u0C32", "\u0C15\u0C43\u0C37\u0C4D\u0C23"]),
      ritu: zip(data_1.rituNames, ["\u0C35\u0C38\u0C02\u0C24", "\u0C17\u0C4D\u0C30\u0C40\u0C37\u0C4D\u0C2E", "\u0C35\u0C30\u0C4D\u0C37", "\u0C36\u0C30\u0C26\u0C4D", "\u0C39\u0C47\u0C2E\u0C02\u0C24", "\u0C36\u0C3F\u0C36\u0C3F\u0C30"]),
      ayana: zip(data_1.ayanaNames, ["\u0C09\u0C24\u0C4D\u0C24\u0C30\u0C3E\u0C2F\u0C23\u0C02", "\u0C26\u0C15\u0C4D\u0C37\u0C3F\u0C23\u0C3E\u0C2F\u0C28\u0C02"]),
      planet: zip(PLANETS_EN, ["\u0C38\u0C42\u0C30\u0C4D\u0C2F\u0C41\u0C21\u0C41", "\u0C1A\u0C02\u0C26\u0C4D\u0C30\u0C41\u0C21\u0C41", "\u0C15\u0C41\u0C1C\u0C41\u0C21\u0C41", "\u0C2C\u0C41\u0C27\u0C41\u0C21\u0C41", "\u0C17\u0C41\u0C30\u0C41\u0C35\u0C41", "\u0C36\u0C41\u0C15\u0C4D\u0C30\u0C41\u0C21\u0C41", "\u0C36\u0C28\u0C3F", "\u0C30\u0C3E\u0C39\u0C41\u0C35\u0C41", "\u0C15\u0C47\u0C24\u0C41\u0C35\u0C41", "\u0C2F\u0C41\u0C30\u0C47\u0C28\u0C38\u0C4D", "\u0C28\u0C46\u0C2A\u0C4D\u0C1F\u0C4D\u0C2F\u0C42\u0C28\u0C4D", "\u0C2A\u0C4D\u0C32\u0C42\u0C1F\u0C4B"]),
      adhika: "\u0C05\u0C27\u0C3F\u0C15",
      solarMonth: teRashi
    };
    var bnTithi = [
      "\u09AA\u09CD\u09B0\u09A4\u09BF\u09AA\u09A6",
      "\u09A6\u09CD\u09AC\u09BF\u09A4\u09C0\u09AF\u09BC\u09BE",
      "\u09A4\u09C3\u09A4\u09C0\u09AF\u09BC\u09BE",
      "\u099A\u09A4\u09C1\u09B0\u09CD\u09A5\u09C0",
      "\u09AA\u099E\u09CD\u099A\u09AE\u09C0",
      "\u09B7\u09B7\u09CD\u09A0\u09C0",
      "\u09B8\u09AA\u09CD\u09A4\u09AE\u09C0",
      "\u0985\u09B7\u09CD\u099F\u09AE\u09C0",
      "\u09A8\u09AC\u09AE\u09C0",
      "\u09A6\u09B6\u09AE\u09C0",
      "\u098F\u0995\u09BE\u09A6\u09B6\u09C0",
      "\u09A6\u09CD\u09AC\u09BE\u09A6\u09B6\u09C0",
      "\u09A4\u09CD\u09B0\u09AF\u09BC\u09CB\u09A6\u09B6\u09C0",
      "\u099A\u09A4\u09C1\u09B0\u09CD\u09A6\u09B6\u09C0"
    ];
    var bn = {
      tithi: [...bnTithi, "\u09AA\u09C2\u09B0\u09CD\u09A3\u09BF\u09AE\u09BE", ...bnTithi, "\u0985\u09AE\u09BE\u09AC\u09B8\u09CD\u09AF\u09BE"],
      nakshatra: [
        "\u0985\u09B6\u09CD\u09AC\u09BF\u09A8\u09C0",
        "\u09AD\u09B0\u09A3\u09C0",
        "\u0995\u09C3\u09A4\u09CD\u09A4\u09BF\u0995\u09BE",
        "\u09B0\u09CB\u09B9\u09BF\u09A3\u09C0",
        "\u09AE\u09C3\u0997\u09B6\u09BF\u09B0\u09BE",
        "\u0986\u09B0\u09CD\u09A6\u09CD\u09B0\u09BE",
        "\u09AA\u09C1\u09A8\u09B0\u09CD\u09AC\u09B8\u09C1",
        "\u09AA\u09C1\u09B7\u09CD\u09AF\u09BE",
        "\u0985\u09B6\u09CD\u09B2\u09C7\u09B7\u09BE",
        "\u09AE\u0998\u09BE",
        "\u09AA\u09C2\u09B0\u09CD\u09AC \u09AB\u09B2\u09CD\u0997\u09C1\u09A8\u09C0",
        "\u0989\u09A4\u09CD\u09A4\u09B0 \u09AB\u09B2\u09CD\u0997\u09C1\u09A8\u09C0",
        "\u09B9\u09B8\u09CD\u09A4\u09BE",
        "\u099A\u09BF\u09A4\u09CD\u09B0\u09BE",
        "\u09B8\u09CD\u09AC\u09BE\u09A4\u09C0",
        "\u09AC\u09BF\u09B6\u09BE\u0996\u09BE",
        "\u0985\u09A8\u09C1\u09B0\u09BE\u09A7\u09BE",
        "\u099C\u09CD\u09AF\u09C7\u09B7\u09CD\u09A0\u09BE",
        "\u09AE\u09C2\u09B2\u09BE",
        "\u09AA\u09C2\u09B0\u09CD\u09AC\u09BE\u09B7\u09BE\u09A2\u09BC\u09BE",
        "\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09B7\u09BE\u09A2\u09BC\u09BE",
        "\u09B6\u09CD\u09B0\u09AC\u09A3\u09BE",
        "\u09A7\u09A8\u09BF\u09B7\u09CD\u09A0\u09BE",
        "\u09B6\u09A4\u09AD\u09BF\u09B7\u09BE",
        "\u09AA\u09C2\u09B0\u09CD\u09AC \u09AD\u09BE\u09A6\u09CD\u09B0\u09AA\u09A6",
        "\u0989\u09A4\u09CD\u09A4\u09B0 \u09AD\u09BE\u09A6\u09CD\u09B0\u09AA\u09A6",
        "\u09B0\u09C7\u09AC\u09A4\u09C0"
      ],
      yoga: [
        "\u09AC\u09BF\u09B7\u09CD\u0995\u09AE\u09CD\u09AD",
        "\u09AA\u09CD\u09B0\u09C0\u09A4\u09BF",
        "\u0986\u09AF\u09BC\u09C1\u09B7\u09CD\u09AE\u09BE\u09A8",
        "\u09B8\u09CC\u09AD\u09BE\u0997\u09CD\u09AF",
        "\u09B6\u09CB\u09AD\u09A8",
        "\u0985\u09A4\u09BF\u0997\u09A3\u09CD\u09A1",
        "\u09B8\u09C1\u0995\u09B0\u09CD\u09AE\u09BE",
        "\u09A7\u09C3\u09A4\u09BF",
        "\u09B6\u09C2\u09B2",
        "\u0997\u09A3\u09CD\u09A1",
        "\u09AC\u09C3\u09A6\u09CD\u09A7\u09BF",
        "\u09A7\u09CD\u09B0\u09C1\u09AC",
        "\u09AC\u09CD\u09AF\u09BE\u0998\u09BE\u09A4",
        "\u09B9\u09B0\u09CD\u09B7\u09A3",
        "\u09AC\u099C\u09CD\u09B0",
        "\u09B8\u09BF\u09A6\u09CD\u09A7\u09BF",
        "\u09AC\u09CD\u09AF\u09A4\u09C0\u09AA\u09BE\u09A4",
        "\u09AC\u09B0\u09C0\u09AF\u09BC\u09BE\u09A8",
        "\u09AA\u09B0\u09BF\u0998",
        "\u09B6\u09BF\u09AC",
        "\u09B8\u09BF\u09A6\u09CD\u09A7",
        "\u09B8\u09BE\u09A7\u09CD\u09AF",
        "\u09B6\u09C1\u09AD",
        "\u09B6\u09C1\u0995\u09CD\u09B2",
        "\u09AC\u09CD\u09B0\u09B9\u09CD\u09AE",
        "\u0987\u09A8\u09CD\u09A6\u09CD\u09B0",
        "\u09AC\u09C8\u09A7\u09C3\u09A4\u09BF"
      ],
      karana: zip(data_1.karanaNames, ["\u09AC\u09AC", "\u09AC\u09BE\u09B2\u09AC", "\u0995\u09CC\u09B2\u09AC", "\u09A4\u09C8\u09A4\u09BF\u09B2", "\u0997\u09B0", "\u09AC\u09A3\u09BF\u099C", "\u09AC\u09BF\u09B7\u09CD\u099F\u09BF", "\u09B6\u0995\u09C1\u09A8\u09BF", "\u099A\u09A4\u09C1\u09B7\u09CD\u09AA\u09BE\u09A6", "\u09A8\u09BE\u0997", "\u0995\u09BF\u09A8\u09CD\u09A4\u09C1\u0998\u09CD\u09A8"]),
      vara: ["\u09B0\u09AC\u09BF\u09AC\u09BE\u09B0", "\u09B8\u09CB\u09AE\u09AC\u09BE\u09B0", "\u09AE\u0999\u09CD\u0997\u09B2\u09AC\u09BE\u09B0", "\u09AC\u09C1\u09A7\u09AC\u09BE\u09B0", "\u09AC\u09C3\u09B9\u09B8\u09CD\u09AA\u09A4\u09BF\u09AC\u09BE\u09B0", "\u09B6\u09C1\u0995\u09CD\u09B0\u09AC\u09BE\u09B0", "\u09B6\u09A8\u09BF\u09AC\u09BE\u09B0"],
      masa: ["\u099A\u09C8\u09A4\u09CD\u09B0", "\u09AC\u09C8\u09B6\u09BE\u0996", "\u099C\u09CD\u09AF\u09C8\u09B7\u09CD\u09A0", "\u0986\u09B7\u09BE\u09A2\u09BC", "\u09B6\u09CD\u09B0\u09BE\u09AC\u09A3", "\u09AD\u09BE\u09A6\u09CD\u09B0", "\u0986\u09B6\u09CD\u09AC\u09BF\u09A8", "\u0995\u09BE\u09B0\u09CD\u09A4\u09BF\u0995", "\u0985\u0997\u09CD\u09B0\u09B9\u09BE\u09AF\u09BC\u09A3", "\u09AA\u09CC\u09B7", "\u09AE\u09BE\u0998", "\u09AB\u09BE\u09B2\u09CD\u0997\u09C1\u09A8"],
      rashi: ["\u09AE\u09C7\u09B7", "\u09AC\u09C3\u09B7", "\u09AE\u09BF\u09A5\u09C1\u09A8", "\u0995\u09B0\u09CD\u0995\u099F", "\u09B8\u09BF\u0982\u09B9", "\u0995\u09A8\u09CD\u09AF\u09BE", "\u09A4\u09C1\u09B2\u09BE", "\u09AC\u09C3\u09B6\u09CD\u099A\u09BF\u0995", "\u09A7\u09A8\u09C1", "\u09AE\u0995\u09B0", "\u0995\u09C1\u09AE\u09CD\u09AD", "\u09AE\u09C0\u09A8"],
      paksha: zip(data_1.pakshaNames, ["\u09B6\u09C1\u0995\u09CD\u09B2", "\u0995\u09C3\u09B7\u09CD\u09A3"]),
      ritu: zip(data_1.rituNames, ["\u09AC\u09B8\u09A8\u09CD\u09A4", "\u0997\u09CD\u09B0\u09C0\u09B7\u09CD\u09AE", "\u09AC\u09B0\u09CD\u09B7\u09BE", "\u09B6\u09B0\u09CE", "\u09B9\u09C7\u09AE\u09A8\u09CD\u09A4", "\u09B6\u09BF\u09B6\u09BF\u09B0"]),
      ayana: zip(data_1.ayanaNames, ["\u0989\u09A4\u09CD\u09A4\u09B0\u09BE\u09AF\u09BC\u09A3", "\u09A6\u0995\u09CD\u09B7\u09BF\u09A3\u09BE\u09AF\u09BC\u09A8"]),
      planet: zip(PLANETS_EN, ["\u09B8\u09C2\u09B0\u09CD\u09AF", "\u099A\u09A8\u09CD\u09A6\u09CD\u09B0", "\u09AE\u0999\u09CD\u0997\u09B2", "\u09AC\u09C1\u09A7", "\u09AC\u09C3\u09B9\u09B8\u09CD\u09AA\u09A4\u09BF", "\u09B6\u09C1\u0995\u09CD\u09B0", "\u09B6\u09A8\u09BF", "\u09B0\u09BE\u09B9\u09C1", "\u0995\u09C7\u09A4\u09C1", "\u0987\u0989\u09B0\u09C7\u09A8\u09BE\u09B8", "\u09A8\u09C7\u09AA\u099A\u09C1\u09A8", "\u09AA\u09CD\u09B2\u09C1\u099F\u09CB"]),
      adhika: "\u0985\u09A7\u09BF\u0995",
      solarMonth: ["\u09AC\u09C8\u09B6\u09BE\u0996", "\u099C\u09CD\u09AF\u09C8\u09B7\u09CD\u09A0", "\u0986\u09B7\u09BE\u09A2\u09BC", "\u09B6\u09CD\u09B0\u09BE\u09AC\u09A3", "\u09AD\u09BE\u09A6\u09CD\u09B0", "\u0986\u09B6\u09CD\u09AC\u09BF\u09A8", "\u0995\u09BE\u09B0\u09CD\u09A4\u09BF\u0995", "\u0985\u0997\u09CD\u09B0\u09B9\u09BE\u09AF\u09BC\u09A3", "\u09AA\u09CC\u09B7", "\u09AE\u09BE\u0998", "\u09AB\u09BE\u09B2\u09CD\u0997\u09C1\u09A8", "\u099A\u09C8\u09A4\u09CD\u09B0"]
    };
    var mrTithi = [
      "\u092A\u094D\u0930\u0924\u093F\u092A\u0926\u093E",
      "\u0926\u094D\u0935\u093F\u0924\u0940\u092F\u093E",
      "\u0924\u0943\u0924\u0940\u092F\u093E",
      "\u091A\u0924\u0941\u0930\u094D\u0925\u0940",
      "\u092A\u0902\u091A\u092E\u0940",
      "\u0937\u0937\u094D\u0920\u0940",
      "\u0938\u092A\u094D\u0924\u092E\u0940",
      "\u0905\u0937\u094D\u091F\u092E\u0940",
      "\u0928\u0935\u092E\u0940",
      "\u0926\u0936\u092E\u0940",
      "\u090F\u0915\u093E\u0926\u0936\u0940",
      "\u0926\u094D\u0935\u093E\u0926\u0936\u0940",
      "\u0924\u094D\u0930\u092F\u094B\u0926\u0936\u0940",
      "\u091A\u0924\u0941\u0930\u094D\u0926\u0936\u0940"
    ];
    var mrRashi = ["\u092E\u0947\u0937", "\u0935\u0943\u0937\u092D", "\u092E\u093F\u0925\u0941\u0928", "\u0915\u0930\u094D\u0915", "\u0938\u093F\u0902\u0939", "\u0915\u0928\u094D\u092F\u093E", "\u0924\u0942\u0933", "\u0935\u0943\u0936\u094D\u091A\u093F\u0915", "\u0927\u0928\u0941", "\u092E\u0915\u0930", "\u0915\u0941\u0902\u092D", "\u092E\u0940\u0928"];
    var mr = {
      tithi: [...mrTithi, "\u092A\u094C\u0930\u094D\u0923\u093F\u092E\u093E", ...mrTithi, "\u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E"],
      nakshatra: [
        "\u0905\u0936\u094D\u0935\u093F\u0928\u0940",
        "\u092D\u0930\u0923\u0940",
        "\u0915\u0943\u0924\u094D\u0924\u093F\u0915\u093E",
        "\u0930\u094B\u0939\u093F\u0923\u0940",
        "\u092E\u0943\u0917\u0936\u0940\u0930\u094D\u0937",
        "\u0906\u0930\u094D\u0926\u094D\u0930\u093E",
        "\u092A\u0941\u0928\u0930\u094D\u0935\u0938\u0941",
        "\u092A\u0941\u0937\u094D\u092F",
        "\u0906\u0936\u094D\u0932\u0947\u0937\u093E",
        "\u092E\u0918\u093E",
        "\u092A\u0942\u0930\u094D\u0935\u093E \u092B\u093E\u0932\u094D\u0917\u0941\u0928\u0940",
        "\u0909\u0924\u094D\u0924\u0930\u093E \u092B\u093E\u0932\u094D\u0917\u0941\u0928\u0940",
        "\u0939\u0938\u094D\u0924",
        "\u091A\u093F\u0924\u094D\u0930\u093E",
        "\u0938\u094D\u0935\u093E\u0924\u0940",
        "\u0935\u093F\u0936\u093E\u0916\u093E",
        "\u0905\u0928\u0941\u0930\u093E\u0927\u093E",
        "\u091C\u094D\u092F\u0947\u0937\u094D\u0920\u093E",
        "\u092E\u0942\u0933",
        "\u092A\u0942\u0930\u094D\u0935\u093E\u0937\u093E\u0922\u093E",
        "\u0909\u0924\u094D\u0924\u0930\u093E\u0937\u093E\u0922\u093E",
        "\u0936\u094D\u0930\u0935\u0923",
        "\u0927\u0928\u093F\u0937\u094D\u0920\u093E",
        "\u0936\u0924\u0924\u093E\u0930\u0915\u093E",
        "\u092A\u0942\u0930\u094D\u0935\u093E \u092D\u093E\u0926\u094D\u0930\u092A\u0926\u093E",
        "\u0909\u0924\u094D\u0924\u0930\u093E \u092D\u093E\u0926\u094D\u0930\u092A\u0926\u093E",
        "\u0930\u0947\u0935\u0924\u0940"
      ],
      yoga: [...hi.yoga],
      karana: zip(data_1.karanaNames, ["\u092C\u0935", "\u092C\u093E\u0932\u0935", "\u0915\u094C\u0932\u0935", "\u0924\u0948\u0924\u093F\u0932", "\u0917\u0930", "\u0935\u0923\u093F\u091C", "\u0935\u093F\u0937\u094D\u091F\u093F", "\u0936\u0915\u0941\u0928\u093F", "\u091A\u0924\u0941\u0937\u094D\u092A\u093E\u0926", "\u0928\u093E\u0917", "\u0915\u093F\u0902\u0938\u094D\u0924\u0941\u0918\u094D\u0928"]),
      vara: ["\u0930\u0935\u093F\u0935\u093E\u0930", "\u0938\u094B\u092E\u0935\u093E\u0930", "\u092E\u0902\u0917\u0933\u0935\u093E\u0930", "\u092C\u0941\u0927\u0935\u093E\u0930", "\u0917\u0941\u0930\u0941\u0935\u093E\u0930", "\u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930", "\u0936\u0928\u093F\u0935\u093E\u0930"],
      masa: ["\u091A\u0948\u0924\u094D\u0930", "\u0935\u0948\u0936\u093E\u0916", "\u091C\u094D\u092F\u0947\u0937\u094D\u0920", "\u0906\u0937\u093E\u0922", "\u0936\u094D\u0930\u093E\u0935\u0923", "\u092D\u093E\u0926\u094D\u0930\u092A\u0926", "\u0906\u0936\u094D\u0935\u093F\u0928", "\u0915\u093E\u0930\u094D\u0924\u093F\u0915", "\u092E\u093E\u0930\u094D\u0917\u0936\u0940\u0930\u094D\u0937", "\u092A\u094C\u0937", "\u092E\u093E\u0918", "\u092B\u093E\u0932\u094D\u0917\u0941\u0928"],
      rashi: mrRashi,
      paksha: zip(data_1.pakshaNames, ["\u0936\u0941\u0915\u094D\u0932", "\u0915\u0943\u0937\u094D\u0923"]),
      ritu: zip(data_1.rituNames, ["\u0935\u0938\u0902\u0924", "\u0917\u094D\u0930\u0940\u0937\u094D\u092E", "\u0935\u0930\u094D\u0937\u093E", "\u0936\u0930\u0926", "\u0939\u0947\u092E\u0902\u0924", "\u0936\u093F\u0936\u093F\u0930"]),
      ayana: zip(data_1.ayanaNames, ["\u0909\u0924\u094D\u0924\u0930\u093E\u092F\u0923", "\u0926\u0915\u094D\u0937\u093F\u0923\u093E\u092F\u0928"]),
      planet: zip(PLANETS_EN, ["\u0938\u0942\u0930\u094D\u092F", "\u091A\u0902\u0926\u094D\u0930", "\u092E\u0902\u0917\u0933", "\u092C\u0941\u0927", "\u0917\u0941\u0930\u0942", "\u0936\u0941\u0915\u094D\u0930", "\u0936\u0928\u0940", "\u0930\u093E\u0939\u0942", "\u0915\u0947\u0924\u0942", "\u0939\u0930\u094D\u0937\u0932", "\u0928\u0947\u092A\u091A\u094D\u092F\u0942\u0928", "\u092A\u094D\u0932\u0942\u091F\u094B"]),
      adhika: "\u0905\u0927\u093F\u0915",
      solarMonth: mrRashi
    };
    var locales = { en, hi, ta, te, bn, mr };
    exports.LOCALE_STATUS = {
      en: "reviewed",
      hi: "source-verified",
      ta: "source-verified",
      te: "source-verified",
      bn: "source-verified",
      mr: "source-verified"
    };
    function registerLocale(locale, dictionary) {
      const counts = [["tithi", 30], ["nakshatra", 27], ["yoga", 27], ["vara", 7], ["masa", 12], ["rashi", 12]];
      for (const [key, n] of counts) {
        if (!Array.isArray(dictionary[key]) || dictionary[key].length !== n) {
          throw new Error(`registerLocale('${locale}'): '${key}' must have ${n} entries`);
        }
      }
      if (dictionary.solarMonth !== void 0 && dictionary.solarMonth.length !== 12) {
        throw new Error(`registerLocale('${locale}'): 'solarMonth' must have 12 entries`);
      }
      locales[locale] = dictionary;
    }
    function getSupportedLocales() {
      return Object.keys(locales);
    }
    function getLocaleDictionary(locale = "en") {
      const dict = locales[locale];
      if (!dict)
        throw new Error(`Unsupported locale '${locale}'. Supported: ${getSupportedLocales().join(", ")}`);
      return dict;
    }
    function translateName(name, locale = "en") {
      const dict = getLocaleDictionary(locale);
      const lists = [
        [en.rashi, dict.rashi],
        [en.nakshatra, dict.nakshatra],
        [en.yoga, dict.yoga],
        [en.masa, dict.masa],
        [en.vara, dict.vara]
      ];
      for (const [source, target] of lists) {
        const i = source.indexOf(name);
        if (i !== -1)
          return target[i];
      }
      for (const key of ["planet", "karana", "paksha", "ritu", "ayana"]) {
        if (name in dict[key])
          return dict[key][name];
      }
      return name;
    }
    function getLocalizedNames(p, locale = "en") {
      const d = getLocaleDictionary(locale);
      return {
        tithi: d.tithi[p.tithi],
        nakshatra: d.nakshatra[p.nakshatra],
        yoga: d.yoga[p.yoga],
        karana: d.karana[p.karana] ?? p.karana,
        vara: d.vara[p.vara],
        masa: (p.masa.isAdhika ? `${d.adhika} ` : "") + d.masa[p.masa.index],
        paksha: d.paksha[p.paksha] ?? p.paksha,
        ritu: d.ritu[p.ritu] ?? p.ritu,
        ayana: d.ayana[p.ayana] ?? p.ayana,
        moonRashi: d.rashi[p.moonRashi.index],
        sunRashi: d.rashi[p.sunRashi.index],
        solarMonth: (d.solarMonth ?? d.rashi)[p.solarDate?.monthIndex ?? p.sunRashi.index]
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/calendar/solar-calendar.js
var require_solar_calendar = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/calendar/solar-calendar.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SOLAR_MONTH_NAMES_NATIVE = exports.SOLAR_MONTH_NAMES = exports.SOLAR_CALENDAR_REGIONS = void 0;
    exports.getSolarMonthStart = getSolarMonthStart;
    exports.getSolarMonthStarts = getSolarMonthStarts;
    exports.getSolarCalendarDate = getSolarCalendarDate;
    var sankranti_1 = require_sankranti2();
    var rise_set_1 = require_rise_set();
    var udaya_tithi_1 = require_udaya_tithi();
    var astro_utils_1 = require_astro_utils();
    var samvatsara_1 = require_samvatsara();
    var timezone_1 = require_timezone();
    exports.SOLAR_CALENDAR_REGIONS = ["tamil", "malayalam", "bengali", "odia"];
    exports.SOLAR_MONTH_NAMES = {
      tamil: ["Chithirai", "Vaikasi", "Aani", "Aadi", "Avani", "Purattasi", "Aippasi", "Karthigai", "Margazhi", "Thai", "Maasi", "Panguni"],
      malayalam: ["Medam", "Edavam", "Mithunam", "Karkidakam", "Chingam", "Kanni", "Thulam", "Vrischikam", "Dhanu", "Makaram", "Kumbham", "Meenam"],
      bengali: ["Boishakh", "Joishtho", "Asharh", "Srabon", "Bhadro", "Ashwin", "Kartik", "Ogrohayon", "Poush", "Magh", "Falgun", "Choitro"],
      odia: ["Baisakha", "Jyeshtha", "Ashadha", "Shrabana", "Bhadraba", "Ashwina", "Kartika", "Margashira", "Pausha", "Magha", "Phalguna", "Chaitra"]
    };
    exports.SOLAR_MONTH_NAMES_NATIVE = {
      tamil: ["\u0B9A\u0BBF\u0BA4\u0BCD\u0BA4\u0BBF\u0BB0\u0BC8", "\u0BB5\u0BC8\u0B95\u0BBE\u0B9A\u0BBF", "\u0B86\u0BA9\u0BBF", "\u0B86\u0B9F\u0BBF", "\u0B86\u0BB5\u0BA3\u0BBF", "\u0BAA\u0BC1\u0BB0\u0B9F\u0BCD\u0B9F\u0BBE\u0B9A\u0BBF", "\u0B90\u0BAA\u0BCD\u0BAA\u0B9A\u0BBF", "\u0B95\u0BBE\u0BB0\u0BCD\u0BA4\u0BCD\u0BA4\u0BBF\u0B95\u0BC8", "\u0BAE\u0BBE\u0BB0\u0BCD\u0B95\u0BB4\u0BBF", "\u0BA4\u0BC8", "\u0BAE\u0BBE\u0B9A\u0BBF", "\u0BAA\u0B99\u0BCD\u0B95\u0BC1\u0BA9\u0BBF"],
      malayalam: ["\u0D2E\u0D47\u0D1F\u0D02", "\u0D07\u0D1F\u0D35\u0D02", "\u0D2E\u0D3F\u0D25\u0D41\u0D28\u0D02", "\u0D15\u0D7C\u0D15\u0D4D\u0D15\u0D1F\u0D15\u0D02", "\u0D1A\u0D3F\u0D19\u0D4D\u0D19\u0D02", "\u0D15\u0D28\u0D4D\u0D28\u0D3F", "\u0D24\u0D41\u0D32\u0D3E\u0D02", "\u0D35\u0D43\u0D36\u0D4D\u0D1A\u0D3F\u0D15\u0D02", "\u0D27\u0D28\u0D41", "\u0D2E\u0D15\u0D30\u0D02", "\u0D15\u0D41\u0D02\u0D2D\u0D02", "\u0D2E\u0D40\u0D28\u0D02"],
      bengali: ["\u09AC\u09C8\u09B6\u09BE\u0996", "\u099C\u09CD\u09AF\u09C8\u09B7\u09CD\u09A0", "\u0986\u09B7\u09BE\u09A2\u09BC", "\u09B6\u09CD\u09B0\u09BE\u09AC\u09A3", "\u09AD\u09BE\u09A6\u09CD\u09B0", "\u0986\u09B6\u09CD\u09AC\u09BF\u09A8", "\u0995\u09BE\u09B0\u09CD\u09A4\u09BF\u0995", "\u0985\u0997\u09CD\u09B0\u09B9\u09BE\u09AF\u09BC\u09A3", "\u09AA\u09CC\u09B7", "\u09AE\u09BE\u0998", "\u09AB\u09BE\u09B2\u09CD\u0997\u09C1\u09A8", "\u099A\u09C8\u09A4\u09CD\u09B0"],
      odia: ["\u0B2C\u0B48\u0B36\u0B3E\u0B16", "\u0B1C\u0B4D\u0B5F\u0B47\u0B37\u0B4D\u0B20", "\u0B06\u0B37\u0B3E\u0B22\u0B3C", "\u0B36\u0B4D\u0B30\u0B3E\u0B2C\u0B23", "\u0B2D\u0B3E\u0B26\u0B4D\u0B30\u0B2C", "\u0B06\u0B36\u0B4D\u0B71\u0B3F\u0B28", "\u0B15\u0B3E\u0B30\u0B4D\u0B24\u0B4D\u0B24\u0B3F\u0B15", "\u0B2E\u0B3E\u0B30\u0B4D\u0B17\u0B36\u0B3F\u0B30", "\u0B2A\u0B4C\u0B37", "\u0B2E\u0B3E\u0B18", "\u0B2B\u0B3E\u0B32\u0B4D\u0B17\u0B41\u0B28", "\u0B1A\u0B48\u0B24\u0B4D\u0B30"]
    };
    var GHATIKA_MS = 24 * astro_utils_1.MS_PER_MINUTE;
    var ODIA_DRIK_MARGIN_MS = 5 * GHATIKA_MS;
    var KARKA = 3;
    var MAKARA = 9;
    var DayContext = class {
      constructor(observer, tzMinutes, sunriseMode, timeZone, sunLimb) {
        this.observer = observer;
        this.tzMinutes = tzMinutes;
        this.sunriseMode = sunriseMode;
        this.timeZone = timeZone;
        this.sunLimb = sunLimb;
        this.riseCache = /* @__PURE__ */ new Map();
        this.setCache = /* @__PURE__ */ new Map();
        this.startCache = /* @__PURE__ */ new Map();
        this.tzMs = tzMinutes * astro_utils_1.MS_PER_MINUTE;
      }
      riseSetOptions() {
        const base = this.timeZone !== void 0 ? { timeZone: this.timeZone } : { timezoneOffset: this.tzMinutes };
        return { ...base, sunriseMode: this.sunriseMode, sunLimb: this.sunLimb };
      }
      /** Civil day number (days since 1970-01-01 of the local date) containing instant t. */
      dayNumber(t) {
        if (this.timeZone !== void 0) {
          const c = (0, timezone_1.getCivilDay)(this.timeZone, new Date(t));
          return (0, timezone_1.utcMs)(c.year, c.month, c.day) / astro_utils_1.MS_PER_DAY;
        }
        return Math.floor((t + this.tzMs) / astro_utils_1.MS_PER_DAY);
      }
      /** UTC ms of local 00:00 starting civil day k. */
      dayStart(k) {
        if (this.timeZone === void 0)
          return k * astro_utils_1.MS_PER_DAY - this.tzMs;
        let v = this.startCache.get(k);
        if (v === void 0) {
          const d = new Date(k * astro_utils_1.MS_PER_DAY);
          v = (0, timezone_1.zonedTimeToUtc)({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }, this.timeZone).getTime();
          this.startCache.set(k, v);
        }
        return v;
      }
      sunrise(k) {
        let v = this.riseCache.get(k);
        if (v === void 0) {
          const noon = new Date(this.dayStart(k) + 12 * astro_utils_1.MS_PER_HOUR);
          const r = (0, rise_set_1.getSunrise)(noon, this.observer, this.riseSetOptions());
          v = r ? r.getTime() : this.dayStart(k) + 6 * astro_utils_1.MS_PER_HOUR;
          this.riseCache.set(k, v);
        }
        return v;
      }
      sunset(k) {
        let v = this.setCache.get(k);
        if (v === void 0) {
          const noon = new Date(this.dayStart(k) + 12 * astro_utils_1.MS_PER_HOUR);
          const r = (0, rise_set_1.getSunset)(noon, this.observer, this.riseSetOptions());
          v = r ? r.getTime() : this.dayStart(k) + 18 * astro_utils_1.MS_PER_HOUR;
          this.setCache.set(k, v);
        }
        return v;
      }
      /** Midnight that ends the night following civil day k. */
      midnightAfter(k, kind) {
        return kind === "civil" ? this.dayStart(k + 1) : (this.sunset(k) + this.sunrise(k + 1)) / 2;
      }
    };
    function civilDateString(k) {
      return new Date(k * astro_utils_1.MS_PER_DAY).toISOString().split("T")[0];
    }
    function monthStartDay(s, monthIndex, ctx, opts) {
      const midnight = opts.midnight ?? "hindu";
      const k0 = ctx.dayNumber(s);
      let critical;
      switch (opts.region) {
        case "tamil":
          critical = (k) => ctx.sunset(k);
          break;
        case "malayalam":
          critical = (k) => ctx.sunrise(k) + 0.6 * (ctx.sunset(k) - ctx.sunrise(k));
          break;
        case "odia": {
          const rule = opts.odiaRule ?? "drik-panji";
          critical = rule === "sunrise" ? (k) => ctx.sunrise(k + 1) : rule === "midnight" ? (k) => ctx.midnightAfter(k, midnight) : (k) => ctx.midnightAfter(k, midnight) - ODIA_DRIK_MARGIN_MS;
          break;
        }
        case "bengali": {
          if (opts.bengaliTithiRule !== false) {
            for (const j of [k0, k0 + 1]) {
              const m = ctx.midnightAfter(j - 1, midnight);
              if (Math.abs(s - m) <= GHATIKA_MS) {
                if (monthIndex === KARKA)
                  return j;
                if (monthIndex === MAKARA)
                  return j + 1;
                const tithiAtSunrise = (0, udaya_tithi_1.getTithiAtTime)(new Date(ctx.sunrise(j - 1)));
                return (0, udaya_tithi_1.getTithiAtTime)(new Date(s)) === tithiAtSunrise ? j : j + 1;
              }
            }
          }
          critical = (k) => ctx.midnightAfter(k - 1, midnight);
          break;
        }
        default:
          throw new Error(`Unknown solar calendar region: '${opts.region}'`);
      }
      for (let k = k0 - 1; k <= k0 + 2; k++) {
        if (s < critical(k))
          return k;
      }
      return k0 + 2;
    }
    function validate(opts) {
      if (!opts || !exports.SOLAR_CALENDAR_REGIONS.includes(opts.region)) {
        throw new Error(`Invalid solar calendar region: '${opts?.region}'. Expected one of ${exports.SOLAR_CALENDAR_REGIONS.join(", ")}.`);
      }
    }
    function makeContext(observer, opts) {
      (0, astro_utils_1.validateTimeZone)(opts);
      if (opts.timeZone !== void 0) {
        return new DayContext(observer, 0, opts.sunriseMode, opts.timeZone, opts.sunLimb);
      }
      return new DayContext(observer, opts.timezoneOffset, opts.sunriseMode, void 0, opts.sunLimb);
    }
    function buildStart(s, monthIndex, ctx, opts) {
      const k = monthStartDay(s.getTime(), monthIndex, ctx, opts);
      return {
        region: opts.region,
        monthIndex,
        monthName: exports.SOLAR_MONTH_NAMES[opts.region][monthIndex],
        monthNameNative: exports.SOLAR_MONTH_NAMES_NATIVE[opts.region][monthIndex],
        sankranti: s,
        monthStart: new Date(ctx.dayStart(k)),
        civilDate: civilDateString(k),
        dayNumber: k
      };
    }
    function strip(x) {
      const { dayNumber: _unused, ...rest } = x;
      return rest;
    }
    function getSolarMonthStart(sankranti, monthIndex, observer, options) {
      validate(options);
      return strip(buildStart(sankranti, monthIndex, makeContext(observer, options), options));
    }
    function getSolarMonthStarts(region, year, observer, options) {
      const opts = { ...options, region };
      validate(opts);
      const ctx = makeContext(observer, opts);
      const from = new Date((0, timezone_1.utcMs)(year - 1, 12, 1));
      const to = new Date((0, timezone_1.utcMs)(year + 1, 1, 31));
      const first = (0, timezone_1.utcMs)(year, 1, 1) / astro_utils_1.MS_PER_DAY;
      const last = (0, timezone_1.utcMs)(year + 1, 1, 1) / astro_utils_1.MS_PER_DAY - 1;
      return (0, sankranti_1.findSankrantisInRange)(from, to, opts.ayanamsa ?? "Lahiri").map((s) => buildStart(s.exactTime, s.rashi, ctx, opts)).filter((m) => m.dayNumber >= first && m.dayNumber <= last).map(strip);
    }
    function getSolarCalendarDate(date, observer, options) {
      if (!(date instanceof Date) || isNaN(date.getTime()))
        throw new Error("Invalid date: expected a valid Date object.");
      validate(options);
      const ctx = makeContext(observer, options);
      const today = ctx.dayNumber(date.getTime());
      const t = date.getTime();
      const starts = (0, sankranti_1.findSankrantisInRange)(new Date(t - 36 * astro_utils_1.MS_PER_DAY), new Date(t + 36 * astro_utils_1.MS_PER_DAY), options.ayanamsa ?? "Lahiri").map((s) => buildStart(s.exactTime, s.rashi, ctx, options));
      let idx = -1;
      for (let i = 0; i < starts.length; i++)
        if (starts[i].dayNumber <= today)
          idx = i;
      if (idx < 0 || idx + 1 >= starts.length) {
        throw new Error("Could not bracket the solar month (Sankranti search failed).");
      }
      const cur = starts[idx];
      const next = starts[idx + 1];
      const yearBeganIn = (firstMonth) => {
        const elapsed = (cur.monthIndex - firstMonth + 12) % 12;
        if (!elapsed)
          return new Date(cur.dayNumber * astro_utils_1.MS_PER_DAY).getUTCFullYear();
        const from = new Date(cur.sankranti.getTime() - (elapsed * 30.5 + 15) * astro_utils_1.MS_PER_DAY);
        const first = (0, sankranti_1.findNextSankranti)(from, options.ayanamsa ?? "Lahiri");
        if (first?.rashi !== firstMonth)
          throw new Error("Could not locate the regional solar year start.");
        const day = monthStartDay(first.exactTime.getTime(), firstMonth, ctx, options);
        return new Date(day * astro_utils_1.MS_PER_DAY).getUTCFullYear();
      };
      let year;
      let era2;
      switch (options.region) {
        case "malayalam":
          year = yearBeganIn(4) - 824;
          era2 = "Kollam";
          break;
        case "bengali":
          year = yearBeganIn(0) - 593;
          era2 = "Bangabda";
          break;
        case "odia":
          year = yearBeganIn(5) - 592;
          era2 = "Vilayati";
          break;
        default:
          year = yearBeganIn(0) - 78;
          era2 = "Shaka";
          break;
      }
      const result = {
        ...strip(cur),
        day: today - cur.dayNumber + 1,
        daysInMonth: next.dayNumber - cur.dayNumber,
        year,
        era: era2
      };
      if (options.region === "tamil")
        result.samvatsara = samvatsara_1.samvatsaraNames[((year + 11) % 60 + 60) % 60];
      return result;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/core/panchangam.js
var require_panchangam = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/core/panchangam.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPanchangam = getPanchangam2;
    exports.getPanchangamDetails = getPanchangamDetails;
    var astronomy_engine_1 = require_astronomy();
    var ayanamsa_1 = require_ayanamsa2();
    var rise_set_1 = require_rise_set();
    var calculations_1 = require_calculations();
    var festivals_1 = require_festivals();
    var choghadiya_1 = require_choghadiya();
    var gowri_1 = require_gowri();
    var special_yoga_1 = require_special_yoga();
    var shoola_1 = require_shoola();
    var chandrashtama_1 = require_chandrashtama();
    var tarabalam_1 = require_tarabalam();
    var eclipse_1 = require_eclipse();
    var astro_utils_1 = require_astro_utils();
    var timezone_1 = require_timezone();
    var i18n_1 = require_i18n();
    var custom_rules_1 = require_custom_rules();
    var solar_calendar_1 = require_solar_calendar();
    function validateInputs(date, observer, options) {
      if (!(date instanceof Date) || isNaN(date.getTime())) {
        throw new Error("Invalid date: expected a valid Date object.");
      }
      if (observer == null || typeof observer !== "object") {
        throw new Error("Invalid observer: expected an Observer object with latitude, longitude, and height.");
      }
      if (typeof observer.latitude !== "number" || !isFinite(observer.latitude) || observer.latitude < -90 || observer.latitude > 90) {
        throw new Error(`Invalid observer latitude: ${observer.latitude}. Must be between -90 and 90.`);
      }
      if (typeof observer.longitude !== "number" || !isFinite(observer.longitude) || observer.longitude < -180 || observer.longitude > 180) {
        throw new Error(`Invalid observer longitude: ${observer.longitude}. Must be between -180 and 180.`);
      }
      if (typeof observer.height !== "number" || !isFinite(observer.height) || observer.height < -500 || observer.height > 1e5) {
        throw new Error(`Invalid observer height: ${observer.height}. Must be between -500 and 100000 meters.`);
      }
      (0, astro_utils_1.validateTimeZone)(options);
      if (options.tradition !== void 0 && !["smarta", "vaishnava", "iskcon"].includes(options.tradition)) {
        throw new Error(`Invalid tradition: '${options.tradition}'. Expected 'smarta', 'vaishnava' or 'iskcon'.`);
      }
      if (options.locale !== void 0)
        (0, i18n_1.getLocaleDictionary)(options.locale);
      if (options.observanceProfile !== void 0)
        (0, custom_rules_1.resolveObservanceProfile)(options.observanceProfile);
      if (options.sunriseMode !== void 0 && !rise_set_1.SUNRISE_MODES.includes(options.sunriseMode)) {
        throw new Error(`Invalid sunriseMode: '${options.sunriseMode}'. Expected one of: ${rise_set_1.SUNRISE_MODES.join(", ")}.`);
      }
      for (const key of ["sunLimb", "moonLimb"]) {
        if (options[key] !== void 0 && !rise_set_1.RISE_LIMBS.includes(options[key])) {
          throw new Error(`Invalid ${key}: '${options[key]}'. Expected one of: ${rise_set_1.RISE_LIMBS.join(", ")}.`);
        }
      }
      if (options.ayanamsa !== void 0 && !ayanamsa_1.AYANAMSA_SYSTEMS.includes(options.ayanamsa)) {
        throw new Error(`Invalid ayanamsa: '${options.ayanamsa}'. Expected one of: ${ayanamsa_1.AYANAMSA_SYSTEMS.join(", ")}.`);
      }
      if (options.node !== void 0 && options.node !== "mean" && options.node !== "true") {
        throw new Error(`Invalid node: '${options.node}'. Expected 'mean' or 'true'.`);
      }
      if (options.solarCalendar !== void 0 && !solar_calendar_1.SOLAR_CALENDAR_REGIONS.includes(options.solarCalendar)) {
        throw new Error(`Invalid solarCalendar: '${options.solarCalendar}'. Expected one of: ${solar_calendar_1.SOLAR_CALENDAR_REGIONS.join(", ")}.`);
      }
    }
    function resolveOptions(options) {
      const profile = options.observanceProfile !== void 0 ? (0, custom_rules_1.resolveObservanceProfile)(options.observanceProfile) : void 0;
      return {
        ...options,
        calendarType: options.calendarType ?? profile?.calendarType,
        regions: options.regions ?? profile?.regions
      };
    }
    var VALIDATED_YEARS = { min: 1900, max: 2100 };
    function accuracyFor(date) {
      const y = date.getUTCFullYear();
      return y >= 2024 && y <= 2027 ? { sunArcsec: 2, moonArcsec: 6, transitionSeconds: 13, sunriseSeconds: 12, sankrantiSeconds: 40 } : { sunArcsec: 7, moonArcsec: 70, transitionSeconds: 115, sunriseSeconds: 12, sankrantiSeconds: 170 };
    }
    function getPanchangam2(date, observer, inputOptions) {
      validateInputs(date, observer, inputOptions);
      const options = resolveOptions(inputOptions);
      const zone = options.timeZone ?? options.timezoneOffset;
      const zoneOptions = typeof zone === "string" ? { timeZone: zone } : { timezoneOffset: zone };
      const { start: dayStart, end: dayEnd } = (0, astro_utils_1.getStartOfLocalDay)(date, options);
      const sunrise = (0, calculations_1.getSunrise)(date, observer, options);
      const sunset = (0, rise_set_1.getSunsetAfterSunrise)(dayStart, dayEnd, sunrise, observer, options.sunriseMode, options.sunLimb);
      const moonrise = (0, calculations_1.getMoonrise)(date, observer, options);
      const moonset = (0, calculations_1.getMoonset)(date, observer, options);
      const anchorDate = sunrise || date;
      const conventions = {
        sunriseMode: options.sunriseMode ?? "astronomical",
        sunLimb: options.sunLimb ?? (0, rise_set_1.defaultSunLimb)(options.sunriseMode),
        moonLimb: options.moonLimb ?? "centre",
        ayanamsa: options.ayanamsa ?? "Lahiri",
        node: options.node ?? "mean"
      };
      const ayanamsa = (0, ayanamsa_1.getAyanamsaBySystem)(anchorDate, conventions.ayanamsa);
      const sunVector = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, anchorDate, true);
      const moonVector = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, anchorDate, true);
      const sunTrop = (0, astronomy_engine_1.Ecliptic)(sunVector).elon;
      const moonTrop = (0, astronomy_engine_1.Ecliptic)(moonVector).elon;
      const sunLon = (sunTrop - ayanamsa + 360) % 360;
      const moonLon = (moonTrop - ayanamsa + 360) % 360;
      const nakshatraStartTime = (0, calculations_1.findNakshatraStart)(anchorDate, ayanamsa);
      const nakshatraEndTime = (0, calculations_1.findNakshatraEnd)(anchorDate, ayanamsa);
      const tithiStartTime = (0, calculations_1.findTithiStart)(anchorDate);
      const tithiEndTime = (0, calculations_1.findTithiEnd)(anchorDate);
      const yogaEndTime = (0, calculations_1.findYogaEnd)(anchorDate, ayanamsa);
      const vara = (0, calculations_1.getVara)(date, observer, zone);
      const rahuKalam = sunrise && sunset ? (0, calculations_1.calculateRahuKalam)(sunrise, sunset, vara) : null;
      const nextSunrise = sunrise && (0, calculations_1.getSunrise)(new Date(dayEnd.getTime() + 1), observer, options);
      const karanaTransitions = sunrise && nextSunrise ? (0, calculations_1.findKaranaTransitions)(sunrise, nextSunrise) : [];
      const tithiTransitions = sunrise && nextSunrise ? (0, calculations_1.findTithiTransitions)(sunrise, nextSunrise) : [];
      const nakshatraTransitions = sunrise && nextSunrise ? (0, calculations_1.findNakshatraTransitions)(sunrise, nextSunrise, ayanamsa) : [];
      const yogaTransitions = sunrise && nextSunrise ? (0, calculations_1.findYogaTransitions)(sunrise, nextSunrise, ayanamsa) : [];
      const abhijitMuhurta = sunrise && sunset ? (0, calculations_1.calculateAbhijitMuhurta)(sunrise, sunset, vara) : null;
      const prevDate = new Date(dayStart.getTime() - 1);
      const prevSunset = sunrise ? (0, calculations_1.getSunset)(prevDate, observer, options) ?? void 0 : void 0;
      const brahmaMuhurta = sunrise ? (0, calculations_1.calculateBrahmaMuhurta)(sunrise, prevSunset) : null;
      const govardhanMuhurta = sunrise && sunset ? (0, calculations_1.calculateGovardhanMuhurta)(sunrise, sunset) : null;
      const yamagandaKalam = sunrise && sunset ? (0, calculations_1.calculateYamagandaKalam)(sunrise, sunset, vara) : null;
      const gulikaKalam = sunrise && sunset ? (0, calculations_1.calculateGulikaKalam)(sunrise, sunset, vara) : null;
      const durMuhurta = sunrise && sunset ? (0, calculations_1.calculateDurMuhurta)(sunrise, sunset, vara, nextSunrise) : null;
      let currentHora = "Invalid";
      if (sunrise) {
        if (date < sunrise) {
          const prevSunrise = (0, calculations_1.getSunrise)(prevDate, observer, options);
          if (prevSunrise) {
            currentHora = (0, calculations_1.getCurrentHora)(date, prevSunrise, observer, zone, prevSunset, sunrise);
          }
        } else {
          currentHora = (0, calculations_1.getCurrentHora)(date, sunrise, observer, zone, sunset, nextSunrise);
        }
      }
      const rahuPos = (0, calculations_1.getRahuPosition)(date, ayanamsa, conventions.node);
      const planetaryPositions = {
        sun: (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Sun, date, ayanamsa),
        moon: (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Moon, date, ayanamsa),
        mars: (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Mars, date, ayanamsa),
        mercury: (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Mercury, date, ayanamsa),
        jupiter: (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Jupiter, date, ayanamsa),
        venus: (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Venus, date, ayanamsa),
        saturn: (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Saturn, date, ayanamsa),
        rahu: rahuPos,
        ketu: (0, calculations_1.getKetuPosition)(rahuPos)
      };
      const chandrabalam = (0, calculations_1.calculateChandraBalam)(moonLon, sunLon);
      const tithi = (0, calculations_1.getTithi)(sunLon, moonLon);
      const calendarType = options.calendarType ?? "purnimanta";
      const masa = (0, calculations_1.getMasa)(sunLon, moonLon, anchorDate, calendarType, conventions.ayanamsa);
      const paksha = (0, calculations_1.getPaksha)(tithi);
      const ritu = (0, calculations_1.getRitu)(sunTrop);
      const ayana = (0, calculations_1.getAyana)(sunTrop);
      const samvat = (0, calculations_1.getSamvat)(anchorDate, void 0, { nextSunrise, ayanamsa: conventions.ayanamsa });
      const nakshatraPada = (0, calculations_1.getNakshatraPada)(moonLon);
      const moonRashi = (0, calculations_1.getRashi)(moonLon);
      const sunRashi = (0, calculations_1.getRashi)(sunLon);
      const sunNakshatra = (0, calculations_1.getSunNakshatra)(sunLon);
      const udayaLagna = (0, calculations_1.getUdayaLagna)(sunrise || date, observer, ayanamsa);
      const moonRashiTransitions = sunrise && nextSunrise ? (0, calculations_1.findRashiTransitions)(sunrise, nextSunrise, ayanamsa) : [];
      const currentNakshatraStart = (0, calculations_1.findNakshatraStart)(date, ayanamsa) || date;
      const amritKalam = [];
      const varjyam = [];
      const checkAndAdd = (nakIndex, start, end) => {
        if (!start || !end)
          return;
        const v = (0, calculations_1.calculateVarjyam)(nakIndex, start, end);
        varjyam.push(...v);
        const a = (0, calculations_1.calculateAmritKalam)(nakIndex, start, end);
        if (a)
          amritKalam.push(a);
      };
      const currentNakIndex = (0, calculations_1.getNakshatra)(moonLon);
      const nStart = nakshatraStartTime || date;
      const nEnd = nakshatraEndTime || nextSunrise || date;
      checkAndAdd(currentNakIndex, nStart, nEnd);
      if (nakshatraStartTime) {
        const prevNakIndex = (currentNakIndex - 1 + 27) % 27;
        const prevSearchDate = new Date(nakshatraStartTime.getTime() - 6e4);
        const prevStart = (0, calculations_1.findNakshatraStart)(prevSearchDate, ayanamsa);
        if (prevStart) {
          checkAndAdd(prevNakIndex, prevStart, nakshatraStartTime);
        }
      }
      if (nakshatraEndTime) {
        const nextNakIndex = (currentNakIndex + 1) % 27;
        const nextSearchDate = new Date(nakshatraEndTime.getTime() + 6e4);
        const nextEnd = (0, calculations_1.findNakshatraEnd)(nextSearchDate, ayanamsa);
        if (nextEnd) {
          checkAndAdd(nextNakIndex, nakshatraEndTime, nextEnd);
        }
      }
      const sortByStart = (a, b) => a.start.getTime() - b.start.getTime();
      amritKalam.sort(sortByStart);
      varjyam.sort(sortByStart);
      const exactMoonVector = (0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, date, true);
      const exactMoonTrop = (0, astronomy_engine_1.Ecliptic)(exactMoonVector).elon;
      const exactMoonLon = (exactMoonTrop - ayanamsa + 360) % 360;
      const vimshottariDasha = (0, calculations_1.calculateVimshottariDasha)(exactMoonLon, date);
      const solarDate = options.solarCalendar ? (0, solar_calendar_1.getSolarCalendarDate)(date, observer, {
        region: options.solarCalendar,
        ...zoneOptions,
        ayanamsa: conventions.ayanamsa,
        sunriseMode: conventions.sunriseMode,
        sunLimb: options.sunLimb
      }) : null;
      return {
        tithi,
        nakshatra: (0, calculations_1.getNakshatra)(moonLon),
        yoga: (0, calculations_1.getYoga)(sunLon, moonLon),
        karana: (0, calculations_1.getKarana)(sunLon, moonLon),
        vara,
        ayanamsa,
        sunrise,
        sunset,
        moonrise,
        moonset,
        nakshatraStartTime,
        nakshatraEndTime,
        tithiStartTime,
        tithiEndTime,
        yogaEndTime,
        rahuKalamStart: rahuKalam?.start || null,
        rahuKalamEnd: rahuKalam?.end || null,
        tithis: tithiTransitions,
        nakshatras: nakshatraTransitions,
        yogas: yogaTransitions,
        karanas: karanaTransitions,
        rashis: moonRashiTransitions,
        amritKalam,
        varjyam,
        specialYogas: sunrise && nextSunrise ? (0, special_yoga_1.getSpecialYogaWindows)(vara, nakshatraTransitions) : (0, calculations_1.getSpecialYoga)(vara, currentNakIndex),
        vimshottariDasha,
        festivals: (0, festivals_1.getFestivals)({
          date,
          observer,
          sunrise: sunrise || date,
          sunset: sunset || void 0,
          nextSunrise: nextSunrise || void 0,
          masa,
          paksha,
          // tithi from getTithi() is 0-indexed (0-29). Festivals expect 1-indexed (1-30).
          tithi: tithi + 1,
          nakshatra: currentNakIndex,
          sunRashi: sunRashi.index,
          vara,
          includeSolarFestivals: true,
          includeMultiDaySpans: true,
          calendarType,
          ...zoneOptions,
          includeRegional: options.regions,
          customRules: options.festivalRules,
          tradition: options.tradition,
          sunriseMode: conventions.sunriseMode,
          sunLimb: options.sunLimb,
          moonLimb: conventions.moonLimb,
          ayanamsa: conventions.ayanamsa
        }),
        // Phase 8: Advanced Muhurta (v2.1)
        choghadiya: sunrise && sunset && nextSunrise ? (0, choghadiya_1.calculateChoghadiya)(sunrise, sunset, nextSunrise, vara) : { day: [], night: [] },
        gowri: sunrise && sunset && nextSunrise ? (0, gowri_1.calculateGowriPanchangam)(sunrise, sunset, nextSunrise, vara) : { day: [], night: [] },
        abhijitMuhurta,
        brahmaMuhurta,
        govardhanMuhurta,
        yamagandaKalam,
        gulikaKalam,
        durMuhurta,
        planetaryPositions,
        chandrabalam,
        currentHora,
        dishaShoola: (0, shoola_1.getDishaShoola)(vara),
        chandrashtama: options.birthMoonRashi !== void 0 ? (0, chandrashtama_1.getChandrashtama)(options.birthMoonRashi, moonRashi.index) : null,
        tarabalam: options.birthNakshatra !== void 0 ? (0, tarabalam_1.getTarabalam)(options.birthNakshatra, (0, calculations_1.getNakshatra)(moonLon)) : null,
        // Phase 3: Planetary Details
        nakshatraPada,
        moonRashi,
        sunRashi,
        sunNakshatra,
        udayaLagna,
        // Phase 2: Calendar Units
        masa,
        paksha,
        ritu,
        ayana,
        samvat,
        solarDate,
        // Grahan (Eclipse) — tithi-gated: only searches near Purnima/Amavasya
        grahan: (0, eclipse_1.getGrahana)(tithi, date, observer, zone, null, null, conventions),
        names: (0, i18n_1.getLocalizedNames)({
          tithi,
          nakshatra: (0, calculations_1.getNakshatra)(moonLon),
          yoga: (0, calculations_1.getYoga)(sunLon, moonLon),
          karana: (0, calculations_1.getKarana)(sunLon, moonLon),
          vara,
          paksha,
          ritu,
          ayana,
          masa,
          moonRashi,
          sunRashi,
          solarDate
        }, options.locale ?? "en"),
        diagnostics: buildDiagnostics()
      };
      function buildDiagnostics() {
        const warnings = [];
        if (!sunrise) {
          warnings.push({ code: "NO_SUNRISE", message: "No sunrise on this civil day (polar day/night). Day-level elements (tithi, nakshatra, vara, \u2026) are computed at the input instant; sunrise-based windows and day lists are empty." });
        }
        if (!sunset) {
          warnings.push({ code: "NO_SUNSET", message: "No sunset on this civil day. Rahu Kalam, muhurtas, choghadiya and other day-division windows are unavailable." });
        }
        if (sunrise) {
          const near = [
            ["tithi", tithiStartTime, tithiEndTime],
            ["nakshatra", nakshatraStartTime, nakshatraEndTime],
            ["yoga", null, yogaEndTime]
          ].filter(([, start, end]) => [start, end].some((t) => t instanceof Date && Math.abs(t.getTime() - sunrise.getTime()) < 6e4)).map(([name]) => name);
          const karanaNear = karanaTransitions.length > 1 && Math.abs(karanaTransitions[0].endTime.getTime() - sunrise.getTime()) < 6e4;
          if (karanaNear)
            near.push("karana");
          if (near.length) {
            warnings.push({ code: "TRANSITION_NEAR_SUNRISE", message: `${near.join(", ")} changes within 60 s of sunrise; the sunrise value can differ from other panchangs that use a slightly different sunrise.` });
          }
        }
        const year = date.getUTCFullYear();
        if (year < VALIDATED_YEARS.min || year > VALIDATED_YEARS.max) {
          warnings.push({ code: "OUTSIDE_VALIDATED_RANGE", message: `Accuracy was measured for ${VALIDATED_YEARS.min}\u2013${VALIDATED_YEARS.max}; ${year} is outside that range (Moon and \u0394T errors grow away from the present).` });
        }
        if (Math.abs(observer.latitude) > 60) {
          warnings.push({ code: "HIGH_LATITUDE", message: "Above 60\xB0 latitude, sunrise/sunset depend strongly on atmospheric refraction and may differ by minutes from other sources." });
        }
        return {
          anchor: sunrise ? "sunrise" : "input",
          anchorTime: anchorDate,
          timezoneOffset: options.timezoneOffset ?? (0, timezone_1.getCivilDayOffset)(options.timeZone, date),
          conventions,
          warnings,
          accuracy: accuracyFor(date)
        };
      }
    }
    function getPanchangamDetails(date, observer, inputOptions) {
      const panchangam = getPanchangam2(date, observer, inputOptions);
      return {
        ...panchangam
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/ashtakavarga.js
var require_ashtakavarga = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/ashtakavarga.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateAshtakavarga = validateAshtakavarga;
    exports.calculateAshtakavarga = calculateAshtakavarga;
    exports.getAshtakavargaPindas = getAshtakavargaPindas;
    exports.reducePindas = reducePindas;
    var planet_states_1 = require_planet_states();
    var BAV_TABLES = [
      // Sun
      [
        [1, 2, 4, 7, 8, 9, 10, 11],
        [3, 6, 10, 11],
        [1, 2, 4, 7, 8, 9, 10, 11],
        [3, 5, 6, 9, 10, 11, 12],
        [5, 6, 9, 11],
        [6, 7, 12],
        [1, 2, 4, 7, 8, 9, 10, 11],
        [3, 4, 6, 10, 11, 12]
      ],
      // Moon
      [
        [3, 6, 7, 8, 10, 11],
        [1, 3, 6, 7, 9, 10, 11],
        [2, 3, 5, 6, 10, 11],
        [1, 3, 4, 5, 7, 8, 10, 11],
        [1, 2, 4, 7, 8, 10, 11],
        [3, 4, 5, 7, 9, 10, 11],
        [3, 5, 6, 11],
        [3, 6, 10, 11]
      ],
      // Mars
      [
        [3, 5, 6, 10, 11],
        [3, 6, 11],
        [1, 2, 4, 7, 8, 10, 11],
        [3, 5, 6, 11],
        [6, 10, 11, 12],
        [6, 8, 11, 12],
        [1, 4, 7, 8, 9, 10, 11],
        [1, 3, 6, 10, 11]
      ],
      // Mercury
      [
        [5, 6, 9, 11, 12],
        [2, 4, 6, 8, 10, 11],
        [1, 2, 4, 7, 8, 9, 10, 11],
        [1, 3, 5, 6, 9, 10, 11, 12],
        [6, 8, 11, 12],
        [1, 2, 3, 4, 5, 8, 9, 11],
        [1, 2, 4, 7, 8, 9, 10, 11],
        [1, 2, 4, 6, 8, 10, 11]
      ],
      // Jupiter
      [
        [1, 2, 3, 4, 7, 8, 9, 10, 11],
        [2, 5, 7, 9, 11],
        [1, 2, 4, 7, 8, 10, 11],
        [1, 2, 4, 5, 6, 9, 10, 11],
        [1, 2, 3, 4, 7, 8, 10, 11],
        [2, 5, 6, 9, 10, 11],
        [3, 5, 6, 12],
        [1, 2, 4, 5, 6, 7, 9, 10, 11]
      ],
      // Venus
      [
        [8, 11, 12],
        [1, 2, 3, 4, 5, 8, 9, 11, 12],
        [3, 4, 6, 9, 11, 12],
        [3, 5, 6, 9, 11],
        [5, 8, 9, 10, 11],
        [1, 2, 3, 4, 5, 8, 9, 10, 11],
        [3, 4, 5, 8, 9, 10, 11],
        [1, 2, 3, 4, 5, 8, 9, 11]
      ],
      // Saturn
      [
        [1, 2, 4, 7, 8, 10, 11],
        [3, 6, 11],
        [3, 5, 6, 10, 11, 12],
        [6, 8, 9, 10, 11, 12],
        [5, 6, 11, 12],
        [6, 11, 12],
        [3, 5, 6, 11],
        [1, 3, 4, 6, 10, 11]
      ]
    ];
    function checkSigns(signs, lagna) {
      if (!Array.isArray(signs) || signs.length < 7)
        throw new TypeError("Expected an array of seven rashi indices (Sun through Saturn)");
      for (let i = 0; i < 7; i++)
        (0, planet_states_1.checkRashi)(signs[i], planet_states_1.CLASSICAL_PLANETS[i]);
      (0, planet_states_1.checkRashi)(lagna, "Ascendant");
    }
    function validateAshtakavarga({ bav, sav }) {
      const totals = [48, 49, 39, 54, 56, 52, 39];
      if (!Array.isArray(bav) || bav.length !== 7 || !Array.isArray(sav) || sav.length !== 12 || totals.some((total, i) => {
        const row = bav[i];
        return !Array.isArray(row) || row.length !== 12 || !Array.from(row).every((v) => Number.isInteger(v) && v >= 0 && v <= 8) || row.reduce((a, b) => a + b, 0) !== total;
      }) || Array.from(sav).some((v, i) => v !== bav.reduce((sum, row) => sum + row[i], 0))) {
        throw new RangeError("Invalid Ashtakavarga rows or totals");
      }
    }
    function calculateAshtakavarga(rashiOfPlanet, ascendantRashi) {
      checkSigns(rashiOfPlanet, ascendantRashi);
      const bav = [];
      const sav = new Array(12).fill(0);
      for (let p = 0; p < 7; p++) {
        const row = new Array(12).fill(0);
        for (let c = 0; c < 8; c++) {
          const contributorRashi = c === 7 ? ascendantRashi : rashiOfPlanet[c];
          for (const house of BAV_TABLES[p][c]) {
            const target = (contributorRashi + house - 1) % 12;
            row[target]++;
            sav[target]++;
          }
        }
        bav.push(row);
      }
      return { bav, sav };
    }
    var RASI_MANA = [7, 10, 8, 4, 10, 5, 7, 8, 9, 5, 11, 12];
    var GRAHA_MANA = [5, 5, 8, 5, 10, 7, 5];
    var TWO_SIGN_LORDS = [[0, 7], [2, 5], [8, 11], [1, 6], [9, 10]];
    function getAshtakavargaPindas(chart) {
      const signs = planet_states_1.CLASSICAL_PLANETS.slice(0, 7).map((name) => chart.planets?.[name]?.rashi);
      const lagna = chart.ascendant?.rashi;
      if (chart.ashtakavarga !== void 0) {
        checkSigns(signs, lagna);
        validateAshtakavarga(chart.ashtakavarga);
      }
      const { bav } = chart.ashtakavarga ?? calculateAshtakavarga(signs, lagna);
      return reducePindas(bav, signs, lagna);
    }
    function reducePindas(bav, signs, lagna) {
      const occupied = /* @__PURE__ */ new Set([...signs, lagna]);
      const trikona = bav.map((row) => {
        const out = [...row];
        for (let r = 0; r < 4; r++) {
          const group = [r, r + 4, r + 8];
          const values = group.map((s) => row[s]);
          if (values.includes(0))
            continue;
          const least = Math.min(...values);
          group.forEach((s) => {
            out[s] = row[s] - least;
          });
        }
        return out;
      });
      const shodhita = trikona.map((row) => {
        const out = [...row];
        for (const [a, b] of TWO_SIGN_LORDS) {
          if (!out[a] || !out[b] || occupied.has(a) && occupied.has(b))
            continue;
          if (!occupied.has(a) && !occupied.has(b)) {
            out[a] = out[b] = out[a] === out[b] ? 0 : Math.min(out[a], out[b]);
          } else {
            const [full, empty] = occupied.has(a) ? [a, b] : [b, a];
            out[empty] = out[empty] < out[full] ? 0 : out[empty] - out[full];
          }
        }
        return out;
      });
      const rasiPinda = shodhita.map((row) => row.reduce((sum, v, s) => sum + v * RASI_MANA[s], 0));
      const grahaPinda = shodhita.map((row) => GRAHA_MANA.reduce((sum, m, q) => sum + m * row[signs[q]], 0));
      return { trikona, shodhita, rasiPinda, grahaPinda, shodhyaPinda: rasiPinda.map((v, p) => v + grahaPinda[p]) };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/shadbala.js
var require_shadbala = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/shadbala.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateShadbala = calculateShadbala;
    var planet_states_1 = require_planet_states();
    var NAISARGIKA_VIRUPAS = [60, 51.43, 17.14, 25.7, 34.28, 42.85, 8.57];
    var EXALTATION_DEGREES = [10, 33, 298, 165, 95, 357, 200];
    function angularDistance(a, b) {
      let d = Math.abs((0, planet_states_1.normalizeLongitude)(a - b));
      if (d > 180)
        d = 360 - d;
      return d;
    }
    function dignityVirupas(d) {
      switch (d) {
        case planet_states_1.ClassicalDignity.Moolatrikona:
          return 45;
        case planet_states_1.ClassicalDignity.OwnSign:
          return 30;
        case planet_states_1.ClassicalDignity.GreatFriend:
          return 22.5;
        case planet_states_1.ClassicalDignity.Friend:
          return 15;
        case planet_states_1.ClassicalDignity.Neutral:
          return 7.5;
        case planet_states_1.ClassicalDignity.Enemy:
          return 3.75;
        case planet_states_1.ClassicalDignity.GreatEnemy:
          return 1.875;
        case planet_states_1.ClassicalDignity.Debilitated:
          return 0;
        default:
          return 7.5;
      }
    }
    function calculateShadbala(input) {
      const { planetLons, isRetrograde, dignities, aspects, houses, sripathi } = input;
      const benefic = (0, planet_states_1.getNaturalBenefics)(planetLons);
      const res = {
        sthanaBala: [],
        dikBala: [],
        kalaBala: [],
        cheshtaBala: [],
        naisargikaBala: [],
        drikBala: [],
        totalShadbalaRupas: []
      };
      const sunHouse = sripathi.houseOfPlanet[0];
      const isDay = sunHouse >= 7 && sunHouse <= 12;
      const isShukla = (0, planet_states_1.normalizeLongitude)(planetLons[1] - planetLons[0]) < 180;
      const rashis = planetLons.slice(0, 7).map((l) => Math.floor((0, planet_states_1.normalizeLongitude)(l) / 30));
      for (let p = 0; p < 7; p++) {
        const lon = planetLons[p];
        const uccha = angularDistance(lon, (0, planet_states_1.normalizeLongitude)(EXALTATION_DEGREES[p] + 180)) / 3;
        let own = dignities[p];
        if (own === planet_states_1.ClassicalDignity.Exalted || own === planet_states_1.ClassicalDignity.Debilitated) {
          own = (0, planet_states_1.getSignLord)(rashis[p]) === p ? planet_states_1.ClassicalDignity.OwnSign : (0, planet_states_1.getSignLordRelation)(p, lon, rashis);
        }
        const sthana = uccha + dignityVirupas(own);
        const optimal = p === 0 || p === 2 ? sripathi.cusps[9] : p === 1 || p === 5 ? sripathi.cusps[3] : p === 3 || p === 4 ? sripathi.cusps[0] : sripathi.cusps[6];
        const dik = (180 - angularDistance(lon, optimal)) / 3;
        let nathonnatha;
        if (p === 3)
          nathonnatha = 60;
        else if (p === 0 || p === 4 || p === 5)
          nathonnatha = isDay ? 60 : 0;
        else
          nathonnatha = isDay ? 0 : 60;
        const paksha = benefic[p] || p === 1 ? isShukla ? 60 : 0 : isShukla ? 0 : 60;
        const kala = nathonnatha + paksha;
        const cheshta = p === 0 || p === 1 ? 30 : isRetrograde[p] ? 60 : 30;
        let drik = 0;
        const targetHouse = houses[p] - 1;
        for (let asp = 0; asp < 7; asp++) {
          if (asp === p)
            continue;
          if (aspects[asp][targetHouse])
            drik += benefic[asp] ? 15 : -15;
        }
        res.sthanaBala.push(sthana / 60);
        res.dikBala.push(dik / 60);
        res.kalaBala.push(kala / 60);
        res.cheshtaBala.push(cheshta / 60);
        res.naisargikaBala.push(NAISARGIKA_VIRUPAS[p] / 60);
        res.drikBala.push(drik / 60);
        const total = sthana / 60 + dik / 60 + kala / 60 + cheshta / 60 + NAISARGIKA_VIRUPAS[p] / 60 + drik / 60;
        res.totalShadbalaRupas.push(Math.max(0, total));
      }
      return res;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/ayanamsa-option.js
var require_ayanamsa_option = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/ayanamsa-option.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.resolveAyanamsaSystem = resolveAyanamsaSystem;
    var AYANAMSA_SYSTEMS = {
      lahiri: "Lahiri",
      raman: "Raman",
      kp: "KP",
      surya_siddhanta: "SuryaSiddhanta",
      true_chitra: "TrueChitra",
      true_pushya: "TruePushya",
      drik_lahiri: "DrikLahiri"
    };
    function resolveAyanamsaSystem(value) {
      if (value === void 0)
        return "Lahiri";
      const system = AYANAMSA_SYSTEMS[value];
      if (typeof system !== "string") {
        throw new Error(`Unknown ayanamsa '${String(value)}'. Supported values: ${Object.keys(AYANAMSA_SYSTEMS).join(", ")}`);
      }
      return system;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/upagraha.js
var require_upagraha = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/upagraha.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sunriseOnLocalDay = sunriseOnLocalDay;
    exports.sunsetOnLocalDay = sunsetOnLocalDay;
    exports.localMeanTimeOffsetMinutes = localMeanTimeOffsetMinutes;
    exports.calculateUpagrahas = calculateUpagrahas;
    exports.getUpagrahas = getUpagrahas;
    var astronomy_engine_1 = require_astronomy();
    var ayanamsa_1 = require_ayanamsa2();
    var calculations_1 = require_calculations();
    var rise_set_1 = require_rise_set();
    var ayanamsa_option_1 = require_ayanamsa_option();
    var planet_states_1 = require_planet_states();
    var MS_PER_DAY = 864e5;
    var J2000_UNIX_DAYS = 10957.5;
    function localDayStart(ts, tzMin) {
      const tzMs = tzMin * 6e4;
      return Math.floor((ts + tzMs) / MS_PER_DAY) * MS_PER_DAY - tzMs;
    }
    function searchSunEvent(observer, direction, dayStart, mode) {
      const t = mode === void 0 ? (0, astronomy_engine_1.SearchRiseSet)(astronomy_engine_1.Body.Sun, observer, direction, new Date(dayStart), 1) : (0, rise_set_1.searchSunHorizon)(observer, direction, new Date(dayStart), 1, mode);
      if (!t)
        return null;
      const ms = Math.trunc((t.ut + J2000_UNIX_DAYS) * MS_PER_DAY);
      return ms >= dayStart && ms < dayStart + MS_PER_DAY ? ms : null;
    }
    function sunriseOnLocalDay(ts, observer, tzMin, mode) {
      return searchSunEvent(observer, 1, localDayStart(ts, tzMin), mode);
    }
    function sunsetOnLocalDay(ts, observer, tzMin, mode) {
      return searchSunEvent(observer, -1, localDayStart(ts, tzMin), mode);
    }
    function localMeanTimeOffsetMinutes(longitude) {
      return Math.trunc(longitude * 4);
    }
    function weekdayOf(ts, tzMin) {
      const day = Math.floor((ts + tzMin * 6e4) / MS_PER_DAY);
      return (day % 7 + 7 + 4) % 7;
    }
    var DAY_GHATIS = [26, 22, 18, 14, 10, 6, 2];
    var NIGHT_GHATIS = [10, 6, 2, 26, 22, 18, 14];
    function calculateUpagrahas(date, observer, ayanamsa, mode) {
      const p = birthPeriod(date.getTime(), observer, mode);
      if (!p)
        return null;
      const { start, duration, isDay, weekday } = p;
      const gulikaLon = (0, calculations_1.getUdayaLagna)(new Date(yamaStart(p, 6)), observer, ayanamsa);
      const ghati = isDay ? DAY_GHATIS[weekday] : NIGHT_GHATIS[weekday];
      const mandiTime = Math.trunc(start + duration * (ghati / 30));
      const mandiLon = (0, calculations_1.getUdayaLagna)(new Date(mandiTime), observer, ayanamsa);
      return {
        mandiLon,
        gulikaLon,
        mandiRashi: Math.floor((0, planet_states_1.normalizeLongitude)(mandiLon) / 30),
        gulikaRashi: Math.floor((0, planet_states_1.normalizeLongitude)(gulikaLon) / 30)
      };
    }
    function birthPeriod(ts, observer, mode) {
      const tz = localMeanTimeOffsetMinutes(observer.longitude);
      const sr = sunriseOnLocalDay(ts, observer, tz, mode);
      if (sr === null)
        return null;
      const sunrise = ts < sr ? sunriseOnLocalDay(ts - MS_PER_DAY, observer, tz, mode) : sr;
      if (sunrise === null)
        return null;
      let sunset = sunsetOnLocalDay(sunrise, observer, tz, mode);
      if (sunset === null || sunset < sunrise)
        sunset = searchSunEvent(observer, -1, sunrise, mode);
      if (sunset === null || sunset <= sunrise)
        return null;
      const isDay = ts < sunset;
      const start = isDay ? sunrise : sunset;
      const end = isDay ? sunset : ts < sr ? sr : sunriseOnLocalDay(ts + MS_PER_DAY, observer, tz, mode);
      if (end === null || ts < start || ts >= end)
        return null;
      return { start, duration: end - start, isDay, weekday: weekdayOf(sunrise, tz), sunrise };
    }
    function yamaStart(p, graha) {
      const first = p.isDay ? p.weekday : (p.weekday + 4) % 7;
      return Math.trunc(p.start + p.duration * ((graha - first + 7) % 7 / 8));
    }
    function getUpagrahas(date, observer, config = {}) {
      if (!Number.isFinite(date.getTime()))
        throw new RangeError("Invalid birth date");
      const ayanamsa = (0, ayanamsa_1.getAyanamsaBySystem)(date, (0, ayanamsa_option_1.resolveAyanamsaSystem)(config.ayanamsa));
      const base = calculateUpagrahas(date, observer, ayanamsa, config.sunriseMode);
      const p = birthPeriod(date.getTime(), observer, config.sunriseMode);
      if (!base || !p)
        return null;
      const n = planet_states_1.normalizeLongitude;
      const sun = n((0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Sun, date, ayanamsa).longitude);
      const dhuma = n(sun + 400 / 3);
      const vyatipata = n(360 - dhuma);
      const parivesha = n(vyatipata + 180);
      const indrachapa = n(360 - parivesha);
      const lagnaAt = (graha) => n((0, calculations_1.getUdayaLagna)(new Date(yamaStart(p, graha)), observer, ayanamsa));
      const vighatis = (date.getTime() - p.sunrise) / 24e3;
      const pranapada = n(sun + 2 * vighatis + [0, 240, 120][Math.floor(sun / 30) % 3]);
      const lagna = Math.floor(n((0, calculations_1.getUdayaLagna)(date, observer, ayanamsa)) / 30);
      const house = (Math.floor(pranapada / 30) - lagna + 12) % 12 + 1;
      return {
        dhuma,
        vyatipata,
        parivesha,
        indrachapa,
        upaketu: n(indrachapa + 50 / 3),
        kala: lagnaAt(0),
        mrityu: lagnaAt(2),
        ardhaprahara: lagnaAt(3),
        yamaghantaka: lagnaAt(4),
        gulika: n(base.gulikaLon),
        mandi: n(base.mandiLon),
        pranapada,
        pranapadaAuspicious: [2, 4, 5, 9, 10, 11].includes(house)
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/detailed-shadbala.js
var require_detailed_shadbala = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/detailed-shadbala.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.drishti = drishti;
    exports.getDetailedShadbala = getDetailedShadbala;
    var astronomy_engine_1 = require_astronomy();
    var ayanamsa_1 = require_ayanamsa();
    var planet_states_1 = require_planet_states();
    var sripathi_1 = require_sripathi();
    var upagraha_1 = require_upagraha();
    var vargas_1 = require_vargas();
    var PLANETS = [astronomy_engine_1.Body.Sun, astronomy_engine_1.Body.Moon, astronomy_engine_1.Body.Mars, astronomy_engine_1.Body.Mercury, astronomy_engine_1.Body.Jupiter, astronomy_engine_1.Body.Venus, astronomy_engine_1.Body.Saturn];
    var VARGAS = ["d1", "d2", "d3", "d7", "d9", "d12", "d30"];
    var EXALTATION = [10, 33, 298, 165, 95, 357, 200];
    var OPTIMAL_CUSP = [9, 3, 9, 0, 0, 3, 6];
    var NAISARGIKA = [60, 51.43, 17.14, 25.7, 34.28, 42.85, 8.57];
    var DISC_DIAMETER = [0, 0, 9.4, 6.6, 190.4, 16.6, 158];
    function arc(a, b) {
      const angle = (0, planet_states_1.normalizeLongitude)(a - b);
      return Math.min(angle, 360 - angle);
    }
    function sumColumns(rows) {
      return PLANETS.map((_, p) => rows.reduce((sum, row) => sum + row[p], 0));
    }
    function positionalStrength(chart, lons) {
      const asc = chart.ascendant.longitude;
      const signs = lons.map((lon) => Math.floor(lon / 30));
      const byVarga = {};
      for (const key of VARGAS) {
        byVarga[key] = lons.map((lon, p) => {
          if (key === "d1" && (0, planet_states_1.getClassicalDignity)(p, lon) === planet_states_1.ClassicalDignity.Moolatrikona)
            return 45;
          const lord = (0, planet_states_1.getSignLord)((0, vargas_1.getVargaSign)(key, lon));
          if (lord === p)
            return 30;
          const house = (0, planet_states_1.wholeSignHouse)(lons[p], signs[lord]);
          const temporary = house >= 2 && house <= 4 || house >= 10 ? 1 : -1;
          const relation = planet_states_1.NATURAL_RELATIONS[p][lord] + temporary;
          return [1.875, 3.75, 7.5, 15, 22.5][relation + 2];
        });
      }
      const sthanaVirupas = {
        uccha: lons.map((lon, p) => arc(lon, EXALTATION[p] + 180) / 3),
        saptavargaja: sumColumns(Object.values(byVarga)),
        ojayugma: PLANETS.map((body, p) => {
          const parity = body === astronomy_engine_1.Body.Moon || body === astronomy_engine_1.Body.Venus ? 1 : 0;
          return (signs[p] % 2 === parity ? 15 : 0) + ((0, vargas_1.getVargaSign)("d9", lons[p]) % 2 === parity ? 15 : 0);
        }),
        kendradi: signs.map((sign) => [60, 30, 15][((0, planet_states_1.wholeSignHouse)(asc, sign) - 1) % 3]),
        // BPHS 27.6 (Sanskrit) and Raman: male, neuter, female planets in the 1st, 2nd, 3rd decanate.
        drekkana: lons.map((lon, p) => Math.floor(lon % 30 / 10) === [0, 2, 0, 1, 0, 2, 1][p] ? 15 : 0)
      };
      return { sthanaVirupas, saptavargajaByVargaVirupas: byVarga };
    }
    function solarLords(ts, observer, mode) {
      const day = 864e5;
      const offset = (0, upagraha_1.localMeanTimeOffsetMinutes)(observer.longitude);
      const events = [ts - day, ts, ts + day].flatMap((t) => [
        { time: (0, upagraha_1.sunriseOnLocalDay)(t, observer, offset, mode), day: true },
        { time: (0, upagraha_1.sunsetOnLocalDay)(t, observer, offset, mode), day: false }
      ]).filter((e) => e.time !== null).sort((a, b) => a.time - b.time);
      const next = events.findIndex((e) => e.time > ts);
      const rises = events.filter((e) => e.day);
      const after = rises.findIndex((e) => e.time > ts);
      if (next <= 0 || after <= 0)
        return null;
      const rise = rises[after - 1].time;
      const tomorrow = rises[after].time;
      const localDay = Math.floor((rise + offset * 6e4) / day);
      if (Math.floor((tomorrow + offset * 6e4) / day) !== localDay + 1)
        return null;
      const start = events[next - 1], end = events[next];
      if (start.day === end.day || end.time - start.time > day)
        return null;
      const third = Math.floor(3 * (ts - start.time) / (end.time - start.time));
      const hour = Math.floor(24 * (ts - rise) / (tomorrow - rise));
      const weekday = ((localDay + 4) % 7 + 7) % 7;
      const elapsedDays = 714404130045 - 1 + localDay - Date.UTC(1918, 9, 16) / day;
      return {
        third: (start.day ? [astronomy_engine_1.Body.Mercury, astronomy_engine_1.Body.Sun, astronomy_engine_1.Body.Saturn] : [astronomy_engine_1.Body.Moon, astronomy_engine_1.Body.Venus, astronomy_engine_1.Body.Mars])[third],
        year: PLANETS[Math.floor(elapsedDays / 360) * 3 % 7],
        month: PLANETS[Math.floor(elapsedDays / 30) * 2 % 7],
        day: PLANETS[weekday],
        hour: PLANETS[(weekday + hour * 5) % 7]
      };
    }
    function temporalStrength(date, observer, lons, lords, benefic) {
      const dayStrength = 5 * Math.abs(12 - (0, astronomy_engine_1.HourAngle)(astronomy_engine_1.Body.Sun, date, observer));
      const phase = arc(lons[1], lons[0]) / 3;
      const rotation = (0, astronomy_engine_1.Rotation_EQJ_EQD)(date);
      return {
        nathonnatha: PLANETS.map((body) => {
          if (body === astronomy_engine_1.Body.Mercury)
            return 60;
          return body === astronomy_engine_1.Body.Moon || body === astronomy_engine_1.Body.Mars || body === astronomy_engine_1.Body.Saturn ? 60 - dayStrength : dayStrength;
        }),
        // BPHS 27.11: the Moon, Jupiter, Venus and a benefic Mercury take the phase; the others 60 minus it.
        paksha: benefic.map((b, p) => b || p === 1 ? phase : 60 - phase),
        tribhaga: PLANETS.map((body) => body === astronomy_engine_1.Body.Jupiter || body === lords?.third ? 60 : 0),
        varsha: PLANETS.map((body) => body === lords?.year ? 15 : 0),
        masa: PLANETS.map((body) => body === lords?.month ? 30 : 0),
        vara: PLANETS.map((body) => body === lords?.day ? 45 : 0),
        hora: PLANETS.map((body) => body === lords?.hour ? 60 : 0),
        ayana: PLANETS.map((body) => {
          const dec = (0, astronomy_engine_1.EquatorFromVector)((0, astronomy_engine_1.RotateVector)(rotation, (0, astronomy_engine_1.GeoVector)(body, date, true))).dec;
          const kranti = body === astronomy_engine_1.Body.Mercury ? Math.abs(dec) : body === astronomy_engine_1.Body.Moon || body === astronomy_engine_1.Body.Saturn ? -dec : dec;
          return Math.min(60, Math.max(0, (24 + kranti) * 1.25));
        })
      };
    }
    function warStrength(lons, sthana, dik, kala) {
      const yuddha = PLANETS.map(() => 0);
      const total = (p) => sthana[p] + dik[p] + kala.nathonnatha[p] + kala.paksha[p] + kala.tribhaga[p] + kala.varsha[p] + kala.masa[p] + kala.vara[p] + kala.hora[p];
      for (let a = 2; a < 7; a++)
        for (let b = a + 1; b < 7; b++) {
          const ahead = (0, planet_states_1.normalizeLongitude)(lons[b] - lons[a]);
          if (ahead >= 1 && ahead <= 359)
            continue;
          const [victor, vanquished] = ahead < 1 ? [a, b] : [b, a];
          const amount = Math.abs(total(a) - total(b)) / Math.abs(DISC_DIAMETER[a] - DISC_DIAMETER[b]);
          yuddha[victor] += amount;
          yuddha[vanquished] -= amount;
        }
      return yuddha;
    }
    function motionalStrength(date, lons, ayanamsa, kala) {
      const t = (0, astronomy_engine_1.MakeTime)(date).tt / 36525;
      const mean = (a, b, c, d) => (0, planet_states_1.normalizeLongitude)(a + t * (b + t * (c + t * d)));
      const sun = mean(280.466457, 36000.7698278, 30322e-8, 2e-8);
      const planets = [
        mean(355.433, 19141.6964471, 31052e-8, 16e-9),
        mean(252.250906, 149474.0722491, 3035e-7, 18e-9),
        mean(34.351519, 3036.3027748, 2233e-7, 37e-9),
        mean(181.979801, 58519.2130302, 31014e-8, 15e-9),
        mean(50.077444, 1223.5110686, 51908e-8, -3e-8)
      ];
      const offset = ayanamsa - (0, ayanamsa_1.getNutationInLongitude)(date);
      return [kala.ayana[0], kala.paksha[1], ...planets.map((planet, i) => {
        const inner = i === 1 || i === 3;
        const base = inner ? sun : planet;
        const sighrocha = inner ? planet : sun;
        const delta = (0, planet_states_1.normalizeLongitude)(lons[i + 2] + offset - base + 180) - 180;
        return arc(sighrocha, base + delta / 2) / 3;
      })];
    }
    function drishti(body, angle) {
      const values = [0, 0, 15, 45, 30, 0, 60, 45, 30, 15, 0, 0, 0];
      if (body === astronomy_engine_1.Body.Mars)
        values[3] = values[7] = 60;
      if (body === astronomy_engine_1.Body.Jupiter)
        values[4] = values[8] = 60;
      if (body === astronomy_engine_1.Body.Saturn)
        values[2] = values[9] = 60;
      const i = Math.floor(angle / 30);
      if (body === astronomy_engine_1.Body.Jupiter && (i === 4 || i === 8))
        return 60 - (angle - 30 * i);
      return values[i] + (values[i + 1] - values[i]) * (angle / 30 - i);
    }
    function getDetailedShadbala(chart) {
      const { date, lat, lon, ayanamsaSystem = "Lahiri" } = chart.birthDetails;
      const observer = new astronomy_engine_1.Observer(lat, lon, 0);
      const allLongitudes = (0, planet_states_1.planetLongitudes)(chart);
      const lons = allLongitudes.slice(0, 7);
      const ayanamsa = (0, ayanamsa_1.getAyanamsaBySystem)(date, ayanamsaSystem);
      const { cusps } = chart.sripathi ?? (0, sripathi_1.calculateSripathi)(chart.ascendant.longitude, (0, sripathi_1.getMidheaven)(date, lon, ayanamsa), lons);
      const positions = positionalStrength(chart, lons);
      const { sunriseMode, height = 0 } = chart.birthDetails;
      const lords = solarLords(date.getTime(), new astronomy_engine_1.Observer(lat, lon, height), sunriseMode);
      const benefic = (0, planet_states_1.getNaturalBenefics)(allLongitudes);
      const temporal = temporalStrength(date, observer, lons, lords, benefic);
      const sthanaVirupas = sumColumns(Object.values(positions.sthanaVirupas));
      const dikVirupas = lons.map((v, p) => (180 - arc(v, cusps[OPTIMAL_CUSP[p]])) / 3);
      const kalaVirupas = { ...temporal, yuddha: warStrength(lons, sthanaVirupas, dikVirupas, temporal) };
      const drikBySourceVirupas = PLANETS.map((body, p) => lons.map((target) => {
        const strength = drishti(body, (0, planet_states_1.normalizeLongitude)(target - lons[p]));
        if (body === astronomy_engine_1.Body.Jupiter || body === astronomy_engine_1.Body.Mercury && benefic[p])
          return strength;
        return benefic[p] || strength === 0 ? strength / 4 : -strength / 4;
      }));
      const rupas = (virupas) => virupas / 60;
      const cheshtaVirupas = motionalStrength(date, lons, ayanamsa, kalaVirupas);
      const { uccha } = positions.sthanaVirupas;
      const ishtaCheshta = [arc(lons[0] + ayanamsa + 90, 0) / 3, arc(lons[1], lons[0]) / 3, ...cheshtaVirupas.slice(2)];
      const components = {
        sthanaBala: sthanaVirupas.map(rupas),
        dikBala: dikVirupas.map(rupas),
        kalaBala: sumColumns(Object.values(kalaVirupas)).map(rupas),
        cheshtaBala: cheshtaVirupas.map(rupas),
        naisargikaBala: NAISARGIKA.map(rupas),
        drikBala: sumColumns(drikBySourceVirupas).map(rupas)
      };
      const approximations = [
        height === 0 ? "Kala uses sea-level solar events and a capped \xB124\xB0 declination scale." : "Kala uses chart solar events and a capped \xB124\xB0 declination scale.",
        "Cheshta uses modern mean orbital elements in place of traditional tables."
      ];
      if (!lords)
        approximations.push("No daily solar bracket: only Jupiter receives Tribhaga; calendar and hora awards omitted.");
      return {
        model: "detailed",
        ...components,
        totalShadbalaRupas: sumColumns(Object.values(components)),
        ...positions,
        kalaVirupas,
        drikBySourceVirupas,
        ishtaPhala: uccha.map((u, p) => Math.sqrt(u * ishtaCheshta[p])),
        kashtaPhala: uccha.map((u, p) => Math.sqrt((60 - u) * (60 - ishtaCheshta[p]))),
        approximations
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/special-lagnas.js
var require_special_lagnas = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/special-lagnas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.JaiminiKaraka = void 0;
    exports.calculateInduLagna = calculateInduLagna;
    exports.calculateArudhaLagna = calculateArudhaLagna;
    exports.calculateHoraLagna = calculateHoraLagna;
    exports.calculateJaiminiKarakas = calculateJaiminiKarakas;
    var astronomy_engine_1 = require_astronomy();
    var ayanamsa_1 = require_ayanamsa2();
    var calculations_1 = require_calculations();
    var planet_states_1 = require_planet_states();
    var upagraha_1 = require_upagraha();
    function calculateInduLagna(ascRashi, moonRashi) {
      const KALA = [30, 16, 6, 8, 10, 12, 1];
      const lord1 = (0, planet_states_1.getSignLord)((ascRashi + 8) % 12);
      const lord2 = (0, planet_states_1.getSignLord)((moonRashi + 8) % 12);
      const rem = (KALA[lord1] + KALA[lord2]) % 12;
      return (moonRashi + rem - 1 + 12) % 12;
    }
    function calculateArudhaLagna(lagnaRashi, lagnaLordRashi) {
      const n = (lagnaLordRashi - lagnaRashi + 12) % 12;
      let al = (lagnaLordRashi + n) % 12;
      if (al === lagnaRashi)
        al = (lagnaRashi + 9) % 12;
      else if (al === (lagnaRashi + 6) % 12)
        al = (lagnaRashi + 3) % 12;
      return al;
    }
    function calculateHoraLagna(date, observer, ayanamsaSystem, mode) {
      const ts = date.getTime();
      const tz = (0, upagraha_1.localMeanTimeOffsetMinutes)(observer.longitude);
      let sunrise = (0, upagraha_1.sunriseOnLocalDay)(ts, observer, tz, mode);
      if (sunrise !== null && sunrise > ts) {
        sunrise = (0, upagraha_1.sunriseOnLocalDay)(ts - 864e5, observer, tz, mode);
      }
      if (sunrise === null)
        sunrise = ts;
      const atSunrise = new Date(sunrise);
      const sunLon = (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Sun, atSunrise, (0, ayanamsa_1.getAyanamsaBySystem)(atSunrise, ayanamsaSystem)).longitude;
      const elapsedHours = (ts - sunrise) / 36e5;
      const lon = (0, planet_states_1.normalizeLongitude)(sunLon + elapsedHours * 30);
      return { lon, rashi: Math.floor(lon / 30) };
    }
    var JaiminiKaraka;
    (function(JaiminiKaraka2) {
      JaiminiKaraka2[JaiminiKaraka2["None"] = 0] = "None";
      JaiminiKaraka2[JaiminiKaraka2["AK"] = 1] = "AK";
      JaiminiKaraka2[JaiminiKaraka2["AmK"] = 2] = "AmK";
      JaiminiKaraka2[JaiminiKaraka2["BK"] = 3] = "BK";
      JaiminiKaraka2[JaiminiKaraka2["MK"] = 4] = "MK";
      JaiminiKaraka2[JaiminiKaraka2["PiK"] = 5] = "PiK";
      JaiminiKaraka2[JaiminiKaraka2["GK"] = 6] = "GK";
      JaiminiKaraka2[JaiminiKaraka2["DK"] = 7] = "DK";
      JaiminiKaraka2[JaiminiKaraka2["PK"] = 8] = "PK";
    })(JaiminiKaraka || (exports.JaiminiKaraka = JaiminiKaraka = {}));
    var SEVEN = [JaiminiKaraka.AK, JaiminiKaraka.AmK, JaiminiKaraka.BK, JaiminiKaraka.MK, JaiminiKaraka.PiK, JaiminiKaraka.GK, JaiminiKaraka.DK];
    var EIGHT = [JaiminiKaraka.AK, JaiminiKaraka.AmK, JaiminiKaraka.BK, JaiminiKaraka.MK, JaiminiKaraka.PiK, JaiminiKaraka.PK, JaiminiKaraka.GK, JaiminiKaraka.DK];
    function calculateJaiminiKarakas(planetLons, scheme = 7) {
      const karakas = new Array(9).fill(JaiminiKaraka.None);
      const degs = planetLons.slice(0, scheme).map((lon, index) => {
        const degree = (0, planet_states_1.normalizeLongitude)(lon) % 30;
        return { index, degree: index === 7 ? 30 - degree : degree };
      });
      for (let i = 0; i < degs.length - 1; i++) {
        for (let j = i + 1; j < degs.length; j++) {
          if (degs[j].degree > degs[i].degree) {
            const t = degs[i];
            degs[i] = degs[j];
            degs[j] = t;
          }
        }
      }
      const names = scheme === 8 ? EIGHT : SEVEN;
      degs.forEach((d, rank) => {
        karakas[d.index] = names[rank];
      });
      return karakas;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/matching/constants.js
var require_constants2 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/matching/constants.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NADI_NAMES = exports.NAKSHATRA_NADI = exports.GANA_NAMES = exports.NAKSHATRA_GANA = exports.RASHI_LORDS = exports.YONI_NAMES = exports.NAKSHATRA_YONI = exports.RASHI_VASHYA = exports.VASHYA_TYPES = exports.RASHI_VARNA = exports.VARNA_ORDER = void 0;
    exports.VARNA_ORDER = ["Brahmin", "Kshatriya", "Vaishya", "Shudra"];
    exports.RASHI_VARNA = [
      1,
      // Aries (0) -> Kshatriya
      2,
      // Taurus (1) -> Vaishya
      3,
      // Gemini (2) -> Shudra
      0,
      // Cancer (3) -> Brahmin
      1,
      // Leo (4) -> Kshatriya
      2,
      // Virgo (5) -> Vaishya
      3,
      // Libra (6) -> Shudra
      0,
      // Scorpio (7) -> Brahmin
      1,
      // Sag (8) -> Kshatriya
      2,
      // Cap (9) -> Vaishya
      3,
      // Aqua (10) -> Shudra
      0
      // Pisces (11) -> Brahmin
    ];
    exports.VASHYA_TYPES = ["Chatushpad", "Manav", "Jalchar", "Vanchar", "Keet"];
    exports.RASHI_VASHYA = [
      0,
      // Aries: Chatushpad
      0,
      // Taurus: Chatushpad
      1,
      // Gemini: Manav
      2,
      // Cancer: Jalchar
      3,
      // Leo: Vanchar
      1,
      // Virgo: Manav
      1,
      // Libra: Manav
      4,
      // Scorpio: Keet
      1,
      // Sagittarius before 15°
      0,
      // Capricorn before 15°
      1,
      // Aqua: Manav
      2
      // Pisces: Jalchar
    ];
    exports.NAKSHATRA_YONI = [
      0,
      1,
      2,
      3,
      3,
      4,
      5,
      2,
      5,
      // 0-8
      6,
      6,
      7,
      8,
      9,
      8,
      9,
      10,
      10,
      // 9-17
      4,
      11,
      12,
      11,
      13,
      0,
      13,
      7,
      1
      // 18-26
    ];
    exports.YONI_NAMES = [
      "Horse",
      "Elephant",
      "Sheep",
      "Snake",
      "Dog",
      "Cat",
      "Rat",
      "Cow",
      "Buffalo",
      "Tiger",
      "Deer",
      "Monkey",
      "Mongoose",
      "Lion"
    ];
    exports.RASHI_LORDS = [
      "Mars",
      "Venus",
      "Mercury",
      "Moon",
      "Sun",
      "Mercury",
      "Venus",
      "Mars",
      "Jupiter",
      "Saturn",
      "Saturn",
      "Jupiter"
    ];
    exports.NAKSHATRA_GANA = [
      0,
      // Ashwini - Deva
      1,
      // Bharani - Manushya
      2,
      // Krittika - Rakshasa
      1,
      // Rohini - Manushya
      0,
      // Mrigasira - Deva
      1,
      // Ardra - Manushya (Check: Some say Rakshasa due to Rahu/Rudra). Drik says Manushya.
      0,
      // Punarvasu - Deva
      0,
      // Pushya - Deva
      2,
      // Ashlesha - Rakshasa
      2,
      // Magha - Rakshasa
      1,
      // P.Phalguni - Manushya
      1,
      // U.Phalguni - Manushya
      0,
      // Hasta - Deva
      2,
      // Chitra - Rakshasa
      0,
      // Swati - Deva
      2,
      // Visakha - Rakshasa
      0,
      // Anuradha - Deva
      2,
      // Jyeshtha - Rakshasa
      2,
      // Moola - Rakshasa
      1,
      // P.Ashadha - Manushya
      1,
      // U.Ashadha - Manushya
      0,
      // Shravana - Deva
      2,
      // Dhanishta - Rakshasa
      2,
      // Satabhisha - Rakshasa
      1,
      // P.Bhadrapada - Manushya
      1,
      // U.Bhadrapada - Manushya
      0
      // Revati - Deva
    ];
    exports.GANA_NAMES = ["Deva", "Manushya", "Rakshasa"];
    exports.NAKSHATRA_NADI = [
      0,
      1,
      2,
      2,
      1,
      0,
      0,
      1,
      2,
      2,
      1,
      0,
      0,
      1,
      2,
      2,
      1,
      0,
      0,
      1,
      2,
      2,
      1,
      0,
      0,
      1,
      2
    ];
    exports.NADI_NAMES = ["Adi (Start)", "Madhya (Middle)", "Antya (End)"];
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/matching/kootas.js
var require_kootas = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/matching/kootas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateVarna = calculateVarna;
    exports.getVashyaCategory = getVashyaCategory;
    exports.calculateVashya = calculateVashya;
    exports.calculateTara = calculateTara;
    exports.calculateYoni = calculateYoni;
    exports.calculateGrahaMaitri = calculateGrahaMaitri;
    exports.calculateGana = calculateGana;
    exports.calculateBhakoot = calculateBhakoot;
    exports.calculateNadi = calculateNadi;
    var constants_1 = require_constants2();
    var planet_states_1 = require_planet_states();
    function calculateVarna(boyRashi, girlRashi) {
      const bVarna = constants_1.RASHI_VARNA[boyRashi];
      const gVarna = constants_1.RASHI_VARNA[girlRashi];
      let score = 0;
      if (bVarna <= gVarna) {
        score = 1;
      }
      return {
        name: "Varna",
        score,
        maxScore: 1,
        description: `Boy:${constants_1.VARNA_ORDER[bVarna]} - Girl:${constants_1.VARNA_ORDER[gVarna]}`,
        area: "Work/Ego"
      };
    }
    function getVashyaCategory(rashi, degree) {
      if (rashi === 8 && degree >= 15)
        return 0;
      if (rashi === 9 && degree >= 15)
        return 2;
      return constants_1.RASHI_VASHYA[rashi];
    }
    function calculateVashya(boyRashi, girlRashi, boyDegree = 0, girlDegree = 0, scoring = "drik") {
      const bType = getVashyaCategory(boyRashi, boyDegree);
      const gType = getVashyaCategory(girlRashi, girlDegree);
      const quadrupedWild = scoring === "drik" ? 0 : 0.5;
      const table = [
        [2, 1, 1, quadrupedWild, 1],
        // Chatushpad
        [1, 2, 0.5, 0, 1],
        // Manav
        [1, 0.5, 2, 1, 1],
        // Jalchar
        [quadrupedWild, 0, 1, 2, 0],
        // Vanchar
        [1, 1, 1, 0, 2]
        // Keet
      ];
      const score = table[bType][gType];
      return {
        name: "Vashya",
        score,
        maxScore: 2,
        description: `Boy:${constants_1.VASHYA_TYPES[bType]} - Girl:${constants_1.VASHYA_TYPES[gType]}`,
        area: "Dominance/Control"
      };
    }
    function calculateTara(boyNak, girlNak) {
      let countGB = boyNak - girlNak;
      if (countGB < 0)
        countGB += 27;
      countGB += 1;
      const remGB = countGB % 9;
      const isGoodGB = [1, 2, 4, 6, 8, 0].includes(remGB);
      let countBG = girlNak - boyNak;
      if (countBG < 0)
        countBG += 27;
      countBG += 1;
      const remBG = countBG % 9;
      const isGoodBG = [1, 2, 4, 6, 8, 0].includes(remBG);
      let score = 0;
      if (isGoodGB && isGoodBG)
        score = 3;
      else if (isGoodGB || isGoodBG)
        score = 1.5;
      else
        score = 0;
      return {
        name: "Tara",
        score,
        maxScore: 3,
        description: `G-B Count:${countGB} (${isGoodGB ? "Good" : "Bad"}) / B-G Count:${countBG} (${isGoodBG ? "Good" : "Bad"})`,
        area: "Destiny/Luck"
      };
    }
    var drikYoni = [
      "42312333013221",
      "24222322312220",
      "32412323313031",
      "12141111221102",
      "22214111210211",
      "33311402222222",
      "32211042222221",
      "32311224302221",
      "02322223413221",
      "11121220141122",
      "32310222214221",
      "22012222212422",
      "22301222222242",
      "10121211121224"
    ];
    function calculateYoni(boyNak, girlNak, scoring = "drik") {
      const bYoni = constants_1.NAKSHATRA_YONI[boyNak];
      const gYoni = constants_1.NAKSHATRA_YONI[girlNak];
      if (bYoni === gYoni) {
        return { name: "Yoni", score: 4, maxScore: 4, description: "Same Yoni (Perfect)", area: "Sexual Compatibility" };
      }
      if (scoring === "drik") {
        const score = Number(drikYoni[bYoni][gYoni]);
        const label = ["Great Enemies", "Enemies", "Neutral", "Friendly/Mitra"][score];
        return {
          name: "Yoni",
          score,
          maxScore: 4,
          area: "Sexual Compatibility",
          description: `Boy:${constants_1.YONI_NAMES[bYoni]} - Girl:${constants_1.YONI_NAMES[gYoni]} (${label})`
        };
      }
      const greatEnemies = [[0, 8], [1, 13], [2, 11], [3, 12], [4, 10], [5, 6], [7, 9]];
      let isGreatEnemy = false;
      greatEnemies.forEach((pair) => {
        if (bYoni === pair[0] && gYoni === pair[1] || bYoni === pair[1] && gYoni === pair[0]) {
          isGreatEnemy = true;
        }
      });
      if (isGreatEnemy)
        return { name: "Yoni", score: 0, maxScore: 4, description: `Boy:${constants_1.YONI_NAMES[bYoni]} - Girl:${constants_1.YONI_NAMES[gYoni]} (Great Enemies)`, area: "Sexual Compatibility" };
      const enemies = [[8, 9], [1, 9], [0, 10], [0, 9]];
      let isEnemy = false;
      enemies.forEach((pair) => {
        if (bYoni === pair[0] && gYoni === pair[1] || bYoni === pair[1] && gYoni === pair[0]) {
          isEnemy = true;
        }
      });
      if (isEnemy)
        return { name: "Yoni", score: 1, maxScore: 4, description: `Boy:${constants_1.YONI_NAMES[bYoni]} - Girl:${constants_1.YONI_NAMES[gYoni]} (Enemies)`, area: "Sexual Compatibility" };
      const friendlyPairs = [
        [0, 1],
        // Horse   ↔ Elephant
        [2, 6],
        // Sheep   ↔ Rat
        [3, 4],
        // Snake   ↔ Dog
        [7, 11],
        // Cow     ↔ Monkey
        [8, 13],
        // Buffalo ↔ Lion
        [9, 10],
        // Tiger   ↔ Deer
        [5, 12]
        // Cat     ↔ Mongoose
      ];
      let isFriendly = false;
      friendlyPairs.forEach((pair) => {
        if (bYoni === pair[0] && gYoni === pair[1] || bYoni === pair[1] && gYoni === pair[0]) {
          isFriendly = true;
        }
      });
      if (isFriendly)
        return { name: "Yoni", score: 3, maxScore: 4, description: `Boy:${constants_1.YONI_NAMES[bYoni]} - Girl:${constants_1.YONI_NAMES[gYoni]} (Friendly/Mitra)`, area: "Sexual Compatibility" };
      return {
        name: "Yoni",
        score: 2,
        maxScore: 4,
        description: `Boy:${constants_1.YONI_NAMES[bYoni]} - Girl:${constants_1.YONI_NAMES[gYoni]} (Neutral)`,
        area: "Sexual Compatibility"
      };
    }
    function calculateGrahaMaitri(boyRashi, girlRashi) {
      const bLord = constants_1.RASHI_LORDS[boyRashi];
      const gLord = constants_1.RASHI_LORDS[girlRashi];
      const b = (0, planet_states_1.getSignLord)(boyRashi);
      const g = (0, planet_states_1.getSignLord)(girlRashi);
      const bToG = b === g ? 1 : planet_states_1.NATURAL_RELATIONS[b][g];
      const gToB = b === g ? 1 : planet_states_1.NATURAL_RELATIONS[g][b];
      let score = 0;
      if (bToG === 1 && gToB === 1)
        score = 5;
      else if (bToG === 1 && gToB === 0 || bToG === 0 && gToB === 1)
        score = 4;
      else if (bToG === 0 && gToB === 0)
        score = 3;
      else if (bToG === 1 && gToB === -1 || bToG === -1 && gToB === 1)
        score = 1;
      else if (bToG === 0 && gToB === -1 || bToG === -1 && gToB === 0)
        score = 0.5;
      else
        score = 0;
      const relMap = {
        5: "Best Friends",
        4: "Friends",
        3: "Neutral",
        1: "Enemies",
        0.5: "Bad enemies",
        0: "Bitter Enemies"
      };
      return {
        name: "Graha Maitri",
        score,
        maxScore: 5,
        description: `Boy:${bLord} - Girl:${gLord} (${relMap[score] || ""})`,
        area: "Mental Compatibility"
      };
    }
    function calculateGana(boyNak, girlNak, scoring = "drik") {
      const bGana = constants_1.NAKSHATRA_GANA[boyNak];
      const gGana = constants_1.NAKSHATRA_GANA[girlNak];
      if (bGana === gGana) {
        return { name: "Gana", score: 6, maxScore: 6, description: "Same Gana", area: "Temperament" };
      }
      const matrix = [
        [6, 6, 0],
        // Deva vs [D, M, R]
        [5, 6, 0],
        // Manushya vs [D, M, R]
        [scoring === "drik" ? 1 : 0, 0, 6]
        // Rakshasa vs [D, M, R]
      ];
      const score = matrix[bGana][gGana];
      return {
        name: "Gana",
        score,
        maxScore: 6,
        description: `Boy:${constants_1.GANA_NAMES[bGana]} - Girl:${constants_1.GANA_NAMES[gGana]}`,
        area: "Temperament"
      };
    }
    function calculateBhakoot(boyRashi, girlRashi, restore = true, nadiDosha = false) {
      let diff = girlRashi - boyRashi;
      if (diff < 0)
        diff += 12;
      const pos = diff + 1;
      const isBad = [2, 12, 5, 9, 6, 8].includes(pos);
      let score = 7;
      let relName = `${pos}-axis`;
      if ([2, 12].includes(pos))
        relName = "Dwirdwadash (2-12)";
      if ([6, 8].includes(pos))
        relName = "Shadashtak (6-8)";
      if ([5, 9].includes(pos))
        relName = "Navpancham (5-9)";
      let description = `Position: ${relName}`;
      if (boyRashi === girlRashi && nadiDosha) {
        score = 0;
        description += " (Same Rashi with Nadi Dosha)";
      } else if (isBad) {
        const bLord = constants_1.RASHI_LORDS[boyRashi];
        const gLord = constants_1.RASHI_LORDS[girlRashi];
        if (restore && bLord === gLord) {
          description += ` (Exception: Same Lord ${bLord})`;
        } else {
          score = 0;
          description += " (Bhakoot Dosha)";
        }
      }
      return {
        name: "Bhakoot",
        score,
        maxScore: 7,
        description,
        area: "Love/Happiness"
      };
    }
    function calculateNadi(boyNak, girlNak, boyRashi, girlRashi, restoreSameStar = false) {
      const bNadi = constants_1.NAKSHATRA_NADI[boyNak];
      const gNadi = constants_1.NAKSHATRA_NADI[girlNak];
      let score = 8;
      let description = `Boy:${constants_1.NADI_NAMES[bNadi]} - Girl:${constants_1.NADI_NAMES[gNadi]}`;
      if (bNadi === gNadi) {
        score = 0;
        if (boyRashi !== void 0 && boyRashi === girlRashi && boyNak !== girlNak) {
          score = 8;
          description += " (Exception: Same Rashi, Diff Nakshatra)";
        } else if (boyNak === girlNak && restoreSameStar) {
          score = 8;
          description += boyRashi !== girlRashi ? " (Exception: Same Nakshatra, Different Rashis)" : " (Exception: Same Nakshatra, Moons at least 3\xB020\u2032 apart)";
        } else {
          description += " (Nadi Dosha)";
        }
      }
      return {
        name: "Nadi",
        score,
        ...bNadi === gNadi && score === 8 ? { nadiException: boyNak === girlNak ? "different-padas" : "different-stars" } : {},
        maxScore: 8,
        description,
        area: "Health/Genes"
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/bhava-bala.js
var require_bhava_bala = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/bhava-bala.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBirthPeriod = getBirthPeriod;
    exports.getBhavaBala = getBhavaBala;
    var astronomy_engine_1 = require_astronomy();
    var ayanamsa_1 = require_ayanamsa();
    var detailed_shadbala_1 = require_detailed_shadbala();
    var planet_states_1 = require_planet_states();
    var sripathi_1 = require_sripathi();
    var upagraha_1 = require_upagraha();
    var PLANETS = [astronomy_engine_1.Body.Sun, astronomy_engine_1.Body.Moon, astronomy_engine_1.Body.Mars, astronomy_engine_1.Body.Mercury, astronomy_engine_1.Body.Jupiter, astronomy_engine_1.Body.Venus, astronomy_engine_1.Body.Saturn];
    var OCCUPANT_VIRUPAS = [-60, 0, -60, 60, 60, 0, -60];
    var SHIRSHODAYA = [2, 4, 5, 6, 7, 8, 10];
    var PRISHTODAYA = [0, 1, 3, 9];
    var UBHAYODAYA = [11];
    var SANDHYA_MS = 72 * 6e4;
    function arc(a, b) {
      const angle = (0, planet_states_1.normalizeLongitude)(a - b);
      return Math.min(angle, 360 - angle);
    }
    function digReference(lon) {
      const sign = Math.floor(lon / 30);
      const firstHalf = lon % 30 < 15;
      if ([2, 5, 6, 10].includes(sign) || sign === 8 && firstHalf)
        return 6;
      if ([0, 1, 4].includes(sign) || sign === 8 && !firstHalf || sign === 9 && firstHalf)
        return 3;
      if (sign === 3 || sign === 7)
        return 0;
      return 9;
    }
    function getBirthPeriod(date, observer, mode) {
      const ts = date.getTime();
      const offset = (0, upagraha_1.localMeanTimeOffsetMinutes)(observer.longitude);
      const events = [ts - 864e5, ts, ts + 864e5].flatMap((t) => [
        { time: (0, upagraha_1.sunriseOnLocalDay)(t, observer, offset, mode), rise: true },
        { time: (0, upagraha_1.sunsetOnLocalDay)(t, observer, offset, mode), rise: false }
      ]).filter((e) => e.time !== null).sort((a, b) => a.time - b.time);
      const next = events.findIndex((e) => e.time > ts);
      if (next <= 0)
        return null;
      const before = events[next - 1], after = events[next];
      if (before.rise === after.rise)
        return null;
      if (before.rise)
        return "day";
      return ts - before.time < SANDHYA_MS || after.time - ts <= SANDHYA_MS ? "twilight" : "night";
    }
    function getBhavaBala(chart) {
      const { date, lat, lon, ayanamsaSystem = "Lahiri" } = chart.birthDetails;
      const lons = (0, planet_states_1.planetLongitudes)(chart);
      const sripathi = chart.sripathi ?? (0, sripathi_1.calculateSripathi)(chart.ascendant.longitude, (0, sripathi_1.getMidheaven)(date, lon, (0, ayanamsa_1.getAyanamsaBySystem)(date, ayanamsaSystem)), lons);
      const madhyas = sripathi.cusps;
      const shadbala = chart.shadbala?.model === "detailed" ? chart.shadbala : (0, detailed_shadbala_1.getDetailedShadbala)(chart);
      const benefic = (0, planet_states_1.getNaturalBenefics)(lons);
      const { sunriseMode, height = 0 } = chart.birthDetails;
      const birthPeriod = getBirthPeriod(date, new astronomy_engine_1.Observer(lat, lon, height), sunriseMode);
      const favoured = birthPeriod === "day" ? SHIRSHODAYA : birthPeriod === "twilight" ? UBHAYODAYA : birthPeriod === "night" ? PRISHTODAYA : [];
      const lordIndex = madhyas.map((m) => (0, planet_states_1.getSignLord)(Math.floor(m / 30)));
      const adhipatiVirupas = lordIndex.map((p) => 60 * shadbala.totalShadbalaRupas[p]);
      const digVirupas = madhyas.map((m) => arc(m, madhyas[digReference(m)]) / 3);
      const drishtiVirupas = madhyas.map((m) => PLANETS.reduce((sum, body, p) => {
        const value = (0, detailed_shadbala_1.drishti)(body, (0, planet_states_1.normalizeLongitude)(m - lons[p]));
        if (body === astronomy_engine_1.Body.Jupiter || body === astronomy_engine_1.Body.Mercury)
          return sum + value;
        return sum + (benefic[p] ? value : -value) / 4;
      }, 0));
      const occupantVirupas = madhyas.map((_, h) => PLANETS.reduce((sum, _body, p) => sripathi.houseOfPlanet[p] === h + 1 ? sum + OCCUPANT_VIRUPAS[p] : sum, 0));
      const risingVirupas = madhyas.map((m) => favoured.includes(Math.floor(m / 30)) ? 15 : 0);
      const totalVirupas = madhyas.map((_, h) => adhipatiVirupas[h] + digVirupas[h] + drishtiVirupas[h] + occupantVirupas[h] + risingVirupas[h]);
      return {
        lords: lordIndex.map((p) => PLANETS[p]),
        adhipatiVirupas,
        digVirupas,
        drishtiVirupas,
        occupantVirupas,
        risingVirupas,
        totalVirupas,
        totalRupas: totalVirupas.map((v) => v / 60),
        birthPeriod
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/avasthas.js
var require_avasthas = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/avasthas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAvasthas = getAvasthas;
    var planet_states_1 = require_planet_states();
    var BALADI = ["bala", "kumara", "yuva", "vriddha", "mrita"];
    var DEEPTADI_RELATION = {
      [planet_states_1.ClassicalDignity.GreatFriend]: "pramudita",
      [planet_states_1.ClassicalDignity.Friend]: "shanta",
      [planet_states_1.ClassicalDignity.Neutral]: "dina",
      [planet_states_1.ClassicalDignity.Enemy]: "duhkhita",
      [planet_states_1.ClassicalDignity.GreatEnemy]: "khala"
    };
    function getAvasthas(chart) {
      const lons = (0, planet_states_1.planetLongitudes)(chart);
      const rashis = lons.map((lon) => Math.floor(lon / 30));
      const benefic = (0, planet_states_1.getNaturalBenefics)(lons);
      const malefic = (p) => p > 6 || !benefic[p];
      return planet_states_1.CLASSICAL_PLANETS.slice(0, 7).map((planet, p) => {
        if (typeof chart.planets[planet].isRetrograde !== "boolean")
          throw new TypeError(`Missing motion for ${planet}`);
        const lon = lons[p];
        const band = Math.min(4, Math.floor(lon % 30 / 6));
        const dignity = (0, planet_states_1.getClassicalDignity)(p, lon);
        const own = dignity === planet_states_1.ClassicalDignity.Moolatrikona || dignity === planet_states_1.ClassicalDignity.OwnSign;
        const natural = planet_states_1.NATURAL_RELATIONS[p][(0, planet_states_1.getSignLord)(rashis[p])];
        return {
          planet,
          baladi: BALADI[rashis[p] % 2 === 0 ? band : 4 - band],
          jagradadi: own || dignity === planet_states_1.ClassicalDignity.Exalted ? "jagrat" : dignity === planet_states_1.ClassicalDignity.Debilitated || natural < 0 ? "sushupti" : "swapna",
          deeptadi: dignity === planet_states_1.ClassicalDignity.Exalted ? "dipta" : own ? "swastha" : DEEPTADI_RELATION[(0, planet_states_1.getSignLordRelation)(p, lon, rashis)],
          vikala: planet_states_1.CLASSICAL_PLANETS.some((_, q) => q !== p && rashis[q] === rashis[p] && malefic(q)),
          kopa: (0, planet_states_1.isCombust)(p, lon, lons[0], chart.planets[planet].isRetrograde)
        };
      });
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/padas.js
var require_padas = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/padas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.argalaMethods = void 0;
    exports.getArudhaPadas = getArudhaPadas;
    exports.getGrahaPadas = getGrahaPadas;
    exports.getKarakamsha = getKarakamsha;
    exports.getArgala = getArgala;
    var dasha_jaimini_1 = require_dasha_jaimini();
    var planet_states_1 = require_planet_states();
    var special_lagnas_1 = require_special_lagnas();
    var vargas_1 = require_vargas();
    function getArudhaPadas(chart) {
      const lons = (0, planet_states_1.planetLongitudes)(chart);
      const dasha = {
        ascendantRashi: chart.ascendant.rashi,
        planetLongitudes: Object.fromEntries(planet_states_1.CLASSICAL_PLANETS.map((name, i) => [name, lons[i]]))
      };
      return Array.from({ length: 12 }, (_, i) => {
        const rashi = (chart.ascendant.rashi + i) % 12;
        return (0, special_lagnas_1.calculateArudhaLagna)(rashi, Math.floor(lons[(0, dasha_jaimini_1.getStrongerSignLord)(dasha, rashi)] / 30));
      });
    }
    var OWN_SIGNS = [[4], [3], [0, 7], [2, 5], [8, 11], [1, 6], [9, 10], [10], [7]];
    function getGrahaPadas(chart) {
      const lons = (0, planet_states_1.planetLongitudes)(chart);
      const dasha = {
        ascendantRashi: 0,
        planetLongitudes: Object.fromEntries(planet_states_1.CLASSICAL_PLANETS.map((name, i) => [name, lons[i]]))
      };
      return lons.map((lon, p) => {
        const [a, b] = OWN_SIGNS[p];
        return (0, special_lagnas_1.calculateArudhaLagna)(Math.floor(lon / 30), b === void 0 ? a : (0, dasha_jaimini_1.getStrongerRashi)(dasha, a, b));
      });
    }
    function getKarakamsha(chart) {
      const lons = (0, planet_states_1.planetLongitudes)(chart);
      const scheme = chart.birthDetails?.charaKarakas;
      if (scheme !== void 0 && scheme !== 7 && scheme !== 8)
        throw new RangeError("Expected charaKarakas 7 or 8");
      const p = (0, special_lagnas_1.calculateJaiminiKarakas)(lons, scheme).indexOf(special_lagnas_1.JaiminiKaraka.AK);
      return { atmakaraka: planet_states_1.CLASSICAL_PLANETS[p], rashi: (0, vargas_1.getNavamsaSign)(lons[p]) };
    }
    var PAIRS = [[2, 12], [4, 10], [11, 3], [5, 9]];
    exports.argalaMethods = ["reverse-nodes", "santhanam", "pvr"];
    function getArgala(chart, reference, method = "reverse-nodes") {
      if (!exports.argalaMethods.includes(method))
        throw new RangeError("Unknown Argala method");
      const lons = (0, planet_states_1.planetLongitudes)(chart);
      const rashi = typeof reference === "number" ? reference : Math.floor(lons[planet_states_1.CLASSICAL_PLANETS.indexOf(reference)] / 30);
      if (!Number.isInteger(rashi) || rashi < 0 || rashi > 11)
        throw new RangeError("Expected a sign (0\u201311) or classical planet");
      const reverse = method === "pvr" ? Math.floor(lons[8] / 30) === rashi : reference === "Rahu" || reference === "Ketu";
      const benefic = (0, planet_states_1.getNaturalBenefics)(lons);
      const house = (p) => {
        const backward = method === "reverse-nodes" ? p > 6 : reverse;
        const offset = Math.floor(lons[p] / 30) - rashi;
        return (12 + (backward ? -offset : offset)) % 12 + 1;
      };
      const inHouse = (h) => planet_states_1.CLASSICAL_PLANETS.filter((_, p) => house(p) === h);
      const malefics = planet_states_1.CLASSICAL_PLANETS.filter((_, p) => house(p) === 3 && (p > 6 || !benefic[p]));
      const vipareeta = malefics.length >= 3;
      const result = [];
      for (const [h, o] of PAIRS) {
        const planets = inHouse(h);
        if (!planets.length)
          continue;
        const obstructedBy = method === "pvr" && vipareeta && o === 3 ? inHouse(o).filter((p) => !malefics.includes(p)) : inHouse(o);
        const state = !obstructedBy.length ? "unobstructed" : planets.length > obstructedBy.length ? "prevails" : "contested";
        result.push({ house: h, planets, obstructionHouse: o, obstructedBy, state });
      }
      if (vipareeta)
        result.push({ house: 3, planets: malefics, obstructedBy: [], state: "unobstructed" });
      return result;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/vimshopaka.js
var require_vimshopaka = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/vimshopaka.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getVimshopakaBala = getVimshopakaBala;
    var planet_states_1 = require_planet_states();
    var vargas_1 = require_vargas();
    var SCHEMES = {
      shadvarga: { d1: 6, d2: 2, d3: 4, d9: 5, d12: 2, d30: 1 },
      saptavarga: { d1: 5, d2: 2, d3: 3, d9: 2.5, d12: 4.5, d30: 2, d7: 1 },
      dashavarga: { d1: 3, d2: 1.5, d3: 1.5, d7: 1.5, d9: 1.5, d10: 1.5, d12: 1.5, d16: 1.5, d30: 1.5, d60: 5 },
      shodashavarga: {
        d1: 3.5,
        d2: 1,
        d3: 1,
        d4: 0.5,
        d7: 0.5,
        d9: 3,
        d10: 0.5,
        d12: 0.5,
        d16: 2,
        d20: 0.5,
        d24: 0.5,
        d27: 0.5,
        d30: 1,
        d40: 0.5,
        d45: 0.5,
        d60: 4
      }
    };
    var VISHWA = {
      [planet_states_1.ClassicalDignity.GreatFriend]: 18,
      [planet_states_1.ClassicalDignity.Friend]: 15,
      [planet_states_1.ClassicalDignity.Neutral]: 10,
      [planet_states_1.ClassicalDignity.Enemy]: 7,
      [planet_states_1.ClassicalDignity.GreatEnemy]: 5
    };
    function getVimshopakaBala(chart) {
      const lons = (0, planet_states_1.planetLongitudes)(chart, planet_states_1.CLASSICAL_PLANETS.slice(0, 7));
      const rashis = lons.map((lon) => Math.floor(lon / 30));
      const vishwa = (p, key) => {
        const lord = (0, planet_states_1.getSignLord)((0, vargas_1.getVargaSign)(key, lons[p]));
        return lord === p ? 20 : VISHWA[(0, planet_states_1.getCompoundRelation)(p, rashis[p], lord, rashis[lord])];
      };
      const score = (weights) => lons.map((_, p) => Object.entries(weights).reduce((sum, [key, full]) => sum + full * vishwa(p, key), 0) / 20);
      return {
        shadvarga: score(SCHEMES.shadvarga),
        saptavarga: score(SCHEMES.saptavarga),
        dashavarga: score(SCHEMES.dashavarga),
        shodashavarga: score(SCHEMES.shodashavarga)
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/birth-flags.js
var require_birth_flags = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/birth-flags.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBirthFlags = getBirthFlags;
    exports.getBirthFlagEffect = getBirthFlagEffect;
    var astronomy_engine_1 = require_astronomy();
    var ayanamsa_1 = require_ayanamsa2();
    var calculations_1 = require_calculations();
    var rise_set_1 = require_rise_set();
    var sankranti_1 = require_sankranti2();
    var eclipse_1 = require_eclipse();
    var ayanamsa_option_1 = require_ayanamsa_option();
    var GHATIKA_MS = 24 * 6e4;
    var DAY_MS2 = 864e5;
    var SANKRANTI_NAMES = ["Ghora", "Dhvankshi", "Mahodari", "Manda", "Mandakini", "Mishra", "Rakshasi"];
    var YOGAS = { 14: "Vajra", 16: "Vyatipata", 18: "Parigha" };
    var DAGDHA_TITHI = [12, 11, 5, 3, 6, 8, 9];
    var YAMAGHANTA_NAKSHATRA = [9, 15, 5, 18, 2, 3, 12];
    function getBirthFlags(date, observer, config = {}, family = {}) {
      if (!Number.isFinite(date.getTime()))
        throw new RangeError("Invalid birth date");
      const system = (0, ayanamsa_option_1.resolveAyanamsaSystem)(config.ayanamsa);
      const ayanamsa = (0, ayanamsa_1.getAyanamsaBySystem)(date, system);
      const t = date.getTime();
      const sun = (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Sun, date, ayanamsa).longitude;
      const moon = (0, calculations_1.getPlanetaryPosition)(astronomy_engine_1.Body.Moon, date, ayanamsa).longitude;
      const tithi = (0, calculations_1.getTithi)(sun, moon);
      const nakshatra = (0, calculations_1.getNakshatra)(moon);
      const tithiStart = (0, calculations_1.findTithiStart)(date)?.getTime(), tithiEnd = (0, calculations_1.findTithiEnd)(date)?.getTime();
      const hasSpan = tithiStart !== void 0 && tithiEnd !== void 0 && tithiStart <= t && t <= tithiEnd && tithiStart < tithiEnd;
      const flags = [];
      if (tithi === 29)
        flags.push({ kind: "amavasya" });
      if (tithi === 28 && hasSpan)
        flags.push({
          kind: "krishna-chaturdashi",
          part: Math.min(6, Math.floor(6 * (t - tithiStart) / (tithiEnd - tithiStart)) + 1)
        });
      if ((0, calculations_1.getKarana)(sun, moon) === "Vishti")
        flags.push({ kind: "bhadra" });
      const yoga = (0, calculations_1.getYoga)(sun, moon);
      if (yoga in YOGAS)
        flags.push({ kind: "yoga", yoga: YOGAS[yoga] });
      const mode = config.sunriseMode;
      const rise = (0, rise_set_1.searchSunHorizon)(observer, 1, new Date(t - DAY_MS2 - 36e5), 2, mode);
      let sunrise = rise?.date.getTime();
      let next = rise && (0, rise_set_1.searchSunHorizon)(observer, 1, new Date(sunrise + 6e4), 2, mode)?.date.getTime();
      while (sunrise !== void 0 && next !== void 0 && next !== null && next <= t) {
        sunrise = next;
        next = (0, rise_set_1.searchSunHorizon)(observer, 1, new Date(next + 6e4), 2, mode)?.date.getTime();
      }
      let vaar = -1;
      if (sunrise !== void 0 && sunrise <= t && next != null) {
        vaar = new Date(sunrise + observer.longitude / 15 * 36e5).getUTCDay();
        if (hasSpan && tithiStart > sunrise && tithiEnd < next)
          flags.push({ kind: "tithi-kshaya" });
        const [ingress] = (0, sankranti_1.findSankrantisInRange)(new Date(sunrise), new Date(next), system);
        if (ingress) {
          const weekday = vaar;
          flags.push({ kind: "sankranti", rashi: ingress.rashi, atMs: ingress.exactTime.getTime(), name: SANKRANTI_NAMES[weekday] });
        }
      }
      for (const day of [-1, 0, 1]) {
        const g = (0, eclipse_1.getGrahana)(tithi, new Date(t + day * DAY_MS2), observer, 0);
        if (g?.punyaKala && +g.punyaKala.start <= t && t < +g.punyaKala.end) {
          flags.push({ kind: "eclipse", eclipse: g.type === "Surya Grahan" ? "solar" : "lunar" });
          break;
        }
      }
      const position = (body, offset) => (0, calculations_1.getPlanetaryPosition)(body, new Date(t + offset), ayanamsa).longitude;
      const tithiAt = (offset) => (0, calculations_1.getTithi)(position(astronomy_engine_1.Body.Sun, offset), position(astronomy_engine_1.Body.Moon, offset));
      const nakAt = (offset) => (0, calculations_1.getNakshatra)(position(astronomy_engine_1.Body.Moon, offset));
      const two = 2 * GHATIKA_MS;
      if (tithi % 5 === 4 && tithiAt(two) !== tithi)
        flags.push({ kind: "gandanta", gandanta: "tithi", side: "end" });
      if (tithi % 5 === 0 && tithiAt(-two) !== tithi)
        flags.push({ kind: "gandanta", gandanta: "tithi", side: "start" });
      if (nakshatra % 9 === 8 && nakAt(two) !== nakshatra)
        flags.push({ kind: "gandanta", gandanta: "nakshatra", side: "end" });
      if (nakshatra % 9 === 0 && nakAt(-two) !== nakshatra)
        flags.push({ kind: "gandanta", gandanta: "nakshatra", side: "start" });
      const lagna = Math.floor((0, calculations_1.getUdayaLagna)(date, observer, ayanamsa) / 30);
      const half = GHATIKA_MS / 2;
      if (lagna % 4 === 3 && Math.floor((0, calculations_1.getUdayaLagna)(new Date(t + half), observer, ayanamsa) / 30) !== lagna) {
        flags.push({ kind: "gandanta", gandanta: "lagna", side: "end" });
      }
      if (lagna % 4 === 0 && Math.floor((0, calculations_1.getUdayaLagna)(new Date(t - half), observer, ayanamsa) / 30) !== lagna) {
        flags.push({ kind: "gandanta", gandanta: "lagna", side: "start" });
      }
      if (nakshatra === 17 && nakAt(6 * GHATIKA_MS) !== nakshatra || nakshatra === 18 && nakAt(-8 * GHATIKA_MS) !== nakshatra) {
        flags.push({ kind: "abhukta-mula" });
      }
      if (vaar >= 0 && nakshatra === YAMAGHANTA_NAKSHATRA[vaar])
        flags.push({ kind: "yamaghanta" });
      if (vaar >= 0 && tithi % 15 + 1 === DAGDHA_TITHI[vaar])
        flags.push({ kind: "dagdha-yoga" });
      if (nakshatra === family.fatherNakshatra)
        flags.push({ kind: "family-nakshatra", relation: "father" });
      if (nakshatra === family.motherNakshatra)
        flags.push({ kind: "family-nakshatra", relation: "mother" });
      if (family.brotherNakshatras?.includes(nakshatra))
        flags.push({ kind: "family-nakshatra", relation: "brother" });
      const pada = (0, calculations_1.getNakshatraPada)(moon);
      if (family.sex === "female" && nakshatra === 17)
        flags.push({ kind: "in-law", relation: "husbands-elder-brother" });
      if (family.sex === "female" && nakshatra === 15 && pada === 4)
        flags.push({ kind: "in-law", relation: "husbands-younger-brother" });
      if (nakshatra === 8 && pada >= 2)
        flags.push({ kind: "in-law", relation: "mother-in-law" });
      if (nakshatra === 18 && pada <= 3)
        flags.push({ kind: "in-law", relation: "father-in-law" });
      const last3 = family.elderSiblings?.slice(-3) ?? [];
      const opposite = family.sex === "male" ? "female" : family.sex === "female" ? "male" : void 0;
      if (opposite && last3.length === 3 && last3[0] === opposite && last3[1] === opposite && last3[2] === opposite) {
        flags.push({ kind: "after-three" });
      }
      return flags;
    }
    var CHATURDASHI_PARTS = [
      "auspicious",
      "harm to the father",
      "harm to the mother",
      "harm to the maternal uncle",
      "harm to the whole family line",
      "loss of wealth or harm to the native"
    ];
    var IN_LAW = {
      "husbands-elder-brother": ["harm to the husband's elder brother; no effect if the husband has none", "give a cow at the marriage", "94.10, 94.13"],
      "husbands-younger-brother": ["harm to the husband's younger brother", "give a cow at the marriage", "94.10"],
      "mother-in-law": ["harm to the mother-in-law", "remedies within one's means at the marriage", "94.11\u201313"],
      "father-in-law": ["harm to the father-in-law", "remedies within one's means at the marriage", "94.11\u201313"]
    };
    var YOGA_REMEDY = "Vishnu puja, a ghee lamp and abhisheka at a Shiva temple, 108 rounds of a pipal tree and a havan of 108 oblations, on the day the same yoga returns";
    function getBirthFlagEffect(flag) {
      if (!flag?.kind)
        throw new TypeError("Expected a birth flag kind");
      if (flag.kind === "krishna-chaturdashi" && (!Number.isInteger(flag.part) || flag.part < 1 || flag.part > 6)) {
        throw new RangeError("Expected Chaturdashi part 1 to 6");
      }
      switch (flag.kind) {
        case "amavasya":
          return { effect: "poverty", remedy: "worship of Surya and Chandra on a kalash in the south-west, havan of 108 or 28 oblations, and gifts of gold, silver and a black cow", source: "86.1\u20139" };
        case "krishna-chaturdashi":
          return { effect: CHATURDASHI_PARTS[flag.part - 1], remedy: flag.part === 1 ? "no separate remedy stated for the auspicious first part" : "worship of a gold Shiva idol, a kalash in the north-east, navagraha havan of 108 or 28 oblations each", source: "87.1\u201313" };
        case "bhadra":
        case "tithi-kshaya":
        case "yoga":
        case "yamaghanta":
        case "dagdha-yoga":
          return { effect: "an inauspicious birth (BPHS 85 names no specific result)", remedy: YOGA_REMEDY, source: "85.1\u20134, 88.1\u20135" };
        case "sankranti":
          return { effect: "poverty and unhappiness", remedy: `navagraha yagya with worship of the ${flag.name} Sankranti, Surya and Chandra and Mrityunjaya japa`, source: "90.1\u201318" };
        case "eclipse":
          return { effect: "illness, distress, poverty and danger to life", remedy: `worship of the eclipse nakshatra's deity, ${flag.eclipse === "solar" ? "Surya" : "Chandra"} and Rahu, with havan`, source: "91.1\u201314" };
        case "gandanta":
          return { effect: "danger to life", remedy: `${{ tithi: "gift of a bullock", nakshatra: "gift of a cow with calf", lagna: "gift of gold" }[flag.gandanta]}, abhisheka with the ${flag.side === "end" ? "father" : "mother"}, puja and havan`, source: "92.1\u201311" };
        case "abhukta-mula":
          return { effect: "described as the most inauspicious gandanta in BPHS 93.1\u20132", remedy: "Mula shanti: worship of the Rakshasa idol with Indra and Jala, 1008 or 108 oblations, Mrityunjaya japa, and a cow with calf; 94.1\u20139 describes Jyeshtha shanti and the gift of three cows for Jyeshtha\u2013Mula gandanta", source: "93.1\u201320, 94.1\u20139" };
        case "family-nakshatra":
          return { effect: `death or death-like suffering of the ${flag.relation}`, remedy: "worship of the birth nakshatra on a kalash in the north-east and a havan of 108 oblations", source: "89.1\u20137" };
        case "in-law": {
          const [effect, remedy, v] = IN_LAW[flag.relation];
          return { effect, remedy, source: v };
        }
        case "after-three":
          return { effect: "ill omen for both the maternal and paternal families", remedy: "worship of Brahma, Vishnu, Mahesha and Indra on four kalashas, Rudra and Shanti suktas and a havan", source: "95.1\u20139" };
        default:
          throw new RangeError("Unknown birth flag kind");
      }
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/facts.js
var require_facts = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/facts.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getKundliFacts = getKundliFacts;
    var ayanamsa_1 = require_ayanamsa2();
    var astro_utils_1 = require_astro_utils();
    var planet_states_1 = require_planet_states();
    var special_lagnas_1 = require_special_lagnas();
    var padas_1 = require_padas();
    var ashtakavarga_1 = require_ashtakavarga();
    var vargas_1 = require_vargas();
    var divisions = ["d2", "d3", "d4", "d7", "d9", "d10", "d12", "d16", "d20", "d24", "d27", "d30"];
    function checkPosition(name, p) {
      if (!p || !Number.isFinite(p.longitude) || p.longitude < 0 || p.longitude >= 360 || Math.floor(p.longitude / 30) !== p.rashi)
        throw new RangeError(`Invalid D1 position for ${name}`);
      return { longitude: p.longitude, rashi: p.rashi };
    }
    var nativeKeys = {
      Sun: "Su",
      Moon: "Mo",
      Mars: "Ma",
      Mercury: "Me",
      Jupiter: "Ju",
      Venus: "Ve",
      Saturn: "Sa",
      Rahu: "Ra",
      Ketu: "Ke"
    };
    function byPlanet(positions, value) {
      return Object.fromEntries(planet_states_1.CLASSICAL_PLANETS.map((name) => [name, value(positions[name] ?? positions[nativeKeys[name]], name)]));
    }
    function aspects(planet, house) {
      return (0, planet_states_1.getAspectedHouses)(planet, house).flatMap((hit, i) => hit ? [i + 1] : []);
    }
    function divisionFacts(chart, key, ascendant, planets) {
      const lagna = (0, vargas_1.getVargaSign)(key, ascendant.longitude);
      if (chart.ascendant?.rashi !== lagna)
        throw new RangeError(`Inconsistent ${key} sign for Lagna`);
      return {
        ascendant: { rashi: lagna },
        planets: byPlanet(chart.planets, (position, name) => {
          const rashi = (0, vargas_1.getVargaSign)(key, planets[name].longitude);
          if (position?.rashi !== rashi)
            throw new RangeError(`Inconsistent ${key} sign for ${name}`);
          const house = (0, planet_states_1.wholeSignHouse)(lagna * 30, rashi);
          return { rashi, house, aspects: aspects(planet_states_1.CLASSICAL_PLANETS.indexOf(name), house) };
        }),
        lords: houseLords(lagna)
      };
    }
    function dignity(i, planet, longitude, rashi) {
      if (i > 6)
        return (0, astro_utils_1.getPlanetaryDignity)(planet, rashi);
      const d = (0, planet_states_1.getClassicalDignity)(i, longitude);
      return d === planet_states_1.ClassicalDignity.Exalted ? "exalted" : d === planet_states_1.ClassicalDignity.Debilitated ? "debilitated" : d === planet_states_1.ClassicalDignity.Moolatrikona || d === planet_states_1.ClassicalDignity.OwnSign ? "own" : "neutral";
    }
    function houseLords(lagna) {
      return Array.from({ length: 12 }, (_, i) => planet_states_1.CLASSICAL_PLANETS[(0, planet_states_1.getSignLord)(lagna + i)]);
    }
    function getKundliFacts(input) {
      if ("schemaVersion" in input && input.schemaVersion !== 1)
        throw new RangeError("Unsupported chart schema");
      const { ayanamsaSystem, node, charaKarakas } = input.birthDetails;
      const birthMs = "schemaVersion" in input ? input.birthMs : input.birthDetails.date.getTime();
      if (!Number.isInteger(birthMs) || !Number.isFinite(+new Date(birthMs)))
        throw new RangeError("Invalid birth date");
      if (ayanamsaSystem !== void 0 && !ayanamsa_1.AYANAMSA_SYSTEMS.includes(ayanamsaSystem))
        throw new RangeError("Invalid ayanamsa");
      if (node !== void 0 && node !== "mean" && node !== "true")
        throw new RangeError("Invalid node");
      if (charaKarakas !== void 0 && charaKarakas !== 7 && charaKarakas !== 8)
        throw new RangeError("Invalid chara karaka scheme");
      if (input.shadbala) {
        const { model, totalShadbalaRupas: values } = input.shadbala;
        if (model !== void 0 && model !== "simplified" && model !== "detailed")
          throw new RangeError("Unknown Shadbala model");
        if (values?.length !== 7 || !Array.from(values).every((v) => Number.isFinite(v) && v >= 0)) {
          throw new RangeError("Expected seven nonnegative Shadbala totals");
        }
      }
      if (input.ashtakavarga)
        (0, ashtakavarga_1.validateAshtakavarga)(input.ashtakavarga);
      const ascendant = checkPosition("Lagna", input.ascendant);
      const planets = byPlanet(input.planets, (p, name) => {
        const position = checkPosition(name, p);
        if (typeof p.isRetrograde !== "boolean")
          throw new RangeError(`Missing motion for ${name}`);
        return { ...position, isRetrograde: p.isRetrograde };
      });
      const vargas = {};
      for (const key of divisions) {
        const chart = input.vargas?.[key];
        if (chart)
          vargas[key] = divisionFacts(chart, key, ascendant, planets);
      }
      const lords = houseLords(ascendant.rashi);
      const karakas = (0, special_lagnas_1.calculateJaiminiKarakas)(planet_states_1.CLASSICAL_PLANETS.map((p) => planets[p].longitude), charaKarakas);
      const grahas = planet_states_1.CLASSICAL_PLANETS.map((planet, i) => {
        const { longitude, rashi, isRetrograde } = planets[planet];
        const house = (0, planet_states_1.wholeSignHouse)(ascendant.longitude, rashi);
        return {
          planet,
          house,
          rules: lords.flatMap((p, h) => p === planet ? [h + 1] : []),
          aspects: aspects(i, house),
          rashi,
          dispositor: planet_states_1.CLASSICAL_PLANETS[(0, planet_states_1.getSignLord)(rashi)],
          dignity: dignity(i, planet, longitude, rashi),
          combust: (0, planet_states_1.isCombust)(i, longitude, planets.Sun.longitude, isRetrograde),
          retrograde: isRetrograde,
          karaka: special_lagnas_1.JaiminiKaraka[karakas[i]],
          vargottama: vargas.d9 && vargas.d9.planets[planet].rashi === rashi,
          conjunct: planet_states_1.CLASSICAL_PLANETS.filter((p) => p !== planet && planets[p].rashi === rashi),
          sripathiHouse: input.sripathi?.houseOfPlanet[i],
          shadbalaRupas: input.shadbala?.totalShadbalaRupas[i]
        };
      });
      const houses = lords.map((lord, i) => {
        const number = i + 1;
        const rashi = (ascendant.rashi + i) % 12;
        return {
          number,
          rashi,
          lord,
          lordHouse: grahas[(0, planet_states_1.getSignLord)(rashi)].house,
          occupants: grahas.filter((g) => g.house === number).map((g) => g.planet),
          aspectedBy: grahas.filter((g) => g.aspects.includes(number)).map((g) => g.planet),
          bindus: input.ashtakavarga?.sav[rashi]
        };
      });
      return {
        schemaVersion: 1,
        birthMs,
        birthDetails: { ayanamsaSystem, node, ...charaKarakas === 8 && { charaKarakas: 8 } },
        ascendant,
        planets,
        induLagnaRashi: (0, special_lagnas_1.calculateInduLagna)(ascendant.rashi, planets.Moon.rashi),
        upapadaRashi: (0, padas_1.getArudhaPadas)({ planets, ascendant })[11],
        vargas,
        grahas,
        houses,
        ashtakavarga: input.ashtakavarga,
        sripathi: input.sripathi && { houseOfPlanet: input.sripathi.houseOfPlanet },
        shadbala: input.shadbala && {
          totalShadbalaRupas: input.shadbala.totalShadbalaRupas,
          ...input.shadbala.model && { model: input.shadbala.model }
        }
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/gochara.js
var require_gochara = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/gochara.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getKundliTransitPeriods = getKundliTransitPeriods;
    exports.getSadeSati = getSadeSati;
    var astronomy_engine_1 = require_astronomy();
    var astro_utils_1 = require_astro_utils();
    var ayanamsa_1 = require_ayanamsa();
    var planet_states_1 = require_planet_states();
    var planets = [astronomy_engine_1.Body.Jupiter, astronomy_engine_1.Body.Saturn];
    function longitudeAt(chart, planet, ms) {
      const date = new Date(ms);
      const tropical = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(planet, date, true)).elon;
      return (tropical - (0, ayanamsa_1.getAyanamsaBySystem)(date, chart.birthDetails.ayanamsaSystem) + 360) % 360;
    }
    function transitsAt(chart, ms) {
      return planets.map((planet) => {
        const longitude = longitudeAt(chart, planet, ms);
        const rashi = Math.floor(longitude / 30);
        const house = (0, planet_states_1.wholeSignHouse)(chart.ascendant.longitude, rashi);
        const index = planet_states_1.CLASSICAL_PLANETS.indexOf(planet);
        const aspects = (0, planet_states_1.getAspectedHouses)(index, house).flatMap((hit, i) => hit ? [i + 1] : []);
        const fromMoon = (0, planet_states_1.wholeSignHouse)(chart.planets.Moon.longitude, rashi);
        return {
          planet,
          longitude,
          rashi,
          house,
          aspects,
          /** House from the natal Moon's sign, which Phaladeepika 26.1–2 counts transits from, and its aspects. */
          fromMoon,
          aspectsFromMoon: (0, planet_states_1.getAspectedHouses)(index, fromMoon).flatMap((hit, i) => hit ? [i + 1] : []),
          bindus: chart.ashtakavarga?.bav[index][rashi]
        };
      });
    }
    function getKundliTransitPeriods(chart, { from, to }) {
      if (chart.schemaVersion !== 1)
        throw new RangeError("Unsupported chart schema");
      const start = from.getTime();
      const end = to.getTime();
      if (!Number.isInteger(chart.birthMs) || !(start >= chart.birthMs && end > start))
        throw new RangeError("Expected birth <= from < to");
      for (const position of [chart.ascendant, chart.planets?.Moon]) {
        if (!position || !Number.isFinite(position.longitude) || position.longitude < 0 || position.longitude >= 360 || Math.floor(position.longitude / 30) !== position.rashi)
          throw new RangeError("Transits require valid Lagna and Moon positions");
      }
      const system = chart.birthDetails?.ayanamsaSystem;
      if (!system || !ayanamsa_1.AYANAMSA_SYSTEMS.includes(system))
        throw new RangeError("Transits require a known ayanamsa");
      const opening = transitsAt(chart, start);
      const starts = transitStarts(chart, start, end, opening);
      return starts.map((ms, i) => ({
        startTime: new Date(ms),
        endTime: new Date(starts[i + 1] ?? end),
        transits: i === 0 ? opening : transitsAt(chart, ms)
      }));
    }
    var SADE_SATI_EFFECTS = {
      12: "business bringing no gains, loss of wealth through enemies, and sickness to wife and son",
      1: "diseases and funeral rites",
      2: "loss of wealth and children"
    };
    function getSadeSati(chart, range) {
      const out = [];
      for (const period of getKundliTransitPeriods(chart, range)) {
        const house = period.transits.find((t) => t.planet === "Saturn").fromMoon;
        if (house !== 12 && house !== 1 && house !== 2)
          continue;
        const last = out[out.length - 1];
        if (last && last.house === house && +last.endTime === +period.startTime) {
          last.endTime = period.endTime;
          continue;
        }
        out.push({
          startTime: period.startTime,
          endTime: period.endTime,
          house,
          phase: house === 12 ? "rising" : house === 1 ? "peak" : "setting",
          effect: SADE_SATI_EFFECTS[house],
          source: "Phaladeepika 26.22\u201323"
        });
      }
      return out;
    }
    function transitStarts(chart, start, end, opening) {
      const starts = /* @__PURE__ */ new Set([start]);
      for (const { planet, longitude } of opening) {
        let scan = function(left2, a2, right, b) {
          if (Math.floor(a2 / 30) === Math.floor(b / 30)) {
            const margin = Math.min(a2 % 30, b % 30, 30 - a2 % 30, 30 - b % 30);
            if (right - left2 <= astro_utils_1.MS_PER_MINUTE || margin > 0.01 * ((right - left2) / astro_utils_1.MS_PER_DAY) ** 2)
              return;
          }
          if (right - left2 === 1) {
            starts.add(right);
            return;
          }
          const mid = left2 + Math.floor((right - left2) / 2);
          const value = longitudeAt(chart, planet, mid);
          scan(left2, a2, mid, value);
          scan(mid, value, right, b);
        };
        let left = start;
        let a = longitude;
        while (left < end - 1) {
          const right = Math.min(left + 5 * astro_utils_1.MS_PER_DAY, end - 1);
          const b = longitudeAt(chart, planet, right);
          scan(left, a, right, b);
          left = right;
          a = b;
        }
      }
      return [...starts].sort((a, b) => a - b);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/shashtiamsha.js
var require_shashtiamsha = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/shashtiamsha.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SHASHTIAMSHA_NAMES = void 0;
    exports.getShashtiamsha = getShashtiamsha;
    exports.getShashtiamshas = getShashtiamshas;
    var planet_states_1 = require_planet_states();
    exports.SHASHTIAMSHA_NAMES = [
      "Ghora",
      "Rakshasa",
      "Deva",
      "Kubera",
      "Yaksha",
      "Kinnara",
      "Bhrashta",
      "Kulaghna",
      "Garala",
      "Vahni",
      "Maya",
      "Purishaka",
      "Apampati",
      "Marutvan",
      "Kala",
      "Sarpa",
      "Amrita",
      "Indu",
      "Mridu",
      "Komala",
      "Heramba",
      "Brahma",
      "Vishnu",
      "Maheshvara",
      "Deva",
      "Ardra",
      "Kalinasha",
      "Kshitisha",
      "Kamalakara",
      "Gulika",
      "Mrityu",
      "Kala",
      "Davagni",
      "Ghora",
      "Yama",
      "Kantaka",
      "Sudha",
      "Amrita",
      "Purnachandra",
      "Vishadagdha",
      "Kulanasha",
      "Vamshakshaya",
      "Utpata",
      "Kala",
      "Saumya",
      "Komala",
      "Shitala",
      "Karaladamshtra",
      "Chandramukhi",
      "Pravina",
      "Kalapavaka",
      "Dandayudha",
      "Nirmala",
      "Saumya",
      "Krura",
      "Atishitala",
      "Amrita",
      "Payodhi",
      "Bhramana",
      "Chandrarekha"
    ];
    var PHALADEEPIKA_CRUEL = /* @__PURE__ */ new Set([1, 2, 8, 9, 10, 11, 12, 15, 16, 30, 31, 32, 33, 34, 35, 39, 40, 42, 43, 44, 48, 51, 52, 59]);
    var SANTHANAM_CRUEL = /* @__PURE__ */ new Set([1, 2, 7, 8, 9, 10, 11, 12, 15, 16, 30, 31, 32, 33, 34, 35, 36, 40, 41, 42, 43, 44, 48, 51, 52, 55, 59]);
    function getShashtiamsha(longitude, scheme = "phaladeepika") {
      if (scheme !== "phaladeepika" && scheme !== "santhanam")
        throw new RangeError(`Unknown shashtiamsha scheme: ${scheme}`);
      if (!Number.isFinite(longitude))
        throw new RangeError("Shashtiamsha longitude must be finite");
      const lon = (0, planet_states_1.normalizeLongitude)(longitude);
      const portion = Math.min(60, Math.floor(lon % 30 * 2) + 1);
      const odd = Math.floor(lon / 30) % 2 === 0;
      const nameIndex = odd ? portion : 61 - portion;
      const cruel = scheme === "santhanam" ? SANTHANAM_CRUEL.has(nameIndex) : PHALADEEPIKA_CRUEL.has(portion) === odd;
      return { portion, name: exports.SHASHTIAMSHA_NAMES[nameIndex - 1], nature: cruel ? "cruel" : "benefic" };
    }
    var SIGN_LORD = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
    var GRAHAS = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];
    function getShashtiamshas(chart, options) {
      const scheme = options?.scheme ?? "phaladeepika";
      const ascendant = getShashtiamsha(chart.ascendant.longitude, scheme);
      const lagna = Math.floor((0, planet_states_1.normalizeLongitude)(chart.ascendant.longitude) / 30);
      const grahas = Object.fromEntries(GRAHAS.map((g) => {
        const lon = chart.planets[g]?.longitude;
        if (typeof lon !== "number" || !Number.isFinite(lon))
          throw new TypeError(`Missing longitude for ${g}`);
        return [g, getShashtiamsha(lon, scheme)];
      }));
      const houses = Array.from({ length: 12 }, (_, i) => {
        const lord = SIGN_LORD[(lagna + i) % 12];
        return { house: i + 1, lord, diminished: grahas[lord].nature === "cruel" };
      });
      return { scheme, ascendant, grahas, houses };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/index.js
var require_kundli = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSadeSati = exports.getKundliTransitPeriods = exports.wholeSignHouse = exports.JaiminiKaraka = exports.getDetailedShadbala = exports.getUpagrahas = exports.getBirthFlagEffect = exports.getBirthFlags = exports.getVimshopakaBala = exports.getKarakamsha = exports.getGrahaPadas = exports.getArudhaPadas = exports.getArgala = exports.argalaMethods = exports.getAvasthas = exports.getBirthPeriod = exports.getBhavaBala = exports.getAshtakavargaPindas = exports.calculateAshtakavarga = exports.getTropicalPlacidusCusps = exports.getPlacidusCusps = void 0;
    exports.getKundli = getKundli;
    var astronomy_engine_1 = require_astronomy();
    var ayanamsa_1 = require_ayanamsa2();
    var calculations_1 = require_calculations();
    var constants_1 = require_constants();
    var houses_1 = require_houses();
    var vargas_1 = require_vargas();
    var planet_states_1 = require_planet_states();
    var ashtakavarga_1 = require_ashtakavarga();
    var sripathi_1 = require_sripathi();
    var shadbala_1 = require_shadbala();
    var detailed_shadbala_1 = require_detailed_shadbala();
    var upagraha_1 = require_upagraha();
    var special_lagnas_1 = require_special_lagnas();
    var i18n_1 = require_i18n();
    var timezone_1 = require_timezone();
    var astro_utils_1 = require_astro_utils();
    var ayanamsa_option_1 = require_ayanamsa_option();
    var constants_2 = require_constants2();
    var kootas_1 = require_kootas();
    var houses_2 = require_houses();
    Object.defineProperty(exports, "getPlacidusCusps", { enumerable: true, get: function() {
      return houses_2.getPlacidusCusps;
    } });
    Object.defineProperty(exports, "getTropicalPlacidusCusps", { enumerable: true, get: function() {
      return houses_2.getTropicalPlacidusCusps;
    } });
    var ashtakavarga_2 = require_ashtakavarga();
    Object.defineProperty(exports, "calculateAshtakavarga", { enumerable: true, get: function() {
      return ashtakavarga_2.calculateAshtakavarga;
    } });
    Object.defineProperty(exports, "getAshtakavargaPindas", { enumerable: true, get: function() {
      return ashtakavarga_2.getAshtakavargaPindas;
    } });
    var bhava_bala_1 = require_bhava_bala();
    Object.defineProperty(exports, "getBhavaBala", { enumerable: true, get: function() {
      return bhava_bala_1.getBhavaBala;
    } });
    Object.defineProperty(exports, "getBirthPeriod", { enumerable: true, get: function() {
      return bhava_bala_1.getBirthPeriod;
    } });
    var avasthas_1 = require_avasthas();
    Object.defineProperty(exports, "getAvasthas", { enumerable: true, get: function() {
      return avasthas_1.getAvasthas;
    } });
    var padas_1 = require_padas();
    Object.defineProperty(exports, "argalaMethods", { enumerable: true, get: function() {
      return padas_1.argalaMethods;
    } });
    Object.defineProperty(exports, "getArgala", { enumerable: true, get: function() {
      return padas_1.getArgala;
    } });
    Object.defineProperty(exports, "getArudhaPadas", { enumerable: true, get: function() {
      return padas_1.getArudhaPadas;
    } });
    Object.defineProperty(exports, "getGrahaPadas", { enumerable: true, get: function() {
      return padas_1.getGrahaPadas;
    } });
    Object.defineProperty(exports, "getKarakamsha", { enumerable: true, get: function() {
      return padas_1.getKarakamsha;
    } });
    var vimshopaka_1 = require_vimshopaka();
    Object.defineProperty(exports, "getVimshopakaBala", { enumerable: true, get: function() {
      return vimshopaka_1.getVimshopakaBala;
    } });
    var birth_flags_1 = require_birth_flags();
    Object.defineProperty(exports, "getBirthFlags", { enumerable: true, get: function() {
      return birth_flags_1.getBirthFlags;
    } });
    Object.defineProperty(exports, "getBirthFlagEffect", { enumerable: true, get: function() {
      return birth_flags_1.getBirthFlagEffect;
    } });
    var upagraha_2 = require_upagraha();
    Object.defineProperty(exports, "getUpagrahas", { enumerable: true, get: function() {
      return upagraha_2.getUpagrahas;
    } });
    var detailed_shadbala_2 = require_detailed_shadbala();
    Object.defineProperty(exports, "getDetailedShadbala", { enumerable: true, get: function() {
      return detailed_shadbala_2.getDetailedShadbala;
    } });
    var special_lagnas_2 = require_special_lagnas();
    Object.defineProperty(exports, "JaiminiKaraka", { enumerable: true, get: function() {
      return special_lagnas_2.JaiminiKaraka;
    } });
    var planet_states_2 = require_planet_states();
    Object.defineProperty(exports, "wholeSignHouse", { enumerable: true, get: function() {
      return planet_states_2.wholeSignHouse;
    } });
    __exportStar(require_facts(), exports);
    var gochara_1 = require_gochara();
    Object.defineProperty(exports, "getKundliTransitPeriods", { enumerable: true, get: function() {
      return gochara_1.getKundliTransitPeriods;
    } });
    Object.defineProperty(exports, "getSadeSati", { enumerable: true, get: function() {
      return gochara_1.getSadeSati;
    } });
    var HOUSE_SYSTEMS = ["whole_sign", "equal_house", "placidus"];
    function getKundli(date, observer, config) {
      (0, astro_utils_1.validateTimeZone)(config);
      if (!Number.isFinite(date.getTime()))
        throw new RangeError("Invalid birth date");
      if (!Number.isFinite(observer.latitude) || Math.abs(observer.latitude) > 90 || !Number.isFinite(observer.longitude) || Math.abs(observer.longitude) > 180 || !Number.isFinite(observer.height))
        throw new RangeError("Invalid birth location");
      const houseSystem = config.houseSystem ?? "whole_sign";
      if (!HOUSE_SYSTEMS.includes(houseSystem)) {
        throw new Error(`Unknown houseSystem '${String(houseSystem)}'. Supported values: ${HOUSE_SYSTEMS.join(", ")}`);
      }
      if (config.lang !== void 0)
        (0, i18n_1.getLocaleDictionary)(config.lang);
      if (config.node !== void 0 && config.node !== "mean" && config.node !== "true") {
        throw new Error(`Unknown node '${String(config.node)}'. Supported values: mean, true`);
      }
      if (config.shadbala !== void 0 && config.shadbala !== "detailed" && config.shadbala !== "simplified") {
        throw new Error(`Unknown shadbala '${String(config.shadbala)}'. Supported values: detailed, simplified`);
      }
      if (config.charaKarakas !== void 0 && config.charaKarakas !== 7 && config.charaKarakas !== 8) {
        throw new Error(`Unknown charaKarakas '${String(config.charaKarakas)}'. Supported values: 7, 8`);
      }
      const ayanamsaSystem = (0, ayanamsa_option_1.resolveAyanamsaSystem)(config.ayanamsa);
      const ayanamsa = (0, ayanamsa_1.getAyanamsaBySystem)(date, ayanamsaSystem);
      const lagnaLon = (0, calculations_1.getUdayaLagna)(date, observer, ayanamsa);
      const lagnaRashiIndex = Math.floor(lagnaLon / 30);
      const lagnaNakshatraIndex = (0, calculations_1.getNakshatra)(lagnaLon);
      const lagnaPada = (0, calculations_1.getNakshatraPada)(lagnaLon);
      const ascendant = {
        rashi: lagnaRashiIndex,
        rashiName: constants_1.rashiNames[lagnaRashiIndex],
        longitude: lagnaLon,
        nakshatra: constants_1.nakshatraNames[lagnaNakshatraIndex],
        nakshatraLord: constants_1.vimshottariLords[lagnaNakshatraIndex % 9],
        pada: lagnaPada
      };
      const planets = {};
      const bodies = [
        astronomy_engine_1.Body.Sun,
        astronomy_engine_1.Body.Moon,
        astronomy_engine_1.Body.Mercury,
        astronomy_engine_1.Body.Venus,
        astronomy_engine_1.Body.Mars,
        astronomy_engine_1.Body.Jupiter,
        astronomy_engine_1.Body.Saturn,
        astronomy_engine_1.Body.Uranus,
        astronomy_engine_1.Body.Neptune,
        astronomy_engine_1.Body.Pluto
      ];
      const bodyNames = [
        "Sun",
        "Moon",
        "Mercury",
        "Venus",
        "Mars",
        "Jupiter",
        "Saturn",
        "Uranus",
        "Neptune",
        "Pluto"
      ];
      bodies.forEach((body, idx) => {
        const name = bodyNames[idx];
        planets[name] = (0, calculations_1.getPlanetaryPosition)(body, date, ayanamsa);
      });
      const rahuPos = (0, calculations_1.getRahuPosition)(date, ayanamsa, config.node ?? "mean");
      planets["Rahu"] = rahuPos;
      planets["Ketu"] = (0, calculations_1.getKetuPosition)(rahuPos);
      const houses = houseSystem === "placidus" ? (0, houses_1.getHousesFromCusps)((0, houses_1.getPlacidusCusps)(date, observer, ayanamsa)) : (0, houses_1.getHouses)(lagnaLon, houseSystem);
      for (const [pName, pData] of Object.entries(planets)) {
        const pLon = pData.longitude;
        const house = houses.find((h) => {
          if (h.startLongitude < h.endLongitude) {
            return pLon >= h.startLongitude && pLon < h.endLongitude;
          } else {
            return pLon >= h.startLongitude || pLon < h.endLongitude;
          }
        });
        if (house) {
          house.planets.push(pName);
        }
      }
      const moonLon = planets["Moon"].longitude;
      const dasha = (0, calculations_1.calculateVimshottariDasha)(moonLon, date);
      const vargas = (0, vargas_1.getAllVargas)(lagnaLon, planets);
      const lons = planet_states_1.CLASSICAL_PLANETS.map((n) => planets[n].longitude);
      const rashis = planet_states_1.CLASSICAL_PLANETS.map((n) => planets[n].rashi);
      const retro = planet_states_1.CLASSICAL_PLANETS.map((n) => planets[n].isRetrograde);
      const wsHouses = rashis.map((r) => (0, planet_states_1.wholeSignHouse)(lagnaLon, r));
      const aspects = wsHouses.map((h, p) => (0, planet_states_1.getAspectedHouses)(p, h));
      const karakas = (0, special_lagnas_1.calculateJaiminiKarakas)(lons, config.charaKarakas);
      planet_states_1.CLASSICAL_PLANETS.forEach((name, p) => {
        planets[name].isCombust = (0, planet_states_1.isCombust)(p, lons[p], lons[0], retro[p]);
        planets[name].karaka = karakas[p];
        planets[name].naturalRelations = [...planet_states_1.NATURAL_RELATIONS[p]];
        planets[name].aspectsOnHouses = aspects[p];
      });
      const induLagnaRashi = (0, special_lagnas_1.calculateInduLagna)(lagnaRashiIndex, rashis[1]);
      const lagnaLord = (0, calculations_1.getStrongerSignLord)({ ascendantRashi: lagnaRashiIndex, planetLongitudes: Object.fromEntries(planet_states_1.CLASSICAL_PLANETS.map((n, i) => [n, lons[i]])) }, lagnaRashiIndex);
      const arudhaLagnaRashi = (0, special_lagnas_1.calculateArudhaLagna)(lagnaRashiIndex, rashis[lagnaLord]);
      const horaLagna = (0, special_lagnas_1.calculateHoraLagna)(date, observer, ayanamsaSystem, config.sunriseMode);
      const upagrahas = (0, upagraha_1.calculateUpagrahas)(date, observer, ayanamsa, config.sunriseMode);
      const sripathi = (0, sripathi_1.calculateSripathi)(lagnaLon, (0, sripathi_1.getMidheaven)(date, observer.longitude, ayanamsa), lons);
      const ashtakavarga = (0, ashtakavarga_1.calculateAshtakavarga)(rashis, lagnaRashiIndex);
      const nak = (0, calculations_1.getNakshatra)(moonLon);
      const kundli = {
        birthDetails: {
          date: new Date(date),
          ayanamsaSystem,
          node: config.node ?? "mean",
          ...config.sunriseMode !== void 0 && { sunriseMode: config.sunriseMode, height: observer.height },
          ...config.charaKarakas === 8 && { charaKarakas: 8 },
          lat: observer.latitude,
          lon: observer.longitude,
          timezone: config.timeZone !== void 0 ? (0, timezone_1.getTimeZoneOffset)(config.timeZone, date) : config.timezoneOffset
        },
        ascendant,
        planets,
        avakhada: {
          varna: constants_2.RASHI_VARNA[rashis[1]],
          vashya: (0, kootas_1.getVashyaCategory)(rashis[1], moonLon % 30),
          yoni: constants_2.NAKSHATRA_YONI[nak],
          gana: constants_2.NAKSHATRA_GANA[nak],
          nadi: constants_2.NAKSHATRA_NADI[nak]
        },
        induLagnaRashi,
        arudhaLagnaRashi,
        horaLagnaLon: horaLagna.lon,
        horaLagnaRashi: horaLagna.rashi,
        ...upagrahas ?? {},
        ashtakavarga,
        sripathi,
        houses,
        dasha,
        vargas
      };
      kundli.shadbala = config.shadbala === "simplified" ? {
        model: "simplified",
        ...(0, shadbala_1.calculateShadbala)({
          planetLons: lons,
          isRetrograde: retro,
          dignities: lons.map((l, p) => (0, planet_states_1.getChartDignity)(p, l, rashis)),
          aspects,
          houses: wsHouses,
          sripathi
        })
      } : (0, detailed_shadbala_1.getDetailedShadbala)(kundli);
      return config.lang && config.lang !== "en" ? localizeKundli(kundli, config.lang) : kundli;
    }
    function localizeKundli(k, lang) {
      const tr = (x) => ({
        ...x,
        ...x.rashiName !== void 0 && { rashiName: (0, i18n_1.translateName)(x.rashiName, lang) },
        ...x.nakshatra !== void 0 && { nakshatra: (0, i18n_1.translateName)(x.nakshatra, lang) },
        ...x.nakshatraLord !== void 0 && { nakshatraLord: (0, i18n_1.translateName)(x.nakshatraLord, lang) }
      });
      const trPlanets = (ps) => Object.fromEntries(Object.entries(ps).map(([name, p]) => [name, tr(p)]));
      return {
        ...k,
        ascendant: tr(k.ascendant),
        planets: trPlanets(k.planets),
        vargas: k.vargas && Object.fromEntries(Object.entries(k.vargas).map(([key, v]) => [key, { ...v, ascendant: tr(v.ascendant), planets: trPlanets(v.planets) }]))
      };
    }
    __exportStar(require_shashtiamsha(), exports);
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kundli/types.js
var require_types3 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kundli/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/matching/index.js
var require_matching = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/matching/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getMangalDoshaFactors = getMangalDoshaFactors;
    exports.checkMangalDosha = checkMangalDosha;
    exports.matchKundli = matchKundli;
    var kootas_1 = require_kootas();
    var nakshatra_1 = require_nakshatra();
    var planet_states_1 = require_planet_states();
    function longitude(point) {
      if (!Number.isFinite(point?.longitude))
        throw new RangeError("Invalid Mangal Dosha longitude");
      return (0, planet_states_1.normalizeLongitude)(point.longitude);
    }
    var ramanExceptions = { 2: [2, 5], 4: [0, 7], 7: [3, 9], 8: [8, 11], 12: [1, 6] };
    function getMangalDoshaFactors(kundli, method = "project") {
      if (method !== "project" && method !== "raman")
        throw new RangeError("Unknown Mangal Dosha method");
      const marsRashi = Math.floor(longitude(kundli.planets.Mars) / 30);
      const hits = ["Lagna", "Moon", "Venus"].map((reference) => {
        const origin = reference === "Lagna" ? kundli.ascendant : kundli.planets[reference];
        return { reference, house: (0, planet_states_1.wholeSignHouse)(longitude(origin), marsRashi) };
      }).filter((hit) => method === "project" && hit.house === 1 || hit.house in ramanExceptions);
      if (method === "raman") {
        const jupiter = Math.floor(longitude(kundli.planets.Jupiter) / 30);
        const lagna = Math.floor(longitude(kundli.ascendant) / 30);
        const reasons = [];
        if (marsRashi === 4 || marsRashi === 10)
          reasons.push("mars-sign");
        if (jupiter === marsRashi)
          reasons.push("mars-jupiter");
        if (Math.floor(longitude(kundli.planets.Moon) / 30) === marsRashi)
          reasons.push("mars-moon");
        if (jupiter === lagna)
          reasons.push("jupiter-lagna");
        if (Math.floor(longitude(kundli.planets.Venus) / 30) === lagna)
          reasons.push("venus-lagna");
        const exempt = hits.filter((h) => ramanExceptions[h.house].includes(marsRashi));
        const active = reasons.length ? [] : hits.filter((h) => !exempt.includes(h));
        return {
          hits,
          exempt,
          reasons: hits.length ? reasons : [],
          cancelled: hits.length > 0 && !active.length,
          hasDosha: !!active.length,
          isHigh: active.some((h) => h.reference === "Venus")
        };
      }
      const cancelled = hits.length > 0 && [0, 7, 9].includes(marsRashi);
      return {
        hits,
        cancelled,
        hasDosha: !!hits.length && !cancelled,
        isHigh: !cancelled && hits.some((hit) => hit.reference === "Lagna")
      };
    }
    function checkMangalDosha(kundli, method = "project") {
      const { hits, cancelled, isHigh, exempt, reasons } = getMangalDoshaFactors(kundli, method);
      if (!hits.length) {
        return { hasDosha: false, isHigh: false, description: "No Mangal Dosha" };
      }
      const descParts = hits.map((h) => `${h.reference}(H${h.house})${exempt?.includes(h) ? " [sign exception]" : ""}`);
      const descriptionBase = `Present in: ${descParts.join(", ")}`;
      if (cancelled) {
        return {
          hasDosha: false,
          isHigh: false,
          description: `Cancelled: ${descriptionBase} - ${reasons ? reasons.join(", ") || "House-specific sign" : "Mars is Own/Exalted"}`
        };
      }
      return {
        hasDosha: true,
        isHigh,
        description: descriptionBase
      };
    }
    function matchKundli(boy, girl, { scoring = "drik", mangal = "project" } = {}) {
      if (scoring !== "drik" && scoring !== "project" && scoring !== "unadjusted")
        throw new RangeError("Unknown matching score method");
      const getRashiIndex = (lon) => Math.floor(lon / 30);
      const bMoon = longitude(boy.planets.Moon);
      const gMoon = longitude(girl.planets.Moon);
      const bNak = (0, nakshatra_1.getNakshatra)(bMoon);
      const gNak = (0, nakshatra_1.getNakshatra)(gMoon);
      const bRashi = getRashiIndex(bMoon);
      const gRashi = getRashiIndex(gMoon);
      const nadi = scoring === "unadjusted" ? (0, kootas_1.calculateNadi)(bNak, gNak) : (0, kootas_1.calculateNadi)(bNak, gNak, bRashi, gRashi, scoring === "drik" && (bRashi !== gRashi || Math.abs(bMoon - gMoon) >= 10 / 3 - 1e-13));
      const kootas = [
        (0, kootas_1.calculateVarna)(bRashi, gRashi),
        (0, kootas_1.calculateVashya)(bRashi, gRashi, bMoon % 30, gMoon % 30, scoring),
        (0, kootas_1.calculateTara)(bNak, gNak),
        (0, kootas_1.calculateYoni)(bNak, gNak, scoring),
        (0, kootas_1.calculateGrahaMaitri)(bRashi, gRashi),
        (0, kootas_1.calculateGana)(bNak, gNak, scoring),
        (0, kootas_1.calculateBhakoot)(bRashi, gRashi, scoring === "project", scoring === "drik" && nadi.score === 0),
        nadi
      ];
      const totalScore = kootas.reduce((sum, k) => sum + k.score, 0);
      const boyDosha = checkMangalDosha(boy, mangal);
      const girlDosha = checkMangalDosha(girl, mangal);
      let verdict = "Not Recommended";
      if (totalScore >= 18) {
        if (boyDosha.hasDosha && girlDosha.hasDosha) {
          verdict = "Good (Both Manglik)";
        } else if (!boyDosha.hasDosha && !girlDosha.hasDosha) {
          verdict = "Good to Proceed";
        } else {
          verdict = "Mismatch (Manglik Mismatch)";
          if (totalScore > 25)
            verdict += " - Consult Astrologer (High Score)";
        }
      } else {
        verdict = "Low Score (<18)";
      }
      return {
        ashtakoot: {
          totalScore,
          kootas
        },
        dosha: {
          boy: boyDosha,
          girl: girlDosha
        },
        verdict
      };
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/matching/types.js
var require_types4 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/matching/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/types/festivals.js
var require_festivals2 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/types/festivals.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/shraddha/pitru-paksha.js
var require_pitru_paksha = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/shraddha/pitru-paksha.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isPitruPaksha = isPitruPaksha;
    exports.getPitruPakshaInfo = getPitruPakshaInfo;
    exports.getShraddhaDateForTithi = getShraddhaDateForTithi;
    exports.getPitruPakshaDays = getPitruPakshaDays;
    var PITRU_PAKSHA_DAYS = [
      { day: 1, tithi: 16, name: "Prathama Shraddha", ancestorClass: "Father (if died on Pratipada)", isMahalaya: false },
      { day: 2, tithi: 17, name: "Dwitiya Shraddha", ancestorClass: "Mother (if died on Dwitiya)", isMahalaya: false },
      { day: 3, tithi: 18, name: "Tritiya Shraddha", ancestorClass: "Deceased siblings (if on Tritiya)", isMahalaya: false },
      { day: 4, tithi: 19, name: "Chaturthi Shraddha", ancestorClass: "Son-in-law / sister's son", isMahalaya: false },
      { day: 5, tithi: 20, name: "Panchami Shraddha", ancestorClass: "Widows / unmarried women", isMahalaya: false },
      { day: 6, tithi: 21, name: "Shashthi Shraddha", ancestorClass: "Son (if on Shashthi)", isMahalaya: false },
      { day: 7, tithi: 22, name: "Saptami Shraddha", ancestorClass: "Father's father (grandfather)", isMahalaya: false },
      { day: 8, tithi: 23, name: "Ashtami Shraddha", ancestorClass: "Widows and infants", isMahalaya: false },
      { day: 9, tithi: 24, name: "Navami Shraddha (Matru Navami)", ancestorClass: "Mothers \u2014 especially widowed mothers", isMahalaya: false },
      { day: 10, tithi: 25, name: "Dashami Shraddha", ancestorClass: "Ancestors of father's lineage", isMahalaya: false },
      { day: 11, tithi: 26, name: "Ekadashi Shraddha", ancestorClass: "Ascetics and Vaishnavas", isMahalaya: false },
      { day: 12, tithi: 27, name: "Dwadashi Shraddha", ancestorClass: "Merchants / traders", isMahalaya: false },
      { day: 13, tithi: 28, name: "Trayodashi Shraddha", ancestorClass: "Children and young persons", isMahalaya: false },
      { day: 14, tithi: 29, name: "Chaturdashi Shraddha (Ghata)", ancestorClass: "Those who died by weapons, accidents, or violence", isMahalaya: false },
      { day: 15, tithi: 30, name: "Sarvapitru Amavasya (Mahalaya Amavasya)", ancestorClass: "All ancestors \u2014 universal Shraddha", isMahalaya: true }
    ];
    function isPitruPaksha(masaIndex, paksha, isPurnimanta = false) {
      if (paksha !== "Krishna")
        return false;
      if (isPurnimanta) {
        return masaIndex === 6;
      }
      return masaIndex === 5;
    }
    function getPitruPakshaInfo(masaIndex, paksha, tithi, isPurnimanta = false) {
      let inPitruPaksha = false;
      if (paksha === "Krishna" && tithi >= 16 && tithi <= 30) {
        if (isPurnimanta && masaIndex === 6)
          inPitruPaksha = true;
        if (!isPurnimanta && masaIndex === 5)
          inPitruPaksha = true;
      }
      if (!inPitruPaksha)
        return null;
      const isMahalaya = tithi === 30;
      if (isMahalaya)
        return PITRU_PAKSHA_DAYS[14];
      return PITRU_PAKSHA_DAYS.find((d) => d.tithi === tithi) ?? null;
    }
    function getShraddhaDateForTithi(deathTithi, isUnnaturalDeath = false) {
      if (deathTithi === 30) {
        return {
          pitruPakshaTithi: 30,
          shraddhaName: "Sarvapitru Amavasya (Mahalaya)",
          rule: "Ancestors who died on Amavasya are honored on Sarvapitri Amavasya \u2014 the most meritorious single day."
        };
      }
      if (deathTithi === 15) {
        return {
          pitruPakshaTithi: 15,
          shraddhaName: "Proshthapadi Purnima Shraddha",
          rule: "Ancestors who died on Purnima are honored on Bhadrapada Purnima (day before Pitru Paksha begins)."
        };
      }
      const lunarDay = deathTithi % 15 === 0 ? 15 : deathTithi % 15;
      if (lunarDay === 14) {
        if (isUnnaturalDeath) {
          return {
            pitruPakshaTithi: 29,
            shraddhaName: "Chaturdashi Shraddha (Ghata Shraddha)",
            rule: "Ancestors who died violently (accident, weapons) are specially honored on Krishna Chaturdashi during Pitru Paksha.",
            isSpecial: true
          };
        } else {
          return {
            pitruPakshaTithi: 30,
            shraddhaName: "Sarvapitru Amavasya (Mahalaya)",
            rule: "Ancestors who died naturally on Chaturdashi are honored on Sarvapitri Amavasya."
          };
        }
      }
      const targetTithi = lunarDay + 15;
      const info = PITRU_PAKSHA_DAYS.find((d) => d.tithi === targetTithi);
      if (info) {
        return {
          pitruPakshaTithi: targetTithi,
          shraddhaName: info.name,
          rule: `Ancestor who died on lunar day ${lunarDay} is honored on Krishna tithi ${targetTithi} during Pitru Paksha.`
        };
      }
      return {
        pitruPakshaTithi: 30,
        shraddhaName: "Sarvapitru Amavasya (Mahalaya)",
        rule: "Fallback: ancestor honored on Sarvapitri Amavasya when no specific tithi match is found."
      };
    }
    function getPitruPakshaDays() {
      return [...PITRU_PAKSHA_DAYS];
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/shraddha/gajachchhaya.js
var require_gajachchhaya = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/shraddha/gajachchhaya.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.detectGajachchhayaYoga = detectGajachchhayaYoga;
    exports.getSpecialShraddhaOccasions = getSpecialShraddhaOccasions;
    var HASTA_NAKSHATRA_INDEX = 12;
    var MAGHA_NAKSHATRA_INDEX = 9;
    function detectGajachchhayaYoga(moonNakshatraIndex, sunNakshatraIndex, tithi, isInPitruPaksha) {
      if (!isInPitruPaksha) {
        return {
          isFullGajachchhaya: false,
          isHastaShraddha: false,
          description: "Not in Pitru Paksha \u2014 Gajachchhaya Yoga does not apply."
        };
      }
      const sunInHasta = sunNakshatraIndex === HASTA_NAKSHATRA_INDEX;
      const moonInHasta = moonNakshatraIndex === HASTA_NAKSHATRA_INDEX;
      const moonInMagha = moonNakshatraIndex === MAGHA_NAKSHATRA_INDEX;
      if (sunInHasta && moonInMagha && (tithi === 13 || tithi === 28)) {
        return {
          isFullGajachchhaya: true,
          isHastaShraddha: false,
          description: "Full Gajachchhaya Yoga \u2014 Sun in Hasta, Moon in Magha on Trayodashi during Pitru Paksha. Extremely meritorious."
        };
      }
      if (sunInHasta && moonInHasta && tithi === 30) {
        return {
          isFullGajachchhaya: true,
          isHastaShraddha: true,
          description: "Full Gajachchhaya Yoga \u2014 Sun and Moon both in Hasta on Amavasya during Pitru Paksha. Extremely meritorious."
        };
      }
      if (moonInHasta) {
        return {
          isFullGajachchhaya: false,
          isHastaShraddha: true,
          description: "Hasta Shraddha \u2014 Moon in Hasta during Pitru Paksha. Meritorious Shraddha day."
        };
      }
      return {
        isFullGajachchhaya: false,
        isHastaShraddha: false,
        description: "No special Gajachchhaya combination on this Pitru Paksha day."
      };
    }
    function getSpecialShraddhaOccasions(masaIndex, tithi, vara) {
      const occasions = [];
      if (tithi === 30 && vara === 1) {
        occasions.push({
          name: "Somvati Amavasya",
          description: "Amavasya on Monday \u2014 highly meritorious for Pitru Tarpana; considered equal to or higher than Mahalaya by some traditions.",
          importance: "highest"
        });
      }
      if (masaIndex === 10 && tithi === 30) {
        occasions.push({
          name: "Magha Amavasya (Mauni Amavasya)",
          description: "Second most important annual Shraddha day. Most meritorious at Prayagraj (Triveni Sangam). Observed with silence (Mauna) by many.",
          importance: "highest"
        });
      }
      if (masaIndex === 1 && tithi === 3) {
        occasions.push({
          name: "Akshaya Tritiya Tarpana",
          description: "Tarpana performed today yields akshaya (inexhaustible) merit \u2014 an exception to the rule that Shraddha is confined to Pitru Paksha.",
          importance: "high"
        });
      }
      if (masaIndex === 4 && tithi === 30) {
        occasions.push({
          name: "Shravana Amavasya",
          description: "Sacred for Pitru rites in Shravana month; many communities perform Tarpana outside the formal Pitru Paksha.",
          importance: "medium"
        });
      }
      return occasions;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/shraddha/index.js
var require_shraddha = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/shraddha/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSpecialShraddhaOccasions = exports.detectGajachchhayaYoga = exports.getPitruPakshaDays = exports.getShraddhaDateForTithi = exports.getPitruPakshaInfo = exports.isPitruPaksha = void 0;
    var pitru_paksha_1 = require_pitru_paksha();
    Object.defineProperty(exports, "isPitruPaksha", { enumerable: true, get: function() {
      return pitru_paksha_1.isPitruPaksha;
    } });
    Object.defineProperty(exports, "getPitruPakshaInfo", { enumerable: true, get: function() {
      return pitru_paksha_1.getPitruPakshaInfo;
    } });
    Object.defineProperty(exports, "getShraddhaDateForTithi", { enumerable: true, get: function() {
      return pitru_paksha_1.getShraddhaDateForTithi;
    } });
    Object.defineProperty(exports, "getPitruPakshaDays", { enumerable: true, get: function() {
      return pitru_paksha_1.getPitruPakshaDays;
    } });
    var gajachchhaya_1 = require_gajachchhaya();
    Object.defineProperty(exports, "detectGajachchhayaYoga", { enumerable: true, get: function() {
      return gajachchhaya_1.detectGajachchhayaYoga;
    } });
    Object.defineProperty(exports, "getSpecialShraddhaOccasions", { enumerable: true, get: function() {
      return gajachchhaya_1.getSpecialShraddhaOccasions;
    } });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kumbha/types.js
var require_types5 = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kumbha/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RASHI = void 0;
    exports.RASHI = {
      MESHA: 0,
      // Aries
      VRISHABHA: 1,
      // Taurus
      MITHUNA: 2,
      // Gemini
      KARKA: 3,
      // Cancer
      SIMHA: 4,
      // Leo
      KANYA: 5,
      // Virgo
      TULA: 6,
      // Libra
      VRISCHIKA: 7,
      // Scorpio
      DHANU: 8,
      // Sagittarius
      MAKARA: 9,
      // Capricorn
      KUMBHA: 10,
      // Aquarius
      MEENA: 11
      // Pisces
    };
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kumbha/detection.js
var require_detection = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kumbha/detection.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.detectKumbhaMela = detectKumbhaMela;
    exports.lonToRashi = lonToRashi;
    var types_1 = require_types5();
    var PRAYAGRAJ_SHAHISNANS = [
      { name: "Makar Sankranti Snan", trigger: "Day Sun enters Makara (Capricorn)", isPrimary: false },
      { name: "Mauni Amavasya Snan", trigger: "Magha Amavasya \u2014 most sacred; largest gathering", isPrimary: true },
      { name: "Vasant Panchami Snan", trigger: "Magha Shukla Panchami", isPrimary: false },
      { name: "Maghi Purnima Snan", trigger: "Magha Purnima (full moon of Magha)", isPrimary: false },
      { name: "Maha Shivaratri Snan", trigger: "Phalguna Krishna Chaturdashi", isPrimary: false }
    ];
    var HARIDWAR_SHAHISNANS = [
      { name: "Chaitra Amavasya Snan", trigger: "Most significant if Amavasya falls on Monday (Somvati)", isPrimary: true },
      { name: "Mesha Sankranti Snan", trigger: "Day Sun enters Mesha (Aries) \u2014 Vaisakhi", isPrimary: false },
      { name: "Chaitra Purnima Snan", trigger: "Full moon of Chaitra", isPrimary: false },
      { name: "Vaishakha Purnima Snan", trigger: "Full moon of Vaishakha (Buddha Purnima)", isPrimary: false }
    ];
    var NASHIK_SHAHISNANS = [
      { name: "Shravana Purnima Snan", trigger: "Full moon of Shravana when Moon is in/near Kumbha", isPrimary: true },
      { name: "Bhadrapada Amavasya Snan", trigger: "Sarvapitri Amavasya during Simhastha year", isPrimary: false },
      { name: "Bhadrapada Purnima Snan", trigger: "Full moon of Bhadrapada", isPrimary: false }
    ];
    var UJJAIN_SHAHISNANS = [
      { name: "Vaishakha Purnima Snan", trigger: "Primary royal bath \u2014 Moon in Tula (Libra)", isPrimary: true },
      { name: "Chaitra Purnima Snan", trigger: "Second royal bath \u2014 Moon in Virgo/Libra", isPrimary: false },
      { name: "Mesha Sankranti Snan", trigger: "Sun enters Mesha (Vaisakhi) in Simhastha year", isPrimary: false }
    ];
    function detectKumbhaMela(jupiterRashi, sunRashi, moonRashi = -1) {
      const results = [];
      if (jupiterRashi === types_1.RASHI.VRISHABHA && sunRashi === types_1.RASHI.MAKARA) {
        results.push({
          site: "Prayagraj",
          type: "Purna",
          conjunction: "Jupiter in Vrishabha (Taurus) + Sun in Makara (Capricorn)",
          shahiSnans: PRAYAGRAJ_SHAHISNANS,
          location: { lat: 25.4358, lon: 81.8463, name: "Triveni Sangam, Prayagraj" }
        });
      }
      if (jupiterRashi === types_1.RASHI.VRISCHIKA && sunRashi === types_1.RASHI.MAKARA) {
        results.push({
          site: "Prayagraj",
          type: "Ardha",
          conjunction: "Jupiter in Vrischika (Scorpio) + Sun in Makara (Capricorn) \u2014 Ardha Kumbha",
          shahiSnans: PRAYAGRAJ_SHAHISNANS,
          location: { lat: 25.4358, lon: 81.8463, name: "Triveni Sangam, Prayagraj" }
        });
      }
      if (jupiterRashi === types_1.RASHI.KUMBHA && sunRashi === types_1.RASHI.MESHA) {
        results.push({
          site: "Haridwar",
          type: "Purna",
          conjunction: "Jupiter in Kumbha (Aquarius) + Sun in Mesha (Aries)",
          shahiSnans: HARIDWAR_SHAHISNANS,
          location: { lat: 29.9454, lon: 78.1642, name: "Har Ki Pauri, Haridwar" }
        });
      }
      if (jupiterRashi === types_1.RASHI.SIMHA && sunRashi === types_1.RASHI.SIMHA) {
        results.push({
          site: "Nashik",
          type: "Purna",
          conjunction: "Jupiter in Simha (Leo) + Sun in Simha (Leo) \u2014 Simhastha",
          shahiSnans: NASHIK_SHAHISNANS,
          location: { lat: 19.9333, lon: 73.7833, name: "Ramkund Ghat, Nashik" }
        });
      }
      if (jupiterRashi === types_1.RASHI.SIMHA && sunRashi === types_1.RASHI.MESHA) {
        results.push({
          site: "Ujjain",
          type: "Purna",
          conjunction: "Jupiter in Simha (Leo) + Sun in Mesha (Aries)" + (moonRashi === types_1.RASHI.TULA ? " + Moon in Tula (Libra) \u2014 Primary Snan active" : ""),
          shahiSnans: UJJAIN_SHAHISNANS,
          location: { lat: 23.1828, lon: 75.7772, name: "Ramghat, Ujjain" }
        });
      }
      return results;
    }
    function lonToRashi(nirayanaDegrees) {
      return Math.floor((nirayanaDegrees % 360 + 360) % 360 / 30);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/kumbha/index.js
var require_kumbha = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/kumbha/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.lonToRashi = exports.detectKumbhaMela = exports.RASHI = void 0;
    var types_1 = require_types5();
    Object.defineProperty(exports, "RASHI", { enumerable: true, get: function() {
      return types_1.RASHI;
    } });
    var detection_1 = require_detection();
    Object.defineProperty(exports, "detectKumbhaMela", { enumerable: true, get: function() {
      return detection_1.detectKumbhaMela;
    } });
    Object.defineProperty(exports, "lonToRashi", { enumerable: true, get: function() {
      return detection_1.lonToRashi;
    } });
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/asta.js
var require_asta = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/asta.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ASTA_ARCUS_VISIONIS = void 0;
    exports.findAstaPeriods = findAstaPeriods;
    var astronomy_engine_1 = require_astronomy();
    exports.ASTA_ARCUS_VISIONIS = {
      venus: { morning: 6.6, evening: 6.3 },
      jupiter: { morning: 9.59, evening: 8.17 },
      mercury: { morning: 10, evening: 10 },
      mars: { morning: 11.5, evening: 11.5 },
      saturn: { morning: 11, evening: 11 }
    };
    var BODY = {
      mercury: astronomy_engine_1.Body.Mercury,
      venus: astronomy_engine_1.Body.Venus,
      mars: astronomy_engine_1.Body.Mars,
      jupiter: astronomy_engine_1.Body.Jupiter,
      saturn: astronomy_engine_1.Body.Saturn
    };
    var MS_PER_DAY = 864e5;
    var SAFE_ELONGATION = { mercury: 180, venus: 25, mars: 30, jupiter: 20, saturn: 25 };
    var MAX_ELONGATION_RATE = 1.6;
    function sunAltitude(t, observer) {
      const eq = (0, astronomy_engine_1.Equator)(astronomy_engine_1.Body.Sun, t, observer, true, true);
      return (0, astronomy_engine_1.Horizon)(t, observer, eq.ra, eq.dec).altitude;
    }
    function dayVisibility(body, sunrise, observer, th) {
      const rise = (0, astronomy_engine_1.SearchRiseSet)(body, observer, 1, sunrise.AddDays(-0.5), 1);
      const sunset = (0, astronomy_engine_1.SearchRiseSet)(astronomy_engine_1.Body.Sun, observer, -1, sunrise, 1);
      const set = sunset ? (0, astronomy_engine_1.SearchRiseSet)(body, observer, -1, sunset.AddDays(-0.5), 1) : null;
      return {
        morning: !!rise && sunAltitude(rise, observer) <= -th.morning,
        evening: !!set && sunAltitude(set, observer) <= -th.evening,
        rise: rise ? rise.date : null,
        set: set ? set.date : null
      };
    }
    function findAstaPeriods(planet, start, end, observer, options = {}) {
      const body = BODY[planet];
      if (body === void 0)
        throw new Error(`findAstaPeriods: unsupported planet ${planet}`);
      if (!(start instanceof Date) || !(end instanceof Date) || isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new Error("findAstaPeriods: start and end must be valid Dates.");
      }
      const th = { ...exports.ASTA_ARCUS_VISIONIS[planet], ...options.thresholds };
      const safe = SAFE_ELONGATION[planet];
      const nextSunrise = (t2) => (0, astronomy_engine_1.SearchRiseSet)(astronomy_engine_1.Body.Sun, observer, 1, (0, astronomy_engine_1.MakeTime)(new Date(t2)), 2);
      const visible = (v) => v.morning || v.evening;
      const evalDay = (sr) => dayVisibility(body, sr, observer, th);
      const lostSide = (prev2, cur) => prev2.evening && !prev2.morning ? "evening" : prev2.morning && !prev2.evening ? "morning" : cur.set ? "evening" : "morning";
      const periods = [];
      let open = null;
      let prev = null;
      const stopAt = end.getTime() + 2 * MS_PER_DAY;
      let t = start.getTime() - 2 * MS_PER_DAY;
      let guard = 0;
      while ((t <= stopAt || open) && guard++ < 2e3) {
        const elong = (0, astronomy_engine_1.AngleFromSun)(body, (0, astronomy_engine_1.MakeTime)(new Date(t)));
        if (elong > safe) {
          prev = { morning: true, evening: true, rise: null, set: null };
          t += Math.max(1, Math.floor((elong - safe) / MAX_ELONGATION_RATE)) * MS_PER_DAY;
          continue;
        }
        const sr = nextSunrise(t - MS_PER_DAY / 2);
        if (!sr) {
          t += MS_PER_DAY;
          prev = null;
          continue;
        }
        const v = evalDay(sr);
        if (!visible(v) && !open) {
          if (prev) {
            open = { start: (lostSide(prev, v) === "evening" ? v.set : v.rise) ?? sr.date, side: lostSide(prev, v) };
          } else {
            let cur = v, curSr = sr, back = 0;
            while (back++ < 200) {
              const bSr = nextSunrise(curSr.date.getTime() - 1.5 * MS_PER_DAY);
              if (!bSr)
                break;
              const bv = evalDay(bSr);
              if (visible(bv)) {
                const side = lostSide(bv, cur);
                open = { start: (side === "evening" ? cur.set : cur.rise) ?? curSr.date, side };
                break;
              }
              cur = bv;
              curSr = bSr;
            }
          }
        } else if (visible(v) && open) {
          const side = v.morning ? "morning" : "evening";
          periods.push({ planet, start: open.start, end: (side === "morning" ? v.rise : v.set) ?? sr.date, startSide: open.side, endSide: side });
          open = null;
        }
        prev = v;
        t = sr.date.getTime() + MS_PER_DAY;
      }
      const s = start.getTime(), e = end.getTime();
      return periods.filter((p) => p.end.getTime() >= s && p.start.getTime() <= e);
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/muhurta/search.js
var require_search = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/muhurta/search.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MUHURTA_RULE_SETS = exports.MUHURTA_RULES = exports.CLASSICAL_MUHURTA_RULES = exports.DEFAULT_COMBUSTION_ORBS = void 0;
    exports.findMuhurtaDates = findMuhurtaDates;
    var astronomy_engine_1 = require_astronomy();
    var panchangam_1 = require_panchangam();
    var ayanamsa_1 = require_ayanamsa2();
    var asta_1 = require_asta();
    var nakshatras_1 = require_nakshatras();
    var tithis_1 = require_tithis();
    var yogas_1 = require_yogas();
    var vara_1 = require_vara();
    var masa_1 = require_masa();
    var karana_1 = require_karana();
    var timezone_1 = require_timezone();
    var astro_utils_1 = require_astro_utils();
    __exportStar(require_asta(), exports);
    exports.DEFAULT_COMBUSTION_ORBS = { jupiter: 11, venus: 10, venusRetrograde: 8 };
    var RIKTA = [3, 8, 13, 18, 23, 28];
    var AMAVASYA = 29;
    var ALL_TITHIS = Array.from({ length: 30 }, (_, i) => i);
    var without = (all, drop) => all.filter((x) => !drop.includes(x));
    exports.CLASSICAL_MUHURTA_RULES = {
      /**
       * Vivah (marriage).
       * - Nakshatras [MC][DP-N]: Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta,
       *   Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada, Revati.
       * - Tithis [MC]: Rikta tithis (Chaturthi, Navami, Chaturdashi) and Amavasya are
       *   avoided. Krishna paksha beyond Dashami is NOT excluded wholesale: MC only
       *   names Rikta/Amavasya, and the remaining late-Krishna tithis
       *   (Ekadashi–Trayodashi) appear in published lists.
       * - Vara [convention, as Drik shows]: Tuesday is not auspicious; others allowed.
       * - Yogas [DP-Y]: Vishkambha, Atiganda, Shula, Ganda, Vyaghata, Vajra,
       *   Vyatipata, Parigha, Vaidhriti are excluded (whole yoga span).
       * - Karanas [convention, as Drik shows]: Vishti, Shakuni, Chatushpada, Naga.
       * - Solar months [MC]: Sun in Mesha, Vrishabha, Mithuna, Vrischika, Makara,
       *   Kumbha only (this also removes Kharmas — Dhanu/Meena).
       * - Adhika masa, Chaturmas, Guru/Shukra Asta are prohibited [MC, Dharmasindhu].
       */
      vivah: {
        name: "Vivah",
        nakshatras: [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26],
        tithis: without(ALL_TITHIS, [...RIKTA, AMAVASYA]),
        varas: [0, 1, 3, 4, 5, 6],
        avoidKaranas: ["Vishti", "Shakuni", "Chatushpada", "Naga"],
        avoidYogas: [0, 5, 8, 9, 12, 14, 16, 18, 26],
        allowedSunRashis: [0, 1, 2, 7, 9, 10],
        avoidAdhikaMasa: true,
        avoidChaturmas: true,
        avoidCombustion: true,
        sources: ["Muhurta Chintamani (Vivaha prakarana)", "drikpanchang.com marriage muhurat notes"]
      },
      /**
       * Griha Pravesh (entering a new house).
       * - Nakshatras [DP-G] (Dhruva + Mridu): Rohini, Mrigashira, Uttara Phalguni,
       *   Chitra, Anuradha, Uttara Ashadha, Uttara Bhadrapada, Revati.
       * - Tithis [MC-GP][GM]: Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi,
       *   Dwadashi, Trayodashi in Shukla paksha; in Krishna paksha only up to Dashami
       *   (Dwitiya, Tritiya, Panchami, Saptami, Dashami). Rikta and Amavasya excluded.
       * - Vara [DP-G list behaviour, MC-GP]: Tuesday and Sunday excluded.
       * - Yogas [MC-GP]: Vyaghata, Vaidhriti. Karanas [MC-GP]: Vishti + the fixed
       *   (sthira) karanas Shakuni, Chatushpada, Naga, Kimstughna.
       * - Lunar months (amanta) [MC-GP][GM]: Magha, Phalguna, Vaishakha, Jyeshtha
       *   (best) plus Kartika and Margashirsha (acceptable). Note amanta Kartika
       *   begins the day after Diwali. Chaturmas is not applied (Drik's list also
       *   includes Kartika Shukla days before Prabodhini Ekadashi).
       * - Kharmas (Sun in Dhanu/Meena) excluded per common North Indian practice
       *   (stricter than Drik, which lists Griha Pravesh dates in Kharmas).
       * - Adhika masa and Guru/Shukra Asta prohibited [MC, Dharmasindhu per DP-G].
       */
      griha_pravesh: {
        name: "Griha Pravesh",
        nakshatras: [3, 4, 11, 13, 16, 20, 25, 26],
        tithis: [1, 2, 4, 6, 9, 10, 11, 12, 16, 17, 19, 21, 24],
        varas: [1, 3, 4, 5, 6],
        avoidKaranas: ["Vishti", "Shakuni", "Chatushpada", "Naga", "Kimstughna"],
        avoidYogas: [12, 26],
        avoidSunRashis: [8, 11],
        allowedAmantaMasas: [10, 11, 1, 2, 7, 8],
        avoidAdhikaMasa: true,
        avoidChaturmas: false,
        avoidCombustion: true,
        sources: ["Muhurta Chintamani (Griha-pravesha prakarana)", "drikpanchang.com griha pravesh notes"]
      },
      /**
       * Vehicle purchase.
       * - Nakshatras [DP-V][SP-V]: Chara (Punarvasu, Swati, Shravana, Dhanishta,
       *   Shatabhisha), Kshipra/Laghu (Ashwini, Pushya, Hasta) and Mridu
       *   (Mrigashira, Chitra, Anuradha, Revati).
       * - Tithis [SP-V]: avoid Rikta and Amavasya.
       * - Vara [SP-V, DP-V list behaviour]: avoid Tuesday and Saturday.
       * - Karana: Vishti avoided (general rule for auspicious work).
       */
      vehicle_purchase: {
        name: "Vehicle Purchase",
        nakshatras: [0, 4, 6, 7, 12, 13, 14, 16, 21, 22, 23, 26],
        tithis: without(ALL_TITHIS, [...RIKTA, AMAVASYA]),
        varas: [0, 1, 3, 4, 5],
        avoidKaranas: ["Vishti"],
        avoidAdhikaMasa: false,
        sources: ["drikpanchang.com vehicle purchase notes", "shubhpanchang.com vehicle purchase rules"]
      },
      /**
       * Property / land purchase or registration.
       * - Vara [DP-P]: Thursday and Friday.
       * - Nakshatras [DP-P published 2026 list]: Mrigashira, Punarvasu, Ashlesha,
       *   Magha, Purva Phalguni, Vishakha, Anuradha, Mula, Purva Ashadha,
       *   Purva Bhadrapada, Revati.
       * - No tithi restriction (DP-P performs weekday + nakshatra shuddhi only).
       * - Karana: Vishti avoided (general rule for auspicious work).
       */
      property_purchase: {
        name: "Property Purchase",
        nakshatras: [4, 6, 8, 9, 10, 15, 16, 18, 19, 24, 26],
        varas: [4, 5],
        avoidKaranas: ["Vishti"],
        avoidAdhikaMasa: false,
        sources: ["drikpanchang.com property purchase notes"]
      }
    };
    function bothPakshas(...days) {
      return [...days.map((d) => d - 1), ...days.map((d) => d + 14)];
    }
    var namingStars = [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26];
    var educationTithis = bothPakshas(2, 3, 5, 6, 10, 11, 12);
    var educationStars = [...namingStars, 5, 8, 10, 18, 19, 24];
    var sanskara = "https://www.drikpanchang.com/shubh-dates/sanskara";
    var bestAstro = "https://api.bestastroapi.in/v1/muhurta/purposes";
    exports.MUHURTA_RULES = {
      /**
       * Vivah, Drik style [DP-VC][DP-N][DP-Y]: nakshatra, yoga and karana shuddhi
       * only — Drik explicitly ignores weekday and tithi.
       * - Nakshatras: the classical 11 (Rohini, Mrigashira, Magha, Uttara Phalguni,
       *   Hasta, Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada, Revati).
       * - Yogas: the 9 prohibited yogas, whole span (Drik notes only their visha
       *   ghatis are malefic, but whole-yoga exclusion matches its lists better).
       * - Karanas: Vishti and the four fixed karanas (Shakuni, Chatushpada, Naga,
       *   Kimstughna) — Drik's 2025-05-27 window starts exactly when Kimstughna ends.
       * - Gandanta padas (Raman): Magha 1, Mula 1, Revati 4 are excluded; this
       *   removes 10 false positives over 2025–2027 without losing any Drik date.
       * - Solar months: Sun in Mesha, Vrishabha, Mithuna, Tula, Vrischika, Makara,
       *   Kumbha (Drik lists dates in Tula after Prabodhini Ekadashi, e.g. 2025-11-02).
       * - Adhika masa, Chaturmas and Guru/Shukra Asta (heliacal visibility, plus
       *   3 days of Vriddhatva before setting and Shishutva after rising) prohibited.
       * - Windows ≥ 5 minutes; Rahu Kalam is not removed. Lagna shuddhi, Holashtak,
       *   Singhasta Guru and Panchaka are not checked (as on Drik's list page).
       */
      vivah: {
        name: "Vivah",
        nakshatras: [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26],
        avoidKaranas: ["Vishti", "Shakuni", "Chatushpada", "Naga", "Kimstughna"],
        avoidYogas: [0, 5, 8, 9, 12, 14, 16, 18, 26],
        avoidNakshatraPadas: [[9, 1], [18, 1], [26, 4]],
        allowedSunRashis: [0, 1, 2, 6, 7, 9, 10],
        avoidAdhikaMasa: true,
        avoidChaturmas: true,
        avoidCombustion: true,
        astaMethod: "visibility",
        astaBufferDays: 3,
        minDurationMinutes: 5,
        excludeRahuKalam: false,
        sources: ["drikpanchang.com shubh marriage dates (Panchang Shuddhi)", "drikpanchang.com choosing auspicious marriage date"]
      },
      /**
       * Griha Pravesh, Drik style [DP-G]: "Nakshatra, Weekday, Tithi and Lunar
       * Month Shuddhi" only — no yoga/karana check, no Kharmas.
       * - Nakshatras: Rohini, Mrigashira, Uttara Phalguni, Chitra, Anuradha,
       *   Uttara Ashadha, Uttara Bhadrapada, Revati.
       * - Weekdays: Monday, Wednesday, Thursday, Friday, Saturday.
       * - Tithis: Shukla Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi,
       *   Trayodashi; Krishna Pratipada, Dwitiya, Tritiya, Panchami, Saptami,
       *   Dashami, Ekadashi. Fitted to Drik's lists: Krishna Pratipada and Ekadashi
       *   are listed (2025-03-14, 2026-12-04), Shukla and Krishna Dwadashi are
       *   rejected (2025-06-07, 2026-04-27 "Prohibited Tithi").
       * - Amanta months: Magha, Phalguna, Vaishakha, Jyeshtha, Kartika, Margashirsha.
       * - Adhika masa and Guru/Shukra Asta (visibility + 3-day buffers) prohibited.
       * - Windows ≥ 5 minutes; Rahu Kalam is not removed.
       */
      griha_pravesh: {
        name: "Griha Pravesh",
        nakshatras: [3, 4, 11, 13, 16, 20, 25, 26],
        tithis: [1, 2, 4, 6, 9, 10, 12, 15, 16, 17, 19, 21, 24, 25],
        varas: [1, 3, 4, 5, 6],
        avoidKaranas: [],
        allowedAmantaMasas: [10, 11, 1, 2, 7, 8],
        avoidAdhikaMasa: true,
        avoidChaturmas: false,
        avoidCombustion: true,
        astaMethod: "visibility",
        astaBufferDays: 3,
        minDurationMinutes: 5,
        excludeRahuKalam: false,
        sources: ["drikpanchang.com griha pravesh dates (Panchang Shuddhi)"]
      },
      // [DP-V] Stars and tithis observed inside published 2026–27 windows, not
      // adjacent labels. Drik advises avoiding Rahu separately from its list.
      vehicle_purchase: {
        name: "Vehicle Purchase",
        nakshatras: [3, 4, 6, 7, 12, 13, 14, 16, 21, 22, 23, 26],
        tithis: [2, 4, 5, 7, 9, 10, 12, 14, 15, 17, 19, 20, 22, 24, 25, 27],
        varas: [0, 1, 3, 4, 5],
        avoidKaranas: [],
        minDurationMinutes: 5,
        excludeRahuKalam: false,
        latestStartHour: 21,
        avoidPitruPaksha: true,
        sources: ["drikpanchang.com vehicle purchase notes and New Delhi 2026\u201327 lists"]
      },
      property_purchase: {
        ...exports.CLASSICAL_MUHURTA_RULES.property_purchase,
        avoidAdhikaMasa: true,
        avoidKaranas: [],
        minDurationMinutes: 5,
        excludeRahuKalam: false
      },
      // Calendar candidates only: no birth chart, age or family-specific checks.
      mundan: {
        name: "Mundan",
        varas: [1, 3, 4, 5],
        nakshatras: [0, 4, 6, 7, 12, 13, 14, 17, 21, 22, 23, 26],
        tithis: bothPakshas(2, 3, 5, 7, 10, 11, 13),
        allowedSunRashis: [9, 10, 0, 1, 2],
        daylightOnly: true,
        avoidSankranti: true,
        avoidEclipse: true,
        avoidCombustion: true,
        astaMethod: "visibility",
        astaBufferDays: 3,
        sources: [`${sanskara}/mundana/mundana-dates-with-muhurat.html`]
      },
      namkaran: {
        name: "Namkaran (delayed)",
        varas: [1, 3, 4, 5],
        nakshatras: [...namingStars],
        tithis: bothPakshas(1, 2, 3, 5, 7, 10, 11, 12, 13),
        avoidSankranti: true,
        avoidEclipse: true,
        sources: [`${sanskara}/namakarana/namakarana-dates-with-muhurat.html`]
      },
      annaprashan: {
        name: "Annaprashan",
        varas: [1, 3, 4, 5],
        nakshatras: [...namingStars],
        tithis: [...bothPakshas(2, 3, 5, 7, 10, 13), 14],
        sources: [`${sanskara}/annaprashana/annaprashana-dates-with-muhurat.html`]
      },
      vidyarambha: {
        name: "Vidyarambha",
        varas: [0, 3, 4, 5],
        nakshatras: [...educationStars],
        tithis: [...educationTithis],
        sources: [`${sanskara}/education/vidyarambha/vidyarambha-dates-with-muhurat.html`]
      },
      akshararambha: {
        name: "Akshararambha",
        varas: [1, 3, 4, 5],
        nakshatras: [0, 5, 6, 7, 12, 13, 14, 16, 21, 26],
        tithis: [...educationTithis],
        allowedSunRashis: [9, 10, 11, 0, 1, 2],
        sources: [`${sanskara}/education/akshararambha/akshararambha-dates-with-muhurat.html`]
      },
      upanayana: {
        name: "Upanayana",
        varas: [0, 1, 3, 4, 5],
        nakshatras: [...educationStars],
        tithis: [1, 2, 4, 9, 10, 11, 16, 17, 19],
        allowedSunRashis: [9, 10, 11, 0, 1, 2],
        avoidChaturmas: true,
        avoidCombustion: true,
        astaMethod: "visibility",
        avoidEclipse: true,
        avoidSankranti: true,
        morningOnly: "firstThird",
        avoidDailyDoshas: true,
        sources: [`${sanskara}/upanayana/upanayana-dates-with-muhurat.html`]
      },
      karnavedha: {
        name: "Karnavedha",
        varas: [1, 3, 4, 5],
        // Abhijit spans Uttara Ashadha pada 4 and the beginning of eligible Shravana.
        nakshatras: [0, 4, 6, 7, 12, 13, 16, 20, 21, 22, 26],
        avoidNakshatraPadas: [[20, 1], [20, 2], [20, 3]],
        tithis: without(ALL_TITHIS, [...RIKTA, AMAVASYA]),
        avoidSunRashis: [8, 11],
        avoidChaturmas: true,
        morningOnly: "firstHalf",
        sources: [`${sanskara}/karnavedha/karnavedha-dates-with-muhurat.html`]
      },
      // The default profile uses BestAstroAPI's published purpose tables for these two activities.
      business: {
        name: "Business Opening (BestAstroAPI)",
        varas: [3, 4, 5],
        nakshatras: [0, 3, 7, 11, 12, 13, 16, 20, 25, 26],
        tithis: bothPakshas(2, 3, 5, 6, 7, 10, 11, 12, 13),
        avoidDailyDoshas: true,
        sources: [bestAstro]
      },
      travel: {
        name: "Travel (BestAstroAPI)",
        varas: [1, 3, 4, 5],
        nakshatras: [0, 4, 6, 7, 12, 16, 21, 22, 26],
        tithis: bothPakshas(2, 3, 5, 7, 10, 11, 13),
        avoidDailyDoshas: true,
        sources: [bestAstro, "B.V. Raman, Muhurtha, Journeys (direction advisory)"]
      }
    };
    exports.MUHURTA_RULE_SETS = {
      drik: exports.MUHURTA_RULES,
      classical: exports.CLASSICAL_MUHURTA_RULES
    };
    var VEDIC_RASHI = [
      "Mesha",
      "Vrishabha",
      "Mithuna",
      "Karka",
      "Simha",
      "Kanya",
      "Tula",
      "Vrischika",
      "Dhanu",
      "Makara",
      "Kumbha",
      "Meena"
    ];
    var MS_PER_MIN = 6e4;
    var MS_PER_DAY = 864e5;
    function tithiLabel(i) {
      return `${i < 15 ? "Shukla" : "Krishna"} ${tithis_1.tithiNames[i]}`;
    }
    function pad(n) {
      return n < 10 ? `0${n}` : `${n}`;
    }
    function localDateKey(utcMidnightOfLocalDay) {
      return new Date(utcMidnightOfLocalDay).toISOString().split("T")[0];
    }
    function localTime(d, tz) {
      const l = new Date(d.getTime() + tz * MS_PER_MIN);
      return `${pad(l.getUTCHours())}:${pad(l.getUTCMinutes())}`;
    }
    function angularDistance(a, b) {
      const d = Math.abs(((a - b) % 360 + 360) % 360);
      return d > 180 ? 360 - d : d;
    }
    function inChaturmas(p) {
      const m = p.masa.index;
      if (m === 4 || m === 5 || m === 6)
        return true;
      if (m !== 3 && m !== 7 || !p.tithis.length)
        return false;
      const sunrise = p.tithis[0].startTime.getTime();
      const nextSunrise = p.tithis[p.tithis.length - 1].endTime.getTime();
      const mid = elongationTime(126, sunrise);
      return m === 3 ? mid < nextSunrise : mid >= sunrise;
    }
    function elongationTime(target, t0) {
      let t = t0 + (target - elongation(t0)) / 12.19 * MS_PER_DAY;
      for (let i = 0; i < 4; i++) {
        const off = (elongation(t) - target + 540) % 360 - 180;
        if (Math.abs(off) < 1e-4)
          break;
        const rate = (elongation(t + 36e5) - elongation(t) + 360) % 360 / 36e5;
        if (!rate)
          break;
        t -= off / rate;
      }
      return t;
    }
    function find(spans, t) {
      for (const s of spans)
        if (t >= s.start && t < s.end)
          return s.value;
      return void 0;
    }
    function resolveRule(activity, ruleSet = "drik") {
      if (typeof activity === "string") {
        const set = exports.MUHURTA_RULE_SETS[ruleSet];
        if (!set)
          throw new Error(`Unknown muhurta rule set: ${ruleSet}`);
        const r = set[activity];
        if (!r)
          throw new Error(`Unknown muhurta activity: ${activity} for rule set ${ruleSet}`);
        return r;
      }
      if (!activity || typeof activity !== "object")
        throw new Error("Invalid muhurta activity/rule.");
      return activity;
    }
    var ASTA_PLANETS = [
      { planet: "venus", name: "Shukra" },
      { planet: "jupiter", name: "Guru" }
    ];
    function buildAstaBlocks(first, last, observer, days, buffer) {
      const blocked = /* @__PURE__ */ new Map();
      const hinduDay = (t) => {
        let key = days.keyOf(new Date(t));
        const sr = (0, astronomy_engine_1.SearchRiseSet)(astronomy_engine_1.Body.Sun, observer, 1, (0, astronomy_engine_1.MakeTime)(new Date(days.startOf(key))), 1);
        if (sr && t < sr.date.getTime())
          key = days.shift(key, -1);
        return key;
      };
      for (const { planet, name } of ASTA_PLANETS) {
        const periods = (0, asta_1.findAstaPeriods)(planet, new Date(days.startOf(first) - 10 * MS_PER_DAY), new Date(days.startOf(last) + 11 * MS_PER_DAY), observer);
        for (const per of periods) {
          const sDay = hinduDay(per.start.getTime());
          const eDay = hinduDay(per.end.getTime());
          const end = days.shift(eDay, buffer);
          for (let d = days.shift(sDay, -buffer); d <= end; d = days.shift(d, 1)) {
            if (d < first || d > last || blocked.has(d))
              continue;
            const label = d < sDay ? `Vriddhatva ${name} (${name} sets ${localDateKey(sDay)})` : d > eDay ? `Shishutva ${name} (${name} rose ${localDateKey(eDay)})` : `${name} Tara Asta`;
            blocked.set(d, label);
          }
        }
      }
      return blocked;
    }
    function civilDays(timezoneOffset, timeZone) {
      if (timeZone !== void 0) {
        const tz = timeZone;
        const ymd = (key) => {
          const d = new Date(key);
          return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
        };
        const offsets = /* @__PURE__ */ new Map();
        return {
          keyOf: (d) => {
            const c = (0, timezone_1.getCivilDay)(tz, d);
            return (0, timezone_1.utcMs)(c.year, c.month, c.day);
          },
          shift(key, count) {
            for (let i = 0; i < Math.abs(count); i++) {
              const instant = count > 0 ? this.startOf(key + MS_PER_DAY) : this.startOf(key) - 1;
              key = this.keyOf(new Date(instant));
            }
            return key;
          },
          startOf: (key) => (0, timezone_1.zonedTimeToUtc)(ymd(key), tz).getTime(),
          atHour: (key, hour) => (0, timezone_1.zonedTimeToUtc)({ ...ymd(key), hour }, tz),
          offsetOf: (key) => {
            let o = offsets.get(key);
            if (o === void 0) {
              o = (0, timezone_1.getCivilDay)(tz, (0, timezone_1.zonedTimeToUtc)({ ...ymd(key), hour: 12 }, tz)).offset;
              offsets.set(key, o);
            }
            return o;
          },
          tzOptions: () => ({ timeZone: tz })
        };
      }
      const tzMs = timezoneOffset * MS_PER_MIN;
      return {
        keyOf: (d) => Math.floor((d.getTime() + tzMs) / MS_PER_DAY) * MS_PER_DAY,
        shift: (key, count) => key + count * MS_PER_DAY,
        startOf: (key) => key - tzMs,
        atHour: (key, hour) => new Date(key + hour * 36e5 - tzMs),
        offsetOf: () => timezoneOffset,
        tzOptions: () => ({ timezoneOffset })
      };
    }
    function checkDayLevel(rule, p, next, asta) {
      const reasons = [];
      const both = [p, next];
      if (rule.avoidSankranti && p.sunRashi.index !== next.sunRashi.index)
        return { ok: false, reasons: ["Sankranti"] };
      if (rule.avoidEclipse && p.sunrise && next.sunrise) {
        for (const day of both) {
          const visible = day.grahan?.visible;
          if (visible && visible.start < next.sunrise && visible.end > p.sunrise)
            return { ok: false, reasons: ["Eclipse"] };
        }
      }
      if (rule.avoidAdhikaMasa !== false) {
        if (both.some((x) => x.masa.isAdhika))
          return { ok: false, reasons: ["Adhika masa"] };
        reasons.push(`Lunar month ${p.masa.name} is not Adhika (leap) masa`);
      }
      if (rule.allowedAmantaMasas) {
        if (!both.every((x) => rule.allowedAmantaMasas.includes(x.masa.index))) {
          return { ok: false, reasons: ["Lunar month not allowed"] };
        }
        reasons.push(`Lunar month ${masa_1.masaNames[p.masa.index]} (amanta) is favourable for ${rule.name}`);
      }
      if (rule.allowedSunRashis) {
        if (!both.every((x) => rule.allowedSunRashis.includes(x.sunRashi.index))) {
          return { ok: false, reasons: ["Solar month not allowed"] };
        }
        reasons.push(`Sun in ${VEDIC_RASHI[p.sunRashi.index]} (solar month favourable for ${rule.name})`);
      }
      if (rule.avoidSunRashis) {
        if (both.some((x) => rule.avoidSunRashis.includes(x.sunRashi.index))) {
          return { ok: false, reasons: ["Prohibited solar month (e.g. Kharmas)"] };
        }
        const kharmas = rule.avoidSunRashis.includes(8) && rule.avoidSunRashis.includes(11);
        reasons.push(`Sun in ${VEDIC_RASHI[p.sunRashi.index]}${kharmas ? " \u2014 not Kharmas" : ""}`);
      }
      if (rule.avoidChaturmas) {
        if (inChaturmas(p))
          return { ok: false, reasons: ["Chaturmas"] };
        reasons.push("Outside Chaturmas");
      }
      if (rule.avoidCombustion && asta) {
        if (asta.blocked)
          return { ok: false, reasons: [asta.reason] };
        reasons.push(asta.reason);
      } else if (rule.avoidCombustion) {
        const orbs = rule.combustionOrbs ?? exports.DEFAULT_COMBUSTION_ORBS;
        const pp = p.planetaryPositions;
        const dj = angularDistance(pp.jupiter.longitude, pp.sun.longitude);
        const dv = angularDistance(pp.venus.longitude, pp.sun.longitude);
        const jCombust = pp.jupiter.isCombust ?? dj < orbs.jupiter;
        const vCombust = pp.venus.isCombust ?? dv < (pp.venus.isRetrograde ? orbs.venusRetrograde : orbs.venus);
        if (jCombust || vCombust)
          return { ok: false, reasons: ["Guru/Shukra Asta"] };
        reasons.push(`Jupiter and Venus are not combust (Sun\u2013Jupiter ${dj.toFixed(1)}\xB0, Sun\u2013Venus ${dv.toFixed(1)}\xB0)`);
      }
      return { ok: true, reasons };
    }
    var NAK_SPAN = 360 / 27;
    var PADA_SPAN = NAK_SPAN / 4;
    function moonSidereal(t) {
      const d = new Date(t);
      return (((0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon - (0, ayanamsa_1.getAyanamsa)(d)) % 360 + 360) % 360;
    }
    function padaAt(n, t) {
      let off = moonSidereal(t) - n * NAK_SPAN;
      if (off < -180)
        off += 360;
      return Math.min(4, Math.max(1, Math.floor(off / PADA_SPAN) + 1));
    }
    function padaBoundary(n, k, spanStart, spanEnd) {
      const target = n * NAK_SPAN + k * PADA_SPAN;
      const off = (t2) => (moonSidereal(t2) - target + 540) % 360 - 180;
      const fa = off(spanStart), fb = off(spanEnd);
      let t = fa === fb ? spanStart : spanStart + (spanEnd - spanStart) * (fa / (fa - fb));
      for (let i = 0; i < 3 && isFinite(t); i++) {
        const ft = off(t);
        const rate = (off(t + 36e5) - ft) / 36e5;
        if (!rate)
          break;
        t -= ft / rate;
      }
      return Math.round(t);
    }
    function elongation(t) {
      const d = new Date(t);
      const sun = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Sun, d, true)).elon;
      const moon = (0, astronomy_engine_1.Ecliptic)((0, astronomy_engine_1.GeoVector)(astronomy_engine_1.Body.Moon, d, true)).elon;
      return ((moon - sun) % 360 + 360) % 360;
    }
    function karanaSpans(tithis) {
      const out = [];
      const nameOf = (abs) => (0, karana_1.getKarana)(0, abs * 6 + 3);
      for (const t of tithis) {
        const target = t.value * 12 + 6;
        const off = (x) => (elongation(x) - target + 540) % 360 - 180;
        const fa = off(t.start), fb = off(t.end);
        if (fa < 0 && fb > 0) {
          let x = t.start + (t.end - t.start) * (fa / (fa - fb));
          for (let i = 0; i < 3; i++) {
            const fx = off(x);
            const rate = (off(x + 36e5) - fx) / 36e5;
            if (!rate)
              break;
            x -= fx / rate;
          }
          x = Math.min(t.end, Math.max(t.start, Math.round(x)));
          out.push({ value: nameOf(2 * t.value), start: t.start, end: x });
          out.push({ value: nameOf(2 * t.value + 1), start: x, end: t.end });
        } else {
          out.push({ value: nameOf(fb <= 0 ? 2 * t.value : 2 * t.value + 1), start: t.start, end: t.end });
        }
      }
      return out.filter((k) => k.end > k.start);
    }
    function computeWindows(rule, p, next, minMs, excludeRahu) {
      if (!p.tithis.length || !p.nakshatras.length)
        return [];
      if (rule.varas && !rule.varas.includes(p.vara))
        return [];
      const toSpans = (arr, val) => arr.map((x) => ({ value: val(x), start: x.startTime.getTime(), end: x.endTime.getTime() }));
      const tithis = toSpans(p.tithis, (x) => x.index);
      const naks = toSpans(p.nakshatras, (x) => x.index);
      const karanas = karanaSpans(tithis);
      const yogas = toSpans(p.yogas, (x) => x.index);
      const dayStart = tithis[0].start;
      const dayEnd = tithis[tithis.length - 1].end;
      let limit = dayEnd;
      if (rule.daylightOnly || rule.morningOnly) {
        if (!p.sunset)
          return [];
        const divisor = rule.morningOnly === "firstThird" ? 3 : rule.morningOnly === "firstHalf" ? 2 : 1;
        limit = dayStart + Math.floor((p.sunset.getTime() - dayStart) / divisor);
      }
      const blocked = [];
      if (rule.avoidDailyDoshas) {
        for (const w of [p.yamagandaKalam, p.gulikaKalam, ...p.durMuhurta ?? [], ...p.varjyam, ...next.varjyam]) {
          if (w && w.start.getTime() < dayEnd && w.end.getTime() > dayStart)
            blocked.push({ start: w.start.getTime(), end: w.end.getTime() });
        }
      }
      const bounds = /* @__PURE__ */ new Set([dayStart, dayEnd]);
      for (const s of [...tithis, ...naks, ...karanas, ...blocked, ...rule.avoidYogas ? yogas : []]) {
        if (s.start > dayStart && s.start < dayEnd)
          bounds.add(s.start);
        if (s.end > dayStart && s.end < dayEnd)
          bounds.add(s.end);
      }
      const avoidPadas = rule.avoidNakshatraPadas ?? [];
      if (avoidPadas.length) {
        for (const s of naks) {
          if (!avoidPadas.some(([n]) => n === s.value))
            continue;
          for (let k = 1; k <= 3; k++) {
            const t = padaBoundary(s.value, k, s.start, s.end);
            if (t > dayStart && t < dayEnd)
              bounds.add(t);
          }
        }
      }
      const pts = [...bounds].sort((a, b) => a - b);
      const avoidKaranas = rule.avoidKaranas ?? ["Vishti"];
      const good = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = Math.min(pts[i + 1], limit);
        if (b <= a)
          continue;
        const mid = (a + b) / 2;
        if (blocked.some((w) => mid >= w.start && mid < w.end))
          continue;
        const t = find(tithis, mid);
        const n = find(naks, mid);
        if (t === void 0 || n === void 0)
          continue;
        if (rule.avoidPitruPaksha && p.masa.index === 5 && t >= 15)
          continue;
        if (rule.tithis && !rule.tithis.includes(t))
          continue;
        if (rule.nakshatras && !rule.nakshatras.includes(n))
          continue;
        if (avoidPadas.length && avoidPadas.some(([an, ap]) => an === n && ap === padaAt(n, mid)))
          continue;
        const k = find(karanas, mid);
        if (k !== void 0 && avoidKaranas.includes(k))
          continue;
        if (rule.avoidYogas) {
          const y = find(yogas, mid);
          if (y !== void 0 && rule.avoidYogas.includes(y))
            continue;
        }
        const last = good[good.length - 1];
        if (last && last.end === a && last.tithi === t && last.nakshatra === n)
          last.end = b;
        else
          good.push({ start: a, end: b, tithi: t, nakshatra: n });
      }
      let pieces = good;
      if (excludeRahu && p.rahuKalamStart && p.rahuKalamEnd) {
        const rs = p.rahuKalamStart.getTime(), re = p.rahuKalamEnd.getTime();
        pieces = [];
        for (const w of good) {
          if (w.end <= rs || w.start >= re) {
            pieces.push(w);
            continue;
          }
          if (w.start < rs)
            pieces.push({ ...w, end: rs });
          if (w.end > re)
            pieces.push({ ...w, start: re });
        }
      }
      return pieces.filter((w) => w.end - w.start >= minMs).map((w) => ({ start: new Date(w.start), end: new Date(w.end), tithi: w.tithi, nakshatra: w.nakshatra }));
    }
    function findMuhurtaDates(options) {
      const { start, end, observer, timezoneOffset, timeZone } = options;
      if (!(start instanceof Date) || isNaN(start.getTime()) || !(end instanceof Date) || isNaN(end.getTime())) {
        throw new Error("findMuhurtaDates: start and end must be valid Dates.");
      }
      if (timezoneOffset === void 0 === (timeZone === void 0)) {
        throw new Error("findMuhurtaDates: provide exactly one of timezoneOffset (minutes east of UTC) or timeZone (IANA name).");
      }
      if (timezoneOffset !== void 0)
        (0, astro_utils_1.validateOffset)(timezoneOffset);
      if (timeZone !== void 0 && (typeof timeZone !== "string" || !(0, timezone_1.isValidTimeZone)(timeZone))) {
        throw new Error(`findMuhurtaDates: invalid timeZone '${String(timeZone)}'. Expected an IANA name such as 'Asia/Kolkata'.`);
      }
      const days = civilDays(timezoneOffset, timeZone);
      const rule = resolveRule(options.activity, options.ruleSet);
      const minMs = (options.minDurationMinutes ?? rule.minDurationMinutes ?? 30) * MS_PER_MIN;
      const excludeRahu = options.excludeRahuKalam ?? rule.excludeRahuKalam ?? true;
      const first = days.keyOf(start);
      const last = days.keyOf(end);
      const cache = /* @__PURE__ */ new Map();
      const panchangFor = (localMidnight) => {
        let p = cache.get(localMidnight);
        if (!p) {
          p = (0, panchangam_1.getPanchangam)(days.atHour(localMidnight, 12), observer, { ...days.tzOptions(localMidnight), calendarType: "amanta" });
          cache.set(localMidnight, p);
        }
        return p;
      };
      const visibilityAsta = !!rule.avoidCombustion && rule.astaMethod === "visibility";
      const buffer = Math.max(0, Math.floor(rule.astaBufferDays ?? 0));
      const astaBlocks = visibilityAsta && last >= first ? buildAstaBlocks(first, last, observer, days, buffer) : null;
      const astaOk = buffer ? `Guru and Shukra are visible (not Asta, nor within ${buffer} days of setting or rising)` : "Guru and Shukra are visible (not Asta)";
      const results = [];
      for (let day = first, nextDay; day <= last; day = nextDay) {
        nextDay = days.shift(day, 1);
        const p = panchangFor(day);
        cache.delete(day);
        if (rule.varas && !rule.varas.includes(p.vara))
          continue;
        const next = panchangFor(nextDay);
        const astaInfo = astaBlocks ? astaBlocks.has(day) ? { blocked: true, reason: astaBlocks.get(day) } : { blocked: false, reason: astaOk } : null;
        const dayCheck = checkDayLevel(rule, p, next, astaInfo);
        if (!dayCheck.ok)
          continue;
        const windows = computeWindows(rule, p, next, minMs, excludeRahu);
        if (rule.latestStartHour !== void 0) {
          const cutoff = days.atHour(day, rule.latestStartHour).getTime();
          const late = windows.findIndex((w, i) => w.start.getTime() > cutoff && (!i || windows[i - 1].end.getTime() !== w.start.getTime()));
          if (late >= 0)
            windows.length = late;
        }
        if (!windows.length)
          continue;
        const reasons = [];
        const naks = [...new Set(windows.map((w) => w.nakshatra))];
        const tithis = [...new Set(windows.map((w) => w.tithi))];
        for (const n of naks) {
          reasons.push(rule.nakshatras ? `Nakshatra ${nakshatras_1.nakshatraNames[n]} is favourable for ${rule.name}` : `Nakshatra ${nakshatras_1.nakshatraNames[n]} (no nakshatra restriction)`);
        }
        for (const t of tithis) {
          reasons.push(rule.tithis ? `Tithi ${tithiLabel(t)} is favourable for ${rule.name}` : `Tithi ${tithiLabel(t)} (no tithi restriction)`);
        }
        reasons.push(rule.varas ? `Vara ${vara_1.dayNames[p.vara]} is favourable for ${rule.name}` : `Vara ${vara_1.dayNames[p.vara]} (no weekday restriction)`);
        reasons.push(...dayCheck.reasons);
        if (rule.morningOnly)
          reasons.push(rule.morningOnly === "firstThird" ? "First third of daylight" : "First half of daylight");
        if (rule.avoidDailyDoshas)
          reasons.push("Excludes Yamaganda, Gulika, Dur Muhurta and Varjyam");
        if (options.activity === "travel")
          reasons.push(`Disha Shoola: ${p.dishaShoola.inauspiciousDirection} (direction not filtered)`);
        if (rule.daylightOnly)
          reasons.push("Daylight only");
        if (rule.latestStartHour !== void 0)
          reasons.push(`Continuous intervals start by ${rule.latestStartHour}:00 local time`);
        const avoidK = rule.avoidKaranas ?? ["Vishti"];
        if (avoidK.length)
          reasons.push(`Excludes karana ${avoidK.join(", ")}${avoidK.includes("Vishti") ? " (Bhadra)" : ""}`);
        if (rule.avoidYogas?.length) {
          reasons.push(`Excludes yoga ${rule.avoidYogas.map((y) => yogas_1.yogaNames[y]).join(", ")}`);
        }
        if (excludeRahu && p.rahuKalamStart && p.rahuKalamEnd) {
          const off = days.offsetOf(day);
          reasons.push(`Rahu Kalam ${localTime(p.rahuKalamStart, off)}\u2013${localTime(p.rahuKalamEnd, off)} excluded`);
        }
        results.push({ date: localDateKey(day), windows, reasons });
      }
      return results;
    }
  }
});

// node_modules/@ishubhamx/panchangam-js/dist/index.js
var require_dist = __commonJS({
  "node_modules/@ishubhamx/panchangam-js/dist/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getNodeLongitude = exports.getTrueNodeLongitude = exports.getMeanNodeLongitude = exports.FESTIVAL_KALA_RULES = exports.resolveObservanceProfile = exports.OBSERVANCE_PROFILES = exports.getRegisteredFestivalRules = exports.clearFestivalRules = exports.unregisterFestivalRule = exports.registerFestivalRule = exports.getCivilDayOffset = exports.getCivilDay = exports.zonedTimeToUtc = exports.getTimeZoneOffset = exports.isValidTimeZone = exports.ADHIKA_EKADASHI_NAMES = exports.EKADASHI_NAMES = exports.getUpcomingFestivals = exports.getEkadashiName = exports.getFestivalsByTithi = exports.getFestivals = exports.Observer = void 0;
    __exportStar(require_types(), exports);
    __exportStar(require_constants(), exports);
    __exportStar(require_calculations(), exports);
    __exportStar(require_ayanamsa2(), exports);
    __exportStar(require_panchangam(), exports);
    __exportStar(require_types2(), exports);
    var astronomy_engine_1 = require_astronomy();
    Object.defineProperty(exports, "Observer", { enumerable: true, get: function() {
      return astronomy_engine_1.Observer;
    } });
    __exportStar(require_kundli(), exports);
    __exportStar(require_types3(), exports);
    __exportStar(require_matching(), exports);
    __exportStar(require_types4(), exports);
    __exportStar(require_shoola(), exports);
    __exportStar(require_chandrashtama(), exports);
    __exportStar(require_tarabalam(), exports);
    __exportStar(require_festivals2(), exports);
    var festivals_1 = require_festivals();
    Object.defineProperty(exports, "getFestivals", { enumerable: true, get: function() {
      return festivals_1.getFestivals;
    } });
    Object.defineProperty(exports, "getFestivalsByTithi", { enumerable: true, get: function() {
      return festivals_1.getFestivalsByTithi;
    } });
    Object.defineProperty(exports, "getEkadashiName", { enumerable: true, get: function() {
      return festivals_1.getEkadashiName;
    } });
    Object.defineProperty(exports, "getUpcomingFestivals", { enumerable: true, get: function() {
      return festivals_1.getUpcomingFestivals;
    } });
    Object.defineProperty(exports, "EKADASHI_NAMES", { enumerable: true, get: function() {
      return festivals_1.EKADASHI_NAMES;
    } });
    __exportStar(require_udaya_tithi(), exports);
    var ekadashi_names_1 = require_ekadashi_names();
    Object.defineProperty(exports, "ADHIKA_EKADASHI_NAMES", { enumerable: true, get: function() {
      return ekadashi_names_1.ADHIKA_EKADASHI_NAMES;
    } });
    __exportStar(require_shraddha(), exports);
    __exportStar(require_kumbha(), exports);
    __exportStar(require_eclipse(), exports);
    __exportStar(require_search(), exports);
    __exportStar(require_i18n(), exports);
    var timezone_1 = require_timezone();
    Object.defineProperty(exports, "isValidTimeZone", { enumerable: true, get: function() {
      return timezone_1.isValidTimeZone;
    } });
    Object.defineProperty(exports, "getTimeZoneOffset", { enumerable: true, get: function() {
      return timezone_1.getTimeZoneOffset;
    } });
    Object.defineProperty(exports, "zonedTimeToUtc", { enumerable: true, get: function() {
      return timezone_1.zonedTimeToUtc;
    } });
    Object.defineProperty(exports, "getCivilDay", { enumerable: true, get: function() {
      return timezone_1.getCivilDay;
    } });
    Object.defineProperty(exports, "getCivilDayOffset", { enumerable: true, get: function() {
      return timezone_1.getCivilDayOffset;
    } });
    var custom_rules_1 = require_custom_rules();
    Object.defineProperty(exports, "registerFestivalRule", { enumerable: true, get: function() {
      return custom_rules_1.registerFestivalRule;
    } });
    Object.defineProperty(exports, "unregisterFestivalRule", { enumerable: true, get: function() {
      return custom_rules_1.unregisterFestivalRule;
    } });
    Object.defineProperty(exports, "clearFestivalRules", { enumerable: true, get: function() {
      return custom_rules_1.clearFestivalRules;
    } });
    Object.defineProperty(exports, "getRegisteredFestivalRules", { enumerable: true, get: function() {
      return custom_rules_1.getRegisteredFestivalRules;
    } });
    Object.defineProperty(exports, "OBSERVANCE_PROFILES", { enumerable: true, get: function() {
      return custom_rules_1.OBSERVANCE_PROFILES;
    } });
    Object.defineProperty(exports, "resolveObservanceProfile", { enumerable: true, get: function() {
      return custom_rules_1.resolveObservanceProfile;
    } });
    var festival_configs_1 = require_festival_configs();
    Object.defineProperty(exports, "FESTIVAL_KALA_RULES", { enumerable: true, get: function() {
      return festival_configs_1.FESTIVAL_KALA_RULES;
    } });
    var nodes_1 = require_nodes();
    Object.defineProperty(exports, "getMeanNodeLongitude", { enumerable: true, get: function() {
      return nodes_1.getMeanNodeLongitude;
    } });
    Object.defineProperty(exports, "getTrueNodeLongitude", { enumerable: true, get: function() {
      return nodes_1.getTrueNodeLongitude;
    } });
    Object.defineProperty(exports, "getNodeLongitude", { enumerable: true, get: function() {
      return nodes_1.getNodeLongitude;
    } });
    __exportStar(require_solar_calendar(), exports);
  }
});

// node_modules/myanmar-numbers/myanmar.numbers.js
var require_myanmar_numbers = __commonJS({
  "node_modules/myanmar-numbers/myanmar.numbers.js"(exports, module) {
    function myanmarNumbers(str, toLanguage) {
      str += "";
      toLanguage = (toLanguage || "en").toLowerCase();
      var replaceNumbers = function(txt) {
        var numbers = {
          // Myanmar and Shan numbers
          "\u0E50": 0,
          // Thai zero
          "\u101D": 0,
          // Myanmar letter "wa" sometimes used as zero
          "\u1040": 0,
          "\u1041": 1,
          "\u1042": 2,
          "\u1043": 3,
          "\u1044": 4,
          "\u1045": 5,
          "\u1046": 6,
          "\u1047": 7,
          "\u1048": 8,
          "\u1049": 9,
          "\u1090": 0,
          "\u1091": 1,
          "\u1092": 2,
          "\u1093": 3,
          "\u1094": 4,
          "\u1095": 5,
          "\u1096": 6,
          "\u1097": 7,
          "\u1098": 8,
          "\u1099": 9
        };
        var keys = Object.keys(numbers);
        if (toLanguage === "my") {
          for (var n = 2; n <= 11; n++) {
            var re = new RegExp(numbers[keys[n]] + "", "g");
            txt = txt.replace(re, keys[n]);
          }
        } else if (toLanguage === "shan") {
          var txt = myanmarNumbers(txt) + "";
          for (var n = 12; n < keys.length; n++) {
            var re = new RegExp(numbers[keys[n]] + "", "g");
            txt = txt.replace(re, keys[n]);
          }
        } else {
          for (var n = 0; n < keys.length; n++) {
            if (n === 1) {
              txt = txt.replace(/([၁၂၃၄၅၆၇၈၉])ဝ/g, "$10");
              txt = txt.replace(/ဝ([၁၂၃၄၅၆၇၈၉])/g, "0$1");
              while (txt.match(/ဝ(\d)/)) {
                txt = txt.replace(/ဝ(\d)/g, "0$1");
              }
              while (txt.match(/(\d)ဝ/)) {
                txt = txt.replace(/(\d)ဝ/g, "$10");
              }
            } else {
              var re = new RegExp(keys[n], "g");
              txt = txt.replace(re, numbers[keys[n]]);
            }
          }
        }
        return txt;
      };
      var getDateDivider = function(txt) {
        var dividers = [".", "/", "-"];
        for (var r = 0; r < dividers.length; r++) {
          var test = txt.split(dividers[r]);
          if (test.length === 3) {
            var day = test[0] * 1;
            var month = test[1] * 1;
            var year = test[2] * 1;
            if (day && month && year && !isNaN(day) && !isNaN(month) && !isNaN(year)) {
              if (day < 32 && month < 13 && year < 4e3) {
                return dividers[r];
              }
            }
          }
        }
      };
      var numerals = replaceNumbers(str);
      if (isNaN(1 * numerals)) {
        if ((toLanguage === "my" || toLanguage === "shan") && isNaN(1 * str)) {
          try {
            var d = new Date(str);
            if (isNaN(d * 1)) {
              throw "invalid date";
            }
            return replaceNumbers([d.getDate(), d.getMonth() + 1, d.getFullYear()].join("."));
          } catch (e) {
            return numerals;
          }
        } else {
          var dateDivider = getDateDivider(numerals);
          if (dateDivider) {
            var split = numerals.split(dateDivider);
            var rearranged = [split[1], split[0], split[2]].join(dateDivider);
            try {
              var d = new Date(rearranged);
              return d;
            } catch (e) {
              return numerals;
            }
          } else {
            return numerals;
          }
        }
      } else {
        return 1 * numerals;
      }
    }
    if (typeof module !== "undefined") {
      module.exports = myanmarNumbers;
    }
  }
});

// node_modules/myanmar-calendar/mc.js
var require_mc = __commonJS({
  "node_modules/myanmar-calendar/mc.js"(exports, module) {
    var myNumbers = require_myanmar_numbers();
    var months = ["LeapWaso", "Tagu", "Kason", "Nayon", "Waso", "Wagaung", "Tawthalin", "Thadingyut", "Tazaungmon", "Nadaw", "Pyatho", "Tabodwe", "Tabaung"];
    var monthsMM = ["\u1015\u101D\u102B\u1006\u102D\u102F", "\u1010\u1014\u103A\u1001\u1030\u1038", "\u1000\u1006\u102F\u1014\u103A", "\u1014\u101A\u102F\u1014\u103A", "\u101D\u102B\u1006\u102D\u102F", "\u101D\u102B\u1001\u1031\u102B\u1004\u103A", "\u1010\u1031\u102C\u103A\u101E\u101C\u1004\u103A\u1038", "\u101E\u102E\u1010\u1004\u103A\u1038\u1000\u103B\u103D\u1010\u103A", "\u1010\u1014\u103A\u1006\u1031\u102C\u1004\u103A\u1019\u102F\u1014\u103A\u1038", "\u1014\u1010\u103A\u1010\u1031\u102C\u103A", "\u1015\u103C\u102C\u101E\u102D\u102F", "\u1010\u1015\u102D\u102F\u1037\u1010\u103D\u1032", "\u1010\u1015\u1031\u102B\u1004\u103A\u1038"];
    var g_eras = [
      //-------------------------------------------------------------------------
      //The first era (the era of Myanmar kings: ME1216 and before)
      //Makaranta system 1 (ME 0 - 797)
      {
        "eid": 1.1,
        //era id
        "begin": -999,
        //beginning Myanmar year
        "end": 797,
        //ending Myanmar year
        "WO": -1.1,
        // watat offset to compensate
        "NM": -1,
        //number of months to find excess days
        "fme": [
          [205, 1],
          [246, 1],
          [471, 1],
          [572, -1],
          [651, 1],
          [653, 2],
          [656, 1],
          [672, 1],
          [729, 1],
          [767, -1]
        ],
        //exceptions for full moon days
        "wte": []
        //exceptions for watat years
      },
      //Makaranta system 2 (ME 798 - 1099)
      {
        "eid": 1.2,
        //era id
        "begin": 798,
        //beginning Myanmar year
        "end": 1099,
        //ending Myanmar year
        "WO": -1.1,
        // watat offset to compensate
        "NM": -1,
        //number of months to find excess days
        "fme": [
          [813, -1],
          [849, -1],
          [851, -1],
          [854, -1],
          [927, -1],
          [933, -1],
          [936, -1],
          [938, -1],
          [949, -1],
          [952, -1],
          [963, -1],
          [968, -1],
          [1039, -1]
        ],
        //exceptions for full moon days
        "wte": []
        //exceptions for watat years
      },
      //Thandeikta (ME 1100 - 1216)
      {
        "eid": 1.3,
        //era id
        "begin": 1100,
        //beginning Myanmar year
        "end": 1216,
        //ending Myanmar year
        "WO": -0.85,
        // watat offset to compensate
        "NM": -1,
        //number of months to find excess days
        "fme": [[1120, 1], [1126, -1], [1150, 1], [1172, -1], [1207, 1]],
        //exceptions for full moon days
        "wte": [[1201, 1], [1202, 0]]
        //exceptions for watat years
      },
      //---------------------------------------------------------
      //The second era (the era under British colony: 1217 ME - 1311 ME)
      {
        "eid": 2,
        //era id
        "begin": 1217,
        //beginning Myanmar year
        "end": 1311,
        //ending Myanmar year
        "WO": -1,
        // watat offset to compensate
        "NM": 4,
        //number of months to find excess days
        "fme": [[1234, 1], [1261, -1]],
        //exceptions for full moon days
        "wte": [[1263, 1], [1264, 0]]
        //exceptions for watat years
      },
      //---------------------------------------------------------
      //The third era (the era after Independence	1312 ME and after)
      {
        "eid": 3,
        //era id
        "begin": 1312,
        //beginning Myanmar year
        "end": 9999,
        //ending Myanmar year
        "WO": -0.5,
        // watat offset to compensate
        "NM": 8,
        //number of months to find excess days
        "fme": [[1377, 1]],
        //exceptions for full moon days
        "wte": [[1344, 1], [1345, 0]]
        //exceptions for watat years
      }
    ];
    function chk_watat(my) {
      for (var i = g_eras.length - 1; i > 0; i--) if (my >= g_eras[i].begin) break;
      var era2 = g_eras[i];
      var NM = era2.NM, WO = era2.WO;
      var SY = 1577917828 / 432e4;
      var LM = 1577917828 / 53433336;
      var MO = 1954168050623e-6;
      var TA = (SY / 12 - LM) * (12 - NM);
      var ed = SY * (my + 3739) % LM;
      if (ed < TA) ed += LM;
      var fm = Math.round(SY * my + MO - ed + 4.5 * LM + WO);
      var TW = 0, watat = 0;
      if (era2.eid >= 2) {
        TW = LM - (SY / 12 - LM) * NM;
        if (ed >= TW) watat = 1;
      } else {
        watat = (my * 7 + 2) % 19;
        if (watat < 0) watat += 19;
        watat = Math.floor(watat / 12);
      }
      i = bSearch(my, era2.wte);
      if (i >= 0) watat = era2.wte[i][1];
      if (watat) {
        i = bSearch(my, era2.fme);
        if (i >= 0) fm += era2.fme[i][1];
      }
      return { fm, watat };
    }
    function chk_my(my) {
      var yd = 0, y1, nd = 0, werr = 0, fm = 0;
      var y2 = chk_watat(my);
      var myt = y2.watat;
      do {
        yd++;
        y1 = chk_watat(my - yd);
      } while (y1.watat == 0 && yd < 3);
      if (myt) {
        nd = (y2.fm - y1.fm) % 354;
        myt = Math.floor(nd / 31) + 1;
        fm = y2.fm;
        if (nd != 30 && nd != 31) {
          werr = 1;
        }
      } else fm = y1.fm + 354 * yd;
      var tg1 = y1.fm + 354 * yd - 102;
      return { myt, tg1, fm, werr };
    }
    function j2m(jd) {
      var SY = 1577917828 / 432e4;
      var MO = 1954168050623e-6;
      var jdn, my, yo2, dd, myl2, mmt, a, b, c, e, f, mm, md, mml, mp, fd, wd;
      jdn = Math.round(jd);
      my = Math.floor((jdn - 0.5 - MO) / SY);
      yo2 = chk_my(my);
      dd = jdn - yo2.tg1 + 1;
      b = Math.floor(yo2.myt / 2);
      c = Math.floor(1 / (yo2.myt + 1));
      myl2 = 354 + (1 - c) * 30 + b;
      mmt = Math.floor((dd - 1) / myl2);
      dd -= mmt * myl2;
      a = Math.floor((dd + 423) / 512);
      mm = Math.floor((dd - b * a + c * a * 30 + 29.26) / 29.544);
      e = Math.floor((mm + 12) / 16);
      f = Math.floor((mm + 11) / 16);
      md = dd - Math.floor(29.544 * mm - 29.26) - b * e + c * f * 30;
      mm += f * 3 - e * 4;
      mml = 30 - mm % 2;
      if (mm == 3) mml += b;
      mp = Math.floor((md + 1) / 16) + Math.floor(md / 16) + Math.floor(md / mml);
      fd = md - 15 * Math.floor(md / 16);
      wd = (jdn + 2) % 7;
      return {
        my,
        myt: yo2.myt,
        myl: myl2,
        mm,
        mmt,
        mml,
        md,
        mp,
        fd,
        wd
      };
    }
    function m2j(my, mm, mmt, mp, fd) {
      var b, c, mml, m1, m2, md, dd;
      yo = chk_my(my);
      b = Math.floor(yo.myt / 2);
      c = yo.myt == 0;
      mml = 30 - mm % 2;
      if (mm == 3) mml += b;
      m1 = mp % 2;
      m2 = Math.floor(mp / 2);
      md = m1 * (15 + m2 * (mml - 15)) + (1 - m1) * (fd + 15 * m2);
      mm += 4 - Math.floor((mm + 15) / 16) * 4 + Math.floor((mm + 12) / 16);
      dd = md + Math.floor(29.544 * mm - 29.26) - c * Math.floor((mm + 11) / 16) * 30 + b * Math.floor((mm + 12) / 16);
      myl = 354 + (1 - c) * 30 + b;
      dd += mmt * myl;
      return dd + yo.tg1 - 1;
    }
    function j2w(jd, ct, SG) {
      ct = ct || 0;
      SG = SG || 2361222;
      var j, jf, y, m, d, h, n, s;
      if (ct == 2 || ct == 0 && jd < SG) {
        var b, c, f, e;
        j = Math.floor(jd + 0.5);
        jf = jd + 0.5 - j;
        b = j + 1524;
        c = Math.floor((b - 122.1) / 365.25);
        f = Math.floor(365.25 * c);
        e = Math.floor((b - f) / 30.6001);
        m = e > 13 ? e - 13 : e - 1;
        d = b - f - Math.floor(30.6001 * e);
        y = m < 3 ? c - 4715 : c - 4716;
      } else {
        j = Math.floor(jd + 0.5);
        jf = jd + 0.5 - j;
        j -= 1721119;
        y = Math.floor((4 * j - 1) / 146097);
        j = 4 * j - 1 - 146097 * y;
        d = Math.floor(j / 4);
        j = Math.floor((4 * d + 3) / 1461);
        d = 4 * d + 3 - 1461 * j;
        d = Math.floor((d + 4) / 4);
        m = Math.floor((5 * d - 3) / 153);
        d = 5 * d - 3 - 153 * m;
        d = Math.floor((d + 5) / 5);
        y = 100 * y + j;
        if (m < 10) {
          m += 3;
        } else {
          m -= 9;
          y = y + 1;
        }
      }
      jf *= 24;
      h = Math.floor(jf);
      jf = (jf - h) * 60;
      n = Math.floor(jf);
      s = (jf - n) * 60;
      return { y, m, d, h, n, s };
    }
    function w2j(y, m, d, ct, SG) {
      ct = ct || 0;
      SG = SG || 2361222;
      var a = Math.floor((14 - m) / 12);
      y = y + 4800 - a;
      m = m + 12 * a - 3;
      var jd = d + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4);
      if (ct == 1) jd = jd - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
      else if (ct == 2) jd = jd - 32083;
      else {
        jd = jd - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
        if (jd < SG) {
          jd = d + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
          if (jd > SG) jd = SG;
        }
      }
      return jd;
    }
    function bSearch(k, A) {
      var i = 0;
      var l = 0;
      var u = A.length - 1;
      while (u >= l) {
        i = Math.floor((l + u) / 2);
        if (A[i][0] > k) u = i - 1;
        else if (A[i][0] < k) l = i + 1;
        else return i;
      }
      return -1;
    }
    function toMyanmar(d, lang) {
      lang = lang || "mm";
      var dy = w2j(
        d.getFullYear(),
        d.getMonth() + 1,
        d.getDate()
      );
      var jsondat = j2m(dy);
      if (lang === "mm") {
        return myNumbers([jsondat.md, monthsMM[jsondat.mm], jsondat.my].join(" "), "my");
      } else {
        return [jsondat.md, months[jsondat.mm] + ",", jsondat.my].join(" ");
      }
    }
    function toGregorian(txt) {
      var parsed = myNumbers(txt).toLowerCase().replace(/,/g, "").replace(/\s+/g, " ").split(" ");
      if (isNaN(1 * parsed[0]) && !isNaN(1 * parsed[1])) {
        var switched = parsed[0];
        parsed[0] = parsed[1];
        parsed[1] = switched;
      }
      var pickMonth = -1;
      for (var i = 1; i < months.length; i++) {
        if (parsed[1] === months[i].toLowerCase() || parsed[1] === monthsMM[i]) {
          pickMonth = i;
          break;
        }
      }
      var jsondat = j2w(m2j(1 * parsed[2], pickMonth, 1, 0, 1 * parsed[0]));
      return new Date(jsondat.y, jsondat.m - 1, jsondat.d, 12);
    }
    module.exports = {
      toGregorian,
      toMyanmar,
      months: {
        en: months,
        mm: monthsMM
      }
    };
  }
});

// node_modules/astronomy-engine/esm/astronomy.js
/**
    @preserve

    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*/
/**
 * @fileoverview Astronomy calculation library for browser scripting and Node.js.
 * @author Don Cross <cosinekitty@gmail.com>
 * @license MIT
 */
var C_AUDAY = 173.1446326846693;
var KM_PER_AU = 14959787069098932e-8;
var DEG2RAD = 0.017453292519943295;
var HOUR2RAD = 0.26179938779914946;
var RAD2DEG = 57.29577951308232;
var RAD2HOUR = 3.819718634205488;
var DAYS_PER_TROPICAL_YEAR = 365.24217;
var J2000 = /* @__PURE__ */ new Date("2000-01-01T12:00:00Z");
var PI2 = 2 * Math.PI;
var ARC = 3600 * (180 / Math.PI);
var ASEC2RAD = 484813681109536e-20;
var ASEC180 = 180 * 60 * 60;
var ASEC360 = 2 * ASEC180;
var ANGVEL = 7292115e-11;
var AU_PER_PARSEC = ASEC180 / Math.PI;
var SUN_MAG_1AU = -0.17 - 5 * Math.log10(AU_PER_PARSEC);
var SECONDS_PER_DAY = 24 * 3600;
var MILLIS_PER_DAY = SECONDS_PER_DAY * 1e3;
var SOLAR_DAYS_PER_SIDEREAL_DAY = 0.9972695717592592;
var SUN_RADIUS_KM = 695700;
var SUN_RADIUS_AU = SUN_RADIUS_KM / KM_PER_AU;
var EARTH_FLATTENING = 0.996647180302104;
var EARTH_FLATTENING_SQUARED = EARTH_FLATTENING * EARTH_FLATTENING;
var EARTH_EQUATORIAL_RADIUS_KM = 6378.1366;
var EARTH_EQUATORIAL_RADIUS_AU = EARTH_EQUATORIAL_RADIUS_KM / KM_PER_AU;
var EARTH_POLAR_RADIUS_KM = EARTH_EQUATORIAL_RADIUS_KM * EARTH_FLATTENING;
var EARTH_MEAN_RADIUS_KM = 6371;
var EARTH_ATMOSPHERE_KM = 88;
var EARTH_ECLIPSE_RADIUS_KM = EARTH_MEAN_RADIUS_KM + EARTH_ATMOSPHERE_KM;
var MOON_EQUATORIAL_RADIUS_KM = 1738.1;
var MOON_EQUATORIAL_RADIUS_AU = MOON_EQUATORIAL_RADIUS_KM / KM_PER_AU;
var MOON_POLAR_RADIUS_KM = 1736;
var MOON_POLAR_RADIUS_AU = MOON_POLAR_RADIUS_KM / KM_PER_AU;
var REFRACTION_NEAR_HORIZON = 34 / 60;
var EARTH_MOON_MASS_RATIO = 81.30056;
var SUN_GM = 2959122082855911e-19;
var EARTH_GM = 8887692390113509e-25;
var JUPITER_GM = 2825345909524226e-22;
var SATURN_GM = 8459715185680659e-23;
var URANUS_GM = 1292024916781969e-23;
var NEPTUNE_GM = 1524358900784276e-23;
var MOON_GM = EARTH_GM / EARTH_MOON_MASS_RATIO;
function VerifyBoolean(b) {
  if (b !== true && b !== false) {
    console.trace();
    throw `Value is not boolean: ${b}`;
  }
  return b;
}
function VerifyNumber(x) {
  if (!Number.isFinite(x)) {
    console.trace();
    throw `Value is not a finite number: ${x}`;
  }
  return x;
}
function Frac(x) {
  return x - Math.floor(x);
}
var Body;
(function(Body2) {
  Body2["Sun"] = "Sun";
  Body2["Moon"] = "Moon";
  Body2["Mercury"] = "Mercury";
  Body2["Venus"] = "Venus";
  Body2["Earth"] = "Earth";
  Body2["Mars"] = "Mars";
  Body2["Jupiter"] = "Jupiter";
  Body2["Saturn"] = "Saturn";
  Body2["Uranus"] = "Uranus";
  Body2["Neptune"] = "Neptune";
  Body2["Pluto"] = "Pluto";
  Body2["SSB"] = "SSB";
  Body2["EMB"] = "EMB";
  Body2["Star1"] = "Star1";
  Body2["Star2"] = "Star2";
  Body2["Star3"] = "Star3";
  Body2["Star4"] = "Star4";
  Body2["Star5"] = "Star5";
  Body2["Star6"] = "Star6";
  Body2["Star7"] = "Star7";
  Body2["Star8"] = "Star8";
})(Body || (Body = {}));
var StarList = [
  Body.Star1,
  Body.Star2,
  Body.Star3,
  Body.Star4,
  Body.Star5,
  Body.Star6,
  Body.Star7,
  Body.Star8
];
var StarTable = [
  { ra: 0, dec: 0, dist: 0 },
  { ra: 0, dec: 0, dist: 0 },
  { ra: 0, dec: 0, dist: 0 },
  { ra: 0, dec: 0, dist: 0 },
  { ra: 0, dec: 0, dist: 0 },
  { ra: 0, dec: 0, dist: 0 },
  { ra: 0, dec: 0, dist: 0 },
  { ra: 0, dec: 0, dist: 0 }
];
function GetStar(body) {
  const index = StarList.indexOf(body);
  return index >= 0 ? StarTable[index] : null;
}
function UserDefinedStar(body) {
  const star = GetStar(body);
  return star && star.dist > 0 ? star : null;
}
var PrecessDirection;
(function(PrecessDirection2) {
  PrecessDirection2[PrecessDirection2["From2000"] = 0] = "From2000";
  PrecessDirection2[PrecessDirection2["Into2000"] = 1] = "Into2000";
})(PrecessDirection || (PrecessDirection = {}));
var vsop = {
  Mercury: [
    [
      [
        [4.40250710144, 0, 0],
        [0.40989414977, 1.48302034195, 26087.9031415742],
        [0.050462942, 4.47785489551, 52175.8062831484],
        [0.00855346844, 1.16520322459, 78263.70942472259],
        [0.00165590362, 4.11969163423, 104351.61256629678],
        [34561897e-11, 0.77930768443, 130439.51570787099],
        [7583476e-11, 3.71348404924, 156527.41884944518]
      ],
      [
        [26087.90313685529, 0, 0],
        [0.01131199811, 6.21874197797, 26087.9031415742],
        [0.00292242298, 3.04449355541, 52175.8062831484],
        [75775081e-11, 6.08568821653, 78263.70942472259],
        [19676525e-11, 2.80965111777, 104351.61256629678]
      ]
    ],
    [
      [
        [0.11737528961, 1.98357498767, 26087.9031415742],
        [0.02388076996, 5.03738959686, 52175.8062831484],
        [0.01222839532, 3.14159265359, 0],
        [0.0054325181, 1.79644363964, 78263.70942472259],
        [0.0012977877, 4.83232503958, 104351.61256629678],
        [31866927e-11, 1.58088495658, 130439.51570787099],
        [7963301e-11, 4.60972126127, 156527.41884944518]
      ],
      [
        [0.00274646065, 3.95008450011, 26087.9031415742],
        [99737713e-11, 3.14159265359, 0]
      ]
    ],
    [
      [
        [0.39528271651, 0, 0],
        [0.07834131818, 6.19233722598, 26087.9031415742],
        [0.00795525558, 2.95989690104, 52175.8062831484],
        [0.00121281764, 6.01064153797, 78263.70942472259],
        [21921969e-11, 2.77820093972, 104351.61256629678],
        [4354065e-11, 5.82894543774, 130439.51570787099]
      ],
      [
        [0.0021734774, 4.65617158665, 26087.9031415742],
        [44141826e-11, 1.42385544001, 52175.8062831484]
      ]
    ]
  ],
  Venus: [
    [
      [
        [3.17614666774, 0, 0],
        [0.01353968419, 5.59313319619, 10213.285546211],
        [89891645e-11, 5.30650047764, 20426.571092422],
        [5477194e-11, 4.41630661466, 7860.4193924392],
        [3455741e-11, 2.6996444782, 11790.6290886588],
        [2372061e-11, 2.99377542079, 3930.2096962196],
        [1317168e-11, 5.18668228402, 26.2983197998],
        [1664146e-11, 4.25018630147, 1577.3435424478],
        [1438387e-11, 4.15745084182, 9683.5945811164],
        [1200521e-11, 6.15357116043, 30639.856638633]
      ],
      [
        [10213.28554621638, 0, 0],
        [95617813e-11, 2.4640651111, 10213.285546211],
        [7787201e-11, 0.6247848222, 20426.571092422]
      ]
    ],
    [
      [
        [0.05923638472, 0.26702775812, 10213.285546211],
        [40107978e-11, 1.14737178112, 20426.571092422],
        [32814918e-11, 3.14159265359, 0]
      ],
      [
        [0.00287821243, 1.88964962838, 10213.285546211]
      ]
    ],
    [
      [
        [0.72334820891, 0, 0],
        [0.00489824182, 4.02151831717, 10213.285546211],
        [1658058e-11, 4.90206728031, 20426.571092422],
        [1378043e-11, 1.12846591367, 11790.6290886588],
        [1632096e-11, 2.84548795207, 7860.4193924392],
        [498395e-11, 2.58682193892, 9683.5945811164],
        [221985e-11, 2.01346696541, 19367.1891622328],
        [237454e-11, 2.55136053886, 15720.8387848784]
      ],
      [
        [34551041e-11, 0.89198706276, 10213.285546211]
      ]
    ]
  ],
  Earth: [
    [
      [
        [1.75347045673, 0, 0],
        [0.03341656453, 4.66925680415, 6283.0758499914],
        [34894275e-11, 4.62610242189, 12566.1516999828],
        [3417572e-11, 2.82886579754, 3.523118349],
        [3497056e-11, 2.74411783405, 5753.3848848968],
        [3135899e-11, 3.62767041756, 77713.7714681205],
        [2676218e-11, 4.41808345438, 7860.4193924392],
        [2342691e-11, 6.13516214446, 3930.2096962196],
        [1273165e-11, 2.03709657878, 529.6909650946],
        [1324294e-11, 0.74246341673, 11506.7697697936],
        [901854e-11, 2.04505446477, 26.2983197998],
        [1199167e-11, 1.10962946234, 1577.3435424478],
        [857223e-11, 3.50849152283, 398.1490034082],
        [779786e-11, 1.17882681962, 5223.6939198022],
        [99025e-10, 5.23268072088, 5884.9268465832],
        [753141e-11, 2.53339052847, 5507.5532386674],
        [505267e-11, 4.58292599973, 18849.2275499742],
        [492392e-11, 4.20505711826, 775.522611324],
        [356672e-11, 2.91954114478, 0.0673103028],
        [284125e-11, 1.89869240932, 796.2980068164],
        [242879e-11, 0.34481445893, 5486.777843175],
        [317087e-11, 5.84901948512, 11790.6290886588],
        [271112e-11, 0.31486255375, 10977.078804699],
        [206217e-11, 4.80646631478, 2544.3144198834],
        [205478e-11, 1.86953770281, 5573.1428014331],
        [202318e-11, 2.45767790232, 6069.7767545534],
        [126225e-11, 1.08295459501, 20.7753954924],
        [155516e-11, 0.83306084617, 213.299095438]
      ],
      [
        [6283.0758499914, 0, 0],
        [0.00206058863, 2.67823455808, 6283.0758499914],
        [4303419e-11, 2.63512233481, 12566.1516999828]
      ],
      [
        [8721859e-11, 1.07253635559, 6283.0758499914]
      ]
    ],
    [
      [],
      [
        [0.00227777722, 3.4137662053, 6283.0758499914],
        [3805678e-11, 3.37063423795, 12566.1516999828]
      ]
    ],
    [
      [
        [1.00013988784, 0, 0],
        [0.01670699632, 3.09846350258, 6283.0758499914],
        [13956024e-11, 3.05524609456, 12566.1516999828],
        [308372e-10, 5.19846674381, 77713.7714681205],
        [1628463e-11, 1.17387558054, 5753.3848848968],
        [1575572e-11, 2.84685214877, 7860.4193924392],
        [924799e-11, 5.45292236722, 11506.7697697936],
        [542439e-11, 4.56409151453, 3930.2096962196],
        [47211e-10, 3.66100022149, 5884.9268465832],
        [85831e-11, 1.27079125277, 161000.6857376741],
        [57056e-11, 2.01374292245, 83996.84731811189],
        [55736e-11, 5.2415979917, 71430.69561812909],
        [174844e-11, 3.01193636733, 18849.2275499742],
        [243181e-11, 4.2734953079, 11790.6290886588]
      ],
      [
        [0.00103018607, 1.10748968172, 6283.0758499914],
        [1721238e-11, 1.06442300386, 12566.1516999828]
      ],
      [
        [4359385e-11, 5.78455133808, 6283.0758499914]
      ]
    ]
  ],
  Mars: [
    [
      [
        [6.20347711581, 0, 0],
        [0.18656368093, 5.0503710027, 3340.6124266998],
        [0.01108216816, 5.40099836344, 6681.2248533996],
        [91798406e-11, 5.75478744667, 10021.8372800994],
        [27744987e-11, 5.97049513147, 3.523118349],
        [10610235e-11, 2.93958560338, 2281.2304965106],
        [12315897e-11, 0.84956094002, 2810.9214616052],
        [8926784e-11, 4.15697846427, 0.0172536522],
        [8715691e-11, 6.11005153139, 13362.4497067992],
        [6797556e-11, 0.36462229657, 398.1490034082],
        [7774872e-11, 3.33968761376, 5621.8429232104],
        [3575078e-11, 1.6618650571, 2544.3144198834],
        [4161108e-11, 0.22814971327, 2942.4634232916],
        [3075252e-11, 0.85696614132, 191.4482661116],
        [2628117e-11, 0.64806124465, 3337.0893083508],
        [2937546e-11, 6.07893711402, 0.0673103028],
        [2389414e-11, 5.03896442664, 796.2980068164],
        [2579844e-11, 0.02996736156, 3344.1355450488],
        [1528141e-11, 1.14979301996, 6151.533888305],
        [1798806e-11, 0.65634057445, 529.6909650946],
        [1264357e-11, 3.62275122593, 5092.1519581158],
        [1286228e-11, 3.06796065034, 2146.1654164752],
        [1546404e-11, 2.91579701718, 1751.539531416],
        [1024902e-11, 3.69334099279, 8962.4553499102],
        [891566e-11, 0.18293837498, 16703.062133499],
        [858759e-11, 2.4009381194, 2914.0142358238],
        [832715e-11, 2.46418619474, 3340.5951730476],
        [83272e-10, 4.49495782139, 3340.629680352],
        [712902e-11, 3.66335473479, 1059.3819301892],
        [748723e-11, 3.82248614017, 155.4203994342],
        [723861e-11, 0.67497311481, 3738.761430108],
        [635548e-11, 2.92182225127, 8432.7643848156],
        [655162e-11, 0.48864064125, 3127.3133312618],
        [550474e-11, 3.81001042328, 0.9803210682],
        [55275e-10, 4.47479317037, 1748.016413067],
        [425966e-11, 0.55364317304, 6283.0758499914],
        [415131e-11, 0.49662285038, 213.299095438],
        [472167e-11, 3.62547124025, 1194.4470102246],
        [306551e-11, 0.38052848348, 6684.7479717486],
        [312141e-11, 0.99853944405, 6677.7017350506],
        [293198e-11, 4.22131299634, 20.7753954924],
        [302375e-11, 4.48618007156, 3532.0606928114],
        [274027e-11, 0.54222167059, 3340.545116397],
        [281079e-11, 5.88163521788, 1349.8674096588],
        [231183e-11, 1.28242156993, 3870.3033917944],
        [283602e-11, 5.7688543494, 3149.1641605882],
        [236117e-11, 5.75503217933, 3333.498879699],
        [274033e-11, 0.13372524985, 3340.6797370026],
        [299395e-11, 2.78323740866, 6254.6266625236]
      ],
      [
        [3340.61242700512, 0, 0],
        [0.01457554523, 3.60433733236, 3340.6124266998],
        [0.00168414711, 3.92318567804, 6681.2248533996],
        [20622975e-11, 4.26108844583, 10021.8372800994],
        [3452392e-11, 4.7321039319, 3.523118349],
        [2586332e-11, 4.60670058555, 13362.4497067992],
        [841535e-11, 4.45864030426, 2281.2304965106]
      ],
      [
        [58152577e-11, 2.04961712429, 3340.6124266998],
        [13459579e-11, 2.45738706163, 6681.2248533996]
      ]
    ],
    [
      [
        [0.03197134986, 3.76832042431, 3340.6124266998],
        [0.00298033234, 4.10616996305, 6681.2248533996],
        [0.00289104742, 0, 0],
        [31365539e-11, 4.4465105309, 10021.8372800994],
        [34841e-9, 4.7881254926, 13362.4497067992]
      ],
      [
        [0.00217310991, 6.04472194776, 3340.6124266998],
        [20976948e-11, 3.14159265359, 0],
        [12834709e-11, 1.60810667915, 6681.2248533996]
      ]
    ],
    [
      [
        [1.53033488271, 0, 0],
        [0.1418495316, 3.47971283528, 3340.6124266998],
        [0.00660776362, 3.81783443019, 6681.2248533996],
        [46179117e-11, 4.15595316782, 10021.8372800994],
        [8109733e-11, 5.55958416318, 2810.9214616052],
        [7485318e-11, 1.77239078402, 5621.8429232104],
        [5523191e-11, 1.3643630377, 2281.2304965106],
        [382516e-10, 4.49407183687, 13362.4497067992],
        [2306537e-11, 0.09081579001, 2544.3144198834],
        [1999396e-11, 5.36059617709, 3337.0893083508],
        [2484394e-11, 4.9254563992, 2942.4634232916],
        [1960195e-11, 4.74249437639, 3344.1355450488],
        [1167119e-11, 2.11260868341, 5092.1519581158],
        [1102816e-11, 5.00908403998, 398.1490034082],
        [899066e-11, 4.40791133207, 529.6909650946],
        [992252e-11, 5.83861961952, 6151.533888305],
        [807354e-11, 2.10217065501, 1059.3819301892],
        [797915e-11, 3.44839203899, 796.2980068164],
        [740975e-11, 1.49906336885, 2146.1654164752]
      ],
      [
        [0.01107433345, 2.03250524857, 3340.6124266998],
        [0.00103175887, 2.37071847807, 6681.2248533996],
        [128772e-9, 0, 0],
        [1081588e-10, 2.70888095665, 10021.8372800994]
      ],
      [
        [44242249e-11, 0.47930604954, 3340.6124266998],
        [8138042e-11, 0.86998389204, 6681.2248533996]
      ]
    ]
  ],
  Jupiter: [
    [
      [
        [0.59954691494, 0, 0],
        [0.09695898719, 5.06191793158, 529.6909650946],
        [0.00573610142, 1.44406205629, 7.1135470008],
        [0.00306389205, 5.41734730184, 1059.3819301892],
        [97178296e-11, 4.14264726552, 632.7837393132],
        [72903078e-11, 3.64042916389, 522.5774180938],
        [64263975e-11, 3.41145165351, 103.0927742186],
        [39806064e-11, 2.29376740788, 419.4846438752],
        [38857767e-11, 1.27231755835, 316.3918696566],
        [27964629e-11, 1.7845459182, 536.8045120954],
        [1358973e-10, 5.7748104079, 1589.0728952838],
        [8246349e-11, 3.5822792584, 206.1855484372],
        [8768704e-11, 3.63000308199, 949.1756089698],
        [7368042e-11, 5.0810119427, 735.8765135318],
        [626315e-10, 0.02497628807, 213.299095438],
        [6114062e-11, 4.51319998626, 1162.4747044078],
        [4905396e-11, 1.32084470588, 110.2063212194],
        [5305285e-11, 1.30671216791, 14.2270940016],
        [5305441e-11, 4.18625634012, 1052.2683831884],
        [4647248e-11, 4.69958103684, 3.9321532631],
        [3045023e-11, 4.31676431084, 426.598190876],
        [2609999e-11, 1.56667394063, 846.0828347512],
        [2028191e-11, 1.06376530715, 3.1813937377],
        [1764763e-11, 2.14148655117, 1066.49547719],
        [1722972e-11, 3.88036268267, 1265.5674786264],
        [1920945e-11, 0.97168196472, 639.897286314],
        [1633223e-11, 3.58201833555, 515.463871093],
        [1431999e-11, 4.29685556046, 625.6701923124],
        [973272e-11, 4.09764549134, 95.9792272178]
      ],
      [
        [529.69096508814, 0, 0],
        [0.00489503243, 4.2208293947, 529.6909650946],
        [0.00228917222, 6.02646855621, 7.1135470008],
        [30099479e-11, 4.54540782858, 1059.3819301892],
        [2072092e-10, 5.45943156902, 522.5774180938],
        [12103653e-11, 0.16994816098, 536.8045120954],
        [6067987e-11, 4.42422292017, 103.0927742186],
        [5433968e-11, 3.98480737746, 419.4846438752],
        [4237744e-11, 5.89008707199, 14.2270940016]
      ],
      [
        [47233601e-11, 4.32148536482, 7.1135470008],
        [30649436e-11, 2.929777887, 529.6909650946],
        [14837605e-11, 3.14159265359, 0]
      ]
    ],
    [
      [
        [0.02268615702, 3.55852606721, 529.6909650946],
        [0.00109971634, 3.90809347197, 1059.3819301892],
        [0.00110090358, 0, 0],
        [8101428e-11, 3.60509572885, 522.5774180938],
        [6043996e-11, 4.25883108339, 1589.0728952838],
        [6437782e-11, 0.30627119215, 536.8045120954]
      ],
      [
        [78203446e-11, 1.52377859742, 529.6909650946]
      ]
    ],
    [
      [
        [5.20887429326, 0, 0],
        [0.25209327119, 3.49108639871, 529.6909650946],
        [0.00610599976, 3.84115365948, 1059.3819301892],
        [0.00282029458, 2.57419881293, 632.7837393132],
        [0.00187647346, 2.07590383214, 522.5774180938],
        [86792905e-11, 0.71001145545, 419.4846438752],
        [72062974e-11, 0.21465724607, 536.8045120954],
        [65517248e-11, 5.9799588479, 316.3918696566],
        [29134542e-11, 1.67759379655, 103.0927742186],
        [30135335e-11, 2.16132003734, 949.1756089698],
        [23453271e-11, 3.54023522184, 735.8765135318],
        [22283743e-11, 4.19362594399, 1589.0728952838],
        [23947298e-11, 0.2745803748, 7.1135470008],
        [13032614e-11, 2.96042965363, 1162.4747044078],
        [970336e-10, 1.90669633585, 206.1855484372],
        [12749023e-11, 2.71550286592, 1052.2683831884],
        [7057931e-11, 2.18184839926, 1265.5674786264],
        [6137703e-11, 6.26418240033, 846.0828347512],
        [2616976e-11, 2.00994012876, 1581.959348283]
      ],
      [
        [0.0127180152, 2.64937512894, 529.6909650946],
        [61661816e-11, 3.00076460387, 1059.3819301892],
        [53443713e-11, 3.89717383175, 522.5774180938],
        [31185171e-11, 4.88276958012, 536.8045120954],
        [41390269e-11, 0, 0]
      ]
    ]
  ],
  Saturn: [
    [
      [
        [0.87401354025, 0, 0],
        [0.11107659762, 3.96205090159, 213.299095438],
        [0.01414150957, 4.58581516874, 7.1135470008],
        [0.00398379389, 0.52112032699, 206.1855484372],
        [0.00350769243, 3.30329907896, 426.598190876],
        [0.00206816305, 0.24658372002, 103.0927742186],
        [792713e-9, 3.84007056878, 220.4126424388],
        [23990355e-11, 4.66976924553, 110.2063212194],
        [16573588e-11, 0.43719228296, 419.4846438752],
        [14906995e-11, 5.76903183869, 316.3918696566],
        [1582029e-10, 0.93809155235, 632.7837393132],
        [14609559e-11, 1.56518472, 3.9321532631],
        [13160301e-11, 4.44891291899, 14.2270940016],
        [15053543e-11, 2.71669915667, 639.897286314],
        [13005299e-11, 5.98119023644, 11.0457002639],
        [10725067e-11, 3.12939523827, 202.2533951741],
        [5863206e-11, 0.23656938524, 529.6909650946],
        [5227757e-11, 4.20783365759, 3.1813937377],
        [6126317e-11, 1.76328667907, 277.0349937414],
        [5019687e-11, 3.17787728405, 433.7117378768],
        [459255e-10, 0.61977744975, 199.0720014364],
        [4005867e-11, 2.24479718502, 63.7358983034],
        [2953796e-11, 0.98280366998, 95.9792272178],
        [387367e-10, 3.22283226966, 138.5174968707],
        [2461186e-11, 2.03163875071, 735.8765135318],
        [3269484e-11, 0.77492638211, 949.1756089698],
        [1758145e-11, 3.2658010994, 522.5774180938],
        [1640172e-11, 5.5050445305, 846.0828347512],
        [1391327e-11, 4.02333150505, 323.5054166574],
        [1580648e-11, 4.37265307169, 309.2783226558],
        [1123498e-11, 2.83726798446, 415.5524906121],
        [1017275e-11, 3.71700135395, 227.5261894396],
        [848642e-11, 3.1915017083, 209.3669421749]
      ],
      [
        [213.2990952169, 0, 0],
        [0.01297370862, 1.82834923978, 213.299095438],
        [0.00564345393, 2.88499717272, 7.1135470008],
        [93734369e-11, 1.06311793502, 426.598190876],
        [0.00107674962, 2.27769131009, 206.1855484372],
        [40244455e-11, 2.04108104671, 220.4126424388],
        [19941774e-11, 1.2795439047, 103.0927742186],
        [10511678e-11, 2.7488034213, 14.2270940016],
        [6416106e-11, 0.38238295041, 639.897286314],
        [4848994e-11, 2.43037610229, 419.4846438752],
        [4056892e-11, 2.92133209468, 110.2063212194],
        [3768635e-11, 3.6496533078, 3.9321532631]
      ],
      [
        [0.0011644133, 1.17988132879, 7.1135470008],
        [91841837e-11, 0.0732519584, 213.299095438],
        [36661728e-11, 0, 0],
        [15274496e-11, 4.06493179167, 206.1855484372]
      ]
    ],
    [
      [
        [0.04330678039, 3.60284428399, 213.299095438],
        [0.00240348302, 2.85238489373, 426.598190876],
        [84745939e-11, 0, 0],
        [30863357e-11, 3.48441504555, 220.4126424388],
        [34116062e-11, 0.57297307557, 206.1855484372],
        [1473407e-10, 2.11846596715, 639.897286314],
        [9916667e-11, 5.79003188904, 419.4846438752],
        [6993564e-11, 4.7360468972, 7.1135470008],
        [4807588e-11, 5.43305312061, 316.3918696566]
      ],
      [
        [0.00198927992, 4.93901017903, 213.299095438],
        [36947916e-11, 3.14159265359, 0],
        [17966989e-11, 0.5197943111, 426.598190876]
      ]
    ],
    [
      [
        [9.55758135486, 0, 0],
        [0.52921382865, 2.39226219573, 213.299095438],
        [0.01873679867, 5.2354960466, 206.1855484372],
        [0.01464663929, 1.64763042902, 426.598190876],
        [0.00821891141, 5.93520042303, 316.3918696566],
        [0.00547506923, 5.0153261898, 103.0927742186],
        [0.0037168465, 2.27114821115, 220.4126424388],
        [0.00361778765, 3.13904301847, 7.1135470008],
        [0.00140617506, 5.70406606781, 632.7837393132],
        [0.00108974848, 3.29313390175, 110.2063212194],
        [69006962e-11, 5.94099540992, 419.4846438752],
        [61053367e-11, 0.94037691801, 639.897286314],
        [48913294e-11, 1.55733638681, 202.2533951741],
        [34143772e-11, 0.19519102597, 277.0349937414],
        [32401773e-11, 5.47084567016, 949.1756089698],
        [20936596e-11, 0.46349251129, 735.8765135318],
        [9796004e-11, 5.20477537945, 1265.5674786264],
        [11993338e-11, 5.98050967385, 846.0828347512],
        [208393e-9, 1.52102476129, 433.7117378768],
        [15298404e-11, 3.0594381494, 529.6909650946],
        [6465823e-11, 0.17732249942, 1052.2683831884],
        [11380257e-11, 1.7310542704, 522.5774180938],
        [3419618e-11, 4.94550542171, 1581.959348283]
      ],
      [
        [0.0618298134, 0.2584351148, 213.299095438],
        [0.00506577242, 0.71114625261, 206.1855484372],
        [0.00341394029, 5.79635741658, 426.598190876],
        [0.00188491195, 0.47215589652, 220.4126424388],
        [0.00186261486, 3.14159265359, 0],
        [0.00143891146, 1.40744822888, 7.1135470008]
      ],
      [
        [0.00436902572, 4.78671677509, 213.299095438]
      ]
    ]
  ],
  Uranus: [
    [
      [
        [5.48129294297, 0, 0],
        [0.09260408234, 0.89106421507, 74.7815985673],
        [0.01504247898, 3.6271926092, 1.4844727083],
        [0.00365981674, 1.89962179044, 73.297125859],
        [0.00272328168, 3.35823706307, 149.5631971346],
        [70328461e-11, 5.39254450063, 63.7358983034],
        [68892678e-11, 6.09292483287, 76.2660712756],
        [61998615e-11, 2.26952066061, 2.9689454166],
        [61950719e-11, 2.85098872691, 11.0457002639],
        [2646877e-10, 3.14152083966, 71.8126531507],
        [25710476e-11, 6.11379840493, 454.9093665273],
        [2107885e-10, 4.36059339067, 148.0787244263],
        [17818647e-11, 1.74436930289, 36.6485629295],
        [14613507e-11, 4.73732166022, 3.9321532631],
        [11162509e-11, 5.8268179635, 224.3447957019],
        [1099791e-10, 0.48865004018, 138.5174968707],
        [9527478e-11, 2.95516862826, 35.1640902212],
        [7545601e-11, 5.236265824, 109.9456887885],
        [4220241e-11, 3.23328220918, 70.8494453042],
        [40519e-9, 2.277550173, 151.0476698429],
        [3354596e-11, 1.0654900738, 4.4534181249],
        [2926718e-11, 4.62903718891, 9.5612275556],
        [349034e-10, 5.48306144511, 146.594251718],
        [3144069e-11, 4.75199570434, 77.7505439839],
        [2922333e-11, 5.35235361027, 85.8272988312],
        [2272788e-11, 4.36600400036, 70.3281804424],
        [2051219e-11, 1.51773566586, 0.1118745846],
        [2148602e-11, 0.60745949945, 38.1330356378],
        [1991643e-11, 4.92437588682, 277.0349937414],
        [1376226e-11, 2.04283539351, 65.2203710117],
        [1666902e-11, 3.62744066769, 380.12776796],
        [1284107e-11, 3.11347961505, 202.2533951741],
        [1150429e-11, 0.93343589092, 3.1813937377],
        [1533221e-11, 2.58594681212, 52.6901980395],
        [1281604e-11, 0.54271272721, 222.8603229936],
        [1372139e-11, 4.19641530878, 111.4301614968],
        [1221029e-11, 0.1990065003, 108.4612160802],
        [946181e-11, 1.19253165736, 127.4717966068],
        [1150989e-11, 4.17898916639, 33.6796175129]
      ],
      [
        [74.7815986091, 0, 0],
        [0.00154332863, 5.24158770553, 74.7815985673],
        [24456474e-11, 1.71260334156, 1.4844727083],
        [9258442e-11, 0.4282973235, 11.0457002639],
        [8265977e-11, 1.50218091379, 63.7358983034],
        [915016e-10, 1.41213765216, 149.5631971346]
      ]
    ],
    [
      [
        [0.01346277648, 2.61877810547, 74.7815985673],
        [623414e-9, 5.08111189648, 149.5631971346],
        [61601196e-11, 3.14159265359, 0],
        [9963722e-11, 1.61603805646, 76.2660712756],
        [992616e-10, 0.57630380333, 73.297125859]
      ],
      [
        [34101978e-11, 0.01321929936, 74.7815985673]
      ]
    ],
    [
      [
        [19.21264847206, 0, 0],
        [0.88784984413, 5.60377527014, 74.7815985673],
        [0.03440836062, 0.32836099706, 73.297125859],
        [0.0205565386, 1.7829515933, 149.5631971346],
        [0.0064932241, 4.52247285911, 76.2660712756],
        [0.00602247865, 3.86003823674, 63.7358983034],
        [0.00496404167, 1.40139935333, 454.9093665273],
        [0.00338525369, 1.58002770318, 138.5174968707],
        [0.00243509114, 1.57086606044, 71.8126531507],
        [0.00190522303, 1.99809394714, 1.4844727083],
        [0.00161858838, 2.79137786799, 148.0787244263],
        [0.00143706183, 1.38368544947, 11.0457002639],
        [93192405e-11, 0.17437220467, 36.6485629295],
        [71424548e-11, 4.24509236074, 224.3447957019],
        [89806014e-11, 3.66105364565, 109.9456887885],
        [39009723e-11, 1.66971401684, 70.8494453042],
        [46677296e-11, 1.39976401694, 35.1640902212],
        [39025624e-11, 3.36234773834, 277.0349937414],
        [36755274e-11, 3.88649278513, 146.594251718],
        [30348723e-11, 0.70100838798, 151.0476698429],
        [29156413e-11, 3.180563367, 77.7505439839],
        [22637073e-11, 0.72518687029, 529.6909650946],
        [11959076e-11, 1.7504339214, 984.6003316219],
        [25620756e-11, 5.25656086672, 380.12776796]
      ],
      [
        [0.01479896629, 3.67205697578, 74.7815985673]
      ]
    ]
  ],
  Neptune: [
    [
      [
        [5.31188633046, 0, 0],
        [0.0179847553, 2.9010127389, 38.1330356378],
        [0.01019727652, 0.48580922867, 1.4844727083],
        [0.00124531845, 4.83008090676, 36.6485629295],
        [42064466e-11, 5.41054993053, 2.9689454166],
        [37714584e-11, 6.09221808686, 35.1640902212],
        [33784738e-11, 1.24488874087, 76.2660712756],
        [16482741e-11, 7727998e-11, 491.5579294568],
        [9198584e-11, 4.93747051954, 39.6175083461],
        [899425e-10, 0.27462171806, 175.1660598002]
      ],
      [
        [38.13303563957, 0, 0],
        [16604172e-11, 4.86323329249, 1.4844727083],
        [15744045e-11, 2.27887427527, 38.1330356378]
      ]
    ],
    [
      [
        [0.03088622933, 1.44104372644, 38.1330356378],
        [27780087e-11, 5.91271884599, 76.2660712756],
        [27623609e-11, 0, 0],
        [15355489e-11, 2.52123799551, 36.6485629295],
        [15448133e-11, 3.50877079215, 39.6175083461]
      ]
    ],
    [
      [
        [30.07013205828, 0, 0],
        [0.27062259632, 1.32999459377, 38.1330356378],
        [0.01691764014, 3.25186135653, 36.6485629295],
        [0.00807830553, 5.18592878704, 1.4844727083],
        [0.0053776051, 4.52113935896, 35.1640902212],
        [0.00495725141, 1.5710564165, 491.5579294568],
        [0.00274571975, 1.84552258866, 175.1660598002],
        [1201232e-10, 1.92059384991, 1021.2488945514],
        [0.00121801746, 5.79754470298, 76.2660712756],
        [0.00100896068, 0.3770272493, 73.297125859],
        [0.00135134092, 3.37220609835, 39.6175083461],
        [7571796e-11, 1.07149207335, 388.4651552382]
      ]
    ]
  ]
};
function DeltaT_EspenakMeeus(ut) {
  var u, u2, u3, u4, u5, u6, u7;
  const y = 2e3 + (ut - 14) / DAYS_PER_TROPICAL_YEAR;
  if (y < -500) {
    u = (y - 1820) / 100;
    return -20 + 32 * u * u;
  }
  if (y < 500) {
    u = y / 100;
    u2 = u * u;
    u3 = u * u2;
    u4 = u2 * u2;
    u5 = u2 * u3;
    u6 = u3 * u3;
    return 10583.6 - 1014.41 * u + 33.78311 * u2 - 5.952053 * u3 - 0.1798452 * u4 + 0.022174192 * u5 + 0.0090316521 * u6;
  }
  if (y < 1600) {
    u = (y - 1e3) / 100;
    u2 = u * u;
    u3 = u * u2;
    u4 = u2 * u2;
    u5 = u2 * u3;
    u6 = u3 * u3;
    return 1574.2 - 556.01 * u + 71.23472 * u2 + 0.319781 * u3 - 0.8503463 * u4 - 5050998e-9 * u5 + 0.0083572073 * u6;
  }
  if (y < 1700) {
    u = y - 1600;
    u2 = u * u;
    u3 = u * u2;
    return 120 - 0.9808 * u - 0.01532 * u2 + u3 / 7129;
  }
  if (y < 1800) {
    u = y - 1700;
    u2 = u * u;
    u3 = u * u2;
    u4 = u2 * u2;
    return 8.83 + 0.1603 * u - 59285e-7 * u2 + 13336e-8 * u3 - u4 / 1174e3;
  }
  if (y < 1860) {
    u = y - 1800;
    u2 = u * u;
    u3 = u * u2;
    u4 = u2 * u2;
    u5 = u2 * u3;
    u6 = u3 * u3;
    u7 = u3 * u4;
    return 13.72 - 0.332447 * u + 68612e-7 * u2 + 41116e-7 * u3 - 37436e-8 * u4 + 121272e-10 * u5 - 1699e-10 * u6 + 875e-12 * u7;
  }
  if (y < 1900) {
    u = y - 1860;
    u2 = u * u;
    u3 = u * u2;
    u4 = u2 * u2;
    u5 = u2 * u3;
    return 7.62 + 0.5737 * u - 0.251754 * u2 + 0.01680668 * u3 - 4473624e-10 * u4 + u5 / 233174;
  }
  if (y < 1920) {
    u = y - 1900;
    u2 = u * u;
    u3 = u * u2;
    u4 = u2 * u2;
    return -2.79 + 1.494119 * u - 0.0598939 * u2 + 61966e-7 * u3 - 197e-6 * u4;
  }
  if (y < 1941) {
    u = y - 1920;
    u2 = u * u;
    u3 = u * u2;
    return 21.2 + 0.84493 * u - 0.0761 * u2 + 20936e-7 * u3;
  }
  if (y < 1961) {
    u = y - 1950;
    u2 = u * u;
    u3 = u * u2;
    return 29.07 + 0.407 * u - u2 / 233 + u3 / 2547;
  }
  if (y < 1986) {
    u = y - 1975;
    u2 = u * u;
    u3 = u * u2;
    return 45.45 + 1.067 * u - u2 / 260 - u3 / 718;
  }
  if (y < 2005) {
    u = y - 2e3;
    u2 = u * u;
    u3 = u * u2;
    u4 = u2 * u2;
    u5 = u2 * u3;
    return 63.86 + 0.3345 * u - 0.060374 * u2 + 17275e-7 * u3 + 651814e-9 * u4 + 2373599e-11 * u5;
  }
  if (y < 2050) {
    u = y - 2e3;
    return 62.92 + 0.32217 * u + 5589e-6 * u * u;
  }
  if (y < 2150) {
    u = (y - 1820) / 100;
    return -20 + 32 * u * u - 0.5628 * (2150 - y);
  }
  u = (y - 1820) / 100;
  return -20 + 32 * u * u;
}
var DeltaT = DeltaT_EspenakMeeus;
function TerrestrialTime(ut) {
  return ut + DeltaT(ut) / 86400;
}
var AstroTime = class _AstroTime {
  /**
   * @param {FlexibleDateTime} date
   *      A JavaScript Date object, a numeric UTC value expressed in J2000 days, or another AstroTime object.
   */
  constructor(date) {
    if (date instanceof _AstroTime) {
      this.date = date.date;
      this.ut = date.ut;
      this.tt = date.tt;
      return;
    }
    const MillisPerDay = 1e3 * 3600 * 24;
    if (date instanceof Date && Number.isFinite(date.getTime())) {
      this.date = date;
      this.ut = (date.getTime() - J2000.getTime()) / MillisPerDay;
      this.tt = TerrestrialTime(this.ut);
      return;
    }
    if (Number.isFinite(date)) {
      this.date = new Date(J2000.getTime() + date * MillisPerDay);
      this.ut = date;
      this.tt = TerrestrialTime(this.ut);
      return;
    }
    throw "Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date.";
  }
  /**
   * @brief Creates an `AstroTime` value from a Terrestrial Time (TT) day value.
   *
   * This function can be used in rare cases where a time must be based
   * on Terrestrial Time (TT) rather than Universal Time (UT).
   * Most developers will want to invoke `new AstroTime(ut)` with a universal time
   * instead of this function, because usually time is based on civil time adjusted
   * by leap seconds to match the Earth's rotation, rather than the uniformly
   * flowing TT used to calculate solar system dynamics. In rare cases
   * where the caller already knows TT, this function is provided to create
   * an `AstroTime` value that can be passed to Astronomy Engine functions.
   *
   * @param {number} tt
   *      The number of days since the J2000 epoch as expressed in Terrestrial Time.
   *
   * @returns {AstroTime}
   *      An `AstroTime` object for the specified terrestrial time.
   */
  static FromTerrestrialTime(tt) {
    let time = new _AstroTime(tt);
    for (; ; ) {
      const err = tt - time.tt;
      if (Math.abs(err) < 1e-12)
        return time;
      time = time.AddDays(err);
    }
  }
  /**
   * Formats an `AstroTime` object as an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)
   * date/time string in UTC, to millisecond resolution.
   * Example: `2018-08-17T17:22:04.050Z`
   * @returns {string}
   */
  toString() {
    return this.date.toISOString();
  }
  /**
   * Returns a new `AstroTime` object adjusted by the floating point number of days.
   * Does NOT modify the original `AstroTime` object.
   *
   * @param {number} days
   *      The floating point number of days by which to adjust the given date and time.
   *      Positive values adjust the date toward the future, and
   *      negative values adjust the date toward the past.
   *
   * @returns {AstroTime}
   */
  AddDays(days) {
    return new _AstroTime(this.ut + days);
  }
};
function InterpolateTime(time1, time2, fraction) {
  return new AstroTime(time1.ut + fraction * (time2.ut - time1.ut));
}
function MakeTime(date) {
  if (date instanceof AstroTime) {
    return date;
  }
  return new AstroTime(date);
}
function iau2000b(time) {
  function mod(x) {
    return x % ASEC360 * ASEC2RAD;
  }
  const t = time.tt / 36525;
  const elp = mod(128710479305e-5 + t * 1295965810481e-4);
  const f = mod(335779.526232 + t * 17395272628478e-4);
  const d = mod(107226070369e-5 + t * 1602961601209e-3);
  const om = mod(450160.398036 - t * 69628905431e-4);
  let sarg = Math.sin(om);
  let carg = Math.cos(om);
  let dp = (-172064161 - 174666 * t) * sarg + 33386 * carg;
  let de = (92052331 + 9086 * t) * carg + 15377 * sarg;
  let arg = 2 * (f - d + om);
  sarg = Math.sin(arg);
  carg = Math.cos(arg);
  dp += (-13170906 - 1675 * t) * sarg - 13696 * carg;
  de += (5730336 - 3015 * t) * carg - 4587 * sarg;
  arg = 2 * (f + om);
  sarg = Math.sin(arg);
  carg = Math.cos(arg);
  dp += (-2276413 - 234 * t) * sarg + 2796 * carg;
  de += (978459 - 485 * t) * carg + 1374 * sarg;
  arg = 2 * om;
  sarg = Math.sin(arg);
  carg = Math.cos(arg);
  dp += (2074554 + 207 * t) * sarg - 698 * carg;
  de += (-897492 + 470 * t) * carg - 291 * sarg;
  sarg = Math.sin(elp);
  carg = Math.cos(elp);
  dp += (1475877 - 3633 * t) * sarg + 11817 * carg;
  de += (73871 - 184 * t) * carg - 1924 * sarg;
  return {
    dpsi: -135e-6 + dp * 1e-7,
    deps: 388e-6 + de * 1e-7
  };
}
function mean_obliq(time) {
  var t = time.tt / 36525;
  var asec = ((((-434e-10 * t - 576e-9) * t + 20034e-7) * t - 1831e-7) * t - 46.836769) * t + 84381.406;
  return asec / 3600;
}
var cache_e_tilt;
function e_tilt(time) {
  if (!cache_e_tilt || Math.abs(cache_e_tilt.tt - time.tt) > 1e-6) {
    const nut = iau2000b(time);
    const mean_ob = mean_obliq(time);
    const true_ob = mean_ob + nut.deps / 3600;
    cache_e_tilt = {
      tt: time.tt,
      dpsi: nut.dpsi,
      deps: nut.deps,
      ee: nut.dpsi * Math.cos(mean_ob * DEG2RAD) / 15,
      mobl: mean_ob,
      tobl: true_ob
    };
  }
  return cache_e_tilt;
}
function obl_ecl2equ_vec(oblDegrees, pos) {
  const obl = oblDegrees * DEG2RAD;
  const cos_obl = Math.cos(obl);
  const sin_obl = Math.sin(obl);
  return [
    pos[0],
    pos[1] * cos_obl - pos[2] * sin_obl,
    pos[1] * sin_obl + pos[2] * cos_obl
  ];
}
function ecl2equ_vec(time, pos) {
  return obl_ecl2equ_vec(mean_obliq(time), pos);
}
var CalcMoonCount = 0;
function CalcMoon(time) {
  ++CalcMoonCount;
  const T = time.tt / 36525;
  function DeclareArray1(xmin, xmax) {
    const array = [];
    let i;
    for (i = 0; i <= xmax - xmin; ++i) {
      array.push(0);
    }
    return { min: xmin, array };
  }
  function DeclareArray2(xmin, xmax, ymin, ymax) {
    const array = [];
    for (let i = 0; i <= xmax - xmin; ++i) {
      array.push(DeclareArray1(ymin, ymax));
    }
    return { min: xmin, array };
  }
  function ArrayGet2(a, x, y) {
    const m = a.array[x - a.min];
    return m.array[y - m.min];
  }
  function ArraySet2(a, x, y, v) {
    const m = a.array[x - a.min];
    m.array[y - m.min] = v;
  }
  let S, MAX, ARG, FAC, I, J, T2, DGAM, DLAM, N, GAM1C, SINPI, L0, L, LS, F, D, DL0, DL, DLS, DF, DD, DS;
  let coArray = DeclareArray2(-6, 6, 1, 4);
  let siArray = DeclareArray2(-6, 6, 1, 4);
  function CO(x, y) {
    return ArrayGet2(coArray, x, y);
  }
  function SI(x, y) {
    return ArrayGet2(siArray, x, y);
  }
  function SetCO(x, y, v) {
    return ArraySet2(coArray, x, y, v);
  }
  function SetSI(x, y, v) {
    return ArraySet2(siArray, x, y, v);
  }
  function AddThe(c1, s1, c2, s2, func) {
    func(c1 * c2 - s1 * s2, s1 * c2 + c1 * s2);
  }
  function Sine(phi) {
    return Math.sin(PI2 * phi);
  }
  T2 = T * T;
  DLAM = 0;
  DS = 0;
  GAM1C = 0;
  SINPI = 3422.7;
  var S1 = Sine(0.19833 + 0.05611 * T);
  var S2 = Sine(0.27869 + 0.04508 * T);
  var S3 = Sine(0.16827 - 0.36903 * T);
  var S4 = Sine(0.34734 - 5.37261 * T);
  var S5 = Sine(0.10498 - 5.37899 * T);
  var S6 = Sine(0.42681 - 0.41855 * T);
  var S7 = Sine(0.14943 - 5.37511 * T);
  DL0 = 0.84 * S1 + 0.31 * S2 + 14.27 * S3 + 7.26 * S4 + 0.28 * S5 + 0.24 * S6;
  DL = 2.94 * S1 + 0.31 * S2 + 14.27 * S3 + 9.34 * S4 + 1.12 * S5 + 0.83 * S6;
  DLS = -6.4 * S1 - 1.89 * S6;
  DF = 0.21 * S1 + 0.31 * S2 + 14.27 * S3 - 88.7 * S4 - 15.3 * S5 + 0.24 * S6 - 1.86 * S7;
  DD = DL0 - DLS;
  DGAM = -3332e-9 * Sine(0.59734 - 5.37261 * T) - 539e-9 * Sine(0.35498 - 5.37899 * T) - 64e-9 * Sine(0.39943 - 5.37511 * T);
  L0 = PI2 * Frac(0.60643382 + 1336.85522467 * T - 313e-8 * T2) + DL0 / ARC;
  L = PI2 * Frac(0.37489701 + 1325.55240982 * T + 2565e-8 * T2) + DL / ARC;
  LS = PI2 * Frac(0.99312619 + 99.99735956 * T - 44e-8 * T2) + DLS / ARC;
  F = PI2 * Frac(0.25909118 + 1342.2278298 * T - 892e-8 * T2) + DF / ARC;
  D = PI2 * Frac(0.82736186 + 1236.85308708 * T - 397e-8 * T2) + DD / ARC;
  for (I = 1; I <= 4; ++I) {
    switch (I) {
      case 1:
        ARG = L;
        MAX = 4;
        FAC = 1.000002208;
        break;
      case 2:
        ARG = LS;
        MAX = 3;
        FAC = 0.997504612 - 2495388e-9 * T;
        break;
      case 3:
        ARG = F;
        MAX = 4;
        FAC = 1.000002708 + 139.978 * DGAM;
        break;
      case 4:
        ARG = D;
        MAX = 6;
        FAC = 1;
        break;
      default:
        throw `Internal error: I = ${I}`;
    }
    SetCO(0, I, 1);
    SetCO(1, I, Math.cos(ARG) * FAC);
    SetSI(0, I, 0);
    SetSI(1, I, Math.sin(ARG) * FAC);
    for (J = 2; J <= MAX; ++J) {
      AddThe(CO(J - 1, I), SI(J - 1, I), CO(1, I), SI(1, I), (c, s) => (SetCO(J, I, c), SetSI(J, I, s)));
    }
    for (J = 1; J <= MAX; ++J) {
      SetCO(-J, I, CO(J, I));
      SetSI(-J, I, -SI(J, I));
    }
  }
  function Term(p, q, r, s) {
    var result = { x: 1, y: 0 };
    var I2 = [0, p, q, r, s];
    for (var k = 1; k <= 4; ++k)
      if (I2[k] !== 0)
        AddThe(result.x, result.y, CO(I2[k], k), SI(I2[k], k), (c, s2) => (result.x = c, result.y = s2));
    return result;
  }
  function AddSol(coeffl, coeffs, coeffg, coeffp, p, q, r, s) {
    var result = Term(p, q, r, s);
    DLAM += coeffl * result.y;
    DS += coeffs * result.y;
    GAM1C += coeffg * result.x;
    SINPI += coeffp * result.x;
  }
  AddSol(13.902, 14.06, -1e-3, 0.2607, 0, 0, 0, 4);
  AddSol(0.403, -4.01, 0.394, 23e-4, 0, 0, 0, 3);
  AddSol(2369.912, 2373.36, 0.601, 28.2333, 0, 0, 0, 2);
  AddSol(-125.154, -112.79, -0.725, -0.9781, 0, 0, 0, 1);
  AddSol(1.979, 6.98, -0.445, 0.0433, 1, 0, 0, 4);
  AddSol(191.953, 192.72, 0.029, 3.0861, 1, 0, 0, 2);
  AddSol(-8.466, -13.51, 0.455, -0.1093, 1, 0, 0, 1);
  AddSol(22639.5, 22609.07, 0.079, 186.5398, 1, 0, 0, 0);
  AddSol(18.609, 3.59, -0.094, 0.0118, 1, 0, 0, -1);
  AddSol(-4586.465, -4578.13, -0.077, 34.3117, 1, 0, 0, -2);
  AddSol(3.215, 5.44, 0.192, -0.0386, 1, 0, 0, -3);
  AddSol(-38.428, -38.64, 1e-3, 0.6008, 1, 0, 0, -4);
  AddSol(-0.393, -1.43, -0.092, 86e-4, 1, 0, 0, -6);
  AddSol(-0.289, -1.59, 0.123, -53e-4, 0, 1, 0, 4);
  AddSol(-24.42, -25.1, 0.04, -0.3, 0, 1, 0, 2);
  AddSol(18.023, 17.93, 7e-3, 0.1494, 0, 1, 0, 1);
  AddSol(-668.146, -126.98, -1.302, -0.3997, 0, 1, 0, 0);
  AddSol(0.56, 0.32, -1e-3, -37e-4, 0, 1, 0, -1);
  AddSol(-165.145, -165.06, 0.054, 1.9178, 0, 1, 0, -2);
  AddSol(-1.877, -6.46, -0.416, 0.0339, 0, 1, 0, -4);
  AddSol(0.213, 1.02, -0.074, 54e-4, 2, 0, 0, 4);
  AddSol(14.387, 14.78, -0.017, 0.2833, 2, 0, 0, 2);
  AddSol(-0.586, -1.2, 0.054, -0.01, 2, 0, 0, 1);
  AddSol(769.016, 767.96, 0.107, 10.1657, 2, 0, 0, 0);
  AddSol(1.75, 2.01, -0.018, 0.0155, 2, 0, 0, -1);
  AddSol(-211.656, -152.53, 5.679, -0.3039, 2, 0, 0, -2);
  AddSol(1.225, 0.91, -0.03, -88e-4, 2, 0, 0, -3);
  AddSol(-30.773, -34.07, -0.308, 0.3722, 2, 0, 0, -4);
  AddSol(-0.57, -1.4, -0.074, 0.0109, 2, 0, 0, -6);
  AddSol(-2.921, -11.75, 0.787, -0.0484, 1, 1, 0, 2);
  AddSol(1.267, 1.52, -0.022, 0.0164, 1, 1, 0, 1);
  AddSol(-109.673, -115.18, 0.461, -0.949, 1, 1, 0, 0);
  AddSol(-205.962, -182.36, 2.056, 1.4437, 1, 1, 0, -2);
  AddSol(0.233, 0.36, 0.012, -25e-4, 1, 1, 0, -3);
  AddSol(-4.391, -9.66, -0.471, 0.0673, 1, 1, 0, -4);
  AddSol(0.283, 1.53, -0.111, 6e-3, 1, -1, 0, 4);
  AddSol(14.577, 31.7, -1.54, 0.2302, 1, -1, 0, 2);
  AddSol(147.687, 138.76, 0.679, 1.1528, 1, -1, 0, 0);
  AddSol(-1.089, 0.55, 0.021, 0, 1, -1, 0, -1);
  AddSol(28.475, 23.59, -0.443, -0.2257, 1, -1, 0, -2);
  AddSol(-0.276, -0.38, -6e-3, -36e-4, 1, -1, 0, -3);
  AddSol(0.636, 2.27, 0.146, -0.0102, 1, -1, 0, -4);
  AddSol(-0.189, -1.68, 0.131, -28e-4, 0, 2, 0, 2);
  AddSol(-7.486, -0.66, -0.037, -86e-4, 0, 2, 0, 0);
  AddSol(-8.096, -16.35, -0.74, 0.0918, 0, 2, 0, -2);
  AddSol(-5.741, -0.04, 0, -9e-4, 0, 0, 2, 2);
  AddSol(0.255, 0, 0, 0, 0, 0, 2, 1);
  AddSol(-411.608, -0.2, 0, -0.0124, 0, 0, 2, 0);
  AddSol(0.584, 0.84, 0, 71e-4, 0, 0, 2, -1);
  AddSol(-55.173, -52.14, 0, -0.1052, 0, 0, 2, -2);
  AddSol(0.254, 0.25, 0, -17e-4, 0, 0, 2, -3);
  AddSol(0.025, -1.67, 0, 31e-4, 0, 0, 2, -4);
  AddSol(1.06, 2.96, -0.166, 0.0243, 3, 0, 0, 2);
  AddSol(36.124, 50.64, -1.3, 0.6215, 3, 0, 0, 0);
  AddSol(-13.193, -16.4, 0.258, -0.1187, 3, 0, 0, -2);
  AddSol(-1.187, -0.74, 0.042, 74e-4, 3, 0, 0, -4);
  AddSol(-0.293, -0.31, -2e-3, 46e-4, 3, 0, 0, -6);
  AddSol(-0.29, -1.45, 0.116, -51e-4, 2, 1, 0, 2);
  AddSol(-7.649, -10.56, 0.259, -0.1038, 2, 1, 0, 0);
  AddSol(-8.627, -7.59, 0.078, -0.0192, 2, 1, 0, -2);
  AddSol(-2.74, -2.54, 0.022, 0.0324, 2, 1, 0, -4);
  AddSol(1.181, 3.32, -0.212, 0.0213, 2, -1, 0, 2);
  AddSol(9.703, 11.67, -0.151, 0.1268, 2, -1, 0, 0);
  AddSol(-0.352, -0.37, 1e-3, -28e-4, 2, -1, 0, -1);
  AddSol(-2.494, -1.17, -3e-3, -17e-4, 2, -1, 0, -2);
  AddSol(0.36, 0.2, -0.012, -43e-4, 2, -1, 0, -4);
  AddSol(-1.167, -1.25, 8e-3, -0.0106, 1, 2, 0, 0);
  AddSol(-7.412, -6.12, 0.117, 0.0484, 1, 2, 0, -2);
  AddSol(-0.311, -0.65, -0.032, 44e-4, 1, 2, 0, -4);
  AddSol(0.757, 1.82, -0.105, 0.0112, 1, -2, 0, 2);
  AddSol(2.58, 2.32, 0.027, 0.0196, 1, -2, 0, 0);
  AddSol(2.533, 2.4, -0.014, -0.0212, 1, -2, 0, -2);
  AddSol(-0.344, -0.57, -0.025, 36e-4, 0, 3, 0, -2);
  AddSol(-0.992, -0.02, 0, 0, 1, 0, 2, 2);
  AddSol(-45.099, -0.02, 0, -1e-3, 1, 0, 2, 0);
  AddSol(-0.179, -9.52, 0, -0.0833, 1, 0, 2, -2);
  AddSol(-0.301, -0.33, 0, 14e-4, 1, 0, 2, -4);
  AddSol(-6.382, -3.37, 0, -0.0481, 1, 0, -2, 2);
  AddSol(39.528, 85.13, 0, -0.7136, 1, 0, -2, 0);
  AddSol(9.366, 0.71, 0, -0.0112, 1, 0, -2, -2);
  AddSol(0.202, 0.02, 0, 0, 1, 0, -2, -4);
  AddSol(0.415, 0.1, 0, 13e-4, 0, 1, 2, 0);
  AddSol(-2.152, -2.26, 0, -66e-4, 0, 1, 2, -2);
  AddSol(-1.44, -1.3, 0, 14e-4, 0, 1, -2, 2);
  AddSol(0.384, -0.04, 0, 0, 0, 1, -2, -2);
  AddSol(1.938, 3.6, -0.145, 0.0401, 4, 0, 0, 0);
  AddSol(-0.952, -1.58, 0.052, -0.013, 4, 0, 0, -2);
  AddSol(-0.551, -0.94, 0.032, -97e-4, 3, 1, 0, 0);
  AddSol(-0.482, -0.57, 5e-3, -45e-4, 3, 1, 0, -2);
  AddSol(0.681, 0.96, -0.026, 0.0115, 3, -1, 0, 0);
  AddSol(-0.297, -0.27, 2e-3, -9e-4, 2, 2, 0, -2);
  AddSol(0.254, 0.21, -3e-3, 0, 2, -2, 0, -2);
  AddSol(-0.25, -0.22, 4e-3, 14e-4, 1, 3, 0, -2);
  AddSol(-3.996, 0, 0, 4e-4, 2, 0, 2, 0);
  AddSol(0.557, -0.75, 0, -9e-3, 2, 0, 2, -2);
  AddSol(-0.459, -0.38, 0, -53e-4, 2, 0, -2, 2);
  AddSol(-1.298, 0.74, 0, 4e-4, 2, 0, -2, 0);
  AddSol(0.538, 1.14, 0, -0.0141, 2, 0, -2, -2);
  AddSol(0.263, 0.02, 0, 0, 1, 1, 2, 0);
  AddSol(0.426, 0.07, 0, -6e-4, 1, 1, -2, -2);
  AddSol(-0.304, 0.03, 0, 3e-4, 1, -1, 2, 0);
  AddSol(-0.372, -0.19, 0, -27e-4, 1, -1, -2, 2);
  AddSol(0.418, 0, 0, 0, 0, 0, 4, 0);
  AddSol(-0.33, -0.04, 0, 0, 3, 0, 2, 0);
  function ADDN(coeffn, p, q, r, s) {
    return coeffn * Term(p, q, r, s).y;
  }
  N = 0;
  N += ADDN(-526.069, 0, 0, 1, -2);
  N += ADDN(-3.352, 0, 0, 1, -4);
  N += ADDN(44.297, 1, 0, 1, -2);
  N += ADDN(-6, 1, 0, 1, -4);
  N += ADDN(20.599, -1, 0, 1, 0);
  N += ADDN(-30.598, -1, 0, 1, -2);
  N += ADDN(-24.649, -2, 0, 1, 0);
  N += ADDN(-2, -2, 0, 1, -2);
  N += ADDN(-22.571, 0, 1, 1, -2);
  N += ADDN(10.985, 0, -1, 1, -2);
  DLAM += 0.82 * Sine(0.7736 - 62.5512 * T) + 0.31 * Sine(0.0466 - 125.1025 * T) + 0.35 * Sine(0.5785 - 25.1042 * T) + 0.66 * Sine(0.4591 + 1335.8075 * T) + 0.64 * Sine(0.313 - 91.568 * T) + 1.14 * Sine(0.148 + 1331.2898 * T) + 0.21 * Sine(0.5918 + 1056.5859 * T) + 0.44 * Sine(0.5784 + 1322.8595 * T) + 0.24 * Sine(0.2275 - 5.7374 * T) + 0.28 * Sine(0.2965 + 2.6929 * T) + 0.33 * Sine(0.3132 + 6.3368 * T);
  S = F + DS / ARC;
  let lat_seconds = (1.000002708 + 139.978 * DGAM) * (18518.511 + 1.189 + GAM1C) * Math.sin(S) - 6.24 * Math.sin(3 * S) + N;
  return {
    geo_eclip_lon: PI2 * Frac((L0 + DLAM / ARC) / PI2),
    geo_eclip_lat: Math.PI / (180 * 3600) * lat_seconds,
    distance_au: ARC * EARTH_EQUATORIAL_RADIUS_AU / (0.999953253 * SINPI)
  };
}
function rotate(rot, vec) {
  return [
    rot.rot[0][0] * vec[0] + rot.rot[1][0] * vec[1] + rot.rot[2][0] * vec[2],
    rot.rot[0][1] * vec[0] + rot.rot[1][1] * vec[1] + rot.rot[2][1] * vec[2],
    rot.rot[0][2] * vec[0] + rot.rot[1][2] * vec[1] + rot.rot[2][2] * vec[2]
  ];
}
function precession(pos, time, dir) {
  const r = precession_rot(time, dir);
  return rotate(r, pos);
}
function precession_rot(time, dir) {
  const t = time.tt / 36525;
  let eps0 = 84381.406;
  let psia = ((((-951e-10 * t + 132851e-9) * t - 114045e-8) * t - 1.0790069) * t + 5038.481507) * t;
  let omegaa = ((((3337e-10 * t - 467e-9) * t - 772503e-8) * t + 0.0512623) * t - 0.025754) * t + eps0;
  let chia = ((((-56e-9 * t + 170663e-9) * t - 121197e-8) * t - 2.3814292) * t + 10.556403) * t;
  eps0 *= ASEC2RAD;
  psia *= ASEC2RAD;
  omegaa *= ASEC2RAD;
  chia *= ASEC2RAD;
  const sa = Math.sin(eps0);
  const ca = Math.cos(eps0);
  const sb = Math.sin(-psia);
  const cb = Math.cos(-psia);
  const sc = Math.sin(-omegaa);
  const cc = Math.cos(-omegaa);
  const sd = Math.sin(chia);
  const cd = Math.cos(chia);
  const xx = cd * cb - sb * sd * cc;
  const yx = cd * sb * ca + sd * cc * cb * ca - sa * sd * sc;
  const zx = cd * sb * sa + sd * cc * cb * sa + ca * sd * sc;
  const xy = -sd * cb - sb * cd * cc;
  const yy = -sd * sb * ca + cd * cc * cb * ca - sa * cd * sc;
  const zy = -sd * sb * sa + cd * cc * cb * sa + ca * cd * sc;
  const xz = sb * sc;
  const yz = -sc * cb * ca - sa * cc;
  const zz = -sc * cb * sa + cc * ca;
  if (dir === PrecessDirection.Into2000) {
    return new RotationMatrix([
      [xx, yx, zx],
      [xy, yy, zy],
      [xz, yz, zz]
    ]);
  }
  if (dir === PrecessDirection.From2000) {
    return new RotationMatrix([
      [xx, xy, xz],
      [yx, yy, yz],
      [zx, zy, zz]
    ]);
  }
  throw "Invalid precess direction";
}
function era(time) {
  const thet1 = 0.779057273264 + 0.00273781191135448 * time.ut;
  const thet3 = time.ut % 1;
  let theta = 360 * ((thet1 + thet3) % 1);
  if (theta < 0) {
    theta += 360;
  }
  return theta;
}
var sidereal_time_cache;
function sidereal_time(time) {
  if (!sidereal_time_cache || sidereal_time_cache.tt !== time.tt) {
    const t = time.tt / 36525;
    let eqeq = 15 * e_tilt(time).ee;
    const theta = era(time);
    const st = eqeq + 0.014506 + ((((-368e-10 * t - 29956e-9) * t - 44e-8) * t + 1.3915817) * t + 4612.156534) * t;
    let gst = (st / 3600 + theta) % 360 / 15;
    if (gst < 0) {
      gst += 24;
    }
    sidereal_time_cache = {
      tt: time.tt,
      st: gst
    };
  }
  return sidereal_time_cache.st;
}
function terra(observer, st) {
  const phi = observer.latitude * DEG2RAD;
  const sinphi = Math.sin(phi);
  const cosphi = Math.cos(phi);
  const c = 1 / Math.hypot(cosphi, EARTH_FLATTENING * sinphi);
  const s = EARTH_FLATTENING_SQUARED * c;
  const ht_km = observer.height / 1e3;
  const ach = EARTH_EQUATORIAL_RADIUS_KM * c + ht_km;
  const ash = EARTH_EQUATORIAL_RADIUS_KM * s + ht_km;
  const stlocl = (15 * st + observer.longitude) * DEG2RAD;
  const sinst = Math.sin(stlocl);
  const cosst = Math.cos(stlocl);
  return {
    pos: [ach * cosphi * cosst / KM_PER_AU, ach * cosphi * sinst / KM_PER_AU, ash * sinphi / KM_PER_AU],
    vel: [-ANGVEL * ach * cosphi * sinst * 86400 / KM_PER_AU, ANGVEL * ach * cosphi * cosst * 86400 / KM_PER_AU, 0]
  };
}
function nutation(pos, time, dir) {
  const r = nutation_rot(time, dir);
  return rotate(r, pos);
}
function nutation_rot(time, dir) {
  const tilt = e_tilt(time);
  const oblm = tilt.mobl * DEG2RAD;
  const oblt = tilt.tobl * DEG2RAD;
  const psi = tilt.dpsi * ASEC2RAD;
  const cobm = Math.cos(oblm);
  const sobm = Math.sin(oblm);
  const cobt = Math.cos(oblt);
  const sobt = Math.sin(oblt);
  const cpsi = Math.cos(psi);
  const spsi = Math.sin(psi);
  const xx = cpsi;
  const yx = -spsi * cobm;
  const zx = -spsi * sobm;
  const xy = spsi * cobt;
  const yy = cpsi * cobm * cobt + sobm * sobt;
  const zy = cpsi * sobm * cobt - cobm * sobt;
  const xz = spsi * sobt;
  const yz = cpsi * cobm * sobt - sobm * cobt;
  const zz = cpsi * sobm * sobt + cobm * cobt;
  if (dir === PrecessDirection.From2000) {
    return new RotationMatrix([
      [xx, xy, xz],
      [yx, yy, yz],
      [zx, zy, zz]
    ]);
  }
  if (dir === PrecessDirection.Into2000) {
    return new RotationMatrix([
      [xx, yx, zx],
      [xy, yy, zy],
      [xz, yz, zz]
    ]);
  }
  throw "Invalid precess direction";
}
function gyration(pos, time, dir) {
  return dir === PrecessDirection.Into2000 ? precession(nutation(pos, time, dir), time, dir) : nutation(precession(pos, time, dir), time, dir);
}
function geo_pos(time, observer) {
  const gast = sidereal_time(time);
  const pos = terra(observer, gast).pos;
  return gyration(pos, time, PrecessDirection.Into2000);
}
var Vector = class {
  constructor(x, y, z, t) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.t = t;
  }
  /**
   * Returns the length of the vector in astronomical units (AU).
   * @returns {number}
   */
  Length() {
    return Math.hypot(this.x, this.y, this.z);
  }
};
var StateVector = class {
  constructor(x, y, z, vx, vy, vz, t) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.vx = vx;
    this.vy = vy;
    this.vz = vz;
    this.t = t;
  }
};
var Spherical = class {
  constructor(lat, lon, dist) {
    this.lat = VerifyNumber(lat);
    this.lon = VerifyNumber(lon);
    this.dist = VerifyNumber(dist);
  }
};
var EquatorialCoordinates = class {
  constructor(ra, dec, dist, vec) {
    this.ra = VerifyNumber(ra);
    this.dec = VerifyNumber(dec);
    this.dist = VerifyNumber(dist);
    this.vec = vec;
  }
};
var RotationMatrix = class {
  constructor(rot) {
    this.rot = rot;
  }
};
var HorizontalCoordinates = class {
  constructor(azimuth, altitude, ra, dec) {
    this.azimuth = VerifyNumber(azimuth);
    this.altitude = VerifyNumber(altitude);
    this.ra = VerifyNumber(ra);
    this.dec = VerifyNumber(dec);
  }
};
var EclipticCoordinates = class {
  constructor(vec, elat, elon) {
    this.vec = vec;
    this.elat = VerifyNumber(elat);
    this.elon = VerifyNumber(elon);
  }
};
function VectorFromArray(av, time) {
  return new Vector(av[0], av[1], av[2], time);
}
function vector2radec(pos, time) {
  const vec = VectorFromArray(pos, time);
  const xyproj = vec.x * vec.x + vec.y * vec.y;
  const dist = Math.sqrt(xyproj + vec.z * vec.z);
  if (xyproj === 0) {
    if (vec.z === 0)
      throw "Indeterminate sky coordinates";
    return new EquatorialCoordinates(0, vec.z < 0 ? -90 : 90, dist, vec);
  }
  let ra = RAD2HOUR * Math.atan2(vec.y, vec.x);
  if (ra < 0)
    ra += 24;
  const dec = RAD2DEG * Math.atan2(pos[2], Math.sqrt(xyproj));
  return new EquatorialCoordinates(ra, dec, dist, vec);
}
function spin(angle, pos) {
  const angr = angle * DEG2RAD;
  const c = Math.cos(angr);
  const s = Math.sin(angr);
  return [c * pos[0] + s * pos[1], c * pos[1] - s * pos[0], pos[2]];
}
function Horizon(date, observer, ra, dec, refraction) {
  let time = MakeTime(date);
  VerifyObserver(observer);
  VerifyNumber(ra);
  VerifyNumber(dec);
  const sinlat = Math.sin(observer.latitude * DEG2RAD);
  const coslat = Math.cos(observer.latitude * DEG2RAD);
  const sinlon = Math.sin(observer.longitude * DEG2RAD);
  const coslon = Math.cos(observer.longitude * DEG2RAD);
  const sindc = Math.sin(dec * DEG2RAD);
  const cosdc = Math.cos(dec * DEG2RAD);
  const sinra = Math.sin(ra * HOUR2RAD);
  const cosra = Math.cos(ra * HOUR2RAD);
  let uze = [coslat * coslon, coslat * sinlon, sinlat];
  let une = [-sinlat * coslon, -sinlat * sinlon, coslat];
  let uwe = [sinlon, -coslon, 0];
  const spin_angle = -15 * sidereal_time(time);
  let uz = spin(spin_angle, uze);
  let un = spin(spin_angle, une);
  let uw = spin(spin_angle, uwe);
  let p = [cosdc * cosra, cosdc * sinra, sindc];
  const pz = p[0] * uz[0] + p[1] * uz[1] + p[2] * uz[2];
  const pn = p[0] * un[0] + p[1] * un[1] + p[2] * un[2];
  const pw = p[0] * uw[0] + p[1] * uw[1] + p[2] * uw[2];
  let proj = Math.hypot(pn, pw);
  let az;
  if (proj > 0) {
    az = -RAD2DEG * Math.atan2(pw, pn);
    if (az < 0)
      az += 360;
  } else {
    az = 0;
  }
  let zd = RAD2DEG * Math.atan2(proj, pz);
  let out_ra = ra;
  let out_dec = dec;
  if (refraction) {
    let zd0 = zd;
    let refr = Refraction(refraction, 90 - zd);
    zd -= refr;
    if (refr > 0 && zd > 3e-4) {
      const sinzd = Math.sin(zd * DEG2RAD);
      const coszd = Math.cos(zd * DEG2RAD);
      const sinzd0 = Math.sin(zd0 * DEG2RAD);
      const coszd0 = Math.cos(zd0 * DEG2RAD);
      const pr = [];
      for (let j = 0; j < 3; ++j) {
        pr.push((p[j] - coszd0 * uz[j]) / sinzd0 * sinzd + uz[j] * coszd);
      }
      proj = Math.hypot(pr[0], pr[1]);
      if (proj > 0) {
        out_ra = RAD2HOUR * Math.atan2(pr[1], pr[0]);
        if (out_ra < 0) {
          out_ra += 24;
        }
      } else {
        out_ra = 0;
      }
      out_dec = RAD2DEG * Math.atan2(pr[2], proj);
    }
  }
  return new HorizontalCoordinates(az, 90 - zd, out_ra, out_dec);
}
function VerifyObserver(observer) {
  if (!(observer instanceof Observer)) {
    throw `Not an instance of the Observer class: ${observer}`;
  }
  VerifyNumber(observer.latitude);
  VerifyNumber(observer.longitude);
  VerifyNumber(observer.height);
  if (observer.latitude < -90 || observer.latitude > 90) {
    throw `Latitude ${observer.latitude} is out of range. Must be -90..+90.`;
  }
  return observer;
}
var Observer = class {
  constructor(latitude, longitude, height) {
    this.latitude = latitude;
    this.longitude = longitude;
    this.height = height;
    VerifyObserver(this);
  }
};
function SunPosition(date) {
  const time = MakeTime(date).AddDays(-1 / C_AUDAY);
  const earth2000 = CalcVsop(vsop.Earth, time);
  const sun2000 = [-earth2000.x, -earth2000.y, -earth2000.z];
  const [gx, gy, gz] = gyration(sun2000, time, PrecessDirection.From2000);
  const true_obliq = DEG2RAD * e_tilt(time).tobl;
  const cos_ob = Math.cos(true_obliq);
  const sin_ob = Math.sin(true_obliq);
  const vec = new Vector(gx, gy, gz, time);
  const sun_ecliptic = RotateEquatorialToEcliptic(vec, cos_ob, sin_ob);
  return sun_ecliptic;
}
function Equator(body, date, observer, ofdate, aberration) {
  VerifyObserver(observer);
  VerifyBoolean(ofdate);
  VerifyBoolean(aberration);
  const time = MakeTime(date);
  const gc_observer = geo_pos(time, observer);
  const gc = GeoVector(body, time, aberration);
  const j2000 = [
    gc.x - gc_observer[0],
    gc.y - gc_observer[1],
    gc.z - gc_observer[2]
  ];
  if (!ofdate)
    return vector2radec(j2000, time);
  const datevect = gyration(j2000, time, PrecessDirection.From2000);
  return vector2radec(datevect, time);
}
function RotateEquatorialToEcliptic(equ, cos_ob, sin_ob) {
  const ex = equ.x;
  const ey = equ.y * cos_ob + equ.z * sin_ob;
  const ez = -equ.y * sin_ob + equ.z * cos_ob;
  const xyproj = Math.hypot(ex, ey);
  let elon = 0;
  if (xyproj > 0) {
    elon = RAD2DEG * Math.atan2(ey, ex);
    if (elon < 0)
      elon += 360;
  }
  let elat = RAD2DEG * Math.atan2(ez, xyproj);
  let ecl = new Vector(ex, ey, ez, equ.t);
  return new EclipticCoordinates(ecl, elat, elon);
}
function GeoMoon(date) {
  const time = MakeTime(date);
  const moon = CalcMoon(time);
  const dist_cos_lat = moon.distance_au * Math.cos(moon.geo_eclip_lat);
  const gepos = [
    dist_cos_lat * Math.cos(moon.geo_eclip_lon),
    dist_cos_lat * Math.sin(moon.geo_eclip_lon),
    moon.distance_au * Math.sin(moon.geo_eclip_lat)
  ];
  const mpos1 = ecl2equ_vec(time, gepos);
  const mpos2 = precession(mpos1, time, PrecessDirection.Into2000);
  return new Vector(mpos2[0], mpos2[1], mpos2[2], time);
}
function GeoMoonState(date) {
  const time = MakeTime(date);
  const dt = 1e-5;
  const t1 = time.AddDays(-dt);
  const t2 = time.AddDays(+dt);
  const r1 = GeoMoon(t1);
  const r2 = GeoMoon(t2);
  return new StateVector((r1.x + r2.x) / 2, (r1.y + r2.y) / 2, (r1.z + r2.z) / 2, (r2.x - r1.x) / (2 * dt), (r2.y - r1.y) / (2 * dt), (r2.z - r1.z) / (2 * dt), time);
}
function GeoEmbState(date) {
  const time = MakeTime(date);
  const s = GeoMoonState(time);
  const d = 1 + EARTH_MOON_MASS_RATIO;
  return new StateVector(s.x / d, s.y / d, s.z / d, s.vx / d, s.vy / d, s.vz / d, time);
}
function VsopFormula(formula, t, clamp_angle) {
  let tpower = 1;
  let coord = 0;
  for (let series of formula) {
    let sum = 0;
    for (let [ampl, phas, freq] of series)
      sum += ampl * Math.cos(phas + t * freq);
    let incr = tpower * sum;
    if (clamp_angle)
      incr %= PI2;
    coord += incr;
    tpower *= t;
  }
  return coord;
}
function VsopDeriv(formula, t) {
  let tpower = 1;
  let dpower = 0;
  let deriv = 0;
  let s = 0;
  for (let series of formula) {
    let sin_sum = 0;
    let cos_sum = 0;
    for (let [ampl, phas, freq] of series) {
      let angle = phas + t * freq;
      sin_sum += ampl * freq * Math.sin(angle);
      if (s > 0)
        cos_sum += ampl * Math.cos(angle);
    }
    deriv += s * dpower * cos_sum - tpower * sin_sum;
    dpower = tpower;
    tpower *= t;
    ++s;
  }
  return deriv;
}
var DAYS_PER_MILLENNIUM = 365250;
var LON_INDEX = 0;
var LAT_INDEX = 1;
var RAD_INDEX = 2;
function VsopRotate(eclip) {
  return new TerseVector(eclip[0] + 44036e-11 * eclip[1] - 190919e-12 * eclip[2], -479966e-12 * eclip[0] + 0.917482137087 * eclip[1] - 0.397776982902 * eclip[2], 0.397776982902 * eclip[1] + 0.917482137087 * eclip[2]);
}
function VsopSphereToRect(lon, lat, radius) {
  const r_coslat = radius * Math.cos(lat);
  const coslon = Math.cos(lon);
  const sinlon = Math.sin(lon);
  return [
    r_coslat * coslon,
    r_coslat * sinlon,
    radius * Math.sin(lat)
  ];
}
function CalcVsop(model, time) {
  const t = time.tt / DAYS_PER_MILLENNIUM;
  const lon = VsopFormula(model[LON_INDEX], t, true);
  const lat = VsopFormula(model[LAT_INDEX], t, false);
  const rad = VsopFormula(model[RAD_INDEX], t, false);
  const eclip = VsopSphereToRect(lon, lat, rad);
  return VsopRotate(eclip).ToAstroVector(time);
}
function CalcVsopPosVel(model, tt) {
  const t = tt / DAYS_PER_MILLENNIUM;
  const lon = VsopFormula(model[LON_INDEX], t, true);
  const lat = VsopFormula(model[LAT_INDEX], t, false);
  const rad = VsopFormula(model[RAD_INDEX], t, false);
  const dlon_dt = VsopDeriv(model[LON_INDEX], t);
  const dlat_dt = VsopDeriv(model[LAT_INDEX], t);
  const drad_dt = VsopDeriv(model[RAD_INDEX], t);
  const coslon = Math.cos(lon);
  const sinlon = Math.sin(lon);
  const coslat = Math.cos(lat);
  const sinlat = Math.sin(lat);
  const vx = +(drad_dt * coslat * coslon) - rad * sinlat * coslon * dlat_dt - rad * coslat * sinlon * dlon_dt;
  const vy = +(drad_dt * coslat * sinlon) - rad * sinlat * sinlon * dlat_dt + rad * coslat * coslon * dlon_dt;
  const vz = +(drad_dt * sinlat) + rad * coslat * dlat_dt;
  const eclip_pos = VsopSphereToRect(lon, lat, rad);
  const eclip_vel = [
    vx / DAYS_PER_MILLENNIUM,
    vy / DAYS_PER_MILLENNIUM,
    vz / DAYS_PER_MILLENNIUM
  ];
  const equ_pos = VsopRotate(eclip_pos);
  const equ_vel = VsopRotate(eclip_vel);
  return new body_state_t(tt, equ_pos, equ_vel);
}
function AdjustBarycenter(ssb, time, body, pmass) {
  const shift = pmass / (pmass + SUN_GM);
  const planet = CalcVsop(vsop[body], time);
  ssb.x += shift * planet.x;
  ssb.y += shift * planet.y;
  ssb.z += shift * planet.z;
}
function CalcSolarSystemBarycenter(time) {
  const ssb = new Vector(0, 0, 0, time);
  AdjustBarycenter(ssb, time, Body.Jupiter, JUPITER_GM);
  AdjustBarycenter(ssb, time, Body.Saturn, SATURN_GM);
  AdjustBarycenter(ssb, time, Body.Uranus, URANUS_GM);
  AdjustBarycenter(ssb, time, Body.Neptune, NEPTUNE_GM);
  return ssb;
}
var PLUTO_NUM_STATES = 51;
var PLUTO_TIME_STEP = 29200;
var PLUTO_DT = 146;
var PLUTO_NSTEPS = 201;
var PlutoStateTable = [
  [-73e4, [-26.118207232108, -14.376168177825, 3.384402515299], [0.0016339372163656, -0.0027861699588508, -0.0013585880229445]],
  [-700800, [41.974905202127, -0.448502952929, -12.770351505989], [73458569351457e-17, 0.0022785014891658, 48619778602049e-17]],
  [-671600, [14.706930780744, 44.269110540027, 9.353698474772], [-0.00210001479998, 22295915939915e-17, 70143443551414e-17]],
  [-642400, [-29.441003929957, -6.43016153057, 6.858481011305], [84495803960544e-17, -0.0030783914758711, -0.0012106305981192]],
  [-613200, [39.444396946234, -6.557989760571, -13.913760296463], [0.0011480029005873, 0.0022400006880665, 35168075922288e-17]],
  [-584e3, [20.2303809507, 43.266966657189, 7.382966091923], [-0.0019754081700585, 53457141292226e-17, 75929169129793e-17]],
  [-554800, [-30.65832536462, 2.093818874552, 9.880531138071], [61010603013347e-18, -0.0031326500935382, -99346125151067e-17]],
  [-525600, [35.737703251673, -12.587706024764, -14.677847247563], [0.0015802939375649, 0.0021347678412429, 19074436384343e-17]],
  [-496400, [25.466295188546, 41.367478338417, 5.216476873382], [-0.0018054401046468, 8328308359951e-16, 80260156912107e-17]],
  [-467200, [-29.847174904071, 10.636426313081, 12.297904180106], [-63257063052907e-17, -0.0029969577578221, -74476074151596e-17]],
  [-438e3, [30.774692107687, -18.236637015304, -14.945535879896], [0.0020113162005465, 0.0019353827024189, -20937793168297e-19]],
  [-408800, [30.243153324028, 38.656267888503, 2.938501750218], [-0.0016052508674468, 0.0011183495337525, 83333973416824e-17]],
  [-379600, [-27.288984772533, 18.643162147874, 14.023633623329], [-0.0011856388898191, -0.0027170609282181, -49015526126399e-17]],
  [-350400, [24.519605196774, -23.245756064727, -14.626862367368], [0.0024322321483154, 0.0016062008146048, -23369181613312e-17]],
  [-321200, [34.505274805875, 35.125338586954, 0.557361475637], [-0.0013824391637782, 0.0013833397561817, 84823598806262e-17]],
  [-292e3, [-23.275363915119, 25.818514298769, 15.055381588598], [-0.0016062295460975, -0.0023395961498533, -24377362639479e-17]],
  [-262800, [17.050384798092, -27.180376290126, -13.608963321694], [0.0028175521080578, 0.0011358749093955, -49548725258825e-17]],
  [-233600, [38.093671910285, 30.880588383337, -1.843688067413], [-0.0011317697153459, 0.0016128814698472, 84177586176055e-17]],
  [-204400, [-18.197852930878, 31.932869934309, 15.438294826279], [-0.0019117272501813, -0.0019146495909842, -19657304369835e-18]],
  [-175200, [8.528924039997, -29.618422200048, -11.805400994258], [0.0031034370787005, 5139363329243e-16, -77293066202546e-17]],
  [-146e3, [40.94685725864, 25.904973592021, -4.256336240499], [-83652705194051e-17, 0.0018129497136404, 8156422827306e-16]],
  [-116800, [-12.326958895325, 36.881883446292, 15.217158258711], [-0.0021166103705038, -0.001481442003599, 17401209844705e-17]],
  [-87600, [-0.633258375909, -30.018759794709, -9.17193287495], [0.0032016994581737, -25279858672148e-17, -0.0010411088271861]],
  [-58400, [42.936048423883, 20.344685584452, -6.588027007912], [-50525450073192e-17, 0.0019910074335507, 77440196540269e-17]],
  [-29200, [-5.975910552974, 40.61180995846, 14.470131723673], [-0.0022184202156107, -0.0010562361130164, 33652250216211e-17]],
  [0, [-9.875369580774, -27.978926224737, -5.753711824704], [0.0030287533248818, -0.0011276087003636, -0.0012651326732361]],
  [29200, [43.958831986165, 14.214147973292, -8.808306227163], [-14717608981871e-17, 0.0021404187242141, 71486567806614e-17]],
  [58400, [0.67813676352, 43.094461639362, 13.243238780721], [-0.0022358226110718, -63233636090933e-17, 47664798895648e-17]],
  [87600, [-18.282602096834, -23.30503958666, -1.766620508028], [0.0025567245263557, -0.0019902940754171, -0.0013943491701082]],
  [116800, [43.873338744526, 7.700705617215, -10.814273666425], [23174803055677e-17, 0.0022402163127924, 62988756452032e-17]],
  [146e3, [7.392949027906, 44.382678951534, 11.629500214854], [-0.002193281545383, -21751799585364e-17, 59556516201114e-17]],
  [175200, [-24.981690229261, -16.204012851426, 2.466457544298], [0.001819398914958, -0.0026765419531201, -0.0013848283502247]],
  [204400, [42.530187039511, 0.845935508021, -12.554907527683], [65059779150669e-17, 0.0022725657282262, 51133743202822e-17]],
  [233600, [13.999526486822, 44.462363044894, 9.669418486465], [-0.0021079296569252, 17533423831993e-17, 69128485798076e-17]],
  [262800, [-29.184024803031, -7.371243995762, 6.493275957928], [93581363109681e-17, -0.0030610357109184, -0.0012364201089345]],
  [292e3, [39.831980671753, -6.078405766765, -13.909815358656], [0.0011117769689167, 0.0022362097830152, 36230548231153e-17]],
  [321200, [20.294955108476, 43.417190420251, 7.450091985932], [-0.0019742157451535, 53102050468554e-17, 75938408813008e-17]],
  [350400, [-30.66999230216, 2.318743558955, 9.973480913858], [45605107450676e-18, -0.0031308219926928, -99066533301924e-17]],
  [379600, [35.626122155983, -12.897647509224, -14.777586508444], [0.0016015684949743, 0.0021171931182284, 18002516202204e-17]],
  [408800, [26.133186148561, 41.232139187599, 5.00640132622], [-0.0017857704419579, 86046232702817e-17, 80614690298954e-17]],
  [438e3, [-29.57674022923, 11.863535943587, 12.631323039872], [-72292830060955e-17, -0.0029587820140709, -708242964503e-15]],
  [467200, [29.910805787391, -19.159019294, -15.013363865194], [0.0020871080437997, 0.0018848372554514, -38528655083926e-18]],
  [496400, [31.375957451819, 38.050372720763, 2.433138343754], [-0.0015546055556611, 0.0011699815465629, 83565439266001e-17]],
  [525600, [-26.360071336928, 20.662505904952, 14.414696258958], [-0.0013142373118349, -0.0026236647854842, -42542017598193e-17]],
  [554800, [22.599441488648, -24.508879898306, -14.484045731468], [0.0025454108304806, 0.0014917058755191, -30243665086079e-17]],
  [584e3, [35.877864013014, 33.894226366071, -0.224524636277], [-0.0012941245730845, 0.0014560427668319, 84762160640137e-17]],
  [613200, [-21.538149762417, 28.204068269761, 15.321973799534], [-0.001731211740901, -0.0021939631314577, -1631691327518e-16]],
  [642400, [13.971521374415, -28.339941764789, -13.083792871886], [0.0029334630526035, 91860931752944e-17, -59939422488627e-17]],
  [671600, [39.526942044143, 28.93989736011, -2.872799527539], [-0.0010068481658095, 0.001702113288809, 83578230511981e-17]],
  [700800, [-15.576200701394, 34.399412961275, 15.466033737854], [-0.0020098814612884, -0.0017191109825989, 70414782780416e-18]],
  [73e4, [4.24325283709, -30.118201690825, -10.707441231349], [0.0031725847067411, 1609846120227e-16, -90672150593868e-17]]
];
var TerseVector = class _TerseVector {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
  clone() {
    return new _TerseVector(this.x, this.y, this.z);
  }
  ToAstroVector(t) {
    return new Vector(this.x, this.y, this.z, t);
  }
  static zero() {
    return new _TerseVector(0, 0, 0);
  }
  quadrature() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  add(other) {
    return new _TerseVector(this.x + other.x, this.y + other.y, this.z + other.z);
  }
  sub(other) {
    return new _TerseVector(this.x - other.x, this.y - other.y, this.z - other.z);
  }
  incr(other) {
    this.x += other.x;
    this.y += other.y;
    this.z += other.z;
  }
  decr(other) {
    this.x -= other.x;
    this.y -= other.y;
    this.z -= other.z;
  }
  mul(scalar) {
    return new _TerseVector(scalar * this.x, scalar * this.y, scalar * this.z);
  }
  div(scalar) {
    return new _TerseVector(this.x / scalar, this.y / scalar, this.z / scalar);
  }
  mean(other) {
    return new _TerseVector((this.x + other.x) / 2, (this.y + other.y) / 2, (this.z + other.z) / 2);
  }
  neg() {
    return new _TerseVector(-this.x, -this.y, -this.z);
  }
};
var body_state_t = class _body_state_t {
  constructor(tt, r, v) {
    this.tt = tt;
    this.r = r;
    this.v = v;
  }
  clone() {
    return new _body_state_t(this.tt, this.r, this.v);
  }
  sub(other) {
    return new _body_state_t(this.tt, this.r.sub(other.r), this.v.sub(other.v));
  }
};
function BodyStateFromTable(entry) {
  let [tt, [rx, ry, rz], [vx, vy, vz]] = entry;
  return new body_state_t(tt, new TerseVector(rx, ry, rz), new TerseVector(vx, vy, vz));
}
function AdjustBarycenterPosVel(ssb, tt, body, planet_gm) {
  const shift = planet_gm / (planet_gm + SUN_GM);
  const planet = CalcVsopPosVel(vsop[body], tt);
  ssb.r.incr(planet.r.mul(shift));
  ssb.v.incr(planet.v.mul(shift));
  return planet;
}
function AccelerationIncrement(small_pos, gm, major_pos) {
  const delta = major_pos.sub(small_pos);
  const r2 = delta.quadrature();
  return delta.mul(gm / (r2 * Math.sqrt(r2)));
}
var major_bodies_t = class {
  constructor(tt) {
    let ssb = new body_state_t(tt, new TerseVector(0, 0, 0), new TerseVector(0, 0, 0));
    this.Jupiter = AdjustBarycenterPosVel(ssb, tt, Body.Jupiter, JUPITER_GM);
    this.Saturn = AdjustBarycenterPosVel(ssb, tt, Body.Saturn, SATURN_GM);
    this.Uranus = AdjustBarycenterPosVel(ssb, tt, Body.Uranus, URANUS_GM);
    this.Neptune = AdjustBarycenterPosVel(ssb, tt, Body.Neptune, NEPTUNE_GM);
    this.Jupiter.r.decr(ssb.r);
    this.Jupiter.v.decr(ssb.v);
    this.Saturn.r.decr(ssb.r);
    this.Saturn.v.decr(ssb.v);
    this.Uranus.r.decr(ssb.r);
    this.Uranus.v.decr(ssb.v);
    this.Neptune.r.decr(ssb.r);
    this.Neptune.v.decr(ssb.v);
    this.Sun = new body_state_t(tt, ssb.r.mul(-1), ssb.v.mul(-1));
  }
  Acceleration(pos) {
    let acc = AccelerationIncrement(pos, SUN_GM, this.Sun.r);
    acc.incr(AccelerationIncrement(pos, JUPITER_GM, this.Jupiter.r));
    acc.incr(AccelerationIncrement(pos, SATURN_GM, this.Saturn.r));
    acc.incr(AccelerationIncrement(pos, URANUS_GM, this.Uranus.r));
    acc.incr(AccelerationIncrement(pos, NEPTUNE_GM, this.Neptune.r));
    return acc;
  }
};
var body_grav_calc_t = class _body_grav_calc_t {
  constructor(tt, r, v, a) {
    this.tt = tt;
    this.r = r;
    this.v = v;
    this.a = a;
  }
  clone() {
    return new _body_grav_calc_t(this.tt, this.r.clone(), this.v.clone(), this.a.clone());
  }
};
var grav_sim_t = class {
  constructor(bary, grav) {
    this.bary = bary;
    this.grav = grav;
  }
};
function UpdatePosition(dt, r, v, a) {
  return new TerseVector(r.x + dt * (v.x + dt * a.x / 2), r.y + dt * (v.y + dt * a.y / 2), r.z + dt * (v.z + dt * a.z / 2));
}
function UpdateVelocity(dt, v, a) {
  return new TerseVector(v.x + dt * a.x, v.y + dt * a.y, v.z + dt * a.z);
}
function GravSim(tt2, calc1) {
  const dt = tt2 - calc1.tt;
  const bary2 = new major_bodies_t(tt2);
  const approx_pos = UpdatePosition(dt, calc1.r, calc1.v, calc1.a);
  const mean_acc = bary2.Acceleration(approx_pos).mean(calc1.a);
  const pos = UpdatePosition(dt, calc1.r, calc1.v, mean_acc);
  const vel = calc1.v.add(mean_acc.mul(dt));
  const acc = bary2.Acceleration(pos);
  const grav = new body_grav_calc_t(tt2, pos, vel, acc);
  return new grav_sim_t(bary2, grav);
}
var pluto_cache = [];
function ClampIndex(frac, nsteps) {
  const index = Math.floor(frac);
  if (index < 0)
    return 0;
  if (index >= nsteps)
    return nsteps - 1;
  return index;
}
function GravFromState(entry) {
  const state = BodyStateFromTable(entry);
  const bary = new major_bodies_t(state.tt);
  const r = state.r.add(bary.Sun.r);
  const v = state.v.add(bary.Sun.v);
  const a = bary.Acceleration(r);
  const grav = new body_grav_calc_t(state.tt, r, v, a);
  return new grav_sim_t(bary, grav);
}
function GetSegment(cache, tt) {
  const t0 = PlutoStateTable[0][0];
  if (tt < t0 || tt > PlutoStateTable[PLUTO_NUM_STATES - 1][0]) {
    return null;
  }
  const seg_index = ClampIndex((tt - t0) / PLUTO_TIME_STEP, PLUTO_NUM_STATES - 1);
  if (!cache[seg_index]) {
    const seg = cache[seg_index] = [];
    seg[0] = GravFromState(PlutoStateTable[seg_index]).grav;
    seg[PLUTO_NSTEPS - 1] = GravFromState(PlutoStateTable[seg_index + 1]).grav;
    let i;
    let step_tt = seg[0].tt;
    for (i = 1; i < PLUTO_NSTEPS - 1; ++i)
      seg[i] = GravSim(step_tt += PLUTO_DT, seg[i - 1]).grav;
    step_tt = seg[PLUTO_NSTEPS - 1].tt;
    var reverse = [];
    reverse[PLUTO_NSTEPS - 1] = seg[PLUTO_NSTEPS - 1];
    for (i = PLUTO_NSTEPS - 2; i > 0; --i)
      reverse[i] = GravSim(step_tt -= PLUTO_DT, reverse[i + 1]).grav;
    for (i = PLUTO_NSTEPS - 2; i > 0; --i) {
      const ramp = i / (PLUTO_NSTEPS - 1);
      seg[i].r = seg[i].r.mul(1 - ramp).add(reverse[i].r.mul(ramp));
      seg[i].v = seg[i].v.mul(1 - ramp).add(reverse[i].v.mul(ramp));
      seg[i].a = seg[i].a.mul(1 - ramp).add(reverse[i].a.mul(ramp));
    }
  }
  return cache[seg_index];
}
function CalcPlutoOneWay(entry, target_tt, dt) {
  let sim = GravFromState(entry);
  const n = Math.ceil((target_tt - sim.grav.tt) / dt);
  for (let i = 0; i < n; ++i)
    sim = GravSim(i + 1 === n ? target_tt : sim.grav.tt + dt, sim.grav);
  return sim;
}
function CalcPluto(time, helio) {
  let r, v, bary;
  const seg = GetSegment(pluto_cache, time.tt);
  if (!seg) {
    let sim;
    if (time.tt < PlutoStateTable[0][0])
      sim = CalcPlutoOneWay(PlutoStateTable[0], time.tt, -PLUTO_DT);
    else
      sim = CalcPlutoOneWay(PlutoStateTable[PLUTO_NUM_STATES - 1], time.tt, +PLUTO_DT);
    r = sim.grav.r;
    v = sim.grav.v;
    bary = sim.bary;
  } else {
    const left = ClampIndex((time.tt - seg[0].tt) / PLUTO_DT, PLUTO_NSTEPS - 1);
    const s1 = seg[left];
    const s2 = seg[left + 1];
    const acc = s1.a.mean(s2.a);
    const ra = UpdatePosition(time.tt - s1.tt, s1.r, s1.v, acc);
    const va = UpdateVelocity(time.tt - s1.tt, s1.v, acc);
    const rb = UpdatePosition(time.tt - s2.tt, s2.r, s2.v, acc);
    const vb = UpdateVelocity(time.tt - s2.tt, s2.v, acc);
    const ramp = (time.tt - s1.tt) / PLUTO_DT;
    r = ra.mul(1 - ramp).add(rb.mul(ramp));
    v = va.mul(1 - ramp).add(vb.mul(ramp));
  }
  if (helio) {
    if (!bary)
      bary = new major_bodies_t(time.tt);
    r = r.sub(bary.Sun.r);
    v = v.sub(bary.Sun.v);
  }
  return new StateVector(r.x, r.y, r.z, v.x, v.y, v.z, time);
}
var Rotation_JUP_EQJ = new RotationMatrix([
  [0.999432765338654, -0.0336771074697641, 0],
  [0.0303959428906285, 0.902057912352809, 0.430543388542295],
  [-0.0144994559663353, -0.430299169409101, 0.902569881273754]
]);
function HelioVector(body, date) {
  var time = MakeTime(date);
  if (body in vsop)
    return CalcVsop(vsop[body], time);
  if (body === Body.Pluto) {
    const p = CalcPluto(time, true);
    return new Vector(p.x, p.y, p.z, time);
  }
  if (body === Body.Sun)
    return new Vector(0, 0, 0, time);
  if (body === Body.Moon) {
    var e = CalcVsop(vsop.Earth, time);
    var m = GeoMoon(time);
    return new Vector(e.x + m.x, e.y + m.y, e.z + m.z, time);
  }
  if (body === Body.EMB) {
    const e2 = CalcVsop(vsop.Earth, time);
    const m2 = GeoMoon(time);
    const denom = 1 + EARTH_MOON_MASS_RATIO;
    return new Vector(e2.x + m2.x / denom, e2.y + m2.y / denom, e2.z + m2.z / denom, time);
  }
  if (body === Body.SSB)
    return CalcSolarSystemBarycenter(time);
  const star = UserDefinedStar(body);
  if (star) {
    const sphere = new Spherical(star.dec, 15 * star.ra, star.dist);
    return VectorFromSphere(sphere, time);
  }
  throw `HelioVector: Unknown body "${body}"`;
}
function CorrectLightTravel(func, time) {
  let ltime = time;
  let dt = 0;
  for (let iter = 0; iter < 10; ++iter) {
    const pos = func(ltime);
    const lt = pos.Length() / C_AUDAY;
    if (lt > 1)
      throw `Object is too distant for light-travel solver.`;
    const ltime2 = time.AddDays(-lt);
    dt = Math.abs(ltime2.tt - ltime.tt);
    if (dt < 1e-9)
      return pos;
    ltime = ltime2;
  }
  throw `Light-travel time solver did not converge: dt = ${dt}`;
}
var BodyPosition = class {
  constructor(observerBody, targetBody, aberration, observerPos) {
    this.observerBody = observerBody;
    this.targetBody = targetBody;
    this.aberration = aberration;
    this.observerPos = observerPos;
  }
  Position(time) {
    if (this.aberration) {
      this.observerPos = HelioVector(this.observerBody, time);
    } else {
    }
    const targetPos = HelioVector(this.targetBody, time);
    return new Vector(targetPos.x - this.observerPos.x, targetPos.y - this.observerPos.y, targetPos.z - this.observerPos.z, time);
  }
};
function BackdatePosition(date, observerBody, targetBody, aberration) {
  VerifyBoolean(aberration);
  const time = MakeTime(date);
  if (UserDefinedStar(targetBody)) {
    const tvec = HelioVector(targetBody, time);
    if (aberration) {
      const ostate = HelioState(observerBody, time);
      const rvec = new Vector(tvec.x - ostate.x, tvec.y - ostate.y, tvec.z - ostate.z, time);
      const s = C_AUDAY / rvec.Length();
      return new Vector(rvec.x + ostate.vx / s, rvec.y + ostate.vy / s, rvec.z + ostate.vz / s, time);
    }
    const ovec = HelioVector(observerBody, time);
    return new Vector(tvec.x - ovec.x, tvec.y - ovec.y, tvec.z - ovec.z, time);
  }
  let observerPos;
  if (aberration) {
    observerPos = new Vector(0, 0, 0, time);
  } else {
    observerPos = HelioVector(observerBody, time);
  }
  const bpos = new BodyPosition(observerBody, targetBody, aberration, observerPos);
  return CorrectLightTravel((t) => bpos.Position(t), time);
}
function GeoVector(body, date, aberration) {
  VerifyBoolean(aberration);
  const time = MakeTime(date);
  switch (body) {
    case Body.Earth:
      return new Vector(0, 0, 0, time);
    case Body.Moon:
      return GeoMoon(time);
    default:
      const vec = BackdatePosition(time, Body.Earth, body, aberration);
      vec.t = time;
      return vec;
  }
}
function ExportState(terse, time) {
  return new StateVector(terse.r.x, terse.r.y, terse.r.z, terse.v.x, terse.v.y, terse.v.z, time);
}
function HelioState(body, date) {
  const time = MakeTime(date);
  switch (body) {
    case Body.Sun:
      return new StateVector(0, 0, 0, 0, 0, 0, time);
    case Body.SSB:
      const bary = new major_bodies_t(time.tt);
      return new StateVector(-bary.Sun.r.x, -bary.Sun.r.y, -bary.Sun.r.z, -bary.Sun.v.x, -bary.Sun.v.y, -bary.Sun.v.z, time);
    case Body.Mercury:
    case Body.Venus:
    case Body.Earth:
    case Body.Mars:
    case Body.Jupiter:
    case Body.Saturn:
    case Body.Uranus:
    case Body.Neptune:
      const planet = CalcVsopPosVel(vsop[body], time.tt);
      return ExportState(planet, time);
    case Body.Pluto:
      return CalcPluto(time, true);
    case Body.Moon:
    case Body.EMB:
      const earth = CalcVsopPosVel(vsop.Earth, time.tt);
      const state = body == Body.Moon ? GeoMoonState(time) : GeoEmbState(time);
      return new StateVector(state.x + earth.r.x, state.y + earth.r.y, state.z + earth.r.z, state.vx + earth.v.x, state.vy + earth.v.y, state.vz + earth.v.z, time);
    default:
      if (UserDefinedStar(body)) {
        const vec = HelioVector(body, time);
        return new StateVector(vec.x, vec.y, vec.z, 0, 0, 0, time);
      }
      throw `HelioState: Unsupported body "${body}"`;
  }
}
function QuadInterp(tm, dt, fa, fm, fb) {
  let Q = (fb + fa) / 2 - fm;
  let R = (fb - fa) / 2;
  let S = fm;
  let x;
  if (Q == 0) {
    if (R == 0) {
      return null;
    }
    x = -S / R;
    if (x < -1 || x > 1)
      return null;
  } else {
    let u = R * R - 4 * Q * S;
    if (u <= 0)
      return null;
    let ru = Math.sqrt(u);
    let x1 = (-R + ru) / (2 * Q);
    let x2 = (-R - ru) / (2 * Q);
    if (-1 <= x1 && x1 <= 1) {
      if (-1 <= x2 && x2 <= 1)
        return null;
      x = x1;
    } else if (-1 <= x2 && x2 <= 1) {
      x = x2;
    } else {
      return null;
    }
  }
  let t = tm + x * dt;
  let df_dt = (2 * Q * x + R) / dt;
  return { t, df_dt };
}
function Search(f, t1, t2, options) {
  const dt_tolerance_seconds = VerifyNumber(options && options.dt_tolerance_seconds || 1);
  const dt_days = Math.abs(dt_tolerance_seconds / SECONDS_PER_DAY);
  let f1 = options && options.init_f1 || f(t1);
  let f2 = options && options.init_f2 || f(t2);
  let fmid = NaN;
  let iter = 0;
  let iter_limit = options && options.iter_limit || 20;
  let calc_fmid = true;
  while (true) {
    if (++iter > iter_limit)
      throw `Excessive iteration in Search()`;
    let tmid = InterpolateTime(t1, t2, 0.5);
    let dt = tmid.ut - t1.ut;
    if (Math.abs(dt) < dt_days) {
      return tmid;
    }
    if (calc_fmid)
      fmid = f(tmid);
    else
      calc_fmid = true;
    let q = QuadInterp(tmid.ut, t2.ut - tmid.ut, f1, fmid, f2);
    if (q) {
      let tq = MakeTime(q.t);
      let fq = f(tq);
      if (q.df_dt !== 0) {
        if (Math.abs(fq / q.df_dt) < dt_days) {
          return tq;
        }
        let dt_guess = 1.2 * Math.abs(fq / q.df_dt);
        if (dt_guess < dt / 10) {
          let tleft = tq.AddDays(-dt_guess);
          let tright = tq.AddDays(+dt_guess);
          if ((tleft.ut - t1.ut) * (tleft.ut - t2.ut) < 0) {
            if ((tright.ut - t1.ut) * (tright.ut - t2.ut) < 0) {
              let fleft = f(tleft);
              let fright = f(tright);
              if (fleft < 0 && fright >= 0) {
                f1 = fleft;
                f2 = fright;
                t1 = tleft;
                t2 = tright;
                fmid = fq;
                calc_fmid = false;
                continue;
              }
            }
          }
        }
      }
    }
    if (f1 < 0 && fmid >= 0) {
      t2 = tmid;
      f2 = fmid;
      continue;
    }
    if (fmid < 0 && f2 >= 0) {
      t1 = tmid;
      f1 = fmid;
      continue;
    }
    return null;
  }
}
function LongitudeOffset(diff) {
  let offset = diff;
  while (offset <= -180)
    offset += 360;
  while (offset > 180)
    offset -= 360;
  return offset;
}
function SearchSunLongitude(targetLon, dateStart, limitDays) {
  function sun_offset(t) {
    let pos = SunPosition(t);
    return LongitudeOffset(pos.elon - targetLon);
  }
  VerifyNumber(targetLon);
  VerifyNumber(limitDays);
  let t1 = MakeTime(dateStart);
  let t2 = t1.AddDays(limitDays);
  return Search(sun_offset, t1, t2, { dt_tolerance_seconds: 0.01 });
}
var AtmosphereInfo = class {
  constructor(pressure, temperature, density) {
    this.pressure = pressure;
    this.temperature = temperature;
    this.density = density;
  }
};
function Atmosphere(elevationMeters) {
  const P0 = 101325;
  const T0 = 288.15;
  const T1 = 216.65;
  if (!Number.isFinite(elevationMeters) || elevationMeters < -500 || elevationMeters > 1e5)
    throw `Invalid elevation: ${elevationMeters}`;
  let temperature;
  let pressure;
  if (elevationMeters <= 11e3) {
    temperature = T0 - 65e-4 * elevationMeters;
    pressure = P0 * Math.pow(T0 / temperature, -5.25577);
  } else if (elevationMeters <= 2e4) {
    temperature = T1;
    pressure = 22632 * Math.exp(-15768832e-11 * (elevationMeters - 11e3));
  } else {
    temperature = T1 + 1e-3 * (elevationMeters - 2e4);
    pressure = 5474.87 * Math.pow(T1 / temperature, 34.16319);
  }
  const density = pressure / temperature / (P0 / T0);
  return new AtmosphereInfo(pressure, temperature, density);
}
function HorizonDipAngle(observer, metersAboveGround) {
  const phi = observer.latitude * DEG2RAD;
  const sinphi = Math.sin(phi);
  const cosphi = Math.cos(phi);
  const c = 1 / Math.hypot(cosphi, sinphi * EARTH_FLATTENING);
  const s = c * (EARTH_FLATTENING * EARTH_FLATTENING);
  const ht_km = (observer.height - metersAboveGround) / 1e3;
  const ach = EARTH_EQUATORIAL_RADIUS_KM * c + ht_km;
  const ash = EARTH_EQUATORIAL_RADIUS_KM * s + ht_km;
  const radius_m = 1e3 * Math.hypot(ach * cosphi, ash * sinphi);
  const k = 0.175 * Math.pow(1 - 65e-4 / 283.15 * (observer.height - 2 / 3 * metersAboveGround), 3.256);
  return RAD2DEG * -(Math.sqrt(2 * (1 - k) * metersAboveGround / radius_m) / (1 - k));
}
function BodyRadiusAu(body) {
  switch (body) {
    case Body.Sun:
      return SUN_RADIUS_AU;
    case Body.Moon:
      return MOON_EQUATORIAL_RADIUS_AU;
    default:
      return 0;
  }
}
function SearchRiseSet(body, observer, direction, dateStart, limitDays, metersAboveGround = 0) {
  if (!Number.isFinite(metersAboveGround) || metersAboveGround < 0)
    throw `Invalid value for metersAboveGround: ${metersAboveGround}`;
  const body_radius_au = BodyRadiusAu(body);
  const atmos = Atmosphere(observer.height - metersAboveGround);
  const dip = HorizonDipAngle(observer, metersAboveGround);
  const altitude = dip - REFRACTION_NEAR_HORIZON * atmos.density;
  return InternalSearchAltitude(body, observer, direction, dateStart, limitDays, body_radius_au, altitude);
}
var AscentInfo = class {
  constructor(tx, ty, ax, ay) {
    this.tx = tx;
    this.ty = ty;
    this.ax = ax;
    this.ay = ay;
  }
};
function FindAscent(depth, altdiff, max_deriv_alt, t1, t2, a1, a2) {
  if (a1 < 0 && a2 >= 0) {
    return new AscentInfo(t1, t2, a1, a2);
  }
  if (a1 >= 0 && a2 < 0) {
    return null;
  }
  if (depth > 17) {
    throw `Excessive recursion in rise/set ascent search.`;
  }
  const dt = t2.ut - t1.ut;
  if (dt * SECONDS_PER_DAY < 1)
    return null;
  const da = Math.min(Math.abs(a1), Math.abs(a2));
  if (da > max_deriv_alt * (dt / 2)) {
    return null;
  }
  const tmid = new AstroTime((t1.ut + t2.ut) / 2);
  const amid = altdiff(tmid);
  return FindAscent(1 + depth, altdiff, max_deriv_alt, t1, tmid, a1, amid) || FindAscent(1 + depth, altdiff, max_deriv_alt, tmid, t2, amid, a2);
}
function MaxAltitudeSlope(body, latitude) {
  if (latitude < -90 || latitude > 90)
    throw `Invalid geographic latitude: ${latitude}`;
  let deriv_ra;
  let deriv_dec;
  switch (body) {
    case Body.Moon:
      deriv_ra = 4.5;
      deriv_dec = 8.2;
      break;
    case Body.Sun:
      deriv_ra = 0.8;
      deriv_dec = 0.5;
      break;
    case Body.Mercury:
      deriv_ra = -1.6;
      deriv_dec = 1;
      break;
    case Body.Venus:
      deriv_ra = -0.8;
      deriv_dec = 0.6;
      break;
    case Body.Mars:
      deriv_ra = -0.5;
      deriv_dec = 0.4;
      break;
    case Body.Jupiter:
    case Body.Saturn:
    case Body.Uranus:
    case Body.Neptune:
    case Body.Pluto:
      deriv_ra = -0.2;
      deriv_dec = 0.2;
      break;
    case Body.Star1:
    case Body.Star2:
    case Body.Star3:
    case Body.Star4:
    case Body.Star5:
    case Body.Star6:
    case Body.Star7:
    case Body.Star8:
      deriv_ra = -8e-3;
      deriv_dec = 8e-3;
      break;
    default:
      throw `Body not allowed for altitude search: ${body}`;
  }
  const latrad = DEG2RAD * latitude;
  return Math.abs((360 / SOLAR_DAYS_PER_SIDEREAL_DAY - deriv_ra) * Math.cos(latrad)) + Math.abs(deriv_dec * Math.sin(latrad));
}
function InternalSearchAltitude(body, observer, direction, dateStart, limitDays, bodyRadiusAu, targetAltitude) {
  VerifyObserver(observer);
  VerifyNumber(limitDays);
  VerifyNumber(bodyRadiusAu);
  VerifyNumber(targetAltitude);
  if (targetAltitude < -90 || targetAltitude > 90)
    throw `Invalid target altitude angle: ${targetAltitude}`;
  const RISE_SET_DT = 0.42;
  const max_deriv_alt = MaxAltitudeSlope(body, observer.latitude);
  function altdiff(time) {
    const ofdate = Equator(body, time, observer, true, true);
    const hor = Horizon(time, observer, ofdate.ra, ofdate.dec);
    const altitude = hor.altitude + RAD2DEG * Math.asin(bodyRadiusAu / ofdate.dist);
    return direction * (altitude - targetAltitude);
  }
  const startTime = MakeTime(dateStart);
  let t1 = startTime;
  let t2 = startTime;
  let a1 = altdiff(t1);
  let a2 = a1;
  for (; ; ) {
    if (limitDays < 0) {
      t1 = t2.AddDays(-RISE_SET_DT);
      a1 = altdiff(t1);
    } else {
      t2 = t1.AddDays(+RISE_SET_DT);
      a2 = altdiff(t2);
    }
    const ascent = FindAscent(0, altdiff, max_deriv_alt, t1, t2, a1, a2);
    if (ascent) {
      const time = Search(altdiff, ascent.tx, ascent.ty, {
        dt_tolerance_seconds: 0.1,
        init_f1: ascent.ax,
        init_f2: ascent.ay
      });
      if (time) {
        if (limitDays < 0) {
          if (time.ut < startTime.ut + limitDays)
            return null;
        } else {
          if (time.ut > startTime.ut + limitDays)
            return null;
        }
        return time;
      }
      throw `Rise/set search failed after finding ascent: t1=${t1}, t2=${t2}, a1=${a1}, a2=${a2}`;
    }
    if (limitDays < 0) {
      if (t1.ut < startTime.ut + limitDays)
        return null;
      t2 = t1;
      a2 = a1;
    } else {
      if (t2.ut > startTime.ut + limitDays)
        return null;
      t1 = t2;
      a1 = a2;
    }
  }
}
var ApsisKind;
(function(ApsisKind2) {
  ApsisKind2[ApsisKind2["Pericenter"] = 0] = "Pericenter";
  ApsisKind2[ApsisKind2["Apocenter"] = 1] = "Apocenter";
})(ApsisKind || (ApsisKind = {}));
function VectorFromSphere(sphere, time) {
  time = MakeTime(time);
  const radlat = sphere.lat * DEG2RAD;
  const radlon = sphere.lon * DEG2RAD;
  const rcoslat = sphere.dist * Math.cos(radlat);
  return new Vector(rcoslat * Math.cos(radlon), rcoslat * Math.sin(radlon), sphere.dist * Math.sin(radlat), time);
}
function Refraction(refraction, altitude) {
  let refr;
  VerifyNumber(altitude);
  if (altitude < -90 || altitude > 90)
    return 0;
  if (refraction === "normal" || refraction === "jplhor") {
    let hd = altitude;
    if (hd < -1)
      hd = -1;
    refr = 1.02 / Math.tan((hd + 10.3 / (hd + 5.11)) * DEG2RAD) / 60;
    if (refraction === "normal" && altitude < -1) {
      refr *= (altitude + 90) / 89;
    }
  } else if (!refraction) {
    refr = 0;
  } else {
    throw `Invalid refraction option: ${refraction}`;
  }
  return refr;
}
var EclipseKind;
(function(EclipseKind2) {
  EclipseKind2["Penumbral"] = "penumbral";
  EclipseKind2["Partial"] = "partial";
  EclipseKind2["Annular"] = "annular";
  EclipseKind2["Total"] = "total";
})(EclipseKind || (EclipseKind = {}));
var NodeEventKind;
(function(NodeEventKind2) {
  NodeEventKind2[NodeEventKind2["Invalid"] = 0] = "Invalid";
  NodeEventKind2[NodeEventKind2["Ascending"] = 1] = "Ascending";
  NodeEventKind2[NodeEventKind2["Descending"] = -1] = "Descending";
})(NodeEventKind || (NodeEventKind = {}));

// calendars.mjs
var import_panchangam_js = __toESM(require_dist(), 1);
var import_myanmar_calendar = __toESM(require_mc(), 1);
var DAY_MS = 864e5;
var TEHRAN_TIME_ZONE = "Asia/Tehran";
var TEHRAN_OBSERVER = new Observer(35.6892, 51.389, 1100);
var INDIA_OBSERVER = new import_panchangam_js.Observer(28.6139, 77.209, 216);
var bahaiNewYearDates = /* @__PURE__ */ new Map();
var tehranSunsets = /* @__PURE__ */ new Map();
var bahaiCycleYearNames = [
  "Alif",
  "B\xE1\u2019",
  "Ab",
  "D\xE1l",
  "B\xE1b",
  "V\xE1v",
  "Abad",
  "J\xE1d",
  "Bah\xE1",
  "\u1E24ubb",
  "Bahh\xE1j",
  "Jav\xE1b",
  "A\u1E25ad",
  "Vahh\xE1b",
  "Vid\xE1d",
  "Bad\xED\u02BF",
  "Bah\xED",
  "Abh\xE1",
  "V\xE1\u1E25id"
];
var CALENDAR_IDS = Object.freeze([
  "bahai",
  "persian",
  "chinese",
  "taiwanese",
  "islamic",
  "jewish",
  "buddhist",
  "hindu",
  "ethiopian",
  "saka",
  "japanese",
  "julian",
  "iso-week"
]);
function utcDate(year, month, day) {
  const date = /* @__PURE__ */ new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}
function dayOfYear(year, month, day) {
  return Math.floor((utcDate(year, month, day) - utcDate(year, 1, 1)) / DAY_MS) + 1;
}
function formatIntlDate(date, calendars, locale) {
  for (const calendar of calendars) {
    try {
      const formatter = new Intl.DateTimeFormat(locale, {
        calendar,
        day: "numeric",
        era: "short",
        month: "long",
        year: "numeric"
      });
      const resolved = formatter.resolvedOptions();
      if (resolved.calendar === calendar && resolved.locale.split("-")[0] === locale.split("-")[0]) {
        const formatted = formatter.format(date).replace(/([^\s])\(/g, "$1 (");
        return { calendar, formatted, locale: resolved.locale };
      }
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
    }
  }
  return null;
}
function formatWeekdayDate(date, calendar, locale, eraOverride = null) {
  const formatter = new Intl.DateTimeFormat(locale, {
    calendar,
    day: "numeric",
    era: "short",
    month: "long",
    weekday: "long",
    year: "numeric"
  });
  const parts = formatter.formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  const dayIndex = parts.findIndex((part) => part.type === "day");
  const dayLiteral = (parts.slice(dayIndex + 1).find((part) => part.type === "literal")?.value ?? " ").replace(/,/g, "");
  const weekday = value("weekday");
  const era2 = eraOverride ?? value("era");
  const separator = locale.startsWith("fa") || locale.startsWith("ar") ? "\u060C" : ",";
  return `${weekday}${separator} ${value("day")}${dayLiteral}${value("month")} ${value("year")} ${era2}`.trim();
}
function formatChineseDay(day) {
  const digits = ["\u3007", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D"];
  if (day <= 10) return day === 10 ? "\u5341" : digits[day];
  if (day < 20) return `\u5341${digits[day % 10]}`;
  if (day === 20) return "\u4E8C\u5341";
  if (day < 30) return `\u4E8C\u5341${digits[day % 10]}`;
  return "\u4E09\u5341";
}
function formatEnglishWeekdayDayMonth(date, calendar) {
  const parts = new Intl.DateTimeFormat("en", {
    calendar,
    day: "numeric",
    era: "short",
    month: "long",
    weekday: "long",
    year: "numeric"
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  const year = value("relatedYear") || value("year");
  const yearName = value("yearName");
  const era2 = value("era");
  return `${value("weekday")}, ${value("day")} ${value("month")}, ${year}${yearName ? ` (${yearName})` : ""}${era2 ? ` ${era2}` : ""}`;
}
function formatChineseCalendarDate(date) {
  const parts = new Intl.DateTimeFormat("zh-CN", {
    calendar: "chinese",
    day: "numeric",
    month: "long",
    weekday: "long",
    year: "numeric"
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  const day = Number(value("day"));
  return `${value("relatedYear")}${value("yearName")}\u5E74${value("month")}${formatChineseDay(day)}\u65E5\uFF0C${value("weekday")}`;
}
function formatTaiwaneseDate(date) {
  const parts = new Intl.DateTimeFormat("zh-TW", {
    calendar: "roc",
    day: "numeric",
    month: "numeric",
    weekday: "long",
    year: "numeric"
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("era")}${value("year")}\u5E74${value("month")}\u6708${value("day")}\u65E5\uFF0C${value("weekday")}`;
}
function zonedDateParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en", {
    day: "numeric",
    hour: "numeric",
    hourCycle: "h23",
    minute: "numeric",
    month: "numeric",
    second: "numeric",
    timeZone,
    year: "numeric"
  }).formatToParts(date);
  return Object.fromEntries(
    parts.filter((part) => part.type !== "literal").map(({ type, value }) => [type, Number(value)])
  );
}
function zonedMidnight(year, month, day, timeZone) {
  const target = utcDate(year, month, day).getTime();
  let timestamp = target;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const parts = zonedDateParts(new Date(timestamp), timeZone);
    const represented = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    );
    const correction = target - represented;
    timestamp += correction;
    if (correction === 0) break;
  }
  return new Date(timestamp);
}
function tehranSunset(year, month, day) {
  const key = `${year}-${month}-${day}`;
  if (tehranSunsets.has(key)) return tehranSunsets.get(key);
  const sunset = SearchRiseSet(
    Body.Sun,
    TEHRAN_OBSERVER,
    -1,
    utcDate(year, month, day),
    1
  )?.date ?? null;
  tehranSunsets.set(key, sunset);
  return sunset;
}
function bahaiNewYearDate(year) {
  const cached = bahaiNewYearDates.get(year);
  if (cached) return new Date(cached);
  const equinox = SearchSunLongitude(0, utcDate(year, 3, 18), 5);
  if (!equinox) throw new RangeError(`Could not calculate the ${year} vernal equinox`);
  const parts = zonedDateParts(equinox.date, TEHRAN_TIME_ZONE);
  const dayStart = zonedMidnight(parts.year, parts.month, parts.day, TEHRAN_TIME_ZONE);
  const nextDay = utcDate(parts.year, parts.month, parts.day);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const nextDayStart = zonedMidnight(
    nextDay.getUTCFullYear(),
    nextDay.getUTCMonth() + 1,
    nextDay.getUTCDate(),
    TEHRAN_TIME_ZONE
  );
  const date = utcDate(parts.year, parts.month, parts.day);
  if (equinox.date.getTime() - dayStart.getTime() >= nextDayStart.getTime() - equinox.date.getTime()) {
    date.setUTCDate(date.getUTCDate() + 1);
  }
  bahaiNewYearDates.set(year, date.getTime());
  return date;
}
function currentBahaiDate(date) {
  const parts = zonedDateParts(date, TEHRAN_TIME_ZONE);
  const sunset = tehranSunset(parts.year, parts.month, parts.day);
  if (!sunset) throw new RangeError("Could not calculate the Tehran sunset for today's Bad\xED\u2018 date");
  const effectiveDate = utcDate(parts.year, parts.month, parts.day);
  if (date >= sunset) effectiveDate.setUTCDate(effectiveDate.getUTCDate() + 1);
  return effectiveDate;
}
function formatJulianDate(year, month, day, locale = "en") {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const julianDay = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  const c = julianDay + 32082;
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor(1461 * d / 4);
  const julianMonth = Math.floor((5 * e + 2) / 153);
  const julianDayOfMonth = e - Math.floor((153 * julianMonth + 2) / 5) + 1;
  const outputMonth = julianMonth + 3 - 12 * Math.floor(julianMonth / 10);
  const outputYear = d - 4800 + Math.floor(julianMonth / 10);
  const months = locale === "la" ? [
    "Ianuarii",
    "Februarii",
    "Martii",
    "Aprilis",
    "Maii",
    "Iunii",
    "Iulii",
    "Augusti",
    "Septembris",
    "Octobris",
    "Novembris",
    "Decembris"
  ] : [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  return locale === "en" ? `${months[outputMonth - 1]} ${julianDayOfMonth}, ${outputYear}` : `${julianDayOfMonth} ${months[outputMonth - 1]} ${outputYear}`;
}
function formatIsoWeekDate(year, month, day) {
  const date = utcDate(year, month, day);
  const weekday = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - weekday);
  const weekYear = date.getUTCFullYear();
  const week = Math.ceil(dayOfYear(weekYear, date.getUTCMonth() + 1, date.getUTCDate()) / 7);
  return `${weekYear}-W${String(week).padStart(2, "0")}-${weekday}`;
}
function bahaiStartYear(year, month, day) {
  const currentDate = utcDate(year, month, day);
  return currentDate >= bahaiNewYearDate(year) ? year : year - 1;
}
function formatBahaiDate(year, month, day, locale = "en") {
  const currentDate = utcDate(year, month, day);
  const startYear = bahaiStartYear(year, month, day);
  const start = bahaiNewYearDate(startYear);
  const nextStart = bahaiNewYearDate(startYear + 1);
  const dayOfYear2 = Math.floor((currentDate - start) / DAY_MS) + 1;
  const intercalaryDays = (nextStart - start) / DAY_MS === 366 ? 5 : 4;
  const yearNumber = startYear - 1843;
  const monthNames = [
    "Bah\xE1",
    "Jal\xE1l",
    "Jam\xE1l",
    "\u2018A\u1E93amat",
    "N\xFAr",
    "Ra\u1E25mat",
    "Kalim\xE1t",
    "Kam\xE1l",
    "Asm\xE1\u2019",
    "\u2018Izzat",
    "Mash\xEDyyat",
    "\u2018Ilm",
    "Qudrat",
    "Qawl",
    "Mas\xE1\u2019il",
    "Sharaf",
    "Sul\u1E6D\xE1n",
    "Mulk",
    "\u2018Al\xE1\u2019"
  ];
  const persianMonthNames = [
    "\u0628\u0647\u0627\u0621",
    "\u062C\u0644\u0627\u0644",
    "\u062C\u0645\u0627\u0644",
    "\u0639\u0638\u0645\u062A",
    "\u0646\u0648\u0631",
    "\u0631\u062D\u0645\u062A",
    "\u06A9\u0644\u0645\u0627\u062A",
    "\u06A9\u0645\u0627\u0644",
    "\u0627\u0633\u0645\u0627\u0621",
    "\u0639\u0632\u0629",
    "\u0645\u0634\u06CC\u062A",
    "\u0639\u0644\u0645",
    "\u0642\u062F\u0631\u062A",
    "\u0642\u0648\u0644",
    "\u0645\u064E\u0633\u0627\u0626\u0644",
    "\u0634\u0631\u0641",
    "\u0633\u0644\u0637\u0627\u0646",
    "\u0645\u0644\u06A9",
    "\u0639\u0644\u0627\u0621"
  ];
  const englishWeekdayNames = [
    "Jam\xE1l",
    "Kam\xE1l",
    "Fi\u1E0D\xE1l",
    "\u02BBId\xE1l",
    "Istijl\xE1l",
    "Istiql\xE1l",
    "Jal\xE1l"
  ];
  const persianWeekdayNames = [
    "\u062C\u0645\u0627\u0644",
    "\u06A9\u0645\u0627\u0644",
    "\u0641\u0636\u0627\u0644",
    "\u0639\u062F\u0627\u0644",
    "\u0627\u0633\u062A\u062C\u0644\u0627\u0644",
    "\u0627\u0633\u062A\u0642\u0644\u0627\u0644",
    "\u062C\u0644\u0627\u0644"
  ];
  const persianNumber = (value) => new Intl.NumberFormat(locale, { useGrouping: false }).format(value);
  const weekday = currentDate.getUTCDay();
  if (dayOfYear2 <= 342) {
    const monthNumber = Math.floor((dayOfYear2 - 1) / 19) + 1;
    const dayNumber = (dayOfYear2 - 1) % 19 + 1;
    if (locale.startsWith("fa")) {
      return `${persianWeekdayNames[weekday]}\u060C ${persianNumber(dayNumber)} ${persianMonthNames[monthNumber - 1]} ${persianNumber(yearNumber)} \u0628\u0647\u0627\u0626\u06CC`;
    }
    return `${englishWeekdayNames[weekday]}, ${dayNumber} ${monthNames[monthNumber - 1]} ${yearNumber} B.E.`;
  }
  if (dayOfYear2 <= 342 + intercalaryDays) {
    if (locale.startsWith("fa")) {
      return `${persianWeekdayNames[weekday]}\u060C ${persianNumber(dayOfYear2 - 342)} \u0627\u06CC\u0627\u0645 \u0647\u0627\u0621 ${persianNumber(yearNumber)} \u0628\u0647\u0627\u0626\u06CC`;
    }
    return `${englishWeekdayNames[weekday]}, ${dayOfYear2 - 342} Ayy\xE1m-i-H\xE1 ${yearNumber} B.E.`;
  }
  if (locale.startsWith("fa")) {
    return `${persianWeekdayNames[weekday]}\u060C ${persianNumber(dayOfYear2 - 342 - intercalaryDays)} \u0639\u0644\u0627\u0621 ${persianNumber(yearNumber)} \u0628\u0647\u0627\u0626\u06CC`;
  }
  return `${englishWeekdayNames[weekday]}, ${dayOfYear2 - 342 - intercalaryDays} \u2018Al\xE1\u2019 ${yearNumber} B.E.`;
}
function ordinal(value) {
  const remainder = value % 100;
  const suffix = remainder >= 11 && remainder <= 13 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[value % 10] ?? "th";
  return `${value}${suffix}`;
}
function describeBahaiCycles(year) {
  const yearInVahid = (year - 1) % 19 + 1;
  const vahid = Math.floor((year - 1) % 361 / 19) + 1;
  const kull = Math.floor((year - 1) / 361) + 1;
  const yearName = bahaiCycleYearNames[yearInVahid - 1];
  return `${year}\xA0BE is the ${ordinal(yearInVahid)} year (${yearName}) of the ${ordinal(vahid)} V\xE1\u1E25id of the ${ordinal(kull)} Kull-i-S\u035Fhay\u02BC`;
}
function makeVariant(label, date, nativeDate, nativeLocale, nativeLabel, detail) {
  return { label, date, nativeDate, nativeLocale, nativeLabel, detail };
}
function formatBuddhistDate(date, locale) {
  return formatIntlDate(date, ["buddhist"], locale)?.formatted ?? "Not available in this browser";
}
function formatMyanmarDate(date, locale = "en") {
  const parts = {
    year: date.getFullYear(),
    month: date.getMonth(),
    day: date.getDate()
  };
  const localNoon = new Date(parts.year, parts.month, parts.day, 12);
  return import_myanmar_calendar.default.toMyanmar(localNoon, locale === "my" ? "mm" : locale);
}
function formatHinduPanchang(date, calendarType, locale) {
  const panchang = (0, import_panchangam_js.getPanchangam)(date, INDIA_OBSERVER, {
    calendarType,
    locale,
    timeZone: "Asia/Kolkata"
  });
  const { names, samvat } = panchang;
  const year = new Intl.NumberFormat(locale, { useGrouping: false }).format(samvat.vikram);
  const yearLabel = locale === "hi" ? "\u0935\u093F\u0915\u094D\u0930\u092E \u0938\u0902\u0935\u0924" : "Vikram Samvat";
  return `${names.paksha} ${names.tithi} \xB7 ${names.masa} \xB7 ${yearLabel} ${year}`;
}
function makeRow(id, label, date, detail, nativeDate, nativeLocale, nativeLabel, variants = null) {
  return { id, label, date, detail, nativeDate, nativeLocale, nativeLabel, variants };
}
function formatCalendarDates(date = /* @__PURE__ */ new Date(), locale = void 0) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError("Expected a valid Date");
  }
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const deviceLocale = locale ?? Intl.DateTimeFormat().resolvedOptions().locale;
  const bahaiCurrentDate = currentBahaiDate(date);
  const bahaiYear = bahaiCurrentDate.getUTCFullYear();
  const bahaiMonth = bahaiCurrentDate.getUTCMonth() + 1;
  const bahaiDay = bahaiCurrentDate.getUTCDate();
  const bahaiStartYearValue = bahaiStartYear(bahaiYear, bahaiMonth, bahaiDay);
  const persianRow = makeRow(
    "persian",
    "Persian",
    formatWeekdayDate(date, "persian", "en", "SH"),
    "Solar Hijri calendar",
    formatWeekdayDate(date, "persian", "fa-IR"),
    "fa-IR",
    "\u0641\u0627\u0631\u0633\u06CC"
  );
  const bahaiRow = makeRow(
    "bahai",
    "Bah\xE1\u2019\xED (Bad\xED\u2018)",
    formatBahaiDate(bahaiYear, bahaiMonth, bahaiDay),
    describeBahaiCycles(bahaiStartYearValue - 1843),
    formatBahaiDate(bahaiYear, bahaiMonth, bahaiDay, "fa-IR"),
    "fa-IR",
    "\u0641\u0627\u0631\u0633\u06CC"
  );
  const chineseResult = formatIntlDate(date, ["chinese"], "en");
  const chineseRow = makeRow(
    "chinese",
    "Chinese",
    chineseResult ? formatEnglishWeekdayDayMonth(date, "chinese") : "Not available in this browser",
    "Traditional lunisolar calendar",
    formatChineseCalendarDate(date),
    "zh-CN",
    "\u7B80\u4F53\u4E2D\u6587"
  );
  const taiwaneseResult = formatIntlDate(date, ["roc"], "en");
  const taiwaneseRow = makeRow(
    "taiwanese",
    "Taiwanese (Minguo)",
    taiwaneseResult ? formatEnglishWeekdayDayMonth(date, "roc") : "Not available in this browser",
    "Republic of China calendar",
    formatTaiwaneseDate(date),
    "zh-TW",
    "\u7E41\u9AD4\u4E2D\u6587"
  );
  const islamicResult = formatIntlDate(date, ["islamic-umalqura", "islamic-civil"], "en");
  const islamicCalendar = islamicResult?.calendar;
  const islamicRow = makeRow(
    "islamic",
    "Islamic",
    formatWeekdayDate(date, islamicCalendar ?? "islamic-umalqura", "en"),
    islamicCalendar === "islamic-civil" ? "Islamic civil calendar; dates may differ in other Islamic traditions" : "Umm al-Qura; dates may differ in other Islamic traditions",
    formatWeekdayDate(date, islamicCalendar ?? "islamic-umalqura", "ar-SA-u-nu-arab"),
    "ar-SA-u-nu-arab",
    "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"
  );
  const jewishRow = makeRow(
    "jewish",
    "Jewish",
    formatWeekdayDate(date, "hebrew", "en"),
    "Hebrew calendar",
    formatWeekdayDate(date, "hebrew", "he-IL"),
    "he-IL",
    "\u05E2\u05D1\u05E8\u05D9\u05EA"
  );
  const intlCalendarRows = [
    ["ethiopian", "Ethiopian", ["ethiopic"], "Ethiopian calendar", "am-ET", "\u12A0\u121B\u122D\u129B"],
    ["saka", "Indian National (Saka)", ["indian"], "Indian National calendar", "hi-IN", "\u0939\u093F\u0928\u094D\u0926\u0940"],
    ["japanese", "Japanese era", ["japanese"], "Japanese era year", "ja-JP", "\u65E5\u672C\u8A9E"]
  ].map(([id, label, calendars, detail, nativeLocale, nativeLabel]) => {
    const result = formatIntlDate(date, calendars, "en");
    const nativeResult = formatIntlDate(date, calendars, nativeLocale);
    return makeRow(
      id,
      label,
      result?.formatted ?? "Not available in this browser",
      result ? detail : `This browser does not provide the ${label} calendar through Intl.`,
      nativeResult?.formatted ?? "Native format unavailable",
      nativeResult?.locale ?? nativeLocale,
      nativeLabel
    );
  });
  const rows = [bahaiRow, persianRow, chineseRow, taiwaneseRow, islamicRow, jewishRow, ...intlCalendarRows];
  const buddhistVariants = [
    makeVariant(
      "Thailand \xB7 Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "th-TH"),
      "th-TH",
      "\u0E44\u0E17\u0E22",
      "Thai Buddhist Era over the Gregorian civil date."
    ),
    makeVariant(
      "Myanmar \xB7 traditional lunisolar",
      formatMyanmarDate(date, "en"),
      formatMyanmarDate(date, "my"),
      "my-MM",
      "\u1019\u103C\u1014\u103A\u1019\u102C",
      "Myanmar lunisolar calendar conversion."
    ),
    makeVariant(
      "Sri Lanka \xB7 Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "si-LK"),
      "si-LK",
      "\u0DC3\u0DD2\u0D82\u0DC4\u0DBD",
      "Civil Buddhist Era date; local lunar observances are not represented."
    ),
    makeVariant(
      "Cambodia \xB7 Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "km-KH"),
      "km-KH",
      "\u1781\u17D2\u1798\u17C2\u179A",
      "Civil Buddhist Era date; local lunar observances are not represented."
    ),
    makeVariant(
      "Laos \xB7 Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "lo-LA"),
      "lo-LA",
      "\u0EA5\u0EB2\u0EA7",
      "Civil Buddhist Era date; local lunar observances are not represented."
    )
  ];
  rows.splice(6, 0, makeRow(
    "buddhist",
    "Buddhist",
    "Multiple regional variants",
    "Country-specific Buddhist dates differ; civil-era formats and the Myanmar lunisolar calendar are shown separately.",
    "\u0E2B\u0E25\u0E32\u0E22\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E15\u0E32\u0E21\u0E20\u0E39\u0E21\u0E34\u0E20\u0E32\u0E04",
    "th-TH",
    "\u0E44\u0E17\u0E22",
    buddhistVariants
  ));
  const hinduVariants = ["amanta", "purnimanta"].map((calendarType) => {
    const name = calendarType === "amanta" ? "Am\u0101nta" : "P\u016Br\u1E47im\u0101nta";
    return makeVariant(
      `${name} \xB7 Drik \xB7 New Delhi`,
      formatHinduPanchang(date, calendarType, "en"),
      formatHinduPanchang(date, calendarType, "hi"),
      "hi-IN",
      "\u0939\u093F\u0928\u094D\u0926\u0940",
      "Drik Pa\xF1c\u0101\u1E45ga at New Delhi, India; day is anchored to local sunrise."
    );
  });
  rows.splice(7, 0, makeRow(
    "hindu",
    "Hindu (Pa\xF1c\u0101\u1E45ga)",
    "Am\u0101nta and P\u016Br\u1E47im\u0101nta",
    "Two Drik month-reckoning variants are shown using New Delhi as the India reference location.",
    "\u0905\u092E\u093E\u0928\u094D\u0924 \u0914\u0930 \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E\u0928\u094D\u0924",
    "hi-IN",
    "\u0939\u093F\u0928\u094D\u0926\u0940",
    hinduVariants
  ));
  rows.push(makeRow(
    "julian",
    "Julian",
    formatJulianDate(year, month, day),
    "Proleptic Julian calendar.",
    formatJulianDate(year, month, day, "la"),
    "la",
    "Latin"
  ));
  rows.push(makeRow(
    "iso-week",
    "ISO week date",
    formatIsoWeekDate(year, month, day),
    "ISO 8601 week-year, week, and weekday.",
    formatIsoWeekDate(year, month, day),
    "en",
    "ISO 8601"
  ));
  return rows;
}
var calendarInternals = Object.freeze({
  bahaiNewYearDate,
  currentBahaiDate,
  formatBahaiDate,
  formatHinduPanchang,
  formatIsoWeekDate,
  formatJulianDate,
  formatMyanmarDate,
  tehranSunset
});

// app.mjs
var THEME_KEY = "multi-calendar-theme";
var dateElement = document.querySelector("#gregorian-date");
var noteElement = document.querySelector("#today-note");
var calendarGrid = document.querySelector("#calendar-grid");
var themeToggle = document.querySelector("#theme-toggle");
var themeColor = document.querySelector('meta[name="theme-color"]');
function storageErrorIsExpected(error) {
  return error instanceof DOMException && ["QuotaExceededError", "SecurityError"].includes(error.name);
}
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.textContent = isDark ? "\u2600" : "\u263E";
  themeColor.content = isDark ? "#101827" : "#f3f5f8";
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    if (!storageErrorIsExpected(error)) throw error;
  }
}
function renderCalendars(now = /* @__PURE__ */ new Date()) {
  const locale = navigator.language || "en";
  dateElement.textContent = `${new Intl.DateTimeFormat(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(now)} \xB7 AD`;
  noteElement.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time";
  const fragment = document.createDocumentFragment();
  for (const calendar of formatCalendarDates(now, locale)) {
    const card = document.createElement("article");
    card.className = calendar.variants ? "calendar-card has-variants" : "calendar-card";
    const name = document.createElement("div");
    name.className = "calendar-name";
    name.textContent = calendar.label;
    if (!calendar.variants) {
      const date = document.createElement("div");
      date.className = "calendar-date";
      date.textContent = calendar.date;
      const nativeBlock = createNativeBlock(calendar.nativeDate, calendar.nativeLocale, calendar.nativeLabel);
      const detail = document.createElement("div");
      detail.className = "calendar-detail";
      detail.textContent = calendar.detail;
      card.append(name, date, nativeBlock, detail);
    } else {
      const intro = document.createElement("div");
      intro.className = "calendar-detail variant-intro";
      intro.textContent = calendar.detail;
      const variants = document.createElement("div");
      variants.className = "calendar-variants";
      for (const variant of calendar.variants) {
        const row = document.createElement("section");
        row.className = "calendar-variant";
        const label = document.createElement("div");
        label.className = "variant-name";
        label.textContent = variant.label;
        const date = document.createElement("div");
        date.className = "calendar-date";
        date.textContent = variant.date;
        const nativeBlock = createNativeBlock(variant.nativeDate, variant.nativeLocale, variant.nativeLabel);
        const detail = document.createElement("div");
        detail.className = "calendar-detail";
        detail.textContent = variant.detail;
        row.append(label, date, nativeBlock, detail);
        variants.append(row);
      }
      card.append(name, intro, variants);
    }
    fragment.append(card);
  }
  calendarGrid.replaceChildren(fragment);
}
function createNativeBlock(value, locale, label) {
  const block = document.createElement("div");
  block.className = "native-block";
  const nativeLabel = document.createElement("div");
  nativeLabel.className = "visually-hidden";
  nativeLabel.textContent = label;
  const native = document.createElement("div");
  native.className = "native-date";
  native.lang = locale;
  native.dir = "auto";
  native.textContent = value;
  block.append(nativeLabel, native);
  return block;
}
var savedTheme = null;
try {
  savedTheme = localStorage.getItem(THEME_KEY);
} catch (error) {
  if (!storageErrorIsExpected(error)) throw error;
}
setTheme(savedTheme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
renderCalendars();
setInterval(renderCalendars, 6e4);
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed", error);
    });
  });
}
