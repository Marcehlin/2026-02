# Banco de questões — Estatística Não Paramétrica

Fonte: `NaoParametrica_Resumo.ipynb (UFSCar 2026/2)` · **119 questões** · 5 alternativas, 1 correta.

## Resumo por unidade

| Unidade | Nº | Tópicos |
|---|---|---|
| Unidade 0 — O que é Estatística Não Paramétrica? | 6 | Conceito de parâmetro; Conover: problema exato × aproximado; Livre de distribuição × livre de suposição; Exemplo: mediana da exponencial (dados limpos); Exemplo: mediana da exponencial (contaminação); Vantagens e desvantagens |
| Unidade 1 — Teste Binomial | 8 | Teste binomial: suposições e estatística; Tamanho real do teste (discreteza); Exemplo da máquina: decisão; Cauda inferior e aproximação normal; Valor-p bilateral; Escolha da região bilateral; IC para proporção: Wald × Wilson; IC para proporção no R |
| Unidade 2 — Teste do Quantil | 8 | Definição de quantil; Nível de mensuração; Estatísticas T1 e T2; Exemplo: 3º quartil das notas; Alternativas unilaterais; Censura (linfoma); IC para quantil; IC para o 3º quartil (transistores) |
| Unidade 3 — Postos Sinalizados de Wilcoxon e Hodges-Lehmann | 8 | Postos e robustez; Suposições do Wilcoxon de uma amostra; Momentos de T+ sob H0; Cálculo de T+ (linfoma); Distribuição nula exata de T+; Médias de Walsh; Estimador de Hodges-Lehmann; IC de Hodges-Lehmann |
| Unidade 4 — Robustez e Eficiência (Sinal × Wilcoxon × t) | 8 | Ponto de quebra da média; Ponto de quebra do Hodges-Lehmann; Simulação do ponto de quebra; Eficiência relativa; ERA sob normalidade; Caudas pesadas (Laplace); Limite inferior da ERA Wilcoxon × t; Conclusão da unidade |
| Unidade 5 — Testes de Aderência (Qui-quadrado e KS) | 8 | Qui-quadrado de Pearson; Regra para a aproximação qui-quadrado; Cassino: valor-p exato × assintótico; Qui-quadrado com parâmetros estimados; Cassino modificado: interpretação; Kolmogorov-Smirnov: definição e validade; KS: exemplo da sedimentação; Qui-quadrado × KS |
| Unidade 6 — Testes de Normalidade | 8 | Teste de Lilliefors; Por que não usar a tabela do KS; Anderson-Darling; Shapiro-Wilk; Comparação de poder; Alternativa mais difícil; Linha Normal (H0) da simulação; Q-Q plot |
| Unidade 7 — Testes Pareados | 8 | Estratégia para dados pareados; Teste pareado do sinal (cerveja); Hipóteses sobre medianas; Arbuthnott (1710); Teste de McNemar; McNemar: exemplo do debate; Wilcoxon pareado (calmante); Empates e distribuição condicional |
| Unidade 8 — Duas Amostras Independentes (WMW, KS, Brunner-Munzel) | 8 | O que o WMW testa; Estatísticas W e U; WMW: exemplo das pedras; Equívocos comuns sobre o WMW; Hodges-Lehmann para Δ (placenta); KS para duas amostras; Brunner-Munzel: motivação e hipótese; Brunner-Munzel: exemplo das abelhas |
| Unidade 9 — Homogeneidade de Variâncias (Ansari-Bradley, Fligner-Killeen) | 8 | Por que o WMW não serve para dispersão; Suposições do Ansari-Bradley; Escores de Ansari-Bradley; Distribuição nula do FAB; FAB: exemplo 1; Ferro sérico e convenções de software; ERA e limitações do FAB; Fligner-Killeen |
| Unidade 10 — Kruskal-Wallis (k amostras independentes) e Dunn | 8 | Estatística H; Distribuição nula exata; Exato × qui-quadrado com grupos pequenos; KW na prática (R); Exemplo: eficiência mucociliar; Correção para empates; Cuidados na interpretação do KW; Teste de Dunn com Holm (InsectSprays) |
| Unidade 11 — K > 2 Populações Relacionadas (Friedman e Cochran) | 8 | Postos no Friedman; Iman-Davenport; Ervilhas: decisão; A2 com e sem empates; Comparações múltiplas no Friedman; Exemplo do beisebol; Q de Cochran; Cochran com K = 2 |
| Unidade 12 — Medidas de Associação e Correlação | 9 | Limitações de Pearson; Efeito de um outlier; Coeficiente de Spearman; Distribuição exata de Spearman (n = 4); Spearman com empates (gêmeos); Kendall: pares e τ; Interpretação de Kendall; Qui-quadrado de independência; Coeficientes de contingência |
| Unidade 13 — Estimação de Densidades | 8 | Do histograma ao estimador ingênuo; Kernel uniforme; Condições sobre o kernel; Escolha do kernel; Parametrização do density(); Vício do KDE; Variância do KDE; Dilema vício × variância e escolha de h |
| Lista de Exercícios 1 — Resolução | 8 | Ex. 1 — Dado com 51 seis em 235; Ex. 2 — Nenhum inseto com a característica; Ex. 3 — Percentil 95% da altura; Ex. 4b — 1º quartil dos pesos; Ex. 6 — Páginas de livros; Ex. 7 — Droga para insônia; Ex. 9 — Peças defeituosas (exatidão dos testes); Ex. 11 — Números de telefone |

---

## Unidade 0 — O que é Estatística Não Paramétrica?

### U0-01 · Conceito de parâmetro

O material distingue dois sentidos de “parâmetro”. Em qual(is) deles a Estatística Não Paramétrica **tem** parâmetros?

- **A)** Nos dois sentidos, assim como a estatística paramétrica.
- **B)** Só no sentido de quantidade populacional a estimar (mediana, quantis…).
- **C)** Em nenhum dos dois sentidos: por definição, ela não envolve parâmetros.
- **D)** Apenas no sentido de poucos números que determinam um modelo dentro de uma família (ex.: $\mu,\sigma^2$ da normal).
- **E)** Apenas quando a amostra é grande, pois aí a distribuição fica determinada pelo TCL.

**Gabarito: B** — A EstNP estima e testa quantidades populacionais (mediana, quantis, $P(X<Y)$…), mas não assume que a distribuição pertença a uma família indexada por poucos números como $(\mu,\sigma^2)$.

Por que as outras estão erradas:
- **A:** Se tivesse parâmetros no segundo sentido, seria um modelo paramétrico; é isso que a distingue.
- **C:** Ela tem parâmetros no primeiro sentido — mediana e quantis, por exemplo, são parâmetros testados ao longo do curso.
- **D:** É justamente o contrário: esse é o sentido que a EstNP **não** usa, pois ela não fixa uma família paramétrica.
- **E:** O tamanho amostral não muda a natureza do modelo; o material não condiciona a definição ao TCL.

### U0-02 · Conover: problema exato × aproximado

Segundo a frase de Conover citada no material, qual é a diferença entre as abordagens?

- **A)** A paramétrica é sempre preferível porque resolve o problema exatamente.
- **B)** A não paramétrica dá uma solução exata para um problema aproximado; a paramétrica, uma solução aproximada para um problema exato.
- **C)** As duas dão soluções exatas; a diferença está apenas no custo computacional.
- **D)** A não paramétrica só fornece soluções aproximadas, pois depende sempre de aproximações assintóticas.
- **E)** A NP resolve aproximadamente um problema exato; a paramétrica, exatamente um problema aproximado.

**Gabarito: E** — O modelo paramétrico é uma aproximação da realidade (problema aproximado), resolvida com rigor; o NP formula o problema com menos suposições (exato), mas a solução pode ser menos eficiente.

Por que as outras estão erradas:
- **A:** A citação não estabelece preferência; o problema resolvido pela paramétrica é ele próprio uma aproximação.
- **B:** Os papéis estão invertidos em relação à citação.
- **C:** A citação trata justamente da diferença entre exatidão do problema e da solução, não de custo.
- **D:** Pelo contrário: uma vantagem listada é ter valores-p e coberturas **exatos**.

### U0-03 · Livre de distribuição × livre de suposição

Qual afirmação traduz corretamente a ideia “livre de distribuição ≠ livre de suposição”?

- **A)** Os métodos NP não fazem nenhuma suposição sobre os dados.
- **B)** Os métodos NP supõem normalidade, mas apenas aproximadamente.
- **C)** Os métodos NP fazem suposições mais fortes, que compensam a ausência de modelo.
- **D)** Os métodos NP também têm suposições, só que mais fracas que as paramétricas.
- **E)** “Livre de distribuição” significa que os dados não seguem distribuição alguma.

**Gabarito: D** — Por exemplo, o Wilcoxon de uma amostra supõe simetria e continuidade; o teste do sinal supõe independência. Não se supõe uma família específica de distribuições.

Por que as outras estão erradas:
- **A:** É exatamente o equívoco que a frase combate: independência, continuidade ou simetria são suposições comuns.
- **B:** Normalidade é suposição típica dos paramétricos; os NP não a exigem.
- **C:** As suposições são **mais fracas**, não mais fortes.
- **E:** Os dados sempre têm uma distribuição; o que é “livre” é a distribuição nula da estatística, que não depende da $F$ desconhecida.

### U0-04 · Exemplo: mediana da exponencial (dados limpos)

Na simulação com $X_i\sim\text{Exp}(\lambda=0{,}5)$, $n=25$, compararam-se o EMV $\bar X\log 2$ e a mediana amostral. Com dados **limpos**, o EQM foi 0,0771 (EMV) e 0,1701 (mediana). O que isso ilustra?

- **A)** Que a mediana da exponencial é $1/\lambda$.
- **B)** Que a mediana amostral é viesada e por isso deve ser evitada.
- **C)** Sob o modelo verdadeiro, o método NP “desperdiça” informação.
- **D)** A robustez do estimador não paramétrico.
- **E)** Que a mediana amostral é sempre pior que o EMV, qualquer que seja a qualidade dos dados.

**Gabarito: C** — É a desvantagem listada nos slides: sob o modelo correto, o estimador paramétrico é mais eficiente (EQM menor).

Por que as outras estão erradas:
- **A:** A mediana é $\log 2/\lambda \approx 1{,}386$ para $\lambda=0{,}5$; $1/\lambda$ é a média.
- **B:** O viés da mediana nos dados limpos é pequeno (0,037); o ponto é a eficiência, não o viés.
- **D:** A robustez aparece no cenário **contaminado**; nos dados limpos o que se vê é a perda de eficiência.
- **E:** Com uma única observação contaminada a situação se inverte (EQM 16,29 do EMV contra 0,197 da mediana).

### U0-05 · Exemplo: mediana da exponencial (contaminação)

No mesmo estudo, multiplicou-se **uma** observação por 50. O viés do EMV passou a 2,77 e o da mediana amostral a 0,13. Por quê?

- **A)** A média é arrastada pelo valor extremo; a mediana é robusta.
- **B)** Porque, com contaminação, o EMV passa a ser não viesado e a mediana viesada.
- **C)** Porque a contaminação torna o modelo exponencial mais preciso.
- **D)** Porque a mediana usa mais informação da amostra que a média.
- **E)** Porque $n=25$ é pequeno; com $n$ grande os dois seriam igualmente afetados.

**Gabarito: A** — Esse é o trade-off eficiência × robustez, aprofundado na Unidade 4. Na simulação, o viés do EMV foi a 2,77 e o da mediana a 0,13.

Por que as outras estão erradas:
- **B:** Ocorreu o oposto: o EMV ficou muito viesado (2,77).
- **C:** A contaminação viola o modelo; ela não aumenta a precisão de nada.
- **D:** A mediana usa **menos** informação (só a ordem central); por isso resiste ao outlier.
- **E:** A média é sensível a um único valor extremo para qualquer $n$ (ponto de quebra $1/n$); a mediana resiste a até metade da amostra.

### U0-06 · Vantagens e desvantagens

Qual item aparece no material como **desvantagem** da Estatística Não Paramétrica?

- **A)** Poucos métodos para modelos complexos (interações, latentes).
- **B)** Fornece valores-p e coberturas exatos.
- **C)** Exige suposições mais fortes que os métodos paramétricos.
- **D)** É robusta a outliers por usar postos e sinais.
- **E)** Serve para dados ordinais e amostras pequenas.

**Gabarito: A** — As outras desvantagens citadas: “desperdiçar” informação quando o modelo paramétrico é verdadeiro.

Por que as outras estão erradas:
- **B:** Isso é listado como **vantagem**.
- **C:** As suposições são **mais fracas** — isso é uma vantagem.
- **D:** Robustez é vantagem.
- **E:** Também é vantagem.


---

## Unidade 1 — Teste Binomial

### U1-01 · Teste binomial: suposições e estatística

No teste binomial, quais são os dados e a distribuição da estatística $T$ sob $H_0$?

- **A)** $n$ ensaios de Bernoulli com probabilidades diferentes; $T\sim\text{Bin}(n,\bar p)$.
- **B)** $n$ observações contínuas; $T$ = soma dos valores $\sim N(np^\star,\,np^\star(1-p^\star))$.
- **C)** $n$ ensaios de Bernoulli independentes; $T$ = proporção de sucessos $\sim\chi^2_1$.
- **D)** $n$ ensaios dependentes; $T\sim\text{Poisson}(np^\star)$.
- **E)** Bernoulli independentes com mesmo $p$; $T$ = nº de sucessos $\sim\text{Bin}(n,p^\star)$.

**Gabarito: E** — É o teste **exato** para proporções; o teste Z para proporção é apenas sua aproximação normal.

Por que as outras estão erradas:
- **A:** A probabilidade de sucesso deve ser a **mesma** em todos os ensaios.
- **B:** Os dados são binários (Bernoulli); a normal é só uma aproximação de $T$ para $n>20$.
- **C:** $T$ é a contagem de sucessos e sua distribuição nula é binomial, não qui-quadrado.
- **D:** Os ensaios devem ser **independentes** e a distribuição nula exata é binomial.

### U1-02 · Tamanho real do teste (discreteza)

No exemplo da máquina ($n=10$, $H_0:p\le0{,}05$ vs $H_1:p>0{,}05$, $\alpha=5\%$), obteve-se $RR=\{T>2\}$ com $P(T>2)=0{,}0115$. Por que o tamanho do teste é 1,15% e não 5%?

- **A)** Por erro de cálculo: a RR correta seria $\{T>1\}$, de tamanho exato 5%.
- **B)** Porque o teste é bilateral e o $\alpha$ foi dividido por dois.
- **C)** Porque a binomial é discreta e nenhuma região atinge exatamente 5%.
- **D)** Porque o valor-p observado foi 0,0115.
- **E)** Porque foi usada a correção de continuidade.

**Gabarito: C** — Com distribuições discretas, geralmente o tamanho real fica abaixo de $\alpha$ — ideia-chave do curso. $P(T>1)=0{,}086>0{,}05$, então a menor RR válida é $\{T>2\}$.

Por que as outras estão erradas:
- **A:** $\{T>1\}$ tem tamanho 0,086 > 0,05, logo violaria o nível.
- **B:** O teste é unilateral (cauda superior).
- **D:** O valor-p foi $P(T\ge4)\approx0{,}001$; 0,0115 é o tamanho da RR.
- **E:** A RR foi obtida com a binomial exata, sem aproximação normal.

### U1-03 · Exemplo da máquina: decisão

Na máquina, observaram-se $T=4$ defeituosas em 10 peças ($p^\star=0{,}05$). Qual o valor-p e a decisão?

- **A)** Valor-p $=P(T=4)\approx0{,}001$, mas não se rejeita porque o tamanho real é só 1,15%.
- **B)** Valor-p $=0{,}0115$; rejeita-se $H_0$ por pouco.
- **C)** Valor-p $=2P(T\ge4)\approx0{,}002$; rejeita-se $H_0$.
- **D)** Valor-p $=P(T\ge4)\approx0{,}001$; rejeita-se $H_0$: a máquina precisa de reparo.
- **E)** Valor-p $=P(T\le4)\approx1$; não se rejeita $H_0$.

**Gabarito: D** — $T=4$ pertence a $RR=\{T\ge3\}$, e o `binom.test(..., alternative = 'greater')` confirma.

