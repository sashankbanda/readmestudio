import React, { useState, useMemo, useEffect } from 'react';
import { COMPONENT_LIBRARY } from '../constants';
import { LibraryComponentData, LibraryCategory } from '../types';
import { marked } from 'marked';


const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('readme_component_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to parse favorites from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('readme_component_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  return { favorites, toggleFavorite };
};

interface LibraryComponentProps {
    component: LibraryComponentData;
    onInsert: (markdown: string) => void;
    isFavorite: boolean;
    onToggleFavorite: (id: string) => void;
}

const LibraryComponent: React.FC<LibraryComponentProps> = ({ component, onInsert, isFavorite, onToggleFavorite }) => {
    const renderedHtml = useMemo(() => {
        const dirtyHtml = marked.parse(component.markdown);
        return typeof dirtyHtml === 'string' ? dirtyHtml : '';
    }, [component.markdown]);

    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden transition-all hover:border-cyan-500/50">
            <div className="p-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-bold text-gray-100">{component.name}</h4>
                        <p className="text-xs text-cyan-400">{component.category}</p>
                    </div>
                    <button onClick={() => onToggleFavorite(component.id)} className="text-gray-500 hover:text-yellow-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-colors ${isFavorite ? 'text-yellow-400 fill-current' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="px-4 h-40 overflow-y-auto bg-gray-900/60 border-y border-gray-700">
                <div 
                    className="prose prose-sm prose-invert max-w-none py-2"
                    dangerouslySetInnerHTML={{ __html: renderedHtml }}
                />
            </div>
            <div className="p-2 bg-gray-800/30">
                <button onClick={() => onInsert(component.markdown + '\n\n')} className="w-full px-4 py-2 text-sm font-semibold text-white bg-cyan-600 rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-all">
                    Insert
                </button>
            </div>
        </div>
    );
};


interface ComponentLibraryProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertComponent: (markdown: string) => void;
}

const CATEGORIES: LibraryCategory[] = [
    'Header / Banner',
    'Badges',
    'Installation / Setup',
    'Usage Examples',
    'Contributing',
    'Tech Stack Icons',
    'License / Footer',
    'Social Links / Contact',
];

export const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ isOpen, onClose, onInsertComponent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<LibraryCategory | 'All' | 'Favorites'>('All');
    const { favorites, toggleFavorite } = useFavorites();

    const filteredComponents = useMemo(() => {
        return COMPONENT_LIBRARY.filter(component => {
            const matchesSearch = component.name.toLowerCase().includes(searchTerm.toLowerCase()) || component.markdown.toLowerCase().includes(searchTerm.toLowerCase());
            
            if (selectedCategory === 'All') {
                return matchesSearch;
            }
            if (selectedCategory === 'Favorites') {
                return favorites.includes(component.id) && matchesSearch;
            }
            return component.category === selectedCategory && matchesSearch;
        });
    }, [searchTerm, selectedCategory, favorites]);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-2xl bg-gray-900 border-l border-gray-700 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700 shrink-0">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Component Library</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Controls */}
            <div className="p-4 border-b border-gray-700 shrink-0">
                 <input
                    type="search"
                    placeholder="Search components..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={() => setSelectedCategory('All')} className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedCategory === 'All' ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>All</button>
                    <button onClick={() => setSelectedCategory('Favorites')} className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedCategory === 'Favorites' ? 'bg-yellow-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>Favorites ({favorites.length})</button>
                    {CATEGORIES.map(cat => (
                         <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedCategory === cat ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>{cat}</button>
                    ))}
                </div>
            </div>

            {/* Component Grid */}
            <div className="flex-grow p-4 overflow-y-auto">
                {filteredComponents.length > 0 ? (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredComponents.map(component => (
                            <LibraryComponent 
                                key={component.id} 
                                component={component}
                                onInsert={onInsertComponent}
                                isFavorite={favorites.includes(component.id)}
                                onToggleFavorite={toggleFavorite}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-500">No components found.</p>
                    </div>
                )}
            </div>
        </div>
      </aside>
    </>
  );
};