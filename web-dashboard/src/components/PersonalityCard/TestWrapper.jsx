import React, { useEffect, useRef, useState } from 'react';
import TestNavigation from './TestNavigation.jsx';
import { storage } from '../../lib/storage.js';

const TestWrapper = ({
  title,
  titleIcons,
  testId,
  children,
  onPersistRemote = null, // Optional async callback(testId, results) when online
  onComplete = null,      // Optional callback(results) for parent/vetting hub
}) => {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showDevicePrompt, setShowDevicePrompt] = useState(false);
  const [isPrivateDevice, setIsPrivateDevice] = useState(() => {
    try {
      return window.localStorage.getItem('prefersPersistentStorage') === 'true';
    } catch {
      return false;
    }
  });
  const [statusNotice, setStatusNotice] = useState('');

  const hoverTimerRef = useRef(null);
  const menuContainerRef = useRef(null);
  const isLoggedIn = Boolean(user);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const handleLogout = () => {
    if (!isPrivateDevice) {
      try {
        window.sessionStorage.clear();
      } catch {
        // Ignore storage restrictions
      }
    }
    setUser(null);
    setDropdownOpen(false);
    setStatusNotice('Signed out. Local results remain on this device.');
  };

  const handleDeviceSelection = (isPrivate) => {
    setIsPrivateDevice(isPrivate);
    setShowDevicePrompt(false);
    try {
      if (isPrivate) {
        window.localStorage.setItem('prefersPersistentStorage', 'true');
      } else {
        window.localStorage.removeItem('prefersPersistentStorage');
      }
    } catch {
      // Ignore storage restrictions
    }
  };

  // Local/offline-friendly profile toggle until external auth is wired
  const handleLocalProfileToggle = () => {
    const guid =
      window.localStorage.getItem('raptor:user-guid') ||
      `local_${Date.now()}`;
    const localUser = {
      uid: guid,
      displayName: 'Local Member',
    };
    setUser(localUser);
    setShowDevicePrompt(true);
  };

  const handleTestComplete = async (results) => {
    const payload = {
      testId,
      completedAt: new Date().toISOString(),
      offlineSaved: !navigator.onLine,
      ...results,
    };

    // 1. Always save locally first so offline completion never fails
    try {
      await storage.set(`personality_test_${testId}`, JSON.stringify(payload));
      const targetWebStorage = isPrivateDevice ? window.localStorage : window.sessionStorage;
      targetWebStorage.setItem(`test_${testId}`, JSON.stringify(payload));
      setStatusNotice(
        navigator.onLine
          ? 'Saved locally.'
          : 'Offline mode: saved locally and ready to sync when reconnected.'
      );
    } catch (err) {
      console.warn('[TestWrapper] Local save warning:', err);
      setStatusNotice('Warning: could not persist result to browser storage.');
    }

    // 2. Attempt remote sync only if online and a handler is provided
    if (navigator.onLine && typeof onPersistRemote === 'function') {
      try {
        await onPersistRemote(testId, payload);
      } catch (err) {
        console.warn('[TestWrapper] Remote sync deferred:', err);
      }
    }

    if (typeof onComplete === 'function') {
      onComplete(payload);
    }
  };

  const handleMouseEnter = () => {
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setDropdownOpen(true);
    }, 150);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  const clampedProgress = Math.max(0, Math.min(100, Number(progress) || 0));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Fixed Top Bar + Progress */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="h-1.5 w-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-sky-400 transition-all duration-300"
            style={{ width: `${clampedProgress}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <TestNavigation />
            <h2 className="text-base font-semibold text-slate-100 sm:text-lg">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {titleIcons && (
              <img
                src={titleIcons}
                alt="Assessment badge"
                className="h-7 w-7 rounded object-cover"
              />
            )}

            {!isLoggedIn ? (
              <button
                type="button"
                onClick={handleLocalProfileToggle}
                className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Local Profile
              </button>
            ) : (
              <div
                ref={menuContainerRef}
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-label="User menu toggle"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-200 hover:border-slate-600"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{user?.displayName || 'Member'}</span>
                  <span className="text-slate-400">▾</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-lg border border-slate-800 bg-slate-900 py-1 text-xs shadow-lg">
                    <div className="border-b border-slate-800 px-3 py-2 text-slate-400">
                      Signed in as{' '}
                      <strong className="block text-slate-100">
                        {user?.displayName || 'Local Member'}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(false)}
                      className="block w-full px-3 py-2 text-left text-slate-200 hover:bg-slate-800"
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(false)}
                      className="block w-full px-3 py-2 text-left text-slate-200 hover:bg-slate-800"
                    >
                      Settings <span className="block text-[11px] text-slate-500">More coming</span>
                    </button>
                    <div className="my-1 border-t border-slate-800" />
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full px-3 py-2 text-left text-rose-400 hover:bg-slate-800"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Assessment Body */}
      <main className="flex-1 px-4 py-6">
        <div className="mx-auto max-w-3xl">
          {statusNotice && (
            <div className="mb-4 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs text-sky-300">
              {statusNotice}
            </div>
          )}

          {typeof children === 'function'
            ? children({
                updateProgress: setProgress,
                handleSubmit: handleTestComplete,
              })
            : children}
        </div>
      </main>

      {/* Device Storage Modal */}
      {showDevicePrompt && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-5 text-slate-100 shadow-xl">
            <h3 className="text-base font-semibold">Device Storage Preference</h3>
            <p className="mt-1 text-sm text-slate-400">
              Is this a private device? Choose whether test progress can stay saved locally.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleDeviceSelection(false)}
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                Temporary storage
              </button>
              <button
                type="button"
                onClick={() => handleDeviceSelection(true)}
                className="rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Yes, save on device
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-4 py-3 text-center text-xs text-slate-500">
        Assessments work offline and store progress locally until synced.
      </footer>
    </div>
  );
};

export default TestWrapper;