Por que as outras estão erradas:
- **A:** O tamanho real menor não impede a rejeição; $T=4\in RR$.
- **B:** 0,0115 é o tamanho da RR $\{T>2\}$, não o valor-p.
- **C:** O teste é unilateral; não se multiplica por 2.
- **E:** Para $H_1:p>p^\star$ (cauda superior) o valor-p é $P(T\ge t_{obs})$.

### U1-04 · Cauda inferior e aproximação normal

Nova cirurgia: 3 de 19 pacientes tiveram efeito adverso; $H_0:p\ge0{,}5$ vs $H_1:p<0{,}5$. O valor-p exato é 0,0022 e o aproximado (normal com correção) 0,003. O que recomendam os slides?

- **A)** Usar o valor-p $P(T\ge3)$, pois há poucos casos adversos.
- **B)** Preferir o exato sempre que disponível; aqui ambos rejeitam.
- **C)** Rejeitar só se os dois valores-p forem menores que 0,001.
- **D)** Usar a aproximação normal, pois ela é mais conservadora.
- **E)** Como $n<20$, o teste não pode ser feito.

**Gabarito: B** — A aproximação normal ($n>20$, com correção $\pm0{,}5$) é útil, mas o exato é preferível; RR exata $=\{T\le5\}$.

Por que as outras estão erradas:
- **A:** Para $H_1:p<p^\star$ o valor-p é a cauda inferior $P(T\le3)$.
- **C:** Não há essa regra; compara-se o valor-p (exato) com $\alpha$.
- **D:** A regra é preferir o exato; além disso, aqui a normal não é “mais conservadora” de forma relevante.
- **E:** O teste binomial exato vale para qualquer $n$; o limite $n>20$ é só para a aproximação.

### U1-05 · Valor-p bilateral

Na herança mendeliana ($n=925$, $t_{obs}=682$, $p^\star=3/4$), o “2 × menor cauda” deu 0,392 e o `binom.test` deu 0,3825. Por que diferem?

- **A)** Porque o `binom.test` usa a aproximação normal para $n$ grande.
- **B)** O `binom.test` soma as probabilidades dos resultados tão ou menos prováveis.
- **C)** Porque o “2 × menor cauda” está errado para $n>20$.
- **D)** Por arredondamento numérico.
- **E)** Porque o `binom.test` usa correção de continuidade.

**Gabarito: B** — As duas regras são válidas para o bilateral discreto e levam à mesma conclusão (não rejeitar $H_0$). O “2 × menor cauda” dos slides dobra a menor cauda.

Por que as outras estão erradas:
- **A:** O `binom.test` é exato; a diferença vem da definição de bilateralidade.
- **C:** É a regra dos slides e vale; só difere da regra do R.
- **D:** A diferença (0,392 vs 0,3825) é sistemática, vem de critérios distintos.
- **E:** Correção de continuidade é coisa de aproximação normal, não do teste exato.

### U1-06 · Escolha da região bilateral

No caso bilateral discreto há vários pares $(t_1,t_2)$ com nível $\le\alpha$. Para Mendel obtiveram-se (667, 719) com tamanho 4,83% e (654, 715) com 4,98%. Qual critério o código dos slides usa?

- **A)** Escolher o par simétrico em torno de $np^\star$.
- **B)** Escolher o par que contém $t_{obs}$ na região de rejeição.
- **C)** O par de **maior** tamanho ainda $\le0{,}05$.
- **D)** Escolher sempre $\alpha/2$ exatamente em cada cauda.
- **E)** Escolher o par de menor tamanho, por ser mais conservador.

**Gabarito: C** — O par (654, 715) aproveita melhor o $\alpha$ disponível.

Por que as outras estão erradas:
- **A:** Não é o critério usado; a busca é feita sobre todos os pares.
- **B:** A região deve ser fixada antes de olhar os dados; escolhê-la pelo $t_{obs}$ invalida o nível.
- **D:** Com a binomial discreta não se atinge 2,5% exatos; caudas iguais é só uma opção.
- **E:** Menor tamanho reduz o poder; o critério busca o maior tamanho permitido.

### U1-07 · IC para proporção: Wald × Wilson

Sobre intervalos de confiança para $p$, o que os slides recomendam?

- **A)** Wilson; o Wald tem cobertura real abaixo de 95% com $n$ pequeno.
- **B)** Qualquer um, pois com $n=30$ todos têm cobertura de 95%.
- **C)** O IC de Wald $\hat p\pm z\sqrt{\hat p(1-\hat p)/n}$, por ser o mais simples e preciso.
- **D)** O IC de Wilson, porque sua cobertura é sempre exatamente 95%.
- **E)** O IC de Wald para $p$ próximo de 0 ou 1, e Wilson para $p$ perto de 0,5.

**Gabarito: A** — O gráfico com $n=30$ mostra Wilson oscilando em torno de 95% e Wald abaixo. Wilson é a inversão do teste escore.

Por que as outras estão erradas:
- **B:** Com $n=30$ a cobertura do Wald fica bem abaixo de 95%; só com $n$ grande (925) ficam parecidos.
- **C:** O Wald é justamente o desaconselhado.
- **D:** Ele **oscila** em torno de 95%; a discreteza impede cobertura exata.
- **E:** É perto de 0 ou 1 que o Wald é **pior**.

### U1-08 · IC para proporção no R

No R básico, como se obtêm os ICs de Wilson e de Clopper-Pearson (exato)?

- **A)** Ambos com `binom.test`, mudando `conf.level`.
- **B)** Wilson: `binom.test(x, n)`; Clopper-Pearson: `prop.test(x, n)`.
- **C)** Wilson: `prop.test(x, n, correct = TRUE)`; Clopper-Pearson: `wilcox.test`.
- **D)** Wilson: `prop.test(..., correct = FALSE)`; CP: `binom.test`.
- **E)** Ambos com `prop.test`, mudando `correct = TRUE` para Clopper-Pearson.

**Gabarito: D** — Com $n=925$ e $x=682$ os três ICs (Wald, Wilson, CP) ficam ≈ [0,709; 0,765] e contêm 0,75.

Por que as outras estão erradas:
- **A:** `conf.level` muda a confiança, não o método.
- **B:** Inverteu as funções.
- **C:** O Wilson “puro” é com `correct = FALSE`; `wilcox.test` é outro teste.
- **E:** `correct = TRUE` aplica correção de continuidade ao Wilson; não gera o exato.


---

## Unidade 2 — Teste do Quantil

### U2-01 · Definição de quantil

Pela definição geral do material, $x_p$ é o quantil $p$ de $X$ se:

- **A)** $x_p$ é o valor mais provável abaixo do qual estão $100p\%$ das observações.
- **B)** $P(X\le x_p)\le p$ e $P(X<x_p)\ge p$.
- **C)** $P(X\le x_p)=p$ exatamente.
- **D)** $P(X\ge x_p)\ge p$ e $P(X>x_p)\le p$.
- **E)** $P(X\le x_p)\ge p$ e $P(X<x_p)\le p$.

**Gabarito: E** — Vale também para v.a. discretas. Ex.: na Poisson(5), mediana $=5$ pois $P(X\le5)=0{,}616\ge0{,}5$ e $P(X<5)=0{,}440\le0{,}5$.

Por que as outras estão erradas:
- **A:** A definição não envolve “valor mais provável” (isso lembraria moda).
- **B:** As desigualdades estão invertidas.
- **C:** Para v.a. discretas a igualdade geralmente não é atingível; por isso as duas desigualdades.
- **D:** Isso caracterizaria o quantil $1-p$, não o $p$.

### U2-02 · Nível de mensuração

Qual o nível mínimo de mensuração exigido pelo teste do quantil?

- **A)** De razão, com zero absoluto.
- **B)** Contínuo e simétrico.
- **C)** Dados pelo menos ordinais.
- **D)** Nominal, como no teste binomial.
- **E)** Intervalar, pois usa as distâncias $|X_i-x^\star|$.

**Gabarito: C** — É preciso saber se a observação está acima ou abaixo de $x^\star$; já o teste binomial só exigia dados nominais.

Por que as outras estão erradas:
- **A:** Não há essa exigência.
- **B:** Simetria é suposição do Wilcoxon; o teste do quantil não a exige.
- **D:** Para comparar com $x^\star$ é preciso uma ordem; nominal não basta.
- **E:** As distâncias são usadas pelo Wilcoxon, não pelo teste do quantil.

### U2-03 · Estatísticas T1 e T2

No teste do quantil, $T_1$ = nº de observações $\le x^\star$ e $T_2$ = nº de observações $<x^\star$. Quando $T_1\ne T_2$?

- **A)** Quando há observações censuradas.
- **B)** Quando alguma observação é exatamente igual a $x^\star$.
- **C)** Sempre que $n$ é ímpar.
- **D)** Quando o teste é bilateral.
- **E)** Nunca: as duas são sempre iguais para variáveis contínuas.

**Gabarito: B** — No exemplo das notas, uma nota era 193 $=x^\star$, então $T_1=7$ e $T_2=6$.

Por que as outras estão erradas:
- **A:** Uma censura não gera necessariamente igualdade a $x^\star$ (no linfoma, $T_1=T_2=7$).
- **C:** A paridade de $n$ não interfere.
- **D:** $T_1$ e $T_2$ são contagens; a alternativa não as altera.
- **E:** Na prática, empates com $x^\star$ ocorrem por arredondamento (como no exemplo das notas).

### U2-04 · Exemplo: 3º quartil das notas

Teste de $H_0:x_{0,75}=193$ (bilateral) com 15 notas: $T_1=7$, $T_2=6$, valor-p $=0{,}0346$. Qual a conclusão correta?

- **A)** Rejeita-se $H_0$ apenas a 1%.
- **B)** Não se rejeita $H_0$, pois $T_1\ne T_2$ invalida o teste.
- **C)** Não se rejeita $H_0$, pois o valor-p deveria ser comparado com $\alpha/2=0{,}025$.
- **D)** Rejeita-se $H_0$; o 3º quartil parece **maior** que 193.
- **E)** Rejeita-se $H_0$; o 3º quartil é **menor** que 193.

**Gabarito: D** — Sob $H_0$ esperavam-se ≈ 11,25 notas $\le193$; observaram-se só 7.

Por que as outras estão erradas:
- **A:** 0,0346 > 0,01; rejeita-se a 5%, não a 1%.
- **B:** $T_1\ne T_2$ é previsto pelo teste e não o invalida.
- **C:** O valor-p bilateral (já com o fator 2) é comparado diretamente com $\alpha=0{,}05$.
- **E:** Poucas notas abaixo de 193 indicam quartil maior, não menor.

### U2-05 · Alternativas unilaterais

Para $H_1:x_{p^\star}>x^\star$, qual a região de rejeição e o valor-p (com $Y\sim\text{Bin}(n,p^\star)$)?

- **A)** Rejeita se $T_1\le t_1$; valor-p $=P(Y\le T_1)$.
- **B)** Valor-p $=2\min\{P(Y\le T_1),P(Y\ge T_2)\}$.
- **C)** Rejeita se $T_1-T_2$ for grande.
- **D)** Rejeita se $T_1\ge t_1$; valor-p $=P(Y\ge T_1)$.
- **E)** Rejeita se $T_2>t_2$; valor-p $=P(Y\ge T_2)$.

**Gabarito: A** — Se o quantil verdadeiro é maior que $x^\star$, há **poucas** observações $\le x^\star$. Equivalência usada: $x_{p^\star}>x^\star\iff P(X\le x^\star)<p^\star$.

Por que as outras estão erradas:
- **B:** Essa é a regra bilateral.
- **C:** $T_1-T_2$ só conta empates com $x^\star$, não mede evidência sobre o quantil.
- **D:** Muitas observações $\le x^\star$ apontariam quantil **menor**.
- **E:** Essa é a regra para $H_1:x_{p^\star}<x^\star$.

### U2-06 · Censura (linfoma)

No exemplo do linfoma, o maior tempo era 362* (censurado: tempo real $\ge362$). Testando $H_0$: mediana $=200$, por que o teste do quantil usa esse dado sem problemas?

- **A)** Não usa: a censura impede qualquer teste não paramétrico.
- **B)** Porque a censura só afeta testes com $n>30$.
- **C)** Porque substitui o valor censurado pela mediana da amostra.
- **D)** Porque o teste do quantil descarta observações censuradas.
- **E)** Porque só importa de que lado de 200 ela está.

**Gabarito: E** — Resultado: $T_1=T_2=7$, valor-p $=0{,}344$ → não se rejeita. Um teste t não conseguiria usar esse dado. Como $\ge362$ é com certeza $>200$, a censura não atrapalha a contagem.

Por que as outras estão erradas:
- **A:** O material destaca o contrário: lidar com censura é vantagem do teste do quantil.
- **B:** Não existe essa regra.
- **C:** Não há imputação; usa-se só a posição relativa a $x^\star$.
- **D:** Ela não é descartada; é contada como acima de 200.

### U2-07 · IC para quantil

Para $F$ contínua e estatísticas de ordem $X_{(1)}<\dots<X_{(n)}$, qual expressão dá a confiança do IC $[X_{(r)},X_{(s)}]$ para $x_p$?

- **A)** $(s-r)/n$.
- **B)** $\Phi(s)-\Phi(r)$.
- **C)** $P(r\le\text{Bin}(n,p)<s)$.
- **D)** $P(X_{(r)}\le\bar X\le X_{(s)})$, usando a média amostral como centro.
- **E)** $P(r<\text{Bin}(n,p)\le s)$, que dá a cobertura exata para $F$ contínua.

**Gabarito: C** — O IC é formado por estatísticas de ordem, sem supor a forma de $F$; com dados discretos/empatados a cobertura é **pelo menos** esse valor.

Por que as outras estão erradas:
- **A:** Isso é só a fração de observações entre os limites, não a confiança.
- **B:** A confiança vem da binomial, não da normal.
- **D:** O IC é para o quantil $x_p$, não para a média amostral.
- **E:** Os limites estão deslocados: o evento é $r\le\text{Bin}<s$.

### U2-08 · IC para o 3º quartil (transistores)

Com 16 tempos de transistores, o par $(r,s)=(9,15)$ deu o IC $[63{,}3;\,73{,}3]$ para $x_{0,75}$ com confiança 90,9%. Por que não exatamente 90%?

- **A)** Porque os dados têm empates.
- **B)** Por causa da discreteza da binomial.
- **C)** Porque foi usada a aproximação normal.
- **D)** Por erro: o par correto $(9,14)$ daria exatamente 90%.
- **E)** Porque o IC para quantis exige confiança mínima de 90,9%.

**Gabarito: B** — Os outros pares listados (ex.: (10,16), (8,15)) também são válidos, só mais conservadores.

Por que as outras estão erradas:
- **A:** Não há empates nos 16 tempos; a causa é a discreteza da binomial.
- **C:** O coeficiente foi calculado com `pbinom`, exato.
- **D:** Nenhum par atinge exatamente 90%; o código escolheu o de menor confiança $\ge90\%$.
- **E:** Não existe essa exigência; outros $n$ e $p$ dariam outros valores.


---

## Unidade 3 — Postos Sinalizados de Wilcoxon e Hodges-Lehmann

### U3-01 · Postos e robustez

`rank(c(175, 169, 190))` e `rank(c(175, 169, 490))` dão ambos (2, 1, 3), e `rank(c(175, 175, 190))` dá (1,5; 1,5; 3). O que isso mostra?

- **A)** Postos só funcionam sem empates.
- **B)** Postos dependem da magnitude dos valores extremos.
- **C)** Em empates, o R atribui o menor posto a ambos.
- **D)** Postos transformam os dados em uma distribuição normal.
- **E)** Postos resistem a outliers; empates levam a média dos postos.

**Gabarito: E** — Por isso métodos baseados em postos são pouco sensíveis a outliers.

Por que as outras estão erradas:
- **A:** Funcionam com postos médios, como mostrado.
- **B:** Trocar 190 por 490 não alterou os postos.
- **C:** Atribui a **média** (1,5).
- **D:** Postos dão a posição na amostra ordenada; não normalizam nada.

### U3-02 · Suposições do Wilcoxon de uma amostra

Quais são as suposições do teste dos postos sinalizados de Wilcoxon (uma amostra)?

- **A)** $X_i$ com variâncias iguais às de uma população de referência.
- **B)** $X_i$ independentes e normais.
- **C)** $X_i$ independentes e pelo menos ordinais, sem exigência de simetria.
- **D)** Independentes, contínuos e simétricos em torno de $\theta$.
- **E)** $X_i$ assimétricos, para que a mediana difira da média.

