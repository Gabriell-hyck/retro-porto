import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-pixel',
  {
    variants: {
      variant: {
        default:
          'border-3 border-border bg-primary text-primary-foreground shadow-pixel hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pixel-lg active:translate-x-[2px] active:translate-y-[2px] active:shadow-pixel-sm',
        destructive:
          'border-3 border-destructive bg-destructive text-destructive-foreground shadow-pixel hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pixel-lg',
        outline:
          'border-3 border-border bg-card shadow-pixel hover:bg-accent hover:text-accent-foreground hover:translate-x-[-2px] hover:translate-y-[-2px]',
        secondary:
          'border-3 border-border bg-secondary text-secondary-foreground shadow-pixel hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pixel-lg',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3 text-xs',
        lg: 'h-12 px-8 text-sm',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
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
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };