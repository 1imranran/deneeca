import * as Accordion from "@radix-ui/react-accordion";
import { Slot } from "@radix-ui/react-slot";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ─── Button ─────────────────────────────────────────── */

type ButtonProps<T extends ElementType = "button"> = {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
  className?: string;
} & ComponentPropsWithoutRef<T>;

export function Button<T extends ElementType = "button">({
  asChild,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps<T>) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer",
        variant === "primary" &&
          "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:from-emerald-500 hover:to-emerald-600 active:scale-[0.97]",
        variant === "secondary" &&
          "bg-white text-slate-800 ring-1 ring-slate-200 shadow-sm hover:bg-slate-50 hover:ring-slate-300 hover:shadow-md active:scale-[0.97]",
        variant === "ghost" && "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
        variant === "whatsapp" &&
          "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 active:scale-[0.97]",
        size === "sm" && "h-10 px-5 text-sm gap-2",
        size === "md" && "h-12 px-6 text-sm sm:text-base gap-2",
        size === "lg" && "h-14 px-8 text-base gap-2.5",
        className,
      )}
      {...props}
    />
  );
}

/* ─── Section ────────────────────────────────────────── */

export function Section({
  eyebrow,
  title,
  description,
  children,
  className,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-fade-in-up">
          {eyebrow ? (
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 ring-1 ring-emerald-200/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {title}
          </h2>
          {description ? (
            <p className="mt-5 text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
              {description}
            </p>
          ) : null}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/* ─── FAQ Accordion ──────────────────────────────────── */

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-3">
      {items.map((item, i) => (
        <Accordion.Item
          key={item.question}
          value={item.question}
          className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-white card-premium animate-fade-in-up delay-${(i + 1) * 100}`}
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-slate-900 transition-colors hover:text-emerald-700 cursor-pointer">
              <span>{item.question}</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition-transform duration-300 group-data-[state=open]:rotate-45">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="7" y1="1" x2="7" y2="13" />
                  <line x1="1" y1="7" x2="13" y2="7" />
                </svg>
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=open]:animate-[slideDown_200ms_ease-out] data-[state=closed]:animate-[slideUp_200ms_ease-out]">
            <div className="px-6 pb-5 text-sm leading-7 text-slate-500">
              {item.answer}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

/* ─── Stat Counter Card ──────────────────────────────── */

export function StatCard({
  value,
  label,
  icon,
}: {
  value: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
      </div>
    </div>
  );
}

/* ─── Feature Icon Card ──────────────────────────────── */

export function FeatureCard({
  icon,
  title,
  description,
  className,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn("group rounded-3xl border border-slate-200/80 bg-white p-7 card-premium", className)}>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-600 transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mt-5 font-heading text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}

/* ─── Footer ─────────────────────────────────────────── */

export function Footer({
  phone,
  phoneHref,
  whatsappHref,
}: {
  phone: string;
  phoneHref: string;
  whatsappHref: string;
}) {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-heading text-lg font-bold text-white">
              Kocaeli ECA Kombi Servisi
            </p>
            <p className="mt-3 max-w-md text-sm leading-7">
              Kocaeli genelinde ECA kombi bakım, arıza tespiti ve tamir hizmeti.
              İzmit, Gebze, Darıca ve tüm ilçelerde güvenilir servis.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                {phone}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-400 ring-1 ring-green-500/20 transition hover:bg-green-500/20 hover:text-green-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-300">Hizmetler</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="/hizmetlerimiz/eca-kombi-bakimi" className="transition hover:text-emerald-400">ECA Kombi Bakımı</a></li>
              <li><a href="/hizmetlerimiz/eca-kombi-tamiri" className="transition hover:text-emerald-400">ECA Kombi Tamiri</a></li>
              <li><a href="/ariza-kodlari/eca-proteus-premix-hata-kodlari" className="transition hover:text-emerald-400">Arıza Kodları</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-300">Hizmet Bölgeleri</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="/hizmet-bolgeleri/izmit" className="transition hover:text-emerald-400">İzmit</a></li>
              <li><a href="/hizmet-bolgeleri/gebze" className="transition hover:text-emerald-400">Gebze</a></li>
              <li><a href="/hizmet-bolgeleri/darica" className="transition hover:text-emerald-400">Darıca</a></li>
              <li><a href="/hizmet-bolgeleri/basiskele" className="transition hover:text-emerald-400">Başiskele</a></li>
            </ul>
          </div>
        </div>
        <div className="divider-gradient mt-10" />
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Kocaeli ECA Kombi Servisi. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-slate-600">
            Profesyonel ECA kombi bakım ve tamir hizmeti
          </p>
        </div>
      </div>
    </footer>
  );
}
