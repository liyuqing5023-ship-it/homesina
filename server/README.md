# 宠物领养平台后端服务

基于 Express + Supabase 构建的宠物领养平台后端 API 服务。

## 技术栈

- **Express.js** - Node.js Web 框架
- **Supabase** - PostgreSQL 数据库和认证服务
- **TypeScript** - 类型安全的 JavaScript
- **CORS** - 跨域资源共享

## 安装依赖

```bash
cd server
npm install
```

## 环境配置

1. 复制 `.env.example` 为 `.env`:
```bash
cp .env.example .env
```

2. 在 Supabase 控制台创建项目，获取以下信息：
   - Project URL
   - anon public key

3. 在 `.env` 文件中配置:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
PORT=5000
```

## 数据库初始化

在 Supabase SQL Editor 中执行 `supabase-schema.sql` 文件中的 SQL 语句，创建数据库表和插入示例数据。

## 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:5000` 启动

## API 端点

### 健康检查
- `GET /api/health` - 检查服务状态

### 宠物相关
- `GET /api/pets` - 获取所有可领养的宠物
- `GET /api/pets/:id` - 获取单个宠物详情

### 用户认证
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/register` - 用户注册
- `GET /api/users/:id` - 获取用户信息

### 收藏功能
- `GET /api/favorites/:userId` - 获取用户收藏ID列表
- `POST /api/favorites` - 添加收藏
- `DELETE /api/favorites` - 取消收藏
- `GET /api/favorites-pets/:userId` - 获取收藏的宠物详情

### 领养申请
- `POST /api/applications` - 创建领养申请
- `GET /api/applications/:userId` - 获取用户的领养申请
- `GET /api/applications/:applicationId/progress` - 获取申请进度

### 消息系统
- `GET /api/messages/:userId` - 获取用户收件箱
- `GET /api/messages/chat/:userId/:contactId` - 获取聊天记录
- `POST /api/messages` - 发送消息

## 数据库表结构

### users (用户表)
- id: UUID (主键)
- email: VARCHAR(255)
- password: VARCHAR(255)
- full_name: VARCHAR(100)
- avatar_url: VARCHAR(500)
- created_at, updated_at: TIMESTAMP

### pets (宠物表)
- id: UUID (主键)
- name: VARCHAR(100)
- age: VARCHAR(50)
- breed: VARCHAR(100)
- gender: VARCHAR(10)
- weight: VARCHAR(50)
- location: VARCHAR(255)
- image_url: VARCHAR(500)
- tags: TEXT[]
- description: TEXT
- vaccinated, neutered, chipped: BOOLEAN
- gallery: TEXT[]
- status: VARCHAR(20)

### favorites (收藏表)
- id: UUID (主键)
- user_id: UUID (外键)
- pet_id: UUID (外键)
- created_at: TIMESTAMP

### adoption_applications (领养申请表)
- id: UUID (主键)
- user_id: UUID (外键)
- pet_id: UUID (外键)
- full_name: VARCHAR(100)
- email: VARCHAR(255)
- occupation: VARCHAR(100)
- home_type: VARCHAR(50)
- status: VARCHAR(20)
- application_number: VARCHAR(20)
- created_at, updated_at: TIMESTAMP

### messages (消息表)
- id: UUID (主键)
- user_id: UUID (外键)
- shelter_id: UUID (外键)
- application_id: UUID (外键)
- content: TEXT
- type: VARCHAR(20)
- is_read: BOOLEAN
- created_at: TIMESTAMP

### adoption_progress (领养进度表)
- id: UUID (主键)
- application_id: UUID (外键)
- step: VARCHAR(50)
- status: VARCHAR(20)
- notes: TEXT
- completed_at: TIMESTAMP
- created_at: TIMESTAMP

### shelters (收容所表)
- id: UUID (主键)
- name: VARCHAR(100)
- user_id: UUID (外键)
- location: VARCHAR(255)
- phone: VARCHAR(20)
- avatar_url: VARCHAR(500)
- is_verified: BOOLEAN
- created_at: TIMESTAMP

## 生产部署

构建 TypeScript:
```bash
npm run build
```

运行生产环境:
```bash
npm start
```

## 注意事项

1. 密码安全：当前代码中密码对比是简化处理，生产环境应该使用 bcrypt 进行密码加密
2. 认证：建议集成 Supabase Auth 或 JWT 实现完整的认证系统
3. 输入验证：添加请求参数验证中间件（如 express-validator）
4. 错误处理：完善错误日志和监控
5. 速率限制：添加 API 速率限制保护