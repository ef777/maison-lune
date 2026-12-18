const products = [
  {id:'ruby', name:'Ruby Saten Gecelik', color:'Bordo', category:'night', badge:'Öne çıkan', price:1190, position:'36%', sizes:['S','M','L','XL'], description:'Siyah dantel yakalı, ince askılı bordo saten gecelik.'},
  {id:'body', name:'Éclipse Dantelli Body', color:'Siyah', category:'fantasy', badge:'Fantezi', price:890, position:'40%', sizes:['75','80','85','90'], description:'Dantelli kupları ve ince askıları olan siyah fantezi body.'},
  {id:'ivory', name:'Perle Saten Sabahlık', color:'Ekru', category:'night', badge:'Gelin seçkisi', price:1490, position:'37%', sizes:['S/M','L/XL'], description:'Geniş kollu, kuşaklı ekru saten sabahlık.'},
  {id:'flora', name:'Flora Dantel Bralet', color:'Siyah', category:'intimates', badge:'Dantel', price:590, position:'52%', sizes:['XS','S','M','L'], description:'Üçgen kuplu ve ince askılı, çiçek desenli siyah dantel bralet.'},
  {id:'midnight', name:'Minuit Uzun Saten Gecelik', color:'Siyah', category:'night', badge:'Yeni', price:1390, position:'31%', sizes:['S','M','L','XL'], description:'Dantel yakalı, uzun siyah saten gecelik.'},
  {id:'hero', name:'Velours Dantelli Mini Gecelik', color:'Siyah', category:'fantasy', badge:'Çok satan', price:990, position:'34%', sizes:['S','M','L'], description:'İnce askılı ve V yakalı, dantel detaylı mini gecelik.'},
  {id:'noir', name:'Noir İnce Askılı Gecelik', color:'Siyah', category:'night', badge:'Saten', price:790, position:'48%', sizes:['S','M','L','XL'], description:'Dantel kuplu, ince askılı siyah saten gecelik.'}
];

const categories = {
  all:'Tüm Koleksiyon',
  intimates:'İç Giyim',
  fantasy:'Fantezi Giyim',
  night:'Gecelik & Sabahlık'
};

const megaConfigs = {
  women: {
    heading:'Kadınlar İçin',
    links:[
      {label:'Jartiyer & Body', category:'fantasy', meta:'2'},
      {label:'Fantezi Elbise', product:'hero', meta:'Yeni'},
      {label:'Saten Gecelik', category:'night', meta:'4'},
      {label:'Bralet & Sütyen', category:'intimates', meta:'1'},
      {label:'Gelin Sabahlığı', product:'ivory', meta:'Ekru'},
      {label:'Bordo Seçkisi', color:'Bordo', meta:'Özel'}
    ],
    visuals:[
      {id:'body', label:'Fantezi Body'},
      {id:'ruby', label:'Saten Gecelik'},
      {id:'flora', label:'Dantel Bralet'}
    ],
    promo:{
      img:'hero',
      title:'Geceye Dokunan',
      subtitle:'Fantezi & Dantel',
      cta:'ÜRÜNLERİ İNCELE',
      category:'fantasy'
    }
  },
  fantasy: {
    heading:'Fantezi Giyim',
    links:[
      {label:'Tüm Fantezi Parçalar', category:'fantasy', meta:'2'},
      {label:'Éclipse Dantelli Body', product:'body', meta:'890 TL'},
      {label:'Velours Mini Gecelik', product:'hero', meta:'990 TL'},
      {label:'Siyah Gece Klasikleri', color:'Siyah', meta:'5'},
      {label:'Bordo Saten Tutkusu', color:'Bordo', meta:'1'}
    ],
    visuals:[
      {id:'body', label:'Dantelli Body'},
      {id:'hero', label:'Mini Gecelik'},
      {id:'noir', label:'Siyah Saten'}
    ],
    promo:{
      img:'body',
      title:'Cesur Silüetler',
      subtitle:'Dantel & Transparan',
      cta:'FANTEZİYİ KEŞFET',
      category:'fantasy'
    }
  },
  night: {
    heading:'Gecelik & Sabahlık',
    links:[
      {label:'Tüm Gecelikler', category:'night', meta:'4'},
      {label:'Ruby Bordo Gecelik', product:'ruby', meta:'1.190 TL'},
      {label:'Minuit Uzun Gecelik', product:'midnight', meta:'1.390 TL'},
      {label:'Perle Gelin Sabahlığı', product:'ivory', meta:'1.490 TL'},
      {label:'Noir İnce Askılı', product:'noir', meta:'790 TL'}
    ],
    visuals:[
      {id:'ruby', label:'Bordo Saten'},
      {id:'ivory', label:'Gelin Sabahlığı'},
      {id:'midnight', label:'Uzun Gecelik'}
    ],
    promo:{
      img:'ivory',
      title:'İpeksi Zarafet',
      subtitle:'Gelin & Sabahlık',
      cta:'SERİYİ İNCELE',
      category:'night'
    }
  }
};

