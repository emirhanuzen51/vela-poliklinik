import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { depts, disclaimer, doctors } from "@/lib/data";
import { PageHero } from "@/components/page";
import { Booking, ContactBand } from "@/components/home";

export function generateStaticParams() {
  return depts.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = depts.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: d.title, description: d.short, alternates: { canonical: `/bolumler/${d.slug}` } };
}

export default async function DeptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = depts.find((x) => x.slug === slug);
  if (!d) notFound();
  const docs = doctors.filter((x) => x.dept.includes(d.slug));
  const others = depts.filter((x) => x.slug !== d.slug).slice(0, 4);
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/#bolumler", label: "Bölümler" }]} kicker="Bölüm" title={d.title} lead={d.lead} image={d.image} />
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-3">
          <div className="rounded-[2rem] bg-white p-8 lift">
            <h2 className="font-display text-[1.8rem]">Hangi durumlarda?</h2>
            <ul className="mt-5 space-y-3">{d.signs.map((s) => <li key={s} className="flex gap-3 text-[15.5px]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />{s}</li>)}</ul>
          </div>
          <div className="rounded-[2rem] bg-petrol p-8 text-alabaster">
            <h2 className="font-display text-[1.8rem]">Uygulanan tedaviler</h2>
            <ul className="mt-5 space-y-3">{d.treatments.map((s, i) => <li key={s} className="flex items-baseline gap-3 text-[15.5px]"><span className="font-display text-bronze-soft">0{i + 1}</span>{s}</li>)}</ul>
          </div>
          <div className="rounded-[2rem] bg-aqua-2 p-8">
            <h2 className="font-display text-[1.8rem]">Bölüm hekimleri</h2>
            <div className="mt-5 space-y-3">
              {docs.map((x) => (
                <div key={x.id} className="flex items-center gap-3 rounded-2xl bg-white p-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-petrol font-display text-alabaster">{x.name.split(" ").map((p) => p[0]).join("")}</span>
                  <span>
                    <span className="block text-[15px] font-medium">{x.title} {x.name}</span>
                    <span className="block text-[12.5px] text-mute">{x.days} · {x.langs}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-[1320px] text-[13px] text-mute">{disclaimer}</p>
        <div className="mx-auto mt-14 max-w-[1320px]">
          <p className="label mb-5 text-bronze">Diğer bölümler</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/bolumler/${o.slug}`} className="group flex items-center gap-4 rounded-[1.5rem] bg-white p-3 lift">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Image src={o.image} alt="" fill sizes="64px" className="object-cover" /></span>
                <span className="font-display text-[1.1rem] leading-tight group-hover:text-petrol">{o.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Booking />
      <ContactBand />
    </>
  );
}
