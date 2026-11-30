const assets = {
  hero: "assets/yard-original.png",
  facility: "assets/facility-overview.png",
  copper: "assets/copper-original.png",
  aluminum: "assets/material-aluminum.png",
};

const services = [
  {
    slug: "scrap-metal-purchasing",
    title: "Scrap Metal Purchasing",
    summary: "Competitive purchasing based on current market conditions and accurate certified weighing systems.",
    image: assets.copper,
    bullets: ["Walk-in and scheduled pickups", "Grade sorting and pricing support", "Commercial volume programs"]
  },
  {
    slug: "industrial-recycling",
    title: "Industrial Metal Recycling",
    summary: "We purchase and process a wide range of ferrous and non-ferrous metals from industrial facilities, manufacturers, contractors, and commercial businesses.",
    image: assets.facility,
    bullets: ["On-site assessment", "Material flow reporting", "Dedicated account management"]
  },
  {
    slug: "factory-cleanouts",
    title: "Factory Clean-Outs",
    summary: "Complete industrial clean-out services for obsolete machinery, production waste, and surplus inventory.",
    image: assets.hero,
    bullets: ["Shift-sensitive scheduling", "Segregated recovery", "Documentation packages"]
  },
  {
    slug: "demolition-dismantling",
    title: "Demolition & Dismantling",
    summary: "Safe dismantling support for equipment, steel structures, production lines, and utility systems.",
    image: assets.facility,
    bullets: ["Site method statements", "Torching and rigging coordination", "Scrap rebate management"]
  },
  {
    slug: "container-logistics-services",
    title: "Container & Logistics Services",
    summary: "Collection containers, scheduled pickups, and timely transportation from customer facilities.",
    image: assets.aluminum,
    bullets: ["Container placement", "Pickup scheduling", "Export-ready packing"]
  },
  {
    slug: "international-metal-trading",
    title: "International Metal Trading",
    summary: "Export channels for inspected, packed, and documented metal commodities.",
    image: assets.hero,
    bullets: ["Quality control", "Container loading", "Documentation and customs coordination"]
  }
];

const materials = [
  { slug: "copper", title: "Copper", image: assets.copper, forms: ["Bare bright wire", "Bus bars", "Copper pipe", "Armored cable"], process: "Sorted by purity, stripped when practical, weighed, documented, and prepared for smelting or export." },
  { slug: "aluminum", title: "Aluminum", image: assets.aluminum, forms: ["Profiles", "Sheets", "Cast aluminum", "Wheels"], process: "Separated by alloy family, checked for attachments, compacted, and routed to domestic or export buyers." },
  { slug: "brass", title: "Brass", image: assets.copper, forms: ["Valves", "Fittings", "Turnings", "Radiators"], process: "Inspected for mixed metals, cleaned where needed, then consolidated into recoverable brass grades." },
  { slug: "stainless-steel", title: "Stainless Steel", image: assets.facility, forms: ["304", "316", "Sheet", "Tanks"], process: "Identified by grade, separated from carbon steel, and processed for mills and alloy refiners." },
  { slug: "nickel-alloys", title: "Nickel Alloys", image: assets.aluminum, forms: ["Inconel", "Monel", "Hastelloy", "High-temp alloys"], process: "Verified with analytical tools and managed as high-value specialty material." },
  { slug: "lead", title: "Lead", image: assets.facility, forms: ["Sheets", "Weights", "Cable lead", "Industrial scrap"], process: "Handled with strict containment, documentation, and approved downstream recovery partners." },
  { slug: "iron-steel", title: "Iron & Steel", image: assets.hero, forms: ["Structural steel", "Machinery", "Plate", "Turnings"], process: "Cut, sheared, sorted, and loaded for steel mills and export streams." },
  { slug: "cables-motors", title: "Cables & Motors", image: assets.copper, forms: ["Insulated cable", "Electric motors", "Transformers", "Harnesses"], process: "Recovered through grading, dismantling, and separation of copper, steel, and insulation fractions." },
];

const industries = ["Manufacturing", "Construction", "Telecommunications", "Automotive", "Energy", "Infrastructure"];

