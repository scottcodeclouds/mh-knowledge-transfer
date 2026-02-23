'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { sections, getSectionFieldCount, countFilledFields, getTotalFieldCount } from '@/lib/formDefinitions';
import { useRespondent } from '@/components/ClientLayout';
import ProgressBar from '@/components/ProgressBar';

export default function Dashboard() {
  const { respondentName } = useRespondent();
  const [sectionProgress, setSectionProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!respondentName) return;

    const loadProgress = async () => {
      try {
        const res = await fetch(
          `/api/responses?respondent=${encodeURIComponent(respondentName)}`
        );
        const json = await res.json();
        const progress: Record<string, number> = {};
        for (const row of json.data || []) {
          progress[row.section_key] = countFilledFields(row.data || {});
        }
        setSectionProgress(progress);
      } catch {
        // silently fail
      }
    };

    loadProgress();
  }, [respondentName]);

  const totalFilled = Object.values(sectionProgress).reduce((sum, n) => sum + n, 0);
  const totalFields = getTotalFieldCount();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Knowledge Transfer Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Fill in each section to complete the knowledge transfer document. Your progress is auto-saved.
      </p>

      {/* Overall Progress */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h2 className="text-sm font-medium text-gray-700 mb-3">Overall Progress</h2>
        <ProgressBar filled={totalFilled} total={totalFields} size="lg" />
        <p className="text-center text-sm text-gray-500 mt-2">
          {totalFilled} of {totalFields} fields completed
        </p>
      </div>

      {/* Section Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => {
          const filled = sectionProgress[section.key] || 0;
          const total = getSectionFieldCount(section.key);
          const isComplete = filled >= total && total > 0;
          const percentage = total > 0 ? Math.round((filled / total) * 100) : 0;

          return (
            <Link
              key={section.key}
              href={`/section/${section.key}`}
              className="block bg-white border border-gray-200 rounded-lg p-5 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 text-sm">{section.title}</h3>
                {isComplete && (
                  <span className="text-green-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mb-3">{section.description}</p>
              <ProgressBar filled={filled} total={total} size="sm" />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-400">{filled}/{total} fields</span>
                <span className="text-xs text-gray-400">{percentage}%</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Export Section */}
      <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <h2 className="text-lg font-semibold text-green-900 mb-2">Ready to Export?</h2>
        <p className="text-sm text-green-700 mb-4">
          Download all your responses as a completed Developer_Knowledge_Request.md file.
        </p>
        <a
          href={`/api/export?respondent=${encodeURIComponent(respondentName)}`}
          className="inline-block px-6 py-2.5 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
          download
        >
          Export as Markdown
        </a>
      </div>
    </div>
  );
}
