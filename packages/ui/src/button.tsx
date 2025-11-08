//import React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  appName: string;
  className?: string;
  children?: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({
  appName,
  className,
  children,
  ...rest
}) => {
  return (
    <button
      {...rest}                 // ✅ spreads onClick, disabled, etc.
      className={className}
    >
      {appName}: {children}
    </button>
  );
};
