# base stage
FROM node:24-alpine AS base

# set working directory
WORKDIR /app

# enable pnpm
RUN corepack enable

# copy package configuration and lockfile
COPY package*.json ./
COPY pnpm-lock.yaml ./


# development stage
FROM base AS dev

# install all dependencies
RUN pnpm install --frozen-lockfile --allow-build=esbuild

# copy application source code
COPY . .

# expose vite development server port
EXPOSE 5173

# start development server
CMD ["pnpm", "dev", "--host", "0.0.0.0"]


# build stage
FROM base AS build

# install all dependencies
RUN pnpm install --frozen-lockfile --allow-build=esbuild

# copy application source code
COPY . .

# build production files
RUN pnpm build


# production stage
FROM nginx:alpine AS prod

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
