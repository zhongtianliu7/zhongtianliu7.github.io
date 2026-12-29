import type { FitnessExercise } from './types';

export const SHOULDER_EXERCISES: FitnessExercise[] = [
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
        title: { zh: '座高与胸托', en: 'Seat and chest pad' },
        detail: {
          zh: '胸口贴住胸托，双脚分开踩稳，双臂前伸时握把与肩同高或略低。',
          en: 'The chest rests on the pad and the feet stay planted apart. The grips sit at or just below shoulder height with the arms extended.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '正手握位', en: 'Overhand grip' },
        detail: {
          zh: '双手掌心向下握住上方横把，双肘微屈，肘角约为 165°–175°。',
          en: 'The palms face down on the upper handles and the elbows stay slightly bent at about 165°–175°.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '外展轨迹', en: 'Outward arc' },
        detail: {
          zh: '双肩自然下沉，双手沿宽弧线向两侧展开，上臂到达肩线附近。',
          en: 'The shoulders settle naturally as the hands trace wide arcs outward and the upper arms reach the shoulder line.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '双臂展开后停顿约 1 秒，再缓慢回到前方，配重平稳下降。',
          en: 'The arms pause for about a second before returning slowly to the front as the stack descends smoothly.',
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
        title: { zh: '滑轮高度', en: 'Pulley height' },
        detail: {
          zh: '滑轮位于肩部上方至头顶附近，非发力手握住立柱，躯干保持稳定。',
          en: 'The pulley sits between shoulder and head height. The free hand holds the post and the torso stays steady.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '正手握法', en: 'Overhand grip' },
        detail: {
          zh: '发力手正握 D 形把手，掌心向下，手背与前臂保持一条直线。',
          en: 'The working hand holds the D-handle palm down with the back of the hand in line with the forearm.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '外展方向', en: 'Arm path' },
        detail: {
          zh: '发力臂从对侧胸前斜向外后方展开至肩线附近，肘部保持微屈。',
          en: 'The arm sweeps diagonally back from across the chest toward the shoulder line with a slight bend in the elbow.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '回程与换侧', en: 'Return and sequence' },
        detail: {
          zh: '发力臂停顿约 1 秒后沿原弧线缓慢回到胸前，一侧完成整组后换侧。',
          en: 'The arm pauses for about a second and slowly retraces the arc to the chest. The other side follows after a full set.',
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
        title: { zh: '滑轮位置', en: 'Pulley position' },
        detail: {
          zh: '滑轮与腰髋同高，身体侧对器械，非发力手握住立柱。',
          en: 'The pulley sits at waist or hip height. The body faces sideways and the free hand holds the post.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '反手握法', en: 'Underhand grip' },
        detail: {
          zh: '发力手反握绳索端头或单把，掌心朝上或朝向身体，手腕保持中立。',
          en: 'The working hand holds the cable end or handle underhand with the palm up or toward the body and the wrist neutral.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '斜上轨迹', en: 'Diagonal path' },
        detail: {
          zh: '手臂从对侧腹前向外上方抬至肩高附近，拉索始终张紧。',
          en: 'The arm rises diagonally from across the abdomen to about shoulder height while the cable stays taut.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '回程与换侧', en: 'Return and sequence' },
        detail: {
          zh: '手臂在高位停顿约 1 秒后缓慢回到腰前，一侧完成整组后换侧。',
          en: 'The arm pauses for about a second and lowers slowly toward the waist. The other side follows after a full set.',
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
        title: { zh: '身体姿势', en: 'Stance' },
        detail: {
          zh: '双脚与肩同宽，膝盖微屈，躯干前倾约 8°–10°，腹部保持收紧。',
          en: 'The feet sit shoulder-width apart with the knees soft, torso inclined forward 8°–10° and abdomen braced.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '外展平面', en: 'Plane of motion' },
        detail: {
          zh: '双臂沿身体侧面略向前约 25°–30° 的方向抬起，轨迹接近肩胛平面。',
          en: 'The arms rise about 25°–30° forward of the sides, close to the plane of the shoulder blades.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '肘部角度', en: 'Elbow angle' },
        detail: {
          zh: '双肩保持放松，双肘自然弯曲约 15°–20°，肘部带动上臂向外抬起。',
          en: 'The shoulders stay relaxed and the elbows lead outward with about 15°–20° of bend.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '抬起高度', en: 'Raise height' },
        detail: {
          zh: '哑铃在肩高或略低的位置稍停，随后缓慢降至大腿外侧。',
          en: 'The dumbbells pause at or just below shoulder height and lower slowly beside the thighs.',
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
        title: { zh: '靠背角度', en: 'Bench angle' },
        detail: {
          zh: '靠背与水平面约成 75°–80°，背部贴稳靠垫，双脚分开踩实地面。',
          en: 'The backrest sits about 75°–80° above horizontal. The back stays supported and both feet remain planted apart.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '正握宽度', en: 'Grip width' },
        detail: {
          zh: '双手正握杠铃，握距略宽于肩。杠铃降至下巴附近时，前臂接近竖直，手腕保持中立。',
          en: 'The overhand grip is slightly wider than the shoulders. The forearms stay nearly vertical and the wrists neutral near chin height.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '推举轨迹', en: 'Press path' },
        detail: {
          zh: '杠铃沿导轨向上移动，双肘略朝前，顶端保留微屈。',
          en: 'The bar rises along the rails with the elbows slightly forward and a soft bend at the top.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '下放范围', en: 'Lowering range' },
        detail: {
          zh: '杠铃缓慢下降至下巴和锁骨之间的舒适位置，背部始终贴稳靠垫。',
          en: 'The bar descends slowly to a comfortable point between chin and collarbone while the back stays supported.',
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
        title: { zh: '曲杆握位', en: 'Bar grip' },
        detail: {
          zh: '双脚与肩同宽，双手正握曲杆内侧斜段，握距与肩同宽或略窄，手腕顺应杆身角度。',
          en: 'The feet sit shoulder-width apart. The hands grip the inner bends overhand at shoulder width or slightly narrower, with wrists following the bar angle.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '肘部轨迹', en: 'Elbow path' },
        detail: {
          zh: '双肘带动曲杆向上移动，肘部向两侧展开并高于手腕。',
          en: 'The elbows lead the bar upward, moving out to the sides above the wrists.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '提拉高度', en: 'Pull height' },
        detail: {
          zh: '曲杆贴近身体前侧上移，在肩部舒适的高度稍停，示范中杆身接近胸部。',
          en: 'The bar travels close to the torso and pauses at a comfortable height near the chest in the demonstration.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '下放控制', en: 'Descent' },
        detail: {
          zh: '躯干保持稳定，曲杆沿身体前侧缓慢降至大腿前方。',
          en: 'The torso stays steady as the bar descends slowly toward the thighs.',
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
        title: { zh: '踏板站姿', en: 'Platform stance' },
        detail: {
          zh: '双脚并拢或略微分开踩稳踏板，膝盖微屈，躯干直立，腹部收紧。',
          en: 'The feet rest together or slightly apart on the platform with the knees soft, torso upright and abdomen braced.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肘部位置', en: 'Elbow position' },
        detail: {
          zh: '双手握住活动把手，双肘自然微屈，双臂沿器械弧线向外展开。',
          en: 'The hands hold the moving grips and the arms follow the outward arc with the elbows slightly bent.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '外展高度', en: 'Raise height' },
        detail: {
          zh: '双臂平稳抬至肩高附近，在顶端短暂停顿。',
          en: 'Both arms rise smoothly to about shoulder height and pause briefly.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程张力', en: 'Return tension' },
        detail: {
          zh: '双臂缓慢下放，下一次抬起开始时配重仍略微悬空。',
          en: 'The arms lower slowly and the plates remain slightly raised as the next repetition begins.',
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
        title: { zh: '座椅高度', en: 'Seat height' },
        detail: {
          zh: '握把起始高度介于肩部与下巴之间，腰背贴住靠垫，双脚踩稳。',
          en: 'The handles start between shoulder and chin height with the back supported and feet planted.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '前臂位置', en: 'Forearm alignment' },
        detail: {
          zh: '双手正握外侧横把，手腕与前臂对齐，起始位的前臂接近竖直。',
          en: 'The hands hold the outer grips overhand. The wrists align with the nearly vertical forearms at the start.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '推举弧线', en: 'Press arc' },
        detail: {
          zh: '双肘略朝前，两侧握把沿摇臂弧线向上移动并逐渐聚拢。',
          en: 'The elbows point slightly forward as the handles arc upward and inward.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '顶端与回程', en: 'Top and return' },
        detail: {
          zh: '双肘在顶端保留微屈，握把随后缓慢回到起始位。',
          en: 'The elbows retain a slight bend at the top and the handles return slowly to the start.',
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
        title: { zh: '俯身角度', en: 'Hip hinge' },
        detail: {
          zh: '短弯把连接最低位滑轮，身体面向滑轮，膝盖微屈，躯干从髋部前倾约 45°–55°。',
          en: 'The curved handle connects to the lowest pulley. The body faces the pulley with knees bent slightly and torso hinged forward 45°–55°.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '上臂角度', en: 'Upper arm angle' },
        detail: {
          zh: '拉起时双肘向外展开，上臂与躯干约成 75°–85°。',
          en: 'The elbows flare outward as the upper arms form an angle of about 75°–85° with the torso.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '拉动方向', en: 'Pull direction' },
        detail: {
          zh: '短把沿拉索方向靠近上腹与下胸之间，上臂接近背部平面时稍停。',
          en: 'The handle approaches the area between the upper abdomen and lower chest. The upper arms pause near the plane of the back.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '躯干保持原有俯身角度，握把缓慢回到前下方，拉索保持张紧。',
          en: 'The torso holds its angle as the handle moves slowly down and forward with the cable taut.',
        },
        viewId: 'side',
      },
    ],
  },
];
