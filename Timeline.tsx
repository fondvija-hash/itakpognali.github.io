import Reveal, { SectionHeading } from "./Reveal";

const EVENTS = [
  {
    year: "1963",
    title: "Патент «бездымной сигареты»",
    text: "Герберт Гилберт описывает устройство, нагревающее жидкость вместо сжигания табака. Идея опередила время на 40 лет — до серийного производства дело не дошло.",
    tag: "предыстория",
  },
  {
    year: "2003",
    title: "Хон Лик и первый e-ингалятор",
    text: "Китайский фармацевт Хон Лик, потерявший отца от рака лёгких, создаёт работающий прототип и основывает компанию Ruyan. Устройство испаряет никотиновую жидкость ультразвуком.",
    tag: "рождение",
  },
  {
    year: "2006–2008",
    title: "Выход на мировой рынок",
    text: "Вейпы появляются в Европе и США. Продажи растут взрывными темпами, первые регуляторы пытаются понять, что перед ними: табак, медицина или электроника.",
    tag: "экспансия",
  },
  {
    year: "2015",
    title: "Революция POD-систем",
    text: "Juul выводит на рынок POD с никотиновыми солями — мягкая затяжка и быстрое насыщение. Формат становится самым популярным в мире, но вызывает волну подросткового вейпинга в США.",
    tag: "перелом",
  },
  {
    year: "2020-е",
    title: "Эра регулирования",
    text: "Страны вводят возрастные ограничения 18+/21+, акцизы, маркировку и запреты на ароматы. В России — маркировка «Честный знак» и полный запрет продаж несовершеннолетним.",
    tag: "зрелость",
  },
  {
    year: "Сегодня",
    title: "Умные устройства и контроль",
    text: "Датчики затяжки, ограничение дозы, счётчики потребления никотина. Индустрия движется к снижению вреда — вейп позиционируется как альтернатива для курильщиков, а не для некурящих.",
    tag: "настоящее",
  },
];

export default function Timeline() {
  return (
    <section id="history" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-vapor/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="История"
          title={<>От патента <span className="text-gradient">до аэрозольной индустрии</span></>}
          text="Идея «дымить без дыма» появилась раньше, чем кажется. Вот как за шесть десятилетий испаритель nicotine-жидкости стал индустрией с миллиардными оборотами."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* вертикальная линия */}
          <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-vapor via-aqua to-vapor/10 md:left-1/2" />

          <div className="space-y-10 md:space-y-14">
            {EVENTS.map((e, i) => (
              <Reveal key={e.year} delay={i * 60}>
                <div className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  {/* точка */}
                  <div className="absolute left-[11px] top-1.5 z-10 h-4 w-4 rounded-full border-2 border-vapor bg-void shadow-[0_0_18px_rgba(168,85,247,0.8)] md:left-1/2 md:-translate-x-1/2" />

                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-10">
                    <div className={`card-hover rounded-2xl border border-fog bg-ink/60 p-6 backdrop-blur md:p-7 ${i % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                      <span className="mb-3 inline-block rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-aqua">
                        {e.tag}
                      </span>
                      <p className="font-display text-2xl font-bold text-gradient md:text-3xl">{e.year}</p>
                      <h3 className="mt-1.5 font-body text-base font-bold text-mist md:text-lg">{e.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ash">{e.text}</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
