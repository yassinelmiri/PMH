import React from 'react';
import { CheckboxField } from '../CheckboxField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step9ResultsProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step9Results: React.FC<Step9ResultsProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateCauseInfestation = (key: keyof InterventionReport['causesInfestation'], value: boolean) => {
    const causesInfestation = {
      ...data.causesInfestation,
      [key]: value
    };
    onChange({ causesInfestation });
  };

  const updateHygieneSite = (key: keyof InterventionReport['hygieneSite'], value: boolean) => {
    const hygieneSite = {
      ...data.hygieneSite,
      [key]: value
    };
    onChange({ hygieneSite });
  };

  const causesInfestation = data.causesInfestation || {
    ras: false,
    hygiene: false,
    hermetisation: false,
    introductionEmballages: false,
    introductionMateriels: false,
    portesOuvertes: false
  };

  const hygieneSite = data.hygieneSite || {
    ras: false,
    nettoyageInsuffisant: false,
    denreesNues: false,
    poubelleOuverte: false,
    autres: false
  };

  return (
    <div className="space-y-8">
      {/* Causes de l'infestation */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-red-600">
          {t('causesInfestation')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <CheckboxField
              label={t('ras')}
              checked={causesInfestation.ras}
              onChange={(checked) => updateCauseInfestation('ras', checked)}
            />
            
            <CheckboxField
              label={t('hygiene')}
              checked={causesInfestation.hygiene}
              onChange={(checked) => updateCauseInfestation('hygiene', checked)}
            />
            
            <CheckboxField
              label={t('hermetisation')}
              checked={causesInfestation.hermetisation}
              onChange={(checked) => updateCauseInfestation('hermetisation', checked)}
            />
          </div>

          <div className="space-y-4">
            <CheckboxField
              label={t('introductionEmballages')}
              checked={causesInfestation.introductionEmballages}
              onChange={(checked) => updateCauseInfestation('introductionEmballages', checked)}
            />
            
            <CheckboxField
              label={t('introductionMateriels')}
              checked={causesInfestation.introductionMateriels}
              onChange={(checked) => updateCauseInfestation('introductionMateriels', checked)}
            />
            
            <CheckboxField
              label={t('portesOuvertes')}
              checked={causesInfestation.portesOuvertes}
              onChange={(checked) => updateCauseInfestation('portesOuvertes', checked)}
            />
          </div>
        </div>
      </div>

      {/* Hygiène du site */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-red-600">
          {t('hygieneSite')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <CheckboxField
              label={t('ras')}
              checked={hygieneSite.ras}
              onChange={(checked) => updateHygieneSite('ras', checked)}
            />
            
            <CheckboxField
              label={t('nettoyageInsuffisant')}
              checked={hygieneSite.nettoyageInsuffisant}
              onChange={(checked) => updateHygieneSite('nettoyageInsuffisant', checked)}
            />
          </div>

          <div className="space-y-4">
            <CheckboxField
              label={t('denreesNues')}
              checked={hygieneSite.denreesNues}
              onChange={(checked) => updateHygieneSite('denreesNues', checked)}
            />
            
            <CheckboxField
              label={t('poubelleOuverte')}
              checked={hygieneSite.poubelleOuverte}
              onChange={(checked) => updateHygieneSite('poubelleOuverte', checked)}
            />
            
            <CheckboxField
              label={t('autres')}
              checked={hygieneSite.autres}
              onChange={(checked) => updateHygieneSite('autres', checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};