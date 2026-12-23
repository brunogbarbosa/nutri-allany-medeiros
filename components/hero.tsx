import Image from "next/image";
import { ArrowUpRight } from "./icons";
import { site, whatsappLink } from "@/lib/site";
import styles from "./hero.module.css";

// Fotografia real do feed, limpa de textos sobrepostos, em todas as telas.
const heroPortrait = {
  src: "/images/allany-hero.jpg",
  alt: "Retrato de Allany Medeiros sorrindo, de blusa rosa, olhando para a câmera",
};

export function Hero() {
  return (
    <section className={styles.hero} id="inicio" tabIndex={-1} aria-labelledby="hero-heading">
      <div className={styles.photograph}>
        <Image {...heroPortrait} fill sizes="(max-width: 700px) 100vw, 78vw" loading="eager" fetchPriority="high" />
      </div>
      <div className={styles.overlay} aria-hidden="true" />
      <svg className={styles.orbit} viewBox="0 0 600 900" fill="none" aria-hidden="true">
        <path d="M26 895V290C26 130 137 24 295 24s279 106 279 266v605" stroke="currentColor" strokeWidth=".7" pathLength="1" data-draw data-delay="600" />
      </svg>
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-reveal="up" data-delay="80"><span /> ALLANY MEDEIROS · NUTRICIONISTA · CRN 31078</p>
        <h1 className={styles.heading} id="hero-heading">
          <span data-reveal="line" data-delay="160">Emagrecer</span>{" "}
          <span data-reveal="line" data-delay="280">com</span>{" "}
          <em data-reveal="line" data-delay="400">estratégia.</em>
        </h1>
        <p className={styles.description} data-reveal="up" data-delay="520">Dieta adaptada à sua realidade e à sua rotina, em João Pessoa e on-line.</p>
        <a className={styles.cta} href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-reveal="up" data-delay="620">
          <span>Agendar minha consulta</span><span className={styles.ctaIcon}><ArrowUpRight /></span>
        </a>
        <p className={styles.availability} data-reveal="up" data-delay="700"><span /> Atendimento presencial e on-line</p>
      </div>
      <div className={styles.bottom}>
        <a className={styles.discover} href="#filosofia"><span className={styles.scrollLine} /><span>CONHEÇA OS FOCOS DO ACOMPANHAMENTO</span></a>
        <p>{site.name} <span>{site.profession}</span></p>
        <span className={styles.edition}>JOÃO PESSOA · PB</span>
      </div>
    </section>
  );
}
