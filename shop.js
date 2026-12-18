const products = [
  {
    id:'ruby', sku:'ML-RBY-01', name:'Ruby Saten Gecelik', color:'Bordo', category:'night', badge:'Öne çıkan',
    price:1190, oldPrice:1490, rating:4.9, reviewCount:42, stock:4, position:'36%', sizes:['S','M','L','XL'],
    description:'Siyah Fransız dantel yakalı, ayarlanabilir ince askılı ve akışkan kesimli bordo saten gecelik. Cilde ipeksi dokunuş sunar.',
    fabric:'%95 İpek Dokulu Saten, %5 Elastan · Yumuşak dantel yaka',
    fitNote:'Manken 174 cm / S beden giymektedir. Tam kalıptır.',
    gallery:[{label:'Genel Görünüm', pos:'34%'},{label:'Yaka & Dantel', pos:'18%'},{label:'Kesim Detayı', pos:'62%'}],
    reviews:[
      {author:'Selin K.', rating:5, text:'Bordo tonu fotoğraflardakinden bile güzel, sateni çok akışkan ve yumuşak. Gizli paketleme özenliydi.'},
      {author:'Derya M.', rating:5, text:'Kalıbı tam oldu, askıları ayarlanabildiği için çok rahat oturdu.'}
    ]
  },
  {
    id:'body', sku:'ML-ECL-02', name:'Éclipse Dantelli Body', color:'Siyah', category:'fantasy', badge:'Fantezi',
    price:890, oldPrice:1120, rating:4.8, reviewCount:37, stock:3, position:'40%', sizes:['75','80','85','90'],
    description:'Destekli dantel kupları, bele oturan transparan tül paneli ve çıtçıtlı alt kapamasıyla cesur siyah fantezi body.',
    fabric:'%88 Poliamid Fransız Danteli, %12 Elastan · Pamuklu ağ',
    fitNote:'Esnek dantel yapısı sayesinde bedeni zarifçe sarar.',
    gallery:[{label:'Ön Silüet', pos:'38%'},{label:'Dantel Kup', pos:'22%'},{label:'Bel Detayı', pos:'60%'}],
    reviews:[
      {author:'Ece T.', rating:5, text:'Danteli kesinlikle batmıyor, duruşu çok şık ve iddialı.'},
      {author:'Buse A.', rating:5, text:'80 beden aldım tam oturdu, kargoda dış pakette hiçbir şey yazmıyordu.'}
    ]
  },
  {
    id:'ivory', sku:'ML-PRL-03', name:'Perle Saten Sabahlık', color:'Ekru', category:'night', badge:'Gelin seçkisi',
    price:1490, oldPrice:1790, rating:5.0, reviewCount:29, stock:5, position:'37%', sizes:['S/M','L/XL'],
    description:'Geniş dökümlü kolları, çıkarılabilir bel kuşağı ve sedefli ekru parlaklığıyla gelin hazırlıkları ve özel sabahlar için tasarlandı.',
    fabric:'%96 Parlak Saten, %4 Elastan · İç bağcıklı kuşak',
    fitNote:'Rahat ve dökümlü kalıptır, kendi beden aralığınızı seçebilirsiniz.',
    gallery:[{label:'Tam Boy', pos:'36%'},{label:'Kol & Kuşak', pos:'52%'},{label:'Saten Doku', pos:'20%'}],
    reviews:[
      {author:'Merve Y.', rating:5, text:'Düğün sabahı çekimi için aldım, ışığı çok zarif yansıtıyor.'}
    ]
  },
  {
    id:'flora', sku:'ML-FLR-04', name:'Flora Dantel Bralet', color:'Siyah', category:'intimates', badge:'Dantel',
    price:590, oldPrice:740, rating:4.8, reviewCount:51, stock:7, position:'52%', sizes:['XS','S','M','L'],
    description:'Balensiz üçgen kuplu, ayarlanabilir ince askılı ve çiçek desenli yumuşak siyah dantel bralet.',
    fabric:'%90 Yumuşak Çiçek Danteli, %10 Elastan',
    fitNote:'Gün boyu konfor sağlayan balensiz ve hafif tasarım.',
    gallery:[{label:'Genel Duruş', pos:'48%'},{label:'Çiçek Dantel', pos:'32%'},{label:'Askı Detayı', pos:'64%'}],
    reviews:[
      {author:'Zeynep Ö.', rating:5, text:'Hem günlük hem özel kullanım için harika, çok hafif.'}
    ]
  },
  {
    id:'midnight', sku:'ML-MNT-05', name:'Minuit Uzun Saten Gecelik', color:'Siyah', category:'night', badge:'Yeni',
    price:1390, oldPrice:1650, rating:4.9, reviewCount:24, stock:4, position:'31%', sizes:['S','M','L','XL'],
    description:'Zarif dantel yaka işlemeli, sırt dekolteli ve bileğe uzanan dökümlü siyah saten gece elbisesi.',
    fabric:'%95 İpek Dokulu Saten, %5 Elastan',
    fitNote:'Vücut hatlarını nazikçe takip eden akışkan kesim.',
    gallery:[{label:'Uzun Silüet', pos:'30%'},{label:'Yaka İşleme', pos:'16%'},{label:'Etek Dökümü', pos:'64%'}],
    reviews:[
      {author:'İrem B.', rating:5, text:'Kumaşının dökümü gerçekten çok kaliteli, zamansız bir parça.'}
    ]
  },
  {
    id:'hero', sku:'ML-VLR-06', name:'Velours Dantelli Mini Gecelik', color:'Siyah', category:'fantasy', badge:'Çok satan',
    price:990, oldPrice:1250, rating:4.9, reviewCount:63, stock:2, position:'34%', sizes:['S','M','L'],
    description:'Derin V yakalı, ince askılı ve göğüs altı dantel geçişli siyah mini saten gecelik.',
    fabric:'%92 Mat Saten, %8 Esnek Dantel',
    fitNote:'Mini boy kesim, ayarlanabilir askılar.',
    gallery:[{label:'Ön Görünüm', pos:'34%'},{label:'V Yaka Dantel', pos:'18%'},{label:'Mini Kesim', pos:'58%'}],
    reviews:[
      {author:'Ceren S.', rating:5, text:'Çok satan olmasının hakkını veriyor, bayıldım!'}
    ]
  },
  {
    id:'noir', sku:'ML-NIR-07', name:'Noir İnce Askılı Gecelik', color:'Siyah', category:'night', badge:'Saten',
    price:790, oldPrice:990, rating:4.7, reviewCount:31, stock:6, position:'48%', sizes:['S','M','L','XL'],
    description:'Dantel kuplu, hafif parlak dokulu ve zamansız kesimli siyah saten gecelik.',
    fabric:'%95 Saten, %5 Elastan',
    fitNote:'Rahat kalıp, kendi bedeninizi tercih edebilirsiniz.',
    gallery:[{label:'Genel Görünüm', pos:'46%'},{label:'Kup Detayı', pos:'26%'},{label:'Saten Parlaklık', pos:'66%'}],
    reviews:[
      {author:'Aslı N.', rating:5, text:'Fiyatına göre kalitesi şaşırtıcı derecede iyi.'}
    ]
  }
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
      {label:'Fantezi Elbise', product:'hero', meta:'Çok satan'},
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
    promo:{img:'hero', title:'Geceye Dokunan', subtitle:'Fantezi & Dantel', cta:'ÜRÜNLERİ İNCELE', category:'fantasy'}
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
    promo:{img:'body', title:'Cesur Silüetler', subtitle:'Dantel & Transparan', cta:'FANTEZİYİ KEŞFET', category:'fantasy'}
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
    promo:{img:'ivory', title:'İpeksi Zarafet', subtitle:'Gelin & Sabahlık', cta:'SERİYİ İNCELE', category:'night'}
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
  sparkle:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/>',
  home:'<path d="m3 10.5 9-7 9 7"/><path d="M5 9.5V20h14V9.5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
};

