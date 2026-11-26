// StatAtlas page renderers. Each view returns { html, mount } — html is a
// string for the #app container, mount() runs after insertion to draw the
// charts and wire the page's own controls. All numbers come from data.js.

function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function fmtShare(gdp) {
  return ((gdp / ATLAS.nationalGdp) * 100).toFixed(2) + "%";
}

function kpiGrid(cards) {
  return `<div class="kpi-grid">${cards
    .map(
      (c) => `<article class="kpi">
        <p class="kpi-label">${esc(c.label)}</p>
        <p class="kpi-value">${esc(c.value)}</p>
        <p class="kpi-sub">${esc(c.sub)}</p>
        <p class="kpi-source">${esc(c.source)}</p>
      </article>`
    )
    .join("")}</div>`;
}

function chartCard(id, title, caption) {
  return `<section class="card chart-card">
    <h3>${esc(title)}</h3>
    <div id="${id}" class="chart-slot"></div>
    <p class="caption">${esc(caption)}</p>
  </section>`;
}

const Views = {
  overview() {
    const top5 = ATLAS.provinces.slice(0, 5);
    const html = `
      <section class="hero">
        <p class="hero-eyebrow">National statistics · Reference year ${ATLAS.meta.refYear}</p>
        <h2>China in numbers</h2>
        <p class="hero-lede">The headline figures for the world's second-largest economy and its
        1.41 billion people — output, people, prices, trade and regions — each with its source and year.</p>
      </section>
      ${kpiGrid(ATLAS.kpis)}
      <div class="two-col">
        ${chartCard("ov-gdp", "GDP, 2015–2024", "Trillion yuan at current prices. Source: NBS, 2025 communiqué (2020–2024 on the fifth economic-census revised basis).")}
        ${chartCard("ov-pop", "Population, 2015–2024", "End-year population, million. Source: NBS, 2025 communiqué. The total peaked in 2021 and has eased since.")}
      </div>
      <div class="two-col">
        <section class="card chart-card">
          <h3>Largest provincial economies, 2024</h3>
          <div id="ov-prov" class="chart-slot"></div>
          <p class="caption">Trillion yuan, preliminary. Guangdong has ranked first for 36 straight years.
          Full table on the <a href="#/regions">Regions page</a>. Source: provincial bulletins, Jan–Feb 2025.</p>
        </section>
        <section class="card">
          <h3>Latest release</h3>
          <p class="release-name">${esc(ATLAS.meta.latestRelease)}</p>
          <p class="release-date">National Bureau of Statistics · ${esc(ATLAS.meta.latestReleaseDate)}</p>
          <p>The annual communiqué is the single release every figure on this site is anchored to:
          it sets out the year's GDP, population, prices, employment, trade and retail sales, and the
          revised ten-year series behind the charts.</p>
          <h4 class="mini-head">At a glance, 2024</h4>
          <table class="glance">
            <tr><td>GDP growth (real)</td><td>+5.0%</td></tr>
            <tr><td>Births / deaths</td><td>9.54 m / 10.93 m</td></tr>
            <tr><td>Urbanisation rate</td><td>67.00%</td></tr>
            <tr><td>Grain output</td><td>706.5 Mt</td></tr>
            <tr><td>Goods trade surplus</td><td>$992 bn</td></tr>
          </table>
          <p class="caption">Source: NBS, 2024 communiqué. Definitions and caveats are on the
          <a href="#/methods">Sources &amp; methods</a> page.</p>
        </section>
      </div>`;
    return {
      html,
      mount() {
        barChart(document.getElementById("ov-gdp"), {
          labels: ATLAS.years.map(String),
          values: ATLAS.gdpLevel,
          format: (v) => "¥" + Math.round(v) + "tn",
          color: CHART.accent,
          aria: "Bar chart of China's GDP 2015 to 2024",
        });
        lineChart(document.getElementById("ov-pop"), {
          labels: ATLAS.years.map(String),
          values: ATLAS.popLevel,
          format: (v) => fmtInt(v) + " m",
          min: 1350,
          max: 1450,
          color: CHART.teal,
          aria: "Line chart of China's population 2015 to 2024",
        });
        hBarChart(document.getElementById("ov-prov"), {
          items: top5.map((p) => ({ label: p.name, value: p.gdp, note: p.region + " · " + fmtShare(p.gdp) + " of national GDP" })),
          format: (v) => "¥" + v.toFixed(2) + " tn",
          color: CHART.ink,
          aria: "Horizontal bar chart of the five largest provincial economies",
        });
      },
    };
  },

  economy() {
    const html = `
      <section class="page-head">
        <h2>Economy</h2>
        <p>Output, its growth rate and its sector mix, plus the trade and spending figures that
        show how the economy connects to households and the rest of the world.</p>
      </section>
      <section class="card chart-card">
        <div class="card-head">
          <h3>GDP 2015–2024</h3>
          <div class="toggle" role="group" aria-label="GDP chart mode">
            <button type="button" id="gdp-mode-level" class="toggle-btn active">Level (¥ tn)</button>
            <button type="button" id="gdp-mode-growth" class="toggle-btn">Growth rate (%)</button>
          </div>
        </div>
        <div id="ec-gdp" class="chart-slot"></div>
        <p class="caption" id="ec-gdp-caption">Trillion yuan at current prices. Source: NBS, 2025 communiqué.</p>
      </section>
      <div class="two-col">
        <section class="card chart-card">
          <h3>What the economy is made of, 2024</h3>
          <div id="ec-donut" class="chart-slot"></div>
          <p class="caption">Shares of GDP by sector. Services passed half of GDP in 2015 and reached
          56.7% in 2024. Source: NBS, 2024 communiqué.</p>
        </section>
        <section class="card chart-card">
          <h3>Growth through 2024</h3>
          <div id="ec-quarters" class="chart-slot"></div>
          <p class="caption">Real GDP growth by quarter, year on year (%). Growth firmed to 5.4% in the
          fourth quarter. Source: NBS, 2024 communiqué.</p>
        </section>
      </div>
      <h3 class="section-head">Trade, spending and the harvest, 2024</h3>
      ${kpiGrid(ATLAS.economyCards)}`;
    return {
      html,
      mount() {
        const slot = document.getElementById("ec-gdp");
        const caption = document.getElementById("ec-gdp-caption");
        const btnLevel = document.getElementById("gdp-mode-level");
        const btnGrowth = document.getElementById("gdp-mode-growth");
        function drawLevel() {
          barChart(slot, {
            labels: ATLAS.years.map(String),
            values: ATLAS.gdpLevel,
            format: (v) => "¥" + Math.round(v) + "tn",
            color: CHART.accent,
            aria: "Bar chart of GDP level 2015 to 2024",
          });
          caption.textContent = "Trillion yuan at current prices. Source: NBS, 2025 communiqué (2020–2024 revised basis).";
          btnLevel.classList.add("active");
          btnGrowth.classList.remove("active");
        }
        function drawGrowth() {
          lineChart(slot, {
            labels: ATLAS.years.map(String),
            values: ATLAS.gdpGrowth,
            format: (v) => v.toFixed(1) + "%",
            color: CHART.gold,
            min: 0,
            aria: "Line chart of real GDP growth 2015 to 2024",
          });
          caption.textContent = "Real growth, % year on year, at constant prices. 2015–2019 as originally published. Source: NBS.";
          btnGrowth.classList.add("active");
          btnLevel.classList.remove("active");
        }
        btnLevel.addEventListener("click", drawLevel);
        btnGrowth.addEventListener("click", drawGrowth);
        drawLevel();
        donutChart(document.getElementById("ec-donut"), { parts: ATLAS.sectors });
        barChart(document.getElementById("ec-quarters"), {
          labels: ATLAS.gdpQuarters2024.map((d) => d.q + " 2024"),
          values: ATLAS.gdpQuarters2024.map((d) => d.growth),
          format: (v) => v.toFixed(1) + "%",
          color: CHART.teal,
          height: 240,
          aria: "Bar chart of quarterly GDP growth in 2024",
        });
      },
    };
  },

  people() {
    const html = `
      <section class="page-head">
        <h2>People</h2>
        <p>China's population peaked in 2021. The story since is a slow decline, a first rise in
        births in seven years, and a steadily older age structure.</p>
      </section>
      <div class="two-col">
        ${chartCard("pp-pop", "Population, 2015–2024", "End-year population, million. Source: NBS, 2025 communiqué. 2024 is the third straight year of decline.")}
        <section class="card chart-card">
          <h3>Age structure, end-2024</h3>
          <div id="pp-age" class="chart-slot"></div>
          <p class="caption">Share of population by age band. The 65+ band (15.6%) sits inside the 60+
          band, so the first three bars sum to 100%. Source: NBS, 2024 communiqué, Table 1.</p>
        </section>
      </div>
      ${kpiGrid(ATLAS.peopleCards)}
      <section class="card prose">
        <h3>Reading the population figures</h3>
        <p>Births rose in 2024 for the first time since 2017 — 9.54 million, up 0.52 million on 2023,
        helped by a zodiac preference for the Year of the Dragon — but deaths of 10.93 million still
        left a natural decrease of 1.39 million. The working-age population (16–59) is 857.98 million,
        60.9% of the total, and the 60-and-over group passed 310 million, 22.0% of everyone. Urban
        residents number 943.50 million, an urbanisation rate of 67.00%.</p>
        <p class="caption">Source: NBS, Statistical Communiqué on 2024, 28 February 2025.</p>
      </section>`;
    return {
      html,
      mount() {
        lineChart(document.getElementById("pp-pop"), {
          labels: ATLAS.years.map(String),
          values: ATLAS.popLevel,
          format: (v) => fmtInt(v) + " m",
          min: 1350,
          max: 1450,
          color: CHART.teal,
          aria: "Line chart of China's population 2015 to 2024",
        });
        hBarChart(document.getElementById("pp-age"), {
          items: ATLAS.ageBands.map((b) => ({
            label: b.label,
            value: b.share,
            note: fmtInt(b.people) + " million people",
          })),
          format: (v) => v.toFixed(1) + "%",
          color: CHART.gold,
          max: 70,
          aria: "Horizontal bar chart of population share by age band",
        });
      },
    };
  },

  regions() {
    const html = `
      <section class="page-head">
        <h2>Regions</h2>
        <p>The 18 largest provincial economies of 2024. Together they produce about 83% of national
        GDP (¥112.25 tn of ¥134.91 tn); the full 31-province table is published by the NBS and the
        provincial bureaus.</p>
      </section>
      <section class="card chart-card">
        <h3>Top 10 provinces by GDP, 2024</h3>
        <div id="rg-bars" class="chart-slot"></div>
        <p class="caption">Trillion yuan, preliminary. Source: provincial statistical bulletins, Jan–Feb 2025.</p>
      </section>
      <section class="card">
        <div class="card-head wrap-head">
          <h3>Provincial GDP table</h3>
          <div class="controls">
            <label class="control">Search
              <input type="search" id="rg-search" placeholder="Province name…" autocomplete="off">
            </label>
            <label class="control">Region
              <select id="rg-region">
                <option value="All">All regions</option>
                <option value="East">East</option>
                <option value="Central">Central</option>
                <option value="West">West</option>
                <option value="Northeast">Northeast</option>
              </select>
            </label>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data" id="rg-table">
            <thead><tr>
              <th data-key="rank" class="sortable">Rank</th>
              <th data-key="name" class="sortable">Province</th>
              <th data-key="region" class="sortable">Region</th>
              <th data-key="gdp" class="sortable sorted-desc">GDP (¥ tn)</th>
              <th data-key="share" class="sortable">Share of national GDP</th>
              <th data-key="growth" class="sortable">Real growth</th>
            </tr></thead>
            <tbody id="rg-body"></tbody>
          </table>
        </div>
        <p class="caption" id="rg-count"></p>
        <p class="caption">Click a column header to sort. Growth is the real rate published by each
        provincial bulletin; “—” means the bulletin figure was not carried into this table.
        Source: provincial statistical bulletins, Jan–Feb 2025; national GDP ¥134.91 tn (NBS).</p>
      </section>`;
    return {
      html,
      mount() {
        hBarChart(document.getElementById("rg-bars"), {
          items: ATLAS.provinces.slice(0, 10).map((p) => ({ label: p.name, value: p.gdp, note: p.region })),
          format: (v) => "¥" + v.toFixed(2) + " tn",
          color: CHART.ink,
          aria: "Horizontal bar chart of the top ten provinces by GDP",
        });
        RegionsTable.init();
      },
    };
  },

  compare() {
    const html = `
      <section class="page-head">
        <h2>China and the world</h2>
        <p>The five largest economies in 2024, on World Bank figures in current US dollars.
        Switch the measure to see how the ranking changes: India leads on people,
        the United States on output per person, China on neither — and second on output.</p>
      </section>
      <section class="card chart-card">
        <div class="card-head">
          <h3 id="cp-title">GDP, 2024 (current US$)</h3>
          <div class="toggle" role="group" aria-label="Comparison measure">
            <button type="button" class="toggle-btn cp-btn active" data-metric="gdp">GDP</button>
            <button type="button" class="toggle-btn cp-btn" data-metric="perCapita">GDP per capita</button>
            <button type="button" class="toggle-btn cp-btn" data-metric="pop">Population</button>
          </div>
        </div>
        <div id="cp-chart" class="chart-slot"></div>
        <p class="caption">Source: World Bank, World Development Indicators, 2024. China's population
        here is the WDI figure (1,409.0 m); the NBS figure used elsewhere on this site is 1,408.28 m.</p>
      </section>
      <section class="card">
        <h3>The five largest economies, 2024</h3>
        <div class="table-wrap">
          <table class="data" id="cp-table">
            <thead><tr><th>Country</th><th>GDP (US$ tn)</th><th>GDP per capita (US$)</th><th>Population (m)</th></tr></thead>
            <tbody>${ATLAS.countries
              .map(
                (c) => `<tr${c.name === "China" ? ' class="hl"' : ""}>
                  <td>${esc(c.name)}</td><td>$${c.gdp.toFixed(2)} tn</td>
                  <td>$${fmtInt(c.perCapita)}</td><td>${fmtInt(c.pop)}</td></tr>`
              )
              .join("")}</tbody>
          </table>
        </div>
        <p class="caption">At purchasing-power parity the order changes: China's GDP (PPP) of about
        $38.2 tn is the world's largest. Market-exchange-rate figures are shown because they are the
        ones trade and finance settle in. Source: World Bank WDI, 2024.</p>
      </section>`;
    return {
      html,
      mount() {
        const metrics = {
          gdp: { title: "GDP, 2024 (current US$)", key: "gdp", format: (v) => "$" + v.toFixed(2) + " tn" },
          perCapita: { title: "GDP per capita, 2024 (current US$)", key: "perCapita", format: (v) => "$" + fmtInt(v) },
          pop: { title: "Population, 2024", key: "pop", format: (v) => fmtInt(v) + " m" },
        };
        const slot = document.getElementById("cp-chart");
        const title = document.getElementById("cp-title");
        function draw(name) {
          const m = metrics[name];
          const items = [...ATLAS.countries]
            .sort((a, b) => b[m.key] - a[m.key])
            .map((c) => ({
              label: c.name,
              value: c[m.key],
              color: c.name === "China" ? CHART.accent : CHART.ink,
              note: name === "gdp" ? "GDP per capita $" + fmtInt(c.perCapita) : "GDP $" + c.gdp.toFixed(2) + " tn",
            }));
          hBarChart(slot, { items, format: m.format, aria: "Horizontal bar chart comparing countries by " + name });
          title.textContent = m.title;
          document.querySelectorAll(".cp-btn").forEach((b) => b.classList.toggle("active", b.dataset.metric === name));
        }
        document.querySelectorAll(".cp-btn").forEach((b) =>
          b.addEventListener("click", () => draw(b.dataset.metric))
        );
        draw("gdp");
      },
    };
  },

  methods() {
    const html = `
      <section class="page-head">
        <h2>Sources &amp; methods</h2>
        <p>Where every figure comes from, and the conventions to keep in mind when comparing them.</p>
      </section>
      <section class="card prose">
        <h3>Sources</h3>
        ${ATLAS.sources
          .map(
            (s) => `<div class="source-item">
              <p class="source-name">${esc(s.name)}</p>
              <p class="source-meta">${esc(s.by)} · ${esc(s.date)}</p>
              <p>${esc(s.covers)}</p>
            </div>`
          )
          .join("")}
        <h3>How to read the figures</h3>
        <ul class="notes">
          <li><strong>Money values</strong> are at current prices unless a figure is labelled a growth
          rate; growth rates are at constant prices (real terms).</li>
          <li><strong>Revised basis:</strong> national GDP for 2020–2024 is on the fifth economic-census
          revised basis published with the 2024 communiqué; growth rates for 2015–2019 are as originally
          published.</li>
          <li><strong>Provincial GDP</strong> is preliminary, from provincial bulletins of Jan–Feb 2025.
          Provincial figures sum to slightly less than the national total because of differing
          accounting coverage; shares on the Regions page are computed against national GDP.</li>
          <li><strong>Two population totals:</strong> the national pages use the NBS end-2024 figure of
          1,408.28 million. The World Bank's WDI carries 1,409.0 million for China in 2024; the Compare
          page uses WDI throughout so its five countries share one method.</li>
          <li><strong>Age bands</strong> follow the communiqué's Table 1: ages 0–15, 16–59 and 60+,
          with 65+ shown as a subset of the 60+ band.</li>
          <li><strong>Trade surplus</strong> is quoted in US dollars ($992 bn) as published; the yuan
          totals for exports and imports are customs figures carried in the communiqué.</li>
        </ul>
        <h3>About StatAtlas</h3>
        <p>StatAtlas is an independent reading of published official statistics, built as a static
        site: no database, no tracking, nothing loaded from the network. Figures are reproduced from
        the releases above; for decisions, cite the original release, not this page.</p>
      </section>`;
    return { html, mount() {} };
  },
};

