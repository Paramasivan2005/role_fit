import React from "react";
import PageSkeleton from "../SkeletonPage/PageSkeleton";
import { useNavigationProgress } from "../../context/NavigationProgressContext";

const NavigationSkeleton = () => {
  const { isNavigating } = useNavigationProgress();

  if (!isNavigating) {
    return null;
  }

  return (
    <div className="fixed top-18 left-0 right-0 bottom-0 z-40 bg-slate-50">
      <PageSkeleton />
    </div>
  );
};

export default NavigationSkeleton;
