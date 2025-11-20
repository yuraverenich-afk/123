import React from 'react';
import { Link, useParams } from 'react-router-dom';
import resourcesData from '../data/resources.json';
import type { Resource } from '../types/resource';
import SavedButton from '../components/SavedButton';
import Breadcrumbs from '../components/Breadcrumbs';

const ResourceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const resources = resourcesData as Resource[];
  const resource = resources.find(item => item.id === id);

  if (!resource) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-slate-800">We could not find that program.</p>
        <Link to="/find-help" className="text-sm font-medium text-teal-700">
          Back to all programs
        </Link>
      </div>
    );
  }

  const lastUpdated = new Date(resource.last_verified);

  return (
    <div className="space-y-4">
      <Breadcrumbs
        items={[
          { label: 'Find Help', to: '/find-help' },
          { label: resource.name },
        ]}
      />

      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
            {resource.name}
          </h1>
          <p className="mt-1 text-sm text-slate-700">{resource.provider}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
            {resource.category}
          </p>
        </div>
        <SavedButton resourceId={resource.id} />
      </header>

      <section className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <article className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">What they offer</h2>
            <p className="mt-1 text-sm text-slate-700">{resource.description}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {resource.services_offered.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Who it may help</h2>
            <p className="mt-1 text-sm text-slate-700">{resource.eligibility_summary}</p>
            <p className="mt-2 text-sm text-slate-700">{resource.eligibility_details}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              What it might cost
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              <span className="font-semibold">{resource.cost.level}</span>
              {resource.cost.details ? ' – ' + resource.cost.details : null}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">What to bring</h2>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {resource.documentation_required.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <aside className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Contact</h2>
            <p className="mt-1 text-sm text-slate-700">
              {resource.location.address_line1}
              {resource.location.address_line2
                ? ', ' + resource.location.address_line2
                : ''}
              , {resource.location.city}, {resource.location.state}{' '}
              {resource.location.zip}
            </p>
            {resource.contact.phone && (
              <p className="mt-1 text-sm">
                Phone:{' '}
                <a
                  href={`tel:${resource.contact.phone}`}
                  className="text-teal-700 hover:text-teal-800"
                >
                  {resource.contact.phone}
                </a>
              </p>
            )}
            {resource.contact.email && (
              <p className="mt-1 text-sm">
                Email:{' '}
                <a
                  href={`mailto:${resource.contact.email}`}
                  className="text-teal-700 hover:text-teal-800"
                >
                  {resource.contact.email}
                </a>
              </p>
            )}
            {resource.contact.website_url && (
              <p className="mt-1 text-sm">
                Website:{' '}
                <a
                  href={resource.contact.website_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-teal-700 hover:text-teal-800"
                >
                  Open site in new tab
                </a>
              </p>
            )}
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Hours</h2>
            <p className="mt-1 text-sm text-slate-700">{resource.hours}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">Accessibility</h2>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {resource.accessibility_features.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-slate-500">
            Last verified{' '}
            <time dateTime={resource.last_verified}>
              {lastUpdated.toLocaleDateString()}
            </time>
            . Information can change; consider calling ahead.
          </p>
        </aside>
      </section>
    </div>
  );
};

export default ResourceDetailPage;