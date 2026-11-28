// China in Numbers — the dataset.
//
// Every figure below is a published official statistic. The main source is
// the Statistical Communiqué of the People's Republic of China on the 2024
// National Economic and Social Development (National Bureau of Statistics of
// China, February 28, 2025); a few figures come from NBS releases of January
// 2025, noted where they appear. Levels are the preliminary estimates as
// published in each year's communiqué; later revisions exist and are noted on
// the Sources page. Figures exclude Hong Kong SAR, Macao SAR and Taiwan
// Province. Amounts in yuan unless a unit says otherwise.

export const META = {
  siteName: 'China in Numbers',
  year: 2024,
  mainSource: 'National Bureau of Statistics of China',
  mainSourceDoc: 'Statistical Communiqué of the People’s Republic of China on the 2024 National Economic and Social Development',
  mainSourceDate: 'February 28, 2025',
};

// GDP, 2020–2024 (billion yuan, preliminary estimates as published each year)
// and real year-on-year growth (%).
export const GDP_SERIES = [
  { year: 2020, gdp: 101598.6, growth: 2.3 },
  { year: 2021, gdp: 114367.0, growth: 8.1 },
  { year: 2022, gdp: 121020.7, growth: 3.0 },
  { year: 2023, gdp: 126058.2, growth: 5.2 },
  { year: 2024, gdp: 134908.4, growth: 5.0 },
];

// Real GDP growth by quarter of 2024 (% year on year).
export const GDP_QUARTERS_2024 = [
  { quarter: 'Q1', growth: 5.3 },
  { quarter: 'Q2', growth: 4.7 },
  { quarter: 'Q3', growth: 4.6 },
  { quarter: 'Q4', growth: 5.4 },
];

// Value added of the three industries, 2024 (billion yuan, share of GDP, growth).
export const SECTORS_2024 = [
  { name: 'Primary industry', value: 9141.4, share: 6.8, growth: 3.5, note: 'Agriculture, forestry, animal husbandry and fishery' },
  { name: 'Secondary industry', value: 49208.7, share: 36.5, growth: 5.3, note: 'Industry and construction' },
  { name: 'Tertiary industry', value: 76558.3, share: 56.7, growth: 5.0, note: 'Services' },
];

// Headline indicators for 2024.
export const HEADLINE_2024 = [
  { label: 'GDP', value: '¥134.91 trillion', change: '+5.0% year on year', source: 'NBS, Statistical Communiqué 2024' },
  { label: 'GDP per capita', value: '¥95,749', change: '+5.1% year on year', source: 'NBS, Statistical Communiqué 2024' },
  { label: 'Population (year-end)', value: '1,408.28 million', change: '−1.39 million on 2023', source: 'NBS, Statistical Communiqué 2024' },
  { label: 'Consumer prices (CPI)', value: '+0.2%', change: 'year on year', source: 'NBS, Statistical Communiqué 2024' },
  { label: 'Urban surveyed unemployment', value: '5.1%', change: '2024 average', source: 'NBS, Statistical Communiqué 2024' },
  { label: 'Disposable income per capita', value: '¥41,314', change: '+5.3% nominal', source: 'NBS, Statistical Communiqué 2024' },
];

// Trade in goods, 2024 (billion yuan).
export const TRADE_2024 = [
  { item: 'Total trade in goods', value: 43846.8, growth: 5.0 },
  { item: 'Exports', value: 25454.5, growth: 7.1 },
  { item: 'Imports', value: 18392.3, growth: 2.3 },
  { item: 'Trade surplus', value: 7062.3, growth: null },
  { item: 'Trade by private enterprises', value: 24332.9, growth: 8.8 },
];

