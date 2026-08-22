// ===========================================================
// COGNATI — layout compartilhado (header, footer, painel de categorias)
// ===========================================================

const CATEGORIAS_MENU = [
  ['aliancas', 'Alianças'],
  ['relogios', 'Relógios'],
  ['colares', 'Colares & Acessórios']
];

function categoriaHref(key){ return key + '.html'; }

function headerHTML(activeKey){
  const panelLinks = CATEGORIAS_MENU.map(([key, label]) =>
    `<a href="${categoriaHref(key)}" class="${activeKey===key?'is-active':''}">${label}</a>`
  ).join('');

  return `
  <div class="announce">
    <a href="#" data-whats="Olá! Quero saber mais sobre a Cognati Aliança de Ouro.">JOALHERIA E RELOJOARIA EM SURUBIM-PE &nbsp;|&nbsp; <strong>FALE COM A GENTE →</strong></a>
  </div>

  <header class="site-header">
    <div class="header-inner">
      <a href="index.html" class="brand">
        <svg class="brand-mark"><use href="icons.svg#ic-selo"></use></svg>
        <span class="brand-name">Cognati<span>Aliança de Ouro</span></span>
      </a>

      <nav class="main-nav" id="mainNav">
        <a href="index.html" ${activeKey==='home' ? 'aria-current="page"' : ''}>Início</a>
        <button type="button" class="nav-cat-trigger" id="catTrigger">Categorias <svg><use href="icons.svg#ic-chevron"></use></svg></button>
        <a href="todas.html" ${activeKey==='todas' ? 'aria-current="page"' : ''}>Catálogo</a>
        <a href="contato.html" ${activeKey==='contato' ? 'aria-current="page"' : ''}>Contato</a>
      </nav>

      <div class="header-actions">
        <button type="button" class="icon-btn" id="searchTrigger" aria-label="Buscar">
          <svg><use href="icons.svg#ic-search"></use></svg>
        </button>
        <a class="icon-btn" data-whats="Olá! Quero ver minha lista de favoritos na Cognati." aria-label="Favoritos">
          <svg><use href="icons.svg#ic-heart"></use></svg>
        </a>
        <a class="icon-btn" data-whats="Olá! Vim do site da Cognati Aliança de Ouro." aria-label="WhatsApp">
          <svg><use href="icons.svg#ic-whats"></use></svg>
        </a>
        <button class="nav-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>

  <div class="search-overlay" id="searchOverlay" aria-hidden="true">
    <form class="search-box" id="searchForm">
      <svg><use href="icons.svg#ic-search"></use></svg>
      <input type="text" id="searchInput" placeholder="Busque por aliança, relógio, colar..." autocomplete="off">
      <button type="button" class="search-close" id="searchClose" aria-label="Fechar busca"><svg><use href="icons.svg#ic-close"></use></svg></button>
    </form>
  </div>

  <div class="cat-panel-backdrop" id="catBackdrop"></div>
  <aside class="cat-panel" id="catPanel" aria-hidden="true">
    <button class="cat-panel-close" id="catClose" aria-label="Fechar"><svg><use href="icons.svg#ic-close"></use></svg></button>
    <nav class="cat-panel-nav">
      <a href="todas.html" class="cat-panel-all">Ver catálogo completo</a>
      ${panelLinks}
    </nav>
  </aside>
  `;
}

function footerHTML(){
  const cols1 = CATEGORIAS_MENU.map(([key,label]) => `<li><a href="${categoriaHref(key)}">${label}</a></li>`).join('');
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <a href="index.html" class="brand">
          <svg class="brand-mark"><use href="icons.svg#ic-selo"></use></svg>
          <span class="brand-name">COGNATI</span>
        </a>
        <p>Joalheria e relojoaria em Surubim-PE. Alianças, relógios e acessórios em ouro — 50 anos de tradição.</p>
      </div>
      <div class="footer-col">
        <h5>Catálogo</h5>
        <ul>${cols1}<li><a href="todas.html">Ver todos</a></li></ul>
      </div>
      <div class="footer-col">
        <h5>Loja</h5>
        <ul>
          <li><a href="contato.html">Contato</a></li>
          <li><a href="contato.html#trocas">Trocas e garantia</a></li>
          <li><a href="contato.html#localizacao">Localização</a></li>
          <li><a href="admin.html">Área do administrador</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Redes</h5>
        <ul>
          <li><a href="https://instagram.com/cognatialiancadeouro" target="_blank" rel="noopener">@cognatialiancadeouro</a></li>
          <li><a href="#" data-whats="Olá! Vim do site da Cognati Aliança de Ouro.">WhatsApp</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Cognati Aliança de Ouro. Todos os direitos reservados.</span>
      <span>Surubim · Pernambuco</span>
    </div>
  </footer>`;
}

function mountLayout(activeKey){
  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if(h) h.outerHTML = headerHTML(activeKey);
  if(f) f.outerHTML = footerHTML();

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if(toggle && nav){
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  const catTrigger = document.getElementById('catTrigger');
  const catPanel = document.getElementById('catPanel');
  const catBackdrop = document.getElementById('catBackdrop');
  const catClose = document.getElementById('catClose');
  function openCat(){ catPanel.classList.add('open'); catBackdrop.classList.add('open'); catPanel.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  function closeCat(){ catPanel.classList.remove('open'); catBackdrop.classList.remove('open'); catPanel.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
  if(catTrigger){
    catTrigger.addEventListener('click', openCat);
    catClose.addEventListener('click', closeCat);
    catBackdrop.addEventListener('click', closeCat);
    document.addEventListener('keydown', e => { if(e.key==='Escape') closeCat(); });
  }

  const searchTrigger = document.getElementById('searchTrigger');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  if(searchTrigger){
    searchTrigger.addEventListener('click', () => {
      searchOverlay.classList.add('open'); searchOverlay.setAttribute('aria-hidden','false');
      setTimeout(() => searchInput.focus(), 100);
    });
    searchClose.addEventListener('click', () => { searchOverlay.classList.remove('open'); searchOverlay.setAttribute('aria-hidden','true'); });
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      const termo = searchInput.value.trim();
      if(!termo) return;
      window.open(whatsLink(`Olá! Estou procurando: "${termo}" na Cognati. Vocês têm disponível?`), '_blank', 'noopener');
    });
  }

  document.querySelectorAll('[data-whats]').forEach(el => {
    el.href = whatsLink(el.getAttribute('data-whats'));
    if(!el.target){ el.target = '_blank'; el.rel = 'noopener'; }
  });
}
