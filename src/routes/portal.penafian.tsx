import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { disclaimerText } from "@/data/portal";

export const Route = createFileRoute("/portal/penafian")({
  head: () => ({
    meta: [
      { title: "Penafian — Portal e-Syariah" },
      {
        name: "description",
        content: "Penafian rasmi Jabatan Kehakiman Syariah Malaysia untuk Portal e-Syariah.",
      },
      { property: "og:title", content: "Penafian — Portal e-Syariah" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PenafianPage,
});

function PenafianPage() {
  return (
    <article className="mx-auto max-w-3xl rounded-3xl glass p-8">
      <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
        <ShieldAlert className="h-5 w-5" />
      </div>
      <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight">Penafian</h1>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
        {disclaimerText}
      </p>
    </article>
  );
}
