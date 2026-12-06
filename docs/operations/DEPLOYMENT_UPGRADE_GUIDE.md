# 部署与升级手册

本文档面向服务器运维管理员，用于规范客户服务系统的首次部署、版本升级、回滚和交付留痕。

## 1. 适用范围

- 单机测试环境
- 单机正式环境
- 面向多个律师事务所客户的标准化交付环境

系统原则：

- 业务管理员负责系统配置、通知模板、API Key、文件管理和日常后台操作。
- 运维管理员负责程序升级、镜像替换、容器重启、数据库迁移、异常回滚和部署目录维护。

## 2. 目录规范

部署目录只需要一份 `docker-compose.yml`，以及可选的 `.env`。推荐目录为 `/opt/law-firm-clients`。`deploy.sh` 已在 `a42ccbb` 删除，升级和启动都使用 Docker Compose。镜像由 CI 构建，部署机不需要在本地编译源码。

```bash
cd /opt/law-firm-clients
# 更新 compose 中的镜像标签后
docker compose up -d
```

## 3. 推荐部署方式

推荐采用 Docker Compose。

推荐原因：

- 对当前规模最直接
- 便于版本化镜像管理
- 便于升级与回滚
- 便于后续复制到多个客户环境

## 4. 首次部署流程

### 4.1 准备部署目录

```bash
sudo mkdir -p /opt/law-firm-clients
cd /opt/law-firm-clients
```

把 [DEPLOY.md](../../DEPLOY.md) 中的 Compose 示例保存为 `docker-compose.yml`，并把镜像标签换成 CI 发布的版本。

### 4.2 准备运行配置

- `docker-compose.yml`
- `.env`（可选，用于覆盖 `POSTGRES_PASSWORD` 等变量；仓库不再生成 `.env` 模板）
- 持久化卷由 Compose 的 `postgres_data`、`redis_data` 管理
- 反向代理（若前置网关，在宿主机或独立容器中配置 HTTPS）
- 版本以镜像标签为准

### 4.3 初始化数据库

不需要手工执行 SQL。后端启动时会执行内置的 `schema.sql` 和 `data.sql`。首次打开站点时，在页面上设置管理员密码。

### 4.4 启动服务

```bash
cd /opt/law-firm-clients
docker compose up -d
docker compose ps
```

### 4.5 首次部署后必须验证

- 管理后台可登录
- 客户门户首页可访问
- 项目访问链接可打开
- 文件列表和下载链路正常
- 通知页面可访问
- 函件验证页可访问

## 5. 标准升级流程

### 5.1 升级前

必须先完成：

- 数据库备份
- 文件目录备份
- 系统配置备份
- 当前版本号、镜像标签、提交号留痕

### 5.2 升级执行

1. `cd /opt/law-firm-clients`
2. 备份数据库：`docker compose exec postgres pg_dump -U postgres client_service > backup.sql`
3. 把 `docker-compose.yml` 里的镜像标签改成新版本
4. 执行 `docker compose up -d`
5. 按 [部署冒烟清单](./DEPLOYMENT_SMOKE_TEST.md) 检查门户、后台和健康检查

## 6. 标准回滚流程

适用于升级后出现严重故障、无法在短时间内修复的情况。

1. 确认上一稳定版本标签
2. 将 Compose 清单切回上一稳定镜像标签
3. 执行 `docker compose up -d`
4. 如涉及数据库破坏性变更，按备份恢复流程恢复数据库和文件
5. 重新执行冒烟测试并记录回滚结论

## 7. 发布留痕要求

每次首次部署、升级、回滚都应至少记录：

- 客户名称
- 环境名称
- 部署版本
- 镜像标签
- Git 提交号
- 执行时间
- 执行人
- 升级前备份编号
- 冒烟测试结果
- 是否回滚
