import 'dotenv/config';
import { connectToDatabase } from '../lib/mongodb';
import { InterviewExperienceModel } from '../models/InterviewExperience';

type SeedRecord = Record<string, any>;

const records: SeedRecord[] = [
  createRecord({
    title: 'Agoda Software Engineer Intern Interview',
    studentAlias: 'AlgoMint',
    university: 'Chulalongkorn University',
    graduationYear: 2026,
    companyName: 'Agoda',
    companyIndustry: 'Travel Tech',
    roleTitle: 'Software Engineer Intern',
    roleCategory: 'Software Engineering',
    applicationDate: '2025-08-02',
    interviewDate: '2025-08-15',
    interviewMode: 'online',
    location: 'Bangkok',
    difficultyRating: 4,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Online Assessment', 'OA', 70, ['arrays', 'hash map'], ['Two Sum variant'], 'Passed'),
      round('Technical Round', 'Technical', 60, ['Node.js', 'REST API'], ['Design a URL shortener'], 'Passed'),
      round('Final Manager Chat', 'Final', 35, ['culture fit'], ['Why Agoda?'], 'Accepted'),
    ],
    benefitsMentioned: ['hybrid work', 'meal allowance'],
    salaryInfo: { disclosed: true, amountMin: 30000, amountMax: 35000, currency: 'THB', type: 'monthly' },
    redFlags: [],
  }),
  createRecord({
    title: 'KBTG Data Analyst Internship Process',
    studentAlias: 'PivotBean',
    university: 'Thammasat University',
    graduationYear: 2025,
    companyName: 'KBTG',
    companyIndustry: 'Fintech',
    roleTitle: 'Data Analyst Intern',
    roleCategory: 'Data',
    applicationDate: '2025-07-09',
    interviewDate: '2025-07-20',
    interviewMode: 'hybrid',
    location: 'KBTG Office',
    difficultyRating: 5,
    overallExperienceRating: 3,
    interviewRounds: [
      round('CV Screening', 'HR', 20, ['motivation'], ['Why data?'], 'Passed'),
      round('Case Interview', 'Case Study', 90, ['SQL', 'dashboarding'], ['How would you measure campaign success?'], 'Passed'),
      round('Technical Review', 'Technical', 50, ['statistics', 'A/B testing'], ['Explain p-value in simple words'], 'Rejected'),
    ],
    benefitsMentioned: ['banking knowledge exposure'],
    redFlags: ['Timeline was unclear after the final round'],
  }),
  createRecord({
    title: 'LINE MAN Wongnai Product Design Internship',
    studentAlias: 'FrameDust',
    university: 'KMUTT',
    graduationYear: 2026,
    companyName: 'LINE MAN Wongnai',
    companyIndustry: 'Food Delivery Tech',
    roleTitle: 'Product Design Intern',
    roleCategory: 'Design',
    applicationDate: '2025-06-28',
    interviewDate: '2025-07-08',
    interviewMode: 'online',
    location: 'Remote',
    difficultyRating: 3,
    overallExperienceRating: 5,
    interviewRounds: [
      round('Portfolio Review', 'Technical', 45, ['UX process', 'research'], ['Walk through your strongest case study'], 'Passed'),
      round('Design Challenge', 'Case Study', 60, ['mobile UX', 'tradeoffs'], ['Improve checkout for late-night orders'], 'Accepted'),
    ],
    benefitsMentioned: ['food credits'],
    redFlags: [],
  }),
  createRecord({
    title: 'SCB Technology Strategy Internship',
    studentAlias: 'CaseOrbit',
    university: 'Mahidol University',
    graduationYear: 2025,
    companyName: 'SCB',
    companyIndustry: 'Banking',
    roleTitle: 'Technology Strategy Intern',
    roleCategory: 'Business / Strategy',
    applicationDate: '2025-09-01',
    interviewDate: '2025-09-13',
    interviewMode: 'onsite',
    location: 'SCB Park',
    difficultyRating: 4,
    overallExperienceRating: 4,
    interviewRounds: [
      round('HR Screening', 'HR', 30, ['motivation'], ['Why banking innovation?'], 'Passed'),
      round('Case Discussion', 'Case Study', 75, ['digital banking', 'prioritization'], ['How should a mobile bank attract Gen Z?'], 'Withdrew after round 2'),
    ],
  }),
  createRecord({
    title: 'Accenture Consulting Analyst Internship',
    studentAlias: 'DeckLogic',
    university: 'Kasetsart University',
    graduationYear: 2026,
    companyName: 'Accenture',
    companyIndustry: 'Consulting',
    roleTitle: 'Consulting Analyst Intern',
    roleCategory: 'Consulting',
    applicationDate: '2025-08-20',
    interviewDate: '2025-09-03',
    interviewMode: 'hybrid',
    location: 'Bangkok',
    difficultyRating: 4,
    overallExperienceRating: 3,
    interviewRounds: [
      round('Behavioral Interview', 'HR', 40, ['leadership', 'teamwork'], ['Tell me about a conflict in a team'], 'Passed'),
      round('Case Interview', 'Case Study', 60, ['profitability', 'market sizing'], ['Estimate EV charging demand in Bangkok'], 'Withdrew'),
    ],
    redFlags: ['Role focus seemed broader than expected'],
  }),
  createRecord({
    title: 'PTT Digital Cybersecurity Internship',
    studentAlias: 'BlueShield',
    university: 'Prince of Songkla University',
    graduationYear: 2025,
    companyName: 'PTT Digital',
    companyIndustry: 'Energy Technology',
    roleTitle: 'Cybersecurity Intern',
    roleCategory: 'Security',
    applicationDate: '2025-06-02',
    interviewDate: '2025-06-20',
    interviewMode: 'onsite',
    location: 'Bangkok HQ',
    difficultyRating: 4,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Technical Interview', 'Technical', 50, ['network security', 'OWASP'], ['Explain SQL injection prevention'], 'Passed'),
      round('Managerial Round', 'Managerial', 35, ['team fit'], ['How do you stay updated on security threats?'], 'Accepted'),
    ],
    salaryInfo: { disclosed: true, amountMin: 25000, amountMax: 25000, currency: 'THB', type: 'monthly' },
  }),
  createRecord({
    title: 'Huawei AI Engineer Internship',
    studentAlias: 'TensorLeaf',
    university: 'AIT',
    graduationYear: 2026,
    companyName: 'Huawei',
    companyIndustry: 'Telecom',
    roleTitle: 'AI Engineer Intern',
    roleCategory: 'AI / ML',
    applicationDate: '2025-07-04',
    interviewDate: '2025-07-24',
    interviewMode: 'online',
    location: 'Remote',
    difficultyRating: 5,
    overallExperienceRating: 3,
    interviewRounds: [
      round('Coding Assessment', 'OA', 90, ['algorithms', 'Python'], ['Implement beam search variant'], 'Passed'),
      round('ML Technical', 'Technical', 70, ['deep learning', 'model evaluation'], ['When would you choose F1 over accuracy?'], 'Rejected'),
    ],
  }),
  createRecord({
    title: 'Startup Full-Stack Internship Interview',
    studentAlias: 'StackPebble',
    university: 'Silpakorn University',
    graduationYear: 2025,
    companyName: 'OrbitCampus',
    companyIndustry: 'EdTech Startup',
    roleTitle: 'Full-Stack Developer Intern',
    roleCategory: 'Software Engineering',
    applicationDate: '2025-05-21',
    interviewDate: '2025-05-26',
    interviewMode: 'hybrid',
    location: 'Bangkok',
    difficultyRating: 3,
    overallExperienceRating: 5,
    interviewRounds: [
      round('Founder Chat', 'HR', 25, ['motivation', 'culture'], ['Why do you want startup work?'], 'Passed'),
      round('Live Coding', 'Technical', 55, ['React', 'MongoDB'], ['Build a search filter UI'], 'Accepted'),
    ],
  }),
  createRecord({
    title: 'Minor Consulting Firm Research Internship',
    studentAlias: 'InsightFern',
    university: 'Chiang Mai University',
    graduationYear: 2026,
    companyName: 'Blue Arc Advisory',
    companyIndustry: 'Consulting',
    roleTitle: 'Research Intern',
    roleCategory: 'Research',
    applicationDate: '2025-08-10',
    interviewDate: '2025-08-19',
    interviewMode: 'online',
    location: 'Remote',
    difficultyRating: 2,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Initial Interview', 'HR', 25, ['research interest'], ['What topic do you enjoy researching most?'], 'Rejected'),
    ],
  }),
  createRecord({
    title: 'Telecom Network Data Internship',
    studentAlias: 'SignalMango',
    university: 'Khon Kaen University',
    graduationYear: 2025,
    companyName: 'True Digital',
    companyIndustry: 'Telecom',
    roleTitle: 'Network Data Intern',
    roleCategory: 'Data',
    applicationDate: '2025-10-01',
    interviewDate: '2025-10-12',
    interviewMode: 'onsite',
    location: 'Bangkok',
    difficultyRating: 4,
    overallExperienceRating: 3,
    interviewRounds: [
      round('SQL Test', 'OA', 45, ['joins', 'window functions'], ['Write a retention query'], 'Passed'),
      round('Technical Discussion', 'Technical', 50, ['telecom metrics'], ['What is churn in telecom?'], 'Rejected'),
    ],
  }),
  createRecord({
    title: 'Shopee Operations Analyst Internship',
    studentAlias: 'OpsNova',
    university: 'Thammasat University',
    graduationYear: 2026,
    companyName: 'Shopee',
    companyIndustry: 'E-commerce',
    roleTitle: 'Operations Analyst Intern',
    roleCategory: 'Operations',
    applicationDate: '2025-09-08',
    interviewDate: '2025-09-22',
    interviewMode: 'hybrid',
    location: 'Bangkok',
    difficultyRating: 3,
    overallExperienceRating: 4,
    interviewRounds: [
      round('HR Chat', 'HR', 20, ['ownership'], ['Describe a time you improved a process'], 'Passed'),
      round('Business Case', 'Case Study', 50, ['seller operations'], ['How would you reduce late deliveries?'], 'Accepted'),
    ],
    benefitsMentioned: ['flexible hours'],
  }),
  createRecord({
    title: 'SCG Digital Product Internship',
    studentAlias: 'BrickPixel',
    university: 'KMUTNB',
    graduationYear: 2025,
    companyName: 'SCG',
    companyIndustry: 'Industrial Technology',
    roleTitle: 'Digital Product Intern',
    roleCategory: 'Product',
    applicationDate: '2025-07-01',
    interviewDate: '2025-07-18',
    interviewMode: 'onsite',
    location: 'Bang Sue',
    difficultyRating: 3,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Portfolio + Product Thinking', 'Technical', 55, ['product strategy'], ['How would you validate a new B2B feature?'], 'Accepted'),
    ],
  }),
  createRecord({
    title: 'Foodpanda Business Intelligence Internship',
    studentAlias: 'QueryPearl',
    university: 'Chulalongkorn University',
    graduationYear: 2026,
    companyName: 'foodpanda',
    companyIndustry: 'Food Delivery Tech',
    roleTitle: 'BI Intern',
    roleCategory: 'Data',
    applicationDate: '2025-06-11',
    interviewDate: '2025-06-28',
    interviewMode: 'online',
    location: 'Remote',
    difficultyRating: 3,
    overallExperienceRating: 3,
    interviewRounds: [
      round('SQL + Dashboard Assignment', 'OA', 120, ['SQL', 'dashboard'], ['Create a dashboard for order delay patterns'], 'Withdrew'),
    ],
  }),
  createRecord({
    title: 'Bangkok Bank UX Research Internship',
    studentAlias: 'UserMoss',
    university: 'Mahidol University',
    graduationYear: 2025,
    companyName: 'Bangkok Bank',
    companyIndustry: 'Banking',
    roleTitle: 'UX Research Intern',
    roleCategory: 'Design',
    applicationDate: '2025-05-05',
    interviewDate: '2025-05-19',
    interviewMode: 'hybrid',
    location: 'Bangkok',
    difficultyRating: 2,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Portfolio Review', 'Technical', 40, ['user research'], ['Tell us about one interview study you ran'], 'Accepted'),
    ],
  }),
  createRecord({
    title: 'AIS Cloud Engineering Internship',
    studentAlias: 'DeployRain',
    university: 'AIT',
    graduationYear: 2026,
    companyName: 'AIS',
    companyIndustry: 'Telecom',
    roleTitle: 'Cloud Engineer Intern',
    roleCategory: 'Cloud / DevOps',
    applicationDate: '2025-08-03',
    interviewDate: '2025-08-24',
    interviewMode: 'online',
    location: 'Remote',
    difficultyRating: 4,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Technical Interview', 'Technical', 60, ['containers', 'CI/CD'], ['Explain blue-green deployment'], 'Passed'),
      round('Final Interview', 'Final', 30, ['team fit'], ['What do you want to learn during the internship?'], 'Accepted'),
    ],
  }),
  createRecord({
    title: 'Bain-style Boutique Consulting Internship',
    studentAlias: 'MarketWillow',
    university: 'Chulalongkorn University',
    graduationYear: 2025,
    companyName: 'NorthBridge Advisory',
    companyIndustry: 'Consulting',
    roleTitle: 'Business Analyst Intern',
    roleCategory: 'Consulting',
    applicationDate: '2025-09-14',
    interviewDate: '2025-09-30',
    interviewMode: 'onsite',
    location: 'Bangkok',
    difficultyRating: 5,
    overallExperienceRating: 3,
    interviewRounds: [
      round('Math Test', 'OA', 30, ['mental math'], ['Quick percentage changes'], 'Passed'),
      round('Market Sizing', 'Case Study', 45, ['market sizing'], ['Estimate premium coffee demand among office workers'], 'Passed'),
      round('Partner Interview', 'Final', 40, ['personal fit'], ['Why consulting long term?'], 'Rejected'),
    ],
  }),
  createRecord({
    title: 'TikTok Content Strategy Internship',
    studentAlias: 'TrendComet',
    university: 'BU',
    graduationYear: 2026,
    companyName: 'TikTok',
    companyIndustry: 'Social Media',
    roleTitle: 'Content Strategy Intern',
    roleCategory: 'Marketing',
    applicationDate: '2025-10-02',
    interviewDate: '2025-10-15',
    interviewMode: 'online',
    location: 'Remote',
    difficultyRating: 3,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Behavioral Interview', 'HR', 30, ['creator economy'], ['Which campaigns impressed you recently?'], 'Withdrew'),
    ],
  }),
  createRecord({
    title: 'Dell Technical Support Internship',
    studentAlias: 'KernelPaper',
    university: 'KMUTT',
    graduationYear: 2025,
    companyName: 'Dell',
    companyIndustry: 'Hardware / IT',
    roleTitle: 'Technical Support Intern',
    roleCategory: 'IT Support',
    applicationDate: '2025-06-09',
    interviewDate: '2025-06-23',
    interviewMode: 'onsite',
    location: 'Bangkok',
    difficultyRating: 2,
    overallExperienceRating: 4,
    interviewRounds: [
      round('Technical Support Discussion', 'Technical', 40, ['troubleshooting'], ['How would you isolate a laptop boot issue?'], 'Accepted'),
    ],
  }),
  createRecord({
    title: 'Sea Group Backend Internship',
    studentAlias: 'QueueWhale',
    university: 'Kasetsart University',
    graduationYear: 2026,
    companyName: 'Sea Group',
    companyIndustry: 'E-commerce',
    roleTitle: 'Backend Engineer Intern',
    roleCategory: 'Software Engineering',
    applicationDate: '2025-07-13',
    interviewDate: '2025-07-29',
    interviewMode: 'online',
    location: 'Remote',
    difficultyRating: 5,
    overallExperienceRating: 3,
    interviewRounds: [
      round('OA', 'OA', 90, ['graphs', 'dynamic programming'], ['Minimum cost path on weighted graph'], 'Passed'),
      round('Technical 1', 'Technical', 60, ['system design'], ['Design a rate limiter'], 'Passed'),
      round('Technical 2', 'Technical', 60, ['databases'], ['When would you denormalize data?'], 'Rejected'),
    ],
  }),
  createRecord({
    title: 'Government Digital Service UX Internship',
    studentAlias: 'CivicLime',
    university: 'Silpakorn University',
    graduationYear: 2025,
    companyName: 'DGA',
    companyIndustry: 'Public Sector Technology',
    roleTitle: 'UX Intern',
    roleCategory: 'Design',
    applicationDate: '2025-04-18',
    interviewDate: '2025-05-02',
    interviewMode: 'hybrid',
    location: 'Bangkok',
    difficultyRating: 2,
    overallExperienceRating: 5,
    interviewRounds: [
      round('Portfolio Review', 'Technical', 30, ['accessibility'], ['How do you design for older users?'], 'Accepted'),
    ],
    benefitsMentioned: ['public impact'],
  }),
];

