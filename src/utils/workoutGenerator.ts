export type FocusArea = 'upper-body' | 'lower-body' | 'core' | 'full-body';
export type Difficulty = 'easy' | 'intermediate' | 'hard';

export interface Exercise {
  name: string;
  duration?: string;
  reps?: string;
}

export interface WorkoutPlan {
  warmup: Exercise[];
  main: Exercise[];
  cooldown: Exercise[];
}

const workoutDatabase = {
  warmup: {
    'upper-body': [
      { name: 'Arm Circles', duration: '30 sec' },
      { name: 'Shoulder Rolls', duration: '30 sec' },
      { name: 'Torso Twists', duration: '30 sec' },
      { name: 'Wrist Rotations', duration: '30 sec' },
    ],
    'lower-body': [
      { name: 'Leg Swings', duration: '30 sec' },
      { name: 'Hip Circles', duration: '30 sec' },
      { name: 'Ankle Rolls', duration: '30 sec' },
      { name: 'Walking in Place', duration: '30 sec' },
    ],
    'core': [
      { name: 'Standing Twists', duration: '30 sec' },
      { name: 'Side Bends', duration: '30 sec' },
      { name: 'Hip Circles', duration: '30 sec' },
      { name: 'Cat-Cow Stretch', duration: '30 sec' },
    ],
    'full-body': [
      { name: 'Jumping Jacks', duration: '45 sec' },
      { name: 'Arm Circles', duration: '30 sec' },
      { name: 'Hip Circles', duration: '45 sec' },
    ],
  },
  main: {
    'upper-body': {
      easy: [
        { name: 'Wall Push-Ups', reps: '10 reps' },
        { name: 'Arm Raises', reps: '12 reps' },
        { name: 'Shoulder Taps', reps: '16 reps' },
        { name: 'Tricep Dips (on chair)', reps: '8 reps' },
        { name: 'Plank Hold', duration: '20 sec' },
      ],
      intermediate: [
        { name: 'Push-Ups', reps: '12 reps' },
        { name: 'Diamond Push-Ups', reps: '8 reps' },
        { name: 'Pike Push-Ups', reps: '10 reps' },
        { name: 'Tricep Dips', reps: '12 reps' },
        { name: 'Plank to Down Dog', reps: '10 reps' },
        { name: 'Superman Hold', duration: '30 sec' },
      ],
      hard: [
        { name: 'Archer Push-Ups', reps: '10 reps each side' },
        { name: 'Decline Push-Ups', reps: '15 reps' },
        { name: 'Pseudo Planche Push-Ups', reps: '8 reps' },
        { name: 'Pike Push-Ups', reps: '15 reps' },
        { name: 'Plank with Shoulder Taps', reps: '20 reps' },
        { name: 'Burpees', reps: '12 reps' },
      ],
    },
    'lower-body': {
      easy: [
        { name: 'Bodyweight Squats', reps: '15 reps' },
        { name: 'Reverse Lunges', reps: '10 reps each leg' },
        { name: 'Glute Bridges', reps: '12 reps' },
        { name: 'Standing Calf Raises', reps: '15 reps' },
        { name: 'Wall Sit', duration: '20 sec' },
      ],
      intermediate: [
        { name: 'Jump Squats', reps: '12 reps' },
        { name: 'Walking Lunges', reps: '20 total reps' },
        { name: 'Single-Leg Glute Bridge', reps: '10 reps each leg' },
        { name: 'Lateral Lunges', reps: '12 reps each side' },
        { name: 'Wall Sit', duration: '45 sec' },
        { name: 'High Knees', duration: '30 sec' },
      ],
      hard: [
        { name: 'Pistol Squats (assisted)', reps: '8 reps each leg' },
        { name: 'Bulgarian Split Squats', reps: '12 reps each leg' },
        { name: 'Jump Lunges', reps: '20 total reps' },
        { name: 'Single-Leg Deadlifts', reps: '12 reps each leg' },
        { name: 'Squat Pulses', reps: '20 reps' },
        { name: 'Burpees with Tuck Jump', reps: '10 reps' },
      ],
    },
    'core': {
      easy: [
        { name: 'Crunches', reps: '15 reps' },
        { name: 'Dead Bug', reps: '10 reps each side' },
        { name: 'Bird Dog', reps: '10 reps each side' },
        { name: 'Plank Hold', duration: '30 sec' },
        { name: 'Knee to Elbow', reps: '12 reps each side' },
      ],
      intermediate: [
        { name: 'Bicycle Crunches', reps: '20 reps' },
        { name: 'Russian Twists', reps: '30 total reps' },
        { name: 'Plank with Hip Dips', reps: '16 reps' },
        { name: 'Mountain Climbers', duration: '30 sec' },
        { name: 'Leg Raises', reps: '12 reps' },
        { name: 'Side Plank', duration: '30 sec each side' },
      ],
      hard: [
        { name: 'V-Ups', reps: '15 reps' },
        { name: 'Hollow Body Hold', duration: '30 sec' },
        { name: 'Plank to Pike', reps: '12 reps' },
        { name: 'Dragon Flag Progressions', reps: '8 reps' },
        { name: 'Flutter Kicks', duration: '45 sec' },
        { name: 'Windshield Wipers', reps: '10 reps each side' },
      ],
    },
    'full-body': {
      easy: [
        { name: 'Squats to Overhead Reach', reps: '12 reps' },
        { name: 'Modified Burpees', reps: '8 reps' },
        { name: 'Plank Hold', duration: '20 sec' },
        { name: 'Lunges with Twist', reps: '10 reps each side' },
        { name: 'Superman', reps: '10 reps' },
      ],
      intermediate: [
        { name: 'Burpees', reps: '12 reps' },
        { name: 'Mountain Climbers', duration: '40 sec' },
        { name: 'Jump Squats', reps: '15 reps' },
        { name: 'Push-Up to T-Pose', reps: '10 reps' },
        { name: 'Plank Jacks', reps: '20 reps' },
        { name: 'High Knees', duration: '30 sec' },
      ],
      hard: [
        { name: 'Burpee to Tuck Jump', reps: '15 reps' },
        { name: 'One-Arm Push-Ups (assisted)', reps: '8 reps each side' },
        { name: 'Jump Lunges', reps: '20 total reps' },
        { name: 'Plank to Pike Jump', reps: '15 reps' },
        { name: 'Bear Crawls', duration: '45 sec' },
        { name: 'Sprawls', reps: '15 reps' },
      ],
    },
  },
  cooldown: {
    'upper-body': [
      { name: 'Chest Stretch', duration: '45 sec' },
      { name: 'Tricep Stretch', duration: '30 sec each arm' },
      { name: 'Shoulder Stretch', duration: '30 sec each side' },
    ],
    'lower-body': [
      { name: 'Quad Stretch', duration: '30 sec each leg' },
      { name: 'Hamstring Stretch', duration: '45 sec' },
      { name: 'Calf Stretch', duration: '30 sec each leg' },
    ],
    'core': [
      { name: 'Child\'s Pose', duration: '45 sec' },
      { name: 'Cobra Stretch', duration: '30 sec' },
      { name: 'Seated Spinal Twist', duration: '30 sec each side' },
    ],
    'full-body': [
      { name: 'Forward Fold', duration: '45 sec' },
      { name: 'Quad Stretch', duration: '30 sec each leg' },
      { name: 'Chest and Shoulder Stretch', duration: '45 sec' },
    ],
  },
};

export function generateWorkout(focus: FocusArea, difficulty: Difficulty): WorkoutPlan {
  return {
    warmup: workoutDatabase.warmup[focus],
    main: workoutDatabase.main[focus][difficulty],
    cooldown: workoutDatabase.cooldown[focus],
  };
}

export function getFocusDisplayName(focus: FocusArea): string {
  const names: Record<FocusArea, string> = {
    'upper-body': 'Upper Body',
    'lower-body': 'Lower Body',
    'core': 'Core',
    'full-body': 'Full Body',
  };
  return names[focus];
}

export function getDifficultyDisplayName(difficulty: Difficulty): string {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
}
