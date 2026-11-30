import { FluentProvider } from "@fluentui/react-components"
import { useEffect } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { AppShell } from "./components/layout/AppShell"
import { AuthGate, RequireSignedIn } from "./components/auth/AuthGate"
import LandingPage from "./pages/public/LandingPage"
import AuthPage from "./pages/public/AuthPage"
import ForgotPasswordPage from "./pages/public/ForgotPasswordPage"
import SetupWizard from "./pages/account/SetupWizard"
import ProfilePage from "./pages/account/ProfilePage"
import SettingsPage from "./pages/account/SettingsPage"
import SubscribePage from "./pages/account/SubscribePage"
import { InvitePage, WaitlistPage } from "./pages/account/OwnerPages"
import { ThemeProvider, useThemeContext } from "./hooks/ThemeContext"
import { tmhlDarkTheme, tmhlHighContrastTheme, tmhlLightTheme } from "./theme/fluentTheme"
import { Dashboard } from "./pages/Dashboard"
import { NotFound } from "./pages/NotFound"
import { SearchPage } from "./pages/SearchPage"
import { NavigatorPage } from "./pages/NavigatorPage"
import { BookmarksPage } from "./pages/BookmarksPage"
import { DeadlinesPage } from "./pages/DeadlinesPage"
import { LearnPage } from "./pages/LearnPage"
import { StatutesPage } from "./pages/StatutesPage"
import { PatientRightsPage } from "./pages/PatientRightsPage"
import { AttorneyHubPage } from "./pages/attorney/AttorneyHubPage"
import { RepresentationPage } from "./pages/attorney/RepresentationPage"
import { PatientIdPage } from "./pages/attorney/PatientIdPage"
import { HipaaPage } from "./pages/attorney/HipaaPage"
import { RecordsPage } from "./pages/attorney/RecordsPage"
import { AttorneyRightsPage } from "./pages/attorney/AttorneyRightsPage"
import { UnknownPatientIdPage } from "./pages/attorney/scenarios/UnknownPatientIdPage"
import { UnknownCauseNumberPage } from "./pages/attorney/scenarios/UnknownCauseNumberPage"
import { AppointedCounselPage } from "./pages/attorney/scenarios/AppointedCounselPage"
import { HospitalHipaaPage } from "./pages/attorney/scenarios/HospitalHipaaPage"
import { PatientCannotSignPage } from "./pages/attorney/scenarios/PatientCannotSignPage"
import { UnableToCommunicatePage } from "./pages/attorney/scenarios/UnableToCommunicatePage"
import HarrisHubPage from "./pages/harris/HarrisHubPage"
import HarrisCourtsPage from "./pages/harris/HarrisCourtsPage"
import HarrisHCPCPage from "./pages/harris/HarrisHCPCPage"
import HarrisWarrantsPage from "./pages/harris/HarrisWarrantsPage"
import HarrisHearingsPage from "./pages/harris/HarrisHearingsPage"
import HarrisContactsPage from "./pages/harris/HarrisContactsPage"
import HarrisHospitalsPage from "./pages/harris/HarrisHospitalsPage"
import DallasHubPage from "./pages/dallas/DallasHubPage"
import DallasCourtsPage from "./pages/dallas/DallasCourtsPage"
import DallasCrisisPage from "./pages/dallas/DallasCrisisPage"
import DallasSETPage from "./pages/dallas/DallasSETPage"
import DallasDiversionPage from "./pages/dallas/DallasDiversionPage"
import DallasContactsPage from "./pages/dallas/DallasContactsPage"
import DallasProceduresPage from "./pages/dallas/DallasProceduresPage"
import AssistantPage from "./pages/assistant/AssistantPage"
import DocumentCenterPage from "./pages/documents/DocumentCenterPage"
import DocumentViewerPage from "./pages/documents/DocumentViewerPage"
import StatewideHubPage from "./pages/statewide/StatewideHubPage"
import CountyDirectoryPage from "./pages/statewide/CountyDirectoryPage"
import TarrantPage from "./pages/statewide/TarrantPage"
import CriminalMHHubPage from "./pages/criminal/CriminalMHHubPage"
import CompetencyPage from "./pages/criminal/CompetencyPage"
import InsanityPage from "./pages/criminal/InsanityPage"
import CriminalBondsPage from "./pages/criminal/CriminalBondsPage"
import CriminalMedicationPage from "./pages/criminal/CriminalMedicationPage"
import DiversionPage from "./pages/criminal/DiversionPage"
import CriminalAssessmentPage from "./pages/criminal/CriminalAssessmentPage"
import { CivilHubPage } from "./pages/civil/CivilHubPage"
import { VoluntaryAdmissionPage } from "./pages/civil/VoluntaryAdmissionPage"
import { EmergencyDetentionPage } from "./pages/civil/EmergencyDetentionPage"
import { InvoluntaryCommitmentPage } from "./pages/civil/InvoluntaryCommitmentPage"
import { WarrantsPage } from "./pages/civil/WarrantsPage"
import { OPCPage } from "./pages/civil/OPCPage"
import { HearingsPage } from "./pages/civil/HearingsPage"
import { MedicationPage } from "./pages/civil/MedicationPage"
import { DischargeReleasePage } from "./pages/civil/DischargeReleasePage"
import { ExtendedServicesPage } from "./pages/civil/ExtendedServicesPage"

