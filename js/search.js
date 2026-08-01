/* ════════════════════════════════════
   TradeConnect — Search Page JS
   ════════════════════════════════════ */

/* ──────────────────────────────────
   FAKE COMPANY DATA (15 companies)
   Replace with real data later
   ────────────────────────────────── */
const TRADERS = [
  {
    id: 1,
    name: "Mike Tremblay",
    business: "Tremblay Plumbing & Drain",
    category: "Plumbing",
    city: "Ottawa",
    areas: ["Ottawa", "Gatineau", "Nepean", "Barrhaven"],
    rating: 4.9,
    reviews: 312,
    available: true,
    price: 85,
    priceLabel: "$85/hr",
    avatar: "MT",
    color: "#3B82F6",
    tags: ["Emergency", "Drain Cleaning", "Water Heaters", "Pipe Repair"],
    verified: true,
    emergency: true,
    years: 14,
    jobs: 847,
  },
  {
    id: 2,
    name: "Sophie Gagnon",
    business: "S&G Plumbing Solutions",
    category: "Plumbing",
    city: "Gatineau",
    areas: ["Gatineau", "Ottawa", "Aylmer", "Hull"],
    rating: 4.7,
    reviews: 198,
    available: false,
    price: 80,
    priceLabel: "$80/hr",
    avatar: "SG",
    color: "#3B82F6",
    tags: ["Renovations", "Bathroom Installs", "Leak Detection"],
    verified: true,
    emergency: false,
    years: 9,
    jobs: 534,
  },
  {
    id: 3,
    name: "David Chen",
    business: "ProRoof Ottawa",
    category: "Roofing",
    city: "Ottawa",
    areas: ["Ottawa", "Kanata", "Orleans", "Gloucester"],
    rating: 4.8,
    reviews: 427,
    available: true,
    price: 120,
    priceLabel: "$120/hr",
    avatar: "DC",
    color: "#8B5CF6",
    tags: ["Shingles", "Flat Roofs", "Eavestroughs", "Skylights"],
    verified: true,
    emergency: false,
    years: 18,
    jobs: 1203,
  },
  {
    id: 4,
    name: "James MacLeod",
    business: "MacLeod Roofing",
    category: "Roofing",
    city: "Kanata",
    areas: ["Kanata", "Ottawa", "Stittsville", "Arnprior"],
    rating: 4.6,
    reviews: 89,
    available: true,
    price: 110,
    priceLabel: "$110/hr",
    avatar: "JM",
    color: "#8B5CF6",
    tags: ["Metal Roofing", "Repairs", "Inspections"],
    verified: false,
    emergency: false,
    years: 7,
    jobs: 298,
  },
  {
    id: 5,
    name: "Raj Patel",
    business: "Patel Heating & Cooling",
    category: "HVAC",
    city: "Ottawa",
    areas: ["Ottawa", "Gatineau", "Nepean", "Gloucester", "Casselman"],
    rating: 5.0,
    reviews: 561,
    available: true,
    price: 95,
    priceLabel: "$95/hr",
    avatar: "RP",
    color: "#F59E0B",
    tags: ["Furnaces", "AC Units", "Heat Pumps", "Duct Cleaning"],
    verified: true,
    emergency: true,
    years: 22,
    jobs: 1891,
  },
  {
    id: 6,
    name: "Marie Dubois",
    business: "Confort Total HVAC",
    category: "HVAC",
    city: "Gatineau",
    areas: ["Gatineau", "Ottawa", "Aylmer", "Buckingham"],
    rating: 4.8,
    reviews: 203,
    available: false,
    price: 90,
    priceLabel: "$90/hr",
    avatar: "MD",
    color: "#F59E0B",
    tags: ["Bilingual", "Heat Pumps", "Mini-Splits", "Maintenance"],
    verified: true,
    emergency: false,
    years: 11,
    jobs: 612,
  },
  {
    id: 7,
    name: "Ana Oliveira",
    business: "Sparkle Home Services",
    category: "Cleaning",
    city: "Ottawa",
    areas: ["Ottawa", "Kanata", "Barrhaven", "Orleans"],
    rating: 4.9,
    reviews: 884,
    available: true,
    price: 45,
    priceLabel: "$45/hr",
    avatar: "AO",
    color: "#10B981",
    tags: ["Deep Clean", "Move In/Out", "Post-Reno", "Recurring"],
    verified: true,
    emergency: false,
    years: 6,
    jobs: 3241,
  },
  {
    id: 8,
    name: "Tyler Nguyen",
    business: "Fresh Start Cleaning Co.",
    category: "Cleaning",
    city: "Orleans",
    areas: ["Orleans", "Ottawa", "Gloucester", "Cumberland"],
    rating: 4.7,
    reviews: 342,
    available: true,
    price: 40,
    priceLabel: "$40/hr",
    avatar: "TN",
    color: "#10B981",
    tags: ["Commercial", "Residential", "Carpet Cleaning", "Windows"],
    verified: true,
    emergency: false,
    years: 4,
    jobs: 1102,
  },
  {
    id: 9,
    name: "Frank Bouchard",
    business: "Bouchard Electric",
    category: "Electrician",
    city: "Ottawa",
    areas: ["Ottawa", "Gatineau", "Nepean", "Richmond"],
    rating: 4.9,
    reviews: 673,
    available: true,
    price: 100,
    priceLabel: "$100/hr",
    avatar: "FB",
    color: "#EF4444",
    tags: ["Panel Upgrades", "EV Chargers", "Pot Lights", "Emergency"],
    verified: true,
    emergency: true,
    years: 20,
    jobs: 2134,
  },
  {
    id: 10,
    name: "Priya Sharma",
    business: "Wired Right Electrical",
    category: "Electrician",
    city: "Gatineau",
    areas: ["Gatineau", "Ottawa", "Aylmer", "Pontiac"],
    rating: 4.8,
    reviews: 156,
    available: false,
    price: 95,
    priceLabel: "$95/hr",
    avatar: "PS",
    color: "#EF4444",
    tags: ["Smart Home", "Solar", "Inspections", "Bilingual"],
    verified: true,
    emergency: false,
    years: 8,
    jobs: 487,
  },
  {
    id: 11,
    name: "Carlos Reyes",
    business: "Reyes Pro Painting",
    category: "Painting",
    city: "Ottawa",
    areas: ["Ottawa", "Kanata", "Stittsville", "Barrhaven"],
    rating: 4.8,
    reviews: 445,
    available: true,
    price: 55,
    priceLabel: "$55/hr",
    avatar: "CR",
    color: "#EC4899",
    tags: ["Interior", "Exterior", "Cabinet Refinishing", "Commercial"],
    verified: true,
    emergency: false,
    years: 12,
    jobs: 1567,
  },
  {
    id: 12,
    name: "Steve Laframboise",
    business: "Green Thumb Landscaping",
    category: "Landscaping",
    city: "Ottawa",
    areas: ["Ottawa", "Gloucester", "Orleans", "Cumberland", "Casselman"],
    rating: 4.7,
    reviews: 289,
    available: true,
    price: 65,
    priceLabel: "$65/hr",
    avatar: "SL",
    color: "#10B981",
    tags: ["Lawn Care", "Interlock", "Snow Removal", "Planting"],
    verified: true,
    emergency: false,
    years: 10,
    jobs: 923,
  },
  {
    id: 13,
    name: "Nadia Kowalski",
    business: "NK Cleaning & Sanitation",
    category: "Cleaning",
    city: "Nepean",
    areas: ["Nepean", "Ottawa", "Barrhaven", "Kanata"],
    rating: 4.6,
    reviews: 178,
    available: false,
    price: 42,
    priceLabel: "$42/hr",
    avatar: "NK",
    color: "#10B981",
    tags: ["Eco-Friendly", "Office Cleaning", "Disinfection", "Weekly"],
    verified: false,
    emergency: false,
    years: 3,
    jobs: 521,
  },
  {
    id: 14,
    name: "Luc Fontaine",
    business: "Fontaine Roofing & Siding",
    category: "Roofing",
    city: "Gatineau",
    areas: ["Gatineau", "Ottawa", "Hull", "Aylmer", "Buckingham"],
    rating: 4.9,
    reviews: 334,
    available: true,
    price: 115,
    priceLabel: "$115/hr",
    avatar: "LF",
    color: "#8B5CF6",
    tags: ["Shingles", "Siding", "Gutters", "Bilingual"],
    verified: true,
    emergency: false,
    years: 16,
    jobs: 1089,
  },
  {
    id: 15,
    name: "Omar Hassan",
    business: "Capital City Plumbing",
    category: "Plumbing",
    city: "Ottawa",
    areas: ["Ottawa", "Kanata", "Nepean", "Stittsville"],
    rating: 4.8,
    reviews: 267,
    available: true,
    price: 90,
    priceLabel: "$90/hr",
    avatar: "OH",
    color: "#3B82F6",
    tags: ["Water Heaters", "Pipe Replacement", "Backflow", "Emergency"],
    verified: true,
    emergency: true,
    years: 11,
    jobs: 798,
  },
];


