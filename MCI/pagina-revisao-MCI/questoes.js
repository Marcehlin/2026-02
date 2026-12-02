// Gerado por gerar_questoes.py a partir de banco_questoes.json. Não edite à mão.
window.BANCO = {
 "titulo": "Métodos Computacionalmente Intensivos em Estatística — Banco de questões",
 "fonte": "MCI_Resumo.ipynb e MCI_Listas.ipynb",
 "unidades": [
  {
   "id": "U01",
   "nome": "Unidade 01 — Introdução e revisão",
   "total": 5
  },
  {
   "id": "U02",
   "nome": "Unidade 02 — Testes de permutação",
   "total": 8
  },
  {
   "id": "U03",
   "nome": "Unidade 03 — Reamostragem (bootstrap, jackknife, VC)",
   "total": 13
  },
  {
   "id": "U04",
   "nome": "Unidade 04 — Otimização (delta, escore de Fisher, EM)",
   "total": 11
  },
  {
   "id": "U05",
   "nome": "Unidade 05 — Cadeias de Markov",
   "total": 7
  },
  {
   "id": "U06",
   "nome": "Unidade 06 — MCMC (Metropolis, MH, Gibbs)",
   "total": 12
  },
  {
   "id": "U07",
   "nome": "Unidade 07 — Diagnóstico de convergência",
   "total": 8
  },
  {
   "id": "L1",
   "nome": "Lista 1 — Permutação, bootstrap e jackknife",
   "total": 12
  },
  {
   "id": "L2",
   "nome": "Lista 2 — Delta, escore de Fisher e EM",
   "total": 9
  },
  {
   "id": "L3",
   "nome": "Lista 3 — MCMC e convergência",
   "total": 10
  },
  {
   "id": "PV",
   "nome": "Provas anteriores (P1 e P2 de 2025)",
   "total": 15
  }
 ],
 "questoes": [
  {
   "id": "U01-01",
   "unidade": "U01",
   "topico": "Motivação",
   "fonte": "Resumo §1",
   "contexto": "",
   "enunciado": "Segundo a Unidade 01, quais são os três desafios de inferência que motivam os métodos computacionalmente intensivos?",
   "alternativas": {
    "A": "Ausência de estimadores não viciados, de testes uniformemente mais poderosos e de ICs exatos",
    "B": "Distribuição amostral desconhecida, maximizações sem forma fechada e integrais intratáveis",
    "C": "Multicolinearidade, heterocedasticidade e autocorrelação dos resíduos em modelos de regressão",
    "D": "Falta de dados, ausência de software estatístico adequado e custo elevado da coleta das amostras",
    "E": "Escolha do nível $\\alpha$, do tamanho amostral e da hipótese alternativa antes da coleta"
   },
   "correta": "B",
   "explicacoes": {
    "A": "O material não lista isso. Os desafios são: distribuição amostral desconhecida, maximizações sem forma fechada (sobretudo com dados faltantes) e integrais intratáveis.",
    "C": "Esses são problemas de diagnóstico de regressão; não são os três desafios listados na Unidade 01.",
    "D": "O material não fala de problemas logísticos: os desafios citados são problemas de inferência sem solução analítica.",
    "E": "Essas são decisões de planejamento de um teste, não desafios sem solução analítica."
   },
   "comentario": "Os três desafios correspondem às partes da disciplina: distribuição amostral (permutação/bootstrap), maximização (escore de Fisher/EM) e integrais da posteriori (MCMC)."
  },
  {
   "id": "U01-02",
   "unidade": "U01",
   "topico": "Motivação",
   "fonte": "Resumo §1",
   "contexto": "",
   "enunciado": "Entre as soluções para problemas sem resposta analítica, qual é o foco da disciplina?",
   "alternativas": {
    "A": "Aproximar computacionalmente via simulação",
    "B": "Aproximar analiticamente por resultados assintóticos",
    "C": "Substituir todo teste por um teste de postos",
    "D": "Aumentar o tamanho amostral até o TCL valer",
    "E": "Usar só expansões em séries de Taylor"
   },
   "correta": "A",
   "explicacoes": {
    "B": "É uma das soluções citadas (assintótica, séries de Taylor), mas o foco declarado da disciplina é a simulação.",
    "C": "Testes de postos não aparecem como solução geral; o material até observa que a permutação com os dados originais costuma ser mais poderosa.",
    "D": "Não é uma das soluções apresentadas; o material fala em aproximar analiticamente, computacionalmente ou combinar as duas.",
    "E": "Séries de Taylor são um tipo de aproximação analítica (base do método delta), não o foco da disciplina."
   },
   "comentario": "O material lista três caminhos: aproximação analítica, aproximação computacional via simulação (o foco) ou a combinação das duas."
  },
  {
   "id": "U01-03",
   "unidade": "U01",
   "topico": "Testes de hipóteses",
   "fonte": "Resumo §1",
   "contexto": "",
   "enunciado": "No roteiro de 5 passos de um teste de hipóteses, qual passo motiva diretamente as unidades de permutação e bootstrap?",
   "alternativas": {
    "A": "Fixar $\\alpha$ e decidir pela região crítica",
    "B": "Definir as hipóteses $H_0$ e $H_1$ do problema",
    "C": "Comparar o valor-p com $\\alpha$ para concluir",
    "D": "Escolher a forma da hipótese alternativa $H_1$",
    "E": "Obter a distribuição da estatística $T$ sob $H_0$"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Fixar $\\alpha$ e decidir são passos que dependem de já conhecer a distribuição de $T$ sob $H_0$.",
    "B": "Definir as hipóteses é sempre possível; a dificuldade está em saber como $T$ se distribui sob $H_0$.",
    "C": "É o passo final; só pode ser feito depois de obter a distribuição de $T$ sob $H_0$.",
    "D": "A escolha unilateral/bilateral faz parte do passo 1 e não exige simulação."
   },
   "comentario": "O material fecha a Unidade 01 perguntando: e quando a distribuição de $T$ sob $H_0$ não for conhecida? A resposta são permutação, bootstrap ou aproximações como o método delta."
  },
  {
   "id": "U01-04",
   "unidade": "U01",
   "topico": "Testes de hipóteses",
   "fonte": "Resumo §1",
   "contexto": "**Exemplo do propelente.** A taxa de queima de um propelente segue $N(\\mu, \\sigma^2 = 9)$. Coleta-se uma amostra de $n = 9$ e testa-se $H_0: \\mu = 50$ × $H_1: \\mu \\ne 50$ com $\\alpha = 0{,}05$, usando $T = \\bar X$. Sob $H_0$, $\\bar X \\sim N(50,\\ 9/9)$.",
   "enunciado": "Qual é a região crítica do teste?",
   "alternativas": {
    "A": "$\\{\\bar X < 44{,}12\\} \\cup \\{\\bar X > 55{,}88\\}$",
    "B": "$\\{\\bar X < 49{,}35\\} \\cup \\{\\bar X > 50{,}65\\}$",
    "C": "$\\{\\bar X < 48{,}36\\} \\cup \\{\\bar X > 51{,}64\\}$",
    "D": "$\\{\\bar X < 48{,}04\\} \\cup \\{\\bar X > 51{,}96\\}$",
    "E": "$\\{\\bar X > 51{,}96\\}$"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Esses limites são $50 \\pm 1{,}96 \\times 3$: usam o desvio-padrão de uma observação em vez do de $\\bar X$, que é $3/\\sqrt 9 = 1$.",
    "B": "Esses limites usam $\\sigma/n = 3/9$ em vez de $\\sigma/\\sqrt n = 1$ como desvio-padrão de $\\bar X$.",
    "C": "Esses limites usam $z = 1{,}645$, o quantil de um teste unilateral; no bilateral cada cauda tem $\\alpha/2 = 0{,}025$ e $z = 1{,}96$.",
    "E": "A alternativa é bilateral ($\\mu \\ne 50$), então a RC tem as duas caudas, inclusive $\\bar X < 48{,}04$."
   },
   "comentario": "Sob $H_0$, $\\bar X \\sim N(50, 9/9)$, então a RC é $50 \\pm 1{,}96 \\times 1$, ou seja, $\\{\\bar X < 48{,}04\\} \\cup \\{\\bar X > 51{,}96\\}$, como no slide."
  },
  {
   "id": "U01-05",
   "unidade": "U01",
   "topico": "Testes de hipóteses",
   "fonte": "Resumo §1",
   "contexto": "**Exemplo do propelente.** Taxa de queima $\\sim N(\\mu, 9)$, $n = 9$, $H_0: \\mu = 50$ × $H_1: \\mu \\ne 50$, $\\alpha = 0{,}05$, RC $= \\{\\bar X < 48{,}04\\} \\cup \\{\\bar X > 51{,}96\\}$. Foram simuladas 20.000 amostras com $\\mu = 50$, e a proporção de médias na RC foi 0,0492. Depois, simulou-se a proporção de rejeições para $\\mu$ de 46 a 54 (função poder).",
   "enunciado": "O que o número 0,0492 estima e como se comporta a função poder simulada?",
   "alternativas": {
    "A": "Estima o erro tipo I; a função poder é máxima exatamente em $\\mu = 50$",
    "B": "É o valor-p do teste; como é menor que 0,05, rejeita-se $H_0$",
    "C": "Estima o erro tipo I ($\\approx \\alpha$); o poder cresce quando o $\\mu$ verdadeiro se afasta de 50",
    "D": "Estima o erro tipo II; o poder diminui quando o $\\mu$ verdadeiro se afasta de 50",
    "E": "Estima o poder do teste; a função poder é constante e igual a 0,05 para qualquer $\\mu$"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Em $\\mu = 50$ a probabilidade de rejeitar é a mínima ($\\approx \\alpha$); ela cresce conforme $\\mu$ se afasta de 50.",
    "B": "Não é o valor-p de nenhuma amostra observada; é a frequência de rejeições sob $H_0$ na simulação.",
    "D": "Rejeitar $H_0$ quando ela é verdadeira é erro tipo I. E o poder aumenta (não diminui) longe de 50.",
    "E": "As amostras foram geradas sob $H_0$, então a proporção estima o erro tipo I. O poder varia com $\\mu$."
   },
   "comentario": "Sob $H_0$, a RC é atingida em ~5% das amostras (erro tipo I). Quanto mais longe de 50 estiver $\\mu$, maior a chance de rejeitar (o erro tipo II diminui)."
  },
  {
   "id": "U02-01",
   "unidade": "U02",
   "topico": "Fundamentos",
   "fonte": "Resumo §2",
   "contexto": "",
   "enunciado": "Qual é a suposição-chave dos testes de permutação?",
   "alternativas": {
    "A": "As observações são intercambiáveis sob $H_0$",
    "B": "A estatística tem distribuição $t$ sob $H_0$",
    "C": "A amostra é grande o bastante para o TCL",
    "D": "As observações seguem distribuição normal",
    "E": "Os dados foram reamostrados com reposição"
   },
   "correta": "A",
   "explicacoes": {
    "B": "A distribuição de referência é obtida recalculando a estatística nos rearranjos, sem supor forma conhecida.",
    "C": "Eles são exatos e úteis justamente em amostras pequenas; não dependem de resultados assintóticos.",
    "D": "Testes de permutação são não paramétricos (livres de distribuição): não exigem normalidade.",
    "E": "Reamostrar com reposição é o bootstrap; a permutação rearranja os dados sem reposição."
   },
   "comentario": "A ideia (Fisher, 1935) é recalcular a estatística em todos (ou muitos) rearranjos; isso só é válido se, sob $H_0$, qualquer rearranjo for igualmente provável."
  },
  {
   "id": "U02-02",
   "unidade": "U02",
   "topico": "Pareadas",
   "fonte": "Resumo §2.1",
   "contexto": "**Exemplo do tranquilizante.** Nove pacientes tiveram o escore de Hamilton medido na 1ª visita ($X$) e após a 2ª visita ($Y$), já com o tranquilizante. Trabalha-se com as diferenças $Z_i = Y_i - X_i$ e a estatística $T_1 = \\bar Z$.",
   "enunciado": "Quantos rearranjos existem no teste de permutação pareado e por quê?",
   "alternativas": {
    "A": "$9^2 = 81$, pois cada par tem 9 posições possíveis",
    "B": "$\\binom{18}{9} = 48.620$, pois os 18 valores podem ser divididos em dois grupos",
    "C": "$9! = 362.880$, pois as 9 diferenças podem ser reordenadas entre si",
    "D": "$9$, pois em cada rearranjo se deixa um par de fora",
    "E": "$2^9 = 512$, pois sob $H_0$ cada diferença $Z_i$ pode trocar de sinal"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Não há essa contagem no material; cada par tem só duas configurações (sinal + ou −).",
    "B": "Essa contagem é a de duas amostras independentes; aqui os dados são pareados e só se troca dentro de cada par.",
    "C": "Reordenar as diferenças não muda $\\bar Z$. O que se rearranja é o sinal de cada $Z_i$ (trocar $X_i \\leftrightarrow Y_i$).",
    "D": "Deixar uma observação de fora é a ideia do jackknife, não da permutação."
   },
   "comentario": "Com $Z_i = Y_i - X_i$, trocar $X_i \\leftrightarrow Y_i$ equivale a trocar o sinal de $Z_i$; com 9 pares há $2^9 = 512$ vetores de sinais (gerados com `expand.grid`)."
  },
  {
   "id": "U02-03",
   "unidade": "U02",
   "topico": "Pareadas",
   "fonte": "Resumo §2.1",
   "contexto": "**Exemplo do tranquilizante.** Escore de Hamilton de 9 pacientes na 1ª visita, $x$ = (1,83; 0,5; 1,62; 2,48; 1,68; 1,88; 1,55; 3,06; 1,30), e após a 2ª, $y$ = (0,878; 0,647; 0,598; 2,05; 1,06; 1,29; 1,06; 3,14; 1,29). Com $Z_i = Y_i - X_i$, testa-se $H_0: M = 0$ × $H_1: M < 0$ (o remédio reduz o escore) com $T_1 = \\bar Z$. Nos $2^9 = 512$ rearranjos de sinais: $\\bar Z_{obs} = -0{,}432$, quantil 5% $= -0{,}334$ e $P(T_1 \\le \\bar Z_{obs}) = 0{,}0137$.",
   "enunciado": "Qual é a conclusão a 5%?",
   "alternativas": {
    "A": "Nada se conclui: com $n = 9$ a permutação deixa de ser exata",
    "B": "Não se rejeita $H_0$: $-0{,}432$ é menor que $-0{,}334$ e, portanto, fica fora da RC",
    "C": "Rejeita-se $H_0$ porque o valor-p 0,0137 é maior que o nível $\\alpha$",
    "D": "Rejeita-se $H_0$: $-0{,}432$ cai na RC $\\{\\bar Z \\le -0{,}334\\}$; o remédio reduz o escore",
    "E": "Rejeita-se $H_0$ a favor de $M > 0$: o tranquilizante aumenta o escore"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Os testes de permutação são exatos justamente em amostras pequenas; aqui todos os 512 rearranjos foram enumerados.",
    "B": "A RC é $\\{\\bar Z \\le -0{,}334\\}$; ser menor que $-0{,}334$ é justamente estar dentro dela.",
    "C": "0,0137 é menor que 0,05; rejeita-se quando o valor-p é menor que $\\alpha$.",
    "E": "A alternativa é $M < 0$ e $\\bar Z_{obs}$ é negativo: a conclusão é de redução, não de aumento."
   },
   "comentario": "São os mesmos números do slide: $\\bar Z_{obs} = -0{,}43$ na RC e valor-p ≈ 0,014."
  },
  {
   "id": "U02-04",
   "unidade": "U02",
   "topico": "Independentes",
   "fonte": "Resumo §2.2",
   "contexto": "",
   "enunciado": "No teste de permutação para duas amostras independentes, por que a estatística $T_1 = \\sum X_i$ é equivalente a $\\bar X - \\bar Y$?",
   "alternativas": {
    "A": "Porque as duas amostras têm o mesmo tamanho",
    "B": "Porque ambas são estatísticas baseadas em postos",
    "C": "Porque a soma dos $n + m$ valores é fixa em todo rearranjo",
    "D": "Porque nos dados observados $\\sum X_i$ vale zero",
    "E": "Porque, sob $H_0$, a soma $\\sum X_i$ tem distribuição aproximadamente normal"
   },
   "correta": "C",
   "explicacoes": {
    "A": "No exemplo $n = 5$ e $m = 7$; a equivalência vale com tamanhos diferentes, pois o total combinado é fixo.",
    "B": "Nenhuma das duas usa postos; elas usam os valores originais.",
    "D": "$T_{1,obs} = 0$ é coincidência dos dados; a equivalência vale para quaisquer dados.",
    "E": "A permutação não supõe normalidade; a equivalência é algébrica (o total é fixo), não distribucional."
   },
   "comentario": "Com o total fixo, $\\bar Y = (\\text{total} - \\sum X_i)/m$, então $\\bar X - \\bar Y$ é função crescente de $\\sum X_i$ e as duas ordenam os rearranjos igualmente."
  },
  {
   "id": "U02-05",
   "unidade": "U02",
   "topico": "Independentes",
   "fonte": "Resumo §2.2",
   "contexto": "**Duas amostras independentes.** $x$ = (0, 1, 1, 0, −2) e $y$ = (6, 7, 7, 4, −3, 9, 14); $H_0: E(X) = E(Y)$ × $H_1: E(X) \\ne E(Y)$, com $T_1 = \\sum X_i$. Há $\\binom{12}{5} = 792$ divisões possíveis dos 12 valores. Resultados: $T_{1,obs} = 0$; quantis 2,5% e 97,5% da distribuição de permutação de $T_1$: 2 e 35; $P(T_1 \\le 0) = 0{,}0139$.",
   "enunciado": "Qual é o valor-p bilateral e a conclusão?",
   "alternativas": {
    "A": "≈ 0,972, igual a $P(T_1 > 0)$; não se rejeita $H_0$",
    "B": "≈ 0,028, igual a $2 \\times P(T_1 \\le 0)$; rejeita-se $H_0$",
    "C": "≈ 0,014, igual a $P(T_1 \\le 0)$; rejeita-se $H_0$",
    "D": "≈ 0,056, igual a $4 \\times P(T_1 \\le 0)$; não se rejeita",
    "E": "≈ 0,028; não se rejeita $H_0$, pois 0 está entre 2 e 35"
   },
   "correta": "B",
   "explicacoes": {
    "A": "O valor-p usa a cauda do lado observado ($T_1 \\le T_{1,obs}$), não o complemento.",
    "C": "0,014 é só a cauda inferior; no bilateral ela é multiplicada por 2.",
    "D": "O valor-p bilateral é $2\\times$ (não $4\\times$) a cauda do lado observado.",
    "E": "0 é menor que 2, então está fora do intervalo entre os quantis, ou seja, na RC."
   },
   "comentario": "Valor-p bilateral $= 2 \\times \\#\\{T_1 \\le T_{1,obs}\\}/\\binom{12}{5} \\approx 0{,}028$; as médias diferem a 5%."
  },
  {
   "id": "U02-06",
   "unidade": "U02",
   "topico": "Independentes",
   "fonte": "Resumo §2.2",
   "contexto": "",
   "enunciado": "Entre as estatísticas citadas para o teste de duas amostras independentes, qual exige que as médias sejam iguais?",
   "alternativas": {
    "A": "A razão de variâncias",
    "B": "A diferença $\\bar X - \\bar Y$",
    "C": "A estatística $t$",
    "D": "A soma $T_1 = \\sum X_i$",
    "E": "A diferença de medianas"
   },
   "correta": "A",
   "explicacoes": {
    "B": "É a estatística usada justamente para testar a igualdade das médias.",
    "C": "A estatística $t$ compara médias; ela mesma serve para testar se as médias diferem.",
    "D": "É equivalente a $\\bar X - \\bar Y$ e testa médias, não variâncias.",
    "E": "A diferença de medianas compara posição e não tem essa exigência no material."
   },
   "comentario": "Para testar variâncias por permutação, os dados precisam ser intercambiáveis sob $H_0$, o que exige médias iguais (na Lista 1, as amostras são centradas antes)."
  },
  {
   "id": "U02-07",
   "unidade": "U02",
   "topico": "K populações",
   "fonte": "Resumo §2.3",
   "contexto": "**ANOVA por permutação.** Dados `PlantGrowth` do R: peso de plantas em 3 grupos com 10 plantas cada. Estatística: $F$ da ANOVA, com $F_{obs} = 4{,}846$. Foram feitas 5000 permutações aleatórias, e o valor-p de permutação é a proporção de $F^* \\ge F_{obs}$. Valor-p de permutação: 0,0162; valor-p da ANOVA clássica ($F_{2,27}$): 0,0159. O método foi apresentado para erros não normais, mas homocedásticos.",
   "enunciado": "O que é permutado e o que se conclui?",
   "alternativas": {
    "A": "Reamostram-se as observações com reposição dentro de cada grupo; o valor-p é aproximado",
    "B": "Permutam-se os rótulos e recalcula-se $F$; p = 0,0162, perto da ANOVA, sem supor normalidade",
    "C": "Permutam-se os rótulos; o teste dispensa também a homocedasticidade dos erros",
    "D": "Permutam-se os rótulos; o teste exige normalidade, por isso coincide exatamente com $F_{2,27}$",
    "E": "Permutam-se as observações dentro de cada grupo e recalcula-se $F$; o valor-p sai idêntico ao da ANOVA"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Reamostrar com reposição é bootstrap; o procedimento descrito permuta os rótulos (`sample(g)`).",
    "C": "O material apresenta a ANOVA por permutação para erros não normais, mas homocedásticos.",
    "D": "A vantagem da permutação é não precisar da normalidade; a semelhança com $F_{2,27}$ ocorre porque esses dados são razoavelmente normais.",
    "E": "Permutar dentro de cada grupo não muda as médias dos grupos nem $F$. O que se permuta são os rótulos entre os grupos."
   },
   "comentario": "Com 5000 permutações dos rótulos, o valor-p é a proporção de $F^* \\ge F_{obs} = 4{,}846$; a distribuição de permutação é muito parecida com a $F_{2,27}$."
  },
  {
   "id": "U02-08",
   "unidade": "U02",
   "topico": "Fundamentos",
   "fonte": "Resumo §2.2",
   "contexto": "",
   "enunciado": "Segundo as observações da aula, o que se faz quando as amostras são grandes demais para enumerar todas as permutações?",
   "alternativas": {
    "A": "Usa-se só a metade das permutações, pois a distribuição é simétrica",
    "B": "Reduz-se a amostra a um tamanho em que a enumeração ainda seja viável",
    "C": "Troca-se pelo teste $t$, porque a permutação deixa de ser válida",
    "D": "Sorteia-se um número grande de permutações aleatórias (Monte Carlo)",
    "E": "Usa-se o jackknife, que exige só $n$ recálculos da estatística"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Não há essa sugestão; e a distribuição de permutação nem sempre é simétrica.",
    "B": "Descartar dados não é sugerido; sortear permutações usa todos os dados.",
    "C": "O teste continua válido; a solução é sortear permutações em vez de enumerar todas.",
    "E": "O jackknife estima vício e EP; não substitui a distribuição de permutação de um teste."
   },
   "comentario": "É o que faz, por exemplo, a ANOVA por permutação (5000 permutações) e o `perm_pareado(..., exato = FALSE)` das listas."
  },
  {
   "id": "U03-01",
   "unidade": "U03",
   "topico": "Plug-in e DKW",
   "fonte": "Resumo §3",
   "contexto": "**Desigualdade DKW.** $P\\left(\\sup_x |F(x) - \\hat F(x)| > \\epsilon\\right) \\le 2e^{-2n\\epsilon^2}$. Com uma amostra de $n = 50$ valores de $N(0, 1)$, a faixa de 95% usa $\\epsilon = \\sqrt{\\log(2/0{,}05)/(2n)} \\approx 0{,}19$.",
   "enunciado": "O que essa faixa garante?",
   "alternativas": {
    "A": "A f.d.a. verdadeira fica inteira em $\\hat F \\pm 0{,}19$ com prob. ≥ 95%; a faixa encolhe como $1/n$",
    "B": "Em cada ponto $x$ isolado, $F(x)$ está em $\\hat F(x) \\pm 0{,}19$ com 95%, mas não em todos ao mesmo tempo",
    "C": "A f.d.a. verdadeira fica inteira em $\\hat F \\pm 0{,}19$ com prob. ≥ 95%; a faixa encolhe como $1/\\sqrt n$",
    "D": "0,19 é o erro padrão bootstrap da mediana para essa amostra de tamanho 50",
    "E": "Garante que, para $n = 50$, $\\hat F$ segue distribuição normal com desvio-padrão 0,19 em torno de $F$"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Como $\\epsilon \\propto 1/\\sqrt{n}$, a faixa encolhe à taxa $1/\\sqrt n$, não $1/n$.",
    "B": "A DKW é sobre $\\sup_x |F(x) - \\hat F(x)|$: a faixa vale para todos os pontos simultaneamente.",
    "D": "$\\epsilon$ é a meia-largura da faixa DKW, calculada só a partir de $n$ e do nível; não é um erro padrão.",
    "E": "A DKW é uma desigualdade de probabilidade para o desvio máximo; não afirma normalidade."
   },
   "comentario": "$P(\\sup_x |F(x) - \\hat F(x)| > \\epsilon) \\le 2e^{-2n\\epsilon^2}$: isso justifica usar $\\hat F$ no lugar de $F$ (princípio plug-in)."
  },
  {
   "id": "U03-02",
   "unidade": "U03",
   "topico": "Bootstrap",
   "fonte": "Resumo §3.1",
   "contexto": "",
   "enunciado": "No bootstrap não paramétrico, como cada amostra $y^*$ é obtida?",
   "alternativas": {
    "A": "Simulando $n$ valores do modelo ajustado $F(\\hat\\theta)$",
    "B": "Sorteando $n/2$ valores para treino e o resto para teste",
    "C": "Sorteando $n$ valores sem reposição da amostra original",
    "D": "Retirando uma observação de cada vez da amostra",
    "E": "Sorteando $n$ valores com reposição da amostra original"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Simular de $F(\\hat\\theta)$ é o bootstrap paramétrico.",
    "B": "Dividir em treino e teste é validação cruzada (holdout), com objetivo preditivo.",
    "C": "Sem reposição, a amostra de tamanho $n$ seria só um rearranjo da original e a estatística não mudaria.",
    "D": "Retirar uma observação por vez é o jackknife."
   },
   "comentario": "Cada $y^*$ é um sorteio de $\\hat F$, que dá massa $1/n$ a cada observação; repete-se $B$ vezes e calcula-se $\\hat\\theta^*_b$."
  },
  {
   "id": "U03-03",
   "unidade": "U03",
   "topico": "Bootstrap",
   "fonte": "Resumo §3.1",
   "contexto": "**Escolas de direito.** Correlação entre LSAT e GPA em uma amostra de $n = 15$ escolas, tiradas de uma população de $N = 82$ (dados `law` e `law82`). $\\hat\\rho = 0{,}776$. Com $B = 3200$ réplicas bootstrap, EPB $= 0{,}136$. Para comparar, sortearam-se 3200 amostras iid de tamanho 15 da população (cuja correlação é 0,76), e o desvio-padrão das correlações foi 0,132.",
   "enunciado": "O que essa comparação mostra?",
   "alternativas": {
    "A": "O EPB subestima muito o erro padrão verdadeiro: 0,136 contra a correlação populacional de 0,76",
    "B": "O bootstrap reproduz bem a dispersão; a distribuição é simétrica, por isso a aproximação normal é perfeita",
    "C": "A distribuição tem cauda à direita, pois a correlação é limitada inferiormente por $-1$",
    "D": "Bootstrap e população só coincidem porque o bootstrap reamostra da população `law82`",
    "E": "O bootstrap reproduz bem a dispersão real; a distribuição é assimétrica, com cauda à esquerda"
   },
   "correta": "E",
   "explicacoes": {
    "A": "0,76 é a correlação populacional, não um erro padrão; o DP verdadeiro (0,132) está muito perto do EPB.",
    "B": "A distribuição bootstrap da correlação é assimétrica (cauda à esquerda, limitada em 1), algo que a normal não captaria.",
    "C": "Com $\\hat\\rho = 0{,}776$, o limite que pesa é o superior (1): a cauda longa fica à esquerda.",
    "D": "O bootstrap reamostra só as 15 escolas; a `law82` foi usada apenas para comparar."
   },
   "comentario": "É o exemplo clássico de Efron & Tibshirani: com apenas a amostra, o bootstrap capta forma e dispersão da distribuição de $\\hat\\rho$."
  },
  {
   "id": "U03-04",
   "unidade": "U03",
   "topico": "Vício",
   "fonte": "Resumo §3.2",
   "contexto": "**Correção de vício.** $X \\sim U(0, \\theta)$ com $\\theta = 100$ e $n = 15$. O EMV $\\hat\\theta = \\max X_i$ é viciado para baixo. Na amostra, $\\hat\\theta = 69{,}31$; com $B = 5000$ réplicas, a média de $\\max X^*_i$ foi $\\hat\\theta^*_{(\\cdot)} = 67{,}30$. Fórmulas: $\\widehat{\\text{vício}} = \\hat\\theta^*_{(\\cdot)} - \\hat\\theta$ e $\\tilde\\theta = \\hat\\theta - \\widehat{\\text{vício}}$.",
   "enunciado": "Qual é a estimativa corrigida pelo bootstrap?",
   "alternativas": {
    "A": "69,31",
    "B": "71,32",
    "C": "67,30",
    "D": "136,61",
    "E": "73,93"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Esse é o EMV sem correção; o vício estimado é $67{,}30 - 69{,}31 = -2{,}01$.",
    "C": "Essa é a média bootstrap $\\hat\\theta^*_{(\\cdot)}$; a corrigida é $2\\hat\\theta - \\hat\\theta^*_{(\\cdot)}$.",
    "D": "É $\\hat\\theta + \\hat\\theta^*_{(\\cdot)}$; a fórmula é $\\tilde\\theta = \\hat\\theta - \\widehat{\\text{vício}} = 2\\hat\\theta - \\hat\\theta^*_{(\\cdot)}$.",
    "E": "Esse é o valor da correção analítica $\\frac{n+1}{n}\\max X_i$, mostrado só para comparação."
   },
   "comentario": "$\\widehat{\\text{vício}} = -2{,}006$ e $\\tilde\\theta = 2(69{,}31) - 67{,}30 = 71{,}32$, mais perto de 100. O máximo é um caso difícil: $\\hat\\theta^*$ nunca passa de $\\hat\\theta$."
  },
  {
   "id": "U03-05",
   "unidade": "U03",
   "topico": "Número de réplicas",
   "fonte": "Resumo §3.3",
   "contexto": "**Quantas réplicas?** Para a correlação das escolas de direito ($n = 15$), o bootstrap foi rodado com $B$ = 25, 50, 100, 200, 500, 1000, 2000 e 5000. De $B = 50$ em diante, o EPB ficou entre 0,126 e 0,147; o quantil 2,5% variou entre 0,41 e 0,54, e o 97,5% entre 0,95 e 0,97.",
   "enunciado": "O que o material conclui sobre o número de réplicas $B$?",
   "alternativas": {
    "A": "Algumas centenas bastam para o EP; ICs exigem milhares, pois os quantis extremos oscilam mais",
    "B": "Deve-se usar $B = 2^n$, como no teste de permutação pareado com troca de sinais",
    "C": "Deve-se usar $B = n$, pois cada réplica corresponde a uma observação da amostra original",
    "D": "Algumas centenas bastam para o IC; o erro padrão exige milhares, pois depende de todas as réplicas",
    "E": "$B$ não importa, pois o bootstrap fornece resultados exatos qualquer que seja o número de réplicas"
   },
   "correta": "A",
   "explicacoes": {
    "B": "$2^n$ é o número de rearranjos do teste pareado; não é regra para o bootstrap.",
    "C": "$n$ recálculos é o jackknife; no bootstrap B é escolhido até a estimativa estabilizar.",
    "D": "É o contrário: o EPB estabiliza com B ≈ 50–200, e os quantis de 2,5% e 97,5% precisam de B grande.",
    "E": "O bootstrap é aproximado; a tabela mostra os quantis variando bastante com B pequeno."
   },
   "comentario": "Na tabela das escolas de direito, o EPB fica ≈ 0,13 desde poucas centenas de réplicas, enquanto os quantis 2,5% e 97,5% só se firmam com B na casa dos milhares."
  },
  {
   "id": "U03-06",
   "unidade": "U03",
   "topico": "Paramétrico × não paramétrico",
   "fonte": "Resumo §3.4",
   "contexto": "**Paramétrico × não paramétrico.** Amostra de 25 valores de uma exponencial com média 10; interesse na mediana (mediana amostral 7,52; verdadeira $10\\log 2 = 6{,}93$). Com $B = 4000$: o não paramétrico reamostra os 25 dados, e o paramétrico simula de uma exponencial com média $\\bar x$. EP não paramétrico: 1,574; EP paramétrico: 2,156; EP verdadeiro (simulando da população): 2,041.",
   "enunciado": "Qual interpretação é correta?",
   "alternativas": {
    "A": "Os dois deveriam dar o mesmo EP; a diferença mostra erro no código",
    "B": "O paramétrico ficou mais perto, o que mostra que ele é preferível mesmo quando o modelo está errado",
    "C": "O não paramétrico é sempre mais eficiente, pois usa os dados diretamente, sem supor modelo",
    "D": "O paramétrico acertou mais porque o modelo é verdadeiro; o não paramétrico é mais robusto",
    "E": "O paramétrico reamostra os dados com reposição, e o não paramétrico simula da exponencial ajustada"
   },
   "correta": "D",
   "explicacoes": {
    "A": "São procedimentos diferentes (reamostrar de $\\hat F$ ou simular do modelo) e dão resultados diferentes.",
    "B": "Com o modelo errado, o paramétrico pode errar bastante; aqui ele acertou porque a exponencial é verdadeira.",
    "C": "O material diz o contrário: o paramétrico é mais eficiente se o modelo estiver correto; o não paramétrico é mais robusto.",
    "E": "As definições estão trocadas: o não paramétrico reamostra os dados; o paramétrico simula de $F(\\hat\\theta)$."
   },
   "comentario": "Não paramétrico: reamostra de $\\hat F$ (robusto). Paramétrico: simula de $F(\\hat\\theta)$ (eficiente se o modelo for certo). Há ainda o suavizado (densidade kernel)."
  },
  {
   "id": "U03-07",
   "unidade": "U03",
   "topico": "Intervalos bootstrap",
   "fonte": "Resumo §3.5",
   "contexto": "**ICs bootstrap para a correlação.** Escolas de direito: $\\hat\\rho = 0{,}776$, EPB $= 0{,}136$ ($B = 3200$), correlação populacional 0,76. IC normal: $\\hat\\rho \\pm 1{,}96\\,\\text{EPB} = [0{,}509;\\ 1{,}043]$. IC percentil (quantis 2,5% e 97,5% das réplicas): $[0{,}463;\\ 0{,}966]$.",
   "enunciado": "Qual comparação entre os dois ICs é correta?",
   "alternativas": {
    "A": "Os dois ICs excluem o valor populacional 0,76",
    "B": "O percentil é inválido por não ser simétrico em torno de $\\hat\\rho$",
    "C": "O normal passa de 1, impossível para uma correlação",
    "D": "O normal é preferível, pois usa o erro padrão bootstrap",
    "E": "O percentil é calculado como $\\hat\\rho \\pm 1{,}96\\,\\text{EPB}$"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Os dois contêm 0,76: $0{,}509 < 0{,}76 < 1{,}043$ e $0{,}463 < 0{,}76 < 0{,}966$.",
    "B": "A assimetria é uma vantagem: reflete a distribuição bootstrap. O normal é que impõe uma simetria inadequada.",
    "D": "O material diz que o percentil é geralmente preferido; o normal supõe normalidade de $\\hat\\theta$.",
    "E": "Essa é a fórmula do IC normal; o percentil usa os quantis 2,5% e 97,5% das réplicas."
   },
   "comentario": "IC percentil: $(\\hat F^{*-1}(\\alpha/2),\\ \\hat F^{*-1}(1-\\alpha/2))$. Existem ainda o BCa e o percentil-t."
  },
  {
   "id": "U03-08",
   "unidade": "U03",
   "topico": "Intervalos bootstrap",
   "fonte": "Resumo §3.5",
   "contexto": "**IC para diferença de médias.** Duas amostras independentes de tamanho 20: $x \\sim$ Gama(1, 1) (média 1) e $y \\sim$ Gama(1, 2) (média 0,5); diferença verdadeira 0,5. Diferença observada: $\\bar x - \\bar y = 0{,}137$. Com $B = 5000$ réplicas, o IC percentil de 95% para $\\mu_X - \\mu_Y$ foi $[-0{,}19;\\ 0{,}44]$.",
   "enunciado": "O que é correto sobre esse procedimento e o resultado?",
   "alternativas": {
    "A": "Como o IC não contém 0,5, o bootstrap é inválido para dados gama",
    "B": "Os pares $(x_i, y_i)$ são reamostrados juntos; o IC contém 0, então não há diferença",
    "C": "O IC só é válido se os dados forem normais, o que não ocorre com a gama",
    "D": "Cada amostra é reamostrada à parte; o IC contém 0 e não se detecta diferença",
    "E": "As duas amostras são juntadas e reamostradas; o IC contém 0, então as médias são iguais"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Um IC de 95% pode não conter o valor verdadeiro por acaso; nesta amostra a diferença observada foi só 0,14.",
    "B": "As amostras são independentes, não pareadas; cada uma é reamostrada separadamente.",
    "C": "O IC percentil não precisa de normalidade; é justamente o motivo de usá-lo aqui.",
    "E": "Juntar as amostras gera dados sob $H_0$ (ideia de teste), não um IC; e não rejeitar não prova igualdade."
   },
   "comentario": "Com $n = 20$ não se detecta a diferença; o código da aula sugere repetir com $n = 100$, quando o IC fica bem mais estreito."
  },
  {
   "id": "U03-09",
   "unidade": "U03",
   "topico": "Testes bootstrap",
   "fonte": "Resumo §3.6",
   "contexto": "**Teste bootstrap — ratos.** Tempos de vida de 7 ratos: $y$ = (94, 197, 16, 38, 99, 141, 23). Testa-se $H_0: \\mu = 129$ × $H_1: \\mu < 129$ com a estatística $t$, $T = (\\bar y - 129)/(s/\\sqrt n)$; $T_{obs} = -1{,}67$. Com $B = 5000$ reamostras, o valor-p bootstrap foi ≈ 0,098 (o teste $t$ deu 0,073).",
   "enunciado": "Como o teste bootstrap gera as amostras e qual é a conclusão a 5%?",
   "alternativas": {
    "A": "Translada-se $\\tilde y_i = y_i - \\bar y$ para média 0; não se rejeita $H_0$ a 5%",
    "B": "Permutam-se os sinais de $y_i - 129$; rejeita-se $H_0$, pois $T_{obs} < 0$",
    "C": "Reamostram-se os $y_i$ originais, sem translação; não se rejeita $H_0$ a 5%",
    "D": "Translada-se $\\tilde y_i = y_i - \\bar y + 129$ para valer $H_0$; rejeita-se $H_0$ a 5%",
    "E": "Translada-se $\\tilde y_i = y_i - \\bar y + 129$ para valer $H_0$; não se rejeita $H_0$ a 5%"
   },
   "correta": "E",
   "explicacoes": {
    "A": "A hipótese é $\\mu = 129$, não $\\mu = 0$; os dados são levados para média 129.",
    "B": "Isso seria um teste de permutação; e $T_{obs} < 0$ sozinho não basta, é preciso olhar o valor-p.",
    "C": "Sem translação, as reamostras não satisfazem $H_0$; o valor-p precisa ser calculado sob $H_0$.",
    "D": "Com valor-p ≈ 0,098 > 0,05, não se rejeita $H_0$."
   },
   "comentario": "O valor-p bootstrap (≈ 0,10) é próximo ao do teste $t$ (0,073); nenhum indica que a vida média seja menor que 129 a 5%."
  },
  {
   "id": "U03-10",
   "unidade": "U03",
   "topico": "Testes bootstrap",
   "fonte": "Resumo §3.6",
   "contexto": "",
   "enunciado": "Segundo a tabela comparativa do material, qual afirmação sobre permutação × bootstrap é correta?",
   "alternativas": {
    "A": "Só o bootstrap pode testar duas médias, pois a permutação exige variâncias diferentes",
    "B": "A permutação é aproximada e o bootstrap é exato, mas ambos têm o mesmo poder",
    "C": "Permutação: valor-p exato e mais poder; bootstrap: só exige amostra aleatória",
    "D": "Os dois dão valores-p exatos e exigem intercambiabilidade sob $H_0$",
    "E": "O bootstrap dá valor-p exato e mais poder; a permutação exige só amostra aleatória"
   },
   "correta": "C",
   "explicacoes": {
    "A": "A permutação testa médias (Unidade 02); sob $H_0$ ela exige distribuições iguais, inclusive na variância.",
    "B": "É o contrário, e o material indica que a permutação geralmente tem mais poder.",
    "D": "O bootstrap é aproximado e não exige intercambiabilidade; ele translada os dados para $H_0$.",
    "E": "Os papéis estão trocados: exato e mais poderoso é a permutação; o bootstrap é aproximado."
   },
   "comentario": "Permutação: exata, mais poderosa, exige distribuições iguais exceto pelo parâmetro testado. Bootstrap: aproximado, só amostra aleatória, dados transladados para $H_0$."
  },
  {
   "id": "U03-11",
   "unidade": "U03",
   "topico": "Regressão",
   "fonte": "Resumo §3.7",
   "contexto": "**Bootstrap em regressão — octanagem.** Concentração de aditivo $x$ = (1, 2, 3, 4, 5, 6)% e octanagem $y$ = (80,5; 81,6; 82,1; 83,7; 83,9; 85,0). Reta de MQ: $\\hat y = 79{,}7 + 0{,}886x$. Com $B = 3000$: reamostrando resíduos, IC 95% para $\\beta$ $= [0{,}764;\\ 0{,}997]$ e EP 0,058; reamostrando pares, $[0{,}767;\\ 1{,}062]$ e EP 0,073.",
   "enunciado": "Qual explicação para a diferença entre os dois métodos é correta?",
   "alternativas": {
    "A": "Resíduos supõem modelo correto e homocedasticidade (mais concentrado); pares, menos suposições",
    "B": "No bootstrap de pares, $X$ fica fixo e somam-se resíduos sorteados aos valores ajustados",
    "C": "Os dois ICs contêm 0, então não há evidência de que o aditivo aumente a octanagem",
    "D": "Reamostras de resíduos tiveram de ser descartadas porque todos os $x$ ficaram iguais ($X^\\top X$ singular)",
    "E": "Reamostrar pares supõe homocedasticidade; resíduos funciona mesmo com heterocedasticidade"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Essa é a descrição do bootstrap de resíduos; no de pares, sorteiam-se as linhas $(x_i, y_i)$.",
    "C": "Os ICs são $[0{,}764;\\ 0{,}997]$ e $[0{,}767;\\ 1{,}062]$: nenhum contém 0.",
    "D": "Isso ocorreu no bootstrap de pares; nos resíduos, $X$ é fixo e nunca fica singular.",
    "E": "É o contrário: os resíduos exigem modelo correto e erros homocedásticos; os pares funcionam com heterocedasticidade."
   },
   "comentario": "Com só 6 pontos, o bootstrap de pares é mais disperso e irregular: é o preço de fazer menos suposições."
  },
  {
   "id": "U03-12",
   "unidade": "U03",
   "topico": "Jackknife",
   "fonte": "Resumo §3.8",
   "contexto": "",
   "enunciado": "Sobre o jackknife, qual afirmação é correta segundo o material?",
   "alternativas": {
    "A": "Ele gera $B$ amostras de tamanho $n - 1$ sorteadas com reposição da amostra original",
    "B": "O EP jackknife da média é exatamente $S/\\sqrt n$; o método falha em estatísticas não suaves",
    "C": "Foi proposto por Efron em 1979 como sucessor do bootstrap",
    "D": "O EP jackknife da correlação (0,1425) contradiz o bootstrap (0,1362)",
    "E": "O vício jackknife é $\\hat\\theta_{(\\cdot)} - \\hat\\theta$, sem fator multiplicativo"
   },
   "correta": "B",
   "explicacoes": {
    "A": "O jackknife gera só $n$ amostras, cada uma sem uma observação, sem sorteio.",
    "C": "Foi proposto por Quenouille (1947), batizado por Tukey (1958) e precede o bootstrap.",
    "D": "Os valores são próximos; o material os apresenta como concordantes.",
    "E": "A fórmula é $(n-1)(\\hat\\theta_{(\\cdot)} - \\hat\\theta)$."
   },
   "comentario": "$\\widehat{EP}_{jack} = \\sqrt{\\frac{n-1}{n}\\sum_i(\\hat\\theta_{(i)} - \\hat\\theta_{(\\cdot)})^2}$; o fator compensa a semelhança entre as amostras jackknife. Falha, por exemplo, para a mediana."
  },
  {
   "id": "U03-13",
   "unidade": "U03",
   "topico": "Validação cruzada",
   "fonte": "Resumo §3.9",
   "contexto": "**Validação cruzada.** 60 pontos com $x \\sim U(0, 3)$ e $y = \\sin(2x) + $ ruído $N(0;\\ 0{,}3^2)$. Ajustaram-se polinômios de grau 1 a 8, e comparou-se o erro quadrático médio de treino com o de validação cruzada 10-fold. Os dois erros caem muito até o grau 3. A CV escolheu o grau 5, mas as diferenças entre os graus 3 e 8 são pequenas.",
   "enunciado": "Qual leitura do resultado é correta?",
   "alternativas": {
    "A": "O leave-one-out equivale a aplicar o bootstrap à predição",
    "B": "O erro de validação cai sempre com o grau, por isso a escolha natural é o polinômio de grau 8",
    "C": "A validação cruzada estima o erro padrão de $\\hat\\beta$, assim como o bootstrap",
    "D": "O erro de treino segue caindo, mas o de validação estabiliza após o grau 3 (overfitting)",
    "E": "O erro de treino é o melhor critério, pois usa todos os dados no ajuste"
   },
   "correta": "D",
   "explicacoes": {
    "A": "O material diz que o leave-one-out é o jackknife aplicado à predição.",
    "B": "O erro de validação para de melhorar depois do grau 3 e oscila; só o erro de treino cai sempre.",
    "C": "O objetivo da validação cruzada é preditivo: avaliar o desempenho em dados não usados no ajuste.",
    "E": "O erro de treino sempre diminui com mais termos e não detecta o overfitting."
   },
   "comentario": "A CV escolheu o grau 5, mas as diferenças entre os graus 3 e 8 são pequenas; na prática prefere-se o modelo mais simples com erro de validação quase igual."
  },
  {
   "id": "U04-01",
   "unidade": "U04",
   "topico": "Método delta",
   "fonte": "Resumo §4.1",
   "contexto": "",
   "enunciado": "Se $\\sqrt n(Y_n - \\theta) \\to N(0, \\sigma^2)$, qual condição sobre $g$ permite concluir que $\\sqrt n(g(Y_n) - g(\\theta)) \\to N(0, \\sigma^2[g'(\\theta)]^2)$?",
   "alternativas": {
    "A": "$g'(\\theta) = 0$, o que garante variância assintótica mínima",
    "B": "$g$ linear, pois só assim a expansão de Taylor é válida",
    "C": "$g$ derivável com $g'(\\theta) \\ne 0$ (se $g'(\\theta) = 0$, usa-se o delta de 2ª ordem)",
    "D": "$Y_n$ com distribuição normal exata para todo $n$",
    "E": "$g$ crescente e limitada no espaço paramétrico"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Com $g'(\\theta) = 0$ a variância de 1ª ordem se anula e é preciso o delta de 2ª ordem.",
    "B": "A expansão de 1ª ordem serve justamente para aproximar uma $g$ não linear; basta $g$ derivável.",
    "D": "O resultado é assintótico; exige só a convergência de $\\sqrt n(Y_n - \\theta)$ para a normal.",
    "E": "O material não exige monotonia nem limitação; exige $g$ derivável com $g'(\\theta) \\ne 0$."
   },
   "comentario": "Ideia da prova: Taylor de 1ª ordem, $g(Y_n) \\approx g(\\theta) + g'(\\theta)(Y_n - \\theta)$."
  },
  {
   "id": "U04-02",
   "unidade": "U04",
   "topico": "Método delta",
   "fonte": "Resumo §4.1",
   "contexto": "**Método delta, Exemplo 1.** $X \\sim N(\\mu = 1,\\ \\sigma^2 = 4)$, $n = 50$, $W = e^{\\bar X}$. Pelo delta, $W \\approx N\\!\\left(e^\\mu,\\ \\frac{\\sigma^2}{n}e^{2\\mu}\\right)$, o que dá variância 0,591. Em 20.000 réplicas, a variância simulada foi 0,668. Nos Exemplos 2 e 3, com as mesmas 20.000 réplicas, delta e simulação praticamente coincidiram.",
   "enunciado": "Por que, no Exemplo 1, a variância do delta difere da simulada?",
   "alternativas": {
    "A": "Porque a função exponencial não é derivável em $\\mu = 1$",
    "B": "$\\bar X$ ainda varia muito e a exponencial é muito curva: Taylor de 1ª ordem perde precisão",
    "C": "A fórmula do delta está errada: deveria ser $\\frac{\\sigma^2}{n}e^{\\mu}$ em vez de $\\frac{\\sigma^2}{n}e^{2\\mu}$ neste exemplo",
    "D": "Porque $g'(\\mu) = 0$ nesse ponto, e seria preciso o delta de 2ª ordem",
    "E": "20.000 réplicas são poucas, e a variância simulada tem erro Monte Carlo de ordem 0,08"
   },
   "correta": "B",
   "explicacoes": {
    "A": "A exponencial é derivável em todo ponto.",
    "C": "Com $g'(\\mu) = e^\\mu$, $[g'(\\mu)]^2 = e^{2\\mu}$; a fórmula está correta.",
    "D": "$g'(1) = e \\ne 0$; o problema é a curvatura de $g$ na faixa em que $\\bar X$ varia.",
    "E": "Nos Exemplos 2 e 3, as mesmas 20.000 réplicas batem com o delta; a diferença é da aproximação."
   },
   "comentario": "O método delta é assintótico: aumentando $n$, $\\bar X$ varia menos e a aproximação linear melhora."
  },
  {
   "id": "U04-03",
   "unidade": "U04",
   "topico": "Método delta",
   "fonte": "Resumo §4.1",
   "contexto": "",
   "enunciado": "Para Bernoulli($p$), qual é a variância aproximada de $g(\\hat p) = \\hat p/(1 - \\hat p)$ pelo método delta?",
   "alternativas": {
    "A": "$\\dfrac{p}{n(1-p)^3}$",
    "B": "$\\dfrac{p(1-p)}{n}$",
    "C": "$\\dfrac{1}{n(1-p)^4}$",
    "D": "$\\dfrac{p}{n(1-p)}$",
    "E": "$\\dfrac{p}{n(1-p)^2}$"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Essa é a variância de $\\hat p$; falta multiplicar por $[g'(p)]^2 = 1/(1-p)^4$.",
    "C": "Usou $[g'(p)]^2/n$, mas esqueceu de multiplicar por $p(1-p)$.",
    "D": "Usou $g'(p)$ sem elevar ao quadrado: $\\frac{p(1-p)}{n} \\cdot \\frac{1}{(1-p)^2}$.",
    "E": "O expoente está errado: $\\frac{p(1-p)}{n} \\cdot \\frac{1}{(1-p)^4} = \\frac{p}{n(1-p)^3}$."
   },
   "comentario": "$g'(p) = 1/(1-p)^2$. Na simulação ($p = 0{,}3$, $n = 200$): 0,00450 simulada × 0,00437 pelo delta."
  },
  {
   "id": "U04-04",
   "unidade": "U04",
   "topico": "Escore de Fisher",
   "fonte": "Resumo §4.2",
   "contexto": "",
   "enunciado": "Qual é a diferença entre Newton-Raphson e o escore de Fisher?",
   "alternativas": {
    "A": "O escore de Fisher dispensa derivadas e usa só valores da log-verossimilhança",
    "B": "Newton-Raphson usa a informação de Fisher $I(\\theta)$; o escore de Fisher usa a informação observada $J$",
    "C": "Os dois só se aplicam quando o EMV tem forma fechada, para conferir o resultado",
    "D": "O escore de Fisher converge para o EMV a partir de qualquer valor inicial",
    "E": "NR usa a informação observada $J$; Fisher usa $I(\\theta) = E[J(\\theta)]$, em geral mais estável"
   },
   "correta": "E",
   "explicacoes": {
    "A": "O escore de Fisher usa o escore $V(\\theta)$ (1ª derivada) e a informação $I(\\theta)$.",
    "B": "Os papéis estão trocados: Newton-Raphson usa $J = -\\partial^2 l/\\partial\\theta^2$ e o escore de Fisher usa $E[J]$.",
    "C": "Eles são usados justamente quando $V(\\theta) = 0$ não tem solução analítica.",
    "D": "O material mostra que um valor inicial ruim pode levar o algoritmo para fora do espaço paramétrico."
   },
   "comentario": "Iteração: $\\theta_{m+1} = \\theta_m + I^{-1}(\\theta_m)V(\\theta_m)$, parando quando $\\|\\theta_{m+1} - \\theta_m\\| < \\epsilon$. O resultado é o EMV."
  },
  {
   "id": "U04-05",
   "unidade": "U04",
   "topico": "Escore de Fisher",
   "fonte": "Resumo §4.2",
   "contexto": "**Escore de Fisher — Gama com $\\beta$ conhecido.** 100 valores simulados de Gama($\\alpha = 1$, $\\beta = 2$); $\\beta = 2$ é tratado como conhecido. Escore: $V(\\alpha) = n\\log\\beta - n\\psi(\\alpha) + \\sum\\log y_i$; informação: $I(\\alpha) = n\\psi'(\\alpha)$ ($\\psi$ = digama, $\\psi'$ = trigama). Iteração: $\\alpha_{m+1} = \\alpha_m + V/I$. O `optimize()` dá $\\hat\\alpha = 0{,}961$. O algoritmo foi rodado a partir de $\\alpha_0 = 0{,}1$ e de $\\alpha_0 = 10$.",
   "enunciado": "O que aconteceu em cada caso?",
   "alternativas": {
    "A": "De 10 parou com erro, pois a digama não é definida para valores negativos",
    "B": "De 0,1 o algoritmo divergiu; de 10 convergiu rapidamente para o valor verdadeiro 1",
    "C": "De 10 o algoritmo divergiu para $+\\infty$ e parou pelo número máximo de iterações",
    "D": "De 0,1 chegou a 0,961; de 10 saltou para $-17{,}5$ e parou num valor sem sentido",
    "E": "Dos dois valores iniciais convergiu para 0,961, mudando só o número de iterações"
   },
   "correta": "D",
   "explicacoes": {
    "A": "A digama e a trigama existem para negativos não inteiros; por isso o algoritmo 'converge' sem acusar erro.",
    "B": "É o contrário: de 0,1 converge em 8 iterações; de 10 sai do espaço paramétrico.",
    "C": "Ele foi para valores negativos ($-17{,}5$) e parou em 7 iterações em $-17{,}77$.",
    "E": "Partindo de 10, o primeiro passo leva $\\alpha$ a $-17{,}5$ e o algoritmo termina em $-17{,}77$."
   },
   "comentario": "É o risco do valor inicial ruim (caiu na P1). Proteções: passos reduzidos ou restrição ao espaço paramétrico (por exemplo, otimizar em $\\log\\alpha$)."
  },
  {
   "id": "U04-06",
   "unidade": "U04",
   "topico": "Escore de Fisher",
   "fonte": "Resumo §4.2",
   "contexto": "",
   "enunciado": "Na Gama com $\\beta$ conhecido, $I(\\alpha) = n\\,\\psi'(\\alpha)$. Por que, nesse caso, Newton-Raphson e escore de Fisher coincidem?",
   "alternativas": {
    "A": "Porque $\\hat\\alpha$ tem forma fechada quando $\\beta$ é conhecido",
    "B": "Porque $n = 100$ é grande o bastante para $J$ e $I$ se aproximarem",
    "C": "Porque $J(\\alpha) = n\\psi'(\\alpha)$ não depende dos dados, então $J = E[J] = I$",
    "D": "Na verdade não coincidem; o material usa Newton-Raphson nesse exemplo",
    "E": "Porque, com $\\beta$ conhecido, a log-verossimilhança é quadrática em $\\alpha$"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Não tem: $V(\\alpha) = 0$ envolve a digama, por isso se usa o método iterativo.",
    "B": "A igualdade é exata para qualquer $n$, pois $J$ não depende dos dados.",
    "D": "O material afirma explicitamente que, nesse caso, os dois coincidem.",
    "E": "Ela envolve $\\log\\Gamma(\\alpha)$ e não é quadrática; a coincidência vem de $J$ não depender dos dados."
   },
   "comentario": "$V(\\alpha) = n\\log\\beta - n\\psi(\\alpha) + \\sum\\log y_i$; derivando de novo, os dados somem e $J(\\alpha) = n\\psi'(\\alpha)$."
  },
  {
   "id": "U04-07",
   "unidade": "U04",
   "topico": "Escore de Fisher",
   "fonte": "Resumo §4.2",
   "contexto": "**Escore de Fisher — Gama com $\\alpha$ e $\\beta$ desconhecidos.** 100 valores de Gama($\\alpha = 1$, $\\beta = 2$); valor inicial $(1, 1)$. $V = \\begin{pmatrix} n\\log\\beta - n\\psi(\\alpha) + \\sum\\log y_i \\\\ n\\alpha/\\beta - \\sum y_i\\end{pmatrix}$, $I = \\begin{pmatrix} n\\psi'(\\alpha) & -n/\\beta \\\\ -n/\\beta & n\\alpha/\\beta^2\\end{pmatrix}$. O algoritmo convergiu em 6 iterações para $\\hat\\alpha = 0{,}9994$ e $\\hat\\beta = 2{,}1361$, iguais ao `optim()`.",
   "enunciado": "Que subproduto útil o algoritmo fornece ao convergir?",
   "alternativas": {
    "A": "Os EPs assintóticos, pela inversa de $I$ no EMV (≈ 0,124 e 0,341)",
    "B": "A log-verossimilhança máxima, dada pelo determinante de $I$",
    "C": "A correlação amostral entre os dados, dada pelos elementos de $I$",
    "D": "O vício dos estimadores, dado pelo vetor escore $V$ no EMV",
    "E": "Os intervalos bootstrap percentil para $\\alpha$ e $\\beta$"
   },
   "correta": "A",
   "explicacoes": {
    "B": "O determinante de $I$ não é a log-verossimilhança.",
    "C": "$I$ diz respeito aos estimadores dos parâmetros, não à correlação entre observações.",
    "D": "No EMV o escore é $V \\approx 0$; ele não estima o vício.",
    "E": "O algoritmo não faz reamostragem; os EPs vêm da inversa de $I$."
   },
   "comentario": "Com $\\hat\\alpha = 0{,}9994$ e $\\hat\\beta = 2{,}1361$ (iguais ao `optim`), $\\sqrt{\\text{diag}(I^{-1})}$ dá os EPs 0,1244 e 0,3412."
  },
  {
   "id": "U04-08",
   "unidade": "U04",
   "topico": "Algoritmo EM",
   "fonte": "Resumo §4.3",
   "contexto": "",
   "enunciado": "Sobre o algoritmo EM (Dempster, Laird & Rubin, 1977), qual afirmação é correta?",
   "alternativas": {
    "A": "O passo E maximiza $Q$, e o passo M calcula a esperança da log-verossimilhança completa",
    "B": "O EM garante o máximo global, qualquer que seja o valor inicial",
    "C": "A verossimilhança pode diminuir em algumas iterações, mas o algoritmo converge no fim",
    "D": "O EM serve para amostrar da posteriori quando as condicionais completas são conhecidas",
    "E": "A verossimilhança nunca diminui, mas o EM pode parar num máximo local"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Os passos estão trocados: E calcula a esperança $Q(\\theta \\mid \\theta^{(t)})$ e M a maximiza.",
    "B": "O material diz que o EM acha um máximo local e é sensível ao valor inicial.",
    "C": "A verossimilhança nunca diminui; a simulação confirma a sequência monótona.",
    "D": "Isso descreve o Gibbs. O EM obtém EMV com dados faltantes ou variáveis latentes."
   },
   "comentario": "E: $Q(\\theta\\mid\\theta^{(t)}) = E_{S|y,\\theta^{(t)}}[l(\\theta\\mid y, S)]$; M: $\\theta^{(t+1)} = \\arg\\max_\\theta Q$. Repete-se até convergir."
  },
  {
   "id": "U04-09",
   "unidade": "U04",
   "topico": "Algoritmo EM",
   "fonte": "Resumo §4.3",
   "contexto": "**EM para mistura de $K$ normais.** $f(y_i) = \\sum_k w_k\\,N(y_i;\\ \\mu_k, \\sigma^2_k)$, com $S_i$ latente indicando a componente. Passo E: $p_{ik} = \\dfrac{w_k f(y_i;\\theta_k)}{\\sum_j w_j f(y_i;\\theta_j)}$. O passo M atualiza $\\mu_k$, $\\sigma^2_k$ e $w_k$.",
   "enunciado": "Como o peso $w_k$ é atualizado no passo M?",
   "alternativas": {
    "A": "$w_k = \\dfrac{\\sum_i p_{ik}(y_i - \\mu_k)^2}{\\sum_i p_{ik}}$",
    "B": "$w_k = \\dfrac{\\sum_i p_{ik}}{n}$",
    "C": "$w_k = \\dfrac{\\sum_i p_{ik}\\,y_i}{\\sum_i p_{ik}}$",
    "D": "$w_k = 1/K$, fixo em todas as iterações",
    "E": "$w_k = \\max_i p_{ik}$"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Essa é a atualização da variância $\\sigma^2_k$.",
    "C": "Essa é a atualização da média $\\mu_k$.",
    "D": "Os pesos são estimados e mudam; no exemplo terminam em (0,219; 0,295; 0,486).",
    "E": "O peso é a média das probabilidades $p_{ik}$, não o máximo."
   },
   "comentario": "Os $p_{ik} = P(S_i = k \\mid y)$ do passo E fazem o papel do dado faltante $S$; cada parâmetro do passo M é uma média ponderada por eles."
  },
  {
   "id": "U04-10",
   "unidade": "U04",
   "topico": "Algoritmo EM",
   "fonte": "Resumo §4.3",
   "contexto": "**EM para mistura de 3 normais.** 1000 valores simulados com pesos (0,2; 0,3; 0,5), médias (1, 2, 3) e variâncias $(0{,}1^2;\\ 0{,}2^2;\\ 0{,}3^2)$. O EM partiu de médias $(-1, 0, 1)$ e convergiu em 61 iterações para pesos (0,219; 0,295; 0,486) e médias (0,99; 2,02; 3,00). No passo E final, cada observação $i$ tem probabilidades $p_{ik} = P(S_i = k \\mid y)$.",
   "enunciado": "Como cada observação é classificada na tabela Grupo × S_verd?",
   "alternativas": {
    "A": "Na componente com a maior probabilidade $p_{ik}$ do passo E",
    "B": "Pelo valor verdadeiro $S_i$ usado na simulação",
    "C": "Na componente de maior peso $w_k$",
    "D": "Por sorteio, com probabilidades iguais aos pesos $w_k$",
    "E": "Na componente cuja média $\\mu_k$ está mais perto de $y_i$"
   },
   "correta": "A",
   "explicacoes": {
    "B": "$S_i$ é latente; ele só aparece na tabela para avaliar a classificação.",
    "C": "Assim todas as observações cairiam na mesma componente; a classificação é individual, por $p_{ik}$.",
    "D": "Não há sorteio; escolhe-se o maior $p_{ik}$.",
    "E": "A regra usada é `max.col()` aplicada às probabilidades $p_{ik}$, que considera também pesos e variâncias."
   },
   "comentario": "Quase todas as observações caem na componente correta; as poucas trocas ocorrem nas regiões de sobreposição. É assim que a mistura serve para agrupamento."
  },
  {
   "id": "U04-11",
   "unidade": "U04",
   "topico": "Algoritmo EM",
   "fonte": "Resumo §4.3",
   "contexto": "**Exemplo das alturas.** 100 pessoas simuladas: 40% homens $N(1{,}80;\\ 0{,}10^2)$, 40% mulheres $N(1{,}60;\\ 0{,}05^2)$ e 20% crianças $N(1{,}20;\\ 0{,}13^2)$. EM com 3 componentes, partindo de médias $(1{,}0;\\ 1{,}5;\\ 2{,}0)$. Resultado: médias (1,20; 1,60; 1,81), desvios-padrão (0,113; 0,053; 0,094) e pesos (0,27; 0,44; 0,29).",
   "enunciado": "Por que os pesos estimados ficaram longe dos verdadeiros (0,2; 0,4; 0,4), se médias e desvios-padrão foram bem recuperados?",
   "alternativas": {
    "A": "As crianças têm a maior variância e dominam os pesos",
    "B": "O valor inicial era igual ao verdadeiro, o que trava o algoritmo",
    "C": "O EM não estima os pesos, só as médias e variâncias",
    "D": "A log-verossimilhança diminuiu nas últimas iterações",
    "E": "Homens e mulheres se sobrepõem e $n = 100$ é pouco para separá-los"
   },
   "correta": "E",
   "explicacoes": {
    "A": "O problema está na sobreposição entre homens e mulheres, não nas crianças.",
    "B": "O valor inicial foi $\\mu = (1{,}0;\\ 1{,}5;\\ 2{,}0)$, diferente do verdadeiro, e começar no verdadeiro não trava o EM.",
    "C": "O passo M atualiza também os pesos: $w_k = \\sum_i p_{ik}/n$.",
    "D": "A log-verossimilhança do EM nunca diminui."
   },
   "comentario": "Com outras amostras ou valores iniciais, os grupos de 1,60 e 1,80 podem até se fundir; por isso se testam vários valores iniciais."
  },
  {
   "id": "U05-01",
   "unidade": "U05",
   "topico": "Definições",
   "fonte": "Resumo §5",
   "contexto": "",
   "enunciado": "O que caracteriza uma cadeia de Markov?",
   "alternativas": {
    "A": "$P(X_t = x_t \\mid X_{t-1}, \\dots, X_0) = P(X_t = x_t)$",
    "B": "$P(X_t = x_t \\mid X_{t-1}, \\dots, X_0) = P(X_t = x_t \\mid X_{t-1})$",
    "C": "A matriz de transição tem colunas que somam 1",
    "D": "$P(X_t = x_t \\mid X_{t-1}, \\dots, X_0)$ depende de todo o passado",
    "E": "$X_t$ é independente de $X_{t-1}$ para todo $t$"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Isso seria independência entre os $X_t$; numa cadeia de Markov, $X_t$ depende de $X_{t-1}$.",
    "C": "São as linhas de $P = \\{p_{ij}\\}$ que somam 1 (cada linha é uma distribuição condicional).",
    "D": "A propriedade de Markov diz o contrário: dado $X_{t-1}$, o passado mais distante não importa.",
    "E": "Os valores de uma cadeia são dependentes; isso é central para o MCMC."
   },
   "comentario": "Transição em $n$ passos: $P^n$; marginal: $\\pi_t = \\pi_{t-1}P = \\pi_0 P^t$."
  },
  {
   "id": "U05-02",
   "unidade": "U05",
   "topico": "Distribuição marginal",
   "fonte": "Resumo §5.2",
   "contexto": "**Time de futebol.** Estados D (derrota), E (empate) e V (vitória). Matriz de transição (linha = resultado atual, coluna = próximo): D = (0,4; 0,3; 0,3), E = (0,4; 0,2; 0,4), V = (0,2; 0,4; 0,4). Partindo de um empate, $\\pi_0 = (0, 1, 0)$, e $\\pi_t = \\pi_{t-1}P$.",
   "enunciado": "Quanto vale $\\pi_1$?",
   "alternativas": {
    "A": "$(0{,}3265;\\ 0{,}3061;\\ 0{,}3673)$",
    "B": "$(0{,}32;\\ 0{,}32;\\ 0{,}36)$",
    "C": "$(0{,}3;\\ 0{,}2;\\ 0{,}4)$",
    "D": "$(0{,}4;\\ 0{,}2;\\ 0{,}4)$",
    "E": "$(1/3;\\ 1/3;\\ 1/3)$"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Essa é a distribuição de equilíbrio, atingida por volta de $t \\approx 6$.",
    "B": "Esse é $\\pi_2 = \\pi_0 P^2$, depois de dois passos.",
    "C": "Essa é a coluna E de $P$; $\\pi_1 = \\pi_0 P$ seleciona a linha E.",
    "E": "Não há motivo para uniformidade; $\\pi_1$ é a linha E de $P$."
   },
   "comentario": "Com $\\pi_0 = (0, 1, 0)$, $\\pi_1 = \\pi_0 P$ é a linha do estado E. Depois, $\\pi_t$ estabiliza em $(0{,}3265;\\ 0{,}3061;\\ 0{,}3673)$."
  },
  {
   "id": "U05-03",
   "unidade": "U05",
   "topico": "Equilíbrio",
   "fonte": "Resumo §5.2",
   "contexto": "**Time de futebol.** Estados D, E e V, com linhas da matriz de transição D = (0,4; 0,3; 0,3), E = (0,4; 0,2; 0,4) e V = (0,2; 0,4; 0,4). Partindo de $\\pi_0 = (0, 1, 0)$, $\\pi_t$ estabiliza em $(0{,}3265;\\ 0{,}3061;\\ 0{,}3673)$ a partir de $t \\approx 6$.",
   "enunciado": "Como o material obtém essa distribuição de equilíbrio analiticamente?",
   "alternativas": {
    "A": "Usando $\\pi_0$, já que a cadeia começa nele",
    "B": "Tirando a média de cada coluna de $P$ e normalizando para a soma dar 1",
    "C": "Resolvendo $\\pi = \\pi P$ com $\\sum\\pi_i = 1$: autovetor de $P^\\top$ associado ao autovalor 1",
    "D": "Resolvendo $P\\pi = \\pi$ com $\\pi$ coluna: o autovetor à direita de $P$ com autovalor 1",
    "E": "Normalizando a diagonal de $P$, que mede a permanência em cada estado"
   },
   "correta": "C",
   "explicacoes": {
    "A": "$\\pi_0 = (0, 1, 0)$ muda a cada passo até estabilizar; ele não é o equilíbrio.",
    "B": "Esse procedimento não resolve $\\pi = \\pi P$ em geral.",
    "D": "Para uma matriz estocástica, o autovetor à direita com autovalor 1 é $(1, \\dots, 1)$; o equilíbrio é à esquerda ($P^\\top$).",
    "E": "A diagonal só dá a chance de permanecer; não é a distribuição de equilíbrio."
   },
   "comentario": "No código: `ev <- eigen(t(P))`, normalizando o primeiro autovetor. O resultado $(0{,}3265;\\ 0{,}3061;\\ 0{,}3673)$ bate com a evolução de $\\pi_t$."
  },
  {
   "id": "U05-04",
   "unidade": "U05",
   "topico": "Exemplos",
   "fonte": "Resumo §5.1",
   "contexto": "**Linha de produção.** Cada item é C (conforme) ou NC (não conforme), e o estado de um item depende só do anterior. $\\pi_0 = (0{,}99;\\ 0{,}01)$; $p_{11} = P(\\text{C} \\to \\text{C}) = 0{,}99$ e $q_{22} = P(\\text{NC} \\to \\text{NC}) = 0{,}20$. Numa simulação de 2000 itens, a proporção de NC foi 0,0135.",
   "enunciado": "Qual é o tamanho médio teórico de uma sequência de itens não conformes?",
   "alternativas": {
    "A": "0,20",
    "B": "100",
    "C": "0,0135",
    "D": "1,25",
    "E": "5"
   },
   "correta": "D",
   "explicacoes": {
    "A": "0,20 é a probabilidade de NC continuar NC; a duração média é $1/(1 - 0{,}20)$.",
    "B": "$100 = 1/(1 - 0{,}99)$ é a duração média de uma sequência de conformes, não de NC.",
    "C": "0,0135 é a proporção de itens NC na simulação, não a duração das sequências.",
    "E": "$5 = 1/0{,}20$; a fórmula usa a chance de sair do estado, $1 - q_{22} = 0{,}80$."
   },
   "comentario": "Duração média $1/(1 - q_{22}) = 1{,}25$; a simulação deu 1,227. Itens NC são raros (~1,3%) e aparecem em sequências curtas."
  },
  {
   "id": "U05-05",
   "unidade": "U05",
   "topico": "Simulação",
   "fonte": "Resumo §5.2",
   "contexto": "**Time de futebol.** Cadeia com estados D, E e V (linhas D = (0,4; 0,3; 0,3), E = (0,4; 0,2; 0,4), V = (0,2; 0,4; 0,4)), irredutível e aperiódica, com equilíbrio $(0{,}3265;\\ 0{,}3061;\\ 0{,}3673)$. Simulou-se a cadeia por 10.000 passos a partir de um estado sorteado uniformemente. Frequências obtidas: (0,3287; 0,3081; 0,3632); autocorrelação de lag 1: 0,158.",
   "enunciado": "O que se conclui dessa simulação?",
   "alternativas": {
    "A": "As frequências se aproximam de $\\pi_0$, a distribuição inicial, que a cadeia mantém ao longo do tempo",
    "B": "As frequências não convergem, porque a cadeia do futebol não é reversível",
    "C": "Os valores simulados são independentes, porque a cadeia é aperiódica e irredutível",
    "D": "A autocorrelação é zero, pois a cadeia já começa na distribuição estacionária",
    "E": "Frequências perto do equilíbrio, mas valores dependentes (autocorrelação lag 1 ≈ 0,158)"
   },
   "correta": "E",
   "explicacoes": {
    "A": "As frequências (0,3287; 0,3081; 0,3632) se aproximam do equilíbrio, não da distribuição inicial.",
    "B": "Ela converge mesmo sem ser reversível: irredutível e aperiódica bastam.",
    "C": "Aperiodicidade e irredutibilidade garantem convergência, não independência; a autocorrelação é 0,158.",
    "D": "A simulação começa de uma uniforme e a autocorrelação de lag 1 é 0,158."
   },
   "comentario": "A dependência entre os valores simulados é a ideia central para o MCMC (por isso burn-in, saltos e ESS)."
  },
  {
   "id": "U05-06",
   "unidade": "U05",
   "topico": "Convergência",
   "fonte": "Resumo §5.3",
   "contexto": "",
   "enunciado": "A cadeia com $P$ que leva $1 \\to 2 \\to 3 \\to 1$ com probabilidade 1 (período 3), partindo de $(1, 0, 0)$, tem qual comportamento?",
   "alternativas": {
    "A": "Converge para a uniforme após 3 passos",
    "B": "Não possui nenhuma distribuição estacionária",
    "C": "Nunca converge, embora a uniforme seja estacionária",
    "D": "Converge para $(1, 0, 0)$, pois sempre retorna ao estado 1",
    "E": "É redutível, por isso não converge"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Depois de 3 passos ela volta a $(1, 0, 0)$; nunca vira uniforme.",
    "B": "A uniforme é estacionária: $(1/3, 1/3, 1/3)P = (1/3, 1/3, 1/3)$.",
    "D": "Ela passa por $(0,1,0)$, $(0,0,1)$, $(1,0,0)$, … e nunca se fixa em nenhum.",
    "E": "Ela é irredutível (vai de qualquer estado a qualquer outro); o problema é a periodicidade."
   },
   "comentario": "Para convergir, a cadeia precisa ser irredutível e aperiódica."
  },
  {
   "id": "U05-07",
   "unidade": "U05",
   "topico": "Convergência",
   "fonte": "Resumo §5.3",
   "contexto": "**Time de futebol.** Cadeia com estados D, E e V, irredutível e aperiódica, com equilíbrio $\\pi = (0{,}3265;\\ 0{,}3061;\\ 0{,}3673)$ e $\\pi_t \\to \\pi$. A matriz de fluxos $\\pi_i p_{ij}$ tem, por exemplo, $\\pi_D p_{DE} = 0{,}0980$, mas $\\pi_E p_{ED} = 0{,}1224$: ela não é simétrica.",
   "enunciado": "O que isso implica?",
   "alternativas": {
    "A": "Reversibilidade significa $P$ simétrica, o que não ocorre aqui",
    "B": "Não é reversível e mesmo assim converge; reversibilidade é só condição suficiente",
    "C": "Como não é reversível, a cadeia do futebol não converge para o equilíbrio",
    "D": "Ela é periódica, pois a matriz de fluxos deveria ser simétrica em cadeias aperiódicas",
    "E": "Algoritmos MCMC evitam a reversibilidade, que atrapalha a convergência"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Reversibilidade é $\\pi_i p_{ij} = \\pi_j p_{ji}$ (balanço detalhado), não simetria de $P$.",
    "C": "A evolução de $\\pi_t$ mostra que ela converge; irredutível e aperiódica bastam.",
    "D": "Simetria dos fluxos é reversibilidade, não aperiodicidade.",
    "E": "É o contrário: os algoritmos MCMC constroem cadeias reversíveis em relação ao alvo."
   },
   "comentario": "O balanço detalhado é muito conveniente: é exatamente o que Metropolis e MH constroem."
  },
  {
   "id": "U06-01",
   "unidade": "U06",
   "topico": "Metropolis",
   "fonte": "Resumo §6.1",
   "contexto": "",
   "enunciado": "No Metropolis com proposta $Q$ simétrica, aceita-se com $\\alpha(i, j) = \\min(1, \\pi_j/\\pi_i)$. Por que $\\pi$ é a distribuição de equilíbrio?",
   "alternativas": {
    "A": "Porque $\\pi_i p_{ij} = q_{ij}\\min(\\pi_i, \\pi_j) = \\pi_j p_{ji}$: vale o balanço detalhado",
    "B": "Porque $Q$ simétrica já tem $\\pi$ como distribuição estacionária",
    "C": "Porque $\\alpha$ usa a constante normalizadora de $\\pi$, que fixa o equilíbrio",
    "D": "Porque a cadeia aceita todas as propostas, como no Gibbs",
    "E": "Porque os valores simulados são independentes e identicamente distribuídos"
   },
   "correta": "A",
   "explicacoes": {
    "B": "$Q$ sozinha não tem $\\pi$ como estacionária; é a regra de aceitação que corrige isso.",
    "C": "$\\alpha$ usa a razão $\\pi_j/\\pi_i$, em que a constante se cancela.",
    "D": "O Metropolis rejeita parte das propostas; a garantia vem do balanço detalhado.",
    "E": "Os valores do Metropolis são dependentes (cadeia de Markov)."
   },
   "comentario": "Cadeia reversível em relação a $\\pi$ implica $\\pi$ estacionária."
  },
  {
   "id": "U06-02",
   "unidade": "U06",
   "topico": "Metropolis",
   "fonte": "Resumo §6.1",
   "contexto": "**Metropolis para a Binomial(10; 0,2).** Estados 0 a 10, aceitação $\\min(1, \\pi_j/\\pi_i)$, 5000 iterações. Duas propostas simétricas: a da aula, com $q_{ii} = 0{,}5$ e $q_{ij} = 0{,}5/10$ (metade das propostas é 'ficar onde está'), e a uniforme, com $q_{ij} = 1/11$ para todo $j$. Taxa de movimentos aceitos: 0,147 (aula) e 0,271 (uniforme).",
   "enunciado": "Qual leitura dessas taxas é correta?",
   "alternativas": {
    "A": "A $Q$ uniforme aceita todas as propostas, por isso é equivalente ao Gibbs",
    "B": "Só a $Q$ da aula reproduz a binomial; a uniforme superestima bastante as probabilidades dos valores 7 a 10",
    "C": "A $Q$ uniforme não converge para a binomial, pois não é simétrica",
    "D": "A $Q$ da aula move mais a cadeia, pois sua taxa de aceitação é maior",
    "E": "A uniforme explora mais depressa, mas propõe muitos estados improváveis; ambas convergem"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Ela aceita só 27% dos movimentos; propostas improváveis são rejeitadas.",
    "B": "As duas reproduzem a binomial; os estados 7–10 são propostos pela uniforme, mas rejeitados.",
    "C": "A $Q$ uniforme é simétrica e as frequências simuladas reproduzem a binomial.",
    "D": "A taxa maior (0,271) é da uniforme; na da aula, metade das propostas é 'ficar onde está'."
   },
   "comentario": "Na prática não se usa Metropolis para a binomial (há métodos exatos); o exemplo é só ilustração."
  },
  {
   "id": "U06-03",
   "unidade": "U06",
   "topico": "Metropolis-Hastings",
   "fonte": "Resumo §6.2",
   "contexto": "**Qui-quadrado inversa ($\\nu = 5$).** Alvo $\\pi(x) \\propto x^{-\\nu/2-1}e^{-1/(2x)}$, $x > 0$, com $E[X] = 1/3$ e $\\text{Var}[X] = 0{,}222$. Ele foi amostrado por Metropolis (proposta Uniforme(0, 100)) e por Metropolis-Hastings (proposta Gama(2, 2)), escrito sem a constante normalizadora.",
   "enunciado": "Por que basta usar o alvo sem a constante?",
   "alternativas": {
    "A": "Porque a constante vale 1 para essa distribuição",
    "B": "Porque a constante normalizadora se cancela na razão de aceitação",
    "C": "Porque a proposta Gama já inclui a constante",
    "D": "Porque o burn-in corrige a falta da constante",
    "E": "Porque a média e a variância não dependem dela"
   },
   "correta": "B",
   "explicacoes": {
    "A": "A constante não é 1; ela simplesmente não aparece na razão $\\pi(x_{prop})/\\pi(x_{t-1})$.",
    "C": "A proposta não tem relação com a constante do alvo; ela se cancela por estar no numerador e no denominador.",
    "D": "O burn-in descarta iterações iniciais; não tem relação com constantes.",
    "E": "O motivo é algébrico: a constante aparece em cima e embaixo da razão de aceitação."
   },
   "comentario": "Por isso M e MH são tão úteis em inferência Bayesiana, em que a constante é uma integral intratável."
  },
  {
   "id": "U06-04",
   "unidade": "U06",
   "topico": "Metropolis-Hastings",
   "fonte": "Resumo §6.2",
   "contexto": "",
   "enunciado": "No Metropolis-Hastings com proposta independente $q$, qual é a probabilidade de aceitação de $x_{prop}$ a partir de $x_{t-1}$?",
   "alternativas": {
    "A": "$\\min\\left(1,\\ \\dfrac{\\pi(x_{t-1})\\,q(x_{prop})}{\\pi(x_{prop})\\,q(x_{t-1})}\\right)$",
    "B": "$\\min\\left(1,\\ \\dfrac{\\pi(x_{prop})\\,q(x_{prop})}{\\pi(x_{t-1})\\,q(x_{t-1})}\\right)$",
    "C": "$\\min\\left(1,\\ \\dfrac{\\pi(x_{prop})\\,q(x_{t-1})}{\\pi(x_{t-1})\\,q(x_{prop})}\\right)$",
    "D": "$\\max\\left(1,\\ \\dfrac{\\pi(x_{prop})\\,q(x_{t-1})}{\\pi(x_{t-1})\\,q(x_{prop})}\\right)$",
    "E": "$\\min\\left(1,\\ \\dfrac{q(x_{t-1})}{q(x_{prop})}\\right)$"
   },
   "correta": "C",
   "explicacoes": {
    "A": "É o inverso da razão correta: aceitaria mais as propostas menos prováveis.",
    "B": "Os termos de $q$ estão invertidos: no numerador entra $q(x_{t-1})$ e no denominador $q(x_{prop})$.",
    "D": "Com $\\max$, o valor seria sempre ≥ 1 e não seria uma probabilidade.",
    "E": "Falta a razão do alvo $\\pi(x_{prop})/\\pi(x_{t-1})$, que é o que leva a cadeia a $\\pi$."
   },
   "comentario": "Se $q$ for simétrica (ou constante, como a Uniforme(0, 100)), os termos de $q$ se cancelam e volta-se ao Metropolis."
  },
  {
   "id": "U06-05",
   "unidade": "U06",
   "topico": "Escolha da proposta",
   "fonte": "Resumo §6.2",
   "contexto": "**Qui-quadrado inversa ($\\nu = 5$).** Alvo $\\pi(x) \\propto x^{-7/2}e^{-1/(2x)}$, com $E[X] = 1/3$ e $\\text{Var}[X] = 0{,}222$; sua massa se concentra em valores pequenos de $x$. Foram rodadas 10.000 iterações com duas propostas independentes: Uniforme(0, 100) (taxa de aceitação ≈ 0,006, traço 'em degraus') e Gama(2, 2) (taxa ≈ 0,28, traço parecido com ruído).",
   "enunciado": "O que explica a diferença entre as taxas de aceitação?",
   "alternativas": {
    "A": "A uniforme quase sempre propõe longe da massa do alvo, em ~(0, 2), e a cadeia fica presa",
    "B": "Com a uniforme a cadeia converge mais rápido, por isso aceita menos",
    "C": "A Gama aceita mais porque tem cauda mais pesada que a do alvo",
    "D": "A Gama precisa da constante normalizadora do alvo, e a uniforme não",
    "E": "A uniforme é simétrica, o que reduz a aceitação; a Gama é assimétrica como o alvo e por isso aceita mais"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Com aceitação de 0,006 a cadeia fica parada por centenas de iterações (bad mixing).",
    "C": "A Gama tem cauda mais leve que a do alvo; ela aceita mais por ter suporte e forma parecidos com ele.",
    "D": "Nenhuma das duas precisa da constante, que se cancela na razão.",
    "E": "A causa é a uniforme propor longe da massa do alvo; simetria da proposta não reduz a aceitação."
   },
   "comentario": "Lição: a proposta deve ser parecida com o alvo e fácil de simular."
  },
  {
   "id": "U06-06",
   "unidade": "U06",
   "topico": "Escolha da proposta",
   "fonte": "Resumo §6.2",
   "contexto": "**Qui-quadrado inversa ($\\nu = 5$).** Alvo $\\pi(x) \\propto x^{-7/2}e^{-1/(2x)}$, $E[X] = 1/3$, $\\text{Var}[X] = 0{,}222$. MH com proposta independente Gama(2, 2), 10.000 iterações, aceitação ≈ 0,28. Estimativas: média 0,327 e variância 0,128.",
   "enunciado": "Por que a variância saiu subestimada, se a média ficou boa?",
   "alternativas": {
    "A": "A taxa de aceitação de 0,28 é baixa demais para estimar momentos de segunda ordem",
    "B": "Faltou descartar o burn-in, pois os primeiros valores puxam a variância para baixo",
    "C": "A proposta tem cauda mais pesada que o alvo e propõe valores grandes demais",
    "D": "A cauda da Gama é mais leve que a do alvo e quase nunca propõe valores grandes",
    "E": "A média também está errada, e o erro da variância decorre dela"
   },
   "correta": "D",
   "explicacoes": {
    "A": "0,28 está na faixa recomendada; o problema é a cauda leve da proposta.",
    "B": "O material atribui o problema à cauda da proposta; mesmo com burn-in e saltos, a variância continua subestimada.",
    "C": "É o contrário: a Gama tem cauda exponencial, mais leve que a cauda polinomial do alvo.",
    "E": "A média (0,327) está perto de 1/3; o problema está nos valores grandes e raros."
   },
   "comentario": "Regra prática: propostas independentes devem ter caudas pelo menos tão pesadas quanto as do alvo."
  },
  {
   "id": "U06-07",
   "unidade": "U06",
   "topico": "Passeio aleatório",
   "fonte": "Resumo §6.3",
   "contexto": "**Passeio aleatório numa mistura bivariada.** Alvo: $0{,}7\\,N_2((4, 5),\\ \\rho = 0{,}7) + 0{,}3\\,N_2((0{,}7;\\ 3{,}5),\\ \\rho = -0{,}7)$, ambas com variâncias 1. Proposta: $x_{prop} = x_{t-1} + N(0, vI)$, início em (6, 8), 2000 iterações. Taxas de aceitação: 0,919 ($v = 0{,}01$), 0,694 ($v = 0{,}25$) e 0,529 ($v = 0{,}75$). Nos traços, com $v = 0{,}01$ a cadeia quase não sai do ponto inicial e, com $v = 0{,}75$, visita os dois modos.",
   "enunciado": "O que se conclui?",
   "alternativas": {
    "A": "Alta aceitação não garante bom mixing",
    "B": "A variância ideal é a que dá aceitação próxima de 1",
    "C": "$v = 0{,}75$ rejeita demais e nunca visita o segundo modo",
    "D": "As três cadeias são equivalentes, pois a proposta é simétrica",
    "E": "$v = 0{,}01$ é o melhor, pois tem a maior taxa de aceitação"
   },
   "correta": "A",
   "explicacoes": {
    "B": "As taxas recomendadas são ≈ 0,44 (univariado) a ≈ 0,234 (alta dimensão).",
    "C": "Com $v = 0{,}75$ a cadeia visita os dois modos com mais frequência.",
    "D": "A simetria garante a fórmula de $\\alpha$, não a eficiência; os traços são muito diferentes.",
    "E": "Com passos minúsculos, a cadeia nem chega ao modo principal: aceitar muito não significa explorar."
   },
   "comentario": "As taxas recomendadas sugerem $v$ ainda maior aqui; o ajuste é por tentativa e erro ou com MH adaptativo."
  },
  {
   "id": "U06-08",
   "unidade": "U06",
   "topico": "Passeio aleatório",
   "fonte": "Resumo §6.3",
   "contexto": "",
   "enunciado": "Quais taxas de aceitação são recomendadas para o passeio aleatório (Gelman, Roberts & Gilks, 1996)?",
   "alternativas": {
    "A": "≈ 0,234 no caso univariado a ≈ 0,44 em alta dimensão",
    "B": "≈ 0,44 no caso univariado a ≈ 0,234 em alta dimensão",
    "C": "≈ 0,05, o mesmo valor do nível de significância",
    "D": "Taxa igual a 1, como no amostrador de Gibbs",
    "E": "≈ 0,92 no caso univariado a ≈ 0,69 em alta dimensão"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Os valores estão invertidos.",
    "C": "Não há relação com $\\alpha$; 0,05 seria baixo demais.",
    "D": "No passeio aleatório, aceitação perto de 1 indica passos pequenos demais.",
    "E": "São taxas obtidas com $v = 0{,}01$ e $0{,}25$ no exemplo da mistura, altas demais para um bom mixing."
   },
   "comentario": "Variância pequena: aceita muito e anda pouco. Variância grande: anda muito e rejeita muito. Nos dois extremos, a autocorrelação é alta."
  },
  {
   "id": "U06-09",
   "unidade": "U06",
   "topico": "Escolha da proposta",
   "fonte": "Resumo §6.3",
   "contexto": "",
   "enunciado": "Na cadeia independente $q(x_{prop}\\mid x) = g(x_{prop})$, os valores gerados são independentes?",
   "alternativas": {
    "A": "Sim, desde que a taxa de aceitação seja maior que 0,44",
    "B": "Sim: a proposta não depende do valor atual, logo os valores são iid",
    "C": "Não, porque $g$ é sempre uma normal centrada no valor atual",
    "D": "Só quando $g$ é a Uniforme(0, 100)",
    "E": "Não: a aceitação depende do valor atual"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Nenhuma taxa de aceitação menor que 1 torna os valores independentes.",
    "B": "A proposta não depende do valor atual, mas a decisão de aceitar sim; rejeitar repete o valor anterior.",
    "C": "Uma normal centrada no valor atual é o passeio aleatório, não a cadeia independente.",
    "D": "Essa proposta gerou a cadeia mais dependente do material (ESS ≈ 33)."
   },
   "comentario": "As escolhas de proposta (Chib & Greenberg, 1995) são: cadeia independente, fatoração e passeio aleatório."
  },
  {
   "id": "U06-10",
   "unidade": "U06",
   "topico": "Gibbs",
   "fonte": "Resumo §6.4",
   "contexto": "**Gibbs para um vetor binário $(X_1, X_2)$.** Distribuição conjunta: $P(0,0) = 0{,}5$, $P(0,1) = 0{,}2$, $P(1,0) = 0{,}25$ e $P(1,1) = 0{,}05$, em que $P(a, b) = P(X_1 = a, X_2 = b)$. O Gibbs alterna sorteios de $X_1 \\mid X_2$ e $X_2 \\mid X_1$.",
   "enunciado": "Quanto vale $P(X_1 = 0 \\mid X_2 = 1)$?",
   "alternativas": {
    "A": "0,200",
    "B": "0,700",
    "C": "0,800",
    "D": "0,833",
    "E": "0,714"
   },
   "correta": "C",
   "explicacoes": {
    "A": "0,2 é a probabilidade conjunta $p_{01}$; falta dividir por $P(X_2 = 1) = 0{,}25$.",
    "B": "0,7 é a marginal $P(X_1 = 0) = 0{,}5 + 0{,}2$, não a condicional.",
    "D": "0,833 é $P(X_2 = 0 \\mid X_1 = 1) = 0{,}25/0{,}30$.",
    "E": "0,714 é $P(X_2 = 0 \\mid X_1 = 0) = 0{,}5/0{,}7$."
   },
   "comentario": "$P(X_1 = 0 \\mid X_2 = 1) = p_{01}/(p_{01} + p_{11}) = 0{,}2/0{,}25 = 0{,}8$. Alternando as condicionais, o Gibbs reproduz a conjunta sem usá-la diretamente."
  },
  {
   "id": "U06-11",
   "unidade": "U06",
   "topico": "Gibbs",
   "fonte": "Resumo §6.4",
   "contexto": "**Gibbs na normal bivariada.** $(X_1, X_2)$ normal padrão bivariada com correlação $\\rho$; condicionais $X_1 \\mid X_2 \\sim N(\\rho x_2,\\ 1 - \\rho^2)$ e vice-versa. Início em $(-4, 4)$, 3000 iterações, descartando as 500 primeiras. Com $\\rho = 0{,}3$: autocorrelação lag 1 de $x_1$ = 0,087. Com $\\rho = 0{,}99$: correlação amostral 0,989 e autocorrelação lag 1 = 0,977.",
   "enunciado": "O que esse exemplo ilustra?",
   "alternativas": {
    "A": "Com $\\rho$ alto o Gibbs não converge, pois as condicionais deixam de ser normais",
    "B": "Com $\\rho$ alto o Gibbs é mais eficiente, pois uma componente prevê bem a outra",
    "C": "Com $\\rho$ alto o Gibbs rejeita muitas propostas e por isso repete valores",
    "D": "Com componentes muito correlacionadas, o Gibbs anda a passos minúsculos",
    "E": "A autocorrelação alta vem da falta de burn-in, e descartar as 500 iniciais resolve"
   },
   "correta": "D",
   "explicacoes": {
    "A": "As condicionais continuam normais, $N(\\rho x_2, 1 - \\rho^2)$; a convergência é lenta, mas a correlação amostral (0,989) está certa.",
    "B": "A autocorrelação perto de 1 mostra o contrário: amostras muito dependentes e pouca informação.",
    "C": "O Gibbs aceita sempre; os passos são pequenos porque as condicionais têm variância $1 - \\rho^2$ minúscula.",
    "E": "As medidas já excluem as 500 primeiras iterações; a dependência vem da correlação entre as componentes."
   },
   "comentario": "Saídas: atualizar em bloco ou reparametrizar."
  },
  {
   "id": "U06-12",
   "unidade": "U06",
   "topico": "Gibbs",
   "fonte": "Resumo §6.4",
   "contexto": "",
   "enunciado": "Qual é a relação entre Metropolis-Hastings e Gibbs, segundo o material?",
   "alternativas": {
    "A": "O MH é um caso de Gibbs com condicionais univariadas",
    "B": "Os dois só podem ser combinados se todas as condicionais tiverem forma conhecida",
    "C": "O Gibbs não tem relação com MH, pois não usa cadeia de Markov",
    "D": "Cada passo do Gibbs é um MH com a condicional como proposta e aceitação 1",
    "E": "O Gibbs é um caso de MH com passeio aleatório de variância igual à da condicional"
   },
   "correta": "D",
   "explicacoes": {
    "A": "A relação é inversa: o Gibbs é que pode ser visto como caso de MH.",
    "B": "O 'Metropolis dentro de Gibbs' existe para quando algumas condicionais não têm forma conhecida.",
    "C": "O Gibbs também gera uma cadeia de Markov cujo equilíbrio é o alvo.",
    "E": "A proposta do Gibbs é a própria condicional completa, não um passeio aleatório."
   },
   "comentario": "Vantagens do Gibbs: aceita sempre, a 'proposta' se adapta ao estado atual e as condicionais univariadas são fáceis de simular."
  },
  {
   "id": "U07-01",
   "unidade": "U07",
   "topico": "Ferramentas",
   "fonte": "Resumo §7",
   "contexto": "",
   "enunciado": "Na tabela de diagnósticos da Unidade 07, qual par ferramenta–critério está correto?",
   "alternativas": {
    "A": "ACF: espera-se autocorrelação próxima de 1 em todos os lags",
    "B": "Geweke (10% iniciais × 50% finais): espera-se $|z| < 1{,}96$",
    "C": "ESS: espera-se ESS bem menor que o número de iterações $m$",
    "D": "Traço: espera-se tendência clara de crescimento ao longo das iterações",
    "E": "Gelman-Rubin (uma única cadeia longa): espera-se $\\hat R > 1{,}96$"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Espera-se autocorrelação ≈ 0 a partir de lags pequenos.",
    "C": "Espera-se ESS próximo de $m$; ESS muito menor indica forte autocorrelação.",
    "D": "Espera-se comportamento aleatório, sem tendência.",
    "E": "Gelman-Rubin exige várias cadeias com valores iniciais dispersos, e espera-se $\\hat R < 1{,}01$ (perto de 1)."
   },
   "comentario": "Os diagnósticos são feitos antes (para escolher burn-in e saltos) e depois, na amostra final; com alvo multivariado, verifica-se cada componente."
  },
  {
   "id": "U07-02",
   "unidade": "U07",
   "topico": "ESS",
   "fonte": "Resumo §7",
   "contexto": "**Diagnóstico — qui-quadrado inversa.** Cadeia MH com proposta independente Uniforme(0, 100) (aceitação ≈ 0,006), 10.000 iterações, burn-in de 100. Autocorrelações nos lags 1, 5, 10 e 50: 0,989; 0,943; 0,887 e 0,682. $ESS = m/(1 + 2\\sum_k\\rho_k) = 33$, com $m = 9901$.",
   "enunciado": "O que esse ESS significa?",
   "alternativas": {
    "A": "O burn-in ideal é de 33 iterações",
    "B": "Só 33 propostas foram aceitas ao longo das 9901 iterações da cadeia",
    "C": "Vale como ~30 valores independentes, pela autocorrelação altíssima",
    "D": "Bastam 33 saltos para tornar a amostra independente",
    "E": "A cadeia convergiu em 33 iterações e o resto pode ser usado sem descarte"
   },
   "correta": "C",
   "explicacoes": {
    "A": "O ESS mede o tamanho 'efetivo' da amostra, não o burn-in.",
    "B": "ESS não é o número de aceitações; é $m/(1 + 2\\sum_k\\rho_k)$.",
    "D": "O salto é escolhido pela ACF; o ESS não é um número de saltos.",
    "E": "Os outros diagnósticos mostram uma cadeia inútil; ESS baixo é sinal de problema."
   },
   "comentario": "Com a Gama(2, 2) o ESS foi ≈ 1613 nas mesmas iterações."
  },
  {
   "id": "U07-03",
   "unidade": "U07",
   "topico": "Geweke",
   "fonte": "Resumo §7",
   "contexto": "**Diagnóstico — qui-quadrado inversa.** Cadeia MH com proposta independente Uniforme(0, 100), 10.000 iterações (burn-in 100). Geweke: $z = 0{,}364$. As densidades estimadas do início (iterações 100–2500) e do fim (5000–10.000) da cadeia são bem diferentes. Autocorrelação de lag 1: 0,989; ESS: 33.",
   "enunciado": "O que se conclui sobre essa cadeia?",
   "alternativas": {
    "A": "Não basta: ACF de 0,989 no lag 1 e ESS de 33 mostram uma cadeia inútil",
    "B": "O Geweke compara várias cadeias, e $z = 0{,}364$ indica que elas se misturaram",
    "C": "Como $|z| < 1{,}96$, a cadeia convergiu e pode ser usada sem outros cuidados",
    "D": "$z = 0{,}364$ é a autocorrelação de lag 1, que é baixa",
    "E": "O Geweke rejeitou a convergência, pois $z > 0$"
   },
   "correta": "A",
   "explicacoes": {
    "B": "O Geweke usa uma cadeia só (10% iniciais × 50% finais); várias cadeias são o Gelman-Rubin.",
    "C": "Um diagnóstico isolado não basta; os outros indicam bad mixing grave.",
    "D": "$z$ é a estatística de Geweke; a autocorrelação de lag 1 foi 0,989.",
    "E": "O critério é $|z| < 1{,}96$; $z = 0{,}364$ não acusa problema."
   },
   "comentario": "É o exemplo do material para mostrar que se deve combinar diagnósticos gráficos, numéricos e de correlação."
  },
  {
   "id": "U07-04",
   "unidade": "U07",
   "topico": "Gelman-Rubin",
   "fonte": "Resumo §7",
   "contexto": "",
   "enunciado": "No Gelman-Rubin com $J$ cadeias de tamanho $m$, $\\hat R = \\sqrt{\\widehat{\\text{Var}}(X)/D}$ com $\\widehat{\\text{Var}}(X) = [(m-1)D + E]/m$. O que são $D$ e $E$?",
   "alternativas": {
    "A": "$D$ é a autocorrelação de lag 1; $E$, o tamanho efetivo da amostra",
    "B": "$D$ é a variância entre as médias das cadeias; $E$, a média das variâncias dentro delas",
    "C": "$D$ é o desvio-padrão do traço; $E$, a estimativa da média posterior",
    "D": "$D$ é o número de iterações descartadas; $E$, o salto escolhido",
    "E": "$D$: variância dentro das cadeias; $E$: variância entre as médias (× $m$)"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Autocorrelação e ESS são outros diagnósticos.",
    "B": "Os papéis estão trocados: $D = \\frac{1}{J}\\sum_j s_j^2$ (dentro) e $E = \\frac{m}{J-1}\\sum_j(\\bar x_{\\cdot j} - \\bar x_{\\cdot\\cdot})^2$ (entre).",
    "C": "$D$ e $E$ são componentes de variância.",
    "D": "Burn-in e salto não entram na fórmula de $\\hat R$."
   },
   "comentario": "Se as cadeias se misturaram, a variação entre elas é pequena e $\\hat R \\approx 1$."
  },
  {
   "id": "U07-05",
   "unidade": "U07",
   "topico": "Gelman-Rubin",
   "fonte": "Resumo §7",
   "contexto": "**Gelman-Rubin.** Alvo: qui-quadrado inversa ($\\nu = 5$). Quatro cadeias de passeio aleatório, partindo de 0,05; 1; 5 e 20, com 20.000 iterações cada (burn-in de 2000). Com $v = 0{,}0005$: $\\hat R$ manual = 11,3 e `coda::gelman.diag` = 39,6; no traço, a cadeia que partiu de 20 ainda está descendo. Com $v = 0{,}1$: $\\hat R$ manual = 1,002 e `coda` = 1,024.",
   "enunciado": "Qual é a leitura correta?",
   "alternativas": {
    "A": "Nenhum dos dois convergiu, pois o `coda` deu $\\hat R = 1{,}024 > 1{,}01$",
    "B": "O cálculo manual está errado, pois deveria coincidir exatamente com o do pacote `coda`",
    "C": "Os dois casos convergiram, já que ambos os $\\hat R$ são positivos",
    "D": "Com $v = 0{,}0005$ convergiu melhor, pois passos pequenos são mais precisos",
    "E": "$v = 0{,}0005$ não convergiu e $v = 0{,}1$ convergiu; as duas versões concordam"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Com $v = 0{,}1$ as cadeias se sobrepõem rapidamente e o $\\hat R$ manual é 1,002.",
    "B": "O `gelman.diag` usa correções (graus de liberdade, variância das variâncias); por isso os números diferem.",
    "C": "O critério é $\\hat R$ perto de 1 ($< 1{,}01$), não ser positivo.",
    "D": "Com passos minúsculos as cadeias não se misturaram (a que partiu de 20 ainda descia)."
   },
   "comentario": "Desvantagem do Gelman-Rubin: exige simular várias cadeias, o que pode ser caro em modelos complexos."
  },
  {
   "id": "U07-06",
   "unidade": "U07",
   "topico": "Burn-in e saltos",
   "fonte": "Resumo §7",
   "contexto": "**Burn-in e saltos.** Cadeia MH com proposta Gama(2, 2) para a qui-quadrado inversa (média verdadeira 1/3, variância verdadeira 0,222), 10.000 iterações. Descartou-se um burn-in de 500 e escolheu-se o salto 12 (o 1º lag com $|\\text{ACF}| < 0{,}05$). A amostra final teve 792 valores, ESS 632, média 0,3255 e variância 0,1166; antes, a mesma proposta já subestimava a variância.",
   "enunciado": "O que esse resultado mostra?",
   "alternativas": {
    "A": "O ESS de 632 indica que a amostra final é mais dependente que a original",
    "B": "O burn-in de 500 é o responsável pela variância subestimada",
    "C": "Saltos reduzem a autocorrelação, mas não corrigem uma proposta inadequada",
    "D": "O salto de 12 corrigiu a variância, que agora está perto da verdadeira",
    "E": "Os saltos aumentaram a autocorrelação da amostra"
   },
   "correta": "C",
   "explicacoes": {
    "A": "ESS 632 em 792 valores indica amostra pouco dependente.",
    "B": "A causa é a cauda leve da proposta Gama em relação ao alvo.",
    "D": "A variância (0,1166) continua bem abaixo de 0,222.",
    "E": "Depois dos saltos, a ACF fica ≈ 0."
   },
   "comentario": "A amostra final é menor, mas muito menos dependente; a média (0,3255) fica perto de 1/3."
  },
  {
   "id": "U07-07",
   "unidade": "U07",
   "topico": "Autocorrelação",
   "fonte": "Resumo §7",
   "contexto": "",
   "enunciado": "Segundo as observações da aula, o que gera autocorrelações altas em MCMC?",
   "alternativas": {
    "A": "Propostas parecidas com o alvo, aceitação perto de 0,44 e uso de várias cadeias",
    "B": "Usar o Gibbs com componentes independentes e condicionais fáceis",
    "C": "Calcular o IAT e o ESS na amostra final da cadeia",
    "D": "Aceitação baixa, propostas muito próximas do valor atual e convergência lenta",
    "E": "Burn-in longo, saltos grandes e ESS próximo do número de iterações"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Essas são as recomendações para obter bom mixing.",
    "B": "Com componentes independentes o Gibbs mistura bem (exemplo com $\\rho = 0{,}3$).",
    "C": "IAT e ESS medem a autocorrelação; não a causam.",
    "E": "Burn-in e saltos são remédios; ESS perto de $m$ indica baixa autocorrelação."
   },
   "comentario": "Outros diagnósticos citados: Raftery-Lewis e Heidelberger-Welch; o IAT é inversamente relacionado ao ESS."
  },
  {
   "id": "U07-08",
   "unidade": "U07",
   "topico": "Ferramentas",
   "fonte": "Resumo §7",
   "contexto": "",
   "enunciado": "Quando os diagnósticos de convergência devem ser aplicados e a quê?",
   "alternativas": {
    "A": "Só depois, e só na primeira componente quando o alvo é multivariado",
    "B": "Antes (burn-in e saltos) e depois, na amostra final, em cada componente",
    "C": "Só quando a taxa de aceitação é menor que 0,234",
    "D": "Só antes, para escolher burn-in e saltos; a amostra final dispensa checagem",
    "E": "Só no Gibbs, pois no Metropolis-Hastings a convergência é garantida"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Os diagnósticos são feitos antes e depois, e para cada componente.",
    "C": "Diagnosticar é sempre necessário; aceitação alta também pode esconder bad mixing.",
    "D": "O material pede diagnóstico também depois, na amostra final.",
    "E": "Os diagnósticos valem para qualquer MCMC; o material os aplica a cadeias MH."
   },
   "comentario": "No R: pacotes `coda` e `boa`."
  },
  {
   "id": "L1-01",
   "unidade": "L1",
   "topico": "Ex. 1a — estatísticas (pareado)",
   "fonte": "Listas A, Ex. 1(a)",
   "contexto": "**Lista 1, Ex. 1(a).** Dados do tranquilizante (9 pacientes, diferenças $Z_i = Y_i - X_i$ do escore de Hamilton), $H_1: M < 0$. Teste de permutação exato (512 trocas de sinal) com quatro estatísticas: média de $Z$, mediana de $Z$, soma das diferenças positivas e estatística $t$. Valores-p: 0,0137 (média), 0,0312 (mediana), 0,0137 (soma das positivas) e 0,0137 ($t$).",
   "enunciado": "Por que a mediana deu valor-p maior que as demais?",
   "alternativas": {
    "A": "Porque ignora a magnitude das diferenças extremas e perde informação",
    "B": "Porque o teste com a mediana não é exato, ao contrário dos outros",
    "C": "Porque a mediana das diferenças observadas é positiva",
    "D": "Porque a mediana só pode ser usada em amostras independentes",
    "E": "Porque a mediana tem mais poder e por isso dá valores-p maiores"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Os quatro testes enumeram os mesmos 512 vetores de sinais e são exatos.",
    "C": "A mediana observada é $-0{,}49$, negativa.",
    "D": "A mediana das diferenças é uma estatística válida para o teste pareado.",
    "E": "Valor-p maior com os mesmos dados indica menos poder."
   },
   "comentario": "A conclusão depende da estatística escolhida; estatísticas que usam toda a informação (média, $t$) tendem a ser mais poderosas."
  },
  {
   "id": "L1-02",
   "unidade": "L1",
   "topico": "Ex. 1b — estatísticas (independentes)",
   "fonte": "Listas A, Ex. 1(b)",
   "contexto": "**Lista 1, Ex. 1(b).** $x$ = (0, 1, 1, 0, −2) e $y$ = (6, 7, 7, 4, −3, 9, 14); $H_0$: mesma distribuição × $H_1$: diferem (bilateral), $\\alpha = 5\\%$. Teste de permutação com as 792 divisões, usando cinco estatísticas: soma de $X$, diferença de médias, diferença de medianas, $t$ de Welch e soma dos postos de $X$.",
   "enunciado": "Qual estatística NÃO leva a rejeitar $H_0$?",
   "alternativas": {
    "A": "A diferença de médias",
    "B": "A diferença de medianas",
    "C": "A soma dos postos de $X$",
    "D": "A estatística $t$ de Welch",
    "E": "A soma $\\sum X_i$"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Valor-p 0,028 < 0,05: rejeita. É idêntico ao da soma de $X$.",
    "C": "Valor-p 0,046 < 0,05: rejeita (equivale ao Wilcoxon-Mann-Whitney).",
    "D": "Valor-p 0,018 < 0,05: rejeita.",
    "E": "Valor-p 0,028 < 0,05: rejeita."
   },
   "comentario": "Diferença de medianas: valor-p 0,071. A mediana de amostras pequenas é pouco informativa e sua distribuição de permutação é muito discreta. A estatística deve ser fixada antes de olhar os dados."
  },
  {
   "id": "L1-03",
   "unidade": "L1",
   "topico": "Ex. 2 — variâncias",
   "fonte": "Listas A, Ex. 2",
   "contexto": "**Lista 1, Ex. 2.** Mesmos dados do Ex. 1(b): $x$ = (0, 1, 1, 0, −2) e $y$ = (6, 7, 7, 4, −3, 9, 14), cujas médias diferem bastante. $S^2_X = 1{,}5$ e $S^2_Y = 26{,}57$ (razão 0,057). Testa-se $H_0: \\sigma^2_X = \\sigma^2_Y$ × $H_1: \\sigma^2_X \\ne \\sigma^2_Y$ por permutação com $D_3 = S^2_X/S^2_Y$, de duas formas: com os dados originais (valor-p 0,0025) e com cada amostra centrada pela sua mediana (valor-p 0,22). O teste $F$ clássico deu p = 0,015.",
   "enunciado": "Qual é a conclusão correta?",
   "alternativas": {
    "A": "Sem centrar, valor-p 0,0025: rejeita-se a igualdade das variâncias; esse é o teste correto",
    "B": "Centrar torna o teste exato, pois os dados ficam intercambiáveis",
    "C": "Centrado: p = 0,22, não se rejeita; sem centrar (p = 0,0025) o teste é inválido",
    "D": "O teste $F$ (p = 0,015) é o mais confiável, pois os dados são normais",
    "E": "Com dados centrados, valor-p 0,22: rejeita-se a igualdade das variâncias"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Com médias muito diferentes, permutar sem centrar cria variância artificial nas reamostras; o teste é inválido.",
    "B": "Centrar por medianas estimadas torna o teste só aproximado.",
    "D": "O $F$ exige normalidade e $Y$ tem um valor atípico (−3) que infla $S^2_Y$.",
    "E": "0,22 > 0,05: não se rejeita."
   },
   "comentario": "Testar variâncias por permutação exige médias iguais. Com $n = 5$ e $m = 7$ o teste tem pouco poder (RC: razão < 0,026 ou > 24,3)."
  },
  {
   "id": "L1-04",
   "unidade": "L1",
   "topico": "Ex. 3 — pressão sanguínea",
   "fonte": "Listas A, Ex. 3",
   "contexto": "**Lista 1, Ex. 3.** Pressão sanguínea de 11 pacientes antes e depois de um tratamento; diferenças antes − depois: $d$ = (7, 5, 12, −3, −5, 2, 14, 18, 19, 21, −1). Testa-se $H_0: M = 0$ × $H_1: M \\ne 0$ por permutação exata, com $2^{11} = 2048$ trocas de sinal.",
   "enunciado": "Qual suposição sob $H_0$ permite trocar os sinais das diferenças?",
   "alternativas": {
    "A": "Variâncias iguais nas medidas antes e depois",
    "B": "Normalidade das diferenças",
    "C": "Pelo menos 30 pacientes",
    "D": "Independência entre as medidas antes e depois",
    "E": "Simetria das diferenças em torno de 0"
   },
   "correta": "E",
   "explicacoes": {
    "A": "A permutação pareada trabalha com as diferenças; a suposição é de simetria delas.",
    "B": "Normalidade é suposição do teste $t$; a permutação não a exige.",
    "C": "A permutação é exata com $n = 11$ (2048 trocas de sinal).",
    "D": "Os dados são pareados; as medidas do mesmo paciente são dependentes."
   },
   "comentario": "Bootstrap: só amostra aleatória (aproximado, impreciso com $n = 11$). Teste $t$: diferenças normais e independentes."
  },
  {
   "id": "L1-05",
   "unidade": "L1",
   "topico": "Ex. 3 — pressão sanguínea",
   "fonte": "Listas A, Ex. 3",
   "contexto": "**Lista 1, Ex. 3.** Pressão sanguínea de 11 pacientes; diferenças antes − depois: $d$ = (7, 5, 12, −3, −5, 2, 14, 18, 19, 21, −1); $H_0: M = 0$ × $H_1: M \\ne 0$. Permutação: $\\bar d = 8{,}09$, RC $= \\{\\bar d \\le -7\\} \\cup \\{\\bar d \\ge 7\\}$ e valor-p 0,023. Bootstrap: valor-p 0,022. Teste $t$: p = 0,016, IC 95% $[1{,}9;\\ 14{,}3]$.",
   "enunciado": "Qual é a conclusão?",
   "alternativas": {
    "A": "Rejeita-se $H_0$: há queda sistemática da pressão",
    "B": "Rejeita-se $H_0$: há aumento sistemático da pressão",
    "C": "Não se rejeita $H_0$, pois 8,09 está entre −7 e 7",
    "D": "Rejeita-se $H_0$ só no bootstrap; a permutação não rejeita",
    "E": "Não se rejeita $H_0$, pois o teste $t$ discorda"
   },
   "correta": "A",
   "explicacoes": {
    "B": "$d$ = antes − depois; média positiva significa que a pressão depois é menor.",
    "C": "8,09 > 7: está na RC.",
    "D": "Permutação (0,023) e bootstrap (0,022) rejeitam.",
    "E": "O teste $t$ também rejeita (p = 0,016; IC $[1{,}9;\\ 14{,}3]$)."
   },
   "comentario": "Os três procedimentos (permutação, bootstrap e $t$) concordam."
  },
  {
   "id": "L1-06",
   "unidade": "L1",
   "topico": "Ex. 4 — droga × placebo",
   "fonte": "Listas A, Ex. 4",
   "contexto": "**Lista 1, Ex. 4.** Concentração após o tratamento (menor = melhor): droga = (3,2; 2,1; 2,3; 1,2; 1,5) e placebo = (3,4; 3,5; 4,1; 1,7; 2,1). $H_0: \\mu_D = \\mu_P$ × $H_1: \\mu_D < \\mu_P$. Permutação exata (252 divisões) com a diferença de médias: observada −0,9, RC $\\{\\text{dif} \\le -1{,}0\\}$, valor-p 0,079. Bootstrap: 0,090; $t$: 0,077; Welch: 0,078. Shapiro-Wilk: p = 0,81 (droga) e 0,46 (placebo).",
   "enunciado": "O que é correto?",
   "alternativas": {
    "A": "Rejeita-se $H_0$ a 5%, pois a diferença é negativa e a droga reduz a concentração",
    "B": "O bootstrap é mais confiável que a permutação, pois não exige distribuições iguais",
    "C": "Não se rejeita $H_0$; o teste $t$ é mais adequado, pois o Shapiro-Wilk não rejeitou",
    "D": "Não se rejeita $H_0$ a 5%; a permutação é a mais defensável com $n = 5$",
    "E": "Rejeita-se $H_0$, pois os três valores-p (0,077 a 0,09) são menores que 0,10"
   },
   "correta": "D",
   "explicacoes": {
    "A": "−0,9 não chega a −1,0 e o valor-p é 0,079 > 0,05.",
    "B": "Com $n = 5$ o bootstrap é pouco confiável; a permutação é exata (252 divisões).",
    "C": "Com $n = 5$ o Shapiro-Wilk quase nunca rejeita; isso não confirma a normalidade.",
    "E": "O nível pedido é 5%; há só indicação fraca de que a droga é melhor."
   },
   "comentario": "Concentrações costumam ser assimétricas; o teste de permutação é exato e não paramétrico."
  },
  {
   "id": "L1-07",
   "unidade": "L1",
   "topico": "Ex. 5 — associação",
   "fonte": "Listas A, Ex. 5",
   "contexto": "**Lista 1, Ex. 5.** 24 pares $(X, Y)$. $X$ = (−8,7; −8,3; −8,2; −7,2; −6,1; −6; −4,1; −2; −1,9; −1,6; −1,3; −0,2; 0,7; 1,3; 1,6; 2,1; 2,2; 4,0; 5,6; 5,9; 6,2; 6,6; 6,7; 8,1) e $Y$ = (−0,6; −0,8; −1,3; −1,9; −2,0; −2,1; −4,0; −4,6; −4,7; −5,5; −5,6; −6,0; 4,6; 4,4; 4,2; 3,9; 3,8; 3,5; 3,1; 2,6; 2,0; 1,2; 0,6; 0,4). Pearson: $r = 0{,}50$, IC bootstrap ≈ [0,36; 0,65]. Retas ajustadas separadamente: inclinação −0,63 para $X < 0$ e −0,55 para $X > 0$.",
   "enunciado": "O coeficiente de Pearson é adequado para descrever essa associação?",
   "alternativas": {
    "A": "Não, pois os ICs percentil e normal ficaram muito diferentes",
    "B": "Sim, desde que se use $B \\ge 1000$ para os limites do IC se estabilizarem",
    "C": "Não: em cada trecho a relação é negativa; o $r > 0$ vem do salto",
    "D": "Não, mas o Spearman (0,50) resolve o problema",
    "E": "Sim: o IC bootstrap não contém 0, o que confirma uma associação linear positiva"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Os dois ICs ficaram parecidos; o problema é a medida, não o IC.",
    "B": "Mais réplicas estabilizam o IC, mas não tornam adequada uma medida linear para uma relação não linear.",
    "D": "O Spearman tem o mesmo problema; o adequado é um modelo por partes e o gráfico.",
    "E": "O IC só diz que $r \\ne 0$; o gráfico mostra que a relação não é linear nem positiva dentro dos trechos."
   },
   "comentario": "O efeito é parecido com o paradoxo de Simpson: o sinal da associação global contradiz o de cada grupo."
  },
  {
   "id": "L1-08",
   "unidade": "L1",
   "topico": "Ex. 7 — vício da variância",
   "fonte": "Listas A, Ex. 7",
   "contexto": "**Lista 1, Ex. 7.** $X \\sim N(0, \\sigma^2 = 10)$, com $n$ = 5, 10, 30 e 100. Comparam-se quatro estimadores de $\\sigma^2$: o viciado (denominador $n$), $S^2$ (denominador $n - 1$), o viciado corrigido por bootstrap ($B = 300$) e o viciado corrigido por jackknife. Média em 500 amostras com $n = 5$: 7,97 (viciado), 9,96 ($S^2$), 9,56 (bootstrap) e 9,96 (jackknife).",
   "enunciado": "O que aconteceu com a correção jackknife?",
   "alternativas": {
    "A": "Só funcionou para $n = 100$",
    "B": "Não mudou o estimador viesado, pois a variância não é suave",
    "C": "Superestimou $\\sigma^2$, sobretudo para $n = 5$",
    "D": "Ficou entre o viesado e $S^2$, como a correção bootstrap",
    "E": "Reproduziu exatamente $S^2$, com denominador $n - 1$, em todas as amostras"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Ela coincide com $S^2$ para todos os $n$.",
    "B": "A variância é quadrática e suave; o jackknife a corrige.",
    "C": "A média em 500 amostras com $n = 5$ foi 9,959, igual à de $S^2$.",
    "D": "As colunas `nao_viesado_n1` e `corr_jackknife` são idênticas."
   },
   "comentario": "Para estatísticas quadráticas como a variância, o jackknife elimina o vício de ordem $1/n$ por completo."
  },
  {
   "id": "L1-09",
   "unidade": "L1",
   "topico": "Ex. 7 — vício da variância",
   "fonte": "Listas A, Ex. 7",
   "contexto": "**Lista 1, Ex. 7.** $X \\sim N(0, 10)$. O estimador $\\hat\\sigma^2$ (denominador $n$) foi corrigido por bootstrap, $\\tilde\\sigma^2 = 2\\hat\\sigma^2 - \\hat\\sigma^{2*}_{(\\cdot)}$, com $B = 300$. Média em 500 amostras: 9,56 com $n = 5$ e 9,87 com $n = 10$ (verdadeiro: 10).",
   "enunciado": "Por que a correção bootstrap não elimina todo o vício?",
   "alternativas": {
    "A": "Porque o bootstrap reamostra sem reposição e subestima a variância",
    "B": "Como $E_{\\hat F}[\\hat\\sigma^{2*}] = \\frac{n-1}{n}\\hat\\sigma^2$, o corrigido fica $\\hat\\sigma^2(1 + \\frac1n)$",
    "C": "Porque $B = 300$ réplicas é pouco, e com $B$ infinito o vício sumiria",
    "D": "Porque os dados normais violam a suposição do bootstrap",
    "E": "Porque a correção usa $\\hat\\theta^*_{(\\cdot)} - \\hat\\theta$, em vez de $2\\hat\\theta - \\hat\\theta^*_{(\\cdot)}$"
   },
   "correta": "B",
   "explicacoes": {
    "A": "O bootstrap reamostra com reposição; o vício vem de $\\hat F$.",
    "C": "Mesmo com $B$ infinito o corrigido seria $\\hat\\sigma^2(1 + 1/n)$; o ruído Monte Carlo só se soma a isso.",
    "D": "O bootstrap não depende de uma distribuição específica; a limitação vem de $\\hat F$ e é algébrica.",
    "E": "A correção usada é $2\\hat\\theta - \\hat\\theta^*_{(\\cdot)}$; $\\hat\\theta^*_{(\\cdot)} - \\hat\\theta$ é o vício estimado."
   },
   "comentario": "$\\hat\\sigma^2(1 + 1/n)$ ainda fica um pouco abaixo de $\\sigma^2$ para $n$ pequeno; para $n$ grande, todos os estimadores coincidem."
  },
  {
   "id": "L1-10",
   "unidade": "L1",
   "topico": "Ex. 8 — cobertura",
   "fonte": "Listas A, Ex. 8",
   "contexto": "**Lista 1, Ex. 8.** 100 amostras de tamanho 20 de $N(\\theta = 1, 1)$. Em cada uma, constroem-se ICs de 95% para $\\theta$: $t$-Student, jackknife ($\\bar x \\pm t_{0{,}975}\\,\\widehat{EP}_{jack}$) e percentis dos bootstraps paramétrico e não paramétrico ($B = 1000$). Cobertura (% dos 100 ICs que contêm 1): $t$ 96%, jackknife 96%, percentil paramétrico 93% e percentil não paramétrico 91%.",
   "enunciado": "Qual leitura dessas coberturas é correta?",
   "alternativas": {
    "A": "O percentil não paramétrico é o melhor, pois não usa a suposição normal",
    "B": "As diferenças são grandes demais para serem explicadas pelo acaso da simulação",
    "C": "O IC jackknife é diferente do IC $t$ e por isso coincidiu por acaso",
    "D": "Os percentis cobrem um pouco menos; com 100 amostras, o erro é de ±4 p.p.",
    "E": "Os percentis cobrem menos porque o bootstrap é viciado para $\\bar X$"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Sua cobertura (91%) foi a mais distante de 95%; aqui o modelo normal é verdadeiro.",
    "B": "Com só 100 amostras, a cobertura estimada tem erro de cerca de ±4 pontos percentuais.",
    "C": "Para a média, o EP jackknife é $S/\\sqrt n$; com o quantil $t$, o IC jackknife é o próprio IC $t$.",
    "E": "O vício bootstrap estimado é ≈ 0; a menor cobertura vem de ICs ligeiramente estreitos."
   },
   "comentario": "Com o modelo normal verdadeiro, os métodos paramétricos são ótimos; o bootstrap não paramétrico paga um preço pequeno por não usar essa informação."
  },
  {
   "id": "L1-11",
   "unidade": "L1",
   "topico": "Ex. 9 — dose-resposta",
   "fonte": "Listas A, Ex. 9",
   "contexto": "**Lista 1, Ex. 9.** Dose (ml): 0,5; 1; 1,5; …; 5. Resposta (%): 0, 0, 20, 0, 40, 60, 40, 80, 100, 100. Reta de MQ: $\\hat Y = -24{,}0 + 24{,}7X$. Em $X = 0{,}5$ ml, a reta prevê $-11{,}6\\%$.",
   "enunciado": "O que essa previsão indica?",
   "alternativas": {
    "A": "Valor impossível: a reta é inadequada nas pontas (um logístico seria melhor)",
    "B": "Bastaria usar o bootstrap de pares em vez do de resíduos",
    "C": "A previsão é razoável, pois a resposta observada em 0,5 ml foi 0%",
    "D": "O intercepto −24 deve ser trocado por 0 para que a reta passe pela origem do gráfico",
    "E": "A dose de 0,5 ml reduz a resposta em 11,6 pontos percentuais"
   },
   "correta": "A",
   "explicacoes": {
    "B": "O tipo de bootstrap afeta os ICs, não a forma do modelo.",
    "C": "−11,6% está fora de [0, 100]; não é razoável.",
    "D": "O material não sugere isso; o problema é a forma em S.",
    "E": "Uma porcentagem não pode ser negativa; é falha do modelo linear."
   },
   "comentario": "O gráfico sugere uma sigmoide: resposta ~0 nas doses baixas, subida no meio e saturação em 100%."
  },
  {
   "id": "L1-12",
   "unidade": "L1",
   "topico": "Ex. 9 — dose-resposta",
   "fonte": "Listas A, Ex. 9",
   "contexto": "**Lista 1, Ex. 9.** Dose (ml): 0,5 a 5 de 0,5 em 0,5; resposta (%): 0, 0, 20, 0, 40, 60, 40, 80, 100, 100. Reta de MQ: $\\hat Y = -24{,}0 + 24{,}7X$. Testa-se $H_0: \\beta = 20$ × $H_1: \\beta \\ne 20$. ICs bootstrap de 95% para $\\beta$ ($B = 5000$): $[19{,}2;\\ 30{,}2]$ reamostrando resíduos e $[19{,}3;\\ 31{,}2]$ reamostrando pares.",
   "enunciado": "Qual é a conclusão?",
   "alternativas": {
    "A": "Não se rejeita $H_0$, pois os ICs não contêm 0",
    "B": "Não se rejeita $H_0$, pois os dois ICs contêm 20 (por pouco)",
    "C": "Rejeita-se $H_0$, pois a estimativa pontual 24,7 é maior que 20",
    "D": "O IC de resíduos é o mais confiável, pois a reta é o modelo correto",
    "E": "Rejeita-se $H_0$ pelo bootstrap de pares, cujo IC é mais largo"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Para $H_0: \\beta = 20$ importa se o IC contém 20, não 0.",
    "C": "A decisão usa o IC; 24,7 > 20 não basta, pois 20 está dentro dos dois ICs.",
    "D": "O bootstrap de resíduos supõe reta correta e homocedasticidade, o que aqui é duvidoso.",
    "E": "Os dois ICs contêm 20; um IC mais largo torna a rejeição ainda mais difícil."
   },
   "comentario": "Os dados são compatíveis com um aumento médio de 20 p.p. por ml; o bootstrap de pares dá IC um pouco mais largo (menos suposições)."
  },
  {
   "id": "L2-01",
   "unidade": "L2",
   "topico": "Ex. 1 — diferença de proporções",
   "fonte": "Listas B, Ex. 1",
   "contexto": "**Lista 2, Ex. 1.** Placebo: 30 de 50 pacientes melhoraram ($\\hat p_1 = 0{,}6$). Tratamento: 40 de 50 ($\\hat p_2 = 0{,}8$). Grupos independentes. Interesse: $\\tau = p_2 - p_1$, estimado por $\\hat\\tau = 0{,}2$. Método delta com $g(p_1, p_2) = p_2 - p_1$, $\\nabla = (-1, 1)^\\top$ e $\\Sigma = \\text{diag}\\left(\\frac{p_1(1-p_1)}{n_1}, \\frac{p_2(1-p_2)}{n_2}\\right)$.",
   "enunciado": "Qual é o EP de $\\hat\\tau$?",
   "alternativas": {
    "A": "0,0894",
    "B": "0,0400",
    "C": "0,0566",
    "D": "0,0632",
    "E": "0,0080"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Subtraiu as variâncias ($\\sqrt{0{,}0048 - 0{,}0032}$); com $\\nabla = (-1, 1)$ e grupos independentes, elas se somam.",
    "C": "$\\sqrt{0{,}2 \\cdot 0{,}8/50}$ trata $\\hat\\tau$ como se fosse uma proporção.",
    "D": "Usou $n = 100$ nos dois termos; cada grupo tem 50.",
    "E": "0,0080 é a variância $0{,}0048 + 0{,}0032$; falta a raiz."
   },
   "comentario": "$\\text{Var}(\\hat\\tau) \\approx \\nabla^\\top\\Sigma\\nabla = \\frac{p_1(1-p_1)}{n_1} + \\frac{p_2(1-p_2)}{n_2} = 0{,}0048 + 0{,}0032$, e EP = 0,0894. O bootstrap paramétrico confirma."
  },
  {
   "id": "L2-02",
   "unidade": "L2",
   "topico": "Ex. 1 — diferença de proporções",
   "fonte": "Listas B, Ex. 1",
   "contexto": "**Lista 2, Ex. 1.** Placebo: 30/50 melhoraram; tratamento: 40/50. $\\hat\\tau = \\hat p_2 - \\hat p_1 = 0{,}2$, com EP pelo método delta igual a 0,0894. Pede-se um IC de 90% para $\\tau$ ($z_{0{,}95} = 1{,}645$).",
   "enunciado": "Qual é o IC de 90% e a conclusão?",
   "alternativas": {
    "A": "$[0{,}053;\\ 0{,}347]$; contém 0,2, logo não há evidência de efeito do tratamento",
    "B": "$[0{,}111;\\ 0{,}289]$; não contém 0, logo há evidência (a 10%) de que o tratamento aumenta a melhora",
    "C": "$[0{,}053;\\ 0{,}347]$; não contém 0, logo há evidência (a 10%) de que o tratamento aumenta a melhora",
    "D": "$[0{,}053;\\ 0{,}347]$; não contém 0, logo o tratamento piora a chance de melhora",
    "E": "$[0{,}025;\\ 0{,}375]$; não contém 0, logo há evidência (a 10%) de que o tratamento aumenta a melhora"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Para testar efeito importa se o IC contém 0; conter $\\hat\\tau = 0{,}2$ é óbvio.",
    "B": "Esse IC usa $\\pm 1 \\times$ EP; o de 90% usa $\\pm 1{,}645 \\times$ EP.",
    "D": "$\\tau = p_2 - p_1 > 0$ indica que o tratamento aumenta a probabilidade de melhora.",
    "E": "Esse IC usa $z = 1{,}96$ (95%); para 90% usa-se $z = 1{,}645$."
   },
   "comentario": "$0{,}2 \\pm 1{,}645 \\times 0{,}0894 = [0{,}053;\\ 0{,}347]$; o IC percentil do bootstrap paramétrico deu $[0{,}06;\\ 0{,}34]$."
  },
  {
   "id": "L2-03",
   "unidade": "L2",
   "topico": "Ex. 2 — razão de médias",
   "fonte": "Listas B, Ex. 2",
   "contexto": "**Lista 2, Ex. 2.** IC 95% para $\\mu_2/\\mu_1$ pelo método delta: $\\bar x_2/\\bar x_1 \\pm 1{,}96\\,\\widehat{EP}$. Simulação com dados normais bivariados ($\\mu_2 = 3$, $\\sigma_{11} = 1$, $\\sigma_{22} = 2$, $\\sigma_{12} = 0{,}5$) e 2000 réplicas. Cobertura real com $\\mu_1 = 2$: 0,919 ($n = 10$), 0,944 ($n = 30$), 0,953 ($n = 100$). Com $\\mu_1 = 0{,}5$: 0,852, 0,907 e 0,930.",
   "enunciado": "Quando esse IC é adequado?",
   "alternativas": {
    "A": "Sempre que $\\mu_2 > \\mu_1$, qualquer que seja $n$",
    "B": "Quando $\\mu_1$ está perto de 0, pois a razão fica mais sensível",
    "C": "Quando $\\sigma_{12} = 0$, pois a fórmula só vale sem correlação",
    "D": "Com $n$ grande e $\\mu_1$ bem afastado de 0 (relativo a $\\sqrt{\\sigma_{11}/n}$)",
    "E": "Para qualquer $n$, desde que os dados sejam normais bivariados"
   },
   "correta": "D",
   "explicacoes": {
    "A": "A ordem entre $\\mu_1$ e $\\mu_2$ não importa; importa $\\bar X_1$ não chegar perto de 0.",
    "B": "Perto de 0 a razão 'explode' e a cobertura cai; $g'$ nem existe em $\\mu_1 = 0$.",
    "C": "A fórmula inclui o termo $-\\frac{2\\mu_2}{\\mu_1^3}\\sigma_{12}$; a correlação é permitida.",
    "E": "Mesmo com dados normais, o método delta é assintótico: com $n = 10$ a cobertura foi 0,92 ou menos."
   },
   "comentario": "Com $\\mu_1 = 2$ a cobertura chega a 0,9525 com $n = 100$; com $\\mu_1 = 0{,}5$ fica em 0,9295 mesmo com $n = 100$."
  },
  {
   "id": "L2-04",
   "unidade": "L2",
   "topico": "Ex. 3 — função de Poisson",
   "fonte": "Listas B, Ex. 3",
   "contexto": "",
   "enunciado": "Com $X_i \\sim$ Poisson($\\lambda$) e $Y = \\sum X_i$, qual é a distribuição aproximada de $n/(Y+1)$ pelo método delta?",
   "alternativas": {
    "A": "$N\\!\\left(\\dfrac1\\lambda,\\ \\dfrac{1}{n\\lambda^4}\\right)$",
    "B": "$N\\!\\left(\\dfrac1\\lambda,\\ \\dfrac{1}{n\\lambda}\\right)$",
    "C": "$N\\!\\left(\\lambda,\\ \\dfrac{1}{n\\lambda^3}\\right)$",
    "D": "$N\\!\\left(\\dfrac1\\lambda,\\ \\dfrac{\\lambda}{n}\\right)$",
    "E": "$N\\!\\left(\\dfrac1\\lambda,\\ \\dfrac{1}{n\\lambda^3}\\right)$"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Usou $1/n$ como variância de $\\bar X$; o correto é $\\lambda/n$.",
    "B": "Usou $g'$ sem elevar ao quadrado: $\\frac{1}{\\lambda^2}\\cdot\\frac{\\lambda}{n}$.",
    "C": "A média é $g(\\lambda) = 1/\\lambda$, não $\\lambda$.",
    "D": "$\\lambda/n$ é a variância de $\\bar X$; falta multiplicar por $[g'(\\lambda)]^2 = 1/\\lambda^4$."
   },
   "comentario": "$n/(Y+1) = 1/(\\bar X + 1/n) \\approx g(\\bar X) = 1/\\bar X$. Para $\\lambda = 2$ e $n = 100$: variância simulada 0,00129 × 0,00125 pelo delta."
  },
  {
   "id": "L2-05",
   "unidade": "L2",
   "topico": "Ex. 4 — Gama(α, α/μ)",
   "fonte": "Listas B, Ex. 4",
   "contexto": "",
   "enunciado": "Na Gama($\\alpha$, $\\alpha/\\mu$) (média $\\mu$), em qual situação o EMV precisa do escore de Fisher?",
   "alternativas": {
    "A": "Quando $\\alpha$ é conhecido e se estima $\\mu$, pois a equação do escore envolve a digama",
    "B": "Quando $\\alpha$ é conhecido, pois $\\hat\\mu = \\bar x$ é viciado",
    "C": "Quando $\\mu$ é conhecido e se estima $\\alpha$, pois $\\log\\alpha - \\psi(\\alpha) = c$ não tem solução analítica",
    "D": "Em nenhuma situação, pois os dois EMV têm forma fechada",
    "E": "Só quando os dois são desconhecidos, pois com um conhecido tudo tem forma fechada"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Com $\\alpha$ conhecido, $\\partial l/\\partial\\mu = 0$ dá $\\hat\\mu = \\bar x$ em forma fechada, sem digama.",
    "B": "$\\hat\\mu = \\bar x$ é não viciado (média $\\mu$) e tem forma fechada.",
    "D": "$\\hat\\alpha$ não tem forma fechada; precisa de método iterativo.",
    "E": "Com $\\mu$ conhecido, $\\hat\\alpha$ já não tem forma fechada."
   },
   "comentario": "Com $\\mu$ conhecido: $V(\\alpha) = n\\log\\alpha + n - n\\log\\mu - n\\psi(\\alpha) + \\sum\\log x_i - \\sum x_i/\\mu$ e $I(\\alpha) = n(\\psi'(\\alpha) - 1/\\alpha)$."
  },
  {
   "id": "L2-06",
   "unidade": "L2",
   "topico": "Ex. 4 — Gama(α, α/μ)",
   "fonte": "Listas B, Ex. 4",
   "contexto": "**Lista 2, Ex. 4.** Gama($\\alpha$, $\\alpha/\\mu$), com média $\\mu$ e variância $\\mu^2/\\alpha$. Escore de Fisher bivariado para $(\\mu, \\alpha)$, com $I(\\mu, \\alpha) = \\text{diag}\\left(\\frac{n\\alpha}{\\mu^2},\\ n\\left(\\psi'(\\alpha) - \\frac1\\alpha\\right)\\right)$. Numa amostra de $n = 200$ com $\\mu = 5$ e $\\alpha = 3$, partindo de (1, 1), o algoritmo convergiu em 10 iterações para $\\hat\\mu = 5{,}1599$ ($= \\bar x$) e $\\hat\\alpha = 3{,}3535$.",
   "enunciado": "Qual é a consequência de $I$ ser diagonal?",
   "alternativas": {
    "A": "São ortogonais: o passo em $\\mu$ já leva a $\\bar x$ na 1ª iteração",
    "B": "$I$ diagonal impede o cálculo dos EPs assintóticos",
    "C": "Os parâmetros são correlacionados, por isso o algoritmo diverge",
    "D": "Os parâmetros são ortogonais, então $\\hat\\alpha$ também é obtido em uma iteração",
    "E": "O algoritmo dispensa valor inicial para $\\alpha$"
   },
   "correta": "A",
   "explicacoes": {
    "B": "$I$ diagonal facilita: a inversa é a inversa de cada elemento.",
    "C": "$I$ diagonal significa $E[\\partial^2 l/\\partial\\mu\\partial\\alpha] = 0$: ortogonalidade.",
    "D": "$\\hat\\alpha$ continua sem forma fechada; levou 10 iterações no exemplo.",
    "E": "O valor inicial importa (o método dos momentos dá um bom chute)."
   },
   "comentario": "No exemplo ($\\mu = 5$, $\\alpha = 3$, $n = 200$): $\\hat\\mu = 5{,}1599$ e $\\hat\\alpha = 3{,}3535$, iguais ao `optim`."
  },
  {
   "id": "L2-07",
   "unidade": "L2",
   "topico": "Ex. 4 — Gama(α, α/μ)",
   "fonte": "Listas B, Ex. 4",
   "contexto": "**Lista 2, Ex. 4.** Escore de Fisher para $\\alpha$ na Gama($\\alpha$, $\\alpha/\\mu$) com $\\mu$ conhecido: $\\alpha_{m+1} = \\alpha_m + V(\\alpha_m)/I(\\alpha_m)$, com $I(\\alpha) = n(\\psi'(\\alpha) - 1/\\alpha)$. O valor inicial vem do método dos momentos, `mean(x)^2 / var(x)`. Dentro do laço há o trecho `if (a_novo <= 0) a_novo <- a / 2`.",
   "enunciado": "Para que serve esse trecho?",
   "alternativas": {
    "A": "Garantir que a log-verossimilhança nunca diminua, como no EM",
    "B": "Impedir que $\\alpha$ saia do espaço paramétrico ($\\alpha > 0$)",
    "C": "Escolher o valor inicial pelo método dos momentos",
    "D": "Acelerar a convergência dividindo o passo por 2 em toda iteração",
    "E": "Corrigir o vício positivo de $\\hat\\alpha$ em amostras finitas"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Essa é uma propriedade do EM; o trecho só impede $\\alpha \\le 0$.",
    "C": "O chute inicial é `mean(x)^2 / var(x)`, calculado antes do laço.",
    "D": "A divisão só acontece quando o passo produziria $\\alpha \\le 0$.",
    "E": "O vício (≈ 0,03 a 0,04) é propriedade do EMV; o trecho é proteção numérica."
   },
   "comentario": "É a proteção contra o problema visto no resumo (Seção 4.2), em que um valor inicial ruim levou $\\alpha$ a −17,5."
  },
  {
   "id": "L2-08",
   "unidade": "L2",
   "topico": "Ex. 5 — EM intercepto aleatório",
   "fonte": "Listas B, Ex. 5",
   "contexto": "**Lista 2, Ex. 5.** Modelo de intercepto aleatório $Y_{ij} = \\alpha_i + X_{ij}\\beta + \\epsilon_{ij}$, com $\\epsilon_{ij} \\sim N(0, \\sigma^2)$ e $\\alpha_i \\sim N(0, \\sigma^2_\\alpha)$; os $\\alpha_i$ não são observados. Dado o indivíduo $i$: $\\alpha_i \\mid \\mathbf Y_i \\sim N(m_i, v_i)$, com $v_i = (n_i/\\sigma^2 + 1/\\sigma^2_\\alpha)^{-1}$ e $m_i = \\frac{v_i}{\\sigma^2}\\sum_j(Y_{ij} - X_{ij}\\beta)$.",
   "enunciado": "O que o passo E do EM calcula?",
   "alternativas": {
    "A": "Os resíduos de MQ ignorando os interceptos $\\alpha_i$",
    "B": "Um sorteio de $\\alpha_i$ da condicional, como num Gibbs",
    "C": "A log-verossimilhança marginal, usada como passo E",
    "D": "Os novos valores de $\\beta$, $\\sigma^2$ e $\\sigma^2_\\alpha$ que maximizam a verossimilhança",
    "E": "$m_i = E[\\alpha_i\\mid\\mathbf Y_i]$ e $E[\\alpha_i^2\\mid\\mathbf Y_i] = m_i^2 + v_i$, com os parâmetros atuais"
   },
   "correta": "E",
   "explicacoes": {
    "A": "O passo E 'completa' os $\\alpha_i$, não os ignora.",
    "B": "O EM usa esperanças condicionais, não sorteios.",
    "C": "Ela é calculada só para monitorar a convergência; o passo E calcula $m_i$ e $m_i^2 + v_i$.",
    "D": "Atualizar os parâmetros é o passo M."
   },
   "comentario": "$\\alpha_i\\mid\\mathbf Y_i \\sim N(m_i, v_i)$ com $v_i = (n_i/\\sigma^2 + 1/\\sigma^2_\\alpha)^{-1}$ e $m_i = \\frac{v_i}{\\sigma^2}\\sum_j r_{ij}$ (normal-normal conjugado)."
  },
  {
   "id": "L2-09",
   "unidade": "L2",
   "topico": "Ex. 5 — EM intercepto aleatório",
   "fonte": "Listas B, Ex. 5",
   "contexto": "**Lista 2, Ex. 5.** Modelo $Y_{ij} = \\alpha_i + X_{ij}\\beta + \\epsilon_{ij}$, simulado com 50 indivíduos × 6 observações, $\\beta = 2$, $\\sigma^2 = 1$ e $\\sigma^2_\\alpha = 2{,}25$. O EM convergiu em 38 iterações, com log-verossimilhança monótona. Estimativas: $\\hat\\beta = 2{,}017$, $\\hat\\sigma^2 = 1{,}10$ e $\\hat\\sigma^2_\\alpha = 1{,}60$. A variância amostral dos 50 interceptos efetivamente sorteados foi 1,648.",
   "enunciado": "Qual é a principal explicação para $\\hat\\sigma^2_\\alpha$ ter ficado abaixo de 2,25?",
   "alternativas": {
    "A": "O passo M usa $m_i^2$ sem somar $v_i$, o que subestima $\\sigma^2_\\alpha$",
    "B": "O EM superestima a variância residual e compensa na variância do intercepto",
    "C": "O EM não convergiu, pois a log-verossimilhança diminuiu no fim",
    "D": "Os 50 interceptos sorteados têm variância 1,648, menor que 2,25",
    "E": "$\\beta$ foi mal estimado e o erro passou para $\\sigma^2_\\alpha$"
   },
   "correta": "D",
   "explicacoes": {
    "A": "O passo M usa $\\frac{1}{n}\\sum_i(m_i^2 + v_i)$, incluindo a incerteza $v_i$.",
    "B": "$\\hat\\sigma^2 = 1{,}10$ está perto de 1; a explicação é a amostra de interceptos.",
    "C": "A log-verossimilhança é monótona e o algoritmo convergiu em 38 iterações.",
    "E": "$\\hat\\beta = 2{,}017$, muito perto de 2."
   },
   "comentario": "A variância de um componente aleatório é estimada com pouca precisão quando há poucos grupos; as $m_i$ mostram o 'encolhimento' em direção a 0."
  },
  {
   "id": "PV-01",
   "unidade": "PV",
   "topico": "P1 Ex. 1 — método delta",
   "fonte": "Listas D.1, Ex. 1",
   "contexto": "**P1 (2025), Ex. 1.** $X \\sim$ Poisson($\\lambda$); quer-se um IC para $P(X = 0) = e^{-\\lambda}$. O EMV é $\\hat\\lambda = \\bar X \\approx N(\\lambda, \\lambda/n)$. Com $g(\\lambda) = e^{-\\lambda}$, o método delta dá $e^{-\\hat\\lambda} \\approx N(e^{-\\lambda},\\ e^{-2\\lambda}\\lambda/n)$. Na amostra: $\\hat\\lambda = 1{,}5$ e $n = 50$.",
   "enunciado": "Qual é o EP de $e^{-\\hat\\lambda}$?",
   "alternativas": {
    "A": "0,0015",
    "B": "0,0067",
    "C": "0,2733",
    "D": "0,0386",
    "E": "0,1732"
   },
   "correta": "D",
   "explicacoes": {
    "A": "0,0015 é a variância $e^{-3}\\cdot 1{,}5/50$; o EP é a raiz.",
    "B": "$e^{-1{,}5}\\cdot 1{,}5/50$: esqueceu a raiz de $\\hat\\lambda/n$.",
    "C": "$e^{-1{,}5}\\sqrt{1{,}5}$: esqueceu de dividir por $n$.",
    "E": "$\\sqrt{1{,}5/50} = 0{,}1732$ é o EP de $\\hat\\lambda$; falta multiplicar por $|g'(\\hat\\lambda)| = e^{-1{,}5}$."
   },
   "comentario": "EP $= e^{-\\hat\\lambda}\\sqrt{\\hat\\lambda/n} = 0{,}2231 \\times 0{,}1732 = 0{,}0386$, e o IC 95% é $\\approx [0{,}147;\\ 0{,}299]$."
  },
  {
   "id": "PV-02",
   "unidade": "PV",
   "topico": "P1 Ex. 1 — método delta",
   "fonte": "Listas D.1, Ex. 1",
   "contexto": "**P1 (2025), Ex. 1.** IC assintótico de 95% para $P(X = 0)$, $X \\sim$ Poisson($\\lambda$): $e^{-\\hat\\lambda} \\pm 1{,}96\\,e^{-\\hat\\lambda}\\sqrt{\\hat\\lambda/n}$. Cobertura simulada com $\\lambda = 1{,}5$: 0,898 ($n = 5$), 0,939 ($n = 20$), 0,941 ($n = 50$) e 0,948 ($n = 200$).",
   "enunciado": "Quando esse IC é adequado?",
   "alternativas": {
    "A": "Para qualquer $n$, pois a Poisson é discreta e o IC é exato",
    "B": "Quando $g'(\\lambda) = 0$, o que dispensa a expansão de Taylor",
    "C": "Só quando $\\lambda$ está perto de 0, pois $P(X = 0)$ é grande",
    "D": "Só com amostras pequenas, para que a assimetria da Poisson apareça",
    "E": "Com $n$ grande e $\\lambda$ não muito pequeno"
   },
   "correta": "E",
   "explicacoes": {
    "A": "O IC é assintótico; a cobertura com $n = 5$ foi de 0,898.",
    "B": "$g'(\\lambda) = -e^{-\\lambda} \\ne 0$; com $g' = 0$ seria preciso o delta de 2ª ordem.",
    "C": "Com $\\hat\\lambda$ perto de 0 o EP estimado vai a zero e o IC fica estreito demais.",
    "D": "É o contrário: com $n$ pequeno a cobertura piora."
   },
   "comentario": "Cobertura simulada com $\\lambda = 1{,}5$: 0,898 ($n = 5$), 0,939 ($n = 20$), 0,941 ($n = 50$), 0,948 ($n = 200$)."
  },
  {
   "id": "PV-03",
   "unidade": "PV",
   "topico": "P1 Ex. 2 — valor inicial",
   "fonte": "Listas D.1, Ex. 2",
   "contexto": "",
   "enunciado": "Na P1, quais são as desvantagens de um valor inicial muito longe do verdadeiro no escore de Fisher?",
   "alternativas": {
    "A": "Convergência lenta, saída do espaço paramétrico, divergência ou máximo local",
    "B": "Só o aumento do número de iterações, pois $I(\\theta)$ é sempre positiva",
    "C": "A informação de Fisher deixa de existir, e o método vira Newton-Raphson",
    "D": "Nenhuma: o escore de Fisher sempre chega ao EMV e só gasta mais iterações para isso",
    "E": "O EMV obtido passa a ser viciado, mesmo quando o algoritmo converge para ele"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Além de mais iterações, o algoritmo pode divergir, oscilar ou sair do espaço paramétrico.",
    "C": "A informação pode ficar mal condicionada, mas o método não vira Newton-Raphson.",
    "D": "No resumo, partir de $\\alpha_0 = 10$ levou a $\\alpha = -17{,}5$, fora do espaço paramétrico.",
    "E": "Se converge para o EMV, o resultado é o mesmo, com as mesmas propriedades."
   },
   "comentario": "A informação também pode ficar mal condicionada ou singular. Um bom chute (como o método dos momentos) e proteções evitam esses problemas."
  },
  {
   "id": "PV-04",
   "unidade": "PV",
   "topico": "P1 Ex. 3 — paquímetros",
   "fonte": "Listas D.1, Ex. 3",
   "contexto": "**P1 (2025), Ex. 3 — paquímetros.** A cabeça de 18 recrutas foi medida com um paquímetro de papelão e com um de metal. Diferença média observada (papelão − metal): $\\bar d_{obs} = 1{,}61$. Dois processamentos: (1) reamostrar com reposição as medidas de papelão e as de metal separadamente, gerando o IC percentil de 95% $[-2{,}39;\\ 5{,}22]$ para a diferença de médias; (2) trocar aleatoriamente as duas medidas dentro de cada recruta, com quantis 2,5% e 97,5% de $\\bar d$ iguais a $-1{,}17$ e $1{,}17$.",
   "enunciado": "Qual dos dois processamentos é o correto?",
   "alternativas": {
    "A": "O 1º, pois seu IC largo protege contra o erro tipo I",
    "B": "O 2º, uma permutação pareada que respeita o pareamento; ele rejeita $H_0$",
    "C": "O 1º, pois o bootstrap faz menos suposições que a permutação",
    "D": "O 2º, um bootstrap das diferenças; ele não rejeita $H_0$",
    "E": "Os dois são equivalentes e levam à mesma conclusão"
   },
   "correta": "B",
   "explicacoes": {
    "A": "O IC é largo por ignorar o pareamento, não por boa propriedade; o teste perde poder.",
    "C": "Ele trata amostras dependentes como independentes, inflando a variância com a variação entre cabeças.",
    "D": "Trocar as medidas dentro de cada recruta é permutação; e 1,61 > 1,17, então rejeita.",
    "E": "O 1º não rejeita (IC contém 0); o 2º rejeita."
   },
   "comentario": "Sob $H_0$, trocar as duas medidas do mesmo recruta é legítimo (intercambiabilidade). Alternativa: bootstrap das diferenças."
  },
  {
   "id": "PV-05",
   "unidade": "PV",
   "topico": "P1 Ex. 3 — paquímetros",
   "fonte": "Listas D.1, Ex. 3",
   "contexto": "**P1 (2025), Ex. 3 — paquímetros.** A cabeça de 18 recrutas (medidas de cerca de 145 a 165) foi medida com um paquímetro de papelão e com um de metal. O boxplot das diferenças papelão − metal fica quase todo acima de 0 (mediana ≈ 1,3), mas os boxplots das duas medidas, lado a lado, se sobrepõem quase totalmente.",
   "enunciado": "Por que os boxplots marginais se sobrepõem?",
   "alternativas": {
    "A": "Porque os dois paquímetros medem exatamente o mesmo valor em média",
    "B": "Porque há valores atípicos nas medidas de metal",
    "C": "A variação entre recrutas é muito maior que a diferença entre paquímetros",
    "D": "Porque os dados das diferenças não são normais",
    "E": "Porque o boxplot das diferenças usa uma escala diferente da dos boxplots marginais"
   },
   "correta": "C",
   "explicacoes": {
    "A": "O boxplot das diferenças (mediana ≈ 1,3) mostra que o papelão tende a medir mais.",
    "B": "Não é esse o motivo apontado; com dados pareados, a informação está nas diferenças.",
    "D": "A sobreposição vem da variação entre recrutas, não da normalidade.",
    "E": "A escala não explica; a variação entre cabeças domina os boxplots marginais."
   },
   "comentario": "Por isso o teste $t$ para amostras independentes é inadequado; o $t$ pareado exigiria normalidade das diferenças, duvidosa com $n = 18$."
  },
  {
   "id": "PV-06",
   "unidade": "PV",
   "topico": "P2 Ex. 1 — Beta(2, 2)",
   "fonte": "Listas D.2, Ex. 1",
   "contexto": "**P2 (2025), Ex. 1.** Alvo: Beta(2, 2), com $\\pi(x) \\propto x(1-x)$ em (0, 1), média 0,5 e desvio-padrão 0,224. Algoritmo 1: MH com proposta independente $N(0{,}5;\\ 0{,}01)$ (dp 0,1). Algoritmo 2: passeio aleatório com perturbação $N(0;\\ 0{,}25)$ (dp 0,5). 10.000 iterações cada.",
   "enunciado": "A proposta do algoritmo 1 é adequada?",
   "alternativas": {
    "A": "Sim: a taxa de aceitação de ~50% mostra que a proposta é boa",
    "B": "Não, porque sua variância (0,01) é maior que a do alvo (0,05)",
    "C": "Não: é concentrada demais e nem respeita o suporte (0, 1)",
    "D": "Não, porque propostas independentes nunca podem ser usadas para a Beta",
    "E": "Sim: está centrada na média do alvo, que é o que importa"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Alta aceitação não garante bom mixing; o ESS foi muito menor que o do passeio aleatório.",
    "B": "É o contrário: 0,01 é menor que 0,05; o problema é ser concentrada demais.",
    "D": "Propostas independentes podem ser usadas; a Uniforme(0, 1) ou a própria Beta seriam boas.",
    "E": "Para uma proposta independente, importa cobrir o suporte com caudas pelo menos tão pesadas quanto as do alvo."
   },
   "comentario": "Valores fora de (0, 1) são propostos (raramente) e sempre rejeitados."
  },
  {
   "id": "PV-07",
   "unidade": "PV",
   "topico": "P2 Ex. 1 — Beta(2, 2)",
   "fonte": "Listas D.2, Ex. 1",
   "contexto": "**P2 (2025), Ex. 1.** Alvo: Beta(2, 2), $\\pi(x) = 6x(1-x)$ em (0, 1). Algoritmo 1: MH com proposta independente $N(0{,}5;\\ 0{,}01)$. Algoritmo 2: passeio aleatório $x' = x + \\varepsilon$, com $\\varepsilon \\sim N(0;\\ 0{,}25)$. A cadeia começa em 0,5.",
   "enunciado": "Qual é a probabilidade de aceitação $\\alpha(x, x')$ do algoritmo 2?",
   "alternativas": {
    "A": "$\\min\\left\\{1,\\ \\dfrac{x'(1-x')}{x(1-x)}\\right\\}$, e $\\alpha = 0$ se $x' \\notin (0, 1)$",
    "B": "$\\min\\left\\{1,\\ \\dfrac{6\\,x'(1-x')}{x(1-x)}\\right\\}$",
    "C": "$\\min\\left\\{1,\\ \\dfrac{x'(1-x')\\,e^{-(x-0{,}5)^2/0{,}02}}{x(1-x)\\,e^{-(x'-0{,}5)^2/0{,}02}}\\right\\}$",
    "D": "$\\dfrac{x'(1-x')}{x(1-x)}$, sem o mínimo",
    "E": "$\\min\\left\\{1,\\ \\dfrac{x(1-x)}{x'(1-x')}\\right\\}$"
   },
   "correta": "A",
   "explicacoes": {
    "B": "A constante 6 aparece em cima e embaixo e se cancela; aqui foi mantida só no numerador.",
    "C": "Essa é a do algoritmo 1 (proposta independente); no passeio aleatório a proposta é simétrica e se cancela.",
    "D": "Sem o $\\min$, o valor pode passar de 1 e não seria uma probabilidade.",
    "E": "A razão está invertida: o valor proposto $x'$ vai no numerador."
   },
   "comentario": "Com $\\pi(x) \\propto x(1-x)$ em (0, 1), a constante $\\Gamma(4)/\\Gamma(2)^2 = 6$ se cancela. Como a cadeia começa em (0, 1), o denominador nunca é zero."
  },
  {
   "id": "PV-08",
   "unidade": "PV",
   "topico": "P2 Ex. 1 — Beta(2, 2)",
   "fonte": "Listas D.2, Ex. 1",
   "contexto": "**P2 (2025), Ex. 1 — Tabela 1.** Alvo Beta(2, 2), 10.000 iterações. Algoritmo 1 (MH independente, $N(0{,}5;\\ 0{,}01)$): aceitação 50,9%, autocorrelação lag 5 = 0,60, ESS 311, Geweke $|z| < 1{,}96$. Algoritmo 2 (passeio aleatório, $N(0;\\ 0{,}25)$): aceitação 49,6%, autocorrelação lag 5 = 0,09, ESS 2367, Geweke $|z| < 1{,}96$.",
   "enunciado": "Qual algoritmo é o mais eficiente e por quê?",
   "alternativas": {
    "A": "São equivalentes, pois as taxas de aceitação e os resultados do Geweke são quase iguais",
    "B": "O 1º, pois sua taxa de aceitação (50,9%) é um pouco maior que a do 2º (49,6%)",
    "C": "O 2º, porque só ele convergiu segundo o Geweke",
    "D": "Nenhum, pois o Geweke mostra que os dois não convergiram",
    "E": "O 2º: ESS 7,6 vezes maior; a diferença é de mixing, não de convergência"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Autocorrelação de lag 5 de 0,60 × 0,09 e ESS de 311 × 2367 mostram que não são.",
    "B": "Taxa de aceitação parecida não diz nada sobre eficiência; o ESS do 1º é muito menor.",
    "C": "Os dois passaram no Geweke; a vantagem do 2º é a eficiência.",
    "D": "$|z| < 1{,}96$ nos dois: o Geweke não acusa falta de convergência."
   },
   "comentario": "Mesmo número de iterações, informação efetiva muito diferente: é isso que o ESS mede."
  },
  {
   "id": "PV-09",
   "unidade": "PV",
   "topico": "P2 Ex. 1 — Beta(2, 2)",
   "fonte": "Listas D.2, Ex. 1",
   "contexto": "**P2 (2025), Ex. 1.** Alvo Beta(2, 2) em (0, 1) (dp 0,224). Algoritmo 1: MH com proposta independente $N(0{,}5;\\ 0{,}01)$, estreita (dp 0,1) e centrada em 0,5. Resultado: aceitação de 50,9%, mas autocorrelação de lag 5 = 0,60 e ESS de só 311 em 10.000 iterações.",
   "enunciado": "Por que a autocorrelação é alta, se a aceitação também é?",
   "alternativas": {
    "A": "A proposta é larga demais e quase todos os valores caem fora de (0, 1)",
    "B": "Nas caudas, a razão para voltar ao centro é pequena e a cadeia fica presa",
    "C": "A cadeia é periódica e alterna entre dois valores",
    "D": "O passeio aleatório sempre gera autocorrelação alta quando aceita muito",
    "E": "A falta de burn-in faz os primeiros valores repetirem o valor inicial 0,5"
   },
   "correta": "B",
   "explicacoes": {
    "A": "A proposta é estreita (dp 0,1) e centrada em 0,5; valores fora de (0, 1) são raros.",
    "C": "Não há periodicidade; a dependência vem de a cadeia ficar parada nas caudas.",
    "D": "O algoritmo 1 é MH independente, não passeio aleatório.",
    "E": "O problema persiste ao longo da cadeia; não é efeito do início."
   },
   "comentario": "Melhorias: proposta independente mais dispersa e com o suporte certo (Uniforme(0, 1), Beta(2, 2), normal com variância ≥ 0,05), ou passeio aleatório calibrado, além de burn-in e saltos."
  },
  {
   "id": "PV-10",
   "unidade": "PV",
   "topico": "P2 Ex. 1 — Beta(2, 2)",
   "fonte": "Listas D.2, Ex. 1",
   "contexto": "**P2 (2025), Ex. 1.** Alvo Beta(2, 2). Dois algoritmos com 10.000 iterações cada, ambos com Geweke $|z| < 1{,}96$; ESS de 311 (MH independente $N(0{,}5;\\ 0{,}01)$) e 2367 (passeio aleatório $N(0;\\ 0{,}25)$). Nenhum burn-in ou salto foi aplicado.",
   "enunciado": "As 10.000 iterações de cada algoritmo já podem ser usadas como amostra da Beta(2, 2)?",
   "alternativas": {
    "A": "Sim, pois o Geweke não acusou problema em nenhum dos dois",
    "B": "Não, pois MCMC só serve para distribuições multivariadas",
    "C": "Não, é preciso aumentar a variância da proposta até a aceitação passar de 90%",
    "D": "Ainda não: faltam burn-in, saltos e nova checagem dos diagnósticos",
    "E": "Sim, desde que se use só o algoritmo com maior taxa de aceitação"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Um diagnóstico isolado não basta; as amostras são dependentes (ESS ≪ 10.000).",
    "B": "M e MH servem também para alvos univariados, como a Beta(2, 2).",
    "C": "Aceitação muito alta indica passos pequenos e mau mixing.",
    "E": "A taxa de aceitação não substitui burn-in, saltos e diagnósticos."
   },
   "comentario": "Para o algoritmo 1, o mais indicado seria trocar a proposta. Idealmente, usar também Gelman-Rubin com várias cadeias."
  },
  {
   "id": "PV-11",
   "unidade": "PV",
   "topico": "P2 Ex. 3 — contínuo × discreto",
   "fonte": "Listas D.2, Ex. 3",
   "contexto": "",
   "enunciado": "Segundo a resolução da P2, por que Metropolis e MH são mais usados para distribuições contínuas?",
   "alternativas": {
    "A": "Porque a taxa de aceitação é sempre maior no contínuo do que no discreto",
    "B": "Porque no contínuo os valores simulados são independentes",
    "C": "Porque M e MH não funcionam para distribuições discretas, só para densidades contínuas",
    "D": "Porque no discreto não existe matriz de transição",
    "E": "No contínuo a constante é uma integral intratável, e M/MH dispensam a constante"
   },
   "correta": "E",
   "explicacoes": {
    "A": "A aceitação depende da proposta; no contínuo pode ser minúscula (Uniforme(0, 100): 0,006).",
    "B": "Em qualquer caso as cadeias geram valores dependentes.",
    "C": "Funcionam: o material simula uma Binomial(10; 0,2) com Metropolis.",
    "D": "No caso discreto a cadeia tem matriz de transição, como no exemplo da binomial."
   },
   "comentario": "Para distribuições discretas usuais há métodos exatos e simples (inversão, tabelas, aceitação-rejeição), e a constante é uma soma muitas vezes calculável."
  },
  {
   "id": "PV-12",
   "unidade": "PV",
   "topico": "P2 Ex. 4 — verdadeiro ou falso",
   "fonte": "Listas D.2, Ex. 4",
   "contexto": "",
   "enunciado": "Considere a afirmação (P2, Ex. 4): 'O ESS sempre fica entre 1 e o número de iterações $m$'. O que diz a resolução?",
   "alternativas": {
    "A": "Concordo: o ESS é o número de valores independentes, logo está entre 1 e $m$",
    "B": "Discordo: o ESS é sempre menor que 1 em cadeias de Markov",
    "C": "Concordo: autocorrelações negativas são impossíveis em MCMC",
    "D": "Discordo: o ESS pode ficar abaixo de 1 ou acima de $m$",
    "E": "Discordo: o ESS é sempre exatamente igual a $m$ após o burn-in"
   },
   "correta": "D",
   "explicacoes": {
    "A": "Pela fórmula $m/(1 + 2\\sum_k\\rho_k)$, o denominador pode ser maior que $m$ ou menor que 1.",
    "B": "Valores típicos ficam entre 1 e $m$ (ex.: 1613 em 9901); abaixo de 1 só com autocorrelação muito alta.",
    "C": "Elas são possíveis (cadeias antitéticas) e fazem o ESS superar $m$.",
    "E": "O burn-in não remove a autocorrelação; o ESS costuma ser menor que $m$."
   },
   "comentario": "$ESS = m/(1 + 2\\sum_k\\rho_k)$; o ESS só fica entre 1 e $m$ em situações 'típicas'."
  },
  {
   "id": "PV-13",
   "unidade": "PV",
   "topico": "P2 Ex. 4 — verdadeiro ou falso",
   "fonte": "Listas D.2, Ex. 4",
   "contexto": "",
   "enunciado": "Considere a afirmação (P2, Ex. 4): 'O Gibbs é sempre eficiente'. Qual é a resposta da resolução?",
   "alternativas": {
    "A": "Concordo: como aceita sempre, ele é o algoritmo mais eficiente em qualquer caso",
    "B": "Discordo: exige $p \\ge 2$ e condicionais fáceis, e sofre com alta correlação",
    "C": "Concordo, desde que se use só para distribuições univariadas",
    "D": "Discordo: o Gibbs nunca converge quando as condicionais são normais",
    "E": "Discordo: o Gibbs precisa da distribuição conjunta normalizada em cada passo"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Aceitar sempre não garante eficiência; com $\\rho = 0{,}99$ a autocorrelação foi 0,977.",
    "C": "Para alvo univariado não há condicionais completas; o Gibbs não se aplica.",
    "D": "Converge: o exemplo da normal bivariada recupera a correlação (0,989).",
    "E": "Uma vantagem do Gibbs é justamente não precisar da conjunta, só das condicionais."
   },
   "comentario": "Quando as componentes são muito correlacionadas, convém atualizar em bloco ou reparametrizar."
  },
  {
   "id": "PV-14",
   "unidade": "PV",
   "topico": "P2 Ex. 4 — verdadeiro ou falso",
   "fonte": "Listas D.2, Ex. 4",
   "contexto": "",
   "enunciado": "Considere a afirmação (P2, Ex. 4): 'Uma proposta independente é sempre mais eficiente que o passeio aleatório'. O que diz a resolução?",
   "alternativas": {
    "A": "Discordo: propostas independentes não convergem para o alvo",
    "B": "Discordo: o passeio aleatório não precisa de nenhum ajuste",
    "C": "Discordo: só é eficiente se for parecida com o alvo",
    "D": "Concordo: como não depende do valor atual, gera valores independentes",
    "E": "Concordo: a proposta independente sempre tem a maior taxa de aceitação"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Convergem em teoria; o problema é a eficiência quando a proposta é ruim.",
    "B": "O passeio aleatório precisa calibrar a variância; por isso é robusto, mas não automático.",
    "D": "A aceitação depende do valor atual; a cadeia continua dependente.",
    "E": "A Uniforme(0, 100) teve aceitação de 0,006."
   },
   "comentario": "Propostas independentes ruins geram aceitação baixa ou cadeias presas (Uniforme(0, 100) da aula, algoritmo 1 da P2)."
  },
  {
   "id": "PV-15",
   "unidade": "PV",
   "topico": "P2 Ex. 2 — EM",
   "fonte": "Listas D.2, Ex. 2",
   "contexto": "**P2 (2025), Ex. 2.** Modelo de intercepto aleatório: $Y_{ij} = \\alpha_i + X_{ij}\\beta + \\epsilon_{ij}$, com $\\epsilon_{ij} \\sim N(0, \\sigma^2)$ e $\\alpha_i \\sim N(0, \\sigma^2_\\alpha)$, para o indivíduo $i$ e a medida $j$. Os pesquisadores registram $Y_{ij}$ e $X_{ij}$. As estimativas serão obtidas pelo algoritmo EM.",
   "enunciado": "Quais são as variáveis observadas, as faltantes e os parâmetros?",
   "alternativas": {
    "A": "Observadas: $Y_{ij}$ e $X_{ij}$; faltantes: $\\alpha_i$; parâmetros: $\\beta$, $\\sigma^2$, $\\sigma^2_\\alpha$",
    "B": "Observadas: $X_{ij}$; faltantes: $Y_{ij}$; parâmetros: $\\beta$, $\\sigma^2$",
    "C": "Observadas: $Y_{ij}$; faltantes: $X_{ij}$; parâmetros: $\\alpha_i$ e $\\beta$",
    "D": "Observadas: $Y_{ij}$ e $X_{ij}$; faltantes: $\\beta$; parâmetros: $\\alpha_i$",
    "E": "Observadas: $Y_{ij}$ e $\\alpha_i$; faltantes: $\\epsilon_{ij}$; parâmetros: $\\beta$"
   },
   "correta": "A",
   "explicacoes": {
    "B": "$Y_{ij}$ é observado, e $\\sigma^2_\\alpha$ também é parâmetro.",
    "C": "$X_{ij}$ é observado; $\\alpha_i$ é latente, não parâmetro.",
    "D": "$\\beta$ é parâmetro e $\\alpha_i$ é latente; os papéis estão trocados.",
    "E": "Os $\\alpha_i$ não são observados; os erros não são o 'dado faltante' do EM."
   },
   "comentario": "O EM obtém EMV quando há dados faltantes ou variáveis latentes, trocando uma maximização difícil por iterações de dois passos simples."
  },
  {
   "id": "L3-01",
   "unidade": "L3",
   "topico": "Ex. 1 — simulação em blocos",
   "fonte": "Listas C, Ex. 1",
   "contexto": "**Lista 3, Ex. 1.** Alvo: a mistura vista em sala, $0{,}7\\,N_2((4, 5),\\ \\rho = 0{,}7) + 0{,}3\\,N_2((0{,}7;\\ 3{,}5),\\ \\rho = -0{,}7)$, com variâncias 1. Compara-se o passeio aleatório **sem blocos** (propõe $\\mathbf x' = \\mathbf x + N(\\mathbf 0, vI)$ de uma vez) com o passeio **em blocos**, em que cada iteração propõe só $x_1$ e depois só $x_2$. A coordenada que não está sendo proposta é copiada do valor atual.",
   "enunciado": "Como é feito cada sub-passo da versão em blocos, e por que ela continua sendo um algoritmo de Metropolis?",
   "alternativas": {
    "A": "Perturba-se só uma coordenada com uma normal simétrica e aceita-se com $\\min\\{1,\\ \\pi(\\mathbf x')/\\pi(\\mathbf x)\\}$",
    "B": "Sorteia-se cada coordenada da sua condicional completa e aceita-se sempre, como no Gibbs",
    "C": "Perturba-se uma coordenada, mas a razão precisa incluir $q$, porque a proposta deixa de ser simétrica",
    "D": "Propõe-se uma coordenada de uma Uniforme sobre todo o suporte, como numa cadeia independente",
    "E": "Propõe-se o vetor inteiro e decide-se a aceitação de cada coordenada separadamente"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Isso seria o Gibbs, que exige condicionais completas fáceis; a resolução propõe por passeio aleatório e aceita ou rejeita.",
    "C": "Mudar uma coordenada com $N(0, v)$ continua sendo uma proposta simétrica; $q$ se cancela.",
    "D": "A proposta é uma perturbação em torno do valor atual (passeio aleatório), não uma cadeia independente.",
    "E": "Na versão em blocos só uma coordenada é proposta por vez; a outra é copiada do valor atual."
   },
   "comentario": "A razão compara $\\pi(x_1', x_2)$ com $\\pi(x_1, x_2)$ (e depois o mesmo para $x_2$). Como a perturbação é simétrica, é Metropolis."
  },
  {
   "id": "L3-02",
   "unidade": "L3",
   "topico": "Ex. 1 — simulação em blocos",
   "fonte": "Listas C, Ex. 1",
   "contexto": "**Lista 3, Ex. 1.** Alvo: a mistura vista em sala, $0{,}7\\,N_2((4, 5),\\ \\rho = 0{,}7) + 0{,}3\\,N_2((0{,}7;\\ 3{,}5),\\ \\rho = -0{,}7)$, com variâncias 1. Compara-se o passeio aleatório **sem blocos** (propõe $\\mathbf x' = \\mathbf x + N(\\mathbf 0, vI)$ de uma vez) com o passeio **em blocos**, em que cada iteração propõe só $x_1$ e depois só $x_2$. Com $v = 0{,}75$, 20.000 iterações e burn-in de 1000: aceitação 0,53 (sem blocos) × 0,67 (em blocos); autocorrelação lag 1 de $X_1$ 0,955 × 0,947; ESS de $X_1$ 334 × 333. Em blocos, cada iteração avalia $\\pi$ duas vezes; ESS por 1000 avaliações: 25,4 × 12,9.",
   "enunciado": "Qual esquema é mais eficiente neste alvo?",
   "alternativas": {
    "A": "Em blocos, porque a autocorrelação de lag 1 cai para perto de zero",
    "B": "São equivalentes em custo, pois os dois avaliam $\\pi$ uma vez por iteração",
    "C": "Sem blocos, porque a versão em blocos nunca chega a visitar o 2º modo",
    "D": "Sem blocos: mesmo ESS por iteração, pela metade do custo",
    "E": "Em blocos, porque a sua taxa de aceitação é maior (0,67 contra 0,53)"
   },
   "correta": "D",
   "explicacoes": {
    "A": "A autocorrelação quase não muda (0,947 × 0,955) e continua alta nos dois.",
    "B": "Em blocos há dois sub-passos por iteração, logo duas avaliações de $\\pi$.",
    "C": "Os dois esquemas passam a fração certa do tempo perto do 2º modo (≈ 0,29 a 0,33).",
    "E": "Aceitação maior não garante bom mixing; autocorrelação e ESS por iteração ficaram praticamente iguais."
   },
   "comentario": "O caminho em blocos anda em 'escadinha' paralela aos eixos, e os modos são alongados na diagonal ($\\rho = \\pm 0{,}7$); por isso a escadinha não explora melhor o alvo."
  },
  {
   "id": "L3-03",
   "unidade": "L3",
   "topico": "Ex. 1 — simulação em blocos",
   "fonte": "Listas C, Ex. 1",
   "contexto": "**Lista 3, Ex. 1.** Na mistura bivariada vista em sala, o passeio aleatório em blocos (uma coordenada por vez) teve o mesmo ESS por iteração que o passeio sem blocos, mas custou o dobro de avaliações da densidade.",
   "enunciado": "Segundo a resolução, em que situação a simulação em blocos compensa?",
   "alternativas": {
    "A": "Quando se quer reduzir o número de avaliações da densidade por iteração",
    "B": "Só quando o alvo é univariado, já que aí só existe um bloco",
    "C": "Em alvos bidimensionais com modos alongados na diagonal, como esta mistura",
    "D": "Sempre que a taxa de aceitação do passeio sem blocos passar de 0,44",
    "E": "Em alta dimensão, ou quando os blocos têm condicionais fáceis de simular"
   },
   "correta": "E",
   "explicacoes": {
    "A": "Em blocos o número de avaliações por iteração aumenta (uma por bloco).",
    "B": "Com uma só componente não há o que dividir em blocos.",
    "C": "Foi justamente nesse caso que os blocos não trouxeram ganho.",
    "D": "A recomendação é o contrário: blocos ajudam quando propor o vetor inteiro dá aceitação muito baixa."
   },
   "comentario": "Em alta dimensão, propor o vetor inteiro de uma vez leva a aceitação muito baixa. No extremo (uma componente por vez, com condicionais conhecidas), chega-se ao Gibbs."
  },
  {
   "id": "L3-04",
   "unidade": "L3",
   "topico": "Ex. 2 — Metropolis × MH (Gama)",
   "fonte": "Listas C, Ex. 2",
   "contexto": "**Lista 3, Ex. 2.** Alvo: Gama(forma 3, taxa 2), com média 1,5 e variância 0,75, escrito como $\\pi(x) \\propto x^2 e^{-2x}$, $x > 0$. Metropolis com passeio aleatório $x' = x + N(0, \\sigma^2)$, 10.000 iterações, burn-in de 500. Resultados: $\\sigma = 0{,}1$: aceitação 0,952 e ESS 17; $\\sigma = 0{,}5$: 0,796 e 545; $\\sigma = 1{,}5$: 0,494 e 1443; $\\sigma = 5$: 0,188 e 1002.",
   "enunciado": "Qual $\\sigma$ é o mais indicado e por quê?",
   "alternativas": {
    "A": "$\\sigma = 5$, porque passos grandes exploram melhor a cauda do alvo",
    "B": "Tanto faz, pois todos os valores de $\\sigma$ convergem para a Gama",
    "C": "$\\sigma = 1{,}5$: aceitação perto de 0,44 e maior ESS",
    "D": "$\\sigma = 0{,}1$, porque é o que tem a maior taxa de aceitação",
    "E": "$\\sigma = 0{,}5$, por ser um meio-termo entre aceitar muito e andar muito"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Com passos grandes a maioria das propostas é rejeitada (aceitação 0,19), e o ESS cai para 1002.",
    "B": "Em teoria todos convergem, mas a eficiência muda muito: o ESS vai de 17 a 1443.",
    "D": "Aceitação alta com passos minúsculos significa que a cadeia anda pouco: ESS de só 17.",
    "E": "O critério é o ESS (e a aceitação perto de 0,44): $\\sigma = 0{,}5$ deu ESS 545, bem menor que 1443."
   },
   "comentario": "É o compromisso da Unidade 06: variância pequena aceita muito e anda pouco; variância grande anda muito e rejeita muito. A taxa ≈ 0,44 é a recomendada no caso univariado."
  },
  {
   "id": "L3-05",
   "unidade": "L3",
   "topico": "Ex. 2 — Metropolis × MH (Gama)",
   "fonte": "Listas C, Ex. 2",
   "contexto": "**Lista 3, Ex. 2.** Alvo: Gama(forma 3, taxa 2), com média 1,5 e variância 0,75, escrito como $\\pi(x) \\propto x^2 e^{-2x}$, $x > 0$. Para o MH, escolheu-se uma proposta **independente** Exponencial com média 2, $q(x) = \\tfrac12 e^{-x/2}$, aceitando com $\\min\\left\\{1,\\ \\frac{\\pi(x')\\,q(x)}{\\pi(x)\\,q(x')}\\right\\}$.",
   "enunciado": "Por que essa proposta é adequada para esse alvo?",
   "alternativas": {
    "A": "Tem cauda mais leve que a do alvo, o que evita propor valores grandes demais",
    "B": "Tem o mesmo suporte do alvo e cauda $e^{-x/2}$, mais pesada que a do alvo ($e^{-2x}$)",
    "C": "Dispensa a razão $\\pi(x')/\\pi(x)$, pois a proposta já é a Gama",
    "D": "Tem exatamente a mesma média do alvo, 1,5",
    "E": "É simétrica, então os termos de $q$ se cancelam na razão de aceitação"
   },
   "correta": "B",
   "explicacoes": {
    "A": "$e^{-x/2}$ decai mais devagar que $e^{-2x}$: a cauda da proposta é mais pesada, como se recomenda.",
    "C": "A proposta é Exponencial, não Gama, e a razão do alvo continua necessária.",
    "D": "A proposta tem média 2; o que importa é cobrir o suporte com cauda pelo menos tão pesada quanto a do alvo.",
    "E": "Uma proposta independente não é simétrica em geral; por isso a razão inclui $q(x)/q(x')$."
   },
   "comentario": "Regra da Unidade 06: propostas independentes devem ser parecidas com o alvo e ter caudas pelo menos tão pesadas quanto as dele (o contrário do que ocorreu com a Gama(2, 2) para a qui-quadrado inversa)."
  },
  {
   "id": "L3-06",
   "unidade": "L3",
   "topico": "Ex. 2 — Metropolis × MH (Gama)",
   "fonte": "Listas C, Ex. 2",
   "contexto": "**Lista 3, Ex. 2.** Alvo: Gama(forma 3, taxa 2), com média 1,5 e variância 0,75, escrito como $\\pi(x) \\propto x^2 e^{-2x}$, $x > 0$. 4 cadeias de 10.000 iterações de cada método, partindo de 0,01; 1; 5 e 20. Metropolis ($\\sigma = 1{,}5$): $\\hat R = 1{,}001$, ACF lag 1 = 0,71, salto 9, ESS 1530, a cadeia que partiu de 20 levou 28 iterações para ficar abaixo de 5. MH (Exponencial, média 2): $\\hat R = 1$, ACF lag 1 = 0,29, salto 3, ESS 5252, 2 iterações. Os dois estimam média ≈ 1,5 e variância ≈ 0,73.",
   "enunciado": "Qual é a conclusão sobre os dois métodos?",
   "alternativas": {
    "A": "O MH independente é sempre mais eficiente que o passeio aleatório",
    "B": "O MH é ≈ 3,4 vezes mais eficiente aqui, mas isso depende de a proposta ser boa",
    "C": "O Metropolis é melhor, pois seu salto maior (9) gera uma amostra mais independente",
    "D": "O Metropolis é melhor, pois o seu $\\hat R$ ficou mais próximo de 1",
    "E": "São equivalentes, pois os dois estimam bem a média e a variância"
   },
   "correta": "B",
   "explicacoes": {
    "A": "Com uma proposta independente ruim (como a Uniforme(0, 100) da aula), o resultado se inverte.",
    "C": "Precisar de salto maior indica mais autocorrelação, ou seja, menos eficiência.",
    "D": "Os dois têm $\\hat R \\approx 1$; a diferença está na autocorrelação e no ESS.",
    "E": "Os dois acertam, mas com eficiência muito diferente: ESS de 5252 contra 1530."
   },
   "comentario": "Burn-in: ~50 iterações bastariam nos dois (usou-se 500 por folga). O MH chega à região do alvo quase de imediato porque a proposta independente não depende do ponto atual."
  },
  {
   "id": "L3-07",
   "unidade": "L3",
   "topico": "Ex. 3 — Gibbs (normal trivariada)",
   "fonte": "Listas C, Ex. 3",
   "contexto": "**Lista 3, Ex. 3.** Gibbs para a Normal trivariada com $\\boldsymbol\\mu = (-2, 0, 2)$, variâncias 1 e covariâncias $0{,}7$ ($X_1, X_2$), $-0{,}2$ ($X_1, X_3$) e $0{,}5$ ($X_2, X_3$). Autovalores de $\\Sigma$: 1,774; 1,188 e 0,038. Desvios-padrão condicionais: 0,327 ($X_1$), 0,289 ($X_2$) e 0,396 ($X_3$). Com 4 cadeias de 10.000 iterações: $\\hat R \\approx 1$ nas três componentes, autocorrelação lag 1 entre 0,83 e 0,91, ESS de 494 a 897 em 9900 valores.",
   "enunciado": "Por que esse Gibbs ficou tão autocorrelacionado?",
   "alternativas": {
    "A": "Faltou descartar o burn-in, e os valores iniciais inflam a autocorrelação",
    "B": "O Gibbs rejeita muitas propostas quando as componentes são correlacionadas",
    "C": "As cadeias não convergiram, como mostra o Gelman-Rubin",
    "D": "As condicionais completas da normal não são normais, e a aproximação gera dependência",
    "E": "Condicionais bem mais estreitas que as marginais: $\\Sigma$ é quase singular"
   },
   "correta": "E",
   "explicacoes": {
    "A": "As cadeias se encontram em ~12 iterações, e o burn-in de 100 já foi descartado.",
    "B": "O Gibbs aceita sempre; os passos são curtos porque cada condicional é estreita.",
    "C": "$\\hat R \\approx 1$ nas três componentes: houve convergência; o problema é de mixing.",
    "D": "As condicionais são exatamente normais; a dependência vem da forte correlação entre as componentes."
   },
   "comentario": "É o mesmo fenômeno da normal bivariada com $\\rho = 0{,}99$ do resumo. Atualizar em bloco ou reparametrizar ajudaria."
  },
  {
   "id": "L3-08",
   "unidade": "L3",
   "topico": "Ex. 3 — Gibbs (normal trivariada)",
   "fonte": "Listas C, Ex. 3",
   "contexto": "**Lista 3, Ex. 3.** Gibbs para a Normal trivariada com $\\boldsymbol\\mu = (-2, 0, 2)$, variâncias 1 e covariâncias $0{,}7$ ($X_1, X_2$), $-0{,}2$ ($X_1, X_3$) e $0{,}5$ ($X_2, X_3$). Autovalores de $\\Sigma$: 1,774; 1,188 e 0,038. Após burn-in de 100, a cadeia 1 tem 9900 valores, com ESS de 598, 494 e 897. O primeiro lag com $|\\text{ACF}| < 0{,}05$ é diferente para cada componente; com o salto adotado, a amostra final teve 381 valores e ESS de 314 a 381.",
   "enunciado": "Como o salto foi escolhido e o que ele produziu?",
   "alternativas": {
    "A": "Maior 1º lag com $|\\text{ACF}| < 0{,}05$ entre as componentes (26); sobram 381 valores",
    "B": "Igual ao burn-in (100), pois os dois servem para eliminar a dependência inicial",
    "C": "Escolheu-se o salto que faz o ESS final passar do ESS original",
    "D": "Escolheu-se o salto que elimina a correlação entre $X_1$, $X_2$ e $X_3$",
    "E": "O menor, entre as componentes, 1º lag com $|\\text{ACF}| < 0{,}05$, para preservar mais valores"
   },
   "correta": "A",
   "explicacoes": {
    "B": "Burn-in descarta o início da cadeia; o salto vem da ACF e foi 26.",
    "C": "O ESS final (314 a 381) é menor que o original (494 a 897); o salto só torna a amostra menos dependente.",
    "D": "A correlação entre componentes é parte do alvo e deve ser mantida (cov. estimada 0,652 para 0,7).",
    "E": "Com o menor lag, alguma componente ainda ficaria autocorrelacionada; usa-se o maior."
   },
   "comentario": "Médias (−2,02; 0,01; 2,03) e covariâncias estimadas ficaram próximas das verdadeiras."
  },
  {
   "id": "L3-09",
   "unidade": "L3",
   "topico": "Ex. 4 — Gibbs (multinomial)",
   "fonte": "Listas C, Ex. 4",
   "contexto": "**Lista 3, Ex. 4.** Gibbs para $(X_1, X_2, X_3, X_4) \\sim$ Multinomial($n = 100$; $p = (0{,}15;\\ 0{,}30;\\ 0{,}25;\\ 0{,}30)$). Como $X_1 + X_2 + X_3 + X_4 = 100$, a condicional de uma componente dadas as outras três é degenerada. Na resolução, atualizam-se $X_1$, $X_2$ e $X_3$, e faz-se $X_4 = 100 - X_1 - X_2 - X_3$.",
   "enunciado": "De qual distribuição se sorteia $X_i$, dados os outros dois componentes atualizados ($x_j$ e $x_k$)?",
   "alternativas": {
    "A": "Binomial$(100,\\ p_i)$",
    "B": "Da condicional dadas as outras três componentes, incluindo $X_4$",
    "C": "Binomial$\\left(100 - x_j - x_k,\\ \\frac{p_i}{p_i + p_4}\\right)$",
    "D": "Binomial$\\left(100 - x_j - x_k,\\ p_i\\right)$",
    "E": "Poisson$(100\\,p_i)$"
   },
   "correta": "C",
   "explicacoes": {
    "A": "Essa é a marginal de $X_i$; ela ignora os valores atuais das outras componentes.",
    "B": "Dadas as outras três, $X_i$ fica determinado pela soma 100 e a cadeia ficaria parada no valor inicial.",
    "D": "Os ensaios que sobram se dividem só entre as categorias $i$ e 4, então a probabilidade é renormalizada: $p_i/(p_i + p_4)$.",
    "E": "A soma fixa em 100 impõe uma distribuição binomial, não Poisson."
   },
   "comentario": "Dados $x_j$ e $x_k$, sobram $100 - x_j - x_k$ ensaios para as categorias $i$ e 4. Médias, variâncias e $\\text{Cov}(X_1, X_2) = -4{,}74$ (verdadeira −4,5) batem com a multinomial."
  },
  {
   "id": "L3-10",
   "unidade": "L3",
   "topico": "Ex. 4 — Gibbs (multinomial)",
   "fonte": "Listas C, Ex. 4",
   "contexto": "**Lista 3, Ex. 4.** Gibbs para $(X_1, X_2, X_3, X_4) \\sim$ Multinomial($n = 100$; $p = (0{,}15;\\ 0{,}30;\\ 0{,}25;\\ 0{,}30)$). Como $X_1 + X_2 + X_3 + X_4 = 100$, a condicional de uma componente dadas as outras três é degenerada. Com 4 cadeias de 10.000 iterações e burn-in de 100: $\\hat R = 1$ nas 4 componentes; autocorrelação lag 1 de 0,197; 0,296; 0,277 e −0,175 ($X_1$ a $X_4$); ESS de 6746; 5602; 6089 e 18.387 em $m = 9900$ valores.",
   "enunciado": "Como o ESS de $X_4$ pode passar de $m$?",
   "alternativas": {
    "A": "Como $X_4$ é calculado e não sorteado, conta em dobro no ESS",
    "B": "O burn-in de 100 removeu a dependência e dobrou o ESS",
    "C": "É um erro numérico do `coda`; o ESS nunca pode passar de $m$",
    "D": "A autocorrelação negativa de $X_4$ deixa $1 + 2\\sum_k\\rho_k$ menor que 1",
    "E": "O salto de 3 multiplicou o ESS de $X_4$ por 3"
   },
   "correta": "D",
   "explicacoes": {
    "A": "O ESS não conta sorteios; ele depende só das autocorrelações da série de $X_4$.",
    "B": "O burn-in não muda a autocorrelação ao longo da cadeia.",
    "C": "Pela fórmula $m/(1 + 2\\sum_k\\rho_k)$, com autocorrelações negativas o ESS pode superar $m$.",
    "E": "Esse ESS foi calculado antes dos saltos, nos 9900 valores."
   },
   "comentario": "É o caso discutido na P2 (Ex. 4): com autocorrelações negativas, o ESS pode passar de $m$; com positivas muito altas, pode ficar abaixo de 1."
  }
 ]
};