**Gabarito: D** — A simetria é o “custo” para usar as magnitudes e ganhar poder em relação ao teste do sinal.

Por que as outras estão erradas:
- **A:** Não há suposição sobre variância.
- **B:** Normalidade não é exigida; basta simetria.
- **C:** Essas são as suposições do teste do sinal; o Wilcoxon exige simetria.
- **E:** É justamente simetria que se supõe.

### U3-03 · Momentos de T+ sob H0

Sob $H_0$, $T^+=\sum jW_j$ com $W_j\overset{iid}{\sim}\text{Bernoulli}(1/2)$. Para $n=10$, quanto valem $E(T^+)$ e $\text{Var}(T^+)$?

- **A)** $E=27{,}5$ e $\text{Var}=96{,}25$.
- **B)** $E(T^+)=0$ e $\text{Var}(T^+)=1$, pois $T^+$ é padronizado.
- **C)** $E(T^+)=n(n+1)/2=55$ e $\text{Var}(T^+)=n(n+1)/4=27{,}5$.
- **D)** $E(T^+)=27{,}5$ e $\text{Var}(T^+)=n(n+1)(2n+1)/6=385$.
- **E)** $E=n/2=5$ e $\text{Var}=n/4=2{,}5$, como numa Bin$(n,1/2)$.

**Gabarito: A** — A distribuição é simétrica em torno de $n(n+1)/4$; esses valores são usados na aproximação normal. Fórmulas: $E(T^+)=n(n+1)/4$ e $\text{Var}(T^+)=n(n+1)(2n+1)/24$.

Por que as outras estão erradas:
- **B:** $T^+$ é uma soma de postos, não uma estatística padronizada.
- **C:** $n(n+1)/2$ é o **máximo** de $T^+$; a média é a metade disso.
- **D:** $\sum j^2=n(n+1)(2n+1)/6$; a variância é $\sum j^2/4$, isto é, dividir por 24.
- **E:** Esses são os momentos do teste do sinal (Bin$(n,1/2)$), que não pondera por postos.

### U3-04 · Cálculo de T+ (linfoma)

Linfoma, $\theta_0=200$: apenas 276, 281 e 362* estão acima de 200, com postos de $|X_i-200|$ iguais a 3, 4 e 10. Qual o valor de $T^+$ e a conclusão?

- **A)** $T^+=17$; valor-p ≈ 0,32 → não se rejeita $H_0$.
- **B)** $T^+=3$, o número de observações acima de 200; rejeita-se $H_0$.
- **C)** $T^+=38$, soma dos postos abaixo de 200; rejeita-se $H_0$.
- **D)** $T^+=17$; rejeita-se $H_0$ porque $17<27{,}5$.
- **E)** Não é possível calcular $T^+$ por causa do valor censurado.

**Gabarito: A** — O `wilcox.test` mostra `V = 17`, que é o $T^+$. O 362* tem o maior desvio, então seu posto (10) está correto mesmo censurado.

Por que as outras estão erradas:
- **B:** Contar observações acima é o teste do sinal; $T^+$ soma os postos.
- **C:** 38 é $T^-$; e o valor-p de 0,32 não leva à rejeição.
- **D:** Estar abaixo da média não basta; o valor-p (0,32) é grande.
- **E:** Como 362* tem o maior desvio de qualquer forma, seu posto é conhecido.

### U3-05 · Distribuição nula exata de T+

Enumerando os $2^3=8$ vetores de sinais para $n=3$, a distribuição de $T^+$ em $t=0,\dots,6$ tem $u(t)=1,1,1,2,1,1,1$. Quanto vale $P(T^+=3)$?

- **A)** $2/6$.
- **B)** $1/8$.
- **C)** $3/8$.
- **D)** $1/2$, pela simetria em torno de 3.
- **E)** $2/8=0{,}25$.

**Gabarito: E** — Sob $H_0$ os $2^n$ vetores são equiprováveis: $P(T^+=t)=u(t)/2^n$. Confere com `dsignrank`.

Por que as outras estão erradas:
- **A:** O denominador é o nº de vetores ($2^3=8$), não o nº de valores possíveis.
- **B:** $t=3$ é obtido de duas formas ($\{3\}$ e $\{1,2\}$), então $u(3)=2$.
- **C:** Só há 2 configurações com soma 3.
- **D:** Simetria implica $P(T^+\le3)\ge1/2$, mas não $P(T^+=3)=1/2$.

### U3-06 · Médias de Walsh

Qual a relação entre $T^+$ e as médias de Walsh $\bar X_{ik}=(X_i+X_k)/2$, $1\le k\le i\le n$?

- **A)** Não há relação; médias de Walsh são usadas só no teste t.
- **B)** $T^+$ é a soma das médias de Walsh maiores que $\theta_0$.
- **C)** Há $N=n^2$ médias de Walsh, incluindo pares repetidos $(i,k)$ e $(k,i)$.
- **D)** $T^+$ conta as médias de Walsh $\ge\theta_0$; há $n(n+1)/2$ delas.
- **E)** $T^+$ é a mediana das médias de Walsh.

**Gabarito: D** — No linfoma, a contagem de médias de Walsh $\ge200$ dá de novo 17.

Por que as outras estão erradas:
- **A:** Elas dão uma forma equivalente de $T^+$ e originam o estimador HL.
- **B:** É a **contagem**, não a soma.
- **C:** Contam-se pares com $k\le i$ (incluindo $i=k$): $n(n+1)/2$.
- **E:** A mediana das médias de Walsh é o estimador de Hodges-Lehmann, não $T^+$.

### U3-07 · Estimador de Hodges-Lehmann

Para a razão de massas Terra/Lua (7 satélites), qual é e como se obtém o estimador $\hat\theta_{HL}$?

- **A)** A mediana das 7 observações.
- **B)** A mediana das 28 médias de Walsh (81,3008).
- **C)** A média das 28 médias de Walsh.
- **D)** O valor $\theta_0$ que maximiza $T^+$.
- **E)** A média amostral das 7 observações.

**Gabarito: B** — O `wilcox.test(..., conf.int = TRUE)` o reporta como “(pseudo)median”.

Por que as outras estão erradas:
- **A:** Esse seria o estimador associado ao teste do sinal.
- **C:** É a mediana, o que dá robustez.
- **D:** HL resulta de inverter o teste: o $\theta$ que deixa $T^+$ no centro de sua distribuição.
- **E:** HL não é a média; é a mediana das médias de Walsh.

### U3-08 · IC de Hodges-Lehmann

No IC para as massas, $P(T^+\le2)=0{,}0234\le0{,}025<P(T^+\le3)$. Qual o intervalo de 95%?

- **A)** $a=3$ e IC $=[\bar X_{(3)};\,\bar X_{(25)}]$.
- **B)** IC formado pelas observações $X_{(3)}$ e $X_{(5)}$ da amostra original.
- **C)** $[\bar X_{(3)};\,\bar X_{(26)}]$, com confiança 95,3%.
- **D)** IC $=\hat\theta_{HL}\pm1{,}96\cdot S/\sqrt n$.
- **E)** $a=2$ e IC $=[\bar X_{(2)};\,\bar X_{(27)}]$ com confiança exatamente 95%.

**Gabarito: C** — Regra: $a$ tal que $P(T^+\le a-1)\le\alpha/2$; IC $[\bar X_{(a)},\bar X_{(N+1-a)}]$ com confiança $\ge1-\alpha$. IC numérico: $[81{,}3001;\,81{,}3016]$.

Por que as outras estão erradas:
- **A:** O limite superior é $\bar X_{(N+1-a)}=\bar X_{(26)}$.
- **B:** O IC usa as médias de Walsh ordenadas, não as observações originais.
- **D:** O IC é obtido de estatísticas de ordem das médias de Walsh, não de fórmula normal.
- **E:** $a-1=2$ implica $a=3$; e a confiança não é exatamente 95%.


---

## Unidade 4 — Robustez e Eficiência (Sinal × Wilcoxon × t)

### U4-01 · Ponto de quebra da média

Qual o ponto de quebra (breakdown point) assintótico da média amostral (teste t)?

- **A)** 29,3%, como o Hodges-Lehmann.
- **B)** 50%, como a mediana.
- **C)** 100%, pois a média sempre é finita.
- **D)** $1/n\to0\%$.
- **E)** 5%, correspondente ao nível de significância usual do teste.

**Gabarito: D** — Na simulação com $n=100$, um só valor $10^6$ levou a média à ordem de $10^4$.

Por que as outras estão erradas:
- **A:** 29,3% é o do HL.
- **B:** 50% é o ponto de quebra da mediana.
- **C:** Basta um valor ir a $+\infty$ para a média ir também.
- **E:** Ponto de quebra não tem relação com $\alpha$.

### U4-02 · Ponto de quebra do Hodges-Lehmann

Qual é o ponto de quebra assintótico do estimador de Hodges-Lehmann (associado ao Wilcoxon)?

- **A)** $1-\sqrt2/2\approx29{,}3\%$.
- **B)** $50\%$.
- **C)** $\sqrt2/2\approx70{,}7\%$.
- **D)** $3/\pi\approx95{,}5\%$.
- **E)** $0\%$, pois depende de médias.

**Gabarito: A** — Intermediário entre a média (0%) e a mediana (50%).

Por que as outras estão erradas:
- **B:** Esse é o da mediana.
- **C:** É o complemento: o correto é $1-\sqrt2/2$.
- **D:** $3/\pi$ é a ERA do HL sob normalidade, não o ponto de quebra.
- **E:** As médias de Walsh são pareadas, mas a mediana delas resiste a uma fração razoável de contaminação.

### U4-03 · Simulação do ponto de quebra

Com $n=100$ e $k$ valores trocados por $10^6$, a partir de que $k$ o HL e a mediana “quebram”?

- **A)** Nenhum quebra até $k=50$.
- **B)** HL quebra com 30; mediana com 50.
- **C)** HL quebra com 1; a mediana com 50.
- **D)** HL quebra com 50; a mediana com 30.
- **E)** Ambos quebram com 50.

**Gabarito: B** — Bate com a conta do slide: HL quebra para $m\ge[(2n+1)-\sqrt{2n^2+2n+1}]/2\approx29{,}4$.

Por que as outras estão erradas:
- **A:** Com $k=30$ o HL já valia $5\times10^5$.
- **C:** Quem quebra com 1 é a média.
- **D:** Inverteu: a mediana é mais robusta.
- **E:** O HL quebra antes, com 30 (com 30, valia $5\times10^5$).

### U4-04 · Eficiência relativa

Como o material define a eficiência relativa de um estimador $T$ e a ERA?

- **A)** A ERA vale só para estimadores; testes têm eficiência diferente.
- **B)** $\text{eff}(T)$ é o poder do teste associado a $T$ para $n=30$.
- **C)** $\text{eff}(T)=\text{Var}(T)/\text{Var}(\bar X)$; valores > 1 favorecem $T$.
- **D)** $\text{eff}(T)$ = ponto de quebra de $T$ dividido pelo da média.
- **E)** $\text{Var}(\bar X)/\text{Var}(T)$; a ERA é seu limite com $n\to\infty$.

**Gabarito: E** — ERA > 1 indica que $T$ é mais eficiente que a média. Testes e ICs têm a mesma ERA dos estimadores associados.

Por que as outras estão erradas:
- **A:** O material afirma que testes e ICs herdam a ERA dos estimadores associados.
- **B:** Não é poder; é razão de variâncias, com ERA no limite.
- **C:** A razão está invertida.
- **D:** Eficiência e robustez são critérios distintos.

### U4-05 · ERA sob normalidade

Sob distribuição normal, quais as ERAs da mediana e do HL em relação à média?

- **A)** Mediana $3/\pi$; HL $2/\pi$.
- **B)** Mediana 1/3; HL 1.
- **C)** Mediana $2/\pi$; HL $3/\pi$.
- **D)** Ambas iguais a 1, pois sob normalidade os três estimadores coincidem.
- **E)** Mediana 2; HL 1,5.

**Gabarito: C** — O Wilcoxon perde só ~5% em relação ao teste t mesmo quando a normalidade vale. $2/\pi\approx0{,}637$ e $3/\pi\approx0{,}955$.

Por que as outras estão erradas:
- **A:** Valores trocados.
- **B:** Esses valores são para a distribuição **uniforme**.
- **D:** Sob normalidade a média é a mais eficiente; as outras ficam abaixo de 1.
- **E:** Esses valores são para a Laplace (caudas pesadas).

### U4-06 · Caudas pesadas (Laplace)

Para a distribuição de Laplace (caudas pesadas), o que acontece com as ERAs?

- **A)** A média passa a ter variância infinita.
- **B)** Só o HL supera a média; a mediana fica em $2/\pi$.
- **C)** Todas ficam menores que 1, como na normal.
- **D)** Mediana e HL superam a média em eficiência.
- **E)** As ERAs ficam todas iguais a 1/3.

**Gabarito: D** — Com caudas pesadas, estimadores robustos ganham eficiência; na Cauchy a ERA é infinita. ERAs: mediana 2, HL 1,5.

Por que as outras estão erradas:
- **A:** Isso ocorre na Cauchy, não na Laplace.
- **B:** $2/\pi$ é o valor na normal; na Laplace a mediana tem ERA 2.
- **C:** Na Laplace, mediana e HL superam a média.
- **E:** 1/3 é a ERA da mediana na uniforme.

### U4-07 · Limite inferior da ERA Wilcoxon × t

Para qualquer distribuição contínua, qual o limite inferior da ERA do Wilcoxon em relação ao teste t?

- **A)** 1.
- **B)** 0,864.
- **C)** 0,955.
- **D)** 0,637.
- **E)** 0.

**Gabarito: B** — Ou seja, o Wilcoxon nunca perde muito, e pode ganhar muito com caudas pesadas.

Por que as outras estão erradas:
- **A:** Na normal a ERA é 0,955 < 1, então 1 não pode ser o mínimo.
- **C:** É a ERA do Wilcoxon sob normalidade, não o mínimo geral.
- **D:** É a ERA da mediana (sinal) sob normalidade.
- **E:** Há um limite inferior positivo: 0,864.

### U4-08 · Conclusão da unidade

Qual é a conclusão da Unidade 4 sobre o teste t?

- **A)** O teste t deve ser sempre preferido, pois tem eficiência 100%.
- **B)** O teste t nunca deve ser usado.
- **C)** O Wilcoxon é recomendado só quando os dados são normais.
- **D)** O teste do sinal deve ser sempre preferido, pois tem o maior ponto de quebra.
- **E)** Pouca perda de eficiência do Wilcoxon por muita robustez; t para modelos avançados.

**Gabarito: E** — Tabela-resumo: sinal (63,7%; 50%), Wilcoxon (95,5%; 29,3%), t (100%; 0%) — eficiência sob N(0,1) e robustez.

Por que as outras estão erradas:
- **A:** 100% é sob normalidade; sua robustez é 0%.
- **B:** O material o recomenda em procedimentos avançados sem análogo NP.
- **C:** A vantagem do Wilcoxon aparece justamente quando a normalidade falha.
- **D:** Ele perde muita eficiência (63,7%) sob normalidade.


---

## Unidade 5 — Testes de Aderência (Qui-quadrado e KS)

### U5-01 · Qui-quadrado de Pearson

No teste qui-quadrado de aderência com $k$ categorias e $F_0$ totalmente especificada, qual a estatística e sua distribuição aproximada sob $H_0$?

- **A)** $\sum(O_i-E_i)^2/E_i\approx\chi^2_{k-1}$.
- **B)** $X^2=\sum (O_i-E_i)^2/O_i\approx\chi^2_k$.
- **C)** $X^2=\sum (O_i-E_i)^2/E_i\approx\chi^2_{k-2}$.
- **D)** $X^2=\sum |O_i-E_i|\approx N(0,1)$.
- **E)** $X^2=\max_i |O_i-E_i|$, com distribuição de Kolmogorov.

**Gabarito: A** — A distribuição nula exata é multinomial, mas costuma ser inviável de calcular. $E_i=np_i$.

Por que as outras estão erradas:
- **B:** O denominador é $E_i$ e os graus de liberdade são $k-1$.
- **C:** Sem parâmetros estimados, perde-se só 1 gl: $k-1$.
- **D:** A estatística usa quadrados divididos por $E_i$ e é aproximada por qui-quadrado.
- **E:** Isso lembra o KS, que trabalha com f.d.a., não com contagens.

### U5-02 · Regra para a aproximação qui-quadrado

Qual regra o material dá para que a aproximação $\chi^2$ seja aceitável?

