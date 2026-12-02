/* =========================================================
   Revisão NP — lógica do site
   Dados: window.BANCO (questoes.js). Respostas salvas em localStorage.
   ========================================================= */
(function () {
  "use strict";

  const BANCO = window.BANCO;
  const QUESTOES = BANCO.questoes;
  const UNIDADES = BANCO.unidades;
  const LETRAS = ["A", "B", "C", "D", "E"];
  const CHAVE = "revisao-np-respostas-v1";

  // Nomes curtos para o menu
  const CURTO = {
    U0: "O que é Est. NP", U1: "Teste binomial", U2: "Teste do quantil",
    U3: "Wilcoxon e HL", U4: "Robustez e eficiência", U5: "Aderência",
    U6: "Normalidade", U7: "Testes pareados", U8: "Duas amostras",
    U9: "Variâncias", U10: "Kruskal-Wallis", U11: "Friedman e Cochran",
    U12: "Correlação", U13: "Densidades", L1: "Lista 1"
  };
  const rotuloUnidade = (id) => (id === "L1" ? "L1" : id.replace("U", "U"));

  // ---------- Estado ----------
  let respostas = carregar();
  const expandidas = {}; // id da questão -> letras com explicação aberta (não é salvo)
  const estado = { unidade: "todas", status: "todas", embaralhar: false, lista: [], idx: 0 };

  // ---------- Persistência (pode falhar em alguns contextos) ----------
  function carregar() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; }
  }
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(respostas)); } catch (e) { /* sem armazenamento */ }
  }

  // ---------- Utilidades ----------
  const $ = (s) => document.querySelector(s);
  function esc(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  // Markdown mínimo: `código` e **negrito**; fórmulas $...$ ficam para o KaTeX
  function fmt(t) {
    return esc(t)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }
  function mat(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [{ left: "$", right: "$", display: false }],
        throwOnError: false
      });
    }
  }
  function embaralhar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const situacao = (q) => {
    const r = respostas[q.id];
    if (!r || !r.resolvida && r.primeira === undefined) return "pendente";
    return r.acertou ? "certa" : "errada";
  };

  // ---------- Menu de unidades ----------
  function montarMenu() {
    const menu = $("#menu");
    const itens = [{ id: "todas", nome: "Todas as unidades" }].concat(
      UNIDADES.map((u) => ({ id: u.id, nome: rotuloUnidade(u.id) + " · " + CURTO[u.id] })));
    menu.innerHTML = itens.map((u) =>
      `<a href="#${u.id}" data-unidade="${u.id}"><span>${esc(u.nome)}</span><span class="menu-cont" data-cont="${u.id}"></span></a>`
    ).join("");

    // Setas ↑ ↓ (e ← → no celular) navegam entre os itens quando o foco está no menu
    menu.addEventListener("keydown", (ev) => {
      const links = [...menu.querySelectorAll("a")];
      const i = links.indexOf(document.activeElement);
      if (i < 0) return;
      let j = null;
      if (ev.key === "ArrowDown" || ev.key === "ArrowRight") j = Math.min(i + 1, links.length - 1);
      if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") j = Math.max(i - 1, 0);
      if (j !== null) { ev.preventDefault(); ev.stopPropagation(); links[j].focus(); }
    });
  }

  function atualizarMenu() {
    document.querySelectorAll("#menu a").forEach((a) => {
      a.setAttribute("aria-current", a.dataset.unidade === estado.unidade ? "true" : "false");
    });
    // no celular o menu é uma fileira horizontal: deixa o item ativo visível
    const ativo = document.querySelector('#menu a[aria-current="true"]');
    const menu = $("#menu");
    if (ativo && menu.scrollWidth > menu.clientWidth) {
      menu.scrollLeft = ativo.offsetLeft - menu.clientWidth / 2 + ativo.offsetWidth / 2;
    }
    const conta = (lista) => {
      const feitas = lista.filter((q) => situacao(q) !== "pendente").length;
      return [feitas, lista.length];
    };
    document.querySelectorAll("[data-cont]").forEach((el) => {
      const id = el.dataset.cont;
      const lista = id === "todas" ? QUESTOES : QUESTOES.filter((q) => q.unidade === id);
      const [f, n] = conta(lista);
      el.textContent = f + "/" + n;
      el.classList.toggle("completo", f === n);
    });
  }

  // ---------- Filtros ----------
  // "Ir para a questão": atalho que pula para uma questão da unidade,
  // sem filtrar a lista (assim Anterior/Próxima continuam navegando pela unidade toda).
  function montarTopicos() {
    const sel = $("#f-topico");
    const base = estado.unidade === "todas" ? QUESTOES : QUESTOES.filter((q) => q.unidade === estado.unidade);
    sel.innerHTML = base.map((q) =>
      `<option value="${q.id}">${q.id} · ${esc(q.topico)}</option>`).join("");
  }

  function irParaId(id) {
    let i = estado.lista.findIndex((q) => q.id === id);
    if (i < 0) {
      // a questão estava fora do filtro "Mostrar": volta para "Todas" e tenta de novo
      estado.status = "todas"; $("#f-status").value = "todas";
      recalcularLista(id);
      atualizarMenu(); renderPlacar();
      i = estado.lista.findIndex((q) => q.id === id);
    }
    irPara(i);
    // tira o foco do seletor para os atalhos de teclado (N, P, A–E) voltarem a funcionar
    const alvo = $("#q-corpo .alt:not(:disabled)") || $("#btn-prox");
    if (alvo) alvo.focus({ preventScroll: true });
  }

  function recalcularLista(manterId) {
    let l = QUESTOES.filter((q) =>
      (estado.unidade === "todas" || q.unidade === estado.unidade));
    if (estado.status === "pendentes") l = l.filter((q) => situacao(q) === "pendente");
    if (estado.status === "erradas") l = l.filter((q) => situacao(q) === "errada");
    if (estado.status === "certas") l = l.filter((q) => situacao(q) === "certa");
    if (estado.embaralhar) l = embaralhar(l);
    estado.lista = l;
    const i = manterId ? l.findIndex((q) => q.id === manterId) : -1;
    estado.idx = i >= 0 ? i : 0;
  }

  // ---------- Questão ----------
  function renderQuestao() {
    const corpo = $("#q-corpo");
    const q = estado.lista[estado.idx];
    if (!q) {
      $("#q-topico").textContent = "—";
      $("#q-posicao").textContent = "0 de 0";
      corpo.innerHTML = `<p class="vazio">Nenhuma questão neste filtro. Escolha outra unidade ou mude o filtro “Mostrar”.</p>`;
      atualizarCabecalho(null);
      return;
    }
    const r = respostas[q.id] || { tentativas: [] };
    const resolvida = !!r.resolvida;

    $("#q-topico").textContent = q.topico;
    $("#f-topico").value = q.id; // o seletor acompanha a questão atual
    $("#q-posicao").textContent = `Questão ${estado.idx + 1} de ${estado.lista.length} · ${q.id}`;

    const alts = LETRAS.map((L, i) => {
      const tentou = r.tentativas.includes(L);
      const correta = L === q.gabarito;
      let classe = "alt", estadoTxt = "";
      if (correta && resolvida) { classe += " certa"; estadoTxt = "Correta"; }
      else if (tentou && !correta) { classe += " errada"; estadoTxt = "Incorreta"; }
      else if (resolvida) { classe += " apagada"; }
      const desabilita = resolvida || tentou;
      // Explicação do erro: aparece logo após marcar a alternativa errada.
      // Depois de resolvida, as demais ficam escondidas atrás de um botão próprio.
      const abertas = expandidas[q.id] || new Set();
      const aberta = abertas.has(L);
      const mostraExpl = !correta && (tentou || aberta);
      let expl = mostraExpl
        ? `<div class="explica" id="expl-${L}"><p class="hud">Por que ${L} está errada</p>${fmt(q.explicacoes_erros[L])}</div>` : "";
      if (resolvida && !correta && !tentou) {
        expl = `<button type="button" class="ver-explica" data-ver="${L}" aria-expanded="${aberta}" aria-controls="expl-${L}">
          ${aberta ? "Ocultar explicação" : "Por que " + L + " está errada?"}</button>` + expl;
      }
      return `<li>
        <button type="button" class="${classe}" data-letra="${L}" ${desabilita ? "disabled" : ""}
          aria-label="Alternativa ${L}${estadoTxt ? " (" + estadoTxt + ")" : ""}">
          <span class="tecla">${L}</span>
          <span class="alt-texto">${fmt(q.alternativas[L])}</span>
          <span class="alt-estado">${estadoTxt}</span>
        </button>${expl}</li>`;
    }).join("");

    let feedback = "";
    if (resolvida) {
      const titulo = r.primeira === q.gabarito ? "Acertou de primeira"
        : r.primeira ? `Resposta correta: ${q.gabarito} · sua 1ª escolha foi ${r.primeira}`
        : `Resposta revelada: ${q.gabarito}`;
      feedback = `<div class="feedback"><p class="hud">${titulo}</p><p>${fmt(q.comentario_correta)}</p></div>`;
    }

    corpo.innerHTML = `
      <p class="enunciado">${fmt(q.enunciado)}</p>
      <ol class="alternativas">${alts}</ol>
      ${feedback}
      <div class="acoes">
        <button class="prompt" type="button" id="btn-ant" ${estado.idx === 0 ? "disabled" : ""}><span class="tecla">P</span>Anterior</button>
        <button class="prompt" type="button" id="btn-revelar" ${resolvida ? "disabled" : ""}><span class="tecla">R</span>Mostrar resposta</button>
        <button class="prompt" type="button" id="btn-prox" ${estado.idx >= estado.lista.length - 1 ? "disabled" : ""}><span class="tecla">N</span>Próxima</button>
      </div>`;

    corpo.querySelectorAll(".alt").forEach((b) => b.addEventListener("click", () => responder(b.dataset.letra)));
    corpo.querySelectorAll(".ver-explica").forEach((b) => b.addEventListener("click", () => {
      const L = b.dataset.ver;
      const s = expandidas[q.id] || (expandidas[q.id] = new Set());
      s.has(L) ? s.delete(L) : s.add(L);
      renderQuestao();
      const novo = corpo.querySelector(`.ver-explica[data-ver="${L}"]`);
      if (novo) novo.focus({ preventScroll: true });
    }));
    $("#btn-ant").addEventListener("click", anterior);
    $("#btn-prox").addEventListener("click", proxima);
    $("#btn-revelar").addEventListener("click", revelar);

    mat($("#questao"));
    atualizarCabecalho(q);
  }

  function atualizarCabecalho(q) {
    const nomeU = estado.unidade === "todas" ? "Todas as unidades"
      : UNIDADES.find((u) => u.id === estado.unidade).nome;
    $("#objetivo-sub").textContent = nomeU;
    const partes = ["Revisão", estado.unidade === "todas" ? "Todas" : estado.unidade];
    if (q) partes.push(q.topico);
    $("#caminho").textContent = partes.join(" / ").toUpperCase();

    const feitas = estado.lista.filter((x) => situacao(x) !== "pendente").length;
    const n = estado.lista.length;
    $("#progresso-texto").textContent = `${feitas} / ${n} respondidas`;
    $("#barra").style.width = n ? (100 * feitas / n) + "%" : "0";
  }

  // ---------- Ações ----------
  function responder(L) {
    const q = estado.lista[estado.idx];
    if (!q) return;
    const r = respostas[q.id] || { tentativas: [] };
    if (r.resolvida || r.tentativas.includes(L)) return;
    if (r.primeira === undefined) { r.primeira = L; r.acertou = L === q.gabarito; }
    r.tentativas.push(L);
    if (L === q.gabarito) r.resolvida = true;
    respostas[q.id] = r;
    salvar();
    tudo(false);
    // devolve o foco para continuar pelo teclado
    const alvo = r.resolvida ? $("#btn-prox") : $("#q-corpo .alt:not(:disabled)");
    if (alvo && !alvo.disabled) alvo.focus({ preventScroll: true });
  }

  function revelar() {
    const q = estado.lista[estado.idx];
    if (!q) return;
    const r = respostas[q.id] || { tentativas: [] };
    if (r.resolvida) return;
    if (r.primeira === undefined) { r.primeira = null; r.acertou = false; } // revelar sem responder conta como erro
    r.resolvida = true;
    respostas[q.id] = r;
    salvar();
    tudo(false);
  }

  function irPara(i) {
    if (i < 0 || i >= estado.lista.length) return;
    estado.idx = i;
    renderQuestao();
    const topo = $("#questao").getBoundingClientRect().top;
    if (topo < 0) $("#questao").scrollIntoView({ block: "start" });
  }
  const proxima = () => irPara(estado.idx + 1);
  const anterior = () => irPara(estado.idx - 1);

  // ---------- Placar ----------
  function renderPlacar() {
    const resp = QUESTOES.filter((q) => situacao(q) !== "pendente");
    const certas = resp.filter((q) => situacao(q) === "certa").length;
    const erradas = resp.length - certas;
    const taxa = resp.length ? Math.round(100 * certas / resp.length) + "%" : "—";
    $("#ficha").innerHTML = `
      <div><dt>Respondidas</dt><dd>${resp.length} / ${QUESTOES.length}</dd></div>
      <div><dt>Taxa de acerto</dt><dd class="pos">${taxa}</dd></div>
      <div><dt>Acertos</dt><dd class="pos">${certas}</dd></div>
      <div><dt>Erros</dt><dd>${erradas}</dd></div>`;

    $("#tabela-unidades").innerHTML = UNIDADES.map((u) => {
      const qs = QUESTOES.filter((q) => q.unidade === u.id);
      const r = qs.filter((q) => situacao(q) !== "pendente");
      const c = r.filter((q) => situacao(q) === "certa").length;
      const p = r.length ? Math.round(100 * c / r.length) : null;
      return `<tr><td>${esc(rotuloUnidade(u.id) + " · " + CURTO[u.id])}</td>
        <td>${r.length} / ${qs.length}</td><td>${c}</td>
        <td><span class="mini-barra"><span style="width:${p ?? 0}%"></span></span>${p === null ? "—" : p + "%"}</td>
        <td><button type="button" class="ver-explica" data-zerar="${u.id}" ${r.length ? "" : "disabled"}
          aria-label="Zerar ${esc(u.nome)}">Zerar</button></td></tr>`;
    }).join("");
    document.querySelectorAll("[data-zerar]").forEach((b) =>
      b.addEventListener("click", () => pedirZerar(b.dataset.zerar)));

    // botão "Zerar esta unidade" no painel de progresso
    const bu = $("#btn-zerar-unidade");
    bu.hidden = estado.unidade === "todas";
    if (!bu.hidden) {
      const temRespostas = QUESTOES.some((q) => q.unidade === estado.unidade && situacao(q) !== "pendente");
      bu.disabled = !temRespostas;
      bu.textContent = `Zerar ${estado.unidade}`;
    }
  }

  // ---------- Zerar (tudo ou uma unidade) ----------
  let zerarAlvo = null; // null = tudo; senão, id da unidade
  function pedirZerar(unidade) {
    zerarAlvo = unidade || null;
    const u = unidade && UNIDADES.find((x) => x.id === unidade);
    $("#dlg-texto").textContent = u
      ? `Apagar as respostas de “${u.nome}”? As outras unidades não são afetadas. Isso não pode ser desfeito.`
      : "Apagar todas as respostas e o placar? Isso não pode ser desfeito.";
    $("#dlg-zerar").showModal();
  }
  function confirmarZerar() {
    if (zerarAlvo) {
      QUESTOES.filter((q) => q.unidade === zerarAlvo).forEach((q) => {
        delete respostas[q.id]; delete expandidas[q.id];
      });
    } else {
      respostas = {};
      Object.keys(expandidas).forEach((k) => delete expandidas[k]);
    }
    salvar();
    $("#dlg-zerar").close();
    const atual = (estado.lista[estado.idx] || {}).id;
    recalcularLista(atual);
    tudo(false);
  }

  function tudo(recalcular) {
    if (recalcular) recalcularLista();
    renderQuestao();
    atualizarMenu();
    renderPlacar();
  }

  // ---------- Unidade pela URL (#U3) ----------
  function lerHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    estado.unidade = UNIDADES.some((u) => u.id === h) ? h : "todas";
    montarTopicos();
    tudo(true);
  }

  // ---------- Eventos ----------
  function ligarEventos() {
    window.addEventListener("hashchange", lerHash);
    $("#f-topico").addEventListener("change", (e) => irParaId(e.target.value));
    // ao mudar filtro/ordem, tenta manter a questão atual na tela
    const atualId = () => (estado.lista[estado.idx] || {}).id;
    $("#f-status").addEventListener("change", (e) => { estado.status = e.target.value; recalcularLista(atualId()); tudo(false); });
    $("#f-embaralhar").addEventListener("change", (e) => { estado.embaralhar = e.target.checked; recalcularLista(atualId()); tudo(false); });

    const dlg = $("#dlg-zerar");
    $("#btn-zerar").addEventListener("click", () => pedirZerar(null));
    $("#btn-zerar-unidade").addEventListener("click", () => pedirZerar(estado.unidade));
    dlg.querySelectorAll("[data-fechar]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // clique fora
    $("#btn-zerar-ok").addEventListener("click", confirmarZerar);

    // Atalhos de teclado
    document.addEventListener("keydown", (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (dlg.open) {
        if (ev.key.toLowerCase() === "s") $("#btn-zerar-ok").click();
        if (ev.key.toLowerCase() === "n") dlg.close();
        return;
      }
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
      if (document.activeElement && document.activeElement.closest("#menu") && ev.key.startsWith("Arrow")) return;
      const k = ev.key.toLowerCase();
      const i = "abcde".indexOf(k) >= 0 ? "abcde".indexOf(k) : "12345".indexOf(k);
      if (k.length === 1 && i >= 0) { ev.preventDefault(); responder(LETRAS[i]); return; }
      if (k === "n" || ev.key === "ArrowRight") { ev.preventDefault(); proxima(); return; }
      if (k === "p" || ev.key === "ArrowLeft") { ev.preventDefault(); anterior(); return; }
      if (k === "r") { ev.preventDefault(); revelar(); return; }
      if (k === "z") { ev.preventDefault(); pedirZerar(null); }
    });
  }

  // ---------- Início ----------
  montarMenu();
  ligarEventos();
  lerHash();
})();
