# CodePractice - 在线代码练习评测平台

类 LeetCode 的在线判题（OJ）平台。前端 Vue 3，后端 Django 5 + DRF，数据库 MySQL 8，消息队列 Celery 5（Redis / RabbitMQ 二选一），内置 AI 助理（OpenAI 兼容接口，支持 DeepSeek/通义/OpenAI 等）。

对外统一入口是独立的 SaaS 落地页（`/saas`）：根路径访问即进入落地页，已注册用户可从落地页 CTA 直接进入题库。

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | Vue 3 + Vite 5 + Element Plus + Pinia + Vue Router + CodeMirror 6 |
| 后端 | Django 5 + Django REST Framework + SimpleJWT (JWT) |
| 数据库 | MySQL 8（PyMySQL 驱动，utf8mb4） |
| 消息队列 | Celery 5 + Redis / RabbitMQ（判题任务异步化，Windows 用 `--pool=solo`） |
| AI 助理 | OpenAI 兼容 API（SSE 流式，无 key 时自动降级为本地规则回复） |
| 判题引擎 | subprocess 沙箱（超时 kill 进程树 + psutil 内存采样 + 输出截断），语言注册表可扩展 |

## 用户角色（三级）

| 角色 | 权限 |
|---|---|
| 普通用户 `user` | 练习题目、提交代码、查看自己的提交、AI 助理 |
| 管理员 `admin` | 以上 + 题目/测试用例管理、查看全部提交、用户管理（禁用/重置密码） |
| 超级管理员 `super_admin` | 以上 + 管理员管理、角色调整、系统仪表盘 |

## 目录结构

```
├── docker-compose.yml            # MySQL + RabbitMQ（有 Docker 时一键启动）
├── scripts/init_db.sql           # 建库建用户脚本（本机 MySQL 直接执行）
├── deploy/                       # 生产部署（2C2G 单机 Docker）
│   ├── docker-compose.prod.yml   # mysql / redis / backend / worker / web 五个服务
│   ├── frontend.Dockerfile       # web 镜像：nginx + 静态资源（不在服务器构建）
│   ├── backend.Dockerfile
│   ├── nginx.conf                # bind mount 进 web 容器，改完 reload 即生效
│   ├── deploy.sh                 # 一键部署脚本
│   └── .env.prod.example         # 生产环境变量模板
├── backend/                      # Django 后端
│   ├── config/                   # 工程配置（settings/celery/urls）
│   ├── apps/accounts/            # 用户/角色/JWT/管理端用户接口
│   ├── apps/problems/            # 题目/标签/测试用例 + seed_demo 种子数据
│   ├── apps/submissions/         # 提交记录 + 状态机
│   ├── apps/judge/               # 判题引擎（runner 沙箱 / 语言注册表 / Celery 任务）
│   └── apps/assistant/           # AI 助理（SSE 流式 + 会话历史 + 降级）
└── frontend/                     # Vue 3 前端
    └── src/
        ├── views/Saas.vue        # SaaS 落地页（独立整页，不复用主站导航）
        ├── views/leaderboard/    # 排行榜（前三名卡片 + 榜单表格）
        ├── layouts/MainLayout.vue # 主站顶部导航 / 布局
        └── router/index.js       # 路由表（含根路径重定向）
```

## 页面与路由

| 路径 | 说明 | 是否需要登录 |
|---|---|---|
| `/` | 302 跳转到 `/saas`（nginx 与前端路由两处一致） | 否 |
| `/saas` | SaaS 落地页，独立整页，不在主站导航中放入口 | 否 |
| `/problems` | 题库列表 / 题目详情 | 否 |
| `/leaderboard` | 排行榜（前三名卡片 + 榜单 + 我的排名） | 否 |
| `/daily` | 每日一题 | 否 |
| `/login` `/register` `/forgot-password` | 认证相关 | 否 |
| `/problem-sets` `/favorites` `/submissions` `/achievements` `/profile` | 练习与个人中心 | 是 |
| `/admin/problems` `/admin/users` | 管理端 | `admin` / `super_admin` |
| `/admin/admins` `/admin/dashboard` | 管理端 | `super_admin` |

