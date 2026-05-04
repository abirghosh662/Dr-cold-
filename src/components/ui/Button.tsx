import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-heading font-semibold uppercase tracking-wider transition-all duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-50",
          {
            'bg-brand-blue text-brand-black hover:bg-white hover:text-brand-black hover:shadow-[0_0_20px_rgba(0,240,255,0.6)]': variant === 'primary',
            'bg-brand-green text-brand-black hover:bg-white hover:text-brand-black hover:shadow-[0_0_20px_rgba(57,255,20,0.6)]': variant === 'secondary',
            'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-brand-black': variant === 'outline',
            'text-white hover:text-brand-blue bg-transparent': variant === 'ghost',
            'h-10 px-6 text-sm': size === 'md',
            'h-12 px-8 text-base': size === 'lg',
            'h-8 px-4 text-xs': size === 'sm',
            'h-10 w-10': size === 'icon',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
