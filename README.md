# 五子棋游戏 (Gomoku Game)

一个使用 TypeScript 和 HTML5 Canvas 构建的经典五子棋游戏，支持双人对战。

## 项目简介

这是一个功能完整的五子棋游戏实现，采用现代化的前端技术栈开发。游戏界面简洁美观，操作流畅，完全遵循五子棋的经典规则。

## 功能特性

- ✨ **经典规则**：15x15 棋盘，黑方先行，先连成五子者获胜
- 🎨 **精美界面**：采用 Canvas 绘制，具有渐变效果和阴影的棋子
- 🎮 **流畅操作**：点击棋盘交叉点即可落子，响应迅速
- 🔄 **重新开始**：支持随时重置游戏
- 📱 **响应式设计**：适配不同屏幕尺寸
- 🏆 **胜负判定**：自动检测横、竖、斜四个方向的五子连珠

## 技术栈

- **TypeScript**: 类型安全的 JavaScript 超集
- **Vite**: 现代化的前端构建工具
- **HTML5 Canvas**: 高性能的图形渲染
- **CSS3**: 现代样式设计

## 项目结构

```
gomoku-game/
├── src/
│   ├── main.ts          # 游戏主逻辑和 GomokuGame 类
│   ├── style.css        # 样式文件
│   ├── counter.ts       # 计数器示例（可移除）
│   └── typescript.svg   # TypeScript 图标
├── public/
│   └── vite.svg         # Vite 图标
├── index.html           # 入口 HTML 文件
├── package.json         # 项目依赖配置
├── tsconfig.json        # TypeScript 配置
├── .gitignore           # Git 忽略配置
└── CLAUDE.md            # 项目开发指南
```

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm 或 pnpm

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

在浏览器中打开 `http://localhost:5173` 即可开始游戏。

### 构建生产版本

```bash
npm run build
```

构建产物将生成在 `dist` 目录下。

### 类型检查

```bash
npm run typecheck
```

### 预览生产构建

```bash
npm run preview
```

## 游戏规则

1. **棋盘规格**：15x15 标准五子棋棋盘
2. **对局规则**：
   - 黑方先行，双方轮流落子
   - 棋子落在棋盘的交叉点上
   - 不能在已有棋子的位置落子
3. **胜利条件**：
   - 先在横、竖、斜任一方向形成连续五子者获胜
   - 游戏会自动检测并宣布获胜方

## 核心实现

### GomokuGame 类

游戏的核心逻辑封装在 `GomokuGame` 类中，主要包含以下功能：

- **棋盘绘制** (`drawBoard`): 绘制 15x15 的网格和星位标记
- **棋子渲染** (`drawStones`): 使用渐变效果绘制黑白棋子
- **点击处理** (`handleClick`): 处理用户点击并落子
- **胜负判定** (`checkWin`): 检查四个方向是否形成五子连珠
- **游戏控制** (`reset`): 重置游戏状态

### 关键算法

**胜负判定算法** (src/main.ts:218-257)：
- 从当前落子位置出发
- 检查横、竖、左斜、右斜四个方向
- 每个方向检查正反两个方向的连续棋子数
- 连续棋子数 >= 5 即判定获胜

## 开发规范

- 使用 ES 模块语法 (import/export)
- 优先使用解构导入
- 代码添加中文注释
- 完成更改后进行类型检查

## 待优化功能

- [ ] 添加悔棋功能
- [ ] 添加游戏历史记录
- [ ] 支持 AI 对战
- [ ] 添加游戏时长统计
- [ ] 支持自定义棋盘大小
- [ ] 添加音效

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 作者

Created with Claude Code
