// ===========================
// TURISMO BOGOTÁ — script.js
// ===========================

/* ---- Traducciones ES / EN ---- */
const translations = {
  es: {
    // Topbar
    "topbar.phone":      "+57 (1) 327-4916",
    "topbar.hours":      "Lun – Dom: 7:00 am – 9:00 pm",
    // Navbar
    "nav.routes":        "Rutas",
    "nav.culture":       "Cultura",
    "nav.gastronomy":    "Gastronomía",
    "nav.events":        "Eventos",
    "nav.location":      "Ubicación",
    "nav.contact":       "Contacto",
    // Hero
    "hero.badge":        "🇨🇴 Ciudad Capital de Colombia",
    "hero.title1":       "Descubre",
    "hero.title2":       "Bogotá",
    "hero.desc":         "Una ciudad que combina historia colonial, arte urbano, gastronomía única y paisajes de montaña a 2.600 metros sobre el nivel del mar.",
    "hero.btn1":         "Explorar rutas",
    "hero.btn2":         "Ver mapa",
    "hero.scroll":       "Descubre más",
    // Sections
    "sec.routes.title":  "Rutas Turísticas",
    "sec.routes.sub":    "Explora los destinos más emblemáticos de la capital colombiana",
    "sec.culture.title": "Experiencias Culturales",
    "sec.culture.sub":   "Arte, historia y tradiciones que dan vida a Bogotá",
    "sec.gastro.title":  "Gastronomía Bogotana",
    "sec.gastro.sub":    "Sabores que cuentan la historia y cultura de la ciudad",
    "sec.events.title":  "Eventos y Comunidad",
    "sec.events.sub":    "Festivales, mercados y espacios que unen a los bogotanos",
    "sec.map.title":     "¿Dónde encontrarnos?",
    "sec.map.sub":       "Bogotá, capital de Colombia",
    // Map card
    "map.title":         "Bogotá, Colombia",
    "map.desc":          "Capital de Colombia, ubicada en el centro del país en la Sabana de Bogotá a 2.600 m sobre el nivel del mar.",
    "map.coords":        "📍 Latitud: 4.7109° N  |  Longitud: 74.0721° W",
    "map.btn":           "Abrir Ubicación en Google Maps",
    "map.feat1":         "🏔️ 2.600 m s.n.m.",
    "map.feat2":         "🌡️ Temperatura: 7°C – 19°C",
    "map.feat3":         "🏙️ +8 millones de habitantes",
    "map.feat4":         "✈️ Aeropuerto El Dorado",
    // Ver más
    "btn.seemore":       "Ver más",
    // Subcategories
    "sub.histcenter":    "Centro Histórico y La Candelaria",
    "sub.nature":        "Cerros Orientales y Naturaleza",
    "sub.museums":       "Museos y Arte Urbano",
    "sub.traditions":    "Tradiciones y Espectáculos",
    "sub.typical":       "Platos Típicos Tradicionales",
    "sub.sweets":        "Dulces y Postres Coloniales",
    "sub.markets":       "Mercados y Ferias Locales",
    "sub.community":     "Espacios Comunitarios y Recreativos",
    // Footer
    "foot.brand":        "Turismo Bogotá",
    "foot.desc":         "Tu guía oficial para descubrir lo mejor de la capital de Colombia. Cultura, gastronomía, naturaleza y mucho más.",
    "foot.links.title":  "Navegación",
    "foot.social.title": "Síguenos",
    "foot.rights":       "© 2024 Turismo Bogotá — Todos los derechos reservados. Hecho con",
    // Contact
    "contact.email":     "turismobo@gmail.com",
    "contact.phone":     "+57 (1) 327-4916",
    "contact.address":   "Carrera 8 #10-65, La Candelaria, Bogotá D.C.",
    "contact.hours":     "Lun – Dom: 7:00 am – 9:00 pm",
    // WhatsApp tooltip
    "wa.tooltip":        "¡Escríbenos!",
  },
  en: {
    "topbar.phone":      "+57 (1) 327-4916",
    "topbar.hours":      "Mon – Sun: 7:00 am – 9:00 pm",
    "nav.routes":        "Routes",
    "nav.culture":       "Culture",
    "nav.gastronomy":    "Gastronomy",
    "nav.events":        "Events",
    "nav.location":      "Location",
    "nav.contact":       "Contact",
    "hero.badge":        "🇨🇴 Capital City of Colombia",
    "hero.title1":       "Discover",
    "hero.title2":       "Bogotá",
    "hero.desc":         "A city that blends colonial history, urban art, unique gastronomy and mountain landscapes at 2,600 metres above sea level.",
    "hero.btn1":         "Explore routes",
    "hero.btn2":         "View map",
    "hero.scroll":       "Discover more",
    "sec.routes.title":  "Tourist Routes",
    "sec.routes.sub":    "Explore the most iconic destinations of the Colombian capital",
    "sec.culture.title": "Cultural Experiences",
    "sec.culture.sub":   "Art, history and traditions that bring Bogotá to life",
    "sec.gastro.title":  "Bogotá Gastronomy",
    "sec.gastro.sub":    "Flavours that tell the story and culture of the city",
    "sec.events.title":  "Events & Community",
    "sec.events.sub":    "Festivals, markets and spaces that unite Bogotanos",
    "sec.map.title":     "Where to find us?",
    "sec.map.sub":       "Bogotá, capital of Colombia",
    "map.title":         "Bogotá, Colombia",
    "map.desc":          "Capital of Colombia, located in the centre of the country on the Bogotá savannah at 2,600 m above sea level.",
    "map.coords":        "📍 Latitude: 4.7109° N  |  Longitude: 74.0721° W",
    "map.btn":           "Open Location in Google Maps",
    "map.feat1":         "🏔️ 2,600 m a.s.l.",
    "map.feat2":         "🌡️ Temperature: 7°C – 19°C",
    "map.feat3":         "🏙️ +8 million inhabitants",
    "map.feat4":         "✈️ El Dorado Airport",
    "btn.seemore":       "See more",
    "sub.histcenter":    "Historic Centre & La Candelaria",
    "sub.nature":        "Eastern Hills & Nature",
    "sub.museums":       "Museums & Urban Art",
    "sub.traditions":    "Traditions & Shows",
    "sub.typical":       "Traditional Typical Dishes",
    "sub.sweets":        "Colonial Sweets & Desserts",
    "sub.markets":       "Markets & Local Fairs",
    "sub.community":     "Community & Recreational Spaces",
    "foot.brand":        "Turismo Bogotá",
    "foot.desc":         "Your official guide to discover the best of Colombia's capital. Culture, gastronomy, nature and much more.",
    "foot.links.title":  "Navigation",
    "foot.social.title": "Follow us",
    "foot.rights":       "© 2024 Turismo Bogotá — All rights reserved. Made with",
    "contact.email":     "turismobo@gmail.com",
    "contact.phone":     "+57 (1) 327-4916",
    "contact.address":   "Carrera 8 #10-65, La Candelaria, Bogotá D.C.",
    "contact.hours":     "Mon – Sun: 7:00 am – 9:00 pm",
    "wa.tooltip":        "Chat with us!",
  }
};

