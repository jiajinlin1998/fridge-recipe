# 图标资源说明

## 需要准备的图标

在 `assets/icons/` 目录下放置以下图标文件：

### TabBar 图标（必须）

| 文件名 | 说明 | 建议尺寸 | 颜色 |
|--------|------|----------|------|
| `home.png` | 首页图标（未选中） | 81x81px | #999999 |
| `home-active.png` | 首页图标（选中） | 81x81px | #FF6B35 |
| `discover.png` | 发现图标（未选中） | 81x81px | #999999 |
| `discover-active.png` | 发现图标（选中） | 81x81px | #FF6B35 |
| `profile.png` | 我的图标（未选中） | 81x81px | #999999 |
| `profile-active.png` | 我的图标（选中） | 81x81px | #FF6B35 |

### 图标建议

**方案1：使用iconfont**
1. 访问 [阿里巴巴矢量图标库](https://www.iconfont.cn/)
2. 搜索"首页"、"发现"、"我的"
3. 下载PNG格式，尺寸81x81px
4. 使用图片编辑工具调整颜色

**方案2：自己设计**
- 首页：房子图标 🏠
- 发现：指南针/搜索图标 🧭
- 我的：用户图标 👤

**方案3：临时方案**
- 可先使用emoji表情作为临时图标
- 后续再替换为正式图标

## 快速生成临时图标

如果急需运行项目，可以暂时修改 `app.json` 中的 `tabBar` 配置：

```json
{
  "tabBar": {
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页"
      },
      {
        "pagePath": "pages/discover/discover",
        "text": "发现"
      },
      {
        "pagePath": "pages/profile/profile",
        "text": "我的"
      }
    ]
  }
}
```

删除 `iconPath` 和 `selectedIconPath` 字段，小程序会显示纯文字TabBar。
