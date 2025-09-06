import { useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

type LanguageCode = 'fr' | 'en' | 'ar';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('fr');

  useEffect(() => {
    const savedLang = localStorage.getItem('pest-app-language') as LanguageCode;
    if (savedLang && ['fr', 'en', 'ar'].includes(savedLang)) {
      setCurrentLanguage(savedLang);
    }
  }, []);

  const changeLanguage = (lang: LanguageCode) => {
    setCurrentLanguage(lang);
    localStorage.setItem('pest-app-language', lang);
    
    // Update HTML dir attribute for Arabic
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const t = (key: keyof typeof translations.fr): string => {
    return translations[currentLanguage][key] || translations.fr[key] || key;
  };

  return {
    currentLanguage,
    changeLanguage,
    t,
    isRTL: currentLanguage === 'ar'
  };
};