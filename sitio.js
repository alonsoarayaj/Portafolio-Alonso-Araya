const crear = (tag, props = {}, hijos = []) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};

// Las rutas que guarda el panel pueden empezar con "/"
const ruta = (r) => (r || "").replace(/^\//, "");
const youtubeId = (v) => (String(v || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1] || String(v || "").trim();
let SITIO = {};

// Carga los textos y archivos que editas en el panel (contenido.json)
async function iniciar() {
try {
  const r = await fetch("contenido.json", { cache: "no-cache" });
  if (!r.ok) throw new Error();
  SITIO = await r.json();
} catch {
  console.warn("No se pudo leer contenido.json");
}
const dato = (clave) => clave.split(".").reduce((o, k) => o?.[k], SITIO);
for (const e of document.querySelectorAll("[data-texto]")) if (dato(e.dataset.texto)) e.textContent = dato(e.dataset.texto);
for (const e of document.querySelectorAll("[data-src]")) if (dato(e.dataset.src)) e.src = ruta(dato(e.dataset.src));

const bio = document.getElementById("bio");
if (bio) for (const p of (SITIO.acerca?.texto || "").split(/\n\s*\n/)) bio.append(crear("p", { textContent: p }));
const retrato = document.getElementById("retrato");
if (retrato && SITIO.acerca?.foto) retrato.replaceChildren(crear("img", { src: ruta(SITIO.acerca.foto), alt: "Retrato" }));

// Portada
const video = document.getElementById("video-portada");
if (video) {
  const boton = document.getElementById("sonido");
  video.addEventListener("error", () => video.hidden = true);
  video.muted = true;
  video.src = ruta(SITIO.portada?.video) || "media/portada.mp4";
  video.addEventListener("playing", () => boton.hidden = false);
  boton.addEventListener("click", () => {
    video.muted = !video.muted;
    boton.textContent = video.muted ? "Activar sonido" : "Silenciar";
  });
}

// Videos y fotografías: filas de 3 con subtítulo
const pie = (x) => crear("figcaption", {}, [x.titulo, crear("small", { textContent: x.detalle })]);
// Cada fila se desplaza hacia los lados con las flechas
const carrusel = (nombre, figuras) => {
  const fila = crear("div", { className: "fila" }, figuras);
  const flecha = (dir, clase, signo, texto) => {
    const b = crear("button", { type: "button", className: "flecha " + clase, textContent: signo, hidden: true });
    b.setAttribute("aria-label", texto + " en " + nombre);
    b.addEventListener("click", () => fila.scrollBy({ left: dir * (fila.clientWidth + 24) }));
    return b;
  };
  const antes = flecha(-1, "antes", "‹", "Anteriores"), despues = flecha(1, "despues", "›", "Siguientes");
  const caja = crear("div", { className: "carrusel" }, [fila, antes, despues]);
  const revisar = () => {
    antes.hidden = fila.scrollLeft < 2;
    despues.hidden = fila.scrollLeft + fila.clientWidth > fila.scrollWidth - 2;
    const marco = fila.querySelector(".marco");
    if (marco) caja.style.setProperty("--centro", marco.offsetHeight / 2 + "px");
  };
  fila.addEventListener("scroll", revisar, { passive: true });
  new ResizeObserver(revisar).observe(fila);
  return caja;
};
const pintarFilas = (contenedor, filas, medio) => {
  for (const f of filas.filter((c) => c.elementos?.length)) contenedor.append(crear("section", { className: "grupo" }, [
    crear("h2", { textContent: f.subtitulo }),
    carrusel(f.subtitulo, f.elementos.map((x) => crear("figure", {}, [medio(x), pie(x)])))
  ]));
};

const lista = document.getElementById("lista-videos");
if (lista) pintarFilas(lista, SITIO.videos?.categorias || [], (v) => {
  const marco = crear("div", { className: "marco" });
  if (v.youtube) marco.append(crear("iframe", { src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(youtubeId(v.youtube)), title: v.titulo, allow: "fullscreen; encrypted-media; picture-in-picture", allowFullscreen: true, loading: "lazy" }));
  else if (v.archivo) marco.append(crear("video", { src: ruta(v.archivo), controls: true, preload: "metadata" }));
  else marco.append("Tu video");
  return marco;
});

const galeria = document.getElementById("lista-fotos");
if (galeria) {
  const visor = document.getElementById("visor"), grande = document.getElementById("visor-img");
  pintarFilas(galeria, SITIO.fotos?.categorias || [], (f) => {
    if (!f.archivo) return crear("div", { className: "marco foto", textContent: "Tu fotografía" });
    const boton = crear("button", { type: "button", className: "marco foto" }, [crear("img", { src: ruta(f.archivo), alt: f.titulo, loading: "lazy" })]);
    boton.addEventListener("click", () => { grande.src = ruta(f.archivo); grande.alt = f.titulo; visor.showModal(); });
    return boton;
  });
}

// Contacto
const formulario = document.getElementById("formulario");
if (formulario) formulario.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const estado = document.getElementById("estado");
  const d = new FormData(formulario);
  // El tema elegido va en el asunto del correo que recibes
  const titulo = [d.get("tema"), d.get("asunto")].filter(Boolean).join(" - ");
  d.set("subject", titulo);
  const { formspree, correo } = SITIO.contacto || {};
  if (formspree) {
    estado.textContent = "Enviando…";
    try {
      const r = await fetch(formspree, { method: "POST", body: d, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      formulario.reset();
      estado.textContent = "Mensaje enviado. ¡Gracias!";
    } catch {
      estado.textContent = "No se pudo enviar. Inténtalo de nuevo en unos minutos.";
    }
  } else if (correo) {
    const cuerpo = `${d.get("mensaje")}\n\n${d.get("nombre")} (${d.get("correo")})`;
    location.href = `mailto:${correo}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(cuerpo)}`;
    estado.textContent = "Se abrirá tu programa de correo. Si no se abre, escribe a " + correo;
  } else {
    estado.textContent = "El formulario todavía no está conectado, así que el mensaje no se envió.";
  }
});

}
iniciar();

// Transición suave: la página se desvanece antes de abrir otra del sitio
document.addEventListener("click", (ev) => {
  const a = ev.target.closest("a[href]");
  if (!a || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || a.target) return;
  if (!/\.html(#.*)?$/.test(a.getAttribute("href"))) return;
  if (a.hash && document.getElementById(a.hash.slice(1))) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  ev.preventDefault();
  document.body.classList.add("saliendo");
  setTimeout(() => { location.href = a.href; }, 300);
});
// Al volver con el botón "atrás", la página se muestra de nuevo
addEventListener("pageshow", () => document.body.classList.remove("saliendo"));

// Tres clics seguidos en el logo abren el administrador; uno o dos van al inicio
(() => {
  let clics = 0, espera;
  document.addEventListener("click", e => {
    const logo = e.target.closest && e.target.closest(".marca .logo");
    if (!logo || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    clearTimeout(espera);
    if (++clics === 3) { clics = 0; location.href = "admin.html"; return; }
    espera = setTimeout(() => { clics = 0; location.href = "index.html"; }, 500);
  }, true);
})();

// Videos de Vimeo: miniatura limpia; el reproductor aparece al hacer clic
(() => {
  const estilo = document.createElement("style");
  estilo.textContent = ".marco iframe{color-scheme:normal}.tapa{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:#000 center/cover no-repeat;cursor:pointer}" +
    ".tapa span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:24px;line-height:64px;opacity:0;transition:opacity .2s}" +
    ".tapa:hover span,.tapa:focus-visible span{opacity:1}@media(hover:none){.tapa span{opacity:.85}}";
  document.head.append(estilo);
  function tapar(video, url, imagen) {
    const tapa = document.createElement("button");
    tapa.type = "button";
    tapa.className = "tapa";
    tapa.setAttribute("aria-label", "Reproducir " + video.title);
    tapa.style.backgroundImage = `url("${imagen}")`;
    tapa.innerHTML = "<span>▶</span>";
    tapa.onclick = () => {
      video.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      url.searchParams.set("autoplay", "1");
      video.src = url.href;
      tapa.remove();
    };
    video.parentElement.style.position = "relative";
    video.parentElement.append(tapa);
  }
  document.querySelectorAll('.marco iframe[src*="youtube-nocookie.com/embed/"]').forEach(video => {
    const url = new URL(video.src);
    tapar(video, url, "https://i.ytimg.com/vi/" + url.pathname.split("/").pop() + "/hqdefault.jpg");
  });
  document.querySelectorAll('.marco iframe[src*="player.vimeo.com/video/"]').forEach(async video => {
    const url = new URL(video.src);
    const id = url.pathname.split("/").pop(), clave = url.searchParams.get("h");
    try {
      const pagina = "https://vimeo.com/" + id + (clave ? "/" + clave : "");
      const r = await fetch("https://vimeo.com/api/oembed.json?width=960&url=" + encodeURIComponent(pagina));
      if (!r.ok) return; // si Vimeo no entrega la miniatura, queda el reproductor normal
      const { thumbnail_url, width, height } = await r.json();
      // Video vertical: marco 9:16 centrado, sin franjas a los lados
      if (height > width) Object.assign(video.parentElement.style, { aspectRatio: width + " / " + height, width: "100%", maxWidth: "320px", marginInline: "auto" });
      if (!thumbnail_url) return;
      tapar(video, url, thumbnail_url);
    } catch {}
  });
})();
