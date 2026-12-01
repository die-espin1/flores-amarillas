// Video "For you" + letras sincronizadas
var video = document.querySelector("#foryou");
var lyrics = document.querySelector("#lyrics");
var playBtn = document.querySelector("#play-btn");

// ---------------------------------------------------------------
// LETRAS: agrega una línea por objeto, con el segundo (puede ser
// decimal) en que debe aparecer. Dura hasta que empieza la siguiente.
// Opcional: "end" para forzar cuándo desaparece esa línea.
// Ejemplo del formato (reemplaza por la letra real del video):
//   { text: "Texto de la línea 1", time: 3.5 },
//   { text: "Texto de la línea 2", time: 8, end: 12 },
// ---------------------------------------------------------------
var lyricsData = [
  { text: "I love you, baby", time: 15, end: 20 },
  { text: "And if it′s quite alright, I need you, baby", time: 20, end: 24 },
  { text: "To warm the lonely night", time: 24, end: 26 },
  { text: "I love you, baby, trust in me when I say", time: 26, end: 32 },
  { text: "Oh, pretty baby, don't bring me down, I pray", time: 32, end: 37 },
  { text: "Oh, pretty baby, now that I found you, stay", time: 37, end: 41 },
  { text: "And let me love you, baby", time: 41, end: 44 },
  { text: "Let me love youuuu!!", time: 44, end: 56 },
];

var lastText = null;

function updateLyrics() {
  var t = video.currentTime;
  var current = null;

  for (var i = 0; i < lyricsData.length; i++) {
    var line = lyricsData[i];
    var next = lyricsData[i + 1];
    var end = line.end !== undefined ? line.end : next ? next.time : line.time + 5;
    if (t >= line.time && t < end) {
      current = line;
      break;
    }
  }

  var text = current ? current.text : "";
  if (text !== lastText) {
    lyrics.textContent = text;
    lyrics.style.opacity = text ? 1 : 0;
    lastText = text;
  }
}

video.addEventListener("timeupdate", updateLyrics);
video.addEventListener("seeked", updateLyrics);
video.addEventListener("ended", function () {
  lyrics.textContent = "";
  lyrics.style.opacity = 0;
  lastText = "";
});

// Todo (flores, título, letras) arranca cuando se le da play al video.
playBtn.addEventListener("click", function () {
  video.play();
});

video.addEventListener("play", function () {
  playBtn.hidden = true;
  document.body.classList.remove("container"); // inicia la animación de las flores
});

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);
