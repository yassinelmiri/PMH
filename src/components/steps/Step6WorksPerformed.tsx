import React from 'react';
import { CheckboxField } from '../CheckboxField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step6WorksPerformedProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step6WorksPerformed: React.FC<Step6WorksPerformedProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateWork = (key: keyof InterventionReport['travauxEffectues'], value: boolean) => {
    const travauxEffectues = {
      ...data.travauxEffectues,
      [key]: value
    };
    onChange({ travauxEffectues });
  };

  const works = data.travauxEffectues || {
    insectesVolants: false,
    insectesRampants: false,
    rongeurs: false,
    serpents: false,
    scorpions: false,
    bacteries: false,
    virus: false,
    puces: false,
    fourmis: false,
    mouches: false
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <CheckboxField
            label={t('insectesVolants')}
            checked={works.insectesVolants}
            onChange={(checked) => updateWork('insectesVolants', checked)}
          />
          
          <CheckboxField
            label={t('insectesRampants')}
            checked={works.insectesRampants}
            onChange={(checked) => updateWork('insectesRampants', checked)}
          />
          
          <CheckboxField
            label={t('rongeurs')}
            checked={works.rongeurs}
            onChange={(checked) => updateWork('rongeurs', checked)}
          />
          
          <CheckboxField
            label={t('serpents')}
            checked={works.serpents}
            onChange={(checked) => updateWork('serpents', checked)}
          />
          
          <CheckboxField
            label={t('scorpions')}
            checked={works.scorpions}
            onChange={(checked) => updateWork('scorpions', checked)}
          />
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 pb-2 border-b border-red-200">{t('autres')}</h4>
          
          <CheckboxField
            label={t('bacteries')}
            checked={works.bacteries}
            onChange={(checked) => updateWork('bacteries', checked)}
          />
          
          <CheckboxField
            label={t('virus')}
            checked={works.virus}
            onChange={(checked) => updateWork('virus', checked)}
          />
          
          <CheckboxField
            label={t('puces')}
            checked={works.puces}
            onChange={(checked) => updateWork('puces', checked)}
          />
          
          <CheckboxField
            label={t('fourmis')}
            checked={works.fourmis}
            onChange={(checked) => updateWork('fourmis', checked)}
          />
          
          <CheckboxField
            label={t('mouches')}
            checked={works.mouches}
            onChange={(checked) => updateWork('mouches', checked)}
          />
        </div>
      </div>
    </div>
  );
};