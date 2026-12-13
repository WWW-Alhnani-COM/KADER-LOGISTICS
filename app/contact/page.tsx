import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getLocale, t } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: t(locale, "تواصل معنا"),
    description: t(locale, "معلومات حول التواصل مع NAWQIL LOGISTICS وطلب دراسة خدمة الشحن."),
  };
}

function ContactSymbol({ type }: { type: "whatsapp" | "phone" | "email" }): React.JSX.Element {
  if (type === "whatsapp") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.2 21.7h-.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.5 4.7Z"/></svg>;
  }
  if (type === "phone") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z"/></svg>;
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
}

export default async function ContactPage(): Promise<React.JSX.Element> {
  const locale = await getLocale();
  const isArabic = locale === "ar";
  const channels = [
    {
      type: "whatsapp" as const,
      title: isArabic ? "واتساب" : "WhatsApp",
      detail: "+966 554 605 420",
      hint: isArabic ? "راسل فريقنا مباشرة" : "Message our team directly",
      href: "https://wa.me/966554605420",
      external: true,
    },
    {
      type: "phone" as const,
      title: isArabic ? "اتصال هاتفي" : "Phone",
      detail: "+966 562 283 211",
      hint: isArabic ? "تواصل معنا عبر الهاتف" : "Speak with our team",
      href: "tel:+966562283211",
      external: false,
    },
    {
      type: "email" as const,
      title: isArabic ? "البريد الإلكتروني" : "Email",
      detail: "info@nwaqil.com",
      hint: isArabic ? "للاستفسارات والمراسلات" : "For enquiries and correspondence",
      href: "mailto:info@nwaqil.com",
      external: false,
    },
  ];

  return (
    <>
      <PageIntro
        eyebrow={t(locale, "تواصل معنا")}
        title={t(locale, "ابدأ بمشاركة تفاصيل احتياجك.")}
        description={t(locale, "تواصل مباشرة مع فريق نواقل الإمداد عبر القنوات الرسمية التالية.")}
      />
      <section className="relative overflow-hidden bg-[#f5f7fa] py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 size-80 rounded-full bg-kader-yellow/10 blur-3xl" />
        <div className="container-shell relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <div className="mb-7">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-kader-blue">{isArabic ? "ابقَ على تواصل" : "LET'S CONNECT"}</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-kader-navy sm:text-4xl">{isArabic ? "نحن هنا لمساعدتك في خطوتك القادمة." : "We’re ready to help with your next move."}</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">{isArabic ? "اختر قناة التواصل الأنسب لك، وشاركنا نوع الشحنة والوجهة وأي تفاصيل تساعدنا على فهم احتياجك." : "Choose the channel that works best for you. Tell us about your shipment, destination and any details that will help us understand your requirements."}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {channels.map((channel) => (
                <a key={channel.type} href={channel.href} className="group flex min-h-36 items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(16,36,58,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-kader-yellow hover:shadow-[0_18px_38px_rgba(16,36,58,0.1)] sm:p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-kader-navy text-kader-yellow transition-colors group-hover:bg-kader-yellow group-hover:text-kader-navy"><ContactSymbol type={channel.type} /></span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-kader-navy">{channel.title}</span>
                    <span dir="ltr" className="mt-1 block break-all text-sm font-semibold text-kader-blue">{channel.detail}</span>
                    <span className="mt-2 block text-xs leading-5 text-slate-500">{channel.hint}</span>
                  </span>
                  <span aria-hidden="true" className="ms-auto shrink-0 text-lg text-kader-yellow">↗</span>
                </a>
              ))}
            </div>
          </div>
          <aside className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-kader-navy p-7 text-white shadow-[0_20px_50px_rgba(16,36,58,0.18)] sm:p-9">
            <div aria-hidden="true" className="absolute -end-12 -top-12 size-48 rounded-full border-[24px] border-white/5" />
            <div className="relative">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-kader-yellow text-kader-navy">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v12H8l-4 4V4Z"/><path d="M8 9h8M8 12h5"/></svg>
              </span>
              <h2 className="mt-6 text-2xl font-bold">{isArabic ? "هل لديك شحنة جاهزة للتخطيط؟" : "Ready to plan your shipment?"}</h2>
              <p className="mt-4 text-sm leading-8 text-slate-300">{isArabic ? "جهّز معلومات الشحنة والوجهة في نموذج طلب عرض السعر. النموذج حاليًا للمعاينة وتجهيز البيانات فقط، ولا يرسلها تلقائيًا." : "Prepare your shipment and destination details in our quote request form. The form is currently for preview only and does not submit your information."}</p>
            </div>
            <Link className="relative mt-8 inline-flex min-h-13 w-fit items-center justify-center gap-3 rounded-lg bg-kader-yellow px-6 py-3 text-sm font-extrabold text-kader-navy transition-colors hover:bg-[#ffd15c]" href="/quote">
              {isArabic ? "ابدأ طلب عرض سعر" : "Start a quote request"}
              <span aria-hidden="true">{isArabic ? "←" : "→"}</span>
            </Link>
            <p className="relative mt-6 border-t border-white/10 pt-5 text-xs leading-6 text-slate-400">{isArabic ? "نراجع تفاصيل كل شحنة بحسب نوعها ووجهتها ومتطلباتها." : "Every shipment is reviewed according to its type, destination and requirements."}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
