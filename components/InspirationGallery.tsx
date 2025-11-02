import React, { useState, useMemo } from 'react';
import { INSPIRATION_TEMPLATES } from '../constants';
import { InspirationTemplate, InspirationCategory, ImportedLayoutPart } from '../types';
import { marked } from 'marked';
import { analyzeImportedLayout } from '../services/geminiService';

// --- Child Components ---

const InspirationCard: React.FC<{ template: InspirationTemplate; onUse: (template: InspirationTemplate) => void; }> = ({ template, onUse }) => {
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden group transition-all hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="h-48 overflow-hidden">
                <img src={template.previewImage} alt={template.title} className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg text-gray-100 truncate">{template.title}</h3>
                <p className="text-sm text-cyan-400">{template.category}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                    {template.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-xs bg-gray-700 text-gray-300 rounded-full">#{tag}</span>
                    ))}
                </div>
            </div>
            <div className="p-2 bg-gray-900/50">
                 <button onClick={() => onUse(template)} className="w-full px-4 py-2 text-sm font-semibold text-white bg-cyan-600 rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-all">
                    Use This Layout
                </button>
            </div>
        </div>
    );
};

// --- Main Gallery Component ---

interface InspirationGalleryProps {
  isOpen: boolean;
  onClose: () => void;
  onUseLayout: (template: InspirationTemplate) => void;
  onApplyImportedLayout: (markdown: string) => void;
}

type ActiveTab = 'Gallery' | 'Drop & Adapt';
const CATEGORIES: InspirationCategory[] = ['Portfolio', 'Open Source', 'Minimal', 'Dark', 'Fancy'];

