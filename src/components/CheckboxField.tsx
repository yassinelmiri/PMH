import React from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export const CheckboxField: React.FC<CheckboxFieldProps> = ({
  label,
  checked,
  onChange,
  className = ''
}) => {
  const { isRTL } = useLanguage();

  return (
    <div className={`flex items-center gap-3 mb-3 ${isRTL ? 'flex-row-reverse' : ''} ${className}`}>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`flex items-center justify-center w-5 h-5 border-2 rounded transition-all duration-200 ${
          checked
            ? 'bg-red-600 border-red-600 text-white'
            : 'bg-white border-gray-300 hover:border-red-600'
        }`}
      >
        {checked && <Check size={14} />}
      </button>
      <label
        onClick={() => onChange(!checked)}
        className={`text-sm font-medium text-gray-900 cursor-pointer select-none ${
          isRTL ? 'text-right' : 'text-left'
        }`}
      >
        {label}
      </label>
    </div>
  );
};