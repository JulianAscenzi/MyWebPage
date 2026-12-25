// ---------------------------------------
// Traducciones ES / EN
// ---------------------------------------
const TRANSLATIONS = {
  es: {
    "meta.title": "Julián Ascenzi — Desarrollador de Software",
    "nav.projects": "Proyectos",
    "nav.stack": "Stack",
    "nav.education": "Educación",
    "nav.contact": "Contacto",
    "nav.cta": "Contactame",
    "hero.eyebrow": "Portfolio técnico",
    "hero.role": "Desarrollador Backend &amp; QA Automation<br>Ciencias de la Computación — UBA",
    "hero.bio": "Construyo software verificable y reproducible: APIs confiables en Java y Python, consistencia de datos, automatización E2E e infraestructura en contenedores. Combino la carrera con proyectos propios como <strong>StockFlow</strong> y colaboraciones como <strong>Lupulados</strong>.",
    "hero.ctaLinkedin": "Conectemos en LinkedIn",
    "hero.ctaCv": "Ver CV (PDF)",
    "snap.title": "Perfil técnico",
    "snap.badge": "Disponible",
    "snap.focusLabel": "Foco",
    "snap.focusVal": "Backend (Java / Python) · QA Automation",
    "snap.flagshipLabel": "Destacado",
    "snap.flagshipVal": "StockFlow — 406 tests backend · 35 E2E",
    "snap.eduLabel": "Formación",
    "snap.eduVal": "Lic. Ciencias de la Computación (UBA)",
    "snap.locLabel": "Base",
    "snap.locVal": "Buenos Aires · Español / Inglés",
    "projects.eyebrow": "Proyectos",
    "projects.title": "En qué estoy trabajando",
    "filter.all": "Todos",
    "filter.backend": "Backend / Full-Stack",
    "filter.qa": "QA / RPA",
    "filter.data": "Data / ML",
    "proj.own": "Proyecto propio",
    "proj.collab": "Colaborador",
    "proj.oss": "Contribuidor Open Source",
    "proj.ossPrs": "4 PRs mergeados",
    "proj.featured": "Destacado",
    "proj.viewRepo": "Ver repositorio",
    "proj.viewDemo": "Ver demo",
    "proj.viewArch": "Arquitectura",
    "proj.viewPRs": "Ver PRs mergeados",
    "proj.stockflow.desc": "Aplicación web full-stack de inventario y ventas para pequeños comercios, enfocada en consistencia de datos, confiabilidad y entrega verificable.",
    "proj.stockflow.b1": "Backend Java 21 / Spring Boot con PostgreSQL, Flyway, autenticación JWT, bloqueos pesimistas e idempotencia persistente",
    "proj.stockflow.b2": "406 tests backend y 35 escenarios E2E con Playwright en frontend React + TypeScript",
    "proj.stockflow.b3": "Observabilidad con Prometheus, Grafana y Alertmanager, despliegue en Kubernetes/Helm e imágenes OCI en GHCR",
    "proj.mobilebank.desc": "Suite de QA Automation end-to-end sobre un sistema bancario simulado en Spring Boot 3, Java 21 y SQL Server 2022.",
    "proj.mobilebank.b1": "Pruebas móviles E2E con Appium + WebdriverIO (Android/iOS) y Playwright en viewports móviles",
    "proj.mobilebank.b2": "Validación de APIs REST y SOAP con Postman/Newman, JUnit 5, MockMvc y Testcontainers",
    "proj.mobilebank.b3": "Verificación de stored procedures T-SQL, análisis de logs JSON en Python y matriz de trazabilidad",
    "proj.orderflow.desc": "Automatización RPA de procesamiento de pedidos CSV y Excel mediante navegador real Chromium contra un portal FastAPI local.",
    "proj.orderflow.b1": "Orquestación con Robot Framework y Browser Library (Playwright), reintentos técnicos y capturas ante fallos",
    "proj.orderflow.b2": "Persistencia en SQLite con unicidad por orden para reejecuciones seguras y bitácora auditable JSONL/Excel",
    "proj.orderflow.b3": "Cobertura unitaria, de integración y E2E con pytest sobre flujo completo CSV y XLSX",
    "proj.bugsnap.desc": "Extensión de navegador (Manifest V3) para equipos de QA y Frontend que captura pasos de reproducción, errores de consola, peticiones fallidas y captura de pantalla en local.",
    "proj.bugsnap.b1": "Permisos mínimos (activeTab, scripting, storage) con inyección bajo demanda y sanitización de PII, tokens y URLs en origen",
    "proj.bugsnap.b2": "Hook aislado en MAIN world para interceptar fetch/XHR fallidos (4xx/5xx) y exportación a Markdown, JSON o borrador de Playwright",
    "proj.bugsnap.b3": "TypeScript estricto, Vite, ESLint, 8 tests unitarios con Vitest y pipeline CI en GitHub Actions",
    "proj.churn.desc": "Proyecto de Machine Learning end-to-end para predecir fuga de clientes en telecomunicaciones con pipeline reproducible y API de inferencia.",
    "proj.churn.b1": "Preprocesamiento, entrenamiento con Random Forest y evaluación orientada a datos desbalanceados",
    "proj.churn.b2": "Servicio FastAPI (POST /predict) con validación Pydantic, documentación OpenAPI y tests con pytest",
    "proj.lupulados.desc": "Colaboración en el desarrollo de una aplicación web full-stack, en un monorepo pnpm con TypeScript, desplegada en Vercel.",
    "proj.lupulados.b1": "API REST con Express 5, validación de esquemas con Zod y persistencia en PostgreSQL mediante Drizzle ORM",
    "proj.lupulados.b2": "Especificación OpenAPI 3.1 con generación automática (Orval) de cliente React Query y esquemas Zod",
    "proj.lupulados.b3": "Arquitectura de monorepo con project references de TypeScript (composite builds) y bundling con esbuild",
    "proj.springcheck.desc": "Analizador estático en Java puro para detectar errores frecuentes en proyectos Spring Boot sin dependencias externas ni clave de API.",
    "proj.springcheck.b1": "PRs #17–#19 mergeados: reglas private-transactional, missing-valid (@RequestBody sin @Valid) y open-requests (permitAll global)",
    "proj.springcheck.b2": "PR #20 mergeado: soporte de supresión por línea con comentarios spring-check:ignore en Java y archivos de configuración",
    "proj.springcheck.b3": "Pruebas unitarias y de regresión sin librerías externas, siguiendo las guías del repositorio upstream",
    "stack.eyebrow": "Stack técnico",
    "stack.title": "Con qué trabajo",
    "tag.lang": "lenguaje",
    "tag.framework": "framework",
    "tag.data": "datos",
    "tag.infra": "infraestructura",
    "tag.auto": "automatización",
    "tag.delivery": "entrega",
    "edu.eyebrow": "Educación",
    "edu.title": "De dónde vengo",
    "edu.ubaDate": "2023 — presente",
    "edu.ubaTitle": "Licenciatura en Ciencias de la Computación",
    "edu.ubaOrg": "Universidad de Buenos Aires, Facultad de Ciencias Exactas y Naturales",
    "edu.langEyebrow": "Idiomas",
    "edu.langTitle": "Español (nativo) · Inglés (nivel profesional)",
    "edu.langOrg": "Lectura, escritura y comunicación técnica fluida en ambos idiomas",
    "contact.eyebrow": "Contacto",
    "contact.title": "¿Hablamos?",
    "contact.sub": "Abierto a proyectos, prácticas y buenas conversaciones sobre software.",
    "contact.copy": "Copiar",
    "contact.copied": "¡Copiado!",
  },
  en: {
    "meta.title": "Julián Ascenzi — Software Developer",
    "nav.projects": "Projects",
    "nav.stack": "Stack",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.cta": "Get in touch",
    "hero.eyebrow": "Engineering portfolio",
    "hero.role": "Backend &amp; QA Automation Developer<br>Computer Science — UBA",
    "hero.bio": "I build verifiable, reproducible software: reliable APIs in Java and Python, data consistency, E2E automation, and containerized infrastructure. I combine my CS degree with personal projects like <strong>StockFlow</strong> and collaborations like <strong>Lupulados</strong>.",
    "hero.ctaLinkedin": "Connect on LinkedIn",
    "hero.ctaCv": "View Resume (PDF)",
    "snap.title": "Technical snapshot",
    "snap.badge": "Open to work",
    "snap.focusLabel": "Focus",
    "snap.focusVal": "Backend (Java / Python) · QA Automation",
    "snap.flagshipLabel": "Flagship",
    "snap.flagshipVal": "StockFlow — 406 backend tests · 35 E2E",
    "snap.eduLabel": "Degree",
    "snap.eduVal": "B.S. in Computer Science (UBA)",
    "snap.locLabel": "Location",
    "snap.locVal": "Buenos Aires · Spanish / English",
    "projects.eyebrow": "Projects",
    "projects.title": "What I've been building",
    "filter.all": "All",
    "filter.backend": "Backend / Full-Stack",
    "filter.qa": "QA / RPA",
    "filter.data": "Data / ML",
    "proj.own": "Personal project",
    "proj.collab": "Contributor",
    "proj.oss": "Open Source Contributor",
    "proj.ossPrs": "4 merged PRs",
    "proj.featured": "Featured",
    "proj.viewRepo": "View repository",
    "proj.viewDemo": "Live demo",
    "proj.viewArch": "Architecture",
    "proj.viewPRs": "View merged PRs",
    "proj.stockflow.desc": "Full-stack inventory and sales web app for small businesses, focused on data consistency, reliability, and verifiable delivery.",
    "proj.stockflow.b1": "Java 21 / Spring Boot backend with PostgreSQL, Flyway, JWT auth, pessimistic locking, and persistent idempotency",
    "proj.stockflow.b2": "406 backend tests and 35 Playwright E2E scenarios on a React + TypeScript frontend",
    "proj.stockflow.b3": "Observability with Prometheus, Grafana, and Alertmanager, Kubernetes/Helm deployment, and OCI images on GHCR",
    "proj.mobilebank.desc": "End-to-end QA Automation suite targeting a simulated banking system built with Spring Boot 3, Java 21, and SQL Server 2022.",
    "proj.mobilebank.b1": "Mobile E2E tests with Appium + WebdriverIO (Android/iOS) and Playwright across mobile viewports",
    "proj.mobilebank.b2": "REST and SOAP API validation using Postman/Newman, JUnit 5, MockMvc, and Testcontainers",
    "proj.mobilebank.b3": "T-SQL stored procedure verification, Python JSON log analysis, and traceability matrix",
    "proj.orderflow.desc": "RPA automation for CSV and Excel order processing using a real Chromium browser against a local FastAPI portal.",
    "proj.orderflow.b1": "Orchestrated with Robot Framework and Browser Library (Playwright), technical retries, and failure screenshots",
    "proj.orderflow.b2": "SQLite persistence with per-order uniqueness for safe reruns and auditable JSONL/Excel logs",
    "proj.orderflow.b3": "Unit, integration, and E2E pytest coverage across the full CSV and XLSX workflow",
    "proj.bugsnap.desc": "Browser extension (Manifest V3) for QA and Frontend teams to capture reproduction steps, console errors, failed requests, and tab screenshots locally.",
    "proj.bugsnap.b1": "Least-privilege permissions (activeTab, scripting, storage) with on-demand injection and source-level PII, token, and URL redaction",
    "proj.bugsnap.b2": "Isolated MAIN-world hook to intercept failed fetch/XHR requests (4xx/5xx) and export to Markdown, JSON, or a Playwright test draft",
    "proj.bugsnap.b3": "Strict TypeScript, Vite, ESLint, 8 Vitest unit tests, and GitHub Actions CI pipeline",
    "proj.churn.desc": "End-to-end Machine Learning project predicting telecom customer churn with a reproducible pipeline and inference API.",
    "proj.churn.b1": "Preprocessing, Random Forest training, and evaluation tailored for imbalanced datasets",
    "proj.churn.b2": "FastAPI service (POST /predict) with Pydantic validation, OpenAPI docs, and pytest test suite",
    "proj.lupulados.desc": "Collaboration on a full-stack web application in a TypeScript pnpm monorepo, deployed on Vercel.",
    "proj.lupulados.b1": "REST API with Express 5, Zod schema validation, and PostgreSQL persistence via Drizzle ORM",
    "proj.lupulados.b2": "OpenAPI 3.1 spec with automatic (Orval) React Query client and Zod schema generation",
    "proj.lupulados.b3": "Monorepo architecture using TypeScript project references (composite builds) and esbuild bundling",
    "proj.springcheck.desc": "Plain Java static analyzer that catches common Spring Boot mistakes in pull requests with zero external libraries or API keys.",
    "proj.springcheck.b1": "Merged PRs #17–#19: private-transactional, missing-valid (@RequestBody without @Valid), and open-requests (global permitAll) rules",
    "proj.springcheck.b2": "Merged PR #20: inline suppression comments (spring-check:ignore) across Java and configuration files",
    "proj.springcheck.b3": "Unit and regression tests built with zero external dependencies, following upstream repository conventions",
    "stack.eyebrow": "Tech stack",
    "stack.title": "What I work with",
    "tag.lang": "language",
    "tag.framework": "framework",
    "tag.data": "database",
    "tag.infra": "infrastructure",
    "tag.auto": "automation",
    "tag.delivery": "delivery",
    "edu.eyebrow": "Education",
    "edu.title": "Background",
    "edu.ubaDate": "2023 — present",
    "edu.ubaTitle": "B.S. in Computer Science (Licenciatura)",
    "edu.ubaOrg": "University of Buenos Aires, School of Exact and Natural Sciences",
    "edu.langEyebrow": "Languages",
    "edu.langTitle": "Spanish (native) · English (professional)",
    "edu.langOrg": "Fluent technical reading, writing, and communication in both languages",
    "contact.eyebrow": "Contact",
    "contact.title": "Let's talk",
    "contact.sub": "Open to projects, internships, and good conversations about software.",
    "contact.copy": "Copy",
    "contact.copied": "Copied!",
  },
};

