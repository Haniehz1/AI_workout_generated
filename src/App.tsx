import { useState } from 'react';
import { InputScreen } from './components/InputScreen';
import { WorkoutScreen } from './components/WorkoutScreen';
import { FocusArea, Difficulty, WorkoutPlan, generateWorkout } from './utils/workoutGenerator';

export default function App() {
  const [screen, setScreen] = useState<'input' | 'workout'>('input');
  const [selectedFocus, setSelectedFocus] = useState<FocusArea | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [currentWorkout, setCurrentWorkout] = useState<WorkoutPlan | null>(null);

  const handleGenerate = () => {
    if (selectedFocus && selectedDifficulty) {
      const workout = generateWorkout(selectedFocus, selectedDifficulty);
      setCurrentWorkout(workout);
      setScreen('workout');
    }
  };

  const handleGenerateAnother = () => {
    setScreen('input');
    setCurrentWorkout(null);
  };

  return (
    <>
      {screen === 'input' ? (
        <InputScreen
          selectedFocus={selectedFocus}
          selectedDifficulty={selectedDifficulty}
          onFocusChange={setSelectedFocus}
          onDifficultyChange={setSelectedDifficulty}
          onGenerate={handleGenerate}
        />
      ) : (
        currentWorkout && selectedFocus && selectedDifficulty && (
          <WorkoutScreen
            workout={currentWorkout}
            focus={selectedFocus}
            difficulty={selectedDifficulty}
            onGenerateAnother={handleGenerateAnother}
          />
        )
      )}
    </>
  );
}
