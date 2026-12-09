import { describe, expect, it } from "vitest";
import {
  temConquistaConstancia,
  temConquistaMeioCaminho,
  temConquistaPrimeiroPasso,
} from "../src/calculations";
import type { Movimentacao } from "../src/types";

// Cria uma movimentação de exemplo para os testes.
function criarMovimentacao(
  data: string,
  tipo: Movimentacao["tipo"],
  valor = 10,
): Movimentacao {
  return {
    id: `${data}-${tipo}`,
    estudanteId: "E01",
    data,
    tipo,
    categoria: "mesada",
    valor,
  };
}

describe("conquista Primeiro passo", () => {
  it("concede a conquista se houver um depósito", () => {
    const movimentacoes = [
      criarMovimentacao("2026-11-03", "deposito"),
    ];

    expect(temConquistaPrimeiroPasso(movimentacoes)).toBe(true);
  });

  it("não concede a conquista sem movimentações", () => {
    expect(temConquistaPrimeiroPasso([])).toBe(false);
  });
});

describe("conquista Constância", () => {
  it("concede a conquista com depósitos em três semanas seguidas", () => {
    const movimentacoes = [
      criarMovimentacao("2026-11-03", "deposito"),
      criarMovimentacao("2026-11-10", "deposito"),
      criarMovimentacao("2026-11-17", "deposito"),
    ];

    expect(temConquistaConstancia(movimentacoes)).toBe(true);
  });

  it("não concede a conquista quando falta uma semana no meio", () => {
    const movimentacoes = [
      criarMovimentacao("2026-11-03", "deposito"),
      criarMovimentacao("2026-11-17", "deposito"),
    ];

    expect(temConquistaConstancia(movimentacoes)).toBe(false);
  });
});

describe("conquista Meio caminho", () => {
  it("concede a conquista quando o saldo chega à metade da meta", () => {
    expect(temConquistaMeioCaminho(100, 200)).toBe(true);
  });

  it("não concede a conquista com saldo negativo", () => {
    // Saldo negativo pode ocorrer quando as retiradas superam os depósitos.
    expect(temConquistaMeioCaminho(-10, 200)).toBe(false);
  });
});