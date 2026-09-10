import { ChartBarIcon } from '@heroicons/react/24/solid';

export default function FinSphereLogo({ className = '' }) {
  return (
    <div className={`flex flex-row items-center gap-2 leading-none ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-600 text-white">
        <ChartBarIcon className="h-5 w-5" />
      </span>
      <p className="text-lg font-semibold">FinSphere</p>
    </div>
  );
}