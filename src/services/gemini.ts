import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const diagnoseCrop = async (base64Image: string) => {
  const model = "gemini-3-flash-preview";
  const prompt = `Analyze this crop image. Identify the crop, any diseases or pests, and provide specific recommendations for treatment (pesticides, fertilizers, or cultural practices). Format the response clearly with 'Diagnosis' and 'Recommendations' sections.`;
  
  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64Image.split(',')[1] || base64Image,
    },
  };

  const response = await ai.models.generateContent({
    model,
    contents: { parts: [imagePart, { text: prompt }] },
  });

  return response.text;
};

export const askFarmerQuery = async (query: string, history: { role: string, text: string }[] = []) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `You are KisanAI, an expert agricultural assistant. Answer farmers' queries about crops, pests, fertilizers, and government schemes. Provide practical, accurate, and easy-to-understand advice. If the query is not related to agriculture, politely redirect the user. Support multiple languages if the user asks in them.`;

  const chat = ai.chats.create({
    model,
    config: { systemInstruction },
  });

  // Simple history handling for now
  const response = await chat.sendMessage({ message: query });
  return response.text;
};
