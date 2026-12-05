// Shared navbar (same structure and interactions as the cloned design).
import Link from "next/link";
import { design, nav, projectHref, projects, services } from "./content";
import { NavLogo } from "./NavLogo";
import { ThemeToggle, ThemeToggleIcon } from "./ThemeToggle";
import { Arrow16, ButtonFilled, ButtonOutline, Caret12 } from "./ui";

function DropdownBlock({ href, title, wrapped = false }: { href: string; title: string; wrapped?: boolean }) {
  return (
    <Link href={href} className={`nav-link_dropdown_cms_block${wrapped ? " is-wrapped" : ""} w-inline-block`}>
      <h3 className="text-size-b-s">{title}</h3>
      <div className="nav-link_dropdown_cms_block_icon_wrapper">
        <div className="nav-link_dropdown_cms_block_icon">
          <Arrow16 />
        </div>
        <div className="nav-link_dropdown_cms_block_icon">
          <Arrow16 />
        </div>
      </div>
    </Link>
  );
}

function Dropdown({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div data-hover="true" data-delay="400" className="nav-link_dropdown w-dropdown">
      <div className="nav-link w-dropdown-toggle">
        <div>{label}</div>
        <Caret12 />
      </div>
      <nav className="nav-link_dropdown_nav w-dropdown-list">{children}</nav>
    </div>
  );
}

export function Navbar() {
  return (
    <div className="navbar">
      <div className="hide w-embed" />
      <div className="navbar_wrapper">
        <div className="navbar_body">
          <Link href="/" className="nav-brand w-inline-block" aria-label="ALLORA — início">
            <NavLogo />
          </Link>
          <div data-lenis-prevent="" className="nav-menu">
            <Dropdown label="Serviços">
              <div className="nav-link_dropdown_list">
                <div className="nav-link_dropdown_list_head">
                  <p className="text-size-h-s">Soluções ESG para o seu negócio</p>
                  <Link href={nav.services} className="nav-link_dropdown_link w-inline-block">
                    <div>{"Todos os serviços "}</div>
                    <Arrow16 color="white" />
                  </Link>
                </div>
                <div className="w-dyn-list">
                  <div role="list" className="nav-link_dropdown_cms w-dyn-items">
                    {services.slice(0, 4).map((s) => (
                      <div role="listitem" className="grow-if-possible w-dyn-item" key={s.slug}>
                        <DropdownBlock href={`${nav.services}#${s.slug}`} title={s.title} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Dropdown>
            <Link href={nav.training} className="nav-link">
              Formação Corporativa
            </Link>
            <Dropdown label="Projetos">
              <div className="nav-link_dropdown_list is-wrapped">
                <div className="nav-link_dropdown_list_head">
                  <p className="text-size-h-s">Projetos que transformam comunidades</p>
                </div>
                <div className="w-dyn-list">
                  <div role="list" className="nav-link_dropdown_cms w-dyn-items">
                    {projects.map((p) => (
                      <div role="listitem" className="grow-if-possible w-dyn-item" key={p.slug}>
                        <DropdownBlock href={projectHref(p)} title={p.title} wrapped />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Dropdown>
            <Link href={`${nav.about}#lideranca`} className="nav-link">
              Liderança
            </Link>
            <Dropdown label="Sobre nós">
              <div className="nav-link_dropdown_list">
                <div className="nav-link_dropdown_list_head">
                  <p className="text-size-h-s">Sustentabilidade na prática</p>
                  <div className="nav-link_dropdown_list_head_img">
                    <img src={design.navAbout} loading="lazy" alt="" className="image-cover" />
                  </div>
                </div>
                <div className="nav-link_dropdown_cms">
                  <DropdownBlock href={nav.history} title="A história da ALLORA" />
                  <DropdownBlock href={nav.fnns} title="FNNS · Fórum Nacional" />
                  <DropdownBlock href={`${nav.contacts}#faq`} title="Perguntas frequentes" />
                  <DropdownBlock href={nav.contacts} title="Os nossos contactos" />
                </div>
              </div>
            </Dropdown>
            <div className="nav_button_wrapper is-inner">
              <ButtonOutline href={nav.contacts}>Pedir consultoria</ButtonOutline>
              <ButtonFilled href={nav.services}>Os nossos serviços</ButtonFilled>
              <ThemeToggle />
            </div>
          </div>
          <div className="nav_button_wrapper">
            <div className="hide-tablet">
              <ButtonOutline href={nav.contacts} variant="no-arrow">
                Pedir consultoria
              </ButtonOutline>
            </div>
            <div className="hide-mobile">
              <ButtonFilled href={nav.services}>Os nossos serviços</ButtonFilled>
            </div>
            <div className="hide-mobile">
              <ThemeToggle />
            </div>
            <ThemeToggleIcon />
            <button data-w-id="0b0cf9d9-6dbf-01d2-9406-60e03e92e717" data-lenis-toggle="" className="nav-menu-buttton" aria-label="Menu">
              <div className="nav-menu_buttton-line is-top" />
              <div className="nav-menu_buttton-line is-middle" />
              <div className="nav-menu_buttton-line is-bottom" />
            </button>
          </div>
        </div>
      </div>
      <div className="navbar_underlay" />
    </div>
  );
}
