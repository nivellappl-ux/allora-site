import type { Metadata } from "next";
import { FormacaoPage } from "@/components/sites/allora/pages/formacao";

export const metadata: Metadata = {
  title: "Formação Corporativa",
  description:
    "Programas práticos de sustentabilidade, ESG e gestão ambiental para lideranças e equipas. Academia ESG com 831 profissionais certificados.",
};

export default function Page() {
  return <FormacaoPage />;
}
