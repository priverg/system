# Multi-stage Dockerfile for React frontend
FROM node:18-alpine AS builder
WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci --silent
COPY frontend/ .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=builder /app/build /usr/share/nginx/html
# Copy a default nginx.conf if you want (optional)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]