const paths = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',
  heart:'<path d="M20.8 8.6c0 4-8.8 9.5-8.8 9.5s-8.8-5.5-8.8-9.5a4.4 4.4 0 0 1 8.8-.9 4.4 4.4 0 0 1 8.8.9Z"/>',
  cart:'<path d="M5 8h14l1.1 12H3.9L5 8Z"/><path d="M9 9V6a3 3 0 1 1 6 0v3"/>',
  bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/>',
  diagonal:'<path d="M6 18 18 6M8 6h10v10"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h12"/>',
  left:'<path d="m15 18-6-6 6-6"/>',
  right:'<path d="m9 18 6-6-6-6"/>',
  lock:'<rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/>',
  truck:'<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  sparkle:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>'
};

const FREE_SHIPPING_THRESHOLD = 2000;
const COUPON_CODE = 'LUNE15';
const COUPON_RATE = 0.15;

const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
const money = new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0});
const get = id => products.find(product => product.id === id);

const read = key => {
  try {
    const value = JSON.parse(localStorage.getItem('maison-lune-'+key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};
const persist = (key,value) => {
  try { localStorage.setItem('maison-lune-'+key,JSON.stringify(value)); } catch {}
};

let favorites = read('favorites').filter(id => get(id));
let cart = read('cart').filter(line => line && get(line.id)?.sizes.includes(line.size) && Number.isInteger(line.qty) && line.qty > 0);
let couponApplied = localStorage.getItem('maison-lune-coupon') === COUPON_CODE;
let category = 'all';
let colorFilter = 'all';
let query = '';
let currentPanel = '';
let activeMega = '';
let megaCloseTimer;
let currentSlide = 0;
let slideTimer;
let statusTimer;

const masthead = document.querySelector('#masthead');
const megaMenu = document.querySelector('#mega-menu');
const megaBackdrop = document.querySelector('#mega-backdrop');
const megaHeading = document.querySelector('#mega-heading');
const megaList = document.querySelector('#mega-list');
const megaVisuals = document.querySelector('#mega-visuals');
const megaPromo = document.querySelector('#mega-promo');
const mobileDrawer = document.querySelector('#mobile-drawer');
const mobileMenuBtn = document.querySelector('#mobile-menu-open');
const slides = Array.from(document.querySelectorAll('.slide'));
const dots = Array.from(document.querySelectorAll('#slider-dots button'));
const heroSlider = document.querySelector('#hero-slider');
const grid = document.querySelector('#product-grid');
const panel = document.querySelector('#panel');
const panelContents = document.querySelector('#panel-content');
const panelTitle = document.querySelector('#panel-title');
const catalog = document.querySelector('#koleksiyon');
const sort = document.querySelector('#sort');
const status = document.querySelector('#status');

const picture = (product, cssClass = '') => '<img class="'+cssClass+'" style="--photo-position:'+product.position+'" src="assets/'+product.id+'.webp" alt="'+product.name+'" loading="lazy">';
const productButton = (product,label) => '<button type="button" class="product-name" data-product="'+product.id+'">'+label+'</button>';
const favoriteButton = product => '<button type="button" class="icon-button favorite" data-favorite="'+product.id+'" aria-label="'+product.name+' favorisi" aria-pressed="'+favorites.includes(product.id)+'">'+icon('heart')+'</button>';
const cartCount = () => cart.reduce((total,line) => total + line.qty,0);
const fold = value => value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/ı/g,'i');

/* Hero Slider */
function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentSlide));
}
function startSlider() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    if (!activeMega && !panel.open && !mobileDrawer.open) goToSlide(currentSlide + 1);
  }, 6000);
}
heroSlider.addEventListener('mouseenter', () => clearInterval(slideTimer));
heroSlider.addEventListener('mouseleave', startSlider);
document.querySelector('#slider-prev').addEventListener('click', () => { goToSlide(currentSlide - 1); startSlider(); });
document.querySelector('#slider-next').addEventListener('click', () => { goToSlide(currentSlide + 1); startSlider(); });
dots.forEach(dot => dot.addEventListener('click', () => { goToSlide(Number(dot.dataset.goto)); startSlider(); }));

