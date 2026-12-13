import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "من نحن", href: "/about" },
  { label: "الخدمات", href: "/services" },
  { label: "طلب عرض سعر", href: "/quote" },
  { label: "الأسئلة الشائعة", href: "/faq" },
  { label: "سياسة الخصوصية", href: "/privacy" },
  { label: "التواصل", href: "/contact" },
] as const;

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className="bg-kader-navy py-12 text-white">
      <div className="container-shell grid gap-10 md:grid-cols-[1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/sequence/Logo.png"
              alt="شعار نواقل الإمداد"
              width={56}
              height={56}
              className="size-14 shrink-0 object-contain"
            />
            <span>
              <span className="block text-lg font-extrabold">نواقل الإمداد</span>
              <span className="mt-0.5 block text-[0.62rem] font-semibold tracking-[0.18em] text-slate-300">NAWQIL LOGISTICS</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
            خدمات الشحن والحلول اللوجستية للأفراد والشركات. يتم تحديد تفاصيل كل خدمة وفق بيانات الشحنة والوجهة والمتطلبات المتاحة.
          </p>
        </div>
        <nav aria-label="روابط التذييل" className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-slate-300 sm:grid-cols-3">
          {footerLinks.map((link) => <Link className="transition-colors hover:text-kader-yellow" href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>
      </div>
      <div className="container-shell mt-10 border-t border-white/15 pt-5 text-xs text-slate-400">© {new Date().getFullYear()} NAWQIL LOGISTICS</div>
    </footer>
  );
}