function newsCards(limit) {
  const articles = [...(window.irWeekly?.news || []), ...window.irNews];
  const unique = Array.from(new Map(articles.map(item => [item.url, item])).values());
  return unique.sort((a,b) => b.date.localeCompare(a.date)).slice(0, limit).map(({date,title,url,source}) => {
    const link = document.createElement("a");
    link.className = "arrow-link";
    link.textContent = title;
    link.href = new URL(url).protocol === "https:" ? url : "#news";
    const label = document.createElement("small");
    label.textContent = source + " | " + date;
    return '<article class="card article">' + label.outerHTML + '<h3>' + link.outerHTML + '</h3></article>';
  }).join("");
}

function cardGrid(items, type) {
  return `<div class="grid three">${items.map(item => `
    <article class="card ${type}-card">
      <img class="card-image" src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.summary || item.process}</p>
      <a class="arrow-link" href="#${type === "service" ? "services" : "materials"}/${item.slug}">View details</a>
    </article>
  `).join("")}</div>`;
}

function pricesPreview() {
  return `
    <section class="band">
      <div class="section">
        <div class="section-head">
          <div><span class="eyebrow">Market pricing</span><h2>Metal reference prices</h2></div>
        <p>Track indicative market values for common recyclable metals. Sources and price dates are listed below.</p>
        </div>
        <div class="price-table-wrap"><table class="price-table">
          <thead><tr><th>Metal</th><th>Symbol</th><th>Reference price</th><th>24h move</th><th>Unit</th></tr></thead>
          <tbody data-price-table>${renderPriceRows()}</tbody>
        </table></div>
        <div class="button-row"><a class="btn primary" href="#prices">View Price Board</a><a class="btn secondary" href="#contact">Request Fixed Quote</a></div>
      </div>
    </section>`;
}

function renderHome() {
  return `
    <section class="hero">
      <div class="hero-inner">
        <span class="eyebrow">Industrial metal recovery</span>
        <h1>Global specialists in aerospace alloy recycling since 1983</h1>
        <p>From facilities in Israel and the UK, I.R. Metals For Industry Ltd. connects surplus aerospace alloys with processors, manufacturers and traders worldwide.</p>
        <div class="actions">
          <a class="btn primary" href="#contact">Request a Quote</a>
          <a class="btn ghost" href="#contact">Contact Us</a>
        </div>
        <div class="hero-strip">
          <div class="hero-stat"><strong>40+</strong><span>Years of industry experience</span></div>
          <div class="hero-stat"><strong>1983</strong><span>Founded in Israel</span></div>
          <div class="hero-stat"><strong>Israel</strong><span>Facility location</span></div>
          <div class="hero-stat"><strong>UK</strong><span>Facility location</span></div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-head">
        <div><span class="eyebrow">Services</span><h2>From shop-floor bins to export loads</h2></div>
        <p>Programs are built around the material stream, site constraints, safety needs, and market destination.</p>
      </div>
      ${cardGrid(services.slice(0, 5), "service")}
    </section>
    <section class="band">
      <div class="section split">
        <div class="copy">
          <span class="eyebrow">About preview</span>
          <h2>Reliable, transparent, professional service</h2>
          <p>With more than four decades of experience, I.R. Metals has built a reputation for reliability, transparency, and professional service. Our experienced team works with businesses across multiple industries to deliver efficient recycling solutions and responsible metal recovery.</p>
          <a class="arrow-link" href="#about">Learn more about us</a>
        </div>
        <img src="${assets.facility}" alt="I.R. Metals recycling facility">
      </div>
    </section>
    ${pricesPreview()}
    <section class="band">
      <div class="section split">
        <div class="copy">
          <span class="eyebrow">Materials we recycle</span>
          <h2>Non-ferrous, ferrous, cables, and motors</h2>
          <p>Each load is graded, weighed, and documented clearly so suppliers can understand the value of their material and improve separation at source.</p>
          <ul class="pill-list">${materials.slice(0, 9).map(m => `<li>${m.title}</li>`).join("")}</ul>
        </div>
        <img src="${assets.copper}" alt="Sorted copper and mixed recyclable metal">
      </div>
    </section>
    <section class="section">
      <div class="section-head">
        <div><span class="eyebrow">Why choose us</span><h2>Reliable, precise, compliant</h2></div>
      </div>
      <div class="grid four">
        ${["Fast payments", "Accurate weighing", "Environmental compliance", "Modern equipment"].map((item, index) => `
          <article class="card ${index === 1 ? "dark" : ""}">
            <h3>${item}</h3>
            <p>${["A fast payment process supported by clear settlement workflows.", "Accurate digital weighing, organized receiving lanes, and transparent paperwork.", "Environmentally responsible recycling that reduces waste and conserves resources.", "Professional logistics and equipment matched to industrial volumes."][index]}</p>
          </article>
        `).join("")}
      </div>
    </section>
    <section class="band">
      <div class="section">
        <div class="section-head">
          <div><span class="eyebrow">Customers</span><h2>Built for industrial suppliers</h2></div>
        </div>
        <div class="grid three">${industries.map(i => `<article class="card"><h3>${i}</h3><p>Dedicated recycling streams for ${i.toLowerCase()} operations, maintenance teams, and project managers.</p></article>`).join("")}</div>
      </div>
    </section>
    <section class="section">
      <div class="section-head"><div><span class="eyebrow">Latest news</span><h2>Market and recycling insights</h2></div><a class="arrow-link" href="#news">All articles</a></div>
      <div class="grid three">${newsCards(3)}</div>
    </section>
    <section class="section">
      <div class="section-head"><h2>Materials and facility gallery</h2><p>Original illustrations of recycling materials and operations, not photographs of our facility.</p></div>
      <div class="grid four">${[
        [assets.copper, "Copper", "#materials/copper"],
        [assets.aluminum, "Aluminum", "#materials/aluminum"],
        [assets.hero, "Metal yard", "#materials/iron-steel"],
        [assets.facility, "Facility overview", "#about"]
      ].map(([src, caption, href]) => `<a class="card" href="${href}"><img class="card-image" loading="lazy" src="${src}" alt=""><h3>${caption}</h3></a>`).join("")}</div>
    </section>
  `;
}

function pageHero(title, text) {
  return `<section class="page-hero"><div class="page"><span class="eyebrow">I.R. Metals</span><h1>${title}</h1><p>${text}</p></div></section>`;
}

function renderAbout() {
  return `${pageHero("About Us", "Established in Israel in 1983, I.R. Metals For Industry Ltd. brings more than 40 years of recycling experience to local and international markets.")}
    <section class="page split"><div><h2>From non-ferrous metals to aerospace alloys</h2>
      <p>Our roots are in non-ferrous metal and stainless steel recycling. Today we specialize in surplus aerospace alloys, matching each project's materials with the processors, manufacturers and traders who need them.</p>
      <p>Our facilities in Israel and the UK bring together sorting technology, decades of hands-on experience and an international network of buyers and suppliers.</p></div>
      <img src="${assets.hero}" alt="Illustration of sorted metals at a recycling yard"></section>
    <section class="band"><div class="section"><h2>Smarter sorting, powered by AI</h2>
      <p>We combine X-ray fluorescence (XRF), laser-induced breakdown spectroscopy (LIBS) and vision technology with AI models that learn and improve. Working alongside engineers, we develop physical sorting technologies for complex recycling streams.</p>
      <a class="arrow-link" href="#contact">Arrange a visit to see our sorting work</a></div></section>
    <section class="page"><h2>World events</h2><p>As members of BIR and ReMA, we meet industry colleagues at the twice-yearly BIR conventions and the spring ReMA show.</p></section>`;
}

function renderServices(slug) {
  if (slug) return renderDetail("Services", services, slug, "Service program", item => item.bullets);
  return `${pageHero("Services", "Our facilities in Israel and the UK handle surplus aerospace alloys, superalloys, high-temperature alloys and titanium alloys in all forms, shapes and sizes.")}
    <section class="page"><h2>Support tailored to your material</h2><p>Tell us about your stock and project requirements. We tailor our response and, where needed, work onsite with your team.</p><a class="arrow-link" href="#contact">Discuss a project</a></section>
    <section class="page">${cardGrid(services, "service")}</section>`;
}

