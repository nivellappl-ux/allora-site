import type { Metadata } from "next";
import { FnnsPage } from "@/components/sites/allora/pages/fnns";

export const metadata: Metadata = {
  title: "FNNS · Fórum Nacional de Negócios Sustentáveis",
  description:
    "O Fórum Nacional de Negócios Sustentáveis, organizado pela ALLORA, junta setor público, privado, academia, startups e juventude pela agenda ESG em Angola.",
  openGraph: { images: ["/img/fnns-logo.png"] },
};

export default function Page() {
  return <FnnsPage />;
}
