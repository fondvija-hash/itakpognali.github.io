import Reveal, { SectionHeading } from "./Reveal";

const RULES = [
  {
    icon: (
      <>
        <rect x="2" y="7" width="16" height="10" rx="2" />
        <path d="M22 11v2" />
        <path d="m10 9-2 3h2.5l-1 3 3.5-4h-2.5l1-2z" />
      </>
    ),
    title: "Аккумуляторы",
    text: "Никогда не носите 18650 «в голом виде» в кармане с ключами и монетами — короткое замыкание вызывает пожар. Только в чехле или боксе.",
  },
  {
    icon: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
    title: "Зарядка",
    text: "Не оставляйте устройство заряжаться на ночь и не используйте чужие дешёвые кабели. Перегрев батареи — самая частая причина возгораний.",
  },
  {
    icon: <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />,
    title: "Хранение жидкостей",
    text: "Никотин смертельно опасен при проглатывании: 20+ мг на кг веса — риск для ребёнка. Храните флаконы запертыми, вдали от детей и питомцев.",
  },
  {
    icon: (
      <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    title: "Подделки",
    text: "Контрафактные жидкости и одноразки — главная опасность: неизвестный состав и превышение никотина. Покупайте только у официальных ритейлеров, проверяйте маркировку.",
  },
  {
    icon: <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />,
    title: "Перегрев устройства",
    text: "Если девайс нагрелся в кармане или при зарядке — прекратите использование. Не парите при мигающем индикаторе заряда: так испаритель «сухая» пахнет гарью.",
  },
  {
    icon: (
      <>
        <path d="M21 12a9 9 0 1 1-3-6.7" />
        <path d="M21 3v6h-6" />
      </>
    ),
    title: "Утилизация",
    text: "Одноразки и батарейки — электронные отходы: сдавайте в пункты приёма. Литий в мусорке — это пожар в мусоровозе или на полигоне.",
  },
];

export default function Safety() {
  return (
    <section id="safety" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Безопасность"
          title={<>Шесть <span className="text-gradient">железных правил</span></>}
          text="Вейп безопасен ровно настолько, насколько ответственен его владелец. Это база, которую стоит знать каждому совершеннолетнему пользователю."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RULES.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <div className="card-hover group h-full rounded-2xl border border-fog bg-ink/60 p-6 backdrop-blur md:p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-vapor/30 bg-vapor/10 transition-colors duration-500 group-hover:bg-vapor/25">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 stroke-vapor-soft transition-colors duration-500 group-hover:stroke-aqua"
                    fill="none"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {r.icon}
                  </svg>
                </div>
                <h3 className="font-body text-base font-bold text-mist md:text-lg">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ash">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-10 rounded-2xl border border-rose-400/30 bg-rose-400/5 p-6 md:p-8">
            <h3 className="font-display text-lg font-bold text-rose-300 md:text-xl">Важно: никотин — не игрушка</h3>
            <div className="mt-4 grid gap-6 text-sm leading-relaxed text-ash md:grid-cols-3">
              <p>
                <span className="font-bold text-mist">Зависимость.</span> Никотин — один из самых
                быстроразвивающихся аддиктивных веществ. Мозг до 25 лет особенно уязвим.
              </p>
              <p>
                <span className="font-bold text-mist">Передозировка.</span> Головокружение, тошнота,
                учащённый пульс — признаки отравления. Прекратите парение и подышите воздухом.
              </p>
              <p>
                <span className="font-bold text-mist">Некурящим — нет.</span> Вейп имеет смысл только
                как альтернатива сигаретам. Начинать парить «за компанию» — дорога в зависимость.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
