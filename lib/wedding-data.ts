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
  mainDateLabel: "Monday, 25 January 2027",
  mainTimeLabel: "Nikah: 5:00 PM – 6:00 PM",
  mainDateIso: "2027-01-25T17:00:00+05:30",
  sealRingText: "MD GAUS & KHATIJA • 25 JAN 2027 •",
} as const;

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "rasme-mangni",
    dayGroup: "Sunday, 24 January 2027",
    title: "Rasme Mangni",
    shortDate: "SUN, 24 JAN",
    timeLabel: "4:00 PM – 6:00 PM",
    startLocal: "20270124T160000",
    endLocal: "20270124T180000",
    image: "/images/muslim-engagement-celebration.jpg",
  },
  {
    id: "day1-dinner",
    dayGroup: "Sunday, 24 January 2027",
    title: "Dinner",
    shortDate: "SUN, 24 JAN",
    timeLabel: "7:00 PM – 10:00 PM",
    startLocal: "20270124T190000",
    endLocal: "20270124T220000",
    image: "/images/muslim-wedding-dinner.jpg",
  },
  {
    id: "haldi",
    dayGroup: "Sunday, 24 January 2027",
    title: "Haldi",
    shortDate: "SUN, 24 JAN",
    timeLabel: "10:00 PM – 1:00 AM (next day)",
    startLocal: "20270124T220000",
    endLocal: "20270125T010000",
    image: "/images/muslim-haldi-celebration.jpg",
  },
  {
    id: "aqd-nikah",
    dayGroup: "Monday, 25 January 2027",
    title: "Aqd / Nikah",
    shortDate: "MON, 25 JAN",
    timeLabel: "5:00 PM – 6:00 PM",
    venueLabel: "Jumma Masjid",
    startLocal: "20270125T170000",
    endLocal: "20270125T180000",
    image: "/images/muslim-nikah-ceremony.jpg",
  },
  {
    id: "dinner-reception",
    dayGroup: "Monday, 25 January 2027",
    title: "Dinner Reception",
    shortDate: "MON, 25 JAN",
    timeLabel: "7:00 PM – 10:00 PM",
    venueLabel: "Motiwala Function Hall",
    startLocal: "20270125T190000",
    endLocal: "20270125T220000",
    image: "/images/muslim-wedding-reception.jpg",
  },
  {
    id: "dawat-e-valima",
    dayGroup: "Tuesday, 26 January 2027",
    title: "Dawat-e-Valima (Reception)",
    shortDate: "TUE, 26 JAN",
    timeLabel: "Tuesday, 26 January 2027",
    venueLabel: "Royal Palm",
    allDayStart: "20270126",
    allDayEnd: "20270127",
    image: "/images/muslim-walima-celebration.jpg",
  },
];

export const WEDDING_FUNCTIONS: WeddingFunction[] = [
  {
    id: "haldi",
    name: "Haldi",
    hindiName: "हल्दी",
    shortDate: "SUN, 24 JAN",
    fullDate: "Sunday, 24 January 2027",
    time: "10:00 PM – 1:00 AM",
    startIso: "2027-01-24T22:00:00+05:30",
    endIso: "2027-01-25T01:00:00+05:30",
    image: "/images/muslim-haldi-celebration.jpg",
    dressCode: "Yellow and white, clothes you don't mind staining",
    swatches: ["#E9B949", "#98A16B", "#F3EEE1"],
  },
  {
    id: "mehendi",
    name: "Mehendi",
    hindiName: "मेहंदी",
    shortDate: "SUN, 24 JAN",
    fullDate: "Sunday, 24 January 2027",
    time: "4:00 PM – 6:00 PM",
    startIso: "2027-01-24T16:00:00+05:30",
    endIso: "2027-01-24T18:00:00+05:30",
    image: "/images/muslim-engagement-celebration.jpg",
    dressCode: "Greens and soft pinks",
    swatches: ["#3B7A57", "#E6A5B8", "#F4EFE6"],
  },
  {
    id: "sangeet",
    name: "Sangeet",
    hindiName: "संगीत",
    shortDate: "SUN, 24 JAN",
    fullDate: "Sunday, 24 January 2027",
    time: "7:00 PM – 10:00 PM",
    startIso: "2027-01-24T19:00:00+05:30",
    endIso: "2027-01-24T22:00:00+05:30",
    image: "/images/muslim-wedding-dinner.jpg",
    dressCode: "Jewel tones and sparkle",
    swatches: ["#6E1E4A", "#D4AF37", "#1F4E5F"],
  },
  {
    id: "wedding",
    name: "Wedding",
    hindiName: "निकाह",
    shortDate: "MON, 25 JAN",
    fullDate: "Monday, 25 January 2027",
    time: "5:00 PM – 6:00 PM (Nikah) • 7:00 PM – 10:00 PM (Dinner Reception)",
    startIso: "2027-01-25T17:00:00+05:30",
    endIso: "2027-01-25T18:00:00+05:30",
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
    shortDate: "TUE, 26 JAN",
    fullDate: "Tuesday, 26 January 2027",
    time: "Dawat-e-Valima",
    startIso: "2027-01-26T00:00:00+05:30",
    endIso: "2027-01-27T00:00:00+05:30",
    allDayDate: "20270126",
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
