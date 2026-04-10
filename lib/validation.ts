import { z } from 'zod';
import { interviewModes } from '@/lib/constants';

const optionalString = z
  .string()
  .trim()
  .optional()
  .transform((value) => value || '');

const nullableNumber = z.preprocess((value) => {
  if (value === '' || value === null || value === undefined) {
    return null;
  }
  return Number(value);
}, z.number().finite().nullable());

export const interviewFormSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  studentAlias: z.string().trim().min(1, 'Student name is required'),
  university: z.string().trim().min(1, 'University is required'),
  graduationYear: nullableNumber,
  companyName: z.string().trim().min(1, 'Company name is required'),
  companyIndustry: z.string().trim().min(1, 'Company industry is required'),
  roleTitle: z.string().trim().min(1, 'Role title is required'),
  roleCategory: z.string().trim().min(1, 'Role category is required'),
  startDate: optionalString,
  endDate: optionalString,
  workMode: z.enum(interviewModes),
  location: optionalString,
  difficultyRating: z.coerce.number().min(1).max(5),
  overallExperienceRating: z.coerce.number().min(1).max(5),
  experienceSummary: optionalString,
  responsibilityItems: z.array(z.string().trim().min(1)).default([]),
  topicMentions: z.array(z.string().trim().min(1)).default([]),
  benefitsMentioned: z.array(z.string().trim().min(1)).default([]),
  salaryInfo: z.object({
    disclosed: z.boolean(),
    amountMin: nullableNumber,
    amountMax: nullableNumber,
    currency: optionalString,
    type: optionalString,
  }),
  redFlags: z.array(z.string().trim().min(1)).default([]),
  isAnonymous: z.boolean().default(false),
  status: z.enum(['pending', 'approved', 'rejected']).default('pending'),
});

export type InterviewFormValues = z.infer<typeof interviewFormSchema>;

export const defaultInterviewValues: InterviewFormValues = {
  title: '',
  studentAlias: '',
  university: '',
  graduationYear: null,
  companyName: '',
  companyIndustry: '',
  roleTitle: '',
  roleCategory: '',
  startDate: '',
  endDate: '',
  workMode: 'online',
  location: '',
  difficultyRating: 3,
  overallExperienceRating: 3,
  experienceSummary: '',
  responsibilityItems: [],
  topicMentions: [],
  benefitsMentioned: [],
  salaryInfo: {
    disclosed: false,
    amountMin: null,
    amountMax: null,
    currency: 'THB',
    type: 'monthly',
  },
  redFlags: [],
  isAnonymous: true,
  status: 'pending',
};
