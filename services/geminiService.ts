
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function generateFashionContent(prompt: string) {
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    You are a luxury fashion marketing expert. 
    Generate a bilingual (English and Persian) caption for a luxury fashion post.
    The theme is always "Black and Gold Luxury".
    Always include the discount code "INSTA10" for 10% off.
    Always include the link: https://ko-fi.com/s/6473a28899
    Format the output as JSON with fields: captionEn, captionFa, hashtags.
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          captionEn: { type: Type.STRING },
          captionFa: { type: Type.STRING },
          hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
        }
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateFashionImage(prompt: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `High-end luxury fashion photography, black and gold theme, cinematic lighting, 8k resolution, elegant, sophisticated: ${prompt}` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "4:5"
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return imageUrl;
}
