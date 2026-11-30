# Organização do CSS

Edite os estilos nesta pasta. [src/styles.css](../styles.css) é a entrada que
reúne os módulos do painel na ordem em que são aplicados. O build expande os
imports locais e incorpora o CSS ao HTML final, junto do JavaScript. O navegador
não precisa carregar arquivos CSS adicionais na versão publicada.

Este guia detalha a [organização dos arquivos no README principal](../../README.md#organização-dos-arquivos-e-do-css).
Os links abaixo são relativos a `src/css/` e abrem os respectivos fontes no GitHub.

## Onde editar os estilos

| Área | Arquivos para editar | O que controlam |
| --- | --- | --- |
| Estilos gerais | [geral.css](geral.css) | Variáveis de cor do tema, tipografia, botões, campos, painéis, diálogos e regras base compartilhadas. |
| Meus produtos | [listagem.css](produtos/listagem.css), [resultados.css](produtos/resultados.css) e [cadastro.css](produtos/cadastro.css) | Lista, busca, ordenação, distribuição dos resultados e cadastro compacto com suas abas no celular. |
| Catálogo, pendências e CSV | [catalogo.css](produtos/catalogo.css), [importacao.css](produtos/importacao.css) e [custos-csv.css](produtos/custos-csv.css) | Anúncios pendentes, revisão de importação e comparação de custos por SKU. |
| Montar kits | [montagem.css](kits/montagem.css) e [selecao.css](kits/selecao.css) | Largura das colunas, campos da montagem, seleção e quantidades dos componentes, prévia de preços, kits salvos e abas no celular. |
| Gestão de Ads | [gestao.css](ads/gestao.css) e [historico.css](ads/historico.css) | Resumo, cartões azuis, projeções e conciliações; filtros, comparativo por períodos e tabela com rolagem horizontal. |
| Campos de Ads e ROAS | [campos.css](ads/campos.css) | Apresentação do percentual de Ads e do ROAS equivalente nos formulários de produtos e kits. |
| Componentes compartilhados | [cartoes-preco.css](componentes/cartoes-preco.css), [indicadores.css](componentes/indicadores.css) e [utilitarios.css](componentes/utilitarios.css) | Cartões de marketplace, selos, lucros, status e classes de apresentação reutilizadas entre telas. |
| Cabeçalho e navegação | [cabecalho.css](layout/cabecalho.css) e [menu.css](layout/menu.css) | Marca, cabeçalho e menu lateral, incluindo recolhimento no computador e abertura no celular. |
| Integração e sincronização | [mercado-livre.css](integracoes/mercado-livre.css) e [sincronizacao.css](sincronizacao.css) | Apresentação das consultas do Mercado Livre, avisos do catálogo compartilhado e revisão de conflitos. |
| Entrada e documentos | [acesso.css](acesso.css) e [documentos.css](documentos.css) | Tela de entrada e aceites; aparência compartilhada pelos termos de uso e pela política de privacidade. |

## Como escolher o arquivo

- Para mudar o fundo e a fonte do painel inteiro, comece por `geral.css`.
- Para ajustar a lista ou os resultados de Meus produtos, confira
  `produtos/listagem.css` e `produtos/resultados.css`. O formulário de novo produto
  e suas abas ficam em `produtos/cadastro.css`.
- Para ajustar a largura de “Monte seu kit”, use `kits/montagem.css`. A seleção
  dos componentes e suas quantidades também tem regras em `kits/selecao.css`.
- Para alterar o comparativo semanal de Ads, use `ads/historico.css`. Resumo,
  cartões, projeções e conciliações ficam em `ads/gestao.css`.
- Se a mudança for em um cartão de marketplace usado por produtos e kits,
  confira `componentes/cartoes-preco.css` e as adaptações da tela correspondente.
  Uma mudança compartilhada deve ser conferida nas duas telas.

## Ordem dos imports

A sequência abaixo corresponde aos 20 imports de [src/styles.css](../styles.css),
de cima para baixo. O caminho de cada import parte de `src/styles.css`; os links
da tabela partem deste guia, em `src/css/`, e abrem os arquivos correspondentes.

| Ordem | Caminho no import | Função do arquivo |
| --- | --- | --- |
| 1 | [./css/geral.css](geral.css) | Base do painel: variáveis do tema, tipografia, botões, campos, painéis, diálogos e componentes compartilhados. |
| 2 | [./css/kits/selecao.css](kits/selecao.css) | Estrutura base da seleção de componentes, quantidades, resumos, preços e kits salvos. |
| 3 | [./css/produtos/listagem.css](produtos/listagem.css) | Listagem de produtos, apresentação em telas pequenas e estilos de importação CSV. |
| 4 | [./css/layout/cabecalho.css](layout/cabecalho.css) | Identidade da Conduz Cobre e distribuição do cabeçalho. |
| 5 | [./css/integracoes/mercado-livre.css](integracoes/mercado-livre.css) | Apresentação da consulta de anúncios, categorias e logística do Mercado Livre. |
| 6 | [./css/produtos/cadastro.css](produtos/cadastro.css) | Formulário compacto de produto, blocos de taxas e cotações, ajuda e abas. |
| 7 | [./css/componentes/indicadores.css](componentes/indicadores.css) | Cores de risco, selos, legendas e resumos de lucro. |
| 8 | [./css/componentes/cartoes-preco.css](componentes/cartoes-preco.css) | Cartões compartilhados de marketplace, preço, lucro e composição dos custos. |
| 9 | [./css/produtos/resultados.css](produtos/resultados.css) | Distribuição dos resultados de precificação e adaptações dos cartões e dos kits salvos nas diferentes telas. |
| 10 | [./css/kits/montagem.css](kits/montagem.css) | Editor de kits, largura das colunas, cotação, prévia de preços e adaptação ao espaço disponível. |
| 11 | [./css/ads/campos.css](ads/campos.css) | Campos de percentual de Ads e selo de ROAS equivalente nos formulários de produtos e kits. |
| 12 | [./css/produtos/catalogo.css](produtos/catalogo.css) | Catálogo compacto, busca, ações, apresentação de publicidade e anúncios desativados. |
| 13 | [./css/ads/gestao.css](ads/gestao.css) | Publicidade consultada, resumo, cartões azuis, estimativas, projeções e conciliações. |
| 14 | [./css/ads/historico.css](ads/historico.css) | Comparativo de Ads por períodos, filtros, tabela com rolagem e controles de exportação. |
| 15 | [./css/sincronizacao.css](sincronizacao.css) | Avisos do catálogo compartilhado, revisão de conflitos e apresentação dos relatórios salvos. |
| 16 | [./css/layout/menu.css](layout/menu.css) | Menu lateral, recolhimento no computador, atalhos e navegação no celular. |
| 17 | [./css/produtos/importacao.css](produtos/importacao.css) | Revisão da importação do catálogo do Mercado Livre e anúncios pendentes de cadastro. |
| 18 | [./css/acesso.css](acesso.css) | Tela de entrada, identificação da pessoa e aceites dos documentos. |
| 19 | [./css/produtos/custos-csv.css](produtos/custos-csv.css) | Revisão de custos por SKU, comparação de valores e controles de seleção. |
| 20 | [./css/componentes/utilitarios.css](componentes/utilitarios.css) | Classes de apresentação fixa para ações, rodapé, restauração de backup e notas dos kits. |

As páginas de termos e privacidade incorporam [documentos.css](documentos.css)
em suas próprias montagens, conforme a seção de documentos deste guia.

### Por que preservar a sequência

O build expande os imports nessa ordem e incorpora o resultado ao HTML. A
sequência mantém a cascata validada antes da separação dos arquivos: módulos
posteriores ajustam algumas regras de base. Por isso, arquivos da mesma pasta
nem sempre aparecem juntos; ordenar os imports por nome ou por tela pode mudar
o resultado.

Quando duas declarações aplicáveis têm a mesma prioridade na cascata e a mesma
especificidade, prevalece a que aparece depois. Regras com `!important`, seletores
mais específicos e condições de `@media` ou `@container` também influenciam o
resultado; estar no fim do arquivo não faz uma regra vencer em todos os casos.

Um exemplo existente é `.saved-kits`: `kits/selecao.css` define a grade base
com duas colunas, e `produtos/resultados.css`, carregado depois, redefine essa
grade para uma coluna. As duas declarações usam o mesmo seletor. Inverter esses
imports pode mudar a disposição dos kits no computador mesmo sem editar nenhuma
declaração. As regras para telas menores também devem ser conferidas.

Na manutenção de rotina, preserve a ordem atual. Uma reorganização da sequência
exige revisar as regras que se sobrepõem e conferir Meus produtos, Montar kits e
Gestão de Ads em tamanhos de computador e celular.

### Como incluir um módulo

Ao criar um módulo, inclua seu import relativo em uma linha própria do arquivo
de entrada, escolhendo sua posição em relação à base e às adaptações existentes,
por exemplo:

```css
@import "./css/componentes/novo-componente.css";
```

Esse caminho parte de `src/styles.css`. Use imports relativos de arquivos `.css`
dentro de `src/`. A montagem rejeita imports circulares, caminhos fora dos fontes
e formatos não suportados. As regras ficam no módulo correspondente; o arquivo
de entrada reúne os imports.

## Adaptação ao computador e ao celular

Mantenha as regras `@media` e `@container` junto dos estilos do componente, no
mesmo arquivo. Assim, um ajuste da tela pode ser conferido junto de suas versões
para computador e celular.

Verifique também os módulos compartilhados: a aparência de um cartão de preço,
por exemplo, pode receber adaptações em `produtos/resultados.css` e
`kits/montagem.css`. Evite adicionar uma regra geral quando o ajuste pertence
somente a uma tela.

## Estilos fixos e valores dinâmicos

Use classes para apresentação fixa. Os valores de `--ads-strength` e
`--cell-blue` continuam definidos por item porque a intensidade do azul depende
das métricas de Ads. As regras visuais que utilizam esses valores ficam nos
módulos de publicidade. Alterações de aparência devem preservar essa ligação
com os dados.

## Termos de uso e política de privacidade

Os documentos usam [documentos.css](documentos.css), sem importar os estilos do
painel. Edite esse arquivo para mudar os dois documentos de maneira consistente;
seus templates ficam em [src/termos.html](../termos.html) e
[src/privacidade.html](../privacidade.html). O CSS também é incorporado às páginas
durante a montagem.

## Build e conferência visual

Na raiz do projeto, com Node.js 24 instalado, execute após mudar os estilos:

```sh
npm run build
```

O comando executa os testes antes de gerar o `index.html` da raiz e os arquivos
de `dist/`. Faça as alterações nos fontes: não edite diretamente esses arquivos
gerados, pois a próxima montagem substitui seu conteúdo. A pasta `dist/` não
precisa ser enviada ao GitHub. Veja também [como registrar alterações](../../README.md#registrar-alterações).

O HTML reúne os estilos e scripts em um arquivo, mas o login, o catálogo
compartilhado e as consultas da versão atual exigem o site hospedado e uma sessão
válida.

Depois de alterar CSS, confira Meus produtos, Montar kits e Gestão de Ads em
tamanhos de computador e celular, incluindo menu, formulários, cartões e rolagem
das tabelas. Os testes automatizados não substituem essa conferência visual.
Durante a revisão visual, não salve alterações nos cadastros reais.

## Conferência dos 20 links

Em **27/11/2026**, os 20 links da [tabela de imports](#ordem-dos-imports) foram
abertos individualmente no navegador, no GitHub, em tela de computador e em
celular simulado.

| Ambiente | Resultado |
| --- | --- |
| Computador | **20 de 20** arquivos abertos e carregados corretamente. |
| Celular simulado, 390 × 844 | **20 de 20** arquivos abertos e carregados corretamente. |

Foram **40 carregamentos confirmados**. Em cada abertura foram conferidos o
endereço de destino, o nome do arquivo e a presença do conteúdo CSS. Todos os
20 links apontaram para os arquivos correspondentes, sem falhas de carregamento
nessa conferência.

Versão conferida: [9fb1655](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/9fb16552831ff37e3784a8d5347e88aa075a6cdb),
com a tabela na mesma ordem de
[src/styles.css dessa versão](https://github.com/diegorodriguesccobre-eng/meu-painel-m/blob/9fb16552831ff37e3784a8d5347e88aa075a6cdb/src/styles.css).

O escopo foi a navegação e o carregamento dos arquivos CSS no GitHub. A
conferência foi somente de leitura, sem alterar código nem cadastros reais.
Este registro documenta o resultado observado nessa data e nessa versão.

### Preservação dos arquivos no commit 9fb1655

Em **27/11/2026**, o commit
[9fb1655](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/9fb16552831ff37e3784a8d5347e88aa075a6cdb)
foi comparado com seu commit anterior,
[a2ae1ea](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/a2ae1eacd4e27c5ff460447664d707fb861121d2).

| Verificação | Resultado |
| --- | --- |
| Arquivo alterado | Somente `src/css/README.md`. |
| Diff da documentação | 56 linhas adicionadas e 4 removidas. |
| Outros arquivos versionados | **99 de 99 preservados**, com os mesmos hashes de conteúdo e modos de arquivo do commit anterior. |

A comparação das árvores Git confirmou 100 arquivos versionados, dos quais
somente o guia foi modificado. Os arquivos de código, incluindo CSS, HTML,
JavaScript e configuração, permaneceram idênticos ao commit anterior.

A lista de arquivos e o diff foram conferidos no GitHub, em tela de computador
e em celular simulado de **390 × 844**; a preservação dos outros 99 arquivos foi
confirmada pelos identificadores retornados pela API do GitHub. A conferência
foi somente de leitura, sem alterar código nem cadastros reais.

Este resultado se refere especificamente ao commit `9fb1655` em relação a seu
commit anterior; os registros posteriores deste guia são atualizações de
documentação.

### Preservação dos arquivos no commit a2ae1ea

A comparação de `a2ae1ea` com seu commit anterior, `a10f55d`, confirmou que
somente `src/css/README.md` mudou, com 103 linhas adicionadas e 37 removidas.
[Commit a2ae1ea](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/a2ae1eacd4e27c5ff460447664d707fb861121d2) ·
[Commit anterior a10f55d](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/a10f55dc9bd4172115e4c2e519f0468db1891fa4)

Os outros **99 arquivos versionados** mantiveram os mesmos hashes de conteúdo e
modos de arquivo, incluindo CSS, HTML, JavaScript e arquivos de configuração.
A lista de alterações e o diff foram conferidos no GitHub no computador e em
celular simulado (390 × 844). A comparação das árvores Git confirmou a
preservação dos 99 arquivos.

### Preservação dos arquivos no commit a10f55d

A comparação de `a10f55d` com seu commit anterior, `cb67d89`, confirmou que
somente o `README.md` da raiz mudou, com 56 linhas adicionadas e 4 removidas.
[Commit a10f55d](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/a10f55dc9bd4172115e4c2e519f0468db1891fa4) ·
[Commit anterior cb67d89](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/cb67d89d24c99720350d300bc8d685fa810d62e8)

Os outros **99 arquivos versionados**, incluindo os arquivos de código,
mantiveram os mesmos hashes de conteúdo e modos de arquivo na comparação das
árvores Git. A lista de alterações e o diff foram conferidos no GitHub no
computador e em celular simulado (390 × 844).

## Reorganização do CSS no commit cb67d89

A conferência de **30/11/2026** comparou `cb67d89` com seu commit
anterior, `2e5b176`. A comparação das árvores Git mostrou **32 arquivos
alterados**. Foram 22 adições, 10 modificações e nenhuma remoção. Os outros
68 arquivos versionados mantiveram o mesmo conteúdo e modo.
[Diff do commit cb67d89](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/cb67d89d24c99720350d300bc8d685fa810d62e8) ·
[Commit anterior 2e5b176](https://github.com/diegorodriguesccobre-eng/meu-painel-m/commit/2e5b1764abffab9187d7dd2d5c176f444a9ae650)

| Tipo | Área | Arquivos |
| --- | --- | --- |
| Adição | Guia | `src/css/README.md` |
| Adição | Estilos gerais, acesso e documentos | `src/css/geral.css`, `src/css/acesso.css`, `src/css/documentos.css` |
| Adição | Cabeçalho e menu | `src/css/layout/cabecalho.css`, `src/css/layout/menu.css` |
| Adição | Componentes | `src/css/componentes/cartoes-preco.css`, `src/css/componentes/indicadores.css`, `src/css/componentes/utilitarios.css` |
| Adição | Produtos | `src/css/produtos/cadastro.css`, `src/css/produtos/catalogo.css`, `src/css/produtos/custos-csv.css`, `src/css/produtos/importacao.css`, `src/css/produtos/listagem.css`, `src/css/produtos/resultados.css` |
| Adição | Kits | `src/css/kits/montagem.css`, `src/css/kits/selecao.css` |
| Adição | Ads | `src/css/ads/campos.css`, `src/css/ads/gestao.css`, `src/css/ads/historico.css` |
| Adição | Integração e sincronização | `src/css/integracoes/mercado-livre.css`, `src/css/sincronizacao.css` |
| Modificação | Documentação | `README.md` |
| Modificação | Fontes do painel e documentos | `src/styles.css`, `src/app.js`, `src/index.html`, `src/termos.html`, `src/privacidade.html` |
| Modificação | Montagem e HTML gerado | `preparar-site.cjs`, `index.html` |
| Modificação | Testes | `tests/site-build.test.cjs`, `tests/support/catalog-lab.cjs` |

### Lógica e automações preservadas

Em `src/app.js`, a única alteração substituiu o estilo inline de uma nota de kit
pela classe CSS `.kit-fee-note`. Os módulos de integração, sincronização e
automações permaneceram idênticos ao commit anterior. A montagem passou a
incorporar os 20 imports na ordem de `src/styles.css`. O HTML gerado na conferência
correspondeu exatamente ao `index.html` desse commit.

### Testes no computador e no celular

A página do commit no GitHub mostrou o total de 32 arquivos nos dois tamanhos.
Na cópia local do painel, os cenários foram conferidos no computador e em
celular simulado com área de **390 × 844**.

| Tela | Resultado observado |
| --- | --- |
| Meus produtos | A busca encontrou somente o produto procurado. O cartão do ML Clássico mostrou o mesmo preço de R$ 55,00, lucro de R$ 25,15 e frete de R$ 5,00 nas duas telas. |
| Montar kits | A seleção de dois produtos somou R$ 25,00 em custos. A prévia mostrou os mesmos preços e lucros nos três canais em ambos os tamanhos. |
| Gestão de Ads | O relatório salvo mostrou investimento de R$ 40,00, ACOS de 10% e ROAS de 10× no total do período. O TACOS ficou sem valor no cenário sem histórico de faturamento suficiente. |

Os **232 testes automatizados** passaram, incluindo os cenários de precificação,
sincronização, Ads e montagem do site. A conferência no navegador usou dados
fictícios e respostas simuladas do Mercado Livre. A rotina de renovação
automática do catálogo foi coberta pela suíte automatizada. A conferência
preservou o código e os cadastros reais.
[Testes no GitHub Actions](https://github.com/diegorodriguesccobre-eng/meu-painel-m/actions/runs/46050600659/job/140680639368)
