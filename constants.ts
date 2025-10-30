import React from 'react';
import { ActionType } from './types';
import { SummarizeIcon, Eli5Icon, GoDeeperIcon, ProofreadIcon, RewriteIcon, TranslateIcon } from './components/icons';

// Fix: Update prompt function signature to accept optional language parameter, resolving type error in geminiService.ts.
export const PROMPTS: Record<ActionType, (text: string, language?: string) => string> = {
  [ActionType.Summarize]: (text: string) => `Summarize the following text concisely and clearly:\n\n---\n${text}\n---`,
  [ActionType.ELI5]: (text: string) => `Explain the following text like I'm 5 years old, using simple, fun, and engaging language with analogies:\n\n---\n${text}\n---`,
  [ActionType.GoDeeper]: (text: string) => `Provide a detailed and advanced analysis of the following text. Go deeper into the core concepts, explore its implications, and discuss any related theories or context. Use a structured format with headings if appropriate:\n\n---\n${text}\n---`,
  [ActionType.Proofread]: (text: string) => `Proofread the following text. Correct any grammatical errors, spelling mistakes, and awkward phrasing to improve its clarity and professionalism. Only provide the corrected text as the output, without any introductory phrases like "Here is the corrected text:":\n\n---\n${text}\n---`,
  [ActionType.Rewrite]: (text: string) => `Rewrite the following text to improve its style, flow, and impact. Make it more engaging, persuasive, and clear. Maintain the original meaning but enhance the expression:\n\n---\n${text}\n---`,
  [ActionType.Translate]: (text: string, language: string = 'Spanish') => `Translate the following text into ${language}. Provide only the translation as the output:\n\n---\n${text}\n---`,
};

interface ActionButtonInfo {
  id: ActionType;
  label: string;
  icon: React.ElementType;
}

export const ACTION_BUTTONS: ActionButtonInfo[] = [
  { id: ActionType.Summarize, label: 'Summarize', icon: SummarizeIcon },
  { id: ActionType.ELI5, label: 'ELI5', icon: Eli5Icon },
  { id: ActionType.GoDeeper, label: 'Go Deeper', icon: GoDeeperIcon },
  { id: ActionType.Proofread, label: 'Proofread', icon: ProofreadIcon },
  { id: ActionType.Rewrite, label: 'Rewrite', icon: RewriteIcon },
  { id: ActionType.Translate, label: 'Translate', icon: TranslateIcon }, // Icon for the main button list
];

export const LANGUAGES: string[] = [
  'Spanish', 'French', 'German', 'Japanese', 'Mandarin Chinese', 'Russian', 'Korean', 'Italian', 'Portuguese', 'Arabic'
];