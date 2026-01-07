import { GoogleGenAI, Type } from '@google/genai';
import { GenerateAIProjectPayload, GenerateAIProjectResponse } from '../types';
import { GEMINI_API_KEY, AI_MODEL_NAME } from '../lib/constants';
import JSZip from 'jszip'; // For creating ZIP files

// Initialize GoogleGenAI client
const getGeminiClient = () => {
  if (!GEMINI_API_KEY) {
    throw new Error('Gemini API Key is not configured. Please set process.env.GEMINI_API_KEY.');
  }
  return new GoogleGenAI({ apiKey: GEMINI_API_KEY });
};

// Function to generate AI project (mock if no API key)
export const generateProjectWithAI = async (
  payload: GenerateAIProjectPayload,
): Promise<GenerateAIProjectResponse> => {
  if (!GEMINI_API_KEY) {
    console.warn('Gemini API Key is not set. Returning mock AI generation response.');
    return new Promise((resolve) =>
      setTimeout(() => resolve({
        folderStructure: `
my-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   ├── App.tsx
│   ├── index.tsx
│   └── styles.css
├── .env
├── package.json
└── README.md
        `.trim(),
        readmeContent: `
# My AI-Generated Project: ${payload.title}

## Description
${payload.description}

## Project Type
${payload.type}

## Getting Started
\`\`\`bash
npm install
npm start
\`\`\`

## Basic UI
See the basic UI HTML/CSS structure generated below.
        `.trim(),
        basicUI: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${payload.title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen p-8">
    <div class="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h1 class="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">${payload.title}</h1>
        <p class="text-gray-700 dark:text-gray-300 mb-6">This is a basic UI scaffold for your ${payload.type.toLowerCase()}.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-md">
                <h2 class="text-xl font-semibold text-indigo-700 dark:text-indigo-200 mb-2">Feature 1</h2>
                <p class="text-gray-700 dark:text-gray-300">Description for the first feature.</p>
            </div>
            <div class="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-md">
                <h2 class="text-xl font-semibold text-indigo-700 dark:text-indigo-200 mb-2">Feature 2</h2>
                <p class="text-gray-700 dark:text-gray-300">Description for the second feature.</p>
            </div>
        </div>
        <button class="mt-8 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition duration-200">
            Learn More
        </button>
    </div>
</body>
</html>
        `.trim(),
        zipBase64: '', // Empty for mock
      }), 1500)
    );
  }

  // If API key exists, call Gemini AI
  const ai = getGeminiClient();
  const prompt = `
  You are an expert software architect and frontend developer.
  The user wants to generate a project scaffold for a "${payload.type}" titled "${payload.title}" with the following description: "${payload.description}".

  Your task is to generate:
  1. A realistic folder structure for a modern web/app project using React and Tailwind CSS.
  2. A comprehensive README.md content for the project.
  3. A simple, basic UI (HTML with Tailwind CSS) demonstrating the core idea, focused on clean, modern, responsive design. Single HTML file.

  Return as JSON:
  {
    "folderStructure": "string",
    "readmeContent": "string",
    "basicUI": "string"
  }
  Only return JSON. No extra text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: AI_MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            folderStructure: { type: Type.STRING },
            readmeContent: { type: Type.STRING },
            basicUI: { type: Type.STRING },
          },
          required: ['folderStructure', 'readmeContent', 'basicUI'],
        },
      },
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) throw new Error('AI did not return a valid JSON response.');

    const aiGenerated: Omit<GenerateAIProjectResponse, 'zipBase64'> = JSON.parse(jsonStr);

    // Generate ZIP
    const zip = new JSZip();
    zip.file('README.md', aiGenerated.readmeContent);
    zip.file('src/App.js', `import React from 'react';
function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex items-center justify-center">
      <h1 className="text-4xl font-bold">${payload.title}</h1>
    </div>
  );
}
export default App;
`);
    zip.file('public/index.html', aiGenerated.basicUI);

    // Add dummy placeholder files from folder structure
    const structureLines = aiGenerated.folderStructure.split('\n').filter(line => line.trim() && !line.includes('/') && !line.includes(':'));
    structureLines.forEach(line => {
      const fileName = line.replace(/[^a-zA-Z0-9.\-_]/g, '').trim();
      if (fileName && fileName !== 'my-app') {
        zip.file(fileName, `// Placeholder for ${fileName}`);
      }
    });

    const zipBase64 = await zip.generateAsync({ type: 'base64' });

    return { ...aiGenerated, zipBase64 };

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error(`AI generation failed: ${error instanceof Error ? error.message : String(error)}`);
  }
};
