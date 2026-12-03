import * as React from 'react';
import { cn } from '@/lib/utils';

function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'border-slate-200 bg-slate-50/60 placeholder:text-slate-400 focus-visible:border-sky-600 focus-visible:bg-white focus-visible:ring-sky-600/20 flex h-11 w-full min-w-0 rounded-xl border px-3.5 py-2 text-sm font-medium text-slate-900 shadow-2xs transition-all outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-slate-200 bg-slate-50/60 placeholder:text-slate-400 focus-visible:border-sky-600 focus-visible:bg-white focus-visible:ring-sky-600/20 flex min-h-26 w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-2xs transition-all outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

function Label({ className, ...props }) {
  return (
    <label
      data-slot="label"
      className={cn(
        'flex items-center gap-2 text-xs sm:text-sm leading-none font-bold text-slate-800 select-none',
        className
      )}
      {...props}
    />
  );
}

export { Input, Textarea, Label };
