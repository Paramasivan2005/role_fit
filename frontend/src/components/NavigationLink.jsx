import React from "react";
import {
  Link,
  useLocation,
  useResolvedPath,
} from "react-router-dom";

import {
  useNavigationProgress,
} from "../context/NavigationProgressContext";

const NavigationLink = ({ children, onClick, to, ...props }) => {
  const location = useLocation();
  const resolvedPath = useResolvedPath(to);

  const { isNavigating, startNavigation } =
    useNavigationProgress();

  const handleClick = (event) => {
    const isSamePage =
      resolvedPath.pathname === location.pathname &&
      resolvedPath.search === location.search &&
      resolvedPath.hash === location.hash;

    // Same page → don't start loading
    if (isSamePage) {
      onClick?.(event);
      return;
    }

    // Already navigating → prevent double click
    if (isNavigating) {
      event.preventDefault();
      return;
    }

    // Normal navigation
    if (
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      startNavigation();
    }

    onClick?.(event);
  };

  return (
    <Link
      to={to}
      {...props}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
};

export default NavigationLink;