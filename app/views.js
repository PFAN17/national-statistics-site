// views.js — the five pages of the site. Each render function returns HTML;
// main.js wires up the controls after the HTML is in the page.

import {
  META, HEADLINE_2024, GDP_SERIES, GDP_QUARTERS_2024, SECTORS_2024,
  TRADE_2024, DEMAND_2024, INDUSTRY_2024, POPULATION_SERIES,
  POPULATION_COMPOSITION_2024, AGE_2024, VITAL_2024, EMPLOYMENT_2024,
  INCOME_2024, GRAIN_2024, REGIONS_2024, BELTS_2024, ENVIRONMENT_2024,
  SOURCES, formatTrillion, pct,
} from './data.js';
import { barChart, lineChart, donutChart, hbarChart } from './charts.js';

function sourceLine(text) {
  return `<p class="source-note">Source: ${text}</p>`;
}

function statCard(item) {
  return `<article class="stat-card"><p class="stat-label">${item.label}</p>`
    + `<p class="stat-value">${item.value}</p>`
    + `<p class="stat-change">${item.change}</p>`
    + `<p class="stat-source">${item.source}</p></article>`;
}

// ---------- Overview ----------

export function gdpChartHtml(highlight) {
  const points = GDP_SERIES.map((d) => ({
    label: String(d.year),
    value: d.gdp,
    display: (d.gdp / 1000).toFixed(2),
  }));
  return barChart(points, { highlight });
}

export function gdpDetailHtml(year) {
  const d = GDP_SERIES.find((x) => x.year === year);
  if (year === 2024) {
    return `<strong>${year}: ${formatTrillion(d.gdp)}</strong>, up ${pct(d.growth)} year on year — `
      + `Q1 +${pct(GDP_QUARTERS_2024[0].growth)}, Q2 +${pct(GDP_QUARTERS_2024[1].growth)}, `
      + `Q3 +${pct(GDP_QUARTERS_2024[2].growth)}, Q4 +${pct(GDP_QUARTERS_2024[3].growth)}. `
      + `Growth met the year’s target of around 5%.`;
  }
  return `<strong>${year}: ${formatTrillion(d.gdp)}</strong>, up ${pct(d.growth)} year on year.`;
}

export function renderOverview() {
  const chips = GDP_SERIES.map((d) => (
    `<button class="chip${d.year === 2024 ? ' active' : ''}" data-year="${d.year}" type="button">${d.year}</button>`
  )).join('');
  const donut = donutChart(
    SECTORS_2024.map((s, i) => ({
      label: s.name, value: s.value, display: `${pct(s.share)}`,
      color: ['#a93226', '#b98a1d', '#5b6b7a'][i],
    })),
    { centre: '¥134.91tn', centreSub: 'GDP 2024' },
  );
  return `
  <section class="hero">
    <p class="kicker">National statistics · China · 2024</p>
    <h1>China in Numbers</h1>
    <p class="lede">China’s official statistics for 2024, read at a glance: output, people,
    prices, trade and the regions — every figure with its source and year.</p>
    <p class="hero-meta">All figures: ${META.mainSource}, ${META.mainSourceDoc} (${META.mainSourceDate}), unless noted.</p>
  </section>

  <section aria-label="Headline indicators for 2024">
    <h2>2024 at a glance</h2>
    <div class="stat-grid">${HEADLINE_2024.map(statCard).join('')}</div>
  </section>

  <section aria-label="Gross domestic product 2020 to 2024">
    <h2>GDP, 2020–2024</h2>
    <p class="section-intro">Gross domestic product at current prices, trillion yuan. Pick a year to see its growth rate.</p>
    <div class="chip-row" role="group" aria-label="Choose a year">${chips}</div>
    <div id="gdp-chart">${gdpChartHtml(4)}</div>
    <p id="gdp-detail" class="detail-line">${gdpDetailHtml(2024)}</p>
    ${sourceLine('NBS, Statistical Communiqués 2020–2024 (preliminary estimates as published each year).')}
  </section>

  <section aria-label="What makes up GDP">
    <h2>What makes up GDP</h2>
    <p class="section-intro">Value added by industry in 2024, and each industry’s share of GDP.</p>
    ${donut}
    <div class="sector-list">
      ${SECTORS_2024.map((s) => `<div class="sector-row"><span><strong>${s.name}</strong> — ${s.note}</span>`
        + `<span>¥${s.value.toLocaleString('en-US')}bn · ${pct(s.share)} · +${pct(s.growth)}</span></div>`).join('')}
    </div>
    ${sourceLine('NBS, Statistical Communiqué 2024. The three shares add to 100.0%.')}
  </section>

  <section aria-label="Three numbers that define 2024">
    <h2>Three numbers that define 2024</h2>
    <div class="insight-grid">
      <article class="insight-card"><p class="insight-number">5.0%</p>
        <h3>Growth hit its target</h3>
        <p>GDP grew 5.0% in 2024, meeting the year’s target of around 5%, with the fourth quarter the strongest at +5.4%.</p>
        ${sourceLine('NBS, Statistical Communiqué 2024.')}</article>
      <article class="insight-card"><p class="insight-number">−1.39m</p>
        <h3>Population fell again</h3>
        <p>The population ended 2024 at 1,408.28 million, down 1.39 million on 2023 — the third straight annual fall. Births (9.54m) were below deaths (10.93m).</p>
        ${sourceLine('NBS, Statistical Communiqué 2024.')}</article>
      <article class="insight-card"><p class="insight-number">13.168m</p>
        <h3>Electric cars surged</h3>
        <p>Output of new energy vehicles reached 13.168 million in 2024, up 38.7%, while high-tech manufacturing grew 8.9%.</p>
        ${sourceLine('NBS, Statistical Communiqué 2024.')}</article>
    </div>
  </section>`;
}

