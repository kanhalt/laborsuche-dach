# Stage 1: Build the React application
FROM node:20-alpine AS builder

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json for clean caching
COPY package*.json ./

# Install dependencies exactly according to package-lock.json
RUN npm ci

# Copy the remaining source code
COPY . .

# Build the app for production (creates the /dist folder)
RUN npm run build

# Stage 2: Serve the app with Nginx (Production Webserver)
FROM nginx:alpine

# Copy the built files from Stage 1 into the Nginx folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 (standard HTTP port in the container)
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
