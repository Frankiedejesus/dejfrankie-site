/* Site behaviour. Content lives in js/data.js. */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  buildHeader();
  buildFooter();
  initHeaderScroll();
  initMobileNav();
  renderServices();
  renderHomeFeatured();
  initWork();
  initLightboxes();
  initContactForm();
  initGridOverlay();
  initReveal();
});

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const here = () => location.pathname.split("/").pop() || "index.html";

/* ---------------- Header / footer ---------------- */

function buildHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;
  mount.innerHTML = `
    <div class="wrap nav">
      <a href="index.html" class="brand" aria-label="${esc(SITE.name)}, home">DejFrankie</a>
      <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
      <nav id="nav-links" class="nav-links" aria-label="Primary">
        ${NAV.map(n => `<a href="${n.href}" ${n.href === here() ? 'aria-current="page"' : ""}>${n.label}</a>`).join("")}
        <a href="contact.html" class="btn" ${here() === "contact.html" ? 'aria-current="page"' : ""}>Contact us</a>
      </nav>
    </div>`;
}

function buildFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  mount.innerHTML = `
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <p class="foot-brand">Creativity<br>creates<br>opportunity.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            <li><a href="work.html">Work</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3>Work</h3>
          <ul>
            ${WORK_GROUPS[0].sections.map(s => `<li><a href="work.html?section=${s.slug}">${s.label}</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <h3>Get in touch</h3>
          <ul>
            <li><a href="${CONTACT.instagramUrl}" target="_blank" rel="noopener noreferrer">${CONTACT.instagramHandle}</a></li>
            <li><a href="${CONTACT.emailHref}">${CONTACT.email}</a></li>
            <li><a href="${CONTACT.phoneHref}">${CONTACT.phone}</a></li>
          </ul>
        </div>
      </div>
      <div class="foot-base">
        <span class="label">&copy; ${new Date().getFullYear()} ${esc(SITE.name)}</span>
        <span class="label">${esc(SITE.positioning)}</span>
      </div>
    </div>`;
}

function initHeaderScroll() {
  const h = document.getElementById("site-header");
  if (!h) return;
  const set = () => h.classList.toggle("solid", window.scrollY > 40);
  set();
  window.addEventListener("scroll", set, { passive: true });
}

function initMobileNav() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav-links");
  if (!btn || !nav) return;
  const set = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* ---------------- Services ---------------- */

function renderServices() {
  const mount = document.getElementById("services-groups");
  if (!mount) return;
  mount.innerHTML = SERVICE_GROUPS.map(g => `
    <section class="work-block reveal">
      <header>
        <h2>${g.label}</h2>
        <span class="label">${g.tagline}</span>
      </header>
      <div class="rows">
        ${g.items.map((it, i) => `
          <div class="row-item">
            <span class="label">${String(i + 1).padStart(2, "0")}</span>
            <h3>${it.title}</h3>
            <div>
              <p>${it.outcome}</p>
              ${it.includes ? `<div class="tags">${it.includes.map(t => `<span class="tag">${t}</span>`).join("")}</div>` : ""}
            </div>
          </div>`).join("")}
      </div>
    </section>`).join("");
}

/* ---------------- Home: latest photos ---------------- */

function renderHomeFeatured() {
  const mount = document.getElementById("home-photos");
  if (!mount) return;
  const picks = [0, 2, 7, 11, 14, 4, 8, 12].map(i => MODELING_PHOTOS[i]).filter(Boolean);
  mount.innerHTML = picks.map((p, i) => `
    <a class="photo-card reveal" href="work.html?section=modeling" aria-label="Open the modeling gallery">
      <img src="${p.thumb}" alt="${esc(p.alt)}" width="${p.tw}" height="${p.th}" loading="lazy" decoding="async">
      <span>No. ${String(MODELING_PHOTOS.indexOf(p) + 1).padStart(2, "0")}</span>
    </a>`).join("");
}

/* ---------------- Work page ---------------- */

const PLAY = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>`;

function reelHTML(p, n) {
  return `
    <a class="reel" href="${p.link}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)}: watch on Instagram (opens in a new tab)">
      ${p.thumbnail ? `<img src="${p.thumbnail}" alt="${esc(p.thumbnailAlt || "")}" loading="lazy" decoding="async">` : ""}
      <span class="meta"><span class="label">${String(n).padStart(2, "0")}</span><span class="label">Reel</span></span>
      <span class="play">${PLAY}</span>
      <span class="meta"><span class="label">Watch on Instagram</span><span class="label" aria-hidden="true">&#8599;</span></span>
    </a>`;
}

