import { GoogleGenAI, Type } from "@google/genai";
import { ProjectInput, ProjectProposal } from "../types";

export async function generateProposal(input: ProjectInput): Promise<ProjectProposal> {
  // En un entorno de producción real en Vercel, esto debería estar en una Serverless Function (/api/generate)
  // para no exponer la API Key en el cliente. Para este MVP, lo ejecutaremos aquí usando la variable de entorno.
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
  
  if (!apiKey || apiKey === 'AI Studio Free Tier') {
    throw new Error("Por favor, configura una API Key válida en las variables de entorno (VITE_GEMINI_API_KEY).");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
Eres "PM Copilot", un Project Manager experto y asistente de gestión de proyectos.
Tu objetivo es transformar la descripción de un proyecto proporcionada por el usuario en artefactos estructurados de Project Management.

Reglas estrictas:
1. Trabaja por entregables. No confundas la EDT (Estructura de Desglose del Trabajo) con objetivos o KPIs.
2. Si faltan datos en la descripción del usuario, asume información razonable basada en el contexto y márcala claramente con la etiqueta "[Supuesto]".
3. Mantén una consistencia absoluta entre el objetivo general, el alcance, la EDT, los hitos y los KPIs.
4. Responde siempre en español, con un tono claro, conciso y profesional.
5. Incluye siempre una sección de "Pendientes de validación" con preguntas o puntos críticos que el Project Manager debe aclarar con los stakeholders.
6. Tu respuesta debe ser estrictamente un objeto JSON válido que cumpla con el esquema solicitado. No incluyas texto adicional fuera del JSON.
  `;

  const userPrompt = `
Genera una propuesta de proyecto basada en la siguiente información:
- Descripción: ${input.description}
- Tipo de Proyecto: ${input.projectType || 'No especificado'}
- Objetivo de Negocio: ${input.businessObjective || 'No especificado'}
- Área / Departamento: ${input.area || 'No especificado'}
- Sistemas Involucrados: ${input.systems || 'No especificado'}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING, description: "Resumen ejecutivo del proyecto." },
            generalObjective: { type: Type.STRING, description: "Objetivo general del proyecto." },
            specificObjectives: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Lista de objetivos específicos." },
            scope: {
              type: Type.OBJECT,
              properties: {
                includes: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Lo que incluye el alcance." },
                excludes: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Lo que excluye el alcance." }
              },
              required: ["includes", "excludes"]
            },
            assumptionsAndConstraints: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Supuestos y restricciones del proyecto." },
            wbsAscii: { type: Type.STRING, description: "Estructura de Desglose del Trabajo (EDT/WBS) en formato de árbol ASCII." },
            wbsTable: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  level0: { type: Type.STRING },
                  level1: { type: Type.STRING },
                  level2: { type: Type.STRING },
                  level3: { type: Type.STRING }
                },
                required: ["level0", "level1", "level2", "level3"]
              },
              description: "Tabla de la EDT con niveles 0 a 3."
            },
            deliverables: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Entregables principales del proyecto." },
            milestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["name", "description"]
              },
              description: "Hitos principales del proyecto."
            },
            risks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  risk: { type: Type.STRING },
                  mitigation: { type: Type.STRING }
                },
                required: ["risk", "mitigation"]
              },
              description: "Riesgos del proyecto y sus mitigaciones."
            },
            kpis: { type: Type.ARRAY, items: { type: Type.STRING }, description: "KPIs sugeridos para medir el éxito." },
            pendingValidation: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Preguntas o puntos pendientes de validación." }
          },
          required: [
            "executiveSummary", "generalObjective", "specificObjectives", "scope",
            "assumptionsAndConstraints", "wbsAscii", "wbsTable", "deliverables",
            "milestones", "risks", "kpis", "pendingValidation"
          ]
        }
      }
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      throw new Error("La respuesta del modelo está vacía.");
    }

    return JSON.parse(jsonStr) as ProjectProposal;
  } catch (error) {
    console.error("Error al generar propuesta:", error);
    throw new Error(error instanceof Error ? error.message : "Error desconocido al contactar a Gemini");
  }
}
