import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';

const stackVariants = cva('blob-stack', {
  variants: {
    direction: { column: '', row: 'blob-stack--row' },
    gap: {
      none: 'blob-stack--gap-none',
      xs: 'blob-stack--gap-xs',
      sm: 'blob-stack--gap-sm',
      md: 'blob-stack--gap-md',
      lg: 'blob-stack--gap-lg',
      xl: 'blob-stack--gap-xl',
    },
    align: {
      start: 'blob-stack--align-start',
      center: 'blob-stack--align-center',
      end: 'blob-stack--align-end',
      stretch: 'blob-stack--align-stretch',
    },
    justify: {
      start: 'blob-stack--justify-start',
      center: 'blob-stack--justify-center',
      end: 'blob-stack--justify-end',
      between: 'blob-stack--justify-between',
    },
    wrap: { true: 'blob-stack--wrap', false: '' },
  },
  defaultVariants: { direction: 'column', gap: 'md', wrap: false },
});

export interface StackProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof stackVariants> {}

/** Lays its children out in a column (default) or a row, spaced by the density scale. */
export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ className, direction, gap, align, justify, wrap, ...props }, ref) => (
    <div ref={ref} className={cn(stackVariants({ direction, gap, align, justify, wrap }), className)} {...props} />
  )
);
Stack.displayName = 'Stack';
