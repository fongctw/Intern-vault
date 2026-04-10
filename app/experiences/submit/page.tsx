import { InterviewForm } from '@/components/interviews/interview-form';
import { PageHeader } from '@/components/ui/page-header';

export default function SubmitExperiencePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Student Submission"
        title="Submit Internship Experience"
        description="Students can submit their own internship experience here. New submissions should stay pending until an admin reviews and approves them."
      />
      <InterviewForm mode="create" />
    </div>
  );
}
