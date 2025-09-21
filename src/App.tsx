import React from "react";
import { Routes, Route } from "react-router-dom";
import DashLayout from "./layout/DashLayout";

import HomeOverview from "./pages/Dashboard/HomeOverview";
import AnalyticsReports from "./pages/Dashboard/AnalyticsReports";
import AlertsNotifications from "./pages/Dashboard/AlertsNotifications";
import ResidentListProfile from "./pages/ResidentsManagement/ResidentListProfile";
import NewResidentAdmission from "./pages/ResidentsManagement/NewResidentAdmission";
import ResidentAssessment from "./pages/ResidentsManagement/ResidentAssessment";
import CarePlans from "./pages/ResidentsManagement/CarePlans";
import MedicalHistory from "./pages/ResidentsManagement/MedicalHistory";
import FamilyContactInfo from "./pages/ResidentsManagement/FamilyContactInfo";
import MedicationList from "./pages/MedicationManagement/MedicationList";
import Prescriptions from "./pages/MedicationManagement/Prescriptions";
import RefillRequests from "./pages/MedicationManagement/RefillRequests";
import EPrescribing from "./pages/MedicationManagement/EPrescribing";
import DrugInteractionsAlerts from "./pages/MedicationManagement/DrugInteractionsAlerts";
import VitalSignsMonitoring from "./pages/ClinicalSpecializedCare/VitalSignsMonitoring";
import LaboratoryResults from "./pages/ClinicalSpecializedCare/LaboratoryResults";
import TherapySessions from "./pages/ClinicalSpecializedCare/TherapySessions";
import ChiropracticSpecialtyTreatments from "./pages/ClinicalSpecializedCare/ChiropracticSpecialtyTreatments";
import VaccinationRecords from "./pages/ClinicalSpecializedCare/VaccinationRecords";
import IncidentReports from "./pages/ClinicalSpecializedCare/IncidentReports";
import MealPlans from "./pages/MealNutrition/MealPlans";
import DietaryRestrictions from "./pages/MealNutrition/DietaryRestrictions";
import NutritionLogs from "./pages/MealNutrition/NutritionLogs";
import MenuScheduling from "./pages/MealNutrition/MenuScheduling";
import ActivityCalendar from "./pages/EventsActivities/ActivityCalendar";
import Attendance from "./pages/EventsActivities/Attendance";
import EventPlanning from "./pages/EventsActivities/EventPlanning";
import ResidentParticipationReports from "./pages/EventsActivities/ResidentParticipationReports";
import StaffListRoles from "./pages/StaffAdministration/StaffListRoles";
import SchedulingShifts from "./pages/StaffAdministration/SchedulingShifts";
import PayrollHR from "./pages/StaffAdministration/PayrollHR";
import TrainingCertifications from "./pages/StaffAdministration/TrainingCertifications";
import AccessPermissions from "./pages/StaffAdministration/AccessPermissions";
import InvoicesPayments from "./pages/BillingFinance/InvoicesPayments";
import InsuranceClaims from "./pages/BillingFinance/InsuranceClaims";
import ExpenseTracking from "./pages/BillingFinance/ExpenseTracking";
import FinancialReports from "./pages/BillingFinance/FinancialReports";
import UserManagement from "./pages/SystemSettings/UserManagement";
import RolesPermissions from "./pages/SystemSettings/RolesPermissions";
import FacilitySettings from "./pages/SystemSettings/FacilitySettings";
import AuditLogs from "./pages/SystemSettings/AuditLogs";
import DataBackupRestore from "./pages/SystemSettings/DataBackupRestore";
import UserGuide from "./pages/HelpSupport/UserGuide";
import ContactSupport from "./pages/HelpSupport/ContactSupport";
import FAQ from "./pages/HelpSupport/FAQ";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashLayout />}>
        <Route path="dashboard/HomeOverview" element={<HomeOverview />} />
        <Route path="dashboard/AnalyticsReports" element={<AnalyticsReports />} />
        <Route path="dashboard/AlertsNotifications" element={<AlertsNotifications />} />
        <Route path="residentsmanagement/ResidentListProfile" element={<ResidentListProfile />} />
        <Route path="residentsmanagement/NewResidentAdmission" element={<NewResidentAdmission />} />
        <Route path="residentsmanagement/ResidentAssessment" element={<ResidentAssessment />} />
        <Route path="residentsmanagement/CarePlans" element={<CarePlans />} />
        <Route path="residentsmanagement/MedicalHistory" element={<MedicalHistory />} />
        <Route path="residentsmanagement/FamilyContactInfo" element={<FamilyContactInfo />} />
        <Route path="medicationmanagement/MedicationList" element={<MedicationList />} />
        <Route path="medicationmanagement/Prescriptions" element={<Prescriptions />} />
        <Route path="medicationmanagement/RefillRequests" element={<RefillRequests />} />
        <Route path="medicationmanagement/EPrescribing" element={<EPrescribing />} />
        <Route path="medicationmanagement/DrugInteractionsAlerts" element={<DrugInteractionsAlerts />} />
        <Route path="clinicalspecializedcare/VitalSignsMonitoring" element={<VitalSignsMonitoring />} />
        <Route path="clinicalspecializedcare/LaboratoryResults" element={<LaboratoryResults />} />
        <Route path="clinicalspecializedcare/TherapySessions" element={<TherapySessions />} />
        <Route path="clinicalspecializedcare/ChiropracticSpecialtyTreatments" element={<ChiropracticSpecialtyTreatments />} />
        <Route path="clinicalspecializedcare/VaccinationRecords" element={<VaccinationRecords />} />
        <Route path="clinicalspecializedcare/IncidentReports" element={<IncidentReports />} />
        <Route path="mealnutrition/MealPlans" element={<MealPlans />} />
        <Route path="mealnutrition/DietaryRestrictions" element={<DietaryRestrictions />} />
        <Route path="mealnutrition/NutritionLogs" element={<NutritionLogs />} />
        <Route path="mealnutrition/MenuScheduling" element={<MenuScheduling />} />
        <Route path="eventsactivities/ActivityCalendar" element={<ActivityCalendar />} />
        <Route path="eventsactivities/Attendance" element={<Attendance />} />
        <Route path="eventsactivities/EventPlanning" element={<EventPlanning />} />
        <Route path="eventsactivities/ResidentParticipationReports" element={<ResidentParticipationReports />} />
        <Route path="staffadministration/StaffListRoles" element={<StaffListRoles />} />
        <Route path="staffadministration/SchedulingShifts" element={<SchedulingShifts />} />
        <Route path="staffadministration/PayrollHR" element={<PayrollHR />} />
        <Route path="staffadministration/TrainingCertifications" element={<TrainingCertifications />} />
        <Route path="staffadministration/AccessPermissions" element={<AccessPermissions />} />
        <Route path="billingfinance/InvoicesPayments" element={<InvoicesPayments />} />
        <Route path="billingfinance/InsuranceClaims" element={<InsuranceClaims />} />
        <Route path="billingfinance/ExpenseTracking" element={<ExpenseTracking />} />
        <Route path="billingfinance/FinancialReports" element={<FinancialReports />} />
        <Route path="systemsettings/UserManagement" element={<UserManagement />} />
        <Route path="systemsettings/RolesPermissions" element={<RolesPermissions />} />
        <Route path="systemsettings/FacilitySettings" element={<FacilitySettings />} />
        <Route path="systemsettings/AuditLogs" element={<AuditLogs />} />
        <Route path="systemsettings/DataBackupRestore" element={<DataBackupRestore />} />
        <Route path="helpsupport/UserGuide" element={<UserGuide />} />
        <Route path="helpsupport/ContactSupport" element={<ContactSupport />} />
        <Route path="helpsupport/FAQ" element={<FAQ />} />
      </Route>
      <Route path="*" element={<h1 className="text-center mt-20 text-red-600">404 - Page Not Found</h1>} />
    </Routes>
  );
};

export default App;