function renderMaterials(slug) {
  if (slug) return renderDetail("Materials", materials, slug, "Accepted forms", item => item.forms, true);
  return `${pageHero("Materials We Recycle", "Specialist alloy grades and industrial scrap handled by I.R. Metals.")}
    <section class="page"><h2>Aerospace and specialty materials</h2><dl>
      <dt><strong>Nickel and cobalt superalloys</strong></dt><dd>Inconel 718, 713, 738, 100, 901, 625; Waspalloy; Udimet 500; B1900</dd>
      <dt><strong>PWA and high-temperature alloys</strong></dt><dd>PWA alloys; HS 188, 25, 31; MarM509; 200; Hastelloy C22, 276, X; HS31x40</dd>
      <dt><strong>High-grade stainless steel</strong></dt><dd>A286, 904L, Ra330</dd>
      <dt><strong>Tungsten alloys</strong></dt><dd>WC drills and inserts, Mallory, Densalloy, HeavyMet, sludge</dd>
      <dt><strong>High-speed steels</strong></dt><dd>M2, M7, M42, H13, D2</dd>
      <dt><strong>Titanium</strong></dt><dd>CP, 6-4, 6-2-4-2; grades FeTi, FS, BW</dd>
    </dl></section>
    <section class="page">${cardGrid(materials, "material")}</section>`;
}

function renderDetail(group, list, slug, listTitle, listFactory, materialMode = false) {
  const item = list.find(entry => entry.slug === slug) || list[0];
  const base = group.toLowerCase();
  return `${pageHero(item.title, materialMode ? item.process : item.summary)}
    <section class="page detail-layout">
      <nav class="side-nav" aria-label="${group} navigation">
        ${list.map(entry => `<a class="${entry.slug === item.slug ? "active" : ""}" href="#${base}/${entry.slug}">${entry.title}</a>`).join("")}
      </nav>
      <article>
        <img class="detail-media" src="${item.image}" alt="${item.title}">
        <span class="eyebrow">${listTitle}</span>
        <h2>${item.title}</h2>
        <p>${materialMode ? item.process : item.summary}</p>
        <ul class="check-list">${listFactory(item).map(v => `<li>${v}</li>`).join("")}</ul>
        ${materialMode ? `<h3>Recycling process</h3><p>${item.process}</p>` : `<h3>How it works</h3><p>IR Metals assesses the stream, recommends containers or handling methods, schedules removal, grades the material, and provides settlement documentation.</p>`}
        <div class="button-row"><a class="btn primary" href="#contact">Request a Quote</a><a class="btn secondary" href="#contact">Schedule Pickup</a></div>
      </article>
    </section>`;
}

function renderIndustries() {
  return `${pageHero("Industries", "Recycling services for production sites, infrastructure projects, telecom networks, construction crews, and technical industries.")}
    <section class="page grid three">${industries.map(i => `<article class="card"><h3>${i}</h3><p>${industryCopy(i)}</p></article>`).join("")}</section>`;
}

function industryCopy(industry) {
  const copy = {
    Manufacturing: "Helping manufacturers efficiently manage production scrap and maximize recycling value.",
    Construction: "Processing demolition metals, structural steel, copper piping, and aluminum materials.",
    Telecommunications: "Cable, equipment, rack, and infrastructure recovery for telecom projects.",
    Automotive: "Recycling automotive metals including engines, aluminum parts, catalytic converters where applicable, and steel components.",
    Energy: "Supporting renewable energy, electrical infrastructure, and industrial power projects through responsible recycling solutions.",
    Infrastructure: "Reliable metal recovery for public works, utilities, maintenance, and large-scale industrial projects."
  };
  return copy[industry] || `Custom sorting, pickup, reporting, and recovery flows for ${industry.toLowerCase()} material streams.`;
}

function renderSustainability() {
  return `${pageHero("Sustainability", "Metal recycling reduces landfill pressure, preserves mined resources, and supports measurable ESG performance.")}
    <section class="page">
      <div class="kpi-grid">
        <div class="kpi"><strong>52k</strong><span>Estimated CO2 tons avoided</span></div>
        <div class="kpi"><strong>96%</strong><span>Recovered material utilization</span></div>
        <div class="kpi"><strong>100%</strong><span>Documented downstream partners</span></div>
        <div class="kpi"><strong>24/7</strong><span>Environmental controls mindset</span></div>
      </div>
    </section>`;
}


function renderCertifications() {
  return pageHero("Certifications", "Contact our team for current quality, environmental and permit documentation.") +
    '<section class="page"><a class="btn primary" href="#contact">Request documentation</a></section>';
}