// ---------------------------------------
// Idioma ES / EN
// ---------------------------------------
const root = document.documentElement;
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");

let currentLang = root.lang === "en" ? "en" : "es";

function updateThemeAriaLabel(theme) {
  if (!themeToggle) return;
  const labels =
    currentLang === "en"
      ? { dark: "Switch to light mode", light: "Switch to dark mode" }
      : { dark: "Cambiar a modo claro", light: "Cambiar a modo oscuro" };
  themeToggle.setAttribute("aria-label", theme === "dark" ? labels.dark : labels.light);
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";
  const dict = TRANSLATIONS[currentLang];
  root.lang = currentLang;
  document.title = dict["meta.title"];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  if (langToggle) {
    langToggle.textContent = currentLang === "es" ? "EN" : "ES";
    langToggle.setAttribute(
      "aria-label",
      currentLang === "es" ? "Switch language to English" : "Cambiar idioma a español"
    );
  }

  updateThemeAriaLabel(root.getAttribute("data-theme") || "light");
}

applyLanguage(currentLang);

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const next = currentLang === "es" ? "en" : "es";
    applyLanguage(next);
    try {
      localStorage.setItem("lang", next);
    } catch (err) {
      // Sin persistencia si localStorage está bloqueado.
    }
  });
}

// ---------------------------------------
// Modo oscuro / claro
// ---------------------------------------
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    updateThemeAriaLabel(theme);
  }
}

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
// Filtro de proyectos por área
// ---------------------------------------
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) card.classList.add("is-visible");
      });
    });
  });
}

