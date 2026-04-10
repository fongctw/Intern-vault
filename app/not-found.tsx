import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Not Found</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Record not found</h1>
        <p className="mt-3 text-sm text-slate-600">
          The requested internship experience does not exist or may have been deleted.
        </p>
        <Link href="/experiences" className="mt-6 inline-block rounded-full bg-teal-700 px-5 py-3 text-sm font-medium text-white">
          Back to experiences
        </Link>
      </div>
    </div>
  );
}
