// "/historia": founding story, animated timeline and the founder's message.
import { ceo, nav } from "../content";
import { founder, keyNumbers, timeline } from "../content-extra";
import { RevealOnScroll } from "../Interactive";
import { SectionHead } from "../sections";
import { Breadcrumb, ButtonFilled, ButtonOutline, ImagePlaceholder, Tag } from "../ui";

export function HistoriaPage() {
  return (
    <main className="main-wrapper">
      <RevealOnScroll />
      <section className="padding-section-64-0">
        <div className="padding-global">
          <div className="historia-hero">
            <Breadcrumb href={nav.history} label="história" />
            <h1 className="text-size-h-title">
              A nossa <span className="text-color-brand">história</span>
            </h1>
            <p className="text-size-b-m text-weight-semibold mw-630">
              Desde 2016 a transformar a sustentabilidade numa ferramenta de gestão para empresas e instituições em Angola.
            </p>
          </div>
          <ul className="key-numbers" role="list">
            {keyNumbers.map((n) => (
              <li key={n.label} data-reveal="">
                <div className="key-numbers_value tabular-nums">{n.value}</div>
                <div className="text-size-b-xs text-color-secondary">{n.label}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="padding-section-64" id="nasce-a-allora">
        <div className="padding-global">
          <div className="_12-col-grid">
            <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f85-1a9c8f82" className="margin-r-48 is-mobile-b-32">
              <ImagePlaceholder label="Fotografia da fundação da ALLORA em breve" className="radius-12 is-about" />
            </div>
            <div id="w-node-_5e077714-1c21-4213-be37-36c21a9c8f87-1a9c8f82">
              <Tag>2016</Tag>
              <h2 className="text-size-h-xl margin-b-48--20">
                <span className="text-color-brand">Nasce</span> a ALLORA
              </h2>
              <div className="_2-col-grid is-tablet-1col is-gap-24">
                <p>{founder.bio}</p>
                <p className="mw-324">
                  O que começou com estudos e serviços ambientais tornou-se uma consultora de ESG e carbono com mais de
                  30 empresas acompanhadas, 831 profissionais certificados e o maior fórum de negócios sustentáveis do
                  país.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="padding-section-64" id="linha-do-tempo">
        <div className="padding-global">
          <SectionHead tag="Linha do tempo">
            De 2016 <span className="text-color-brand">ao 3.º FNNS</span>
          </SectionHead>
          <ol className="timeline" role="list">
            {timeline.map((t) => (
              <li className="timeline_item" key={t.title} data-reveal="">
                <div className="timeline_year">{t.year}</div>
                <span className="timeline_dot" aria-hidden="true" />
                <div className="timeline_body">
                  <h3 className="text-size-h-s margin-b-8">{t.title}</h3>
                  <p className="text-color-secondary">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="padding-section-64" id="mensagem">
        <div className="padding-global">
          <div className="founder-quote" data-reveal="">
            <Tag>Mensagem da fundadora</Tag>
            <blockquote className="founder-quote_text">“{founder.quote}”</blockquote>
            <p className="founder-quote_message">{founder.message} Cada projecto que realizamos é uma semente plantada no futuro de Angola.</p>
            <div className="ceo-letter_sign">
              <div>
                <img src={ceo.signature} alt={`Assinatura de ${founder.name}`} className="ceo-signature theme-light-only" />
                <img src={ceo.signatureWhite} alt={`Assinatura de ${founder.name}`} className="ceo-signature theme-dark-only" />
              </div>
              <div className="ceo-letter_sign_name">
                <div className="text-weight-semibold">{founder.name}</div>
                <div className="text-size-b-xs text-color-secondary">{founder.role}</div>
              </div>
            </div>
            <div className="hflex is-gap-12 is-wrap margin-t-40">
              <ButtonFilled href={nav.services}>Conhecer os serviços</ButtonFilled>
              <ButtonOutline href={nav.fnns}>Conhecer o FNNS</ButtonOutline>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
