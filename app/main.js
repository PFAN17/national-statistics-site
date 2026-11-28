// main.js — routing and controls. Hash routes: #/ (Overview), #/economy,
// #/people, #/regions, #/sources. Every control on the site works offline:
// year chips on the GDP chart, tabs on the Economy page, the counts/shares
// toggle on the People page, and the sortable, filterable regions table.

import { GDP_SERIES, pct, REGIONS_2024 } from './data.js';
import { ageChartHtml, gdpChartHtml, gdpDetailHtml, renderEconomy, renderOverview, renderPeople, renderRegions, renderSources } from './views.js';

const NAV = [
  { hash: '#/', label: 'Overview' },
  { hash: '#/economy', label: 'Economy' },
  { hash: '#/people', label: 'People' },
  { hash: '#/regions', label: 'Regions' },
  { hash: '#/sources', label: 'Sources' },
];

const ROUTES = {
  '#/': { render: renderOverview, title: 'China in Numbers — China’s official statistics for 2024' },
  '#/economy': { render: renderEconomy, title: 'Economy — China in Numbers' },
  '#/people': { render: renderPeople, title: 'People — China in Numbers' },
  '#/regions': { render: renderRegions, title: 'Regions — China in Numbers' },
  '#/sources': { render: renderSources, title: 'Sources & notes — China in Numbers' },
};

const view = document.getElementById('view');

// --- Regions table state ---
let regionSort = { key: 'gdp', dir: -1 };
let regionQuery = '';

function regionRows() {
  const q = regionQuery.trim().toLowerCase();
  let rows = REGIONS_2024.filter((r) => !q || r.region.toLowerCase().includes(q) || r.note.toLowerCase().includes(q));
  const key = regionSort.key;
  rows = rows.slice().sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'number') return (av - bv) * regionSort.dir;
    return String(av).localeCompare(String(bv)) * regionSort.dir;
  });
  return rows;
}

function paintRegionTable() {
  const tbody = document.getElementById('region-tbody');
  if (!tbody) return;
  const rows = regionRows();
  tbody.innerHTML = rows.length
    ? rows.map((r) => `<tr><td>${r.region}</td><td class="num">${r.gdp.toLocaleString('en-US')}</td>`
      + `<td class="num">+${pct(r.growth)}</td><td>${r.note}</td></tr>`).join('')
    : '<tr><td colspan="4">No region matches that filter.</td></tr>';
  document.querySelectorAll('.sort-btn').forEach((btn) => {
    const active = btn.dataset.sort === regionSort.key;
    btn.textContent = btn.textContent.replace(/ [▲▼]$/, '') + (active ? (regionSort.dir === -1 ? ' ▼' : ' ▲') : '');
  });
}

// --- Page-level wiring, run after each render ---
function bindPage(route) {
  if (route === '#/') {
    view.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const year = Number(chip.dataset.year);
        view.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
        const idx = GDP_SERIES.findIndex((d) => d.year === year);
        document.getElementById('gdp-chart').innerHTML = gdpChartHtml(idx);
        document.getElementById('gdp-detail').innerHTML = gdpDetailHtml(year);
      });
    });
  }
  if (route === '#/economy') {
    view.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        view.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
        view.querySelectorAll('.tab-panel').forEach((p) => {
          p.hidden = p.id !== `tab-${tab.dataset.tab}`;
        });
      });
    });
  }
  if (route === '#/people') {
    view.querySelectorAll('.toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.querySelectorAll('.toggle').forEach((t) => t.classList.toggle('active', t === btn));
        document.getElementById('age-chart').innerHTML = ageChartHtml(btn.dataset.ageMode);
      });
    });
  }
  if (route === '#/regions') {
    paintRegionTable();
    document.getElementById('region-filter').addEventListener('input', (e) => {
      regionQuery = e.target.value;
      paintRegionTable();
    });
    view.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        if (regionSort.key === key) {
          regionSort.dir = -regionSort.dir;
        } else {
          regionSort = { key, dir: key === 'region' ? 1 : -1 };
        }
        paintRegionTable();
      });
    });
  }
}

function render() {
  const hash = window.location.hash || '#/';
  const route = ROUTES[hash] ? hash : '#/';
  document.title = ROUTES[route].title;
  view.innerHTML = ROUTES[route].render();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === route);
    if (a.getAttribute('href') === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  bindPage(route);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
