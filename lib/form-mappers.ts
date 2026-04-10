import { defaultInterviewValues, type InterviewFormValues } from '@/lib/validation';

function toDateInput(value?: string | Date | null) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function interviewToFormValues(interview: Record<string, any>): InterviewFormValues {
  const legacyPrimaryExperience =
    interview.interviewRounds?.[0] ||
    interview.interviewRounds?.find((round: Record<string, any>) => round?.notes || round?.questions?.length || round?.topics?.length) ||
    {};

  return {
    title: interview.title || defaultInterviewValues.title,
    studentAlias: interview.studentAlias || defaultInterviewValues.studentAlias,
    university: interview.university || defaultInterviewValues.university,
    graduationYear: interview.graduationYear ?? null,
    companyName: interview.companyName || defaultInterviewValues.companyName,
    companyIndustry: interview.companyIndustry || defaultInterviewValues.companyIndustry,
    roleTitle: interview.roleTitle || defaultInterviewValues.roleTitle,
    roleCategory: interview.roleCategory || defaultInterviewValues.roleCategory,
    startDate: toDateInput(interview.startDate || interview.applicationDate),
    endDate: toDateInput(interview.endDate || interview.interviewDate),
    workMode: interview.workMode || interview.interviewMode || defaultInterviewValues.workMode,
    location: interview.location || defaultInterviewValues.location,
    difficultyRating: interview.difficultyRating ?? defaultInterviewValues.difficultyRating,
    overallExperienceRating:
      interview.overallExperienceRating ?? defaultInterviewValues.overallExperienceRating,
    experienceSummary:
      interview.experienceSummary || legacyPrimaryExperience.notes || defaultInterviewValues.experienceSummary,
    responsibilityItems:
      interview.responsibilityItems || legacyPrimaryExperience.questions || defaultInterviewValues.responsibilityItems,
    topicMentions:
      interview.topicMentions || legacyPrimaryExperience.topics || defaultInterviewValues.topicMentions,
    benefitsMentioned: interview.benefitsMentioned || [],
    salaryInfo: {
      disclosed: interview.salaryInfo?.disclosed || false,
      amountMin: interview.salaryInfo?.amountMin ?? null,
      amountMax: interview.salaryInfo?.amountMax ?? null,
      currency: interview.salaryInfo?.currency || 'THB',
      type: interview.salaryInfo?.type || 'monthly',
    },
    redFlags: interview.redFlags || [],
    isAnonymous: interview.isAnonymous ?? true,
    status: interview.status ?? 'approved',
  };
}