async function main() {
  await connectToDatabase();
  await InterviewExperienceModel.deleteMany({});
  await InterviewExperienceModel.insertMany(records);
  console.log(`Seeded ${records.length} internship experience records`);
  process.exit(0);
}

main().catch((error) => {
  console.error('Seed failed');
  console.error(error);
  process.exit(1);
});

function createRecord(input: SeedRecord): SeedRecord {
  const {
    applicationDate: legacyApplicationDate,
    interviewDate: legacyInterviewDate,
    interviewMode: legacyInterviewMode,
    interviewRounds: _legacyInterviewRounds,
    ...rest
  } = input;
  const title = normalizeTitle(input.title);
  const startDate = buildInternshipStart(legacyApplicationDate, legacyInterviewDate);
  const endDate = buildInternshipEnd(startDate);
  const experienceSummary = buildSummary({
    companyName: input.companyName,
    companyIndustry: input.companyIndustry,
    roleTitle: input.roleTitle,
    roleCategory: input.roleCategory,
    benefitsMentioned: input.benefitsMentioned || [],
    redFlags: input.redFlags || [],
    overallExperienceRating: input.overallExperienceRating,
  });
  const responsibilityItems = buildResponsibilities({
    roleTitle: input.roleTitle,
    roleCategory: input.roleCategory,
    companyIndustry: input.companyIndustry,
  });
  const topicMentions = buildTopics({
    roleTitle: input.roleTitle,
    roleCategory: input.roleCategory,
    companyIndustry: input.companyIndustry,
  });
  const salaryInfo = normalizeAllowance(input.salaryInfo);
  const baseRecord = {
    studentAlias: 'anonymous',
    university: 'Unknown University',
    graduationYear: 2026,
    startDate: null,
    endDate: null,
    workMode: 'online',
    location: '',
    experienceSummary: '',
    responsibilityItems: [],
    topicMentions: [],
    benefitsMentioned: [],
    salaryInfo: {
      disclosed: false,
      amountMin: null,
      amountMax: null,
      currency: null,
      type: null,
    },
    redFlags: [],
    isAnonymous: true,
    status: 'approved',
  };

  return {
    ...baseRecord,
    ...rest,
    title,
    startDate,
    endDate,
    workMode: legacyInterviewMode || input.workMode || 'online',
    experienceSummary,
    responsibilityItems,
    topicMentions,
    salaryInfo,
    status: 'approved',
  };
}

