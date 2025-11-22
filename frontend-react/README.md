# GitFlow AI - React + Electron Forge 版本

这是使用 React + Electron Forge 重构的 GitFlow AI 桌面应用。

## 技术栈

- **前端框架**: React 18
- **桌面框架**: Electron 28
- **构建工具**: Electron Forge + Webpack
- **样式**: 原生 CSS (VS Code 暗色主题风格)
- **后端通信**: Axios

## 项目结构

```
frontend-react/
├── src/
│   ├── main.js              # Electron 主进程
│   ├── preload.js           # 预加载脚本 (IPC 桥接)
│   ├── renderer.jsx         # React 渲染入口
│   ├── App.jsx              # 主应用组件
│   ├── index.html           # HTML 入口
│   ├── components/          # React 组件
│   │   ├── Header.jsx       # 顶部栏 (窗口控制 + Git 菜单)
│   │   ├── Sidebar.jsx      # 侧边栏 (文件变更列表)
│   │   ├── GitGraph.jsx     # Git 提交图和 Diff 查看器
│   │   ├── ChatPanel.jsx    # AI 聊天面板
│   │   ├── Footer.jsx       # 底部状态栏
│   │   └── BottomPanel.jsx  # 底部面板 (终端/输出)
│   └── styles/              # 样式文件
│       ├── global.css       # 全局样式和主题变量
│       └── App.css          # 应用布局样式
├── forge.config.js          # Electron Forge 配置
├── webpack.main.config.js   # 主进程 Webpack 配置
├── webpack.renderer.config.js # 渲染进程 Webpack 配置
└── package.json
```

## 开发指南

### 安装依赖

```bash
cd frontend-react
npm install
```

### 启动开发服务器

```bash
npm start
```

这将启动 Electron Forge 开发服务器，应用会自动打开。

### 打包应用

```bash
# 打包当前平台
npm run package

# 生成安装包
npm run make
```

## 功能特性

### ✅ 已实现

- [x] 无边框窗口设计
- [x] 自定义窗口控制 (最小化/最大化/关闭)
- [x] VS Code 风格暗色主题
- [x] 三列布局 (文件列表 | Git 图 | AI 聊天)
- [x] Git 工具菜单
- [x] 文件变更列表 (已暂存/未暂存)
- [x] 提交历史查看
- [x] AI 聊天界面
- [x] 底部面板 (终端/输出/问题)
- [x] 状态栏

### 🚧 待实现

- [ ] 后端 API 集成
- [ ] 实际的 Git 操作功能
- [ ] AI 聊天后端连接
- [ ] 文件 Diff 查看器
- [ ] 仓库选择功能

## 与 Vue 版本的区别

### 优势

1. **更成熟的生态**: Electron + React 的组合在社区中更常见，问题解决方案更多
2. **更好的文档**: Electron Forge 官方文档完善，示例丰富
3. **更稳定**: 避免了 Vue + Vite + Electron 集成的兼容性问题
4. **标准化构建**: 使用 Webpack 作为构建工具，配置更标准

### 架构改进

- 使用 `contextBridge` 实现安全的 IPC 通信
- 分离主进程和渲染进程配置
- 使用 React Hooks 进行状态管理
- 更清晰的组件结构

## IPC 通信

应用使用安全的 IPC 通信机制：

```javascript
// 在 React 组件中调用
window.electronAPI.minimizeWindow();
window.electronAPI.maximizeWindow();
window.electronAPI.closeWindow();

// Git 操作
const result = await window.electronAPI.gitOperation('pull', {});

// AI 聊天
const response = await window.electronAPI.sendAIMessage('你好');
```

## 后端集成

后端 API 地址默认为 `http://localhost:8080`，可以在 `src/services/api.js` 中修改。

主要接口：
- `GET /api/git/status` - 获取 Git 状态
- `POST /api/git/commit` - 提交更改
- `POST /api/ai/chat` - AI 聊天

## 样式自定义

所有主题变量定义在 `src/styles/global.css` 中：

```css
:root {
  --bg-primary: #1e1e1e;
  --bg-secondary: #252526;
  --accent-blue: #007acc;
  /* ... 更多变量 */
}
```

## 故障排除

### 应用无法启动

1. 确保已安装所有依赖: `npm install`
2. 清除缓存: `rm -rf node_modules .webpack && npm install`
3. 检查 Node.js 版本 (推荐 18+)

### 窗口控制不工作

确保 `preload.js` 正确加载，检查浏览器控制台是否有 `window.electronAPI` 对象。

### 样式显示异常

检查 CSS 文件是否正确导入，确保 `style-loader` 和 `css-loader` 已安装。

## 许可证

MIT
