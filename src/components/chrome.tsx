"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { depts, disclaimer, nav, site, whatsappUrl } from "@/lib/data";
import { ease, Magnetic } from "./motion";

/** Logo: yelken monogramı */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className={`h-10 w-10 ${light ? "text-bronze-soft" : "text-petrol"}`} fill="none" aria-hidden>
        <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1.2" />
        <path d="M20 8 L20 30 M20 9 C27 14 29 22 28 28 L20 28 M20 13 C15 17 13 23 13 28 L20 28" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M11 31 C16 33 24 33 29 31" stroke="#8f6236" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-[24px] tracking-[0.18em] ${light ? "text-alabaster" : "text-ink"}`}>VELA</span>
        <span className={`mt-1 block text-[9.5px] font-medium uppercase tracking-[0.26em] ${light ? "text-alabaster/60" : "text-mute"}`}>Ağız ve Diş Polikliniği</span>
      </span>
    </span>
  );
}

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-alabaster/90 shadow-[0_1px_0_rgba(23,36,38,0.08)] backdrop-blur-xl" : ""}`}>
        <div className={`hidden overflow-hidden border-b border-petrol/10 transition-all duration-500 lg:block ${scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"}`}>
          <div className="mx-auto flex h-10 max-w-[1320px] items-center justify-between px-8 text-[12.5px] text-mute">
            <span>{site.hours} · {site.parking}</span>
            <span className="flex gap-6">
              <a href={site.phoneHref} className="hover:text-petrol">{site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`} className="hover:text-petrol">{site.email}</a>
            </span>
          </div>
        </div>
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <Link href="/"><Logo /></Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Ana menü">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="group relative py-2 text-[14.5px] font-medium text-ink/75 transition-colors hover:text-petrol">
                {n.label}
                <span className="absolute -bottom-0.5 left-1/2 h-px w-0 -translate-x-1/2 bg-bronze transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Magnetic>
              <Link href="/#randevu" className="hidden h-12 items-center rounded-full bg-petrol px-6 text-[14px] font-medium tracking-wide text-alabaster transition-colors hover:bg-petrol-2 sm:inline-flex">Online randevu</Link>
            </Magnetic>
            <button onClick={() => setOpen((v) => !v)} className="grid h-12 w-12 place-items-center rounded-full border border-petrol/20 lg:hidden" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open}>
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div key="m" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="fixed inset-0 z-40 flex flex-col bg-alabaster px-6 pb-8 pt-28 lg:hidden">
            <nav className="flex flex-col" aria-label="Mobil menü">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06 + i * 0.05, duration: 0.5, ease }} className="border-b border-petrol/10">
                  <Link href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-display text-[1.9rem]">
                    {n.label}<span className="text-sm text-bronze">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto grid gap-3">
              <Link href="/#randevu" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center rounded-full bg-petrol font-medium text-alabaster">Online randevu</Link>
              <div className="grid grid-cols-2 gap-3">
                <a href={site.phoneHref} className="flex h-12 items-center justify-center rounded-full border border-petrol/20 font-medium">Ara</a>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center rounded-full border border-petrol/20 font-medium">WhatsApp</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-petrol text-alabaster">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-alabaster/75">Sekiz uzmanlık bölümü, tek çatı altında. Çankaya&apos;da, kişisel koordinatör eşliğinde diş hekimliği deneyimi.</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-alabaster px-6 text-[14px] font-medium text-petrol"><WaIcon className="h-4 w-4" /> WhatsApp ile yazın</a>
          </div>
          <div className="md:col-span-4">
            <p className="label mb-5 text-bronze-soft">Bölümler</p>
            <ul className="grid grid-cols-1 gap-2.5 text-[14.5px] text-alabaster/85 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {depts.map((d) => <li key={d.slug}><Link href={`/bolumler/${d.slug}`} className="hover:text-bronze-soft">{d.title}</Link></li>)}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="label mb-5 text-bronze-soft">Poliklinik</p>
            <address className="space-y-2.5 text-[14.5px] not-italic leading-relaxed text-alabaster/85">
              <p>{site.address}</p>
              <p><a href={site.phoneHref} className="hover:text-bronze-soft">{site.phoneDisplay}</a></p>
              <p><a href={`mailto:${site.email}`} className="hover:text-bronze-soft">{site.email}</a></p>
              <p className="text-alabaster/60">{site.hours}</p>
              <p className="text-alabaster/60">{site.parking}</p>
            </address>
          </div>
        </div>
        <div className="hairline mt-16 opacity-60" />
        <p className="mt-10 select-none text-center font-display text-[20vw] leading-[0.8] tracking-[0.12em] text-alabaster/[0.07]" aria-hidden>VELA</p>
        <div className="mt-8 flex flex-col gap-4 border-t border-alabaster/15 pt-6 text-[12.5px] text-alabaster/60 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl leading-relaxed">{disclaimer}</p>
          <div className="flex shrink-0 gap-5">
            <Link href="/kvkk" className="hover:text-alabaster">KVKK</Link>
            <span>© {new Date().getFullYear()} {site.short}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
