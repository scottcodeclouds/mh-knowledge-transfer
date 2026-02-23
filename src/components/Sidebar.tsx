'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sections, getSectionFieldCount, countFilledFields } from '@/lib/formDefinitions';
import ProgressBar from './ProgressBar';

interface SidebarProps {
  respondentName: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ respondentName, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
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

    // Refresh progress every 5 seconds
    const interval = setInterval(loadProgress, 5000);
    return () => clearInterval(interval);
  }, [respondentName]);

  const totalFilled = Object.values(sectionProgress).reduce((sum, n) => sum + n, 0);
  const totalFields = sections.reduce((sum, s) => sum + getSectionFieldCount(s.key), 0);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-72 bg-white border-r border-gray-200
          transform transition-transform duration-200 ease-in-out overflow-y-auto
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo / Title */}
        <div className="p-4 border-b border-gray-100">
          <Link href="/" onClick={onClose}>
            <h1 className="text-lg font-bold text-gray-900">Knowledge Transfer</h1>
            <p className="text-xs text-gray-500">Magic Holdings Platform</p>
          </Link>
        </div>

        {/* Overall Progress */}
        {respondentName && (
          <div className="px-4 py-3 border-b border-gray-100">
            <ProgressBar filled={totalFilled} total={totalFields} label="Overall Progress" size="md" />
          </div>
        )}

        {/* Navigation */}
        <nav className="p-2">
          <Link
            href="/"
            onClick={onClose}
            className={`
              block px-3 py-2 rounded-md text-sm mb-1
              ${pathname === '/' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}
            `}
          >
            Dashboard
          </Link>

          <div className="mt-2 space-y-0.5">
            {sections.map((section) => {
              const sectionPath = `/section/${section.key}`;
              const isActive = pathname === sectionPath;
              const filled = sectionProgress[section.key] || 0;
              const total = getSectionFieldCount(section.key);
              const isComplete = filled >= total && total > 0;

              return (
                <Link
                  key={section.key}
                  href={sectionPath}
                  onClick={onClose}
                  className={`
                    block px-3 py-2.5 rounded-md text-sm
                    ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate pr-2">{section.title}</span>
                    {isComplete ? (
                      <span className="text-green-500 shrink-0" title="Complete">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </span>
                    ) : total > 0 && filled > 0 ? (
                      <span className="text-xs text-gray-400 shrink-0">{filled}/{total}</span>
                    ) : null}
                  </div>
                  {total > 0 && !isComplete && (
                    <div className="mt-1">
                      <ProgressBar filled={filled} total={total} size="sm" />
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Export button */}
        {respondentName && (
          <div className="p-4 border-t border-gray-100 mt-4">
            <a
              href={`/api/export?respondent=${encodeURIComponent(respondentName)}`}
              className="block w-full text-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors"
              download
            >
              Export as Markdown
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
