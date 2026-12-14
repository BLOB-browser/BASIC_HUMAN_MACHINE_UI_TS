import * as React from 'react';
import { cn } from '../utils/cn';

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** Buttons shown under the text */
  actions?: React.ReactNode;
  /** Less padding, smaller icon — for panels and inline sections */
  compact?: boolean;
}

/** What a list or page shows while it has nothing in it yet. */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, title, description, icon, actions, compact, ...props }, ref) => (
    <div ref={ref} className={cn('blob-empty-state', compact && 'blob-empty-state--compact', className)} {...props}>
      {icon && <div className="blob-empty-state__icon" aria-hidden="true">{icon}</div>}
      <p className="blob-empty-state__title">{title}</p>
      {description && <p className="blob-empty-state__description">{description}</p>}
      {actions && <div className="blob-empty-state__actions">{actions}</div>}
    </div>
  )
);
EmptyState.displayName = 'EmptyState';
