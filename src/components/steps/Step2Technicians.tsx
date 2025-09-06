import React from 'react';
import { FormField } from '../FormField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step2TechniciansProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step2Technicians: React.FC<Step2TechniciansProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateTechnician = (index: number, value: string) => {
    const technicians = [...(data.technicians || Array(8).fill(''))];
    technicians[index] = value;
    onChange({ technicians });
  };

  return (
    <div className="space-y-6">
      {/* Techniciens */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-red-600">
          {t('technician')}s
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }, (_, index) => (
            <FormField
              key={index}
              label={`${t('technician')} ${index + 1}`}
              value={data.technicians?.[index] || ''}
              onChange={(value) => updateTechnician(index, value)}
              placeholder={`${t('technician')} ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Date et heures d'intervention */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-red-600">
          Intervention
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            label={t('interventionDate')}
            type="date"
            value={data.interventionDate || ''}
            onChange={(interventionDate) => onChange({ interventionDate })}
            required
          />
          
          <FormField
            label={t('startTime')}
            type="time"
            value={data.startTime || ''}
            onChange={(startTime) => onChange({ startTime })}
            required
          />
          
          <FormField
            label={t('endTime')}
            type="time"
            value={data.endTime || ''}
            onChange={(endTime) => onChange({ endTime })}
            required
          />
        </div>
      </div>
    </div>
  );
};