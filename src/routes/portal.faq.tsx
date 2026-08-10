import { createFileRoute } from "@tanstack/react-router";
import { HelpCircle } from "lucide-react";
import { faqItems } from "@/data/portal";

export const Route = createFileRoute("/portal/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Portal e-Syariah" },
      {
        name: "description",
        content: "Soalan lazim mengenai penggunaan Portal e-Syariah dan perkhidmatan dalam talian.",
      },
      { property: "og:title", content: "FAQ — Portal e-Syariah" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <header className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua text-primary-foreground">
          <HelpCircle className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">FAQ</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Soalan lazim dari portal asal eSyariah V3.
          </p>
        </div>
      </header>

      <div className="mt-8 space-y-4">
        {faqItems.map((item) => (
          <article key={item.q} className="rounded-3xl glass p-6">
            <h2 className="font-display text-base font-bold">{item.q}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
          </article>
        ))}
      </div>
    </>
  );
}
