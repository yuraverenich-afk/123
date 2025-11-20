import React from 'react';
import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  if (!items.length) return null;

  return (
    <nav className="mb-3 text-xs text-slate-600" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link to="/" className="text-teal-700 hover:text-teal-800">
            Home
          </Link>
          <span className="mx-1">/</span>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} aria-current={isLast ? 'page' : undefined}>
              {item.to && !isLast ? (
                <>
                  <Link to={item.to} className="text-teal-700 hover:text-teal-800">
                    {item.label}
                  </Link>
                  <span className="mx-1">/</span>
                </>
              ) : (
                <span className="font-medium text-slate-800">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;