const FREE_SHIPPING_THRESHOLD = 2000;
const COUPON_CODE = 'LUNE15';
const COUPON_RATE = 0.15;

const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
const money = new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0});
const get = id => products.find(product => product.id === id);
const discountPct = p => p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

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
let pdpQty = 1;

const masthead = document.querySelector('#masthead');
const megaMenu = document.querySelector('#mega-menu');
const megaBackdrop = document.querySelector('#mega-backdrop');
const megaHeading = document.querySelector('#mega-heading');
const megaList = document.querySelector('#mega-list');
const megaVisuals = document.querySelector('#mega-visuals');
const megaPromo = document.querySelector('#mega-promo');
const productModal = document.querySelector('#product-modal');
const pdpBreadcrumb = document.querySelector('#pdp-breadcrumb');
const pdpShell = document.querySelector('#pdp-shell');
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
const favoriteButton = (product, extraClass = '') => '<button type="button" class="icon-button favorite '+extraClass+'" data-favorite="'+product.id+'" aria-label="'+product.name+' favorisi" aria-pressed="'+favorites.includes(product.id)+'">'+icon('heart')+'</button>';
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
    if (!activeMega && !panel.open && !mobileDrawer.open && !productModal.open) goToSlide(currentSlide + 1);
  }, 6000);
}
heroSlider.addEventListener('mouseenter', () => clearInterval(slideTimer));
heroSlider.addEventListener('mouseleave', startSlider);
let touchStartX = 0;
heroSlider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, {passive:true});
heroSlider.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 45) {
    goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
    startSlider();
  }
}, {passive:true});
document.querySelector('#slider-prev').addEventListener('click', () => { goToSlide(currentSlide - 1); startSlider(); });
document.querySelector('#slider-next').addEventListener('click', () => { goToSlide(currentSlide + 1); startSlider(); });
dots.forEach(dot => dot.addEventListener('click', () => { goToSlide(Number(dot.dataset.goto)); startSlider(); }));

