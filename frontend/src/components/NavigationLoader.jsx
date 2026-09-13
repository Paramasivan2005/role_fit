import React, { useEffect, useRef } from "react";
import LoadingBar from "react-top-loading-bar";

import { useNavigationProgress } from "../context/NavigationProgressContext";

const NavigationLoader = () => {
  const loadingBarRef = useRef(null);

  const { isNavigating } = useNavigationProgress();

  useEffect(() => {
    if (isNavigating) {
      loadingBarRef.current?.continuousStart();
    } else {
      loadingBarRef.current?.complete();
    }
  }, [isNavigating]);

  return (
    <LoadingBar
      ref={loadingBarRef}
      height={3}
      color="#2563eb"
      shadow
    />
  );
};

export default NavigationLoader;