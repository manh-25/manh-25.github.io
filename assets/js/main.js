/* Renders every page from SITE (data.js). Each page sets <body data-page="...">. */
(function () {
  "use strict";

  /* ------------------------------------------------------------ helpers */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    email: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.4V17h16V7.4l-8 5.3-8-5.3ZM5.2 7l6.8 4.5L18.8 7H5.2Z"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.6-2.64-1.62 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z"/>',
    scholar: '<path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.5 9.36v3.53C7.12 17.78 9.44 19 12 19s4.88-1.22 6.5-3.11v-3.53L12 16l-6.5-3.64Z"/>',
    orcid: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.2 17H6.6V9.1h1.6V17Zm-.8-9.1a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9ZM10 9.1h3.1c2.9 0 4.3 2.1 4.3 3.95 0 2.1-1.6 3.95-4.3 3.95H10V9.1Zm1.6 1.45v5h1.4c2.1 0 2.7-1.5 2.7-2.5 0-1.7-1.1-2.5-2.7-2.5h-1.4Z"/>',
    sun: '<path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0-5 1.5 3h-3L12 2Zm0 20-1.5-3h3L12 22ZM2 12l3-1.5v3L2 12Zm20 0-3 1.5v-3l3 1.5ZM4.9 4.9l3.2 1.06L5.96 8.1 4.9 4.9Zm14.2 14.2-3.2-1.06 2.14-2.14 1.06 3.2Zm0-14.2-1.06 3.2-2.14-2.14 3.2-1.06ZM4.9 19.1l1.06-3.2 2.14 2.14-3.2 1.06Z"/>',
    moon: '<path d="M20.7 14.6A8.5 8.5 0 0 1 9.4 3.3 9 9 0 1 0 20.7 14.6Z"/>',
    menu: '<path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z"/>',
    lab: '<path d="M9 2h6v2h-1v5.2l5.6 9.4A2.2 2.2 0 0 1 17.7 22H6.3a2.2 2.2 0 0 1-1.9-3.4L10 9.2V4H9V2Zm3 8.3L9.4 15h5.2L12 10.3Z"/>',
  };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  const LINK_META = {
    email: { label: "Email", href: (v) => `mailto:${v}` },
    github: { label: "GitHub", href: (v) => v },
    scholar: { label: "Google Scholar", href: (v) => v },
    orcid: { label: "ORCID", href: (v) => v },
    linkedin: { label: "LinkedIn", href: (v) => v },
    lab: { label: "AiTA Lab profile", href: (v) => v },
  };

  /* -------------------------------------------------------------- theme */
  const root = document.documentElement;
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
    const btn = $("#theme-toggle");
    if (btn) {
      btn.innerHTML = icon(t === "dark" ? "sun" : "moon");
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  /* ------------------------------------------------------ header/footer */
  const NAV = [
    { id: "about", label: "about", href: "index.html" },
    { id: "publications", label: "publications", href: "publications.html" },
    { id: "projects", label: "projects", href: "projects.html" },
    { id: "awards", label: "awards", href: "awards.html" },
    { id: "cv", label: "cv", href: "cv.html" },
  ];

  function renderHeader(page) {
    const items = NAV.map((n) => `<li><a href="${n.href}"${n.id === page ? ' class="active" aria-current="page"' : ""}>${n.label}</a></li>`).join("");
    $("#site-header").innerHTML = `
      <nav class="navbar container">
        <a class="brand" href="index.html">${esc(SITE.name.first)} <span class="brand-first">${esc(SITE.name.last)}</span></a>
        <button class="nav-toggle icon-btn" id="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">${icon("menu")}</button>
        <ul class="nav-links" id="nav-links">
          ${items}
          <li><button class="icon-btn" id="theme-toggle"></button></li>
        </ul>
      </nav>`;
    $("#nav-toggle").addEventListener("click", (e) => {
      const open = $("#nav-links").classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", String(open));
    });
    $("#theme-toggle").addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));
    setTheme(root.getAttribute("data-theme") || "light");
  }

  function socialIcons() {
    return Object.entries(SITE.links)
      .filter(([, v]) => v)
      .map(([k, v]) => `<a href="${esc(LINK_META[k].href(v))}" title="${LINK_META[k].label}" aria-label="${LINK_META[k].label}"${k === "email" ? "" : ' target="_blank" rel="noopener"'}>${icon(k)}</a>`)
      .join("");
  }

  function renderFooter() {
    $("#site-footer").innerHTML = `
      <div class="container footer-inner">
        <span>© ${new Date().getFullYear()} ${esc(SITE.name.first)} ${esc(SITE.name.last)}</span>
        <span class="footer-social">${socialIcons()}</span>
      </div>`;
  }

  /* -------------------------------------------------------- publications */
  function isSelf(author) {
    return SITE.authorAliases.some((a) => a.toLowerCase() === author.toLowerCase());
  }

  function pubHTML(p) {
    const authors = p.authors.map((a) => (isSelf(a) ? `<span class="self">${esc(a)}</span>` : esc(a))).join(", ");
    const badges = [
      p.role === "first" ? '<span class="badge badge-accent">First author</span>' : "",
      p.presenter ? '<span class="badge badge-accent">Presenter</span>' : "",
      p.lead ? '<span class="badge badge-accent">Team leader</span>' : "",
      p.status ? `<span class="badge">${esc(p.status)}</span>` : "",
    ].join("");
    const btn = (label, attrs) => `<a class="pub-btn" ${attrs}>${label}</a>`;
    const buttons = [
      p.abstract ? `<button class="pub-btn" data-toggle="abs">Abs</button>` : "",
      p.bibtex ? `<button class="pub-btn" data-toggle="bib">Bib</button>` : "",
      p.url ? btn("HTML", `href="${esc(p.url)}" target="_blank" rel="noopener"`) : "",
      p.pdf ? btn("PDF", `href="${esc(p.pdf)}" target="_blank" rel="noopener"`) : "",
      p.code ? btn("Code", `href="${esc(p.code)}" target="_blank" rel="noopener"`) : "",
    ].join("");
    return `
      <li class="pub" id="${esc(p.id)}">
        <div class="pub-abbr"><span class="abbr">${esc(p.abbr)}</span></div>
        <div class="pub-body">
          <div class="pub-title">${esc(p.title)}</div>
          <div class="pub-authors">${authors}</div>
          <div class="pub-venue"><em>${esc(p.venue)}</em></div>
          ${p.award ? `<div class="pub-award"><span class="award-label">Award</span>${esc(p.award)}</div>` : ""}
          ${p.myRole ? `<div class="pub-award"><span class="award-label role-label">My role</span>${esc(p.myRole)}</div>` : ""}
          <div class="pub-badges">${badges}</div>
          <div class="pub-buttons">${buttons}</div>
          ${p.abstract ? `<div class="pub-panel" data-panel="abs" hidden><p>${esc(p.abstract)}</p></div>` : ""}
          ${p.bibtex ? `<div class="pub-panel" data-panel="bib" hidden><button class="copy-btn">Copy</button><pre><code>${esc(p.bibtex)}</code></pre></div>` : ""}
        </div>
      </li>`;
  }

  function wirePubs(container) {
    container.addEventListener("click", (e) => {
      const t = e.target.closest("[data-toggle]");
      if (t) {
        const pub = t.closest(".pub");
        const which = t.dataset.toggle;
        pub.querySelectorAll(".pub-panel").forEach((panel) => {
          panel.hidden = panel.dataset.panel === which ? !panel.hidden : true;
        });
        pub.querySelectorAll("[data-toggle]").forEach((b) => b.classList.toggle("on", b === t && !pub.querySelector(`[data-panel="${which}"]`).hidden));
        return;
      }
      const c = e.target.closest(".copy-btn");
      if (c) {
        const text = c.parentElement.querySelector("code").textContent;
        navigator.clipboard.writeText(text).then(() => {
          c.textContent = "Copied";
          setTimeout(() => (c.textContent = "Copy"), 1500);
        });
      }
    });
  }

  const sortedPubs = () => [...SITE.publications].sort((a, b) => b.year - a.year);

  /* ---------------------------------------------------------------- pages */
  function renderAbout() {
    const main = $("#content");
    const interests = SITE.interests
      .map((it, i) => `<div class="card interest"><span class="roman">${["I", "II", "III", "IV"][i]}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`)
      .join("");
    const news = SITE.news
      .map((n, i) => `<tr${i >= 6 ? ' class="news-more" hidden' : ""}><th scope="row">${esc(n.date)}</th><td>${n.text}</td></tr>`)
      .join("");
    // First-author papers lead the home page, then newest first.
    const selected = sortedPubs()
      .filter((p) => p.selected)
      .sort((a, b) => (b.role === "first") - (a.role === "first"))
      .map(pubHTML).join("");

    main.innerHTML = `
      <header class="post-header hero">
        <p class="eyebrow">AI researcher <span class="dot"></span> Ho Chi Minh City</p>
        <h1 class="post-title">${esc(SITE.name.first)} <em>${esc(SITE.name.last)}</em></h1>
        <p class="desc">${esc(SITE.role)} · ${esc(SITE.affiliation[0].split(",")[0])}, FPT University</p>
      </header>

      <article class="about">
        <figure class="profile">
          <div class="frame"><img src="${esc(SITE.photo)}" alt="Portrait of ${esc(SITE.name.first)} ${esc(SITE.name.last)}" width="720" height="1080"></div>
          <figcaption>${SITE.affiliation.map(esc).join("<br>")}</figcaption>
        </figure>
        <div class="bio">
          ${SITE.bio.map((p) => `<p>${p}</p>`).join("")}
          <p class="muted">${esc(SITE.degree)}</p>
          <div class="cta-row">
            <a class="btn" href="cv.html">CV</a>
            <a class="btn" href="publications.html">Publications</a>
            <a class="btn" href="projects.html">Projects</a>
            <a class="btn btn-ghost" href="mailto:${esc(SITE.links.email)}">Email</a>
          </div>
        </div>
      </article>

      <section>
        <h2 class="section-title">research interests</h2>
        <div class="interests">${interests}</div>
      </section>

      <section class="news">
        <h2 class="section-title">news</h2>
        <table class="news-table"><tbody>${news}</tbody></table>
        ${SITE.news.length > 6 ? '<button class="link-btn" id="news-more">Show all news</button>' : ""}
      </section>

      <section>
        <h2 class="section-title"><a href="publications.html">selected publications</a></h2>
        <ol class="pub-list">${selected}</ol>
      </section>

      <section class="contact">
        <div class="social">${socialIcons()}</div>
        <p class="muted">The quickest way to reach me is by <a href="mailto:${esc(SITE.links.email)}">email</a>. I'm happy to talk about research collaborations.</p>
      </section>`;

    const more = $("#news-more");
    if (more) more.addEventListener("click", () => {
      const rows = main.querySelectorAll(".news-more");
      const show = rows[0].hidden;
      rows.forEach((r) => (r.hidden = !show));
      more.textContent = show ? "Show less" : "Show all news";
    });
    wirePubs(main);
  }

  function renderPublications() {
    const main = $("#content");
    const byYear = {};
    sortedPubs().forEach((p) => (byYear[p.year] = byYear[p.year] || []).push(p));
    const years = Object.keys(byYear).sort((a, b) => b - a);
    const ai = SITE.publications.filter((p) => p.year >= 2026).length;
    main.innerHTML = `
      <header class="post-header">
        <h1 class="post-title">publications</h1>
        <p class="desc">${ai} AI papers (2026 – 2027) and 2 earlier biomedical papers. My name is <span class="self">highlighted</span>.</p>
      </header>
      ${years.map((y) => `<h2 class="year">${y}</h2><ol class="pub-list">${byYear[y].map(pubHTML).join("")}</ol>`).join("")}`;
    wirePubs(main);
  }

  function renderProjects() {
    const main = $("#content");
    const links = (l) =>
      [l.code ? `<a class="pub-btn" href="${esc(l.code)}" target="_blank" rel="noopener">Code</a>` : "",
       l.pdf ? `<a class="pub-btn" href="${esc(l.pdf)}" target="_blank" rel="noopener">Paper</a>` : "",
       l.demo ? `<a class="pub-btn" href="${esc(l.demo)}" target="_blank" rel="noopener">Demo</a>` : ""].join("");
    main.innerHTML = `
      <header class="post-header">
        <h1 class="post-title">projects</h1>
        <p class="desc">Research and engineering work, newest first.</p>
      </header>
      <div class="projects">
        ${SITE.projects.map((p) => `
          <article class="card project">
            <div class="project-meta"><span>${esc(p.kind)}</span><span>${esc(p.date)}</span></div>
            <h3>${esc(p.title)}</h3>
            <p class="project-role">${esc(p.role)}</p>
            <p>${esc(p.summary)}</p>
            ${p.bullets.length ? `<ul>${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
            <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <div class="pub-buttons">${links(p.links)}</div>
          </article>`).join("")}
      </div>`;
  }

  function renderAwards() {
    const main = $("#content");
    const KIND = { prize: "Prize", honor: "Honor", scholarship: "Scholarship" };
    const byYear = {};
    SITE.awards.forEach((a) => (byYear[a.year] = byYear[a.year] || []).push(a));
    const years = Object.keys(byYear).sort((a, b) => b - a);
    const prizes = SITE.awards.filter((a) => a.kind === "prize").length;
    main.innerHTML = `
      <header class="post-header">
        <h1 class="post-title">awards</h1>
        <p class="desc">${prizes} research and science prizes, plus academic honors and scholarships from FPT University.</p>
      </header>
      ${years.map((y) => `
        <h2 class="year">${y}</h2>
        <ol class="award-list">
          ${byYear[y].map((a) => `
            <li class="award award-${esc(a.kind)}">
              <div class="award-date">${esc(a.date)}</div>
              <div class="award-body">
                <span class="award-kind">${KIND[a.kind] || ""}</span>
                <h3>${esc(a.title)}</h3>
                <p class="award-org">${esc(a.org)}</p>
                ${a.note ? `<p class="award-note">${esc(a.note)}</p>` : ""}
              </div>
            </li>`).join("")}
        </ol>`).join("")}`;
  }

  function renderCV() {
    const main = $("#content");
    const row = (date, title, sub, details) => `
      <div class="cv-row">
        <div class="cv-date">${esc(date)}</div>
        <div class="cv-body">
          <div class="cv-title">${title}</div>
          ${sub ? `<div class="cv-sub">${sub}</div>` : ""}
          ${details && details.length ? `<ul>${details.map((d) => `<li>${d}</li>`).join("")}</ul>` : ""}
        </div>
      </div>`;
    const pubs = sortedPubs().map((p) => {
      const authors = p.authors.map((a) => (isSelf(a) ? `<span class="self">${esc(a)}</span>` : esc(a))).join(", ");
      const tags = [p.role === "first" ? "first author" : "", p.presenter ? "presenter" : ""].filter(Boolean).join(", ");
      return `<li>${authors}. <strong>${esc(p.title)}</strong>. <em>${esc(p.venueShort)}</em>${tags ? ` <span class="muted">(${tags})</span>` : ""}.</li>`;
    }).join("");

    main.innerHTML = `
      <header class="post-header cv-header">
        <div>
          <h1 class="post-title">${esc(SITE.name.first)} <em>${esc(SITE.name.last)}</em></h1>
          <p class="desc">${esc(SITE.role)} · AiTA Lab, FPT University · Ho Chi Minh City, Vietnam<br>
            <a href="mailto:${esc(SITE.links.email)}">${esc(SITE.links.email)}</a> · <a href="${esc(SITE.links.github)}">${esc(SITE.links.github.replace("https://", ""))}</a>
            ${SITE.links.scholar ? ` · <a href="${esc(SITE.links.scholar)}">Google Scholar</a>` : ""}
            ${SITE.links.orcid ? ` · <a href="${esc(SITE.links.orcid)}">ORCID ${esc(SITE.links.orcid.split("/").pop())}</a>` : ""}</p>
        </div>
        <button class="btn no-print" onclick="window.print()">Save as PDF</button>
      </header>

      <section class="cv-section"><h2 class="section-title">education</h2>
        ${SITE.education.map((e) => row(e.date, esc(e.school), esc(e.degree), e.details)).join("")}
      </section>

      <section class="cv-section"><h2 class="section-title">experience</h2>
        ${SITE.experience.map((e) => row(e.date, esc(e.title), esc(e.org), e.details)).join("")}
      </section>

      <section class="cv-section"><h2 class="section-title">publications</h2>
        <ol class="cv-pubs">${pubs}</ol>
      </section>

      <section class="cv-section"><h2 class="section-title">selected projects</h2>
        ${SITE.projects.slice(0, 4).map((p) => row(p.date, esc(p.title), `${esc(p.kind)} · ${esc(p.role)}`, [esc(p.summary)])).join("")}
      </section>

      <section class="cv-section"><h2 class="section-title">honors &amp; awards</h2>
        ${SITE.awards.map((a) => row(a.date, esc(a.title), esc(a.org) + (a.note ? ` · ${esc(a.note)}` : ""))).join("")}
      </section>

      <section class="cv-section"><h2 class="section-title">certificates</h2>
        ${SITE.certificates.map((c) => row(c.date, esc(c.title), esc(c.org))).join("")}
      </section>

      <section class="cv-section"><h2 class="section-title">skills</h2>
        ${SITE.skills.map((s) => `<div class="cv-row"><div class="cv-date">${esc(s.group)}</div><div class="cv-body tags">${s.items.map((i) => `<span class="tag">${esc(i)}</span>`).join("")}</div></div>`).join("")}
      </section>`;
  }

  /* ---------------------------------------------------------------- boot */
  const page = document.body.dataset.page;
  renderHeader(page);
  renderFooter();
  ({ about: renderAbout, publications: renderPublications, projects: renderProjects, awards: renderAwards, cv: renderCV }[page] || renderAbout)();
})();
