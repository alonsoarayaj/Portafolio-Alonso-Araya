const crear = (tag, props = {}, hijos = []) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};

// Portada
const video = document.getElementById("video-portada");
if (video) {
  const boton = document.getElementById("sonido");
  const fuente = video.querySelector("source");
  fuente.addEventListener("error", () => video.hidden = true);
  if (fuente.parentNode.networkState === 3) video.hidden = true;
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
  for (const f of filas) contenedor.append(crear("section", { className: "grupo" }, [
    crear("h2", { textContent: f.subtitulo }),
    carrusel(f.subtitulo, f.elementos.map((x) => crear("figure", {}, [medio(x), pie(x)])))
  ]));
};

const lista = document.getElementById("lista-videos");
if (lista) pintarFilas(lista, SITIO.videos, (v) => {
  const marco = crear("div", { className: "marco" });
  if (v.youtube) marco.append(crear("iframe", { src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube), title: v.titulo, allow: "fullscreen; encrypted-media; picture-in-picture", allowFullscreen: true, loading: "lazy" }));
  else if (v.archivo) marco.append(crear("video", { src: v.archivo, controls: true, preload: "metadata" }));
  else marco.append("Tu video");
  return marco;
});

const galeria = document.getElementById("lista-fotos");
if (galeria) {
  const visor = document.getElementById("visor"), grande = document.getElementById("visor-img");
  pintarFilas(galeria, SITIO.fotos, (f) => {
    if (!f.archivo) return crear("div", { className: "marco foto", textContent: "Tu fotografía" });
    const boton = crear("button", { type: "button", className: "marco foto" }, [crear("img", { src: f.archivo, alt: f.titulo, loading: "lazy" })]);
    boton.addEventListener("click", () => { grande.src = f.archivo; grande.alt = f.titulo; visor.showModal(); });
    return boton;
  });
}

// Contacto
const formulario = document.getElementById("formulario");
if (formulario) formulario.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const estado = document.getElementById("estado");
  const d = new FormData(formulario);
  if (SITIO.formspree) {
    estado.textContent = "Enviando…";
    try {
      const r = await fetch(SITIO.formspree, { method: "POST", body: d, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      formulario.reset();
      estado.textContent = "Mensaje enviado. ¡Gracias!";
    } catch {
      estado.textContent = "No se pudo enviar. Inténtalo de nuevo en unos minutos.";
    }
  } else if (SITIO.correo) {
    const cuerpo = `${d.get("mensaje")}\n\n${d.get("nombre")} (${d.get("correo")})`;
    location.href = `mailto:${SITIO.correo}?subject=${encodeURIComponent(d.get("asunto") || "Contacto desde el portafolio")}&body=${encodeURIComponent(cuerpo)}`;
    estado.textContent = "Se abrirá tu programa de correo. Si no se abre, escribe a " + SITIO.correo;
  } else {
    estado.textContent = "El formulario todavía no está conectado, así que el mensaje no se envió.";
  }
});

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