/* Mega-Menu */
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
  if (window.innerWidth > 1024 && activeMega) megaCloseTimer = setTimeout(closeMega, 180);
});
masthead.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));

/* Full-Screen Luxury Product Detail View (PDP) */
function openProductDetail(id) {
  const product = get(id);
  if (!product) return;
  closeMega();
  if (panel.open) panel.close();
  if (mobileDrawer.open) mobileDrawer.close();
  pdpQty = 1;

  const pct = discountPct(product);
  const installment = Math.ceil(product.price / 3);
  const colorMap = {Siyah:'swatch-black', Bordo:'swatch-ruby', Ekru:'swatch-ivory'};
  const colorVariants = [
    {color:'Bordo', id:'ruby'},
    {color:'Siyah', id:'midnight'},
    {color:'Ekru', id:'ivory'}
  ];
  const related = products.filter(p => p.id !== product.id).slice(0, 4);

  pdpBreadcrumb.innerHTML =
    '<button type="button" data-pdp-jump="all">Ana Sayfa</button><span>/</span>'+
    '<button type="button" data-pdp-jump="'+product.category+'">'+categories[product.category]+'</button><span>/</span>'+
    '<strong>'+product.name+'</strong>';

  pdpShell.innerHTML =
    '<div class="pdp-grid">'+
      '<div class="pdp-gallery">'+
        '<div class="pdp-stage">'+
          '<img id="pdp-main-img" src="assets/'+product.id+'.webp" alt="'+product.name+'" style="--pdp-pos:'+product.gallery[0].pos+'">'+
          '<div class="badge-stack">'+
            (product.badge ? '<span class="product-badge">'+product.badge+'</span>' : '')+
            (pct ? '<span class="product-badge product-discount">%'+pct+' İndirim</span>' : '')+
          '</div>'+
          favoriteButton(product)+
        '</div>'+
        '<div class="pdp-thumbs" role="group" aria-label="Ürün açıları">'+
          product.gallery.map((g, i) =>
            '<button type="button" class="pdp-thumb '+(i === 0 ? 'is-active' : '')+'" data-pdp-view="'+g.pos+'">'+
              '<img src="assets/'+product.id+'.webp" alt="'+product.name+' - '+g.label+'" style="object-position:center '+g.pos+'">'+
              '<span>'+g.label+'</span>'+
            '</button>'
          ).join('')+
        '</div>'+
      '</div>'+

      '<div class="pdp-info">'+
        '<div class="pdp-meta-top">'+
          '<span class="pdp-rating"><span class="stars">★★★★★</span> '+product.rating.toFixed(1)+' ('+product.reviewCount+' değerlendirme)</span>'+
          '<span class="pdp-sku">KOD: '+product.sku+'</span>'+
        '</div>'+
        '<h1 id="pdp-title" class="pdp-title">'+product.name+'</h1>'+
        '<div class="pdp-price-box">'+
          '<strong class="pdp-price">'+money.format(product.price)+'</strong>'+
          (product.oldPrice ? '<span class="pdp-old-price">'+money.format(product.oldPrice)+'</span>' : '')+
          (pct ? '<span class="pdp-save-pill">%'+pct+' tasarruf</span>' : '')+
        '</div>'+
        '<p class="pdp-installment">3 × '+money.format(installment)+' vade farksız taksit · Sepette <b>LUNE15</b> ile ekstra %15 indirim</p>'+
        '<p class="pdp-desc">'+product.description+'</p>'+

        '<div class="pdp-block">'+
          '<div class="pdp-label">Renk Seçeneği <span>'+product.color+'</span></div>'+
          '<div class="pdp-colors">'+
            colorVariants.map(v => {
              const active = v.color === product.color;
              return '<button type="button" class="pdp-color-btn '+(active ? 'is-active' : '')+'" data-product="'+(active ? product.id : v.id)+'">'+
                '<i class="swatch '+colorMap[v.color]+'"></i>'+v.color+'</button>';
            }).join('')+
          '</div>'+
        '</div>'+

        '<form class="pdp-form" data-pdp-add="'+product.id+'">'+
          '<div class="pdp-block">'+
            '<div class="pdp-label">Beden Seçimi <span class="pdp-stock">Stokta · Son '+product.stock+' adet</span></div>'+
            '<div class="sizes">'+
              product.sizes.map((size, i) =>
                '<label><input type="radio" name="size" value="'+size+'" '+(i === 0 ? 'checked' : '')+' required><span>'+size+'</span></label>'
              ).join('')+
            '</div>'+
          '</div>'+

          '<div class="pdp-purchase-row">'+
            '<div class="pdp-qty" aria-label="Adet seçimi">'+
              '<button type="button" data-pdp-qty="-1" aria-label="Adedi azalt">−</button>'+
              '<span id="pdp-qty-val">1</span>'+
              '<button type="button" data-pdp-qty="1" aria-label="Adedi artır">+</button>'+
            '</div>'+
            '<button type="submit" class="button button-rose">SEPETE EKLE · '+money.format(product.price)+'</button>'+
            favoriteButton(product, 'pdp-fav-btn')+
          '</div>'+
          '<button type="button" class="button button-outline pdp-secondary-cta" data-pdp-buy="'+product.id+'">HEMEN AL (DEMO SİPARİŞ)</button>'+
        '</form>'+

        '<div class="pdp-guarantees">'+
          '<div><strong>%100 Gizli Paket</strong><span>Markasız dış kutu</span></div>'+
          '<div><strong>Aynı Gün Kargo</strong><span>16:00’ya kadar</span></div>'+
          '<div><strong>Güvenli Değişim</strong><span>Koşulsuz destek</span></div>'+
        '</div>'+

        '<div class="pdp-accordions">'+
          '<details open><summary>Ürün Özellikleri &amp; Kumaş</summary><div class="pdp-acc-body">'+
            '<ul><li><strong>Kumaş:</strong> '+product.fabric+'</li><li><strong>Kalıp:</strong> '+product.fitNote+'</li><li><strong>Kategori:</strong> '+categories[product.category]+'</li></ul>'+
          '</div></details>'+
          '<details><summary>Beden Rehberi</summary><div class="pdp-acc-body">'+
            '<table class="size-table"><thead><tr><th>Beden</th><th>Göğüs (cm)</th><th>Bel (cm)</th><th>Kalça (cm)</th></tr></thead>'+
            '<tbody><tr><td>XS / 75</td><td>80–84</td><td>60–64</td><td>86–90</td></tr>'+
            '<tr><td>S / 80</td><td>85–89</td><td>65–69</td><td>91–95</td></tr>'+
            '<tr><td>M / 85</td><td>90–94</td><td>70–74</td><td>96–100</td></tr>'+
            '<tr><td>L–XL / 90</td><td>95–104</td><td>75–84</td><td>101–110</td></tr></tbody></table>'+
          '</div></details>'+
          '<details><summary>Bakım &amp; Gizli Paketleme</summary><div class="pdp-acc-body">'+
            '<p>30°C’de elde veya hassas programda ters çevirerek yıkayınız. Tüm siparişler dışarıdan içeriği kesinlikle belli olmayan sade kutularda gönderilir; kargo etiketinde yalnızca “Tekstil Ürünü” ibaresi yer alır.</p>'+
          '</div></details>'+
          '<details><summary>Müşteri Değerlendirmeleri ('+product.reviewCount+')</summary><div class="pdp-acc-body">'+
            product.reviews.map(r =>
              '<div class="pdp-review"><div class="pdp-review-top"><strong>'+r.author+'</strong><span class="stars">★★★★★</span></div><p>'+r.text+'</p></div>'
            ).join('')+
          '</div></details>'+
        '</div>'+
      '</div>'+
    '</div>'+

    '<div class="pdp-related">'+
      '<h3>Kombinini tamamla</h3>'+
      '<div class="pdp-related-grid">'+
        related.map(item =>
          '<button type="button" class="pdp-related-card" data-product="'+item.id+'">'+
            picture(item)+
            '<div><strong>'+item.name+'</strong><span>'+money.format(item.price)+'</span></div>'+
          '</button>'
        ).join('')+
      '</div>'+
    '</div>';

  let mobileBar = productModal.querySelector('.pdp-mobile-bar');
  if (!mobileBar) {
    mobileBar = document.createElement('div');
    mobileBar.className = 'pdp-mobile-bar';
    productModal.appendChild(mobileBar);
  }
  mobileBar.innerHTML =
    '<div class="pdp-mobile-price"><small>Toplam</small><strong>'+money.format(product.price)+'</strong></div>'+
    '<button type="button" class="button button-rose" data-pdp-sticky-add="'+product.id+'">SEPETE EKLE</button>';

  if (!productModal.open) productModal.showModal();
  productModal.scrollTop = 0;
  productModal.focus({preventScroll:true});
  try { history.replaceState(null, '', '#urun/' + product.id); } catch {}
}

