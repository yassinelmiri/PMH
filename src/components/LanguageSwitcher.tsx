import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { LANGUAGES } from '../types';

export const LanguageSwitcher: React.FC = () => {
  const { currentLanguage, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
      >
        <Languages size={20} />
        <span className="hidden sm:inline">
          {LANGUAGES.find(lang => lang.code === currentLanguage)?.flag}{' '}
          {LANGUAGES.find(lang => lang.code === currentLanguage)?.name}
        </span>
        <span className="sm:hidden">
          {LANGUAGES.find(lang => lang.code === currentLanguage)?.flag}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border-2 border-red-600 rounded-lg shadow-lg z-50 min-w-[150px]">
          {LANGUAGES.map((language) => (
            <button
              key={language.code}
              onClick={() => {
                changeLanguage(language.code);
                setIsOpen(false);
              }}
              className={`flex items-center gap-2 w-full px-4 py-3 text-left hover:bg-red-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                currentLanguage === language.code ? 'bg-red-100 text-red-800 font-semibold' : 'text-gray-700'
              }`}
            >
              <span>{language.flag}</span>
              <span>{language.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};