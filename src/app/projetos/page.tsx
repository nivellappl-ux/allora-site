import type { Metadata } from "next";
import { ProjectsPage } from "@/components/sites/allora/pages/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Fórum Nacional de Negócios Sustentáveis, Papel Semente Angola, EcoBag Angola e Lavatórios Comunitários: projetos ALLORA com impacto ambiental, social e económico.",
};

export default function Page() {
  return <ProjectsPage />;
}
