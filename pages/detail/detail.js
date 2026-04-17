// detail.js - 详情页逻辑
const app = getApp()

Page({
  data: {
    recipe: {},
    isCollected: false
  },

  onLoad(options) {
    const id = options.id
    this.loadRecipe(id)
    this.checkCollected(id)
  },

  // 加载菜谱
  loadRecipe(id) {
    const recipes = app.getRecipes().recipes
    const recipe = recipes.find(r => r.id === id)
    
    if (!recipe) {
      wx.showToast({
        title: '菜谱不存在',
        icon: 'none'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
      return
    }
    
    // 检查食材是否有
    const fridgeNames = app.globalData.fridge.map(item => item.name)
    recipe.mainIngredients = recipe.mainIngredients.map(item => ({
      ...item,
      has: fridgeNames.includes(item.name)
    }))
    
    this.setData({
      recipe
    })
  },

  // 检查是否收藏
  checkCollected(id) {
    const favorites = app.globalData.favorites || []
    const isCollected = favorites.includes(id)
    this.setData({ isCollected })
  },

  // 切换收藏
  toggleCollect() {
    const id = this.data.recipe.id
    let favorites = [...app.globalData.favorites]
    
    if (this.data.isCollected) {
      // 取消收藏
      favorites = favorites.filter(f => f !== id)
      wx.showToast({
        title: '已取消收藏',
        icon: 'success'
      })
    } else {
      // 添加收藏
      favorites.push(id)
      wx.showToast({
        title: '收藏成功',
        icon: 'success'
      })
    }
    
    app.saveFavorites(favorites)
    this.setData({ isCollected: !this.data.isCollected })
  },

  // 加入待购清单
  addToShoppingList(e) {
    const name = e.currentTarget.dataset.name
    
    let shoppingList = wx.getStorageSync('shoppingList') || []
    
    if (shoppingList.includes(name)) {
      wx.showToast({
        title: '已在清单中',
        icon: 'none'
      })
      return
    }
    
    shoppingList.push(name)
    wx.setStorageSync('shoppingList', shoppingList)
    
    wx.showToast({
      title: '已加入待购清单',
      icon: 'success'
    })
  },

  // 返回
  goBack() {
    wx.navigateBack()
  }
})
