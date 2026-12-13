"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Locale } from "@/lib/messages";

export function LanguageSwitcher({ locale }: { locale: Locale }): React.JSX.Element {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLocale(): void {
    const nextLocale = locale === "ar" ? "en" : "ar";
    document.cookie = `nawqil-locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <button
      type="button"
      onClick={switchLocale}
      disabled={isPending}
      lang={locale === "ar" ? "en" : "ar"}
      aria-label={locale === "ar" ? "Switch language to English" : "تغيير اللغة إلى العربية"}
      className="inline-flex min-h-10 items-center justify-center border border-current/25 px-3 text-xs font-bold transition-colors hover:border-kader-yellow hover:text-kader-yellow disabled:opacity-50"
    >
      {locale === "ar" ? "English" : "العربية"}
    </button>
  );
}
