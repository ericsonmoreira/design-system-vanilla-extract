import type { ButtonHTMLAttributes } from "react";
import { button, type ButtonVariants } from "./Button.css";
import { clsx } from "clsx";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariants & {
    icon?: React.ReactNode;
  };

export function Button({
  variant,
  size,
  icon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button {...props} className={clsx(button({ variant, size }), className)}>
      {icon}
      {children}
    </button>
  );
}
