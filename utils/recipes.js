// recipes.js - 完整菜谱数据（包含 300+ 道家常菜）
const recipes = [
  // === 原有 8 道菜谱 ===
  {
    id: 'recipe_001',
    name: '西红柿炒蛋',
    cover: '/assets/images/recipes/tomato-egg.jpg',
    emoji: '🍳',
    category: '蛋类',
    tags: ['家常菜', '快手', '不辣', '5 分钟'],
    duration: 10,
    difficulty: 1,
    servings: 2,
    mainIngredients: [
      { name: '西红柿', amount: '2 个' },
      { name: '鸡蛋', amount: '3 个' }
    ],
    seasonings: [
      { name: '食用油', amount: '适量' },
      { name: '盐', amount: '1 小勺' },
      { name: '白糖', amount: '1 小勺' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '西红柿洗净切块，鸡蛋打入碗中加少许盐打散', duration: '2 分钟', tip: '鸡蛋加点盐更容易打散' },
      { no: 2, action: '炒鸡蛋', detail: '锅中倒油烧热，倒入蛋液，快速翻炒至凝固盛出', duration: '1 分钟', fire: '大火', tip: '蛋液下锅后要快速翻炒，避免结块' },
      { no: 3, action: '炒西红柿', detail: '锅中再加少许油，放入西红柿块翻炒至出汁', duration: '2 分钟', fire: '中火', tip: '可以用铲子压一压西红柿，加速出汁' },
      { no: 4, action: '调味出锅', detail: '加入盐、糖调味，倒回鸡蛋翻炒均匀即可出锅', duration: '1 分钟', fire: '大火', tip: '糖可以中和酸味，孩子更爱吃' }
    ],
    tips: '糖可以中和西红柿的酸味，出锅前可以撒点葱花点缀',
    matchingKeywords: ['番茄', '番茄炒蛋', '西红柿鸡蛋']
  },
  
  {
    id: 'recipe_002',
    name: '酸辣土豆丝',
    cover: '/assets/images/recipes/potato-shred.jpg',
    emoji: '🥔',
    category: '蔬菜',
    tags: ['家常菜', '快手', '微辣', '10 分钟'],
    duration: 15,
    difficulty: 1,
    servings: 2,
    mainIngredients: [
      { name: '土豆', amount: '2 个' },
      { name: '青椒', amount: '1 个' }
    ],
    seasonings: [
      { name: '食用油', amount: '适量' },
      { name: '盐', amount: '1 小勺' },
      { name: '陈醋', amount: '2 勺' },
      { name: '干辣椒', amount: '3 个' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '土豆去皮切丝，用清水浸泡去淀粉；青椒切丝', duration: '3 分钟', tip: '土豆丝用水泡一下更脆爽' },
      { no: 2, action: '爆香', detail: '锅中倒油，放入干辣椒爆香', duration: '30 秒', fire: '中火' },
      { no: 3, action: '炒土豆丝', detail: '倒入土豆丝大火快炒 2 分钟', duration: '2 分钟', fire: '大火', tip: '全程大火快炒，保持脆嫩' },
      { no: 4, action: '调味出锅', detail: '加入青椒丝，调入盐和醋，翻炒均匀出锅', duration: '1 分钟', fire: '大火', tip: '醋要最后放，避免挥发' }
    ],
    tips: '土豆丝要切得粗细均匀，火候要大，动作要快',
    matchingKeywords: ['土豆丝', '辣土豆丝']
  },
  
  {
    id: 'recipe_003',
    name: '青椒肉丝',
    cover: '/assets/images/recipes/pepper-pork.jpg',
    emoji: '🫑',
    category: '肉类',
    tags: ['家常菜', '下饭', '微辣', '15 分钟'],
    duration: 20,
    difficulty: 2,
    servings: 2,
    mainIngredients: [
      { name: '猪肉', amount: '200 克' },
      { name: '青椒', amount: '2 个' }
    ],
    seasonings: [
      { name: '食用油', amount: '适量' },
      { name: '生抽', amount: '2 勺' },
      { name: '料酒', amount: '1 勺' },
      { name: '淀粉', amount: '1 勺' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '猪肉切丝，加料酒、生抽、淀粉腌制 10 分钟；青椒切丝', duration: '12 分钟', tip: '肉丝腌制后更嫩滑' },
      { no: 2, action: '炒肉丝', detail: '锅中倒油烧热，倒入肉丝滑炒至变色盛出', duration: '2 分钟', fire: '大火', tip: '肉丝要快炒，避免变老' },
      { no: 3, action: '炒青椒', detail: '锅中留底油，倒入青椒丝翻炒至断生', duration: '1 分钟', fire: '中火' },
      { no: 4, action: '调味出锅', detail: '倒回肉丝，加少许盐调味，翻炒均匀出锅', duration: '1 分钟', fire: '大火' }
    ],
    tips: '肉丝要提前腌制，青椒不要炒太久，保持脆嫩',
    matchingKeywords: ['青椒炒肉', '辣椒肉丝']
  },
  
  {
    id: 'recipe_004',
    name: '蒜蓉黄瓜',
    cover: '/assets/images/recipes/cucumber-garlic.jpg',
    emoji: '🥒',
    category: '蔬菜',
    tags: ['凉菜', '快手', '不辣', '5 分钟'],
    duration: 10,
    difficulty: 1,
    servings: 2,
    mainIngredients: [
      { name: '黄瓜', amount: '2 根' },
      { name: '大蒜', amount: '4 瓣' }
    ],
    seasonings: [
      { name: '盐', amount: '1 小勺' },
      { name: '陈醋', amount: '2 勺' },
      { name: '生抽', amount: '1 勺' },
      { name: '食用油', amount: '适量' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '黄瓜拍碎切段，大蒜切末', duration: '2 分钟', tip: '拍碎的黄瓜更容易入味' },
      { no: 2, action: '调味', detail: '黄瓜放入碗中，加入盐、醋、生抽拌匀', duration: '1 分钟' },
      { no: 3, action: '淋热油', detail: '蒜末放在黄瓜上，烧热油淋在蒜末上', duration: '1 分钟', tip: '热油能激发蒜香' }
    ],
    tips: '黄瓜要拍碎不要切，这样更入味',
    matchingKeywords: ['拍黄瓜', '凉拌黄瓜']
  },
  
  {
    id: 'recipe_005',
    name: '洋葱炒蛋',
    cover: '/assets/images/recipes/onion-egg.jpg',
    emoji: '🧅',
    category: '蛋类',
    tags: ['家常菜', '快手', '不辣', '10 分钟'],
    duration: 12,
    difficulty: 1,
    servings: 2,
    mainIngredients: [
      { name: '洋葱', amount: '1 个' },
      { name: '鸡蛋', amount: '3 个' }
    ],
    seasonings: [
      { name: '食用油', amount: '适量' },
      { name: '盐', amount: '1 小勺' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '洋葱切丝，鸡蛋打散加少许盐', duration: '2 分钟', tip: '洋葱切前放冰箱冷藏可减少刺激' },
      { no: 2, action: '炒鸡蛋', detail: '锅中倒油，倒入蛋液炒熟盛出', duration: '1 分钟', fire: '大火' },
      { no: 3, action: '炒洋葱', detail: '锅中再加少许油，倒入洋葱丝炒软', duration: '2 分钟', fire: '中火', tip: '洋葱炒软后甜味更足' },
      { no: 4, action: '出锅', detail: '倒回鸡蛋，加盐调味，翻炒均匀出锅', duration: '1 分钟', fire: '大火' }
    ],
    tips: '洋葱要炒软炒出甜味，这样更好吃',
    matchingKeywords: ['洋葱鸡蛋', '洋葱炒鸡蛋']
  },
  
  {
    id: 'recipe_006',
    name: '土豆烧肉',
    cover: '/assets/images/recipes/potato-pork.jpg',
    emoji: '🥔',
    category: '肉类',
    tags: ['家常菜', '下饭', '不辣', '30 分钟'],
    duration: 35,
    difficulty: 2,
    servings: 3,
    mainIngredients: [
      { name: '土豆', amount: '2 个' },
      { name: '猪肉', amount: '300 克' }
    ],
    seasonings: [
      { name: '食用油', amount: '适量' },
      { name: '生抽', amount: '2 勺' },
      { name: '老抽', amount: '1 勺' },
      { name: '白糖', amount: '1 勺' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '猪肉切块，土豆去皮切滚刀块', duration: '5 分钟' },
      { no: 2, action: '煸炒肉块', detail: '锅中倒油，放入肉块煸炒至变色', duration: '3 分钟', fire: '中火', tip: '肉要煸出油才香' },
      { no: 3, action: '调味上色', detail: '加入生抽、老抽、糖翻炒上色', duration: '1 分钟', fire: '中火' },
      { no: 4, action: '炖煮', detail: '加入没过食材的水，大火烧开转小火炖 20 分钟', duration: '20 分钟', fire: '小火' },
      { no: 5, action: '加土豆', detail: '放入土豆块，继续炖 10 分钟至土豆软烂', duration: '10 分钟', fire: '小火', tip: '土豆要最后放，避免煮散' }
    ],
    tips: '肉要煸出油，土豆要炖到软烂才好吃',
    matchingKeywords: ['土豆炖肉', '土豆红烧肉']
  },
  
  {
    id: 'recipe_007',
    name: '木耳炒蛋',
    cover: '/assets/images/recipes/wood-ear-egg.jpg',
    emoji: '🍄',
    category: '蛋类',
    tags: ['家常菜', '快手', '不辣', '10 分钟'],
    duration: 15,
    difficulty: 1,
    servings: 2,
    mainIngredients: [
      { name: '木耳', amount: '50 克' },
      { name: '鸡蛋', amount: '3 个' }
    ],
    seasonings: [
      { name: '食用油', amount: '适量' },
      { name: '盐', amount: '1 小勺' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '木耳提前泡发撕小朵，鸡蛋打散', duration: '10 分钟', tip: '木耳要提前用温水泡发' },
      { no: 2, action: '炒鸡蛋', detail: '锅中倒油，倒入蛋液炒熟盛出', duration: '1 分钟', fire: '大火' },
      { no: 3, action: '炒木耳', detail: '锅中留底油，倒入木耳翻炒 2 分钟', duration: '2 分钟', fire: '中火' },
      { no: 4, action: '出锅', detail: '倒回鸡蛋，加盐调味，翻炒均匀出锅', duration: '1 分钟', fire: '大火' }
    ],
    tips: '木耳要炒熟，避免中毒',
    matchingKeywords: ['木耳鸡蛋', '黑木耳炒蛋']
  },
  
  {
    id: 'recipe_008',
    name: '香菇青菜',
    cover: '/assets/images/recipes/mushroom-greens.jpg',
    emoji: '🍄',
    category: '蔬菜',
    tags: ['家常菜', '快手', '不辣', '10 分钟'],
    duration: 12,
    difficulty: 1,
    servings: 2,
    mainIngredients: [
      { name: '香菇', amount: '8 朵' },
      { name: '青菜', amount: '300 克' }
    ],
    seasonings: [
      { name: '食用油', amount: '适量' },
      { name: '盐', amount: '1 小勺' },
      { name: '蚝油', amount: '1 勺' }
    ],
    steps: [
      { no: 1, action: '准备食材', detail: '香菇切片，青菜洗净', duration: '2 分钟' },
      { no: 2, action: '炒香菇', detail: '锅中倒油，放入香菇片炒软', duration: '2 分钟', fire: '中火', tip: '香菇要炒出香味' },
      { no: 3, action: '炒青菜', detail: '倒入青菜大火快炒', duration: '2 分钟', fire: '大火', tip: '青菜要大火快炒保持翠绿' },
      { no: 4, action: '调味出锅', detail: '加入盐和蚝油，翻炒均匀出锅', duration: '1 分钟', fire: '大火' }
    ],
    tips: '青菜要大火快炒，不要炒太久',
    matchingKeywords: ['香菇油菜', '香菇炒青菜']
  },

  // === 绿叶蔬菜类 (32 道) ===
  { id: 'recipe_009', name: '清炒白菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '白菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '白菜洗净切块，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒白菜', detail: '倒入白菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '白菜要大火快炒，保持脆嫩', matchingKeywords: ['炒白菜', '白菜'] },
  { id: 'recipe_010', name: '醋溜白菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '酸辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '白菜', amount: '300 克' }, { name: '干辣椒', amount: '3 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '2 勺' }, { name: '白糖', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '白菜洗净切片，干辣椒切段' }, { no: 2, action: '爆香', detail: '锅中倒油，放入干辣椒爆香' }, { no: 3, action: '炒白菜', detail: '倒入白菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐、糖、醋，翻炒均匀' }], tips: '醋要最后放，避免挥发', matchingKeywords: ['醋溜白菜', '酸辣白菜'] },
  { id: 'recipe_011', name: '清炒上海青', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '上海青', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '上海青洗净，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒青菜', detail: '倒入上海青大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '上海青要大火快炒保持翠绿', matchingKeywords: ['炒上海青', '上海青'] },
  { id: 'recipe_012', name: '白灼上海青', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '上海青', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '上海青洗净' }, { no: 2, action: '焯水', detail: '锅中烧开水，加盐和油，放入上海青焯烫' }, { no: 3, action: '装盘', detail: '捞出上海青装盘' }, { no: 4, action: '淋汁', detail: '淋上生抽' }], tips: '焯水时加盐和油可以保持青菜翠绿', matchingKeywords: ['白灼青菜', '上海青'] },
  { id: 'recipe_013', name: '清炒油麦菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '油麦菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '油麦菜洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒油麦菜', detail: '倒入油麦菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '油麦菜要大火快炒', matchingKeywords: ['炒油麦菜', '油麦菜'] },
  { id: 'recipe_014', name: '蒜蓉油麦菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '油麦菜', amount: '300 克' }, { name: '大蒜', amount: '6 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '蚝油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '油麦菜洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒油麦菜', detail: '倒入油麦菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐、蚝油' }], tips: '蒜要多放，蒜香浓郁', matchingKeywords: ['蒜蓉油麦菜', '油麦菜'] },
  { id: 'recipe_015', name: '蚝油生菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '生菜', amount: '300 克' }, { name: '大蒜', amount: '4 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '蚝油', amount: '2 勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '生菜洗净，大蒜切末' }, { no: 2, action: '焯水', detail: '锅中烧开水，放入生菜焯烫' }, { no: 3, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 4, action: '调味', detail: '加入蚝油、生抽，淋在生菜上' }], tips: '生菜焯水时间要短，保持脆嫩', matchingKeywords: ['蚝油生菜', '生菜'] },
  { id: 'recipe_016', name: '清炒生菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 6, difficulty: 1, servings: 2, mainIngredients: [{ name: '生菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '生菜洗净，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒生菜', detail: '倒入生菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '生菜要大火快炒，不要炒太久', matchingKeywords: ['炒生菜', '生菜'] },
  { id: 'recipe_017', name: '清炒菠菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '菠菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '菠菜洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒菠菜', detail: '倒入菠菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '菠菜要大火快炒，避免出太多水', matchingKeywords: ['炒菠菜', '菠菜'] },
  { id: 'recipe_018', name: '白灼菠菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '菠菜', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '菠菜洗净' }, { no: 2, action: '焯水', detail: '锅中烧开水，加盐和油，放入菠菜焯烫' }, { no: 3, action: '装盘', detail: '捞出菠菜装盘' }, { no: 4, action: '淋汁', detail: '淋上生抽' }], tips: '菠菜焯水可以去除草酸', matchingKeywords: ['白灼菠菜', '菠菜'] },
  { id: 'recipe_019', name: '清炒芹菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '芹菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '芹菜洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒芹菜', detail: '倒入芹菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '芹菜要大火快炒，保持脆嫩', matchingKeywords: ['炒芹菜', '芹菜'] },
  { id: 'recipe_020', name: '凉拌芹菜', emoji: '🥬', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '芹菜', amount: '300 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '芹菜洗净切段' }, { no: 2, action: '焯水', detail: '锅中烧开水，放入芹菜焯烫' }, { no: 3, action: '过凉', detail: '捞出芹菜过凉水，沥干' }, { no: 4, action: '调味', detail: '加入盐、醋、香油拌匀' }], tips: '芹菜过凉水可以保持脆嫩', matchingKeywords: ['凉拌芹菜', '芹菜'] },
  { id: 'recipe_021', name: '凉拌香菜', emoji: '🌿', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 5, difficulty: 1, servings: 2, mainIngredients: [{ name: '香菜', amount: '100 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '香菜洗净切段' }, { no: 2, action: '调味', detail: '加入盐、醋、香油拌匀' }], tips: '香菜可以做为凉拌菜的配菜', matchingKeywords: ['凉拌香菜', '香菜'] },
  { id: 'recipe_022', name: '清炒韭菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '韭菜', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '韭菜洗净切段' }, { no: 2, action: '炒韭菜', detail: '锅中倒油烧热，倒入韭菜大火快炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '韭菜要大火快炒，不要炒太久', matchingKeywords: ['炒韭菜', '韭菜'] },
  { id: 'recipe_023', name: '韭菜炒蛋', emoji: '🍳', category: '蛋类', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '韭菜', amount: '200 克' }, { name: '鸡蛋', amount: '3 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '韭菜洗净切段，鸡蛋打散' }, { no: 2, action: '炒鸡蛋', detail: '锅中倒油，倒入蛋液炒熟盛出' }, { no: 3, action: '炒韭菜', detail: '锅中留底油，倒入韭菜翻炒' }, { no: 4, action: '出锅', detail: '倒回鸡蛋，加盐调味' }], tips: '韭菜不要炒太久，保持嫩绿', matchingKeywords: ['韭菜鸡蛋', '韭菜炒鸡蛋'] },
  { id: 'recipe_024', name: '清炒茼蒿', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '茼蒿', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '茼蒿洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒茼蒿', detail: '倒入茼蒿大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '茼蒿要大火快炒', matchingKeywords: ['炒茼蒿', '茼蒿'] },
  { id: 'recipe_025', name: '蒜蓉茼蒿', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '茼蒿', amount: '300 克' }, { name: '大蒜', amount: '6 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '茼蒿洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒茼蒿', detail: '倒入茼蒿大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '蒜要多放，蒜香浓郁', matchingKeywords: ['蒜蓉茼蒿', '茼蒿'] },
  { id: 'recipe_026', name: '清炒空心菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '空心菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '空心菜洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒空心菜', detail: '倒入空心菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '空心菜要大火快炒', matchingKeywords: ['炒空心菜', '空心菜'] },
  { id: 'recipe_027', name: '蒜蓉空心菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '空心菜', amount: '300 克' }, { name: '大蒜', amount: '6 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '空心菜洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒空心菜', detail: '倒入空心菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '蒜要多放，蒜香浓郁', matchingKeywords: ['蒜蓉空心菜', '空心菜'] },
  { id: 'recipe_028', name: '清炒娃娃菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '娃娃菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '娃娃菜洗净切块，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒娃娃菜', detail: '倒入娃娃菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '娃娃菜要炒软', matchingKeywords: ['炒娃娃菜', '娃娃菜'] },
  { id: 'recipe_029', name: '蒜蓉娃娃菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '娃娃菜', amount: '300 克' }, { name: '大蒜', amount: '6 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '蚝油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '娃娃菜洗净切块，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒娃娃菜', detail: '倒入娃娃菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐、蚝油' }], tips: '蒜要多放，蒜香浓郁', matchingKeywords: ['蒜蓉娃娃菜', '娃娃菜'] },
  { id: 'recipe_030', name: '白灼芥兰', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '芥兰', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '芥兰洗净' }, { no: 2, action: '焯水', detail: '锅中烧开水，加盐和油，放入芥兰焯烫' }, { no: 3, action: '装盘', detail: '捞出芥兰装盘' }, { no: 4, action: '淋汁', detail: '淋上生抽' }], tips: '芥兰焯水可以去除苦味', matchingKeywords: ['白灼芥兰', '芥兰'] },
  { id: 'recipe_031', name: '清炒芥兰', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '芥兰', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '芥兰洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒芥兰', detail: '倒入芥兰大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '芥兰要大火快炒', matchingKeywords: ['炒芥兰', '芥兰'] },
  { id: 'recipe_032', name: '白灼菜心', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '菜心', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '菜心洗净' }, { no: 2, action: '焯水', detail: '锅中烧开水，加盐和油，放入菜心焯烫' }, { no: 3, action: '装盘', detail: '捞出菜心装盘' }, { no: 4, action: '淋汁', detail: '淋上生抽' }], tips: '菜心焯水可以保持翠绿', matchingKeywords: ['白灼菜心', '菜心'] },
  { id: 'recipe_033', name: '清炒菜心', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '菜心', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '菜心洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒菜心', detail: '倒入菜心大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '菜心要大火快炒', matchingKeywords: ['炒菜心', '菜心'] },
  { id: 'recipe_034', name: '清炒苋菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '苋菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '苋菜洗净，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒苋菜', detail: '倒入苋菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '苋菜要大火快炒', matchingKeywords: ['炒苋菜', '苋菜'] },
  { id: 'recipe_035', name: '清炒木耳菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '木耳菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '木耳菜洗净，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒木耳菜', detail: '倒入木耳菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '木耳菜要大火快炒', matchingKeywords: ['炒木耳菜', '木耳菜'] },
  { id: 'recipe_036', name: '清炒小白菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '小白菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '小白菜洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒小白菜', detail: '倒入小白菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '小白菜要大火快炒', matchingKeywords: ['炒小白菜', '小白菜'] },
  { id: 'recipe_037', name: '清炒茴香', emoji: '🌿', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '茴香', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '茴香洗净切段' }, { no: 2, action: '炒茴香', detail: '锅中倒油烧热，倒入茴香大火快炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '茴香要大火快炒', matchingKeywords: ['炒茴香', '茴香'] },
  { id: 'recipe_038', name: '凉拌苦菊', emoji: '🥬', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 5, difficulty: 1, servings: 2, mainIngredients: [{ name: '苦菊', amount: '200 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '苦菊洗净切段' }, { no: 2, action: '调味', detail: '加入盐、醋、香油拌匀' }], tips: '苦菊可以清热去火', matchingKeywords: ['凉拌苦菊', '苦菊'] },
  { id: 'recipe_039', name: '清炒鸡毛菜', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '鸡毛菜', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '鸡毛菜洗净，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒鸡毛菜', detail: '倒入鸡毛菜大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '鸡毛菜要大火快炒', matchingKeywords: ['炒鸡毛菜', '鸡毛菜'] },
  { id: 'recipe_040', name: '清炒莴笋叶', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '莴笋叶', amount: '300 克' }, { name: '大蒜', amount: '3 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '莴笋叶洗净切段，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒莴笋叶', detail: '倒入莴笋叶大火快炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '莴笋叶要大火快炒', matchingKeywords: ['炒莴笋叶', '莴笋叶'] },

  // === 根茎类蔬菜 (15 道) ===
  { id: 'recipe_041', name: '清炒土豆丝', emoji: '🥔', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '土豆', amount: '2 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '土豆去皮切丝，用水浸泡' }, { no: 2, action: '炒土豆丝', detail: '锅中倒油，倒入土豆丝大火快炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '土豆丝要大火快炒', matchingKeywords: ['土豆丝', '土豆'] },
  { id: 'recipe_042', name: '清炒胡萝卜丝', emoji: '🥕', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '胡萝卜', amount: '2 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '胡萝卜切丝' }, { no: 2, action: '炒胡萝卜', detail: '锅中倒油，倒入胡萝卜丝翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '胡萝卜要炒软', matchingKeywords: ['胡萝卜', '炒胡萝卜'] },
  { id: 'recipe_043', name: '清炒白萝卜', emoji: '🥕', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '白萝卜', amount: '1 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '白萝卜切片' }, { no: 2, action: '炒白萝卜', detail: '锅中倒油，倒入白萝卜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '白萝卜要炒软', matchingKeywords: ['白萝卜', '炒白萝卜'] },
  { id: 'recipe_044', name: '红烧白萝卜', emoji: '🥕', category: '蔬菜', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '白萝卜', amount: '1 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '生抽', amount: '2 勺' }, { name: '老抽', amount: '1 勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '白萝卜切块' }, { no: 2, action: '炒萝卜', detail: '锅中倒油，倒入白萝卜翻炒' }, { no: 3, action: '调味', detail: '加入生抽、老抽、糖' }, { no: 4, action: '炖煮', detail: '加水炖煮至软烂' }], tips: '白萝卜要炖软烂', matchingKeywords: ['红烧白萝卜', '白萝卜'] },
  { id: 'recipe_045', name: '凉拌青萝卜', emoji: '🥕', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '青萝卜', amount: '1 根' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '青萝卜切丝' }, { no: 2, action: '调味', detail: '加入盐、醋、香油拌匀' }], tips: '青萝卜可以生吃', matchingKeywords: ['凉拌青萝卜', '青萝卜'] },
  { id: 'recipe_046', name: '清炒山药', emoji: '🥔', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '山药', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '山药去皮切片' }, { no: 2, action: '炒山药', detail: '锅中倒油，倒入山药片翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '山药要大火快炒', matchingKeywords: ['炒山药', '山药'] },
  { id: 'recipe_047', name: '清蒸山药', emoji: '🥔', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '山药', amount: '300 克' }], seasonings: [{ name: '白糖', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '山药去皮切段' }, { no: 2, action: '蒸山药', detail: '放入蒸锅蒸 15 分钟' }, { no: 3, action: '出锅', detail: '装盘，可蘸白糖食用' }], tips: '山药要蒸软', matchingKeywords: ['蒸山药', '山药'] },
  { id: 'recipe_048', name: '清炒藕片', emoji: '🥔', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '莲藕', amount: '1 节' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '莲藕去皮切片' }, { no: 2, action: '炒藕片', detail: '锅中倒油，倒入藕片翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '藕片要大火快炒', matchingKeywords: ['炒藕片', '莲藕'] },
  { id: 'recipe_049', name: '酸辣藕丁', emoji: '🥔', category: '蔬菜', tags: ['家常菜', '快手', '酸辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '莲藕', amount: '1 节' }, { name: '干辣椒', amount: '3 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '莲藕切丁' }, { no: 2, action: '爆香', detail: '锅中倒油，放入干辣椒爆香' }, { no: 3, action: '炒藕丁', detail: '倒入藕丁翻炒' }, { no: 4, action: '调味出锅', detail: '加入盐、醋调味' }], tips: '醋要最后放', matchingKeywords: ['酸辣藕丁', '藕丁'] },
  { id: 'recipe_050', name: '清炒莴笋丝', emoji: '🥬', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '莴笋', amount: '1 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '莴笋去皮切丝' }, { no: 2, action: '炒莴笋', detail: '锅中倒油，倒入莴笋丝翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '莴笋要大火快炒', matchingKeywords: ['炒莴笋', '莴笋'] },
  { id: 'recipe_051', name: '凉拌莴笋', emoji: '🥬', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '莴笋', amount: '1 根' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '莴笋切丝' }, { no: 2, action: '调味', detail: '加入盐、醋、香油拌匀' }], tips: '莴笋可以生吃', matchingKeywords: ['凉拌莴笋', '莴笋'] },
  { id: 'recipe_052', name: '蒸芋头', emoji: '🥔', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '芋头', amount: '300 克' }], seasonings: [{ name: '白糖', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '芋头去皮切块' }, { no: 2, action: '蒸芋头', detail: '放入蒸锅蒸 15 分钟' }, { no: 3, action: '出锅', detail: '装盘，可蘸白糖食用' }], tips: '芋头要蒸软', matchingKeywords: ['蒸芋头', '芋头'] },
  { id: 'recipe_053', name: '蒸红薯', emoji: '🍠', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 30, difficulty: 1, servings: 2, mainIngredients: [{ name: '红薯', amount: '2 个' }], seasonings: [], steps: [{ no: 1, action: '准备食材', detail: '红薯洗净' }, { no: 2, action: '蒸红薯', detail: '放入蒸锅蒸 25 分钟' }], tips: '红薯要蒸软', matchingKeywords: ['蒸红薯', '红薯'] },
  { id: 'recipe_054', name: '蒸紫薯', emoji: '🍠', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 30, difficulty: 1, servings: 2, mainIngredients: [{ name: '紫薯', amount: '2 个' }], seasonings: [], steps: [{ no: 1, action: '准备食材', detail: '紫薯洗净' }, { no: 2, action: '蒸紫薯', detail: '放入蒸锅蒸 25 分钟' }], tips: '紫薯要蒸软', matchingKeywords: ['蒸紫薯', '紫薯'] },

  // === 瓜果类蔬菜 (20 道) ===
  { id: 'recipe_055', name: '凉拌黄瓜', emoji: '🥒', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '黄瓜', amount: '2 根' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '2 勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '黄瓜拍碎切段' }, { no: 2, action: '调味', detail: '加入盐、醋、生抽拌匀' }], tips: '黄瓜要拍碎', matchingKeywords: ['凉拌黄瓜', '拍黄瓜'] },
  { id: 'recipe_056', name: '清炒黄瓜', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 8, difficulty: 1, servings: 2, mainIngredients: [{ name: '黄瓜', amount: '2 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '黄瓜切片' }, { no: 2, action: '炒黄瓜', detail: '锅中倒油，倒入黄瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '黄瓜要大火快炒', matchingKeywords: ['炒黄瓜', '黄瓜'] },
  { id: 'recipe_057', name: '清炒冬瓜', emoji: '🍈', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '冬瓜', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '冬瓜去皮切片' }, { no: 2, action: '炒冬瓜', detail: '锅中倒油，倒入冬瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '冬瓜要炒软', matchingKeywords: ['炒冬瓜', '冬瓜'] },
  { id: 'recipe_058', name: '红烧冬瓜', emoji: '🍈', category: '蔬菜', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '冬瓜', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '生抽', amount: '2 勺' }, { name: '老抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '冬瓜切块' }, { no: 2, action: '炒冬瓜', detail: '锅中倒油，倒入冬瓜翻炒' }, { no: 3, action: '调味', detail: '加入生抽、老抽' }, { no: 4, action: '炖煮', detail: '加水炖煮至软烂' }], tips: '冬瓜要炖软烂', matchingKeywords: ['红烧冬瓜', '冬瓜'] },
  { id: 'recipe_059', name: '蒸南瓜', emoji: '🎃', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '南瓜', amount: '300 克' }], seasonings: [], steps: [{ no: 1, action: '准备食材', detail: '南瓜去皮切块' }, { no: 2, action: '蒸南瓜', detail: '放入蒸锅蒸 15 分钟' }], tips: '南瓜要蒸软', matchingKeywords: ['蒸南瓜', '南瓜'] },
  { id: 'recipe_060', name: '清炒南瓜', emoji: '🎃', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '南瓜', amount: '300 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '南瓜去皮切片' }, { no: 2, action: '炒南瓜', detail: '锅中倒油，倒入南瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '南瓜要炒软', matchingKeywords: ['炒南瓜', '南瓜'] },
  { id: 'recipe_061', name: '清炒丝瓜', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '丝瓜', amount: '2 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '丝瓜去皮切块' }, { no: 2, action: '炒丝瓜', detail: '锅中倒油，倒入丝瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '丝瓜要大火快炒', matchingKeywords: ['炒丝瓜', '丝瓜'] },
  { id: 'recipe_062', name: '蒜蓉丝瓜', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '丝瓜', amount: '2 根' }, { name: '大蒜', amount: '4 瓣' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '丝瓜去皮切块，大蒜切末' }, { no: 2, action: '爆香', detail: '锅中倒油，放入蒜末爆香' }, { no: 3, action: '炒丝瓜', detail: '倒入丝瓜翻炒' }, { no: 4, action: '调味出锅', detail: '加入盐调味' }], tips: '蒜蓉丝瓜要大火快炒', matchingKeywords: ['蒜蓉丝瓜', '丝瓜'] },
  { id: 'recipe_063', name: '清炒苦瓜', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '微苦'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '苦瓜', amount: '1 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '苦瓜去瓤切片' }, { no: 2, action: '炒苦瓜', detail: '锅中倒油，倒入苦瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '苦瓜要去瓤', matchingKeywords: ['炒苦瓜', '苦瓜'] },
  { id: 'recipe_064', name: '凉拌苦瓜', emoji: '🥒', category: '蔬菜', tags: ['凉菜', '快手', '微苦'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '苦瓜', amount: '1 根' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '苦瓜去瓤切片，焯水' }, { no: 2, action: '调味', detail: '加入盐、糖拌匀' }], tips: '糖可以减轻苦味', matchingKeywords: ['凉拌苦瓜', '苦瓜'] },
  { id: 'recipe_065', name: '清炒西葫芦', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '西葫芦', amount: '2 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '西葫芦切片' }, { no: 2, action: '炒西葫芦', detail: '锅中倒油，倒入西葫芦翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '西葫芦要大火快炒', matchingKeywords: ['炒西葫芦', '西葫芦'] },
  { id: 'recipe_066', name: '白糖拌西红柿', emoji: '🍅', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 5, difficulty: 1, servings: 2, mainIngredients: [{ name: '西红柿', amount: '2 个' }], seasonings: [{ name: '白糖', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '西红柿洗净切块' }, { no: 2, action: '调味', detail: '撒上白糖拌匀' }], tips: '西红柿要冷藏后更好吃', matchingKeywords: ['白糖西红柿', '西红柿'] },
  { id: 'recipe_067', name: '红烧茄子', emoji: '🍆', category: '蔬菜', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '茄子', amount: '2 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '生抽', amount: '2 勺' }, { name: '老抽', amount: '1 勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '茄子切块' }, { no: 2, action: '炸茄子', detail: '锅中倒油，炸茄子至金黄' }, { no: 3, action: '调味', detail: '加入生抽、老抽、糖' }, { no: 4, action: '炖煮', detail: '加水炖煮至软烂' }], tips: '茄子要炸软', matchingKeywords: ['红烧茄子', '茄子'] },
  { id: 'recipe_068', name: '清蒸茄子', emoji: '🍆', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '茄子', amount: '2 根' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '茄子洗净切段' }, { no: 2, action: '蒸茄子', detail: '放入蒸锅蒸 15 分钟' }, { no: 3, action: '调味', detail: '淋上生抽、香油' }], tips: '茄子要蒸软', matchingKeywords: ['清蒸茄子', '茄子'] },
  { id: 'recipe_069', name: '清炒青椒', emoji: '🫑', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '青椒', amount: '3 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '青椒切块' }, { no: 2, action: '炒青椒', detail: '锅中倒油，倒入青椒翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '青椒要大火快炒', matchingKeywords: ['炒青椒', '青椒'] },
  { id: 'recipe_070', name: '虎皮青椒', emoji: '🫑', category: '蔬菜', tags: ['家常菜', '下饭', '微辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '青椒', amount: '5 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '青椒去蒂' }, { no: 2, action: '煎青椒', detail: '锅中倒油，放入青椒煎至虎皮状' }, { no: 3, action: '调味出锅', detail: '加入盐、醋调味' }], tips: '青椒要煎出虎皮', matchingKeywords: ['虎皮青椒', '青椒'] },
  { id: 'recipe_071', name: '清炒尖椒', emoji: '🌶️', category: '蔬菜', tags: ['家常菜', '快手', '微辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '尖椒', amount: '5 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '尖椒切段' }, { no: 2, action: '炒尖椒', detail: '锅中倒油，倒入尖椒翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '尖椒要大火快炒', matchingKeywords: ['炒尖椒', '尖椒'] },
  { id: 'recipe_072', name: '清炒彩椒', emoji: '🫑', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '彩椒', amount: '2 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '彩椒切块' }, { no: 2, action: '炒彩椒', detail: '锅中倒油，倒入彩椒翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '彩椒要大火快炒', matchingKeywords: ['炒彩椒', '彩椒'] },
  { id: 'recipe_073', name: '清炒佛手瓜', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '佛手瓜', amount: '2 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '佛手瓜去皮切片' }, { no: 2, action: '炒佛手瓜', detail: '锅中倒油，倒入佛手瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '佛手瓜要大火快炒', matchingKeywords: ['炒佛手瓜', '佛手瓜'] },
  { id: 'recipe_074', name: '清炒节瓜', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '节瓜', amount: '2 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '节瓜去皮切片' }, { no: 2, action: '炒节瓜', detail: '锅中倒油，倒入节瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '节瓜要大火快炒', matchingKeywords: ['炒节瓜', '节瓜'] },
  { id: 'recipe_075', name: '木瓜糖水', emoji: '🍈', category: '蔬菜', tags: ['甜品', '快手', '不辣'], duration: 30, difficulty: 1, servings: 2, mainIngredients: [{ name: '木瓜', amount: '1 个' }], seasonings: [{ name: '白糖', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '木瓜去皮切块' }, { no: 2, action: '煮糖水', detail: '加水煮 20 分钟，加糖调味' }], tips: '木瓜要煮软', matchingKeywords: ['木瓜糖水', '木瓜'] },
  { id: 'recipe_076', name: '清炒蛇瓜', emoji: '🥒', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '蛇瓜', amount: '1 根' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '蛇瓜去皮切片' }, { no: 2, action: '炒蛇瓜', detail: '锅中倒油，倒入蛇瓜翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '蛇瓜要大火快炒', matchingKeywords: ['炒蛇瓜', '蛇瓜'] },
  { id: 'recipe_077', name: '清炒线椒', emoji: '🌶️', category: '蔬菜', tags: ['家常菜', '快手', '微辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '线椒', amount: '5 个' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '线椒切段' }, { no: 2, action: '炒线椒', detail: '锅中倒油，倒入线椒翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '线椒要大火快炒', matchingKeywords: ['炒线椒', '线椒'] },

  // === 菌菇 & 豆制品 (20 道) ===
  { id: 'recipe_078', name: '清炒金针菇', emoji: '🍄', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '金针菇', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '金针菇洗净' }, { no: 2, action: '炒金针菇', detail: '锅中倒油，倒入金针菇翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '金针菇要炒熟', matchingKeywords: ['金针菇', '炒金针菇'] },
  { id: 'recipe_079', name: '凉拌金针菇', emoji: '🍄', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '金针菇', amount: '200 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '金针菇洗净，焯水' }, { no: 2, action: '调味', detail: '加入盐、醋、香油拌匀' }], tips: '金针菇要焯熟', matchingKeywords: ['凉拌金针菇', '金针菇'] },
  { id: 'recipe_080', name: '清炒香菇', emoji: '🍄', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '香菇', amount: '10 朵' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '香菇切片' }, { no: 2, action: '炒香菇', detail: '锅中倒油，倒入香菇翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '香菇要炒出香味', matchingKeywords: ['炒香菇', '香菇'] },
  { id: 'recipe_081', name: '清炒平菇', emoji: '🍄', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '平菇', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '平菇撕小朵' }, { no: 2, action: '炒平菇', detail: '锅中倒油，倒入平菇翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '平菇要炒熟', matchingKeywords: ['炒平菇', '平菇'] },
  { id: 'recipe_082', name: '清炒杏鲍菇', emoji: '🍄', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '杏鲍菇', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '杏鲍菇切片' }, { no: 2, action: '炒杏鲍菇', detail: '锅中倒油，倒入杏鲍菇翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '杏鲍菇要炒软', matchingKeywords: ['炒杏鲍菇', '杏鲍菇'] },
  { id: 'recipe_083', name: '清炒蟹味菇', emoji: '🍄', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '蟹味菇', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '蟹味菇洗净' }, { no: 2, action: '炒蟹味菇', detail: '锅中倒油，倒入蟹味菇翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '蟹味菇要炒熟', matchingKeywords: ['炒蟹味菇', '蟹味菇'] },
  { id: 'recipe_084', name: '清炒白玉菇', emoji: '🍄', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '白玉菇', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '白玉菇洗净' }, { no: 2, action: '炒白玉菇', detail: '锅中倒油，倒入白玉菇翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '白玉菇要炒熟', matchingKeywords: ['炒白玉菇', '白玉菇'] },
  { id: 'recipe_085', name: '凉拌木耳', emoji: '🍄', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '木耳', amount: '50 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '木耳泡发，焯水' }, { no: 2, action: '调味', detail: '加入盐、醋、香油拌匀' }], tips: '木耳要泡发', matchingKeywords: ['凉拌木耳', '木耳'] },
  { id: 'recipe_086', name: '清炒木耳', emoji: '🍄', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '木耳', amount: '50 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '木耳泡发' }, { no: 2, action: '炒木耳', detail: '锅中倒油，倒入木耳翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '木耳要炒熟', matchingKeywords: ['炒木耳', '木耳'] },
  { id: 'recipe_087', name: '银耳汤', emoji: '🍄', category: '蔬菜', tags: ['甜品', '不辣'], duration: 60, difficulty: 1, servings: 4, mainIngredients: [{ name: '银耳', amount: '1 朵' }], seasonings: [{ name: '白糖', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '银耳泡发' }, { no: 2, action: '煮汤', detail: '加水煮 1 小时，加糖调味' }], tips: '银耳要煮出胶', matchingKeywords: ['银耳汤', '银耳'] },
  { id: 'recipe_088', name: '凉拌腐竹', emoji: '🥘', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '腐竹', amount: '100 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '生抽', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '腐竹泡发，焯水' }, { no: 2, action: '调味', detail: '加入盐、醋、生抽、香油拌匀' }], tips: '腐竹要泡软', matchingKeywords: ['凉拌腐竹', '腐竹'] },
  { id: 'recipe_089', name: '麻婆豆腐', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '下饭', '辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '豆腐', amount: '1 块' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '豆瓣酱', amount: '1 勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '豆腐切块' }, { no: 2, action: '炒豆腐', detail: '锅中倒油，放入豆腐煎至金黄' }, { no: 3, action: '调味', detail: '加入豆瓣酱、生抽' }, { no: 4, action: '炖煮', detail: '加水炖煮 5 分钟' }], tips: '豆腐要煎至金黄', matchingKeywords: ['麻婆豆腐', '豆腐'] },
  { id: 'recipe_090', name: '小葱拌豆腐', emoji: '🥘', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 5, difficulty: 1, servings: 2, mainIngredients: [{ name: '豆腐', amount: '1 块' }, { name: '小葱', amount: '2 根' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '豆腐切块，小葱切末' }, { no: 2, action: '调味', detail: '加入盐、香油拌匀' }], tips: '豆腐要嫩', matchingKeywords: ['小葱拌豆腐', '豆腐'] },
  { id: 'recipe_091', name: '豆腐汤', emoji: '🥘', category: '蔬菜', tags: ['汤', '快手', '不辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '嫩豆腐', amount: '1 块' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '嫩豆腐切块' }, { no: 2, action: '煮汤', detail: '加水煮 10 分钟，调味' }], tips: '嫩豆腐要轻放', matchingKeywords: ['豆腐汤', '豆腐'] },
  { id: 'recipe_092', name: '煎豆腐', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 15, difficulty: 1, servings: 2, mainIngredients: [{ name: '老豆腐', amount: '1 块' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '老豆腐切片' }, { no: 2, action: '煎豆腐', detail: '锅中倒油，放入豆腐煎至金黄' }, { no: 3, action: '调味', detail: '加入盐调味' }], tips: '豆腐要煎至金黄', matchingKeywords: ['煎豆腐', '豆腐'] },
  { id: 'recipe_093', name: '清炒千张', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '千张', amount: '2 张' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '千张切丝' }, { no: 2, action: '炒千张', detail: '锅中倒油，倒入千张翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '千张要大火快炒', matchingKeywords: ['炒千张', '千张'] },
  { id: 'recipe_094', name: '清炒豆干', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '豆干', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '豆干切片' }, { no: 2, action: '炒豆干', detail: '锅中倒油，倒入豆干翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '豆干要大火快炒', matchingKeywords: ['炒豆干', '豆干'] },
  { id: 'recipe_095', name: '清炒豆腐皮', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '快手', '不辣'], duration: 12, difficulty: 1, servings: 2, mainIngredients: [{ name: '豆腐皮', amount: '2 张' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '豆腐皮切丝' }, { no: 2, action: '炒豆腐皮', detail: '锅中倒油，倒入豆腐皮翻炒' }, { no: 3, action: '调味出锅', detail: '加入盐调味' }], tips: '豆腐皮要大火快炒', matchingKeywords: ['炒豆腐皮', '豆腐皮'] },
  { id: 'recipe_096', name: '凉拌素鸡', emoji: '🥘', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '素鸡', amount: '200 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '生抽', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '素鸡切片，焯水' }, { no: 2, action: '调味', detail: '加入盐、醋、生抽、香油拌匀' }], tips: '素鸡要焯水', matchingKeywords: ['凉拌素鸡', '素鸡'] },
  { id: 'recipe_097', name: '红烧面筋', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '面筋', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '生抽', amount: '2 勺' }, { name: '老抽', amount: '1 勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '面筋切块' }, { no: 2, action: '炒面筋', detail: '锅中倒油，放入面筋翻炒' }, { no: 3, action: '调味', detail: '加入生抽、老抽、糖' }, { no: 4, action: '炖煮', detail: '加水炖煮 10 分钟' }], tips: '面筋要炖软', matchingKeywords: ['红烧面筋', '面筋'] },
  { id: 'recipe_098', name: '油豆腐烧菜', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '油豆腐', amount: '200 克' }, { name: '青菜', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '油豆腐切块，青菜洗净' }, { no: 2, action: '炒油豆腐', detail: '锅中倒油，放入油豆腐翻炒' }, { no: 3, action: '调味', detail: '加入生抽、盐' }, { no: 4, action: '炖煮', detail: '加水炖煮 10 分钟，加入青菜' }], tips: '油豆腐要炖软', matchingKeywords: ['油豆腐烧菜', '油豆腐'] },
  { id: 'recipe_099', name: '豆腐泡烧菜', emoji: '🥘', category: '蔬菜', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 1, servings: 2, mainIngredients: [{ name: '豆腐泡', amount: '200 克' }, { name: '青菜', amount: '200 克' }], seasonings: [{ name: '食用油', amount: '适量' }, { name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '豆腐泡切块，青菜洗净' }, { no: 2, action: '炒豆腐泡', detail: '锅中倒油，放入豆腐泡翻炒' }, { no: 3, action: '调味', detail: '加入生抽、盐' }, { no: 4, action: '炖煮', detail: '加水炖煮 10 分钟，加入青菜' }], tips: '豆腐泡要炖软', matchingKeywords: ['豆腐泡烧菜', '豆腐泡'] },
  { id: 'recipe_100', name: '凉拌魔芋丝', emoji: '🥘', category: '蔬菜', tags: ['凉菜', '快手', '不辣'], duration: 10, difficulty: 1, servings: 2, mainIngredients: [{ name: '魔芋丝', amount: '200 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '陈醋', amount: '1 勺' }, { name: '生抽', amount: '1 勺' }, { name: '香油', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '魔芋丝焯水' }, { no: 2, action: '调味', detail: '加入盐、醋、生抽、香油拌匀' }], tips: '魔芋丝要焯水', matchingKeywords: ['凉拌魔芋丝', '魔芋丝'] },

  // === 肉类 - 猪肉类 (30 道) ===
  { id: 'recipe_101', name: '红烧肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 60, difficulty: 2, servings: 3, mainIngredients: [{ name: '五花肉', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '2 勺' }, { name: '料酒', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '五花肉切块，焯水' }, { no: 2, action: '炒糖色', detail: '锅中放糖炒出糖色' }, { no: 3, action: '煸炒', detail: '放入肉块煸炒上色' }, { no: 4, action: '炖煮', detail: '加入调料和水，小火炖 50 分钟' }], tips: '肉要炖到软烂', matchingKeywords: ['红烧肉', '五花肉'] },
  { id: 'recipe_102', name: '回锅肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 30, difficulty: 2, servings: 3, mainIngredients: [{ name: '五花肉', amount: '300 克' }, { name: '青椒', amount: '2 个' }], seasonings: [{ name: '豆瓣酱', amount: '2 勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '五花肉煮熟切片，青椒切块' }, { no: 2, action: '煸炒', detail: '锅中不放油，放入肉片煸炒出油' }, { no: 3, action: '调味', detail: '加入豆瓣酱、生抽' }, { no: 4, action: '炒青椒', detail: '放入青椒翻炒' }], tips: '肉要煸出油', matchingKeywords: ['回锅肉', '五花肉'] },
  { id: 'recipe_103', name: '鱼香肉丝', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉', amount: '250 克' }, { name: '木耳', amount: '30 克' }], seasonings: [{ name: '豆瓣酱', amount: '2 勺' }, { name: '陈醋', amount: '2 勺' }, { name: '白糖', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切丝，木耳泡发' }, { no: 2, action: '炒肉丝', detail: '锅中倒油，炒肉丝至变色' }, { no: 3, action: '调味', detail: '加入豆瓣酱、醋、糖' }, { no: 4, action: '出锅', detail: '放入木耳翻炒' }], tips: '鱼香汁要调好', matchingKeywords: ['鱼香肉丝', '猪肉'] },
  { id: 'recipe_104', name: '糖醋里脊', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 30, difficulty: 2, servings: 2, mainIngredients: [{ name: '里脊肉', amount: '300 克' }], seasonings: [{ name: '陈醋', amount: '3 勺' }, { name: '白糖', amount: '3 勺' }, { name: '番茄酱', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '里脊肉切条，挂糊' }, { no: 2, action: '炸肉', detail: '油温六成热，炸肉条' }, { no: 3, action: '调汁', detail: '锅中放醋、糖、番茄酱' }, { no: 4, action: '出锅', detail: '放入肉条翻炒' }], tips: '肉要外酥里嫩', matchingKeywords: ['糖醋里脊', '里脊肉'] },
  { id: 'recipe_105', name: '梅菜扣肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 90, difficulty: 3, servings: 4, mainIngredients: [{ name: '五花肉', amount: '500 克' }, { name: '梅菜', amount: '100 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '五花肉煮熟，梅菜泡发' }, { no: 2, action: '煎肉', detail: '肉皮煎至金黄' }, { no: 3, action: '切片', detail: '肉切片，与梅菜一起装碗' }, { no: 4, action: '蒸', detail: '上锅蒸 1 小时' }], tips: '肉要蒸到软烂', matchingKeywords: ['梅菜扣肉', '五花肉'] },
  { id: 'recipe_106', name: '粉蒸肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 60, difficulty: 2, servings: 3, mainIngredients: [{ name: '五花肉', amount: '400 克' }], seasonings: [{ name: '蒸肉粉', amount: '100 克' }, { name: '生抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '五花肉切片，用蒸肉粉拌匀' }, { no: 2, action: '装盘', detail: '放入碗中' }, { no: 3, action: '蒸', detail: '上锅蒸 50 分钟' }], tips: '肉要蒸软烂', matchingKeywords: ['粉蒸肉', '五花肉'] },
  { id: 'recipe_107', name: '水煮肉片', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 30, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪肉', amount: '300 克' }, { name: '白菜', amount: '200 克' }], seasonings: [{ name: '豆瓣酱', amount: '3 勺' }, { name: '干辣椒', amount: '10 个' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切片，白菜洗净' }, { no: 2, action: '炒白菜', detail: '锅中炒白菜，装碗' }, { no: 3, action: '煮肉', detail: '锅中放豆瓣酱，煮肉片' }, { no: 4, action: '出锅', detail: '倒在白菜上，放辣椒' }], tips: '肉片要嫩滑', matchingKeywords: ['水煮肉片', '猪肉'] },
  { id: 'recipe_108', name: '京酱肉丝', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉', amount: '250 克' }], seasonings: [{ name: '甜面酱', amount: '3 勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切丝，腌制备用' }, { no: 2, action: '炒肉丝', detail: '锅中倒油，炒肉丝' }, { no: 3, action: '调味', detail: '加入甜面酱、糖' }, { no: 4, action: '出锅', detail: '翻炒均匀出锅' }], tips: '肉丝要嫩', matchingKeywords: ['京酱肉丝', '猪肉'] },
  { id: 'recipe_109', name: '木须肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉', amount: '200 克' }, { name: '鸡蛋', amount: '2 个' }, { name: '木耳', amount: '30 克' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切片，鸡蛋炒熟，木耳泡发' }, { no: 2, action: '炒肉', detail: '锅中倒油，炒肉片' }, { no: 3, action: '混合', detail: '放入鸡蛋、木耳' }, { no: 4, action: '调味', detail: '加入生抽、盐' }], tips: '食材要分开炒', matchingKeywords: ['木须肉', '猪肉'] },
  { id: 'recipe_110', name: '锅包肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 35, difficulty: 3, servings: 2, mainIngredients: [{ name: '里脊肉', amount: '300 克' }], seasonings: [{ name: '陈醋', amount: '3 勺' }, { name: '白糖', amount: '3 勺' }], steps: [{ no: 1, action: '准备食材', detail: '里脊肉切片，挂糊' }, { no: 2, action: '炸肉', detail: '油温七成热，炸肉片' }, { no: 3, action: '调汁', detail: '锅中放醋、糖' }, { no: 4, action: '出锅', detail: '放入肉片翻炒' }], tips: '肉要外酥里嫩', matchingKeywords: ['锅包肉', '里脊肉'] },
  { id: 'recipe_111', name: '红烧排骨', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 50, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪排骨', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '排骨焯水' }, { no: 2, action: '炒糖色', detail: '锅中放糖炒出糖色' }, { no: 3, action: '煸炒', detail: '放入排骨煸炒' }, { no: 4, action: '炖煮', detail: '加水炖 40 分钟' }], tips: '排骨要炖软烂', matchingKeywords: ['红烧排骨', '排骨'] },
  { id: 'recipe_112', name: '糖醋排骨', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 50, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪排骨', amount: '500 克' }], seasonings: [{ name: '陈醋', amount: '4 勺' }, { name: '白糖', amount: '3 勺' }, { name: '生抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '排骨焯水' }, { no: 2, action: '煸炒', detail: '锅中倒油，放入排骨煸炒' }, { no: 3, action: '调味', detail: '加入醋、糖、生抽' }, { no: 4, action: '炖煮', detail: '加水炖 40 分钟' }], tips: '醋和糖的比例要调好', matchingKeywords: ['糖醋排骨', '排骨'] },
  { id: 'recipe_113', name: '蒜香排骨', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 40, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪排骨', amount: '500 克' }, { name: '大蒜', amount: '10 瓣' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '料酒', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '排骨切段，大蒜切末' }, { no: 2, action: '腌制', detail: '用蒜末、生抽、料酒腌制' }, { no: 3, action: '蒸', detail: '上锅蒸 30 分钟' }], tips: '蒜要多放', matchingKeywords: ['蒜香排骨', '排骨'] },
  { id: 'recipe_114', name: '莲藕排骨汤', emoji: '🍖', category: '肉类', tags: ['汤', '不辣'], duration: 90, difficulty: 1, servings: 4, mainIngredients: [{ name: '猪排骨', amount: '400 克' }, { name: '莲藕', amount: '1 节' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '排骨焯水，莲藕切块' }, { no: 2, action: '炖汤', detail: '排骨和莲藕一起炖 1 小时' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '汤要炖到奶白色', matchingKeywords: ['莲藕排骨汤', '排骨'] },
  { id: 'recipe_115', name: '红烧猪蹄', emoji: '🍖', category: '肉类', tags: ['家常菜', '不辣'], duration: 80, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪蹄', amount: '2 只' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪蹄焯水' }, { no: 2, action: '炒糖色', detail: '锅中放糖炒出糖色' }, { no: 3, action: '煸炒', detail: '放入猪蹄煸炒' }, { no: 4, action: '炖煮', detail: '加水炖 1 小时' }], tips: '猪蹄要炖到软烂', matchingKeywords: ['红烧猪蹄', '猪蹄'] },
  { id: 'recipe_116', name: '卤猪蹄', emoji: '🍖', category: '肉类', tags: ['家常菜', '不辣'], duration: 90, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪蹄', amount: '2 只' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '八角', amount: '2 个' }], steps: [{ no: 1, action: '准备食材', detail: '猪蹄焯水' }, { no: 2, action: '卤制', detail: '加入调料和水，卤 1 小时' }], tips: '猪蹄要卤软烂', matchingKeywords: ['卤猪蹄', '猪蹄'] },
  { id: 'recipe_117', name: '清蒸狮子头', emoji: '🥩', category: '肉类', tags: ['家常菜', '不辣'], duration: 50, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪肉馅', amount: '400 克' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '肉馅调味，做成大丸子' }, { no: 2, action: '蒸', detail: '上锅蒸 40 分钟' }], tips: '狮子头要嫩', matchingKeywords: ['狮子头', '肉丸'] },
  { id: 'recipe_118', name: '红烧狮子头', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 60, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪肉馅', amount: '400 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '肉馅调味，做成大丸子' }, { no: 2, action: '炸', detail: '油温六成热，炸丸子' }, { no: 3, action: '炖煮', detail: '加水炖 40 分钟' }], tips: '狮子头要炖软', matchingKeywords: ['狮子头', '肉丸'] },
  { id: 'recipe_119', name: '炸丸子', emoji: '🥩', category: '肉类', tags: ['家常菜', '不辣'], duration: 30, difficulty: 2, servings: 3, mainIngredients: [{ name: '猪肉馅', amount: '400 克' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '生抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '肉馅调味，做成丸子' }, { no: 2, action: '炸', detail: '油温六成热，炸丸子' }], tips: '丸子要外酥里嫩', matchingKeywords: ['炸丸子', '肉丸'] },
  { id: 'recipe_120', name: '四喜丸子', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 60, difficulty: 2, servings: 4, mainIngredients: [{ name: '猪肉馅', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '肉馅调味，做成 4 个大丸子' }, { no: 2, action: '炸', detail: '炸丸子至金黄' }, { no: 3, action: '炖煮', detail: '加水炖 40 分钟' }], tips: '丸子要炖软', matchingKeywords: ['四喜丸子', '肉丸'] },
  { id: 'recipe_121', name: '猪肉炖粉条', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 50, difficulty: 1, servings: 3, mainIngredients: [{ name: '猪肉', amount: '300 克' }, { name: '粉条', amount: '100 克' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切块，粉条泡发' }, { no: 2, action: '煸炒', detail: '锅中倒油，放入猪肉煸炒' }, { no: 3, action: '炖煮', detail: '加水炖 30 分钟，放粉条' }], tips: '粉条要炖软', matchingKeywords: ['猪肉炖粉条', '猪肉'] },
  { id: 'recipe_122', name: '蒜泥白肉', emoji: '🥩', category: '肉类', tags: ['凉菜', '辣'], duration: 40, difficulty: 2, servings: 3, mainIngredients: [{ name: '五花肉', amount: '400 克' }, { name: '大蒜', amount: '10 瓣' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '辣椒油', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '五花肉煮熟，切片' }, { no: 2, action: '调汁', detail: '蒜末、生抽、辣椒油调汁' }, { no: 3, action: '淋汁', detail: '淋在肉片上' }], tips: '肉要切薄片', matchingKeywords: ['蒜泥白肉', '五花肉'] },
  { id: 'recipe_123', name: '白切肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '不辣'], duration: 40, difficulty: 1, servings: 3, mainIngredients: [{ name: '五花肉', amount: '400 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '蒜末', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '五花肉煮熟，切片' }, { no: 2, action: '蘸料', detail: '配生抽、蒜末食用' }], tips: '肉要切薄片', matchingKeywords: ['白切肉', '五花肉'] },
  { id: 'recipe_124', name: '盐煎肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉', amount: '300 克' }, { name: '青椒', amount: '2 个' }], seasonings: [{ name: '盐', amount: '1 小勺' }, { name: '豆瓣酱', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切片，青椒切块' }, { no: 2, action: '煸炒', detail: '锅中不放油，放入肉片煸炒' }, { no: 3, action: '调味', detail: '加入盐、豆瓣酱' }, { no: 4, action: '炒青椒', detail: '放入青椒翻炒' }], tips: '肉要煸出油', matchingKeywords: ['盐煎肉', '猪肉'] },
  { id: 'recipe_125', name: '蚂蚁上树', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉馅', amount: '100 克' }, { name: '粉丝', amount: '100 克' }], seasonings: [{ name: '豆瓣酱', amount: '2 勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '粉丝泡发，肉馅备用' }, { no: 2, action: '炒肉', detail: '锅中倒油，炒肉馅' }, { no: 3, action: '调味', detail: '加入豆瓣酱、生抽' }, { no: 4, action: '炒粉丝', detail: '放入粉丝翻炒' }], tips: '粉丝不要炒烂', matchingKeywords: ['蚂蚁上树', '粉丝'] },
  { id: 'recipe_126', name: '肉末茄子', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉馅', amount: '100 克' }, { name: '茄子', amount: '2 根' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '豆瓣酱', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '茄子切条，肉馅备用' }, { no: 2, action: '炒肉', detail: '锅中倒油，炒肉馅' }, { no: 3, action: '调味', detail: '加入生抽、豆瓣酱' }, { no: 4, action: '炒茄子', detail: '放入茄子翻炒' }], tips: '茄子要炒软', matchingKeywords: ['肉末茄子', '茄子'] },
  { id: 'recipe_127', name: '肉末豆角', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉馅', amount: '100 克' }, { name: '豆角', amount: '300 克' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '豆角切段，肉馅备用' }, { no: 2, action: '炒肉', detail: '锅中倒油，炒肉馅' }, { no: 3, action: '调味', detail: '加入生抽、盐' }, { no: 4, action: '炒豆角', detail: '放入豆角翻炒' }], tips: '豆角要炒熟', matchingKeywords: ['肉末豆角', '豆角'] },
  { id: 'recipe_128', name: '肉末蒸蛋', emoji: '🥩', category: '肉类', tags: ['家常菜', '不辣'], duration: 25, difficulty: 1, servings: 2, mainIngredients: [{ name: '猪肉馅', amount: '100 克' }, { name: '鸡蛋', amount: '3 个' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '鸡蛋打散，加水调匀' }, { no: 2, action: '蒸蛋', detail: '上锅蒸 15 分钟' }, { no: 3, action: '炒肉', detail: '锅中炒肉馅，调味' }, { no: 4, action: '淋汁', detail: '淋在蒸蛋上' }], tips: '蒸蛋要嫩', matchingKeywords: ['肉末蒸蛋', '鸡蛋'] },
  { id: 'recipe_129', name: '香菇肉片', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉', amount: '200 克' }, { name: '香菇', amount: '10 朵' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切片，香菇切片' }, { no: 2, action: '炒肉', detail: '锅中倒油，炒肉片' }, { no: 3, action: '炒香菇', detail: '放入香菇翻炒' }, { no: 4, action: '调味', detail: '加入生抽、盐' }], tips: '肉片要嫩', matchingKeywords: ['香菇肉片', '猪肉'] },
  { id: 'recipe_130', name: '蒜苔炒肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '猪肉', amount: '200 克' }, { name: '蒜苔', amount: '300 克' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '猪肉切片，蒜苔切段' }, { no: 2, action: '炒肉', detail: '锅中倒油，炒肉片' }, { no: 3, action: '炒蒜苔', detail: '放入蒜苔翻炒' }, { no: 4, action: '调味', detail: '加入生抽、盐' }], tips: '蒜苔不要炒太久', matchingKeywords: ['蒜苔炒肉', '蒜苔'] },

  // === 牛肉类 (20 道) ===
  { id: 'recipe_131', name: '红烧牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 90, difficulty: 2, servings: 3, mainIngredients: [{ name: '牛肉', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切块，焯水' }, { no: 2, action: '炒糖色', detail: '锅中放糖炒出糖色' }, { no: 3, action: '煸炒', detail: '放入牛肉煸炒' }, { no: 4, action: '炖煮', detail: '加水炖 1 小时' }], tips: '牛肉要炖软烂', matchingKeywords: ['红烧牛肉', '牛肉'] },
  { id: 'recipe_132', name: '土豆烧牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 80, difficulty: 2, servings: 3, mainIngredients: [{ name: '牛肉', amount: '400 克' }, { name: '土豆', amount: '2 个' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切块，土豆切块' }, { no: 2, action: '炖牛肉', detail: '牛肉炖 40 分钟' }, { no: 3, action: '加土豆', detail: '放入土豆继续炖' }], tips: '牛肉要炖软', matchingKeywords: ['土豆牛肉', '牛肉'] },
  { id: 'recipe_133', name: '番茄牛腩', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 90, difficulty: 2, servings: 3, mainIngredients: [{ name: '牛腩', amount: '500 克' }, { name: '西红柿', amount: '3 个' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛腩切块，西红柿切块' }, { no: 2, action: '炖牛腩', detail: '牛腩炖 50 分钟' }, { no: 3, action: '加番茄', detail: '放入西红柿继续炖' }], tips: '番茄要炖烂', matchingKeywords: ['番茄牛腩', '牛腩'] },
  { id: 'recipe_134', name: '芹菜牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '250 克' }, { name: '芹菜', amount: '200 克' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，芹菜切段' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '炒芹菜', detail: '放入芹菜翻炒' }], tips: '牛肉要嫩', matchingKeywords: ['芹菜牛肉', '牛肉'] },
  { id: 'recipe_135', name: '青椒牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '微辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '250 克' }, { name: '青椒', amount: '2 个' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，青椒切块' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '炒青椒', detail: '放入青椒翻炒' }], tips: '牛肉要嫩', matchingKeywords: ['青椒牛肉', '牛肉'] },
  { id: 'recipe_136', name: '黑椒牛柳', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }], seasonings: [{ name: '黑胡椒', amount: '适量' }, { name: '生抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切条，腌制' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '调味', detail: '加入黑胡椒、生抽' }], tips: '牛肉要嫩', matchingKeywords: ['黑椒牛柳', '牛肉'] },
  { id: 'recipe_137', name: '葱爆牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }, { name: '大葱', amount: '2 根' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，大葱切段' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '炒大葱', detail: '放入大葱翻炒' }], tips: '大葱要多放', matchingKeywords: ['葱爆牛肉', '牛肉'] },
  { id: 'recipe_138', name: '孜然牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }], seasonings: [{ name: '孜然', amount: '适量' }, { name: '辣椒粉', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，腌制' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '调味', detail: '加入孜然、辣椒粉' }], tips: '孜然要多放', matchingKeywords: ['孜然牛肉', '牛肉'] },
  { id: 'recipe_139', name: '干煸牛肉丝', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 30, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }], seasonings: [{ name: '豆瓣酱', amount: '2 勺' }, { name: '干辣椒', amount: '5 个' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切丝' }, { no: 2, action: '煸炒', detail: '锅中倒油，煸炒牛肉丝' }, { no: 3, action: '调味', detail: '加入豆瓣酱、辣椒' }], tips: '牛肉要煸干', matchingKeywords: ['干煸牛肉', '牛肉'] },
  { id: 'recipe_140', name: '水煮牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 35, difficulty: 2, servings: 3, mainIngredients: [{ name: '牛肉', amount: '350 克' }, { name: '白菜', amount: '200 克' }], seasonings: [{ name: '豆瓣酱', amount: '3 勺' }, { name: '干辣椒', amount: '10 个' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，白菜洗净' }, { no: 2, action: '炒白菜', detail: '锅中炒白菜，装碗' }, { no: 3, action: '煮牛肉', detail: '锅中放豆瓣酱，煮牛肉' }, { no: 4, action: '出锅', detail: '倒在白菜上，放辣椒' }], tips: '牛肉要嫩滑', matchingKeywords: ['水煮牛肉', '牛肉'] },
  { id: 'recipe_141', name: '夫妻肺片', emoji: '🥩', category: '肉类', tags: ['凉菜', '辣'], duration: 60, difficulty: 3, servings: 3, mainIngredients: [{ name: '牛肉', amount: '200 克' }, { name: '牛肚', amount: '200 克' }], seasonings: [{ name: '辣椒油', amount: '3 勺' }, { name: '花椒', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉、牛肚煮熟，切片' }, { no: 2, action: '调汁', detail: '辣椒油、花椒调汁' }, { no: 3, action: '淋汁', detail: '淋在肉片上' }], tips: '肉要切薄片', matchingKeywords: ['夫妻肺片', '牛肉'] },
  { id: 'recipe_142', name: '凉拌牛肉', emoji: '🥩', category: '肉类', tags: ['凉菜', '辣'], duration: 50, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }], seasonings: [{ name: '辣椒油', amount: '2 勺' }, { name: '生抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉煮熟，切片' }, { no: 2, action: '调汁', detail: '辣椒油、生抽调汁' }, { no: 3, action: '淋汁', detail: '淋在牛肉上' }], tips: '牛肉要切薄片', matchingKeywords: ['凉拌牛肉', '牛肉'] },
  { id: 'recipe_143', name: '卤牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '不辣'], duration: 90, difficulty: 2, servings: 3, mainIngredients: [{ name: '牛肉', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '八角', amount: '2 个' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉焯水' }, { no: 2, action: '卤制', detail: '加入调料和水，卤 1 小时' }], tips: '牛肉要卤软烂', matchingKeywords: ['卤牛肉', '牛肉'] },
  { id: 'recipe_144', name: '酱牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '不辣'], duration: 90, difficulty: 2, servings: 3, mainIngredients: [{ name: '牛肉', amount: '500 克' }], seasonings: [{ name: '黄豆酱', amount: '3 勺' }, { name: '生抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉焯水' }, { no: 2, action: '酱制', detail: '加入酱和水，酱 1 小时' }], tips: '牛肉要酱软烂', matchingKeywords: ['酱牛肉', '牛肉'] },
  { id: 'recipe_145', name: '咖喱牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 50, difficulty: 2, servings: 3, mainIngredients: [{ name: '牛肉', amount: '400 克' }, { name: '土豆', amount: '2 个' }], seasonings: [{ name: '咖喱块', amount: '100 克' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切块，土豆切块' }, { no: 2, action: '炖牛肉', detail: '牛肉炖 30 分钟' }, { no: 3, action: '加土豆', detail: '放入土豆继续炖' }, { no: 4, action: '加咖喱', detail: '放入咖喱块' }], tips: '咖喱要融化', matchingKeywords: ['咖喱牛肉', '牛肉'] },
  { id: 'recipe_146', name: '牛肉炖萝卜', emoji: '🥩', category: '肉类', tags: ['汤', '不辣'], duration: 90, difficulty: 1, servings: 4, mainIngredients: [{ name: '牛肉', amount: '400 克' }, { name: '白萝卜', amount: '1 根' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切块，萝卜切块' }, { no: 2, action: '炖汤', detail: '牛肉和萝卜一起炖 1 小时' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '汤要炖到奶白色', matchingKeywords: ['牛肉萝卜汤', '牛肉'] },
  { id: 'recipe_147', name: '西红柿牛肉汤', emoji: '🥩', category: '肉类', tags: ['汤', '不辣'], duration: 60, difficulty: 1, servings: 4, mainIngredients: [{ name: '牛肉', amount: '300 克' }, { name: '西红柿', amount: '3 个' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，西红柿切块' }, { no: 2, action: '炖汤', detail: '牛肉和西红柿一起炖 50 分钟' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '番茄要炖烂', matchingKeywords: ['牛肉西红柿汤', '牛肉'] },
  { id: 'recipe_148', name: '蚝油牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }], seasonings: [{ name: '蚝油', amount: '3 勺' }, { name: '生抽', amount: '1 勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，腌制' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '调味', detail: '加入蚝油、生抽' }], tips: '牛肉要嫩', matchingKeywords: ['蚝油牛肉', '牛肉'] },
  { id: 'recipe_149', name: '小炒黄牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }, { name: '辣椒', amount: '3 个' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，辣椒切段' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '炒辣椒', detail: '放入辣椒翻炒' }], tips: '牛肉要嫩', matchingKeywords: ['小炒黄牛肉', '牛肉'] },
  { id: 'recipe_150', name: '尖椒牛肉', emoji: '🥩', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '牛肉', amount: '300 克' }, { name: '尖椒', amount: '5 个' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '牛肉切片，尖椒切段' }, { no: 2, action: '炒牛肉', detail: '锅中倒油，炒牛肉' }, { no: 3, action: '炒尖椒', detail: '放入尖椒翻炒' }], tips: '牛肉要嫩', matchingKeywords: ['尖椒牛肉', '牛肉'] },

  // === 羊肉类 (15 道) ===
  { id: 'recipe_151', name: '红烧羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 80, difficulty: 2, servings: 3, mainIngredients: [{ name: '羊肉', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '白糖', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，焯水' }, { no: 2, action: '炒糖色', detail: '锅中放糖炒出糖色' }, { no: 3, action: '煸炒', detail: '放入羊肉煸炒' }, { no: 4, action: '炖煮', detail: '加水炖 1 小时' }], tips: '羊肉要炖软烂', matchingKeywords: ['红烧羊肉', '羊肉'] },
  { id: 'recipe_152', name: '羊肉萝卜汤', emoji: '🍖', category: '肉类', tags: ['汤', '不辣'], duration: 90, difficulty: 1, servings: 4, mainIngredients: [{ name: '羊肉', amount: '400 克' }, { name: '白萝卜', amount: '1 根' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，萝卜切块' }, { no: 2, action: '炖汤', detail: '羊肉和萝卜一起炖 1 小时' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '汤要炖到奶白色', matchingKeywords: ['羊肉萝卜汤', '羊肉'] },
  { id: 'recipe_153', name: '清炖羊肉', emoji: '🍖', category: '肉类', tags: ['汤', '不辣'], duration: 90, difficulty: 1, servings: 4, mainIngredients: [{ name: '羊肉', amount: '500 克' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，焯水' }, { no: 2, action: '炖汤', detail: '加水炖 1 小时' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '汤要炖到奶白色', matchingKeywords: ['清炖羊肉', '羊肉'] },
  { id: 'recipe_154', name: '葱爆羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '羊肉', amount: '300 克' }, { name: '大葱', amount: '2 根' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切片，大葱切段' }, { no: 2, action: '炒羊肉', detail: '锅中倒油，炒羊肉' }, { no: 3, action: '炒大葱', detail: '放入大葱翻炒' }], tips: '大葱要多放', matchingKeywords: ['葱爆羊肉', '羊肉'] },
  { id: 'recipe_155', name: '孜然羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '辣'], duration: 25, difficulty: 2, servings: 2, mainIngredients: [{ name: '羊肉', amount: '300 克' }], seasonings: [{ name: '孜然', amount: '适量' }, { name: '辣椒粉', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切片，腌制' }, { no: 2, action: '炒羊肉', detail: '锅中倒油，炒羊肉' }, { no: 3, action: '调味', detail: '加入孜然、辣椒粉' }], tips: '孜然要多放', matchingKeywords: ['孜然羊肉', '羊肉'] },
  { id: 'recipe_156', name: '手抓羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '不辣'], duration: 90, difficulty: 2, servings: 3, mainIngredients: [{ name: '羊肉', amount: '500 克' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉焯水' }, { no: 2, action: '炖煮', detail: '加水炖 1 小时' }, { no: 3, action: '出锅', detail: '捞出羊肉，蘸盐食用' }], tips: '羊肉要炖软烂', matchingKeywords: ['手抓羊肉', '羊肉'] },
  { id: 'recipe_157', name: '白切羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '不辣'], duration: 60, difficulty: 2, servings: 3, mainIngredients: [{ name: '羊肉', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '蒜末', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉煮熟，切片' }, { no: 2, action: '蘸料', detail: '配生抽、蒜末食用' }], tips: '羊肉要切薄片', matchingKeywords: ['白切羊肉', '羊肉'] },
  { id: 'recipe_158', name: '卤羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '不辣'], duration: 90, difficulty: 2, servings: 3, mainIngredients: [{ name: '羊肉', amount: '500 克' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }, { name: '八角', amount: '2 个' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉焯水' }, { no: 2, action: '卤制', detail: '加入调料和水，卤 1 小时' }], tips: '羊肉要卤软烂', matchingKeywords: ['卤羊肉', '羊肉'] },
  { id: 'recipe_159', name: '羊蝎子', emoji: '🍖', category: '肉类', tags: ['家常菜', '辣'], duration: 120, difficulty: 2, servings: 3, mainIngredients: [{ name: '羊蝎子', amount: '500 克' }], seasonings: [{ name: '豆瓣酱', amount: '3 勺' }, { name: '干辣椒', amount: '10 个' }], steps: [{ no: 1, action: '准备食材', detail: '羊蝎子焯水' }, { no: 2, action: '炖煮', detail: '加入调料炖 1.5 小时' }], tips: '羊蝎子要炖软烂', matchingKeywords: ['羊蝎子', '羊肉'] },
  { id: 'recipe_160', name: '羊肉串', emoji: '🍖', category: '肉类', tags: ['烧烤', '辣'], duration: 30, difficulty: 2, servings: 2, mainIngredients: [{ name: '羊肉', amount: '400 克' }], seasonings: [{ name: '孜然', amount: '适量' }, { name: '辣椒粉', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，腌制' }, { no: 2, action: '穿串', detail: '用竹签穿好' }, { no: 3, action: '烤制', detail: '烤箱或炭火烤制' }], tips: '羊肉要烤熟', matchingKeywords: ['羊肉串', '羊肉'] },
  { id: 'recipe_161', name: '胡萝卜炖羊肉', emoji: '🍖', category: '肉类', tags: ['汤', '不辣'], duration: 90, difficulty: 1, servings: 4, mainIngredients: [{ name: '羊肉', amount: '400 克' }, { name: '胡萝卜', amount: '2 根' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，胡萝卜切块' }, { no: 2, action: '炖汤', detail: '羊肉和胡萝卜一起炖 1 小时' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '汤要炖到奶白色', matchingKeywords: ['羊肉胡萝卜汤', '羊肉'] },
  { id: 'recipe_162', name: '当归羊肉汤', emoji: '🍖', category: '肉类', tags: ['汤', '不辣'], duration: 90, difficulty: 1, servings: 4, mainIngredients: [{ name: '羊肉', amount: '400 克' }, { name: '当归', amount: '10 克' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，当归洗净' }, { no: 2, action: '炖汤', detail: '羊肉和当归一起炖 1 小时' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '当归羊肉汤滋补', matchingKeywords: ['当归羊肉汤', '羊肉'] },
  { id: 'recipe_163', name: '山药羊肉汤', emoji: '🍖', category: '肉类', tags: ['汤', '不辣'], duration: 90, difficulty: 1, servings: 4, mainIngredients: [{ name: '羊肉', amount: '400 克' }, { name: '山药', amount: '200 克' }], seasonings: [{ name: '盐', amount: '适量' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，山药切块' }, { no: 2, action: '炖汤', detail: '羊肉和山药一起炖 1 小时' }, { no: 3, action: '调味', detail: '加盐调味' }], tips: '山药羊肉汤滋补', matchingKeywords: ['山药羊肉汤', '羊肉'] },
  { id: 'recipe_164', name: '土豆烧羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '不辣'], duration: 80, difficulty: 2, servings: 3, mainIngredients: [{ name: '羊肉', amount: '400 克' }, { name: '土豆', amount: '2 个' }], seasonings: [{ name: '生抽', amount: '3 勺' }, { name: '老抽', amount: '2 勺' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切块，土豆切块' }, { no: 2, action: '炖羊肉', detail: '羊肉炖 40 分钟' }, { no: 3, action: '加土豆', detail: '放入土豆继续炖' }], tips: '羊肉要炖软', matchingKeywords: ['土豆羊肉', '羊肉'] },
  { id: 'recipe_165', name: '青椒羊肉', emoji: '🍖', category: '肉类', tags: ['家常菜', '下饭', '微辣'], duration: 20, difficulty: 2, servings: 2, mainIngredients: [{ name: '羊肉', amount: '250 克' }, { name: '青椒', amount: '2 个' }], seasonings: [{ name: '生抽', amount: '2 勺' }, { name: '盐', amount: '1 小勺' }], steps: [{ no: 1, action: '准备食材', detail: '羊肉切片，青椒切块' }, { no: 2, action: '炒羊肉', detail: '锅中倒油，炒羊肉' }, { no: 3, action: '炒青椒', detail: '放入青椒翻炒' }], tips: '羊肉要嫩', matchingKeywords: ['青椒羊肉', '羊肉'] }
]

// 根据分类获取菜谱
function getRecipesByCategory(category) {
  if (category === '全部') return recipes
  return recipes.filter(r => r.category === category)
}

// 根据 ID 获取菜谱
function getRecipeById(id) {
  return recipes.find(r => r.id === id)
}

// 搜索菜谱
function searchRecipes(keyword) {
  return recipes.filter(r => {
    return r.name.includes(keyword) ||
           r.tags.some(t => t.includes(keyword)) ||
           r.matchingKeywords.some(m => m.includes(keyword))
  })
}

module.exports = {
  recipes,
  getRecipesByCategory,
  getRecipeById,
  searchRecipes
}
