import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface RadioFieldProps {
  name: string;
  options: { value: string; label: string }[];
  selectedValue: string;
  onChange: (value: string) => void;
  className?: string;
}

export const RadioField: React.FC<RadioFieldProps> = ({
  name,
  options,
  selectedValue,
  onChange,
  className = ''
}) => {
  const { isRTL } = useLanguage();

  return (
    <div className={`space-y-3 ${className}`}>
      {options.map((option) => (
        <div
          key={option.value}
          className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <button
            type="button"
            onClick={() => onChange(option.value)}
            className={`w-5 h-5 border-2 rounded-full transition-all duration-200 ${
              selectedValue === option.value
                ? 'bg-red-600 border-red-600'
                : 'bg-white border-gray-300 hover:border-red-600'
            }`}
          >
            {selectedValue === option.value && (
              <div className="w-full h-full rounded-full bg-white scale-50" />
            )}
          </button>
          <label
            onClick={() => onChange(option.value)}
            className={`text-sm font-medium text-gray-900 cursor-pointer select-none ${
              isRTL ? 'text-right' : 'text-left'
            }`}
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};