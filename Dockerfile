# Dockerfile для сборки Minista landing page
# Используется для GitLab CI/CD

# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci --prefer-offline --no-audit

# Копируем исходники
COPY . .

# Собираем Minista landing page
RUN npm run build

# Stage 2: Nginx для продакшена
FROM nginx:alpine AS production

# Копируем собранные файлы
COPY --from=builder /app/dist /usr/share/nginx/html

# Экспонируем порт
EXPOSE 80

# Запускаем Nginx
CMD ["nginx", "-g", "daemon off;"]