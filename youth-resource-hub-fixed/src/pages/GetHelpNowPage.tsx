import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';

const GetHelpNowPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'Get Help Now' }]} />
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
          If you need help right now
        </h1>
        <p className="text-sm text-slate-700">
          This site is not an emergency service. If you are in immediate danger or
          need urgent medical help, call 911.
        </p>
      </header>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Mental health crisis</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>
              Call or text <strong>988</strong> for the Suicide &amp; Crisis Lifeline.
            </li>
            <li>Ask for a mobile crisis team if available in your area.</li>
          </ul>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">
            Safety from violence or harm
          </h2>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>
              If you are not safe where you are staying, call 911 or a trusted local
              domestic violence hotline.
            </li>
            <li>
              If you are connected to a case worker, you can also let them know that
              you do not feel safe.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default GetHelpNowPage;