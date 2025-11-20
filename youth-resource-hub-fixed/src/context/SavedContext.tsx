import React, { createContext, useContext, useEffect, useState } from 'react';

interface SavedContextValue {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  clearAll: () => void;
}

const SavedContext = createContext<SavedContextValue | undefined>(undefined);
const STORAGE_KEY = 'youth-resource-hub:saved';

export const SavedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedIds(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const isSaved = (id: string) => savedIds.includes(id);

  const toggleSaved = (id: string) => {
    setSavedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const clearAll = () => setSavedIds([]);

  return (
    <SavedContext.Provider value={{ savedIds, isSaved, toggleSaved, clearAll }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSavedResources = (): SavedContextValue => {
  const ctx = useContext(SavedContext);
  if (!ctx) {
    throw new Error('useSavedResources must be used within SavedProvider');
  }
  return ctx;
};
