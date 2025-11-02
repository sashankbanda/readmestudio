import React from 'react';
import { Tone } from '../types';
import { TONES } from '../constants';

interface ToneSelectorProps {
  selectedTone: Tone;
  onToneChange: (tone: Tone) => void;
}

export const ToneSelector: React.FC<ToneSelectorProps> = ({ selectedTone, onToneChange }) => {
  return (
    <div>
      <h4 className="text-base font-semibold text-gray-300 mb-3 text-left">AI Tone</h4>
      <div className="flex flex-wrap gap-3">
        {TONES.map(({ id, label }) => (
          <label key={id} className="cursor-pointer">
            <input
              type="radio"
              name="tone"
              value={id}
              checked={selectedTone === id}
              onChange={() => onToneChange(id)}
              className="sr-only"
            />
            <div
              className={`px-4 py-2 rounded-lg transition-all border-2 text-sm sm:text-base ${
                selectedTone === id
                  ? 'bg-cyan-600 border-cyan-500 text-white font-bold'
                  : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {label}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};
