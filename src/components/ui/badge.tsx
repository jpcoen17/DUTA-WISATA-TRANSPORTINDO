import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-navy-800 text-cream",
        gold: "border-transparent bg-gold-gradient text-navy-900",
        outline: "border-navy-300 text-navy-700 dark:border-navy-600 dark:text-cream",
        soft: "border-gold-200 bg-gold-50 text-gold-700 dark:bg-gold-900/20 dark:text-gold-300 dark:border-gold-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
