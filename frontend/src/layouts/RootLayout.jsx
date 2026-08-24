import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import NavigationLoader from "../components/NavigationLoader";

const RootLayout = () => {
  return (
    <div>
      <NavigationLoader />
      <Navbar />
      <Outlet />
    </div>
  );
};

export default RootLayout;
