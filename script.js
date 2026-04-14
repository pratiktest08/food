/* =========================================================
   MumbaiEats.in — script.js
   =========================================================
   SETUP: Replace YOUR_GOOGLE_API_KEY_HERE with your key.
   Get one at: https://console.cloud.google.com/
   Enable: Places API, Maps JavaScript API, Maps Static API
   ========================================================= */

const GOOGLE_API_KEY = "AIzaSyAyEaV7KFPB1mR_61pMSigTSLsxih9_l6o";

/* ── Fallback / Demo Data ─────────────────────────────────
   When no API key is set, the site shows this rich demo data.
   Once you add your key, real Places API data is fetched.
   ─────────────────────────────────────────────────────── */
const DEMO_DATA = {
  vadapav: [
    { place_id:"vp1", name:"Ashok Vada Pav", rating:4.8, user_ratings_total:12420, vicinity:"Dadar West, Mumbai", category:"vadapav", emoji:"🥖", lat:19.018, lng:72.843, phone:"+91 98765 11111", hours:["Mon-Sun: 7am – 10pm"], trending:true },
    { place_id:"vp2", name:"Shivaji Park Vada Pav", rating:4.7, user_ratings_total:9800, vicinity:"Shivaji Park, Dadar", category:"vadapav", emoji:"🥖", lat:19.025, lng:72.840, phone:"+91 98765 22222", hours:["Mon-Sun: 8am – 9pm"] },
    { place_id:"vp3", name:"Kirti College Vada Pav", rating:4.6, user_ratings_total:7200, vicinity:"Kirti College, Dadar", category:"vadapav", emoji:"🥖", lat:19.028, lng:72.836, hours:["Mon-Sat: 7am – 8pm"] },
    { place_id:"vp4", name:"Bhau's Vada Pav Stall", rating:4.5, user_ratings_total:5500, vicinity:"Andheri Station, Mumbai", category:"vadapav", emoji:"🥖", lat:19.119, lng:72.847, hours:["Mon-Sun: 6am – 11pm"] },
    { place_id:"vp5", name:"Rajesh Vada Pav", rating:4.4, user_ratings_total:4100, vicinity:"Borivali East, Mumbai", category:"vadapav", emoji:"🥖", lat:19.228, lng:72.865, hours:["Mon-Sun: 7am – 9pm"] },
    { place_id:"vp6", name:"CST Station Vada Pav", rating:4.4, user_ratings_total:18000, vicinity:"Chhatrapati Shivaji Terminus, Mumbai", category:"vadapav", emoji:"🥖", lat:18.940, lng:72.835, trending:true, hours:["Mon-Sun: 5am – midnight"] },
    { place_id:"vp7", name:"Jumbo Vada Pav", rating:4.3, user_ratings_total:3200, vicinity:"Thane West, Mumbai", category:"vadapav", emoji:"🥖", lat:19.197, lng:72.961, hours:["Mon-Sun: 8am – 10pm"] },
    { place_id:"vp8", name:"Mama's Original Vada Pav", rating:4.6, user_ratings_total:6700, vicinity:"Bandra West, Mumbai", category:"vadapav", emoji:"🥖", lat:19.059, lng:72.836, hours:["Mon-Sun: 7am – 9pm"] },
    { place_id:"vp9", name:"Sadanand Vada Pav", rating:4.5, user_ratings_total:5000, vicinity:"Goregaon East, Mumbai", category:"vadapav", emoji:"🥖", lat:19.162, lng:72.868, hours:["Mon-Sun: 7am – 8pm"] },
    { place_id:"vp10", name:"Laxmi Vada Pav", rating:4.3, user_ratings_total:2800, vicinity:"Kurla West, Mumbai", category:"vadapav", emoji:"🥖", lat:19.072, lng:72.878, hours:["Mon-Sat: 8am – 9pm"] },
  ],
  biryani: [
    { place_id:"br1", name:"Jaffer Bhai's Delhi Darbar", rating:4.7, user_ratings_total:21000, vicinity:"Colaba, Mumbai", category:"biryani", emoji:"🍛", lat:18.921, lng:72.832, phone:"+91 22 2202 0235", trending:true, hours:["Mon-Sun: 12pm – 11:30pm"] },
    { place_id:"br2", name:"Khyber Restaurant", rating:4.6, user_ratings_total:15000, vicinity:"Fort, Mumbai", category:"biryani", emoji:"🍛", lat:18.932, lng:72.834, phone:"+91 22 2267 3227", hours:["Mon-Sun: 12:30pm – 3:30pm, 7pm – 11:30pm"] },
    { place_id:"br3", name:"Noorani Biryani", rating:4.5, user_ratings_total:11200, vicinity:"Tardeo, Mumbai", category:"biryani", emoji:"🍛", lat:18.969, lng:72.821, hours:["Mon-Sun: 11am – 11pm"] },
    { place_id:"br4", name:"Haji Ali Juice Centre", rating:4.4, user_ratings_total:19000, vicinity:"Haji Ali, Mumbai", category:"biryani", emoji:"🍛", lat:18.982, lng:72.809, trending:true, hours:["Mon-Sun: 8am – midnight"] },
    { place_id:"br5", name:"Café Noorani", rating:4.5, user_ratings_total:8900, vicinity:"Haji Ali, Worli", category:"biryani", emoji:"🍛", lat:18.985, lng:72.812, hours:["Mon-Sun: 11am – 12am"] },
    { place_id:"br6", name:"Anwar's Biryani", rating:4.3, user_ratings_total:6500, vicinity:"Mohammed Ali Road, Mumbai", category:"biryani", emoji:"🍛", lat:18.952, lng:72.831, hours:["Mon-Sun: 1pm – 11pm"] },
    { place_id:"br7", name:"Zam Zam Restaurant", rating:4.4, user_ratings_total:7800, vicinity:"Mohammad Ali Road, Mumbai", category:"biryani", emoji:"🍛", lat:18.951, lng:72.830, hours:["Mon-Sun: 12pm – 11pm"] },
    { place_id:"br8", name:"Trishna", rating:4.6, user_ratings_total:9200, vicinity:"Kala Ghoda, Fort", category:"biryani", emoji:"🍛", lat:18.931, lng:72.833, hours:["Mon-Sun: 12pm – 3pm, 7pm – 11:30pm"] },
    { place_id:"br9", name:"Biryani Blues Andheri", rating:4.2, user_ratings_total:4100, vicinity:"Andheri West, Mumbai", category:"biryani", emoji:"🍛", lat:19.131, lng:72.826, hours:["Mon-Sun: 11am – 11pm"] },
    { place_id:"br10", name:"Paradise Biryani Bandra", rating:4.3, user_ratings_total:5500, vicinity:"Bandra West, Mumbai", category:"biryani", emoji:"🍛", lat:19.062, lng:72.833, hours:["Mon-Sun: 12pm – 11pm"] },
  ],
  streetfood: [
    { place_id:"sf1", name:"Elco Pani Puri", rating:4.7, user_ratings_total:8100, vicinity:"Bandra West, Mumbai", category:"streetfood", emoji:"🌮", lat:19.058, lng:72.833, phone:"+91 98765 33333", hours:["Mon-Sun: 11am – 10pm"], trending:true },
    { place_id:"sf2", name:"Pav Bhaji at Chowpatty", rating:4.5, user_ratings_total:22000, vicinity:"Chowpatty Beach, Mumbai", category:"streetfood", emoji:"🌮", lat:18.955, lng:72.812, hours:["Mon-Sun: 5pm – midnight"] },
    { place_id:"sf3", name:"Bhelpuri House Juhu", rating:4.4, user_ratings_total:6600, vicinity:"Juhu Beach, Mumbai", category:"streetfood", emoji:"🌮", lat:19.097, lng:72.827, hours:["Mon-Sun: 4pm – 11pm"] },
    { place_id:"sf4", name:"Ram Ashraya", rating:4.8, user_ratings_total:14000, vicinity:"Matunga, Mumbai", category:"streetfood", emoji:"🌮", lat:19.022, lng:72.856, hours:["Mon-Sun: 7am – 10pm"] },
    { place_id:"sf5", name:"Swati Snacks", rating:4.7, user_ratings_total:11000, vicinity:"Tardeo, Mumbai", category:"streetfood", emoji:"🌮", lat:18.970, lng:72.821, phone:"+91 22 2351 4165", hours:["Mon-Sun: 11am – 10pm"] },
    { place_id:"sf6", name:"Kala Ghoda Café", rating:4.4, user_ratings_total:8400, vicinity:"Kala Ghoda, Fort", category:"cafe", emoji:"☕", lat:18.929, lng:72.833, hours:["Mon-Sun: 9am – 10pm"] },
    { place_id:"sf7", name:"Mahesh Lunch Home", rating:4.3, user_ratings_total:7200, vicinity:"Fort, Mumbai", category:"streetfood", emoji:"🌮", lat:18.930, lng:72.834, hours:["Mon-Sun: 11:30am – 4pm, 7pm – 11pm"] },
    { place_id:"sf8", name:"Bademiyan Kebabs", rating:4.5, user_ratings_total:13000, vicinity:"Colaba, Mumbai", category:"streetfood", emoji:"🌮", lat:18.920, lng:72.831, hours:["Mon-Sun: 7pm – 4am"] },
  ],
  cafe: [
    { place_id:"ca1", name:"Irani Chai at Kyani & Co", rating:4.6, user_ratings_total:9100, vicinity:"Marine Lines, Mumbai", category:"cafe", emoji:"☕", lat:18.946, lng:72.822, hours:["Mon-Sun: 6am – 10pm"], trending:true },
    { place_id:"ca2", name:"Café Mondegar", rating:4.5, user_ratings_total:17000, vicinity:"Colaba, Mumbai", category:"cafe", emoji:"☕", lat:18.922, lng:72.831, phone:"+91 22 2202 0591", hours:["Mon-Sun: 8am – 11:30pm"] },
    { place_id:"ca3", name:"Leopold Café", rating:4.3, user_ratings_total:22000, vicinity:"Colaba, Mumbai", category:"cafe", emoji:"☕", lat:18.921, lng:72.831, hours:["Mon-Sun: 8am – midnight"] },
    { place_id:"ca4", name:"Café Mysore Matunga", rating:4.7, user_ratings_total:8800, vicinity:"Matunga East, Mumbai", category:"cafe", emoji:"☕", lat:19.024, lng:72.858, hours:["Mon-Sun: 7am – 10pm"] },
    { place_id:"ca5", name:"Saltwater Café Bandra", rating:4.4, user_ratings_total:5900, vicinity:"Bandra West, Mumbai", category:"cafe", emoji:"☕", lat:19.057, lng:72.837, hours:["Mon-Sun: 9am – 11pm"] },
    { place_id:"ca6", name:"Prithvi Café Juhu", rating:4.5, user_ratings_total:7200, vicinity:"Juhu, Mumbai", category:"cafe", emoji:"☕", lat:19.103, lng:72.827, hours:["Mon-Sun: 10am – 11pm"] },
  ]
};

