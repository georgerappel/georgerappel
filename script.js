// Portfolio items: add objects here to display the 1:1 square portfolio grid.
// Put square images (e.g. 600x600 .png/.webp/.jpg) inside assets/projects/.
const PROJECTS = [
  // Example:
  // {
  //   title: "Project Name",
  //   image: "assets/projects/project-name.webp",
  //   url: "https://example.com",
  // },
];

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
    card.setAttribute("aria-label", project.title);

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = "project-overlay";

    const title = document.createElement("span");
    title.className = "project-title";
    title.textContent = project.title;

    overlay.appendChild(title);
    overlay.insertAdjacentHTML(
      "beforeend",
      `<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 17 17 7"></path>
        <path d="M7 7h10v10"></path>
      </svg>`
    );

    card.appendChild(img);
    card.appendChild(overlay);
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
