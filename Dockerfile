# Stage 1: Build static Vite bundle with root base path ("/")
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ENV VITE_BASE_PATH=/
RUN npm run build

# Stage 2: Serve static bundle with lightweight nginx (~25 MB total image)
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
