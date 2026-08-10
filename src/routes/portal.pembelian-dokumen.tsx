import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ComponentProps, type ReactNode } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  CreditCard,
  Info,
  Loader2,
  Search,
  ShoppingCart,
  ShieldCheck,
} from "lucide-react";
import { statePortals } from "@/data/portal";

export const Route = createFileRoute("/portal/pembelian-dokumen")({
  head: () => ({
    meta: [
      { title: "Pembelian Dokumen — Portal e-Syariah" },
      {
        name: "description",
        content:
          "Pembelian dokumen yang diterbitkan oleh mahkamah syariah termasuk salinan keputusan dan dokumen rasmi. Masukkan nombor kes untuk semakan terlebih dahulu.",
      },
      { property: "og:title", content: "Pembelian Dokumen — Portal e-Syariah" },
      {
        property: "og:description",
        content: "Beli dokumen mahkamah syariah secara dalam talian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PembelianDokumenPage,
});

const fieldClass =
  "w-full min-w-0 appearance-none rounded-2xl border border-[var(--glass-border)] bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-primary/15 dark:bg-background/40";

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
        {required ? " *" : ""}
      </span>
      {children}
    </label>
  );
}

function SelectField({
  label,
  required,
  className = "",
  children,
  ...props
}: ComponentProps<"select"> & {
  label: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <Field label={label} {...(required ? { required: true } : {})} className={className}>
      <div className="relative">
        <select {...props} className={`${fieldClass} pr-10`}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </div>
    </Field>
  );
}

const dokumenItems = [
  {
    id: "salinan-keputusan",
    name: "Salinan Keputusan Mahkamah",
    desc: "Salinan rasmi keputusan mahkamah yang telah difailkan.",
    price: "RM 10.00",
  },
  {
    id: "salinan-perintah",
    name: "Salinan Perintah Mahkamah",
    desc: "Salinan perintah yang telah dikeluarkan oleh mahkamah.",
    price: "RM 10.00",
  },
  {
    id: "salinan-sijil",
    name: "Salinan Sijil",
    desc: "Salinan sijil nikah, cerai atau kematian dari mahkamah.",
    price: "RM 5.00",
  },
  {
    id: "dokumen-akuan",
    name: "Dokumen Akuan Sumpah",
    desc: "Salinan dokumen akuan sumpah yang difailkan di mahkamah.",
    price: "RM 8.00",
  },
];

function PembelianDokumenPage() {
  const [caseNumber, setCaseNumber] = useState("");
  const [checking, setChecking] = useState(false);
  const [caseFound, setCaseFound] = useState(false);
  const [caseNotFound, setCaseNotFound] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [humanOk, setHumanOk] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  function semakKes() {
    if (!caseNumber.trim()) return;
    setChecking(true);
    setCaseFound(false);
    setCaseNotFound(false);
    window.setTimeout(() => {
      setChecking(false);
      if (caseNumber.trim().length >= 5) {
        setCaseFound(true);
      } else {
        setCaseNotFound(true);
      }
    }, 800);
  }

  function verifyHuman() {
    if (humanOk || verifying) return;
    setCaptchaError(false);
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setHumanOk(true);
    }, 650);
  }

  function toggleItem(id: string) {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  }

  const totalHarga = selectedItems.reduce((acc, id) => {
    const item = dokumenItems.find((d) => d.id === id);
    return acc + (item ? parseFloat(item.price.replace("RM ", "")) : 0);
  }, 0);

  return (
    <div className="mx-auto max-w-5xl animate-portal-rise xl:max-w-6xl">
      <Link
        to="/portal"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Halaman Utama
      </Link>

      <section className="relative mt-6 overflow-hidden rounded-[1.5rem] hero-panel px-5 py-9 sm:rounded-[2rem] sm:px-8 sm:py-11 md:px-10">
        <div
          className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-aqua/20 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-emerald/15 blur-3xl"
          aria-hidden
        />
        <div className="relative text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary backdrop-blur-md dark:bg-background/30">
            <ShoppingCart className="h-3.5 w-3.5" />
            Pembelian Dokumen
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            <span className="text-gradient">Pembelian Dokumen</span> Mahkamah
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            Masukkan nombor kes terlebih dahulu untuk semakan, kemudian pilih dokumen untuk dibeli.
          </p>
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <article className="rounded-3xl glass p-5 sm:p-6 lg:col-span-2">
          {/* Step 1: Semak Nombor Kes */}
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full gradient-aqua text-xs font-bold text-primary-foreground">
              1
            </span>
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight">Semak Nombor Kes</h2>
              <p className="text-xs text-muted-foreground">
                Masukkan nombor kes untuk melihat dokumen yang tersedia untuk dibeli
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-end gap-3">
            <Field label="Nombor Kes" required className="flex-1">
              <input
                type="text"
                required
                placeholder="Contoh: 2024-000001-24"
                value={caseNumber}
                onChange={(e) => setCaseNumber(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && semakKes()}
                className={fieldClass}
              />
            </Field>
            <button
              type="button"
              onClick={semakKes}
              disabled={!caseNumber.trim() || checking}
              className="mb-0.5 inline-flex items-center gap-2 rounded-full gradient-aqua px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-opacity hover:opacity-95 disabled:opacity-50"
            >
              {checking ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Semak
            </button>
          </div>

          {caseNotFound && (
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <p className="text-sm text-destructive">
                Nombor kes <strong>{caseNumber}</strong> tidak dijumpai. Sila semak semula nombor
                kes anda.
              </p>
            </div>
          )}

          {/* Step 2: Pilih Dokumen & Borang Pembelian */}
          {caseFound && (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <p className="text-sm font-semibold text-primary">
                    Dokumen tersedia untuk kes {caseNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full gradient-aqua text-xs font-bold text-primary-foreground">
                  2
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold tracking-tight">
                    Pilih Dokumen untuk Dibeli
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Pilih dokumen yang ingin dibeli daripada senarai di bawah
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {dokumenItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                      selectedItems.includes(item.id)
                        ? "border-primary/40 bg-primary/10"
                        : "border-[var(--glass-border)] bg-secondary/30 hover:border-primary/25 hover:bg-secondary/50"
                    }`}
                  >
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border ${
                        selectedItems.includes(item.id)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-[var(--glass-border)] bg-background/70"
                      }`}
                    >
                      {selectedItems.includes(item.id) && (
                        <Check className="h-4 w-4" strokeWidth={3} />
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-primary">{item.price}</span>
                  </button>
                ))}
              </div>

              {selectedItems.length > 0 && (
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                  <p className="text-sm font-semibold">
                    Jumlah:{" "}
                    <span className="text-primary">RM {totalHarga.toFixed(2)}</span>
                  </p>
                </div>
              )}

              {/* Step 3: Borang Pembelian */}
              {selectedItems.length > 0 && (
                <>
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full gradient-aqua text-xs font-bold text-primary-foreground">
                      3
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-bold tracking-tight">
                        Borang Pembelian
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Lengkapkan maklumat untuk pembelian
                      </p>
                    </div>
                  </div>

                  <form
                    className="space-y-5"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!humanOk) {
                        setCaptchaError(true);
                        return;
                      }
                      setCaptchaError(false);
                      setSubmitted(true);
                    }}
                  >
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                      <Field label="Nama Pembeli" required className="sm:col-span-2">
                        <input type="text" required autoComplete="name" className={fieldClass} />
                      </Field>

                      <Field label="Emel" required>
                        <input type="email" required autoComplete="email" className={fieldClass} />
                      </Field>

                      <Field label="Nombor Telefon" required>
                        <input type="tel" required autoComplete="tel" className={fieldClass} />
                      </Field>

                      <SelectField label="Negeri" required defaultValue="">
                        <option value="" disabled>
                          --- Sila Pilih ---
                        </option>
                        {statePortals.map((s) => (
                          <option key={s.code} value={s.code}>
                            {s.state}
                          </option>
                        ))}
                      </SelectField>

                      <SelectField label="Cara Pembayaran" required defaultValue="">
                        <option value="" disabled>
                          --- Sila Pilih ---
                        </option>
                        <option value="fpx">FPX (Perbankan Dalam Talian)</option>
                        <option value="kad">Kad Kredit / Debit</option>
                      </SelectField>

                      <Field label="Alamat Penghantaran" className="sm:col-span-2">
                        <textarea
                          rows={2}
                          placeholder="Alamat untuk penghantaran dokumen fizikal (jika perlu)..."
                          className={fieldClass}
                        />
                      </Field>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Pengesahan *
                      </span>
                      <button
                        type="button"
                        onClick={verifyHuman}
                        aria-pressed={humanOk}
                        className={`flex w-full max-w-md items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                          captchaError
                            ? "border-destructive/50 bg-destructive/5"
                            : humanOk
                              ? "border-primary/40 bg-primary/10"
                              : "border-[var(--glass-border)] bg-background/60 hover:border-primary/35 dark:bg-background/40"
                        }`}
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border ${
                            humanOk
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-[var(--glass-border)] bg-background/70"
                          }`}
                        >
                          {verifying ? (
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                          ) : humanOk ? (
                            <Check className="h-4 w-4" strokeWidth={3} />
                          ) : null}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">
                            {verifying
                              ? "Mengesahkan…"
                              : humanOk
                                ? "Disahkan — anda bukan robot"
                                : "Saya bukan robot"}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">
                            Ketik sekali untuk mengesahkan
                          </span>
                        </span>
                        <ShieldCheck
                          className={`h-5 w-5 shrink-0 ${humanOk ? "text-primary" : "text-muted-foreground"}`}
                        />
                      </button>
                      {captchaError && (
                        <p className="mt-2 text-xs font-medium text-destructive">
                          Sila sahkan &ldquo;Saya bukan robot&rdquo; sebelum menghantar.
                        </p>
                      )}
                    </div>

                    {submitted && (
                      <div className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-4">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <p className="text-sm text-primary">
                          Pesanan pembelian dokumen telah dihantar (pratonton UI). Integrasi backend
                          belum disambungkan. Nombor rujukan: <strong>PBD-2026-000001</strong>
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                      <button
                        type="reset"
                        className="rounded-full border border-[var(--glass-border)] bg-secondary/45 px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary/70"
                      >
                        Set Semula
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full gradient-aqua px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-opacity hover:opacity-95"
                      >
                        <CreditCard className="h-4 w-4" />
                        Bayar & Beli Dokumen
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          )}
        </article>

        <aside className="space-y-5">
          <article className="rounded-3xl glass p-5">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-bold">Cara Pembelian</h3>
            </div>
            <ol className="mt-3 space-y-3 text-xs leading-relaxed text-muted-foreground">
              <li className="flex gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary/60 text-[10px] font-bold text-primary">
                  1
                </span>
                <span>Masukkan nombor kes dan klik <strong>Semak</strong>.</span>
              </li>
              <li className="flex gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary/60 text-[10px] font-bold text-primary">
                  2
                </span>
                <span>Pilih dokumen yang ingin dibeli.</span>
              </li>
              <li className="flex gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary/60 text-[10px] font-bold text-primary">
                  3
                </span>
                <span>Lengkapkan borang pembelian.</span>
              </li>
              <li className="flex gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary/60 text-[10px] font-bold text-primary">
                  4
                </span>
                <span>Buat pembayaran dan terima dokumen.</span>
              </li>
            </ol>
          </article>

          <article className="rounded-3xl glass p-5">
            <h3 className="font-display text-sm font-bold">Maklumat Pembelian</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
              <li>Dokumen digital akan dihantar ke emel dalam masa 3 hari bekerja.</li>
              <li>Dokumen fizikal akan dihantar dalam masa 7-14 hari bekerja.</li>
              <li>Pembayaran boleh dibuat melalui FPX atau kad kredit.</li>
              <li>Resit pembelian akan dihantar bersama dokumen.</li>
            </ul>
          </article>

          <article className="rounded-3xl glass p-5">
            <h3 className="font-display text-sm font-bold">Cara Pembayaran</h3>
            <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> FPX (Perbankan Dalam Talian)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Kad Kredit / Debit
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3 w-3 text-primary" /> Perbankan Internet
              </li>
            </ul>
          </article>
        </aside>
      </div>
    </div>
  );
}
