import type { Metadata } from "next";
import { ManualFrame } from "@/components/ManualFrame";

export const metadata: Metadata = {
  title: "Cartaz de Oferta de cara nova | ArtSystem",
  description:
    "Conheça o novo Cartaz de Oferta do AS_ERP: prévia da folha antes de imprimir, modelos de arte e personalização de cores, textos e tamanhos de letra.",
};

export default function CartazOfertaPage() {
  return (
    <div className="w-screen pt-32 px-4 lg:pt-52 lg:px-20 bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')] bg-cover bg-repeat-y bg-center">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700">
          <ManualFrame
            src="/docs/Manual_Cartaz_Oferta.html"
            title="Cartaz de Oferta de cara nova - AS_ERP"
          />
        </div>
      </div>
    </div>
  );
}