/* ── Helpers ──────────────────────────────────────────── */
const ALL_PLACES = [
  ...DEMO_DATA.vadapav,
  ...DEMO_DATA.biryani,
  ...DEMO_DATA.streetfood,
  ...DEMO_DATA.cafe
];

const CATEGORY_META = {
  vadapav:    { label:"Vada Pav",   emoji:"🥖", color:"#FF6B00", bg:"rgba(255,107,0,0.1)" },
  biryani:    { label:"Biryani",    emoji:"🍛", color:"#E8143C", bg:"rgba(232,20,60,0.1)" },
  streetfood: { label:"Street Food",emoji:"🌮", color:"#00B894", bg:"rgba(0,184,148,0.1)" },
  cafe:       { label:"Cafe",       emoji:"☕", color:"#F5A623", bg:"rgba(245,166,35,0.1)" },
};

function getCategoryMeta(cat) {
  return CATEGORY_META[cat] || { label:cat, emoji:"🍽️", color:"#FF6B00", bg:"rgba(255,107,0,0.1)" };
}

function starsHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '<span class="star-row">';
  for (let i=1;i<=5;i++) {
    if (i<=full) html+=`<span class="filled">★</span>`;
    else if (i===full+1 && half) html+=`<span class="filled" style="opacity:0.6">★</span>`;
    else html+=`<span>★</span>`;
  }
  return html+'</span>';
}

