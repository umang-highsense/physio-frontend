/**
 * All business details live here. Anything left empty shows as a dashed
 * "add this" label on the website, so nothing invented is ever published.
 */
export const site = {
  name: "PHYSIO JOY",
  description: "Physiotherapy that explains the pain, treats the cause and builds the strength to stay well.",
  /** Set to false to hide every section or label that is still waiting for real information. */
  showPlaceholders: true,

  phone: "", // digits with country code, e.g. "919876543210". Turns on calls, WhatsApp and booking.
  email: "",
  hours: [] as { days: string; time: string }[], // e.g. { days: "Monday to Saturday", time: "9 am to 1 pm" }
  social: { Instagram: "", Facebook: "", YouTube: "" },

  address: { unit: "316/317, Platinum Point", landmark: "Opp. CNG pump, Sudama Chowk", area: "Mota Varachha", city: "Surat", state: "Gujarat", pin: "394101" },
  geo: { lat: 21.23627, lng: 72.875075 },

  /** Use null until you have a true number. */
  stats: [
    { value: 9, suffix: "", label: "Treatment programmes" },
    { value: null, suffix: "+", label: "Years of experience" },
    { value: null, suffix: "+", label: "Patients treated" },
    { value: null, suffix: "", label: "Therapists on the team" },
  ] as { value: number | null; suffix: string; label: string }[],

  /** Real reviews only, with the patient's permission. */
  testimonials: [] as { quote: string; name: string; detail: string }[],

  /** Put photos in /public/team and write e.g. photo: "/team/name.jpg". */
  team: [] as { name: string; role: string; qualification: string; experience: string; focus: string; photo?: string }[],

  /** The clinic's own milestones, oldest first. */
  timeline: [] as { year: string; title: string; text: string }[],

  /** A true recovery story, with the patient's permission. */
  story: { quote: "", name: "", condition: "" },
};

const a = site.address;
const place = encodeURIComponent(`${site.geo.lat},${site.geo.lng}`);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place}`;
export const listingUrl = "https://www.google.com/maps?cid=875913158031851995";
export const mapEmbedUrl = `https://www.google.com/maps?q=${place}&z=17&output=embed`;
export const addressLines = [a.unit, a.landmark, `${a.area}, ${a.city}, ${a.state} ${a.pin}`];
export const telUrl = site.phone ? `tel:+${site.phone}` : "";
export const whatsappUrl = (text: string) => (site.phone ? `https://wa.me/${site.phone}?text=${encodeURIComponent(text)}` : "");
