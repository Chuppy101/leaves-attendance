import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const buttonVariants = cva("ui-button inline-flex items-center justify-center", {
  variants: {
    variant: {
      outline: "ui-button--outline",
      primary: "ui-button--primary",
      secondary: "ui-button--secondary",
      ghost: "ui-button--ghost",
    },
    size: {
      mini: "ui-button--mini",
      small: "ui-button--small",
      regular: "ui-button--regular",
      icon: "ui-button--icon",
    },
  },
  defaultVariants: {
    variant: "outline",
    size: "regular",
  },
});

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild, className, size, variant, type = "button", ...props }, ref) => {
    const Component = asChild ? Slot : "button";

    return (
      <Component
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ size, variant }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
