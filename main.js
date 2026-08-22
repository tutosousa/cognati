// ===========================================================
// COGNATI ALIANÇA DE OURO — configuração da loja
// Troque os valores abaixo pelos reais
// ===========================================================
window.LOJA = {
  whatsapp: '5581998026655', // <-- SUBSTITUA pelo WhatsApp real da Cognati
  nome: 'COGNATI',

  // <-- SUBSTITUA pelo domínio real DEPOIS de publicar o site.
  // É esse endereço que entra no link enviado ao WhatsApp — é ele que o
  // WhatsApp acessa pra buscar a imagem da joia e montar a prévia na
  // conversa. Sem publicar com esse domínio, a prévia com imagem não aparece.
  siteUrl: 'https://cognati.com.br',

  // <-- COLE AQUI a "Project URL" e a chave "anon public" do SEU projeto
  // Supabase (Project Settings → API), depois de rodar o supabase-setup.sql.
  // Preenchendo isso, o site passa a buscar o catálogo no banco de dados
  // (o admin.html só funciona de verdade depois disso). Deixe em branco
  // ('') enquanto não tiver o seu projeto — o site usa o catálogo padrão
  // do arquivo jewels.js.
  supabaseUrl: 'https://zuvgeefkubormxzmsinf.supabase.co',
  supabaseAnonKey: 'sb_publishable_d7tkgLws1j5kRa50y3xBgQ_tEGiVqru'
};

function whatsLink(mensagem){
  const msg = encodeURIComponent(mensagem);
  const w = window.LOJA.whatsapp;
  const base = /^https?:\/\//i.test(w) ? w : `https://wa.me/${w}`;
  return `${base}?text=${msg}`;
}

function produtoLink(slug){
  // usa a página própria quando ela existe (melhor prévia no WhatsApp);
  // senão usa a página genérica de produto (funciona pra qualquer peça)
  const path = (typeof SEED_SLUGS !== 'undefined' && SEED_SLUGS.has(slug))
    ? `produto-${slug}.html`
    : `produto.html?slug=${encodeURIComponent(slug)}`;
  return `${window.LOJA.siteUrl}/${path}`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-whats]').forEach(el => {
    el.href = whatsLink(el.getAttribute('data-whats'));
    el.target = '_blank';
    el.rel = 'noopener';
  });

  const items = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && items.length){
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    }, {threshold:.15});
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('in'));
  }
});
