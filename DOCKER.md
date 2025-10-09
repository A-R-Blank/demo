# Docker Setup

## 📋 Файлы

- `Dockerfile` — сборка Minista landing page.
- `.dockerignore` — исключения для Docker build.
- `docker-compose.yml` — для локального тестирования.
- `.gitlab-ci.yml` — CI/CD конфигурация для GitLab Runner.

## 🚀 Локальное использование

### Сборка и запуск через Docker Compose

```bash
# Сборка и запуск Minista landing page
docker-compose up -d web

# Остановка
docker-compose down
```

**Доступ:**
- Minista landing page: http://localhost:8080

### Development режим

```bash
# Запуск в dev режиме (hot reload)
docker-compose --profile dev up dev-landing
```

### Прямая сборка через Docker

```bash
# Сборка Minista landing page
docker build -t gesture-recognition:latest .

# Запуск
docker run -p 8080:80 gesture-recognition:latest

## 🔧 GitLab CI/CD

### Настройка Runner

Runner должен быть настроен с тегом **`docker`** и поддержкой Docker-in-Docker (DinD).

### Доступные джобы

**Автоматические (запускаются при push):**
- `build:landing` - сборка Minista landing page через Node.js образ.

**Ручные (manual):**
- `build:docker` - сборка Docker образа Minista landing page.

### Артефакты

Все сборки сохраняют артефакты в GitLab:
- `dist/` - собранный Landing Page

**Срок хранения:**
- Обычные сборки: 1 неделя
- Полная сборка (tags, main): 1 месяц

## 📦 Multi-stage Build

Оба Dockerfile используют multi-stage build:

1. **Stage 1 (builder):** Установка зависимостей и сборка проекта
2. **Stage 2 (production):** Nginx для раздачи статики

**Преимущества:**
- Минимальный размер финального образа
- Безопасность (нет исходников в production образе)
- Быстрый старт production контейнера

## 🎯 Кэширование

GitLab CI использует кэширование `node_modules/` для ускорения сборки:

```yaml
cache:
  key:
    files:
      - package-lock.json
  paths:
    - node_modules/
```

## 🐛 Troubleshooting

### Ошибка "Cannot find module"
```bash
# Очистите кэш и node_modules
docker-compose down -v
rm -rf node_modules app/node_modules
```

### Ошибка при сборке в CI
```bash
# Проверьте, что runner имеет тег 'docker'
# В Settings → CI/CD → Runners
```

### Port уже занят
```bash
# Измените порт в docker-compose.yml
ports:
  - "8082:80"  # вместо 8080
```

## 📝 Примечания

- Node.js версия: **20-alpine** (легкий образ)
- Nginx для production: **nginx:alpine**
- Docker BuildKit: отключен для совместимости (DOCKER_BUILDKIT=0)

