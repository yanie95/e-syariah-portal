import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { infoDocuments } from "@/data/portal";

export const Route = createFileRoute("/portal/pengurusan-maklumat")({
  head: () => ({
    meta: [
      { title: "Pengurusan Maklumat — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Muat turun borang, garis panduan, kadar fi, statistik dan panduan pengguna perkhidmatan Mahkamah Syariah.",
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
  return (
    <>
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Pengurusan Maklumat
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Dokumen rasmi, borang dan garis panduan untuk rujukan orang awam.
        </p>
      </header>

      <div className="mt-6 grid gap-3">
        {infoDocuments.map((d) => (
          <article
            key={d.title}
            className="flex items-center gap-4 rounded-2xl glass glass-hover px-5 py-4"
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
            <button className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-4 py-2 text-xs font-semibold">
              <Download className="h-3.5 w-3.5" /> Muat Turun
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
