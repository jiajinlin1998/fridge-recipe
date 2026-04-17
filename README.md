# 冰箱菜谱 - 微信小程序

> 基于"你有什么菜，它告诉你能做什么"的理念

## 项目结构

```
fridge-recipe/
├── pages/
│   ├── index/          # 首页 - 冰箱食材管理
│   ├── discover/       # 发现页 - 菜谱列表
│   ├── detail/         # 详情页 - 菜谱详情
│   └── profile/        # 我的页面 - 个人中心
├── utils/
│   ├── ingredients.js  # 60种核心食材数据
│   ├── recipes.js      # 预置菜谱数据
│   └── match.js        # 智能匹配算法
├── assets/
│   ├── icons/          # TabBar图标（需要准备）
│   └── images/         # 菜谱封面图（需要准备）
├── app.js              # 全局逻辑
├── app.json            # 全局配置
├── app.wxss            # 全局样式
└── project.config.json # 项目配置
```

## 快速开始

### 1. 准备图标资源

在 `assets/icons/` 目录下准备以下图标（建议尺寸 81x81px）：

- `home.png` / `home-active.png` - 首页图标
- `discover.png` / `discover-active.png` - 发现图标
- `profile.png` / `profile-active.png` - 我的图标

**图标要求**：
- 未选中状态：灰色（#999999）
- 选中状态：主题色（#FF6B35）
- 格式：PNG（支持透明背景）

### 2. 准备菜谱图片

在 `assets/images/recipes/` 目录下准备菜谱封面图（建议尺寸 750x400px）

当前示例菜谱：
- `tomato-egg.jpg` - 西红柿炒蛋
- `potato-shred.jpg` - 酸辣土豆丝
- `pepper-pork.jpg` - 青椒肉丝
- `cucumber-garlic.jpg` - 蒜蓉黄瓜
- `onion-egg.jpg` - 洋葱炒蛋
- `potato-pork.jpg` - 土豆烧肉
- `wood-ear-egg.jpg` - 木耳炒蛋
- `mushroom-greens.jpg` - 香菇青菜

### 3. 配置小程序AppID

修改 `project.config.json` 文件：

```json
{
  "appid": "替换为你的小程序AppID"
}
```

### 4. 运行项目

1. 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 打开微信开发者工具
3. 选择"导入项目"
4. 选择 `fridge-recipe` 目录
5. 点击"导入"

## 核心功能

### ✅ 已完成功能

- [x] 首页 - 冰箱食材管理
- [x] 智能匹配算法（完全匹配/接近匹配/参考匹配）
- [x] 发现页 - 菜谱列表展示
- [x] 详情页 - 菜谱详情（步骤/火候/技巧）
- [x] 我的页面 - 收藏/待购清单
- [x] 调料不参与匹配逻辑
- [x] 跨平台适配（安卓/iOS/鸿蒙）

### 🔜 待开发功能（V2）

- [ ] 扫码添加食材（预留）
- [ ] 用户自创菜谱
- [ ] 第三方菜谱API接入
- [ ] 数据云同步

## 设计规范

### 颜色体系

严格按照原型图设计：

| 用途 | 颜色代码 | 说明 |
|------|---------|------|
| 主题色 | `#FF6B35` | 主按钮、选中状态 |
| 主题渐变 | `#FF6B35 → #FF8E53` | 顶部背景、卡片 |
| 成功色 | `#4CAF50` | 完全匹配、已有食材 |
| 警告色 | `#FF9800` | 接近匹配、缺少食材 |
| 背景色 | `#f8f8f8` | 页面背景 |

### 匹配优先级

1. **🥇 完全匹配** - 所有核心食材都有
2. **🥈 接近匹配** - 缺1-2种核心食材
3. **🥉 参考匹配** - 缺3种但很常用

## 数据说明

### 预置数据

- **60种核心食材** - 覆盖蔬菜/肉类/蛋奶/干货/调料
- **8道示例菜谱** - 可扩展至100道

### 本地存储

- `fridge` - 冰箱食材列表
- `favorites` - 收藏菜谱ID
- `myRecipes` - 用户自创菜谱
- `shoppingList` - 待购清单

## 注意事项

1. **小程序名称** - 不能含"菜谱"等敏感词，需提前确认
2. **类目选择** - 餐饮类目可能需要食品经营许可证
3. **图片版权** - 建议使用免费商用图库（Pexels / Unsplash）
4. **真机测试** - iOS和Android都要测试

## 开发团队

- 产品设计：基于用户需求
- 开发实现：小智 AI
- 技术栈：微信小程序原生开发

---

**版本**：v1.0.0  
**更新时间**：2026-04-16
