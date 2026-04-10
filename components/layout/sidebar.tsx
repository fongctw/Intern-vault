'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const pathname = usePathname();
  const sections = navItems.reduce<Record<string, typeof navItems>>((acc, item) => {
    const key = item.section;
    acc[key] = acc[key] || [];
    acc[key].push(item);
    return acc;
  }, {});

  return (
    <aside className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-700">
          InternVault
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-900">
          Internship Experience Archive
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          A NoSQL archive for student internship experience stories with flexible document
          structures.
        </p>
      </div>

      <nav className="space-y-6">
        {Object.entries(sections).map(([section, items]) => (
          <div key={section}>
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              {section}
            </p>
            <div className="space-y-2">
              {items.map((item) => {
                const active =
                  item.href === '/experiences'
                    ? pathname === item.href
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center rounded-2xl px-4 py-3 text-sm font-medium transition',
                      active
                        ? 'bg-teal-700 text-white'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
