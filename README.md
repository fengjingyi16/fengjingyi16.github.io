
**https://fengjingyi16.github.io/**
网页部署
# Steam 商店首页 · 静态复刻

> 一份用纯 HTML + CSS 手写的 Steam 商店首页静态复刻页面，仅用于学习与前端展示。
> 单文件（`index.html`）实现，不依赖任何框架、构建工具或 JavaScript。

---

## 一、项目简介

- **文件**：`index.html`（HTML + 内联 CSS，无 JS）
- **风格**：深色 Steam 蓝灰配色，还原官方商店首页的视觉氛围
- **响应式**：移动端 / 平板 / 桌面 / 超宽屏 四档适配
- **内容**：全部为静态占位数据，图片直连 Steam 官方 CDN，链接多为占位或官方真实地址
- **说明**：页面**没有真正的登录、注册、购物车等功能**，只有对应的按钮/链接入口（见下文「板块说明」中的标注）

---

## 二、页面整体结构

自上而下分为 4 大部分：

1. **顶部全局导航**（黑底，104px）
2. **商店二级导航 + 搜索框**（蓝灰底，61px）
3. **主内容区**：Hero 精选 → 节日横幅 → 折扣与活动 → 探索队列 → 按标签浏览 → 热门新品 → 按类别浏览 → 最热新品榜单 → 低于 ¥1,000
4. **页脚**（品牌区 + 4 列链接 + 版权条）

---

## 三、板块清单与技术要点

### 1. 顶部全局导航（`.site-header`）

| 内容 | 说明 |
|---|---|
| Steam Logo | 左侧图片，`flex:none` 固定宽度 |
| 主导航 | 商店 / 社区 / 关于 / 客服，当前项 `.is-active` 高亮为品牌蓝 |
| 右上角操作区 | **「安装 Steam」绿色按钮**（带 SVG 下载图标）、**登录**、语言切换 |
| 登录/注册 | ⚠️ 仅提供「登录」文字链接与「安装 Steam」按钮，**无实际登录表单、无注册入口**，点击为占位 `#` |

**技术**：
- 整体 `.header-inner` 用 `display:flex; align-items:center` 垂直居中
- 右上角操作区 `.top-actions` 用 `position:absolute; right:0; top:8px` 绝对定位到右侧
- 语言项的下拉小三角用 `::after` + 三边 border 技巧绘制（`border-left/right:3px transparent` + `border-top:4px`）
- 图标全部为内联 `<svg>`，`fill` 跟随 `currentColor` 或指定色

### 2. 商店二级导航 + 搜索（`.store-bar`）

| 内容 | 说明 |
|---|---|
| 分类导航 | 浏览 / 推荐 / 类别 / 硬件 / 畅玩方式 / 特别栏目，带 `has-menu` 的项自动显示下拉三角 |
| 搜索框 | 左侧输入框 + 右侧蓝色渐变按钮，`action` 指向 Steam 官方搜索页（仅演示） |

**技术**：
- 导航链接用 `display:inline-flex` + `gap` 对齐文字与小三角
- 搜索框 `.search` 用 `display:flex` 组合输入框与按钮，`overflow:hidden` + `border-radius:3px` 实现整体圆角
- 输入框 `flex:1; min-width:0`，按钮固定 `width:42px`，内部用 `display:grid; place-items:center` 居中图标
- 表单可访问性：`<label class="sr-only">` 视觉隐藏但屏幕阅读器可读

### 3. Hero 精选区（`.feature` / `.hero`）—— 轮播图区域

| 内容 | 说明 |
|---|---|
| 左侧大图 | 游戏主视觉图，`object-fit:cover` 铺满 |
| 右侧信息栏 | 游戏标题、评测信息、2×2 截图网格、热销排名、右下角价格 |
| 轮播指示点 | `.dots` 一排短横，当前项 `.on` 白色 |
| 左右切换箭头 | `.hero-arrow.prev/.next` 绝对定位在 Hero 两侧 |
| 两侧「幽灵图」 | `.hero-ghost`，仅 ≥1400px 宽屏显示，低透明度做氛围 |

**技术**：
- `.hero` 用 **CSS Grid**：`grid-template-columns: minmax(0,1fr) 342px`，左自适应 + 右固定宽
- 左侧大图：`position:absolute; inset:0; width:100%; height:100%; object-fit:cover` 实现无变形裁切
- 图片上叠加渐变遮罩：`::after` + `linear-gradient(90deg, ...)`，`pointer-events:none` 不阻挡点击
- 右侧信息栏：`display:flex; flex-direction:column`，价格用 `margin-top:auto` 顶到底部
- 截图网格：`display:grid; grid-template-columns:1fr 1fr; gap:7px`，每张 `aspect-ratio:16/9`
- 左右箭头用**伪元素画折角**：28×28 的方框保留 `border-left` + `border-bottom`，再 `transform:rotate(45deg / 225deg)` 得到左/右箭头
- ⚠️ 轮播为**静态视觉**：指示点与箭头无 JS 切换逻辑，仅样式呈现

### 4. 节日横幅（`.festival`）

整宽图片横幅，使用 `<picture>` + `<source media="(max-width:734px)">` 实现**窄屏换手机版图、宽屏用桌面版图**。

### 5. 折扣与活动（`.deals-grid`）

- **3 列网格**：`grid-template-columns: repeat(3, minmax(0,1fr)); grid-auto-rows:210px; gap:16px`
- **大卡 `.deal--full`**：`grid-row: span 2` 占两行；半卡 `.deal--half` 占一行
- 左上角标签 `.deal-badge`：按类型换底色（发行商红 / 周末绿 / 今日蓝）
- 底部价格条 `.deal-bottom`：绝对定位在卡片底部 + 向上渐变遮罩，保证文字可读
- 悬停图片轻微放大：`transition: transform .25s` + `.deal:hover img{transform:scale(1.012)}`
- 折扣百分比 `.deal-pct`：绿底黄字，Steam 标志性样式

