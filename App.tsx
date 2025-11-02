import React, { useState, useCallback, useRef } from 'react';
import { ReadmeEditor } from './components/ReadmeEditor';
import { ResultDisplay } from './components/ResultDisplay';
import { ToneSelector } from './components/ToneSelector';
import { TemplateLibrary } from './components/TemplateLibrary';
import { SectionSelector } from './components/SectionSelector';
import { StyleExtractor } from './components/StyleExtractor';
import { Collapsible } from './components/Collapsible';
import { ComponentLibrary } from './components/ComponentLibrary';
import { InspirationGallery } from './components/InspirationGallery';
import { DiagramHelper } from './components/DiagramHelper';
import { BadgeGenerator } from './components/BadgeGenerator';
import { OLD_README_CONTENT, NEW_README_CONTENT } from './constants';
import { Tone, DetectedStyles, SelectedStyles, InspirationTemplate } from './types';
import { analyzeReadme, generateReadme } from './services/geminiService';

const LibraryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
  </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m1-12l1.09 2.18L15 6l-2.18 1.09L12 9.27l-1.09-2.18L8.73 6l2.18-1.09L12 3zM12 15l-1.09 2.18L8.73 18l2.18 1.09L12 21.27l1.09-2.18L15.27 18l-2.18-1.09L12 15z" />
    </svg>
);

const DiagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const BadgeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
    </svg>
);


