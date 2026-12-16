const titles = [
  "the hell happened?",
  "couldn't find that.",
  "what?",
  "i think i might puke...",
  "not in my database.",
  "huh?",
  "nope.",
  "where did it go?",
  "does it even exist?",
  "searching for a page that doesn't exist",
  "not funny man.",
  "not even rust could find this.",
  "there's NOTHING!",
  "whoops.",
  "...",
  "Cannot GET /"
];

const historyLimit = Math.min(3, titles.length - 1);
const recent = JSON.parse(sessionStorage.getItem("recentTitles") || "[]");

const available = titles
  .map((_, index) => index)
  .filter(index => !recent.includes(index));

const nextIndex = available[Math.floor(Math.random() * available.length)];

const updatedRecent = [...recent, nextIndex].slice(-historyLimit);
sessionStorage.setItem("recentTitles", JSON.stringify(updatedRecent));

const rawTitle = titles[nextIndex];
const pathWithoutSlash = window.location.pathname.replace(/^\/+/, "");
const chosenTitle = rawTitle === "Cannot GET /"
  ? `Cannot GET /${pathWithoutSlash}`
  : rawTitle;

const titleElement = document.getElementById("404");
if (titleElement) {
  titleElement.textContent = chosenTitle;
}
