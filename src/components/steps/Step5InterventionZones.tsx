import React from 'react';
import { CheckboxField } from '../CheckboxField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step5InterventionZonesProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step5InterventionZones: React.FC<Step5InterventionZonesProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateZone = (key: keyof InterventionReport['interventionZones'], value: boolean) => {
    const interventionZones = {
      ...data.interventionZones,
      [key]: value
    };
    onChange({ interventionZones });
  };

  const zones = data.interventionZones || {
    cuisines: false,
    zoneExterieure: false,
    bureaux: false,
    chambres: false,
    placards: false,
    stocks: false,
    bouchesEgouts: false,
    refectoires: false,
    vestiaires: false,
    jardin: false,
    armoiresElectriques: false,
    terrasses: false,
    locauxTechniques: false,
    couloirs: false,
    escaliers: false,
    toilettes: false,
    comptoirs: false,
    salles: false,
    caveSousSol: false,
    magasins: false
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <CheckboxField
          label={t('cuisines')}
          checked={zones.cuisines}
          onChange={(checked) => updateZone('cuisines', checked)}
        />
        
        <CheckboxField
          label={t('zoneExterieure')}
          checked={zones.zoneExterieure}
          onChange={(checked) => updateZone('zoneExterieure', checked)}
        />
        
        <CheckboxField
          label={t('bureaux')}
          checked={zones.bureaux}
          onChange={(checked) => updateZone('bureaux', checked)}
        />
        
        <CheckboxField
          label={t('chambres')}
          checked={zones.chambres}
          onChange={(checked) => updateZone('chambres', checked)}
        />
        
        <CheckboxField
          label={t('placards')}
          checked={zones.placards}
          onChange={(checked) => updateZone('placards', checked)}
        />
        
        <CheckboxField
          label={t('stocks')}
          checked={zones.stocks}
          onChange={(checked) => updateZone('stocks', checked)}
        />
        
        <CheckboxField
          label={t('bouchesEgouts')}
          checked={zones.bouchesEgouts}
          onChange={(checked) => updateZone('bouchesEgouts', checked)}
        />
        
        <CheckboxField
          label={t('refectoires')}
          checked={zones.refectoires}
          onChange={(checked) => updateZone('refectoires', checked)}
        />
        
        <CheckboxField
          label={t('vestiaires')}
          checked={zones.vestiaires}
          onChange={(checked) => updateZone('vestiaires', checked)}
        />
        
        <CheckboxField
          label={t('jardin')}
          checked={zones.jardin}
          onChange={(checked) => updateZone('jardin', checked)}
        />
        
        <CheckboxField
          label={t('armoiresElectriques')}
          checked={zones.armoiresElectriques}
          onChange={(checked) => updateZone('armoiresElectriques', checked)}
        />
        
        <CheckboxField
          label={t('terrasses')}
          checked={zones.terrasses}
          onChange={(checked) => updateZone('terrasses', checked)}
        />
        
        <CheckboxField
          label={t('locauxTechniques')}
          checked={zones.locauxTechniques}
          onChange={(checked) => updateZone('locauxTechniques', checked)}
        />
        
        <CheckboxField
          label={t('couloirs')}
          checked={zones.couloirs}
          onChange={(checked) => updateZone('couloirs', checked)}
        />
        
        <CheckboxField
          label={t('escaliers')}
          checked={zones.escaliers}
          onChange={(checked) => updateZone('escaliers', checked)}
        />
        
        <CheckboxField
          label={t('toilettes')}
          checked={zones.toilettes}
          onChange={(checked) => updateZone('toilettes', checked)}
        />
        
        <CheckboxField
          label={t('comptoirs')}
          checked={zones.comptoirs}
          onChange={(checked) => updateZone('comptoirs', checked)}
        />
        
        <CheckboxField
          label={t('salles')}
          checked={zones.salles}
          onChange={(checked) => updateZone('salles', checked)}
        />
        
        <CheckboxField
          label={t('caveSousSol')}
          checked={zones.caveSousSol}
          onChange={(checked) => updateZone('caveSousSol', checked)}
        />
        
        <CheckboxField
          label={t('magasins')}
          checked={zones.magasins}
          onChange={(checked) => updateZone('magasins', checked)}
        />
      </div>
    </div>
  );
};