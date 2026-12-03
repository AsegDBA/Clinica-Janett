/* eslint-disable react-refresh/only-export-components */
import * as React from 'react';
import { cva } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-md border px-2.5 py-0.5 text-xs font-bold w-fit whitespace-nowrap shrink-0 [&>svg]:size-3.5 gap-1.5 [&>svg]:pointer-events-none transition-colors overflow-hidden',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-sky-600 text-white [a&]:hover:bg-sky-700',
        secondary:
          'border-slate-200/80 bg-slate-100 text-slate-800 [a&]:hover:bg-slate-200/70',
        sky: 'border-sky-200 bg-sky-50 text-sky-700 [a&]:hover:bg-sky-100',
        outline:
          'border-slate-200 bg-white text-slate-700 [a&]:hover:bg-slate-50 [a&]:hover:text-slate-950',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({ className, variant, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : 'span';

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
