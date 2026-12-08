#!/usr/bin/env bash
# 一键部署 / 运维脚本（在服务器 deploy/ 目录下执行）
# 用法：
#   ./deploy.sh up          用现有镜像启动/更新容器（不构建，安全默认）
#   ./deploy.sh rebuild     只重建 backend / worker（前端不在服务器构建）
#   ./deploy.sh migrate     执行数据库迁移
#   ./deploy.sh collect     收集 Django 静态文件
#   ./deploy.sh superuser   创建超级管理员（默认 admin / admin123456）
#   ./deploy.sh backup      备份 MySQL 到 ../backups，只保留最近 7 份
#   ./deploy.sh tag         给当前镜像打时间戳 tag，便于回滚
#   ./deploy.sh rollback TS 回滚 web 到指定 tag，如 ./deploy.sh rollback 20261208_1530
#   ./deploy.sh shell       进入 backend 的 Django shell
#   ./deploy.sh ps          查看容器状态
#   ./deploy.sh logs [svc]  查看日志
#   ./deploy.sh restart     重启全部服务
#   ./deploy.sh down        停止并移除容器（保留数据卷）
set -euo pipefail
cd "$(dirname "$0")"

COMPOSE="docker compose -f docker-compose.prod.yml --env-file .env.prod"
BACKUP_DIR="../backups"

case "${1:-up}" in
  # 刻意不加 --build：frontend.Dockerfile 里会执行 npm run build，
  # 在 2G 内存的服务器上构建前端会 OOM 卡死。前端产物在本地构建后
  # 用 docker cp 覆盖进 oj-web，再 docker commit（见 README「生产部署」）。
  up)        $COMPOSE up -d --no-build ;;
  rebuild)   $COMPOSE up -d --build backend worker ;;
  migrate)   $COMPOSE exec -T backend python manage.py migrate ;;
  collect)   $COMPOSE exec -T backend python manage.py collectstatic --noinput
             # WhiteNoise 在进程启动时扫描 STATIC_ROOT，运行期收集后需重启 backend 才生效
             docker restart oj-backend >/dev/null && echo "已重启 backend" ;;
  superuser)
    $COMPOSE exec -T -e DJANGO_SUPERUSER_PASSWORD="${2:-admin123456}" backend \
      python manage.py createsuperuser --noinput --username "${3:-admin}" --email "${4:-admin@example.com}"
    ;;
  backup)
    mkdir -p "$BACKUP_DIR"
    ts=$(date +%Y%m%d_%H%M%S)
    # 容器内已有 MYSQL_ROOT_PASSWORD / MYSQL_DATABASE 环境变量，无需把密码写进脚本
    $COMPOSE exec -T mysql sh -c \
      'exec mysqldump -uroot -p"$MYSQL_ROOT_PASSWORD" --single-transaction --quick --routines --triggers "$MYSQL_DATABASE"' \
      | gzip > "$BACKUP_DIR/db_${ts}.sql.gz"
    # 只保留最近 7 份，避免把 40G 系统盘写满
    ls -1t "$BACKUP_DIR"/db_*.sql.gz | tail -n +8 | xargs -r rm -f
    echo "备份完成：$BACKUP_DIR/db_${ts}.sql.gz"
    ;;
  tag)
    ts=$(date +%Y%m%d_%H%M)
    docker tag oj-web:latest "oj-web:${ts}"
    docker tag oj-backend:latest "oj-backend:${ts}"
    echo "已打标签：oj-web:${ts} / oj-backend:${ts}"
    ;;
  rollback)
    [ $# -ge 2 ] || { echo "用法：./deploy.sh rollback <时间戳，如 20261208_1530>"; exit 1; }
    docker tag "oj-web:${2}" oj-web:latest
    $COMPOSE up -d --no-build --force-recreate web
    echo "web 已回滚到 oj-web:${2}"
    ;;
  shell)     $COMPOSE exec backend python manage.py shell ;;
  ps)        $COMPOSE ps ;;
  logs)      $COMPOSE logs -f --tail=100 ${2:-} ;;
  restart)   $COMPOSE restart ;;
  down)      $COMPOSE down ;;
  *)         sed -n '2,/^set -euo pipefail/p' "$0" | head -n -1 ;;
esac
