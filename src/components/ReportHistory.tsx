import React, { useState } from 'react';
import { Download, Trash2, Calendar, User } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { InterventionReport } from '../types';
import { jsPDF } from 'jspdf';

export const ReportHistory: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const { reports, deleteReport } = useLocalStorage();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (window.confirm(t('confirmDelete'))) {
      deleteReport(id);
    }
  };

  const handleDownloadPDF = (report: InterventionReport) => {
    const doc = new jsPDF();
    const content = generateReportContent(report);

    // Découpe le contenu pour ne pas dépasser la largeur de la page
    const lines = doc.splitTextToSize(content, 180);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(lines, 10, 10);

    // Sauvegarde le fichier PDF
    doc.save(`rapport-${report.client}-${report.interventionDate}.pdf`);
  };

  const generateReportContent = (report: InterventionReport) => {
    return `
RAPPORT D'INTERVENTION - PEST MAROC HYGIENE
==========================================

INFORMATIONS GÉNÉRALES
Client: ${report.client}
Référence: ${report.reference}
Adresse: ${report.clientAddress}
Contact: ${report.clientContact}
Coordonnées: ${report.coordinates}
Date: ${new Date(report.createdAt).toLocaleDateString('fr-FR')}

INTERVENTION
Date: ${report.interventionDate}
Heure début: ${report.startTime}
Heure fin: ${report.endTime}

TECHNICIENS
${report.technicians.filter(t => t.trim()).map((tech, i) => `${i + 1}. ${tech}`).join('\n')}

TYPE D'INTERVENTION
${Object.entries(report.interventionTypes)
  .filter(([_, value]) => value)
  .map(([key]) => `- ${key}`)
  .join('\n')}

NATURE DE L'INTERVENTION
${Object.entries(report.interventionNatures)
  .filter(([_, value]) => value)
  .map(([key]) => `- ${key}`)
  .join('\n')}

ZONES D'INTERVENTION
${Object.entries(report.interventionZones)
  .filter(([_, value]) => value)
  .map(([key]) => `- ${key}`)
  .join('\n')}

TRAVAUX EFFECTUÉS
${Object.entries(report.travauxEffectues)
  .filter(([_, value]) => value)
  .map(([key]) => `- ${key}`)
  .join('\n')}

TECHNIQUES UTILISÉES
${Object.entries(report.techniquesUtilisees)
  .filter(([_, value]) => value)
  .map(([key]) => `- ${key}`)
  .join('\n')}

PRODUITS UTILISÉS
${Object.entries(report.produitsUtilises)
  .filter(([key, value]) => key !== 'nomProduits' && value)
  .map(([key]) => `- ${key}`)
  .join('\n')}
${report.produitsUtilises.nomProduits ? `Nom des produits: ${report.produitsUtilises.nomProduits}` : ''}

RÉSULTATS
Causes infestation:
${Object.entries(report.causesInfestation)
  .filter(([_, value]) => value)
  .map(([key]) => `- ${key}`)
  .join('\n')}

Hygiène du site:
${Object.entries(report.hygieneSite)
  .filter(([_, value]) => value)
  .map(([key]) => `- ${key}`)
  .join('\n')}

SÉCURITÉ
Incident: ${report.incidentChantier ? 'Oui' : 'Non'}
${report.incidentChantier ? `
Type: ${report.typeIncident}
Actions: ${report.actionsEntreprises}
` : ''}
`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(
      isRTL ? 'ar-MA' : 'fr-FR',
      {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Wrapper with red border */}
        <div className="bg-white border-4 border-red-600 rounded-lg">
          <div className="p-6">
            <h1
              className={`text-3xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-red-600 ${
                isRTL ? 'text-right' : 'text-left'
              }`}
            >
              {t('historyTitle')}
            </h1>

            {reports.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                  <Calendar size={32} className="text-gray-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  {t('noReports')}
                </h3>
              </div>
            ) : (
              <div className="grid gap-6">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="bg-white border-2 border-red-600 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div
                      className={`flex items-center justify-between ${
                        isRTL ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <div
                        className={`flex items-center gap-4 ${
                          isRTL ? 'flex-row-reverse' : ''
                        }`}
                      >
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                          <User size={24} className="text-red-600" />
                        </div>
                        <div className={isRTL ? 'text-right' : 'text-left'}>
                          <h3 className="text-xl font-bold text-gray-900">
                            {t('clientLabel')} {report.client}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {t('reportFrom')} {formatDate(report.createdAt)}
                          </p>
                          <p className="text-sm text-gray-600">
                            {t('interventionDate')}: {report.interventionDate}
                          </p>
                          {report.reference && (
                            <p className="text-sm text-gray-600">
                              {t('reference')}: {report.reference}
                            </p>
                          )}
                        </div>
                      </div>

                      <div
                        className={`flex items-center gap-3 ${
                          isRTL ? 'flex-row-reverse' : ''
                        }`}
                      >
                        <button
                          onClick={() => handleDownloadPDF(report)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                          title={t('downloadPdf')}
                        >
                          <Download size={18} />
                          <span className="hidden sm:inline">
                            {t('downloadPdf')}
                          </span>
                        </button>

                        <button
                          onClick={() => handleDelete(report.id)}
                          disabled={deletingId === report.id}
                          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                          title={t('deleteReport')}
                        >
                          <Trash2 size={18} />
                          <span className="hidden sm:inline">
                            {t('deleteReport')}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Quick summary */}
                    <div
                      className={`mt-4 pt-4 border-t border-red-200 ${
                        isRTL ? 'text-right' : 'text-left'
                      }`}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-semibold">
                            {t('clientAddress')}:
                          </span>
                          <p className="truncate">{report.clientAddress}</p>
                        </div>
                        <div>
                          <span className="font-semibold">
                            {t('clientContact')}:
                          </span>
                          <p>{report.clientContact}</p>
                        </div>
                        <div>
                          <span className="font-semibold">Durée:</span>
                          <p>
                            {report.startTime} - {report.endTime}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
