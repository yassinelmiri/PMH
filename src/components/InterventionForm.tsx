import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Send, Save } from 'lucide-react';
import { StepIndicator } from './StepIndicator';
import { Step1ClientInfo } from './steps/Step1ClientInfo';
import { Step2Technicians } from './steps/Step2Technicians';
import { Step3InterventionType } from './steps/Step3InterventionType';
import { Step4InterventionNature } from './steps/Step4InterventionNature';
import { Step5InterventionZones } from './steps/Step5InterventionZones';
import { Step6WorksPerformed } from './steps/Step6WorksPerformed';
import { Step7TechniquesUsed } from './steps/Step7TechniquesUsed';
import { Step8ProductsUsed } from './steps/Step8ProductsUsed';
import { Step9Results } from './steps/Step9Results';
import { Step10Security } from './steps/Step10Security';
import { useLanguage } from '../hooks/useLanguage';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { InterventionReport } from '../types';

const TOTAL_STEPS = 10;

export const InterventionForm: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { saveReport, saveDraft, loadDraft, clearDraft } = useLocalStorage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<InterventionReport>>({});
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Load draft on mount
  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setFormData(draft);
    }
  }, []);

  // Auto-save draft
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      saveDraft(formData);
    }
  }, [formData, saveDraft]);

  const updateFormData = (updates: Partial<InterventionReport>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const canGoNext = () => {
    switch (currentStep) {
      case 1:
        return formData.client && formData.clientAddress && formData.clientContact;
      case 2:
        return formData.interventionDate && formData.startTime && formData.endTime;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS && canGoNext()) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.client || !formData.clientAddress || !formData.clientContact || 
        !formData.interventionDate || !formData.startTime || !formData.endTime) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const report: InterventionReport = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      
      // Fill in defaults for required fields
      client: formData.client || '',
      reference: formData.reference || '',
      clientAddress: formData.clientAddress || '',
      clientContact: formData.clientContact || '',
      coordinates: formData.coordinates || '',
      
      technicians: formData.technicians || Array(8).fill(''),
      interventionDate: formData.interventionDate || '',
      startTime: formData.startTime || '',
      endTime: formData.endTime || '',
      
      interventionTypes: formData.interventionTypes || {
        traitement: false,
        controle: false,
        reclamation: false,
        visite: false
      },
      
      interventionNatures: formData.interventionNatures || {
        deratisation: false,
        desinsectisation: false,
        deratDesinsectAntiSerp: false,
        traitementAntiSerpent: false,
        reptiles: false,
        desinfection: false,
        autre: false
      },
      
      interventionZones: formData.interventionZones || {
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
      },
      
      travauxEffectues: formData.travauxEffectues || {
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
      },
      
      techniquesUtilisees: formData.techniquesUtilisees || {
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
      },
      
      produitsUtilises: formData.produitsUtilises || {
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
        nomProduits: formData.produitsUtilises?.nomProduits || ''
      },
      
      causesInfestation: formData.causesInfestation || {
        ras: false,
        hygiene: false,
        hermetisation: false,
        introductionEmballages: false,
        introductionMateriels: false,
        portesOuvertes: false
      },
      
      hygieneSite: formData.hygieneSite || {
        ras: false,
        nettoyageInsuffisant: false,
        denreesNues: false,
        poubelleOuverte: false,
        autres: false
      },
      
      incidentChantier: formData.incidentChantier || false,
      typeIncident: formData.typeIncident || '',
      actionsEntreprises: formData.actionsEntreprises || ''
    };

    try {
      // Save to localStorage
      saveReport(report);
      
      // TODO: Send email (implement backend endpoint)
      // await sendReportEmail(report);
      
      // Clear draft and reset form
      clearDraft();
      setFormData({});
      setCurrentStep(1);
      
      // Show success message
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
      
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Erreur lors de l\'envoi du rapport. Veuillez réessayer.');
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1ClientInfo data={formData} onChange={updateFormData} />;
      case 2:
        return <Step2Technicians data={formData} onChange={updateFormData} />;
      case 3:
        return <Step3InterventionType data={formData} onChange={updateFormData} />;
      case 4:
        return <Step4InterventionNature data={formData} onChange={updateFormData} />;
      case 5:
        return <Step5InterventionZones data={formData} onChange={updateFormData} />;
      case 6:
        return <Step6WorksPerformed data={formData} onChange={updateFormData} />;
      case 7:
        return <Step7TechniquesUsed data={formData} onChange={updateFormData} />;
      case 8:
        return <Step8ProductsUsed data={formData} onChange={updateFormData} />;
      case 9:
        return <Step9Results data={formData} onChange={updateFormData} />;
      case 10:
        return <Step10Security data={formData} onChange={updateFormData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {showSuccessMessage && (
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50">
            {t('reportSubmitted')}
          </div>
        )}

        {/* Wrapper with red border */}
        <div className="bg-white border-4 border-red-600 rounded-lg">
          <div className="p-6">
            <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS} />
            
            <div className="bg-white border-2 border-red-600 rounded-lg p-6 mb-6">
              {renderCurrentStep()}
            </div>

            {/* Navigation buttons */}
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  isRTL ? 'flex-row-reverse' : ''
                }`}
              >
                <ChevronLeft size={20} />
                <span>{t('previous')}</span>
              </button>

              <div className="flex items-center gap-4">
                {currentStep === TOTAL_STEPS ? (
                  <button
                    onClick={handleSubmit}
                    className={`flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors ${
                      isRTL ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <Send size={20} />
                    <span>{t('submit')}</span>
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    disabled={!canGoNext()}
                    className={`flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      isRTL ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span>{t('next')}</span>
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};