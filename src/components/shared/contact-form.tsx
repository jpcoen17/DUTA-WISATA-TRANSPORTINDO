"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { buildWhatsAppLink } from "@/lib/constants";

const TRIP_TYPES = [
  { value: "wisata-keluarga", label: "Wisata Keluarga" },
  { value: "wisata-alam", label: "Wisata Alam" },
  { value: "wisata-kota", label: "Wisata Kota" },
  { value: "rombongan", label: "Perjalanan Rombongan" },
  { value: "sewa-transportasi", label: "Sewa Transportasi" },
  { value: "custom-trip", label: "Custom Trip" },
];

interface FormState {
  name: string;
  whatsapp: string;
  tripType: string;
  participants: string;
  destination: string;
  date: string;
  notes: string;
}

const initialState: FormState = {
  name: "",
  whatsapp: "",
  tripType: "",
  participants: "",
  destination: "",
  date: "",
  notes: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);

  const update = (key: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tripLabel =
      TRIP_TYPES.find((t) => t.value === form.tripType)?.label ?? "-";

    const message = [
      `Halo PT. Duta Wisata Transportindo, saya ingin menanyakan paket perjalanan dengan detail berikut:`,
      ``,
      `Nama: ${form.name || "-"}`,
      `WhatsApp: ${form.whatsapp || "-"}`,
      `Jenis Perjalanan: ${tripLabel}`,
      `Jumlah Peserta: ${form.participants || "-"}`,
      `Tujuan: ${form.destination || "-"}`,
      `Tanggal Rencana: ${form.date || "-"}`,
      form.notes ? `Catatan: ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="rounded-3xl border border-navy-100 bg-white p-7 shadow-sm sm:p-10"
    >
      <h2 className="font-display text-2xl font-bold text-navy-900">
        Form Konsultasi Perjalanan
      </h2>
      <p className="mt-2 text-sm text-navy-500">
        Isi formulir berikut, kami akan menghubungi Anda melalui WhatsApp.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nama Lengkap</Label>
          <Input
            id="name"
            placeholder="Nama Anda"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="whatsapp">Nomor WhatsApp</Label>
          <Input
            id="whatsapp"
            type="tel"
            placeholder="08xx-xxxx-xxxx"
            required
            value={form.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tripType">Jenis Perjalanan</Label>
          <Select value={form.tripType} onValueChange={(v) => update("tripType", v)}>
            <SelectTrigger id="tripType">
              <SelectValue placeholder="Pilih jenis perjalanan" />
            </SelectTrigger>
            <SelectContent>
              {TRIP_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="participants">Jumlah Peserta</Label>
          <Input
            id="participants"
            type="number"
            min={1}
            placeholder="Contoh: 25"
            value={form.participants}
            onChange={(e) => update("participants", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="destination">Tujuan</Label>
          <Input
            id="destination"
            placeholder="Contoh: Bandung, Bali, dll"
            value={form.destination}
            onChange={(e) => update("destination", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Tanggal Rencana</Label>
          <Input
            id="date"
            type="date"
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="notes">Catatan Tambahan (opsional)</Label>
          <Textarea
            id="notes"
            placeholder="Ceritakan detail kebutuhan perjalanan Anda..."
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </div>
      </div>

      <Button type="submit" variant="gold" size="lg" className="mt-7 w-full sm:w-auto">
        <Send className="h-4 w-4" />
        Kirim via WhatsApp
      </Button>
    </motion.form>
  );
}
