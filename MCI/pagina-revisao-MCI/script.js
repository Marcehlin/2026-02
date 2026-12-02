/* =========================================================
   Revisão MCI — lógica do banco de questões
   Dados: window.BANCO (questoes.js). Progresso: localStorage.
   ========================================================= */
(function () {
  'use strict';

  var BANCO = window.BANCO;
  var LETRAS = ['A', 'B', 'C', 'D', 'E'];
  var CHAVE = 'revisao-mci-v1';

  // Nomes curtos para o menu, rótulos de HUD e títulos de cada unidade
  var INFO = {
    U01: { rotulo: 'Unidade 01', curto: 'Introdução e revisão', titulo: 'Introdução e revisão' },
    U02: { rotulo: 'Unidade 02', curto: 'Permutação', titulo: 'Testes de permutação' },
    U03: { rotulo: 'Unidade 03', curto: 'Reamostragem', titulo: 'Bootstrap, jackknife e validação cruzada' },
    U04: { rotulo: 'Unidade 04', curto: 'Otimização', titulo: 'Método delta, escore de Fisher e EM' },
    U05: { rotulo: 'Unidade 05', curto: 'Cadeias de Markov', titulo: 'Revisão de cadeias de Markov' },
    U06: { rotulo: 'Unidade 06', curto: 'MCMC', titulo: 'Metropolis, Metropolis-Hastings e Gibbs' },
    U07: { rotulo: 'Unidade 07', curto: 'Convergência', titulo: 'Diagnóstico de convergência' },
    L1:  { rotulo: 'Lista 1', curto: 'Lista 1', titulo: 'Permutação, bootstrap e jackknife' },
    L2:  { rotulo: 'Lista 2', curto: 'Lista 2', titulo: 'Delta, escore de Fisher e EM' },
    L3:  { rotulo: 'Lista 3', curto: 'Lista 3', titulo: 'MCMC e convergência' },
    PV:  { rotulo: 'Provas 2025', curto: 'Provas 2025', titulo: 'P1 e P2 de 2025' }
  };

  // ---------- Índices dos dados ----------
  var porId = {};
  var porUnidade = {};
  var unidades = BANCO.unidades.map(function (u) { return u.id; });
  unidades.forEach(function (u) { porUnidade[u] = []; });
  BANCO.questoes.forEach(function (q) {
    porId[q.id] = q;
    porUnidade[q.unidade].push(q.id);
  });

  // ---------- Estado (salvo no navegador) ----------
  // resp[id] = { p: 1ª resposta ('-' = revelou sem tentar), t: [letras erradas tentadas], ok: acertou, rev: revelou }
  function estadoNovo() {
    return { v: 1, resp: {}, unidade: unidades[0], atual: {}, embaralhar: false, ordem: {}, filtro: 'todas' };
  }
  function carregar() {
    try {
      var s = JSON.parse(localStorage.getItem(CHAVE));
      if (s && s.v === 1 && s.resp) return s;
    } catch (e) { /* sem localStorage: segue só na memória */ }
    return estadoNovo();
  }
  var E = carregar();
  if (unidades.indexOf(E.unidade) < 0) E.unidade = unidades[0];
  if (['todas', 'nao', 'errei', 'acertei'].indexOf(E.filtro) < 0) E.filtro = 'todas';
  E.atual = E.atual || {}; E.ordem = E.ordem || {};

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) { /* ignora */ }
  }

  // ---------- Funções de consulta ----------
  function situacao(id) {           // 'nao' | 'acertei' | 'errei' (pela 1ª resposta)
    var r = E.resp[id];
    if (!r || !r.p) return 'nao';
    return r.p === porId[id].correta ? 'acertei' : 'errei';
  }
  function resolvida(id) { var r = E.resp[id]; return !!(r && (r.ok || r.rev)); }
  function passaFiltro(id) { return E.filtro === 'todas' || situacao(id) === E.filtro; }

  function sortear(lista) {        // Fisher-Yates
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function ordemValida(u, o) {
    return Array.isArray(o) && o.length === porUnidade[u].length &&
      o.every(function (id) { return porId[id] && porId[id].unidade === u; });
  }
  function ordem(u) {
    if (!E.embaralhar) return porUnidade[u];
    if (!ordemValida(u, E.ordem[u])) { E.ordem[u] = sortear(porUnidade[u]); salvar(); }
    return E.ordem[u];
  }
  function atualId() {
    var u = E.unidade, id = E.atual[u];
    if (!id || !porId[id] || porId[id].unidade !== u) {
      id = ordem(u).filter(passaFiltro)[0] || ordem(u)[0];
      E.atual[u] = id;
    }
    return id;
  }
  // Próxima/anterior: anda pela ordem da unidade inteira, pulando o que o filtro esconde
  function vizinho(dir) {
    var o = ordem(E.unidade), i = o.indexOf(atualId());
    for (var k = i + dir; k >= 0 && k < o.length; k += dir) if (passaFiltro(o[k])) return o[k];
    return null;
  }
  function contagem(ids) {
    var c = { total: ids.length, resp: 0, acertos: 0 };
    ids.forEach(function (id) {
      var s = situacao(id);
      if (s !== 'nao') c.resp++;
      if (s === 'acertei') c.acertos++;
    });
    return c;
  }
  function pct(a, b) { return b ? Math.round(100 * a / b) + '%' : '—'; }

  // ---------- Formatação de texto ----------
  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmt(t) {               // escapa HTML; `código` e **negrito**; $...$ fica para o KaTeX
    return esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  function renderizarFormulas(el) {
    if (typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el, {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
      throwOnError: false
    });
  }

  // ---------- Elementos ----------
  var $ = function (id) { return document.getElementById(id); };
  var el = {
    menu: $('menu'), sub: $('obj-sub'), caminho: $('caminho'),
    rotulo: $('rotulo-questao'), titulo: $('titulo-unidade'), barra: $('barra-unidade'), legenda: $('legenda-unidade'),
    ir: $('ir'), filtro: $('filtro'), embaralhar: $('embaralhar'), sortear: $('sortear'),
    aviso: $('aviso'), cartao: $('cartao'), anterior: $('anterior'), proxima: $('proxima'), revelar: $('revelar'),
    painel: $('questao'), ficha: $('ficha-geral'), corpoPlacar: $('corpo-placar'),
    zerarUnidade: $('zerar-unidade'), zerarTudo: $('zerar-tudo'),
    dialogo: $('dialogo'), dMsg: $('dialogo-msg'), dOk: $('dialogo-ok'), dCancelar: $('dialogo-cancelar'), dFechar: $('dialogo-fechar')
  };

  function avisar(txt) { el.aviso.textContent = txt || ''; }

  // ---------- Menu lateral ----------
  function montarMenu() {
    var html = unidades.map(function (u) {
      return '<a class="menu-item" href="#questao" data-unidade="' + u + '">' +
        '<span class="mi-cod">' + u + '</span>' +
        '<span class="mi-nome">' + esc(INFO[u].curto) + '</span>' +
        '<span class="mi-cont" data-cont="' + u + '"></span></a>';
    }).join('');
    html += '<a class="menu-item mi-placar" href="#placar"><span class="mi-nome">Placar</span></a>';
    el.menu.innerHTML = html;
  }
  function atualizarMenu() {
    unidades.forEach(function (u) {
      var c = contagem(porUnidade[u]);
      var item = el.menu.querySelector('[data-unidade="' + u + '"]');
      item.setAttribute('aria-current', u === E.unidade ? 'true' : 'false');
      item.querySelector('.mi-cont').textContent = c.resp + '/' + c.total;
      item.setAttribute('aria-label', INFO[u].rotulo + ', ' + INFO[u].curto + ': ' + c.resp + ' de ' + c.total + ' respondidas');
    });
  }

  // ---------- Cabeçalho, seletor e progresso da unidade ----------
  function atualizarCabecalho() {
    var u = E.unidade, o = ordem(u), id = atualId();
    var c = contagem(porUnidade[u]);
    var geral = contagem(BANCO.questoes.map(function (q) { return q.id; }));
    var nomesFiltro = { nao: 'não respondidas', errei: 'que errei', acertei: 'que acertei' };
    var txt = INFO[u].rotulo + ' · Questão ' + (o.indexOf(id) + 1) + ' de ' + o.length;
    if (E.filtro !== 'todas') txt += ' · Mostrando ' + nomesFiltro[E.filtro] + ' (' + o.filter(passaFiltro).length + ')';
    el.rotulo.textContent = txt;
    el.titulo.textContent = INFO[u].titulo;
    el.barra.style.width = (100 * c.resp / c.total) + '%';
    el.legenda.textContent = c.resp + ' de ' + c.total + ' respondidas · ' + c.acertos + ' acertos na 1ª tentativa';
    el.sub.textContent = geral.resp + ' de ' + geral.total + ' respondidas';
    el.caminho.textContent = 'Revisão / ' + INFO[u].rotulo + ' / ' + id;

    var marca = { nao: '·', acertei: '✓', errei: '✕' };
    el.ir.innerHTML = o.map(function (qid, i) {
      return '<option value="' + qid + '"' + (qid === id ? ' selected' : '') + '>' +
        (i + 1) + '. ' + marca[situacao(qid)] + ' ' + esc(porId[qid].topico) + '</option>';
    }).join('');
    el.filtro.value = E.filtro;
    el.embaralhar.checked = !!E.embaralhar;
    el.sortear.hidden = !E.embaralhar;
    el.anterior.disabled = !vizinho(-1);
    el.proxima.disabled = !vizinho(1);
    el.revelar.disabled = resolvida(id);
  }

  // ---------- Cartão da questão ----------
  function desenharQuestao(focar) {
    var id = atualId(), q = porId[id], r = E.resp[id] || { t: [] };
    var fim = !!(r.ok || r.rev);
    var ultimaErrada = (!fim && r.t && r.t.length) ? r.t[r.t.length - 1] : null;

    var st = situacao(id), status, cls = '';
    if (st === 'nao') status = 'Não respondida';
    else if (st === 'acertei') { status = 'Acertou na 1ª tentativa'; cls = 'acertou'; }
    else if (r.p === '-') { status = 'Resposta revelada · conta como erro'; cls = 'errou'; }
    else { status = fim ? 'Errou na 1ª tentativa' : 'Errou na 1ª tentativa · tente de novo'; cls = 'errou'; }

    var h = '<div class="q-cabeca"><span class="q-tipo">' + esc(INFO[q.unidade].rotulo + ' · ' + q.topico) + '</span>' +
      '<span class="q-status ' + cls + '">' + status + '</span></div>' +
      '<p class="q-fonte">' + q.id + ' · Fonte: ' + esc(q.fonte) + '</p>';
    if (q.contexto) {
      h += '<div class="contexto"><p class="hud">Contexto</p><p class="rolavel">' + fmt(q.contexto) + '</p></div>';
    }
    h += '<p class="enunciado rolavel">' + fmt(q.enunciado) + '</p><ol class="alternativas">';

    LETRAS.forEach(function (L) {
      var tentada = r.t && r.t.indexOf(L) >= 0;
      var c = 'alt';
      if (L === q.correta && fim) c += ' certa';
      else if (tentada) c += ' errada';
      else if (fim) c += ' travada';
      var travada = fim || tentada;
      h += '<li><button type="button" class="' + c + '" data-letra="' + L + '"' +
        (travada ? ' aria-disabled="true"' : '') +
        ' aria-label="Alternativa ' + L + (L === q.correta && fim ? ' (correta)' : tentada ? ' (errada)' : '') + '">' +
        '<span class="tecla" aria-hidden="true">' + L + '</span><span class="alt-texto rolavel">' + fmt(q.alternativas[L]) + '</span></button>';
      if (L !== q.correta) {
        var exp = '<p class="rolavel">' + fmt(q.explicacoes[L]) + '</p>';
        if (tentada) {
          var rot = (L === ultimaErrada) ? L + ' está errada · tente de novo' : 'Por que ' + L + ' está errada';
          h += '<div class="explicacao"><p class="hud">' + rot + '</p>' + exp + '</div>';
        } else if (fim) {
          h += '<button type="button" class="por-que" aria-expanded="false" aria-controls="exp-' + L + '">Por que ' + L + ' está errada?</button>' +
            '<div class="explicacao" id="exp-' + L + '" hidden>' + exp + '</div>';
        }
      }
      h += '</li>';
    });
    h += '</ol>';

    if (fim) {
      var titulo = r.rev && !r.ok ? 'Resposta: ' + q.correta + ' · Comentário' : 'Correta: ' + q.correta + ' · Comentário';
      h += '<div class="comentario"><p class="hud">' + titulo + '</p><p class="rolavel">' + fmt(q.comentario) + '</p></div>';
    }

    el.cartao.innerHTML = h;
    renderizarFormulas(el.cartao);
    if (focar) {
      var b = el.cartao.querySelector('[data-letra="' + focar + '"]');
      if (b) b.focus({ preventScroll: true });
    }
  }

  // ---------- Placar ----------
  function atualizarPlacar() {
    var todos = BANCO.questoes.map(function (q) { return q.id; });
    var g = contagem(todos);
    el.ficha.innerHTML =
      '<div><dt>Respondidas</dt><dd>' + g.resp + ' de ' + g.total + '</dd></div>' +
      '<div><dt>Acertos na 1ª tentativa</dt><dd>' + g.acertos + '</dd></div>' +
      '<div><dt>Taxa de acerto geral</dt><dd class="destaque">' + pct(g.acertos, g.resp) + '</dd></div>';

    var linhas = unidades.map(function (u) {
      var c = contagem(porUnidade[u]);
      var larg = c.resp ? (100 * c.acertos / c.resp) : 0;
      return '<tr><td><span class="cod">' + u + '</span>' + esc(INFO[u].curto) + '</td>' +
        '<td data-rotulo="Respondidas">' + c.resp + '/' + c.total + '</td>' +
        '<td data-rotulo="Acertos">' + c.acertos + '</td>' +
        '<td data-rotulo="Taxa de acerto"><span class="taxa"><span class="taxa-barra" aria-hidden="true"><span style="width:' + larg + '%"></span></span>' + pct(c.acertos, c.resp) + '</span></td>' +
        '<td class="acoes"><button type="button" class="btn btn-pequeno" data-zerar="' + u + '"' + (c.resp ? '' : ' disabled') +
        ' aria-label="Zerar progresso de ' + esc(INFO[u].rotulo) + '">Zerar</button></td></tr>';
    });
    linhas.push('<tr class="total"><td>Total</td><td data-rotulo="Respondidas">' + g.resp + '/' + g.total + '</td>' +
      '<td data-rotulo="Acertos">' + g.acertos + '</td><td data-rotulo="Taxa de acerto">' + pct(g.acertos, g.resp) + '</td><td class="acoes"></td></tr>');
    el.corpoPlacar.innerHTML = linhas.join('');
    el.zerarTudo.disabled = g.resp === 0;
  }

  function tudo(focar) {
    atualizarMenu();
    atualizarCabecalho();
    desenharQuestao(focar);
    atualizarPlacar();
    try { history.replaceState(null, '', '#' + atualId()); } catch (e) { /* file:// em alguns navegadores */ }
  }

  // ---------- Ações ----------
  function responder(L) {
    var id = atualId(), q = porId[id];
    var r = E.resp[id] || (E.resp[id] = { t: [] });
    r.t = r.t || [];
    if (r.ok || r.rev || r.t.indexOf(L) >= 0) return;
    if (!r.p) r.p = L;                    // só a 1ª resposta conta no placar
    if (L === q.correta) { r.ok = true; avisar('Correta: ' + L + '.'); }
    else { r.t.push(L); avisar(L + ' está errada. Tente de novo.'); }
    salvar();
    tudo(L);
  }
  function revelar() {
    var id = atualId();
    var r = E.resp[id] || (E.resp[id] = { t: [] });
    if (r.ok || r.rev) return;
    if (!r.p) r.p = '-';                  // revelou sem tentar: conta como erro
    r.rev = true;
    salvar();
    avisar('Resposta: ' + porId[id].correta + '.');
    tudo();
  }
  function irPara(id, rolar) {
    if (!id) return;
    E.atual[E.unidade] = id;
    salvar();
    avisar('');
    tudo();
    if (rolar && el.painel.getBoundingClientRect().top < 0) el.painel.scrollIntoView({ block: 'start' });
  }
  function andar(dir) {
    var v = vizinho(dir);
    if (!v) { avisar(dir > 0 ? 'Fim da unidade para este filtro.' : 'Início da unidade para este filtro.'); return; }
    irPara(v, true);
  }
  function trocarUnidade(u) {
    if (!porUnidade[u]) return;
    E.unidade = u;
    salvar();
    avisar('');
    tudo();
  }

  // Janela de confirmação (dialog nativo; se não houver, usa confirm())
  function confirmar(msg, rotuloOk) {
    return new Promise(function (resolve) {
      if (typeof el.dialogo.showModal !== 'function') { resolve(window.confirm(msg)); return; }
      el.dMsg.textContent = msg;
      el.dOk.textContent = rotuloOk || 'Zerar';
      var feito = false;
      function fim(v) {
        if (feito) return; feito = true;
        el.dialogo.removeEventListener('close', aoFechar);
        if (el.dialogo.open) el.dialogo.close();
        resolve(v);
      }
      function aoFechar() { fim(false); }
      el.dOk.onclick = function () { fim(true); };
      el.dCancelar.onclick = function () { fim(false); };
      el.dFechar.onclick = function () { fim(false); };
      el.dialogo.addEventListener('close', aoFechar);
      el.dialogo.showModal();
      el.dCancelar.focus();
    });
  }
  // Clique fora da caixa (no fundo escuro) fecha a janela
  el.dialogo.addEventListener('click', function (e) { if (e.target === el.dialogo) el.dialogo.close(); });

  function zerarUnidade(u) {
    var c = contagem(porUnidade[u]);
    confirmar('Zerar o progresso de ' + INFO[u].rotulo + ' (' + INFO[u].curto + ')? ' + c.resp + ' resposta(s) serão apagadas.', 'Zerar unidade')
      .then(function (ok) {
        if (!ok) return;
        porUnidade[u].forEach(function (id) { delete E.resp[id]; });
        delete E.atual[u];
        if (E.embaralhar) E.ordem[u] = sortear(porUnidade[u]);
        salvar();
        avisar('Progresso de ' + INFO[u].rotulo + ' zerado.');
        tudo();
      });
  }
  function zerarTudo() {
    confirmar('Zerar todo o progresso? As respostas das ' + BANCO.questoes.length + ' questões serão apagadas.', 'Zerar tudo')
      .then(function (ok) {
        if (!ok) return;
        E.resp = {}; E.atual = {}; E.ordem = {};
        salvar();
        avisar('Todo o progresso foi zerado.');
        tudo();
      });
  }

  // ---------- Eventos ----------
  el.menu.addEventListener('click', function (e) {
    var a = e.target.closest('[data-unidade]');
    if (!a) return;                          // o item "Placar" é um link comum
    e.preventDefault();
    trocarUnidade(a.getAttribute('data-unidade'));
    if (window.matchMedia('(max-width: 860px)').matches || el.painel.getBoundingClientRect().top < 0) {
      el.painel.scrollIntoView({ block: 'start' });
    }
  });
  // Setas ↑ ↓ (e ← → no celular) navegam pelo menu quando o foco está nele
  el.menu.addEventListener('keydown', function (e) {
    var chaves = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in chaves)) return;
    var itens = Array.prototype.slice.call(el.menu.querySelectorAll('.menu-item'));
    var i = itens.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    itens[(i + chaves[e.key] + itens.length) % itens.length].focus();
  });

  el.cartao.addEventListener('click', function (e) {
    var pq = e.target.closest('.por-que');
    if (pq) {
      var alvo = document.getElementById(pq.getAttribute('aria-controls'));
      var aberto = pq.getAttribute('aria-expanded') === 'true';
      pq.setAttribute('aria-expanded', aberto ? 'false' : 'true');
      alvo.hidden = aberto;
      return;
    }
    var b = e.target.closest('.alt');
    if (b && b.getAttribute('aria-disabled') !== 'true') responder(b.getAttribute('data-letra'));
  });

  el.ir.addEventListener('change', function () { irPara(el.ir.value, false); });
  el.filtro.addEventListener('change', function () {
    E.filtro = el.filtro.value;
    var lista = ordem(E.unidade).filter(passaFiltro);
    if (!lista.length) avisar('Nenhuma questão desta unidade nesse filtro.');
    else { avisar(''); if (!passaFiltro(atualId())) E.atual[E.unidade] = lista[0]; }
    salvar();
    tudo();
  });
  el.embaralhar.addEventListener('change', function () {
    E.embaralhar = el.embaralhar.checked;
    E.ordem = {};                            // novo sorteio a cada vez que liga
    salvar();
    avisar(E.embaralhar ? 'Ordem embaralhada.' : 'Ordem original.');
    tudo();
  });
  el.sortear.addEventListener('click', function () {
    E.ordem = {};
    salvar();
    avisar('Novo sorteio da ordem.');
    tudo();
  });
  el.anterior.addEventListener('click', function () { andar(-1); });
  el.proxima.addEventListener('click', function () { andar(1); });
  el.revelar.addEventListener('click', revelar);
  el.zerarUnidade.addEventListener('click', function () { zerarUnidade(E.unidade); });
  el.zerarTudo.addEventListener('click', zerarTudo);
  el.corpoPlacar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-zerar]');
    if (b) zerarUnidade(b.getAttribute('data-zerar'));
  });

  // Atalhos de teclado
  var TECLAS = { a: 'A', b: 'B', c: 'C', d: 'D', e: 'E', '1': 'A', '2': 'B', '3': 'C', '4': 'D', '5': 'E' };
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (el.dialogo.open) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return;
    var k = (e.key || '').toLowerCase();
    if (TECLAS[k]) {
      e.preventDefault();
      var b = el.cartao.querySelector('[data-letra="' + TECLAS[k] + '"]');
      if (b && b.getAttribute('aria-disabled') !== 'true') responder(TECLAS[k]);
    } else if (k === 'n') { e.preventDefault(); andar(1); }
    else if (k === 'p') { e.preventDefault(); andar(-1); }
    else if (k === 'r') { e.preventDefault(); revelar(); }
  });

  // ---------- Início ----------
  montarMenu();
  var h = decodeURIComponent((location.hash || '').slice(1));
  if (porId[h]) { E.unidade = porId[h].unidade; E.atual[E.unidade] = h; }
  tudo();
})();
