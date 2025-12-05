import { GoogleGenAI, Type, Schema } from "@google/genai";
import { User, CareerPath, Job, ResumeData } from "../types";

// Initialize Gemini
// Note: In a real production app, API calls should be proxied through a backend to hide the key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = "gemini-2.5-flash";

const careerPathSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Suggested Job Title in Persian" },
    description: { type: Type.STRING, description: "Professional description of the role in Persian" },
    confidenceScore: { type: Type.NUMBER, description: "0 to 100 match confidence" },
    recommendedCourses: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of 3-5 specific, actionable skills, courses, or detected top skills"
    },
    reasoning: { type: Type.STRING, description: "Detailed psychological and technical explanation (Persian)" }
  },
  required: ["title", "description", "confidenceScore", "recommendedCourses", "reasoning"]
};

export const analyzeResume = async (
  user: User,
  resume: ResumeData
): Promise<CareerPath> => {
  
  const prompt = `
    You are an expert Executive HR Consultant and AI Career Analyst.
    Analyze the attached resume file for the user "${user.name}".
    
    Tasks:
    1. Extract the user's top hard and soft skills.
    2. Analyze the tone and structure to infer personality traits (Big 5 model).
    3. Determine the absolute BEST job role for them based on their current trajectory or a high-potential pivot.
    4. Suggest skills they might be missing or should highlight.

    Output MUST be a valid JSON object strictly following the schema.
    Language: PERSIAN (Farsi).
    Tone: Professional, encouraging, premium.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { 
              inlineData: {
                mimeType: resume.mimeType,
                data: resume.data
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: careerPathSchema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    const result = JSON.parse(text) as CareerPath;
    result.isResumeAnalysis = true;
    return result;

  } catch (error) {
    console.error("Resume Analysis Failed:", error);
    return {
      title: "خطا در تحلیل رزومه",
      description: "متاسفانه نتوانستیم فایل رزومه شما را تحلیل کنیم. لطفاً مطمئن شوید فایل خوانا است.",
      confidenceScore: 0,
      recommendedCourses: [],
      reasoning: "خطای سیستمی در ارتباط با هوش مصنوعی."
    };
  }
};

export const analyzeCandidateProfile = async (
  user: User,
  answers: Record<string, number>
): Promise<CareerPath> => {
  
  const userInfo = `
    User Name: ${user.name}
    Bio: ${user.bio || "Not provided"}
    Psychometric Traits: ${JSON.stringify(answers)}
  `;

  const prompt = `
    Act as a high-end Career Architect.
    Analyze this user based on their Big 5 personality traits.
    Suggest a career path that perfectly aligns with their psychological profile.
    
    Output MUST be JSON in PERSIAN.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        { role: "user", parts: [{ text: userInfo }] },
        { role: "user", parts: [{ text: prompt }] }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: careerPathSchema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as CareerPath;
  } catch (error) {
    console.error("AI Analysis Failed:", error);
    return {
      title: "تحلیلگر شغلی",
      description: "تحلیل هوش مصنوعی با خطا مواجه شد.",
      confidenceScore: 0,
      recommendedCourses: [],
      reasoning: "لطفاً مجدداً تلاش کنید."
    };
  }
};

export const matchJobToCandidates = async (
  job: Job,
  candidates: User[]
): Promise<Array<{ candidateId: string; score: number; reason: string }>> => {
  
  const eligibleCandidates = candidates.filter(c => c.completedTraining || c.skillLevel === 'SKILLED');
  if (eligibleCandidates.length === 0) return [];

  const candidatesData = eligibleCandidates.map(c => ({
    id: c.id,
    careerTitle: c.suggestedCareerPath?.title,
    skillsOrCourses: c.suggestedCareerPath?.recommendedCourses,
    reasoning: c.suggestedCareerPath?.reasoning,
    bio: c.bio
  }));

  const prompt = `
    Job: ${job.title} - ${job.description}
    Requirements: ${job.requirements}

    Candidates: ${JSON.stringify(candidatesData)}

    Rank candidates by fit. Return JSON array. Output Persian.
  `;

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        candidateId: { type: Type.STRING },
        score: { type: Type.NUMBER },
        reason: { type: Type.STRING }
      },
      required: ["candidateId", "score", "reason"]
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);

  } catch (error) {
    console.error("Matching failed", error);
    return [];
  }
};