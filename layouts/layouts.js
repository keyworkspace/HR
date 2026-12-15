(function () {
  const PAGES = [
    { href: "index.html", label: "Inicio", id: "home" },
    { href: "tienda.html", label: "Tienda", id: "tienda" },
    { href: "education.html", label: "Education", id: "education" },
    { href: "novedades.html", label: "Novedades", id: "novedades" },
    { href: "sedes.html", label: "Sedes", id: "sedes" },
    { href: "sobre-nosotros.html", label: "Sobre nosotros", id: "sobre-nosotros" }
  ];

  function getActivePageId() {
    const bodyPage = document.body && document.body.dataset ? document.body.dataset.page : "";
    if (bodyPage) return bodyPage;

    const path = (window.location.pathname || "").toLowerCase();
    const currentFile = path.split("/").pop() || "index.html";
    const matched = PAGES.find((p) => p.href.toLowerCase() === currentFile);
    return matched ? matched.id : "";
  }

  function renderHeader(target) {
    const activeId = getActivePageId();
    const navLinks = PAGES.map((page) => {
      const isActive = page.id === activeId;
      return `<li><a href="${page.href}"${isActive ? ' aria-current="page" class="is-active"' : ""}>${page.label}</a></li>`;
    }).join("");

    target.innerHTML = `
      <header class="site-header" data-site-header>
        <div class="site-header-inner">
          <a href="index.html" class="site-brand" aria-label="Inicio H&R">
            <span class="site-brand-mark">H&amp;R</span>
          </a>

          <button
            type="button"
            class="site-nav-toggle"
            aria-label="Abrir menú de navegación"
            aria-expanded="false"
            data-nav-toggle
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav class="site-nav" aria-label="Navegación principal" data-site-nav>
            <ul class="site-nav-list">
              ${navLinks}
            </ul>
            <a href="tienda.html" class="site-nav-cta">Tienda 24/7</a>
          </nav>
        </div>
      </header>
    `;

    const toggleBtn = target.querySelector("[data-nav-toggle]");
    const navEl = target.querySelector("[data-site-nav]");
    if (toggleBtn && navEl) {
      toggleBtn.addEventListener("click", function () {
        const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!expanded));
        navEl.classList.toggle("is-open", !expanded);
      });
    }
  }

  function renderFooter(target) {
    const activeId = getActivePageId();
    const footerLinks = PAGES.map((page) => {
      const isActive = page.id === activeId;
      return `<li><a href="${page.href}"${isActive ? ' aria-current="page"' : ""}>${page.label}</a></li>`;
    }).join("");

    const year = new Date().getFullYear();

    target.innerHTML = `
      <footer class="site-footer" data-site-footer>
        <div class="site-footer-inner">
          <div class="site-footer-brand">
            <a href="index.html" class="site-brand">H&amp;R</a>
            <p>
              Sede Central abierta todos los días de 8:00 a. m. a 4:00 p. m.
              y tienda en línea disponible 24/7.
            </p>
          </div>

          <div class="site-footer-col">
            <h4>Secciones</h4>
            <ul>
              ${footerLinks}
            </ul>
          </div>

          <div class="site-footer-col">
            <h4>Atención y horarios</h4>
            <ul>
              <li><a href="sedes.html">Sede Central: Lun–Dom · 8:00 a. m. – 4:00 p. m.</a></li>
              <li><a href="tienda.html">Tienda en línea: 24/7</a></li>
              <li><a href="education.html#cotizar">Cotizaciones H&amp;R Education</a></li>
              <li><a href="404.html">Ayuda y navegación</a></li>
            </ul>
          </div>
        </div>

        <div class="site-footer-bottom">
          <span>© ${year} H&amp;R. Todos los derechos reservados.</span>
        </div>
      </footer>
    `;
  }

  function initLayouts() {
    document.querySelectorAll('[data-layout="header"]').forEach(renderHeader);
    document.querySelectorAll('[data-layout="footer"]').forEach(renderFooter);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLayouts);
  } else {
    initLayouts();
  }
})();
