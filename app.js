// app.js - 全局逻辑（优化版，延迟加载数据）
App({
  onLaunch() {
    // 只初始化必要的本地存储
    this.initStorage()
    // 检查平台兼容性
    this.checkPlatformCompatibility()
    // 小程序冷启动时清空冰箱食材
    this.clearFridgeOnLaunch()
  },

  onShow() {
    // 小程序从后台进入前台时清空冰箱食材
    // 这意味着用户重新打开了小程序
    this.clearFridgeOnShow()
  },

  onHide() {
    // 小程序进入后台时记录状态
    this.globalData.isInBackground = true
  },

  // 小程序冷启动时清空冰箱食材
  clearFridgeOnLaunch() {
    console.log('小程序冷启动，清空冰箱食材')
    this.saveFridge([])
  },

  // 小程序从后台进入前台时清空冰箱食材
  clearFridgeOnShow() {
    if (this.globalData.isInBackground) {
      console.log('小程序从后台进入前台，清空冰箱食材')
      this.saveFridge([])
      this.globalData.isInBackground = false
    }
  },

  // 检查平台兼容性
  checkPlatformCompatibility() {
    // 小程序基础库从 3.7.0 起正式支持 HarmonyOS 平台
    // 开发者可通过 wx.getDeviceInfo() 判断平台进行兼容处理
    if (typeof wx.getDeviceInfo === 'function') {
      const deviceInfo = wx.getDeviceInfo()
      console.log('设备信息:', deviceInfo)
      
      // 检查是否为 HarmonyOS 平台
      if (deviceInfo.platform === 'harmony') {
        console.log('当前运行在 HarmonyOS 平台')
        // 在这里可以添加针对 HarmonyOS 的特殊处理
      }
    }
  },

  // 初始化本地存储（轻量级）
  initStorage() {
    // 获取冰箱食材
    const fridge = wx.getStorageSync('fridge') || []
    
    // 获取收藏列表
    const favorites = wx.getStorageSync('favorites') || []
    
    // 获取用户自创菜谱
    const myRecipes = wx.getStorageSync('myRecipes') || []

    // 获取自定义食材（永久保留，不清空）
    const customIngredients = wx.getStorageSync('customIngredients') || []

    this.globalData = {
      fridge,
      favorites,
      myRecipes,
      customIngredients,
      isInBackground: false  // 标记小程序是否在后台
    }
  },

  // 获取食材数据（按需加载）
  getIngredients() {
    if (!this.globalData.ingredients) {
      this.globalData.ingredients = require('./utils/ingredients.js')
    }
    return this.globalData.ingredients
  },

  // 获取菜谱数据（按需加载）
  getRecipes() {
    if (!this.globalData.recipes) {
      this.globalData.recipes = require('./utils/recipes.js')
    }
    return this.globalData.recipes
  },

  // 保存冰箱食材
  saveFridge(fridge) {
    wx.setStorageSync('fridge', fridge)
    this.globalData.fridge = fridge
  },

  // 保存收藏
  saveFavorites(favorites) {
    wx.setStorageSync('favorites', favorites)
    this.globalData.favorites = favorites
  },

  // 保存自创菜谱
  saveMyRecipes(myRecipes) {
    wx.setStorageSync('myRecipes', myRecipes)
    this.globalData.myRecipes = myRecipes
  },

  // 获取自定义食材
  getCustomIngredients() {
    const customs = wx.getStorageSync('customIngredients') || []
    return customs
  },

  // 添加自定义食材
  addCustomIngredient(ingredient) {
    const customs = this.getCustomIngredients()
    // 检查是否已存在
    const exists = customs.some(i => i.name === ingredient.name)
    if (!exists) {
      customs.push(ingredient)
      wx.setStorageSync('customIngredients', customs)
      this.globalData.customIngredients = customs
      return true
    }
    return false
  },

  // 删除自定义食材
  removeCustomIngredient(name) {
    const customs = this.getCustomIngredients()
    const filtered = customs.filter(i => i.name !== name)
    wx.setStorageSync('customIngredients', filtered)
    this.globalData.customIngredients = filtered
  },

  globalData: {
    fridge: [],
    favorites: [],
    myRecipes: [],
    customIngredients: [],
    ingredients: null,
    recipes: null
  }
})
