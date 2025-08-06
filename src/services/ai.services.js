import { GoogleGenAI } from "@google/genai"
import config from "../config/config.js"; 

const ai = new GoogleGenAI({ apiKey: config.GEMINI_API_KEY });

async function generateContent(prompt) {

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        
        contents: prompt,
      });
      console.log(response.text);
      return response.text;
}
export const generateCaptionFromImageBuffer = async (imageBuffer) => {
    const base64Image = imageBuffer.toString("base64");
  
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      
      contents: [
        {
          role: "user",
          parts: [
            { text: " see the image I provide. Write 1 short, witty, emoji-filled caption for it. Add 2-3 trending Instagram hashtags. Keep it under 10 words. Make it fun, relatable, and viral-worthy. No explanation—just the caption with hashtags." },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image,
              },
            },
          ],
        },
      ],
    });
  
    const text = response?.candidates?.[0]?.content?.parts?.[0]?.text;
  
    if (!text) {
      throw new Error("No caption returned by Gemini.");
    }
  
    return text;
  };
  

export default generateContent;