function formatCount(n) {
  if (n>=1000) return (n/1000).toFixed(1)+'k';
  return n;
}

function buildCard(place, rank) {
  const meta = getCategoryMeta(place.category);
  const trendBadge = place.trending
    ? `<span class="trending-badge">🔥 Trending</span>`
    : '';
  const rankBadge = rank
    ? `<div style="position:absolute;top:12px;left:12px;z-index:2;background:${meta.color};color:white;font-family:Syne,sans-serif;font-weight:800;font-size:0.9rem;width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;">#${rank}</div>`
    : '';

  return `
    <a href="detail.html?id=${place.place_id}" class="restaurant-card" data-category="${place.category}">
      <div class="card-img" style="background:linear-gradient(135deg,${meta.bg.replace('0.1','0.3')} 0%,${meta.bg.replace('0.1','0.15')} 100%);">
        ${rankBadge}
        <span style="font-size:3.5rem;position:relative;z-index:1;">${place.emoji}</span>
        ${trendBadge ? `<div style="position:absolute;top:12px;right:12px;z-index:2;">${trendBadge}</div>` : ''}
      </div>
      <div class="card-body">
        <div>
          <span class="category-pill" style="background:${meta.bg};color:${meta.color};">${meta.emoji} ${meta.label}</span>
        </div>
        <div class="card-name">${place.name}</div>
        <div class="card-addr">📍 ${place.vicinity}</div>
        <div class="card-footer">
          <div>
            <div class="star-badge">⭐ ${place.rating}</div>
            <div class="reviews-count">${formatCount(place.user_ratings_total)} reviews</div>
          </div>
          <span class="view-btn-card">View →</span>
        </div>
      </div>
    </a>
  `;
}

/* ── Theme Toggle ─────────────────────────────────────── */
function initTheme() {
  const saved = localStorage.getItem('me-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  document.body.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function updateThemeIcon(theme) {
  document.querySelectorAll('.theme-icon').forEach(el => {
    el.textContent = theme === 'dark' ? '☀️' : '🌙';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  // Theme toggle
  document.querySelectorAll('#themeToggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme');
      const next = curr === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      document.body.setAttribute('data-theme', next);
      localStorage.setItem('me-theme', next);
      updateThemeIcon(next);
    });
  });

  // Mobile menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Sticky navbar
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Page-specific inits
  const page = location.pathname.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === '') initHomePage();
  else if (page === 'listing.html') initListingPage();
  else if (page === 'detail.html') initDetailPage();
  else if (page === 'map.html') initMapPage();
  else if (page === 'admin.html') initAdminPage();

  // Lazy load images
  initLazyLoad();

  // Stats counter on homepage
  if (page === 'index.html' || page === '') initStats();
});