// ---------------------------------------
// Email de contacto (armado en runtime para evitar bots de spam)
// ---------------------------------------
const emailContact = document.getElementById("emailContact");
const emailValue = document.getElementById("emailValue");
const copyEmailBtn = document.getElementById("copyEmail");

if (emailContact && emailValue) {
  const codes = [
    106, 117, 108, 105, 97, 110, 97, 115, 99, 101, 110, 122, 105, 109,
    64,
    103, 109, 97, 105, 108, 46, 99, 111, 109,
  ];
  const address = codes.map((c) => String.fromCharCode(c)).join("");
  emailContact.href = "mailto:" + address;
  emailValue.textContent = address;

  if (copyEmailBtn) {
    let resetTimer;
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(address);
      } catch (err) {
        // Fallback si clipboard API no está disponible
        const tmp = document.createElement("textarea");
        tmp.value = address;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "absolute";
        tmp.style.left = "-9999px";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      copyEmailBtn.textContent = TRANSLATIONS[currentLang]["contact.copied"];
      copyEmailBtn.classList.add("is-copied");
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyEmailBtn.textContent = TRANSLATIONS[currentLang]["contact.copy"];
        copyEmailBtn.classList.remove("is-copied");
      }, 1800);
    });
  }
}

// ---------------------------------------
// Menú móvil
// ---------------------------------------
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

if (menuToggle && mobileNav) {
  const setMenuOpen = (open) => {
    mobileNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(mobileNav.hidden);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
}

// ---------------------------------------
// Animación al hacer scroll (reveal)
// ---------------------------------------
const revealEls = document.querySelectorAll(".reveal");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealEls.length) {
  if (prefersReduced || !("IntersectionObserver" in window)) {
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }
}