function closeProductDetail() {
  if (productModal.open) productModal.close();
  if (location.hash.startsWith('#urun/')) {
    try { history.replaceState(null, '', '#top'); } catch {}
  }
}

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

  grid.innerHTML = matches.map((product, idx) => {
    const pct = discountPct(product);
    return '<article class="product" style="animation-delay:'+(idx*35)+'ms">'+
      '<div class="product-stage">'+
        '<button type="button" class="product-media" data-product="'+product.id+'" aria-label="'+product.name+' detayını aç">'+picture(product)+'</button>'+
        '<div class="badge-stack">'+
          (product.badge ? '<span class="product-badge">'+product.badge+'</span>' : '')+
          (pct ? '<span class="product-badge product-discount">-%'+pct+'</span>' : '')+
        '</div>'+
        favoriteButton(product)+
        '<div class="quick-add" aria-label="Hızlı beden ekle">'+
          '<div class="quick-add-top"><span class="quick-add-label">Hızlı ekle</span><button type="button" class="quick-detail-btn" data-product="'+product.id+'">Detay →</button></div>'+
          '<div class="quick-sizes">'+product.sizes.map(size =>
            '<button type="button" data-quick-add="'+product.id+'" data-size="'+size+'">'+size+'</button>'
          ).join('')+'</div>'+
        '</div>'+
      '</div>'+
      '<div class="product-meta">'+
        '<div class="product-rating-row"><span>'+product.color+' · '+categories[product.category]+'</span><span class="stars">★ '+product.rating.toFixed(1)+'</span></div>'+
        '<div class="product-title-row">'+
          '<h3>'+productButton(product,product.name)+'</h3>'+
          '<div class="price-group">'+
            (product.oldPrice ? '<span class="old-price">'+money.format(product.oldPrice)+'</span>' : '')+
            '<strong class="price">'+money.format(product.price)+'</strong>'+
          '</div>'+
        '</div>'+
        '<button type="button" class="mobile-card-cta" data-product="'+product.id+'">Beden Seç &amp; İncele</button>'+
      '</div>'+
    '</article>';
  }).join('') || '<p class="empty">Bu filtrelere uygun ürün bulunamadı. Filtreleri temizleyip tekrar deneyebilirsin.</p>';
}

