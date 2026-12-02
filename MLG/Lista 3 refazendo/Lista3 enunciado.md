**Exercício 1.** Faça o Exercício 20 do Capítulo 3 do livro de Gilberto Paula versão 2025.
**OBS1:** Não é necessário ajustar modelos duplos, pois discutiremos eles apenas mais para frente.

## EX20 CAP 3:

20. O arquivo **claims.txt** contém uma amostra aleatória de 996 apólices de seguros de veículos extraídas do livro de de Jong e Heller (2008) referente ao período 2004-2005. As variáveis do arquivo estão na seguinte ordem: (i) **valory** (valor do veículo em 10000 dólares australianos), (ii) **expos** (exposição do veículo), (iii) **nsinistros** (número de sinistros no período), (iv) **csinistros** (custo total dos sinistros em dolares australianos), (v) **tipov** (tipo do veículo em 11 categorias), (vi) **idadev** (idade do veículo em 4 categorias), (vii) **sexoc** (sexo do condutor principal), (viii) **areac** (área de residência do condutor principal) e (ix) **idadec** (idade do condutor principal em 6 categorias).

Faça inicialmente uma análise descritiva dos dados e procure agrupar em um número menor de categorias algumas variáveis categóricas. Considere como variável resposta cmsinistros = csinistros/nsinistros. Aplique numa primeira etapa modelos com resposta gama e normal inversa com \(\phi\) constante. Faça uma análise de diagnóstico. Numa segunda etapa, se necessário, aplique modelos duplos com resposta gama e normal inversa. Faça também uma análise de diagnóstico. Para o modelo final selecionado interprete os coeficientes estimados.

**Exercício 2.** Faça o Exercício 25 do Capítulo 3 do livro de Gilberto Paula versão 2025.

## EX25 CAP 3:
25. A seguir é descrito um conjunto de dados em que pacientes com leucemia foram classificados segundo a ausência ou presença de uma característica morfológica nas células brancas (Feigl e Zelen, 1965).

| AG Positivo | | AG Negativo | |
| :--- | :--- | :--- | :--- |
| WBC | Tempo | WBC | Tempo |
| 2300 | 65 | 4400 | 56 |
| 750 | 156 | 3000 | 65 |
| 4300 | 100 | 4000 | 17 |
| 2600 | 134 | 1500 | 7 |
| 6000 | 16 | 9000 | 16 |
| 10500 | 108 | 5300 | 22 |
| 10000 | 121 | 10000 | 3 |
| 17000 | 4 | 19000 | 4 |
| 5400 | 39 | 27000 | 2 |
| 7000 | 143 | 28000 | 3 |
| 9400 | 56 | 31000 | 8 |
| 32000 | 26 | 26000 | 4 |
| 35000 | 22 | 21000 | 3 |
| 100000 | 1 | 79000 | 30 |
| 100000 | 1 | 100000 | 4 |
| 52000 | 5 | 100000 | 43 |
| 100000 | 65 | | |

Pacientes classificados de AG positivo foram aqueles com a presença da característica e pacientes classificados de AG negativo não apresentaram a característica. É apresentado também o tempo de sobrevivência do paciente (em semanas) após o diagnóstico da doença e o número de células brancas (WBC) no momento do diagnóstico. Esses dados estão descritos no arquivo **sobrev.txt**. Supondo que o tempo de sobrevivência após o diagnóstico segue uma distribuição gama, proponha um modelo para explicar o tempo médio de sobrevivência dados \(\log(\text{WBC})\) e AG(=1 positivo, =0 negativo). Faça uma análise de diagnóstico com o modelo ajustado e interprete as estimativas.

Ajustar o modelo no GAMLSS. Interpretar os gráficos gerados pelos comandos plot, wp e term.plot.
**Exercício 3.** Considere o banco de dados auto-resumido.xlsx descrito em 'http://archive.ics.uci.edu/ml/datasets/Auto+MPG' (note que X8 é uma variável qualitativa). Assuma que um modelo linear generalizado com resposta gama e função de ligação logarítmica é adequado para o ajuste dessa variável resposta.
(a) Construa diagramas de dispersão envolvendo o logaritmo da variável resposta e cada uma das variáveis preditoras. O que esses gráficos parecem sugerir?
(b) Selecione as variáveis utilizando algum método de seleção de variáveis e descreva resumidamente o método utilizado.
(c) Apresente os resultados do modelo final e interprete as estimativas dos parâmetros em termos do problema.
(d) Realize uma análise de diagnóstico completa do modelo final. O modelo gama com função de ligação logarítmica parece ser adequado?
(e) Parece haver algum ponto alavanca, discrepante ou influente? Caso haja um ou mais, ajuste o modelo com e sem esses pontos e compare os resultados. Algum desses pontos parecem alterar consideravelmente alguma das conclusões obtidas?
(f) Obtenha o pseudo \(R^2\) do modelo e comente.

**Exercício 4.** Considere o banco de dados e o modelo final que você encontrou no exercício 3.
(a) Teste se a média da variável resposta varia em função da variável qualitativa X8.
(b) Teste se média da variável resposta varia entre os níveis 1 e 2, 1 e 3 e 2 e 3 da variável X8.
(c) Obtenha um intervalo de confiança para a razão entre a média da variável resposta entre os níveis 2 e 3 da variável X8 e interprete-o.
(d) Obtenha um intervalo de confiança para a média da variável resposta se \(x2 = 4\), \(x3 = 150\), \(x4 = 100\), \(x5 = 2300\), \(x6 = 17\), \(x7 = 80\), \(x8 = 1\).
(e) Seguindo algum critério razoável, categorize a variável \(x7\) e troque em seu modelo final \(x7\) como quantitativa pela \(x7\) categorizada. De que forma você acharia que seria melhor incluir \(x7\) no modelo neste caso?
(f) Inclua no modelo final interação entre a variável qualitativa e as demais variáveis preditoras e teste se as interações podem ser retiradas.

**Exercício 5.** Considere o banco de dados e o modelo final que você encontrou no exercício 3.
(a) Ajuste o modelo com duas outras funções de ligação. Você acha que seria melhor considerar o modelo com função de ligação logarítmica ou com uma das outras funções de ligação?
(b) Troque a distribuição da variável resposta para a normal e depois para a normal inversa. Você acha que seria melhor usar uma dessas duas distribuições ao invés da distribuição gama?