const themeToggle = document.getElementById("theme-toggle");
const themeStatus = document.getElementById("theme-status");
const body = document.body;
const greeting = document.getElementById("greeting");
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("form-status");
const currentYear = document.getElementById("current-year");
const search = document.getElementById("search");
const projectSort = document.getElementById("sort");
const projectsContainer = document.getElementById("project-list");
const headings = projectsContainer.querySelectorAll("h3");
const noResults = document.getElementById("no-results");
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

// Display the current year in the footer.
currentYear.textContent = new Date().getFullYear();

// Filter project titles and show feedback when every card is hidden.
search.addEventListener("input", () => {
  const query = search.value.trim().toLowerCase();
  let hiddenProjects = 0;

  headings.forEach((head) => {
    const card = head.closest(".project-card");

    if (!head.textContent.toLowerCase().includes(query)) {
      card.hidden = true;
      hiddenProjects++;
    } else {
      card.hidden = false;
    }
  });

  noResults.hidden = hiddenProjects !== headings.length;
});

// Move the existing cards into title order without changing search visibility.
function sortProjects() {
  const sortedHeadings = Array.from(headings);

  sortedHeadings.sort((first, second) =>
    first.textContent.localeCompare(second.textContent),
  );

  if (projectSort.value === "za") {
    sortedHeadings.reverse();
  }

  sortedHeadings.forEach((heading) => {
    projectsContainer.append(heading.closest(".project-card"));
  });
}

projectSort.addEventListener("change", sortProjects);
sortProjects();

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
