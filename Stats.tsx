import { useInView, useCounter } from "../hooks/useInView";

const STATS = [
  { value: 82, suffix: " млн", label: "пользователей вейпов по всему миру", note: "оценка ВОЗ, 2023" },
  { value: 2003, suffix: "", label: "изобретён первый электронный ингалятор", note: "Хон Лик, Пекин" },
  { value: 15000, suffix: "+", label: "ароматов жидкости представлено на рынке", note: "в том числе тысячи — только в США" },
  { value: 95, suffix: "%", label: "меньше токсинов, чем в сигаретном дыме", note: "оценка Public Health England" },
];

function StatCard({ stat, delay }: { stat: (typeof STATS)[number]; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const n = useCounter(stat.value, inView);
  const formatted = n.toLocaleString("ru-RU");

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`group relative overflow-hidden rounded-2xl border border-fog bg-ink/60 p-6 backdrop-blur transition-all duration-700 md:p-8 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-vapor/10 blur-2xl transition-all duration-700 group-hover:bg-vapor/25" />
      <p className="font-display text-4xl font-black text-gradient md:text-5xl">
        {formatted}
        <span className="text-2xl md:text-3xl">{stat.suffix}</span>
      </p>
      <p className="mt-4 text-sm font-semibold leading-snug text-mist/90 md:text-base">{stat.label}</p>
      <p className="mt-2 text-[11px] uppercase tracking-wider text-ash/70">{stat.note}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <StatCard key={s.value} stat={s} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
