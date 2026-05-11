// ═══════════════════════════════════════════════════
//  MENÚ — edita aquí los platillos
// ═══════════════════════════════════════════════════
const MENU = [
  { name:'Sopa de Lima',         price:'$85',  desc:'Receta yucateca con tiras de tortilla tostada, cilantro fresco y chile habanero.',                        cat:'entrada',   badge:'pop' },
  { name:'Tostadas de Tinga',    price:'$75',  desc:'Pollo deshebrado en salsa de jitomate con chipotle, crema y queso fresco.',                                cat:'entrada',   badge:''    },
  { name:'Guacamole Artesanal',  price:'$70',  desc:'Aguacate Hass molcajeteado con jitomate, cebolla morada, limón y cilantro al momento.',                    cat:'entrada',   badge:''    },
  { name:'Mole Negro Oaxaqueño', price:'$165', desc:'Pollo en mole de más de 30 ingredientes, servido con arroz y tortillas hechas a mano.',                    cat:'principal', badge:'pop' },
  { name:'Camarones al Ajillo',  price:'$185', desc:'Camarones frescos del Golfo salteados en mantequilla, ajo y guajillo. Con arroz veracruzano.',             cat:'principal', badge:'new' },
  { name:'Enchiladas Verdes',    price:'$130', desc:'Tortillas bañadas en salsa de tomatillo y chile serrano, rellenas de pollo con queso panela.',             cat:'principal', badge:''    },
  { name:'Chiles en Nogada',     price:'$175', desc:'Chile poblano relleno de picadillo de temporada, bañado en nogada de nuez de castilla y granada.',         cat:'principal', badge:'pop' },
  { name:'Arroz a la Tumbada',   price:'$155', desc:'Arroz caldoso estilo veracruzano con mariscos frescos, jitomate y epazote.',                                cat:'principal', badge:''    },
  { name:'Tres Leches',          price:'$65',  desc:'Esponjoso bizcocho empapado en tres leches, coronado de crema batida y canela.',                            cat:'postre',    badge:'pop' },
  { name:'Arroz con Leche',      price:'$55',  desc:'Receta de la abuela, con canela, vainilla y pasitas. Servido tibio o frío.',                                cat:'postre',    badge:''    },
  { name:'Flan Napolitano',      price:'$60',  desc:'Flan suave y cremoso con caramelo artesanal. Hecho en casa cada mañana.',                                   cat:'postre',    badge:''    },
];

// ═══════════════════════════════════════════════════
//  ESPECIALIDAD DEL DÍA
//  active: true = visible | false = oculta
// ═══════════════════════════════════════════════════
const SPECIAL = {
  active : false,
  name   : 'Pozole Rojo de Temporada',
  price  : '$120',
  desc   : 'Caldo rojo de maíz cacahuazintle con cerdo deshebrado, orégano, tostadas y todos los toppings. Hecho con receta familiar desde 1985.',
  note   : 'Disponible solo hoy · Porciones limitadas',
};

// ═══════════════════════════════════════════════════
//  RENDER MENÚ
// ═══════════════════════════════════════════════════
function badgeHTML(b) {
  if (b === 'pop') return '<span class="menu-badge badge-pop">⭐ Popular</span>';
  if (b === 'new') return '<span class="menu-badge badge-new">✦ Nuevo</span>';
  return '';
}

function renderMenu(filter) {
  const grid = document.getElementById('menuGrid');
  let html = '';

  if ((filter === 'todos' || filter === 'especial') && SPECIAL.active && SPECIAL.name) {
    html += `
      <div class="menu-item menu-item-special show" data-cat="especial">
        <div class="special-shimmer"></div>
        <div class="special-crown">🍽️</div>
        <div class="special-content">
          <div class="special-tag-row">
            <span class="special-tag">Especialidad del día</span>
            <span class="special-sublabel">· Hoy en La Mesa</span>
          </div>
          <div class="special-name">${SPECIAL.name}</div>
          <div class="special-desc">${SPECIAL.desc}</div>
          ${SPECIAL.note ? `<div class="special-note">📌 ${SPECIAL.note}</div>` : ''}
        </div>
        <div class="special-price-wrap">
          <div class="special-price">${SPECIAL.price}</div>
          <div class="special-price-label">Precio especial</div>
        </div>
      </div>`;
  }

  if (filter !== 'especial') {
    const shown = filter === 'todos' ? MENU : MENU.filter(i => i.cat === filter);
    html += shown.map(i => `
      <div class="menu-item" data-cat="${i.cat}">
        <div class="menu-item-top">
          <span class="menu-item-name">${i.name}</span>
          <span class="menu-item-price">${i.price}</span>
        </div>
        <p class="menu-item-desc">${i.desc}</p>
        ${badgeHTML(i.badge)}
      </div>`).join('');

    // Card WhatsApp — solo en "todos", siempre al final del grid
    if (filter === 'todos') {
      html += `
        <div class="menu-item menu-item-wa show">
          <div class="menu-wa-icon">\u{1F4AC}</div>
          <p class="menu-wa-title">\u00BFNo encuentras lo que buscas?</p>
          <p class="menu-wa-desc">Escr\u00EDbenos, preparamos platillos especiales por encargo o resolvemos cualquier duda al momento.</p>
          <a class="menu-wa-btn" href="https://wa.me/522712396427?text=Hola%2C%20quisiera%20preguntar%20sobre%20el%20men%C3%BA" target="_blank">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Preguntar por WhatsApp
          </a>
        </div>`;
    }
  }

  if (filter === 'especial' && (!SPECIAL.active || !SPECIAL.name)) {
    html = '<div style="padding:3rem;text-align:center;color:rgba(250,247,242,0.3);font-style:italic;grid-column:1/-1">No hay especialidad activa hoy.</div>';
  }

  grid.innerHTML = html;
  requestAnimationFrame(() => {
    grid.querySelectorAll('.menu-item:not(.menu-item-special)').forEach((el, i) => {
      setTimeout(() => el.classList.add('show'), i * 55);
    });
  });
}

