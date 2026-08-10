import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Printer } from "lucide-react";
import { courtDirectoryByState } from "@/data/court-directory";
import { courtContacts, statePortals } from "@/data/portal";

export const Route = createFileRoute("/portal/hubungi-kami")({
  head: () => ({
    meta: [
      { title: "Hubungi Kami — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Alamat pejabat Ketua Pendaftar / Jabatan Kehakiman Syariah mengikut negeri di Malaysia.",
      },
      { property: "og:title", content: "Hubungi Kami — Portal e-Syariah" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HubungiKamiPage,
});

function HubungiKamiPage() {
  return (
    <>
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Hubungi Kami — Jabatan Negeri
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Alamat pejabat Ketua Pendaftar / Jabatan Kehakiman Syariah mengikut negeri.
        </p>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {courtContacts.map((c) => {
          const crest = statePortals.find((s) => s.state === c.state)?.crest;
          const hasDirectory = Boolean(courtDirectoryByState[c.state]);

          return (
            <article key={c.state} className="rounded-3xl glass p-6">
              <div className="flex items-start gap-3">
                {crest && (
                  <img
                    src={crest}
                    alt={`Jata ${c.state}`}
                    className="h-11 w-11 shrink-0 object-contain"
                  />
                )}
                <div>
                  <h2 className="font-display text-lg font-bold">{c.state}</h2>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {c.role}
                  </p>
                </div>
              </div>
              <address className="mt-4 not-italic text-sm leading-relaxed text-muted-foreground">
                {c.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <div className="mt-3 space-y-1 text-sm">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" /> {c.tel}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Printer className="h-4 w-4 text-primary" /> {c.fax}
                </p>
              </div>
              {hasDirectory && (
                <Link
                  to="/portal/direktori-mahkamah"
                  search={{ negeri: c.state }}
                  className="mt-4 inline-flex text-xs font-semibold text-primary hover:underline"
                >
                  Lihat senarai mahkamah →
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
