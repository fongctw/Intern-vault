'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface DeleteInterviewButtonProps {
  id: string;
  redirectTo?: string;
  label?: string;
  className?: string;
}

export function DeleteInterviewButton({
  id,
  redirectTo = '/experiences',
  label = 'Delete experience',
  className,
}: DeleteInterviewButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm('Delete this internship experience? This cannot be undone.');
    if (!confirmed) return;

    setLoading(true);
    const response = await fetch(`/api/experiences/${id}`, { method: 'DELETE' });
    setLoading(false);

    if (!response.ok) {
      window.alert('Failed to delete internship experience');
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className={
        className ||
        'rounded-full border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-medium text-rose-700 disabled:opacity-60'
      }
    >
      {loading ? 'Deleting...' : label}
    </button>
  );
}
