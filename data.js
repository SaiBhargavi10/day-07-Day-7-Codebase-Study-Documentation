const projectData = {
  "index.html": {
    desc: "Main UI entry point.",
    flow: "Loads layout → links CSS → loads JS",
    deps: "style.css, script.js"
  },
  "style.css": {
    desc: "Defines layout, themes, and responsiveness.",
    flow: "Parsed before DOM render",
    deps: "None"
  },
  "script.js": {
    desc: "Controls rendering, search, tabs, shortcuts, and export.",
    flow: "Runs after DOM load",
    deps: "data.js"
  },
  "README.md": {
    desc: "Project documentation in Markdown.",
    flow: "Viewed by developers",
    deps: "None",
    markdown: "# Codebase Explorer\n\nThis tool helps developers understand unfamiliar repositories."
  },
  "src/": {
    "app.js": {
      desc: "Initializes application logic.",
      flow: "Executed first",
      deps: "utils.js"
    },
    "utils.js": {
      desc: "Shared helper functions.",
      flow: "Used across modules",
      deps: "None"
    }
  }
};
