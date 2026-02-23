'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { FormSection, countFilledFields, getSectionFieldCount } from '@/lib/formDefinitions';
import FormField from './FormField';
import ProgressBar from './ProgressBar';

type FieldValue = string | string[] | { selected: string; text: string };

interface SectionFormProps {
  section: FormSection;
  respondentName: string;
}

export default function SectionForm({ section, respondentName }: SectionFormProps) {
  const [data, setData] = useState<Record<string, FieldValue>>({});
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [isLoading, setIsLoading] = useState(true);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dataRef = useRef(data);

  // Keep ref in sync
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `/api/responses?respondent=${encodeURIComponent(respondentName)}&section=${encodeURIComponent(section.key)}`
        );
        const json = await res.json();
        if (json.data && json.data.length > 0) {
          setData(json.data[0].data || {});
        } else {
          setData({});
        }
      } catch {
        console.error('Failed to load data');
      }
      setIsLoading(false);
    };
    loadData();
  }, [respondentName, section.key]);

  const saveData = useCallback(async (dataToSave: Record<string, FieldValue>) => {
    setSaveStatus('saving');
    try {
      const totalFields = getSectionFieldCount(section.key);
      const filled = countFilledFields(dataToSave);
      const isComplete = filled >= totalFields;

      const res = await fetch('/api/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          respondentName,
          sectionKey: section.key,
          data: dataToSave,
          isComplete,
        }),
      });

      if (res.ok) {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2000);
      } else {
        setSaveStatus('error');
      }
    } catch {
      setSaveStatus('error');
    }
  }, [respondentName, section.key]);

  const handleFieldChange = (key: string, value: FieldValue) => {
    const newData = { ...data, [key]: value };
    setData(newData);
    setSaveStatus('idle');

    // Debounced auto-save (2 seconds)
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      saveData(newData);
    }, 2000);
  };

  const handleManualSave = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    saveData(dataRef.current);
  };

  const filled = countFilledFields(data);
  const total = getSectionFieldCount(section.key);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        <span className="ml-3 text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    <div>
      {/* Section header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{section.title}</h1>
        <p className="mt-1 text-sm text-gray-600">{section.description}</p>
        <div className="mt-3 flex items-center gap-4">
          <div className="flex-1">
            <ProgressBar filled={filled} total={total} label={`${filled} of ${total} fields completed`} />
          </div>
          <div className="flex items-center gap-2">
            <SaveIndicator status={saveStatus} />
            <button
              onClick={handleManualSave}
              className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>

      {/* Subsections and fields */}
      <div className="space-y-8">
        {section.subsections.map((subsection) => (
          <div key={subsection.title} className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">
              {subsection.title}
            </h2>
            <div className="space-y-5">
              {subsection.fields.map((field) => (
                <FormField
                  key={field.key}
                  field={field}
                  value={data[field.key] || (field.type === 'checkbox' ? [] : field.type === 'radio_with_text' ? { selected: '', text: '' } : '')}
                  onChange={handleFieldChange}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SaveIndicator({ status }: { status: 'idle' | 'saving' | 'saved' | 'error' }) {
  switch (status) {
    case 'saving':
      return <span className="text-xs text-amber-600 flex items-center gap-1">
        <span className="inline-block h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
        Saving...
      </span>;
    case 'saved':
      return <span className="text-xs text-green-600 flex items-center gap-1">
        <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
        Saved
      </span>;
    case 'error':
      return <span className="text-xs text-red-600 flex items-center gap-1">
        <span className="inline-block h-2 w-2 rounded-full bg-red-500" />
        Error saving
      </span>;
    default:
      return null;
  }
}