function App() {
  const [originalReadme, setOriginalReadme] = useState(OLD_README_CONTENT);
  const [newAdditions, setNewAdditions] = useState('');
  const [referenceReadme, setReferenceReadme] = useState(NEW_README_CONTENT);
  const [generatedReadme, setGeneratedReadme] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [tone, setTone] = useState<Tone>('Original');

  const [detectedSections, setDetectedSections] = useState<string[]>([]);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);

  const [detectedStyles, setDetectedStyles] = useState<DetectedStyles | null>(null);
  const [selectedStyles, setSelectedStyles] = useState<SelectedStyles>({});
  
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isInspirationOpen, setIsInspirationOpen] = useState(false);
  const [isDiagramHelperOpen, setIsDiagramHelperOpen] = useState(false);
  const [isBadgeGeneratorOpen, setIsBadgeGeneratorOpen] = useState(false);
  const newAdditionsRef = useRef<HTMLTextAreaElement>(null);
  const [isRemixMode, setIsRemixMode] = useState(false);


  const handleAnalyze = useCallback(async () => {
    if (!originalReadme) return;
    setIsAnalyzing(true);
    setDetectedSections([]);
    setDetectedStyles(null);
    try {
      const { sections, styles } = await analyzeReadme(originalReadme, referenceReadme);
      setDetectedSections(sections);
      setSelectedSections(sections); // Select all by default
      setDetectedStyles(styles);
      // Select all found styles by default
      const initialSelectedStyles: SelectedStyles = {};
      (Object.keys(styles) as Array<keyof DetectedStyles>).forEach(key => {
          if (styles[key].found) {
              initialSelectedStyles[key] = true;
          }
      });
      setSelectedStyles(initialSelectedStyles);
      
    } catch (e) {
      setError('Failed to analyze READMEs.');
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  }, [originalReadme, referenceReadme]);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedReadme('');
    try {
      const result = await generateReadme({
        originalReadme,
        referenceReadme,
        newAdditions,
        tone,
        selectedSections,
        selectedStyles,
        isRemixMode,
      });
      setGeneratedReadme(result);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleUseLayout = (template: InspirationTemplate) => {
    setReferenceReadme(template.markdown);
    // Clearing the original readme is a good UX to signal that the template is the new base
    setOriginalReadme(''); 
    setNewAdditions('');
    setIsRemixMode(true);
    setIsInspirationOpen(false);
  };
  
   const handleApplyImportedLayout = (markdown: string) => {
    setReferenceReadme(markdown);
    setOriginalReadme(''); 
    setNewAdditions('');
    setIsRemixMode(true);
    setIsInspirationOpen(false);
  };


  const toggleSection = (section: string) => {
    setSelectedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section) 
        : [...prev, section]
    );
  };

  const toggleStyle = (styleKey: keyof DetectedStyles) => {
    setSelectedStyles(prev => ({
      ...prev,
      [styleKey]: !prev[styleKey],
    }));
  };
  
  const handleInsertComponent = (markdown: string) => {
    const textarea = newAdditionsRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = textarea.value;
      const newText = text.substring(0, start) + markdown + text.substring(end);
      setNewAdditions(newText);
      // Focus and move cursor after inserted text
      setTimeout(() => {
        textarea.focus();
        textarea.selectionStart = textarea.selectionEnd = start + markdown.length;
      }, 0);
    } else {
        // Fallback if ref is not available
        setNewAdditions(prev => prev + markdown);
    }
  };
  
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            AI README Improver
          </h1>
          <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
            Refine your README.md using an existing one as a reference. The AI will analyze structure, sections, and style to generate an improved version.
          </p>
           <div className="mt-6 flex flex-wrap justify-center gap-4">
             <button
              onClick={() => setIsLibraryOpen(true)}
              className="inline-flex items-center px-6 py-2 text-md font-semibold text-white bg-gray-700/50 border border-gray-600 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-500 transition-all"
            >
              <LibraryIcon />
              Component Library
            </button>
             <button
              onClick={() => setIsInspirationOpen(true)}
              className="inline-flex items-center px-6 py-2 text-md font-semibold text-white bg-purple-600/50 border border-purple-500 rounded-lg hover:bg-purple-600/80 focus:outline-none focus:ring-4 focus:ring-purple-400 transition-all"
            >
              <SparklesIcon />
              Inspiration Gallery
            </button>
            <button
              onClick={() => setIsDiagramHelperOpen(true)}
              className="inline-flex items-center px-6 py-2 text-md font-semibold text-white bg-teal-600/50 border border-teal-500 rounded-lg hover:bg-teal-600/80 focus:outline-none focus:ring-4 focus:ring-teal-400 transition-all"
            >
              <DiagramIcon />
              Diagram Helper
            </button>
             <button
              onClick={() => setIsBadgeGeneratorOpen(true)}
              className="inline-flex items-center px-6 py-2 text-md font-semibold text-white bg-orange-600/50 border border-orange-500 rounded-lg hover:bg-orange-600/80 focus:outline-none focus:ring-4 focus:ring-orange-400 transition-all"
            >
              <BadgeIcon />
              Badge Generator
            </button>
           </div>
        </header>

        {isRemixMode && (
          <div className="relative bg-purple-900/30 border border-purple-600 rounded-lg p-4 mb-8 flex items-center justify-between shadow-lg animate-fade-in-down">
            <div className="flex items-center">
              <SparklesIcon />
              <div>
                <h3 className="font-bold text-purple-300">Remix Mode Active</h3>
                <p className="text-sm text-purple-400">The AI will adapt your content to fit the new style reference.</p>
              </div>
            </div>
            <button 
              onClick={() => setIsRemixMode(false)}
              className="p-1 rounded-full text-purple-300 hover:bg-purple-800/50"
              aria-label="Dismiss Remix Mode"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="space-y-8 mb-8">
          <Collapsible title="Content Inputs" defaultOpen={true}>
            <div className="p-4 space-y-6">
              <div>
                <TemplateLibrary onSelectTemplate={setOriginalReadme} />
                <ReadmeEditor 
                  title="Your README.md" 
                  value={originalReadme}
                  onChange={(e) => {
                    setOriginalReadme(e.target.value);
                    setIsRemixMode(false);
                  }}
                  placeholder="Paste your original README content here..."
                />
              </div>
              <ReadmeEditor 
                ref={newAdditionsRef}
                title="New Additions / Content (Optional)" 
                value={newAdditions}
                onChange={(e) => setNewAdditions(e.target.value)}
                placeholder="Add new sections, features, or text to be merged here... or insert from the Component Library!"
                minHeight="250px"
              />
              <ReadmeEditor 
                title="Style Reference README.md" 
                value={referenceReadme}
                onChange={(e) => {
                  setReferenceReadme(e.target.value);
                  setIsRemixMode(true);
                }}
                placeholder="Paste a README you like the style of here..."
              />
            </div>
          </Collapsible>
        </div>

        <div className="flex justify-center mb-8">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !originalReadme}
              className="px-8 py-3 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-purple-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze & Select Features'}
            </button>
        </div>

        {(detectedSections.length > 0 || detectedStyles) && (
            <div className="space-y-8 mb-8">
              <Collapsible title="Advanced Analysis Controls" defaultOpen={true}>
                <div className="p-4 space-y-6">
                  <SectionSelector 
                      isLoading={isAnalyzing}
                      detectedSections={detectedSections}
                      selectedSections={selectedSections}
                      onSelectionChange={toggleSection}
                  />
                  <StyleExtractor 
                      isLoading={isAnalyzing}
                      detectedStyles={detectedStyles}
                      selectedStyles={selectedStyles}
                      onSelectionChange={toggleStyle}
                  />
                </div>
              </Collapsible>
            </div>
        )}

        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <ToneSelector selectedTone={tone} onToneChange={setTone} />
          <button
            onClick={handleGenerate}
            disabled={isLoading || (!originalReadme && !isRemixMode)}
            className="w-full md:w-auto px-10 py-4 text-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-4 focus:ring-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? 'Generating...' : isRemixMode ? '🎨 Remix This Layout' : '✨ Generate Improved README'}
          </button>
        </div>

        <ResultDisplay 
          content={generatedReadme}
          oldContent={originalReadme}
          isLoading={isLoading}
          error={error}
        />
      </main>

       <footer className="text-center py-6 mt-10 border-t border-gray-800">
        <p className="text-gray-500">Powered by Google Gemini</p>
      </footer>
      
      <ComponentLibrary 
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        onInsertComponent={handleInsertComponent}
      />
      <InspirationGallery
        isOpen={isInspirationOpen}
        onClose={() => setIsInspirationOpen(false)}
        onUseLayout={handleUseLayout}
        onApplyImportedLayout={handleApplyImportedLayout}
      />
      <DiagramHelper
        isOpen={isDiagramHelperOpen}
        onClose={() => setIsDiagramHelperOpen(false)}
        onInsert={handleInsertComponent}
      />
      <BadgeGenerator
        isOpen={isBadgeGeneratorOpen}
        onClose={() => setIsBadgeGeneratorOpen(false)}
        onInsert={handleInsertComponent}
      />
    </div>
  );
}

export default App;