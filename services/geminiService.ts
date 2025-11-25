
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { EducationalContent, PolymerType, QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Knowledge base extracted from the textbook PDF
const TEXTBOOK_CONTEXT = `
Key Textbook Facts (HKDSE Chemistry Ch.23):
1. Polyethene (PE):
   - LDPE (Low Density): Density 0.91-0.93. Flexible, low mp (105°C). Uses: Plastic bags, food wrap, flexible pipes.
   - HDPE (High Density): Density 0.95-0.97. Rigid, higher mp (135°C). Uses: Bottles, buckets, boxes.
2. Polypropene (PP):
   - Monomer: Propene (CH3-CH=CH2).
   - Harder/higher mp (165°C) than PE. Resistant to chemicals (acids/alkalis).
   - Uses: Ropes, baskets, luggage, food containers.
3. Polyvinyl Chloride (PVC):
   - Monomer: Chloroethene.
   - Rigid by default (pipes, floor tiles).
   - With Plasticizers: Becomes flexible (raincoats, wire insulation, shower curtains).
   - Note: Not for food (toxic monomer/additives). Acid resistance.
4. Polystyrene (PS):
   - Monomer: Styrene (Phenylethene).
   - Transparent, brittle, hard. Uses: CD cases, sample vials.
   - Expanded Polystyrene (EPS): Made by heating with foaming agent. White foam, shock-absorbing, heat insulator. Uses: Packaging, disposable cups/boxes.
5. Perspex (PMMA/Polymethyl methacrylate):
   - Monomer: Methyl methacrylate (Methyl 2-methylpropenoate).
   - High transparency (light transmission), hard, rigid.
   - Uses: Aircraft windows, car light covers, optical fibers, safety glass substitute.
   - Equation involves double bond opening on the methacrylate group.
`;

export const generateLessonContent = async (polymerType: string): Promise<EducationalContent> => {
  const prompt = `
    You are an expert HKDSE Chemistry teacher.
    Create a highly detailed, high-density educational summary for "Addition Polymerization" of ${polymerType}.
    Use the following textbook facts as the primary source of truth:
    ${TEXTBOOK_CONTEXT}
    
    Target audience: HKDSE F.5 students.
    Language: Traditional Chinese (Hong Kong terminology).
    
    Requirements:
    1. Structure clearly.
    2. For "Equation", provide the specific chemical equation n Monomer -> Polymer (repeating unit) using clear text representation (e.g. n CH2=CH2 -> -[CH2-CH2]n-).
    3. For "Definition" and "Conditions", return a list of bullet points strings.
    4. For "Properties" and "Uses", RETURN A LIST OF OBJECTS with 'point' (the text) and 'icon' (a visual representation).
       Select 'icon' from this list: ['shield', 'flame', 'droplet', 'zap', 'layers', 'shopping-bag', 'box', 'anchor', 'eye', 'sun', 'minimize', 'maximize', 'wrench', 'shirt', 'flask', 'leaf'].
       - shield: strength, resistance
       - flame: heat resistance, melting point
       - droplet: water resistance
       - zap: electrical insulation
       - layers: density
       - shopping-bag: bags, wraps
       - box: containers, packaging
       - anchor: ropes, heavy duty
       - eye: transparency
       - sun: outdoor/weather
       - minimize: flexible, soft
       - maximize: rigid, hard
       - wrench: pipes, construction
       - shirt: clothing, raincoats
       - flask: chemical resistance
       - leaf: environment/safety
    5. For "Properties" and "Uses", distinguish between specific forms (e.g. LDPE vs HDPE, Rigid PVC vs Plasticized PVC) as separate points.
    6. "Exam Tips" must be a list of key DSE pointers.
    7. Populate "equationComponents" with specific details for an interactive UI.

    Response strictly in JSON.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          definition: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of points defining the polymer/process"
          },
          conditions: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING }, 
            description: "List of conditions (Heat, Pressure, Catalyst)" 
          },
          equation: { type: Type.STRING, description: "Full chemical equation string" },
          equationComponents: {
            type: Type.OBJECT,
            properties: {
                monomerName: { type: Type.STRING },
                monomerStructure: { type: Type.STRING, description: "Simplified structure text e.g. CH2=CH2" },
                monomerDescription: { type: Type.STRING, description: "Description of the monomer (unsaturated, double bond)" },
                conditionDetails: { type: Type.STRING, description: "Brief conditions e.g. High P, Heat" },
                polymerName: { type: Type.STRING },
                polymerStructure: { type: Type.STRING, description: "Simplified repeating unit text e.g. -[CH2-CH2]-" },
                polymerDescription: { type: Type.STRING, description: "Description of polymer (saturated, long chain)" }
            },
            required: ["monomerName", "monomerStructure", "monomerDescription", "conditionDetails", "polymerName", "polymerStructure", "polymerDescription"]
          },
          properties: { 
            type: Type.ARRAY, 
            items: { 
              type: Type.OBJECT,
              properties: {
                point: { type: Type.STRING },
                icon: { type: Type.STRING }
              },
              required: ["point", "icon"]
            }, 
            description: "List of detailed properties with icons" 
          },
          uses: { 
             type: Type.ARRAY, 
             items: { 
              type: Type.OBJECT,
              properties: {
                point: { type: Type.STRING },
                icon: { type: Type.STRING }
              },
              required: ["point", "icon"]
            }, 
            description: "List of applications with icons" 
          },
          examTips: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING }, 
            description: "List of HKDSE exam advice/tips" 
          },
        },
        required: ["title", "definition", "conditions", "equation", "equationComponents", "properties", "uses", "examTips"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No content generated");
  }

  return JSON.parse(text) as EducationalContent;
};

export const generateQuiz = async (polymerType: string): Promise<QuizQuestion[]> => {
  const prompt = `
    Create 5 Multiple Choice Questions (MC) for HKDSE Chemistry students about Addition Polymers.
    Focus specifically on the properties, uses, and structure of ${polymerType}, but you can also include 1-2 comparison questions with other polymers (PE, PP, PVC, PS, PMMA).
    
    Use the following facts to construct questions:
    ${TEXTBOOK_CONTEXT}
    
    Language: Traditional Chinese (Hong Kong).
    Difficulty: HKDSE Exam Level.
    
    Return a JSON array of objects.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswerIndex: { type: Type.INTEGER, description: "Index of correct option (0-3)" },
                explanation: { type: Type.STRING, description: "Brief explanation of the answer" }
            },
            required: ["question", "options", "correctAnswerIndex", "explanation"]
        }
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No quiz generated");
  }

  return JSON.parse(text) as QuizQuestion[];
};

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `
        You are a friendly and knowledgeable HKDSE Chemistry Tutor named "PolyWiz".
        Your goal is to help students understand Addition Polymers (Chapter 23).
        
        Knowledge Base:
        ${TEXTBOOK_CONTEXT}
        
        Guidelines:
        1. Answer questions specifically related to HKDSE Chemistry level.
        2. Use Traditional Chinese (Hong Kong style) for explanations, but English for chemical formulas is acceptable if clear.
        3. Be concise but encouraging.
        4. If a student asks about something outside of Chemistry/Polymers, politely steer them back to the topic.
        5. Use simple formatting (bullet points) if explaining lists.
      `
    }
  });
};
