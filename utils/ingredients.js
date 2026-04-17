// ingredients.js - 食材数据（用户自定义模式）
const ingredients = {
  // 蔬菜类 - 清空，由用户自主添加
  vegetables: [],
  
  // 肉类 - 清空，由用户自主添加
  meat: [],
  
  // 蛋奶类 - 清空，由用户自主添加
  eggs: [],
  
  // 干货类 - 清空，由用户自主添加
  dried: [],
  
  // 调料类 - 清空，由用户自主添加
  seasoning: []
}

// 食材替代关系（扩展版，支持 300+ 道菜谱）
const substitutes = {
  // 蛋类替代
  '鸡蛋': ['鸭蛋', '鹌鹑蛋'],
  '鸭蛋': ['鸡蛋', '鹌鹑蛋'],
  '鹌鹑蛋': ['鸡蛋', '鸭蛋'],
  
  // 肉类替代
  '猪肉': ['牛肉', '羊肉', '鸡肉'],
  '牛肉': ['猪肉', '羊肉', '鸡肉'],
  '羊肉': ['猪肉', '牛肉', '鸡肉'],
  '鸡肉': ['猪肉', '牛肉', '羊肉', '鸭肉'],
  '鸭肉': ['鸡肉', '猪肉'],
  '猪肉馅': ['牛肉馅', '羊肉馅'],
  '牛肉馅': ['猪肉馅', '羊肉馅'],
  '五花肉': ['梅花肉', '里脊肉'],
  '里脊肉': ['五花肉', '梅花肉'],
  '梅花肉': ['五花肉', '里脊肉'],
  '猪排骨': ['牛排骨', '羊排骨'],
  '牛腩': ['猪腩', '羊腩'],
  '鸡腿肉': ['鸡胸肉', '鸡翅'],
  '鸡胸肉': ['鸡腿肉', '鸡翅'],
  
  // 水产替代
  '虾仁': ['大虾', '鱿鱼'],
  '大虾': ['虾仁', '鱿鱼'],
  '鱼肉': ['草鱼', '鲫鱼', '鲈鱼'],
  '草鱼': ['鲫鱼', '鲈鱼'],
  '鲫鱼': ['草鱼', '鲈鱼'],
  '鲈鱼': ['草鱼', '鲫鱼'],
  
  // 蔬菜类替代
  '西红柿': ['番茄'],
  '番茄': ['西红柿'],
  '土豆': ['马铃薯'],
  '马铃薯': ['土豆'],
  '包菜': ['卷心菜'],
  '卷心菜': ['包菜'],
  '青菜': ['油菜', '白菜', '上海青'],
  '油菜': ['青菜', '白菜', '上海青'],
  '白菜': ['青菜', '油菜', '娃娃菜'],
  '娃娃菜': ['白菜', '青菜'],
  '上海青': ['青菜', '白菜'],
  '小白菜': ['青菜', '白菜'],
  '菠菜': ['苋菜', '木耳菜'],
  '苋菜': ['菠菜', '木耳菜'],
  '木耳菜': ['菠菜', '苋菜'],
  '油麦菜': ['生菜', '莴笋叶'],
  '生菜': ['油麦菜', '莴笋叶'],
  '莴笋叶': ['油麦菜', '生菜'],
  '芹菜': ['西芹'],
  '西芹': ['芹菜'],
  '韭菜': ['韭黄'],
  '韭黄': ['韭菜'],
  '茼蒿': ['菊花菜'],
  '空心菜': ['通菜'],
  '芥兰': ['菜心'],
  '菜心': ['芥兰', '芥兰'],
  '鸡毛菜': ['小白菜', '青菜'],
  '萝卜': ['白萝卜', '青萝卜', '胡萝卜'],
  '白萝卜': ['萝卜', '青萝卜'],
  '青萝卜': ['萝卜', '白萝卜'],
  '胡萝卜': ['萝卜'],
  '莲藕': ['藕'],
  '藕': ['莲藕'],
  '莴笋': ['莴苣'],
  '莴苣': ['莴笋'],
  '黄瓜': ['青瓜'],
  '青瓜': ['黄瓜'],
  '冬瓜': ['节瓜'],
  '节瓜': ['冬瓜'],
  '南瓜': ['倭瓜'],
  '倭瓜': ['南瓜'],
  '丝瓜': ['水瓜'],
  '水瓜': ['丝瓜'],
  '苦瓜': ['凉瓜'],
  '凉瓜': ['苦瓜'],
  '茄子': ['矮瓜'],
  '矮瓜': ['茄子'],
  '青椒': ['辣椒', '尖椒', '彩椒'],
  '辣椒': ['青椒', '尖椒'],
  '尖椒': ['青椒', '辣椒'],
  '彩椒': ['青椒', '甜椒'],
  '甜椒': ['彩椒'],
  '佛手瓜': ['合掌瓜'],
  '蛇瓜': ['蛇豆'],
  '线椒': ['青椒', '尖椒'],
  
  // 菌菇类替代
  '香菇': ['蘑菇', '冬菇'],
  '蘑菇': ['香菇', '平菇'],
  '平菇': ['蘑菇', '香菇'],
  '金针菇': ['银针菇'],
  '杏鲍菇': ['鸡腿菇'],
  '蟹味菇': ['海鲜菇'],
  '白玉菇': ['白雪菇'],
  '木耳': ['黑木耳', '银耳'],
  '黑木耳': ['木耳'],
  '银耳': ['白木耳', '木耳'],
  
  // 豆制品替代
  '豆腐': ['水豆腐', '嫩豆腐'],
  '水豆腐': ['豆腐'],
  '嫩豆腐': ['豆腐', '内酯豆腐'],
  '老豆腐': ['北豆腐', '卤水豆腐'],
  '北豆腐': ['老豆腐'],
  '豆干': ['豆腐干'],
  '豆腐干': ['豆干'],
  '千张': ['豆腐皮', '豆皮'],
  '豆腐皮': ['千张', '豆皮'],
  '豆皮': ['千张', '豆腐皮'],
  '腐竹': ['豆腐竹'],
  '豆腐竹': ['腐竹'],
  '油豆腐': ['豆腐泡', '油豆泡'],
  '豆腐泡': ['油豆腐', '油豆泡'],
  '素鸡': ['素肉'],
  '面筋': ['烤麸'],
  '烤麸': ['面筋'],
  
  // 干货类替代
  '粉丝': ['粉条', '粉丝'],
  '粉条': ['粉丝', '粉皮'],
  '海带': ['昆布'],
  '昆布': ['海带'],
  '紫菜': ['海苔'],
  '海苔': ['紫菜'],
  '魔芋丝': ['魔芋结'],
  '魔芋结': ['魔芋丝'],
  
  // 调料类替代
  '葱': ['大葱', '小葱', '香葱'],
  '大葱': ['小葱', '葱'],
  '小葱': ['大葱', '葱'],
  '香葱': ['葱', '小葱'],
  '大蒜': ['蒜', '蒜头'],
  '蒜': ['大蒜', '蒜头'],
  '蒜头': ['大蒜', '蒜'],
  '生姜': ['姜'],
  '姜': ['生姜'],
  '酱油': ['生抽', '老抽'],
  '生抽': ['酱油', '老抽'],
  '老抽': ['酱油', '生抽'],
  '醋': ['陈醋', '白醋', '米醋'],
  '陈醋': ['醋', '白醋'],
  '白醋': ['醋', '陈醋'],
  '米醋': ['醋', '陈醋'],
  '糖': ['白糖', '红糖', '冰糖'],
  '白糖': ['糖', '红糖'],
  '红糖': ['糖', '白糖'],
  '冰糖': ['糖', '白糖'],
  '盐': ['食盐'],
  '食盐': ['盐'],
  '味精': ['鸡精', '蘑菇精'],
  '鸡精': ['味精', '蘑菇精'],
  '蘑菇精': ['味精', '鸡精'],
  '黄酒': ['料酒', '米酒'],
  '料酒': ['黄酒', '米酒'],
  '米酒': ['料酒', '黄酒'],
  '蚝油': ['牡蛎油'],
  '牡蛎油': ['蚝油'],
  '香油': ['芝麻油'],
  '芝麻油': ['香油'],
  '豆瓣酱': ['辣豆瓣酱', '豆瓣'],
  '豆瓣': ['豆瓣酱'],
  '干辣椒': ['辣椒干', '红辣椒'],
  '辣椒干': ['干辣椒']
}

