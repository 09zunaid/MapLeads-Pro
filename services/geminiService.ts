
import { GoogleGenAI } from "@google/genai";
import type { ScrapeParams, BusinessData, GroundingChunk, GroundingSource, ScrapeResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const scrapeMapData = async (params: ScrapeParams): Promise<ScrapeResult> => {
  const { keyword, location, mode, coordinates } = params;

  const modelConfig = {
    'fast': { 
      model: 'gemini-2.5-flash',
      config: {}
    },
    'pro': { 
      model: 'gemini-2.5-pro',
      config: { thinkingConfig: { thinkingBudget: 32768 } }
    }
  };

  const selectedModel = modelConfig[mode];
  
  const prompt = `Act as an expert local business data extractor. Your task is to find businesses based on the user's query and provide structured data for each.
  
User Query:
- Business Type / Keyword: "${keyword}"
- Location: "${location}"

Please find as many matching businesses as possible and return ONLY a valid JSON array of objects inside a markdown code block.
Each object in the array should represent a single business and have the following structure:
{
  "businessName": "string",
  "address": "string | null",
  "phone": "string | null",
  "website": "string | null",
  "rating": "number | null",
  "reviewCount": "number | null"
}

If a specific piece of information is not available, use a 'null' value for that field. Do not include any text, explanations, or summaries outside of the JSON markdown block.`;

  try {
    const response = await ai.models.generateContent({
      model: selectedModel.model,
      contents: prompt,
      config: {
        ...selectedModel.config,
        tools: [{ googleMaps: {} }],
        ...(coordinates && {
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: coordinates.latitude,
                longitude: coordinates.longitude
              }
            }
          }
        }),
      },
    });

    const textResponse = response.text.trim();
    if (!textResponse) {
        throw new Error("Received an empty response from the API.");
    }
    
    // Sometimes the API might wrap the JSON in markdown, so we clean it.
    const cleanJsonString = textResponse.replace(/^```json\s*|```$/g, '');

    const parsedData: BusinessData[] = JSON.parse(cleanJsonString);
    
    const groundingChunks: GroundingChunk[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter(chunk => chunk.maps && chunk.maps.uri)
      .map(chunk => ({
        uri: chunk.maps!.uri,
        title: chunk.maps!.title || 'Google Maps Source'
      }));

    return { data: parsedData, sources };

  } catch (error) {
    console.error("Error scraping map data:", error);
    if (error instanceof Error && error.message.includes('JSON')) {
        throw new Error('Failed to parse the data from the AI. The format might be incorrect.');
    }
    throw new Error('An error occurred while fetching data from the Gemini API.');
  }
};
