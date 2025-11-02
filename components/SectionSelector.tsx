import React from 'react';

interface SectionSelectorProps {
  isLoading: boolean;
  detectedSections: string[];
  selectedSections: string[];
  onSelectionChange: (sectionTitle: string) => void;
}

export const SectionSelector: React.FC<SectionSelectorProps> = ({
  isLoading,
  detectedSections,
  selectedSections,
  onSelectionChange,
}) => {
  if (isLoading) {
    return <div className="text-center p-4 text-gray-400"><p>Analyzing sections...</p></div>;
  }

  if (detectedSections.length === 0) {
    return null;
  }

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      <h3 className="text-xl font-bold text-cyan-400 mb-2">Selective Section Regeneration</h3>
      <p className="text-gray-400 mb-6">Choose which sections to regenerate. Unchecked sections will be kept as-is.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {detectedSections.map((section) => (
          <label key={section} className="flex items-start p-3 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700/50 transition-colors">
            <input
              type="checkbox"
              checked={selectedSections.includes(section)}
              onChange={() => onSelectionChange(section)}
              className="mt-1 h-5 w-5 rounded bg-gray-700 border-gray-600 text-cyan-500 focus:ring-cyan-600 shrink-0"
            />
            <div className="ml-3">
              <span className="font-semibold text-gray-200">{section.replace(/#/g, '').trim()}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};
