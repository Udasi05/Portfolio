import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function Button({
  children,
  variant = "primary",
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const variantClass = variant === "primary" ? "btn-dossier-primary" : "btn-dossier-secondary";

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}
