import type { FitnessExercise } from './types';

export const ABS_EXERCISES: FitnessExercise[] = [
  {
    id: 'plate-loaded-ab-crunch',
    group: 'abs',
    name: {
      zh: '挂片式坐姿卷腹',
      en: 'Plate-Loaded Seated Ab Crunch',
    },
    primaryMuscle: {
      zh: '腹直肌（上中束主导）',
      en: 'Rectus Abdominis (Upper / Mid)',
    },
    synergists: [
      { zh: '腹斜肌', en: 'Obliques' },
      { zh: '腹横肌', en: 'Transverse Abdominis' },
      { zh: '前锯肌', en: 'Serratus Anterior' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面卷腹', en: 'Side' },
        caption: { zh: '脊柱前屈卷腹与挂片联动 · SIDE VIEW', en: 'SIDE VIEW · SPINAL FLEXION' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面双肘', en: 'Front' },
        caption: { zh: '双肘贴垫与双脚踝滚垫 · FRONT VIEW', en: 'FRONT VIEW · ELBOW & ANKLE PADS' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '脊柱卷曲', en: 'Cue' },
        caption: { zh: '肋骨下卷骨盆锁死 · FLEXION CUE', en: 'CUE · CURL RIBS TO PELVIS' },
      },
    ],
    cues: [
      {
        title: { zh: '支撑位置', en: 'Support points' },
        detail: {
          zh: '双脚踩实踏板，小腿卡在滚垫处，双肘贴住肘垫，双手轻握上方球形握把。',
          en: 'The feet rest on the platform, the rollers secure the shins and the elbows rest on the pads. The hands lightly hold the ball grips.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '呼气与卷腹', en: 'Breathing and curl' },
        detail: {
          zh: '呼气时肋骨下缘向骨盆靠近，腹直肌收缩，上背逐渐卷起。',
          en: 'The lower ribs move toward the pelvis during exhalation as the abdominal muscles contract and the upper back curls.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '卷腹终点', en: 'End of curl' },
        detail: {
          zh: '下巴微收，后侧挂片随卷腹上升，腹部收紧时动作停顿约 1 秒。',
          en: 'The chin stays slightly tucked and the rear plates rise during the curl. The contraction lasts about a second.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '吸气与还原', en: 'Breathing and return' },
        detail: {
          zh: '吸气时躯干缓慢展开，腹部保持张力，挂片平稳下降。',
          en: 'The torso unfolds slowly during inhalation. The abdomen stays engaged as the plates descend smoothly.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'plate-loaded-leg-raise',
    group: 'abs',
    name: {
      zh: '挂片式举腿卷腹',
      en: 'Plate-Loaded Vertical Leg Raise',
    },
    primaryMuscle: {
      zh: '腹直肌（下腹主导）',
      en: 'Rectus Abdominis (Lower)',
    },
    synergists: [
      { zh: '髂腰肌 / 髋屈肌', en: 'Hip Flexors' },
      { zh: '腹外斜肌', en: 'External Obliques' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面卷骨盆', en: 'Side' },
        caption: { zh: '挂片力臂卷腹弧轨 · SIDE VIEW', en: 'SIDE VIEW · PLATE-LOADED LEVER' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面负重', en: 'Front' },
        caption: { zh: '双脚勾杠与中央挂片 · FRONT VIEW', en: 'FRONT VIEW · CENTER PLATE' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '骨盆后倾', en: 'Cue' },
        caption: { zh: '尾骨上卷孤立下腹 · PELVIC TILT', en: 'CUE · POSTERIOR PELVIC TILT' },
      },
    ],
    cues: [
      {
        title: { zh: '背部支撑', en: 'Back support' },
        detail: {
          zh: '后背贴住靠垫，双手握住两侧竖把，双脚勾住中央横杆，挂片居中悬垂。',
          en: 'The back rests on the pad, the hands hold the side grips and the feet hook around the central bar. The plate hangs in the middle.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '骨盆运动', en: 'Pelvic motion' },
        detail: {
          zh: '举腿呼气时骨盆向后倾，尾骨向上卷起，腹部逐渐收紧。',
          en: 'The pelvis tilts back and the tailbone curls upward as the legs rise during exhalation.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '举腿高度', en: 'Raise height' },
        detail: {
          zh: '双膝平稳抬至略高于髋部的位置，随后短暂停顿。',
          en: 'The knees rise smoothly to just above hip height and pause briefly.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '下放控制', en: 'Descent' },
        detail: {
          zh: '双腿缓慢下放，腹部保持张力，双腿在底部平稳换向。',
          en: 'The legs descend slowly with the abdomen engaged and change direction smoothly at the bottom.',
        },
        viewId: 'side',
      },
    ],
  },
];
