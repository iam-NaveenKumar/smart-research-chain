
import React, { useState, useEffect } from 'react';
import { Loader } from './Loader';
import { CopyIcon, CheckIcon } from './icons';

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  resultText: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, resultText }) => {
  const [hasCopied, setHasCopied] = useState(false);

  useEffect(() => {
    if (resultText) {
      setHasCopied(false);
    }
  }, [resultText]);
  
  const handleCopy = () => {
    if(navigator.clipboard && resultText) {
      navigator.clipboard.writeText(resultText);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400">
          <Loader className="w-8 h-8" />
          <p className="mt-2 text-sm animate-pulse">Thinking...</p>
        </div>
      );
    }

    if (error) {
      return <div className="text-red-400 p-2 bg-red-900/20 rounded-md text-sm">{error}</div>;
    }

    if (resultText) {
      return <p className="text-sm whitespace-pre-wrap">{resultText}</p>;
    }

    return (
      <div className="flex items-center justify-center h-full text-slate-500">
        <p className="text-sm">Your AI-powered analysis will appear here.</p>
      </div>
    );
  };

  return (
    <div className="flex-grow bg-slate-800 border border-slate-700 rounded-md p-2 flex flex-col relative min-h-[100px]">
      <div className="absolute top-2 right-2">
        {resultText && !isLoading && !error && (
           <button
             onClick={handleCopy}
             className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded-md text-slate-300 transition-colors"
             aria-label="Copy result to clipboard"
           >
             {hasCopied ? (
               <CheckIcon className="w-4 h-4 text-green-400" />
             ) : (
               <CopyIcon className="w-4 h-4" />
             )}
           </button>
        )}
      </div>
      <div className="overflow-y-auto flex-grow h-full pr-8">
        {renderContent()}
      </div>
    </div>
  );
};
