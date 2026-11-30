async function startPracticeEditor() {
  const key = "washburn-soccer-preview.cup.v1";
  const path = "content/home.json";
  const response = await fetch("../" + path);
  if (!response.ok) throw new Error("Match guide unavailable");
  const saved = localStorage.getItem(key) || (await response.text());
  window.repoFiles = { content: { "home.json": { path, content: saved } } };

  CMS.registerEventListener({
    name: "postSave",
    handler: ({ entry }) => {
      localStorage.setItem(key, JSON.stringify(entry.get("data").toJS()));
    },
  });
  CMS.init();
}

startPracticeEditor().catch(() => {
  document.querySelector("#practice span").textContent =
    "The practice editor could not load. Refresh the page to try again.";
});
