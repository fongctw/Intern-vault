'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { workTypeOptions } from '@/lib/constants';
import { defaultInterviewValues, interviewFormSchema } from '@/lib/validation';
import { StringListField } from '@/components/interviews/string-list-field';

interface InterviewFormProps {
  mode: 'create' | 'edit';
  interviewId?: string;
  initialValues?: any;
}

export function InterviewForm({
  mode,
  interviewId,
  initialValues = defaultInterviewValues,
}: InterviewFormProps) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(interviewFormSchema) as any,
    defaultValues: initialValues,
  });

  const salaryDisclosed = watch('salaryInfo.disclosed');

  async function onSubmit(values: any) {
    setSaving(true);
    setErrorMessage('');

    const normalizedValues = {
      ...values,
      salaryInfo: values.salaryInfo?.disclosed
        ? {
            ...values.salaryInfo,
            amountMax: values.salaryInfo.amountMin ?? null,
          }
        : {
            ...values.salaryInfo,
            amountMin: null,
            amountMax: null,
          },
    };

    const response = await fetch(
      mode === 'create' ? '/api/experiences' : `/api/experiences/${interviewId}`,
      {
        method: mode === 'create' ? 'POST' : 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(normalizedValues),
      }
    );

    const result = await response.json();
    setSaving(false);

    if (!response.ok) {
      setErrorMessage(result.message || 'Failed to save internship experience');
      return;
    }

    router.push(mode === 'create' ? `/experiences/${result._id}` : `/experiences/${interviewId}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <section className="rounded-3xl border border-teal-100 bg-teal-50/70 p-5">
        <h3 className="text-lg font-semibold text-slate-900">Internship experience flow</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Fill the core internship experience information first, then add one clear experience
          summary with tasks, good points, bad points, and contact details.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h3 className="text-xl font-semibold text-slate-900">Core information</h3>
          <p className="mt-1 text-sm text-slate-500">
            These are the main fields needed for create and update.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700">Title</label>
            <input
              {...register('title')}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3"
              placeholder="KBTG Backend Developer Internship"
            />
            {errors.title ? <p className="mt-1 text-sm text-rose-600">{messageOf(errors.title)}</p> : null}
          </div>

          <Field label="Student name" error={errors.studentAlias}>
            <input {...register('studentAlias')} className="input" placeholder="Bean S." />
          </Field>
          <Field label="University" error={errors.university}>
            <input {...register('university')} className="input" placeholder="Kasetsart University" />
          </Field>
          <Field label="Graduation year" error={errors.graduationYear}>
            <input {...register('graduationYear')} type="number" className="input" placeholder="2026" />
          </Field>
          <Field label="Company name" error={errors.companyName}>
            <input {...register('companyName')} className="input" placeholder="Agoda" />
          </Field>
          <Field label="Company industry" error={errors.companyIndustry}>
            <input {...register('companyIndustry')} className="input" placeholder="Travel Tech" />
          </Field>
          <Field label="Role title" error={errors.roleTitle}>
            <input {...register('roleTitle')} className="input" placeholder="Data Analyst Intern" />
          </Field>
          <Field label="Role category" error={errors.roleCategory}>
            <input {...register('roleCategory')} className="input" placeholder="Data" />
          </Field>
          <Field label="Internship period start" error={errors.startDate}>
            <input {...register('startDate')} type="date" className="input" />
          </Field>
          <Field label="Internship period end" error={errors.endDate}>
            <input {...register('endDate')} type="date" className="input" />
          </Field>
          <Field label="Work type" error={errors.workMode}>
            <select {...register('workMode')} className="input">
              {workTypeOptions.map((modeOption) => (
                <option key={modeOption.value} value={modeOption.value}>
                  {modeOption.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Location" error={errors.location}>
            <input {...register('location')} className="input" placeholder="Bangkok / Online" />
          </Field>
          <Field label="Difficulty rating (1-5)" error={errors.difficultyRating}>
            <input {...register('difficultyRating')} type="number" min={1} max={5} className="input" />
          </Field>
          <Field label="Overall experience rating (1-5)" error={errors.overallExperienceRating}>
            <input {...register('overallExperienceRating')} type="number" min={1} max={5} className="input" />
          </Field>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Experience details and contact</h3>
          <p className="mt-1 text-sm text-slate-500">
            Write the internship experience as one clear summary. Focus on what you did, what was
            good, what was difficult, what support you got, and contact.
          </p>
        </div>

        <div className="mt-6 space-y-6">
          <section className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <Field label="Experience summary">
                <textarea
                  {...register('experienceSummary')}
                  className="input min-h-36"
                  placeholder="Describe the internship more specifically: your team, your work, what you learned, and how the company environment felt."
                />
              </Field>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Main tasks or responsibilities</label>
              <textarea
                className="input mt-2 min-h-28"
                placeholder="One task, deliverable, or responsibility per line"
                defaultValue={initialValues?.responsibilityItems?.join('\n')}
                onChange={(event) => {
                  const questions = event.target.value
                    .split('\n')
                    .map((item) => item.trim())
                    .filter(Boolean);
                  setValue('responsibilityItems', questions, { shouldValidate: true });
                }}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Topics mentioned or learned</label>
              <textarea
                className="input mt-2 min-h-24"
                placeholder="One topic per line"
                defaultValue={initialValues?.topicMentions?.join('\n')}
                onChange={(event) => {
                  const topics = event.target.value
                    .split('\n')
                    .map((item) => item.trim())
                    .filter(Boolean);
                  setValue('topicMentions', topics, { shouldValidate: true });
                }}
              />
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <StringListField
                control={control}
                setValue={setValue}
                name="benefitsMentioned"
                label="What was good"
                placeholder="Supportive mentor, clear task scope, flexible work"
              />
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <StringListField
                control={control}
                setValue={setValue}
                name="redFlags"
                label="What was bad or challenging"
                placeholder="No clear onboarding, too many unrelated tasks"
              />
            </div>
          </section>

          {mode === 'edit' ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">Submission status</h3>
              <p className="mt-1 text-sm text-slate-500">
                Public students should only see approved submissions.
              </p>
              <div className="mt-5 max-w-sm">
                <Field label="Status">
                  <select {...register('status')} className="input">
                    <option value="pending">Pending review</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </Field>
              </div>
            </section>
          ) : null}

          <section className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">Allowance or pay</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                  <input type="checkbox" {...register('salaryInfo.disclosed')} className="size-4" />
                  Allowance, stipend, or pay was mentioned
                </label>
              </div>
              <Field label="Amount">
                <input {...register('salaryInfo.amountMin')} type="number" className="input" disabled={!salaryDisclosed} />
              </Field>
              <Field label="Currency">
                <input {...register('salaryInfo.currency')} className="input" disabled={!salaryDisclosed} />
              </Field>
              <Field label="Payment type">
                <select {...register('salaryInfo.type')} className="input" disabled={!salaryDisclosed}>
                  <option value="daily">Per day</option>
                  <option value="monthly">Per month</option>
                  <option value="one-time">One-time</option>
                </select>
              </Field>
            </div>
          </section>

          <section>
            <label className="block text-sm font-medium text-slate-700">Anonymous record</label>
            <label className="mt-3 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
              <input type="checkbox" {...register('isAnonymous')} className="size-4" />
              Hide identity and present the student as an anonymous contributor
            </label>
          </section>
        </div>
      </section>

      {errorMessage ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
          {errorMessage}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-teal-700 px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
        >
          {saving ? 'Saving...' : mode === 'create' ? 'Submit experience' : 'Update experience'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: any;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      <div className="mt-2">{children}</div>
      {error ? <p className="mt-1 text-sm text-rose-600">{messageOf(error)}</p> : null}
    </div>
  );
}

function messageOf(error: any) {
  if (!error) return '';
  if (typeof error === 'string') return error;
  if (typeof error.message === 'string') return error.message;
  return 'Please review this field.';
}
