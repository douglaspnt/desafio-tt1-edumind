import type { DadosEntrada, ResultadoEstudante } from "./types";
import {
  calcularDepositosPorCategoria,
  calcularPercentualAtingido,
  calcularSaldo,
  temConquistaConstancia,
  temConquistaMeioCaminho,
  temConquistaPrimeiroPasso,
} from "./calculations";

export function gerarResultados(
  dados: DadosEntrada,
): ResultadoEstudante[] {
  const estudantes = new Set<string>();

  // Inclui estudantes que aparecem nas metas ou nas movimentações.
  for (const meta of dados.metas) {
    estudantes.add(meta.estudanteId);
  }

  for (const movimentacao of dados.movimentacoes) {
    estudantes.add(movimentacao.estudanteId);
  }

  const resultados: ResultadoEstudante[] = [];

  for (const estudanteId of estudantes) {
    // Um estudante pode ter movimentações sem ter uma meta cadastrada.
    // Nesse caso, a descrição, o valor da meta e o percentual serão null.
    const meta =
      dados.metas.find((item) => item.estudanteId === estudanteId) ?? null;

    const movimentacoes = dados.movimentacoes.filter(
      (item) => item.estudanteId === estudanteId,
    );

    const saldo = calcularSaldo(movimentacoes);
    const conquistas: ResultadoEstudante["conquistas"] = [];

    if (temConquistaPrimeiroPasso(movimentacoes)) {
      conquistas.push("Primeiro passo");
    }

    if (temConquistaConstancia(movimentacoes)) {
      conquistas.push("Constância");
    }

    if (temConquistaMeioCaminho(saldo, meta?.valorMeta ?? null)) {
      conquistas.push("Meio caminho");
    }

    resultados.push({
      estudanteId,
      descricaoMeta: meta?.descricao ?? null,
      valorMeta: meta?.valorMeta ?? null,
      saldoPoupado: saldo,
      depositosPorCategoria:
        calcularDepositosPorCategoria(movimentacoes),
      percentualAtingido: calcularPercentualAtingido(
        saldo,
        meta?.valorMeta ?? null,
      ),
      conquistas,
    });
  }

  return resultados;
}