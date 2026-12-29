import type { LocalizedText } from '../../i18n/types';

export type MuscleGroupId = 'chest' | 'back' | 'shoulders' | 'arms' | 'abs' | 'legs';

export type ExerciseAnimationId =
  | 'plate-loaded-lying-chest-press'
  | 'seated-chest-press'
  | 'seated-plate-chest-press'
  | 'barbell-bench-press'
  | 'wide-grip-lat-pulldown'
  | 'seated-cable-row'
  | 'plate-loaded-lat-pulldown'
  | 'chest-supported-high-row'
  | 'close-grip-lat-pulldown'
  | 'underhand-machine-row'
  | 'single-arm-cable-pulldown'
  | 'dumbbell-lateral-raise'
  | 'smith-shoulder-press'
  | 'ez-bar-upright-row'
  | 'standing-machine-lateral-raise'
  | 'tbar-wide-row'
  | 'selectorized-shoulder-press'
  | 'cable-rear-delt-row'
  | 'seated-machine-arm-curl'
  | 'straight-arm-cable-pulldown'
  | 'reverse-pec-deck-fly'
  | 'single-arm-cable-rear-delt'
  | 'incline-dumbbell-bench-press'
  | 'weighted-chest-dip'
  | 'single-arm-underhand-cable-raise'
  | 'plate-loaded-leg-raise'
  | 'seated-leg-extension'
  | 'barbell-back-squat'
  | 'reverse-hack-squat'
  | 'machine-glute-kickback'
  | 'pendulum-machine-squat'
  | 'hoist-rocit-pec-fly'
  | 'newtech-wide-chest-press'
  | 'cable-triceps-pushdown'
  | 'medium-neutral-lat-pulldown'
  | 'close-underhand-lat-pulldown'
  | 'unilateral-plate-pulldown'
  | 'plate-loaded-ab-crunch'
  | 'seated-leg-press'
  | 'seated-calf-raise'
  | 'cambered-bar-seal-row'
  | 'suspended-plate-low-row'
  | 'plate-loaded-back-extension'
  | 'machine-split-squat'
  | 'lying-leg-curl'
  | 'high-to-low-cable-fly'
  | 'single-arm-plate-row'
  | 'lying-ez-bar-triceps-extension';

export type ExerciseViewId = 'side' | 'top' | 'head' | 'front' | 'rear' | 'grip';

export interface MuscleGroupMeta {
  id: MuscleGroupId;
  code: string;
  label: LocalizedText;
}

export interface ExerciseViewMeta {
  id: ExerciseViewId;
  shortLabel: LocalizedText;
  caption: LocalizedText;
}

export interface ExerciseCue {
  title: LocalizedText;
  detail: LocalizedText;
  viewId: ExerciseViewId;
}

export interface FitnessExercise {
  id: ExerciseAnimationId;
  group: MuscleGroupId;
  name: LocalizedText;
  primaryMuscle: LocalizedText;
  synergists: LocalizedText[];
  views: ExerciseViewMeta[];
  cues: ExerciseCue[];
}