function renderNews() {
  return pageHero("News & Insights", "Industry news and metal market updates.") +
    '<section class="page grid three">' + newsCards(12) + '</section>';
}

function renderPrices() {
  return pageHero("Metals Price Board", "Market references, not final scrap settlement prices.") +
    '<section class="page metals-board"><div class="price-table-wrap"><table class="price-table"><thead><tr><th>Metal</th><th>Symbol</th><th>Reference price</th><th>24h move</th><th>Unit</th></tr></thead><tbody>' +
    renderPriceRows() + `</tbody></table></div><aside class="metal-signals"><h2>Metals technical summary</h2>
      <iframe title="Investing.com technical signals for five metals" width="425" height="253" loading="lazy" src="https://ssltools.investing.com/technical_summary.php?pairs=8830,8831,8836,8883,8910&amp;curr-name-color=%230059B0&amp;fields=5m,1h,1d&amp;force_lang=1"></iframe>
      <small>This Technical Analysis is powered by <a href="https://www.investing.com/" target="_blank" rel="nofollow noopener">Investing.com</a></small></aside></section>`;
}

function contactForm() {
  return `<form class="card form" method="post" action="https://formsubmit.co/site35665@gmail.com">
    <input type="hidden" name="_subject" value="site">
    <label class="field"><span>Name</span><input type="text" name="name" autocomplete="name"></label>
    <label class="field"><span>Company</span><input type="text" name="company" autocomplete="organization"></label>
    <label class="field"><span>Email</span><input type="email" name="email" required autocomplete="email"></label>
    <label class="field"><span>Phone</span><input type="tel" name="phone" autocomplete="tel"></label>
    <label class="field"><span>Material Type</span><input type="text" name="material"></label>
    <label class="field"><span>Estimated Quantity</span><input type="text" name="quantity"></label>
    <label class="field"><span>Message</span><textarea name="message" required></textarea></label>
    <button class="btn primary" type="submit">Send Inquiry</button>
  </form>`;
}

function renderContact() {
  return `${pageHero("Contact Us", "Have surplus aerospace alloys or a project to discuss? Reach out and we will tailor a solution for you.")}
    <section class="page split">
      <div>
        <h2>Facilities in Israel and the UK</h2><p>Contact our team to discuss onsite support or arrange a visit.</p>
        <div class="grid three" style="margin-top:18px">
          <article class="card"><h3>Call Us</h3><p>+972 54 422 2337</p></article>
          <article class="card"><h3>Email Us</h3><p>doron@irmetals.com</p></article>
          <article class="card"><h3>WhatsApp</h3><p>Fast quote photos and pickup requests.</p></article>
        </div>
      </div>
      ${contactForm()}
    </section>`;
}

const routes = {
  home: renderHome,
  about: renderAbout,
  services: renderServices,
  materials: renderMaterials,
  industries: renderIndustries,
  sustainability: renderSustainability,
  certifications: renderCertifications,
  news: renderNews,
  prices: renderPrices,
  contact: renderContact
};

function formatPrice(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "Request quote";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: number >= 100 ? 0 : 2
  }).format(number);
}

function renderPriceRows() {
  return Object.values(METALPRICE_API_SYMBOLS).map(metal => {
    const [price, unit, label, url] = window.irWeekly?.prices?.[metal.symbol]?.row || referencePrices[metal.symbol];
    return `<tr><td><strong>${metal.name}</strong></td><td>${metal.symbol}</td><td>${formatPrice(price)}<br><small><a href="${url}">${label}</a></small></td><td>-</td><td>${unit}</td></tr>`;
  }).join("");
}

function render() {
  const hash = location.hash.replace(/^#\/?/, "") || "home";
  const [route, slug] = hash.split("/");
  const app = document.getElementById("app");
  const renderer = routes[route] || routes.home;
  app.innerHTML = renderer(slug);
  document.querySelectorAll(".site-nav a").forEach(link => {
    const target = link.getAttribute("href").replace("#", "");
    link.classList.toggle("active", target === route || (route === "home" && target === "home"));
  });
  document.querySelector(".site-nav").classList.remove("open");
  document.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.querySelector(".nav-toggle").addEventListener("click", event => {
  const nav = document.querySelector(".site-nav");
  const open = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});



window.addEventListener("hashchange", render);
render();
