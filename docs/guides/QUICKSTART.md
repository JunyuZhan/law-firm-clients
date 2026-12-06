# 快速启动指南

> 最后更新：2026-12-06

## 快速开始

部署使用零配置 Docker Compose，镜像由 CI 构建。`deploy.sh` 已删除，不要再执行它。完整步骤见 [DEPLOY.md](../../DEPLOY.md) 和 [Docker 部署指南](../../docker/README.md)。

### 方式一：使用 Docker Compose（推荐）

```bash
cd docker
# 将 docker-compose.yml 中的镜像标签换成要发布的版本
docker compose up -d
docker compose ps
docker compose logs -f backend
```

生产环境请自行设置 `POSTGRES_PASSWORD`。Compose 会读取同目录 `.env`，仓库不再提供 `.env.example`。

### 方式二：本地开发环境

#### 1. 准备数据库

```bash
createdb -p 5433 client_service
```

启动后端后会自动执行 `backend/src/main/resources/schema.sql` 和 `data.sql`。`scripts/init-db` 已删除，不要再手工导入那套脚本。

#### 2. 启动Redis（可选）

```bash
# 使用Docker启动Redis
docker run -d --name redis -p 6379:6379 redis:7-alpine

# 或使用本地Redis
redis-server
```

#### 3. 配置应用

编辑 `backend/src/main/resources/application.yml`：
- 数据库连接信息
- Redis连接信息（如需要）
- 邮件服务器配置（如需要）

#### 4. 启动应用

```bash
cd backend
mvn spring-boot:run
```

#### 5. 验证

```bash
# 健康检查
curl http://localhost:8081/api/health

# 访问Swagger文档
open http://localhost:8081/swagger-ui.html
```

---

## 📝 测试API

### 1. 接收项目数据

```bash
curl -X POST http://localhost:8081/api/matter/receive \
  -H "Authorization: Bearer test-api-key-12345678901234567890" \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": 2001,
    "clientName": "测试客户",
    "matterData": {
      "matterId": 1001,
      "matterName": "测试项目",
      "phone": "13800138000",
      "email": "client@example.com"
    },
    "scopes": ["MATTER_INFO", "MATTER_PROGRESS"],
    "validDays": 30
  }'
```

### 2. 访问客户门户

```bash
curl "http://localhost:8081/portal/api/matter/CS1706860800000123456?token=test-access-token-12345678901234567890123456789012"
```

说明：
- 门户首页地址通常为 `http://localhost/portal`
- 当前前台页面包含：首页、我的项目、文件中心、消息通知、个人中心、帮助中心

### 3. 上传文件

```bash
curl -X POST http://localhost:8081/api/client/files/upload \
  -F "matterId=CS1706860800000123456" \
  -F "clientId=2001" \
  -F "token=test-access-token-12345678901234567890123456789012" \
  -F "file=@test.pdf"
```

---

## 🔧 常用命令

### Docker Compose 命令

在 `docker/` 目录执行：

```bash
docker compose up -d
docker compose stop
docker compose restart backend
docker compose logs -f backend
docker compose ps
docker compose exec backend sh
```

### 备份数据库

```bash
docker compose exec postgres pg_dump -U postgres client_service > backup.sql
```

---

## 🐛 故障排查

### 应用无法启动

1. 检查端口是否被占用：`lsof -i :8081`
2. 检查数据库连接：查看应用日志
3. 检查环境变量：确认 `.env` 文件配置正确

### 数据库连接失败

1. 检查 PostgreSQL 是否运行：`docker compose ps postgres`
2. 检查数据库密码：确认 `.env` 中的 `POSTGRES_PASSWORD`
3. 检查网络连接：确认服务在同一网络中

### 文件上传失败

1. 检查文件存储目录权限：`chmod 755 /data/client-service/files`
2. 检查文件大小：默认最大10MB
3. 查看应用日志：`docker compose logs backend`

---

## 📚 更多文档

- [API 接口文档](../api/API.md)
- [Docker 部署指南](../../docker/README.md)
- [手动部署说明](../../DEPLOY.md)
- [开发指南](../development/DEVELOPMENT_GUIDE.md)

---

**快速启动完成！** 🎉
