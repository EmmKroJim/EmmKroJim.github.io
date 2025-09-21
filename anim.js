// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Me puedes pedir lo que sea, que robe un segundo de una luna llena", time: 8 },
  { text: "Me puedes pedir lo que sea, que huyamos sin rumbo, que nadie nos vea", time: 17 },
  { text: "Puedes pedirme que llene de besos la lluvia y mojarte con ellos", time: 27.5 },
  { text: "Pídeme llenarte el mundo", time: 30 },
  { text: "De amor verdadero", time: 42 },
  { text: "Que el brillo en mis ojos sea tu carretera", time: 85 },
  { text: "Que mienta contigo aunque nadie nos crea", time: 90 },
  { text: "Pero nunca me pidas dejarte, que deje de amarte o alejarte de mí", time: 119 },
  { text: "Nada que no sea quererte, cuidarte o tenerte, queriéndote así", time: 129 },
  { text: "Pero que sea junto a ti", time: 143 },
  { text: "Pero nunca me pidas dejarte, que deje de amarte o alejarte de mí", time: 160 },
  { text: "Nada que pueda perderte", time: 179 },
  { text: "Me puedes pedir lo que sea", time: 185 },
  { text: "Pero que sea junto a ti", time: 190 },

];

// Animar las letras, 
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 10
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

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