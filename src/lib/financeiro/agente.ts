import { contas, transacoes, type Transacao } from "./dados";

export type Tabela = { colunas: string[]; linhas: string[][]; alinharDireita?: number[] };
export type Resposta = { texto: string; tabela?: Tabela; rodape?: string };

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const dataBR = (iso: string) => iso.split("-").reverse().join("/");

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const nomeConta = (id: string) => contas.find((c) => c.id === id)?.nome ?? id;

const linhasTx = (lista: Transacao[]) =>
  lista.map((t) => [dataBR(t.data), t.descricao, t.categoria, brl(t.valor)]);

const categorias = Array.from(new Set(transacoes.map((t) => t.categoria)));

export function responder(pergunta: string): Resposta {
  const q = norm(pergunta);

  if (/saldo|quanto (eu )?tenho|contas?\b/.test(q) && !/gast/.test(q)) {
    const total = contas.reduce((s, c) => s + c.saldo, 0);
    return {
      texto: `Você possui ${contas.length} contas. Seu saldo total é de ${brl(total)}.`,
      tabela: {
        colunas: ["Conta", "Número", "Saldo"],
        linhas: [...contas.map((c) => [`${c.nome} · ${c.banco}`, c.numero, brl(c.saldo)]), ["Total", "", brl(total)]],
        alinharDireita: [2],
      },
    };
  }

  if (/maior|principa|top/.test(q)) {
    const top = transacoes.filter((t) => t.valor < 0).sort((a, b) => a.valor - b.valor).slice(0, 5);
    return {
      texto: `Estes são seus 5 maiores gastos no período. O maior foi "${top[0]?.descricao}", de ${brl(Math.abs(top[0]?.valor ?? 0))}.`,
      tabela: { colunas: ["Data", "Descrição", "Categoria", "Valor"], linhas: linhasTx(top), alinharDireita: [3] },
    };
  }

  const cat = categorias.find((c) => q.includes(norm(c).slice(0, 6))) ?? (/comida|mercado|restaurante/.test(q) ? "Alimentação" : undefined);
  if (cat && /gast|quanto|despesa/.test(q)) {
    const lista = transacoes.filter((t) => t.categoria === cat && t.valor < 0);
    const total = lista.reduce((s, t) => s + t.valor, 0);
    return {
      texto: `Você gastou ${brl(Math.abs(total))} com ${cat.toLowerCase()} em ${lista.length} transações.`,
      tabela: { colunas: ["Data", "Descrição", "Categoria", "Valor"], linhas: linhasTx(lista), alinharDireita: [3] },
    };
  }

  if (/categoria|resumo|gast/.test(q)) {
    const mapa = new Map<string, number>();
    for (const t of transacoes) if (t.valor < 0) mapa.set(t.categoria, (mapa.get(t.categoria) ?? 0) + Math.abs(t.valor));
    const ordem = [...mapa.entries()].sort((a, b) => b[1] - a[1]);
    const total = ordem.reduce((s, [, v]) => s + v, 0);
    return {
      texto: `Seus gastos somam ${brl(total)}. Veja a divisão por categoria:`,
      tabela: { colunas: ["Categoria", "Total", "%"], linhas: ordem.map(([c, v]) => [c, brl(v), `${((v / total) * 100).toFixed(1)}%`]), alinharDireita: [1, 2] },
    };
  }

  if (/transa|movimenta|extrato|ultim|recente|lancamento/.test(q)) {
    const lista = [...transacoes].sort((a, b) => b.data.localeCompare(a.data)).slice(0, 8);
    return {
      texto: "Aqui estão suas 8 movimentações mais recentes:",
      tabela: { colunas: ["Data", "Descrição", "Categoria", "Valor"], linhas: linhasTx(lista), alinharDireita: [3] },
      rodape: `Contas: ${[...new Set(lista.map((t) => nomeConta(t.contaId)))].join(", ")}`,
    };
  }

  return {
    texto:
      "Não entendi sua pergunta. Posso ajudar com: saldo das contas, últimas transações, gastos por categoria (ex.: alimentação, transporte) e maiores gastos.",
  };
}
