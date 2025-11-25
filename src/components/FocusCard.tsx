import { FocusArea } from '../utils/workoutGenerator';
import { Dumbbell, Footprints, Zap, Activity } from 'lucide-react';

interface FocusCardProps {
  type: FocusArea;
  selected: boolean;
  onClick: () => void;
}

const focusConfig = {
  'upper-body': {
    label: 'Upper Body',
    icon: Dumbbell,
    description: 'Arms, chest, shoulders',
  },
  'lower-body': {
    label: 'Lower Body',
    icon: Footprints,
    description: 'Legs, glutes, calves',
  },
  'core': {
    label: 'Core',
    icon: Zap,
    description: 'Abs, obliques, back',
  },
  'full-body': {
    label: 'Full Body',
    icon: Activity,
    description: 'Complete workout',
  },
};

export function FocusCard({ type, selected, onClick }: FocusCardProps) {
  const config = focusConfig[type];
  const Icon = config.icon;

  return (
    <button
      onClick={onClick}
      className={`
        group relative w-full p-6 rounded-xl transition-all duration-200
        ${selected 
          ? 'border-[3px] border-teal-500 bg-teal-50 shadow-xl shadow-teal-100 ring-2 ring-teal-200' 
          : 'border-2 border-gray-200 bg-white hover:border-teal-300 hover:shadow-lg hover:border-[2.5px]'
        }
      `}
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className={`
          p-3 rounded-full transition-all duration-200
          ${selected ? 'bg-teal-500 text-white scale-110' : 'bg-gray-100 text-gray-600 group-hover:bg-teal-100 group-hover:text-teal-600'}
        `}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className={`transition-all duration-200 ${selected ? 'text-teal-900' : 'text-gray-900'}`}>
            {config.label}
          </h3>
          <p className={`mt-1 transition-colors duration-200 ${selected ? 'text-teal-700' : 'text-gray-500'}`}>
            {config.description}
          </p>
        </div>
      </div>
      {selected && (
        <div className="absolute -top-2 -right-2 w-7 h-7 bg-teal-500 rounded-full flex items-center justify-center shadow-lg">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  );
}