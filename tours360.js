/* =====================================================================
   TOURS360.JS — Alianza Empresarial
   ---------------------------------------------------------------------
   UN SOLO ARCHIVO para todos los recorridos 360° de los proyectos.
   Agrega una sección "Recorrido 360°" justo antes de la galería de
   cada proyecto, con los colores y las letras de esa página.

   CÓMO SE USA EN UNA PÁGINA
   - En el <head> de la página del proyecto, junto a asesores.js:
         <script src="../tours360.js" defer></script>
   - Nada más. La sección aparece sola.

   CÓMO AGREGAR UN PROYECTO NUEVO (cuando tenga su tour en Kuula)
   1) Copia una línea de la lista TOURS de abajo.
   2) Cambia la clave por el nombre de la carpeta de la página
      (ej: "santorini"), el nombre, el código del tour y la foto.
   3) El "tema" debe ser uno de los de TEMAS (lemont, chiguiros, colina, santorini, hacienda).
      Si el proyecto tiene colores nuevos, copia un tema y cámbialo.
   El código del tour es lo que va al final del enlace de Kuula:
      https://kuula.co/share/collection/7Mlst  →  "7Mlst"
   ===================================================================== */
(function () {
  "use strict";

  /* -------------------------------------------------------------------
     1. PROYECTOS CON RECORRIDO
        clave    = carpeta de la página (como en asesores.js)
        portada  = foto que se ve antes de tocar "Iniciar recorrido"
                   (ruta desde la carpeta de la página)
     ------------------------------------------------------------------- */
  var TOURS = {
    "lemont": {
      tema: "lemont", nombre: "Le Mont Reserve", corto: "Le Mont",
      kuula: "7Mlst", portada: "img/real-05-land.jpg"
    },
    "chiguiros": {
      tema: "chiguiros", nombre: "Los Chigüiros Club Campestre", corto: "Los Chigüiros",
      kuula: "7H8bs", portada: "img/real-03-land.jpg"
    },
    "colina-campestre-reservado": {
      tema: "colina", nombre: "Colina Campestre Reservado", corto: "Colina Campestre",
      kuula: "7M4My", portada: "img/aerial-panorama.jpg"
    },
    "santorini": {
      tema: "santorini", nombre: "Condominio Santorini", corto: "Santorini",
      kuula: "7cFCx", portada: "img/f-aerea-lotes.jpg"
    },
    "hacienda-inglesa": {
      tema: "hacienda", nombre: "Hacienda Inglesa Club Campestre", corto: "Hacienda Inglesa",
      kuula: "71jvt", portada: "img/g1.jpg"
    }
  };

  /* -------------------------------------------------------------------
     2. TEMAS: usan las variables de color de cada página; si alguna
        no existe, queda el color de respaldo que sigue a la coma.
     ------------------------------------------------------------------- */
  var TEMAS = {
    lemont: {
      fondo: "var(--carbon,#1e1e24)", tx: "var(--crema,#f4efe4)", suave: "var(--crema-2,#cfc7b6)",
      acento: "var(--oro,#d9b24c)", linea: "var(--linea,rgba(217,178,76,.28))",
      ftit: "var(--serif,'Cinzel',serif)", ftxt: "var(--sans,'Montserrat',system-ui,sans-serif)",
      ptit: "600", espaciado: ".02em", cursiva: "normal",
      boton: "var(--grad-oro,linear-gradient(135deg,#f6e3a6,#d9b24c 45%,#a97f2c))",
      botonTx: "var(--negro,#0d0d0f)", radio: "100px"
    },
    chiguiros: {
      fondo: "var(--crema,#fbf3e6)", tx: "var(--tinta,#241c17)", suave: "var(--tinta-2,#5b4d42)",
      acento: "var(--sol-2,#d9552e)", linea: "var(--linea-osc,rgba(27,21,18,.13))",
      ftit: "var(--tit,'Jost',system-ui,sans-serif)", ftxt: "var(--txt,'Inter',system-ui,sans-serif)",
      ptit: "500", espaciado: "-.01em", cursiva: "normal",
      boton: "var(--grad-sol,linear-gradient(135deg,#f9c877,#eb8842 48%,#d9552e))",
      botonTx: "var(--carbon,#1b1512)", radio: "100px"
    },
    colina: {
      fondo: "var(--oliva-hondo,#2b3126)", tx: "#ffffff", suave: "rgba(255,255,255,.74)",
      acento: "var(--crema-logo,#ecd8a6)", linea: "rgba(236,216,166,.28)",
      ftit: "var(--ff-d,'Cormorant Garamond',Georgia,serif)", ftxt: "var(--ff-b,'Karla',system-ui,sans-serif)",
      ptit: "300", espaciado: "-.01em", cursiva: "italic",
      boton: "var(--crema-logo,#ecd8a6)", botonTx: "var(--oliva,#3d4536)", radio: "2px"
    },
    santorini: {
      fondo: "var(--crema,#faf9f6)", tx: "var(--negro,#151515)", suave: "var(--gris,#6f6f68)",
      acento: "var(--verde-osc,#3d5c1f)", linea: "var(--linea,#e3e1d9)",
      ftit: "'Newsreader',Georgia,serif", ftxt: "'Manrope',system-ui,sans-serif",
      ptit: "400", espaciado: "-.015em", cursiva: "normal",
      boton: "var(--verde-osc,#3d5c1f)", botonTx: "#ffffff", radio: "100px"
    },
    hacienda: {
      fondo: "var(--verde-osc,#102a24)", tx: "var(--crema,#fff8eb)", suave: "var(--crema-3,#d9cfb6)",
      acento: "var(--dorado,#fdd884)", linea: "var(--linea,rgba(253,216,132,.30))",
      ftit: "var(--tit,'Poppins',system-ui,sans-serif)", ftxt: "var(--txt,'Inter',system-ui,sans-serif)",
      ptit: "500", espaciado: "-.01em", cursiva: "normal",
      boton: "var(--grad-oro,linear-gradient(135deg,#ffe9b0,#fdd884 45%,#d9a943))",
      botonTx: "var(--verde-osc,#102a24)", radio: "100px"
    }
  };

  /* -------------------------------------------------------------------
     De aquí para abajo no hace falta tocar nada.
     ------------------------------------------------------------------- */

  /* ---- Detectar el proyecto según la carpeta (igual que asesores.js) ---- */
  function proyectoDePagina() {
    var ruta = (location.pathname || "/").toLowerCase();
    for (var clave in TOURS) {
      if (TOURS.hasOwnProperty(clave) &&
          (ruta.indexOf("/" + clave + "/") !== -1 ||
           ruta.slice(-(clave.length + 1)) === "/" + clave)) {
        return TOURS[clave];
      }
    }
    return null;
  }

  /* ---- Enlace del tour. Mismos ajustes que usa la página de la constructora ---- */
  function enlaceKuula(codigo) {
    return "https://kuula.co/share/collection/" + codigo +
      "?logo=1&info=0&logosize=129&fs=1&vr=1&zoom=1&sd=1&autorotate=0.16" +
      "&autop=10&autopalt=1&thumbs=3&alpha=0.72&inst=es";
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---- Estilos (todos con prefijo t360 para no chocar con la página) ---- */
  function estilos(t) {
    return "" +
      ".t360{background:" + t.fondo + ";color:" + t.tx + ";font-family:" + t.ftxt + ";" +
        "padding:clamp(64px,10vw,128px) 0;position:relative}" +
      ".t360 *{box-sizing:border-box}" +
      ".t360__in{max-width:1100px;margin:0 auto;padding:0 clamp(20px,5vw,46px)}" +
      ".t360__cab{text-align:center;margin-bottom:clamp(28px,4vw,44px)}" +
      ".t360__eyebrow{display:block;font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;" +
        "font-weight:600;color:" + t.acento + "}" +
      ".t360__t{font-family:" + t.ftit + ";font-weight:" + t.ptit + ";letter-spacing:" + t.espaciado + ";" +
        "line-height:1.08;font-size:clamp(1.9rem,5vw,3.4rem);margin:12px 0 0;text-wrap:balance}" +
      ".t360__t em{font-style:" + t.cursiva + ";color:" + t.acento + "}" +
      ".t360__p{color:" + t.suave + ";max-width:52ch;margin:16px auto 0;line-height:1.7}" +
      ".t360__marco{position:relative;aspect-ratio:16/9;border-radius:18px;overflow:hidden;" +
        "background:#06120c;border:1px solid " + t.linea + ";box-shadow:0 26px 60px rgba(0,0,0,.28)}" +
      ".t360__marco iframe{position:absolute;inset:0;width:100%;height:100%;border:0}" +
      ".t360__portada{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;" +
        "cursor:pointer;background:#06120c;color:#fff;display:grid;place-items:center;font:inherit}" +
      ".t360__portada img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" +
        "transition:transform .8s ease}" +
      ".t360__portada:hover img{transform:scale(1.04)}" +
      ".t360__portada::after{content:'';position:absolute;inset:0;" +
        "background:linear-gradient(180deg,rgba(0,0,0,.12) 30%,rgba(0,0,0,.7))}" +
      ".t360__inv{position:relative;z-index:1;display:grid;justify-items:center;gap:10px;" +
        "text-align:center;padding:16px}" +
      ".t360__play{width:84px;height:84px;border-radius:50%;background:" + t.boton + ";color:" + t.botonTx + ";" +
        "display:grid;place-items:center;box-shadow:0 10px 30px rgba(0,0,0,.4);transition:transform .3s}" +
      ".t360__portada:hover .t360__play{transform:scale(1.07)}" +
      ".t360__inv strong{font-size:1.15rem;font-weight:600;letter-spacing:.02em}" +
      ".t360__inv small{font-size:.88rem;opacity:.85}" +
      ".t360__ins{position:absolute;z-index:2;top:14px;left:14px;background:" + t.acento + ";" +
        "color:" + t.botonTx + ";font-weight:700;font-size:.85rem;border-radius:999px;padding:4px 12px}" +
      ".t360__pie{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center;justify-content:center;" +
        "margin-top:clamp(22px,3vw,32px)}" +
      ".t360__btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;" +
        "padding:0 30px;border-radius:" + t.radio + ";background:" + t.boton + ";color:" + t.botonTx + ";" +
        "font-weight:700;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;" +
        "text-decoration:none;transition:transform .25s,box-shadow .25s}" +
      ".t360__btn:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(0,0,0,.3)}" +
      ".t360__enl{color:" + t.tx + ";font-size:.9rem;text-decoration:underline;" +
        "text-underline-offset:4px;text-decoration-color:" + t.linea + "}" +
      ".t360__enl:hover{color:" + t.acento + "}" +
      ".t360 :focus-visible{outline:3px solid " + t.acento + ";outline-offset:3px}" +
      "@media(max-width:600px){.t360__marco{aspect-ratio:1/1}.t360__play{width:70px;height:70px}}" +
      "@media(prefers-reduced-motion:reduce){.t360 *{transition:none!important}}";
  }

  /* ---- Armar la sección ---- */
  function construir(p) {
    var t = TEMAS[p.tema] || TEMAS.lemont;
    var texto = "Hola, vi el recorrido 360° de " + p.nombre +
      " y estoy interesado, desde la página de Alianza Empresarial.";

    var s = document.createElement("section");
    s.className = "t360";
    s.id = "recorrido360";
    s.setAttribute("aria-labelledby", "t360-titulo");
    s.innerHTML =
      "<style>" + estilos(t) + "</style>" +
      '<div class="t360__in">' +
        '<div class="t360__cab">' +
          '<span class="t360__eyebrow">Recorrido virtual 360°</span>' +
          '<h2 class="t360__t" id="t360-titulo">Camina <em>' + esc(p.corto) + "</em> antes de visitarlo</h2>" +
          '<p class="t360__p">Mira el proyecto desde el aire: las vías, las zonas verdes y el entorno. ' +
            "Toca el botón y arrastra para mirar en todas direcciones.</p>" +
        "</div>" +
        '<div class="t360__marco" id="t360-marco">' +
          '<button type="button" class="t360__portada" aria-label="Iniciar recorrido 360° de ' + esc(p.nombre) + '">' +
            '<img src="' + esc(p.portada) + '" alt="" loading="lazy" decoding="async">' +
            '<span class="t360__ins">360°</span>' +
            '<span class="t360__inv">' +
              '<span class="t360__play"><svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">' +
                '<path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>' +
              "<strong>Iniciar recorrido</strong>" +
              "<small>Arrastra para mirar en todas direcciones</small>" +
            "</span>" +
          "</button>" +
        "</div>" +
        '<div class="t360__pie">' +
          '<a class="t360__btn" data-ae="wa" data-ae-texto="' + esc(texto) + '" ' +
            'href="https://wa.me/573227414391" target="_blank" rel="noopener">Me interesa este proyecto</a>' +
          '<a class="t360__enl" href="' + enlaceKuula(p.kuula) + '" target="_blank" rel="noopener">' +
            "Ver en pantalla completa</a>" +
        "</div>" +
      "</div>";

    /* El tour solo se descarga cuando el cliente lo toca: la página sigue rápida */
    var marco = s.querySelector("#t360-marco");
    s.querySelector(".t360__portada").addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = enlaceKuula(p.kuula);
      f.title = "Recorrido virtual 360° de " + p.nombre;
      f.allow = "fullscreen; xr-spatial-tracking; gyroscope; accelerometer";
      f.allowFullscreen = true;
      marco.innerHTML = "";
      marco.appendChild(f);
      if (typeof window.gtag === "function") {
        window.gtag("event", "tour360_inicio", { proyecto: p.nombre });
      }
    });
    return s;
  }

  function iniciar() {
    var p = proyectoDePagina();
    if (!p || document.getElementById("recorrido360")) return;
    var destino = document.getElementById("galeria") || document.getElementById("contacto");
    if (!destino) return;
    destino.parentNode.insertBefore(construir(p), destino);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
