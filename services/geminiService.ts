
import { GoogleGenAI, Type } from "@google/genai";
import { Suggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAISuggestion = async (minutes: number): Promise<Suggestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `我是职场健康教练。用户现在有${minutes}分钟的休息时间。请提供3个健康的职场减压建议，不要建议刷短视频或玩手机游戏。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING, enum: ['physical', 'mental', 'nutrition', 'learning'] }
            },
            required: ['title', 'description', 'category']
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};
