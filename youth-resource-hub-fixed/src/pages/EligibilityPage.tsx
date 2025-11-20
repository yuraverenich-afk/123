import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import EligibilityWizard from '../components/EligibilityWizard';

const EligibilityPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'Check Eligibility' }]} />
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
          Gently explore possible eligibility
        </h1>
        <p className="text-sm text-slate-700">
          This tool gives you a rough idea of programs that may be a good match based
          on what you share. It does not collect or send your answers anywhere.
        </p>
      </header>
      <EligibilityWizard />
    </div>
  );
};

export default EligibilityPage;