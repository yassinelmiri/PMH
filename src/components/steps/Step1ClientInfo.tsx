import React from 'react';
import { FormField } from '../FormField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step1ClientInfoProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step1ClientInfo: React.FC<Step1ClientInfoProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          label={t('client')}
          value={data.client || ''}
          onChange={(client) => onChange({ client })}
          placeholder={t('client')}
          required
        />
        
        <FormField
          label={t('reference')}
          value={data.reference || ''}
          onChange={(reference) => onChange({ reference })}
          placeholder={t('reference')}
        />
      </div>

      <FormField
        label={t('clientAddress')}
        type="textarea"
        value={data.clientAddress || ''}
        onChange={(clientAddress) => onChange({ clientAddress })}
        placeholder={t('clientAddress')}
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          label={t('clientContact')}
          value={data.clientContact || ''}
          onChange={(clientContact) => onChange({ clientContact })}
          placeholder={t('clientContact')}
          required
        />

        <FormField
          label={t('coordinates')}
          value={data.coordinates || ''}
          onChange={(coordinates) => onChange({ coordinates })}
          placeholder={t('coordinates')}
        />
      </div>
    </div>
  );
};