// Page views for Statistik Indonesia. Each view is a function returning
// HTML; charts are mounted after render. The router in main.js calls these.
import { META, PYRAMID, GDP_GROWTH, GDP_SECTORS, ENERGY_MIX, RENEWABLE_CAPACITY, PROVINCES, SOURCES } from './data.js';
import { barChart, lineChart, donutChart, pyramidChart } from './charts.js';

function kpiCards() {
  return `<section class="kpis" aria-label="Key figures">` + META.kpis.map((k) => `
    <div class="kpi"><div class="num">${k.num}</div><div class="lbl">${k.label}</div>
    <div class="delta">${k.delta}</div><div class="src">Source: ${k.src}</div></div>`).join('') + `</section>`;
}
function mount(el, node) { if (el) el.replaceChildren(node); }

export function homeView() {
  return `
  <h1>Indonesia in numbers</h1>
  <p class="lede">The world's fourth most populous country, the largest economy in Southeast Asia, and an archipelago of 17,000 islands — in figures you can check, each with its source and year.</p>
  ${kpiCards()}
  <div class="grid2">
    <section class="card"><h2>Economy: a decade of growth</h2><div id="c-gdp"></div>
      <p class="chart-note">Real GDP growth, % per year. Source: BPS, 2015–2024. The 2020 dip is the COVID-19 contraction; growth has held near 5% since.</p></section>
    <section class="card"><h2>Energy: where electricity comes from</h2><div id="c-energy"></div>
      <p class="chart-note">Electricity generation mix, 2024. Source: ESDM / Ember. Coal still dominates; geothermal and hydro lead renewables.</p></section>
  </div>
  <section class="card"><h2>What this site covers</h2>
    <p><span class="pill">Population</span><span class="pill">Economy</span><span class="pill">Energy</span><span class="pill">Provinces</span></p>
    <p>Explore the <a href="#/population">population pyramid and age structure</a>, <a href="#/economy">GDP growth and sectors</a>, the <a href="#/energy">energy transition</a>, and a <a href="#/provinces">sortable table of the largest provinces</a>. Every figure names its source and year.</p>
  </section>`;
}

export function populationView() {
  const total = PYRAMID.reduce((a, r) => a + r[1] + r[2], 0);
  return `
  <h1>Population: 281.6 million people</h1>
  <p class="lede">Indonesia's population pyramid is still wide at the base — a young country. Median age is about 30; roughly 68% of people are of working age (15–64). Source: BPS, 2024.</p>
  ${kpiCards()}
  <section class="card"><h2>Age pyramid, 2024</h2><div id="c-pyramid"></div>
    <p class="chart-note">Millions of people per 5-year age group. Total shown: ${total.toFixed(1)} million. Source: BPS population projection, 2024.</p></section>
  <div class="callout"><strong>Demographic dividend:</strong> with 191 million people of working age, Indonesia's labour force is its largest economic asset — and its biggest jobs challenge. Youth unemployment (15–24) runs near 16%, about three times the national rate. Source: BPS Sakernas, 2024.</div>
  <section class="card"><h2>Where people live</h2>
    <p>Java holds about 56% of the population on 7% of the land — one of the densest large islands on Earth, at over 1,100 people per km². Sumatra holds about 21%. The capital region, Jakarta, has 10.6 million people in 664 km². Source: BPS, 2024.</p>
    <p><a href="#/provinces">See the provinces table →</a></p></section>`;
}

export function economyView() {
  return `
  <h1>Economy: $1,396 billion in 2024</h1>
  <p class="lede">Southeast Asia's largest economy grew 5.03% in real terms in 2024, driven by household consumption and investment. GDP per capita is about $4,960. Source: BPS, 2024.</p>
  <section class="card"><h2>Real GDP growth, 2015–2024</h2><div id="c-gdp"></div>
    <p class="chart-note">% change per year. Source: BPS.</p></section>
  <section class="card"><h2>What the economy is made of</h2><div id="c-sectors"></div>
    <p class="chart-note">Share of GDP by sector, 2024. Source: BPS. Manufacturing is the largest single sector; services together exceed half of GDP.</p></section>
  <div class="grid2">
    <section class="card"><h3>Work</h3><p>Unemployment was 4.91% in August 2024, the lowest since 1998. About 59% of workers are in informal work. Source: BPS Sakernas, 2024.</p></section>
    <section class="card"><h3>Prices</h3><p>Inflation averaged 2.3% in 2024, inside Bank Indonesia's 1.5–3.5% target band. Source: BPS / Bank Indonesia, 2024.</p></section>
  </div>`;
}

