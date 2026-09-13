import React, { Suspense } from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import PageSkeleton from "../components/PageSkeleton";

const RootLayout = () => {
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

export default RootLayout;