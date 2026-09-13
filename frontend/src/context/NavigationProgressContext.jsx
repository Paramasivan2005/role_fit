import React, { createContext, useContext, useState } from "react";

const NavigationProgressContext = createContext(null);

export const NavigationProgressProvider = ({ children }) => {
  const [isNavigating, setIsNavigating] = useState(false);

  const startNavigation = () => {
    setIsNavigating(true);
  };

  const finishNavigation = () => {
    setIsNavigating(false);
  };

  return (
    <NavigationProgressContext.Provider
      value={{
        isNavigating,
        startNavigation,
        finishNavigation,
      }}
    >
      {children}
    </NavigationProgressContext.Provider>
  );
};

export const useNavigationProgress = () => {
  const context = useContext(NavigationProgressContext);

  if (!context) {
    throw new Error(
      "useNavigationProgress must be used inside NavigationProgressProvider",
    );
  }

  return context;
};