- **A)** $E_i\ge1$ em todas as categorias, sem outra exigência.
- **B)** $n\ge30$, independentemente das $E_i$.
- **C)** $E_i\ge5$ em ≥ 80% das categorias e $E_i\ge1$ nas demais.
- **D)** $O_i\ge5$ em todas as categorias.
- **E)** $E_i\ge10$ em todas as categorias.

**Gabarito: C** — No Exercício 9 da Lista e no exemplo dos telefones agruparam-se caudas para cumprir a regra.

Por que as outras estão erradas:
- **A:** Exige-se também $E_i\ge5$ em pelo menos 80% delas.
- **B:** O tamanho total não basta; importam as $E_i$.
- **D:** A regra é sobre as frequências **esperadas**, não as observadas.
- **E:** O material não pede 10; pede 5 em 80% e 1 no resto.

### U5-03 · Cassino: valor-p exato × assintótico

No exemplo do cassino (100 jogadas, nº de seis em 3 dados), $X^2_{obs}=25{,}7$, valor-p assintótico ≈ $1{,}1\times10^{-5}$ e valor-p exato (multinomial) ≈ 0,0013. Como interpretar?

- **A)** O assintótico é mais confiável porque $n=100$ é grande.
- **B)** O valor-p exato é maior, logo não se rejeita $H_0$.
- **C)** Os dois valores-p deveriam ser iguais; a diferença indica erro de cálculo.
- **D)** O exato é menor que o assintótico, mostrando que a aproximação é conservadora.
- **E)** A aproximação exagera a evidência ($E_4<1$), mas ainda se rejeita.

**Gabarito: E** — A célula com $E_4=0{,}46$ domina o $X^2$; enumerar as 176.851 tabelas mostra a “explosão combinatória”. O valor-p exato (0,0013) é ~100 vezes o assintótico, mas segue < 0,05.

Por que as outras estão erradas:
- **A:** Com $E_4<1$ a aproximação é ruim, apesar de $n=100$.
- **B:** 0,0013 ainda é menor que 0,05: rejeita-se.
- **C:** A diferença decorre da violação da regra $E_i\ge1$.
- **D:** O exato (0,0013) é **maior** que o assintótico; a aproximação era anticonservadora.

### U5-04 · Qui-quadrado com parâmetros estimados

Se $F_0$ depende de $s$ parâmetros estimados pelos dados, quantos graus de liberdade tem o qui-quadrado com $k$ categorias?

- **A)** $k+s-1$.
- **B)** $k-s-1$.
- **C)** $s-1$.
- **D)** $k-1$, como sempre.
- **E)** $k-s$.

**Gabarito: B** — No cassino modificado ($k=4$, $\theta$ estimado), gl $=2$.

Por que as outras estão erradas:
- **A:** A estimação **reduz** os gl.
- **C:** Os gl dependem do nº de categorias, não só de $s$.
- **D:** Cada parâmetro estimado custa 1 gl.
- **E:** Ainda se perde o gl da restrição $\sum O_i=n$: $k-s-1$.

### U5-05 · Cassino modificado: interpretação

Testando se os dados são $\text{Bin}(3,\theta)$ com $\theta$ estimado, obteve-se $\hat\theta=0{,}25$, $X^2=2{,}64$ (2 gl), valor-p 0,268. Juntando com o teste anterior ($\theta=1/6$, rejeitado), qual a conclusão?

- **A)** O modelo binomial serve, mas com $P(\text{seis})>1/6$.
- **B)** $\hat\theta=0{,}25$ prova que $\theta=1/4$ exatamente.
- **C)** Os dois testes se contradizem; deve-se usar só o de valor-p maior.
- **D)** Os dados não são binomiais.
- **E)** O jogo é honesto, pois o segundo teste não rejeitou.

**Gabarito: A** — O modelo binomial em si é compatível; o problema é o valor $1/6$.

Por que as outras estão erradas:
- **B:** Não rejeitar não prova um valor exato; e o teste foi do modelo, não de $\theta=1/4$.
- **C:** Eles testam hipóteses diferentes e são coerentes entre si.
- **D:** O teste com $\theta$ estimado não rejeitou o modelo binomial.
- **E:** O segundo teste não fixa $\theta=1/6$; o primeiro rejeitou o jogo honesto.

### U5-06 · Kolmogorov-Smirnov: definição e validade

O que é a estatística $D$ do KS de uma amostra e quando ela é livre de distribuição sob $H_0$?

- **A)** $D=\sum_x|F_n(x)-F_0(x)|$; sempre livre de distribuição.
- **B)** $D=\sup_x|F_n(x)-F_0(x)|$; livre de distribuição mesmo com parâmetros estimados.
- **C)** $D=\max_i|X_{(i)}-F_0^{-1}(i/n)|$; livre para dados discretos.
- **D)** $\sup_x|F_n-F_0|$; livre de distribuição se $F_0$ é contínua e especificada.
- **E)** $D$ é a maior distância horizontal entre $F_n$ e $F_0$.

**Gabarito: D** — Se os parâmetros forem estimados, a distribuição nula muda (motiva o Lilliefors).

Por que as outras estão erradas:
- **A:** É o supremo, não a soma; e exige $F_0$ contínua e especificada.
- **B:** Com parâmetros estimados a distribuição nula deixa de valer.
- **C:** $D$ compara f.d.a.s (escala vertical), e a validade exige $F_0$ contínua.
- **E:** É a maior distância **vertical**.

### U5-07 · KS: exemplo da sedimentação

Com 7 medições de sedimentação e $H_0:N(14,2^2)$, obteve-se $D=0{,}4013$ em $X_{(7)}=14{,}5$, valor-p ≈ 0,16. Qual a leitura correta?

- **A)** Não se rejeita $H_0$, o que prova que os dados vêm de $N(14,4)$.
- **B)** Rejeita-se $H_0$, pois $D=0{,}40$ é uma distância grande.
- **C)** Não se rejeita $H_0$; com $n=7$ o KS tem pouco poder.
- **D)** O teste é inválido porque $F_0$ é normal.
- **E)** A maior distância ocorreu em $X_{(1)}=12{,}8$.

**Gabarito: C** — $D=1-F_0(14{,}5)=1-0{,}5987$. A empírica fica toda à esquerda da curva (média aparentemente menor que 14).

Por que as outras estão erradas:
- **A:** Não rejeitar não prova $H_0$, especialmente com baixo poder.
- **B:** A decisão depende do valor-p (0,16 > 0,05), não do tamanho absoluto de $D$.
- **D:** $F_0$ normal com parâmetros **fixados** é perfeitamente válida para o KS.
- **E:** Em $X_{(1)}$ a distância é 0,274; o máximo (0,401) é em $X_{(7)}$.

### U5-08 · Qui-quadrado × KS

Segundo as considerações finais da unidade, quando usar cada teste de aderência?

- **A)** Os dois são intercambiáveis em qualquer situação.
- **B)** KS quando os parâmetros forem estimados; qui-quadrado quando forem conhecidos.
- **C)** KS só para $n$ grande; qui-quadrado para $n$ pequeno.
- **D)** Qui-quadrado para contínuos; KS para categóricos.
- **E)** Qui-quadrado para categóricos; KS para contínuos.

**Gabarito: E** — O KS é a extensão do teste do quantil para todos os quantis ao mesmo tempo.

Por que as outras estão erradas:
- **A:** Cada um é indicado para um tipo de dado.
- **B:** KS com parâmetros estimados não vale (vira Lilliefors); o qui-quadrado é que tem a correção $k-s-1$.
- **C:** O KS funciona para $n$ pequeno e grande.
- **D:** Inverteu as indicações.


---

## Unidade 6 — Testes de Normalidade

### U6-01 · Teste de Lilliefors

O que é o teste de Lilliefors?

- **A)** Um teste baseado no quadrado da correlação entre estatísticas de ordem e seus valores esperados.
- **B)** O KS comum com a tabela usual, aplicado a dados padronizados.
- **C)** Um qui-quadrado com $k-3$ graus de liberdade.
- **D)** KS nos dados padronizados, com distribuição nula própria (simulada).
- **E)** Um teste que dá mais peso às caudas da distribuição.

**Gabarito: D** — Foi um dos primeiros usos de simulação para obter quantis; no exemplo, $D=0{,}1597$ e valor-p ≈ 0,85.

Por que as outras estão erradas:
- **A:** Essa é a ideia do Shapiro-Wilk.
- **B:** A estatística é a mesma, mas a distribuição nula **muda**; usar a tabela do KS é errado.
- **C:** Lilliefors é baseado na f.d.a. empírica, não em contagens.
- **E:** Essa é a característica do Anderson-Darling.

### U6-02 · Por que não usar a tabela do KS

Nos dados de sedimentação, o valor-p de Lilliefors foi ≈ 0,85, mas usar (erradamente) a tabela do KS nos dados padronizados daria 0,98. Por quê?

- **A)** Porque a simulação de Monte Carlo tem erro de 0,13.
- **B)** Porque $D$ tende a ser menor, e a tabela fica conservadora.
- **C)** Porque o Lilliefors usa aproximação normal.
- **D)** Porque com $n=7$ os dois deveriam coincidir.
- **E)** Porque a tabela do KS é anticonservadora com dados padronizados.

**Gabarito: B** — Por isso existe o Lilliefors, com distribuição nula específica.

Por que as outras estão erradas:
- **A:** Com 20.000 réplicas o erro é pequeno; o valor coincide com o `lillie.test`.
- **C:** O Lilliefors usa distribuição obtida por simulação.
- **D:** A diferença não depende de $n$ ser pequeno; é estrutural.
- **E:** É o oposto: ela fica conservadora demais (valor-p maior).

### U6-03 · Anderson-Darling

Qual característica do teste de Anderson-Darling é destacada no material?

- **A)** Dá mais peso ao centro da distribuição.
- **B)** No R, `nortest::ad.test` funciona com qualquer $n\ge3$.
- **C)** Dá mais peso às **caudas**.
- **D)** Só serve para $F_0$ totalmente especificada.
- **E)** É o menos poderoso dos três testes vistos.

**Gabarito: C** — $A^2=-n-\sum\frac{2i-1}{n}[\log F_0(X_{(i)})+\log(1-F_0(X_{(n+1-i)}))]$. Segundo Arshad et al. (2003), é o teste baseado na f.d.a. empírica mais poderoso.

Por que as outras estão erradas:
- **A:** O peso extra é nas caudas.
- **B:** O notebook observa que `ad.test` exige $n\ge8$.
- **D:** Foi aplicado com média e dp estimados.
- **E:** O menos poderoso foi o Lilliefors.

### U6-04 · Shapiro-Wilk

Qual descrição do teste de Shapiro-Wilk está correta?

- **A)** $W$ é um quadrado de correlação; $W\approx1$ indica normalidade.
- **B)** É o KS aplicado a dados padronizados.
- **C)** $W\approx0$ indica normalidade.
- **D)** No R, `shapiro.test` aceita qualquer tamanho amostral.
- **E)** Só detecta assimetria, não curtose.

**Gabarito: A** — Detecta desvios de assimetria e curtose; geralmente é o preferido. No R, `shapiro.test` (até $n=5000$). $W=(\sum a_iX_{(i)})^2/\sum(X_i-\bar X)^2$, correlação entre estatísticas de ordem e seus valores esperados sob normalidade.

Por que as outras estão erradas:
- **B:** Essa é a definição do Lilliefors.
- **C:** Valores próximos de **1** indicam normalidade.
- **D:** Aceita até $n=5000$.
- **E:** Detecta ambos.

### U6-05 · Comparação de poder

Na simulação de poder ($n=30$, rejeições a 5%), qual foi a ordenação típica dos testes nas alternativas?

- **A)** Anderson-Darling > Shapiro-Wilk > Lilliefors.
- **B)** Shapiro-Wilk > Lilliefors > Anderson-Darling.
- **C)** Os três tiveram poder praticamente igual.
- **D)** Lilliefors > Anderson-Darling > Shapiro-Wilk.
- **E)** Shapiro-Wilk > Anderson-Darling > Lilliefors.

**Gabarito: E** — Mesmo padrão do estudo de Razali & Wah (2011) citado nos slides. Ex.: exponencial 0,967 / 0,929 / 0,754.

Por que as outras estão erradas:
- **A:** O SW superou o AD em todas as alternativas simuladas.
- **B:** O AD ficou acima do Lilliefors.
- **C:** As diferenças foram grandes (ex.: uniforme 0,365 vs 0,141).
- **D:** Ordem invertida: o Lilliefors foi o mais fraco.

### U6-06 · Alternativa mais difícil

Na simulação com $n=30$, qual alternativa à normal foi a **mais difícil** de detectar?

- **A)** A $t_3$.
- **B)** A $t_3$, por ter caudas pesadas.
- **C)** A uniforme.
- **D)** A exponencial, por ser assimétrica.
- **E)** Todas foram igualmente difíceis.

**Gabarito: C** — Isso explica, na Lista, por que números de telefone (≈ uniformes) não foram rejeitados como normais. Poder: 0,365 (SW), 0,286 (AD), 0,141 (Lilliefors).

Por que as outras estão erradas:
- **A:** A $t_3$ teve poder intermediário (≈ 0,31 a 0,43).
- **B:** A normal é $H_0$; ali as taxas (~5%) são erro tipo I, não poder.
- **D:** A exponencial foi a mais fácil (poder > 0,75 em todos).
- **E:** Os poderes variaram muito entre as alternativas.

### U6-07 · Linha Normal (H0) da simulação

Na linha “Normal (H0)” da simulação, as taxas de rejeição foram 0,052 (SW), 0,055 (AD) e 0,052 (Lilliefors). O que isso indica?

- **A)** Que o AD é o mais poderoso por ter a maior taxa.
- **B)** Que o erro tipo I fica perto de 5%.
- **C)** Que a simulação está errada, pois deveria dar 0%.
- **D)** Que os testes falham em detectar a normalidade.
- **E)** Que os três testes têm poder de cerca de 5%.

**Gabarito: B** — Sob $H_0$ verdadeira, a proporção de rejeições estima o tamanho do teste.

Por que as outras estão erradas:
- **A:** Uma taxa um pouco maior sob $H_0$ não é poder; as diferenças são ruído de simulação.
- **C:** Com $\alpha=5\%$ espera-se ~5% de rejeições sob $H_0$.
- **D:** Eles **não rejeitaram** a normalidade em ~95% dos casos, como esperado.
- **E:** Sob $H_0$ não se fala em poder; é taxa de erro tipo I.

### U6-08 · Q-Q plot

No Q-Q plot de uma amostra exponencial, aparece curvatura com a cauda direita acima da reta. O que isso indica, e qual o papel dos gráficos?

- **A)** Assimetria; gráficos ajudam, mas não são conclusivos.
- **B)** Variância zero.
- **C)** Normalidade perfeita; a curvatura é esperada.
- **D)** Presença de um único outlier.
- **E)** Caudas leves; e gráficos dispensam testes formais.

**Gabarito: A** — Na sedimentação, os pontos ficam perto da reta e SW dá $W=0{,}954$, valor-p 0,77.

Por que as outras estão erradas:
- **B:** Não há relação com variância nula.
- **C:** Sob normalidade os pontos ficam próximos da reta.
- **D:** Outlier aparece como ponto isolado, não como curvatura sistemática.
- **E:** Curvatura com cauda direita acima indica assimetria; e gráficos não são conclusivos.


---

## Unidade 7 — Testes Pareados

### U7-01 · Estratégia para dados pareados

Qual é a estratégia geral do material para dados pareados (antes/depois, caso-controle…)?

- **A)** Calcular $\bar Y-\bar X$ e compará-lo com uma normal.
- **B)** Tratar $X$ e $Y$ como amostras independentes e usar o WMW.
- **C)** Usar o teste de Kruskal-Wallis com dois grupos.
- **D)** Aplicar um teste de uma amostra às diferenças $D_i$.
- **E)** Descartar os pares com diferenças grandes.

**Gabarito: D** — O pareamento reduz a variação aleatória entre indivíduos.

Por que as outras estão erradas:
- **A:** Isso é paramétrico; a estratégia é aplicar testes de uma amostra a $D_i$.
- **B:** Isso ignora o pareamento e a dependência dentro dos pares.
- **C:** KW é para amostras independentes.
- **E:** Só se descartam diferenças **zero** (empates).

### U7-02 · Teste pareado do sinal (cerveja)