落地页的转化按钮：未登录点主 CTA 跳 `/register`，已登录跳 `/problems`；价格页进阶/团队档走邮件联系，不涉及后端改造。

## 启动步骤（Windows 本机）

### 1. 准备 MySQL

本机已安装 MySQL 8（3306 端口）。用 root 执行初始化脚本（密码替换为你的 root 密码）：

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -uroot -p < scripts\init_db.sql
```

若不想用 `oj/oj_pass_123` 账号，可改用 root，同时修改 `backend/.env` 中 `DB_USER/DB_PASSWORD`。

> 有 Docker 的机器也可以直接 `docker compose up -d`（自动建库建账号）。

### 2. 启动 MQ Broker（Redis / RabbitMQ 二选一）

后端优先读取 `backend/.env` 中的 `CELERY_BROKER_URL`；未配置时回退 `RABBITMQ_URL`。

**方式 A：Redis（推荐，免安装 Erlang）**

- 直接运行便携版 Redis（项目开发使用的正是这种方式）：

```powershell
& "C:\你的路径\redis\redis-server.exe" --port 6379
```

- 或安装 Memurai / 用 Docker：`docker run -d --name oj-redis -p 6379:6379 redis:7`；
- `.env` 中配置：`CELERY_BROKER_URL=redis://127.0.0.1:6379/0`。

**方式 B：RabbitMQ**

