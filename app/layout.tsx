import type { Metadata } from 'next';
import { Sidebar } from '@/components/layout/sidebar';
import './globals.css';

export const metadata: Metadata = {
  title: 'InternVault',
  description: 'Student Internship Experience Archive',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto grid min-h-screen w-full max-w-400 gap-6 px-4 py-4 lg:grid-cols-[320px_1fr] lg:px-6">
          <Sidebar />
          <main className="rounded-4xl border border-white/80 bg-white/60 p-5 shadow-sm backdrop-blur md:p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
