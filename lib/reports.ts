import { connectToDatabase } from '@/lib/mongodb';
import { InterviewExperienceModel } from '@/models/InterviewExperience';

export async function getDashboardSummary() {
  await connectToDatabase();

  const [totals, pendingCount, byIndustry, roleCounts, avgDifficultyByRole] = await Promise.all([
    InterviewExperienceModel.countDocuments(),
    InterviewExperienceModel.countDocuments({ status: 'pending' }),
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$companyIndustry', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 8 },
    ]),
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$roleCategory', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 8 },
    ]),
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$roleCategory', averageDifficulty: { $avg: '$difficultyRating' } } },
      { $sort: { averageDifficulty: -1, _id: 1 } },
      { $limit: 8 },
    ]),
  ]);
  const [avgDifficulty] = await InterviewExperienceModel.aggregate([
    {
      $group: {
        _id: null,
        averageDifficulty: { $avg: '$difficultyRating' },
        averageExperience: { $avg: '$overallExperienceRating' },
      },
    },
  ]);

  return {
    total: totals,
    pendingCount,
    averageDifficulty: Number((avgDifficulty?.averageDifficulty || 0).toFixed(2)),
    averageExperience: Number((avgDifficulty?.averageExperience || 0).toFixed(2)),
    byIndustry,
    roleCounts,
    avgDifficultyByRole: avgDifficultyByRole.map((item) => ({
      ...item,
      averageDifficulty: Number(item.averageDifficulty.toFixed(2)),
    })),
  };
}

export async function getTopicsReport() {
  await connectToDatabase();

  const [topics, goodPoints, challenges, roundsDistribution] = await Promise.all([
    InterviewExperienceModel.aggregate([
      { $unwind: '$topicMentions' },
      { $group: { _id: '$topicMentions', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 12 },
    ]),
    InterviewExperienceModel.aggregate([
      { $unwind: '$benefitsMentioned' },
      { $group: { _id: '$benefitsMentioned', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 12 },
    ]),
    InterviewExperienceModel.aggregate([
      { $unwind: '$redFlags' },
      { $group: { _id: '$redFlags', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 12 },
    ]),
    InterviewExperienceModel.aggregate([
      {
        $project: {
          roundsCount: {
            $size: {
              $ifNull: ['$responsibilityItems', []],
            },
          },
        },
      },
      { $group: { _id: '$roundsCount', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
  ]);

  return { topics, goodPoints, challenges, roundsDistribution };
}

export async function getCompaniesReport() {
  await connectToDatabase();

  const [byCompany, byIndustry, reviewVolumeByRole, topCompanies] = await Promise.all([
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$companyName', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 12 },
    ]),
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$companyIndustry', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 12 },
    ]),
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$roleCategory', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
    ]),
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$companyName', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 5 },
    ]),
  ]);

  return { byCompany, byIndustry, reviewVolumeByRole, topCompanies };
}

export async function getStatusReport() {
  await connectToDatabase();

  const [byMode, avgDifficultyByMode, monthlyTrend] = await Promise.all([
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$workMode', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
    InterviewExperienceModel.aggregate([
      { $group: { _id: '$workMode', averageDifficulty: { $avg: '$difficultyRating' } } },
      { $sort: { averageDifficulty: -1, _id: 1 } },
    ]),
    InterviewExperienceModel.aggregate([
      {
        $project: {
          month: {
            $dateToString: {
              format: '%Y-%m',
              date: '$endDate',
            },
          },
        },
      },
      { $group: { _id: '$month', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
  ]);

  return {
    byMode,
    avgDifficultyByMode: avgDifficultyByMode.map((item) => ({
      ...item,
      averageDifficulty: Number(item.averageDifficulty.toFixed(2)),
    })),
    monthlyTrend,
  };
}
