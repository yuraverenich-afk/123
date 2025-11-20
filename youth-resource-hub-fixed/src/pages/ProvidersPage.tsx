import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';

const ProvidersPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'For Providers' }]} />
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
          For providers, case workers, and allies
        </h1>
        <p className="text-sm text-slate-700">
          This prototype shows how a shared, trauma-aware directory could support warm
          handoffs for young adults, especially people leaving foster care.
        </p>
      </header>
      <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
        <p>
          You can use this site as if you were sitting next to a young person:
          searching for options together, saving items, and reading eligibility
          language out loud in plain words.
        </p>
        <p>
          In a real implementation, providers would be able to log in, suggest edits,
          and flag changes to programs. For now, information is sample data only.
        </p>
      </section>
    </div>
  );
};

export default ProvidersPage;