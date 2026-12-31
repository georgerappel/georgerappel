// Portfolio items rendered as 1:1 square cards with descriptions.
// Put square images (e.g. 800x800 .jpg/.png/.webp) inside assets/projects/.
const PROJECTS = [
  {
    title: "rodrigopaglieri.art",
    description:
      "Radionómada is a multi-edition artistic performance powered by a mobile helper app, interactive web map, live radio transmission, and real-time GPS tracking across a 30-day cross-country walk.",
    image: "assets/projects/radionomada.jpg",
    url: "https://rodrigopaglieri.art/radionomada.html",
  },
  {
    title: "Amana Nheengara",
    description:
      "Interactive sound installation (Canto da Chuva) in the Depois do Fogo exhibition at Rampa, Porto. Built the Arduino system with sensors and relays to detect singing and trigger irrigation and lighting.",
    image: "assets/projects/amana-nheengara.jpg",
    url: "https://www.instagram.com/p/DfAbTxyjNLJ/?img_index=1",
  },
  {
    title: "forsaleveiculos.com.br",
    description:
      "An e-commerce-styled website for a car dealership, featuring detailed vehicle listings and integration with FIPE pricing tools.",
    image: "assets/projects/forsaleveiculos.jpg",
    url: "https://forsaleveiculos.com.br",
  },
  {
    title: "AnestWork",
    description:
      "Flutter mobile app for anesthesiologists in Brazil, automating complex procedure fee calculations from standard medical tables alongside patient registration, calendars, and consent terms. Available on the App Store and Play Store.",
    image: "assets/projects/anestwork.jpg",
    url: "https://apps.apple.com/br/app/anestwork/id1573212871",
  },
];

const CERTIFICATIONS = [
  {
    name: "AWS Solutions Architect",
    level: "Associate",
    image: "assets/certs/aws-solutions-architect-associate.png",
    url: "https://www.credly.com/badges/fa6a0feb-f88a-43bb-9855-c6d05a15e5a7/public_url",
  },
  {
    name: "AWS Developer",
    level: "Associate",
    image: "assets/certs/aws-developer-associate.png",
    url: "https://www.credly.com/badges/efc8d819-8704-49ee-b7c0-cb805a19547d/public_url",
  },
  {
    name: "AWS AI Practitioner",
    level: "Foundational",
    image: "assets/certs/aws-ai-practitioner.png",
    url: "https://www.credly.com/badges/beece5db-3bbf-4ad6-8c0e-ce141e1ceadc/public_url",
  },
  {
    name: "AWS Cloud Practitioner",
    level: "Foundational",
    image: "assets/certs/aws-cloud-practitioner.png",
    url: "https://www.credly.com/badges/495edd02-0717-4ab9-8d72-1dda6c2c76a0/public_url",
  },
];

const ARROW_SVG = `<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7 17 17 7"></path>
  <path d="M7 7h10v10"></path>
</svg>`;

const PLACEHOLDER_ICONS = {
  car: `<svg class="project-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
    <circle cx="7" cy="17" r="2"></circle>
    <path d="M9 17h6"></path>
    <circle cx="17" cy="17" r="2"></circle>
  </svg>`,
  sound: `<svg class="project-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M2 10v3"></path>
    <path d="M6 6v11"></path>
    <path d="M10 3v18"></path>
    <path d="M14 8v7"></path>
    <path d="M18 5v13"></path>
    <path d="M22 10v3"></path>
  </svg>`,
  default: `<svg class="project-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect width="18" height="18" x="3" y="3" rx="2"></rect>
    <path d="m9 8 6 4-6 4Z"></path>
  </svg>`,
};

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
      placeholder.innerHTML =
        PLACEHOLDER_ICONS[project.placeholderIcon] || PLACEHOLDER_ICONS.default;

      const label = document.createElement("span");
      label.className = "project-placeholder-label";
      label.textContent = project.placeholderLabel || project.title;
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

function renderCertifications() {
  const section = document.getElementById("certifications");
  const grid = document.getElementById("cert-grid");
  if (!section || !grid || CERTIFICATIONS.length === 0) return;

  grid.innerHTML = "";

  for (const cert of CERTIFICATIONS) {
    const card = document.createElement("a");
    card.className = "cert-card";
    card.href = cert.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.title = `Verify ${cert.name} (${cert.level}) on Credly`;

    const img = document.createElement("img");
    img.className = "cert-badge";
    img.src = cert.image;
    img.alt = `${cert.name} (${cert.level}) badge`;
    img.width = 96;
    img.height = 96;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "cert-info";

    const name = document.createElement("span");
    name.className = "cert-name";
    name.textContent = cert.name;

    const level = document.createElement("span");
    level.className = "cert-level";
    level.textContent = cert.level;

    info.appendChild(name);
    info.appendChild(level);
    card.appendChild(img);
    card.appendChild(info);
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
renderCertifications();
initFooterYear();
