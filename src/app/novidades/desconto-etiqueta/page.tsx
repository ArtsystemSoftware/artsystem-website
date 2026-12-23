import type { Metadata } from "next";
import { ManualFrame } from "@/components/ManualFrame";

export const metadata: Metadata = {
  title: "Desconto pelo Valor da Etiqueta no Caixa | ArtSystem",
  description:
    "Aprenda a dar desconto pelo valor da etiqueta no PDV: cancele o item, informe o preço da gôndola e o sistema calcula o desconto.",
};

export default function DescontoEtiquetaPage() {
  return (
    <div className="w-screen pt-32 px-4 lg:pt-52 lg:px-20 bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')] bg-cover bg-repeat-y bg-center">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700">
          <ManualFrame
            src="/docs/Manual_Desconto_Etiqueta.html"
            title="Desconto pelo Valor da Etiqueta no Caixa - AS_SAT / PDV"
          />
        </div>
      </div>
    </div>
  );
}
