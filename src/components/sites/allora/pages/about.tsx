// "Sobre nós": hero, mission (scroll-scrubbed image), values, history, leadership, approach.
import { about, ceo, design, history, nav, reasons, sectors } from "../content";
import { PartnersSection } from "../sections";
import { Breadcrumb, ButtonFilled, DragBar, Plus24, SliderButtons, Tag } from "../ui";

export function AboutPage() {
  return (
    <main className="main-wrapper">
      <section className="section-hero">
        <div className="padding-global is-16">
          <div className="about-hero_body">
            <div className="about-hero_right">
              <div className="hero-image-overlay is-about-us" />
              <div className="hero-image is-about-us">
                <img src={design.aboutHero} alt="Intervenção no pódio durante o Fórum Nacional de Negócios Sustentáveis" className="image-cover" />
              </div>
            </div>
            <div className="about-hero_left">
              <div>
                <Breadcrumb href={nav.about} label="sobre nós" />
                <h1 className="text-size-h-title">
                  Sustentabilidade
                  <br />
                  corporativa feita
                  <br />
                  <span className="text-color-brand">em Angola</span>
                </h1>
              </div>
              <div className="mw-426">
                <div className="margin-b-24--20">
                  <p className="text-size-b-m is-mobile-14">{about.p1}</p>
                </div>
                <ButtonFilled href={nav.services}>Conhecer os serviços</ButtonFilled>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div data-w-id="908ebcbd-e151-9bd1-03ff-fec3b0a74946" className="animation_hero-img_trigger" />

      <section className="padding-section-64">
        <div className="padding-global">
          <div className="_12-col-grid margin-b-40--32">
            <div id="w-node-ffec4d12-67f4-a6cc-be93-881e6f45e9bc-da4ce186">
              <Tag>A nossa missão</Tag>
            </div>
            <div id="w-node-ffec4d12-67f4-a6cc-be93-881e6f45e9be-da4ce186">
              <div className="margin-b-40--32">
                <h2 className="text-size-h-xl">
                  Ajudar organizações a
                  <br />
                  <span className="text-color-brand">crescerem de forma responsável</span>
                </h2>
              </div>
              <p className="mw-522 margin-b-40--32">
                {about.p2}
                <br />
                <br />
                {about.p3}
              </p>
            </div>
          </div>
          <div className="about-mission_img_wrapper">
            <img src={design.aboutMission} loading="lazy" alt="" className="image-cover" />
          </div>
        </div>
      </section>

      <section className="padding-section-64">
        <div className="padding-global is-16">
          <div className="principle_body">
            <div>
              <Tag>Porquê a ALLORA</Tag>
              {reasons.map((r, i) => (
                <div className="principle-dropdown" key={r.n}>
                  <div className="principle-dropdown_toggle">
                    <div className="hflex is-gap-16 is-y-bottom">
                      <div className="text-size-t-s text-color-secondary">{r.n}</div>
                      <h2 className="text-size-h-l">{r.title}</h2>
                    </div>
                    <div className="principle-dropdown_toggle_icon">
                      <Plus24 />
                    </div>
                    <div className="principle-dropdown_line_wrapper">
                      <div className="principle-dropdown_line" />
                    </div>
                  </div>
                  <div className="principle-dropdown_nav">
                    <div className="principle-dropdown_nav_info">
                      <img src={design.principleIcon} loading="lazy" alt="" className="icon is-32x32" />
                      <p className="text-size-b-m">{r.text}</p>
                    </div>
                    <div className="principle-dropdown_nav_img">
                      <img src={design.principles[i]} loading="lazy" alt="" className="image-cover" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="padding-section-64 overflow-hidden">
        <div className="padding-global">
          <div className="slider-history_component">
            <div className="hflex is-y-bottom is-x-space">
              <div>
                <Tag>A nossa história</Tag>
                <h2 className="mw-760 text-size-h-xl margin-b-24--16">
                  {"Desde 2016 a construir "}
                  <span className="text-color-brand">um futuro sustentável</span>
                </h2>
                <p className="mw-522 margin-b-24--20">
                  Fundada em 2016 por Nara Machado, a ALLORA cresceu dos estudos ambientais para a consultoria ESG, a
                  gestão de carbono e o Fórum Nacional de Negócios Sustentáveis.
                </p>
                <ButtonFilled href={nav.history}>Conhecer a nossa história</ButtonFilled>
              </div>
              <SliderButtons gray />
            </div>
            <div className="slider swiper">
              <div className="slider-wrapper swiper-wrapper">
                {history.map((h) => (
                  <div className="slider-history-slide swiper-slide" key={h.title}>
                    <div className="slider-history-slide_info">
                      <div className="text-size-t-s text-color-brand">{h.period}</div>
                      <div>
                        <h3 className="text-size-h-m margin-b-16">{h.title}</h3>
                        <div>
                          {h.text}
                          <br />
                          <br />
                          {h.text2}
                        </div>
                      </div>
                    </div>
                    <div className={`section-img_wrapper${"imgClass" in h ? ` ${h.imgClass}` : ""}`}>
                      <img src={h.img} loading="lazy" alt="" className="image-cover" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <DragBar />
          </div>
        </div>
      </section>

      <section className="padding-section-64" id="lideranca">
        <div className="padding-global">
          <div className="_12-col-grid">
            <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f85-1a9c8f82" className="margin-r-48 is-mobile-b-32">
              <img src={design.leadership} loading="lazy" alt="Bússola sobre uma mesa de madeira, junto a uma janela" className="radius-12 image-cover ceo-portrait" />
            </div>
            <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f87-1a9c8f82">
              <Tag>Liderança</Tag>
              <h2 className="text-size-h-xl margin-b-48--20">
                <span className="text-color-brand">{ceo.name}</span>
                <br />
                {ceo.role}
              </h2>
              <div className="ceo-letter">
                <p className="ceo-letter_quote">
                  Nara Machado lidera a ALLORA, empresa angolana que desde 2016 apoia organizações públicas e privadas
                  na implementação de soluções sustentáveis alinhadas às melhores práticas internacionais.
                </p>
                <p className="text-color-secondary">
                  Sob a sua direção, a ALLORA organiza o Fórum Nacional de Negócios Sustentáveis — o maior encontro de
                  sustentabilidade empresarial em Angola, que em 2026 foi neutro em carbono.
                </p>
                <div className="ceo-letter_sign">
                  <div>
                    <img src={ceo.signature} alt={`Assinatura de ${ceo.name}`} className="ceo-signature theme-light-only" />
                    <img src={ceo.signatureWhite} alt={`Assinatura de ${ceo.name}`} className="ceo-signature theme-dark-only" />
                  </div>
                  <div className="ceo-letter_sign_name">
                    <div className="text-weight-semibold">{ceo.name}</div>
                    <div className="text-size-b-xs text-color-secondary">{ceo.role}, ALLORA</div>
                  </div>
                </div>
                <div className="margin-t-40 button-arrow-gray">
                  <ButtonFilled href={nav.contacts}>Falar com a equipa</ButtonFilled>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="padding-section-64">
        <div className="padding-global">
          <div className="margin-b-48--32">
            <Tag>A nossa abordagem</Tag>
            <h2 className="text-size-h-xl">
              <span className="text-color-brand">Normas globais,</span>
              <br />
              impacto local
            </h2>
          </div>
          <div className="_3-col-grid is-approach margin-b-48--32">
            <p>
              Desenvolvemos projetos para organizações nacionais e internacionais, seguindo normas globais como GRI, ISO
              14001, GHG Protocol, ODS e o Pacto Global das Nações Unidas.
            </p>
            <p>
              Realizamos diagnósticos, desenvolvemos estratégias, definimos indicadores de desempenho (KPIs),
              implementamos planos de ação, acompanhamos resultados e apoiamos na elaboração de relatórios de
              sustentabilidade, promovendo uma gestão ESG integrada.
            </p>
            <p>Atendemos os setores {sectors.charAt(0).toLowerCase() + sectors.slice(1)}</p>
          </div>
          <div data-w-id="92b6e338-3e08-6a97-bd5d-e4efd5b2b9cb" className="about-approach_img_wrapper">
            <div className="about-approach_img">
              <img src={design.aboutApproach} loading="lazy" alt="Os 17 Objetivos de Desenvolvimento Sustentável da ONU" className="image-cover image-parallax" />
            </div>
          </div>
        </div>
      </section>

      <PartnersSection />
    </main>
  );
}
