export function SiteFooter(): React.JSX.Element {
  return (
    <footer className="bg-kader-navy py-8 text-white">
      <div className="container-shell flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-base font-bold tracking-wide">KADER LOGISTICS</p>
          <p className="mt-1 text-sm text-slate-300">
            حلول الشحن والخدمات اللوجستية للأفراد والشركات.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} KADER LOGISTICS
        </p>
      </div>
    </footer>
  );
}