function ThemedApp() {
  const { themeMode } = useThemeContext()

  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches

  const resolved =
    themeMode === "system" ? (prefersDark ? "dark" : "light") : themeMode

  useEffect(() => {
    document.documentElement.dataset.theme = resolved
  }, [resolved])

  const theme =
    resolved === "dark"
      ? tmhlDarkTheme
      : resolved === "high-contrast"
        ? tmhlHighContrastTheme
        : tmhlLightTheme

  return (
    <FluentProvider theme={theme} style={{ height: "100%" }}>
      <BrowserRouter>
        <Routes>
          <Route path="signin" element={<AuthPage mode="signIn" />} />
          <Route path="signup" element={<AuthPage mode="signUp" />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route
            path="subscribe"
            element={
              <RequireSignedIn>
                <SubscribePage />
              </RequireSignedIn>
            }
          />
          <Route
            path="welcome"
            element={
              <RequireSignedIn>
                <SetupWizard />
              </RequireSignedIn>
            }
          />
          <Route
            path="/"
            element={
              <AuthGate landing={<LandingPage />}>
                <AppShell />
              </AuthGate>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="navigator" element={<NavigatorPage />} />
            <Route path="bookmarks" element={<BookmarksPage />} />
            <Route path="deadlines" element={<DeadlinesPage />} />
            <Route path="learn" element={<LearnPage />} />
            {/* Civil mental health */}
            <Route path="civil" element={<CivilHubPage />} />
            <Route path="civil/voluntary-admission" element={<VoluntaryAdmissionPage />} />
            <Route path="civil/involuntary-commitment" element={<InvoluntaryCommitmentPage />} />
            <Route path="civil/emergency-detention" element={<EmergencyDetentionPage />} />
            <Route path="civil/warrants" element={<WarrantsPage />} />
            <Route path="civil/opc" element={<OPCPage />} />
            <Route path="civil/hearings" element={<HearingsPage />} />
            <Route path="civil/medication" element={<MedicationPage />} />
            <Route path="civil/discharge" element={<DischargeReleasePage />} />
            <Route path="civil/extended" element={<ExtendedServicesPage />} />
            {/* Attorney access */}
            <Route path="attorney" element={<AttorneyHubPage />} />
            <Route path="attorney/unknown-patient-id" element={<UnknownPatientIdPage />} />
            <Route path="attorney/unknown-cause-number" element={<UnknownCauseNumberPage />} />
            <Route path="attorney/appointed-counsel-assigned" element={<AppointedCounselPage />} />
            <Route path="attorney/hospital-cites-hipaa" element={<HospitalHipaaPage />} />
            <Route path="attorney/patient-cannot-sign" element={<PatientCannotSignPage />} />
            <Route path="attorney/unable-to-communicate" element={<UnableToCommunicatePage />} />
            <Route path="attorney/representation" element={<RepresentationPage />} />
            <Route path="attorney/patient-id" element={<PatientIdPage />} />
            <Route path="attorney/hipaa" element={<HipaaPage />} />
            <Route path="attorney/records" element={<RecordsPage />} />
            <Route path="attorney/rights" element={<AttorneyRightsPage />} />
            <Route path="representation" element={<RepresentationPage />} />
            <Route path="records" element={<RecordsPage />} />
            <Route path="programs" element={<Navigate to="/statewide" replace />} />
            <Route path="diversion" element={<Navigate to="/criminal/diversion" replace />} />
            <Route path="rights" element={<PatientRightsPage />} />
            {/* Criminal Mental Health */}
            <Route path="criminal" element={<CriminalMHHubPage />} />
            {/* Dallas County */}
            <Route path="dallas" element={<DallasHubPage />} />
            <Route path="dallas/courts" element={<DallasCourtsPage />} />
            <Route path="dallas/crisis" element={<DallasCrisisPage />} />
            <Route path="dallas/set" element={<DallasSETPage />} />
            <Route path="dallas/diversion" element={<DallasDiversionPage />} />
            <Route path="dallas/contacts" element={<DallasContactsPage />} />
            <Route path="dallas/procedures" element={<DallasProceduresPage />} />
            {/* Harris County */}
            <Route path="harris" element={<HarrisHubPage />} />
            <Route path="harris/courts" element={<HarrisCourtsPage />} />
            <Route path="harris/hcpc" element={<HarrisHCPCPage />} />
            <Route path="harris/warrants" element={<HarrisWarrantsPage />} />
            <Route path="harris/hearings" element={<HarrisHearingsPage />} />
            <Route path="harris/contacts" element={<HarrisContactsPage />} />
            <Route path="harris/hospitals" element={<HarrisHospitalsPage />} />
            {/* Statewide */}
            <Route path="statewide" element={<StatewideHubPage />} />
            <Route path="statewide/counties" element={<CountyDirectoryPage />} />
            <Route path="statewide/tarrant" element={<TarrantPage />} />
            {/* Criminal sub-pages */}
            <Route path="criminal/assessment" element={<CriminalAssessmentPage />} />
            <Route path="criminal/competency" element={<CompetencyPage />} />
            <Route path="criminal/insanity" element={<InsanityPage />} />
            <Route path="criminal/diversion" element={<DiversionPage />} />
            <Route path="criminal/bonds" element={<CriminalBondsPage />} />
            <Route path="criminal/medication" element={<CriminalMedicationPage />} />
            {/* Resources */}
            <Route path="statutes" element={<StatutesPage />} />
            <Route path="directory" element={<Navigate to="/statewide/counties" replace />} />
            <Route path="documents" element={<DocumentCenterPage />} />
            <Route path="documents/:docId" element={<DocumentViewerPage />} />
            <Route path="assistant" element={<AssistantPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="invite" element={<InvitePage />} />
            <Route path="waitlist" element={<WaitlistPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FluentProvider>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  )
}
