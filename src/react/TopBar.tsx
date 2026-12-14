import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';

const topBarVariants = cva('blob-top-bar', {
  variants: {
    variant: {
      default:  '',
      floating: 'blob-top-bar--floating',
      ghost:    'blob-top-bar--ghost',
    },
  },
  defaultVariants: { variant: 'default' },
});

export interface TopBarProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'title'>,
    VariantProps<typeof topBarVariants> {
  /** Left zone: back button, logo, navigation */
  leading?: React.ReactNode;
  title?: React.ReactNode;
  /** Center the title over the whole bar instead of after `leading` */
  centerTitle?: boolean;
  /** Right zone: actions, profile */
  trailing?: React.ReactNode;
  /** Desktop apps (Electron/Tauri): drag the window by the bar; its children stay clickable */
  draggable?: boolean;
}

/** App or window header: leading · title · trailing. */
export const TopBar = React.forwardRef<HTMLElement, TopBarProps>(
  ({ className, variant, leading, title, centerTitle, trailing, draggable, children, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        topBarVariants({ variant }),
        draggable   && 'blob-top-bar--draggable',
        centerTitle && 'blob-top-bar--center-title',
        className
      )}
      {...props}
    >
      {leading && <div className="blob-top-bar__leading">{leading}</div>}
      {(title || children) && (
        <div className="blob-top-bar__title-wrap">
          {title && <span className="blob-top-bar__title">{title}</span>}
          {children}
        </div>
      )}
      {trailing && <div className="blob-top-bar__trailing">{trailing}</div>}
    </header>
  )
);
TopBar.displayName = 'TopBar';
