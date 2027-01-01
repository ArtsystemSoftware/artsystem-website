import type { Metadata } from "next";
import { ManualFrame } from "@/components/ManualFrame";

export const metadata: Metadata = {
  title: "Listagem de Preços por Fornecedor | ArtSystem",
  description:
    "Conheça a nova Listagem de Preços por Fornecedor do AS_ERP: dias de sugestão, sugestão e pedido em caixas, grade com filtros e geração do pedido de compra.",
};

export default function ListagemPrecosFornecedorPage() {
  return (
    <div className="w-screen pt-32 px-4 lg:pt-52 lg:px-20 bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')] bg-cover bg-repeat-y bg-center">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700">
          <ManualFrame
            src="/docs/Manual_Listagem_Precos_Fornecedor.html"
            title="Listagem de Preços por Fornecedor - AS_ERP"
          />
        </div>
      </div>
    </div>
  );
}