Cerveja: 10 voluntários, 6 pioraram, 3 melhoraram, 1 empatou. $H_1:P(+)<P(-)$. Qual o procedimento e o resultado?

- **A)** Usa-se $T^+$ dos postos das diferenças.
- **B)** $n=10$ contando o empate como “+”; valor-p ≈ 0,38.
- **C)** $T=6$ e valor-p $=P(Y\ge6)$ ≈ 0,254 → rejeita-se $H_0$.
- **D)** $T=3$ com $Y\sim\text{Bin}(10,1/2)$ → valor-p ≈ 0,17.
- **E)** $n^*=9$, $T=3$, valor-p ≈ 0,254 → não se rejeita $H_0$.

**Gabarito: E** — Com só 9 pares não empatados, o teste do sinal tem pouco poder. O empate é descartado; valor-p $=P(Y\le3)$, $Y\sim\text{Bin}(9,1/2)$.

Por que as outras estão erradas:
- **A:** Isso é o Wilcoxon pareado, não o teste do sinal.
- **B:** A recomendação é descartar empates (se forem poucos).
- **C:** 0,254 > 0,05: não se rejeita.
- **D:** O $n$ deve ser o de pares **não empatados** (9).

### U7-03 · Hipóteses sobre medianas

Segundo Hutson & Yu (2023), quando “$\theta_D=0$” (mediana da diferença) equivale a “$\theta_X=\theta_Y$” (medianas marginais iguais)?

- **A)** Nunca.
- **B)** Sob simetria conjunta de $(X,Y)$.
- **C)** Sempre, pois a mediana é linear.
- **D)** Quando $X$ e $Y$ são independentes entre si.
- **E)** Quando $n$ é grande.

**Gabarito: B** — Sem essa condição, a mediana da diferença não é a diferença das medianas.

Por que as outras estão erradas:
- **A:** Há equivalência sob simetria conjunta.
- **C:** A mediana **não** é linear: mediana($Y-X$) ≠ mediana($Y$) − mediana($X$) em geral.
- **D:** A condição citada é simetria conjunta.
- **E:** Não é uma questão assintótica.

### U7-04 · Arbuthnott (1710)

Arbuthnott observou 82 anos seguidos com mais meninos que meninas. Qual o valor-p do teste do sinal e qual seu significado histórico?

- **A)** 0,5; nenhum significado especial.
- **B)** $(1/2)^{82}$; o primeiro uso de postos.
- **C)** $(1/2)^{82}$; o primeiro teste de significância formal.
- **D)** $1/82$; o primeiro teste qui-quadrado.
- **E)** $82/2=41$; o primeiro teste t.

**Gabarito: C** — $T=82$ “+” em 82 pares; sob $H_0$, $T\sim\text{Bin}(82,1/2)$.

Por que as outras estão erradas:
- **A:** O resultado é extremamente significativo e historicamente notável.
- **B:** Não usa postos; usa só sinais.
- **D:** O valor-p é $(1/2)^{82}$, de um teste do sinal.
- **E:** 41 é o valor esperado; o valor-p é $(1/2)^{82}$.

### U7-05 · Teste de McNemar

No teste de McNemar para duas variáveis binárias pareadas, quais pares importam e qual a distribuição exata?

- **A)** Só os concordantes: $T=n_{00}\sim\text{Bin}(n_{00}+n_{11},1/2)$.
- **B)** Os discordantes, com $T\sim\text{Poisson}(n_{01})$.
- **C)** Todos os $n$ pares: $T=n_{01}+n_{11}\sim\text{Bin}(n,1/2)$.
- **D)** Só os discordantes; $n_{01}\sim\text{Bin}(n_{01}+n_{10},1/2)$.
- **E)** Todos os pares, com $\chi^2$ de independência com 1 gl.

**Gabarito: D** — A versão assintótica é $T^*=(n_{01}-n_{10})^2/(n_{01}+n_{10})\approx\chi^2_1$.

Por que as outras estão erradas:
- **A:** É o contrário: só os discordantes.
- **B:** A distribuição condicional exata é binomial com $p=1/2$.
- **C:** Os pares concordantes ($n_{00}$, $n_{11}$) são como empates e não entram.
- **E:** McNemar não é o qui-quadrado de independência; usa só a diagonal secundária.

### U7-06 · McNemar: exemplo do debate

Debate (85 eleitores): 15 migraram de Dem para Rep e 7 de Rep para Dem. Valor-p exato unilateral ≈ 0,067; `mcnemar.test` deu 0,14. Por que o segundo é maior?

- **A)** Porque é bilateral e usa correção de continuidade.
- **B)** Porque o `mcnemar.test` é exato e o outro é aproximado.
- **C)** Porque o valor-p exato está errado.
- **D)** Porque o `mcnemar.test` usa 2 gl.
- **E)** Porque o `mcnemar.test` inclui os 63 eleitores que não mudaram.

**Gabarito: A** — Com 5%, nenhum rejeita $H_0$; há só indicação fraca a favor dos republicanos. Correção: $(|n_{01}-n_{10}|-1)^2$.

Por que as outras estão erradas:
- **B:** O exato é o binomial; o `mcnemar.test` é qui-quadrado com correção.
- **C:** $P(Y\ge15)$, $Y\sim\text{Bin}(22,1/2)$, é ≈ 0,067.
- **D:** Usa 1 gl.
- **E:** Os que não mudaram não entram em nenhuma versão.

### U7-07 · Wilcoxon pareado (calmante)

Calmante: das 9 diferenças $D=Y-X$, só 2 são positivas, com postos 3 e 2. Para $H_1:\theta<0$, qual o resultado?

- **A)** $T^+=5$; valor-p ≈ 0,020 → rejeita-se $H_0$.
- **B)** $T^+=5$; valor-p $=P(T^+\ge5)$ ≈ 0,98 → não se rejeita.
- **C)** Não se pode usar Wilcoxon porque $n<10$.
- **D)** $T^+=2$ (nº de positivas); valor-p ≈ 0,09.
- **E)** $T^+=40$; rejeita-se $H_0$.

**Gabarito: A** — Supõe-se que as $D_i$ são independentes e simétricas em torno de $\theta$.

Por que as outras estão erradas:
- **B:** Para $H_1:\theta<0$ a cauda é a inferior.
- **C:** A distribuição exata vale para qualquer $n$.
- **D:** $T^+$ soma postos, não conta sinais.
- **E:** 40 é $T^-=45-5$; a estatística usada é $T^+$.

### U7-08 · Empates e distribuição condicional

Com $D=(-12,-10,10,12)$, os postos médios são $(3{,}5;1{,}5;1{,}5;3{,}5)$ e $T^+_{obs}=5$. Qual o efeito dos empates?

- **A)** Nenhum: `psignrank` continua exato com postos médios.
- **B)** $T^+$ passa a ter distribuição binomial.
- **C)** Os pares empatados devem ser descartados, como as diferenças zero.
- **D)** Os $2^n$ vetores de sinais deixam de ser equiprováveis.
- **E)** `psignrank` deixa de ser exato; usa-se a distribuição condicional.

**Gabarito: E** — Diferenças zero são descartadas; empates entre $|D_i|$ usam postos médios e a distribuição condicional (ex.: `exactRankTests::wilcox.exact`). Na distribuição condicional, $P(T^+=5)=4/16$, contra $2/16$ sem empates.

Por que as outras estão erradas:
- **A:** Os valores possíveis e as probabilidades mudam; ele vira aproximado.
- **B:** Continua sendo soma de postos com sinais; não vira binomial.
- **C:** Descartam-se só as diferenças **zero**; empates em $|D_i|$ usam postos médios.
- **D:** Eles continuam equiprováveis; o que muda são os postos somados.


---

## Unidade 8 — Duas Amostras Independentes (WMW, KS, Brunner-Munzel)

### U8-01 · O que o WMW testa

O que o teste de Wilcoxon-Mann-Whitney testa, segundo o material?

- **A)** Se as amostras são pareadas.
- **B)** **Dominância** estocástica entre as duas variáveis.
- **C)** Igualdade de médias, sob normalidade.
- **D)** Igualdade de variâncias.
- **E)** Igualdade de medianas, sem suposições adicionais.

**Gabarito: B** — Sob $H_0:F=G$, todos os arranjos de postos são equiprováveis. Só vira teste de medianas com suposições extras (simetria ou deslocamento).

Por que as outras estão erradas:
- **A:** O WMW é para amostras independentes.
- **C:** Isso é o teste t.
- **D:** Para escala usam-se Ansari-Bradley ou Fligner-Killeen.
- **E:** É o equívoco comum listado: só testa medianas com suposições extras.

### U8-02 · Estatísticas W e U

Qual a relação entre $W=\sum_j R(Y_j)$ e $U=\sum_i\sum_j I(X_i\le Y_j)$ ($m$ = tamanho da amostra $Y$)?

- **A)** $W=U-m(m+1)/2$.
- **B)** $W=nm-U$.
- **C)** $W=U+m(m+1)/2$.
- **D)** $W=U+n(n+1)/2$, com $n$ o tamanho de $X$.
- **E)** $W=U\cdot m$.

**Gabarito: C** — $U$ conta quantos pares $(X_i,Y_j)$ têm $Y$ maior; varia de 0 a $nm$.

Por que as outras estão erradas:
- **A:** O sinal está trocado: $W\ge U$.
- **B:** $nm-U$ é o $U$ calculado na outra direção, não $W$.
- **D:** Usa-se o tamanho da amostra cujos postos são somados ($Y$, $m$).
- **E:** A relação é aditiva.

### U8-03 · WMW: exemplo das pedras

Pedras: A = {1, 2, 3, 5}, B = {4, 6, 7, 8, 9} (postos). Obteve-se $U=19$ de $nm=20$, valor-p bilateral ≈ 0,032. Sobre a saída do R, o que é correto?

- **A)** O `W` do R não depende da ordem dos argumentos.
- **B)** O `W` do R é a soma de postos $W=34$.
- **C)** Valor-p 0,032 > 0,025, então não se rejeita no bilateral.
- **D)** O `W` do R é o $U$ (19) e depende da ordem dos argumentos.
- **E)** $U=19$ indica que A é mais resistente.

**Gabarito: D** — Conclusão: rejeita-se $H_0$; as pedras de B tendem a ser mais resistentes. Com `wilcox.test(A, B)` sairia $nm-U=1$.

Por que as outras estão erradas:
- **A:** Depende: invertendo, sai $nm-U=1$.
- **B:** O “W” do R é o $U$ (19), não a soma de postos (34).
- **C:** O valor-p bilateral já está dobrado; compara-se com 0,05.
- **E:** $U$ grande (pares com $B>A$) indica B mais resistente.

### U8-04 · Equívocos comuns sobre o WMW

Qual afirmação sobre o WMW é **correta**?

- **A)** Exige variáveis contínuas, sem empates.
- **B)** Admite empates e não supõe variâncias iguais.
- **C)** Exige variâncias iguais.
- **D)** Só é exato para amostras de tamanhos iguais.
- **E)** É sempre um teste de medianas.

**Gabarito: B** — Variâncias iguais fazem parte do modelo de deslocamento, usado para estimar $\Delta$, não da validade do teste de $F=G$.

Por que as outras estão erradas:
- **A:** É um dos equívocos listados; empates são tratados condicionalmente.
- **C:** Também é equívoco listado.
- **D:** A distribuição exata existe para quaisquer $n,m$ (`pwilcox`).
- **E:** É de dominância.

### U8-05 · Hodges-Lehmann para Δ (placenta)

No modelo de deslocamento $Y\overset d=X+\Delta$ (placenta, $n=5$, $m=10$), obteve-se $\hat\Delta=0{,}305$ e IC 96% $[-0{,}15;0{,}76]$. Como se calcula $\hat\Delta$ e o que o IC indica?

- **A)** $\hat\Delta=\tilde Y-\tilde X$ (diferença de medianas); o IC indica diferença significativa.
- **B)** $\hat\Delta$ = mediana das médias de Walsh da amostra combinada.
- **C)** $\hat\Delta=\bar Y-\bar X$; o IC indica diferença significativa.
- **D)** Mediana das 50 diferenças $Y_j-X_i$; o IC contém 0.
- **E)** O IC tem confiança exatamente 95%.

**Gabarito: D** — IC: com $P(U\le a-1)\le\alpha/2$, $[D_{(a)},D_{(nm+1-a)}]$; aqui $a=9$. Coerente com o valor-p 0,25.

Por que as outras estão erradas:
- **A:** HL usa a mediana das $nm$ diferenças; e o IC contém 0.
- **B:** Médias de Walsh são para uma amostra; aqui usam-se diferenças $Y_j-X_i$.
- **C:** Não é a diferença de médias, e o IC contém 0.
- **E:** A confiança é 96%, por discreteza.

### U8-06 · KS para duas amostras

No exemplo 3, o KS de duas amostras deu $T_1=0{,}4$ (valor-p 0,265), e $Y$ parece mais disperso que $X$. O que caracteriza esse teste?

- **A)** $T_1$ é a maior distância horizontal entre as empíricas.
- **B)** Tem ERA 0,955 no modelo de locação normal.
- **C)** Detecta qualquer diferença, mas tem ERA $2/\pi$ na locação normal.
- **D)** Como o valor-p foi 0,265, as distribuições são iguais.
- **E)** Só detecta diferenças de locação, como o WMW.

**Gabarito: C** — O WMW não “enxerga” diferença de dispersão; o KS enxerga, mas aqui com pouco poder. É consistente contra qualquer diferença (inclusive de variância).

Por que as outras estão erradas:
- **A:** É a maior distância **vertical**: $\sup_x|S_1(x)-S_2(x)|$.
- **B:** 0,955 é a ERA do WMW; a do KS é $2/\pi$.
- **D:** Não rejeitar não prova igualdade; o teste tem baixo poder aqui.
- **E:** Detecta qualquer diferença entre as f.d.a.s.

### U8-07 · Brunner-Munzel: motivação e hipótese

Por que existe o teste de Brunner-Munzel e qual hipótese ele testa?

- **A)** Sob heterocedasticidade o WMW falha; o BM testa $p=1/2$.
- **B)** Porque o WMW não admite empates.
- **C)** Para testar $H_0:\text{mediana}(X)=\text{mediana}(Y)$ sob normalidade.
- **D)** Para dados pareados com empates.
- **E)** Para testar igualdade de variâncias entre dois grupos.

**Gabarito: A** — $H_0:p=1/2$ contém $F=G$ como caso particular; o BM admite empates (“Wilcoxon generalizado”). Pratt (1964); $p=P(X<Y)+\tfrac12P(X=Y)$.

Por que as outras estão erradas:
- **B:** O WMW admite empates; o problema é a heterocedasticidade.
- **C:** Não supõe normalidade nem testa medianas.
- **D:** É para amostras independentes.
- **E:** Ele testa o efeito relativo $p$, não variâncias.

### U8-08 · Brunner-Munzel: exemplo das abelhas

Abelhas ($n=7$, $m=12$): $\hat p=0{,}446$, IC 95% $[0{,}046;0{,}847]$, valor-p (aprox. $t_{\hat f}$, $\hat f=7{,}52$) ≈ 0,76; $\hat\sigma^2_X=26{,}4\gg\hat\sigma^2_Y=1{,}9$. Qual procedimento os slides recomendam aqui e por quê?

- **A)** Usar a aproximação normal, pois $N=19$ é grande.
- **B)** Usar o WMW, porque as amostras são pequenas.
- **C)** Usar o teste de permutação com $19!$ permutações.
- **D)** Rejeitar $H_0$, pois $\hat p\ne1/2$.
- **E)** Teste de permutação exato, pois $n=7$ é pequeno.

**Gabarito: E** — A heterogeneidade do grupo X é justamente a situação em que o WMW não é confiável. São $\binom{19}{7}=50.388$ divisões; valor-p ≈ 0,746.

Por que as outras estão erradas:
- **A:** Para amostras pequenas recomenda-se a permutação.
- **B:** Com heterocedasticidade o WMW não é confiável.
- **C:** Basta considerar as $\binom{19}{7}$ formas de dividir os dados.
- **D:** O IC contém 1/2 e o valor-p é alto.


---

## Unidade 9 — Homogeneidade de Variâncias (Ansari-Bradley, Fligner-Killeen)

### U9-01 · Por que o WMW não serve para dispersão

Por que o WMW não detecta um tratamento que só muda a variabilidade?

