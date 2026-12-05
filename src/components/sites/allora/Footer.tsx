// Shared footer: consultation CTA (red ESG background) + site map.
import Link from "next/link";
import { ceo, company, nav, standards } from "./content";
import { ButtonFilled, Logo, Tag } from "./ui";

export function Footer() {
  return (
    <footer className="footer">
      <div className="padding-global is-16">
        <div className="cta_body">
          <div>
            <Tag white>Confiança e parceria</Tag>
            <div className="text-color-white margin-b-48--32">
              <h2 className="text-size-h-xl is-32-tablet_28-mobile">
                <span className="opacity-50">Não sabe por onde começar?</span>
                <br />
                Fale com a nossa equipa
                <br />
                de especialistas
              </h2>
            </div>
            <ButtonFilled href={nav.contacts} white>
              Pedir consultoria
            </ButtonFilled>
          </div>
          <div>
            <div className="cta-comment">
              <p>
                A equipa ALLORA analisa as necessidades da sua organização e apresenta uma solução personalizada — da
                estratégia ESG à gestão de carbono e aos estudos ambientais.
              </p>
              <div className="hflex is-gap-20--12 is-y-center">
                <div className="person-img_80x80 margin-b-0">
                  <img src={ceo.photo} loading="lazy" alt={ceo.name} className="image-cover is-ceo-face" />
                </div>
                <div>
                  <div className="text-size-b-m text-weight-semibold margin-b-4">{ceo.name}</div>
                  <p>{ceo.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer_body">
          <div className="footer_left">
            <Link href="/" className="footer-brand w-inline-block" aria-label="ALLORA — início">
              <Logo className="image-contain" />
            </Link>
            <div className="footer_policy">
              <div className="hflex is-gap-8 margin-b-16--8--8">
                <Link href={nav.contacts} className="footer-link">
                  Termos e Condições
                </Link>
                <div>|</div>
                <Link href={nav.contacts} className="footer-link">
                  Política de Privacidade
                </Link>
              </div>
              <p className="margin-b-8">{company.areas}</p>
              <p>{company.legal} Todos os direitos reservados.</p>
            </div>
          </div>
          <div className="footer_right">
            <div>
              <div className="text-size-t-s text-color-secondary margin-b-16">Navegação</div>
              <div className="vflex is-gap-12 is-x-left">
                <Link href={nav.about} className="footer-link">
                  Sobre a ALLORA
                </Link>
                <Link href={nav.history} className="footer-link">
                  A nossa história
                </Link>
                <Link href={nav.services} className="footer-link">
                  Serviços
                </Link>
                <Link href={nav.training} className="footer-link">
                  Formação Corporativa
                </Link>
                <Link href={nav.projects} className="footer-link">
                  Projetos
                </Link>
                <Link href={nav.fnns} className="footer-link">
                  FNNS
                </Link>
                <Link href={`${nav.about}#lideranca`} className="footer-link">
                  Liderança
                </Link>
                <Link href={`${nav.contacts}#faq`} className="footer-link">
                  Perguntas frequentes
                </Link>
                <Link href={nav.contacts} className="footer-link">
                  Contactos
                </Link>
              </div>
            </div>
            <div>
              <div className="text-size-t-s text-color-secondary margin-b-16">Quem somos</div>
              <p className="margin-b-24">{company.short}</p>
              <div className="text-size-t-s text-color-secondary margin-b-16">Contactos</div>
              <div className="vflex is-gap-8 is-x-left footer-contacts">
                <div>{company.address}</div>
                {company.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>
                    {p}
                  </a>
                ))}
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
              <div className="footer-socials">
                {company.socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer">
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="margin-b-200--40">
                <div className="text-size-t-s text-color-secondary margin-b-16">Normas que seguimos</div>
                <div className="vflex is-gap-12 is-x-left">
                  {standards.map((s) => (
                    <div key={s}>{s}</div>
                  ))}
                </div>
              </div>
              <div className="text-color-brand">{company.tagline}</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
