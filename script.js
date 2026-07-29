const profile = {
  name: "Salvador Alvarez",
  skills: [
    { name: "HTML", level: { es: "Estructura semantica y accesible", en: "Semantic and accessible structure" } },
    { name: "CSS", level: { es: "Disenos responsivos y modernos", en: "Modern responsive layouts" } },
    { name: "JavaScript", level: { es: "Interaccion, logica y consumo de APIs", en: "Interaction, logic, and API usage" } },
    { name: "React", level: { es: "Componentes, estados y SPA", en: "Components, state, and SPAs" } },
    { name: "Node.js", level: { es: "Backend, rutas y servicios", en: "Backend routes and services" } },
    { name: "SQL", level: { es: "Consultas y modelado de datos", en: "Queries and data modeling" } },
    { name: "Git", level: { es: "Control de versiones y GitHub", en: "Version control and GitHub" } },
    { name: "Python", level: { es: "Automatizacion y scripts", en: "Automation and scripting" } },
    { name: "Power BI", level: { es: "Dashboards e informes interactivos", en: "Dashboards and interactive reports" } },
    { name: "Excel", level: { es: "Analisis, tablas y reportes", en: "Analysis, tables, and reports" } },
    { name: "Tableau Flex", level: { es: "Visualizacion y tableros de datos", en: "Data visualization and dashboards" } },
    { name: "Inteligencia Artificial", level: { es: "Uso de IA para desarrollo, analisis y automatizacion", en: "AI usage for development, analysis, and automation" } },
    { name: "Codex", level: { es: "Desarrollo asistido con IA para crear, revisar y mejorar codigo", en: "AI-assisted development to build, review, and improve code" } },
  ],
  certificates: [
    {
      title: { es: "Tecnico Superior en Programacion", en: "Higher Technician in Programming" },
      issuer: { es: "TECLAB Instituto Tecnico Superior / Diciembre 2024", en: "TECLAB Higher Technical Institute / December 2024" },
      image: "assets/certificados/titulo-tecnico-superior-programacion.png",
      url: "assets/certificados/titulo-tecnico-superior-programacion.png",
    },
    {
      title: { es: "Power BI", en: "Power BI" },
      issuer: { es: "Coderhouse / Enero 2026", en: "Coderhouse / January 2026" },
      image: "assets/certificados/coderhouse-power-bi.png",
      url: "assets/certificados/coderhouse-power-bi.png",
    },
    {
      title: { es: "Excel", en: "Excel" },
      issuer: { es: "Coderhouse / Marzo 2026", en: "Coderhouse / March 2026" },
      image: "assets/certificados/coderhouse-excel.png",
      url: "assets/certificados/coderhouse-excel.png",
    },
    {
      title: { es: "Tableau Flex", en: "Tableau Flex" },
      issuer: { es: "Coderhouse / Abril 2026", en: "Coderhouse / April 2026" },
      image: "assets/certificados/coderhouse-tableau-flex.png",
      url: "assets/certificados/coderhouse-tableau-flex.png",
    },
    {
      title: { es: "Data Analytics", en: "Data Analytics" },
      issuer: { es: "Coderhouse / Julio 2026", en: "Coderhouse / July 2026" },
      image: "assets/certificados/coderhouse-data-analytics.png",
      url: "assets/certificados/coderhouse-data-analytics.pdf",
    },
    {
      title: { es: "Data Visualization V8", en: "Data Visualization V8" },
      issuer: { es: "freeCodeCamp / Noviembre 2024", en: "freeCodeCamp / November 2024" },
      image: "assets/certificados/freecodecamp-data-visualization.png",
      url: "https://freecodecamp.org/certification/salvador1/data-visualization",
    },
    {
      title: { es: "JavaScript Algorithms and Data Structures V8", en: "JavaScript Algorithms and Data Structures V8" },
      issuer: { es: "freeCodeCamp / Noviembre 2024", en: "freeCodeCamp / November 2024" },
      image: "assets/certificados/freecodecamp-javascript-algorithms.png",
      url: "https://freecodecamp.org/certification/salvador1/javascript-algorithms-and-data-structures-v8",
    },
    {
      title: { es: "Responsive Web Design V8", en: "Responsive Web Design V8" },
      issuer: { es: "freeCodeCamp / Octubre 2024", en: "freeCodeCamp / October 2024" },
      image: "assets/certificados/freecodecamp-responsive-web-design.png",
      url: "https://freecodecamp.org/certification/salvador1/responsive-web-design",
    },
  ],
  languageTraining: [
    {
      title: { es: "Español", en: "Spanish" },
      level: { es: "Nativo", en: "Native" },
      description: { es: "Comunicacion oral y escrita fluida.", en: "Fluent written and spoken communication." },
    },
    {
      title: { es: "Inglés", en: "English" },
      level: { es: "Formacion presencial", en: "In-person training" },
      description: {
        es: "Curso de ingles realizado en Vancouver, Canada, orientado a comunicacion, comprension oral y uso profesional del idioma.",
        en: "English course completed in Vancouver, Canada, focused on communication, listening comprehension, and professional language use.",
      },
    },
  ],
  projectGroups: [
    {
      title: { es: "Programación", en: "Programming" },
      description: {
        es: "Sitios web publicados, interfaces responsivas y proyectos orientados a usuarios finales.",
        en: "Published websites, responsive interfaces, and user-facing projects.",
      },
      projects: [
        {
          title: { es: "Cuidamos Adultos Mayores", en: "Cuidamos Adultos Mayores" },
          description: {
            es: "Sitio web institucional para presentar servicios de cuidado y canales de contacto.",
            en: "Institutional website for presenting care services and contact channels.",
          },
          url: "https://cuidamosadultosmayores.com.ar/",
          image: "assets/proyectos/preview-cuidamos-adultos-mayores.png",
          tags: { es: ["Web", "Responsive", "Servicios"], en: ["Web", "Responsive", "Services"] },
        },
        {
          title: { es: "Tu Tierra Nueva", en: "Tu Tierra Nueva" },
          description: {
            es: "Pagina publicada en GitHub Pages con informacion organizada para visitantes.",
            en: "GitHub Pages website with organized information for visitors.",
          },
          url: "https://salvadoralvarez98.github.io/TuTerranueva/",
          image: "assets/proyectos/preview-tu-terranueva.png",
          tags: { es: ["HTML", "CSS", "GitHub Pages"], en: ["HTML", "CSS", "GitHub Pages"] },
        },
        {
          title: { es: "ExcelPro Cursos", en: "ExcelPro Courses" },
          description: {
            es: "Plataforma web para publicar cursos de Excel, registrar estudiantes y centralizar pagos.",
            en: "Web platform for publishing Excel courses, registering students, and centralizing payments.",
          },
          url: "https://salvadoralvarez98.github.io/ExcelPro/",
          image: "assets/proyectos/preview-excelpro.png",
          tags: { es: ["Web", "Cursos", "GitHub Pages"], en: ["Web", "Courses", "GitHub Pages"] },
        },
        {
          title: { es: "Estampas Studio", en: "Stamps Studio" },
          description: {
            es: "Sitio web para presentar un servicio de impresion textil personalizada y contacto por WhatsApp.",
            en: "Website for presenting a custom textile printing service with WhatsApp contact.",
          },
          url: "https://salvadoralvarez98.github.io/Stamps/",
          image: "assets/proyectos/preview-stamps.png",
          tags: { es: ["Web", "Landing", "Servicios"], en: ["Web", "Landing", "Services"] },
        },
      ],
    },
    {
      title: { es: "Analista de datos", en: "Data analyst" },
      description: {
        es: "Trabajos enfocados en analisis, visualizacion y presentacion clara de informacion.",
        en: "Work focused on analysis, visualization, and clear presentation of information.",
      },
      projects: [
        {
          title: { es: "Dashboard de datos", en: "Data dashboard" },
          description: {
            es: "Proyecto publicado en Netlify para visualizar informacion y facilitar la lectura de datos.",
            en: "Netlify project for visualizing information and making data easier to read.",
          },
          url: "https://deft-torrone-3c224f.netlify.app/",
          image: "assets/proyectos/preview-travel-planner.png",
          tags: { es: ["Datos", "Visualizacion", "Netlify"], en: ["Data", "Visualization", "Netlify"] },
        },
        {
          title: { es: "Dashboard MLB", en: "MLB dashboard" },
          description: {
            es: "Dashboard de analisis deportivo con filtros por division, equipo y jugador, mas metricas de rendimiento.",
            en: "Sports analytics dashboard with filters by division, team, and player, plus performance metrics.",
          },
          url: "assets/proyectos/preview-mlb-data-dashboard.png",
          image: "assets/proyectos/preview-mlb-data-dashboard.png",
          tags: { es: ["Power BI", "Data Analytics", "Deportes"], en: ["Power BI", "Data Analytics", "Sports"] },
          actionKey: "viewPreview",
        },
        {
          title: { es: "Informe interactivo", en: "Interactive report" },
          description: {
            es: "Proyecto web orientado a comunicar resultados de analisis de forma clara y accesible.",
            en: "Web project designed to communicate analysis results clearly and accessibly.",
          },
          url: "https://kaleidoscopic-frangipane-c4a79c.netlify.app/",
          image: "assets/proyectos/preview-mi-bolsillo.png",
          tags: { es: ["Analisis", "Dashboard", "Netlify"], en: ["Analysis", "Dashboard", "Netlify"] },
        },
        {
          title: { es: "Entrega final Power BI", en: "Power BI final project" },
          description: {
            es: "Archivo PBIX con el trabajo final realizado para el curso de Power BI en Coderhouse.",
            en: "PBIX file with the final project completed for the Coderhouse Power BI course.",
          },
          url: "assets/proyectos/entrega-final-power-bi-salvador-alvarez.pbix",
          image: "assets/proyectos/preview-power-bi-dashboard.png",
          tags: { es: ["Power BI", "PBIX", "Coderhouse"], en: ["Power BI", "PBIX", "Coderhouse"] },
          actionKey: "openFile",
        },
        {
          title: { es: "Presupuesto mensual", en: "Monthly budget" },
          description: {
            es: "Planilla de Excel para organizar ingresos, gastos y seguimiento de presupuesto.",
            en: "Excel spreadsheet for organizing income, expenses, and budget tracking.",
          },
          url: "assets/proyectos/presupuesto-mensual.xlsx",
          image: "assets/proyectos/preview-presupuesto-mensual.png",
          tags: { es: ["Excel", "Presupuesto", "Analisis"], en: ["Excel", "Budget", "Analysis"] },
          actionKey: "openFile",
        },
      ],
    },
  ],
};

