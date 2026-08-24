import React, { Suspense } from "react";
import { RouterProvider } from "react-router-dom";

import router from "./router/Router";
import PageSkeleton from "./components/PageSkeleton";

const App = () => {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;