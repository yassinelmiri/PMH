import React from 'react';
import { RadioField } from '../RadioField';
import { FormField } from '../FormField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step10SecurityProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step10Security: React.FC<Step10SecurityProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const handleIncidentChange = (value: string) => {
    const incidentChantier = value === 'yes';
    onChange({ incidentChantier });
    
    // Clear incident details if "No" is selected
    if (!incidentChantier) {
      onChange({
        incidentChantier,
        typeIncident: '',
        actionsEntreprises: ''
      });
    }
  };

  const incidentOptions = [
    { value: 'yes', label: t('yes') },
    { value: 'no', label: t('no') }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-red-600">
          {t('incidentQuestion')}
        </h3>
        
        <RadioField
          name="incident"
          options={incidentOptions}
          selectedValue={data.incidentChantier ? 'yes' : 'no'}
          onChange={handleIncidentChange}
        />
      </div>

      {data.incidentChantier && (
        <div className="space-y-6 p-6 bg-red-50 border-2 border-red-200 rounded-lg">
          <FormField
            label={t('typeIncident')}
            type="textarea"
            value={data.typeIncident || ''}
            onChange={(typeIncident) => onChange({ typeIncident })}
            placeholder={t('typeIncident')}
            required
          />
          
          <FormField
            label={t('actionsEntreprises')}
            type="textarea"
            value={data.actionsEntreprises || ''}
            onChange={(actionsEntreprises) => onChange({ actionsEntreprises })}
            placeholder={t('actionsEntreprises')}
            required
          />
        </div>
      )}
    </div>
  );
};