function round(
  roundName: string,
  roundType: string,
  durationMinutes: number,
  topics: string[],
  questions: string[],
  outcome: string,
  notes = ''
) {
  return {
    roundName,
    roundType,
    durationMinutes,
    topics,
    questions,
    outcome,
    notes,
  };
}

function normalizeTitle(title?: string) {
  if (!title) return 'Internship Experience';
  return title
    .replace(/\bInterview\b/gi, 'Experience')
    .replace(/\bProcess\b/gi, 'Experience')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildInternshipStart(start?: string | null, end?: string | null) {
  const source = start || end;
  if (!source) return null;
  const date = new Date(source);
  if (Number.isNaN(date.getTime())) return null;
  date.setDate(date.getDate() + 21);
  return date;
}

function buildInternshipEnd(start?: Date | null) {
  if (!start) return null;
  const date = new Date(start);
  date.setDate(date.getDate() + 70);
  return date;
}

function buildSummary(context: {
  companyName?: string;
  companyIndustry?: string;
  roleTitle?: string;
  roleCategory?: string;
  benefitsMentioned?: string[];
  redFlags?: string[];
  overallExperienceRating?: number;
}) {
  const good = context.benefitsMentioned?.[0] || defaultStrength(context);
  const challenge = context.redFlags?.[0] || defaultChallenge(context);
  const company = context.companyName || 'the company';
  const role = context.roleTitle || 'student intern';
  const category = detectSummaryCategory(context);
  const rating = typeof context.overallExperienceRating === 'number' ? context.overallExperienceRating : null;

  const summariesByCategory: Record<string, Array<(parts: SummaryParts) => string>> = {
    engineering: [
      ({ company, role, good, challenge, rating }) =>
        `${company} gave the ${role} role a fairly real engineering rhythm, so the work felt closer to shipping than shadowing. I spent most of the time learning how tasks get scoped, reviewed, and cleaned up after feedback. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It was a strong learning experience overall')}`,
      ({ company, role, good, challenge, rating }) =>
        `As a ${role} at ${company}, the biggest adjustment was getting comfortable with how the team already built and maintained things. Once that settled in, the role became much more interesting because the tasks connected directly to actual product work. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It ended up feeling very worthwhile')}`,
      ({ company, role, good, challenge, rating }) =>
        `The ${role} internship at ${company} felt practical from the start. Instead of filler work, most of the learning came from implementation details, debugging, and understanding how teammates think through tradeoffs. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'I came away with useful technical experience')}`,
    ],
    data: [
      ({ company, role, good, challenge, rating }) =>
        `The ${role} role at ${company} was a good example of how much internship work depends on turning unclear questions into something measurable. A lot of the value came from cleaning inputs, checking assumptions, and explaining results in a way other people could use. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It was a solid place to build analytical judgment')}`,
      ({ company, role, good, challenge, rating }) =>
        `Working as a ${role} at ${company} felt less like just writing queries and more like translating messy business questions into useful outputs. The team expected clear thinking, not only correct numbers. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'Overall it felt like practical data experience')}`,
      ({ company, role, good, challenge, rating }) =>
        `${company} made the ${role} internship feel quite hands-on because the work sat close to real team decisions. I learned quickly that dashboards and summaries only matter if they help someone act with more confidence. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'The experience was useful and realistic')}`,
    ],
    design: [
      ({ company, role, good, challenge, rating }) =>
        `At ${company}, the ${role} internship had a strong feedback-and-iteration loop, so the work kept evolving rather than stopping at the first draft. That made the experience useful because I could see how user needs, product constraints, and stakeholder comments all affect the final direction. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It felt like a healthy environment to grow in')}`,
      ({ company, role, good, challenge, rating }) =>
        `The ${role} role at ${company} felt closely tied to real product problems instead of isolated design exercises. Most progress came from presenting work, getting critique, and refining it again with better context. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'I would still call it a strong internship experience')}`,
      ({ company, role, good, challenge, rating }) =>
        `Working as a ${role} at ${company} taught me that design quality depends heavily on discussion and iteration. The work itself was not overly flashy, but it was grounded in actual user and product needs. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'By the end it felt very worthwhile')}`,
    ],
    marketing: [
      ({ company, role, good, challenge, rating }) =>
        `The ${role} internship at ${company} moved quickly, which made it feel close to the pace of real campaign work. A lot of the job was about spotting what mattered early, adjusting fast, and keeping output aligned with current priorities. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It gave me a realistic view of the role')}`,
      ({ company, role, good, challenge, rating }) =>
        `As a ${role} at ${company}, the day-to-day work felt current and execution-heavy because timing affected almost everything. The experience was useful for understanding how ideas, trends, and team coordination all influence the final result. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'Overall I learned a lot in a short time')}`,
      ({ company, role, good, challenge, rating }) =>
        `${company} made the ${role} role feel more active than expected because the team was constantly balancing deadlines, audience response, and internal feedback. That pace could be tiring at times, but it also meant the work never felt disconnected from reality. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It was a meaningful internship overall')}`,
    ],
    business: [
      ({ company, role, good, challenge, rating }) =>
        `The ${role} internship at ${company} felt like good training in making rough ideas more structured and presentable. Most of the work centered on organizing information, preparing materials, and helping the team move from discussion to a clearer next step. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'The learning value was solid')}`,
      ({ company, role, good, challenge, rating }) =>
        `Working as a ${role} at ${company} gave me a better sense of how business teams actually handle ambiguity. The tasks were usually less about finding one right answer and more about framing the problem clearly enough for the team to act. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It felt like useful real-world exposure')}`,
      ({ company, role, good, challenge, rating }) =>
        `At ${company}, the ${role} role was a mix of analysis, coordination, and communication. It was a good environment for learning how priorities shift and how much clarity matters when several people are working toward the same outcome. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'I would still rate it positively')}`,
    ],
    support: [
      ({ company, role, good, challenge, rating }) =>
        `The ${role} internship at ${company} felt practical because most learning happened while working through actual issues. It was less glamorous than some other roles, but it taught useful habits around communication, consistency, and staying calm when the answer was not obvious yet. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It was more useful than it first looked')}`,
      ({ company, role, good, challenge, rating }) =>
        `Working as a ${role} at ${company} showed me how much good support work depends on process. The technical side mattered, but being methodical and clear with updates mattered just as much. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'Overall it felt like strong practical exposure')}`,
      ({ company, role, good, challenge, rating }) =>
        `At ${company}, the ${role} role gave me direct exposure to troubleshooting in a real team setting. The work could be repetitive at times, but it built confidence in handling issues step by step instead of rushing toward the first possible fix. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It ended up being a useful internship')}`,
    ],
    general: [
      ({ company, role, good, challenge, rating }) =>
        `My time as a ${role} at ${company} felt grounded in the team's actual workload, which made the internship more useful than a purely observational role. I was able to learn through real tasks while still having enough support when something was unclear. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'Overall it was a decent place to learn')}`,
      ({ company, role, good, challenge, rating }) =>
        `The ${role} internship at ${company} gave me a realistic look at the team's day-to-day pace. What made it valuable was not one big project, but the accumulation of smaller tasks, feedback, and adjustments over time. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'It still felt worthwhile in the end')}`,
      ({ company, role, good, challenge, rating }) =>
        `Working as a ${role} at ${company} felt more hands-on than I expected. The role helped me understand how expectations, communication, and everyday team habits shape the internship experience just as much as the tasks themselves. ${capitalize(good)}. ${capitalize(challenge)}. ${ratingSentence(rating, 'I left with a better sense of the work')}`,
    ],
  };

  const variants = summariesByCategory[category] || summariesByCategory.general;
  return pickVariant(variants, `${company}${role}${good}${challenge}${rating ?? 'na'}`)({
    company,
    role,
    good,
    challenge,
    rating,
  }).trim();
}

type SummaryParts = {
  company: string;
  role: string;
  good: string;
  challenge: string;
  rating: number | null;
};

function detectSummaryCategory(context: {
  roleTitle?: string;
  roleCategory?: string;
}) {
  const role = `${context.roleTitle || ''} ${context.roleCategory || ''}`.toLowerCase();

  if (/(software|backend|full-stack|cloud|devops|engineer|developer|security)/.test(role)) {
    return 'engineering';
  }

  if (/(data|bi|analyst|research)/.test(role)) {
    return 'data';
  }

  if (/(design|ux|product)/.test(role)) {
    return 'design';
  }

  if (/(marketing|content)/.test(role)) {
    return 'marketing';
  }

  if (/(support)/.test(role)) {
    return 'support';
  }

  if (/(operations|strategy|consulting|business)/.test(role)) {
    return 'business';
  }

  return 'general';
}

function defaultStrength(context: {
  roleTitle?: string;
  roleCategory?: string;
}) {
  const category = detectSummaryCategory(context);

  const strengthsByCategory: Record<string, string[]> = {
    engineering: ['the team gave useful technical feedback without micromanaging', 'I got exposure to real implementation work instead of only shadowing', 'the tasks were scoped clearly enough to learn quickly'],
    data: ['the work connected clearly to business questions', 'the team cared about whether the analysis was actually actionable', 'I had room to improve both technical and communication skills'],
    design: ['feedback rounds were thoughtful and helped the work improve fast', 'the team treated design as part of the product discussion, not decoration', 'there was a good balance between guidance and creative ownership'],
    marketing: ['the team trusted interns with real deliverables', 'the work felt current and close to what the audience actually responds to', 'I learned quickly because the feedback loop was fast'],
    business: ['the scope made it easy to understand how my work supported team decisions', 'I got to practice both structured thinking and communication', 'the team was open to questions and gave clear direction'],
    support: ['the team was approachable when issues got complicated', 'the troubleshooting flow was clear enough to build confidence', 'I learned practical habits that felt transferable to other technical roles'],
    general: ['the team was supportive and the work felt manageable', 'the role gave me useful ownership without too much pressure', 'the environment made it easy to learn quickly'],
  };

  return pickOne(strengthsByCategory[category] || strengthsByCategory.general, `${context.roleTitle || ''}${context.roleCategory || ''}strength`);
}

function defaultChallenge(context: {
  roleTitle?: string;
  roleCategory?: string;
}) {
  const category = detectSummaryCategory(context);

  const challengesByCategory: Record<string, string[]> = {
    engineering: ['understanding the existing codebase took time at the beginning', 'some tasks looked small at first but had more edge cases than expected', 'I needed time to get comfortable with the team\'s tooling and review standards'],
    data: ['getting clean and reliable inputs was harder than the analysis itself at times', 'some requests changed once stakeholders saw the first version of the output', 'balancing speed with accuracy took some practice early on'],
    design: ['turning broad feedback into a clear next iteration sometimes took a few rounds', 'it took time to align user needs, stakeholder opinions, and practical constraints', 'some design decisions depended on product constraints that were not obvious at first'],
    marketing: ['priorities could shift quickly when new trends or feedback came in', 'the turnaround pace was faster than I was used to at the start', 'it took a while to understand the tone and quality bar expected by the team'],
    business: ['some tasks were open-ended, so defining a strong structure was part of the challenge', 'the pace could change quickly depending on what the team needed that week', 'figuring out how much detail was enough for each deliverable took some adjustment'],
    support: ['diagnosing issues efficiently while keeping communication clear took practice', 'some cases required patience because the root cause was not obvious right away', 'I had to build confidence in troubleshooting step by step instead of rushing fixes'],
    general: ['the first stretch came with a normal learning curve', 'adapting to the team\'s pace took a little time', 'some tasks were unfamiliar enough that I needed time to build confidence'],
  };

  return pickOne(challengesByCategory[category] || challengesByCategory.general, `${context.roleTitle || ''}${context.roleCategory || ''}challenge`);
}

function capitalize(text: string) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function ratingSentence(rating: number | null, fallback: string) {
  if (rating == null) return `${fallback}.`;
  const options = [
    `I would put it around ${rating}/5.`,
    `For me it lands at about ${rating}/5.`,
    `Overall I would rate it ${rating}/5.`,
  ];

  return pickOne(options, `${rating}${fallback}`);
}

function buildResponsibilities(context: {
  roleTitle?: string;
  roleCategory?: string;
  companyIndustry?: string;
}) {
  const role = `${context.roleTitle || ''} ${context.roleCategory || ''}`.toLowerCase();

  if (/(software|backend|full-stack|cloud|devops|engineer|developer|support|security)/.test(role)) {
    return [
      'Helped with day-to-day feature work, bug fixes, or internal tools for the team',
      'Joined stand-ups, shared progress updates, and asked questions when requirements were unclear',
      'Tested changes, documented what was done, and followed up on feedback from seniors',
    ];
  }

  if (/(data|bi|analyst|research)/.test(role)) {
    return [
      'Collected and cleaned data before turning it into something the team could actually use',
      'Prepared simple dashboards, summaries, or slides for internal discussions',
      'Worked with the team to answer ad hoc questions and explain findings clearly',
    ];
  }

  if (/(design|ux|product)/.test(role)) {
    return [
      'Supported ongoing product work with research, wireframes, or design updates',
      'Presented ideas to teammates and revised work after critique rounds',
      'Helped organize feedback from users, stakeholders, or internal reviewers',
    ];
  }

  if (/(marketing|content|operations|strategy|consulting|business)/.test(role)) {
    return [
      'Helped the team prepare weekly deliverables, updates, or presentation materials',
      'Looked into market, content, or process insights and turned them into actionable notes',
      'Joined meetings, took feedback, and adjusted work based on what the team needed next',
    ];
  }

  return [
    'Handled assigned work from the team and kept track of progress through regular check-ins',
    'Supported small day-to-day tasks that contributed to a bigger team deliverable',
    'Asked questions, took feedback seriously, and adjusted the work after review',
  ];
}

function buildTopics(context: {
  roleTitle?: string;
  roleCategory?: string;
  companyIndustry?: string;
}) {
  const role = `${context.roleTitle || ''} ${context.roleCategory || ''}`.toLowerCase();
  const industry = (context.companyIndustry || '').toLowerCase();

  if (/(software|backend|full-stack|cloud|devops|engineer|developer)/.test(role)) {
    return ['team workflow', 'code review feedback', 'debugging', 'feature ownership'];
  }

  if (/(security|support)/.test(role)) {
    return ['incident handling', 'troubleshooting flow', 'documentation', 'team communication'];
  }

  if (/(data|bi|analyst|research)/.test(role)) {
    return ['data cleaning', 'dashboard thinking', 'business metrics', 'stakeholder questions'];
  }

  if (/(design|ux|product)/.test(role)) {
    return ['user needs', 'iteration', 'feedback from teammates', 'prioritization'];
  }

  if (/(marketing|content)/.test(role)) {
    return ['content planning', 'audience insight', 'campaign discussion', 'reporting'];
  }

  if (/(consulting|strategy|business|operations)/.test(role)) {
    return ['structuring work', 'presentation flow', 'stakeholder communication', 'priorities'];
  }

  if (industry.includes('bank')) {
    return ['cross-team coordination', 'business context', 'presentation updates'];
  }

  return ['team communication', 'project updates', 'feedback', 'day-to-day collaboration'];
}

function pickOne(options: string[], seed: string) {
  const index = hashSeed(seed) % options.length;
  return options[index];
}

function pickVariant<T>(options: T[], seed: string) {
  const index = hashSeed(seed) % options.length;
  return options[index];
}

function hashSeed(value: string) {
  return Array.from(value).reduce((sum, char, index) => sum + char.charCodeAt(0) * (index + 1), 0);
}

function normalizeAllowance(salaryInfo?: SeedRecord) {
  if (!salaryInfo?.disclosed) {
    return {
      disclosed: false,
      amountMin: null,
      amountMax: null,
      currency: null,
      type: null,
    };
  }

  const amount = salaryInfo.amountMin ?? salaryInfo.amountMax ?? null;

  return {
    disclosed: true,
    amountMin: amount,
    amountMax: amount,
    currency: salaryInfo.currency || 'THB',
    type: salaryInfo.type || 'monthly',
  };
}
