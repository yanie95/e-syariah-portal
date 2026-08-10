import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { ModuleIcon } from "@/components/ModuleIcon";
import { portalServices, serviceExternalUrl } from "@/data/portal";

export const Route = createFileRoute("/portal/perkhidmatan/$slug")({
  loader: ({ params }) => {
    const service = portalServices.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Perkhidmatan tidak dijumpai — Portal e-Syariah" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { service } = loaderData;
    return {
      meta: [
        { title: `${service.name} — Portal e-Syariah` },
        { name: "description", content: service.desc },
        { property: "og:title", content: `${service.name} — Portal e-Syariah` },
        { property: "og:description", content: service.desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ServiceNotFound,
  component: ServicePage,
});

function ServiceNotFound() {
  return (
    <div className="rounded-3xl glass p-8">
      <h1 className="font-display text-2xl font-bold">Perkhidmatan tidak dijumpai</h1>
      <Link to="/portal" className="mt-4 inline-flex text-sm font-semibold text-primary">
        Kembali ke halaman utama
      </Link>
    </div>
  );
}

const steps = [
  "Log masuk menggunakan ID e-Syariah anda.",
  "Pilih negeri dan mahkamah yang berkaitan.",
  "Lengkapkan maklumat serta muat naik dokumen sokongan.",
  "Terima pengesahan dan resit secara elektronik.",
];

function ServicePage() {
  const { service } = Route.useLoaderData();

  return (
    <>
      <Link
        to="/portal"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Halaman Utama
      </Link>

      <header className="mt-4 rounded-3xl glass p-7">
        <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
          <ModuleIcon name={service.icon} className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight">{service.name}</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{service.desc}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/portal/log-masuk"
            className="inline-flex rounded-full gradient-aqua px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)]"
          >
            Mula guna perkhidmatan
          </Link>
          <a
            href={serviceExternalUrl(service)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-glass px-5 py-3 text-sm font-semibold"
          >
            Buka di portal asal <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <section className="mt-6 grid gap-5 lg:grid-cols-2">
        <article className="rounded-3xl glass p-6">
          <h2 className="font-display text-lg font-bold">Langkah Permohonan</h2>
          <ol className="mt-4 space-y-3">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm text-muted-foreground">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-secondary/60 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="rounded-3xl glass p-6">
          <h2 className="font-display text-lg font-bold">Perkara Penting</h2>
          <ul className="mt-4 space-y-3">
            {[
              "Perkhidmatan tersedia 24 jam kecuali semasa penyelenggaraan berjadual.",
              "Dokumen sokongan dalam format PDF, maksimum 10 MB setiap fail.",
              "Bayaran fi mahkamah boleh dibuat melalui FPX.",
              "Sebarang pertanyaan boleh diajukan kepada mahkamah negeri berkaitan.",
            ].map((p) => (
              <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-bold">Perkhidmatan Lain</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {portalServices
            .filter((s) => s.slug !== service.slug)
            .slice(0, 6)
            .map((s) => (
              <Link
                key={s.slug}
                to="/portal/perkhidmatan/$slug"
                params={{ slug: s.slug }}
                className="flex items-center gap-3 rounded-2xl bg-secondary/40 px-4 py-3 text-sm font-medium hover:bg-secondary/70"
              >
                <ModuleIcon name={s.icon} className="h-4 w-4 text-primary" />
                {s.name}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
