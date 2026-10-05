import { createFileRoute, Link } from "@tanstack/react-router";
import { Map } from "lucide-react";

export const Route = createFileRoute("/portal/peta-laman")({
  head: () => ({
    meta: [{ title: "Peta Laman — Portal e-Syariah" }],
  }),
  component: PetaLaman,
});

const groups = [
  {
    title: "Utama",
    links: [
      { to: "/portal", label: "Halaman Utama" },
      { to: "/portal/direktori-mahkamah", label: "Direktori Mahkamah" },
      { to: "/portal/pengurusan-maklumat", label: "Pengurusan Maklumat" },
      { to: "/portal/hubungi-kami", label: "Hubungi Kami" },
    ],
  },
  {
    title: "Perkhidmatan Tanpa Log Masuk",
    links: [
      { to: "/portal/daftar", label: "Pendaftaran Pengguna" },
      { to: "/portal/pemfailan-dalam-talian", label: "Pemfailan Dalam Talian" },
      { to: "/portal/alasan-penghakiman", label: "Alasan Penghakiman" },
      { to: "/portal/pengesahan-dokumen", label: "Pengesahan Dokumen" },
      { to: "/portal/pembelian-dokumen", label: "Pembelian Dokumen" },
      { to: "/portal/nasihat-guaman", label: "Nasihat Guaman" },
    ],
  },
  {
    title: "Bantuan & Dasar",
    links: [
      { to: "/portal/meja-bantuan", label: "Meja Bantuan / Aduan" },
      { to: "/portal/faq", label: "Soalan Lazim" },
      { to: "/portal/privasi", label: "Dasar Privasi" },
      { to: "/portal/penafian", label: "Penafian" },
      { to: "/portal/log-masuk", label: "Log Masuk" },
    ],
  },
] as const;

function PetaLaman() {
  return (
    <section className="rounded-3xl glass p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl gradient-aqua text-primary-foreground">
          <Map className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
            Peta Laman
          </p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight">
            Navigasi Portal e-Syariah
          </h1>
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {groups.map((g) => (
          <div
            key={g.title}
            className="rounded-2xl border border-[var(--glass-border)] bg-secondary/30 p-4"
          >
            <p className="font-display text-sm font-bold">{g.title}</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {g.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="font-medium text-muted-foreground hover:text-primary hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
