// profile.js - 我的页面逻辑
const app = getApp()

Page({
  data: {
    favoritesCount: 0,
    shoppingListCount: 0,
    shoppingList: [],
    favoriteRecipes: [],
    
    showFavoritesModal: false,
    showShoppingModal: false
  },

  onShow() {
    this.loadData()
  },

  // 加载数据
  loadData() {
    const favorites = app.globalData.favorites || []
    const shoppingList = wx.getStorageSync('shoppingList') || []
    
    // 获取收藏的菜谱详情
    const recipes = app.getRecipes().recipes
    const favoriteRecipes = favorites.map(id => 
      recipes.find(r => r.id === id)
    ).filter(r => r)
    
    this.setData({
      favoritesCount: favorites.length,
      shoppingListCount: shoppingList.length,
      shoppingList,
      favoriteRecipes
    })
  },

  // 打开收藏弹窗
  goToFavorites() {
    this.setData({ showFavoritesModal: true })
  },

  // 关闭收藏弹窗
  hideFavoritesModal() {
    this.setData({ showFavoritesModal: false })
  },

  // 打开待购清单弹窗
  goToShoppingList() {
    this.setData({ showShoppingModal: true })
  },

  // 关闭待购清单弹窗
  hideShoppingModal() {
    this.setData({ showShoppingModal: false })
  },

  // 阻止事件冒泡
  preventClose() {},

  // 从待购清单移除
  removeFromShoppingList(e) {
    const name = e.currentTarget.dataset.name
    const shoppingList = this.data.shoppingList.filter(item => item !== name)
    
    wx.setStorageSync('shoppingList', shoppingList)
    
    this.setData({
      shoppingList,
      shoppingListCount: shoppingList.length
    })
    
    wx.showToast({
      title: '已移除',
      icon: 'success'
    })
  },

  // 跳转到我的创作
  goToMyRecipes() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  // 数据备份
  backupData() {
    const data = {
      fridge: app.globalData.fridge,
      favorites: app.globalData.favorites,
      myRecipes: app.globalData.myRecipes,
      shoppingList: wx.getStorageSync('shoppingList')
    }
    
    const jsonStr = JSON.stringify(data, null, 2)
    
    wx.setClipboardData({
      data: jsonStr,
      success: () => {
        wx.showModal({
          title: '备份成功',
          content: '数据已复制到剪贴板，请保存到安全的地方',
          showCancel: false
        })
      }
    })
  },

  // 显示关于
  showAbout() {
    wx.showModal({
      title: '关于冰箱菜谱',
      content: '版本：1.0.0\n\n基于"你有什么菜，它告诉你能做什么"的理念，帮助你利用现有食材做出美味佳肴。',
      showCancel: false
    })
  },

  // 清空所有数据
  clearAllData() {
    wx.showModal({
      title: '警告',
      content: '确定要清空所有数据吗？此操作不可恢复！',
      confirmColor: '#FF6B35',
      success: (res) => {
        if (res.confirm) {
          app.saveFridge([])
          app.saveFavorites([])
          app.saveMyRecipes([])
          wx.setStorageSync('shoppingList', [])
          
          this.loadData()
          
          wx.showToast({
            title: '已清空',
            icon: 'success'
          })
        }
      }
    })
  },

  // 跳转到详情页
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    this.hideFavoritesModal()
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }
})
