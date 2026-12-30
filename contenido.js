// ESTE ES EL ARCHIVO QUE EDITAS para cambiar el contenido del sitio.
const SITIO = {
  // Para recibir mensajes: crea un formulario en formspree.io y pega aquí su dirección.
  formspree: "",   // ej: "https://formspree.io/f/abcdwxyz"
  // Alternativa sin Formspree: tu correo (abre el programa de correo del visitante).
  correo: "",

  // Cada categoría es una fila. Para sumar un video o foto, copia una línea dentro de su categoría.
  // Videos: usa "youtube" (el código que va después de v=) o "archivo" (ej: "media/corto.mp4").
  videos: [
    { subtitulo: "Registro de Eventos", elementos: [
      { titulo: "Título del video 1", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 2", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 3", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 4", detalle: "Descripción breve", youtube: "", archivo: "" }
    ] },
    { subtitulo: "Celebraciones Familiares", elementos: [
      { titulo: "Título del video 1", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 2", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 3", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 4", detalle: "Descripción breve", youtube: "", archivo: "" }
    ] },
    { subtitulo: "Marketing Redes Sociales", elementos: [
      { titulo: "Título del video 1", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 2", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 3", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 4", detalle: "Descripción breve", youtube: "", archivo: "" }
    ] },
    { subtitulo: "Documental", elementos: [
      { titulo: "Título del video 1", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 2", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 3", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 4", detalle: "Descripción breve", youtube: "", archivo: "" }
    ] },
    { subtitulo: "Animación", elementos: [
      { titulo: "Título del video 1", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 2", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 3", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 4", detalle: "Descripción breve", youtube: "", archivo: "" }
    ] },
    { subtitulo: "Ficción", elementos: [
      { titulo: "Título del video 1", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 2", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 3", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 4", detalle: "Descripción breve", youtube: "", archivo: "" }
    ] },
    { subtitulo: "Experimentación Artística", elementos: [
      { titulo: "Título del video 1", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 2", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 3", detalle: "Descripción breve", youtube: "", archivo: "" },
      { titulo: "Título del video 4", detalle: "Descripción breve", youtube: "", archivo: "" }
    ] }
  ],

  // Fotografías: pon las imágenes en la carpeta media y escribe su nombre en "archivo".
  fotos: [
    { subtitulo: "Eventos", elementos: [
      { titulo: "Título de la fotografía 1", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 2", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 3", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 4", detalle: "Descripción breve", archivo: "" }
    ] },
    { subtitulo: "Celebraciones Familiares", elementos: [
      { titulo: "Título de la fotografía 1", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 2", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 3", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 4", detalle: "Descripción breve", archivo: "" }
    ] },
    { subtitulo: "Proyectos Artísticos o Personales", elementos: [
      { titulo: "Título de la fotografía 1", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 2", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 3", detalle: "Descripción breve", archivo: "" },
      { titulo: "Título de la fotografía 4", detalle: "Descripción breve", archivo: "" }
    ] }
  ]
};
