import { GameMode, GameQuestion } from '../types';

const shuffleArray = <T,>(array: T[]): T[] => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export const generateGameQuestions = async (mode: GameMode): Promise<GameQuestion[]> => {
  try {
    const response = await fetch('/.netlify/functions/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mode }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Error response from serverless function:", errorBody);
      throw new Error(`伺服器錯誤: ${response.status} ${response.statusText}`);
    }

    let parsedData = await response.json();

    if (!Array.isArray(parsedData)) {
      const keys = Object.keys(parsedData);
      if (keys.length === 1 && Array.isArray(parsedData[keys[0]])) {
        parsedData = parsedData[keys[0]];
      } else {
        console.error("Unexpected data format from server:", parsedData);
        throw new Error("從伺服器收到的資料格式不符預期。");
      }
    }

    const questions: GameQuestion[] = parsedData
      .map((item: any): GameQuestion | null => {
        const sanitizedOptions = Array.isArray(item.options) ? item.options.filter((opt: any) => typeof opt === 'string') : [];

        // Validate that the question has exactly 4 options and the answer is included.
        if (
          !item ||
          typeof item.question !== 'string' ||
          !Array.isArray(item.options) ||
          sanitizedOptions.length !== 4 ||
          typeof item.answer !== 'string' ||
          !sanitizedOptions.includes(item.answer) ||
          typeof item.hint !== 'string'
        ) {
          console.warn('Skipping malformed, incomplete, or invalid question object from API:', item);
          return null;
        }

        return {
          question: item.question,
          options: shuffleArray(sanitizedOptions), // Shuffle client-side as a safeguard
          answer: item.answer,
          hint: item.hint,
        };
      })
      .filter((q): q is GameQuestion => q !== null);

    if (questions.length === 0) {
        if (parsedData.length > 0) {
            throw new Error("API 回應的資料格式錯誤，或所有題目都不符合 4 個選項的要求。");
        } else {
            throw new Error("API 未回傳任何有效的題目。");
        }
    }

    return questions;

  } catch (error) {
    console.error("呼叫雲端函式時發生錯誤:", error);
    throw error;
  }
};