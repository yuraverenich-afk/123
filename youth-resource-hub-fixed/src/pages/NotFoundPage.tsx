import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
        Page not found
      </h1>
      <p className="text-sm text-slate-700">
        The page you are looking for is not available. It might have moved or the
        address may be incorrect.
      </p>
      <Link
        to="/"
        className="focus-ring inline-flex items-center rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
      >
        Back to home
      </Link>
    </div>
  );
};

export default NotFoundPage;