/* ──────────────────────────────────
   KEYWORD MAP
   Maps common search terms → category
   Add more words here any time
   ────────────────────────────────── */
const KEYWORD_MAP = {
  Plumbing: [
    'plumber', 'plumbers', 'pipe', 'pipes', 'drain', 'drains',
    'leak', 'leaky', 'faucet', 'toilet', 'sink', 'water heater', 'hot water',
    'sewer', 'clog', 'clogged', 'backflow', 'tap', 'shower', 'bathtub',
    'water pressure', 'burst pipe', 'flood',
  ],
  Roofing: [
    'roofer', 'roofers', 'roof', 'shingle', 'shingles', 'flat roof',
    'eavestrough', 'eavestroughs', 'gutter', 'gutters', 'skylight',
    'soffit', 'fascia', 'siding', 'metal roof', 'asphalt',
  ],
  HVAC: [
    'furnace', 'furnaces', 'heating', 'cooling', 'air conditioner',
    'ac', 'a/c', 'heat pump', 'duct', 'ducts', 'duct cleaning',
    'thermostat', 'boiler', 'mini split', 'ventilation', 'air quality',
    'humidifier', 'no heat', 'no cooling',
  ],
  Cleaning: [
    'cleaner', 'cleaners', 'clean', 'maid', 'housekeeping',
    'deep clean', 'move in', 'move out', 'post reno', 'carpet',
    'window cleaning', 'office cleaning', 'sanitize', 'disinfect', 'tidy',
  ],
  Electrician: [
    'electrician', 'electricians', 'electrical', 'electric', 'wiring',
    'panel', 'breaker', 'outlet', 'plug', 'pot light', 'pot lights',
    'ev charger', 'solar', 'generator', 'no power', 'lights', 'switch',
    'smart home',
  ],
  Painting: [
    'painter', 'painters', 'paint', 'interior', 'exterior',
    'wall', 'walls', 'ceiling', 'trim', 'cabinet', 'refinish',
    'stain', 'primer', 'colour', 'color', 'touch up',
  ],
  Landscaping: [
    'landscaper', 'landscapers', 'lawn', 'grass', 'mowing', 'mow',
    'garden', 'gardening', 'snow removal', 'snow', 'interlock',
    'patio', 'deck', 'fence', 'tree', 'trimming', 'hedge',
    'planting', 'sod', 'mulch', 'yard',
  ],
};

