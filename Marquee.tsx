const WORDS = [
  "POD-СИСТЕМЫ",
  "ЖИДКОСТИ PG/VG",
  "НИКОТИНОВЫЕ СОЛИ",
  "MTL / DTL",
  "ИСТОРИЯ",
  "БЕЗОПАСНОСТЬ",
  "МИФЫ И ФАКТЫ",
  "АЭРОЗОЛЬ",
  "18+",
  "ОСОЗНАННЫЙ ВЕЙПИНГ",
];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative overflow-hidden border-y border-vapor/15 bg-ink/60 py-5 backdrop-blur">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-void to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-sm font-medium uppercase tracking-[0.2em] text-ash md:text-base">
              {w}
            </span>
            <span className="text-gradient text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
