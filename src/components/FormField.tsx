'use client';

import { FormField as FormFieldType } from '@/lib/formDefinitions';

type FieldValue = string | string[] | { selected: string; text: string };

interface FormFieldProps {
  field: FormFieldType;
  value: FieldValue;
  onChange: (key: string, value: FieldValue) => void;
}

export default function FormField({ field, value, onChange }: FormFieldProps) {
  const renderField = () => {
    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            value={(value as string) || ''}
            onChange={(e) => onChange(field.key, e.target.value)}
            placeholder={field.placeholder}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        );

      case 'textarea':
        return (
          <textarea
            value={(value as string) || ''}
            onChange={(e) => onChange(field.key, e.target.value)}
            placeholder={field.placeholder}
            rows={4}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
          />
        );

      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option) => (
              <label key={option} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={field.key}
                  value={option}
                  checked={(value as string) === option}
                  onChange={() => onChange(field.key, option)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options?.map((option) => {
              const selected = Array.isArray(value) ? value : [];
              return (
                <label key={option} className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selected.includes(option)}
                    onChange={(e) => {
                      const newSelected = e.target.checked
                        ? [...selected, option]
                        : selected.filter((v) => v !== option);
                      onChange(field.key, newSelected);
                    }}
                    className="h-4 w-4 mt-0.5 text-blue-600 focus:ring-blue-500 rounded"
                  />
                  <span className="text-sm text-gray-700">{option}</span>
                </label>
              );
            })}
          </div>
        );

      case 'radio_with_text': {
        const obj = (typeof value === 'object' && value !== null && !Array.isArray(value))
          ? value as { selected: string; text: string }
          : { selected: '', text: '' };
        return (
          <div className="space-y-2">
            {field.options?.map((option) => (
              <label key={option} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={field.key}
                  value={option}
                  checked={obj.selected === option}
                  onChange={() => onChange(field.key, { ...obj, selected: option })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
            <input
              type="text"
              value={obj.text || ''}
              onChange={(e) => onChange(field.key, { ...obj, text: e.target.value })}
              placeholder={field.placeholder || 'Additional details...'}
              className="w-full mt-2 rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-800">
        {field.label}
      </label>
      {field.helpText && (
        <p className="text-xs text-gray-500 italic">{field.helpText}</p>
      )}
      {renderField()}
    </div>
  );
}
