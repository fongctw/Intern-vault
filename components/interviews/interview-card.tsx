import Link from 'next/link';
import { formatWorkType } from '@/lib/constants';
import { formatDateRange } from '@/lib/utils';

interface InterviewCardProps {
  interview: Record<string, any>;
}

export function InterviewCard({ interview }: InterviewCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            {interview.companyName}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">{interview.title}</h3>
          <p className="mt-2 text-sm text-slate-600">
            {interview.roleTitle} · {interview.roleCategory} · {interview.companyIndustry}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
        <div>
          <dt className="font-medium text-slate-900">Student name</dt>
          <dd>{interview.studentAlias}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-900">Internship period</dt>
          <dd>{formatDateRange(interview.startDate, interview.endDate)}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-900">Work type</dt>
          <dd>{formatWorkType(interview.workMode)}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-900">Task items</dt>
          <dd>{interview.responsibilityItems?.length || 0}</dd>
        </div>
      </dl>
      <div className="mt-6 flex gap-3">
        <Link
          href={`/experiences/${interview._id}`}
          className="rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white"
        >
          View experience
        </Link>
      </div>
    </article>
  );
}
