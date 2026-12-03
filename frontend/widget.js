// ── CONFIG ───────────────────────────────────────────────────────────────────
var _cfg = window.MQ || {};
const API_BASE      = _cfg.API_BASE      || 'https://YOUR-BACKEND.railway.app';

const MOCK_MODE     = _cfg.MOCK_MODE     !== undefined ? _cfg.MOCK_MODE : true;
const FORMSPREE_URL = _cfg.FORMSPREE_URL || 'https://formspree.io/f/mojrlbvn';
// "Email me this quote" posts here. Defaults to the same form; point it at a second
// Formspree form (window.MQ.FORMSPREE_SAVE_URL) to give saved quotes their own auto-reply text.
const FORMSPREE_SAVE_URL = _cfg.FORMSPREE_SAVE_URL || FORMSPREE_URL;
const SUBMIT_LABEL  = 'Submit for Review — No Payment Now';

// Customer confirmation emails are handled by Formspree's auto-reply feature.

const BUILD_VOL = {
  FDM: { x: 254, y: 254, z: 254 },
  SLA: { x: 298, y: 164, z: 300 },
};

const MATERIALS = {
  FDM: [
    // ── Standard ──────────────────────────────────────────────────────────────
    { key: 'PLA',      label: 'PLA',               group: 'Standard',    cost: 1, desc: 'Rigid, low warping, easy to print. Best for prototypes and display models.' },
    { key: 'PETG',     label: 'PETG',              group: 'Standard',    cost: 1, desc: 'Strong with good chemical resistance. Ideal for durable functional parts.' },
    { key: 'ABS',      label: 'ABS',               group: 'Standard',    cost: 1, desc: 'Tough and heat-resistant. Great for enclosures and functional parts.' },
    { key: 'ASA',      label: 'ASA',               group: 'Standard',    cost: 1, desc: 'UV and weather resistant. Ideal for outdoor and automotive parts.' },
    { key: 'PET',      label: 'PET',               group: 'Standard',    cost: 1, desc: 'Stiff with low moisture absorption. Good for housings and containers.' },
    { key: 'TPU',      label: 'TPU',               group: 'Standard',    cost: 2, desc: 'Flexible and rubber-like. Perfect for gaskets, grips, and wearables.' },
    { key: 'PP',       label: 'Polypropylene (PP)', group: 'Standard',   cost: 2, desc: 'Chemically inert with outstanding fatigue resistance. Ideal for living hinges, snap-fits, and fluid-contact or food-safe parts.' },
    // ── Engineering ───────────────────────────────────────────────────────────
    { key: 'Nylon',    label: 'Nylon (PA12)',      group: 'Engineering', cost: 2, desc: 'Impact-resistant with low friction. Best for gears and load-bearing parts.' },
    { key: 'PA6',      label: 'Nylon 6 (PA6)',     group: 'Engineering', cost: 2, desc: 'Higher tensile strength ceiling than PA12. Great for structural brackets, gears, and high-load mechanical parts.' },
    { key: 'PC',       label: 'Polycarbonate',     group: 'Engineering', cost: 2, desc: 'Extremely tough and heat-resistant. For demanding mechanical and electrical parts.' },
    { key: 'PC-ABS',   label: 'PC/ABS Blend',      group: 'Engineering', cost: 2, desc: 'Combines PC impact strength with ABS ease of printing. Ideal for enclosures, brackets, and functional parts needing toughness.' },
    // ── Composite ─────────────────────────────────────────────────────────────
    { key: 'PLA-CF',   label: 'PLA Carbon Fiber',  group: 'Composite',   cost: 3, desc: 'Lightweight and rigid. Best for stiff structural prototypes and cosmetic parts.' },
    { key: 'PETG-CF',  label: 'PETG Carbon Fiber', group: 'Composite',   cost: 3, desc: 'Rigid and dimensionally stable. For load-bearing assemblies and brackets.' },
    { key: 'PET-CF',   label: 'PET Carbon Fiber',  group: 'Composite',   cost: 3, desc: 'Stiff with low moisture absorption and excellent dimensional stability. Ideal for precision structural brackets and load-bearing components.' },
    { key: 'ABS-CF',   label: 'ABS Carbon Fiber',  group: 'Composite',   cost: 3, desc: 'High stiffness with excellent surface quality. For high-performance functional parts.' },
    { key: 'ASA-CF',   label: 'ASA Carbon Fiber',  group: 'Composite',   cost: 3, desc: 'Weather resistant with added stiffness. For outdoor structural applications.' },
    { key: 'TPU-CF',   label: 'TPU Carbon Fiber',  group: 'Composite',   cost: 3, desc: 'Semi-flexible with added stiffness. For wear-resistant flexible components.' },
    { key: 'Nylon-CF', label: 'Nylon Carbon Fiber',group: 'Composite',   cost: 4, desc: 'Exceptional strength-to-weight ratio. For aerospace, robotics, and structural brackets.' },
    { key: 'Nylon-GF', label: 'Nylon Glass Fiber', group: 'Composite',   cost: 4, desc: 'High stiffness and dimensional stability. For precision housings and mechanical parts.' },
    { key: 'PC-CF',    label: 'PC Carbon Fiber',   group: 'Composite',   cost: 4, desc: 'Maximum stiffness and heat resistance in a printed part. For demanding structural and electrical applications where both properties are critical.' },
    { key: 'PC-GF',    label: 'PC Glass Fiber',    group: 'Composite',   cost: 4, desc: 'High strength and heat resistance. For structural enclosures and electrical components.' },
    // ── Lightweight ───────────────────────────────────────────────────────────
    { key: 'PLA-Aero', label: 'PLA Aero',          group: 'Lightweight', cost: 1, desc: 'Foaming PLA that produces a lightweight cellular structure. Significantly reduced part weight — ideal for drone frames, RC components, and any mass-sensitive prototype.' },
    { key: 'ASA-Aero', label: 'ASA Aero',          group: 'Lightweight', cost: 2, desc: 'Foaming ASA combining weather and UV resistance with major weight savings. Great for outdoor UAV components, antenna mounts, and lightweight enclosures.' },
  ],
  SLA: [
    // ── Standard ──────────────────────────────────────────────────────────────
    { key: 'Standard',  label: 'Standard Resin',  group: 'Standard', cost: 2, desc: 'Smooth finish and fine detail. Great for visual prototypes and display models.' },
    { key: 'ABS-Like',   label: 'ABS-Like Resin',   group: 'Standard', cost: 2, desc: 'Tough and impact-resistant. Great for functional prototypes and snap-fit housings.' },
    { key: 'Nylon-Like', label: 'Nylon-Like Resin', group: 'Standard', cost: 2, desc: 'More flexible than standard resins with strong wear and abrasion resistance. Ideal for snap-fits, living hinges, bushings, and parts subject to repeated stress.' },
    { key: 'PC-Like',    label: 'PC-Like Resin',    group: 'Standard', cost: 2, desc: 'Combines high impact strength with rigidity and thermal stability. Built for tough enclosures, structural brackets, and engineering prototypes that need to hold up under load.' },
    // ── Specialty ─────────────────────────────────────────────────────────────
    { key: 'Clear',     label: 'Clear Resin',     group: 'Specialty', cost: 3, desc: 'Optically transparent when finished. Best for lenses, fluid channels, and displays.' },
    { key: 'Flexible',  label: 'Flexible Resin',  group: 'Specialty', cost: 3, desc: 'Rubber-like flexibility and durability. For seals, grips, and soft prototypes.' },
    { key: 'High Temp', label: 'High Temp Resin', group: 'Specialty', cost: 4, desc: 'Withstands up to ~289°C. For molds, jigs, and heat-exposed functional parts.' },
  ],
};

const QTY_BREAKS = [
  { min: 1,  max: 4,    pct: 0  },
  { min: 5,  max: 14,   pct: 8  },
  { min: 15, max: 24,   pct: 15 },
  { min: 25, max: 49,   pct: 22 },
  { min: 50, max: null, pct: 28 },
];

const INFILL_OPTS = [
  { pct: 15, label: 'Light',    hint: 'Non-structural or decorative parts' },
  { pct: 20, label: 'Standard', hint: 'Everyday parts' },
  { pct: 35, label: 'Balanced', hint: 'General purpose — recommended' },
  { pct: 50, label: 'Strong',   hint: 'Load-bearing or functional parts' },
];

// Material rates are in $/cm³ of SOLID material.
// Pricing formula applies fillFactor so actual charge scales with infill density:
//   base = volume × fillFactor × material_rate  +  (volume / cm3PerHr) × machineRatePerHr
const MOCK_RATES = {
  FDM: { machineRatePerHr: 3.00, cm3PerHr: 8,
    mats: { 'PLA':0.78,'ABS':0.86,'PETG':0.95,'TPU':1.31,'Nylon':1.64,'ASA':0.99,'PET':0.86,'PC':1.96,
            'PP':0.99,'PA6':1.64,'PC-ABS':1.16,
            'PLA-CF':2.28,'ABS-CF':2.71,'PETG-CF':2.60,'PET-CF':3.50,'TPU-CF':3.14,'Nylon-CF':3.89,'ASA-CF':2.92,'Nylon-GF':3.46,'PC-CF':4.36,'PC-GF':3.78,
            'PLA-Aero':1.56,'ASA-Aero':1.98 } },
  SLA: { machineRatePerHr: 12.00, cm3PerHr: 6,
    mats: { 'Standard':0.46,'Clear':3.20,'High Temp':6.50,'ABS-Like':2.40,'Flexible':4.00,'Nylon-Like':0.86,'PC-Like':1.03 } },
};

// Material densities (g/cm³) and FDM infill factor for weight estimation
const DENSITIES = {
  FDM: { fillFactor: 0.35,
    mats: { 'PLA':1.24,'ABS':1.04,'PETG':1.27,'TPU':1.21,'Nylon':1.01,'ASA':1.07,'PET':1.38,'PC':1.20,
            'PP':0.91,'PA6':1.13,'PC-ABS':1.10,
            'PLA-CF':1.18,'ABS-CF':1.12,'PETG-CF':1.20,'PET-CF':1.30,'TPU-CF':1.18,'Nylon-CF':1.10,'ASA-CF':1.12,'Nylon-GF':1.15,'PC-CF':1.25,'PC-GF':1.32,
            'PLA-Aero':0.65,'ASA-Aero':0.65 } },
  SLA: { fillFactor: 1.0,
    mats: { 'Standard':1.10,'Clear':1.12,'High Temp':1.14,'ABS-Like':1.08,'Flexible':1.15,'Nylon-Like':1.05,'PC-Like':1.18 } },
};


// ── HTML ESCAPING ─────────────────────────────────────────────────────────────
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ── STATE ────────────────────────────────────────────────────────────────────
const S = {
  files: [],     // { fileName, ext, unit, rawBbox, rawVolume, bbox(mm), volume(cm³), hint, fdmFits, slaFits, qty, selected, thumbnail, geometry, originalFile }
  process: null,
  material: null,
  materialLabel: '',
  quote: null,
  globalQty: 1,
  quoteItems: null, // live reference to renderQuote's items array for order total updates
  infill: 35,
  speed: 'standard',   // 'standard' | 'expedited'
  shipMethod: 'ship',  // 'ship' | 'local'
  zip: '',
  contact: {},   // name/email/phone/company/note typed so far — kept in memory only (never stored or sent anywhere) so going back doesn't wipe them
};

// ── ANALYTICS ────────────────────────────────────────────────────────────────
// Pushes events to window.dataLayer. Google Tag Manager (installed site-wide)
// reads them and routes to GA4 / Bing / Ads — this file never talks to a
// vendor directly, so consent mode and the cookie banner still apply.
//
// PRIVACY RULE: events carry counts, choices and totals ONLY. Never add file
// names, names, emails, phone numbers, company names or free-text notes.
var MQ_SID  = Math.random().toString(36).slice(2, 10);   // per page-load, anonymous
var MQ_T0   = Date.now();
var MQ_SRC  = document.getElementById('mq-modal-overlay') ? 'modal' : 'page';
var MQ_SEEN = {};                                          // steps already viewed
var MQ_LAST = 'upload';                                     // most recent step (read by floating-widget.js on close)
function mqTrack(name, params) {
  try {
    var e = {
      event: 'mq_' + name,
      mq_source: MQ_SRC,                                   // 'page' = /instant-quote, 'modal' = floating button
      mq_session: MQ_SID,
      mq_elapsed_s: Math.round((Date.now() - MQ_T0) / 1000),
    };
    for (var k in (params || {})) if (Object.prototype.hasOwnProperty.call(params, k)) e[k] = params[k];
    (window.dataLayer = window.dataLayer || []).push(e);
  } catch (err) { /* tracking must never break the quote flow */ }
}

// Campaign source for the lead email (utm_*, gclid, msclkid). Uses what
// mithril-track.js stored for this tab, else whatever is in the current URL.
// Business data about the ad click — contains nothing about the visitor.
function mqAttribution(fd) {
  try {
    var a = {};
    try { a = JSON.parse(sessionStorage.getItem('mith_attr') || '{}') || {}; } catch (e) {}
    var q = new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','msclkid'].forEach(function(k) {
      if (!a[k] && q.get(k)) a[k] = q.get(k).slice(0, 120);
    });
    Object.keys(a).forEach(function(k) { if (a[k]) fd.append('src_' + k, a[k]); });
    fd.append('src_page', location.pathname);
  } catch (e) {}
}

// ── SESSION PERSISTENCE ───────────────────────────────────────────────────────
function saveSession() {
  try {
    sessionStorage.setItem('mq_process',       S.process       || '');
    sessionStorage.setItem('mq_material',      S.material      || '');
    sessionStorage.setItem('mq_materialLabel', S.materialLabel || '');
  } catch(e) {}
}
function clearSession() {
  try { sessionStorage.removeItem('mq_process'); sessionStorage.removeItem('mq_material'); sessionStorage.removeItem('mq_materialLabel'); } catch(e) {}
}
// Process and material are intentionally not restored from session —
// customers must always select both explicitly.

// ── SCREENS ──────────────────────────────────────────────────────────────────
const STEP_MAP = { upload: 1, process: 2, material: 3, quote: 4, loading: null };
function show(id) {
  document.querySelectorAll('.mq-screen').forEach(function(el) { el.classList.remove('on'); });
  document.getElementById('mq-' + id).classList.add('on');
  var n = STEP_MAP[id];
  if (id !== 'loading') {
    mqTrack('step', { mq_step: id, mq_first_view: !MQ_SEEN[id] });
    MQ_SEEN[id] = true;
    MQ_LAST = id;
  }
  [1,2,3,4].forEach(function(i) {
    var el = document.getElementById('mq-s' + i);
    el.classList.remove('active', 'done');
    if (n) { if (i === n) el.classList.add('active'); else if (i < n) el.classList.add('done'); }
  });
}
function setLoad(msg) { document.getElementById('mq-load-txt').textContent = msg; show('loading'); }

// ── THUMBNAIL GENERATOR ──────────────────────────────────────────────────────
function generateThumbnail(geometry) {
  try {
    var SIZE = 120;
    var offCanvas = document.createElement('canvas');
    offCanvas.width = offCanvas.height = SIZE;
    var rend = new THREE.WebGLRenderer({ canvas: offCanvas, antialias: true, preserveDrawingBuffer: true });
    rend.setSize(SIZE, SIZE);
    rend.setClearColor(0x06000f, 1);

    var sc = new THREE.Scene();
    sc.add(new THREE.AmbientLight(0x9060c0, 0.6));
    var sun = new THREE.DirectionalLight(0xd0b0ff, 0.9);
    sun.position.set(1, 2, 3);
    sc.add(sun);
    var fill = new THREE.DirectionalLight(0x54f2e5, 0.4);
    fill.position.set(-2, -1, -2);
    sc.add(fill);

    var geo = geometry.clone();
    geo.computeBoundingBox();
    geo.computeVertexNormals();

    var box = new THREE.Box3().setFromBufferAttribute(geo.attributes.position);
    var center = new THREE.Vector3();
    box.getCenter(center);
    var size = new THREE.Vector3();
    box.getSize(size);
    geo.translate(-center.x, -center.y, -center.z);

    var mesh = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({
      color: 0x7c10e0, specular: 0x54f2e5, shininess: 90, side: THREE.DoubleSide,
    }));
    sc.add(mesh);

    var cam = new THREE.PerspectiveCamera(45, 1, 0.001, 1e6);
    var maxDim = Math.max(size.x, size.y, size.z) || 100;
    var minDim = Math.min(size.x, size.y, size.z);
    // Flatness: 0 = pancake, 1 = cube. Raise camera elevation for flat models
    // so the top face fills the canvas instead of a thin edge-on ellipse.
    var flatness   = maxDim > 0 ? minDim / maxDim : 1;
    var elevFactor = 0.4 + (1 - flatness) * 0.55; // 0.4 (cube) → 0.95 (very flat)
    var dist = (maxDim / Math.tan((45 * Math.PI / 180) / 2)) * 0.68;
    cam.position.set(dist * 0.65, dist * elevFactor, dist);
    cam.lookAt(0, 0, 0);

    rend.render(sc, cam);
    var url = offCanvas.toDataURL('image/png');
    rend.dispose();
    geo.dispose();
    return url;
  } catch(e) {
    return null;
  }
}

