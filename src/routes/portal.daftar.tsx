import { createFileRoute, Link } from "@tanstack/react-router";
import { UserPlus } from "lucide-react";

export const Route = createFileRoute("/portal/daftar")({
  head: () => ({
    meta: [
      { title: "Daftar ID e-Syariah — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Daftar ID e-Syariah dalam talian untuk menggunakan perkhidmatan eFiling, semakan kes dan temujanji mahkamah syariah.",
      },
      { property: "og:title", content: "Daftar ID e-Syariah" },
      {
        property: "og:description",
        content: "Buka akaun portal e-Syariah untuk akses perkhidmatan mahkamah dalam talian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DaftarPage,
});

const fields = [
  { label: "Nama Penuh", placeholder: "Seperti dalam kad pengenalan", type: "text" },
  { label: "No. Kad Pengenalan", placeholder: "cth. 900101015555", type: "text" },
  { label: "Emel", placeholder: "nama@emel.com", type: "email" },
  { label: "No. Telefon Bimbit", placeholder: "cth. 0123456789", type: "tel" },
  { label: "Kata Laluan", placeholder: "Minimum 8 aksara", type: "password" },
  { label: "Sahkan Kata Laluan", placeholder: "Ulang kata laluan", type: "password" },
];

function DaftarPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-3xl glass p-7">
        <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
          <UserPlus className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight">
          Daftar ID e-Syariah
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Lengkapkan maklumat di bawah. Pengesahan akan dihantar ke emel anda.
        </p>

        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          {fields.map((f) => (
            <label key={f.label} className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {f.label}
              </span>
              <input
                type={f.type}
                placeholder={f.placeholder}
                className="mt-1.5 w-full rounded-2xl border border-[var(--glass-border)] bg-glass px-4 py-3 text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>
          ))}

          <button
            type="submit"
            className="rounded-full gradient-aqua px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] sm:col-span-2"
          >
            Hantar Pendaftaran
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Sudah berdaftar?{" "}
          <Link to="/portal/log-masuk" className="font-semibold text-primary">
            Log masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
