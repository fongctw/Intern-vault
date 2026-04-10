import { notFound } from 'next/navigation';
import { formatWorkType } from '@/lib/constants';
import { PageHeader } from '@/components/ui/page-header';
import { getInterviewById } from '@/lib/interviews';
import { formatCurrency, formatDateRange } from '@/lib/utils';

export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const interview = await getInterviewById(id);

  if (!interview) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        eyebrow="Student View"
        title={interview.title}
        description="This page shows one internship experience with summary, assigned tasks, advice for juniors, and optional contact details."
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-6">
          <Card title="Student information">
            <InfoGrid
              items={[
                ['Student name', interview.studentAlias],
                ['University', interview.university],
                ['Graduation year', interview.graduationYear || '-'],
                ['Anonymous', interview.isAnonymous ? 'Yes' : 'No'],
              ]}
            />
          </Card>

          <Card title="Company and role information">
            <InfoGrid
              items={[
                ['Company', interview.companyName],
                ['Industry', interview.companyIndustry],
                ['Role title', interview.roleTitle],
                ['Role category', interview.roleCategory],
                ['Work type', formatWorkType(interview.workMode)],
                ['Location', interview.location || '-'],
              ]}
            />
          </Card>

          <Card title="Experience summary">
            <p className="text-sm leading-7 text-slate-600">{interview.experienceSummary || '-'}</p>
            <SectionList title="Main tasks or responsibilities" items={interview.responsibilityItems || []} />
            <SectionList title="Topics mentioned" items={interview.topicMentions || []} />
          </Card>

        </section>

        <aside className="space-y-6">
          <Card title="Ratings and period">
            <InfoGrid
              items={[
                ['Internship period', formatDateRange(interview.startDate, interview.endDate)],
                ['Difficulty rating', `${interview.difficultyRating}/5`],
                ['Experience rating', `${interview.overallExperienceRating}/5`],
              ]}
            />
          </Card>

          <Card title="Allowance or pay">
            <InfoGrid
              items={[
                ['Disclosed', interview.salaryInfo?.disclosed ? 'Yes' : 'No'],
                ['Amount', formatCurrency(interview.salaryInfo?.amountMin, interview.salaryInfo?.currency || 'THB')],
                ['Payment type', interview.salaryInfo?.type || '-'],
              ]}
            />
          </Card>

          <Card title="Advice and concerns">
            <SectionList title="What was good" items={interview.benefitsMentioned} />
            <SectionList title="What was bad or challenging" items={interview.redFlags} />
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function InfoGrid({ items }: { items: Array<[string, React.ReactNode]> }) {
  return (
    <dl className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="font-medium text-slate-900">{label}</dt>
          <dd className="mt-1">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-4">
      <p className="text-sm font-medium text-slate-900">{title}</p>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">No data recorded.</p>
      ) : (
        <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-600">
          {items.map((item) => (
            <li key={`${title}-${item}`} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
