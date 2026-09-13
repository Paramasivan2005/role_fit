import React from "react";

const PageSkeleton = () => {
  return (
    <div className="min-h-screen bg-slate-50 animate-pulse">
      {/* Navbar Skeleton */}
      {/* <div className="h-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          <div className="h-7 w-24 bg-slate-200 rounded-md" />

          <div className="hidden md:flex items-center gap-6">
            <div className="h-4 w-16 bg-slate-200 rounded" />
            <div className="h-4 w-20 bg-slate-200 rounded" />
            <div className="h-4 w-16 bg-slate-200 rounded" />
            <div className="h-9 w-20 bg-slate-200 rounded-lg" />
          </div>

          <div className="md:hidden h-8 w-8 bg-slate-200 rounded-md" />
        </div>
      </div> */}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="max-w-3xl mx-auto text-center">
          
          <div className="h-10 sm:h-12 w-3/4 mx-auto bg-slate-200 rounded-lg" />

          <div className="h-10 sm:h-12 w-1/2 mx-auto mt-3 bg-slate-200 rounded-lg" />

          <div className="h-4 w-2/3 mx-auto mt-6 bg-slate-200 rounded" />

          <div className="h-4 w-1/2 mx-auto mt-3 bg-slate-200 rounded" />

          <div className="h-12 w-36 mx-auto mt-8 bg-slate-200 rounded-lg" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl p-6 border border-slate-200"
            >
              <div className="h-12 w-12 bg-slate-200 rounded-lg" />

              <div className="h-5 w-2/3 bg-slate-200 rounded mt-5" />

              <div className="h-4 w-full bg-slate-200 rounded mt-4" />

              <div className="h-4 w-5/6 bg-slate-200 rounded mt-3" />

              <div className="h-10 w-28 bg-slate-200 rounded-lg mt-6" />
            </div>
          ))}
        </div>

      </main>
    </div>
  );
};

export default PageSkeleton;