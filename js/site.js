/* Canil Kleine Lummel — comportamento do site */
(function () {
  var ZAP = '5521968720550';
  // 'spitz-branco' é a pasta dos Spitz brancos: eles entram sempre na frente dos outros Spitz.
  var RACAS = {
    'spitz-branco': { nome: 'Spitz Alemão branco' },
    'spitz-alemao': { nome: 'Spitz Alemão' },
    'shih-tzu': { nome: 'Shih Tzu' }
  };
  var ALTS = ['Filhote de {n} à venda', '{n} filhote à venda', 'Vendo filhote de {n}', 'Canil de {n} com filhote à venda'];
  var lista = window.FOTOS || {};

  function linkZap(msg) { return 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent(msg); }
  // "outroNome" troca Spitz Alemão por Lulu da Pomerânia nas páginas que usam esse nome.
  function nome(chave, outroNome) { return outroNome ? RACAS[chave].nome.replace('Spitz Alemão', outroNome) : RACAS[chave].nome; }
  function alt(chave, i, outroNome) { return ALTS[i % 4].replace('{n}', nome(chave, outroNome)) + ' no Canil Kleine Lummel, Rio de Janeiro'; }
  function numero(arquivo) { var m = arquivo.match(/(\d+)\.[a-z]+$/); return m ? m[1] : ''; }

  // Fotos dos filhotes: a lista vem de fotos/fotos.js (gerado por ferramentas/atualizar-fotos.mjs).
  // Cada foto leva um botão "Quero um assim", que já diz no WhatsApp qual foto a pessoa viu.
  document.querySelectorAll('[data-fotos]').forEach(function (alvo) {
    // data-fotos aceita várias pastas na ordem em que devem aparecer, ex.: "spitz-branco,spitz-alemao".
    // Para mostrar só algumas fotos de uma pasta: "spitz-alemao:01-16-03".
    var outroNome = alvo.getAttribute('data-nome');
    var carrossel = alvo.getAttribute('data-modo') === 'carrossel';
    var html = '', i = 0;
    alvo.getAttribute('data-fotos').split(',').forEach(function (parte) {
      var chave = parte.split(':')[0], so = parte.split(':')[1];
      var fotos = lista[chave] || [];
      if (so) fotos = so.split('-').map(function (n) { return fotos.filter(function (f) { return numero(f) === n; })[0]; }).filter(Boolean);
      fotos.forEach(function (f) {
        var msg = 'Oi! Vim do site e gostei do filhote de ' + nome(chave, outroNome) + ' da foto ' + numero(f) + '. Tem um parecido disponível?';
        html += '<figure' + (carrossel ? ' class="slide"' : '') + '>' +
          '<img src="fotos/' + chave + '/' + f + '" alt="' + alt(chave, i++, outroNome) + '" loading="lazy">' +
          '<a class="quero" data-zap="' + msg + '" href="https://wa.me/' + ZAP + '">Quero um assim</a></figure>';
      });
    });
    alvo.insertAdjacentHTML('beforeend', html);
  });

  // Faixa em movimento com filhotes das duas raças
  var faixa = document.querySelector('.faixa-trilho');
  if (faixa) {
    var a = lista['spitz-alemao'] || [], b = lista['shih-tzu'] || [], itens = '';
    (lista['spitz-branco'] || []).forEach(function (f, n) {
      itens += '<img src="fotos/spitz-branco/' + f + '" alt="' + alt('spitz-branco', n) + '" loading="lazy" width="190" height="190">';
    });
    for (var i = 0; i < 9; i++) {
      if (a[i + 2]) itens += '<img src="fotos/spitz-alemao/' + a[i + 2] + '" alt="' + alt('spitz-alemao', i) + '" loading="lazy" width="190" height="190">';
      if (b[i + 2]) itens += '<img src="fotos/shih-tzu/' + b[i + 2] + '" alt="' + alt('shih-tzu', i) + '" loading="lazy" width="190" height="190">';
    }
    faixa.innerHTML = itens + itens.replace(/alt="[^"]*"/g, 'alt=""');
  }

  // Todo link com data-zap abre o WhatsApp já com a mensagem "Vim do site",
  // para a cliente saber de onde veio o contato.
  document.querySelectorAll('a[data-zap]').forEach(function (a) {
    a.href = linkZap(a.getAttribute('data-zap'));
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // menu no celular
  var botao = document.querySelector('.menu-botao');
  var menu = document.querySelector('.menu');
  if (botao && menu) {
    botao.addEventListener('click', function () {
      botao.setAttribute('aria-expanded', menu.classList.toggle('aberto'));
    });
  }

  // "Qual é o seu sonho?" — monta a mensagem conforme o perfil escolhido
  var form = document.querySelector('#sonho');
  if (form) {
    var balao = form.querySelector('.balao');
    var enviar = form.querySelector('.botao-zap');
    var montar = function () {
      var v = function (n) { var e = form.querySelector('input[name="' + n + '"]:checked'); return e ? e.value : ''; };
      var raca = v('raca');
      var det = [v('sexo'), v('tamanho'), v('cor')].filter(Boolean);
      var msg = 'Oi! Vim do site. Meu sonho é um filhote' + (raca ? ' de ' + raca : '') + (det.length ? ': ' + det.join(', ') : '') + '. Quais filhotes estão disponíveis?';
      balao.textContent = msg;
      enviar.href = linkZap(msg);
    };
    form.addEventListener('change', montar);
    montar();
  }

  // setas do carrossel
  document.querySelectorAll('.carrossel').forEach(function (c) {
    var trilho = c.querySelector('.trilho');
    c.querySelectorAll('.seta').forEach(function (s) {
      s.addEventListener('click', function () {
        var passo = trilho.querySelector('.slide').offsetWidth + 12;
        trilho.scrollBy({ left: s.classList.contains('seta-vai') ? passo : -passo, behavior: 'smooth' });
      });
    });
  });

  // fade-in: os blocos aparecem suavemente quando entram na tela
  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !semMovimento) {
    var alvos = document.querySelectorAll('main h1, main h2, main .lead, .acoes, .nota, .mosaico, .raca, .kit li, .sonho, .dupla > img, .dupla > div > p, .galeria figure, .carrossel, .telefones');
    var olho = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visivel');
        olho.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    alvos.forEach(function (el) {
      var irmaos = el.parentNode.children, pos = Array.prototype.indexOf.call(irmaos, el);
      el.style.transitionDelay = (el.matches('.kit li, .galeria figure, .raca') ? (pos % 5) * 80 : 0) + 'ms';
      el.classList.add('surgir');
      olho.observe(el);
    });
  }
})();
