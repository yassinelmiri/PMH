import React from 'react';
import { FileText, History, Home } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../hooks/useLanguage';

interface HeaderProps {
  currentView: 'form' | 'history';
  onViewChange: (view: 'form' | 'history') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  const { t, isRTL } = useLanguage();

  return (
    <div className="w-full bg-white border-b-4 border-red-600 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo et titre */}
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-16 h-16 bg-red-600 rounded-lg">
              <span className="text-white font-bold text-xl">PMH</span>
            </div>
            <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
              <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
              <p className="text-sm text-red-600 font-semibold">{t('subtitle')}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onViewChange('form')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  currentView === 'form'
                    ? 'bg-red-600 text-white'
                    : 'text-gray-700 hover:text-red-600 hover:bg-red-50'
                }`}
              >
                <FileText size={18} />
                <span>{t('newReport')}</span>
              </button>
              <button
                onClick={() => onViewChange('history')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  currentView === 'history'
                    ? 'bg-red-600 text-white'
                    : 'text-gray-700 hover:text-red-600 hover:bg-red-50'
                }`}
              >
                <History size={18} />
                <span>{t('history')}</span>
              </button>
            </nav>

            {/* Navigation mobile */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => onViewChange('form')}
                className={`p-2 rounded-lg ${
                  currentView === 'form'
                    ? 'bg-red-600 text-white'
                    : 'text-red-600 hover:bg-red-50'
                }`}
              >
                <FileText size={20} />
              </button>
              <button
                onClick={() => onViewChange('history')}
                className={`p-2 rounded-lg ${
                  currentView === 'history'
                    ? 'bg-red-600 text-white'
                    : 'text-red-600 hover:bg-red-50'
                }`}
              >
                <History size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};