// Sections shared by several pages, built on the cloned design's markup and classes.
import type { ReactNode } from "react";
import { ceo, design, faqTabs, nav, partners, projectHref, projects, reasons, stats, type Project } from "./content";
import { impactLab, method, moreServices, sectorsList, standardsAll } from "./content-extra";
import { Arrow16, ButtonFilledSmall, ButtonOutline, Chevron24, DragBar, Plus24, SliderButtons, Tag } from "./ui";

/* --------------------------------------------------------------- partners */
export function PartnersMarquee() {
  // The marquee scrolls a long strip: repeat the partner set so it always fills the row.
  const strip = [...partners, ...partners, ...partners, ...partners];
  return (
    <div className="logo-marquee_body">
      <div className="logo-marquee_wrapper">
        {strip.map((p, i) => (
          <div className="logo-marquee_item" key={`${p.name}-${i}`}>
            <div className="logo-maruee_img">
              <img src={p.src} loading="lazy" alt={i < partners.length ? p.name : ""} className="image-contain partner-logo" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PartnersSection({ heading }: { heading?: ReactNode }) {
  return (
    <section className="padding-section-64 overflow-hidden">
      <div className="padding-global">
        <div className="_12-col-grid margin-b-56--32">
          <div id="w-node-c1197363-3530-86f9-f8d8-59a87764e922-7764e91f">
            <Tag>Parceiros</Tag>
          </div>
          <div id="w-node-c1197363-3530-86f9-f8d8-59a87764e924-7764e91f">
            <div className="margin-b-48--32">
              <h2 className="text-size-h-xl">
                {heading ?? (
                  <>
                    <span className="text-color-brand">Confiam em nós</span>
                    {" empresas, instituições financeiras"}
                    <br />e o setor público
                  </>
                )}
              </h2>
            </div>
            <p className="mw-522">
              A ALLORA trabalha com organizações públicas e privadas que querem crescer de forma responsável. Os nossos
              parceiros partilham a mesma visão: integrar práticas ambientais, sociais e de governança nas decisões de
              negócio.
              <br />
              <br />
              Seguimos normas globais como GRI, ISO 14001, GHG Protocol, ODS e o Pacto Global das Nações Unidas, com
              resultados medidos por indicadores reais.
            </p>
          </div>
        </div>
        <PartnersMarquee />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- project cards */
function Pin() {
  return (
    <div className="icon is-18x18 w-embed">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 16.2s-5.4-4.65-5.4-8.7a5.4 5.4 0 1 1 10.8 0c0 4.05-5.4 8.7-5.4 8.7Z" stroke="currentcolor" strokeWidth="0.9" />
        <circle cx="9" cy="7.5" r="1.9" stroke="currentcolor" strokeWidth="0.9" />
      </svg>
    </div>
  );
}
function Calendar() {
  return (
    <div className="icon is-18x18 w-embed">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.5 9C1.5 6.17 1.5 4.76 2.38 3.88 3.26 3 4.67 3 7.5 3h3c2.83 0 4.24 0 5.12.88.88.88.88 2.29.88 5.12v1.5c0 2.83 0 4.24-.88 5.12-.88.88-2.29.88-5.12.88h-3c-2.83 0-4.24 0-5.12-.88C1.5 14.74 1.5 13.33 1.5 10.5V9Z" stroke="currentcolor" strokeWidth="0.75" />
        <path opacity="0.5" d="M5.25 3V1.875M12.75 3V1.875M1.875 6.75H16.125" stroke="currentcolor" strokeWidth="0.75" strokeLinecap="round" />
      </svg>
    </div>
  );
}
function Leaf() {
  return (
    <div className="icon is-18x18 w-embed">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 15c0-6.6 4.2-11.4 12-12 0 7.8-4.8 12-12 12Z" stroke="currentcolor" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M3 15 10.2 7.8" stroke="currentcolor" strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    </div>
  );
}
function TagIcon() {
  return (
    <div className="icon is-20x20 w-embed text-color-brand">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.3 16.7c0-7.3 4.7-12.7 13.4-13.4 0 8.7-5.4 13.4-13.4 13.4Z" fill="currentcolor" />
      </svg>
    </div>
  );
}

export type CardData = {
  slug: string;
  title: string;
  text: string;
  tag: string;
  img: string;
  meta: string[];
  href: string;
  cta: string;
  personRole: string;
};

export function projectCard(p: Project): CardData {
  return { ...p, href: projectHref(p), cta: "Ver projeto", personRole: "Liderança do projeto" };
}

export function ProjectCard({ p, inner = false }: { p: Project; inner?: boolean }) {
  return <Card c={projectCard(p)} inner={inner} />;
}

export function Card({ c: p, inner = false }: { c: CardData; inner?: boolean }) {
  const icons = [<Pin key="a" />, <Calendar key="b" />, <Leaf key="c" />];
  return (
    <div role="listitem" id={inner ? p.slug : undefined} className={`slider-course-slide${inner ? " is-inner" : ""} w-dyn-item swiper-slide`}>
      <div className="slider-course-slide_img">
        <img src={p.img} loading="lazy" alt={p.title} className="image-cover" />
        <div className="slider-course-slide_tag">
          <TagIcon />
          <div className="text-size-b-xs">{p.tag}</div>
        </div>
        <div className="slider-course-slide_icon">
          <Plus24 color="white" />
        </div>
      </div>
      <div className="slider-course-slide_info">
        <div className="hflex is-x-space">
          {p.meta.map((m, i) => (
            <div className="padding-t-b-8 hflex is-gap-8 text-color-secondary" key={m}>
              {icons[i]}
              <div className="text-color-secondary">{m}</div>
            </div>
          ))}
        </div>
        <div className="devider-horizontal is-border-secondary-hover" />
        <div>
          <h3 className="text-size-h-s margin-b-8 text-style-3lines">{p.title}</h3>
          <p className="text-style-6lines">{p.text}</p>
        </div>
        <div className="slider-course-slide_hide">
          <div className="hflex is-gap-12 is-y-center">
            <div className="slider-course-slide_person">
              <img src={ceo.photo} loading="lazy" alt="" className="image-cover is-ceo-face" />
            </div>
            <div>
              <div className="text-size-b-m text-weight-semibold">{ceo.name}</div>
              <div className="text-size-b-xs text-color-secondary">{p.personRole}</div>
            </div>
          </div>
          <div className="hflex is-x-space is-y-center is-wrap is-gap-12">
            <div className="hflex is-gap-4 is-y-center">
              <div className="text-size-b-xs text-color-secondary">Área:</div>
              <div className="text-size-b-m text-weight-semibold">{p.tag}</div>
            </div>
            <ButtonFilledSmall href={p.href}>{p.cta}</ButtonFilledSmall>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSlider() {
  return (
    <section>
      <div className="padding-global is-16">
        <div className="slider-course_component">
          <div className="hflex is-y-bottom is-x-space">
            <div>
              <Tag>Projetos</Tag>
              <h2 className="mw-760 text-size-h-xl">
                {"Projetos que "}
                <span className="text-color-brand">transformam</span>
                {" comunidades, empresas e o ambiente"}
              </h2>
            </div>
            <SliderButtons />
          </div>
          <div className="slider w-dyn-list swiper">
            <div role="list" className="slider-wrapper w-dyn-items swiper-wrapper">
              {projects.map((p) => (
                <ProjectCard p={p} key={p.slug} />
              ))}
            </div>
          </div>
          <DragBar />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ stats */
export function StatsSection() {
  return (
    <section className="padding-section-64">
      <div className="padding-global">
        <div className="_12-col-grid margin-b-48--52">
          <div id="w-node-b388228a-bc56-0cb9-6806-5d3c9b5e7fe3-96b6c518">
            <Tag>Os nossos números</Tag>
          </div>
          <div id="w-node-b388228a-bc56-0cb9-6806-5d3c9b5e7fe5-96b6c518">
            <div className="margin-b-48--16">
              <div className="mobile_mw-240">
                <h2 className="text-size-h-xl">
                  <span className="text-color-brand">Experiência</span>
                  {" e impacto da ALLORA"}
                </h2>
              </div>
            </div>
            <p className="mw-630">
              Desde 2016 ajudamos organizações a transformar sustentabilidade em resultados: menos riscos, mais impacto e
              valor de longo prazo. Somos membros do Pacto Global da ONU e alinhamos todos os projetos aos Objetivos de
              Desenvolvimento Sustentável (ODS).
            </p>
          </div>
        </div>
      </div>
      <div data-w-id="155e4013-7341-ac94-787a-05909945e88c" className="padding-global is-16">
        <div className="hero-stat_wrapper">
          <div className="hero-stat_img image-parallax" />
          <div className="hero-stat_body">
            {/* The left column sits under the branch: keep it empty on both rows. */}
            {stats.flatMap((s, i) => [
              ...(i % 2 === 0 ? [<div key={`gap-${i}`} className={`hero-stat_gap${i ? " is-2" : ""}`} />] : []),
              <div key={s.label}>
                <div className="text-size-n-s margin-b-16--12--4 tabular-nums">{s.value}</div>
                <p className="tablet_text-size-b-xs">{s.label}</p>
              </div>,
            ])}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ contact form */
export function ContactForm({
  id,
  title = "Deixe os seus dados de contacto",
  button = "Enviar contacto",
  nodeIds,
  formClass = "contacts-form",
}: {
  id: string;
  title?: string;
  button?: string;
  nodeIds: [string, string, string, string];
  formClass?: string;
}) {
  return (
    <form id={id} name={id} data-name={id} method="get" className={formClass}>
      <p className="text-size-h-s">{title}</p>
      <div className="_2-col-grid is-gap-8">
        <input className="input w-input" maxLength={256} name="nome" data-name="Nome" placeholder="Nome e apelido" type="text" id={`${id}-nome`} required />
        <input className={`input ${nodeIds[0]} w-input`} maxLength={256} name="empresa" data-name="Empresa" placeholder="Empresa" type="text" id={`${id}-empresa`} required />
        <input className={`input ${nodeIds[1]} w-input`} maxLength={256} name="email" data-name="Email" placeholder="nome@email.com" type="email" id={`${id}-email`} required />
        <input className={`input ${nodeIds[2]} w-input`} maxLength={256} name="telefone" data-name="Telefone" placeholder="Telefone / WhatsApp" type="tel" id={`${id}-telefone`} required />
        <textarea id={`${id}-mensagem`} name="mensagem" maxLength={5000} data-name="Mensagem" placeholder="Descreva o seu pedido..." className={`input is-big ${nodeIds[3]} w-input`} />
      </div>
      <div>
        <ButtonFilledSubmit>{button}</ButtonFilledSubmit>
      </div>
    </form>
  );
}

function ButtonFilledSubmit({ children }: { children: ReactNode }) {
  return (
    <button data-wf--button-filled-arrow--variant="base" type="submit" className="button-filled_wrapper">
      <div className="button-filled_icon_wrapper is-1">
        <Arrow16 />
      </div>
      <div className="button_text">{children}</div>
      <div className="button-filled_icon_wrapper is-2">
        <Arrow16 />
      </div>
    </button>
  );
}

export function ConsultSection() {
  return (
    <section className="padding-section-64">
      <div className="padding-global is-16">
        <div className="consult_body">
          <div id="w-node-b2f42ce2-85c1-6ad1-d8b7-820a3791357e-3791357d" className="consult_left">
            <div>
              <Tag white>Consultoria personalizada</Tag>
              <h2 className="text-size-h-xl">Qual é o próximo passo da sua empresa em ESG?</h2>
            </div>
            <p>
              A nossa equipa analisa as necessidades da sua organização e apresenta uma solução personalizada para o seu
              projeto — da estratégia ESG à gestão de carbono e aos estudos ambientais.
            </p>
          </div>
          <div className="consult_right">
            <div className="consult_form_wrapper w-form">
              <ContactForm
                id="consultoria"
                formClass="consult_form"
                button="Pedir consultoria"
                nodeIds={[
                  "w-node-b2f42ce2-85c1-6ad1-d8b7-820a3791358e-3791357d",
                  "w-node-b2f42ce2-85c1-6ad1-d8b7-820a3791358f-3791357d",
                  "w-node-b2f42ce2-85c1-6ad1-d8b7-820a37913590-3791357d",
                  "w-node-b2f42ce2-85c1-6ad1-d8b7-820a37913591-3791357d",
                ]}
              />
              <div className="success-message w-form-done">
                <div className="text-size-h-xl">Obrigado! Recebemos o seu pedido</div>
              </div>
              <div className="w-form-fail">
                <div>Ocorreu um erro ao enviar o formulário.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- FAQ */
export function FaqSection() {
  return (
    <section className="padding-section-64" id="faq">
      <div className="padding-global">
        <div className="_12-col-grid">
          <div id="w-node-f0d9d5ce-4e01-e920-c9e1-2fb923631ea2-23631e9f" className="faq_left">
            <div>
              <Tag>FAQ</Tag>
              <h2 className="text-size-h-xl margin-b-28--16">
                Dúvidas?
                <br />
                <span className="text-color-brand">Nós temos as respostas.</span>
              </h2>
              <p>Tudo o que precisa de saber sobre a ALLORA, os nossos serviços e como trabalhamos.</p>
            </div>
            <div className="faq_cta">
              <div className="faq_cta_img">
                <img src={design.faq} loading="lazy" alt="Equipa em reunião de trabalho" className="image-cover" />
              </div>
              <div className="faq_cta_info">
                <div className="hflex is-faq-cta">
                  <div className="text-size-h-s">Ainda tem perguntas?</div>
                  <div className="tablet_order-last vflex">
                    <ButtonOutline href={`${nav.contacts}#formulario`} variant="no-arrow">
                      Perguntar
                    </ButtonOutline>
                  </div>
                </div>
                <p className="mw-420">
                  Preencha o formulário de contacto e a nossa equipa entrará em contacto para esclarecer todas as
                  questões.
                </p>
              </div>
            </div>
          </div>
          <div id="w-node-f0d9d5ce-4e01-e920-c9e1-2fb923631eb6-23631e9f" className="faq_right">
            <div data-current="Tab 1" data-easing="ease" data-duration-in="300" data-duration-out="100" className="w-tabs">
              <div className="faq-tabs_menu w-tab-menu">
                {faqTabs.map((t, i) => (
                  <a
                    key={t.label}
                    data-w-tab={`Tab ${i + 1}`}
                    className={`faq-tabs_link w-inline-block w-tab-link${i === 0 ? " w--current" : ""}`}
                  >
                    <div>{t.label}</div>
                  </a>
                ))}
              </div>
              <div className="w-tab-content">
                {faqTabs.map((t, i) => (
                  <div key={t.label} data-w-tab={`Tab ${i + 1}`} className={`w-tab-pane${i === 0 ? " w--tab-active" : ""}`}>
                    <div className="w-dyn-list">
                      <div role="list" className="vflex is-gap-12--8 w-dyn-items">
                        {t.items.map((f) => (
                          <div role="listitem" className="faq-item w-dyn-item" key={f.q}>
                            <div className="faq-item_toggle">
                              <h3 className="text-size-h-s">{f.q}</h3>
                              <div className="faq-item_toggle_icon">
                                <Chevron24 />
                              </div>
                            </div>
                            <div className="faq-item_nav">
                              <div className="faq-item_list">
                                <div className="opacity-80 w-richtext">
                                  <p>{f.a}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- reasons */
/** Editorial grid of the four reasons: hairline columns, large numerals, no carousel. */
export function ReasonsGrid({ title }: { title: ReactNode }) {
  return (
    <section className="padding-section-64">
      <div className="padding-global">
        <div className="_12-col-grid margin-b-56--32">
          <div id="w-node-c1197363-3530-86f9-f8d8-59a87764e922-7764e91f">
            <Tag>Porquê a ALLORA</Tag>
          </div>
          <div id="w-node-c1197363-3530-86f9-f8d8-59a87764e924-7764e91f">
            <h2 className="text-size-h-xl">{title}</h2>
          </div>
        </div>
        <ol className="reasons-grid" role="list">
          {reasons.map((r) => (
            <li className="reason-cell" key={r.n}>
              <div className="reason-cell_top">
                <span className="reason-cell_n" aria-hidden="true">
                  {r.n}
                </span>
                <span className="reason-cell_mark" aria-hidden="true" />
              </div>
              <h3 className="text-size-h-s reason-cell_title">{r.title}</h3>
              <p className="reason-cell_text">{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- method, standards */
/** Two-column section head used by the newer sections (tag left, heading right). */
export function SectionHead({ tag, children, text }: { tag: string; children: ReactNode; text?: ReactNode }) {
  return (
    <div className="_12-col-grid margin-b-56--32">
      <div id="w-node-c1197363-3530-86f9-f8d8-59a87764e922-7764e91f">
        <Tag>{tag}</Tag>
      </div>
      <div id="w-node-c1197363-3530-86f9-f8d8-59a87764e924-7764e91f">
        <h2 className={`text-size-h-xl${text ? " margin-b-24--16" : ""}`}>{children}</h2>
        {text ? <p className="mw-630">{text}</p> : null}
      </div>
    </div>
  );
}

export function MethodSection() {
  return (
    <section className="padding-section-64" id="metodo">
      <div className="padding-global">
        <SectionHead tag="Método ALLORA">
          <span className="text-color-brand">ESG transformado</span> em plano de gestão.
        </SectionHead>
        <ol className="method-steps" role="list">
          {method.map((m) => (
            <li className="method-step" key={m.n}>
              <span className="method-step_n tabular-nums">{m.n}</span>
              <h3 className="text-size-h-s">{m.title}</h3>
              <p className="text-color-secondary">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StandardsSection() {
  return (
    <section className="padding-section-64" id="padroes">
      <div className="padding-global">
        <SectionHead
          tag="Padrões e referências"
          text="Os nossos diagnósticos, inventários e relatórios seguem referências reconhecidas internacionalmente."
        >
          Normas globais, <span className="text-color-brand">impacto local</span>
        </SectionHead>
        <ul className="chip-list is-standards" role="list">
          {standardsAll.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SectorsSection() {
  return (
    <section className="padding-section-64" id="setores">
      <div className="padding-global">
        <SectionHead tag="Setores">
          Trabalhamos com <span className="text-color-brand">quem move a economia</span>
        </SectionHead>
        <ul className="chip-list" role="list">
          {sectorsList.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MoreServicesSection() {
  return (
    <section className="padding-section-64" id="mais-servicos">
      <div className="padding-global">
        <SectionHead tag="Mais serviços">
          Estudos, resíduos e <span className="text-color-brand">eventos sustentáveis</span>
        </SectionHead>
        <div className="service-rows">
          {moreServices.map((s) => (
            <article className="service-row" key={s.code}>
              <span className="service-row_code">{s.code}</span>
              <h3 className="text-size-h-s">{s.title}</h3>
              <p className="text-color-secondary">{s.text}</p>
              <ButtonOutline href={`${nav.contacts}#formulario`} variant="no-arrow">
                Pedir proposta
              </ButtonOutline>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ImpactLabSection() {
  return (
    <section className="padding-section-64" id="impact-lab">
      <div className="padding-global">
        <SectionHead
          tag="Impact Lab"
          text="O laboratório onde testamos, medimos e escalamos iniciativas de impacto ambiental, social e de governação."
        >
          Do projecto ao <span className="text-color-brand">impacto mensurável.</span>
        </SectionHead>
        <div className="impact-lab">
          {impactLab.map((p, i) => (
            <article className="impact-lab_item" key={p.title}>
              <span className="impact-lab_n tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-size-h-m">{p.title}</h3>
              <p className="text-color-secondary">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
