import type { Metadata } from "next";
import { ServicesPage } from "@/components/sites/allora/pages/services";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Consultoria ESG, Gestão de Carbono, Estudos de Impacte Ambiental (EIA), Planos de Gestão Ambiental (PGA), Formação Corporativa e eventos sustentáveis.",
};

export default function Page() {
  return <ServicesPage />;
}
