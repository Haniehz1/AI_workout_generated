import { FocusArea, Difficulty } from '../utils/workoutGenerator';
import { FocusCard } from './FocusCard';
import { DifficultySelector } from './DifficultySelector';

interface InputScreenProps {
  selectedFocus: FocusArea | null;
  selectedDifficulty: Difficulty | null;
  onFocusChange: (focus: FocusArea) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onGenerate: () => void;
}

const focusAreas: FocusArea[] = ['upper-body', 'lower-body', 'core', 'full-body'];

export function InputScreen({
  selectedFocus,
  selectedDifficulty,
  onFocusChange,
  onDifficultyChange,
  onGenerate,
}: InputScreenProps) {
  const canGenerate = selectedFocus && selectedDifficulty;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4 text-gray-900">Your 20-Minute Workout, Zero Equipment</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select your focus area and difficulty level to generate a personalized workout plan designed for anywhere, anytime training.
          </p>
        </div>

        {/* Focus Area Cards */}
        <div className="mb-10">
          <label className="block mb-4 text-gray-900">Focus Area</label>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {focusAreas.map((focus) => (
              <FocusCard
                key={focus}
                type={focus}
                selected={selectedFocus === focus}
                onClick={() => onFocusChange(focus)}
              />
            ))}
          </div>
        </div>

        {/* Difficulty Selector */}
        <div className="mb-10">
          <label className="block mb-4 text-gray-900">Difficulty</label>
          <DifficultySelector
            selected={selectedDifficulty}
            onChange={onDifficultyChange}
          />
        </div>

        {/* Generate Button */}
        <button
          onClick={onGenerate}
          disabled={!canGenerate}
          className={`
            w-full py-5 rounded-xl transition-all duration-200 shadow-lg
            ${canGenerate
              ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white hover:from-teal-600 hover:to-teal-700 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
            }
          `}
        >
          Generate Workout
        </button>
      </div>
    </div>
  );
}