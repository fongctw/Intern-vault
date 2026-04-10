import { Schema, model, models } from 'mongoose';

const interviewExperienceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    studentAlias: { type: String, required: true, trim: true },
    university: { type: String, required: true, trim: true },
    graduationYear: { type: Number, default: null },
    companyName: { type: String, required: true, trim: true },
    companyIndustry: { type: String, required: true, trim: true },
    roleTitle: { type: String, required: true, trim: true },
    roleCategory: { type: String, required: true, trim: true },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    workMode: { type: String, required: true, trim: true },
    location: { type: String, trim: true, default: '' },
    difficultyRating: { type: Number, required: true, min: 1, max: 5 },
    overallExperienceRating: { type: Number, required: true, min: 1, max: 5 },
    experienceSummary: { type: String, trim: true, default: '' },
    responsibilityItems: { type: [String], default: [] },
    topicMentions: { type: [String], default: [] },
    benefitsMentioned: { type: [String], default: [] },
    salaryInfo: {
      disclosed: { type: Boolean, default: false },
      amountMin: { type: Number, default: null },
      amountMax: { type: Number, default: null },
      currency: { type: String, default: null },
      type: { type: String, default: null },
    },
    redFlags: { type: [String], default: [] },
    isAnonymous: { type: Boolean, default: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  },
  {
    timestamps: true,
    collection: 'interview_experiences',
    versionKey: false,
  }
);

interviewExperienceSchema.index({
  companyName: 'text',
  roleTitle: 'text',
  experienceSummary: 'text',
  responsibilityItems: 'text',
  topicMentions: 'text',
});

export const InterviewExperienceModel =
  models.InterviewExperience || model('InterviewExperience', interviewExperienceSchema);
