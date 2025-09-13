// Dataset
const deals = [
  { id:1, title:"Python Mastery Bootcamp", category:"Courses", desc:"Hands-on Python from basics to advanced with projects.", img:"https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop", price:39, original:199, off:80, rating:4.8, reviews:540, sold:1247, remaining:620, featured:false, expired:false, ends:"December 31, 2025" },
  { id:2, title:"Insurance Analytics Pro", category:"Insurance", desc:"Actuarial basics, pricing, risk modeling, and dashboards.", img:"https://images.unsplash.com/photo-1508385082359-f38ae991e8f2?q=80&w=1600&auto=format&fit=crop", price:59, original:299, off:80, rating:4.6, reviews:210, sold:612, remaining:300, featured:false, expired:false, ends:"November 20, 2025" },
  { id:3, title:"Flutter App Dev Bootcamp", category:"Flutter", desc:"Build iOS/Android apps with Flutter and Firebase.", img:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1600&auto=format&fit=crop", price:49, original:299, off:84, rating:4.7, reviews:390, sold:980, remaining:450, featured:true, expired:false, ends:"January 13, 2026" },
  { id:4, title:"Digital Marketing Masterclass", category:"Marketing", desc:"SEO, ads, email, and analytics for growth.", img:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop", price:29, original:199, off:85, rating:4.5, reviews:368, sold:812, remaining:260, featured:false, expired:false, ends:"October 30, 2025" },
  { id:5, title:"UI/UX Design Toolkit Pro", category:"Design", desc:"Design systems, wireframes, Figma kits, and templates.", img:"https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?q=80&w=1600&auto=format&fit=crop", price:35, original:179, off:80, rating:4.7, reviews:201, sold:389, remaining:190, featured:false, expired:false, ends:"December 15, 2025" },
  { id:6, title:"Productivity Suite Lifetime", category:"Productivity", desc:"All‑in‑one planning, notes, and automation suite.", img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop", price:19, original:99, off:81, rating:4.4, reviews:133, sold:245, remaining:170, featured:false, expired:false, ends:"September 30, 2025" }
];

// Utilities
function qs(sel){ return document.querySelector(sel); }
function qsa(sel){ return Array.from(document.querySelectorAll(sel)); }
function getParam(name){ return new URLSearchParams(location.search).get(name); }

// HEADER: global search -> redirect to All Deals
const globalSearch = qs('#globalSearch');
globalSearch?.addEventListener('input', ()=>{
  const val = globalSearch.value.trim();
  const url = new URL('alldeals.html', location.href);
  if (val) url.searchParams.set('q', val);
  location.href = url.toString();
});

// AUTH MODAL CONTROL
const authModalEl = document.getElementById('authModal');
if (authModalEl){
  const authModal = new bootstrap.Modal(authModalEl, { backdrop: 'static' });
  function openAuth(which='signup'){
    const targetBtn = document.getElementById(which === 'signup' ? 'tab-signup' : 'tab-login');
    bootstrap.Tab.getOrCreateInstance(targetBtn).show();
    authModal.show();
  }
  document.getElementById('btnSignup')?.addEventListener('click', (e)=>{ e.preventDefault(); openAuth('signup'); });
  // Password show/hide
  document.querySelectorAll('.toggle-pass').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const input = document.querySelector(btn.dataset.target);
      if (!input) return;
      const isPwd = input.type === 'password';
      input.type = isPwd ? 'text' : 'password';
      btn.innerHTML = isPwd ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    });
  });
  document.getElementById('btnSignIn')?.addEventListener('click', ()=>{ alert('Signed in (demo)'); bootstrap.Modal.getInstance(authModalEl).hide(); });
  document.getElementById('btnCreate')?.addEventListener('click', ()=>{ alert('Account created (demo)'); bootstrap.Modal.getInstance(authModalEl).hide(); });
}

