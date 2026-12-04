const API_URL =
  "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json";

const searchInput = document.querySelector("#search");
const status = document.querySelector("#status");
const retryButton = document.querySelector("#retry");
const results = document.querySelector("#results");

let universities = [];

function createCard(university) {
  const card = document.createElement("article");
  card.className = "card";

  const heading = document.createElement("h2");
  heading.textContent = university.name;
  card.appendChild(heading);

  const region = university["state-province"];
  if (typeof region === "string" && region.trim()) {
    const location = document.createElement("p");
    location.textContent = region;
    card.appendChild(location);
  }

  const websites = Array.isArray(university.web_pages)
    ? university.web_pages
    : [];

  for (const website of websites) {
    if (typeof website !== "string") continue;

    try {
      const url = new URL(website);
      if (url.protocol !== "https:" && url.protocol !== "http:") continue;

      const link = document.createElement("a");
      link.href = url.href;
      link.textContent = "Visit university website";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.appendChild(link);
      break;
    } catch {
      // Skip invalid URLs.
    }
  }

  return card;
}

function renderResults() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const matches = universities.filter((university) =>
    university.name.toLocaleLowerCase().includes(query)
  );

  results.replaceChildren();

  if (matches.length === 0) {
    status.textContent = universities.length === 0
      ? "No university records were returned."
      : "No universities match your search.";
    return;
  }

  status.textContent = `${matches.length} ${
    matches.length === 1 ? "university" : "universities"
  } found.`;

  const fragment = document.createDocumentFragment();
  matches.forEach((university) => fragment.appendChild(createCard(university)));
  results.appendChild(fragment);
}

async function loadUniversities() {
  searchInput.disabled = true;
  retryButton.hidden = true;
  results.replaceChildren();
  status.textContent = "Loading universities...";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Unexpected data format");

    universities = data.filter(
      (item) =>
        item &&
        item.country === "India" &&
        typeof item.name === "string" &&
        item.name.trim()
    );

    searchInput.disabled = false;
    renderResults();
  } catch (error) {
    console.error("University data could not be loaded:", error);
    status.textContent =
      "Could not load universities. Check your connection and try again.";
    retryButton.hidden = false;
  }
}

searchInput.addEventListener("input", renderResults);
retryButton.addEventListener("click", loadUniversities);

loadUniversities();
