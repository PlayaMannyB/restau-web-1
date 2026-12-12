"use client";

/**
 * Button – Reusable button with CVA variants (default, green, orange, input, ghost) and sizes (default, sm).
 * asChild: when true, renders as Radix Slot so the single child receives the button styles (e.g. for ScrollLink).
 */
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** CVA: base classes + variant/size options; used by Button and by Calendar for nav/day styles */
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm tracking-wide font-semibold ring-offset-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "text-white bg-green hover:bg-green-hover",
        green: "text-white bg-green hover:bg-green-hover",
        orange: "text-white bg-orange hover:bg-orange-hover",
        outline: "border border-white/25 bg-transparent text-white hover:border-orange-light hover:text-orange-light",
        input: "bg-white/5 border border-white/15 text-white hover:border-white/30",
        ghost: "hover:bg-black/5",
      },
      size: {
        default: "min-w-[160px] h-[54px] px-7",
        sm: "min-w-[140px] h-[46px] px-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
