import Image from "next/image";
import { Hero } from "@/components/hero";
import { Essence } from "@/components/essence";
import { Process } from "@/components/process";
import { AboutAllany } from "@/components/about-allany";
import { MotionDirector } from "@/components/motion-director";
import { ValuesMarquee } from "@/components/values-marquee";
import { Header } from "@/components/site-interactions";
import { FAQSection } from "@/components/faq-section";
import { ArrowUpRight, InstagramIcon, LeafIcon, Monogram } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

const consultationLinks = [
  {
    label: "Agendamento",
    title: "Marcar consulta",
    text: "Acesse o link de agendamentos e informações para consultar a disponibilidade e combinar um horário.",
    cta: "Consultar horários",
    href: whatsappLink(),
    Icon: ArrowUpRight,
  },
  {
    label: "Informações",
    title: "Tirar dúvidas",
    text: "Pergunte sobre valores, formatos de atendimento e o que levar para a consulta.",
    cta: "Perguntar pelo link de agendamento",
    href: whatsappLink("Olá, Allany! Gostaria de saber mais sobre valores e formatos de atendimento da consulta de nutrição."),
    Icon: ArrowUpRight,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Essence />
        <ValuesMarquee />
        <Process />
        <AboutAllany />

        <section className="journey-section" id="primeiro-passo" tabIndex={-1} aria-labelledby="journey-heading">
          <div className="section-shell">
            <div className="section-kicker" data-reveal><span>04 / CONSULTA</span></div>
            <div className="journey-heading">
              <h2 id="journey-heading" data-reveal>Consulta <em>nutricional</em></h2>
              <p data-reveal>Você pode marcar um horário ou conversar sobre a consulta antes de agendar.</p>
            </div>
            <div className="journey-grid">
              {consultationLinks.map(({ label, title, text, cta, href, Icon }) => (
                <article key={label} data-reveal>
                  <div className="location-top"><span>{label}</span><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {cta}<ArrowUpRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pause" aria-labelledby="pause-heading">
          <div className="pause-photo">
            <Image className="pause-photo-desktop" src="/images/allany-editorial-desktop.jpg" alt="Retrato de Allany Medeiros sorrindo, de blazer preto, no consultório" fill sizes="52vw" />
            <Image className="pause-photo-mobile" src="/images/allany-editorial.jpg" alt="Allany Medeiros de blazer no consultório, com vista da cidade pela janela" fill sizes="100vw" />
          </div>
          <div className="pause-shade" aria-hidden="true" />
          <div className="pause-copy" data-reveal>
            <LeafIcon />
            <h2 id="pause-heading">A dieta certa é a que<br />cabe na <em>sua rotina.</em></h2>
          </div>
        </section>

        <FAQSection />

        <section className="contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-shell contact-inner" data-reveal>
            <span className="eyebrow">ALLANY MEDEIROS · NUTRICIONISTA</span>
            <h2 id="contact-heading">Vamos<br /><em>conversar?</em></h2>
            <p>Acesse o link de agendamentos e informações para marcar sua consulta, presencial em João Pessoa ou on-line.</p>
            <a className="button button-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Agendar consulta <span className="button-icon"><ArrowUpRight /></span>
            </a>
            <a className="contact-number" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {site.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand" href="#inicio">
            <Monogram />
            <span><strong>{site.name}</strong>{" "}<small>{site.profession}</small></span>
          </a>
          <a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagramHandle} <ArrowUpRight />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">ALLANY MEDEIROS</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Agendar consulta com Allany pelo link de agendamento">
        <ArrowUpRight /><span>Agendar consulta</span>
      </a>
      <MotionDirector />
    </>
  );
}
