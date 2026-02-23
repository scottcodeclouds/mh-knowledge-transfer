'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { sections } from '@/lib/formDefinitions';
import { useRespondent } from '@/components/ClientLayout';
import SectionForm from '@/components/SectionForm';

export default function SectionPage({ params }: { params: Promise<{ sectionKey: string }> }) {
  const { sectionKey } = use(params);
  const { respondentName } = useRespondent();
  const section = sections.find((s) => s.key === sectionKey);

  if (!section) {
    notFound();
  }

  if (!respondentName) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p>Enter your name to view this section.</p>
      </div>
    );
  }

  // Build prev/next navigation
  const currentIndex = sections.findIndex((s) => s.key === sectionKey);
  const prevSection = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const nextSection = currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;

  return (
    <div>
      <SectionForm section={section} respondentName={respondentName} />

      {/* Section navigation */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
        {prevSection ? (
          <a
            href={`/section/${prevSection.key}`}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {prevSection.title}
          </a>
        ) : (
          <div />
        )}
        {nextSection ? (
          <a
            href={`/section/${nextSection.key}`}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            {nextSection.title}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        ) : (
          <a
            href="/"
            className="text-sm text-green-600 hover:text-green-800 flex items-center gap-1"
          >
            Back to Dashboard
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
