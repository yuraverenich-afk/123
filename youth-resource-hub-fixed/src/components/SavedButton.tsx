import React from 'react';
import { useSavedResources } from '../context/SavedContext';

interface SavedButtonProps {
  resourceId: string;
}

const SavedButton: React.FC<SavedButtonProps> = ({ resourceId }) => {
  const { isSaved, toggleSaved } = useSavedResources();
  const saved = isSaved(resourceId);

  const baseClasses =
    'focus-ring inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ';
  const classes = saved
    ? baseClasses + 'border-teal-700 bg-teal-50 text-teal-800'
    : baseClasses + 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50';

  return (
    <button
      type="button"
      onClick={() => toggleSaved(resourceId)}
      className={classes}
      aria-pressed={saved}
    >
      {saved ? 'Saved' : 'Save'}
    </button>
  );
};

export default SavedButton;