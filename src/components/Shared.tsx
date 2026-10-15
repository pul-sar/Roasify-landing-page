import React from 'react';
import { AlertOctagon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MetricValue } from '@/lib/types';
import { isValidNumber } from '@/lib/helpers';

export const MetricCell: React.FC<{
  value: MetricValue;
  format?: (val: number) => string;
  className?: string;
  isCurrency?: boolean;
  isPercentage?: boolean;
  isRoas?: boolean;
}> = ({ value, format, className, isCurrency = false, isPercentage = false, isRoas = false }) => {
  if (!isValidNumber(value)) {
    return (
      <span className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 font-bold px-2 py-0.5 rounded-md text-[10px]">
        <AlertOctagon className="w-3 h-3" />
        N/A
      </span>
    );
  }

  let displayValue: string;
  if (format) {
    displayValue = format(value);
  } else if (isCurrency) {
    displayValue = value < 0 ? `-$${Math.abs(value).toFixed(2)}` : `$${value.toFixed(2)}`;
  } else if (isPercentage) {
    displayValue = `${value.toFixed(2)}%`;
  } else if (isRoas) {
    displayValue = `${value.toFixed(2)}x`;
  } else {
    displayValue = value.toFixed(2);
  }

  return <span className={cn('text-slate-700 dark:text-slate-300', className)}>{displayValue}</span>;
};

export const TruncatedText: React.FC<{
  text: string;
  maxWidth?: string;
  className?: string;
}> = ({ text, maxWidth = 'max-w-[200px]', className }) => {
  return (
    <span title={text} className={cn('block truncate', maxWidth, className)}>
      {text}
    </span>
  );
};
