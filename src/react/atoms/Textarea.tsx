import * as React from 'react';
import { cn } from '../../utils/cn';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helper?: string;
  error?: string;
  /** Allow the user to resize the field vertically (default true) */
  resizable?: boolean;
  /** Show "n / maxLength" under the field (needs maxLength) */
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, label, helper, error, resizable = true, showCount, id, value, maxLength, ...props },
    ref
  ) => {
    const textareaId = id ?? React.useId();
    const hasError = Boolean(error);
    const count = typeof value === 'string' ? value.length : 0;

    return (
      <div
        className={cn(
          'blob-textarea-wrapper',
          hasError   && 'blob-textarea--error',
          !resizable && 'blob-textarea--no-resize',
          className
        )}
      >
        {label && (
          <label htmlFor={textareaId} className="blob-textarea-label">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className="blob-textarea-field"
          value={value}
          maxLength={maxLength}
          aria-invalid={hasError}
          aria-describedby={hasError || helper ? `${textareaId}-helper` : undefined}
          {...props}
        />
        {(error || helper || (showCount && maxLength)) && (
          <div className="blob-textarea-footer">
            {(error || helper) && (
              <span id={`${textareaId}-helper`} className="blob-textarea-helper">
                {error ?? helper}
              </span>
            )}
            {showCount && maxLength && (
              <span className={cn('blob-textarea-count', count > maxLength && 'blob-textarea-count--over')}>
                {count} / {maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
