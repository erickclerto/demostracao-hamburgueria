(function () {
  'use strict';
  var WHATSAPP = '5585999999999'; // número fictício: troque pelo número real
  var IMG_DIR = 'assets/produtos/'; // fotos: <id>.jpg (ex.: brasa-classic.jpg)

  var CATS = ['Hambúrgueres', 'Combos', 'Porções', 'Bebidas'];
  var P = [
    { id: 'brasa-classic', c: 0, n: 'BRASA CLASSIC', p: 24.9, a: 'burger', k: 1, d: 'Pão brioche, hambúrguer artesanal, queijo cheddar, alface, tomate e molho especial.' },
    { id: 'double-brasa', c: 0, n: 'DOUBLE BRASA', p: 32.9, a: 'burger', k: 2, d: 'Dois hambúrgueres artesanais, queijo cheddar duplo, cebola caramelizada e molho da casa.' },
    { id: 'bacon-explosion', c: 0, n: 'BACON EXPLOSION', p: 34.9, a: 'burger', k: 1, d: 'Hambúrguer artesanal, bacon crocante, cheddar cremoso e molho barbecue.' },
    { id: 'cheddar-supremo', c: 0, n: 'CHEDDAR SUPREMO', p: 29.9, a: 'burger', k: 1, d: 'Hambúrguer artesanal, cheddar cremoso, cebola crispy e pão brioche.' },
    { id: 'combo-brasa', c: 1, n: 'COMBO BRASA', p: 39.9, a: 'burger', k: 1, d: 'BRASA CLASSIC, batata frita e refrigerante.' },
    { id: 'combo-double', c: 1, n: 'COMBO DOUBLE', p: 47.9, a: 'burger', k: 2, d: 'DOUBLE BRASA, batata frita e refrigerante.' },
    { id: 'batata-tradicional', c: 2, n: 'BATATA TRADICIONAL', p: 12.9, a: 'fries', d: 'Porção de batatas fritas crocantes.' },
    { id: 'batata-cheddar-bacon', c: 2, n: 'BATATA CHEDDAR E BACON', p: 19.9, a: 'fries', k: 1, d: 'Batatas fritas cobertas com cheddar cremoso e bacon crocante.' },
    { id: 'milkshake-chocolate', c: 3, n: 'MILK-SHAKE CHOCOLATE', p: 15.9, a: 'shake', col: '#6b3b22', d: 'Milk-shake cremoso de chocolate.' },
    { id: 'milkshake-morango', c: 3, n: 'MILK-SHAKE MORANGO', p: 15.9, a: 'shake', col: '#f08aa0', d: 'Milk-shake cremoso de morango.' },
    { id: 'refrigerante-lata', c: 3, n: 'REFRIGERANTE LATA', p: 6, a: 'can', d: 'Lata 350 ml, gelada.' }
  ];

  // ---------- imagem com reserva (nunca fica quebrada) ----------
  function art(p) {
    var bg = '<rect width="400" height="300" fill="#1c1c1c"/><circle cx="200" cy="150" r="130" fill="#F07828" opacity=".14"/>', s = '';
    if (p.a === 'burger') {
      var patties = '';
      for (var i = 0; i < (p.k || 1); i++) patties += '<rect x="82" y="' + (176 - i * 26) + '" width="236" height="26" rx="13" fill="#5a2f1a"/><path d="M86 ' + (186 - i * 26) + 'h228" stroke="#F5B544" stroke-width="9" stroke-linecap="round"/>';
      s = '<rect x="86" y="212" width="228" height="30" rx="15" fill="#d98a2b"/>' + patties +
        '<path d="M86 ' + (162 - ((p.k || 1) - 1) * 26) + 'q28 16 56 0t56 0t56 0t56 0" stroke="#5aa845" stroke-width="12" fill="none" stroke-linecap="round"/>' +
        '<path d="M78 ' + (150 - ((p.k || 1) - 1) * 26) + 'a122 90 0 0 1 244 0z" fill="#e69a35"/>' +
        '<g fill="#fbe3b0"><ellipse cx="160" cy="' + (100 - ((p.k || 1) - 1) * 26) + '" rx="8" ry="4"/><ellipse cx="205" cy="' + (88 - ((p.k || 1) - 1) * 26) + '" rx="8" ry="4"/><ellipse cx="248" cy="' + (104 - ((p.k || 1) - 1) * 26) + '" rx="8" ry="4"/></g>';
    } else if (p.a === 'fries') {
      var f = '';
      for (var j = 0; j < 11; j++) f += '<rect x="' + (128 + j * 14) + '" y="' + (70 + (j % 3) * 10) + '" width="11" height="120" rx="4" fill="#F5B544" transform="rotate(' + ((j - 5) * 3) + ' ' + (133 + j * 14) + ' 190)"/>';
      s = f + (p.k ? '<path d="M120 120q40 24 80 8t80-4v26q-40-8-80 8t-80-8z" fill="#F5A623"/><path d="M130 112l16 4-6 10zM210 118l18 3-5 11zM250 112l14 6-8 9z" fill="#9c3d22"/>' : '') +
        '<path d="M118 180h164l-16 80H134z" fill="#d93a2b"/><path d="M130 205h140" stroke="#F5B544" stroke-width="10"/>';
    } else if (p.a === 'shake') {
      s = '<path d="M140 90h120l-14 160h-92z" fill="' + p.col + '"/><path d="M140 90h120l-3 34h-114z" fill="#fff" opacity=".9"/><path d="M130 90q70-52 140 0z" fill="#fff"/><circle cx="200" cy="52" r="12" fill="#d93a2b"/><path d="M215 40l30-34" stroke="#F07828" stroke-width="8" stroke-linecap="round"/>';
    } else {
      s = '<rect x="150" y="70" width="100" height="180" rx="14" fill="#d93a2b"/><rect x="150" y="70" width="100" height="22" rx="8" fill="#c9ccd1"/><rect x="150" y="228" width="100" height="22" rx="8" fill="#c9ccd1"/><path d="M168 130q32-26 64 0v50q-32 26-64 0z" fill="#fff" opacity=".9"/>';
    }
    return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + p.n + '">' + bg + s + '</svg>';
  }
  function setImg(box, src, p, w, h) {
    var im = new Image();
    im.alt = p.n; im.width = w; im.height = h; im.decoding = 'async';
    im.onload = function () { box.innerHTML = ''; box.appendChild(im); };
    im.onerror = function () { box.innerHTML = art(p); };
    box.innerHTML = art(p); // reserva imediata enquanto a foto carrega
    im.src = src;
  }

  // ---------- util ----------
  var $ = function (id) { return document.getElementById(id); };
  var brl = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); };
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });

  // ---------- cardápio ----------
  var current = -1; // -1 = todos
  var tabs = $('tabs'), grid = $('grid');
  ['Todos'].concat(CATS).forEach(function (n, i) {
    var b = document.createElement('button');
    b.className = 'tab'; b.textContent = n; b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', i === 0);
    b.onclick = function () {
      current = i - 1;
      [].forEach.call(tabs.children, function (t, j) { t.setAttribute('aria-selected', j === i); });
      renderGrid();
    };
    tabs.appendChild(b);
  });
  function renderGrid() {
    grid.innerHTML = '';
    P.filter(function (p) { return current < 0 || p.c === current; }).forEach(function (p, i) {
      var c = document.createElement('article');
      c.className = 'card'; c.style.animationDelay = (i * 40) + 'ms';
      c.innerHTML = '<div class="ph"></div><div class="cb"><h3>' + p.n + '</h3><p>' + p.d + '</p><div class="pr"><strong>' + brl(p.p) + '</strong><button class="add" data-id="' + p.id + '">Adicionar</button></div></div>';
      setImg(c.querySelector('.ph'), IMG_DIR + p.id + '.jpg', p, 480, 360);
      grid.appendChild(c);
    });
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.add'); if (!b) return;
    add(b.dataset.id);
    b.textContent = 'Adicionado ✓'; b.classList.add('ok');
    setTimeout(function () { b.textContent = 'Adicionar'; b.classList.remove('ok'); }, 1100);
  });
  setImg($('hero-img'), IMG_DIR + 'hero.jpg', { n: 'Hambúrguer BRASA BURGER', a: 'burger', k: 2 }, 800, 800);

  // ---------- carrinho ----------
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem('brasa-cart') || '{}') || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (id) { if (!byId[id] || !(cart[id] > 0)) delete cart[id]; });
  function save() { try { localStorage.setItem('brasa-cart', JSON.stringify(cart)); } catch (e) {} }
  function totals() {
    var n = 0, t = 0;
    Object.keys(cart).forEach(function (id) { n += cart[id]; t += cart[id] * byId[id].p; });
    return { n: n, t: Math.round(t * 100) / 100 };
  }
  var toastT;
  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1800); }
  function add(id) { cart[id] = (cart[id] || 0) + 1; save(); update(); toast(byId[id].n + ' adicionado ao pedido'); var b = $('open-cart'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  function setQty(id, q) { if (q <= 0) delete cart[id]; else cart[id] = q; save(); update(); }

  var drawer = $('drawer'), ov = $('ov'), body = $('d-body'), foot = $('d-foot'), mode = 'cart';
  function open() { mode = 'cart'; update(); drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); ov.hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); ov.hidden = true; document.body.style.overflow = ''; }
  $('open-cart').onclick = open; $('close-cart').onclick = close; ov.onclick = close;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  function update() {
    var T = totals(); $('cart-count').textContent = T.n;
    if (mode === 'checkout') return;
    var ids = Object.keys(cart);
    if (!ids.length) {
      body.innerHTML = '<div class="empty">Seu pedido está vazio.<br>Escolha algo no cardápio.</div>';
      foot.innerHTML = '<button class="btn" id="go">Ver cardápio</button>';
      $('go').onclick = close; return;
    }
    body.innerHTML = ids.map(function (id) {
      var p = byId[id], q = cart[id];
      return '<div class="it"><div class="th" data-id="' + id + '"></div><div><b>' + p.n + '</b><small>' + brl(p.p) + ' cada</small><div class="qty"><button data-a="m" data-id="' + id + '" aria-label="Diminuir">−</button><span>' + q + '</span><button data-a="p" data-id="' + id + '" aria-label="Aumentar">+</button></div></div><div><b>' + brl(p.p * q) + '</b><button class="rm" data-a="r" data-id="' + id + '">Remover</button></div></div>';
    }).join('');
    [].forEach.call(body.querySelectorAll('.th'), function (el) { var p = byId[el.dataset.id]; setImg(el, IMG_DIR + p.id + '.jpg', p, 58, 58); });
    foot.innerHTML = '<div class="row"><span>Subtotal</span><span>' + brl(T.t) + '</span></div><div class="row t"><span>Total</span><span>' + brl(T.t) + '</span></div><button class="btn" id="fin">Finalizar pedido</button><button class="link" id="more">Continuar escolhendo</button>';
    $('fin').onclick = checkout; $('more').onclick = close;
  }
  body.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var id = b.dataset.id, a = b.dataset.a;
    setQty(id, a === 'p' ? cart[id] + 1 : a === 'm' ? cart[id] - 1 : 0);
  });

  // ---------- finalização ----------
  function checkout() {
    mode = 'checkout';
    var T = totals();
    body.innerHTML = '<form class="fm" id="fm" novalidate>' +
      '<label>Seu nome<input type="text" name="nome" autocomplete="name"><span class="err" data-e="nome"></span></label>' +
      '<div><div style="font-size:.85rem;font-weight:600;margin-bottom:.3rem">Tipo de pedido</div><div class="seg"><label><input type="radio" name="tipo" value="Entrega" checked>Entrega</label><label><input type="radio" name="tipo" value="Retirada">Retirada</label></div></div>' +
      '<label id="end">Endereço de entrega<input type="text" name="endereco" autocomplete="street-address" placeholder="Rua, número, bairro"><span class="err" data-e="endereco"></span></label>' +
      '<label>Observações (opcional)<textarea name="obs" rows="3" placeholder="Ex.: sem cebola, ponto da carne..."></textarea></label></form>';
    foot.innerHTML = '<div class="row t"><span>Total</span><span>' + brl(T.t) + '</span></div><button class="btn" id="send">Enviar pelo WhatsApp</button><button class="link" id="back">Voltar ao pedido</button>';
    var f = $('fm');
    f.addEventListener('change', function () { $('end').style.display = f.tipo.value === 'Entrega' ? '' : 'none'; });
    $('back').onclick = function () { mode = 'cart'; update(); };
    $('send').onclick = send;
  }
  function send() {
    var f = $('fm'), ok = true, ent = f.tipo.value === 'Entrega';
    var nome = f.nome.value.trim(), end = f.endereco.value.trim(), obs = f.obs.value.trim();
    f.querySelector('[data-e=nome]').textContent = nome ? '' : 'Informe seu nome.';
    f.querySelector('[data-e=endereco]').textContent = (ent && !end) ? 'Informe o endereço de entrega.' : '';
    if (!nome || (ent && !end)) { (nome ? f.endereco : f.nome).focus(); return; }
    var T = totals(), L = ['*NOVO PEDIDO - BRASA BURGER*', '', 'Cliente: ' + nome, 'Tipo: ' + f.tipo.value];
    if (ent) L.push('Endereço: ' + end);
    L.push('', '*Itens:*');
    Object.keys(cart).forEach(function (id) { var p = byId[id], q = cart[id]; L.push(q + 'x ' + p.n + ' - ' + brl(p.p) + ' un. = ' + brl(p.p * q)); });
    L.push('', 'Subtotal: ' + brl(T.t), '*Total: ' + brl(T.t) + '*');
    if (obs) L.push('', 'Observações: ' + obs);
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(L.join('\n')), '_blank', 'noopener');
    toast('Conversa aberta! Toque em enviar no WhatsApp para concluir.');
    mode = 'cart'; update();
  }

  renderGrid(); update();
})();
