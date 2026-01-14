
import { GoogleGenAI, Type } from "@google/genai";
import { Paper, GroundingSource } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function searchResearchPapers(
  topic: string,
  keywords: string[]
): Promise<{ papers: Paper[]; sources: GroundingSource[] }> {
  const keywordString = keywords.length > 0 ? ` and specifically focusing on keywords: ${keywords.join(', ')}` : '';
  
  const prompt = `
    Find a list of at least 5 significant research papers about "${topic}"${keywordString}.
    Constraints:
    1. The papers MUST have been published in 2023, 2024, or 2025.
    2. Each paper MUST have an associated open artifact (like a GitHub code repository, a dataset on Hugging Face, or a hosted model).
    3. Return the results in a valid JSON array format.

    For each paper, provide:
    - title (string)
    - authors (array of strings)
    - year (number)
    - abstract (a summary)
    - keyFocus (a short, catchy phrase summarizing the main contribution or technique used in the paper, e.g., "Diffractive Neural Networks" or "Sparse Attention Mechanism")
    - paperUrl (the official PDF or landing page URL)
    - artifacts (array of objects with 'type', 'url', and 'description')
    - venue (conference or journal name)

    Ensure the URLs are accurate. Use Google Search to verify the existence of artifacts and publication dates.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              authors: { type: Type.ARRAY, items: { type: Type.STRING } },
              year: { type: Type.NUMBER },
              abstract: { type: Type.STRING },
              keyFocus: { type: Type.STRING },
              paperUrl: { type: Type.STRING },
              venue: { type: Type.STRING },
              artifacts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    url: { type: Type.STRING },
                    description: { type: Type.STRING }
                  },
                  required: ["type", "url"]
                }
              }
            },
            required: ["title", "authors", "year", "abstract", "keyFocus", "paperUrl", "artifacts"]
          }
        }
      }
    });

    const jsonStr = response.text || "[]";
    const papers: Paper[] = JSON.parse(jsonStr).map((p: any, index: number) => ({
      ...p,
      id: `paper-${index}-${Date.now()}`,
      relevanceScore: 100 - index * 5 
    }));

    // Extract grounding sources
    const sources: GroundingSource[] = [];
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    if (groundingMetadata?.groundingChunks) {
      groundingMetadata.groundingChunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || "Search Result",
            uri: chunk.web.uri
          });
        }
      });
    }

    return { papers, sources };
  } catch (error) {
    console.error("Error fetching papers:", error);
    throw new Error("Failed to fetch research papers. Please try again.");
  }
}
