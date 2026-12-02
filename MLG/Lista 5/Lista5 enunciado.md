**Exercício 1.** Refaça o Exercício 20 do Capítulo 3 do livro de Gilberto Paula versão 2025 agora considerando modelos lineares generalizados duplos. Os modelos duplos são necessários nesse caso?

## EX20 CAP 3:

20. O arquivo **claims.txt** contém uma amostra aleatória de 996 apólices de seguros de veículos extraídas do livro de de Jong e Heller (2008) referente ao período 2004-2005. As variáveis do arquivo estão na seguinte ordem: (i) **valory** (valor do veículo em 10000 dólares australianos), (ii) **expos** (exposição do veículo), (iii) **nsinistros** (número de sinistros no período), (iv) **csinistros** (custo total dos sinistros em dolares australianos), (v) **tipov** (tipo do veículo em 11 categorias), (vi) **idadev** (idade do veículo em 4 categorias), (vii) **sexoc** (sexo do condutor principal), (viii) **areac** (área de residência do condutor principal) e (ix) **idadec** (idade do condutor principal em 6 categorias).

Faça inicialmente uma análise descritiva dos dados e procure agrupar em um número menor de categorias algumas variáveis categóricas. Considere como variável resposta cmsinistros = csinistros/nsinistros. Aplique numa primeira etapa modelos com resposta gama e normal inversa com \(\phi\) constante. Faça uma análise de diagnóstico. Numa segunda etapa, se necessário, aplique modelos duplos com resposta gama e normal inversa. Faça também uma análise de diagnóstico. Para o modelo final selecionado interprete os coeficientes estimados.

**Exercício 2.** Considere o banco de dados Iris disponível, por exemplo, no UCI Machine Learning Repository.
a) Ajuste um modelo de regressão logística nominal e realize seleção de variáveis com um método qualquer para a obtenção de um modelo final.
b) No modelo final obtido, teste se cada uma das variáveis pode ser retirada do modelo considerando um nível de significância de 5%.
c) Interprete três (escolhidas por você) das exponenciais das estimativas dos parâmetros do modelo em termos do problema em questão.
d) Para cada observação, estime a probabilidade de pertencer a cada uma das espécies e classifique cada observação na espécie de maior probabilidade estimada. Faça uma matriz de confusão e discuta os resultados.


**Exercício 3.** Considere o banco de dados do arquivo ‘dadosclaudic.xlsx’. O objetivo do trabalho é estudar a associação entre o grau de gravidade de uma doença denominada claudicação intermitente e 4 variáveis preditoras.
a) Ajuste um modelo de regressão logística de chances proporcionais contendo as 4 variáveis preditoras. Elimine uma a uma do estudo considerando-se um nível de significância de 5%, até que se obtenha um modelo final em que todas as variáveis são significantes.
b) Realize o teste de chances proporcionais. Que conclusão é obtida?
c) Interprete as exponenciais das estimativas dos parâmetros do modelo final em termos do problema em questão.