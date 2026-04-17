// match.js - 智能匹配算法（优化版）
const { buildIngredientMap, getSubstitutes } = require('./ingredients.js')

/**
 * 匹配菜谱
 * @param {Array} fridgeIngredients - 冰箱食材列表 ['西红柿', '鸡蛋']
 * @param {Array} recipes - 菜谱列表
 * @param {Array} customIngredients - 自定义食材列表
 * @returns {Object} 匹配结果
 */
function matchRecipes(fridgeIngredients, recipes, customIngredients = []) {
  const results = {
    full: [],      // 完全匹配
    partial: [],   // 接近匹配
    suggest: []    // 参考匹配
  }

  // 构建食材映射表
  const ingredientMap = buildIngredientMap(customIngredients)

  recipes.forEach(recipe => {
    const matchResult = calculateMatch(fridgeIngredients, recipe, ingredientMap)
    
    if (matchResult.matchLevel === 'full') {
      results.full.push({
        ...recipe,
        matchInfo: matchResult
      })
    } else if (matchResult.matchLevel === 'partial') {
      results.partial.push({
        ...recipe,
        matchInfo: matchResult
      })
    } else if (matchResult.matchLevel === 'suggest') {
      results.suggest.push({
        ...recipe,
        matchInfo: matchResult
      })
    }
  })

  // 排序：完全匹配按热度排序，部分匹配按匹配度排序
  results.full.sort((a, b) => {
    const scoreB = (b.matchInfo.score || 0) + (b.popularity || 0)
    const scoreA = (a.matchInfo.score || 0) + (a.popularity || 0)
    return scoreB - scoreA
  })

  results.partial.sort((a, b) => b.matchInfo.matchPercent - a.matchInfo.matchPercent)

  return results
}

/**
 * 计算单个菜谱的匹配情况
 * @param {Array} fridgeIngredients - 冰箱食材
 * @param {Object} recipe - 菜谱对象
 * @param {Object} ingredientMap - 食材映射表
 * @returns {Object} 匹配信息
 */
function calculateMatch(fridgeIngredients, recipe, ingredientMap) {
  // 只匹配核心食材，调料不参与匹配
  const mainIngredients = recipe.mainIngredients.map(i => i.name)
  
  // 已有的食材
  const hasIngredients = []
  // 缺少的食材
  const missingIngredients = []
  // 匹配详情
  const matchDetails = []
  
  mainIngredients.forEach(ingredient => {
    // 禁用肉类替代，只允许蔬菜等别名匹配
    const matchInfo = checkIngredientMatch(ingredient, fridgeIngredients, ingredientMap, false)
    
    if (matchInfo.matched) {
      hasIngredients.push({
        name: ingredient,
        type: matchInfo.type,
        original: matchInfo.original
      })
      matchDetails.push({
        ingredient,
        matched: true,
        type: matchInfo.type,
        matchedWith: matchInfo.original
      })
    } else {
      missingIngredients.push(ingredient)
      matchDetails.push({
        ingredient,
        matched: false
      })
    }
  })
  
  // 匹配百分比
  const matchPercent = hasIngredients.length / mainIngredients.length
  
  // 计算食材利用率：用户食材被菜谱使用的比例
  const usedUserIngredients = new Set()
  hasIngredients.forEach(h => {
    usedUserIngredients.add(h.original)
  })
  const utilizationRate = usedUserIngredients.size / fridgeIngredients.length
  
  // 计算得分
  const score = calculateMatchScore(matchPercent, hasIngredients, missingIngredients, mainIngredients)
  
  // 判断匹配等级
  let matchLevel = 'suggest'
  
  if (matchPercent === 1 && missingIngredients.length === 0) {
    // 100% 匹配且没有任何核心食材缺失，就是完全匹配
    // 不限制食材利用率，允许只用到一个食材的菜谱
    matchLevel = 'full'
  } else if (matchPercent >= 0.5 && missingIngredients.length <= 2) {
    // 匹配度>=50% 且缺少<=2 样，显示为部分匹配
    // 但如果缺少的是肉类，则不推荐（用户选了猪肉就不应该推荐牛肉菜）
    const missingMeat = missingIngredients.filter(ing => isMeatIngredient(ing))
    if (missingMeat.length === 0) {
      matchLevel = 'partial'
    } else {
      matchLevel = 'suggest'
    }
  }
  
  return {
    hasIngredients,
    missingIngredients,
    matchPercent,
    matchLevel,
    matchText: getMatchText(matchLevel, missingIngredients),
    matchDetails,
    score
  }
}

