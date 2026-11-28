const themeToggle = document.getElementById("theme-toggle");
const themeStatus = document.getElementById("theme-status");
const body = document.body;
const greeting = document.getElementById("greeting");
const contactForm = document.getElementById("contact-form");
const contactFields = document.getElementById("contact-fields");
const contactUnavailable = document.getElementById("contact-unavailable");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("form-status");
const currentYear = document.getElementById("current-year");
const projectExplorer = document.getElementById("project-explorer");
const search = document.getElementById("search");
const technologyFilter = document.getElementById("technology");
const projectSort = document.getElementById("sort");
const clearFilters = document.getElementById("clear-filters");
const projectsContainer = document.getElementById("project-list");
const projectStatus = document.getElementById("project-status");
const githubList = document.getElementById("github-list");
const githubStatus = document.getElementById("github-status");
const githubRetry = document.getElementById("github-retry");

// Display a greeting based on the current time.
const hour = new Date().getHours();

if (hour < 12) {
  greeting.textContent = "Good morning. Welcome to my portfolio.";
} else if (hour < 18) {
  greeting.textContent = "Good afternoon. Welcome to my portfolio.";
} else {
  greeting.textContent = "Good evening. Welcome to my portfolio.";
}

// Load the user's saved theme preference.
try {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    body.classList.add("dark");
    themeToggle.textContent = "Light mode";
    themeToggle.setAttribute("aria-pressed", "true");
  }
} catch {
  themeStatus.textContent =
    "Your saved theme could not be loaded. You can still switch themes; allow site storage to remember your choice.";
  themeStatus.hidden = false;
}

// Toggle between light mode and dark mode.
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");

  const isDarkMode = body.classList.contains("dark");
  themeToggle.textContent = isDarkMode ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDarkMode));

  try {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    themeStatus.textContent = "";
    themeStatus.hidden = true;
  } catch {
    themeStatus.textContent =
      "Theme changed for this visit. Allow site storage to save your choice for next time.";
    themeStatus.hidden = false;
  }
});

// The browser checks required fields and email; trim catches spaces-only text.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (nameInput.value.trim() === "") {
    formStatus.textContent = "Please enter your name, not just spaces.";
    nameInput.focus();
    return;
  }

  if (messageInput.value.trim() === "") {
    formStatus.textContent = "Please enter a message, not just spaces.";
    messageInput.focus();
    return;
  }

  formStatus.textContent =
    "Your input is valid. This is a demo form; no message was sent.";

  contactForm.reset();
});

// Clear old feedback when editing or when native validation blocks an attempt.
function clearFormStatus() {
  formStatus.textContent = "";
}

contactForm.addEventListener("input", clearFormStatus);
contactForm.addEventListener("invalid", clearFormStatus, true);

// Only make the demo usable once its no-send submit handler is in place.
contactFields.disabled = false;
contactFields.hidden = false;
contactUnavailable.hidden = true;

// Display the current year in the footer.
currentYear.textContent = new Date().getFullYear();

// Use the displayed tags as the source of truth for the technology filter.
const projects = Array.from(
  projectsContainer.querySelectorAll(".project-card"),
  (card) => ({
    card,
    title: card.querySelector("h3").textContent.trim(),
    technologies: Array.from(
      card.querySelectorAll(".project-tag"),
      (tag) => tag.textContent.trim(),
    ),
  }),
);
const technologies = [
  ...new Set(projects.flatMap((project) => project.technologies)),
];
technologies.sort((first, second) => first.localeCompare(second));

technologies.forEach((technology) => {
  technologyFilter.add(new Option(technology, technology));
});

// A card must match both the title query and the selected technology.
function filterProjects() {
  const query = search.value.trim().toLowerCase();
  const technology = technologyFilter.value;
  let visibleCount = 0;

  projects.forEach((project) => {
    const matchesTitle = project.title.toLowerCase().includes(query);
    const matchesTechnology =
      technology === "" || project.technologies.includes(technology);
    const matches = matchesTitle && matchesTechnology;
    project.card.hidden = !matches;

    if (matches) {
      visibleCount++;
    }
  });

  projectStatus.textContent =
    visibleCount === 0
      ? "No projects match. Try another title or clear the filters."
      : `Showing ${visibleCount} of ${projects.length} projects.`;
}

// Reorder the existing cards without changing which ones are visible.
function sortProjects() {
  const direction = projectSort.value === "za" ? -1 : 1;
  const sortedProjects = [...projects].sort(
    (first, second) => direction * first.title.localeCompare(second.title),
  );

  sortedProjects.forEach((project) => {
    projectsContainer.append(project.card);
  });
}

search.addEventListener("input", filterProjects);
technologyFilter.addEventListener("change", filterProjects);
projectSort.addEventListener("change", sortProjects);
clearFilters.addEventListener("click", () => {
  search.value = "";
  technologyFilter.value = "";
  filterProjects();
  search.focus();
});

sortProjects();
projectExplorer.hidden = false;
filterProjects();

// Load the selected projects instead of the latest assignments.
async function loadRepositories() {
  githubStatus.textContent = "Loading GitHub repositories...";
  githubRetry.hidden = true;
  githubList.replaceChildren();
  githubList.setAttribute("aria-busy", "true");

  // Stop waiting after ten seconds if the connection stalls.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const repositoryNames = [
      "notesAPI",
      "Book-Library",
      "Contact-Book",
      "HTTP-Server",
    ];
    const repositories = await Promise.all(
      repositoryNames.map(async (name) => {
        const response = await fetch(
          `https://api.github.com/repos/abood-hk/${name}`,
          { signal: controller.signal },
        );

        // fetch does not throw automatically for HTTP errors such as rate limits.
        if (!response.ok) {
          throw new Error("GitHub request failed.");
        }

        return response.json();
      }),
    );

    repositories.forEach((repository) => {
      const card = document.createElement("article");
      card.className = "project-card project-content github-card";

      const heading = document.createElement("h3");
      const link = document.createElement("a");
      link.href = `https://github.com/abood-hk/${encodeURIComponent(repository.name)}`;
      link.textContent = repository.name;
      heading.append(link);

      const description = document.createElement("p");
      description.textContent =
        repository.description || "No description provided yet.";

      const language = document.createElement("span");
      language.className = "project-tag";
      language.textContent = repository.language || "Language not specified";

      // Treat API content as text, not HTML.
      card.append(heading, description, language);
      githubList.append(card);
    });

    githubStatus.textContent = `Showing ${repositories.length} selected public repositories.`;
  } catch {
    controller.abort();
    githubList.replaceChildren();
    githubStatus.textContent =
      "GitHub repositories could not be loaded. Check your connection or try again later.";
    githubRetry.hidden = false;
  } finally {
    clearTimeout(timeout);
    githubList.setAttribute("aria-busy", "false");
  }
}

githubRetry.addEventListener("click", loadRepositories);
loadRepositories();