// Demand: consumption and investment, 2024 (billion yuan).
export const DEMAND_2024 = [
  { item: 'Retail sales of consumer goods', value: 48789.5, growth: 3.5, note: 'NBS release, January 17, 2025' },
  { item: 'Online retail sales', value: 15228.7, growth: 7.2, note: 'NBS, Statistical Communiqué 2024' },
  { item: 'E-commerce transactions', value: 46409.1, growth: 3.9, note: 'NBS, Statistical Communiqué 2024' },
  { item: 'Fixed asset investment (excl. rural households)', value: 51437.4, growth: 3.2, note: 'NBS release, January 17, 2025' },
  { item: 'Investment in high-tech industries', value: null, growth: 8.0, note: 'NBS, Statistical Communiqué 2024' },
];

// Industry highlights, 2024.
export const INDUSTRY_2024 = [
  { item: 'Value added of industry', value: '¥40,544.2 billion', growth: '+5.7%' },
  { item: 'Manufacturing value added', value: null, growth: '+6.1%' },
  { item: 'Equipment manufacturing', value: '34.6% of above-scale industry', growth: '+7.7%' },
  { item: 'High-tech manufacturing', value: '16.3% of above-scale industry', growth: '+8.9%' },
  { item: 'New energy vehicles produced', value: '13.168 million', growth: '+38.7%' },
  { item: 'Solar cells produced', value: '0.68 billion kW', growth: '+15.7%' },
  { item: 'R&D expenditure', value: '¥3,613.0 billion (2.68% of GDP)', growth: '+8.3%' },
];

// Population at year-end, 2020–2024 (million).
export const POPULATION_SERIES = [
  { year: 2020, population: 1411.78, change: null },
  { year: 2021, population: 1412.60, change: 0.48 },
  { year: 2022, population: 1411.75, change: -0.85 },
  { year: 2023, population: 1409.67, change: -2.08 },
  { year: 2024, population: 1408.28, change: -1.39 },
];

// Population composition at the end of 2024 (million, share %).
export const POPULATION_COMPOSITION_2024 = [
  { group: 'Urban permanent residents', value: 943.50, share: 67.0 },
  { group: 'Rural residents', value: 464.78, share: 33.0 },
  { group: 'Male', value: 719.09, share: 51.1 },
  { group: 'Female', value: 689.19, share: 48.9 },
];

// Age structure at the end of 2024 (million, share %).
export const AGE_2024 = [
  { group: 'Aged 0–15', value: 239.99, share: 17.1 },
  { group: 'Aged 16–59', value: 857.98, share: 60.9 },
  { group: 'Aged 60 and above', value: 310.31, share: 22.0 },
  { group: 'Aged 65 and above', value: 220.23, share: 15.6 },
];

// Births, deaths and natural growth, 2024.
export const VITAL_2024 = [
  { item: 'Births', value: '9.54 million', rate: '6.77 per thousand' },
  { item: 'Deaths', value: '10.93 million', rate: '7.76 per thousand' },
  { item: 'Natural growth rate', value: '−0.99 per thousand', rate: 'third straight year of decline' },
];

// Employment, 2024.
export const EMPLOYMENT_2024 = [
  { item: 'Employed people', value: '734.39 million', note: '473.45 million in urban areas (64.5%)' },
  { item: 'New urban jobs created', value: '12.56 million', note: '0.12 million more than 2023' },
  { item: 'Urban surveyed unemployment rate', value: '5.1%', note: '2024 average; 5.1% at year-end' },
  { item: 'Migrant workers', value: '299.73 million', note: '+0.7% on 2023' },
  { item: 'Overall labour productivity', value: '¥173,898 per person', note: '+4.9% on 2023' },
];

// Income and spending per capita, 2024 (yuan).
export const INCOME_2024 = [
  { item: 'Disposable income, nationwide', value: 41314, growth: 5.3, real: 5.1 },
  { item: 'Disposable income, urban', value: 54188, growth: null, real: null },
  { item: 'Disposable income, rural', value: 23119, growth: null, real: null },
  { item: 'Median disposable income', value: 34707, growth: 5.1, real: null },
  { item: 'Consumption expenditure', value: 28227, growth: 5.3, real: 5.1 },
];