- **A)** Porque o WMW exige variâncias iguais.
- **B)** Porque a variância não pode ser estimada com postos.
- **C)** Porque o WMW só funciona com dados normais.
- **D)** Porque o grupo mais disperso recebe só postos altos.
- **E)** O grupo disperso ocupa as duas pontas e os postos se compensam.

**Gabarito: E** — Daí a necessidade de escores que tratem as pontas de forma igual (Ansari-Bradley).

Por que as outras estão erradas:
- **A:** Não é suposição do WMW; o problema é a compensação dos postos.
- **B:** Testes de escala com postos existem (AB, FK).
- **C:** O WMW não exige normalidade.
- **D:** Recebe postos altos **e** baixos.

### U9-02 · Suposições do Ansari-Bradley

Qual a suposição do teste de Freund-Ansari-Bradley (FAB)?

- **A)** Amostras pareadas.
- **B)** Medianas diferentes e desconhecidas.
- **C)** Variâncias iguais.
- **D)** Mesma mediana e formato; diferem só na **escala**.
- **E)** Normalidade das duas populações.

**Gabarito: D** — Modelo locação-escala: $\gamma=\eta_1/\eta_2$; se existem variâncias, $\gamma^2=\text{Var}(X)/\text{Var}(Y)$.

Por que as outras estão erradas:
- **A:** É para amostras independentes.
- **B:** Com medianas desconhecidas/diferentes o FAB tem erro tipo I instável (→ Fligner-Killeen).
- **C:** Variâncias iguais são $H_0$, não suposição.
- **E:** O FAB é não paramétrico.

### U9-03 · Escores de Ansari-Bradley

Na amostra combinada ordenada, quais escores o FAB atribui e como interpretar $C=\sum_j a(R(Y_j))$?

- **A)** Escores normais $\Phi^{-1}(\cdot)$ dos desvios absolutos.
- **B)** $1,2,\dots,N$; $C$ grande ⇒ $Y$ mais disperso.
- **C)** $1,2,3,\dots,3,2,1$; $C$ **pequeno** ⇒ $Y$ mais disperso.
- **D)** Escores grandes nas pontas e pequenos no centro.
- **E)** $1,2,3,\dots,3,2,1$; $C$ grande ⇒ $Y$ mais disperso.

**Gabarito: C** — Escores pequenos nas pontas e grandes no centro. $a(r)=\frac{N+1}{2}-|r-\frac{N+1}{2}|$.

Por que as outras estão erradas:
- **A:** Isso é do Fligner-Killeen.
- **B:** Esses seriam os postos usuais (WMW).
- **D:** É o contrário.
- **E:** $C$ grande significa $Y$ no centro, isto é, **menos** disperso.

### U9-04 · Distribuição nula do FAB

Para $N=5$ e $m=2$, os escores são $1,2,3,2,1$. Qual a probabilidade de $C=3$ sob $H_0$?

- **A)** $0{,}4$ (8/20).
- **B)** $0{,}3$.
- **C)** $0{,}2$.
- **D)** $0{,}25$, por equiprobabilidade dos 4 valores.
- **E)** $0{,}1$.

**Gabarito: A** — $C$ assume 2, 3, 4, 5 com probabilidades 0,1; 0,4; 0,3; 0,2.

Por que as outras estão erradas:
- **B:** 0,3 é $P(C=4)$.
- **C:** 0,2 é $P(C=5)$.
- **D:** Os valores de $C$ não são equiprováveis; os arranjos é que são.
- **E:** 0,1 é $P(C=2)$.

### U9-05 · FAB: exemplo 1

5 medidas de controle e 6 de tratamento; o tratamento reduz a variabilidade? Obteve-se $C=24$ (soma dos escores do tratamento) e $P(C\ge24)=0{,}084$. Conclusão?

- **A)** O valor-p correto é $P(C\le24)$.
- **B)** Não se rejeita $H_0$ a 5%.
- **C)** O tratamento é mais disperso, pois $C=24$ é grande.
- **D)** O teste é inválido porque os grupos têm tamanhos diferentes.
- **E)** Rejeita-se $H_0$: o tratamento reduz a variabilidade.

**Gabarito: B** — Usa-se $P(C\ge24)$ porque $C$ grande indica tratamento menos disperso. Há indício de menor variabilidade no tratamento, que ocupa o centro.

Por que as outras estão erradas:
- **A:** Para “tratamento menos disperso” a cauda relevante é a superior.
- **C:** $C$ grande = menos disperso.
- **D:** Tamanhos diferentes não invalidam o FAB.
- **E:** 0,084 > 0,05.

### U9-06 · Ferro sérico e convenções de software

Ferro sérico: $AB=185{,}5$ (escores de Ramsay) contra $E(AB)=210$. Para $H_1$: Jung-Parekh mais variável, o valor-p é ≈ 0,91. Qual afirmação é correta?

- **A)** Rejeita-se $H_0$: o método Jung-Parekh é menos acurado.
- **B)** $AB<E(AB)$ indica que Ramsay é menos variável.
- **C)** Não há evidência de perda de acurácia; os pacotes usam convenções opostas.
- **D)** O valor-p relevante é 0,0927, pois é menor.
- **E)** `ansari.test` e `ansari.exact` usam a mesma convenção para `alternative`.

**Gabarito: C** — Para esta pergunta, o R básico pede “less” e o `ansari.exact` pede “greater” (ambos ≈ 0,91). Na dúvida, confira pelo sinal de $AB-E(AB)$.

Por que as outras estão erradas:
- **A:** Valor-p 0,91: não se rejeita.
- **B:** $AB$ pequeno = Ramsay nas pontas = **mais** variável.
- **D:** 0,0927 é da direção oposta à hipótese de interesse.
- **E:** Usam convenções opostas — é a “pegadinha” do material.

### U9-07 · ERA e limitações do FAB

Sobre o FAB, o que dizem as considerações do material?

- **A)** ERA $6/\pi^2$ vs F; erro tipo I instável com medianas diferentes.
- **B)** O FAB funciona bem com medianas diferentes.
- **C)** ERA $=2/\pi$ em relação ao teste t.
- **D)** O FAB é mais eficiente e mais robusto que o Mood.
- **E)** ERA = 0,955 e nenhuma limitação.

**Gabarito: A** — Essa limitação motiva o teste de Fligner-Killeen. O Mood tem ERA maior, mas o FAB é mais robusto.

Por que as outras estão erradas:
- **B:** É exatamente quando ele tem erro tipo I instável.
- **C:** A comparação é com o teste F, e a ERA é $6/\pi^2$.
- **D:** O Mood tem ERA maior; o FAB é mais robusto.
- **E:** 0,955 é do Wilcoxon; o FAB tem 0,608 e a limitação das medianas.

### U9-08 · Fligner-Killeen

Qual sequência descreve o teste de Fligner-Killeen, e qual o resultado em InsectSprays (6 sprays)?

- **A)** Centralizar pela média geral, postos usuais, $\chi^2_{k}$; não rejeita.
- **B)** Desvios da mediana de cada grupo, escores normais, $\chi^2_{k-1}$; rejeita.
- **C)** Centralizar pela mediana, escores normais, $F_{k-1,N-k}$; não rejeita.
- **D)** Usar escores $1,2,3,\dots,3,2,1$ na amostra combinada; rejeita.
- **E)** Aplicar Kruskal-Wallis aos dados originais; rejeita.

**Gabarito: B** — Recomendado por Conover, Johnson & Johnson (1981) após comparar 56 testes; generaliza para $k$ grupos. Escores $\Phi^{-1}(\tfrac12+\tfrac{R}{2(N+1)})$; FK = 14,48, 5 gl, valor-p 0,0128.

Por que as outras estão erradas:
- **A:** Centraliza-se pela mediana de cada grupo, com $k-1$ gl; e houve rejeição.
- **C:** A referência é $\chi^2_{k-1}$ e o valor-p (0,013) leva à rejeição.
- **D:** Esses escores são do Ansari-Bradley.
- **E:** KW testa dominância/locação, não dispersão.


---

## Unidade 10 — Kruskal-Wallis (k amostras independentes) e Dunn

### U10-01 · Estatística H

Qual a estatística de Kruskal-Wallis e sua regra de decisão?

- **A)** $H\approx F_{k-1,N-k}$, como na ANOVA.
- **B)** $H\approx\chi^2_k$.
- **C)** Rejeita $H_0$ para $H$ pequeno.
- **D)** $\frac{12}{N(N+1)}\sum n_i(\bar R_i-\frac{N+1}{2})^2$, rejeitando para $H$ grande.
- **E)** $H$ é a soma dos postos do maior grupo.

**Gabarito: D** — Forma equivalente: $\frac{12}{N(N+1)}\sum S_i^2/n_i-3(N+1)$. Para $k=2$ equivale ao WMW bilateral. $H\approx\chi^2_{k-1}$ para grupos grandes.

Por que as outras estão erradas:
- **A:** A referência assintótica é a qui-quadrado.
- **B:** São $k-1$ graus de liberdade.
- **C:** $H$ mede afastamento das médias de postos do centro; rejeita-se para $H$ **grande**.
- **E:** $H$ combina todos os grupos via $\bar R_i$.

### U10-02 · Distribuição nula exata

Três remédios com postos A = {2, 4}, B = {3, 5, 7}, C = {1, 6}. Quantas alocações equiprováveis há sob $H_0$?

- **A)** $2\cdot3\cdot2=12$, o produto dos tamanhos.
- **B)** $3^7=2187$.
- **C)** $7!=5040$.
- **D)** $\binom{7}{3}=35$.
- **E)** 210.

**Gabarito: E** — Cada divisão dos postos $1,\dots,N$ em grupos de tamanhos $n_1,\dots,n_k$ tem probabilidade $1/\binom{N}{n_1,\dots,n_k}$. $\binom{7}{2,3,2}=7!/(2!\,3!\,2!)=210$.

Por que as outras estão erradas:
- **A:** Não é o produto dos tamanhos.
- **B:** Os tamanhos dos grupos são fixos.
- **C:** Permutações dentro de cada grupo não mudam $H$; conta-se o multinomial.
- **D:** Isso só escolhe o grupo B; faltam as escolhas de A e C.

### U10-03 · Exato × qui-quadrado com grupos pequenos

Nos três remédios, $H_{obs}=1{,}18$, valor-p exato 0,657 e valor crítico exato a 5% de 4,71 (contra 5,99 da $\chi^2_2$). O que isso mostra?

- **A)** Que o KW não pode ser usado com $N<10$.
- **B)** Que os remédios diferem significativamente.
- **C)** Que a $\chi^2$ é bem mais conservadora com grupos pequenos.
- **D)** Que exato e aproximado coincidem para $N=7$.
- **E)** Que a $\chi^2$ é anticonservadora com grupos pequenos.

**Gabarito: C** — A distribuição exata é discreta, com poucos valores possíveis.

Por que as outras estão erradas:
- **A:** Pode, com a distribuição exata.
- **B:** Valor-p 0,657: não há evidência de diferença.
- **D:** Os valores críticos diferem bastante.
- **E:** Valor crítico 5,99 > 4,71: ela é mais **conservadora**.

### U10-04 · KW na prática (R)

Como o material resume o KW no R?

- **A)** `wilcox.test` com três grupos faz o KW exato.
- **B)** `coin::kruskal_test` dá o exato para qualquer $k$.
- **C)** `kruskal.test` calcula o valor-p exato sempre que $N<50$.
- **D)** O exato é sempre viável, pois o nº de alocações cresce linearmente.
- **E)** `kruskal.test` só faz a aproximação $\chi^2$.

**Gabarito: E** — O nº de alocações explode: $\binom{15}{5,5,5}=756.756$; $\binom{16}{4,4,4,4}\approx63$ milhões. `coin::kruskal_test(..., distribution = 'approximate')` faz Monte Carlo; nenhuma função faz o exato para $k\ge3$.

Por que as outras estão erradas:
- **A:** `wilcox.test` é para uma ou duas amostras.
- **B:** Com `distribution = 'approximate'` é Monte Carlo; o material diz que nenhuma função faz o exato para $k\ge3$.
- **C:** `kruskal.test` só faz a aproximação $\chi^2$.
- **D:** Ele cresce de forma explosiva.

### U10-05 · Exemplo: eficiência mucociliar

Normais, DOVA e asbestose: somas de postos $S=(36,36,33)$, $H=0{,}771$, valor-p 0,68 (Monte Carlo parecido). Conclusão?

- **A)** Não se rejeita $H_0$.
- **B)** É preciso fazer o teste de Dunn para concluir.
- **C)** As medianas são iguais nas três populações.
- **D)** O Monte Carlo invalida o resultado assintótico.
- **E)** Rejeita-se $H_0$: DOVA tem taxas maiores.

**Gabarito: A** — Somas de postos muito parecidas levam a $H$ pequeno. $S=(36,36,33)$, $H=0{,}771$.

Por que as outras estão erradas:
- **B:** Dunn só é feito após rejeitar a $H_0$ global.
- **C:** Não rejeitar não prova igualdade; e KW é teste de dominância.
- **D:** Os dois valores-p são parecidos e concordam.
- **E:** Valor-p 0,68: não se rejeita.

### U10-06 · Correção para empates

Com empates, qual correção se aplica a $H$, e o que ocorreu em InsectSprays?

- **A)** $H^*=H\cdot[1-\sum(t^3-t)/(N^3-N)]$, que diminui $H$.
- **B)** $H^*=H/[1-\sum(t^3-t)/(N^3-N)]$, que aumenta $H$.
- **C)** O `kruskal.test` ignora empates.
- **D)** Descartam-se as observações empatadas.
- **E)** Com empates, usa-se $\chi^2_{k}$ em vez de $\chi^2_{k-1}$.

**Gabarito: B** — Valor-p ≈ $1{,}5\times10^{-10}$: algum inseticida tende a ter contagens diferentes.

Por que as outras estão erradas:
- **A:** Divide-se por esse fator, o que aumenta $H$.
- **C:** Ele aplica a correção automaticamente.
- **D:** Usam-se postos médios e a correção.
- **E:** Os gl não mudam.

### U10-07 · Cuidados na interpretação do KW

Sobre a interpretação do KW, o que o material afirma?

- **A)** É imune à heterocedasticidade.
- **B)** Só vale para grupos de mesmo tamanho.
- **C)** É sempre um teste de medianas.
- **D)** Só é de locação se as distribuições têm o mesmo formato.
- **E)** Exige normalidade em cada grupo.

**Gabarito: D** — Há a modificação de Rust & Fligner (1984) para esse problema. Isto é, se $F_j(t)=F(t-\tau_j)$; heterocedasticidade distorce o erro tipo I (Kroeger et al., 2021).

Por que as outras estão erradas:
- **A:** Heterocedasticidade distorce o erro tipo I.
- **B:** Vale para tamanhos diferentes; o desbalanceamento agrava problemas de heterocedasticidade.
- **C:** Só sob o modelo de deslocamento.
- **E:** Não exige normalidade.

### U10-08 · Teste de Dunn com Holm (InsectSprays)

Após o KW rejeitar $H_0$ em InsectSprays, o teste de Dunn com correção de Holm indicou 9 pares significativos. Qual a interpretação?

- **A)** {A, B, F} diferem de {C, D, E}; C, D e E são os mais eficazes.
- **B)** O Dunn dispensa o ajuste para comparações múltiplas.
- **C)** A, B e F são os mais eficazes, por terem maiores postos médios.
- **D)** Holm é menos poderoso que Bonferroni.
- **E)** Todos os 15 pares diferem.

**Gabarito: A** — Holm é mais poderoso que Bonferroni, com o mesmo controle do erro tipo I; `dif_postos` dá a direção (ex.: A − C = +40,7).

Por que as outras estão erradas:
- **B:** Os valores-p foram corrigidos por Holm.
- **C:** Postos altos = mais sobreviventes = **menos** eficazes.
- **D:** É mais poderoso, com o mesmo controle.
- **E:** Só 9; dentro de {A, B, F} e de {C, D, E} não há diferença.


---

## Unidade 11 — K > 2 Populações Relacionadas (Friedman e Cochran)

### U11-01 · Postos no Friedman

No teste de Friedman (delineamento em blocos), como se atribuem os postos?

- **A)** Na amostra combinada de todos os blocos.
- **B)** Dentro de cada bloco.
- **C)** Pelos valores absolutos das diferenças entre tratamentos.
- **D)** Dentro de cada tratamento, entre os blocos.
- **E)** Só no primeiro bloco, usado como referência.