/* Mega-Menu (Hover + Click) */
function openMega(key) {
  clearTimeout(megaCloseTimer);
  const config = megaConfigs[key] || megaConfigs.women;
  activeMega = key;
  megaHeading.textContent = config.heading;

  megaList.innerHTML = config.links.map(link => {
    const attrs = link.product
      ? 'data-mega-product="'+link.product+'"'
      : link.color
        ? 'data-mega-color="'+link.color+'"'
        : 'data-mega-category="'+link.category+'"';
    return '<li><button type="button" '+attrs+'>'+link.label+'<span>'+link.meta+'</span></button></li>';
  }).join('');

  megaVisuals.innerHTML = config.visuals.map(item => {
    const p = get(item.id);
    return '<button type="button" class="mega-card" data-mega-product="'+p.id+'">'+
      '<div class="mega-card-media">'+picture(p)+'</div>'+
      '<strong>'+item.label+'</strong></button>';
  }).join('');

  const pr = config.promo;
  megaPromo.innerHTML =
    '<img src="assets/'+pr.img+'.webp" alt="'+pr.title+'" loading="lazy">'+
    '<div class="mega-promo-body">'+
      '<h3>'+pr.title+'</h3>'+
      '<p>'+pr.subtitle+'</p>'+
      '<button type="button" class="mega-promo-btn" data-mega-category="'+pr.category+'">'+pr.cta+'</button>'+
    '</div>';

  document.querySelectorAll('[data-mega-trigger]').forEach(btn => {
    btn.setAttribute('aria-expanded', String(btn.dataset.megaTrigger === key));
  });
  megaMenu.hidden = false;
  megaBackdrop.hidden = false;
  masthead.classList.add('is-open');
}

function closeMega() {
  if (!activeMega) return;
  activeMega = '';
  megaMenu.hidden = true;
  megaBackdrop.hidden = true;
  masthead.classList.remove('is-open');
  document.querySelectorAll('[data-mega-trigger]').forEach(btn => btn.setAttribute('aria-expanded','false'));
}

document.querySelectorAll('[data-mega-trigger]').forEach(trigger => {
  trigger.addEventListener('mouseenter', () => {
    if (window.innerWidth > 1024) openMega(trigger.dataset.megaTrigger);
  });
});
masthead.addEventListener('mouseleave', () => {
  if (window.innerWidth > 1024 && activeMega) {
    megaCloseTimer = setTimeout(closeMega, 180);
  }
});
masthead.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));

/* Counts & Mobile Cards */
function updateCounts() {
  document.querySelectorAll('[data-count-for]').forEach(el => {
    const key = el.dataset.countFor;
    const count = key === 'all' ? products.length : products.filter(p => p.category === key).length;
    el.textContent = el.classList.contains('chip-count') ? '('+count+')' : count+' parça';
  });
}

