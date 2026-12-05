// "/fnns": the Fórum Nacional de Negócios Sustentáveis event page.
import { carbon, fnns, nav } from "../content";
import { fnnsPage, type FnnsEdition } from "../content-extra";
import { EditionTabs, GalleryLightbox, RevealOnScroll } from "../Interactive";
import { ContactForm, SectionHead } from "../sections";
import { SiteTabs } from "../SiteTabs";
import { Breadcrumb, ButtonFilled, ButtonOutline, Chevron24, Tag } from "../ui";

function EditionPanel({ e }: { e: FnnsEdition }) {
  const upcoming = e.id === "3a-edicao";
  return (
    <div className="edition-panel">
      <div className="edition-panel_left">
        <div className="text-size-t-s text-color-brand margin-b-16">
          {e.date} · {e.place}
        </div>
        <h3 className="text-size-h-l margin-b-24--16">“{e.motto}”</h3>
        <div className="fnns-edition_figure tabular-nums">{e.figure}</div>
        <p className="text-weight-semibold margin-b-24--16">{e.figureLabel}</p>
        {e.opening ? <p className="text-color-secondary margin-b-24--16">{e.opening}</p> : null}
        {upcoming ? (
          <div className="hflex is-gap-12 is-wrap">
            <ButtonFilled href="#patrocinios">Quero ser notificado</ButtonFilled>
          </div>
        ) : null}
      </div>
      <div className="edition-panel_right">
        {e.highlights.length ? (
          <div className="margin-b-32">
            <div className="text-size-t-s text-color-secondary margin-b-16">Destaques</div>
            <ul className="edition-list" role="list">
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {e.panels.length ? (
          <div className="margin-b-32">
            <div className="text-size-t-s text-color-secondary margin-b-16">Painéis</div>
            <ol className="edition-list is-numbered" role="list">
              {e.panels.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
        ) : null}
        {e.recommendations.length ? (
          <div>
            <div className="text-size-t-s text-color-secondary margin-b-16">Recomendações em 7 eixos</div>
            <ul className="chip-list is-small" role="list">
              {e.recommendations.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {upcoming ? (
          <div className="edition-soon">
            <img src={fnnsPage.logo} alt="FNNS 2027 — 3.º Fórum Nacional de Negócios Sustentáveis" />
          </div>
        ) : null}
      </div>
      {e.stats ? (
        <dl className="edition-stats">
          {e.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-size-h-l tabular-nums">{s.value}</dt>
              <dd className="text-size-b-xs text-color-secondary">{s.label}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {e.conclusions ? (
        <div className="edition-block">
          <div className="text-size-t-s text-color-secondary margin-b-16">Painéis e conclusões</div>
          <div className="edition-columns">
            {e.conclusions.map((c) => (
              <article key={c.title}>
                <h4 className="text-size-b-m text-weight-semibold margin-b-4">{c.title}</h4>
                <p className="text-color-secondary">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      ) : null}
      {e.audience && e.sectors ? (
        <div className="edition-block edition-columns is-two">
          <div>
            <div className="text-size-t-s text-color-secondary margin-b-16">Quem participou</div>
            <ul className="edition-list" role="list">
              {e.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-size-t-s text-color-secondary margin-b-16">Sectores, entre outros</div>
            <ul className="chip-list is-small" role="list">
              {e.sectors.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
      {e.commitments ? (
        <div className="edition-block">
          <div className="text-size-t-s text-color-secondary margin-b-16">Compromissos assumidos</div>
          <ul className="edition-commitments" role="list">
            {e.commitments.map((c) => (
              <li key={c.what}>
                <span className="text-weight-semibold">{c.what}</span>
                <span className="text-color-secondary">{c.who}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function PeopleGrid({ people }: { people: { name: string; role: string; photo: string }[] }) {
  return (
    <div className="people-grid">
      {people.map((p) => (
        <article className="person-card" key={p.name} data-reveal="">
          <img src={p.photo} loading="lazy" alt="" className="person-card_photo" />
          <div>
            <h3 className="text-size-b-m text-weight-semibold margin-b-4">{p.name}</h3>
            <p className="text-size-b-xs text-color-secondary">{p.role}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function FnnsPage() {
  const editions = fnnsPage.editions;
  return (
    <main className="main-wrapper">
      <RevealOnScroll />
      {/* a) hero */}
      <section className="section-hero">
        <div className="padding-global is-16">
          <SiteTabs active="fnns" />
          <div className="events-hero_body">
            <div className="events-hero_right">
              <div className="hero-image">
                <img src={fnnsPage.hero} alt="" className="image-cover" />
              </div>
              <div className="hero-image-overlay is-events" />
            </div>
            <div className="events-hero_left">
              <Breadcrumb href={nav.fnns} label="fnns" className="hero-navigation hide-tablet" />
              <img src={fnnsPage.logo} alt="FNNS — Fórum Nacional de Negócios Sustentáveis" className="fnns-hero_logo" />
              <h1 className="text-size-h-title margin-b-32--20">
                <span className="text-color-brand">Fórum Nacional</span>
                <br />
                de Negócios Sustentáveis
              </h1>
              <div className="mw-666 margin-b-24--16 tablet_margin-t-auto">
                <p className="text-size-b-m text-weight-semibold">{fnnsPage.intro}</p>
              </div>
              <div className="hflex is-gap-12 is-wrap">
                <ButtonFilled href={fnnsPage.ticketUrl}>Comprar bilhete</ButtonFilled>
                <ButtonOutline href="#patrocinios">Ser parceiro</ButtonOutline>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div data-w-id="daab6905-205f-0666-1079-df6d5390e909" className="animation_hero-img_trigger" />

      {/* b) about */}
      <section className="padding-section-64" id="sobre">
        <div className="padding-global">
          <SectionHead tag="Sobre o Fórum" text={fnns.about}>
            Onde a sustentabilidade <span className="text-color-brand">se torna negócio</span>
          </SectionHead>
          <p className="mw-666 margin-b-32">{fnns.aim}</p>
          <div className="fnns-mvv">
            <article className="fnns-mvv_item" data-reveal="">
              <div className="text-size-t-s text-color-brand margin-b-16">Missão</div>
              <p>{fnnsPage.mission}</p>
            </article>
            <article className="fnns-mvv_item" data-reveal="">
              <div className="text-size-t-s text-color-brand margin-b-16">Visão</div>
              <p>{fnnsPage.vision}</p>
            </article>
            <article className="fnns-mvv_item" data-reveal="">
              <div className="text-size-t-s text-color-brand margin-b-16">Valores</div>
              <ul className="edition-list" role="list">
                {fnnsPage.values.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </article>
          </div>
          <div className="fnns-objectives">
            <div className="text-size-t-s text-color-secondary margin-b-16">Objetivos</div>
            <ol className="method-steps is-five" role="list">
              {fnnsPage.objectives.map((o, i) => (
                <li className="method-step" key={o}>
                  <span className="method-step_n tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <p>{o}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mw-666 margin-t-40">{fnns.b2b}</p>
        </div>
      </section>

      {/* c) editions */}
      <section className="padding-section-64" id="edicoes">
        <div className="padding-global">
          <SectionHead tag="Edições">
            Três edições, <span className="text-color-brand">um movimento</span>
          </SectionHead>
          <p className="mw-666 margin-b-32">
            De prova de conceito a referência nacional: em dois anos, o Fórum cresceu em participação e alcance
            internacional.
          </p>
          <EditionTabs tabs={editions.map((e) => ({ id: e.id, label: e.label, content: <EditionPanel e={e} /> }))} />
          <div className="fnns-seal-row">
            <img src={fnns.seal} loading="lazy" alt="Selo Evento Carbono Neutro" className="fnns-seal" />
            <p className="text-color-secondary mw-630">{fnns.carbon}</p>
          </div>
        </div>
      </section>

      {/* carbon-neutral certificate */}
      <section className="padding-section-64" id="carbono-neutro">
        <div className="padding-global">
          <div className="_12-col-grid">
            <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f85-1a9c8f82" className="margin-r-48 is-mobile-b-32">
              <img src={carbon.img} loading="lazy" alt="Certificado de cancelamento voluntário de 47 CERs emitido pela UNFCCC" className="radius-12 image-contain-white certificate-img" />
            </div>
            <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f87-1a9c8f82">
              <Tag>FNNS · Evento carbono neutro</Tag>
              <h2 className="text-size-h-xl margin-b-48--20">
                <span className="text-color-brand">47 CERs</span>
                {" cancelados"}
                <br />
                para um fórum neutro em carbono
              </h2>
              <div className="_2-col-grid is-tablet-1col is-gap-24">
                <p>{carbon.text}</p>
                <div className="mw-324 vflex is-gap-12 is-x-left">
                  <div>
                    <div className="text-size-b-xs text-color-secondary">Projeto</div>
                    <div className="text-weight-semibold">{carbon.project}</div>
                  </div>
                  <div>
                    <div className="text-size-b-xs text-color-secondary">Referência</div>
                    <div className="text-weight-semibold">{carbon.reference}</div>
                  </div>
                  <div>
                    <div className="text-size-b-xs text-color-secondary">Data do certificado</div>
                    <div className="text-weight-semibold">{carbon.date}</div>
                  </div>
                  <div>
                    <div className="text-size-b-xs text-color-secondary">Equivalente</div>
                    <div className="text-weight-semibold">47 toneladas de CO₂</div>
                  </div>
                </div>
                <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f97-1a9c8f82" className="button-arrow-gray">
                  <ButtonFilled href={`${nav.services}#gestao-de-carbono`}>Gestão de carbono</ButtonFilled>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* d) speakers */}
      <section className="padding-section-64" id="oradores">
        <div className="padding-global">
          <SectionHead tag="Oradores e moderadores">
            Quem dá <span className="text-color-brand">voz ao Fórum</span>
          </SectionHead>
          <div className="text-size-t-s text-color-secondary margin-b-16">Oradores</div>
          <PeopleGrid people={fnnsPage.speakers} />
          <div className="text-size-t-s text-color-secondary margin-b-16 margin-t-40">Moderadores</div>
          <PeopleGrid people={fnnsPage.moderators} />
          <div className="text-size-t-s text-color-secondary margin-b-16 margin-t-40">Organização</div>
          <PeopleGrid people={fnnsPage.organisers} />
        </div>
      </section>

      {/* e) gallery */}
      <section className="padding-section-64" id="galeria">
        <div className="padding-global">
          <SectionHead tag="Galeria">
            Momentos <span className="text-color-brand">do Fórum</span>
          </SectionHead>
          <GalleryLightbox
            groups={[
              { label: "2.ª edição · 2026", photos: fnnsPage.gallery["2a-edicao"] },
              { label: "1.ª edição · 2025", photos: fnnsPage.gallery["1a-edicao"] },
            ]}
          />
        </div>
      </section>

      {/* f) partners */}
      <section className="padding-section-64" id="parceiros">
        <div className="padding-global">
          <SectionHead tag="Parceiros">
            Quem <span className="text-color-brand">torna o Fórum possível</span>
          </SectionHead>
          <div className="partner-groups">
            {fnnsPage.partnerGroups.map((g) => (
              <div key={g.title} className="partner-group">
                <div className="text-size-t-s text-color-secondary margin-b-16">{g.title}</div>
                <div className="partner-group_grid">
                  {g.items.map((it, i) => (
                    <div className="partner-slot" key={`${it}-${i}`}>
                      <span>Logo · {it}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* g) testimonials */}
      <section className="padding-section-64 overflow-hidden" id="testemunhos">
        <div className="padding-global">
          <SectionHead tag="Testemunhos">
            O que dizem <span className="text-color-brand">os participantes</span>
          </SectionHead>
        </div>
        <div className="testimonials" aria-label="Testemunhos de participantes">
          <div className="testimonials_track">
            {[...fnnsPage.testimonials, ...fnnsPage.testimonials].map((t, i) => (
              <figure className="testimonial" key={i} aria-hidden={i >= fnnsPage.testimonials.length}>
                <blockquote>“{t}”</blockquote>
                <figcaption className="text-size-b-xs text-color-secondary">Participante do FNNS</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* h) FAQ */}
      <section className="padding-section-64" id="faq">
        <div className="padding-global">
          <div className="_12-col-grid">
            <div id="w-node-f0d9d5ce-4e01-e920-c9e1-2fb923631ea2-23631e9f" className="faq_left">
              <div>
                <Tag>FAQ</Tag>
                <h2 className="text-size-h-xl margin-b-28--16">
                  Perguntas
                  <br />
                  <span className="text-color-brand">sobre o Fórum</span>
                </h2>
                <p>Bilhetes, inscrição, transmissão, certificados e patrocínios.</p>
              </div>
            </div>
            <div id="w-node-f0d9d5ce-4e01-e920-c9e1-2fb923631eb6-23631e9f" className="faq_right">
              <div className="vflex is-gap-12--8">
                {fnnsPage.faq.map((f) => (
                  <div className="faq-item" key={f.q}>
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
        </div>
      </section>

      {/* i) sponsorship CTA */}
      <section className="padding-section-64" id="patrocinios">
        <div className="padding-global is-16">
          <div className="consult_body">
            <div id="w-node-b2f42ce2-85c1-6ad1-d8b7-820a3791357e-3791357d" className="consult_left">
              <div>
                <Tag white>Patrocínios & Parcerias</Tag>
                <h2 className="text-size-h-xl">Associe a sua marca ao Fórum da sustentabilidade em Angola.</h2>
              </div>
              <p>
                Deixe os seus dados e a organização do FNNS entra em contacto com as propostas, os benefícios e as
                condições de patrocínio e parceria disponíveis.
              </p>
            </div>
            <div className="consult_right">
              <div className="consult_form_wrapper w-form">
                <ContactForm
                  id="patrocinios-form"
                  formClass="consult_form"
                  title="Patrocínios & Parcerias"
                  button="Enviar pedido"
                  nodeIds={[
                    "w-node-b2f42ce2-85c1-6ad1-d8b7-820a3791358e-3791357d",
                    "w-node-b2f42ce2-85c1-6ad1-d8b7-820a3791358f-3791357d",
                    "w-node-b2f42ce2-85c1-6ad1-d8b7-820a37913590-3791357d",
                    "w-node-b2f42ce2-85c1-6ad1-d8b7-820a37913591-3791357d",
                  ]}
                />
                <div className="success-message w-form-done">
                  <div className="text-size-h-xl">Obrigado! Entraremos em contacto em breve.</div>
                </div>
                <div className="w-form-fail">
                  <div>Ocorreu um erro ao enviar o formulário.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
