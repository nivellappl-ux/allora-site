"use client";

// Navbar brand: the ALLORA wordmark, or the FNNS logo while on the forum page.
import { usePathname } from "next/navigation";
import { Logo } from "./ui";

export function NavLogo() {
  const pathname = usePathname();
  if (pathname?.startsWith("/fnns")) {
    return <img src="/img/fnns-logo-compact.png" alt="FNNS — Fórum Nacional de Negócios Sustentáveis" className="nav-logo is-fnns" />;
  }
  return <Logo className="icon is-isa-logo nav-logo" />;
}
