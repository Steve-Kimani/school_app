import React from "react";
import { Outlet, Link } from "react-router-dom";

const DashLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-100 p-4">
        <h2 className="font-bold text-lg mb-4">Dashboard Menu</h2>
        <ul>
          <li className="mb-2"><strong>dashboard</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/dashboard/HomeOverview">Home Overview</Link></li>
<li><Link to="/dashboard/dashboard/AnalyticsReports">Analytics Reports</Link></li>
<li><Link to="/dashboard/dashboard/AlertsNotifications">Alerts Notifications</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>residentsManagement</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/residentsManagement/ResidentListProfile">Resident List Profile</Link></li>
<li><Link to="/dashboard/residentsManagement/NewResidentAdmission">New Resident Admission</Link></li>
<li><Link to="/dashboard/residentsManagement/ResidentAssessment">Resident Assessment</Link></li>
<li><Link to="/dashboard/residentsManagement/CarePlans">Care Plans</Link></li>
<li><Link to="/dashboard/residentsManagement/MedicalHistory">Medical History</Link></li>
<li><Link to="/dashboard/residentsManagement/FamilyContactInfo">Family Contact Info</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>medicationManagement</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/medicationManagement/MedicationList">Medication List</Link></li>
<li><Link to="/dashboard/medicationManagement/Prescriptions">Prescriptions</Link></li>
<li><Link to="/dashboard/medicationManagement/RefillRequests">Refill Requests</Link></li>
<li><Link to="/dashboard/medicationManagement/EPrescribing">E Prescribing</Link></li>
<li><Link to="/dashboard/medicationManagement/DrugInteractionsAlerts">Drug Interactions Alerts</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>clinicalCare</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/clinicalCare/VitalSignsMonitoring">Vital Signs Monitoring</Link></li>
<li><Link to="/dashboard/clinicalCare/LaboratoryResults">Laboratory Results</Link></li>
<li><Link to="/dashboard/clinicalCare/TherapySessions">Therapy Sessions</Link></li>
<li><Link to="/dashboard/clinicalCare/ChiropracticSpecialtyTreatments">Chiropractic Specialty Treatments</Link></li>
<li><Link to="/dashboard/clinicalCare/VaccinationRecords">Vaccination Records</Link></li>
<li><Link to="/dashboard/clinicalCare/IncidentReports">Incident Reports</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>mealNutrition</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/mealNutrition/MealPlans">Meal Plans</Link></li>
<li><Link to="/dashboard/mealNutrition/DietaryRestrictions">Dietary Restrictions</Link></li>
<li><Link to="/dashboard/mealNutrition/NutritionLogs">Nutrition Logs</Link></li>
<li><Link to="/dashboard/mealNutrition/MenuScheduling">Menu Scheduling</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>eventsActivities</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/eventsActivities/ActivityCalendar">Activity Calendar</Link></li>
<li><Link to="/dashboard/eventsActivities/Attendance">Attendance</Link></li>
<li><Link to="/dashboard/eventsActivities/EventPlanning">Event Planning</Link></li>
<li><Link to="/dashboard/eventsActivities/ResidentParticipationReports">Resident Participation Reports</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>staffAdmin</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/staffAdmin/StaffListRoles">Staff List Roles</Link></li>
<li><Link to="/dashboard/staffAdmin/SchedulingShifts">Scheduling Shifts</Link></li>
<li><Link to="/dashboard/staffAdmin/PayrollHR">Payroll H R</Link></li>
<li><Link to="/dashboard/staffAdmin/TrainingCertifications">Training Certifications</Link></li>
<li><Link to="/dashboard/staffAdmin/AccessPermissions">Access Permissions</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>billingFinance</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/billingFinance/InvoicesPayments">Invoices Payments</Link></li>
<li><Link to="/dashboard/billingFinance/InsuranceClaims">Insurance Claims</Link></li>
<li><Link to="/dashboard/billingFinance/ExpenseTracking">Expense Tracking</Link></li>
<li><Link to="/dashboard/billingFinance/FinancialReports">Financial Reports</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>systemSettings</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/systemSettings/UserManagement">User Management</Link></li>
<li><Link to="/dashboard/systemSettings/RolesPermissions">Roles Permissions</Link></li>
<li><Link to="/dashboard/systemSettings/FacilitySettings">Facility Settings</Link></li>
<li><Link to="/dashboard/systemSettings/AuditLogs">Audit Logs</Link></li>
<li><Link to="/dashboard/systemSettings/DataBackupRestore">Data Backup Restore</Link></li>
            </ul>
          </li>
<li className="mb-2"><strong>helpSupport</strong>
            <ul className="ml-4">
              <li><Link to="/dashboard/helpSupport/UserGuide">User Guide</Link></li>
<li><Link to="/dashboard/helpSupport/ContactSupport">Contact Support</Link></li>
<li><Link to="/dashboard/helpSupport/FAQ">F A Q</Link></li>
            </ul>
          </li>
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
