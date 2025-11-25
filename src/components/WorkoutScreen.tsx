import { WorkoutPlan, FocusArea, Difficulty, getFocusDisplayName, getDifficultyDisplayName } from '../utils/workoutGenerator';
import { Clock, Flame, Wind, ArrowLeft, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface WorkoutScreenProps {
  workout: WorkoutPlan;
  focus: FocusArea;
  difficulty: Difficulty;
  onGenerateAnother: () => void;
}

const focusImages: Record<FocusArea, string> = {
  'upper-body': 'https://images.unsplash.com/photo-1514512364185-4c2b0985be01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cHBlciUyMGJvZHklMjBleGVyY2lzZXxlbnwxfHx8fDE3NjQwNzcxODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'lower-body': 'https://images.unsplash.com/photo-1434682772747-f16d3ea162c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWclMjB3b3Jrb3V0JTIwdHJhaW5pbmd8ZW58MXx8fHwxNzY0MDc3MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'core': 'https://images.unsplash.com/photo-1593308610775-48f0102f1722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JlJTIwYWJzJTIwd29ya291dHxlbnwxfHx8fDE3NjQwNzEzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'full-body': 'https://images.unsplash.com/photo-1758875569243-47fe02e1ba04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdWxsJTIwYm9keSUyMGV4ZXJjaXNlfGVufDF8fHx8MTc2NDA3NzE4OHww&ixlib=rb-4.1.0&q=80&w=1080',
};

export function WorkoutScreen({ workout, focus, difficulty, onGenerateAnother }: WorkoutScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Hero Image */}
        <div className="mb-8 rounded-2xl overflow-hidden shadow-xl">
          <ImageWithFallback 
            src={focusImages[focus]} 
            alt={`${getFocusDisplayName(focus)} workout`}
            className="w-full h-64 object-cover"
          />
        </div>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 bg-teal-100 rounded-lg flex-shrink-0">
              <Sparkles className="w-6 h-6 text-teal-600" />
            </div>
            <div className="flex-1">
              <h1 className="text-gray-900 mb-2">Your Personalized Workout</h1>
              <p className="text-gray-600 mb-4">
                Here's your AI-generated workout plan — 20 minutes, no equipment needed. Complete at your own pace and stay hydrated!
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500 text-white rounded-full shadow-md">
                  <Flame className="w-4 h-4" />
                  {getFocusDisplayName(focus)}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-full shadow-md">
                  <Clock className="w-4 h-4" />
                  {getDifficultyDisplayName(difficulty)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Warm-up Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-orange-100 rounded-xl">
              <Wind className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Warm-up</h2>
              <p className="text-gray-500">2 minutes • Prepare your body</p>
            </div>
          </div>
          <div className="space-y-4">
            {workout.warmup.map((exercise, index) => (
              <div key={index}>
                <div className="flex items-center justify-between p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <span className="text-gray-900">{exercise.name}</span>
                  <span className="text-gray-600 ml-4 flex-shrink-0">{exercise.duration || exercise.reps}</span>
                </div>
                {index < workout.warmup.length - 1 && (
                  <div className="h-px bg-gray-200 my-4 mx-5"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Circuit Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-teal-100 rounded-xl">
              <Flame className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Main Circuit</h2>
              <p className="text-gray-500">15 minutes • Repeat 2-3 rounds</p>
            </div>
          </div>
          <div className="space-y-4">
            {workout.main.map((exercise, index) => (
              <div key={index}>
                <div className="flex items-center justify-between p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-teal-500 text-white rounded-full flex-shrink-0 shadow-md">
                      {index + 1}
                    </div>
                    <span className="text-gray-900">{exercise.name}</span>
                  </div>
                  <span className="text-gray-600 flex-shrink-0 ml-4">{exercise.duration || exercise.reps}</span>
                </div>
                {index < workout.main.length - 1 && (
                  <div className="h-px bg-gray-200 my-4 mx-5"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Cool-down Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Wind className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Cool-down</h2>
              <p className="text-gray-500">3 minutes • Stretch and recover</p>
            </div>
          </div>
          <div className="space-y-4">
            {workout.cooldown.map((exercise, index) => (
              <div key={index}>
                <div className="flex items-center justify-between p-5 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <span className="text-gray-900">{exercise.name}</span>
                  <span className="text-gray-600 ml-4 flex-shrink-0">{exercise.duration || exercise.reps}</span>
                </div>
                {index < workout.cooldown.length - 1 && (
                  <div className="h-px bg-gray-200 my-4 mx-5"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onGenerateAnother}
            className="flex-1 py-5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:from-teal-600 hover:to-teal-700 shadow-lg hover:shadow-2xl transition-all duration-200 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]"
          >
            <ArrowLeft className="w-5 h-5" />
            Generate Another Workout
          </button>
        </div>
      </div>
    </div>
  );
}