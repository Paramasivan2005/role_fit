import React, { useEffect, useRef } from "react";
import { useNavigation } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const NavigationLoader = () => {
  const navigation = useNavigation();
  const loadingBarRef = useRef(null);

  useEffect(() => {
    let timer;

    if (navigation.state === "loading") {
      loadingBarRef.current?.continuousStart();
    } else {
      timer = setTimeout(() => {
        loadingBarRef.current?.complete();
      }, 300);
    }

    return () => clearTimeout(timer);
  }, [navigation.state]);

  return (
    <LoadingBar
      ref={loadingBarRef}
      height={3}
      color="#2563eb"
      shadow={true}
    />
  );
};

export default NavigationLoader;