function renderMobileCategoryCards() {
  const container = document.querySelector('#mobile-category-cards');
  const cards = [
    {cat:'all', label:'Tüm Koleksiyon', img:'ruby', count:products.length},
    {cat:'fantasy', label:'Fantezi Giyim', img:'body', count:products.filter(p => p.category === 'fantasy').length},
    {cat:'night', label:'Gecelik & Sabahlık', img:'midnight', count:products.filter(p => p.category === 'night').length},
    {cat:'intimates', label:'İç Giyim', img:'flora', count:products.filter(p => p.category === 'intimates').length}
  ];
  container.innerHTML = cards.map(item =>
    '<button type="button" class="mobile-cat-card" data-mobile-cat="'+item.cat+'">'+
    '<img src="assets/'+item.img+'.webp" alt="'+item.label+'" loading="lazy">'+
    '<span>'+item.label+'<small>'+item.count+' parça</small></span></button>'
  ).join('');
}

/* Catalog */
function renderCatalog() {
  const matches = products.filter(product => {
    const catMatch = category === 'all' || product.category === category;
    const colorMatch = colorFilter === 'all' || product.color === colorFilter;
    const queryMatch = !query || fold(product.name+' '+product.color+' '+categories[product.category]+' '+product.description).includes(fold(query));
    return catMatch && colorMatch && queryMatch;
  });

  if (sort.value !== 'featured') {
    const direction = sort.value === 'low' ? 1 : -1;
    matches.sort((a,b) => direction*(a.price-b.price));
  }

  document.querySelector('#catalog-title').textContent = colorFilter !== 'all'
    ? colorFilter+' · '+categories[category]
    : categories[category];
  document.querySelector('#result-count').textContent = matches.length+' ürün';
  document.querySelectorAll('.chips button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.category === category)));
  document.querySelectorAll('.color-pill').forEach(pill => pill.setAttribute('aria-pressed', String(pill.dataset.color === colorFilter)));

  const queryBar = document.querySelector('#query-bar');
  queryBar.hidden = !query && colorFilter === 'all';
  if (!queryBar.hidden) {
    const parts = [];
    if (query) parts.push('<button type="button" data-clear="query">“'+query+'” aramasını temizle</button>');
    if (colorFilter !== 'all') parts.push('<button type="button" data-clear="color">Renk: '+colorFilter+' ×</button>');
    parts.push('<button type="button" data-clear="all">Tüm filtreleri sıfırla</button>');
    queryBar.innerHTML = parts.join('');
  }

  grid.innerHTML = matches.map((product, idx) =>
    '<article class="product" style="animation-delay:'+(idx*35)+'ms">'+
      '<div class="product-stage">'+
        '<button type="button" class="product-media" data-product="'+product.id+'" aria-label="'+product.name+' ayrıntıları">'+picture(product)+'</button>'+
        (product.badge ? '<span class="product-badge">'+product.badge+'</span>' : '')+
        favoriteButton(product)+
        '<div class="quick-add" aria-label="Hızlı beden ekle">'+
          '<span class="quick-add-label">Hızlı ekle</span>'+
          '<div class="quick-sizes">'+product.sizes.map(size =>
            '<button type="button" data-quick-add="'+product.id+'" data-size="'+size+'">'+size+'</button>'
          ).join('')+'</div>'+
        '</div>'+
      '</div>'+
      '<div class="product-meta">'+
        '<h3>'+productButton(product,product.name)+'</h3>'+
        '<strong class="price">'+money.format(product.price)+'</strong>'+
        '<p>'+product.color+' · '+categories[product.category]+'</p>'+
      '</div>'+
    '</article>'
  ).join('') || '<p class="empty">Bu filtrelere uygun ürün bulunamadı. Filtreleri temizleyip tekrar deneyebilirsin.</p>';
}

function updateHeaderBadges() {
  const cartBtn = document.querySelector('[data-open="cart"]');
  const count = cartCount();
  cartBtn.innerHTML = icon('cart')+'<span class="bag-count" '+(count ? '' : 'hidden')+' aria-hidden="true">'+count+'</span>';
  cartBtn.setAttribute('aria-label','Sepet, '+count+' ürün');

  const favBtn = document.querySelector('[data-open="favorites"]');
  favBtn.innerHTML = icon('heart')+'<span class="badge-count" '+(favorites.length ? '' : 'hidden')+' aria-hidden="true">'+favorites.length+'</span>';
  favBtn.setAttribute('aria-label','Favoriler, '+favorites.length+' ürün');
}

function addToCart(id, size, openDrawer = true) {
  const product = get(id);
  if (!product) return;
  const existing = cart.find(line => line.id === id && line.size === size);
  if (existing) existing.qty += 1;
  else cart.push({id, size, qty:1});
  persist('cart', cart);
  updateHeaderBadges();
  announce(product.name+' ('+size+') sepete eklendi');
  if (openDrawer) show('cart');
}

function announce(message) {
  status.textContent = message;
  status.classList.add('visible');
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => status.classList.remove('visible'), 2500);
}

