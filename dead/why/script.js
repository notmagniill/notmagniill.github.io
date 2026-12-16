const titles = [
  "it's a lot to take in.",
  "why would you do this to yourself?",
  "i hope you're doing fine.",
  "please forgive me.",
  "i love you.",
  "you okay?",
  "take your time.",
  "still figuring it out?",
  "everything is okay.",
  "one day at a time.",
  "you're doing better.",
  "i understand.",
  "you are important."
];

const historyLimit = Math.min(3, titles.length - 1);
const recent = JSON.parse(sessionStorage.getItem("recentTitles") || "[]");

const available = titles
  .map((_, index) => index)
  .filter(index => !recent.includes(index));

const nextIndex = available[Math.floor(Math.random() * available.length)];

const updatedRecent = [...recent, nextIndex].slice(-historyLimit);
sessionStorage.setItem("recentTitles", JSON.stringify(updatedRecent));

const chosenTitle = titles[nextIndex];
document.title = chosenTitle;
