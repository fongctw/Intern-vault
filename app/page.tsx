import Link from 'next/link';
import { BarChartCard } from '@/components/charts/bar-chart-card';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { listInterviews } from '@/lib/interviews';
import { getDashboardSummary } from '@/lib/reports';

export default async function DashboardPage() {
  const [summary, recentExperiences] = await Promise.all([
    getDashboardSummary(),
    listInterviews({ sort: 'latest', visibility: 'all' }),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Admin View"
        title="InternVault Overview"
        description="This admin dashboard summarizes shared internship experiences. It helps compare outcomes, difficulty, and role patterns from student submissions."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total experiences" value={summary.total} />
        <StatCard label="Pending review" value={summary.pendingCount} />
        <StatCard label="Average difficulty" value={summary.averageDifficulty} />
        <StatCard label="Average experience" value={summary.averageExperience} />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/manage-feed" className="rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
          Manage experience feed
        </Link>
        <Link href="/experiences/submit" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700">
          Open student submission form
        </Link>
        <Link href="/reports" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700">
          View full analytics
        </Link>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">Student Interface</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">What students will see</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Students only need the experience feed and detail page. They can browse past internship
            experiences, compare companies, and read tasks, good points, and bad points.
          </p>
          <Link href="/experiences" className="mt-4 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white">
            Open student experience feed
          </Link>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">Admin Interface</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">What admins will manage</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Admins use the dashboard, review/edit pages, and reports to manage submissions,
            approve real records, and keep fake or low-quality entries out of the public feed.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/admin/manage-feed" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white">
              Manage feed
            </Link>
            <Link href="/reports" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700">
              Open reports
            </Link>
          </div>
        </section>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <BarChartCard
          title="Records by company industry"
          description="Shows where students are sharing internship experiences most often."
          data={summary.byIndustry.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Experiences by role category"
          description="Quick class-demo view of where students most often shared past internship experiences."
          data={summary.roleCounts.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Average difficulty by role category"
          description="Shows how difficult internship experiences feel across role categories."
          data={summary.avgDifficultyByRole.map((item) => ({
            label: item._id,
            score: item.averageDifficulty,
          }))}
          xKey="label"
          dataKey="score"
        />
      </div>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">Admin Table</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">Recent submissions</h3>
          </div>
          <Link href="/experiences" className="text-sm font-medium text-teal-700 underline">
            Open student feed
          </Link>
          <Link href="/admin/manage-feed" className="text-sm font-medium text-slate-700 underline">
            Open full management page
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
                <th className="pb-3">Admin actions</th>
              </tr>
            </thead>
            <tbody>
              {recentExperiences.slice(0, 6).map((experience) => (
                <tr key={experience._id.toString()} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4">{experience.studentAlias}</td>
                  <td className="py-3 pr-4">{experience.companyName}</td>
                  <td className="py-3 pr-4">{experience.roleTitle}</td>
                  <td className="py-3 pr-4 capitalize">{experience.status || 'pending'}</td>
                  <td className="py-3">
                    <div className="flex flex-wrap gap-3">
                      <Link href={`/experiences/${experience._id}`} className="text-teal-700 underline">
                        View
                      </Link>
                      <Link href={`/experiences/${experience._id}/edit`} className="text-slate-700 underline">
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