function resolveCategory(keyword) {
  const kw = keyword.toLowerCase().trim();
  for (const [category, keywords] of Object.entries(KEYWORD_MAP)) {
    if (keywords.some(k => kw.includes(k) || k.includes(kw))) {
      return category;
    }
  }
  return null;
}


/* ──────────────────────────────────
   STATE
   ────────────────────────────────── */
let state = {
  service: '',
  location: '',
  category: 'all',
  availability: 'all',
  rating: 0,
  verifiedOnly: false,
  emergencyOnly: false,
  sort: 'rating',
};


/* ──────────────────────────────────
   HELPERS
   ────────────────────────────────── */
function starsHTML(rating) {
  let html = '<span class="stars">';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star ${i <= Math.round(rating) ? 'filled' : 'empty'}">★</span>`;
  }
  html += '</span>';
  return html;
}

function getParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    service: params.get('service') || '',
    location: params.get('location') || '',
  };
}

function slugify(text) {
  return text.toString().toLowerCase().trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}


/* ──────────────────────────────────
   FILTER & SORT
   ────────────────────────────────── */
function filterTraders() {
  return TRADERS.filter(t => {

    // Category
    if (state.category !== 'all' && t.category !== state.category) return false;

    // Availability
    if (state.availability === 'available' && !t.available) return false;

    // Rating
    if (t.rating < state.rating) return false;

    // Verified
    if (state.verifiedOnly && !t.verified) return false;

    // Emergency
    if (state.emergencyOnly && !t.emergency) return false;

    // Service keyword search — smart matching
    if (state.service) {
      const kw = state.service.toLowerCase().trim();

      // 1. Try to resolve to a known category via keyword map
      const resolvedCategory = resolveCategory(kw);

      // 2. Direct text match against category, name, business, tags
      const directMatch =
        t.category.toLowerCase().includes(kw) ||
        t.name.toLowerCase().includes(kw) ||
        t.business.toLowerCase().includes(kw) ||
        t.tags.some(tag => tag.toLowerCase().includes(kw));

      // 3. Keyword map category match
      const categoryMatch = resolvedCategory && t.category === resolvedCategory;

      if (!directMatch && !categoryMatch) return false;
    }

    // Location search
    if (state.location) {
      const loc = state.location.toLowerCase();
      const match =
        t.city.toLowerCase().includes(loc) ||
        t.areas.some(a => a.toLowerCase().includes(loc));
      if (!match) return false;
    }

    return true;
  });
}

