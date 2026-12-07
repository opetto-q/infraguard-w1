# build react application
FROM node:24-alpine AS build

# set working directory
WORKDIR /app

# copy package configuration and lockfile
COPY package*.json ./
COPY pnpm-lock.yaml ./

# enable corepack and install dependencies
RUN corepack enable && pnpm install --frozen-lockfile

# copy application source code
COPY . .

# build production files
RUN pnpm build

# run application using nginx
FROM nginx:alpine

# copy build output from build stage to nginx web root
COPY --from=build /app/dist /usr/share/nginx/html

# copy nginx entrypoint script
COPY docker-entrypoint.sh /docker-entrypoint.sh

# grant execution permission to entrypoint script
RUN chmod +x /docker-entrypoint.sh

# expose application port
EXPOSE 3000

# run entrypoint script when container starts
ENTRYPOINT ["/docker-entrypoint.sh"]