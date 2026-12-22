import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento com estratégia", detail: "Um plano pensado para o seu processo de emagrecimento, sem dieta pronta.", Icon: LeafIcon },
  { title: "Dieta adaptada à rotina", detail: "Alimentação ajustada à sua realidade, aos seus horários e ao seu dia a dia.", Icon: MotionIcon },
  { title: "Saúde no dia a dia", detail: "Cuidado com a alimentação para promover saúde dentro da sua rotina real.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Estratégia,<br />rotina e <em>vida real.</em></h2>
          <p className={styles.note} data-reveal>A dieta precisa caber na sua realidade: é a partir da sua rotina que o plano é construído.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos da nutrição</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
