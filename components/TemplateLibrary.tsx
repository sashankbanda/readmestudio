import React from 'react';
import { TEMPLATES } from '../constants';

interface TemplateLibraryProps {
  onSelectTemplate: (templateContent: string) => void;
}

export const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ onSelectTemplate }) => {
  return (
    <div className="mb-4">
      <p className="text-sm font-semibold text-gray-400 mb-2">
        Don't have a README? Start with a template:
      </p>
      <div className="flex flex-wrap gap-2">
        {Object.values(TEMPLATES).map(template => (
          <button
            key={template.name}
            onClick={() => onSelectTemplate(template.content)}
            className="px-3 py-1 text-sm font-medium text-cyan-200 bg-gray-700 rounded-md hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transition-all"
          >
            {template.name}
          </button>
        ))}
      </div>
    </div>
  );
};
