import { FAQItem, StatItem } from "@/types";

export const faqs: FAQItem[] = [
  {
    id: "faq-001",
    question: "Bagaimana cara booking paket wisata di Duta Wisata?",
    answer:
      "Anda bisa menghubungi tim kami melalui WhatsApp atau mengisi formulir kontak di website ini. Tim kami akan membantu memilih paket yang sesuai kebutuhan dan menjelaskan detail harga serta ketersediaan tanggal.",
  },
  {
    id: "faq-002",
    question: "Apakah bisa request itinerary custom di luar paket yang ada?",
    answer:
      "Tentu. Kami menyediakan layanan Custom Trip di mana Anda bisa menentukan sendiri destinasi, durasi, jumlah peserta, dan budget. Tim konsultan kami akan membantu menyusun itinerary terbaik.",
  },
  {
    id: "faq-003",
    question: "Berapa minimal peserta untuk paket rombongan?",
    answer:
      "Minimal peserta berbeda-beda tergantung paket, umumnya mulai dari 15-30 orang. Untuk kebutuhan di bawah jumlah tersebut, silakan hubungi kami untuk konsultasi penyesuaian harga.",
  },
  {
    id: "faq-004",
    question: "Apakah harga sudah termasuk semua fasilitas?",
    answer:
      "Estimasi harga yang tercantum sudah mencakup fasilitas utama seperti transportasi, penginapan, dan makan sesuai keterangan masing-masing paket. Detail lengkap akan dijelaskan saat konsultasi.",
  },
  {
    id: "faq-005",
    question: "Apakah Duta Wisata melayani sewa kendaraan tanpa paket wisata?",
    answer:
      "Ya, kami menyediakan layanan sewa transportasi terpisah seperti bus pariwisata, kendaraan wisata, dan antar jemput rombongan tanpa harus mengambil paket wisata lengkap.",
  },
  {
    id: "faq-006",
    question: "Bagaimana sistem pembayarannya?",
    answer:
      "Sistem pembayaran fleksibel dengan DP (down payment) di awal dan pelunasan sebelum keberangkatan. Detail metode pembayaran akan diinformasikan oleh tim kami melalui WhatsApp.",
  },
];

export const stats: StatItem[] = [
  { label: "Tahun Pengalaman", value: "10", suffix: "+" },
  { label: "Pelanggan Terlayani", value: "15.000", suffix: "+" },
  { label: "Destinasi Wisata", value: "50", suffix: "+" },
  { label: "Armada Tersedia", value: "30", suffix: "+" },
];
