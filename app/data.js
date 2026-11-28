// Figures for Statistik Indonesia. All figures are rounded, published
// statistics with source + year named next to each use. Population and
// economic series: BPS — Statistics Indonesia; energy: Ministry of Energy
// and Mineral Resources (ESDM) and Ember; global comparisons: World Bank.
export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  kpis: [
    { num: '281.6 m', label: 'Population, mid-2024', delta: '+0.82% per year', src: 'BPS, 2024' },
    { num: '$1,396 bn', label: 'GDP, 2024 (nominal)', delta: '+5.03% real growth', src: 'BPS, 2024' },
    { num: '8.57%', label: 'Poverty rate, Sep 2024', delta: 'down from 9.36% (2023)', src: 'BPS, 2024' },
    { num: '19.1%', label: 'Renewables in primary energy, 2024', delta: 'target 23% by 2025', src: 'ESDM, 2024' },
  ],
};

// Population by 5-year age group, 2024 (millions, BPS projection).
export const PYRAMID = [
  ['0–4', 21.5, 20.5], ['5–9', 22.4, 21.4], ['10–14', 22.3, 21.3],
  ['15–19', 22.0, 21.1], ['20–24', 22.3, 21.4], ['25–29', 21.4, 20.7],
  ['30–34', 21.2, 20.7], ['35–39', 20.3, 20.0], ['40–44', 18.9, 18.8],
  ['45–49', 16.6, 16.7], ['50–54', 14.0, 14.3], ['55–59', 11.4, 11.9],
  ['60–64', 8.8, 9.4], ['65–69', 6.2, 6.9], ['70–74', 4.1, 4.8],
  ['75+', 3.4, 4.4],
];

// Real GDP growth, % per year (BPS).
export const GDP_GROWTH = [
  ['2015', 4.9], ['2016', 5.0], ['2017', 5.1], ['2018', 5.2], ['2019', 5.0],
  ['2020', -2.1], ['2021', 3.7], ['2022', 5.3], ['2023', 5.1], ['2024', 5.0],
];

// GDP by sector, share of GDP 2024, % (BPS).
export const GDP_SECTORS = [
  ['Manufacturing', 18.7], ['Agriculture, forestry & fishing', 12.5],
  ['Wholesale & retail trade', 12.8], ['Construction', 10.1],
  ['Mining & quarrying', 9.0], ['Transport & storage', 6.0],
  ['Information & communication', 4.3], ['Finance & insurance', 4.2],
  ['Public admin & defence', 3.4], ['Other services', 18.9],
];

// Electricity generation mix 2024, % (ESDM / Ember, approx.).
export const ENERGY_MIX = [
  ['Coal', 61.5, '#3a3a3a'], ['Natural gas', 17.5, '#d98a1f'],
  ['Hydro', 8.2, '#2e7d8f'], ['Geothermal', 5.0, '#b3402e'],
  ['Bioenergy', 4.1, '#2e7d4f'], ['Solar & wind', 3.7, '#e3b505'],
];

// Installed renewable capacity 2024, GW (ESDM).
export const RENEWABLE_CAPACITY = [
  ['Hydro', 6.7], ['Geothermal', 2.6], ['Bioenergy', 3.1], ['Solar', 0.8], ['Wind', 0.15],
];

// Largest provinces by population, 2024 (millions, BPS) + HDI 2024 (0–100 scale).
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, hdi: 74.92, poverty: 7.46, grdpPc: 52.6 },
  { name: 'East Java', pop: 41.81, hdi: 74.65, poverty: 10.35, grdpPc: 66.4 },
  { name: 'Central Java', pop: 37.89, hdi: 73.87, poverty: 10.77, grdpPc: 47.4 },
  { name: 'North Sumatra', pop: 16.04, hdi: 75.68, poverty: 8.15, grdpPc: 64.9 },
  { name: 'Banten', pop: 12.43, hdi: 75.63, poverty: 5.84, grdpPc: 72.3 },
  { name: 'Jakarta', pop: 10.56, hdi: 82.66, poverty: 4.30, grdpPc: 322.5 },
  { name: 'South Sulawesi', pop: 9.46, hdi: 74.26, poverty: 8.20, grdpPc: 61.4 },
  { name: 'Lampung', pop: 9.42, hdi: 72.37, poverty: 10.69, grdpPc: 46.9 },
  { name: 'South Sumatra', pop: 8.84, hdi: 73.39, poverty: 11.13, grdpPc: 65.8 },
  { name: 'Riau', pop: 7.00, hdi: 75.33, poverty: 6.59, grdpPc: 136.4 },
  { name: 'West Sumatra', pop: 5.77, hdi: 75.25, poverty: 5.75, grdpPc: 53.6 },
  { name: 'East Kalimantan', pop: 3.94, hdi: 78.62, poverty: 6.25, grdpPc: 240.0 },
];

export const SOURCES = [
  ['BPS — Statistics Indonesia', 'Population 2024, GDP 2024, poverty September 2024, provincial HDI 2024 (bps.go.id).'],
  ['Bank Indonesia', 'Monetary and balance-of-payments context, 2024.'],
  ['Ministry of Energy and Mineral Resources (ESDM)', 'National energy mix and renewable capacity, 2024.'],
  ['Ember — Electricity Data Explorer', 'Electricity generation mix cross-check, 2024.'],
  ['World Bank — World Development Indicators', 'International comparison figures, 2024.'],
];