export const InspirationGallery: React.FC<InspirationGalleryProps> = ({ isOpen, onClose, onUseLayout, onApplyImportedLayout }) => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('Gallery');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<InspirationCategory | 'All'>('All');
    
    // State for Drop & Adapt
    const [githubUrl, setGithubUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fetchedMarkdown, setFetchedMarkdown] = useState<string | null>(null);
    const [analyzedParts, setAnalyzedParts] = useState<ImportedLayoutPart[]>([]);
    const [selectedParts, setSelectedParts] = useState<string[]>([]);

    const filteredTemplates = useMemo(() => {
        return INSPIRATION_TEMPLATES.filter(template => {
            const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
            const matchesSearch = searchTerm === '' || 
                                  template.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                  template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
            return matchesCategory && matchesSearch;
        });
    }, [searchTerm, selectedCategory]);

    const handleFetchReadme = async () => {
        if (!githubUrl.startsWith('https://github.com/')) {
            setError('Please enter a valid GitHub repository URL.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setFetchedMarkdown(null);
        setAnalyzedParts([]);
        setSelectedParts([]);

        try {
            const urlParts = githubUrl.replace('https://github.com/', '').split('/');
            const user = urlParts[0];
            const repo = urlParts[1].split('/')[0]; // Clean up repo name
            if (!user || !repo) throw new Error('Invalid URL format.');
            
            // Try fetching from 'main' branch first
            let response = await fetch(`https://raw.githubusercontent.com/${user}/${repo}/main/README.md`);
            
            // If 'main' fails, fall back to 'master'
            if (!response.ok) {
                response = await fetch(`https://raw.githubusercontent.com/${user}/${repo}/master/README.md`);
            }

            if (!response.ok) {
                throw new Error(`Could not fetch README. Status: ${response.status}. Checked 'main' and 'master' branches.`);
            }
            
            const markdown = await response.text();
            setFetchedMarkdown(markdown);
            
            const parts = await analyzeImportedLayout(markdown);
            setAnalyzedParts(parts);
            setSelectedParts(parts.map(p => p.name)); // Select all by default

        } catch (e: any) {
            setError(e.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const togglePartSelection = (partName: string) => {
        setSelectedParts(prev => 
            prev.includes(partName) 
                ? prev.filter(p => p !== partName)
                : [...prev, partName]
        );
    };
    
    const handleApplySelection = () => {
        const finalMarkdown = analyzedParts
            .filter(part => selectedParts.includes(part.name))
            .map(part => part.markdown)
            .join('\n\n---\n\n');
        onApplyImportedLayout(finalMarkdown);
    };

    const renderedImportedHtml = useMemo(() => {
        if (fetchedMarkdown) {
          const dirtyHtml = marked.parse(fetchedMarkdown);
          return typeof dirtyHtml === 'string' ? dirtyHtml : '';
        }
        return '';
    }, [fetchedMarkdown]);

    return (
    <>
        <div 
            className={`fixed inset-0 bg-black/70 z-40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={onClose}
        />
        <div
            className={`fixed inset-y-0 right-0 w-full max-w-5xl bg-gray-900 border-l border-gray-700 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
            <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-700 shrink-0">
                    <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Inspiration Gallery</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                {/* Tabs */}
                 <div className="p-4 border-b border-gray-700">
                    <div className="flex space-x-2 bg-gray-800 p-1 rounded-lg">
                        <button onClick={() => setActiveTab('Gallery')} className={`w-full py-2 rounded-md transition-colors text-sm font-semibold ${activeTab === 'Gallery' ? 'bg-cyan-600 text-white' : 'hover:bg-gray-700'}`}>Curated Gallery</button>
                        <button onClick={() => setActiveTab('Drop & Adapt')} className={`w-full py-2 rounded-md transition-colors text-sm font-semibold ${activeTab === 'Drop & Adapt' ? 'bg-cyan-600 text-white' : 'hover:bg-gray-700'}`}>Drop & Adapt</button>
                    </div>
                </div>

                {/* Content */}
                {activeTab === 'Gallery' && (
                    <>
                        <div className="p-4 border-b border-gray-700 shrink-0">
                            <input
                                type="search" placeholder="Search templates (e.g., 'portfolio', 'dark')..." value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                             <div className="mt-3 flex flex-wrap gap-2">
                                <button onClick={() => setSelectedCategory('All')} className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedCategory === 'All' ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>All</button>
                                {CATEGORIES.map(cat => <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedCategory === cat ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>{cat}</button>)}
                            </div>
                        </div>
                        <div className="flex-grow p-4 overflow-y-auto">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredTemplates.map(template => <InspirationCard key={template.id} template={template} onUse={onUseLayout} />)}
                            </div>
                        </div>
                    </>
                )}
                {activeTab === 'Drop & Adapt' && (
                     <div className="flex-grow p-4 overflow-y-auto space-y-4">
                        <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                             <h3 className="text-lg font-bold text-gray-200">Import from GitHub</h3>
                             <p className="text-sm text-gray-400 mb-3">Paste a GitHub repository URL to fetch and adapt its README.</p>
                             <div className="flex gap-2">
                                <input type="text" placeholder="https://github.com/some-user/some-repo" value={githubUrl} onChange={e => setGithubUrl(e.target.value)} className="flex-grow px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                                <button onClick={handleFetchReadme} disabled={isLoading} className="px-5 py-2 font-semibold text-white bg-cyan-600 rounded-md hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed">
                                    {isLoading ? 'Fetching...' : 'Fetch'}
                                </button>
                             </div>
                             {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                        </div>

                        {fetchedMarkdown && (
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[calc(100%-120px)]">
                                {/* Preview */}
                                <div className="bg-gray-800/50 rounded-lg border border-gray-700 flex flex-col">
                                    <h4 className="p-3 font-bold border-b border-gray-700">Preview</h4>
                                    <div className="p-4 overflow-y-auto">
                                        <div className="prose prose-sm prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: renderedImportedHtml }}/>
                                    </div>
                                </div>
                                {/* Controls */}
                                <div className="bg-gray-800/50 rounded-lg border border-gray-700 flex flex-col">
                                    <h4 className="p-3 font-bold border-b border-gray-700">Select Parts to Use</h4>
                                    <div className="p-4 overflow-y-auto space-y-2">
                                        {analyzedParts.map(part => (
                                             <label key={part.name} className="flex items-start p-3 bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-700/50 transition-colors">
                                                <input type="checkbox" checked={selectedParts.includes(part.name)} onChange={() => togglePartSelection(part.name)} className="mt-1 h-4 w-4 rounded bg-gray-700 border-gray-600 text-cyan-500 focus:ring-cyan-600"/>
                                                <span className="ml-3 font-semibold text-gray-200">{part.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <div className="p-3 border-t border-gray-700">
                                        <button onClick={handleApplySelection} className="w-full py-2 font-semibold text-white bg-purple-600 rounded-md hover:bg-purple-700">Apply Selected Parts</button>
                                    </div>
                                </div>
                           </div>
                        )}
                     </div>
                )}
            </div>
        </div>
    </>
    );
};