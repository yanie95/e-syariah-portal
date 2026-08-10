import { createFileRoute } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { privacySections } from "@/data/portal";

export const Route = createFileRoute("/portal/privasi")({
  head: () => ({
    meta: [
      { title: "Dasar Privasi — Portal e-Syariah" },
      {
        name: "description",
        content: "Dasar privasi eSyariah selaras dengan Akta Perlindungan Data Peribadi 2010.",
      },
      { property: "og:title", content: "Dasar Privasi — Portal e-Syariah" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PrivasiPage,
});

function PrivasiPage() {
  return (
    <>
      <header className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            Dasar Privasi eSyariah
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Kandungan diimport dari portal asal eSyariah V3.
          </p>
        </div>
      </header>

      <div className="mt-8 space-y-4">
        {privacySections.map((s) => (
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
