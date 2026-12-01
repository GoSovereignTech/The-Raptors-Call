import React, { useState } from 'react';
import TestNavigation from './TestNavigation.jsx';

const ComingSoonPersonalityTest = ({ testTitle = 'Coming Soon' }) => {
  const [isPrivateDevice, setIsPrivateDevice] = useState(() => {
    try {
      return window.localStorage.getItem('prefersPersistentStorage') === 'true';
    } catch {
      return false;
    }
  });

  const handleTogglePrivate = (checked) => {
    setIsPrivateDevice(checked);
    try {
      if (checked) {
        window.localStorage.setItem('prefersPersistentStorage', 'true');
      } else {
        window.localStorage.removeItem('prefersPersistentStorage');
      }
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 px-4 py-3">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
          <TestNavigation />
          <h2 className="text-base font-semibold text-slate-100 sm:text-lg">
            {testTitle}
          </h2>
          <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-400">
            Offline Ready
          </span>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-center space-y-3">
          <h3 className="text-lg font-semibold text-slate-100">Coming Soon</h3>
          <p className="text-sm text-slate-400">
            This assessment module is being finalized and will work offline once enabled.
          </p>

          <label className="mt-3 inline-flex items-center gap-2 text-xs text-slate-400">
            <input
              type="checkbox"
              checked={isPrivateDevice}
              onChange={(e) => handleTogglePrivate(e.target.checked)}
              className="h-4 w-4 rounded border-slate-700 bg-slate-950"
            />
            Save preferences on this private device
          </label>
        </div>
      </main>
    </div>
  );
};

export default ComingSoonPersonalityTest;