import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import { useNavigationProgress } from "../context/NavigationProgressContext";

const NavigationWatcher = () => {
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  const { isNavigating, finishNavigation } =
    useNavigationProgress();

  useEffect(() => {
    if (
      isNavigating &&
      previousPath.current !== location.pathname
    ) {
      previousPath.current = location.pathname;

      const timer = setTimeout(() => {
        finishNavigation();
      }, 400);

      return () => clearTimeout(timer);
    }

    previousPath.current = location.pathname;
  }, [location.pathname, isNavigating, finishNavigation]);

  return null;
};

export default NavigationWatcher;