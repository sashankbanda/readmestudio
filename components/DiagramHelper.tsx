import React, { useState, useMemo } from 'react';
import { DIAGRAM_TOOLS, MERMAID_SNIPPET, PLANTUML_SNIPPET } from '../constants';
import { marked } from 'marked';
import { DiagramTool } from '../types';

interface DiagramHelperProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (markdown: string) => void;
}

export const DiagramHelper: React.FC<DiagramHelperProps> = ({ isOpen, onClose, onInsert }) => {
  const [embedCode, setEmbedCode] = useState('');

  const groupedTools = useMemo(() => {
    return DIAGRAM_TOOLS.reduce((acc, tool) => {
      if (!acc[tool.category]) {
        acc[tool.category] = [];
      }
      acc[tool.category].push(tool);
      return acc;
    }, {} as Record<string, DiagramTool[]>);
  }, []);
  
  const previewHtml = useMemo(() => {
    if (!embedCode) return '';
    const dirty = marked.parse(embedCode);
    return typeof dirty === 'string' ? dirty : '';
  }, [embedCode]);

  const handleInsertEmbed = () => {
    if (embedCode.trim()) {
        onInsert(embedCode + '\n\n');
    }
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-3xl bg-gray-900 border-l border-gray-700 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700 shrink-0">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">Diagram Helper</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Content */}
            <div className="flex-grow p-6 overflow-y-auto space-y-8">
                {/* External Tools */}
                <div>
                    <h3 className="text-xl font-bold text-gray-200 mb-4">Recommended Tools</h3>
                    <p className="text-gray-400 mb-6">Create your diagram using one of these excellent external tools, then paste the embed code or image URL below.</p>
                    <div className="space-y-6">
                        {Object.entries(groupedTools).map(([category, tools]) => (
                            <div key={category}>
                                <h4 className="text-lg font-semibold text-cyan-400 mb-3">{category}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {tools.map(tool => (
                                        <a href={tool.url} target="_blank" rel="noopener noreferrer" key={tool.name} className="block p-4 bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-gray-800 hover:border-cyan-500/50 transition-all">
                                            <p className="font-bold text-gray-100">{tool.name}</p>
                                            <p className="text-sm text-gray-400 mt-1">{tool.description}</p>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Embed & Preview */}
                <div>
                    <h3 className="text-xl font-bold text-gray-200 mb-4">🖼️ Embed Your Diagram</h3>
                     <div className="space-y-4">
                        <textarea
                            value={embedCode}
                            onChange={(e) => setEmbedCode(e.target.value)}
                            placeholder="Paste your image URL or markdown embed code here...\n\nExample:\n![My Diagram](https://example.com/diagram.png)"
                            className="w-full h-32 p-3 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono text-sm"
                        />
                         {embedCode && (
                            <div className="border border-gray-700 rounded-lg">
                                <div className="px-4 py-2 bg-gray-800/50 rounded-t-lg"><p className="text-sm font-semibold text-gray-300">Live Preview</p></div>
                                <div className="p-4 bg-gray-900/50 rounded-b-lg min-h-[100px]">
                                    <div className="prose prose-sm prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: previewHtml }}/>
                                </div>
                            </div>
                         )}
                        <button onClick={handleInsertEmbed} disabled={!embedCode.trim()} className="w-full px-4 py-2 font-semibold text-white bg-cyan-600 rounded-md hover:bg-cyan-700 focus:outline-none disabled:bg-gray-600 disabled:cursor-not-allowed">
                            Insert into README
                        </button>
                    </div>
                </div>

                {/* Snippets */}
                <div>
                    <h3 className="text-xl font-bold text-gray-200 mb-4">Code-Based Diagram Starters</h3>
                    <p className="text-gray-400 mb-4">Don't have a diagram yet? Use these snippets as a starting point for Mermaid or PlantUML.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                            <h4 className="font-semibold text-gray-200 mb-2">Mermaid Flowchart</h4>
                            <pre className="text-xs p-2 bg-gray-900 rounded-md whitespace-pre-wrap font-mono text-gray-300">
                                <code>{MERMAID_SNIPPET}</code>
                            </pre>
                            <button onClick={() => onInsert(MERMAID_SNIPPET + '\n\n')} className="mt-3 w-full px-3 py-1.5 text-sm font-semibold text-white bg-gray-700 rounded-md hover:bg-gray-600">
                                Insert Snippet
                            </button>
                        </div>
                         <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                            <h4 className="font-semibold text-gray-200 mb-2">PlantUML Sequence</h4>
                             <pre className="text-xs p-2 bg-gray-900 rounded-md whitespace-pre-wrap font-mono text-gray-300">
                                <code>{PLANTUML_SNIPPET}</code>
                            </pre>
                             <button onClick={() => onInsert(PLANTUML_SNIPPET + '\n\n')} className="mt-3 w-full px-3 py-1.5 text-sm font-semibold text-white bg-gray-700 rounded-md hover:bg-gray-600">
                                Insert Snippet
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </>
  );
};