import React from 'react';
import { DetectedStyles, SelectedStyles } from '../types';

interface StyleExtractorProps {
  isLoading: boolean;
  detectedStyles: DetectedStyles | null;
  selectedStyles: SelectedStyles;
  onSelectionChange: (styleKey: keyof DetectedStyles) => void;
}

const styleConfig: { [key in keyof DetectedStyles]: { label: string; description: string } } = {
  banner: { label: 'Banner Image/Logo', description: 'The main image or logo from the top of the reference.' },
  badges: { label: 'Status Badges', description: 'Badges for build status, licenses, version, etc.' },
  toc: { label: 'Table of Contents', description: 'A clickable table of contents near the top.' },
  sectionTitle: { label: 'Section Title Style', description: 'The heading style (e.g., "## 1. Introduction").' },
  formattingPatterns: { label: 'Formatting Conventions', description: 'Patterns like notes in blockquotes or specific list styles.' },
};

export const StyleExtractor: React.FC<StyleExtractorProps> = ({
  isLoading,
  detectedStyles,
  selectedStyles,
  onSelectionChange,
}) => {
  if (isLoading) {
    return (
      <div className="text-center p-4 text-gray-400">
        <p>Analyzing style reference...</p>
      </div>
    );
  }

  if (!detectedStyles || Object.values(detectedStyles).every(style => !style.found)) {
    return null; // Don't render anything if no styles were detected or if detection hasn't run
  }

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      <h3 className="text-xl font-bold text-cyan-400 mb-2">Selective Style Extraction</h3>
      <p className="text-gray-400 mb-6">We've detected the following style elements. Choose which ones to apply.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Checklist */}
        <div className="flex flex-col gap-4">
          {/* FIX: Use a typesafe iteration over object keys to prevent type errors. */}
          {(Object.keys(styleConfig) as Array<keyof DetectedStyles>).map((styleKey) => {
            if (detectedStyles?.[styleKey]?.found) {
              return (
                <label key={styleKey} className="flex items-start p-3 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={!!selectedStyles[styleKey]}
                    onChange={() => onSelectionChange(styleKey)}
                    className="mt-1 h-5 w-5 rounded bg-gray-700 border-gray-600 text-cyan-500 focus:ring-cyan-600"
                  />
                  <div className="ml-4">
                    <span className="font-semibold text-gray-200">{styleConfig[styleKey].label}</span>
                    <p className="text-sm text-gray-400">{styleConfig[styleKey].description}</p>
                  </div>
                </label>
              );
            }
            return null;
          })}
        </div>

        {/* Live Preview */}
        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
            <h4 className="text-lg font-semibold text-gray-300 mb-3">Preview</h4>
            <div className="space-y-4">
                {/* FIX: Use a typesafe iteration over object keys to prevent type errors. */}
                {(Object.keys(selectedStyles) as Array<keyof DetectedStyles>).map(styleKey => {
                    if(selectedStyles[styleKey] && detectedStyles?.[styleKey]?.found){
                        const previewContent = detectedStyles[styleKey]?.markdown || detectedStyles[styleKey]?.example || detectedStyles[styleKey]?.description || `Style: ${detectedStyles[styleKey]?.style}`;
                        return (
                            <div key={styleKey}>
                                <p className="text-sm font-bold text-cyan-400 mb-1">{styleConfig[styleKey].label}</p>
                                <pre className="whitespace-pre-wrap break-words font-mono text-xs text-gray-300 bg-gray-800 p-2 rounded">{previewContent}</pre>
                            </div>
                        )
                    }
                    return null;
                })}
                {Object.values(selectedStyles).every(v => !v) && <p className="text-gray-500 text-sm">Select a style element to see a preview.</p>}
            </div>
        </div>
      </div>
    </div>
  );
};
