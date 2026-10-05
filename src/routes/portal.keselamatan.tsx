import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/portal/keselamatan")({
  head: () => ({
    meta: [
      { title: "Dasar Keselamatan — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Dasar keselamatan Portal e-Syariah: perlindungan data, penyulitan dan amalan penggunaan selamat.",
      },
      { property: "og:title", content: "Dasar Keselamatan — Portal e-Syariah" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: KeselamatanPage,
});

const sections = [
  {
    title: "Perlindungan Data",
    body: "Portal ini menggunakan penyulitan (SSL/TLS) bagi melindungi penghantaran data antara pelayar anda dan pelayan kami. Maklumat sensitif seperti kata laluan tidak disimpan dalam bentuk teks biasa.",
  },
  {
    title: "Akaun & Kata Laluan",
    body: "Pengguna bertanggungjawab menjaga kerahsiaan ID dan kata laluan masing-masing. Jangan berkongsi maklumat log masuk dengan mana-mana pihak, dan log keluar selepas selesai menggunakan komputer awam atau komputer kongsi.",
  },
  {
    title: "Amalan Penggunaan Selamat",
    body: "Pastikan pelayar anda dikemas kini, jangan klik pautan mencurigakan yang menyamar sebagai portal ini, dan sahkan alamat laman sebelum memasukkan sebarang maklumat peribadi atau perbankan.",
  },
  {
    title: "Pemantauan & Penguatkuasaan",
    body: "Sebarang cubaan capaian tanpa kebenaran, pencerobohan atau aktiviti berniat jahat terhadap portal ini boleh disiasat dan diambil tindakan di bawah undang-undang yang berkuat kuasa.",
  },
];

function KeselamatanPage() {
  return (
    <>
      <header className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            Dasar Keselamatan
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Komitmen kami dalam melindungi pengguna Portal e-Syariah.
          </p>
        </div>
      </header>

      <div className="mt-8 space-y-4">
        {sections.map((s) => (
          <article key={s.title} className="rounded-3xl glass p-6">
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-primary">
              {s.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </article>
        ))}
      </div>
    </>
  );
}
