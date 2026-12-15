/* =====================================================
   LAYOUTS DINÁMICOS - @univo
   Inyecta el header y footer con clases de styles.css,
   carga Google Fonts (Plus Jakarta Sans) y activa el menú.
===================================================== */

(function () {
  const getBasePath = () => {
    const script =
      document.currentScript ||
      document.querySelector('script[src*="layouts.js"]');

    if (!script) return "";

    const src = (script.getAttribute("src") || "").split("?")[0].split("#")[0];
    const jsIdx = src.lastIndexOf("js/layouts.js");

    if (jsIdx !== -1) {
      return src.slice(0, jsIdx);
    }

    const lastSlash = src.lastIndexOf("/");
    if (lastSlash !== -1) {
      const dir = src.slice(0, lastSlash + 1);
      return dir.endsWith("js/") ? dir.slice(0, -3) : dir;
    }

    return "";
  };

  const basePath = getBasePath();

  const ensureAssets = () => {
    if (!document.getElementById("uv-jakarta-font")) {
      const fontLink = document.createElement("link");
      fontLink.id = "uv-jakarta-font";
      fontLink.rel = "stylesheet";
      fontLink.href =
        "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
      document.head.appendChild(fontLink);
    }

    const hasStylesheet = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
      (el) => (el.getAttribute("href") || "").includes("css/styles.css")
    );

    if (!hasStylesheet) {
      const cssLink = document.createElement("link");
      cssLink.rel = "stylesheet";
      cssLink.href = `${basePath}css/styles.css`;
      document.head.appendChild(cssLink);
    }
  };

  const getCurrentFile = () => {
    const cleanPath = (window.location.pathname || "")
      .split("?")[0]
      .split("#")[0];
    const file = cleanPath.split("/").pop();
    return file || "index.html";
  };

  const renderHeader = () => {
    const container = document.querySelector('[data-layout="header"]');
    if (!container) return;

    const currentFile = getCurrentFile();

    const links = [
      { label: "Inicio", href: `${basePath}index.html`, file: "index.html" },
      { label: "Educación", href: `${basePath}education.html`, file: "education.html" },
      { label: "Novedades", href: `${basePath}novedades.html`, file: "novedades.html" },
      { label: "Sedes", href: `${basePath}sedes.html`, file: "sedes.html" },
      { label: "Sobre nosotros", href: `${basePath}sobre-nosotros.html`, file: "sobre-nosotros.html" },
      { label: "Tienda", href: `${basePath}tienda.html`, file: "tienda.html", store: true }
    ];

    const navMarkup = links
      .map((item) => {
        const active = currentFile === item.file ? ' aria-current="page"' : "";
        const cls = item.store ? ' class="nav-store"' : "";
        return `<a href="${item.href}"${cls}${active}>${item.label}</a>`;
      })
      .join("\n          ");

    container.innerHTML = `
      <header class="site-header" id="top">
        <div class="site-header__inner">
          <a class="brand" href="${basePath}index.html" aria-label="UNIVO Inicio">
            <span class="brand__monogram">U<span>N</span>IVO</span>
            <span class="brand__name">Sistema visual</span>
          </a>

          <button
            class="nav-toggle"
            type="button"
            aria-label="Abrir o cerrar menú"
            aria-expanded="false"
            aria-controls="primary-navigation"
          >
            <span></span>
            <span></span>
          </button>

          <nav class="primary-nav" id="primary-navigation" aria-label="Navegación principal">
            ${navMarkup}
          </nav>
        </div>
      </header>
    `;
  };

  const renderFooter = () => {
    const container = document.querySelector('[data-layout="footer"]');
    if (!container) return;

    const year = new Date().getFullYear();

    container.innerHTML = `
      <footer class="site-footer">
        <div class="site-footer__main">
          <div class="footer-brand">
            <a class="brand brand--footer" href="${basePath}index.html" aria-label="UNIVO Inicio">
              <span class="brand__monogram">U<span>N</span>IVO</span>
              <span class="brand__name">Sistema visual</span>
            </a>
            <p>Impulsando tu formación y proyectos en cada etapa.</p>
          </div>

          <div class="footer-column">
            <h2>Secciones</h2>
            <a href="${basePath}index.html">Inicio</a>
            <a href="${basePath}education.html">Educación</a>
            <a href="${basePath}novedades.html">Novedades</a>
            <a href="${basePath}sedes.html">Sedes</a>
          </div>

          <div class="footer-column">
            <h2>Explorar</h2>
            <a href="${basePath}sobre-nosotros.html">Sobre nosotros</a>
            <a href="${basePath}tienda.html">Tienda</a>
          </div>

          <div class="footer-column">
            <h2>Canales</h2>
            <a href="${basePath}sedes.html">Sedes y atención</a>
            <a href="${basePath}novedades.html">Comunicados</a>
          </div>
        </div>

        <div class="site-footer__bottom">
          <span>© ${year} UNIVO. Todos los derechos reservados.</span>
          <a href="#top">Volver arriba</a>
        </div>
      </footer>
    `;
  };

  const bindEvents = () => {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".primary-nav");

    if (toggle && nav) {
      const closeMenu = () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.classList.remove("menu-open");
      };

      toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        nav.classList.toggle("is-open", !isOpen);
        document.body.classList.toggle("menu-open", !isOpen);
      });

      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMenu();
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
      });
    }

    if (header) {
      const handleScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
    }
  };

  const run = () => {
    ensureAssets();
    renderHeader();
    renderFooter();
    bindEvents();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
