export interface VenueInfo {
  name: string;
  address: string;
  mapsUrl: string;
  embedUrl: string;
}

export interface WeddingFunction {
  id: "haldi" | "mehendi" | "sangeet" | "wedding" | "reception";
  name: string;
  hindiName: string;
  shortDate: string;
  fullDate: string;
  time: string;
  startIso: string;
  endIso: string;
  allDayDate?: string;
  image: string;
  dressCode: string;
  swatches: [string, string, string];
  venue?: VenueInfo;
}

export interface TimelineEvent {
  id: string;
  dayGroup: string;
  title: string;
  shortDate: string;
  timeLabel: string;
  venueLabel?: string;
  startLocal?: string; // YYYYMMDDTHHMMSS in Asia/Kolkata
  endLocal?: string;   // YYYYMMDDTHHMMSS in Asia/Kolkata
  allDayStart?: string; // YYYYMMDD
  allDayEnd?: string;   // YYYYMMDD (exclusive)
  image: string;
}

export const WEDDING_COUPLE = {
  bride: "Khatija",
  brideFather: "Ashpak Attar",
  groom: "Md Gaus",
  groomFather: "Sameer Attar",
  monogram: "MK",
  tagline: "Together with our families, we invite you to our wedding",
  mainDateLabel: "Friday, 25 December 2026",
  mainTimeLabel: "Nikah: 5:00 PM – 6:00 PM",
  mainDateIso: "2026-12-25T17:00:00+05:30",
  sealRingText: "MD GAUS & KHATIJA • 25 DEC 2026 •",
} as const;

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "rasme-mangni",
    dayGroup: "Thursday, 24 December 2026",
    title: "Rasme Mangni",
    shortDate: "THU, 24 DEC",
    timeLabel: "4:00 PM – 6:00 PM",
    startLocal: "20261224T160000",
    endLocal: "20261224T180000",
    image: "/images/muslim-engagement-celebration.jpg",
  },
  {
    id: "day1-dinner",
    dayGroup: "Thursday, 24 December 2026",
    title: "Dinner",
    shortDate: "THU, 24 DEC",
    timeLabel: "7:00 PM – 10:00 PM",
    startLocal: "20261224T190000",
    endLocal: "20261224T220000",
    image: "/images/muslim-wedding-dinner.jpg",
  },
  {
    id: "haldi",
    dayGroup: "Thursday, 24 December 2026",
    title: "Haldi",
    shortDate: "THU, 24 DEC",
    timeLabel: "10:00 PM – 1:00 AM (next day)",
    startLocal: "20261224T220000",
    endLocal: "20261225T010000",
    image: "/images/muslim-haldi-celebration.jpg",
  },
  {
    id: "aqd-nikah",
    dayGroup: "Friday, 25 December 2026",
    title: "Aqd / Nikah",
    shortDate: "FRI, 25 DEC",
    timeLabel: "5:00 PM – 6:00 PM",
    venueLabel: "Jumma Masjid",
    startLocal: "20261225T170000",
    endLocal: "20261225T180000",
    image: "/images/muslim-nikah-ceremony.jpg",
  },
  {
    id: "dinner-reception",
    dayGroup: "Friday, 25 December 2026",
    title: "Dinner Reception",
    shortDate: "FRI, 25 DEC",
    timeLabel: "7:00 PM – 10:00 PM",
    venueLabel: "Motiwala Function Hall",
    startLocal: "20261225T190000",
    endLocal: "20261225T220000",
    image: "/images/muslim-wedding-reception.jpg",
  },
  {
    id: "dawat-e-valima",
    dayGroup: "Saturday, 26 December 2026",
    title: "Dawat-e-Valima (Reception)",
    shortDate: "SAT, 26 DEC",
    timeLabel: "Saturday, 26 December 2026",
    venueLabel: "Royal Palm",
    allDayStart: "20261226",
    allDayEnd: "20261227",
    image: "/images/muslim-walima-celebration.jpg",
  },
];

