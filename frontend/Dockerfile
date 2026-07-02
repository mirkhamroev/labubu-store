# Vite/React dev server image (Node 22).
FROM node:22-alpine

WORKDIR /app

# Install deps from the lockfile first for cached, reproducible builds.
COPY package.json package-lock.json ./
RUN npm ci

# Copy the source. At runtime compose bind-mounts ./frontend over this while
# keeping node_modules in an anonymous volume (see docker-compose.yml).
COPY . .

EXPOSE 5173

# --host binds to 0.0.0.0 so the dev server is reachable outside the container.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
