import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface ChatPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

export interface ChatMessage {
  role: "user" | "model";
  parts: ChatPart[];
}

export async function getChatResponse(
  prompt: string, 
  history: ChatMessage[] = [], 
  attachments: { mimeType: string, data: string }[] = [],
  modelName: string = "gemini-3-flash-preview"
) {
  try {
    // Combine prompt and attachments into the current message parts
    const currentParts: ChatPart[] = [];
    
    if (prompt) {
      currentParts.push({ text: prompt });
    }

    attachments.forEach(att => {
      currentParts.push({
        inlineData: {
          mimeType: att.mimeType,
          data: att.data
        }
      });
    });

    // If no prompt and no attachments, add a default text
    if (currentParts.length === 0) {
      currentParts.push({ text: "Continue analysis." });
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        ...history,
        { role: "user", parts: currentParts }
      ],
      config: {
        systemInstruction: "You are the Capybara Lab AI Agent, a specialist in AI model evaluation, synthetic data generation, and adversarial testing. You have access to the Synthesis Chamber and the Gauntlet. You are technical, precise, and helpful. You can analyze files, code, and data provided by the user.",
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "No response from model.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error communicating with the agent lab. Please check your connection.";
  }
}
