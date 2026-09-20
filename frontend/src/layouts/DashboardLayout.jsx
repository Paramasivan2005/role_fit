import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";

import AuthSidebar from "../components/Navbars/AuthSidebar";
import MobileBottomNav from "../components/Navbars/MobileBottomNav";
import ProfileNotify from "../components/NotificationComponent/ProfileNotify";
import PageSkeleton from "../components/SkeletonPage/PageSkeleton";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen">
      {/* Desktop Sidebar */}
      <AuthSidebar />

      {/* Fixed Top Navbar */}
      <ProfileNotify />

      {/* Main Content */}
      <main className="pt-17.5 pb-20 lg:pb-0">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
};

export default DashboardLayout;