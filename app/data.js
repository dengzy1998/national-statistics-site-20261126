// StatAtlas — China in Numbers. Every figure the site shows lives in this one
// file, each with its source and reference year, so the pages never hard-code
// a number. National figures: National Bureau of Statistics (NBS), Statistical
// Communiqué on 2024 National Economic and Social Development, 28 Feb 2025.
// Provincial GDP: provincial statistical bulletins, Jan–Feb 2025 (preliminary).
// World comparison: World Bank, World Development Indicators, 2024.

const ATLAS = {
  meta: {
    country: "China",
    refYear: 2024,
    latestRelease: "NBS Statistical Communiqué on 2024 National Economic and Social Development",
    latestReleaseDate: "28 February 2025",
  },

  // Headline indicators for the overview KPI band.
  kpis: [
    { label: "GDP", value: "¥134.91 tn", sub: "+5.0% real growth in 2024", source: "NBS, 2024" },
    { label: "Population", value: "1,408.28 m", sub: "down 1.39 m during 2024", source: "NBS, end-2024" },
    { label: "GDP per capita", value: "¥95,749", sub: "+5.1% on 2023", source: "NBS, 2024" },
    { label: "Urban unemployment", value: "5.1%", sub: "surveyed rate, 2024 average", source: "NBS, 2024" },
    { label: "Consumer prices", value: "+0.2%", sub: "CPI change in 2024", source: "NBS, 2024" },
    { label: "Goods trade", value: "¥43.85 tn", sub: "+5.0% on 2023", source: "NBS / Customs, 2024" },
  ],

  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],

  // GDP at current prices, trillion yuan (2020–2024 on the fifth economic
  // census revised basis). Real growth is at constant prices.
  gdpLevel: [70.25, 74.64, 83.2, 91.93, 98.65, 103.49, 117.38, 123.4, 129.43, 134.91],
  gdpGrowth: [7.0, 6.8, 6.9, 6.7, 6.0, 2.2, 8.6, 3.0, 5.2, 5.0],
  gdpQuarters2024: [
    { q: "Q1", growth: 5.3 },
    { q: "Q2", growth: 4.7 },
    { q: "Q3", growth: 4.6 },
    { q: "Q4", growth: 5.4 },
  ],

  // Sector shares of 2024 GDP (verified in the communiqué text).
  sectors: [
    { label: "Services", detail: "tertiary industry", share: 56.7, value: "¥76.56 tn" },
    { label: "Industry & construction", detail: "secondary industry", share: 36.5, value: "¥49.21 tn" },
    { label: "Agriculture", detail: "primary industry", share: 6.8, value: "¥9.14 tn" },
  ],

  economyCards: [
    { label: "Exports of goods", value: "¥25.45 tn", sub: "+7.1% on 2023", source: "Customs, 2024" },
    { label: "Imports of goods", value: "¥18.39 tn", sub: "+2.3% on 2023", source: "Customs, 2024" },
    { label: "Goods trade surplus", value: "$992 bn", sub: "largest in the world", source: "Customs, 2024" },
    { label: "Retail sales", value: "¥48.79 tn", sub: "consumer goods, +3.5%", source: "NBS, 2024" },
    { label: "Grain output", value: "706.5 Mt", sub: "+1.6%, a record harvest", source: "NBS, 2024" },
    { label: "Fixed-asset investment", value: "¥51.44 tn", sub: "+3.2% on 2023 (excl. rural households)", source: "NBS, 2024" },
  ],

  // End-year population, million people.
  popLevel: [1374.62, 1382.71, 1390.08, 1395.38, 1400.05, 1411.78, 1412.6, 1411.75, 1409.67, 1408.28],

  // Age structure, end-2024 (NBS communiqué, Table 1). The 65+ band is a
  // subset of the 60+ band, so the first three rows sum to 100%.
  ageBands: [
    { label: "Ages 0–15", people: 239.99, share: 17.1 },
    { label: "Ages 16–59", people: 857.98, share: 60.9 },
    { label: "Ages 60 and over", people: 310.31, share: 22.0 },
    { label: "of which: ages 65 and over", people: 220.23, share: 15.6 },
  ],

  peopleCards: [
    { label: "Births in 2024", value: "9.54 m", sub: "up 0.52 m — first rise since 2017", source: "NBS, 2024" },
    { label: "Deaths in 2024", value: "10.93 m", sub: "natural change −1.39 m", source: "NBS, 2024" },
    { label: "Urban share", value: "67.00%", sub: "943.50 m urban residents", source: "NBS, end-2024" },
    { label: "Working age (16–59)", value: "857.98 m", sub: "60.9% of the population", source: "NBS, end-2024" },
  ],

  // Provincial GDP 2024, trillion yuan, preliminary. Growth is real growth
  // where the provincial bulletin published it; null means not shown.
  provinces: [
    { name: "Guangdong", region: "East", gdp: 14.16, growth: 3.5 },
    { name: "Jiangsu", region: "East", gdp: 13.7, growth: 5.8 },
    { name: "Shandong", region: "East", gdp: 9.86, growth: 5.7 },
    { name: "Zhejiang", region: "East", gdp: 9.01, growth: 5.5 },
    { name: "Sichuan", region: "West", gdp: 6.47, growth: 5.7 },
    { name: "Henan", region: "Central", gdp: 6.36, growth: 5.1 },
    { name: "Hubei", region: "Central", gdp: 6.0, growth: 5.8 },
    { name: "Fujian", region: "East", gdp: 5.78, growth: 5.5 },
    { name: "Shanghai", region: "East", gdp: 5.39, growth: 5.0 },
    { name: "Hunan", region: "Central", gdp: 5.32, growth: 4.8 },
    { name: "Anhui", region: "Central", gdp: 5.01, growth: 5.8 },
    { name: "Beijing", region: "East", gdp: 4.98, growth: 5.5 },
    { name: "Hebei", region: "East", gdp: 4.5, growth: 4.5 },
    { name: "Shaanxi", region: "West", gdp: 3.55, growth: 5.3 },
    { name: "Liaoning", region: "Northeast", gdp: 3.25, growth: null },
    { name: "Chongqing", region: "West", gdp: 3.22, growth: 5.7 },
    { name: "Yunnan", region: "West", gdp: 3.14, growth: null },
    { name: "Shanxi", region: "Central", gdp: 2.55, growth: 2.3 },
  ],
  nationalGdp: 134.91,

  // World comparison, 2024, World Bank WDI (current US$). China's population
  // here is the WDI figure; the NBS figure used on the national pages is
  // 1,408.28 m — the Methods page explains the small difference.
  countries: [
    { name: "United States", gdp: 29.3, perCapita: 86170, pop: 340.0 },
    { name: "China", gdp: 18.73, perCapita: 13293, pop: 1409.0 },
    { name: "Germany", gdp: 4.69, perCapita: 56104, pop: 83.5 },
    { name: "Japan", gdp: 4.19, perCapita: 33797, pop: 124.0 },
    { name: "India", gdp: 3.76, perCapita: 2592, pop: 1450.9 },
  ],

  sources: [
    {
      name: "NBS Statistical Communiqué on 2024 National Economic and Social Development",
      by: "National Bureau of Statistics of China",
      date: "28 February 2025",
      covers: "GDP, growth, population, prices, employment, trade and retail sales for 2024, plus the 2015–2024 series as revised.",
    },
    {
      name: "Provincial statistical bulletins for 2024",
      by: "Provincial bureaus of statistics",
      date: "January–February 2025",
      covers: "Provincial GDP (preliminary) and real growth for the 18 largest provincial economies shown on the Regions page.",
    },
    {
      name: "World Development Indicators",
      by: "World Bank",
      date: "2024 reference year",
      covers: "GDP, GDP per capita and population in current US dollars for the five largest economies on the Compare page.",
    },
  ],
};
