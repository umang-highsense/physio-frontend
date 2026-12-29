/** Clinic details. Edit here and every page updates. */
export const site = {
  name: "Joy Advance Physio & Weightloss Centre",
  shortName: "Joy Advance Physio",

  /**
   * Digits only, with country code, e.g. "919876543210".
   * While empty, the call and WhatsApp buttons stay hidden and the
   * booking form is switched off, so nobody reaches a wrong number.
   */
  phone: "",

  /** e.g. [{ days: "Monday to Saturday", time: "9 am to 1 pm, 5 pm to 9 pm" }]. Hidden while empty. */
  hours: [] as { days: string; time: string }[],

  address: {
    unit: "316/317, Platinum Point",
    landmark: "Opp. CNG pump, Sudama Chowk",
    area: "Mota Varachha",
    city: "Surat",
    state: "Gujarat",
    pin: "394101",
  },
  geo: { lat: 21.23627, lng: 72.875075 },
};

const a = site.address;
export const fullAddress = `${a.unit}, ${a.landmark}, ${a.area}, ${a.city}, ${a.state} ${a.pin}`;

const place = encodeURIComponent(`${site.geo.lat},${site.geo.lng}`);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place}`;
export const listingUrl = "https://www.google.com/maps?cid=875913158031851995";
export const mapEmbedUrl = `https://www.google.com/maps?q=${place}&z=17&output=embed`;

export const telUrl = site.phone ? `tel:+${site.phone}` : "";
export const whatsappUrl = (text: string) =>
  site.phone ? `https://wa.me/${site.phone}?text=${encodeURIComponent(text)}` : "";