// ---------- Economy ----------

export function renderEconomy() {
  const sectorBars = hbarChart(
    SECTORS_2024.map((s) => ({
      label: s.name, value: s.value, display: `¥${(s.value / 1000).toFixed(1)}tn · +${pct(s.growth)}`,
      max: 76558.3, color: '#a93226',
    })),
    { labelWidth: 150 },
  );
  const quarterBars = barChart(
    GDP_QUARTERS_2024.map((q) => ({ label: q.quarter, value: q.growth, display: `+${pct(q.growth)}` })),
    { color: '#b98a1d' },
  );
  const tradeCards = TRADE_2024.slice(0, 4).map((t) => (
    `<article class="stat-card"><p class="stat-label">${t.item}</p>`
    + `<p class="stat-value">¥${t.value.toLocaleString('en-US')}bn</p>`
    + `<p class="stat-change">${t.growth === null ? '2024 total' : `+${pct(t.growth)} year on year`}</p></article>`
  )).join('');
  const demandRows = DEMAND_2024.map((d) => (
    `<tr><td>${d.item}</td><td class="num">${d.value === null ? '—' : '¥' + d.value.toLocaleString('en-US') + 'bn'}</td>`
    + `<td class="num">+${pct(d.growth)}</td><td>${d.note}</td></tr>`
  )).join('');
  return `
  <section class="hero compact">
    <p class="kicker">Economy</p>
    <h1>Output, trade and demand</h1>
    <p class="lede">How much China produced in 2024, what it sold abroad, and what its households and firms spent.</p>
  </section>

  <div class="tab-row" role="tablist" aria-label="Economy sections">
    <button class="tab active" data-tab="output" role="tab" type="button">Output</button>
    <button class="tab" data-tab="trade" role="tab" type="button">Trade</button>
    <button class="tab" data-tab="demand" role="tab" type="button">Demand</button>
  </div>

  <section id="tab-output" class="tab-panel" role="tabpanel">
    <h2>Value added by industry, 2024</h2>
    ${sectorBars}
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
    <h2>Growth by quarter, 2024</h2>
    <p class="section-intro">Real GDP growth, % year on year. Growth strengthened through the year.</p>
    ${quarterBars}
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
    <h2>Industry in 2024</h2>
    <div class="fact-list">
      ${INDUSTRY_2024.map((x) => `<div class="fact-row"><span>${x.item}</span><span><strong>${x.value || ''}</strong> ${x.growth}</span></div>`).join('')}
    </div>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>

  <section id="tab-trade" class="tab-panel" hidden role="tabpanel">
    <h2>Trade in goods, 2024</h2>
    <div class="stat-grid four">${tradeCards}</div>
    <p class="section-intro">China stayed the world’s largest goods trader for the eighth straight year.
    Private enterprises handled ¥24,332.9bn of trade (+8.8%), 55.5% of the total.</p>
    <table class="data-table">
      <thead><tr><th>Item</th><th class="num">Billion yuan</th><th class="num">Change</th></tr></thead>
      <tbody>
        ${TRADE_2024.map((t) => `<tr><td>${t.item}</td><td class="num">${t.value.toLocaleString('en-US')}</td><td class="num">${t.growth === null ? '—' : `+${pct(t.growth)}`}</td></tr>`).join('')}
      </tbody>
    </table>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>

  <section id="tab-demand" class="tab-panel" hidden role="tabpanel">
    <h2>Consumption and investment, 2024</h2>
    <table class="data-table">
      <thead><tr><th>Item</th><th class="num">Billion yuan</th><th class="num">Change</th><th>Note</th></tr></thead>
      <tbody>${demandRows}</tbody>
    </table>
    ${sourceLine('NBS, Statistical Communiqué 2024; retail sales and fixed asset investment: NBS release, January 17, 2025.')}
    <p class="section-intro">Retail sales reached ¥48.79 trillion in 2024, up 3.5% year on year.
    Fixed asset investment grew 3.2% excluding rural households; excluding real-estate development it grew 7.2%.</p>
  </section>`;
}