// Regions table state and rendering, kept apart from the view so the search
// box, region filter and column sorting can re-render just the table body.
const RegionsTable = {
  state: { query: "", region: "All", key: "gdp", dir: -1 },
  rows() {
    const st = this.state;
    let rows = ATLAS.provinces.map((p, i) => ({ ...p, rank: i + 1, share: (p.gdp / ATLAS.nationalGdp) * 100 }));
    if (st.region !== "All") rows = rows.filter((r) => r.region === st.region);
    if (st.query) rows = rows.filter((r) => r.name.toLowerCase().includes(st.query));
    const k = st.key;
    rows.sort((a, b) => {
      const av = a[k], bv = b[k];
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * st.dir;
    });
    return rows;
  },
  render() {
    const body = document.getElementById("rg-body");
    const rows = this.rows();
    body.innerHTML = rows
      .map(
        (r) => `<tr>
          <td>${r.rank}</td><td>${esc(r.name)}</td><td>${esc(r.region)}</td>
          <td>¥${r.gdp.toFixed(2)} tn</td><td>${r.share.toFixed(2)}%</td>
          <td>${r.growth === null ? "—" : "+" + r.growth.toFixed(1) + "%"}</td></tr>`
      )
      .join("");
    document.getElementById("rg-count").textContent =
      rows.length === 0
        ? "No province matches that search — try a different name or region."
        : `Showing ${rows.length} of ${ATLAS.provinces.length} provinces.`;
    document.querySelectorAll("#rg-table th").forEach((th) => {
      th.classList.toggle("sorted-desc", th.dataset.key === this.state.key && this.state.dir === -1);
      th.classList.toggle("sorted-asc", th.dataset.key === this.state.key && this.state.dir === 1);
    });
  },
  init() {
    this.state = { query: "", region: "All", key: "gdp", dir: -1 };
    document.getElementById("rg-search").addEventListener("input", (e) => {
      this.state.query = e.target.value.trim().toLowerCase();
      this.render();
    });
    document.getElementById("rg-region").addEventListener("change", (e) => {
      this.state.region = e.target.value;
      this.render();
    });
    document.querySelectorAll("#rg-table th.sortable").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.key;
        if (this.state.key === key) this.state.dir *= -1;
        else {
          this.state.key = key;
          this.state.dir = key === "name" || key === "region" ? 1 : -1;
        }
        this.render();
      });
    });
    this.render();
  },
};
