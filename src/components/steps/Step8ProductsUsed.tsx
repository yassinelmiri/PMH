import React from 'react';
import { CheckboxField } from '../CheckboxField';
import { FormField } from '../FormField';
import { useLanguage } from '../../hooks/useLanguage';
import { InterventionReport } from '../../types';

interface Step8ProductsUsedProps {
  data: Partial<InterventionReport>;
  onChange: (updates: Partial<InterventionReport>) => void;
}

export const Step8ProductsUsed: React.FC<Step8ProductsUsedProps> = ({ data, onChange }) => {
  const { t } = useLanguage();

  const updateProduct = (key: keyof InterventionReport['produitsUtilises'], value: boolean | string) => {
    const produitsUtilises = {
      ...data.produitsUtilises,
      [key]: value
    };
    onChange({ produitsUtilises });
  };

  const products = data.produitsUtilises || {
    gelInsecticideBlattes: false,
    gelInsecticideFourmis: false,
    raticide: false,
    glu: false,
    gluCafard: false,
    insecticideLiquidePolyvalent: false,
    poudreInsecticide: false,
    fumigateurPolyvalent: false,
    repulsif: false,
    insecticideThermonebulisation: false,
    desinfectantBactericide: false,
    nomProduits: ''
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <CheckboxField
            label={t('gelInsecticideBlattes')}
            checked={products.gelInsecticideBlattes}
            onChange={(checked) => updateProduct('gelInsecticideBlattes', checked)}
          />
          
          <CheckboxField
            label={t('gelInsecticideFourmis')}
            checked={products.gelInsecticideFourmis}
            onChange={(checked) => updateProduct('gelInsecticideFourmis', checked)}
          />
          
          <CheckboxField
            label={t('raticide')}
            checked={products.raticide}
            onChange={(checked) => updateProduct('raticide', checked)}
          />
          
          <CheckboxField
            label={t('glu')}
            checked={products.glu}
            onChange={(checked) => updateProduct('glu', checked)}
          />
          
          <CheckboxField
            label={t('gluCafard')}
            checked={products.gluCafard}
            onChange={(checked) => updateProduct('gluCafard', checked)}
          />
          
          <CheckboxField
            label={t('insecticideLiquidePolyvalent')}
            checked={products.insecticideLiquidePolyvalent}
            onChange={(checked) => updateProduct('insecticideLiquidePolyvalent', checked)}
          />
        </div>

        <div className="space-y-4">
          <CheckboxField
            label={t('poudreInsecticide')}
            checked={products.poudreInsecticide}
            onChange={(checked) => updateProduct('poudreInsecticide', checked)}
          />
          
          <CheckboxField
            label={t('fumigateurPolyvalent')}
            checked={products.fumigateurPolyvalent}
            onChange={(checked) => updateProduct('fumigateurPolyvalent', checked)}
          />
          
          <CheckboxField
            label={t('repulsif')}
            checked={products.repulsif}
            onChange={(checked) => updateProduct('repulsif', checked)}
          />
          
          <CheckboxField
            label={t('insecticideThermonebulisation')}
            checked={products.insecticideThermonebulisation}
            onChange={(checked) => updateProduct('insecticideThermonebulisation', checked)}
          />
          
          <CheckboxField
            label={t('desinfectantBactericide')}
            checked={products.desinfectantBactericide}
            onChange={(checked) => updateProduct('desinfectantBactericide', checked)}
          />
        </div>
      </div>

      <div className="pt-4 border-t-2 border-red-600">
        <FormField
          label={t('nomProduits')}
          type="textarea"
          value={products.nomProduits}
          onChange={(nomProduits) => updateProduct('nomProduits', nomProduits)}
          placeholder={t('nomProduits')}
        />
      </div>
    </div>
  );
};