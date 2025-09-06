import React from 'react';
import { CheckboxField } from '../CheckboxField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step3InterventionTypeProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step3InterventionType: React.FC<Step3InterventionTypeProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateInterventionType = (key: keyof InterventionReport['interventionTypes'], value: boolean) => {
    const interventionTypes = {
      ...data.interventionTypes,
      [key]: value
    };
    onChange({ interventionTypes });
  };

  const interventionTypes = data.interventionTypes || {
    traitement: false,
    controle: false,
    reclamation: false,
    visite: false
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <CheckboxField
          label={t('traitement')}
          checked={interventionTypes.traitement}
          onChange={(checked) => updateInterventionType('traitement', checked)}
        />
        
        <CheckboxField
          label={t('controle')}
          checked={interventionTypes.controle}
          onChange={(checked) => updateInterventionType('controle', checked)}
        />
        
        <CheckboxField
          label={t('reclamation')}
          checked={interventionTypes.reclamation}
          onChange={(checked) => updateInterventionType('reclamation', checked)}
        />
        
        <CheckboxField
          label={t('visite')}
          checked={interventionTypes.visite}
          onChange={(checked) => updateInterventionType('visite', checked)}
        />
      </div>
    </div>
  );
};