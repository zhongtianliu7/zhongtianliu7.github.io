import type { FitnessExercise } from './types';

export const CHEST_EXERCISES: FitnessExercise[] = [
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
        title: { zh: '腿部固定', en: 'Leg support' },
        detail: {
          zh: '背部贴垫，膝弯搭在宽垫边缘，两侧小腿分别勾在滚垫后方，全程保持固定。',
          en: 'The back rests on the pad. The knees bend over its edge and both shins stay tucked behind the rollers.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '双手握位', en: 'Grip' },
        detail: {
          zh: '双手对称握住两侧独立的水平把手，左右均匀发力。',
          en: 'Both hands hold the independent horizontal grips symmetrically and press evenly.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '下放轨迹', en: 'Descent' },
        detail: {
          zh: '握把沿弧线缓慢降至胸侧，上臂与躯干约成 45°–60°。',
          en: 'The handles descend slowly beside the chest with the upper arms about 45°–60° from the torso.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '推起轨迹', en: 'Press path' },
        detail: {
          zh: '两侧推臂向上移动并自然聚拢，胸大肌在顶端短暂收紧。',
          en: 'The levers rise and converge as the chest contracts briefly at the top.',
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
        title: { zh: '座高与踏板', en: 'Seat and pedal' },
        detail: {
          zh: '把手与胸部中下段齐平，助力踏板将推臂送到双手容易握住的位置。',
          en: 'The handles sit at mid to lower chest height. The assist pedal brings them within reach.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '肩背支撑', en: 'Back support' },
        detail: {
          zh: '上背与臀部始终贴住靠垫，胸部自然挺起，肩膀保持稳定。',
          en: 'The pad supports the upper back and hips while the chest stays lifted and the shoulders steady.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肘腕位置', en: 'Arm alignment' },
        detail: {
          zh: '双肘略低于肩，上臂与躯干约成 45°–60°，手腕与前臂对齐。',
          en: 'The elbows sit below the shoulders with the upper arms 45°–60° from the torso and wrists in line with the forearms.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '推压轨迹', en: 'Press path' },
        detail: {
          zh: '握把向前划弧并逐渐靠近，在胸前稍停后缓慢回到起始位。',
          en: 'The handles arc forward and inward, pause in front of the chest and return slowly.',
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
        title: { zh: '座椅与脚位', en: 'Seat and feet' },
        detail: {
          zh: '握把与胸部中段齐平，双脚踩稳宽踏板，背部贴住靠垫。',
          en: 'The grips sit at mid-chest height with the feet on the wide platform and the back supported.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '肩胛位置', en: 'Shoulder position' },
        detail: {
          zh: '推起前肩胛骨轻轻靠拢，胸部自然挺起，双肩保持平稳。',
          en: 'The shoulder blades draw gently together before the press. The chest stays lifted and the shoulders steady.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '前推方向', en: 'Press direction' },
        detail: {
          zh: '推臂沿近似水平的弧线匀速前移，前臂与推力方向一致。',
          en: 'The levers travel forward in a nearly horizontal arc with the forearms aligned with the press.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '顶端与回程', en: 'Top and return' },
        detail: {
          zh: '握把在前方聚拢，双肘保留微屈，短暂停顿后双臂缓慢回收。',
          en: 'The handles converge with a slight elbow bend. The arms return slowly after a brief pause.',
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
        title: { zh: '握距', en: 'Grip width' },
        detail: {
          zh: '双手间距略宽于肩，杠铃降至最低点时前臂接近垂直地面。',
          en: 'The hands sit just beyond shoulder width. The forearms are nearly vertical at the bottom.',
        },
        viewId: 'head',
      },
      {
        title: { zh: '下肢支撑', en: 'Foot position' },
        detail: {
          zh: '双脚略向外转并踩实地面，臀部与上背始终贴凳。',
          en: 'The feet turn slightly outward and stay planted while the hips and upper back rest on the bench.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肩背位置', en: 'Back position' },
        detail: {
          zh: '肩胛骨向下、向内收紧，胸部自然挺起，腰部保留轻微弧度。',
          en: 'The shoulder blades draw down and together. The chest lifts and the lower back retains a slight arch.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '杠铃轨迹', en: 'Bar path' },
        detail: {
          zh: '上臂与躯干约成 45°–60°，杠铃缓慢下降，轻触下胸后平稳上升。',
          en: 'The upper arms stay about 45°–60° from the torso. The bar lightly touches the lower chest before rising smoothly.',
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
        title: { zh: '靠背角度', en: 'Bench angle' },
        detail: {
          zh: '靠背上斜约 30°，双脚踩实地面，臀部与上背贴稳凳垫。',
          en: 'The backrest inclines about 30°. The feet stay planted and the bench supports the hips and upper back.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '上臂角度', en: 'Arm angle' },
        detail: {
          zh: '两只哑铃略呈八字形，上臂与躯干约成 45°–60°。',
          en: 'The dumbbells angle slightly inward with the upper arms 45°–60° from the torso.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '前臂位置', en: 'Forearm alignment' },
        detail: {
          zh: '哑铃缓慢降至上胸两侧，前臂在哑铃下方接近竖直，手腕保持中立。',
          en: 'The dumbbells descend beside the upper chest with the forearms nearly vertical and wrists neutral.',
        },
        viewId: 'head',
      },
      {
        title: { zh: '推起轨迹', en: 'Press path' },
        detail: {
          zh: '哑铃向上移动，在顶端略微靠近，两只哑铃之间仍留有间隙。',
          en: 'The dumbbells rise and move inward, leaving a small gap at the top.',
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
        title: { zh: '躯干角度', en: 'Torso angle' },
        detail: {
          zh: '负重片悬在双腿之间，双膝微屈，双脚在身后交叉，躯干前倾约 20°–30°。',
          en: 'The plate hangs between the legs. The knees bend slightly, the feet cross behind the body and the torso leans forward 20°–30°.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '起始支撑', en: 'Support' },
        detail: {
          zh: '双手握住双杠支撑身体，肩膀远离耳朵，胸部自然挺起。',
          en: 'The hands support the body on the bars with the shoulders away from the ears and the chest lifted.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '下放深度', en: 'Depth' },
        detail: {
          zh: '双肘缓慢弯曲并略向外展，身体下降至肩部舒适的深度，示范中上臂接近水平。',
          en: 'The elbows bend slowly and flare slightly. The descent ends at a comfortable depth with the upper arms near horizontal in the demo.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '推起姿势', en: 'Ascent' },
        detail: {
          zh: '胸肌和肱三头肌共同发力，双臂逐渐伸直，躯干保持原有前倾角度。',
          en: 'The chest and triceps extend the arms while the torso maintains its forward lean.',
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
        title: { zh: '踏板支撑', en: 'Foot support' },
        detail: {
          zh: '握把位于胸肩之间，双脚始终踩在前方联动踏板上。',
          en: 'The handles sit between chest and shoulder height. Both feet stay on the linked footrests.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '座椅联动', en: 'Seat motion' },
        detail: {
          zh: '夹胸时座椅与踏板同步微微后倾，背部随靠垫移动，双肩保持放松。',
          en: 'The seat and footrests tilt back together as the handles close. The back follows the pad and the shoulders stay relaxed.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '夹胸弧线', en: 'Fly path' },
        detail: {
          zh: '双肘保持微屈，肘角约为 160°–170°，竖握把沿弧线在胸前靠近。',
          en: 'The elbows remain slightly bent at about 160°–170° as the vertical grips arc together in front of the chest.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '胸肌收紧约 1 秒后，双臂缓慢展开，配重平稳下降。',
          en: 'The chest contracts for about a second before the arms open slowly and the stack descends smoothly.',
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
        title: { zh: '座椅与行程', en: 'Seat and range' },
        detail: {
          zh: '握把与胸部中段齐平，推臂起始角度随肩部活动范围调整。',
          en: 'The handles sit at mid-chest height and the starting angle accommodates shoulder mobility.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '支撑位置', en: 'Body support' },
        detail: {
          zh: '双脚分开踩稳宽踏板，上背与臀部贴紧靠垫，胸部自然挺起。',
          en: 'The feet rest apart on the wide platform with the upper back and hips supported and the chest lifted.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '推臂轨迹', en: 'Lever path' },
        detail: {
          zh: '宽距握把沿上方吊臂的弧线向前、向内移动，胸肌逐渐收紧。',
          en: 'The wide handles follow the overhead levers forward and inward as the chest contracts.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '回程节奏', en: 'Return tempo' },
        detail: {
          zh: '握把在前方停留约 1 秒，随后缓慢分开，回程末端仍保持平稳。',
          en: 'The handles pause in front for about a second and separate slowly under control.',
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
        title: { zh: '站位', en: 'Stance' },
        detail: {
          zh: '两侧滑轮位于高处，双手各握一个握把。身体位于两滑轮连线稍前方，双脚并拢，膝盖微屈。',
          en: 'Each hand holds a high pulley handle. The body stands just ahead of the pulleys with feet together and knees slightly bent.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '起始臂位', en: 'Arm position' },
        detail: {
          zh: '双肘向两侧展开至接近肩高，握把略低于肘部，手腕与前臂对齐。',
          en: 'The elbows open to nearly shoulder height with the handles slightly lower and wrists in line with the forearms.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '夹胸方向', en: 'Direction of pull' },
        detail: {
          zh: '胸肌带动上臂向前下方收拢，双手在腹前靠近并稍停，双肘保持弯曲。',
          en: 'The chest draws the upper arms down and forward. The hands pause close together in front of the abdomen with elbows bent.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '回程轨迹', en: 'Return path' },
        detail: {
          zh: '双臂沿原弧线缓慢展开至胸部有舒适的拉伸感，躯干稳定，拉索始终绷紧。',
          en: 'The arms retrace the arc slowly to a comfortable chest stretch. The torso stays steady and the cables remain taut.',
        },
        viewId: 'side',
      },
    ],
  },
];
