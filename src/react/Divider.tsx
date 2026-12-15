import * as React from 'react';
import { cn } from '../utils/cn';

export interface DividerProps extends React.HTMLAttributes<HTMLElement> {
  /** Text in the middle of the line */
  label?: React.ReactNode;
  /** A vertical line, e.g. between items in a row */
  vertical?: boolean;
}

/** A thin line that separates content. */
export const Divider = React.forwardRef<HTMLElement, DividerProps>(
  ({ className, label, vertical, ...props }, ref) =>
    label && !vertical ? (
      <div ref={ref as React.Ref<HTMLDivElement>} role="separator" className={cn('blob-divider blob-divider--labeled', className)} {...props}>
        {label}
      </div>
    ) : (
      <hr
        ref={ref as React.Ref<HTMLHRElement>}
        aria-orientation={vertical ? 'vertical' : undefined}
        className={cn('blob-divider', vertical && 'blob-divider--vertical', className)}
        {...props}
      />
    )
);
Divider.displayName = 'Divider';
