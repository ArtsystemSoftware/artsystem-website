import type { Metadata } from "next";
import { ManualFrame } from "@/components/ManualFrame";

export const metadata: Metadata = {
  title: "Análise de Vendas por Fornecedor | ArtSystem",
  description:
    "Conheça a Análise de Vendas por Fornecedor do AS_ERP: estoque, preço, sugestão de compra e comparação das vendas com o mesmo período dos 2 anos anteriores.",
};

export default function AnaliseVendasFornecedorPage() {
  return (
    <div className="w-screen pt-32 px-4 lg:pt-52 lg:px-20 bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')] bg-cover bg-repeat-y bg-center">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700">
          <ManualFrame
            src="/docs/Manual_Analise_Vendas_Fornecedor.html"
            title="Análise de Vendas por Fornecedor - AS_ERP"
          />
        </div>
      </div>
    </div>
  );
}
