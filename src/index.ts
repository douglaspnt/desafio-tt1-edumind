import { readFileSync } from "node:fs";
import { gerarResultados } from "./results";
import type { DadosEntrada } from "./types";

// Abre o arquivo com os dados dos estudantes.
const conteudo = readFileSync("data/metas_poupanca.json", "utf8");

// Transforma o texto do arquivo em dados que o programa entende.
const dados = JSON.parse(conteudo) as DadosEntrada;

// Calcula os resultados e mostra-os como JSON no terminal.
const resultados = gerarResultados(dados);
console.log(JSON.stringify(resultados, null, 2));