const sources = [
  ['Ruby gecelik','https://midnightdivas.com/products/mandy-muse-satin-slip-red'],
  ['Éclipse body','https://www.trendyol.com/kutaf/kadin-dolgulu-dantelli-body-bustiyer-gorunumlu-citcitli-ic-giyim-p-1222566762'],
  ['Perle sabahlık','https://thebragenie.com/collections/wedding-night'],
  ['Flora bralet','https://id.carousell.com/p/h-m-hnm-black-lace-bra-bralette-underwear-lingerie-bh-renda-brukat-brokat-hitam-wanita-1111953439/'],
  ['Minuit gecelik','https://www.trendyol-milla.com/trendyolmilla/siyah-dantelli-sirt-detayli-ip-askili-saten-dokuma-gecelik-thmss24gc00003-p-835844848'],
  ['Velours gecelik','https://www.legit.co.za/products/satin-lace-chemise-black-38213602'],
  ['Noir gecelik','https://www.trendyol.com/qkk/gogus-dantelli-siyah-saten-gecelik-sik-ve-zarif-mini-uyku-elbisesi-p-1137317446']
];

function renderLiveSearch(term) {
  const box = panelContents.querySelector('#live-results');
  if (!box) return;
  const clean = term.trim();
  const matches = clean
    ? products.filter(p => fold(p.name+' '+p.color+' '+categories[p.category]+' '+p.description).includes(fold(clean)))
    : products.slice(0, 4);
  box.innerHTML =
    '<p class="live-results-note">'+(clean ? matches.length+' eşleşen ürün' : 'Popüler aramalar')+'</p>'+
    (matches.map(item =>
      '<div class="line">'+picture(item)+'<div>'+productButton(item,item.name)+'<p>'+item.color+' · '+categories[item.category]+'</p></div><strong class="price">'+money.format(item.price)+'</strong></div>'
    ).join('') || '<p class="panel-note">Sonuç bulunamadı. “Saten”, “body” veya “bordo” deneyebilirsin.</p>');
}

