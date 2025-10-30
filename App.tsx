// Fix: Add type declaration for the Chrome Extension API to resolve 'chrome' not found error.
declare const chrome: any;

import React, { useState, useEffect, useCallback } from 'react';
import { ActionType } from './types';
import { callGeminiAPI } from './services/geminiService';
import { ACTION_BUTTONS, LANGUAGES } from './constants';
import { ActionButton } from './components/ActionButton';
import { LanguageSelector } from './components/LanguageSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { LogoIcon } from './components/icons';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [resultText, setResultText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAction, setActiveAction] = useState<ActionType | null>(null);
  const [targetLanguage, setTargetLanguage] = useState<string>('Spanish');

  // Fetches selected text from a webpage when the popup opens.
  useEffect(() => {
    const fetchSelectedText = () => {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(['selectedText'], (result: { [key: string]: any }) => {
          if (result.selectedText) {
            setInputText(result.selectedText);
            // Clear storage after reading to prevent showing stale text later.
            chrome.storage.local.remove('selectedText');
          }
        });
      } else {
        // Fallback for development in AI Studio
        setInputText("The mitochondria is the powerhouse of the cell. It generates most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy. This process is called cellular respiration and it is the reason why we breathe oxygen.");
      }
    };
    fetchSelectedText();
  }, []);

  const handleActionClick = useCallback(async (action: ActionType, language?: string) => {
    if (!inputText.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResultText('');
    setActiveAction(action);

    try {
      const response = await callGeminiAPI(action, inputText, language);
      setResultText(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
      setActiveAction(null);
    }
  }, [inputText, isLoading]);

  return (
    <div className="w-[400px] h-[550px] bg-slate-900 text-slate-200 p-4 flex flex-col font-sans antialiased overflow-hidden">
      <header className="flex items-center gap-3 pb-4 border-b border-slate-700">
        <LogoIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-xl font-bold text-white">Smart Research Chain</h1>
      </header>

      <main className="flex-grow flex flex-col gap-4 py-4 overflow-y-auto">
        <div>
          <label htmlFor="inputText" className="text-sm font-medium text-slate-400 mb-1 block">
            Text to Analyze
          </label>
          <textarea
            id="inputText"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste text here or select it on a page..."
            className="w-full h-28 p-2 bg-slate-800 border border-slate-700 rounded-md resize-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-shadow duration-200"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {ACTION_BUTTONS.map(({ id, label, icon }) => (
            <ActionButton
              key={id}
              label={label}
              icon={icon}
              isLoading={isLoading && activeAction === id}
              onClick={() => handleActionClick(id)}
              disabled={isLoading}
            />
          ))}
          <div className="col-span-3 flex items-center gap-2">
            <LanguageSelector
              languages={LANGUAGES}
              selectedLanguage={targetLanguage}
              onLanguageChange={setTargetLanguage}
              disabled={isLoading}
            />
            <ActionButton
              label="Translate"
              icon={ACTION_BUTTONS.find(b => b.id === ActionType.Translate)!.icon}
              isLoading={isLoading && activeAction === ActionType.Translate}
              onClick={() => handleActionClick(ActionType.Translate, targetLanguage)}
              disabled={isLoading}
              className="flex-grow"
            />
          </div>
        </div>

        <ResultDisplay 
          isLoading={isLoading} 
          error={error} 
          resultText={resultText} 
        />
      </main>
    </div>
  );
};

export default App;