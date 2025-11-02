import React, { useState, ReactNode } from 'react';

interface CollapsibleProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-6 w-6 transform transition-transform duration-200 text-gray-400 group-hover:text-cyan-400 ${isOpen ? 'rotate-180' : ''}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

export const Collapsible: React.FC<CollapsibleProps> = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group w-full flex justify-between items-center px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500"
        aria-expanded={isOpen}
      >
        <h2 className="text-lg font-bold text-cyan-400">{title}</h2>
        <ChevronIcon isOpen={isOpen} />
      </button>
      {isOpen && (
        <div className="border-t border-gray-700">
          {children}
        </div>
      )}
    </div>
  );
};