export const WEDDING_FUNCTIONS: WeddingFunction[] = [
  {
    id: "haldi",
    name: "Haldi",
    hindiName: "हल्दी",
    shortDate: "THU, 24 DEC",
    fullDate: "Thursday, 24 December 2026",
    time: "10:00 PM – 1:00 AM",
    startIso: "2026-12-24T22:00:00+05:30",
    endIso: "2026-12-25T01:00:00+05:30",
    image: "/images/muslim-haldi-celebration.jpg",
    dressCode: "Yellow and white, clothes you don't mind staining",
    swatches: ["#E9B949", "#98A16B", "#F3EEE1"],
  },
  {
    id: "mehendi",
    name: "Mehendi",
    hindiName: "मेहंदी",
    shortDate: "THU, 24 DEC",
    fullDate: "Thursday, 24 December 2026",
    time: "4:00 PM – 6:00 PM",
    startIso: "2026-12-24T16:00:00+05:30",
    endIso: "2026-12-24T18:00:00+05:30",
    image: "/images/muslim-engagement-celebration.jpg",
    dressCode: "Greens and soft pinks",
    swatches: ["#3B7A57", "#E6A5B8", "#F4EFE6"],
  },
  {
    id: "sangeet",
    name: "Sangeet",
    hindiName: "संगीत",
    shortDate: "THU, 24 DEC",
    fullDate: "Thursday, 24 December 2026",
    time: "7:00 PM – 10:00 PM",
    startIso: "2026-12-24T19:00:00+05:30",
    endIso: "2026-12-24T22:00:00+05:30",
    image: "/images/muslim-wedding-dinner.jpg",
    dressCode: "Jewel tones and sparkle",
    swatches: ["#6E1E4A", "#D4AF37", "#1F4E5F"],
  },
  {
    id: "wedding",
    name: "Wedding",
    hindiName: "निकाह",
    shortDate: "FRI, 25 DEC",
    fullDate: "Friday, 25 December 2026",
    time: "5:00 PM – 6:00 PM (Nikah) • 7:00 PM – 10:00 PM (Dinner Reception)",
    startIso: "2026-12-25T17:00:00+05:30",
    endIso: "2026-12-25T18:00:00+05:30",
    image: "/images/muslim-nikah-ceremony.jpg",
    dressCode: "Traditional Indian, in any colour you love",
    swatches: ["#A82433", "#E87A54", "#F2DEC0"],
    venue: {
      name: "Motiwala Multi Purpose Hall",
      address: "New Rangraj Nagar, Solapur, Maharashtra 413005 (Nikah at Jumma Masjid)",
      mapsUrl: "https://maps.app.goo.gl/CvcT6EcBZT31wqsz7",
      embedUrl:
        "https://maps.google.com/maps?q=17.6858983,75.9366754&z=16&output=embed",
    },
  },
  {
    id: "reception",
    name: "Reception",
    hindiName: "दावत-ए-वलीमा",
    shortDate: "SAT, 26 DEC",
    fullDate: "Saturday, 26 December 2026",
    time: "Dawat-e-Valima",
    startIso: "2026-12-26T00:00:00+05:30",
    endIso: "2026-12-27T00:00:00+05:30",
    allDayDate: "20261226",
    image: "/images/muslim-walima-celebration.jpg",
    dressCode: "Evening wear, sherwanis, suits, sarees and gowns",
    swatches: ["#3B5875", "#D4AF37", "#EFECE4"],
    venue: {
      name: "Royal Palm - Events & Banquet Hall",
      address:
        "Hotgi Road, Industrial Estate, Sainath Nagar, Solapur, Maharashtra 413003",
      mapsUrl: "https://maps.app.goo.gl/VRxBKiCsNitQ4LLV7",
      embedUrl:
        "https://maps.google.com/maps?q=17.640802,75.9173014&z=16&output=embed",
    },
  },
];