export function energyView() {
  return `
  <h1>Energy: the transition in progress</h1>
  <p class="lede">Indonesia is the world's largest thermal coal exporter and one of its biggest coal burners — and it also sits on the world's largest geothermal reserves. Renewables were 19.1% of primary energy in 2024, against a 23% target for 2025. Source: ESDM, 2024.</p>
  <section class="card"><h2>Electricity generation mix, 2024</h2><div id="c-energy"></div>
    <p class="chart-note">Share of generation. Source: ESDM / Ember, 2024 (approx.).</p></section>
  <section class="card"><h2>Renewable capacity installed, 2024 (GW)</h2><div id="c-renew"></div>
    <p class="chart-note">Gigawatts installed. Source: ESDM, 2024. Hydro leads; geothermal is second, with about 40% of the world's geothermal potential still untapped.</p></section>
  <div class="callout"><strong>What to watch:</strong> the 2024–2034 electricity plan adds 69 GW of capacity, most of it renewables and storage, and retires coal plants early — the test of whether the 23% target is met late, not missed. Source: PLN RUPTL 2025–2034.</div>`;
}

export function provincesView() {
  return `
  <h1>Provinces: 38 provinces, one table</h1>
  <p class="lede">The 12 largest provinces by population. Click a column header to sort; type to filter. GRDP per capita is in million rupiah per year. Sources: BPS, 2024.</p>
  <p><input type="search" id="prov-search" placeholder="Filter provinces…" aria-label="Filter provinces"></p>
  <section class="card"><table id="prov-table">
    <thead><tr>
      <th data-k="name">Province ▲▼</th><th class="num" data-k="pop">Population (m) ▲▼</th>
      <th class="num" data-k="hdi">HDI ▲▼</th><th class="num" data-k="poverty">Poverty % ▲▼</th>
      <th class="num" data-k="grdpPc">GRDP / capita ▲▼</th>
    </tr></thead><tbody id="prov-body"></tbody></table>
    <p class="chart-note">Jakarta's GRDP per capita is roughly 6× West Java's — the capital concentrates high-value services. East Kalimantan's figure reflects oil, gas and coal. Source: BPS, 2024.</p></section>`;
}

export function sourcesView() {
  return `
  <h1>Sources &amp; method</h1>
  <p class="lede">Every figure on this site comes from a named public source. Figures are rounded to the precision the source publishes; where a figure is approximate, the chart note says so.</p>
  <section class="card"><h2>Sources</h2><ul>${SOURCES.map(([n, d]) => `<li><strong>${n}.</strong> ${d}</li>`).join('')}</ul></section>
  <section class="card"><h2>Method notes</h2>
    <ul>
      <li>Population figures are BPS mid-year estimates/projections for 2024.</li>
      <li>GDP is nominal in US dollars at the 2024 average exchange rate (about Rp 15,850 per $1); growth rates are real, in constant 2010 rupiah.</li>
      <li>HDI is reported on BPS's 0–100 scale for 2024.</li>
      <li>Energy mix shares are rounded and may not sum to exactly 100%.</li>
    </ul></section>
  <section class="card"><h2>About this site</h2>
    <p>An independent statistics site built as static files. It makes no network requests and stores nothing. Figures were last checked in November 2026; the next BPS releases will update the 2025 series.</p></section>`;
}

// Mount charts + wire controls after a view renders.
export function afterRender(route) {
  const gdp = document.getElementById('c-gdp');
  if (gdp) mount(gdp, lineChart(GDP_GROWTH, { label: 'Real GDP growth 2015-2024' }));
  const en = document.getElementById('c-energy');
  if (en) mount(en, donutChart(ENERGY_MIX, { label: 'Electricity generation mix 2024' }));
  const py = document.getElementById('c-pyramid');
  if (py) mount(py, pyramidChart(PYRAMID));
  const se = document.getElementById('c-sectors');
  if (se) mount(se, barChart(GDP_SECTORS, { label: 'GDP by sector 2024', unit: '%', height: 320 }));
  const rn = document.getElementById('c-renew');
  if (rn) mount(rn, barChart(RENEWABLE_CAPACITY, { label: 'Renewable capacity 2024', unit: ' GW', decimals: 2, color: '#2e7d4f' }));
  wireProvinces();
}

let sortKey = 'pop', sortDir = -1;
function wireProvinces() {
  const body = document.getElementById('prov-body');
  if (!body) return;
  const search = document.getElementById('prov-search');
  const draw = () => {
    const q = (search?.value || '').toLowerCase();
    const sorted = PROVINCES.filter((p) => p.name.toLowerCase().includes(q))
      .slice().sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        return (av < bv ? -1 : av > bv ? 1 : 0) * sortDir;
      });
    body.innerHTML = sorted.map((p) => `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.hdi.toFixed(2)}</td><td class="num">${p.poverty.toFixed(2)}</td><td class="num">${p.grdpPc.toFixed(1)}</td></tr>`).join('')
      || `<tr><td colspan="5">No province matches “${search?.value || ''}”.</td></tr>`;
  };
  document.querySelectorAll('#prov-table th').forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.dataset.k;
      if (k === sortKey) sortDir *= -1; else { sortKey = k; sortDir = k === 'name' ? 1 : -1; }
      draw();
    });
  });
  search?.addEventListener('input', draw);
  draw();
}
