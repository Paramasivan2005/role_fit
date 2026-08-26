import { lazy } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";
import TermsAndConditions from "../pages/Terms&Conditions";
import PrivacyPolicy from "../pages/Privacy_Policy";
const ForgotPassword = lazy(() => import("../pages/ForgetPassword"));

const LandingPage = lazy(() => import("../pages/LandingPage"));
const Login = lazy(() => import("../pages/Login"));
const Signup = lazy(() => import("../pages/Signup"));

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/">
      {/* Public Pages */}
      <Route element={<RootLayout />}>
        <Route index element={<LandingPage />} />
      </Route>

      {/* Auth Pages */}
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="term-conditions" element={<TermsAndConditions />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />}/>
      </Route>
    </Route>,
  ),
);

export default router;
