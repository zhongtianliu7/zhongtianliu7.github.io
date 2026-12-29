import type { FitnessExercise } from './types';

export const LEG_EXERCISES: FitnessExercise[] = [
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
        title: { zh: '膝轴位置', en: 'Knee alignment' },
        detail: {
          zh: '身体俯卧贴垫，双膝位于垫缘外侧并对准器械转轴，滚垫贴在脚踝上方的小腿下段。',
          en: 'The body lies face down with the knees just beyond the pad and aligned with the pivot. The roller rests above the ankles.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '骨盆支撑', en: 'Pelvic support' },
        detail: {
          zh: '双手握住前方把手，腹部收紧，骨盆始终贴住折角垫。',
          en: 'The hands hold the front grips and the abdomen stays engaged while the pelvis rests on the angled pad.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '屈膝轨迹', en: 'Curl path' },
        detail: {
          zh: '大腿后侧发力，双脚跟平稳靠近臀部，在顶端停顿约 1 秒。',
          en: 'The hamstrings draw the heels toward the hips and hold the top position for about a second.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '下放控制', en: 'Return' },
        detail: {
          zh: '双膝缓慢伸展至接近伸直，配重平稳下降，大腿后侧保持张力。',
          en: 'The knees straighten gradually to near extension. The stack descends smoothly and the hamstrings stay engaged.',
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
        title: { zh: '前后脚位置', en: 'Foot positions' },
        detail: {
          zh: '前脚踩实固定底板，小腿轻靠挡垫，后脚搭在滑板上，双手握住竖把辅助平衡。',
          en: 'The front foot rests on the fixed plate with the shin lightly against the pad. The rear foot rests on the slider and the hands hold the grips for balance.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '单腿负重', en: 'Front leg loading' },
        detail: {
          zh: '肩垫下降时后脚沿导轨向后滑动，前腿承担主要负荷，前脚掌与脚跟均保持接触底板。',
          en: 'The rear foot slides back as the shoulder pads descend. The front leg bears most of the load with the whole foot planted.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '前膝方向', en: 'Knee tracking' },
        detail: {
          zh: '从正面看，前膝沿脚尖方向移动，骨盆两侧保持平稳。',
          en: 'From the front, the working knee tracks in the direction of the toes and the pelvis stays level.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '换腿顺序', en: 'Leg sequence' },
        detail: {
          zh: '前腿发力带动身体回到膝盖微屈的站姿，一侧完成整组后换腿。',
          en: 'The front leg drives the body back to standing with a soft knee. The other leg follows after a full set.',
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
        title: { zh: '膝垫位置', en: 'Thigh pad' },
        detail: {
          zh: '前脚掌踩在踏杠边缘，膝垫贴住大腿前端。双手握稳横杆后，安全拨杆向前推至解锁位。',
          en: 'The balls of the feet rest on the platform edge and the pad rests just above the knees. With both hands on the bar, the lever moves forward to release the stop.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '脚跟下沉', en: 'Heel drop' },
        detail: {
          zh: '脚跟缓慢降至踏杠平面以下，在小腿后侧有舒适拉伸感的位置停顿约 1 秒。',
          en: 'The heels lower slowly below the platform and pause for about a second at a comfortable calf stretch.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '提踵轨迹', en: 'Heel raise' },
        detail: {
          zh: '前脚掌持续压住踏杠，脚跟抬起带动膝垫与挂片上升，顶端停顿约 1 秒。',
          en: 'The balls of the feet press into the platform as the heels raise the pad and plates. The top position lasts about a second.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '安全锁止', en: 'Safety stop' },
        detail: {
          zh: '最后一次提踵到达顶端时，安全拨杆回到锁定位。支架承重后，脚跟缓慢落下。',
          en: 'The safety lever returns to the locked position at the top of the final raise. The heels lower slowly once the support bears the load.',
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
        title: { zh: '座椅距离', en: 'Seat distance' },
        detail: {
          zh: '座下红色卡扣调节起始距离。示范中双膝弯曲约 90°，腰背和臀部贴垫，双手握住侧把。',
          en: 'The red latch sets the starting distance. In the demo the knees bend about 90°, the back and hips stay supported and the hands hold the side grips.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '双脚位置', en: 'Foot placement' },
        detail: {
          zh: '双脚在固定踏板上对称分布，间距约为肩宽，脚尖略向外，脚跟始终贴住踏板。',
          en: 'Both feet sit symmetrically on the fixed plate about shoulder-width apart with the toes slightly out and heels planted.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '座椅轨迹', en: 'Seat path' },
        detail: {
          zh: '双脚均匀发力，座椅沿斜轨向后上方滑动，双膝顺着脚尖方向伸展。',
          en: 'Both feet press evenly as the seat slides up and back along the rails. The knees extend in line with the toes.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '回程范围', en: 'Return range' },
        detail: {
          zh: '双腿接近伸直时膝盖保留微屈，座椅随后缓慢回滑，回程止于骨盆仍能稳定贴垫的位置。',
          en: 'The knees stay slightly bent at the top. The seat slides back slowly until just before the pelvis starts to roll off the pad.',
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
        title: { zh: '膝轴位置', en: 'Pivot alignment' },
        detail: {
          zh: '膝关节与器械转轴对齐，滚垫贴住脚踝上方的小腿前侧。',
          en: 'The knees align with the machine pivot and the roller rests against the shins just above the ankles.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '坐姿支撑', en: 'Seated support' },
        detail: {
          zh: '双手握住座椅两侧把手，臀部和下背始终贴住座垫与靠背。',
          en: 'The hands hold the side grips while the hips and lower back stay supported by the seat and backrest.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '伸膝轨迹', en: 'Knee extension' },
        detail: {
          zh: '脚尖微微上勾，股四头肌带动双膝平稳伸展，在顶端收紧约 1 秒。',
          en: 'The toes point slightly upward as the quadriceps extend the knees and contract for about a second at the top.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '双膝缓慢弯曲至约 90°，配重平稳下降，大腿前侧保持张力。',
          en: 'The knees bend slowly to about 90° while the stack descends smoothly and the quadriceps stay engaged.',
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
      { title: { zh: '高杠位置', en: 'High bar position' }, detail: { zh: '杠铃稳放在上斜方肌处，双手对称握杆，上背保持收紧。', en: 'The bar rests across the upper traps with a symmetrical grip and the upper back engaged.' }, viewId: 'rear' },
      { title: { zh: '站姿与呼吸', en: 'Stance and breathing' }, detail: { zh: '双脚约与肩同宽，脚尖略向外，下蹲前吸气时腹部周围均匀收紧。', en: 'The feet sit about shoulder-width apart with the toes slightly out. The trunk braces evenly with the breath before the descent.' }, viewId: 'rear' },
      { title: { zh: '杠铃轨迹', en: 'Bar path' }, detail: { zh: '下蹲时髋膝同步弯曲，杠铃沿接近竖直的轨迹移动，重心保持在足中附近。', en: 'The hips and knees bend together as the bar travels nearly vertically over the midfoot.' }, viewId: 'side' },
      { title: { zh: '膝盖方向', en: 'Knee tracking' }, detail: { zh: '下蹲与起身时双膝顺着脚尖方向移动，双脚全脚掌均匀受力。', en: 'The knees track in the direction of the toes and pressure stays even across both feet throughout the squat.' }, viewId: 'front' },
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
      { title: { zh: '起始站姿', en: 'Starting stance' }, detail: { zh: '身体面向器械靠垫，双肩抵住肩垫，双手握稳上方把手，腹部收紧。', en: 'The body faces the machine pad with the shoulders under the pads, hands on the upper grips and abdomen braced.' }, viewId: 'side' },
      { title: { zh: '脚位', en: 'Foot position' }, detail: { zh: '双脚以肩宽踩稳斜踏板，脚尖略向外，双膝与脚尖方向一致。', en: 'The feet sit shoulder-width apart on the angled plate with toes slightly out and knees tracking in the same direction.' }, viewId: 'front' },
      { title: { zh: '下蹲轨迹', en: 'Descent' }, detail: { zh: '髋膝缓慢弯曲，臀部向后移动，脚跟始终贴住踏板，腰背保持自然弧度。', en: 'The hips and knees bend slowly as the hips move back. The heels stay planted and the spine retains its natural curve.' }, viewId: 'side' },
      { title: { zh: '起身轨迹', en: 'Ascent' }, detail: { zh: '双脚踩稳踏板，髋膝伸展带动身体沿斜轨上升，顶端双膝保留微屈。', en: 'Both feet stay planted while the hips and knees extend along the rails. The knees remain slightly bent at the top.' }, viewId: 'side' },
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
      { title: { zh: '支撑姿势', en: 'Support position' }, detail: { zh: '双肘贴住前垫，双手握住把手，支撑腿跪稳在垫上，腰背保持中立。', en: 'The elbows rest on the front pad and the hands hold the grips. The supporting knee rests on its pad and the spine stays neutral.' }, viewId: 'side' },
      { title: { zh: '脚掌位置', en: 'Foot contact' }, detail: { zh: '发力腿的前脚掌和脚跟贴稳活动踏板，骨盆保持稳定。', en: 'The forefoot and heel of the working leg stay against the moving plate while the pelvis remains steady.' }, viewId: 'side' },
      { title: { zh: '后蹬轨迹', en: 'Kickback path' }, detail: { zh: '臀大肌带动髋部伸展，踏板向后上方移动，在腰背仍保持中立的位置稍停。', en: 'The glutes extend the hip and move the plate up and back. The motion pauses while the spine remains neutral.' }, viewId: 'rear' },
      { title: { zh: '回程与换腿', en: 'Return and sequence' }, detail: { zh: '踏板缓慢回到起始位，臀部保持张力，一侧完成整组后换腿。', en: 'The plate returns slowly with the glutes engaged. The other leg follows after a full set.' }, viewId: 'rear' },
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
      { title: { zh: '肩垫位置', en: 'Shoulder support' }, detail: { zh: '身体面向器械，双肩均匀抵住肩垫，腹部保持收紧。', en: 'The body faces the machine with both shoulders evenly supported by the pads and the abdomen braced.' }, viewId: 'rear' },
      { title: { zh: '踏板站姿', en: 'Foot position' }, detail: { zh: '双脚间距略宽于肩，脚跟全程贴住踏板，双膝沿脚尖方向移动。', en: 'The feet sit slightly wider than shoulder width with the heels planted and knees tracking in line with the toes.' }, viewId: 'front' },
      { title: { zh: '下蹲深度', en: 'Squat depth' }, detail: { zh: '身体沿斜轨缓慢下降，下蹲深度以脚跟贴稳、躯干稳定且关节舒适为限。', en: 'The body descends slowly along the rails to a comfortable depth with the heels planted and torso steady.' }, viewId: 'side' },
      { title: { zh: '起身轨迹', en: 'Ascent' }, detail: { zh: '双脚均匀发力，髋膝平稳伸展，身体回到膝盖微屈的站姿。', en: 'Both feet press evenly as the hips and knees extend smoothly to a standing position with the knees slightly bent.' }, viewId: 'side' },
    ],
  },
];
