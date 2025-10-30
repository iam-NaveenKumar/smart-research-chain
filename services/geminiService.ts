import { GoogleGenAI } from "@google/genai";
import { ActionType } from '../types';
import { PROMPTS } from '../constants';

// Fix: Adhere to Gemini API key guidelines by removing placeholder and mock responses,
// and initializing the client directly with process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const callGeminiAPI = async (
  action: ActionType,
  text: string,
  language?: string
): Promise<string> => {
  const model = 'gemini-2.5-flash';
  const promptGenerator = PROMPTS[action];
  const prompt = promptGenerator(text, language);

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    // Using response.text as per the new Gemini API guidance
    return response.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to get response from AI. Please check your connection or API key.");
  }
};