function initWork() {
  const root = document.getElementById("work-root");
  if (!root) return;
  const sections = WORK_GROUPS[0].sections;

  // Modeling gallery, then one reel grid per other section.
  const blocks = sections.map(s => {
    if (s.slug === "modeling") {
      return `
        <section class="work-block" data-section="modeling" aria-labelledby="h-modeling">
          <header><h2 id="h-modeling">Modeling</h2><span class="label">${MODELING_PHOTOS.length} photos</span></header>
          <ul class="gallery" aria-label="Modeling photos">
            ${MODELING_PHOTOS.map((p, i) => `
              <li><button type="button" class="gallery-item" data-index="${i}" aria-label="Open photo ${i + 1} of ${MODELING_PHOTOS.length}: ${esc(p.alt)}">
                <img src="${p.thumb}" alt="${esc(p.alt)}" width="${p.tw}" height="${p.th}" loading="lazy" decoding="async">
              </button></li>`).join("")}
          </ul>
        </section>`;
    }
    const items = featuredProjects(s.slug);
    return `
      <section class="work-block" data-section="${s.slug}" aria-labelledby="h-${s.slug}">
        <header><h2 id="h-${s.slug}">${s.label}</h2><span class="label">${items.length} reels</span></header>
        <div class="reel-grid">${items.map((p, i) => reelHTML(p, i + 1)).join("")}</div>
      </section>`;
  });
  // Order: modeling last in markup so reels lead on "All".
  root.innerHTML = blocks.join("");

  const bar = document.getElementById("filter-bar");
  const intro = document.getElementById("work-intro");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let first = true, timer = null;

  function setIntro(text) {
    if (!intro) return;
    if (first || reduce) { intro.textContent = text; return; }
    if (intro.textContent.trim() === text) return;
    clearTimeout(timer);
    intro.classList.add("is-fading");
    timer = setTimeout(() => { intro.textContent = text; intro.classList.remove("is-fading"); }, 250);
  }

  function render(slug) {
    const valid = sections.some(s => s.slug === slug) ? slug : "";
    bar.innerHTML =
      `<button class="filter" type="button" data-s="" aria-pressed="${!valid}">All</button>` +
      sections.map(s => `<button class="filter" type="button" data-s="${s.slug}" aria-pressed="${s.slug === valid}">${s.label}</button>`).join("");
    root.querySelectorAll(".work-block").forEach(b => { b.hidden = Boolean(valid) && b.dataset.section !== valid; });
    setIntro(WORK_INTROS[valid ? "dejfrankie/" + valid : "dejfrankie"] || WORK_INTROS[""]);
    first = false;
    return valid;
  }

  const q = new URLSearchParams(location.search).get("section") || location.hash.slice(1);
  render(q);
  bar.addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    const v = render(b.dataset.s);
    try { history.replaceState(null, "", v ? `?section=${v}` : location.pathname); } catch (_) {}
  });
}

/* ---------------- Lightbox for the gallery ---------------- */

function initLightboxes() {
  const items = document.querySelectorAll(".gallery-item");
  if (!items.length) return;
  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML = `
    <button type="button" class="lb-btn lb-close" aria-label="Close photo viewer">&times;</button>
    <button type="button" class="lb-btn lb-prev" aria-label="Previous photo">&#8249;</button>
    <figure class="lb-figure"><img class="lb-img" alt=""><figcaption class="lb-count" aria-live="polite"></figcaption></figure>
    <button type="button" class="lb-btn lb-next" aria-label="Next photo">&#8250;</button>`;
  document.body.appendChild(box);
  const img = box.querySelector(".lb-img"), count = box.querySelector(".lb-count");
  const N = MODELING_PHOTOS.length;
  let cur = 0;
  const show = (i) => {
    cur = (i + N) % N;
    const p = MODELING_PHOTOS[cur];
    img.src = p.src; img.alt = p.alt; img.width = p.w; img.height = p.h;
    count.textContent = `${cur + 1} / ${N}`;
    [cur - 1, cur + 1].forEach(n => { new Image().src = MODELING_PHOTOS[(n + N) % N].src; });
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".gallery-item");
    if (!b) return;
    show(Number(b.dataset.index));
    box.showModal();
  });
  box.querySelector(".lb-close").addEventListener("click", () => box.close());
  box.querySelector(".lb-prev").addEventListener("click", () => show(cur - 1));
  box.querySelector(".lb-next").addEventListener("click", () => show(cur + 1));
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); }
  });
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

/* ---------------- Scroll reveal (runs last) ---------------- */

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  els.forEach(el => io.observe(el));
}


/* ---------------- Contact form ----------------
 * There is no server yet, so the form opens the visitor's email app with
 * everything filled in. Swap for a real form service when hosting is live. */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("brand") ? `Company / brand: ${f.get("brand")}` : "",
      `Interested in: ${f.get("service")}`,
      "",
      f.get("message"),
    ].filter((l, i) => l !== "" || i === 4).join("\n");
    const href = `${CONTACT.emailHref}?subject=${encodeURIComponent("Website inquiry: " + f.get("service"))}&body=${encodeURIComponent(body)}`;
    status.textContent = `Opening your email app. If nothing opens, email ${CONTACT.email} directly.`;
    window.location.href = href;
  });
}

/* ---------------- 12-column layout check: press G ---------------- */
function initGridOverlay() {
  let el = null;
  document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() !== "g" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/input|textarea|select/i.test(document.activeElement.tagName)) return;
    if (el) { el.remove(); el = null; return; }
    el = document.createElement("div");
    el.className = "grid-overlay";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = "<i></i>".repeat(12);
    document.body.appendChild(el);
  });
}
