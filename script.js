const tree = document.getElementById("folderTree");
const title = document.getElementById("fileTitle");
const desc = document.getElementById("desc");
const flow = document.getElementById("flow");
const deps = document.getElementById("deps");
const md = document.getElementById("md");

let files = 0, folders = 0;

function renderTree(data, parent) {
  for (let key in data) {
    const li = document.createElement("li");
    li.textContent = key;

    if (data[key].desc) {
      files++;
      li.onclick = () => showFile(key, data[key]);
    } else {
      folders++;
      const ul = document.createElement("ul");
      renderTree(data[key], ul);
      li.appendChild(ul);
    }
    parent.appendChild(li);
  }
}

function showFile(name, info) {
  title.innerText = name;
  desc.innerText = info.desc || "";
  flow.innerText = info.flow || "";
  deps.innerText = info.deps || "None";
  md.innerHTML = info.markdown ? info.markdown.replace(/\n/g, "<br>") : "No markdown available";
}

function showTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.classList.add("hidden"));
  document.getElementById(tab).classList.remove("hidden");
}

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

/* Dark Mode */
document.getElementById("themeToggle").onclick =
  () => document.body.classList.toggle("dark");

/* Export Docs */
document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(projectData, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "codebase-docs.json";
  a.click();
};