**Gabarito: B** — É a generalização do caso pareado para $K>2$ tratamentos. Postos $R_{ij}\in\{1,\dots,K\}$, com postos médios em empates.

Por que as outras estão erradas:
- **A:** Isso seria o KW, que ignora os blocos.
- **C:** Isso lembra o Wilcoxon pareado, não o Friedman.
- **D:** Ranqueia-se dentro de cada **bloco**, entre tratamentos.
- **E:** Todos os blocos são ranqueados.

### U11-02 · Iman-Davenport

Qual versão da estatística de Friedman o curso usa e qual a distribuição de referência?

- **A)** $T_1\approx\chi^2_{(B-1)(K-1)}$.
- **B)** $T_1\approx F_{B-1,K-1}$.
- **C)** $T_1\approx t_{B-1}$.
- **D)** $T\approx\chi^2_{K-1}$, pois é a única disponível.
- **E)** $T_1$ de Iman-Davenport, com $F_{K-1,(B-1)(K-1)}$.

**Gabarito: E** — $T_1=(B-1)(B_2-\tfrac14BK(K+1)^2)/(A_2-B_2)$.

Por que as outras estão erradas:
- **A:** $T_1$ é comparada com a $F$.
- **B:** Os gl são $K-1$ e $(B-1)(K-1)$.
- **C:** A referência é $F_{K-1,(B-1)(K-1)}$.
- **D:** O curso usa a versão $F$ de Iman-Davenport.

### U11-03 · Ervilhas: decisão

Ervilhas (6 tratamentos × 4 blocos): $T_1=6{,}40$ contra $F_{0,95;5;15}=2{,}90$ (valor-p 0,002); `friedman.test` deu $T=13{,}6$, valor-p 0,018. Conclusão?

- **A)** O `friedman.test` dá a versão $F$ de Iman-Davenport.
- **B)** Não se rejeita, porque as duas versões discordam.
- **C)** Rejeita-se $H_0$; pelo menos dois tratamentos diferem.
- **D)** Rejeita-se só a 1%.
- **E)** Todos os tratamentos diferem entre si.

**Gabarito: C** — A versão $F$ é obtida com `PMCMRplus::friedmanTest(..., dist = 'FDist')`. O `friedman.test` do R básico só dá a versão $\chi^2$.

Por que as outras estão erradas:
- **A:** Ele só dá a versão qui-quadrado.
- **B:** Ambas rejeitam a 5%.
- **D:** Pela $F$, 0,002 < 0,01; pela $\chi^2$, 0,018 > 0,01. A conclusão a 5% é rejeitar.
- **E:** A rejeição global só diz que **pelo menos dois** diferem.

### U11-04 · A2 com e sem empates

Sem empates, $A_2=\sum R_{ij}^2=BK(K+1)(2K+1)/6$, que para as ervilhas ($B=4$, $K=6$) daria 364. Mas obteve-se $A_2=361$. Por quê?

- **A)** Porque $A_2$ depende dos valores originais, não dos postos.
- **B)** Por erro de arredondamento.
- **C)** Porque a fórmula correta é $BK(K+1)/2$.
- **D)** Por causa dos empates dentro de blocos.
- **E)** Porque um bloco foi descartado.

**Gabarito: D** — Por isso se calcula $A_2$ diretamente dos postos observados.

Por que as outras estão erradas:
- **A:** $A_2$ é calculado com os postos.
- **B:** A diferença decorre dos postos médios, não de arredondamento.
- **C:** $BK(K+1)/2$ é a soma dos postos, não dos quadrados.
- **E:** Os 4 blocos foram usados.

### U11-05 · Comparações múltiplas no Friedman

Nas ervilhas, a margem de erro das comparações múltiplas foi 7,20, e o tratamento 2 (ácido giberélico) teve a maior soma de postos. O que se conclui sobre ele?

- **A)** É o líder, mas não difere de 4 e 5.
- **B)** Difere significativamente de todos os demais.
- **C)** Não difere de nenhum tratamento.
- **D)** É o pior tratamento.
- **E)** Só difere do controle.

**Gabarito: A** — Critério: $|R_j-R_l|>t_{1-\alpha/2;(B-1)(K-1)}\sqrt{2B(A_2-B_2)/((B-1)(K-1))}$. Pares significativos: 1-2, 1-4, 1-5, 2-3, 2-6, 3-4.

Por que as outras estão erradas:
- **B:** $|22-19|=3$ e $|22-15|=7$ não superam 7,20.
- **C:** Difere de 1, 3 e 6.
- **D:** Tem a maior soma de postos (maior nº de nós).
- **E:** Também difere de 3 e 6.

### U11-06 · Exemplo do beisebol

Beisebol (22 jogadores × 3 métodos): somas de postos $R=(53,47,32)$ para arredondado, ângulo fechado e ângulo aberto; $T_1=7{,}12$, valor-p 0,002. Qual método é o melhor?

- **A)** Arredondado, por ter a maior soma de postos.
- **B)** Não é possível dizer sem o teste t pareado.
- **C)** Ângulo fechado, que difere dos outros dois.
- **D)** Os três métodos são equivalentes.
- **E)** Ângulo aberto.

**Gabarito: E** — Margem das comparações múltiplas: 11,57. Menor soma de postos = menor tempo; difere dos outros dois, que não diferem entre si.

Por que as outras estão erradas:
- **A:** Postos maiores = tempos maiores = pior.
- **B:** As comparações múltiplas do Friedman respondem à pergunta.
- **C:** O fechado não difere do arredondado.
- **D:** $H_0$ foi rejeitada.

### U11-07 · Q de Cochran

3 métodos para prever 12 jogos (1 = acerto): totais 8, 10 e 7; $T=2{,}8$, valor-p 0,247. Qual afirmação é correta?

- **A)** O Cochran é para respostas contínuas em blocos.
- **B)** Não se rejeita $H_0$; blocos todos iguais não informam.
- **C)** Os jogos com respostas iguais nos três métodos são os que mais pesam.
- **D)** Rejeita-se $H_0$: o método 2 é o melhor.
- **E)** $T\approx\chi^2_K$.

**Gabarito: B** — $T=K(K-1)\sum(C_j-N/K)^2/\sum R_i(K-R_i)\approx\chi^2_{K-1}$. Blocos com todas as respostas iguais têm $R_i(K-R_i)=0$.

Por que as outras estão erradas:
- **A:** É para respostas **binárias**.
- **C:** Eles têm $R_i(K-R_i)=0$, como empates no McNemar.
- **D:** $T=2{,}8<5{,}99$; não se rejeita.
- **E:** São $K-1$ gl.

### U11-08 · Cochran com K = 2

Para $K=2$, o Q de Cochran se reduz a qual teste? (Com os dados do debate, ambos deram 2,909.)

- **A)** Ao teste do sinal com correção de continuidade.
- **B)** Ao Friedman com versão F.
- **C)** Ao WMW.
- **D)** McNemar sem correção de continuidade.
- **E)** Ao qui-quadrado de independência da tabela 2×2.

**Gabarito: D** — É a mesma ideia: só pares/blocos discordantes informam.

Por que as outras estão erradas:
- **A:** A identidade é com o McNemar **sem** correção.
- **B:** O resultado citado é a equivalência com o McNemar.
- **C:** WMW é para amostras independentes contínuas/ordinais.
- **E:** Esse usa todas as células; McNemar/Cochran usam só os discordantes.


---

## Unidade 12 — Medidas de Associação e Correlação

### U12-01 · Limitações de Pearson

No cenário “Quadrática (U)”, Pearson, Spearman e Kendall ficaram perto de 0 (0,038; 0,019; 0,007). O que isso ensina?

- **A)** Que não há relação entre $X$ e $Y$.
- **B)** Que Spearman detecta qualquer tipo de relação.
- **C)** Que nenhum detecta relações não monotônicas.
- **D)** Que Kendall é o melhor para relações quadráticas.
- **E)** Que a amostra é pequena demais.

**Gabarito: C** — Pearson mede só relação linear; Spearman e Kendall, relação monotônica.

Por que as outras estão erradas:
- **A:** Há uma relação quadrática forte; os coeficientes não a captam.
- **B:** Spearman detecta relações monotônicas, não em U.
- **D:** Kendall também ficou perto de 0.
- **E:** O problema é a forma da relação, não o $n$.

### U12-02 · Efeito de um outlier

No cenário “Linear + 1 outlier”, Pearson foi −0,033, Spearman 0,758 e Kendall 0,692. Por quê?

- **A)** Porque Kendall e Spearman exigem normalidade.
- **B)** Porque Pearson mede relação monotônica.
- **C)** Porque o outlier torna a relação negativa.
- **D)** Pearson não é robusto; os de postos são.
- **E)** Porque Spearman ignora o outlier ao descartá-lo.

**Gabarito: D** — Pearson é sensível a valores extremos.

Por que as outras estão erradas:
- **A:** Não exigem.
- **B:** Pearson mede relação **linear** e não é robusto.
- **C:** A relação dos demais 29 pontos continua positiva.
- **E:** Ele não descarta; usa o posto do outlier, que é limitado.

### U12-03 · Coeficiente de Spearman

Como se define o coeficiente de Spearman $R$?

- **A)** É o Pearson calculado nos postos.
- **B)** É o Pearson calculado nos valores originais, após remover outliers.
- **C)** É a proporção de pares concordantes.
- **D)** $R=T/[n(n^2-1)]$, com $T$ como acima.
- **E)** $R=1-6T/n^2$, válido com ou sem empates.

**Gabarito: A** — Mede relação monotônica; postos perfeitamente pareados dão $T=0$ e $R=1$. Sem empates: $R=1-6T/[n(n^2-1)]$, $T=\sum(R(X_i)-R(Y_i))^2$.

Por que as outras estão erradas:
- **B:** É calculado nos postos.
- **C:** Essa ideia é de Kendall.
- **D:** Falta o “$1-6\cdot$”: $T=0$ deve dar $R=1$.
- **E:** O denominador é $n(n^2-1)$ e o atalho só vale sem (ou com poucos) empates.

### U12-04 · Distribuição exata de Spearman (n = 4)

Para $n=4$, enumerando as $4!=24$ permutações, $P(R=1)=1/24\approx0{,}042$. O que isso implica para um teste bilateral a 5%?

- **A)** Rejeita-se sempre que $R=1$.
- **B)** Rejeita-se se $R\ge0{,}8$, pois $P(R\ge0{,}8)=0{,}042$.
- **C)** O valor-p mínimo é 1/24 no bilateral.
- **D)** A distribuição de $R$ é assimétrica para $n$ pequeno.
- **E)** Que nunca se rejeita $H_0$ bilateral a 5%.

**Gabarito: E** — A distribuição é discreta e simétrica em torno de 0; o tamanho real raramente é $\alpha$. O menor valor-p bilateral possível é $2/24\approx0{,}083$.

Por que as outras estão erradas:
- **A:** $2\times1/24=0{,}083>0{,}05$.
- **B:** $P(R\ge0{,}8)=0{,}167$; e no bilateral dobra-se.
- **C:** 1/24 é o mínimo **unilateral**.
- **D:** É simétrica em torno de 0.

### U12-05 · Spearman com empates (gêmeos)

Gêmeos: com empates, as fórmulas deram 0,729 (definição), 0,738 (atalho) e 0,735 (Pearson nos postos médios). Qual o `cor.test` usa e por quê?

- **A)** A definição do slide, pois o R segue os slides.
- **B)** O $\tau_b$ de Kendall.
- **C)** Pearson nos postos médios, correto com empates.
- **D)** Descarta os empates e calcula $R$ com os demais.
- **E)** O atalho $1-6T/(n(n^2-1))$, por ser exato com empates.

**Gabarito: C** — O aviso “cannot compute exact p-value with ties” indica aproximação; a permutação deu valor-p ≈ 0,008, perto do 0,0064 do `cor.test`. O valor reportado é 0,7355; o denominador $n(n^2-1)/12$ só vale sem empates.

Por que as outras estão erradas:
- **A:** O R reporta Pearson nos postos médios (0,7355).
- **B:** $\tau_b$ é usado no `method = 'kendall'`.
- **D:** Usa postos médios, não descarta.
- **E:** O atalho só vale sem empates.

### U12-06 · Kendall: pares e τ

Gêmeos: $N_c=49$, $N_d=12$ e 5 pares empatados, de $\binom{12}{2}=66$. Pela fórmula do slide, $\tau=(N_c-N_d)/[n(n-1)/2]=0{,}561$, mas o `cor.test` dá 0,583. Por quê?

- **A)** Porque o R usa os valores originais em vez de pares.
- **B)** Porque o R usa o $\tau_b$, que desconta os empates.
- **C)** Porque o R usa a aproximação normal para $\tau$.
- **D)** Porque o slide está errado: $\tau=N_c/66$.
- **E)** Porque o R conta os empatados como concordantes.

**Gabarito: B** — Sem empates, $\tau_a$ e $\tau_b$ coincidem.

Por que as outras estão erradas:
- **A:** Kendall é sempre baseado em pares.
- **C:** A aproximação normal afeta o valor-p, não a estimativa.
- **D:** $\tau=(N_c-N_d)/66$; o R usa outra versão ($\tau_b$).
- **E:** Os empatados não entram no numerador; mudam o denominador.

### U12-07 · Interpretação de Kendall

Nos gêmeos, $\tau\approx0{,}58$ e Spearman $R\approx0{,}74$. Qual afirmação é correta?

- **A)** Kendall converge mais devagar para a normal que Spearman.
- **B)** Kendall e Spearman levam a conclusões opostas nesse exemplo.
- **C)** A associação de Kendall é mais fraca que a de Spearman.
- **D)** $\tau=0{,}58$ significa que 58% dos pares são concordantes.
- **E)** $\tau$ menor não significa associação mais fraca.

**Gabarito: E** — Kendall converge mais rápido para a normal e tem interpretação direta em termos de probabilidades de pares. Entre pares não empatados, 49/61 ≈ 80% são concordantes.

Por que as outras estão erradas:
- **A:** Converge **mais rápido**.
- **B:** Ambos rejeitam $H_0$ (valores-p 0,010 e 0,0064).
- **C:** São escalas diferentes; não se comparam diretamente.
- **D:** A proporção de concordantes (entre não empatados) é 0,80; $\tau$ é a diferença normalizada.

### U12-08 · Qui-quadrado de independência

Vestibular (escola × faixa de nota, tabela 2×4, $n=128$): $\chi^2=17{,}29$, 3 gl, valor-p 0,0006; uma célula tem esperado 4,3. Qual afirmação é correta?

- **A)** Como há esperado < 5, o resultado deve ser descartado.
- **B)** Alunos de escola pública aparecem menos que o esperado nas faixas altas.
- **C)** $e_{lj}=n/(rc)$, isto é, todas as células com o mesmo esperado.
- **D)** Rejeita-se a independência; métodos exatos confirmam.
- **E)** gl $=rc-1=7$.

**Gabarito: D** — A distribuição exata vem de permutar os dados com **marginais fixas**; com esperados muito baixos, prefira-a. $e_{lj}=n_{l\cdot}n_{\cdot j}/n$, gl $=3$; permutação ≈ 0,0004 e Fisher ≈ 0,0006.

Por que as outras estão erradas:
- **A:** Os métodos exatos/permutação confirmam o resultado.
- **B:** Aparecem **mais** que o esperado nas faixas altas (351–500).
- **C:** Os esperados dependem das marginais.
- **E:** Para independência, gl $=(r-1)(c-1)$.

### U12-09 · Coeficientes de contingência

No vestibular ($\chi^2=17{,}3$, $n=128$, $q=\min\{r,c\}=2$), $R_1$ de Cramér $=0{,}135$ e $R_2$ de Pearson $=0{,}345$. Qual afirmação é correta?

- **A)** $R_2$ pode atingir 1 em qualquer tabela.
- **B)** O $\chi^2$ é uma boa medida de associação, pois varia entre 0 e 1.
- **C)** $R_1=\chi^2/[n(q-1)]$; a associação é fraca a moderada.
- **D)** $R_1$ e $R_3$ diferem aqui porque $q=2$.
- **E)** Significância estatística implica associação forte.

**Gabarito: C** — O $\chi^2$ não tem máximo, por isso não serve como medida; a escolha da medida é “mais pessoal do que estatística”. O “V de Cramér” da literatura costuma ser $\sqrt{R_1}=0{,}367$; $R_2$ tem máximo 0,707 aqui.

