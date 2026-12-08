"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { complaints, depts, doctors, faqs, rooms, site, vip, whatsappUrl } from "@/lib/data";
import { ease, Eyebrow, Lines, Magnetic, Reveal } from "./motion";
import { WaIcon } from "./chrome";

const H2 = "font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.04] tracking-[-0.01em]";
const deptOf = (slug: string) => depts.find((d) => d.slug === slug)!;
const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");

/* ───────── Bölümler ───────── */
export function Departments() {
  return (
    <section id="bolumler" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Bölümler</Eyebrow>
            <Lines className={H2} lines={["Her uzmanlık,", <span key="a" className="text-petrol">aynı özenle.</span>]} />
          </div>
          <p className="text-[16.5px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">Birden fazla uzmanlık gerektiren tedavilerde hekimlerimiz planı birlikte hazırlar; siz tek bir yazılı planla ilerlersiniz.</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-petrol/10 bg-petrol/10 sm:grid-cols-2 lg:grid-cols-4">
          {depts.map((d, i) => (
            <Link key={d.slug} href={`/bolumler/${d.slug}`} className="group relative flex min-h-[250px] flex-col bg-alabaster p-7 transition-colors duration-500 hover:bg-white">
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-bronze transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-aqua font-display text-xl text-petrol transition-colors duration-500 group-hover:bg-petrol group-hover:text-alabaster">{d.icon}</span>
                <span className="text-[12px] font-medium text-bronze">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-[1.45rem] leading-tight">{d.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{d.short}</p>
              <span className="mt-auto pt-5 text-[13.5px] font-medium text-petrol transition-all duration-300 group-hover:translate-x-1">Bölümü incele →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── İMZA ARAÇ 1: Hekim eşleştirici ───────── */
export function Matcher() {
  const [id, setId] = useState(complaints[0].id);
  const c = complaints.find((x) => x.id === id)!;
  const ds = c.dept.map(deptOf);
  const docs = doctors.filter((d) => d.dept.some((x) => c.dept.includes(x)));
  return (
    <section id="eslestir" className="scroll-mt-24 bg-stone px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Hekim bul</Eyebrow>
            <Lines className={H2} lines={["Şikâyetinizi seçin,", <span key="a" className="text-petrol">doğru hekime gidin.</span>]} />
          </div>
          <p className="text-[16.5px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">Hangi bölüme başvuracağınızı bilmiyorsanız buradan başlayın. Muayene sonrasında gerekirse başka bir uzmana yönlendirilirsiniz.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="grid gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1" role="tablist" aria-label="Şikâyetler">
            {complaints.map((x) => {
              const on = x.id === id;
              return (
                <button key={x.id} role="tab" aria-selected={on} onClick={() => setId(x.id)} className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left text-[15px] transition-all duration-300 ${on ? "bg-petrol text-alabaster shadow-lg shadow-petrol/20" : "bg-alabaster text-ink/80 hover:bg-white"}`}>
                  {x.t}
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] transition-all ${on ? "bg-bronze-soft text-petrol" : "bg-stone text-mute"}`}>→</span>
                </button>
              );
            })}
          </div>
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div key={id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }} className="h-full rounded-[2rem] bg-white p-7 lift sm:p-9">
                <p className="label text-[10.5px] text-bronze">Önerilen bölüm</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {ds.map((d) => (
                    <Link key={d.slug} href={`/bolumler/${d.slug}`} className="group flex items-center gap-4 rounded-2xl bg-aqua-2 p-4">
                      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Image src={d.image} alt="" fill sizes="64px" className="object-cover" /></span>
                      <span>
                        <span className="block font-display text-[1.2rem] leading-tight group-hover:text-petrol">{d.title}</span>
                        <span className="text-[12.5px] text-mute">Bölümü incele →</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <p className="mt-5 rounded-2xl border-l-2 border-bronze bg-stone/60 px-5 py-4 text-[15px] leading-relaxed text-ink/80">{c.note}</p>
                <p className="label mt-7 text-[10.5px] text-bronze">Bu konuda çalışan hekimler</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {docs.map((d) => (
                    <div key={d.id} className="flex items-center gap-3 rounded-2xl border border-petrol/10 p-3.5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-petrol font-display text-[1.05rem] text-alabaster">{initials(d.name)}</span>
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] font-medium">{d.title} {d.name}</span>
                        <span className="block text-[12.5px] text-mute">{d.days}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <button onClick={() => { window.dispatchEvent(new CustomEvent("vl:book", { detail: c.dept[0] })); document.getElementById("randevu")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-7 inline-flex h-12 items-center rounded-full bg-petrol px-6 text-[14px] font-medium text-alabaster transition-colors hover:bg-petrol-2">Bu bölümden randevu al</button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── İMZA ARAÇ 2: Klinik turu (kat planı) ───────── */
export function ClinicTour() {
  const [id, setId] = useState("lounge");
  const r = rooms.find((x) => x.id === id)!;
  return (
    <section id="klinik-turu" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Klinik turu</Eyebrow>
            <Lines className={H2} lines={["Kapıdan girmeden", <span key="a" className="text-petrol">içeriyi gezin.</span>]} />
          </div>
          <p className="text-[16.5px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">Kat planında bir odaya dokunun; o alanın ne işe yaradığını ve hangi cihazlarla donatıldığını görün.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="rounded-[2rem] bg-white p-4 lift sm:p-6 lg:col-span-7">
            <svg viewBox="0 0 800 460" className="h-auto w-full" role="group" aria-label="Poliklinik kat planı">
              <rect x="6" y="6" width="788" height="448" rx="18" fill="#faf7f2" stroke="#12424a" strokeOpacity=".25" strokeWidth="2" />
              {rooms.map((x) => {
                const on = x.id === id;
                return (
                  <g key={x.id} onClick={() => setId(x.id)} className="cursor-pointer" role="button" tabIndex={0} aria-label={x.t} aria-pressed={on} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setId(x.id)}>
                    <motion.rect x={x.x} y={x.y} width={x.w} height={x.h} rx="10" initial={false} animate={{ fill: on ? "#12424a" : "#eef5f4" }} transition={{ duration: 0.35 }} stroke="#12424a" strokeOpacity={on ? 1 : 0.18} strokeWidth="1.5" />
                    <text x={x.x + 16} y={x.y + 30} className="font-display" fontSize="17" fill={on ? "#faf7f2" : "#172426"}>{x.t}</text>
                    <circle cx={x.x + x.w - 22} cy={x.y + x.h - 22} r="7" fill={on ? "#ead9c2" : "#8f6236"} />
                    {!on && <circle cx={x.x + x.w - 22} cy={x.y + x.h - 22} r="7" fill="none" stroke="#8f6236" strokeWidth="2"><animate attributeName="r" from="7" to="16" dur="2s" repeatCount="indefinite" /><animate attributeName="opacity" from=".6" to="0" dur="2s" repeatCount="indefinite" /></circle>}
                  </g>
                );
              })}
              <path d="M250 455 h20" stroke="#8f6236" strokeWidth="4" />
              <text x="282" y="450" fontSize="12" fill="#5d6a6b">Giriş</text>
            </svg>
            <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
              {rooms.map((x) => <button key={x.id} onClick={() => setId(x.id)} className={`rounded-full px-3.5 py-2 text-[13px] transition-colors ${x.id === id ? "bg-petrol text-alabaster" : "bg-stone text-ink/75"}`}>{x.t}</button>)}
            </div>
          </div>
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div key={id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.45, ease }} className="overflow-hidden rounded-[2rem] bg-white lift">
                <div className="relative aspect-[16/10]">
                  <Image src={r.img} alt={r.t} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-[2rem] leading-tight">{r.t}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-mute">{r.d}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.items.map((it) => <li key={it} className="rounded-full bg-aqua-2 px-3.5 py-1.5 text-[13px] text-petrol">{it}</li>)}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── VIP deneyim ───────── */
export function Vip() {
  return (
    <section className="px-3 sm:px-5">
      <div className="relative overflow-hidden rounded-[2.5rem]">
        <Image src="/img/vip.jpg" alt="Sıcak tonlarda VIP dinlenme salonu" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-petrol/95 via-petrol/85 to-petrol/40" />
        <div className="relative mx-auto max-w-[1280px] px-6 py-20 text-alabaster sm:px-12 lg:py-28">
          <Eyebrow light>VIP hasta deneyimi</Eyebrow>
          <Lines className="max-w-2xl font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.04]" lines={["Diş hekimine gitmek,", "böyle de olabilir."]} />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {vip.map((v, i) => (
              <li key={v.t}>
                <Reveal delay={i * 0.08}>
                  <div className="h-full rounded-[1.5rem] border border-alabaster/15 bg-alabaster/[0.06] p-6 backdrop-blur-sm">
                    <span className="font-display text-[1.6rem] text-bronze-soft">0{i + 1}</span>
                    <p className="mt-4 text-[17px] font-medium">{v.t}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-alabaster/70">{v.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── Hekimler ───────── */
export function Doctors() {
  return (
    <section id="hekimler" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Hekimler</Eyebrow>
            <Lines className={H2} lines={["Kadromuz,", <span key="a" className="text-petrol">tek bir masa etrafında.</span>]} />
          </div>
          <p className="text-[16.5px] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">Her hekimin çalışma günleri ve konuştuğu diller aşağıda yer alıyor.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d, i) => (
            <Reveal key={d.id} delay={(i % 3) * 0.08}>
              <article className="group flex h-full items-center gap-5 rounded-[1.75rem] bg-white p-6 lift">
                <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-aqua ring-2 ring-petrol/15 transition-transform duration-500 group-hover:scale-105">
                  <img src={d.photo} alt={`${d.title} ${d.name}`} loading="lazy" className="h-full w-full object-cover object-top" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-medium text-bronze">{d.title}</span>
                  <span className="block font-display text-[1.5rem] leading-tight">{d.name}</span>
                  <span className="mt-1 block text-[13.5px] text-mute">{d.dept.map((x) => deptOf(x).title).join(" · ")}</span>
                  <span className="mt-2 block text-[12.5px] text-petrol">{d.days} · {d.langs}</span>
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Anlaşmalı Kurumlar & Teknoloji Markaları */}
        <div className="mt-16 rounded-[2rem] border border-petrol/10 bg-white/80 p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">Anlaşmalı Kurumlar & Teknoloji</p>
              <p className="mt-1 font-display text-2xl text-petrol">Özel sağlık sigortaları ve dünya standardı altyapı</p>
            </div>
            <span className="text-xs text-mute">Temsili iş ortakları</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {["Allianz", "Acıbadem Sigorta", "AXA Sağlık", "Straumann", "iTero 3D", "Zeiss Mikroskop"].map((brand) => (
              <div key={brand} className="grid h-14 place-items-center rounded-2xl border border-petrol/10 bg-alabaster px-3 text-center text-sm font-semibold tracking-wide text-petrol/80">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── İMZA ARAÇ 3: Online randevu ───────── */
const TIMES = ["09.00", "09.30", "10.00", "10.30", "11.00", "11.30", "13.30", "14.00", "14.30", "15.00", "15.30", "16.00", "16.30", "17.00", "17.30", "18.00"];

function nextDays() {
  const out: { key: string; day: string; date: string }[] = [];
  const d = new Date();
  while (out.length < 6) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    out.push({ key: d.toISOString().slice(0, 10), day: d.toLocaleDateString("tr-TR", { weekday: "short" }), date: d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) });
  }
  return out;
}

export function Booking() {
  const [step, setStep] = useState(0);
  const [dept, setDept] = useState<string>("");
  const [doc, setDoc] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [f, setF] = useState({ name: "", phone: "" });
  const [days, setDays] = useState<ReturnType<typeof nextDays>>([]);
  const docs = doctors.filter((d) => !dept || d.dept.includes(dept));

  useEffect(() => {
    setDays(nextDays());
    const on = (e: Event) => {
      setDept((e as CustomEvent<string>).detail);
      setDoc("");
      setStep(1);
    };
    window.addEventListener("vl:book", on);
    return () => window.removeEventListener("vl:book", on);
  }, []);

  const steps = ["Bölüm", "Hekim", "Gün ve saat", "İletişim"];
  const can = [!!dept, !!doc, !!day && !!time, f.name.trim().length > 2 && f.phone.replace(/\D/g, "").length >= 10][step];
  const dayLabel = days.find((d) => d.key === day);
  const docObj = doctors.find((d) => d.id === doc);
  const msg = `Merhaba ${site.short}, online randevu talebi:\n\nBölüm: ${dept ? deptOf(dept).title : ""}\nHekim: ${docObj ? `${docObj.title} ${docObj.name}` : "Fark etmez"}\nTarih: ${dayLabel ? `${dayLabel.day} ${dayLabel.date}` : ""} · ${time}\n\nAd Soyad: ${f.name}\nTelefon: ${f.phone}`;
  const chip = (on: boolean) => `rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${on ? "border-petrol bg-petrol text-alabaster shadow-lg shadow-petrol/20" : "border-petrol/10 bg-white hover:border-petrol/40"}`;

  return (
    <section id="randevu" className="scroll-mt-24 bg-stone px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 text-center">
          <Eyebrow><span className="mx-auto">Online randevu</span></Eyebrow>
          <Lines className={`${H2} mx-auto`} lines={["Dört adımda", <span key="a" className="text-petrol">randevu talebi.</span>]} />
          <p className="mx-auto mt-4 max-w-lg text-[16px] text-mute">Talebiniz koordinatörümüze iletilir; uygunluk teyidi için sizi arıyoruz.</p>
        </div>
        <div className="rounded-[2rem] bg-white p-6 lift sm:p-10">
          {/* Adımlar */}
          <ol className="mb-8 grid grid-cols-4 gap-2">
            {steps.map((s, i) => (
              <li key={s}>
                <button onClick={() => i < step && setStep(i)} disabled={i > step} className="w-full text-left">
                  <span className="block h-1 overflow-hidden rounded-full bg-stone">
                    <motion.span className="block h-full bg-petrol" initial={false} animate={{ width: i < step ? "100%" : i === step ? "50%" : "0%" }} transition={{ duration: 0.5, ease }} />
                  </span>
                  <span className={`mt-2 block text-[12.5px] font-medium sm:text-[13.5px] ${i <= step ? "text-petrol" : "text-mute"}`}>{i + 1}. {s}</span>
                </button>
              </li>
            ))}
          </ol>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease }} className="min-h-[300px]">
              {step === 0 && (
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {depts.map((d) => (
                    <button key={d.slug} onClick={() => { setDept(d.slug); setDoc(""); }} className={chip(dept === d.slug)}>
                      <span className="font-display text-lg">{d.icon}</span>
                      <span className="mt-1 block text-[14.5px] font-medium leading-snug">{d.title}</span>
                    </button>
                  ))}
                </div>
              )}
              {step === 1 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {docs.map((d) => (
                    <button key={d.id} onClick={() => setDoc(d.id)} className={`${chip(doc === d.id)} flex items-center gap-4`}>
                      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display ${doc === d.id ? "bg-bronze-soft text-petrol" : "bg-aqua text-petrol"}`}>{initials(d.name)}</span>
                      <span>
                        <span className="block text-[15.5px] font-medium">{d.title} {d.name}</span>
                        <span className={`block text-[12.5px] ${doc === d.id ? "text-alabaster/75" : "text-mute"}`}>{d.days} · {d.langs}</span>
                      </span>
                    </button>
                  ))}
                  <button onClick={() => setDoc("farketmez")} className={chip(doc === "farketmez")}>
                    <span className="block text-[15.5px] font-medium">Fark etmez</span>
                    <span className={`block text-[12.5px] ${doc === "farketmez" ? "text-alabaster/75" : "text-mute"}`}>İlk uygun hekim</span>
                  </button>
                </div>
              )}
              {step === 2 && (
                <div>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {days.map((d) => (
                      <button key={d.key} onClick={() => setDay(d.key)} className={`${chip(day === d.key)} text-center`}>
                        <span className="block text-[12px] uppercase tracking-wider opacity-70">{d.day}</span>
                        <span className="mt-0.5 block font-display text-[1.25rem]">{d.date}</span>
                      </button>
                    ))}
                  </div>
                  <p className="label mt-7 text-[10.5px] text-bronze">Tercih ettiğiniz saat</p>
                  <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
                    {TIMES.map((t) => <button key={t} onClick={() => setTime(t)} className={`${chip(time === t)} py-2.5 text-center text-[14px]`}>{t}</button>)}
                  </div>
                  <p className="mt-4 text-[13px] text-mute">Seçtiğiniz saat bir taleptir; koordinatörümüz uygunluğu teyit etmek için sizi arar.</p>
                </div>
              )}
              {step === 3 && (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-3">
                    <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Ad soyad" autoComplete="name" aria-label="Ad soyad" className="h-14 w-full rounded-2xl border border-petrol/15 bg-alabaster px-5 text-[16px] outline-none focus:border-petrol" />
                    <input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="Telefon" type="tel" inputMode="tel" autoComplete="tel" aria-label="Telefon" className="h-14 w-full rounded-2xl border border-petrol/15 bg-alabaster px-5 text-[16px] outline-none focus:border-petrol" />
                    <p className="text-[12.5px] leading-relaxed text-mute">Bilgileriniz yalnızca randevu teyidi için kullanılır. <Link href="/kvkk" className="underline">Aydınlatma metni</Link></p>
                  </div>
                  <div className="rounded-2xl bg-aqua-2 p-5">
                    <p className="label text-[10px] text-bronze">Özet</p>
                    <dl className="mt-3 space-y-2 text-[14.5px]">
                      <div className="flex justify-between gap-4"><dt className="text-mute">Bölüm</dt><dd className="text-right font-medium">{dept && deptOf(dept).title}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="text-mute">Hekim</dt><dd className="text-right font-medium">{docObj ? `${docObj.title} ${docObj.name}` : "Fark etmez"}</dd></div>
                      <div className="flex justify-between gap-4"><dt className="text-mute">Tarih</dt><dd className="text-right font-medium">{dayLabel?.day} {dayLabel?.date} · {time}</dd></div>
                    </dl>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-petrol/10 pt-6">
            <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="h-12 rounded-full px-5 text-[14px] font-medium text-mute disabled:opacity-0">← Geri</button>
            {step < 3 ? (
              <button onClick={() => can && setStep((s) => s + 1)} disabled={!can} className="h-12 rounded-full bg-petrol px-7 text-[14px] font-medium text-alabaster transition disabled:cursor-not-allowed disabled:opacity-40">Devam et</button>
            ) : (
              <a href={can ? whatsappUrl(msg) : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!can} className={`inline-flex h-12 items-center gap-2 rounded-full bg-petrol px-7 text-[14px] font-medium text-alabaster ${can ? "" : "pointer-events-none opacity-40"}`}><WaIcon className="h-4 w-4" /> Talebi gönder</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── SSS ───────── */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Sık sorulanlar</Eyebrow>
          <Lines className={H2} lines={["Aklınızdaki", <span key="a" className="text-petrol">sorular.</span>]} />
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-petrol/10">
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center gap-4 py-6 text-left">
                  <span className="flex-1 font-display text-[1.3rem] leading-snug sm:text-[1.45rem]">{f.q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all ${on ? "rotate-45 border-petrol bg-petrol text-alabaster" : "border-petrol/20 text-petrol"}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                      <p className="pb-6 pr-12 text-[16px] leading-relaxed text-mute">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── İletişim şeridi ───────── */
export function ContactBand() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[2.5rem]">
        <Image src="/img/ankara.jpg" alt="Ankara Kalesi ve şehir manzarası" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/90 to-alabaster/20" />
        <div className="relative mx-auto grid max-w-[1260px] gap-10 px-6 py-20 sm:px-12 lg:grid-cols-2 lg:py-28">
          <div>
            <Eyebrow>{site.district}, {site.city}</Eyebrow>
            <Lines className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.03]" lines={["Kavaklıdere'de,", <span key="a" className="text-petrol">sizi bekliyoruz.</span>]} />
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-mute">{site.address}. {site.parking}.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic><Link href="/#randevu" className="inline-flex h-14 items-center rounded-full bg-petrol px-8 text-[15px] font-medium text-alabaster">Online randevu</Link></Magnetic>
              <a href={site.phoneHref} className="inline-flex h-14 items-center rounded-full border border-petrol/25 px-8 text-[15px] font-medium text-petrol">{site.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
