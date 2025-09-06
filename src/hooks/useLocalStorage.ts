import { useState, useEffect } from 'react';
import { InterventionReport } from '../types';

const STORAGE_KEY = 'pest-intervention-reports';
const DRAFT_KEY = 'pest-intervention-draft';

export const useLocalStorage = () => {
  const [reports, setReports] = useState<InterventionReport[]>([]);

  useEffect(() => {
    const savedReports = localStorage.getItem(STORAGE_KEY);
    if (savedReports) {
      try {
        setReports(JSON.parse(savedReports));
      } catch (error) {
        console.error('Error parsing saved reports:', error);
      }
    }
  }, []);

  const saveReport = (report: InterventionReport) => {
    const updatedReports = [...reports, report];
    setReports(updatedReports);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
  };

  const deleteReport = (id: string) => {
    const updatedReports = reports.filter(report => report.id !== id);
    setReports(updatedReports);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
  };

  const saveDraft = (draft: Partial<InterventionReport>) => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  };

  const loadDraft = (): Partial<InterventionReport> | null => {
    const savedDraft = localStorage.getItem(DRAFT_KEY);
    if (savedDraft) {
      try {
        return JSON.parse(savedDraft);
      } catch (error) {
        console.error('Error parsing draft:', error);
        return null;
      }
    }
    return null;
  };

  const clearDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
  };

  return {
    reports,
    saveReport,
    deleteReport,
    saveDraft,
    loadDraft,
    clearDraft
  };
};