import type { Movimentacao } from "./types";

// Arredonda um valor para duas casas decimais, como dinheiro.
function arredondarDinheiro(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

export function calcularSaldo(movimentacoes: Movimentacao[]): number {
  let saldo = 0;

  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo === "deposito") {
      saldo += movimentacao.valor;
    } else {
      saldo -= movimentacao.valor;
    }
  }

 return arredondarDinheiro(saldo);
}
export function calcularDepositosPorCategoria(
  movimentacoes: Movimentacao[],
): Record<string, number> {
  const totais: Record<string, number> = {};

  // Soma cada depósito na categoria correspondente.
  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo !== "deposito") {
      continue;
    }

    const categoria = movimentacao.categoria;
    const totalAtual = totais[categoria] ?? 0;
    totais[categoria] = totalAtual + movimentacao.valor;
  }

  // Arredonda os totais para centavos.
  for (const [categoria, valor] of Object.entries(totais)) {
    totais[categoria] = arredondarDinheiro(valor);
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
// Encontra a segunda-feira da semana de uma data.
function inicioDaSemana(data: string): string {
  const [anoTexto, mesTexto, diaTexto] = data.split("-");

  if (!anoTexto || !mesTexto || !diaTexto) {
    throw new Error(`Data inválida: ${data}`);
  }

  const ano = Number(anoTexto);
  const mes = Number(mesTexto);
  const dia = Number(diaTexto);
  const dataUtc = new Date(Date.UTC(ano, mes - 1, dia));
  const diaDaSemana = dataUtc.getUTCDay();

  // Conta quantos dias voltar até segunda-feira.
  const diasDesdeSegunda = (diaDaSemana + 6) % 7;
  dataUtc.setUTCDate(dataUtc.getUTCDate() - diasDesdeSegunda);

  return dataUtc.toISOString().slice(0, 10);
}

// Avança uma semana a partir de uma segunda-feira.
function proximaSemana(segunda: string): string {
  const dataUtc = new Date(`${segunda}T00:00:00Z`);
  dataUtc.setUTCDate(dataUtc.getUTCDate() + 7);

  return dataUtc.toISOString().slice(0, 10);
}

export function temConquistaConstancia(
  movimentacoes: Movimentacao[],
): boolean {
  const semanasComDeposito = new Set<string>();

  // Guarda a segunda-feira de cada semana que teve um depósito.
  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo === "deposito") {
      semanasComDeposito.add(inicioDaSemana(movimentacao.data));
    }
  }

  // Procura uma semana seguida pelas duas semanas seguintes.
  for (const semana of semanasComDeposito) {
    const semanaSeguinte = proximaSemana(semana);
    const terceiraSemana = proximaSemana(semanaSeguinte);

    if (
      semanasComDeposito.has(semanaSeguinte) &&
      semanasComDeposito.has(terceiraSemana)
    ) {
      return true;
    }
  }

  return false;
}
export function temConquistaMeioCaminho(
  saldo: number,
  valorMeta: number | null,
): boolean {
  if (valorMeta === null || valorMeta <= 0) {
    return false;
  }

  return saldo >= valorMeta / 2;
}