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

export function calcularPercentualAtingido(
  saldo: number,
  valorMeta: number | null,
): number | null {
  if (valorMeta === null || valorMeta <= 0) {
    return null;
  }

  const percentual = (saldo / valorMeta) * 100;
  return Number(percentual.toFixed(2));
}
export function temConquistaPrimeiroPasso(
  movimentacoes: Movimentacao[],
): boolean {
  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo === "deposito") {
      return true;
    }
  }

  return false;
}