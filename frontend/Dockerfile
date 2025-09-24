# ==========================
# 1. Build stage
# ==========================
FROM node:18-alpine AS build
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --silent && npm cache clean --force

# Copy source and build React app
COPY . .
RUN npm run build

# ==========================
# 2. Serve with Nginx
# ==========================
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Copy build output
COPY --from=build /app/build .

# Copy custom Nginx config (optional but recommended for React Router)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose Nginx's default port
EXPOSE 80

# Run Nginx
CMD ["nginx", "-g", "daemon off;"]
