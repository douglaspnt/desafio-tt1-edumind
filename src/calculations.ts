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