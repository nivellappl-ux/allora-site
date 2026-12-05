// "Serviços": courses-page design (hero, partners, card grid, consultation form, reasons).
import { design, nav, services } from "../content";
import { Card, ConsultSection, MethodSection, MoreServicesSection, PartnersMarquee, ReasonsGrid, SectorsSection, StandardsSection } from "../sections";
import { Breadcrumb, ButtonFilled, Tag } from "../ui";

export function ServicesPage() {
  return (
    <main className="main-wrapper">
      <section className="padding-section-64-0">
        <div className="padding-global">
          <div className="courses-hero_body">
            <div className="_12-col-grid">
              <div id="w-node-_23d32a56-1f05-e1eb-ba4d-59be9130b3eb-d2189939" className="courses-hero_left">
                <Breadcrumb href={nav.services} label="serviços" className="hero-navigation show-mobile" />
                <h1 className="text-size-h-title">
                  <span className="text-color-brand">Serviços de</span>
                  <br />
                  sustentabilidade
                </h1>
              </div>
              <div id="w-node-aa9f3ebe-0c1b-96d8-374f-7e3e4cb8ee41-d2189939" className="courses-hero_right">
                <p className="text-size-b-m">
                  Prestamos serviços de Estudos de Impacte Ambiental (EIA), Planos de Gestão Ambiental (PGA), Gestão de
                  Resíduos, Consultoria ESG, Gestão de Carbono, Formação Corporativa, Avaliação de Impacto Social e
                  organização de eventos sustentáveis.
                </p>
                <div className="button-arrow-gray">
                  <ButtonFilled href="#servicos">Ver todos os serviços</ButtonFilled>
                </div>
              </div>
            </div>
            <div className="courses-hero_img">
              <div className="hero-image-overlay is-courses" />
              <div className="hero-image is-courses">
                <img src={design.servicesHero} alt="" className="image-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div data-w-id="dd02b5f5-2d16-5fc4-08ca-f841fa00d1ab" className="animation_hero-img_trigger" />

      <section className="padding-section-64 overflow-hidden">
        <div className="padding-global">
          <div className="margin-b-28">
            <Tag>Confiam em nós líderes do mercado angolano</Tag>
          </div>
          <PartnersMarquee />
        </div>
      </section>

      <section id="servicos" className="padding-section-64">
        <div className="padding-global">
          <div className="margin-b-48--32">
            <Tag>Serviços</Tag>
            <h2 className="text-size-h-xl">
              Soluções completas
              <br />
              para empresas e instituições
            </h2>
          </div>
          <div className="w-dyn-list">
            <div role="list" className="_3-col-grid is-gap-20 w-dyn-items">
              {services.map((s) => (
                <Card
                  key={s.slug}
                  inner
                  c={{
                    slug: s.slug,
                    title: s.title,
                    text: s.text,
                    tag: s.tag,
                    img: s.img,
                    meta: s.items,
                    href: `${nav.contacts}#formulario`,
                    cta: "Pedir proposta",
                    personRole: "CEO e Diretora-Geral",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <MoreServicesSection />
      <MethodSection />
      <SectorsSection />
      <StandardsSection />

      <ConsultSection />

      <ReasonsGrid
        title={
          <>
            <span className="text-color-brand">Porquê</span>
            {" trabalhar com a ALLORA"}
          </>
        }
      />
    </main>
  );
}