let currentLang = "es";

function applyTranslation(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-href]").forEach(el => {
    const key = el.getAttribute("data-i18n-href");
    if (t[key] !== undefined) el.href = t[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key] !== undefined) el.placeholder = t[key];
  });
}

/* ---- Language selector ---- */
function initLangSelector() {
  const selects = document.querySelectorAll(".lang-select");
  selects.forEach(sel => {
    sel.addEventListener("change", e => {
      selects.forEach(s => (s.value = e.target.value));
      applyTranslation(e.target.value);
    });
  });
}

/* ---- Sticky navbar shadow ---- */
function initNavbarScroll() {
  const navbar = document.getElementById("mainNavbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });
}

/* ---- Active nav link ---- */
function initActiveLinks() {
  const sections = document.querySelectorAll("section[id]");
  const links    = document.querySelectorAll(".navbar__links a, .navbar__mobile a");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

/* ---- Mobile hamburger ---- */
function initHamburger() {
  const btn    = document.getElementById("hamburgerBtn");
  const mobile = document.getElementById("mobileNav");

  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    mobile.classList.toggle("open");
  });

  // Close on link click
  mobile.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      btn.classList.remove("open");
      mobile.classList.remove("open");
    });
  });
}

/* ---- Scroll to top ---- */
function initScrollTop() {
  const btn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---- Stats counter animation ---- */
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString() + (el.dataset.suffix || "");
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll(".stat__number[data-target]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.target, 10));
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

/* ---- Card "Ver más" modal ---- */
function initModals() {
  const overlay = document.getElementById("modalOverlay");
  const mImg    = document.getElementById("modalImg");
  const mTitle  = document.getElementById("modalTitle");
  const mDesc   = document.getElementById("modalDesc");
  const mTags   = document.getElementById("modalTags");
  const mClose  = document.getElementById("modalClose");

  document.querySelectorAll(".btn-ver-mas").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const card = btn.closest(".card");
      const img   = card.querySelector(".card__img-wrap img");
      const title = card.querySelector(".card__title");
      const desc  = card.querySelector(".card__desc");

      mImg.src   = img ? img.src   : "";
      mImg.alt   = img ? img.alt   : "";
      mTitle.textContent = title ? title.textContent : "";
      mDesc.textContent  = desc  ? desc.textContent  : "";

      // Tags from badge
      const badge = card.querySelector(".card__badge");
      mTags.innerHTML = "";
      if (badge) {
        const tag = document.createElement("span");
        tag.className = "modal__tag";
        tag.textContent = badge.textContent;
        mTags.appendChild(tag);
      }

      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  mClose.addEventListener("click", closeModal);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
}

/* ---- Reveal on scroll ---- */
function initReveal() {
  const items = document.querySelectorAll(".card, .stat, .subcategory__header, .map-card");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity   = "1";
        el.style.transform = "translateY(0)";
        setTimeout(() => {
          el.style.opacity    = "";
          el.style.transform  = "";
          el.style.transition = "";
        }, 550);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.08 });

  items.forEach(el => {
    el.style.opacity   = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity .5s ease, transform .5s ease";
    observer.observe(el);
  });
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  initLangSelector();
  initNavbarScroll();
  initActiveLinks();
  initHamburger();
  initScrollTop();
  initCounters();
  initModals();
  initReveal();
  applyTranslation("es"); // default language
});
