import type { Metadata } from "next";
import { HistoriaPage } from "@/components/sites/allora/pages/historia";

export const metadata: Metadata = {
  title: "A nossa história",
  description:
    "Fundada em 2016 por Nara Machado, a ALLORA transforma a sustentabilidade numa ferramenta de gestão para empresas e instituições em Angola.",
};

export default function Page() {
  return <HistoriaPage />;
}
