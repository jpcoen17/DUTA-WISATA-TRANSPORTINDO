import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "svc-transportasi",
    category: "transportasi",
    icon: "Bus",
    title: "Sewa Transportasi",
    shortDescription:
      "Bus pariwisata, kendaraan wisata, dan layanan antar jemput rombongan dengan armada terawat.",
    description:
      "Kami menyediakan armada bus pariwisata, kendaraan wisata (Hiace, Elf, Avanza), hingga layanan antar jemput rombongan untuk berbagai kebutuhan perjalanan. Semua kendaraan dirawat berkala dan dikemudikan oleh driver berpengalaman yang memahami rute perjalanan jauh maupun dalam kota.",
    features: [
      { label: "Bus pariwisata 27-59 seat" },
      { label: "Kendaraan wisata (Hiace, Elf, Avanza)" },
      { label: "Antar jemput rombongan & airport transfer" },
      { label: "Driver berpengalaman & berizin resmi" },
    ],
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1200&q=80",
  },
  {
    id: "svc-wisata",
    category: "wisata",
    icon: "MapPinned",
    title: "Paket Wisata",
    shortDescription:
      "Wisata keluarga, wisata alam, wisata kota, hingga ziarah religi dengan itinerary yang sudah disiapkan matang.",
    description:
      "Paket wisata kami dirancang untuk berbagai gaya liburan — mulai dari wisata keluarga yang santai, wisata alam yang menyegarkan, wisata kota yang padat eksplorasi, hingga ziarah religi Wali Songo yang penuh makna. Setiap paket sudah termasuk itinerary, transportasi, dan rekomendasi kuliner lokal.",
    features: [
      { label: "Wisata keluarga & anak-anak" },
      { label: "Wisata alam (gunung, pantai, air terjun)" },
      { label: "Wisata kota & heritage" },
      { label: "Ziarah religi Wali Songo" },
      { label: "Itinerary fleksibel sesuai kebutuhan" },
    ],
    image:
      "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?w=1200&q=80",
  },
  {
    id: "svc-rombongan",
    category: "rombongan",
    icon: "Users",
    title: "Perjalanan Rombongan",
    shortDescription:
      "Solusi perjalanan untuk komunitas, instansi, sekolah, dan keluarga besar dalam satu paket terkoordinasi.",
    description:
      "Khusus untuk perjalanan dalam jumlah besar, tim kami membantu koordinasi penuh — dari transportasi, penginapan, konsumsi, hingga pemandu lokal. Cocok untuk acara komunitas, gathering instansi, study tour sekolah, maupun reuni keluarga besar.",
    features: [
      { label: "Gathering & study tour instansi/sekolah" },
      { label: "Trip komunitas & organisasi" },
      { label: "Reuni & acara keluarga besar" },
      { label: "Koordinator perjalanan khusus" },
    ],
    image:
      "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?w=1200&q=80",
  },
  {
    id: "svc-custom",
    category: "custom",
    icon: "Sparkles",
    title: "Custom Trip",
    shortDescription:
      "Rancang sendiri perjalanan impian Anda — destinasi, durasi, dan budget disesuaikan kebutuhan.",
    description:
      "Punya rencana perjalanan dengan kebutuhan khusus? Tim kami akan membantu menyusun itinerary custom sesuai destinasi, durasi, jumlah peserta, dan budget yang Anda inginkan — baik untuk liburan pribadi, honeymoon, maupun perjalanan bisnis.",
    features: [
      { label: "Itinerary 100% disesuaikan" },
      { label: "Konsultasi gratis dengan travel consultant" },
      { label: "Fleksibel untuk budget berapapun" },
      { label: "Cocok untuk honeymoon & trip spesial" },
    ],
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80",
  },
];

export const getServiceByCategory = (category: string) =>
  services.find((s) => s.category === category);