/**
 * 检查单个食材是否匹配
 * @param {string} ingredient - 菜谱需要的食材
 * @param {Array} fridgeIngredients - 冰箱食材
 * @param {Object} ingredientMap - 食材映射表
 * @param {boolean} allowMeatSubstitute - 是否允许肉类替代（默认 true）
 * @returns {Object} 匹配结果
 */
function checkIngredientMatch(ingredient, fridgeIngredients, ingredientMap, allowMeatSubstitute = true) {
  // 1. 直接匹配
  if (fridgeIngredients.includes(ingredient)) {
    return {
      matched: true,
      type: 'direct',
      original: ingredient
    }
  }
  
  // 2. 获取该食材的所有别名（包括替代关系）
  const allAliases = new Set()
  
  // 从 ingredientMap 获取别名
  const ingredientInfo = ingredientMap[ingredient]
  if (ingredientInfo && ingredientInfo.alias) {
    ingredientInfo.alias.forEach(a => allAliases.add(a))
  }
  
  // 从 substitutes 获取替代食材（可选是否包含肉类）
  const substitutes = getSubstitutes(ingredient)
  if (substitutes && substitutes.length > 0) {
    // 如果不允许肉类替代，过滤掉肉类
    if (!allowMeatSubstitute && isMeatIngredient(ingredient)) {
      // 肉类不启用替代，只使用别名
    } else {
      substitutes.forEach(s => allAliases.add(s))
    }
  }
  
  // 检查冰箱中是否有这些别名
  for (const alias of allAliases) {
    if (fridgeIngredients.includes(alias)) {
      return {
        matched: true,
        type: 'alias',
        original: alias
      }
    }
  }
  
  // 3. 反向检查：检查冰箱中的食材是否有别名能匹配当前食材
  for (const fridgeIngredient of fridgeIngredients) {
    const fridgeInfo = ingredientMap[fridgeIngredient]
    if (fridgeInfo && fridgeInfo.alias) {
      // 如果冰箱食材的别名包含菜谱需要的食材
      if (fridgeInfo.alias.includes(ingredient)) {
        return {
          matched: true,
          type: 'alias',
          original: fridgeIngredient
        }
      }
    }
    
    // 检查冰箱食材的替代关系（可选是否包含肉类）
    if (allowMeatSubstitute || !isMeatIngredient(fridgeIngredient)) {
      const fridgeSubstitutes = getSubstitutes(fridgeIngredient)
      if (fridgeSubstitutes && fridgeSubstitutes.includes(ingredient)) {
        return {
          matched: true,
          type: 'alias',
          original: fridgeIngredient
        }
      }
    }
  }
  
  return {
    matched: false,
    type: 'none',
    original: null
  }
}

/**
 * 判断是否为肉类食材
 * @param {string} ingredientName - 食材名称
 * @returns {boolean} 是否为肉类
 */
function isMeatIngredient(ingredientName) {
  const meatKeywords = ['猪', '牛', '羊', '鸡', '鸭', '鹅', '鱼', '虾', '蟹', '贝', '肉']
  return meatKeywords.some(keyword => ingredientName.includes(keyword))
}

/**
 * 计算匹配得分
 * @param {number} matchPercent - 匹配百分比
 * @param {Array} hasIngredients - 已有的食材
 * @param {Array} missingIngredients - 缺少的食材
 * @param {Array} mainIngredients - 所有主要食材
 * @returns {number} 得分
 */
function calculateMatchScore(matchPercent, hasIngredients, missingIngredients, mainIngredients) {
  let score = matchPercent * 100
  
  // 直接匹配的加分
  const directMatches = hasIngredients.filter(i => i.type === 'direct').length
  score += directMatches * 2
  
  // 别名匹配的加分（较少）
  const aliasMatches = hasIngredients.filter(i => i.type === 'alias').length
  score += aliasMatches * 1
  
  // 替代匹配的加分（更少）
  const substituteMatches = hasIngredients.filter(i => i.type === 'substitute').length
  score += substituteMatches * 0.5
  
  // 缺少关键食材的惩罚（假设前 3 个是关键的）
  const keyMissing = missingIngredients.slice(0, 3).length
  score -= keyMissing * 5
  
  return score
}

/**
 * 获取匹配文案
 */
