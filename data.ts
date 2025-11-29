import { CoreValue, GameItem } from './types';

export const CORE_VALUES: CoreValue[] = [
  // National
  { id: 'prosperity', name: '富强', level: 'National', color: 'red' },
  { id: 'democracy', name: '民主', level: 'National', color: 'red' },
  { id: 'civility', name: '文明', level: 'National', color: 'red' },
  { id: 'harmony', name: '和谐', level: 'National', color: 'red' },
  // Social
  { id: 'freedom', name: '自由', level: 'Social', color: 'blue' },
  { id: 'equality', name: '平等', level: 'Social', color: 'blue' },
  { id: 'justice', name: '公正', level: 'Social', color: 'blue' },
  { id: 'ruleOfLaw', name: '法治', level: 'Social', color: 'blue' },
  // Individual
  { id: 'patriotism', name: '爱国', level: 'Individual', color: 'green' },
  { id: 'dedication', name: '敬业', level: 'Individual', color: 'green' },
  { id: 'integrity', name: '诚信', level: 'Individual', color: 'green' },
  { id: 'friendship', name: '友善', level: 'Individual', color: 'green' },
];

const RAW_ITEMS = [
  // --- 富强 Prosperity ---
  {
    desc: '中国式现代化',
    val: 'prosperity',
    exp: '中国式现代化是人口规模巨大的现代化，是全体人民共同富裕的现代化，是物质文明和精神文明相协调的现代化，是人与自然和谐共生的现代化，是走和平发展道路的现代化。',
    src: '党的二十大报告'
  },
  {
    desc: '高质量发展',
    val: 'prosperity',
    exp: '高质量发展是全面建设社会主义现代化国家的首要任务。发展是党执政兴国的第一要务。',
    src: '党的二十大报告'
  },
  {
    desc: '共同富裕',
    val: 'prosperity',
    exp: '共同富裕是中国特色社会主义的本质要求，也是一个长期的历史过程。',
    src: '习近平总书记关于扎实推动共同富裕的重要论述'
  },
  {
    desc: '综合国力',
    val: 'prosperity',
    exp: '富强即国富民强，代表着生产力高度发展，综合国力显著增强，人民生活水平不断提高。'
  },
  // --- 民主 Democracy ---
  {
    desc: '全过程人民民主',
    val: 'democracy',
    exp: '全过程人民民主是社会主义民主政治的本质属性，是最广泛、最真实、最管用的民主。',
    src: '党的二十大报告'
  },
  {
    desc: '人民代表大会制度',
    val: 'democracy',
    exp: '人民代表大会制度是坚持党的领导、人民当家作主、依法治国有机统一的根本政治制度安排。'
  },
  {
    desc: '基层群众自治制度',
    val: 'democracy',
    exp: '完善基层群众自治制度，发展基层民主，是社会主义民主政治建设的基础。'
  },
  {
    desc: '政治协商制度',
    val: 'democracy',
    exp: '有事好商量，众人的事情由众人商量，是人民民主的真谛。'
  },
  // --- 文明 Civility ---
  {
    desc: '文化自信',
    val: 'civility',
    exp: '文化自信是一个国家、一个民族发展中最基本、最深沉、最持久的力量。'
  },
  {
    desc: '中华优秀传统文化',
    val: 'civility',
    exp: '中华优秀传统文化是中华民族的根和魂，是涵养社会主义核心价值观的重要源泉。'
  },
  {
    desc: '“五位一体”总体布局',
    val: 'civility',
    exp: '文明不仅指精神文明，还包括物质文明、政治文明、社会文明、生态文明的全面提升。'
  },
  {
    desc: '大国形象',
    val: 'civility',
    exp: '展现讲信修睦、亲仁善邻、文明礼貌的社会主义大国形象。'
  },
  // --- 和谐 Harmony ---
  {
    desc: '人与自然和谐共生',
    val: 'harmony',
    exp: '必须牢固树立和践行绿水青山就是金山银山的理念，站在人与自然和谐共生的高度谋划发展。',
    src: '习近平生态文明思想'
  },
  {
    desc: '和而不同',
    val: 'harmony',
    exp: '“和也者，天下之达道也”。强调在多样性中寻求统一，促进不同文明、不同群体间的包容互鉴。'
  },
  {
    desc: '新时代“枫桥经验”',
    val: 'harmony',
    exp: '坚持矛盾不上交、就地解决，实现“小事不出村、大事不出镇、矛盾不上交”，是社会和谐稳定的基石。'
  },
  {
    desc: '中华民族一家亲',
    val: 'harmony',
    exp: '铸牢中华民族共同体意识，促进各民族像石榴籽一样紧紧抱在一起。'
  },
  // --- 自由 Freedom ---
  {
    desc: '人的全面发展',
    val: 'freedom',
    exp: '马克思主义的终极目标是实现“每个人的自由发展是一切人的自由发展的条件”。'
  },
  {
    desc: '法律框架内的自由',
    val: 'freedom',
    exp: '自由不是随心所欲，而是与法律、纪律、责任相统一的。法治是自由的保障。'
  },
  {
    desc: '知情权、参与权、表达权、监督权',
    val: 'freedom',
    exp: '保障人民依法享有广泛的权利和自由，是社会主义民主政治的具体体现。'
  },
  // --- 平等 Equality ---
  {
    desc: '法律面前人人平等',
    val: 'equality',
    exp: '任何组织和个人都不得有超越宪法法律的特权，绝不允许以言代法、以权压法、逐利违法、徇私枉法。'
  },
  {
    desc: '机会公平',
    val: 'equality',
    exp: '保证人民平等参与、平等发展权利，维护社会公平正义。'
  },
  {
    desc: '反对特权思想',
    val: 'equality',
    exp: '坚决反对特权思想和特权现象，确保公权力姓公，也必须为公。'
  },
  // --- 公正 Justice ---
  {
    desc: '社会公平正义',
    val: 'justice',
    exp: '公平正义是中国特色社会主义的内在要求，是法治工作的生命线。'
  },
  {
    desc: '按劳分配',
    val: 'justice',
    exp: '坚持按劳分配为主体、多种分配方式并存，促进收入分配更合理、更有序。'
  },
  {
    desc: '程序正义与实体正义',
    val: 'justice',
    exp: '既要保证法律结果的公正，也要保证法律过程的公正，让人民群众在每一个司法案件中感受到公平正义。'
  },
  // --- 法治 Rule of Law ---
  {
    desc: '依宪治国',
    val: 'ruleOfLaw',
    exp: '坚持依法治国首先要坚持依宪治国，坚持依法执政首先要坚持依宪执政。'
  },
  {
    desc: '全面依法治国',
    val: 'ruleOfLaw',
    exp: '科学立法、严格执法、公正司法、全民守法。'
  },
  {
    desc: '法治国家、法治政府、法治社会',
    val: 'ruleOfLaw',
    exp: '坚持法治国家、法治政府、法治社会一体建设，是全面依法治国的战略布局。'
  },
  // --- 爱国 Patriotism ---
  {
    desc: '爱国、爱党、爱社会主义',
    val: 'patriotism',
    exp: '当代中国，爱国主义的本质就是坚持爱国和爱党、爱社会主义高度统一。',
    src: '新时代爱国主义教育实施纲要'
  },
  {
    desc: '维护祖国统一',
    val: 'patriotism',
    exp: '维护国家主权和领土完整，维护祖国统一和民族团结，是每个公民的神圣职责。'
  },
  {
    desc: '心怀“国之大者”',
    val: 'patriotism',
    exp: '将个人理想融入国家和民族的事业中，关注党和国家最重要的利益。'
  },
  // --- 敬业 Dedication ---
  {
    desc: '工匠精神',
    val: 'dedication',
    exp: '执着专注、精益求精、一丝不苟、追求卓越。'
  },
  {
    desc: '实干兴邦',
    val: 'dedication',
    exp: '空谈误国，实干兴邦。社会主义是干出来的，新时代是奋斗出来的。'
  },
  {
    desc: '为人民服务',
    val: 'dedication',
    exp: '全心全意为人民服务是社会主义道德的核心，也是职业道德的最高境界。'
  },
  // --- 诚信 Integrity ---
  {
    desc: '人无信不立',
    val: 'integrity',
    exp: '诚信是中华民族的传统美德，是为人处世的基本准则。'
  },
  {
    desc: '契约精神',
    val: 'integrity',
    exp: '在市场经济中，诚信表现为遵守规则、信守承诺的契约精神。'
  },
  {
    desc: '社会信用体系',
    val: 'integrity',
    exp: '完善社会信用体系，构建“一处失信，处处受限”的信用惩戒机制。'
  },
  // --- 友善 Friendship ---
  {
    desc: '仁者爱人',
    val: 'friendship',
    exp: '友善是处理人际关系的基本准则，体现了中华文化“推己及人”的智慧。'
  },
  {
    desc: '雷锋精神',
    val: 'friendship',
    exp: '积小善为大善，善莫大焉。弘扬奉献、友爱、互助、进步的志愿精神。'
  },
  {
    desc: '邻里守望',
    val: 'friendship',
    exp: '营造互帮互助、和睦相处的社会氛围，构建和谐人际关系。'
  }
];

export const GAME_ITEMS: GameItem[] = RAW_ITEMS.map((item, index) => {
  const coreVal = CORE_VALUES.find(v => v.id === item.val)!;
  return {
    id: `q-${index}`,
    description: item.desc,
    valueId: item.val,
    level: coreVal.level,
    explanation: item.exp,
    source: item.src
  };
});

export const getRandomItems = (count = 20): GameItem[] => {
  const shuffled = [...GAME_ITEMS];
  // Fisher-Yates
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}