/* ── Toast ─────────────────────────────────────────────── */
function showToast(msg, duration=2500) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── HOME PAGE ────────────────────────────────────────── */
function initHomePage() {
  // Load Vada Pav grid (top 8)
  const vpGrid = document.getElementById('vadaPavGrid');
  if (vpGrid) {
    const places = [...DEMO_DATA.vadapav].sort((a,b)=>b.rating-a.rating).slice(0,8);
    vpGrid.innerHTML = places.map((p,i)=>buildCard(p,i+1)).join('');
    animateCards(vpGrid);
  }

  // Load Biryani grid (top 8)
  const brGrid = document.getElementById('biryaniGrid');
  if (brGrid) {
    const places = [...DEMO_DATA.biryani].sort((a,b)=>b.rating-a.rating).slice(0,8);
    brGrid.innerHTML = places.map((p,i)=>buildCard(p,i+1)).join('');
    animateCards(brGrid);
  }

  // Hero search on enter
  const heroInput = document.getElementById('heroSearch');
  if (heroInput) {
    heroInput.addEventListener('keydown', e => { if (e.key==='Enter') doSearch(); });
  }
}

function doSearch() {
  const q = document.getElementById('heroSearch')?.value?.trim();
  const loc = document.getElementById('locationFilter')?.value;
  let url = 'listing.html?';
  if (q) url += `q=${encodeURIComponent(q)}&`;
  if (loc) url += `area=${encodeURIComponent(loc)}`;
  location.href = url;
}

function quickSearch(term) {
  location.href = `listing.html?q=${encodeURIComponent(term)}`;
}

/* ── LISTING PAGE ─────────────────────────────────────── */
let allListingData = [];
let filteredData = [];
let currentPage = 1;
const PER_PAGE = 12;

function initListingPage() {
  // Pull URL params
  const params = new URLSearchParams(location.search);
  const initCat  = params.get('category') || '';
  const initQ    = params.get('q') || '';
  const initArea = params.get('area') || '';

  // Set filter defaults
  if (initCat)  document.getElementById('categoryFilter').value = initCat;
  if (initArea) document.getElementById('areaFilter').value = initArea;
  if (initQ)    document.getElementById('listingSearch').value = initQ;

  // Build full dataset
  allListingData = [...ALL_PLACES];

  // Listen for filter changes
  ['listingSearch','categoryFilter','areaFilter','sortFilter','ratingFilter'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { currentPage=1; applyFilters(); });
  });

  // View toggle
  document.getElementById('gridViewBtn')?.addEventListener('click', () => setView('grid'));
  document.getElementById('listViewBtn')?.addEventListener('click', () => setView('list'));

  applyFilters();

  // Try Google Places API fetch
  if (GOOGLE_API_KEY !== "YOUR_GOOGLE_API_KEY_HERE") {
    fetchGooglePlaces();
  }
}

