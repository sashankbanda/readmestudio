import { GoogleGenAI, Type } from "@google/genai";
import { Tone, DetectedStyles, SelectedStyles } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
const model = 'gemini-2.5-flash';

export async function analyzeReadme(originalReadme: string, referenceReadme: string): Promise<{ sections: string[], styles: DetectedStyles }> {
  const prompt = `
    Analyze the two README.md files provided below.

    **TASK 1: Identify Sections**
    From the "ORIGINAL README", identify all the main markdown sections. A section is defined as a line starting with one or more '#' characters. Return a list of these section titles exactly as they appear.

    **TASK 2: Detect Stylistic Elements**
    From the "REFERENCE README", analyze its stylistic elements. For each element in the provided JSON schema, determine if it's present.
    - banner: Look for a prominent hero image, logo, or ASCII art at the very top.
    - badges: Look for a collection of shields.io-style badges, usually for build status, license, etc., typically appearing after the main title.
    - toc: Look for a "Table of Contents" section with clickable links to other sections.
    - sectionTitle: Analyze the style of section titles (e.g., "## 🚀 Features"). Extract one full example.
    - formattingPatterns: Identify any recurring special formatting, like using blockquotes for notes (e.g., "> **Note:** ...") or specific emoji usage. Provide one example.

    **ORIGINAL README:**
    ---
    ${originalReadme}
    ---

    **REFERENCE README:**
    ---
    ${referenceReadme}
    ---
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      sections: {
        type: Type.ARRAY,
        description: 'List of section titles from the original README.',
        items: { type: Type.STRING },
      },
      styles: {
        type: Type.OBJECT,
        description: 'Detected stylistic elements from the reference README.',
        properties: {
          banner: {
            type: Type.OBJECT,
            properties: {
              found: { type: Type.BOOLEAN },
              markdown: { type: Type.STRING, description: "The markdown for the banner if found." }
            }
          },
          badges: {
            type: Type.OBJECT,
            properties: {
              found: { type: Type.BOOLEAN },
              markdown: { type: Type.STRING, description: "The markdown for the badges if found." }
            }
          },
          toc: {
            type: Type.OBJECT,
            properties: {
              found: { type: Type.BOOLEAN },
              description: { type: Type.STRING, description: "Description of the ToC if found." }
            }
          },
          sectionTitle: {
            type: Type.OBJECT,
            properties: {
              found: { type: Type.BOOLEAN },
              example: { type: Type.STRING, description: "An example of a section title's markdown." }
            }
          },
          formattingPatterns: {
            type: Type.OBJECT,
            properties: {
              found: { type: Type.BOOLEAN },
              example: { type: Type.STRING, description: "An example of a special formatting pattern." }
            }
          },
        }
      }
    }
  };

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: responseSchema,
    }
  });

  const jsonText = response.text;
  try {
    const parsed = JSON.parse(jsonText);
    return parsed;
  } catch (e) {
    console.error("Failed to parse analysis JSON:", jsonText);
    throw new Error("The AI returned an invalid analysis format.");
  }
}

interface GenerateReadmeParams {
  originalReadme: string;
  referenceReadme: string;
  newAdditions?: string;
  tone: Tone;
  selectedSections: string[];
  selectedStyles: SelectedStyles;
  isRemixMode?: boolean;
}

export async function generateReadme({
  originalReadme,
  referenceReadme,
  newAdditions,
  tone,
  selectedSections,
  selectedStyles,
  isRemixMode = false,
}: GenerateReadmeParams): Promise<string> {
  let styleInstructions = Object.entries(selectedStyles)
    .filter(([, isSelected]) => isSelected)
    .map(([key]) => key)
    .join(', ');

  if (!styleInstructions) {
    styleInstructions = 'no specific styles';
  }
  
  const hasNewAdditions = newAdditions && newAdditions.trim().length > 0;
  
  const coreTask = isRemixMode
    ? `**YOUR GOAL: Remix the Layout**
    Your primary goal is to adapt the content from the "ORIGINAL README" and "NEW ADDITIONS" to fit perfectly into the structure, layout, and style of the "REFERENCE README". The reference is a template; replace its placeholder text with relevant information from the original and new content. Preserve the visual structure (like banners, columns, etc.) of the reference.`
    : `**YOUR GOAL: Improve the README**
    Rewrite the "ORIGINAL README" by intelligently merging the "NEW ADDITIONS" (if provided) and incorporating the best practices and stylistic elements from the "REFERENCE README".`;

  const toneInstruction = tone === 'Original'
    ? 'Preserve the writing style and tone of the "ORIGINAL README" as closely as possible. Do not rewrite content for stylistic reasons unless absolutely necessary for merging new content.'
    : `Adopt a "${tone}" tone throughout the document.`;

  const prompt = `
    You are an expert technical writer tasked with creating a high-quality README.md file.

    ${coreTask}

    **CONTEXT:**
    - **REFERENCE README:** This file is the primary style and structural guide.
    - **ORIGINAL README:** ${isRemixMode ? 'This provides the core content to populate the reference layout. If it is empty, use the new additions only.' : 'The base content that needs to be improved.'}
    ${hasNewAdditions ? '- **NEW ADDITIONS:** New content, features, or sections that must be logically integrated into the final README.' : ''}

    **INSTRUCTIONS:**
    1.  **Merge & Adapt Content:** 
        ${isRemixMode 
            ? 'Intelligently map the content from the ORIGINAL README and NEW ADDITIONS into the sections and layout provided by the REFERENCE README. If the reference has placeholders like "[Project Name]", fill them from the original. If the original has sections not in the reference, find the most logical place to merge them.'
            : `Integrate the "NEW ADDITIONS" content into the "ORIGINAL README". Place the new content in the most logical sections. You may rephrase and reorganize existing content for clarity.`
        }
        Do not invent new features or information.
    2.  **Tone:** ${toneInstruction}
    3.  **Sections:** ${!isRemixMode ? `Focus your regeneration and improvement efforts on the following sections: ${selectedSections.join(', ')}. Keep all other sections from the original README exactly as they are.` : 'Use all sections from the REFERENCE README as the primary structure.'}
    4.  **Styling:** Apply the following stylistic elements inspired by the REFERENCE README: ${styleInstructions}.
    5.  **Output:** Return only the complete, final markdown for the new README file. Do not include any explanations, preamble, or markdown formatting specifiers (like \`\`\`markdown).

    ---
    **REFERENCE README (The Style & Structure Template):**
    ${referenceReadme}
    ---
    **ORIGINAL README (The Source Content):**
    ${originalReadme}
    ---
    ${hasNewAdditions ? `
    **NEW ADDITIONS (More Source Content):**
    ${newAdditions}
    ---
    ` : ''}
  `;


  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text;
}

export async function analyzeImportedLayout(markdown: string): Promise<{ name: string; markdown: string }[]> {
    const prompt = `
    Analyze the provided README.md markdown. Your task is to identify and extract the main structural components.
    Group the markdown into logical, high-level blocks. Return a JSON array where each object has a "name" and its corresponding "markdown".

    Here are the component names you should look for and group by:
    - "Header / Banner": The top-most section, usually containing a logo, title, and a short description.
    - "Badges": The collection of status badges (shields.io style).
    - "Navigation / ToC": A table of contents or key navigation links.
    - "Core Content": The main sections like "Features", "Installation", "Usage", "API Reference". Group these together.
    - "Contributing / Community": Sections related to contribution guidelines, code of conduct, or community links.
    - "License / Footer": The license statement and any final footer content.

    If a section is not present, do not include it in the output.

    **README Markdown:**
    ---
    ${markdown}
    ---
    `;

    const responseSchema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING, description: "The name of the structural component (e.g., 'Header / Banner')." },
                markdown: { type: Type.STRING, description: "The full markdown content for that component." }
            },
            required: ["name", "markdown"]
        }
    };

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: responseSchema,
        }
    });
    
    const jsonText = response.text;
    try {
        const parsed = JSON.parse(jsonText);
        return parsed;
    } catch (e) {
        console.error("Failed to parse imported layout analysis JSON:", jsonText);
        throw new Error("The AI returned an invalid format for the imported layout.");
    }
}