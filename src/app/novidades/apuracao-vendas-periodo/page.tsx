import type { Metadata } from "next";
import { ManualFrame } from "@/components/ManualFrame";

export const metadata: Metadata = {
  title: "Apuração de Vendas Por Período | ArtSystem",
  description:
    "Conheça a nova Apuração de Vendas Por Período do AS_ERP: filtros, tabela e gráficos interativos, abas de resultado, recursos da grade e exportação para o Excel.",
};

export default function ApuracaoVendasPeriodoPage() {
  return (
    <div className="w-screen pt-32 px-4 lg:pt-52 lg:px-20 bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')] bg-cover bg-repeat-y bg-center">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700">
          <ManualFrame
            src="/docs/Manual_Apuracao_Vendas_Periodo.html"
            title="Apuração de Vendas Por Período - AS_ERP"
          />
        </div>
      </div>
    </div>
  );
}
