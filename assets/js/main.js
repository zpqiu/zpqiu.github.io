(function () {
  "use strict";

  const publications = Array.isArray(window.SELECTED_PUBLICATIONS) ? window.SELECTED_PUBLICATIONS : [];

  /* ---- Theme Management ---- */
  function initTheme() {
    if (!document.documentElement.getAttribute("data-theme")) {
      const saved = localStorage.getItem("theme");
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
    }

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
      });
    }
  }

  /* ---- Sticky Header Hairline ---- */
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Copy Email Button ---- */
  function initEmailCopy() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;
    const email = btn.getAttribute("data-email");
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        btn.classList.add("copied");
        setTimeout(() => btn.classList.remove("copied"), 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ---- Expandable News ---- */
  function initNewsToggle() {
    const list = document.getElementById("news-list");
    const btn = document.getElementById("news-toggle");
    if (!list || !btn) return;

    const olderCount = list.querySelectorAll(".news-older").length;
    if (olderCount === 0) {
      btn.style.display = "none";
      return;
    }

    const updateLabel = () => {
      const expanded = list.classList.contains("expanded");
      btn.textContent = expanded ? "Show less" : `Show earlier news (${olderCount})`;
    };
    updateLabel();

    btn.addEventListener("click", () => {
      list.classList.toggle("expanded");
      updateLabel();
    });
  }

  /* ---- Selected Publications Rendering ---- */
  const EXT_ICON = `<svg class="ext-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h6v6"/><path d="M12.5 3.5L5 11"/></svg>`;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAuthors(authors) {
    return authors
      .map((a) => {
        const classes = [];
        if (a.me) classes.push("author-me");
        if (a.intern) classes.push("author-intern");
        const suffix = a.equal ? "*" : "";
        const name = escapeHtml(a.name) + suffix;
        return classes.length ? `<span class="${classes.join(" ")}">${name}</span>` : name;
      })
      .join(", ");
  }

  function renderPubItem(pub) {
    const titleHtml = pub.url
      ? `<a href="${escapeHtml(pub.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}${EXT_ICON}</a>`
      : escapeHtml(pub.title);

    const insightHtml = pub.insight
      ? `<p class="pub-insight${pub.highlight ? " is-highlight" : ""}">${pub.insight}</p>`
      : "";

    const linksHtml = (pub.links || [])
      .map(
        (lnk) =>
          `<a class="pub-link-chip" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}</a>`
      )
      .join("");

    const impactHtml = pub.impact
      ? `<span class="pub-impact-badge">${escapeHtml(pub.impact)}</span>`
      : "";

    const metaRow = linksHtml || impactHtml ? `<div class="pub-meta-row">${linksHtml}${impactHtml}</div>` : "";

    return `
      <li class="pub-item">
        <div class="pub-venue-col">
          <span class="venue-badge${pub.highlight ? " is-highlight" : ""}">${escapeHtml(pub.venue)}</span>
        </div>
        <div class="pub-body">
          <h3 class="pub-title">${titleHtml}</h3>
          <p class="pub-authors">${renderAuthors(pub.authors)}</p>
          ${insightHtml}
          ${metaRow}
        </div>
      </li>
    `;
  }

  function renderPublications() {
    const container = document.getElementById("pub-container");
    if (!container) return;
    container.innerHTML = `<ul class="pub-list">${publications.map(renderPubItem).join("")}</ul>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initHeaderScroll();
    initEmailCopy();
    initNewsToggle();
    renderPublications();
  });
})();
