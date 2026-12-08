// Dados fictícios locais. Futuramente substituídos por uma fonte MCP (ver fonte.ts).
export type Conta = { id: string; banco: string; nome: string; numero: string; saldo: number };
export type Transacao = { data: string; descricao: string; categoria: string; valor: number; contaId: string };

export const contas: Conta[] = [
  { id: "cc", banco: "Banco Aurora", nome: "Conta Corrente", numero: "•••• 4821", saldo: 8432.57 },
  { id: "pp", banco: "Banco Aurora", nome: "Conta Poupança", numero: "•••• 9037", saldo: 21750.0 },
];

export const transacoes: Transacao[] = [
  { data: "2026-12-07", descricao: "Supermercado Pão Dourado", categoria: "Alimentação", valor: -312.45, contaId: "cc" },
  { data: "2026-12-06", descricao: "Restaurante Sabor da Casa", categoria: "Alimentação", valor: -89.9, contaId: "cc" },
  { data: "2026-12-05", descricao: "Posto Rota Sul", categoria: "Transporte", valor: -220.0, contaId: "cc" },
  { data: "2026-12-05", descricao: "Salário — Empresa Exemplo", categoria: "Receita", valor: 6500.0, contaId: "cc" },
  { data: "2026-12-04", descricao: "Aluguel Dezembro", categoria: "Moradia", valor: -2100.0, contaId: "cc" },
  { data: "2026-12-03", descricao: "Farmácia Vida", categoria: "Saúde", valor: -74.3, contaId: "cc" },
  { data: "2026-12-02", descricao: "Streaming Flix", categoria: "Lazer", valor: -39.9, contaId: "cc" },
  { data: "2026-12-02", descricao: "Padaria Trigo Fino", categoria: "Alimentação", valor: -28.6, contaId: "cc" },
  { data: "2026-12-01", descricao: "Conta de Energia", categoria: "Moradia", valor: -186.72, contaId: "cc" },
  { data: "2026-11-30", descricao: "Aplicação automática", categoria: "Investimento", valor: 500.0, contaId: "pp" },
  { data: "2026-11-29", descricao: "Loja Esportiva Ação", categoria: "Compras", valor: -459.0, contaId: "cc" },
  { data: "2026-11-28", descricao: "App de Delivery", categoria: "Alimentação", valor: -64.5, contaId: "cc" },
  { data: "2026-11-27", descricao: "Rendimento poupança", categoria: "Receita", valor: 112.4, contaId: "pp" },
];
