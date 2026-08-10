import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { ModuleIcon } from "@/components/ModuleIcon";
import { infoCategories } from "@/data/portal";

export const Route = createFileRoute("/portal/pengurusan-maklumat")({
  head: () => ({
    meta: [
      { title: "Pengurusan Maklumat — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Al-Quran, Hadith, Fuqaha, Fatwa, Laporan Undang-undang dan Brosur — dokumen rujukan Mahkamah Syariah.",
      },
      { property: "og:title", content: "Pengurusan Maklumat — Portal e-Syariah" },
      {
        property: "og:description",
        content: "Borang rasmi, garis panduan dan dokumen rujukan Mahkamah Syariah.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MaklumatPage,
});

function MaklumatPage() {
  const [active, setActive] = useState(infoCategories[0].slug);
  const category = infoCategories.find((c) => c.slug === active) ?? infoCategories[0];

  return (
    <>
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Pengurusan Maklumat
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Dokumen rasmi, rujukan syariah dan garis panduan untuk orang awam — seperti di portal asal
          eSyariah V3.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {infoCategories.map((c) => {
          const selected = c.slug === active;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActive(c.slug)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                selected
                  ? "gradient-aqua text-primary-foreground shadow-[var(--shadow-glow)]"
                  : "border border-[var(--glass-border)] bg-glass text-muted-foreground hover:text-foreground"
              }`}
            >
              <ModuleIcon name={c.icon} className="h-3.5 w-3.5" />
              {c.name}
            </button>
          );
        })}
      </div>

      <section className="mt-6 rounded-3xl glass p-6">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
            <ModuleIcon name={category.icon} className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">{category.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{category.desc}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          {category.documents.map((d) => (
            <article
              key={d.title}
              className="flex items-center gap-4 rounded-2xl border border-[var(--glass-border)] bg-secondary/30 px-5 py-4"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/60">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{d.title}</p>
                <p className="text-xs text-muted-foreground">
                  {d.type} · {d.size}
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" /> Muat Turun
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
