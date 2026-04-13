"use client";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Link from "next/link";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-primary-500)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-[color:var(--color-primary-500)] text-white hover:bg-[color:var(--color-primary-600)] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5",
        gold:
          "bg-[color:var(--color-gold-500)] text-white hover:bg-[color:var(--color-gold-600)] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5",
        outline:
          "border border-[color:var(--color-primary-500)] text-[color:var(--color-primary-500)] hover:bg-[color:var(--color-primary-500)] hover:text-white",
        ghost:
          "text-[color:var(--color-primary-500)] hover:bg-[color:var(--color-primary-50)]",
        dark: "bg-[color:var(--color-charcoal)] text-white hover:bg-black",
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#1ebe57] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)]",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
);
Button.displayName = "Button";

interface ButtonLinkProps
  extends Omit<React.ComponentProps<typeof Link>, "className">,
    VariantProps<typeof buttonVariants> {
  className?: string;
}

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