Por que as outras estão erradas:
- **A:** $R_2\le\sqrt{(q-1)/q}<1$.
- **B:** O $\chi^2$ não tem valor máximo.
- **D:** Com $q=2$, $R_1=R_3=\chi^2/n$.
- **E:** Com $n=128$, efeitos moderados já são detectados.


---

## Unidade 13 — Estimação de Densidades

### U13-01 · Do histograma ao estimador ingênuo

Usando $F(x+h)-F(x-h)\approx2hf(x)$ e trocando $F$ por $F_n$, obtém-se $\hat f(x)=\frac{1}{2nh}\sum I(x-h<X_i\le x+h)$. O que se obtém ao avaliá-lo só nos centros de intervalos de largura $2h$?

- **A)** Uma curva suave e diferenciável em todo $x$.
- **B)** O histograma de densidade.
- **C)** O estimador de kernel gaussiano.
- **D)** A f.d.a. empírica.
- **E)** O Q-Q plot.

**Gabarito: B** — O histograma depende dos pontos de corte; a janela móvel dá curva em escada. Avaliado em todo $x$, é a janela móvel (estimador “ingênuo”).

Por que as outras estão erradas:
- **A:** O resultado é em degraus.
- **C:** O gaussiano usa outro $K$; aqui o kernel é uniforme.
- **D:** $F_n$ é usada na construção; o resultado é uma densidade.
- **E:** Não tem relação.

### U13-02 · Kernel uniforme

Reescrevendo o estimador ingênuo como $\frac{1}{nh}\sum K(\frac{x-X_i}{h})$, qual é o $K$ e o que ele implica?

- **A)** Kernel uniforme: mesmo peso a todos a menos de $h$.
- **B)** $K(u)=\tfrac34(1-u^2)$: pesos maiores no centro.
- **C)** $K(u)=I(u>0)$: só observações à direita contam.
- **D)** $K(u)=1$: todas as observações da amostra têm o mesmo peso.
- **E)** $K=\varphi$ (normal padrão): pesos decrescentes com a distância.

**Gabarito: A** — Para dar mais peso às observações próximas, troca-se por outro kernel. $K(u)=\tfrac12I(-1<u\le1)$.

Por que as outras estão erradas:
- **B:** Esse é o Epanechnikov.
- **C:** O kernel é simétrico.
- **D:** Só as que estão a menos de $h$ de $x$.
- **E:** Esse é o kernel gaussiano, não o do estimador ingênuo.

### U13-03 · Condições sobre o kernel

Quais condições sobre $K$ garantem que $\hat f(x\mid h)$ seja uma densidade válida?

- **A)** $K$ deve ser a densidade normal.
- **B)** $\int K=h$.
- **C)** $K\ge0$, simétrico, $\int K=1$ e $\sigma_K^2<\infty$.
- **D)** $K$ deve ser crescente e limitado.
- **E)** $K$ deve ter suporte compacto.

**Gabarito: C** — $h$ é a largura de banda (bandwidth). Então $\hat f$ é uma média de $n$ “montinhos” e integra 1.

Por que as outras estão erradas:
- **A:** Qualquer kernel que cumpra as condições serve.
- **B:** $\int K=1$; o $1/h$ do estimador cuida da escala.
- **D:** Deve ser simétrico, não crescente.
- **E:** O gaussiano não tem suporte compacto e é válido.

### U13-04 · Escolha do kernel

Sobre os kernels gaussiano, Epanechnikov e retangular, qual afirmação é correta?

- **A)** O Epanechnikov é o mais eficiente, mas o kernel importa pouco.
- **B)** A escolha do kernel é mais importante que a de $h$.
- **C)** O gaussiano produz estimativas em degraus.
- **D)** O retangular é o mais eficiente.
- **E)** O Epanechnikov dá $\hat f$ infinitamente diferenciável.

**Gabarito: A** — Com variância 1, os kernels têm formatos muito parecidos, exceto o retangular. Gaussiano: infinitamente diferenciável; retangular: nem contínua.

Por que as outras estão erradas:
- **B:** É o contrário.
- **C:** Degraus são do retangular.
- **D:** O mais eficiente é o Epanechnikov.
- **E:** Ele dá $\hat f$ contínua, não diferenciável.

### U13-05 · Parametrização do density()

Em `density()`, o argumento `bw` é o desvio-padrão do kernel. Para reproduzir o kernel retangular em $(-1,1)$ com largura $h$ do slide, qual `bw` usar?

- **A)** `bw = h`.
- **B)** `bw = h/sqrt(3)`.
- **C)** `bw = 2*h`.
- **D)** `bw = h/3`, pois $\sigma_K^2=1/3$.
- **E)** `bw = h*sqrt(3)`.

**Gabarito: B** — Para o gaussiano, `bw = h`. O KDE manual coincidiu com `density()`. Pois $\sigma_K=1/\sqrt3$ para esse kernel.

Por que as outras estão erradas:
- **A:** Isso vale para o gaussiano; o retangular precisa do reescalonamento.
- **C:** $2h$ é a largura total da janela, não o desvio-padrão.
- **D:** $\sigma_K^2=1/3$, logo $\sigma_K=1/\sqrt3$.
- **E:** Divide-se por $\sqrt3$, não multiplica.

### U13-06 · Vício do KDE

Assintoticamente, $\text{Vício}[\hat f(x\mid h)]\approx\tfrac12f''(x)h^2\sigma_K^2$. Onde o vício é negativo e onde é positivo?

- **A)** Proporcional a $1/(nh)$.
- **B)** Sempre positivo, pois o kernel espalha massa.
- **C)** Negativo nas caudas e positivo nos picos.
- **D)** Negativo nos picos; positivo em vales e caudas.
- **E)** Nulo em todo $x$, pois $K$ é simétrico.

**Gabarito: D** — A simulação com $N(0,1)$ confirmou: vício negativo em $x=0$ e positivo em $x=2$.

Por que as outras estão erradas:
- **A:** $1/(nh)$ é a ordem da variância; o vício cresce com $h^2$.
- **B:** O sinal depende de $f''(x)$.
- **C:** Invertido.
- **E:** A simetria anula o termo de 1ª ordem, não o de 2ª.

### U13-07 · Variância do KDE

Qual a variância aproximada de $\hat f(x\mid h)$ e sua interpretação?

- **A)** $f''(x)h^2$.
- **B)** Não depende de $f(x)$.
- **C)** $f(x)/n$, como a variância de uma média.
- **D)** Cresce com $h$.
- **E)** $f(x)R(K)/(nh)$: $nh$ é o tamanho amostral efetivo.

**Gabarito: E** — No exemplo com $n=20$, poucas observações respondem por quase todo o peso de $\hat f(2)$.

Por que as outras estão erradas:
- **A:** Essa é a forma do vício.
- **B:** Cresce com $f(x)$: maior no pico que na cauda.
- **C:** A ordem é $1/(nh)$, não $1/n$.
- **D:** Cai com $h$ (por $1/(nh)$).

### U13-08 · Dilema vício × variância e escolha de h

Sobre a largura de banda $h$, qual afirmação é correta?

- **A)** $h$ pequeno: pouco vício e muita variância; $h$ grande: o contrário.
- **B)** $h$ pequeno dá curva suave demais.
- **C)** Silverman sempre recupera as duas modas de uma mistura bimodal.
- **D)** $h$ grande reduz vício e variância ao mesmo tempo.
- **E)** Quando $h\to\infty$, $\hat f$ tende a picos em cada observação.

**Gabarito: A** — `bw.nrd0` (Silverman) é o padrão do `density`; `bw.SJ` costuma ser recomendado. Silverman/Scott, inflados pela bimodalidade, dão $h$ maior; Sheather-Jones se adapta melhor.

Por que as outras estão erradas:
- **B:** $h$ pequeno dá curva serrilhada.
- **C:** Usa o desvio-padrão inflado e tende a achatar as modas.
- **D:** $h$ grande aumenta o vício.
- **E:** Isso ocorre com $h\to0$; com $h\to\infty$, $\hat f$ fica achatada.


---

## Lista de Exercícios 1 — Resolução

### L1-01 · Ex. 1 — Dado com 51 seis em 235

51 seis em 235 lançamentos; $H_0:p\le1/6$ vs $H_1:p>1/6$. Valor-p exato ≈ 0,0265. Conclusão a 1% e a 5%?

- **A)** O teste não pode ser feito com $n=235$ sem aproximação normal.
- **B)** Rejeita a 1% e a 5%.
- **C)** Rejeita a 1%, mas não a 5%.
- **D)** Não rejeita em nenhum dos dois.
- **E)** Rejeita $H_0$ a 5%, mas não a 1%.

**Gabarito: E** — Coerente com os ICs: o de 99% (mais largo) inclui 1/6; o de Wilson 95% fica por pouco acima.

Por que as outras estão erradas:
- **A:** O binomial exato funciona; a normal (0,0236) é só aproximação.
- **B:** 0,0265 > 0,01.
- **C:** Impossível: rejeitar a 1% implica rejeitar a 5%.
- **D:** 0,0265 < 0,05.

### L1-02 · Ex. 2 — Nenhum inseto com a característica

0 de 18 insetos têm a característica A; esperava-se $p=0{,}20$ (bilateral). Qual o valor-p pela regra dos slides?

- **A)** $0{,}2^{18}$.
- **B)** $2\times0{,}8^{18}\approx0{,}036$.
- **C)** $0{,}8^{18}\approx0{,}018$, sem dobrar.
- **D)** Não há valor-p, pois $T=0$.
- **E)** $1-0{,}8^{18}\approx0{,}98$.

**Gabarito: B** — O `binom.test` dá 0,0343 (outra regra bilateral), com a mesma conclusão.

Por que as outras estão erradas:
- **A:** $P(T=0)=(1-p)^{18}=0{,}8^{18}$.
- **C:** O teste é bilateral: dobra-se a menor cauda.
- **D:** $T=0$ é um resultado válido, com probabilidade calculável.
- **E:** Essa é $P(T\ge1)$, a cauda oposta.

### L1-03 · Ex. 3 — Percentil 95% da altura

$n=100$; esperavam-se 95 pessoas com altura $\le70{,}3$, observaram-se $T_1=T_2=90$; valor-p bilateral ≈ 0,0564. O que se conclui e o que foi necessário saber?

- **A)** Usa-se Wilcoxon, pois envolve o percentil 95%.
- **B)** $T_1\ne T_2$, pois há empates.
- **C)** Rejeita-se $H_0$, pois 90 < 95.
- **D)** Não se rejeita; bastou contar cada lado de 70,3.
- **E)** Foi necessário conhecer as 100 alturas.

**Gabarito: D** — Não é preciso conhecer as outras 88 alturas.

Por que as outras estão erradas:
- **A:** Percentis são testados pelo teste do quantil.
- **B:** Nenhuma altura é exatamente 70,3: $T_1=T_2=90$.
- **C:** A diferença não é significativa a 5% (0,0564).
- **E:** Basta a contagem de cada lado de 70,3.

### L1-04 · Ex. 4b — 1º quartil dos pesos

$H_0$: 1º quartil $\ge150$ vs $H_1$: 1º quartil $<150$, com 20 pesos (16 abaixo de 150). Como se obtém o valor-p?

- **A)** Valor-p bilateral $2\min\{\cdot\}$.
- **B)** Não se rejeita, pois $T_1=T_2$.
- **C)** $P(Y\ge16)$, $Y\sim\text{Bin}(20;0{,}25)$; rejeita-se.
- **D)** Valor-p $=P(Y\ge16)$ com $Y\sim\text{Bin}(20;0{,}75)$.
- **E)** Valor-p $=P(Y\le T_1)$, $Y\sim\text{Bin}(20;0{,}5)$.

**Gabarito: C** — Muitas observações abaixo de 150 indicam quartil menor que 150. $H_1:x_{0,25}<150\iff P(X<150)>0{,}25$; usa-se $T_2=16$.

Por que as outras estão erradas:
- **A:** A hipótese é unilateral.
- **B:** $T_1=T_2$ só indica ausência de empates com 150.
- **D:** A probabilidade sob $H_0$ é $p^\star=0{,}25$.
- **E:** $p^\star=0{,}25$ (1º quartil) e, para $H_1$ “menor”, usa-se $P(Y\ge T_2)$.

### L1-05 · Ex. 6 — Páginas de livros

12 livros, Wilcoxon para $H_0$: média = 400. $T^+=19$, valor-p 0,13, $\hat\theta_{HL}=315{,}75$, IC 95,75% $[200{,}5;433]$. Qual ressalva o material faz?

- **A)** O HL deveria ser a mediana amostral.
- **B)** Os dados precisariam ser normais.
- **C)** O IC não contém 400, contradizendo o teste.
- **D)** $T^+=19$ deveria ser 5, o nº de livros com mais de 400 páginas.
- **E)** A simetria é discutível (dados parecem bimodais).

**Gabarito: E** — O IC contém 400, coerente com não rejeitar $H_0$.

Por que as outras estão erradas:
- **A:** HL é a mediana das médias de Walsh.
- **B:** Wilcoxon não exige normalidade, só simetria.
- **C:** $[200{,}5;433]$ contém 400.
- **D:** 5 é a estatística do sinal; $T^+$ soma postos (1+3+4+5+6).

### L1-06 · Ex. 7 — Droga para insônia

11 pacientes, $H_1:\theta>2$ h. Sinal: valor-p ≈ 0,033; Wilcoxon exato condicional (empate em $|D|=0{,}4$): $T^+=55$, valor-p ≈ 0,025. Qual teste é a escolha mais segura e por quê?

- **A)** O Wilcoxon com `psignrank`, ignorando o empate.
- **B)** O Wilcoxon, por ser sempre mais poderoso.
- **C)** O sinal, pois os dados são assimétricos.
- **D)** Nenhum, pois os dois discordam.
- **E)** O teste t, pois $n=11$.

**Gabarito: C** — A droga aumenta o tempo mediano de sono, ao nível de 5%.

Por que as outras estão erradas:
- **A:** Com empate, o exato é a distribuição condicional; e a questão principal é a simetria.
- **B:** O poder extra depende da simetria, que é duvidosa aqui.
- **D:** Os dois rejeitam $H_0$.
- **E:** Assimetria com $n$ pequeno desaconselha o t.

### L1-07 · Ex. 9 — Peças defeituosas (exatidão dos testes)

Ajustaram-se Binomial e Poisson (com parâmetro estimado) por qui-quadrado e KS. Os testes são exatos?

- **A)** O $\chi^2$, porque as categorias foram agrupadas.
- **B)** Nenhum é exato.
- **C)** O bootstrap paramétrico torna o KS exato.
- **D)** Ambos são exatos, pois usam as frequências observadas.
- **E)** O KS é exato, pois é livre de distribuição.

**Gabarito: B** — Nenhum modelo foi rejeitado; o natural é o binomial (13 peças por amostra). O $\chi^2$ é assintótico; o KS exige $F_0$ contínua e especificada — aqui é discreta e estimada, por isso o bootstrap paramétrico.

Por que as outras estão erradas:
- **A:** Agrupar melhora a aproximação, mas não a torna exata.
- **C:** O valor-p é aproximado (Monte Carlo).
- **D:** O $\chi^2$ é assintótico e o KS não vale nessas condições.
- **E:** Só para $F_0$ contínua e especificada; aqui é discreta e estimada.

### L1-08 · Ex. 11 — Números de telefone

50 números de 2 dígitos: $\chi^2$, Shapiro-Wilk (p = 0,35), Lilliefors (0,57) e AD (0,50) não rejeitaram a normalidade. Qual a interpretação?

- **A)** Os testes têm pouco poder contra a uniforme.
- **B)** Os testes estão errados, pois deveriam rejeitar.
- **C)** O KS comum com $\bar x$ e $s$ é o mais indicado aqui.
- **D)** Os números de telefone seguem distribuição normal.
- **E)** O qui-quadrado deve ser o teste principal.

**Gabarito: A** — Procedimento recomendado: gráficos (Q-Q), Shapiro-Wilk + AD, evitar KS com parâmetros estimados, avaliar contexto e $n$. Os números deveriam ser ≈ uniformes em 10–99; “não rejeitar” não prova normalidade.

Por que as outras estão erradas:
- **B:** Estão corretos; apenas têm baixo poder contra a uniforme.
- **C:** O material recomenda evitar KS com parâmetros estimados (usar Lilliefors).
- **D:** Não rejeitar não prova $H_0$.
- **E:** Ele perde informação ao agrupar; o principal é o Shapiro-Wilk.
