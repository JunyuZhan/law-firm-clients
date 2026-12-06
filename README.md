# 客户服务系统

独立的客户服务系统，与律所管理系统对接，提供客户通知和门户访问功能。

## 功能特性

### 核心功能
- ✅ 接收律所管理系统推送的项目数据
- ✅ 多渠道客户通知（短信、微信、邮件）
- ✅ 客户Web门户（门户首页、项目详情、文件中心、消息通知、个人中心、帮助中心）
- ✅ 客户文件上传和管理（支持本地存储和MinIO）
- ✅ 访问日志记录
- ✅ 通知重试机制（指数退避策略）

### 管理后台
- ✅ 项目列表和详情管理
- ✅ 通知记录查询和统计
- ✅ API密钥管理
- ✅ 系统配置管理
- ✅ 通知模板管理（短信/微信/邮件模板）

### 高级功能
- ✅ 多种存储方案（本地、MinIO、阿里云OSS）
- ✅ 文件病毒扫描（ClamAV集成）
- ✅ 性能优化（Redis缓存、数据库索引优化）
- ✅ 日志收集（ELK/Loki支持）
- ✅ 移动端抽屉菜单和底部导航闭环

## 技术栈

**后端**：
- Spring Boot 3.2.x
- Java 21
- MyBatis-Plus 3.5.x
- PostgreSQL 15.x
- Redis 7.x

**前端**：
- Vue 3 + Vite
- Ant Design Vue 4.x
- TypeScript
- Pinia

## 项目结构

```
.
├── backend/          # 后端项目 (Spring Boot)
├── frontend/         # 前端项目 (Vue 3)
├── docker/           # Docker Compose 与镜像构建
│   ├── docker-compose.yml
│   ├── Dockerfile
│   └── nginx/
├── scripts/          # 脚本
│   ├── test/         # 测试脚本
│   └── release/      # 发布辅助脚本
├── .github/          # GitHub Actions
├── .forgejo/         # Forgejo CI（测试与镜像发布）
└── docs/             # 文档
    ├── api/          # API 文档
    ├── guides/       # 使用指南
    ├── operations/   # 运维文档
    └── development/  # 开发文档
```

## 快速开始

### 部署（推荐）

仓库已改为零配置 Docker Compose，镜像由 CI 构建。不再使用已删除的 `deploy.sh`。步骤、Compose 示例和升级方式见 [DEPLOY.md](./DEPLOY.md) 与 [Docker 部署指南](./docker/README.md)。

```bash
git clone https://github.com/JunyuZhan/law-firm-clients.git law-firm-clients
cd law-firm-clients/docker

# 按 DEPLOY.md 准备 docker-compose.yml，并把镜像标签换成要发布的版本
docker compose up -d
docker compose ps
docker compose logs -f backend
```

首次打开 `http://<服务器地址>:8080` 时，若还没有管理员，页面会引导设置初始密码。

升级时先备份数据库，更新 Compose 里的镜像标签，再执行 `docker compose up -d`。回滚则把标签改回上一稳定版本后重新 `up -d`。

### 本地数据库

后端启动时会执行 `backend/src/main/resources/schema.sql` 和 `data.sql`（`spring.sql.init.mode=always`）。先创建空库即可，不必再手工执行已删除的 `scripts/init-db`。

默认连接见 `backend/src/main/resources/application.yml`：PostgreSQL `localhost:5433/client_service`，Redis `localhost:6380`。

### 开发环境

#### 环境要求

- JDK 21+
- Node.js 20+
- PostgreSQL 15+
- Redis 7+

#### 数据库初始化

按上一节创建空库。后端启动时自动执行 `schema.sql` 和 `data.sql`。

### 后端启动

```bash
cd backend
mvn spring-boot:run
```

### 前端启动

```bash
cd frontend
npm install
npm run dev
```

### 运行测试

```bash
# 后端单元测试
./scripts/test/run-all-tests.sh unit

# 后端集成测试
./scripts/test/run-all-tests.sh integration

# 后端单元测试 + 集成测试 + API 冒烟（API 冒烟需要后端已启动）
./scripts/test/run-all-tests.sh full
```

## 📚 文档

详见 [文档索引](./docs/README.md)

### API 文档
- [API 接口文档](./docs/api/API.md)
- [回调 API 规范](./docs/api/CALLBACK_API_SPEC.md)
- [API Key 集成指南](./docs/api/API_KEY_INTEGRATION_GUIDE.md)

### 使用指南
- [快速启动指南](./docs/guides/QUICKSTART.md)
- [用户手册](./docs/guides/USER_MANUAL.md)
- [系统配置指南](./docs/guides/SYSTEM_CONFIG_GUIDE.md)
- [对接集成指南](./docs/guides/CUSTOMER_SERVICE_INTEGRATION_GUIDE.md)

### 运维文档
- [运维手册](./docs/operations/OPERATIONS_MANUAL.md)
- [性能优化指南](./docs/operations/PERFORMANCE_OPTIMIZATION.md)
- [日志配置](./docs/operations/LOGGING_SETUP.md)
- [Docker 部署指南](./docker/README.md)

### 开发文档
- [开发指南](./docs/development/DEVELOPMENT_GUIDE.md)
- [实现总结](./docs/development/IMPLEMENTATION_SUMMARY.md)
- [前端说明](./frontend/README.md)
