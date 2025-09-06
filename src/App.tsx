import React, { useState } from 'react';
import { Header } from './components/Header';
import { InterventionForm } from './components/InterventionForm';
import { ReportHistory } from './components/ReportHistory';

type View = 'form' | 'history';

function App() {
  const [currentView, setCurrentView] = useState<View>('form');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      
      {currentView === 'form' ? (
        <InterventionForm />
      ) : (
        <ReportHistory />
      )}
    </div>
  );
}

export default App;