function sortTraders(traders) {
  return [...traders].sort((a, b) => {
    switch (state.sort) {
      case 'rating':   return b.rating - a.rating;
      case 'reviews':  return b.reviews - a.reviews;
      case 'available': return (b.available ? 1 : 0) - (a.available ? 1 : 0);
      case 'name':     return a.name.localeCompare(b.name);
      default:         return 0;
    }
  });
}


/* ──────────────────────────────────
   RENDER
   ────────────────────────────────── */
function renderCard(trader) {
  return `
    <a class="trader-card" href="profile.html?id=${trader.id}" aria-label="View ${trader.name}'s profile">

      <div class="card-top">
        <div class="card-identity">
          <div class="trader-avatar" style="background:${trader.color}20; border-color:${trader.color}50; color:${trader.color};">
            ${trader.avatar}
          </div>
          <div>
            <p class="trader-name">${trader.name}</p>
            <p class="trader-city">📍 ${trader.city}</p>
          </div>
        </div>
        <span class="avail-badge ${trader.available ? 'available' : 'busy'}">
          <span class="avail-dot"></span>
          ${trader.available ? 'Available' : 'Busy'}
        </span>
      </div>

      <p class="trader-business">${trader.business}</p>

      <div class="card-rating">
        ${starsHTML(trader.rating)}
        <span class="rating-value">${trader.rating.toFixed(1)}</span>
        <span class="rating-count">(${trader.reviews} reviews)</span>
      </div>

      <div class="card-tags">
        ${trader.tags.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}
        ${trader.emergency ? '<span class="tag" style="color:#EF4444; border-color:rgba(239,68,68,0.2);">🚨 Emergency</span>' : ''}
      </div>

      <div class="card-footer">
        <div>
          <span class="trader-price">${trader.priceLabel} <span>starting</span></span>
        </div>
        <div style="display:flex; gap:6px; align-items:center;">
          ${trader.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
        </div>
      </div>

      <p class="card-areas">Serves: ${trader.areas.slice(0, 3).join(' · ')}${trader.areas.length > 3 ? ' +more' : ''}</p>

    </a>
  `;
}

function renderResults() {
  const filtered = filterTraders();
  const sorted   = sortTraders(filtered);

  const grid       = document.getElementById('results-grid');
  const emptyState = document.getElementById('empty-state');
  const countEl    = document.getElementById('results-count');

  countEl.textContent = `${sorted.length} professional${sorted.length !== 1 ? 's' : ''} found`;

  if (sorted.length === 0) {
    grid.innerHTML = '';
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    grid.innerHTML = sorted.map(renderCard).join('');
  }

  renderActiveTags();
}