function filterMenu(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

function initSpecialUI() {
  const tab    = document.getElementById('specialTab');
  const banner = document.getElementById('specialBanner');
  const text   = document.getElementById('specialBannerText');
  if (SPECIAL.active && SPECIAL.name) {
    tab.style.display = '';
    banner.classList.add('on');
    text.textContent  = SPECIAL.name + (SPECIAL.note ? ' · ' + SPECIAL.note : '');
  } else {
    tab.style.display = 'none';
    banner.classList.remove('on');
  }
}

// ═══════════════════════════════════════════════════
//  HERO SLIDESHOW
// ═══════════════════════════════════════════════════
let heroIdx = 0;

function initHero() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsEl = document.getElementById('heroDots');
  dotsEl.innerHTML = Array.from(slides).map((_, i) =>
    `<button class="hero-dot${i === 0 ? ' active' : ''}" onclick="goHero(${i})"></button>`
  ).join('');
  setInterval(() => goHero((heroIdx + 1) % slides.length), 4500);
}

function goHero(i) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  slides[heroIdx].classList.remove('active');
  dots[heroIdx].classList.remove('active');
  heroIdx = i;
  slides[heroIdx].classList.add('active');
  dots[heroIdx].classList.add('active');
}

// ═══════════════════════════════════════════════════
//  GALLERY CAROUSEL
// ═══════════════════════════════════════════════════
let galIdx = 0;
const GAL_TOTAL = 10;

function initGallery() {
  const dotsEl = document.getElementById('galleryDots');
  dotsEl.innerHTML = Array(GAL_TOTAL).fill(0).map((_, i) =>
    `<button class="g-dot${i === 0 ? ' active' : ''}" onclick="goGallery(${i})"></button>`
  ).join('');
  setInterval(() => goGallery((galIdx + 1) % GAL_TOTAL), 4000);
}

function goGallery(i) {
  galIdx = i;
  document.getElementById('galleryTrack').style.transform = `translateX(-${i * 100}%)`;
  document.querySelectorAll('.g-dot').forEach((d, j) => d.classList.toggle('active', j === i));
  document.getElementById('galleryCounter').textContent = `${i + 1} / ${GAL_TOTAL}`;
}

function moveGallery(dir) {
  goGallery((galIdx + dir + GAL_TOTAL) % GAL_TOTAL);
}

// ═══════════════════════════════════════════════════
//  OPEN STATUS — compara hora local con horarios
// ═══════════════════════════════════════════════════
function updateOpenStatus() {
  const now  = new Date();
  const day  = now.getDay(); // 0=Dom … 6=Sab
  const h    = now.getHours() + now.getMinutes() / 60;
  const open =
    (day >= 1 && day <= 5 && h >= 8  && h < 21) ||
    (day === 6             && h >= 9  && h < 21) ||
    (day === 0             && h >= 9  && h < 17);
  const el = document.getElementById('openStatus');
  if (el) el.innerHTML = open
    ? '<div class="dot-live dot-open"></div> Abierto ahora'
    : '<div class="dot-live dot-closed"></div> Cerrado ahora';
}

// ═══════════════════════════════════════════════════
//  SCROLL ANIMATIONS
// ═══════════════════════════════════════════════════
function initScrollAnim() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity    = '1';
        e.target.style.transform  = 'translateY(0)';
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.review-card, .hour-item').forEach(el => {
    el.style.cssText += 'opacity:0;transform:translateY(20px);transition:opacity 0.5s ease,transform 0.5s ease';
    obs.observe(el);
  });
}

// ═══════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('todos');
  initSpecialUI();
  initHero();
  initGallery();
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);
  initScrollAnim();
});
