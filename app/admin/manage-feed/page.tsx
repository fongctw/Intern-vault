import Link from 'next/link';
import { DeleteInterviewButton } from '@/components/interviews/delete-interview-button';
import { PageHeader } from '@/components/ui/page-header';
import { getFilterOptions, listInterviews, type InterviewFilters } from '@/lib/interviews';

export default async function AdminExperiencesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const filters: InterviewFilters = {
    q: single(resolved.q),
    company: single(resolved.company),
    roleCategory: single(resolved.roleCategory),
    status: single(resolved.status) as InterviewFilters['status'],
    sort: single(resolved.sort) || 'latest',
    visibility: 'all',
  };

  const [experiences, filterOptions] = await Promise.all([
    listInterviews(filters),
    getFilterOptions(),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Admin Workspace"
        title="Manage Experience Feed"
        description="Use this page to review submissions and control what appears in the student feed. Approved items are public. Pending, rejected, and unreviewed legacy items stay in admin management."
      />

      <form className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Admin filters</h3>
          <p className="mt-1 text-sm text-slate-500">
            Filter by company, role, or moderation status to decide which records should appear in the public feed.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <input
            name="q"
            defaultValue={filters.q}
            className="input"
            placeholder="Search company, role, topics, tasks, or notes"
          />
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
          <select name="status" defaultValue={filters.status} className="input">
            <option value="">All statuses</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
            <option value="legacy">Legacy seed data</option>
          </select>
          <select name="sort" defaultValue={filters.sort} className="input">
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="highest_difficulty">Highest difficulty</option>
            <option value="most_tasks">Most task blocks</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <button type="submit" className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
            Apply filters
          </button>
          <Link href="/admin/manage-feed" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700">
            Clear
          </Link>
        </div>
      </form>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Submission queue</h3>
            <p className="mt-1 text-sm text-slate-500">
              Edit a record to approve it for the public feed or keep it hidden.
            </p>
          </div>
          <Link href="/experiences" className="text-sm font-medium text-teal-700 underline">
            Open student feed
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-600">
            <thead>
              <tr className="border-b border-slate-200 text-slate-900">
                <th className="pb-3 pr-4">Student name</th>
                <th className="pb-3 pr-4">Company</th>
                <th className="pb-3 pr-4">Role</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Public feed</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {experiences.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500">
                    No experiences matched the current admin filters.
                  </td>
                </tr>
              ) : (
                experiences.map((experience) => {
                  const status = experience.status || 'legacy';
                  const isPublic = status === 'approved' || status === 'legacy';

                  return (
                    <tr key={experience._id.toString()} className="border-b border-slate-100 align-top">
                      <td className="py-3 pr-4">{experience.studentAlias}</td>
                      <td className="py-3 pr-4">{experience.companyName}</td>
                      <td className="py-3 pr-4">{experience.roleTitle}</td>
                      <td className="py-3 pr-4 capitalize">{status}</td>
                      <td className="py-3 pr-4">{isPublic ? 'Visible' : 'Hidden'}</td>
                      <td className="py-3">
                        <div className="flex flex-wrap gap-3">
                          <Link href={`/experiences/${experience._id}`} className="text-teal-700 underline">
                            View
                          </Link>
                          <Link href={`/experiences/${experience._id}/edit`} className="text-slate-700 underline">
                            Review/Edit
                          </Link>
                          <DeleteInterviewButton
                            id={experience._id.toString()}
                            redirectTo="/admin/manage-feed"
                            label="Delete"
                            className="text-rose-700 underline disabled:opacity-60"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function single(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}
