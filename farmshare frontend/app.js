// Main Application Controller for FarmShare Frontend

// In-memory state
let currentEquipmentList = [...INITIAL_EQUIPMENT];
let currentSelectedBookingItem = INITIAL_EQUIPMENT[0];
let activeCategory = 'all';
let bookedItemsCount = 0;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderEquipmentGrid(currentEquipmentList);
  populatePricingEquipmentSelect();
  updateDynamicPricing();
  updateOwnerEarnings();
  loadSampleScan('tractor');
  runMatchmaker();

  // Set default booking dates in drawer
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 5);

  const startInput = document.getElementById('booking-start-date');
  const endInput = document.getElementById('booking-end-date');
  if (startInput && endInput) {
    startInput.value = today.toISOString().split('T')[0];
    endInput.value = nextWeek.toISOString().split('T')[0];
  }

  // Refresh lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }
});

/* ========================================================
   NAVIGATION & VIEW SWITCHING
   ======================================================== */
function navigateToTab(tabId) {
  // Hide all view panels
  const panels = document.querySelectorAll('.view-panel');
  panels.forEach(p => p.classList.add('hidden'));

  // Show target view panel
  const target = document.getElementById(`view-${tabId}`);
  if (target) {
    target.classList.remove('hidden');
  }

  // Update desktop nav buttons
  const navButtons = document.querySelectorAll('.nav-tab-btn');
  navButtons.forEach(btn => {
    btn.classList.remove('text-farm-900', 'bg-white', 'shadow-sm', 'font-semibold');
    btn.classList.add('text-slate-600');
  });

  const activeBtn = document.getElementById(`nav-btn-${tabId}`);
  if (activeBtn) {
    activeBtn.classList.add('text-farm-900', 'bg-white', 'shadow-sm', 'font-semibold');
    activeBtn.classList.remove('text-slate-600');
  }

  // Close mobile nav menu if open
  const mobileNav = document.getElementById('mobile-nav-menu');
  if (mobileNav && !mobileNav.classList.contains('hidden')) {
    mobileNav.classList.add('hidden');
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-render chart if pricing view is opened
  if (tabId === 'pricing') {
    setTimeout(() => {
      updateDynamicPricing();
    }, 100);
  }

  // Refresh icons
  if (window.lucide) lucide.createIcons();
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-nav-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

function toggleLocationModal() {
  const locations = ["Karnal, Haryana", "Ludhiana, Punjab", "Ambala, Haryana", "Patiala, Punjab", "Kurukshetra, Haryana"];
  const current = document.getElementById('header-location-label');
  const nextLoc = locations[Math.floor(Math.random() * locations.length)];
  if (current) {
    current.innerText = `${nextLoc} (<25 km)`;
    showToast(`📍 Location radius updated to ${nextLoc}`, 'info');
  }
}

/* ========================================================
   MARKETPLACE CATALOG & FILTERING
   ======================================================== */
function renderEquipmentGrid(items) {
  const grid = document.getElementById('equipment-grid');
  const emptyMsg = document.getElementById('no-results-msg');
  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = '';
    if (emptyMsg) emptyMsg.classList.remove('hidden');
    return;
  }

  if (emptyMsg) emptyMsg.classList.add('hidden');

  grid.innerHTML = items.map(item => {
    const isRent = item.type === 'rent' || item.type === 'both';
    const isSale = item.type === 'sale' || item.type === 'both';

    return `
      <div class="farm-card bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between shadow-sm">
        
        <!-- Image & Badges Container -->
        <div class="relative aspect-[16/10] overflow-hidden bg-slate-100 group">
          <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
          
          <!-- Top Badges -->
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            ${item.condition.verified ? `
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-black badge-verified">
                <i data-lucide="shield-check" class="w-3 h-3"></i> Grade ${item.condition.grade}
              </span>
            ` : ''}

            ${item.demandStatus === 'peak' ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold badge-peak">
                High Demand
              </span>
            ` : ''}
          </div>

          <!-- Type Tag -->
          <div class="absolute top-3 right-3 z-10">
            <span class="px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-900/80 text-white backdrop-blur-sm">
              ${item.type === 'both' ? 'Rent / Buy' : (item.type === 'rent' ? 'For Rent' : 'For Sale')}
            </span>
          </div>

          <!-- Bottom Location Bar -->
          <div class="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-slate-950/70 backdrop-blur-sm text-white text-[11px] flex items-center justify-between">
            <span class="flex items-center gap-1 truncate"><i data-lucide="map-pin" class="w-3 h-3 text-farm-400"></i> ${item.location.village}, ${item.location.district}</span>
            <span class="text-farm-300 font-semibold shrink-0">${item.location.distanceKm} km</span>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span class="font-semibold uppercase tracking-wider text-[10px] text-farm-700">${item.category}</span>
              <span class="flex items-center gap-1 text-amber-500 font-bold"><i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i> ${item.owner.rating} (${item.owner.reviewsCount})</span>
            </div>

            <h3 class="text-sm sm:text-base font-bold text-slate-900 line-clamp-1 mb-2 font-heading" title="${item.title}">
              ${item.title}
            </h3>

            <!-- Specs Grid -->
            <div class="grid grid-cols-3 gap-1 py-2 my-2 border-y border-slate-100 text-[11px] text-slate-600 font-medium">
              <div>
                <span class="text-slate-400 block text-[9px]">Power</span>
                <span class="font-bold text-slate-800">${item.specs.hp ? `${item.specs.hp} HP` : 'Utility'}</span>
              </div>
              <div>
                <span class="text-slate-400 block text-[9px]">Year</span>
                <span class="font-bold text-slate-800">${item.specs.year}</span>
              </div>
              <div>
                <span class="text-slate-400 block text-[9px]">Condition</span>
                <span class="font-bold text-farm-700">${item.condition.score}/100</span>
              </div>
            </div>
          </div>

          <!-- Pricing & Action Row -->
          <div class="pt-2">
            <div class="flex items-baseline justify-between mb-3">
              <div>
                ${isRent ? `
                  <span class="text-[10px] text-slate-400 block">Dynamic Rental</span>
                  <div class="text-base sm:text-lg font-black text-farm-800">
                    ₹${item.baseDailyRate.toLocaleString('en-IN')}<span class="text-xs font-semibold text-slate-500">/day</span>
                  </div>
                ` : `
                  <span class="text-[10px] text-slate-400 block">Outright Sale</span>
                  <div class="text-base sm:text-lg font-black text-slate-900">
                    ₹${(item.salePrice / 100000).toFixed(2)} Lakh
                  </div>
                `}
              </div>

              ${isRent && isSale ? `
                <div class="text-right">
                  <span class="text-[10px] text-slate-400 block">Or Buy</span>
                  <span class="text-xs font-bold text-slate-700">₹${(item.salePrice / 100000).toFixed(1)}L</span>
                </div>
              ` : ''}
            </div>

            <!-- Buttons -->
            <div class="grid grid-cols-2 gap-2">
              <button onclick="inspectInDynamicPricing('${item.id}')" class="px-2.5 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs transition flex items-center justify-center gap-1">
                <i data-lucide="trending-up" class="w-3.5 h-3.5 text-harvest-600"></i>
                <span>Rates</span>
              </button>

              <button onclick="openBookingForItem('${item.id}')" class="px-3 py-2 rounded-xl bg-farm-700 hover:bg-farm-800 text-white font-bold text-xs transition shadow-sm flex items-center justify-center gap-1 active:scale-95">
                <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                <span>${isRent ? 'Rent' : 'Buy'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

function setCategoryPill(category) {
  activeCategory = category;

  // Update pills UI
  const pills = document.querySelectorAll('#quick-category-pills .cat-pill');
  pills.forEach(p => {
    p.classList.remove('bg-farm-800', 'text-white', 'border-farm-800');
    p.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
  });

  // Highlight selected
  const activeEl = Array.from(pills).find(p => p.getAttribute('onclick').includes(`'${category}'`));
  if (activeEl) {
    activeEl.classList.add('bg-farm-800', 'text-white', 'border-farm-800');
    activeEl.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
  }

  // Sync select dropdown
  const catSelect = document.getElementById('filter-category');
  if (catSelect) catSelect.value = category;

  applyFilters();
}

function applyFilters() {
  const searchVal = (document.getElementById('search-input')?.value || '').toLowerCase().trim();
  const catVal = document.getElementById('filter-category')?.value || activeCategory || 'all';
  const typeVal = document.getElementById('filter-type')?.value || 'all';
  const verifiedOnly = document.getElementById('verified-only-checkbox')?.checked || false;
  const sortVal = document.getElementById('sort-select')?.value || 'recommended';

  let filtered = currentEquipmentList.filter(item => {
    // Search keyword
    const matchesSearch = !searchVal || 
      item.title.toLowerCase().includes(searchVal) ||
      item.category.toLowerCase().includes(searchVal) ||
      item.location.village.toLowerCase().includes(searchVal) ||
      item.location.district.toLowerCase().includes(searchVal) ||
      (item.suitableFor && item.suitableFor.crops.some(c => c.toLowerCase().includes(searchVal)));

    // Category
    const matchesCat = catVal === 'all' || item.category === catVal;

    // Type
    let matchesType = true;
    if (typeVal === 'rent') matchesType = (item.type === 'rent' || item.type === 'both');
    if (typeVal === 'sale') matchesType = (item.type === 'sale' || item.type === 'both');

    // Verified
    const matchesVerified = !verifiedOnly || item.condition.verified;

    return matchesSearch && matchesCat && matchesType && matchesVerified;
  });

  // Sorting
  if (sortVal === 'price-low') {
    filtered.sort((a, b) => a.baseDailyRate - b.baseDailyRate);
  } else if (sortVal === 'price-high') {
    filtered.sort((a, b) => b.baseDailyRate - a.baseDailyRate);
  } else if (sortVal === 'distance') {
    filtered.sort((a, b) => a.location.distanceKm - b.location.distanceKm);
  } else {
    // Recommended
    filtered.sort((a, b) => b.condition.score - a.condition.score);
  }

  renderEquipmentGrid(filtered);
}

function resetFilters() {
  if (document.getElementById('search-input')) document.getElementById('search-input').value = '';
  if (document.getElementById('filter-category')) document.getElementById('filter-category').value = 'all';
  if (document.getElementById('filter-type')) document.getElementById('filter-type').value = 'all';
  if (document.getElementById('verified-only-checkbox')) document.getElementById('verified-only-checkbox').checked = false;
  setCategoryPill('all');
}

// Live search listener
document.getElementById('search-input')?.addEventListener('input', () => {
  applyFilters();
});

/* ========================================================
   FEATURE 1: DYNAMIC RENTAL PRICING ENGINE CONTROLLER
   ======================================================== */
function populatePricingEquipmentSelect() {
  const select = document.getElementById('pricing-equipment-select');
  if (!select) return;

  select.innerHTML = currentEquipmentList.map(item => `
    <option value="${item.id}" ${item.id === 'fs-101' ? 'selected' : ''}>
      ${item.title} (Base ₹${item.baseDailyRate}/day)
    </option>
  `).join('');
}

function inspectInDynamicPricing(itemId) {
  navigateToTab('pricing');
  const select = document.getElementById('pricing-equipment-select');
  if (select) {
    select.value = itemId;
    updateDynamicPricing();
  }
}

function updateDynamicPricing() {
  const select = document.getElementById('pricing-equipment-select');
  const itemId = select?.value || 'fs-101';
  const item = currentEquipmentList.find(i => i.id === itemId) || currentEquipmentList[0];

  const daysSlider = document.getElementById('pricing-days-slider');
  const days = parseInt(daysSlider?.value || '7', 10);

  const selectedSeasonRadio = document.querySelector('input[name="season-radio"]:checked');
  const seasonKey = selectedSeasonRadio?.value || 'standard';

  const includeOperator = document.getElementById('pricing-operator-addon')?.checked || false;
  const includeInsurance = document.getElementById('pricing-insurance-addon')?.checked || false;
  const includeDelivery = document.getElementById('pricing-delivery-addon')?.checked || false;

  const result = window.farmSharePricing.calculateRental({
    baseDailyRate: item.baseDailyRate,
    days: days,
    seasonKey: seasonKey,
    includeOperator: includeOperator,
    includeInsurance: includeInsurance,
    deliveryDistanceKm: includeDelivery ? item.location.distanceKm : 0
  });

  // Update UI Elements
  document.getElementById('pricing-days-label').innerText = `${days} Days (${result.discountPercent}% Tier Discount)`;
  document.getElementById('calc-equipment-title').innerText = item.title;
  document.getElementById('calc-season-badge').innerText = result.seasonName;
  document.getElementById('calc-base-rate').innerText = `₹${item.baseDailyRate.toLocaleString('en-IN')} / day`;
  document.getElementById('calc-season-adj').innerText = `${result.seasonTag}`;
  document.getElementById('calc-duration-discount').innerText = `-${result.discountPercent}% (-₹${result.savings.toLocaleString('en-IN')})`;
  document.getElementById('calc-days-count').innerText = days;
  document.getElementById('calc-net-rent').innerText = `₹${result.totalEquipmentRent.toLocaleString('en-IN')}`;
  document.getElementById('calc-addons-total').innerText = `₹${(result.operatorTotal + result.insuranceTotal).toLocaleString('en-IN')}`;
  document.getElementById('calc-delivery-fee').innerText = `₹${result.deliveryFee.toLocaleString('en-IN')}`;
  document.getElementById('calc-deposit').innerText = `₹${result.securityDeposit.toLocaleString('en-IN')}`;
  document.getElementById('calc-grand-total').innerText = `₹${result.grandTotal.toLocaleString('en-IN')}`;
  document.getElementById('calc-savings-label').innerText = result.savings > 0 ? `You save ₹${result.savings.toLocaleString('en-IN')}` : 'Best base price';
  document.getElementById('calc-daily-effective').innerText = `₹${result.effectivePerDay.toLocaleString('en-IN')} / day effective`;

  // Render Chart.js
  window.farmSharePricing.renderPricingChart('pricingChart', item.baseDailyRate, days, seasonKey);
}

function updateOwnerEarnings() {
  const days = parseInt(document.getElementById('owner-days-input')?.value || '12', 10);
  const select = document.getElementById('pricing-equipment-select');
  const itemId = select?.value || 'fs-101';
  const item = currentEquipmentList.find(i => i.id === itemId) || currentEquipmentList[0];

  const earnings = window.farmSharePricing.calculateOwnerEarnings({
    dailyRate: item.baseDailyRate,
    daysRentedPerMonth: days
  });

  document.getElementById('owner-monthly-net').innerText = `₹${Math.round(earnings.netEarning).toLocaleString('en-IN')}`;
  document.getElementById('owner-annual-net').innerText = `₹${Math.round(earnings.annualProjected).toLocaleString('en-IN')}`;
}

function bookCalculatedEquipment() {
  const select = document.getElementById('pricing-equipment-select');
  const itemId = select?.value || 'fs-101';
  openBookingForItem(itemId);
}

/* ========================================================
   FEATURE 2: AI CONDITION VERIFICATION CONTROLLER
   ======================================================== */
function loadSampleScan(presetKey) {
  const inspection = window.farmShareVerifier.loadDemoPreset(presetKey);
  displayInspectionReport(inspection);
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const inspection = window.farmShareVerifier.generateCustomInspection(file.name, e.target.result);
    displayInspectionReport(inspection);
    runVerificationScan(); // auto trigger scan animation
  };
  reader.readAsDataURL(file);
}

function runVerificationScan() {
  const laser = document.getElementById('scanner-laser');
  const overlay = document.getElementById('scanner-progress-overlay');
  const progressMsg = document.getElementById('scanner-progress-msg');
  const progressBar = document.getElementById('scanner-progress-bar');
  const scanBtn = document.getElementById('run-scan-btn');

  laser.classList.remove('hidden');
  overlay.classList.remove('hidden');
  if (scanBtn) scanBtn.disabled = true;

  window.farmShareVerifier.simulateScan(
    (step) => {
      progressMsg.innerText = step.msg;
      progressBar.style.width = `${step.pct}%`;
    },
    (completedReport) => {
      laser.classList.add('hidden');
      overlay.classList.add('hidden');
      if (scanBtn) scanBtn.disabled = false;
      displayInspectionReport(completedReport);
      showToast(`✅ AI Scan Completed: ${completedReport.grade} Condition Verified!`, 'success');
      
      // Fire confetti for high grade
      if (completedReport.overallScore >= 92 && window.confetti) {
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
      }
    }
  );
}

function displayInspectionReport(inspection) {
  if (!inspection) return;

  // Update photo & tags
  document.getElementById('scanner-image').src = inspection.image;
  document.getElementById('report-machinery-name').innerText = inspection.name;
  document.getElementById('report-grade-badge').innerText = `Grade ${inspection.grade}`;
  document.getElementById('report-overall-score').innerText = `${inspection.overallScore} / 100`;
  document.getElementById('report-summary-text').innerText = inspection.summary;
  document.getElementById('report-cert-id').innerText = inspection.certId;
  document.getElementById('report-timestamp').innerText = `Verified ${inspection.timestamp}`;

  // Metrics
  document.getElementById('metric-tires-val').innerText = `${inspection.metrics.tires}%`;
  document.getElementById('metric-tires-bar').style.width = `${inspection.metrics.tires}%`;

  document.getElementById('metric-hydraulics-val').innerText = `${inspection.metrics.hydraulics}%`;
  document.getElementById('metric-hydraulics-bar').style.width = `${inspection.metrics.hydraulics}%`;

  document.getElementById('metric-engine-val').innerText = `${inspection.metrics.engine}%`;
  document.getElementById('metric-engine-bar').style.width = `${inspection.metrics.engine}%`;

  document.getElementById('metric-chassis-val').innerText = `${inspection.metrics.chassis}%`;
  document.getElementById('metric-chassis-bar').style.width = `${inspection.metrics.chassis}%`;

  // Render clickable hotspots / radar markers on scanner image
  const tagsContainer = document.getElementById('scanner-tags-container');
  if (tagsContainer) {
    tagsContainer.innerHTML = (inspection.tags || []).map((tag, idx) => `
      <div class="absolute group cursor-pointer" style="top: ${tag.top}; left: ${tag.left}; transform: translate(-50%, -50%);">
        <div class="relative w-6 h-6 flex items-center justify-center">
          <div class="radar-ping"></div>
          <div class="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-md"></div>
        </div>
        <!-- Tooltip -->
        <div class="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-900/95 text-white p-2.5 rounded-xl text-[11px] shadow-xl border border-slate-700 pointer-events-none z-30">
          <div class="font-bold text-emerald-400">${tag.label}</div>
          <div class="text-slate-300 mt-0.5">${tag.desc}</div>
        </div>
      </div>
    `).join('');
  }
}

function openCertificateModal() {
  const current = window.farmShareVerifier.currentInspection;
  if (!current) return;

  document.getElementById('modal-cert-id').innerText = current.certId;
  document.getElementById('modal-cert-grade').innerText = current.grade;
  document.getElementById('modal-cert-machinery').innerText = current.name;
  document.getElementById('modal-cert-tires').innerText = `${current.metrics.tires}%`;
  document.getElementById('modal-cert-hyd').innerText = `${current.metrics.hydraulics}%`;
  document.getElementById('modal-cert-eng').innerText = `${current.metrics.engine}%`;
  document.getElementById('modal-cert-chassis').innerText = `${current.metrics.chassis}%`;

  document.getElementById('cert-modal').classList.remove('hidden');
}

function closeCertificateModal() {
  document.getElementById('cert-modal').classList.add('hidden');
}

/* ========================================================
   FEATURE 3: SMART MATCHMAKING WIZARD CONTROLLER
   ======================================================== */
function updateMatchmakerForm() {
  const acres = document.getElementById('match-acres-slider')?.value || '12';
  let tier = 'Medium Farm';
  if (acres < 5) tier = 'Smallholding';
  else if (acres > 35) tier = 'Large Commercial Estate';
  document.getElementById('match-acres-label').innerText = `${acres} Acres (${tier})`;
  runMatchmaker();
}

function runMatchmaker() {
  const acres = parseInt(document.getElementById('match-acres-slider')?.value || '12', 10);
  const soil = document.querySelector('input[name="match-soil"]:checked')?.value || 'clay';
  const crop = document.getElementById('match-crop-select')?.value || 'wheat';
  const setup = document.getElementById('match-setup-select')?.value || 'own_tractor_45';

  const matches = window.farmShareMatchmaker.calculateMatches({
    acres,
    soilType: soil,
    cropType: crop,
    currentSetup: setup
  });

  const countBadge = document.getElementById('match-results-count');
  if (countBadge) countBadge.innerText = `${matches.length} Matches Found`;

  const container = document.getElementById('matchmaker-results-list');
  if (!container) return;

  container.innerHTML = matches.map((match, idx) => {
    const item = match.equipment;
    const isTop = idx === 0;

    return `
      <div class="bg-white p-5 rounded-2xl border ${isTop ? 'border-blue-400 ring-2 ring-blue-100 shadow-md' : 'border-slate-200'} flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition hover:shadow-md">
        
        <div class="flex items-center gap-4">
          <img src="${item.image}" alt="${item.title}" class="w-20 h-20 rounded-xl object-cover shrink-0">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black ${match.matchScore >= 90 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}">
                🎯 ${match.matchScore}% Match
              </span>
              ${isTop ? '<span class="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">#1 Optimal Pick</span>' : ''}
            </div>

            <h4 class="text-sm sm:text-base font-bold text-slate-900 font-heading">${item.title}</h4>
            
            <ul class="mt-1 space-y-0.5">
              ${match.matchReasons.map(r => `
                <li class="text-[11px] text-emerald-700 flex items-center gap-1">
                  <i data-lucide="check-circle-2" class="w-3 h-3 shrink-0"></i>
                  <span>${r}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <div class="sm:text-right shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 flex sm:flex-col justify-between items-center sm:items-end">
          <div>
            <span class="text-[10px] text-slate-400 block">Daily Rent</span>
            <div class="text-base font-extrabold text-farm-800">₹${item.baseDailyRate.toLocaleString('en-IN')}/day</div>
          </div>
          <button onclick="openBookingForItem('${item.id}')" class="mt-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition active:scale-95">
            Rent This Match
          </button>
        </div>

      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

/* ========================================================
   POST EQUIPMENT LISTING PORTAL
   ======================================================== */
function handlePostEquipmentSubmit(event) {
  event.preventDefault();

  const title = document.getElementById('post-title').value;
  const category = document.getElementById('post-category').value;
  const type = document.getElementById('post-type').value;
  const hp = parseInt(document.getElementById('post-hp').value || '50', 10);
  const year = parseInt(document.getElementById('post-year').value || '2023', 10);
  const hours = parseInt(document.getElementById('post-hours').value || '350', 10);
  const fuel = document.getElementById('post-fuel').value;
  const rentPrice = parseInt(document.getElementById('post-rent-price').value || '2000', 10);
  const salePrice = parseInt(document.getElementById('post-sale-price').value || '600000', 10);
  const village = document.getElementById('post-village').value;
  const district = document.getElementById('post-district').value;
  const phone = document.getElementById('post-phone').value;

  // Default machinery image based on category
  const defaultImages = {
    tractors: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80",
    harvesters: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=1000&q=80",
    tillers: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1000&q=80",
    seeders: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=80",
    sprayers: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1000&q=80"
  };

  const newEquipment = {
    id: `fs-${Date.now().toString().slice(-4)}`,
    title,
    category,
    type,
    baseDailyRate: rentPrice,
    salePrice,
    image: defaultImages[category] || defaultImages.tractors,
    specs: {
      hp,
      year,
      hoursUsed: hours,
      fuel
    },
    location: {
      village,
      district,
      state: "Haryana",
      distanceKm: 3.2
    },
    condition: {
      grade: "A",
      score: 92,
      tires: 90,
      hydraulics: 94,
      engine: 93,
      cosmetic: 91,
      verifiedDate: "Oct 2026",
      verified: true
    },
    suitableFor: {
      soils: ["clay", "loam", "alluvial"],
      crops: ["wheat", "paddy", "cotton"],
      minAcres: 3,
      maxAcres: 35
    },
    demandStatus: "normal",
    featured: false,
    owner: {
      name: "You (Active Farmer)",
      rating: 5.0,
      reviewsCount: 1,
      verifiedFarmer: true,
      phone
    }
  };

  // Prepend to catalog
  currentEquipmentList.unshift(newEquipment);
  window.farmShareMatchmaker.updateCatalog(currentEquipmentList);

  // Update marketplace & select dropdown
  populatePricingEquipmentSelect();
  applyFilters();

  // Reset form
  document.getElementById('post-equipment-form').reset();

  // Confetti & Toast
  if (window.confetti) {
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
  }
  showToast(`🎉 "${title}" published successfully! AI Grade A Verified.`, 'success');

  // Navigate to Marketplace
  navigateToTab('marketplace');
}

/* ========================================================
   BOOKING DRAWER & ESCROW CHECKOUT
   ======================================================== */
function openBookingForItem(itemId) {
  const item = currentEquipmentList.find(i => i.id === itemId) || currentEquipmentList[0];
  currentSelectedBookingItem = item;

  document.getElementById('drawer-item-img').src = item.image;
  document.getElementById('drawer-item-title').innerText = item.title;
  document.getElementById('drawer-item-grade').innerText = `Grade ${item.condition.grade} Verified`;
  document.getElementById('drawer-item-price').innerText = `₹${item.baseDailyRate.toLocaleString('en-IN')} / day`;

  recalculateDrawerPricing();
  openBookingDrawer();
}

function openBookingDrawer() {
  const backdrop = document.getElementById('booking-drawer-backdrop');
  const drawer = document.getElementById('booking-drawer');
  backdrop?.classList.remove('hidden');
  drawer?.classList.remove('translate-x-full');
}

function closeBookingDrawer() {
  const backdrop = document.getElementById('booking-drawer-backdrop');
  const drawer = document.getElementById('booking-drawer');
  backdrop?.classList.add('hidden');
  drawer?.classList.add('translate-x-full');
}

function recalculateDrawerPricing() {
  if (!currentSelectedBookingItem) return;

  const startVal = document.getElementById('booking-start-date')?.value;
  const endVal = document.getElementById('booking-end-date')?.value;

  let days = 5;
  if (startVal && endVal) {
    const diffTime = Math.abs(new Date(endVal) - new Date(startVal));
    days = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  }

  const result = window.farmSharePricing.calculateRental({
    baseDailyRate: currentSelectedBookingItem.baseDailyRate,
    days: days,
    seasonKey: "standard",
    includeOperator: false,
    includeInsurance: true,
    deliveryDistanceKm: currentSelectedBookingItem.location.distanceKm
  });

  document.getElementById('drawer-days-count').innerText = `${days} Days`;
  document.getElementById('drawer-discount-pct').innerText = `-${result.discountPercent}% Off Tier`;
  document.getElementById('drawer-deposit').innerText = `₹${result.securityDeposit.toLocaleString('en-IN')}`;
  document.getElementById('drawer-grand-total').innerText = `₹${result.grandTotal.toLocaleString('en-IN')}`;
}

function confirmBookingFromDrawer() {
  bookedItemsCount++;
  const badge = document.getElementById('booking-badge-count');
  if (badge) badge.innerText = bookedItemsCount;

  if (window.confetti) {
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.5 } });
  }

  showToast(`🌾 Booking confirmed for ${currentSelectedBookingItem.title}! Owner notified.`, 'success');
  closeBookingDrawer();
}

/* ========================================================
   TOAST NOTIFICATION COMPONENT
   ======================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bgColors = {
    success: 'bg-emerald-900 border-emerald-700 text-white',
    info: 'bg-slate-900 border-slate-700 text-white',
    warning: 'bg-amber-900 border-amber-700 text-white'
  };

  toast.className = `p-3.5 rounded-2xl shadow-xl border text-xs font-semibold flex items-center gap-2 transform transition-all duration-300 translate-y-3 opacity-0 pointer-events-auto ${bgColors[type] || bgColors.info}`;
  toast.innerHTML = `
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger entrance
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-3', 'opacity-0');
  });

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

