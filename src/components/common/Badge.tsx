interface BadgeProps {
  label: string;
  variant?: "default" | "accent";
  size?: "md" | "sm";
  className?: string;
}

export function Badge({ label, variant = "default", size = "md", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "badge-dossier",
        variant === "accent" ? "badge-dossier-accent" : "",
        size === "sm" ? "badge-dossier-sm" : "",
        className,
      ].join(" ")}
    >
      {label}
    </span>
  );
}
