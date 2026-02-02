import React from "react";

export const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`max-w-4xl mx-auto px-4 ${className || ""}`}>
      {children}
    </div>
  );
};
