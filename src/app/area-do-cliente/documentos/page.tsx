import type { Metadata } from "next";
import { documentos } from "@/data/documentos";

export const metadata: Metadata = {
  title: "Documentos | Área do Cliente | ArtSystem",
  robots: { index: false, follow: false },
};

function formatDate(value: string): string {
  const [year, month, day] = value.split("-");
  return day && month && year ? `${day}/${month}/${year}` : value;
}

export default function DocumentosPage() {
  const lista = [...documentos].sort((a, b) => b.data.localeCompare(a.data));

  return (
    <section>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Documentos</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Artigos e documentos disponíveis para você.
      </p>

      {lista.length === 0 ? (
        <div className="p-10 mt-6 text-center bg-white border rounded-2xl border-zinc-100 dark:border-zinc-700 dark:bg-[#171717]">
          <p className="text-gray-600 dark:text-gray-400">Nenhum documento disponível no momento.</p>
        </div>
      ) : (
        <ul className="grid gap-4 mt-6 md:grid-cols-2">
          {lista.map((doc) => (
            <li key={doc.id}>
              <a
                href={`/area-do-cliente/documentos/arquivo/${encodeURIComponent(doc.arquivo)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full p-6 transition bg-white border shadow-sm rounded-2xl border-zinc-100 hover:border-custom1 hover:shadow-lg dark:border-zinc-700 dark:bg-[#171717] dark:hover:border-custom1"
              >
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="px-2 py-1 font-semibold rounded-full text-custom1 bg-custom1/10">
                    {doc.categoria}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">{formatDate(doc.data)}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">{doc.titulo}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{doc.descricao}</p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
