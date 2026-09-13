import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbars/Navbar";
import PageSkeleton from "../components/SkeletonPage/PageSkeleton";

const AuthLayout = () => {
  return (
    <div>
      <Navbar />

      <main className="pt-18">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};

export default AuthLayout;
