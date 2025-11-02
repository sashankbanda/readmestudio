import React, { useState, useMemo } from 'react';
import { BADGE_TEMPLATES } from '../constants';
import { BadgeTemplate } from '../types';

interface BadgeGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (markdown: string) => void;
}

export const BadgeGenerator: React.FC<BadgeGeneratorProps> = ({ isOpen, onClose, onInsert }) => {
  const [githubUser, setGithubUser] = useState('');
  const [githubRepo, setGithubRepo] = useState('');
  const [selectedBadges, setSelectedBadges] = useState<string[]>([]);

  const previewMarkdown = useMemo(() => {
    if (!githubUser || !githubRepo || selectedBadges.length === 0) {
      return '';
    }
    return selectedBadges
      .map(id => {
        const template = BADGE_TEMPLATES.find(t => t.id === id);
        return template ? template.markdown(githubUser, githubRepo) : '';
      })
      .join(' ');
  }, [githubUser, githubRepo, selectedBadges]);

  const toggleBadge = (id: string) => {
    setSelectedBadges(prev =>
      prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]
    );
  };
  
  const handleInsert = () => {
    if (previewMarkdown) {
        onInsert(previewMarkdown + '\n\n');
    }
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-lg bg-gray-900 border-l border-gray-700 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700 shrink-0">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Badge Generator</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Content */}
            <div className="flex-grow p-6 overflow-y-auto space-y-8">
                {/* Inputs */}
                <div>
                    <h3 className="text-xl font-bold text-gray-200 mb-4">GitHub Repository</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="githubUser" className="block text-sm font-medium text-gray-400 mb-1">Username</label>
                            <input
                                id="githubUser"
                                type="text"
                                value={githubUser}
                                onChange={e => setGithubUser(e.target.value)}
                                placeholder="e.g., octocat"
                                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="githubRepo" className="block text-sm font-medium text-gray-400 mb-1">Repository</label>
                            <input
                                id="githubRepo"
                                type="text"
                                value={githubRepo}
                                onChange={e => setGithubRepo(e.target.value)}
                                placeholder="e.g., Hello-World"
                                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Badge Selection */}
                <div>
                    <h3 className="text-xl font-bold text-gray-200 mb-4">Select Badges</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {BADGE_TEMPLATES.map(template => (
                            <label key={template.id} className="flex items-center p-3 bg-gray-800/50 rounded-lg cursor-pointer hover:bg-gray-800 transition-colors">
                                <input
                                    type="checkbox"
                                    checked={selectedBadges.includes(template.id)}
                                    onChange={() => toggleBadge(template.id)}
                                    className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-orange-500 focus:ring-orange-600"
                                />
                                <span className="ml-3 font-semibold text-gray-200">{template.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                 {/* Preview */}
                <div>
                     <h3 className="text-xl font-bold text-gray-200 mb-4">Live Preview</h3>
                     <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg min-h-[60px] flex items-center justify-center">
                        {previewMarkdown ? (
                            <div className="space-x-2">
                                {selectedBadges.map(id => {
                                    const template = BADGE_TEMPLATES.find(t => t.id === id);
                                    if (!template) return null;
                                    // Extract the image URL from the markdown for preview
                                    const match = template.markdown(githubUser, githubRepo).match(/!\[.*?\]\((.*?)\)/);
                                    const imgSrc = match ? match[1] : '';
                                    return <img key={id} src={imgSrc} alt={template.label} />;
                                })}
                            </div>
                        ) : (
                            <p className="text-gray-500">Enter details and select badges to see a preview.</p>
                        )}
                     </div>
                </div>
            </div>
            
            {/* Footer / Action */}
            <div className="p-4 border-t border-gray-700 shrink-0">
                <button 
                    onClick={handleInsert}
                    disabled={!previewMarkdown}
                    className="w-full px-4 py-3 font-semibold text-white bg-orange-600 rounded-md hover:bg-orange-700 focus:outline-none disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                    Insert Badges
                </button>
            </div>
        </div>
      </div>
    </>
  );
};
