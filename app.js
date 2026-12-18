// 1. Fecha desde que nos conocimos (AAAA-MM-DDTHH:MM:SS)
const RELATIONSHIP_START = new Date("2026-05-05T00:00:00");

// 2. Frases o letra para la tarjeta azul
const LYRICS_LINES = [
  "Amor mía, quiero recordarte lo mucho que te amo. ",
  "Contigo he descubierto muchas formas lindas de amar,",
  "se que no nos vemos siempre pero estoy contigo pase lo que pase. ",
  " Soy tuyo y tú eres mía, eres mi amor incondicional que siempre demuestra",
  "y ofrece toda la sinceridad. Eres esa estrella que resalta entre todas y me ",
  "deslumbra cada vez que te veo tus ojitos lindos. Eres mi luz, mi deseo más grande preciosa,",
  " mi canción que quiero escuchar todos los días sin cansarme.",
  "  Te amo muchísimo mi preciosa princesa, mi tikita bella, mi poesía, mi amor eterno.𝄞"
];

// 3. Pistas del álbum
const playlist = [
  {
    titulo: "Pista 01 · Nuestro Comienzo",
    subtitulo: "Nuestra canción especial",
    src: "assets/cancion1.mp3",
    portada: "assets/pistas/pista1.jpeg",
    letra: "Letra o dedicatoria de la canción 1..."
  },
  {
    titulo: "Pista 02 · Recuerdo Favorito",
    subtitulo: "Un día inolvidable",
    src: "assets/cancion2.mp3",
    portada: "assets/pistas/pista2.jpeg",
    letra: "Letra o dedicatoria de la canción 2..."
  },
  {
    titulo: "Pista 03 · Carta de Navidad",
    subtitulo: "Solo tú",
    src: "assets/cancion3.mp3",
    portada: "assets/pistas/pista3.jpeg",
    letra: "Letra o dedicatoria de la canción 3..."
  },
  {
    titulo: "Pista 04 · Te deseo",
    subtitulo: "Soy tuyo y tú eres mía",
    src: "assets/cancion4.mp3",
    portada: "assets/pistas/pista4.jpeg",
    letra: "Letra o dedicatoria de la canción 4..."
  }
];

const audio = document.getElementById("audio-player");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const remainingTimeEl = document.getElementById("remaining-time");
const lyricsContainer = document.getElementById("lyrics-container");
const albumListEl = document.getElementById("album-list");
const followBtn = document.getElementById("follow-btn");
const likeBtn = document.getElementById("like-btn");
const coverThumbEl = document.getElementById("cover-thumb");
const trackTitleEl = document.getElementById("track-title");
const trackArtistEl = document.getElementById("track-artist");
const heroSlides = document.querySelectorAll("#hero-slideshow .hero-slide");
const repeatBtn = document.getElementById("repeat-btn");
const shuffleBtn = document.getElementById("shuffle-btn");

