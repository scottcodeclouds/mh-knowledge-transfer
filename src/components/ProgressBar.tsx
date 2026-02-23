'use client';

interface ProgressBarProps {
  filled: number;
  total: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProgressBar({ filled, total, label, size = 'md' }: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((filled / total) * 100) : 0;

  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  }[size];

  const colorClass = percentage === 100
    ? 'bg-green-500'
    : percentage > 50
    ? 'bg-blue-500'
    : percentage > 0
    ? 'bg-amber-500'
    : 'bg-gray-300';

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-gray-600 truncate">{label}</span>
          <span className="text-xs text-gray-500 ml-2 shrink-0">
            {filled}/{total}
          </span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${heightClass}`}>
        <div
          className={`${colorClass} ${heightClass} rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {size === 'lg' && (
        <div className="text-center mt-1">
          <span className="text-sm font-medium text-gray-700">{percentage}%</span>
        </div>
      )}
    </div>
  );
}
