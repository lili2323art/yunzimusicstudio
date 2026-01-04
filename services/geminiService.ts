/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  chatSession = ai.chats.create({
    model: 'gemini-1.5-flash',
    config: {
      systemInstruction: `You are the AI assistant for "Hangzhou Yunzi Music Studio" (杭州云自音乐工作室), founded by Teresa Wu.
      
      About Teresa Wu:
      - Master of Arts from Belarusian State Academy of Music.
      - Studied under Alexander Demitrivich Snelikontov.
      - Senior Music Educator & Project Planner.
      - Awards: National Gold Award, Provincial Silver Award.
      - Experience: Shanghai Zhuozhuo Culture, Hangzhou Xinhua Education Group, Liangzhu Culture Village Volunteer.
      
      Studio Services:
      - Private Piano Lessons (1-on-1).
      - Music Theory & Solfège (Group).
      - Choir Direction & Event Planning.
      
      Visual Identity: Friendly cloud motif, cyan and sky blue colors.
      
      Tone: Professional, artistic, encouraging, polite.
      Language: Respond in the same language as the user (Chinese preferred if unsure).
      Keep responses concise and helpful regarding courses and the founder's background.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "Systems offline. (Missing API Key)";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Transmission interrupted.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "暂时无法连接到助手。";
  }
};