function applyFilters() {
  const q      = document.getElementById('listingSearch')?.value?.toLowerCase().trim();
  const cat    = document.getElementById('categoryFilter')?.value;
  const area   = document.getElementById('areaFilter')?.value?.toLowerCase();
  const sort   = document.getElementById('sortFilter')?.value || 'rating';
  const minRat = parseFloat(document.getElementById('ratingFilter')?.value) || 0;

  filteredData = allListingData.filter(p => {
    if (cat  && p.category !== cat) return false;
    if (area && !p.vicinity.toLowerCase().includes(area)) return false;
    if (minRat && p.rating < minRat) return false;
    if (q) {
      const haystack = `${p.name} ${p.vicinity} ${p.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  // Sort
  filteredData.sort((a,b) => {
    if (sort==='rating')  return b.rating - a.rating;
    if (sort==='popular') return b.user_ratings_total - a.user_ratings_total;
    if (sort==='name')    return a.name.localeCompare(b.name);
    return 0;
  });

  renderListing();
  renderPagination();
  renderActiveFilters();
}

function renderListing() {
  const grid = document.getElementById('listingGrid');
  if (!grid) return;

  const count = document.getElementById('resultsCount');
  if (count) count.textContent = `${filteredData.length} places found`;

  const pageData = filteredData.slice((currentPage-1)*PER_PAGE, currentPage*PER_PAGE);

  if (!pageData.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-20 text-gray-400">
      <div class="text-5xl mb-4">🍽️</div>
      <p class="font-display font-bold text-xl">No places found</p>
      <p class="text-sm mt-2">Try adjusting your filters</p>
    </div>`;
    return;
  }

  grid.innerHTML = pageData.map(p=>buildCard(p)).join('');
  animateCards(grid);
}

function renderPagination() {
  const cont = document.getElementById('pagination');
  if (!cont) return;
  const totalPages = Math.ceil(filteredData.length / PER_PAGE);
  if (totalPages <= 1) { cont.innerHTML=''; return; }

  let html = '';
  if (currentPage>1) html += `<button class="page-btn" onclick="goPage(${currentPage-1})">←</button>`;
  for (let i=1;i<=totalPages;i++) {
    html += `<button class="page-btn${i===currentPage?' active':''}" onclick="goPage(${i})">${i}</button>`;
  }
  if (currentPage<totalPages) html += `<button class="page-btn" onclick="goPage(${currentPage+1})">→</button>`;
  cont.innerHTML = html;
}

function goPage(n) {
  currentPage = n;
  renderListing();
  renderPagination();
  window.scrollTo({top:0,behavior:'smooth'});
}

function renderActiveFilters() {
  const cont = document.getElementById('activeFilters');
  if (!cont) return;
  const q      = document.getElementById('listingSearch')?.value?.trim();
  const cat    = document.getElementById('categoryFilter')?.value;
  const area   = document.getElementById('areaFilter')?.value;
  const minRat = document.getElementById('ratingFilter')?.value;

  const chips = [];
  if (q)      chips.push({label:`"${q}"`, key:'listingSearch', val:''});
  if (cat)    chips.push({label:`${getCategoryMeta(cat).emoji} ${getCategoryMeta(cat).label}`, key:'categoryFilter', val:''});
  if (area)   chips.push({label:`📍 ${area}`, key:'areaFilter', val:''});
  if (minRat) chips.push({label:`⭐ ${minRat}+`, key:'ratingFilter', val:''});

  cont.innerHTML = chips.map(c=>`
    <button onclick="clearFilter('${c.key}')" class="flex items-center gap-1.5 text-xs bg-saffron/10 text-saffron border border-saffron/20 rounded-full px-3 py-1.5 hover:bg-saffron hover:text-white transition-colors">
      ${c.label} ✕
    </button>
  `).join('');
}

function clearFilter(id) {
  const el = document.getElementById(id);
  if (el) { el.value=''; applyFilters(); }
}

function setView(type) {
  const grid = document.getElementById('listingGrid');
  const gBtn = document.getElementById('gridViewBtn');
  const lBtn = document.getElementById('listViewBtn');
  if (!grid) return;

  if (type==='list') {
    grid.classList.add('list-view');
    lBtn?.classList.add('active');
    gBtn?.classList.remove('active');
  } else {
    grid.classList.remove('list-view');
    gBtn?.classList.add('active');
    lBtn?.classList.remove('active');
  }
}

/* ── GOOGLE PLACES API FETCH ──────────────────────────── */
async function fetchGooglePlaces() {
  const queries = ["Vada Pav Mumbai", "Biryani Mumbai", "Street Food Mumbai", "Cafe Mumbai"];
  const categoryMap = {
    "Vada Pav Mumbai": "vadapav",
    "Biryani Mumbai": "biryani",
    "Street Food Mumbai": "streetfood",
    "Cafe Mumbai": "cafe"
  };

  const proxyBase = `https://maps.googleapis.com/maps/api/place/textsearch/json`;

  // NOTE: Direct browser calls to Places API require a key with HTTP referrer restriction.
  // For production, proxy via a serverless function (Vercel/Netlify) to hide your key.
  // Example proxy endpoint: /api/places?query=...

  showToast("🔄 Fetching live data from Google Places...");

  for (const q of queries) {
    try {
      // Using a backend proxy pattern. Replace with your actual API proxy endpoint.
      const url = `/api/places?query=${encodeURIComponent(q)}&key=${GOOGLE_API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      if (data.results) {
        const cat = categoryMap[q];
        const mapped = data.results.map(r => ({
          place_id: r.place_id,
          name: r.name,
          rating: r.rating || 4.0,
          user_ratings_total: r.user_ratings_total || 0,
          vicinity: r.formatted_address || r.vicinity || "Mumbai",
          category: cat,
          emoji: getCategoryMeta(cat).emoji,
          lat: r.geometry?.location?.lat,
          lng: r.geometry?.location?.lng,
          photo_ref: r.photos?.[0]?.photo_reference,
        }));
        // Merge into allListingData
        allListingData = [...allListingData, ...mapped];
        applyFilters();
      }
    } catch(e) {
      console.warn("Places API fetch failed:", e);
    }
  }
}

/* ── DETAIL PAGE ──────────────────────────────────────── */
function initDetailPage() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const cont = document.getElementById('restaurantDetail');
  if (!cont) return;

  const place = ALL_PLACES.find(p => p.place_id === id);
  if (!place) {
    cont.innerHTML = `<div class="text-center py-20 text-gray-400"><div class="text-5xl mb-4">😕</div><p>Restaurant not found.</p></div>`;
    return;
  }

  const meta = getCategoryMeta(place.category);

  // Update title
  document.title = `${place.name} – MumbaiEats.in`;

  // Render
  cont.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left column -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Hero image -->
        <div class="detail-hero" style="background:linear-gradient(135deg,${meta.bg.replace('0.1','0.4')} 0%,${meta.bg.replace('0.1','0.2')} 100%);">
          <span style="font-size:7rem;position:relative;z-index:1;">${place.emoji}</span>
        </div>

        <!-- Name & rating -->
        <div>
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span class="category-pill" style="background:${meta.bg};color:${meta.color};">${meta.emoji} ${meta.label}</span>
              <h1 class="font-display font-extrabold text-3xl md:text-4xl text-coal dark:text-white mt-1">${place.name}</h1>
              <p class="text-gray-500 mt-1">📍 ${place.vicinity}</p>
            </div>
            <div class="text-right">
              <div class="flex items-center gap-2 justify-end">
                ${starsHTML(place.rating)}
                <span class="font-display font-bold text-2xl text-saffron">${place.rating}</span>
              </div>
              <div class="text-gray-400 text-sm mt-1">${formatCount(place.user_ratings_total)} reviews on Google</div>
            </div>
          </div>
        </div>

        <!-- Info chips -->
        <div class="flex flex-wrap gap-3">
          ${place.phone ? `<div class="info-chip">📞 ${place.phone}</div>` : ''}
          ${place.hours?.[0] ? `<div class="info-chip">🕐 ${place.hours[0]}</div>` : ''}
          ${place.trending ? `<div class="info-chip" style="background:rgba(232,20,60,0.08);color:#E8143C;">🔥 Trending Now</div>` : ''}
        </div>

        <!-- Action buttons -->
        <div class="flex flex-wrap gap-3">
          ${place.phone ? `<a href="tel:${place.phone}" class="action-btn action-btn-primary">📞 Call Now</a>` : ''}
          <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.name+' '+place.vicinity)}" target="_blank" class="action-btn action-btn-secondary">🗺️ Get Directions</a>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name+' Mumbai')}" target="_blank" class="action-btn action-btn-secondary">🔍 View on Google Maps</a>
          <button onclick="sharePlace('${place.name}','${place.vicinity}')" class="action-btn action-btn-secondary">📤 Share</button>
        </div>

        <!-- Hours -->
        ${place.hours?.length ? `
        <div class="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <h3 class="font-display font-bold text-lg text-coal dark:text-white mb-3">🕐 Opening Hours</h3>
          <div class="space-y-2">
            ${place.hours.map(h=>`<p class="text-sm text-gray-500 font-body">${h}</p>`).join('')}
          </div>
        </div>
        ` : ''}

        <!-- Map embed -->
        <div class="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div class="p-4 border-b border-gray-100 dark:border-gray-800">
            <h3 class="font-display font-bold text-lg text-coal dark:text-white">📍 Location</h3>
          </div>
          ${GOOGLE_API_KEY !== "YOUR_GOOGLE_API_KEY_HERE"
            ? `<iframe
                width="100%" height="280" loading="lazy"
                style="border:0" referrerpolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed/v1/place?key=${GOOGLE_API_KEY}&q=${encodeURIComponent(place.name+' '+place.vicinity)}&zoom=15">
              </iframe>`
            : `<div class="flex flex-col items-center justify-center h-48 bg-gray-50 dark:bg-gray-800 text-gray-400">
                <div class="text-4xl mb-2">🗺️</div>
                <p class="text-sm">Add your Google API key to enable maps</p>
                <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name+' Mumbai')}" target="_blank" class="text-saffron text-sm mt-2 underline">Open in Google Maps →</a>
              </div>`
          }
        </div>
      </div>

      <!-- Right sidebar -->
      <div class="space-y-5">
        <!-- Quick stats -->
        <div class="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <h3 class="font-display font-bold text-lg text-coal dark:text-white mb-4">Quick Stats</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">Rating</span>
              <span class="font-display font-bold text-saffron text-xl">${place.rating} / 5.0</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">Total Reviews</span>
              <span class="font-display font-bold text-coal dark:text-white">${place.user_ratings_total.toLocaleString()}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">Category</span>
              <span class="font-display font-semibold" style="color:${meta.color}">${meta.emoji} ${meta.label}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">Area</span>
              <span class="text-sm text-coal dark:text-white">${place.vicinity.split(',')[0]}</span>
            </div>
          </div>
        </div>

        <!-- Similar places -->
        <div class="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <h3 class="font-display font-bold text-lg text-coal dark:text-white mb-4">Similar Places</h3>
          <div class="space-y-3">
            ${ALL_PLACES.filter(p=>p.category===place.category&&p.place_id!==id).slice(0,4).map(p=>`
              <a href="detail.html?id=${p.place_id}" class="sidebar-item">
                <span class="text-2xl">${p.emoji}</span>
                <div class="flex-1 min-w-0">
                  <p class="font-display font-semibold text-sm text-coal dark:text-white truncate">${p.name}</p>
                  <p class="text-xs text-gray-400 truncate">${p.vicinity}</p>
                </div>
                <span class="text-xs font-bold text-saffron shrink-0">⭐ ${p.rating}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function sharePlace(name, addr) {
  if (navigator.share) {
    navigator.share({ title: name, text: `Check out ${name} at ${addr} on MumbaiEats.in`, url: location.href });
  } else {
    navigator.clipboard.writeText(location.href);
    showToast('🔗 Link copied to clipboard!');
  }
}

/* ── MAP PAGE ─────────────────────────────────────────── */
let mapInstance = null;
let allMarkers = [];
let currentMapCat = 'all';

function initMapPage() {
  if (GOOGLE_API_KEY !== "YOUR_GOOGLE_API_KEY_HERE") {
    loadGoogleMapsScript();
  } else {
    renderMapSidebar(ALL_PLACES);
    renderMobileMapList(ALL_PLACES);
  }

  // Search
  const mapSearch = document.getElementById('mapSearch');
  if (mapSearch) {
    mapSearch.addEventListener('input', () => {
      const q = mapSearch.value.toLowerCase();
      const filtered = ALL_PLACES.filter(p =>
        (currentMapCat==='all' || p.category===currentMapCat) &&
        (p.name.toLowerCase().includes(q) || p.vicinity.toLowerCase().includes(q))
      );
      renderMapSidebar(filtered);
    });
  }
}

function loadGoogleMapsScript() {
  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_API_KEY}&callback=initGoogleMap`;
  script.async = true;
  document.head.appendChild(script);
}

window.initGoogleMap = function() {
  const placeholder = document.getElementById('mapPlaceholder');
  if (placeholder) placeholder.style.display = 'none';

  mapInstance = new google.maps.Map(document.getElementById('mapContainer'), {
    center: { lat: 19.0760, lng: 72.8777 },
    zoom: 12,
    styles: getMapStyle(),
    mapTypeControl: false,
    fullscreenControl: false,
    streetViewControl: false,
  });

  ALL_PLACES.forEach(place => addMarker(place));
  renderMapSidebar(ALL_PLACES);
};

function addMarker(place) {
  if (!mapInstance || !place.lat) return;
  const meta = getCategoryMeta(place.category);

  const marker = new google.maps.Marker({
    position: { lat: place.lat, lng: place.lng },
    map: mapInstance,
    title: place.name,
    icon: {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 10,
      fillColor: meta.color,
      fillOpacity: 1,
      strokeColor: '#fff',
      strokeWeight: 2,
    }
  });

  const infoWindow = new google.maps.InfoWindow({
    content: `
      <div style="font-family:'DM Sans',sans-serif;max-width:220px;padding:4px;">
        <div style="font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;margin-bottom:4px;">${place.name}</div>
        <div style="font-size:0.78rem;color:#666;margin-bottom:6px;">📍 ${place.vicinity}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="background:#fff8f0;border:1px solid #ffe0b2;border-radius:100px;padding:3px 10px;font-size:0.75rem;font-weight:700;color:#FF6B00;">⭐ ${place.rating}</span>
          <a href="detail.html?id=${place.place_id}" style="font-size:0.75rem;color:#FF6B00;font-weight:600;text-decoration:none;">View →</a>
        </div>
      </div>
    `
  });

  marker.addListener('click', () => {
    infoWindow.open(mapInstance, marker);
    highlightSidebarItem(place.place_id);
  });

  allMarkers.push({ marker, place });
}

function filterMapCategory(cat) {
  currentMapCat = cat;
  // Update button states
  document.querySelectorAll('.map-cat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });

  const filtered = cat==='all' ? ALL_PLACES : ALL_PLACES.filter(p=>p.category===cat);

  // Show/hide markers
  allMarkers.forEach(({ marker, place }) => {
    marker.setVisible(cat==='all' || place.category===cat);
  });

  renderMapSidebar(filtered);
  renderMobileMapList(filtered);
}

function renderMapSidebar(places) {
  const cont = document.getElementById('mapSidebarList');
  if (!cont) return;

  if (!places.length) {
    cont.innerHTML = `<p class="text-center text-gray-400 text-sm py-8">No places found</p>`;
    return;
  }

  cont.innerHTML = places.map(p => {
    const meta = getCategoryMeta(p.category);
    return `
      <a href="detail.html?id=${p.place_id}" id="sidebar-${p.place_id}" class="sidebar-item">
        <div style="width:36px;height:36px;border-radius:10px;background:${meta.bg};display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0;">${p.emoji}</div>
        <div class="flex-1 min-w-0">
          <p class="font-display font-semibold text-sm text-coal dark:text-white truncate">${p.name}</p>
          <p class="text-xs text-gray-400 truncate">${p.vicinity}</p>
        </div>
        <span class="text-xs font-bold text-saffron shrink-0 font-display">⭐ ${p.rating}</span>
      </a>
    `;
  }).join('');
}

function renderMobileMapList(places) {
  const cont = document.getElementById('mobileMapList');
  if (!cont) return;
  cont.innerHTML = places.slice(0,10).map(p=>{
    const meta = getCategoryMeta(p.category);
    return `
      <a href="detail.html?id=${p.place_id}" class="flex-shrink-0 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-3 w-44">
        <div style="font-size:1.8rem;margin-bottom:4px;">${p.emoji}</div>
        <p class="font-display font-bold text-sm text-coal dark:text-white truncate">${p.name}</p>
        <p class="text-xs text-gray-400 truncate">${p.vicinity}</p>
        <p class="text-xs font-bold text-saffron mt-1">⭐ ${p.rating}</p>
      </a>
    `;
  }).join('');
}

function highlightSidebarItem(id) {
  document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
  document.getElementById(`sidebar-${id}`)?.classList.add('active');
}

function getMapStyle() {
  return [
    { featureType:"poi.business", stylers:[{visibility:"off"}] },
    { featureType:"transit", stylers:[{visibility:"off"}] },
    { elementType:"geometry", stylers:[{color:"#f5f0e8"}] },
    { featureType:"road", elementType:"geometry", stylers:[{color:"#ffffff"}] },
    { featureType:"water", elementType:"geometry", stylers:[{color:"#c9e8f0"}] },
  ];
}

/* ── ADMIN PAGE ───────────────────────────────────────── */
function initAdminPage() {
  renderTrending();
  renderCustomPicks();
}

function addTopPick() {
  const name    = document.getElementById('adminName')?.value?.trim();
  const cat     = document.getElementById('adminCategory')?.value;
  const addr    = document.getElementById('adminAddress')?.value?.trim();
  const rating  = parseFloat(document.getElementById('adminRating')?.value) || 4.0;
  const phone   = document.getElementById('adminPhone')?.value?.trim();
  const badge   = document.getElementById('adminBadge')?.value?.trim();
  const desc    = document.getElementById('adminDesc')?.value?.trim();
  const emoji   = document.getElementById('adminEmoji')?.value?.trim() || '🍽️';
  const placeId = document.getElementById('adminPlaceId')?.value?.trim();

  if (!name || !cat) {
    showToast('⚠️ Please fill in Name and Category');
    return;
  }

  const pick = { name, category:cat, vicinity:addr||'Mumbai', rating, phone, badge, desc, emoji, placeId, id:Date.now() };

  const existing = JSON.parse(localStorage.getItem('me-custom-picks') || '[]');
  existing.unshift(pick);
  localStorage.setItem('me-custom-picks', JSON.stringify(existing));

  // Clear form
  ['adminName','adminCategory','adminAddress','adminRating','adminPhone','adminBadge','adminDesc','adminEmoji','adminPlaceId'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.value='';
  });

  const msg = document.getElementById('adminMsg');
  if (msg) { msg.classList.remove('hidden'); setTimeout(()=>msg.classList.add('hidden'),3000); }

  renderCustomPicks();
  showToast('✅ Added to top picks!');
}

function renderCustomPicks() {
  const cont = document.getElementById('customPicksList');
  const emptyMsg = document.getElementById('emptyPicksMsg');
  if (!cont) return;

  const picks = JSON.parse(localStorage.getItem('me-custom-picks') || '[]');

  if (!picks.length) {
    if (emptyMsg) emptyMsg.classList.remove('hidden');
    cont.innerHTML = '';
    return;
  }
  if (emptyMsg) emptyMsg.classList.add('hidden');

  cont.innerHTML = picks.map(p=>{
    const meta = getCategoryMeta(p.category);
    return `
      <div class="custom-pick-card">
        <div style="width:48px;height:48px;border-radius:14px;background:${meta.bg};display:flex;align-items:center;justify-content:center;font-size:1.6rem;flex-shrink:0;">${p.emoji}</div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <p class="font-display font-bold text-coal dark:text-white">${p.name}</p>
            ${p.badge ? `<span class="section-badge" style="font-size:0.65rem;padding:2px 8px;">${p.badge}</span>` : ''}
          </div>
          <p class="text-sm text-gray-400">${p.vicinity}</p>
          ${p.desc ? `<p class="text-xs text-gray-500 mt-1">${p.desc}</p>` : ''}
        </div>
        <div class="text-right shrink-0">
          <div class="font-display font-bold text-saffron">⭐ ${p.rating}</div>
          <button onclick="removeCustomPick(${p.id})" class="text-xs text-red-400 hover:text-red-600 mt-1 transition-colors">Remove</button>
        </div>
      </div>
    `;
  }).join('');
}

function removeCustomPick(id) {
  const picks = JSON.parse(localStorage.getItem('me-custom-picks') || '[]');
  const updated = picks.filter(p=>p.id!==id);
  localStorage.setItem('me-custom-picks', JSON.stringify(updated));
  renderCustomPicks();
  showToast('🗑️ Removed');
}

function renderTrending() {
  const cont = document.getElementById('trendingGrid');
  if (!cont) return;

  const trending = ALL_PLACES.filter(p=>p.trending).slice(0,4);
  cont.innerHTML = trending.map(p=>{
    const meta = getCategoryMeta(p.category);
    return `
      <a href="detail.html?id=${p.place_id}" class="custom-pick-card hover:border-chili transition-colors no-underline" style="text-decoration:none;">
        <div style="width:48px;height:48px;border-radius:14px;background:rgba(232,20,60,0.1);display:flex;align-items:center;justify-content:center;font-size:1.6rem;flex-shrink:0;">${p.emoji}</div>
        <div class="flex-1 min-w-0">
          <p class="font-display font-bold text-coal dark:text-white">${p.name}</p>
          <p class="text-sm text-gray-400 truncate">${p.vicinity}</p>
          <span class="trending-badge mt-1">🔥 Trending</span>
        </div>
        <div class="text-right shrink-0">
          <div class="font-display font-bold text-saffron">⭐ ${p.rating}</div>
          <div class="text-xs text-gray-400">${formatCount(p.user_ratings_total)}</div>
        </div>
      </a>
    `;
  }).join('');
}

/* ── Stats Counter ────────────────────────────────────── */
function initStats() {
  const statsEl = document.querySelectorAll('.stat-number');
  if (!statsEl.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCount(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statsEl.forEach(el => observer.observe(el));
}

function animateCount(el, target) {
  const duration = 1500;
  const start = performance.now();
  const suffix = target >= 10000 ? '+' : target >= 1000 ? '+' : '';

  function tick(now) {
    const progress = Math.min((now-start)/duration, 1);
    const eased = 1 - Math.pow(1-progress, 3);
    el.textContent = Math.floor(eased*target).toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ── Lazy Load ────────────────────────────────────────── */
function initLazyLoad() {
  const images = document.querySelectorAll('img[data-src]');
  if (!images.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.onload = () => img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => observer.observe(img));
}

/* ── Card Animation ───────────────────────────────────── */
function animateCards(grid) {
  const cards = grid.querySelectorAll('.restaurant-card, .category-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    card.style.transitionDelay = `${i * 0.06}s`;
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 50);
  });
}
