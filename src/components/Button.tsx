import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline-secondary" | "outline-danger";
}

export default function Button({
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={`btn btn-${variant}`} {...props} />;
}
