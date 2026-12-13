"use client";

import { useState } from "react";
import { isValidEmail } from "@/lib/email-validation";
import { t, type Locale } from "@/lib/messages";

type QuoteValues = {
  customerType: "individual" | "business";
  service: string;
  cargo: string;
  origin: string;
  destination: string;
  name: string;
  email: string;
  phone: string;
};

const initialValues: QuoteValues = { customerType: "individual", service: "", cargo: "", origin: "", destination: "", name: "", email: "", phone: "" };
const inputClass = "mt-2 min-h-12 w-full border border-slate-300 bg-white px-4 text-sm text-kader-ink outline-none transition focus:border-kader-blue";

export function QuoteRequestForm({ locale }: { locale: Locale }): React.JSX.Element {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<QuoteValues>(initialValues);
  const [notice, setNotice] = useState("");

  function update<K extends keyof QuoteValues>(key: K, value: QuoteValues[K]): void {
    setValues((current) => ({ ...current, [key]: value }));
    setNotice("");
  }

  function next(): void {
    if (step === 1 && (!values.service || !values.cargo.trim() || !values.origin.trim() || !values.destination.trim())) {
      setNotice(t(locale, "أكمل نوع الخدمة ووصف الشحنة وموقعي الانطلاق والوصول."));
      return;
    }
    if (step === 2 && (!values.name.trim() || !values.email.trim() || !isValidEmail(values.email) || !values.phone.trim())) {
      setNotice(t(locale, "أكمل الاسم ورقم الهاتف وأدخل بريدًا إلكترونيًا صحيحًا."));
      return;
    }
    setStep((current) => Math.min(current + 1, 3));
    setNotice("");
  }

  const reviewRows: Array<[string, string]> = [
    [t(locale, "نوع العميل"), t(locale, values.customerType === "individual" ? "فرد" : "شركة")],
    [t(locale, "الخدمة"), t(locale, values.service)],
    [t(locale, "وصف الشحنة"), values.cargo],
    [t(locale, "من"), values.origin],
    [t(locale, "إلى"), values.destination],
    [t(locale, "الاسم"), values.name],
    [t(locale, "البريد الإلكتروني"), values.email],
    [t(locale, "رقم الهاتف"), values.phone],
  ];

  const serviceOptions = ["الشحن البحري", "الشحن الجوي", "الشحن البري", "الشحن المحلي", "التخليص الجمركي", "الحلول اللوجستية"];

  return (
    <section className="border border-slate-200 bg-white p-6 sm:p-9">
      <div className="mb-8 flex items-center gap-3" aria-label={locale === "ar" ? `الخطوة ${step} من 3` : `Step ${step} of 3`}>
        {[1, 2, 3].map((number) => <div className="flex flex-1 items-center gap-2" key={number}><span className={`grid size-8 shrink-0 place-items-center text-xs font-bold ${step >= number ? "bg-kader-navy text-white" : "bg-kader-paper text-slate-500"}`}>{number}</span><span className={`h-px flex-1 ${number < 3 ? "bg-slate-200" : "hidden"}`} /></div>)}
      </div>

      {step === 1 && <div className="space-y-5">
        <h2 className="text-xl font-bold text-kader-navy">{t(locale, "تفاصيل الشحنة")}</h2>
        <fieldset><legend className="text-sm font-semibold text-kader-ink">{t(locale, "نوع العميل")}</legend><div className="mt-3 flex flex-wrap gap-5 text-sm text-slate-600">
          <label className="flex items-center gap-2"><input checked={values.customerType === "individual"} onChange={() => update("customerType", "individual")} name="customerType" type="radio" /> {t(locale, "فرد")}</label>
          <label className="flex items-center gap-2"><input checked={values.customerType === "business"} onChange={() => update("customerType", "business")} name="customerType" type="radio" /> {t(locale, "شركة")}</label>
        </div></fieldset>
        <label className="block text-sm font-semibold text-kader-ink">{t(locale, "الخدمة المطلوبة")}<select className={inputClass} value={values.service} onChange={(event) => update("service", event.target.value)}><option value="">{t(locale, "اختر الخدمة")}</option>{serviceOptions.map((option) => <option value={option} key={option}>{t(locale, option)}</option>)}</select></label>
        <label className="block text-sm font-semibold text-kader-ink">{t(locale, "وصف الشحنة")}<textarea className={`${inputClass} min-h-28 py-3`} value={values.cargo} onChange={(event) => update("cargo", event.target.value)} placeholder={t(locale, "نوع البضاعة، الوزن أو الأبعاد إن توفرت...")} /></label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-kader-ink">{t(locale, "من أين؟")}<input className={inputClass} value={values.origin} onChange={(event) => update("origin", event.target.value)} placeholder={t(locale, "مدينة أو نقطة الاستلام")} /></label>
          <label className="block text-sm font-semibold text-kader-ink">{t(locale, "إلى أين؟")}<input className={inputClass} value={values.destination} onChange={(event) => update("destination", event.target.value)} placeholder={t(locale, "مدينة أو وجهة الوصول")} /></label>
        </div>
      </div>}

      {step === 2 && <div className="space-y-5">
        <h2 className="text-xl font-bold text-kader-navy">{t(locale, "بيانات التواصل")}</h2>
        <label className="block text-sm font-semibold text-kader-ink">{t(locale, "الاسم")}<input className={inputClass} autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label className="block text-sm font-semibold text-kader-ink">{t(locale, "البريد الإلكتروني")}<input className={inputClass} autoComplete="email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label className="block text-sm font-semibold text-kader-ink">{t(locale, "رقم الهاتف")}<input className={inputClass} autoComplete="tel" type="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} /></label>
        <p className="text-xs leading-6 text-slate-500">{t(locale, "تُستخدم هذه البيانات ضمن نموذج التجهيز فقط، ولا يتم إرسالها إلى خادم في هذه المرحلة.")}</p>
      </div>}

      {step === 3 && <div>
        <h2 className="text-xl font-bold text-kader-navy">{t(locale, "مراجعة بيانات الطلب")}</h2>
        <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {reviewRows.map(([label, value]) => <div className="grid gap-2 py-3 sm:grid-cols-[8rem_1fr]" key={label}><dt className="text-xs font-semibold text-slate-500">{label}</dt><dd className="break-words text-sm text-kader-ink">{value}</dd></div>)}
        </dl>
        <div className="mt-6 border-s-4 border-kader-yellow bg-kader-paper p-4 text-sm leading-7 text-slate-600">{t(locale, "النموذج في وضع المعاينة فقط. لن يتم إرسال الطلب حتى يتم ربط بريد رسمي أو خدمة إرسال معتمدة.")}</div>
        <button className="mt-6 min-h-12 cursor-not-allowed bg-slate-200 px-5 text-sm font-bold text-slate-500" disabled type="button">{t(locale, "الإرسال غير متاح حاليًا")}</button>
      </div>}

      {notice && <p className="mt-5 text-sm font-semibold text-red-700" role="alert">{notice}</p>}
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6">
        <button className="min-h-12 border border-slate-300 px-5 text-sm font-semibold text-kader-navy disabled:cursor-not-allowed disabled:opacity-40" disabled={step === 1} onClick={() => { setStep((current) => Math.max(current - 1, 1)); setNotice(""); }} type="button">{t(locale, "رجوع")}</button>
        {step < 3 && <button className="min-h-12 bg-kader-yellow px-6 text-sm font-bold text-kader-navy" onClick={next} type="button">{t(locale, "متابعة")}</button>}
        {step === 3 && <button className="min-h-12 border border-kader-navy px-5 text-sm font-semibold text-kader-navy" onClick={() => { setStep(1); setNotice(""); }} type="button">{t(locale, "تعديل البيانات")}</button>}
      </div>
    </section>
  );
}
