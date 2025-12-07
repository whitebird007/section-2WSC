
import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key is missing. Image generation will fail.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateImage = async (
  prompt: string, 
  aspectRatio: string = "1:1", 
  model: string = 'gemini-2.5-flash-image'
): Promise<string | null> => {
  const ai = getAiClient();
  if (!ai) return null;

  try {
    // Configuration depends on the model
    let imageConfig: any = {
      aspectRatio: aspectRatio,
    };

    // 'gemini-3-pro-image-preview' supports imageSize, 'gemini-2.5-flash-image' does not.
    if (model === 'gemini-3-pro-image-preview') {
      imageConfig.imageSize = '2K';
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig,
      },
    });

    // Extract image from response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
  }
  return null;
};
