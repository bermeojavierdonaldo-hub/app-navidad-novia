// 1. Fecha desde que nos conocimos (AAAA-MM-DDTHH:MM:SS)
const RELATIONSHIP_START = new Date("2026-05-05T00:00:00");

// 2. Frases o letra para la tarjeta azul
const LYRICS_LINES = [
  "Amor mía, quiero recordarte lo mucho que te amo. ",
  "Contigo he descubierto muchas formas lindas de amar," ,
  "se que no nos vemos siempre pero estoy contigo pase lo que pase. ",
 " Soy tuyo y tú eres mía, eres mi amor incondicional que siempre demuestra",
   "y ofrece toda la sinceridad. Eres esa estrella que resalta entre todas y me ",
   "deslumbra cada vez que te veo tus ojitos lindos. Eres mi luz, mi deseo más grande preciosa,",
   " mi canción que quiero escuchar todos los días sin cansarme.",
   "  Te amo muchísimo mi preciosa princesa, mi tikita bella, mi poesía, mi amor eterno.𝄞"
];

// 3. Pistas del álbum
const TRACKS = [
  {
    title: "Pista 01 · Nuestro Comienzo",
    subtitle: "El día que todo cambió",
    cover: "assets/pistas/pista1.jpeg",
    audio: "assets/cancion.mp3"
  },
  {
    title: "Pista 02 · Recuerdo Favorito",
    subtitle: "Un día inolvidable",
    cover: "assets/pistas/pista2.jpeg",
    audio: "assets/cancion.mp3"
  },
  {
    title: "Pista 03 · Carta de Navidad",
    subtitle: "Solo tú",
    cover: "assets/pistas/pista3.jpeg",
    audio: "assets/cancion.mp3"
  },
  {
    title: "Pista 04 · Te deseo",
    subtitle: "Soy tuyo y tú eres mía",
    cover: "assets/pistas/pista4.jpeg",
    audio: "assets/cancion.mp3"
  }
];

const audio = document.getElementById("audio-player");
const playBtn = document.getElementById("play-btn");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const remainingTimeEl = document.getElementById("remaining-time");
const lyricsContainer = document.getElementById("lyrics-container");
const albumListEl = document.getElementById("album-list");
const followBtn = document.getElementById("follow-btn");
const likeBtn = document.getElementById("like-btn");

let currentTrackIndex = 0;
let activeLyricIndex = 0;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function renderLyrics() {
  lyricsContainer.innerHTML = "";
  LYRICS_LINES.forEach((line, idx) => {
    const p = document.createElement("p");
    p.className = `lyrics-line ${idx === activeLyricIndex ? "active" : ""}`;
    p.textContent = line;
    p.addEventListener("click", () => {
      activeLyricIndex = idx;
      renderLyrics();
    });
    lyricsContainer.appendChild(p);
  });
}

function loadTrack(index, autoPlay = false) {
  currentTrackIndex = (index + TRACKS.length) % TRACKS.length;
  const track = TRACKS[currentTrackIndex];
  document.getElementById("track-title").textContent = track.title;
  document.getElementById("track-artist").textContent = track.subtitle;
  document.getElementById("cover-thumb").src = track.cover;

  if (heroSlides.length > 0) {
    heroSlides[currentSlideIndex].src = track.cover;
  }

  audio.src = track.audio;
  if (autoPlay) {
    audio.play().catch(() => {});
  }
}


function renderAlbum() {
  albumListEl.innerHTML = "";
  TRACKS.forEach((track, idx) => {
    const item = document.createElement("div");
    item.className = "track-item";
    item.innerHTML = `
      <img src="${track.cover}" alt="${track.title}" />
      <div class="track-item-info">
        <div class="track-item-title">${track.title}</div>
        <div class="track-item-sub">${track.subtitle}</div>
      </div>
      <span>›</span>
    `;
    item.addEventListener("click", () => loadTrack(idx, true));
    albumListEl.appendChild(item);
  });
}

function updateRelationshipCounter() {
  const now = new Date();
  const start = RELATIONSHIP_START;

  if (now <= start) {
    document.getElementById("years").textContent = "00";
    document.getElementById("months").textContent = "00";
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    return;
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();

  // Ajustar horas negativas
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  // Ajustar días negativos tomando los días del mes anterior
  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  // Ajustar meses negativos
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  years = Math.max(0, years);

  document.getElementById("years").textContent = String(years).padStart(2, "0");
  document.getElementById("months").textContent = String(months).padStart(2, "0");
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
}


playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  playBtn.textContent = "❚❚";
});

audio.addEventListener("pause", () => {
  playBtn.textContent = "▶";
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressBar.value = pct;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  remainingTimeEl.textContent = `-${formatTime(audio.duration - audio.currentTime)}`;

  // Cambia la línea activa de la letra según el avance de la canción
  const nextLine = Math.min(
    LYRICS_LINES.length - 1,
    Math.floor((audio.currentTime / audio.duration) * LYRICS_LINES.length)
  );
  if (nextLine !== activeLyricIndex) {
    activeLyricIndex = nextLine;
    renderLyrics();
  }
});

progressBar.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

document.getElementById("prev-btn").addEventListener("click", () => loadTrack(currentTrackIndex - 1, true));
document.getElementById("next-btn").addEventListener("click", () => loadTrack(currentTrackIndex + 1, true));

followBtn.addEventListener("click", () => {
  followBtn.classList.toggle("following");
  followBtn.textContent = followBtn.classList.contains("following") ? "Siguiendo" : "Seguir";
});

likeBtn.addEventListener("click", () => {
  likeBtn.classList.toggle("liked");
});

// Carrusel suave de imágenes en la cabecera superior
const heroSlides = document.querySelectorAll("#hero-slideshow .hero-slide");
let currentSlideIndex = 0;

function startHeroSlideshow() {
  if (heroSlides.length <= 1) return;

  setInterval(() => {
    heroSlides[currentSlideIndex].classList.remove("active");
    currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
    heroSlides[currentSlideIndex].classList.add("active");
  }, 3600); // Cambia cada 3.6 segundos (ajusta este número si lo quieres más rápido o lento)
}

startHeroSlideshow();


renderLyrics();
renderAlbum();
loadTrack(0, false);
updateRelationshipCounter();
setInterval(updateRelationshipCounter, 1000);