// HOME PAGE RENDER
function renderHomeFeatured(){
  const mount = document.getElementById('homeFeatured');
  if (!mount) return;
  const f = deals.find(d => d.featured) || deals[0];
  const savings = Math.max(0, (f.original ?? 0) - (f.price ?? 0));
  const off = typeof f.off === 'number' ? f.off : Math.round((savings/(f.original||1))*100);
  mount.innerHTML = `
    <div class="fd-card">
      <div class="fd-media">
        <img src="${f.img}" alt="Featured">
        <div class="fd-badge-stack">
          <span class="fd-badge-chip fd-badge-featured">Featured</span>
        </div>
        <span class="fd-badge-chip fd-badge-sale fd-badge-off-right">${off}% OFF</span>
        ${f.expired ? '<span class="fd-badge-chip fd-badge-expired fd-badge-expired-bottom"><i class="bi bi-dot"></i>Expired</span>' : ''}
      </div>
      <div class="p-4 p-md-5">
        <div class="d-flex flex-column flex-lg-row justify-content-between gap-3">
          <div class="pe-lg-4">
            <h4 class="fw-bold">${f.title}</h4>
            <p class="text-muted mb-2">${f.desc}</p>
            <div class="d-flex flex-wrap align-items-center gap-4 mb-2">
              <div><span class="fd-price-was">$${f.original}</span> <span class="fd-price ms-2">$${f.price}</span></div>
              <div class="small text-muted"><i class="bi bi-star-fill text-warning"></i> ${f.rating} (${f.reviews})</div>
              <span class="fd-chip"><i class="bi bi-tag"></i> ${f.category}</span>
            </div>
            <div class="row g-3">
              <div class="col-md-6">
                <div class="fw-bold mb-2">What’s included:</div>
                <ul class="list-unstyled list-check m-0">
                  <li><i class="bi bi-check2-circle"></i>Unlimited projects and team members</li>
                  <li><i class="bi bi-check2-circle"></i>Gantt, Kanban, Calendar views</li>
                  <li><i class="bi bi-check2-circle"></i>Time tracking and reports</li>
                  <li><i class="bi bi-check2-circle"></i>Priority support</li>
                </ul>
              </div>
              <div class="col-md-6">
                <div class="fw-bold mb-2">License:</div>
                <ul class="list-unstyled list-check m-0">
                  <li><i class="bi bi-check2-circle"></i>Lifetime access</li>
                  <li><i class="bi bi-check2-circle"></i>All future updates</li>
                  <li><i class="bi bi-check2-circle"></i>Use on 3 devices</li>
                </ul>
              </div>
            </div>
          </div>
          <div class="fd-stat-right d-flex flex-column justify-content-start gap-2">
            <div class="small text-muted"><i class="bi bi-people"></i> <strong>${f.sold.toLocaleString()}</strong> sold</div>
            <div class="small text-muted"><i class="bi bi-clock"></i> Ends <strong>${f.ends}</strong></div>
            <div class="small text-success">You save <strong>$${savings}</strong> (${off}% off)</div>
            <a href="detail.html?id=${f.id}" class="btn btn-warning fw-bold text-dark mt-2">Get This Deal</a>
          </div>
        </div>
      </div>
    </div>`;
}

function renderHome(){
  const homeGrid = document.getElementById('homeGrid');
  if (!homeGrid) return;
  homeGrid.innerHTML = deals.slice(0,6).map(d => `
    <div class="col-12 col-sm-6 col-lg-4">
      <div class="card h-100">
        <img src="${d.img}" class="card-img-top" style="height:210px;object-fit:cover" alt="">
        <div class="p-3 d-flex flex-column h-100">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge badge-off">-${d.off}%</span>
            <small class="text-muted"><i class="bi bi-star-fill text-warning"></i> ${d.rating} (${d.reviews})</small>
          </div>
          <h5 class="mb-1">${d.title}</h5>
          <p class="small text-muted flex-grow-1">${d.desc}</p>
          <div class="d-flex justify-content-between align-items-center mt-auto">
            <div><span class="text-muted text-decoration-line-through">$ ${d.original}</span><span class="fw-bold ms-2">$ ${d.price}</span></div>
            <a href="detail.html?id=${d.id}" class="btn btn-cta btn-sm">View</a>
          </div>
        </div>
      </div>
    </div>`).join('');
}

// ALL DEALS PAGE
function card(d){
  return `
    <div class="col">
      <div class="deal-card">
        <div class="position-relative">
          <img src="${d.img}" alt="${d.title}">
          <div class="position-absolute top-0 end-0 p-2"><span class="badge-chip badge-off">${d.off}% OFF</span></div>
          <div class="position-absolute top-0 start-0 p-2 d-flex gap-2">
            ${d.featured ? '<span class="badge-chip badge-featured">Featured</span>' : ''}
          </div>
          ${d.expired ? '<div class="position-absolute bottom-0 start-0 p-2"><span class="badge-chip badge-expired"><i class="bi bi-dot"></i>Expired</span></div>' : ''}
        </div>
        <div class="p-3 d-flex flex-column">
          <div class="small text-secondary mb-1">by DealsHub</div>
          <h6 class="mb-2">${d.title}</h6>
          <div class="d-flex align-items-center gap-3 mb-2"><div><span class="price-was">$${d.original}</span> <span class="price ms-1">$${d.price}</span></div></div>
          <div class="d-flex flex-wrap align-items-center gap-3 small text-muted mb-2">
            <span><i class="bi bi-star-fill text-warning"></i> ${d.rating} (${d.reviews})</span>
            <span><i class="bi bi-people"></i> ${d.sold} sold</span>
            <span class="chip"><i class="bi bi-tag"></i> ${d.category}</span>
          </div>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <a class="btn btn-warning btn-sm fw-bold text-dark" href="detail.html?id=${d.id}">View</a>
            <a class="btn btn-outline-secondary btn-sm" href="detail.html?id=${d.id}">Details</a>
          </div>
        </div>
      </div>
    </div>`;
}

