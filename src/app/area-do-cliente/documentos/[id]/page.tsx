import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDownTrayIcon,
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import {
  blocosDescricao,
  documentoArquivoUrl,
  documentos,
  documentoVisualizavel,
  formatDocumentoDate,
} from "@/data/documentos";

type Props = { params: Promise<{ id: string }> };

function findDocumento(id: string) {
  return documentos.find((doc) => doc.id === id || encodeURIComponent(doc.id) === id);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = findDocumento((await params).id);
  return {
    title: `${doc?.titulo ?? "Documento"} | Área do Cliente | ArtSystem`,
    robots: { index: false, follow: false },
  };
}

export default async function DocumentoPage({ params }: Props) {
  const doc = findDocumento((await params).id);
  if (!doc) notFound();

  const arquivoUrl = documentoArquivoUrl(doc);
  const visualizavel = documentoVisualizavel(doc);

  return (
    <section>
      <Link
        href="/area-do-cliente/documentos"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-custom1 dark:text-gray-400"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        Voltar para documentos
      </Link>

      <div className="flex flex-col gap-5 p-6 mt-4 bg-white border shadow-sm rounded-2xl border-zinc-100 dark:border-zinc-700 dark:bg-[#171717] md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-3 text-xs">
            <span className="px-2 py-1 font-semibold rounded-full text-custom1 bg-custom1/10">{doc.categoria}</span>
            <span className="text-gray-500 dark:text-gray-400">{formatDocumentoDate(doc.data)}</span>
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">{doc.titulo}</h2>
        </div>

        <div className="flex flex-wrap gap-3 md:shrink-0">
          <a
            href={documentoArquivoUrl(doc, true)}
            download={doc.arquivo}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-custom1 transition hover:opacity-90"
          >
            <ArrowDownTrayIcon className="w-4 h-4" />
            Baixar
          </a>
          <a
            href={arquivoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-800 rounded-lg bg-zinc-200 transition hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
          >
            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            Abrir em nova aba
          </a>
        </div>
      </div>

      <div className="p-6 mt-6 space-y-4 leading-relaxed text-gray-700 bg-white border shadow-sm rounded-2xl border-zinc-100 dark:border-zinc-700 dark:bg-[#171717] dark:text-gray-300 lg:p-8">
        {blocosDescricao(doc.descricao).map((bloco, i) => {
          if (bloco.tipo === "titulo") {
            return (
              <h3 key={i} className="pt-2 text-lg font-bold text-gray-900 dark:text-white">
                {bloco.texto}
              </h3>
            );
          }
          if (bloco.tipo === "lista") {
            return (
              <ul key={i} className="pl-5 space-y-2 list-disc marker:text-custom1">
                {bloco.itens.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          }
          return <p key={i}>{bloco.texto}</p>;
        })}
      </div>

      {visualizavel ? (
        <>
          <div className="hidden mt-6 overflow-hidden bg-white border rounded-2xl border-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 md:block">
            <iframe
              src={`${arquivoUrl}#view=FitH`}
              title={doc.titulo}
              className="h-[75vh] min-h-[520px] w-full"
            />
          </div>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 md:hidden">
            No celular, use &quot;Abrir em nova aba&quot; ou &quot;Baixar&quot; para ver o documento.
          </p>
        </>
      ) : (
        <p className="p-6 mt-6 text-sm text-center text-gray-600 bg-white border rounded-2xl border-zinc-100 dark:border-zinc-700 dark:bg-[#171717] dark:text-gray-400">
          Este tipo de arquivo não pode ser exibido na página. Use &quot;Baixar&quot; para abrir no seu computador.
        </p>
      )}
    </section>
  );
}
