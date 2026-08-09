import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Printer, Search } from "lucide-react";
import { courtContacts } from "@/data/portal";

export const Route = createFileRoute("/portal/direktori-mahkamah")({
  head: () => ({
    meta: [
      { title: "Direktori Mahkamah Syariah — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Senarai alamat, nombor telefon dan faks Jabatan Kehakiman Syariah bagi setiap negeri di Malaysia.",
      },
      { property: "og:title", content: "Direktori Mahkamah Syariah — Portal e-Syariah" },
      {
        property: "og:description",
        content: "Alamat dan talian hubungan mahkamah syariah mengikut negeri.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DirektoriPage,
});

function DirektoriPage() {
  const [q, setQ] = useState("");
  const list = courtContacts.filter((c) =>
    c.state.toLowerCase().includes(q.trim().toLowerCase()),
  );

  return (
    <>
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Direktori Mahkamah</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Hubungi Jabatan Kehakiman Syariah mengikut negeri.
        </p>
      </header>

      <div className="mt-6 flex max-w-md items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2.5">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari negeri…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((c) => (
          <article key={c.state} className="rounded-3xl glass p-6">
            <h2 className="font-display text-lg font-bold">{c.state}</h2>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">{c.role}</p>
            <div className="mt-4 flex gap-3 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <address className="not-italic leading-relaxed">
                {c.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <div className="mt-4 space-y-1.5 text-sm">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" /> {c.tel}
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Printer className="h-4 w-4 text-primary" /> {c.fax}
              </p>
            </div>
          </article>
        ))}
      </div>

      {list.length === 0 && (
        <p className="mt-8 text-sm text-muted-foreground">Tiada negeri sepadan dengan carian.</p>
      )}
    </>
  );
}