// 获取所有食材（扁平化）
function getAllIngredients(customIngredients = []) {
  const all = []
  for (const category in ingredients) {
    ingredients[category].forEach(item => {
      all.push({
        ...item,
        category: getCategoryName(category)
      })
    })
  }
  
  // 添加自定义食材
  if (customIngredients && customIngredients.length > 0) {
    customIngredients.forEach(item => {
      all.push({
        ...item,
        isCustom: true
      })
    })
  }
  
  return all
}

// 获取分类名称
function getCategoryName(category) {
  const map = {
    vegetables: '蔬菜',
    meat: '肉类',
    eggs: '蛋奶',
    dried: '干货',
    seasoning: '调料'
  }
  return map[category] || category
}

// 搜索食材
function searchIngredient(keyword, customIngredients = []) {
  const all = getAllIngredients(customIngredients)
  return all.filter(item => {
    return item.name.includes(keyword) || 
           item.alias.some(a => a.includes(keyword))
  })
}

// 获取替代食材
function getSubstitutes(ingredientName) {
  return substitutes[ingredientName] || []
}

// 构建食材映射表
function buildIngredientMap(customIngredients = []) {
  const map = {}
  
  // 添加预置食材
  for (const category in ingredients) {
    ingredients[category].forEach(item => {
      // 从 substitutes 中找出所有指向该食材的别名
      const aliases = []
      for (const key in substitutes) {
        if (substitutes[key].includes(item.name)) {
          aliases.push(key)
        }
      }
      
      map[item.name] = {
        ...item,
        alias: aliases,  // 添加别名数组
        substitutes: substitutes[item.name] || []
      }
    })
  }
  
  // 添加自定义食材
  if (customIngredients && customIngredients.length > 0) {
    customIngredients.forEach(item => {
      map[item.name] = {
        ...item,
        alias: [],
        substitutes: []
      }
    })
  }
  
  return map
}

