import type { Movimentacao } from "./types";

export function calcularSaldo(movimentacoes: Movimentacao[]): number {
  let saldo = 0;

  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo === "deposito") {
      saldo += movimentacao.valor;
    } else {
      saldo -= movimentacao.valor;
    }
  }

  return saldo;
}
export function calcularDepositosPorCategoria(
  movimentacoes: Movimentacao[],
): Record<string, number> {
  const totais: Record<string, number> = {};

  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo !== "deposito") {
      continue;
    }

    const categoria = movimentacao.categoria;
    const totalAtual = totais[categoria] ?? 0;
    totais[categoria] = totalAtual + movimentacao.valor;
  }

  return totais;
}