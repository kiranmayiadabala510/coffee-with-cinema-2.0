
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Genre, DraftType, Project, Character, Scene, ScriptVariation } from "../types";

const API_KEY = process.env.API_KEY || "";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async generateProductionPackage(storyline: string, genre: Genre, draftType: DraftType): Promise<Partial<Project>> {
    const prompt = `
      Act as a world-class screenwriter and film producer. 
      Generate a comprehensive cinematic pre-production package for the following story idea:
      Story: "${storyline}"
      Genre: ${genre}
      Draft Style: ${draftType}

      Include the following:
      1. A short title for the project.
      2. An industry-formatted screenplay (Markdown).
      3. 3-5 Deep character profiles.
      4. A sound design strategy.
      5. Breakdown of 4-6 key scenes, each with a visual prompt for a storyboard artist and an audio prompt for a foley artist.
      6. Two alternate variations of the script (one more experimental, one more traditional).

      Return the result strictly as JSON.
    `;

    const response = await this.ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            screenplay: { type: Type.STRING },
            characters: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  role: { type: Type.STRING },
                  description: { type: Type.STRING },
                  traits: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            soundDesign: { type: Type.STRING },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  visualPrompt: { type: Type.STRING },
                  audioPrompt: { type: Type.STRING }
                }
              }
            },
            variations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  content: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      console.error("Failed to parse Gemini response", e);
      throw new Error("Invalid response format from AI");
    }
  }

  async generateStoryboardImage(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `Cinematic storyboard sketch, high contrast, professional film concept art, dramatic lighting: ${prompt}` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated");
  }

  async generateSpeech(text: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Read this screenplay excerpt with dramatic cinematic narration: ${text.substring(0, 1000)}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }
          }
        }
      }
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return `data:audio/pcm;base64,${base64Audio}`;
    }
    throw new Error("No audio generated");
  }
}

export const gemini = new GeminiService();