function renderActiveTags() {
  const container = document.getElementById('active-filters');
  const tags = [];

  if (state.category !== 'all')      tags.push({ label: state.category, key: 'category', reset: 'all' });
  if (state.availability !== 'all')  tags.push({ label: 'Available Now', key: 'availability', reset: 'all' });
  if (state.rating > 0)              tags.push({ label: `${state.rating}★+`, key: 'rating', reset: 0 });
  if (state.verifiedOnly)            tags.push({ label: 'Verified Only', key: 'verifiedOnly', reset: false });
  if (state.emergencyOnly)           tags.push({ label: 'Emergency', key: 'emergencyOnly', reset: false });
  if (state.service)                 tags.push({ label: `"${state.service}"`, key: 'service', reset: '' });
  if (state.location)                tags.push({ label: `📍 ${state.location}`, key: 'location', reset: '' });

  container.innerHTML = tags.map(tag => `
    <span class="filter-tag">
      ${tag.label}
      <button onclick="clearTag('${tag.key}', ${JSON.stringify(tag.reset)})" aria-label="Remove filter ${tag.label}">×</button>
    </span>
  `).join('');
}


/* ──────────────────────────────────
   FILTER ACTIONS
   ────────────────────────────────── */
function clearTag(key, reset) {
  state[key] = reset;

  // Sync UI controls back
  if (key === 'category') {
    document.querySelector(`input[name="category"][value="${reset}"]`).checked = true;
  }
  if (key === 'availability') {
    document.querySelector(`input[name="availability"][value="${reset}"]`).checked = true;
  }
  if (key === 'rating') {
    document.querySelector(`input[name="rating"][value="${reset}"]`).checked = true;
  }
  if (key === 'verifiedOnly') {
    document.getElementById('verified-only').checked = false;
  }
  if (key === 'emergencyOnly') {
    document.getElementById('emergency-only').checked = false;
  }
  if (key === 'service') {
    document.getElementById('nav-service-input').value = '';
  }
  if (key === 'location') {
    document.getElementById('nav-location-input').value = '';
  }

  renderResults();
}

function resetAllFilters() {
  state = { ...state, category: 'all', availability: 'all', rating: 0, verifiedOnly: false, emergencyOnly: false, service: '', location: '' };
  document.querySelector('input[name="category"][value="all"]').checked    = true;
  document.querySelector('input[name="availability"][value="all"]').checked = true;
  document.querySelector('input[name="rating"][value="0"]').checked         = true;
  document.getElementById('verified-only').checked   = false;
  document.getElementById('emergency-only').checked  = false;
  document.getElementById('nav-service-input').value  = '';
  document.getElementById('nav-location-input').value = '';
  renderResults();
}


/* ──────────────────────────────────
   INIT
   ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // Pre-fill search inputs from URL params
  const { service, location } = getParams();
  if (service) {
    state.service = service;
    document.getElementById('nav-service-input').value = service;
  }
  if (location) {
    state.location = location;
    document.getElementById('nav-location-input').value = location;
    document.getElementById('results-location').textContent = `near ${location}`;
  }

  // Initial render
  renderResults();

  // Category filter
  document.querySelectorAll('input[name="category"]').forEach(input => {
    input.addEventListener('change', () => {
      state.category = input.value;
      renderResults();
    });
  });

  // Availability filter
  document.querySelectorAll('input[name="availability"]').forEach(input => {
    input.addEventListener('change', () => {
      state.availability = input.value;
      renderResults();
    });
  });

  // Rating filter
  document.querySelectorAll('input[name="rating"]').forEach(input => {
    input.addEventListener('change', () => {
      state.rating = parseFloat(input.value);
      renderResults();
    });
  });

  // Verified checkbox
  document.getElementById('verified-only').addEventListener('change', e => {
    state.verifiedOnly = e.target.checked;
    renderResults();
  });

  // Emergency checkbox
  document.getElementById('emergency-only').addEventListener('change', e => {
    state.emergencyOnly = e.target.checked;
    renderResults();
  });

  // Sort select
  document.getElementById('sort-select').addEventListener('change', e => {
    state.sort = e.target.value;
    renderResults();
  });

  // Clear all filters
  document.getElementById('clear-filters').addEventListener('click', resetAllFilters);
  document.getElementById('reset-empty').addEventListener('click', resetAllFilters);

  // Navbar search button
  document.getElementById('nav-search-btn').addEventListener('click', () => {
    state.service  = document.getElementById('nav-service-input').value.trim();
    state.location = document.getElementById('nav-location-input').value.trim();
    if (state.location) {
      document.getElementById('results-location').textContent = `near ${state.location}`;
    }
    renderResults();
  });

  // Enter key on nav inputs
  ['nav-service-input', 'nav-location-input'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('nav-search-btn').click();
    });
  });

});
