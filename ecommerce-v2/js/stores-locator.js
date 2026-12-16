/* Store locator — replica di www.dag-gioielli.com/rivenditori/ (WP Store Locator, template verticale, Leaflet + OSM) */
(function () {
  var wrap = document.getElementById('wpsl-wrap');
  if (!wrap || !window.L || !window.DAG_STORES) return;

  var STORES = window.DAG_STORES;
  var START = [45.4666814, 9.1518365];
  var MAX_RESULTS = 50;
  var LABELS = {
    preloader: 'Ricerca in corso...',
    noResults: 'Nessun rivenditore trovato.<br><br>Prova con un\'altra città o allarga il raggio di ricerca.',
    error: 'Si è verificato un errore, riprova.'
  };
  var STORE_ICON = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 40 54" width="33" height="45">' +
    '<path d="M16 2C8.268 2 2 8.268 2 16c0 12.5 14 28 14 28s14-17.5 14-28c0-7.732-6.268-14-14-14z" fill="#a25c42" stroke="#6e3a28" stroke-width="1" stroke-linejoin="round"/>' +
    '<circle cx="16" cy="16" r="5.9" fill="#f2ede4"/></svg>');

  var input = document.getElementById('wpsl-search-input');
  var clearBtn = document.getElementById('wpsl-clear-search-input');
  var searchBtn = document.getElementById('wpsl-search-btn');
  var radiusBtn = document.getElementById('wpsl-show-radius');
  var radiusList = document.querySelector('#wpsl-filter-options ul');
  var listEl = document.querySelector('#wpsl-stores ul');
  var radius = 50;

  var map = L.map('wpsl-map', { scrollWheelZoom: false, zoomControl: false, worldCopyJump: true });
  L.control.zoom({ position: 'topleft' }).addTo(map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap', maxZoom: 18, subdomains: ['a', 'b', 'c']
  }).addTo(map);
  var icon = L.icon({ iconUrl: STORE_ICON, iconSize: [24, 35], iconAnchor: [12, 35], popupAnchor: [0, -38] });
  var cluster = L.markerClusterGroup({ spiderfyOnMaxZoom: true, showCoverageOnHover: false, zoomToBoundsOnClick: true });
  map.addLayer(cluster);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function km(a, b) {
    var R = 6371, r = Math.PI / 180;
    var dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function fmtDistance(d) {
    return d < 1 ? Math.round(d * 100) * 10 + ' m' : (Math.round(d * 10) / 10) + ' km';
  }
  function cityLine(s) {
    return [s.city, s.state, s.zip].filter(Boolean).join(' ');
  }
  function nameHtml(s, inPopup) {
    if (s.url) {
      var a = '<a tabindex="0" target="_blank" rel="noopener" href="' + esc(s.url) + '">' + esc(s.store) + '</a>';
      return inPopup ? '<strong>' + a + '</strong>' : '<strong class="wpsl-location-name">' + a + '</strong>';
    }
    return '<strong>' + esc(s.store) + '</strong>';
  }
  function contactHtml(s) {
    var out = '';
    if (s.phone) out += '<span><strong>Telefono</strong>: <a href="tel:' + esc(s.phone.replace(/[^\d+]/g, '')) + '">' + esc(s.phone) + '</a></span>';
    if (s.email) out += '<span><strong>Email</strong>: <a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></span>';
    return out ? '<p class="wpsl-contact-details">' + out + '</p>' : '';
  }
  function popupHtml(s) {
    return '<div data-store-id="' + s.id + '" class="wpsl-info-window"><p>' + nameHtml(s, true) +
      '<span class="wpsl-street">' + esc(s.address) + '</span>' +
      (s.address2 ? '<span>' + esc(s.address2) + '</span>' : '') +
      '<span>' + esc(cityLine(s)) + '</span></p>' + contactHtml(s) + '<div class="wpsl-info-actions"></div></div>';
  }

  var markers = {};
  STORES.forEach(function (s) {
    markers[s.id] = L.marker([s.lat, s.lng], { icon: icon, title: s.store }).bindPopup(popupHtml(s), { maxWidth: 260 });
  });

  function render(list) {
    cluster.clearLayers();
    if (!list.length) {
      listEl.innerHTML = '<li class="wpsl-no-results-msg">' + LABELS.noResults + '</li>';
      return;
    }
    listEl.innerHTML = list.map(function (item) {
      var s = item.s;
      return '<li data-store-id="' + s.id + '"><div class="wpsl-store-location"><p>' + nameHtml(s, false) +
        '<span class="wpsl-street">' + esc(s.address) + '</span>' +
        (s.address2 ? '<span>' + esc(s.address2) + '</span>' : '') +
        '<span>' + esc(cityLine(s)) + '</span>' +
        '<span class="wpsl-country">' + esc(s.country) + '</span></p>' + contactHtml(s) +
        '</div><div class="wpsl-direction-wrap"><span class="wpsl-distance">' + fmtDistance(item.d) + '</span></div></li>';
    }).join('');
    var layers = list.map(function (item) { return markers[item.s.id]; });
    cluster.addLayers(layers);
    map.fitBounds(L.latLngBounds(layers.map(function (m) { return m.getLatLng(); })), { padding: [30, 30], maxZoom: 15 });
  }

  function sortedFrom(origin) {
    return STORES.map(function (s) { return { s: s, d: km(origin, [s.lat, s.lng]) }; })
      .sort(function (a, b) { return a.d - b.d; });
  }

  function showAll() {
    wrap.classList.remove('dag-searched');
    // ordine del caricamento iniziale del sito live (già nell'export)
    render(STORES.map(function (s) { return { s: s, d: km(START, [s.lat, s.lng]) }; }));
  }

  function search() {
    var q = input.value.trim();
    if (!q) { showAll(); return; }
    listEl.innerHTML = '<li class="wpsl-preloader">' + LABELS.preloader + '</li>';
    fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=it&q=' + encodeURIComponent(q))
      .then(function (r) { return r.json(); })
      .then(function (res) {
        wrap.classList.add('dag-searched');
        if (!res.length) { render([]); return; }
        var origin = [parseFloat(res[0].lat), parseFloat(res[0].lon)];
        var list = sortedFrom(origin).filter(function (i) { return i.d <= radius; }).slice(0, MAX_RESULTS);
        render(list);
        if (!list.length) map.setView(origin, 9);
      })
      .catch(function () { listEl.innerHTML = '<li class="wpsl-no-results-msg">' + LABELS.error + '</li>'; });
  }

  listEl.addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    var li = e.target.closest('li[data-store-id]');
    if (!li) return;
    var m = markers[li.getAttribute('data-store-id')];
    cluster.zoomToShowLayer(m, function () { m.openPopup(); });
  });

  searchBtn.addEventListener('click', search);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); search(); } });
  input.addEventListener('input', function () { clearBtn.hidden = !input.value; });
  clearBtn.addEventListener('click', function () { input.value = ''; clearBtn.hidden = true; input.focus(); showAll(); });

  function closeRadius() { radiusBtn.setAttribute('aria-expanded', 'false'); radiusList.hidden = true; }
  radiusBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = radiusBtn.getAttribute('aria-expanded') === 'true';
    radiusBtn.setAttribute('aria-expanded', String(!open));
    radiusList.hidden = open;
  });
  radiusList.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-radius]');
    if (!li) return;
    radius = Number(li.getAttribute('data-radius'));
    radiusList.querySelectorAll('li').forEach(function (o) {
      var sel = o === li;
      o.classList.toggle('wpsl-selected-filter-option', sel);
      o.setAttribute('aria-selected', String(sel));
    });
    radiusBtn.querySelector('span').textContent = li.textContent;
    closeRadius();
    if (input.value.trim()) search();
  });
  radiusList.addEventListener('keydown', function (e) { if (e.key === 'Enter') e.target.click(); });
  document.addEventListener('click', closeRadius);

  showAll();
})();
