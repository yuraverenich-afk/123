import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-600 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            This hub is a demonstration site for the study county. It does not replace
            emergency services. If you are in immediate danger, call 911.
          </p>
          <div className="flex gap-4">
            <Link to="/about" className="text-teal-700 hover:text-teal-800">
              About
            </Link>
            <Link to="/privacy" className="text-teal-700 hover:text-teal-800">
              Privacy &amp; Your Data
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;