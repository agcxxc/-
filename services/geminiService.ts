import { GoogleGenAI } from "@google/genai";
import { ImageSize, AspectRatio } from "../types";

export const generateImage = async (
  prompt: string,
  size: ImageSize,
  aspectRatio: AspectRatio
): Promise<string> => {
  // 1. Check API Key selection (Required for Veo/Imagen high quality)
  const win = window as any;
  if (win.aistudio) {
    const hasKey = await win.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await win.aistudio.openSelectKey();
    }
  }

  // 2. Initialize Client
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    // 3. Call Model
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview', // Nano Banana Pro / Gemini Pro Image
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: size,
        },
        // responseMimeType and responseSchema are NOT supported for this model
      },
    });

    // 4. Extract Image
    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          return `data:image/png;base64,${base64EncodeString}`;
        }
      }
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    // Handle specific API key missing error to re-prompt
    if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        const win = window as any;
        if (win.aistudio) {
            await win.aistudio.openSelectKey();
            // Retry logic could go here, but for simplicity we throw
            throw new Error("API Key issue. Please select a valid project.");
        }
    }
    throw error;
  }
};