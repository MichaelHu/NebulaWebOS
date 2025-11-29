import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// Note: process.env.API_KEY is injected by the environment.
const apiKey = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateResponse = async (prompt: string): Promise<string> => {
  if (!ai) {
    return "API Key missing. Cannot connect to Nebula Intelligence.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are Nebula, an intelligent AI assistant built into the Nebula Web OS. Be helpful, concise, and friendly.",
      }
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error connecting to the neural network.";
  }
};
