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