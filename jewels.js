// ===========================================================
// COGNATI — catálogo (dados de demonstração)
// Se supabaseUrl/supabaseAnonKey estiverem preenchidos em main.js,
// o site busca o catálogo real no banco. Caso contrário, usa a lista abaixo.
// ===========================================================

const ICONE_CAT = { aliancas:'ic-alianca', relogios:'ic-relogio', colares:'ic-colar' };
const LABEL_CAT = { aliancas:'Alianças', relogios:'Relógios', colares:'Colares & Acessórios' };

const CATALOGO_PADRAO = {

  aliancas: { label:"Alianças", icon:"ic-alianca", items:[
    { nome:"Aliança Compromisso 18k", slug:"alianca-compromisso-18k", foto:null, preco:1890.00, material:"Ouro 18k", peso:"por grama", genero:"Unissex", nova:true, desc:"Aliança de compromisso em ouro 18k, acabamento liso e polido. Peça clássica, atemporal." },
    { nome:"Aliança Trabalhada 18k", slug:"alianca-trabalhada-18k", foto:null, preco:2190.00, material:"Ouro 18k", peso:"por grama", genero:"Unissex", nova:true, desc:"Aliança em ouro 18k com friso trabalhado, para quem busca um toque de sofisticação a mais." },
    { nome:"Aliança Anatômica 18k", slug:"alianca-anatomica-18k", foto:null, preco:2050.00, material:"Ouro 18k", peso:"por grama", genero:"Unissex", nova:false, desc:"Formato anatômico que acompanha a curva do dedo, para um encaixe mais confortável no dia a dia." },
    { nome:"Aliança Ouro 416", slug:"alianca-ouro-416", foto:null, preco:990.00, material:"Ouro 416 (10k)", peso:"por grama", genero:"Unissex", nova:false, desc:"Opção em ouro 416, mais em conta sem abrir mão do brilho e da durabilidade." },
    { nome:"Par de Alianças Diamantadas", slug:"par-aliancas-diamantadas", foto:null, preco:3490.00, material:"Ouro 18k", peso:"o par", genero:"Casal", nova:true, desc:"Par de alianças com acabamento diamantado, brilho intenso. Vendido em par." }
  ]},

  relogios: { label:"Relógios", icon:"ic-relogio", items:[
    { nome:"Relógio Feminino Aço Dourado", slug:"relogio-feminino-aco-dourado", foto:null, preco:459.00, material:"Aço banhado a ouro", peso:"—", genero:"Feminino", nova:true, desc:"Relógio feminino em aço banhado a ouro, pulseira de elos, visor delicado." },
    { nome:"Relógio Masculino Aço Prata", slug:"relogio-masculino-aco-prata", foto:null, preco:519.00, material:"Aço inoxidável", peso:"—", genero:"Masculino", nova:false, desc:"Relógio masculino robusto, caixa em aço inoxidável, resistente à água." },
    { nome:"Relógio Feminino Pulseira Elos", slug:"relogio-feminino-pulseira-elos", foto:null, preco:389.00, material:"Aço dourado", peso:"—", genero:"Feminino", nova:false, desc:"Relógio com pulseira de elos finos, visor pequeno, ideal para o dia a dia." }
  ]},

  colares: { label:"Colares & Acessórios", icon:"ic-colar", items:[
    { nome:"Colar Coração Cravejado", slug:"colar-coracao-cravejado", foto:null, preco:690.00, material:"Ouro 18k", peso:"por grama", genero:"Feminino", nova:true, desc:"Colar com pingente de coração cravejado em zircônias, corrente veneziana." },
    { nome:"Colar Camada Dupla", slug:"colar-camada-dupla", foto:null, preco:590.00, material:"Ouro 18k", peso:"por grama", genero:"Feminino", nova:false, desc:"Colar de duas camadas sobrepostas, tendência para compor looks do dia a dia." },
    { nome:"Pingente Ponto de Luz", slug:"pingente-ponto-de-luz", foto:null, preco:410.00, material:"Ouro 18k", peso:"por grama", genero:"Feminino", nova:false, desc:"Pingente clássico ponto de luz, discreto e elegante, para uso diário." }
  ]}
};

// Slugs que têm página própria gerada (produto-<slug>.html), com prévia de
// imagem no WhatsApp. Qualquer produto que NÃO esteja nesta lista (ou seja,
// qualquer coisa adicionada depois pelo admin) usa a página genérica
// produto.html?slug=... — que funciona para qualquer produto do banco,
// sem precisar gerar arquivo novo nem publicar de novo o site.
const SEED_SLUGS = new Set(Object.values(CATALOGO_PADRAO).flatMap(c => c.items.map(p => p.slug)));

