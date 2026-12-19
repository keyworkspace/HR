/* =========================================================
   H&R · layouts/layouts.js
   Header y footer compartidos.
========================================================= */
(function () {
  "use strict";

  var PAGE = (document.body && document.body.getAttribute("data-page")) || "";

  var NAV = [
    { href: "index.html",          label: "Inicio",           key: "inicio" },
    { href: "novedades.html",      label: "Novedades",        key: "novedades" },
    { href: "tienda.html",         label: "Tienda",           key: "tienda" },
    { href: "education.html",      label: "Education",        key: "education" },
    { href: "sedes.html",          label: "Sedes y horarios", key: "sedes" },
    { href: "sobre-nosotros.html", label: "Sobre nosotros",   key: "sobre-nosotros" }
  ];

  var FOOTER_NAV = [
    { href: "tienda.html",         label: "Tienda de ropa" },
    { href: "education.html",      label: "H&R Education" },
    { href: "sedes.html",          label: "Sedes y departamentos" },
    { href: "sobre-nosotros.html", label: "Sobre nosotros" },
    { href: "novedades.html",      label: "Novedades" }
  ];

  function buildHeader() {
    var links = NAV.map(function (item) {
      var current = item.key === PAGE ? ' aria-current="page"' : "";
      return '<a href="' + item.href + '"' + current + ">" + item.label + "</a>";
    }).join("");

    return (
      '<header class="site-header">' +
        '<div class="site-header-inner">' +
          '<a class="site-logo" href="index.html" aria-label="Inicio de Hernández y Romero">' +
            'Hernández <span>&amp;</span> Romero' +
          '</a>' +
          '<button class="site-menu-toggle" type="button" ' +
            'aria-label="Abrir menú" aria-expanded="false" aria-controls="site-nav">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
          '<nav class="site-nav" id="site-nav" aria-label="Navegación principal">' +
            links +
          '</nav>' +
        '</div>' +
      '</header>'
    );
  }

  function buildFooter() {
    var year = new Date().getFullYear();

    var links = FOOTER_NAV.map(function (item) {
      return '<a href="' + item.href + '">' + item.label + "</a>";
    }).join("");

    return (
      '<footer class="site-footer">' +
        '<div class="site-footer-inner">' +

          '<div class="site-footer-brand">' +
            '<a class="site-logo" href="index.html">Hernández <span>&amp;</span> Romero</a>' +
            '<p>Tienda de ropa y sublimación de camisas por encargo. El Salvador.</p>' +
          '</div>' +

          '<nav class="site-footer-nav" aria-label="Explorar">' +
            '<h4>Explorar</h4>' +
            links +
          '</nav>' +

          '<nav class="site-footer-nav" aria-label="Atención">' +
            '<h4>Atención</h4>' +
            '<a href="tienda.html">Tienda en línea</a>' +
            '<a href="sedes.html">Sede central</a>' +
            '<a href="sedes.html#hr-print">HR Print</a>' +
            '<a href="education.html#cotizar">Cotizar Education</a>' +
          '</nav>' +

        '</div>' +
        '<div class="site-footer-bottom">' +
          '<p>© ' + year + ' Hernández &amp; Romero. Todos los derechos reservados.</p>' +
        '</div>' +
      '</footer>'
    );
  }

  function inject() {
    document.querySelectorAll('[data-layout="header"]').forEach(function (slot) {
      slot.innerHTML = buildHeader();
    });

    document.querySelectorAll('[data-layout="footer"]').forEach(function (slot) {
      slot.innerHTML = buildFooter();
    });

    var toggle = document.querySelector(".site-menu-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
})();
