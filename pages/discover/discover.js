// discover.js - 美食转轮逻辑
const app = getApp()

Page({
  data: {
    wheelRecipes: [],      // 转轮上的 10 道菜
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
    
    // 随机选择 10 道菜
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
    const anglePerItem = 360 / this.data.wheelRecipes.length
    
    // 调试日志：输出选中菜品信息
    console.log('========== 转轮转动 ==========')
    console.log('随机索引 randomIndex:', randomIndex)
    console.log('选中菜品:', selectedRecipe.name, '角度:', selectedRecipe.angle)
    console.log('当前旋转角度 rotateDeg:', this.data.rotateDeg)
    console.log('每道菜角度 anglePerItem:', anglePerItem)
    
    // 计算旋转角度
    // CSS中 rotate(0) = 12点钟方向（顶部），顺时针旋转
    // 指针在顶部，对应 0 度
    // 第i道菜的角度 = i * anglePerItem（从顶部开始顺时针分布）
    // 旋转rotateDeg度后，第i道菜的位置 = (i * anglePerItem + rotateDeg) % 360
    // 要让第randomIndex道菜对准顶部（0度）：
    const currentDeg = ((this.data.rotateDeg % 360) + 360) % 360
    const targetDeg = ((360 - randomIndex * anglePerItem) % 360 + 360) % 360
    let addDeg = (targetDeg - currentDeg + 360) % 360
    if (addDeg === 0) addDeg = 360
    
    const totalRotation = this.data.rotateDeg + 360 * 5 + addDeg
    
    console.log('当前位置 currentDeg:', currentDeg)
    console.log('目标位置 targetDeg:', targetDeg)
    console.log('需要增加 addDeg:', addDeg)
    console.log('总旋转角度 totalRotation:', totalRotation)
    console.log('停止后等效角度:', totalRotation % 360)
    console.log('选中菜品停止后位置:', (randomIndex * anglePerItem + totalRotation) % 360)
    console.log('==============================')
    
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
