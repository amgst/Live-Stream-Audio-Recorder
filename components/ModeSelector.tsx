import React from 'react';
import { RecordingMode } from '../types';

interface ModeSelectorProps {
  onSelectMode: (mode: RecordingMode) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-6 items-stretch">
      <button
        onClick={() => onSelectMode('video')}
        className="flex-1 flex flex-col items-center justify-center gap-4 bg-gray-700 p-8 rounded-lg border border-gray-600 hover:bg-gray-600 hover:border-red-500 transition-all duration-300 text-center"
        aria-label="Record Screen and Video"
      >
        <svg className="w-16 h-16 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z" />
        </svg>
        <h3 className="text-xl font-bold">Record Screen</h3>
        <p className="text-gray-400 text-sm">Capture a window, tab, or your entire screen with audio.</p>
      </button>

      <button
        onClick={() => onSelectMode('audio')}
        className="flex-1 flex flex-col items-center justify-center gap-4 bg-gray-700 p-8 rounded-lg border border-gray-600 hover:bg-gray-600 hover:border-green-500 transition-all duration-300 text-center"
        aria-label="Record Audio Only"
      >
        <svg className="w-16 h-16 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 0 1 6 0v8.25a3 3 0 0 1-3 3Z" />
        </svg>
        <h3 className="text-xl font-bold">Record Audio Only</h3>
        <p className="text-gray-400 text-sm">Record your voice using your microphone.</p>
      </button>
    </div>
  );
};

export default ModeSelector;
