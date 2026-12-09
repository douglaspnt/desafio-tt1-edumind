## Decisões do projeto

- Se o estudante não tiver movimentações, o saldo é zero e ele não recebe conquistas.
- Retiradas diminuem o saldo. Se elas forem maiores que os depósitos, o saldo e o percentual podem ficar negativos.
- O percentual não é limitado a 100%; por isso, pode mostrar que o estudante ultrapassou a meta.
- Se houver movimentações sem meta cadastrada, o estudante aparece no resultado com meta e percentual `null`.
- A conquista “Constância” exige depósitos em três semanas seguidas, de segunda a domingo.
- Somente depósitos entram na soma por categoria. Os valores em dinheiro são arredondados para duas casas decimais.

## Proposta de organização no Firestore

- `estudantes/{estudanteId}`: documento com o identificador e apenas os dados necessários.
- `estudantes/{estudanteId}/metas/{metaId}`: descrição e valor da meta.
- `estudantes/{estudanteId}/movimentacoes/{movimentacaoId}`: data, tipo, categoria e valor.
- As regras de acesso devem permitir que cada estudante veja apenas seus próprios dados.
- A aplicação deve validar datas, tipos de movimentação e valores antes de salvar.

## Proteção dos dados dos estudantes

- Usar identificadores em vez de nomes sempre que possível.
- Guardar somente as informações necessárias para o funcionamento do módulo.
- Exigir autenticação para acessar os dados.
- Restringir o acesso às informações de cada estudante pelas regras do Firestore.
- Não publicar dados reais de estudantes nem credenciais no repositório.
- Definir com a instituição por quanto tempo os dados serão mantidos e quando serão apagados.

## Declaração de uso de inteligência artificial

Usei IA neste desafio: **Sim**.

| Parte do desafio | Ferramenta de IA | Para que usei | O que conferi depois |
|---|---|---|---|
| Código, testes e README | OpenAI Codex (GPT-6) | Receber explicações e orientação para implementar o módulo, criar testes e corrigir erros | Executei o programa, rodei os seis testes e o `typecheck`; acompanhei e revisei as alterações |

Prompts principais: pedi orientação passo a passo para criar o módulo TT-1, entender o código, implementar os cálculos e conquistas e corrigir os erros encontrados.