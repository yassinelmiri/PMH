import React from 'react';
import { CheckboxField } from '../CheckboxField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step4InterventionNatureProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step4InterventionNature: React.FC<Step4InterventionNatureProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateInterventionNature = (key: keyof InterventionReport['interventionNatures'], value: boolean) => {
    const interventionNatures = {
      ...data.interventionNatures,
      [key]: value
    };
    onChange({ interventionNatures });
  };

  const interventionNatures = data.interventionNatures || {
    deratisation: false,
    desinsectisation: false,
    deratDesinsectAntiSerp: false,
    traitementAntiSerpent: false,
    reptiles: false,
    desinfection: false,
    autre: false
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <CheckboxField
            label={t('deratisation')}
            checked={interventionNatures.deratisation}
            onChange={(checked) => updateInterventionNature('deratisation', checked)}
          />
          
          <CheckboxField
            label={t('desinsectisation')}
            checked={interventionNatures.desinsectisation}
            onChange={(checked) => updateInterventionNature('desinsectisation', checked)}
          />
          
          <CheckboxField
            label={t('deratDesinsectAntiSerp')}
            checked={interventionNatures.deratDesinsectAntiSerp}
            onChange={(checked) => updateInterventionNature('deratDesinsectAntiSerp', checked)}
          />
          
          <CheckboxField
            label={t('traitementAntiSerpent')}
            checked={interventionNatures.traitementAntiSerpent}
            onChange={(checked) => updateInterventionNature('traitementAntiSerpent', checked)}
          />
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 pb-2 border-b border-red-200">{t('autres')}</h4>
          
          <CheckboxField
            label={t('reptiles')}
            checked={interventionNatures.reptiles}
            onChange={(checked) => updateInterventionNature('reptiles', checked)}
          />
          
          <CheckboxField
            label={t('desinfection')}
            checked={interventionNatures.desinfection}
            onChange={(checked) => updateInterventionNature('desinfection', checked)}
          />
          
          <CheckboxField
            label={t('autre')}
            checked={interventionNatures.autre}
            onChange={(checked) => updateInterventionNature('autre', checked)}
          />
        </div>
      </div>
    </div>
  );
};