// ── CARD RENDERING ────────────────────────────────────────────────────────────
function selectedCount() {
  return S.files.filter(function(f) { return f.selected; }).length;
}

function updateHeader() {
  var n = S.files.length;
  document.getElementById('mq-model-count').textContent = n + ' model' + (n !== 1 ? 's' : '') + ' uploaded';
  var sel = selectedCount();
  document.getElementById('mq-sel-count').textContent = sel + ' model' + (sel !== 1 ? 's' : '') + ' selected';

  // Toggle upload states
  document.getElementById('mq-empty-state').style.display  = n === 0 ? '' : 'none';
  document.getElementById('mq-files-state').style.display  = n === 0 ? 'none' : '';
}

function renderCards() {
  var grid = document.getElementById('mq-cards-grid');
  grid.innerHTML = S.files.map(function(f, i) {
    var thumbHtml = f.thumbnail
      ? '<img src="' + f.thumbnail + '" alt="' + esc(f.fileName) + '">'
      : '<span class="mq-card-thumb-placeholder">📐</span>';
    var volMm3 = Math.round(f.volume * 1000).toLocaleString();
    return (
      '<div class="mq-card' + (f.selected ? ' selected' : '') + '" data-idx="' + i + '">' +

        /* ── Row 1: toggle | filename | delete ── */
        '<div class="mq-card-header">' +
          '<label class="mq-toggle" title="Select">' +
            '<input type="checkbox"' + (f.selected ? ' checked' : '') + ' data-toggle="' + i + '">' +
            '<span class="mq-toggle-slider"></span>' +
          '</label>' +
          '<div class="mq-card-name" title="' + esc(f.fileName) + '">' + esc(f.fileName) + '</div>' +
          '<button class="mq-card-del" data-del="' + i + '" title="Remove">🗑</button>' +
        '</div>' +

        /* ── Row 2: thumbnail (left) | dims + vol (right) ── */
        '<div class="mq-card-body">' +
          '<div class="mq-card-thumb">' + thumbHtml + '</div>' +
          '<div class="mq-card-info">' +
            '<div class="mq-card-dims">' + f.bbox.x + ' × ' + f.bbox.y + ' × ' + f.bbox.z + ' mm</div>' +
            '<div class="mq-card-dims-in">' + inch(f.bbox.x) + ' × ' + inch(f.bbox.y) + ' × ' + inch(f.bbox.z) + ' in</div>' +
            '<div class="mq-card-vol">' + volMm3 + ' mm³</div>' +
            '<label class="mq-unit-pick">File unit ' +
              '<select class="mq-unit-sel" data-unit-sel="' + i + '" aria-label="Units used in ' + esc(f.fileName) + '">' +
                Object.keys(UNITS).map(function(u) {
                  return '<option value="' + u + '"' + (u === f.unit ? ' selected' : '') + '>' + UNITS[u].label + ' (' + UNITS[u].name + ')</option>';
                }).join('') +
              '</select>' +
            '</label>' +
          '</div>' +
        '</div>' +

        /* ── Unit sanity hint (only when the size looks wrong) ── */
        (f.hint
          ? '<div class="mq-unit-hint" role="alert">' + esc(f.hint.msg) +
              ' <button type="button" class="mq-unit-hint-btn" data-unit-switch="' + i + '" data-unit-to="' + f.hint.suggest + '">Switch to ' + UNITS[f.hint.suggest].name + '</button>' +
            '</div>'
          : '') +

        /* ── Row 3: qty stepper ── */
        '<div class="mq-card-footer">' +
          '<div class="mq-stepper">' +
            '<button data-card-dec="' + i + '">−</button>' +
            '<input type="number" min="1" value="' + f.qty + '" data-card-qty="' + i + '">' +
            '<button data-card-inc="' + i + '">+</button>' +
          '</div>' +
        '</div>' +

      '</div>'
    );
  }).join('');

  // Attach events
  grid.querySelectorAll('[data-toggle]').forEach(function(cb) {
    cb.addEventListener('change', function() {
      var idx = +cb.dataset.toggle;
      S.files[idx].selected = cb.checked;
      var card = cb.closest('.mq-card');
      card.classList.toggle('selected', cb.checked);
      updateHeader();
    });
  });

  grid.querySelectorAll('[data-unit-sel]').forEach(function(sel) {
    sel.addEventListener('change', function() { setFileUnit(+sel.dataset.unitSel, sel.value, 'dropdown'); });
  });
  grid.querySelectorAll('[data-unit-switch]').forEach(function(btn) {
    btn.addEventListener('click', function() { setFileUnit(+btn.dataset.unitSwitch, btn.dataset.unitTo, 'hint'); });
  });

  grid.querySelectorAll('[data-del]').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      removeFile(+btn.dataset.del);
    });
  });

  grid.querySelectorAll('[data-card-dec]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var idx = +btn.dataset.cardDec;
      applyCardQty(idx, S.files[idx].qty - 1);
    });
  });
  grid.querySelectorAll('[data-card-inc]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var idx = +btn.dataset.cardInc;
      applyCardQty(idx, S.files[idx].qty + 1);
    });
  });
  grid.querySelectorAll('[data-card-qty]').forEach(function(inp) {
    inp.addEventListener('change', function() {
      applyCardQty(+inp.dataset.cardQty, +inp.value);
    });
  });

  updateHeader();
}

function inch(mm) { return +(mm / 25.4).toFixed(2); }
// Money display: 1234.5 -> "1,234.50" (calculations still use plain numbers)
function fmt2(n) { return Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

function setFileUnit(idx, unit, via) {
  if (!S.files[idx] || !UNITS[unit]) return;
  mqTrack('unit_changed', { mq_from: S.files[idx].unit, mq_to: unit, mq_via: via || 'dropdown', mq_had_hint: !!S.files[idx].hint });
  applyUnit(S.files[idx], unit);
  renderCards();
}

function applyCardQty(idx, val) {
  val = Math.max(1, parseInt(val) || 1);
  S.files[idx].qty = val;
  var inp = document.querySelector('[data-card-qty="' + idx + '"]');
  if (inp) inp.value = val;
}

function removeFile(idx) {
  S.files.splice(idx, 1);
  renderCards();
  if (!S.files.length) updateHeader();
}

// ── THUMBNAIL QUEUE ──────────────────────────────────────────────────────────
// Generate thumbnails sequentially to avoid hitting WebGL context limits
var thumbQueue = [];
var thumbRunning = false;

function enqueueThumbnail(fileObj) {
  thumbQueue.push(fileObj);
  if (!thumbRunning) drainThumbQueue();
}

function drainThumbQueue() {
  if (!thumbQueue.length) { thumbRunning = false; return; }
  thumbRunning = true;
  var f = thumbQueue.shift();
  // Use setTimeout to yield to the browser between renders
  setTimeout(function() {
    f.thumbnail = generateThumbnail(f.geometry);
    // Patch the img in the existing card without full re-render
    var cards = document.querySelectorAll('#mq-cards-grid .mq-card');
    var idx = S.files.indexOf(f);
    if (idx !== -1 && cards[idx]) {
      var thumb = cards[idx].querySelector('.mq-card-thumb');
      if (thumb && f.thumbnail) {
        thumb.innerHTML = '<img src="' + f.thumbnail + '" alt="' + esc(f.fileName) + '">';
      }
    }
    drainThumbQueue();
  }, 20);
}

// ── FILE LOADING ─────────────────────────────────────────────────────────────
var SUPPORTED = ['stl', 'obj', 'ply', 'glb', 'gltf'];

function readBuffer(file) {
  return new Promise(function(res, rej) {
    var r = new FileReader();
    r.onload = function(e) { res(e.target.result); };
    r.onerror = rej;
    r.readAsArrayBuffer(file);
  });
}

function parseSTLToVerts(buffer) {
  var view = new DataView(buffer);
  var triCount = view.getUint32(80, true);
  var looksLikeBinary = Math.abs(buffer.byteLength - (84 + triCount * 50)) < 4;
  var headerText = new TextDecoder().decode(new Uint8Array(buffer, 0, 80));
  if (headerText.trimStart().startsWith('solid') && !looksLikeBinary) {
    var text = new TextDecoder().decode(buffer);
    var re = /vertex\s+([\d.eE+\-]+)\s+([\d.eE+\-]+)\s+([\d.eE+\-]+)/g;
    var c = [], m;
    while ((m = re.exec(text)) !== null) c.push(+m[1], +m[2], +m[3]);
    return new Float32Array(c);
  }
  var verts = new Float32Array(triCount * 9);
  var src = 84, dst = 0;
  for (var i = 0; i < triCount; i++) {
    src += 12;
    for (var j = 0; j < 9; j++) { verts[dst++] = view.getFloat32(src, true); src += 4; }
    src += 2;
  }
  return verts;
}

function computeVolumeFromGeo(geo) {
  var pos = geo.attributes.position;
  var idx = geo.index;
  var vol = 0;
  var minX=1e9, minY=1e9, minZ=1e9, maxX=-1e9, maxY=-1e9, maxZ=-1e9;

  function tri(i0, i1, i2) {
    var x1=pos.getX(i0), y1=pos.getY(i0), z1=pos.getZ(i0);
    var x2=pos.getX(i1), y2=pos.getY(i1), z2=pos.getZ(i1);
    var x3=pos.getX(i2), y3=pos.getY(i2), z3=pos.getZ(i2);
    vol += x1*(y2*z3-y3*z2) + y1*(z2*x3-z3*x2) + z1*(x2*y3-x3*y2);
    minX=Math.min(minX,x1,x2,x3); maxX=Math.max(maxX,x1,x2,x3);
    minY=Math.min(minY,y1,y2,y3); maxY=Math.max(maxY,y1,y2,y3);
    minZ=Math.min(minZ,z1,z2,z3); maxZ=Math.max(maxZ,z1,z2,z3);
  }

  if (idx) {
    for (var i = 0; i < idx.count; i += 3) tri(idx.getX(i), idx.getX(i+1), idx.getX(i+2));
  } else {
    for (var i = 0; i < pos.count; i += 3) tri(i, i+1, i+2);
  }

  // RAW values: volume in cm³ and bbox in mm *as if the file were in mm*.
  // Not rounded here — applyUnit() rescales by the file's real unit first,
  // then rounds, so tiny (inch/meter-scale) models don't lose precision.
  return {
    volume: Math.abs(vol) / 6000,
    bbox: { x: maxX-minX, y: maxY-minY, z: maxZ-minZ },
  };
}

// Merge every mesh in an OBJ / glTF scene into one geometry, applying each
// mesh's world transform. (Previously only the first mesh was read, so
// multi-body files were under-quoted.)
function extractMergedGeometry(object) {
  object.updateMatrixWorld(true);
  var chunks = [], total = 0;
  var v = new THREE.Vector3();
  object.traverse(function(child) {
    if (!child.isMesh || !child.geometry || !child.geometry.attributes.position) return;
    var pos = child.geometry.attributes.position;
    var idx = child.geometry.index;
    var n   = idx ? idx.count : pos.count;
    var arr = new Float32Array(n * 3);
    var flip = child.matrixWorld.determinant() < 0; // mirrored mesh → reverse winding
    for (var i = 0; i < n; i++) {
      var src = i;
      if (flip) { var r = i % 3; src = i - r + (r === 0 ? 0 : (r === 1 ? 2 : 1)); }
      v.fromBufferAttribute(pos, idx ? idx.getX(src) : src).applyMatrix4(child.matrixWorld);
      arr[i*3] = v.x; arr[i*3+1] = v.y; arr[i*3+2] = v.z;
    }
    chunks.push(arr); total += arr.length;
  });
  if (!total) throw new Error('No geometry found');
  var merged = new Float32Array(total), off = 0;
  chunks.forEach(function(c) { merged.set(c, off); off += c.length; });
  var geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(merged, 3));
  return geo;
}

// ── UNITS ────────────────────────────────────────────────────────────────────
// scale = millimetres per file unit.
const UNITS = {
  mm: { label: 'mm', name: 'millimeters', scale: 1    },
  cm: { label: 'cm', name: 'centimeters', scale: 10   },
  in: { label: 'in', name: 'inches',      scale: 25.4 },
  m:  { label: 'm',  name: 'meters',      scale: 1000 },
};

function defaultUnitFor(ext) {
  // glTF/GLB are defined in meters by spec; everything else is conventionally mm.
  return (ext === 'glb' || ext === 'gltf') ? 'm' : 'mm';
}

// Returns { suggest, msg } when the chosen unit looks wrong, else null.
function unitHint(f) {
  var maxRaw = Math.max(f.rawBbox.x, f.rawBbox.y, f.rawBbox.z);
  var maxMm  = maxRaw * UNITS[f.unit].scale;
  if (f.unit === 'mm' && maxRaw < 25) {
    return { suggest: 'in',
      msg: 'This part reads as only ' + f.bbox.x + ' × ' + f.bbox.y + ' × ' + f.bbox.z + ' mm. If your file is in inches, switch the unit.' };
  }
  if ((f.unit === 'in' || f.unit === 'm' || f.unit === 'cm') && maxMm > 1000) {
    return { suggest: 'mm',
      msg: 'That makes this part over 1 meter long. If your file is in millimeters, switch the unit.' };
  }
  return null;
}

function applyUnit(f, unit) {
  var s = UNITS[unit].scale;
  f.unit   = unit;
  f.bbox   = { x: +(f.rawBbox.x * s).toFixed(2), y: +(f.rawBbox.y * s).toFixed(2), z: +(f.rawBbox.z * s).toFixed(2) };
  f.volume = +(f.rawVolume * s * s * s).toFixed(4);
  f.fdmFits = fitsIn(f.bbox, 'FDM');
  f.slaFits = fitsIn(f.bbox, 'SLA');
  f.hint    = unitHint(f);
}

function fitsIn(bbox, process) {
  var part  = [bbox.x, bbox.y, bbox.z].sort(function(a,b) { return a-b; });
  var build = Object.values(BUILD_VOL[process]).sort(function(a,b) { return a-b; });
  return part.every(function(d,i) { return d <= build[i]; });
}

function loadGeometry(buffer, ext) {
  switch (ext) {
    case 'stl': {
      var verts = parseSTLToVerts(buffer);
      if (!verts.length) throw new Error('empty');
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
      return Promise.resolve(geo);
    }
    case 'ply':
      return Promise.resolve(new THREE.PLYLoader().parse(buffer));
    case 'obj': {
      var text = new TextDecoder().decode(buffer);
      return Promise.resolve(extractMergedGeometry(new THREE.OBJLoader().parse(text)));
    }
    case 'glb':
    case 'gltf': {
      var blob = new Blob([buffer]);
      var url  = URL.createObjectURL(blob);
      return new Promise(function(res, rej) {
        new THREE.GLTFLoader().load(url, function(gltf) {
          URL.revokeObjectURL(url);
          res(extractMergedGeometry(gltf.scene));
        }, undefined, rej);
      });
    }
    default:
      return Promise.reject(new Error('Unsupported format: .' + ext));
  }
}

function parseOneFile(file) {
  var ext = file.name.split('.').pop().toLowerCase();
  if (!SUPPORTED.includes(ext)) return Promise.reject(Object.assign(new Error(), { name: file.name }));
  return readBuffer(file).then(function(buffer) {
    return loadGeometry(buffer, ext);
  }).then(function(geometry) {
    var result = computeVolumeFromGeo(geometry);
    var f = {
      fileName: file.name,
      ext: ext,
      rawBbox: result.bbox,      // as if mm — see computeVolumeFromGeo
      rawVolume: result.volume,  // cm³ as if mm
      qty: S.globalQty,
      selected: true,
      thumbnail: null,
      geometry: geometry,
      originalFile: file,
    };
    applyUnit(f, defaultUnitFor(ext));
    return f;
  });
}

