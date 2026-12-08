"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/lib/data";
import { ease, Magnetic } from "./motion";

const FLOW = [
  { t: "09.40", d: "Vale ve karşılama" },
  { t: "09.45", d: "Lounge'da kısa mola" },
  { t: "10.00", d: "Tedavi odası" },
  { t: "Ertesi gün", d: "Koordinatör araması" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const cy = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-32 lg:pt-44" aria-labelledby="hero-title">
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label flex items-center gap-3 text-bronze"><span className="h-px w-10 bg-bronze" />{site.district} · {site.city}</p>
          <h1 id="hero-title" className="mt-7 font-display text-[clamp(3rem,5.8vw,5.8rem)] leading-[1.02] tracking-[-0.01em]">
            Sekiz uzmanlık,
            <br />
            tek bir <span className="relative inline-block text-petrol">
              ayrıcalık.
              <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.5, ease }} className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-bronze/70" />
            </span>
          </h1>
          <p className="mt-7 max-w-md text-[17.5px] leading-relaxed text-mute">
            Cerrahiden çocuk diş hekimliğine sekiz bölüm, tek çatı altında. Kişisel koordinatörünüz randevudan kontrole kadar yanınızda; tedaviler ileri görüntüleme ve dijital planlamayla yapılır.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/#randevu" className="group inline-flex h-14 items-center gap-3 rounded-full bg-petrol pl-7 pr-2 text-[15px] font-medium tracking-wide text-alabaster transition-colors hover:bg-petrol-2">
                Online randevu
                <span className="grid h-10 w-10 place-items-center rounded-full bg-bronze-soft text-petrol transition-transform duration-500 group-hover:rotate-45">↗</span>
              </Link>
            </Magnetic>
            <Link href="/#eslestir" className="inline-flex h-14 items-center rounded-full border border-petrol/25 px-7 text-[15px] font-medium text-petrol transition-colors hover:border-petrol">Bana uygun hekimi bul</Link>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 border-t border-petrol/10 pt-6">
            {[
              { k: "8", v: "uzmanlık bölümü" },
              { k: "6", v: "hekim" },
              { k: "3B", v: "görüntüleme" },
            ].map((f) => (
              <div key={f.v}>
                <dt className="font-display text-[2.4rem] leading-none text-petrol">{f.k}</dt>
                <dd className="mt-1.5 text-[13px] text-mute">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-7">
          <motion.div initial={{ clipPath: "inset(8% 8% 8% 8% round 2rem)", opacity: 0 }} animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)", opacity: 1 }} transition={{ duration: 1.4, ease }} className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] lift">
            <motion.div style={{ y }} className="absolute inset-[-6%_0]">
              <Image src="/img/lounge.jpg" alt="Beyaz mermer zeminli, ferah VIP bekleme salonu" fill priority sizes="(min-width:1024px) 56vw, 100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-petrol/35 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 font-display text-[1.5rem] text-alabaster">VIP Lounge</p>
          </motion.div>

          <motion.div style={{ y: cy }} className="absolute -bottom-10 -left-4 w-[270px] sm:-left-12 sm:w-[300px]">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6, ease }} className="rounded-[1.5rem] bg-alabaster p-6 lift ring-1 ring-petrol/5">
              <p className="label text-[10px] text-bronze">Ziyaretinizin akışı</p>
              <ol className="relative mt-4 space-y-3.5 border-l border-bronze/30 pl-5">
                {FLOW.map((f, i) => (
                  <motion.li key={f.t} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.15, ease }} className="relative">
                    <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-alabaster bg-bronze" />
                    <p className="text-[12px] font-semibold text-petrol">{f.t}</p>
                    <p className="text-[14px] text-ink/80">{f.d}</p>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.9, ease }} className="absolute -right-2 -top-6 grid h-28 w-28 place-items-center rounded-full bg-petrol text-center text-alabaster shadow-2xl sm:-right-6">
            <span>
              <span className="block font-display text-[1.5rem] leading-none">Kişisel</span>
              <span className="mt-1 block text-[10.5px] uppercase tracking-[0.18em] text-bronze-soft">koordinatör</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
