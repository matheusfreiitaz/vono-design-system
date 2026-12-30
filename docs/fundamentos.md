# Fundamentos visuais

[← Início](../README.md) · [Componentes](componentes.md) · [Novo projeto](novo-projeto.md)

## Cor com função

A cor de marca identifica as ações e os detalhes. As cores semânticas comunicam o que aconteceu. Use os nomes das variáveis nos componentes para preservar esse significado ao trocar de tema.

| Variável | Claro | Escuro | Aplicação |
| --- | --- | --- | --- |
| `--vn-primary` | `#005799` | `#98D4FF` | Ação principal, links e foco |
| `--vn-accent` | `#F6921E` | `#F6921E` | Detalhes gráficos em pequenas áreas |
| `--vn-ink` | `#102C49` | `#EDF5FF` | Títulos e leitura |
| `--vn-muted` | `#526984` | `#B3C9DF` | Ajuda, datas e metadados |
| `--vn-canvas` | `#F5F8FB` | `#091827` | Fundo geral |
| `--vn-surface` | `#FFFFFF` | `#10273C` | Cartões e entradas |
| `--vn-border` | `#D8E4EF` | `#304962` | Separação decorativa |
| `--vn-control` | `#738BA3` | `#829EB9` | Borda de campos e ações secundárias |

Combine `good`, `warn` e `danger` com os respectivos fundos `-bg`. Escreva o estado por extenso. Reserve o laranja para ênfase gráfica e evite texto branco pequeno sobre ele.

## Hierarquia e leitura

A família começa com Inter quando instalada, segue para a fonte nativa e termina em Arial ou sans-serif. Não há download de fontes externas.

| Uso | Tamanho | Decisão de conteúdo |
| --- | --- | --- |
| Título de página | 1,8 a 2,7 rem | Explique a tarefa em uma linha curta |
| Título de seção | 1,4 rem | Agrupe informações relacionadas |
| Título de cartão | 1,05 rem | Nomeie o objeto ou indicador |
| Leitura e entradas | 1 rem | Preserve o zoom do navegador |
| Ajuda | 0,9 rem | Coloque junto do campo correspondente |

Uma página de tarefa deve ter um único título principal. Em um painel, coloque no topo a informação que ajuda a decidir a próxima ação. Prefira “Revisar cadastro” a “Clique aqui”.

## Composição

- `--vn-space-1` a `--vn-space-7` correspondem a 4, 8, 12, 16, 24, 32 e 48 px. Use 8 entre rótulo e ação, 16 entre elementos relacionados e 24 ou mais entre grupos.
- Use raio de 8 px para detalhes, 12 px para controles e 20 px para superfícies. O selo usa extremidades totalmente arredondadas.
- O grid distribui colunas de pelo menos 240 px, respeitando contêineres menores. Abaixo de 480 px os cartões reduzem o preenchimento.
- Prefira uma coluna em formulários no celular. Deixe rótulos longos quebrarem linha e teste nomes reais extensos com texto fictício.
- Use a sombra para distinguir superfícies. Evite acumular cartões dentro de cartões.

## Movimento e acessibilidade

As transições de botão usam 160 ms. Os três pontos do indicador pulsam em 1,4 s com fases distintas. O modo de movimento reduzido remove essas animações. Mantenha uma mensagem textual durante a espera.

Teste foco visível, ampliação de 200%, navegação completa por teclado e a leitura dos erros com tecnologia assistiva. Ao trocar cores, confira o contraste em ambos os temas. A verificação automatizada deste projeto cobre apenas parte dessa revisão.
