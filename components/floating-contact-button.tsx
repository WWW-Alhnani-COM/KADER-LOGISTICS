"use client";

import { useState } from "react";
import type { Locale } from "@/lib/messages";

const actions = [
  {
    label: "WhatsApp",
    href: "https://wa.me/966554605420",
    icon: "whatsapp",
    className: "bg-[#25D366] text-white",
  },
  {
    label: "Call us",
    href: "tel:+966562283211",
    icon: "phone",
    className: "bg-kader-navy text-white",
  },
  {
    label: "Email",
    href: "mailto:info@nwaqil.com",
    icon: "mail",
    className: "bg-kader-yellow text-kader-navy",
  },
] as const;

function ContactIcon({ name }: { name: (typeof actions)[number]["icon"] }): React.JSX.Element {
  if (name === "whatsapp") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.2 21.7h-.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.5 4.7Zm5.4-7.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.6-1-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.5s1.1 2.8 1.3 3c.2.2 2.2 3.3 5.3 4.6.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.5-.3Z"/></svg>;
  }
  if (name === "phone") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z"/></svg>;
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
}

export function FloatingContactButton({ locale }: { locale: Locale }): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const labels = locale === "ar"
    ? { open: "فتح خيارات التواصل", close: "إغلاق خيارات التواصل" }
    : { open: "Open contact options", close: "Close contact options" };

  return (
    <div dir="ltr" className="fixed bottom-5 right-5 z-[60] flex flex-col items-center gap-3 sm:bottom-7 sm:right-7">
      <div
        id="floating-contact-actions"
        dir="ltr"
        className={`${isOpen ? "flex" : "hidden"} flex-col items-center gap-3 bg-transparent p-0`}
        role="group"
        aria-label={locale === "ar" ? "خيارات التواصل" : "Contact options"}
      >
        {actions.map((action) => (
          <a
            key={action.icon}
            href={action.href}
            aria-label={locale === "ar"
              ? action.icon === "whatsapp" ? "تواصل عبر واتساب" : action.icon === "phone" ? "اتصل بنا" : "أرسل بريدًا إلكترونيًا"
              : action.label}
            title={locale === "ar"
              ? action.icon === "whatsapp" ? "واتساب" : action.icon === "phone" ? "اتصال" : "البريد الإلكتروني"
              : action.label}
            className={`grid size-12 place-items-center rounded-full ${action.className} shadow-[0_8px_24px_rgba(16,36,58,0.24)] transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-yellow`}
          >
            <ContactIcon name={action.icon} />
          </a>
        ))}
      </div>
      <button
        type="button"
        aria-label={isOpen ? labels.close : labels.open}
        aria-expanded={isOpen}
        aria-controls="floating-contact-actions"
        onClick={() => setIsOpen((open) => !open)}
        className="grid size-14 shrink-0 place-items-center rounded-full bg-kader-yellow text-kader-navy shadow-[0_10px_30px_rgba(16,36,58,0.28)] transition-colors duration-200 hover:bg-[#ffd15c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kader-navy"
      >
        {isOpen
          ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
          : <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>}
      </button>
    </div>
  );
}
