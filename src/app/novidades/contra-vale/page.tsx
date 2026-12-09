import type { Metadata } from "next";
import { ManualFrame } from "@/components/ManualFrame";

export const metadata: Metadata = {
  title: "Contra-Vale: Vale-Troca no PDV | ArtSystem",
  description:
    "Aprenda a configurar e usar o Contra-Vale no PDV: cadastro da finalizadora, permissões, emissão do vale-troca e utilização como pagamento.",
};

export default function ContraValePage() {
  return (
    <div className="w-screen pt-32 px-4 lg:pt-52 lg:px-20 bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')] bg-cover bg-repeat-y bg-center">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700">
          <ManualFrame
            src="/docs/Manual_Contra_Vale.html"
            title="Contra-Vale (Vale-Troca no PDV) - AS_ERP / AS_SAT"
          />
        </div>
      </div>
    </div>
  );
}