import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateDestinationInsight = async (destination: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Vedanco Air: Experience luxury travel redefined.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a sophisticated, 2-sentence description highlighting the luxury or business appeal of traveling to ${destination} for a VIP client. Keep it elegant and professional.`,
    });
    return response.text?.trim() || "Vedanco Air: Experience luxury travel redefined.";
  } catch (error) {
    console.error("Error fetching destination insight:", error);
    return `Experience the ultimate convenience and luxury flying to ${destination} with Vedanco Air.`;
  }
};

export const generateEstimatedQuoteRange = async (from: string, to: string, type: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Contact for pricing";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Provide a realistic, broad price range in Indian Rupees (INR) for a private ${type} charter flight from ${from} to ${to}. Return ONLY the price range text (e.g., "₹4,50,000 - ₹6,00,000"). Do not include explanation.`,
    });
    return response.text?.trim() || "Contact for pricing";
  } catch (error) {
    console.error("Error estimating quote:", error);
    return "Request Quote for Precision";
  }
};