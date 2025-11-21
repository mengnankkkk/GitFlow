## 项目上下文摘要（Git 操作接口实现）
生成时间：2025-11-21 19:05:00

### 1. 项目技术栈
- **后端**: Spring Boot 3.2.4 + JGit 6.8.0 + Spring AI Alibaba
- **前端**: Vue 3 + Vite + Electron + TailwindCSS
- **Git 库**: JGit (Eclipse JGit)

### 2. 现有实现分析

#### 后端 GitService (backend/src/main/java/com/example/gitflowai/service/GitService.java)
已实现的方法：
- `openRepo(String path)`: 打开 Git 仓库
- `getStatus(String path)`: 获取仓库状态（仅返回 modified 文件）
- `commit(String path, String message)`: 提交所有更改
- `createBranch(String path, String branchName)`: 创建并切换分支
- `reset(String path, String ref)`: 重置到指定提交

**需要改进**：
- getStatus 方法仅返回 modified 文件，需要返回完整状态（added, modified, deleted, untracked）
- 缺少文件列表接口
- 缺少文件内容读取接口
- 缺少暂存区操作接口

#### 前端组件分析

**Sidebar.vue (frontend/src/components/Sidebar.vue)**
- 显示文件变更列表（当前是硬编码的 3 个文件）
- 提交信息输入框
- Commit 按钮
- AI 生成提交信息按钮（魔法按钮）
- Git 工具箱下拉菜单（Fetch, Pull, Push, Checkout, Merge, Stash）

**GitGraph.vue (frontend/src/components/GitGraph.vue)**
- 显示 Git 提交历史图（当前是静态 HTML 模拟）
- 需要集成真实的 Git 提交数据

**前端缺失**：
- 没有 API 调用代码（需要添加）
- 没有状态管理（可以使用 Vue 3 Composition API）

### 3. 需要实现的接口

#### 3.1 Git 文件状态接口
- **路径**: `GET /api/git/status`
- **参数**: `repoPath` (仓库路径)
- **返回**:
```json
{
  "added": ["file1.txt"],
  "modified": ["file2.java"],
  "deleted": ["file3.md"],
  "untracked": ["file4.vue"]
}
```

#### 3.2 Git 文件列表接口
- **路径**: `GET /api/git/files`
- **参数**: `repoPath`, `ref` (可选，默认 HEAD)
- **返回**: 文件树结构

#### 3.3 Git 文件内容读取接口
- **路径**: `GET /api/git/file-content`
- **参数**: `repoPath`, `filePath`, `ref` (可选)
- **返回**: 文件内容

#### 3.4 Git 提交接口
- **路径**: `POST /api/git/commit`
- **参数**: `repoPath`, `message`, `files` (要提交的文件列表)
- **返回**: 提交结果

#### 3.5 Git 暂存区操作接口
- **路径**: `POST /api/git/stage`
- **参数**: `repoPath`, `files` (要暂存的文件列表)
- **返回**: 操作结果

#### 3.6 Git 提交历史接口
- **路径**: `GET /api/git/log`
- **参数**: `repoPath`, `limit` (可选，默认 50)
- **返回**: 提交历史列表

### 4. 项目约定
- **命名约定**:
  - Java: 驼峰命名法（camelCase）
  - Vue: 组件使用 PascalCase，变量使用 camelCase
- **文件组织**:
  - 后端: controller, service, model 分层
  - 前端: components, views, utils 分层
- **API 路径**: `/api/{模块}/{操作}`
- **跨域**: 使用 `@CrossOrigin` 注解

### 5. 可复用组件清单
- `GitService.openRepo()`: 打开仓库的基础方法
- JGit API: `git.status()`, `git.add()`, `git.commit()`, `git.log()`

### 6. 技术选型理由
- **JGit**: Java 原生 Git 库，无需依赖 Git 命令行
- **Spring Boot**: 快速开发 REST API
- **Vue 3 Composition API**: 更好的逻辑复用和类型推断

### 7. 关键风险点
- **路径安全**: 需要验证 repoPath 参数，防止路径遍历攻击
- **大文件处理**: 读取文件内容时需要限制文件大小
- **并发问题**: Git 操作可能需要加锁
- **错误处理**: JGit 异常需要统一处理并返回友好的错误信息
