import React, { forwardRef } from 'react';

interface ReadmeEditorProps {
  title: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  minHeight?: string;
}

export const ReadmeEditor = forwardRef<HTMLTextAreaElement, ReadmeEditorProps>(
  ({ title, value, onChange, placeholder, minHeight = '400px' }, ref) => {
    return (
      <div 
        className="bg-gray-800/50 border border-gray-700 rounded-xl shadow-md h-full flex flex-col"
        style={{ minHeight }}
      >
        <div className="px-4 py-2 border-b border-gray-700">
          <h3 className="text-base font-semibold text-gray-300">{title}</h3>
        </div>
        <div className="p-1 flex-grow">
          <textarea
            ref={ref}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full h-full p-3 bg-transparent text-gray-300 focus:outline-none resize-none font-mono text-sm leading-relaxed"
            spellCheck="false"
          />
        </div>
      </div>
    );
  }
);

ReadmeEditor.displayName = 'ReadmeEditor';