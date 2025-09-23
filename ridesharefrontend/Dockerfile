# File Location: E:\STUDY\RideSharingUsingMysqlDB\ridesharefrontend\Dockerfile
# Frontend Dockerfile for React/Vite

# Step 1: Build stage (Node.js for React/Vite)
FROM node:18 AS build-stage

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm install

# Copy source code and build
COPY . .
RUN npm run build

# Step 2: Runtime stage (Nginx for serving)
FROM nginx:alpine

# Remove default nginx content
RUN rm -rf /usr/share/nginx/html/*

# Copy React build output to nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]