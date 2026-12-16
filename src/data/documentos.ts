export interface Documento {
  id: string;
  titulo: string;
  /**
   * Texto exibido na página do documento. Blocos separados por linha em branco;
   * "## " no início vira subtítulo e "- " vira item de lista.
   * O primeiro parágrafo é usado como resumo no card da lista.
   */
  descricao: string;
  categoria: string;
  data: string;
  arquivo: string;
}

export const documentos: Documento[] = [
  {
    id: "glossario-visual-da-reforma-tributaria",
    titulo: "Glossário Visual da Reforma Tributária",
    descricao: `Você já se perdeu em meio às novas siglas da Reforma Tributária?

IBS, CBS, IS, Split Payment... Com tantas mudanças acontecendo, é normal surgirem dúvidas sobre os novos conceitos e como eles impactam o dia a dia das empresas.

Pensando nisso, a ArtSystem preparou um Glossário da Reforma Tributária: um material prático, ilustrado e de fácil entendimento, criado para ajudar você a compreender os principais termos da nova legislação sem complicação.

## O que você vai encontrar neste material?

- Explicações simples sobre IBS, CBS, Imposto Seletivo (IS) e outras siglas importantes.
- A relação entre os tributos atuais e o novo modelo de tributação.
- Os principais conceitos da fase de transição e o que muda na prática.
- Um guia rápido para consultar sempre que surgir alguma dúvida.

## Por que vale a pena conhecer esse material?

A Reforma Tributária vai mudar a forma como os tributos são calculados, destacados e recolhidos.

Quanto melhor você entender esses conceitos, mais preparado estará para adaptar seus processos, evitar erros e tomar decisões com segurança.

Na ArtSystem, estamos acompanhando de perto todas essas mudanças para manter nossos sistemas sempre atualizados e ajudar nossos clientes a passar por essa transição com tranquilidade.

Agora é só conferir o glossário abaixo e aproveitar esse material sempre que precisar. E, se surgir qualquer dúvida, nossa equipe está pronta para ajudar.`,
    categoria: "Reforma Tributária",
    data: "2026-11-17",
    arquivo: "glossario-visual-da-reforma-tributaria.pdf",
  },
];

export type BlocoDescricao =
  | { tipo: "titulo"; texto: string }
  | { tipo: "paragrafo"; texto: string }
  | { tipo: "lista"; itens: string[] };

/** Quebra a descrição em blocos (subtítulo, parágrafo, lista). */
export function blocosDescricao(descricao: string): BlocoDescricao[] {
  return descricao
    .split(/\n\s*\n/)
    .map((bloco) => bloco.trim())
    .filter(Boolean)
    .map((bloco): BlocoDescricao => {
      if (bloco.startsWith("## ")) return { tipo: "titulo", texto: bloco.slice(3).trim() };
      const linhas = bloco.split("\n").map((l) => l.trim());
      if (linhas.every((l) => l.startsWith("- "))) {
        return { tipo: "lista", itens: linhas.map((l) => l.slice(2).trim()) };
      }
      return { tipo: "paragrafo", texto: linhas.join(" ") };
    });
}

/** Parágrafos de abertura (antes do primeiro subtítulo ou lista), usados como resumo no card. */
export function resumoDescricao(descricao: string): string {
  const resumo: string[] = [];
  for (const bloco of blocosDescricao(descricao)) {
    if (bloco.tipo !== "paragrafo") break;
    resumo.push(bloco.texto);
  }
  return resumo.join(" ");
}

/** Converte "AAAA-MM-DD" em "DD/MM/AAAA". */
export function formatDocumentoDate(value: string): string {
  const [year, month, day] = value.split("-");
  return day && month && year ? `${day}/${month}/${year}` : value;
}

/** URL que entrega o arquivo do documento (protegida por sessão). */
export function documentoArquivoUrl(doc: Documento, download = false): string {
  return `/area-do-cliente/documentos/arquivo/${encodeURIComponent(doc.arquivo)}${download ? "?download" : ""}`;
}

/** Extensões que o navegador consegue exibir dentro da página. */
const VISUALIZAVEIS = [".pdf", ".png", ".jpg", ".jpeg", ".webp", ".txt"];

export function documentoVisualizavel(doc: Documento): boolean {
  const ext = doc.arquivo.slice(doc.arquivo.lastIndexOf(".")).toLowerCase();
  return VISUALIZAVEIS.includes(ext);
}
