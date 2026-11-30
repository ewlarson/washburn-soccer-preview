const demoKey = "washburn-soccer-preview.cup.v1";
const contentFields = document.querySelectorAll("[data-field]");

function showContent(content) {
  for (const element of contentFields) {
    const value = content[element.dataset.field];
    if (typeof value === "string") element.textContent = value;
  }
}

async function loadContent() {
  const saved = localStorage.getItem(demoKey);
  if (saved) {
    showContent(JSON.parse(saved));
    const notice = document.querySelector("#demo");
    notice.append("Showing your practice edits. ");
    const reset = document.createElement("button");
    reset.textContent = "Reset preview";
    reset.onclick = () => {
      localStorage.removeItem(demoKey);
      location.reload();
    };
    notice.append(reset);
    return;
  }
  const response = await fetch("./content/home.json");
  if (response.ok) showContent(await response.json());
}

loadContent().catch(() => {
  // The HTML includes the published match guide for offline viewing.
});