const translations = {
  es: {
    pageTitle: "Portfolio Salvador Alvarez",
    pageDescription: "Portfolio profesional de Salvador Alvarez: programacion, analisis de datos, certificaciones y proyectos realizados.",
    brandAria: "Inicio",
    navAria: "Secciones del portfolio",
    preferencesAria: "Preferencias del sitio",
    navSkills: "Lenguajes",
    navCertificates: "Titulos",
    navLanguages: "Idiomas",
    navProjects: "Proyectos",
    navContact: "Contacto",
    heroEyebrow: "Programador web y analista de datos",
    heroTitlePrefix: "Hola, soy",
    heroText: "Desarrollo sitios web y tambien trabajo con analisis de datos, visualizacion e informes. Este portfolio reune mis lenguajes, formacion, certificados y trabajos publicados.",
    viewProjects: "Ver proyectos",
    contactCta: "Contactar",
    summaryAria: "Resumen profesional",
    codeProfile: 'const perfil = {\n  rol: "Programador y analista",\n  foco: "Web, datos e informes",\n  actitud: "Resolver con claridad",\n};',
    statsSkills: "Lenguajes y herramientas",
    statsCertificates: "Titulos y cursos",
    skillsEyebrow: "Stack tecnico",
    skillsTitle: "Lenguajes que manejo",
    certificatesEyebrow: "Formacion",
    certificatesTitle: "Titulo y cursos",
    languagesEyebrow: "Idiomas y formacion complementaria",
    languagesTitle: "Comunicacion internacional",
    projectsEyebrow: "Trabajos realizados",
    projectsTitle: "Proyectos publicados",
    contactEyebrow: "Contacto",
    contactTitle: "Hablemos de tu proximo proyecto",
    contactText: "Cambia estos datos por tu email, WhatsApp, LinkedIn o GitHub para que las personas puedan encontrarte rapido.",
    backTop: "Volver arriba",
    viewCertificate: "Ver certificado",
    openSite: "Abrir sitio",
    openFile: "Abrir archivo",
    viewPreview: "Ver captura",
    certificateAlt: "Captura del certificado",
    projectAlt: "Captura del proyecto",
    enableDark: "Activar modo oscuro",
    enableLight: "Activar modo claro",
    darkLabel: "Oscuro",
    lightLabel: "Claro",
    switchLanguage: "Change to English",
  },
  en: {
    pageTitle: "Salvador Alvarez Portfolio",
    pageDescription: "Professional portfolio for Salvador Alvarez: programming, data analysis, certifications, and published projects.",
    brandAria: "Home",
    navAria: "Portfolio sections",
    preferencesAria: "Site preferences",
    navSkills: "Skills",
    navCertificates: "Certificates",
    navLanguages: "Languages",
    navProjects: "Projects",
    navContact: "Contact",
    heroEyebrow: "Web developer and data analyst",
    heroTitlePrefix: "Hi, I am",
    heroText: "I build websites and also work with data analysis, visualization, and reports. This portfolio brings together my skills, education, certificates, and published work.",
    viewProjects: "View projects",
    contactCta: "Contact",
    summaryAria: "Professional summary",
    codeProfile: 'const profile = {\n  role: "Developer and analyst",\n  focus: "Web, data, and reports",\n  mindset: "Solve with clarity",\n};',
    statsSkills: "Languages and tools",
    statsCertificates: "Degrees and courses",
    skillsEyebrow: "Technical stack",
    skillsTitle: "Skills I work with",
    certificatesEyebrow: "Education",
    certificatesTitle: "Degree and courses",
    languagesEyebrow: "Languages and additional training",
    languagesTitle: "International communication",
    projectsEyebrow: "Selected work",
    projectsTitle: "Published projects",
    contactEyebrow: "Contact",
    contactTitle: "Let's talk about your next project",
    contactText: "Replace these details with your email, WhatsApp, LinkedIn, or GitHub so people can reach you quickly.",
    backTop: "Back to top",
    viewCertificate: "View certificate",
    openSite: "Open site",
    openFile: "Open file",
    viewPreview: "View preview",
    certificateAlt: "Certificate screenshot",
    projectAlt: "Project screenshot",
    enableDark: "Enable dark mode",
    enableLight: "Enable light mode",
    darkLabel: "Dark",
    lightLabel: "Light",
    switchLanguage: "Cambiar a espanol",
  },
};