function initAllDeals(){
  const grid = document.getElementById('grid');
  if (!grid) return;

  const search = document.getElementById('search');
  const showingText = document.getElementById('showingText');
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  const catChecks = Array.from(document.querySelectorAll('.cat'));
  const onlyFeatured = document.getElementById('onlyFeatured');
  const hideExpired = document.getElementById('hideExpired');
  const sortLabel = document.getElementById('sortLabel');
  const sortItems = Array.from(document.querySelectorAll('.sort-item'));

  const catBadges = {
    Software: document.getElementById('countSoftware'),
    Marketing: document.getElementById('countMarketing'),
    Design: document.getElementById('countDesign'),
    Productivity: document.getElementById('countProductivity'),
    Courses: document.getElementById('countCourses'),
    Insurance: document.getElementById('countInsurance'),
    Flutter: document.getElementById('countFlutter'),
  };

  priceValue && (priceValue.textContent = priceRange?.value ?? 1000);
  let currentSort = 'newest';

  // Preload query from URL
  const qParam = getParam('q') || '';
  if (qParam && search) search.value = qParam;

  function apply(){
    const q = (search?.value || '').toLowerCase();
    const maxPrice = +(priceRange?.value || 1000);
    const allowed = new Set(catChecks.filter(c=>c.checked).map(c=>c.value));

    const catCount = {Software:0, Marketing:0, Design:0, Productivity:0, Courses:0, Insurance:0, Flutter:0};
    deals.forEach(d => { if (catCount[d.category] !== undefined) catCount[d.category]++; });
    Object.keys(catBadges).forEach(k => catBadges[k].textContent = catCount[k] ?? 0);

    let rows = deals.filter(d =>
      allowed.has(d.category) &&
      d.price <= maxPrice &&
      (!onlyFeatured.checked || d.featured) &&
      (!hideExpired.checked || !d.expired) &&
      (q === '' || d.title.toLowerCase().includes(q))
    );

    rows.sort((a,b)=>{
      switch(currentSort){
        case 'price_low': return a.price - b.price;
        case 'price_high': return b.price - a.price;
        case 'discount': return b.off - a.off;
        case 'rating': return b.rating - a.rating;
        default: return b.id - a.id;
      }
    });

    grid.innerHTML = rows.map(card).join('');
    showingText && (showingText.textContent = `Showing ${rows.length} of ${deals.length} deals`);
  }

  [search, priceRange, onlyFeatured, hideExpired, ...catChecks].forEach(el=>{
    el?.addEventListener('input', ()=>{
      if (el === priceRange && priceValue) priceValue.textContent = priceRange.value;
      apply();
    });
  });
  sortItems.forEach(it=>{
    it?.addEventListener('click', ()=>{
      currentSort = it.dataset.sort;
      sortLabel && (sortLabel.textContent = it.textContent);
      apply();
    });
  });

  apply();
}

// DETAIL PAGE
function renderDetail(){
  const img = document.getElementById('detailImg');
  if (!img) return;
  const off = document.getElementById('detailOff');
  const title = document.getElementById('detailTitle');
  const desc = document.getElementById('detailDesc');
  const rating = document.getElementById('detailRating');
  const reviews = document.getElementById('detailReviews');
  const sold = document.getElementById('detailSold');
  const sold2 = document.getElementById('detailSold2');
  const price = document.getElementById('detailPrice');
  const original = document.getElementById('detailOriginal');
  const save = document.getElementById('detailSave');
  const remaining = document.getElementById('detailRemaining');
  const ends = document.getElementById('detailEnds');
  const expiredBar = document.getElementById('detailExpiredBar');
  const buy = document.getElementById('detailBuy');

  const id = +(getParam('id') || 0);
  const d = deals.find(x=> x.id === id) || deals[0];

  img.src = d.img;
  off.textContent = `${d.off}% OFF`;
  title.textContent = d.title;
  desc.textContent = d.desc;
  rating.textContent = d.rating;
  reviews.textContent = d.reviews;
  sold.textContent = d.sold;
  sold2.textContent = d.sold;
  price.textContent = `$${d.price}`;
  original.textContent = `$${d.original}`;
  const savings = Math.max(0, d.original - d.price);
  save.textContent = `You save $${savings} (${d.off}% off)`;
  remaining.textContent = d.remaining;
  ends.textContent = d.ends;
  expiredBar.hidden = !d.expired;
  buy.onclick = () => alert('Proceed to checkout (demo)');
}

// Boot
document.addEventListener('DOMContentLoaded', ()=>{
  const page = document.body.dataset.page;
  if (page === 'home'){
    renderHomeFeatured();
    renderHome();
  } else if (page === 'alldeals'){
    initAllDeals();
  } else if (page === 'detail'){
    renderDetail();
  }
});