function handleFiles(fileList) {
  var all = Array.from(fileList);
  var supported   = all.filter(function(f) { return SUPPORTED.includes(f.name.split('.').pop().toLowerCase()); });
  var unsupported = all.filter(function(f) { return !SUPPORTED.includes(f.name.split('.').pop().toLowerCase()); });

  var errEl = document.getElementById('mq-upload-err');
  var errEl2 = document.getElementById('mq-upload-err2');

  if (!supported.length) {
    errEl.innerHTML = '<div class="mq-err">Supported formats: STL, OBJ, PLY, GLB, GLTF</div>';
    return;
  }
  errEl.innerHTML = '';
  setLoad(supported.length === 1 ? 'Loading ' + supported[0].name + '…' : 'Loading ' + supported.length + ' files…');

  Promise.allSettled(supported.map(parseOneFile)).then(function(results) {
    var ok     = results.filter(function(r) { return r.status === 'fulfilled'; }).map(function(r) { return r.value; });
    var failed = results.filter(function(r) { return r.status === 'rejected'; }).map(function(_, i) { return supported[i].name; });

    S.files.push.apply(S.files, ok);
    mqTrack('files_added', {
      mq_files_ok: ok.length, mq_files_failed: failed.length, mq_files_unsupported: unsupported.length,
      mq_unit_hints: ok.filter(function(f) { return f.hint; }).length,
      mq_formats: ok.map(function(f) { return f.ext; }).filter(function(x, i, a) { return a.indexOf(x) === i; }).join(','),
    });
    show('upload');
    renderCards();

    // Queue thumbnail generation
    ok.forEach(function(f) { enqueueThumbnail(f); });

    var msgs = [];
    if (failed.length)      msgs.push('Could not load: ' + failed.map(esc).join(', '));
    if (unsupported.length) msgs.push('Unsupported: ' + unsupported.map(function(f) { return esc(f.name); }).join(', '));
    if (errEl2) errEl2.innerHTML = msgs.length ? '<div class="mq-err">' + msgs.join('<br>') + '</div>' : '';
  });
}

// ── DROP ZONES ────────────────────────────────────────────────────────────────
var input = document.getElementById('mq-input');
var zone  = document.getElementById('mq-zone');

// Empty-state drop zone — clicking anywhere in the zone opens picker.
// Skip if the click came from the #mq-browse label — label-for already
// triggers the input natively; a second input.click() would cancel it.
zone.addEventListener('click', function(e) {
  if (e.target.closest('#mq-browse')) return;
  input.click();
});
zone.addEventListener('dragover',  function(e) { e.preventDefault(); zone.classList.add('over'); });
zone.addEventListener('dragleave', function() { zone.classList.remove('over'); });
zone.addEventListener('drop', function(e) { e.preventDefault(); zone.classList.remove('over'); handleFiles(e.dataTransfer.files); });

// Files-state "Upload more" zone
var dropMore = document.getElementById('mq-drop-more');
dropMore.addEventListener('click', function() { input.click(); });
dropMore.addEventListener('dragover',  function(e) { e.preventDefault(); dropMore.classList.add('over'); });
dropMore.addEventListener('dragleave', function() { dropMore.classList.remove('over'); });
dropMore.addEventListener('drop', function(e) { e.preventDefault(); dropMore.classList.remove('over'); handleFiles(e.dataTransfer.files); });

input.addEventListener('change', function(e) { handleFiles(e.target.files); input.value = ''; });

// ── GLOBAL QTY STEPPER ────────────────────────────────────────────────────────
var gQtyInp = document.getElementById('mq-g-qty');

function applyGlobalQty(val) {
  val = Math.max(1, parseInt(val) || 1);
  S.globalQty = val;
  gQtyInp.value = val;
  S.files.forEach(function(f) { f.qty = val; });
  // Update all card qty inputs in place
  document.querySelectorAll('[data-card-qty]').forEach(function(inp) { inp.value = val; });
}

document.getElementById('mq-g-dec').addEventListener('click', function() { applyGlobalQty(S.globalQty - 1); });
document.getElementById('mq-g-inc').addEventListener('click', function() { applyGlobalQty(S.globalQty + 1); });
gQtyInp.addEventListener('change', function() { applyGlobalQty(+gQtyInp.value); });

// ── TOOLBAR BUTTONS ───────────────────────────────────────────────────────────
document.getElementById('mq-select-all').addEventListener('click', function() {
  var allSelected = S.files.every(function(f) { return f.selected; });
  S.files.forEach(function(f) { f.selected = !allSelected; });
  renderCards();
});

document.getElementById('mq-delete-sel').addEventListener('click', function() {
  S.files = S.files.filter(function(f) { return !f.selected; });
  renderCards();
  if (!S.files.length) updateHeader();
});

// ── CONTINUE BUTTON ───────────────────────────────────────────────────────────
document.getElementById('mq-continue').addEventListener('click', function() {
  if (!S.files.length) return;
  // Reset decline state each time the compliance screen is opened
  document.getElementById('mq-itar-contact').style.display = 'none';
  document.getElementById('mq-itar-decline').style.display = '';
  show('itar');
});

// ── ITAR COMPLIANCE SCREEN ────────────────────────────────────────────────────
document.getElementById('mq-back-itar').addEventListener('click', function() { show('upload'); });

document.getElementById('mq-itar-decline').addEventListener('click', function() {
  mqTrack('itar_declined');
  document.getElementById('mq-itar-contact').style.display = '';
  document.getElementById('mq-itar-decline').style.display = 'none';
});

document.getElementById('mq-itar-confirm').addEventListener('click', function() {
  mqTrack('itar_confirmed');
  S.process = null; S.material = null; S.materialLabel = '';
  var anyFDM = S.files.some(function(f) { return f.fdmFits; });
  var anySLA = S.files.some(function(f) { return f.slaFits; });

  // Auto-select process only when just one fits
  if (anyFDM && !anySLA) { S.process = 'FDM'; saveSession(); }
  else if (anySLA && !anyFDM) { S.process = 'SLA'; saveSession(); }
  if (S.process) mqTrack('process_selected', { mq_process: S.process, mq_auto: true });

  if (S.process) {
    renderMaterials(); show('material');
  } else {
    renderProcess(); show('process');
  }
});

// ── PROCESS ──────────────────────────────────────────────────────────────────
document.getElementById('mq-back-proc').addEventListener('click', function() { show('itar'); });

// ── STEP TAB CLICK NAVIGATION (back to any completed step) ───────────────────
document.querySelectorAll('#mq .mq-step').forEach(function(el) {
  el.addEventListener('click', function() {
    if (!el.classList.contains('done')) return;
    var step = parseInt(el.id.replace('mq-s', ''), 10);
    if      (step === 1)              { show('upload'); }
    else if (step === 2 && S.files.length) { renderProcess(); show('process'); }
    else if (step === 3 && S.process) { renderMaterials(); show('material'); }
  });
});

function renderProcess() {
  var anyFDM = S.files.some(function(f) { return f.fdmFits; });
  var anySLA = S.files.some(function(f) { return f.slaFits; });
  document.getElementById('mq-fdm').disabled = !anyFDM;
  document.getElementById('mq-sla').disabled = !anySLA;

  var warns = [];
  var fdmSkip = S.files.filter(function(f) { return !f.fdmFits; }).map(function(f) { return esc(f.fileName); });
  var slaSkip = S.files.filter(function(f) { return !f.slaFits; }).map(function(f) { return esc(f.fileName); });
  if (fdmSkip.length && anyFDM) warns.push('FDM: ' + fdmSkip.join(', ') + ' exceed build volume and will be skipped.');
  if (slaSkip.length && anySLA) warns.push('SLA: ' + slaSkip.join(', ') + ' exceed build volume and will be skipped.');
  if (!anyFDM) warns.push('No files fit the FDM build volume (254 × 254 × 254 mm).');
  if (!anySLA) warns.push('No files fit the SLA build volume (298 × 164 × 300 mm).');

  document.getElementById('mq-proc-warn').innerHTML =
    warns.length ? '<div class="mq-warn">' + warns.join('<br>') + '</div>' : '';

  ['mq-fdm', 'mq-sla'].forEach(function(id) {
    var btn = document.getElementById(id);
    btn.onclick = function() { S.process = btn.dataset.p; saveSession(); mqTrack('process_selected', { mq_process: S.process, mq_auto: false }); renderMaterials(); show('material'); };
  });
}

// ── MATERIAL ─────────────────────────────────────────────────────────────────
document.getElementById('mq-back-mat').addEventListener('click', function() { show('process'); });

function costBadge(n) {
  return '<span class="mq-mat-cost">' +
    '<span class="mq-cost-filled">' + '$'.repeat(n) + '</span>' +
    '<span class="mq-cost-empty">'  + '$'.repeat(4 - n) + '</span>' +
  '</span>';
}

function renderMaterials() {
  var container = document.getElementById('mq-mat-grid');
  container.innerHTML = '';
  document.getElementById('mq-mat-err').innerHTML = '';

  // ── "Help me decide" shortcut ───────────────────────────────────────────────
  var helpBtn = document.createElement('button');
  helpBtn.className = 'mq-help-decide-btn';
  helpBtn.innerHTML =
    '<span class="mq-help-decide-title">Help me decide</span>' +
    '<span class="mq-help-decide-sub">Not sure which material is right? Tell us about your application and our team will recommend the best option for your needs and budget.</span>';
  helpBtn.onclick = function() {
    S.material      = 'help-me-decide';
    S.materialLabel = 'Team recommendation';
    mqTrack('material_selected', { mq_process: S.process, mq_material: 'help-me-decide' });
    saveSession();
    buildQuote();
  };
  container.appendChild(helpBtn);

  // Build ordered group list preserving declaration order
  var groups = [], groupMap = {};
  MATERIALS[S.process].forEach(function(mat) {
    var g = mat.group || 'Other';
    if (!groupMap[g]) { groupMap[g] = []; groups.push(g); }
    groupMap[g].push(mat);
  });

  var chevron = '<svg class="mq-mat-chevron-svg" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 4.5l5 5 5-5" stroke="#54f2e5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  groups.forEach(function(groupName, gi) {
    var section = document.createElement('div');
    section.className = 'mq-mat-section' + (gi === 0 ? ' open' : '');

    var hdr = document.createElement('button');
    hdr.className = 'mq-mat-section-hdr';
    hdr.innerHTML =
      '<span class="mq-mat-section-name">' + groupName + '</span>' +
      '<span class="mq-mat-section-count">' + groupMap[groupName].length + ' material' + (groupMap[groupName].length !== 1 ? 's' : '') + '</span>' +
      '<span class="mq-mat-section-chevron">' + chevron + '</span>';

    hdr.addEventListener('click', function() { section.classList.toggle('open'); });

    var body = document.createElement('div');
    body.className = 'mq-mat-section-body';

    var grid = document.createElement('div');
    grid.className = 'mq-grid-4';

    groupMap[groupName].forEach(function(mat) {
      var btn = document.createElement('button');
      btn.className = 'mq-opt';
      btn.innerHTML =
        '<span class="mq-mat-top">' +
          '<span class="mq-mat-name">' + mat.label + '</span>' +
          costBadge(mat.cost) +
        '</span>' +
        (mat.desc ? '<small>' + mat.desc + '</small>' : '');
      btn.onclick = function() { S.material = mat.key; S.materialLabel = mat.label; saveSession(); mqTrack('material_selected', { mq_process: S.process, mq_material: mat.key, mq_material_group: mat.group }); buildQuote(); };
      grid.appendChild(btn);
    });

    body.appendChild(grid);
    section.appendChild(hdr);
    section.appendChild(body);
    container.appendChild(section);
  });
}

// ── QUOTE ────────────────────────────────────────────────────────────────────
document.getElementById('mq-back-quote').addEventListener('click', function() { show('material'); });

function discountPct(qty) {
  var t = QTY_BREAKS.find(function(t) { return qty >= t.min && (t.max === null || qty <= t.max); });
  return t ? t.pct : 0;
}

var MIN_PART_PRICE = 10.00; // minimum base price per part; small parts simply price at this, with no separate line item

function calcLine(file) {
  var cfg        = MOCK_RATES[S.process];
  var fillFactor = S.process === 'FDM' ? S.infill / 100 : DENSITIES[S.process].fillFactor;
  var rate       = cfg.mats[S.material] || 0.20;
  var hrs        = file.volume / cfg.cm3PerHr;
  var calculated = file.volume * fillFactor * rate + hrs * cfg.machineRatePerHr;
  var base       = +(Math.max(MIN_PART_PRICE, calculated)).toFixed(2);
  var pct        = discountPct(file.qty);
  var unit       = +(base * (1 - pct / 100)).toFixed(2);
  return { base: base, unit: unit, pct: pct, lineTotal: +(unit * file.qty).toFixed(2) };
}

function buildQuote() {
  setLoad('Calculating your quote…');
  document.getElementById('mq-mat-err').innerHTML = '';
  var eligible = S.files.filter(function(f) { return f[S.process === 'FDM' ? 'fdmFits' : 'slaFits']; });
  if (!eligible.length) {
    show('material');
    document.getElementById('mq-mat-err').innerHTML = '<div class="mq-err">No uploaded files fit the selected process.</div>';
    return;
  }
  if (MOCK_MODE) {
    setTimeout(function() { S.quote = { eligible: eligible }; renderQuote(); show('quote'); }, 500);
  } else {
    S.quote = { eligible: eligible }; renderQuote(); show('quote');
  }
}

// ── ORDER MINIMUM + SHIPPING ─────────────────────────────────────────────────
// Tunables — change these numbers, nothing else needs touching.
var INSERT_FEE      = 1.5;       // heat-set insert: price per BRASS insert (FDM only)
var INSERT_FEE_SS   = 3.0;       // heat-set insert: price per STAINLESS STEEL insert
var INSERT_SETUP    = 7.5;       // flat setup, charged once per order that has any inserts
var INSERT_MAX      = 20;        // max inserts per part in the quote UI
var INSERT_SIZES    = ['M2', 'M2.5', 'M3', 'M4', 'M5'];   // metric heat-set insert thread sizes offered
var INSERT_UNSURE   = 'unsure';  // "Not sure — help me choose" (also used when nothing was picked)
var INSERT_MATS     = { brass: { label: 'Brass', fee: INSERT_FEE }, ss: { label: 'Stainless steel', fee: INSERT_FEE_SS } };
// Installed lengths (mm) offered per material and size — common catalog lengths (short / standard).
// Edit these to match the inserts actually stocked.
var INSERT_LENGTHS  = {
  brass: { 'M2': [3.0, 4.0], 'M2.5': [4.0, 5.7], 'M3': [3.0, 4.0, 5.7], 'M4': [4.0, 8.1], 'M5': [5.8, 9.5] },
  ss:    { 'M2': [3.0],      'M2.5': [4.0],      'M3': [5.7],           'M4': [8.1],      'M5': [9.5] }
};
function insMatKey(f)  { return f.insertMat === 'ss' ? 'ss' : 'brass'; }          // not sure → priced as brass
function insRate(f)    { return INSERT_MATS[insMatKey(f)].fee; }
function insMatKnown(f) { return f.insertMat !== INSERT_UNSURE; }                 // default (unset) = brass
function insLenOpts(f) {                                                           // lengths for the chosen size + material
  var sz = f.insertSize; if (!sz || sz === INSERT_UNSURE) return [];
  if (insMatKnown(f)) return INSERT_LENGTHS[insMatKey(f)][sz] || [];
  var all = (INSERT_LENGTHS.brass[sz] || []).concat(INSERT_LENGTHS.ss[sz] || []);   // material not sure → every length
  return all.filter(function(v, i) { return all.indexOf(v) === i; }).sort(function(x, y) { return x - y; });
}
function insLenName(f, len) {                                                      // "5.7 mm (standard)"
  var arr = insMatKnown(f) ? (INSERT_LENGTHS[insMatKey(f)][f.insertSize] || []) : [];
  var tag = arr.length > 1 ? (len === arr[arr.length - 1] ? ' (standard)' : (len === arr[0] ? ' (short)' : '')) : '';
  return len.toFixed(1) + ' mm' + tag;
}
function insSpec(f) {                                                              // "M3 × 5.7 mm, brass"
  var sz  = (f.insertSize && f.insertSize !== INSERT_UNSURE) ? f.insertSize : 'size not sure';
  var len = (f.insertLen && f.insertLen !== INSERT_UNSURE) ? (+f.insertLen).toFixed(1) + ' mm' : 'length not sure';
  var mat = f.insertMat === 'ss' ? 'stainless steel' : (f.insertMat === INSERT_UNSURE ? 'material not sure (priced as brass)' : 'brass');
  return sz + ' × ' + len + ', ' + mat;
}
var REQUEST_OPTS    = [          // not priced online — customer ticks them, we quote at review
  { id: 'inspection', label: 'Inspection report / certificate of conformance' },
  { id: 'tolerance',  label: 'Tight tolerance requirements' },
  { id: 'color',      label: 'Specific color match' },
];
var TRANSIT_TEXT    = 'Arrives about 2–5 business days after it ships.';   // shown for shipped orders; edit to match your carrier
var NON_LOWER48     = ['AK','HI','PR','GU','VI','AS','MP','AA','AE','AP'];     // flat-rate shipping covers the lower 48; these get confirmed at review
var MIN_ORDER       = 0;         // order-level "small-order adjustment" line is OFF (set above 0 to bring it back)
var FREE_SHIP_OVER  = 150;       // Small/Medium shipping is free when parts subtotal reaches this
var LOCAL_FEE       = 10;        // flat fee, hand delivery within the ZIP list below
var PACK_G          = 100;       // packaging weight added to every shipment (grams)
var PACK_IN         = 2;         // packaging added to the longest side (inches)
var SHIP_TIERS = [               // first tier that fits BOTH weight and longest side wins
  { name: 'Small',  maxG: 454,  maxIn: 8,  price: 8,  freeEligible: true  },   // up to 1 lb
  { name: 'Medium', maxG: 2268, maxIn: 14, price: 14, freeEligible: true  },   // up to 5 lb
  { name: 'Large',  maxG: 6804, maxIn: 24, price: 24, freeEligible: false },   // up to 15 lb
];                               // anything bigger → "quoted at review"