let currentLanguage = localStorage.getItem("portfolioLanguage") || "es";

const bySelector = (selector) => document.querySelector(selector);
const allBySelector = (selector) => document.querySelectorAll(selector);

function text(value) {
  return typeof value === "string" ? value : value[currentLanguage];
}

function i18n(key) {
  return translations[currentLanguage][key];
}

function createPlaceholder(label) {
  const span = document.createElement("span");
  span.textContent = label;
  return span;
}

function createMedia(className, image, fallbackText) {
  const media = document.createElement("div");
  media.className = className;

  if (image) {
    const img = document.createElement("img");
    img.src = image;
    img.alt = fallbackText;
    media.appendChild(img);
  } else {
    media.appendChild(createPlaceholder(fallbackText));
  }

  return media;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLanguage;
  document.title = i18n("pageTitle");
  bySelector('meta[name="description"]').setAttribute("content", i18n("pageDescription"));

  allBySelector("[data-i18n]").forEach((node) => {
    node.textContent = i18n(node.dataset.i18n);
  });

  allBySelector("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", i18n(node.dataset.i18nAria));
  });

  bySelector("[data-code-profile]").textContent = i18n("codeProfile");
  bySelector("[data-language-toggle]").textContent = currentLanguage === "es" ? "EN" : "ES";
  bySelector("[data-language-toggle]").setAttribute("aria-label", i18n("switchLanguage"));
}

