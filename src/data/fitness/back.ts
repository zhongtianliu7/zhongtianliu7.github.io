import type { FitnessExercise } from './types';

export const BACK_EXERCISES: FitnessExercise[] = [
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
        title: { zh: '握距与坐姿', en: 'Grip and posture' },
        detail: {
          zh: '握距约为肩宽的 1.5 倍，压腿垫固定大腿，躯干后倾约 10°–15°。',
          en: 'The grip spans about 1.5 shoulder widths. The pad secures the thighs and the torso leans back 10°–15°.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '肩胛运动', en: 'Shoulder blades' },
        detail: {
          zh: '下拉开始时肩胛骨轻轻下沉，颈部保持放松。',
          en: 'The shoulder blades lower gently as the pull begins and the neck stays relaxed.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '下拉轨迹', en: 'Pull path' },
        detail: {
          zh: '双肘向下靠近肋侧，横杆经过面前，降至锁骨前方。',
          en: 'The elbows move down toward the ribs as the bar passes the face and reaches the collarbone.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '回程节奏', en: 'Return tempo' },
        detail: {
          zh: '横杆在低位稍停，背阔肌收紧，随后双臂缓慢伸展。',
          en: 'The bar pauses at the bottom as the lats contract, then the arms extend slowly.',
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
        title: { zh: '坐姿支撑', en: 'Seat support' },
        detail: {
          zh: '双脚踩稳斜踏板，膝盖微屈，臀部稳定，背部自然挺直。',
          en: 'The feet rest on the angled plates with knees slightly bent, hips steady and back naturally straight.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '窄距对握', en: 'Narrow neutral grip' },
        detail: {
          zh: '双手掌心相对，手腕与前臂保持一条直线，双肘沿体侧向后移动。',
          en: 'The palms face each other and the wrists align with the forearms as the elbows travel back along the sides.',
        },
        viewId: 'top',
      },
      {
        title: { zh: '划船终点', en: 'End of pull' },
        detail: {
          zh: '握把在上腹部附近稍停，肩胛骨自然向脊柱靠拢。',
          en: 'The handle pauses near the upper abdomen as the shoulder blades draw together.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程轨迹', en: 'Return path' },
        detail: {
          zh: '双臂缓慢伸展，肩胛骨随之前移，躯干稳定，绳索持续绷紧。',
          en: 'The shoulder blades glide forward as the arms extend slowly. The torso stays steady and the cable stays taut.',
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
        title: { zh: '坐姿固定', en: 'Seat support' },
        detail: {
          zh: '滚垫紧贴大腿上方，双脚踩稳地面，臀部贴住座椅。',
          en: 'The rollers rest snugly on the thighs, the feet stay planted and the hips remain seated.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '内侧对握', en: 'Inner neutral grip' },
        detail: {
          zh: '双手握住内侧平行把手，掌心相对，手腕保持中立，双臂向上伸展。',
          en: 'The hands hold the inner parallel grips with palms facing each other and wrists neutral as the arms reach up.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '肘部路径', en: 'Elbow path' },
        detail: {
          zh: '胸部微抬，双肘向肋侧下拉，握把在上胸两侧稍停。',
          en: 'The chest lifts slightly as the elbows descend toward the ribs. The handles pause beside the upper chest.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '双臂缓慢伸展，两侧挂片平稳下降，躯干角度保持不变。',
          en: 'Both arms extend slowly and the plates descend smoothly while the torso angle stays constant.',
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
        title: { zh: '胸托位置', en: 'Chest support' },
        detail: {
          zh: '胸口贴稳胸垫，双脚踩实，臀部保持贴座。',
          en: 'The chest rests against the pad with the feet planted and hips on the seat.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '斜把正握', en: 'Overhand grip' },
        detail: {
          zh: '双臂向前上方伸展，双手掌心向下握住斜把，手腕与前臂对齐。',
          en: 'The arms reach up and forward. The palms face down on the angled grips and the wrists align with the forearms.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '划船方向', en: 'Row direction' },
        detail: {
          zh: '双肘向后下方移动，握把在胸侧稍停，肩胛骨自然靠拢。',
          en: 'The elbows travel down and back. The handles pause beside the chest as the shoulder blades draw together.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程轨迹', en: 'Return path' },
        detail: {
          zh: '胸口始终贴垫，双臂随力臂缓慢伸展，两侧配重平稳下降。',
          en: 'The chest stays supported while the arms extend slowly with the levers and the weights descend evenly.',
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
        title: { zh: '压腿位置', en: 'Thigh support' },
        detail: {
          zh: '滚垫贴紧大腿，双脚踩实地面，胸部自然挺起，躯干微微后倾。',
          en: 'The rollers secure the thighs and the feet stay flat. The chest lifts as the torso leans back slightly.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '掌心方向', en: 'Palm position' },
        detail: {
          zh: '双手从外侧握住把手，掌心相对，下拉和还原时手腕保持中立。',
          en: 'The hands hold the outer sides of the handle with palms facing each other and wrists neutral throughout.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '肘部路径', en: 'Elbow path' },
        detail: {
          zh: '双肘向肋侧下拉，握把经过面前，在上胸前稍停，躯干角度保持稳定。',
          en: 'The elbows descend beside the ribs and the handle passes the face to pause near the upper chest. The torso stays steady.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '双臂缓慢伸展，肩胛骨自然上转，拉索保持张紧，配重平稳落下。',
          en: 'The shoulder blades rotate upward as the arms extend slowly. The cable stays taut as the stack lowers.',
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
        title: { zh: '胸垫位置', en: 'Chest pad' },
        detail: {
          zh: '双脚踩稳踏板，胸口贴住胸垫，双臂自然前伸。',
          en: 'The feet rest firmly on the platform and the chest stays against the pad as the arms reach forward.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '反手握法', en: 'Underhand grip' },
        detail: {
          zh: '双手从下方握住左右横把，掌心向上，手腕与前臂保持一条直线。',
          en: 'The palms face up beneath the horizontal handles with the wrists aligned with the forearms.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '划船轨迹', en: 'Row path' },
        detail: {
          zh: '双肘沿肋侧向后移动，握把靠近腰侧时稍停，肩胛骨自然靠拢。',
          en: 'The elbows travel back along the ribs. The handles pause near the waist as the shoulder blades draw together.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程控制', en: 'Return' },
        detail: {
          zh: '胸口持续贴垫，双臂沿器械弧线缓慢伸展，两侧配重平稳下降。',
          en: 'The chest stays supported as the arms follow the machine arc forward and the weights descend smoothly.',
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
        title: { zh: '地面坐姿', en: 'Floor position' },
        detail: {
          zh: '身体面向高位滑轮，臀部着地，双膝弯曲，双脚踩实，躯干略向后倾。',
          en: 'The seated body faces the high pulley with knees bent, feet planted and torso leaning slightly back.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '双手分工', en: 'Hand positions' },
        detail: {
          zh: '一手扶住固定立柱，另一手握住单把向上伸展，拉索保持张紧。',
          en: 'One hand braces against the post while the other holds the handle overhead with the cable taut.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '单臂下拉', en: 'Single-arm pull' },
        detail: {
          zh: '发力侧手肘向同侧肋部下拉，握把在肩前稍停，胸口始终朝向滑轮。',
          en: 'The working elbow descends toward the ribs on the same side. The handle pauses in front of the shoulder and the chest faces the pulley.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '换侧顺序', en: 'Side sequence' },
        detail: {
          zh: '发力臂缓慢伸展，扶柱手位置不变。一侧完成整组后，另一侧开始动作。',
          en: 'The working arm extends slowly while the support hand stays fixed. The other side starts after a full set.',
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
        title: { zh: '胸托支撑', en: 'Chest support' },
        detail: {
          zh: '上胸贴稳胸托垫，双脚踩实踏板，腰背保持自然弧度。',
          en: 'The upper chest rests on the pad and the feet press into the platform while the spine retains its natural curve.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '宽距正握', en: 'Wide overhand grip' },
        detail: {
          zh: '双手正握外侧水平把手，手腕保持中立，起拉时肩膀自然下沉。',
          en: 'The hands take an overhand grip on the outer handles. The wrists stay neutral as the shoulders settle down.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '上臂路径', en: 'Upper arm path' },
        detail: {
          zh: '上臂与躯干约成 60°–75°，双肘向后上方移动，肩胛骨向脊柱靠拢。',
          en: 'The upper arms angle 60°–75° from the torso. The elbows travel up and back as the shoulder blades draw together.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程伸展', en: 'Return stretch' },
        detail: {
          zh: '顶端停顿约 1 秒后，双臂缓慢伸展，肩胛骨随之前移。',
          en: 'After a one-second pause at the top, the arms extend slowly and the shoulder blades glide forward.',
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
        title: { zh: '站姿角度', en: 'Hip hinge' },
        detail: {
          zh: '身体面向高位滑轮，双脚与肩同宽，膝盖微屈，躯干从髋部前倾约 35°–45°。',
          en: 'The body faces the high pulley with feet shoulder-width apart, knees soft and torso hinged forward 35°–45° at the hips.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '掌根位置', en: 'Palm contact' },
        detail: {
          zh: '双手正握直杆，握距略宽于肩，掌根贴杆，双肘保持约 165°–170° 的夹角。',
          en: 'The palms press against the bar in an overhand grip just beyond shoulder width. The elbow angle stays near 165°–170°.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '下压弧线', en: 'Downward arc' },
        detail: {
          zh: '背阔肌带动双臂沿弧线下压至大腿前侧，躯干稳定，拉索持续绷紧。',
          en: 'The lats sweep the arms down toward the thighs while the torso stays steady and the cable remains taut.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '回程轨迹', en: 'Return path' },
        detail: {
          zh: '直杆在大腿前稍停，随后沿原弧线缓慢上移，背部逐渐伸展。',
          en: 'The bar pauses in front of the thighs and rises slowly along the same arc as the back lengthens.',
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
        title: { zh: '压腿支撑', en: 'Thigh support' },
        detail: {
          zh: '压腿滚垫固定大腿，胸部自然挺起，躯干后倾约 10°–15°。',
          en: 'The rollers secure the thighs. The chest stays lifted and the torso leans back about 10°–15°.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '中距对握', en: 'Medium neutral grip' },
        detail: {
          zh: '两手间距略宽于肩，掌心相对握住平行把手，手腕保持中立。',
          en: 'The hands hold the parallel grips just beyond shoulder width with palms facing each other and wrists neutral.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '下拉方向', en: 'Pull direction' },
        detail: {
          zh: '肩胛骨轻轻下沉，双肘向体侧下拉，握把降至上胸前。',
          en: 'The shoulder blades lower gently as the elbows descend beside the torso and the handles approach the upper chest.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程伸展', en: 'Return stretch' },
        detail: {
          zh: '低位停顿约 1 秒后，双臂缓慢伸直，背部逐渐伸展，躯干保持稳定。',
          en: 'After a one-second pause at the bottom, the arms straighten slowly and the back lengthens while the torso stays steady.',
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
        title: { zh: '窄距反握', en: 'Narrow underhand grip' },
        detail: {
          zh: '双手反握短直杆，掌心朝向自己，握距与肩同宽或略窄，手腕保持中立。',
          en: 'The palms face the body on the short bar. The grip is shoulder-width or slightly narrower and the wrists stay neutral.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '肘部方向', en: 'Elbow position' },
        detail: {
          zh: '双肘略朝前，沿肋骨两侧向下移动。',
          en: 'The elbows point slightly forward and descend close to the ribs.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '下拉终点', en: 'End of pull' },
        detail: {
          zh: '短直杆平稳降至锁骨与上胸前方，背阔肌收紧约 1 秒。',
          en: 'The short bar descends toward the upper chest near the collarbone as the lats contract for about a second.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '手腕与回程', en: 'Wrist alignment' },
        detail: {
          zh: '下拉时双肘带动短杆移动，手腕与前臂保持对齐。还原时双臂缓慢伸展。',
          en: 'The elbows lead the pull while the wrists stay aligned with the forearms. The arms extend slowly on the return.',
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
        title: { zh: '胸腿支撑', en: 'Chest and thigh support' },
        detail: {
          zh: '滚垫固定大腿，胸口贴紧斜垫，非发力手握住胸垫旁的弯把稳定躯干。',
          en: 'The rollers secure the thighs and the chest rests against the angled pad. The free hand steadies the torso on the curved grip.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '握把角度', en: 'Grip angle' },
        detail: {
          zh: '圆盘插销固定握把角度，斜握时发力侧手腕与前臂自然对齐。',
          en: 'The dial pin sets the handle angle so the working wrist lines up with the forearm in a semi-neutral grip.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '单侧轨迹', en: 'Single-arm path' },
        detail: {
          zh: '一侧力臂静止在高位，发力侧手肘向腰侧下拉，在低位停顿约 1 秒。',
          en: 'One lever stays overhead as the working elbow descends toward the waist and pauses for about a second.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '换侧顺序', en: 'Side sequence' },
        detail: {
          zh: '发力臂缓慢伸展，一侧完成整组后，另一侧开始下拉。',
          en: 'The working arm extends slowly. The other arm starts pulling after a full set on the first side.',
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
        title: { zh: '俯卧支撑', en: 'Prone support' },
        detail: {
          zh: '身体俯卧在高凳上，胸部始终贴垫，下巴微收，颈部自然放松。',
          en: 'The body lies face down on the raised bench with the chest supported, chin slightly tucked and neck relaxed.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '曲杆握位', en: 'Bar grip' },
        detail: {
          zh: '双手正握曲杆两侧平直段，握距略宽于肩，杆身中部的凹槽为凳垫留出空间。',
          en: 'The hands grip the outer flat sections overhand just beyond shoulder width. The curved center clears the bench.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '上拉轨迹', en: 'Pull path' },
        detail: {
          zh: '前臂接近竖直，上臂与躯干约成 45°–60°，曲杆接近凳底时停顿约 1 秒。',
          en: 'The forearms stay nearly vertical and the upper arms angle 45°–60° from the torso. The bar pauses near the bench for about a second.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '下放轨迹', en: 'Descent' },
        detail: {
          zh: '曲杆缓慢下降至双臂自然垂落，肩胛骨逐渐分开，胸部保持贴垫。',
          en: 'The bar descends slowly until the arms hang naturally. The shoulder blades spread while the chest stays supported.',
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
        title: { zh: '坐姿与拉力线', en: 'Seated alignment' },
        detail: {
          zh: '双脚踩稳斜踏板，胸口贴紧斜垫，握把的拉动方向对准下肋至腹部。',
          en: 'The feet rest on the angled plates and the chest stays supported. The handles travel toward the lower ribs and abdomen.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '竖直对握', en: 'Neutral grip' },
        detail: {
          zh: '双手握住竖把，掌心相对，手腕与前臂自然对齐。',
          en: 'The palms face each other on the vertical grips and the wrists line up with the forearms.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '划船方向', en: 'Row direction' },
        detail: {
          zh: '双肘贴近肋侧向后下方移动，两侧挂片随力臂上升，在顶端停顿约 1 秒。',
          en: 'The elbows move down and back close to the ribs. The plates rise with the levers and pause for about a second.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '回程伸展', en: 'Return stretch' },
        detail: {
          zh: '双臂缓慢前伸，肩胛骨逐渐分开，胸口保持贴垫。',
          en: 'The arms reach forward slowly and the shoulder blades spread while the chest stays on the pad.',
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
        title: { zh: '支撑垫高度', en: 'Pad height' },
        detail: {
          zh: '斜垫上缘略低于髋部折痕，双脚踩稳后方踏板，小腿由滚垫固定。',
          en: 'The pad ends just below the hip crease. The feet rest on the rear platform and the rollers secure the lower legs.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '握杆姿势', en: 'Bar grip' },
        detail: {
          zh: '双手正握前方水平横杆，双臂自然伸直，髋部伸展带动躯干和横杆上升。',
          en: 'Both hands hold the bar overhand with straight arms. Hip extension raises the torso and bar together.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '挺身终点', en: 'Top position' },
        detail: {
          zh: '臀肌与竖脊肌共同发力，躯干与双腿成一直线时动作短暂停顿。',
          en: 'The glutes and spinal erectors work together. The torso pauses in line with the legs.',
        },
        viewId: 'grip',
      },
      {
        title: { zh: '下放轨迹', en: 'Hip hinge' },
        detail: {
          zh: '髋部缓慢弯曲，躯干随之前倾，大腿后侧逐渐伸展，底部换向平稳。',
          en: 'The hips flex slowly as the torso tips forward and the hamstrings lengthen. The direction changes smoothly at the bottom.',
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
        title: { zh: '坐姿支撑', en: 'Seated support' },
        detail: {
          zh: '双脚分开踩稳踏板，胸口贴住胸垫，臀部贴座，肩膀自然放松。',
          en: 'The feet rest apart on the platform, the chest and hips stay supported and the shoulders remain relaxed.',
        },
        viewId: 'side',
      },
      {
        title: { zh: '双手握位', en: 'Hand positions' },
        detail: {
          zh: '发力手掌心朝内握住活动臂内侧竖把，另一手握住中央固定的 U 形把。',
          en: 'The working palm faces inward on the inner vertical grip. The other hand holds the fixed central U-shaped handle.',
        },
        viewId: 'front',
      },
      {
        title: { zh: '单肘路径', en: 'Elbow path' },
        detail: {
          zh: '发力侧手肘沿肋侧后移，竖把靠近躯干，胸口保持正对胸垫。',
          en: 'The working elbow moves back along the ribs as the grip approaches the torso. The chest stays square to the pad.',
        },
        viewId: 'rear',
      },
      {
        title: { zh: '换侧顺序', en: 'Side sequence' },
        detail: {
          zh: '发力臂缓慢伸展，另一侧力臂保持静止。一侧完成整组后双手交换位置。',
          en: 'The working arm extends slowly while the opposite lever stays still. The hands switch positions after a full set.',
        },
        viewId: 'side',
      },
    ],
  },
];