// ---------- People ----------

export function ageChartHtml(mode) {
  const rows = AGE_2024.map((a) => ({
    label: a.group,
    value: mode === 'share' ? a.share : a.value,
    display: mode === 'share' ? `${pct(a.share)}` : `${a.value.toFixed(2)}m`,
    max: mode === 'share' ? 60.9 : 857.98,
    color: '#a93226',
  }));
  return hbarChart(rows, { labelWidth: 170 });
}

export function renderPeople() {
  const popPoints = POPULATION_SERIES.map((p) => ({
    label: String(p.year), value: p.population, display: p.population.toFixed(2) + 'm',
  }));
  const urbanDonut = donutChart(
    POPULATION_COMPOSITION_2024.slice(0, 2).map((p, i) => ({
      label: p.group, value: p.value, display: `${p.value.toFixed(2)}m`,
      color: ['#a93226', '#5b6b7a'][i],
    })),
    { centre: '67.0%', centreSub: 'urban' });
  return `
  <section class="hero compact">
    <p class="kicker">People</p>
    <h1>A smaller, older, more urban China</h1>
    <p class="lede">Population, age structure, jobs and incomes in 2024 — the human side of the statistics.</p>
  </section>

  <section aria-label="Population 2020 to 2024">
    <h2>Population, 2020–2024</h2>
    <p class="section-intro">Total population at year-end, millions. The population has fallen every year since 2022.</p>
    ${lineChart(popPoints)}
    ${sourceLine('NBS, Statistical Communiqués 2020–2024. 2020 figure from the Seventh National Population Census.')}
  </section>

  <section aria-label="Age structure">
    <h2>Age structure, end of 2024</h2>
    <div class="toggle-row" role="group" aria-label="Show counts or shares">
      <button class="toggle active" data-age-mode="count" type="button">Millions of people</button>
      <button class="toggle" data-age-mode="share" type="button">Share of population</button>
    </div>
    <div id="age-chart">${ageChartHtml('count')}</div>
    <p class="section-intro">People aged 60 and above numbered 310.31 million — 22.0% of the population. Those 65 and above were 220.23 million (15.6%).</p>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>

  <section aria-label="Where people live">
    <h2>Where people live</h2>
    ${urbanDonut}
    <div class="fact-list">
      ${VITAL_2024.map((v) => `<div class="fact-row"><span>${v.item}</span><span><strong>${v.value}</strong> · ${v.rate}</span></div>`).join('')}
    </div>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>

  <section aria-label="Jobs">
    <h2>Jobs</h2>
    <div class="fact-list">
      ${EMPLOYMENT_2024.map((e) => `<div class="fact-row"><span>${e.item}</span><span><strong>${e.value}</strong> · ${e.note}</span></div>`).join('')}
    </div>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>

  <section aria-label="Income and spending">
    <h2>Income and spending per person, 2024</h2>
    <table class="data-table">
      <thead><tr><th>Item</th><th class="num">Yuan</th><th class="num">Nominal change</th><th class="num">Real change</th></tr></thead>
      <tbody>
        ${INCOME_2024.map((x) => `<tr><td>${x.item}</td><td class="num">${x.value.toLocaleString('en-US')}</td><td class="num">${x.growth === null ? '—' : `+${pct(x.growth)}`}</td><td class="num">${x.real === null ? '—' : `+${pct(x.real)}`}</td></tr>`).join('')}
      </tbody>
    </table>
    <p class="section-intro">Urban residents’ disposable income (¥54,188) was more than double rural residents’ (¥23,119).
    The nationwide median was ¥34,707. Figures come from a survey of 160,000 households.</p>
    ${sourceLine('NBS, Households’ Income and Consumption Expenditure in 2024; Statistical Communiqué 2024.')}
  </section>`;
}

// ---------- Regions ----------

