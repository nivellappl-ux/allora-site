// "/formacao-corporativa": ALLORA's corporate training programmes and the Academia ESG.
import { nav } from "../content";
import { training } from "../content-extra";
import { RevealOnScroll } from "../Interactive";
import { ConsultSection, SectionHead } from "../sections";
import { Breadcrumb, ButtonFilled } from "../ui";

export function FormacaoPage() {
  return (
    <main className="main-wrapper">
      <RevealOnScroll />
      <section className="padding-section-64-0">
        <div className="padding-global">
          <div className="courses-hero_body">
            <div className="_12-col-grid">
              <div id="w-node-_23d32a56-1f05-e1eb-ba4d-59be9130b3eb-d2189939" className="courses-hero_left">
                <Breadcrumb href={nav.training} label="formação corporativa" className="hero-navigation show-mobile" />
                <h1 className="text-size-h-title">
                  <span className="text-color-brand">Formação</span>
                  <br />
                  corporativa
                </h1>
              </div>
              <div id="w-node-aa9f3ebe-0c1b-96d8-374f-7e3e4cb8ee41-d2189939" className="courses-hero_right">
                <p className="text-size-b-m">{training.intro}</p>
                <div className="button-arrow-gray">
                  <ButtonFilled href="#formatos">Ver os programas</ButtonFilled>
                </div>
              </div>
            </div>
            <div className="courses-hero_img">
              <div className="hero-image-overlay is-courses" />
              <div className="hero-image is-courses">
                <img src={training.hero} alt="Sala de formação preparada para uma sessão" className="image-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div data-w-id="dd02b5f5-2d16-5fc4-08ca-f841fa00d1ab" className="animation_hero-img_trigger" />

      <section className="padding-section-64" id="academia-esg">
        <div className="padding-global">
          <div className="academy" data-reveal="">
            <div>
              <div className="text-size-t-s text-color-brand margin-b-16">Academia ESG</div>
              <h2 className="text-size-h-xl margin-b-24--16">Capacitação que se mede em pessoas certificadas.</h2>
              <p className="mw-522">{training.academy}</p>
            </div>
            <div className="academy_figure">
              <span className="tabular-nums">831</span>
              <span className="text-size-b-xs">profissionais certificados</span>
            </div>
          </div>
        </div>
      </section>

      <section className="padding-section-64" id="formatos">
        <div className="padding-global">
          <SectionHead tag="Formatos">
            Três formas de <span className="text-color-brand">aprender ESG</span>
          </SectionHead>
          <ol className="method-steps is-three" role="list">
            {training.formats.map((f, i) => (
              <li className="method-step" key={f.title}>
                <span className="method-step_n tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-size-h-s">{f.title}</h3>
                <p className="text-color-secondary">{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="padding-section-64" id="publico-e-temas">
        <div className="padding-global">
          <div className="training-lists">
            <div>
              <div className="text-size-t-s text-color-brand margin-b-16">Público-alvo</div>
              <h2 className="text-size-h-m margin-b-24--16">Para quem decide e para quem executa</h2>
              <ul className="edition-list" role="list">
                {training.audience.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-size-t-s text-color-brand margin-b-16">Temas</div>
              <h2 className="text-size-h-m margin-b-24--16">Conteúdos técnicos, casos angolanos</h2>
              <ul className="edition-list" role="list">
                {training.themes.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="margin-t-40 button-arrow-gray">
            <ButtonFilled href="#consultoria">Pedir proposta</ButtonFilled>
          </div>
        </div>
      </section>

      <ConsultSection />
    </main>
  );
}
