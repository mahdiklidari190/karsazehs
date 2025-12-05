export enum UserRole {
  CANDIDATE_NO_SKILL = 'CANDIDATE_NO_SKILL', // کارآموز بدون مهارت (نیاز به آموزش)
  CANDIDATE_SKILLED = 'CANDIDATE_SKILLED',   // کارجو ماهر (مستقیم آزمون)
  COMPANY = 'COMPANY'                        // شرکت
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  resumeText?: string; // For skilled candidates
  personalityProfile?: PersonalityResult;
  assignedPath?: string; // AI Suggested path
  skills?: string[];
  trainingComplete?: boolean;
}

export interface PersonalityResult {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
  analysis: string; // AI generated text
}

export interface Job {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  requiredSkills: string[];
  salaryRange: string;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  matchScore: number; // 0-100 AI Score
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  aiAnalysis: string;
}

export interface Question {
  id: number;
  text: string;
  trait: keyof Omit<PersonalityResult, 'analysis'>;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'mentor';
  text: string;
  timestamp: number;
}