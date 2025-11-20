import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';

const PrivacyPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'Privacy & Your Data' }]} />
      <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
        Privacy &amp; your data
      </h1>
      <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
        <p>
          This prototype does not send your answers or saved programs to a server.
          Everything stays in this browser’s local storage so that you can close the
          tab and return later on the same device.
        </p>
        <p>
          In a real implementation, youth and community partners would help design
          stronger data protections, including what information is collected, who can
          see it, and how it can be deleted.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPage;