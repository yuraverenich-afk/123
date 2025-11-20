import React from 'react';

const SkipToContent: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus-ring fixed left-2 top-2 z-50 rounded bg-white px-3 py-2 text-sm font-medium text-slate-900 shadow"
    >
      Skip to main content
    </a>
  );
};

export default SkipToContent;