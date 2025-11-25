import { Difficulty } from '../utils/workoutGenerator';

interface DifficultySelectorProps {
  selected: Difficulty | null;
  onChange: (difficulty: Difficulty) => void;
}

const difficulties: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'hard', label: 'Hard' },
];

export function DifficultySelector({ selected, onChange }: DifficultySelectorProps) {
  return (
    <div className="flex gap-3">
      {difficulties.map((difficulty) => (
        <button
          key={difficulty.value}
          onClick={() => onChange(difficulty.value)}
          className={`
            flex-1 px-6 py-4 rounded-full transition-all duration-200
            ${selected === difficulty.value
              ? 'bg-teal-500 text-white shadow-xl shadow-teal-200 scale-105 ring-2 ring-teal-300'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md border-2 border-gray-200 hover:border-gray-300'
            }
          `}
        >
          {difficulty.label}
        </button>
      ))}
    </div>
  );
}