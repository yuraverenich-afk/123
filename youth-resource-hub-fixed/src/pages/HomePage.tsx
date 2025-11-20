import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-gradient-to-r from-teal-600 to-teal-700 px-5 py-6 text-white shadow-sm sm:px-8">
        <h1 className="text-2xl font-semibold sm:text-3xl">
          Youth Resource Hub – Study County
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-teal-50 sm:text-base">
          One place to see programs that support young adults, especially people with
          lived experience in foster care or similar systems. This site is for
          practice and learning, not an official government tool.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/find-help"
            className="focus-ring inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm hover:bg-teal-50"
          >
            Browse programs
          </Link>
          <Link
            to="/eligibility"
            className="focus-ring inline-flex items-center rounded-md border border-teal-100 bg-transparent px-4 py-2 text-sm font-semibold text-white hover:bg-teal-600"
          >
            Check eligibility gently
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">For young adults</h2>
          <p className="mt-1 text-sm text-slate-700">
            Explore housing, work, school, and wellbeing supports. You can save
            programs to look at later.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">For staff &amp; allies</h2>
          <p className="mt-1 text-sm text-slate-700">
            Use this as a quick warm handoff tool when you are sitting with a young
            person, or to learn about local partners.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">For this dissertation</h2>
          <p className="mt-1 text-sm text-slate-700">
            This site is part of a simulation for a dissertation-in-practice focused on
            youth aging out of care. Data and listings are sample only.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;