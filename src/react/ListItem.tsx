import * as React from 'react';
import { cn } from '../utils/cn';

export interface ListItemProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  /** Main text. With iconOnly it becomes the accessible name and the hover title */
  label: React.ReactNode;
  description?: React.ReactNode;
  /** Icon, avatar or other element before the label */
  leading?: React.ReactNode;
  /** Meta text, badge or action after the label */
  trailing?: React.ReactNode;
  /** Marks the current item (selected page, open blob…) */
  active?: boolean;
  disabled?: boolean;
  danger?: boolean;
  /** Show only `leading`, centered — for icon rails */
  iconOnly?: boolean;
}

/** One row in a list or navigation. Renders a <button> when `onClick` is set. */
export const ListItem = React.forwardRef<HTMLElement, ListItemProps>(
  (
    { className, label, description, leading, trailing, active, disabled, danger, iconOnly, onClick, ...props },
    ref
  ) => {
    const clickable = Boolean(onClick) && !disabled;
    const classes = cn(
      'blob-list-item',
      clickable && 'blob-list-item--clickable',
      active    && 'blob-list-item--active',
      disabled  && 'blob-list-item--disabled',
      danger    && 'blob-list-item--danger',
      iconOnly  && 'blob-list-item--icon-only',
      className
    );

    const content = iconOnly ? (
      <span className="blob-list-item__leading">{leading}</span>
    ) : (
      <>
        {leading && <span className="blob-list-item__leading">{leading}</span>}
        <span className="blob-list-item__body">
          <span className="blob-list-item__label">{label}</span>
          {description && <span className="blob-list-item__description">{description}</span>}
        </span>
        {trailing && <span className="blob-list-item__trailing">{trailing}</span>}
      </>
    );

    const a11y = {
      'aria-current': active ? ('page' as const) : undefined,
      'aria-label': iconOnly && typeof label === 'string' ? label : undefined,
    };

    if (onClick) {
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          className={classes}
          disabled={disabled}
          onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
          {...a11y}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {content}
        </button>
      );
    }
    return (
      <div ref={ref as React.Ref<HTMLDivElement>} className={classes} {...a11y} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
        {content}
      </div>
    );
  }
);
ListItem.displayName = 'ListItem';
