import Marquee from "./Marquee";

const NAV = [
  { href: "#history", label: "История" },
  { href: "#devices", label: "Устройства" },
  { href: "#liquids", label: "Жидкости" },
  { href: "#myths", label: "Мифы" },
  { href: "#safety", label: "Безопасность" },
  { href: "#faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-fog bg-ink/40">
      <div className="absolute -bottom-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-vapor/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-vapor/40 bg-vapor/10">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="url(#ft-g)" strokeWidth="2" strokeLinecap="round">
                  <defs>
                    <linearGradient id="ft-g" x1="0" y1="0" x2="24" y2="24">
                      <stop offset="0" stopColor="#e879f9" />
                      <stop offset="1" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                  <path d="M3 19c1.6-1.6 1.6-4.8 4-4.8s2.4 3.2 4 3.2 2.4-4.8 4-4.8 2.4 1.6 4 1.6" />
                  <path d="M12 3c-3 3.6 3 4.8 0 8.4" opacity="0.65" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold text-mist">
                VAPE<span className="text-gradient">//</span>CULTURE
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">
              Независимый информационный проект о культуре пара, устройствах и снижении вреда.
              Без рекламы, без продаж — только контент для взрослой аудитории.
            </p>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-aqua">Навигация</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-sm font-semibold text-ash transition-colors hover:text-mist">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-aqua">Дисклеймер</p>
            <ul className="space-y-3 text-sm leading-relaxed text-ash">
              <li className="flex gap-3"><span className="text-gradient">✦</span> Материалы носят информационный характер и не являются медицинской рекомендацией.</li>
              <li className="flex gap-3"><span className="text-gradient">✦</span> Никотин вызывает зависимость. Продукция предназначена только для лиц старше 18 лет.</li>
              <li className="flex gap-3"><span className="text-gradient">✦</span> Данные о вреде приведены по открытым исследованиям ВОЗ и Public Health England.</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-fog pt-8 md:flex-row">
          <p className="text-xs text-ash/70">
            © {new Date().getFullYear()} VAPE//CULTURE · Пар — не дым, но ответственность взрослая
          </p>
          <span className="rounded-full border border-vapor/40 bg-vapor/10 px-4 py-1.5 text-xs font-bold text-vapor-soft">
            18+ только для совершеннолетних
          </span>
        </div>
      </div>

      <Marquee />
    </footer>
  );
}
