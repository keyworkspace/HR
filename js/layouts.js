/* =====================================================
   LAYOUTS DE TIENDA — HEADER Y FOOTER
   Inyecta encabezado y pie con estilos activos
===================================================== */

(function () {
  const getBasePath = () => {
    const script =
      document.currentScript ||
      document.querySelector('script[src*="layouts.js"]');
    if (!script) return "";

    const src = (script.getAttribute("src") || "").split("?")[0].split("#")[0];
    const idx = src.lastIndexOf("js/layouts.js");
    if (idx !== -1) return src.slice(0, idx);

    const slash = src.lastIndexOf("/");
    if (slash !== -1) {
      const folder = src.slice(0, slash + 1);
      return folder.endsWith("js/") ? folder.slice(0, -3) : folder;
    }
    return "";
  };

  const basePath = getBasePath();

  const ensureStyles = () => {
    const hasMainCss = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
      (el) => (el.getAttribute("href") || "").includes("css/styles.css")
    );

    if (!hasMainCss) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `${basePath}css/styles.css`;
      document.head.appendChild(link);
    }

    if (!document.getElementById("store-layout-fallback")) {
      const style = document.createElement("style");
      style.id = "store-layout-fallback";
      style.textContent = `
        [data-layout="header"] { position: sticky; top: 0; z-index: 1000; width: 100%; }
        .site-header { background: rgba(255,255,255,0.97); border-bottom: 2px solid #0d9b9a; }
        .site-header__inner { display: flex; align-items: center; justify-content: space-between; width: min(92%, 1500px); min-height: 88px; margin-inline: auto; gap: 24px; }
        .primary-nav { display: flex; align-items: center; gap: 28px; }
        .site-footer { background: #06315d; color: #ffffff; border-top: 4px solid #f6b715; padding: 75px 5% 24px; }
        .site-footer__main { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 40px; padding-bottom: 50px; }
        .footer-column { display: flex; flex-direction: column; gap: 12px; }
      `;
      document.head.appendChild(style);
    }
  };

  const getCurrentFile = () => {
    const file = (window.location.pathname || "").split("/").pop().split("?")[0].split("#")[0];
    return file || "index.html";
  };

  const renderHeader = () => {
    const host = document.querySelector('[data-layout="header"]');
    if (!host) return;

    const currentFile = getCurrentFile();
    const links = [
      { label: "Inicio", href: `${basePath}index.html`, file: "index.html" },
      { label: "Tienda", href: `${basePath}tienda.html`, file: "tienda.html" },
      { label: "Novedades", href: `${basePath}novedades.html`, file: "novedades.html" },
      { label: "Sedes", href: `${basePath}sedes.html`, file: "sedes.html" },
      { label: "Sobre nosotros", href: `${basePath}sobre-nosotros.html`, file: "sobre-nosotros.html" },
      { label: "Ver carrito", href: "#carrito", file: "", isCta: true }
    ];

    const navHtml = links
      .map((item) => {
        const current = item.file && currentFile === item.file ? ' aria-current="page"' : "";
        const cls = item.isCta ? ' class="nav-cta" data-open-cart="true"' : "";
        return `<a href="${item.href}"${cls}${current}>${item.label}</a>`;
      })
      .join("\n        ");

    host.innerHTML = `
      <header class="site-header" id="top">
        <div class="site-header__inner">
          <a class="brand" href="${basePath}index.html" aria-label="Inicio de la tienda">
            <span class="brand__title">Tienda <span>Activa</span></span>
            <span class="brand__sub">Colección y pedidos</span>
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

          <nav class="primary-nav" id="primary-navigation" aria-label="Navegación de la tienda">
            ${navHtml}
          </nav>
        </div>
      </header>
    `;
  };

  const renderFooter = () => {
    const host = document.querySelector('[data-layout="footer"]');
    if (!host) return;

    const year = new Date().getFullYear();

    host.innerHTML = `
      <footer class="site-footer">
        <div class="site-footer__main">
          <div class="footer-brand">
            <a class="brand" href="${basePath}index.html">
              <span class="brand__title">Tienda <span>Activa</span></span>
              <span class="brand__sub">Colección y pedidos</span>
            </a>
            <p>Piezas prácticas, diseño limpio y atención directa en cada entrega.</p>
          </div>

          <div class="footer-column">
            <h2>Tienda</h2>
            <a href="${basePath}index.html">Inicio</a>
            <a href="${basePath}tienda.html">Catálogo</a>
            <a href="${basePath}novedades.html">Novedades</a>
          </div>

          <div class="footer-column">
            <h2>Información</h2>
            <a href="${basePath}sobre-nosotros.html">Sobre nosotros</a>
            <a href="${basePath}sedes.html">Sedes y puntos de retiro</a>
          </div>

          <div class="footer-column">
            <h2>Atención</h2>
            <a href="${basePath}sedes.html">Horarios y entregas</a>
            <a href="#top" data-open-cart="true">Resumen de pedido</a>
          </div>
        </div>

        <div class="site-footer__bottom">
          <span>© ${year} Tienda Activa. Todos los derechos reservados.</span>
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
      const closeNav = () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.classList.remove("menu-open");
      };

      toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
        document.body.classList.toggle("menu-open", !open);
      });

      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", closeNav);
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeNav();
      });
    }

    if (header) {
      const handleScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    document.querySelectorAll('[data-open-cart="true"]').forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const drawer = document.getElementById("cart-drawer");
        if (drawer) {
          drawer.classList.add("is-open");
          drawer.setAttribute("aria-hidden", "false");
        }
      });
    });
  };

  const init = () => {
    ensureStyles();
    renderHeader();
    renderFooter();
    bindEvents();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
