// generateDashboardStructure.js
const fs = require("fs");
const path = require("path");

// Base directories
const srcDir = path.join(__dirname, "src");
const pagesDir = path.join(srcDir, "pages");

// Dashboard menu structure
const menu = {
  Dashboard: ["HomeOverview", "AnalyticsReports", "AlertsNotifications"],
  "ResidentsManagement": ["ResidentListProfile", "NewResidentAdmission", "ResidentAssessment", "CarePlans", "MedicalHistory", "FamilyContactInfo"],
  "MedicationManagement": ["MedicationList", "Prescriptions", "RefillRequests", "EPrescribing", "DrugInteractionsAlerts"],
  "ClinicalSpecializedCare": ["VitalSignsMonitoring", "LaboratoryResults", "TherapySessions", "ChiropracticSpecialtyTreatments", "VaccinationRecords", "IncidentReports"],
  "MealNutrition": ["MealPlans", "DietaryRestrictions", "NutritionLogs", "MenuScheduling"],
  "EventsActivities": ["ActivityCalendar", "Attendance", "EventPlanning", "ResidentParticipationReports"],
  "StaffAdministration": ["StaffListRoles", "SchedulingShifts", "PayrollHR", "TrainingCertifications", "AccessPermissions"],
  "BillingFinance": ["InvoicesPayments", "InsuranceClaims", "ExpenseTracking", "FinancialReports"],
  "SystemSettings": ["UserManagement", "RolesPermissions", "FacilitySettings", "AuditLogs", "DataBackupRestore"],
  "HelpSupport": ["UserGuide", "ContactSupport", "FAQ"]
};

// Function to create folders and placeholder files
function createPages() {
  if (!fs.existsSync(pagesDir)) fs.mkdirSync(pagesDir, { recursive: true });

  Object.keys(menu).forEach((section) => {
    const sectionDir = path.join(pagesDir, section);
    if (!fs.existsSync(sectionDir)) fs.mkdirSync(sectionDir);

    menu[section].forEach((page) => {
      const pageFile = path.join(sectionDir, `${page}.tsx`);
      if (!fs.existsSync(pageFile)) {
        const content = `
import React from "react";

const ${page}: React.FC = () => {
  return (
    <div>
      <h1>${page.replace(/([A-Z])/g, " $1").trim()}</h1>
      <p>Placeholder content for ${page.replace(/([A-Z])/g, " $1").trim()}</p>
    </div>
  );
};

export default ${page};
        `.trim();

        fs.writeFileSync(pageFile, content);
        console.log(`Created: ${pageFile}`);
      }
    });
  });
}

// Function to generate App.tsx routes
function generateAppRoutes() {
  const importLines = [];
  const routeLines = [];

  Object.keys(menu).forEach((section) => {
    menu[section].forEach((page) => {
      const importName = page;
      const importPath = `./pages/${section}/${page}`;
      importLines.push(`import ${importName} from "${importPath}";`);
      routeLines.push(
        `<Route path="${section.toLowerCase()}/${page}" element={<${importName} />} />`
      );
    });
  });

  const appContent = `
import React from "react";
import { Routes, Route } from "react-router-dom";
import DashLayout from "./layout/DashLayout";

${importLines.join("\n")}

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashLayout />}>
        ${routeLines.join("\n        ")}
      </Route>
      <Route path="*" element={<h1 className="text-center mt-20 text-red-600">404 - Page Not Found</h1>} />
    </Routes>
  );
};

export default App;
  `.trim();

  fs.writeFileSync(path.join(srcDir, "App.tsx"), appContent);
  console.log("Generated src/App.tsx with dashboard routes!");
}

// Run the functions
createPages();
generateAppRoutes();
