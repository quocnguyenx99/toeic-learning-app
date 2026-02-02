import React from "react";

export const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
      <div className="w-12 h-12 border-4 border-kawaii-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-kawaii-text font-medium animate-pulse">Loading...</p>
    </div>
  );
};
