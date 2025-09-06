import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface FormFieldProps {
  label: string;
  type?: 'text' | 'date' | 'time' | 'textarea';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  className = ''
}) => {
  const { isRTL } = useLanguage();

  const inputClasses = `w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none transition-colors ${
    isRTL ? 'text-right' : 'text-left'
  } ${className}`;

  return (
    <div className="mb-4">
      <label className={`block text-sm font-bold text-gray-900 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
        {label}
        {required && <span className="text-red-600 ml-1">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${inputClasses} min-h-[80px] resize-vertical`}
          dir={isRTL ? 'rtl' : 'ltr'}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClasses}
          dir={isRTL ? 'rtl' : 'ltr'}
        />
      )}
    </div>
  );
};