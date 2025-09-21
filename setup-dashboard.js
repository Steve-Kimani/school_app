const fs = require("fs");
const path = require("path");

// Base paths
const SRC = path.join(__dirname, "src");
const PAGES = path.join(SRC, "pages");
const DASH_PAGES = path.join(PAGES, "dashboard");
const LAYOUT = path.join(SRC, "layout");
const COMPONENTS = path.join(SRC, "components");

// Menu structure
const menu = {
  dashboard: ["HomeOverview", "AnalyticsReports", "AlertsNotifications"],
  residentsManagement: ["ResidentListProfile", "NewResidentAdmission", "ResidentAssessment", "CarePlans", "MedicalHistory", "FamilyContactInfo"],
  medicationManagement: ["MedicationList", "Prescriptions", "RefillRequests", "EPrescribing", "DrugInteractionsAlerts"],
  clinicalCare: ["VitalSignsMonitoring", "LaboratoryResults", "TherapySessions", "ChiropracticSpecialtyTreatments", "VaccinationRecords", "IncidentReports"],
  mealNutrition: ["MealPlans", "DietaryRestrictions", "NutritionLogs", "MenuScheduling"],
  eventsActivities: ["ActivityCalendar", "Attendance", "EventPlanning", "ResidentParticipationReports"],
  staffAdmin: ["StaffListRoles", "SchedulingShifts", "PayrollHR", "TrainingCertifications", "AccessPermissions"],
  billingFinance: ["InvoicesPayments", "InsuranceClaims", "ExpenseTracking", "FinancialReports"],
  systemSettings: ["UserManagement", "RolesPermissions", "FacilitySettings", "AuditLogs", "DataBackupRestore"],
  helpSupport: ["UserGuide", "ContactSupport", "FAQ"]
};

// Helper to create folder
function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

// Create folder structure & placeholders
ensureDir(DASH_PAGES);
for (const section in menu) {
  const sectionPath = path.join(DASH_PAGES, section);
  ensureDir(sectionPath);
  menu[section].forEach(page => {
    const pageFile = path.join(sectionPath, `${page}.tsx`);
    if (!fs.existsSync(pageFile)) {
      fs.writeFileSync(pageFile, `import React from "react";

const ${page}: React.FC = () => {
  return <div className="p-4"><h1>${page.replace(/([A-Z])/g, " $1").trim()}</h1></div>;
};

export default ${page};
`);
    }
  });
}

// Create layout folder & DashLayout.tsx
ensureDir(LAYOUT);
const dashLayoutPath = path.join(LAYOUT, "DashLayout.tsx");
fs.writeFileSync(dashLayoutPath, `import React from "react";
import { Outlet, Link } from "react-router-dom";

const DashLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-100 p-4">
        <h2 className="font-bold text-lg mb-4">Dashboard Menu</h2>
        <ul>
          ${Object.keys(menu).map(section => `<li className="mb-2"><strong>${section}</strong>
            <ul className="ml-4">
              ${menu[section].map(page => `<li><Link to="/dashboard/${section}/${page}">${page.replace(/([A-Z])/g, " $1").trim()}</Link></li>`).join("\n")}
            </ul>
          </li>`).join("\n")}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default DashLayout;
`);

// Create App.tsx
const appFile = path.join(SRC, "App.tsx");
let imports = `import React from "react";
import { Routes, Route } from "react-router-dom";
import DashLayout from "./layout/DashLayout";
`;
let routeLines = "";
for (const section in menu) {
  menu[section].forEach(page => {
    imports += `import ${page} from "./pages/dashboard/${section}/${page}";\n`;
    routeLines += `        <Route path="${section}/${page}" element={<${page} />} />\n`;
  });
}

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

fs.writeFileSync(appFile, appContent);

console.log("✅ Dashboard folder structure, placeholders, DashLayout, and App.tsx routes generated successfully!");
