import React, { useMemo } from 'react';
import resourcesData from '../data/resources.json';
import type { Resource } from '../types/resource';
import Breadcrumbs from '../components/Breadcrumbs';
import { useSavedResources } from '../context/SavedContext';
import ResourceCard from '../components/ResourceCard';

const SavedPage: React.FC = () => {
  const { savedIds, clearAll } = useSavedResources();
  const resources = resourcesData as Resource[];

  const savedResources = useMemo(
    () => resources.filter(resource => savedIds.includes(resource.id)),
    [resources, savedIds]
  );

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'Saved' }]} />
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
            Saved programs
          </h1>
          <p className="text-sm text-slate-700">
            Items you save on this device appear here. Clearing saved programs only
            affects this browser.
          </p>
        </div>
        {savedResources.length > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="focus-ring inline-flex items-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear saved
          </button>
        )}
      </header>

      {savedResources.length === 0 ? (
        <p className="text-sm text-slate-700">
          You have not saved any programs yet. When you see something that looks
          helpful, use the <strong>Save</strong> button to keep it here.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {savedResources.map(resource => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedPage;