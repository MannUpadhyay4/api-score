# Stage 1: Build the React application
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
COPY bun.lockb ./

# Use bun to install dependencies
RUN npm install -g bun
RUN bun install

COPY . .

RUN bun run build

# Stage 2: Serve the application with Nginx
FROM nginx:1.21.3-alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
