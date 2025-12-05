export enum UserRole {
  CANDIDATE = 'CANDIDATE',
  COMPANY = 'COMPANY',
  ADMIN = 'ADMIN'
}

export enum SkillLevel {
  UNSKILLED = 'UNSKILLED', // No skills / Student
  SKILLED = 'SKILLED'      // Has skills but unemployed
}

export interface ResumeData {
  fileName: string;
  mimeType: string;
  data: string; // Base64 encoded string
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  skillLevel?: SkillLevel; // Only for candidates
  bio?: string;
  resumeFile?: ResumeData; // For skilled candidates (uploaded file)
  personalityTraits?: Record<string, number>; // Result of psychometric test
  suggestedCareerPath?: CareerPath; // AI Generated (from test or resume)
  completedTraining?: boolean;
}

export interface CareerPath {
  title: string;
  description: string;
  confidenceScore: number;
  recommendedCourses: string[]; // Or detected skills if from resume
  reasoning: string;
  isResumeAnalysis?: boolean;
}

export interface Job {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  requirements: string;
  salaryRange?: string;
  status: 'OPEN' | 'CLOSED';
}

export interface Question {
  id: number;
  text: string;
  category: 'Openness' | 'Conscientiousness' | 'Extraversion' | 'Agreeableness' | 'Neuroticism';
}

export interface AiAnalysisResult {
  role: string;
  matchPercentage: number;
  reason: string;
}