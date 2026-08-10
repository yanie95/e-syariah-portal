import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, MapPin, Phone, Printer, Search, X } from "lucide-react";
import { courtDirectoryByState } from "@/data/court-directory";
import { courtContacts, statePortals } from "@/data/portal";

type DirektoriSearch = {
  negeri?: string;
};

export const Route = createFileRoute("/portal/direktori-mahkamah")({
  validateSearch: (search: Record<string, unknown>): DirektoriSearch => {
    const negeri = typeof search["negeri"] === "string" ? search["negeri"] : undefined;
    return negeri ? { negeri } : {};
  },
  head: () => ({
    meta: [
      { title: "Direktori Mahkamah Syariah — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Senarai mahkamah syariah mengikut negeri: hierarki, alamat, telefon dan faks seperti portal eSyariah V3.",
      },
      { property: "og:title", content: "Direktori Mahkamah Syariah — Portal e-Syariah" },
      {
        property: "og:description",
        content: "Pilih negeri untuk melihat senarai mahkamah syariah dan maklumat hubungan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DirektoriPage,
});

function DirektoriPage() {
  const { negeri } = Route.useSearch();
  const [selected, setSelected] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (negeri && courtDirectoryByState[negeri]) {
      setSelected(negeri);
      setQ("");
    }
  }, [negeri]);

  const directory = selected ? courtDirectoryByState[selected] : undefined;
  const portal = statePortals.find((s) => s.state === selected);
  const hq = courtContacts.find((c) => c.state === selected);

  const courts = useMemo(() => {
    if (!directory) return [];
    const term = q.trim().toLowerCase();
    if (!term) return directory.courts;
    return directory.courts.filter(
      (c) =>
        c.bahagian.toLowerCase().includes(term) ||
        c.hierarki.toLowerCase().includes(term) ||
        c.address.some((l) => l.toLowerCase().includes(term)),
    );
  }, [directory, q]);

  return (
    <>
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Direktori Mahkamah</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Pilih jata negeri untuk melihat senarai mahkamah syariah mengikut bahagian dan hierarki.
        </p>
      </header>

      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
        {statePortals.map((s) => {
          const active = selected === s.state;
          return (
            <button
              key={s.state}
              type="button"
              onClick={() => {
                setSelected(s.state);
                setQ("");
              }}
              className={`group flex flex-col items-center gap-2.5 rounded-2xl border px-2 py-4 text-center transition-all ${
                active
                  ? "border-primary/50 bg-primary/10 shadow-[var(--shadow-glow)]"
                  : "border-[var(--glass-border)] bg-card/60 hover:-translate-y-1 hover:border-primary/35"
              }`}
              title={s.state}
            >
              <img
                src={s.crest}
                alt={`Jata ${s.state}`}
                className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <span
                className={`text-[10px] font-semibold leading-tight ${
                  active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {s.state}
              </span>
            </button>
          );
        })}
      </div>

      {!selected && (
        <p className="mt-8 text-sm text-muted-foreground">
          Atau lihat alamat pejabat negeri di{" "}
          <Link to="/portal/hubungi-kami" className="font-semibold text-primary hover:underline">
            Hubungi Kami
          </Link>
          .
        </p>
      )}

      {selected && directory && (
        <section className="mt-10 animate-portal-rise">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              {portal && (
                <img
                  src={portal.crest}
                  alt={`Jata ${selected}`}
                  className="h-14 w-14 object-contain"
                />
              )}
              <div>
                <h2 className="font-display text-2xl font-bold">{selected}</h2>
                <p className="text-sm text-muted-foreground">
                  {directory.courts.length} mahkamah / bahagian
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {portal && (
                <a
                  href={portal.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2 text-xs font-semibold hover:border-primary/40"
                >
                  Laman rasmi negeri <ExternalLink className="h-3 w-3" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" /> Tutup
              </button>
            </div>
          </div>

          {hq && (
            <div className="mt-5 rounded-3xl border border-[var(--glass-border)] bg-card/50 p-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Hubungi Kami — {hq.role}
              </p>
              <div className="mt-3 flex flex-wrap gap-6">
                <div className="flex gap-2 text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <address className="not-italic leading-relaxed">
                    {hq.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
                <div className="space-y-1">
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary" /> {hq.tel}
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Printer className="h-4 w-4 text-primary" /> {hq.fax}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 flex max-w-md items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari bahagian / hierarki / alamat…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div className="mt-5 overflow-x-auto rounded-3xl border border-[var(--glass-border)] bg-card/40">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-[var(--glass-border)] bg-secondary/40 text-[11px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">No.</th>
                  <th className="px-4 py-3 font-semibold">Bahagian</th>
                  <th className="px-4 py-3 font-semibold">Hierarki Mahkamah</th>
                  <th className="px-4 py-3 font-semibold">Telefon</th>
                  <th className="px-4 py-3 font-semibold">Faks</th>
                  <th className="px-4 py-3 font-semibold">Alamat</th>
                </tr>
              </thead>
              <tbody>
                {courts.map((c, i) => (
                  <tr
                    key={`${c.bahagian}-${c.hierarki}-${i}`}
                    className="border-b border-[var(--glass-border)] last:border-0 hover:bg-secondary/30"
                  >
                    <td className="px-4 py-3 align-top text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-3 align-top font-semibold">{c.bahagian}</td>
                    <td className="px-4 py-3 align-top">{c.hierarki}</td>
                    <td className="px-4 py-3 align-top whitespace-nowrap">{c.tel}</td>
                    <td className="px-4 py-3 align-top whitespace-nowrap text-muted-foreground">
                      {c.fax}
                    </td>
                    <td className="px-4 py-3 align-top text-muted-foreground">
                      {c.address.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {courts.length === 0 && (
            <p className="mt-6 text-sm text-muted-foreground">Tiada mahkamah sepadan dengan carian.</p>
          )}
        </section>
      )}
    </>
  );
}