function getMatchText(matchLevel, missingIngredients) {
  if (matchLevel === 'full') {
    return '✅ 马上能做'
  } else if (matchLevel === 'partial') {
    if (missingIngredients.length === 1) {
      return `➕ 加${missingIngredients[0]}就能做`
    } else {
      return `➕ 加${missingIngredients[0]}等${missingIngredients.length}样就能做`
    }
  } else {
    return '你可能感兴趣'
  }
}

/**
 * 统计匹配数据
 */
function getMatchStats(fridgeIngredients, recipes, customIngredients = []) {
  const results = matchRecipes(fridgeIngredients, recipes, customIngredients)
  
  // 统计缺的食材频次
  const missingStats = {}
  
  results.partial.concat(results.suggest).forEach(recipe => {
    recipe.matchInfo.missingIngredients.forEach(ingredient => {
      if (!missingStats[ingredient]) {
        missingStats[ingredient] = 0
      }
      missingStats[ingredient]++
    })
  })
  
  // 排序，找出最常缺的食材
  const topMissing = Object.entries(missingStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }))
  
  return {
    fullCount: results.full.length,
    partialCount: results.partial.length,
    suggestCount: results.suggest.length,
    topMissing,
    recipes: results
  }
}

/**
 * 判断是否为必需食材（排除调味品）
 * @param {string} ingredientName - 食材名称
 * @returns {boolean} 是否为必需食材
 */
function isEssentialIngredient(ingredientName) {
  // 调味品列表（不推荐作为必需购买）
  const seasonings = [
    '大蒜', '蒜', '蒜头', '葱', '大葱', '小葱', '香葱',
    '生姜', '姜', '酱油', '生抽', '老抽',
    '醋', '陈醋', '白醋', '米醋',
    '糖', '白糖', '红糖', '冰糖',
    '盐', '食盐', '味精', '鸡精', '蘑菇精',
    '黄酒', '料酒', '米酒',
    '蚝油', '牡蛎油', '香油', '芝麻油',
    '豆瓣酱', '豆瓣', '干辣椒', '辣椒干', '红辣椒',
    '食用油', '油', '花椒', '八角', '桂皮', '香叶'
  ]
  
  // 检查是否是调味品或其别名
  const isSeasoning = seasonings.some(seasoning => {
    const substitutes = getSubstitutes(seasoning)
    return ingredientName === seasoning || 
           substitutes.includes(ingredientName) ||
           ingredientName.includes(seasoning)
  })
  
  return !isSeasoning
}

/**
 * 获取推荐补充食材
 * @param {Array} fridgeIngredients - 冰箱食材
 * @param {Array} recipes - 菜谱列表
 * @param {Array} customIngredients - 自定义食材
 * @returns {Array} 推荐补充的食材列表
 */
function getRecommendedIngredients(fridgeIngredients, recipes, customIngredients = []) {
  const stats = getMatchStats(fridgeIngredients, recipes, customIngredients)
  
  // 分析每个缺失食材能多做的菜数，过滤掉调味品
  const recommendations = stats.topMissing
    .filter(item => isEssentialIngredient(item.name))  // 只保留必需食材
    .map(item => {
      // 计算如果有了这个食材，能多做几道菜
      const newRecipesCount = item.count
      
      // 查找相关的菜谱
      const relatedRecipes = recipes.filter(recipe => {
        const mainIngreds = recipe.mainIngredients.map(i => i.name)
        return mainIngreds.includes(item.name)
      })
      
      return {
        name: item.name,
        count: item.count,
        benefit: `能多做${newRecipesCount}道菜`,
        relatedRecipes: relatedRecipes.slice(0, 3)
      }
    })
  
  return recommendations.slice(0, 5)
}

/**
 * 智能推荐菜谱：基于用户已有食材，推荐最相关的菜谱
 * @param {Array} fridgeIngredients - 冰箱食材列表
 * @param {Array} recipes - 菜谱列表
 * @param {Array} customIngredients - 自定义食材列表
 * @param {number} limit - 返回数量限制
 * @returns {Array} 推荐菜谱列表
 */
