/**
 * POLİKLİNİK VERİLERİ — tasarım taslağıdır.
 * Poliklinik adı, hekimler, adres ve iletişim bilgileri kurgusaldır.
 */
export const site = {
  name: "Vela",
  full: "Vela Ağız ve Diş Sağlığı Polikliniği",
  short: "Vela Poliklinik",
  city: "Ankara",
  district: "Çankaya",
  address: "Tunalı Hilmi Caddesi No: 92, Kavaklıdere, Çankaya / Ankara",
  phoneDisplay: "+90 543 944 83 29",
  phoneHref: "tel:+905439448329",
  whatsapp: "905439448329",
  email: "randevu@velapoliklinik.com.tr",
  hours: "Pazartesi – Cumartesi · 08.30 – 20.00",
  parking: "Vale ve kapalı otopark",
  site: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://vela-poliklinik.vercel.app",
};

export const nav = [
  { href: "/#bolumler", label: "Bölümler" },
  { href: "/#eslestir", label: "Hekim Bul" },
  { href: "/#klinik-turu", label: "Klinik Turu" },
  { href: "/#hekimler", label: "Hekimler" },
  { href: "/#randevu", label: "Randevu" },
  { href: "/iletisim", label: "İletişim" },
];

export function whatsappUrl(text?: string) {
  const t = text || `Merhaba, ${site.full} web sitesi üzerinden yazıyorum. Randevu almak istiyorum.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t)}`;
}

export const disclaimer =
  "Bu sitedeki bilgiler genel bilgilendirme amaçlıdır; muayene ve hekim değerlendirmesinin yerini tutmaz. Tedavi planı ve süreleri kişiye göre değişir.";

