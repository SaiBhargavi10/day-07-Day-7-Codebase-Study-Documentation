const tree = document.getElementById("folderTree");
const title = document.getElementById("fileTitle");
const desc = document.getElementById("desc");
const flow = document.getElementById("flow");
const deps = document.getElementById("deps");
const md = document.getElementById("md");
const breadcrumb = document.getElementById("breadcrumb");
const metrics = document.getElementById("metrics");
const exportBtn = document.getElementById("exportBtn");

let files = 0, folders = 0;

function getIcon(name) {
  if (name.endsWith(".js")) return "⚙ ";
  if (name.endsWith(".html")) return "📄 ";
  if (name.endsWith(".css")) return "🎨 ";
  if (name.endsWith(".md")) return "📝 ";
  return "📁 ";
}

function renderTree(data, parent, path = []) {
  for (let key in data) {
    const li = document.createElement("li");
    li.textContent = getIcon(key) + key;

    if (data[key].desc) {
      files++;
      li.onclick = () => showFile(key, data[key], path);
    } else {
      folders++;
      const ul = document.createElement("ul");
      renderTree(data[key], ul, [...path, key]);
      li.appendChild(ul);
    }
    parent.appendChild(li);
  }
}

function showFile(name, info, path) {
  title.innerText = name;
  breadcrumb.innerText = [...path, name].join(" > ");

  desc.innerText = info.desc || "";
  flow.innerText = info.flow || "";
  deps.innerText = info.deps
    ? `${name} → ${info.deps}`
    : "No dependencies";

  md.innerHTML = info.markdown
    ? info.markdown.replace(/\n/g, "<br>")
    : "No markdown available";

  metrics.innerHTML = `
    📏 Description length: ${info.desc?.length || 0}<br>
    🔗 Dependencies: ${info.deps && info.deps !== "None" ? 1 : 0}<br>
    📝 Markdown: ${info.markdown ? "Yes" : "No"}
  `;
}

function showTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.classList.add("hidden"));
  document.getElementById(tab).classList.remove("hidden");
}

/* Render */
renderTree(projectData, tree);
document.getElementById("fileCount").innerText = files;
document.getElementById("folderCount").innerText = folders;

/* Search */
document.getElementById("search").addEventListener("input", e => {
  document.querySelectorAll("li").forEach(li => {
    li.style.display = li.textContent
      .toLowerCase()
      .includes(e.target.value.toLowerCase()) ? "block" : "none";
  });
});

/* Dark Mode Persistence */
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

/* Export Docs */
exportBtn.onclick = () => {
  const blob = new Blob(
    [JSON.stringify(projectData, null, 2)],
    { type: "application/json" }
  );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "codebase-docs.json";
  a.click();
};

/* Keyboard Shortcuts */
document.addEventListener("keydown", e => {
  if (e.key === "/") document.getElementById("search").focus();
  if (e.key.toLowerCase() === "d") document.body.classList.toggle("dark");
  if (e.key.toLowerCase() === "e") exportBtn.click();
});
