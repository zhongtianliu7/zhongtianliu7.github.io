import type { FitnessExercise } from './types';

export const ARM_EXERCISES: FitnessExercise[] = [
  {
    id: 'seated-machine-arm-curl',
    group: 'arms',
    name: {
      zh: '坐姿器械二头弯举',
      en: 'Seated Machine Arm Curl',
    },
    primaryMuscle: {
      zh: '肱二头肌',
      en: 'Biceps Brachii',
    },
    synergists: [
      { zh: '肱肌', en: 'Brachialis' },
      { zh: '肱桡肌', en: 'Brachioradialis' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面弧轨', en: 'Side' },
        caption: { zh: '牧师垫与转轴对齐 · SIDE VIEW', en: 'SIDE VIEW · ELBOW PIVOT' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面弯举', en: 'Front' },
        caption: { zh: '贴垫反握弯举 · FRONT VIEW', en: 'FRONT VIEW · ARM CURL' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '反握特写', en: 'Grip' },
        caption: { zh: '活动弯把反握 · SUPINATED GRIP', en: 'GRIP · SWIVEL HANDLES' },
      },
    ],
    cues: [
      {
        title: { zh: '肘轴位置', en: 'Pivot alignment' },
        detail: {
          zh: '腋下靠近斜垫上缘，上臂后侧贴垫，双肘与器械转轴对齐。',
          en: 'The armpits sit near the upper edge of the pad. The upper arms rest on the pad and the elbows align with the pivot.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '反手握位', en: 'Underhand grip' },
        detail: {
          zh: '双手掌心朝上握住活动弯把，手腕与前臂保持一条直线。',
          en: 'The palms face up on the curved handle with the wrists aligned with the forearms.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '弯举轨迹', en: 'Curl path' },
        detail: {
          zh: '上臂稳定贴垫，双肘弯曲带动握把上升，肱二头肌在顶端短暂收紧。',
          en: 'The upper arms stay on the pad as the elbows bend and lift the handle. The biceps contract briefly at the top.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '握把缓慢下降，肱二头肌逐渐伸展，双肘在底部保留微屈。',
          en: 'The handle lowers slowly as the biceps lengthen. The elbows stay slightly bent at the bottom.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'cable-triceps-pushdown',
    group: 'arms',
    name: {
      zh: '直杆绳索下压',
      en: 'Straight-Bar Triceps Pushdown',
    },
    primaryMuscle: {
      zh: '肱三头肌',
      en: 'Triceps Brachii',
    },
    synergists: [
      { zh: '肘肌', en: 'Anconeus' },
      { zh: '核心稳定肌群', en: 'Core Stabilizers' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面锁肘', en: 'Side' },
        caption: { zh: '大臂贴肋与伸肘锁死 · SIDE VIEW', en: 'SIDE VIEW · PINNED ELBOWS' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面贴肋', en: 'Front' },
        caption: { zh: '双肘贴紧体侧防外展 · FRONT VIEW', en: 'FRONT VIEW · TUCKED ELBOWS' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '正手掌压', en: 'Grip' },
        caption: { zh: '正手与肩同宽掌根下压 · GRIP DETAIL', en: 'GRIP · OVERHAND PALM PRESS' },
      },
    ],
    cues: [
      {
        title: { zh: '站姿与滑轮', en: 'Stance and pulley' },
        detail: {
          zh: '滑轮位于高处，身体面向龙门架，膝盖微屈，躯干前倾约 10°–15°。',
          en: 'The body faces the high pulley with knees slightly bent and torso inclined forward about 10°–15°.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '上臂位置', en: 'Upper arm position' },
        detail: {
          zh: '上臂贴近身体两侧，肘部位置稳定，前臂绕肘关节转动。',
          en: 'The upper arms stay close to the sides while the forearms rotate around steady elbows.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '正手下压', en: 'Overhand press' },
        detail: {
          zh: '双手以肩宽正握直杆，手腕保持中立，双肘伸展带动直杆下移。',
          en: 'The hands hold the bar overhand at shoulder width with neutral wrists. Elbow extension moves the bar downward.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '低位停顿', en: 'Bottom pause' },
        detail: {
          zh: '直杆在大腿前停顿约 1 秒，随后缓慢上移至肘角略大于 90°。',
          en: 'The bar pauses in front of the thighs for about a second before rising slowly to an elbow angle just over 90°.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'lying-ez-bar-triceps-extension',
    group: 'arms',
    name: {
      zh: '仰卧曲杆臂屈伸',
      en: 'Lying EZ-Bar Triceps Extension',
    },
    primaryMuscle: { zh: '肱三头肌', en: 'Triceps Brachii' },
    synergists: [
      { zh: '肘肌', en: 'Anconeus' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面屈伸', en: 'Side' },
        caption: { zh: '大臂稳定，绕肘屈伸 · SIDE', en: 'SIDE · ELBOW EXTENSION' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍肘距', en: 'Top' },
        caption: { zh: '窄握曲杆，双肘自然朝前 · TOP', en: 'TOP · NARROW EZ GRIP' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '第一人称握法', en: 'Grip' },
        caption: { zh: '躺姿向上看握把 · GRIP', en: 'GRIP · LYING FIRST-PERSON' },
      },
    ],
    cues: [
      {
        title: { zh: '仰卧姿势', en: 'Bench position' },
        detail: {
          zh: '头部、上背和臀部贴稳平凳，双脚踩实地面，曲杆起始位置在肩部上方。',
          en: 'The head, upper back and hips rest on the bench with the feet planted. The bar starts above the shoulders.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '曲杆握法', en: 'Closed grip' },
        detail: {
          zh: '双手窄握曲杆内侧斜段，四指和拇指环住杆身，手腕与前臂自然对齐。',
          en: 'The hands take a narrow grip on the inner bends. Fingers and thumbs wrap around the bar with wrists aligned over the forearms.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '屈肘轨迹', en: 'Elbow flexion' },
        detail: {
          zh: '上臂相对稳定，双肘朝前弯曲，曲杆缓慢降至额头上方，与头部保持安全间距。',
          en: 'The upper arms stay steady as the elbows bend. The bar descends slowly above the forehead with a safe gap from the head.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '伸肘轨迹', en: 'Elbow extension' },
        detail: {
          zh: '双肘平稳伸展，曲杆回到肩部上方，肩部和躯干始终保持稳定。',
          en: 'The elbows extend smoothly and the bar returns above the shoulders while the shoulders and torso stay steady.',
        },
        viewId: 'side',
      },
    ],
  },
];
