# Dockerfile для сборки полного проекта (Landing + App)
# Используется для GitLab CI/CD

# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Копируем package.json и package-lock.json корневого проекта
COPY package*.json ./

# Устанавливаем зависимости корневого проекта
RUN npm ci --prefer-offline --no-audit

# Копируем package.json React приложения
COPY app/package*.json ./app/

# Устанавливаем зависимости React приложения
RUN cd app && npm ci --prefer-offline --no-audit

# Копируем исходный код
COPY . .

# Собираем проект (Landing + App)
RUN npm run build

# Stage 2: Nginx для продакшена (опционально)
FROM nginx:alpine AS production

# Копируем собранные файлы
COPY --from=builder /app/dist /usr/share/nginx/html

# Копируем конфигурацию nginx (если нужно)
# COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

