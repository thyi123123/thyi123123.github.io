const assets = {
  hero: "assets/yard-original.png",
  facility: "assets/facility-overview.png",
  copper: "assets/copper-original.png",
  aluminum: "assets/material-aluminum.png",
};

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
    <section class="section"><h2>Our services</h2><p>With physical facilities in Israel and the UK, we offer a home for all surplus aerospace alloys, superalloys, high-temperature alloys and titanium alloys, in all forms, shapes and sizes.</p>
      <a class="arrow-link" href="#services">Explore our services</a></section>
    <section class="band"><div class="section"><h2>Materials handled</h2><p>Nickel and cobalt superalloys, PWA and high-temperature alloys, high-grade stainless steel, tungsten alloys, high-speed steels and titanium.</p><a class="arrow-link" href="#materials">View alloy grades</a></div></section>
    ${pricesPreview()}
    <section class="section"><h2>News &amp; insights</h2><div class="grid three">${newsCards(3)}</div></section>
    <section class="section">
      <div class="section-head"><h2>Materials and facility gallery</h2><p>Original illustrations of recycling materials and operations, not photographs of our facility.</p></div>
      <div class="grid four">${[
        [assets.copper, "Copper", "#materials"],
        [assets.aluminum, "Aluminum", "#materials"],
        [assets.hero, "Metal yard", "#materials"],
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
  return `${pageHero("Services", "Our facilities in Israel and the UK handle surplus aerospace alloys, superalloys, high-temperature alloys and titanium alloys in all forms, shapes and sizes.")}
    <section class="page"><h2>Support tailored to your material</h2><p>Tell us about your stock and project requirements. We tailor our response and, where needed, work onsite with your team.</p><a class="arrow-link" href="#contact">Discuss a project</a></section>`;
}

function renderMaterials(slug) {
  return `${pageHero("Materials We Recycle", "Specialist alloy grades and industrial scrap handled by I.R. Metals.")}
    <section class="page"><h2>Aerospace and specialty materials</h2><dl>
      <dt><strong>Nickel and cobalt superalloys</strong></dt><dd>Inconel 718, 713, 738, 100, 901, 625; Waspalloy; Udimet 500; B1900</dd>
      <dt><strong>PWA and high-temperature alloys</strong></dt><dd>PWA alloys; HS 188, 25, 31; MarM509; 200; Hastelloy C22, 276, X; HS31x40</dd>
      <dt><strong>High-grade stainless steel</strong></dt><dd>A286, 904L, Ra330</dd>
      <dt><strong>Tungsten alloys</strong></dt><dd>WC drills and inserts, Mallory, Densalloy, HeavyMet, sludge</dd>
      <dt><strong>High-speed steels</strong></dt><dd>M2, M7, M42, H13, D2</dd>
      <dt><strong>Titanium</strong></dt><dd>CP, 6-4, 6-2-4-2; grades FeTi, FS, BW</dd>
    </dl></section>`;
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
  industries: renderAbout,
  sustainability: renderAbout,
  certifications: renderAbout,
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
