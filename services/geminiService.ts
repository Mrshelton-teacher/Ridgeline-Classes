
import { GoogleGenAI, Type } from "@google/genai";
import { Question, GlossaryTerm, Strand, Standard } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const questionSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        questionText: { type: Type.STRING },
        options: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
            },
            required: ['id', 'text'],
          }
        },
        correctOptionId: { type: Type.STRING },
        explanation: { type: Type.STRING },
      },
      required: ['questionText', 'options', 'correctOptionId', 'explanation'],
    }
};

const glossarySchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            term: { type: Type.STRING },
            definition: { type: Type.STRING },
        },
        required: ['term', 'definition'],
    }
};

const generateQuestionsForStandard = async (standard: Standard): Promise<Omit<Question, 'id' | 'strandId' | 'standardId'>[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following curriculum standard for 'Sports & Outdoor Recreation Marketing', create two distinct, high-quality multiple-choice questions suitable for a high school test. Ensure options are plausible and the explanation is clear. Use option IDs 'A', 'B', 'C', 'D'. Curriculum Standard: "${standard.title}: ${standard.description}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: questionSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const questions = JSON.parse(jsonText);
    
    // Validate that we received an array of at least two questions
    if (!Array.isArray(questions) || questions.length < 2) {
        console.warn(`Gemini returned fewer than 2 questions for standard ${standard.id}. Retrying...`);
        // Simple retry logic
        return await generateQuestionsForStandard(standard);
    }

    return questions.slice(0, 2);
  } catch (error) {
    console.error(`Error generating questions for standard ${standard.id}:`, error);
    return [];
  }
};


export const generateAllTestData = async (strands: Strand[], fullText: string): Promise<{ questions: Question[], glossary: GlossaryTerm[] }> => {
  console.log("Generating test data from Gemini...");

  const allQuestions: Question[] = [];
  const questionPromises: Promise<void>[] = [];

  for (const strand of strands) {
    for (const standard of strand.standards) {
      const promise = generateQuestionsForStandard(standard).then(generatedQuestions => {
        generatedQuestions.forEach((q, index) => {
          allQuestions.push({
            ...q,
            id: `${standard.id}-q${index + 1}`,
            strandId: strand.id,
            standardId: standard.id,
          });
        });
      });
      questionPromises.push(promise);
    }
  }

  const glossaryPromise = ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `From the following text about 'Sports & Outdoor Recreation Marketing', extract a list of at least 15 key vocabulary terms. For each term, provide a simple, clear definition suitable for a high school student. Format the output as a JSON array. Here is the text: "${fullText}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: glossarySchema,
        temperature: 0.5,
      },
  }).then(response => {
      try {
        return JSON.parse(response.text.trim());
      } catch (e) {
        console.error("Failed to parse glossary JSON", e);
        return [];
      }
  }).catch(error => {
      console.error("Error generating glossary:", error);
      return [];
  });

  await Promise.all([...questionPromises, glossaryPromise]);
  const glossary = await glossaryPromise;

  console.log(`Generated ${allQuestions.length} questions and ${glossary.length} glossary terms.`);
  return { questions: allQuestions, glossary };
};
