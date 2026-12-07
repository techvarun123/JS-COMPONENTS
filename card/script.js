const openings = [
  {
    company: "Google",
    logo: "G",
    logoBackground: "#e9f2ff",
    logoColor: "#3673c5",
    posted: "5 days ago",
    title: "Frontend Developer",
    type: "Full time",
    level: "Junior level",
    pay: "$45 / hr",
    location: "Mumbai, India",
    careers: "https://careers.google.com/jobs/results/"
  },
  {
    company: "Microsoft",
    logo: "M",
    logoBackground: "#edf5ff",
    logoColor: "#2867a8",
    posted: "1 week ago",
    title: "React Developer",
    type: "Full time",
    level: "Junior level",
    pay: "$42 / hr",
    location: "Hyderabad, India",
    careers: "https://jobs.careers.microsoft.com/global/en/search"
  },
  {
    company: "Amazon",
    logo: "a",
    logoBackground: "#fff3e8",
    logoColor: "#c56a19",
    posted: "10 days ago",
    title: "Frontend Engineer",
    type: "Full time",
    level: "Entry level",
    pay: "$40 / hr",
    location: "Bengaluru, India",
    careers: "https://www.amazon.jobs/en/"
  },
  {
    company: "Meta",
    logo: "M",
    logoBackground: "#eaf4ff",
    logoColor: "#2871c6",
    posted: "2 weeks ago",
    title: "UI Developer",
    type: "Full time",
    level: "Junior level",
    pay: "$50 / hr",
    location: "Remote",
    careers: "https://www.metacareers.com/jobs/"
  },
  {
    company: "Apple",
    logo: "A",
    logoBackground: "#f0f0f0",
    logoColor: "#303030",
    posted: "3 days ago",
    title: "Frontend Software Engineer",
    type: "Full time",
    level: "Mid level",
    pay: "$55 / hr",
    location: "Delhi, India",
    careers: "https://jobs.apple.com/"
  },
  {
    company: "Netflix",
    logo: "N",
    logoBackground: "#fff0f0",
    logoColor: "#c83232",
    posted: "4 weeks ago",
    title: "Web Developer",
    type: "Part time",
    level: "Junior level",
    pay: "$48 / hr",
    location: "Remote",
    careers: "https://jobs.netflix.com/"
  }
];

const jobGrid = document.querySelector("#job-grid");
const searchInput = document.querySelector("#job-search");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const savedOpenings = new Set();

function createCard(opening, index) {
  const card = document.createElement("article");
  card.className = "job-card";

  const top = document.createElement("div");
  top.className = "card-top";

  const logo = document.createElement("div");
  logo.className = "company-logo";
  logo.textContent = opening.logo;
  logo.style.setProperty("--logo-bg", opening.logoBackground);
  logo.style.setProperty("--logo-color", opening.logoColor);
  logo.setAttribute("aria-label", `${opening.company} logo`);

  const saveButton = document.createElement("button");
  saveButton.className = "save-button";
  saveButton.type = "button";
  saveButton.setAttribute("aria-label", `Save ${opening.company} ${opening.title}`);
  saveButton.setAttribute("aria-pressed", String(savedOpenings.has(index)));
  saveButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.75L6 21V4.75Z"></path></svg>';
  saveButton.addEventListener("click", () => {
    const isSaved = saveButton.getAttribute("aria-pressed") !== "true";
    saveButton.setAttribute("aria-pressed", String(isSaved));
    saveButton.setAttribute(
      "aria-label",
      `${isSaved ? "Remove saved" : "Save"} ${opening.company} ${opening.title}`
    );
    if (isSaved) {
      savedOpenings.add(index);
    } else {
      savedOpenings.delete(index);
    }
  });

  top.append(logo, saveButton);

  const main = document.createElement("div");
  main.className = "job-main";

  const companyLine = document.createElement("div");
  companyLine.className = "company-line";

  const company = document.createElement("strong");
  company.textContent = opening.company;
  const posted = document.createElement("time");
  posted.textContent = opening.posted;
  companyLine.append(company, posted);

  const title = document.createElement("h3");
  title.className = "job-title";
  title.textContent = opening.title;

  const tags = document.createElement("div");
  tags.className = "tags";
  for (const tagText of [opening.type, opening.level]) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = tagText;
    tags.append(tag);
  }
  main.append(companyLine, title, tags);

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";

  const compensation = document.createElement("div");
  const salary = document.createElement("div");
  salary.className = "salary";
  salary.textContent = opening.pay;
  const location = document.createElement("div");
  location.className = "job-location";
  location.textContent = opening.location;
  compensation.append(salary, location);

  const careersLink = document.createElement("a");
  careersLink.className = "apply-link";
  careersLink.href = opening.careers;
  careersLink.target = "_blank";
  careersLink.rel = "noopener noreferrer";
  careersLink.textContent = "View roles";
  careersLink.setAttribute("aria-label", `View roles at ${opening.company}`);
  careersLink.insertAdjacentHTML(
    "beforeend",
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"></path></svg>'
  );
  bottom.append(compensation, careersLink);

  card.append(top, main, bottom);
  return card;
}

function renderOpenings(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const matchingOpenings = openings
    .map((opening, index) => ({ opening, index }))
    .filter(({ opening }) =>
      [
        opening.company,
        opening.title,
        opening.type,
        opening.level,
        opening.location,
        opening.pay
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );

  jobGrid.replaceChildren(
    ...matchingOpenings.map(({ opening, index }) => createCard(opening, index))
  );
  resultsCount.textContent = `${matchingOpenings.length} ${
    matchingOpenings.length === 1 ? "role" : "roles"
  }`;
  emptyState.hidden = matchingOpenings.length > 0;
}

searchInput.addEventListener("input", (event) => {
  renderOpenings(event.currentTarget.value);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderOpenings();
