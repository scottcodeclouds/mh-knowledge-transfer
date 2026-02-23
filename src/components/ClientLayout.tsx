'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import Sidebar from '@/components/Sidebar';
import RespondentSelector from '@/components/RespondentSelector';

interface RespondentContextType {
  respondentName: string;
  setRespondentName: (name: string) => void;
}

const RespondentContext = createContext<RespondentContextType>({
  respondentName: '',
  setRespondentName: () => {},
});

export function useRespondent() {
  return useContext(RespondentContext);
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [respondentName, setRespondentNameState] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('kt_respondent_name');
    if (stored) setRespondentNameState(stored);
  }, []);

  const setRespondentName = (name: string) => {
    setRespondentNameState(name);
    localStorage.setItem('kt_respondent_name', name);
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <RespondentContext.Provider value={{ respondentName, setRespondentName }}>
      <div className="flex min-h-screen">
        <Sidebar
          respondentName={respondentName}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0">
          {/* Mobile header */}
          <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-sm font-semibold text-gray-900">Knowledge Transfer</span>
            <div className="w-10" />
          </div>

          <div className="p-4 md:p-6 lg:p-8 max-w-4xl">
            <RespondentSelector
              currentName={respondentName}
              onSelect={setRespondentName}
            />
            {respondentName ? (
              children
            ) : (
              <div className="text-center py-20 text-gray-400">
                <p className="text-lg">Enter your name above to get started.</p>
                <p className="mt-2 text-sm">Your progress will be saved and tied to your name.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </RespondentContext.Provider>
  );
}
