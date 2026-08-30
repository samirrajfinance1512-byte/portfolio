import Link from "next/link";
import { type ComponentType } from "react";

type IconComponent = ComponentType<{ size?: number; className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconComponent;
  external?: boolean;
  download?: boolean;
};

export function Button({
  href,
  children,
  variant = "secondary",
  icon: Icon,
  external,
  download,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-accent";

  const variants: Record<string, string> = {
    primary:
      "bg-text-primary text-bg hover:bg-white active:scale-[0.98]",
    secondary:
      "border border-border-strong text-text-primary hover:border-accent-line hover:bg-accent-soft active:scale-[0.98]",
    ghost:
      "text-text-secondary hover:text-text-primary",
  };

  const props = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]}`}
      download={download}
      {...props}
    >
      {Icon && <Icon size={16} aria-hidden={true} />}
      {children}
    </Link>
  );
}