// ZIP codes within ~15 mi (straight line) of Brea, CA. Edit freely: add or delete codes.
var LOCAL_ZIPS = ('' +
  '90201 90239 90240 90241 90242 90601 90602 90603 90604 90605 90606 90607 90608 90609 90610 90612 '+
  '90620 90621 90622 90623 90624 90630 90631 90632 90633 90637 90638 90639 90640 90650 90651 90652 '+
  '90659 90660 90661 90662 90670 90671 90680 90701 90702 90703 90706 90707 90712 90713 90714 90715 '+
  '90716 90720 90721 90740 90808 91702 91706 91709 91710 91714 91715 91716 91722 91723 91724 91731 '+
  '91732 91733 91734 91735 91740 91744 91745 91746 91747 91748 91749 91765 91766 91767 91768 91769 '+
  '91770 91773 91788 91789 91790 91791 91792 91793 91795 91797 92602 92647 92655 92683 92684 92685 '+
  '92701 92702 92703 92704 92705 92706 92707 92708 92711 92712 92725 92728 92735 92780 92781 92782 '+
  '92801 92802 92803 92804 92805 92806 92807 92808 92809 92811 92812 92814 92815 92816 92817 92821 '+
  '92822 92823 92825 92831 92832 92833 92834 92835 92836 92837 92838 92840 92841 92842 92843 92844 '+
  '92845 92846 92850 92856 92857 92859 92861 92862 92863 92864 92865 92866 92867 92868 92869 92870 '+
  '92871 92885 92886 92887 '
).split(/\s+/).filter(Boolean);

function zipIsLocal(z) { return /^\d{5}$/.test(z) && LOCAL_ZIPS.indexOf(z) !== -1; }

// Estimated shipment weight in grams for the order (deliberately a little high).
function orderWeightG(items, process, material, infill) {
  var d = DENSITIES[process], dens = d.mats[material] || 1.2;
  var fill = process === 'FDM' ? Math.min(1, 0.30 + 0.70 * (infill / 100)) : d.fillFactor;   // shells + infill
  return Math.round(items.reduce(function(s, it) { return s + it.file.volume * fill * dens * it.file.qty; }, 0) + PACK_G);
}
function orderLongestIn(items) {
  return +(Math.max.apply(null, items.map(function(it) { return Math.max(it.file.bbox.x, it.file.bbox.y, it.file.bbox.z); })) / 25.4 + PACK_IN).toFixed(1);
}
// → { method, label, amount|null, tier, free, review, grams, inches }
function shippingQuote(items, process, material, infill, partsSubtotal, method, zip) {
  var g = orderWeightG(items, process, material, infill), inch = orderLongestIn(items);
  if (method === 'local' && zipIsLocal(zip)) {
    return { method: 'local', label: 'Local delivery', amount: LOCAL_FEE, tier: 'Local', free: false, review: false, grams: g, inches: inch };
  }
  var tier = SHIP_TIERS.find(function(t) { return g <= t.maxG && inch <= t.maxIn; });
  if (!tier) return { method: 'ship', label: 'Shipping', amount: null, tier: 'Oversize', free: false, review: true, grams: g, inches: inch };
  var free = tier.freeEligible && partsSubtotal >= FREE_SHIP_OVER;
  return { method: 'ship', label: 'Shipping (' + tier.name + ' package)', amount: free ? 0 : tier.price, tier: tier.name, free: free, review: false, grams: g, inches: inch,
           listPrice: tier.price, awayFromFree: tier.freeEligible && !free ? +(FREE_SHIP_OVER - partsSubtotal).toFixed(2) : 0 };
}

// ── DELIVERY SPEED + SHIP-BY DATE ────────────────────────────────────────────
// Tunables — change these numbers, nothing else needs touching.
var RUSH_PCT         = 0.35;                   // Expedited surcharge on the parts subtotal
var STD_MIN_DAYS     = 3;                      // Standard: fastest business days to ship (small jobs)
var EXPEDITED_DAYS   = 2;                      // Expedited: business days to ship
var CUTOFF_HOUR_PT   = 12;                     // orders before 12:00 PM Pacific start the same business day
var HANDLING_DAYS    = 2;                      // post-processing, QC, packing added to print time
var HOURS_PER_DAY    = 16;                     // productive print hours per machine per day
var MACHINES         = { FDM: 2, SLA: 1 };     // printers that can run in parallel (FDM: X2D + A1, SLA: Photon)
var CLOSED_DATES     = [];                     // shop-closed days, e.g. ['2026-11-26', '2026-12-25']

// "Now" in Pacific time, independent of the visitor's own time zone.
function ptNow() {
  var parts = {};
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date()).forEach(function(p) { parts[p.type] = p.value; });
  return { date: new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day, 12)), hour: +parts.hour };
}
function isBizDay(d) {
  var w = d.getUTCDay();
  return w !== 0 && w !== 6 && CLOSED_DATES.indexOf(d.toISOString().slice(0, 10)) === -1;
}
function nextBizDay(d) { var x = new Date(d.getTime()); while (!isBizDay(x)) x.setUTCDate(x.getUTCDate() + 1); return x; }
function addBizDays(d, n) {
  var x = new Date(d.getTime());
  while (n > 0) { x.setUTCDate(x.getUTCDate() + 1); if (isBizDay(x)) n--; }
  return x;
}
function fmtDay(d)  { return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' }); }
function fmtLong(d) { return d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' }); }

// items: [{ file: { volume, qty } }]. Pure function of the order + the clock.
function deliveryEstimate(items, process) {
  var cfg   = MOCK_RATES[process];
  var hours = items.reduce(function(s, it) { return s + (it.file.volume / cfg.cm3PerHr) * it.file.qty; }, 0);
  var prodDays = Math.max(1, Math.ceil(hours / (HOURS_PER_DAY * (MACHINES[process] || 1))));
  var stdDays  = Math.max(STD_MIN_DAYS, prodDays + HANDLING_DAYS);

  var now = ptNow();
  var startsToday = isBizDay(now.date) && now.hour < CUTOFF_HOUR_PT;
  var start = startsToday ? now.date : nextBizDay(new Date(now.date.getTime() + 86400000));

  return {
    hours: +hours.toFixed(1), prodDays: prodDays, startsToday: startsToday, start: start,
    standard:  { days: stdDays,                           date: addBizDays(start, stdDays) },
    expedited: { days: Math.min(EXPEDITED_DAYS, stdDays), date: addBizDays(start, Math.min(EXPEDITED_DAYS, stdDays)),
                 review: prodDays > 1 },                  // too much print time for a guaranteed 2-day turn → confirm by hand
    large: stdDays > 5,                                   // beyond the "3-5 day" promise
  };
}

function renderHelpDecideQuote(eligible) {
  mqTrack('quote_viewed', { mq_process: S.process, mq_material: 'help-me-decide', mq_files: eligible.length, mq_value: 0, mq_currency: 'USD' });
  var fileList = eligible.map(function(f) {
    return '<div class="mq-fl">' +
      '<div><div class="mq-fl-name">' + esc(f.fileName) + '</div>' +
      '<div class="mq-fl-sub">' + f.volume + ' cm³ · qty ' + f.qty + '</div></div>' +
      '<div style="grid-column:2/-1"></div>' +
    '</div>';
  }).join('');

  var fileSummary = eligible.map(function(f) {
    return f.fileName + ' | ' + f.volume + ' cm³ | qty ' + f.qty;
  }).join('\n');

  document.getElementById('mq-quote-body').innerHTML =
    '<div class="mq-quote-meta"><strong>' + S.process + ' · Material: Team recommendation</strong></div>' +
    '<div class="mq-help-notice">' +
      '<strong>Our team will pick the right material</strong>' +
      'Share a bit about your application below and we\'ll recommend the best material for your needs, print settings, and budget — then follow up with a full quote within 1 business day.' +
    '</div>' +
    '<div class="mq-fl-header"><span>File</span><span></span><span></span><span></span></div>' +
    '<div id="mq-lines">' + fileList + '</div>' +
    '<div id="mq-form-body">' +
      '<div class="mq-contact-section">' +
        '<p class="mq-contact-heading">Where should we send your quote?</p>' +
        '<input class="mq-inp" id="mq-c-name"    type="text"  placeholder="Full name *"        autocomplete="name">' +
        '<input class="mq-inp" id="mq-c-email"   type="email" placeholder="Email address *"    autocomplete="email">' +
        '<input class="mq-inp" id="mq-c-phone"   type="tel"   placeholder="Phone number (optional)" autocomplete="tel">' +
        '<input class="mq-inp" id="mq-c-company" type="text"  placeholder="Company (optional)" autocomplete="organization">' +
        '<textarea class="mq-inp mq-note" id="mq-c-note" placeholder="Tell us about your application — intended use, environment, finish requirements, budget constraints…"></textarea>' +
      '</div>' +
    '</div>' +
    '<div class="mq-success" id="mq-success" style="display:none">' +
      '<div class="mq-success-icon">✅</div>' +
      '<h3>Request received!</h3>' +
      '<p>We\'ll review your files and follow up with a material recommendation and quote within 1 business day.</p>' +
    '</div>' +
    '<div class="mq-next-steps">' +
      '<p class="mq-next-steps-label">What happens next</p>' +
      '<div class="mq-next-step"><span class="mq-next-step-num">1</span><span class="mq-next-step-text">We review your files and application notes</span></div>' +
      '<div class="mq-next-step"><span class="mq-next-step-num">2</span><span class="mq-next-step-text">Our team recommends the best material for your needs and budget</span></div>' +
      '<div class="mq-next-step"><span class="mq-next-step-num">3</span><span class="mq-next-step-text">You receive a full quote within 1 business day</span></div>' +
    '</div>' +
    '<div id="mq-submit-err"></div>' +
    '<div class="mq-cta-wrap"><button class="mq-cta" id="mq-req-btn">Request Material Recommendation →</button></div>' +
    '<p class="mq-trust-line">🔒 Files are never shared · Response within 1 business day</p>' +
    '<p class="mq-footnote">If you don\'t hear from us, please check your spam or junk folder.</p>';

  document.getElementById('mq-req-btn').addEventListener('click', function() {
    var nameEl  = document.getElementById('mq-c-name');
    var emailEl = document.getElementById('mq-c-email');
    var errEl   = document.getElementById('mq-submit-err');
    var name    = nameEl.value.trim();
    var email   = emailEl.value.trim();
    var phone   = document.getElementById('mq-c-phone').value.trim();
    var company = document.getElementById('mq-c-company').value.trim();
    var note    = document.getElementById('mq-c-note').value.trim();

    nameEl.classList.remove('error'); emailEl.classList.remove('error');
    errEl.innerHTML = '';
    if (!name)  { nameEl.classList.add('error'); }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailEl.classList.add('error'); }
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mqTrack('submit_invalid', { mq_path: 'help-me-decide' });
      errEl.innerHTML = '<p class="mq-submit-err">Please fill in the required fields.</p>'; return;
    }

    var btn = document.getElementById('mq-req-btn');
    btn.disabled = true; btn.textContent = 'Submitting…';
    mqTrack('submit_attempt', { mq_path: 'help-me-decide' });

    var fd = new FormData();
    fd.append('name',     name);
    fd.append('email',    email);
    if (phone)   fd.append('phone',   phone);
    if (company) fd.append('company', company);
    fd.append('process',  S.process);
    fd.append('material', 'Team recommendation (to be determined)');
    fd.append('quote',    fileSummary);
    fd.append('parts_total', 'To be quoted');
    fd.append('lead_time',   'To be confirmed after material selection');
    if (note) fd.append('note', note);
    mqAttribution(fd);
    eligible.forEach(function(f) { if (f.originalFile) fd.append('attachment', f.originalFile, f.fileName); });

    fetch(FORMSPREE_URL, { method: 'POST', headers: { 'Accept': 'application/json' }, body: fd })
      .then(function(res) { return res.json().catch(function() { return {}; }).then(function(d) { return { ok: res.ok, data: d }; }); })
      .then(function(r) {
        if (r.ok) {
          document.getElementById('mq-form-body').style.display = 'none';
          document.getElementById('mq-req-btn').style.display   = 'none';
          var stkEl = document.getElementById('mq-sticky-total'); if (stkEl) stkEl.style.display = 'none';
          document.getElementById('mq-success').style.display   = '';
          mqTrack('submit_success', { mq_path: 'help-me-decide', mq_process: S.process, mq_files: eligible.length, mq_value: 0, mq_currency: 'USD' });
        } else {
          btn.disabled = false; btn.textContent = 'Request Material Recommendation →';
          mqTrack('submit_error', { mq_path: 'help-me-decide', mq_reason: 'server' });
          errEl.innerHTML = '<p class="mq-submit-err">Something went wrong. Please try again.</p>';
        }
      })
      .catch(function() {
        btn.disabled = false; btn.textContent = 'Request Material Recommendation →';
        mqTrack('submit_error', { mq_path: 'help-me-decide', mq_reason: 'network' });
        errEl.innerHTML = '<p class="mq-submit-err">Network error. Please try again.</p>';
      });
  });
}

