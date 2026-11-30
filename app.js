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

const watchlists = [
  ["Metal futures", [["Nickel","LME:NI1!"],["Lead","LME:PB1!"],["Copper","COMEX:HG1!"],["Zinc","LME:ZS1!"],["Aluminium","LME:AH1!"],["Molybdenum oxide","COMEX:MOX1!"],["Cobalt metal","COMEX:COB1!"]]],
  ["Currencies", [["USD/ILS","FX_IDC:USDILS"],["GBP/ILS","FX_IDC:GBPILS"],["GBP/USD","FX_IDC:GBPUSD"],["EUR/USD","FX_IDC:EURUSD"]]]
];

function pricesPreview() {
  return `<section class="section"><h2>Market watchlist</h2>
    ${watchlists.map(([title, entries], i) => `<section><h3>${title}</h3>
      <div class="tradingview-widget-container" data-watchlist="${i}">
        <div class="tradingview-widget-container__widget"></div>
        <div class="tradingview-widget-copyright"><a href="https://www.tradingview.com/" rel="noopener" target="_blank">Quotes by TradingView</a></div>
      </div><details><summary>Instrument links</summary><ul>${entries.map(([name, symbol]) => `<li><a href="https://www.tradingview.com/symbols/${encodeURIComponent(symbol.replace(':','-'))}/">${name}</a></li>`).join("")}</ul></details></section>`).join("")}
    <h3>Commodity index</h3><a class="arrow-link" href="https://www.bloomberg.com/quote/BCOMIN3T:IND">BCOMIN3T: Bloomberg Industrial Metals Subindex 3 Month Forward Total Return</a>
    </section>`;
}

function mountWatchlists(root) {
  root.querySelectorAll("[data-watchlist]").forEach(host => {
    const [title, entries] = watchlists[Number(host.dataset.watchlist)];
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js";
    script.textContent = JSON.stringify({width:"100%",height:110+entries.length*44,locale:"en",colorTheme:"light",showSymbolLogo:false,
      symbolsGroups:[{name:title,symbols:entries.map(([displayName,name]) => ({name,displayName}))}]});
    host.append(script);
  });
}

function renderHome() {
  const photos = (window.galleryUploads || []).map(filename => {
    const figure = document.createElement("figure");
    figure.className = "card";
    const img = document.createElement("img");
    img.src = "gallery/" + encodeURIComponent(filename);
    img.className = "card-image";
    img.loading = "lazy";
    img.alt = "";
    const caption = document.createElement("figcaption");
    caption.textContent = filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    figure.append(img, caption);
    return figure.outerHTML;
  }).join("");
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
        ${photos ? '<div class="slide-controls"><button type="button" data-prev aria-label="Previous photo" title="Previous photo">&#8592;</button><span data-slide-label aria-live="polite"></span><button type="button" data-next aria-label="Next photo" title="Next photo">&#8594;</button></div>' : ''}
      </div>
    </section>
    <section class="section"><h2>Our services</h2><p>With physical facilities in Israel and the UK, we offer a home for all surplus aerospace alloys, superalloys, high-temperature alloys and titanium alloys, in all forms, shapes and sizes.</p>
      <a class="arrow-link" href="#services">Explore our services</a></section>
    <section class="band"><div class="section"><h2>Materials handled</h2><p>Nickel and cobalt superalloys, PWA and high-temperature alloys, high-grade stainless steel, tungsten alloys, high-speed steels and titanium.</p><a class="arrow-link" href="#materials">View alloy grades</a></div></section>
    ${pricesPreview()}
    <section class="section"><h2>News &amp; insights</h2><div class="grid three">${newsCards(3)}</div></section>
    ${photos ? `<section class="section"><h2>Photo gallery</h2><div class="grid four">${photos}</div></section>` : ""}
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
  return pageHero("Metals and currencies", "Exchange-traded metal futures, foreign exchange rates and the Bloomberg industrial metals benchmark.") + pricesPreview();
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
  admin: renderBackOffice,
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


function render() {
  const hash = location.hash.replace(/^#\/?/, "") || "home";
  const [route, slug] = hash.split("/");
  const app = document.getElementById("app");
  const renderer = routes[route] || routes.home;
  app.innerHTML = renderer(slug);
  mountWatchlists(app);
  const hero = app.querySelector(".hero");
  const files = window.galleryUploads || [];
  if (hero && files.length) {
    let index = 0;
    const show = step => {
      index = (index + step + files.length) % files.length;
      hero.style.setProperty("--hero-photo", 'url("gallery/' + encodeURIComponent(files[index]) + '")');
      hero.querySelector("[data-slide-label]").textContent = (index + 1) + " / " + files.length + " | " + files[index].replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
    };
    hero.querySelector("[data-prev]").onclick = () => show(-1);
    hero.querySelector("[data-next]").onclick = () => show(1);
    show(0);
  }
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
function renderBackOffice() {
  const repo = "https://github.com/thyi123123/thyi123123.github.io";
  const list = document.createElement("ol");
  for (const filename of window.galleryUploads || []) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = repo + "/blob/main/gallery/" + encodeURIComponent(filename);
    const thumb = document.createElement("img");
    thumb.src = "gallery/" + encodeURIComponent(filename);
    thumb.width = 72;
    thumb.height = 48;
    thumb.alt = "";
    link.append(thumb, filename.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
    item.append(link);
    list.append(item);
  }
  return pageHero("Back office", "Gallery management") + `<section class="page gallery-admin"><div class="actions">
    <a class="btn primary" href="${repo}/upload/main/gallery">Upload photos</a>
    <a class="btn secondary" href="${repo}/edit/main/gallery/order.json">Edit slideshow order</a></div>
    <p>Changes are published through GitHub and require repository write access.</p><h2>Published order</h2>${list.outerHTML}</section>`;
}
render();
