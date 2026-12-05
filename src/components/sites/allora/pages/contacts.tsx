// "Contactos": contacts-page design (hero with form) + FAQ.
import { design, nav } from "../content";
import { ContactForm, FaqSection } from "../sections";
import { Breadcrumb, Tag } from "../ui";

export function ContactsPage() {
  return (
    <main className="main-wrapper">
      <section className="padding-section-0-40" id="formulario">
        <div className="padding-global is-16">
          <div className="contacts-hero_body">
            <div className="contacts-hero_top">
              <div>
                <Tag>Confiança e parceria</Tag>
              </div>
              <div>
                <Breadcrumb href={nav.contacts} label="contactos" />
                <h1 className="text-size-h-title">
                  <span className="text-color-brand">{"Tem perguntas? "}</span>
                  Deixe o seu contacto
                  <br />e nós respondemos
                </h1>
              </div>
            </div>
            <div className="contacts-hero_bottom">
              <div className="contacts-hero_bottom_left">
                <p className="mw-454--402--none">
                  É simples: entre em contacto connosco através deste formulário, telefone, WhatsApp ou e-mail. A nossa
                  equipa analisará as necessidades da sua organização e apresentará uma solução personalizada para o seu
                  projeto.
                </p>
                <div className="contacts-hero_bottom_left_img">
                  <img src={design.contacts} loading="lazy" alt="" className="image-cover" />
                </div>
              </div>
              <div className="contacts-form_wrapper w-form">
                <ContactForm
                  id="contacto"
                  nodeIds={[
                    "w-node-_79cf85f7-e245-f62c-8f13-6ab2bf5cacaa-e3e51db2",
                    "w-node-_79cf85f7-e245-f62c-8f13-6ab2bf5cacab-e3e51db2",
                    "w-node-_79cf85f7-e245-f62c-8f13-6ab2bf5cacac-e3e51db2",
                    "w-node-_79cf85f7-e245-f62c-8f13-6ab2bf5cacad-e3e51db2",
                  ]}
                />
                <div className="w-form-done">
                  <div>Obrigado! Recebemos o seu contacto e responderemos em breve.</div>
                </div>
                <div className="w-form-fail">
                  <div>Ocorreu um erro ao enviar o formulário.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FaqSection />
    </main>
  );
}
