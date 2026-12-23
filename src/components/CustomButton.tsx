import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";

const variants = {
  primary:
    "bg-arcade-yellow text-black hover:bg-arcade-yellow-dark font-medium",
  secondary:
    "bg-transparent border border-solid border-gray-500 text-inherit hover:border-arcade-yellow font-medium",
  ghost: "bg-transparent text-arcade-yellow hover:underline font-medium",
  back: "bg-transparent text-text-secondary dark:text-text-muted font-normal hover:text-arcade-pink dark:hover:text-arcade-pink",
};

const sizes = {
  sm: "px-3 py-1 text-sm",
  md: "px-6 py-2 text-base",
  lg: "px-8 py-3 text-lg",
};

interface CustomButtonProps {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  to?: string;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  to,
  disabled = false,
  onClick,
  className,
  style,
}) => {
  const buttonClasses = clsx(
    "arcade-button inline-flex items-center justify-center gap-2",
    "rounded-sm font-sans no-underline",
    "transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-arcade-pink",
    variant !== "secondary" && "border-none",
    variants[variant],
    sizes[size],
    disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
    className,
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={buttonClasses} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={buttonClasses}
      disabled={disabled}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};

export default CustomButton;
