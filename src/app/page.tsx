import type { Metadata } from "next";
import { HomePage } from "@/components/sites/allora/pages/home";

export const metadata: Metadata = {
  title: { absolute: "ALLORA — Construindo um Futuro Sustentável para Angola" },
  description:
    "Ajudamos empresas a crescerem de forma responsável, reduzindo riscos, criando impacto e gerando valor sustentável. Consultoria ESG, gestão de carbono e estudos ambientais.",
};

export default function Page() {
  return <HomePage />;
}
