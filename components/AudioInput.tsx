import React from 'react';

interface AudioInputProps {
  onStartMicRecording: () => void;
  onStartTabAudioRecording: () => void;
  onBack: () => void;
  error: string | null;
}

const AudioInput: React.FC<AudioInputProps> = ({ onStartMicRecording, onStartTabAudioRecording, onBack, error }) => {
  return (
    <div className="flex flex-col gap-6 items-center">
      <h2 className="text-xl font-bold text-center">Choose Audio Source</h2>
      {error && <p className="text-red-400 text-sm text-center -mt-2 w-full max-w-md">{error}</p>}
      
      <div className="w-full flex flex-col sm:flex-row gap-4 items-stretch">
        <button
          onClick={onStartMicRecording}
          className="flex-1 flex flex-col items-center justify-center gap-4 bg-gray-700 p-6 rounded-lg border border-gray-600 hover:bg-gray-600 hover:border-green-500 transition-all duration-300 text-center"
          aria-label="Record from microphone"
        >
          <svg className="w-12 h-12 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 0 1 6 0v8.25a3 3 0 0 1-3 3Z" />
          </svg>
          <h3 className="text-lg font-bold">From Microphone</h3>
          <p className="text-gray-400 text-sm">Record your voice or any external audio.</p>
        </button>

        <button
          onClick={onStartTabAudioRecording}
          className="flex-1 flex flex-col items-center justify-center gap-4 bg-gray-700 p-6 rounded-lg border border-gray-600 hover:bg-gray-600 hover:border-blue-500 transition-all duration-300 text-center"
          aria-label="Record from browser tab"
        >
          <svg className="w-12 h-12 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z" />
          </svg>
          <h3 className="text-lg font-bold">From Browser Tab</h3>
          <p className="text-gray-400 text-sm">Capture audio playing in a specific browser tab.</p>
        </button>
      </div>
      
      <button
        onClick={onBack}
        className="mt-2 text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        <span>Back to selection</span>
      </button>
    </div>
  );
};

export default AudioInput;
