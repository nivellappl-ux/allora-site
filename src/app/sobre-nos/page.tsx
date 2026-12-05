import type { Metadata } from "next";
import { AboutPage } from "@/components/sites/allora/pages/about";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "A ALLORA é uma empresa angolana especializada em sustentabilidade corporativa, consultoria ESG, gestão de carbono e inovação empresarial. Conheça a nossa missão, história e liderança.",
};

export default function Page() {
  return <AboutPage />;
}
