'use client';

import { useState, useEffect } from 'react';

interface RespondentSelectorProps {
  onSelect: (name: string) => void;
  currentName: string;
}

export default function RespondentSelector({ onSelect, currentName }: RespondentSelectorProps) {
  const [name, setName] = useState(currentName);
  const [isEditing, setIsEditing] = useState(!currentName);

  useEffect(() => {
    setName(currentName);
    setIsEditing(!currentName);
  }, [currentName]);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (trimmed) {
      onSelect(trimmed);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <label className="block text-sm font-medium text-blue-900 mb-2">
          Enter your name to get started
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Your name"
            className="flex-1 rounded-md border border-blue-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
      <span>Responding as:</span>
      <span className="font-semibold text-gray-900">{currentName}</span>
      <button
        onClick={() => setIsEditing(true)}
        className="text-blue-600 hover:text-blue-800 underline"
      >
        Change
      </button>
    </div>
  );
}
