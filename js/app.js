/* Cowbas® Hub — renderização, busca, filtros e copiar comando.
   Os dados vêm de js/data.js (window.SITE_DATA). */
(function () {
  'use strict';

  var D = window.SITE_DATA;
  if (!D) { console.error('SITE_DATA não encontrado. Verifique js/data.js'); return; }

  var $ = function (id) { return document.getElementById(id); };

  /* Helper para criar elementos sem innerHTML (evita injeção de HTML) */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) {
      if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }
  function extLink(href, cls, children) {
    return el('a', { href: href, class: cls, target: '_blank', rel: 'noopener noreferrer' }, children);
  }
  function normalize(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    $('heroSub').textContent = D.profile.subtitle;
    if (D.profile.isLive) $('liveBadge').hidden = false;

    var actions = $('heroActions');
    actions.appendChild(extLink(D.links[0].url, 'btn btn--primary', ['▶ YouTube']));
    actions.appendChild(extLink(D.retroachievements.url, 'btn', ['🏆 RetroAchievements']));
    actions.appendChild(extLink(D.hall.url, 'btn', ['🥇 Hall dos Conquistadores']));
    actions.appendChild(extLink(D.voiceFallback.url, 'btn', ['🎙 Comando de Voz']));

    var stats = $('heroStats');
    D.profile.stats.forEach(function (s) {
      stats.appendChild(el('li', {}, [el('strong', { text: s.value }), el('span', { text: s.label })]));
    });
  }

  /* ---------- Comandos ---------- */
  var state = { query: '', category: 'todos' };
  var catLabel = {};
  D.categories.forEach(function (c) { catLabel[c.id] = c.label; });

  function renderFilters() {
    var box = $('cmdFilters');
    D.categories.forEach(function (c) {
      var b = el('button', { type: 'button', class: 'chip', 'data-cat': c.id, 'aria-pressed': c.id === state.category ? 'true' : 'false', text: c.label });
      b.addEventListener('click', function () {
        state.category = c.id;
        box.querySelectorAll('.chip').forEach(function (x) {
          x.setAttribute('aria-pressed', x.getAttribute('data-cat') === c.id ? 'true' : 'false');
        });
        renderCommands();
      });
      box.appendChild(b);
    });
  }

  function copyText(text, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = 'Copiado!';
      btn.classList.add('copied');
      showToast('Copiado: ' + text);
      setTimeout(function () { btn.textContent = old; btn.classList.remove('copied'); }, 1500);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = el('textarea', { 'aria-hidden': 'true' });
      ta.value = text;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { showToast('Não foi possível copiar'); }
      document.body.removeChild(ta);
    }
  }

  var toastTimer;
  function showToast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1600);
  }

  function renderCommands() {
    var grid = $('cmdGrid');
    grid.textContent = '';
    var q = normalize(state.query);
    var list = D.commands.filter(function (c) {
      var okCat = state.category === 'todos' || c.category === state.category;
      var hay = normalize(c.command + ' ' + c.desc + ' ' + (catLabel[c.category] || c.category));
      return okCat && (!q || hay.indexOf(q) !== -1);
    });

    list.forEach(function (c) {
      var btn = el('button', { type: 'button', class: 'btn btn--sm', 'aria-label': 'Copiar comando ' + c.command, text: 'Copiar' });
      btn.addEventListener('click', function () { copyText(c.command, btn); });
      grid.appendChild(el('article', { class: 'card cmd' }, [
        el('div', { class: 'cmd__head' }, [el('code', { class: 'cmd__code', text: c.command }), btn]),
        el('p', { class: 'cmd__desc', text: c.desc }),
        el('div', { class: 'cmd__foot' }, [el('span', { class: 'tag tag--' + c.category, text: catLabel[c.category] || c.category })])
      ]));
    });

    $('cmdCount').textContent = list.length + (list.length === 1 ? ' comando' : ' comandos');
    $('cmdEmpty').hidden = list.length !== 0;
  }

  function renderFallback() {
    var f = D.voiceFallback;
    var box = $('voiceFallback');
    box.appendChild(document.createTextNode(f.note + ' '));
    box.appendChild(extLink(f.url, '', [f.label]));
  }

  /* ---------- RetroAchievements ---------- */
  function renderRA() {
    var ra = D.retroachievements;
    var avatar = el('div', { class: 'avatar', 'aria-hidden': 'true' }, ra.avatar ? [el('img', { src: ra.avatar, alt: '', loading: 'lazy' })] : [ra.user.charAt(0).toUpperCase()]);

    function kpi(v, l) { return el('div', { class: 'kpi' }, [el('strong', { text: v }), el('span', { text: l })]); }

    var profile = el('div', { class: 'card profile' }, [
      el('div', { class: 'profile__head' }, [avatar, el('div', {}, [el('h3', { text: ra.user }), el('small', { text: 'RetroAchievements' })])]),
      el('div', { class: 'kpis' }, [
        kpi(ra.summary.points, 'Pontos'),
        kpi(ra.summary.mastered, 'Masteries'),
        kpi(ra.summary.beaten, 'Zerados')
      ]),
      extLink(ra.url, 'btn btn--primary', ['Ver perfil completo ↗']),
      el('p', { class: 'updated', text: 'Atualizado em ' + formatDate(ra.updated) })
    ]);
    $('raWrap').appendChild(profile);

    var about = el('div', { class: 'card' }, [
      el('h3', { class: 'subhead', style: 'margin-top:0', text: 'Sobre' }),
      el('p', { class: 'section__lead', text: 'Acompanhe as conquistas desbloqueadas ao vivo, jogos zerados e masteries. Os números aqui são mantidos em js/data.js; o perfil oficial sempre tem os dados em tempo real.' })
    ]);
    $('raWrap').appendChild(about);

    var games = $('raGames');
    ra.featured.forEach(function (g) {
      var pct = g.achievements ? Math.round((g.unlocked / g.achievements) * 100) : 0;
      var cover = el('div', { class: 'cover', 'aria-hidden': 'true' }, g.cover ? [el('img', { src: g.cover, alt: '', loading: 'lazy' })] : [g.title.charAt(0)]);
      var pills = [];
      if (g.status) pills.push(el('span', { class: 'pill pill--mastered', text: g.status }));
      if (g.rarity) pills.push(el('span', { class: 'pill pill--rare', text: g.rarity }));
      if (g.points) pills.push(el('span', { class: 'pill', text: '💰 ' + g.points + ' pts' }));
      if (g.retroPoints) pills.push(el('span', { class: 'pill', text: '💎 ' + g.retroPoints }));

      var bar = el('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': 'Progresso em ' + g.title }, [el('i', { style: 'width:' + pct + '%' })]);

      games.appendChild(el('article', { class: 'card game' }, [
        cover,
        el('div', {}, [
          el('h4', { text: g.title }),
          el('p', { class: 'game__meta', text: g.console }),
          el('div', { class: 'pills' }, pills),
          bar,
          el('div', { class: 'progress__label' }, [
            el('span', { text: g.unlocked + '/' + g.achievements + ' conquistas' }),
            el('span', { text: pct + '%' })
          ])
        ])
      ]));
    });
  }

  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '/' + m[2] + '/' + m[1] : (iso || '');
  }

  /* ---------- Hall ---------- */
  function renderHall() {
    var h = D.hall;
    var seal = el('div', { class: 'card seal' }, [
      el('div', { class: 'seal__icon', 'aria-hidden': 'true', text: '🏆' }),
      el('h3', { text: h.name }),
      el('p', { text: h.description }),
      extLink(h.url, 'btn btn--primary', ['Ver perfil no Hall ↗'])
    ]);
    var ul = el('ul', { class: 'milestones' });
    h.milestones.forEach(function (m) {
      ul.appendChild(el('li', {}, [
        el('span', { class: 'm-ico', 'aria-hidden': 'true', text: m.icon }),
        el('div', {}, [el('strong', { text: m.title }), el('span', { text: m.text })])
      ]));
    });
    var wrap = $('hallWrap');
    wrap.appendChild(seal);
    wrap.appendChild(el('div', { class: 'card' }, [el('h3', { class: 'subhead', style: 'margin-top:0', text: 'Marcos' }), ul]));
  }

  /* ---------- Links ---------- */
  function renderLinks(list, target) {
    var box = $(target);
    list.forEach(function (l) {
      box.appendChild(extLink(l.url, 'card link-card', [
        el('span', { class: 'link-card__title' }, [el('span', { 'aria-hidden': 'true', text: l.icon }), l.title]),
        el('span', { class: 'link-card__desc', text: l.desc }),
        el('span', { class: 'link-card__url', text: l.url.replace(/^https?:\/\//, '') })
      ]));
    });
  }

  /* ---------- Init ---------- */
  renderHero();
  renderFilters();
  renderFallback();
  renderCommands();
  renderRA();
  renderHall();
  renderLinks(D.links, 'linksGrid');
  renderLinks(D.playlists, 'playlistsGrid');
  $('year').textContent = new Date().getFullYear();

  var timer;
  $('cmdSearch').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    timer = setTimeout(function () { state.query = v; renderCommands(); }, 80);
  });
})();
