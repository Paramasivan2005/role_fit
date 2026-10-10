import React from "react";
import { NavLink } from "react-router-dom";
import { useNavigationProgress } from "../../context/NavigationProgressContext";

const NavigationLink = ({ children, onClick, ...props }) => {
  const { startNavigation } = useNavigationProgress();

  const handleClick = (event) => {
    // Only start navigation for normal left-click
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
    <NavLink {...props} onClick={handleClick}>
      {children}
    </NavLink>
  );
};

export default NavigationLink;