import type { Metadata } from "next";
import { ContactsPage } from "@/components/sites/allora/pages/contacts";

export const metadata: Metadata = {
  title: "Contactos",
  description:
    "Peça uma consultoria à ALLORA. A nossa equipa analisa as necessidades da sua organização e apresenta uma solução personalizada.",
};

export default function Page() {
  return <ContactsPage />;
}
