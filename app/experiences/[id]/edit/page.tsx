import { notFound } from 'next/navigation';
import { InterviewForm } from '@/components/interviews/interview-form';
import { PageHeader } from '@/components/ui/page-header';
import { interviewToFormValues } from '@/lib/form-mappers';
import { getInterviewById } from '@/lib/interviews';

export default async function EditExperiencePage({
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
        eyebrow="Admin View"
        title="Edit Internship Experience"
        description="This is the admin-facing review screen for updating details and deciding whether a submission should be approved, kept pending, or rejected."
      />
      <InterviewForm mode="edit" interviewId={id} initialValues={interviewToFormValues(interview)} />
    </div>
  );
}
