import React from 'react';

const Modal = ({ open, title, children, onClose, actions }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Close"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md glass rounded-2xl shadow-xl animate-fade-in-up"
      >
        <div className="p-6">
          {title && (
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {title}
            </h3>
          )}
          <div className="text-sm text-gray-700 dark:text-gray-300">
            {children}
          </div>
          <div className="mt-6 flex items-center justify-end gap-2">
            {actions}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
