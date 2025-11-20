import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinkClasses =
  'inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-slate-700 hover:text-slate-900 hover:border-slate-300';
const navLinkActiveClasses =
  'inline-flex items-center border-b-2 border-teal-600 px-1 pt-1 text-sm font-medium text-slate-900';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-left no-underline">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
            Y
          </span>
          <span className="flex flex-col">
            <span className="text-base font-semibold text-slate-900">
              Youth Resource Hub
            </span>
            <span className="text-xs text-slate-600">Serving the study county</span>
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex" aria-label="Main navigation">
          <NavLink
            to="/find-help"
            className={({ isActive }) =>
              isActive ? navLinkActiveClasses : navLinkClasses
            }
          >
            Find Help
          </NavLink>
          <NavLink
            to="/eligibility"
            className={({ isActive }) =>
              isActive ? navLinkActiveClasses : navLinkClasses
            }
          >
            Check Eligibility
          </NavLink>
          <NavLink
            to="/providers"
            className={({ isActive }) =>
              isActive ? navLinkActiveClasses : navLinkClasses
            }
          >
            For Providers
          </NavLink>
          <NavLink
            to="/get-help-now"
            className={({ isActive }) =>
              isActive ? navLinkActiveClasses : navLinkClasses
            }
          >
            Get Help Now
          </NavLink>
          <NavLink
            to="/saved"
            className={({ isActive }) =>
              isActive ? navLinkActiveClasses : navLinkClasses
            }
          >
            Saved
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;