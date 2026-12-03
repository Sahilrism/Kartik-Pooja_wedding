export type CeremonyKey = "haldi" | "mehendi" | "sangeet" | "wedding" | "reception";
export type Venue = { name: string; address: string; latitude?: number; longitude?: number; googleMapsUrl?: string; image?: string };
export type Ceremony = { key: CeremonyKey; marathiTitle: string; title: string; dateLabel: string; dateISO?: string; time: string; dressCode: string; venue: Venue; description: string; image?: string; calendarDescription?: string };

const weddingMapsUrl = "https://share.google/6KwBaXTGijCoOFssm";
const weddingVenue = {
  name: "Zapurza Museum of Art & Culture",
  address: "Kudje Village, near Khadakwasla Dam, Pune 411023",
  googleMapsUrl: weddingMapsUrl,
} as const;

/** All editable invitation details are centralised here. */
export const weddingConfig = {
  isSample: false,
  couple: {
    bride: "Pooja",
    groom: "Kartik",
    brideParents: "Daughter of Kaveeta Pratap Jagtap & Pratap Shankar Jagtap",
    groomParents: "Son of Shobha Navnath Bhosale & Navnath Krushna Bhosale",
    brideFamily: "Jagtap",
    groomFamily: "Bhosale",
    hashtag: "#KartikWedsPooja",
    story: "Two hearts, two families, and a beautiful new beginning. We cannot wait to celebrate this joyful chapter with the people we love.",
    storyCaptions: ["A moment worth keeping", "Two paths, one beautiful beginning"],
  },
  invitation: {
    dateLabel: "30 December 2026",
    destination: "Pune, Maharashtra",
    welcomeMr: "आमच्या शुभविवाह सोहळ्यास आपले हार्दिक स्वागत आहे",
    weddingWords: "आपल्या उपस्थितीने आणि शुभाशिर्वादांनी आमचा हा मंगल सोहळा अधिक सुंदर व्हावा, हीच मनापासून इच्छा.",
    closing: "With love and gratitude, we invite you to share in the joy of our new beginning.",
    musicUrl: "",
  },
  ceremonies: [
    { key: "mehendi", marathiTitle: "मेहेंदी", title: "Mehendi", dateLabel: "27 December 2026", dateISO: "2026-12-27", time: "6:00 PM", dressCode: "To be announced", venue: { name: "Bride's home", address: "Bride's home — address will be shared separately" }, description: "An evening of colour, laughter and intricate henna at the bride's home." },
    { key: "haldi", marathiTitle: "हळद आणि संगीत", title: "Carnival", dateLabel: "29 December 2026", dateISO: "2026-12-29", time: "5:00 PM", dressCode: "To be announced", venue: weddingVenue, description: "A vibrant celebration of haldi, music and joy at the wedding venue." },
    { key: "sangeet", marathiTitle: "संगीत", title: "Sangeet", dateLabel: "29 December 2026", dateISO: "2026-12-29", time: "5:00 PM onwards", dressCode: "To be announced", venue: weddingVenue, description: "Part of the Carnival celebration at the wedding venue." },
    { key: "wedding", marathiTitle: "शुभविवाह", title: "The Wedding", dateLabel: "30 December 2026", dateISO: "2026-12-30", time: "Muhurta at 12:40 PM", dressCode: "Traditional attire", venue: weddingVenue, description: "A sacred promise made in the warmth of family and tradition." },
    { key: "reception", marathiTitle: "स्नेहभोजन", title: "Grand Reception", dateLabel: "Date to be announced", time: "Time to be announced", dressCode: "To be announced", venue: { name: "Venue to be announced", address: "Venue details will be shared soon" }, description: "An elegant evening to toast the journey ahead." },
  ] satisfies Ceremony[],
  weddingTimeline: ["Antarpat & Mangalashtak", "Kanyadaan", "Mangalasutra", "Saptapadi", "Akshata & blessings"],
  travel: {
    venue: weddingVenue,
    accommodation: "Accommodation details to be shared soon",
    parking: "Parking information to be shared soon",
    airport: "Nearest airport information to be shared soon",
    railway: "Nearest railway station information to be shared soon",
  },
  rsvp: { whatsappNumber: "", deadline: "RSVP deadline to be announced" },
} as const;

export type WeddingConfig = typeof weddingConfig;
