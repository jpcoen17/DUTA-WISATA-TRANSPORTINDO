import { TravelPackage } from "@/types";

export const packages: TravelPackage[] = [
  {
    id: "pkg-001",
    slug: "wisata-keluarga-bandung-3d2n",
    name: "Wisata Keluarga Bandung 3D2N",
    category: "keluarga",
    duration: "3 Hari 2 Malam",
    location: "Bandung, Jawa Barat",
    coverImage:
      "https://images.unsplash.com/photo-1604542031658-5799ca5d7936?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1604542031658-5799ca5d7936?w=1200&q=80",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80",
      "https://images.unsplash.com/photo-1559628233-100c798642d4?w=1200&q=80",
    ],
    facilities: [
      "Transportasi bus AC",
      "Hotel bintang 3 (2 malam)",
      "Makan 6x",
      "Tiket masuk wisata",
      "Tour leader & dokumentasi",
    ],
    priceEstimate: "Rp 1.250.000",
    priceNote: "per orang, minimal 20 peserta",
    shortDescription:
      "Liburan keluarga seru ke Bandung dengan kunjungan ke kawasan wisata alam dan taman bermain anak.",
    description:
      "Paket ini dirancang khusus untuk keluarga yang ingin menikmati udara sejuk Bandung sambil mengajak anak-anak bermain di tempat wisata edukatif dan alam terbuka. Itinerary disusun agar tidak terlalu padat namun tetap maksimal mengunjungi spot favorit keluarga.",
    itinerary: [
      {
        day: 1,
        title: "Penjemputan & Kawah Putih",
        activities: [
          "Penjemputan peserta dari titik kumpul",
          "Perjalanan menuju Bandung",
          "Mengunjungi Kawah Putih Ciwidey",
          "Check-in hotel & makan malam",
        ],
      },
      {
        day: 2,
        title: "Farmhouse & Floating Market",
        activities: [
          "Sarapan di hotel",
          "Wisata foto di Farmhouse Lembang",
          "Floating Market Lembang",
          "Belanja oleh-oleh di Cihampelas",
          "Makan malam & kembali ke hotel",
        ],
      },
      {
        day: 3,
        title: "Trans Studio & Pulang",
        activities: [
          "Sarapan di hotel & check-out",
          "Bermain di Trans Studio Bandung",
          "Makan siang",
          "Perjalanan pulang",
        ],
      },
    ],
    isPopular: true,
    minPax: 20,
  },
  {
    id: "pkg-002",
    slug: "wisata-alam-bromo-2d1n",
    name: "Wisata Alam Bromo Sunrise 2D1N",
    category: "alam",
    duration: "2 Hari 1 Malam",
    location: "Bromo, Jawa Timur",
    coverImage:
      "https://images.unsplash.com/photo-1505993597083-3bd19fb75e57?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505993597083-3bd19fb75e57?w=1200&q=80",
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=1200&q=80",
      "https://images.unsplash.com/photo-1559628233-100c798642d4?w=1200&q=80",
    ],
    facilities: [
      "Transportasi jeep & bus",
      "Penginapan dekat kawasan Bromo",
      "Makan 3x",
      "Tiket masuk kawasan TNBTS",
      "Pemandu lokal",
    ],
    priceEstimate: "Rp 950.000",
    priceNote: "per orang, minimal 15 peserta",
    shortDescription:
      "Saksikan momen matahari terbit terbaik di Penanjakan Bromo, dilanjutkan eksplorasi lautan pasir.",
    description:
      "Paket ini cocok untuk pencinta alam yang ingin merasakan dinginnya udara pegunungan dan keindahan sunrise dari Penanjakan. Perjalanan menggunakan jeep 4x4 menuju kawasan Bromo, dilanjutkan eksplorasi lautan pasir dan kawah.",
    itinerary: [
      {
        day: 1,
        title: "Penjemputan & Persiapan",
        activities: [
          "Penjemputan peserta",
          "Perjalanan menuju basecamp Bromo",
          "Makan malam & istirahat",
        ],
      },
      {
        day: 2,
        title: "Sunrise & Lautan Pasir",
        activities: [
          "Dini hari menuju Penanjakan dengan jeep",
          "Menikmati sunrise Bromo",
          "Eksplorasi kawah & lautan pasir",
          "Sarapan & perjalanan pulang",
        ],
      },
    ],
    isPopular: true,
    minPax: 15,
  },
  {
    id: "pkg-007",
    slug: "ziarah-religi-wali-songo-3d2n",
    name: "Ziarah Religi Wali Songo 3D2N",
    category: "religi",
    duration: "3 Hari 2 Malam",
    location: "Jawa Tengah & Jawa Timur",
    coverImage:
      "https://images.unsplash.com/photo-1665484420555-7af787248fdc?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1665484420555-7af787248fdc?w=1200&q=80",
      "https://images.unsplash.com/photo-1626025567322-568e373bf492?w=1200&q=80",
      "https://images.unsplash.com/photo-1683884669701-0636fb4d1523?w=1200&q=80",
    ],
    facilities: [
      "Transportasi bus AC",
      "Hotel/penginapan syariah (2 malam)",
      "Makan 6x",
      "Pemandu ziarah & tour leader",
      "Perlengkapan ziarah (tahlil & doa bersama)",
    ],
    priceEstimate: "Rp 1.350.000",
    priceNote: "per orang, minimal 20 peserta",
    shortDescription:
      "Napak tilas jejak dakwah Wali Songo, mengunjungi Menara Kudus hingga makam para wali di Jawa Tengah dan Jawa Timur.",
    description:
      "Paket ziarah religi ini mengajak rombongan untuk bertafakur dan mendoakan para Wali Songo yang menyebarkan Islam di tanah Jawa. Perjalanan dimulai dari ikon bersejarah Menara Kudus, dilanjutkan ke makam Sunan Kudus, Sunan Muria, hingga Sunan Ampel. Setiap lokasi dipandu oleh pemandu ziarah yang memahami sejarah dan tata krama berziarah.",
    itinerary: [
      {
        day: 1,
        title: "Menara Kudus & Sunan Kudus",
        activities: [
          "Penjemputan peserta dari titik kumpul",
          "Perjalanan menuju Kudus, Jawa Tengah",
          "Ziarah Menara Kudus & Makam Sunan Kudus",
          "Check-in penginapan & istirahat",
        ],
      },
      {
        day: 2,
        title: "Sunan Muria & Sunan Kalijaga",
        activities: [
          "Sarapan & perjalanan menuju kompleks Sunan Muria",
          "Ziarah & doa bersama di Makam Sunan Muria",
          "Perjalanan menuju Demak",
          "Ziarah Masjid Agung Demak & Makam Sunan Kalijaga",
          "Makan malam & kembali ke penginapan",
        ],
      },
      {
        day: 3,
        title: "Sunan Ampel & Pulang",
        activities: [
          "Sarapan & check-out",
          "Perjalanan menuju Surabaya",
          "Ziarah Makam Sunan Ampel",
          "Belanja oleh-oleh khas religi",
          "Perjalanan pulang",
        ],
      },
    ],
    isPopular: true,
    minPax: 20,
  },
  {
    id: "pkg-003",
    slug: "wisata-kota-yogyakarta-3d2n",
    name: "Wisata Kota Yogyakarta 3D2N",
    category: "kota",
    duration: "3 Hari 2 Malam",
    location: "Yogyakarta",
    coverImage:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1200&q=80",
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=1200&q=80",
    ],
    facilities: [
      "Transportasi bus AC",
      "Hotel bintang 3 (2 malam)",
      "Makan 6x",
      "Tiket masuk candi & museum",
      "Tour leader profesional",
    ],
    priceEstimate: "Rp 1.100.000",
    priceNote: "per orang, minimal 20 peserta",
    shortDescription:
      "Jelajahi warisan budaya Yogyakarta mulai dari Candi Borobudur, Malioboro, hingga Keraton.",
    description:
      "Yogyakarta menyimpan kekayaan budaya dan sejarah yang luar biasa. Paket ini membawa Anda mengunjungi Candi Borobudur saat pagi, menyusuri Malioboro, dan mengenal sejarah Keraton Yogyakarta secara mendalam bersama pemandu lokal.",
    itinerary: [
      {
        day: 1,
        title: "Kedatangan & Malioboro",
        activities: [
          "Penjemputan di titik kumpul/stasiun",
          "Check-in hotel",
          "Wisata kuliner & belanja di Malioboro",
        ],
      },
      {
        day: 2,
        title: "Borobudur & Keraton",
        activities: [
          "Sarapan di hotel",
          "Mengunjungi Candi Borobudur",
          "Wisata Keraton Yogyakarta",
          "Taman Sari & alun-alun",
        ],
      },
      {
        day: 3,
        title: "Prambanan & Pulang",
        activities: [
          "Sarapan & check-out",
          "Mengunjungi Candi Prambanan",
          "Belanja oleh-oleh khas Jogja",
          "Perjalanan pulang",
        ],
      },
    ],
    minPax: 20,
  },
  {
    id: "pkg-004",
    slug: "study-tour-sekolah-bali-4d3n",
    name: "Study Tour Sekolah Bali 4D3N",
    category: "rombongan",
    duration: "4 Hari 3 Malam",
    location: "Bali",
    coverImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80",
      "https://images.unsplash.com/photo-1518544866330-95a4cfe9c0e8?w=1200&q=80",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80",
    ],
    facilities: [
      "Transportasi PP & lokal di Bali",
      "Hotel/penginapan 3 malam",
      "Makan 9x",
      "Tiket masuk destinasi edukasi",
      "Tour leader & dokumentasi kegiatan",
    ],
    priceEstimate: "Rp 2.450.000",
    priceNote: "per peserta, minimal 30 peserta",
    shortDescription:
      "Program study tour edukatif untuk pelajar dengan kunjungan ke destinasi budaya dan edukasi di Bali.",
    description:
      "Dirancang khusus untuk kebutuhan sekolah, paket ini memadukan unsur edukasi dan rekreasi. Peserta akan mengunjungi destinasi budaya, pusat edukasi, serta tempat wisata alam yang aman dan nyaman untuk rombongan besar pelajar.",
    itinerary: [
      {
        day: 1,
        title: "Kedatangan & Orientasi",
        activities: [
          "Penjemputan di bandara/pelabuhan",
          "Check-in penginapan",
          "Briefing & orientasi kegiatan",
        ],
      },
      {
        day: 2,
        title: "Edukasi Budaya",
        activities: [
          "Kunjungan ke desa wisata edukatif",
          "Workshop kerajinan lokal",
          "Wisata Tanah Lot",
        ],
      },
      {
        day: 3,
        title: "Edukasi Alam",
        activities: [
          "Kunjungan ke kawasan konservasi",
          "Wisata Tegalalang & Ubud",
          "Sesi refleksi kelompok",
        ],
      },
      {
        day: 4,
        title: "Belanja & Pulang",
        activities: [
          "Belanja oleh-oleh",
          "Check-out & menuju bandara/pelabuhan",
        ],
      },
    ],
    isPopular: true,
    minPax: 30,
  },
  {
    id: "pkg-005",
    slug: "gathering-instansi-lombok-3d2n",
    name: "Gathering Instansi Lombok 3D2N",
    category: "rombongan",
    duration: "3 Hari 2 Malam",
    location: "Lombok, NTB",
    coverImage:
      "https://images.unsplash.com/photo-1559628233-100c798642d4?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1559628233-100c798642d4?w=1200&q=80",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80",
      "https://images.unsplash.com/photo-1604542031658-5799ca5d7936?w=1200&q=80",
    ],
    facilities: [
      "Transportasi PP & lokal",
      "Hotel/resort 2 malam",
      "Makan 6x",
      "Aktivitas outbound/team building",
      "Tiket masuk destinasi wisata",
    ],
    priceEstimate: "Rp 1.850.000",
    priceNote: "per peserta, minimal 25 peserta",
    shortDescription:
      "Paket gathering yang memadukan keindahan pantai Lombok dengan aktivitas team building seru.",
    description:
      "Cocok untuk kebutuhan corporate gathering atau acara instansi, paket ini menggabungkan suasana resort tepi pantai dengan sesi team building yang dirancang untuk mempererat kekompakan tim.",
    itinerary: [
      {
        day: 1,
        title: "Kedatangan & Check-in",
        activities: [
          "Penjemputan di bandara",
          "Check-in resort",
          "Welcome dinner di tepi pantai",
        ],
      },
      {
        day: 2,
        title: "Team Building & Eksplorasi",
        activities: [
          "Sesi outbound/team building pagi",
          "Wisata Pantai Pink",
          "Waktu bebas di resort",
        ],
      },
      {
        day: 3,
        title: "Belanja & Pulang",
        activities: [
          "Sarapan & check-out",
          "Belanja oleh-oleh khas Lombok",
          "Menuju bandara",
        ],
      },
    ],
    minPax: 25,
  },
  {
    id: "pkg-006",
    slug: "custom-trip-honeymoon-raja-ampat",
    name: "Custom Trip Honeymoon Raja Ampat",
    category: "custom",
    duration: "Fleksibel (4-7 hari)",
    location: "Raja Ampat, Papua Barat",
    coverImage:
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80",
      "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?w=1200&q=80",
    ],
    facilities: [
      "Transportasi & speedboat",
      "Resort/homestay pilihan",
      "Makan sesuai paket",
      "Snorkeling/diving trip",
      "Itinerary 100% disesuaikan",
    ],
    priceEstimate: "Mulai Rp 4.500.000",
    priceNote: "per pasangan, menyesuaikan kebutuhan",
    shortDescription:
      "Rancang perjalanan bulan madu impian di surga bahari Raja Ampat sesuai keinginan Anda.",
    description:
      "Untuk momen spesial seperti honeymoon, kami membantu menyusun itinerary custom mulai dari pemilihan resort, jadwal snorkeling/diving, hingga momen romantis privat — semua disesuaikan dengan budget dan preferensi Anda.",
    itinerary: [
      {
        day: 1,
        title: "Kedatangan & Relaksasi",
        activities: [
          "Penjemputan & transfer ke resort",
          "Check-in & waktu santai",
          "Dinner romantis tepi pantai",
        ],
      },
      {
        day: 2,
        title: "Eksplorasi Bahari",
        activities: [
          "Island hopping ke spot terbaik",
          "Snorkeling di Piaynemo/Wayag",
          "Sunset cruise",
        ],
      },
      {
        day: 3,
        title: "Sesuai Permintaan",
        activities: [
          "Aktivitas disesuaikan preferensi",
          "Opsi diving atau relaksasi resort",
        ],
      },
    ],
  },
];

export const popularPackages = packages.filter((p) => p.isPopular);

export const getPackageBySlug = (slug: string) =>
  packages.find((p) => p.slug === slug);

export const packageCategories: { value: string; label: string }[] = [
  { value: "semua", label: "Semua Paket" },
  { value: "keluarga", label: "Wisata Keluarga" },
  { value: "alam", label: "Wisata Alam" },
  { value: "kota", label: "Wisata Kota" },
  { value: "religi", label: "Ziarah Religi" },
  { value: "rombongan", label: "Rombongan" },
  { value: "custom", label: "Custom Trip" },
];