### 6. 探索队列横幅（`.queue`）

- 背景图 + `::after` 渐变遮罩（左深紫 → 右半透明），内容 `z-index:2` 保证可读
- 左侧文案 + 蓝色渐变按钮 `.btn-blue`
- 登录入口为**占位链接**，无真实登录逻辑

### 7. 按标签浏览（`.tags-grid`）

- **左右两区块**：`grid-template-columns:1fr 1fr`，窄屏降为单列
- 每个区块内 2×2 游戏卡：`.tag-items{display:grid; grid-template-columns:1fr 1fr; gap:9px}`
- 卡片图片 `aspect-ratio:616/353`，底部价格条 `.tag-bar` 用 flex 排布：折扣百分比 + 划线原价（`margin-left:auto` 右推）+ 现价
- 底部「查看更多」按钮居中

### 8. 热门新品（`.tab-panel`）

**这是页面最复杂的板块**，由三部分组成：

| 部分 | 说明 |
|---|---|
| Tab 栏 `.tabbar` | 热门新品 / 热销商品 / 热门即将推出 / 优惠 / 人气蹿升的免费游戏，当前项 `.on` 底部有蓝色指示条 |
| 左侧列表 `.tab-rows` | 每行 = 左侧 208×97 缩略图 + 中间标题/标签/发行日期 + 右侧价格 |
| 右侧预览 `.preview` | 当前 Tab 第一项的详情：标题、评测、标签组、3 张截图 |

**技术**：
- 主体两列：`grid-template-columns: minmax(0,1fr) 352px`，右侧预览固定 352px
- 列表行 `.tab-row`：`display:flex; align-items:stretch; height:97px`，图片 `flex:none`，信息区 `flex:1; min-width:0`
- 价格区用 `margin-left:auto` 推到最右
- 文本截断：标题 `white-space:nowrap; overflow:hidden; text-overflow:ellipsis`；手机端改为 `-webkit-line-clamp:2` 两行截断
- 右侧预览用 **`position:sticky; top:10px`** 实现滚动跟随
- Tab 栏 `overflow-x:auto` + `scrollbar-width:none` 隐藏滚动条但保留横向滚动
- 当前 Tab 指示条：`::after` + `position:absolute; bottom:-1px; height:2px; background:var(--blue)`
- ⚠️ Tab 切换为**静态样式**，无 JS 切换内容

### 9. 按类别浏览（`.cat-row`）

- 横向滚动卡片：`display:flex; gap:16px; overflow-x:auto; scroll-snap-type:x proximity`
- 每张卡 `flex:0 0 calc((100% - 64px)/5)`，即一行 5 张；`min-width:170px` 兜底
- 卡片图片 `filter:saturate(.75) brightness(.72)` 压暗，悬停恢复
- 类别名 `.cat-label` 用 `position:absolute; left:50%; top:50%; transform:translate(-50%,-50%)` **绝对居中**
- 左右箭头 `.cat-arrow` 绝对定位在容器外两侧，窄屏隐藏

### 10. 最热新品榜单（`.top-panel`）

- 深绿→深蓝渐变面板 + 两张 `radial-gradient` 径向光晕叠层次
- 4 列卡片网格：`repeat(4, minmax(0,1fr))`，窄屏降为 2 列
- 卡片底部金色「现已推出」标签 + 价格条
- 背景图 `.top-bg` 绝对铺满，`opacity:.18` 只做氛围

### 11. 低于 ¥1,000（`.under-row`）

- 5 列网格：`repeat(5, minmax(0,1fr))`
- 价格条 `.under-bar` 绝对定位在图片底部
- 手机端改为横向滚动（`display:flex; overflow-x:auto`，卡宽 62vw）

### 12. 页脚（`footer`）

- **主体网格**：`grid-template-columns: 4.1fr repeat(4,1fr)`，左侧品牌区 + 右侧 4 列链接
- 品牌区含 Steam / Valve 双 Logo、版权文字、4 个社交 SVG 图标
- 链接列 `.fcol` 统一 `display:block` + 行距
- 底部版权条：`display:flex; justify-content:space-between`
- 窄屏：品牌区占满整行（`grid-column:1/-1`），链接列 2 列排布

---

## 四、技术实现总览

### 1. 布局技术

| 技术 | 使用位置 |
|---|---|
| **Flex 布局** | 导航栏、搜索框、Hero 右侧信息栏、列表行 `.tab-row`、价格区、页脚、按钮内图标对齐 |
| **Grid 布局** | Hero 两列、折扣 3 列、标签 2 列、新品两列、类别/榜单/低价卡片网格、页脚主网格 |
| **定位布局 absolute** | 右上角操作区、Hero 大图铺满、卡片价格条、轮播箭头、类别居中标签、渐变遮罩 |
| **定位布局 relative** | 所有绝对定位子元素的参照容器（`.hero`、`.deal`、`.cat-card`、`.top-panel` 等） |
| **定位布局 sticky** | 右侧预览 `.preview` 滚动跟随 |
| **伪元素绝对定位** | `::after` 渐变遮罩、Tab 指示条、下拉小三角、左右箭头折角 |
| **transform 居中** | `.cat-label` 用 `translate(-50%,-50%)` 实现绝对居中 |
| **z-index 分层** | 遮罩 `z-index:1`、内容 `z-index:2`、箭头 `z-index:4` |

### 2. 盒模型

```css
* { box-sizing: border-box; }  /* 宽度包含 padding/border，避免计算溢出 */