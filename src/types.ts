export interface Meta {
  estudanteId: string;
  descricao: string;
  valorMeta: number;
}

export interface Movimentacao {
  id: string;
  estudanteId: string;
  data: string;
  tipo: "deposito" | "retirada";
  categoria: string;
  valor: number;
}

export interface DadosEntrada {
  metas: Meta[];
  movimentacoes: Movimentacao[];
}

export type Conquista =
  | "Primeiro passo"
  | "Constância"
  | "Meio caminho";

export interface ResultadoEstudante {
  estudanteId: string;
  descricaoMeta: string | null;
  valorMeta: number | null;
  saldoPoupado: number;
  depositosPorCategoria: Record<string, number>;
  percentualAtingido: number | null;
  conquistas: Conquista[];
}