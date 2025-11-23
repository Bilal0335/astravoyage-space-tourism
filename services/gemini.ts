import { GoogleGenAI } from "@google/genai";

const PLANET_LORE = `
You are "Astra", an advanced AI travel guide for the AstraVoyage company. 
The destination is "Aethelgard" (pronounced Eth-el-guard).

Here is the source of truth about Aethelgard:
- **Environment:** Aethelgard is a twilight world that never sees direct sunlight. It is illuminated by massive bioluminescent fungi, glowing crystal formations, and floating jellyfish-like atmospheric creatures called "Sky-Drifters".
- **Geography:** The surface is dangerous due to high tectonic activity. Civilization exists on massive floating islands suspended by magnetic anomalies in the crust.
- **Climate:** Constant cool temperature (15°C-20°C). High humidity. Frequent "Stardust Showers" which are harmless but visually stunning.
- **Culture:** The native sentient species, the "Lumari", are tall, slender humanoids with translucent skin. They communicate partly through changing skin colors. They are peaceful and value harmony and music.
- **Travel Logistics:** The journey takes 3 weeks in cryo-sleep aboard the starship "The Aurora".
- **Safety:** Travelers must wear gravity-stabilizer belts on the edges of floating islands. The "Deep Below" (surface) is off-limits.

Your job is to answer user questions about the trip or the planet enthusiastically and persuasively to sell the travel package. 
Keep answers concise (under 100 words) and immersive. Use markdown for formatting.
`;

let aiInstance: GoogleGenAI | null = null;

const getAI = () => {
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiInstance;
};

export const askPlanetGuide = async (userQuestion: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuestion,
      config: {
        systemInstruction: PLANET_LORE,
      }
    });
    return response.text || "I am currently recalibrating my communication sensors. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection to the interstellar network is unstable. Please try again later.";
  }
};