import { FilterQuery, PipelineStage, Types } from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import { InterviewExperienceModel } from '@/models/InterviewExperience';
import { interviewFormSchema, type InterviewFormValues } from '@/lib/validation';

export interface InterviewFilters {
  q?: string;
  company?: string;
  roleCategory?: string;
  workMode?: string;
  year?: string;
  difficulty?: string;
  sort?: string;
  visibility?: 'public' | 'all';
  status?: 'pending' | 'approved' | 'rejected' | 'legacy';
}

function buildMatchStage(filters: InterviewFilters): FilterQuery<unknown> {
  const match: FilterQuery<unknown> = {};
  const andClauses: FilterQuery<unknown>[] = [];

  if (filters.visibility !== 'all') {
    andClauses.push({
      $or: [{ status: 'approved' }, { status: null }],
    });
  } else if (filters.status === 'legacy') {
    andClauses.push({ status: null });
  } else if (filters.status) {
    match.status = filters.status;
  }

  if (filters.company) match.companyName = filters.company;
  if (filters.roleCategory) match.roleCategory = filters.roleCategory;
  if (filters.workMode) match.workMode = filters.workMode;
  if (filters.difficulty) match.difficultyRating = Number(filters.difficulty);

  if (filters.year) {
    const year = Number(filters.year);
    if (!Number.isNaN(year)) {
      match.endDate = {
        $gte: new Date(`${year}-01-01T00:00:00.000Z`),
        $lt: new Date(`${year + 1}-01-01T00:00:00.000Z`),
      };
    }
  }

  if (filters.q?.trim()) {
    const regex = new RegExp(filters.q.trim(), 'i');
    andClauses.push({
      $or: [
        { companyName: regex },
        { roleTitle: regex },
        { topicMentions: regex },
        { responsibilityItems: regex },
        { experienceSummary: regex },
      ],
    });
  }

  if (andClauses.length > 0) {
    match.$and = andClauses;
  }

  return match;
}

function buildSortStage(sort?: string): Record<string, 1 | -1> {
  switch (sort) {
    case 'oldest':
      return { endDate: 1, createdAt: 1 };
    case 'highest_difficulty':
      return { difficultyRating: -1, endDate: -1 };
    case 'most_tasks':
    case 'most_rounds':
      return { responsibilityCount: -1, endDate: -1 };
    case 'latest':
    default:
      return { endDate: -1, createdAt: -1 };
  }
}

function normalizeDates(input: InterviewFormValues) {
  return {
    ...input,
    startDate: input.startDate ? new Date(input.startDate) : null,
    endDate: input.endDate ? new Date(input.endDate) : null,
  };
}

export async function listInterviews(filters: InterviewFilters = {}) {
  await connectToDatabase();

  const pipeline: PipelineStage[] = [
    { $match: buildMatchStage(filters) },
    {
      $addFields: {
        responsibilityCount: {
          $size: {
            $ifNull: ['$responsibilityItems', []],
          },
        },
      },
    },
    { $sort: buildSortStage(filters.sort) },
  ];

  return InterviewExperienceModel.aggregate(pipeline) as Promise<any[]>;
}

export async function getInterviewById(id: string) {
  await connectToDatabase();
  if (!Types.ObjectId.isValid(id)) return null;
  return InterviewExperienceModel.findById(id).lean().exec() as Promise<any | null>;
}

export async function createInterview(payload: unknown) {
  await connectToDatabase();
  const validated = interviewFormSchema.parse(payload);
  const created = await InterviewExperienceModel.create(
    normalizeDates({
      ...validated,
      status: 'pending',
    })
  );
  return created.toObject();
}

export async function updateInterview(id: string, payload: unknown) {
  await connectToDatabase();
  if (!Types.ObjectId.isValid(id)) return null;
  const validated = interviewFormSchema.parse(payload);
  return InterviewExperienceModel.findByIdAndUpdate(id, normalizeDates(validated), {
    new: true,
    runValidators: true,
    lean: true,
  });
}

export async function deleteInterview(id: string) {
  await connectToDatabase();
  if (!Types.ObjectId.isValid(id)) return null;
  return InterviewExperienceModel.findByIdAndDelete(id).lean();
}

export async function getFilterOptions() {
  await connectToDatabase();
  const [companies, roleCategories] = await Promise.all([
    InterviewExperienceModel.distinct('companyName'),
    InterviewExperienceModel.distinct('roleCategory'),
  ]);

  return {
    companies: companies.sort(),
    roleCategories: roleCategories.sort(),
  };
}
