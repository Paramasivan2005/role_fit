import React, { Suspense } from "react";
import Navbar from "../components/Navbars/Navbar";
import { Outlet } from "react-router-dom";
import PageSkeleton from "../components/SkeletonPage/PageSkeleton";

const RootLayout = () => {
  return (
    <div>
      <main className="pt-18">
        <Suspense fallback={<PageSkeleton />}>
          <Navbar />
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};

export default RootLayout;
