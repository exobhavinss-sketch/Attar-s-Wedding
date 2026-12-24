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
  image: string;
  dressCode: string;
  swatches: [string, string, string];
  venue?: VenueInfo;
}

export const WEDDING_COUPLE = {
  bride: "Khatija",
  brideFather: "Ashpak Attar",
  groom: "Md Gaus",
  groomFather: "Sameer Attar",
  monogram: "MK",
  tagline: "Together with our families, we invite you to our wedding",
  mainDateLabel: "Monday, 25 January 2027",
  mainTimeLabel: "7:00 pm",
  mainDateIso: "2027-01-25T19:00:00+05:30",
  sealRingText: "MD GAUS & KHATIJA • 25 JAN 2027 •",
} as const;

export const WEDDING_FUNCTIONS: WeddingFunction[] = [
  {
    id: "haldi",
    name: "Haldi",
    hindiName: "हल्दी",
    shortDate: "SAT, 23 JAN",
    fullDate: "Saturday, 23 January 2027",
    time: "10:30 am",
    startIso: "2027-01-23T10:30:00+05:30",
    endIso: "2027-01-23T13:30:00+05:30",
    image: "/images/fn-haldi.jpg",
    dressCode: "Yellow and white, clothes you don't mind staining",
    swatches: ["#E9B949", "#98A16B", "#F3EEE1"],
  },
  {
    id: "mehendi",
    name: "Mehendi",
    hindiName: "मेहंदी",
    shortDate: "SAT, 23 JAN",
    fullDate: "Saturday, 23 January 2027",
    time: "5:00 pm",
    startIso: "2027-01-23T17:00:00+05:30",
    endIso: "2027-01-23T21:00:00+05:30",
    image: "/images/fn-mehendi.jpg",
    dressCode: "Greens and soft pinks",
    swatches: ["#3B7A57", "#E6A5B8", "#F4EFE6"],
  },
  {
    id: "sangeet",
    name: "Sangeet",
    hindiName: "संगीत",
    shortDate: "SUN, 24 JAN",
    fullDate: "Sunday, 24 January 2027",
    time: "7:30 pm",
    startIso: "2027-01-24T19:30:00+05:30",
    endIso: "2027-01-24T23:30:00+05:30",
    image: "/images/fn-sangeet.jpg",
    dressCode: "Jewel tones and sparkle",
    swatches: ["#6E1E4A", "#D4AF37", "#1F4E5F"],
  },
  {
    id: "wedding",
    name: "Wedding",
    hindiName: "विवाह",
    shortDate: "MON, 25 JAN",
    fullDate: "Monday, 25 January 2027",
    time: "7:00 pm",
    startIso: "2027-01-25T19:00:00+05:30",
    endIso: "2027-01-25T23:30:00+05:30",
    image: "/images/fn-wedding.jpg",
    dressCode: "Traditional Indian, in any colour you love",
    swatches: ["#A82433", "#E87A54", "#F2DEC0"],
    venue: {
      name: "Motiwala Multi Purpose Hall",
      address: "New Rangraj Nagar, Solapur, Maharashtra 413005",
      mapsUrl: "https://maps.app.goo.gl/CvcT6EcBZT31wqsz7",
      embedUrl:
        "https://maps.google.com/maps?q=17.6858983,75.9366754&z=16&output=embed",
    },
  },
  {
    id: "reception",
    name: "Reception",
    hindiName: "रिसेप्शन",
    shortDate: "TUE, 26 JAN",
    fullDate: "Tuesday, 26 January 2027",
    time: "7:30 pm",
    startIso: "2027-01-26T19:30:00+05:30",
    endIso: "2027-01-26T23:30:00+05:30",
    image: "/images/fn-reception.jpg",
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

