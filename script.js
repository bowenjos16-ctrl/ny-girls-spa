/* NY GIRL'S — Interactivity */

// PRELOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    const p = document.getElementById('preloader');
    if (p) {
      p.classList.add('hidden');
      setTimeout(() => p.remove(), 800);
    }
  }, 1600);
});

// DRAWER MENU
const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('drawerBackdrop');
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('drawerClose');

function openDrawer() {
  drawer.classList.add('open');
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

menuBtn?.addEventListener('click', openDrawer);
closeBtn?.addEventListener('click', closeDrawer);
backdrop?.addEventListener('click', closeDrawer);
document.querySelectorAll('.drawer-menu a').forEach(a => {
  a.addEventListener('click', closeDrawer);
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// PRODUCT BUTTON -> AUTO-SELECT SERVICE + SCROLL
document.querySelectorAll('.btn-product[data-service]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const service = btn.dataset.service;
    const select = document.getElementById('servicio');
    if (service && select) {
      select.value = service;
      // Highlight effect
      select.style.borderColor = 'var(--gold)';
      select.style.boxShadow = '0 0 0 3px rgba(212, 168, 87, 0.2)';
      setTimeout(() => {
        select.style.borderColor = '';
        select.style.boxShadow = '';
      }, 1500);
    }
  });
});

// BOOKING FORM -> WHATSAPP
const bookingForm = document.getElementById('bookingForm');
bookingForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = {
    nombre: document.getElementById('nombre').value,
    telefono: document.getElementById('telefono').value,
    servicio: document.getElementById('servicio').value,
    fecha: document.getElementById('fecha').value,
    hora: document.getElementById('hora').value,
    mensaje: document.getElementById('mensaje').value
  };
  const fechaFormat = new Date(data.fecha + 'T00:00:00').toLocaleDateString('es-ES', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  const message = encodeURIComponent(
    `*Nueva Reserva - NY Girl's Spa* ✨\n\n` +
    `👤 *Nombre:* ${data.nombre}\n` +
    `📞 *Teléfono:* ${data.telefono}\n` +
    `💅 *Servicio:* ${data.servicio}\n` +
    `📅 *Fecha:* ${fechaFormat}\n` +
    `🕐 *Hora:* ${data.hora}\n` +
    (data.mensaje ? `📝 *Comentarios:* ${data.mensaje}\n` : '') +
    `\n_Solicito confirmación de mi cita, gracias!_`
  );
  window.open(`https://walink.co/0c8120?text=${message}`, '_blank');
});

// MIN DATE = TODAY
const dateInput = document.getElementById('fecha');
if (dateInput) {
  dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);
}

// FOOTER YEAR
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// REWARDS SYSTEM
// ============================================
const STORAGE_KEY = 'nyGirlsPoints';
const TIERS = [
  { name: 'Glow',    min: 0,    next: 500 },
  { name: 'Diva',    min: 500,  next: 1500 },
  { name: 'Goddess', min: 1500, next: null }
];

function getPoints() {
  return parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
}
function setPoints(value) {
  const v = Math.max(0, value);
  localStorage.setItem(STORAGE_KEY, String(v));
  renderPoints();
}
function getTier(pts) {
  if (pts >= 1500) return TIERS[2];
  if (pts >= 500) return TIERS[1];
  return TIERS[0];
}

function renderPoints() {
  const pts = getPoints();
  const tier = getTier(pts);

  // Top pill
  const pillVal = document.getElementById('pointsValue');
  if (pillVal) pillVal.textContent = pts;

  // Big number
  const numEl = document.getElementById('pointsNum');
  if (numEl) numEl.textContent = pts;

  // Tier name
  const tierName = document.getElementById('pointsTierName');
  if (tierName) tierName.textContent = tier.name;

  // Progress
  const fill = document.getElementById('progressFill');
  const text = document.getElementById('progressText');
  if (fill && text) {
    if (tier.next === null) {
      fill.style.width = '100%';
      text.textContent = '¡Nivel máximo desbloqueado! 👑';
    } else {
      const range = tier.next - tier.min;
      const within = pts - tier.min;
      const pct = Math.min(100, (within / range) * 100);
      fill.style.width = pct + '%';
      const need = tier.next - pts;
      const nextName = TIERS[TIERS.indexOf(tier) + 1].name;
      text.textContent = `${need} pts para ${nextName}`;
    }
  }

  // Update prize availability
  document.querySelectorAll('.prize').forEach(prize => {
    const cost = parseInt(prize.dataset.cost, 10);
    const btn = prize.querySelector('.btn-claim');
    if (pts >= cost) {
      prize.classList.add('unlocked');
      btn.disabled = false;
    } else {
      prize.classList.remove('unlocked');
      btn.disabled = true;
      btn.textContent = `Faltan ${cost - pts} pts`;
    }
    // Reset text if affordable
    if (pts >= cost) btn.textContent = 'Canjear';
  });
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// Add visit
document.getElementById('addVisitBtn')?.addEventListener('click', () => {
  setPoints(getPoints() + 50);
  // Animate
  const num = document.getElementById('pointsNum');
  num?.classList.remove('pop');
  void num?.offsetWidth;
  num?.classList.add('pop');
  const pill = document.getElementById('pointsPill');
  pill?.classList.remove('bump');
  void pill?.offsetWidth;
  pill?.classList.add('bump');
  showToast('✨ +50 puntos · Visita registrada');
});

// Reset
document.getElementById('resetBtn')?.addEventListener('click', () => {
  if (confirm('¿Reiniciar tus puntos a 0?')) {
    setPoints(0);
    showToast('Puntos reiniciados');
  }
});

// Claim prize
document.querySelectorAll('.btn-claim').forEach(btn => {
  btn.addEventListener('click', () => {
    const cost = parseInt(btn.dataset.cost, 10);
    const prizeName = btn.dataset.prize;
    const current = getPoints();
    if (current < cost) {
      showToast(`Te faltan ${cost - current} puntos`);
      return;
    }
    if (!confirm(`Canjear "${prizeName}" por ${cost} pts?`)) return;
    setPoints(current - cost);
    // Send WhatsApp message to redeem
    const msg = encodeURIComponent(
      `*Canje de Premio - NY Girl's Spa* 🎁\n\n` +
      `Hola! Quiero canjear mi premio:\n` +
      `🎀 *Premio:* ${prizeName}\n` +
      `⭐ *Costo:* ${cost} pts\n` +
      `\n_Gracias!_`
    );
    showToast(`🎁 ¡Premio canjeado! Te contactamos por WhatsApp`);
    setTimeout(() => {
      window.open(`https://walink.co/0c8120?text=${msg}`, '_blank');
    }, 800);
  });
});

// Init
renderPoints();

// SCROLL ANIMATIONS
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.prod, .tier, .social, .cat-tile, .section-head, .form, .cat-cover, .prize, .points-card').forEach((el, i) => {
  el.classList.add('fade-up');
  el.style.transitionDelay = `${(i % 4) * 0.06}s`;
  observer.observe(el);
});
