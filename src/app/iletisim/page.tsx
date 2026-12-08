import type { Metadata } from "next";
import Image from "next/image";
import { site, whatsappUrl } from "@/lib/data";
import { PageHero } from "@/components/page";
import { Booking } from "@/components/home";

export const metadata: Metadata = {
  title: "İletişim ve Randevu",
  description: `${site.full} iletişim ve online randevu. ${site.address}.`,
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  const rows = [
    { k: "Adres", v: site.address },
    { k: "Telefon", v: site.phoneDisplay, href: site.phoneHref },
    { k: "E-posta", v: site.email, href: `mailto:${site.email}` },
    { k: "Çalışma saatleri", v: site.hours },
    { k: "Ulaşım", v: site.parking },
  ];
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/iletisim", label: "İletişim" }]} kicker="İletişim" title="Bize ulaşın," accent="sizi arayalım." image="/img/resepsiyon.jpg" />
      <section className="px-5 pb-10 sm:px-8">
        <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-12">
          <dl className="grid gap-px overflow-hidden rounded-[2rem] border border-petrol/10 bg-petrol/10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {rows.map((r) => (
              <div key={r.k} className="bg-white p-6">
                <dt className="label text-[10px] text-bronze">{r.k}</dt>
                <dd className="mt-2 text-[15.5px] font-medium leading-relaxed">{r.href ? <a href={r.href} className="hover:text-petrol">{r.v}</a> : r.v}</dd>
              </div>
            ))}
            <div className="bg-white p-6">
              <dt className="label text-[10px] text-bronze">Hızlı iletişim</dt>
              <dd className="mt-3 flex gap-2">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full bg-petrol px-4 text-[13.5px] font-medium text-alabaster">WhatsApp</a>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full border border-petrol/20 px-4 text-[13.5px] font-medium text-petrol">Yol tarifi</a>
              </dd>
            </div>
          </dl>
          <div className="relative min-h-[260px] overflow-hidden rounded-[2rem] lg:col-span-4">
            <Image src="/img/koridor.jpg" alt="Petrol mavisi koltuklu poliklinik koridoru" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <Booking />
    </>
  );
}