export type Doctor = { id: string; name: string; title: string; dept: string[]; langs: string; days: string; photo: string };
export const doctors: Doctor[] = [
  { id: "deniz", name: "Deniz Aksoy", title: "Dr. Dt.", dept: ["cerrahi"], langs: "TR · EN", days: "Pzt · Çar · Cum", photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80" },
  { id: "elif", name: "Elif Tan", title: "Uzm. Dt.", dept: ["ortodonti"], langs: "TR · EN", days: "Sal · Per · Cmt", photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80" },
  { id: "can", name: "Can Özer", title: "Uzm. Dt.", dept: ["pedodonti"], langs: "TR", days: "Pzt – Cum", photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=500&q=80" },
  { id: "seda", name: "Seda Karan", title: "Dr. Dt.", dept: ["periodontoloji", "radyoloji"], langs: "TR · DE", days: "Pzt · Sal · Per", photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80" },
  { id: "mert", name: "Mert Uysal", title: "Uzm. Dt.", dept: ["endodonti", "restoratif"], langs: "TR · EN", days: "Sal – Cmt", photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80" },
  { id: "aylin", name: "Aylin Sezer", title: "Dr. Dt.", dept: ["protetik", "restoratif"], langs: "TR · EN · FR", days: "Pzt · Çar · Cmt", photo: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=500&q=80" },
];

export type Dept = { slug: string; title: string; short: string; icon: string; image: string; lead: string; signs: string[]; treatments: string[] };
export const depts: Dept[] = [
  { slug: "cerrahi", title: "Ağız, Diş ve Çene Cerrahisi", short: "İmplant, yirmilik diş, kemik ogmentasyonu ve çene eklemi.", icon: "◬", image: "/img/cerrahi.jpg", lead: "Cerrahi işlemler, steril cerrahi ünitemizde ve 3B tomografi planlamasıyla yapılır. İşlem öncesinde her adım size ayrıntılı olarak anlatılır.", signs: ["Eksik diş", "Gömülü veya ağrıyan yirmilik diş", "Çenede şişlik veya kist", "Çene ekleminde ağrı ve tıklama"], treatments: ["Dental implant", "Gömülü diş çekimi", "Kemik ve sinüs ogmentasyonu", "Çene eklemi tedavileri"] },
  { slug: "ortodonti", title: "Ortodonti", short: "Şeffaf plak, braket tedavisi ve çene ilişkisi düzenlemeleri.", icon: "≋", image: "/img/tarama.jpg", lead: "Dijital tarama ve 3B planlama ile dişlerinizin adım adım nasıl hareket edeceğini tedavi başlamadan görebilirsiniz.", signs: ["Çapraşık dişler", "Diş aralıkları", "Kapanış bozukluğu", "Çocuklarda çene gelişim sorunları"], treatments: ["Şeffaf plak", "Seramik braket", "Çocuklarda erken ortodonti", "Pekiştirme tedavisi"] },
  { slug: "pedodonti", title: "Pedodonti", short: "Çocuklara özel, oyun odalı ve korkusuz diş hekimliği.", icon: "✿", image: "/img/cocuk.jpg", lead: "Çocuk diş hekimliği bölümümüzde ilk ziyaret bir tanışma ziyaretidir. Amacımız çocuğunuzun diş hekimine güvenle gelmesini sağlamaktır.", signs: ["İlk diş muayenesi", "Süt dişi çürükleri", "Diş travmaları", "Parmak emme alışkanlığı"], treatments: ["Fissür örtücü", "Flor uygulaması", "Süt dişi tedavileri", "Yer tutucular"] },
  { slug: "periodontoloji", title: "Periodontoloji", short: "Diş eti hastalıkları, kanama, çekilme ve profesyonel temizlik.", icon: "◠", image: "/img/hijyen.jpg", lead: "Diş eti sağlığı, hem dişlerinizin hem de implant ve kaplamaların ömrünü doğrudan etkiler.", signs: ["Fırçalarken diş eti kanaması", "Diş eti çekilmesi", "Ağız kokusu", "Dişlerde sallanma"], treatments: ["Diş taşı temizliği", "Kök yüzeyi düzleştirme", "Diş eti grefti", "Periimplantitis tedavisi"] },
  { slug: "endodonti", title: "Endodonti", short: "Mikroskop destekli kanal tedavisi ve diş ağrısı yönetimi.", icon: "⌇", image: "/img/goruntuleme.jpg", lead: "Kanal tedavisi, ağrıyan veya enfekte dişi korumanın en etkili yoludur. Dental mikroskop ile kanallar büyütülerek tedavi edilir.", signs: ["Sıcak ve soğuğa uzun süren hassasiyet", "Gece başlayan diş ağrısı", "Dişte renk değişimi", "Diş etinde şişlik veya fistül"], treatments: ["Kanal tedavisi", "Kanal tedavisi yenilemesi", "Kök ucu cerrahisi", "Travmalı diş tedavisi"] },
  { slug: "protetik", title: "Protetik Diş Tedavisi", short: "Zirkonyum, köprü, implant üstü protez ve tam ağız rehabilitasyonu.", icon: "▣", image: "/img/rontgen.jpg", lead: "Eksik veya ileri derecede hasarlı dişlerin işlev ve estetiğini dijital ölçü ve laboratuvar iş birliğiyle yeniden kazandırırız.", signs: ["Eksik dişler", "Kırık veya aşınmış dişler", "Eski kaplamaların yenilenmesi", "Çiğneme güçlüğü"], treatments: ["Zirkonyum kaplama", "İmplant üstü protez", "Köprü", "Tam ağız rehabilitasyonu"] },
  { slug: "restoratif", title: "Restoratif ve Estetik", short: "Estetik dolgu, lamina, beyazlatma ve gülüş tasarımı.", icon: "✦", image: "/img/vip.jpg", lead: "Doğal görünümü koruyarak dişlerin rengini, formunu ve bütünlüğünü en az müdahale ile düzenleriz.", signs: ["Çürük veya kırık dişler", "Renk değişimleri", "Form bozuklukları", "Gülüşten memnuniyetsizlik"], treatments: ["Estetik dolgu", "Porselen lamina", "Diş beyazlatma", "Dijital gülüş tasarımı"] },
  { slug: "radyoloji", title: "Ağız ve Çene Radyolojisi", short: "Panoramik röntgen ve 3B tomografi ile ayrıntılı teşhis.", icon: "◎", image: "/img/panoramik.jpg", lead: "Doğru tedavi doğru teşhisle başlar. Düşük dozlu dijital görüntüleme sistemleriyle ayrıntılı değerlendirme yapılır.", signs: ["İmplant öncesi planlama", "Gömülü diş tespiti", "Çene kemiğinde lezyon şüphesi", "Kapsamlı ağız muayenesi"], treatments: ["Panoramik röntgen", "3B konik ışınlı tomografi", "Dijital periapikal röntgen", "Raporlama"] },
];

/** Şikâyet → bölüm eşleştirici */
export const complaints: { id: string; t: string; dept: string[]; note: string }[] = [
  { id: "agri", t: "Dişim ağrıyor, sıcak-soğuğa hassas", dept: ["endodonti"], note: "Uzun süren hassasiyet ve gece ağrısı çoğunlukla kanal tedavisi değerlendirmesi gerektirir." },
  { id: "kanama", t: "Diş etim kanıyor", dept: ["periodontoloji"], note: "Fırçalarken kanama, diş eti iltihabının en sık belirtisidir; erken tedavi edilebilir." },
  { id: "eksik", t: "Eksik dişim var", dept: ["cerrahi", "protetik"], note: "İmplant veya köprü seçenekleri cerrahi ve protetik hekimlerin ortak planlamasıyla belirlenir." },
  { id: "cocuk", t: "Çocuğumun ilk muayenesi", dept: ["pedodonti"], note: "İlk diş muayenesi için ilk dişin çıkması ile bir yaş arası önerilir." },
  { id: "caprasik", t: "Dişlerim çapraşık", dept: ["ortodonti"], note: "Dijital tarama ile şeffaf plak veya braket seçenekleri değerlendirilir." },
  { id: "estetik", t: "Gülüşümü değiştirmek istiyorum", dept: ["restoratif", "protetik"], note: "Renk ve form değişiklikleri için en az müdahaleli yöntemden başlanır." },
  { id: "yirmilik", t: "Yirmilik dişim ağrıyor", dept: ["cerrahi", "radyoloji"], note: "Panoramik röntgen veya tomografi ile dişin konumu değerlendirilir." },
  { id: "kontrol", t: "Kontrol ve temizlik", dept: ["periodontoloji", "restoratif"], note: "Altı ayda bir kontrol ve profesyonel temizlik önerilir." },
];

/** Klinik turu — kat planındaki odalar */
export const rooms: { id: string; t: string; d: string; img: string; items: string[]; x: number; y: number; w: number; h: number }[] = [
  { id: "karsilama", t: "Karşılama", d: "Kişisel hasta koordinatörünüzün sizi karşıladığı, sakin ve ferah giriş alanı.", img: "/img/resepsiyon.jpg", items: ["Kişisel koordinatör", "Dijital kayıt", "Vale hizmeti"], x: 20, y: 300, w: 230, h: 140 },
  { id: "lounge", t: "VIP Lounge", d: "Tedavi öncesi ve sonrası dinlenebileceğiniz, ikram sunulan özel bekleme salonu.", img: "/img/lounge.jpg", items: ["Ayrı bekleme alanı", "İkram köşesi", "Çalışma masası ve Wi-Fi"], x: 20, y: 20, w: 230, h: 260 },
  { id: "goruntuleme", t: "3B Görüntüleme", d: "Panoramik röntgen ve konik ışınlı tomografi ile düşük dozlu dijital görüntüleme.", img: "/img/goruntuleme.jpg", items: ["3B tomografi", "Panoramik röntgen", "Ağız içi tarayıcı"], x: 270, y: 20, w: 170, h: 130 },
  { id: "cerrahi", t: "Cerrahi Ünitesi", d: "İmplant ve cerrahi işlemler için ayrı havalandırmalı steril ünite.", img: "/img/cerrahi.jpg", items: ["Steril cerrahi oda", "Fizyodispenser", "Hasta izleme monitörü"], x: 460, y: 20, w: 320, h: 190 },
  { id: "tedavi", t: "Tedavi Odaları", d: "Gürültü önleyici kulaklık, tavan ekranı ve battaniye ile konforlu tedavi odaları.", img: "/img/koridor.jpg", items: ["Dental mikroskop", "Tavan ekranı", "Sessiz tedavi kiti"], x: 270, y: 170, w: 170, h: 270 },
  { id: "cocuk", t: "Çocuk Odası", d: "Oyun köşesi ve çocuklara özel tedavi ünitesiyle korkusuz bir ilk deneyim.", img: "/img/cocuk.jpg", items: ["Oyun köşesi", "Çocuk ünitesi", "Ödül sistemi"], x: 460, y: 230, w: 150, h: 210 },
  { id: "lab", t: "Dijital Laboratuvar", d: "Dijital ölçülerin işlendiği, renk uyumunun birlikte kontrol edildiği laboratuvar alanı.", img: "/img/tarama.jpg", items: ["CAD/CAM tasarım", "Renk ölçüm cihazı", "Prova alanı"], x: 630, y: 230, w: 150, h: 120 },
  { id: "steril", t: "Sterilizasyon", d: "Her hasta için paketlenen ve izlenebilir şekilde kaydedilen sterilizasyon zinciri.", img: "/img/hijyen.jpg", items: ["Sınıf B otoklav", "Paketleme ve etiketleme", "Kayıt sistemi"], x: 630, y: 370, w: 150, h: 70 },
];

export const vip = [
  { t: "Vale ve otopark", d: "Girişte aracınız teslim alınır." },
  { t: "Kişisel koordinatör", d: "Randevudan kontrole kadar tek muhatap." },
  { t: "Lounge ve ikram", d: "Beklemeden önce sakin bir mola." },
  { t: "Sessiz tedavi", d: "Gürültü önleyici kulaklık ve battaniye." },
  { t: "Sonrası takip", d: "Ertesi gün koordinatörünüz sizi arar." },
];

export const faqs = [
  { q: "Hangi bölüme başvuracağımı bilmiyorum, ne yapmalıyım?", a: "Sitedeki hekim bul aracını kullanabilir veya genel muayene randevusu alabilirsiniz. Muayene sonrasında gerekirse ilgili uzman hekime yönlendirilirsiniz." },
  { q: "Birden fazla hekim gerektiren tedaviler nasıl planlanıyor?", a: "İmplant ve tam ağız rehabilitasyonu gibi tedavilerde cerrahi, protetik ve gerektiğinde ortodonti hekimleri planı birlikte hazırlar; size tek bir yazılı plan sunulur." },
  { q: "Özel sağlık sigortası ile çalışıyor musunuz?", a: "Anlaşmalı kurumlar ve sigorta kapsamı hakkında güncel bilgi için randevu öncesinde koordinatörlerimizle görüşebilirsiniz." },
  { q: "Çocuğum diş hekiminden korkuyor, ne önerirsiniz?", a: "İlk ziyareti bir tanışma ziyareti olarak planlıyoruz. Çocuk odamızda oyunla başlayan bu görüşmede tedavi yapılmaz; amaç güven oluşturmaktır." },
  { q: "Randevuma geç kalırsam ne olur?", a: "Koordinatörünüze haber vermeniz yeterlidir; hekimin programına göre randevunuz yeniden düzenlenir." },
];
