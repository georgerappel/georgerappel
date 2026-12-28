// Portfolio items rendered as 1:1 square cards with descriptions.
// Put square images (e.g. 800x800 .jpg/.png/.webp) inside assets/projects/.
const PROJECTS = [
  {
    title: "rodrigopaglieri.art",
    description:
      "Radionómada — a multi-edition artistic performance powered by a mobile helper app, interactive web map, live radio transmission, and real-time GPS tracking across a 30-day cross-country walk.",
    image: "assets/projects/radionomada.jpg",
    url: "https://rodrigopaglieri.art/radionomada.html",
  },
  {
    title: "forsaleveiculos.com.br",
    description:
      "An e-commerce-styled website for a car dealership, featuring detailed vehicle listings and integration with FIPE pricing tools.",
    image: "",
    url: "https://forsaleveiculos.com.br",
  },
];

const ARROW_SVG = `<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7 17 17 7"></path>
  <path d="M7 7h10v10"></path>
</svg>`;

const PLACEHOLDER_ICON_SVG = `<svg class="project-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
  <circle cx="7" cy="17" r="2"></circle>
  <path d="M9 17h6"></path>
  <circle cx="17" cy="17" r="2"></circle>
</svg>`;

function initThemeToggle() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  const getCurrentTheme = () => {
    const explicit = document.documentElement.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  button.addEventListener("click", () => {
    const next = getCurrentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

function renderPortfolio() {
  const section = document.getElementById("portfolio");
  const grid = document.getElementById("portfolio-grid");
  if (!section || !grid || PROJECTS.length === 0) return;

  grid.innerHTML = "";

  for (const project of PROJECTS) {
    const card = document.createElement("a");
    card.className = "project-card";
    card.href = project.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const thumb = document.createElement("div");
    thumb.className = "project-thumb";

    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.title;
      img.loading = "lazy";
      thumb.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "project-placeholder";
      placeholder.innerHTML = PLACEHOLDER_ICON_SVG;

      const label = document.createElement("span");
      label.className = "project-placeholder-label";
      label.textContent = project.title;
      placeholder.appendChild(label);

      thumb.appendChild(placeholder);
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const header = document.createElement("div");
    header.className = "project-header";

    const title = document.createElement("span");
    title.className = "project-title";
    title.textContent = project.title;

    header.appendChild(title);
    header.insertAdjacentHTML("beforeend", ARROW_SVG);
    body.appendChild(header);

    if (project.description) {
      const desc = document.createElement("p");
      desc.className = "project-description";
      desc.textContent = project.description;
      body.appendChild(desc);
    }

    card.appendChild(thumb);
    card.appendChild(body);
    grid.appendChild(card);
  }

  section.hidden = false;
}

function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

initThemeToggle();
renderPortfolio();
initFooterYear();
