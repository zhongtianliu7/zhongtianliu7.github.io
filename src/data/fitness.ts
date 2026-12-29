import { ABS_EXERCISES } from './fitness/abs';
import { ARM_EXERCISES } from './fitness/arms';
import { BACK_EXERCISES } from './fitness/back';
import { CHEST_EXERCISES } from './fitness/chest';
import { LEG_EXERCISES } from './fitness/legs';
import { SHOULDER_EXERCISES } from './fitness/shoulders';
import type { FitnessExercise, MuscleGroupMeta } from './fitness/types';

export type {
  ExerciseAnimationId,
  ExerciseCue,
  ExerciseViewId,
  ExerciseViewMeta,
  FitnessExercise,
  MuscleGroupId,
  MuscleGroupMeta,
} from './fitness/types';

export {
  ABS_EXERCISES,
  ARM_EXERCISES,
  BACK_EXERCISES,
  CHEST_EXERCISES,
  LEG_EXERCISES,
  SHOULDER_EXERCISES,
};

export const PULLDOWN_ARM = {
  label: { zh: '发力侧', en: 'Working arm' },
  left: { zh: '左臂', en: 'Left' },
  right: { zh: '右臂', en: 'Right' },
};

export const MUSCLE_GROUPS: MuscleGroupMeta[] = [
  { id: 'chest', code: 'CHEST', label: { zh: '胸', en: 'Chest' } },
  { id: 'back', code: 'BACK', label: { zh: '背', en: 'Back' } },
  { id: 'shoulders', code: 'SHOULDERS', label: { zh: '肩', en: 'Shoulders' } },
  { id: 'arms', code: 'ARMS', label: { zh: '手臂', en: 'Arms' } },
  { id: 'abs', code: 'ABS', label: { zh: '腹部', en: 'Abs' } },
  { id: 'legs', code: 'LEGS', label: { zh: '腿', en: 'Legs' } },
];

export const FITNESS_EXERCISES: FitnessExercise[] = [
  ...CHEST_EXERCISES,
  ...BACK_EXERCISES,
  ...SHOULDER_EXERCISES,
  ...ARM_EXERCISES,
  ...ABS_EXERCISES,
  ...LEG_EXERCISES,
];