function fmtPreco(v){
  return v.toLocaleString('pt-BR', { minimumFractionDigits:2, maximumFractionDigits:2 });
}

async function carregarCatalogo(){
  const { supabaseUrl, supabaseAnonKey } = window.LOJA;
  if(!supabaseUrl || !supabaseAnonKey) return CATALOGO_PADRAO;

  try{
    const resp = await fetch(`${supabaseUrl}/rest/v1/produtos?select=*&order=criado_em.desc`, {
      headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` }
    });
    if(!resp.ok) throw new Error('Falha ao buscar produtos');
    const rows = await resp.json();
    if(!Array.isArray(rows) || rows.length === 0) return CATALOGO_PADRAO;

    const catalogo = {};
    Object.keys(CATALOGO_PADRAO).forEach(k => { catalogo[k] = { label: LABEL_CAT[k], icon: ICONE_CAT[k], items: [] }; });
    rows.forEach(r => {
      const cat = r.categoria;
      if(!catalogo[cat]) catalogo[cat] = { label: cat, icon:'ic-colar', items: [] };
      catalogo[cat].items.push({
        nome: r.nome, slug: r.slug, foto: r.foto || null, preco: Number(r.preco),
        material: r.material, peso: r.peso, genero: r.genero,
        nova: !!r.novo, desc: r.descricao || '', dbId: r.id
      });
    });
    return catalogo;
  }catch(e){
    console.warn('Não foi possível carregar o Supabase, usando catálogo padrão.', e);
    return CATALOGO_PADRAO;
  }
}

function linkDoProduto(slug){
  return SEED_SLUGS.has(slug) ? `produto-${slug}.html` : `produto.html?slug=${encodeURIComponent(slug)}`;
}

function productCardHTML(catKey, p){
  const icon = ICONE_CAT[catKey] || 'ic-colar';
  const media = p.foto
    ? `<img src="${p.foto}" alt="${p.nome}" loading="lazy">`
    : `<svg><use href="icons.svg#${icon}"></use></svg>`;
  return `
    <a class="pcard" href="${linkDoProduto(p.slug)}">
      <div class="pcard-media">
        ${media}
        ${p.nova ? '<span class="pcard-badge">Novidade</span>' : ''}
      </div>
      <div class="pcard-body">
        <h3>${p.nome}</h3>
        <p class="pcard-sub">${p.material}</p>
        <div class="pcard-price">R$ ${fmtPreco(p.preco)}</div>
        <div class="pcard-cta">Ver peça <span>→</span></div>
      </div>
    </a>`;
}

function initCategoryPage(catKey, gridId){
  const grid = document.getElementById(gridId);
  grid.innerHTML = `<div class="empty-state">Carregando peças…</div>`;
  carregarCatalogo().then(catalogo => {
    const items = (catalogo[catKey] && catalogo[catKey].items) || [];
    grid.innerHTML = items.length
      ? items.map(p => productCardHTML(catKey, p)).join('')
      : `<div class="empty-state">Nenhuma peça encontrada nesta categoria.</div>`;
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  });
}

function initTodasPage(gridId){
  const grid = document.getElementById(gridId);
  let filtro = null;
  let catalogo = {};

  function render(){
    let flat = [];
    Object.keys(catalogo).forEach(key => {
      catalogo[key].items.forEach(p => flat.push({cat:key, p}));
    });
    if(filtro) flat = flat.filter(d => d.cat === filtro);
    grid.innerHTML = flat.length
      ? flat.map(d => productCardHTML(d.cat, d.p)).join('')
      : `<div class="empty-state">Nenhuma peça encontrada.</div>`;
  }

  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      filtro = (filtro === btn.dataset.filterCat) ? null : btn.dataset.filterCat;
      document.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.toggle('is-active', b.dataset.filterCat === filtro));
      render();
    });
  });

  grid.innerHTML = `<div class="empty-state">Carregando catálogo…</div>`;
  carregarCatalogo().then(data => { catalogo = data; render(); });
}

// Busca uma peça pelo slug em todo o catálogo (usado pela página genérica
// de produto e para "hidratar" com dados ao vivo as páginas de exemplo).
async function buscarProdutoPorSlug(slug){
  const catalogo = await carregarCatalogo();
  for(const cat of Object.keys(catalogo)){
    const p = catalogo[cat].items.find(x => x.slug === slug);
    if(p) return { cat, p };
  }
  return null;
}
