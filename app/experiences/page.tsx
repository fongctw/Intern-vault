import Link from 'next/link';
import { InterviewCard } from '@/components/interviews/interview-card';
import { PageHeader } from '@/components/ui/page-header';
import { listInterviews, getFilterOptions, type InterviewFilters } from '@/lib/interviews';
import { difficultyRatings, workTypeOptions } from '@/lib/constants';

export default async function ExperiencesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const filters: InterviewFilters = {
    q: single(resolved.q),
    company: single(resolved.company),
    roleCategory: single(resolved.roleCategory),
    workMode: single(resolved.workMode),
    year: single(resolved.year),
    difficulty: single(resolved.difficulty),
    sort: single(resolved.sort) || 'latest',
  };

  const [interviews, filterOptions] = await Promise.all([
    listInterviews(filters),
    getFilterOptions(),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Student View"
        title="Internship Experience List"
        description="This is the student-facing list for reading shared internship experiences. Students can search company, role, tasks, and advice from past submissions."
      />

      <div className="mb-6 flex flex-wrap gap-3">
        <Link href="/experiences/submit" className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
          Share your experience
        </Link>
      </div>

      <form className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Search and filter</h3>
          <p className="mt-1 text-sm text-slate-500">
            Search company, role, topics, tasks, or experience notes. Then narrow results with the optional filters below.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <input name="q" defaultValue={filters.q} className="input" placeholder="Search company, role, topics, tasks, or notes" />
          <select name="company" defaultValue={filters.company} className="input">
            <option value="">All companies</option>
            {filterOptions.companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
          <select name="roleCategory" defaultValue={filters.roleCategory} className="input">
            <option value="">All role categories</option>
            {filterOptions.roleCategories.map((roleCategory) => (
              <option key={roleCategory} value={roleCategory}>
                {roleCategory}
              </option>
            ))}
          </select>
          <select name="workMode" defaultValue={filters.workMode} className="input">
            <option value="">All work types</option>
            {workTypeOptions.map((mode) => (
              <option key={mode.value} value={mode.value}>
                {mode.label}
              </option>
            ))}
          </select>
          <input name="year" defaultValue={filters.year} className="input" placeholder="Internship year e.g. 2025" />
          <select name="difficulty" defaultValue={filters.difficulty} className="input">
            <option value="">All difficulty scores</option>
            {difficultyRatings.map((score) => (
              <option key={score} value={score}>
                {score}
              </option>
            ))}
          </select>
          <select name="sort" defaultValue={filters.sort} className="input">
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="highest_difficulty">Highest difficulty</option>
            <option value="most_tasks">Most tasks</option>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="submit" className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
            Apply filters
          </button>
          <Link href="/experiences" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700">
            Clear
          </Link>
        </div>
      </form>

      <div className="mt-8 grid gap-5 xl:grid-cols-2">
        {interviews.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-slate-300 px-5 py-10 text-sm text-slate-500">
            No internship experiences match the current filters.
          </p>
        ) : (
          interviews.map((interview) => <InterviewCard key={interview._id.toString()} interview={interview} />)
        )}
      </div>
    </div>
  );
}

function single(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}
