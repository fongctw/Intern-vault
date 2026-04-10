import type { InterviewMode, RoundType } from '@/types/interview';

export const interviewModes: InterviewMode[] = ['online', 'onsite', 'hybrid'];
export const workTypeOptions = [
  { value: 'online', label: 'Remote' },
  { value: 'onsite', label: 'On-site' },
  { value: 'hybrid', label: 'Hybrid' },
] as const;
export const roundTypes: RoundType[] = [
  'OA',
  'HR',
  'Technical',
  'Managerial',
  'Case Study',
  'Group Interview',
  'Final',
];

export const difficultyRatings = [1, 2, 3, 4, 5];

export const navItems = [
  { href: '/experiences', label: 'Experience Feed', section: 'Student Portal' },
  { href: '/experiences/submit', label: 'Submit Experience', section: 'Student Portal' },
  { href: '/', label: 'Dashboard', section: 'Admin Workspace' },
  { href: '/admin/manage-feed', label: 'Manage Feed', section: 'Admin Workspace' },
  { href: '/reports', label: 'Reports', section: 'Admin Workspace' },
];

export const chartColors = ['#245f73', '#4d8ca3', '#86b7c6', '#c1d9e2', '#e5eff3'];

export function formatWorkType(value?: string | null) {
  const match = workTypeOptions.find((option) => option.value === value);
  return match?.label || value || '-';
}