function updateHeaderBadges() {
  const cartBtn = document.querySelector('[data-open="cart"]');
  const count = cartCount();
  cartBtn.innerHTML = icon('cart')+'<span class="bag-count" '+(count ? '' : 'hidden')+' aria-hidden="true">'+count+'</span>';
  cartBtn.setAttribute('aria-label','Sepet, '+count+' ürün');

  const favBtn = document.querySelector('[data-open="favorites"]');
  favBtn.innerHTML = icon('heart')+'<span class="badge-count" '+(favorites.length ? '' : 'hidden')+' aria-hidden="true">'+favorites.length+'</span>';
  favBtn.setAttribute('aria-label','Favoriler, '+favorites.length+' ürün');

  const mobCartBadge = document.querySelector('#mobile-tab-cart .tab-badge');
  if (mobCartBadge) { mobCartBadge.textContent = String(count); mobCartBadge.hidden = !count; }
  const mobFavBadge = document.querySelector('#mobile-tab-fav .tab-badge');
  if (mobFavBadge) { mobFavBadge.textContent = String(favorites.length); mobFavBadge.hidden = !favorites.length; }
}

function addToCart(id, size, openDrawer = true, qty = 1) {
  const product = get(id);
  if (!product) return;
  const existing = cart.find(line => line.id === id && line.size === size);
  if (existing) existing.qty += qty;
  else cart.push({id, size, qty});
  persist('cart', cart);
  updateHeaderBadges();
  announce(product.name+' ('+size+') sepete eklendi');
  if (openDrawer) {
    closeProductDetail();
    show('cart');
  }
}

