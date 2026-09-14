import { lazy } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";
import TermsAndConditions from "../pages/LegalPages/Terms&Conditions";
import PrivacyPolicy from "../pages/LegalPages/Privacy_Policy";
import Dashboard from "../pages/Dashboard";
import NavigationLayout from "../layouts/NavigationLayout";
import CookiePolicy from "../pages/LegalPages/CookiePolicy";
import ContactUs from "../pages/LegalPages/ContactUs";
import LegalPagesLayout from "../layouts/LegalPagesLayout";
import DashboardLayout from "../layouts/DashboardLayout";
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
      </Route>

      {/* Auth layout */}
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* Legalpages Layout */}
      <Route element={<LegalPagesLayout />}>
        <Route path="term-conditions" element={<TermsAndConditions />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="cookie-policy" element={<CookiePolicy />} />
        <Route path="contact-us" element={<ContactUs />} />
      </Route>

      {/* Dashboard layout */}
      <Route element={<DashboardLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
      </Route>
    </Route>,
  ),
);

export default router;
