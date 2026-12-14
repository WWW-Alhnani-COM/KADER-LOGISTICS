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

function ContactGlyph({ type }: { type: "whatsapp" | "phone" | "mail" }): React.JSX.Element {
  if (type === "whatsapp") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.2 21.7h-.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.5 4.7Zm5.4-7.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.6-1-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.5s1.1 2.8 1.3 3c.2.2 2.2 3.3 5.3 4.6.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.5-.3Z"/></svg>;
  }
  if (type === "phone") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z"/></svg>;
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
}

export default async function ContactPage(): Promise<React.JSX.Element> {
  const locale = await getLocale();
  const channels = [
    { type: "whatsapp" as const, label: "واتساب", detail: "+966 554 605 420", href: "https://wa.me/966554605420", note: locale === "en" ? "Chat with our team" : "راسل فريقنا مباشرة", tone: "bg-[#25D366]/10 text-[#168747]" },
    { type: "phone" as const, label: "اتصل بنا", detail: "+966 562 283 211", href: "tel:+966562283211", note: locale === "en" ? "Speak to our team" : "تحدث مع فريقنا", tone: "bg-kader-blue/10 text-kader-blue" },
    { type: "mail" as const, label: "البريد الإلكتروني", detail: "info@nwaqil.com", href: "mailto:info@nwaqil.com", note: locale === "en" ? "Send us your inquiry" : "أرسل استفسارك عبر البريد", tone: "bg-kader-yellow/20 text-kader-navy" },
  ];
  return (
    <>
      <PageIntro contactPattern eyebrow={t(locale, "تواصل معنا")} title={t(locale, "ابدأ بمشاركة تفاصيل احتياجك.")} description={t(locale, "تواصل مباشرة مع فريق نواقل الإمداد عبر القنوات الرسمية التالية.")} />
      <section className="container-shell grid gap-8 py-14 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-kader-blue">{locale === "en" ? "We are here to help" : "نحن هنا للمساعدة"}</p>
            <h2 className="mt-2 text-2xl font-extrabold text-kader-navy sm:text-3xl">{t(locale, "قنوات التواصل")}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">{locale === "en" ? "Choose the channel that works best for you. Our team will help you explore the right shipping option." : "اختر وسيلة التواصل الأنسب لك، وسيساعدك فريقنا في استكشاف خيار الشحن الملائم."}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((channel) => (
              <a key={channel.type} href={channel.href} className="group flex min-h-36 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_28px_rgba(16,36,58,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-kader-yellow hover:shadow-[0_16px_36px_rgba(16,36,58,0.1)]">
                <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${channel.tone}`}><ContactGlyph type={channel.type} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-slate-500">{t(locale, channel.label)}</span>
                  <span dir="ltr" className="mt-1 block break-all text-sm font-extrabold text-kader-navy">{channel.detail}</span>
                  <span className="mt-2 block text-xs text-slate-400">{channel.note}</span>
                </span>
                <span aria-hidden="true" className="self-start text-lg text-slate-300 transition-colors group-hover:text-kader-yellow">↗</span>
              </a>
            ))}
          </div>
        </div>
        <aside className="relative isolate flex flex-col justify-between overflow-hidden rounded-3xl bg-kader-navy p-7 text-white shadow-[0_20px_50px_rgba(16,36,58,0.18)] sm:p-9">
          <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-56 rounded-full border-[28px] border-white/[0.045]" />
          <div>
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold tracking-wide text-kader-yellow">{locale === "en" ? "REQUEST A QUOTE" : "اطلب عرض سعر"}</span>
            <h2 className="mt-6 text-2xl font-extrabold leading-snug">{t(locale, "هل ترغب في طلب خدمة؟")}</h2>
            <p className="mt-4 text-sm leading-8 text-white/70">{t(locale, "يمكنك تجهيز تفاصيل الشحنة في نموذج طلب عرض السعر. النموذج لا يرسل البيانات تلقائيًا حتى تفعيل قناة الإرسال الرسمية.")}</p>
          </div>
          <Link className="mt-9 inline-flex min-h-12 w-fit items-center gap-3 rounded-xl bg-kader-yellow px-5 text-sm font-extrabold text-kader-navy transition-transform hover:-translate-y-0.5" href="/quote">
            {t(locale, "الانتقال إلى نموذج الطلب")} <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </section>
    </>
  );
}
