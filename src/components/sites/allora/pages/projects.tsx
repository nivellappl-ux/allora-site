// "Projetos": events-page design (hero, big slider), consultation.
import { design, nav, projects } from "../content";
import { ConsultSection, ImpactLabSection } from "../sections";
import { Breadcrumb, ButtonFilled, ButtonOutline, DragBar, SliderButtons } from "../ui";

export function ProjectsPage() {
  return (
    <main className="main-wrapper">
      <section className="section-hero">
        <div className="padding-global is-16">
          <div className="events-hero_body">
            <div className="events-hero_right">
              <div className="hero-image">
                <img src={design.projectsHero} alt="" className="image-cover" />
              </div>
              <div className="hero-image-overlay is-events" />
            </div>
            <div className="events-hero_left">
              <Breadcrumb href={nav.projects} label="projetos" className="hero-navigation hide-tablet" />
              <h1 className="text-size-h-title margin-b-32--20">
                <span className="text-color-brand">Projetos que transformam</span>
                <br />
                comunidades e empresas
              </h1>
              <div className="mw-666 margin-b-24--16 tablet_margin-t-auto">
                <p className="text-size-b-m text-weight-semibold">
                  Cada projeto da ALLORA nasce com um propósito claro: gerar impacto ambiental, social e económico através
                  da inovação, sustentabilidade e educação.
                </p>
              </div>
              <ButtonFilled href="#projetos">Ver os projetos</ButtonFilled>
            </div>
          </div>
        </div>
      </section>
      <div data-w-id="daab6905-205f-0666-1079-df6d5390e909" className="animation_hero-img_trigger" />

      <section id="projetos" className="padding-section-64 overflow-hidden">
        <div className="padding-global">
          <div className="slider-bigevents_component">
            <div className="hflex is-x-space">
              <h2 className="text-size-h-xl">Projetos ALLORA</h2>
              <SliderButtons gray />
            </div>
            <div className="slider w-dyn-list swiper">
              <div role="list" className="slider-wrapper w-dyn-items swiper-wrapper">
                {projects.map((p) => (
                  <div role="listitem" className="slider-bigevents-slide w-dyn-item swiper-slide" id={p.slug} key={p.slug}>
                    <div className="slider-bigevents-slide_img">
                      <img src={p.img} loading="lazy" alt={p.title} className="image-cover" />
                    </div>
                    <div className="slider-bigevents-slide_info">
                      <div>
                        <div className="margin-b-16">
                          <div className="hflex is-gap-10 is-y-center">
                            <div className="text-size-t-m text-color-brand">{p.meta[0]}</div>
                            <div className="dot-4 is-green" />
                            <div className="text-size-t-m text-color-brand">{p.tag}</div>
                          </div>
                        </div>
                        <h3 className="text-size-h-s margin-b-16">{p.title}</h3>
                        <p>{p.text}</p>
                      </div>
                      <ButtonOutline href={p.href ?? `${nav.contacts}#formulario`}>{p.href ? "Saber mais" : "Quero participar"}</ButtonOutline>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <DragBar />
          </div>
        </div>
      </section>

      <ImpactLabSection />

      <ConsultSection />
    </main>
  );
}
