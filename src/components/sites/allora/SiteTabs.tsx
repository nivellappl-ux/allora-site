// The two entries of the platform: the ALLORA site and the FNNS site.
import Link from "next/link";
import { nav } from "./content";

export function SiteTabs({ active }: { active: "sustentabilidade" | "fnns" }) {
  const entries = [
    { id: "sustentabilidade", href: nav.home, label: "Sustentabilidade" },
    { id: "fnns", href: nav.fnns, label: "FNNS" },
  ];
  return (
    <nav className="home-hero_tabs_menu" aria-label="Sites">
      {entries.map((e) => (
        <Link
          key={e.id}
          href={e.href}
          className={`home-hero_tabs_link${active === e.id ? " is-active" : ""}`}
          aria-current={active === e.id ? "page" : undefined}
        >
          <div>{e.label}</div>
        </Link>
      ))}
    </nav>
  );
}
