import React, { useMemo, useState } from 'react';
import resourcesData from '../data/resources.json';
import type { Resource, ResourceCategory } from '../types/resource';
import ResourceCard from '../components/ResourceCard';
import FilterBar from '../components/FilterBar';
import Breadcrumbs from '../components/Breadcrumbs';

const FindHelpPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ResourceCategory | 'All'>('All');
  const [onlyFosterAlumni, setOnlyFosterAlumni] = useState(false);

  const resources = resourcesData as Resource[];

  const filtered = useMemo(() => {
    return resources.filter(resource => {
      if (category !== 'All' && resource.category !== category) {
        return false;
      }

      if (onlyFosterAlumni && !resource.for_foster_alumni) {
        return false;
      }

      if (!search.trim()) return true;

      const haystack = (
        resource.name +
        ' ' +
        resource.provider +
        ' ' +
        resource.category +
        ' ' +
        resource.description +
        ' ' +
        resource.tags.join(' ')
      )
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ');

      const query = search.toLowerCase().trim();
      return haystack.includes(query);
    });
  }, [resources, category, search, onlyFosterAlumni]);

  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: 'Find Help' }]} />
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
          Browse supports and programs
        </h1>
        <p className="text-sm text-slate-700">
          Start with a quick search or filter. You can always click into a program to
          see more details or save it for later.
        </p>
      </header>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        onlyFosterAlumni={onlyFosterAlumni}
        onOnlyFosterAlumniChange={setOnlyFosterAlumni}
      />

      <section aria-label="Search results">
        <p className="mb-3 text-xs text-slate-600">
          Showing {filtered.length} result{filtered.length === 1 ? '' : 's'}.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map(resource => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default FindHelpPage;