function renderQuote() {
  var eligible = S.quote.eligible;

  // ── "Help me decide" path — no pricing, just file list + contact form ───────
  if (S.material === 'help-me-decide') {
    renderHelpDecideQuote(eligible);
    return;
  }

  S.requests = S.requests || [];
  eligible.forEach(function(f) { if (S.process !== 'FDM') f.inserts = 0; else f.inserts = f.inserts || 0; });
  var items = eligible.map(function(f) { return Object.assign({ file: f }, calcLine(f)); });
  S.quoteItems = items;

  function grandTotal() { return +items.reduce(function(s, it) { return s + it.lineTotal; }, 0).toFixed(2); }
  function filesSummary() {
    return items.map(function(it) {
      return it.file.fileName + ' | ' + it.file.volume + ' cm³ | qty ' + it.file.qty + ' | $' + fmt2(it.lineTotal) + (it.file.inserts > 0 ? ' | + ' + it.file.inserts + ' heat-set inserts/part (' + insSpec(it.file) + ')' : '');
    }).join('\n');
  }

  // Totals: parts + optional Expedited surcharge + flat shipping.
  // Minimum order: parts are raised to MIN_ORDER; Expedited is 35% of that raised figure.
  function minAdj()     { return +Math.max(0, MIN_ORDER - grandTotal()).toFixed(2); }
  function partsAdj()   { return +(grandTotal() + minAdj()).toFixed(2); }
  function insTotal()   { return items.reduce(function(s, it) { return s + (it.file.inserts || 0) * it.file.qty; }, 0); }
  function insCount(m)  { return items.reduce(function(s, it) { return s + (insMatKey(it.file) === m ? (it.file.inserts || 0) * it.file.qty : 0); }, 0); }
  function insertFee()  { return insTotal() > 0 ? +(insCount('brass') * INSERT_FEE + insCount('ss') * INSERT_FEE_SS + INSERT_SETUP).toFixed(2) : 0; }
  function insBreak()   {                                                          // "8 brass × $1.50 + 4 stainless × $3.00"
    var p = [], nb = insCount('brass'), ns = insCount('ss');
    if (nb) p.push(nb + ' brass × $' + fmt2(INSERT_FEE));
    if (ns) p.push(ns + ' stainless × $' + fmt2(INSERT_FEE_SS));
    return p.join(' + ');
  }
  function prodSub()    { return +(partsAdj() + insertFee()).toFixed(2); }          // parts (after minimum) + inserts; Expedited applies to all of it
  function reqLabels()  { return REQUEST_OPTS.filter(function(o) { return S.requests.indexOf(o.id) !== -1; }).map(function(o) { return o.label; }); }
  function insDetail()  { return items.filter(function(it) { return it.file.inserts > 0; }).map(function(it) { return it.file.fileName + ': ' + it.file.inserts + '/part × ' + it.file.qty + ' — ' + insSpec(it.file); }).join('; '); }
  function rushFee()    { return S.speed === 'expedited' ? +(prodSub() * RUSH_PCT).toFixed(2) : 0; }
  function ship()       { return shippingQuote(items, S.process, S.material, S.infill, grandTotal(), S.shipMethod, S.zip); }
  function shipAmt()    { return ship().amount || 0; }
  function orderTotal() { return +(prodSub() + rushFee() + shipAmt()).toFixed(2); }
  function est()        { return deliveryEstimate(items, S.process); }
  function shipByText() {
    var e = est(), t = e[S.speed];
    return fmtDay(t.date) + (S.speed === 'expedited' && t.review ? ' (confirmed at review)' : '') + (e.large && S.speed === 'standard' ? ' (large order — confirmed at review)' : '');
  }
  function refreshTotals() {
    var e = est(), fee = rushFee(), sh = ship(), adj = minAdj();
    document.getElementById('mq-grand').textContent = '$' + fmt2(grandTotal());
    var ar = document.getElementById('mq-adj-row');
    if (ar) { ar.style.display = adj > 0 ? '' : 'none'; document.getElementById('mq-adj-fee').textContent = '$' + fmt2(adj); }
    // shipping line + cards
    var sl = document.getElementById('mq-ship-label'), sv = document.getElementById('mq-ship-val');
    if (sl) sl.textContent = sh.label;
    if (sv) sv.textContent = sh.review ? 'Quoted at review' : (sh.free ? 'FREE' : '$' + fmt2(sh.amount));
    var shipPrice = document.getElementById('mq-ship-price-ship');
    if (shipPrice) {
      var base = shippingQuote(items, S.process, S.material, S.infill, grandTotal(), 'ship', '');
      shipPrice.textContent = base.review ? 'Oversize — quoted at review' : (base.free ? 'FREE · ' + base.tier + ' package' : '$' + fmt2(base.amount) + ' · ' + base.tier + ' package');
    }
    var sn = document.getElementById('mq-ship-note');
    if (sn) sn.textContent = sh.review ? 'This order is oversize or heavy, so we\'ll confirm the exact shipping cost before you pay anything.'
      : S.shipMethod === 'local' ? 'Hand-delivered by our team inside our local delivery area. Flat fee, no surprises.'
      : 'Flat-rate shipping anywhere in the continental U.S.; the price shown is the price you pay. ' + TRANSIT_TEXT;
    var nudge = document.getElementById('mq-ship-nudge');
    if (nudge) {
      var b2 = shippingQuote(items, S.process, S.material, S.infill, grandTotal(), 'ship', '');
      nudge.textContent = (S.shipMethod === 'ship' && b2.awayFromFree > 0 && b2.awayFromFree <= 100)
        ? 'Add $' + Math.ceil(b2.awayFromFree) + ' more to your order for free shipping.' : (b2.free && S.shipMethod === 'ship' ? 'Free shipping applied (orders over $' + FREE_SHIP_OVER + ').' : '');
    }
    var ot0 = document.getElementById('mq-order-total-label');
    if (ot0) ot0.textContent = sh.review ? 'Order Total (before shipping)' : 'Order Total';
    var ir = document.getElementById('mq-ins-row');
    if (ir) {
      var ifee = insertFee();
      ir.style.display = ifee > 0 ? '' : 'none';
      document.getElementById('mq-ins-fee').textContent = '$' + fmt2(ifee);
      document.getElementById('mq-ins-desc').textContent = '(' + insBreak() + ' + $' + fmt2(INSERT_SETUP) + ' setup)';
    }
    var rr = document.getElementById('mq-rush-row');
    if (rr) { rr.style.display = fee > 0 ? '' : 'none'; document.getElementById('mq-rush-fee').textContent = '$' + fmt2(fee); }
    var ot = document.getElementById('mq-order-total');
    if (ot) ot.textContent = '$' + fmt2(orderTotal());
    var sa = document.getElementById('mq-sticky-amt'); if (sa) sa.textContent = '$' + fmt2(orderTotal());
    var sl = document.getElementById('mq-sticky-label'); if (sl) sl.textContent = ship().review ? 'Total (before shipping)' : 'Order total';
    // speed cards
    var sd = document.getElementById('mq-speed-date-standard'), ed = document.getElementById('mq-speed-date-expedited');
    // Review cases are shown as targets, not promises.
    if (sd) sd.textContent = (e.large ? 'Estimated ' : 'Ships by ') + fmtDay(e.standard.date) + (e.large ? '*' : '');
    if (ed) ed.textContent = (e.expedited.review ? 'Target ' : 'Ships by ') + fmtDay(e.expedited.date) + (e.expedited.review ? '*' : '');
    var ep = document.getElementById('mq-speed-price-expedited');
    if (ep) ep.textContent = '+$' + fmt2(prodSub() * RUSH_PCT) + ' (+' + Math.round(RUSH_PCT * 100) + '%)';
    var note = document.getElementById('mq-speed-note');
    if (note) {
      var msg = e.startsToday ? 'Order before 12:00 PM PT today and production starts today.'
                              : 'Production starts ' + fmtLong(e.start) + ' for orders placed now (cutoff 12:00 PM PT).';
      if (e.large || e.expedited.review) msg += ' *Date confirmed by an engineer at review — large orders may take longer.';
      note.textContent = msg;
    }
  }

  mqTrack('quote_viewed', {
    mq_speed: S.speed,
    mq_process: S.process, mq_material: S.material, mq_files: items.length,
    mq_qty_total: items.reduce(function(s, it) { return s + it.file.qty; }, 0),
    mq_value: grandTotal(), mq_currency: 'USD',
  });

  document.getElementById('mq-quote-body').innerHTML =
    '<div class="mq-quote-meta"><strong id="mq-meta-txt">' + S.process + ' · ' + S.materialLabel + (S.process === 'FDM' ? ' · ' + S.infill + '% infill' : '') + '</strong></div>' +
    (S.process === 'FDM' ?
      '<div class="mq-infill-bar">' +
        '<span class="mq-infill-label">Infill density</span>' +
        INFILL_OPTS.map(function(o) {
          return '<button class="mq-infill-opt' + (o.pct === S.infill ? ' active' : '') + '" data-pct="' + o.pct + '" title="' + esc(o.hint) + '">' +
            '<strong>' + o.pct + '%</strong> ' + o.label +
          '</button>';
        }).join('') +
      '</div>'
    : '') +
    '<div class="mq-fl-header"><span>File</span><span>Unit price</span><span>Qty</span><span>Total</span></div>' +
    '<div id="mq-lines">' + items.map(function(it, i) {
      var fileSave = it.pct > 0 ? +((it.base - it.unit) * it.file.qty).toFixed(2) : 0;
      return '<div class="mq-fl" data-idx="' + i + '">' +
        '<div><div class="mq-fl-name">' + esc(it.file.fileName) + '</div>' +
        '<div class="mq-fl-sub">' + it.file.volume + ' cm³</div>' +
        (it.pct > 0 ? '<div class="mq-fl-filesave">−' + it.pct + '% · saving $' + fmt2(fileSave) + '</div>' : '<div class="mq-fl-filesave"></div>') +
        '</div>' +
        '<div class="mq-fl-vol">$' + fmt2(it.unit) + ' / ea</div>' +
        '<div class="mq-fl-qty"><div class="mq-stepper"><button class="mq-dec">−</button>' +
        '<input type="number" min="1" value="' + it.file.qty + '" class="mq-qty-inp">' +
        '<button class="mq-inc">+</button></div>' +
        (it.pct > 0 ? '<span class="mq-badge">−' + it.pct + '%</span>' : '') + '</div>' +
        '<div class="mq-fl-price mq-line-total">$' + fmt2(it.lineTotal) + '</div>' +
      '</div>';
    }).join('') + '</div>' +

    /* ── Volume discount tier bar ── */
    (function() {
      return '<div class="mq-discount-bar" id="mq-discount-bar">' +
        '<span class="mq-discount-bar-label">Volume discounts</span>' +
        QTY_BREAKS.filter(function(t) { return t.pct > 0; }).map(function(t) {
          var range  = t.max ? t.min + '–' + t.max : t.min + '+';
          var active = items.some(function(it) { return it.file.qty >= t.min && (t.max === null || it.file.qty <= t.max); });
          var tierSave = active ? items.reduce(function(s, it) { return s + (it.base - it.unit) * it.qty; }, 0) : 0;
          return '<span class="mq-discount-tier' + (active ? ' active' : '') + '"' +
            ' data-min="' + t.min + '" data-max="' + (t.max || '') + '" data-pct="' + t.pct + '">' +
            range + ' units · ' + t.pct + '% off' +
            '</span>';
        }).join('') +
      '</div>';
    })() +

    /* ── Heat-set inserts (FDM): one count per part, per file ── */
    (S.process === 'FDM' ?
      '<div class="mq-inserts" id="mq-inserts">' +
        '<p class="mq-speed-label">Heat-set inserts <em>$' + fmt2(INSERT_FEE) + ' brass · $' + fmt2(INSERT_FEE_SS) + ' stainless each, + $' + fmt2(INSERT_SETUP) + ' setup per order</em>' +
          '<button type="button" class="mq-tip-btn" id="mq-ins-tip-btn" aria-expanded="false" aria-controls="mq-ins-tip" aria-label="What are heat-set inserts?">?</button></p>' +
        '<p class="mq-tip-text" id="mq-ins-tip" role="note" hidden>Plastic threads wear out after a few uses. A heat-set insert is a threaded brass fitting melted into the part, so a screw or bolt can go in and out many times without stripping.</p>' +
        '<p class="mq-inserts-help">Threaded inserts (brass or stainless steel) installed by us. Enter how many <strong>each part</strong> needs (leave at 0 for none), then pick the material, metric thread size, and length. Not sure? Choose <strong>Not sure</strong> and we\'ll help you pick at review.</p>' +
        items.map(function(it, i) {
          return '<div class="mq-insrow" data-idx="' + i + '">' +
            '<span class="mq-insrow-name">' + esc(it.file.fileName) + '</span>' +
            '<label class="mq-insrow-lab">Inserts per part</label>' +
            '<div class="mq-stepper mq-ins-stepper"><button type="button" class="mq-ins-dec" aria-label="Fewer inserts per part">−</button>' +
            '<input type="number" min="0" max="' + INSERT_MAX + '" value="' + (it.file.inserts || 0) + '" class="mq-ins-inp" aria-label="Heat-set inserts per part for ' + esc(it.file.fileName) + '">' +
            '<button type="button" class="mq-ins-inc" aria-label="More inserts per part">+</button></div>' +
            '<span class="mq-ins-sum"></span>' +
            '<div class="mq-ins-spec"' + ((it.file.inserts || 0) > 0 ? '' : ' hidden') + '>' +
              '<label class="mq-ins-field"><span class="mq-insrow-lab">Material</span>' +
                '<select class="mq-select mq-ins-mat" aria-label="Insert material for ' + esc(it.file.fileName) + '">' +
                  Object.keys(INSERT_MATS).map(function(k) { return '<option value="' + k + '"' + (it.file.insertMat !== INSERT_UNSURE && insMatKey(it.file) === k ? ' selected' : '') + '>' + INSERT_MATS[k].label + ' ($' + fmt2(INSERT_MATS[k].fee) + ')</option>'; }).join('') +
                  '<option value="' + INSERT_UNSURE + '"' + (it.file.insertMat === INSERT_UNSURE ? ' selected' : '') + '>Not sure — help me choose</option>' +
                '</select></label>' +
              '<label class="mq-ins-field"><span class="mq-insrow-lab">Thread size</span>' +
                '<select class="mq-select mq-ins-size" aria-label="Insert thread size for ' + esc(it.file.fileName) + '">' +
                  '<option value=""' + (it.file.insertSize ? '' : ' selected') + ' disabled>Select size</option>' +
                  INSERT_SIZES.map(function(sz) { return '<option value="' + sz + '"' + (it.file.insertSize === sz ? ' selected' : '') + '>' + sz + '</option>'; }).join('') +
                  '<option value="' + INSERT_UNSURE + '"' + (it.file.insertSize === INSERT_UNSURE ? ' selected' : '') + '>Not sure — help me choose</option>' +
                '</select></label>' +
              '<label class="mq-ins-field"><span class="mq-insrow-lab">Length</span>' +
                '<select class="mq-select mq-ins-len" aria-label="Insert length for ' + esc(it.file.fileName) + '"></select></label>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>'
    : '') +

    /* ── Other requirements (not priced online) ── */
    '<details class="mq-reqopts" id="mq-reqopts"' + (S.requests.length ? ' open' : '') + '>' +
      '<summary>Need an inspection report, tight tolerances or a color match? <em>quoted at review</em></summary>' +
      '<p class="mq-reqopts-help">These aren\'t priced instantly. Tick what you need and we\'ll confirm the price before anything is charged.</p>' +
      REQUEST_OPTS.map(function(o) {
        return '<label class="mq-reqopt"><input type="checkbox" data-req="' + o.id + '"' + (S.requests.indexOf(o.id) !== -1 ? ' checked' : '') + '> <span>' + esc(o.label) + '</span></label>';
      }).join('') +
    '</details>' +

    /* ── Delivery speed ── */
    '<div class="mq-speed" id="mq-speed" role="radiogroup" aria-label="Delivery speed">' +
      '<p class="mq-speed-label">Delivery speed</p>' +
      '<div class="mq-speed-grid">' +
        '<button type="button" class="mq-speed-opt' + (S.speed === 'standard' ? ' active' : '') + '" role="radio" aria-checked="' + (S.speed === 'standard') + '" data-speed="standard">' +
          '<span class="mq-speed-name">Standard</span>' +
          '<span class="mq-speed-date" id="mq-speed-date-standard"></span>' +
          '<span class="mq-speed-price">Included</span>' +
        '</button>' +
        '<button type="button" class="mq-speed-opt' + (S.speed === 'expedited' ? ' active' : '') + '" role="radio" aria-checked="' + (S.speed === 'expedited') + '" data-speed="expedited">' +
          '<span class="mq-speed-name">Expedited <em>⚡</em></span>' +
          '<span class="mq-speed-date" id="mq-speed-date-expedited"></span>' +
          '<span class="mq-speed-price" id="mq-speed-price-expedited"></span>' +
        '</button>' +
      '</div>' +
      '<p class="mq-speed-note" id="mq-speed-note"></p>' +
    '</div>' +

    /* ── Shipping / local delivery ── */
    '<div class="mq-speed mq-ship" id="mq-ship" role="radiogroup" aria-label="How should we get your parts to you?">' +
      '<p class="mq-speed-label">Get your parts</p>' +
      '<div class="mq-speed-grid">' +
        '<button type="button" class="mq-speed-opt' + (S.shipMethod === 'ship' ? ' active' : '') + '" role="radio" aria-checked="' + (S.shipMethod === 'ship') + '" data-ship="ship">' +
          '<span class="mq-speed-name">Ship to me</span>' +
          '<span class="mq-speed-date">USPS / UPS, tracked</span>' +
          '<span class="mq-speed-price" id="mq-ship-price-ship"></span>' +
        '</button>' +
        '<button type="button" class="mq-speed-opt' + (S.shipMethod === 'local' ? ' active' : '') + '" role="radio" aria-checked="' + (S.shipMethod === 'local') + '" data-ship="local">' +
          '<span class="mq-speed-name">Local delivery</span>' +
          '<span class="mq-speed-date">Hand-delivered by our team</span>' +
          '<span class="mq-speed-price">$' + fmt2(LOCAL_FEE) + ' · Orange County area</span>' +
        '</button>' +
      '</div>' +
      '<div class="mq-zip-row" id="mq-zip-row" style="display:' + (S.shipMethod === 'local' ? 'flex' : 'none') + '">' +
        '<label for="mq-zip">Delivery ZIP code</label>' +
        '<input class="mq-inp mq-zip-inp" id="mq-zip" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="e.g. 92821" value="' + esc(S.zip) + '">' +
        '<span class="mq-zip-msg" id="mq-zip-msg" role="status"></span>' +
      '</div>' +
      '<p class="mq-speed-note" id="mq-ship-note"></p>' +
      '<p class="mq-speed-note" id="mq-ship-nudge"></p>' +
    '</div>' +

    '<div class="mq-grand-row mq-parts-subtotal-row"><span>Parts Subtotal</span><span id="mq-grand">$' + fmt2(grandTotal()) + '</span></div>' +
    '<div class="mq-shipping-row" id="mq-adj-row" style="display:none"><span>Small-order adjustment <em class="mq-minfo" title="Orders under $' + MIN_ORDER + ' are billed at the $' + MIN_ORDER + ' order minimum.">(minimum $' + MIN_ORDER + ')</em></span><span id="mq-adj-fee"></span></div>' +
    '<div class="mq-shipping-row" id="mq-ins-row" style="display:none"><span>Heat-set inserts <em class="mq-minfo" id="mq-ins-desc"></em></span><span id="mq-ins-fee"></span></div>' +
    '<div class="mq-shipping-row mq-rush-row" id="mq-rush-row" style="display:none"><span>Expedited (+' + Math.round(RUSH_PCT * 100) + '%)</span><span id="mq-rush-fee"></span></div>' +
    '<div class="mq-shipping-row"><span id="mq-ship-label">Shipping</span><span id="mq-ship-val"></span></div>' +
    '<div class="mq-grand-row mq-order-total-row"><span id="mq-order-total-label">Order Total</span><span id="mq-order-total">$' + fmt2(orderTotal()) + '</span></div>' +

    /* ── Form body — hidden as a unit on success ── */
    '<div id="mq-form-body">' +

      /* ── Contact details ── */
      '<div class="mq-contact-section">' +
        '<p class="mq-contact-heading">Where should we send your quote?</p>' +
        '<input class="mq-inp" id="mq-c-name"    type="text"  placeholder="Full name *"        autocomplete="name">' +
        '<input class="mq-inp" id="mq-c-email"   type="email" placeholder="Email address *"    autocomplete="email">' +
        '<input class="mq-inp" id="mq-c-phone"   type="tel"   placeholder="Phone number (optional)" autocomplete="tel">' +
        '<input class="mq-inp" id="mq-c-company" type="text"  placeholder="Company (optional)" autocomplete="organization">' +
        '<textarea class="mq-inp mq-note" id="mq-c-note" placeholder="Any details we should know? (print orientation, intended use, finish requirements…)"></textarea>' +
      '</div>' +

    '</div>' + /* /mq-form-body */

    '<div class="mq-success" id="mq-success" style="display:none">' +
      '<div class="mq-success-icon">✅</div>' +
      '<h3>Quote request received!</h3>' +
      '<p>We\'ll review your files and follow up within one business day.</p>' +
    '</div>' +
    '<div id="mq-submit-err"></div>' +
    '<button class="mq-cta" id="mq-req-btn" style="width:100%">' + SUBMIT_LABEL + '</button>' +
    '<p class="mq-trust-line">🔒 Your files are never shared · Made in Orange County, no outsourcing</p>' +

    /* ── Not ready? Email me this quote (email only, no files uploaded) ── */
    '<div class="mq-save" id="mq-save">' +
      '<button type="button" class="mq-save-toggle" id="mq-save-toggle" aria-expanded="false" aria-controls="mq-save-panel">Not ready? Email me this quote</button>' +
      '<div class="mq-save-panel" id="mq-save-panel" style="display:none">' +
        '<p class="mq-save-help">We\'ll email you this quote summary so you can come back to it. Your files stay on your device — nothing is uploaded until you submit for review.</p>' +
        '<div class="mq-save-row">' +
          '<input class="mq-inp" id="mq-save-email" type="email" placeholder="Email address" autocomplete="email" aria-label="Email address for your quote">' +
          '<button type="button" class="mq-save-btn" id="mq-save-btn">Send</button>' +
        '</div>' +
        '<div class="mq-save-msg" id="mq-save-msg" role="status" aria-live="polite"></div>' +
      '</div>' +
    '</div>' +
    '<p class="mq-footnote">Prices based on current material rates · Estimates typically valid for 30 days</p>' +
    '<p class="mq-footnote">If you don\'t hear from us, please check your spam or junk folder.</p>' +

    /* ── Sticky total (phones only; CSS hides it elsewhere). Must sit at the END of the tall quote body so it can stick while scrolling. ── */
    '<div class="mq-sticky-total" id="mq-sticky-total">' +
      '<div class="mq-sticky-amt"><span id="mq-sticky-label">Order total</span><strong id="mq-sticky-amt">$' + fmt2(orderTotal()) + '</strong></div>' +
      '<button type="button" class="mq-sticky-btn" id="mq-sticky-go">Review &amp; submit ↓</button>' +
    '</div>';

  // ── Remember contact details while navigating between steps (memory only) ───
  ['name', 'email', 'phone', 'company', 'note'].forEach(function(k) {
    var el = document.getElementById('mq-c-' + k);
    if (!el) return;
    if (S.contact[k]) el.value = S.contact[k];
    el.addEventListener('input', function() { S.contact[k] = el.value; });
  });

  // ── Heat-set insert explainer ────────────────────────────────────────────────
  var tipBtn = document.getElementById('mq-ins-tip-btn'), tipTxt = document.getElementById('mq-ins-tip');
  if (tipBtn && tipTxt) tipBtn.addEventListener('click', function() {
    var open = tipTxt.hidden;
    tipTxt.hidden = !open;
    tipBtn.setAttribute('aria-expanded', String(open));
  });

  // ── Sticky order-total bar (phones): shown only while the real total and the submit button are off-screen ──
  var stk = document.getElementById('mq-sticky-total'), stkGo = document.getElementById('mq-sticky-go');
  if (stk && stkGo) {
    stkGo.addEventListener('click', function() {
      var b = document.getElementById('mq-req-btn');
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (b) b.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
    });
    if ('IntersectionObserver' in window) {
      var seen = {};
      var io = new IntersectionObserver(function(entries) {
        entries.forEach(function(en) { seen[en.target.id] = en.isIntersecting; });
        stk.classList.toggle('mq-sticky-show', !(seen['mq-order-total-label'] || seen['mq-req-btn']));
      }, { root: document.querySelector('.mq-body'), threshold: 0 });
      ['mq-order-total-label', 'mq-req-btn'].forEach(function(id) { var t = document.getElementById(id); if (t) io.observe(t); });
    }
  }

  // ── Qty changes in quote line items ──────────────────────────────────────────
  document.getElementById('mq-lines').addEventListener('click', function(e) {
    var row = e.target.closest('.mq-fl');
    if (!row) return;
    var idx = +row.dataset.idx, inp = row.querySelector('.mq-qty-inp');
    if (e.target.classList.contains('mq-dec')) applyQuoteQty(idx, +inp.value - 1, items);
    if (e.target.classList.contains('mq-inc')) applyQuoteQty(idx, +inp.value + 1, items);
  });
  document.getElementById('mq-lines').addEventListener('change', function(e) {
    if (e.target.classList.contains('mq-qty-inp')) {
      var row = e.target.closest('.mq-fl');
      if (row) applyQuoteQty(+row.dataset.idx, +e.target.value, items);
    }
  });

  // ── Heat-set inserts (per file, per part) + request-only options ─────────────
  function fillLen(idx) {                                                          // rebuild Length options for size + material
    var f = items[idx].file, row = document.querySelector('#mq-inserts .mq-insrow[data-idx="' + idx + '"]');
    var sel = row && row.querySelector('.mq-ins-len'); if (!sel) return;
    var opts = insLenOpts(f), sizeKnown = f.insertSize && f.insertSize !== INSERT_UNSURE;
    if (f.insertLen && f.insertLen !== INSERT_UNSURE && opts.indexOf(+f.insertLen) === -1) f.insertLen = '';   // no longer offered
    sel.innerHTML =
      '<option value="" disabled' + (f.insertLen ? '' : ' selected') + '>' + (sizeKnown ? 'Select length' : 'Pick a size first') + '</option>' +
      opts.map(function(v) { return '<option value="' + v + '"' + (+f.insertLen === v ? ' selected' : '') + '>' + insLenName(f, v) + '</option>'; }).join('') +
      '<option value="' + INSERT_UNSURE + '"' + (f.insertLen === INSERT_UNSURE ? ' selected' : '') + '>Not sure — help me choose</option>';
  }
  function updInsRow(idx) {
    var it = items[idx], row = document.querySelector('#mq-inserts .mq-insrow[data-idx="' + idx + '"]');
    if (!row) return;
    var inp = row.querySelector('.mq-ins-inp'), sum = row.querySelector('.mq-ins-sum'), spec = row.querySelector('.mq-ins-spec');
    if (!inp || !sum) return;
    inp.value = it.file.inserts || 0;
    if (spec) spec.hidden = !((it.file.inserts || 0) > 0);
    var n = (it.file.inserts || 0) * it.file.qty;
    sum.textContent = n > 0 ? n + ' total · $' + fmt2(n * insRate(it.file)) : '';
    fillLen(idx);
  }
  function setInserts(idx, val) {
    val = Math.min(INSERT_MAX, Math.max(0, parseInt(val) || 0));
    items[idx].file.inserts = val;
    updInsRow(idx); refreshTotals();
    mqTrack('inserts_changed', { mq_inserts_total: insTotal(), mq_insert_fee: insertFee(), mq_currency: 'USD' });
  }
  items.forEach(function(it, i) { updInsRow(i); });
  var insBox = document.getElementById('mq-inserts');
  if (insBox) {
    insBox.addEventListener('click', function(e) {
      var row = e.target.closest('.mq-insrow'); if (!row) return;
      var idx = +row.dataset.idx, inp = row.querySelector('.mq-ins-inp');
      if (e.target.classList.contains('mq-ins-dec')) setInserts(idx, +inp.value - 1);
      if (e.target.classList.contains('mq-ins-inc')) setInserts(idx, +inp.value + 1);
    });
    insBox.addEventListener('change', function(e) {
      if (e.target.classList.contains('mq-ins-inp')) { var row = e.target.closest('.mq-insrow'); if (row) setInserts(+row.dataset.idx, +e.target.value); }
      var srow = e.target.closest('.mq-insrow'); if (!srow) return;
      var sidx = +srow.dataset.idx, sf = items[sidx].file;
      if (e.target.classList.contains('mq-ins-size')) { sf.insertSize = e.target.value; fillLen(sidx); mqTrack('insert_size_changed', { mq_insert_size: e.target.value }); }
      if (e.target.classList.contains('mq-ins-len'))  { sf.insertLen  = e.target.value; mqTrack('insert_length_changed', { mq_insert_length: e.target.value }); }
      if (e.target.classList.contains('mq-ins-mat'))  {
        sf.insertMat = e.target.value; updInsRow(sidx); refreshTotals();
        mqTrack('insert_material_changed', { mq_insert_material: e.target.value, mq_insert_fee: insertFee(), mq_currency: 'USD' });
      }
    });
  }
  document.getElementById('mq-reqopts').addEventListener('change', function(e) {
    var id = e.target && e.target.getAttribute && e.target.getAttribute('data-req'); if (!id) return;
    var i = S.requests.indexOf(id);
    if (e.target.checked && i === -1) S.requests.push(id);
    if (!e.target.checked && i !== -1) S.requests.splice(i, 1);
    mqTrack('request_option', { mq_option: id, mq_on: e.target.checked, mq_requests: S.requests.slice().sort().join(',') });
  });

  // ── Shipping method + local ZIP ───────────────────────────────────────────────
  function zipMsg() {
    var m = document.getElementById('mq-zip-msg'); if (!m) return;
    var z = S.zip;
    m.className = 'mq-zip-msg';
    if (S.shipMethod !== 'local' || z.length < 5) { m.textContent = ''; return; }
    if (zipIsLocal(z)) { m.textContent = '✓ We deliver to ' + z; m.classList.add('ok'); }
    else { m.textContent = 'Sorry, ' + z + ' is outside our local delivery area — shipping applies instead.'; m.classList.add('bad'); }
  }
  document.getElementById('mq-ship').addEventListener('click', function(e) {
    var btn = e.target.closest('.mq-speed-opt');
    if (!btn || btn.dataset.ship === S.shipMethod) return;
    S.shipMethod = btn.dataset.ship;
    document.querySelectorAll('#mq-ship .mq-speed-opt').forEach(function(b) {
      var on = b === btn; b.classList.toggle('active', on); b.setAttribute('aria-checked', on);
    });
    document.getElementById('mq-zip-row').style.display = S.shipMethod === 'local' ? 'flex' : 'none';
    if (S.shipMethod === 'local') document.getElementById('mq-zip').focus();
    zipMsg(); refreshTotals();
    var sh = ship();
    mqTrack('ship_selected', { mq_ship_method: S.shipMethod, mq_ship_tier: sh.tier, mq_ship_free: sh.free, mq_ship_review: sh.review, mq_zip_ok: S.shipMethod === 'local' ? zipIsLocal(S.zip) : null });
  });
  document.getElementById('mq-zip').addEventListener('input', function(e) {
    var z = e.target.value.replace(/\D/g, '').slice(0, 5);
    e.target.value = z; S.zip = z;
    zipMsg(); refreshTotals();
    if (z.length === 5) mqTrack('zip_checked', { mq_zip_ok: zipIsLocal(z) });          // result only — never the ZIP itself
  });

  // ── Delivery speed picker ─────────────────────────────────────────────────────
  document.getElementById('mq-speed').addEventListener('click', function(e) {
    var btn = e.target.closest('.mq-speed-opt');
    if (!btn || btn.dataset.speed === S.speed) return;
    S.speed = btn.dataset.speed;
    document.querySelectorAll('#mq-speed .mq-speed-opt').forEach(function(b) {   // scoped: must not touch the shipping cards
      var on = b === btn; b.classList.toggle('active', on); b.setAttribute('aria-checked', on);
    });
    refreshTotals();
    mqTrack('speed_selected', { mq_speed: S.speed, mq_rush_fee: rushFee(), mq_needs_review: est().expedited.review, mq_value: grandTotal(), mq_currency: 'USD' });
  });
  zipMsg(); refreshTotals();

  // ── Infill density selector ───────────────────────────────────────────────────
  if (S.process === 'FDM') {
    document.querySelector('.mq-infill-bar').addEventListener('click', function(e) {
      var btn = e.target.closest('.mq-infill-opt');
      if (!btn) return;
      S.infill = +btn.dataset.pct;
      mqTrack('infill_changed', { mq_infill: S.infill });
      document.querySelectorAll('.mq-infill-opt').forEach(function(b) { b.classList.toggle('active', b === btn); });
      items.forEach(function(it, i) {
        var fresh = calcLine(it.file);
        it.base = fresh.base; it.unit = fresh.unit; it.pct = fresh.pct; it.lineTotal = fresh.lineTotal;
        var row = document.querySelector('#mq-lines .mq-fl[data-idx="' + i + '"]');
        row.querySelector('.mq-fl-vol').textContent = '$' + fmt2(it.unit) + ' / ea';
        row.querySelector('.mq-line-total').textContent = '$' + fmt2(it.lineTotal);
        var saveEl = row.querySelector('.mq-fl-filesave');
        if (saveEl) saveEl.textContent = it.pct > 0 ? '−' + it.pct + '% · saving $' + fmt2((it.base - it.unit) * it.file.qty) : '';
        var badge = row.querySelector('.mq-badge');
        if (it.pct > 0) {
          if (!badge) { badge = document.createElement('span'); badge.className = 'mq-badge'; row.querySelector('.mq-fl-qty').appendChild(badge); }
          badge.textContent = '−' + it.pct + '%';
        } else if (badge) { badge.remove(); }
      });
      refreshTotals();
      var metaTxt = document.getElementById('mq-meta-txt');
      if (metaTxt) metaTxt.textContent = S.process + ' · ' + S.materialLabel + ' · ' + S.infill + '% infill';
      renderDiscountBar(items);
    });
  }

  // ── Email me this quote ───────────────────────────────────────────────────────
  (function() {
    var toggle = document.getElementById('mq-save-toggle'), panel = document.getElementById('mq-save-panel');
    var emailEl = document.getElementById('mq-save-email'), btn = document.getElementById('mq-save-btn'), msg = document.getElementById('mq-save-msg');
    function say(text, cls) { msg.textContent = text; msg.className = 'mq-save-msg' + (cls ? ' ' + cls : ''); }

    toggle.addEventListener('click', function() {
      var open = panel.style.display === 'none';
      panel.style.display = open ? '' : 'none';
      toggle.setAttribute('aria-expanded', open);
      if (open) {
        var main = document.getElementById('mq-c-email');                  // reuse what they already typed
        if (main && main.value.trim() && !emailEl.value) emailEl.value = main.value.trim();
        emailEl.focus();
        mqTrack('save_open');
      }
    });

    btn.addEventListener('click', function() {
      var email = emailEl.value.trim();
      emailEl.classList.remove('error'); say('');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailEl.classList.add('error'); say('Please enter a valid email address.', 'bad');
        mqTrack('save_invalid'); return;
      }
      btn.disabled = true; btn.textContent = 'Sending…';
      mqTrack('save_attempt', { mq_value: grandTotal(), mq_currency: 'USD' });

      var sh = ship(), fd = new FormData();
      fd.append('_subject', 'Saved quote (email only, NOT submitted) — $' + fmt2(orderTotal()));
      fd.append('type',     'SAVED QUOTE — customer asked for a copy; files NOT uploaded; no review requested');
      fd.append('email',    email);
      fd.append('process',  S.process);
      fd.append('material', S.materialLabel);
      if (S.process === 'FDM') fd.append('infill', S.infill + '%');
      fd.append('quote',    filesSummary());
      fd.append('parts_subtotal', '$' + fmt2(grandTotal()));
      if (minAdj() > 0)  fd.append('small_order_adjustment', '$' + fmt2(minAdj()));
      if (insertFee() > 0) {
        fd.append('heat_set_inserts', '$' + fmt2(insertFee()) + ' (' + insBreak() + ' + $' + fmt2(INSERT_SETUP) + ' setup)');
        fd.append('insert_details', insDetail());
      }
      if (rushFee() > 0) fd.append('expedited_fee', '$' + fmt2(rushFee()));
      if (S.requests.length) fd.append('special_requests', reqLabels().join('; ') + ' (priced at review — not in total)');
      fd.append('delivery_speed',  S.speed === 'expedited' ? 'EXPEDITED (+' + Math.round(RUSH_PCT * 100) + '%)' : 'Standard');
      fd.append('ship_by',         shipByText());
      fd.append('delivery_method', sh.method === 'local' ? 'Local delivery requested' : 'Ship — ' + sh.tier + ' package');
      fd.append('shipping',        sh.review ? 'QUOTE AT REVIEW (oversize)' : (sh.free ? '$0.00 (free over $' + FREE_SHIP_OVER + ')' : '$' + fmt2(shipAmt())));
      fd.append('order_total',     '$' + fmt2(orderTotal()) + (sh.review ? ' (BEFORE shipping)' : ''));
      mqAttribution(fd);

      fetch(FORMSPREE_SAVE_URL, { method: 'POST', headers: { 'Accept': 'application/json' }, body: fd })
        .then(function(res) { return res.json().catch(function() { return {}; }).then(function(d) { return { ok: res.ok, data: d }; }); })
        .then(function(r) {
          if (r.ok) {
            say('✓ Sent — check your inbox (and spam folder).', 'ok');
            btn.textContent = 'Sent';                                    // stays disabled: one send per click-through
            emailEl.disabled = true;
            mqTrack('save_success', { mq_value: grandTotal(), mq_order_total: orderTotal(), mq_speed: S.speed, mq_currency: 'USD' });
          } else {
            btn.disabled = false; btn.textContent = 'Send';
            say('Something went wrong. Please try again, or use “Submit for Review”.', 'bad');
            mqTrack('save_error', { mq_reason: 'server' });
          }
        })
        .catch(function() {
          btn.disabled = false; btn.textContent = 'Send';
          say('Network error. Please try again.', 'bad');
          mqTrack('save_error', { mq_reason: 'network' });
        });
    });
  })();

  // ── Quote form submission ─────────────────────────────────────────────────────
  document.getElementById('mq-req-btn').addEventListener('click', function() {
    var nameEl    = document.getElementById('mq-c-name');
    var emailEl   = document.getElementById('mq-c-email');
    var companyEl = document.getElementById('mq-c-company');
    var errEl     = document.getElementById('mq-submit-err');
    var name    = nameEl.value.trim();
    var email   = emailEl.value.trim();
    var phone   = document.getElementById('mq-c-phone').value.trim();
    var company = companyEl.value.trim();
    var note    = document.getElementById('mq-c-note').value.trim();

    nameEl.classList.remove('error'); emailEl.classList.remove('error');
    errEl.innerHTML = '';
    var valid = true;
    if (!name)  { nameEl.classList.add('error');  valid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailEl.classList.add('error'); valid = false; }
    if (S.shipMethod === 'local' && !zipIsLocal(S.zip)) {
      mqTrack('submit_invalid', { mq_path: 'priced', mq_reason: 'zip' });
      errEl.innerHTML = '<p class="mq-submit-err">Enter a ZIP code inside our local delivery area, or choose “Ship to me”.</p>';
      var zEl = document.getElementById('mq-zip'); if (zEl) zEl.focus();
      return;
    }
    if (!valid) { mqTrack('submit_invalid', { mq_path: 'priced' }); errEl.innerHTML = '<p class="mq-submit-err">Please fill in the required fields.</p>'; return; }

    var btn = document.getElementById('mq-req-btn');
    btn.disabled = true; btn.textContent = 'Submitting…';
    mqTrack('submit_attempt', { mq_path: 'priced', mq_speed: S.speed, mq_value: grandTotal(), mq_currency: 'USD' });

    var fd = new FormData();
    fd.append('name',        name);
    fd.append('email',       email);
    if (phone)   fd.append('phone',   phone);
    if (company) fd.append('company', company);
    fd.append('process',     S.process);
    fd.append('material',    S.materialLabel);
    if (S.process === 'FDM') fd.append('infill', S.infill + '%');
    fd.append('quote',       filesSummary());
    fd.append('parts_subtotal', '$' + fmt2(grandTotal()));
    if (insertFee() > 0) {
      fd.append('heat_set_inserts', '$' + fmt2(insertFee()) + ' — ' + insBreak() + ' + $' + fmt2(INSERT_SETUP) + ' setup');
      fd.append('insert_details', insDetail());
    }
    if (rushFee() > 0) fd.append('expedited_fee', '$' + fmt2(rushFee()));
    if (minAdj() > 0) fd.append('small_order_adjustment', '$' + fmt2(minAdj()) + ' (raised to $' + MIN_ORDER + ' minimum)');
    if (S.requests.length) {
      fd.append('special_requests', reqLabels().join('; '));
      fd.append('needs_manual_review_options', 'YES — customer asked for options not priced online; quote them and send an updated total');
    }
    fd.append('delivery_method', ship().method === 'local' ? 'LOCAL DELIVERY — ZIP ' + S.zip : 'Ship — ' + ship().tier + ' package (est. ' + Math.round(ship().grams / 453.6 * 10) / 10 + ' lb, longest side ' + ship().inches + ' in)');
    fd.append('shipping',       ship().review ? 'QUOTE AT REVIEW (oversize)' : (ship().free ? '$0.00 (free over $' + FREE_SHIP_OVER + ')' : '$' + fmt2(shipAmt())));
    if (ship().review) fd.append('needs_manual_review_shipping', 'YES — oversize/heavy; quote shipping and send updated total');
    fd.append('order_total',    '$' + fmt2(orderTotal()) + (ship().review ? ' (BEFORE shipping — oversize, quote separately)' : ''));
    fd.append('delivery_speed', S.speed === 'expedited' ? 'EXPEDITED (+' + Math.round(RUSH_PCT * 100) + '%)' : 'Standard');
    fd.append('ship_by',        shipByText());
    fd.append('lead_time',      (S.speed === 'expedited' ? 'Expedited' : 'Standard') + ' — est. ship by ' + shipByText() + (est().startsToday ? ' (if confirmed today before noon PT)' : ''));
    if (S.speed === 'expedited' && est().expedited.review) fd.append('needs_manual_review', 'YES — expedited on a large order; confirm date with customer');
    if (note) fd.append('note', note);
    mqAttribution(fd);
    eligible.forEach(function(f) { if (f.originalFile) fd.append('attachment', f.originalFile, f.fileName); });

    fetch(FORMSPREE_URL, { method: 'POST', headers: { 'Accept': 'application/json' }, body: fd })
      .then(function(res) {
        return res.json()
          .catch(function() { return {}; })           // handle non-JSON responses gracefully
          .then(function(data) { return { ok: res.ok, data: data }; });
      })
      .then(function(r) {
        if (r.ok) {
          mqTrack('submit_success', {
            mq_path: 'priced', mq_process: S.process, mq_material: S.material,
            mq_files: items.length,
            mq_qty_total: items.reduce(function(s, it) { return s + it.file.qty; }, 0),
            mq_value: grandTotal(), mq_order_total: orderTotal(), mq_speed: S.speed, mq_rush_fee: rushFee(), mq_min_adj: minAdj(),
            mq_ship_method: ship().method, mq_ship_tier: ship().tier, mq_ship_free: ship().free, mq_currency: 'USD',
            mq_inserts_total: insTotal(), mq_insert_fee: insertFee(), mq_requests: S.requests.slice().sort().join(','),
            mq_has_phone: !!phone, mq_has_company: !!company, mq_has_note: !!note,   // booleans only, never the values
          });
          clearSession();
          var succEl = document.getElementById('mq-success');
          document.getElementById('mq-form-body').style.display = 'none';
          document.getElementById('mq-req-btn').style.display   = 'none';
          var stkEl = document.getElementById('mq-sticky-total'); if (stkEl) stkEl.style.display = 'none';

          // Generate a quote reference
          var quoteRef = 'MQ-' + new Date().toISOString().slice(0,10).replace(/-/g,'') + '-' + (Date.now() % 10000).toString().padStart(4,'0');

          // Snapshot all data for PDF generation
          window.mqPDFData = {
            ref:      quoteRef,
            name:     name,
            email:    email,
            company:  company,
            process:  S.process,
            material: S.materialLabel,
            infill:    S.process === 'FDM' ? S.infill : null,
            subtotal:  fmt2(grandTotal()),
            rush:      rushFee() > 0 ? fmt2(rushFee()) : null,
            rushPct:   Math.round(RUSH_PCT * 100),
            speed:     S.speed,
            shipBy:    shipByText(),
            adj:       minAdj() > 0 ? fmt2(minAdj()) : null,
            ins:       insertFee() > 0 ? fmt2(insertFee()) : null,
            insDesc:   insertFee() > 0 ? insBreak() + ' + $' + fmt2(INSERT_SETUP) + ' setup' : '',
            requests:  reqLabels(),
            transit:   (ship().method === 'ship' && !ship().review) ? TRANSIT_TEXT : '',
            minOrder:  MIN_ORDER,
            shipLabel: ship().label,
            shipping:  ship().review ? 'Quoted at review' : (ship().free ? 'FREE' : '$' + fmt2(shipAmt())),
            total:     fmt2(orderTotal()),
            note:     note,
            items:    items.map(function(it) {
              return { fileName: it.file.fileName, volume: it.file.volume,
                       qty: it.file.qty, unit: fmt2(it.unit),
                       pct: it.pct, lineTotal: fmt2(it.lineTotal),
                       ins: it.file.inserts > 0 ? it.file.inserts + ' heat-set inserts/part: ' + insSpec(it.file) : '' };
            })
          };

          succEl.innerHTML =
            '<div class="mq-success-header">' +
              '<div class="mq-success-check">✅</div>' +
              '<div>' +
                '<h3 class="mq-success-title">Quote request received!</h3>' +
                '<p class="mq-success-ref">Ref: <strong>' + quoteRef + '</strong></p>' +
              '</div>' +
            '</div>' +
            '<p class="mq-success-sent">A confirmation has been sent to <strong>' + email + '</strong>. We\'ll follow up within one business day.</p>' +
            '<p class="mq-success-email-note">Please allow 1–5 minutes for the confirmation email to arrive. If you don\'t see it, check your spam or junk folder.</p>' +

            '<div class="mq-success-summary">' +
              '<div class="mq-success-meta-row">' +
                '<span><label>Process</label>' + S.process + '</span>' +
                '<span><label>Material</label>' + S.materialLabel + '</span>' +
                (S.process === 'FDM' ? '<span><label>Infill</label>' + S.infill + '%</span>' : '') +
              '</div>' +
              '<div class="mq-success-fl-head"><span>File</span><span>Qty</span><span>Unit</span><span>Total</span></div>' +
              items.map(function(it) {
                return '<div class="mq-success-fl-row">' +
                  '<span class="mq-success-fname">' + esc(it.file.fileName) + '</span>' +
                  '<span>' + it.file.qty + '</span>' +
                  '<span>$' + fmt2(it.unit) + '</span>' +
                  '<span>$' + fmt2(it.lineTotal) + (it.pct > 0 ? '<em> −' + it.pct + '%</em>' : '') + '</span>' +
                '</div>';
              }).join('') +
              '<div class="mq-success-subtotal-row"><span>Parts Subtotal</span><span>$' + fmt2(grandTotal()) + '</span></div>' +
              (minAdj() > 0 ? '<div class="mq-success-shipping-row"><span>Small-order adjustment (min. $' + MIN_ORDER + ')</span><span>$' + fmt2(minAdj()) + '</span></div>' : '') +
              (insertFee() > 0 ? '<div class="mq-success-shipping-row"><span>Heat-set inserts (' + insBreak() + ' + $' + fmt2(INSERT_SETUP) + ' setup)</span><span>$' + fmt2(insertFee()) + '</span></div>' : '') +
              (rushFee() > 0 ? '<div class="mq-success-shipping-row"><span>Expedited (+' + Math.round(RUSH_PCT * 100) + '%)</span><span>$' + fmt2(rushFee()) + '</span></div>' : '') +
              '<div class="mq-success-shipping-row"><span>' + ship().label + '</span><span>' + (ship().review ? 'Quoted at review' : (ship().free ? 'FREE' : '$' + fmt2(shipAmt()))) + '</span></div>' +
              '<div class="mq-success-total-row"><span>Order Total' + (ship().review ? ' (before shipping)' : '') + '</span><span>$' + fmt2(orderTotal()) + '</span></div>' +
              '<div class="mq-success-note"><strong>' + (S.speed === 'expedited' ? 'Expedited' : 'Standard') + ' delivery:</strong> est. ship by ' + esc(shipByText()) + (ship().method === 'ship' && !ship().review ? '. ' + TRANSIT_TEXT : '') + '</div>' +
              (S.requests.length ? '<div class="mq-success-note"><strong>Priced at review:</strong> ' + esc(reqLabels().join('; ')) + '</div>' : '') +
              (note ? '<div class="mq-success-note"><strong>Notes:</strong> ' + note + '</div>' : '') +
            '</div>' +

            '<button class="mq-dl-btn" id="mq-dl-btn">⬇ Download PDF Summary</button>' +

            '<div class="mq-ship-section" id="mq-ship-section">' +
              '<button class="mq-ship-trigger" id="mq-ship-trigger">📦 I\'m ready to place my order</button>' +
              '<div class="mq-ship-form" id="mq-ship-form" style="display:none">' +
                '<p class="mq-ship-heading">Where are we shipping to?</p>' +
                '<p class="mq-footnote mq-ship-flatnote">' + (S.shipMethod === 'local' ? 'Local delivery to the ZIP you entered earlier.' : 'Your quoted shipping is flat-rate within the continental U.S.') + '</p>' +
                '<input class="mq-inp" id="mq-s-name"    type="text" placeholder="Full name *" value="' + esc(name) + '">' +
                '<input class="mq-inp" id="mq-s-company" type="text" placeholder="Company" value="' + esc(company) + '">' +
                '<input class="mq-inp" id="mq-s-addr1"   type="text" placeholder="Address line 1 *" autocomplete="address-line1">' +
                '<input class="mq-inp" id="mq-s-addr2"   type="text" placeholder="Address line 2 (apt, suite…)" autocomplete="address-line2">' +
                '<input class="mq-inp" id="mq-s-city"    type="text" placeholder="City *" autocomplete="address-level2">' +
                '<div class="mq-ship-row">' +
                  '<input class="mq-inp" id="mq-s-state" type="text" placeholder="State *" maxlength="2" autocomplete="address-level1">' +
                  '<input class="mq-inp" id="mq-s-zip"   type="text" placeholder="ZIP *" maxlength="10" autocomplete="postal-code">' +
                '</div>' +
                '<p class="mq-ship-region" id="mq-ship-region" role="status" style="display:none">Heads-up: this address is outside the continental U.S., so we\'ll confirm the shipping cost with you before invoicing. Your total may change.</p>' +
                '<div id="mq-ship-err"></div>' +
                '<button class="mq-cta" id="mq-ship-btn">Confirm Order →</button>' +
                '<p class="mq-footnote">We\'ll review your order and send an invoice to <strong>' + esc(email) + '</strong> before any charges are made.</p>' +
              '</div>' +
              '<div class="mq-ship-success" id="mq-ship-success" style="display:none">' +
                '<p>✅ Order confirmed! We\'ll send an invoice to <strong>' + esc(email) + '</strong> shortly — no payment until you approve it.</p>' +
              '</div>' +
            '</div>';

          succEl.style.display = 'block';
          document.getElementById('mq-dl-btn').addEventListener('click', window.mqDownloadPDF);

          document.getElementById('mq-ship-trigger').addEventListener('click', function() {
            this.style.display = 'none';
            document.getElementById('mq-ship-form').style.display = 'block';
            document.getElementById('mq-s-addr1').focus();
          });

          document.getElementById('mq-s-state').addEventListener('input', function() {
            document.getElementById('mq-ship-region').style.display = (S.shipMethod === 'ship' && NON_LOWER48.indexOf(this.value.trim().toUpperCase()) !== -1) ? 'block' : 'none';
          });
          document.getElementById('mq-ship-btn').addEventListener('click', function() {
            var addr1El   = document.getElementById('mq-s-addr1');
            var cityEl    = document.getElementById('mq-s-city');
            var stateEl   = document.getElementById('mq-s-state');
            var zipEl     = document.getElementById('mq-s-zip');
            var shipErrEl = document.getElementById('mq-ship-err');
            [addr1El, cityEl, stateEl, zipEl].forEach(function(el) { el.classList.remove('error'); });
            shipErrEl.innerHTML = '';
            var valid = true;
            if (!addr1El.value.trim())  { addr1El.classList.add('error');  valid = false; }
            if (!cityEl.value.trim())   { cityEl.classList.add('error');   valid = false; }
            if (!stateEl.value.trim())  { stateEl.classList.add('error');  valid = false; }
            if (!zipEl.value.trim())    { zipEl.classList.add('error');    valid = false; }
            if (!valid) { shipErrEl.innerHTML = '<p class="mq-submit-err">Please fill in all required fields.</p>'; return; }
            var shipBtn = this;
            shipBtn.disabled = true; shipBtn.textContent = 'Submitting…';
            var sfd = new FormData();
            sfd.append('type',      'Shipping Info — Ready to Order');
            sfd.append('quote_ref', quoteRef);
            sfd.append('name',      document.getElementById('mq-s-name').value.trim());
            sfd.append('email',     email);
            sfd.append('company',   document.getElementById('mq-s-company').value.trim());
            sfd.append('address',   [
              addr1El.value.trim(),
              document.getElementById('mq-s-addr2').value.trim(),
              cityEl.value.trim() + ', ' + stateEl.value.trim().toUpperCase() + ' ' + zipEl.value.trim()
            ].filter(Boolean).join(', '));
            var offRegion = S.shipMethod === 'ship' && NON_LOWER48.indexOf(stateEl.value.trim().toUpperCase()) !== -1;
            sfd.append('shipping_quoted', ship().review ? 'QUOTE AT REVIEW (oversize)' : (ship().method === 'local' ? 'Local delivery $' + fmt2(shipAmt()) : (ship().free ? 'FREE' : '$' + fmt2(shipAmt())) + ' flat (' + ship().tier + ')'));
            if (offRegion) sfd.append('needs_manual_review_shipping', 'YES — destination outside the continental U.S. (' + stateEl.value.trim().toUpperCase() + '); confirm shipping cost and send updated total before invoicing');
            fetch(FORMSPREE_URL, { method: 'POST', headers: { 'Accept': 'application/json' }, body: sfd })
              .then(function(res) { return res.json().catch(function() { return {}; }).then(function(d) { return { ok: res.ok, data: d }; }); })
              .then(function(r) {
                if (r.ok) {
                  document.getElementById('mq-ship-form').style.display    = 'none';
                  document.getElementById('mq-ship-success').style.display = 'block';
                  mqTrack('order_confirmed', { mq_value: grandTotal(), mq_currency: 'USD', mq_offregion: offRegion });
                } else {
                  shipBtn.disabled = false; shipBtn.textContent = 'Confirm Order →';
                  shipErrEl.innerHTML = '<p class="mq-submit-err">' + esc(r.data.error || 'Submission failed — please try again.') + '</p>';
                }
              })
              .catch(function() {
                shipBtn.disabled = false; shipBtn.textContent = 'Confirm Order →';
                shipErrEl.innerHTML = '<p class="mq-submit-err">Network error — please try again.</p>';
              });
          });

          // Formspree auto-reply handles the customer confirmation email.
        } else {
          btn.disabled = false; btn.textContent = SUBMIT_LABEL;
          mqTrack('submit_error', { mq_path: 'priced', mq_reason: 'server' });
          errEl.innerHTML = '<p class="mq-submit-err">' + esc(r.data.error || 'Submission failed — please try again.') + '</p>';
        }
      })
      .catch(function() {
        btn.disabled = false; btn.textContent = SUBMIT_LABEL;
        mqTrack('submit_error', { mq_path: 'priced', mq_reason: 'network' });
        errEl.innerHTML = '<p class="mq-submit-err">Something went wrong — please try again or email us directly.</p>';
      });
  });

  function applyQuoteQty(idx, val, items) {
    val = Math.max(1, parseInt(val) || 1);
    items[idx].file.qty = val;
    var row = document.querySelector('#mq-lines .mq-fl[data-idx="' + idx + '"]');
    row.querySelector('.mq-qty-inp').value = val;
    var it  = items[idx];
    var pct = discountPct(val);
    var unit = +(it.base * (1 - pct / 100)).toFixed(2);
    it.lineTotal = +(unit * val).toFixed(2);
    it.pct = pct;
    row.querySelector('.mq-line-total').textContent = '$' + fmt2(it.lineTotal);
    var badge = row.querySelector('.mq-badge');
    if (pct > 0) {
      if (!badge) { badge = document.createElement('span'); badge.className = 'mq-badge'; row.querySelector('.mq-fl-qty').appendChild(badge); }
      badge.textContent = '−' + pct + '%';
    } else if (badge) { badge.remove(); }
    var saveEl = row.querySelector('.mq-fl-filesave');
    if (saveEl) {
      if (pct > 0) {
        var fs = +((it.base - unit) * val).toFixed(2);
        saveEl.textContent = '−' + pct + '% · saving $' + fmt2(fs);
      } else {
        saveEl.textContent = '';
      }
    }
    updInsRow(idx);
    refreshTotals();
    renderDiscountBar(items);
  }
}

// ── DISCOUNT BAR + SAVINGS ────────────────────────────────────────────────────
function renderDiscountBar(items) {
  var bar = document.getElementById('mq-discount-bar');
  if (!bar || !items) return;
  bar.querySelectorAll('.mq-discount-tier').forEach(function(el) {
    var min = +el.dataset.min;
    var max = el.dataset.max ? +el.dataset.max : Infinity;
    var pct = +el.dataset.pct;
    var active = items.some(function(it) { return it.file.qty >= min && it.file.qty <= max; });
    el.classList.toggle('active', active);
  });
}

// ── PDF DOWNLOAD ─────────────────────────────────────────────────────────────
window.mqDownloadPDF = function() {
  var btn = document.getElementById('mq-dl-btn');
  if (btn) { btn.textContent = 'Generating…'; btn.disabled = true; }

  // Step 1: ensure jsPDF is loaded, then fetch logo, then build PDF
  function start() {
    if (!window.jspdf || !window.jspdf.jsPDF) { setTimeout(start, 80); return; }
    // Step 2: load logo via canvas so jsPDF can embed it
    var logoImg = new Image();
    logoImg.crossOrigin = 'Anonymous';
    logoImg.onload = function() {
      try {
        var cv = document.createElement('canvas');
        cv.width  = logoImg.naturalWidth;
        cv.height = logoImg.naturalHeight;
        cv.getContext('2d').drawImage(logoImg, 0, 0);
        buildPDF(cv.toDataURL('image/png'), logoImg.naturalWidth, logoImg.naturalHeight);
      } catch(e) { buildPDF(null, 0, 0); }
    };
    logoImg.onerror = function() { buildPDF(null, 0, 0); };
    logoImg.src = 'https://cdn.prod.website-files.com/68dc75f5161ad85e0cd30bd2/69fe4fbbd1c90020242cf636_logo.gif';
  }

  function buildPDF(logoData, logoNatW, logoNatH) {
    var d = window.mqPDFData;
    if (!d) return;

    var doc    = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
    var pageW  = 210;
    var margin = 18;
    var cW     = pageW - margin * 2;   // 174 mm usable width
    var y      = 0;

    // ── Header — logo only, no background ──────────────────────────────────
    var logoH = 0;
    if (logoData && logoNatW && logoNatH) {
      var maxLogoW = 60;
      var maxLogoH = 22;
      var aspect   = logoNatW / logoNatH;
      logoH        = Math.min(maxLogoH, maxLogoW / aspect);
      var logoW    = logoH * aspect;
      if (logoW > maxLogoW) { logoW = maxLogoW; logoH = logoW / aspect; }
      doc.addImage(logoData, 'PNG', margin, margin, logoW, logoH);
    }

    // Ref + date — right-aligned, vertically centred with logo
    var refY = margin + Math.max(logoH, 6) / 2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(160, 160, 160);
    doc.text('Ref: ' + d.ref, pageW - margin, refY - 1.5, { align: 'right' });
    doc.text(new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' }), pageW - margin, refY + 4.5, { align: 'right' });

    // Thin rule under header
    var ruleY = margin + Math.max(logoH, 6) + 6;
    doc.setDrawColor(220, 220, 220);
    doc.line(margin, ruleY, pageW - margin, ruleY);

    // ── Customer block ─────────────────────────────────────────────────────
    y = ruleY + 10;
    doc.setTextColor(120, 120, 120);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text('PREPARED FOR', margin, y);
    y += 5;
    doc.setTextColor(30, 30, 30);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(d.name, margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    doc.text(d.email, margin, y);
    if (d.company) { y += 4.5; doc.text(d.company, margin, y); }

    // ── Divider ────────────────────────────────────────────────────────────
    y += 9;
    doc.setDrawColor(220, 220, 220);
    doc.line(margin, y, pageW - margin, y);
    y += 8;

    // ── Process / Material / Lead time ─────────────────────────────────────
    doc.setTextColor(120, 120, 120);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text('QUOTE DETAILS', margin, y);
    y += 6;

    var col3 = [0, 87];
    [['Process', d.process], ['Material', d.material]].forEach(function(pair, i) {
      var x = margin + col3[i];
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);
      doc.text(pair[0], x, y);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(30, 30, 30);
      doc.text(pair[1], x, y + 5);
    });
    y += 14;

    // ── File table ─────────────────────────────────────────────────────────
    var tc = [0, 88, 102, 124, 150];
    var th = 7;

    doc.setFillColor(86, 5, 145);
    doc.rect(margin, y, cW, th, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    ['File', 'Vol (cm³)', 'Qty', 'Unit Price', 'Total'].forEach(function(h, i) {
      doc.text(h, margin + tc[i] + 2, y + 4.8);
    });
    y += th;

    d.items.forEach(function(it, idx) {
      var rh = 7;
      var shade = idx % 2 === 0 ? 250 : 244;
      doc.setFillColor(shade, shade, shade);
      doc.rect(margin, y, cW, rh, 'F');
      doc.setTextColor(30, 30, 30);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      var fname = it.fileName.length > 42 ? it.fileName.slice(0, 39) + '…' : it.fileName;
      doc.text(fname,              margin + tc[0] + 2, y + 4.8);
      doc.text(it.volume + '',     margin + tc[1] + 2, y + 4.8);
      doc.text(it.qty + '',        margin + tc[2] + 2, y + 4.8);
      doc.text('$' + it.unit,      margin + tc[3] + 2, y + 4.8);
      doc.text('$' + it.lineTotal, margin + tc[4] + 2, y + 4.8);
      if (it.pct > 0) {
        doc.setTextColor(34, 160, 90);
        doc.setFontSize(7);
        doc.text('−' + it.pct + '%', margin + tc[4] + 2 + doc.getTextWidth('$' + it.lineTotal) + 1, y + 4.8);
      }
      y += rh;
      if (it.ins) {                                                              // insert spec under the file row
        doc.setFillColor(shade, shade, shade);
        doc.rect(margin, y, cW, 5.5, 'F');
        doc.setTextColor(86, 5, 145);
        doc.setFontSize(7.5);
        doc.text('- ' + it.ins, margin + tc[0] + 5, y + 3.8);
        y += 5.5;
      }
    });

    // Totals — parts, optional Expedited fee, shipping, order total.
    // (Previously this row was labelled "Parts Total" but showed the figure INCLUDING shipping.)
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, y, pageW - margin, y);
    y += 6;
    function totRow(label, value, strong) {
      doc.setFont('helvetica', strong ? 'bold' : 'normal');
      doc.setFontSize(strong ? 12 : 9.5);
      doc.setTextColor(30, 30, 30);
      doc.text(label, margin, y);
      doc.text(/^[\d.,]+$/.test(value) ? '$' + value : value, pageW - margin, y, { align: 'right' });   // 'FREE' / 'Quoted at review' print as-is
      y += strong ? 8 : 5.5;
    }
    totRow('Parts Subtotal', d.subtotal, false);
    if (d.adj)  totRow('Small-order adjustment (minimum $' + d.minOrder + ')', d.adj, false);
    if (d.ins)  totRow('Heat-set inserts (' + d.insDesc + ')', d.ins, false);
    if (d.rush) totRow('Expedited (+' + d.rushPct + '%)', d.rush, false);
    totRow(d.shipLabel, d.shipping.replace(/^\$/, ''), false);
    y += 1;
    totRow(d.shipping === 'Quoted at review' ? 'Order Total (before shipping)' : 'Order Total', d.total, true);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(90, 90, 90);
    doc.text((d.speed === 'expedited' ? 'Expedited' : 'Standard') + ' delivery — est. ship by ' + d.shipBy + (d.transit ? '. ' + d.transit : ''), margin, y);
    y += 9;
    if (d.requests && d.requests.length) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor(30, 30, 30);
      doc.text('Requested — priced at review (not in total):', margin, y);
      doc.setFont('helvetica', 'normal'); doc.setTextColor(90, 90, 90);
      var rl = doc.splitTextToSize(d.requests.join('; '), cW); y += 4.5; doc.text(rl, margin, y); y += rl.length * 4 + 5;
    }

    // ── Notes ──────────────────────────────────────────────────────────────
    if (d.note) {
      doc.setDrawColor(220, 220, 220);
      doc.line(margin, y, pageW - margin, y);
      y += 7;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 120);
      doc.text('ADDITIONAL NOTES', margin, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(30, 30, 30);
      var lines = doc.splitTextToSize(d.note, cW);
      doc.text(lines, margin, y);
    }

    // ── Footer ─────────────────────────────────────────────────────────────
    doc.setDrawColor(220, 220, 220);
    doc.line(margin, 278, pageW - margin, 278);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(160, 160, 160);
    doc.text('Prices based on current material rates. Estimates valid for 30 days and confirmed within 1 business day.', margin, 281);
    doc.text('If you don\'t receive a response, please check your spam or junk folder.', margin, 286);
    doc.text('mithrilplastics.com', pageW - margin, 281, { align: 'right' });

    doc.save('Mithril-Quote-' + d.ref + '.pdf');
    mqTrack('pdf_downloaded');
    if (btn) { btn.textContent = '⬇ Download PDF Summary'; btn.disabled = false; }
  }

  // Lazy-load jsPDF on first click, then proceed
  if (!window.jspdf) {
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js';
    s.onload = start;
    document.head.appendChild(s);
  } else {
    start();
  }
};

// ── THEME TOGGLE ──────────────────────────────────────────────────────────────
(function() {
  var mq  = document.getElementById('mq');
  var btn = document.getElementById('mq-theme-btn');
  if (!mq || !btn) return;
  // Restore saved preference — default is light (no class needed)
  if (localStorage.getItem('mq-theme') === 'dark') {
    mq.classList.add('mq-dark');
  }
  btn.addEventListener('click', function() {
    var dark = mq.classList.toggle('mq-dark');
    localStorage.setItem('mq-theme', dark ? 'dark' : 'light');
  });
}());