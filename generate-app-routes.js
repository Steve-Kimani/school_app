// generate-app-routes.js
const fs = require("fs");
const path = require("path");

const PAGES_PATH = path.join(__dirname, "src", "pages", "dashboard");
const APP_FILE = path.join(__dirname, "src", "App.tsx");

// Helper to capitalize words
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// Read sections and pages
const sections = fs.readdirSync(PAGES_PATH).filter(f => fs.statSync(path.join(PAGES_PATH, f)).isDirectory());

let imports = `import React from "react";\nimport { Routes, Route } from "react-router-dom";\nimport DashLayout from "./layout/DashLayout";\n`;
let routeLines = "";

// Import all pages
sections.forEach(section => {
  const pages = fs.readdirSync(path.join(PAGES_PATH, section)).filter(f => f.endsWith(".tsx"));
  pages.forEach(pageFile => {
    const pageName = pageFile.replace(".tsx", "");
    imports += `import ${pageName} from "./pages/dashboard/${section}/${pageName}";\n`;
  });
});

// Build routes
sections.forEach(section => {
  const pages = fs.readdirSync(path.join(PAGES_PATH, section)).filter(f => f.endsWith(".tsx"));
  pages.forEach(pageFile => {
    const pageName = pageFile.replace(".tsx", "");
    routeLines += `        <Route path="${section}/${pageName}" element={<${pageName} />} />\n`;
  });
});

// Final App.tsx content
const appContent = `${imports}

export default function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashLayout />}>
${routeLines}      </Route>
      <Route path="*" element={<h1 className="text-center mt-20 text-red-600">404 - Page Not Found</h1>} />
    </Routes>
  );
}
`;

fs.writeFileSync(APP_FILE, appContent, "utf8");
console.log("App.tsx routes generated successfully!");