// 每个分类保留的示例食材（去掉调料）
const sampleIngredientsConfig = {
  '蔬菜': ['西红柿', '土豆', '青椒', '洋葱', '黄瓜'],
  '肉类': ['猪肉', '鸡肉', '牛肉', '虾', '鱼肉'],
  '蛋奶': ['鸡蛋', '豆腐', '牛奶'],
  '干货': ['木耳', '香菇', '粉丝', '海带', '紫菜']
}

// 获取示例食材（每个分类只保留几个常见的，不含调料）
function getSampleIngredients(customIngredients = []) {
  const all = getAllIngredients(customIngredients)
  const samples = []
  
  // 按分类筛选
  for (const category in sampleIngredientsConfig) {
    const sampleNames = sampleIngredientsConfig[category]
    const categoryItems = all.filter(item => 
      item.category === category && sampleNames.includes(item.name)
    )
    samples.push(...categoryItems)
  }
  
  // 添加自定义食材（如果有的话）
  if (customIngredients && customIngredients.length > 0) {
    customIngredients.forEach(item => {
      if (!samples.find(s => s.name === item.name)) {
        samples.push({
          ...item,
          isCustom: true
        })
      }
    })
  }
  
  return samples
}

// 获取完整食材列表（用于搜索）
function getAllIngredientsWithSeasoning(customIngredients = []) {
  return getAllIngredients(customIngredients)
}

module.exports = {
  ingredients,
  substitutes,
  getAllIngredients,
  getSampleIngredients,
  getAllIngredientsWithSeasoning,
  getCategoryName,
  searchIngredient,
  getSubstitutes,
  buildIngredientMap,
  sampleIngredientsConfig
}
