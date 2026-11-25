import { lazy } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import RootLayout from "../layouts/RootLayout";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import AuthLayout from "../layouts/AuthLayout";
import TermsAndConditions from "../pages/LegalPages/Terms&Conditions";
import PrivacyPolicy from "../pages/LegalPages/Privacy_Policy";
import Dashboard from "../pages/ProtectedPages/Dashboard";
import NavigationLayout from "../layouts/NavigationLayout";
import CookiePolicy from "../pages/LegalPages/CookiePolicy";
import ContactUs from "../pages/LegalPages/ContactUs";
import Templates from "../pages/Templates/Templates";
import LegalPagesLayout from "../layouts/LegalPagesLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Features from "../pages/Features";
import VerifyOTP from "../pages/AuthPages/Verify-otp";
import ResetPassword from "../pages/AuthPages/ResetPassword";
import MyResumes from "../pages/ProtectedPages/MyResumes";
import MyProfile from "../pages/ProtectedPages/Profile";
import Settings from "../pages/ProtectedPages/Settings";
import AIAnalyzer from "../pages/ProtectedPages/AiAnalyzer";
import AnalyzeJob from "../pages/ProtectedPages/AnalyzeJob";
import CoverLetter from "../pages/ProtectedPages/CoverLetter";
import ResumeEditorPage from "../features/pages/ResumeEditorPage"
const ForgotPassword = lazy(() => import("../pages/AuthPages/ForgetPassword"));

const LandingPage = lazy(() => import("../pages/LandingPage"));
const Login = lazy(() => import("../pages/AuthPages/Login"));
const Signup = lazy(() => import("../pages/AuthPages/Signup"));

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<NavigationLayout />}>
      {/* Landing page Layout */}
      <Route element={<RootLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="templates" element={<Templates />} />
        <Route path="features" element={<Features />} />
      </Route>

      {/* Auth layout */}
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="verify-otp" element={<VerifyOTP />} />
        <Route path="reset-password" element={<ResetPassword />} />
      </Route>

      {/* Legalpages Layout */}
      <Route element={<LegalPagesLayout />}>
        <Route path="term-conditions" element={<TermsAndConditions />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="cookie-policy" element={<CookiePolicy />} />
        <Route path="contact-us" element={<ContactUs />} />
      </Route>

      {/* Dashboard layout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="resumes" element={<MyResumes />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="ai-analyzer" element={<AIAnalyzer />} />
          <Route path="analyze-job" element={<AnalyzeJob />} />
          <Route path="cover-letter" element={<CoverLetter />} />
          <Route path="resume-builder" element={<ResumeEditorPage />} />
          <Route path="resume-builder/:templateId" element={<ResumeEditorPage />}/>
        </Route>
      </Route>
    </Route>,
  ),
);

export default router;
