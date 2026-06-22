export const SITE_CONFIG = {
  name: "Duta Wisata",
  legalName: "PT. Duta Wisata Transportindo",
  shortCode: "DWT",
  tagline: "DWT - Solusi Perjalanan Anda",
  description:
    "Perusahaan jasa transportasi dan wisata yang mengedepankan keamanan, kenyamanan, dan profesionalisme. Mari membangun sinergi, komunikasi, dan pelayanan terbaik demi kemajuan perusahaan bersama.",
  motto: "Kompak • Profesional • Aman • Terpercaya",
  url: "https://dutawisata.com",
  whatsappNumber: "6285604586494", // 0856 0458 6494
  whatsappDisplay: "0856 0458 6494",
  whatsappAltNumber: "6282141551790", // 0821 4155 1790
  whatsappAltDisplay: "0821 4155 1790",
  email: "info@dutawisata.com",
  address: "Dusun Petak RT:011 RW:006, Desa Beged, Kec. Gayam, Bojonegoro, 62156",
  instagram: "https://instagram.com/dutawisatatransportindo",
  facebook: "https://facebook.com/dutawisatatransportindo",
  operatingHours: "Setiap hari, 07.00 - 22.00 WIB",
};

export function buildWhatsAppLink(message: string, useAltNumber = false): string {
  const encoded = encodeURIComponent(message);
  const number = useAltNumber
    ? SITE_CONFIG.whatsappAltNumber
    : SITE_CONFIG.whatsappNumber;
  return `https://wa.me/${number}?text=${encoded}`;
}

export const WHATSAPP_DEFAULT_MESSAGE = `Halo ${SITE_CONFIG.legalName}, saya ingin bertanya mengenai layanan transportasi dan wisata.`;
