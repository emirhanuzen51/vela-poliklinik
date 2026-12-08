import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] items-center px-5 pt-24 sm:px-8">
      <div className="mx-auto w-full max-w-[1320px]">
        <p className="label text-bronze">Hata 404</p>
        <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(3rem,7vw,6rem)] leading-[1.02]">Bu sayfa <span className="text-petrol">bulunamadı.</span></h1>
        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-mute">Aradığınız sayfa taşınmış olabilir. Ana sayfadan devam edebilir veya koordinatörlerimize ulaşabilirsiniz.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex h-14 items-center rounded-full bg-petrol px-8 font-medium text-alabaster">Ana sayfa</Link>
          <Link href="/iletisim" className="inline-flex h-14 items-center rounded-full border border-petrol/25 px-8 font-medium text-petrol">İletişim</Link>
        </div>
      </div>
    </section>
  );
}
