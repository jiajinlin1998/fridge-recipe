// wheel.js - 美食转轮逻辑
const app = getApp()

Page({
  data: {
    wheelRecipes: [],      // 转轮上的10道菜
    selectedRecipe: null,  // 选中的菜谱
    isSpinning: false,     // 是否正在转动
    rotateDeg: 0           // 旋转角度
  },

  onLoad() {
    this.initWheel()
  },

  // 初始化转轮
  initWheel() {
    const allRecipes = app.getRecipes().recipes
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
      '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
      '#BB8FCE', '#85C1E9'
    ]
    
    // 随机选择10道菜
    const shuffled = this.shuffleArray([...allRecipes])
    const selected = shuffled.slice(0, 10)
    
    // 计算每道菜的角度
    const anglePerItem = 360 / selected.length
    const wheelRecipes = selected.map((recipe, index) => ({
      ...recipe,
      angle: index * anglePerItem,
      color: colors[index % colors.length]
    }))
    
    this.setData({ wheelRecipes })
  },

  // Fisher-Yates 洗牌算法
  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]]
    }
    return array
  },

  // 开始转动
  spinWheel() {
    if (this.data.isSpinning) return
    
    this.setData({ 
      isSpinning: true,
      selectedRecipe: null 
    })
    
    // 随机选择一道菜作为中奖菜品
    const randomIndex = Math.floor(Math.random() * this.data.wheelRecipes.length)
    const selectedRecipe = this.data.wheelRecipes[randomIndex]
    
    // 计算旋转角度
    // CSS中 rotate(0) = 12点钟方向（顶部），顺时针旋转
    // 指针在顶部，对应 0 度
    // 第i道菜的角度 = i * anglePerItem（从顶部开始顺时针分布）
    // 旋转rotateDeg度后，第i道菜的位置 = (i * anglePerItem + rotateDeg) % 360
    // 要让第randomIndex道菜对准顶部（0度）：
    //   (randomIndex * anglePerItem + rotateDeg) % 360 = 0
    //   rotateDeg % 360 = (360 - randomIndex * anglePerItem) % 360
    const anglePerItem = 360 / this.data.wheelRecipes.length
    
    // 计算本次需要旋转的角度（相对于当前位置的增量）
    const currentDeg = ((this.data.rotateDeg % 360) + 360) % 360
    // 目标位置
    const targetDeg = ((360 - randomIndex * anglePerItem) % 360 + 360) % 360
    // 需要增加的角度（确保顺时针旋转）
    let addDeg = (targetDeg - currentDeg + 360) % 360
    if (addDeg === 0) addDeg = 360
    
    // 加上5圈的旋转
    const totalRotation = this.data.rotateDeg + 360 * 5 + addDeg
    
    this.setData({
      rotateDeg: totalRotation
    })
    
    // 4 秒后停止并显示结果
    setTimeout(() => {
      this.setData({
        isSpinning: false,
        selectedRecipe
      })
    }, 4000)
  },

  // 换一批菜
  refreshRecipes() {
    if (this.data.isSpinning) return
    this.initWheel()
    this.setData({
      selectedRecipe: null,
      rotateDeg: 0
    })
  },

  // 查看菜谱详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }
})
