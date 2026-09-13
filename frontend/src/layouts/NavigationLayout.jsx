import React from "react";
import { Outlet } from "react-router-dom";

import NavigationLoader from "../components/NavigationLoader";
import NavigationWatcher from "../components/NavigationWatcher";
import NavigationSkeleton from "../components/NavigationSkeleton";

import {
  NavigationProgressProvider,
} from "../context/NavigationProgressContext";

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