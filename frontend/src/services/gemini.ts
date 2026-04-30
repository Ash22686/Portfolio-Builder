import { GoogleGenAI, Type } from "@google/genai";
import { PortfolioConfig, GenerationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || "" });

function getTechStackRequirements(techStack: string): string {
  const rulesByStack: Record<string, string> = {
    "React + Tailwind": `
TECH STACK IMPLEMENTATION: React + Tailwind (Vite + TypeScript)

Required folder structure:
- package.json
- tsconfig.json
- vite.config.ts
- index.html
- postcss.config.js
- tailwind.config.js
- src/main.tsx
- src/App.tsx
- src/index.css
- src/components/Hero.tsx
- src/components/About.tsx
- src/components/Experience.tsx
- src/components/Projects.tsx
- src/components/Skills.tsx
- src/components/Contact.tsx

Use this exact package.json dependency format and include "type": "module".
`,
    "Next.js + Framer Motion": `
TECH STACK IMPLEMENTATION: Next.js + Framer Motion (App Router + TypeScript)

Required folder structure:
- package.json
- tsconfig.json
- next.config.mjs
- app/layout.tsx
- app/page.tsx
- app/globals.css
- components/Hero.tsx
- components/About.tsx
- components/Experience.tsx
- components/Projects.tsx
- components/Skills.tsx
- components/Contact.tsx

Use this exact package.json dependency format and include "type": "module".
`,
    "HTML + CSS + Vanilla JS": `
TECH STACK IMPLEMENTATION: HTML + CSS + Vanilla JS

Required folder structure:
- index.html
- style.css
- script.js
- assets/images/ (optional placeholders)

Dependency rule:
- This stack must have no package.json.
- In explanation, explicitly write: "no dependencies".
`,
    "Vue + Vite": `
TECH STACK IMPLEMENTATION: Vue + Vite (TypeScript)

Required folder structure:
- package.json
- tsconfig.json
- vite.config.ts
- index.html
- src/main.ts
- src/App.vue
- src/style.css
- src/components/HeroSection.vue
- src/components/AboutSection.vue
- src/components/ExperienceSection.vue
- src/components/ProjectsSection.vue
- src/components/SkillsSection.vue
- src/components/ContactSection.vue

Use this exact package.json dependency format and include "type": "module".
`,
    "Astro + Tailwind": `
TECH STACK IMPLEMENTATION: Astro + Tailwind (TypeScript)

Required folder structure:
- package.json
- tsconfig.json
- astro.config.mjs
- src/pages/index.astro
- src/layouts/BaseLayout.astro
- src/components/Hero.astro
- src/components/About.astro
- src/components/Experience.astro
- src/components/Projects.astro
- src/components/Skills.astro
- src/components/Contact.astro
- src/styles/global.css

Use this exact package.json dependency format and include "type": "module".
`
  };

  return rulesByStack[techStack] || rulesByStack["React + Tailwind"];
}

function parseGenerationResult(rawText: string | undefined): GenerationResult {
  if (!rawText) {
    throw new Error("Empty model response");
  }

  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const parsed = JSON.parse(cleaned) as Partial<GenerationResult>;

  if (!Array.isArray(parsed.files) || typeof parsed.explanation !== "string") {
    throw new Error("Invalid generation payload format");
  }

  const files = parsed.files.filter(
    (file): file is { path: string; content: string } =>
      Boolean(file) &&
      typeof file.path === "string" &&
      file.path.length > 0 &&
      typeof file.content === "string"
  );

  return {
    files,
    explanation: parsed.explanation
  };
}

export async function generatePortfolio(config: PortfolioConfig): Promise<GenerationResult> {
  const model = "gemini-2.5-flash";

  const techStackRequirements = getTechStackRequirements(config.techStack);

  const prompt = `
You are an expert senior web developer.

Your task is to generate a COMPLETE, production-ready portfolio website project.

========================
📌 INPUT DETAILS
========================

RESUME / DETAILS:
${config.resumeText}

TECH STACK:
${config.techStack}

STYLE PREFERENCE:
${config.style}

CUSTOM INSTRUCTIONS:
${config.customInstructions}

SELECTED TECH STACK REQUIREMENTS:
${techStackRequirements}

========================
📌 CRITICAL FORMATTING RULES (MANDATORY)
========================

- EVERY statement MUST be on a new line.
- NEVER write multiple statements on a single line.
- AFTER every semicolon (;) you MUST insert a newline.
- Use proper indentation (2 or 4 spaces consistently).
- Opening and closing brackets must be on separate lines where appropriate.
- Each JSX/HTML tag must be on its own line.
- Each CSS property must be on its own line.
- Each import must be on its own line.
- DO NOT compress code into one line under ANY circumstance.

========================
📌 REQUIREMENTS
========================

1. PROJECT STRUCTURE - Generate a full project structure with ALL necessary files.
2. CODE QUALITY - Code must be clean, readable, modular.
3. DESIGN - Modern, responsive, matches STYLE PREFERENCE.
4. SECTIONS - Hero, About, Experience, Projects, Skills, Contact.

========================
📌 OUTPUT FORMAT (STRICT JSON)
========================

Return ONLY valid JSON (no markdown, no extra text):

{
  "files": [
    {
      "path": "file/path",
      "content": "CODE WITH REAL LINE BREAKS"
    }
  ],
  "explanation": "brief explanation"
}
`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{
        role: "user",
        parts: [{
          text: prompt,
        }],
      }],
    });

    const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
    return parseGenerationResult(text);
  } catch (error) {
    console.error("Generation error:", error);
    throw new Error(`Failed to generate portfolio: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}
