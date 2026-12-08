import { describe, expect, it } from "vitest";
import { responder } from "@/lib/financeiro/agente";

const texto = (s: string) => s.replace(/\u00a0/g, " ");

describe("agente financeiro", () => {
  it("responde saldo e as 5 últimas transações na mesma pergunta", () => {
    const r = responder("Qual é meu saldo total e quais foram minhas últimas 5 transações?");
    expect(r.secoes).toHaveLength(2);
    expect(texto(r.secoes[0]!.texto)).toContain("R$ 30.182,57");
    expect(r.secoes[1]!.tabela?.linhas).toHaveLength(5);
    expect(r.secoes[1]!.tabela?.linhas[0]?.[0]).toBe("07/12/2026");
  });

  it("aceita a quantidade escrita por extenso", () => {
    const r = responder("quais foram minhas últimas três transações?");
    expect(r.secoes[0]!.tabela?.linhas).toHaveLength(3);
  });

  it("mantém 8 movimentações quando nenhum número é pedido", () => {
    const r = responder("Quais foram minhas últimas transações?");
    expect(r.secoes).toHaveLength(1);
    expect(r.secoes[0]!.tabela?.linhas).toHaveLength(8);
  });

  it("soma os gastos de uma categoria", () => {
    const r = responder("Quanto gastei com alimentação?");
    expect(r.secoes).toHaveLength(1);
    expect(texto(r.secoes[0]!.texto)).toContain("R$ 495,45");
  });

  it("diz o que sabe fazer quando não entende", () => {
    const r = responder("Você gosta de jazz?");
    expect(r.secoes).toHaveLength(1);
    expect(r.secoes[0]!.texto).toContain("Não entendi");
    expect(r.secoes[0]!.tabela).toBeUndefined();
  });
});
