import type { Metadata } from "next";
import { ManualFrame } from "@/components/ManualFrame";

export const metadata: Metadata = {
  title: "Melhorias no Menu Principal | ArtSystem",
  description:
    "Conheça as melhorias no Menu Principal do AS_ERP: nova tela de acesso, Menu de Atalhos, temas, cabeçalho com links rápidos, notificações e pesquisa de rotinas.",
};

export default function MenuPrincipalPage() {
  return (
    <div className="w-screen pt-32 px-4 lg:pt-52 lg:px-20 bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')] bg-cover bg-repeat-y bg-center">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-700">
          <ManualFrame
            src="/docs/Novidade_Menu_Principal.html"
            title="Melhorias no Menu Principal - AS_ERP"
          />
        </div>
      </div>
    </div>
  );
}