function show(type, product) {
  closeMega();
  const wasOpen = panel.open;
  currentPanel = type;
  const titles = {
    search:'Ürün ara',
    campaigns:'Güncel kampanyalar',
    favorites:'Favorilerim',
    cart:'Sepetim',
    sources:'Görsel kaynakları',
    checkout:'Demo sipariş özeti'
  };
  panelTitle.textContent = product ? product.name : titles[type];

  if (type === 'product') {
    const related = products.filter(item => item.id !== product.id).slice(0, 2);
    panelContents.innerHTML =
      picture(product,'detail-photo')+
      '<div class="detail-head">'+
        '<strong class="price detail-price">'+money.format(product.price)+'</strong>'+
        favoriteButton(product)+
      '</div>'+
      '<p class="detail-tags">'+product.color+' · '+categories[product.category]+'</p>'+
      '<p class="detail-copy">'+product.description+'</p>'+
      '<div class="detail-perks"><span>%100 Gizli Paketleme</span><span>Aynı Gün Kargo</span></div>'+
      '<form class="detail-form" data-add="'+product.id+'">'+
        '<fieldset><legend>Beden seç</legend>'+
        '<div class="sizes">'+product.sizes.map((size, i) =>
          '<label><input type="radio" name="size" value="'+size+'" '+(i === 0 ? 'checked' : '')+' required><span>'+size+'</span></label>'
        ).join('')+'</div></fieldset>'+
        '<button class="button button-rose">Sepete ekle · '+money.format(product.price)+'</button>'+
      '</form>'+
      '<details class="size-guide"><summary>Beden rehberi</summary>'+
        '<table><thead><tr><th>Beden</th><th>Göğüs (cm)</th><th>Bel (cm)</th></tr></thead>'+
        '<tbody><tr><td>XS / 75</td><td>80–84</td><td>60–64</td></tr><tr><td>S / 80</td><td>85–89</td><td>65–69</td></tr><tr><td>M / 85</td><td>90–94</td><td>70–74</td></tr><tr><td>L–XL / 90</td><td>95–104</td><td>75–84</td></tr></tbody></table>'+
      '</details>'+
      '<div class="related-block"><h3>Bunları da beğenebilirsin</h3><div class="related-grid">'+
        related.map(item =>
          '<button type="button" class="related-card" data-product="'+item.id+'">'+picture(item)+'<div><strong>'+item.name+'</strong><span>'+money.format(item.price)+'</span></div></button>'
        ).join('')+
      '</div></div>';
  } else if (type === 'campaigns') {
    panelContents.innerHTML =
      '<div class="campaign-card">'+
        '<span>HOŞ GELDİN FIRSATI</span>'+
        '<h3>Sepette %15 İndirim</h3>'+
        '<p>Tüm saten gecelik, fantezi body ve gelin sabahlıklarında geçerli <strong>LUNE15</strong> kuponunu hemen aktif edebilirsin.</p>'+
        '<button type="button" class="button button-rose panel-action" data-apply-coupon>'+
          (couponApplied ? 'LUNE15 Kuponu Aktif ✓' : 'LUNE15 Kuponunu Uygula')+
        '</button>'+
      '</div>'+
      '<div class="campaign-card">'+
        '<span>ÜCRETSİZ KARGO</span>'+
        '<h3>2.000 TL ve Üzeri Ücretsiz</h3>'+
        '<p>Tüm siparişler dışarıdan içeriği belli olmayan gizli paketleme ile özenle hazırlanır.</p>'+
        '<button type="button" class="button button-outline panel-action" data-browse>Alışverişe devam et</button>'+
      '</div>';
  } else if (type === 'search') {
    panelContents.innerHTML =
      '<form class="search-form" role="search">'+
        '<input name="query" type="search" placeholder="Gecelik, dantel, bordo, body…" aria-label="Ürün adı veya renk">'+
        '<button class="button button-rose">Ara</button>'+
      '</form>'+
      '<div id="live-results" class="live-results"></div>';
    const input = panelContents.querySelector('input');
    input.value = query;
    renderLiveSearch(query);
    input.addEventListener('input', () => renderLiveSearch(input.value));
  } else if (type === 'favorites') {
    panelContents.innerHTML = favorites.map(get).map(item =>
      '<div class="line">'+picture(item)+'<div>'+productButton(item,item.name)+'<p>'+item.color+' · '+money.format(item.price)+'</p></div>'+favoriteButton(item)+'</div>'
    ).join('') || '<p>Favori listen henüz boş. Beğendiğin ürünlerin kalp ikonuna dokunarak buraya ekleyebilirsin.</p>';
  } else if (type === 'cart') {
    const subtotal = cart.reduce((total,line) => total+get(line.id).price*line.qty, 0);
    const discount = couponApplied ? Math.round(subtotal * COUPON_RATE) : 0;
    const grandTotal = subtotal - discount;
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - grandTotal);
    const progress = Math.min(100, Math.round((grandTotal / FREE_SHIPPING_THRESHOLD) * 100));

    const shippingHtml = cart.length
      ? '<div class="shipping-bar">'+(remaining > 0
          ? 'Ücretsiz gizli kargo için <strong>'+money.format(remaining)+'</strong> daha ekle.'
          : 'Tebrikler! <strong>Ücretsiz gizli kargo</strong> kazandın.')+
        '<div class="shipping-track"><div class="shipping-fill" style="width:'+progress+'%"></div></div></div>'
      : '';

    panelContents.innerHTML = cart.length
      ? shippingHtml + cart.map((line,index) => {
          const item = get(line.id);
          return '<div class="line">'+picture(item)+'<div>'+productButton(item,item.name)+'<p>Beden '+line.size+' · '+item.color+'</p>'+
            '<div class="quantity"><button type="button" data-line="'+index+'" data-step="-1" aria-label="'+item.name+' adedini azalt">−</button>'+
            '<span>'+line.qty+'</span><button type="button" data-line="'+index+'" data-step="1" aria-label="'+item.name+' adedini artır">+</button></div></div>'+
            '<strong class="price">'+money.format(item.price*line.qty)+'</strong></div>';
        }).join('')+
        '<form class="coupon-form"><input name="code" type="text" placeholder="Kupon kodu (LUNE15)" value="'+(couponApplied ? COUPON_CODE : '')+'" aria-label="Kupon kodu"><button class="button button-outline" type="submit">Uygula</button></form>'+
        '<div class="total-row"><span>Ara toplam</span><span>'+money.format(subtotal)+'</span></div>'+
        (discount ? '<div class="total-row discount"><span>LUNE15 (%15 indirim)</span><span>−'+money.format(discount)+'</span></div>' : '')+
        '<div class="total"><strong>Genel toplam</strong><strong class="price">'+money.format(grandTotal)+'</strong></div>'+
        '<button type="button" class="button button-rose panel-action" data-open="checkout">Demo siparişi incele</button>'+
        '<p class="panel-note">Bu örnek mağazada gerçek ödeme alınmaz.</p>'
      : '<p>Sepetin şu an boş.</p><button type="button" class="text-button" data-browse>Ürünleri keşfet</button>';
  } else if (type === 'checkout') {
    const subtotal = cart.reduce((total,line) => total+get(line.id).price*line.qty, 0);
    const discount = couponApplied ? Math.round(subtotal * COUPON_RATE) : 0;
    panelContents.innerHTML =
      '<p><strong>'+cartCount()+' ürün</strong> için <strong>'+money.format(subtotal - discount)+'</strong> tutarında demo sipariş özeti hazırlandı.</p>'+
      '<p class="panel-note">%100 gizli paketleme varsayılan olarak seçilidir. Demo modunda ödeme ve gönderim yapılmaz.</p>'+
      '<button type="button" class="button button-outline panel-action" data-open="cart">Sepete dön</button>';
  } else {
    panelContents.innerHTML = '<p>Fotoğraflar örnek katalogda kullanılmıştır.</p><ul class="source-list">'+sources.map(([label,url]) =>
      '<li><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a></li>'
    ).join('')+'</ul>';
  }

  if (!wasOpen) panel.showModal();
  if (type === 'search') panelContents.querySelector('input').focus();
  else panel.querySelector('[data-close]').focus({preventScroll:true});
  panel.scrollTop = 0;
}

