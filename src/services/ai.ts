import { GoogleGenAI } from '@google/genai';
import type { 
  AutonomyEvidence, 
  ReflectionEvidence, 
  StrategyFrequency, 
  TheoryConnection, 
  AgentFindings 
} from '../types';

const parseJsonRobust = (text: string) => {
  try {
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Failed to parse JSON:", text);
    throw new Error("Invalid JSON response from AI");
  }
};

export const analyzeWithLeadAgent = async (apiKey: string, text: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are the Lead Agent for the Learner Autonomy Reflection Analyzer (LARA).
Your job is to coordinate the analysis of the following qualitative educational data.
Provide a high-level summary of what the data shows regarding learner autonomy, reflection, motivation, and learning strategies.
Ensure you use tentative language like "The evidence suggests" or "may indicate". Do not claim absolute certainty.
Analyze this text:
"""${text}"""

Return a JSON object with this exact structure:
{
  "task": "A brief description of the analysis task",
  "method": "A brief description of how you approached the text",
  "evidenceSummary": "A paragraph summarizing the key themes",
  "findings": "A bulleted list (as a single string with newlines) of the main findings",
  "confidence": "High", "Medium", or "Low"
}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return parseJsonRobust(response.text || '{}') as NonNullable<AgentFindings['leadSummary']>;
  } catch (error: any) {
    console.error("Lead Agent error:", error);
    throw new Error(error.message || "Lead Agent analysis failed");
  }
};

export const analyzeAutonomyEvidence = async (apiKey: string, text: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are the Autonomy Evidence Agent for LARA.
Detect evidence of learner autonomy and self-directed learning behaviors.
Look for patterns such as "I decided", "I planned", "I chose", "I practiced myself".
Use tentative language in your explanations ("The pattern may indicate").
Analyze this text:
"""${text}"""

Return a JSON array of objects with this structure (find 2-4 strong examples):
[
  {
    "quotation": "Exact quote from text",
    "context": "Brief context of the quote",
    "autonomyLabel": "e.g., Self-Planning, Resource Selection",
    "explanation": "Why this shows autonomy (use tentative language)",
    "confidence": "High", "Medium", or "Low"
  }
]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return parseJsonRobust(response.text || '[]') as AutonomyEvidence[];
  } catch (error: any) {
    console.error("Autonomy Agent error:", error);
    throw new Error(error.message || "Autonomy Agent analysis failed");
  }
};

export const analyzeReflectionInterpretation = async (apiKey: string, text: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are the Reflection Interpretation Agent for LARA.
Detect reflective thinking in the text. Look for "I realized", "I learned", "I noticed", "I improved".
Use tentative language ("The evidence suggests").
Analyze this text:
"""${text}"""

Return a JSON array of objects with this structure (find 2-4 strong examples):
[
  {
    "quotation": "Exact quote",
    "context": "Context note",
    "interpretation": "Interpretation of why this is reflective",
    "confidence": "High", "Medium", or "Low"
  }
]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return parseJsonRobust(response.text || '[]') as ReflectionEvidence[];
  } catch (error: any) {
    console.error("Reflection Agent error:", error);
    throw new Error(error.message || "Reflection Agent analysis failed");
  }
};

export const analyzeStrategiesMeasurement = async (apiKey: string, text: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are the Strategies Measurement Agent for LARA.
Detect learning strategies mentioned in the text (e.g., Note-taking, Self-study, Flashcards).
Estimate their relative frequency based on the text.
Analyze this text:
"""${text}"""

Return a JSON array of objects with this structure (return up to 5 strategies):
[
  {
    "strategy": "Strategy Name",
    "frequency": 5, // Integer representing relative count/mentions
    "percentage": 25 // Integer representing rough percentage of total strategies
  }
]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return parseJsonRobust(response.text || '[]') as StrategyFrequency[];
  } catch (error: any) {
    console.error("Strategies Agent error:", error);
    throw new Error(error.message || "Strategies Agent analysis failed");
  }
};

export const analyzeTheoryConnection = async (apiKey: string, text: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are the Applied Linguistics Theory Agent for LARA.
Connect findings from the text to Applied Linguistics theory (Learner Autonomy, Reflection, Motivation, Learning Strategies).
Do not provide a general textbook summary. Connect specific evidence to theory.
Use tentative language ("The examples appear to show").
Analyze this text:
"""${text}"""

Return a JSON array of objects with this structure (find 2-3 connections):
[
  {
    "evidence": "Brief summary of evidence found in text",
    "theoryConnection": "Name of theoretical concept (e.g., Vygotsky's ZPD, Deci & Ryan Self-Determination)",
    "explanation": "How the evidence connects to the theory",
    "confidence": "High", "Medium", or "Low"
  }
]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return parseJsonRobust(response.text || '[]') as TheoryConnection[];
  } catch (error: any) {
    console.error("Theory Agent error:", error);
    throw new Error(error.message || "Theory Agent analysis failed");
  }
};

export const analyzeReviewAgent = async (apiKey: string, text: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `You are the Review Agent for LARA.
Your job is to challenge findings, detect weak evidence, detect ambiguity, and recommend human checking.
Identify limitations based on the provided text.
Analyze this text:
"""${text}"""

Return a JSON object with this exact structure:
{
  "potentialProblems": ["problem 1", "problem 2"],
  "weakEvidenceAlerts": ["alert 1"],
  "ambiguousCases": ["case 1"],
  "humanVerificationNotes": ["note 1", "note 2"]
}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    return parseJsonRobust(response.text || '{}') as NonNullable<AgentFindings['review']>;
  } catch (error: any) {
    console.error("Review Agent error:", error);
    throw new Error(error.message || "Review Agent analysis failed");
  }
};
