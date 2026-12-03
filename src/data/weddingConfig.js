export const WEDDING_CONFIG = {
  couple: {
    bride: "Siddhi",
    groom: "Rahul",
    monogram: "S & R",
  },

  // 01 March 2027, 7:00 PM IST (Asia/Kolkata, UTC+05:30)
  weddingDateISO: "2027-03-01T19:00:00+05:30",

  location: {
    query: "Gajpur, Gorakhpur, Uttar Pradesh, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gajpur%2C%20Gorakhpur%2C%20Uttar%20Pradesh%2C%20India",
  },

  whatsapp: {
    // Configurable recipient number (India +91 + 9769283919).
    // Leave empty ("") if you ever want guests to pick a contact manually.
    phoneNumber: "919769283919",
  },

  audio: {
    src: "/audio/song.mp3",
    targetVolume: 0.42,
    fadeInMs: 1800,
    fadeOutMs: 700,
  },

  assets: {
    palace: "/images/palace.webp",
    envelopeTexture: "/images/envelope-texture.webp",
    waxSeal: "/images/wax-seal.webp",
    roses: "/images/roses.webp",
    haldi: "/images/haldi.webp",
    mehendi: "/images/mehendi.webp",
    sangeet: "/images/sangeet.webp",
    wedding: "/images/wedding.webp",
    couple: "/images/couple.webp",
  },

  // Non-wedding dates are configurable sample dates
  events: [
    {
      id: "haldi",
      themeClass: "theme-haldi",
      image: "/images/haldi.webp",
      isSampleDate: true,
      dateEn: "01 March 2027",
      dateHi: "01 मार्च 2027",
      timeEn: "10:00 AM IST",
      timeHi: "सुबह 10:00 बजे",
    },
    {
      id: "mehendi",
      themeClass: "theme-mehendi",
      image: "/images/mehendi.webp",
      isSampleDate: true,
      dateEn: "27 February 2027",
      dateHi: "27 फ़रवरी 2027",
      timeEn: "5:00 PM IST",
      timeHi: "शाम 5:00 बजे",
    },
    {
      id: "sangeet",
      themeClass: "theme-sangeet",
      image: "/images/sangeet.webp",
      isSampleDate: true,
      dateEn: "27 February 2027",
      dateHi: "27 फ़रवरी 2027",
      timeEn: "7:00 PM IST",
      timeHi: "शाम 7:00 बजे",
    },
    {
      id: "wedding",
      themeClass: "theme-wedding",
      image: "/images/wedding.webp",
      isSampleDate: false,
      dateEn: "01 March 2027",
      dateHi: "01 मार्च 2027",
      timeEn: "7:00 PM IST",
      timeHi: "शाम 7:00 बजे",
    },
  ],

  gallery: [
    {
      id: "mandap",
      src: "/images/wedding.webp",
      tall: true,
    },
    {
      id: "palace",
      src: "/images/palace.webp",
      tall: false,
    },
    {
      id: "haldi",
      src: "/images/haldi.webp",
      tall: false,
    },
    {
      id: "sangeet",
      src: "/images/sangeet.webp",
      tall: true,
    },
    {
      id: "mehendi",
      src: "/images/mehendi.webp",
      tall: false,
    },
    {
      id: "florals",
      src: "/images/roses.webp",
      tall: false,
    },
    {
      id: "decor",
      src: "/images/royal-decor.webp",
      tall: false,
    },
  ],

  navSections: [
    { id: "hero", key: "home" },
    { id: "story", key: "story" },
    { id: "events", key: "events" },
    { id: "countdown", key: "countdown" },
    { id: "gallery", key: "gallery" },
    { id: "venue", key: "venue" },
    { id: "rsvp", key: "rsvp" },
  ],
};

export function buildWhatsAppUrl(message) {
  const cleanedNumber = (WEDDING_CONFIG.whatsapp.phoneNumber || "").replace(
    /\D/g,
    ""
  );
  const encodedText = encodeURIComponent(message);
  return cleanedNumber
    ? `https://wa.me/${cleanedNumber}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;
}