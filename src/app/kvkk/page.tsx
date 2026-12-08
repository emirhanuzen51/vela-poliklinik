import type { Metadata } from "next";
import { site } from "@/lib/data";
import { PageHero } from "@/components/page";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", alternates: { canonical: "/kvkk" } };

const sections = [
  { h: "Veri sorumlusu", p: `6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu ${site.full}'dir (${site.address}).` },
  { h: "İşlenen veriler", p: "Online randevu talebi sırasında ad soyad, telefon numarası, tercih edilen bölüm, hekim ve tarih bilgisi işlenir. Sağlık verileriniz yalnızca muayene ve tedavi sürecinde, mevzuattaki şartlar çerçevesinde işlenir." },
  { h: "Amaç ve hukuki sebep", p: "Veriler, randevunuzun planlanması ve teyidi amacıyla Kanun'un 5. ve 6. maddelerinde belirtilen şartlara dayanılarak işlenir." },
  { h: "Aktarım", p: "Randevu talebi sitede saklanmaz; tercihinize göre WhatsApp aracılığıyla iletilir. Bu hizmetin kendi gizlilik koşulları geçerlidir." },
  { h: "Haklarınız", p: `Kanun'un 11. maddesi kapsamındaki taleplerinizi ${site.email} adresine iletebilirsiniz.` },
];

export default function KvkkPage() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Ana sayfa" }, { href: "/kvkk", label: "KVKK" }]} kicker="Aydınlatma metni" title="Kişisel verilerin" accent="korunması." />
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          {sections.map((s, i) => (
            <div key={s.h} className="border-b border-petrol/10 py-7">
              <p className="label text-bronze">0{i + 1}</p>
              <h2 className="mt-2 font-display text-[1.7rem]">{s.h}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{s.p}</p>
            </div>
          ))}
          <p className="pt-6 text-[13px] text-mute">Bu metin bir taslaktır; yayına almadan önce polikliniğin gerçek veri işleme faaliyetlerine göre güncellenmelidir.</p>
        </div>
      </section>
    </>
  );
}
