import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';

const AboutPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'About' }]} />
      <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">About this hub</h1>
      <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
        <p>
          This Youth Resource Hub is a learning tool for a dissertation-in-practice.
          The goal is to imagine how a shared, trauma-aware directory might support
          youth and young adults who are building their lives after foster care.
        </p>
        <p>
          The programs listed here are examples only. In a real project, community
          partners and youth advisors would co-create the listings, language, and
          governance structure.
        </p>
      </section>
    </div>
  );
};

export default AboutPage;