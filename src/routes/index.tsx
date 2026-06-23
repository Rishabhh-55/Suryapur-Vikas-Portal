import { createFileRoute } from "@tanstack/react-router";
import heroLeader from "@/assets/hero-leader.jpg";
import {
  GraduationCap,
  Wheat,
  Route as RoadIcon,
  Building2,
  Newspaper,
  IdCard,
  ArrowUpRight,
  Phone,
  MapPin,
  Sprout,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "सूर्यपुरा ग्राम विकास पोर्टल — आदर्श गाँव की डिजिटल पहचान" },
      {
        name: "description",
        content:
          "सूर्यपुरा ग्राम पंचायत का आधिकारिक पोर्टल — शिक्षा, कृषि, सड़क, पंचायत सेवाएँ, स्थानीय समाचार और डिजिटल पहचान एक ही जगह।",
      },
      { property: "og:title", content: "सूर्यपुरा ग्राम विकास पोर्टल" },
      {
        property: "og:description",
        content: "गाँव की प्रगति, पारदर्शिता और सेवाएँ — एक डिजिटल मंच पर।",
      },
      { property: "og:image", content: heroLeader },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const stats = [
  { label: "कुल जनसंख्या", value: "8,420" },
  { label: "पक्की सड़कें", value: "92%" },
  { label: "साक्षरता दर", value: "87%" },
  { label: "सौर ऊर्जा घर", value: "1,240" },
];

const services = [
  {
    icon: GraduationCap,
    title: "शिक्षा",
    desc: "स्मार्ट क्लासरूम, छात्रवृत्ति और डिजिटल पुस्तकालय की सुविधा।",
    tag: "12 विद्यालय",
  },
  {
    icon: Wheat,
    title: "किसान सेवाएँ",
    desc: "बीज, मिट्टी परीक्षण, मंडी भाव और PM-KISAN पंजीकरण।",
    tag: "2,100+ किसान",
  },
  {
    icon: RoadIcon,
    title: "सड़क व निर्माण",
    desc: "ग्रामीण सड़कें, नाली व्यवस्था और सार्वजनिक प्रकाश।",
    tag: "48 KM नेटवर्क",
  },
  {
    icon: Building2,
    title: "पंचायत सेवाएँ",
    desc: "जन्म, मृत्यु, निवास प्रमाण-पत्र और शिकायत निवारण।",
    tag: "ऑनलाइन आवेदन",
  },
  {
    icon: Newspaper,
    title: "स्थानीय समाचार",
    desc: "गाँव की घोषणाएँ, बैठक सूचना और सांस्कृतिक कार्यक्रम।",
    tag: "साप्ताहिक",
  },
  {
    icon: IdCard,
    title: "डिजिटल पहचान",
    desc: "आधार लिंक, परिवार ID और ई-केवाईसी सेवाएँ एक छत के नीचे।",
    tag: "सुरक्षित",
  },
];

const news = [
  {
    date: "20 जून 2026",
    title: "नई जल आपूर्ति परियोजना का शुभारंभ",
    excerpt: "हर घर तक 24 घंटे स्वच्छ जल पहुँचाने के लिए पाइपलाइन का काम पूरा।",
  },
  {
    date: "14 जून 2026",
    title: "खरीफ बीज वितरण शिविर",
    excerpt: "पंचायत भवन में 500 किसानों को मुफ्त उन्नत बीज वितरित किए गए।",
  },
  {
    date: "02 जून 2026",
    title: "बालिका शिक्षा छात्रवृत्ति",
    excerpt: "कक्षा 9–12 की छात्राओं के लिए ₹6,000 वार्षिक छात्रवृत्ति घोषित।",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background paper">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-warm text-primary-foreground shadow-soft">
              <Sprout className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-base font-bold leading-tight text-foreground sm:text-lg">
                सूर्यपुरा ग्राम विकास
              </span>
              <span className="block truncate text-[11px] uppercase tracking-widest text-muted-foreground">
                Suryapura · Official Portal
              </span>
            </span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#services" className="hover:text-foreground">सेवाएँ</a>
            <a href="#news" className="hover:text-foreground">समाचार</a>
            <a href="#identity" className="hover:text-foreground">पहचान</a>
            <a
              href="#contact"
              className="rounded-full bg-foreground px-4 py-2 text-background hover:opacity-90"
            >
              संपर्क करें
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-16 lg:pb-24">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              आदर्श ग्राम पंचायत · 2026
            </span>
            <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              हर गाँव एक <span className="text-primary">नई शुरुआत</span>,
              <br />
              हर नागरिक एक <span className="italic text-accent">पहचान</span>।
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              सूर्यपुरा ग्राम पंचायत का डिजिटल मंच — शिक्षा, कृषि, स्वास्थ्य और
              पंचायत सेवाएँ अब एक ही जगह। पारदर्शिता, सहभागिता और प्रगति का
              संकल्प।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lift transition hover:opacity-95"
              >
                सेवाएँ देखें <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#identity"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
              >
                डिजिटल पहचान बनाएँ
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-warm opacity-20 blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift">
              <img
                src={heroLeader}
                alt="सरपंच श्री रामनाथ चौधरी — सूर्यपुरा ग्राम पंचायत"
                width={1536}
                height={1024}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-border bg-background/95 p-4 shadow-lift backdrop-blur sm:left-8 sm:right-auto sm:max-w-xs">
              <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                सरपंच संदेश
              </div>
              <div className="mt-1 font-display text-lg font-bold text-foreground">
                श्री रामनाथ चौधरी
              </div>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">
                “गाँव की प्रगति में हर परिवार की भागीदारी ज़रूरी है।”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="border-t border-border/60 bg-sand/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                ग्राम सेवाएँ
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
                एक पोर्टल, अनेक सुविधाएँ
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              पंचायत द्वारा संचालित प्रमुख विभाग और नागरिक सेवाएँ — सभी एक ही
              जगह, सरल और सुरक्षित।
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, desc, tag }) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  विस्तार से जानें
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                स्थानीय समाचार
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
                गाँव की ताज़ा ख़बरें
              </h2>
            </div>
            <a href="#" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              सभी देखें →
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {news.map((n) => (
              <article
                key={n.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:shadow-lift"
              >
                <time className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {n.date}
                </time>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground">
                  {n.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {n.excerpt}
                </p>
                <span className="mt-4 text-sm font-semibold text-primary">पढ़ें →</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL IDENTITY CTA */}
      <section id="identity" className="border-t border-border/60 bg-sand/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-leaf p-8 text-primary-foreground shadow-lift sm:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
                  <IdCard className="h-3.5 w-3.5" /> डिजिटल ग्राम पहचान
                </span>
                <h2 className="mt-4 font-display text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                  अपने परिवार की डिजिटल ID आज ही बनाएँ
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
                  एक QR कोड में आपके परिवार की पहचान, राशन, स्वास्थ्य और शिक्षा
                  की जानकारी — सुरक्षित और सरकारी मान्यता प्राप्त।
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-white"
                  >
                    अभी पंजीकरण करें <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    प्रक्रिया समझें
                  </a>
                </div>
              </div>

              <div className="relative rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/70">
                  <span>परिवार ID</span>
                  <span>2026</span>
                </div>
                <div className="mt-3 font-display text-2xl font-bold">
                  SP-08-2456-FAM
                </div>
                <div className="mt-1 text-sm text-white/80">श्री महेश कुमार · 5 सदस्य</div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="rounded-lg bg-white/10 p-3">
                    <div className="font-display text-lg font-bold">✓</div>
                    राशन
                  </div>
                  <div className="rounded-lg bg-white/10 p-3">
                    <div className="font-display text-lg font-bold">✓</div>
                    स्वास्थ्य
                  </div>
                  <div className="rounded-lg bg-white/10 p-3">
                    <div className="font-display text-lg font-bold">✓</div>
                    शिक्षा
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="border-t border-border/60 bg-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-warm text-primary-foreground">
                <Sprout className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold">सूर्यपुरा ग्राम पंचायत</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              आदर्श ग्राम विकास योजना के अंतर्गत संचालित आधिकारिक डिजिटल पोर्टल।
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            <div className="font-display text-base font-semibold text-foreground">कार्यालय</div>
            <p className="mt-3 flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              ग्राम पंचायत भवन, सूर्यपुरा, ज़िला नालंदा, बिहार — 803111
            </p>
            <p className="mt-2 flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              +91 98765 43210
            </p>
          </div>
          <div className="text-sm">
            <div className="font-display text-base font-semibold text-foreground">त्वरित लिंक</div>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li><a href="#services" className="hover:text-foreground">सेवाएँ</a></li>
              <li><a href="#news" className="hover:text-foreground">समाचार</a></li>
              <li><a href="#identity" className="hover:text-foreground">डिजिटल पहचान</a></li>
              <li><a href="#" className="hover:text-foreground">RTI / सूचना का अधिकार</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/60">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
            <span>© 2026 सूर्यपुरा ग्राम पंचायत · सर्वाधिकार सुरक्षित</span>
            <span>निर्मित — डिजिटल इंडिया पहल</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
