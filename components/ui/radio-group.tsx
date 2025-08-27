'use client';

import React from 'react';
import { cn } from '../../lib/utils';

interface RadioGroupProps {
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}

interface RadioGroupItemProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  id: string;
  children?: React.ReactNode;
}

const RadioGroupContext = React.createContext<{
  value?: string;
  onValueChange?: (value: string) => void;
}>({});

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, value, onValueChange, children, ...props }, ref) => {
    return (
      <RadioGroupContext.Provider value={{ value, onValueChange }}>
        <div
          ref={ref}
          className={cn('space-y-2', className)}
          role="radiogroup"
          {...props}
        >
          {children}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';

const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(
  ({ className, children, value, id, ...props }, ref) => {
    const context = React.useContext(RadioGroupContext);
    const isSelected = context.value === value;

    return (
      <div className="flex items-center space-x-2">
        <input
          ref={ref}
          type="radio"
          id={id}
          value={value}
          checked={isSelected}
          onChange={(e) => context.onValueChange?.(e.target.value)}
          className="sr-only"
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            'flex items-center space-x-3 rounded-lg border-2 border-border p-4 cursor-pointer transition-all duration-150 hover:bg-surface hover:scale-[1.02] active:scale-[0.98]',
            isSelected && 'border-primary bg-primary-light',
            className
          )}
        >
          <div className={cn(
            'flex h-4 w-4 items-center justify-center rounded-full border-2',
            isSelected ? 'border-primary bg-primary' : 'border-border'
          )}>
            {isSelected && (
              <div className="h-2 w-2 bg-white rounded-full" />
            )}
          </div>
          <div className="flex-1">
            {children}
          </div>
        </label>
      </div>
    );
  }
);

RadioGroupItem.displayName = 'RadioGroupItem';

export { RadioGroup, RadioGroupItem };