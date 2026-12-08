import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { responder, brl, type Resposta, type Secao } from "@/lib/financeiro/agente";
import { contas } from "@/lib/financeiro/dados";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agente Financeiro MCP — Assistente bancário" },
      { name: "description", content: "Converse com seu assistente financeiro sobre contas, saldos e transações (demonstração)." },
      { property: "og:title", content: "Agente Financeiro MCP" },
      { property: "og:description", content: "Assistente financeiro bancário em chat, com dados fictícios." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Msg = { autor: "agente" | "usuario"; resposta: Resposta };

const sugestoes = ["Qual é meu saldo?", "Quais foram minhas últimas transações?", "Quanto gastei com alimentação?", "Quais são meus maiores gastos?"];

const inicial: Msg = {
  autor: "agente",
  resposta: {
    secoes: [
      {
        texto:
          "Olá! Sou seu Agente Financeiro. Posso consultar suas contas, saldos e movimentações. Pergunte, por exemplo, qual é seu saldo ou quanto gastou com alimentação.",
      },
    ],
  },
};

function Index() {
  const [msgs, setMsgs] = useState<Msg[]>([inicial]);
  const [texto, setTexto] = useState("");
  const [pensando, setPensando] = useState(false);
  const fim = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fim.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, pensando]);

  function enviar(pergunta: string) {
    const p = pergunta.trim();
    if (!p || pensando) return;
    setMsgs((m) => [...m, { autor: "usuario", resposta: { secoes: [{ texto: p }] } }]);
    setTexto("");
    setPensando(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { autor: "agente", resposta: responder(p) }]);
      setPensando(false);
    }, 500);
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    enviar(texto);
  };

  return (
    <div className="flex h-dvh flex-col bg-background text-foreground">
      <div role="note" className="bg-warning px-4 py-2 text-center text-xs font-medium text-warning-foreground sm:text-sm">
        Ambiente demonstrativo — todos os dados apresentados são fictícios.
      </div>
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary font-bold text-primary-foreground">AF</div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold sm:text-lg">Agente Financeiro MCP</h1>
            <p className="truncate text-xs text-muted-foreground">Assistente bancário · dados locais</p>
          </div>
          <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
            <span className="size-2 rounded-full bg-success" /> Online
          </span>
        </div>
      </header>

      <div className="mx-auto flex min-h-0 w-full min-w-0 max-w-6xl flex-1 gap-6 px-0 lg:px-4 lg:py-4">
        <aside className="hidden w-72 shrink-0 flex-col gap-3 lg:flex">
          <h2 className="text-sm font-semibold text-muted-foreground">Suas contas</h2>
          {contas.map((c) => (
            <div key={c.id} className="rounded-2xl bg-gradient-primary p-4 text-primary-foreground shadow-elegant">
              <p className="text-xs opacity-80">{c.banco}</p>
              <p className="font-medium">{c.nome}</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight">{brl(c.saldo)}</p>
              <p className="mt-1 text-xs opacity-80">{c.numero}</p>
            </div>
          ))}
          <p className="mt-2 text-xs text-muted-foreground">
            Preparado para futura integração via MCP. Nenhuma conexão bancária real está ativa.
          </p>
        </aside>

        <main className="flex min-h-0 min-w-0 flex-1 flex-col border-border bg-card lg:rounded-2xl lg:border">
          <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
            {msgs.map((m, i) => (
              <Bolha key={i} msg={m} />
            ))}
            {pensando && <p className="text-sm text-muted-foreground">Agente está consultando…</p>}
            <div ref={fim} />
          </div>
          <div className="border-t p-3">
            <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
              {sugestoes.map((s) => (
                <button key={s} onClick={() => enviar(s)} className="shrink-0 rounded-full border bg-background px-3 py-1.5 text-xs hover:bg-accent">
                  {s}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex gap-2">
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Digite sua pergunta…"
                aria-label="Pergunta"
                className="min-w-0 flex-1 rounded-xl border bg-background px-4 py-2.5 text-sm outline-hidden focus:ring-2 focus:ring-ring"
              />
              <button type="submit" className="shrink-0 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50" disabled={!texto.trim() || pensando}>
                Enviar
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

function Bolha({ msg }: { msg: Msg }) {
  const usuario = msg.autor === "usuario";
  return (
    <div className={`flex ${usuario ? "justify-end" : "justify-start"}`}>
      <div className={`min-w-0 max-w-[92%] rounded-2xl px-4 py-3 text-sm sm:max-w-[80%] ${usuario ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted text-foreground"}`}>
        {msg.resposta.secoes.map((s, i) => (
          <div key={i} className={i > 0 ? "mt-3 border-t border-border/60 pt-3" : ""}>
            <SecaoBloco secao={s} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SecaoBloco({ secao }: { secao: Secao }) {
  const { texto, tabela, rodape } = secao;
  return (
    <>
        <p>{texto}</p>
        {tabela && (
          <div className="mt-3 overflow-x-auto rounded-lg border bg-card">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-secondary text-secondary-foreground">
                <tr>
                  {tabela.colunas.map((c, i) => (
                    <th key={c} className={`whitespace-nowrap px-3 py-2 font-semibold ${tabela.alinharDireita?.includes(i) ? "text-right" : "text-left"}`}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tabela.linhas.map((l, r) => (
                  <tr key={r} className="border-t">
                    {l.map((v, i) => (
                      <td key={i} className={`whitespace-nowrap px-3 py-2 ${tabela.alinharDireita?.includes(i) ? "text-right tabular-nums" : ""} ${v.startsWith("-R$") ? "text-destructive" : v.startsWith("R$") && tabela.colunas[i] === "Valor" ? "text-success" : ""} ${l[0] === "Total" ? "font-semibold" : ""}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {rodape && <p className="mt-2 text-xs text-muted-foreground">{rodape}</p>}
    </>
  );
}
