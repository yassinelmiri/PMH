import React from 'react';
import { CheckboxField } from '../CheckboxField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step7TechniquesUsedProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step7TechniquesUsed: React.FC<Step7TechniquesUsedProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateTechnique = (key: keyof InterventionReport['techniquesUtilisees'], value: boolean) => {
    const techniquesUtilisees = {
      ...data.techniquesUtilisees,
      [key]: value
    };
    onChange({ techniquesUtilisees });
  };

  const techniques = data.techniquesUtilisees || {
    depotPostesRaticides: false,
    depotRaticideNu: false,
    depotPostesGlu: false,
    depotPoudreInsecticide: false,
    depotGlu: false,
    pulverisationInsecticides: false,
    pulverisationDesinfectants: false,
    thermonebulisation: false,
    depotGelInsecticide: false,
    depotRepulsifs: false,
    autres: false
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <CheckboxField
            label={t('depotPostesRaticides')}
            checked={techniques.depotPostesRaticides}
            onChange={(checked) => updateTechnique('depotPostesRaticides', checked)}
          />
          
          <CheckboxField
            label={t('depotRaticideNu')}
            checked={techniques.depotRaticideNu}
            onChange={(checked) => updateTechnique('depotRaticideNu', checked)}
          />
          
          <CheckboxField
            label={t('depotPostesGlu')}
            checked={techniques.depotPostesGlu}
            onChange={(checked) => updateTechnique('depotPostesGlu', checked)}
          />
          
          <CheckboxField
            label={t('depotPoudreInsecticide')}
            checked={techniques.depotPoudreInsecticide}
            onChange={(checked) => updateTechnique('depotPoudreInsecticide', checked)}
          />
          
          <CheckboxField
            label={t('depotGlu')}
            checked={techniques.depotGlu}
            onChange={(checked) => updateTechnique('depotGlu', checked)}
          />
          
          <CheckboxField
            label={t('pulverisationInsecticides')}
            checked={techniques.pulverisationInsecticides}
            onChange={(checked) => updateTechnique('pulverisationInsecticides', checked)}
          />
        </div>

        <div className="space-y-4">
          <CheckboxField
            label={t('pulverisationDesinfectants')}
            checked={techniques.pulverisationDesinfectants}
            onChange={(checked) => updateTechnique('pulverisationDesinfectants', checked)}
          />
          
          <CheckboxField
            label={t('thermonebulisation')}
            checked={techniques.thermonebulisation}
            onChange={(checked) => updateTechnique('thermonebulisation', checked)}
          />
          
          <CheckboxField
            label={t('depotGelInsecticide')}
            checked={techniques.depotGelInsecticide}
            onChange={(checked) => updateTechnique('depotGelInsecticide', checked)}
          />
          
          <CheckboxField
            label={t('depotRepulsifs')}
            checked={techniques.depotRepulsifs}
            onChange={(checked) => updateTechnique('depotRepulsifs', checked)}
          />
          
          <CheckboxField
            label={t('autres')}
            checked={techniques.autres}
            onChange={(checked) => updateTechnique('autres', checked)}
          />
        </div>
      </div>
    </div>
  );
};