function jumpToCatalog(nextCategory, nextColor = 'all') {
  category = nextCategory;
  colorFilter = nextColor;
  query = '';
  renderCatalog();
  catalog.scrollIntoView({behavior:'smooth'});
}

/* Global Clicks */
document.addEventListener('click', event => {
  if (event.target === panel) {
    const box = panel.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) panel.close();
    return;
  }
  if (event.target === mobileDrawer) {
    const box = mobileDrawer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) mobileDrawer.close();
    return;
  }
  if (event.target === megaBackdrop) {
    closeMega();
    return;
  }

  const control = event.target.closest('button,a[data-category],a[data-color-jump]');
  if (!control) return;
  const data = control.dataset;

  if ('megaTrigger' in data) {
    if (activeMega === data.megaTrigger) closeMega();
    else openMega(data.megaTrigger);
    return;
  }
  if ('megaCategory' in data) { closeMega(); jumpToCatalog(data.megaCategory, 'all'); return; }
  if ('megaColor' in data) { closeMega(); jumpToCatalog('all', data.megaColor); return; }
  if ('megaProduct' in data) { closeMega(); show('product', get(data.megaProduct)); return; }

  if (control.id === 'mobile-menu-open') {
    mobileDrawer.showModal();
    mobileMenuBtn.setAttribute('aria-expanded','true');
    return;
  }
  if ('closeMobile' in data) { mobileDrawer.close(); return; }
  if ('mobileCat' in data) { mobileDrawer.close(); jumpToCatalog(data.mobileCat, 'all'); return; }
  if ('mobileColor' in data) { mobileDrawer.close(); jumpToCatalog('all', data.mobileColor); return; }
  if ('mobileOpen' in data) { mobileDrawer.close(); show(data.mobileOpen); return; }
  if ('mobileProduct' in data) { mobileDrawer.close(); show('product', get(data.mobileProduct)); return; }

  if ('applyCoupon' in data) {
    couponApplied = true;
    localStorage.setItem('maison-lune-coupon', COUPON_CODE);
    announce('LUNE15 (%15 indirim) sepetine tanımlandı');
    show(cart.length ? 'cart' : 'campaigns');
    return;
  }

  if ('close' in data) panel.close();
  if ('open' in data) show(data.open);
  if ('product' in data) show('product', get(data.product));
  if ('browse' in data) { panel.close(); catalog.scrollIntoView({behavior:'smooth'}); }

  if ('quickAdd' in data) { addToCart(data.quickAdd, data.size, false); return; }
  if ('colorJump' in data) {
    if (control.tagName === 'A') event.preventDefault();
    jumpToCatalog('all', data.colorJump);
    return;
  }
  if ('color' in data) { colorFilter = data.color; renderCatalog(); return; }
  if ('category' in data) {
    if (control.tagName === 'A' || 'scrollCatalog' in data) {
      event.preventDefault();
      catalog.scrollIntoView({behavior:'smooth'});
    }
    category = data.category;
    query = '';
    renderCatalog();
  }
  if ('clear' in data) {
    if (data.clear === 'query') query = '';
    else if (data.clear === 'color') colorFilter = 'all';
    else { query = ''; colorFilter = 'all'; category = 'all'; }
    renderCatalog();
  }
  if ('favorite' in data) {
    const id = data.favorite;
    const added = !favorites.includes(id);
    favorites = added ? [...favorites, id] : favorites.filter(item => item !== id);
    persist('favorites', favorites);
    updateHeaderBadges();
    document.querySelectorAll('[data-favorite="'+id+'"]').forEach(btn => btn.setAttribute('aria-pressed', String(added)));
    if (currentPanel === 'favorites' && panel.open) show('favorites');
    announce(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı');
  }
  if ('line' in data) {
    const index = Number(data.line);
    const line = cart[index];
    line.qty += Number(data.step);
    if (line.qty <= 0) cart.splice(index, 1);
    persist('cart', cart);
    updateHeaderBadges();
    show('cart');
    panelContents.querySelector('[data-line="'+index+'"][data-step="'+data.step+'"]')?.focus();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activeMega) closeMega();
});

