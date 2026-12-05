// Home page: same modules as the cloned design, filled with ALLORA content.
import { about, design, nav, services } from "../content";
import { Navbar } from "../Navbar";
import { SiteTabs } from "../SiteTabs";
import { FaqSection, PartnersSection, ProjectsSlider, ReasonsGrid, StatsSection } from "../sections";
import { ButtonFilled, ButtonOutline, ImagePlaceholder, Plus24, Tag } from "../ui";

function Hero() {
  return (
    <section className="section-hero">
      <div className="padding-global is-16">
        <div className="home-hero_body">
          <SiteTabs active="sustentabilidade" />
          <div className="home-hero_tabs">
            <div className="home-hero_tabs_block_info-1">
              <h1 className="text-size-h-title">
                {"Construindo um "}
                <span className="text-color-brand">Futuro Sustentável</span>
                {" para Angola"}
              </h1>
              <div className="mw-380">
                <p className="text-size-b-m text-weight-semibold margin-b-24--20">
                  Ajudamos empresas a crescerem de forma responsável, reduzindo riscos, criando impacto e gerando valor
                  sustentável.
                </p>
                <ButtonFilled href={nav.services}>Conhecer os serviços</ButtonFilled>
              </div>
              <Navbar />
            </div>
            <div className="home-hero_tabs_block_photo">
              <div className="hero-image-overlay is-home" />
              <div className="hero-image">
                <img src={design.homeHero} alt="" className="image-cover hero-img-2" />
                <img src={design.homeHeroMobile} alt="" className="image-cover hero-img-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="padding-section-64">
      <div className="padding-global">
        <div className="_12-col-grid margin-b-56--32">
          <div id="w-node-_64cabbdf-cfb5-ebba-af40-e049b42e9e75-b42e9e70">
            <Tag>Áreas de atuação</Tag>
          </div>
          <div id="w-node-_64cabbdf-cfb5-ebba-af40-e049b42e9e78-b42e9e70">
            <p className="mw-340">
              Soluções completas de sustentabilidade corporativa: da estratégia ESG à gestão de carbono, ambiente,
              formação e impacto social.
            </p>
          </div>
        </div>
        <div className="vflex is-x-right">
          {services.map((s) => (
            <div className="diraction-item_wrapper" key={s.slug}>
              <div className="diraction-item_img">
                <img src={s.img} loading="lazy" alt="" className="image-cover" />
              </div>
              <div className="diraction-item_content_wrapper">
                <div className="diraction-item_head">
                  <div className="text-size-n-xs">{s.n}</div>
                  <h2 className="text-size-h-l">{s.title}</h2>
                  <div className="diraction-item_head_icon">
                    <Plus24 />
                  </div>
                </div>
                <div className="diraction-item_text">
                  <div className="hflex ia-gap-16">
                    <div className="opacity-0">{s.n}</div>
                    <div className="mw-442">
                      <p className="text-weight-semibold">{s.text}</p>
                    </div>
                  </div>
                  <ButtonOutline href={`${nav.services}#${s.slug}`}>Saber mais</ButtonOutline>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="padding-section-64">
      <div className="padding-global">
        <div className="_12-col-grid">
          <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f85-1a9c8f82" className="margin-r-48 is-mobile-b-32">
            <ImagePlaceholder label="Imagem da equipa ALLORA em breve" className="radius-12 is-about" />
          </div>
          <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f87-1a9c8f82">
            <Tag>Sobre nós</Tag>
            <h2 className="text-size-h-xl margin-b-48--20">
              <span className="text-color-brand">Transformamos</span>
              {" empresas em"}
              <br />
              referências de sustentabilidade
            </h2>
            <div className="_2-col-grid is-tablet-1col is-gap-24">
              <p>{about.p1}</p>
              <p className="mw-324">{about.p2}</p>
              <p className="mw-324">{about.p3}</p>
              <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f97-1a9c8f82" className="button-arrow-gray">
                <ButtonFilled href={nav.history}>Conhecer a nossa história</ButtonFilled>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="padding-section-20">
      <div data-w-id="e6771f3a-aa45-94c7-b0a6-7badc0efd5de" className="padding-global is-16">
        <div className="home-cta_body">
          <div className="vflex is-x-center">
            <Tag white>Consultoria</Tag>
            <h2 className="text-size-h-xl mw-620 margin-b-48--24--24">
              A sua empresa está pronta para crescer de forma sustentável?
            </h2>
            <ButtonFilled href={nav.contacts} white>
              Pedir consultoria
            </ButtonFilled>
          </div>
          <div className="mobile_padding-l-r-38">
            <div className="_3-col-grid is-3-tablet_1-mobile is-gap-80">
              <div>
                <div className="text-size-n-s margin-b-16--12--12">2016</div>
                <p>ano em que a ALLORA começou a apoiar organizações públicas e privadas em Angola</p>
              </div>
              <div>
                <div className="text-size-n-s margin-b-16--12--12">87%</div>
                <p>de mercado — sustentabilidade na prática, com resultados medidos por indicadores reais</p>
              </div>
              <div>
                <div className="text-size-n-s margin-b-16--12--12">47 CERs</div>
                <p>créditos de carbono certificados pela ONU para neutralizar o 2.º Fórum Nacional</p>
              </div>
            </div>
          </div>
          <div className="home-cta_img image-parallax">
            <img src={design.homeCta} loading="lazy" alt="Edifício com fachadas verdes" className="image-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="main-wrapper">
      <Hero />
      <div data-w-id="4cada7bc-c6bb-bc63-7923-c131b6b193a3" className="animation_hero-img_trigger" />
      <PartnersSection />
      <Services />
      <ProjectsSlider />
      <StatsSection />
      <About />
      <ReasonsGrid
        title={
          <>
            <span className="text-color-brand">4 razões</span>
            {" para escolher a ALLORA"}
          </>
        }
      />
      <Cta />
      <FaqSection />
    </div>
  );
}