function announce(message) {
  status.textContent = message;
  status.classList.add('visible');
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => status.classList.remove('visible'), 2600);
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

function show(type) {
  closeMega();
  if (productModal.open) closeProductDetail();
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
  panelTitle.textContent = titles[type];

  if (type === 'campaigns') {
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
  if (event.target === productModal) {
    const box = productModal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeProductDetail();
    return;
  }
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
  if (event.target === megaBackdrop) { closeMega(); return; }

  const control = event.target.closest('button,a[data-category],a[data-color-jump]');
  if (!control) return;
  const data = control.dataset;

  if ('closePdp' in data) { closeProductDetail(); return; }
  if ('pdpJump' in data) { closeProductDetail(); jumpToCatalog(data.pdpJump, 'all'); return; }
  if ('pdpView' in data) {
    const img = document.querySelector('#pdp-main-img');
    if (img) img.style.setProperty('--pdp-pos', data.pdpView);
    document.querySelectorAll('.pdp-thumb').forEach(btn => btn.classList.toggle('is-active', btn === control));
    return;
  }
  if ('pdpQty' in data) {
    pdpQty = Math.max(1, Math.min(9, pdpQty + Number(data.pdpQty)));
    const val = document.querySelector('#pdp-qty-val');
    if (val) val.textContent = String(pdpQty);
    return;
  }
  if ('pdpBuy' in data) {
    const form = pdpShell.querySelector('.pdp-form');
    const size = form ? new FormData(form).get('size') : get(data.pdpBuy)?.sizes[0];
    addToCart(data.pdpBuy, size, false, pdpQty);
    closeProductDetail();
    show('checkout');
    return;
  }

  if ('pdpStickyAdd' in data) {
    const form = pdpShell.querySelector('.pdp-form');
    const size = form ? new FormData(form).get('size') : get(data.pdpStickyAdd)?.sizes[0];
    addToCart(data.pdpStickyAdd, size, true, pdpQty);
    return;
  }

  if ('megaTrigger' in data) {
    if (activeMega === data.megaTrigger) closeMega();
    else openMega(data.megaTrigger);
    return;
  }
  if ('megaCategory' in data) { closeMega(); jumpToCatalog(data.megaCategory, 'all'); return; }
  if ('megaColor' in data) { closeMega(); jumpToCatalog('all', data.megaColor); return; }
  if ('megaProduct' in data) { closeMega(); openProductDetail(data.megaProduct); return; }

  if (control.id === 'mobile-menu-open' || 'openMobile' in data) {
    mobileDrawer.showModal();
    mobileMenuBtn.setAttribute('aria-expanded','true');
    return;
  }
  if ('closeMobile' in data) { mobileDrawer.close(); return; }
  if ('mobileCat' in data) { mobileDrawer.close(); jumpToCatalog(data.mobileCat, 'all'); return; }
  if ('mobileColor' in data) { mobileDrawer.close(); jumpToCatalog('all', data.mobileColor); return; }
  if ('mobileOpen' in data) { mobileDrawer.close(); show(data.mobileOpen); return; }
  if ('mobileProduct' in data) { mobileDrawer.close(); openProductDetail(data.mobileProduct); return; }

  if ('applyCoupon' in data) {
    couponApplied = true;
    localStorage.setItem('maison-lune-coupon', COUPON_CODE);
    announce('LUNE15 (%15 indirim) sepetine tanımlandı');
    show(cart.length ? 'cart' : 'campaigns');
    return;
  }

  if ('close' in data) panel.close();
  if ('open' in data) show(data.open);
  if ('product' in data) { openProductDetail(data.product); return; }
  if ('browse' in data) { panel.close(); catalog.scrollIntoView({behavior:'smooth'}); }

  if ('quickAdd' in data) { addToCart(data.quickAdd, data.size, false, 1); return; }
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
  if (form.matches('.pdp-form')) {
    event.preventDefault();
    addToCart(form.dataset.pdpAdd, fields.get('size'), true, pdpQty);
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
  if (form.id === 'vip-form') {
    event.preventDefault();
    couponApplied = true;
    localStorage.setItem('maison-lune-coupon', COUPON_CODE);
    form.reset();
    announce('VIP Kulübüne katıldın! LUNE15 (%15 indirim) tanımlandı.');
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

/* Open product if URL has #urun/<id> */
if (location.hash.startsWith('#urun/')) {
  const hashId = location.hash.replace('#urun/', '');
  if (get(hashId)) openProductDetail(hashId);
}