function renderProfile() {
  allBySelector("[data-profile-name]").forEach((node) => {
    node.textContent = profile.name;
  });

  bySelector("[data-total-skills]").textContent = profile.skills.length;
  bySelector("[data-total-certificates]").textContent = profile.certificates.length;
  bySelector("[data-current-year]").textContent = new Date().getFullYear();
}

function renderSkills() {
  const list = bySelector("[data-skills-list]");
  list.innerHTML = "";

  profile.skills.forEach((skill) => {
    const card = document.createElement("article");
    card.className = "skill-card";
    card.innerHTML = `
      <div class="skill-icon" aria-hidden="true">${skill.name.slice(0, 2)}</div>
      <div>
        <h3>${skill.name}</h3>
        <p>${text(skill.level)}</p>
      </div>
    `;
    list.appendChild(card);
  });
}

function renderCertificates() {
  const list = bySelector("[data-certificates-list]");
  list.innerHTML = "";

  profile.certificates.forEach((certificate) => {
    const card = document.createElement("article");
    card.className = "certificate-card";
    card.appendChild(createMedia("certificate-media", certificate.image, i18n("certificateAlt")));

    const body = document.createElement("div");
    body.className = "certificate-body";
    body.innerHTML = `
      <h3>${text(certificate.title)}</h3>
      <p>${text(certificate.issuer)}</p>
      <a class="button secondary" href="${certificate.url || certificate.image}" target="_blank" rel="noreferrer">${i18n("viewCertificate")}</a>
    `;
    card.appendChild(body);
    list.appendChild(card);
  });
}

