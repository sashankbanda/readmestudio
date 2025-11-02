import React, { useState, useEffect, useMemo } from 'react';
import { marked } from 'marked';
import * as Diff from 'diff';

interface ResultDisplayProps {
  content: string;
  oldContent: string;
  isLoading: boolean;
  error: string | null;
}

type ViewMode = 'raw' | 'preview' | 'diff';

const CopyIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg> );
const CheckIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> );


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ content, oldContent, isLoading, error }) => {
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<ViewMode>('raw');

  const renderedHtml = useMemo(() => {
    if (view === 'preview' && content) {
      const dirtyHtml = marked.parse(content);
      return typeof dirtyHtml === 'string' ? dirtyHtml : '';
    }
    return '';
  }, [content, view]);
  
  const diffResult = useMemo(() => {
    if (view === 'diff' && content) {
        return Diff.diffLines(oldContent, content);
    }
    return [];
  }, [oldContent, content, view]);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);
  
  useEffect(() => {
    if(content){ setView('raw'); }
  }, [content]);


  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
  };
  
  const getTabClass = (mode: ViewMode) => {
    return `whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
        view === mode
            ? 'border-cyan-500 text-cyan-400'
            : 'border-transparent text-gray-400 hover:border-gray-500 hover:text-gray-300'
    }`;
  };

  const renderContent = () => {
    switch (view) {
        case 'preview':
            return (
                 <div 
                    className="prose prose-sm sm:prose-base prose-invert max-w-none p-6"
                    dangerouslySetInnerHTML={{ __html: renderedHtml }}
                />
            );
        case 'diff':
            return (
                <div className="p-4">
                    <pre className="whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">
                        {diffResult.map((part, index) => {
                            const colorClass = part.added ? 'bg-green-500/10' : part.removed ? 'bg-red-500/10' : 'text-gray-400';
                            const prefix = part.added ? '+' : part.removed ? '-' : ' ';
                            const prefixColor = part.added ? 'text-green-400' : part.removed ? 'text-red-400' : 'text-gray-500';
                            return (
                                <div key={index} className={`${colorClass} flex`}>
                                    <span className={`w-6 text-center shrink-0 ${prefixColor}`}>{prefix}</span>
                                    <span className="flex-1">{part.value}</span>
                                </div>
                            );
                        })}
                    </pre>
                </div>
            );
        case 'raw':
        default:
            return (
                <div className="p-4">
                    <pre className="whitespace-pre-wrap break-words font-mono text-sm text-gray-200 leading-relaxed">{content}</pre>
                </div>
            )
    }
  }

  const renderInitialState = () => (
    <div className="flex items-center justify-center p-6 h-96 text-center">
        <p className="text-lg text-gray-500">The generated README will appear here.</p>
    </div>
  );

  if (isLoading) {
    return <div className="flex items-center justify-center p-6 h-96 text-center bg-gray-800/50 border border-gray-700 rounded-xl"><p className="text-lg text-gray-400">AI is working its magic...</p></div>;
  }
  if (error) {
    return <div className="w-full p-6 bg-red-900/20 border border-red-500 rounded-xl"><h3 className="text-xl font-bold text-red-400">An Error Occurred</h3><p className="mt-2 text-red-300 font-mono bg-red-900/30 p-2 rounded">{error}</p></div>;
  }
  
  return (
    <div className="w-full bg-gray-800/50 border border-gray-700 rounded-xl shadow-md">
      <div className="flex justify-between items-center px-4 border-b border-gray-700">
        <nav className="flex space-x-4" aria-label="Tabs">
            <button onClick={() => setView('raw')} className={getTabClass('raw')}>Raw</button>
            <button onClick={() => setView('preview')} className={getTabClass('preview')}>Preview</button>
            <button onClick={() => setView('diff')} className={getTabClass('diff')}>Diff</button>
        </nav>
        {content && (
            <button onClick={handleCopy} className="my-2 flex items-center px-4 py-2 text-sm font-medium text-white bg-cyan-600 rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-all">
            {copied ? <CheckIcon/> : <CopyIcon />}
            {copied ? 'Copied!' : 'Copy'}
            </button>
        )}
      </div>
      {content ? renderContent() : renderInitialState()}
    </div>
  );
};
