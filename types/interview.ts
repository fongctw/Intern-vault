export type InterviewMode = 'online' | 'onsite' | 'hybrid';
export type SubmissionStatus = 'pending' | 'approved' | 'rejected';
export type RoundType =
  | 'OA'
  | 'HR'
  | 'Technical'
  | 'Managerial'
  | 'Case Study'
  | 'Group Interview'
  | 'Final';

export interface InterviewRound {
  roundName: string;
  roundType: RoundType;
  durationMinutes?: number | null;
  topics: string[];
  questions: string[];
  outcome?: string;
  notes?: string;
}

export interface SalaryInfo {
  disclosed: boolean;
  amountMin?: number | null;
  amountMax?: number | null;
  currency?: string | null;
  type?: string | null;
}

export interface InterviewExperience {
  _id?: string;
  title: string;
  studentAlias: string;
  university: string;
  graduationYear?: number | null;
  companyName: string;
  companyIndustry: string;
  roleTitle: string;
  roleCategory: string;
  startDate?: string | null;
  endDate?: string | null;
  workMode: InterviewMode;
  location?: string;
  difficultyRating: number;
  overallExperienceRating: number;
  experienceSummary: string;
  responsibilityItems: string[];
  topicMentions: string[];
  benefitsMentioned: string[];
  salaryInfo: SalaryInfo;
  redFlags: string[];
  isAnonymous: boolean;
  status?: SubmissionStatus;
  createdAt?: string;
  updatedAt?: string;
}
