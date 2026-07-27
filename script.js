// ---------------------------------------
// Modo oscuro / claro
// ---------------------------------------
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
    );
  }
}

// El tema inicial ya se aplicó en un script inline en <head> para evitar parpadeos.
applyTheme(root.getAttribute("data-theme") || "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (err) {
      // Si el navegador bloquea localStorage, el tema simplemente no persiste.
    }
  });
}

// ---------------------------------------
// Heatmap de actividad (elemento decorativo del hero)
// ---------------------------------------
const grid = document.getElementById("activityGrid");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (grid) {
  const COLUMNS = 14;
  const ROWS = 7;
  const TOTAL = COLUMNS * ROWS;

  for (let i = 0; i < TOTAL; i++) {
    const cell = document.createElement("div");
    cell.className = "activity-cell";

    // Sesgamos hacia niveles bajos/medios para que se lea como "actividad real",
    // con algún pico ocasional.
    const roll = Math.random();
    let level;
    if (roll < 0.28) level = 0;
    else if (roll < 0.55) level = 1;
    else if (roll < 0.78) level = 2;
    else if (roll < 0.93) level = 3;
    else level = 4;

    cell.dataset.level = String(level);

    if (!prefersReduced) {
      // Efecto ola: la diagonal de columna+fila determina el delay.
      const col = i % COLUMNS;
      const row = Math.floor(i / COLUMNS);
      cell.style.animationDelay = `${(col + row) * 18}ms`;
    } else {
      cell.style.opacity = "1";
      cell.style.transform = "scale(1)";
      cell.style.animation = "none";
    }

    grid.appendChild(cell);
  }
}

// ---------------------------------------
// Animación al hacer scroll (reveal)
// ---------------------------------------
const revealEls = document.querySelectorAll(".reveal");

if (revealEls.length) {
  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }
}