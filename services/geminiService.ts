import { GoogleGenAI } from "@google/genai";
import { ImageSize, AspectRatio } from "../types";

const checkApiKey = async () => {
  const win = window as any;
  if (win.aistudio) {
    const hasKey = await win.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await win.aistudio.openSelectKey();
    }
  }
};

export const generateImage = async (
  prompt: string,
  size: ImageSize,
  aspectRatio: AspectRatio
): Promise<string> => {
  await checkApiKey();

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: size,
        },
      },
    });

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
    if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        const win = window as any;
        if (win.aistudio) {
            await win.aistudio.openSelectKey();
            throw new Error("API Key issue. Please select a valid project and try again.");
        }
    }
    throw error;
  }
};

export const editImage = async (
  originalImageBase64: string,
  prompt: string
): Promise<string> => {
  await checkApiKey();
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Strip data prefix if present to get raw base64
  const base64Data = originalImageBase64.replace(/^data:image\/\w+;base64,/, "");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: base64Data,
            },
          },
          { text: prompt },
        ],
      },
      // When editing, we generally rely on the input image for aspect ratio,
      // but the model controls the output. We omit strict imageConfig to allow flexible editing.
    });

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          return `data:image/png;base64,${base64EncodeString}`;
        }
      }
    }
    
    throw new Error("No edited image data found in response");

  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        const win = window as any;
        if (win.aistudio) {
            await win.aistudio.openSelectKey();
            throw new Error("API Key issue. Please select a valid project and try again.");
        }
    }
    throw error;
  }
};

export const generateVideo = async (
  prompt: string,
  aspectRatio: AspectRatio
): Promise<string> => {
  await checkApiKey();
  
  // Re-initialize to ensure key is fresh
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        // Veo supports 720p or 1080p. 
        // 16:9 or 9:16 are standard. Mapping custom ratios to nearest standard or defaulting.
        aspectRatio: aspectRatio === AspectRatio.TALL ? '9:16' : '16:9',
        resolution: '720p',
      }
    });

    // Poll for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Check every 5s
      operation = await ai.operations.getVideosOperation({operation: operation});
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    
    if (!downloadLink) {
      throw new Error("Video generation completed but no URI returned.");
    }

    // Fetch the actual video bytes using the API Key
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!response.ok) {
        throw new Error(`Failed to download video: ${response.statusText}`);
    }
    
    const blob = await response.blob();
    return URL.createObjectURL(blob);

  } catch (error) {
    console.error("Gemini Video Gen Error:", error);
    if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        const win = window as any;
        if (win.aistudio) {
            await win.aistudio.openSelectKey();
            throw new Error("API Key issue. Please select a valid project and try again.");
        }
    }
    throw error;
  }
};