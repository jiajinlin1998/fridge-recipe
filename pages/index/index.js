// index.js - 首页逻辑
const app = getApp()
const { matchRecipes, getMatchStats, getRecommendedIngredients, getSmartRecommendations, groupPartialRecipesByIngredient } = require('../../utils/match.js')

Page({
  data: {
    fridge: [],                    // 冰箱食材
    matchedRecipes: {
      full: [],                    // 完全匹配
      partial: []                  // 接近匹配
    },
    matchStats: {
      fullCount: 0,
      partialCount: 0,
      topMissing: []
    },
    
    // 智能推荐菜谱
    smartRecommendations: [],
    
    // 按食材分组的推荐菜谱
    groupedPartialRecipes: [],
    
    // 弹窗相关
    showModal: false,
    searchKeyword: '',
    currentCategory: 'all',
    categories: [
      { key: 'all', name: '全部', emoji: '📋' },
      { key: 'vegetables', name: '蔬菜', emoji: '🥬' },
      { key: 'meat', name: '肉类', emoji: '🥩' },
      { key: 'eggs', name: '蛋奶', emoji: '🥚' },
      { key: 'dried', name: '干货', emoji: '🍄' }
    ],
    displayIngredients: [],         // 当前显示的食材列表
    selectedIngredients: [],        // 临时选中的食材
    selectedCount: 0,
    
    // 自定义食材相关
    showCustomInputModal: false,
    customIngredient: {
      name: '',
      emoji: '🥘'
    },
    customCategories: ['蔬菜', '肉类', '蛋奶', '干货', '其他'],
    customCategoryIndex: 4,
    emojiOptions: ['🐱']
  },

  onLoad() {
    this.loadFridge()
    this.loadIngredients()
  },

  onShow() {
    // 页面显示时刷新数据（不清空食材，因为可能是页面切换）
    this.loadFridge()
    this.updateMatch()
  },

  // 加载冰箱食材
  loadFridge() {
    const fridge = app.globalData.fridge || []
    this.setData({ fridge })
    this.updateMatch()
  },

  // 加载所有食材（仅加载自定义食材）
  loadIngredients() {
    const customIngredients = app.getCustomIngredients()
    
    this.setData({
      allIngredients: customIngredients,
      displayIngredients: customIngredients.map(item => ({
        ...item,
        selected: false
      }))
    })
  },

  // 更新匹配结果
  updateMatch() {
    const fridgeNames = this.data.fridge.map(item => item.name)
    const recipes = app.getRecipes().recipes
    const customIngredients = app.getCustomIngredients()
    
    const matched = matchRecipes(fridgeNames, recipes, customIngredients)
    const stats = getMatchStats(fridgeNames, recipes, customIngredients)
    
    // 计算智能推荐菜谱
    const recommendations = getSmartRecommendations(fridgeNames, recipes, customIngredients, 3)
    
    // 计算按食材分组的推荐菜谱
    const groupedPartial = groupPartialRecipesByIngredient(fridgeNames, recipes, customIngredients, 2)
    
    this.setData({
      matchedRecipes: matched,
      matchStats: stats,
      smartRecommendations: recommendations,
      groupedPartialRecipes: groupedPartial
    })
  },

  // 显示添加食材弹窗
  showIngredientModal() {
    this.setData({
      showModal: true,
      selectedIngredients: [],
      selectedCount: 0,
      currentCategory: 'all',
      searchKeyword: ''
    })
    this.filterIngredients()
  },

  // 隐藏弹窗
  hideIngredientModal() {
    this.setData({ showModal: false })
  },

  // 阻止事件冒泡
  preventClose() {},

  // 搜索输入
  onSearchInput(e) {
    const keyword = e.detail.value
    this.setData({ searchKeyword: keyword })
    this.filterIngredients()
  },

  // 切换分类
  switchCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({ currentCategory: category })
    this.filterIngredients()
  },

  // 过滤食材
  filterIngredients() {
    const { allIngredients, currentCategory, searchKeyword, fridge } = this.data
    const fridgeNames = fridge.map(item => item.name)
    
    let filtered = allIngredients
    
    // 按分类过滤
    if (currentCategory !== 'all') {
      const categoryMap = {
        vegetables: '蔬菜',
        meat: '肉类',
        eggs: '蛋奶',
        dried: '干货'
      }
      filtered = allIngredients.filter(item => 
        item.category === categoryMap[currentCategory]
      )
    }
    
    // 如果有关键词，搜索自定义食材
    if (searchKeyword) {
      filtered = allIngredients.filter(item => 
        item.name.includes(searchKeyword) ||
        (item.alias && item.alias.some(a => a.includes(searchKeyword)))
      )
    }
    
    // 标记已选状态
    const displayIngredients = filtered.map(item => ({
      ...item,
      selected: this.data.selectedIngredients.some(s => s.name === item.name) ||
                fridgeNames.includes(item.name)
    }))
    
    this.setData({ displayIngredients })
  },

  // 切换食材选择
  toggleIngredient(e) {
    const { name, emoji } = e.currentTarget.dataset
    const fridgeNames = this.data.fridge.map(item => item.name)
    
    // 如果已经在冰箱里，不允许操作
    if (fridgeNames.includes(name)) {
      return
    }
    
    const selectedIngredients = [...this.data.selectedIngredients]
    const index = selectedIngredients.findIndex(item => item.name === name)
    
    if (index > -1) {
      selectedIngredients.splice(index, 1)
    } else {
      selectedIngredients.push({ name, emoji })
    }
    
    this.setData({
      selectedIngredients,
      selectedCount: selectedIngredients.length
    })
    
    this.filterIngredients()
  },

  // 确认添加食材
  confirmAddIngredients() {
    const { selectedIngredients, fridge } = this.data
    
    if (selectedIngredients.length === 0) {
      wx.showToast({
        title: '请选择食材',
        icon: 'none'
      })
      return
    }
    
    const newFridge = [...fridge, ...selectedIngredients]
    
    this.setData({
      fridge: newFridge,
      showModal: false
    })
    
    // 保存到全局
    app.saveFridge(newFridge)
    
    // 更新匹配
    this.updateMatch()
    
    wx.showToast({
      title: `已添加${selectedIngredients.length}种食材`,
      icon: 'success'
    })
  },

  // 删除食材
  removeIngredient(e) {
    const name = e.currentTarget.dataset.name
    const fridge = this.data.fridge.filter(item => item.name !== name)
    
    this.setData({ fridge })
    app.saveFridge(fridge)
    this.updateMatch()
    
    wx.showToast({
      title: '已移除',
      icon: 'success'
    })
  },

  // 清空冰箱
  clearFridge() {
    wx.showModal({
      title: '提示',
      content: '确定要清空所有食材吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ fridge: [] })
          app.saveFridge([])
          this.updateMatch()
          
          wx.showToast({
            title: '已清空',
            icon: 'success'
          })
        }
      }
    })
  },

  // 跳转到发现页
  goToDiscover() {
    wx.switchTab({
      url: '/pages/discover/discover'
    })
  },

  // 跳转到详情页
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  // 显示自定义食材输入
  showCustomInput() {
    this.setData({
      showCustomInputModal: true,
      customIngredient: {
        name: '',
        emoji: '🐱'
      },
      customCategoryIndex: 0
    })
  },

  // 隐藏自定义食材输入
  hideCustomInput() {
    this.setData({ showCustomInputModal: false })
  },

  // 自定义食材名称输入
  onCustomNameInput(e) {
    this.setData({
      'customIngredient.name': e.detail.value
    })
  },

  // 自定义分类选择
  onCustomCategoryChange(e) {
    this.setData({
      customCategoryIndex: Number(e.detail.value)
    })
  },

  // 选择表情
  selectEmoji(e) {
    const emoji = e.currentTarget.dataset.emoji
    this.setData({
      'customIngredient.emoji': emoji
    })
  },

  // 确认添加自定义食材
  confirmAddCustomIngredient() {
    const { customIngredient, customCategoryIndex, customCategories } = this.data
    
    if (!customIngredient.name || customIngredient.name.trim() === '') {
      wx.showToast({
        title: '请输入食材名称',
        icon: 'none'
      })
      return
    }

    const ingredient = {
      name: customIngredient.name.trim(),
      emoji: customIngredient.emoji,
      category: customCategories[customCategoryIndex],
      isCustom: true
    }

    const success = app.addCustomIngredient(ingredient)
    
    if (success) {
      // 刷新食材列表
      this.loadIngredients()
      
      // 关闭弹窗
      this.hideCustomInput()
      
      wx.showToast({
        title: '添加成功',
        icon: 'success'
      })
    } else {
      wx.showToast({
        title: '该食材已存在',
        icon: 'none'
      })
    }
  },

})
