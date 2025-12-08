import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "default" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    const variants = {
      primary:
        "bg-[#ff6b35] text-white hover:bg-[#ff8c5a] active:bg-[#e55a2b] shadow-md hover:shadow-lg transition-all duration-200",
      outline:
        "border-2 border-[#0a1929] bg-white hover:bg-[#0a1929] hover:text-white text-[#0a1929] transition-all duration-200",
      ghost:
        "hover:bg-[#f3f4f6] text-[#0a1929] transition-all duration-200",
      danger:
        "bg-[#ef4444] text-white hover:bg-[#dc2626] active:bg-[#b91c1c] shadow-md hover:shadow-lg transition-all duration-200",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      default: "h-10 px-4 py-2 text-sm",
      lg: "h-12 px-6 py-3 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b35] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
