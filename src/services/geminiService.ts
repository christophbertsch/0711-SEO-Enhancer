
import { GoogleGenAI, Type } from "@google/genai";
import { Product, EnrichedData } from '../types';

// IMPORTANT: Your API key must be set in an environment variable `process.env.API_KEY`
// This setup assumes the environment variable is configured where this code runs.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set in environment variables.");
  // This will prevent the app from functioning correctly, but we avoid throwing an error
  // to allow the UI to render and show a more graceful error to the user when they try to enrich.
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        seoTitle: {
            type: Type.STRING,
            description: "A compelling, SEO-friendly title, under 60 characters."
        },
        metaDescription: {
            type: Type.STRING,
            description: "A meta description, under 160 characters, that entices clicks from search results."
        },
        enrichedDescription: {
            type: Type.STRING,
            description: "An engaging, detailed, and SEO-optimized product description for an e-commerce website. Use paragraphs and bullet points for features, and highlight key benefits. Format with Markdown."
        }
    },
    required: ["seoTitle", "metaDescription", "enrichedDescription"],
};


export const enrichProductInfo = async (product: Product): Promise<EnrichedData> => {
    if (!API_KEY) {
        throw new Error("Gemini API Key is not configured. Please set the process.env.API_KEY environment variable.");
    }
    
    const featuresString = product.features.map(f => `- ${f.key}: ${f.value}`).join('\n');

    const prompt = `
You are an expert SEO and e-commerce copywriter specializing in technical and industrial products.
Your task is to enrich the following product information for maximum online visibility, search engine ranking, and customer engagement.

Product Details:
- Name: ${product.name}
- ETIM Class: ${product.etimClass}
- ETIM Group: ${product.etimGroup}
- Base Description: ${product.description}
- Technical Features:
${featuresString}

Based on ALL the provided information, generate the following content. Ensure the tone is professional, trustworthy, and persuasive for an audience of engineers, technicians, and purchasing managers.

1.  **seoTitle**: Create a compelling, SEO-friendly title. It must be under 60 characters. Include the main product name and a key feature or benefit.
2.  **metaDescription**: Write a meta description. It must be under 160 characters. It should summarize the product's purpose and key benefits to entice clicks from search engine results pages.
3.  **enrichedDescription**: Write a comprehensive and engaging product description for an e-commerce website. 
    - Start with a compelling opening paragraph.
    - Create a "Key Features" section using a bulleted list derived from the technical features.
    - Add an "Applications" or "Benefits" section explaining how the product helps the user.
    - Conclude with a summary sentence.
    - The entire description should be well-structured, easy to read, and optimized with relevant keywords from the product details.
    - Format the output using Markdown for paragraphs and bullet points.
`;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.5,
            }
        });

        const jsonText = response.text.trim();
        const enrichedData: EnrichedData = JSON.parse(jsonText);

        return enrichedData;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid response from the AI model.");
    }
};