// Grain and farm output, 2024 (million tons).
export const GRAIN_2024 = [
  { item: 'Grain, total', value: 706.50, growth: 1.6 },
  { item: 'Rice', value: 207.53, growth: 0.5 },
  { item: 'Wheat', value: 140.10, growth: 2.6 },
  { item: 'Corn', value: 294.92, growth: 2.1 },
  { item: 'Soybean', value: 20.65, growth: -0.9 },
  { item: 'Cotton', value: 6.16, growth: 9.7 },
];

// GDP by region, 2024 (billion yuan). Regional GDPs are compiled by local
// statistical offices and do not sum exactly to the national figure.
export const REGIONS_2024 = [
  { region: 'Eastern region', gdp: 70235.6, growth: 5.0, note: 'Coastal provinces incl. Guangdong, Jiangsu, Shandong, Zhejiang' },
  { region: 'Western region', gdp: 28735.0, growth: 5.2, note: 'Inland west incl. Sichuan, Chongqing, Shaanxi' },
  { region: 'Central region', gdp: 28715.6, growth: 5.0, note: 'Inland centre incl. Henan, Hubei, Hunan, Anhui' },
  { region: 'Northeastern region', gdp: 6345.1, growth: 4.4, note: 'Liaoning, Jilin, Heilongjiang' },
];

// Major economic belts, 2024 (billion yuan). Belts overlap the four regions.
export const BELTS_2024 = [
  { belt: 'Yangtze River Economic Belt', gdp: 63022.8, growth: 5.4, note: '11 provinces and municipalities along the Yangtze' },
  { belt: 'Yangtze River Delta', gdp: 33169.1, growth: 5.5, note: 'Shanghai, Jiangsu, Zhejiang, Anhui' },
  { belt: 'Beijing–Tianjin–Hebei', gdp: 11539.4, growth: 5.2, note: 'Capital region' },
];

// Environment and energy, 2024.
export const ENVIRONMENT_2024 = [
  { item: 'Urbanisation rate (permanent residents)', value: '67.00%', note: '+0.84 points on 2023' },
  { item: 'CO₂ per ¥10,000 of GDP', value: '−3.4%', note: 'year on year' },
  { item: 'Clean-energy electricity generated', value: '3,712.6 billion kWh', note: '+16.4% on 2023' },
  { item: 'Foreign exchange reserves', value: 'US$3,202.4 billion', note: 'year-end 2024' },
];

// Sources cited across the site. Each entry: what it covers, the publication,
// the publisher and the date.
export const SOURCES = [
  { covers: 'GDP, sectors, population, prices, employment, trade, income, grain, regions, environment — all 2024 headline figures', publication: 'Statistical Communiqué of the People’s Republic of China on the 2024 National Economic and Social Development', publisher: 'National Bureau of Statistics of China', date: 'February 28, 2025' },
  { covers: 'GDP levels and growth for 2020–2023', publication: 'Statistical Communiqués on the 2020, 2021, 2022 and 2023 National Economic and Social Development (preliminary estimates as published each year)', publisher: 'National Bureau of Statistics of China', date: 'February 2021 – February 2024' },
  { covers: 'Retail sales and fixed asset investment, 2024', publication: 'NBS release on the 2024 national economy', publisher: 'National Bureau of Statistics of China', date: 'January 17, 2025' },
  { covers: 'Household income and consumption expenditure, 2024', publication: 'Households’ Income and Consumption Expenditure in 2024', publisher: 'National Bureau of Statistics of China', date: 'January 2025' },
  { covers: 'Year-end population, 2020–2023', publication: 'Statistical Communiqués 2020–2023; 2020 figure from the Seventh National Population Census', publisher: 'National Bureau of Statistics of China', date: '2020–2024' },
];

export function pct(n) { return `${Number(n).toFixed(1)}%`; }

export function formatTrillion(billionYuan) {
  return '¥' + (billionYuan / 1000).toFixed(2) + ' trillion';
}

export function formatBillion(billionYuan) {
  return '¥' + billionYuan.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' billion';
}
