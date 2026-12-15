import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';

const textVariants = cva('blob-text', {
  variants: {
    variant: {
      h1: 'blob-text--h1',
      h2: 'blob-text--h2',
      h3: 'blob-text--h3',
      h4: 'blob-text--h4',
      h5: 'blob-text--h5',
      body: 'blob-text--body',
      'body-sm': 'blob-text--body-sm',
      caption: 'blob-text--caption',
      overline: 'blob-text--overline',
      code: 'blob-text--code',
    },
    color: {
      inherit: '',
      default: 'blob-text--color-default',
      subtle:  'blob-text--color-subtle',
      primary: 'blob-text--color-primary',
      success: 'blob-text--color-success',
      warning: 'blob-text--color-warning',
      danger:  'blob-text--color-danger',
    },
  },
  defaultVariants: { variant: 'body', color: 'inherit' },
});

const defaultTag = {
  h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5',
  body: 'p', 'body-sm': 'p', caption: 'span', overline: 'span', code: 'code',
} as const;

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
    VariantProps<typeof textVariants> {
  /** Element to render; defaults to the one that fits the variant (h1…h5, p, span, code) */
  as?: keyof React.JSX.IntrinsicElements;
}

/** Text in one of BHMUI's type roles — headings, body, caption, overline, code. */
export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, variant, color, as, ...props }, ref) => {
    const Tag = (as ?? defaultTag[variant ?? 'body']) as React.ElementType;
    return <Tag ref={ref} className={cn(textVariants({ variant, color }), className)} {...props} />;
  }
);
Text.displayName = 'Text';
