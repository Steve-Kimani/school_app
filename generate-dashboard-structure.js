// generate-dashboard-structure.js
const fs = require("fs");
const path = require("path");

// Base paths
const PAGES_PATH = path.join(__dirname, "src", "pages", "dashboard");
const LAYOUT_PATH = path.join(__dirname, "src", "layout");

// Menu structure
const menu = {
  home: ["Home", "Analytics", "Alerts"],
  residents: ["List", "NewAdmission", "Assessment", "CarePlans", "MedicalHistory", "FamilyInfo"],
  medications: ["List", "Prescriptions", "RefillRequests", "EPrescribing", "DrugAlerts"],
  clinical: ["Vitals", "Labs", "Therapy", "Chiropractic", "Vaccinations", "Incidents"],
  meals: ["Plans", "Dietary", "Logs", "Schedule"],
  events: ["Calendar", "Attendance", "Planning", "Reports"],
  staff: ["List", "Scheduling", "Payroll", "Training", "Access"],
  billing: ["Invoices", "Insurance", "Expenses", "Reports"],
  settings: ["Users", "Roles", "Facility", "Audit", "Backup"],
  help: ["Guide", "Contact", "FAQ"],
};

// Helpers
function createFolder(folderPath) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Created folder:", folderPath);
  }
}

function createComponent(folder, name) {
  const filePath = path.join(folder, `${name}.tsx`);
  const content = `import React from "react";

const ${name}: React.FC = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold">${name.replace(/([A-Z])/g, " $1").trim()}</h1>
    <p className="mt-2 text-gray-600">Placeholder for ${name} page.</p>
  </div>
);

export default ${name};
`;
  fs.writeFileSync(filePath, content, "utf8");
  console.log("Created component:", filePath);
}

// Generate folders & components
for (const section in menu) {
  const sectionPath = path.join(PAGES_PATH, section);
  createFolder(sectionPath);
  menu[section].forEach((page) => createComponent(sectionPath, page));
}

// Generate DashLayout.tsx
createFolder(LAYOUT_PATH);

const layoutFile = path.join(LAYOUT_PATH, "DashLayout.tsx");

let importStatements = `import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import Header from "./Header";
`;

let sidebarItems = "";

for (const section in menu) {
  sidebarItems += `
  {/* ${section.charAt(0).toUpperCase() + section.slice(1)} */}
  <li className="nk-menu-item">
    <button className="nk-menu-link w-full flex items-center justify-between" onClick={() => toggleSubMenu("${section}")}>
      <span className="flex items-center">
        <span className="nk-menu-icon"><em className="icon ni ni-folder"></em></span>
        <span className="nk-menu-text">${section.charAt(0).toUpperCase() + section.slice(1)}</span>
      </span>
      <span className="nk-menu-caret">{openSubMenus.${section} ? "▲" : "▼"}</span>
    </button>
    {openSubMenus.${section} && (
      <ul className="nk-menu-sub pl-6 mt-2">
        ${menu[section].map((page) => `<li className={\`nk-menu-item ${isActive("/dashboard/${section}/${page}") ? "active" : ""}\`}><Link to="/dashboard/${section}/${page}" className="nk-menu-link">${page.replace(/([A-Z])/g, " $1").trim()}</Link></li>`).join("\n        ")}
      </ul>
    )}
  </li>
  `;
}

const layoutContent = `${importStatements}

interface SubMenuState {
  [key: string]: boolean;
}

const DashLayout: React.FC = () => {
  const location = useLocation();
  const [openSubMenus, setOpenSubMenus] = useState<SubMenuState>({});

  const toggleSubMenu = (menu: string) => {
    setOpenSubMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="nk-app-root bg-lighter min-h-screen flex">
      <div className="nk-sidebar nk-sidebar-fixed is-light w-64 shrink-0 border-r border-gray-200" data-content="sidebarMenu">
        <div className="nk-sidebar-element nk-sidebar-head p-4">
          <div className="nk-sidebar-brand">
            <Link to="/" className="logo-link nk-sidebar-logo">
              <img className="logo-light logo-img" src="/assets/images/logo.png" alt="logo" />
              <img className="logo-dark logo-img" src="/assets/images/logo-dark.png" alt="logo-dark" />
              <img className="logo-small logo-img logo-img-small" src="/assets/images/logo.png" alt="logo-small" />
            </Link>
          </div>
        </div>

        <div className="nk-sidebar-element flex-1 overflow-y-auto">
          <ul className="nk-menu p-2">
            ${sidebarItems}
          </ul>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <Header />
        <main className="nk-content p-4 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashLayout;
`;

fs.writeFileSync(layoutFile, layoutContent, "utf8");
console.log("Created DashLayout.tsx successfully!");
