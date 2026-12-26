import type { LocalizedText } from '../i18n/types';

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

export const PULLDOWN_ARM = {
  label: { zh: '发力侧', en: 'Working arm' },
  left: { zh: '左臂', en: 'Left' },
  right: { zh: '右臂', en: 'Right' },
};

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

export const MUSCLE_GROUPS: MuscleGroupMeta[] = [
  { id: 'chest', code: 'CHEST', label: { zh: '胸', en: 'Chest' } },
  { id: 'back', code: 'BACK', label: { zh: '背', en: 'Back' } },
  { id: 'shoulders', code: 'SHOULDERS', label: { zh: '肩', en: 'Shoulders' } },
  { id: 'arms', code: 'ARMS', label: { zh: '手臂', en: 'Arms' } },
  { id: 'abs', code: 'ABS', label: { zh: '腹部', en: 'Abs' } },
  { id: 'legs', code: 'LEGS', label: { zh: '腿', en: 'Legs' } },
];

export const FITNESS_EXERCISES: FitnessExercise[] = [
  {
    id: 'plate-loaded-lying-chest-press',
    group: 'chest',
    name: {
      zh: '仰卧分动挂片推胸',
      en: 'Plate-Loaded Lying Chest Press',
    },
    primaryMuscle: {
      zh: '胸大肌（中下束主导）',
      en: 'Pectoralis Major (Mid / Lower)',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '肱三头肌', en: 'Triceps Brachii' },
    ],
    views: [
      {
        id: 'top',
        shortLabel: { zh: '俯拍聚拢', en: 'Top' },
        caption: { zh: '俯拍向心聚拢 · TOP VIEW', en: 'TOP VIEW · CONVERGING ARC' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面弧轨', en: 'Side' },
        caption: { zh: '屈膝固定与推举弧线 · SIDE VIEW', en: 'SIDE VIEW · LEG LOCK & PRESS ARC' },
      },
      {
        id: 'head',
        shortLabel: { zh: '正面聚拢', en: 'Front' },
        caption: { zh: '正面内收轨迹 · FRONT VIEW', en: 'FRONT VIEW · INWARD SQUEEZE' },
      },
    ],
    cues: [
      {
        title: { zh: '屈膝固定', en: 'Secure the Legs' },
        detail: {
          zh: '背部贴垫，膝弯搭在宽垫边缘，左右小腿分别勾在滚垫后方。推起和回落时双腿保持固定。',
          en: 'Keep your back on the pad. Bend your knees over the wide cushion and tuck each shin behind its roller. Hold this position throughout the press.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '独立握持', en: 'Iso-Lateral Grip' },
        detail: {
          zh: '双手对称抓握两侧独立水平把手，避免单侧代偿，保持左右发力均衡。',
          en: 'Grip both independent horizontal handles evenly so each side drives with balanced force.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '肘角控放', en: 'Controlled Stretch' },
        detail: {
          zh: '沿机械弧轨控速下放至胸侧充分拉长，双肘微内收（约 45°–60°）不耸肩。',
          en: 'Lower with control along the machine arc, tucking elbows 45°–60° for a deep chest stretch.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '向心聚拢', en: 'Converging Squeeze' },
        detail: {
          zh: '顺着分动双臂向上推起并向中线自然聚拢，顶峰短暂停顿挤压胸大肌。',
          en: 'Press smoothly up and inward along the converging path, squeezing the pecs at peak lockout.',
        },
        viewId: 'head',
      },
    ],
  },
  {
    id: 'seated-chest-press',
    group: 'chest',
    name: {
      zh: '坐姿插销聚拢推胸',
      en: 'Seated Converging Chest Press',
    },
    primaryMuscle: {
      zh: '胸大肌（中束主导）',
      en: 'Pectoralis Major (Mid)',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '肱三头肌', en: 'Triceps Brachii' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面推轨', en: 'Side' },
        caption: { zh: '侧面水平弧轨 · SIDE VIEW', en: 'SIDE VIEW · HORIZONTAL ARC' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍聚拢', en: 'Top' },
        caption: { zh: '俯拍向心聚拢 · TOP VIEW', en: 'TOP VIEW · CONVERGING PATH' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面双握', en: 'Front' },
        caption: { zh: '正面器械视角 · FRONT VIEW', en: 'FRONT VIEW · DUAL GRIP' },
      },
    ],
    cues: [
      {
        title: { zh: '调座助启', en: 'Seat & Assist Pedal' },
        detail: {
          zh: '调好座高使把手平齐中下胸，先踩下方助力踏板送出推臂再稳妥接手。',
          en: 'Set seat height so handles align with mid-lower chest, and use the foot pedal to start.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '沉肩贴背', en: 'Pinned Back & Shoulders' },
        detail: {
          zh: '上背与臀部全程紧贴竖直靠垫，主动沉肩挺胸，推起时不耸肩前引。',
          en: 'Keep upper back and glutes pressed into the pad with shoulders down throughout.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肘腕对齐', en: 'Elbow & Wrist Alignment' },
        detail: {
          zh: '双肘微低于肩（内收约 45°–60°），小臂顺推轨发力，避免手腕后折。',
          en: 'Keep elbows slightly below shoulder level (45°–60° tuck) with wrists stacked straight.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '前推聚拢', en: 'Forward Converging Squeeze' },
        detail: {
          zh: '顺独立分动弧线向前推出并向中线收拢，顶峰停顿挤压中胸，还原控速。',
          en: 'Drive forward along the converging arc, squeeze the center chest briefly, and return slowly.',
        },
        viewId: 'top',
      },
    ],
  },
  {
    id: 'seated-plate-chest-press',
    group: 'chest',
    name: {
      zh: '坐姿挂片平推胸',
      en: 'Plate-Loaded Seated Chest Press',
    },
    primaryMuscle: {
      zh: '胸大肌（中束主导）',
      en: 'Pectoralis Major (Mid)',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '肱三头肌', en: 'Triceps Brachii' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面平推', en: 'Front' },
        caption: { zh: '正面拱架平推 · FRONT VIEW', en: 'FRONT VIEW · CONVERGING FLAT' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面平推', en: 'Side' },
        caption: { zh: '侧面水平平推 · SIDE VIEW', en: 'SIDE VIEW · FLAT PRESS ARC' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍聚拢', en: 'Top' },
        caption: { zh: '俯拍肘角聚拢 · TOP VIEW', en: 'TOP VIEW · CONVERGING SQUEEZE' },
      },
    ],
    cues: [
      {
        title: { zh: '座高稳脚', en: 'Seat & Foot Brace' },
        detail: {
          zh: '调好座椅高度（1–6 档）使把手平齐中胸，双脚稳踩前方宽踏板，腰背贴紧靠垫。',
          en: 'Adjust seat height (1–6) so handles align with mid-chest, brace feet wide on the platform.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '沉肩防耸', en: 'Depress Shoulders' },
        detail: {
          zh: '推出前先主动压低肩膀并收紧肩胛骨，保持挺胸姿态，避免借力耸肩或圆肩前探。',
          en: 'Depress and retract scapulae before pressing; keep chest proud without shrugging forward.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '水平前推', en: 'Nearly-Flat Press Path' },
        detail: {
          zh: '顺着弧形挂片推臂几乎水平向前推出，小臂沿发力线推进，保持稳定匀速节奏。',
          en: 'Drive nearly horizontally straight forward along the arched plate-loaded lever track.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '顶峰夹胸', en: 'Peak Chest Squeeze' },
        detail: {
          zh: '推至前侧自然聚拢微停顿挤压胸大肌中束，肘部保留微屈不锁死，控速还原拉长。',
          en: 'Pause briefly at peak forward convergence to squeeze the pecs without locking elbows.',
        },
        viewId: 'top',
      },
    ],
  },
  {
    id: 'barbell-bench-press',
    group: 'chest',
    name: {
      zh: '平板杠铃卧推',
      en: 'Barbell Bench Press',
    },
    primaryMuscle: {
      zh: '胸大肌（中束主导）',
      en: 'Pectoralis Major',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '肱三头肌', en: 'Triceps Brachii' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '侧面力学轨迹 · SIDE VIEW', en: 'SIDE VIEW · BAR PATH' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍肘角', en: 'Top' },
        caption: { zh: '俯拍肘角视角 · TOP VIEW', en: 'TOP VIEW · 45° ELBOW TUCK' },
      },
      {
        id: 'head',
        shortLabel: { zh: '正面握距', en: 'Front' },
        caption: { zh: '正面握距视角 · HEAD VIEW', en: 'HEAD VIEW · 90° FOREARMS' },
      },
    ],
    cues: [
      {
        title: { zh: '握距设定', en: 'Grip Width' },
        detail: {
          zh: '双手略宽于肩，下放至最低点时小臂尽量垂直地面（90°）。',
          en: 'Grip slightly wider than shoulders so forearms stay vertical (90°) at the bottom.',
        },
        viewId: 'head',
      },
      {
        title: { zh: '下盘稳固', en: 'Leg Drive' },
        detail: {
          zh: '双脚微外展踩实地面，臀部与上背全程贴凳不离位。',
          en: 'Plant feet slightly outward on the floor; keep glutes and upper back anchored.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '沉肩微弓', en: 'Scapular Arch' },
        detail: {
          zh: '提前沉肩并收紧肩胛骨，自然挺胸，腰部保留轻微弧度。',
          en: 'Depress and retract scapulae first, lift chest, and hold a subtle natural arch.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肘角发力', en: 'Elbow Tuck & Drive' },
        detail: {
          zh: '双肘相对躯干微内收约 45°–60°，控速触下胸，推起瞬间胸大肌集中发力。',
          en: 'Tuck elbows 45°–60°, lower with control to lower chest, and drive through the pecs.',
        },
        viewId: 'top',
      },
    ],
  },
  {
    id: 'incline-dumbbell-bench-press',
    group: 'chest',
    name: {
      zh: '上斜哑铃卧推',
      en: 'Incline Dumbbell Bench Press',
    },
    primaryMuscle: {
      zh: '胸大肌上束',
      en: 'Upper Pectoralis Major',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '肱三头肌', en: 'Triceps Brachii' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面斜推', en: 'Side' },
        caption: { zh: '30° 上斜垂直推轨 · SIDE VIEW', en: 'SIDE VIEW · 30° INCLINE PRESS' },
      },
      {
        id: 'head',
        shortLabel: { zh: '头端视角', en: 'Head' },
        caption: { zh: '六角哑铃顶峰微聚拢 · HEAD VIEW', en: 'HEAD VIEW · CONVERGING LOCKOUT' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍聚拢', en: 'Top' },
        caption: { zh: '45°–60° 肘角护肩 · TOP VIEW', en: 'TOP VIEW · 45°–60° ELBOW TUCK' },
      },
    ],
    cues: [
      {
        title: { zh: '凳角稳足', en: '30° Bench & Foot Drive' },
        detail: {
          zh: '靠背调至约 30° 经典上斜角，双脚平踩地面稳住下盘，臀部与上背全程贴紧凳垫。',
          en: 'Set the bench to ~30° incline. Plant feet flat on the floor and keep glutes and upper back anchored.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肘角微收', en: 'Tuck Elbows 45°–60°' },
        detail: {
          zh: '哑铃呈轻微八字角度，大臂相对躯干内收约 45°–60°，避免 90° 外展挤压肩峰。',
          en: 'Angle the dumbbells slightly inward with elbows tucked ~45°–60° rather than flared wide.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '小臂垂直', en: 'Vertical Forearms at Bottom' },
        detail: {
          zh: '控速下放至上胸两侧拉长位置，保持小臂垂直地面位于哑铃正下方，手腕中立不后折。',
          en: 'Lower with control until stretched beside the upper chest while keeping forearms stacked vertically under the dumbbells.',
        },
        viewId: 'head',
      },
      {
        title: { zh: '微聚推起', en: 'Press & Slight Converge' },
        detail: {
          zh: '顺垂直线向上推起并在顶端略微内聚（不剧烈撞击哑铃），顶峰挤压锁骨下方上胸。',
          en: 'Press vertically and converge slightly at the top without clanging the bells, squeezing the upper pecs.',
        },
        viewId: 'head',
      },
    ],
  },
  {
    id: 'weighted-chest-dip',
    group: 'chest',
    name: {
      zh: '负重双杠臂屈伸（练胸）',
      en: 'Weighted Chest Dip',
    },
    primaryMuscle: {
      zh: '胸大肌下束',
      en: 'Lower Pectoralis Major',
    },
    synergists: [
      { zh: '肱三头肌', en: 'Triceps Brachii' },
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面倾身', en: 'Side' },
        caption: { zh: '25° 前倾腰挂配重 · SIDE VIEW', en: 'SIDE VIEW · FORWARD LEAN' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面负重', en: 'Rear' },
        caption: { zh: '腰带负重与肘部微外展 · REAR VIEW', en: 'REAR VIEW · WEIGHTED BELT' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面下胸', en: 'Front' },
        caption: { zh: '沉肩推起挤压下胸 · FRONT VIEW', en: 'FRONT VIEW · LOWER PEC SQUEEZE' },
      },
    ],
    cues: [
      {
        title: { zh: '前倾护肩', en: '25° Forward Torso Lean' },
        detail: {
          zh: '腰挂负重腰带使杠铃片悬于双腿间，双脚交叉微屈后收，躯干前倾约 20°–30° 将重心移向下胸。',
          en: 'Suspend the plate vertically between crossed legs and hold a 20°–30° forward torso lean to bias the lower pecs.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '沉肩起手', en: 'Depress Shoulders First' },
        detail: {
          zh: '抓握双杠撑起时先主动沉肩挺胸，避免身体挂在肩关节上或耸肩顶耳。',
          en: 'Press your shoulders down and lift your chest at the top rather than sinking passively into the shoulders.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '微展肘下放', en: 'Controlled Depth & Slight Flare' },
        detail: {
          zh: '慢速屈肘下放并允许肘部略向外展，至大臂约平行地面（肩部微低于肘）即止，防止肩前过度牵拉。',
          en: 'Lower under control with elbows slightly flared until upper arms are roughly parallel to the floor.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '稳速推顶', en: 'Drive Up & Squeeze Lower Pecs' },
        detail: {
          zh: '保持身体前倾角不变，由下胸与肱三头肌合力推至手臂微屈近锁定位置，避免摆荡借力。',
          en: 'Maintain your forward lean as you drive up to near lockout, squeezing the lower chest without swinging.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'hoist-rocit-pec-fly',
    group: 'chest',
    name: {
      zh: '联动脚踏蝴蝶机夹胸',
      en: 'HOIST ROC-IT Pec Fly',
    },
    primaryMuscle: {
      zh: '胸大肌（内侧聚拢）',
      en: 'Pectoralis Major (Inner Squeeze)',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '喙肱肌', en: 'Coracobrachialis' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面脚踏', en: 'Front' },
        caption: { zh: '双脚踏板与竖握合拢 · FRONT VIEW', en: 'FRONT VIEW · FOOTRESTS & GRIP' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面联动', en: 'Side' },
        caption: { zh: '座椅与踏板同步后仰 · SIDE VIEW', en: 'SIDE VIEW · ROC-IT TILT' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍弧轨', en: 'Top' },
        caption: { zh: '圆弧抱胸顶峰聚拢 · TOP VIEW', en: 'TOP VIEW · CIRCULAR HUG' },
      },
    ],
    cues: [
      {
        title: { zh: '双脚踩踏板', en: 'Keep Feet on Footrests' },
        detail: {
          zh: '调好座高使把手平齐肩胸之间，双脚全程踩稳前方双脚踏板，不要放回地面以免干扰座椅联动。',
          en: 'Adjust seat height so handles align near shoulder/chest level, and keep both feet planted on the front footrests.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '顺势后仰', en: 'Allow the ROC-IT Tilt' },
        detail: {
          zh: '该器械（RS-2302）夹胸时座椅与踏板会随发力同步微后仰，顺势贴紧靠垫并保持沉肩挺胸。',
          en: 'Let the seat and footrests rock back together as you squeeze forward while keeping upper back pressed to the pad.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '微屈抱弧', en: 'Soft-Elbow Hug Arc' },
        detail: {
          zh: '手肘保持约 160°–170° 微屈，想象环抱大树般沿圆弧将双竖握把向中胸前方聚拢。',
          en: 'Hold a soft elbow bend and swing both handles together in a wide hugging arc across mid-chest.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '慢放拉伸', en: 'Pause & Controlled Stretch' },
        detail: {
          zh: '顶峰停顿 1 秒挤压胸大肌内侧，再缓慢控制打开至胸口充分拉伸，避免配重撞底。',
          en: 'Pause 1 second at inner chest contraction, then resist slowly back to a deep stretch without resting the stack.',
        },
        viewId: 'front',
      },
    ],
  },
  {
    id: 'newtech-wide-chest-press',
    group: 'chest',
    name: {
      zh: '坐姿宽距挂片推胸',
      en: 'Wide Chest Press (M-Torture)',
    },
    primaryMuscle: {
      zh: '胸大肌（中束 / 宽距聚拢）',
      en: 'Pectoralis Major (Wide Converging)',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '肱三头肌', en: 'Triceps Brachii' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面聚拢', en: 'Front' },
        caption: { zh: '高位吊臂宽距向心聚拢 · FRONT VIEW', en: 'FRONT VIEW · OVERHEAD CONVERGING' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面吊臂', en: 'Side' },
        caption: { zh: '顶部转轴与后侧挂片联动 · SIDE VIEW', en: 'SIDE VIEW · PLATE-LOADED ARC' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍弧轨', en: 'Top' },
        caption: { zh: '宽起手到中胸收拢 · TOP VIEW', en: 'TOP VIEW · WIDE TO NARROW' },
      },
    ],
    cues: [
      {
        title: { zh: '调座对胸', en: 'Seat & Range Setup' },
        detail: {
          zh: '调好座椅与靠背（4 档），使握把平齐中胸；按肩活动度选定推臂 1–9 档起始拉伸深度。',
          en: 'Set seat/backrest (4 positions) so handles align with mid-chest, and select range stop 1–9.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '宽距稳足', en: 'Wide Stance & Anchor' },
        detail: {
          zh: '双脚宽距平踩前方大踏板，上背与臀部贴紧靠垫，沉肩挺胸防止推起时耸肩。',
          en: 'Plant feet wide on the deck platform and keep upper back and glutes anchored firmly.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '肘部聚推', en: 'Drive Elbows Inward' },
        detail: {
          zh: '顺顶部双吊臂弧轨将宽距握把向前并向中线收拢，感受胸大肌中束与内侧持续挤压。',
          en: 'Drive elbows forward and inward along the overhead converging arc to squeeze the mid-inner chest.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '控速拉伸', en: 'Controlled Return' },
        detail: {
          zh: '顶峰短暂停顿 1 秒，随后缓慢控制打开至胸口充分拉伸，切忌底部卸力弹回。',
          en: 'Pause 1 second at peak squeeze, then lower slowly under control to a full stretch without bouncing.',
        },
        viewId: 'front',
      },
    ],
  },
  {
    id: 'high-to-low-cable-fly',
    group: 'chest',
    name: {
      zh: '站姿高位绳索夹胸（屈肘式）',
      en: 'Bent-Arm High-to-Low Cable Fly',
    },
    primaryMuscle: {
      zh: '胸大肌（胸肋部）',
      en: 'Pectoralis Major (Sternocostal Head)',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '肱三头肌', en: 'Triceps Brachii' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面夹胸', en: 'Front' },
        caption: { zh: '双把收至腹前 · FRONT', en: 'FRONT · HANDS MEET LOW' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面展肘', en: 'Rear' },
        caption: { zh: '屈肘向两侧展开 · REAR', en: 'REAR · ELBOWS WIDE' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '向前下方合拢 · SIDE', en: 'SIDE · FORWARD AND DOWN' },
      },
    ],
    cues: [
      {
        title: { zh: '双脚并拢站稳', en: 'Set your stance' },
        detail: {
          zh: '两侧滑轮调至高位，各握一个单手握把。站在两侧滑轮连线稍前方，双脚并拢踩实，膝盖微屈。',
          en: 'Set both pulleys high and take one handle in each hand. Stand slightly forward of the pulleys with feet together and knees soft.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '屈肘展开', en: 'Open with bent elbows' },
        detail: {
          zh: '双肘向两侧打开至接近肩高，握把低于手肘。肩膀远离耳朵，手腕与前臂保持自然对齐。',
          en: 'Open your elbows out to about shoulder height, keeping the handles below them. Keep your shoulders down and wrists aligned with your forearms.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '向前下方夹胸', en: 'Sweep forward and down' },
        detail: {
          zh: '用胸部带动两侧大臂向下、向内收。双手在腹前靠近，保留屈肘，短暂停顿，握把无需交叉。',
          en: 'Draw your upper arms down and in. Keep a bend in your elbows and pause with the handles close together in front of your abdomen without crossing them.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '沿原弧线慢放', en: 'Control the return' },
        detail: {
          zh: '保持躯干稳定，沿原弧线缓慢展开至胸部有舒适的拉伸感。全程保持绳索绷紧，避免借力晃动。',
          en: 'Keep your torso steady and follow the same arc back to a comfortable chest stretch. Maintain cable tension throughout.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'wide-grip-lat-pulldown',
    group: 'back',
    name: {
      zh: '宽握高位下拉',
      en: 'Wide-Grip Lat Pulldown',
    },
    primaryMuscle: {
      zh: '背阔肌',
      en: 'Latissimus Dorsi',
    },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '中下斜方肌', en: 'Mid / Lower Traps' },
      { zh: '肱二头肌', en: 'Biceps' },
    ],
    views: [
      {
        id: 'rear',
        shortLabel: { zh: '背面肌群', en: 'Rear' },
        caption: { zh: '背面肌群视角 · REAR VIEW', en: 'REAR VIEW · LAT ACTIVATION' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '侧面轨迹视角 · SIDE VIEW', en: 'SIDE VIEW · CLAVICLE PULL' },
      },
    ],
    cues: [
      {
        title: { zh: '握距坐姿', en: 'Grip & Lean' },
        detail: {
          zh: '宽于肩约 1.5 倍抓握，大腿卡紧压腿垫，躯干微后倾约 10°–15°。',
          en: 'Grip ~1.5x shoulder width, lock thighs under pads, and lean back ~10°–15°.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '沉肩启动', en: 'Scapular Lead' },
        detail: {
          zh: '每次下拉先主动下沉肩胛骨，避免耸肩导致上斜方肌代偿。',
          en: 'Initiate every rep by depressing scapulae to keep upper traps out of the pull.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '肘部导向', en: 'Elbow Path' },
        detail: {
          zh: '双肘垂直向下贴近肋侧，把横杆稳稳拉至锁骨前（胸前）而非颈后。',
          en: 'Drive elbows straight down toward the ribs, pulling the bar to the upper chest.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '顶峰还原', en: 'Peak Squeeze' },
        detail: {
          zh: '拉至底端短暂停顿挤压背阔肌，还原时控速充分拉长背部肌纤维。',
          en: 'Pause briefly at peak lat contraction, then return slowly to a full overhead stretch.',
        },
        viewId: 'rear',
      },
    ],
  },
  {
    id: 'seated-cable-row',
    group: 'back',
    name: { zh: '窄握坐姿绳索划船', en: 'Close-Grip Seated Cable Row' },
    primaryMuscle: { zh: '背阔肌', en: 'Latissimus Dorsi' },
    synergists: [
      { zh: '菱形肌', en: 'Rhomboids' },
      { zh: '斜方肌中束', en: 'Middle Traps' },
      { zh: '肱二头肌', en: 'Biceps' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '低位水平拉 · SIDE VIEW', en: 'SIDE VIEW · LOW ROW' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯视握距', en: 'Top' },
        caption: { zh: '窄握肘轨迹 · TOP VIEW', en: 'TOP VIEW · ELBOW PATH' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面肌群', en: 'Rear' },
        caption: { zh: '肩胛内收 · REAR VIEW', en: 'REAR VIEW · RETRACTION' },
      },
    ],
    cues: [
      {
        title: { zh: '踩稳踏板', en: 'Brace Your Feet' },
        detail: {
          zh: '双脚分别踩稳斜踏板，膝盖微屈，臀部坐稳，保持背部自然挺直。',
          en: 'Plant one foot on each angled plate. Keep your knees slightly bent, hips on the bench and spine neutral.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '窄距对握', en: 'Neutral Grip' },
        detail: {
          zh: '掌心相对握住双把，手腕与前臂保持一线。双肘沿身体两侧向后拉。',
          en: 'Grip the handles with palms facing each other and wrists straight. Draw your elbows back close to your sides.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '拉向腹部', en: 'Row to the Abdomen' },
        detail: {
          zh: '将握把拉向上腹部，肩胛骨自然向脊柱靠拢，短暂停顿，避免耸肩。',
          en: 'Pull to your upper abdomen. Let your shoulder blades move together and pause briefly without shrugging.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '缓慢还原', en: 'Controlled Return' },
        detail: {
          zh: '慢慢伸臂，让肩胛骨随手臂向前移动。保持绳索张紧，避免靠躯干前后摆动借力。',
          en: 'Extend your arms slowly and let your shoulder blades glide forward. Keep the cable taut and avoid rocking.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'plate-loaded-lat-pulldown',
    group: 'back',
    name: { zh: '分动挂片高位下拉（内侧对握）', en: 'Plate-Loaded Lat Pulldown (Neutral Grip)' },
    primaryMuscle: { zh: '背阔肌', en: 'Latissimus Dorsi' },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '肱二头肌', en: 'Biceps' },
      { zh: '斜方肌下束', en: 'Lower Traps' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面力臂', en: 'Side' },
        caption: { zh: '挂片联动 · SIDE VIEW', en: 'SIDE VIEW · LEVER ARC' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面肌群', en: 'Rear' },
        caption: { zh: '双肘下沉 · REAR VIEW', en: 'REAR VIEW · LAT PULL' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面握法', en: 'Front' },
        caption: { zh: '内侧对握 · FRONT VIEW', en: 'FRONT VIEW · INNER GRIP' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '对握特写', en: 'Grip' },
        caption: { zh: '第一人称内把对握 · NEUTRAL GRIP', en: 'FIRST-PERSON · NEUTRAL GRIP' },
      },
    ],
    cues: [
      {
        title: { zh: '固定坐姿', en: 'Set the Seat' },
        detail: {
          zh: '调好座椅，让滚垫贴紧大腿上方。双脚踩稳，臀部贴座。',
          en: 'Adjust the seat so the rollers rest snugly on your thighs. Brace both feet and keep your hips on the seat.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '握住内把', en: 'Use the Inner Grips' },
        detail: {
          zh: '掌心相对握住两侧内把，手腕保持自然中立，双臂向上伸展。',
          en: 'Hold the inner curved grips with palms facing each other. Keep your wrists neutral and reach overhead.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '双肘下拉', en: 'Drive the Elbows Down' },
        detail: {
          zh: '微抬胸口，双肘下拉靠近肋侧，握把落至上胸两侧时稍停。',
          en: 'Lift your chest slightly and draw both elbows down toward your ribs. Pause as the grips reach either side of your upper chest.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '缓慢还原', en: 'Return with Control' },
        detail: {
          zh: '缓慢伸臂，让两侧挂片平稳落下。保持躯干稳定，避免后仰借力。',
          en: 'Extend your arms slowly as the plates descend. Keep your torso steady and avoid rocking back to move the load.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'chest-supported-high-row',
    group: 'back',
    name: { zh: '胸托式分动高位划船', en: 'Chest-Supported High Row' },
    primaryMuscle: { zh: '背阔肌', en: 'Latissimus Dorsi' },
    synergists: [
      { zh: '菱形肌', en: 'Rhomboids' },
      { zh: '三角肌后束', en: 'Rear Delts' },
      { zh: '肱二头肌', en: 'Biceps' },
    ],
    views: [
      {
        id: 'rear',
        shortLabel: { zh: '背面肌群', en: 'Rear' },
        caption: { zh: '肩胛内收 · REAR VIEW', en: 'REAR VIEW · BACK MUSCLES' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '斜向后拉 · SIDE VIEW', en: 'SIDE VIEW · HIGH ROW' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯视肘位', en: 'Top' },
        caption: { zh: '双肘后移 · TOP VIEW', en: 'TOP VIEW · ELBOW PATH' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '正握特写', en: 'Grip' },
        caption: { zh: '第一人称正握特写 · OVERHAND GRIP', en: 'FIRST-PERSON · OVERHAND GRIP' },
      },
    ],
    cues: [
      {
        title: { zh: '胸口贴垫', en: 'Set the Seat' },
        detail: {
          zh: '调好座椅高度，胸口贴稳胸垫，双脚踩实，臀部保持贴座。',
          en: 'Adjust the seat so your chest rests against the pad. Plant your feet and keep your hips on the seat.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '正握斜把', en: 'Overhand Grip' },
        detail: {
          zh: '双臂向前上方伸展，掌心向下正握左右斜把，手腕与前臂保持一线。',
          en: 'Reach forward and up. Take an overhand palms-down grip on both angled handles with straight wrists.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '向后下方划', en: 'Pull Down and Back' },
        detail: {
          zh: '双肘向后下方带动握把拉至胸侧，肩胛自然靠拢，稍作停顿。',
          en: 'Drive your elbows down and back. Pause with the handles beside your chest and shoulder blades drawn together.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '缓慢还原', en: 'Controlled Return' },
        detail: {
          zh: '胸口保持贴垫，随力臂缓慢伸臂，控制两侧配重平稳落下。',
          en: 'Keep your chest against the pad as you reach forward and up. Lower both weight stacks smoothly.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'close-grip-lat-pulldown',
    group: 'back',
    name: { zh: '窄握绳索高位下拉', en: 'Close-Grip Cable Lat Pulldown' },
    primaryMuscle: { zh: '背阔肌', en: 'Latissimus Dorsi' },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '肱二头肌', en: 'Biceps' },
      { zh: '斜方肌下束', en: 'Lower Traps' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '对握特写', en: 'Grip' },
        caption: { zh: '第一人称 · 掌心相对', en: 'FIRST PERSON · PALMS FACING IN' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面肘位', en: 'Rear' },
        caption: { zh: '双肘靠近肋侧 · REAR VIEW', en: 'REAR VIEW · ELBOW PATH' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '拉向上胸 · SIDE VIEW', en: 'SIDE VIEW · PULL TO CHEST' },
      },
    ],
    cues: [
      {
        title: { zh: '坐稳压腿', en: 'Set the Thigh Pad' },
        detail: {
          zh: '让滚垫贴紧大腿，双脚踩实地面。挺胸，躯干微微后倾并保持稳定。',
          en: 'Fit the pad over your thighs. Plant both feet and lean back slightly.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '掌心相对', en: 'Neutral Grip' },
        detail: {
          zh: '双手从外侧对握，手心朝内。下拉和还原时保持手腕中立。',
          en: 'Grip the handles with palms facing each other. Keep your wrists neutral throughout.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '双肘下拉', en: 'Lead with Your Elbows' },
        detail: {
          zh: '双肘向肋侧下拉，握把经过脸前，拉向上胸时稍停。避免后仰借力。',
          en: 'Draw your elbows down to your ribs. Pause at the upper chest without rocking back.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '缓慢还原', en: 'Control the Return' },
        detail: {
          zh: '缓慢伸臂，让肩胛自然上转。保持拉索张紧，配重平稳落下。',
          en: 'Reach up slowly as your shoulder blades rotate upward. Keep the cable taut as the weights descend.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'underhand-machine-row',
    group: 'back',
    name: { zh: '反手坐姿分动划船', en: 'Underhand Machine Row' },
    primaryMuscle: { zh: '背阔肌', en: 'Latissimus Dorsi' },
    synergists: [
      { zh: '菱形肌', en: 'Rhomboids' },
      { zh: '斜方肌中束', en: 'Middle Traps' },
      { zh: '三角肌后束', en: 'Rear Delts' },
      { zh: '肱二头肌', en: 'Biceps' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '反握特写', en: 'Grip' },
        caption: { zh: '第一人称 · 掌心向上', en: 'FIRST PERSON · PALMS UP' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '拉向腰侧 · SIDE VIEW', en: 'SIDE VIEW · PULL TO WAIST' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面肘位', en: 'Rear' },
        caption: { zh: '贴肋后拉 · REAR VIEW', en: 'REAR VIEW · ELBOW PATH' },
      },
    ],
    cues: [
      {
        title: { zh: '胸口贴垫', en: 'Adjust the Pads' },
        detail: {
          zh: '调好座高和胸垫位置，双脚踩稳踏板，胸口贴垫，双臂向前伸展。',
          en: 'Adjust the seat and chest pad. Brace your feet, rest your chest on the pad and reach forward.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '掌心向上反握', en: 'Underhand Grip' },
        detail: {
          zh: '掌心向上，从下方握住左右横把。手腕与前臂保持一线。',
          en: 'Take each horizontal handle from below, palms up. Keep your wrists in line with your forearms.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '贴肋后拉', en: 'Row to Your Waist' },
        detail: {
          zh: '双肘沿肋侧向后拉，握把靠近腰侧时稍停，肩胛自然靠拢。',
          en: 'Draw your elbows back close to your ribs. Let your shoulder blades come together and pause near your waist.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '缓慢还原', en: 'Controlled Return' },
        detail: {
          zh: '胸口保持贴垫，沿力臂弧线缓慢伸臂，让两侧配重平稳落下。',
          en: 'Keep your chest against the pad. Follow the lever arc forward as both weight stacks lower smoothly.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'single-arm-cable-pulldown',
    group: 'back',
    name: { zh: '地坐单臂绳索下拉', en: 'Floor-Seated Single-Arm Cable Pulldown' },
    primaryMuscle: { zh: '背阔肌', en: 'Latissimus Dorsi' },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '肱二头肌', en: 'Biceps' },
      { zh: '肱肌', en: 'Brachialis' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '屈膝坐地 · SIDE VIEW', en: 'SIDE VIEW · FLOOR SETUP' },
      },
      {
        id: 'front',
        shortLabel: { zh: '斜前支撑', en: 'Front' },
        caption: { zh: '单手扶柱 · FRONT VIEW', en: 'FRONT VIEW · FIXED SUPPORT' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面发力', en: 'Rear' },
        caption: { zh: '单侧背阔肌 · REAR VIEW', en: 'REAR VIEW · WORKING LAT' },
      },
    ],
    cues: [
      {
        title: { zh: '屈膝坐地', en: 'Sit on the Floor' },
        detail: {
          zh: '面向高位滑轮坐地，屈膝踩稳双脚，臀部着地，躯干略向后倾。',
          en: 'Sit facing the high pulley. Bend your knees, plant both feet and lean back slightly with your hips grounded.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '单手扶柱', en: 'Brace with One Hand' },
        detail: {
          zh: '一手扶稳固定立柱，另一手握住单把向上伸展，保持拉索张紧。',
          en: 'Hold the fixed upright with one hand. Reach up with the other to grip the single handle, keeping the cable taut.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '单肘下拉', en: 'Drive One Elbow Down' },
        detail: {
          zh: '发力侧的肘向同侧肋部下拉，握把靠近肩前时稍停。避免扭身借力。',
          en: 'Draw your working elbow toward the ribs on that side. Pause with the handle in front of your shoulder without twisting.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '整组后换侧', en: 'Finish One Side First' },
        detail: {
          zh: '缓慢伸臂还原，扶柱手保持不动。做完一侧整组，再换另一侧。',
          en: 'Extend slowly, keeping your support hand still. Complete the set on one side before switching arms.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'tbar-wide-row',
    group: 'back',
    name: {
      zh: '俯卧胸托宽握 T 杆划船',
      en: 'Chest-Supported T-Bar Row (Wide Grip)',
    },
    primaryMuscle: {
      zh: '中下斜方肌、菱形肌',
      en: 'Mid / Lower Trapezius & Rhomboids',
    },
    synergists: [
      { zh: '三角肌后束', en: 'Rear Deltoid' },
      { zh: '背阔肌', en: 'Latissimus Dorsi' },
      { zh: '肱二头肌', en: 'Biceps Brachii' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '贴垫展肘高拉 · SIDE VIEW', en: 'SIDE VIEW · WIDE TRAP ROW' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面宽握', en: 'Front' },
        caption: { zh: '外侧正握横把 · FRONT VIEW', en: 'FRONT VIEW · WIDE PRONATED' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面斜方', en: 'Rear' },
        caption: { zh: '中下斜方内收 · REAR VIEW', en: 'REAR VIEW · MID/LOWER TRAPS' },
      },
    ],
    cues: [
      {
        title: { zh: '胸口贴垫', en: 'Anchor Chest & Feet' },
        detail: {
          zh: '调好踏板高度，上胸稳贴胸托垫，双脚踩实，避免靠腰部反弓借力掀起身子。',
          en: 'Plant both feet firmly and keep your upper chest anchored on the pad without lifting or arching.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '宽距正握', en: 'Wide Overhand Grip' },
        detail: {
          zh: '正握外侧水平宽握把，手腕保持中立；拉起前先主动沉肩，避免耸肩代偿。',
          en: 'Take a wide overhand grip on the outer bars with neutral wrists and shoulders depressed.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '展肘夹背', en: 'Flare Elbows & Retract Scapulae' },
        detail: {
          zh: '大臂略外展约 60°–75° 向后上方拉起，专注把两侧肩胛骨往脊柱中下段挤压靠拢。',
          en: 'Flare elbows ~60°–75° as you row up and squeeze your shoulder blades tightly into the mid-back.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '充分前伸', en: 'Controlled Stretch' },
        detail: {
          zh: '顶峰停顿 1 秒后慢速控制下放，底部顺势让肩胛骨自然前伸充分拉开中下斜方肌。',
          en: 'Pause 1 second at peak contraction, then lower slowly to let the scapulae protract and stretch.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'straight-arm-cable-pulldown',
    group: 'back',
    name: {
      zh: '直臂绳索下压',
      en: 'Straight-Arm Cable Pulldown',
    },
    primaryMuscle: {
      zh: '背阔肌',
      en: 'Latissimus Dorsi',
    },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '三角肌后束', en: 'Rear Deltoid' },
      { zh: '肱三头肌长头', en: 'Triceps (Long Head)' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '前倾直臂弧线下压 · SIDE VIEW', en: 'SIDE VIEW · STRAIGHT-ARM ARC' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面展背', en: 'Rear' },
        caption: { zh: '双侧背阔收紧 · REAR VIEW', en: 'REAR VIEW · LAT SWEEP' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '掌根虚握', en: 'Grip' },
        caption: { zh: '正手开掌虚握下压 · GRIP DETAIL', en: 'GRIP · THUMBLESS PALM PRESS' },
      },
    ],
    cues: [
      {
        title: { zh: '屈髋前倾', en: 'Hinged Athletic Stance' },
        detail: {
          zh: '面向高位滑轮退一步站稳，双脚与肩同宽微屈膝，屈髋前倾约 35°–45°，核心收紧保持脊柱中立。',
          en: 'Step back from the high pulley, soften your knees, and hinge forward 35°–45° with a braced neutral spine.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '掌根虚握', en: 'Thumbless Palm Press' },
        detail: {
          zh: '正握直杆略宽于肩，采用掌根压杆的虚握姿态，手肘保持约 165°–170° 微屈锁定，避免折肘代偿。',
          en: 'Press down through the palms with a shoulder-wide thumbless overhand grip and soft-locked elbows.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '直臂弧扫', en: 'Sweep Down in an Arc' },
        detail: {
          zh: '主动沉肩后由背阔肌驱动双臂沿大弧线从斜前方下压至大腿前侧，拉索全程绷紧，躯干不上下起伏。',
          en: 'Depress the shoulders and sweep straight arms in a wide arc toward the front of your thighs without torso swing.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '停顿慢放', en: 'Bottom Squeeze & Slow Stretch' },
        detail: {
          zh: '直杆贴近大腿前侧时微停顿挤压背阔肌下沿，再慢速沿原弧线向上伸展充分拉开背部，切忌耸肩。',
          en: 'Pause briefly at thigh level to squeeze the lats, then return slowly overhead to a full stretch without shrugging.',
        },
        viewId: 'rear',
      },
    ],
  },
  {
    id: 'medium-neutral-lat-pulldown',
    group: 'back',
    name: {
      zh: '中距对握高位下拉',
      en: 'Medium Neutral-Grip Lat Pulldown',
    },
    primaryMuscle: {
      zh: '背阔肌（全束 / 厚度）',
      en: 'Latissimus Dorsi (Full Sweep)',
    },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '菱形肌', en: 'Rhomboids' },
      { zh: '肱肌 / 肱二头肌', en: 'Brachialis / Biceps' },
    ],
    views: [
      {
        id: 'rear',
        shortLabel: { zh: '背面展背', en: 'Rear' },
        caption: { zh: '中距对握横把下拉 · REAR VIEW', en: 'REAR VIEW · MEDIUM NEUTRAL' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '微后倾拉向上胸 · SIDE VIEW', en: 'SIDE VIEW · PULL TO CHEST' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '对握特写', en: 'Grip' },
        caption: { zh: '掌心相对中距对握 · GRIP DETAIL', en: 'GRIP · MEDIUM PARALLEL NEUTRAL' },
      },
    ],
    cues: [
      {
        title: { zh: '卡稳压腿垫', en: 'Lock Thighs Under Pads' },
        detail: {
          zh: '调低压腿滚垫将大腿牢牢卡稳，坐直后躯干微向后倾约 10°–15°，保持胸口上挺。',
          en: 'Lock thighs snugly under the pads and hold a slight 10°–15° lean back with a proud chest.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '中距对握', en: 'Medium Parallel Neutral Grip' },
        detail: {
          zh: '选用略宽于肩的平行对握拉杆，掌心相对自然握稳，手腕中立无压力。',
          en: 'Take a shoulder-to-medium neutral grip with palms facing each other and neutral wrists.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '沉肩拉肘', en: 'Depress & Drive Elbows Down' },
        detail: {
          zh: '下拉前先主动沉肩，由背阔肌带动双肘沿肩胛平面垂直向下拉向体侧，握把拉至上胸前。',
          en: 'Depress scapulae first and drive elbows smoothly down toward your ribs as the bar reaches upper chest.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '慢放充分拉伸', en: 'Controlled Full Stretch' },
        detail: {
          zh: '顶峰停顿挤压背阔肌 1 秒，再慢速控回至双臂自然伸直充分拉开背部，切忌借力晃身。',
          en: 'Pause 1 second at peak lat squeeze, then control the return all the way up to a full stretch.',
        },
        viewId: 'rear',
      },
    ],
  },
  {
    id: 'close-underhand-lat-pulldown',
    group: 'back',
    name: {
      zh: '反手窄距高位下拉',
      en: 'Close Underhand-Grip Lat Pulldown',
    },
    primaryMuscle: {
      zh: '背阔肌（下沿主导）',
      en: 'Latissimus Dorsi (Lower Lats)',
    },
    synergists: [
      { zh: '肱二头肌', en: 'Biceps Brachii' },
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '下斜方肌', en: 'Lower Trapezius' },
    ],
    views: [
      {
        id: 'rear',
        shortLabel: { zh: '背面下沿', en: 'Rear' },
        caption: { zh: '短直杆反手窄距下拉 · REAR VIEW', en: 'REAR VIEW · CLOSE UNDERHAND' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面贴肋', en: 'Side' },
        caption: { zh: '双肘贴肋下拉至下胸 · SIDE VIEW', en: 'SIDE VIEW · ELBOWS TO RIBS' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '反握特写', en: 'Grip' },
        caption: { zh: '掌心朝向自己反手握 · GRIP DETAIL', en: 'GRIP · SUPINATED UNDERHAND' },
      },
    ],
    cues: [
      {
        title: { zh: '反手窄握', en: 'Narrow Supinated Grip' },
        detail: {
          zh: '选用短直杆，与肩同宽或略窄于肩采用反手握法（掌心朝向自己），手腕保持中立。',
          en: 'Grip a short straight bar shoulder-width or slightly narrower with palms facing you (underhand).',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '双肘前收贴肋', en: 'Tuck Elbows in Front' },
        detail: {
          zh: '下拉时让双肘自然朝身体前方并紧贴肋侧向下发力，最大化激活背阔肌下沿。',
          en: 'Drive elbows forward and tight against your ribs to maximize lower-lat recruitment.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '拉至胸前停顿', en: 'Pull to Chest & Pause' },
        detail: {
          zh: '将短直杆平稳拉至锁骨至上胸前位置，短暂停顿 1 秒感受背阔肌下端强烈挤压。',
          en: 'Pull the bar smoothly to your upper chest and pause 1 second to squeeze the lower lats.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '避免二头代偿', en: 'Lead With Elbows, Not Biceps' },
        detail: {
          zh: '专注用小指侧与肘部向下发力而非刻意屈腕弯举，慢速还原充分拉长背阔肌。',
          en: 'Focus on driving elbows down rather than curling with the biceps; control the stretch back up.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'unilateral-plate-pulldown',
    group: 'back',
    name: {
      zh: '胸托单臂挂片高位下拉',
      en: 'Unilateral Chest-Supported Lat Pulldown',
    },
    primaryMuscle: {
      zh: '背阔肌（单侧孤立）',
      en: 'Latissimus Dorsi (Unilateral)',
    },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '肱二头肌 / 肱肌', en: 'Biceps / Brachialis' },
      { zh: '菱形肌 / 下斜方肌', en: 'Rhomboids / Lower Traps' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面分侧', en: 'Front' },
        caption: { zh: '胸托支撑 · 单边下拉切换 · FRONT VIEW', en: 'FRONT VIEW · UNILATERAL PULL' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面弧轨', en: 'Side' },
        caption: { zh: '贴胸下拉至腰侧弧线 · SIDE VIEW', en: 'SIDE VIEW · ELBOW TO WAIST' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '圆盘握把', en: 'Grip' },
        caption: { zh: '多孔调角圆盘与旋转握把 · GRIP DETAIL', en: 'GRIP · INDEX DIAL & HANDLE' },
      },
    ],
    cues: [
      {
        title: { zh: '压腿贴胸稳支撑', en: 'Lock Thighs & Chest Pad' },
        detail: {
          zh: '双腿卡紧厚压腿滚垫，胸口紧贴中央斜靠垫；非发力手牢牢抓住胸垫旁弯把稳定躯干，杜绝侧倾借力。',
          en: 'Lock thighs firmly under both roller pads, press chest onto the center pad, and brace tightly on the opposite side handle.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '调好圆盘角度', en: 'Set the Index Dial Angle' },
        detail: {
          zh: '拉动插销将多孔圆盘调至舒适的半对握/斜握角度，让发力侧手腕与小臂全程保持自然中立。',
          en: 'Pull the lock pin to set the multi-hole dial to a comfortable neutral/angled grip so the wrist stays stacked.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '分两边轮流下拉', en: 'Train One Side at a Time' },
        detail: {
          zh: '另侧分动臂保持高位静止，仅用单侧背阔肌带动肘部沿肩胛平面向下压向腰侧，顶峰停顿 1 秒挤压背阔肌。',
          en: 'Keep the resting lever parked up; drive the working elbow smoothly down toward your hip pocket and pause 1 second.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '慢放拉伸再换边', en: 'Full Stretch, Then Switch' },
        detail: {
          zh: '慢速控制回放至单侧背阔肌充分拉长，完成整组次数后再换另一侧手臂做相同重量与次数。',
          en: 'Control the return to a full single-lat stretch. Complete your full set before switching to the opposite arm.',
        },
        viewId: 'front',
      },
    ],
  },
  {
    id: 'cambered-bar-seal-row',
    group: 'back',
    name: {
      zh: '海豹划船（曲杆俯卧划船）',
      en: 'Cambered-Bar Seal Row',
    },
    primaryMuscle: {
      zh: '背阔肌、中斜方肌 / 菱形肌',
      en: 'Lats, Mid Traps & Rhomboids',
    },
    synergists: [
      { zh: '三角肌后束', en: 'Rear Deltoid' },
      { zh: '肱二头肌 / 肱肌', en: 'Biceps / Brachialis' },
      { zh: '大圆肌', en: 'Teres Major' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面拉起', en: 'Side' },
        caption: { zh: '高凳俯卧零借力垂直上拉 · SIDE VIEW', en: 'SIDE VIEW · STRICT PRONE ROW' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面曲杆', en: 'Front' },
        caption: { zh: '凹槽曲杆避开凳面充分收缩 · FRONT VIEW', en: 'FRONT VIEW · CAMBERED BAR' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '凹槽特写', en: 'Grip' },
        caption: { zh: '比直杆多 5–8cm 拉起行程 · ROM DETAIL', en: 'GRIP · EXTRA CAMBERED ROM' },
      },
    ],
    cues: [
      {
        title: { zh: '胸口贴死高凳', en: 'Chest Glued to Bench' },
        detail: {
          zh: '整个人俯卧平贴在高架海豹划船凳上，头部自然放松微收下巴，全程胸口紧贴垫面杜绝借力挺腰。',
          en: 'Lie completely prone on the elevated seal-row bench, keeping your chest pinned firmly down with zero lower-back momentum.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '正握曲杆两端', en: 'Overhand Grip on Outer Flats' },
        detail: {
          zh: '双手正握凹槽曲杆两侧平直段（略宽于肩），借助中段 U 型下沉绕开凳垫底部，获得比直杆更大的收缩行程。',
          en: 'Grip the flat outer sections overhand. The center U-drop clears the bench pad for ~5–8 cm of extra peak contraction ROM.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '肘部高提夹背', en: 'Drive Elbows High & Squeeze' },
        detail: {
          zh: '保持小臂垂直向上，双肘呈约 45°–60° 外展高提，拉至杠铃两侧接近或轻触凳底横梁，停顿挤压背阔肌与菱形肌 1 秒。',
          en: 'Keep forearms vertical and drive elbows out ~45°–60° until the bar nears the bench underside, pausing 1 second to squeeze.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '慢放充分拉伸', en: 'Full Controlled Stretch' },
        detail: {
          zh: '慢速控制下放至双臂自然垂落并充分拉开肩胛骨，避免底部猛坠撞杆或靠惯性反弹拉起。',
          en: 'Lower slowly until arms hang naturally and scapulae protract fully—avoid dropping or bouncing the weight at the bottom.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'suspended-plate-low-row',
    group: 'back',
    name: {
      zh: '坐姿挂片分动低位划船',
      en: 'Overhead-Pivot Plate-Loaded Low Row',
    },
    primaryMuscle: {
      zh: '背阔肌（中下束 / 厚度）',
      en: 'Latissimus Dorsi (Mid / Lower)',
    },
    synergists: [
      { zh: '大圆肌', en: 'Teres Major' },
      { zh: '菱形肌 / 中下斜方肌', en: 'Rhomboids / Mid-Lower Traps' },
      { zh: '三角肌后束', en: 'Rear Deltoid' },
      { zh: '肱二头肌 / 肱肌', en: 'Biceps / Brachialis' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面拉轨', en: 'Side' },
        caption: { zh: '上方悬吊转轴摆弧与挂片联动 · SIDE VIEW', en: 'SIDE VIEW · OVERHEAD PIVOT' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面双翼', en: 'Rear' },
        caption: { zh: '双侧悬臂外举与背阔下束 · REAR VIEW', en: 'REAR VIEW · SYMMETRIC ROW' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '竖握对握', en: 'Grip' },
        caption: { zh: '掌心相对竖握减压 · GRIP DETAIL', en: 'GRIP · VERTICAL NEUTRAL' },
      },
    ],
    cues: [
      {
        title: { zh: '贴胸踩板稳身', en: 'Brace Chest & Feet' },
        detail: {
          zh: '双脚踩实前方斜踏板，胸口紧贴前置斜靠垫并调好座高，让手腕发力线自然对准下腹至下肋高度。',
          en: 'Plant feet on the front angled plates, press chest firmly onto the pad, and set seat height so handles pull toward lower ribs.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '竖直中立对握', en: 'Vertical Neutral Grip' },
        detail: {
          zh: '双手采用竖直对握（掌心相对），腕部保持中立顺直，有助于减少肱二头肌代偿并更好贴肋发力。',
          en: 'Take a vertical neutral grip (palms facing in) with stacked wrists to keep elbows tucked tight and bias the lower lats.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '沉肩拉肘贴肋', en: 'Drive Elbows Low & Back' },
        detail: {
          zh: '主动沉肩后由背阔肌带动双肘向后下方压贴肋侧，外侧高位挂片随上方转轴摆升，顶峰停顿挤压 1 秒。',
          en: 'Depress shoulders first, then sweep elbows low and back past your ribs as the high outer plates swing up. Pause 1 second.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '前放充分拉开', en: 'Full Protracted Stretch' },
        detail: {
          zh: '慢速控制回放至双臂前伸、肩胛充分展开拉长背部，胸口全程不离垫面，切勿甩身借力。',
          en: 'Extend slowly forward to a full scapular stretch without letting your chest peel off the pad or bouncing the load.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'plate-loaded-back-extension',
    group: 'back',
    name: {
      zh: '挂片式器械山羊挺身',
      en: 'Plate-Loaded Back Extension',
    },
    primaryMuscle: {
      zh: '竖脊肌（下背主导）',
      en: 'Erector Spinae (Lower Back)',
    },
    synergists: [
      { zh: '臀大肌', en: 'Glutes' },
      { zh: '腘绳肌', en: 'Hamstrings' },
      { zh: '核心稳定肌群', en: 'Core Stabilizers' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面挺身', en: 'Side' },
        caption: { zh: '髋铰链挺身与挂片力臂联动 · SIDE VIEW', en: 'SIDE VIEW · WEIGHTED HIP HINGE' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面直臂', en: 'Front' },
        caption: { zh: '双臂垂直抓杆顺势上提 · FRONT VIEW', en: 'FRONT VIEW · FRONT HANDLE BAR' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '脊柱中立', en: 'Cue' },
        caption: { zh: '止于直背直线勿过度反弓 · SPINE CUE', en: 'CUE · NEUTRAL SPINE STOP' },
      },
    ],
    cues: [
      {
        title: { zh: '调垫锁稳骨盆', en: 'Set Pad Below Hip Crease' },
        detail: {
          zh: '双脚踩实后方斜踏板、小腿卡稳滚垫；调整斜靠垫高度至髋折痕略下方，确保俯身时能自由屈髋折叠。',
          en: 'Lock feet on the plate and calves behind the rollers. Set the thigh pad just below your hip crease so you can hinge freely.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '直臂正握横杆', en: 'Straight Arms on Handle' },
        detail: {
          zh: '双手正握前置水平横杆并保持双臂全程自然伸直，靠下背与臀腿伸展而非屈肘划船拉起重量。',
          en: 'Grip the front horizontal bar overhand with straight arms throughout—drive via hip extension, not an arm row.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '挺身止于中立线', en: 'Extend to Neutral Spine' },
        detail: {
          zh: '核心微收，由臀大肌与竖脊肌发力向上挺起，至躯干与双腿成一条直线即停顿挤压，切忌过度反弓腰椎。',
          en: 'Brace your core and drive through glutes and lower back until torso aligns straight with legs—avoid over-arching.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '慢放充分拉长', en: 'Controlled Hinge Stretch' },
        detail: {
          zh: '慢速控制屈髋俯身下放，感受腘绳肌与下背部充分拉长，底部不停顿泄力或猛然借惯性甩起。',
          en: 'Hinge down slowly under control for a full hamstring and lower-back stretch—never drop or whip upward.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'single-arm-plate-row',
    group: 'back',
    name: {
      zh: '胸托单臂挂片划船',
      en: 'Chest-Supported Single-Arm Plate Row',
    },
    primaryMuscle: { zh: '背阔肌', en: 'Latissimus Dorsi' },
    synergists: [
      { zh: '菱形肌', en: 'Rhomboids' },
      { zh: '斜方肌中束', en: 'Middle Trapezius' },
      { zh: '肱二头肌', en: 'Biceps' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面握位', en: 'Front' },
        caption: { zh: '一手拉，一手扶 · FRONT', en: 'FRONT · PULL AND BRACE' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面拉轨', en: 'Side' },
        caption: { zh: '沿肋侧向后拉 · SIDE', en: 'SIDE · ELBOW BACK' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面发力', en: 'Rear' },
        caption: { zh: '单侧背阔肌收紧 · REAR', en: 'REAR · WORKING LAT' },
      },
    ],
    cues: [
      {
        title: { zh: '坐稳贴胸', en: 'Set up against the pad' },
        detail: {
          zh: '双脚分开踩稳踏板，胸口贴住胸垫，臀部坐稳。调整座高，让肩膀自然放松。',
          en: 'Plant both feet on the platform and keep your chest against the pad. Set the seat height so your shoulders stay relaxed.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '分清两个握位', en: 'Use separate grips' },
        detail: {
          zh: '发力手掌心朝内，握住同侧活动臂的内侧竖把。另一手握紧中央固定的 U 形把，稳住身体。',
          en: 'Hold the inner vertical grip with your working palm facing in. Brace your other hand on the fixed U-shaped handle in the center.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '单肘后拉', en: 'Lead with one elbow' },
        detail: {
          zh: '发力侧手肘沿肋侧向后带，将竖把拉向躯干。保持胸口贴垫，避免耸肩或转身借力。',
          en: 'Guide the working elbow back close to your ribs, drawing the handle toward your torso. Keep your chest on the pad without shrugging or twisting.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '慢放，整组后换侧', en: 'Finish the set before switching' },
        detail: {
          zh: '沿原轨迹缓慢伸臂，控制挂片落下。另一侧活动臂始终不动，做完一侧整组再换手。',
          en: 'Reach forward slowly as the plate lowers. Leave the opposite lever at rest for the entire set, then switch sides.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'reverse-pec-deck-fly',
    group: 'shoulders',
    name: {
      zh: '反向蝴蝶机飞鸟',
      en: 'Reverse Pec-Deck Fly',
    },
    primaryMuscle: {
      zh: '三角肌后束、中斜方肌',
      en: 'Rear Deltoid & Mid Traps',
    },
    synergists: [
      { zh: '菱形肌', en: 'Rhomboids' },
      { zh: '小圆肌 / 冈下肌', en: 'Teres Minor / Infraspinatus' },
      { zh: '斜方肌下束', en: 'Lower Trapezius' },
    ],
    views: [
      {
        id: 'rear',
        shortLabel: { zh: '背面展臂', en: 'Rear' },
        caption: { zh: '水平外展后束与上背 · REAR VIEW', en: 'REAR VIEW · HORIZONTAL ABDUCTION' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面贴胸', en: 'Side' },
        caption: { zh: '胸口贴垫与平肩轨迹 · SIDE VIEW', en: 'SIDE VIEW · CHEST SUPPORTED' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍弧轨', en: 'Top' },
        caption: { zh: '双翼圆弧展开轨迹 · TOP VIEW', en: 'TOP VIEW · DUAL SWING ARMS' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '正握横把', en: 'Grip' },
        caption: { zh: '掌心向下正握横把 · GRIP DETAIL', en: 'GRIP · PRONATED OVERHAND BAR' },
      },
    ],
    cues: [
      {
        title: { zh: '调座贴胸', en: 'Seat Height & Chest Pad' },
        detail: {
          zh: '调整座高使双臂前伸时握把与肩同高或略低，面向胸托垫坐稳，双脚宽距踩实、核心微收。',
          en: 'Set the seat so the handles align at or just below shoulder height. Brace feet wide and press chest firmly onto the pad.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '掌心正握', en: 'Pronated Overhand Grip' },
        detail: {
          zh: '选用上方水平横把，掌心向下自然正握（虚握减压更佳），手肘保持约 165°–175° 微屈伸展。',
          en: 'Take a pronated overhand grip (palms facing down) on the upper horizontal handles with elbows nearly straight (~165°–175°).',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '向远划弧', en: 'Sweep Wide Outward' },
        detail: {
          zh: '沉肩避免耸肩，想象把双手朝左右墙面远端划弧展开至与肩平齐或微过肩线，重点发力三角肌后束与中背。',
          en: 'Depress your shoulders and sweep both hands wide outward in a broad arc to shoulder plane, targeting rear delts and mid-back.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '慢放不停顿泄力', en: 'Controlled Negative Return' },
        detail: {
          zh: '展开到位时短暂停顿 1 秒挤压后束与中斜方肌，随后缓慢控制回放至前方但不让配重完全落底撞击。',
          en: 'Pause 1 second at full horizontal abduction to squeeze rear delts and mid-traps, then resist slowly back without resting the stack.',
        },
        viewId: 'top',
      },
    ],
  },
  {
    id: 'single-arm-cable-rear-delt',
    group: 'shoulders',
    name: {
      zh: '单臂高位绳索后束飞鸟',
      en: 'Single-Arm High-Cable Rear Delt Fly',
    },
    primaryMuscle: {
      zh: '三角肌后束',
      en: 'Rear Deltoid',
    },
    synergists: [
      { zh: '冈下肌 / 小圆肌', en: 'Infraspinatus / Teres Minor' },
      { zh: '中斜方肌', en: 'Middle Trapezius' },
      { zh: '菱形肌', en: 'Rhomboids' },
    ],
    views: [
      {
        id: 'rear',
        shortLabel: { zh: '背面展臂', en: 'Rear' },
        caption: { zh: '高位扶架单臂水平外展 · REAR VIEW', en: 'REAR VIEW · HIGH-CABLE REAR DELT' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍斜弧', en: 'Top' },
        caption: { zh: '俯拍跨胸斜后展开弧轨 · TOP VIEW', en: 'TOP VIEW · CROSS-BODY ARC' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '正手握把', en: 'Grip' },
        caption: { zh: '正手握单把（手背朝上） · GRIP DETAIL', en: 'GRIP · PRONATED OVERHAND D-HANDLE' },
      },
    ],
    cues: [
      {
        title: { zh: '高位调轮', en: 'High Pulley Setup' },
        detail: {
          zh: '将滑轮调至头顶或略高于肩的高位孔，非发力手稳握立柱铁杆，身体锁紧不要扭转借力。',
          en: 'Set the pulley just above shoulder/head height. Hold the upright column firmly with your free hand to lock your torso.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '正手握把', en: 'Overhand Pronated Grip' },
        detail: {
          zh: '发力手采用正手握住单 D 握把（掌心朝下、手背朝上），手腕保持中立直线，不要勾腕或反握。',
          en: 'Take an overhand (pronated) grip on the single D-handle with palm facing down and knuckles up, keeping your wrist neutral.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '顺丝外扫', en: 'Sweep Across & Outward' },
        detail: {
          zh: '手肘微屈锁定，沿三角肌后束肌纤维走向从对侧胸前斜向外后展开至与肩平齐或微过肩线。',
          en: 'With a soft-locked elbow, sweep outward from across the chest along the rear-delt line until aligned with or just past your shoulder.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '停顿慢放', en: 'Peak Pause & Controlled Return' },
        detail: {
          zh: '展开至后束最紧点停顿 1 秒，再慢速沿原弧线回放到胸前拉长后束；完成整组后换另一侧。',
          en: 'Pause 1 second at full rear-delt contraction, then resist slowly back across your chest. Complete all reps before switching sides.',
        },
        viewId: 'rear',
      },
    ],
  },
  {
    id: 'single-arm-underhand-cable-raise',
    group: 'shoulders',
    name: {
      zh: '单臂反手绳索飞鸟',
      en: 'Single-Arm Underhand Cable Fly',
    },
    primaryMuscle: {
      zh: '三角肌后束、三角肌中束',
      en: 'Rear & Lateral Deltoid',
    },
    synergists: [
      { zh: '冈下肌 / 小圆肌', en: 'Infraspinatus / Teres Minor' },
      { zh: '斜方肌中束', en: 'Middle Trapezius' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面斜拉', en: 'Front' },
        caption: { zh: '中低位滑轮斜上展开 · FRONT VIEW', en: 'FRONT VIEW · MID-LOW PULLEY' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面后束', en: 'Rear' },
        caption: { zh: '背面后中束同步发力 · REAR VIEW', en: 'REAR VIEW · DELT CONTRACTION' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '反手握把', en: 'Grip' },
        caption: { zh: '反手掌心朝上握法 · GRIP DETAIL', en: 'GRIP · SUPINATED UNDERHAND' },
      },
    ],
    cues: [
      {
        title: { zh: '中低位调轮', en: 'Waist-Height Pulley Setup' },
        detail: {
          zh: '将滑轮调至腰髋高度（中低位孔），非发力手稳握立柱铁杆，身体锁稳保持侧立姿态。',
          en: 'Set the pulley to waist/hip height. Brace firmly on the steel upright with your free hand to stabilize your torso.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '反手握把', en: 'Underhand Supinated Grip' },
        detail: {
          zh: '采用反手握住绳索端头/单把（掌心朝上或朝向自己，拇指朝外），手腕保持中立避免翻腕借力。',
          en: 'Use an underhand (supinated) grip with your palm facing up and thumb outward, keeping your wrist neutral.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '斜上外展', en: 'Sweep Out & Slightly Up' },
        detail: {
          zh: '从对侧腹前起始，沿斜向上的直线将手臂向外上方展开至平肩或略高于肩，保持拉索全程绷紧。',
          en: 'Sweep outward and slightly upward from across your waist until aligned at or just above shoulder height with constant cable tension.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '控速换侧', en: 'Pause & Switch Sides' },
        detail: {
          zh: '顶峰挤压三角肌后束与中束 1 秒，再慢速沿原弧线回放至腰前；完成一侧整组后换另一侧。',
          en: 'Pause 1 second at peak contraction to squeeze the rear and lateral delts, then resist back slowly. Complete one side before switching.',
        },
        viewId: 'rear',
      },
    ],
  },
  {
    id: 'dumbbell-lateral-raise',
    group: 'shoulders',
    name: {
      zh: '哑铃侧平举（哑铃飞鸟）',
      en: 'Dumbbell Lateral Raise',
    },
    primaryMuscle: {
      zh: '三角肌中束',
      en: 'Lateral Deltoid',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '斜方肌上束', en: 'Upper Trapezius' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面抬臂', en: 'Front' },
        caption: { zh: '正面外展齐肩 · FRONT VIEW', en: 'FRONT VIEW · LATERAL ABDUCTION' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍肩胛面', en: 'Top' },
        caption: { zh: '25°–30° 肩胛骨平面 · TOP VIEW', en: 'TOP VIEW · SCAPULAR PLANE' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面微倾', en: 'Side' },
        caption: { zh: '躯干微倾防借力 · SIDE VIEW', en: 'SIDE VIEW · SLIGHT LEAN' },
      },
    ],
    cues: [
      {
        title: { zh: '微倾稳姿', en: 'Stable Slight Lean' },
        detail: {
          zh: '双脚与肩同宽站稳，膝盖微屈、躯干略向前倾约 8°–10°，全程核心收紧不借力晃身。',
          en: 'Stand shoulder-width with soft knees and an 8°–10° forward lean; keep your core braced with zero swing.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肩胛平面', en: 'Scapular Plane Path' },
        detail: {
          zh: '双臂并非向正两侧直抬，而是略向前约 25°–30°（肩胛骨平面）外展，减少肩峰挤压。',
          en: 'Raise slightly forward (~25°–30° in the scapular plane) rather than dead-sideways to protect the shoulder joint.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '沉肩微屈肘', en: 'Depress Shoulders & Soft Elbows' },
        detail: {
          zh: '全程主动沉肩不耸肩，手肘保持约 15°–20° 自然微屈，用肘部向两侧远端带动抬起。',
          en: 'Keep shoulders depressed with a 15°–20° elbow bend, leading outward through the elbows rather than shrugging.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '齐肩控落', en: 'Shoulder-Height Pause & Control' },
        detail: {
          zh: '抬至与肩同高或略低于肩时微停顿挤压三角肌中束，随后慢速控落至大腿外侧保持张力。',
          en: 'Pause briefly at shoulder height to squeeze the lateral delts, then lower slowly under control.',
        },
        viewId: 'front',
      },
    ],
  },
  {
    id: 'smith-shoulder-press',
    group: 'shoulders',
    name: {
      zh: '史密斯机坐姿推举',
      en: 'Seated Smith Machine Overhead Press',
    },
    primaryMuscle: {
      zh: '三角肌前束、中束',
      en: 'Anterior & Lateral Deltoids',
    },
    synergists: [
      { zh: '肱三头肌', en: 'Triceps Brachii' },
      { zh: '斜方肌上束', en: 'Upper Trapezius' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面推举', en: 'Front' },
        caption: { zh: '正面导轨推举 · FRONT VIEW', en: 'FRONT VIEW · GUIDED PRESS' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '微倾靠背与导轨 · SIDE VIEW', en: 'SIDE VIEW · BENCH & RAIL' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面视角', en: 'Rear' },
        caption: { zh: '对称发力与肘位 · REAR VIEW', en: 'REAR VIEW · SYMMETRIC PRESS' },
      },
    ],
    cues: [
      {
        title: { zh: '调凳贴背', en: 'Set Bench & Anchor Back' },
        detail: {
          zh: '将调节凳调至约 75°–80° 置于导轨下方，腰背贴稳靠垫，双脚分开踩实地面。',
          en: 'Set the bench to ~75°–80° under the Smith rail, keep your back anchored, and plant both feet wide.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '正握略宽', en: 'Overhand Grip Width' },
        detail: {
          zh: '正握杠铃略宽于肩，下放至下巴/上胸处时双侧小臂尽量保持垂直地面、手腕中立不后折。',
          en: 'Take an overhand grip slightly wider than shoulder width so forearms stay vertical at the bottom.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '顺轨上推', en: 'Press Along the Rail' },
        detail: {
          zh: '顺导轨垂直向上推起，双肘略微前收位于肩胛平面，推至顶峰肘部保留微屈不锁死。',
          en: 'Press smoothly up the guided rail with elbows slightly forward, stopping just short of hard lockout.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '控速下放', en: 'Controlled Lowering' },
        detail: {
          zh: '慢速控制下放至下巴至锁骨附近充分拉长三角肌，避免借力塌腰或反弹推起。',
          en: 'Lower slowly to chin/clavicle level without arching your lower back or bouncing out of the bottom.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'ez-bar-upright-row',
    group: 'shoulders',
    name: {
      zh: '曲杆杠铃提拉（直立划船）',
      en: 'EZ-Bar Upright Row',
    },
    primaryMuscle: {
      zh: '三角肌中束、前束',
      en: 'Lateral & Anterior Deltoids',
    },
    synergists: [
      { zh: '斜方肌上束', en: 'Upper Trapezius' },
      { zh: '肱二头肌', en: 'Biceps Brachii' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面提拉', en: 'Front' },
        caption: { zh: '曲杆高肘提拉 · FRONT VIEW', en: 'FRONT VIEW · HIGH ELBOWS' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面贴身', en: 'Side' },
        caption: { zh: '贴身垂直轨迹 · SIDE VIEW', en: 'SIDE VIEW · CLOSE PATH' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '正握曲杆', en: 'Grip' },
        caption: { zh: 'W 形曲杆正握 · EZ-BAR GRIP', en: 'EZ-BAR · OVERHAND GRIP' },
      },
    ],
    cues: [
      {
        title: { zh: '正握曲杆', en: 'Overhand EZ-Bar Grip' },
        detail: {
          zh: '双脚与肩同宽站稳，双手正握曲杆内侧斜段（略窄于肩或与肩同宽），手腕自然顺杆不外折。',
          en: 'Stand shoulder-width and take an overhand grip on the inner angled bends of the EZ-bar with neutral wrists.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '肘部领拉', en: 'Lead with the Elbows' },
        detail: {
          zh: '发力时由双肘向两侧上方带动提起，全程保持肘部明显高于手腕，避免用手臂硬掰。',
          en: 'Drive the elbows up and out to the sides so they stay clearly higher than the wrists throughout the pull.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '贴身上提', en: 'Keep Bar Close to Torso' },
        detail: {
          zh: '曲杆紧贴身体前侧垂直上提至中上胸高度即可停顿挤压三角肌，不必强拉至下巴以护肩。',
          en: 'Pull the EZ-bar straight up close to your body to mid-upper chest height to squeeze the delts safely.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '稳干控落', en: 'Stable Core & Slow Lower' },
        detail: {
          zh: '全程收紧核心、避免前后晃身或耸肩借力，慢速控制下放回大腿前侧保持张力。',
          en: 'Keep your core braced with zero torso swing or shrugging, lowering slowly under full control.',
        },
        viewId: 'front',
      },
    ],
  },
  {
    id: 'standing-machine-lateral-raise',
    group: 'shoulders',
    name: {
      zh: '站姿器械侧平举',
      en: 'Standing Machine Lateral Raise',
    },
    primaryMuscle: {
      zh: '三角肌中束',
      en: 'Lateral Deltoid',
    },
    synergists: [
      { zh: '三角肌前束', en: 'Anterior Deltoid' },
      { zh: '斜方肌上束', en: 'Upper Trapezius' },
    ],
    views: [
      {
        id: 'rear',
        shortLabel: { zh: '背面外展', en: 'Rear' },
        caption: { zh: '固定弧轨外展 · REAR VIEW', en: 'REAR VIEW · GUIDED 90° ARC' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面站姿', en: 'Side' },
        caption: { zh: '稳定躯干与配重 · SIDE VIEW', en: 'SIDE VIEW · CONSTANT TENSION' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍轨迹', en: 'Top' },
        caption: { zh: '肩胛面固定弧线 · TOP VIEW', en: 'TOP VIEW · LATERAL ARC' },
      },
    ],
    cues: [
      {
        title: { zh: '踏板站稳', en: 'Stand Tall on Platform' },
        detail: {
          zh: '双脚并拢或微开踩稳防滑站立踏板，膝盖微屈、躯干直立收紧核心，避免后仰借力。',
          en: 'Plant both feet firmly on the non-slip platform with soft knees and an upright braced torso.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '沉肩微屈肘', en: 'Depress Shoulders & Soft Elbows' },
        detail: {
          zh: '握住双侧活动握把，主动沉肩不耸肩，双肘保持自然微屈沿器械弧轨向外推展。',
          en: 'Grip both pivoting handles, keep shoulders down, and maintain a slight elbow bend along the arc.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '外展齐肩', en: 'Raise to Shoulder Level' },
        detail: {
          zh: '沿固定圆弧向两侧平稳抬至与肩同高（约 90°）短暂顶峰停顿，集中挤压三角肌中束。',
          en: 'Sweep outward along the guided arc to shoulder level (~90°) and pause briefly to squeeze the lateral delts.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '持续张力', en: 'Maintain Constant Tension' },
        detail: {
          zh: '慢速控制下放，底部在配重完全落底前即开启下一次抬起，让中束全程保持张力。',
          en: 'Lower slowly under control and start the next rep just before the stack touches down.',
        },
        viewId: 'top',
      },
    ],
  },
  {
    id: 'selectorized-shoulder-press',
    group: 'shoulders',
    name: {
      zh: '坐姿插销分动推举',
      en: 'Selectorized Converging Shoulder Press',
    },
    primaryMuscle: {
      zh: '三角肌前束、中束',
      en: 'Anterior & Lateral Deltoids',
    },
    synergists: [
      { zh: '肱三头肌', en: 'Triceps Brachii' },
      { zh: '斜方肌上束', en: 'Upper Trapezius' },
    ],
    views: [
      {
        id: 'front',
        shortLabel: { zh: '正面推举', en: 'Front' },
        caption: { zh: '双臂独立聚拢 · FRONT VIEW', en: 'FRONT VIEW · CONVERGING PRESS' },
      },
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '微斜靠背弧轨 · SIDE VIEW', en: 'SIDE VIEW · GUIDED OVERHEAD' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍聚拢', en: 'Top' },
        caption: { zh: '肩胛面弧线上推 · TOP VIEW', en: 'TOP VIEW · SCAPULAR CONVERGE' },
      },
    ],
    cues: [
      {
        title: { zh: '调座齐肩', en: 'Adjust Seat & Anchor Back' },
        detail: {
          zh: '调整座椅高度使握把起始位大致平齐下巴至肩上沿，腰背贴实靠垫、双脚踩稳。',
          en: 'Adjust seat height so handles align near chin/shoulder level with back anchored and feet planted.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '沉肩垂直小臂', en: 'Vertical Forearms' },
        detail: {
          zh: '双手抓握外侧正握横把，手腕保持中立挺直，下方蓄力时小臂尽量垂直地面不内扣。',
          en: 'Grip the outer horizontal handles with straight wrists and keep forearms vertical at the bottom.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '弧线聚拢推起', en: 'Converging Overhead Arc' },
        detail: {
          zh: '沿固定蓝色摇臂向斜上方自然聚拢推起，发力时主动沉肩、双肘微前收位于肩胛平面。',
          en: 'Press upward along the converging overhead arc while keeping shoulders down and elbows slightly forward.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '顶峰不锁死', en: 'Soft Lockout & Control' },
        detail: {
          zh: '推至顶端时肘关节保留微屈不完全锁死，随后慢速控制还原至起始位保持三角肌张力。',
          en: 'Stop just short of elbow lockout at the top, then lower smoothly under full deltoid control.',
        },
        viewId: 'front',
      },
    ],
  },
  {
    id: 'cable-rear-delt-row',
    group: 'shoulders',
    name: {
      zh: '俯身低位绳索后束划船',
      en: 'Bent-Over Low Cable Rear Delt Row',
    },
    primaryMuscle: {
      zh: '三角肌后束',
      en: 'Posterior Deltoid (Rear Delt)',
    },
    synergists: [
      { zh: '中斜方肌', en: 'Mid Trapezius' },
      { zh: '菱形肌', en: 'Rhomboids' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面轨迹', en: 'Side' },
        caption: { zh: '俯身低位高肘拉 · SIDE VIEW', en: 'SIDE VIEW · HIGH-ELBOW PULL' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍展肘', en: 'Top' },
        caption: { zh: '75°–85° 展肘孤立后束 · TOP VIEW', en: 'TOP VIEW · 80° ELBOW FLARE' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面后束', en: 'Rear' },
        caption: { zh: '三角肌后束收缩 · REAR VIEW', en: 'REAR VIEW · REAR DELTS' },
      },
    ],
    cues: [
      {
        title: { zh: '低滑轮俯身', en: 'Low Pulley & 50° Hinge' },
        detail: {
          zh: '将滑轮调至最低位接短弯把，面向滑轮微屈膝、屈髋俯身约 45°–55°，保持腰背平直稳定。',
          en: 'Set pulley to the lowest notch with a short bar, hinge ~45°–55° with soft knees and flat back.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '大臂外展 80°', en: 'Flare Elbows ~75°–85°' },
        detail: {
          zh: '关键区别于练背：拉起时双肘向外大角度展开（约 75°–85°）而非贴近肋部，孤立刺激后束。',
          en: 'Unlike lat rows, flare elbows wide (~75°–85° from torso) so the rear delts take the primary load.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '拉向胸上侧', en: 'Pull High Toward Chest' },
        detail: {
          zh: '沿拉索方向将短把提拉至上腹至下胸前侧，大臂外拉至接近与地面/背部平齐时微停顿。',
          en: 'Pull the handle high toward your upper chest/sternum until upper arms align with your torso.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '防借力控落', en: 'Zero Torso Swing' },
        detail: {
          zh: '全程固定俯身角度不借力起身晃动，慢速顺绳索方向控制回放至前下方保持张力。',
          en: 'Keep torso angle locked with zero momentum, lowering smoothly along the cable line.',
        },
        viewId: 'side',
      },
    ],
  },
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
        title: { zh: '腋贴垫边', en: 'Align Elbows & Pad' },
        detail: {
          zh: '调好座椅使腋窝贴合斜垫上沿，大臂后侧稳贴垫面，双肘对齐器械旋转轴心。',
          en: 'Set seat height so your armpits rest over the top edge and your elbows align with the cam pivot.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '反握活动把', en: 'Supinated Swivel Grip' },
        detail: {
          zh: '掌心朝上自然握住中央活动弯把，手腕保持中立挺直不向后折，全程避免借力翻腕。',
          en: 'Take a supinated grip on the swivel handles with wrists straight and neutral throughout.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '孤立弯举', en: 'Strict Biceps Curl' },
        detail: {
          zh: '上背与大臂全程贴紧斜垫，仅靠屈肘发力向上弯举，顶峰短暂停顿挤压肱二头肌。',
          en: 'Keep upper arms pinned to the pad and curl strictly through the elbows, pausing at peak contraction.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '控速不锁死', en: 'Controlled Lowering' },
        detail: {
          zh: '慢速控制下放拉长肱二头肌，底部保留微屈不完全锁死肘关节，保持持续张力。',
          en: 'Lower slowly under control and stop just short of full elbow lockout to keep constant tension.',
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
        title: { zh: '高位微倾', en: 'High Pulley & Slight Lean' },
        detail: {
          zh: '将滑轮调至高位，面向龙门架近距离站稳、微屈膝，躯干微微前倾约 10°–15° 稳住重心。',
          en: 'Set the pulley high, stand close with soft knees, and hold a slight 10°–15° forward torso lean.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '大臂锁肋', en: 'Pin Upper Arms to Ribs' },
        detail: {
          zh: '大臂全程垂直贴紧身体两侧，仅靠肘关节单一轴心做屈伸，避免前后甩肩借力。',
          en: 'Lock your upper arms firmly to your sides and hinge strictly at the elbows without shoulder swing.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '正手掌压', en: 'Overhand Neutral Grip' },
        detail: {
          zh: '与肩同宽正手握住直杆（手腕保持中立直线），通过掌根顺势向下压至手臂完全伸直。',
          en: 'Grip the straight bar shoulder-width overhand with neutral wrists, driving down through the palms to lockout.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '顶峰挤压', en: 'Lockout Squeeze & Control' },
        detail: {
          zh: '压至大腿前侧完全伸肘时停顿 1 秒挤压肱三头肌，随后慢速控回至肘角略过 90°。',
          en: 'Pause 1 second at full elbow extension to squeeze the triceps, then resist slowly back past 90°.',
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
        title: { zh: '仰卧稳住身体', en: 'Set up on the bench' },
        detail: {
          zh: '头、上背与臀部贴稳平凳，双脚踩实地面。双手窄握曲杆内侧斜段，将杠铃举至肩部上方。',
          en: 'Support your head, upper back and hips on a flat bench with both feet planted. Take a narrow grip on the inner angled sections and hold the bar above your shoulders.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '握牢曲杆', en: 'Wrap your grip' },
        detail: {
          zh: '四指和拇指环握杠杆，手腕与前臂自然对齐。利用曲杆斜角找到舒适握位，避免手腕后折。',
          en: 'Wrap your fingers and thumbs around the angled grips. Align your wrists with your forearms and choose a comfortable angle without bending your wrists back.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '屈肘慢放', en: 'Lower by bending the elbows' },
        detail: {
          zh: '大臂保持相对稳定，双肘自然朝前。屈肘缓慢将杠铃降至额头附近的舒适位置，保留间隙，避免碰到头部。',
          en: 'Keep your upper arms relatively steady and your elbows pointing forward. Bend your elbows slowly, stopping at a comfortable position near your forehead with clearance from your head.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '伸肘抬起', en: 'Extend under control' },
        detail: {
          zh: '以伸肘带动杠铃回到起始位，顶端不要猛烈锁肘。保持身体和肩部稳定，不用摆臂或挺腰甩起。',
          en: 'Extend your elbows to return to the start without snapping them into lockout. Keep your torso and shoulders steady throughout.',
        },
        viewId: 'side',
      },
    ],
  },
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
        title: { zh: '卡稳脚踝贴紧肘垫', en: 'Lock Shins & Elbow Pads' },
        detail: {
          zh: '双脚踩实前置踏板，小腿稳卡双黑色滚垫；双肘压实左右肘垫，双手轻握上方圆球握把避免手臂代偿。',
          en: 'Plant feet on the footboard behind both ankle rollers, rest elbows firmly on the pads, and hold the overhead grips lightly.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '吐气卷胸而非弯腰', en: 'Exhale & Curl the Ribcage' },
        detail: {
          zh: '想象把胸口与肋骨下缘向骨盆方向卷拢，感受腹直肌主动缩短；避免僵直背靠前俯身做髋屈代偿。',
          en: 'Exhale and flex your thoracic spine to pull your ribs down toward your pelvis rather than hinging stiffly at the hips.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '顶峰挤压停顿', en: 'Squeeze & Pause at Bottom' },
        detail: {
          zh: '卷至腹肌最大收缩位停顿 1 秒，保持下巴微收不猛拽颈部，后侧挂片随卷腹平稳抬升。',
          en: 'Pause 1 second at peak abdominal contraction with chin tucked softly, lifting the rear plates smoothly.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '慢放保留张力', en: 'Slow Return Under Tension' },
        detail: {
          zh: '吸气慢速还原至腹直肌充分拉长但未彻底放松撞片，全程维持核心持续张力。',
          en: 'Inhale and uncurl slowly to a controlled stretch without letting the plates slam down between reps.',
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
        title: { zh: '贴背握稳', en: 'Brace Back & Handles' },
        detail: {
          zh: '后背贴紧靠垫，双手紧握两侧竖把手，双脚稳勾中央横杠并保持杠铃片居中悬垂。',
          en: 'Press your back against the pad, grip both upright handles firmly, and hook both feet under the center foot bar.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '卷动骨盆', en: 'Curl the Pelvis Upward' },
        detail: {
          zh: '举腿过程主动呼气并刻意将尾骨向上卷起（骨盆后倾），避免单纯用髋屈肌甩腿借力。',
          en: 'Exhale and actively curl your tailbone upward (posterior pelvic tilt) instead of merely swinging with hip flexors.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '控制高度', en: 'Lift Past Horizontal' },
        detail: {
          zh: '将双膝稳步提至水平线略高处，顶峰短暂停顿挤压腹直肌下段与中段。',
          en: 'Raise both knees to or just above horizontal and pause briefly at peak lower-ab contraction.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '慢速下放', en: 'Controlled Negative Descent' },
        detail: {
          zh: '慢速控制放下双腿并保持腹部持续紧张，底部不要彻底松懈或借惯性回弹。',
          en: 'Lower smoothly under control without letting the legs drop or bouncing into the next rep.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'lying-leg-curl',
    group: 'legs',
    name: {
      zh: '俯卧器械腿弯举',
      en: 'Lying Machine Leg Curl',
    },
    primaryMuscle: {
      zh: '腘绳肌（大腿后侧）',
      en: 'Hamstrings',
    },
    synergists: [
      { zh: '腓肠肌（小腿辅助）', en: 'Gastrocnemius' },
      { zh: '臀大肌（骨盆稳定）', en: 'Glutes' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面弯举', en: 'Side' },
        caption: { zh: '屈髋贴垫与配重联动弯举 · SIDE VIEW', en: 'SIDE VIEW · PRONE LEG CURL' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面后侧', en: 'Rear' },
        caption: { zh: '双侧腘绳肌对称收缩 · REAR VIEW', en: 'REAR VIEW · HAMSTRINGS FOCUS' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '对齐特写', en: 'Cue' },
        caption: { zh: '膝盖对齐转轴与跟腱滚垫位 · SETUP CUE', en: 'CUE · PIVOT & ROLLER SETUP' },
      },
    ],
    cues: [
      {
        title: { zh: '膝盖对齐转轴', en: 'Align Knees with Pivot' },
        detail: {
          zh: '俯卧贴紧斜垫，让双膝恰好位于垫缘外侧并正对器械旋转轴心，脚踝滚垫置于跟腱上方小腿下端。',
          en: 'Lie prone with knees just off the pad edge aligned directly to the machine pivot axle, and the roller just above your Achilles.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '压髋握把防翘臀', en: 'Pin Hips & Grip Handles' },
        detail: {
          zh: '双手稳握前方两侧把手，主动收腹并将骨盆牢牢压在折角垫上，严禁弯举时翘臀塌腰借力。',
          en: 'Grip both front handles and brace your core to keep your hips glued flat to the angled pad—no butt lift or lower-back arch.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '全幅度屈膝挤压', en: 'Full Curl & Peak Squeeze' },
        detail: {
          zh: '由腘绳肌发力将双脚跟向臀部方向顺滑勾起，顶峰停顿 1 秒感受大腿后侧强烈收缩。',
          en: 'Curl your heels smoothly toward your glutes through full range and pause 1 second at peak hamstring contraction.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '慢放控住张力', en: 'Slow Negative Return' },
        detail: {
          zh: '慢速控制下放至双腿接近伸直但配重尚未撞底落稳，保持腘绳肌持续张力。',
          en: 'Lower slowly under control just short of full lockout without letting the weight stack slam between reps.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'machine-split-squat',
    group: 'legs',
    name: {
      zh: '滑轨器械保加利亚分腿蹲（单侧）',
      en: 'Machine Sliding Split Squat (Unilateral)',
    },
    primaryMuscle: {
      zh: '股四头肌、臀大肌（单腿主导）',
      en: 'Quads & Glutes (Single-Leg)',
    },
    synergists: [
      { zh: '腘绳肌', en: 'Hamstrings' },
      { zh: '臀中肌（骨盆稳定）', en: 'Gluteus Medius' },
      { zh: '核心稳定肌群', en: 'Core Stabilizers' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面滑轨', en: 'Side' },
        caption: { zh: '前腿固定负重与后脚滑轨后移 · SIDE VIEW', en: 'SIDE VIEW · SLIDING RAIL SPLIT SQUAT' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面单腿', en: 'Front' },
        caption: { zh: '双肩垫负重与单侧切换 · FRONT VIEW', en: 'FRONT VIEW · UNILATERAL SWITCH' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '前腿力线', en: 'Cue' },
        caption: { zh: '髋-膝-脚尖垂直对齐防内扣 · ALIGNMENT', en: 'CUE · STACKED FRONT LEG' },
      },
    ],
    cues: [
      {
        title: { zh: '前脚踩死后脚搭轨', en: 'Anchor Front, Glide Rear' },
        detail: {
          zh: '前脚整脚踩实固定底板（小腿轻靠挡垫），后脚轻放于滑轨滑板上，双手抓稳前方竖把辅助平衡。',
          en: 'Plant the working foot flat on the front deck against the calf pad, rest the rear foot lightly on the slider, and grip both handles.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '单腿主导下蹲', en: 'Load 80%+ on Front Leg' },
        detail: {
          zh: '随白弧肩垫下沉，后脚顺着双镀铬导轨自然向后滑出；把 80% 以上重心压在前腿脚掌与脚跟上，下蹲至前大腿近水平。',
          en: 'Glide the rear slider smoothly back as you drop into a deep lunge, keeping 80%+ of the load through the front foot until the thigh nears parallel.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '髋膝踝垂直对齐', en: 'Track Knee Over Toe' },
        detail: {
          zh: '正面观察确保前腿膝关节始终对准脚尖方向、杜绝内扣或骨盆歪斜，可点击右上角切换左/右腿对照。',
          en: 'Keep the working knee aligned straight over your toes with square hips—use the Left/Right toggle to review both sides.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '完成整组再换腿', en: 'Finish Full Set, Then Switch' },
        detail: {
          zh: '前腿脚跟发力垂直蹬起至微屈站位，完成单侧整组次数后再换另一条腿执行相同重量与幅度。',
          en: 'Drive smoothly through the front heel to a soft standing finish. Complete all reps on one leg before switching sides.',
        },
        viewId: 'grip',
      },
    ],
  },
  {
    id: 'seated-calf-raise',
    group: 'legs',
    name: {
      zh: '坐姿挂片提踵',
      en: 'Plate-Loaded Seated Calf Raise',
    },
    primaryMuscle: {
      zh: '比目鱼肌（屈膝主导）',
      en: 'Soleus (Bent-Knee Dominant)',
    },
    synergists: [
      { zh: '腓肠肌', en: 'Gastrocnemius' },
      { zh: '胫骨后肌 / 趾屈肌', en: 'Tibialis Posterior / Flexors' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面提踵', en: 'Side' },
        caption: { zh: '屈膝压垫与挂片力臂联动 · SIDE VIEW', en: 'SIDE VIEW · NAUTILUS LEVER' },
      },
      {
        id: 'rear',
        shortLabel: { zh: '背面小腿', en: 'Rear' },
        caption: { zh: '双侧比目鱼肌对称发力 · REAR VIEW', en: 'REAR VIEW · SOLEUS SQUEEZE' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '足掌支点', en: 'Cue' },
        caption: { zh: '前脚掌踩杠与全幅度脚踝活动 · ROM CUE', en: 'CUE · FULL ANKLE ROM' },
      },
    ],
    cues: [
      {
        title: { zh: '调垫压稳大腿', en: 'Lock Knee Pads on Thighs' },
        detail: {
          zh: '前脚掌踩稳踏杠边缘，调整双膝靠垫高度紧贴大腿前端，握稳上方横杆并前推安全拨杆解锁。',
          en: 'Place balls of feet on the block edge, set the dual knee pads snug over lower thighs, and push the safety handle free.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '沉跟充分拉伸', en: 'Full Heel Drop Stretch' },
        detail: {
          zh: '慢速将脚跟沉至踏杠水平面以下并停顿 1 秒，彻底拉长小腿后侧与跟腱，切勿靠弹性猛弹起跳。',
          en: 'Lower heels fully below the foot bar and pause 1 second for a deep stretch—avoid bouncing with the Achilles tendon.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '踮脚顶峰挤压', en: 'Drive High & Squeeze' },
        detail: {
          zh: '由前脚掌发力将膝垫与前侧挂片垂直推至最高点，顶峰停顿挤压比目鱼肌与小腿后侧 1 秒。',
          en: 'Drive smoothly through the balls of your feet to lift the pads and plate to peak height, pausing 1 second to squeeze.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '完组回锁拨杆', en: 'Re-Engage Safety Stop' },
        detail: {
          zh: '完成最后一次提踵后将安全拨杆拉回锁定卡位，再缓缓放下脚跟并起身，安全卸下膝垫压力。',
          en: 'At the top of your last rep, pull the safety stop handle firmly back into the catch before exiting.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'seated-leg-press',
    group: 'legs',
    name: {
      zh: '坐姿器械腿举（倒蹬）',
      en: 'Seated Leg Press',
    },
    primaryMuscle: {
      zh: '股四头肌',
      en: 'Quadriceps',
    },
    synergists: [
      { zh: '臀大肌', en: 'Glutes' },
      { zh: '腘绳肌', en: 'Hamstrings' },
      { zh: '小腿肌群', en: 'Calves' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面推轨', en: 'Side' },
        caption: { zh: '固定踏板与座椅斜轨后推 · SIDE VIEW', en: 'SIDE VIEW · SLIDING SEAT CARRIAGE' },
      },
      {
        id: 'top',
        shortLabel: { zh: '俯拍膝轨', en: 'Top' },
        caption: { zh: '双膝对准脚尖对称发力 · TOP VIEW', en: 'TOP VIEW · KNEE TRACKING' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '踏板足位', en: 'Cue' },
        caption: { zh: '整脚发力与偏重分区 · STANCE CUE', en: 'CUE · FOOTPLATE STANCE' },
      },
    ],
    cues: [
      {
        title: { zh: '调座稳贴靠背', en: 'Adjust Seat & Brace Back' },
        detail: {
          zh: '拉动座下红色卡扣调节起始距，使屈膝约 90°；腰背与臀部全程紧贴靠垫，双手握牢两侧把手防翘臀。',
          en: 'Adjust the seat latch so knees bend ~90° at the start. Keep hips and back glued to the pad while gripping both side handles.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '整脚踩实分侧偏重', en: 'Whole-Foot Stance & Bias' },
        detail: {
          zh: '双脚与肩同宽踩稳防滑踏板，脚尖微外展约 10°–15°；脚位偏低偏重股四头肌，偏高则更多调动臀腿后侧。',
          en: 'Plant feet shoulder-width with toes flared ~10°–15°. Lower placement biases quads; higher placement recruits more glutes and hamstrings.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '膝对脚尖蹬轨', en: 'Drive Seat Back Along Rail' },
        detail: {
          zh: '整脚底与脚跟均匀发力推动座椅沿斜轨向后上方滑移，膝关节全程顺着脚尖方向伸展，杜绝内扣。',
          en: 'Drive evenly through mid-foot and heels to slide the seat back along the rails, tracking knees straight over toes.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '顶部保留微屈', en: 'Soft Lockout & Control' },
        detail: {
          zh: '蹬至双腿接近伸直时保留微屈、切勿猛锁死膝关节；随后慢速还原至配重即将相碰前再启动下一次。',
          en: 'Stop just short of locking out your knees at full extension, then lower slowly under control without slamming the stack.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'seated-leg-extension',
    group: 'legs',
    name: {
      zh: '坐姿腿屈伸',
      en: 'Seated Leg Extension',
    },
    primaryMuscle: {
      zh: '股四头肌',
      en: 'Quadriceps Femoris',
    },
    synergists: [
      { zh: '膝周稳定肌群', en: 'Knee Stabilizers' },
      { zh: '胫骨前肌', en: 'Tibialis Anterior' },
    ],
    views: [
      {
        id: 'side',
        shortLabel: { zh: '侧面伸膝', en: 'Side' },
        caption: { zh: '膝轴对齐与配重联动 · SIDE VIEW', en: 'SIDE VIEW · PIVOT ALIGNMENT' },
      },
      {
        id: 'front',
        shortLabel: { zh: '正面发力', en: 'Front' },
        caption: { zh: '双侧股四头肌孤立伸膝 · FRONT VIEW', en: 'FRONT VIEW · BILATERAL QUADS' },
      },
      {
        id: 'grip',
        shortLabel: { zh: '对齐特写', en: 'Cue' },
        caption: { zh: '膝盖对齐转轴与脚垫位置 · SETUP CUE', en: 'CUE · PIVOT & PAD SETUP' },
      },
    ],
    cues: [
      {
        title: { zh: '对齐转轴', en: 'Align Knee with Pivot' },
        detail: {
          zh: '调整靠背前后位置，使坐稳后膝关节正对器械旋转转轴中心，脚踝滚垫置于脚背上方小腿下端。',
          en: 'Adjust the backrest so your knee centers directly on the machine pivot axle, with the roller pad just above your ankles.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '握把锁臀', en: 'Anchor Hips on Seat' },
        detail: {
          zh: '双手抓牢座椅两侧握把向下发力，将臀部与下背全程牢牢固定在座靠垫上，避免翘臀借力。',
          en: 'Pull down on the side handles to keep your glutes and lower back glued to the seat throughout the rep.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '脚尖微勾', en: 'Controlled Full Extension' },
        detail: {
          zh: '脚尖自然微勾，由股四头肌发力向上平稳伸直膝关节，顶峰短暂停顿 1 秒挤压大腿前侧。',
          en: 'Keep toes slightly pulled up, extend smoothly through the quads, and pause 1 second at peak contraction.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '慢放不停顿泄力', en: 'Slow Negative Return' },
        detail: {
          zh: '慢速控制下放至屈膝约 90°，不要让配重彻底落底撞击，保持股四头肌持续张力。',
          en: 'Lower slowly back to ~90° knee bend without letting the weight stack clang, maintaining constant quad tension.',
        },
        viewId: 'side',
      },
    ],
  },
  {
    id: 'barbell-back-squat',
    group: 'legs',
    name: { zh: '杠铃深蹲', en: 'Barbell Back Squat' },
    primaryMuscle: { zh: '股四头肌、臀大肌', en: 'Quadriceps & Glutes' },
    synergists: [
      { zh: '腘绳肌', en: 'Hamstrings' },
      { zh: '核心与竖脊肌', en: 'Core & Erector Spinae' },
    ],
    views: [
      { id: 'side', shortLabel: { zh: '侧面蹲起', en: 'Side' }, caption: { zh: '垂直足中杠轨 · SIDE VIEW', en: 'SIDE VIEW · MID-FOOT BAR PATH' } },
      { id: 'rear', shortLabel: { zh: '背面站距', en: 'Rear' }, caption: { zh: '高杠深蹲架站位 · REAR VIEW', en: 'REAR VIEW · HIGH-BAR SETUP' } },
      { id: 'front', shortLabel: { zh: '正面膝轨', en: 'Front' }, caption: { zh: '膝盖对准脚尖防内扣 · FRONT VIEW', en: 'FRONT VIEW · KNEE TRACKING' } },
    ],
    cues: [
      { title: { zh: '高杠稳扛', en: 'High-Bar Placement' }, detail: { zh: '杠铃稳放上斜方肌肉垫处，双手对称握杆并主动沉肩收紧上背。', en: 'Rest the bar firmly across the upper traps, grip symmetrically, and pull elbows down slightly to brace the upper back.' }, viewId: 'rear' },
      { title: { zh: '核心吸气', en: 'Brace the Core' }, detail: { zh: '双脚与肩同宽略外展约 15°，下蹲前腹式吸气锁住腹内压。', en: 'Stand shoulder-width with toes out ~15°. Take a deep breath into your belly to brace before descending.' }, viewId: 'rear' },
      { title: { zh: '垂直足中', en: 'Mid-Foot Bar Path' }, detail: { zh: '屈髋屈膝同步下蹲，保持杠铃沿垂直线落于足中上方，避免前倾塌腰。', en: 'Break at hips and knees together, keeping the bar path vertically over mid-foot.' }, viewId: 'side' },
      { title: { zh: '膝对脚尖', en: 'Drive Knees Out' }, detail: { zh: '下蹲与蹬起全程保持膝盖对准脚尖方向，避免膝内扣，整脚底均匀发力站起。', en: 'Track knees out over toes throughout both descent and ascent while driving evenly through mid-foot.' }, viewId: 'front' },
    ],
  },
  {
    id: 'reverse-hack-squat',
    group: 'legs',
    name: { zh: '反向哈克深蹲', en: 'Reverse Hack Squat' },
    primaryMuscle: { zh: '臀大肌、股四头肌', en: 'Glutes & Quadriceps' },
    synergists: [
      { zh: '腘绳肌', en: 'Hamstrings' },
      { zh: '核心肌群', en: 'Core' },
    ],
    views: [
      { id: 'side', shortLabel: { zh: '侧面轨迹', en: 'Side' }, caption: { zh: '面向器械斜轨蹲起 · SIDE VIEW', en: 'SIDE VIEW · FACING MACHINE' } },
      { id: 'front', shortLabel: { zh: '斜前视角', en: '3/4 Front' }, caption: { zh: '60° 斜轨透视与膝对脚尖 · 3/4 VIEW', en: '3/4 VIEW · 60° SLED INCLINE' } },
    ],
    cues: [
      { title: { zh: '面向器械', en: 'Face the Sled Pad' }, detail: { zh: '面向哈克机靠垫站立，双肩稳顶肩垫，双手扶稳上方把手，核心收紧。', en: 'Stand facing the sled pad, anchor shoulders firmly under the pads, and grip the handles.' }, viewId: 'side' },
      { title: { zh: '脚跟踩稳', en: 'Stable Foot Position' }, detail: { zh: '双脚踩稳斜踏板与肩同宽，脚尖微外展，膝盖始终对准脚尖方向。', en: 'Plant feet flat shoulder-width with toes slightly turned out and knees tracking over toes.' }, viewId: 'front' },
      { title: { zh: '屈髋后蹲', en: 'Control the Hip Hinge' }, detail: { zh: '顺着斜轨慢速屈髋屈膝下蹲至臀腿充分拉长，避免塌腰或脚跟抬起。', en: 'Slide down smoothly along the angled rail until glutes and quads are fully stretched without rounding the lower back.' }, viewId: 'side' },
      { title: { zh: '不锁死膝盖', en: 'Drive Without Lockout' }, detail: { zh: '脚跟主导发力推回起始位，顶部保留微屈不完全锁死膝关节以保持持续张力。', en: 'Drive through your heels back to the top, stopping just short of locking out your knees.' }, viewId: 'side' },
    ],
  },
  {
    id: 'machine-glute-kickback',
    group: 'legs',
    name: { zh: '俯身器械后蹬臀', en: 'Machine Glute Kickback' },
    primaryMuscle: { zh: '臀大肌', en: 'Gluteus Maximus' },
    synergists: [
      { zh: '腘绳肌', en: 'Hamstrings' },
      { zh: '核心肌群', en: 'Core' },
    ],
    views: [
      { id: 'side', shortLabel: { zh: '侧面蹬伸', en: 'Side' }, caption: { zh: '俯身支撑单腿后蹬 · SIDE VIEW', en: 'SIDE VIEW · GLUTE KICKBACK' } },
      { id: 'rear', shortLabel: { zh: '背面单腿', en: 'Rear' }, caption: { zh: '髋部摆正单侧蹬顶 · REAR VIEW', en: 'REAR VIEW · SQUARE HIPS' } },
    ],
    cues: [
      { title: { zh: '俯身稳撑', en: 'Forearms & Support Knee' }, detail: { zh: '双肘稳贴前垫、双手握把手，非发力腿跪稳跪垫，保持腰背平直中立。', en: 'Anchor forearms on the pads, grip handles, kneel solidly on the support leg, and brace a flat spine.' }, viewId: 'side' },
      { title: { zh: '脚跟贴板', en: 'Drive Through the Heel' }, detail: { zh: '发力腿脚掌/脚跟稳踩活动踏板，注意不要用脚尖盲目发力或晃动骨盆。', en: 'Plant your working heel firmly against the moving footplate without twisting your pelvis.' }, viewId: 'side' },
      { title: { zh: '臀部主导', en: 'Squeeze the Glute at Top' }, detail: { zh: '由臀大肌发力将踏板向后上方推至最高点并短暂停顿，避免靠大幅反弓腰部借力。', en: 'Drive straight up and back strictly through the glute, pausing briefly without hyperextending the lower back.' }, viewId: 'rear' },
      { title: { zh: '整组换腿', en: 'Controlled Lower & Switch' }, detail: { zh: '慢速回放保留张力，完成一侧整组后再换另一条腿训练。', en: 'Lower slowly under control and complete all reps on one leg before switching sides.' }, viewId: 'rear' },
    ],
  },
  {
    id: 'pendulum-machine-squat',
    group: 'legs',
    name: { zh: '哈克深蹲', en: 'Hack Squat' },
    primaryMuscle: { zh: '股四头肌、臀大肌', en: 'Quadriceps & Glutes' },
    synergists: [
      { zh: '腘绳肌', en: 'Hamstrings' },
      { zh: '小腿肌群', en: 'Calves' },
    ],
    views: [
      { id: 'side', shortLabel: { zh: '左侧视角', en: 'Left' }, caption: { zh: '面向器械斜轨蹲起 · LEFT VIEW', en: 'LEFT VIEW · FACE MACHINE' } },
      { id: 'rear', shortLabel: { zh: '背面蹲起', en: 'Rear' }, caption: { zh: '双肩垫与臀腿发力 · REAR VIEW', en: 'REAR VIEW · DEEP GLUTES' } },
      { id: 'front', shortLabel: { zh: '右侧视角', en: 'Right' }, caption: { zh: '面向器械镜像对照 · RIGHT VIEW', en: 'RIGHT VIEW · MIRROR CHECK' } },
    ],
    cues: [
      { title: { zh: '双肩贴垫', en: 'Anchor Dual Shoulder Pads' }, detail: { zh: '站上宽踏板后将双肩顶紧肩垫，上背平贴靠垫并锁紧核心。', en: 'Position shoulders firmly under both pads on the wide platform with upper back glued to the pad.' }, viewId: 'rear' },
      { title: { zh: '整脚踩实', en: 'Flat Foot Pressure' }, detail: { zh: '双脚略宽于肩平踩防滑踏板，脚跟全程不离板，膝盖顺脚尖方向移动。', en: 'Keep feet shoulder-width and glued flat on the deck with knees tracking over toes.' }, viewId: 'front' },
      { title: { zh: '控制全蹲', en: 'Deep Controlled Squat' }, detail: { zh: '顺着斜轨慢速深蹲至大腿低于水平面，充分拉伸股四头肌与臀大肌。', en: 'Squat deep under control along the linear rail to maximize quad and glute stretch.' }, viewId: 'side' },
      { title: { zh: '稳速推顶', en: 'Smooth Drive to Stand' }, detail: { zh: '整脚底发力稳步推起回到微屈站立位，避免顶部猛弹撞击膝关节。', en: 'Push smoothly through mid-foot back to a soft-locked standing position.' }, viewId: 'side' },
    ],
  },
];