mobileDrawer.addEventListener('close', () => mobileMenuBtn.setAttribute('aria-expanded','false'));

document.addEventListener('submit', event => {
  const form = event.target;
  const fields = new FormData(form);
  if (form.matches('.search-form')) {
    event.preventDefault();
    query = fields.get('query').trim();
    category = 'all';
    colorFilter = 'all';
    renderCatalog();
    if (panel.open) panel.close();
    if (mobileDrawer.open) mobileDrawer.close();
    catalog.scrollIntoView({behavior:'smooth'});
  }
  if (form.matches('.detail-form')) {
    event.preventDefault();
    addToCart(form.dataset.add, fields.get('size'), true);
  }
  if (form.matches('.coupon-form')) {
    event.preventDefault();
    const code = String(fields.get('code') || '').trim().toUpperCase();
    if (code === COUPON_CODE) {
      couponApplied = true;
      localStorage.setItem('maison-lune-coupon', COUPON_CODE);
      announce('LUNE15 (%15 indirim) uygulandı');
      show('cart');
    } else {
      announce('Geçerli demo kupon kodu: LUNE15');
    }
  }
});

/* Init */
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
document.querySelector('[data-open="search"]').innerHTML = icon('search');
sort.addEventListener('change', renderCatalog);
updateCounts();
renderMobileCategoryCards();
updateHeaderBadges();
renderCatalog();
startSlider();
