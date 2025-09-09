import React from 'react';

const SplashScreen = () => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-grad-page dark:bg-gray-950">
      <div className="relative">
        <div className="absolute -inset-6 blur-2xl opacity-60 bg-grad-brand animate-blob rounded-full" />
        <div className="relative card px-10 py-6 text-center">
          <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-grad-brand">Notes</div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">Loading your workspace…</div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