function getSmartRecommendations(fridgeIngredients, recipes, customIngredients = [], limit = 3) {
  if (fridgeIngredients.length === 0) {
    return []
  }
  
  const ingredientMap = buildIngredientMap(customIngredients)
  const recommendations = []
  
  // 遍历所有菜谱，计算与用户食材的相关性
  recipes.forEach(recipe => {
    const mainIngredients = recipe.mainIngredients.map(i => i.name)
    
    // 计算菜谱中有多少食材是用户有的
    let matchCount = 0
    let matchedIngredients = []
    const usedUserIngredients = new Set()
    
    mainIngredients.forEach(ingredient => {
      // 智能推荐时禁用肉类替代，只允许蔬菜等别名匹配
      const matchInfo = checkIngredientMatch(ingredient, fridgeIngredients, ingredientMap, false)
      if (matchInfo.matched) {
        matchCount++
        matchedIngredients.push(ingredient)
        usedUserIngredients.add(matchInfo.original)
      }
    })
    
    // 计算食材利用率
    const utilizationRate = usedUserIngredients.size / fridgeIngredients.length
    
    // 只有匹配度在 30%-90% 之间的菜谱才值得推荐
    // 低于 30% 说明关联度太低，高于 90% 说明已经基本能做了
    const matchRatio = matchCount / mainIngredients.length
    
    // 食材利用率过滤：如果用户有多个食材，但菜谱只用到其中一个，不推荐
    const utilizationFilter = fridgeIngredients.length === 1 || utilizationRate > 0.5
    
    if (matchRatio >= 0.3 && matchRatio < 0.9 && utilizationFilter) {
      recommendations.push({
        ...recipe,
        matchCount,
        matchRatio,
        matchedIngredients,
        missingCount: mainIngredients.length - matchCount,
        // 推荐得分 = 匹配食材数 * 10 - 缺少食材数 * 2
        recommendScore: matchCount * 10 - (mainIngredients.length - matchCount) * 2
      })
    }
  })
  
  // 按推荐得分排序，取前 N 个
  recommendations.sort((a, b) => b.recommendScore - a.recommendScore)
  
  return recommendations.slice(0, limit)
}

/**
 * 按食材分组推荐菜谱：围绕每个食材推荐相关菜谱
 * @param {Array} fridgeIngredients - 冰箱食材列表
 * @param {Array} recipes - 菜谱列表
 * @param {Array} customIngredients - 自定义食材列表
 * @param {number} perIngredientLimit - 每个食材推荐数量限制
 * @returns {Array} 分组推荐结果
 */
function groupPartialRecipesByIngredient(fridgeIngredients, recipes, customIngredients = [], perIngredientLimit = 2) {
  if (fridgeIngredients.length === 0) {
    return []
  }
  
  const ingredientMap = buildIngredientMap(customIngredients)
  const groupedResults = []
  
  fridgeIngredients.forEach(userIngredient => {
    const group = {
      ingredient: userIngredient,
      emoji: '',
      recipes: []
    }
    
    recipes.forEach(recipe => {
      if (group.recipes.length >= perIngredientLimit) return
      
      const mainIngredients = recipe.mainIngredients.map(i => i.name)
      
      // 检查菜谱是否直接用到了该食材（不是通过别名匹配）
      let usedThisIngredient = false
      const matchedIngredients = []
      const missingIngredients = []
      
      mainIngredients.forEach(ing => {
        const matchInfo = checkIngredientMatch(ing, fridgeIngredients, ingredientMap, false)
        if (matchInfo.matched) {
          matchedIngredients.push(ing)
          // 检查菜谱的食材是否直接等于用户食材，或者用户食材是菜谱食材的别名
          if (ing === userIngredient) {
            usedThisIngredient = true
          } else {
            // 检查用户食材是否是菜谱食材的别名/替代
            const ingInfo = ingredientMap[ing]
            if (ingInfo && ingInfo.substitutes && ingInfo.substitutes.includes(userIngredient)) {
              usedThisIngredient = true
            }
            if (ingInfo && ingInfo.alias && ingInfo.alias.includes(userIngredient)) {
              usedThisIngredient = true
            }
          }
        } else {
          missingIngredients.push(ing)
        }
      })
      
      // 只推荐用到该食材、且缺少1个食材的菜谱
      if (usedThisIngredient && missingIngredients.length === 1) {
        // 缺少的不能是肉类
        if (!isMeatIngredient(missingIngredients[0])) {
          // 不能是已经完全匹配的菜谱
          if (missingIngredients.length > 0) {
            group.recipes.push({
              ...recipe,
              matchedIngredients,
              missingIngredient: missingIngredients[0],
              matchRatio: matchedIngredients.length / mainIngredients.length
            })
          }
        }
      }
    })
    
    if (group.recipes.length > 0) {
      groupedResults.push(group)
    }
  })
  
  return groupedResults
}

module.exports = {
  matchRecipes,
  calculateMatch,
  checkIngredientMatch,
  getMatchStats,
  getRecommendedIngredients,
  calculateMatchScore,
  getSmartRecommendations,
  isMeatIngredient,
  groupPartialRecipesByIngredient
}
