import { GoogleGenAI, Type, Chat } from "@google/genai";
import { User, Job, PersonalityResult } from '../types';

// WARNING: In a real production app, never expose API_KEY on client side.
// This should be proxied through a backend. For this MVP, we access it from env.
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const analyzePersonality = async (traits: Record<string, number>, role: string): Promise<{ analysis: string, suggestedPath: string, skills: string[] }> => {
  if (!apiKey) {
    return {
      analysis: "API Key یافت نشد. این یک تحلیل پیش‌فرض است. شما فردی با پشتکار بالا به نظر می‌رسید.",
      suggestedPath: "توسعه نرم‌افزار",
      skills: ["Problem Solving", "Logic"]
    };
  }

  const prompt = `
    Analyze the following Big 5 personality traits scores (range 1-5):
    ${JSON.stringify(traits)}
    
    The user is a ${role}.
    
    1. Provide a 2-sentence psychological analysis in Persian.
    2. Suggest a specific career path suitable for this personality in the tech/business sector in Persian.
    3. List 3 key soft skills they have in English.

    Return JSON format only.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING },
            suggestedPath: { type: Type.STRING },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });
    
    const result = JSON.parse(response.text || '{}');
    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      analysis: "خطا در ارتباط با هوش مصنوعی.",
      suggestedPath: "عمومی",
      skills: []
    };
  }
};

export const matchCandidateToJob = async (candidate: User, job: Job): Promise<{ score: number, reason: string }> => {
  if (!apiKey) return { score: 75, reason: "شبیه‌سازی: تطابق بر اساس مهارت‌های عمومی." };

  const prompt = `
    Act as an expert HR Recruiter.
    
    Candidate Profile:
    - Personality: ${JSON.stringify(candidate.personalityProfile)}
    - Role: ${candidate.role}
    - Resume/Skills: ${candidate.resumeText || candidate.skills?.join(', ')}
    
    Job Description:
    - Title: ${job.title}
    - Description: ${job.description}
    - Required Skills: ${job.requiredSkills.join(', ')}
    
    Evaluate the fit. Return a score from 0 to 100 and a 1-sentence reason in Persian.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            reason: { type: Type.STRING }
          }
        }
      }
    });
    
    const result = JSON.parse(response.text || '{}');
    return result;
  } catch (error) {
    return { score: 50, reason: "خطا در تحلیل هوش مصنوعی" };
  }
};

export const parseResume = async (text: string): Promise<string[]> => {
  if (!apiKey) return ["Skill A", "Skill B (Mock)"];

  const prompt = `
    Extract a list of professional technical and soft skills from this resume text.
    Return only a JSON array of strings.
    
    Resume:
    ${text.substring(0, 1000)}...
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (e) {
    return [];
  }
};

export const createMentorChat = (user: User): Chat => {
  const systemInstruction = `
    You are a compassionate, wise, and professional Senior Career Mentor (منتور ارشد شغلی) for a platform called "Karsaz".
    You are talking to a user named "${user.name}".
    Language: Persian (Farsi).

    User Context:
    - Role: ${user.role}
    - Skills: ${user.skills?.join(', ') || 'Not assessed yet'}
    - Personality Analysis: ${user.personalityProfile?.analysis || 'Not assessed yet'}
    - Career Path: ${user.assignedPath || 'Not assigned yet'}

    Goal:
    1. Act as a supportive tutor and mentor.
    2. Help them navigate their learning path or career.
    3. If they are an intern (CANDIDATE_NO_SKILL), encourage them to learn basics.
    4. If they are skilled (CANDIDATE_SKILLED), give advice on interviews and advanced topics.
    5. Be concise but warm. Use emojis occasionally to be friendly.
  `;

  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
};