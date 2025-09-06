import React from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const STEP_NAMES = [
  'clientInfo',
  'technicians',
  'interventionType',
  'interventionNature',
  'zones',
  'works',
  'techniques',
  'products',
  'results',
  'security'
] as const;

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  const { t, isRTL } = useLanguage();

  return (
    <div className="w-full bg-white border-2 border-red-600 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">
          {t('steps')[STEP_NAMES[currentStep - 1]]}
        </h2>
        <span className="text-sm font-semibold text-red-600">
          {currentStep} / {totalSteps}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className="bg-red-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step indicators */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <div
              key={stepNumber}
              className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                isCompleted
                  ? 'bg-red-600 border-red-600 text-white'
                  : isCurrent
                  ? 'border-red-600 bg-white text-red-600'
                  : 'border-gray-300 bg-gray-100 text-gray-400'
              } transition-all duration-200`}
            >
              {isCompleted ? (
                <Check size={16} />
              ) : (
                <span className="text-sm font-bold">{stepNumber}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};