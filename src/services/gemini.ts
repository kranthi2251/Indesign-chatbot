import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTIONS } from "../constants";
import { INDESIGN_KNOWLEDGE } from "../data/knowledge";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export async function sendMessage(messages: Message[]) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  // Build the Static RAG Context
  const contextBlock = INDESIGN_KNOWLEDGE.map(k => `### ${k.topic}\n${k.content}`).join('\n\n');
  const fullSystemInstruction = `${SYSTEM_INSTRUCTIONS}\n\n### STATIC KNOWLEDGE BASE:\n${contextBlock}`;

  const history = messages.slice(0, -1).map(m => ({
    role: m.role,
    parts: [{ text: m.content }]
  }));

  const lastMessage = messages[messages.length - 1].content;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: lastMessage }] }
      ],
      config: {
        systemInstruction: fullSystemInstruction,
        tools: [{ googleSearch: {} }],
        temperature: 0.1, // Lower temperature for more grounded RAG responses
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