let indiceActual = 0;
let activeLyricIndex = 0;
let currentSlideIndex = 0;
let repetirCancion = false;
let modoAleatorio = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function renderLyrics() {
  if (!lyricsContainer) return;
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

function marcarCancionActiva(indice) {
  if (!albumListEl) return;
  const items = albumListEl.querySelectorAll(".track-item");
  items.forEach((item, idx) => {
    item.classList.toggle("active", idx === indice);
  });
}

function cargarCancion(indice, reproducir = true) {
  if (!Array.isArray(playlist) || playlist.length === 0) return;

  indiceActual = (indice + playlist.length) % playlist.length;
  const cancion = playlist[indiceActual];

  if (trackTitleEl) trackTitleEl.textContent = cancion.titulo;
  if (trackArtistEl) trackArtistEl.textContent = cancion.subtitulo;
  if (coverThumbEl && cancion.portada) coverThumbEl.src = cancion.portada;

  if (heroSlides.length > 0 && cancion.portada) {
    heroSlides[currentSlideIndex].src = cancion.portada;
  }

  marcarCancionActiva(indiceActual);

  if (audio) {
    audio.src = cancion.src;
    audio.load();
    if (reproducir) {
      audio.play().catch(() => {});
    }
  }
}

function siguienteCancion() {
  cargarCancion(indiceActual + 1, true);
}

function cancionAleatoria() {
  if (!modoAleatorio || !Array.isArray(playlist) || playlist.length === 0) {
    siguienteCancion();
    return;
  }
  if (playlist.length === 1) {
    cargarCancion(0, true);
    return;
  }

  let nuevoIndice = indiceActual;
  while (nuevoIndice === indiceActual) {
    nuevoIndice = Math.floor(Math.random() * playlist.length);
  }
  cargarCancion(nuevoIndice, true);
}

function renderAlbum() {
  if (!albumListEl) return;
  albumListEl.innerHTML = "";

  playlist.forEach((cancion, idx) => {
    const item = document.createElement("div");
    item.className = "track-item";
    item.innerHTML = `
      <img src="${cancion.portada}" alt="${cancion.titulo}" />
      <div class="track-item-info">
        <div class="track-item-title">${cancion.titulo}</div>
        <div class="track-item-sub">${cancion.subtitulo}</div>
      </div>
      <span>›</span>
    `;
    item.addEventListener("click", () => cargarCancion(idx, true));
    albumListEl.appendChild(item);
  });

  marcarCancionActiva(indiceActual);
}

function updateRelationshipCounter() {
  const now = new Date();
  const start = RELATIONSHIP_START;

  const yearsEl = document.getElementById("years");
  const monthsEl = document.getElementById("months");
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");

  if (!yearsEl || !monthsEl || !daysEl || !hoursEl) return;

  if (now <= start) {
    yearsEl.textContent = "00";
    monthsEl.textContent = "00";
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    return;
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();

  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  years = Math.max(0, years);

  yearsEl.textContent = String(years).padStart(2, "0");
  monthsEl.textContent = String(months).padStart(2, "0");
  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
}

if (repeatBtn) {
  repeatBtn.addEventListener("click", () => {
    repetirCancion = true;
    repeatBtn.classList.add("active");

    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  });
}

if (shuffleBtn) {
  shuffleBtn.addEventListener("click", () => {
    modoAleatorio = !modoAleatorio;
    shuffleBtn.classList.toggle("active", modoAleatorio);
  });
}

if (playBtn && audio) {
  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });
}

if (audio) {
  audio.addEventListener("play", () => {
    if (playBtn) playBtn.textContent = "❚❚";
  });

  audio.addEventListener("pause", () => {
    if (playBtn) playBtn.textContent = "▶";
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    if (progressBar) progressBar.value = pct;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
    if (remainingTimeEl) {
      remainingTimeEl.textContent = `-${formatTime(audio.duration - audio.currentTime)}`;
    }

    const nextLine = Math.min(
      LYRICS_LINES.length - 1,
      Math.floor((audio.currentTime / audio.duration) * LYRICS_LINES.length)
    );
    if (nextLine !== activeLyricIndex) {
      activeLyricIndex = nextLine;
      renderLyrics();
    }
  });

  audio.addEventListener("ended", () => {
    repetirCancion = false;
    if (repeatBtn) {
      repeatBtn.classList.remove("active");
    }

    if (modoAleatorio) {
      cancionAleatoria();
    } else {
      siguienteCancion();
    }
  });
}

if (progressBar && audio) {
  progressBar.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => cargarCancion(indiceActual - 1, true));
}

if (nextBtn) {
  nextBtn.addEventListener("click", siguienteCancion);
}

if (followBtn) {
  followBtn.addEventListener("click", () => {
    followBtn.classList.toggle("following");
    followBtn.textContent = followBtn.classList.contains("following") ? "Siguiendo" : "Seguir";
  });
}

if (likeBtn) {
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });
}

function startHeroSlideshow() {
  if (heroSlides.length <= 1) return;

  setInterval(() => {
    heroSlides[currentSlideIndex].classList.remove("active");
    currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
    heroSlides[currentSlideIndex].classList.add("active");
  }, 3600);
}

startHeroSlideshow();
renderLyrics();
renderAlbum();
cargarCancion(0, false);
updateRelationshipCounter();
setInterval(updateRelationshipCounter, 1000);
