import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeFashionTrend = async (context: string): Promise<string> => {
  if (!apiKey) return "AI сервисы временно недоступны. Пожалуйста, настройте API Key.";

  try {
    const model = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
      model,
      contents: `Ты главный редактор элитного авангардного цифрового журнала мод под названием "ПОНЕДЕЛЬНИК" (MONDAY). 
      
      Проанализируй следующий контекст, касающийся модной коллекции или темы, и напиши короткую, хлесткую, абстрактную и сложную редакторскую заметку на РУССКОМ ЯЗЫКЕ (максимум 50 слов).
      Используй слова вроде "текстура", "форма", "нарратив", "минимализм", "постсоветский", "брутализм", "ирония".
      Пиши загадочно, как для высокого глянца.
      
      Контекст: ${context}`,
    });

    return response.text || "Мода — это невысказанный язык.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ошибка интерпретации стиля.";
  }
};