function renderLanguageTraining() {
  const list = bySelector("[data-language-list]");
  list.innerHTML = "";

  profile.languageTraining.forEach((item) => {
    const card = document.createElement("article");
    card.className = "language-card";
    card.innerHTML = `
      <strong>${text(item.level)}</strong>
      <h3>${text(item.title)}</h3>
      <p>${text(item.description)}</p>
    `;
    list.appendChild(card);
  });
}

function renderProjects() {
  const list = bySelector("[data-projects-list]");
  list.innerHTML = "";

  profile.projectGroups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "project-group";
    section.innerHTML = `
      <div class="project-group-heading">
        <h3>${text(group.title)}</h3>
        <p>${text(group.description)}</p>
      </div>
      <div class="projects-grid"></div>
    `;

    const grid = section.querySelector(".projects-grid");
    group.projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.appendChild(createMedia("project-media", project.image, i18n("projectAlt")));

      const tags = text(project.tags).map((tag) => `<span class="tag">${tag}</span>`).join("");
      const body = document.createElement("div");
      body.className = "project-body";
      body.innerHTML = `
        <h3>${text(project.title)}</h3>
        <p>${text(project.description)}</p>
        <div class="tag-list">${tags}</div>
        <a class="button secondary" href="${project.url}" target="_blank" rel="noreferrer">${i18n(project.actionKey || "openSite")}</a>
      `;
      card.appendChild(body);
      grid.appendChild(card);
    });

    list.appendChild(section);
  });
}

function renderAll() {
  applyStaticTranslations();
  renderProfile();
  renderSkills();
  renderCertificates();
  renderLanguageTraining();
  renderProjects();
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  bySelector("[data-theme-label]").textContent = isDark ? i18n("lightLabel") : i18n("darkLabel");
  bySelector("[data-theme-toggle]").setAttribute("aria-label", isDark ? i18n("enableLight") : i18n("enableDark"));
}

function setupPreferences() {
  const storedTheme = localStorage.getItem("portfolioTheme") || "light";
  applyTheme(storedTheme);

  bySelector("[data-theme-toggle]").addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
    localStorage.setItem("portfolioTheme", nextTheme);
    applyTheme(nextTheme);
  });

  bySelector("[data-language-toggle]").addEventListener("click", () => {
    currentLanguage = currentLanguage === "es" ? "en" : "es";
    localStorage.setItem("portfolioLanguage", currentLanguage);
    renderAll();
    applyTheme(localStorage.getItem("portfolioTheme") || "light");
  });
}

renderAll();
setupPreferences();