export function renderRegions() {
  const regionBars = hbarChart(
    REGIONS_2024.map((r) => ({
      label: r.region, value: r.gdp, display: `¥${(r.gdp / 1000).toFixed(1)}tn · +${pct(r.growth)}`,
      max: 70235.6, color: '#a93226',
    })),
    { labelWidth: 170 },
  );
  return `
  <section class="hero compact">
    <p class="kicker">Regions</p>
    <h1>Four regions, three belts</h1>
    <p class="lede">Where China’s output is made: the coastal east still produces over half of GDP, while the west grew fastest in 2024.</p>
  </section>

  <section aria-label="GDP by region">
    <h2>GDP by region, 2024</h2>
    ${regionBars}
    ${sourceLine('NBS, Statistical Communiqué 2024. Regional GDPs are compiled by local statistical offices and do not sum exactly to the national figure.')}
  </section>

  <section aria-label="Regional table">
    <h2>Regions in detail</h2>
    <p class="section-intro">Click a column heading to sort. Type to filter by region.</p>
    <p><input id="region-filter" type="search" placeholder="Filter regions…" aria-label="Filter regions" autocomplete="off"></p>
    <table class="data-table" id="region-table">
      <thead><tr>
        <th><button class="sort-btn" data-sort="region" type="button">Region</button></th>
        <th class="num"><button class="sort-btn" data-sort="gdp" type="button">GDP (¥bn)</button></th>
        <th class="num"><button class="sort-btn" data-sort="growth" type="button">Growth</button></th>
        <th>What it covers</th>
      </tr></thead>
      <tbody id="region-tbody"></tbody>
    </table>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>

  <section aria-label="Economic belts">
    <h2>Economic belts</h2>
    <p class="section-intro">These belts overlap the four regions above; their figures are shown separately, not added to them.</p>
    <div class="insight-grid">
      ${BELTS_2024.map((b) => `<article class="insight-card"><p class="insight-number">¥${(b.gdp / 1000).toFixed(1)}tn</p>`
        + `<h3>${b.belt}</h3><p>GDP ${formatTrillion(b.gdp)}, up ${pct(b.growth)} in 2024. ${b.note}.</p></article>`).join('')}
    </div>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>

  <section aria-label="Environment and the wider picture">
    <h2>Environment and the wider picture</h2>
    <div class="fact-list">
      ${ENVIRONMENT_2024.map((e) => `<div class="fact-row"><span>${e.item}</span><span><strong>${e.value}</strong> · ${e.note}</span></div>`).join('')}
    </div>
    <h2>Grain, 2024</h2>
    <table class="data-table">
      <thead><tr><th>Crop</th><th class="num">Million tons</th><th class="num">Change</th></tr></thead>
      <tbody>
        ${GRAIN_2024.map((g) => `<tr><td>${g.item}</td><td class="num">${g.value.toFixed(2)}</td><td class="num">${g.growth > 0 ? '+' : ''}${pct(g.growth)}</td></tr>`).join('')}
      </tbody>
    </table>
    <p class="section-intro">Total grain output reached 706.50 million tons in 2024, up 1.6% — the first time it passed 700 million tons.</p>
    ${sourceLine('NBS, Statistical Communiqué 2024.')}
  </section>`;
}

// ---------- Sources ----------

export function renderSources() {
  return `
  <section class="hero compact">
    <p class="kicker">Sources &amp; notes</p>
    <h1>Where every figure comes from</h1>
    <p class="lede">Each figure on this site is a published official statistic. This page lists the source of every dataset, and how the figures were handled.</p>
  </section>

  <section aria-label="Sources">
    <h2>Sources</h2>
    <div class="source-list">
      ${SOURCES.map((s) => `<article class="source-card"><h3>${s.covers}</h3>`
        + `<p><strong>${s.publication}</strong></p>`
        + `<p>${s.publisher} · ${s.date}</p></article>`).join('')}
    </div>
  </section>

  <section aria-label="How to read the figures">
    <h2>How to read the figures</h2>
    <div class="fact-list">
      <div class="fact-row"><span>Preliminary estimates</span><span>Levels are the preliminary estimates as published in each year’s communiqué. The statistics office later revises them — for example, 2024 GDP was revised to ¥134.81 trillion in December 2025, growth still 5.0%.</span></div>
      <div class="fact-row"><span>Coverage</span><span>Figures exclude Hong Kong SAR, Macao SAR and Taiwan Province, as in the communiqués.</span></div>
      <div class="fact-row"><span>Rounding</span><span>Sub-items may not add exactly to totals because of rounding, as the communiqués note.</span></div>
      <div class="fact-row"><span>Growth rates</span><span>Growth rates are at constant prices; levels are at current prices.</span></div>
      <div class="fact-row"><span>Exchange rate</span><span>The 2024 average rate was 7.1217 yuan to one US dollar (NBS, Statistical Communiqué 2024).</span></div>
      <div class="fact-row"><span>Regional GDP</span><span>Regional figures are compiled by local statistical offices and do not sum exactly to the national total.</span></div>
    </div>
  </section>`;
}
