import React from 'react';
import { RecordingStatus } from '../types';
import { formatTime } from '../utils/time';

interface AudioRecordingDisplayProps {
  status: RecordingStatus;
  elapsedTime: number;
  onStop: () => void;
}

const BlinkingDot: React.FC = () => (
    <span className="relative flex h-3 w-3">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
    </span>
);

const AudioRecordingDisplay: React.FC<AudioRecordingDisplayProps> = ({ status, elapsedTime, onStop }) => {
    const isRecording = status === RecordingStatus.RECORDING;

    return (
        <div className="flex flex-col items-center gap-8 py-8">
            <div className="relative">
                <div className="absolute -inset-4 bg-green-500/10 rounded-full animate-pulse"></div>
                <div className="relative w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center border-2 border-gray-600">
                    <svg className="w-16 h-16 text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 0 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                    </svg>
                </div>
            </div>

            <div className="w-full text-center p-4 bg-gray-700/50 rounded-lg">
                {isRecording ? (
                <div className="flex flex-col items-center justify-center gap-2">
                    <div className="flex items-center justify-center gap-3 text-2xl font-mono text-red-400">
                        <BlinkingDot />
                        <span>REC</span>
                        <span>{formatTime(elapsedTime)}</span>
                    </div>
                </div>
                ) : (
                <div className="flex items-center justify-center gap-3 text-2xl font-mono text-yellow-400">
                    <svg className="w-6 h-6 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing...</span>
                </div>
                )}
            </div>

            <button
                onClick={onStop}
                disabled={!isRecording}
                className="w-full flex items-center justify-center gap-2 bg-gray-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform active:scale-95"
            >
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2Zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8Z"/>
                    <path d="M9 9h6v6H9z"/>
                </svg>
                <span>Stop Recording</span>
            </button>
        </div>
    );
};

export default AudioRecordingDisplay;
