const cover = document.getElementById("cover");
const book = document.getElementById("book");
const pagesContainer = document.getElementById("pages");

const memories = [
  document.getElementById("memory1"),
  document.getElementById("memory2"),
  document.getElementById("memory3"),
  document.getElementById("memory4")
];

const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const pageIndicator = document.getElementById("pageIndicator");
const bookControls = document.getElementById("bookControls");
const instruction = document.getElementById("instruction");

let currentMemory = 0;
let bookIsOpen = false;
let isFlipping = false;

const memoryTitles = [
  "20 de setiembre · Huaca de Sumanique",
  "26 de setiembre · La tarde junto a la laguna",
  "13 de diciembre · Un cumpleaños diferente",
  "31 de diciembre · Lo que quedó en la memoria"
];

/* ABRIR EL LIBRO */

cover.addEventListener("click", () => {
  if (bookIsOpen) return;

  bookIsOpen = true;

  cover.classList.add("open");

  setTimeout(() => {
    bookControls.classList.add("visible");
    instruction.textContent = memoryTitles[currentMemory];
  }, 900);

  showMemory(0);
});

/* MOSTRAR RECUERDO (CON ANIMACIÓN DE HOJA) */

function showMemory(index, direction = null) {
  if (isFlipping || (index === currentMemory && direction !== null)) return;

  const applyChange = () => {
    memories.forEach((memory, i) => {
      memory.classList.toggle("active", i === index);
    });

    currentMemory = index;

    document.querySelectorAll(".page").forEach((page) => {
      page.scrollTop = 0;
    });

    pageIndicator.textContent = `${currentMemory + 1} / ${memories.length}`;
    instruction.textContent = memoryTitles[currentMemory];

    previousBtn.disabled = currentMemory === 0;
    nextBtn.disabled = currentMemory === memories.length - 1;

    stopVideos();
  };

  // Al abrir el libro por primera vez, entra directo sin hoja extra
  if (!direction || !pagesContainer) {
    applyChange();
    return;
  }

  isFlipping = true;

  const sheet = document.createElement("div");
  sheet.className = `page-flip-sheet ${direction === "next" ? "flip-next" : "flip-prev"}`;
  pagesContainer.appendChild(sheet);

  // Cambia el contenido justo cuando la hoja va a la mitad (90°)
  setTimeout(() => {
    applyChange();
  }, 340);

  // Limpia la hoja al terminar la animación
  setTimeout(() => {
    sheet.remove();
    isFlipping = false;
  }, 740);
}

/* DETENER VIDEOS AL CAMBIAR DE PÁGINA */

function stopVideos() {
  document.querySelectorAll("video").forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });
}

/* SIGUIENTE */

nextBtn.addEventListener("click", () => {
  if (currentMemory < memories.length - 1) {
    showMemory(currentMemory + 1, "next");
  }
});

/* ANTERIOR */

previousBtn.addEventListener("click", () => {
  if (currentMemory > 0) {
    showMemory(currentMemory - 1, "prev");
  }
});

/* NAVEGACIÓN CON TECLADO */

document.addEventListener("keydown", (event) => {
  if (!bookIsOpen) return;

  if (event.key === "ArrowRight" && currentMemory < memories.length - 1) {
    showMemory(currentMemory + 1, "next");
  }

  if (event.key === "ArrowLeft" && currentMemory > 0) {
    showMemory(currentMemory - 1, "prev");
  }
});

/* EVITAR QUE LOS VIDEOS SIGAN SONANDO AL SALIR */

window.addEventListener("pagehide", stopVideos);