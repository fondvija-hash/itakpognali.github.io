import { useState } from "react";
import Reveal, { SectionHeading } from "./Reveal";
import { cn } from "../utils/cn";

const FAQ = [
  {
    q: "Чем вейп принципиально отличается от сигареты?",
    a: "В сигарете табак горит при 600–900 °C и выделяет десятки канцерогенов вместе со смолами. В вейпе нет горения: жидкость испаряется при 200–350 °C, получая аэрозоль без смол и угарного газа. Но никотин — психоактивное вещество — в обоих случаях присутствует.",
  },
  {
    q: "Что такое MTL и DTL?",
    a: "MTL (mouth-to-lung) — сигаретная затяжка: сначала пар набирается в рот, затем вдыхается. Компактные POD-системы и низкая мощность. DTL (direct-to-lung) — «в лёгкие»: глубокая затяжка с большой мощностью и обдувом, характерна для боксмодов. От типа зависит выбор жидкости: MTL — высокий PG, DTL — высокий VG.",
  },
  {
    q: "Сколько никотина «нормально»?",
    a: "Зависит от формы и стажа курения. Для POD с солевым никотином обычно 10–20 мг/мл; для свободного никотина в мощных устройствах — 3–6 мг/мл. Ориентир — отсутствие симптомов передозировки (головокружение, тошнота) и снижение числа затяжек до комфортного.",
  },
  {
    q: "Можно ли парить в помещениях?",
    a: "В России курение и парение никотинсодержащих жидкостей запрещены в большинстве общественных мест: транспорте, лифтах, помещениях учреждений, на детских площадках и рабочих местах. Правила для вейпов приравниваются к табачным. Всегда уточняйте локальные нормы.",
  },
  {
    q: "Как понять, что жидкость испортилась?",
    a: "Признаки: изменился цвет до тёмно-коричневого, появился резкий «гарный» или химический запах, вкус отдает горелым. Жидкости с подсластителями «карамелизируются» на спирали быстрее. Средний срок хранения — 1–2 года в тёмном прохладном месте.",
  },
  {
    q: "Вейп — это законно?",
    a: "В России продажа лицам до 18 лет запрещена, никотинсодержащие жидкости подлежат маркировке «Честный знак», онлайн-продажи ограничены. В разных странах — от полного запрета (Сингапур, Индия) до статуса медицинского средства отказа от курения (Великобритания). Изучайте местное законодательство.",
  },
];

function Item({ item, open, onToggle }: { item: (typeof FAQ)[number]; open: boolean; onToggle: () => void }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border backdrop-blur transition-colors duration-500",
        open ? "border-vapor/50 bg-ink/80" : "border-fog bg-ink/50"
      )}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left md:px-7 md:py-6"
        aria-expanded={open}
      >
        <span className={cn("font-body text-base font-bold transition-colors duration-300 md:text-lg", open ? "text-gradient" : "text-mist")}>
          {item.q}
        </span>
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500",
            open ? "rotate-45 border-vapor/60 bg-vapor/15" : "border-fog bg-void/40"
          )}
        >
          <svg viewBox="0 0 24 24" className={cn("h-4 w-4 transition-colors", open ? "stroke-vapor-soft" : "stroke-ash")} fill="none" strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div className={cn("faq-grid", open && "open")}>
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-relaxed text-ash md:px-7 md:pb-7 md:text-base">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading
          kicker="FAQ"
          title={<>Частые <span className="text-gradient">вопросы</span></>}
          text="Коротко и по делу — о затяжках, никотине, законе и жидкостях."
        />

        <div className="space-y-4">
          {FAQ.map((f, i) => (
            <Reveal key={i} delay={i * 70}>
              <Item item={f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