- 下载安装 [RabbitMQ](https://www.rabbitmq.com/install-windows.html)（需先装 Erlang），服务默认监听 `5672`，管理台 `http://localhost:15672`（guest/guest）；
- 或用 Docker：`docker run -d --name oj-rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management`；
- `.env` 中删除 `CELERY_BROKER_URL`（或改为 `amqp://guest:guest@127.0.0.1:5672//`）即可切回。

### 3. 后端

```powershell
cd backend
# 首次：创建虚拟环境并安装依赖（已装可跳过）
python -m venv venv
.\venv\Scripts\pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple

# 确认 backend\.env 中数据库/RabbitMQ/AI 配置正确，然后：
.\venv\Scripts\python manage.py migrate
.\venv\Scripts\python manage.py seed_demo          # 导入 4 道示例题
.\venv\Scripts\python manage.py createsuperuser    # 超级管理员
.\venv\Scripts\python manage.py runserver 0.0.0.0:8000
```

### 4. Celery 判题 worker（另开一个终端）

```powershell
cd backend
.\venv\Scripts\celery -A config worker -l info --pool=solo
```

> Windows 必须加 `--pool=solo`。

### 5. 前端

```powershell
cd frontend
npm install      # 首次
npm run dev      # http://localhost:5173
```

### 6. AI 助理（可选）

编辑 `backend/.env`：

```
AI_API_BASE_URL=https://api.deepseek.com/v1   # 或其他 OpenAI 兼容地址
AI_API_KEY=sk-xxx
AI_MODEL=deepseek-chat
```

不配置 key 时 AI 助理自动降级为本地规则回复（前端体验一致）。

## 验收走查

1. 注册普通用户 → 登录 → 题库看到 4 道种子题 → 筛选难度/标签生效；
2. 打开「A+B 问题」→ 提交正确代码 → 数秒内轮询到 **通过**（耗时/内存有值）；
3. 提交 `while True: pass` → **超时**；语法错误 → **编译错误**（有报错摘要）；
4. 「判断质数」提交 $O(n)$ 暴力 → **超时**（卡暴力题）；「区间求和」同理；
5. 右下角 AI 悬浮窗：带题目上下文提问 → 流式回复；
6. admin 登录：题目管理（含测试用例抽屉）、用户管理，但无「管理员管理」菜单；
7. super_admin 登录：仪表盘（统计/状态分布/7 天趋势）、管理员管理、可将用户提权；
8. 直接访问 `http://<host>/` → 自动进入 SaaS 落地页，落地页 CTA、价格、FAQ、页脚链接均可跳转；
9. 排行榜：前三名卡片（冠军居中金色高亮）、通过率进度条、当前用户行淡蓝高亮、手机端切换为卡片视图。

## 生产部署（2C2G 单机 Docker）

线上地址 `http://101.37.70.252`；域名 `wang98985.online` 待备案通过后再切换 HTTPS。

**铁律：不要在服务器上构建前端。** 2G 内存跑 `vite build` 会 OOM 卡死，构建一律在本地完成，只上传产物。

```powershell
# 本地构建并打包
cd frontend
npm run build
tar -czf dist_saas.tar.gz -C . dist
# 上传 dist_saas.tar.gz 到服务器 /root，然后执行：
```

```bash
set -e
rm -rf /tmp/oj_dist && mkdir -p /tmp/oj_dist
tar xzf /root/dist_saas.tar.gz -C /tmp/oj_dist
docker cp /tmp/oj_dist/dist/. oj-web:/usr/share/nginx/html/
docker commit oj-web oj-web:latest
cd /opt/codepractice/deploy
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --no-build --force-recreate web
```

需要注意的几点：

- `web` 镜像是「nginx + 静态文件」，静态资源更新必须 `docker commit` 后再 `--force-recreate`，否则新容器仍从旧镜像启动；
- `deploy/nginx.conf` 通过 bind mount 挂进容器，改完只需 `docker exec oj-web nginx -s reload`，不必重建镜像；但**不要用 `sed -i`**（会换 inode，容器还挂在旧文件上），要原地覆盖：`cat 新配置 > nginx.conf`；
- 根路径入口在两处保持一致：nginx 的 `location = /` 返回 302 `/saas`，前端路由的空路径也重定向到 `/saas`；用 302 而非 301，便于以后调整首页归属；
- 验证方式：`curl -s -o /dev/null -w '%{http_code} %{redirect_url}' http://<host>/` 应得到 `302 http://<host>/saas`；
- 各服务已设 `mem_limit`（mysql 512m / redis 128m / backend 384m / worker 448m / web 64m），日志统一 `json-file` 10MB×3 轮转，避免 2G 机器 OOM 或磁盘写满。

### 日常运维命令

在服务器 `deploy/` 目录执行：

```bash
./deploy.sh up          # 用现有镜像更新容器（不含构建，安全默认）
./deploy.sh rebuild     # 只重建 backend / worker
./deploy.sh backup      # 备份 MySQL 到 ../backups，自动保留最近 7 份
./deploy.sh tag         # 给当前 oj-web / oj-backend 镜像打时间戳 tag
./deploy.sh rollback 20261208_1530   # 出问题时回滚 web 到该 tag
```

建议加一条每日备份的定时任务：

```bash
crontab -e
# 每天 03:20 备份
20 3 * * * cd /opt/codepractice/deploy && ./deploy.sh backup >> /var/log/oj-backup.log 2>&1
```

发布前后推荐固定动作：`./deploy.sh tag` → 替换前端静态资源 → 验证 → 有问题 `./deploy.sh rollback <tag>`。


## 运维命令

```powershell
# 清理僵尸提交（judging 超过 10 分钟）
.\venv\Scripts\python manage.py cleanup_stuck_submissions
```

## 已知局限（MVP）

- 判题沙箱为同机 subprocess 隔离（超时/内存/输出限制），无 cgroup/namespace 与网络封锁，适合教学与内网场景；生产建议 Docker/Firecracker 沙箱；
- 内存限制为 psutil 50ms 采样近似值；
- Django dev server 为单线程，SSE 并发有限；生产部署建议 gunicorn+gevent 或 Daphne，并配置 Nginx 对 `/api/assistant/chat/` 关闭缓冲；
- 域名 `wang98985.online` 已在 nginx 中绑定 `server_name`，但 ICP 备案仍在审核，域名解析处于暂停、HTTPS 未启用，目前只能通过 IP 访问。
