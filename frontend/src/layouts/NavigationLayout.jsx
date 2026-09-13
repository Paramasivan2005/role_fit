import React from "react";
import { Outlet } from "react-router-dom";

import NavigationLoader from "../components/NavigationComponents/NavigationLoader";
import NavigationWatcher from "../components/NavigationComponents/NavigationWatcher";
import NavigationSkeleton from "../components/NavigationComponents/NavigationSkeleton";

import { NavigationProgressProvider } from "../context/NavigationProgressContext";

const NavigationLayout = () => {
  return (
    <NavigationProgressProvider>
      <NavigationLoader />
      <NavigationWatcher />
      <NavigationSkeleton />

      <Outlet />
    </NavigationProgressProvider>
  );
};

export default NavigationLayout;
